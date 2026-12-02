import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from 'playwright';
const out='test-output/ultra-010';
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const results=[];
try{
 for(const env of ['arena','city','island']) for(const v of ['a','b']){
  const name=env+'-'+v,context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}),page=await context.newPage(),errors=[],failed=[],consoleErrors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('requestfailed',q=>failed.push({url:q.url(),error:q.failure()?.errorText}));
  page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text());});
  const started=Date.now();
  try{
   await page.goto('http://127.0.0.1:8765/ultra-lab/010-play.html?env='+env+'&v='+v,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>!document.querySelector('#auto').disabled||document.querySelector('#status').textContent.startsWith('Fel:'),{}, {timeout:90000});
   assert.equal(await page.locator('#auto').isEnabled(),true,await page.locator('#status').textContent());
   const readyMs=Date.now()-started;
   await page.locator('#auto').tap({timeout:30000});
   await page.waitForFunction(()=>!!window.stabilityResult,{}, {timeout:240000});
   const result=await page.evaluate(()=>window.stabilityResult);
   const frame=page.frames().find(f=>f.parentFrame()===page.mainFrame());
   const detail=await frame.evaluate(()=>{const canvas=document.querySelector('canvas'),gl=canvas?.getContext('webgl2'),ext=gl?.getExtension('WEBGL_debug_renderer_info');return {canvas:[canvas.width,canvas.height],gpu:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):null,state:window.integratedGame.hudState()};});
   await page.screenshot({path:out+'/'+name+'.png',timeout:30000});
   await page.locator('#exit').tap({timeout:30000});
   await page.waitForFunction(()=>!document.querySelector('#start').hidden&& !document.querySelector('#stage').contentWindow.integratedGame.hudState().playing,{}, {timeout:30000});
   await page.locator('#start').tap({timeout:30000});
   await page.waitForFunction(()=>{const s=document.querySelector('#stage').contentWindow.integratedGame.hudState();return s.playing&&!s.intro;}, {},{timeout:90000});
   await page.locator('#exit').tap({timeout:30000});
   const row={name,readyMs,...result,...detail,restart:true,errors,failed,consoleErrors};
   results.push(row);console.log('ENDURANCE_RESULT',JSON.stringify(row));
  }catch(e){results.push({name,error:String(e),errors,failed,consoleErrors});console.log('ENDURANCE_ERROR',name,String(e));}
  finally{await context.close();await fs.writeFile(out+'/results.json',JSON.stringify({browser:browser.version(),note:'90 seconds wall-clock gameplay, not simulated seconds. Phase-driven straight hops, full quality, one software-rendered Chromium context at a time; no physical iPhone or touch gesture validation. B includes prewarm in startMs. Arena both variants use 009B lights; other environments retain their native light logic.',results},null,2));}
 }
}finally{await browser.close();}
assert.equal(results.length,6);
assert.ok(results.every(x=>!x.error&&x.errors.length===0&&x.elapsedMs>=90000&&x.count>=1&&x.phase!=='failure'&&x.contextLost===0&&x.gameplay.n>0&&x.graphics.tier==='ultra'&&x.restart),'One or more endurance tests failed');
assert.ok(results.filter(x=>x.name.endsWith('-b')).every(x=>x.compileError===null&&x.warmMs!==null),'Warmup failed or timed out');
