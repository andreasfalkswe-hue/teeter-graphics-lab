import fs from 'node:fs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {execFileSync,spawnSync} from 'node:child_process';
const spec=JSON.parse(process.env.QA_SPEC);
const {file,kind,quality=100,seconds,frames=seconds*30}=spec;
// Run the preserved original as an explicit negative control and the actual new versioned source as the candidate.
if(kind!=='game'&&!process.env.QA_VARIANT){
 const variants=['original','candidate']; const outcomes=[];
 for(const variant of variants){
  const child=spawnSync(process.execPath,[new URL(import.meta.url).pathname],{stdio:'inherit',env:{...process.env,QA_VARIANT:variant}});
  outcomes.push({variant,status:child.status,signal:child.signal,error:child.error?.message??null});
 }
 fs.mkdirSync('evidence/'+spec.id,{recursive:true});
 fs.writeFileSync('evidence/'+spec.id+'/variant-comparison.json',JSON.stringify(outcomes,null,2));
 console.log('QA005 original-negative/candidate-positive comparison',JSON.stringify(outcomes));
 process.exit(outcomes.every(x=>x.status===0)?0:1);
}
const variant=process.env.QA_VARIANT||'game';
assert.ok(kind==='game'?variant==='game':['original','candidate'].includes(variant),'Invalid QA variant');
const out='evidence/'+spec.id+(variant==='candidate'?'/candidate':'');
fs.mkdirSync(out+'/raw',{recursive:true});
const original=fs.readFileSync(file,'utf8');
const originalSha=execFileSync('git',['hash-object',file],{encoding:'utf8'}).trim();
assert.equal(originalSha,spec.sha,'Protected source mismatch');
const renderFile=variant==='candidate'?file.replace(/\.html$/,'-qa005.html'):file;
const source=fs.readFileSync(renderFile,'utf8');
const sha=execFileSync('git',['hash-object',renderFile],{encoding:'utf8'}).trim();
if(variant==='candidate'){
 const from="phase:'press',t:.19,angle:limit,rot:0,tw:0,count:0,quality:1,energy:1,streak:8",to="phase:'press',t:.19,duration:.78+1.57,angle:limit,rot:0,tw:0,count:0,quality:1,energy:1,streak:8";
 assert.equal(original.split(from).length,2,'Unique correction anchor');
 assert.equal(source,original.replace(from,to),'Candidate must contain exactly the validated duration correction');
}
const moon=JSON.parse(fs.readFileSync('teeter-moon-005-render.json','utf8'));
const originalHype=fs.readFileSync('hype-arena-005.html','utf8');
const driver=originalHype.slice(originalHype.indexOf('function hypeControl(dt)'),originalHype.indexOf('function hypeCamera(dt)'));
assert.ok(driver.startsWith('function hypeControl(dt)')&&driver.length>1000);
const declarations=originalHype.match(/let hypeActive=false[^\n]+;/)[0];
// Adaptive inputs at launch boundary; use straight recovery jumps to rebuild energy.
const plan=Array.from({length:1000},()=>[0,0,0,0]);
let code=source;
function replaceOnce(a,b){assert.equal(code.split(a).length,2,'Unique insertion point: '+a.slice(0,100));code=code.replace(a,b);}
if(kind==='game'){
 replaceOnce('function frame(now){requestAnimationFrame(frame);','function frame(now){if(window.__headQaManual&&!window.__headQaStepping)return;if(!window.__headQaManual)requestAnimationFrame(frame);');
 replaceOnce('function playFrame(dt){','function playFrame(dt){if(window.__headQaManual){qaChooseInput();hypeControl(dt);}');
} else if(kind==='moon'){
 replaceOnce('[[2,1,0,0],[1,0,1,0],[2,2,0,1]]',JSON.stringify(moon.checks.plan));
 replaceOnce("gameplayCamera:'dynamic'","gameplayCamera:'orbit'");
}
const adaptiveDriver=`
function qaChooseInput(){
 const g=game;if(!g)return;
 if(g.phase==='wait'||g.phase==='settling'||g.phase==='drive'){hypePlan[g.count]=[0,0,0,0];return;}
 if(g.phase!=='press')return;
 const next=bodies[1-g.j]?.profile.sex;
 const progress=qaStats[next];
 const count=qaFlight.size;
 const win=qaWindows[Math.floor((qaStep-1)/900)]||{};
 const needsCoverage=(win[next]||0)<35;
 const energyAfter=Math.min(1,Math.max(0,g.energy+.105-.22*(1-g.quality)));
 // Known double-back/single-twist pattern at high energy; alternate via native launch.
 hypePlan[g.count]=energyAfter>=.98&&!needsCoverage&&(!progress||progress.maxFlip<=Math.PI||progress.maxTwist<=Math.PI||count%5===0)?[2,1,0,0]:[0,0,0,0];
}
`;
const instrumentation="\nlet qaEnabled=false,qaStep=0,qaDraws=0,qaCapture=false,qaPNG=null,qaSamples=0,qaFlight=new Set(),qaPhases={},qaFaults=[],qaFaultCount=0,qaHeads=new Map(),qaLast=new Map(),qaStats={},qaDrawMissing=0,qaFaultTypes={},qaWindows={},qaClock=null;\nfunction qaFault(type,sex,details={}){qaFaultCount++;qaFaultTypes[type]=(qaFaultTypes[type]||0)+1;if(qaFaults.length<100)qaFaults.push({frame:qaStep,sec:qaStep/30,type,sex,...details});}\nfunction qaVisible(o){for(let p=o;p;p=p.parent)if(!p.visible)return false;return true;}\nfunction qaInitHead(body){\n const head=body.rest.find(([b])=>/^head$/i.test(b.name))?.[0]??body.rest.find(([b])=>/head$/i.test(b.name))?.[0];\n const skin=body.model.getObjectsByProperty('isSkinnedMesh',true).filter(m=>m.userData.visibleSkin);\n if(!head||!skin.length){qaFault('missing head bone or exposed-skin mesh',body.profile.sex);return null;}\n const groups=[];\n for(const m of skin){\n  const indices=m.geometry.attributes.skinIndex,weights=m.geometry.attributes.skinWeight;\n  if(!indices||!weights)continue;\n  const hidx=m.skeleton.bones.indexOf(head);\n  if(hidx<0)continue;\n  const found=[];for(let i=0;i<indices.count;i++){let w=0;for(let k=0;k<4;k++)if(indices.getComponent(i,k)===hidx)w+=weights.getComponent(i,k);if(w>=.55)found.push(i);}\n  if(found.length>=3){const picked=Array.from({length:Math.min(48,found.length)},(_,i)=>found[Math.floor(i*found.length/Math.min(48,found.length))]);const set=new Set(found),ix=m.geometry.index,n=ix?ix.count:indices.count;let first=Infinity,last=-1,triangles=0;for(let j=0;j+2<n;j+=3){let count=0;for(let k=0;k<3;k++)if(set.has(ix?ix.getX(j+k):j+k))count++;if(count===3){first=Math.min(first,j);last=j+3;triangles++;}}if(!triangles){qaFault('no head triangles',body.profile.sex,{mesh:m.name});continue;}groups.push({mesh:m,indices:picked,originalCount:found.length,first,last,triangles});}\n }\n if(!groups.length){qaFault('no head-weighted visible skin vertices',body.profile.sex);return null;}\n const old=groups.map(g=>g.mesh.onBeforeRender);\n groups.forEach((g,i)=>{g.mesh.onBeforeRender=function(renderer,sc,cam,...args){if(cam===camera)g.lastDraw=qaStep;return old[i]?.call(this,renderer,sc,cam,...args);};});\n return {head,groups,baseline:null};\n}\nfunction qaInspect(){\n if(!qaEnabled||!playing)return;\n qaSamples++;scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);\n if(bodies.length!==2)qaFault('artist count','both',{count:bodies.length});\n if(game){qaPhases[game.phase]=(qaPhases[game.phase]||0)+1;if(game.phase==='air'){const sex=bodies[game.j]?.profile.sex;qaFlight.add(game.count+':'+sex);const win=qaWindows[Math.floor((qaStep-1)/900)]??={};win[sex]=(win[sex]||0)+1;}}\n for(const body of bodies){\n  const sex=body.profile.sex;\n  const s=qaStats[sex]??=( {samples:0,headVertices:0,headRadiusMin:999,headRadiusMax:0,headSpanMin:999,headSpanMax:0,motionFrames:0,flightFrames:0,maxFlip:0,maxTwist:0,limbMin:999,limbMax:0,headInFrame:0,drawChecks:0});\n  s.samples++;\n  if(game?.phase==='air'&&bodies[game.j]===body){s.flightFrames++;s.maxFlip=Math.max(s.maxFlip,Math.abs(game.rot||0));s.maxTwist=Math.max(s.maxTwist,Math.abs(game.tw||0));}\n  if(!qaHeads.has(body))qaHeads.set(body,qaInitHead(body));\n  const data=qaHeads.get(body);if(!data)continue;\n  if(!body.model.parent||!qaVisible(body.model))qaFault('head/model hierarchy invisible',sex);\n  for(const [bone] of body.rest){if(!bone.matrixWorld.elements.every(Number.isFinite)||!bone.quaternion.toArray().every(Number.isFinite))qaFault('nonfinite bone transform',sex,{bone:bone.name});}\n  const hp=data.head.getWorldPosition(new T.Vector3()),prev=qaLast.get(body);\n  if(prev&&hp.distanceTo(prev)>.0005)s.motionFrames++;qaLast.set(body,hp.clone());\n  const clip=hp.clone().project(camera),inFrame=Math.abs(clip.x)<.97&&Math.abs(clip.y)<.97&&clip.z>=-1&&clip.z<=1;\n  if(inFrame)s.headInFrame++;\n  let max=0,pts=[];\n  for(const group of data.groups){\n   const m=group.mesh;s.headVertices=Math.max(s.headVertices,group.originalCount);\n   if(!qaVisible(m)||!m.material.visible||m.material.opacity<=0||!m.parent)qaFault('head skin hidden',sex,{mesh:m.name});\n   if(!m.geometry.attributes.position){qaFault('head skin geometry missing',sex);continue;}\n   const range=m.geometry.drawRange;if(range.start>group.first||range.start+range.count<group.last)qaFault('head triangles excluded',sex,{first:group.first,last:group.last,start:range.start,count:range.count});\n   m.updateMatrixWorld(true);\n   for(const idx of group.indices){const v=m.getVertexPosition(idx,new T.Vector3()).applyMatrix4(m.matrixWorld);if(!v.toArray().every(Number.isFinite)){qaFault('nonfinite skinned head vertex',sex);continue;}pts.push(v);max=Math.max(max,v.distanceTo(hp));}\n  }\n  let span=0;if(pts.length>1){for(const p of pts)span=Math.max(span,p.distanceTo(pts[0]));}\n  if(!Number.isFinite(max)||!Number.isFinite(span)||pts.length<3||span<.015)qaFault('head vertices collapsed',sex,{span,max});\n  if(!data.baseline&&span>.015)data.baseline={span,max};\n  if(data.baseline&&(span<data.baseline.span*.35||span>data.baseline.span*3||max>Math.max(.5,data.baseline.max*3)))qaFault('head geometry displaced or distorted',sex,{span,max,baseline:data.baseline});\n  s.headSpanMin=Math.min(s.headSpanMin,span);s.headSpanMax=Math.max(s.headSpanMax,span);s.headRadiusMin=Math.min(s.headRadiusMin,max);s.headRadiusMax=Math.max(s.headRadiusMax,max);\n  for(const l of body.limbs)for(const [x,y] of [['arm','fore'],['fore','hand'],['thigh','shin'],['shin','foot']]){\n    const len=l[x].getWorldPosition(new T.Vector3()).distanceTo(l[y].getWorldPosition(new T.Vector3()));s.limbMin=Math.min(s.limbMin,len);s.limbMax=Math.max(s.limbMax,len);\n    if(!Number.isFinite(len)||len<.025||len>1.2)qaFault('limb length outside conservative range',sex,{part:x,len});\n  }\n }\n}\nfunction qaRender(){\n if(!qaEnabled){r.render(scene,camera);return;}\n qaInspect();\n if(QA_KIND!=='game'||qaStep%3===0||qaCapture){\n   r.render(scene,camera);qaDraws++;\n   for(const [body,data] of qaHeads){if(!data)continue;const clip=data.head.getWorldPosition(new T.Vector3()).project(camera);if(Math.abs(clip.x)<.90&&Math.abs(clip.y)<.90&&clip.z>=-1&&clip.z<=1){qaStats[body.profile.sex].drawChecks++;if(!data.groups.some(g=>g.lastDraw===qaStep)){qaDrawMissing++;qaFault('on-screen head skin not submitted to renderer',body.profile.sex);}}}\n   if(qaCapture&&QA_KIND==='game')qaPNG=r.domElement.toDataURL('image/png').split(',')[1];\n }\n}\nwindow.headQa={\n start(config){if(QA_KIND==='game'){if(!window.integratedGame.start(config))return false;window.__headQaManual=true;introStart=-1;countdown.style.display='none';nextHint.style.display='none';hypeActive=true;hypePrevCount=0;hypeFlight=-1;hypeComplete=false;/* QA003: keep the native wait state; the input driver initiates drive and launch, so duration is initialized by the game before the first landing. Do not synthesize a press without a preceding flight. */if(game.phase!=='wait')throw new Error('Expected native wait state before QA input');}else if(!window.hypeScene.start(true))return false;if(QA_KIND==='game'){qaClock=performance.now();Object.defineProperty(performance,'now',{configurable:true,value:()=>qaClock});previous=qaClock;}qaEnabled=true;return true;},\n step(n,captureEvery){const frames=[];for(let i=0;i<n;i++){qaStep++;qaCapture=qaStep%captureEvery===0;qaPNG=null;if(QA_KIND==='game'){window.__headQaStepping=true;try{qaClock+=1000/30;frame(qaClock);}finally{window.__headQaStepping=false;}}else window.hypeScene.step();if(qaPNG)frames.push({i:qaStep,png:qaPNG});}return frames;},\n controls(){const results=[];for(const [body,data] of qaHeads){if(!data)continue;const sex=body.profile.sex,g=data.groups[0],m=g.mesh;\n const run=(label,type,mutate,restore)=>{const before=qaFaultTypes[type]||0;try{mutate();qaInspect();results.push({sex,label,type,detected:(qaFaultTypes[type]||0)>before});}finally{restore();scene.updateMatrixWorld(true);}};\n const range={...m.geometry.drawRange};run('excluded head triangles','head triangles excluded',()=>m.geometry.setDrawRange(0,0),()=>m.geometry.setDrawRange(range.start,range.count));\n const visible=m.material.visible;run('hidden skin material','head skin hidden',()=>m.material.visible=false,()=>m.material.visible=visible);\n const q=data.head.quaternion.clone();run('nonfinite head bone','nonfinite bone transform',()=>data.head.quaternion.x=NaN,()=>data.head.quaternion.copy(q));\n const p=m.geometry.attributes.position,i=g.indices[0],x=p.getX(i);run('nonfinite head vertex','nonfinite skinned head vertex',()=>p.setX(i,NaN),()=>p.setX(i,x));\n }return results;},\n state(){return {samples:qaSamples,draws:qaDraws,phaseCounts:qaPhases,flightIds:[...qaFlight],stats:qaStats,faultCount:qaFaultCount,faultTypes:qaFaultTypes,flightWindows:qaWindows,faults:qaFaults,drawMissing:qaDrawMissing,game:window.arena49.state(),teaser:QA_KIND==='game'?null:window.hypeScene.state()};}\n};\n";
replaceOnce('r.render(scene,camera);','qaRender();');
const qaCode=(kind==='game'?"const hypeKind='arena',hypePlan="+JSON.stringify(plan)+";\n"+declarations+"\n"+driver+"\n"+adaptiveDriver+"\n":"")+'const QA_KIND='+JSON.stringify(kind)+';\n'+instrumentation;
replaceOnce('</script></html>',qaCode+'\n</script></html>');
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[];const page=await browser.newPage({viewport:kind==='game'?{width:800,height:450}:{width:540,height:960},deviceScaleFactor:1});
page.on('pageerror',e=>errors.push(String(e)));
page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
const url='http://127.0.0.1:8765/'+renderFile;
await page.route(url,route=>route.fulfill({contentType:'text/html',body:code}));
let result;
try{
 await page.goto(url,{timeout:90000});await page.waitForFunction(()=>window.teeterBooted&&window.arena49?.ready(),{},{timeout:120000});
 const config={mode:'free',quality,gameplayCamera:'orbit',sfx:false,sfxVolume:0,artists:[{body:50,height:60,face:0,style:0,level:100,id:0},{body:50,height:40,face:0,style:0,level:100,id:0}],environment:file.includes('shibuya')?{weather:'clear',time:'day'}:file.includes('island')?{weather:'clear',time:'dusk'}:{lighting:1}};
 assert.equal(await page.evaluate(cfg=>headQa.start(cfg),config),true);
 const captureEvery=kind==='game'?30:1;
 let number=0;
 for(let done=0;done<frames;){
   const batch=Math.min(kind==='game'?30:1,frames-done);
   const captured=await page.evaluate(({batch,captureEvery})=>headQa.step(batch,captureEvery),{batch,captureEvery});
   if(kind==='game'){for(const f of captured)fs.writeFileSync(out+'/raw/'+String(number++).padStart(6,'0')+'.png',Buffer.from(f.png,'base64'));}
   else {await page.screenshot({path:out+'/raw/'+String(number++).padStart(6,'0')+'.png',timeout:60000});}
   done+=batch;
   if(done%300===0||done===frames){result=await page.evaluate(()=>headQa.state());fs.writeFileSync(out+'/result.json',JSON.stringify({spec,originalSha,sha,renderFile,variant,captureMode:kind==='game'?'canvas':'composited-browser',framesDone:done,captures:number,errors,...result},null,2));console.log(spec.id,done,JSON.stringify({faults:result.faultCount,draws:result.draws,flightCount:result.flightIds.length,phase:result.game.phase,errors:errors.length}));}
 }
 console.log('QA fault histogram and examples',JSON.stringify({types:result.faultTypes,first:result.faults.slice(0,12),stats:result.stats,windows:result.flightWindows}));
 if(process.env.QA_CONTROL==='1'){
   const controls=await page.evaluate(()=>headQa.controls());
   fs.writeFileSync(out+'/controls.json',JSON.stringify({positive:{faultCount:result.faultCount,faultTypes:result.faultTypes,stats:result.stats},negative:controls},null,2));
   console.log('QA positive/negative controls',JSON.stringify({positiveFaults:result.faultCount,negative:controls}));
   assert.equal(controls.length,8,'Four negative controls per artist');
   assert.ok(controls.every(x=>x.detected),'Negative control missed');
   assert.ok(['male','female'].every(sex=>result.stats[sex]?.headVertices>0&&result.stats[sex]?.drawChecks>0),'Positive head coverage missing');
   assert.equal(errors.length,0,'Browser errors');
   assert.equal(result.faultCount,0,'Positive control failed; full suite blocked');
 }else{
 assert.equal(number,Math.floor(frames/captureEvery),'Missing raw capture');
 assert.equal(result.samples,frames,'Missing simulated pose frames');
 assert.equal(result.draws,kind==='game'?frames/3:frames,'Missing actual draw frames');
 assert.ok(result.stats.male&&result.stats.female,'Both artists required');
 for(const sex of ['male','female']){const s=result.stats[sex];assert.ok(s.headVertices>0&&s.motionFrames>5&&s.flightFrames>5&&s.headInFrame>0,'Missing head or motion coverage: '+sex);}
 if(kind==='game')for(const sex of ['male','female']){const s=result.stats[sex];assert.ok(s.maxFlip>Math.PI&&s.maxTwist>Math.PI,'Missing flip/twist coverage: '+sex);}
 assert.equal(errors.length,0,'Browser errors');
 if(kind==='game')for(let win=0;win<Math.ceil(frames/900);win++)for(const sex of ['male','female'])assert.ok(result.flightWindows[win]?.[sex]>5,'Missing sustained flight coverage: '+win+' '+sex);
 if(variant==='original'){
  // Do not call the protected original healthy: this is a required negative control.
  assert.ok(result.faultCount>0&&result.faultTypes['nonfinite bone transform']>0&&result.faultTypes['nonfinite skinned head vertex']>0,'Expected original geometry defect was not reproduced');
  assert.ok(result.faults.some(f=>f.frame===1&&f.sex==='female'&&f.type==='nonfinite bone transform'),'Original startup defect not reproduced');
  console.log('QA005 ORIGINAL NEGATIVE CONTROL: geometry defect reproduced, original is NOT a passing film');
 }else{
  assert.equal(result.faultCount,0,'Geometry/draw integrity faults (inspect result)');
  if(variant==='candidate')console.log('QA005 CANDIDATE POSITIVE CONTROL: zero measured geometry faults');
 }
 }
}finally{await browser.close();}
