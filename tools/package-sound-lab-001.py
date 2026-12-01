"""Verify and package only complete silent reference films, no audio designer assets."""
import json, hashlib, subprocess, zipfile, shutil
from pathlib import Path
out=Path('sound-lab/exports')
out.mkdir(parents=True,exist_ok=True)
ids=['intro','menu','arena','shibuya','island']
def sha(p):
    h=hashlib.sha256()
    with p.open('rb') as f:
        for chunk in iter(lambda:f.read(1024*1024),b''): h.update(chunk)
    return h.hexdigest()
manifest={'version':'0.01','source':'Arena 0.62 Audio B','verified':True,'films':{}}
for id in ids:
    src=Path('rendered')/id/(id+'.mp4')
    cap=json.loads((src.parent/'capture.json').read_text())
    target=143 if id=='intro' else 1800
    assert cap['id']==id and cap['frames']==target and cap['fps']==30
    assert len(set(cap['hashes']))>=3
    if id not in ('intro','menu'):
        assert cap['landings']>=20 and cap['crashes']==0 and cap['straightOnly']
    probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(src)]))
    streams=probe['streams']
    assert len(streams)==1 and streams[0]['codec_type']=='video'
    v=streams[0]
    assert v['codec_name']=='h264' and v['width']==1920 and v['height']==1080
    assert v['pix_fmt']=='yuv420p' and v['avg_frame_rate']=='30/1' and int(v['nb_frames'])==target
    duration=float(probe['format']['duration'])
    assert abs(duration-target/30)<.04
    subprocess.run(['ffmpeg','-v','error','-xerror','-i',str(src),'-f','null','-'],check=True)
    dst=out/(id+'.mp4')
    shutil.copyfile(src,dst)
    assert dst.stat().st_size<95_000_000
    manifest['films'][id]={'duration':duration,'width':1920,'height':1080,'fps':30,'audio':False,'bytes':dst.stat().st_size,'sha256':sha(dst),'capture':cap}
    print(id, duration, dst.stat().st_size, cap.get('landings'))
z=out/'TEETER-Sound-Lab-001.zip'
with zipfile.ZipFile(z,'w',compression=zipfile.ZIP_STORED) as zip:
    for id in ids: zip.write(out/(id+'.mp4'),'TEETER-'+id+'.mp4')
    zip.writestr('READ-ME.txt','TEETER / Falkfire – Sound design reference 0.01\nFive silent H.264 reference films. 1920x1080, 30 fps.\nIntro: opening sequence. Main Menu: Arena menu. Arena, Shibuya, Castaway: 60 seconds of orbit and straight jumps.\nThese films are working references, not final game footage or a music commission.\n')
assert z.stat().st_size<95_000_000, 'ZIP exceeds safe repository file size'
with zipfile.ZipFile(z) as zip:
    assert zip.testzip() is None and len(zip.namelist())==6
manifest['zip']={'bytes':z.stat().st_size,'sha256':sha(z)}
(out/'manifest.json').write_text(json.dumps(manifest,indent=2))
print('All five films verified and packaged:',z.stat().st_size)
