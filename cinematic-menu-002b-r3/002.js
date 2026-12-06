// 002: single cinematic menu. Shared 074B gameplay source untouched.
const $=id=>document.getElementById(id),stage=$('stage'),worlds={arena:{url:'../arena-play-002-isolated.html',environment:{lighting:0}},city:{url:'../environment-lab/shibuya-play-002-isolated.html',environment:{weather:'storm',time:'day'}},island:{url:'../environment-lab/island-play-002-isolated.html',environment:{weather:'clear',time:'day'}}},q=new URLSearchParams(location.search);
const orientation=()=>innerWidth>innerHeight?'landscape':'portrait',wait=ms=>new Promise(r=>setTimeout(r,ms)),round=n=>Math.round(n*10)/10;
let env=Object.hasOwn(worlds,q.get('env'))?q.get('env'):'arena',phase='loading',video=null,frame=null,busy=false,closed=false,started=false,wanted=true,hidden=document.hidden,epoch=0,rotationTimer=0,orientationAtLoad=null,loadedEnv=null,audioBusy=false,needsGesture=false,audioPending=false,audioGeneration=0,hasUnlocked=false;
let gameRotateTimer=0,lastResize=performance.now();let metrics={bootMs:null,changeMs:null,enterMs:null,loadMs:null,introMs:null,introFrames:[],rotationChanges:0,gameResizeSyncs:0,videoLoads:0,sceneLoads:0,errors:[],audioReturns:0,disposals:0},initial=performance.now();
const artists=[{artistId:'male-middle',id:0,body:50,height:60,face:0,style:0,level:0},{artistId:'female-middle',id:0,body:50,height:40,face:0,style:0,level:0}];
const config=()=>({artists:structuredClone(artists),quality:75,gameplayCamera:'dynamic',mode:'free',environment:structuredClone(worlds[env].environment),sfx:wanted&&!hidden,sfxVolume:75,replay:false});
const audio=()=>window.teeterMenuAudio,game=()=>frame?.contentWindow?.integratedGame;
function abort(){epoch++;clearTimeout(rotationTimer);clearTimeout(gameRotateTimer);busy=false}
function current(token){if(token!==epoch||closed)throw new Error('Superseded')}
async function until(fn,token,ms=120000){const t=performance.now();while(!fn()){current(token);if(performance.now()-t>ms)throw Error('Readiness timeout');await wait(45)}current(token)}
function splash(text,showStart=false){$('splash').hidden=false;$('splash').dataset.ready=String(showStart);$('splashStatus').textContent=text;$('start').hidden=!showStart;$('start').disabled=!showStart;$('retry').hidden=true}
function controls(){document.body.dataset.phase=phase;for(const b of document.querySelectorAll('[data-env]')){b.disabled=busy||phase!=='menu';b.setAttribute('aria-pressed',String(b.dataset.env===env))}$('enter').disabled=busy||phase!=='menu'||!started;$('back').disabled=false;refreshSound()}
function soundHealth(){const a=audio().state(),g=game()?.state?.(),playing=phase==='intro'||phase==='game';return {wanted,menu:a,game:g?{context:g.audio,enabled:g.sfx,gain:g.sfxGain}:null,healthy:wanted&&!needsGesture&&a.context==='running'&&a.schedulerRunning&&!a.recoveryNeeded&&(!playing||g?.audio==='running'&&g?.sfx&&g?.sfxGain>0)}}
function refreshSound(){const s=soundHealth(),interrupted=wanted&&started&&!s.healthy;$('sound').dataset.interrupted=String(interrupted);$('sound').setAttribute('aria-pressed',String(wanted&&s.healthy));$('sound').setAttribute('aria-label',interrupted?'Restore sound':wanted?'Sound on':'Sound off');$('sound').textContent=interrupted?'♪ Restore sound':wanted?'♪ Sound on':'♪ Sound off'}
function mute(){audioGeneration++;audio().prefs({music:false,musicVolume:75,sfx:false,sfxVolume:75});try{game()?.setSfx(false,75)}catch{}audio().silence()}
async function recover(manual=false){
 if(!wanted||closed||hidden)return false;
 if(audioBusy){audioPending=true;return false}
 audioBusy=true;const token=audioGeneration,a=audio();
 try{
  a.prefs({music:true,musicVolume:75,sfx:true,sfxVolume:75});
  const ok=await (manual?(hasUnlocked?a.restore():a.unlock()):a.resumeIntent());
  if(token!==audioGeneration||closed||hidden||!wanted)return false;
  hasUnlocked=hasUnlocked||ok;if(ok)a.start();
  const g=game(),playing=g?.hudState().playing;
  if(playing)g.setSfx(true,75);
  const childOK=!playing||(g.state().audio==='running'&&g.state().sfxGain>0);
  if(manual)needsGesture=!(ok&&childOK);else if(!ok||!childOK)needsGesture=true;
  return ok&&childOK;
 }finally{audioBusy=false;refreshSound();if(audioPending){audioPending=false;if(wanted&&!hidden&&!closed)void recover(false)}}
}
$('sound').onclick=()=>{if(audioBusy)return;if(wanted&&soundHealth().healthy){wanted=false;mute();refreshSound()}else{wanted=true;void recover(true)}};
addEventListener('teeter-audio-state',refreshSound);
function releaseVideo(){if(!video)return;const v=video;video=null;loadedEnv=null;orientationAtLoad=null;v.pause();v.removeAttribute('src');v.load();v.remove()}
function releaseScene(){clearTimeout(gameRotateTimer);if(!frame)return;const f=frame;frame=null;try{const w=f.contentWindow;w.orientationScene001?.release();w.integratedGame?.stop?.();w.replay68?.suspend?.(true)}catch{}f.remove();metrics.disposals++}
function reset(){releaseVideo();releaseScene()}
function atmosphere(w){const s=w.menuScene?.report?.(),c=s?.climate;if(!s?.applied)return false;if(env==='arena')return s.presentation?.mode==='menu'&&s.presentation.mix===0;if(!c||c.timeMode!=='day')return false;return env==='city'?c.weatherMode==='storm'&&c.storm>.985&&c.cloud>.985&&c.nightBlend<.015:c.weatherMode==='clear'&&c.storm<.015&&c.cloud<.015&&c.nightBlend<.015}
async function loadVideo(token){if(frame)throw Error('3D still allocated');const t=performance.now(),o=orientation(),e=env;let v=video;if(!v){v=document.createElement('video');video=v;v.muted=true;v.defaultMuted=true;v.playsInline=true;v.loop=true;v.preload='auto';v.setAttribute('playsinline','');v.setAttribute('disablepictureinpicture','');stage.append(v)}if(loadedEnv!==e||orientationAtLoad!==o){v.pause();v.src='media/'+e+'-'+o+'.mp4';v.load();loadedEnv=e;orientationAtLoad=o;metrics.videoLoads++}if(!hidden){await Promise.race([v.play(),wait(15000).then(()=>{throw Error('Video play timeout')})]);await until(()=>v.readyState>=2&&v.currentTime>0&&!v.paused,token,45000)}metrics.changeMs=round(performance.now()-t)}
async function loadScene(token){if(video)throw Error('Video still allocated');const t=performance.now(),f=document.createElement('iframe');f.title='Original 074B gameplay';f.style.opacity='0';frame=f;metrics.sceneLoads++;let loaded=false;f.addEventListener('load',()=>loaded=true,{once:true});f.src=worlds[env].url;stage.append(f);await until(()=>loaded,token,90000);const w=f.contentWindow,d=f.contentDocument;const style=d.createElement('style');style.textContent='footer,#cityHud,#cityPanel,#islandHud,#cityOptions,#cityQuality,#lab,#arenaWordmark,header,#status{display:none!important} body:not(.playing) #touchLayer{display:none!important}';d.head.append(style);await until(()=>w.teeterBooted&&w.arena49?.ready?.()&&w.integratedGame,token);if(env==='arena')w.menuScene.setPresentation('menu');if(!w.menuScene.apply(config()))throw Error('Original scene rejected settings');await until(()=>atmosphere(w),token);return {w,f,t}}
async function frames(w,token,count=5){let n=0,last=null;return new Promise((ok,no)=>{const timeout=setTimeout(()=>no(Error('Frame readiness timeout')),20000);function tick(t){try{current(token);last=t;if(++n>=count){clearTimeout(timeout);ok()}else w.requestAnimationFrame(tick)}catch(e){clearTimeout(timeout);no(e)}}w.requestAnimationFrame(tick)})}
function error(e,token){if(token!==epoch||closed)return;metrics.errors.push(String(e));reset();phase='error';splash('Unable to load. Please retry.');$('retry').hidden=false;$('splash').dataset.ready='true';controls()}
async function menu(){if(busy||closed)return false;const token=++epoch;busy=true;phase='loading';controls();try{releaseScene();await loadVideo(token);current(token);phase='menu';if(metrics.bootMs===null)metrics.bootMs=round(performance.now()-initial);$('status').textContent='';if(started)$('splash').hidden=true;else splash('Ready',true);if(started&&wanted&&!hidden&&!audio().state().schedulerRunning)void recover(false);return true}catch(e){error(e,token);return false}finally{if(token===epoch){busy=false;controls();if(phase==='menu'&&orientationAtLoad!==orientation())scheduleRotation()}}}
function scheduleRotation(){clearTimeout(rotationTimer);rotationTimer=setTimeout(()=>{if(closed||hidden||busy||phase!=='menu'||orientationAtLoad===orientation())return;void menu()},650)}
let lastOrientation=orientation();
function viewportChanged(){
 lastResize=performance.now();const o=orientation();
 if(o!==lastOrientation){lastOrientation=o;metrics.rotationChanges++;if(phase==='menu')scheduleRotation()}
 if(frame&&['intro','game'].includes(phase)){
  try{frame.contentWindow.orientationScene001?.release()}catch{}
  clearTimeout(gameRotateTimer);const f=frame;
  gameRotateTimer=setTimeout(()=>{if(frame!==f||closed)return;try{f.contentWindow.orientationScene001?.sync();f.contentWindow.orientationScene001?.release();metrics.gameResizeSyncs++}catch{}},250)
 }
}
addEventListener('resize',viewportChanged);addEventListener('orientationchange',viewportChanged);window.visualViewport?.addEventListener('resize',viewportChanged);
for(const type of ['gesturestart','gesturechange','gestureend'])document.addEventListener(type,e=>{if(phase!=='game')e.preventDefault()},{passive:false});
document.addEventListener('touchmove',e=>{if(phase!=='game'&&e.touches.length>1)e.preventDefault()},{passive:false});

async function enter(){if(busy||phase!=='menu'||!started||hidden)return false;const token=++epoch;busy=true;clearTimeout(rotationTimer);phase='loading';splash('Preparing arena…');controls();const t=performance.now();try{releaseVideo();const {w,f}=await loadScene(token);await frames(w,token,6);await until(()=>!hidden&&performance.now()-lastResize>=250,token);await frames(w,token,3);current(token);metrics.loadMs=round(performance.now()-t);const d=w.document;const counter=[...d.body.children].find(el=>el.style?.letterSpacing==='5px'&&el.style?.font?.includes('42px'));const intro=[];metrics.introFrames=intro;const watch=()=>{if(token!==epoch||closed||!['intro','game'].includes(phase))return;const text=counter?.textContent;if(text&&intro.at(-1)?.text!==text)intro.push({text,ms:round(performance.now()-t),camera:w.arena49.state().camera});if(phase==='intro'||text==='GO'&&!intro.some(x=>x.text==='GO'))w.requestAnimationFrame(watch)};f.style.opacity='1';phase='intro';$('splash').hidden=true;controls();const it=performance.now();if(!w.integratedGame.start(config()))throw Error('Original game refused start');w.requestAnimationFrame(watch);if(wanted)void recover(false);await until(()=>{const h=w.integratedGame.hudState();return h.playing&&!h.intro},token,180000);await frames(w,token,2);phase='game';metrics.introMs=round(performance.now()-it);metrics.enterMs=round(performance.now()-t);refreshSound();return true}catch(e){error(e,token);return false}finally{if(token===epoch){busy=false;controls()}}}
async function back(){if(!['game','intro'].includes(phase))return false;abort();return menu()}
$('start').onclick=()=>{if(phase!=='menu')return;started=true;$('splash').hidden=true;controls();void recover(true)};
$('retry').onclick=()=>{abort();void menu()};$('enter').onclick=enter;$('back').onclick=back;
for(const b of document.querySelectorAll('[data-env]'))b.onclick=()=>{if(busy||phase!=='menu')return;if(env===b.dataset.env)return;env=b.dataset.env;void menu()};
document.addEventListener('visibilitychange',()=>{hidden=document.hidden;if(hidden){clearTimeout(rotationTimer);if(wanted&&started)needsGesture=true;mute();video?.pause()}else if(!closed){metrics.audioReturns++;if(video&&phase==='menu')video.play().catch(()=>{});if(phase==='menu'&&orientationAtLoad!==orientation())scheduleRotation();if(wanted&&started)void recover(false)}});
addEventListener('pagehide',()=>{closed=true;abort();if(wanted&&started)needsGesture=true;mute();reset()});addEventListener('pageshow',e=>{if(e.persisted){closed=false;hidden=document.hidden;void menu();if(wanted&&started)void recover(false)}});
function state(){const g=game(),v=video;return {env,phase,busy,started,orientation:orientation(),orientationAtLoad,sceneCount:stage.querySelectorAll('iframe').length,videoCount:stage.querySelectorAll('video').length,video:v?{src:v.currentSrc,time:v.currentTime,duration:v.duration,paused:v.paused,ready:v.readyState,width:v.videoWidth,height:v.videoHeight}:null,game:g?{...g.hudState(),audio:g.state().audio,sfx:g.state().sfx,sfxGain:g.state().sfxGain,quality:g.state().quality,camera:g.state().camera,viewport:frame.contentWindow.orientationScene001?.state()}:null,audio:soundHealth(),metrics:structuredClone(metrics)}}
window.cinematic002={state,enter,back};setInterval(()=>{if(!closed&&started&&!hidden)refreshSound()},750);void menu();
