import fs from 'node:fs';import assert from 'node:assert/strict';import {chromium} from 'playwright';import {spawn} from 'node:child_process';import {once} from 'node:events';import {createHash} from 'node:crypto';
const env=process.argv[2],orientation=process.argv[3];assert(['arena','city','island'].includes(env)&&(['portrait'].includes(orientation)||env==='island'&&orientation==='landscape'));const size=orientation==='portrait'?{width:402,height:874}:{width:874,height:402};const key=env+'-'+orientation;fs.mkdirSync('cinematic-menu-002b-r4/media',{recursive:true});fs.mkdirSync('evidence',{recursive:true});const raw='evidence/'+key+'-capture.mp4',out='cinematic-menu-002b-r4/media/'+key+'.mp4';
const b=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});const p=await b.newPage({viewport:size,deviceScaleFactor:1,reducedMotion:'reduce'});const errors=[];p.on('pageerror',e=>errors.push(String(e)));
await p.context().route('https://cdn.jsdelivr.net/npm/three@0.180.0/**',async r=>{const rel=new URL(r.request().url()).pathname.split('/three@0.180.0/')[1];if(!rel||rel.includes('..')||!fs.existsSync('node_modules/three/'+rel))return r.abort();await r.fulfill({status:200,body:fs.readFileSync('node_modules/three/'+rel),contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}})});
// R4 framing is injected into the capture response only. No scene derivative is published.
const sources={arena:['arena-play-073-discovery.html','1fb5358e27e9b110ab19c0c04dc4cd88eb855717'],city:['environment-lab/shibuya-play-073-discovery.html','1c95ac7bde11e34d81ef8c13e74a6cdafe9bab3c'],island:['environment-lab/island-play-073-discovery.html','351b3c6631168a90c637cbf75faae51af99b1f7d']};
const [scenePath,sourceHash]=sources[env],source=fs.readFileSync(scenePath);
assert.equal(createHash('sha1').update('blob '+source.length+'\0').update(source).digest('hex'),sourceHash);
const cameraHook=`
let captureR4Camera=null;
function portraitR4Camera(){
 if(playing)return camera;
 if(captureR4Camera)return captureR4Camera;
 const key='${env}',orient='${orientation}',island=key==='island',pts=[];
 // Core performance area, both standing artists and the complete board.
 for(const x of [-3.35,3.35])for(const y of [-.3,3.4])for(const z of [-1.4,1.4])pts.push(new T.Vector3(x,y,z));
 if(island){
  // Keep the recognisable central shoreline and palms; peripheral ocean and leaf tips may crop.
  for(const p of [[-5.3,-.4,0],[5.3,-.4,0],[0,-.4,4.4],[0,-.4,-4.4]])pts.push(new T.Vector3(...p));
  for(const x of [-5.5,5.5])for(const y of [0,5.1])for(const z of [-3.6,-.8])pts.push(new T.Vector3(x,y,z));
 }
 const c=camera.clone();c.aspect=innerWidth/innerHeight;
 // Keep the original close Arena and Shibuya viewpoint, not R3's distant dolly.
 // Closer elevated island composition: retain the tropical scene, not all surrounding ocean.
 const pos=key==='arena'?[7,4.2,9]:key==='city'?[10.1,3.3,7.3]:orient==='portrait'?[8.6,10.4,15.2]:[10,10.4,13];
 c.position.set(...pos);
 const target=new T.Vector3(0,island?2:key==='city'?1.85:1.4,0);
 const minRatio=orient==='portrait'?.425:1.65,maxRatio=orient==='portrait'?.66:3.2;
 const safeX=Math.min(1,minRatio/c.aspect)*.94,safeY=Math.min(1,c.aspect/maxRatio)*.91;
 let bounds=null,fit=false;
 const measure=()=>{c.updateMatrixWorld(true);const pp=pts.map(v=>v.clone().project(c));return {minX:Math.min(...pp.map(v=>v.x)),maxX:Math.max(...pp.map(v=>v.x)),minY:Math.min(...pp.map(v=>v.y)),maxY:Math.max(...pp.map(v=>v.y)),minZ:Math.min(...pp.map(v=>v.z)),maxZ:Math.max(...pp.map(v=>v.z))}};
 for(let fov=island?44:42;fov<=88;fov++){
  c.fov=fov;c.updateProjectionMatrix();
  for(let i=0;i<30;i++){
   c.lookAt(target);bounds=measure();const mx=(bounds.minX+bounds.maxX)/2,my=(bounds.minY+bounds.maxY)/2;
   if(Math.max(Math.abs(mx),Math.abs(my))<.003)break;
   const half=Math.tan(c.fov*Math.PI/360)*c.position.distanceTo(target);
   const right=new T.Vector3(1,0,0).applyQuaternion(c.quaternion),up=new T.Vector3(0,1,0).applyQuaternion(c.quaternion);
   target.addScaledVector(right,.8*mx*half*c.aspect).addScaledVector(up,.8*my*half);
  }
  c.lookAt(target);bounds=measure();
  if(bounds.minX>=-safeX&&bounds.maxX<=safeX&&bounds.minY>=-safeY&&bounds.maxY<=safeY&&bounds.minZ>=-1&&bounds.maxZ<=1){fit=true;break;}
 }
 if(!fit)throw Error('R4 could not fit subject inside cover-safe area '+JSON.stringify(bounds));
 if(key==='city'&&Math.min(Math.abs(c.position.x),Math.abs(c.position.z))>=8.8)throw Error('Shibuya capture camera outside safe street');
 window.__portraitR4={key,orientation:orient,position:c.position.toArray(),target:target.toArray(),fov:c.fov,distance:c.position.distanceTo(target),bounds,points:pts.length,safeX,safeY,minRatio,maxRatio};
 captureR4Camera=c;return c;
}
`;
const marker='r68Capture(now);r.render(scene,camera);';
let instrumented=source.toString('utf8');assert.equal(instrumented.split(marker).length,2);
instrumented=instrumented.replace(marker,'r68Capture(now);r.render(scene,portraitR4Camera());if(window.__r4CaptureSeq!=null){window.__r4CaptureData={id:window.__r4CaptureSeq,png:r.domElement.toDataURL("image/png").split(",")[1],width:r.domElement.width,height:r.domElement.height};window.__r4CaptureSeq=null;}');
assert.equal(instrumented.split('</script></html>').length,2);
instrumented=instrumented.replace('</script></html>',cameraHook+'\n</script></html>');
await p.route('http://127.0.0.1:8765/'+scenePath,route=>route.fulfill({contentType:'text/html',body:instrumented}));
try{await p.clock.install();await p.goto('http://127.0.0.1:8765/cinematic-menu-lab/001.html?capture=1&env='+env);await p.waitForFunction(()=>window.cinematic001?.state().phase==='menu',null,{timeout:180000});const scene=await p.evaluate(()=>cinematic001.state().scene);assert(scene.drawCalls>0&&scene.scene.quality===75);await p.clock.pauseAt(new Date(await p.evaluate(()=>Date.now())+1000)); const child=p.frames().find(f=>/play-073-discovery/.test(f.url()));const now=await child.evaluate(()=>performance.now());if(env==='arena'){const period=2*Math.PI/.000693,turn=Math.PI/2/.000693,delta=((turn-250-now)%period+period)%period;await p.clock.runFor(Math.round(delta));}const loopFrames=env==='arena'?218:env==='city'?120:480,blendFrames=env==='arena'?6:24,captureFrames=loopFrames+blendFrames;console.log('R4 framing before capture',JSON.stringify(await child.evaluate(()=>window.__portraitR4)));
const enc=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate','24','-vcodec','png','-i','pipe:0','-an','-c:v','libx264','-preset','fast','-crf','15','-pix_fmt','yuv420p',raw],{stdio:['pipe','inherit','inherit']});const done=once(enc,'exit');const hashes=new Set();try{for(let i=0;i<captureFrames;i++){await child.evaluate(i=>{window.__r4CaptureSeq=i;window.__r4CaptureData=null;},i);
await p.clock.runFor(Math.round((i+1)*1000/24)-Math.round(i*1000/24));
const shot=await child.evaluate(()=>window.__r4CaptureData);assert(shot&&shot.id===i,'missing actual render sample '+i);assert.equal(shot.width,size.width);assert.equal(shot.height,size.height);const png=Buffer.from(shot.png,'base64');
if(i===0||i===Math.floor(captureFrames/2))fs.writeFileSync('evidence/'+key+'-'+i+'-diagnostic.png',png);hashes.add(createHash('sha256').update(png).digest('hex'));if(!enc.stdin.write(png))await once(enc.stdin,'drain');if(errors.length)throw Error(errors.join('\n'));}}finally{enc.stdin.end()}assert.equal((await done)[0],0);console.log('R4 distinct rendered frames',hashes.size,'of',captureFrames);assert(hashes.size>captureFrames*.6,'capture not moving');assert.deepEqual(errors,[]);
const framing=await child.evaluate(()=>window.__portraitR4);
assert.equal(framing.key,env);assert(framing.points>=8);
const box=framing.bounds;
assert(Object.values(box).every(Number.isFinite));
assert(box.minX>=-framing.safeX&&box.maxX<=framing.safeX&&box.minY>=-framing.safeY&&box.maxY<=framing.safeY&&box.minZ>=-1&&box.maxZ<=1,JSON.stringify(framing));assert(framing.distance<(env==='arena'?13:env==='city'?14:22),'camera too distant');assert(Math.max(box.maxX-box.minX,box.maxY-box.minY)>1.1,'subject too small');
assert(Math.abs(box.minX+box.maxX)<.04&&Math.abs(box.minY+box.maxY)<.04,'subject not centered');
const run=async args=>{const q=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y',...args],{stdio:'inherit'});assert.equal((await once(q,'exit'))[0],0)};
await run(['-i',raw,'-filter_complex',`[0:v]split=3[a][b][c];[a]trim=start_frame=${blendFrames}:end_frame=${loopFrames},setpts=PTS-STARTPTS[mid];[b]trim=start_frame=${loopFrames}:end_frame=${captureFrames},setpts=PTS-STARTPTS[tail];[c]trim=start_frame=0:end_frame=${blendFrames},setpts=PTS-STARTPTS[head];[tail][head]blend=all_expr='A*(1-min(1,N/${blendFrames-1}))+B*min(1,N/${blendFrames-1})'[seam];[mid][seam]concat=n=2:v=1:a=0[v]`,'-map','[v]','-an','-r','24','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',out]);await run(['-i',out,'-f','null','-']);await run(['-i',out,'-vf','fps=1/2,scale=240:-2,tile=5x2','-frames:v','1','evidence/'+key+'-contact.png']);fs.writeFileSync('evidence/'+key+'.json',JSON.stringify({env,orientation,size,source:scene,distinctFrames:hashes.size,bytes:fs.statSync(out).size,method:'R4 close composition fitted to cover-safe viewport envelope; original timing and blend lengths; visual review required',sourceHash,framing,loopFrames,blendFrames},null,2));
}finally{await b.close()}