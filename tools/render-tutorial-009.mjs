import fs from 'node:fs';import assert from 'node:assert/strict';import {chromium} from 'playwright';import {spawn} from 'node:child_process';import {once} from 'node:events';import {createHash} from 'node:crypto';
const out='tutorial-lab/media/coach-009-height-rhythm.mp4';fs.mkdirSync('tutorial-lab/media',{recursive:true});
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1,reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(String(e)));
await page.context().route('https://cdn.jsdelivr.net/npm/three@0.180.0/**',async r=>{const rel=new URL(r.request().url()).pathname.split('/three@0.180.0/')[1];if(!rel||rel.includes('..')||!fs.existsSync('node_modules/three/'+rel))return r.abort();await r.fulfill({status:200,body:fs.readFileSync('node_modules/three/'+rel),contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}})});
try{
 await page.clock.install();await page.goto('http://127.0.0.1:8765/tutorial-lab/074.html');await page.locator('#open').click();await page.waitForFunction(()=>!document.querySelector('#watch').disabled,null,{timeout:120000});
 const storage=await page.evaluate(()=>localStorage.getItem('teeter.academy.v1'));
 await page.locator('#watch').click();await page.waitForFunction(()=>document.querySelector('#watch').textContent==='Watching…',null,{timeout:120000});
 const box=await page.locator('#stage').boundingBox();assert(box&&box.width>200&&box.height>150);const clip={x:Math.ceil(box.x),y:Math.ceil(box.y),width:Math.floor(box.width/2)*2-2,height:Math.floor(box.height/2)*2-2,scale:1};
 await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now())+1000));
 const cdp=await page.context().newCDPSession(page);
 const enc=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate','24','-vcodec','png','-i','pipe:0','-an','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
 const done=once(enc,'exit');const hashes=new Set();let count=0,report=null;
 try{for(let i=0;i<2400;i++){
   await page.clock.runFor(i%3===0?42: i%3===1?42:41);
   const screenshot=await cdp.send('Page.captureScreenshot',{format:'png',clip,fromSurface:true,captureBeyondViewport:false});const png=Buffer.from(screenshot.data,'base64');
   hashes.add(createHash('sha256').update(png).digest('hex'));if(!enc.stdin.write(png))await once(enc.stdin,'drain');count++;
   report=await page.evaluate(()=>window.lastCoach008||null);if(report)break;if(i%120===0)console.log('captured',i);if(errors.length)throw Error(errors.join('\n'));
 }}finally{enc.stdin.end();}
 const [code]=await done;assert.equal(code,0);assert(report,'coach did not complete');assert.equal(report.rows.length,9);assert.ok(report.summary.peak>=.85&&report.summary.pairs>=4);assert.ok(report.landingTail.settled&&report.landingTail.visibleMs>=1500&&!report.landingTail.unexpectedAir);assert.equal(report.landingTail.startCount,report.landingTail.endCount);assert.ok(hashes.size>count*.25,'video has insufficient distinct frames');assert.equal(await page.evaluate(()=>localStorage.getItem('teeter.academy.v1')),storage);assert.deepEqual(errors,[]);fs.writeFileSync('coach-009-report.json',JSON.stringify({count,distinct:hashes.size,report,clip},null,2));console.log('validated source technique and capture',count,hashes.size);
}finally{await browser.close()}