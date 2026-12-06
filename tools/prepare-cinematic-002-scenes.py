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
    out=Path(name.replace("play-073-discovery.html","play-002-isolated.html"))
    assert out!=p
    out.write_bytes(s.encode("utf-8"))
    print(f"{out}: intro clock only, original {sha} preserved")
