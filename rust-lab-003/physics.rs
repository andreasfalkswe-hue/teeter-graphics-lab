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
