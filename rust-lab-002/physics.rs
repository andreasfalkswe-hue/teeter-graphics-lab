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
