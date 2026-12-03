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
const T=await import('three');
const buf=()=>new Float64Array(w.memory.buffer,w.scratch(),1024);
const vec=()=>new T.Vector3(rand()*2-1,rand()*2-1,rand()*2-1);
const quat=()=>new T.Quaternion().setFromAxisAngle(vec().normalize(),(rand()*2-1)*Math.PI);
let aimCases=0,massCases=0,hairCases=0;
for(let i=0;i<12000;i++){
 const a=vec(),b=i%10===0?a.clone():vec(),p=quat(),parent=quat(),q=quat(),d=vec().normalize(),cur=b.clone().sub(a).normalize();
 if(i%20===1)d.copy(cur).negate().applyQuaternion(p.clone().invert());
 const v=buf();a.toArray(v,0);b.toArray(v,3);d.toArray(v,6);p.toArray(v,9);parent.toArray(v,13);q.toArray(v,17);
 const ref=q.clone();if(cur.lengthSq()>=.5){const desired=d.clone().applyQuaternion(p),delta=new T.Quaternion().setFromUnitVectors(cur,desired);ref.premultiply(parent.clone().invert().multiply(delta).multiply(parent));}
 check(read(w.aim_pose()).slice(0,4),ref.toArray());aimCases++;
}
for(let i=0;i<4000;i++){
 const m=new T.Matrix4().compose(vec(),quat(),new T.Vector3(.5+rand(),.5+rand(),.5+rand())).invert(),v=buf(),n=24;v.set(m.elements,0);let total=0;const ref=new T.Vector3();
 for(let j=0;j<n;j++){const pos=vec(),weight=.01+rand()*.1;pos.toArray(v,16+4*j);v[19+4*j]=weight;total+=weight;ref.addScaledVector(pos.clone().applyMatrix4(m),weight);}
 check(read(w.mass_center(n,total)).slice(0,3),ref.multiplyScalar(1/total).toArray());massCases++;
}
function hairReference(points,prev,root,head,back,dt,len){
 const steps=dt>0?Math.max(1,Math.ceil(dt/(1/120))):0,d=steps?dt/steps:0;
 for(let step=0;step<steps;step++){
 points[0].copy(root);
 for(let i=1;i<points.length;i++){const pos=points[i],v=pos.clone().sub(prev[i]).multiplyScalar(Math.pow(.96,d*120));prev[i].copy(pos);pos.add(v);pos.y-=9.81*d*d;}
 for(let iter=0;iter<8;iter++){points[0].copy(root);for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],axis=b.clone().sub(a);if(axis.lengthSq()<1e-10)axis.copy(back);axis.normalize();b.copy(a).addScaledVector(axis,len);const away=b.clone().sub(head);if(away.length()<.10){b.copy(head).addScaledVector(away.lengthSq()>1e-9?away.normalize():back,.10);b.sub(a).normalize().multiplyScalar(len).add(a);}}}
 }
}
for(let i=0;i<3000;i++){
 const root=vec(),head=root.clone().add(new T.Vector3(0,-.08,.1)),back=root.clone().sub(head).normalize(),n=7,len=.035+rand()*.025,dt=i%20===0?0:rand()*.1;
 const points=Array.from({length:n},(_,j)=>root.clone().addScaledVector(new T.Vector3(.05,-.8,-.4).normalize(),len*j).addScaledVector(vec(),j?0.008:0)),prev=points.map(p=>p.clone().addScaledVector(vec(),.003)),v=buf();
 root.toArray(v,0);head.toArray(v,3);back.toArray(v,6);for(let j=0;j<n;j++){points[j].toArray(v,9+3*j);prev[j].toArray(v,9+3*(n+j));}
 hairReference(points,prev,root,head,back,dt,len);assert.equal(w.hair_step(n,dt,len),1);
 for(let j=0;j<n;j++){check(Array.from(v.slice(9+3*j,12+3*j)),points[j].toArray());check(Array.from(v.slice(9+3*(n+j),12+3*(n+j))),prev[j].toArray());}hairCases++;
}
console.log('Rust 003 animation parity',{aimCases,massCases,hairCases,max});

const pi=Math.PI;
let stateCases=0;
for(let i=0;i<20000;i++){
 const energy=rand(),forward=rand()<.5,t=rand()*4,finish=rand()<.5,start=rand()<.5,age=rand()<.2?Infinity:rand()*2000;
 check(read(w.launch_values(energy,+forward)).slice(0,2),[energy<.30?lerp(.22,.78+1.57*.30,energy/.30):.78+1.57*energy,(1.65+2.05*energy)*(forward?.92:1)]);
 const rot=i%10===0?[10,25,45,10+1e-8,25+1e-8,45+1e-8][i%6]*pi/180:(rand()-.5)*12*pi,tw=(rand()-.5)*8*pi,tuck=rand(),fv=rand()*15,tv=(rand()-.5)*20,spin=rand()<.5,assist=rand()<.2;
 const deg=Math.abs(Math.atan2(Math.sin(rot),Math.cos(rot)))*180/pi,err=Math.abs(Math.atan2(Math.sin(tw),Math.cos(tw))),pen=spin?1-.25*clamp((tuck-.25)/.55):1;
 const q=assist?1:(deg<=10+1e-8?1:deg<=25+1e-8?.78:deg<=45+1e-8?.40:0)*clamp(1-.035*Math.max(0,fv-2)-.035*Math.abs(tv)-.20*err,.25,1)*pen;
 check(read(w.landing_values(rot,tw,tuck,fv,tv,+spin,+assist)).slice(0,3),[deg,q,+(!assist&&deg>45+1e-8)]);
 const pa=rand()<.2?Infinity:rand()*2000,la=rand()<.2?Infinity:rand()*2000,p=pa<1050,l=la<1050;
 check([w.press_energy(energy,q,pa,la)],[clamp(energy+(p&&l?.105:p||l?0:-.29)-.22*(1-q))]);
 const d=.22+rand()*2.2;assert.equal(w.contact_window(t,d),+(d-t<=Math.min(.48,d*.38)));
 const hip=smooth(tuck/.72)*97,knee=smooth((tuck-.22)/.78)*96;assert.equal(w.pose_weight(tuck),hip>=60&&knee<=20?1:hip<=20&&knee<=10?0:2);
 const trigger=start||age<350,refs=[trigger?1:t>3.4?2:0,!finish&&trigger?1:0,clamp(t/.32)>=.78?3:0,clamp(t/3.8)>=1?(finish?4:2):0,clamp(t/.30)>=.90?(finish?4:energy<=.05?5:3):0];
 for(let k=0;k<5;k++)assert.equal(w.phase_action(k,t,+start,age,+finish,energy),refs[k]);
 const dt=rand()*.1,fr=rand(),y=rand()*3,v=(rand()-.5)*12,g=9.81,vv=fr<.48?v-g*dt:v,yy=fr<.48?y+vv*dt:lerp(y,0,1-Math.exp(-dt*7));
 check(read(w.fall_step(dt,fr,y,v,g)).slice(0,2),[yy,vv]);
 const high=(rand()-.5)*1.5,bq=clamp(t/.30),load=Math.sin(pi*bq),angle=high*(1-2*smooth(bq)),lf=Math.atan2(Math.sin(rot),Math.cos(rot)),lt=Math.atan2(Math.sin(tw),Math.cos(tw)),k=1-smooth(bq/.78),bal=lf*load,rec=Math.abs(lf)>.436?Math.sign(bal)*Math.sin(pi*clamp(bq/.78))*.65:0;
 check(read(w.board_press(t,high,energy,rot,tw)),[bq,load,angle,lf*k,lt*k,(.15+.075*energy)*load,bal,rec]);stateCases++;
}
for(const [phase,t,start,age,finish,energy,expected] of [[0,3.4,0,350,0,.3,0],[0,3.400001,0,350,0,.3,2],[0,0,1,Infinity,0,.3,1],[1,0,1,0,1,.3,0],[2,.32*.78,0,Infinity,0,.3,3],[3,3.8,0,Infinity,1,.3,4],[4,.3,0,Infinity,0,.05,5],[4,.3,0,Infinity,0,.050001,3]])assert.equal(w.phase_action(phase,t,start,age,finish,energy),expected);
console.log('Rust 004 state parity',{stateCases,max});

// Persistent multi-command state traces, not just independent numerical calls.
const state=()=>Array.from(new Float64Array(w.memory.buffer,w.sim_state(),7));
for(let i=0;i<2000;i++){
 w.sim_init(1,0,0,0,.30,1,0);let ref=[1,0,0,0,.30,1,0];
 const tick=dt=>{w.sim_tick(dt);ref[1]+=dt;check(state(),ref);};
 const op=(code,a=0,b=0)=>w.sim_command(code,a,b);
 assert.equal(w.sim_action(1,Infinity,0),1);assert.equal(op(1),0);ref[0]=2;ref[1]=0;check(state(),ref);
 tick(.32);assert.equal(w.sim_action(0,Infinity,0),3);op(3);op(4);ref[0]=5;ref[1]=0;check(state(),ref);
 for(let j=0;j<10;j++)tick(.05+rand()*.05);
 const quality=rand(),failed=rand()<.25,transfer=rand()<.3;
 op(12,quality);ref[5]=quality;if(transfer){op(5);ref[2]=1-ref[2];ref[4]*=.72;}
 op(6,+failed);ref[0]=failed?3:4;check(state(),ref);op(7);ref[1]=0;ref[3]++;if(failed){ref[4]=.30;ref[6]=0;}check(state(),ref);
 if(failed){tick(3.8);assert.equal(w.sim_action(0,Infinity,0),2);op(8);ref[0]=1;ref[1]=0;}
 else{tick(.30);const pa=rand()<.5?0:Infinity,la=rand()<.5?0:Infinity,p=pa<1050,l=la<1050;ref[4]=clamp(ref[4]+(p&&l?.105:p||l?0:-.29)-.22*(1-quality));ref[2]=1-ref[2];const action=ref[4]<=.05?5:3;assert.equal(op(9,pa,la),action);if(action===5){op(10);ref[0]=0;ref[1]=0;}else{op(4);ref[0]=5;ref[1]=0;}}
 check(state(),ref);op(0);ref[0]=0;ref[1]=0;ref[4]=0;check(state(),ref);assert.equal(op(7),-1);check(state(),ref);
}
console.log('Rust 005 persistent state parity',{traces:2000,max});
