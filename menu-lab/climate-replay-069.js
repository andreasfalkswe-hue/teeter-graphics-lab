// Menu 0.08: renderer-independent, deterministic weather/time state.
// Original approved 002 appearance retained at fixed endpoints.
import {makeRain} from '../weather-lab/weather-001.js';
import {skyGLSL as sky002,middleWeather,makeCityAtmosphere} from '../weather-lab/weather-002.js';
export {makeCityAtmosphere};
export const skyGLSL=sky002.replace('c=mix(c,midnight,night);','c=mix(c,midnight,night);float twilight=4.*night*(1.-night);c=mix(c,vec3(.62,.27,.12),twilight*.30*(1.-cloud*.65)*(1.-smoothstep(.0,.60,h)));');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const LEVELS=[0,.66,1],DAY_SECONDS=120;
export function makeClimate(env){
 let config={weather:'clear',time:'day',lighting:1,quality:33},seed=env==='city'?41619:78213,weatherAge=0,dayAge=0,clock=0,from=0,to=0,dwell=15,transition=7,changes=0,cloud=0,storm=0,night=0,lighting=1,applied=false;
 const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 function nextLevel(){from=to;to=from===0||from===2?1:rnd()<.5?0:2;dwell=15+rnd()*10;weatherAge=0;changes++;}
 function configure(v={}){
  const before=config;
  const weather=['clear','cloudy','storm','dynamic'].includes(v.weather)?v.weather:'clear',time=['day','night','dynamic'].includes(v.time)?v.time:'day';
  config={weather:env==='arena'?null:weather,time:env==='arena'?null:time,lighting:[0,1,2].includes(v.lighting)?v.lighting:1,quality:clamp(Number(v.quality??33)||0,0,100)};
  if(env!=='arena'&&before.weather!==config.weather&&config.weather==='dynamic'){from=to=storm>.5?2:cloud>.33?1:0;to=from===1?(rnd()<.5?0:2):1;weatherAge=0;dwell=15+rnd()*10;changes=0;}
  if(env!=='arena'&&before.time!==config.time&&config.time==='dynamic')dayAge=night>.5?60:0;
  applied=true;
 }
 function tick(dt){dt=clamp(Number(dt)||0,0,1);clock+=dt;let targetCloud=0,targetStorm=0,targetNight=0,phase='indoor',weatherProgress=0;
  if(env!=='arena'){
   if(config.weather==='dynamic'){weatherAge+=dt;if(weatherAge>=dwell+transition)nextLevel();weatherProgress=smooth((weatherAge-dwell)/transition);targetCloud=LEVELS[from]+(LEVELS[to]-LEVELS[from])*weatherProgress;targetStorm=Number(from===2)+(Number(to===2)-Number(from===2))*weatherProgress;}
   else{const i=Math.max(0,['clear','cloudy','storm'].indexOf(config.weather));targetCloud=LEVELS[i];targetStorm=Number(i===2);}
   if(config.time==='dynamic'){dayAge=(dayAge+dt)%DAY_SECONDS;targetNight=smooth((dayAge-28)/20)*(1-smooth((dayAge-88)/22));phase=dayAge<28?'day':dayAge<48?'sunset':dayAge<88?'night':dayAge<110?'dawn':'day';}
   else{targetNight=Number(config.time==='night');phase=config.time;}
  }
  const k=1-Math.exp(-dt*3);cloud+=(targetCloud-cloud)*k;storm+=(targetStorm-storm)*k;night+=(targetNight-night)*k;lighting+=(config.lighting-lighting)*k;
  const mid=middleWeather({cloud,storm});return {cloud,storm,night,lighting,clock,quality:config.quality,mid,gust:mid*(.56+.29*Math.sin(clock*1.12)+.15*Math.sin(clock*2.63+1.4)),twilight:4*night*(1-night),phase,weatherProgress};
 }
 let last={cloud,storm,night,lighting,clock,quality:33,mid:0,gust:0,twilight:0,phase:'day',weatherProgress:0};
 return {configure,tick(dt){last=tick(dt);return last;},state(){return {env,applied,weatherMode:config.weather,timeMode:config.time,lighting:env==='arena'?config.lighting:null,cloud:last.cloud,storm:last.storm,nightBlend:last.night,lightingBlend:last.lighting,middleBlend:last.mid,clock:last.clock,phase:last.phase,dayAge:env==='arena'?null:dayAge,dayCycleSeconds:env==='arena'?null:DAY_SECONDS,weatherAge,weatherChanges:changes,weatherFrom:from,weatherTo:to,weatherProgress:last.weatherProgress,weatherDwell:dwell,weatherTransition:transition,quality:config.quality};}};
}
export function makeWeatherController(T,scene,r,env){
 const climate=makeClimate(env),rain=env==='arena'?null:makeRain(T,scene,{island:env==='island',count:env==='island'?2000:1800});
 let recorded=null;
 function tick(dt,override=null){const w=recorded=override||null;const value=w||climate.tick(dt);rain?.update(value.clock,value.storm,value.night,value.quality);return value;}
 return {configure:climate.configure,tick,report(){return {...climate.state(),...(recorded?{cloud:recorded.cloud,storm:recorded.storm,nightBlend:recorded.night,lightingBlend:recorded.lighting,middleBlend:recorded.mid,clock:recorded.clock,quality:recorded.quality}:{}),rain:rain?.report()??null,triangles:r.info.render.triangles,drawCalls:r.info.render.calls,pixelRatio:r.getPixelRatio()};}};
}
