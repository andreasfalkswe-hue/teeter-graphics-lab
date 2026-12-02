import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
const mode=process.argv[2]||'wrapper',root='http://127.0.0.1:8765/';
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const errors=[];page.on('pageerror',e=>{errors.push(String(e));console.log('PAGE ERROR',String(e))});
const timeout=120000,wait=(fn,arg)=>page.waitForFunction(fn,arg,{timeout});
const cdp=await page.context().newCDPSession(page);
async function jump(f){
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:290,y:510,id:1}]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:290,y:620,id:1}]});
 await f.waitForFunction(()=>window.arena49.state().phase==='air'||window.arena49.state().count>0,{}, {timeout});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await f.waitForFunction(()=>window.arena49.state().count>=1,{}, {timeout});
}
const waitMenu=()=>wait(()=>window.menuLab?.state().ready&&!window.menuLab.state().busy&&window.menuLab.state().intro==='done');
const waitGame=()=>wait(()=>{const w=document.querySelector('#stage iframe')?.contentWindow;return w?.arena49?.state().playing&&!w.arena49.state().intro&&w.replay68.recording()?.count>=3;});
const slots=()=>page.evaluate(()=>window.replayStudio68.slots('tester','arena'));
async function shorten(n){
 await page.evaluate(n=>{const g=document.querySelector('#stage iframe').contentWindow.integratedGame,orig=g.hudState.bind(g);
 const events=Array.from({length:10},(_,i)=>({t:i+1,artist:i%2,f:n,p:'tuck',w:0,transfer:false,crash:false}));
 g.hudState=()=>{g.hudState=orig;return {...orig(-1),performance62:{elapsed:60,done:true,events,assisted:false}};};},n);
 await page.locator('#result62').waitFor({state:'visible',timeout});
}
try{
 if(mode==='wrapper'){
  await page.addInitScript(()=>{if(window!==top||localStorage.getItem('test68.seed'))return;localStorage.setItem('test68.seed','1');localStorage.setItem('teeter.careerTest068.profile',JSON.stringify({playerName:'tester'}));localStorage.setItem('teeter.careerTest068.players',JSON.stringify({tester:{xp:3500,completed:8,pb:{arena:2},top:{}}}));});
  await page.goto(root+'arena-069-replay-editor.html');await page.locator('#soundStart').tap();await waitMenu();
  assert.equal(await page.evaluate(()=>window.menuLab.state().career066.record.xp),3500);
  await page.locator('#how68').tap();assert.equal(await page.locator('#howDialog68').isVisible(),true);await page.locator('#howClose68').tap();
  await page.locator('#enter').tap();await waitGame();await jump(page.frames().find(f=>f.parentFrame()===page.mainFrame()&&f.url().includes('-play-069-replay')));
  await page.locator('#result62').waitFor({state:'visible',timeout:150000});
  await wait(()=>window.replayStudio68.state().pending?.saved);
  let rows=await slots();assert.equal(rows.length,1);assert.ok(rows[0].duration>=55);const old=rows[0].id;
  await page.locator('#watch68').tap();await wait(()=>window.replayStudio68.state().viewer?.t>0);
  await page.locator('#play68').tap();await wait(()=>window.replayStudio68.state().viewer?.paused);
  for(const cam of ['orbit','dynamic']){await page.locator('#cam68').selectOption(cam);await wait(c=>window.replayStudio68.state().viewer?.mode===c,cam);}
  await page.locator('#seek68').evaluate(el=>{el.value='2';el.dispatchEvent(new Event('input',{bubbles:true}));});
  await wait(()=>Math.abs(window.replayStudio68.state().viewer?.t-2)<.05);
  await page.locator('#editor69').tap();await page.locator('#cam68').selectOption('free');await page.locator('#speed68').selectOption('.25');await page.locator('#purpose69').selectOption('full');assert.equal(await page.locator('#purpose69').inputValue(),'full');
  await page.locator('#record69').tap();await wait(()=>window.replayEditor69.state().recording==='recording');
  await wait(()=>window.replayEditor69.state().frames>=3);await page.waitForTimeout(1200);await page.locator('#record69').tap();await wait(()=>window.replayEditor69.state().recording==='paused');assert.equal(await page.evaluate(()=>window.replayStudio68.state().viewer.paused),true);
  await page.locator('#cam68').selectOption('fixed');await page.locator('#play68').tap();await wait(()=>!window.replayStudio68.state().viewer.paused);assert.equal(await page.evaluate(()=>window.replayEditor69.state().recording),'paused');
  await page.locator('#record69').tap();await wait(()=>window.replayEditor69.state().recording==='recording');await wait(()=>window.replayEditor69.state().frames>=6);await page.waitForTimeout(1200);const capture=await page.evaluate(()=>window.replayEditor69.state());console.log('Before manual finish',capture);assert.ok(capture.capture?.source.max-capture.capture?.source.min>15,'Raw framebuffer must contain scene details');assert.ok(capture.capture?.composite.max-capture.capture?.composite.min>15,'Composited canvas must contain scene details');await page.locator('#finish69').tap();await wait(()=>window.replayEditor69.state().bytes>0);
  assert.equal(await page.locator('#download69').isVisible(),true);const film=await page.evaluate(async()=>{const v=document.querySelector('#preview69');const b=new Uint8Array(await (await fetch(v.src)).arrayBuffer());return {bytes:Array.from(b),state:window.replayEditor69.state()};});console.log('Export file',film.state);const dir=mkdtempSync(join(tmpdir(),'teeter69-'));try{const path=join(dir,film.state.mime.includes('mp4')?'film.mp4':'film.webm');writeFileSync(path,Buffer.from(film.bytes));const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',path],{encoding:'utf8'}));console.log('Independent file probe',probe.streams.map(s=>({codec:s.codec_name,width:s.width,height:s.height,duration:s.duration,frames:s.nb_frames})),probe.format.duration,probe.format.size);assert.equal(probe.streams[0].width,720);assert.equal(probe.streams[0].height,1280);const raw=execFileSync('ffmpeg',['-v','error','-i',path,'-vf','fps=2,scale=64:64,crop=48:40:8:8,format=gray','-frames:v','6','-f','rawvideo','-'],{maxBuffer:1024*1024});const ranges=[];for(let i=0;i+1920<=raw.length;i+=1920){const f=raw.subarray(i,i+1920);ranges.push({min:Math.min(...f),max:Math.max(...f)});}console.log('Independent FFmpeg decoded center ranges',ranges);assert.ok(ranges.length>=2&&ranges.every(x=>x.max-x.min>15),'Encoded file must contain scene details in independently decoded frames');}finally{rmSync(dir,{recursive:true,force:true});}await page.locator('#preview69').evaluate(v=>{v.muted=true;return v.play().catch(()=>{});});await page.waitForFunction(()=>document.querySelector('#preview69').readyState>=2,{}, {timeout:30000});
  const pixels=await page.locator('#preview69').evaluate(async v=>{v.pause();const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d');const out=[];for(const t of [0,.5,1,2]){if(Number.isFinite(v.duration)&&t>=v.duration)continue;if(Math.abs(v.currentTime-t)>.01){await new Promise((ok,no)=>{const timer=setTimeout(()=>no(Error('Video seek timed out')),10000);v.addEventListener('seeked',()=>{clearTimeout(timer);ok();},{once:true});v.currentTime=t;});}x.drawImage(v,0,0,64,64);const d=x.getImageData(8,8,48,40).data;let min=255,max=0;for(let i=0;i<d.length;i+=4){const l=(d[i]+d[i+1]+d[i+2])/3;min=Math.min(min,l);max=Math.max(max,l);}out.push({t,min,max});}return out;});console.log('Decoded pixel ranges',pixels);assert.ok(pixels.length>=2&&pixels.every(pixel=>pixel.max-pixel.min>15),'Each sampled video frame must contain nonuniform scene pixels');console.log('Film export',await page.evaluate(()=>window.replayEditor69.state()),pixels);await page.locator('#closeViewer68').tap();await page.locator('#viewer68').waitFor({state:'hidden',timeout:30000});
  // Shortened test-only completion for storage/score replacement: actual pose recording, synthetic score events.
  for(let n=1;n<=2;n++){console.log('Retry round',n);await page.locator('#resultRetry').tap();try{await waitGame();}catch(e){console.log('Retry diagnostics',await page.evaluate(()=>{const w=document.querySelector('#stage iframe')?.contentWindow;return {menu:window.menuLab.state(),game:w?.arena49?.state(),recording:w?.replay68?.recording(),viewer:document.querySelector('#viewer68').open};}));throw e;}await shorten(n);await wait(()=>window.replayStudio68.state().pending?.saved);}
  rows=await slots();assert.equal(rows.length,3);assert.ok(rows.some(x=>x.id===old));
  await page.locator('#resultRetry').tap();await waitGame();await shorten(3);
  await page.locator('#replace68').waitFor({state:'visible',timeout});
  const prior=(await slots()).map(x=>x.id);await page.locator('#keep68').tap();assert.deepEqual((await slots()).map(x=>x.id),prior);
  const score=await page.evaluate(()=>window.menuLab.state().career066.record.pb.arena);
  await page.locator('#save68').tap();await page.locator('#replace68').waitFor({state:'visible',timeout});
  await page.locator('#replaceList68 button').nth(1).tap();await wait(()=>window.replayStudio68.state().pending?.saved);
  const after=(await slots()).map(x=>x.id);assert.equal(after.length,3);assert.equal(after[0],prior[0]);assert.notEqual(after[1],prior[1]);assert.equal(after[2],prior[2]);
  assert.equal(await page.evaluate(()=>window.menuLab.state().career066.record.pb.arena),score);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('teeter.careerTest068.players')).tester.xp),3500);
  await page.locator('#resultMenu').tap();await waitMenu();await page.locator('#settingsOpen').tap();
  await wait(()=>document.querySelectorAll('#profileReplays67 button').length===3);
  await page.locator('#done').tap();await page.locator('#settings').waitFor({state:'hidden',timeout});
  await page.locator('#mode button[data-mode="free"]').tap();await page.locator('#enter').tap();await waitGame();await page.locator('#freeReplay68').tap();await wait(()=>window.replayStudio68.state().viewer?.t>0);await page.locator('#closeViewer68').tap();await page.locator('#gameExit').tap();await waitMenu();
  await page.reload();await page.locator('#soundStart').tap();await waitMenu();assert.deepEqual((await slots()).map(x=>x.id),after);
  assert.deepEqual(errors,[]);console.log('PASS actual timed round, 067 migration, replay viewing/seek/cameras, three slots, keep and replace, profile, free replay, persistence. Replacement scores synthetic.');
 }else if(mode==='tutorial'){
  await page.goto(root+'tutorial-lab/001.html');await wait(()=>!document.querySelector('#demo').disabled);
  await page.locator('#demo').tap();await wait(()=>document.querySelector('#status').textContent.includes('First jump completed'));
  await page.locator('#next').tap();assert.match(await page.locator('#caption').textContent(),/Somersaults/);
  await page.locator('#practice').tap();await wait(()=>document.querySelector('#status').textContent.includes('Your turn'));
  assert.deepEqual(errors,[]);console.log('PASS tutorial first live hop, text steps, manual practice. Audio output not verified.');
 }else{
  const path={arena:'arena-play-069-replay.html',city:'environment-lab/shibuya-play-069-replay.html',island:'environment-lab/island-play-069-replay.html'}[mode];assert.ok(path);
  await page.goto(root+path);await wait(()=>window.teeterBooted&&window.arena49?.ready?.());
  const cfg={mode:'free',quality:25,gameplayCamera:'dynamic',environment:mode==='arena'?{lighting:2}:{weather:'storm',time:mode==='island'?'dusk':'night'},artists:[{body:50,height:60,face:0,style:0,level:0,id:0},{body:50,height:45,face:0,style:0,level:0,id:0}],sfx:false,replay:true};
  assert.equal(await page.evaluate(c=>window.integratedGame.start(c),cfg),true);
  await wait(()=>window.arena49.state().playing&&!window.arena49.state().intro);await jump(page.mainFrame());
  const result=await page.evaluate(cfg=>{const clip=window.replay68.take(true);if(!clip)return {ok:false};window.testClip68=clip;window.integratedGame.stop();window.integratedGame.start({...cfg,environment:cfg.environment.lighting!==undefined?{lighting:0}:{weather:'clear',time:'day'},replayPlayback:true});return {ok:window.replay68.open(clip),count:clip.count,duration:clip.duration};},cfg);
  assert.ok(result.ok,JSON.stringify(result));assert.ok(result.count>=3);assert.equal(await page.evaluate(()=>window.testClip68.atmos.length===window.testClip68.count*12),true);
  for(const end of [false,true]){
   await page.evaluate(end=>{window.replay68.seek(end?window.testClip68.duration:0);},end);
   await wait(end=>{const c=window.testClip68,s=window.replay68.sample();if(!s)return false;const k=(end?c.count-1:0)*c.stride;const w=window.replay68.atmosphere(),offset=(end?c.count-1:0)*12;return Math.abs(s.angle-c.data[k+1])<1e-4&&s.nodes.every((n,i)=>Math.abs(n-c.data[k+11+i])<1e-4)&&['cloud','storm','night','lighting','clock','quality','mid','gust','twilight','weatherProgress'].every((name,i)=>Math.abs(w[name]-c.atmos[offset+i])<1e-4);},end);
  }
  for(const cam of ['orbit','dynamic','fixed','free']){assert.equal(await page.evaluate(c=>window.replay68.camera(c),cam),true);await wait(c=>window.replay68.state().mode===c,cam);}
  assert.deepEqual(errors,[]);console.log('PASS real touch, atmosphere and pose capture/seek exact endpoints '+mode,JSON.stringify(result));
 }
}finally{await browser.close();}
