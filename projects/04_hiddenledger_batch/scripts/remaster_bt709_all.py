"""Audit and remaster all 12 MP4s in ready_all_12/ to strict YouTube + Meta broadcast specs:
- yuv420p (TV limited range), explicit BT.709 (primaries/trc/colorspace=bt709)
- H.264 High Profile L4.1, Closed GOP (-g 15, 0.5s at 30fps), +faststart, zero edit lists
- 48 kHz stereo AAC-LC 384 kbps, two-pass linear EBU R128 (-14.0 LUFS / -1.5 dBTP pre-AAC)
"""
import json
import pathlib
import re
import subprocess
import sys

BASE_DIR = pathlib.Path(__file__).resolve().parent.parent
READY_DIR = BASE_DIR / "ready_all_12"


def inspect_mp4(p: pathlib.Path) -> dict:
    info = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(p)
    ]))
    vs = [s for s in info["streams"] if s["codec_type"] == "video"][0]
    aus = [s for s in info["streams"] if s["codec_type"] == "audio"][0]
    eb = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", str(p), "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True, text=True,
    ).stderr
    m_i = re.findall(r"I:\s*(-?[0-9.]+)\s*LUFS", eb)
    m_tp = re.findall(r"Peak:\s*(-?[0-9.]+)\s*dBFS", eb)
    kfs_csv = subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0", "-read_intervals", "%+12",
        "-show_entries", "packet=pts_time,flags", "-of", "csv=p=0", str(p)
    ], text=True)
    kfs = [float(line.split(",")[0]) for line in kfs_csv.strip().splitlines() if ",K" in line]
    max_gap = max((round(kfs[i + 1] - kfs[i], 2) for i in range(len(kfs) - 1)), default=0.0)
    return {
        "pix_fmt": vs.get("pix_fmt"),
        "color_range": vs.get("color_range"),
        "color_space": vs.get("color_space"),
        "color_primaries": vs.get("color_primaries"),
        "color_transfer": vs.get("color_transfer"),
        "sample_rate": int(aus.get("sample_rate", 0)),
        "lufs": float(m_i[-1]) if m_i else None,
        "peak": float(m_tp[-1]) if m_tp else None,
        "max_gop_sec": max_gap,
        "dur": float(info["format"]["duration"]),
    }


def needs_remaster(st: dict) -> bool:
    return any([
        st["pix_fmt"] != "yuv420p",
        st["color_range"] != "tv",
        st["color_space"] != "bt709",
        st["color_primaries"] != "bt709",
        st["color_transfer"] != "bt709",
        st["sample_rate"] != 48000,
        st["max_gop_sec"] > 0.65,
        st["lufs"] is None or st["lufs"] > -13.7 or st["lufs"] < -14.6,
        st["peak"] is None or st["peak"] > -1.0,
    ])


def remaster_one(p: pathlib.Path) -> None:
    tmp_wav = p.with_suffix(".pre.wav")
    tmp_mp4 = p.with_suffix(".remaster.mp4")
    # Pass 1 measure audio
    p1 = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", str(p), "-af", "aresample=48000,loudnorm=I=-14.0:TP=-1.5:LRA=5.5:print_format=json", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    )
    m_json = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
    if m_json:
        st = json.loads(m_json.group(0))
        ln = (
            f"aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-14.0:TP=-1.5:LRA=5.5:linear=true:"
            f"measured_I={st['input_i']}:measured_TP={st['input_tp']}:"
            f"measured_LRA={st['input_lra']}:measured_thresh={st['input_thresh']}:offset={st['target_offset']},aresample=48000"
        )
    else:
        ln = "aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-14.0:TP=-1.5:LRA=5.5,aresample=48000"

    subprocess.run(
        ["ffmpeg", "-y", "-i", str(p), "-vn", "-af", ln, "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", str(tmp_wav)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )

    in_info = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=color_range", "-of", "json", str(p)
    ]))["streams"][0]
    in_range = "full" if in_info.get("color_range") == "pc" else "tv"
    vf = f"scale=in_range={in_range}:out_range=tv:out_color_matrix=bt709,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv"

    subprocess.run([
        "ffmpeg", "-y", "-i", str(p), "-i", str(tmp_wav),
        "-map", "0:v:0", "-map", "1:a:0",
        "-vf", vf,
        "-c:v", "libx264", "-profile:v", "high", "-level:v", "4.1",
        "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
        "-g", "15", "-keyint_min", "15", "-sc_threshold", "0", "-bf", "2", "-flags", "+cgop",
        "-crf", "18", "-maxrate", "16M", "-bufsize", "32M",
        "-bsf:v", "h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0",
        "-c:a", "aac", "-b:a", "384k", "-ar", "48000",
        "-movflags", "+faststart", "-use_editlist", "0", "-shortest",
        str(tmp_mp4),
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    tmp_wav.unlink(missing_ok=True)
    tmp_mp4.replace(p)


def main():
    check_only = "--check" in sys.argv
    files = sorted(READY_DIR.glob("*.mp4"))
    failures = 0
    for f in files:
        st = inspect_mp4(f)
        bad = needs_remaster(st)
        if bad and not check_only:
            print(f"Remastering {f.name} (was {st['pix_fmt']}/{st['color_space']} gop={st['max_gop_sec']}s {st['sample_rate']}Hz {st['lufs']}LUFS)...")
            remaster_one(f)
            st = inspect_mp4(f)
            bad = needs_remaster(st)
        status = "FAIL" if bad else "PASS"
        if bad:
            failures += 1
        print(
            f"[{status}] {f.name:28s} | {st['pix_fmt']}/{st['color_range']}/{st['color_space']} | "
            f"gop={st['max_gop_sec']:.2f}s | {st['sample_rate']}Hz | {st['lufs']:.1f} LUFS | peak={st['peak']:.1f} dBFS"
        )
    if failures:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
