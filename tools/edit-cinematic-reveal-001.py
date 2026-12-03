import pathlib, subprocess, json, os, hashlib, sys, wave
import numpy as np
from scipy.signal import butter,sosfilt
from PIL import Image
P=pathlib.Path
def call(*args): subprocess.run(list(map(str,args)),check=True)
def ff(*args): call("ffmpeg","-hide_banner","-loglevel","error","-y","-filter_complex_threads","1",*args)
def probe(p): return json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(p)]))
def digest(p): return hashlib.sha256(P(p).read_bytes()).hexdigest()

mode=sys.argv[1]
if mode=="shot":
    name=sys.argv[2]; c=json.loads(P("capture.json").read_text())
    assert c["id"]==name and c["hairLock"]=="003D" and c["hairBlob"]=="3394e015fdfb9844bc4129aae90c17cbb6995d6c"
    n=c["frames"]; assert 136<=n<=186 and c["state"]["checks"]==n and c["state"]["count"]>=2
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

old={}
expected={
"arena":"5280498e775925615fff0d85af97146d9d8d0e5aef6b95e788efa843f1e67f3e",
"city":"ebb877b7e417f953e21c2951befb92d08875a85307d9290f55d7144a1fbdf619",
"island":"2cb86a048deb55dc026c0d97253d625617af591cbe8c33b74b072c25d6913028"}
new={}
for name,sha in expected.items():
    folder=P("old")/name
    video=next(folder.glob("*.mp4"));m=json.loads((folder/"manifest.json").read_text())
    assert digest(video)==sha==m["videoSha256"] and m["capture"]["id"]==name
    old[name]=(video,m)
for name in ["inferno","savanna","snow"]:
    folder=P("new")/name;m=json.loads((folder/"shot-manifest.json").read_text());video=folder/"shot.mkv"
    assert m["id"]==name and digest(video)==m["shotSha256"] and m["hairLock"]=="003D"
    new[name]=(video,m)
# New shots are 4.5-6.2 seconds; existing verified real gameplay contributes
# three brief 2.4-second excerpts. Dissolve only between environments.
spec=[("inferno",new["inferno"][0],0,new["inferno"][1]["frames"]),
      ("arena",old["arena"][0],180+98,72),
      ("savanna",new["savanna"][0],0,new["savanna"][1]["frames"]),
      ("city",old["city"][0],180+36,72),
      ("snow",new["snow"][0],0,new["snow"][1]["frames"]),
      ("island",old["island"][0],180+110,72)]
overlap=9
bodyframes=sum(n for _,_,_,n in spec)-overlap*(len(spec)-1)
totalframes=180+bodyframes+90;total=totalframes/30
audio=score(total,4.77,True);audio*=.8/max(.001,np.max(np.abs(audio)))
with wave.open("score.wav","wb") as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(44100);w.writeframes((np.clip(audio,-.99,.99)*32767).astype("<i2").tobytes())
# Decode old logo cards exactly as delivered; use an explicit common time base
# and color range. The world shots remain lossless until the final encoder.
norm="scale=1080:1920:out_range=tv:out_color_matrix=bt709,setsar=1,fps=30,format=yuv444p,settb=1/30"
inputs=[];filters=[];timeline=[]
for i,(name,video,start,n) in enumerate(spec):
    inputs.extend(["-i",video])
    filters.append(f"[{i}:v]{norm},trim=start_frame={start}:end_frame={start+n},setpts=N[s{i}]")
    timeline.append(dict(name=name,sourceStartFrame=start,frames=n))
elapsed=spec[0][3];last="s0"
for i in range(1,len(spec)):
    offset=(elapsed-overlap)/30
    filters.append(f"[{last}][s{i}]xfade=transition=fade:duration={overlap/30:.6f}:offset={offset:.9f}[x{i}]")
    last=f"x{i}";elapsed+=spec[i][3]-overlap
assert elapsed==bodyframes
inputs.extend(["-i",old["arena"][0],"-i","score.wav"])
arena_total=round(old["arena"][1]["totalSeconds"]*30)
filters.append(f"[6:v]{norm},split=2[logoA][logoB]")
filters.append("[logoA]trim=end_frame=180,setpts=N[intro]")
filters.append(f"[logoB]trim=start_frame={arena_total-90}:end_frame={arena_total},setpts=N[outro]")
filters.append(f"[{last}]trim=end_frame={bodyframes},setpts=N[body]")
filters.append("[intro][body][outro]concat=n=3:v=1:a=0,format=yuv420p[v]")
out=P("TEETER-Cinematic-Reveal-001.mp4")
ff(*inputs,"-filter_complex",";".join(filters),"-map","[v]","-map","7:a:0","-frames:v",str(totalframes),"-t",str(total),"-r","30","-fps_mode","cfr","-c:v","libx264","-preset","medium","-crf","16","-pix_fmt","yuv420p","-color_range","tv","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-c:a","aac","-b:a","192k","-movflags","+faststart",out)
meta=probe(out);v=next(s for s in meta["streams"] if s["codec_type"]=="video");a=next(s for s in meta["streams"] if s["codec_type"]=="audio")
assert (v["width"],v["height"],v["codec_name"],v["pix_fmt"],v["r_frame_rate"],v.get("color_range"),v.get("color_space"))==(1080,1920,"h264","yuv420p","30/1","tv","bt709"),v
assert int(v["nb_frames"])==totalframes and a["codec_name"]=="aac" and abs(float(meta["format"]["duration"])-total)<.12
call("ffmpeg","-v","error","-xerror","-i",out,"-f","null","-")
ts=json.loads(subprocess.check_output(["ffprobe","-v","error","-select_streams","v:0","-show_frames","-show_entries","frame=best_effort_timestamp_time","-of","json",str(out)]))["frames"]
assert len(ts)==totalframes and np.max(np.abs(np.array([float(x["best_effort_timestamp_time"]) for x in ts])-np.arange(totalframes)/30))<.001
checks=[];cursor=180
for name,video,start,n in spec:
    mid=n//2;frame=cursor+mid
    target=P("review-"+name+".png");src=P("source-"+name+".png")
    ff("-i",out,"-vf","select=eq(n\\,"+str(frame)+")","-frames:v","1",target)
    ff("-i",video,"-vf","select=eq(n\\,"+str(start+mid)+")","-frames:v","1",src)
    x=np.asarray(Image.open(target).convert("RGB"),dtype=np.float32);y=np.asarray(Image.open(src).convert("RGB"),dtype=np.float32)
    mae=float(np.abs(x-y).mean());assert mae<15 and float(x.std())>8,(name,mae)
    checks.append(dict(name=name,frame=frame,mae=mae));cursor+=n-overlap
manifest=dict(title="Cinematic Reveal 001",seconds=total,frames=totalframes,videoSha256=digest(out),bytes=out.stat().st_size,oldSources=expected,newSources={k:m for k,(_,m) in new.items()},timeline=timeline,overlapFrames=overlap,checks=checks,visualApproval="pending")
P("manifest.json").write_text(json.dumps(manifest,indent=2));print("Verified cinematic export",total,manifest["videoSha256"],checks)
