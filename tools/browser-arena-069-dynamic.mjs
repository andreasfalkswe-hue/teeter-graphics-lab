import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const errors=[];page.on('pageerror',e=>errors.push(String(e)));
const env=process.argv[2]||'city',root='http://127.0.0.1:8765/';
const path=env==='city'?'environment-lab/shibuya-play-069-replay.html':'environment-lab/island-play-069-replay.html';
const wait=(fn,arg)=>page.waitForFunction(fn,arg,{timeout:150000});
try{
 // Test-only accelerated climate clock. The actual recorded values, rendering,
 // capture and replay interpolation are unmodified. Not a real-time FPS test.
 await page.route('**/menu-lab/climate-replay-069.js',async route=>{
  const response=await route.fetch();const source=await response.text();
  assert.ok(source.includes('w||climate.tick(dt)'));
  await route.fulfill({response,body:source.replace('w||climate.tick(dt)','w||climate.tick(window.__testDynamic69?1:dt)')});
 });
 await page.goto(root+path);await wait(()=>window.teeterBooted&&window.arena49?.ready?.());
 const config={mode:'free',quality:25,gameplayCamera:'dynamic',environment:{weather:'dynamic',time:'dynamic'},artists:[{body:50,height:60,face:0,style:0,level:0,id:0},{body:50,height:45,face:0,style:0,level:0,id:0}],sfx:false,replay:true};
 assert.equal(await page.evaluate(c=>window.integratedGame.start(c),config),true);
 await wait(()=>window.arena49.state().playing&&!window.arena49.state().intro);
 await page.evaluate(()=>window.__testDynamic69=true);
 await wait(()=>{const c=window.replay68.take(false);if(!c||!c.atmos)return false;let lo=1,hi=0,nlo=1,nhi=0;for(let i=0;i<c.count;i++){lo=Math.min(lo,c.atmos[i*12]);hi=Math.max(hi,c.atmos[i*12]);nlo=Math.min(nlo,c.atmos[i*12+2]);nhi=Math.max(nhi,c.atmos[i*12+2]);}return hi-lo>.4&&nhi-nlo>.6;});
 const summary=await page.evaluate(()=>{window.__testDynamic69=false;const c=window.testClip69=window.replay68.take(true);let lo=0,hi=0,nlo=0,nhi=0;for(let i=0;i<c.count;i++){if(c.atmos[i*12]<c.atmos[lo*12])lo=i;if(c.atmos[i*12]>c.atmos[hi*12])hi=i;if(c.atmos[i*12+2]<c.atmos[nlo*12+2])nlo=i;if(c.atmos[i*12+2]>c.atmos[nhi*12+2])nhi=i;}return {count:c.count,duration:c.duration,indices:[hi,nlo,lo,nhi,0,c.count-1,hi],cloud:[c.atmos[lo*12],c.atmos[hi*12]],night:[c.atmos[nlo*12+2],c.atmos[nhi*12+2]]};});
 assert.ok(await page.evaluate(c=>{window.integratedGame.stop();window.integratedGame.start({...c,environment:{weather:'clear',time:'day'},replayPlayback:true});return window.replay68.open(window.testClip69);},config));
 for(const index of summary.indices){
  await page.evaluate(i=>window.replay68.seek(window.testClip69.data[i*window.testClip69.stride]),index);
  await wait(i=>{const c=window.testClip69,w=window.replay68.atmosphere();return ['cloud','storm','night','lighting','clock','quality','mid','gust','twilight','weatherProgress'].every((k,j)=>Math.abs(w[k]-c.atmos[i*12+j])<.001);},index);
  await page.evaluate(()=>window.replay68.camera('orbit'));
  await wait(i=>Math.abs(window.replay68.atmosphere().night-window.testClip69.atmos[i*12+2])<.001,index);
  await page.evaluate(()=>window.replay68.camera('dynamic'));
 }
 assert.deepEqual(errors,[]);console.log('PASS dynamic weather/day-night samples, backward and forward seek, camera switch',env,JSON.stringify(summary));
}finally{await browser.close();}
