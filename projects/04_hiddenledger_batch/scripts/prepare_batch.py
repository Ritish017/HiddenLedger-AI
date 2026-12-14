import argparse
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
from PIL import Image, ImageEnhance, ImageOps
from audio_master_utils import FPS, SR, generate_edge_tts_trimmed, master_audio_two_pass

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
        "rate": "+9%",
        "tail_pad_sec": 0.14,
        "loop_mode": True,
        "beats": [
            {"id": "hook", "text": "Soviet fighter jets had a rogue plane in their crosshairs, and were ordered not to fire."},
            {"id": "flight", "text": "Nineteen-year-old Mathias Rust took off from Finland with forty hours of flight time, crossing the world's most guarded border."},
            {"id": "radar", "text": "Air defense radar tracked him at zero altitude, yet commanders mistook his rental Cessna for a friendly trainer."},
            {"id": "landing", "text": "He touched down beside Saint Basil's Cathedral in Red Square and signed autographs before the KGB arrived."},
            {"id": "twist", "text": "One kid humiliated a superpower, purged hundreds of generals, and proved why"},
        ],
    },
    "v3_blockbuster": {
        "voice": "en-US-GuyNeural",
        "rate": "+9%",
        "tail_pad_sec": 0.14,
        "loop_mode": True,
        "beats": [
            {"id": "hook", "text": "They laughed a struggling startup out of the boardroom over fifty million dollars, and sealed their own bankruptcy."},
            {"id": "meeting", "text": "While the tiny startup bled cash mailing red envelopes, Blockbuster ruled nine thousand stores and eight hundred million in late fees."},
            {"id": "contrast", "text": "Blockbuster protected physical shelves. Netflix ditched late fees forever and bet everything on instant streaming."},
            {"id": "collapse", "text": "Ten years later, Blockbuster went bankrupt. Today, Netflix is worth hundreds of billions."},
            {"id": "twist", "text": "Protecting short-term late fees is the exact reason why"},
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
    words = await generate_edge_tts_trimmed(full_text, cfg["voice"], cfg["rate"], out_mp3)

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

    # Match each beat split deterministically via cumulative spoken word count (robust when edge-tts pauses vary)
    import re as _re
    tail_pad = float(cfg.get("tail_pad_sec", 0.14))
    beat_timings = []
    prev = 0.0
    cum_chars = 0
    word_cum = []
    for w in words:
        cum_chars += len(_re.sub(r"[^a-z0-9]", "", w["word"].lower()))
        word_cum.append(cum_chars)

    target_chars = 0
    for idx, b in enumerate(beats):
        if idx < len(beats) - 1 and words:
            target_chars += len(_re.sub(r"[^a-z0-9]", "", b["text"].lower()))
            w_idx = min(range(len(word_cum)), key=lambda i: abs(word_cum[i] - target_chars))
            nxt = words[w_idx + 1]["start"] if w_idx + 1 < len(words) else words[w_idx]["end"] + 0.05
            end_t = round((words[w_idx]["end"] + nxt) / 2.0, 3)
        else:
            end_t = round(words[-1]["end"] + tail_pad, 3)
        beat_timings.append({"id": b["id"], "start": prev, "end": end_t})
        prev = end_t

    total_sec = beat_timings[-1]["end"]
    out_json = os.path.join(SRC_DATA_DIR, f"{vid}_timings.json")
    with open(out_json, "w", encoding="utf-8") as jf:
        json.dump(
            {
                "totalDurationSec": total_sec,
                "durationInFrames": round(total_sec * FPS),
                "beats": beat_timings,
                "pills": pills,
            },
            jf,
            indent=2,
            ensure_ascii=False,
        )
    print(f"{vid}: {total_sec:.2f}s ({round(total_sec * FPS)}f), {len(pills)} pills, beats={[round(b['end'],2) for b in beat_timings]}")
    return total_sec, beat_timings


def write_wav(path, samples, sr=SR):
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(struct.pack(f"<{len(samples)}h", *[max(-32767, min(32767, int(s * 32767))) for s in samples]))


def gen_shared_sfx_and_beds(max_sec=44.0):
    sr = SR
    # boom, whoosh, click, stamp at 48 kHz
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
        pulse = 0.55 + 0.45 * (0.5 + 0.5 * math.sin(2 * math.pi * 2.4 * t - math.pi / 2)) ** 2
        pad = math.sin(2 * math.pi * f1 * t) * 0.42 + math.sin(2 * math.pi * f2 * t) * 0.28 + math.sin(2 * math.pi * f3 * t) * 0.16
        attack = min(1.0, t / 0.06)
        bed.append(pad * pulse * attack * 0.28)
    write_wav(os.path.join(AUDIO_DIR, "music_bed.wav"), bed, sr)


def mix_audio(vid: str, total_sec: float, beats: list):
    inputs = ["-i", os.path.join(AUDIO_DIR, "music_bed.wav"), "-i", os.path.join(AUDIO_DIR, f"{vid}_vo.mp3")]
    parts = [
        f"[0:a]aresample={SR},aformat=channel_layouts=stereo,equalizer=f=2000:width_type=o:width=1.4:g=-3.5,volume=0.30[bed_raw]",
        f"[1:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=85,equalizer=f=2400:width_type=o:width=1.2:g=2.2,apad=whole_dur={total_sec:.3f},volume=1.20,asplit=2[vo_mix][vo_sc]",
        "[bed_raw][vo_sc]sidechaincompress=threshold=0.018:ratio=4.8:attack=12:release=160:makeup=1[bed_duck]",
    ]
    labels = ["[bed_duck]", "[vo_mix]"]
    cues = [("sfx_boom.wav", 0, 0.50), ("sfx_click.wav", 33, 0.42)]
    for i, b in enumerate(beats[1:], start=1):
        sf = int(b["start"] * FPS)
        cues.append(("sfx_whoosh.wav", max(0, sf - 4), 0.35))
        if i in (1, 2, 3):
            cues.append(("sfx_boom.wav", sf + 1, 0.45))
        cues.append(("sfx_click.wav", sf + 36, 0.36))
        cues.append(("sfx_stamp.wav", sf + 48, 0.46))

    for idx, (fn, frame_num, vol) in enumerate(cues, start=2):
        fpath = os.path.join(AUDIO_DIR, fn)
        if not os.path.exists(fpath):
            continue
        inputs.extend(["-i", fpath])
        ms = int((frame_num / FPS) * 1000)
        lbl = f"[s{idx}]"
        parts.append(f"[{idx}:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=65,volume={vol},adelay={ms}|{ms}{lbl}")
        labels.append(lbl)

    out_wav = os.path.join(OUT_DIR, f"{vid}_mix.wav")
    master_audio_two_pass(inputs, parts, labels, total_sec, out_wav, sr=SR, target_i=-14.0, target_tp=-1.5, target_lra=5.5)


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
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="", help="Comma-separated video ids to process (default: all)")
    args = ap.parse_args()
    targets = {x.strip() for x in args.only.split(",") if x.strip()}
    gen_shared_sfx_and_beds(44.0)
    for vid, cfg in SCRIPTS.items():
        if targets and vid not in targets:
            continue
        total_sec, beats = await gen_vo(vid, cfg)
        mix_audio(vid, total_sec, beats)
    if not targets:
        fetch_archival_images()


if __name__ == "__main__":
    asyncio.run(main())
