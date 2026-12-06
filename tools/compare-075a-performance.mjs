import fs from 'node:fs';
import {chromium,webkit} from 'playwright';
const engine=process.argv[2]==='webkit'?webkit:chromium;
const browser=await engine.launch({headless:true,args:engine===chromium?['--use-angle=swiftshader','--enable-unsafe-swiftshader']:[]});
const versions=['arena-072b-locations.html','arena-073-discovery.html','arena-074-stability.html','arena-074b-performance.html','arena-075a-experience.html'];
const reports=[];
const fourTierVersions=new Set(['arena-072b-locations.html','arena-074b-performance.html','arena-075a-experience.html']);
fs.mkdirSync('evidence',{recursive:true});
async function tierEvidence(p,row,q){
 const scene=await p.evaluate(()=>{
  const w=document.querySelector('#stage iframe')?.contentWindow,g=w?.integratedGame;
  if(!g)throw Error('Missing gameplay scene');
  const st=g.state(),a=g.artist009?.(),canvas=w.document.querySelector('body > canvas');
  return {quality:st.quality,artists:a?.artists?.map(x=>({id:x.id,side:x.side,height:x.height}))??null,drawCalls:a?.drawCalls??null,triangles:a?.triangles??null,canvas:canvas?[canvas.width,canvas.height]:null,resolution:g.resolution?.()??null,climate:st.climate??null,performance:st.performance??null};
 });
 if(scene.quality!==q)throw Error('Expected applied quality '+q+', got '+scene.quality);
 const shot='075a-tier-'+row.version.replace('.html','')+'-'+row.pass+'-'+row.engine+'-'+q+'.png';
 await p.screenshot({path:'evidence/'+shot});
 return {scene,screenshot:shot};
}
async function setTier(p,q){
 await p.locator('#settingsOpen').click();
 await p.evaluate(q=>{const el=document.querySelector('#quality');el.value=String(q);el.dispatchEvent(new Event('input',{bubbles:true}));},q);
 await p.locator('#done').click();await wait(p,()=>!window.menuLab.state().settingsOpen);
}
async function leaveTier(p,version){
 if(version==='arena-075a-experience.html')await p.locator('#gameActions075').click();
 await p.locator('#gameExit').click();await wait(p,()=>window.menuLab.state().launchPhase==='menu'&&!window.menuLab.state().busy);
}
const wait=(p,fn)=>p.waitForFunction(fn,null,{timeout:120000});
async function sample(p,ms=2000){return p.evaluate(ms=>new Promise(resolve=>{const deltas=[];let last=performance.now(),start=last;function loop(t){deltas.push(t-last);last=t;if(t-start<ms)requestAnimationFrame(loop);else{const sorted=deltas.slice().sort((a,b)=>a-b);resolve({frames:deltas.length,fps:1000*deltas.length/(t-start),medianMs:sorted[Math.floor(sorted.length*.5)],p95Ms:sorted[Math.floor(sorted.length*.95)],maxMs:sorted.at(-1),over50:deltas.filter(x=>x>50).length,audio:window.teeterMenuAudio.state()});}}requestAnimationFrame(loop)}),ms)}
try{
 for(const version of (engine===webkit?[...versions].reverse():versions)){
 const context=await browser.newContext({viewport:{width:874,height:402},deviceScaleFactor:1,hasTouch:true,reducedMotion:'reduce'});
 await context.route('https://cdn.jsdelivr.net/npm/three@0.180.0/**',async r=>{const rel=new URL(r.request().url()).pathname.split('/three@0.180.0/')[1];if(!rel||rel.includes('..')||!fs.existsSync('node_modules/three/'+rel))return r.abort();await r.fulfill({status:200,body:fs.readFileSync('node_modules/three/'+rel),contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}})});
 try{for(const pass of ['cold','warm']){
 const p=await context.newPage();const row={version,pass,engine:process.argv[2],errors:[]};reports.push(row);p.on('pageerror',e=>row.errors.push(String(e)));
 try{
 const start=Date.now();await p.goto('http://127.0.0.1:8765/'+version);if(version==='arena-075a-experience.html')await p.locator('#betaAccess075').click();const orientation=p.locator('button[data-orientation001=landscape]');if(await orientation.count())await orientation.click();if(version!=='arena-075a-experience.html')await p.locator('#soundStart').click();await wait(p,()=>window.menuLab?.state().intro==='done'&&window.menuLab.state().ready&&!window.menuLab.state().busy);row.bootMs=Date.now()-start;if(version==='arena-075a-experience.html')row.startup=await p.evaluate(()=>window.experience075.report());
 row.menu=await sample(p);let t=Date.now();await p.locator('#settingsOpen').click();row.settingsOpenMs=Date.now()-t;row.settings=await sample(p);
 row.qualityInput=await p.evaluate(()=>{const q=document.querySelector('#quality'),t=performance.now();for(let i=0;i<30;i++){q.value=String(25+i);q.dispatchEvent(new Event('input',{bubbles:true}));}q.value='25';q.dispatchEvent(new Event('input',{bubbles:true}));return performance.now()-t;});
 await p.locator('#closeSettings').click();await wait(p,()=>!window.menuLab.state().settingsOpen);await p.locator('[data-mode=free]').click();t=Date.now();await p.locator('#enter').click();await wait(p,()=>window.menuLab.state().launchPhase==='playing');row.enterMs=Date.now()-t;
 await wait(p,()=>{const g=document.querySelector('#stage iframe')?.contentWindow?.integratedGame?.hudState?.();return g?.playing&&!g.intro;});row.enterToPostCountdown25Ms=Date.now()-t;
 await p.waitForTimeout(1500);row.game25=await sample(p);if(version==='arena-075a-experience.html')row.launch25=await p.evaluate(()=>window.experience075.report().launches.at(-1));
 if(fourTierVersions.has(version)){row.tiers={25:{frameTiming:row.game25,enterToPostCountdownMs:row.enterToPostCountdown25Ms,...await tierEvidence(p,row,25)}};}
 if(version!=='arena-075a-experience.html'){
  row.qualityChange=await p.evaluate(()=>{const q=document.querySelector('#qualityLiveRange071'),t=performance.now();q.value='75';q.dispatchEvent(new Event('change',{bubbles:true}));return performance.now()-t;});
  row.game75Live=await sample(p);
 }else{
  row.qualityChange=null;row.liveQualityRemoved=await p.locator('#qualityLiveRange071').count()===0;
  if(!row.liveQualityRemoved)throw Error('Live graphics control must not exist in 075');
 }
 if(version==='arena-075a-experience.html')await p.locator('#gameActions075').click();await p.locator('#gameExit').click();await wait(p,()=>window.menuLab.state().launchPhase==='menu'&&!window.menuLab.state().busy);
 t=Date.now();await p.locator('#settingsOpen').click();await p.evaluate(()=>{const q=document.querySelector('#quality');q.value='75';q.dispatchEvent(new Event('input',{bubbles:true}));});await p.locator('#done').click();await wait(p,()=>!window.menuLab.state().settingsOpen);row.qualitySettingsMs=Date.now()-t;
 t=Date.now();await p.locator('#enter').click();await wait(p,()=>window.menuLab.state().launchPhase==='playing'&&window.menuLab.state().session?.game?.quality===75);row.enter75Ms=Date.now()-t;
 await wait(p,()=>{const g=document.querySelector('#stage iframe')?.contentWindow?.integratedGame?.hudState?.();return g?.playing&&!g.intro;});row.enterToPostCountdown75Ms=Date.now()-t;
 await p.waitForTimeout(1500);row.game75=await sample(p);if(version==='arena-075a-experience.html')row.launch75=await p.evaluate(()=>window.experience075.report().launches.at(-1));
 if(fourTierVersions.has(version))row.tiers[75]={frameTiming:row.game75,enterToPostCountdownMs:row.enterToPostCountdown75Ms,...await tierEvidence(p,row,75)};
 await leaveTier(p,version);
 if(fourTierVersions.has(version)){
  for(const q of [50,100]){
   const settingBegin=Date.now();await setTier(p,q);const settingsMs=Date.now()-settingBegin;
   const enterBegin=Date.now();await p.locator('#enter').click();
   await p.waitForFunction(q=>{const s=window.menuLab.state(),g=document.querySelector('#stage iframe')?.contentWindow?.integratedGame?.hudState?.();return s.launchPhase==='playing'&&s.session?.game?.quality===q&&g?.playing&&!g.intro;},q,{timeout:120000});
   const enterToPostCountdownMs=Date.now()-enterBegin;
   await p.waitForTimeout(1500);const frameTiming=await sample(p);
   row.tiers[q]={settingsMs,enterToPostCountdownMs,frameTiming,...await tierEvidence(p,row,q)};
   await leaveTier(p,version);
  }
  if(Object.keys(row.tiers).length!==4)throw Error('Incomplete four-tier comparison');
 }
 await p.locator('#settingsOpen').click();await p.evaluate(()=>{const q=document.querySelector('#quality');q.value='25';q.dispatchEvent(new Event('input',{bubbles:true}));});await p.locator('#done').click();await wait(p,()=>!window.menuLab.state().settingsOpen);
 t=Date.now();await p.evaluate(()=>window.menuLab.select(1,1));await wait(p,()=>window.menuLab.state().index===1&&!window.menuLab.state().busy);row.switchMs=Date.now()-t;row.switchMenu=await sample(p);
 if(version==='arena-074-stability.html'||version==='arena-074b-performance.html'||version==='arena-075a-experience.html'){
   t=Date.now();await p.locator('#how68').click();const academy=p.frameLocator('#academyFrame073');await academy.locator('#watch').waitFor({state:'visible',timeout:120000});await p.waitForFunction(()=>{const d=document.querySelector('#academyFrame073').contentDocument;return d?.querySelector('#watch')&&!d.querySelector('#watch').disabled},null,{timeout:120000});row.academyLoadMs=Date.now()-t;
   const findHall=()=>p.frames().find(f=>f.url().includes('tutorial-hall-play-074.html'));
   const sceneInfo=async()=>{const hall=findHall();if(!hall)return null;return hall.evaluate(()=>{const x=window.integratedGame.artist009();return {drawCalls:x.drawCalls,triangles:x.triangles,canvas:[document.querySelector('canvas').width,document.querySelector('canvas').height],performance:window.integratedGame.state().performance}});};
   const isHybrid=version==='arena-075a-experience.html';
   row.academyImplementation=isHybrid?'009C prerecorded coach':'074 live coach';
   if(isHybrid){
    if(findHall())throw Error('Hybrid idle unexpectedly loaded hall');
    row.academyIdle=await sample(p);row.academyIdleScene=await sceneInfo();
    await academy.locator('#watch').click();
    const child=p.frames().find(f=>f.url().includes('tutorial-lab/075a-009c.html'));if(!child)throw Error('Hybrid Academy frame missing');
    await child.waitForFunction(()=>{const v=document.querySelector('#coachFilm009');return !v.hidden&&!v.paused&&v.currentTime>0},null,{timeout:120000});
    row.academyCoach=await sample(p,4000);row.academyCoachScene=await sceneInfo();
    if(findHall())throw Error('Hybrid coach unexpectedly loaded hall');
    row.academyCoachVideo=await child.evaluate(()=>{const v=document.querySelector('#coachFilm009');return {width:v.videoWidth,height:v.videoHeight,currentTime:v.currentTime,quality:v.getVideoPlaybackQuality?.().totalVideoFrames??null,dropped:v.getVideoPlaybackQuality?.().droppedVideoFrames??null}});
    await academy.locator('#stop').click();await academy.locator('#try').click();
    await p.waitForFunction(()=>{const d=document.querySelector('#academyFrame073').contentDocument;const g=d?.querySelector('#game')?.contentWindow?.integratedGame?.hudState?.();return g?.playing&&!g.intro},null,{timeout:120000});
   }else{
    const hall=findHall();if(!hall)throw Error('Academy hall frame missing');
    row.academyIdle=await sample(p);row.academyIdleScene=await sceneInfo();
    await academy.locator('#watch').click();await hall.waitForFunction(()=>window.integratedGame.hudState().playing&&!window.integratedGame.hudState().intro,null,{timeout:120000});
    row.academyCoach=await sample(p,4000);row.academyCoachScene=await sceneInfo();
    await academy.locator('#stop').click();await academy.locator('#try').click();await hall.waitForFunction(()=>window.integratedGame.hudState().playing&&!window.integratedGame.hudState().intro,null,{timeout:120000});
   }
   if(!findHall())throw Error('Academy practice hall missing');
   row.academyPractice=await sample(p,4000);row.academyPracticeScene=await sceneInfo();
   await p.locator('#academyExit073').click();row.postAcademy=await sample(p);
 }
 }catch(e){row.error=String(e)}finally{await p.close();fs.mkdirSync('evidence',{recursive:true});fs.writeFileSync('evidence/075a-performance-'+process.argv[2]+'.json',JSON.stringify(reports,null,2));console.log(JSON.stringify(row));}
 }}finally{await context.close()}
 }
}finally{await browser.close()}
if(reports.some(r=>r.error||r.errors.length))process.exitCode=1;
