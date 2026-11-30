/* Build-time only: capture the approved Master Lab 0.14 choreography in glTF.
   Injected into a temporary copy by CI. No changes to the original source. */
window.exportUltraActors=async()=>{
 if(!window.integratedLab.ready())throw Error('Artists not ready');
 window.ultraCapture=true;
 window.sequenceLab.start(-2);
 a.name='ULTRA_ARTIST_A';b.name='ULTRA_ARTIST_B';board.name='ULTRA_BOARD';baseGroup.name='ULTRA_BASE';
 const roots=[a,b,baseGroup,board,...[...hairStates.values()].flatMap(h=>h.segments)];
 // Hide original collision-reference skin; the fitted visible garment meshes remain.
 for(const root of roots)root.traverse(o=>{if(o.userData.collisionReference)o.visible=false;});
 const objects=[];for(const root of roots)root.traverse(o=>{if(o.visible!==false)objects.push(o)});
 const data=objects.map(o=>({o,p:[],q:[],last:null}));
 const times=[],weights=[],fps=24,duration=10;
 const origin=previous;
 for(let i=0;i<=fps*duration;i++){
   const t=i/fps;frame(origin+t*1000);times.push(t);
   for(const v of data){v.p.push(...v.o.position.toArray());const q=v.o.quaternion.clone();if(v.last&&q.dot(v.last)<0)q.set(-q.x,-q.y,-q.z,-q.w);v.q.push(...q.toArray());v.last=q;}
   weights.push((bend[0]+flexRing[0])/.20,(bend[1]+flexRing[1])/.20);
 }
 const tracks=[],changed=(a,k)=>a.some((v,i)=>Math.abs(v-a[i%k])>1e-5);
 for(const {o,p,q} of data){if(changed(p,3))tracks.push(new T.VectorKeyframeTrack(o.uuid+'.position',times,p));if(changed(q,4))tracks.push(new T.QuaternionKeyframeTrack(o.uuid+'.quaternion',times,q));o.position.fromArray(p);o.quaternion.fromArray(q);}
 const pos=plank.geometry.attributes.position;pos.array.set(plankBase);pos.needsUpdate=true;plank.geometry.computeVertexNormals();
 plank.geometry.morphTargetsRelative=true;plank.geometry.morphAttributes.position=[0,1].map(side=>{const d=new Float32Array(pos.array.length);for(let i=0;i<pos.count;i++){const x=plankBase[i*3];if((x<0?0:1)===side)d[i*3+1]=-.20*flexShape(x/2.6);}return new T.BufferAttribute(d,3);});
 plank.updateMorphTargets();plank.morphTargetInfluences=[weights[0],weights[1]];
 tracks.push(new T.NumberKeyframeTrack(plank.uuid+'.morphTargetInfluences',times,weights));
 // Fine fabric texture on existing fitted clothes. UVs are generated from the rest mesh;
 // these are visual material variants, not a new anatomical sculpt.
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const ctx=canvas.getContext('2d');const im=ctx.createImageData(256,256);let seed=937;
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const k=(y*256+x)*4,v=235+8*Math.sin(x*2.7+y*.8)+5*Math.cos(y*2.8)+(seed/4294967296-.5)*8;im.data[k]=im.data[k+1]=im.data[k+2]=v;im.data[k+3]=255;}
 ctx.putImageData(im,0,0);const fabric=new T.CanvasTexture(canvas);fabric.colorSpace=T.SRGBColorSpace;fabric.wrapS=fabric.wrapT=T.RepeatWrapping;
 for(const body of bodies)body.model.traverse(o=>{if(o.userData.garment){const p=o.geometry.attributes.position,uv=[];for(let i=0;i<p.count;i++)uv.push(p.getX(i)*8+p.getZ(i)*3,p.getY(i)*8);o.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));o.material.map=fabric;o.material.roughness=o.name.includes('Jeans')?.88:.93;o.material.needsUpdate=true;}else if(o.userData.visibleSkin){o.material.roughness=.69;}});
 wood.color.set(0xa77842);wood.roughness=.58;steel.roughness=.35;
 // The captured frame transforms are reset to time zero, and actual skin rig is retained.
 for(const root of roots)root.updateMatrixWorld(true);
 const clip=new T.AnimationClip('TEETER_10s',duration,tracks);
 const sharedScene=new T.Scene();for(const root of roots)sharedScene.add(root);let nodeId=0;sharedScene.traverse(o=>{if(!o.name)o.name='TEETER_NODE_'+(++nodeId);});sharedScene.updateMatrixWorld(true);
 const glb=await new GLTFExporter().parseAsync(sharedScene,{binary:true,onlyVisible:true,animations:[clip],trs:true});
 const bytes=new Uint8Array(glb);let str='';for(let i=0;i<bytes.length;i+=16384)str+=String.fromCharCode(...bytes.subarray(i,i+16384));
 return {base64:btoa(str),duration,frames:times.length,tracks:tracks.length,artists:bodies.map(b=>b.profile.id)};
};
