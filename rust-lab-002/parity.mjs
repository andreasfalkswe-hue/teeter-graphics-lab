import fs from 'node:fs';import assert from 'node:assert/strict';
const {instance:{exports:w}}=await WebAssembly.instantiate(fs.readFileSync(new URL('./physics.wasm',import.meta.url)));
const read=p=>Array.from(new Float64Array(w.memory.buffer,p,8));const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},lerp=(a,b,t)=>(1-t)*a+t*b;
let seed=1234567,max=0,cases=0;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function check(a,b){assert.equal(a.length,b.length);for(let i=0;i<a.length;i++){assert.ok(Number.isFinite(a[i])&&Number.isFinite(b[i]));max=Math.max(max,Math.abs(a[i]-b[i]));assert.ok(Math.abs(a[i]-b[i])<1e-10,JSON.stringify({a,b,i}));}cases++;}
for(let k=0;k<20000;k++){
const dt=.1*rand(),u=rand(),hand=2*rand()-1,landing=rand()<.3,spin=rand()<.5,tuck=rand(),momentum=1+3*rand(),vel=12*rand(),rot=30*rand();
const input=landing&&!spin?0:clamp(hand)*(1-smooth((u-.83)/.17)),t=lerp(tuck,input,1-Math.exp(-dt*14)),s=spin||(t>.15&&u<.65&&!landing),target=s?momentum/(1-.72*t):0,v=lerp(vel,target,1-Math.exp(-dt*(target>vel?12:5)));
check(read(w.flight(dt,u,hand,+landing,+spin,tuck,momentum,vel,rot)).slice(0,4),[t,+s,v,rot+dt*v]);
const cmd=2*rand()-1,dir=[-1,0,1][k%3],tv=12*(2*rand()-1),angle=30*(2*rand()-1),released=rand()<.5,drive=cmd*dir;let mag=Math.abs(tv);if(drive>.04)mag+=(11*drive-mag)*(1-Math.exp(-dt*5));else if(drive<-.04)mag=Math.max(0,mag-13*Math.abs(drive)*dt);else mag*=Math.exp(-dt*(released?4.8:3.2));if(mag<.035)mag=0;const tw=dir*mag;check(read(w.twist(dt,cmd,dir,tv,angle,+released)).slice(0,2),[tw,angle+tw*dt]);
const b=[rand()*.21,rand()*.21],p=[rand()*.21,rand()*.21],r=[(rand()-.5)*.028,(rand()-.5)*.028],vv=[rand()-.5,rand()-.5],rr=r.slice(),vr=vv.slice(),n=Math.max(1,Math.ceil(dt*240)),h=dt/n;for(let i=0;i<2;i++){if(b[i]<p[i]&&p[i]>p[1-i])vr[i]-=(p[i]-b[i])*2.4;for(let j=0;j<n;j++){vr[i]+=(-390*rr[i]-16*vr[i])*h;rr[i]+=vr[i]*h;}rr[i]=clamp(rr[i],-.014,.014);}check(read(w.flex(dt,...b,...p,...r,...vv)).slice(0,6),[...rr,...vr,...b]);const d=.2+2.2*rand();check([w.arc(9.81,d,u)],[.5*9.81*d*d*u*(1-u)]);
}console.log({cases,max});