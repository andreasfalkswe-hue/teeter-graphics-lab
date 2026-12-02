import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { chromium } from 'playwright';
const out='test-output/ultra-009';
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const results=[];
// Test-only source instrumentation, applied identically to all variants.
// Like Motion Lab height mode: phase-based press/launch timestamps, not a touch test.
const hook=`const bench=window.__ultraBench??=( {d:[],jumps:[],last:0,count:-1,done:false,render:[],started:performance.now()} );
if(!bench.done){
 if(bench.last)bench.d.push(now-bench.last);bench.last=now;
 if(game.count!==bench.count){bench.count=game.count;bench.jumps.push({count:game.count,phase:game.phase,energy:game.energy,j:game.j,rot:game.rot,tw:game.tw});}
 if(game.count>=6||game.phase==='failure'||performance.now()-bench.started>180000){bench.done=true;bench.finalPhase=game.phase;}
 else {if(game.phase==='wait'||game.phase==='settling')game.startPress=true;
 if((game.phase==='air'&&game.t/game.duration>.85)||game.phase==='press'){game.pressAt=performance.now();game.launchAt=game.pressAt;}}
}
let v=playFrame(dt);`;
const renderHook=`r.render(scene,camera);if(window.__ultraBench&&!window.__ultraBench.done){window.__ultraBench.render.push({calls:r.info.render.calls,triangles:r.info.render.triangles,programs:r.info.programs?.length??0,lights:[...rigTests,...followRigs].filter(x=>x.l.visible).length});}`;
const startupHook=`function frame(now){if(playing&&introStart>=0){const s=window.__startup009??={last:0,d:[]};if(s.last)s.d.push(now-s.last);s.last=now;}`;
try{
 for(const [name,path] of [['005','005-play.html'],['008A','008-play.html?env=arena&v=full'],['008B','008-play.html?env=arena&v=mobile'],['009B','009-play.html?v=b']]){
  const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});
  const page=await context.newPage(),errors=[],failed=[],consoleErrors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('requestfailed',q=>failed.push({url:q.url(),error:q.failure()?.errorText}));
  page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text());});
  await page.route('**/arena-play-065-audio.html',async route=>{
   const res=await route.fetch();let src=await res.text();
   for(const [a,b] of [['function frame(now){',startupHook],['let v=playFrame(dt);',hook],['r.render(scene,camera);',renderHook]]){
    assert.equal(src.split(a).length,2,'Unique benchmark hook: '+a);src=src.replace(a,()=>b);
   }
   await route.fulfill({response:res,body:src});
  });
  const began=Date.now();
  try{
   await page.goto('http://127.0.0.1:8765/ultra-lab/'+path,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>!document.querySelector('#start').disabled||document.querySelector('#status').textContent.startsWith('Fel:'),{}, {timeout:90000});
   assert.equal(await page.locator('#start').isEnabled(),true,await page.locator('#status').textContent());
   const readyMs=Date.now()-began,t=Date.now();await page.locator('#start').tap({timeout:30000});
   await page.waitForFunction(()=>{const g=document.querySelector('#stage').contentWindow.integratedGame.hudState();return g.playing&&!g.intro;},{},{timeout:90000});
   const startMs=Date.now()-t;
   const frame=page.frames().find(f=>f.parentFrame()===page.mainFrame());
   assert.ok(frame);
   await frame.waitForFunction(()=>window.__ultraBench?.done,{}, {timeout:200000});
   const report=await frame.evaluate(()=>{
    const b=window.__ultraBench,s=window.integratedGame.state(),canvas=document.querySelector('canvas'),gl=canvas?.getContext('webgl2'),ext=gl?.getExtension('WEBGL_debug_renderer_info');
    const gpu=ext?{vendor:gl.getParameter(ext.UNMASKED_VENDOR_WEBGL),renderer:gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)}:null;
    const d=b.d,sorted=[...d].sort((a,b)=>a-b),p=x=>sorted[Math.max(0,Math.ceil(sorted.length*x)-1)]??null,sum=d.reduce((a,b)=>a+b,0),avg=k=>b.render.reduce((a,x)=>a+x[k],0)/Math.max(1,b.render.length);
    return {gpu,userAgent:navigator.userAgent,viewport:[innerWidth,innerHeight],canvas:[canvas.width,canvas.height],quality:s.quality,graphics:s.graphics,samples:d.length,durationMs:sum,fps:d.length*1000/sum,p50:p(.5),p95:p(.95),p99:p(.99),max:sorted.at(-1),over25:d.filter(x=>x>25).length,over50:d.filter(x=>x>50).length,meanDrawCalls:avg('calls'),meanTriangles:avg('triangles'),visibleLightCounts:[...new Set(b.render.map(x=>x.lights))],programCounts:[...new Set(b.render.map(x=>x.programs))],startup:(()=>{const a=[...(window.__startup009?.d??[])].sort((a,b)=>a-b);return {samples:a.length,p95:a[Math.max(0,Math.ceil(a.length*.95)-1)]??null,max:a.at(-1)??null,over50:a.filter(x=>x>50).length}})(),jumps:b.jumps,finalPhase:b.finalPhase,state:s,patch:window.ultra005??window.ultra006??window.ultra007??null};
   });
   await page.screenshot({path:out+'/'+name+'-diagnostic.png'});
   const result={name,readyMs,startMs,...report,errors,failed,consoleErrors};
   results.push(result);console.log('ULTRA_RESULT',JSON.stringify(result));
  }catch(e){results.push({name,error:String(e),errors,failed,consoleErrors});console.log('ULTRA_ERROR',name,String(e));}
  finally{await context.close();await fs.writeFile(out+'/results.json',JSON.stringify({browser:browser.version(),note:'Chromium SwiftShader software renderer, one context at a time; six phase-driven straight jumps, injected test timestamps like Motion Lab height mode. Screenshots are diagnostic, not matched. Frame time includes scheduling stalls; not physical iPhone.',results},null,2));}
 }
}finally{await browser.close();}
assert.equal(results.length,4);assert.ok(results.every(x=>!x.error&&x.errors.length===0&&x.jumps?.at(-1)?.count===6&&x.finalPhase!=='failure'&&x.samples>0),'One or more variants failed');
