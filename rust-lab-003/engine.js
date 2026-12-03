// Explicit Rust 003, no fallback. WASM scratch views are synchronous and not retained across calls.
const response=await fetch(new URL('./physics.wasm',import.meta.url));
if(!response.ok)throw Error('Rust 003 WASM HTTP '+response.status);
const {instance}=await WebAssembly.instantiate(await response.arrayBuffer());
const w=instance.exports;
export const engineStats={backend:'rust-wasm-003',flight:0,twist:0,flex:0,arc:0,aim:0,mass:0,hair:0};
const view=p=>new Float64Array(w.memory.buffer,p,8);
const input=()=>new Float64Array(w.memory.buffer,w.scratch(),1024);
export function flightRust(...args){engineStats.flight++;return view(w.flight(...args));}
export function twistRust(...args){engineStats.twist++;return view(w.twist(...args));}
export function flexRust(...args){engineStats.flex++;return view(w.flex(...args));}
export function arcRust(...args){engineStats.arc++;return w.arc(...args);}
export function aimRust(a,b,d,pivot,parent,q){const v=input();a.toArray(v,0);b.toArray(v,3);d.toArray(v,6);pivot.toArray(v,9);parent.toArray(v,13);q.toArray(v,17);engineStats.aim++;q.fromArray(view(w.aim_pose()));}
export function massRust(terms,matrix,total,target){const v=input();if(terms.length>(1024-16)/4)throw Error('Mass terms exceed WASM scratch');v.set(matrix.elements,0);let k=16;for(const [bone,weight] of terms){const e=bone.matrixWorld.elements;v[k++]=e[12];v[k++]=e[13];v[k++]=e[14];v[k++]=weight;}const ptr=w.mass_center(terms.length,total);if(!ptr)throw Error('Invalid mass kernel input');engineStats.mass++;return target.fromArray(view(ptr));}
export function hairRust(points,prev,root,head,back,dt,len){const n=points.length;if(n<2||n>(1024-9)/6||prev.length!==n)throw Error('Invalid hair chain');const v=input();root.toArray(v,0);head.toArray(v,3);back.toArray(v,6);for(let i=0;i<n;i++){points[i].toArray(v,9+i*3);prev[i].toArray(v,9+(n+i)*3);}if(!w.hair_step(n,dt,len))throw Error('Invalid hair step');for(let i=0;i<n;i++){points[i].fromArray(v,9+i*3);prev[i].fromArray(v,9+(n+i)*3);}engineStats.hair++;}
