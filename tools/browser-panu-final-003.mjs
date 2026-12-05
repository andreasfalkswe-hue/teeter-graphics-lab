import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium,webkit} from 'playwright';
const name=process.env.BROWSER||'chromium',type=name==='webkit'?webkit:chromium,out='test-output/panu-003-'+name;
await fs.mkdir(out,{recursive:true});
const browser=await type.launch(name==='chromium'?{args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{});const results={browser:name,errors:[]};
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true}),page=await ctx.newPage();
 page.on('pageerror',e=>results.errors.push(String(e)));page.on('console',m=>{if(m.type()==='error'&&/WebGLProgram|shader|THREE|WebGL context/i.test(m.text()))results.errors.push(m.text());});
 await page.goto('http://127.0.0.1:8765/menu-lab/panu-motion-004.html',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.artistLab?.state()?.ready,{}, {timeout:120000});
 await page.waitForFunction(()=>window.artistLab?.motion()?.jumpY>.25,{}, {timeout:60000});
 const first=await page.evaluate(()=>window.artistLab.motion());await page.screenshot({path:out+'/motion-flight.png'});
 await page.waitForFunction(t=>window.artistLab?.motion()?.clock>t+2,first.clock,{timeout:60000});
 const second=await page.evaluate(()=>window.artistLab.motion());assert.ok(first.camera.every(Number.isFinite)&&second.camera.every(Number.isFinite));assert.notDeepEqual(first.camera,second.camera);results.motion={first,second};
 await page.goto('http://127.0.0.1:8765/panu-arena-003.html',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.panuGift?.state()?.ready&&!document.querySelector('#play').disabled,{}, {timeout:120000});
 const opening=await page.evaluate(()=>window.panuGift.state());assert.deepEqual(opening.artists,['panu','korea-yeon']);assert.ok(opening.inspect&&!opening.contextLost);assert.equal(opening.version,'003');await page.locator('#panuDynamic').tap();assert.equal(await page.evaluate(()=>window.panuGift.state().cameraMode),'dynamic');await page.screenshot({path:out+'/opening.png'});
 await page.locator('#panuCap').tap();assert.equal(await page.evaluate(()=>window.panuGift.state().cap),true);
 await page.locator('#panuView').tap();assert.equal(await page.evaluate(()=>window.panuGift.state().inspect),false);await page.screenshot({path:out+'/wide.png'});
 await page.locator('#play').tap();await page.waitForFunction(()=>window.panuGift?.state()?.playing&&window.arena49?.state()?.intro===false,{}, {timeout:90000});
 assert.equal(await page.evaluate(()=>window.panuGift.state().activeCamera),'dynamic');await page.locator('#panuOrbit').tap();assert.equal(await page.evaluate(()=>window.panuGift.state().activeCamera),'orbit');await page.locator('#panuDynamic').tap();assert.equal(await page.evaluate(()=>window.panuGift.state().activeCamera),'dynamic');const before=await page.evaluate(()=>window.panuGift.state());await page.mouse.move(300,300);await page.mouse.down();await page.mouse.move(300,410,{steps:5});await page.mouse.up();
 await page.waitForFunction(c=>window.panuGift?.state()?.count>c,before.count,{timeout:90000});const after=await page.evaluate(()=>window.panuGift.state());assert.ok(after.playing&&!after.contextLost);await page.screenshot({path:out+'/game.png'});
 await page.locator('#panuRetry').tap();await page.waitForFunction(()=>window.panuGift?.state()?.playing&&window.arena49?.state()?.intro===false,{}, {timeout:90000});assert.equal(await page.evaluate(()=>window.panuGift.state().count),0);assert.equal(await page.evaluate(()=>window.panuGift.state().activeCamera),'dynamic');await page.locator('#play').tap();await page.waitForFunction(()=>!window.panuGift?.state()?.playing&&window.panuGift?.state()?.inspect,{}, {timeout:30000});
 results.arena={opening,before,after,returned:await page.evaluate(()=>window.panuGift.state())};assert.deepEqual(results.errors,[]);
} catch(e){results.failure=String(e);throw e;}finally{await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2));await browser.close();}
