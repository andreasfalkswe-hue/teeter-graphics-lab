import fs from 'node:fs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {execFileSync} from 'node:child_process';
const spec=JSON.parse(process.env.QA_SPEC);
const {file,kind,quality=100,seconds,frames=seconds*30}=spec;
const out='evidence/'+spec.id;
fs.mkdirSync(out+'/raw',{recursive:true});
const source=fs.readFileSync(file,'utf8');
const sha=execFileSync('git',['hash-object',file],{encoding:'utf8'}).trim();
assert.equal(sha,spec.sha,'Protected source mismatch');
const moon=JSON.parse(fs.readFileSync('teeter-moon-005-render.json','utf8'));
const originalHype=fs.readFileSync('hype-arena-005.html','utf8');
const driver=originalHype.slice(originalHype.indexOf('function hypeControl(dt)'),originalHype.indexOf('function hypeCamera(dt)'));
assert.ok(driver.startsWith('function hypeControl(dt)')&&driver.length>1000);
const declarations=originalHype.match(/let hypeActive=false[^\n]+;/)[0];
const plan=Array.from({length:50},()=>[[0,0,0,0],[0,0,0,0],...moon.checks.plan]).flat();
let code=source;
function replaceOnce(a,b){assert.equal(code.split(a).length,2,'Unique insertion point: '+a.slice(0,100));code=code.replace(a,b);}
if(kind==='game'){
 replaceOnce('function frame(now){requestAnimationFrame(frame);','function frame(now){if(window.__headQaManual&&!window.__headQaStepping)return;if(!window.__headQaManual)requestAnimationFrame(frame);');
 replaceOnce('function playFrame(dt){','function playFrame(dt){if(window.__headQaManual)hypeControl(dt);');
} else if(kind==='moon'){
 replaceOnce('[[2,1,0,0],[1,0,1,0],[2,2,0,1]]',JSON.stringify(moon.checks.plan));
 replaceOnce("gameplayCamera:'dynamic'","gameplayCamera:'orbit'");
}
const instrumentation="\nlet qaEnabled=false,qaStep=0,qaDraws=0,qaCapture=false,qaPNG=null,qaSamples=0,qaFlight=new Set(),qaPhases={},qaFaults=[],qaFaultCount=0,qaHeads=new Map(),qaLast=new Map(),qaStats={},qaDrawMissing=0;\nfunction qaFault(type,sex,details={}){qaFaultCount++;if(qaFaults.length<100)qaFaults.push({frame:qaStep,sec:qaStep/30,type,sex,...details});}\nfunction qaVisible(o){for(let p=o;p;p=p.parent)if(!p.visible)return false;return true;}\nfunction qaInitHead(body){\n const head=body.rest.find(([b])=>/^head$/i.test(b.name))?.[0]??body.rest.find(([b])=>/head$/i.test(b.name))?.[0];\n const skin=body.model.getObjectsByProperty('isSkinnedMesh',true).filter(m=>m.userData.visibleSkin);\n if(!head||!skin.length){qaFault('missing head bone or exposed-skin mesh',body.profile.sex);return null;}\n const groups=[];\n for(const m of skin){\n  const indices=m.geometry.attributes.skinIndex,weights=m.geometry.attributes.skinWeight;\n  if(!indices||!weights)continue;\n  const hidx=m.skeleton.bones.indexOf(head);\n  if(hidx<0)continue;\n  const found=[];for(let i=0;i<indices.count;i++){let w=0;for(let k=0;k<4;k++)if(indices.array[i*4+k]===hidx)w+=weights.array[i*4+k];if(w>=.55)found.push(i);}\n  if(found.length>=3){const picked=Array.from({length:Math.min(48,found.length)},(_,i)=>found[Math.floor(i*found.length/Math.min(48,found.length))]);groups.push({mesh:m,indices:picked,originalCount:found.length});}\n }\n if(!groups.length){qaFault('no head-weighted visible skin vertices',body.profile.sex);return null;}\n const old=groups.map(g=>g.mesh.onBeforeRender);\n groups.forEach((g,i)=>{g.mesh.onBeforeRender=function(renderer,sc,cam,...args){if(cam===camera)g.lastDraw=qaStep;return old[i]?.call(this,renderer,sc,cam,...args);};});\n return {head,groups,baseline:null};\n}\nfunction qaInspect(){\n if(!qaEnabled||!playing)return;\n qaSamples++;scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);\n if(bodies.length!==2)qaFault('artist count','both',{count:bodies.length});\n if(game){qaPhases[game.phase]=(qaPhases[game.phase]||0)+1;if(game.phase==='air')qaFlight.add(game.count+':'+bodies[game.j]?.profile.sex);}\n for(const body of bodies){\n  const sex=body.profile.sex;\n  const s=qaStats[sex]??=( {samples:0,headVertices:0,headRadiusMin:999,headRadiusMax:0,headSpanMin:999,headSpanMax:0,motionFrames:0,flightFrames:0,maxFlip:0,maxTwist:0,limbMin:999,limbMax:0,headInFrame:0,drawChecks:0});\n  s.samples++;\n  if(game?.phase==='air'&&bodies[game.j]===body){s.flightFrames++;s.maxFlip=Math.max(s.maxFlip,Math.abs(game.rot||0));s.maxTwist=Math.max(s.maxTwist,Math.abs(game.tw||0));}\n  if(!qaHeads.has(body))qaHeads.set(body,qaInitHead(body));\n  const data=qaHeads.get(body);if(!data)continue;\n  if(!body.model.parent||!qaVisible(body.model)||!qaVisible(data.head))qaFault('head/model hierarchy invisible',sex);\n  for(const [bone] of body.rest){if(!bone.matrixWorld.elements.every(Number.isFinite)||!bone.quaternion.toArray().every(Number.isFinite))qaFault('nonfinite bone transform',sex,{bone:bone.name});}\n  const hp=data.head.getWorldPosition(new T.Vector3()),prev=qaLast.get(body);\n  if(prev&&hp.distanceTo(prev)>.0005)s.motionFrames++;qaLast.set(body,hp.clone());\n  const clip=hp.clone().project(camera),inFrame=Math.abs(clip.x)<.97&&Math.abs(clip.y)<.97&&clip.z>=-1&&clip.z<=1;\n  if(inFrame)s.headInFrame++;\n  let max=0,pts=[];\n  for(const group of data.groups){\n   const m=group.mesh;s.headVertices=group.originalCount;\n   if(!qaVisible(m)||!m.material.visible||m.material.opacity<=0||!m.parent)qaFault('head skin hidden',sex,{mesh:m.name});\n   if(!m.geometry.attributes.position||m.geometry.drawRange.count===0){qaFault('head skin geometry missing',sex);continue;}\n   for(const idx of group.indices){const v=m.getVertexPosition(idx,new T.Vector3()).applyMatrix4(m.matrixWorld);if(!v.toArray().every(Number.isFinite)){qaFault('nonfinite skinned head vertex',sex);continue;}pts.push(v);max=Math.max(max,v.distanceTo(hp));}\n  }\n  let span=0;if(pts.length>1){for(const p of pts)span=Math.max(span,p.distanceTo(pts[0]));}\n  if(!Number.isFinite(max)||!Number.isFinite(span)||pts.length<3||span<.015)qaFault('head vertices collapsed',sex,{span,max});\n  if(!data.baseline&&span>.015)data.baseline={span,max};\n  if(data.baseline&&(span<data.baseline.span*.35||span>data.baseline.span*3||max>Math.max(.5,data.baseline.max*3)))qaFault('head geometry displaced or distorted',sex,{span,max,baseline:data.baseline});\n  s.headSpanMin=Math.min(s.headSpanMin,span);s.headSpanMax=Math.max(s.headSpanMax,span);s.headRadiusMin=Math.min(s.headRadiusMin,max);s.headRadiusMax=Math.max(s.headRadiusMax,max);\n  for(const l of body.limbs)for(const [x,y] of [['arm','fore'],['fore','hand'],['thigh','shin'],['shin','foot']]){\n    const len=l[x].getWorldPosition(new T.Vector3()).distanceTo(l[y].getWorldPosition(new T.Vector3()));s.limbMin=Math.min(s.limbMin,len);s.limbMax=Math.max(s.limbMax,len);\n    if(!Number.isFinite(len)||len<.025||len>1.2)qaFault('limb length outside conservative range',sex,{part:x,len});\n  }\n }\n}\nfunction qaRender(){\n if(!qaEnabled){r.render(scene,camera);return;}\n qaInspect();\n if(QA_KIND!=='game'||qaStep%3===0||qaCapture){\n   r.render(scene,camera);qaDraws++;\n   for(const [body,data] of qaHeads){if(!data)continue;const clip=data.head.getWorldPosition(new T.Vector3()).project(camera);if(Math.abs(clip.x)<.90&&Math.abs(clip.y)<.90&&clip.z>=-1&&clip.z<=1){qaStats[body.profile.sex].drawChecks++;if(!data.groups.some(g=>g.lastDraw===qaStep)){qaDrawMissing++;qaFault('on-screen head skin not submitted to renderer',body.profile.sex);}}}\n   if(qaCapture)qaPNG=r.domElement.toDataURL('image/png').split(',')[1];\n }\n}\nwindow.headQa={\n start(config){if(QA_KIND==='game'){if(!window.integratedGame.start(config))return false;window.__headQaManual=true;introStart=-1;countdown.style.display='none';nextHint.style.display='none';hypeActive=true;hypePrevCount=0;hypeFlight=-1;hypeComplete=false;Object.assign(game,{j:1,phase:'press',t:.19,angle:limit,rot:0,tw:0,count:0,quality:1,energy:1,streak:8,landFlip:0,landTwist:0,pressAt:performance.now(),launchAt:performance.now(),nextSide:null,transfer:false});}else if(!window.hypeScene.start(true))return false;qaEnabled=true;return true;},\n step(n,captureEvery){const frames=[];for(let i=0;i<n;i++){qaStep++;qaCapture=qaStep%captureEvery===0;qaPNG=null;if(QA_KIND==='game'){window.__headQaStepping=true;try{frame(previous+1000/30);}finally{window.__headQaStepping=false;}}else window.hypeScene.step();if(qaPNG)frames.push({i:qaStep,png:qaPNG});}return frames;},\n state(){return {samples:qaSamples,draws:qaDraws,phaseCounts:qaPhases,flightIds:[...qaFlight],stats:qaStats,faultCount:qaFaultCount,faults:qaFaults,drawMissing:qaDrawMissing,game:window.arena49.state(),teaser:QA_KIND==='game'?null:window.hypeScene.state()};}\n};\n";
replaceOnce('r.render(scene,camera);','qaRender();');
const qaCode=(kind==='game'?"const hypeKind='arena',hypePlan="+JSON.stringify(plan)+";\n"+declarations+"\n"+driver+"\n":"")+'const QA_KIND='+JSON.stringify(kind)+';\n'+instrumentation;
replaceOnce('</script></html>',qaCode+'\n</script></html>');
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[];const page=await browser.newPage({viewport:kind==='game'?{width:800,height:450}:{width:540,height:960},deviceScaleFactor:1});
page.on('pageerror',e=>errors.push(String(e)));
page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
const url='http://127.0.0.1:8765/'+file;
await page.route(url,route=>route.fulfill({contentType:'text/html',body:code}));
let result;
try{
 await page.goto(url,{timeout:90000});await page.waitForFunction(()=>window.teeterBooted&&window.arena49?.ready(),{},{timeout:120000});
 const config={mode:'free',quality,gameplayCamera:'orbit',sfx:false,sfxVolume:0,artists:[{body:50,height:60,face:0,style:0,level:100,id:0},{body:50,height:40,face:0,style:0,level:100,id:0}],environment:file.includes('shibuya')?{weather:'clear',time:'day'}:file.includes('island')?{weather:'clear',time:'dusk'}:{lighting:1}};
 assert.equal(await page.evaluate(cfg=>headQa.start(cfg),config),true);
 const captureEvery=kind==='game'?30:1;
 let number=0;
 for(let done=0;done<frames;){
   const batch=Math.min(kind==='game'?30:5,frames-done);
   const captured=await page.evaluate(({batch,captureEvery})=>headQa.step(batch,captureEvery),{batch,captureEvery});
   for(const f of captured)fs.writeFileSync(out+'/raw/'+String(number++).padStart(6,'0')+'.png',Buffer.from(f.png,'base64'));
   done+=batch;
   if(done%300===0||done===frames){result=await page.evaluate(()=>headQa.state());fs.writeFileSync(out+'/result.json',JSON.stringify({spec,sha,framesDone:done,captures:number,errors,...result},null,2));console.log(spec.id,done,JSON.stringify({faults:result.faultCount,draws:result.draws,flightCount:result.flightIds.length,phase:result.game.phase,errors:errors.length}));}
 }
 assert.equal(number,Math.floor(frames/captureEvery),'Missing raw capture');
 assert.equal(result.samples,frames,'Missing simulated pose frames');
 assert.equal(result.draws,kind==='game'?frames/3:frames,'Missing actual draw frames');
 assert.ok(result.stats.male&&result.stats.female,'Both artists required');
 for(const sex of ['male','female']){const s=result.stats[sex];assert.ok(s.headVertices>0&&s.motionFrames>5&&s.flightFrames>5&&s.headInFrame>0,'Missing head or motion coverage: '+sex);}
 if(kind==='game')for(const sex of ['male','female']){const s=result.stats[sex];assert.ok(s.maxFlip>Math.PI&&s.maxTwist>Math.PI,'Missing flip/twist coverage: '+sex);}
 assert.equal(errors.length,0,'Browser errors');
 assert.equal(result.faultCount,0,'Geometry/draw integrity faults (inspect result)');
}finally{await browser.close();}
