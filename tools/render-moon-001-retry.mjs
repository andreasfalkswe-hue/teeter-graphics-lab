import {chromium} from 'playwright';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const original=JSON.parse(fs.readFileSync('teeter-teaser-007-render.json','utf8'));
for(const p of ['logo-lab/teaser-007.html','hype-arena-005.html'])assert.equal(hash(p),original.sources[p],p);
assert.equal(hash('teeter-teaser-007-instagram.mp4'),original.instagram_sha256);
let scene=fs.readFileSync('hype-arena-005.html','utf8');
assert.equal((scene.match(/environment:hypeKind==='arena'\?\{lighting:0\}/g)||[]).length,1);
assert.equal((scene.match(/gameplayCamera:'dynamic'/g)||[]).length,1);
scene=scene.replace("environment:hypeKind==='arena'?{lighting:0}","environment:hypeKind==='arena'?{lighting:1}").replace("gameplayCamera:'dynamic'","gameplayCamera:'orbit'");
fs.writeFileSync('moon-arena-001-render.html',scene);
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const checks={intro:JSON.parse(fs.readFileSync('moon-logo-checks.json','utf8'))};
try {
 for(const [shot,path,frames] of [['arena','moon-arena-001-render.html',237]]){
  fs.mkdirSync('moon-frames/'+shot,{recursive:true});
  const page=await browser.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.goto('http://127.0.0.1:8765/'+path,{timeout:90000});
  if(shot==='intro'){
   await page.waitForFunction(()=>!!window.logoLab,{},{timeout:120000});
   await page.evaluate(()=>{logoLab.filmMode();document.querySelector('#falkLogo').style.display='none'});
  }else{
   await page.waitForFunction(()=>window.hypeScene?.ready(),{},{timeout:120000});
   assert.equal(await page.evaluate(()=>hypeScene.start(true)),true);
  }
  for(let i=0;i<frames;i++){
   if(shot==='intro')await page.evaluate(t=>logoLab.seek(t),15.2666666667*Math.min(1,i/167));
   else await page.evaluate(()=>hypeScene.step());
   await page.screenshot({path:'moon-frames/'+shot+'/'+String(i).padStart(4,'0')+'.jpg',type:'jpeg',quality:92,timeout:60000});
  }
  const state=await page.evaluate(s=>s==='intro'?logoLab.state():hypeScene.state(),shot);
  assert.deepEqual(errors,[]);
  if(shot==='intro'){assert.equal(state.blocks,21);assert.equal(state.assembled,21);assert.equal(state.morph,1);assert.equal(state.pile.nonFinite,0);}
  else {assert.equal(state.count,3);assert.equal(state.failures,0);assert.equal(state.climate.lighting,1);assert.equal(state.quality,100);assert.ok(state.landings.some(l=>l.transfer&&l.flips>1.8&&l.flips<2.2&&l.twists>1.8&&l.twists<2.2));}
  checks[shot]=state;await page.close();
 }
 fs.writeFileSync('moon-checks.json',JSON.stringify(checks,null,2));
}finally{await browser.close();}
