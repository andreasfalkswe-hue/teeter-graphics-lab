import fs from 'node:fs';import {chromium} from 'playwright';import {spawn} from 'node:child_process';import {once} from 'node:events';
const [start,end,out]=process.argv.slice(2);const from=Number(start),to=Number(end),fps=24;
if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<=from)throw Error('Invalid frame range');
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage']});
const page=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
page.on('pageerror',e=>console.error(e));const errors=[];page.on('pageerror',e=>errors.push(String(e)));
await page.context().route('https://cdn.jsdelivr.net/npm/three@0.180.0/**',async r=>{const rel=new URL(r.request().url()).pathname.split('/three@0.180.0/')[1];if(!rel||rel.includes('..')||!fs.existsSync('node_modules/three/'+rel))return r.abort();await r.fulfill({status:200,body:fs.readFileSync('node_modules/three/'+rel),contentType:'text/javascript',headers:{'Access-Control-Allow-Origin':'*'}});});
try{
 await page.goto('http://127.0.0.1:8765/environment-lab/origins-trailer-production-006b.html');
 await page.waitForFunction(()=>window.cinematicReport?.().ready&&window.teeterRenderFrame,{},{timeout:120000});
 if(from===0)await page.waitForFunction(()=>document.getElementById('pvLogo').readyState>=2,{},{timeout:30000}).catch(()=>{});
 const enc=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0','-an','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p','-g','48','-movflags','+faststart',out],{stdio:['pipe','inherit','inherit']});
 const done=once(enc,'exit');try{
 for(let i=from;i<to;i++){const t=i/fps;await page.evaluate(t=>window.teeterRenderFrame(t),t);if(errors.length)throw Error(errors.join('\n'));const jpg=await page.screenshot({type:'jpeg',quality:94,timeout:120000});if(!enc.stdin.write(jpg))await once(enc.stdin,'drain');if((i-from)%120===0)console.log('Rendered frame',i,'/',to);}
 }finally{enc.stdin.end();}
 const [code]=await done;if(code!==0)throw Error('FFmpeg failed: '+code);
}finally{await browser.close();}
