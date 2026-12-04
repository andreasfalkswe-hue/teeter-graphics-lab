import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const paths={arena:'arena-play-073-discovery.html',...Object.fromEntries(['shibuya','island','inferno','snow-summit','savanna-heights','neolttwigi'].map(k=>[k,'environment-lab/'+k+'-play-073-discovery.html']))};
const frozen={'arena-072b-locations.html':'ea03eebcde88842f6570ea3a9538469562b36cf1','arena-play-072a-artists.html':'91ef864de8f38c8eea4b1088005cd1e547bf27b3','environment-lab/shibuya-play-072a-artists.html':'8ff76ccc180253be334e5e08ec5eea6948ae2e13','environment-lab/island-play-072a-artists.html':'410cfd3736d71465c9a756fc2336c161359e633e','environment-lab/inferno-play-072b-locations.html':'7cdc029b0fbc4d83bbeced80101c065cfa6bb410','environment-lab/snow-summit-play-072b-locations.html':'2a93f5d38741e6a6173f99618ea6421aa6969586','environment-lab/savanna-heights-play-072b-locations.html':'e6e20427fd653ae3208c937e27922e8e35443341'};
for(const [p,sha] of Object.entries(frozen))assert.equal(execFileSync('git',['hash-object',p],{encoding:'utf8'}).trim(),sha,p);
for(const p of ['arena-074b-performance.html',...Object.values(paths)])for(const m of fs.readFileSync(p,'utf8').matchAll(/<script(.*?)>([\s\S]*?)<\/script>/g)){if(m[1].includes('importmap')||m[1].includes('src='))continue;fs.writeFileSync('/tmp/ra001.mjs',m[2]);execFileSync('node',['--check','/tmp/ra001.mjs']);}
const kind=process.argv[2]||'static';
if(kind==='static'){console.log('PASS frozen source hashes and JS syntax');process.exit(0);}
assert.ok(paths[kind]);
const {chromium}=await import('playwright');
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:1,isMobile:true});
const errors=[];page.on('pageerror',e=>errors.push(String(e)));
const visualProbe=kind==='neolttwigi'?'[originsWorld.time()]':kind==='island'?'Array.from(ra001CaptureIsland())':kind==='inferno'?'Array.from(infernoWorld.snapshot(0).particles)':kind==='snow-summit'?'Array.from(alpineFrame.snapshot(0).particles)':kind==='savanna-heights'?'savannaWorld.snapshot(0).state':kind==='shibuya'?'[...crowd.flatMap(p=>[p.pos,p.dir]),...cars.map(c=>c.s)]':'[]';
const probe=`(()=>({motion:${visualProbe},fog:scene.fog.density,fogColor:scene.fog.color.toArray(),exposure:r.toneMappingExposure,cam:camera.position.toArray(),fov:camera.fov,weather:r69Weather?{...r69Weather}:null,...(typeof ra001Inspect==='function'?{city:ra001Inspect()}: {})}))()`;
const live='r68Capture(now);r.render(scene,camera);';
let source=fs.readFileSync(paths[kind],'utf8');assert.equal(source.split(live).length,2);
source=source.replace(live,live+`if(r68Record?.frames.length){const rows=window.__raLive??=[];const t=r68Record.last;if(rows.at(-1)?.t!==t&&rows.length<1500)rows.push({t,...${probe}});}`);
const i=source.indexOf('function r68Draw(now){');assert.ok(i>=0);
const head=source.slice(0,i),tail=source.slice(i);assert.ok(tail.includes('r.render(scene,camera);'));
source=head+tail.replace('r.render(scene,camera);',`r.render(scene,camera);window.__raReplay={t:p.t,...${probe}};`);
await page.route('**/'+paths[kind],route=>route.fulfill({contentType:'text/html',body:source}));
await page.route('https://cdn.jsdelivr.net/npm/three@0.180.0/**',route=>{const relative=new URL(route.request().url()).pathname.split('/three@0.180.0/')[1];if(!relative||relative.includes('..'))return route.abort();const file='node_modules/three/'+relative;if(!fs.existsSync(file))return route.abort();return route.fulfill({body:fs.readFileSync(file),contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}});});
const config={mode:'free',quality:25,gameplayCamera:'dynamic',environment:kind==='arena'?{lighting:2}:{weather:'storm',time:'day'},artists:(kind==='neolttwigi'?['korea-yeon','korea-hana']:['male-middle','female-middle']).map(artistId=>({artistId,body:50,height:50,face:0,style:0,level:100})),sfx:false,replay:true,secondaryMotion:true};
const wait=(f,a)=>page.waitForFunction(f,a,{timeout:150000});
fs.mkdirSync('evidence',{recursive:true});
try{
 await page.goto('http://127.0.0.1:8765/'+paths[kind]);await wait(()=>window.teeterBooted&&window.arena49?.ready?.());
 assert.equal(await page.evaluate(c=>window.integratedGame.start(c),config),true);
 await wait(()=>window.__raLive?.length>=12);
 const saved=await page.evaluate(()=>{const clip=window.replay68.take(true);if(!clip)return null;window.__raClip=clip;return {rows:window.__raLive,sourceStart:clip.sourceStart??0,times:Array.from({length:clip.count},(_,i)=>clip.data[i*clip.stride]),duration:clip.duration};});
 assert.ok(saved&&saved.times.length>=8);
 await page.screenshot({path:'evidence/'+kind+'-live.png'});
 // Round-trip typed clip data through JSON, then load a clean renderer as the actual viewer does.
 const serialized=await page.evaluate(()=>JSON.stringify(window.__raClip,(_,v)=>ArrayBuffer.isView(v)?{__typed:v.constructor.name,values:Array.from(v)}:v));
 await page.reload();await wait(()=>window.teeterBooted&&window.arena49?.ready?.());
 assert.equal(await page.evaluate(({c,serialized})=>{const clip=JSON.parse(serialized,(_,v)=>v?.__typed?new ({Float32Array,Float64Array,Uint8Array,Int16Array}[v.__typed])(v.values):v);window.__raClip=clip;return window.integratedGame.start({...c,replayPlayback:true})&&window.replay68.open(clip);},{c:config,serialized}),true);
 const results=[];
 for(const n of [0,Math.floor(saved.times.length/2),saved.times.length-1,0]){
   const t=saved.times[n];await page.evaluate(t=>{window.__raReplay=null;window.replay68.seek(t);},t);await wait(t=>window.__raReplay&&Math.abs(window.__raReplay.t-t)<.0001,t);
   const actual=await page.evaluate(()=>window.__raReplay);
   const expected=saved.rows.reduce((a,b)=>Math.abs(a.t-t-saved.sourceStart)<Math.abs(b.t-t-saved.sourceStart)?a:b);
   assert.ok(Math.abs(expected.t-t-saved.sourceStart)<.001,'live sample alignment');
   const delta={fog:Math.abs(actual.fog-expected.fog),exposure:Math.abs(actual.exposure-expected.exposure),fogColor:Math.max(...actual.fogColor.map((x,j)=>Math.abs(x-expected.fogColor[j]))),camera:Math.max(...actual.cam.map((x,j)=>Math.abs(x-expected.cam[j]))),fov:Math.abs(actual.fov-expected.fov)};
   if(expected.city&&actual.city)for(const k of ['wetness','asphalt','reflection','ambient','key','rim','cityTime'])delta[k]=Math.abs(actual.city[k]-expected.city[k]);
   assert.equal(actual.motion.length,expected.motion.length);
   const maxMotion=actual.motion.reduce((m,v,j)=>Math.max(m,Math.abs(v-expected.motion[j])),0);
   if(kind==='snow-summit'||kind==='inferno')assert.ok(maxMotion<=1,kind+' particle sample mismatch '+maxMotion);
   else delta.motion=maxMotion;
   results.push({t,expected:{...expected,motion:expected.motion.slice(0,24)},actual:{...actual,motion:actual.motion.slice(0,24)},delta,maxMotion});
 }
 await page.screenshot({path:'evidence/'+kind+'-replay.png'});
 fs.writeFileSync('evidence/'+kind+'.json',JSON.stringify({results,errors},null,2));
 for(const row of results)for(const [k,v] of Object.entries(row.delta))assert.ok(Number.isFinite(v)&&v<.001,kind+' '+k+' mismatch '+v+' at '+row.t);
 await page.reload();await wait(()=>window.teeterBooted&&window.arena49?.ready?.());
 const pair=await page.evaluate(c=>window.integratedGame.start({...c,artists:['female-puff','korea-hana'].map(artistId=>({artistId,body:50,height:50,face:0,style:0,level:100}))}),config);assert.equal(pair,true,'cross-library artist pair starts');
 await wait(()=>window.integratedGame.hudState().playing&&!window.integratedGame.hudState().intro);
 await page.evaluate(()=>window.integratedGame.stop());
 assert.deepEqual(errors,[]);console.log('PASS sampled live vs fresh replay render state and environmental motion at four seeks',kind);
}finally{await browser.close();}
