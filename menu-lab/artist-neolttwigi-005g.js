import * as T from 'three';
const smooth=u=>{u=T.MathUtils.clamp(u,0,1);return u*u*(3-2*u)};
const identitySecondary=new WeakMap();
const profiles=[
[{id:'male-middle',sex:'male',height:1.79,skin:0xb98062,hair:0x36251b,shirt:0x233d57,trousers:0x344354,style:.85},{id:'male-dreads',sex:'male',height:1.87,skin:0x70432e,hair:0x201b17,shirt:0x293d3c,shorts:0x272b30,accent:0xb66b38,identity:'dreads',style:.85},{id:'male-swept',sex:'male',height:1.81,skin:0xd1a38b,hair:0x242128,shirt:0x233d63,shorts:0xc3cbd3,accent:0x3b83c6,identity:'swept',style:.85}],
[{id:'female-middle',sex:'female',height:1.70,skin:0xc79578,hair:0x543324,shirt:0x80566d,trousers:0x344354,style:1.05},{id:'korea-yeon',sex:'female',height:1.67,skin:0xd4a182,hair:0x211c1b,shirt:0x206e62,shorts:0x244d48,accent:0xe5c990,identity:'yeon',style:1.05},{id:'korea-hana',sex:'female',height:1.62,skin:0xc89679,hair:0x241d1a,shirt:0x9c4c60,shorts:0x3d4961,accent:0xe5d1b5,identity:'hana',style:1.05}]];
export function artistProfile(sex,id=0){const i=sex==='female'?1:0;id=Math.max(0,Math.min(2,Math.round(Number(id)||0)));const p=profiles[i][id];return {...p,variant:id,body:50,heightDefault:50,canonicalHeight:profiles[i][0].height,trousers:p.trousers??p.shorts};}
export function artistDefaults(id=0){return {id:Math.max(0,Math.min(2,Math.round(Number(id)||0))),body:50,height:50,style:0,face:0,level:100};}
export function artistCatalog(){return profiles.flatMap((row,i)=>row.map((p,id)=>artistProfile(i?'female':'male',id)));}
function installOutfit(source,profile){
 if(!source.isSkinnedMesh)return;
 const original=source.geometry,p=original.attributes.position,n=original.attributes.normal,si=original.attributes.skinIndex,sw=original.attributes.skinWeight,idx=original.index;
 if(!p||!n||!si||!sw||!idx)return;
 original.computeBoundingBox();const b=original.boundingBox,H=b.max.y-b.min.y,Y=b.min.y,X=(b.max.x+b.min.x)/2;
 const female=profile.sex==='female',skin=new T.Color(profile.skin),shoe=new T.Color(0x15191f),shirt=new T.Color(profile.shirt??(female?0xa64e65:0x294965)),jeans=new T.Color(profile.shorts??(female?0x304966:0x42617d));
 const C=(v)=>({x:(v.p.x-X)/H,y:(v.p.y-Y)/H,z:v.p.z/H});
 const korean=/^korea-/.test(profile.id),sport=!!profile.variant,show=profile.sex==='female'&&profile.variant===2,waist=korean?.625:sport?(show?.605:female?.650:profile.variant===1?.572:.590):.578,pantsTop=korean?.685:sport?(show?.622:female?.645:.600):.600,ankle=korean?.09:sport?(show?.455:female?.405:profile.variant===1?.335:.395):.081,cuff=korean?.27:sport?(profile.variant===1&&!female?.105:show?.137:.151):.242;
 const boneNames=source.skeleton.bones.map(b=>b.name.toLowerCase());const armWeight=v=>v.w.reduce((a,[id,w])=>a+(/(?:upperarm|lowerarm|hand|thumb|index|middle|ring|pinky)/.test(boneNames[id]||'')?w:0),0);const lowerArmWeight=v=>v.w.reduce((a,[id,w])=>a+(/(?:lowerarm|hand|thumb|index|middle|ring|pinky)/.test(boneNames[id]||'')?w:0),0);const shirtField=v=>{const {x,y}=C(v),ax=Math.abs(x),neck=(sport?(show?.831:profile.variant===1?.824:.844):.840)+.024*smooth((ax-.035)/.075);if(korean){const arm=armWeight(v),lower=lowerArmWeight(v),torso=Math.min(y-waist,neck-y,.24-ax,.66-arm);const sleeve=Math.min(arm-.20,.36-lower,neck-y,.35-ax);return Math.max(torso,sleeve);}return Math.min(y-waist,cuff-ax,neck-y);};
 const pantsField=v=>{const {y}=C(v);return korean?Math.min(pantsTop-y,y-ankle,.18-armWeight(v)):Math.min(pantsTop-y,y-ankle);};
 const verts=Array.from({length:p.count},(_,i)=>({p:new T.Vector3().fromBufferAttribute(p,i),n:new T.Vector3().fromBufferAttribute(n,i).normalize(),w:Array.from({length:4},(_,k)=>[si.getComponent(i,k),sw.getComponent(i,k)])}));
 function mix(a,b,t){const w=new Map();for(const [id,v] of a.w)w.set(id,(w.get(id)||0)+v*(1-t));for(const [id,v] of b.w)w.set(id,(w.get(id)||0)+v*t);const q=[...w].sort((a,b)=>b[1]-a[1]).slice(0,4);while(q.length<4)q.push([0,0]);const sum=q.reduce((n,a)=>n+a[1],0)||1;return {p:a.p.clone().lerp(b.p,t),n:a.n.clone().lerp(b.n,t).normalize(),w:q.map(([i,w])=>[i,w/sum])};}
 // A field is linearly interpolated along each triangle edge. Both sides use exactly the same intersections.
 function split(poly,field){const yes=[],no=[],boundary=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],fa=field(a),fb=field(b);(fa>=0?yes:no).push(a);if((fa>=0)!==(fb>=0)){const v=mix(a,b,fa/(fa-fb));yes.push(v);no.push(v);boundary.push(v);}}return {yes,no,boundary};}
 const groups={shirt:{p:[],n:[],c:[],j:[],w:[],faces:0,hems:0},jeans:{p:[],n:[],c:[],j:[],w:[],faces:0,hems:0},skin:{p:[],n:[],c:[],j:[],w:[],faces:0,hems:0}};
 // A modest tailored hem: use the actual lower-torso cross-section, but bridge
 // the anatomical grooves instead of tracing each muscle and the seat.
 const band=verts.map(C).filter(q=>Math.abs(q.y-waist)<.022&&Math.abs(q.x)<.22);
 const rx=Math.max(.085,...band.map(q=>Math.abs(q.x))),back=band.length?Math.min(...band.map(q=>q.z)):-.065,front=band.length?Math.max(...band.map(q=>q.z)):.065,zc=(front+back)/2,rz=Math.max(.04,(front-back)/2);
 function shirtDrape(P,q,depth){
   const f=smooth((.695-q.y)/(.695-waist)),near=1-smooth(Math.abs(q.y-waist)/.032);
   if(f<=0||Math.abs(q.x)>.19)return;
   const dx=q.x,dz=q.z-zc,ang=Math.atan2(dz/(rz||1),dx/(rx||1)),tx=(rx+.009)*Math.cos(ang),tz=zc+(rz+.009)*Math.sin(ang);
   const shiftX=tx-q.x,shiftZ=tz-q.z;
   const outward=shiftX*dx+shiftZ*dz;
   if(outward>0){const limit=female?.034:.024,w=(.62*f+.38*near)*depth;P.x+=T.MathUtils.clamp(shiftX*H,-limit,limit)*w;P.z+=T.MathUtils.clamp(shiftZ*H,-limit,limit)*w;}
 }
 function offset(v,k){if(k==='skin')return 0;const {x,y,z}=C(v);const field=k==='shirt'?shirtField(v):pantsField(v),edge=1-smooth(Math.abs(field)/.008);
 const base=korean?(k==='shirt'?.012:.009):sport?(k==='shirt'?(female?.019:.016):.016):(k==='shirt'?.010:.006),fold=sport?.001*Math.sin(y*64+x*28):(k==='shirt'?.0018*Math.sin(y*58+x*30):.0014*Math.sin(y*102+z*28));
 return base+fold+(k==='shirt'?.004:.0025)*edge;
 }
 function put(v,k,depth=1,normal=null,edge=false){const g=groups[k],q=C(v),d=offset(v,k)*depth,P=v.p.clone().addScaledVector(v.n,d);if(k==='shirt'&&(!korean||armWeight(v)<.15))shirtDrape(P,q,depth);g.p.push(P.x,P.y,P.z);const nn=normal||v.n;g.n.push(nn.x,nn.y,nn.z);
 let col;if(k==='skin')col=(q.y<.081?shoe:skin).clone();else{const base=k==='shirt'?shirt:jeans;const weave=.96+.025*Math.sin(q.x*460+q.y*490)+.018*Math.sin(q.z*530-q.y*385);const seam=k==='jeans'?.12*Math.exp(-Math.pow((Math.abs(q.x)-.105)/.006,2)):0;const hemBand=k==='shirt'? .10*(1-smooth(Math.abs(q.y-waist-.004)/.007)):0;const sideStitch=k==='shirt'?.045*Math.exp(-Math.pow((Math.abs(q.x)-.12)/.007,2)):0;col=base.clone().multiplyScalar(weave+seam+sideStitch-hemBand-(edge?.19:0));}
 if(korean&&k==='shirt'){const collar=1-smooth(Math.abs(q.x-(.035+(.82-q.y)*.32))/.020),band=1-smooth(Math.abs(q.y-.681)/.023),cuff=smooth((Math.abs(q.x)-.27)/.045),embroidery=Math.pow(Math.max(0,Math.cos(q.x*155)*Math.cos(q.y*185)),5);const gold=new T.Color(0xe8c789);col.lerp(new T.Color(profile.accent),Math.max(collar*.95,band*.95,cuff*.72));col.lerp(gold,Math.max(band*.6,cuff*embroidery*.95,collar*.48,embroidery*.22));}else if(sport&&k!=='skin'){const panel=smooth((Math.abs(q.x)-.069)/.045)*.8,trim=1-smooth(Math.abs((k==='shirt'?shirtField(v):pantsField(v)))/.009);col.lerp(new T.Color(profile.accent),Math.max(panel*.75,trim*.85));}g.c.push(col.r,col.g,col.b);for(const [j,w] of v.w){g.j.push(j);g.w.push(w);}
 }
 function fan(poly,k){if(poly.length<3)return;for(let i=1;i<poly.length-1;i++){put(poly[0],k);put(poly[i],k);put(poly[i+1],k);groups[k].faces++;}}
 function hem(pair,k){if(pair.length!==2)return;const [a,b]=pair,edge=b.p.clone().sub(a.p),nn=edge.cross(a.n.clone().add(b.n).normalize()).normalize();for(const [v,d] of [[a,0],[b,0],[b,1],[a,0],[b,1],[a,1]])put(v,k,d,nn,true);groups[k].hems+=2;}
 for(let i=0;i<idx.count;i+=3){const tri=[verts[idx.getX(i)],verts[idx.getX(i+1)],verts[idx.getX(i+2)]],shirtCut=split(tri,shirtField);
 fan(shirtCut.yes,'shirt');hem(shirtCut.boundary,'shirt');const pantCut=split(korean?shirtCut.no:tri,pantsField);fan(pantCut.yes,'jeans');hem(pantCut.boundary,'jeans');const exposed=korean?pantCut:split(shirtCut.no,pantsField);fan(exposed.no,'skin');}
 function make(k,name){const a=groups[k];if(!a.faces)return null;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(a.n,3));g.setAttribute('color',new T.Float32BufferAttribute(a.c,3));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(a.j,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(a.w,4));g.computeBoundingSphere();
 const o=new T.SkinnedMesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:k==='skin'?.83:.96,side:k==='skin'?T.FrontSide:T.DoubleSide}));o.name=name;o.userData.garment=k!=='skin';o.userData.visibleSkin=k==='skin';o.userData.outfitStats={faces:a.faces,hems:a.hems,vertices:a.p.length/3};o.position.copy(source.position);o.quaternion.copy(source.quaternion);o.scale.copy(source.scale);o.bind(source.skeleton,source.bindMatrix);o.bindMode=source.bindMode;o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;source.parent.add(o);return o;}
 const top=make('shirt','TEETER_Tshirt'),bottom=make('jeans','TEETER_Jeans'),exposed=make('skin','TEETER_visibleSkin');
 if(top&&bottom&&exposed){source.material.visible=false;source.castShadow=false;source.userData.collisionReference=true;}
}

function sculptHair(profile){const female=profile.sex==='female',geo=new T.SphereGeometry(1,80,40,0,Math.PI*2,0,Math.PI*.61),pos=geo.attributes.position,colors=new Float32Array(pos.count*3);for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),a=Math.atan2(z,x),t=Math.acos(T.MathUtils.clamp(y,-1,1)),grain=Math.sin(a*25+t*(female?5:12)+.7*Math.sin(a*3)),locks=Math.sin(a*9+t*5),edge=smooth(t/.25);const ripple=1+edge*(.025*grain+.022*locks);const asym=1+.025*Math.sin(a*3)*edge;const front=female?smooth((z-.12)/.65)*smooth((t-.85)/.95):0;pos.setXYZ(i,x*ripple*asym,y*ripple+.32*front,z*ripple-.09*front);const tone=.91+.065*grain+.025*locks;colors.set([tone,tone,tone],i*3);}geo.setAttribute('color',new T.BufferAttribute(colors,3));geo.computeVertexNormals();return geo;}

function sculptIdentity(mesh,p){
 if(!p.variant)return;
 const g=mesh.geometry,a=g.attributes.position;g.computeBoundingBox();const b=g.boundingBox,H=b.max.y-b.min.y,Y=b.min.y,X=(b.max.x+b.min.x)/2,Z=(b.max.z+b.min.z)/2;
 const params={dreads:[.12,.075,-.035],swept:[-.09,-.055,.035],puff:[.075,.045,-.02],circus:[-.07,-.04,.02],yeon:[.045,.025,-.014],hana:[-.045,-.035,.018]}[p.identity];if(!params)return;
 for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i),h=(y-Y)/H;const mask=smooth((h-.835)/.045),jaw=1-smooth((h-.90)/.06),front=smooth(((z-Z)/H+.005)/.075);x=X+(x-X)*(1+mask*(params[0]*jaw+params[1]*(1-jaw)));z+=H*mask*front*params[2]*.12;y+=H*mask*jaw*params[2]*.12;a.setXYZ(i,x,y,z);}
 a.needsUpdate=true;g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
}
function identityAnchor(body,bone,x,y,z,scene){const g=new T.Group();body.pivot.updateWorldMatrix(true,true);const q=body.pivot.getWorldQuaternion(new T.Quaternion());g.position.copy(bone.getWorldPosition(new T.Vector3())).add(new T.Vector3(x,y,z).applyQuaternion(q));g.quaternion.copy(q);scene.add(g);bone.attach(g);return g;}
function hairMesh(parent,geo,mat,x,y,z,sx=1,sy=1,sz=1){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m;}
function installIdentityHair(body,root,scene){
 const p=body.profile,head=body.rest.find(([b])=>/^head$/i.test(b.name))?.[0];if(!head)return;
 const a=identityAnchor(body,head,0,.112,-.022,scene),mat=new T.MeshStandardMaterial({color:p.hair,roughness:.93});
 const capGeo=sculptHair(p);const capMat=new T.MeshStandardMaterial({color:p.hair,vertexColors:true,roughness:.94});
 const cap=hairMesh(a,capGeo,capMat,0,.012,0,.109,p.identity==='dreads'?.132:.146,.118);
 const st={kind:p.identity,chains:[],panels:null,angle:0,velocity:0,last:0,lastFlip:0,updates:0,amount:0};identitySecondary.set(body,st);
 if(p.identity==='dreads'){
  // Eight low-poly curved locks: one mesh per lock, no per-frame mesh allocation.
  for(let i=0;i<8;i++){const angle=Math.PI*(.16+.68*i/7),x=.090*Math.cos(angle),z=-.101*Math.sin(angle),group=new T.Group();group.name='artist-dread-'+i;group.position.set(x,.055,z);a.add(group);const len=.23+.075*Math.sin(Math.PI*i/7),curve=new T.CatmullRomCurve3([new T.Vector3(0,0,0),new T.Vector3(x*.22,-.07,-.025),new T.Vector3(x*.35,-len*.62,-.06),new T.Vector3(x*.24,-len,-.075)]);const geo=new T.TubeGeometry(curve,10,.014,5,false);hairMesh(group,geo,mat,0,0,0);st.chains.push(group);}
 }else if(p.identity==='swept'){
  cap.scale.set(.108,.151,.117);cap.rotation.z=-.10;
  for(let i=0;i<5;i++){const m=hairMesh(a,new T.SphereGeometry(1,12,8),mat,-.047+i*.021,.095+i*.003,.027,.039,.037,.089);m.rotation.y=-.44;m.rotation.z=-.2;}
  }else if(p.identity==='yeon'){
  cap.scale.set(.108,.135,.116);
  const bun=hairMesh(a,new T.SphereGeometry(1,20,12),mat,0,.068,-.135,.067,.055,.069);
  st.hairJoints=[];for(const sign of [-1,1]){const lock=new T.Group();lock.position.set(sign*.054,.048,-.14);a.add(lock);hairMesh(lock,new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(),new T.Vector3(sign*.018,-.042,-.011),new T.Vector3(sign*.024,-.085,-.023)]),8,.007,5,false),mat,0,0,0);st.hairJoints.push({g:lock,index:0,sign,pitch:0,yaw:0,vx:0,vz:0});}
  const band=new T.MeshStandardMaterial({color:0x8f3e52,roughness:.85});
  const tie=hairMesh(a,new T.TorusGeometry(.047,.006,6,20),band,0,.067,-.16);tie.rotation.x=.1;
 }else if(p.identity==='hana'){
  cap.scale.set(.108,.139,.116);
  const braid=new T.Group();braid.position.set(0,.065,-.113);a.add(braid);
  st.hairJoints=[];let parent=braid;
  for(let j=0;j<8;j++){const joint=new T.Group();joint.position.set(0,j?-.027:0,j?-.007:-.022);joint.name='origins-braid-'+j;parent.add(joint);
  for(const side of [-1,1]){const lock=hairMesh(joint,new T.SphereGeometry(1,10,8),mat,side*.014,0,0,.027,.031,.024);lock.rotation.z=side*.35;}
  st.hairJoints.push({g:joint,index:j,sign:1,pitch:0,yaw:0,vx:0,vz:0});parent=joint;}
  const ribbon=new T.MeshStandardMaterial({color:0xc8b38f,roughness:.82});hairMesh(parent,new T.BoxGeometry(.047,.021,.048),ribbon,0,-.018,-.007);
 }else if(p.identity==='puff'){
  cap.scale.set(.109,.13,.115);
  const puffGeo=new T.IcosahedronGeometry(1,2),pp=puffGeo.attributes.position;for(let i=0;i<pp.count;i++){const f=1+.09*Math.sin(pp.getX(i)*27+pp.getY(i)*19+pp.getZ(i)*21);pp.setXYZ(i,pp.getX(i)*f,pp.getY(i)*f,pp.getZ(i)*f);}puffGeo.computeVertexNormals();
  hairMesh(a,puffGeo,mat,0,.145,-.079,.101,.095,.102);
 }else{
  cap.scale.set(.105,.140,.112);hairMesh(a,new T.SphereGeometry(1,16,12),mat,0,.09,-.13,.061,.061,.063);
  hairMesh(a,new T.TorusGeometry(.045,.007,5,16),new T.MeshStandardMaterial({color:0x9bd5c5,roughness:.7}),0,.09,-.18);
 }
}
// Origins B: layered chima-inspired stage costume. Render-only, fixed topology.
// The collision envelope uses bone-centred capsules, not a full cloth solver.
function installSkirt(body,root,scene){
 const hip=body.rest.find(([b])=>/^(hips|pelvis)$/i.test(b.name))?.[0]||body.limbs[0].thigh.parent;
 const anchor=new T.Group();anchor.name='origins-g-waist-lock';body.pivot.updateWorldMatrix(true,true);
 anchor.position.copy(body.pivot.localToWorld(new T.Vector3(0,body.profile.height*.155,-.008)));
 anchor.quaternion.copy(body.pivot.getWorldQuaternion(new T.Quaternion()));scene.add(anchor);hip.attach(anchor);
 const n=48,rows=12,yeon=body.profile.identity==='yeon',layers=[],palette=yeon?[0x155d60,0x2d8d85,0xf2c989,0xa84856]:[0x4a2d68,0x8e416c,0xecc88d,0x334969];
 for(let layer=0;layer<2;layer++){
 const positions=new Float32Array((n+1)*rows*3),colors=new Float32Array(positions.length),idx=[];
 const base=new T.Color(palette[layer]),gold=new T.Color(palette[2]),accent=new T.Color(palette[3]),c=new T.Color();
 for(let j=0;j<rows;j++)for(let i=0;i<=n;i++){
 const v=j/(rows-1),a=i/n*Math.PI*2,fold=.83+.17*Math.cos(a*12);
 c.copy(base).multiplyScalar(fold*(.90+.10*v));
 if(j===0||j===rows-1)c.copy(gold);else if(j===rows-2)c.lerp(accent,.70);
 else if(layer===1&&j>=7){const floral=Math.pow(Math.max(0,Math.cos(a*12+(j%2)*.7)),6);c.lerp(gold,floral*.72);}
 c.toArray(colors,(j*(n+1)+i)*3);
 if(j<rows-1&&i<n){const k=j*(n+1)+i,b=k+n+1;idx.push(k,b,k+1,k+1,b,b+1);}
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));geo.setAttribute('color',new T.BufferAttribute(colors,3));geo.setIndex(idx);
 const skirt=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.65,metalness:.035}));skirt.name='origins-b-layer-'+layer;skirt.frustumCulled=false;skirt.castShadow=true;anchor.add(skirt);layers.push({geo,skirt});
 }
 const st=identitySecondary.get(body);
 st.panels={body,geo:layers[0].geo,n,rows,anchor,layers,yeon,inv:new T.Matrix4(),point:new T.Vector3(),samples:Array.from({length:22},()=>new T.Vector3()),legs:Array.from({length:26},()=>new T.Vector3()),report:null,seat:seatSamples(body),hip,waistRest:[],workspace:[]};
 writeSkirt(st,0,0,0,50);
}
// E: sample the actual skinned seat surface using bounded rest-mesh bins; smooth overlapping safety envelopes.
function seatSamples(body){const out=[];body.model.traverse(o=>{if(!o.isSkinnedMesh||!o.userData.collisionReference)return;const p=o.geometry.attributes.position;o.geometry.computeBoundingBox();const b=o.geometry.boundingBox,h=b.max.y-b.min.y,cx=(b.min.x+b.max.x)/2,cz=(b.min.z+b.max.z)/2;const bins=new Map();for(let i=0;i<p.count;i++){const y=(p.getY(i)-b.min.y)/h,x=(p.getX(i)-cx)/h,z=(p.getZ(i)-cz)/h;if(y<.475||y>.635||Math.abs(x)>.17)continue;const a=Math.atan2(z,x),key=Math.min(3,Math.floor((y-.475)/.16*4))*12+Math.min(11,Math.floor((a+Math.PI)/(2*Math.PI)*12));const r=x*x+z*z;if(!bins.has(key)||bins.get(key).r<r)bins.set(key,{i,r});}for(const q of bins.values())out.push({mesh:o,index:q.i,point:new T.Vector3()});});return out;}
// Pose-following cross-sections, leg envelope and hand exclusion on each angular ray.
function writeSkirt(st,sway,flare,phase,shape){
 const {body,n,rows,anchor,layers,yeon,inv,samples,legs,seat,workspace,waistRest}=st.panels;
 body.model.updateMatrixWorld(true);anchor.updateWorldMatrix(true,false);inv.copy(anchor.matrixWorld).invert();const updated=new Set();for(const q of seat){if(!updated.has(q.mesh)){q.mesh.skeleton.update();updated.add(q.mesh);}q.mesh.getVertexPosition(q.index,q.point).applyMatrix4(q.mesh.matrixWorld).applyMatrix4(inv);}
 const local=b=>b.getWorldPosition(new T.Vector3()).applyMatrix4(inv);
 let handCount=0,legCount=0;const hips=[],knees=[],ankles=[];
 for(const l of body.limbs){
 const a=local(l.fore),b=local(l.hand),dir=b.clone().sub(a).normalize();
 for(let k=0;k<6;k++)samples[handCount++].copy(a).lerp(b,k/5);
 for(let k=1;k<=5;k++)samples[handCount++].copy(b).addScaledVector(dir,k*.026);
 const h=local(l.thigh),kn=local(l.shin),f=local(l.foot);hips.push(h);knees.push(kn);ankles.push(f);
 for(let k=0;k<8;k++)legs[legCount++].copy(h).lerp(kn,k/7);
 for(let k=1;k<=5;k++)legs[legCount++].copy(kn).lerp(f,k/5);
 }
 const avg=(a)=>a[0].clone().lerp(a[1],.5),hip=avg(hips),knee=avg(knees);
 const down=new T.Vector3(0,-1,0),thigh=knee.clone().sub(hip).normalize();
 // F: the fabric can fold forward but its hem cannot fly up past the waist.
 // Curving downward and damping the flare keeps a tuck from becoming an umbrella.
 const bend=smooth(Math.max(0,thigh.z)/.75),axis=down.clone().lerp(thigh,.75*bend);
 axis.y=Math.min(-.24,axis.y);axis.normalize();
 const ex=new T.Vector3(1,0,0),ez=new T.Vector3().crossVectors(axis,ex).normalize();ez.negate();
 const center=new T.Vector3(),ray=new T.Vector3(),delta=new T.Vector3(),pt=new T.Vector3();
 const t=(shape-50)/50,rxScale=1+.13*t,rzScale=1+.14*t;
 let conflicts=0,pushes=0,minHand=Infinity,minLeg=Infinity,maxPush=0,minSeat=Infinity,seatPushes=0,maxRingStep=0,waistDrift=0,waistPlaneError=0;
 const clearance=(q,points,count,radFn)=>{let d=Infinity;for(let k=0;k<count;k++)d=Math.min(d,q.distanceTo(points[k])-radFn(k));return d;};
 // These are coarse probes of body volume, not exact mesh intersection tests.
 const handRad=k=>k%11>=5?.041:.037;
 const legRad=k=>k%13<8?.084:.059;
 function far(q,c,ray,r){delta.copy(q).sub(c);const proj=delta.dot(ray),d2=delta.lengthSq()-proj*proj;return d2<r*r&&proj>-.025?proj+Math.sqrt(Math.max(0,r*r-d2)):0;}
 for(let layer=0;layer<layers.length;layer++){
 const {geo}=layers[layer],a=geo.attributes.position,len=(yeon?.66:.60)-(layer?.095:0),count=rows*n;
 const work=workspace[layer]??(workspace[layer]={dirs:new Float32Array(count*3),centers:new Float32Array(count*3),lo:new Float32Array(count),hi:new Float32Array(count),baseR:new Float32Array(count),rad:new Float32Array(count),tmp:new Float32Array(count)});const {dirs,centers,lo,hi,baseR,rad,tmp}=work;
 for(let j=0;j<rows;j++){
 const v=j/(rows-1),w=v*v,pleatGain=Math.sin(v*Math.PI*.65);
 // G: first three rings are pelvis-local, with a continuous blend into the free skirt.
 const lockDepth=.145,free=smooth((v-.18)/.42),drop=v<=.18?lockDepth*v/.18:lockDepth+(len-lockDepth)*(v-.18)/.82*(1-.23*bend);
 const ringAxis=down.clone().lerp(axis,free).normalize(),ringZ=new T.Vector3().crossVectors(ringAxis,ex).normalize().negate();
 center.copy(down).multiplyScalar(drop).lerp(down.clone().multiplyScalar(lockDepth).addScaledVector(axis,Math.max(0,drop-lockDepth)),free);
 center.y-=.025*Math.sin(Math.PI*v)*bend*free;center.z+=(-.008*w+sway*.22*w*Math.cos(phase))*free;
 const wave=w*(sway*.44+.008)*(1-.4*bend)*free;
 for(let i=0;i<n;i++){
 const index=j*n+i,ang=i/n*Math.PI*2,cs=Math.cos(ang),sn=Math.sin(ang),pleat=(.011+.014*v)*Math.cos(ang*12)*pleatGain*(1-.55*bend*free);
 const seatEase=Math.sin(Math.PI*Math.min(1,v/.58))*.026;
 const rx=(.148+.186*Math.pow(v,1.08)*(1-.34*bend*free)+pleat+flare*w*(1-.5*bend)*free+seatEase+(layer?.016*v:0))*rxScale;
 const rz=(.105+.152*Math.pow(v,1.08)*(1-.34*bend*free)+pleat+flare*w*(1-.5*bend)*free+seatEase*1.35+(layer?.016*v:0))*rzScale;
 ray.copy(ex).multiplyScalar(rx*cs).addScaledVector(ringZ,rz*sn);const base=ray.length();ray.normalize();
 const c=center.clone().addScaledVector(ringAxis,-wave*Math.sin(ang+phase));ray.toArray(dirs,index*3);c.toArray(centers,index*3);
 let lower=.065,core=.065,upper=Infinity;
 if(j>0){
 for(const q of seat){lower=Math.max(lower,far(q.point,c,ray,.037+(layer?.005:0)));core=Math.max(core,far(q.point,c,ray,.017));}if(lower>base)seatPushes++;
 for(let k=0;k<legCount;k++){lower=Math.max(lower,far(legs[k],c,ray,legRad(k)+.012));core=Math.max(core,far(legs[k],c,ray,legRad(k)*.76));}
 for(let k=0;k<handCount;k++){delta.copy(samples[k]).sub(c);const proj=delta.dot(ray),d2=delta.lengthSq()-proj*proj,r=handRad(k)+.007;if(d2<r*r&&proj>0){const near=proj-Math.sqrt(Math.max(0,r*r-d2));upper=Math.min(upper,Math.max(.06,near));}}
 }
 // Let cloth compress its conservative safety padding where the hand and
 // body envelopes overlap, retaining a smaller underlying body constraint.
 if(upper<lower){conflicts++;if(j>2)lower=core;} // retain full seat clearance in the fitted yoke
 lo[index]=j===0?base:j<=2?Math.max(base,lower):lower;hi[index]=j===0?base:j<=2?Infinity:Math.max(lower,upper);baseR[index]=base;rad[index]=Math.min(hi[index],Math.max(lo[index],base));
 }}
 // Reconcile nearby rays in both angular and vertical directions. Clamp every
 // pass to the physical bounds; do not introduce new high-frequency flutter.
 for(let pass=0;pass<4;pass++){for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const k=j*n+i;if(j===0){tmp[k]=rad[k];continue;}const l=j*n+(i+n-1)%n,r=j*n+(i+1)%n,u=Math.max(0,j-1)*n+i,d=Math.min(rows-1,j+1)*n+i;const target=.42*rad[k]+.19*(rad[l]+rad[r])+.10*(rad[u]+rad[d]);tmp[k]=Math.max(lo[k],Math.min(hi[k],target));}rad.set(tmp);}
 for(let j=0;j<rows;j++)for(let i=0;i<=n;i++){const k=j*n+i%n,radius=rad[k],base=baseR[k];if(radius<base){pushes++;maxPush=Math.max(maxPush,base-radius);}ray.fromArray(dirs,k*3);pt.fromArray(centers,k*3).addScaledVector(ray,radius);a.setXYZ(j*(n+1)+i,pt.x,pt.y,pt.z);if(j===0){const ref=waistRest[layer]??(waistRest[layer]=[]),old=ref[i];if(!old||old.shape!==shape)ref[i]={shape,p:pt.clone()};else waistDrift=Math.max(waistDrift,old.p.distanceTo(pt));waistPlaneError=Math.max(waistPlaneError,Math.abs(pt.y));}if(j>0){minHand=Math.min(minHand,clearance(pt,samples,handCount,handRad));minLeg=Math.min(minLeg,clearance(pt,legs,legCount,legRad));for(const q of seat)minSeat=Math.min(minSeat,pt.distanceTo(q.point));}maxRingStep=Math.max(maxRingStep,Math.abs(radius-rad[j*n+(i+1)%n]));}
 a.needsUpdate=true;geo.computeVertexNormals();
 }
 st.panels.report={vertices:layers.reduce((v,l)=>v+l.geo.attributes.position.count,0),triangles:layers.reduce((v,l)=>v+l.geo.index.count/3,0),layers:layers.length,pushes,maxPush,minSampleClearance:minHand,minLegClearance:minLeg,seatSamples:seat.length,seatPushes,minSeatDistance:minSeat,conflicts,bend,axis:axis.toArray(),maxRingStep,waistDrift,waistPlaneError,lockedRows:3,waistParent:anchor.parent===st.panels.hip,finite:layers.every(l=>l.geo.attributes.position.array.every(Number.isFinite))};
}
// Optional stylized neck ribbon, not a historically verified hanbok accessory.
// Small procedural mesh, attached to upper torso; no gameplay or rig changes.
function installOriginsScarf(body,scene,st){
 const neck=body.rest.find(([b])=>/^neck/i.test(b.name))?.[0];if(!neck)return;
 const anchor=identityAnchor(body,neck,0,.015,0,scene);
 const color=body.profile.identity==='yeon'?0xf0cd88:0xeac498;
 const mat=new T.MeshStandardMaterial({color,roughness:.72,side:T.DoubleSide});
 const wrap=new T.Mesh(new T.TorusGeometry(.064,.013,6,24),mat);wrap.rotation.x=Math.PI/2;wrap.scale.set(1,.86,1);anchor.add(wrap);
 const knot=new T.Mesh(new T.SphereGeometry(.027,10,8),mat);knot.position.set(.035,-.028,.068);knot.scale.set(1,.68,.70);anchor.add(knot);
 const tails=[];
 for(let k=0;k<2;k++){const rows=15,cols=5,geo=new T.BufferGeometry(),p=new Float32Array(rows*cols*3),colors=new Float32Array(p.length),idx=[];
 const gold=new T.Color(color),edge=new T.Color(body.profile.identity==='yeon'?0x267469:0x9c4c60);
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const c=(i===0||i===cols-1||j===rows-1)?edge:gold;c.toArray(colors,(j*cols+i)*3);if(j<rows-1&&i<cols-1){const a=j*cols+i,b=a+cols;idx.push(a,b,a+1,a+1,b,b+1);}}
 geo.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage));geo.setAttribute('color',new T.BufferAttribute(colors,3));geo.setIndex(idx);
 const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.72,side:T.DoubleSide}));mesh.frustumCulled=false;anchor.add(mesh);tails.push({geo,rows,cols});
 }
 st.scarf={anchor,tails};writeOriginsScarf(st,0,0,false,true);
}
function writeOriginsScarf(st,clock,amount,moving,visible){
 const scarf=st.scarf;if(!scarf)return;scarf.anchor.visible=visible;
 for(let k=0;k<scarf.tails.length;k++){
 const {geo,rows,cols}=scarf.tails[k],p=geo.attributes.position,sign=k?1:-1,len=k?.30:.23;
 for(let j=0;j<rows;j++){const v=j/(rows-1),w=v*v,wind=moving?Math.sin(clock*5-v*4+k*.8):0;
 const x=.035+sign*(.014+.052*v)+w*(.045*wind+amount*.12),y=-.035-len*v+(moving?w*(.025*wind+Math.abs(amount)*.16):0),z=.077+.115*Math.sin(v*Math.PI*.65)+w*(moving?.045*wind+Math.abs(amount)*.18:0);
 for(let i=0;i<cols;i++){const u=i/(cols-1)-.5,width=.046*(1-.23*v);p.setXYZ(j*cols+i,x+u*width,y+.010*u*v,z+.010*Math.cos(u*Math.PI*2)*v);}
 }
 p.needsUpdate=true;geo.computeVertexNormals();
 }
}

export function installVariantOutfit(source,p){installOutfit(source,p);if(p.variant)for(const o of source.parent.children)if(o.userData.visibleSkin)sculptIdentity(o,p);}
export function installVariantExtras(body,root,scene){if(!body.profile.variant)return;installIdentityHair(body,root,scene);if(body.profile.identity==='yeon'||body.profile.identity==='hana')installSkirt(body,root,scene);const st=identitySecondary.get(body);if(st?.panels){const proxy=new T.Object3D();proxy.name='artist-skirt-parameters';st.panels.anchor.add(proxy);st.proxy=proxy;installOriginsScarf(body,scene,st);}}
export function setArtistSecondary(body,{dt=0,flip=0,air=false,clock=0,shape=50,enabled=true,scarfVisible=true}={}){
 const st=identitySecondary.get(body);if(!st)return;dt=Math.max(0,Math.min(.05,dt));const diff=Math.atan2(Math.sin(flip-st.lastFlip),Math.cos(flip-st.lastFlip));st.lastFlip=flip;
 const target=air&&enabled?T.MathUtils.clamp(-diff/Math.max(.008,dt)*.055,-.42,.42):0;
 if(!enabled){st.angle=0;st.velocity=0;}else{st.velocity+=(target-st.angle)*30*dt;st.velocity*=Math.exp(-dt*9);st.angle=T.MathUtils.clamp(st.angle+st.velocity*dt,-.46,.46);}
 const amt=st.angle;st.amount=amt;st.updates++;
 if(st.hairJoints){for(const j of st.hairJoints){const u=j.index/7,wind=enabled?1:0;const tx=enabled?(amt*(.34+.42*u)+.085*Math.sin(clock*4.6-u*2.7)):0,tz=wind*j.sign*(.055+.045*u)*Math.sin(clock*3.9-u*3);const n=Math.max(1,Math.ceil(dt*120)),h=dt/n;for(let k=0;k<n;k++){j.vx+=(75*(tx-j.pitch)-12*j.vx)*h;j.vz+=(65*(tz-j.yaw)-11*j.vz)*h;j.pitch=T.MathUtils.clamp(j.pitch+j.vx*h,-.30,.30);j.yaw=T.MathUtils.clamp(j.yaw+j.vz*h,-.20,.20);}j.g.rotation.x=j.pitch;j.g.rotation.z=j.yaw;}}
 for(let i=0;i<st.chains.length;i++){const g=st.chains[i];g.rotation.x=amt*(.8+.2*Math.cos(i));g.rotation.z=enabled?.10*Math.sin(clock*4-i*.38)*Math.min(1,Math.abs(amt)*4):0;g.name='artist-dread-'+i;}
 if(st.panels){const sway=enabled?(amt*.27+.030*Math.sin(clock*2.7)):0,flare=enabled?Math.abs(amt)*.20+.010*(1+Math.sin(clock*3.4)):0,phase=enabled?clock*2.2:0;st.proxy.position.set(sway,flare,phase);writeSkirt(st,sway,flare,phase,shape);}writeOriginsScarf(st,clock,amt,enabled,scarfVisible);
}
export function artistReplayNodes(body){const st=identitySecondary.get(body);return st?[...st.chains,...(st.hairJoints??[]).map(j=>j.g),...(st.proxy?[st.proxy]:[])]:[];}
export function restoreArtistSkirt(body,shape=50){const st=identitySecondary.get(body);if(st?.proxy){const p=st.proxy.position;writeSkirt(st,p.x,p.y,p.z,shape);}}
export function artistSecondaryReport(body){const st=identitySecondary.get(body);return {identity:body.profile.identity||'original',chains:st?.chains.length||0,hairMotion:st?.hairJoints?{joints:st.hairJoints.length,angles:st.hairJoints.map(j=>[j.pitch,j.yaw]),finite:st.hairJoints.every(j=>Number.isFinite(j.pitch)&&Number.isFinite(j.yaw))}:null,scarf:st?.scarf?{visible:st.scarf.anchor.visible,vertices:st.scarf.tails.reduce((n,t)=>n+t.geo.attributes.position.count,0),finite:st.scarf.tails.every(t=>t.geo.attributes.position.array.every(Number.isFinite))}:null,cloth:st?.panels?.report??null,skirtVertices:st?.panels?.report?.vertices||0,angle:st?.amount||0,finite:!st?.panels||st.panels.geo.attributes.position.array.every(Number.isFinite)};}
const gazeStates=new WeakMap();
export function beginArtistMotion({bodies,air,u,levelFor,dt,aim,transfer=false,destination=null,active=true}){
 const backup=new Map(),keep=b=>{if(b&&!backup.has(b))backup.set(b,b.quaternion.clone());};const env=air>=0?smooth(u/.15)*(1-smooth((u-.83)/.17)):0;
 const levels=bodies.map(b=>T.MathUtils.clamp(Number(levelFor(b))||0,0,100)),gaze=[];
 if(active&&air>=0&&bodies[air]?.valid&&env>0){const b=bodies[air],gate=Math.pow(1-levels[air]/100,1.3)*env;const q=b.pivot.getWorldQuaternion(new T.Quaternion()).invert();const adjust=(bone,child,x)=>{keep(bone);const d=child.getWorldPosition(new T.Vector3()).sub(bone.getWorldPosition(new T.Vector3())).normalize().applyQuaternion(q);d.x+=x;aim(b,bone,child,d.normalize());};if(gate>0)for(const [i,l] of b.limbs.entries()){const sign=i===0?1:-1;adjust(l.thigh,l.shin,sign*.08*gate);adjust(l.shin,l.foot,sign*.045*gate);}}
 if(active)for(const [i,b] of bodies.entries()){const head=b.rest.find(([n])=>/^head$/i.test(n.name))?.[0],partner=bodies[1-i]?.rest.find(([n])=>/^head$/i.test(n.name))?.[0];if(!head||!partner)continue;const state=gazeStates.get(b)||{pitch:0,yaw:0};gazeStates.set(b,state);let pitch=0,yaw=0;if(air>=0&&i!==air){const from=head.getWorldPosition(new T.Vector3()),target=partner.getWorldPosition(new T.Vector3());if(transfer&&destination&&u<.36)target.lerp(destination(b,from),1-smooth((u-.12)/.24));const d=target.sub(from).applyQuaternion(b.pivot.getWorldQuaternion(new T.Quaternion()).invert());pitch=T.MathUtils.clamp(Math.atan2(d.y,Math.hypot(d.x,d.z)),-.55,.9);yaw=T.MathUtils.clamp(Math.atan2(d.x,d.z),-.65,.65);}const k=1-Math.exp(-Math.max(0,Math.min(dt,.1))*8);state.pitch+=(pitch-state.pitch)*k;state.yaw+=(yaw-state.yaw)*k;if(i!==air){keep(head);head.rotateX(-state.pitch);head.rotateY(state.yaw);}gaze.push({sex:b.profile.sex,pitch:state.pitch,yaw:state.yaw});}
 const report={levels,air,u,gate:env,changed:backup.size,gaze,restoreError:null};return {report,restore(){for(const [b,q] of backup)b.quaternion.copy(q);for(const b of bodies)b.model.updateWorldMatrix(true,true);report.restoreError=Math.max(0,...[...backup].flatMap(([b,q])=>q.toArray().map((x,i)=>Math.abs(x-b.quaternion.toArray()[i]))));}};
}

// Local catalog; the approved shared artist-system files remain unchanged.
export {beginArtistLegs,beginWaistGaze,hasHair011,installHair011,hair011Report} from './artist-system-013.js';
export const defaultPair=['korea-yeon','korea-hana'];
const localCatalog=new Map(artistCatalog().filter(p=>defaultPair.includes(p.id)).map(p=>[p.id,p]));
export function resolveArtist(id){const p=localCatalog.get(id);return p?{...p}:null;}
export function artistSlotDefaults(id){const p=resolveArtist(id);return p?{...artistDefaults(p.variant),artistId:id}:null;}
export function normalizePair(input){if(!Array.isArray(input)||input.length!==2)return null;const p=input.map((v,i)=>{if(!v||typeof v!=='object')return null;const d=artistSlotDefaults(v.artistId??defaultPair[i]);if(!d)return null;for(const k of ['body','height','style','face','level'])if(Number.isFinite(v[k]))d[k]=Math.max(0,Math.min(['style','face'].includes(k)?2:100,Math.round(v[k])));return d;});return p.every(Boolean)&&p[0].artistId!==p[1].artistId?p:null;}
