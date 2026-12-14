import asyncio
import json
import os
import re
import subprocess
import edge_tts

SR = 48000
FPS = 30.0


async def generate_edge_tts_trimmed(
    full_text: str,
    voice: str,
    rate: str,
    out_mp3: str,
    keep_lead_sec: float = 0.025,
) -> list[dict]:
    """Generate edge-tts audio, trim leading dead air to <= keep_lead_sec, and shift WordBoundary cues."""
    raw_mp3 = out_mp3 + ".raw.mp3"
    comm = edge_tts.Communicate(full_text, voice, rate=rate, boundary="WordBoundary")
    words = []
    with open(raw_mp3, "wb") as f:
        async for ch in comm.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                s = ch["offset"] / 10_000_000.0
                d = ch["duration"] / 10_000_000.0
                words.append({"word": ch["text"], "start": s, "end": s + d})

    # Detect actual leading acoustic silence on raw TTS output
    sil_res = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-i", raw_mp3, "-t", "1.5",
            "-af", "silencedetect=n=-38dB:d=0.04", "-f", "null", "-",
        ],
        capture_output=True, text=True,
    )
    trim_sec = 0.0
    m_start = re.search(r"silence_start:\s*([0-9.]+)", sil_res.stderr)
    m_end = re.search(r"silence_end:\s*([0-9.]+)", sil_res.stderr)
    if m_start and m_end and float(m_start.group(1)) <= 0.03:
        lead_sil = float(m_end.group(1))
        if lead_sil > keep_lead_sec + 0.015:
            trim_sec = round(lead_sil - keep_lead_sec, 4)

    if trim_sec > 0:
        subprocess.run(
            [
                "ffmpeg", "-y", "-i", raw_mp3, "-ss", f"{trim_sec:.4f}",
                "-ar", str(SR), "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k", out_mp3,
            ],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        os.remove(raw_mp3)
    else:
        os.replace(raw_mp3, out_mp3)

    shifted = []
    for w in words:
        ns = max(0.0, round(w["start"] - trim_sec, 3))
        ne = max(ns + 0.02, round(w["end"] - trim_sec, 3))
        shifted.append({"word": w["word"], "start": ns, "end": ne})
    print(f"TTS {os.path.basename(out_mp3)}: trimmed {trim_sec * 1000:.0f}ms leading silence ({len(shifted)} words)")
    return shifted


def master_audio_two_pass(
    inputs: list[str],
    filter_parts: list[str],
    mix_labels: list[str],
    total_sec: float,
    out_wav: str,
    sr: int = SR,
    target_i: float = -14.0,
    target_tp: float = -1.5,
    target_lra: float = 5.5,
) -> None:
    """Mix tracks cleanly and run two-pass linear EBU R128 loudnorm at forced 48 kHz."""
    pre_mix_wav = out_wav + ".premix.wav"
    pre_filter = ";".join(
        filter_parts
        + [f"{''.join(mix_labels)}amix=inputs={len(mix_labels)}:duration=first:dropout_transition=0:normalize=0[pre]"]
    )
    subprocess.run(
        [
            "ffmpeg", "-y", *inputs, "-filter_complex", pre_filter,
            "-map", "[pre]", "-ar", str(sr), "-ac", "2", "-t", f"{total_sec:.3f}", pre_mix_wav,
        ],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )

    p1 = subprocess.run(
        [
            "ffmpeg", "-hide_banner", "-i", pre_mix_wav,
            "-af", f"loudnorm=I={target_i}:TP={target_tp}:LRA={target_lra}:print_format=json",
            "-f", "null", "-",
        ],
        capture_output=True, text=True, check=True,
    )
    m_json = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
    if m_json:
        stats = json.loads(m_json.group(0))
        ln_filter = (
            f"loudnorm=I={target_i}:TP={target_tp}:LRA={target_lra}:linear=true:"
            f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
            f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
            f"offset={stats['target_offset']},aresample={sr}"
        )
    else:
        ln_filter = f"loudnorm=I={target_i}:TP={target_tp}:LRA={target_lra},aresample={sr}"

    subprocess.run(
        [
            "ffmpeg", "-y", "-i", pre_mix_wav, "-af", ln_filter,
            "-ar", str(sr), "-ac", "2", "-c:a", "pcm_s16le", "-t", f"{total_sec:.3f}", out_wav,
        ],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    if os.path.exists(pre_mix_wav):
        os.remove(pre_mix_wav)
    print(f"Mastered 2-pass broadcast audio ({target_i} LUFS / {target_tp} dBTP / {sr} Hz): {out_wav}")
