// Explicit Rust backend; missing WASM is a hard failure, never silently JS.
const response=await fetch(new URL('./physics.wasm',import.meta.url));
if(!response.ok)throw Error('Rust 002 WASM HTTP '+response.status);
const {instance}=await WebAssembly.instantiate(await response.arrayBuffer());
const w=instance.exports;
export const engineStats={backend:'rust-wasm-002',flight:0,twist:0,flex:0,arc:0};
const view=p=>new Float64Array(w.memory.buffer,p,8);
export function flightRust(...args){engineStats.flight++;return view(w.flight(...args));}
export function twistRust(...args){engineStats.twist++;return view(w.twist(...args));}
export function flexRust(...args){engineStats.flex++;return view(w.flex(...args));}
export function arcRust(...args){engineStats.arc++;return w.arc(...args);}
