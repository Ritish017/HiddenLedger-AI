"""Generate edge-tts voiceover, word-synced subtitle pills, procedural SFX, and underscore.

Usage:
    python scripts/generate_audio_and_sfx.py [path/to/script.json]

`script.json` format (optional; falls back to built-in example):
{
  "voice": "en-US-GuyNeural",
  "rate": "+6%",
  "beats": [
    {"id": "hook", "text": "..."},
    ...
  ]
}
"""
import asyncio
import json
import math
import os
import random
import re
import struct
import subprocess
import sys
import wave
import edge_tts

DEFAULT_BEATS = [
    {"id": "hook", "text": "In 1925, a con man walked into Paris and sold the Eiffel Tower for scrap metal."},
    {"id": "anchor", "text": "Victor Lustig saw a newspaper article saying the tower was rusting and costing the city a fortune."},
    {"id": "mechanism", "text": "So he forged government stationery, invited six scrap dealers to a luxury hotel, and whispered a secret: Paris wanted it torn down quietly."},
    {"id": "bribe", "text": "Then he picked the most insecure buyer, André Poisson, and hinted he needed a bribe to guarantee the contract."},
    {"id": "silence", "text": "Poisson handed over a suitcase of cash. When he realized the truth, he was too humiliated to call the police."},
    {"id": "twist", "text": "So a month later, Lustig came back... and tried to sell the Eiffel Tower a second time."},
]


def load_config(project_dir: str):
    if len(sys.argv) > 1 and os.path.exists(sys.argv[1]):
        with open(sys.argv[1], encoding="utf-8") as f:
            return json.load(f)
    default_cfg = os.path.join(project_dir, "script.json")
    if os.path.exists(default_cfg):
        with open(default_cfg, encoding="utf-8") as f:
            return json.load(f)
    return {"voice": "en-US-GuyNeural", "rate": "+6%", "beats": DEFAULT_BEATS}


async def generate_voiceover(cfg: dict, audio_dir: str, src_dir: str):
    beats = cfg["beats"]
    full_text = " ".join(b["text"] for b in beats)
    voice = cfg.get("voice", "en-US-GuyNeural")
    rate = cfg.get("rate", "+6%")

    raw_mp3 = os.path.join(audio_dir, "voiceover.raw.mp3")
    out_mp3 = os.path.join(audio_dir, "voiceover.mp3")
    communicate = edge_tts.Communicate(full_text, voice, rate=rate, boundary="WordBoundary")
    words = []
    with open(raw_mp3, "wb") as f:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start_sec = chunk["offset"] / 10_000_000.0
                dur_sec = chunk["duration"] / 10_000_000.0
                words.append({"word": chunk["text"], "start": start_sec, "end": start_sec + dur_sec})

    # Trim edge-tts opening silence (>40ms) down to 25ms and shift WordBoundary cues
    sil = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", raw_mp3, "-t", "1.5", "-af", "silencedetect=n=-38dB:d=0.04", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    trim_sec = 0.0
    m_s = re.search(r"silence_start:\s*([0-9.]+)", sil.stderr)
    m_e = re.search(r"silence_end:\s*([0-9.]+)", sil.stderr)
    if m_s and m_e and float(m_s.group(1)) <= 0.03 and float(m_e.group(1)) > 0.04:
        trim_sec = round(float(m_e.group(1)) - 0.025, 4)
    if trim_sec > 0:
        subprocess.run(
            ["ffmpeg", "-y", "-i", raw_mp3, "-ss", f"{trim_sec:.4f}", "-ar", "48000", "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k", out_mp3],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        os.remove(raw_mp3)
    else:
        os.replace(raw_mp3, out_mp3)
    for w in words:
        w["start"] = max(0.0, round(w["start"] - trim_sec, 3))
        w["end"] = max(w["start"] + 0.02, round(w["end"] - trim_sec, 3))

    # Group into 2-4 word pill captions, breaking cleanly on speech pauses
    pills, buf = [], []
    for i, w in enumerate(words):
        buf.append(w)
        gap = (words[i + 1]["start"] - w["end"]) if i + 1 < len(words) else 99.0
        if len(buf) >= 3 or gap > 0.28:
            pills.append({
                "text": " ".join(x["word"] for x in buf),
                "start": buf[0]["start"],
                "end": buf[-1]["end"],
            })
            buf = []
    if buf:
        pills.append({"text": " ".join(x["word"] for x in buf), "start": buf[0]["start"], "end": buf[-1]["end"]})

    # Detect major inter-sentence pauses to align beats cleanly
    pauses = []
    for i in range(len(words) - 1):
        gap = words[i + 1]["start"] - words[i]["end"]
        if gap > 0.45:
            pauses.append((gap, words[i]["end"], words[i + 1]["start"]))

    # Match top (len(beats) - 1) longest pauses chronologically if counts align
    tail_pad = float(cfg.get("tailPadSec", 0.25))
    beat_timings = []
    if len(pauses) >= len(beats) - 1:
        top_pauses = sorted(sorted(pauses, key=lambda x: x[0], reverse=True)[: len(beats) - 1], key=lambda x: x[1])
        prev_start = 0.0
        for idx, b in enumerate(beats):
            if idx < len(top_pauses):
                end_t = round((top_pauses[idx][1] + top_pauses[idx][2]) / 2.0, 3)
            else:
                end_t = round((words[-1]["end"] + tail_pad), 3)
            beat_timings.append({"id": b["id"], "text": b["text"], "start": prev_start, "end": end_t})
            prev_start = end_t
    else:
        total_t = (words[-1]["end"] + tail_pad) if words else 38.0
        step = total_t / max(1, len(beats))
        for idx, b in enumerate(beats):
            beat_timings.append({
                "id": b["id"],
                "text": b["text"],
                "start": round(idx * step, 3),
                "end": round((idx + 1) * step, 3),
            })

    total_duration = beat_timings[-1]["end"] if beat_timings else 38.0
    payload = {
        "totalDurationSec": round(total_duration, 3),
        "beats": beat_timings,
        "pills": pills,
        "words": words,
    }
    with open(os.path.join(src_dir, "timings.json"), "w", encoding="utf-8") as jf:
        json.dump(payload, jf, indent=2, ensure_ascii=False)
    print(f"Generated voiceover: {total_duration:.2f}s, {len(words)} words, {len(pills)} pills")
    return total_duration


def write_wav(path: str, samples: list[float], sample_rate: int = 48000):
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        packed = struct.pack(
            f"<{len(samples)}h",
            *[max(-32767, min(32767, int(s * 32767))) for s in samples],
        )
        wf.writeframes(packed)


def generate_sfx_and_music(audio_dir: str, duration_sec: float, loop_mode: bool = True):
    sr = 48000

    # 1. Deep documentary bass boom (0.9s)
    boom, phase = [], 0.0
    for i in range(int(sr * 0.9)):
        t = i / sr
        freq = 110.0 * math.exp(-t * 5.0) + 42.0
        phase += 2.0 * math.pi * freq / sr
        env = math.exp(-t * 3.8) * min(1.0, t / 0.008)
        boom.append(math.sin(phase) * env * 0.78)
    write_wav(os.path.join(audio_dir, "sfx_boom.wav"), boom, sr)

    # 2. Airy transition whoosh (0.45s)
    whoosh, lp = [], 0.0
    for i in range(int(sr * 0.45)):
        t = i / sr
        env = math.sin(math.pi * (t / 0.45)) ** 1.6
        noise = random.uniform(-1.0, 1.0)
        alpha = 0.04 + 0.25 * math.sin(math.pi * (t / 0.45))
        lp = lp + alpha * (noise - lp)
        whoosh.append(lp * env * 0.55)
    write_wav(os.path.join(audio_dir, "sfx_whoosh.wav"), whoosh, sr)

    # 3. Typewriter / UI card click (0.09s)
    click = []
    for i in range(int(sr * 0.09)):
        t = i / sr
        env = math.exp(-t * 65.0)
        click.append((math.sin(2 * math.pi * 1250 * t) * 0.5 + random.uniform(-0.5, 0.5)) * env * 0.65)
    write_wav(os.path.join(audio_dir, "sfx_click.wav"), click, sr)

    # 4. Rubber stamp / desk thud (0.28s)
    stamp = []
    for i in range(int(sr * 0.28)):
        t = i / sr
        env = math.exp(-t * 16.0)
        thud = math.sin(2 * math.pi * (140 * math.exp(-t * 12) + 55) * t) * 0.7
        snap = random.uniform(-0.35, 0.35) * math.exp(-t * 50.0)
        stamp.append((thud + snap) * env * 0.8)
    write_wav(os.path.join(audio_dir, "sfx_stamp.wav"), stamp, sr)

    # 5. Moody D-minor pulsing documentary synth underscore
    chords = [
        (73.42, 110.00, 174.61),
        (58.27, 87.31, 146.83),
        (49.00, 73.42, 116.54),
        (55.00, 82.41, 138.59),
    ]
    bed = []
    for i in range(int(sr * duration_sec)):
        t = i / sr
        f1, f2, f3 = chords[int(t / 4.0) % len(chords)]
        pulse = 0.55 + 0.45 * (0.5 + 0.5 * math.sin(2 * math.pi * 2.0 * t - math.pi / 2)) ** 2
        pad = (
            math.sin(2 * math.pi * f1 * t) * 0.42
            + math.sin(2 * math.pi * f2 * t) * 0.28
            + math.sin(2 * math.pi * f3 * t) * 0.16
            + math.sin(2 * math.pi * (f3 * 2.002) * t) * 0.06
        )
        fade = min(1.0, t / 0.08) * (1.0 if loop_mode else min(1.0, max(0.0, (duration_sec - t) / 1.5)))
        bed.append(pad * pulse * fade * 0.28)
    write_wav(os.path.join(audio_dir, "music_bed.wav"), bed, sr)
    print(f"Generated SFX & {duration_sec:.2f}s music bed.")


if __name__ == "__main__":
    project_dir = os.getcwd()
    audio_dir = os.path.join(project_dir, "public", "audio")
    src_dir = os.path.join(project_dir, "src")
    os.makedirs(audio_dir, exist_ok=True)
    os.makedirs(src_dir, exist_ok=True)

    cfg = load_config(project_dir)
    dur = asyncio.run(generate_voiceover(cfg, audio_dir, src_dir))
    generate_sfx_and_music(audio_dir, dur + 0.6, loop_mode=bool(cfg.get("loopMode", True)))
