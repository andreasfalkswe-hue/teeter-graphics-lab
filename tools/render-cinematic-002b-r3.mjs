import fs from 'node:fs';import assert from 'node:assert/strict';import {chromium} from 'playwright';import {spawn} from 'node:child_process';import {once} from 'node:events';import {createHash} from 'node:crypto';
const env=process.argv[2],orientation=process.argv[3];assert(['arena','city','island'].includes(env)&&orientation==='portrait');const size=orientation==='portrait'?{width:402,height:874}:{width:874,height:402};const key=env+'-'+orientation;fs.mkdirSync('cinematic-menu-002b-r3/media',{recursive:true});fs.mkdirSync('evidence',{recursive:true});const raw='evidence/'+key+'-capture.mp4',out='cinematic-menu-002b-r3/media/'+key+'.mp4';
const b=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});const p=await b.newPage({viewport:size,deviceScaleFactor:1,reducedMotion:'reduce'});const errors=[];p.on('pageerror',e=>errors.push(String(e)));
await p.context().route('https://cdn.jsdelivr.net/npm/three@0.180.0/**',async r=>{const rel=new URL(r.request().url()).pathname.split('/three@0.180.0/')[1];if(!rel||rel.includes('..')||!fs.existsSync('node_modules/three/'+rel))return r.abort();await r.fulfill({status:200,body:fs.readFileSync('node_modules/three/'+rel),contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}})});
// R3 framing is injected into the capture response only. No scene derivative is published.
const sources={arena:['arena-play-073-discovery.html','1fb5358e27e9b110ab19c0c04dc4cd88eb855717'],city:['environment-lab/shibuya-play-073-discovery.html','1c95ac7bde11e34d81ef8c13e74a6cdafe9bab3c'],island:['environment-lab/island-play-073-discovery.html','351b3c6631168a90c637cbf75faae51af99b1f7d']};
const [scenePath,sourceHash]=sources[env],source=fs.readFileSync(scenePath);
assert.equal(createHash('sha1').update('blob '+source.length+'\0').update(source).digest('hex'),sourceHash);
const cameraHook=`
let captureR3Camera=null;
function portraitR3Camera(){
 if(playing||innerWidth>=innerHeight)return camera;
 if(captureR3Camera)return captureR3Camera;
 const key='${env}',island=key==='island',pts=[];
 // Conservative stage volume contains board endpoints and both standing artists.
 for(const x of [-3.35,3.35])for(const y of [-.3,3.4])for(const z of [-1.4,1.4])pts.push(new T.Vector3(x,y,z));
 if(island){
  // Sample the original shoreline, then include the full palm-canopy envelope.
  for(let i=0;i<96;i++){const a=i/96*2*Math.PI,rad=shoreRadius(a);pts.push(new T.Vector3(Math.cos(a)*rad,-.67,Math.sin(a)*rad*.84));}
  for(const x of [-6.1,6.1])for(const y of [0,5.5])for(const z of [-4.6,.6])pts.push(new T.Vector3(x,y,z));
 }
 const target=new T.Vector3(0,island?1.7:1.55,0);
 const dir=new T.Vector3(...(key==='arena'?[7,2.8,9]:key==='city'?[10.1,1.45,7.3]:[12,14,22])).normalize();
 const c=camera.clone();c.aspect=innerWidth/innerHeight;c.fov=island?52:42;c.updateProjectionMatrix();
 let distance=key==='arena'?14:key==='city'?Math.hypot(10.1,3.3-1.55,7.3):32, bounds;
 const cityPosition=new T.Vector3(10.1,3.3,7.3);
 const position=()=>{if(key==='city')c.position.copy(cityPosition);else c.position.copy(target).addScaledVector(dir,distance);};
 const measure=()=>{c.updateMatrixWorld(true);const pp=pts.map(v=>v.clone().project(c));return {minX:Math.min(...pp.map(v=>v.x)),maxX:Math.max(...pp.map(v=>v.x)),minY:Math.min(...pp.map(v=>v.y)),maxY:Math.max(...pp.map(v=>v.y)),minZ:Math.min(...pp.map(v=>v.z)),maxZ:Math.max(...pp.map(v=>v.z))}};
 for(let i=0;i<40;i++){
  position();c.lookAt(target);bounds=measure();
  const mx=(bounds.minX+bounds.maxX)/2,my=(bounds.minY+bounds.maxY)/2;
  const half=Math.tan(c.fov*Math.PI/360)*(key==='city'?cityPosition.distanceTo(target):distance);
  const right=new T.Vector3(1,0,0).applyQuaternion(c.quaternion),up=new T.Vector3(0,1,0).applyQuaternion(c.quaternion);
  target.addScaledVector(right,mx*half*c.aspect).addScaledVector(up,my*half);
  if(bounds.maxX-bounds.minX>1.55||bounds.maxY-bounds.minY>1.4){
   // The closest Shibuya towers begin around both |x|,|z|=9.5.
   // Keep the approved R2 viewpoint in the open street; widen the lens instead.
   if(key==='city'){c.fov=Math.min(88,c.fov+2);c.updateProjectionMatrix();}else distance*=1.045;
  }
  else if(Math.abs(mx)<.008&&Math.abs(my)<.008)break;
 }
 position();c.lookAt(target);bounds=measure();
 if(key==='city'&&Math.min(Math.abs(c.position.x),Math.abs(c.position.z))>=8.8)throw Error('Shibuya capture camera outside safe street');
 window.__portraitR3={key,position:c.position.toArray(),target:target.toArray(),fov:c.fov,distance,bounds,points:pts.length};
 captureR3Camera=c;return c;
}
`;
const marker='r68Capture(now);r.render(scene,camera);';
let instrumented=source.toString('utf8');assert.equal(instrumented.split(marker).length,2);
instrumented=instrumented.replace(marker,'r68Capture(now);r.render(scene,portraitR3Camera());if(window.__r3CaptureSeq!=null){window.__r3CaptureData={id:window.__r3CaptureSeq,png:r.domElement.toDataURL("image/png").split(",")[1],width:r.domElement.width,height:r.domElement.height};window.__r3CaptureSeq=null;}');
assert.equal(instrumented.split('</script></html>').length,2);
instrumented=instrumented.replace('</script></html>',cameraHook+'\n</script></html>');
await p.route('http://127.0.0.1:8765/'+scenePath,route=>route.fulfill({contentType:'text/html',body:instrumented}));
try{await p.clock.install();await p.goto('http://127.0.0.1:8765/cinematic-menu-lab/001.html?capture=1&env='+env);await p.waitForFunction(()=>window.cinematic001?.state().phase==='menu',null,{timeout:180000});const scene=await p.evaluate(()=>cinematic001.state().scene);assert(scene.drawCalls>0&&scene.scene.quality===75);await p.clock.pauseAt(new Date(await p.evaluate(()=>Date.now())+1000)); const child=p.frames().find(f=>/play-073-discovery/.test(f.url()));const now=await child.evaluate(()=>performance.now());if(env==='arena'){const period=2*Math.PI/.000693,turn=Math.PI/2/.000693,delta=((turn-250-now)%period+period)%period;await p.clock.runFor(Math.round(delta));}const loopFrames=env==='arena'?218:env==='city'?120:480,blendFrames=env==='arena'?6:24,captureFrames=loopFrames+blendFrames;console.log('R3 framing before capture',JSON.stringify(await child.evaluate(()=>window.__portraitR3)));
const enc=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate','24','-vcodec','png','-i','pipe:0','-an','-c:v','libx264','-preset','fast','-crf','15','-pix_fmt','yuv420p',raw],{stdio:['pipe','inherit','inherit']});const done=once(enc,'exit');const hashes=new Set();try{for(let i=0;i<captureFrames;i++){await child.evaluate(i=>{window.__r3CaptureSeq=i;window.__r3CaptureData=null;},i);
await p.clock.runFor(Math.round((i+1)*1000/24)-Math.round(i*1000/24));
const shot=await child.evaluate(()=>window.__r3CaptureData);assert(shot&&shot.id===i,'missing actual render sample '+i);assert.equal(shot.width,size.width);assert.equal(shot.height,size.height);const png=Buffer.from(shot.png,'base64');
if(i===0||i===Math.floor(captureFrames/2))fs.writeFileSync('evidence/'+key+'-'+i+'-diagnostic.png',png);hashes.add(createHash('sha256').update(png).digest('hex'));if(!enc.stdin.write(png))await once(enc.stdin,'drain');if(errors.length)throw Error(errors.join('\n'));}}finally{enc.stdin.end()}assert.equal((await done)[0],0);console.log('R3 distinct rendered frames',hashes.size,'of',captureFrames);assert(hashes.size>captureFrames*.6,'capture not moving');assert.deepEqual(errors,[]);
const framing=await child.evaluate(()=>window.__portraitR3);
assert.equal(framing.key,env);assert(framing.points>=8);
const box=framing.bounds;
assert(Object.values(box).every(Number.isFinite));
assert(box.minX>=-.84&&box.maxX<=.84&&box.minY>=-.76&&box.maxY<=.76&&box.minZ>=-1&&box.maxZ<=1,JSON.stringify(framing));
assert(Math.abs(box.minX+box.maxX)<.04&&Math.abs(box.minY+box.maxY)<.04,'subject not centered');
const run=async args=>{const q=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y',...args],{stdio:'inherit'});assert.equal((await once(q,'exit'))[0],0)};
await run(['-i',raw,'-filter_complex',`[0:v]split=3[a][b][c];[a]trim=start_frame=${blendFrames}:end_frame=${loopFrames},setpts=PTS-STARTPTS[mid];[b]trim=start_frame=${loopFrames}:end_frame=${captureFrames},setpts=PTS-STARTPTS[tail];[c]trim=start_frame=0:end_frame=${blendFrames},setpts=PTS-STARTPTS[head];[tail][head]blend=all_expr='A*(1-min(1,N/${blendFrames-1}))+B*min(1,N/${blendFrames-1})'[seam];[mid][seam]concat=n=2:v=1:a=0[v]`,'-map','[v]','-an','-r','24','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',out]);await run(['-i',out,'-f','null','-']);await run(['-i',out,'-vf','fps=1/2,scale=240:-2,tile=5x2','-frames:v','1','evidence/'+key+'-contact.png']);fs.writeFileSync('evidence/'+key+'.json',JSON.stringify({env,orientation,size,source:scene,distinctFrames:hashes.size,bytes:fs.statSync(out).size,method:'R3 portrait capture-only fitted camera; original timing and blend lengths; visual review required',sourceHash,framing,loopFrames,blendFrames},null,2));
}finally{await b.close()}