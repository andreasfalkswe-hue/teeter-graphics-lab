import {chromium} from 'playwright';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const original=fs.readFileSync('hype-arena-005.html','utf8');
assert.equal(crypto.createHash('sha256').update(original).digest('hex'),'2add88995bab0332de575b7035f624083c5a1c59c5e3d6fabc36cf1d7c5a198a');
const source=fs.readFileSync('hype-arena-005-qa005.html','utf8');
const from="phase:'press',t:.19,angle:limit,rot:0,tw:0,count:0,quality:1,energy:1,streak:8",to="phase:'press',t:.19,duration:.78+1.57,angle:limit,rot:0,tw:0,count:0,quality:1,energy:1,streak:8";
assert.equal(original.split(from).length,2);
assert.equal(source,original.replace(from,to),'Only validated duration correction allowed');
const base='[[2,1,0,0],[1,0,1,0],[2,2,0,1]]';
assert.equal(source.split(base).length,2);
const plans=[
// Retain the successful advanced opening; replace the draining second transfer
// with a forward recovery jump, and reserve the final transfer for the finale.
[[1,0,1,0],[2,1,0,0],[2,2,0,1],[2,1,0,0],[3,0,0,0],[2,2,0,0],[3,1,0,0],[1,0,1,0],[2,1,0,0],[3,0,0,0],[3,1,0,0],[2,2,0,1]],
[[1,0,1,0],[2,1,0,0],[1,0,1,0],[3,0,0,0],[2,1,0,0],[1,0,1,0],[3,1,0,0],[2,1,0,0],[1,0,1,0],[3,0,0,0],[3,1,0,0],[2,2,0,1]],
[[1,0,1,0],[2,1,0,0],[1,0,1,0],[2,1,0,0],[3,0,0,0],[1,0,1,0],[2,1,0,0],[3,0,0,0],[1,0,1,0],[2,1,0,0],[3,1,0,0],[2,2,0,1]]
];
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[];
async function open(plan,preflight=false){
 const scene=source.replace(base,JSON.stringify(plan)).replace("gameplayCamera:'dynamic'","gameplayCamera:'orbit'")
 .replace("document.body.append(reveal);","reveal.id='moon-006-glass-reveal';document.body.append(reveal);")
 .replace("r.render(scene,camera);","if(!window.__moonPreflight)r.render(scene,camera);");
 assert.ok(scene.includes("environment:hypeKind==='arena'?{lighting:0}"));
 fs.writeFileSync('moon-arena-006-render.html',scene);
 const page=await browser.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:8765/moon-arena-006-render.html',{timeout:90000});
 await page.waitForFunction(()=>window.hypeScene?.ready(),{},{timeout:120000});
 assert.equal(await page.evaluate(()=>hypeScene.start(true)),true);
 // Fail fast before the costly flight preflight; query the actual module-created DOM element.
 const reveal=page.locator('#moon-006-glass-reveal');
 assert.equal(await reveal.count(),1);
 assert.equal(await reveal.evaluate(e=>getComputedStyle(e).fontWeight),'500');
 await page.evaluate(f=>{window.__moonPreflight=f;},preflight);
 return page;
}
function valid(s,plan){return s.complete&&s.failures===0&&s.count===plan.length&&s.climate.lighting===0&&s.landings.length===plan.length&&s.landings.every((l,i)=>Math.abs(l.flips-plan[i][0])<.20&&Math.abs(Math.abs(l.twists)-plan[i][1])<.20&&l.forward===!!plan[i][2]&&l.transfer===!!plan[i][3]);}
try {
 let selected=null,checks=[];
 for(const plan of plans.slice(0,1)){
  const page=await open(plan,true);
  let state;
  for(let i=0;i<1200;i+=30){
   state=await page.evaluate(()=>{let s;for(let j=0;j<30;j++){hypeScene.step();s=hypeScene.state();if(s.complete||s.phase==='failure'||s.failures)break;}return s;});
   if(state.complete||state.phase==='failure'||state.failures)break;
  }
  checks.push({plan,state});
  console.log('Preflight',JSON.stringify({plan,count:state.count,clock:state.clock,phase:state.phase,landings:state.landings}));
  await page.close();
  if(valid(state,plan)&&state.clock>=25){selected={plan,state};break;}
 }
 fs.writeFileSync('moon-006-preflight.json',JSON.stringify(checks,null,2));
 assert.ok(selected,'No verified continuous trick series');
 const page=await open(selected.plan);
 // Reuse the game's actual reveal element and its CSS; deterministic sampling of its original animation.
 await page.evaluate(()=>{const reveal=document.getElementById('moon-006-glass-reveal');if(!reveal)throw Error('Missing glass text');reveal.style.fontSize='55px';reveal.style.maxWidth='none';reveal.style.width='720px';reveal.style.left='46%';reveal.style.top='29%';reveal.style.whiteSpace='pre';reveal.style.letterSpacing='2px';reveal.style.zIndex='20';});
 const captionStart=Math.max(16.6,selected.state.clock-9.6);
 const captionDuration=Math.min(4.4,(selected.state.clock-captionStart-.7)/2);
 assert.ok(captionDuration>=3.8);
 fs.mkdirSync('moon-006-frames',{recursive:true});
 let state;let safeFrames=0;
 for(let i=0;i<1200;i++){
  const result=await page.evaluate(({captionStart,captionDuration})=>{
   const reveal=document.getElementById('moon-006-glass-reveal');
   if(!reveal)throw Error('Missing glass text');
   hypeScene.step();const s=hypeScene.state(),t=s.clock;
   const a=[{start:captionStart,text:"WE DON'T TEETER\nBECAUSE IT'S EASY."},{start:captionStart+captionDuration+.3,text:"WE TEETER BECAUSE\nIT'S FUCKING AWESOME."}].find(a=>t>=a.start&&t<a.start+captionDuration);
   const p=a?(t-a.start)/captionDuration:0;
   reveal.textContent=a?a.text:'';
   const frames=[[0,0,.65,5],[.15,.75,.94,0],[.81,.65,1.04,0],[1,0,1.2,4]];
   let k=0;while(k<2&&p>frames[k+1][0])k++;
   const x=frames[k],y=frames[k+1],q=1-Math.pow(1-(p-x[0])/(y[0]-x[0]),2),mix=(i)=>x[i]+(y[i]-x[i])*q;
   reveal.getAnimations().forEach(anim=>anim.cancel());
   reveal.style.opacity=a?String(mix(1)):'0';reveal.style.filter='blur('+mix(3)+'px)';
   let bounds=null;
   if(a){
    const range=document.createRange();range.selectNodeContents(reveal);
    reveal.style.transform='scale(1)';const raw=range.getBoundingClientRect();
    // Keep the 55px base size. Limit only the outer zoom if the glyphs approach the safe margin.
    const center=reveal.getBoundingClientRect().left+reveal.getBoundingClientRect().width/2;
    const cap=Math.min((center-108-15)/Math.max(1,center-raw.left),(888-center-15)/Math.max(1,raw.right-center));
    reveal.style.transform='scale('+Math.min(mix(2),cap)+')';
    const b=range.getBoundingClientRect();bounds=[b.left,b.top,b.right,b.bottom];
   }else reveal.style.transform='scale(1)';
   return {state:s,bounds};
  },{captionStart,captionDuration});
  state=result.state;
  if(result.bounds){const [l,t,r,b]=result.bounds;assert.ok(l>=108&&r<=888&&t>=300&&b<=1320,`Caption outside safe area: ${result.bounds}`);safeFrames++;}
  await page.screenshot({path:'moon-006-frames/'+String(i).padStart(4,'0')+'.jpg',type:'jpeg',quality:92,timeout:60000});
  if(state.complete)break;
  assert.notEqual(state.phase,'failure');
 }
 assert.ok(valid(state,selected.plan));assert.deepEqual(errors,[]);assert.ok(safeFrames>=240);
 fs.writeFileSync('moon-006-checks.json',JSON.stringify({plan:selected.plan,arena:state,preflight:checks,typography:'Original game reveal CSS, sampled zoom/fade, larger for vertical film',captionStart,captionDuration,safeFrames,safeArea:[108,300,888,1320],fontSize:55},null,2));
 await page.close();
}finally{await browser.close();}
