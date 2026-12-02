import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from 'playwright';
const out='test-output/ultra-012';await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const results=[];const save=()=>fs.writeFile(out+'/results.json',JSON.stringify({note:'Shibuya recovery experiment: A old dual writers, B single writer, C single writer plus release premium-owned assets, D constant 25 control; 20/15/15/30s wall-clock segments, software renderer, phase-driven hops. Not a physical mobile FPS test or matched simulation workload.',results},null,2));
try{
 for(const variant of ['a','b','c','d']){const env='city';
  const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}),page=await ctx.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  let row=null;
  try{
   await page.goto('http://127.0.0.1:8765/ultra-lab/012-play.html?env='+env+'&v='+variant,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>!document.querySelector('#auto').disabled||document.querySelector('#status').textContent.startsWith('Fel:'),{}, {timeout:90000});
   assert.equal(await page.locator('#auto').isEnabled(),true,await page.locator('#status').textContent());
   await page.locator('#auto').tap({timeout:30000});
   await page.waitForFunction(()=>!!window.scaleResult,{}, {timeout:240000});
   row={...await page.evaluate(()=>window.scaleResult),errors};results.push(row);await save();console.log('RECOVERY_RESULT',JSON.stringify(row));
   await page.locator('#exit').tap({timeout:30000});
  }catch(e){if(row)row.followupError=String(e);else results.push({env,variant,error:String(e),errors});console.log('RECOVERY_ERROR',env,String(e));await save();}
  finally{await ctx.close();}
 }
}finally{await browser.close();}
assert.equal(results.length,4);
for(const row of results){
 assert.ok(!row.error&&!row.followupError&&!row.failure&&row.contextLost===0&&row.errors.length===0,JSON.stringify(row));
 const control=row.variant==='d';
 assert.deepEqual(row.segments.map(x=>x.q),control?[25,25,25,25]:[25,75,100,25]);
 assert.ok(row.segments.every((x,i)=>x.elapsed>=[20000,15000,15000,30000][i]&&x.gameplay.n>0&&x.pixels.length&&x.countEnd>=x.countStart));
 assert.ok(row.switches.every(x=>x.sameRenderer&&JSON.stringify(x.before)===JSON.stringify(x.after)));
 assert.ok(row.segments.every((x,i)=>i===0||x.countStart===row.segments[i-1].countEnd));
 assert.ok(row.segments.at(-1).countEnd>=1);
 assert.deepEqual(row.segments.map(x=>x.tier),control?['original','original','original','original']:['original','high','ultra','original']);
 assert.equal(row.segments[0].pixels[0],row.segments[3].pixels[0]);
 if(!control)assert.ok(row.segments[0].pixels[0]<row.segments[1].pixels[0]&&row.segments[1].pixels[0]<row.segments[2].pixels[0]);
 if(row.variant==='b'||row.variant==='c')assert.ok(row.segments.every(x=>x.resizeCalls<=2),'Repeated resolution writes in '+row.variant+': '+JSON.stringify(row.segments.map(x=>x.resizeCalls)));
}
