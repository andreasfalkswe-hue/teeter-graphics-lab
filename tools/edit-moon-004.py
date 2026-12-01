import pathlib, subprocess, json, os, hashlib, re, base64, io, sys
from PIL import Image, ImageFont, ImageDraw
P=pathlib.Path
SOURCE="https://upload.wikimedia.org/wikipedia/commons/1/16/President_Kennedy%27s_Speech_at_Rice_University.ogv"
SOURCE_PAGE="https://commons.wikimedia.org/wiki/File:President_Kennedy%27s_Speech_at_Rice_University.ogv"
CAPTIONS="https://commons.wikimedia.org/wiki/TimedText:President_Kennedy%27s_Speech_at_Rice_University.ogv.en.srt"
START=543.0
END=563.05
LEAD=2.0
INTRO=6.0
# Continuous authentic speech, including the intervening applause; no mid-sentence edit.
def call(*args): subprocess.run(args,check=True)
def ff(*args): call("ffmpeg","-hide_banner","-loglevel","error","-y","-filter_complex_threads","1",*map(str,args))
def probe(p): return json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(p)]))
def duration(p): return float(probe(p)["format"]["duration"])
def digest(p): return hashlib.sha256(P(p).read_bytes()).hexdigest()
base="scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:black,setsar=1,fps=30,format=yuv420p"
if "--prepare" in sys.argv:
    call("curl","--fail","--location","--retry","3","--max-time","300","--user-agent","Falkfire-TEETER-concept-render/1.0","-o","moon-jfk.ogv",SOURCE)
    assert digest("moon-jfk.ogv")=="ece7197aa425857b56f7e3d014ece5853e9d7b501cc90f7978decfd613f47264"
    # Two-second visual lead before original audio starts. Hold first frame; preserve 4:3 image.
    ff("-ss",START,"-i","moon-jfk.ogv","-an","-t",6.4,"-vf",base+",hue=s=0,tpad=start_mode=clone:start_duration=2,fade=t=in:st=0:d=0.65","-c:v","libx264","-preset","fast","-crf","18","moon-004-jfk.mp4")
    ff("-ss",START,"-i","moon-jfk.ogv","-vn","-t",END-START,"-af","highpass=f=70,lowpass=f=8000,afade=t=in:st=0:d=0.06,afade=t=out:st=19.85:d=0.2","-ar",48000,"-ac",2,"-c:a","pcm_s16le","moon-004-speech.wav")
    assert abs(duration("moon-004-speech.wav")-(END-START))<.15
    sys.exit(0)
assert digest("media/teeter-logo/0.01-fast.mp4")=="4c40061429d91853c87c33e9bf318c31e8e35a98dcbc1c1cba0cc1a8175513cc"
assert digest("teeter-teaser-007-instagram.mp4")=="ae0831c17c7580ebf86bd59cd352f785566e9793fa15793e3c251788033880ec"
# Keep the same endcard artwork; allow a three-second longer hold and conservative Reels margins.
im=Image.new("RGB",(1080,1920),(4,7,11))
raw=re.search(r'<img alt="" src="data:image/[^;]+;base64,([^"]+)"',P("logo-lab/teaser-007.html").read_text()).group(1)
icon=Image.open(io.BytesIO(base64.b64decode(raw))).convert("RGBA")
icon.thumbnail((400,240),Image.Resampling.LANCZOS)
im.paste(icon,(498-icon.width//2,570),icon)
d=ImageDraw.Draw(im)
for line,y,size,bold,col in [("FALKFIRE",865,86,True,(222,194,132)),("IN DEVELOPMENT",1000,60,False,(238,238,238)),("BETA TEST COMING SOON",1090,54,False,(238,238,238))]:
    f=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans"+("-Bold" if bold else "")+".ttf",size)
    # Fit the enlarged endcard lettering without truncation.
    while d.textlength(line,font=f)>750:
        size-=1; f=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans"+("-Bold" if bold else "")+".ttf",size)
    box=d.textbbox((498,y),line,font=f,anchor="mm")
    assert 108<=box[0] and box[2]<=888 and 300<=box[1] and box[3]<=1320
    d.text((498,y),line,font=f,anchor="mm",fill=col)
notice=["JFK archival footage: Rice University, 1962.", "Source: NASA / Wikimedia Commons.", "Public domain (U.S.). No affiliation with or", "endorsement by NASA or the Kennedy family is implied."]
f=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",26)
for i,line in enumerate(notice):
    xy=(872,1190+i*32); box=d.textbbox(xy,line,font=f,anchor="ra")
    assert 108<=box[0] and box[2]<=888 and 300<=box[1] and box[3]<=1320,box
    d.text(xy,line,font=f,anchor="ra",fill=(175,178,183))
im.save("moon-004-end.png")
arena=duration("moon-004-arena.mp4")
assert arena>=25
# Dissolve begins 4 seconds after speech begins (after first complete quote); no JFK picture afterward.
ff("-i","media/teeter-logo/0.01-fast.mp4","-i","moon-004-jfk.mp4","-i","moon-004-arena.mp4","-loop","1","-framerate",30,"-t",7.2,"-i","moon-004-end.png","-filter_complex",
"[0:v]"+base+",fade=t=out:st=5.45:d=0.55,settb=AVTB[a];[1:v]"+base+",settb=AVTB[b];[2:v]"+base+",settb=AVTB[c];[b][c]xfade=transition=fade:duration=0.8:offset=5.6,format=yuv420p[bc];[a][bc]concat=n=2:v=1:a=0,settb=AVTB[g];[3:v]"+base+",fade=t=out:st=6.1:d=1.1,settb=AVTB[e];[g][e]xfade=transition=fade:duration=0.45:offset="+str(round(INTRO+5.6+arena-.45,6))+",fps=30,scale=iw:ih:out_range=tv,format=yuv420p[v]",
"-map","[v]","-an","-r","30","-fps_mode","cfr","-pix_fmt","yuv420p","-color_range","tv","-c:v","libx264","-preset","fast","-crf","18","moon-004-picture.mp4")
total=duration("moon-004-picture.mp4")
assert 48.8<=total<=49.2,total
# One continuous music bed from the previously approved soundtrack, strongly ducked during JFK.
ff("-i","moon-004-picture.mp4","-i","teeter-teaser-007-instagram.mp4","-i","moon-004-speech.wav","-filter_complex",
"[1:a]aresample=48000,apad,volume='if(lt(t,7),0.50,if(lt(t,8),0.50-0.43*(t-7),if(lt(t,28.05),0.07,if(lt(t,30.05),0.07+0.73*(t-28.05)/2,0.80))))':eval=frame,afade=t=in:st=0:d=0.5,afade=t=out:st="+str(total-.6)+":d=0.6[m];[2:a]adelay=8000:all=1,volume=1.1[s];[m][s]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]",
"-map","0:v:0","-map","[a]","-t",total,"-c:v","copy","-c:a","aac","-b:a","192k","-movflags","+faststart","teeter-moon-004-instagram.mp4")
ff("-i","teeter-moon-004-instagram.mp4","-vf","scale=540:960:out_range=tv,fps=30,format=yuv420p","-r","30","-fps_mode","cfr","-pix_fmt","yuv420p","-color_range","tv","-c:v","libx264","-preset","fast","-crf","18","-c:a","copy","-movflags","+faststart","teeter-moon-004.mp4")
for p,wh in [("teeter-moon-004.mp4",(540,960)),("teeter-moon-004-instagram.mp4",(1080,1920))]:
    meta=probe(p);v=next(s for s in meta["streams"] if s["codec_type"]=="video")
    print("Export probe",p,json.dumps(meta),flush=True)
    assert (v["width"],v["height"])==wh, (p,"dimensions",v["width"],v["height"])
    assert v["codec_name"]=="h264" and v["pix_fmt"]=="yuv420p", (p,"video format",v)
    assert v["r_frame_rate"]=="30/1", (p,"frame rate",v["r_frame_rate"],v.get("avg_frame_rate"))
    assert any(s["codec_type"]=="audio" and s["codec_name"]=="aac" for s in meta["streams"]), (p,"audio streams",meta["streams"])
    assert abs(duration(p)-total)<.2
    call("ffmpeg","-v","error","-xerror","-i",p,"-f","null","-")
checks=json.loads(P("moon-004-checks.json").read_text())
assert type(checks["safeFrames"]) is int and checks["safeFrames"]>=240 and checks["arena"]["count"]==12 and checks["arena"]["failures"]==0
m=dict(render_run_id=46642230360,endcard_seconds=7.2,disclaimer=notice,safe_area=[108,300,888,1320],version="moon-004",run_id=os.environ["GITHUB_RUN_ID"],source_commit=os.environ["GITHUB_SHA"],duration=total,video_sha256=digest("teeter-moon-004.mp4"),instagram_sha256=digest("teeter-moon-004-instagram.mp4"),checks=checks,archive=dict(source=SOURCE_PAGE,captions=CAPTIONS,continuous_audio_seconds=[START,END],speech_start=8.0,arena_dissolve_start=11.6,visual_lead=2.0),visual_approval="pending")
P("teeter-moon-004-render.json").write_text(json.dumps(m,indent=2)+"\n")
