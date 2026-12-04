// Trailer Preview 001: original approved Voice Lab 003 generation and exact
// music/mix functions; paragraph cue starts come from decoded audio lengths.
const $=id=>document.getElementById(id);
const chords=[[38,50,53,57,62],[34,46,50,53,58],[41,53,57,60,65],[36,48,52,55,60]],beatSeconds=.46;
async function theme(duration,voiceEnd,musicLevel){
 const audio=new OfflineAudioContext(1,Math.ceil(duration*44100),44100);const musicBus=audio.createGain(),filter=audio.createBiquadFilter();filter.type='lowpass';filter.frequency.value=3500;musicBus.connect(filter).connect(audio.destination);
  function note(m,when,d,amp,type='triangle',cut=1400){
 const o=audio.createOscillator(),v=audio.createGain(),f=audio.createBiquadFilter();
 o.type=type;o.frequency.value=440*Math.pow(2,(m-69)/12);f.type='lowpass';f.frequency.value=cut;v.gain.setValueAtTime(.0001,when);v.gain.exponentialRampToValueAtTime(amp,when+Math.min(.10,d*.2));v.gain.setValueAtTime(amp,when+Math.max(.11,d*.70));v.gain.exponentialRampToValueAtTime(.0001,when+d);o.connect(f).connect(v).connect(musicBus);o.start(when);o.stop(when+d+.02);
 }
 function drum(when,amp){const o=audio.createOscillator(),v=audio.createGain();o.frequency.setValueAtTime(100,when);o.frequency.exponentialRampToValueAtTime(37,when+.27);v.gain.setValueAtTime(.0001,when);v.gain.exponentialRampToValueAtTime(amp,when+.009);v.gain.exponentialRampToValueAtTime(.0001,when+.38);o.connect(v).connect(musicBus);o.start(when);o.stop(when+.4);}

 for(let b=0;b*beatSeconds<duration;b++){const step=b%8,ch=chords[Math.floor(b/8)%4],when=b*beatSeconds+.04,intensity=.58;if(step===0){ch.forEach((m,i)=>{note(m,when,3.55,.009*intensity,'sawtooth',i<2?420:1100);note(m+12,when,3.55,.003*intensity,'triangle',1800);});}note(ch[step%4+1]+12,when,.39,.010*intensity,'triangle',2200);if(step%4===0||step===6)drum(when,.055*intensity);}
 const raw=await audio.startRendering(),a=raw.getChannelData(0);let peak=.0001;for(let i=0;i<a.length;i++)peak=Math.max(peak,Math.abs(a[i]));const sr=raw.sampleRate;
 for(let i=0;i<a.length;i++){const t=i/sr,under=musicLevel/100,fade=t<2.1?1:t<3?1+(under-1)*(t-2.1)/.9:t<voiceEnd?under:t<voiceEnd+1?under+(1-under)*(t-voiceEnd):1;const tail=Math.min(1,Math.max(0,(duration-t)/.8));a[i]*=.48/peak*fade*tail;}
 return raw;
}

function wav(a,sr){const b=new ArrayBuffer(44+a.length*2),d=new DataView(b);const s=(o,v)=>{for(let i=0;i<v.length;i++)d.setUint8(o+i,v.charCodeAt(i));};s(0,'RIFF');d.setUint32(4,b.byteLength-8,true);s(8,'WAVE');s(12,'fmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,sr,true);d.setUint32(28,sr*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);s(36,'data');d.setUint32(40,a.length*2,true);for(let i=0;i<a.length;i++)d.setInt16(44+2*i,Math.round(Math.max(-1,Math.min(1,a[i]))*32767),true);return new Blob([b],{type:'audio/wav'});}



const paragraphs=["Imagine that a simple wooden board, balanced on a single pivot, can make a human being fly.","Two acrobats stand at opposite ends of the board. As one lands, the other is launched into the air.","For centuries, people in Korea have practised Neolttwigi, a tradition in which women, in particular, jumped together in this way.","In contemporary circus, the teeterboard has evolved into a spectacular art form.","The word teeter means to wobble, to balance on the verge of falling. And that is where the game gets its name.","Behind TEETER lies nearly 25 years of experience in the world of teeterboard acrobatics.","Its creator has travelled the journey from beginner to professional circus artist, touring the world and spending countless hours coaching the next generation of acrobats.","That experience has shaped the very foundations of the game.","The timing, the tucks, the rotations and the different body positions are inspired by the movements of real acrobats.","Even the journey from beginner to professional artist reflects the development of an actual performer.","Movements once performed with the entire body are now recreated using just two thumbs.","The ambition is not to replace reality, but to share the fascination of this extraordinary art form through a new medium.","And with the future possibilities of virtual reality, perhaps we can come even closer to the real sensation of flying.","TEETER.","From tradition to art form.","From reality to virtual reality."];

const intro=3,outro=3;
async function makeMix(voice){const end=intro+voice.duration,length=end+outro,bed=await theme(length,end,13);const ctx=new OfflineAudioContext(1,Math.ceil(length*44100),44100);const m=ctx.createBufferSource(),v=ctx.createBufferSource(),g=ctx.createGain();m.buffer=bed;v.buffer=voice;let peak=.001;for(let c=0;c<voice.numberOfChannels;c++){const a=voice.getChannelData(c);for(let i=0;i<a.length;i++)peak=Math.max(peak,Math.abs(a[i]));}g.gain.value=.78/peak;m.connect(ctx.destination);v.connect(g).connect(ctx.destination);m.start(0);v.start(intro);const output=await ctx.startRendering();const data=output.getChannelData(0);let p=.001;for(let i=0;i<data.length;i++)p=Math.max(p,Math.abs(data[i]));if(p>.98)for(let i=0;i<data.length;i++)data[i]*=.98/p;return wav(data,44100);}

const clamp=v=>Math.min(1,Math.max(0,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
const player=$('pvAudio'),logo=$('pvLogo'),text=$('pvText'),status=$('pvStatus'),seek=$('pvSeek');
let model,ac,voice,cues=[],ends=[],url,shots=[],duration=0,mode='idle',paused=true,lastTime=0,anchor=0,visualTime=0,lastText=-2,lastShot=-1,ready=false,generating=false;
const estimated=()=>{let t=intro;const starts=[],stops=[];for(let i=0;i<paragraphs.length;i++){starts.push(t);t+=Math.max(1.1,paragraphs[i].split(/\s+/).length/2.5+.55);stops.push(t);if(i<15)t+=i>=12?.65:.28;}return {starts,stops,length:t+outro};};
function plan(starts,stops,length){
 cues=starts;ends=stops;duration=length;shots=[];
 function span(kind,a,b,n=1){if(b<=a)return;for(let i=0;i<n;i++)shots.push({kind,start:a+(b-a)*i/n,end:a+(b-a)*(i+1)/n,ordinal:i});}
 span('water',0,cues[1]);span('bridge',cues[1],cues[2]);span('origins-jump',cues[2],cues[3]);span('tree',cues[3],cues[4]);span('water',cues[4],cues[5]);span('bridge',cues[5],cues[6]);
 span('academy',cues[6],cues[10],8);span('arena',cues[10],cues[11],2);
 span('family',cues[11],cues[12]);span('family-jump',cues[12],cues[13]);span('gather',cues[13],duration);
 seek.max=String(duration);lastText=-2;lastShot=-1;
}
const guess=estimated();plan(guess.starts,guess.stops,guess.length);
const clock=()=>mode==='audio'?player.currentTime:paused?visualTime:Math.min(duration,visualTime+(performance.now()-anchor)/1000);
const format=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function highlight(i){text.replaceChildren();if(i<0)return;const parts=paragraphs[i].split(/(\bteeter\b)/gi);for(const p of parts){if(/^teeter$/i.test(p)){const mark=document.createElement('span');mark.className='pvMark';mark.textContent='TEETER';text.append(mark);}else text.append(document.createTextNode(p));}}
function render(t){
 t=Math.max(0,Math.min(duration,t));lastTime=t;
 let i=-1;for(let j=0;j<cues.length;j++){if(t>=cues[j]&&t<ends[j]+.10)i=j;}
 if(i!==lastText){lastText=i;highlight(i);}
 const len=i<0?1:ends[i]-cues[i],p=i<0?0:clamp((t-cues[i])/Math.max(.1,len));let opacity=i<0?0:smooth((t-cues[i])/.38)*(1-smooth((t-ends[i]+.37)/.47));
 const endStart=ends[15],closing=t>=endStart;
 text.style.opacity=String(closing?0:opacity);text.style.transform='translateY('+((1-p)*9-5)+'px) rotateX(5deg)';
 let si=shots.findIndex(x=>t>=x.start&&t<x.end);if(si<0)si=shots.length-1;const shot=shots[si],d=shot.end-shot.start,u=clamp((t-shot.start)/Math.max(.01,d));
 window.teeterPreviewFrame={kind:shot.kind,ordinal:shot.ordinal,duration:d,u,t};
 const fade=Math.min(.36,d*.10),inFade=si===0?0:1-smooth((t-shot.start)/fade),outFade=si===shots.length-1?0:smooth((t-shot.end+fade)/fade);
 $('pvShade').style.opacity=String(.92*Math.max(inFade,outFade));
 if(mode!=='idle'&&t<intro){logo.hidden=false;logo.style.opacity=String(1-smooth((t-intro+.48)/.48));if(logo.readyState>=1&&Math.abs(logo.currentTime-t*2)>.4)logo.currentTime=Math.min(5.96,t*2);if(!paused&&logo.paused){logo.playbackRate=2;logo.play().catch(()=>{});}}else{logo.hidden=true;logo.pause();}
 $('pvEnd').hidden=!closing;$('pvEnd').style.opacity=String(closing?smooth((t-endStart)/.85):0);
 seek.value=String(t);$('pvTime').textContent=format(t)+' / '+format(duration);
 if(t>=duration-.02&&mode!=='idle'&&!paused){paused=true;visualTime=duration;player.pause();$('pvPause').textContent='Spela';}
 lastShot=si;
}
function step(){requestAnimationFrame(step);if(mode!=='idle')render(clock());}
step();
function begin(which){if(!window.cinematicReport?.().ready){status.textContent='3D-miljön laddar fortfarande. Försök igen när artisterna är klara.';return false;}mode=which;paused=false;visualTime=0;anchor=performance.now();$('pvStart').hidden=true;$('pvControls').hidden=false;$('pvNotice').textContent=which==='audio'?'PREVIEW 001 · GEORGE':'PREVIEW 001 · UTAN LJUD';$('pvPause').textContent='Paus';render(0);if(which==='audio'){player.currentTime=0;player.play().catch(()=>{paused=true;$('pvPause').textContent='Spela';$('pvNotice').textContent='Tryck Spela för ljud';});}return true;}
$('pvSilent').onclick=()=>{if(generating)return;const g=estimated();plan(g.starts,g.stops,g.length);begin('visual');};
$('pvPause').onclick=()=>{if(mode==='idle')return;if(paused){if(lastTime>=duration-.02){visualTime=0;if(mode==='audio')player.currentTime=0;}anchor=performance.now();paused=false;if(mode==='audio')player.play().catch(()=>{paused=true;$('pvPause').textContent='Spela';});}else{visualTime=clock();paused=true;player.pause();logo.pause();}$('pvPause').textContent=paused?'Spela':'Paus';};
seek.oninput=()=>{const t=Number(seek.value);if(mode==='audio')player.currentTime=t;visualTime=t;anchor=performance.now();render(t);};
$('pvReplay').onclick=()=>{visualTime=0;anchor=performance.now();if(mode==='audio')player.currentTime=0;render(0);if(paused)$('pvPause').click();};
player.onended=()=>{paused=true;visualTime=duration;render(duration);$('pvPause').textContent='Spela';};
$('pvGenerate').onclick=async()=>{
 if(generating)return;if(voice&&url){begin('audio');return;}
 generating=true;$('pvGenerate').disabled=true;$('pvSilent').disabled=true;
 try{
 ac??=new AudioContext();await ac.resume();status.textContent='Laddar George (Kokoro)…';
 const {KokoroTTS}=await import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js');
 model??=await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'wasm',progress_callback:p=>{if(p.status==='progress'&&Number.isFinite(p.progress))status.textContent='Laddar '+(p.file||'röstmodell')+' '+Math.round(p.progress)+'%';}});
 const buffers=[],starts=[],stops=[];let frames=0;const rate=24000;
 for(let i=0;i<paragraphs.length;i++){
 status.textContent='George läser in stycke '+(i+1)+' av '+paragraphs.length;$('pvProgress').value=i/paragraphs.length;
 const audio=await model.generate(paragraphs[i],{voice:'bm_george',speed:1.0});
 const decoded=await ac.decodeAudioData(await audio.toBlob().arrayBuffer());const ctx=new OfflineAudioContext(1,Math.ceil(decoded.duration*rate),rate);const source=ctx.createBufferSource();source.buffer=decoded;source.connect(ctx.destination);source.start();
 const pcm=(await ctx.startRendering()).getChannelData(0);starts.push(intro+frames/rate);buffers.push(pcm);frames+=pcm.length;stops.push(intro+frames/rate);
 if(i<paragraphs.length-1){const gap=new Float32Array(Math.round(rate*(i>=12?.65:.28)));buffers.push(gap);frames+=gap.length;}
 }
 voice=ac.createBuffer(1,frames,rate);let pos=0;for(const b of buffers){voice.copyToChannel(b,0,pos);pos+=b.length;}
 status.textContent='Mixar originalmusiken…';const blob=await makeMix(voice);if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);player.src=url;
 plan(starts,stops,intro+voice.duration+outro);$('pvProgress').value=1;status.textContent='Ljudet är färdigt. Tryck Spela trailer.';$('pvGenerate').textContent='Spela trailer';
 // Retain a fresh explicit gesture for Safari audio playback.
 }catch(e){status.textContent='Ljudet kunde inte genereras: '+e.message+'. Bild och text kan fortfarande testas.';}
 finally{generating=false;$('pvGenerate').disabled=false;$('pvSilent').disabled=false;}
};
window.previewReport=()=>({mode,paused,t:lastTime,duration,paragraph:lastText,shot:lastShot,shots:shots.map(x=>({...x})),cues:[...cues],ends:[...ends],audioReady:!!url,voiceSettings:{voice:'bm_george',speed:1,model:'Kokoro-82M-v1.0-ONNX',music:13,intro,outro},cinematic:window.cinematicReport?.()});
