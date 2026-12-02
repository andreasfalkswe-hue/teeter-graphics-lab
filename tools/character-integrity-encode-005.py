"""Compare both original and corrected candidate captures against their own decoded MP4s.
Global SSIM is an encoding metric, not proof of visual character integrity.
No publication; all outputs stay in workflow artifacts.
"""
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys

spec = json.loads(os.environ["QA_SPEC"])
root = pathlib.Path("evidence") / spec["id"]
is_game = spec["kind"] == "game"
expected = spec["seconds"] if is_game else spec["frames"]
rate = 1 if is_game else 30

def run(args, folder):
    return subprocess.run(args, cwd=folder, check=True, text=True, capture_output=False)

def encode(folder, variant):
    result = json.loads((folder / "result.json").read_text())
    assert result["variant"] == variant, (folder, result["variant"])
    raw = sorted((folder / "raw").glob("*.png"))
    assert [p.name for p in raw] == [f"{i:06d}.png" for i in range(expected)], "Missing or unexpected raw frames"
    assert result["captures"] == expected
    ff = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"]
    run(ff + ["-framerate", str(rate), "-i", "raw/%06d.png", "-c:v", "libx264", "-preset", "fast", "-crf", "17", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "sampled.mp4"], folder)
    run(ff + ["-i", "sampled.mp4", "-f", "null", "-"], folder)
    run(ff + ["-framerate", str(rate), "-i", "raw/%06d.png", "-i", "sampled.mp4", "-lavfi", "[0:v]format=yuv420p,setpts=PTS-STARTPTS[a];[1:v]format=yuv420p,setpts=PTS-STARTPTS[b];[a][b]ssim=stats_file=ssim.txt", "-f", "null", "-"], folder)
    probe = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", "sampled.mp4"], cwd=folder))
    (folder / "mp4-probe.json").write_text(json.dumps(probe, indent=2))
    video = next(x for x in probe["streams"] if x["codec_type"] == "video")
    values = [float(x) for x in re.findall(r"All:([0-9.]+)", (folder / "ssim.txt").read_text())]
    assert len(raw) == int(video["nb_frames"]) == len(values) == expected
    assert min(values) > .85, ("Encoding SSIM below threshold", min(values))
    # Export matched raw/decoded frame pairs, including the first startup frames.
    picks = sorted({i for i in [0,1,2,5,10,20,30,expected//4,expected//2,expected-1] if i < expected})
    review = folder / "paired-review"
    review.mkdir(exist_ok=True)
    select = "+".join("eq(n\\," + str(i) + ")" for i in picks)
    run(ff + ["-i", "sampled.mp4", "-vf", "select=" + select, "-fps_mode", "vfr", "-start_number", "0", "paired-review/decoded-%03d.png"], folder)
    assert len(list(review.glob("decoded-*.png"))) == len(picks)
    for n, i in enumerate(picks):
        shutil.copyfile(raw[i], review / f"raw-{n:03d}.png")
    (review / "index.json").write_text(json.dumps([{"pair": n, "source_frame": i, "seconds": i/rate} for n,i in enumerate(picks)], indent=2))
    report = {"variant": variant, "raw_frames":len(raw), "decoded_frames":int(video["nb_frames"]), "ssim_frames":len(values), "min_ssim":min(values), "mean_ssim":sum(values)/len(values), "geometry_faults":result["faultCount"], "note":"Global similarity checks encoding only; paired images require visual inspection."}
    (folder / "encode-result.json").write_text(json.dumps(report, indent=2))
    print("QA005 ENCODE", json.dumps(report), flush=True)

jobs = [(root, "game")] if is_game else [(root, "original"), (root / "candidate", "candidate")]
failures = []
for folder, variant in jobs:
    try:
        encode(folder, variant)
    except Exception as exc:
        failures.append({"variant": variant, "error": repr(exc)})
        print("QA005 ENCODE FAILURE", variant, repr(exc), file=sys.stderr, flush=True)
if failures:
    raise SystemExit(1)
