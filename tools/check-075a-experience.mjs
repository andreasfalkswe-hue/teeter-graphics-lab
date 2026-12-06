import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium,webkit} from 'playwright';
const engine=process.argv[2]==='webkit'?webkit:chromium;
const browser=await engine.launch({headless:true,args:engine===chromium?['--use-angle=swiftshader','--enable-unsafe-swiftshader']:[]});
const p=await browser.newPage({viewport:{width:402,height:874},deviceScaleFactor:1,hasTouch:true,reducedMotion:'reduce'});
const errs=[];p.on('pageerror',e=>{errs.push(String(e));console.log('PAGE ERROR',String(e))});
await p.context().route('https://cdn.jsdelivr.net/npm/three@0.180.0/**',async r=>{const rel=new URL(r.request().url()).pathname.split('/three@0.180.0/')[1];if(!rel||rel.includes('..')||!fs.existsSync('node_modules/three/'+rel))return r.abort();await r.fulfill({status:200,body:fs.readFileSync('node_modules/three/'+rel),contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}});});
const wait=(fn,arg)=>p.waitForFunction(fn,arg,{timeout:120000});
try{
 await p.goto('http://127.0.0.1:8765/arena-075a-experience.html');
 assert.match(await p.locator('#build67').innerText(),/075A.*THREE/);
 assert.equal(await p.locator('#soundStart').isVisible(),false);
 await p.locator('#betaAccess075').waitFor({state:'visible'});
 assert.ok(await p.locator('#creatorAccess075').isDisabled(),'public candidate must not enable Creator access');
 assert.ok(await p.locator('#orientationChoice001').isHidden(),'test mode selected before orientation');
 assert.equal(await p.locator('#stage iframe').count(),0,'no scene loaded before access choice');
 await p.evaluate(()=>document.querySelector('button[data-orientation001=landscape]').click());
 assert.equal(await p.locator('#stage iframe').count(),0,'hidden orientation cannot bypass access gate');
 await p.locator('#betaAccess075').click();
 assert.equal(await p.locator('#betaAccess075').getAttribute('aria-pressed'),'true');
 await p.locator('button[data-orientation001=landscape]').click();
 await wait(()=>window.menuLab?.state().intro==='done'&&window.menuLab?.state().ready&&!window.menuLab?.state().busy);
 assert.ok(await p.evaluate(()=>{const a=window.experience075.report().loads[0];return a.readyMs>=a.atmosphereMs&&a.frameIntervals.length===2&&a.frameIntervals.every(Number.isFinite)}),'scene frame readiness telemetry');
 assert.ok(await p.evaluate(()=>{const a=window.experience075.report().loads[0];return a.gpu?.method==='webgl2-fence'&&a.gpu.completed===true&&a.gpu.polls>=1&&Number.isFinite(a.gpu.elapsedMs)&&a.gpuReadyMs>=a.atmosphereMs&&a.readyMs>=a.gpuReadyMs;}),'preview GPU completion is verified before readiness');
 assert.equal(await p.locator('#stage iframe').getAttribute('data-frozen074b'),'false','preview resumes after draining GPU queue');
 // Inject an actual failed preview transition; the current scene must remain playable.
 const failedPreview=await p.evaluate(async()=>{
  const f=document.querySelector('#stage iframe'),original=f.animate;
  f.animate=()=>{throw Error('QA prior preview failure');};
  try{return await window.menuLab.select(1,1);}finally{f.animate=original;}
 });
 assert.equal(failedPreview,false);
 assert.match(await p.evaluate(()=>window.menuLab.state().lastError),/QA prior preview failure/);
 assert.equal(await p.evaluate(()=>window.menuLab.state().index),0);
 // Reject the transition after both animations have been created, not just before animation setup.
 const interruptedPreview=await p.evaluate(async()=>{
  const f=document.querySelector('#stage iframe'),original=f.animate;
  f.animate=function(...args){const animation=original.apply(this,args);queueMicrotask(()=>animation.cancel());return animation;};
  try{const result=await window.menuLab.select(1,1);return {result,frames:document.querySelectorAll('#stage iframe').length,connected:f.isConnected,animations:f.getAnimations().length,opacity:getComputedStyle(f).opacity,frozen:f.dataset.frozen074b,index:window.menuLab.state().index};}finally{f.animate=original;}
 });
 assert.deepEqual(interruptedPreview,{result:false,frames:1,connected:true,animations:0,opacity:'1',frozen:'false',index:0},'cancelled preview must restore original scene and release transition animations');
 // Restore the distinct earlier-error fixture for the existing settings-return regression.
 await p.evaluate(async()=>{const f=document.querySelector('#stage iframe'),original=f.animate;f.animate=()=>{throw Error('QA prior preview failure');};try{await window.menuLab.select(1,1);}finally{f.animate=original;}});
 await p.locator('#enter').click();
 await wait(()=>window.menuLab.state().launchPhase==='playing');
 assert.match(await p.evaluate(()=>window.menuLab.state().lastError),/QA prior preview failure/,'old preview failure must be present before successful return');
 // Career HUD: saved and pending XP remain readable after rotating to a compact landscape viewport.
 await p.setViewportSize({width:667,height:320});
 await wait(()=>matchMedia('(orientation: landscape)').matches&&document.documentElement.dataset.orientation001==='landscape'&&document.querySelector('#xpLabel66').textContent.includes('XP')&&document.querySelector('#xpDetail66').textContent.includes('XP PENDING'));
 await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
 const careerHUD=await p.evaluate(()=>{const rect=id=>document.getElementById(id).getBoundingClientRect(),xp=rect('xpHUD66'),score=rect('liveScore66'),clock=rect('perfClock'),panel=rect('performanceHUD'),info=document.querySelector('#gameHUD .gameInfo').getBoundingClientRect();return {visible:xp.width>0&&xp.height>0,contained:panel.left>=0&&panel.top>=0&&panel.right<=innerWidth&&panel.bottom<=innerHeight,below:xp.top>=Math.max(score.bottom,clock.bottom)-1,infoClear:!info.height||info.top>=panel.bottom-1,font:Number.parseFloat(getComputedStyle(document.getElementById('xpLabel66')).fontSize),track:document.querySelector('#xpHUD66 .xpTrack').getBoundingClientRect().height};});
 assert.ok(careerHUD.visible&&careerHUD.contained&&careerHUD.below&&careerHUD.infoClear&&careerHUD.font>=10&&careerHUD.track>=5,'career XP HUD geometry '+JSON.stringify(careerHUD));
 await p.screenshot({path:'074-career-hud-landscape-'+process.argv[2]+'.png'});
 await p.setViewportSize({width:402,height:874});
 await p.locator('#gameActions075').click();
 await p.locator('#gameSettings075').click();
 await wait(()=>window.menuLab.state().launchPhase==='menu'&&!window.menuLab.state().busy&&window.menuLab.state().settingsOpen);
 assert.equal(await p.evaluate(()=>window.menuLab.state().lastError),null,'successful current exit clears stale failure');
 assert.equal(await p.evaluate(()=>window.menuLab.state().lastSession.reason),'settings');
 await p.locator('#closeSettings').click();
 await wait(()=>!window.menuLab.state().settingsOpen);
 const pairNames=await p.locator('#menuArtists075 span').allTextContents();
 assert.deepEqual(pairNames,['Original Man','Original Woman']);
 await p.locator('#menuArtists075').click();
 await p.locator('#artistHost .choiceTrigger073').first().waitFor();
 await p.locator('#artistSwap072').click();
 await p.locator('#done').click();await wait(()=>!window.menuLab.state().settingsOpen);
 assert.deepEqual(await p.locator('#menuArtists075 span').allTextContents(),[...pairNames].reverse(),'direct menu artist selection confirms swap');
 await p.locator('#menuArtists075').click();await p.locator('#artistSwap072').click();
 await p.locator('#done').click();await wait(()=>!window.menuLab.state().settingsOpen);
 assert.deepEqual(await p.locator('#menuArtists075 span').allTextContents(),pairNames);
 await p.locator('#settingsOpen').click();assert.equal(await p.evaluate(()=>window.experience075.report().settingsSuspended),true);
 // Slider input must not rebuild unrelated career/profile DOM, and unchanged cancel must not reapply scene.
 await p.evaluate(()=>{window.__074bCounts={career:0,scene:0};const target=document.querySelector('#careerMenu');if(!target)throw Error('Missing career menu');const observer=new MutationObserver(records=>{window.__074bCounts.career+=records.length});observer.observe(target,{subtree:true,attributes:true,childList:true,characterData:true});window.__074bCareerObserver=observer;const api=document.querySelector('#stage iframe').contentWindow.menuScene,apply=api.apply;api.apply=(...args)=>{window.__074bCounts.scene++;return apply.apply(api,args)};const q=document.querySelector('#quality');q.value='50';q.dispatchEvent(new Event('input',{bubbles:true}));q.value='25';q.dispatchEvent(new Event('input',{bubbles:true}));});
 assert.equal(await p.evaluate(()=>(window.__074bCounts.career+window.__074bCareerObserver.takeRecords().length)),0,'quality input must not refresh career');
 await p.locator('#closeSettings').click();await wait(()=>!window.menuLab.state().settingsOpen);assert.equal(await p.evaluate(()=>window.experience075.report().settingsSuspended),false);assert.equal(await p.evaluate(()=>window.__074bCounts.scene),0,'unchanged cancel must not reapply scene');await p.locator('#settingsOpen').click();
 // Verify lens in both orientations before testing OFF and the existing pickers.
 for(const viewport of [{width:402,height:874},{width:874,height:402}]){
  await p.setViewportSize(viewport);
  await wait(v=>innerWidth===v.width&&innerHeight===v.height&&document.documentElement.dataset.orientation001===(v.width>v.height?'landscape':'portrait')&&document.querySelector('#settings').dataset.lens074==='on'&&document.querySelector('.lensFocus073'),viewport);
  // Allow the resize observer and lens spacer layout to settle before centering.
  await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  let centered=false;
  for(let attempt=0;attempt<5&&!centered;attempt++){
   await p.evaluate(()=>{const d=document.querySelector('#settingsScroll074'),q=document.querySelector('#quality').closest('.setting');d.scrollTop+=q.getBoundingClientRect().top+q.getBoundingClientRect().height/2-d.getBoundingClientRect().top-d.clientHeight/2;});
   await p.waitForTimeout(200);
   centered=await p.evaluate(()=>!!document.querySelector('.lensFocus073')?.contains(document.querySelector('#quality')));
  }
  const lensCenterDiagnostic=await p.evaluate(()=>{const d=document.querySelector('#settingsScroll074'),q=document.querySelector('#quality').closest('.setting'),f=document.querySelector('.lensFocus073');return {viewport:[innerWidth,innerHeight],scroll:[d.scrollTop,d.scrollHeight,d.clientHeight],quality:q.getBoundingClientRect().toJSON(),focus:f?.getBoundingClientRect().toJSON(),focusText:f?.textContent.slice(0,120),pad:document.querySelector('#lensPadTop074').offsetHeight};});
  assert.ok(centered,'quality lens must focus after scrolling: '+JSON.stringify(lensCenterDiagnostic));
  await p.waitForTimeout(200);
  const nearest=await p.evaluate(()=>{const sc=document.querySelector('#settingsScroll074'),top=sc.getBoundingClientRect().top+sc.clientTop,bottom=top+sc.clientHeight,center=(top+bottom)/2;const rows=[...document.querySelectorAll('#settings .lensRow073')].filter(e=>e.getClientRects().length&&!e.closest('[inert],[hidden]')).map(e=>{const r=e.getBoundingClientRect();return {e,r,d:Math.abs((r.top+r.bottom)/2-center)}}).filter(({r})=>r.height&&r.bottom>=top&&r.top<=bottom).sort((a,b)=>a.d-b.d);return rows[0]?.e===document.querySelector('.lensFocus073');});
  assert.equal(nearest,true,'focused lens row must match actual viewport center after rotation and scroll');
  const lens=await p.evaluate(()=>{const d=document.querySelector('#settingsScroll074').getBoundingClientRect(),r=document.querySelector('.lensFocus073').getBoundingClientRect(),rows=[...document.querySelectorAll('#settings .lensRow073')].filter(e=>e.getClientRects().length&&!e.closest('[inert],[hidden]')),a=document.querySelector('.lensFocus073');return {contained:r.left>=d.left-1&&r.right<=d.right+1,overlap:rows.filter(e=>e!==a).some(e=>{const b=e.getBoundingClientRect();return Math.min(r.bottom,b.bottom)-Math.max(r.top,b.top)>2&&Math.min(r.right,b.right)-Math.max(r.left,b.left)>2;}),count:document.querySelectorAll('.lensFocus073').length}});
  assert.equal(lens.count,1);assert.ok(lens.contained,'lens stays within panel');assert.ok(!lens.overlap,'lens does not overlap other settings');
  await p.evaluate(()=>{const q=document.querySelector('#quality'),sc=document.querySelector('#settingsScroll074'),r=q.getBoundingClientRect(),s=sc.getBoundingClientRect();sc.scrollTop+=r.top+r.height/2-s.top-s.height/2;});
  await wait(()=>{const r=document.querySelector('#quality').getBoundingClientRect(),s=document.querySelector('#settingsScroll074').getBoundingClientRect(),y=r.top+r.height/2;return y>=Math.max(s.top,80)&&y<=Math.min(s.bottom,innerHeight-30)&&document.querySelector('.lensFocus073')?.contains(document.querySelector('#quality'));});
  const touch=await p.evaluate(()=>{
   const q=document.querySelector('#quality'),r=q.getBoundingClientRect(),b=document.querySelector('#lensTouch075'),x=r.left+r.width/2,y=r.top+r.height/2,id=807;
   q.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerType:'touch',pointerId:id,clientX:x,clientY:y}));
   q.value='37';q.dispatchEvent(new Event('input',{bubbles:true}));
   const s=b.getBoundingClientRect(),result={visible:!b.hidden,text:b.textContent,above:s.bottom<=y-20,contained:s.left>=0&&s.right<=innerWidth&&s.top>=0&&s.bottom<=innerHeight,pointerEvents:getComputedStyle(b).pointerEvents};
   const geometry={finger:{x,y},bubble:s.toJSON(),slider:r.toJSON(),panel:document.querySelector('#settings').getBoundingClientRect().toJSON(),viewport:{width:innerWidth,height:innerHeight},css:{left:b.style.left,top:b.style.top}};
   window.dispatchEvent(new PointerEvent('pointermove',{pointerType:'touch',pointerId:id,clientX:Math.min(innerWidth-4,x+32),clientY:y}));
   const moved=b.getBoundingClientRect();result.moveAbove=moved.bottom<=y-20;result.moveContained=moved.left>=0&&moved.right<=innerWidth&&moved.top>=0&&moved.bottom<=innerHeight;
   window.dispatchEvent(new PointerEvent('pointercancel',{pointerType:'touch',pointerId:id}));
   result.released=b.hidden;
   q.value='25';q.dispatchEvent(new Event('input',{bubbles:true}));return {result,geometry};
  });
  assert.deepEqual(touch.result,{visible:true,text:'37%',above:true,contained:true,pointerEvents:'none',moveAbove:true,moveContained:true,released:true},'touch readout above slider without interception: '+JSON.stringify(touch.geometry));
  assert.equal(await p.locator('#lensTouch075').isVisible(),false,'touch overlay closes on cancellation');
  await p.screenshot({path:'074-lens-'+viewport.width+'-'+process.argv[2]+'.png'});
 }
 await p.setViewportSize({width:402,height:874});
 await p.locator('#lensToggle073').click();
 assert.equal(await p.locator('#lensToggle073').getAttribute('aria-pressed'),'false');
 await p.locator('#advancedToggle').click();
 await p.locator('#artistOpen').click();
 await p.locator('#artistHost .choiceTrigger073').first().waitFor();
 assert.equal(await p.locator('#artistChoice072-0 option').count(),8);
 const artistFrame=await p.locator('#stage iframe').elementHandle();
 assert.ok(artistFrame,'reuse existing live scene');
 // The artist pane must immediately remove inherited backdrop transitions, including normal-motion devices.
 assert.equal(await p.locator('#settings').evaluate(d=>getComputedStyle(d,'::backdrop').transitionDuration),'0s');
 for(const viewport of [{width:402,height:874},{width:874,height:402}]){
  await p.setViewportSize(viewport);
  await wait(()=>{const d=document.querySelector('#settings').getBoundingClientRect(),s=document.querySelector('#stage').getBoundingClientRect();return s.width>100&&s.height>100&&(s.bottom<=d.top+1||s.right<=d.left+1)});
  const preview=await p.evaluate(()=>{const d=document.querySelector('#settings'),f=document.querySelector('#stage iframe'),s=f.getBoundingClientRect();return {backdrop:getComputedStyle(d,'::backdrop').backgroundColor,visible:getComputedStyle(f).visibility,opacity:Number(getComputedStyle(f).opacity),width:s.width,height:s.height,frozen:f.dataset.frozen074b,frames:document.querySelectorAll('#stage iframe').length,suspended:window.experience075.report().settingsSuspended}});
  assert.equal(preview.backdrop,'rgba(0, 0, 0, 0)','preview must not be obscured by modal backdrop');
  assert.equal(preview.visible,'visible');assert.ok(preview.opacity>.9);assert.equal(preview.frozen,'false');assert.equal(preview.suspended,false);assert.equal(preview.frames,1);
  assert.ok(await artistFrame.evaluate(f=>f===document.querySelector('#stage iframe')),'same live scene in both orientations');
  if(viewport.width>viewport.height){
   const safeInsets=await p.addStyleTag({content:':root{--artist-safe-top075:32px;--artist-safe-right075:38px;--artist-safe-bottom075:24px}'});
   let safe;
   try{
    await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    safe=await p.locator('#settings').evaluate(d=>{const c=getComputedStyle(d),h=d.querySelector('.dialog-head').getBoundingClientRect(),r=d.getBoundingClientRect();return {top:parseFloat(c.paddingTop),right:parseFloat(c.paddingRight),bottom:parseFloat(c.paddingBottom),headerClearance:h.top-r.top,vars:['top','right','bottom'].map(k=>c.getPropertyValue('--artist-safe-'+k+'075').trim()),landscape:matchMedia('(orientation:landscape)').matches};});
   }finally{await safeInsets.evaluate(el=>el.remove());}
   assert.ok(safe.top>=32&&safe.right>=38&&safe.bottom>=24&&safe.headerClearance>=32,'landscape header and controls honor nonzero safe insets: '+JSON.stringify(safe));
  }
  await p.screenshot({path:'073-artist-preview-'+viewport.width+'-'+process.argv[2]+'.png'});
 }
 await p.setViewportSize({width:402,height:874});
 const pairBefore=await p.locator('#artistHost select').evaluateAll(nodes=>nodes.map(n=>n.value));
 await p.locator('#artistSwap072').click();
 assert.deepEqual(await p.locator('#artistHost select').evaluateAll(nodes=>nodes.map(n=>n.value)),[...pairBefore].reverse());
 await p.locator('#artistSwap072').click();
 assert.deepEqual(await p.locator('#artistHost select').evaluateAll(nodes=>nodes.map(n=>n.value)),pairBefore);

 await p.locator('#artistHost .choiceTrigger073').first().click();
 await p.locator('#choiceItems073 button').filter({hasText:'Yeon'}).click();
 assert.equal(await p.locator('#artistChoice072-0').inputValue(),'korea-yeon');
 await wait(()=>document.activeElement===document.querySelector('#artistChoice072-0').nextElementSibling);
 await p.locator('#artistBack').click();
 assert.equal(await p.evaluate(()=>window.experience075.report().settingsSuspended),true);
 assert.equal(await p.locator('#stage iframe').getAttribute('data-frozen074b'),'true');
 await wait(()=>{const bg=getComputedStyle(document.querySelector('#settings'),'::backdrop').backgroundColor;const alpha=bg.match(/rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)/);return alpha&&Number(alpha[1])>=.9;});
 await p.locator('#locationOpen072').click();
 assert.equal(await p.locator('#locationList072 [data-location]').count(),4);
 assert.equal(await p.locator('#locationList072 select[id^="locationTime075-"]').count(),0,'no unsupported bonus lighting controls');
 assert.equal(await p.locator('#locationList072 select[id^="locationWeather075-"]').count(),4,'all bonus atmospheres remain selectable');
 assert.deepEqual(await p.locator('.theme073').allTextContents(),['AROUND THE WORLD','BEYOND REALITY']);
 const loadsBeforeLibraryPlay=await p.evaluate(()=>window.experience075.report().loads.length);
 await p.locator('#locationArtist075-1 + .choiceTrigger073').click();
 await p.locator('#choiceItems073 button').filter({hasText:'Hana'}).click();
 assert.equal(await p.locator('#locationArtist075-1').inputValue(),'korea-hana');
 await p.locator('#locationSwap075').click();
 assert.equal(await p.locator('#locationArtist075-0').inputValue(),'korea-hana');
 await p.locator('#locationWeather075-neolttwigi + .choiceTrigger073').click();
 await p.locator('#choiceItems073 button').filter({hasText:/^Cloudy$/}).click();
 assert.equal(await p.locator('#locationWeather075-neolttwigi').inputValue(),'cloudy');
 assert.equal(await p.evaluate(()=>window.experience075.report().loads.length),loadsBeforeLibraryPlay,'choosing library atmosphere and artists must not load other environments');
 await p.locator('#locationList072 [data-location=neolttwigi]').click();
 await wait(()=>window.menuLab.state().launchPhase==='playing');
 const origins=p.frames().find(f=>f.url().includes('neolttwigi-play-073-discovery.html'));assert(origins);
 await origins.waitForFunction(()=>window.integratedGame.hudState().playing&&!window.integratedGame.hudState().intro,null,{timeout:90000});
 const launch=await p.evaluate(()=>window.menuLab.state());
 assert.equal(launch.session.mode,'free');assert.equal(launch.lastLaunch.artists[0].artistId,'korea-hana');
 assert.equal(launch.preferences.mode,'career','bonus launch preserves core mode preference');
 assert.equal(await origins.evaluate(()=>window.integratedGame.state().climate.timeMode),'day');
 assert.equal(await origins.evaluate(()=>window.integratedGame.state().climate.weatherMode),'cloudy');
 assert.equal(await p.evaluate(()=>window.experience075.report().loads.length),loadsBeforeLibraryPlay+1,'only selected location loaded');
 assert.ok(await p.evaluate(()=>{const a=window.experience075.report().loads.at(-1);return a.gpu?.method==='webgl2-fence'&&['completed','not-confirmed'].includes(a.gpu.status)&&(!a.gpu.completed||Number.isFinite(a.gpuReadyMs))&&(!a.gpu.reason||a.gpu.reason==='gameplay-start');}),'bonus launch must finish or cancel preview GPU measurement before gameplay; cancellation is not completion');
 await p.setViewportSize({width:874,height:402});
 await origins.waitForFunction(()=>window.orientationScene001.state().landscape);
 await p.screenshot({path:'074-origins-landscape-'+process.argv[2]+'.png'});
 assert.equal(await p.locator('#qualityLiveRange071').count(),0,'no live graphics slider during gameplay');
 assert.equal(await p.locator('#qualityLiveToggle071').count(),0,'no live graphics toggle during gameplay');
 assert.ok(await p.locator('#gameActionPanel075').isHidden(),'actions closed at launch');
 await p.locator('#gameActions075').click();
 assert.equal(await p.locator('#gameActions075').getAttribute('aria-expanded'),'true');
 assert.ok(await p.locator('#gameExit').isVisible());
 // Short landscape viewport: actions stay inside the screen and replay does not overlap the gear.
 await p.setViewportSize({width:667,height:320});
 await origins.waitForFunction(()=>window.orientationScene001.state().landscape);
 const compactActions=await p.evaluate(()=>{const panel=document.querySelector('#gameActionPanel075'),b=panel.getBoundingClientRect(),a=document.querySelector('#gameActions075').getBoundingClientRect(),r=document.querySelector('#freeReplay68').getBoundingClientRect();return {contained:b.top>=0&&b.bottom<=innerHeight+1&&b.right<=innerWidth+1&&b.left>=0,disjoint:r.right<=a.left+1,scroll:getComputedStyle(panel).overflowY,targets:[...panel.querySelectorAll('button')].map(e=>e.getBoundingClientRect().height)};});
 assert.ok(compactActions.contained&&compactActions.disjoint&&compactActions.scroll==='auto'&&compactActions.targets.every(n=>n>=44),'compact landscape action geometry: '+JSON.stringify(compactActions));
 await p.locator('#gameSettings075').scrollIntoViewIfNeeded();
 assert.ok(await p.locator('#gameSettings075').isVisible());
 await p.setViewportSize({width:874,height:402});
 assert.equal(await p.evaluate(()=>window.menuLab.state().launchPhase),'playing','action panel must not interrupt session');
 await p.locator('#gameActions075').click();assert.ok(await p.locator('#gameActionPanel075').isHidden());
 const recordsBeforeSettings=await p.evaluate(()=>window.menuLab.state().career066.record);
 const beforeRetry=await p.evaluate(()=>window.menuLab.state());
 const loadedBeforeRetry=await p.evaluate(()=>window.experience075.report().loads.length);
 await p.locator('#gameActions075').click();
 assert.ok(await p.locator('#gameRetry').isVisible(),'Retry available in Free Mode as well as Career');
 await p.locator('#gameRetry').click();
 await wait(expectedLaunchCount=>{const state=window.menuLab.state();return state.launchPhase==='playing'&&state.launchCount===expectedLaunchCount;},beforeRetry.launchCount+1);
 await origins.waitForFunction(()=>window.integratedGame.hudState().playing&&!window.integratedGame.hudState().intro,null,{timeout:90000});
 await wait(()=>window.experience075.report().launches.at(-1)?.status==='observed');
 const afterRetry=await p.evaluate(()=>window.menuLab.state());
 const startupRetry=await p.evaluate(()=>window.experience075.report().launches.at(-1));
 assert.equal(startupRetry.launchCount,afterRetry.launchCount);assert.equal(startupRetry.mode,'free');assert.ok(startupRetry.startAcceptedMs>=0&&startupRetry.postCountdownObservedMs>=startupRetry.startAcceptedMs&&startupRetry.sampleCompletedMs>=startupRetry.postCountdownObservedMs,'ordered startup observations');
 assert.equal(startupRetry.postCountdownFrameIntervals.length,2);assert.ok(startupRetry.postCountdownFrameIntervals.every(x=>Number.isFinite(x)&&x>0),'actual post-countdown frame intervals');
 assert.equal(afterRetry.session.mode,'free');
 assert.equal(afterRetry.bonusLocation,beforeRetry.bonusLocation);
 assert.deepEqual(afterRetry.lastLaunch.artists,beforeRetry.lastLaunch.artists);
 assert.equal(afterRetry.preferences.mode,'career');
 assert.deepEqual(afterRetry.career066.record,recordsBeforeSettings,'free retry cannot award career XP or change PB');
 assert.equal(await p.evaluate(()=>window.experience075.report().loads.length),loadedBeforeRetry,'retry reuses the already loaded selected scene');
 assert.ok(await p.locator('#gameActionPanel075').isHidden(),'action menu closes after retry');
 assert.equal(await origins.evaluate(()=>window.integratedGame.state().climate.weatherMode),'cloudy');
 await p.locator('#gameActions075').click();
 assert.match(await p.locator('#gameSettings075').innerText(),/END SESSION & SETTINGS/);
 assert.equal(await p.locator('#gameSettings075 svg').count(),1);
 await p.locator('#gameSettings075').click();await wait(()=>window.menuLab.state().launchPhase==='menu'&&!window.menuLab.state().busy&&window.menuLab.state().settingsOpen);
 assert.ok(await p.locator('#gameActionPanel075').isHidden(),'actions close on exit');
 assert.equal(await p.evaluate(()=>window.menuLab.state().lastSession.reason),'settings');
 assert.equal(await p.evaluate(()=>window.menuLab.state().session),null,'settings are opened only after ending session');
 assert.deepEqual(await p.evaluate(()=>window.menuLab.state().career066.record),recordsBeforeSettings,'leaving bonus practice for settings must not change career records');
 assert.ok(await p.locator('#quality').isVisible());
 await p.locator('#closeSettings').click();await wait(()=>!window.menuLab.state().settingsOpen);
 await p.waitForTimeout(250);const how=await p.locator('#how68').boundingBox();assert.ok(how&&how.y>=0&&how.y+how.height<=402,'Landscape Academy fully visible');
 await p.setViewportSize({width:402,height:874});
 const beforeAcademyAudio=await p.evaluate(()=>{const s=window.menuLab.state();return {music:s.preferences.music,sfx:s.preferences.sfx,masterMuted:s.masterMuted};});
 await p.locator('#how68').click();assert(await p.locator('#academy073').isVisible());
 const academyParentAudio=await p.evaluate(()=>window.teeterMenuAudio.state());
 assert.equal(academyParentAudio.musicTarget,0,'Academy must not play the parent menu theme');
 assert.equal(academyParentAudio.sfxTarget,0,'Academy owns its own practice sound, not the parent menu buses');
 assert.equal(academyParentAudio.musicGain,0,'parent music bus must actually be silent');
 assert.equal(academyParentAudio.sfxGain,0,'parent SFX bus must actually be silent');
 assert.equal(await p.locator('#stage iframe').getAttribute('data-frozen074b'),'true','menu preview suspended during hybrid Academy');
 await p.frameLocator('#academyFrame073').locator('#watch').waitFor({state:'visible',timeout:120000});
 const academy=p.frames().find(f=>f.url().includes('tutorial-lab/075a-009c.html'));assert(academy);
 await academy.waitForFunction(()=>!document.querySelector('#watch').disabled,null,{timeout:120000});assert.ok(await academy.locator('.top .brandT074').count()>0,'Academy logo uses tilted T');
 await p.locator('#academyExit073').click();assert(!await p.locator('#academy073').isVisible());
 assert.equal(await p.locator('#academyFrame073').getAttribute('src'),'about:blank');
 const afterAcademyAudio=await p.evaluate(()=>{const s=window.menuLab.state();return {music:s.preferences.music,sfx:s.preferences.sfx,masterMuted:s.masterMuted,interrupted:s.audioInterrupted,audio:s.audio};});
 assert.deepEqual({music:afterAcademyAudio.music,sfx:afterAcademyAudio.sfx,masterMuted:afterAcademyAudio.masterMuted},beforeAcademyAudio,'Academy must not change saved sound preferences or master mute');
 assert.equal(afterAcademyAudio.audio.enabled.music,!afterAcademyAudio.masterMuted&&!afterAcademyAudio.interrupted&&afterAcademyAudio.music,'restore parent music according to current master state');
 assert.equal(afterAcademyAudio.audio.enabled.sfx,!afterAcademyAudio.masterMuted&&!afterAcademyAudio.interrupted&&afterAcademyAudio.sfx,'restore parent SFX according to current master state');
 assert.equal(await p.locator('#stage iframe').getAttribute('data-frozen074b'),'false','menu preview resumes after Academy');
 await p.locator('#settingsOpen').click();assert.ok(await p.locator('#profile70').isHidden(),'technical settings exclude player records');assert.ok(await p.locator('#quality').isVisible());await p.locator('#closeSettings').click();await wait(()=>!window.menuLab.state().settingsOpen);
 await p.locator('#menuProfile075').click();assert.equal(await p.locator('#settingsTitle').innerText(),'PLAYER / RECORDS');assert.ok(await p.locator('#playerName').isVisible());assert.ok(await p.locator('#quality').isHidden(),'player view excludes technical settings');
 await p.locator('#global073 summary').click();assert.match(await p.locator('#global073').innerText(),/GLOBAL XP/);assert.match(await p.locator('#global073').innerText(),/Not connected/);
 await p.screenshot({path:'074-profile-'+process.argv[2]+'.png'});
 assert.deepEqual(errs,[]);
 // Isolated page with a deterministic first iframe attachment failure.
 await p.close();const recovery=await browser.newPage({viewport:{width:402,height:874},deviceScaleFactor:1,hasTouch:true,reducedMotion:'reduce'});
 try{
  const recoveryErrors=[];recovery.on('pageerror',e=>recoveryErrors.push(String(e)));
  await recovery.context().route('https://cdn.jsdelivr.net/npm/three@0.180.0/**',async r=>{const rel=new URL(r.request().url()).pathname.split('/three@0.180.0/')[1];if(!rel||rel.includes('..')||!fs.existsSync('node_modules/three/'+rel))return r.abort();await r.fulfill({status:200,body:fs.readFileSync('node_modules/three/'+rel),contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}});});
  await recovery.addInitScript(()=>{if(window!==top)return;const original=Element.prototype.append;let failed=false;Element.prototype.append=function(...nodes){if(!failed&&this.id==='stage'&&nodes.some(n=>n instanceof HTMLIFrameElement)){failed=true;throw Error('QA startup attachment failure');}return original.apply(this,nodes);};});
  await recovery.goto('http://127.0.0.1:8765/arena-075a-experience.html');
  await recovery.locator('#betaAccess075').click();await recovery.locator('button[data-orientation001=portrait]').click();
  await recovery.locator('#startupRetry075').waitFor({state:'visible',timeout:120000});
  const failed=await recovery.evaluate(()=>({state:window.menuLab.state(),loads:window.experience075.report().loads,frames:document.querySelectorAll('#stage iframe').length}));
  assert.equal(failed.frames,0);assert.equal(failed.state.busy,true);assert.match(failed.state.lastError,/QA startup attachment failure/);assert.match(failed.loads[0].error,/QA startup attachment failure/);
  const oldURL=recovery.url();await recovery.locator('#startupRetry075').click();
  await recovery.waitForFunction(()=>window.menuLab.state().intro==='done'&&window.menuLab.state().ready&&!window.menuLab.state().busy,null,{timeout:120000});
  const recovered=await recovery.evaluate(()=>({state:window.menuLab.state(),loads:window.experience075.report().loads,frames:document.querySelectorAll('#stage iframe').length}));
  assert.equal(recovery.url(),oldURL);assert.equal(recovered.frames,1);assert.equal(recovered.state.lastError,null);assert.equal(recovered.loads.length,2);assert.equal(recovered.loads[1].gpu.completed,true);
  assert.ok(await recovery.locator('#loading075').isHidden());assert.deepEqual(recoveryErrors,[]);
 }finally{await recovery.close();}
 console.log('075 integrated menu/artist/origins/orientation/academy/leaderboard and startup recovery smoke passed');
}finally{await browser.close();}
