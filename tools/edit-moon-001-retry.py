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
if "--prepare" in sys.argv:
    call("curl","--fail","--location","--retry","3","--max-time","240","--user-agent","Falkfire-TEETER-concept-render/1.0 (public domain archival excerpt)","-o","moon-jfk.ogv",SOURCE)
    src=probe("moon-jfk.ogv")
    assert float(src["format"]["duration"])>562.55
    assert any(s["codec_type"]=="audio" for s in src["streams"])
    assert any(s["codec_type"]=="video" for s in src["streams"])
    for i,(start,end) in enumerate(CUTS):
        duration=end-start
        # Keep the original 4:3 image; do not crop the historical speaker.
        encode(["-ss",start,"-i","moon-jfk.ogv"],["-ss",start,"-i","moon-jfk.ogv"],duration,base+f",fade=t=in:st=0:d={.22 if i==0 else .06},fade=t=out:st={duration-(.06 if i==0 else .25)}:d={.06 if i==0 else .25}",f"highpass=f=70,lowpass=f=8000,afade=t=in:st=0:d=0.06,afade=t=out:st={duration-.08}:d=0.08","moon-jfk-"+str(i)+".mp4")
    P('moon-archive.json').write_text(json.dumps({'file_sha256':digest('moon-jfk.ogv'),'cuts_seconds':CUTS}))
    for i,(start,end) in enumerate(CUTS):
        info=probe(f'moon-jfk-{i}.mp4'); assert abs(float(info['format']['duration'])-(end-start))<0.15
    sys.exit(0)
encode(["-i","media/teeter-logo/0.01-fast.mp4"],music(0),6,base+",fade=t=out:st=5.65:d=0.35","volume=.65,afade=t=out:st=5.5:d=0.5","moon-intro.mp4")
overlay([("WE DON'T TEETER",(245,245,245,255),75),("BECAUSE IT'S EASY.",(245,245,245,255),67)],"moon-text1.png")
overlay([("WE TEETER BECAUSE",(245,245,245,255),64),("IT'S FUCKING AWESOME.",(232,199,128,255),76)],"moon-text2.png")
ff("-i","moon-arena-clean.mp4","-ss","14.9","-i","teeter-teaser-007-instagram.mp4","-i","moon-text1.png","-i","moon-text2.png","-filter_complex","[0:v]setsar=1,fade=t=in:st=0:d=0.25[a];[a][2:v]overlay=0:0:enable='between(t,0.3,3.8)'[b];[b][3:v]overlay=0:0:enable='between(t,3.8,7.85)',fade=t=out:st=7.6:d=0.3,format=yuv420p[v]","-map","[v]","-map","1:a:0","-af","volume=1.0,afade=t=in:st=0:d=0.08,afade=t=out:st=7.55:d=0.35","-t","7.9","-r","30","-c:v","libx264","-preset","fast","-crf","18","-pix_fmt","yuv420p","-c:a","aac","-b:a","160k","-ar","48000","-ac","2","moon-game.mp4")
endcard()
encode(["-loop","1","-framerate","30","-i","moon-end.png"],music(38.5),3.8,base+",fade=t=in:st=0:d=0.3,fade=t=out:st=3.45:d=0.35","volume=.65,afade=t=in:st=0:d=0.25,afade=t=out:st=3.3:d=0.5","moon-outro.mp4")
parts=["moon-intro.mp4","moon-jfk-0.mp4","moon-jfk-1.mp4","moon-game.mp4","moon-outro.mp4"]
P("moon-concat.txt").write_text("".join("file '"+p+"'\n" for p in parts))
ff("-f","concat","-safe","0","-i","moon-concat.txt","-c:v","libx264","-preset","fast","-crf","18","-pix_fmt","yuv420p","-c:a","aac","-b:a","160k","-movflags","+faststart","teeter-moon-001-instagram.mp4")
ff("-i","teeter-moon-001-instagram.mp4","-vf","scale=540:960","-c:v","libx264","-preset","fast","-crf","18","-c:a","copy","-movflags","+faststart","teeter-moon-001.mp4")
for p,wh in [("teeter-moon-001.mp4",(540,960)),("teeter-moon-001-instagram.mp4",(1080,1920))]:
    meta=probe(p);v=next(s for s in meta["streams"] if s["codec_type"]=="video");a=next(s for s in meta["streams"] if s["codec_type"]=="audio")
    assert (v["width"],v["height"])==wh and v["codec_name"]=="h264" and Fraction(v["r_frame_rate"])==30 and a["codec_name"]=="aac"
    duration=float(meta["format"]["duration"]);assert 23.8<duration<25.1,(p,duration)
checks=json.loads(P("moon-checks.json").read_text())
m={"version":"moon-001","run_id":os.environ["GITHUB_RUN_ID"],"run_attempt":os.environ["GITHUB_RUN_ATTEMPT"],"source_commit":os.environ["GITHUB_SHA"],"duration":duration,"archive":{"source":SOURCE_PAGE,"captions":CAPTIONS,"file_sha256":json.loads(P("moon-archive.json").read_text())["file_sha256"],"cuts_seconds":CUTS,"note":"Two edited authentic excerpts; timing from Commons captions, requires audible/visual approval."},"video_sha256":digest("teeter-moon-001.mp4"),"instagram_sha256":digest("teeter-moon-001-instagram.mp4"),"sources":{p:digest(p) for p in ["logo-lab/teaser-007.html","hype-arena-005.html","teeter-teaser-007-instagram.mp4","media/teeter-logo/0.01-original.mp4","media/teeter-logo/0.01-fast.mp4","tools/render-moon-001-retry.mjs","tools/edit-moon-001-retry.py",".github/workflows/moon-teaser-001.yml"]},"checks":checks}
P("teeter-moon-001-render.json").write_text(json.dumps(m,indent=2)+"\n")
