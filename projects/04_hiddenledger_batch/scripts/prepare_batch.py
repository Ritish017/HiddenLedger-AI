import asyncio
import json
import math
import os
import random
import struct
import subprocess
import time
import urllib.parse
import urllib.request
import wave
import edge_tts
from PIL import Image, ImageEnhance, ImageOps

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio")
ASSETS_DIR = os.path.join(BASE_DIR, "public", "assets")
SRC_DATA_DIR = os.path.join(BASE_DIR, "src", "data")
OUT_DIR = os.path.join(BASE_DIR, "out")
for d in (AUDIO_DIR, ASSETS_DIR, SRC_DATA_DIR, OUT_DIR):
    os.makedirs(d, exist_ok=True)

FPS = 30.0

SCRIPTS = {
    "v1_mars": {
        "voice": "en-US-GuyNeural",
        "rate": "+7%",
        "beats": [
            {"id": "hook", "text": "In 1999, NASA lost a 125-million-dollar Mars spacecraft because two teams used different rulers."},
            {"id": "launch", "text": "After a nine-month journey to Mars, the Climate Orbiter approached its final orbit."},
            {"id": "error", "text": "Lockheed Martin's software sent thruster data in imperial pounds. NASA's computer expected metric newtons."},
            {"id": "impact", "text": "Off by a factor of four, the probe plunged to fifty-seven kilometers and burned up in the Martian sky."},
            {"id": "twist", "text": "A 125-million-dollar mission erased by a unit conversion."},
        ],
    },
    "v2_redsquare": {
        "voice": "en-US-GuyNeural",
        "rate": "+7%",
        "beats": [
            {"id": "hook", "text": "In 1987, a nineteen-year-old flew a tiny rental plane straight through Soviet air defenses and landed next to the Kremlin."},
            {"id": "flight", "text": "Mathias Rust took off from Finland, turned east, and crossed the world's most guarded border."},
            {"id": "radar", "text": "Soviet radar tracked him and fighter jets scrambled, but confused commanders mistook him for a friendly trainer."},
            {"id": "landing", "text": "He touched down on a bridge beside Red Square, casually signing autographs before the KGB arrived."},
            {"id": "twist", "text": "One teenager humiliated a superpower and triggered the purge of hundreds of Soviet generals."},
        ],
    },
    "v3_blockbuster": {
        "voice": "en-US-GuyNeural",
        "rate": "+7%",
        "beats": [
            {"id": "hook", "text": "In the year 2000, Blockbuster had the chance to buy Netflix for fifty million dollars and laughed them out of the room."},
            {"id": "meeting", "text": "Netflix was bleeding cash, while Blockbuster ruled nine thousand stores and eight hundred million in late fees."},
            {"id": "contrast", "text": "Blockbuster bet on physical shelves. Netflix mailed red envelopes and bet everything on streaming."},
            {"id": "collapse", "text": "Ten years later, Blockbuster filed for bankruptcy. Today, Netflix is worth hundreds of billions."},
            {"id": "twist", "text": "Never laugh at a startup trying to kill your late fees."},
        ],
    },
    "v4_swift": {
        "voice": "en-US-GuyNeural",
        "rate": "+7%",
        "beats": [
            {"id": "hook", "text": "In 2016, hackers nearly pulled off a one-billion-dollar bank heist, until a single spelling mistake stopped them."},
            {"id": "breach", "text": "Using stolen SWIFT codes, they bombarded the New York Fed with thirty-five fake transfers from Bangladesh Bank."},
            {"id": "typo", "text": "But on a twenty-million-dollar transfer to Shalika Foundation, they spelled Foundation with an A: Fandation."},
            {"id": "freeze", "text": "Deutsche Bank flagged the typo and froze eight hundred seventy million dollars, though eighty-one million still vanished into Manila casinos."},
            {"id": "twist", "text": "Proofread your code. Even bank robbers lose to spellcheck."},
        ],
    },
    "v5_vermeer": {
        "voice": "en-US-GuyNeural",
        "rate": "+7%",
        "beats": [
            {"id": "hook", "text": "In 1945, a Dutch painter faced execution for treason until he proved he had scammed Hermann Göring with a fake."},
            {"id": "forgery", "text": "Han van Meegeren baked Bakelite resin into old canvases, mimicking three-hundred-year-old cracks to forge Vermeers."},
            {"id": "sale", "text": "Nazi commander Hermann Göring paid a fortune for one, hiding it inside an Austrian salt mine."},
            {"id": "proof", "text": "Arrested for selling national treasure, Van Meegeren painted a new Vermeer under guard to prove his guilt."},
            {"id": "twist", "text": "The death charge vanished, and the con man who swindled the Nazis became a national hero."},
        ],
    },
}


async def gen_vo(vid: str, cfg: dict):
    beats = cfg["beats"]
    full_text = " ".join(b["text"] for b in beats)
    out_mp3 = os.path.join(AUDIO_DIR, f"{vid}_vo.mp3")
    comm = edge_tts.Communicate(full_text, cfg["voice"], rate=cfg["rate"], boundary="WordBoundary")
    words = []
    with open(out_mp3, "wb") as f:
        async for ch in comm.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                s = ch["offset"] / 10_000_000.0
                d = ch["duration"] / 10_000_000.0
                words.append({"word": ch["text"], "start": round(s, 3), "end": round(s + d, 3)})

    # Build tight 2-4 word pills
    pills, buf = [], []
    for i, w in enumerate(words):
        buf.append(w)
        gap = (words[i + 1]["start"] - w["end"]) if i + 1 < len(words) else 99.0
        if len(buf) >= 3 or gap > 0.26:
            pills.append({"text": " ".join(x["word"] for x in buf), "start": buf[0]["start"], "end": buf[-1]["end"]})
            buf = []
    if buf:
        pills.append({"text": " ".join(x["word"] for x in buf), "start": buf[0]["start"], "end": buf[-1]["end"]})

    # Find exact 4 longest inter-sentence pauses (5 beats -> 4 splits)
    pauses = []
    for i in range(len(words) - 1):
        gap = words[i + 1]["start"] - words[i]["end"]
        if gap > 0.35:
            pauses.append((gap, words[i]["end"], words[i + 1]["start"]))
    top4 = sorted(sorted(pauses, key=lambda x: x[0], reverse=True)[:4], key=lambda x: x[1])

    beat_timings = []
    prev = 0.0
    for idx, b in enumerate(beats):
        if idx < len(top4):
            end_t = round((top4[idx][1] + top4[idx][2]) / 2.0, 3)
        else:
            end_t = round(words[-1]["end"] + 1.2, 3)
        beat_timings.append({"id": b["id"], "start": prev, "end": end_t})
        prev = end_t

    total_sec = beat_timings[-1]["end"]
    out_json = os.path.join(SRC_DATA_DIR, f"{vid}_timings.json")
    with open(out_json, "w", encoding="utf-8") as jf:
        json.dump({"totalDurationSec": total_sec, "beats": beat_timings, "pills": pills}, jf, indent=2, ensure_ascii=False)
    print(f"{vid}: {total_sec:.2f}s, {len(pills)} pills, beats={[round(b['end'],2) for b in beat_timings]}")
    return total_sec, beat_timings


def write_wav(path, samples, sr=44100):
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(struct.pack(f"<{len(samples)}h", *[max(-32767, min(32767, int(s * 32767))) for s in samples]))


def gen_shared_sfx_and_beds(max_sec=44.0):
    sr = 44100
    # boom, whoosh, click, stamp
    boom, ph = [], 0.0
    for i in range(int(sr * 0.9)):
        t = i / sr
        ph += 2 * math.pi * (110 * math.exp(-t * 5) + 42) / sr
        boom.append(math.sin(ph) * math.exp(-t * 3.8) * min(1.0, t / 0.008) * 0.78)
    write_wav(os.path.join(AUDIO_DIR, "sfx_boom.wav"), boom, sr)

    whoosh, lp = [], 0.0
    for i in range(int(sr * 0.45)):
        t = i / sr
        env = math.sin(math.pi * t / 0.45) ** 1.6
        lp = lp + (0.04 + 0.25 * math.sin(math.pi * t / 0.45)) * (random.uniform(-1, 1) - lp)
        whoosh.append(lp * env * 0.55)
    write_wav(os.path.join(AUDIO_DIR, "sfx_whoosh.wav"), whoosh, sr)

    click = [(math.sin(2 * math.pi * 1250 * (i / sr)) * 0.5 + random.uniform(-0.5, 0.5)) * math.exp(-(i / sr) * 65) * 0.65 for i in range(int(sr * 0.09))]
    write_wav(os.path.join(AUDIO_DIR, "sfx_click.wav"), click, sr)

    stamp = [(math.sin(2 * math.pi * (140 * math.exp(-(i / sr) * 12) + 55) * (i / sr)) * 0.7 + random.uniform(-0.35, 0.35) * math.exp(-(i / sr) * 50)) * math.exp(-(i / sr) * 16) * 0.8 for i in range(int(sr * 0.28))]
    write_wav(os.path.join(AUDIO_DIR, "sfx_stamp.wav"), stamp, sr)

    chords = [(73.42, 110.0, 174.61), (58.27, 87.31, 146.83), (49.0, 73.42, 116.54), (55.0, 82.41, 138.59)]
    bed = []
    for i in range(int(sr * max_sec)):
        t = i / sr
        f1, f2, f3 = chords[int(t / 4.0) % len(chords)]
        pulse = 0.55 + 0.45 * (0.5 + 0.5 * math.sin(2 * math.pi * 2.0 * t - math.pi / 2)) ** 2
        pad = math.sin(2 * math.pi * f1 * t) * 0.42 + math.sin(2 * math.pi * f2 * t) * 0.28 + math.sin(2 * math.pi * f3 * t) * 0.16
        fade = min(1.0, t / 1.2) * min(1.0, max(0.0, (max_sec - t) / 1.5))
        bed.append(pad * pulse * fade * 0.28)
    write_wav(os.path.join(AUDIO_DIR, "music_bed.wav"), bed, sr)


def mix_audio(vid: str, total_sec: float, beats: list):
    inputs = ["-i", os.path.join(AUDIO_DIR, "music_bed.wav"), "-i", os.path.join(AUDIO_DIR, f"{vid}_vo.mp3")]
    parts = [
        "[0:a]aresample=44100,aformat=channel_layouts=stereo,volume=0.25[bed]",
        f"[1:a]aresample=44100,aformat=channel_layouts=stereo,apad=whole_dur={total_sec:.3f},volume=1.18[vo]",
    ]
    labels = ["[bed]", "[vo]"]
    cues = []
    for i, b in enumerate(beats):
        sf = int(b["start"] * FPS)
        if i == 0 or i in (2, 4):
            cues.append(("sfx_boom.wav", sf + 2, 0.48))
        if i > 0:
            cues.append(("sfx_whoosh.wav", max(0, sf - 4), 0.35))
        cues.append(("sfx_click.wav", sf + 36, 0.38))
        cues.append(("sfx_stamp.wav", sf + 54, 0.45))

    for idx, (fn, frame_num, vol) in enumerate(cues, start=2):
        inputs.extend(["-i", os.path.join(AUDIO_DIR, fn)])
        ms = int((frame_num / FPS) * 1000)
        lbl = f"[s{idx}]"
        parts.append(f"[{idx}:a]aresample=44100,aformat=channel_layouts=stereo,volume={vol},adelay={ms}|{ms}{lbl}")
        labels.append(lbl)

    parts.append(f"{''.join(labels)}amix=inputs={len(labels)}:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95[out]")
    out_wav = os.path.join(OUT_DIR, f"{vid}_mix.wav")
    subprocess.run(["ffmpeg", "-y", *inputs, "-filter_complex", ";".join(parts), "-map", "[out]", "-t", f"{total_sec:.3f}", out_wav], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"Mixed {out_wav}")


def fetch_archival_images():
    queries = [
        ("mars_orbiter.jpg", "Mars Climate Orbiter NASA", (1080, 1440), ("#140906", "#9E4624", "#F7E4D4")),
        ("mathias_rust.jpg", "Mathias Rust Cessna Red Square", (1080, 1440), ("#0C1116", "#586875", "#EAE6DC")),
        ("vhs_tape.jpg", "VHS cassette tape", (900, 900), ("#0D1018", "#3B5998", "#F4F1EA")),
        ("vermeer_fake.jpg", "Han van Meegeren Emmaus", (1080, 1440), ("#14100C", "#8C6D46", "#F3E8D2")),
    ]
    for fname, q, size, tint in queries:
        out_p = os.path.join(ASSETS_DIR, fname)
        if os.path.exists(out_p):
            continue
        url = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=" + urllib.parse.quote(q) + "&gsrnamespace=6&gsrlimit=6&prop=imageinfo&iiprop=url|size&format=json"
        req = urllib.request.Request(url, headers={"User-Agent": "EarnEditsYTBatch/1.0"})
        with urllib.request.urlopen(req, timeout=15) as r:
            data = json.loads(r.read().decode())
        for p in data.get("query", {}).get("pages", {}).values():
            ii = p.get("imageinfo", [{}])[0]
            w, h = ii.get("width", 0), ii.get("height", 0)
            u = ii.get("url", "").split("?")[0]
            if w >= 600 and h >= 400 and u.lower().endswith((".jpg", ".jpeg", ".png")):
                time.sleep(2.5)
                req2 = urllib.request.Request(u, headers={"User-Agent": "EarnEditsYTBatch/1.0"})
                tmp = os.path.join(ASSETS_DIR, "raw_" + fname)
                with urllib.request.urlopen(req2, timeout=25) as r2, open(tmp, "wb") as f:
                    f.write(r2.read())
                img = Image.open(tmp).convert("RGB")
                img = ImageOps.fit(img, size, method=Image.Resampling.LANCZOS)
                gray = ImageOps.grayscale(img)
                sep = ImageOps.colorize(gray, black=tint[0], mid=tint[1], white=tint[2])
                img = Image.blend(img, sep, 0.65)
                img = ImageEnhance.Contrast(img).enhance(1.22)
                img.save(out_p, quality=92)
                os.remove(tmp)
                print(f"Fetched {fname} from {u}")
                break


async def main():
    gen_shared_sfx_and_beds(44.0)
    for vid, cfg in SCRIPTS.items():
        total_sec, beats = await gen_vo(vid, cfg)
        mix_audio(vid, total_sec, beats)
    fetch_archival_images()


if __name__ == "__main__":
    asyncio.run(main())
