import * as T from 'three';
export * from './artist-system-010.js';
const styles={'male-middle':'man-bun','male-swept':'anime-sweep'};
export function hasHair011(body){return !!styles[body.profile.id];}
export function installHair011(body,scene){
 const head=body.rest.find(([b])=>/^head$/i.test(b.name))?.[0],style=styles[body.profile.id];if(!head||!style)return false;
 body.pivot.updateWorldMatrix(true,true);
 const q=body.pivot.getWorldQuaternion(new T.Quaternion()),a=new T.Group();a.name='hair-011-'+style;
 a.position.copy(head.getWorldPosition(new T.Vector3())).add(new T.Vector3(0,.112,-.022).applyQuaternion(q));a.quaternion.copy(q);scene.add(a);head.attach(a);a.updateWorldMatrix(true,true);
 const blonde=style==='anime-sweep',rootColor=new T.Color(blonde?0x806039:0x302018),midColor=new T.Color(blonde?0xc2a365:0x493023),tipColor=new T.Color(blonde?0xe4cc8b:0x64452e);
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.89,side:T.DoubleSide});
 const inv=a.matrixWorld.clone().invert(),triangles=[],points=[];
 // Capture the real visible skull surface in metre coordinates, including the variant face sculpt.
 body.model.traverse(o=>{if(!o.isSkinnedMesh||!o.userData.visibleSkin)return;const pos=o.geometry.attributes.position,idx=o.geometry.index;const verts=[];o.skeleton.update();for(let i=0;i<pos.count;i++){const p=o.getVertexPosition(i,new T.Vector3()).applyMatrix4(o.matrixWorld).applyMatrix4(inv);verts.push(p);if(p.y>-.025&&p.y<.24&&Math.abs(p.x)<.17&&Math.abs(p.z)<.18)points.push(p);}
 for(let k=0;k<(idx?.count??pos.count);k+=3){const v=[0,1,2].map(j=>verts[idx?idx.getX(k+j):k+j]);if(v.every(p=>p&&p.y>-.065&&p.y<.28&&Math.abs(p.x)<.18&&Math.abs(p.z)<.23))triangles.push(v);}});
 if(points.length<10||triangles.length<10)throw Error('Hair fitting: scalp surface unavailable');
 const top=Math.max(...points.map(p=>p.y)),upper=points.filter(p=>p.y>top-.09),x0=(Math.min(...upper.map(p=>p.x))+Math.max(...upper.map(p=>p.x)))/2,z0=(Math.min(...upper.map(p=>p.z))+Math.max(...upper.map(p=>p.z)))/2;
 const center=new T.Vector3(x0,top-.084,z0);
 const ray=new T.Ray(),hit=new T.Vector3(),dir=new T.Vector3();
 let hits=0,misses=0;
 function surface(theta,phi,offset=0){
  dir.set(Math.sin(theta)*Math.sin(phi),Math.cos(theta),Math.sin(theta)*Math.cos(phi));
  ray.origin.copy(center).addScaledVector(dir,.29);ray.direction.copy(dir).negate();
  let best=Infinity;for(const [v,w,u] of triangles){if(ray.intersectTriangle(v,w,u,false,hit)){const d=hit.distanceTo(ray.origin);if(d<best)best=d;}}
  if(!Number.isFinite(best)){misses++;const near=points.reduce((best,p)=>{const d=p.clone().sub(center),score=d.clone().normalize().dot(dir);return !best||score>best.score?{score,p}:best;},null);return near.p.clone().addScaledVector(dir,offset);}
  hits++;return center.clone().addScaledVector(dir,.29-best+offset);
 }
 function edge(phi){const front=Math.cos(phi),side=Math.abs(Math.sin(phi));return (blonde?1.09:1.04)+.27*Math.max(0,-front)-.14*side+.025*Math.sin(phi*7)+.012*Math.sin(phi*13);}
 const pos=[],col=[],idx=[],N=18,R=64;
 // Every ring follows the real skull; feather the hairline into the skin rather than leaving a thick rim.
 for(let i=0;i<=N;i++)for(let j=0;j<=R;j++){const f=i/N,phi=j/R*Math.PI*2,theta=.006+edge(phi)*f;
 const thickness=(blonde?.0075:.0048)*Math.pow(Math.sin(Math.PI*(.06+.94*f)),.65)+.0007;
 const p=surface(theta,phi,thickness);pos.push(p.x,p.y,p.z);
 const grain=.5+.5*Math.sin(phi*63+theta*7+Math.sin(phi*11)*.7),c=rootColor.clone().lerp(midColor,.20+.48*grain+.17*(1-f));if(f>.9)c.lerp(new T.Color(body.profile.skin),.18*(f-.9)/.1);col.push(c.r,c.g,c.b);
 }
 for(let i=0;i<N;i++)for(let j=0;j<R;j++){const k=i*(R+1)+j,l=k+1,m=k+R+1;idx.push(k,m,l,l,m,m+1);}
 function mesh(p,c,ix){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,material);m.castShadow=true;a.add(m);return m;}
 mesh(pos,col,idx);
 function lock(pts,width,depth,highlight=0){
  const curve=new T.CatmullRomCurve3(pts),p=[],c=[],ix=[],N=10,R=7;
  for(let i=0;i<=N;i++){const t=i/N,v=curve.getPoint(t),d=curve.getTangent(t).normalize(),radial=v.clone().sub(center).normalize(),side=radial.clone().cross(d).normalize();if(side.lengthSq()<.1)side.set(1,0,0);const up=d.clone().cross(side).normalize(),r=.68+.32*Math.sin(Math.PI*t);const taper=Math.max(.018,(1-Math.pow(t,2.4))*r);
   for(let j=0;j<R;j++){const h=j/R*Math.PI*2,w=v.clone().addScaledVector(side,Math.cos(h)*width*taper).addScaledVector(up,Math.sin(h)*depth*taper);p.push(w.x,w.y,w.z);const color=rootColor.clone().lerp(midColor,Math.min(1,.17+t*.80)).lerp(tipColor,(.10+highlight*.16)*(.5+.5*Math.sin(h))*t);c.push(color.r,color.g,color.b);}}
  for(let i=0;i<N;i++)for(let j=0;j<R;j++){const k=i*R+j,l=i*R+(j+1)%R;ix.push(k,l,k+R,l,l+R,k+R);}mesh(p,c,ix);
 }
 if(!blonde){
  const knot=surface(.75,Math.PI,.025);
  for(let i=0;i<9;i++){const phi=-1.05+i*.2625;lock([surface(.93,phi,.002),surface(.56,phi,.007),surface(.22,phi,.008),surface(.52,Math.PI+phi*.3,.009),knot.clone()],.008,.0035,i%3);}
  // Small, textured tied knot; no extra crown sphere.
  const bun=new T.SphereGeometry(1,24,16),p=bun.attributes.position,c=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),w=1+.075*Math.sin(Math.atan2(z,x)*9+y*6);p.setXYZ(i,knot.x+x*.037*w,knot.y+y*.037*w,knot.z+z*.035*w);const color=rootColor.clone().lerp(midColor,.35+.35*Math.sin(Math.atan2(z,x)*9+y*6));c.push(color.r,color.g,color.b);}mesh(Array.from(p.array),c,Array.from(bun.index.array));bun.dispose();
 }else{
  // Anime crown: the scalp-fitted cap and blonde palette stay exactly as in 003C.
  // Build volume with individual swept, tapered locks, not a second scalp shell.
  for(let i=0;i<11;i++){
   const phi=-1.52+i*.29,root=surface(.75+.08*Math.sin(i),phi,.0015),
    mid=surface(.30,phi+.35,.010),crest=surface(.25,phi+.76,.010),
    tip=surface(.55+(i%3)*.10,phi+1.02,.010);
   const lift=.022+.024*Math.sin(Math.PI*(i+1)/12),sweep=.014+(i%3)*.006;
   mid.y+=lift*.48;mid.x+=sweep*.35;crest.y+=lift;crest.x+=sweep*.75;
   tip.y+=lift+.012+(i%4)*.005;tip.x+=sweep+.009;tip.z+=.008*Math.cos(phi);
   lock([root,mid,crest,tip],.019+(i%3)*.0035,.0105+(i%2)*.002,i%3);
  }
  // Six larger asymmetric bangs; roots overlap the fitted hairline, tips stay separate.
  for(let i=0;i<6;i++){
   const phi=-.98+i*.29,root=surface(.28,phi,.003),mid=surface(.56,phi+.22,.013),
    tip=surface(1.02+(i%3)*.075,phi+.40,.005);
   mid.y+=.019+(i%3)*.005;mid.z+=.013;
   tip.y-=.014+(i%3)*.009;tip.z+=.013+(i%2)*.006;tip.x+=.009;
   lock([root,mid,tip],.016+(i%3)*.0025,.0085,i%3);
  }
  // Shorter, swept-back side and rear locks blend into the unchanged scalp cap.
  for(let i=0;i<7;i++){
   const phi=1.48+i*.60,root=surface(.42,phi,.003),mid=surface(.58,phi+.23,.010),tip=surface(.94,phi+.39,.007);
   mid.y+=.009;tip.y+=.008+(i%3)*.007;tip.add(new T.Vector3(Math.sin(phi)*.011,0,Math.cos(phi)*.014));
   lock([root,mid,tip],.014+(i%2)*.003,.0075,i%3);
  }
 }
 a.userData.fit={hits,misses,scalpTop:top,scalpTriangles:triangles.length,blonde};
 return true;
}
export function hair011Report(body){const style=styles[body.profile.id]??null;let meshes=0,triangles=0,finite=true,fit=null;body.pivot.traverse(o=>{if(o.name==='hair-011-'+style){fit=o.userData.fit;o.traverse(m=>{if(m.isMesh){meshes++;const g=m.geometry;triangles+=(g.index?.count??g.attributes.position.count)/3;finite&&=g.attributes.position.array.every(Number.isFinite);}});}});return {style,meshes,triangles,finite,fit};}
