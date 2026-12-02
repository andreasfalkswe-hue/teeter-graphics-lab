import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from 'playwright';
const out='test-output/ultra-008';
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const results=[];
const frameMarker='function frame(now){requestAnimationFrame(frame);';
const frameReplacement=`function frame(now){if(window.__refManual&&!window.__refStep)return;if(!window.__refManual)requestAnimationFrame(frame);
if(playing&&introStart<0){if(game.phase==='wait'||game.phase==='settling')game.startPress=true;if(game.phase==='press'){game.pressAt=now;game.launchAt=game.energy<.76?now:0;}}
if(window.__refMeasure&&!window.__refManual&&playing&&introStart<0){const m=window.__refMeasure;if(m.last)m.times.push(now-m.last);m.last=now;}`;
const renderMarker='r.render(scene,camera);';
const renderReplacement=`if(!window.__refManual||window.__refDraw){const t0=performance.now();r.render(scene,camera);if(window.__refMeasure&&!window.__refManual&&playing&&introStart<0){window.__refMeasure.calls.push(r.info.render.calls);window.__refMeasure.triangles.push(r.info.render.triangles);}if(window.__refManual&&window.__refDraw){window.__refImage=r.domElement.toDataURL('image/png');}}`;
const captureHook=`
window.__refCapture={
 begin(){window.__refManual=true;let clock=100000;previous=clock;introStart=clock;presentationStart=clock;Object.defineProperty(performance,'now',{configurable:true,value:()=>clock});this.next=()=>{clock+=1000/30;return clock};},
 step(draw){const now=this.next();window.__refDraw=draw;window.__refStep=true;try{frame(now)}finally{window.__refStep=false;}return {state:window.integratedGame.state(),artists:[a,b].map(o=>o.position.toArray()),camera:camera.position.toArray(),quaternion:camera.quaternion.toArray(),canvas:[r.domElement.width,r.domElement.height],pixel:r.getPixelRatio(),image:draw?window.__refImage:null};}
};
`;
try{
for(const env of ['arena','city','island'])for(const variant of ['full','mobile']){
 const name=env+'-'+variant,context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});
 const page=await context.newPage(),errors=[],failed=[],consoleErrors=[];
 page.on('pageerror',e=>errors.push(String(e)));page.on('requestfailed',q=>failed.push(q.url()+': '+q.failure()?.errorText));page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text());});
 await page.addInitScript(()=>{let seed=20261202;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};});
 await page.route(/\/[^/]*-play-065-audio\.html(?:\?.*)?$/,async route=>{
  const response=await route.fetch();let src=await response.text();
  for(const [a,b] of [[frameMarker,frameReplacement],[renderMarker,renderReplacement],['</script></html>',captureHook+'</script></html>']]){assert.equal(src.split(a).length,2,a);src=src.replace(a,()=>b);}
  await route.fulfill({response,body:src});
 });
 try{
  const started=Date.now();await page.goto('http://127.0.0.1:8765/ultra-lab/008-play.html?env='+env+'&v='+variant,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>!document.querySelector('#start').disabled||document.querySelector('#status').textContent.startsWith('Fel:'),{}, {timeout:120000});
  assert.equal(await page.locator('#start').isEnabled(),true,await page.locator('#status').textContent());const readyMs=Date.now()-started;
  const frame=page.frames().find(f=>f.parentFrame()===page.mainFrame());assert.ok(frame);
  await page.locator('#start').tap({timeout:30000});
  await frame.waitForFunction(()=>{const s=window.integratedGame.hudState();return s.playing&&!s.intro;},{},{timeout:90000});
  await frame.evaluate(()=>{window.__refMeasure={last:0,times:[],calls:[],triangles:[]};});
  await page.waitForTimeout(12000);
  const realtime=await frame.evaluate(()=>{const m=window.__refMeasure;window.__refMeasure=null;const a=[...m.times].sort((a,b)=>a-b),sum=a.reduce((s,x)=>s+x,0),p=q=>a[Math.max(0,Math.ceil(q*a.length)-1)]??null,mean=a=>a.reduce((s,x)=>s+x,0)/Math.max(1,a.length);const gl=document.querySelector('canvas').getContext('webgl2'),ext=gl?.getExtension('WEBGL_debug_renderer_info');return {samples:a.length,fps:sum?a.length*1000/sum:null,p50:p(.5),p95:p(.95),p99:p(.99),over25:a.filter(x=>x>25).length,over50:a.filter(x=>x>50).length,drawCalls:mean(m.calls),triangles:mean(m.triangles),gpu:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):null,state:window.integratedGame.state(),canvas:[gl.drawingBufferWidth,gl.drawingBufferHeight]};});
  assert.ok(realtime.samples>0);assert.equal(realtime.state.quality,100);assert.equal(realtime.state.gameplayCamera,'orbit');
  await page.locator('#exit').tap();await page.locator('#start').tap(); 
  // Deterministic simulation time, with rendering disabled during pre-roll as in Sound Lab.
  await frame.evaluate(()=>window.__refCapture.begin());
  const snap=await frame.evaluate(()=>{let r;for(let i=0;i<165;i++)r=window.__refCapture.step(false);return window.__refCapture.step(true);});
  assert.ok(snap.image?.startsWith('data:image/png;base64,'));assert.ok(!snap.state.intro&&snap.state.phase!=='failure');
  assert.ok(Math.abs(snap.pixel-(variant==='full'?2:1.35))<.01);
  const png=Buffer.from(snap.image.split(',')[1],'base64');delete snap.image;await fs.writeFile(out+'/'+name+'.png',png);
  const result={name,readyMs,realtime,snap,errors,failed,consoleErrors};results.push(result);console.log('REFERENCE_RESULT',JSON.stringify(result));
 }catch(e){results.push({name,error:String(e),errors,failed,consoleErrors});console.log('REFERENCE_ERROR',name,String(e));}
 finally{await context.close();await fs.writeFile(out+'/results.json',JSON.stringify({browser:browser.version(),note:'SwiftShader software WebGL; not iPhone. 12 seconds wall clock each, sequential contexts. Captures use fixed simulation clock, matched only if reported camera and artist positions agree.',results},null,2));}
}
}finally{await browser.close();}
const pairs=['arena','city','island'].map(env=>{const a=results.find(r=>r.name===env+'-full'),b=results.find(r=>r.name===env+'-mobile');const diff=(a,b)=>Math.max(...a.map((v,i)=>Math.abs(v-b[i])));const match=a?.snap&&b?.snap&&diff(a.snap.camera,b.snap.camera)<.01&&diff(a.snap.quaternion,b.snap.quaternion)<.01&&diff(a.snap.artists.flat(),b.snap.artists.flat())<.01;return {env,match:!!match,a,b};});
await fs.writeFile(out+'/compare.html','<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TEETER 008 A/B</title><style>body{background:#101319;color:white;font:16px system-ui;max-width:500px;margin:auto;padding:12px}img{width:100%;display:block}h2{margin-top:30px}</style><h1>Ultra 008</h1>'+pairs.map(({env,match,a,b})=>'<h2>'+env+'</h2><p>'+(match?'Camera and artist position matched':'NOT matched or incomplete')+'</p>'+[a,b].filter(x=>x?.snap).map(x=>'<h3>'+x.name+' · '+x.snap.canvas.join('×')+'</h3><img src="'+x.name+'.png">').join('')).join(''));
assert.equal(results.length,6);assert.ok(results.every(x=>!x.error&&x.errors.length===0&&x.realtime.samples>0),'Incomplete run');
