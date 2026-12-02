import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from 'playwright';
const out='test-output/ultra-013';await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const results=[];const save=()=>fs.writeFile(out+'/results.json',JSON.stringify({note:'Frozen scene within each trial, no simulation/camera advance between measurements. Six renders per stage, first separated, median of last five, gl.finish wall-clock completion (not a GPU timer or physical phone FPS). B single resolution owner, C additionally dispose owned premium assets, D constant quality control. Separate fresh contexts.',results},null,2));
try{
 for(const variant of ['b','c','d']){
  const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}),page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  let row=null;
  try{
   await page.goto('http://127.0.0.1:8765/ultra-lab/013-play.html?env=city&v='+variant,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>!document.querySelector('#auto').disabled||document.querySelector('#status').textContent.startsWith('Fel:'),{}, {timeout:90000});
   assert.equal(await page.locator('#auto').isEnabled(),true,await page.locator('#status').textContent());
   await page.locator('#auto').tap({timeout:30000});
   await page.waitForFunction(()=>!!window.diagnosticResult,{}, {timeout:240000});
   row={...await page.evaluate(()=>window.diagnosticResult),errors};results.push(row);await save();console.log('FROZEN_RESULT',JSON.stringify(row));
   await page.locator('#exit').tap({timeout:30000});
  }catch(e){if(row)row.followupError=String(e);else results.push({env:'city',variant,error:String(e),errors});console.log('FROZEN_ERROR',variant,String(e));await save();}
  finally{await ctx.close();}
 }
}finally{await browser.close();}
assert.equal(results.length,3);
for(const row of results){
 assert.ok(!row.error&&!row.followupError&&row.contextLost===0&&row.errors.length===0,JSON.stringify(row));
 assert.ok(row.sameRenderer);
 assert.deepEqual(row.before,row.after);
 assert.deepEqual(row.rows.map(x=>x.q),row.variant==='d'?[25,25,25,25,25]:[25,100,25,100,25]);
 assert.ok(row.rows.every(x=>x.samples.length===6&&x.samples.every(s=>Number.isFinite(s.complete)&&s.complete>=0)&&x.resizeCalls<=1));
 assert.ok(row.rows.filter(x=>x.q===25).every(x=>x.pixels===row.rows[0].pixels&&x.tier==='original'));
 if(row.variant!=='d')assert.ok(row.rows.filter(x=>x.q===100).every(x=>x.pixels>row.rows[0].pixels&&x.tier==='ultra'));
}
