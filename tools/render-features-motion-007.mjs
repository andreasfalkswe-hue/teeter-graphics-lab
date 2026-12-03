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
 savanna:{...outdoor,pair:['male-swept','female-circus'],yaw:0,style:1},
 snow:{...outdoor,pair:['male-dreads','female-puff'],yaw:0,style:2},
 arena:{path:'artist-integration-002-js.html',sha:'9e6008ff49b505e285fcc9b11eb90d6ad3484218',pair:['female-puff','female-circus'],env:{lighting:1},yaw:.28,style:3},
 city:{path:'environment-lab/shibuya-play-071d-replay.html',sha:'20eb4a7927214b8fd27ad5af710c66c0399c6519',pair:['male-dreads','male-swept'],env:{weather:'storm',time:'day'},yaw:-.38,style:4},
 island:{path:'environment-lab/island-play-071d-replay.html',sha:'552070de5f7870da362d8a0e5a94f384c26c039b',pair:['male-middle','female-middle'],env:{weather:'clear',time:'day'},yaw:0,style:5}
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
if(id==='snow')world=replace(world,"snowMode='clear'","snowMode='storm'");
setup=`const cinematicWorld=(()=>{
 for(const [name,value] of [['alpineWeather',`+JSON.stringify(id==='savanna'?'snow':'storm')+`],['alpineCamera','orbit'],['localSnow002','100']]){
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
  if(cinematicWorld){islandRoot.visible=false;cinematicWorld.tick(1/60,filmClock);
   if(!scene.getObjectByName(cinematicWorld.rootName)?.visible)throw Error('Missing Environment Lab scenery');}
  scene.updateMatrixWorld(true);
  const t=(filmFrame-1)/60,style=FILM_STYLE;
  const ease=(a,b,x)=>{const u=T.MathUtils.clamp((x-a)/(b-a),0,1);return u*u*(3-2*u);};
  const u=game.phase==='air'?game.t/game.duration:0;
  const subject=bodies[game.phase==='air'?game.j:0];
  const head=subject.rest.find(([o])=>/^head$/i.test(o.name))?.[0];
  if(!head)throw Error('Missing portrait head');
  const hp=head.getWorldPosition(new T.Vector3()),close=hp.clone().add(new T.Vector3(0,-.32,0));
  const wide=new T.Vector3(0,3.8,0);
  // Fixed heading along -Z. Fly forward over Snow and Savanna; descend toward
  // Castaway without passing the artists. No orbit and no gameplay-camera changes.
  const island=style===5;
  const q0=T.MathUtils.clamp(t/5.15,0,1);const q=island?1-Math.pow(1-q0,1.35):q0;
  const x=island?1.1:0.6;
  const z=island?T.MathUtils.lerp(42,9.3,q):T.MathUtils.lerp(34,-12,q);
  const y=island?T.MathUtils.lerp(17,5.2,ease(0,1,q)):T.MathUtils.lerp(style===2?13:12,10,q);
  const target=new T.Vector3(x*.25,island?T.MathUtils.lerp(1.0,2.1,q):2.4,island?0:z-12);
  const yaw=0,pull=1;
  camera.fov=island?T.MathUtils.lerp(57,48,q):62;camera.far=350;camera.updateProjectionMatrix();
  camera.position.set(x,y,z);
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
 
 let revealRig=null;
 function revealStep(frameNumber){
  if(!revealRig){
   const male=bodies.find(b=>b.profile.id==='male-middle');
   if(!male)throw Error('Missing original man');
   const head=male.rest.find(([b])=>/^head$/i.test(b.name))?.[0];
   if(!head)throw Error('Missing head');
   const headset=new T.Group();headset.name='TEETER film VR visor prototype';
   const shell=new T.MeshStandardMaterial({color:0xf4f3ef,metalness:.18,roughness:.27});
   const glass=new T.MeshStandardMaterial({color:0x111f2c,metalness:.38,roughness:.16,emissive:0x234663,emissiveIntensity:.04});
   const strap=new T.MeshStandardMaterial({color:0xe6e9e9,roughness:.68});
   const rim=new T.MeshStandardMaterial({color:0xc9dce6,metalness:.25,roughness:.22,emissive:0x86d6ff,emissiveIntensity:0});
   function rounded(w,h,d,r){
     const x=-w/2,y=-h/2,sh=new T.Shape();
     sh.moveTo(x+r,y);sh.lineTo(x+w-r,y);sh.quadraticCurveTo(x+w,y,x+w,y+r);sh.lineTo(x+w,y+h-r);sh.quadraticCurveTo(x+w,y+h,x+w-r,y+h);sh.lineTo(x+r,y+h);sh.quadraticCurveTo(x,y+h,x,y+h-r);sh.lineTo(x,y+r);sh.quadraticCurveTo(x,y,x+r,y);
     const geo=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelThickness:.004,bevelSize:.004,bevelSegments:3,steps:1,curveSegments:12});geo.translate(0,0,-d/2);return geo;
   }
   const add=(g,m,x,y,z)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;headset.add(o);return o;};
   add(rounded(.211,.111,.065,.032),shell,0,0,0);
   add(rounded(.188,.082,.009,.025),rim,0,0,.039);
   add(rounded(.179,.073,.012,.024),glass,0,0,.047);
   for(const side of [-1,1]){add(rounded(.014,.029,.145,.006),strap,side*.102,0,-.055);}
   add(rounded(.196,.026,.014,.009),strap,0,0,-.127);
   headset.userData.glass=glass;headset.userData.rim=rim;
   scene.add(headset);
   revealRig={male,head,headset,angle:board.rotation.z,camera:camera.position.clone(),cameraQ:camera.quaternion.clone(),fov:camera.fov,target:new T.Vector3(...filmCamera.at(-1).target),pose:bodies.map(b=>({pos:b.pivot.parent.position.clone(),q:b.pivot.parent.quaternion.clone(),pivot:b.pivot.quaternion.clone(),bones:b.rest.map(([bone])=>bone.quaternion.clone()),modelY:b.model.position.y,modelZ:b.model.position.z}))};
  }
  const {male,head,headset}=revealRig,t=frameNumber/60,stop=smooth(t/.68);
  const angle=revealRig.angle*(1-stop);bend=[0,0];flexRing.fill(0);updateBoard(angle);
  for(let i=0;i<2;i++){
   const body=bodies[i],g=body.pivot.parent;
   g.position.copy(foot(i===0?-L:L,angle,0));g.rotation.set(0,i===0?Math.PI/2:-Math.PI/2,0);
   body.pivot.quaternion.identity();pose(body,.03,.06,.075,.18,0,true);const start=revealRig.pose[i];g.position.lerp(start.pos,1-stop);g.quaternion.slerp(start.q,1-stop);body.pivot.quaternion.slerp(start.pivot,1-stop);for(let n=0;n<body.rest.length;n++)body.rest[n][0].quaternion.slerp(start.bones[n],1-stop);body.model.position.y=T.MathUtils.lerp(start.modelY,body.model.position.y,stop);body.model.position.z=T.MathUtils.lerp(start.modelZ,body.model.position.z,stop);body.model.updateWorldMatrix(true,true);
  }
  male.model.updateWorldMatrix(true,true);
  const root=male.pivot.parent,orient=root.getWorldQuaternion(new T.Quaternion());
  const h=head.getWorldPosition(new T.Vector3());
  const lift=smooth((t-.48)/1.45);
  const pos=h.clone().add(new T.Vector3(0,T.MathUtils.lerp(-.35,.067,lift),T.MathUtils.lerp(.34,.145,lift)).applyQuaternion(orient));
  headset.position.copy(pos);headset.quaternion.copy(orient);headset.visible=t>.20;const active=smooth((t-1.72)/.48);headset.userData.rim.emissiveIntensity=.9*active;headset.userData.glass.emissiveIntensity=.04+.48*active;
  const hold=smooth((t-.18)/.48)*(1-smooth((t-2.20)/.82));const contact=[];
  for(let i=0;i<2;i++){
   const l=male.limbs[i];const shoulderInVisor=l.arm.getWorldPosition(new T.Vector3()).sub(h).applyQuaternion(orient.clone().invert());const side=shoulderInVisor.x>=0?1:-1;
   const local=b=>male.pivot.worldToLocal(b.getWorldPosition(new T.Vector3()));
   const S=local(l.arm),E=local(l.fore),W=local(l.hand);
   const goal=male.pivot.worldToLocal(pos.clone().add(new T.Vector3(side*.148,-.064,.014).applyQuaternion(orient)));
   const target=W.clone().lerp(goal,hold);
   const A=S.distanceTo(E),B=E.distanceTo(W),axis=target.sub(S),d=T.MathUtils.clamp(axis.length(),Math.abs(A-B)+.001,A+B-.001);axis.normalize();
   const along=(A*A-B*B+d*d)/(2*d),height=Math.sqrt(Math.max(0,A*A-along*along));
   const pole=new T.Vector3(side*.85,-1,.12);pole.addScaledVector(axis,-pole.dot(axis)).normalize();
   const elbow=S.clone().addScaledVector(axis,along).addScaledVector(pole,height);
   aim(male,l.arm,l.fore,elbow.sub(S).normalize());male.model.updateWorldMatrix(true,true);
   aim(male,l.fore,l.hand,S.clone().addScaledVector(axis,d).sub(local(l.fore)).normalize());
   male.model.updateWorldMatrix(true,true);
   // Orient the actual wrist toward the lower outside rim; keep the palm and
   // fingers outside the shell rather than merging both hands above the visor.
   const fingers=l.hand.children.filter(b=>b.isBone);
   if(fingers.length){
    const wrist=l.hand.getWorldPosition(new T.Vector3()),tip=fingers.reduce((v,b)=>v.add(b.getWorldPosition(new T.Vector3())),new T.Vector3()).multiplyScalar(1/fingers.length);
    const current=tip.sub(wrist).normalize();
    const desired=new T.Vector3(-side*.28,.84,.42).normalize().applyQuaternion(orient);
    if(current.lengthSq()>.5){const delta=new T.Quaternion().setFromUnitVectors(current,desired);const pq=l.hand.parent.getWorldQuaternion(new T.Quaternion());const localDelta=pq.clone().invert().multiply(delta).multiply(pq);l.hand.quaternion.premultiply(new T.Quaternion().slerp(localDelta,hold));}
   }
   male.model.updateWorldMatrix(true,true);
   const actual=l.hand.getWorldPosition(new T.Vector3()).sub(pos).applyQuaternion(orient.clone().invert());contact.push({side,wrist:actual.toArray(),targetError:local(l.hand).distanceTo(goal)});

  }
  const close=smooth(t/2.15),target=h.clone().add(new T.Vector3(0,-.12,0));
  const dest=h.clone().add(new T.Vector3(.22,.15,2.05).applyQuaternion(orient));
  const approach=smooth((t-2.85)/.95);const near=pos.clone().add(new T.Vector3(0,0,.23).applyQuaternion(orient));camera.position.copy(revealRig.camera).lerp(dest,close).lerp(near,approach);
  camera.lookAt(revealRig.target.clone().lerp(target,close).lerp(pos,approach));camera.quaternion.slerp(revealRig.cameraQ,1-smooth(t/.5));camera.fov=T.MathUtils.lerp(revealRig.fov,39,close);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
  weather.tick(1/60);scene.updateMatrixWorld(true);r.render(scene,camera);
  const projected=pos.clone().project(camera);
  if(!projected.toArray().every(Number.isFinite)||r.getContext().isContextLost())throw Error('Invalid VR render');
  return {frame:frameNumber,artist:male.profile.id,vis:projected.toArray(),lift,hold,angle,contact};
 }
 window.artistFilm={
  revealStep,
  begin(config,plan){
   if(!window.integratedGame.start(config))throw Error('Cannot start film');
   window.__filmManual=true;filmClock=performance.now();previous=filmClock;
   Object.defineProperty(performance,'now',{configurable:true,value:()=>filmClock});
   introStart=-1;countdown.style.display='none';nextHint.style.display='none';
   // Crucial QA005 fix: the initial synthetic press must have a finite duration.
   Object.assign(game,{j:1,phase:'press',t:.19,duration:.78+1.57,angle:limit,rot:0,tw:0,count:0,quality:1,energy:1,streak:8,landFlip:0,landTwist:0,pressAt:filmClock,launchAt:filmClock,nextSide:null,transfer:false});
   if(typeof presentationMix!=='undefined'){presentationFrom=presentationTo=presentationMix=1;presentationStart=filmClock-4000;}for(let n=0;n<100;n++){weather.tick(.1);if(cinematicWorld)cinematicWorld.tick(.1,filmClock);}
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
  step(draw){filmFrame++;const slow=FILM_HERO&&game.count===1&&game.phase==='air'&&game.t/game.duration>.29&&game.t/game.duration<.68?.8:1;filmClock+=1000/60*slow;window.__filmDraw=draw;window.__filmStep=true;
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
 snow:[[[3,0,0,0],[4,0,0,0]],[[4,0,0,0],[3,0,0,0]],[[3,0,0,0],[3,0,0,0]],[[3,0,0,0],[2,0,0,0]],[[2,0,0,0],[2,0,0,0]],[[1,0,1,0],[2,0,0,0]]],
 island:[[[2,1,0,1],[0,0,0,0]],[[1,0,0,1],[0,0,0,0]],[[0,0,0,1],[2,0,0,0]]],
 savanna:[[[0,0,0,1],[1,0,0,0]],[[1,0,0,0],[0,0,0,1]],[[1,0,0,0],[0,0,0,0]]]
};
const plans=P[id].slice(0,1).map(p=>[...p,[0,0,0,0],[1,0,0,0]]);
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
   for(let i=0;i<(id==='savanna'?480:410);i++){
    const s=await page.evaluate(()=>window.artistFilm.step(false));
    if((s.phase==='failure'&&id!=='arena')||o.errors.length)break;
    if(i>=220&&i<=(id==='savanna'?470:400)&&valid(s,plan)&&(!best||Math.abs(s.frame-(id==='island'?302:320))<Math.abs(best.frame-(id==='island'?302:320))))best=s;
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
  const result=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:96,fromSurface:true,captureBeyondViewport:false});
  const bytes=Buffer.from(result.data,'base64');assert.ok(bytes.length>2000);
  fs.writeFileSync('frames/'+String(i).padStart(4,'0')+'.jpg',bytes);
  if(id==='savanna'&&state.camera.subject==='female-circus'&&state.camera.flight===1&&state.camera.phase==='air'&&Math.abs(state.camera.progress-.60)<(heroApex?heroApex.error:1))heroApex={frame:i,error:Math.abs(state.camera.progress-.60)};
  if(i%15===0||i===selection.frames-1){cameraSamples.push(state.camera);hashes.push(crypto.createHash('sha256').update(bytes).digest('hex'));console.log(id,i,state.count,state.phase);}
 }
 assert.ok(valid(state,selection.plan));if(id==='city')assert.ok(state.weather.timeMode==='day'&&state.weather.weatherMode==='storm'&&state.weather.nightBlend<.05,'Shibuya must be storm/day');assert.equal(state.checks,selection.frames);assert.ok(state.samples>0);assert.deepEqual(errors,[]);assert.ok(new Set(hashes).size>=8);assert.ok(cameraSamples.every((c,i)=>!i||c.position[2]<=cameraSamples[i-1].position[2]+.001),'Camera reversed');assert.ok(cameraSamples[0].position[2]-cameraSamples.at(-1).position[2]>20,'Insufficient forward travel');assert.deepEqual(state.hair,selection.state.hair);
 const reveal=[];
 if(id==='island'){
 fs.mkdirSync('reveal-frames',{recursive:true});
 for(let i=0;i<240;i++){
  const state=await page.evaluate(i=>window.artistFilm.revealStep(i),i);
  const shot=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:96,fromSurface:true,captureBeyondViewport:false});
  fs.writeFileSync('reveal-frames/'+String(i).padStart(4,'0')+'.jpg',Buffer.from(shot.data,'base64'));
  if(i%10===0||i===239)reveal.push(state);
 }
 assert.equal(reveal.at(-1).artist,'male-middle');assert.ok(reveal.at(-1).lift>.99&&Math.abs(reveal.at(-1).angle)<.001);assert.ok(Math.abs(reveal.at(-1).vis[0])<.95&&Math.abs(reveal.at(-1).vis[1])<.95);
 fs.writeFileSync('reveal.json',JSON.stringify(reveal,null,2));
 }
 fs.writeFileSync('capture.json',JSON.stringify({id,pair:cfg.pair,environment:cfg.env,source:cfg.path,sourceBlob:cfg.sha,artistBlob:'9e6008ff49b505e285fcc9b11eb90d6ad3484218',hairLock:'003D',hairBlob:'3394e015fdfb9844bc4129aae90c17cbb6995d6c',worldPath,worldBlob:worldSha,heroApex,frames:selection.frames,fps:60,quality:100,state,plan:selection.plan,hashes,cameraSamples,visualApproval:'pending'},null,2));
 await page.close();

}finally{await browser.close();}
