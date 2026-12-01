import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
const prefixes=['arena-play','environment-lab/shibuya-play','environment-lab/island-play'];
const setup="\nconst clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));\nconst T={MathUtils:{clamp,lerp:(a,b,t)=>a+(b-a)*t},Vector3:class{constructor(x,y,z){Object.assign(this,{x,y,z})}clone(){return new T.Vector3(this.x,this.y,this.z)}lerp(v,t){this.x+=(v.x-this.x)*t;this.y+=(v.y-this.y)*t;this.z+=(v.z-this.z)*t;return this}}};\nconst G=9.81,L=2.2,H=.72,surface=.0745,limit=Math.asin(H/Math.hypot(2.6,.07))-Math.atan2(.07,2.6),smooth=u=>{u=clamp(u);return u*u*(3-2*u)},foot=(x,angle,flex=0)=>new T.Vector3(x*Math.cos(angle)-(surface+flex)*Math.sin(angle),H+x*Math.sin(angle)+(surface+flex)*Math.cos(angle),0);\nlet clock=0,game,bend=[0,0],a=0,b=1,bodies=[0,1],rigs=[0,1];const performance={now:()=>10000+clock*1000},hands=[0,1].map(()=>({id:null,x:0,y:0,value:0,dx:0,armed:false,kick:false})),status={},ripples=[0,1].map(()=>({classList:{toggle(){}},style:{setProperty(){}},dataset:{}})),hitSound=()=>{},showTrick=()=>{},innerWidth=390,innerHeight=844,reveal={getAnimations:()=>[],animate(){}};\nfunction clearHands(){hands.forEach(h=>Object.assign(h,{id:null,value:0,dx:0,kick:false,armed:false}))}\nfunction contactWindow(g){return g.phase==='air'&&g.duration-g.t<=Math.min(.48,g.duration*.38);}\n";
const simulation="\nfunction assert(x,m){if(!x)throw Error(m)}\nfunction init(mode){clock=0;game={j:0,phase:'wait',t:0,angle:limit,rot:0,count:0,quality:1,energy:.30,streak:0,window:false,nextSide:null,transfer:false,startPress:true};perf62Start(mode);perf62Go()}\nfunction run(mode,force){init(mode);let atDeadline=null,landAtDeadline=null,dt=1/120,finalState=null;\n for(let i=1;i<=8400;i++){clock=i*dt;let g=game;if(g.phase==='press'&&!perf62?.finishing){let now=performance.now();g.pressAt=now;g.launchAt=g.energy<.8?now:0;}if(g.phase==='wait'&&!perf62?.finishing)g.startPress=true;\n if(force&&clock>59.9&&clock<60&&g.phase==='air'){g.rot=3.1;g.flipVel=3;g.spin=true;g.tw=.5;g.poseWeights.tuck=2;}\n if(clock>=60&&atDeadline===null){atDeadline=g.phase;landAtDeadline=g.count;}\n playFrame(dt);\n if(perf62?.done){finalState=perf62State();break}\n }\n return {atDeadline,landAtDeadline,count:game.count,phase:game.phase,angle:game.angle,finalState};\n}\nlet r=run('competition',true);assert(r.finalState?.done,'end missing');assert(r.count===r.finalState.events.length,'event count');assert(r.count===r.landAtDeadline+1,'last airborne jump not counted');assert(!r.finalState.events.at(-1).crash&&r.finalState.events.at(-1).assisted,'last landing not assisted');assert(r.phase==='wait'&&Math.abs(r.angle)<.00001,'settle');assert(r.finalState.events.every(e=>e.t<=60),'timestamp');let c=run('career',false);assert(c.finalState?.done,'career ending');let free=run('free',false);assert(free.finalState===null&&free.count>r.count,'free changed');\ninit('competition');assert(perf62State().events.length===0&&perf62State().elapsed===0,'retry reset');\nreturn {competition:{atDeadline:r.atDeadline,landAtDeadline:r.landAtDeadline,count:r.count,assisted:r.finalState.assisted,last:r.finalState.events.at(-1)},career:{count:c.count,assisted:c.finalState.assisted},free:free.count};\n";
const load=p=>fs.readFileSync(p,'utf8');
const block=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert.ok(i>=0&&j>i,[a,b].join(' -> '));return s.slice(i,j);};
const syntax=(html)=>{for(const [,attrs,source] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)){if(!source.trim()||attrs.includes('importmap'))continue;fs.writeFileSync('/tmp/arena63-check.mjs',source);execFileSync(process.execPath,['--check','/tmp/arena63-check.mjs']);}};
for(const prefix of prefixes){
 const old=load(prefix+'-062-audio-b.html'),candidate=load(prefix+'-063-opt.html');
 for(const [a,b] of [['function playFrame(dt)','let wind=null'],['function hitSound(kind','const G=9.81'],['function rotationFX(dt,air)','const beamWork='],['function unlockAudio()',"document.addEventListener('pointerdown',unlockAudio"]])assert.equal(block(candidate,a,b),block(old,a,b),prefix+' '+a);
 const simulate=s=>new Function(setup+block(s,'/* Arena 062 timed performance telemetry','let wind=null')+simulation)();
 assert.deepEqual(simulate(candidate),simulate(old),prefix+' simulation');
 const snapshot=new Function(setup+block(candidate,'/* Arena 062 timed performance telemetry','let wind=null')+`perf62Start('competition');perf62Go();const first63=perf62State(0);if(first63.events!==undefined)throw Error('unchanged events copied');perf62.events.push({t:1,poseWeights:{tuck:1}});const next63=perf62State(0);if(next63.events.length!==1||perf62State(1).events!==undefined)throw Error('new event not delivered once');next63.events[0].poseWeights.tuck=99;if(perf62State().events[0].poseWeights.tuck!==1)throw Error('event mutable');return true;`)();
 assert.equal(snapshot,true);syntax(candidate);
 console.log(prefix,'simulation, audio-source invariants, lightweight state and syntax passed');
}
const m=load('arena-063-opt.html');syntax(m);
const ctx={window:{}};vm.runInNewContext(load('performance-062.js'),ctx);const S=ctx.window.teeterScoring;
const ev=[{f:0,p:'straight',w:0,transfer:false},{f:1,p:'tuck',w:0},{f:1,p:'straight',w:0},{f:1,p:'straight',w:3},{f:2,p:'tuck',w:3},{f:1,p:'tuck',w:0}].map((e,i)=>({...e,t:i+1,artist:i%2}));
assert.ok(Math.abs(S.score(ev,60,{variationMax:0}).total-4.65)<1e-8);
const hud=block(m,'const hudCache63=','function stat62(');
const mock=`
let session={mode:'competition',playerName:'QA',elapsed:0,last:0,completed:false},launchPhase='playing',clock=0,scoreCalls=0,completed=null;
const performance={now:()=>clock},prefs={showSession:false,showFPS:false,showScore:false};
const events=[],game={playing:true,intro:false,count:0,fps:'60 FPS',performance62:{elapsed:0,finishing:false,done:false,assisted:false}};
const active={contentWindow:{integratedGame:{hudState(known){return {...game,performance62:{...game.performance62,events:known===events.length?undefined:events.map(e=>({...e}))}}}}}};
const elements=new Map(),$=id=>{if(!elements.has(id))elements.set(id,{style:{}});return elements.get(id)};
const timed=m=>m==='competition'||m==='career',fmt62=n=>String(n),meter62=n=>n;
const score62=e=>{scoreCalls++;return scoring.score(e,59.999999)};
const complete62=p=>{completed=p;session.completed=true};
`;
const check=`
for(let i=0;i<100;i++){clock+=80;game.performance62.elapsed=clock/1000;refreshSession();}
if(scoreCalls!==1)throw Error('score recomputed without landing: '+scoreCalls);
events.push({t:8.1,f:1,p:'tuck',w:0});game.count=1;
for(let i=0;i<100;i++){clock+=80;game.performance62.elapsed=clock/1000;refreshSession();}
if(scoreCalls!==2||session.events63.length!==1)throw Error('new event cache');
game.performance62.done=true;game.performance62.elapsed=60;refreshSession();
if(!completed||completed.events.length!==1||scoreCalls!==2)throw Error('final event cache');
return {scoreCalls,polls:201};
`;
console.log('HUD cache',new Function('scoring',mock+hud+check)(S));
const migration=block(m,'function migrateRecords63(){','migrateRecords63();refresh();save();apply();');
assert.equal(new Function("const values=new Map([['teeter.pb.062','{\"player\":12.5}'],['teeter.career.062','{\"player\":{\"completed\":3}}']]);const localStorage={getItem:k=>values.has(k)?values.get(k):null,setItem:(k,v)=>values.set(k,v)};"+migration+"migrateRecords63();if(values.get('teeter.pb.063.opt')!==values.get('teeter.pb.062')||values.get('teeter.career.063.opt')!==values.get('teeter.career.062'))throw Error('migration missing');values.set('teeter.pb.063.opt','{\"player\":15}');migrateRecords63();if(values.get('teeter.pb.062')!=='{\"player\":12.5}'||values.get('teeter.pb.063.opt')!=='{\"player\":15}')throw Error('legacy or new record overwritten');return true;")(),true);
console.log('Legacy PB/career copy-on-first-use passed; legacy keys unchanged.');
console.log('All 0.63 static/logic regression tests passed.');
