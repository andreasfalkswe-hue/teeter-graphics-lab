// Original TEETER official trailer theme and board launch synthesis, reused from
// teeter-official-trailer.html (41b3c0760be2a07c7b4af89033a6a1415e1f395d).
// Menu adapter: independent buses, no terminal trailer fade, continuous original chord cycle.
(function(){
 let audio=null,musicBus=null,sfxBus=null,ambienceBus=null,master=null,musicNext=0,musicBeat=0,timer=null,phase='black',started=false,enabled={music:true,sfx:true},volume=100,error=null,events=[],startCount=0;
 const chords=[[38,50,53,57,62],[34,46,50,53,58],[41,53,57,60,65],[36,48,52,55,60]],beatSeconds=.46;
 const log=(kind)=>{events.push({kind,time:audio?.currentTime??0,phase,beat:musicBeat});if(events.length>40)events.shift();};
 function setup(){
  if(audio)return;
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('Web Audio unavailable');
  audio=new AC();master=audio.createGain();master.gain.value=.85;master.connect(audio.destination);
  musicBus=audio.createGain();const filter=audio.createBiquadFilter();filter.type='lowpass';filter.frequency.value=3500;musicBus.connect(filter).connect(master);
  sfxBus=audio.createGain();sfxBus.connect(master);ambienceBus=audio.createGain();ambienceBus.gain.value=0;ambienceBus.connect(master);
  musicBus.gain.value=enabled.music?.65*volume/100:0;sfxBus.gain.value=enabled.sfx?1:0;
 }
 function prefs(p){enabled={music:!!p.music,sfx:!!p.sfx};volume=Number.isFinite(p.musicVolume)?Math.max(0,Math.min(100,p.musicVolume)):100;if(audio){const t=audio.currentTime;musicBus.gain.setTargetAtTime(enabled.music?.65*volume/100:0,t,.045);sfxBus.gain.setTargetAtTime(enabled.sfx?1:0,t,.025);}}
 function note(m,when,d,amp,type='triangle',cut=1400){
 const o=audio.createOscillator(),v=audio.createGain(),f=audio.createBiquadFilter();
 o.type=type;o.frequency.value=440*Math.pow(2,(m-69)/12);f.type='lowpass';f.frequency.value=cut;v.gain.setValueAtTime(.0001,when);v.gain.exponentialRampToValueAtTime(amp,when+Math.min(.10,d*.2));v.gain.setValueAtTime(amp,when+Math.max(.11,d*.70));v.gain.exponentialRampToValueAtTime(.0001,when+d);o.connect(f).connect(v).connect(musicBus);o.start(when);o.stop(when+d+.02);
 }
 function drum(when,amp){const o=audio.createOscillator(),v=audio.createGain();o.frequency.setValueAtTime(100,when);o.frequency.exponentialRampToValueAtTime(37,when+.27);v.gain.setValueAtTime(.0001,when);v.gain.exponentialRampToValueAtTime(amp,when+.009);v.gain.exponentialRampToValueAtTime(.0001,when+.38);o.connect(v).connect(musicBus);o.start(when);o.stop(when+.4);}

function hitSound(kind,power=.5){if(!audio||audio.state!=='running')return;const t=audio.currentTime,d=kind==='crash'?.32:kind==='launch'?.14:.11,osc=audio.createOscillator(),gain=audio.createGain();osc.type='sine';osc.frequency.setValueAtTime(kind==='launch'?170:kind==='crash'?85:125,t);osc.frequency.exponentialRampToValueAtTime(kind==='launch'?65:42,t+d);gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.035+(kind==='crash'?.15:.07)*power,t+.008);gain.gain.exponentialRampToValueAtTime(.0001,t+d);osc.connect(gain).connect(sfxBus);osc.start(t);osc.stop(t+d);const buf=audio.createBuffer(1,Math.ceil(audio.sampleRate*d),audio.sampleRate),a=buf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.exp(-i/a.length*7);const n=audio.createBufferSource(),ng=audio.createGain(),filter=audio.createBiquadFilter();n.buffer=buf;filter.type='lowpass';filter.frequency.value=kind==='launch'?1100:450;ng.gain.value=(kind==='crash'?.045:.04)+(kind==='crash'?.13:.05)*power;n.connect(filter).connect(ng).connect(sfxBus);n.start(t);if(kind==='crash'){const voice=audio.createOscillator(),vg=audio.createGain(),vf=audio.createBiquadFilter();voice.type='triangle';voice.frequency.setValueAtTime(105+Math.random()*22,t+.035);voice.frequency.exponentialRampToValueAtTime(62,t+.22);vf.type='lowpass';vf.frequency.value=480;vg.gain.setValueAtTime(.0001,t+.035);vg.gain.exponentialRampToValueAtTime(.0306+.0476*power,t+.075);vg.gain.exponentialRampToValueAtTime(.0001,t+.25);voice.connect(vf).connect(vg).connect(sfxBus);voice.start(t+.035);voice.stop(t+.26);}}
 function tick(){
  if(!started||audio?.state!=='running')return;
  const t=audio.currentTime;if(musicNext<t-.5)musicNext=t+.02;
  const intensity=phase==='present'?.25:phase==='title'||phase==='tilt'||phase==='fade'?.42:.58;
  while(musicNext<t+.16){const b=musicBeat++,step=b%8,ch=chords[Math.floor(b/8)%4],when=Math.max(t+.01,musicNext);
   if(step===0){ch.forEach((m,i)=>{note(m,when,3.55,.009*intensity,'sawtooth',i<2?420:1100);note(m+12,when,3.55,.003*intensity,'triangle',1800);});}
   if(phase!=='present'){note(ch[step%4+1]+12,when,.39,.010*intensity,'triangle',2200);if(step%4===0||step===6)drum(when,.055*intensity);}
   musicNext+=beatSeconds;
  }
 }
 function creak(){
  if(!audio||audio.state!=='running'||!enabled.sfx)return;
  const t=audio.currentTime,d=.57,len=Math.ceil(audio.sampleRate*d),buf=audio.createBuffer(1,len,audio.sampleRate),samples=buf.getChannelData(0);let seed=17731,slow=0;
  for(let i=0;i<len;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const r=seed/2147483648-1,u=i/len;slow=slow*.89+r*.11;const grain=Math.pow(Math.abs(Math.sin(u*19+2*Math.sin(u*15))),6);samples[i]=(slow*.75+r*.20)*(.1+.9*grain)*Math.sin(Math.PI*u);}
  const source=audio.createBufferSource(),f=audio.createBiquadFilter(),v=audio.createGain();source.buffer=buf;f.type='bandpass';f.Q.value=1.6;f.frequency.setValueAtTime(340,t);f.frequency.exponentialRampToValueAtTime(820,t+d*.72);f.frequency.exponentialRampToValueAtTime(420,t+d);v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(.32,t+.17);v.gain.exponentialRampToValueAtTime(.0001,t+d);source.connect(f).connect(v).connect(sfxBus);source.start(t);log('creak');
 }
 function setPhase(v){phase=v;if(!started)return;if(v==='tilt')creak();if(v==='fade'&&enabled.sfx){hitSound('launch',.7);log('board-launch');}if(v==='reveal'||v==='done')log(v);}
 async function unlock(){
  try{setup();const resume=audio.resume();await Promise.race([resume,new Promise(r=>setTimeout(r,1500))]);if(audio.state!=='running')throw Error('Audio requires a tap');error=null;return true;}catch(e){error=String(e);return false;}
 }
 function start(){if(started||audio?.state!=='running')return false;started=true;startCount++;musicNext=audio.currentTime+.04;log('theme-start');tick();timer=setInterval(tick,55);return true;}
 function state(){return {context:audio?.state??'not-created',enabled:{...enabled},musicVolume:volume,musicGain:musicBus?.gain.value??0,sfxGain:sfxBus?.gain.value??0,started,startCount,phase,beat:musicBeat,cycleSeconds:32*beatSeconds,source:'official trailer synthesized theme',boardSource:'official trailer hitSound launch',events:events.map(e=>({...e})),error};}
 document.addEventListener('visibilitychange',()=>{if(!audio)return;if(document.hidden)audio.suspend().catch(()=>{});else if(started)audio.resume().catch(()=>{});});
 window.addEventListener('pagehide',()=>{if(timer){clearInterval(timer);timer=null;}if(audio)audio.suspend().catch(()=>{});});
 window.addEventListener('pageshow',e=>{if(e.persisted&&started&&audio){audio.resume().catch(()=>{});if(!timer)timer=setInterval(tick,55);}});
 window.teeterMenuAudio={unlock,start,setPhase,prefs,state};
})();
