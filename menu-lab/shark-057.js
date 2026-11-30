// 057 wildlife, isolated seeded random stream; no gameplay interaction.
export function makeSharkFin(T,root,seed=(()=>Math.floor(Math.random()*4294967296))()){
 let state=seed>>>0;const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
 const group=new T.Group();group.name='Castaway shark fin';root.add(group);
 // Swept dorsal fin, leading edge points towards local +Z, curved trailing edge.
 const shape=new T.Shape();shape.moveTo(-.39,-.14);shape.quadraticCurveTo(-.24,.10,-.27,.28);shape.quadraticCurveTo(-.43,.57,-.22,.55);shape.quadraticCurveTo(.12,.48,.43,-.14);shape.closePath();
 const geo=new T.ExtrudeGeometry(shape,{depth:.065,bevelEnabled:true,bevelSize:.028,bevelThickness:.025,bevelSegments:2,steps:1,curveSegments:10});
 geo.translate(0,0,-.0325);geo.rotateY(-Math.PI/2);
 const fin=new T.Mesh(geo,new T.MeshStandardMaterial({color:0x39464d,roughness:.72,metalness:0}));group.add(fin);
 // Two short tapering translucent wakes follow the actual wave height, not a flat plane.
 const pos=new Float32Array(2*10*6),wakeGeo=new T.BufferGeometry();wakeGeo.setAttribute('position',new T.BufferAttribute(pos,3));
 const wakeMat=new T.LineBasicMaterial({color:0xe1e7df,transparent:true,opacity:0,depthWrite:false});
 const wake=new T.LineSegments(wakeGeo,wakeMat);wake.frustumCulled=false;root.add(wake);
 let angle=rand()*Math.PI*2,radius=9+rand()*5,dir=rand()<.5?-1:1,rate=.07+rand()*.05,phase='hidden',age=0,duration=2+rand()*5,depth=-.75,appearances=0,dives=0;
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
 function advance(){age=0;if(phase==='hidden'){phase='rising';duration=1.2+rand();appearances++;}else if(phase==='rising'){phase='swimming';duration=7+rand()*13;}else if(phase==='swimming'){phase='diving';duration=1.5+rand()*1.8;dives++;}else{phase='hidden';duration=5+rand()*17;}}
 function tick(dt,time,wave=1,waterTime=time){
  age+=dt;if(age>=duration)advance();
  angle+=dir*rate*dt;const radiusNow=radius+.9*Math.sin(angle*2.7);const x=Math.cos(angle)*radiusNow,z=Math.sin(angle)*radiusNow;
  const dx=dir*(-Math.sin(angle)*radiusNow+Math.cos(angle)*2.43*Math.cos(angle*2.7)),dz=dir*(Math.cos(angle)*radiusNow+Math.sin(angle)*2.43*Math.cos(angle*2.7)),yaw=Math.atan2(dx,dz);
  depth=phase==='hidden'?-.75:phase==='rising'?-.75+.72*smooth(age/duration):phase==='diving'?-.03-.72*smooth(age/duration):-.03+.045*Math.sin(time*1.6);
  const surface=(x,z)=>-.48+wave*(.045*Math.sin(x*1.6+z*.8-waterTime*1.8)+.035*Math.sin(z*2.4-x*.7+waterTime*1.2));
  group.position.set(x,surface(x,z)+depth,z);group.rotation.y=yaw;group.visible=depth>-.60;
  const visible=Math.max(0,Math.min(1,(depth+.4)/.37));wake.visible=visible>.01;wakeMat.opacity=visible*.25;
  if(wake.visible){const si=Math.sin(yaw),co=Math.cos(yaw);let k=0;for(const sign of [-1,1])for(let i=0;i<10;i++)for(const u of [i/10,(i+1)/10]){const back=.17+u*1.65,side=sign*(.09+u*.44),wx=x+co*side-si*back,wz=z-si*side-co*back;pos[k++]=wx;pos[k++]=surface(wx,wz)+.018;pos[k++]=wz;}wakeGeo.attributes.position.needsUpdate=true;}
 }
 return {tick,report:()=>({phase,visible:group.visible,position:group.position.toArray(),depth,appearances,dives,seed:state,radius:Math.hypot(group.position.x,group.position.z)})};
}
