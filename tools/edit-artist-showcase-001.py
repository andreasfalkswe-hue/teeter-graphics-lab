import pathlib, subprocess, json, os, hashlib, sys, wave
import numpy as np
from scipy.signal import butter,sosfilt
from PIL import Image
P=pathlib.Path
def call(*args): subprocess.run(list(map(str,args)),check=True)
def ff(*args): call("ffmpeg","-hide_banner","-loglevel","error","-y","-filter_complex_threads","1",*args)
def probe(p): return json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(p)]))
def digest(p): return hashlib.sha256(P(p).read_bytes()).hexdigest()
id=sys.argv[1]
assert id in ("arena","city","island")
capture=json.loads(P("capture.json").read_text())
assert capture["id"]==id and capture["quality"]==100 and capture["fps"]==30
assert capture["hairLock"]=="003D" and capture["hairBlob"]=="3394e015fdfb9844bc4129aae90c17cbb6995d6c"
assert len(capture["state"]["hair"])==2 and all(h["finite"] for h in capture["state"]["hair"])
frames=int(capture["frames"]);assert 391<=frames<=481
assert capture["state"]["checks"]==frames and capture["state"]["samples"]>0
assert len(list(P("frames").glob("*.png")))==frames
intro=P("media/teeter-logo/0.01-fast.mp4")
assert digest(intro)=="4c40061429d91853c87c33e9bf318c31e8e35a98dcbc1c1cba0cc1a8175513cc"
assert 5.5<=float(probe(intro)["format"]["duration"])<=6.5
introframes=180;outroframes=90;totalframes=introframes+frames+outroframes;total=totalframes/30
def score(length,impact,fade):
    sr=44100; audio=np.zeros(int(sr*length),dtype=np.float64)
    chords=[[38,50,53,57,62],[34,46,50,53,58],[41,53,57,60,65],[36,48,52,55,60]]
    def note(m,when,d,amp,kind,cut):
        N=int(d*sr);t=np.arange(N)/sr;f=440*2**((m-69)/12);ph=(t*f)%1
        y=(2*ph-1) if kind=='saw' else (1-4*np.abs(ph-.5))
        y=sosfilt(butter(2,cut,fs=sr,output='sos'),y)
        env=np.interp(t,[0,min(.1,d*.2),max(.11,d*.70),d],[0,amp,amp,0]);j=int(when*sr);k=min(N,len(audio)-j)
        if k>0:audio[j:j+k]+=y[:k]*env[:k]
    def drum(when,amp,impact=False):
        d=.65 if impact else .38;t=np.arange(int(d*sr))/sr;f=(150 if impact else 100)*np.exp(-t*4)
        y=np.sin(2*np.pi*np.cumsum(f)/sr)*amp*np.minimum(t/.009,1)*np.exp(-t*(6 if impact else 12));j=int(when*sr);k=min(len(y),len(audio)-j)
        if k>0:audio[j:j+k]+=y[:k]
    for b in range(int(length/.46)+1):
        t=.04+b*.46;step=b%8;ch=chords[(b//8)%4];power=.38 if t<4.77 else .75
        if step==0:
            for i,m in enumerate(ch):note(m,t,3.55,.009*power,'saw',420 if i<2 else 1100);note(m+12,t,3.55,.005*power,'tri',1800)
        note(ch[step%4+1]+12,t,.39,.010*power,'tri',2200)
        if step%4==0 or step==6:drum(t,.055*power*(.35 if t>33.3 else 1))
        if t>29.3 and step in (0,4):note(ch[4]+12,t,1.7,.009,'tri',2100);note(ch[2]+12,t,1.7,.006,'saw',1200)
    if impact is not None:drum(impact,.3072,True)
    audio=sosfilt(butter(2,3500,fs=sr,output='sos'),audio)
    if fade:audio*=np.minimum(1,np.maximum(0,(length-np.arange(len(audio))/sr)/2.0))
    return audio

audio=score(total,4.77,True)
audio*=.8/max(.001,np.max(np.abs(audio)))
with wave.open("score.wav","wb") as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(44100);w.writeframes((np.clip(audio,-.99,.99)*32767).astype("<i2").tobytes())
# Decode PNGs directly into the final encoder: no second lossy generation.
# Normalize all sources to limited-range BT.709 explicitly, not just metadata.
norm="scale=1080:1920:force_original_aspect_ratio=decrease:out_range=tv:out_color_matrix=bt709,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:black,setsar=1,fps=30,format=yuv420p"
filters=(
 "[0:v]"+norm+",tpad=stop_mode=clone:stop_duration=1,trim=end_frame=180,setpts=PTS-STARTPTS[a];"
 "[1:v]"+norm+",trim=end_frame="+str(frames)+",setpts=PTS-STARTPTS[b];"
 "[2:v]"+norm+",trim=end_frame=90,setpts=PTS-STARTPTS[c];"
 "[a][b][c]concat=n=3:v=1:a=0[v]"
)
out=P("TEETER-Artist-"+{"arena":"Arena","city":"Shibuya","island":"Castaway"}[id]+"-003D.mp4")
ff("-i",intro,"-framerate","30","-i","frames/%04d.png","-loop","1","-framerate","30","-t","3","-i","outro.png","-i","score.wav",
   "-filter_complex",filters,"-map","[v]","-map","3:a:0","-frames:v",str(totalframes),"-t",str(total),
   "-r","30","-fps_mode","cfr","-c:v","libx264","-preset","medium","-crf","16","-pix_fmt","yuv420p","-color_range","tv",
   "-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-c:a","aac","-b:a","192k","-movflags","+faststart",out)
meta=probe(out);v=next(s for s in meta["streams"] if s["codec_type"]=="video");a=next(s for s in meta["streams"] if s["codec_type"]=="audio")
assert (v["width"],v["height"],v["codec_name"],v["pix_fmt"],v["r_frame_rate"],v["avg_frame_rate"],v.get("color_range"))==(1080,1920,"h264","yuv420p","30/1","30/1","tv"),v
assert v.get("color_space")=="bt709" and int(v["nb_frames"])==totalframes and a["codec_name"]=="aac"
assert abs(float(meta["format"]["duration"])-total)<.12
call("ffmpeg","-v","error","-xerror","-i",out,"-f","null","-")
# Verify every decoded presentation timestamp and compare representative encoded
# gameplay frames to the corresponding original render, to catch bad export.
timestamps=json.loads(subprocess.check_output(["ffprobe","-v","error","-select_streams","v:0","-show_frames","-show_entries","frame=best_effort_timestamp_time","-of","json",str(out)]))["frames"]
assert len(timestamps)==totalframes
pts=np.array([float(x["best_effort_timestamp_time"]) for x in timestamps])
assert np.max(np.abs(pts-np.arange(totalframes)/30))<.001
checks=[]
for i in [0,frames//4,frames//2,3*frames//4,frames-1]:
    decoded=P("decoded-"+str(i)+".png")
    ff("-i",out,"-vf","select=eq(n\\,"+str(introframes+i)+")","-frames:v","1",decoded)
    orig=np.asarray(Image.open(P("frames")/("%04d.png"%i)).convert("RGB"),dtype=np.float32)
    final=np.asarray(Image.open(decoded).convert("RGB"),dtype=np.float32)
    assert orig.shape==final.shape==(1920,1080,3)
    mae=float(np.abs(orig-final).mean());assert mae<12,(i,mae)
    assert float(orig.std())>8 and float(final.std())>8,(i,"flat frame")
    checks.append(dict(frame=i,meanAbsolutePixelError=mae))
manifest=dict(capture=capture,source_commit=os.environ.get("GITHUB_SHA"),run_id=os.environ.get("GITHUB_RUN_ID"),introSeconds=6,gameplaySeconds=frames/30,outroSeconds=3,totalSeconds=total,videoSha256=digest(out),bytes=out.stat().st_size,format=dict(width=1080,height=1920,fps=30,codec="h264",pixelFormat="yuv420p",range="tv",colour="bt709",audio="aac"),decodedFrames=totalframes,frameComparison=checks,visualApproval="pending",soundLabQualityReference="100% game graphics, fixed 30fps steps, direct Chromium compositor PNG capture")
P("manifest.json").write_text(json.dumps(manifest,indent=2)+"\n")
print(out,manifest["totalSeconds"],manifest["videoSha256"],checks)
