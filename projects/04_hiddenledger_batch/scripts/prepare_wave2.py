import asyncio
import json
import math
import os
import random
import struct
import subprocess
import wave
import edge_tts

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio")
SRC_DATA_DIR = os.path.join(BASE_DIR, "src", "data")
OUT_DIR = os.path.join(BASE_DIR, "out")
FPS = 30.0

SCRIPTS = {
    "v6_barings": {
        "voice": "en-GB-RyanNeural",
        "rate": "+7%",
        "chords": [(65.41, 98.0, 155.56), (58.27, 87.31, 138.59), (51.91, 77.78, 123.47), (49.0, 73.42, 116.54)],
        "pulse_hz": 2.4,
        "vol_bed": 0.24,
        "beats": [
            {"id": "hook", "text": "In 1995, one twenty-eight-year-old trader bankrupted Britain's oldest merchant bank using a secret account numbered eighty-eight-eight-eight-eight."},
            {"id": "setup", "text": "Nick Leeson ran Barings Futures in Singapore, controlling both the trading floor and the back office with zero oversight."},
            {"id": "crash", "text": "When the Kobe earthquake hammered Tokyo stocks, Leeson hid over one point three billion dollars in losses inside that hidden error ledger."},
            {"id": "collapse", "text": "By February twenty-sixth, the two-hundred-thirty-three-year-old bank collapsed overnight and was sold to ING for a single British pound."},
            {"id": "twist", "text": "A royal fortune erased by one trader nobody checked."},
        ],
    },
    "v7_kodak": {
        "voice": "en-US-AndrewNeural",
        "rate": "+6%",
        "chords": [(73.42, 110.0, 164.81), (82.41, 123.47, 185.0), (65.41, 98.0, 146.83), (55.0, 82.41, 130.81)],
        "pulse_hz": 1.6,
        "vol_bed": 0.22,
        "beats": [
            {"id": "hook", "text": "In 1975, an engineer handed Kodak the very first digital camera, and executives begged him to keep it a secret."},
            {"id": "prototype", "text": "Steven Sasson built an eight-pound machine from toaster parts and a cassette tape that took twenty-three seconds to snap a zero-point-zero-one-megapixel photo."},
            {"id": "buried", "text": "Terrified of killing their profitable film rolls, bosses said it was cute, then told him not to tell anyone."},
            {"id": "fall", "text": "Thirty-seven years later, Kodak filed for bankruptcy the exact same year Instagram sold for a billion dollars."},
            {"id": "twist", "text": "Kodak didn't miss the future. They invented it, then locked it in a safe."},
        ],
    },
    "v8_flashcrash": {
        "voice": "en-GB-RyanNeural",
        "rate": "+8%",
        "chords": [(61.74, 92.5, 138.59), (55.0, 82.41, 123.47), (49.0, 73.42, 110.0), (58.27, 87.31, 130.81)],
        "pulse_hz": 3.0,
        "vol_bed": 0.26,
        "beats": [
            {"id": "hook", "text": "In 2010, a lone trader in sweatpants wiped one trillion dollars off Wall Street in thirty-six minutes from his parents' bedroom."},
            {"id": "method", "text": "Working from suburban West London, Navinder Singh Sarao modified software to flood Chicago futures with fake sell orders he instantly canceled."},
            {"id": "crash", "text": "On May sixth, high-frequency algorithms panicked and triggered the infamous Flash Crash, plunging the Dow nearly one thousand points."},
            {"id": "arrest", "text": "Sarao pocketed forty million dollars and kept driving a battered hatchback until US marshals knocked on his door five years later."},
            {"id": "twist", "text": "Global markets shattered by one computer in Hounslow."},
        ],
    },
}


def write_wav(path, samples, sr=44100):
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(struct.pack(f"<{len(samples)}h", *[max(-32767, min(32767, int(s * 32767))) for s in samples]))


def gen_bed(vid: str, cfg: dict, dur: float):
    sr = 44100
    chords = cfg["chords"]
    hz = cfg["pulse_hz"]
    bed = []
    for i in range(int(sr * (dur + 1.0))):
        t = i / sr
        f1, f2, f3 = chords[int(t / 3.5) % len(chords)]
        pulse = 0.52 + 0.48 * (0.5 + 0.5 * math.sin(2 * math.pi * hz * t - math.pi / 2)) ** 2
        pad = math.sin(2 * math.pi * f1 * t) * 0.42 + math.sin(2 * math.pi * f2 * t) * 0.28 + math.sin(2 * math.pi * f3 * t) * 0.16
        fade = min(1.0, t / 0.8) * min(1.0, max(0.0, (dur - t) / 1.0))
        bed.append(pad * pulse * fade * 0.28)
    bed_path = os.path.join(AUDIO_DIR, f"{vid}_bed.wav")
    write_wav(bed_path, bed, sr)
    return bed_path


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

    pills, buf = [], []
    for i, w in enumerate(words):
        buf.append(w)
        gap = (words[i + 1]["start"] - w["end"]) if i + 1 < len(words) else 99.0
        if len(buf) >= 3 or gap > 0.25:
            pills.append({"text": " ".join(x["word"] for x in buf), "start": buf[0]["start"], "end": buf[-1]["end"]})
            buf = []
    if buf:
        pills.append({"text": " ".join(x["word"] for x in buf), "start": buf[0]["start"], "end": buf[-1]["end"]})

    pauses = []
    for i in range(len(words) - 1):
        gap = words[i + 1]["start"] - words[i]["end"]
        if gap > 0.30:
            pauses.append((gap, words[i]["end"], words[i + 1]["start"]))
    top4 = sorted(sorted(pauses, key=lambda x: x[0], reverse=True)[:4], key=lambda x: x[1])

    beat_timings = []
    prev = 0.0
    for idx, b in enumerate(beats):
        if idx < len(top4):
            end_t = round((top4[idx][1] + top4[idx][2]) / 2.0, 3)
        else:
            end_t = round(words[-1]["end"] + 1.1, 3)
        beat_timings.append({"id": b["id"], "start": prev, "end": end_t})
        prev = end_t

    total_sec = beat_timings[-1]["end"]
    out_json = os.path.join(SRC_DATA_DIR, f"{vid}_timings.json")
    with open(out_json, "w", encoding="utf-8") as jf:
        json.dump({"totalDurationSec": total_sec, "beats": beat_timings, "pills": pills}, jf, indent=2, ensure_ascii=False)
    print(f"{vid}: {total_sec:.2f}s ({round(total_sec*30)}f), {len(pills)} pills, beats={[round(b['end'],2) for b in beat_timings]}")
    return total_sec, beat_timings


def mix_audio(vid: str, cfg: dict, bed_path: str, total_sec: float, beats: list):
    inputs = ["-i", bed_path, "-i", os.path.join(AUDIO_DIR, f"{vid}_vo.mp3")]
    parts = [
        f"[0:a]aresample=44100,aformat=channel_layouts=stereo,volume={cfg['vol_bed']}[bed]",
        f"[1:a]aresample=44100,aformat=channel_layouts=stereo,apad=whole_dur={total_sec:.3f},volume=1.22[vo]",
    ]
    labels = ["[bed]", "[vo]"]
    cues = []
    for i, b in enumerate(beats):
        sf = int(b["start"] * FPS)
        if i == 0 or i in (2, 4):
            cues.append(("sfx_boom.wav", sf + 1, 0.44))
        if i > 0:
            cues.append(("sfx_whoosh.wav", max(0, sf - 4), 0.34))
        cues.append(("sfx_click.wav", sf + 42, 0.34))

    for idx, (fn, frame_num, vol) in enumerate(cues, start=2):
        inputs.extend(["-i", os.path.join(AUDIO_DIR, fn)])
        ms = int((frame_num / FPS) * 1000)
        lbl = f"[s{idx}]"
        parts.append(f"[{idx}:a]aresample=44100,aformat=channel_layouts=stereo,volume={vol},adelay={ms}|{ms}{lbl}")
        labels.append(lbl)

    parts.append(f"{''.join(labels)}amix=inputs={len(labels)}:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95,loudnorm=I=-13.0:LRA=4.0:TP=-1.0[out]")
    out_wav = os.path.join(OUT_DIR, f"{vid}_mix.wav")
    subprocess.run(["ffmpeg", "-y", *inputs, "-filter_complex", ";".join(parts), "-map", "[out]", "-t", f"{total_sec:.3f}", out_wav], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"Mixed {out_wav}")


async def main():
    for vid, cfg in SCRIPTS.items():
        total_sec, beats = await gen_vo(vid, cfg)
        bed_path = gen_bed(vid, cfg, total_sec)
        mix_audio(vid, cfg, bed_path, total_sec, beats)


if __name__ == "__main__":
    asyncio.run(main())
