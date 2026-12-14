import argparse
import asyncio
import json
import math
import os
import struct
import wave
from audio_master_utils import FPS, SR, generate_edge_tts_trimmed, master_audio_two_pass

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
        "rate": "+9%",
        "tail_pad_sec": 0.14,
        "chords": [(61.74, 92.5, 138.59), (55.0, 82.41, 123.47), (49.0, 73.42, 110.0), (58.27, 87.31, 130.81)],
        "pulse_hz": 3.2,
        "vol_bed": 0.28,
        "beats": [
            {"id": "hook", "text": "Every Wall Street algorithm is dumping stocks in sheer panic, and a guy in sweatpants caused it."},
            {"id": "method", "text": "From his West London bedroom, Navinder Singh Sarao modified code to flood Chicago futures with fake sell walls he instantly canceled."},
            {"id": "crash", "text": "High-frequency bots panicked and plunged the Dow nearly one thousand points, erasing one trillion dollars in thirty-six minutes."},
            {"id": "arrest", "text": "Sarao pocketed forty million dollars and drove a beat-up hatchback until marshals arrived five years later."},
            {"id": "twist", "text": "One bedroom computer in Hounslow is the exact reason why"},
        ],
    },
}


def write_wav(path, samples, sr=SR):
    with wave.open(path, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(struct.pack(f"<{len(samples)}h", *[max(-32767, min(32767, int(s * 32767))) for s in samples]))


def gen_bed(vid: str, cfg: dict, dur: float):
    sr = SR
    chords = cfg["chords"]
    hz = cfg["pulse_hz"]
    bed = []
    for i in range(int(sr * (dur + 0.4))):
        t = i / sr
        f1, f2, f3 = chords[int(t / 3.5) % len(chords)]
        pulse = 0.52 + 0.48 * (0.5 + 0.5 * math.sin(2 * math.pi * hz * t - math.pi / 2)) ** 2
        pad = math.sin(2 * math.pi * f1 * t) * 0.42 + math.sin(2 * math.pi * f2 * t) * 0.28 + math.sin(2 * math.pi * f3 * t) * 0.16
        attack = min(1.0, t / 0.06)
        bed.append(pad * pulse * attack * 0.28)
    bed_path = os.path.join(AUDIO_DIR, f"{vid}_bed.wav")
    write_wav(bed_path, bed, sr)
    return bed_path


async def gen_vo(vid: str, cfg: dict):
    beats = cfg["beats"]
    full_text = " ".join(b["text"] for b in beats)
    out_mp3 = os.path.join(AUDIO_DIR, f"{vid}_vo.mp3")
    words = await generate_edge_tts_trimmed(full_text, cfg["voice"], cfg["rate"], out_mp3)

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

    tail_pad = float(cfg.get("tail_pad_sec", 0.14))
    beat_timings = []
    prev = 0.0
    for idx, b in enumerate(beats):
        if idx < len(top4):
            end_t = round((top4[idx][1] + top4[idx][2]) / 2.0, 3)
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
    print(f"{vid}: {total_sec:.2f}s ({round(total_sec*30)}f), {len(pills)} pills, beats={[round(b['end'],2) for b in beat_timings]}")
    return total_sec, beat_timings


def mix_audio(vid: str, cfg: dict, bed_path: str, total_sec: float, beats: list):
    inputs = ["-i", bed_path, "-i", os.path.join(AUDIO_DIR, f"{vid}_vo.mp3")]
    parts = [
        f"[0:a]aresample={SR},aformat=channel_layouts=stereo,equalizer=f=2000:width_type=o:width=1.4:g=-3.5,volume={cfg['vol_bed']}[bed_raw]",
        f"[1:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=85,equalizer=f=2400:width_type=o:width=1.2:g=2.2,apad=whole_dur={total_sec:.3f},volume=1.22,asplit=2[vo_mix][vo_sc]",
        "[bed_raw][vo_sc]sidechaincompress=threshold=0.018:ratio=4.8:attack=12:release=160:makeup=1[bed_duck]",
    ]
    labels = ["[bed_duck]", "[vo_mix]"]
    cues = [("sfx_boom.wav", 0, 0.50), ("sfx_click.wav", 32, 0.42)]
    for i, b in enumerate(beats[1:], start=1):
        sf = int(b["start"] * FPS)
        cues.append(("sfx_whoosh.wav", max(0, sf - 4), 0.35))
        if i in (1, 2, 3):
            cues.append(("sfx_boom.wav", sf + 1, 0.45))
        cues.append(("sfx_click.wav", sf + 36, 0.36))

    for idx, (fn, frame_num, vol) in enumerate(cues, start=2):
        inputs.extend(["-i", os.path.join(AUDIO_DIR, fn)])
        ms = int((frame_num / FPS) * 1000)
        lbl = f"[s{idx}]"
        parts.append(f"[{idx}:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=65,volume={vol},adelay={ms}|{ms}{lbl}")
        labels.append(lbl)

    out_wav = os.path.join(OUT_DIR, f"{vid}_mix.wav")
    master_audio_two_pass(inputs, parts, labels, total_sec, out_wav, sr=SR, target_i=-14.0, target_tp=-1.5, target_lra=5.5)


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="", help="Comma-separated video ids to process (default: all)")
    args = ap.parse_args()
    targets = {x.strip() for x in args.only.split(",") if x.strip()}
    for vid, cfg in SCRIPTS.items():
        if targets and vid not in targets:
            continue
        total_sec, beats = await gen_vo(vid, cfg)
        bed_path = gen_bed(vid, cfg, total_sec)
        mix_audio(vid, cfg, bed_path, total_sec, beats)


if __name__ == "__main__":
    asyncio.run(main())
