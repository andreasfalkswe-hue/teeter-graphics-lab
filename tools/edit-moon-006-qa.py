import pathlib, subprocess, json, os, hashlib, re, base64, io, sys
from PIL import Image, ImageFont, ImageDraw
import numpy as np, wave
from scipy.signal import butter,sosfilt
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
assert digest("media/teeter-logo/0.01-fast.mp4")=="4c40061429d91853c87c33e9bf318c31e8e35a98dcbc1c1cba0cc1a8175513cc"
assert digest("teeter-teaser-007-instagram.mp4")=="ae0831c17c7580ebf86bd59cd352f785566e9793fa15793e3c251788033880ec"
# Keep the same endcard artwork; allow a three-second longer hold and conservative Reels margins.
im=Image.new("RGB",(1080,1920),(4,7,11))
raw=re.search(r'<img alt="" src="data:image/[^;]+;base64,([^"]+)"',P("logo-lab/teaser-007.html").read_text()).group(1)
icon=Image.open(io.BytesIO(base64.b64decode(raw))).convert("RGBA")
icon.thumbnail((400,240),Image.Resampling.LANCZOS)
icon=icon.crop(icon.getbbox())
im.paste(icon,(540-icon.width//2,570),icon)
d=ImageDraw.Draw(im)
for line,y,size,bold,col in [("FALKFIRE",865,86,True,(222,194,132)),("IN DEVELOPMENT",1000,60,False,(238,238,238)),("BETA TEST COMING SOON",1090,54,False,(238,238,238))]:
    f=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans"+("-Bold" if bold else "")+".ttf",size)
    # Fit the enlarged endcard lettering without truncation.
    while d.textlength(line,font=f)>680:
        size-=1; f=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans"+("-Bold" if bold else "")+".ttf",size)
    box=d.textbbox((540,y),line,font=f,anchor="mm")
    assert 108<=box[0] and box[2]<=888 and 300<=box[1] and box[3]<=1320
    d.text((540,y),line,font=f,anchor="mm",fill=col)
notice=["JFK archival footage: Rice University, 1962.", "Source: NASA / Wikimedia Commons.", "Public domain (U.S.). No affiliation with or", "endorsement by NASA or the", "Kennedy family is implied."]
notice_size=26
f=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",notice_size)
while max(d.textlength(line,font=f) for line in notice)>680:
    notice_size-=1
    f=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",notice_size)
for i,line in enumerate(notice):
    xy=(540,1160+i*30); box=d.textbbox(xy,line,font=f,anchor="ma")
    assert 108<=box[0] and box[2]<=888 and 300<=box[1] and box[3]<=1320,box
    d.text(xy,line,font=f,anchor="ma",fill=(175,178,183))
im.save("moon-006-end.png")
arena=duration("moon-006-arena.mp4")
assert arena>=25
# Dissolve begins 4 seconds after speech begins (after first complete quote); no JFK picture afterward.
ff("-i","media/teeter-logo/0.01-fast.mp4","-i","moon-004-jfk.mp4","-i","moon-006-arena.mp4","-loop","1","-framerate",30,"-t",7.9,"-i","moon-006-end.png","-filter_complex",
"[0:v]"+base+",fade=t=out:st=5.45:d=0.55,settb=AVTB[a];[1:v]"+base+",settb=AVTB[b];[2:v]"+base+",settb=AVTB[c];[b][c]xfade=transition=fade:duration=0.8:offset=5.6,format=yuv420p[bc];[a][bc]concat=n=2:v=1:a=0,settb=AVTB[g];[3:v]"+base+",fade=t=out:st=6.8:d=1.1,settb=AVTB[e];[g][e]xfade=transition=fade:duration=1.15:offset="+str(round(INTRO+5.6+arena-1.15,6))+",fps=30,scale=iw:ih:out_range=tv,format=yuv420p[v]",
"-map","[v]","-an","-r","30","-fps_mode","cfr","-pix_fmt","yuv420p","-color_range","tv","-c:v","libx264","-preset","fast","-crf","18","moon-006-picture.mp4")
total=duration("moon-006-picture.mp4")
assert 48.8<=total<=49.2,total
# Recreate the exact original TEETER score arrangement, but separate the logo thump.
# The silent fast intro is the original 15.3 s intro retimed with setpts=PTS*0.365.
IMPACT=round(13.05*0.365*30)/30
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
        t=.04+b*.46;step=b%8;ch=chords[(b//8)%4];power=.38 if t<13.05 else .75
        if step==0:
            for i,m in enumerate(ch):note(m,t,3.55,.009*power,'saw',420 if i<2 else 1100);note(m+12,t,3.55,.005*power,'tri',1800)
        note(ch[step%4+1]+12,t,.39,.010*power,'tri',2200)
        if step%4==0 or step==6:drum(t,.055*power*(.35 if t>33.3 else 1))
        if t>29.3 and step in (0,4):note(ch[4]+12,t,1.7,.009,'tri',2100);note(ch[2]+12,t,1.7,.006,'saw',1200)
    if impact is not None:drum(impact,.3072,True)
    audio=sosfilt(butter(2,3500,fs=sr,output='sos'),audio)
    if fade:audio*=np.minimum(1,np.maximum(0,(length-np.arange(len(audio))/sr)/2.0))
    return audio
def write_score():
    sr=44100
    original=score(42.4,13.05,True)
    bed=score(total,IMPACT,False)
    clean=score(total,None,False)
    diff=bed-clean
    # The moved impact has no contribution before onset or at its old 13.05 s position.
    assert 4.70<=IMPACT<=4.85 and np.max(np.abs(diff[:int((IMPACT-.01)*sr)]))<1e-10
    assert np.max(np.abs(diff[int(13*sr):int(13.8*sr)]))<1e-8
    assert np.max(np.abs(diff[int(IMPACT*sr):int((IMPACT+.65)*sr)]))>.1
    bed*=.8/max(.001,np.max(np.abs(original)))
    with wave.open('moon-006-score.wav','wb') as f:
        f.setnchannels(1);f.setsampwidth(2);f.setframerate(sr);f.writeframes((np.clip(bed,-.99,.99)*32767).astype('<i2').tobytes())
write_score()
# Longer duck (6.2–9.2 s); absolute gain 0.15 instead of the previous 0.07,
# rise under the final phrase from 26.4 s, reach full gameplay level at 29.1 s.
# Preserve intelligibility and original speech timing.
ff("-i","moon-006-picture.mp4","-i","moon-006-score.wav","-i","moon-004-speech.wav","-filter_complex",
"[1:a]aresample=48000,apad,volume='if(lt(t,6.2),0.50,if(lt(t,9.2),0.50-0.35*(t-6.2)/3,if(lt(t,26.4),0.15,if(lt(t,29.1),0.15+0.65*(t-26.4)/2.7,0.80))))':eval=frame,afade=t=in:st=0:d=0.5,afade=t=out:st="+str(total-1.8)+":d=1.8[m];[2:a]adelay=8000:all=1,volume=1.1[s];[m][s]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]",
"-map","[a]","-t",total,"-c:a","aac","-b:a","192k","moon-006-audio.m4a")
ff("-i","moon-006-picture.mp4","-i","moon-006-audio.m4a","-map","0:v:0","-map","1:a:0","-vf","scale=540:960:out_range=tv,fps=30,format=yuv420p","-r","30","-fps_mode","cfr","-pix_fmt","yuv420p","-color_range","tv","-c:v","libx264","-preset","fast","-crf","18","-c:a","copy","-movflags","+faststart","teeter-moon-006.mp4")
def validate(p,wh):
    meta=probe(p);v=next(s for s in meta["streams"] if s["codec_type"]=="video")
    print("Export probe",p,json.dumps(meta),flush=True)
    assert (v["width"],v["height"])==wh, (p,"dimensions",v["width"],v["height"])
    assert v["codec_name"]=="h264" and v["pix_fmt"]=="yuv420p", (p,"video format",v)
    assert v["r_frame_rate"]=="30/1", (p,"frame rate",v["r_frame_rate"],v.get("avg_frame_rate"))
    assert any(s["codec_type"]=="audio" and s["codec_name"]=="aac" for s in meta["streams"]), (p,"audio streams",meta["streams"])
    assert abs(duration(p)-total)<.2
    call("ffmpeg","-v","error","-xerror","-i",p,"-f","null","-")
validate("teeter-moon-006.mp4",(540,960))
checks=json.loads(P("moon-006-checks.json").read_text())
assert type(checks["safeFrames"]) is int and checks["safeFrames"]>=240 and checks["arena"]["count"]==12 and checks["arena"]["failures"]==0
m=dict(render_run_id=int(os.environ['GITHUB_RUN_ID']),reused_archive_run_id=46642230360,qa005_run_id=46862058204,endcard_seconds=7.9,endcard_crossfade=1.15,center_x=540,disclaimer=notice,version="moon-006",run_id=os.environ["GITHUB_RUN_ID"],source_commit=os.environ["GITHUB_SHA"],duration=total,video_sha256=digest("teeter-moon-006.mp4"),checks=checks,archive=dict(source=SOURCE_PAGE,captions=CAPTIONS,continuous_audio_seconds=[START,END],speech_start=8.0,arena_dissolve_start=11.6,visual_lead=2.0),audio=dict(impact_seconds=IMPACT,old_impact_removed=True,duck_start=6.2,duck_end=9.2,duck_gain=.15,rise_start=26.4,rise_end=29.1),visual_approval="pending")
P("teeter-moon-006-render.json").write_text(json.dumps(m,indent=2)+"\n")
