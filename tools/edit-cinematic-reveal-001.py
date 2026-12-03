import pathlib, subprocess, json, os, hashlib, sys, wave
import numpy as np
from scipy.signal import butter,sosfilt
from PIL import Image,ImageDraw,ImageFont
P=pathlib.Path
def call(*args): subprocess.run(list(map(str,args)),check=True)
def ff(*args): call("ffmpeg","-hide_banner","-loglevel","error","-y","-filter_complex_threads","1",*args)
def probe(p): return json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(p)]))
def digest(p): return hashlib.sha256(P(p).read_bytes()).hexdigest()

mode=sys.argv[1]
if mode=="shot":
    name=sys.argv[2]; c=json.loads(P("capture.json").read_text())
    assert c["id"]==name and c["hairLock"]=="003D" and c["hairBlob"]=="3394e015fdfb9844bc4129aae90c17cbb6995d6c"
    n=c["frames"]; assert 111<=n<=236 and c["state"]["checks"]==n and c["state"]["count"]>=2
    assert len(list(P("frames").glob("*.png")))==n
    out=P("shot.mkv")
    ff("-framerate","30","-i","frames/%04d.png","-frames:v",str(n),"-c:v","ffv1","-level","3","-pix_fmt","bgr0",out)
    call("ffmpeg","-v","error","-xerror","-i",out,"-f","null","-")
    for i in [0,n//3,2*n//3,n-1]:
        p=P("probe-%04d.png"%i)
        ff("-i",out,"-vf","select=eq(n\\,"+str(i)+")","-frames:v","1",p)
        a=np.asarray(Image.open(p).convert("RGB"));b=np.asarray(Image.open(P("frames")/("%04d.png"%i)).convert("RGB"))
        assert a.shape==b.shape==(1920,1080,3) and np.array_equal(a,b) and float(a.std())>8
    c["shotSha256"]=digest(out);P("shot-manifest.json").write_text(json.dumps(c,indent=2))
    print("Verified lossless shot",name,n,c["shotSha256"])
    sys.exit(0)
assert mode=="edit"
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


old_dir=P("old/arena")
old_video=next(old_dir.glob("*.mp4"))
old_meta=json.loads((old_dir/"manifest.json").read_text())
old_sha="5280498e775925615fff0d85af97146d9d8d0e5aef6b95e788efa843f1e67f3e"
assert digest(old_video)==old_sha==old_meta["videoSha256"]
names=["inferno","arena","city","snow","island","savanna"]
new={}
for name in names:
    folder=P("new")/name;m=json.loads((folder/"shot-manifest.json").read_text());video=folder/"shot.mkv"
    assert m["id"]==name and digest(video)==m["shotSha256"] and m["hairLock"]=="003D"
    new[name]=(video,m)
    assert m["state"]["count"]==2
# Verify actual performed tricks, not just planned labels.
landings={k:m["state"]["landings"] for k,(_,m) in new.items()}
assert any(l["transfer"] and abs(l["flips"])<.2 and abs(l["twists"])<.25 for l in landings["city"])
assert any(l["transfer"] for l in landings["island"])
assert landings["arena"][-1]["phase"]=="failure"
assert any(abs(l["twists"])>1.8 for l in landings["inferno"])
assert new["city"][1]["state"]["weather"]["nightBlend"]<.05
hero=new["savanna"][1]["heroApex"]
assert hero and hero["error"]<.04
spec=[(name,new[name][0],0,(hero["frame"]+1 if name=="savanna" else new[name][1]["frames"])) for name in names]
# Opening logo unchanged until its soft 18-frame transition. Six worlds,
# then a slower fade from the real Circus slow-motion apex to the 5s end card.
overlap=9;introfade=18;endfade=24;introframes=180;outroframes=150
bodyframes=sum(n for _,_,_,n in spec)-overlap*(len(spec)-1)
totalframes=introframes+bodyframes+outroframes-introfade-endfade;total=totalframes/30
audio=score(total,4.77,True);audio*=.8/max(.001,np.max(np.abs(audio)))
with wave.open("score.wav","wb") as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(44100);w.writeframes((np.clip(audio,-.99,.99)*32767).astype("<i2").tobytes())
# Integrated loudness, not just peak normalization. Preserve score motif and
# measured headroom; mono original remains mono.
def loudness(path):
    cmd=["ffmpeg","-hide_banner","-nostats","-i",str(path),"-vn","-af","loudnorm=I=-16:TP=-1.8:LRA=9:print_format=json","-f","null","-"]
    log=subprocess.run(cmd,capture_output=True,text=True,check=True).stderr
    import re
    return json.loads(re.findall(r'\{\s*"input_i".*?\}',log,re.S)[-1])
measure=loudness("score.wav")
af=("loudnorm=I=-16:TP=-1.8:LRA=9:measured_I="+measure["input_i"]+
    ":measured_TP="+measure["input_tp"]+":measured_LRA="+measure["input_lra"]+
    ":measured_thresh="+measure["input_thresh"]+":offset="+measure["target_offset"]+
    ":linear=false:print_format=summary,aresample=44100")
ff("-i","score.wav","-af",af,"-c:a","pcm_s16le","score-normalized.wav")
# Exact logo end still from approved Arena film; keep mark/typography and
# append a readable new line below the existing credit.
arena_total=round(old_meta["totalSeconds"]*30)
ff("-i",old_video,"-vf","select=eq(n\\,"+str(arena_total-1)+")","-frames:v","1","outro-base.png")
im=Image.open("outro-base.png").convert("RGB");assert im.size==(1080,1920)
draw=ImageDraw.Draw(im);font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",44)
label="BETATEST COMING SOON"
draw.text((540,1234),label,font=font,fill=(239,225,199),anchor="mm")
im.save("outro.png")
norm="scale=1080:1920:out_range=tv:out_color_matrix=bt709,setsar=1,fps=30,format=yuv444p,settb=1/30"
inputs=["-i",old_video];filters=[f"[0:v]{norm},trim=end_frame={introframes},setpts=N[intro]"];timeline=[]
for i,(name,video,start,n) in enumerate(spec):
    inputs.extend(["-i",video])
    # Gradual light ignition into Inferno, restrained rather than a white flash.
    glow=",eq=brightness='0.045*sin(PI*min(t/0.85,1))':eval=frame" if name=="inferno" else ""
    filters.append(f"[{i+1}:v]{norm}{glow},trim=start_frame={start}:end_frame={start+n},setpts=N[s{i}]")
    timeline.append(dict(name=name,sourceStartFrame=start,frames=n))
elapsed=introframes;last="intro"
for i,(_,_,_,n) in enumerate(spec):
    ov=introfade if i==0 else overlap
    offset=(elapsed-ov)/30
    filters.append(f"[{last}][s{i}]xfade=transition=fade:duration={ov/30:.9f}:offset={offset:.9f}[x{i}]")
    last=f"x{i}";elapsed+=n-ov
inputs.extend(["-loop","1","-framerate","30","-t","5","-i","outro.png","-i","score-normalized.wav"])
filters.append(f"[7:v]{norm},trim=end_frame={outroframes},setpts=N[outro]")
filters.append(f"[{last}][outro]xfade=transition=fade:duration={endfade/30:.9f}:offset={(elapsed-endfade)/30:.9f},trim=end_frame={totalframes},format=yuv420p[v]")
assert elapsed+outroframes-endfade==totalframes
out=P("TEETER-Cinematic-Reveal-002.mp4")
ff(*inputs,"-filter_complex",";".join(filters),"-map","[v]","-map","8:a:0","-frames:v",str(totalframes),"-t",str(total),"-r","30","-fps_mode","cfr","-c:v","libx264","-preset","medium","-crf","16","-pix_fmt","yuv420p","-color_range","tv","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-c:a","aac","-b:a","192k","-movflags","+faststart",out)
meta=probe(out);v=next(s for s in meta["streams"] if s["codec_type"]=="video");a=next(s for s in meta["streams"] if s["codec_type"]=="audio")
assert (v["width"],v["height"],v["codec_name"],v["pix_fmt"],v["r_frame_rate"],v.get("color_range"),v.get("color_space"))==(1080,1920,"h264","yuv420p","30/1","tv","bt709"),v
assert int(v["nb_frames"])==totalframes and a["codec_name"]=="aac" and abs(float(meta["format"]["duration"])-total)<.12
call("ffmpeg","-v","error","-xerror","-i",out,"-f","null","-")
ts=json.loads(subprocess.check_output(["ffprobe","-v","error","-select_streams","v:0","-show_frames","-show_entries","frame=best_effort_timestamp_time","-of","json",str(out)]))["frames"]
assert len(ts)==totalframes and np.max(np.abs(np.array([float(x["best_effort_timestamp_time"]) for x in ts])-np.arange(totalframes)/30))<.001
checks=[];cursor=introframes-introfade
for name,video,start,n in spec:
    mid=n//2;frame=cursor+mid
    target=P("review-"+name+".png");src=P("source-"+name+".png")
    ff("-i",out,"-vf","select=eq(n\\,"+str(frame)+")","-frames:v","1",target)
    ff("-i",video,"-vf","select=eq(n\\,"+str(start+mid)+")","-frames:v","1",src)
    x=np.asarray(Image.open(target).convert("RGB"),dtype=np.float32);y=np.asarray(Image.open(src).convert("RGB"),dtype=np.float32)
    mae=float(np.abs(x-y).mean());assert mae<15 and float(x.std())>8,(name,mae)
    checks.append(dict(name=name,frame=frame,mae=mae));cursor+=n-overlap
audio_check=loudness(out)
assert -20<=float(audio_check["input_i"])<=-13 and float(audio_check["input_tp"])<=-.8,audio_check
manifest=dict(title="Cinematic Reveal 002",seconds=total,frames=totalframes,videoSha256=digest(out),bytes=out.stat().st_size,logoSource=old_sha,newSources={k:m for k,(_,m) in new.items()},timeline=timeline,overlapFrames=overlap,introFadeFrames=introfade,endFadeFrames=endfade,outroFrames=outroframes,checks=checks,audioLoudness=audio_check,landings=landings,visualApproval="pending")
P("manifest.json").write_text(json.dumps(manifest,indent=2));print("Verified cinematic export",total,manifest["videoSha256"],checks)
