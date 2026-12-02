import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from 'playwright';
const out='test-output/ultra-011';await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const results=[];const save=()=>fs.writeFile(out+'/results.json',JSON.stringify({note:'Same WebGL renderer, 15 seconds per quality segment including transition; software renderer, no physical older phone, not equivalent deterministic workloads. Phase-driven hops.',results},null,2));
try{
 for(const env of ['arena','city','island']){
  const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}),page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  let row=null;
  try{
   await page.goto('http://127.0.0.1:8765/ultra-lab/011-play.html?env='+env,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>!document.querySelector('#auto').disabled||document.querySelector('#status').textContent.startsWith('Fel:'),{}, {timeout:90000});
   assert.equal(await page.locator('#auto').isEnabled(),true,await page.locator('#status').textContent());
   await page.locator('#auto').tap({timeout:30000});
   await page.waitForFunction(()=>!!window.scaleResult,{}, {timeout:240000});
   row={...await page.evaluate(()=>window.scaleResult),errors};results.push(row);await save();console.log('SCALE_RESULT',JSON.stringify(row));
   await page.locator('#exit').tap({timeout:30000});
  }catch(e){if(row)row.followupError=String(e);else results.push({env,error:String(e),errors});console.log('SCALE_ERROR',env,String(e));await save();}
  finally{await ctx.close();}
 }
}finally{await browser.close();}
assert.equal(results.length,3);
for(const row of results){
 assert.ok(!row.error&&!row.followupError&&!row.failure&&row.contextLost===0&&row.errors.length===0,JSON.stringify(row));
 assert.deepEqual(row.segments.map(x=>x.q),[25,0,50,75,100,25]);
 assert.ok(row.segments.every(x=>x.elapsed>=15000&&x.gameplay.n>0&&x.pixels.length&&x.countEnd>=x.countStart));
 assert.ok(row.switches.every(x=>x.sameRenderer&&JSON.stringify(x.before)===JSON.stringify(x.after)));
 assert.ok(row.segments.every((x,i)=>i===0||x.countStart===row.segments[i-1].countEnd));
 assert.ok(row.segments.at(-1).countEnd>=1);
 assert.deepEqual(row.segments.map(x=>x.tier),['original','original','enhanced','high','ultra','original']);
 assert.ok(row.segments[1].pixels[0]<row.segments[0].pixels[0]&&row.segments[0].pixels[0]<row.segments[2].pixels[0]&&row.segments[2].pixels[0]<row.segments[3].pixels[0]&&row.segments[3].pixels[0]<row.segments[4].pixels[0]&&row.segments[0].pixels[0]===row.segments[5].pixels[0]);
}
