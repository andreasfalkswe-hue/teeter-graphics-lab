import {chromium} from 'playwright';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const source=fs.readFileSync('hype-arena-005.html','utf8');
assert.equal(crypto.createHash('sha256').update(source).digest('hex'),'2add88995bab0332de575b7035f624083c5a1c59c5e3d6fabc36cf1d7c5a198a');
const base='[[2,1,0,0],[1,0,1,0],[2,2,0,1]]';
assert.equal(source.split(base).length,2);
const plans=[
[[1,0,1,0],[2,1,0,0],[2,2,0,1],[2,1,0,0],[3,0,0,0],[2,2,0,0],[3,1,0,0],[2,2,0,1],[3,2,0,0],[2,2,0,0],[3,3,0,0],[2,2,0,1]],
[[2,1,0,0],[1,0,1,0],[2,2,0,1],[2,1,0,0],[2,2,0,0],[2,2,0,1],[2,1,0,0],[2,2,0,0],[2,2,0,1],[2,1,0,0],[2,2,0,0],[2,2,0,1]]
];
const browser=await chromium.launch({args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[];
async function open(plan){
 const scene=source.replace(base,JSON.stringify(plan)).replace("gameplayCamera:'dynamic'","gameplayCamera:'orbit'");
 assert.ok(scene.includes("environment:hypeKind==='arena'?{lighting:0}"));
 fs.writeFileSync('moon-arena-003-render.html',scene);
 const page=await browser.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:8765/moon-arena-003-render.html',{timeout:90000});
 await page.waitForFunction(()=>window.hypeScene?.ready(),{},{timeout:120000});
 assert.equal(await page.evaluate(()=>hypeScene.start(true)),true);
 return page;
}
function valid(s,plan){return s.complete&&s.failures===0&&s.count===plan.length&&s.climate.lighting===0&&s.landings.length===plan.length&&s.landings.every((l,i)=>Math.abs(l.flips-plan[i][0])<.20&&Math.abs(Math.abs(l.twists)-plan[i][1])<.20&&l.transfer===!!plan[i][3]);}
try {
 let selected=null,checks=[];
 for(const plan of plans){
  const page=await open(plan);
  let state;
  for(let i=0;i<1200;i++){
   state=await page.evaluate(()=>{hypeScene.step();return hypeScene.state()});
   if(state.complete||state.phase==='failure'||state.failures)break;
  }
  checks.push({plan,state});
  await page.close();
  if(valid(state,plan)&&state.clock>=25){selected={plan,state};break;}
 }
 fs.writeFileSync('moon-003-preflight.json',JSON.stringify(checks,null,2));
 assert.ok(selected,'No verified continuous trick series');
 const page=await open(selected.plan);
 // Reuse the game's actual reveal element and its CSS; deterministic sampling of its original animation.
 await page.evaluate(()=>{reveal.style.fontSize='44px';reveal.style.maxWidth='94vw';reveal.style.width='94vw';reveal.style.top='29%';reveal.style.letterSpacing='3px';reveal.style.zIndex='20';});
 fs.mkdirSync('moon-003-frames',{recursive:true});
 let state;
 for(let i=0;i<1200;i++){
  state=await page.evaluate(()=>{
   hypeScene.step();const s=hypeScene.state(),t=s.clock;
   const a=[{start:17.2,text:"WE DON'T TEETER\nBECAUSE IT'S EASY."},{start:22.0,text:"WE TEETER BECAUSE\nIT'S FUCKING AWESOME."}].find(a=>t>=a.start&&t<a.start+4.4);
   const p=a?(t-a.start)/4.4:0;
   reveal.textContent=a?a.text:'';
   const frames=[[0,0,.65,5],[.15,.75,.94,0],[.81,.65,1.04,0],[1,0,1.2,4]];
   let k=0;while(k<2&&p>frames[k+1][0])k++;
   const x=frames[k],y=frames[k+1],q=1-Math.pow(1-(p-x[0])/(y[0]-x[0]),2),mix=(i)=>x[i]+(y[i]-x[i])*q;
   reveal.style.opacity=a?String(mix(1)):'0';reveal.style.transform='scale('+mix(2)+')';reveal.style.filter='blur('+mix(3)+'px)';
   return s;
  });
  await page.screenshot({path:'moon-003-frames/'+String(i).padStart(4,'0')+'.jpg',type:'jpeg',quality:92,timeout:60000});
  if(state.complete)break;
  assert.notEqual(state.phase,'failure');
 }
 assert.ok(valid(state,selected.plan));assert.deepEqual(errors,[]);
 fs.writeFileSync('moon-003-checks.json',JSON.stringify({plan:selected.plan,arena:state,preflight:checks,typography:'Original game reveal CSS, 4.4s sampled zoom/fade, larger for vertical film'},null,2));
 await page.close();
}finally{await browser.close();}
