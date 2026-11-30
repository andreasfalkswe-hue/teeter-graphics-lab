// Weather 0.02 extension. Keep 001 rain/controller behavior unchanged.
import {skyGLSL as originalSky,makeWeatherController as originalController} from './weather-001.js';
export const middleWeather=w=>Math.max(0,Math.min(1,w.cloud/.66))*(1-w.storm);
// The extra layer is zero at the approved clear and storm endpoints.
export const skyGLSL=originalSky.replace('vec2 p=d.xz/max(.20,d.y+.30)*3.2+vec2(clock*.013,clock*.004);','float mid=clamp(cloud/.66,0.,1.)*(1.-storm);vec2 p=d.xz/max(.20,d.y+.30)*3.2+vec2(clock*.013,clock*.004)+mid*vec2(clock*.11,clock*.037);').replace('return mix(c,cloudColor,cover*(.45+.50*cloud));','vec3 result=mix(c,cloudColor,cover*(.45+.50*cloud));if(mid>.005){vec2 q=d.xz/max(.17,d.y+.21)*2.1+vec2(-clock*.053,clock*.027);float bank=smoothstep(.35,.76,.72*wnoise(q)+.28*wnoise(q*2.7+4.))*smoothstep(.02,.20,h);vec3 silver=mix(vec3(.64,.69,.74),vec3(.09,.125,.18),night);result=mix(result,silver,bank*mid*.48);}return result;');
export function makeWeatherController(T,scene,r,env){
 const base=originalController(T,scene,r,env);let mid=0;
 return {configure:base.configure,tick(dt){const w=base.tick(dt);mid=middleWeather(w);return {...w,mid,gust:mid*(.56+.29*Math.sin(w.clock*1.12)+.15*Math.sin(w.clock*2.63+1.4))};},report(){return {...base.report(),middleBlend:mid};}};
}
// Low-cost dry, moving haze behind the performance area; four cards and a single sparse point draw.
export function makeCityAtmosphere(T,scene){
 const root=new T.Group();root.name='Dry wind and drifting street haze';scene.add(root);root.visible=false;
 const canvas=document.createElement('canvas');canvas.width=128;canvas.height=64;const ctx=canvas.getContext('2d');
 for(let i=0;i<9;i++){const x=18+i*11,y=32+Math.sin(i*1.8)*6,rx=22;const g=ctx.createRadialGradient(x,y,0,x,y,rx);g.addColorStop(0,'rgba(226,234,244,.24)');g.addColorStop(1,'rgba(226,234,244,0)');ctx.fillStyle=g;ctx.fillRect(0,0,128,64);}
 const tex=new T.CanvasTexture(canvas),cards=[];
 for(let i=0;i<4;i++){const mat=new T.SpriteMaterial({map:tex,color:0xb5c7d6,transparent:true,opacity:0,depthWrite:false});const sp=new T.Sprite(mat);sp.scale.set(10+i*3,1.3+i*.25,1);root.add(sp);cards.push(sp);}
 const n=96,arr=new Float32Array(n*3),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(arr,3));const mat=new T.PointsMaterial({color:0xb6c4cf,size:.038,transparent:true,opacity:0,depthWrite:false});const dust=new T.Points(g,mat);dust.frustumCulled=false;root.add(dust);
 let state={visible:false,strength:0,clock:0,haze:[],dust:0};
 return {update(w){root.visible=w.mid>.015;const t=w.clock;
  if(root.visible){for(let i=0;i<cards.length;i++){const p=cards[i];p.position.set(-11+Math.sin(t*.31+i*1.67)*6.5,.38+i*.19,-6-i*3.1+Math.cos(t*.17+i)*2.8);p.material.opacity=w.mid*(.25+.13*Math.sin(t*.63+i))*(1-.38*w.night);}
   for(let i=0;i<n;i++){const u=((i*.618+t*(.07+(i%7)*.006))%1);arr[i*3]=-17+u*30;arr[i*3+1]=.13+(i%11)*.064+.10*Math.sin(t*1.6+i);arr[i*3+2]=-6.4-(i%13)*.85+.9*Math.sin(t*.73+i);}
   g.attributes.position.needsUpdate=true;g.setDrawRange(0,Math.floor(n*(.45+.55*w.quality/100)));mat.opacity=w.mid*(.13+.14*w.gust)*(1-.3*w.night);
  }
  state={visible:root.visible,strength:w.mid,clock:t,haze:cards.map(p=>p.position.toArray()),dust:root.visible?g.drawRange.count:0};},report:()=>state};
}
