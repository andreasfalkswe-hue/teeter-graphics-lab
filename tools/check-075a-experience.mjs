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
 assert.equal(await p.locator('#soundStart').isVisible(),false);await p.locator('[data-orientation001=landscape]').click();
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
 await p.locator('#enter').click();
 await wait(()=>window.menuLab.state().launchPhase==='playing');
 assert.match(await p.evaluate(()=>window.menuLab.state().lastError),/QA prior preview failure/,'old preview failure must be present before successful return');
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
  await wait(()=>document.querySelector('#settings').dataset.lens074==='on'&&document.querySelector('.lensFocus073'));
  await p.evaluate(()=>{const d=document.querySelector('#settingsScroll074'),q=document.querySelector('#quality').closest('.setting');d.scrollTop+=q.getBoundingClientRect().top+q.getBoundingClientRect().height/2-d.getBoundingClientRect().top-d.clientHeight/2;});
  await wait(()=>document.querySelector('.lensFocus073')?.contains(document.querySelector('#quality')));
  await p.waitForTimeout(200);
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
 assert.ok(await p.evaluate(()=>{const a=window.experience075.report().loads.at(-1);return a.gpu?.method==='webgl2-fence'&&['measuring','completed','not-confirmed'].includes(a.gpu.status)&&(!a.gpu.completed||Number.isFinite(a.gpuReadyMs));}),'bonus GPU diagnostics distinguish measurement from confirmed completion');
 await p.setViewportSize({width:874,height:402});
 await origins.waitForFunction(()=>window.orientationScene001.state().landscape);
 await p.screenshot({path:'074-origins-landscape-'+process.argv[2]+'.png'});
 assert.equal(await p.locator('#qualityLiveRange071').count(),0,'no live graphics slider during gameplay');
 assert.equal(await p.locator('#qualityLiveToggle071').count(),0,'no live graphics toggle during gameplay');
 assert.ok(await p.locator('#gameActionPanel075').isHidden(),'actions closed at launch');
 await p.locator('#gameActions075').click();
 assert.equal(await p.locator('#gameActions075').getAttribute('aria-expanded'),'true');
 assert.ok(await p.locator('#gameExit').isVisible());
 assert.equal(await p.evaluate(()=>window.menuLab.state().launchPhase),'playing','action panel must not interrupt session');
 await p.locator('#gameActions075').click();assert.ok(await p.locator('#gameActionPanel075').isHidden());
 const recordsBeforeSettings=await p.evaluate(()=>window.menuLab.state().career066.record);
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
 await p.locator('#how68').click();assert(await p.locator('#academy073').isVisible());
 assert.equal(await p.locator('#stage iframe').getAttribute('data-frozen074b'),'true','menu preview suspended during inherited Academy');
 await p.frameLocator('#academyFrame073').locator('#watch').waitFor({state:'visible',timeout:120000});
 const academy=p.frames().find(f=>f.url().includes('tutorial-lab/074.html'));assert(academy);
 await academy.waitForFunction(()=>!document.querySelector('#watch').disabled,null,{timeout:120000});assert.ok(await academy.locator('.top .brandT074').count()>0,'Academy logo uses tilted T');
 await p.locator('#academyExit073').click();assert(!await p.locator('#academy073').isVisible());
 assert.equal(await p.locator('#academyFrame073').getAttribute('src'),'about:blank');
 assert.equal(await p.locator('#stage iframe').getAttribute('data-frozen074b'),'false','menu preview resumes after Academy');
 await p.locator('#settingsOpen').click();assert.ok(await p.locator('#profile70').isHidden(),'technical settings exclude player records');assert.ok(await p.locator('#quality').isVisible());await p.locator('#closeSettings').click();await wait(()=>!window.menuLab.state().settingsOpen);
 await p.locator('#menuProfile075').click();assert.equal(await p.locator('#settingsTitle').innerText(),'PLAYER / RECORDS');assert.ok(await p.locator('#playerName').isVisible());assert.ok(await p.locator('#quality').isHidden(),'player view excludes technical settings');
 await p.locator('#global073 summary').click();assert.match(await p.locator('#global073').innerText(),/GLOBAL XP/);assert.match(await p.locator('#global073').innerText(),/Not connected/);
 await p.screenshot({path:'074-profile-'+process.argv[2]+'.png'});
 assert.deepEqual(errs,[]);console.log('074 integrated menu/artist/origins/orientation/academy/leaderboard smoke passed');
}finally{await browser.close();}
