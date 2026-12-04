const $=id=>document.getElementById(id);
const paragraphs=["Imagine that a simple wooden board, balanced on a single pivot, can make a human being fly.","Two acrobats stand at opposite ends of the board. As one lands, the other is launched into the air.","For centuries, people in Korea have practised Neolttwigi, a tradition in which women, in particular, jumped together in this way.","In contemporary circus, the teeterboard has evolved into a spectacular art form.","The word teeter means to wobble, to balance on the verge of falling. And that is where the game gets its name.","Behind TEETER lies nearly 25 years of experience in the world of teeterboard acrobatics.","Its creator has travelled the journey from beginner to professional circus artist, touring the world and spending countless hours coaching the next generation of acrobats.","Along the way, he has met countless artists who share the same passion for the teeterboard. This game is also a tribute to them, and to the art form that has brought them together.","That experience has shaped the very foundations of the game.","The timing, the tucks, the rotations and the different body positions are inspired by the movements of real acrobats.","Even the journey from beginner to professional artist reflects the development of an actual performer.","Movements once performed with the entire body are now recreated using just two thumbs.","The ambition is not to replace reality, but to share the fascination of this extraordinary art form through a new medium.","And with the future possibilities of virtual reality, perhaps we can come even closer to the real sensation of flying.","TEETER.","From tradition to art form.","From reality to virtual reality."];
const intro=3,outro=3;
const clamp=v=>Math.min(1,Math.max(0,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
const player=$('pvAudio'),logo=$('pvLogo'),text=$('pvText'),status=$('pvStatus'),seek=$('pvSeek');
let cues=[],ends=[],url,shots=[],duration=0,mode='idle',paused=true,lastTime=0,anchor=0,visualTime=0,lastText=-2,lastShot=-1,ready=false,generating=false;
const estimated=()=>{let t=intro;const starts=[],stops=[];for(let i=0;i<paragraphs.length;i++){starts.push(t);t+=Math.max(1.1,paragraphs[i].split(/\s+/).length/2.5+.55);stops.push(t);if(i<paragraphs.length-1)t+=i>=13?.65:.28;}return {starts,stops,length:t+outro};};

// Cues estimated from the uploaded 131.165102 s mixed WAV's voice-band pauses;
// not forced alignment. Scale only for small duration variations.
const masterStarts=[3,9.80,17.74,27.04,33.26,41.26,49.08,61.06,72.92,77.84,86.16,93.60,100.88,110.08,118.80,121.48,125.04];
function approxMaster(length=131.165102){const scale=(length-6)/(131.165102-6);const starts=masterStarts.map(t=>3+(t-3)*scale);const stops=starts.map((t,i)=>i===16?length-3:starts[i+1]-(i>=13?.65:.28));return {starts,stops,length};}
function plan(starts,stops,length){
 cues=starts;ends=stops;duration=length;shots=[];
 function span(kind,a,b,n=1,ordinal=0){if(b<=a)return;for(let i=0;i<n;i++)shots.push({kind,start:a+(b-a)*i/n,end:a+(b-a)*(i+1)/n,ordinal:ordinal+i});}
 const cut=(i,f)=>cues[i]+f*(cues[i+1]-cues[i]);
 // The original gentle opening; alternate rehearsal and stage after paragraph 3.
 span('board',0,cues[1]);span('origins-pair',cues[1],cues[2]);
 span('water',cues[2],cut(2,.32));span('bridge',cut(2,.32),cut(2,.67));span('tree',cut(2,.67),cues[3]);
 span('academy',cues[3],cues[4],1,0);
 span('training',cues[4],cut(4,.10),1,0);span('fall',cut(4,.10),cut(4,.88));span('training',cut(4,.88),cues[5],1,1);
 span('arena',cues[5],cut(5,.55),1,1);span('academy',cut(5,.55),cues[6],1,2);
 span('training',cues[6],cut(6,.48),1,4);span('academy',cut(6,.48),cut(6,.77),1,4);span('highfive',cut(6,.77),cues[7]);
 span('training',cues[7],cut(7,.40),1,5);span('academy',cut(7,.40),cut(7,.72),1,5);span('arena',cut(7,.72),cues[8],1,5);
 span('academy',cues[8],cues[9],1,6);
 span('arena',cues[9],cut(9,.52),1,0);span('academy',cut(9,.52),cues[10],1,7);
 span('pirouette',cues[10],cut(10,.60),1,4);span('academy',cut(10,.60),cues[11],1,1);
 span('arena',cues[11],cut(11,.48),1,4);span('arena',cut(11,.48),cues[12],1,7);
 // Return at the ambition/tribute resolution: a full ~27 s lived-in Origins ending.
 span('family-walk',cues[12],cut(12,.53));span('family-jump',cut(12,.53),cues[13]);
 span('family',cues[13],cut(13,.55));span('family-social',cut(13,.55),cues[14]);
 span('family-jump',cues[14],cues[15]);span('gather',cues[15],duration);
 seek.max=String(duration);lastText=-2;lastShot=-1;
}
const guess=approxMaster();plan(guess.starts,guess.stops,guess.length);
const clock=()=>mode==='audio'?player.currentTime:paused?visualTime:Math.min(duration,visualTime+(performance.now()-anchor)/1000);
const format=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function highlight(i){text.replaceChildren();if(i<0)return;const parts=paragraphs[i].split(/(\bteeter\b)/gi);for(const p of parts){if(/^teeter$/i.test(p)){const mark=document.createElement('span');mark.className='pvMark';mark.textContent='TEETER';text.append(mark);}else text.append(document.createTextNode(p));}}
function render(t){
 t=Math.max(0,Math.min(duration,t));lastTime=t;
 let i=-1;for(let j=0;j<cues.length;j++){if(t>=cues[j]&&t<ends[j]+.10)i=j;}
 if(i!==lastText){lastText=i;highlight(i);}
 const len=i<0?1:ends[i]-cues[i],p=i<0?0:clamp((t-cues[i])/Math.max(.1,len));let opacity=i<0?0:smooth((t-cues[i])/.55)*(1-smooth((t-ends[i]+.42)/.55));
 const endStart=ends[16],closing=t>=endStart;
 text.style.opacity=String(closing?0:opacity);text.style.transform='translateY('+((1-p)*12-6)+'px) rotateX(2deg)';
 let si=shots.findIndex(x=>t>=x.start&&t<x.end);if(si<0)si=shots.length-1;const shot=shots[si],d=shot.end-shot.start,u=clamp((t-shot.start)/Math.max(.01,d));
 window.teeterPreviewFrame={kind:shot.kind,ordinal:shot.ordinal,duration:d,u,t};
 const fade=Math.min(.27,d*.085),inFade=si===0?0:1-smooth((t-shot.start)/fade),outFade=si===shots.length-1?0:smooth((t-shot.end+fade)/fade);
 $('pvShade').style.opacity=String(.83*Math.max(inFade,outFade));
 if(mode!=='idle'&&t<intro){logo.hidden=false;logo.style.opacity=String(1-smooth((t-intro+.48)/.48));if(logo.readyState>=1&&Math.abs(logo.currentTime-t*2)>.4)logo.currentTime=Math.min(5.96,t*2);if(!paused&&logo.paused){logo.playbackRate=2;logo.play().catch(()=>{});}}else{logo.hidden=true;logo.pause();}
 $('pvEnd').hidden=!closing;$('pvEnd').style.opacity=String(closing?smooth((t-endStart)/.85):0);
 seek.value=String(t);$('pvTime').textContent=format(t)+' / '+format(duration);
 if(t>=duration-.02&&mode!=='idle'&&!paused){paused=true;visualTime=duration;player.pause();$('pvPause').textContent='Spela';}
 lastShot=si;
}
function step(){requestAnimationFrame(step);if(mode!=='idle'&&!window.teeterOfflineRender)render(clock());}
step();
function begin(which){if(!window.cinematicReport?.().ready){status.textContent='3D-miljön laddar fortfarande. Försök igen när artisterna är klara.';return false;}mode=which;paused=false;visualTime=0;anchor=performance.now();$('pvStart').hidden=true;$('pvControls').hidden=false;$('pvNotice').textContent=which==='audio'?'PRODUCTION 006D · GEORGE':'PRODUCTION 006D · UTAN LJUD';$('pvPause').textContent='Paus';render(0);if(which==='audio'){player.currentTime=0;player.play().catch(()=>{paused=true;$('pvPause').textContent='Spela';$('pvNotice').textContent='Tryck Spela för ljud';});}return true;}
$('pvSilent').onclick=()=>{if(generating)return;const g=approxMaster();plan(g.starts,g.stops,g.length);begin('visual');};
$('pvPause').onclick=()=>{if(mode==='idle')return;if(paused){if(lastTime>=duration-.02){visualTime=0;if(mode==='audio')player.currentTime=0;}anchor=performance.now();paused=false;if(mode==='audio')player.play().catch(()=>{paused=true;$('pvPause').textContent='Spela';});}else{visualTime=clock();paused=true;player.pause();logo.pause();}$('pvPause').textContent=paused?'Spela':'Paus';};
seek.oninput=()=>{const t=Number(seek.value);if(mode==='audio')player.currentTime=t;visualTime=t;anchor=performance.now();render(t);};
$('pvReplay').onclick=()=>{visualTime=0;anchor=performance.now();if(mode==='audio')player.currentTime=0;render(0);if(paused)$('pvPause').click();};
player.onended=()=>{paused=true;visualTime=duration;render(duration);$('pvPause').textContent='Spela';};

const file=$('pvFile');
function openDB(){return new Promise((ok,no)=>{const r=indexedDB.open('teeter-trailer-audio',1);r.onupgradeneeded=()=>r.result.createObjectStore('masters');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});}
async function loadCached(){try{const db=await openDB();const req=db.transaction('masters').objectStore('masters').get('george004');const blob=await new Promise((ok,no)=>{req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error);});db.close();if(blob)loadMaster(blob,false);}catch(e){}}
async function cacheMaster(blob){try{const db=await openDB();const tx=db.transaction('masters','readwrite');tx.objectStore('masters').put(blob,'george004');tx.oncomplete=()=>db.close();}catch(e){}}
function loadMaster(blob,cache=true){if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);player.src=url;status.textContent='Läser sparat ljudmaster…';$('pvGenerate').disabled=true;
 player.onloadedmetadata=()=>{const length=player.duration;if(!Number.isFinite(length)||Math.abs(length-131.165102)>1){status.textContent='Fel ljudlängd. Välj George 004 Tribute WAV (2:11).';URL.revokeObjectURL(url);url=null;player.removeAttribute('src');$('pvGenerate').disabled=false;return;}
 const g=approxMaster(length);plan(g.starts,g.stops,g.length);$('pvProgress').value=1;status.textContent='George 004 laddad. Tryck Spela trailer. Ingen generering.';$('pvGenerate').textContent='Spela trailer';$('pvGenerate').disabled=false;if(cache)cacheMaster(blob);};
 player.onerror=()=>{status.textContent='Ljudet kunde inte läsas. Välj WAV-filen igen.';url=null;$('pvGenerate').disabled=false;};
}
$('pvGenerate').onclick=()=>{if(url&&Number.isFinite(player.duration)){begin('audio');}else file.click();};
file.onchange=()=>{if(file.files[0])loadMaster(file.files[0]);};
loadCached();
window.previewReport=()=>({mode,paused,t:lastTime,duration,paragraph:lastText,shot:lastShot,shots:shots.map(x=>({...x})),cues:[...cues],ends:[...ends],audioReady:!!url,voiceSettings:{master:'George 004 WAV',approximateCues:true,intro,outro},cinematic:window.cinematicReport?.()});

// Fixed-frame export API; renderer and captions share the same master timeline.
window.teeterRenderFrame=async t=>{window.teeterOfflineRender=true;document.body.classList.add('teeter-offline');mode='visual';paused=true;visualTime=t;$('pvStart').hidden=true;$('pvControls').hidden=true;render(t);if(t<intro&&logo.readyState>=1){const target=Math.min(5.96,t*2);if(Math.abs(logo.currentTime-target)>.025){await new Promise(ok=>{const done=()=>{logo.removeEventListener('seeked',done);ok();};logo.addEventListener('seeked',done,{once:true});logo.currentTime=target;setTimeout(done,500);});}}window.teeterRenderStill();return window.cinematicReport();};
