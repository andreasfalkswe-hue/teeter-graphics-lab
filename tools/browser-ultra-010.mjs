import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from 'playwright';
const out='test-output/ultra-010';
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const results=[];
const save=()=>fs.writeFile(out+'/results.json',JSON.stringify({browser:browser.version(),note:'90 seconds wall-clock gameplay; phase-driven straight hops; full quality; sequential Chromium SwiftShader; no physical iPhone or touch gesture validation. B includes prewarm in startMs. Arena uses 009B lights in both variants; city native lights. Screenshots omitted; measurements saved before exit/restart. Castaway A/B already completed in run 46825382310.',results},null,2));
try{
 for(const env of ['arena','city']) for(const v of ['a','b']){
  const name=env+'-'+v,context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}),page=await context.newPage(),errors=[],failed=[],consoleErrors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('requestfailed',q=>failed.push({url:q.url(),error:q.failure()?.errorText}));
  page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text());});
  const started=Date.now();let row=null;
  try{
   await page.goto('http://127.0.0.1:8765/ultra-lab/010-play.html?env='+env+'&v='+v,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>!document.querySelector('#auto').disabled||document.querySelector('#status').textContent.startsWith('Fel:'),{}, {timeout:90000});
   assert.equal(await page.locator('#auto').isEnabled(),true,await page.locator('#status').textContent());
   const readyMs=Date.now()-started;
   await page.locator('#auto').tap({timeout:30000});
   await page.waitForFunction(()=>!!window.stabilityResult,{}, {timeout:240000});
   const result=await page.evaluate(()=>window.stabilityResult);
   row={name,readyMs,...result,restart:false,errors,failed,consoleErrors};results.push(row);
   await save();console.log('ENDURANCE_MEASURED',JSON.stringify(row));
   const frame=page.frames().find(f=>f.parentFrame()===page.mainFrame());
   const detail=await frame.evaluate(()=>{const canvas=document.querySelector('canvas'),gl=canvas?.getContext('webgl2'),ext=gl?.getExtension('WEBGL_debug_renderer_info');return {canvas:[canvas.width,canvas.height],gpu:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):null,state:window.integratedGame.hudState()};});
   Object.assign(row,detail);await save();
   // Screenshots deliberately omitted: capture timeout must never invalidate gameplay metrics.
   await page.locator('#exit').tap({timeout:30000});
   await page.waitForFunction(()=>!document.querySelector('#start').hidden&& !document.querySelector('#stage').contentWindow.integratedGame.hudState().playing,{}, {timeout:30000});
   await page.locator('#start').tap({timeout:30000});
   await page.waitForFunction(()=>{const s=document.querySelector('#stage').contentWindow.integratedGame.hudState();return s.playing&&!s.intro;}, {},{timeout:90000});
   await page.locator('#exit').tap({timeout:30000});
   row.restart=true;await save();console.log('ENDURANCE_RESULT',JSON.stringify(row));
  }catch(e){if(row)row.followupError=String(e);else results.push({name,error:String(e),errors,failed,consoleErrors});await save();console.log('ENDURANCE_ERROR',name,String(e));}
  finally{await save();await context.close();}
 }
}finally{await browser.close();}
assert.equal(results.length,4);
assert.ok(results.every(x=>!x.error&&!x.followupError&&x.errors.length===0&&x.elapsedMs>=90000&&x.count>=1&&x.phase!=='failure'&&x.contextLost===0&&x.gameplay.n>0&&x.graphics.tier==='ultra'&&x.restart),'One or more endurance tests failed');
assert.ok(results.filter(x=>x.name.endsWith('-b')).every(x=>x.compileError===null&&x.warmMs!==null),'Warmup failed or timed out');
