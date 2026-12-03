// 071D numerical kernels. State transitions, input, scoring and Three.js stay in JS.
// Use f64 and preserve original arithmetic ordering. No fast-math.
#[inline] fn clamp(x:f64,a:f64,b:f64)->f64{x.max(a).min(b)}
#[inline] fn smooth(x:f64)->f64{let u=clamp(x,0.,1.);u*u*(3.-2.*u)}
#[inline] fn lerp(x:f64,y:f64,t:f64)->f64{(1.-t)*x+t*y}
static mut OUT:[f64;8]=[0.;8];
#[no_mangle] pub extern "C" fn flight(dt:f64,u:f64,hand:f64,landing:i32,spin:i32,tuck:f64,momentum:f64,vel:f64,rot:f64)->*const f64 {
 let input=if landing!=0&&spin==0{0.}else{clamp(hand,0.,1.)*(1.-smooth((u-0.83)/0.17))};
 let t=lerp(tuck,input,1.-(-dt*14.).exp());
 let s=spin!=0||(t>0.15&&u<0.65&&landing==0);
 let target=if s{momentum/(1.-0.72*t)}else{0.};
 let v=lerp(vel,target,1.-(-dt*if target>vel{12.}else{5.}).exp());
 unsafe {OUT=[t,if s{1.}else{0.},v,rot+dt*v,0.,0.,0.,0.];core::ptr::addr_of!(OUT) as *const f64}
}
#[no_mangle] pub extern "C" fn twist(dt:f64,cmd:f64,dir:f64,vel:f64,angle:f64,released:i32)->*const f64{
 let drive=cmd*dir;let mut mag=vel.abs();
 if drive>0.04 {mag+=(11.*drive-mag)*(1.-(-dt*5.).exp());}
 else if drive< -0.04{mag=(mag-13.*drive.abs()*dt).max(0.);}
 else{mag*=(-dt*if released!=0{4.8}else{3.2}).exp();}
 if mag<0.035{mag=0.;}
 let v=dir*mag;unsafe{OUT=[v,angle+v*dt,0.,0.,0.,0.,0.,0.];core::ptr::addr_of!(OUT) as *const f64}
}
#[no_mangle] pub extern "C" fn flex(dt:f64,b0:f64,b1:f64,p0:f64,p1:f64,r0:f64,r1:f64,v0:f64,v1:f64)->*const f64{
 let n=((dt*240.).ceil() as usize).max(1);let h=dt/n as f64;
 let b=[b0,b1];let p=[p0,p1];let mut r=[r0,r1];let mut v=[v0,v1];
 for i in 0..2{if b[i]<p[i]&&p[i]>p[1-i]{v[i]-=(p[i]-b[i])*2.4;}for _ in 0..n{v[i]+=(-390.*r[i]-16.*v[i])*h;r[i]+=v[i]*h;}r[i]=clamp(r[i],-0.014,0.014);}
 unsafe{OUT=[r[0],r[1],v[0],v[1],b0,b1,0.,0.];core::ptr::addr_of!(OUT) as *const f64}
}
#[no_mangle] pub extern "C" fn arc(g:f64,d:f64,u:f64)->f64{0.5*g*d*d*u*(1.-u)}

// Animation math ports. Shared scratch buffer is used synchronously on the render thread.
const CAP:usize=1024;
static mut INPUT:[f64;CAP]=[0.;CAP];
#[no_mangle] pub extern "C" fn scratch()->*mut f64{core::ptr::addr_of_mut!(INPUT) as *mut f64}
type V=[f64;3];type Q=[f64;4];
fn add(a:V,b:V)->V{[a[0]+b[0],a[1]+b[1],a[2]+b[2]]}
fn sub(a:V,b:V)->V{[a[0]-b[0],a[1]-b[1],a[2]-b[2]]}
fn mul(a:V,t:f64)->V{[a[0]*t,a[1]*t,a[2]*t]}
fn dot(a:V,b:V)->f64{a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
fn len(a:V)->f64{dot(a,a).sqrt()}
fn norm(a:V)->V{let l=len(a);mul(a,if l==0.{1.}else{1./l})}
fn cross(a:V,b:V)->V{[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
fn conj(q:Q)->Q{[-q[0],-q[1],-q[2],q[3]]}
fn qmul(a:Q,b:Q)->Q{let [ax,ay,az,aw]=a;let [bx,by,bz,bw]=b;[ax*bw+aw*bx+ay*bz-az*by,ay*bw+aw*by+az*bx-ax*bz,az*bw+aw*bz+ax*by-ay*bx,aw*bw-ax*bx-ay*by-az*bz]}
fn qnorm(q:Q)->Q{let l=(q[0]*q[0]+q[1]*q[1]+q[2]*q[2]+q[3]*q[3]).sqrt();if l==0.{[0.,0.,0.,1.]}else{let t=1./l;[q[0]*t,q[1]*t,q[2]*t,q[3]*t]}}
fn qrot(v:V,q:Q)->V{let u=[q[0],q[1],q[2]];let t=mul(cross(u,v),2.);[v[0]+q[3]*t[0]+u[1]*t[2]-u[2]*t[1],v[1]+q[3]*t[1]+u[2]*t[0]-u[0]*t[2],v[2]+q[3]*t[2]+u[0]*t[1]-u[1]*t[0]]}
fn from_unit(a:V,b:V)->Q{let rr=dot(a,b)+1.;if rr<1e-8{if a[0].abs()>a[2].abs(){qnorm([-a[1],a[0],0.,0.])}else{qnorm([0.,-a[2],a[1],0.])}}else{let v=cross(a,b);qnorm([v[0],v[1],v[2],rr])}}
fn vread(a:&[f64],i:usize)->V{[a[i],a[i+1],a[i+2]]}
fn qread(a:&[f64],i:usize)->Q{[a[i],a[i+1],a[i+2],a[i+3]]}
fn vwrite(a:&mut[f64],i:usize,v:V){a[i..i+3].copy_from_slice(&v)}
#[no_mangle] pub extern "C" fn aim_pose()->*const f64{
 let a=unsafe{&*core::ptr::addr_of!(INPUT)};
 let current=norm(sub(vread(a,3),vread(a,0)));let original=qread(a,17);
 let q=if dot(current,current)<0.5{original}else{let desired=qrot(vread(a,6),qread(a,9));let delta=from_unit(current,desired);let par=qread(a,13);qmul(qmul(qmul(conj(par),delta),par),original)};
 unsafe{OUT=[q[0],q[1],q[2],q[3],0.,0.,0.,0.];core::ptr::addr_of!(OUT) as *const f64}
}
// 16 column-major inverse-matrix values followed by [worldX,worldY,worldZ,mass] per bone.
#[no_mangle] pub extern "C" fn mass_center(n:usize,total:f64)->*const f64{
 let a=unsafe{&*core::ptr::addr_of!(INPUT)};let mut v=[0.;3];
 if n>(CAP-16)/4||total<=0.{return core::ptr::null();}
 for i in 0..n{let k=16+4*i;let [x,y,z]=vread(a,k);let w=1./(a[3]*x+a[7]*y+a[11]*z+a[15]);
 let p=[(a[0]*x+a[4]*y+a[8]*z+a[12])*w,(a[1]*x+a[5]*y+a[9]*z+a[13])*w,(a[2]*x+a[6]*y+a[10]*z+a[14])*w];
 v=add(v,mul(p,a[k+3]));}v=mul(v,1./total);
 unsafe{OUT=[v[0],v[1],v[2],0.,0.,0.,0.,0.];core::ptr::addr_of!(OUT) as *const f64}
}
// Input: root/head/back (9), points (3*n), previous points (3*n). Initialization stays in JS.
#[no_mangle] pub extern "C" fn hair_step(n:usize,dt:f64,segment:f64)->i32{
 if n<2||n>(CAP-9)/6||!dt.is_finite()||dt<0.||dt>0.1||segment<=0.{return 0}
 let a=unsafe{&mut*core::ptr::addr_of_mut!(INPUT)};let root=vread(a,0);let head=vread(a,3);let back=vread(a,6);
 let steps=if dt>0.{((dt/(1./120.)).ceil() as usize).max(1)}else{0};let d=if steps>0{dt/steps as f64}else{0.};let damping=0.96_f64.powf(d*120.);
 for _ in 0..steps{
 vwrite(a,9,root);
 for i in 1..n{let k=9+i*3;let p=k+3*n;let pos=vread(a,k);let vel=mul(sub(pos,vread(a,p)),damping);vwrite(a,p,pos);let mut next=add(pos,vel);next[1]-=9.81*d*d;vwrite(a,k,next);}
 for _ in 0..8{vwrite(a,9,root);for i in 1..n{let k=9+i*3;let pa=vread(a,k-3);let mut axis=sub(vread(a,k),pa);if dot(axis,axis)<1e-10{axis=back;}let mut b=add(pa,mul(norm(axis),segment));let away=sub(b,head);if len(away)<0.10{let dir=if dot(away,away)>1e-9{norm(away)}else{back};b=add(head,mul(dir,0.10));b=add(mul(norm(sub(b,pa)),segment),pa);}vwrite(a,k,b);}}
 }1
}

// Phase decisions are Rust-owned; JS mirrors state for existing DOM/audio/replay side effects.
// Codes: 0 stay, 1 drive, 2 wait, 3 launch, 4 stop, 5 settle.
#[no_mangle] pub extern "C" fn phase_action(phase:i32,t:f64,start:i32,launch_age:f64,finishing:i32,energy:f64)->i32{
 let trigger=start!=0||launch_age<350.;
 match phase{
 0=>if trigger{1}else if t>3.4{2}else{0}, // settling
 1=>if finishing==0&&trigger{1}else{0}, // wait
 2=>if clamp(t/0.32,0.,1.)>=0.78{3}else{0}, // drive
 3=>if clamp(t/3.8,0.,1.)>=1.{if finishing!=0{4}else{2}}else{0}, // failure
 4=>if clamp(t/0.30,0.,1.)>=0.90{if finishing!=0{4}else if energy<=0.05{5}else{3}}else{0}, // press, energy after update
 _=>0
 }
}
#[no_mangle] pub extern "C" fn launch_values(energy:f64,forward:i32)->*const f64{
 let duration=if energy<0.30{lerp(0.22,0.78+1.57*0.30,energy/0.30)}else{0.78+1.57*energy};
 let momentum=(1.65+2.05*energy)*if forward!=0{0.92}else{1.};
 unsafe{OUT=[duration,momentum,0.,0.,0.,0.,0.,0.];core::ptr::addr_of!(OUT) as *const f64}
}
#[no_mangle] pub extern "C" fn landing_values(rot:f64,tw:f64,tuck:f64,flip_vel:f64,tw_vel:f64,spin:i32,assist:i32)->*const f64{
 let deg=rot.sin().atan2(rot.cos()).abs()*180./core::f64::consts::PI;
 let err=tw.sin().atan2(tw.cos()).abs();let penalty=if spin!=0{1.-0.25*clamp((tuck-0.25)/0.55,0.,1.)}else{1.};
 let base=if deg<=10.+1e-8{1.}else if deg<=25.+1e-8{0.78}else if deg<=45.+1e-8{0.40}else{0.};
 let q=if assist!=0{1.}else{base*clamp(1.-0.035*(flip_vel-2.).max(0.)-0.035*tw_vel.abs()-0.20*err,0.25,1.)*penalty};
 unsafe{OUT=[deg,q,if assist==0&&deg>45.+1e-8{1.}else{0.},0.,0.,0.,0.,0.];core::ptr::addr_of!(OUT) as *const f64}
}
#[no_mangle] pub extern "C" fn press_energy(energy:f64,q:f64,press_age:f64,launch_age:f64)->f64{
 let p=press_age<1050.;let l=launch_age<1050.;
 clamp(energy+if p&&l{0.105}else if p||l{0.}else{-0.29}-0.22*(1.-q),0.,1.)
}
#[no_mangle] pub extern "C" fn contact_window(t:f64,d:f64)->i32{(d-t<=0.48_f64.min(d*0.38)) as i32}
#[no_mangle] pub extern "C" fn pose_weight(t:f64)->i32{
 let hip=smooth(t/0.72)*97.;let knee=smooth((t-0.22)/0.78)*96.;
 if hip>=60.&&knee<=20.{1}else if hip<=20.&&knee<=10.{0}else{2}
}
#[no_mangle] pub extern "C" fn fall_step(dt:f64,q:f64,y:f64,v:f64,g:f64)->*const f64{
 let vv=if q<0.48{v-g*dt}else{v};let yy=if q<0.48{y+vv*dt}else{lerp(y,0.,1.-(-dt*7.).exp())};
 unsafe{OUT=[yy,vv,0.,0.,0.,0.,0.,0.];core::ptr::addr_of!(OUT) as *const f64}
}
#[no_mangle] pub extern "C" fn board_press(t:f64,high:f64,energy:f64,land_flip:f64,land_twist:f64)->*const f64{
 let q=clamp(t/0.30,0.,1.);let load=(core::f64::consts::PI*q).sin();let angle=high*(1.-2.*smooth(q));
 let lf=land_flip.sin().atan2(land_flip.cos());let lt=land_twist.sin().atan2(land_twist.cos());let k=1.-smooth(q/0.78);let balance=lf*load;
 let recovery=if lf.abs()>0.436{balance.signum()*(core::f64::consts::PI*clamp(q/0.78,0.,1.)).sin()*0.65}else{0.};
 unsafe{OUT=[q,load,angle,lf*k,lt*k,(0.15+0.075*energy)*load,balance,recovery];core::ptr::addr_of!(OUT) as *const f64}
}

// Persistent authoritative session: phase, phase time, side, count, energy, quality, streak.
static mut SIM:[f64;7]=[1.,0.,0.,0.,0.30,1.,0.];
#[no_mangle] pub extern "C" fn sim_state()->*const f64{core::ptr::addr_of!(SIM) as *const f64}
#[no_mangle] pub extern "C" fn sim_init(phase:i32,t:f64,j:i32,count:f64,energy:f64,quality:f64,streak:f64){unsafe{SIM=[phase as f64,t,j as f64,count,energy,quality,streak];}}
#[no_mangle] pub extern "C" fn sim_tick(dt:f64){unsafe{SIM[1]+=dt;}}
#[no_mangle] pub extern "C" fn sim_action(start:i32,age:f64,finishing:i32)->i32{unsafe{phase_action(SIM[0] as i32,SIM[1],start,age,finishing,SIM[4])}}
#[no_mangle] pub extern "C" fn sim_command(op:i32,a:f64,b:f64)->i32{
 let s=unsafe{&mut*core::ptr::addr_of_mut!(SIM)};let phase=s[0] as i32;
 match op{
 0=>{s[0]=0.;s[1]=0.;s[4]=0.;},
 1 if phase==0||phase==1=>{s[0]=2.;s[1]=0.;},
 2 if phase==0=>{s[0]=1.;s[1]=0.;s[4]=0.30;},
 3 if phase==2=>{s[4]=0.30;},
 4 if phase==2||phase==4=>{s[0]=5.;s[1]=0.;},
 5 if phase==5=>{s[2]=1.-s[2];s[4]*=0.72;},
 6 if phase==5=>{s[0]=if a!=0.{3.}else{4.};},
 7 if phase==3||phase==4=>{s[1]=0.;s[3]+=1.;if phase==3{s[4]=0.30;s[6]=0.;}},
 8 if phase==3=>{s[0]=1.;s[1]=0.;},
 9 if phase==4=>{s[4]=press_energy(s[4],s[5],a,b);s[2]=1.-s[2];return phase_action(4,s[1],0,f64::INFINITY,0,s[4]);},
 10 if phase==4=>{s[0]=0.;s[1]=0.;},
 11=>{s[6]+=1.;s[4]=clamp(s[4]+0.15*a-0.10*(1.-a),0.30,1.);},
 12 if phase==5=>{s[5]=a;},
 _=>return -1
 }0
}
