import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium,webkit} from 'playwright';
const name=process.env.BROWSER||'chromium',type=name==='webkit'?webkit:chromium,out='test-output/panu-004-'+name;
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
 const source=await fs.readFile('panu-arena-004.html','utf8');await page.route('**/panu-arena-004.html',route=>route.fulfill({contentType:'text/html',body:source.replace('</script></html>',"\nwindow.__panuCoGQA={\n seed(artist,turns,u,style){\n  clearHands();resetTransitions();resetBalance();resetSecondaryMotion();\n  const j=bodies.findIndex(b=>b.profile.id===artist);if(j<0||!playing)throw Error('not in game');\n  Object.assign(game,{j,phase:'air',t:2.35*u,duration:2.35,angle:j===0?-limit:limit,from:j===0?limit:-limit,energy:1,rot:2*Math.PI*(turns-.25),tw:0,twVel:0,twDir:0,twOrigin:0,flipVel:0,momentum:3.7,spin:true,tuck:style==='tuck'?.90:0,forward:false,transfer:false,nextSide:null,straightLock:false,window:true,closed:false,turnSide:null,pressAt:0,launchAt:0,poseWeights:{straight:0,pike:0,tuck:0}});\n  hands[j].value=style==='tuck'?1:0;cogReport071=null;\n },\n samplePose(artist,turns,style,u){\n  const j=bodies.findIndex(b=>b.profile.id===artist),body=bodies[j];\n  if(!playing||!body)throw Error('not in game');\n  const g=game,old={phase:g.phase,t:g.t,duration:g.duration,rot:g.rot,tw:g.tw};\n  const pos=body.model.position.clone(),quats=body.rest.map(([b])=>[b,b.quaternion.clone()]),q=body.pivot.quaternion.clone();\n  try{\n   Object.assign(g,{phase:'air',t:u*2.35,duration:2.35,rot:turns*2*Math.PI*u,tw:0});\n   body.pivot.rotation.set(-g.rot,0,0);\n   poseReview(body,reviewShape(u,style==='pike'),Math.PI*(1-smooth((u-.8)/.2)),style==='pike');\n   const pre=body.model.position.clone();const undo=beginCoG071(j);const report=structuredClone(cogReport071);undo();const restored=body.model.position.distanceTo(pre);\n   return {...report,restored,style,turns};\n  }finally{Object.assign(g,old);body.model.position.copy(pos);body.pivot.quaternion.copy(q);for(const [b,r] of quats)b.quaternion.copy(r);body.model.updateMatrixWorld(true);}\n }\n};\n</script></html>")}));
 await page.goto('http://127.0.0.1:8765/panu-arena-004.html',{waitUntil:'domcontentloaded'});
 // No controls are exposed before the first prepared presentation frame.
 assert.equal(await page.locator('#panuCamera').isVisible(),false);
 await page.waitForFunction(()=>document.documentElement.classList.contains('panu-ready'),{}, {timeout:120000});
 await page.waitForFunction(()=>window.panuGift?.state()?.ready&&!document.querySelector('#play').disabled,{}, {timeout:120000});
 const opening=await page.evaluate(()=>window.panuGift.state());assert.deepEqual(opening.artists,['panu','korea-yeon']);assert.ok(opening.inspect&&!opening.contextLost);assert.equal(opening.version,'004');assert.equal(await page.locator('#panuCamera').isVisible(),false);assert.equal(await page.locator('#play').textContent(),'START HERE');await page.waitForFunction(()=>document.documentElement.classList.contains('panu-ready'));await page.screenshot({path:out+'/opening.png'});
 await page.locator('#panuCap').tap();assert.equal(await page.evaluate(()=>window.panuGift.state().cap),true);
 await page.locator('#panuView').tap();assert.equal(await page.evaluate(()=>window.panuGift.state().inspect),false);await page.screenshot({path:out+'/wide.png'});
 await page.locator('#play').tap();await page.waitForFunction(()=>window.panuGift?.state()?.playing&&window.arena49?.state()?.intro===false,{}, {timeout:90000});
 assert.equal(await page.evaluate(()=>window.panuGift.state().activeCamera),'orbit');await page.locator('#panuDynamic').tap();assert.equal(await page.evaluate(()=>window.panuGift.state().activeCamera),'dynamic');await page.locator('#panuOrbit').tap();assert.equal(await page.evaluate(()=>window.panuGift.state().activeCamera),'orbit');await page.locator('#panuDynamic').tap();assert.equal(await page.evaluate(()=>window.panuGift.state().activeCamera),'dynamic');const before=await page.evaluate(()=>window.panuGift.state());await page.mouse.move(300,300);await page.mouse.down();await page.mouse.move(300,410,{steps:5});await page.mouse.up();
 await page.waitForFunction(c=>window.panuGift?.state()?.count>c,before.count,{timeout:90000});const after=await page.evaluate(()=>window.panuGift.state());assert.ok(after.playing&&!after.contextLost);await page.screenshot({path:out+'/game.png'});
 
 // Exercise live in-game CoG hook at seeded double/triple rotation angles, and independently
 // sample actual rig pose solver for straight entry/opening and tuck/pike across 1–3 turns.
 results.rotation=[];
 for(const artist of ['panu','korea-yeon']){
  for(const turns of [2,3]){
   await page.evaluate(({artist,turns})=>window.__panuCoGQA.seed(artist,turns,.48,'tuck'),{artist,turns});
   await page.waitForFunction(({artist,turns})=>{const c=window.panuGift.state().cog;return c?.artist===(artist==='panu'?'male':'female')&&c.flip>=2*Math.PI*(turns-.25)&&c.gate>.99;},{artist,turns},{timeout:20000});
   const c=await page.evaluate(()=>window.panuGift.state().cog);assert.ok(Number.isFinite(c.rawCm)&&c.residualCm<.05,JSON.stringify(c));results.rotation.push({kind:'live-seeded',artist,turns,...c});
  }
  for(const turns of [1,2,3])for(const style of ['tuck','pike'])for(const u of [0,.15,.35,.5,.75,.85,1]){
   const c=await page.evaluate(({artist,turns,style,u})=>window.__panuCoGQA.samplePose(artist,turns,style,u),{artist,turns,style,u});assert.ok(c&&Number.isFinite(c.rawCm)&&c.restored<1e-8,JSON.stringify(c));assert.ok(Math.abs(c.residualCm-c.rawCm*(1-c.gate))<.05,JSON.stringify(c));if(u===0||u===1)assert.equal(c.gate,0);results.rotation.push({kind:'rig-sample',artist,...c});
  }
 }

 await page.locator('#panuRetry').tap();await page.waitForFunction(()=>window.panuGift?.state()?.playing&&window.arena49?.state()?.intro===false,{}, {timeout:90000});assert.equal(await page.evaluate(()=>window.panuGift.state().count),0);assert.equal(await page.evaluate(()=>window.panuGift.state().activeCamera),'dynamic');await page.locator('#play').tap();await page.waitForFunction(()=>!window.panuGift?.state()?.playing&&window.panuGift?.state()?.inspect,{}, {timeout:30000});
 results.arena={opening,before,after,returned:await page.evaluate(()=>window.panuGift.state())};assert.deepEqual(results.errors,[]);
} catch(e){results.failure=String(e);throw e;}finally{await fs.writeFile(out+'/results.json',JSON.stringify(results,null,2));await browser.close();}
