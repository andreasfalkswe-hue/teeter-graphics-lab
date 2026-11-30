// Menu-only rest-mesh volume prototype. No changes to bone transforms or vertical positions.
export function makeShape(T,model){
 const meshes=[];model.traverse(o=>{if(o.isSkinnedMesh&&(o.userData.garment||o.userData.visibleSkin||o.userData.collisionReference))meshes.push(o);});
 const ref=meshes.find(o=>o.userData.collisionReference);if(!ref)return null;
 ref.geometry.computeBoundingBox();const b=ref.geometry.boundingBox,H=b.max.y-b.min.y,Y=b.min.y,X=(b.min.x+b.max.x)/2;
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 const items=meshes.map(o=>{o.geometry=o.geometry.clone();const p=o.geometry.attributes.position,n=o.geometry.attributes.normal,c=o.geometry.attributes.color;const base=p.array.slice(),norm=n?.array.slice(),colors=c?.array.slice();const dx=new Float32Array(p.count),dz=new Float32Array(p.count);
 for(let i=0;i<p.count;i++){const x=(base[i*3]-X)/H,y=(base[i*3+1]-Y)/H,z=base[i*3+2]/H;
 const fade=smooth((y-.075)/.12)*(1-smooth((y-.79)/.10)),leg=1-smooth((y-.43)/.16),arm=smooth((Math.abs(x)-.15)/.13),hand=1-smooth((Math.abs(x)-.32)/.14),center=Math.sign(x)*.080*leg;
 dx[i]=(x-center)*H*fade*(1-arm)*.22;dz[i]=(z+.018)*H*fade*hand*.27;
 }return {o,p,n,c,base,norm,colors,dx,dz};});
 let last=-1,style=-1,variant=-1;
 function set(value=50,look=0,id=0){value=Math.max(0,Math.min(100,Number(value)||0));const t=(value-50)/50;
 if(last!==value){for(const a of items){for(let i=0;i<a.p.count;i++){const j=i*3;a.p.setXYZ(i,a.base[j]+a.dx[i]*t,a.base[j+1],a.base[j+2]+a.dz[i]*t);if(a.n&&a.norm){const x=a.norm[j]/(1+.14*t),y=a.norm[j+1],z=a.norm[j+2]/(1+.20*t),len=Math.hypot(x,y,z)||1;a.n.setXYZ(i,x/len,y/len,z/len);}}a.p.needsUpdate=true;if(a.n)a.n.needsUpdate=true;a.o.geometry.computeBoundingSphere();a.o.geometry.computeBoundingBox();}last=value;}
 if(style!==look||variant!==id){for(const a of items){if(!a.c||!a.colors||!a.o.userData.garment)continue;const shirt=/shirt/i.test(a.o.name);const tint=new T.Color((shirt?[[0xffffff,0xdbcab4,0xbfcfdb],[0x9babbc,0x93af91,0xbaa1bc],[0x80715a,0x9c8170,0x9295a5]]:[[0xffffff,0xc0c7d2,0xd3c2b5],[0xb5b5b5,0xa9bbc0,0xb6b8bf],[0x777777,0x888888,0x999999]])[look]?.[id]??0xffffff);for(let i=0;i<a.c.count;i++){let j=i*3;a.c.setXYZ(i,a.colors[j]*tint.r,a.colors[j+1]*tint.g,a.colors[j+2]*tint.b);}a.c.needsUpdate=true;}style=look;variant=id;}
 }
 function report(){let maxX=0,maxZ=0,maxY=0,changed=0;for(const a of items){for(let i=0;i<a.p.count;i++){let j=i*3;maxX=Math.max(maxX,Math.abs(a.p.array[j]-a.base[j]));maxY=Math.max(maxY,Math.abs(a.p.array[j+1]-a.base[j+1]));maxZ=Math.max(maxZ,Math.abs(a.p.array[j+2]-a.base[j+2]));if(Math.abs(a.p.array[j]-a.base[j])+Math.abs(a.p.array[j+2]-a.base[j+2])>1e-6)changed++;}}return {value:last,style,variant,meshes:items.length,changed,maxX,maxY,maxZ};}
 return {set,report};
}