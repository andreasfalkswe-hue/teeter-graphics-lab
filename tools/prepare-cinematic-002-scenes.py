#!/usr/bin/env python3
"""Generate isolated 002 intro-only variants from exact unchanged 074B scene blobs."""
from pathlib import Path
import hashlib
sources = [
("arena-play-073-discovery.html","1fb5358e27e9b110ab19c0c04dc4cd88eb855717",3),
("environment-lab/shibuya-play-073-discovery.html","1c95ac7bde11e34d81ef8c13e74a6cdafe9bab3c",4),
("environment-lab/island-play-073-discovery.html","351b3c6631168a90c637cbf75faae51af99b1f7d",4)]
def replace_one(s,old,new):
    assert s.count(old)==1,old
    return s.replace(old,new)
for name,sha,count in sources:
    p=Path(name); data=p.read_bytes()
    assert hashlib.sha1(b"blob "+str(len(data)).encode()+b"\x00"+data).hexdigest()==sha,name
    s=data.decode("utf-8")
    s=replace_one(s,"let introStart=-1;","let introStart=-1,introElapsed002=0,introLast002=null;")
    s=replace_one(s,"introStart=performance.now();","introStart=performance.now();introElapsed002=0;introLast002=null;")
    s=replace_one(s,"previous=now;if(start>=0&&!paused)elapsed+=dt*Number(speed.value);","previous=now;if(playing&&introStart>=0){if(!document.hidden&&introLast002!==null)introElapsed002+=Math.max(0,Math.min(100,now-introLast002));introLast002=document.hidden?null:now;}if(start>=0&&!paused)elapsed+=dt*Number(speed.value);")
    assert s.count("now-introStart")==count,name
    s=s.replace("now-introStart","introElapsed002")
    # Shared parent context, original effect synthesis, per-scene bus.
    old_unlock="function unlockAudio(){if(!gameSfxEnabled||gameSfxVolume===0)return;try{if(!audio||audio.state==='closed'){audio=new (window.AudioContext||window.webkitAudioContext)();gameSfxBus=audio.createGain();gameSfxBus.connect(audio.destination);}syncGameSfx();audio.resume().catch(()=>{});}catch(e){}}"
    new_unlock="""function detach002Audio(){try{wind?.stop();}catch{}try{gameSfxBus?.disconnect();}catch{}audio=null;gameSfxBus=null;wind=null;windGain=null;}
function unlockAudio(){if(!gameSfxEnabled||gameSfxVolume===0)return;try{const shared=parent.teeterMenuAudio?.gameOutput?.();if(!shared)return;if(audio!==shared.context||!gameSfxBus){detach002Audio();audio=shared.context;gameSfxBus=audio.createGain();gameSfxBus.connect(shared.output);}syncGameSfx();if(audio.state!=='running')audio.resume().catch(()=>{});}catch(e){}}"""
    s=replace_one(s,old_unlock,new_unlock)
    s=replace_one(s,"if(audio){const old=audio;audio=null;gameSfxBus=null;wind=null;windGain=null;old.close().catch(()=>{});}","detach002Audio();")
    old_restore="async restoreAudio(volume=gameSfxVolume){if(!playing)return true;gameSfxVolume=volume;try{if(audio){const old=audio;gameSfxBus?.disconnect();audio=null;gameSfxBus=null;wind=null;windGain=null;old.close().catch(()=>{});}const ctx=new (window.AudioContext||window.webkitAudioContext)();audio=ctx;gameSfxBus=ctx.createGain();gameSfxBus.gain.value=0;gameSfxBus.connect(ctx.destination);await Promise.race([ctx.resume(),new Promise((_,reject)=>setTimeout(()=>reject(Error('Game audio resume timed out')),1400))]);return audio===ctx&&ctx.state==='running';}catch{return false;}},"
    s=replace_one(s,old_restore,"async restoreAudio(volume=gameSfxVolume){if(!playing)return true;gameSfxVolume=volume;detach002Audio();gameSfxEnabled=true;unlockAudio();return !!audio&&audio.state==='running';},")
    s=replace_one(s,"addEventListener('resize',o001Sync);\naddEventListener('orientationchange',()=>{o001Release();requestAnimationFrame(o001Sync)});","let resize002Timer=0;function queue002Resize(){o001Release();clearTimeout(resize002Timer);resize002Timer=setTimeout(o001Sync,180);}addEventListener('resize',queue002Resize);addEventListener('orientationchange',queue002Resize);")
    s=replace_one(s,"layer.setPointerCapture(e.pointerId);","try{layer.setPointerCapture(e.pointerId);}catch{}")
    out=Path(name.replace("play-073-discovery.html","play-002-isolated.html"))
    assert out!=p
    out.write_bytes(s.encode("utf-8"))
    print(f"{out}: intro clock, shared audio, resize handling; original {sha} preserved")
