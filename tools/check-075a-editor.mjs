import assert from 'node:assert/strict';import fs from 'node:fs';import {execFileSync} from 'node:child_process';import {chromium} from 'playwright';
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,deviceScaleFactor:1,isMobile:true});
const errors=[];page.on('pageerror',e=>{errors.push(String(e));console.log('PAGE ERROR',String(e))});
const timeout=150000,wait=(f,a)=>page.waitForFunction(f,a,{timeout});
fs.mkdirSync('evidence',{recursive:true});
await page.route('https://cdn.jsdelivr.net/npm/three@0.180.0/**',route=>{const relative=new URL(route.request().url()).pathname.split('/three@0.180.0/')[1];if(!relative||relative.includes('..'))return route.abort();const file='node_modules/three/'+relative;if(!fs.existsSync(file))return route.abort();return route.fulfill({body:fs.readFileSync(file),contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}});});
try{
 // Synthetic unlocked QA profile, in this isolated localhost browser only; never modify real player data.
 await page.addInitScript(()=>{if(window!==top||localStorage.getItem('ra001.editor.seed'))return;localStorage.setItem('ra001.editor.seed','1');localStorage.setItem('teeter.careerTest071.profile',JSON.stringify({playerName:'tester'}));localStorage.setItem('teeter.careerTest071.players',JSON.stringify({tester:{xp:3500,completed:8,pb:{arena:2},top:{}}}));});
 await page.goto('http://127.0.0.1:8765/arena-075a-experience.html');await page.locator('#betaAccess075').tap({timeout});await page.locator('button[data-orientation001=portrait]').tap({timeout});
 await wait(()=>window.menuLab?.state().intro==='done'&&window.menuLab.state().ready&&!window.menuLab.state().busy);
 await page.locator('#mode button[data-mode="free"]').tap();await page.locator('#dots button').nth(1).tap();
 try{await wait(()=>window.menuLab.state().index===1&&!window.menuLab.state().busy&&window.menuLab.state().ready);}catch(e){const diagnostic=await page.evaluate(()=>({state:window.menuLab?.state(),readiness:window.experience075?.report()}));fs.writeFileSync('evidence/editor-transition-failure.json',JSON.stringify(diagnostic,null,2));console.error('EDITOR TRANSITION FAILURE',JSON.stringify(diagnostic));throw e;}
 await page.locator('#settingsOpen').tap();await page.locator('#weather button[data-value="storm"]').tap();await page.locator('#gameplayCamera button[data-camera="orbit"]').tap();
 await page.locator('#done').tap();await wait(()=>!window.menuLab.state().settingsOpen&&!window.menuLab.state().busy);
 assert.ok(await page.evaluate(()=>{const a=window.experience075.report().loads.at(-1);return a.index===1&&a.gpu?.method==='webgl2-fence'&&['measuring','completed','not-confirmed'].includes(a.gpu.status);}), 'transition records GPU diagnostic without making menu navigation depend on hidden-context completion');
 assert.equal(await page.evaluate(()=>window.menuLab.state().career066.locked),false,'QA Shibuya gate must be unlocked');await page.locator('#enter').tap();await wait(()=>window.menuLab.state().launchPhase==='playing');
 const live=page.frames().find(f=>f.url().includes('shibuya-play-073-discovery'));assert.ok(live);
 await live.waitForFunction(()=>window.replay68?.recording()?.count>=12&&window.replayAtmosphere001.inspect().wetness>.4,null,{timeout});
 await page.screenshot({path:'evidence/editor-live.png'});
 await page.locator('#freeReplay68').tap();await wait(()=>window.replayStudio68?.state().viewer?.t>0&&window.experience075.report().replayFirstFrame?.confirmed===true);
 const firstFrame=await page.evaluate(()=>window.experience075.report().replayFirstFrame);assert.equal(firstFrame.method,'rendered-revision');assert.ok(Number.isFinite(firstFrame.revision)&&firstFrame.elapsedMs>=0,'actual first-frame revision confirmed before revealing replay');
 const viewer=page.frames().filter(f=>f.url().includes('shibuya-play-073-discovery')).at(-1);assert.ok(viewer&&viewer!==live);
 // End-of-clip Play must restart rather than pause an already-ended replay.
 await viewer.evaluate(()=>{const api=window.replay68;api.pause(true);api.seek(api.state().duration);});
 await wait(()=>document.querySelector('#play68').getAttribute('aria-label')==='Replay from beginning');
 await page.locator('#play68').tap();
 await wait(()=>{const s=window.replayStudio68.state().viewer;return s&&!s.paused&&s.t<s.duration;});
 await wait(()=>document.querySelector('#play68').getAttribute('aria-label')==='Pause replay');
 await page.locator('#play68').tap();
 await wait(()=>window.replayStudio68.state().viewer?.paused);
 assert.equal(await page.locator('#play68').getAttribute('aria-label'),'Play replay');
 // Repeated paused updates should not replace clock or play-button text nodes.
 await page.evaluate(()=>{const nodes=['clock68','play68'].map(id=>document.getElementById(id));window.__replayIdleMutations075=0;window.__replayIdleObserver075=new MutationObserver(records=>window.__replayIdleMutations075+=records.length);for(const n of nodes)window.__replayIdleObserver075.observe(n,{childList:true,characterData:true,subtree:true});});
 await page.waitForTimeout(360);
 assert.equal(await page.evaluate(()=>{const n=window.__replayIdleMutations075+window.__replayIdleObserver075.takeRecords().length;window.__replayIdleObserver075.disconnect();return n;}),0,'paused replay avoids redundant text updates');
 await viewer.evaluate(()=>{window.replay68.pause(true);window.replay68.seek(0);});
 await viewer.waitForFunction(()=>window.replay68.state().renderedRevision===window.replay68.state().seekRevision,null,{timeout});
 const first=await viewer.evaluate(()=>window.replayAtmosphere001.inspect());assert.ok(first.wetness>.015,'recorded storm must be present in replay');
 await page.locator('#editor69').tap();await wait(()=>window.replayEditor69.state().editor);
 await page.locator('#format69').selectOption('portrait');await page.locator('#purpose69').selectOption('full');
 await viewer.evaluate(()=>window.replay68.seek(0));await viewer.waitForFunction(()=>window.replay68.state().renderedRevision===window.replay68.state().seekRevision,null,{timeout});
 const editor=await viewer.evaluate(()=>window.replayAtmosphere001.inspect());
 for(const key of ['fog','exposure','wetness','reflection','ambient','key','rim','cityTime'])assert.ok(Math.abs(editor[key]-first[key])<.001,'editor atmosphere '+key);
 await page.screenshot({path:'evidence/editor-replay.png'});
 await page.locator('#record69').tap();await wait(()=>window.replayEditor69.state().recording==='recording'&&window.replayEditor69.state().frames>=5);
 const ref=await page.evaluate(()=>{const src=document.querySelector('#liveCapture69'),c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.drawImage(src,0,0,64,64);return Array.from(x.getImageData(0,0,64,64).data).filter((_,i)=>i%4!==3);});
 await page.waitForTimeout(1200);await page.locator('#record69').tap();await wait(()=>window.replayEditor69.state().recording==='paused');
 const paused=await page.evaluate(()=>window.replayEditor69.state().frames);
 await page.locator('#record69').tap();await wait(n=>window.replayEditor69.state().recording==='recording'&&window.replayEditor69.state().frames>=n+4,paused);
 await page.waitForTimeout(1200);await page.locator('#finish69').tap();await wait(()=>window.replayEditor69.state().bytes>0);
 const film=await page.evaluate(async()=>{const v=document.querySelector('#preview69'),b=await(await fetch(v.src)).blob();const data=await new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=no;reader.readAsDataURL(b)});return {data,state:window.replayEditor69.state()};});
 const path='evidence/editor-film.'+(film.state.mime.includes('mp4')?'mp4':'webm');fs.writeFileSync(path,Buffer.from(film.data.split(',')[1],'base64'));
 const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',path],{encoding:'utf8'}));
 assert.equal(probe.streams[0].width,720);assert.equal(probe.streams[0].height,1280);
 const raw=execFileSync('ffmpeg',['-v','error','-i',path,'-vf','fps=1,scale=64:64,format=rgb24','-frames:v','3','-f','rawvideo','-'],{maxBuffer:1024*1024});
 const size=64*64*3,mae=[];for(let i=0;i+size<=raw.length;i+=size){const data=raw.subarray(i,i+size);mae.push(data.reduce((n,v,j)=>n+Math.abs(v-ref[j]),0)/size);}
 assert.ok(mae.length>=2&&mae.every(v=>v<14),'decoded film vs composited paused storm '+JSON.stringify(mae));
 fs.writeFileSync('evidence/editor.json',JSON.stringify({first,editor,film:film.state,probe,mae,errors},null,2));
 await page.locator('#closeViewer68').tap();await page.locator('#gameActions075').tap();await page.locator('#gameExit').tap();
 await wait(()=>window.menuLab.state().launchPhase==='menu'&&!window.menuLab.state().busy);
 assert.deepEqual(errors,[]);console.log('PASS Shibuya live replay editor atmosphere, pause/resume, actual independently decoded export and return',mae);
}finally{await browser.close();}
