// Weather Lab 0.01 — visual-only, shared outdoor shader and rain system.
// No changes to the game physics or original environment files.
export const skyGLSL=`
float whash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float wnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(whash(i),whash(i+vec2(1.,0.)),f.x),mix(whash(i+vec2(0.,1.)),whash(i+vec2(1.,1.)),f.x),f.y);}
vec3 weatherSky(vec3 d,vec3 sun,float cloud,float storm,float night,float clock,float island){
 float h=max(d.y,0.);
 vec3 horizon=mix(vec3(.64,.74,.87),vec3(.86,.64,.40),island),zenith=mix(vec3(.13,.36,.68),vec3(.12,.38,.66),island);
 vec3 c=mix(horizon,zenith,smoothstep(0.,.85,h));
 vec3 over=mix(vec3(.46,.51,.57),vec3(.25,.30,.36),smoothstep(0.,.9,h));
 over=mix(over,vec3(.12,.15,.19),storm*.70);
 c=mix(c,over,cloud*.86);
 vec3 sunN=normalize(sun);float sunDot=max(dot(d,sunN),0.);c+=vec3(.82,.48,.19)*pow(sunDot,18.)*.32*(1.-cloud);
 c=mix(c,vec3(1.,.94,.76),smoothstep(.9987,.9992,sunDot)*(1.-cloud));
 vec3 midnight=mix(vec3(.055,.078,.125),vec3(.008,.015,.045),smoothstep(0.,.8,h));
 vec3 moon=normalize(vec3(-.25,.62,.68));float md=max(dot(d,moon),0.);
 midnight+=vec3(.13,.19,.32)*pow(md,24.)*(1.-cloud*.8);
 midnight=mix(midnight,vec3(.65,.78,.92),smoothstep(.9992,.9996,md)*(1.-cloud*.9));
 c=mix(c,midnight,night);
 // Soft layered drifting clouds, with the same function used by the sea horizon.
 vec2 p=d.xz/max(.20,d.y+.30)*3.2+vec2(clock*.013,clock*.004);
 float n=.58*wnoise(p)+.28*wnoise(p*2.08+7.)+.14*wnoise(p*4.2-3.);
 float cover=smoothstep(.70-cloud*.40,.85-cloud*.29,n)*smoothstep(.015,.16,h);
 vec3 cloudColor=mix(vec3(.94,.94,.92),vec3(.39,.43,.49),cloud);
 cloudColor=mix(cloudColor,vec3(.15,.19,.24),storm*.85);
 cloudColor=mix(cloudColor,vec3(.033,.045,.068),night*.90);
 return mix(c,cloudColor,cover*(.45+.50*cloud));
}
`;
export function makeRain(T,scene,{island=false,count=1800}={}){
 const positions=new Float32Array(count*6),ends=new Float32Array(count*2),seeds=new Float32Array(count*2);let seed=73911;
 const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<count;i++){const x=(rnd()-.5)*48,y=rnd(),z=(rnd()-.5)*48,sd=rnd();for(let j=0;j<2;j++){positions.set([x,y,z],i*6+j*3);ends[i*2+j]=j;seeds[i*2+j]=sd;}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(positions,3));g.setAttribute('tail',new T.BufferAttribute(ends,1));g.setAttribute('seed',new T.BufferAttribute(seeds,1));
 const uniforms={clock:{value:0},strength:{value:0},wind:{value:island?4.5:1.9},night:{value:0}};
 const mat=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,vertexShader:`
 attribute float tail;attribute float seed;uniform float clock;uniform float strength;uniform float wind;varying float alpha;
 void main(){float life=fract(position.y-clock*(.34+seed*.21));float y=life*32.;float dx=wind*(1.-life);vec3 p=vec3(mod(position.x+dx+24.,48.)-24.,y,position.z);
 p+=tail*vec3(wind*.075,-(.37+seed*.45),.06);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 alpha=strength*(.22+seed*.45)*smoothstep(0.,1.,y)*smoothstep(32.,29.,y)*smoothstep(55.,9.,length(mv.xyz));}`,
 fragmentShader:`uniform float night;varying float alpha;void main(){vec3 col=mix(vec3(.72,.80,.88),vec3(.55,.70,.90),night);gl_FragColor=vec4(col,alpha);}`});
 // GLSL smoothstep requires ordered edges.
 mat.vertexShader=mat.vertexShader.replace('smoothstep(32.,29.,y)','(1.-smoothstep(29.,32.,y))').replace('smoothstep(55.,9.,length(mv.xyz))','(1.-smoothstep(9.,55.,length(mv.xyz)))');
 const mesh=new T.LineSegments(g,mat);mesh.frustumCulled=false;mesh.visible=false;mesh.name='Weather rain streaks';mesh.renderOrder=10;scene.add(mesh);
 return {update(clock,storm,night,quality){mesh.visible=storm>.015;uniforms.clock.value=clock;uniforms.strength.value=storm;uniforms.night.value=night;g.setDrawRange(0,2*Math.floor(count*(.55+.45*quality/100)));},report(){return {visible:mesh.visible,count:mesh.visible?g.drawRange.count/2:0,wind:uniforms.wind.value,strength:uniforms.strength.value};}};
}
export function makeWeatherController(T,scene,r,env){
 let target={level:0,night:false,lighting:1,quality:55},cloud=0,storm=0,night=0,lighting=1,clock=0,applied=false;
 const rain=env==='arena'?null:makeRain(T,scene,{island:env==='island',count:env==='island'?2000:1800});
 return {configure(v){if(env==='arena'){target.lighting=[0,1,2].includes(v.lighting)?v.lighting:1;}else{target.level=[0,1,2].includes(v.level)?v.level:0;target.night=!!v.night;}target.quality=Math.max(0,Math.min(100,Number(v.quality??55)||0));applied=true;},
 tick(dt){clock+=dt;const k=1-Math.exp(-dt*3);cloud+=([0,.66,1][target.level]-cloud)*k;storm+=((target.level===2?1:0)-storm)*k;night+=(Number(target.night)-night)*k;lighting+=(target.lighting-lighting)*k;rain?.update(clock,storm,night,target.quality);return {cloud,storm,night,lighting,clock,quality:target.quality};},
 report(){return {env,applied,level:env==='arena'?null:target.level,night:env==='arena'?null:target.night,lighting:env==='arena'?target.lighting:null,cloud,storm,nightBlend:night,lightingBlend:lighting,clock,rain:rain?.report()??null,triangles:r.info.render.triangles,drawCalls:r.info.render.calls,pixelRatio:r.getPixelRatio()};}};
}
