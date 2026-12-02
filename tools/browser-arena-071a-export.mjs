import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
const mode=process.argv[2]||'wrapper',root='http://127.0.0.1:8765/';
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const errors=[];page.on('pageerror',e=>{errors.push(String(e));console.log('PAGE ERROR',String(e))});
const timeout=120000,wait=(fn,arg)=>page.waitForFunction(fn,arg,{timeout});
const cdp=await page.context().newCDPSession(page);
async function jump(f){
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:290,y:510,id:1}]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:290,y:620,id:1}]});
 await f.waitForFunction(()=>window.arena49.state().phase==='air'||window.arena49.state().count>0,{}, {timeout});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await f.waitForFunction(()=>window.arena49.state().count>=1,{}, {timeout});
}
const waitMenu=()=>wait(()=>window.menuLab?.state().ready&&!window.menuLab.state().busy&&window.menuLab.state().intro==='done');
const waitGame=()=>wait(()=>{const w=document.querySelector('#stage iframe')?.contentWindow;return w?.arena49?.state().playing&&!w.arena49.state().intro&&w.replay68.recording()?.count>=3;});
const slots=()=>page.evaluate(()=>window.replayStudio68.slots('tester','arena'));
async function shorten(n){
 await page.evaluate(n=>{const g=document.querySelector('#stage iframe').contentWindow.integratedGame,orig=g.hudState.bind(g);
 const events=Array.from({length:10},(_,i)=>({t:i+1,artist:i%2,f:n,p:'tuck',w:0,transfer:false,crash:false}));
 g.hudState=()=>{g.hudState=orig;return {...orig(-1),performance62:{elapsed:60,done:true,events,assisted:false}};};},n);
 await page.locator('#result62').waitFor({state:'visible',timeout});
}
try{
 const theme=mode==='theme';
 await page.goto(root+'arena-071a-menu-replay.html');await page.locator('#soundStart').tap();await waitMenu();
 await page.locator('#mode button[data-mode="free"]').tap();await page.locator('#enter').tap();await waitGame();await jump(page.frames().find(f=>f.parentFrame()===page.mainFrame()&&f.url().includes('arena-play-071a-replay')));
 await page.locator('#freeReplay68').tap();await wait(()=>window.replayStudio68.state().viewer?.t>0);await page.locator('#editor69').tap();await page.locator('#format69').selectOption(theme?'landscape':'portrait');await page.locator('#sound70').selectOption(theme?'theme':'none');await page.locator('#cam68').selectOption('dynamic');await page.locator('#play68').tap();
 await page.locator('#record69').tap();await wait(()=>window.replayEditor69.state().recording==='recording');await wait(()=>window.replayEditor69.state().frames>=3);await page.waitForTimeout(1500);await page.locator('#record69').tap();await wait(()=>window.replayEditor69.state().recording==='paused');await page.locator('#cam68').selectOption('orbit');await page.locator('#seek68').evaluate(el=>{el.value='0';el.dispatchEvent(new Event('input',{bubbles:true}));});
 const before=await page.evaluate(()=>window.replayEditor69.state().frames);await page.locator('#record69').tap();await wait(()=>window.replayEditor69.state().recording==='recording');await wait(n=>window.replayEditor69.state().frames>=n+3,before);await page.waitForTimeout(1500);await page.locator('#record69').tap();await wait(()=>window.replayEditor69.state().recording==='paused');const expected=await page.evaluate(()=>window.replayEditor69.state().elapsed);await page.waitForTimeout(20000);await page.locator('#finish69').tap();await wait(()=>window.replayEditor69.state().bytes>0);
 const film=await page.evaluate(async()=>{const v=document.querySelector('#preview69');return {bytes:Array.from(new Uint8Array(await(await fetch(v.src)).arrayBuffer())),state:window.replayEditor69.state()};});
 const dir=mkdtempSync(join(tmpdir(),'teeter70-'));try{const path=join(dir,film.state.mime.includes('mp4')?'film.mp4':'film.webm');writeFileSync(path,Buffer.from(film.bytes));const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',path],{encoding:'utf8'}));const video=probe.streams.find(x=>x.codec_type==='video'),audio=probe.streams.find(x=>x.codec_type==='audio'),duration=Number(video.duration||probe.format.duration);console.log('Export probe',JSON.stringify({expected,duration,video,audio,capture:film.state.capture}));assert.equal(video.width,theme?1280:720);assert.equal(video.height,theme?720:1280);assert.equal(!!audio,theme);assert.ok(Number.isFinite(duration)&&Math.abs(duration-expected)<Math.max(2,expected*.20),'Exported duration must exclude 20s paused wait');const raw=execFileSync('ffmpeg',['-v','error','-i',path,'-vf','fps=1,scale=64:64,format=gray','-frames:v','8','-f','rawvideo','-'],{maxBuffer:1024*1024});assert.ok(raw.length>=8192);const frames=[];for(let i=0;i+4096<=raw.length;i+=4096){const b=raw.subarray(i,i+4096);frames.push(b);assert.ok(Math.max(...b)-Math.min(...b)>15);}assert.ok(frames.some((b,i)=>i>0&&!b.equals(frames[0])),'At least two sampled images must differ');if(theme){const samples=execFileSync('ffmpeg',['-v','error','-i',path,'-vn','-t','2','-f','s16le','-ac','1','-ar','8000','-'],{maxBuffer:1000000});let peak=0;for(let i=0;i+2<=samples.length;i+=2)peak=Math.max(peak,Math.abs(samples.readInt16LE(i)));assert.ok(peak>50,'Soundtrack must contain non-silent samples');}console.log('PASS independent export duration, video samples and audio track mode',mode);}finally{rmSync(dir,{recursive:true,force:true});}
 assert.deepEqual(errors,[]);
}finally{await browser.close();}
