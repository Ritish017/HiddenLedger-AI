import asyncio
import json
import math
import os
import random
import struct
import wave
import edge_tts

SCRIPT_BEATS = [
    {
        "id": "hook",
        "text": "In 1925, a con man walked into Paris and sold the Eiffel Tower for scrap metal.",
    },
    {
        "id": "anchor",
        "text": "Victor Lustig saw a newspaper article saying the tower was rusting and costing the city a fortune.",
    },
    {
        "id": "mechanism",
        "text": "So he forged government stationery, invited six scrap dealers to a luxury hotel, and whispered a secret: Paris wanted it torn down quietly.",
    },
    {
        "id": "bribe",
        "text": "Then he picked the most insecure buyer, André Poisson, and hinted he needed a bribe to guarantee the contract.",
    },
    {
        "id": "silence",
        "text": "Poisson handed over a suitcase of cash. When he realized the truth, he was too humiliated to call the police.",
    },
    {
        "id": "twist",
        "text": "So a month later, Lustig came back... and tried to sell the Eiffel Tower a second time.",
    },
]

FULL_TEXT = " ".join(b["text"] for b in SCRIPT_BEATS)
VOICE = "en-US-GuyNeural"
RATE = "+6%"

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio")
SRC_DIR = os.path.join(BASE_DIR, "src")
os.makedirs(AUDIO_DIR, exist_ok=True)
os.makedirs(SRC_DIR, exist_ok=True)


async def generate_voiceover():
    out_mp3 = os.path.join(AUDIO_DIR, "voiceover.mp3")
    communicate = edge_tts.Communicate(FULL_TEXT, VOICE, rate=RATE, boundary="WordBoundary")
    words = []
    with open(out_mp3, "wb") as f:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start_sec = chunk["offset"] / 10_000_000.0
                dur_sec = chunk["duration"] / 10_000_000.0
                words.append({
                    "word": chunk["text"],
                    "start": round(start_sec, 3),
                    "end": round(start_sec + dur_sec, 3),
                })

    # Group words into tight 2-4 word EarnEdits-style pill captions
    pills = []
    buf = []
    for w in words:
        buf.append(w)
        ends_sentence = w["word"].endswith((".", ",", ":", "!", "?", "—"))
        if len(buf) >= 3 or (len(buf) >= 2 and ends_sentence):
            pills.append({
                "text": " ".join(x["word"] for x in buf),
                "start": buf[0]["start"],
                "end": buf[-1]["end"],
            })
            buf = []
    if buf:
        pills.append({
            "text": " ".join(x["word"] for x in buf),
            "start": buf[0]["start"],
            "end": buf[-1]["end"],
        })

    # Compute beat start/end times by matching cumulative word counts
    beat_timings = []
    cursor = 0
    for b in SCRIPT_BEATS:
        b_words = b["text"].replace("...", " ").split()
        count = len(b_words)
        slice_words = words[cursor: cursor + count]
        if slice_words:
            beat_timings.append({
                "id": b["id"],
                "text": b["text"],
                "start": slice_words[0]["start"],
                "end": slice_words[-1]["end"],
            })
        cursor += count

    total_duration = (words[-1]["end"] + 1.2) if words else 40.0
    payload = {
        "totalDurationSec": round(total_duration, 3),
        "beats": beat_timings,
        "pills": pills,
        "words": words,
    }
    with open(os.path.join(SRC_DIR, "timings.json"), "w", encoding="utf-8") as jf:
        json.dump(payload, jf, indent=2, ensure_ascii=False)
    print(f"Generated voiceover: {total_duration:.2f}s, {len(words)} words, {len(pills)} pills")


def write_wav(path, samples, sample_rate=44100):
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        packed = struct.pack(f"<{len(samples)}h", *[max(-32767, min(32767, int(s * 32767))) for s in samples])
        wf.writeframes(packed)


def generate_sfx_and_music(duration_sec=44.0):
    sr = 44100

    # 1. Deep documentary bass boom (0.9s)
    n_boom = int(sr * 0.9)
    boom = []
    phase = 0.0
    for i in range(n_boom):
        t = i / sr
        freq = 110.0 * math.exp(-t * 5.0) + 42.0
        phase += 2.0 * math.pi * freq / sr
        env = math.exp(-t * 3.8) * min(1.0, t / 0.008)
        boom.append(math.sin(phase) * env * 0.78)
    write_wav(os.path.join(AUDIO_DIR, "sfx_boom.wav"), boom, sr)

    # 2. Airy transition whoosh (0.45s)
    n_whoosh = int(sr * 0.45)
    whoosh = []
    lp = 0.0
    for i in range(n_whoosh):
        t = i / sr
        env = math.sin(math.pi * (t / 0.45)) ** 1.6
        noise = random.uniform(-1.0, 1.0)
        alpha = 0.04 + 0.25 * math.sin(math.pi * (t / 0.45))
        lp = lp + alpha * (noise - lp)
        whoosh.append(lp * env * 0.55)
    write_wav(os.path.join(AUDIO_DIR, "sfx_whoosh.wav"), whoosh, sr)

    # 3. Typewriter / paper mechanical click (0.09s)
    n_click = int(sr * 0.09)
    click = []
    for i in range(n_click):
        t = i / sr
        env = math.exp(-t * 65.0)
        sig = (math.sin(2 * math.pi * 1250 * t) * 0.5 + random.uniform(-0.5, 0.5)) * env
        click.append(sig * 0.65)
    write_wav(os.path.join(AUDIO_DIR, "sfx_click.wav"), click, sr)

    # 4. Rubber stamp / desk thud (0.28s)
    n_stamp = int(sr * 0.28)
    stamp = []
    for i in range(n_stamp):
        t = i / sr
        env = math.exp(-t * 16.0)
        thud = math.sin(2 * math.pi * (140 * math.exp(-t * 12) + 55) * t) * 0.7
        snap = random.uniform(-0.35, 0.35) * math.exp(-t * 50.0)
        stamp.append((thud + snap) * env * 0.8)
    write_wav(os.path.join(AUDIO_DIR, "sfx_stamp.wav"), stamp, sr)

    # 5. Moody dark documentary pulsing synth & strings underscore
    n_bed = int(sr * duration_sec)
    bed = []
    # D minor progression: Dm (D2, A2, F3) -> Bb (Bb1, F2, D3) -> Gm (G1, D2, Bb2) -> A7 (A1, E2, C#3)
    chords = [
        (73.42, 110.00, 174.61),
        (58.27, 87.31, 146.83),
        (49.00, 73.42, 116.54),
        (55.00, 82.41, 138.59),
    ]
    beat_hz = 2.0  # 120 BPM subtle pulse
    for i in range(n_bed):
        t = i / sr
        chord_idx = int(t / 4.0) % len(chords)
        f1, f2, f3 = chords[chord_idx]
        # Soft sub-pulse
        pulse = 0.55 + 0.45 * (0.5 + 0.5 * math.sin(2 * math.pi * beat_hz * t - math.pi / 2)) ** 2
        pad = (
            math.sin(2 * math.pi * f1 * t) * 0.42
            + math.sin(2 * math.pi * f2 * t) * 0.28
            + math.sin(2 * math.pi * f3 * t) * 0.16
            + math.sin(2 * math.pi * (f3 * 2.002) * t) * 0.06
        )
        # Gentle fade in/out
        fade = min(1.0, t / 1.2) * min(1.0, max(0.0, (duration_sec - t) / 1.5))
        bed.append(pad * pulse * fade * 0.28)
    write_wav(os.path.join(AUDIO_DIR, "music_bed.wav"), bed, sr)
    print("Generated SFX & music bed.")


if __name__ == "__main__":
    asyncio.run(generate_voiceover())
    with open(os.path.join(SRC_DIR, "timings.json"), encoding="utf-8") as f:
        dur = json.load(f)["totalDurationSec"]
    generate_sfx_and_music(dur + 2.0)
