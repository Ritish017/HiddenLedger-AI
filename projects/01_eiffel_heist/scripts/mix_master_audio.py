import json
import os
import subprocess

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(BASE_DIR, "public", "audio")
OUT_DIR = os.path.join(BASE_DIR, "out")
os.makedirs(OUT_DIR, exist_ok=True)

FPS = 30.0

boom_frames = [2, 334, 853, 987]
stamp_frames = [78, 360, 853]
whoosh_frames = [166, 330, 578, 761, 983]
click_frames = [258, 398, 403, 408, 413, 418, 423, 1039]

inputs = [
    "-i", os.path.join(AUDIO_DIR, "voiceover.mp3"),   # 0
    "-i", os.path.join(AUDIO_DIR, "music_bed.wav"),   # 1
]

cues = []
for f in boom_frames:
    cues.append((os.path.join(AUDIO_DIR, "sfx_boom.wav"), int((f / FPS) * 1000), 0.52))
for f in stamp_frames:
    cues.append((os.path.join(AUDIO_DIR, "sfx_stamp.wav"), int((f / FPS) * 1000), 0.56))
for f in whoosh_frames:
    cues.append((os.path.join(AUDIO_DIR, "sfx_whoosh.wav"), int((f / FPS) * 1000), 0.36))
for f in click_frames:
    cues.append((os.path.join(AUDIO_DIR, "sfx_click.wav"), int((f / FPS) * 1000), 0.40))

filter_parts = [
    "[0:a]aresample=44100,aformat=channel_layouts=stereo,volume=1.15[vo]",
    "[1:a]aresample=44100,aformat=channel_layouts=stereo,volume=0.26[bed]",
]
mix_labels = ["[vo]", "[bed]"]

for idx, (path, delay_ms, vol) in enumerate(cues, start=2):
    inputs.extend(["-i", path])
    lbl = f"[s{idx}]"
    filter_parts.append(
        f"[{idx}:a]aresample=44100,aformat=channel_layouts=stereo,volume={vol},adelay={delay_ms}|{delay_ms}{lbl}"
    )
    mix_labels.append(lbl)

n_inputs = len(mix_labels)
filter_parts.append(
    f"{''.join(mix_labels)}amix=inputs={n_inputs}:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95[out]"
)

out_wav = os.path.join(OUT_DIR, "master_mix.wav")
cmd = [
    "ffmpeg", "-y",
    *inputs,
    "-filter_complex", ";".join(filter_parts),
    "-map", "[out]",
    "-t", "38.57",
    out_wav,
]
print("Mixing master audio...")
subprocess.run(cmd, check=True)
print("Saved:", out_wav)
