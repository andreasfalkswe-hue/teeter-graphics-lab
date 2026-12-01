import { chromium } from 'playwright';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

const scenes={
 arena:['arena-play-062-audio-b.html','73df3ed429db85b39b636340c8191d5e7eefe1ed',{lighting:0}],
 shibuya:['environment-lab/shibuya-play-062-audio-b.html','5fd66a4cbff852b175ce793fdbf29fbb340017de',{weather:'storm',time:'day'}],
 island:['environment-lab/island-play-062-audio-b.html','0f8b2c07bad4fc4f2ad670ff5b36fc5955ec27c5',{weather:'clear',time:'dusk'}]
};
const id=process.argv[2];assert.ok(['intro','menu',...Object.keys(scenes)].includes(id));
const fps=30, frames=id==='intro'?143:1800;
const origin='http://127.0.0.1:8765/';
const baseConfig={quality:100,mode:'free',gameplayCamera:'orbit',sfx:false,sfxVolume:0,artists:[{body:50,height:60,face:0,style:0,level:100,id:0},{body:50,height:40,face:0,style:0,level:100,id:0}]};
function blob(s){return crypto.createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0').update(s).digest('hex')}
const patched={};
for(const [path,sha] of Object.values(scenes)){
 let html=fs.readFileSync(path,'utf8');assert.equal(blob(html),sha,path+' protected source mismatch');
 const old='function frame(now){requestAnimationFrame(frame);';
 assert.equal(html.split(old).length,2);
 html=html.replace(old,'function frame(now){if(window.__soundCaptureManual&&!window.__soundCaptureStep)return;if(!window.__soundCaptureManual)requestAnimationFrame(frame);');
 assert.equal(html.split('</script></html>').length,2);
 const draw='r.render(scene,camera);';assert.equal(html.split(draw).length,2);
 html=html.replace(draw,`if(!window.__soundCaptureManual||window.__soundCaptureDraw){r.render(scene,camera);if(window.__soundCaptureManual&&window.__soundCaptureRead){window.__soundCaptureImage=r.domElement.toDataURL('image/jpeg',.92);window.__soundCaptureSize=[r.domElement.width,r.domElement.height];}}`);
 // Render-only hooks, injected by Playwright; no changes to any game source on disk.
 const hook=`
 window.soundCapture={
  begin(){window.__soundCaptureManual=true;let clock=performance.now();previous=clock;
    Object.defineProperty(performance,'now',{configurable:true,value:()=>clock});
    this.next=()=>{clock+=1000/30;return clock};
  },
  step(draw=true,read=false){const now=this.next();if(playing&&introStart<0){if(game.phase==='wait'||game.phase==='settling')game.startPress=true;
    if(game.phase==='press'){game.pressAt=now;game.launchAt=game.energy<.76?now:0;}}
    window.__soundCaptureDraw=draw;window.__soundCaptureRead=read;window.__soundCaptureImage=null;
    window.__soundCaptureStep=true;try{frame(now)}finally{window.__soundCaptureStep=false;window.__soundCaptureRead=false}
    const state=playing?{count:game.count,phase:game.phase,rot:game.rot,tw:game.tw,energy:game.energy,intro:introStart>=0,orbit:window.integratedGame.state().camera.orbitAngle}:null;
    return {state,image:window.__soundCaptureImage,size:window.__soundCaptureSize};
  }
 };
 `;
 patched[path]=html.replace('</script></html>',hook+'</script></html>');
}
assert.equal(blob(fs.readFileSync('arena-062-audio-b.html','utf8')),'b9a41994980ffa889d9a65b21feb0434a7555810');
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[];
const page=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
page.on('pageerror',e=>errors.push(String(e)));
await page.route(/\/[^/]*-play-062-audio-b\.html(?:\?.*)?$/,async route=>{
 const path=new URL(route.request().url()).pathname.slice(1);
 assert.ok(patched[path],path);
 await route.fulfill({status:200,contentType:'text/html; charset=utf-8',body:patched[path]});
});
let sceneFrame, firstCount=0, lastState=null, cameraStart=null,cameraEnd=null, climate=null;
const hashes=[];
let orbitTravel=0,orbitPrevious=null;
fs.mkdirSync('sound-frames',{recursive:true});
try{
 if(scenes[id]){
  const [path,sha,environment]=scenes[id];
  await page.goto(origin+path,{timeout:90000});
  await page.waitForFunction(()=>window.arena49?.ready()&&window.soundCapture&&window.teeterBooted,{},{timeout:120000});
  await page.evaluate(config=>window.menuScene.apply(config),{...baseConfig,environment});
  await page.waitForFunction(()=>window.menuScene.report().applied&&window.menuScene.report().quality===100,{},{timeout:60000});
  await page.addStyleTag({content:'body > :not(canvas):not(script):not(style),body > :not(canvas):not(script):not(style) *{visibility:hidden!important;pointer-events:none!important}'});
  assert.equal(await page.evaluate(config=>window.integratedGame.start(config),{...baseConfig,environment}),true);
  await page.evaluate(()=>window.soundCapture.begin());
  for(let i=0;i<165;i++){
   lastState=(await page.evaluate(()=>window.soundCapture.step(false))).state;
   assert.notEqual(lastState.phase,'failure');
  }
  assert.equal(lastState.intro,false);
  firstCount=lastState.count;
  const state=await page.evaluate(()=>window.integratedGame.state());
  assert.equal(state.gameplayCamera,'orbit');assert.equal(state.quality,100);assert.equal(state.sfx,false);
  cameraStart=state.camera.orbitAngle;orbitPrevious=cameraStart;climate=state.climate;sceneFrame=page;
 }else{
  await page.addInitScript(()=>{if(top===self)localStorage.setItem('teeter.arena.062.audioB',JSON.stringify({quality:100,music:false,sfx:false,mode:'competition',gameplayCamera:'orbit',environments:{arena:{lighting:0}}}));});
  await page.goto(origin+'arena-062-audio-b.html',{timeout:90000});
  await page.locator('#silentStart').click();
  await page.waitForFunction(()=>{const s=window.menuLab?.state();return s?.ready&&!s.busy&&s.intro==='done'&&s.scene?.applied},{},{timeout:180000});
  await page.addStyleTag({content:'#audioUnlock,#soundGate,#lab,#menuFPS{display:none!important}'});
  sceneFrame=page.frames().find(f=>/arena-play-062-audio-b\.html/.test(f.url()));
  assert.ok(sceneFrame);await sceneFrame.evaluate(()=>window.soundCapture.begin());
  if(id==='intro'){
   // Replay the actual wrapper's original CSS phase sequence after preloading the scene.
   await page.evaluate(()=>{document.body.dataset.intro='black';});
   await page.waitForTimeout(1400);
   await page.evaluate(()=>{window.__soundIntroAnimations=new WeakMap();});
  }
 }
 for(let i=0;i<frames;i++){
  const t=i/fps;
  const result=await sceneFrame.evaluate(read=>window.soundCapture.step(true,read),!!scenes[id]);lastState=result.state;
  if(scenes[id]){
   assert.ok(lastState&&!lastState.intro&&lastState.phase!=='failure');
   assert.ok(Math.abs(lastState.rot)<.001&&Math.abs(lastState.tw)<.001,'Unexpected rotation');
   const delta=(lastState.orbit-orbitPrevious+2*Math.PI)%(2*Math.PI);assert.ok(delta<.1,'Orbit discontinuity');orbitTravel+=delta;orbitPrevious=lastState.orbit;
  }else if(id==='intro'){
   await page.evaluate(t=>{
    const phase=t<.85?'present':t<2.25?'title':t<2.90?'tilt':t<3.55?'fade':'reveal';
    // Sample the real CSS transitions on a deterministic timeline instead of recording render wall time.
    document.body.dataset.intro=phase;
    for(const el of [document.getElementById('brand'),...document.querySelectorAll('#brand *'),document.getElementById('introBlack'),document.getElementById('selector'),document.getElementById('settingsOpen')])getComputedStyle(el).opacity;
    for(const a of document.getAnimations()){
      if(!window.__soundIntroAnimations.has(a)){a.pause();window.__soundIntroAnimations.set(a,t);}
      a.currentTime=(t-window.__soundIntroAnimations.get(a))*1000;
    }
   },t);
  }
  const filename='sound-frames/'+String(i).padStart(4,'0')+'.jpg';
  let bytes;
  if(scenes[id]){
   assert.deepEqual(result.size,[1920,1080]);assert.ok(result.image?.startsWith('data:image/jpeg;base64,'),'Canvas capture missing');bytes=Buffer.from(result.image.split(',')[1],'base64');assert.ok(bytes.length>1000,'Empty capture');fs.writeFileSync(filename,bytes);
  }else bytes=await page.screenshot({path:filename,type:'jpeg',quality:92,timeout:120000});
  if(i===0||i===Math.floor(frames/4)||i===Math.floor(frames/2)||i===frames-1)hashes.push(crypto.createHash('sha256').update(bytes).digest('hex'));
  if(i%300===0)console.log(id,i,'/',frames,lastState);
 }
 if(scenes[id]){
  const state=await page.evaluate(()=>window.integratedGame.state());cameraEnd=state.camera.orbitAngle;
  assert.ok(lastState.count-firstCount>=20,'Too few jumps');
  const travelled=orbitTravel;
  // 0.105 rad/s = roughly one full revolution in 60 seconds; sampling wraps at 2π.
  assert.ok(Math.abs(travelled-6.3)<.15,'Orbit did not complete expected revolution');
 }
 assert.ok(new Set(hashes).size>=3,'Frames are not visibly changing');
 assert.deepEqual(errors,[]);
 fs.writeFileSync('capture.json',JSON.stringify({id,frames,fps,quality:100,source:scenes[id]?.[0]??'arena-062-audio-b.html',landings:scenes[id]?lastState.count-firstCount:null,crashes:scenes[id]?0:null,straightOnly:!!scenes[id],cameraStart,cameraEnd,orbitTravel,climate,hashes},null,2));
}finally{await browser.close()}
