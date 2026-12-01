
import fs from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const paths=['arena-play-062.html','environment-lab/shibuya-play-062.html','environment-lab/island-play-062.html'];
const setup= `
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const T={MathUtils:{clamp,lerp:(a,b,t)=>a+(b-a)*t},Vector3:class{constructor(x,y,z){Object.assign(this,{x,y,z})}clone(){return new T.Vector3(this.x,this.y,this.z)}lerp(v,t){this.x+=(v.x-this.x)*t;this.y+=(v.y-this.y)*t;this.z+=(v.z-this.z)*t;return this}}};
const G=9.81,L=2.2,H=.72,surface=.0745,limit=Math.asin(H/Math.hypot(2.6,.07))-Math.atan2(.07,2.6),smooth=u=>{u=clamp(u);return u*u*(3-2*u)},foot=(x,angle,flex=0)=>new T.Vector3(x*Math.cos(angle)-(surface+flex)*Math.sin(angle),H+x*Math.sin(angle)+(surface+flex)*Math.cos(angle),0);
let clock=0,game,bend=[0,0],a=0,b=1,bodies=[0,1],rigs=[0,1];const performance={now:()=>10000+clock*1000},hands=[0,1].map(()=>({id:null,x:0,y:0,value:0,dx:0,armed:false,kick:false})),status={},ripples=[0,1].map(()=>({classList:{toggle(){}},style:{setProperty(){}},dataset:{}})),hitSound=()=>{},showTrick=()=>{},innerWidth=390,innerHeight=844,reveal={getAnimations:()=>[],animate(){}};
function clearHands(){hands.forEach(h=>Object.assign(h,{id:null,value:0,dx:0,kick:false,armed:false}))}
function contactWindow(g){return g.phase==='air'&&g.duration-g.t<=Math.min(.48,g.duration*.38);}
`;
const test=`
function assert(x,m){if(!x)throw Error(m)}
function init(mode){clock=0;game={j:0,phase:'wait',t:0,angle:limit,rot:0,count:0,quality:1,energy:.30,streak:0,window:false,nextSide:null,transfer:false,startPress:true};perf62Start(mode);perf62Go()}
function run(mode,force){init(mode);let atDeadline=null,landAtDeadline=null,dt=1/120,finalState=null;
 for(let i=1;i<=8400;i++){clock=i*dt;let g=game;if(g.phase==='press'&&!perf62?.finishing){let now=performance.now();g.pressAt=now;g.launchAt=g.energy<.8?now:0;}if(g.phase==='wait'&&!perf62?.finishing)g.startPress=true;
 if(force&&clock>59.9&&clock<60&&g.phase==='air'){g.rot=3.1;g.flipVel=3;g.spin=true;g.tw=.5;g.poseWeights.tuck=2;}
 if(clock>=60&&atDeadline===null){atDeadline=g.phase;landAtDeadline=g.count;}
 playFrame(dt);
 if(perf62?.done){finalState=perf62State();break}
 }
 return {atDeadline,landAtDeadline,count:game.count,phase:game.phase,angle:game.angle,finalState};
}
let r=run('competition',true);assert(r.finalState?.done,'end missing');assert(r.count===r.finalState.events.length,'event count');assert(r.count===r.landAtDeadline+1,'last airborne jump not counted');assert(!r.finalState.events.at(-1).crash&&r.finalState.events.at(-1).assisted,'last landing not assisted');assert(r.phase==='wait'&&Math.abs(r.angle)<.00001,'settle');assert(r.finalState.events.every(e=>e.t<=60),'timestamp');let c=run('career',false);assert(c.finalState?.done,'career ending');let free=run('free',false);assert(free.finalState===null&&free.count>r.count,'free changed');
init('competition');assert(perf62State().events.length===0&&perf62State().elapsed===0,'retry reset');
return {competition:{atDeadline:r.atDeadline,landAtDeadline:r.landAtDeadline,count:r.count,assisted:r.finalState.assisted,last:r.finalState.events.at(-1)},career:{count:c.count,assisted:c.finalState.assisted},free:free.count};
`;
for(const path of paths){
 const html=fs.readFileSync(path,'utf8'), start=html.indexOf('/* Arena 062 timed performance telemetry'),end=html.indexOf('let wind=null',start);
 assert(start>=0&&end>start);
 console.log(path,new Function(setup+html.slice(start,end)+test)());
 const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
 for(const [_,attrs,source] of scripts){if(!source.trim()||attrs.includes('importmap'))continue;fs.writeFileSync('/tmp/arena62-check.mjs',source);const {execFileSync}=await import('node:child_process');execFileSync(process.execPath,['--check','/tmp/arena62-check.mjs']);}
}
const ctx={window:{}};vm.runInNewContext(fs.readFileSync('performance-062.js','utf8'),ctx);const S=ctx.window.teeterScoring;
const ev=[{f:0,p:'straight',w:0,transfer:false},{f:1,p:'tuck',w:0},{f:1,p:'straight',w:0},{f:1,p:'straight',w:3},{f:2,p:'tuck',w:3},{f:1,p:'tuck',w:0}].map((e,i)=>({...e,t:i+1,artist:i%2}));
const eq=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
eq(S.score(ev,60,{variationMax:0}).total,4.65);
eq(S.score([...ev,{t:7,crash:true}],60,{variationMax:0}).total,4.30125);
const final=Array.from({length:25},(_,i)=>({f:1,p:'tuck',w:0,t:i===24?60:i+1}));
assert.equal(S.score(final,60).maxLevel,5);assert.equal(S.score(final,60).hops,25);
assert.equal(S.score(final,59.999).maxLevel,4);
console.log('Scoring assertions passed.');
