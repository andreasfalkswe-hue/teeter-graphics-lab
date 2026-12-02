#![no_std]
#[panic_handler] fn panic(_: &core::panic::PanicInfo)->!{loop{}}
static mut OUT:[f64;4]=[0.;4];
#[no_mangle] pub extern "C" fn sample(t:f64,h:f64,turns:f64)->*const f64 {
let p=t.clamp(0.,1.); let y=4.*h*p*(1.-p);
let a=turns*6.283185307179586*p;
let u=(p/0.18).clamp(0.,1.).min(((1.-p)/0.18).clamp(0.,1.));
let tuck=u*u*(3.-2.*u);
unsafe { OUT=[y,a,tuck,p]; core::ptr::addr_of!(OUT) as *const f64 }
}
