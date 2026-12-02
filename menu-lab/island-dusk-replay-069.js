// Castaway 056: island-only dusk palette. The shared day shader is retained at blend=0.
import {skyGLSL as baseSky,makeWeatherController as baseWeather} from './climate-replay-069.js';
export const skyGLSL=baseSky+ `
vec3 islandDuskSky(vec3 d,vec3 sun,float cloud,float storm,float dusk,float clock,float island){
 vec3 day=weatherSky(d,normalize(vec3(-.72,.13,-.68)),cloud,storm,0.,clock,island);
 float h=max(d.y,0.); float a=acos(clamp(dot(normalize(d),normalize(sun)),-1.,1.));
 vec3 c=mix(vec3(.94,.31,.16),vec3(.11,.18,.39),smoothstep(0.,.66,h));
 c=mix(c,vec3(.68,.27,.39),smoothstep(.06,.24,h)*(1.-smoothstep(.25,.65,h))*.62);
 c+=vec3(.75,.29,.075)*exp(-a*7.)*(1.-cloud*.8);
 float disc=(1.-smoothstep(.030,.035,a))*smoothstep(-.004,.003,d.y);
 c=mix(c,vec3(1.,.22,.065),disc*(1.-cloud*.93));
 vec2 p=d.xz/max(.20,d.y+.30)*3.2+vec2(clock*.013,clock*.004);
 float n=.58*wnoise(p)+.28*wnoise(p*2.08+7.)+.14*wnoise(p*4.2-3.);
 float cover=smoothstep(.70-cloud*.40,.85-cloud*.29,n)*smoothstep(.012,.14,h);
 vec3 bank=mix(vec3(.70,.32,.28),vec3(.27,.29,.38),cloud);
 c=mix(c,mix(vec3(.48,.31,.36),vec3(.13,.16,.23),storm*.78),cloud*.66);
 c=mix(c,bank,cover*(.45+.50*cloud));
 return mix(day,c,dusk);
}
`;
export function makeWeatherController(T,scene,r,env){
 const base=baseWeather(T,scene,r,env);let mode='day',last=null;
 return {configure(v={}){mode=['dusk','night'].includes(v.time)?'dusk':v.time==='dynamic'?'dynamic':'day';base.configure({...v,time:mode==='dusk'?'night':mode});},tick(dt,override=null){const w=base.tick(dt,override);last=w;return {...w,dusk:w.night,phase:w.phase==='night'?'dusk':w.phase};},report(){const r=base.report();return {...r,timeMode:mode,phase:r.phase==='night'?'dusk':r.phase,duskBlend:last?.night??0};}};
}
