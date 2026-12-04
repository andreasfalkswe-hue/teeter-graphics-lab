import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {chromium,webkit} from 'playwright';
const path='environment-lab/neolttwigi-005.html',art='menu-lab/artist-neolttwigi-005g.js';
const sha=p=>execFileSync('git',['hash-object',p],{encoding:'utf8'}).trim();
assert.equal(sha('environment-lab/inferno-play-072b-locations.html'),'7cdc029b0fbc4d83bbeced80101c065cfa6bb410');
assert.equal(sha('menu-lab/artist-system-013.js'),'3394e015fdfb9844bc4129aae90c17cbb6995d6c');
assert.equal(sha('environment-lab/neolttwigi-001.html'),'cf17f38c61aa7a5d5d593f0bc6dd7546959e11fb');assert.equal(sha(path),'c513b62aafd144019ee851a0e47c5793803c8ad5');assert.equal(sha(art),'e4d4e0d2865d6a03f56abdb26f76ce95b4730672');
for(const m of fs.readFileSync(path,'utf8').matchAll(/<script(.*?)>([\s\S]*?)<\/script>/g)){if(m[1].includes('importmap')||m[1].includes('src='))continue;if(m[1].includes('module')){fs.writeFileSync('/tmp/origins.mjs',m[2]);execFileSync('node',['--check','/tmp/origins.mjs']);}else new Function(m[2]);}
fs.copyFileSync(art,'/tmp/origins-art.mjs');execFileSync('node',['--check','/tmp/origins-art.mjs']);
if(process.argv[2]==='static'){console.log('PASS pinned protected source and both new modules');process.exit(0);}
const engine=process.argv[2]||'chromium',browser=await(engine==='webkit'?webkit.launch():chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']}));
const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1});
const errors=[];p.on('pageerror',e=>{errors.push(String(e));console.log('ERROR',String(e))});p.on('console',m=>{if(m.type()==='error')console.log(m.text())});
const wait=(f,a)=>p.waitForFunction(f,a,{timeout:150000});fs.mkdirSync('evidence',{recursive:true});
try{
 await p.context().route('https://cdn.jsdelivr.net/npm/three@0.180.0/**',async r=>{const rel=new URL(r.request().url()).pathname.split('/three@0.180.0/')[1];if(!rel||rel.includes('..')||!fs.existsSync('node_modules/three/'+rel))return r.abort();await r.fulfill({status:200,body:fs.readFileSync('node_modules/three/'+rel),contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}});});
 await p.goto('http://127.0.0.1:8765/'+path);await wait(()=>window.teeterBooted&&window.arena49?.ready?.());
 const initial=await p.evaluate(()=>({art:window.integratedGame.artist009(),world:window.environmentLab.state(),store:{...localStorage}}));
 assert.equal(initial.art.pair,'korea-yeon:korea-hana');assert.ok(initial.art.artists.every(a=>a.finite&&a.sex==='female'));assert.equal(initial.world.environment,'neolttwigi');assert.ok(initial.world.worldVisible);assert.ok(initial.world.koi>=3&&initial.world.birds>=2);assert.equal(initial.world.blossoms.trees,6);assert.ok(initial.world.blossoms.levels.filter(l=>l===2).length<=3);assert.ok(initial.world.blossoms.triangles<=300000);console.log('Blossom initial',JSON.stringify(initial.world.blossoms));
 await p.screenshot({path:'evidence/origins-'+engine+'-preview.png'});
 const conf={mode:'free',quality:25,gameplayCamera:'dynamic',environment:{weather:'clear',time:'day'},artists:[{artistId:'korea-yeon',body:50,height:50,level:100},{artistId:'korea-hana',body:50,height:50,level:100}],sfx:false,replay:true,secondaryMotion:true};
 assert.equal(await p.evaluate(c=>window.integratedGame.start(c),conf),true);
 await wait(()=>window.arena49.state().playing&&!window.arena49.state().intro);
 assert.equal(await p.evaluate(()=>window.integratedGame.state().environment),'neolttwigi');
 if(engine==='chromium'){const cdp=await p.context().newCDPSession(p);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:290,y:510,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:290,y:620,id:1}]});
 await wait(()=>{const x=window.integratedGame.cog(),m=window.integratedGame.artist009().motion;return x&&x.gate>.999&&m?.air>=0&&m.gaze?.some(g=>g.following)&&m.restoreError===0&&m.gazeRestoreError===0;});
 const flight=await p.evaluate(()=>({cog:window.integratedGame.cog(),artist:window.integratedGame.artist009()}));assert.ok(flight.cog.residualCm<.1);
 await p.screenshot({path:'evidence/origins-chromium-flight.png'});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await wait(()=>window.arena49.state().count>=1);
 console.log('PASS real touch hop and landing');}
 const detail=await p.evaluate(()=>window.environmentLab.state().blossoms);assert.equal(detail.levels.length,6);assert.ok(detail.levels.filter(l=>l===2).length<=1);assert.ok(detail.triangles<=160000);console.log('Blossom quality 25',JSON.stringify(detail));
 await p.screenshot({path:'evidence/origins-'+engine+'-play.png'});
 assert.equal(await p.evaluate(()=>window.integratedGame.stop()),true);assert.deepEqual(await p.evaluate(()=>({...localStorage})),initial.store);
 assert.deepEqual(errors,[]);
 await p.setViewportSize({width:960,height:540});await p.goto('http://127.0.0.1:8765/'+path+'?family=1');await wait(()=>window.originsFamilyReport?.().count===8&&!window.originsFamilyReport().failed);
 await p.waitForTimeout(600);const family=await p.evaluate(()=>({family:window.originsFamilyReport(),blossom:window.environmentLab.state().blossoms}));assert.equal(new Set(family.family.artists.map(a=>a.id)).size,8);assert.ok(family.blossom.levels.filter(l=>l===2).length<=3);await p.screenshot({path:'evidence/origins-'+engine+'-family.png'});assert.deepEqual(errors,[]);console.log('PASS world, blossoms, gameplay, family',engine);
}catch(e){await p.screenshot({path:'evidence/failure-'+engine+'.png'}).catch(()=>{});throw e;}finally{await browser.close();}
