// Ultra 012 isolated experiment: single resolution owner; optional release of only premium-owned assets.
const releaseOwned=new URL(import.meta.url).searchParams.get('cleanup')==='1';
export function originalQuality(q){return Math.round(33+67*Math.min(25,Math.max(0,Number(q)||0))/25);}
export function createPremium(T,scene,r,env,surfaces){
 let active=0,base=null,reflection=null,normalTextures=new Map(),light=null,report={tier:'original',strength:0,shadowSizes:[],reflections:0,textured:0};
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 function capture(){
  const shadows=[];scene.traverse(o=>{if(o.isLight&&o.castShadow&&o.shadow&&!o.isPointLight)shadows.push(o);});
  shadows.sort((a,b)=>(b.isDirectionalLight?1:0)-(a.isDirectionalLight?1:0)||Number(b.visible)-Number(a.visible)||b.intensity-a.intensity);
  return {environment:scene.environment,intensity:scene.environmentIntensity,shadows:shadows.slice(0,2).map(o=>({o,x:o.shadow.mapSize.x,y:o.shadow.mapSize.y})),surfaces:surfaces.filter(x=>x[0]?.isMeshStandardMaterial).map(([m,type])=>({m,type,bump:m.bumpMap,scale:m.bumpScale}))};
 }
 function makeReflection(){
  const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);
  const colors=env==='arena'?['#171d2d','#535266','#1b1720']:env==='city'?['#253851','#72758b','#252633']:['#7ba5d4','#efc4a0','#567781'];
  g.addColorStop(0,colors[0]);g.addColorStop(.52,colors[1]);g.addColorStop(1,colors[2]);x.fillStyle=g;x.fillRect(0,0,512,256);
  for(const [a,b,w,h,col] of [[85,70,100,28,'#fff0d9'],[360,95,60,35,'#c9e0ff']]){x.fillStyle=col;x.fillRect(a,b,w,h);}
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.mapping=T.EquirectangularReflectionMapping;return tex;
 }
 function bump(type){
  if(normalTextures.has(type))return normalTextures.get(type);
  const n=128,data=new Uint8Array(n*n*4);let seed=173;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const v=seed/4294967296;const grain=type==='wood'?Math.sin(y*.62+1.6*Math.sin(x*.06))*.20+Math.sin(y*1.9+x*.025)*.08:0;const a=clamp(Math.round(128+grain*255+(v-.5)*(type==='wood'?35:100)),0,255),i=(y*n+x)*4;data.set([a,a,a,255],i);}
  const t=new T.DataTexture(data,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(type==='wood'?2:8,type==='wood'?2:8);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;normalTextures.set(type,t);return t;
 }
 function resizeShadow(o,x,y){const s=o.shadow;if(s.mapSize.x===x&&s.mapSize.y===y)return;s.mapSize.set(x,y);if(s.map){s.map.dispose();s.map=null;}s.needsUpdate=true;}
 function restore(){if(!base)return;for(const {o,x,y} of base.shadows)resizeShadow(o,x,y);for(const {m,bump,scale} of base.surfaces){m.bumpMap=bump;m.bumpScale=scale;m.needsUpdate=true;}scene.environment=base.environment;scene.environmentIntensity=base.intensity;if(light){light.visible=false;light.intensity=0;if(releaseOwned){scene.remove(light);light=null;}}if(releaseOwned){for(const t of normalTextures.values())t.dispose();normalTextures.clear();if(reflection){reflection.dispose();reflection=null;}}base=null;active=0;report={tier:'original',strength:0,shadowSizes:[],reflections:0,textured:0};}
 function frame(q,playing,wx){
  q=clamp(Number(q)||0,0,100);const tier=!playing||q<=25?0:q<=50?1:q<=75?2:3;
  if(!tier){if(active)restore();return;}
  if(!base)base=capture();
  if(!light){light=new T.DirectionalLight(env==='city'?0xffd0c0:0xffe6c6,0);light.position.set(3,5,7);light.userData.island=true;scene.add(light);}
  const strength=(q-25)/75,night=wx?.nightBlend??0,storm=wx?.storm??0;
  if(tier!==active){
   const size=[0,1280,1536,2048][tier];for(const {o,x,y} of base.shadows)resizeShadow(o,Math.min(r.capabilities.maxTextureSize,Math.max(x,size)),Math.min(r.capabilities.maxTextureSize,Math.max(y,size)));
   for(const {m,type,bump:old,scale} of base.surfaces){m.bumpMap=old||bump(type);m.bumpScale=old?scale:({wood:.018,sand:.013,asphalt:.022,stone:.014}[type]??.012)*tier/3;m.needsUpdate=true;}
   if(tier>=2){reflection??=makeReflection();scene.environment=reflection;}else scene.environment=base.environment;
   active=tier;
  }
  light.visible=true;light.intensity=.55*strength*(1-.65*night)*(1-.3*storm);
  scene.environmentIntensity=tier>=2?.46*strength*(1-.60*night):base.intensity;
  // Resolution is controlled exclusively by the live-quality wrapper during gameplay.
  report={tier:['original','enhanced','high','ultra'][tier],strength,shadowSizes:base.shadows.map(({o})=>o.shadow.mapSize.x),reflections:tier>=2?scene.environmentIntensity:0,textured:base.surfaces.length,fill:light.intensity,pixel:r.getPixelRatio()};
 }
 return {frame,restore,report:()=>({...report,shadowSizes:[...report.shadowSizes],pixel:r.getPixelRatio()})};
}
