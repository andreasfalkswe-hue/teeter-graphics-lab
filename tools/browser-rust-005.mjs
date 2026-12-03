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
 await f.waitForFunction(()=>{const c=window.integratedGame.cog();return c&&c.gate>.999;},null,{timeout});const cog=await f.evaluate(()=>window.integratedGame.cog());assert.ok(cog.rawCm>0&&cog.residualCm<.1&&cog.offset.every(Number.isFinite),'CoG midflight compensation');console.log('CoG',JSON.stringify(cog));const rs=await f.evaluate(()=>window.integratedGame.rustStats());assert.equal(rs.backend,'rust-wasm-005');for(const k of ['flight','twist','flex','arc','aim','mass','hair','simInit','simTick','simAction','simCommand','launch','contact'])assert.ok(rs[k]>0,k+' not executed in WASM');console.log('Rust calls',rs);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await f.waitForFunction(()=>window.arena49.state().count>=1,{}, {timeout});const land=await f.evaluate(()=>window.integratedGame.rustStats());assert.ok(land.landing>0,'Landing must execute in WASM');console.log('Landing Rust calls',land);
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
  await page.addInitScript(()=>{if(window!==top||localStorage.getItem('test68.seed'))return;localStorage.setItem('test68.seed','1');localStorage.setItem('teeter.careerTest070.profile',JSON.stringify({playerName:'tester'}));localStorage.setItem('teeter.careerTest070.players',JSON.stringify({tester:{xp:3500,completed:8,pb:{arena:2},top:{}}}));});
  await page.goto(root+'arena-071d-rust005.html');await page.locator('#soundStart').waitFor({state:'visible'});assert.equal(await page.locator('#build67').innerText(),'005 – Rust Hybrid');assert.ok(await page.locator('#build67').isVisible());assert.ok(await page.locator('#build67').evaluate(el=>parseFloat(getComputedStyle(el).fontSize)>=16));await page.locator('#soundStart').tap();await waitMenu();assert.equal(await page.locator('#lab').innerText(),'005 – Rust Hybrid');assert.ok(await page.locator('#lab').isVisible(),'Version label must be visible in menu');const label=await page.locator('#lab').evaluate(el=>({opacity:getComputedStyle(el).opacity,visibility:getComputedStyle(el).visibility}));assert.notEqual(label.opacity,'0');assert.equal(label.visibility,'visible');
  assert.equal(await page.evaluate(()=>window.menuLab.state().career066.record.xp),3500);
  await page.locator('#how68').tap();assert.equal(await page.locator('#howDialog68').isVisible(),true);await page.locator('#howClose68').tap();
  await page.locator('#enter').tap();await waitGame();await page.locator('#qualityLiveToggle071').tap();await page.locator('#qualityLiveRange071').evaluate(e=>{e.value='50';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));});await wait(()=>document.querySelector('#stage iframe').contentWindow.integratedGame.state().quality===50);await page.locator('#qualityLiveRange071').evaluate(e=>{e.value='25';e.dispatchEvent(new Event('change',{bubbles:true}));});await page.locator('#qualityLiveToggle071').tap();await jump(page.frames().find(f=>f.parentFrame()===page.mainFrame()&&f.url().includes('arena-play-071d-rust005')));
  await page.locator('#result62').waitFor({state:'visible',timeout:150000});
  await wait(()=>window.replayStudio68.state().pending);
  if(!await page.evaluate(()=>window.replayStudio68.state().pending.saved))await page.locator('#save68').tap();
  await wait(()=>window.replayStudio68.state().pending?.saved);
  let rows=await slots();assert.equal(rows.length,1);assert.ok(rows[0].duration>=55);const old=rows[0].id;
  await page.locator('#watch68').tap();await wait(()=>window.replayStudio68.state().viewer?.t>0);
  await page.locator('#play68').tap();await wait(()=>window.replayStudio68.state().viewer?.paused);
  for(const cam of ['orbit','dynamic']){await page.locator('#cam68').selectOption(cam);await wait(c=>window.replayStudio68.state().viewer?.mode===c,cam);}
  await page.locator('#seek68').evaluate(el=>{el.value='2';el.dispatchEvent(new Event('input',{bubbles:true}));});
  await wait(()=>Math.abs(window.replayStudio68.state().viewer?.t-2)<.05);
  await page.locator('#editor69').tap();await page.locator('#cam68').selectOption('free');await page.locator('#speed68').selectOption('.25');await page.locator('#purpose69').selectOption('full');assert.equal(await page.locator('#purpose69').inputValue(),'full');
  await wait(()=>window.replayStudio68.state().viewer?.mode==='free');await page.locator('#fold70').tap();assert.equal(await page.locator('#toolBody70').isVisible(),false);await page.locator('#fold70').tap();assert.equal(await page.locator('#toolBody70').isVisible(),true);for(const size of [{width:844,height:390},{width:390,height:844}]){await page.setViewportSize(size);const boxes=await page.evaluate(()=>['#tools70','#timeline70','#closeViewer68'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom};}));const overlaps=(a,b)=>a.x<b.right&&a.right>b.x&&a.y<b.bottom&&a.bottom>b.y;assert.equal(overlaps(boxes[0],boxes[1]),false,'Toolbar intersects timeline');assert.equal(overlaps(boxes[0],boxes[2]),false,'Toolbar intersects close');}await page.locator('#cam68').selectOption('fixed');await wait(()=>window.replayStudio68.state().viewer?.mode==='fixed');await page.locator('#closeViewer68').tap();await page.locator('#viewer68').waitFor({state:'hidden',timeout:30000});
  // A new score must never overwrite a replay without explicit permission.
  await page.locator('#resultRetry').tap();await waitGame();await shorten(3);
  await wait(()=>window.replayStudio68.state().pending);
  if(!await page.locator('#replace68').isVisible())await page.locator('#save68').tap();
  await page.locator('#replace68').waitFor({state:'visible',timeout});
  const prior=(await slots()).map(x=>x.id);assert.deepEqual(prior,[old]);
  await page.locator('#keep68').tap();assert.deepEqual((await slots()).map(x=>x.id),prior);
  const score=await page.evaluate(()=>window.menuLab.state().career066.record.pb.arena);
  await page.locator('#save68').tap();await page.locator('#replace68').waitFor({state:'visible',timeout});
  await page.locator('#replaceList68 button').first().tap();await wait(()=>window.replayStudio68.state().pending?.saved);
  let after=(await slots()).map(x=>x.id);assert.equal(after.length,1);assert.notEqual(after[0],prior[0]);
  assert.equal(await page.evaluate(()=>window.menuLab.state().career066.record.pb.arena),score);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('teeter.careerTest070.players')).tester.xp),3500);
  await page.locator('#resultMenu').tap();await waitMenu();await page.locator('#settingsOpen').tap();
  await wait(()=>document.querySelectorAll('#profileReplays67 .replayBtn68').length===1);
  assert.equal(await page.locator('#replayOpen').count(),0);assert.ok(await page.locator('#profileRuns67 .run67').count()<=3);
  assert.equal(await page.locator('#myReplaysOpen').count(),0);assert.equal(await page.locator('#profile70').getAttribute('open'),null);await page.locator('#profile70 > summary').tap();await page.locator('#profile70 details').last().locator('summary').tap();const recordBefore=await page.evaluate(()=>window.menuLab.state().career066.record);page.once('dialog',d=>d.dismiss());await page.locator('#profileReplays67 .delete70').first().tap();assert.deepEqual((await slots()).map(x=>x.id),after);page.once('dialog',d=>d.accept());await page.locator('#profileReplays67 .delete70').first().tap();await wait(()=>document.querySelectorAll('#profileReplays67 .replayBtn68').length===0);after=after.slice(1);assert.deepEqual((await slots()).map(x=>x.id),after);assert.equal(await page.evaluate(async()=>{const db=await new Promise((ok,no)=>{const req=indexedDB.open('teeter-replay-068',1);req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error);});const tx=db.transaction(['meta','clips'],'readonly');const a=tx.objectStore('meta').getAllKeys(),b=tx.objectStore('clips').getAllKeys();return await new Promise((ok,no)=>{tx.oncomplete=()=>{db.close();ok(a.result.length===0&&b.result.length===0);};tx.onerror=()=>no(tx.error);});}),true,'Both stores must be empty after deletion');assert.deepEqual(await page.evaluate(()=>window.menuLab.state().career066.record),recordBefore);await page.locator('#done').tap();await page.locator('#settings').waitFor({state:'hidden',timeout});await page.locator('#settingsOpen').tap();assert.equal(await page.locator('#profile70').getAttribute('open'),null);assert.equal(await page.locator('#advancedToggle').getAttribute('aria-expanded'),'false');
  await page.locator('#done').tap();await page.locator('#settings').waitFor({state:'hidden',timeout});
  await page.locator('#mode button[data-mode="free"]').tap();await page.locator('#enter').tap();await waitGame();await page.locator('#freeReplay68').tap({trial:true});await page.locator('#freeReplay68').tap();await wait(()=>window.replayStudio68.state().viewer?.t>0);await page.locator('#closeViewer68').tap();await page.locator('#gameExit').tap();await waitMenu();
  await page.reload();await page.locator('#soundStart').tap();await waitMenu();assert.deepEqual((await slots()).map(x=>x.id),after);
  // Seed pre-071 archives directly to verify non-destructive migration and cross-environment isolation.
  await page.evaluate(async()=>{const db=await new Promise((ok,no)=>{const q=indexedDB.open('teeter-replay-068',1);q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error);});const tx=db.transaction(['meta','clips'],'readwrite');for(const [env,slot,id] of [['arena',0,'legacyA'],['arena',1,'legacyB'],['city',0,'legacyCity']]){const key=JSON.stringify(['tester',env,slot]);tx.objectStore('meta').put({key,id,env,slot,player:'tester',duration:1,score:1,at:1});tx.objectStore('clips').put({test:true},key);}await new Promise((ok,no)=>{tx.oncomplete=ok;tx.onerror=()=>no(tx.error);});db.close();});
  await page.reload();await page.locator('#soundStart').tap();await waitMenu();await page.locator('#settingsOpen').tap();await page.locator('#profile70 > summary').tap();await page.locator('#profile70 details').last().locator('summary').tap();await wait(()=>document.querySelectorAll('#profileReplays67 .replayBtn68').length===3);assert.deepEqual((await slots()).map(x=>x.id),['legacyA','legacyB']);assert.match(await page.locator('#profileReplays67').textContent(),/Previous replays retained/);page.once('dialog',d=>d.accept());await page.locator('#profileReplays67 .delete70').first().tap();await wait(()=>document.querySelectorAll('#profileReplays67 .replayBtn68').length===2);assert.deepEqual((await slots()).map(x=>x.id),['legacyB']);assert.deepEqual(await page.evaluate(async()=> (await window.replayStudio68.slots('tester','city')).map(x=>x.id)),['legacyCity']);
  assert.deepEqual(errors,[]);console.log('PASS gameplay-only (export deliberately excluded), actual timed round, 070 migration, replay viewing/seek/cameras, one slot, keep/replace/delete and cancel, collapsed profile, toolbar fold/geometry, free replay, persistence. Replacement scores synthetic.');
 }else if(mode==='tutorial'){
  await page.goto(root+'tutorial-lab/001.html');await wait(()=>!document.querySelector('#demo').disabled);
  await page.locator('#demo').tap();await wait(()=>document.querySelector('#status').textContent.includes('First jump completed'));
  await page.locator('#next').tap();assert.match(await page.locator('#caption').textContent(),/Somersaults/);
  await page.locator('#practice').tap();await wait(()=>document.querySelector('#status').textContent.includes('Your turn'));
  assert.deepEqual(errors,[]);console.log('PASS tutorial first live hop, text steps, manual practice. Audio output not verified.');
 }else{
  const path={arena:'arena-play-071d-rust005.html',city:'environment-lab/shibuya-play-071d-rust005.html',island:'environment-lab/island-play-071d-rust005.html'}[mode];assert.ok(path);
  await page.goto(root+path);await wait(()=>window.teeterBooted&&window.arena49?.ready?.());
  const cfg={mode:'free',quality:25,gameplayCamera:'dynamic',environment:mode==='arena'?{lighting:2}:{weather:'storm',time:mode==='island'?'dusk':'night'},artists:[{body:50,height:60,face:0,style:0,level:0,id:0},{body:50,height:45,face:0,style:0,level:0,id:0}],sfx:false,replay:true};
  assert.equal(await page.evaluate(c=>window.integratedGame.start(c),cfg),true);
  await wait(()=>window.arena49.state().playing&&!window.arena49.state().intro);
  await page.waitForTimeout(500);await page.evaluate(()=>{window.__padAxes071=[0,0,0,0];window.__padConnected071=true;Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>window.__padConnected071?[{index:0,connected:true,mapping:'standard',axes:window.__padAxes071}]:[]});});await page.waitForTimeout(500);assert.equal(await page.evaluate(()=>window.integratedGame.inputMethod()),'unknown','Idle connected pad must not count');
  const initial=await page.evaluate(()=>{window.__qualityCanvas071=document.querySelector('canvas');return window.integratedGame.resolution();});
  for(const q of [0,50,75,100,25]){const change=await page.evaluate(q=>{const g=window.integratedGame,b=window.arena49.state(),p=g.performance(),v=g.setQuality(q),a=window.arena49.state();return {v,b:[b.count,b.phase,b.t,b.energy],a:[a.count,a.phase,a.t,a.energy],sameCanvas:document.querySelector('canvas')===window.__qualityCanvas071,performanceSame:JSON.stringify(p)===JSON.stringify(g.performance())};},q);assert.equal(change.v,q);assert.deepEqual(change.b,change.a);assert.ok(change.sameCanvas);await wait(q=>window.integratedGame.state().quality===q,q);await page.waitForTimeout(500);const first=await page.evaluate(()=>window.integratedGame.resolution());await page.waitForTimeout(500);const second=await page.evaluate(()=>window.integratedGame.resolution());assert.equal(first.writes,second.writes,'Resolution changed at stable quality');assert.equal(second.contextLost,false);}
  const final=await page.evaluate(()=>window.integratedGame.resolution());assert.equal(final.pixels,initial.pixels,'25 percent pixel budget must be restored');await jump(page.mainFrame());assert.equal(await page.evaluate(()=>window.integratedGame.inputMethod()),'touch');await page.evaluate(()=>{window.__padAxes071=[.65,.8,0,0];});await wait(()=>window.integratedGame.inputMethod()==='mixed');await page.evaluate(()=>{window.__padConnected071=false;});await page.waitForTimeout(500);
  const result=await page.evaluate(cfg=>{const clip=window.replay68.take(true);if(!clip)return {ok:false};window.testClip68=clip;window.integratedGame.stop();window.integratedGame.start({...cfg,environment:cfg.environment.lighting!==undefined?{lighting:0}:{weather:'clear',time:'day'},replayPlayback:true});return {ok:window.replay68.open(clip),count:clip.count,duration:clip.duration};},cfg);
  assert.ok(result.ok,JSON.stringify(result));assert.ok(result.count>=3);assert.equal(await page.evaluate(()=>window.testClip68.atmos.length===window.testClip68.count*12),true);assert.equal(await page.evaluate(()=>window.testClip68.qualitySamples.length===window.testClip68.count),true);
  for(const end of [false,true]){
   await page.evaluate(end=>{window.replay68.seek(end?window.testClip68.duration:0);},end);
   await wait(end=>{const c=window.testClip68,s=window.replay68.sample();if(!s)return false;const k=(end?c.count-1:0)*c.stride;const w=window.replay68.atmosphere(),offset=(end?c.count-1:0)*12;return Math.abs(s.angle-c.data[k+1])<1e-4&&s.nodes.every((n,i)=>Math.abs(n-c.data[k+11+i])<1e-4)&&['cloud','storm','night','lighting','clock','quality','mid','gust','twilight','weatherProgress'].every((name,i)=>Math.abs(w[name]-c.atmos[offset+i])<1e-4);},end);
  }
  if(mode==='city'){const data=await page.evaluate(()=>{const c=window.testClip68;return {stride:c.cityMotionStride,count:c.count,length:c.cityMotion?.length,changed:c.cityMotion?.some((v,i)=>i>=c.cityMotionStride&&v!==c.cityMotion[i%c.cityMotionStride])};});assert.equal(data.length,data.count*data.stride);assert.ok(data.changed,'City state must change across recorded frames');for(const end of [true,false,true]){await page.evaluate(end=>window.replay68.seek(end?window.testClip68.duration:0),end);await wait(end=>{const c=window.testClip68,o=window.environmentLab.positions(),base=(end?c.count-1:0)*c.cityMotionStride;return o.people.every((v,i)=>Math.abs(v-c.cityMotion[base+i*2])<.001);},end).catch(async e=>{throw Error('City replay seek mismatch: '+e.message);});}}
  if(mode==='city'){
    const legacy=await page.evaluate(()=>{const c=structuredClone(window.testClip68);delete c.cityMotion;delete c.cityMotionStride;delete c.atmos;delete c.atmosStride;return window.replay68.open(c);});assert.ok(legacy);
    const seekRendered=async(t)=>{const rev=await page.evaluate(t=>{window.replay68.seek(t);return window.replay68.state().seekRevision;},t);await wait(rev=>window.replay68.state().renderedRevision===rev,rev);return page.evaluate(()=>window.environmentLab.positions());};const start=await seekRendered(0);
    const end=await seekRendered(await page.evaluate(()=>window.testClip68.duration));assert.ok(end.cars.some((v,i)=>Math.abs(v-start.cars[i])>.01),'Legacy traffic must move');
    const again=await seekRendered(0);assert.deepEqual(again,start,'Legacy seek must be deterministic');
  }
  for(const cam of ['orbit','dynamic','fixed','free']){assert.equal(await page.evaluate(c=>window.replay68.camera(c),cam),true);await wait(c=>window.replay68.state().mode===c,cam);}
  assert.deepEqual(errors,[]);console.log('PASS real touch, atmosphere and pose capture/seek exact endpoints '+mode,JSON.stringify(result));
 }
}finally{await browser.close();}
