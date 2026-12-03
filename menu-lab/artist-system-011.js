import * as T from 'three';
export * from './artist-system-010.js';
const styles={'male-middle':'man-bun','male-swept':'anime-sweep'};
export function hasHair011(body){return !!styles[body.profile.id];}
export function installHair011(body,scene){
 const head=body.rest.find(([b])=>/^head$/i.test(b.name))?.[0];if(!head)return false;
 const style=styles[body.profile.id];if(!style)return false;
 body.pivot.updateWorldMatrix(true,true);
 const q=body.pivot.getWorldQuaternion(new T.Quaternion()),a=new T.Group();a.name='hair-011-'+style;
 a.position.copy(head.getWorldPosition(new T.Vector3())).add(new T.Vector3(0,.112,-.022).applyQuaternion(q));a.quaternion.copy(q);scene.add(a);head.attach(a);
 const base=new T.MeshStandardMaterial({color:body.profile.hair,roughness:.88});
 const tint=base.clone();tint.color.multiplyScalar(1.13);
 function mesh(geo,mat,x,y,z,sx=1,sy=1,sz=1){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;a.add(m);return m;}
 function lock(points,width,depth,mat){
  const c=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),p=[],idx=[],N=9,R=7;
  for(let i=0;i<=N;i++){const t=i/N,v=c.getPoint(t),d=c.getTangent(t).normalize(),side=new T.Vector3(0,0,1).cross(d).normalize();if(side.lengthSq()<.1)side.set(1,0,0);const up=d.clone().cross(side).normalize(),r=(.55+.45*Math.sin(Math.PI*t))*(1-Math.pow(t,3.2))+.012;
   for(let j=0;j<R;j++){const h=j/R*Math.PI*2,w=v.clone().addScaledVector(side,Math.cos(h)*width*r).addScaledVector(up,Math.sin(h)*depth*r);p.push(w.x,w.y,w.z);}}
  for(let i=0;i<N;i++)for(let j=0;j<R;j++){const n=(j+1)%R,k=i*R+j,l=i*R+n;idx.push(k,l,k+R,l,l+R,k+R);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();return mesh(g,mat,0,0,0);
 }
 // Short scalp cap follows the original head envelope, with a higher side hairline.
 const cap=new T.SphereGeometry(1,24,16,0,Math.PI*2,0,Math.PI*.56);
 mesh(cap,base,0,.005,-.006,.107,.120,.115);
 if(style==='man-bun'){
  // Smooth pulled-back crown, short sides, compact tied knot high at the back.
  mesh(new T.SphereGeometry(1,20,12),base,0,.060,-.025,.100,.082,.113);
  for(let i=0;i<5;i++){const x=(i-2)*.028;lock([[x,.088,.068],[x*.85,.133,.012],[x*.56,.117,-.092],[x*.3,.097,-.133]],.022,.013,i%2?tint:base);}
  mesh(new T.SphereGeometry(1,16,12),base,0,.110,-.139,.058,.056,.055);
  mesh(new T.SphereGeometry(1,12,8),tint,0,.139,-.143,.047,.034,.048);
  const tie=mesh(new T.TorusGeometry(.035,.005,5,16),new T.MeshStandardMaterial({color:0x171719,roughness:.9}),0,.103,-.110);tie.rotation.x=.45;
 }else{
  // Layered asymmetrical crown and tapered fringe, anime-inspired but proportionate.
  const strands=[
   [[-.079,.058,-.026],[-.093,.129,-.014],[-.076,.164,.018],[-.025,.186,.018]],
   [[-.056,.075,-.063],[-.038,.145,-.038],[.018,.182,-.006],[.081,.172,.040]],
   [[-.015,.085,-.073],[.022,.156,-.036],[.074,.167,.008],[.126,.133,.044]],
   [[.037,.076,-.073],[.087,.129,-.054],[.111,.128,-.015],[.137,.085,.020]],
   [[-.081,.067,.017],[-.047,.139,.051],[.015,.142,.094],[.063,.052,.109]],
   [[-.052,.094,.035],[-.003,.153,.063],[.054,.129,.100],[.097,.034,.088]],
   [[-.086,.077,.037],[-.091,.102,.069],[-.087,.054,.096],[-.068,.011,.084]],
   [[.044,.075,.020],[.089,.115,.045],[.113,.069,.061],[.105,.024,.044]],
   [[-.065,.062,-.075],[-.035,.119,-.107],[.008,.111,-.133],[.041,.062,-.134]]
  ];
  strands.forEach((v,i)=>lock(v,i<4?.039:.032,i<4?.034:.024,i%3===0?tint:base));
 }
 return true;
}
export function hair011Report(body){const style=styles[body.profile.id]??null;let meshes=0,triangles=0,finite=true;body.pivot.traverse(o=>{if(o.name==='hair-011-'+style)o.traverse(m=>{if(m.isMesh){meshes++;const g=m.geometry;triangles+=(g.index?.count??g.attributes.position.count)/3;finite&&=g.attributes.position.array.every(Number.isFinite);}});});return {style,meshes,triangles,finite};}
