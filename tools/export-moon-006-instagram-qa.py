import pathlib, subprocess, json, hashlib
P=pathlib.Path
m=json.loads(P("teeter-moon-006-render.json").read_text())
assert m["version"]=="moon-006"
assert hashlib.sha256(P("teeter-moon-006.mp4").read_bytes()).hexdigest()==m["video_sha256"]
p="teeter-moon-006-instagram.mp4"
subprocess.run(["ffmpeg","-v","error","-y","-i","moon-006-picture.mp4","-i","moon-006-audio.m4a","-map","0:v:0","-map","1:a:0","-c","copy","-movflags","+faststart",p],check=True)
meta=json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",p]))
print(json.dumps(meta),flush=True)
v=next(s for s in meta["streams"] if s["codec_type"]=="video")
assert (v["width"],v["height"])==(1080,1920) and v["codec_name"]=="h264" and v["pix_fmt"]=="yuv420p" and v["r_frame_rate"]=="30/1"
assert any(s["codec_type"]=="audio" and s["codec_name"]=="aac" for s in meta["streams"])
assert abs(float(meta["format"]["duration"])-m["duration"])<.2
subprocess.run(["ffmpeg","-v","error","-xerror","-i",p,"-f","null","-"],check=True)
m["instagram_sha256"]=hashlib.sha256(P(p).read_bytes()).hexdigest()
P("teeter-moon-006-render.json").write_text(json.dumps(m,indent=2)+"\n")
