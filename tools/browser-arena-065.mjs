import assert from 'node:assert/strict';
import {chromium,webkit} from 'playwright';
const url='http://127.0.0.1:8765/arena-065-audio.html';
const waitMenu=page=>page.waitForFunction(()=>window.menuLab.state().ready&&!window.menuLab.state().busy&&window.menuLab.state().intro==='done',{}, {timeout:180000});
const waitGame=page=>page.waitForFunction(()=>{const g=window.menuLab.state().session?.game;return g?.playing&&!g.intro}, {}, {timeout:90000});
const state=page=>page.evaluate(()=>window.menuLab.state());
const audioSnapshot=page=>page.evaluate(()=>{const s=window.menuLab.state(),b=document.getElementById('audioUnlock'),r=b.getBoundingClientRect();return {muted:s.masterMuted,phase:s.launchPhase,elapsed:s.session?.elapsed,button:{pressed:b.getAttribute('aria-pressed'),hit:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.id},parent:{context:s.audio.context,enabled:s.audio.enabled,musicGain:s.audio.musicGain,sfxGain:s.audio.sfxGain,musicTarget:s.audio.musicTarget,sfxTarget:s.audio.sfxTarget},child:{sfx:s.session?.game?.sfx,gain:s.session?.game?.sfxGain,context:s.session?.game?.audio},errors:window.__testErrors??[]};});
async function verifyMute(page,muted){console.log('before toggle',JSON.stringify(await audioSnapshot(page)));await page.locator('#audioUnlock').tap();console.log('after toggle',JSON.stringify(await audioSnapshot(page)));try{await page.waitForFunction(muted=>{const s=window.menuLab.state(),g=s.session?.game;return muted?s.masterMuted&&s.audio.musicGain===0&&s.audio.sfxGain===0&&g?.sfx===false&&g.sfxGain===0:!s.masterMuted&&s.audio.musicGain>0&&s.audio.sfxGain>0&&g?.sfx&&g.sfxGain>0;},muted,{timeout:15000});}catch(e){console.log('toggle failure',JSON.stringify(await audioSnapshot(page)));throw e;}}

const defaults=p=>{assert.equal(p.quality,25);assert.equal(p.gameplayCamera,'dynamic');assert.equal(p.music,true);assert.equal(p.sfx,true);assert.equal(p.musicVolume,75);assert.equal(p.sfxVolume,75);assert.equal(p.artists[0].body,50);assert.equal(p.artists[0].height,60);assert.equal(p.artists[1].height,40);assert.equal(p.artists[0].level,0);assert.equal(p.environments.city.weather,'storm');assert.equal(p.environments.island.weather,'clear');assert.equal(p.environments.island.time,'day');};
async function tapStart(page){await page.goto(url);await page.locator('#soundStart').tap();await page.waitForFunction(()=>{const a=window.teeterMenuAudio.state();return a.started&&a.context==='running'&&a.beat>=2&&a.musicGain>0}, {}, {timeout:30000});assert.equal(await page.locator('#audioBContinue').count(),0);assert.equal((await state(page)).audio.startCount,1);}
async function settings(page){await page.locator('#settingsOpen').tap();await page.locator('#settings').waitFor({state:'visible'});}
async function done(page){await page.locator('#done').tap();await page.locator('#settings').waitFor({state:'hidden'});}
for(const [name,engine] of [['WebKit',webkit],['Chromium',chromium]]){
 const browser=await engine.launch(name==='Chromium'?{args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{}); 
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  await page.addInitScript(()=>{if(localStorage.getItem('teeter.test.seed'))return;localStorage.setItem('teeter.test.seed','1');localStorage.setItem('teeter.arena.063.opt',JSON.stringify({playerName:'Legacy Tester',quality:99,gameplayCamera:'orbit',music:false,artists:[{body:90}],environments:{city:{weather:'clear',time:'night'}}}));localStorage.setItem('teeter.pb.063.opt',JSON.stringify({'["Legacy Tester","arena","competition"]':123}));localStorage.setItem('teeter.career.063.opt',JSON.stringify({'["Legacy Tester"]':{completed:2}}));});
  await page.addInitScript(()=>{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const Wrapped=new Proxy(AC,{construct(target,args){if(window.top.__blockAudio65)throw Error('Simulated iOS audio interruption');return Reflect.construct(target,args);}});if(window.AudioContext)window.AudioContext=Wrapped;if(window.webkitAudioContext)window.webkitAudioContext=Wrapped;});
  const errors=[];page.on('pageerror',e=>{errors.push(String(e));console.log('PAGE ERROR',String(e));});
  await tapStart(page);defaults((await state(page)).preferences);assert.equal((await state(page)).preferences.playerName,'Legacy Tester');assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('teeter.pb.v1'))['["Legacy Tester","arena","competition"]']),123);
  console.log(name,'one-tap audio and defaults passed');
  if(name==='WebKit'){await page.close();continue;}
  await waitMenu(page);
  await settings(page);await page.locator('#playerName').fill('65 Tester');await page.locator('#quality').evaluate(el=>{el.value='40';el.dispatchEvent(new Event('input',{bubbles:true}));});await page.locator('#gameplayCamera [data-camera=orbit]').tap();await done(page);
  assert.equal((await state(page)).preferences.quality,40);assert.equal((await state(page)).preferences.gameplayCamera,'orbit');
  await tapStart(page);await waitMenu(page);defaults((await state(page)).preferences);assert.equal((await state(page)).preferences.playerName,'65 Tester');assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('teeter.profile.v1'))),{playerName:'65 Tester'});
  for(let i=0;i<3;i++){
   if(i){await page.locator('#next').tap();await page.waitForFunction(i=>window.menuLab.state().index===i&&!window.menuLab.state().busy,i,{timeout:180000});}
   if(i===1){await settings(page);await page.locator('#weather [data-value=clear]').tap();await page.locator('#timeOfDay [data-time=night]').tap();await done(page);await page.waitForFunction(()=>{const c=window.menuLab.state().scene.climate;return c.weatherMode==='clear'&&c.timeMode==='night';},{},{timeout:30000});}
   await page.locator('#mode [data-mode=free]').tap();await page.locator('#enter').tap();await waitGame(page);
   let g=(await state(page)).session.game;assert.equal(g.gameplayCamera,'dynamic');assert.equal(g.audio,'running');
   if(i===1){assert.equal(g.climate.weatherMode,'clear');assert.equal(g.climate.timeMode,'night');}
   const beat=(await state(page)).audio.beat;
   await verifyMute(page,true);
   await page.waitForTimeout(600);
   await verifyMute(page,false);
   const audio=(await state(page)).audio;assert.equal(audio.startCount,1);assert.ok(audio.beat>=beat);assert.equal(audio.musicVolume,75);assert.equal(audio.sfxVolume,75);
   const before=(await state(page)).audio.restoreCount;
   await page.evaluate(()=>{window.dispatchEvent(new Event('pagehide'));window.dispatchEvent(new Event('pageshow'));});
   await page.waitForFunction(()=>{const s=window.menuLab.state();return !s.audioInterrupted&&!s.audioRecovering&&s.audio.musicGain>0&&s.session?.game?.sfxGain>0;},{},{timeout:20000});
   assert.ok((await state(page)).audio.restoreCount>before);assert.equal((await state(page)).audio.startCount,1);
   await page.evaluate(()=>{window.__blockAudio65=true;window.dispatchEvent(new Event('pagehide'));window.dispatchEvent(new Event('pageshow'));});
   await page.waitForFunction(()=>{const s=window.menuLab.state();return s.audioInterrupted&&!s.audioRecovering&&s.audio.musicGain===0&&s.audio.sfxGain===0&&s.session?.game?.sfxGain===0;},{},{timeout:20000});
   assert.equal(await page.locator('#audioUnlock').getAttribute('aria-pressed'),'false');
   await page.evaluate(()=>{window.__blockAudio65=false;});
   await page.locator('#audioUnlock').tap();
   await page.waitForFunction(()=>{const s=window.menuLab.state();return !s.audioInterrupted&&!s.audioRecovering&&s.audio.musicGain>0&&s.session?.game?.sfxGain>0;},{},{timeout:20000});
   assert.equal((await state(page)).audio.startCount,1);
   await verifyMute(page,true);
   const mutedCount=(await state(page)).audio.restoreCount;
   await page.evaluate(()=>{window.dispatchEvent(new Event('pagehide'));window.dispatchEvent(new Event('pageshow'));});
   assert.equal((await state(page)).masterMuted,true);assert.equal((await state(page)).audio.restoreCount,mutedCount);
   await verifyMute(page,false);
   console.log('Interruption auto recovery, blocked recovery, one-tap restore and intentional mute passed',i);
   assert.equal(await page.locator('#gameRetry').isVisible(),false);
   await page.locator('#gameExit').tap();await waitMenu(page);
   console.log('Chromium environment',i,'dynamic, climate, mute/unmute and retry passed');
  }
  await tapStart(page);await waitMenu(page);defaults((await state(page)).preferences);assert.equal((await state(page)).preferences.playerName,'65 Tester');assert.deepEqual(errors,[]);
  await page.close();
 }finally{await browser.close();}
}
