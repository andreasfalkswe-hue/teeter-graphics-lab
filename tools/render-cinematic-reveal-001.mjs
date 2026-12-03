import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {chromium} from 'playwright';
const id=process.argv[2];
const worldSources={
 inferno:['environment-lab/inferno-002.html','ec6ac3275fef906bfc2e81fa52123da45c9eb522','const infernoWorld=(()=>{','const worldStart=setInterval'],
 savanna:['environment-lab/savanna-heights-002.html','fcaa9f10bd17c6c609bde8047bae4555468f62fd','const savannaWorld=(()=>{','const worldStart=setInterval'],
 snow:['environment-lab/snow-summit-002.html','949119d28697df65c8bcf6833e5badf4cdc8c761','islandRoot.visible=false;','const snowStart=setInterval']
};
const outdoor={path:'environment-lab/island-play-071d-replay.html',sha:'552070de5f7870da362d8a0e5a94f384c26c039b',env:{weather:'clear',time:'day'}};
const configs={
 inferno:{...outdoor,pair:['male-swept','male-dreads'],yaw:.72,style:0},
 savanna:{...outdoor,pair:['female-puff','female-circus'],yaw:.24,style:1},
 snow:{...outdoor,pair:['male-middle','female-middle'],yaw:-.42,style:2},
 arena:{path:'artist-integration-002-js.html',sha:'9e6008ff49b505e285fcc9b11eb90d6ad3484218',pair:['female-puff','female-circus'],env:{lighting:1},yaw:.28,style:3},
 city:{path:'environment-lab/shibuya-play-071d-replay.html',sha:'20eb4a7927214b8fd27ad5af710c66c0399c6519',pair:['male-dreads','male-swept'],env:{weather:'storm',time:'day'},yaw:-.38,style:4},
 island:{path:'environment-lab/island-play-071d-replay.html',sha:'552070de5f7870da362d8a0e5a94f384c26c039b',pair:['male-middle','female-middle'],env:{weather:'clear',time:'dusk'},yaw:.42,style:5}
};
assert.ok(configs[id]);const cfg=configs[id];
const blob=s=>crypto.createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0').update(s).digest('hex');
function read(path,sha){let s=fs.readFileSync(path,'utf8');if(sha)assert.equal(blob(s),sha,path+' source mismatch');return s;}
function replace(s,a,b){assert.equal(s.split(a).length,2,'Expected one source match: '+a.slice(0,100));return s.replace(a,b);}
const base=read('arena-play-071d-replay.html','48f7f152cc4f5a1e738817614bffcdfbd9e7bf88').split('\n');
const artist=read('artist-integration-002-js.html','9e6008ff49b505e285fcc9b11eb90d6ad3484218').split('\n');
read('menu-lab/artist-system-010.js','286e7b65cc0038e708da2cf1f6b65c3db5a5e86e');
read('menu-lab/artist-system-009.js','8e16cdddd36acfa6691eb725285ce9d4e870b566');
read('menu-lab/artist-system-013.js','3394e015fdfb9844bc4129aae90c17cbb6995d6c');
let html=read(cfg.path,cfg.sha);
// Port exactly the approved Arena artist-only changes into private, in-memory
// film copies of the original outdoor 071D scenes. Never alter game files.
if(id!=='arena'){
 const v=html.split('\n'),city=id==='city';
 const changes=[
 [61,62,61,62,153,174],[74,75,74,75,166,187],[76,77,76,77,168,189],[78,79,78,80,170,191],
 [360,362,361,363,452,473],[378,379,379,380,470,491],[400,401,401,402,492,513],
 [456,458,457,459,548,569],[1004,1005,1005,1006,1096,1117],
 [1015,1016,1016,1017,1111,1128],[1020,1021,1021,1022,1116,1133],
 [1103,1104,1104,1105,1168,1179],[1122,1122,1123,1124,1188,1191],
 [1127,1128,1129,1130,1193,1196],[1157,1158,1159,1160,1223,1226],
 [1159,1160,1161,1162,1225,1228],[1162,1163,1164,1165,1228,1231],
 [1166,1167,1168,1169,1232,1235],[1205,1206,1207,1208,1271,1274]];
 const edits=changes.map(([s,e,t,u,c,i])=>{
  const at=city?c:i;assert.deepEqual(v.slice(at,at+e-s),base.slice(s,e));
  return [at,e-s,artist.slice(t,u).map(l=>l.replaceAll("'./characters/","'../characters/"))];
 });
 const model=city?144:165,frame=city?366:387,menu=city?1107:1124,replay=city?1285:1288;
 assert.equal(v[model],base[52]);edits.push([model,8,artist.slice(52,60)]);
 assert.equal(v[frame],base[274]);edits.push([frame,1,[artist[275]]]);
 const ar=artist[276],extra=ar.slice(ar.indexOf('const air010='),ar.indexOf('try{weatherFrame'));
 let render=replace(v[frame+1],'const restoreCoG=beginCoG071(air);',extra);
 render=replace(render,'finally{restoreCoG();','finally{const gazeError=gaze010.restore();restoreCoG();motion009.restore();if(artistMotionReport)artistMotionReport.gazeRestoreError=gazeError;');
 edits.push([frame+1,1,[render]]);
 assert.equal(v[menu],base[1011]);edits.push([menu,1,[artist[1012]]]);
 const applyOld='apply(v){if(!v||playing)return;menuConfig=structuredClone(v);weather.configure({...v.environment,quality:originalQuality(v.quality)});menuDirty=true;}';
 const applyNew='apply(v){if(!v||playing)return false;const artists=normalizePair(v.artists??initialArtists);if(!artists)return false;menuConfig={...structuredClone(v),artists};weather.configure({...v.environment,quality:originalQuality(v.quality)});menuDirty=true;return true;}';
 edits.push([menu+1,1,[replace(v[menu+1],applyOld,applyNew)]]);
 edits.push([replay,0,[artist[1222]]]);
 const imp=artist[1].slice(artist[1].indexOf('import {artistCatalog'),artist[1].indexOf('import {createPremium')).replace("'./menu-lab/","'../menu-lab/");
 edits.push([1,1,[replace(v[1],"import * as T from 'three';","import * as T from 'three';"+imp)]]);
 for(const [at,n,lines] of edits.sort((a,b)=>b[0]-a[0]))v.splice(at,n,...lines);
 html=v.join('\n');
}
assert.ok(html.includes('beginWaistGaze({bodies')&&html.includes('artistSources=models'));
html=replace(html,"beginWaistGaze} from '","beginWaistGaze,hasHair011,installHair011,hair011Report} from '");
html=replace(html,"artist-system-010.js'","artist-system-013.js'");
html=replace(html,"bodies.push(body);if(profile.variant)installVariantExtras(body,g,scene);else installCharacterHair(body,g);","bodies.push(body);if(hasHair011(body)){scene.updateMatrixWorld(true);if(!installHair011(body,scene))throw Error('Hair 003D attachment failed');}else if(profile.variant)installVariantExtras(body,g,scene);else installCharacterHair(body,g);");

// Propagate the original model-load error to the film preflight immediately.
html=replace(html,"info.textContent='Character load failed: '+e.message;console.error(e);","info.textContent='Character load failed: '+e.message;window.__filmBootError=String(e.stack||e);console.error(e);");
// Port only the original Environment Lab scene construction and tick, not its
// old game snapshot, auto-start, or control UI. Retain the tested 071D film rig.
let worldPath=cfg.path,worldSha=cfg.sha,setup='const cinematicWorld=null;';
if(worldSources[id]){
 const [wp,ws,worldBegin,worldEnd]=worldSources[id];worldPath=wp;worldSha=ws;
const source=read(worldPath,worldSha),start=source.indexOf(worldBegin),end=source.indexOf(worldEnd,start);
assert.ok(start>0&&end>start,'Environment Lab source block missing');
let world=source.slice(start,end);
assert.ok(world.includes('function alpineFrame'));
if(id==='snow')world=replace(world,"snowMode='clear'","snowMode='snow'");
setup=`const cinematicWorld=(()=>{
 for(const [name,value] of [['alpineWeather',`+JSON.stringify(id==='savanna'?'clear':'snow')+`],['alpineCamera','orbit'],['localSnow002','75']]){
  const el=document.createElement('input');el.id=name;el.value=value;el.hidden=true;document.body.append(el);
 }
 `+world+`
 return {tick:alpineFrame,rootName:`+JSON.stringify({inferno:'Inferno',savanna:'Savanna Heights',snow:'Snow Summit'}[id])+`};
})();`;
}
const original=read('hype-arena-005.html','28fcb434752e707c893b3b73fac5a097fa05a9d9');
const control=original.slice(original.indexOf('function hypeControl(dt)'),original.indexOf('function hypeCamera(dt)'));
assert.ok(control.includes('hypeTw')&&control.includes('contactWindow(g)'));
// Deterministic frame-by-frame capture as used in Sound Lab. The real physics
// step runs once per 1/30 s; synthetic controller steers rather than teleporting.
html=replace(html,'function frame(now){requestAnimationFrame(frame);','function frame(now){if(window.__filmManual&&!window.__filmStep)return;if(!window.__filmManual)requestAnimationFrame(frame);');
html=replace(html,'padSample071();let v=playFrame(dt);','padSample071();if(window.__filmManual)hypeControl(dt);let v=playFrame(dt);');
html=replace(html,'r68Capture(now);r.render(scene,camera);','r68Capture(now);if(window.__filmManual){filmInspect();if(window.__filmDraw)r.render(scene,camera);}else r.render(scene,camera);');
const hook=
 'const hypeKind="arena";let hypePlan=[];let hypeActive=false,hypeClock=0,hypePrevCount=0,hypeLandings=[],hypeFlight=-1,hypeSolveAt=-1,hypeCmd=0,hypeTw=0,hypeFailures=0,hypeLastForward=false,hypeLastTransfer=false,hypeComplete=false,hypeStretchPeak=0;'+control+
 String.raw`
 let filmClock=0,filmFrame=0,filmChecks=0,filmSamples=0,filmHair=[],filmCamera=[],filmTarget=null;
 const filmVec=new T.Vector3(),filmPt=new T.Vector3();
 function filmInspect(){
  if(!hypeActive)return;
  // Same renderer and 100% quality. No post effects, captions, UI or fake models.
  if(cinematicWorld){islandRoot.visible=false;cinematicWorld.tick(1/30,filmClock);
   if(!scene.getObjectByName(cinematicWorld.rootName)?.visible)throw Error('Missing Environment Lab scenery');}
  scene.updateMatrixWorld(true);
  const t=(filmFrame-1)/30,style=FILM_STYLE;
  const ease=(a,b,x)=>{const u=T.MathUtils.clamp((x-a)/(b-a),0,1);return u*u*(3-2*u);};
  const u=game.phase==='air'?game.t/game.duration:0;
  const subject=style===1?bodies.find(b=>b.profile.id==='female-circus'):bodies[style===0?0:game.phase==='air'?game.j:0];
  const head=subject.rest.find(([o])=>/^head$/i.test(o.name))?.[0];
  if(!head)throw Error('Missing portrait head');
  const hp=head.getWorldPosition(new T.Vector3()),close=hp.clone().add(new T.Vector3(0,-.32,0));
  const wide=new T.Vector3(0,3.8,0);
  // Real camera travel, not sped-up gameplay. Use broad arcs and eased entry/exit.
  const orbit=[2.45,2.1,2.75,1.95,2.55,2.35][style];
  let yaw=[1.05,-.65,-1.1,.95,-.8,.65][style]+orbit*ease(0,5.1,t)*(style===3||style===5?-1:1);
  let pull=style===0?ease(.25,1.6,t):style===2?1-.62*ease(2.4,4.7,t):style===3?.85-.46*ease(1.0,3.0,t):style===4?1-.62*ease(2.4,4.2,t):style===5?.48+.52*ease(.2,2.2,t):1-.92*ease(2.2,4.3,t);
  // Close on the Circus artist during her final high straight jump. The edit
  // ends at a sampled apex; physics still runs and lands in the validation.
  if(style===1){yaw=-.75+1.15*ease(0,4.6,t);}
  const dist=T.MathUtils.lerp(style===1?2.45:3.1,style===2||style===5?15.3:12.8,pull);
  const desired=close.clone().lerp(wide,pull);if(!filmTarget)filmTarget=desired.clone();else filmTarget.lerp(desired,pull<.23?.55:.22);const target=filmTarget.clone();
  const lift=T.MathUtils.lerp(.18,style===2||style===5?6.2:2.6,pull);
  camera.fov=T.MathUtils.lerp(39,59,pull);camera.updateProjectionMatrix();
  camera.position.set(target.x+Math.sin(yaw)*dist,target.y+lift,target.z+Math.cos(yaw)*dist);
  camera.lookAt(target);camera.updateMatrixWorld(true);
  const pHead=hp.clone().project(camera);
  if(!pHead.toArray().every(Number.isFinite))throw Error('Nonfinite head projection');
  if(pull<.23&&(Math.abs(pHead.x)>.92||Math.abs(pHead.y)>.92||pHead.z>1||pHead.z< -1))throw Error('Portrait head out of view');
  filmCamera.push({frame:filmFrame,position:camera.position.toArray(),target:target.toArray(),fov:camera.fov,pull,yaw,head:pHead.toArray(),subject:subject.profile.id,phase:game.phase,flight:game.count,progress:u});
  scene.updateMatrixWorld(true);
  for(const body of bodies){
   if(!body.valid)throw Error('Missing real artist rig');
   body.pivot.updateWorldMatrix(true,true);
   const p=body.pivot.getWorldPosition(filmVec);
   if(!p.toArray().every(Number.isFinite)||p.length()>20)throw Error('Invalid artist root');
   for(const [bone] of body.rest){if(!bone.matrixWorld.elements.every(Number.isFinite))throw Error('Nonfinite bone '+bone.name);}
   body.pivot.traverse(o=>{
    if(!o.isMesh||!o.visible||!o.geometry?.attributes?.position)return;
    const pos=o.geometry.attributes.position;
    for(let i=0;i<pos.count;i+=Math.max(1,Math.floor(pos.count/16))){
     o.getVertexPosition(i,filmPt);filmPt.applyMatrix4(o.matrixWorld);
     if(!filmPt.toArray().every(Number.isFinite)||filmPt.length()>35)throw Error('Invalid posed vertex '+o.name+' '+filmFrame);
     filmSamples++;
    }
   });
  }
  if(!Number.isFinite(game.duration)||!Number.isFinite(game.rot)||!Number.isFinite(game.tw))throw Error('Invalid flight state');
  if(r.getContext().isContextLost())throw Error('WebGL context lost');
  filmChecks++;
 }
 window.artistFilm={
  begin(config,plan){
   if(!window.integratedGame.start(config))throw Error('Cannot start film');
   window.__filmManual=true;filmClock=performance.now();previous=filmClock;
   Object.defineProperty(performance,'now',{configurable:true,value:()=>filmClock});
   introStart=-1;countdown.style.display='none';nextHint.style.display='none';
   // Crucial QA005 fix: the initial synthetic press must have a finite duration.
   Object.assign(game,{j:1,phase:'press',t:.19,duration:.78+1.57,angle:limit,rot:0,tw:0,count:0,quality:1,energy:1,streak:8,landFlip:0,landTwist:0,pressAt:filmClock,launchAt:filmClock,nextSide:null,transfer:false});
   if(typeof presentationMix!=='undefined'){presentationFrom=presentationTo=presentationMix=1;presentationStart=filmClock-4000;}for(let n=0;n<100;n++)weather.tick(.1);
   filmHair=bodies.map(body=>{
    const report=hair011Report(body);
    const expected=({'male-middle':'man-bun','male-swept':'anime-sweep'})[body.profile.id]??null;
    if(report.style!==expected||!report.finite)throw Error('003D hair style mismatch');
    if(expected&&(!report.fit||report.meshes<2||report.triangles<100||report.fit.hits<10||report.fit.blonde!==(expected==='anime-sweep')))throw Error('003D hair fit missing');
    return {id:body.profile.id,...report};
   });
   hypePlan=plan;hypeActive=true;
   return window.integratedGame.artist009();
  },
  step(draw){filmFrame++;const slow=FILM_HERO&&game.count===1&&game.phase==='air'&&game.t/game.duration>.29&&game.t/game.duration<.68?.42:1;filmClock+=1000/30*slow;window.__filmDraw=draw;window.__filmStep=true;
    try{frame(filmClock)}finally{window.__filmStep=false}
    return {frame:filmFrame,phase:game.phase,count:game.count,energy:game.energy,landings:hypeLandings.slice(),checks:filmChecks,samples:filmSamples,hair:filmHair,camera:filmCamera.at(-1),canvas:[r.domElement.width,r.domElement.height],pair:window.integratedGame.artist009().pair,quality:menuConfig.quality,weather:weather.report()};
  }
 };
`;
html=replace(html,'</script></html>',setup+hook.replace('FILM_STYLE',String(cfg.style)).replace('FILM_HERO',String(id==='savanna'))+'</script></html>');
fs.mkdirSync('frames',{recursive:true});
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
const config={mode:'free',quality:100,gameplayCamera:'dynamic',sfx:false,sfxVolume:0,replay:false,artists:cfg.pair.map(artistId=>({artistId,body:50,height:50,face:0,style:0,level:100})),environment:cfg.env};
// Each scene has a distinct trick brief. Tuples: flips, twists, forward, overjump.
const P={
 inferno:[[[2,3,0,0],[1,0,0,0]],[[2,2,0,0],[1,0,1,0]]],
 arena:[[[1,1,0,0],[.5,0,0,0]],[[1,0,1,0],[.5,0,0,0]],[[0,0,0,0],[.5,0,0,0]]],
 city:[[[0,0,0,1],[1,1,0,0]],[[0,0,0,1],[1,0,0,0]]],
 snow:[[[1,0,1,0],[2,0,0,0]],[[1,0,0,0],[2,0,0,0]]],
 island:[[[2,1,0,1],[0,0,0,0]],[[1,0,0,1],[0,0,0,0]],[[0,0,0,1],[2,0,0,0]]],
 savanna:[[[1,1,0,0],[0,0,0,0]],[[1,0,0,0],[0,0,0,0]]]
};
const plans=P[id].map(p=>[...p,[0,0,0,0],[1,0,0,0]]);
async function open(plan){
 const page=await browser.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>{errors.push(String(e));console.log('PAGE ERROR',String(e))});page.on('console',m=>{if(m.type()==='error')console.log('BROWSER ERROR',m.text());});
 await page.route('**/'+cfg.path+'*',route=>route.fulfill({status:200,contentType:'text/html; charset=utf-8',body:html}));
 await page.goto('http://127.0.0.1:8765/'+cfg.path+'?a='+cfg.pair[0]+'&b='+cfg.pair[1],{timeout:90000});
 try{
  await page.waitForFunction(()=>window.__filmBootError||(window.arena49?.ready()&&window.artistFilm&&window.teeterBooted),{},{timeout:120000});
  const bootError=await page.evaluate(()=>window.__filmBootError||null);
  if(bootError)throw Error(bootError);
 }catch(e){const diagnostic=await page.evaluate(()=>({bootError:window.__filmBootError,ready:window.arena49?.ready(),booted:window.teeterBooted,film:!!window.artistFilm,info:document.querySelector('#info')?.textContent})).catch(()=>null);console.log('BOOT DIAGNOSTIC',JSON.stringify({diagnostic,errors}));await page.close();throw Error('FILM_BOOT: '+String(e));}
 await page.addStyleTag({content:'body > :not(canvas):not(script):not(style),body > :not(canvas):not(script):not(style) *{visibility:hidden!important;pointer-events:none!important}'});
 const s=await page.evaluate(({config,plan})=>window.artistFilm.begin(config,plan),{config,plan});
 assert.deepEqual(s.artists.map(a=>a.id),cfg.pair);return {page,errors};
}
function match(l,p){return Math.abs(l.flips-p[0])<.20&&Math.abs(Math.abs(l.twists)-p[1])<.25&&l.forward===!!p[2]&&l.transfer===!!p[3];}
function valid(s,plan){
 if(s.count!==2||s.landings.length!==2||!match(s.landings[0],plan[0]))return false;
 if(id==='arena')return s.phase==='failure'&&s.landings[1].phase==='failure';
 return s.phase==='press'&&s.landings.every((l,i)=>match(l,plan[i]));
}
const attempts=[];
try{
 let selection;
 for(const plan of plans){
  let page;
  try{
   const o=await open(plan);page=o.page;let best=null;
   for(let i=0;i<(id==='savanna'?240:205);i++){
    const s=await page.evaluate(()=>window.artistFilm.step(false));
    if((s.phase==='failure'&&id!=='arena')||o.errors.length)break;
    if(i>=110&&i<=(id==='savanna'?235:200)&&valid(s,plan)&&(!best||Math.abs(s.frame-(id==='arena'?180:id==='savanna'?215:160))<Math.abs(best.frame-(id==='arena'?180:id==='savanna'?215:160))))best=s;
   }
   attempts.push({plan,best,errors:o.errors});
   if(best){selection={plan,frames:best.frame,state:best};break;}
  }catch(e){attempts.push({plan,error:String(e)});console.log(String(e));if(String(e).includes('FILM_BOOT:'))break;}
  finally{if(page)await page.close();}
 }
 fs.writeFileSync('preflight.json',JSON.stringify(attempts,null,2));assert.ok(selection,'No validated scene-specific cinematic series');
 const {page,errors}=await open(selection.plan);const cdp=await page.context().newCDPSession(page);
 const hashes=[],cameraSamples=[];let state,heroApex=null;
 for(let i=0;i<selection.frames;i++){
  state=await page.evaluate(()=>window.artistFilm.step(true));
  if(id!=='arena')assert.notEqual(state.phase,'failure');assert.deepEqual(state.canvas,[1080,1920]);assert.equal(state.quality,100);
  const result=await cdp.send('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false});
  const bytes=Buffer.from(result.data,'base64');assert.ok(bytes.length>10000);
  fs.writeFileSync('frames/'+String(i).padStart(4,'0')+'.png',bytes);
  if(id==='savanna'&&state.camera.subject==='female-circus'&&state.camera.flight===1&&state.camera.phase==='air'&&Math.abs(state.camera.progress-.60)<(heroApex?heroApex.error:1))heroApex={frame:i,error:Math.abs(state.camera.progress-.60)};
  if(i%15===0||i===selection.frames-1){cameraSamples.push(state.camera);hashes.push(crypto.createHash('sha256').update(bytes).digest('hex'));console.log(id,i,state.count,state.phase);}
 }
 assert.ok(valid(state,selection.plan));if(id==='city')assert.ok(state.weather.timeMode==='day'&&state.weather.weatherMode==='storm'&&state.weather.nightBlend<.05,'Shibuya must be storm/day');assert.equal(state.checks,selection.frames);assert.ok(state.samples>0);assert.deepEqual(errors,[]);assert.ok(new Set(hashes).size>=8);assert.ok(Math.max(...cameraSamples.map(c=>c.yaw))-Math.min(...cameraSamples.map(c=>c.yaw))>1,'Camera did not orbit');if(id==='savanna')assert.ok(heroApex&&heroApex.error<.04,'Missing Circus apex');assert.deepEqual(state.hair,selection.state.hair);
 fs.writeFileSync('capture.json',JSON.stringify({id,pair:cfg.pair,environment:cfg.env,source:cfg.path,sourceBlob:cfg.sha,artistBlob:'9e6008ff49b505e285fcc9b11eb90d6ad3484218',hairLock:'003D',hairBlob:'3394e015fdfb9844bc4129aae90c17cbb6995d6c',worldPath,worldBlob:worldSha,heroApex,frames:selection.frames,fps:30,quality:100,state,plan:selection.plan,hashes,cameraSamples,visualApproval:'pending'},null,2));
 await page.close();

}finally{await browser.close();}
