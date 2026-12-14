import asyncio
import json
import math
import os
import struct
import subprocess
import wave
import edge_tts

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio")
SRC_DATA_DIR = os.path.join(BASE_DIR, "src", "data")
OUT_DIR = os.path.join(BASE_DIR, "out")
FPS = 30.0
SR = 48000

CFG = {
    "id": "v9_knight_capital",
    "voice": "en-US-GuyNeural",
    "rate": "+10%",
    "tail_pad_sec": 0.14,
    "chords": [
        (65.41, 98.00, 146.83),   # Cm9 urgency tension
        (58.27, 87.31, 130.81),   # Bb
        (51.91, 77.78, 116.54),   # Ab
        (49.00, 73.42, 110.00),   # G tension turnaround -> Cm loop
    ],
    "pulse_hz": 3.2,
    "beats": [
        {
            "id": "hook",
            "text": "Your firm is bleeding a hundred sixty-three thousand dollars every single second, because one server skipped a single click.",
        },
        {
            "id": "deploy",
            "text": "At nine thirty A.M., Knight Capital accidentally deployed legacy code called PowerPeg across seven of its eight trading servers.",
        },
        {
            "id": "glitch",
            "text": "The eighth blade woke up a retired test flag and flooded the New York Stock Exchange with millions of blind orders.",
        },
        {
            "id": "burn",
            "text": "In just forty-five minutes, engineers burned four hundred forty million dollars and wiped out four times the company's yearly profit.",
        },
        {
            "id": "loop_bridge",
            "text": "One missed deployment check is the exact reason why",
        },
    ],
}


def write_wav(path: str, samples: list[float], sr: int = SR):
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(
            struct.pack(f"<{len(samples)}h", *[max(-32767, min(32767, int(s * 32767))) for s in samples])
        )


def gen_bed(dur: float) -> str:
    os.makedirs(AUDIO_DIR, exist_ok=True)
    chords = CFG["chords"]
    hz = CFG["pulse_hz"]
    bed = []
    # Align loop period cleanly so ending cycles seamlessly back to t=0
    n_samples = int(SR * (dur + 0.35))
    for i in range(n_samples):
        t = i / SR
        f1, f2, f3 = chords[int(t / 4.0) % len(chords)]
        pulse = 0.50 + 0.50 * (0.5 + 0.5 * math.sin(2 * math.pi * hz * t - math.pi / 2)) ** 2
        pad = (
            math.sin(2 * math.pi * f1 * t) * 0.42
            + math.sin(2 * math.pi * f2 * t) * 0.28
            + math.sin(2 * math.pi * f3 * t) * 0.16
            + math.sin(2 * math.pi * (f3 * 2.003) * t) * 0.05
        )
        # Fast 0.06s fade-in, zero tail fade-out for infinite loop continuity
        attack = min(1.0, t / 0.06)
        bed.append(pad * pulse * attack * 0.28)
    bed_path = os.path.join(AUDIO_DIR, f"{CFG['id']}_bed.wav")
    write_wav(bed_path, bed, SR)
    return bed_path


async def gen_vo():
    os.makedirs(AUDIO_DIR, exist_ok=True)
    os.makedirs(SRC_DATA_DIR, exist_ok=True)
    full_text = " ".join(b["text"] for b in CFG["beats"])
    out_mp3 = os.path.join(AUDIO_DIR, f"{CFG['id']}_vo.mp3")
    comm = edge_tts.Communicate(full_text, CFG["voice"], rate=CFG["rate"], boundary="WordBoundary")
    words = []
    with open(out_mp3, "wb") as f:
        async for ch in comm.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                s = ch["offset"] / 10_000_000.0
                d = ch["duration"] / 10_000_000.0
                words.append({"word": ch["text"], "start": round(s, 3), "end": round(s + d, 3)})

    # Group into punchy 2-3 word captions for safe center box
    pills, buf = [], []
    for i, w in enumerate(words):
        buf.append(w)
        gap = (words[i + 1]["start"] - w["end"]) if i + 1 < len(words) else 99.0
        if len(buf) >= 3 or gap > 0.24:
            pills.append({"text": " ".join(x["word"] for x in buf), "start": buf[0]["start"], "end": buf[-1]["end"]})
            buf = []
    if buf:
        pills.append({"text": " ".join(x["word"] for x in buf), "start": buf[0]["start"], "end": buf[-1]["end"]})

    # Trim silence threshold strictly and locate top 4 sentence pauses
    pauses = []
    for i in range(len(words) - 1):
        gap = words[i + 1]["start"] - words[i]["end"]
        if gap > 0.26:
            pauses.append((gap, words[i]["end"], words[i + 1]["start"]))
    top4 = sorted(sorted(pauses, key=lambda x: x[0], reverse=True)[:4], key=lambda x: x[1])

    beat_timings = []
    prev = 0.0
    for idx, b in enumerate(CFG["beats"]):
        if idx < len(top4):
            end_t = round((top4[idx][1] + top4[idx][2]) / 2.0, 3)
        else:
            end_t = round(words[-1]["end"] + CFG["tail_pad_sec"], 3)
        beat_timings.append({"id": b["id"], "start": prev, "end": end_t})
        prev = end_t

    total_sec = beat_timings[-1]["end"]
    out_json = os.path.join(SRC_DATA_DIR, f"{CFG['id']}_timings.json")
    with open(out_json, "w", encoding="utf-8") as jf:
        json.dump(
            {
                "totalDurationSec": total_sec,
                "durationInFrames": round(total_sec * FPS),
                "beats": beat_timings,
                "pills": pills,
                "words": words,
            },
            jf,
            indent=2,
            ensure_ascii=False,
        )
    print(f"VO ready: {total_sec:.2f}s ({round(total_sec * FPS)}f), {len(pills)} caption pills, beats={[round(b['end'], 2) for b in beat_timings]}")
    return total_sec, beat_timings


def mix_audio(bed_path: str, total_sec: float, beats: list):
    os.makedirs(OUT_DIR, exist_ok=True)
    vo_mp3 = os.path.join(AUDIO_DIR, f"{CFG['id']}_vo.mp3")
    inputs = ["-i", bed_path, "-i", vo_mp3]
    parts = [
        # Carve 2 kHz pocket for razor-sharp speech on phone speakers
        f"[0:a]aresample={SR},aformat=channel_layouts=stereo,equalizer=f=2000:width_type=o:width=1.4:g=-3.5,volume=0.30[bed_raw]",
        f"[1:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=85,equalizer=f=2400:width_type=o:width=1.2:g=2.2,apad=whole_dur={total_sec:.3f},volume=1.20,asplit=2[vo_mix][vo_sc]",
        "[bed_raw][vo_sc]sidechaincompress=threshold=0.018:ratio=4.8:attack=12:release=160:makeup=1[bed_duck]",
    ]
    labels = ["[bed_duck]", "[vo_mix]"]

    cues = [
        ("sfx_boom.wav", 0, 0.52),
        ("sfx_click.wav", 33, 0.45),   # 1.1s pattern-interrupt micro-snap in Beat 1!
    ]
    for i, b in enumerate(beats[1:], start=1):
        sf = int(b["start"] * FPS)
        cues.append(("sfx_whoosh.wav", max(0, sf - 4), 0.36))
        if i in (1, 2, 3):
            cues.append(("sfx_boom.wav", sf + 1, 0.46))
        if i in (2, 3):
            cues.append(("sfx_stamp.wav", sf + 24, 0.50))
        cues.append(("sfx_click.wav", sf + 36, 0.36))

    for idx, (fn, frame_num, vol) in enumerate(cues, start=2):
        fpath = os.path.join(AUDIO_DIR, fn)
        if not os.path.exists(fpath):
            continue
        inputs.extend(["-i", fpath])
        ms = int((frame_num / FPS) * 1000)
        lbl = f"[s{idx}]"
        parts.append(f"[{idx}:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=65,volume={vol},adelay={ms}|{ms}{lbl}")
        labels.append(lbl)

    parts.append(
        f"{''.join(labels)}amix=inputs={len(labels)}:duration=first:dropout_transition=0:normalize=0,"
        "loudnorm=I=-13.2:TP=-1.0:LRA=5.5[out]"
    )
    out_wav = os.path.join(OUT_DIR, f"{CFG['id']}_mix.wav")
    subprocess.run(
        ["ffmpeg", "-y", *inputs, "-filter_complex", ";".join(parts), "-map", "[out]", "-ar", str(SR), "-t", f"{total_sec:.3f}", out_wav],
        check=True,
    )
    print("Mastered broadcast mix (-13.2 LUFS / 48 kHz):", out_wav)


async def main():
    total_sec, beats = await gen_vo()
    bed_path = gen_bed(total_sec)
    mix_audio(bed_path, total_sec, beats)


if __name__ == "__main__":
    asyncio.run(main())
