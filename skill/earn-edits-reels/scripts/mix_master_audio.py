"""Pre-mix voiceover, music underscore, and frame-exact SFX cues into out/master_mix.wav.

Broadcast-grade pipeline (48 kHz stereo, dialogue HPF + presence, sidechain music ducking
with 1-3 kHz pocket carve, sub-cleaned SFX, and 2-pass linear EBU R128 -14.0 LUFS / -1.5 dBTP).

Usage:
    python scripts/mix_master_audio.py [path/to/cues.json]
"""
import json
import os
import re
import subprocess
import sys

FPS = 30.0
SR = 48000


def load_cues(project_dir: str):
    if len(sys.argv) > 1 and os.path.exists(sys.argv[1]):
        with open(sys.argv[1], encoding="utf-8") as f:
            return json.load(f)
    timings_path = os.path.join(project_dir, "src", "timings.json")
    total_sec = 38.57
    if os.path.exists(timings_path):
        with open(timings_path, encoding="utf-8") as f:
            t = json.load(f)
            total_sec = t.get("totalDurationSec", total_sec)
            beats = t.get("beats", [])
    else:
        beats = []

    boom_frames = [2] + [int(b["start"] * FPS) for b in beats[1::2]]
    whoosh_frames = [max(0, int(b["start"] * FPS) - 4) for b in beats[1:]]
    stamp_frames = [int((b["start"] + 1.2) * FPS) for b in beats[:3]]
    click_frames = [int((b["start"] + 2.0) * FPS) for b in beats]
    return {
        "totalDurationSec": total_sec,
        "boomFrames": boom_frames,
        "whooshFrames": whoosh_frames,
        "stampFrames": stamp_frames,
        "clickFrames": click_frames,
    }


def main():
    project_dir = os.getcwd()
    audio_dir = os.path.join(project_dir, "public", "audio")
    out_dir = os.path.join(project_dir, "out")
    os.makedirs(out_dir, exist_ok=True)

    cues_cfg = load_cues(project_dir)
    total_sec = float(cues_cfg["totalDurationSec"])

    inputs = [
        "-i", os.path.join(audio_dir, "music_bed.wav"),   # 0
        "-i", os.path.join(audio_dir, "voiceover.mp3"),   # 1
    ]
    filter_parts = [
        # Carve 1-3 kHz pocket out of underscore for mobile speaker vocal clarity
        f"[0:a]aresample={SR},aformat=channel_layouts=stereo,equalizer=f=2000:width_type=o:width=1.4:g=-3.5,volume=0.32[bed_raw]",
        # Clean sub rumble <85 Hz on VO, gentle presence boost + split for sidechain trigger
        f"[1:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=85,equalizer=f=2400:width_type=o:width=1.2:g=2.0,apad=whole_dur={total_sec:.3f},volume=1.18,asplit=2[vo_mix][vo_sc]",
        # Sidechain duck music dynamically whenever VO speaks
        "[bed_raw][vo_sc]sidechaincompress=threshold=0.02:ratio=4.5:attack=15:release=180:makeup=1[bed_ducked]",
    ]
    mix_labels = ["[bed_ducked]", "[vo_mix]"]

    sfx_groups = [
        ("sfx_boom.wav", cues_cfg.get("boomFrames", []), 0.50),
        ("sfx_stamp.wav", cues_cfg.get("stampFrames", []), 0.54),
        ("sfx_whoosh.wav", cues_cfg.get("whooshFrames", []), 0.36),
        ("sfx_click.wav", cues_cfg.get("clickFrames", []), 0.42),
    ]

    idx = 2
    for fname, frames, vol in sfx_groups:
        path = os.path.join(audio_dir, fname)
        if not os.path.exists(path):
            continue
        for fnum in frames:
            delay_ms = max(0, int((fnum / FPS) * 1000))
            inputs.extend(["-i", path])
            lbl = f"[s{idx}]"
            # Highpass SFX at 65 Hz to protect limiter headroom on mobile speakers
            filter_parts.append(
                f"[{idx}:a]aresample={SR},aformat=channel_layouts=stereo,highpass=f=65,volume={vol},adelay={delay_ms}|{delay_ms}{lbl}"
            )
            mix_labels.append(lbl)
            idx += 1

    pre_wav = os.path.join(out_dir, "master_mix.premix.wav")
    out_wav = os.path.join(out_dir, "master_mix.wav")
    filter_parts.append(
        f"{''.join(mix_labels)}amix=inputs={len(mix_labels)}:duration=first:dropout_transition=0:normalize=0[pre]"
    )
    subprocess.run(
        ["ffmpeg", "-y", *inputs, "-filter_complex", ";".join(filter_parts), "-map", "[pre]", "-ar", str(SR), "-ac", "2", "-t", f"{total_sec:.3f}", pre_wav],
        check=True,
    )
    p1 = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", pre_wav, "-af", "loudnorm=I=-14.0:TP=-1.5:LRA=5.5:print_format=json", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    )
    m_json = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
    if m_json:
        st = json.loads(m_json.group(0))
        ln = (
            f"loudnorm=I=-14.0:TP=-1.5:LRA=5.5:linear=true:"
            f"measured_I={st['input_i']}:measured_TP={st['input_tp']}:"
            f"measured_LRA={st['input_lra']}:measured_thresh={st['input_thresh']}:offset={st['target_offset']},aresample={SR}"
        )
    else:
        ln = f"loudnorm=I=-14.0:TP=-1.5:LRA=5.5,aresample={SR}"
    subprocess.run(
        ["ffmpeg", "-y", "-i", pre_wav, "-af", ln, "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", "-t", f"{total_sec:.3f}", out_wav],
        check=True,
    )
    if os.path.exists(pre_wav):
        os.remove(pre_wav)
    print("Mixed 2-pass broadcast master (-14.0 LUFS / -1.5 dBTP / 48 kHz):", out_wav)


if __name__ == "__main__":
    main()
