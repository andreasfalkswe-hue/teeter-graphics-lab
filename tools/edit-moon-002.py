import pathlib, subprocess, json, os, hashlib, re, base64, io, sys
from PIL import Image, ImageFont, ImageDraw
from fractions import Fraction
P=pathlib.Path
SOURCE="https://upload.wikimedia.org/wikipedia/commons/1/16/President_Kennedy%27s_Speech_at_Rice_University.ogv"
SOURCE_PAGE="https://commons.wikimedia.org/wiki/File:President_Kennedy%27s_Speech_at_Rice_University.ogv"
CAPTIONS="https://commons.wikimedia.org/wiki/TimedText:President_Kennedy%27s_Speech_at_Rice_University.ogv.en.srt"
CUTS=[(543.42,546.31),(558.90,562.55)]
W,H=1080,1920
FONT="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
REG="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
def call(*args):
    subprocess.run(args,check=True)
def ff(*args):
    call("ffmpeg","-hide_banner","-loglevel","error","-y","-filter_complex_threads","1",*map(str,args))
def probe(p):
    return json.loads(subprocess.check_output(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(p)]))
def digest(p):
    return hashlib.sha256(P(p).read_bytes()).hexdigest()
def text(draw,line,y,maxsize,color,font=FONT,width=950):
    size=maxsize
    while size>14:
        f=ImageFont.truetype(font,size)
        if draw.textlength(line,font=f)<=width:break
        size-=1
    draw.text((W/2,y),line,font=f,anchor="mm",fill=color,stroke_width=1,stroke_fill=(0,0,0,100))
def overlay(lines,path):
    im=Image.new("RGBA",(W,H),(0,0,0,0));d=ImageDraw.Draw(im)
    d.rounded_rectangle((36,1370,1044,1690),radius=28,fill=(4,7,12,175))
    for i,(line,color,size) in enumerate(lines):text(d,line,1460+110*i,size,color)
    im.save(path)
def endcard():
    im=Image.new("RGB",(W,H),(4,7,11))
    html=P("logo-lab/teaser-007.html").read_text()
    raw=re.search(r'<img alt="" src="data:image/[^;]+;base64,([^"]+)"',html).group(1)
    icon=Image.open(io.BytesIO(base64.b64decode(raw))).convert("RGBA")
    icon.thumbnail((400,240),Image.Resampling.LANCZOS)
    im.paste(icon,((W-icon.width)//2,670),icon)
    d=ImageDraw.Draw(im)
    text(d,"FALKFIRE",1000,86,(222,194,132))
    text(d,"IN DEVELOPMENT",1160,52,(238,238,238),REG)
    text(d,"BETA TEST COMING SOON",1270,48,(238,238,238),REG)
    im.save("moon-end.png")
def encode(vin,ain,duration,vf,af,out):
    ff(*vin,*ain,"-map","0:v:0","-map","1:a:0","-vf",vf,"-af",af,"-t",duration,"-r","30","-c:v","libx264","-preset","fast","-crf","18","-pix_fmt","yuv420p","-c:a","aac","-b:a","160k","-ar","48000","-ac","2","-movflags","+faststart",out)
def music(offset):return ["-ss",str(offset),"-i","teeter-teaser-007-instagram.mp4"]
base="scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:black,setsar=1,fps=30,format=yuv420p"
# Reuse verified clean shots. Keep speech continuous across the visual transition.
assert digest("media/teeter-logo/0.01-fast.mp4")=="4c40061429d91853c87c33e9bf318c31e8e35a98dcbc1c1cba0cc1a8175513cc"
encode(["-i","media/teeter-logo/0.01-fast.mp4"],music(0),6,base+",fade=t=out:st=5.65:d=0.35","volume=0.65,afade=t=out:st=5.5:d=0.5","intro002.mp4")
# Preserve authentic audio from both archival excerpts; dissolve picture into Arena.
ff("-i","moon-jfk-0.mp4","-i","moon-jfk-1.mp4","-i","moon-arena-clean.mp4","-filter_complex","[0:v]hue=s=0,setsar=1[v0];[1:v]hue=s=0,setsar=1[v1];[v0][v1]concat=n=2:v=1:a=0,settb=AVTB[v];[2:v]setsar=1,settb=AVTB[g];[v][g]xfade=transition=fade:duration=1.2:offset=4.8,format=yuv420p[out];[0:a][1:a]concat=n=2:v=0:a=1,apad[a]","-map","[out]","-map","[a]","-t","12.7","-c:v","libx264","-preset","fast","-crf","18","-c:a","aac","-ar","48000","-ac","2","bridge002.mp4")
overlay([("WE DON'T TEETER",(245,245,245,255),75),("BECAUSE IT'S EASY.",(245,245,245,255),67)],"moon-text1.png")
overlay([("WE TEETER BECAUSE",(245,245,245,255),64),("IT'S FUCKING AWESOME.",(232,199,128,255),76)],"moon-text2.png")
# City and island shots are clean approved game footage, not repeated Arena jumps.
for shot,duration,offset,plate in [("city",5.2,22.4,"moon-text1.png"),("island",7.5,27.2,"moon-text2.png")]:
    ff("-i",f"shots/{shot}.mp4","-ss",offset,"-i","teeter-teaser-007-instagram.mp4","-i",plate,"-filter_complex","[0:v]setsar=1,fade=t=in:st=0:d=0.3[a];[a][2:v]overlay=0:0:enable='gte(t,0.5)',format=yuv420p[v]","-map","[v]","-map","1:a:0","-t",duration,"-r","30","-c:v","libx264","-preset","fast","-crf","18","-c:a","aac","-ar","48000","-ac","2",f"{shot}002.mp4")
endcard()
encode(["-loop","1","-framerate","30","-i","moon-end.png"],music(38.5),3.8,base+",fade=t=in:st=0:d=0.3,fade=t=out:st=3.45:d=0.35","volume=0.65,afade=t=out:st=3.3:d=0.5","outro002.mp4")
P("moon002-concat.txt").write_text("".join("file '"+p+"'\\n" for p in ["intro002.mp4","bridge002.mp4","city002.mp4","island002.mp4","outro002.mp4"]).replace("\\n","\n"))
ff("-f","concat","-safe","0","-i","moon002-concat.txt","-c:v","libx264","-preset","fast","-crf","18","-c:a","aac","-movflags","+faststart","teeter-moon-002-instagram.mp4")
ff("-i","teeter-moon-002-instagram.mp4","-vf","scale=540:960","-c:v","libx264","-preset","fast","-crf","18","-c:a","copy","-movflags","+faststart","teeter-moon-002.mp4")
for p,wh in [("teeter-moon-002.mp4",(540,960)),("teeter-moon-002-instagram.mp4",(1080,1920))]:
    meta=probe(p);v=next(s for s in meta["streams"] if s["codec_type"]=="video")
    assert (v["width"],v["height"])==wh and any(s["codec_type"]=="audio" for s in meta["streams"])
    assert 34<float(meta["format"]["duration"])<37
m=json.loads(P("teeter-moon-001-render.json").read_text())
m.update(version="moon-002",run_id=os.environ["GITHUB_RUN_ID"],source_commit=os.environ["GITHUB_SHA"],duration=float(meta["format"]["duration"]),video_sha256=digest("teeter-moon-002.mp4"),instagram_sha256=digest("teeter-moon-002-instagram.mp4"))
m["reused_shots"]={"arena_run":46617657904,"city_island_run":46526910803,"logo":"0.01-fast","speech":"001 archival cuts; audible approval pending"}
P("teeter-moon-002-render.json").write_text(json.dumps(m,indent=2)+"\n")
