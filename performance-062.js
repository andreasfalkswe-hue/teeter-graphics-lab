/* Performance 0.62, isolated from protected 0.61. Scoring port from lab 003. */
(function(){
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const defaults={penalty:.075,repeatStep:.05,repeatFloor:.8,variationMax:.2,richnessWeight:.6,earlyLight:false,quality:false};
const points=t=>{let n=Math.abs(t.f);return (n*({tuck:25,pike:30,straight:35}[t.p]||35)+10*n*(n-1)+Math.round(t.w*2)*(n?10:5)+(t.transfer?50:0)+(t.f<0?30:0))/100};
const key=t=>[t.f,t.f?t.p:"straight",t.w,t.transfer?1:0].join("|");
const isLight=t=>!t.f&&!t.w&&!t.transfer;
const trickName=t=>isLight(t)?"Ljushopp":(!t.f?(t.transfer?"Överhopp":"Ljushopp"):(Math.abs(t.f)>1?Math.abs(t.f)+"× ":"")+(t.transfer?"Gainer":t.f<0?"Framåtvolt":"Bakåtvolt")+" · "+({tuck:"grupperad",pike:"pik",straight:"sträckt"}[t.p]))+(t.w?" · "+t.w+" skruv":"");
const tr=(f=0,p="straight",w=0,transfer=false)=>({f,p,w,transfer});
const presets=[tr(),tr(1,"tuck"),tr(1,"straight"),tr(1,"straight",3),tr(2,"tuck",3),tr(1,"tuck"),tr(-1,"pike"),tr(2,"pike"),tr(1,"tuck",0,true),tr(0,"straight",1),tr(2,"straight",2),tr(0,"straight",0,true),tr(3,"tuck"),tr(2,"tuck",2,true),tr(1,"pike",.5),tr(1,"straight"),tr(-2,"tuck",1),tr(0,"straight",.5),tr(3,"pike",1),tr(4,"tuck"),tr(5,"tuck")];
function score(events,time=60,config={}){
 const c={...defaults,...config};let total=0,raw=0,earned=0,loss=0,bonus=0,penalty=0,seriesBase=0,count=0,lights=0,prev=null,reps=0,hops=0,tricks=0,crashes=0,lightCount=0,maxLevel=0,seriesId=1,lastKey=null,changes=0,rows=[],settlements=[],freq=new Map(),seriesUnique=new Set();
 const level=()=>Math.min(5,Math.floor(count/5)),factor=()=>1+level()*.5;
 function settle(reason,t){let b=seriesBase*(factor()-1);total+=b;bonus+=b;if(count)settlements.push({series:seriesId++,time:t,reason,tricks:count,unique:seriesUnique.size,base:seriesBase,factor:factor(),bonus:b});seriesBase=0;count=0;lights=0;seriesUnique=new Set();}
 for(const e of events){if(e.t>Math.min(time,60)+1e-8)break;hops++;let base=0,adjusted=0,repeat=1,before=total,oldBonus=bonus,oldPenalty=penalty;
 if(e.crash){crashes++;settle("Krasch",e.t);let p=total*c.penalty;total-=p;penalty+=p;prev=null;reps=0;lastKey=null;}
 else if(isLight(e)){lightCount++;lights++;if(lights>=2||(c.earlyLight&&count%5!==0))settle("Ljushopp",e.t);}
 else{lights=0;tricks++;let k=key(e);if(lastKey!==null&&lastKey!==k)changes++;lastKey=k;let f=freq.get(k)||{name:trickName(e),n:0};f.n++;freq.set(k,f);seriesUnique.add(k);reps=k===prev?reps+1:1;prev=k;repeat=Math.max(c.repeatFloor,1-c.repeatStep*(reps-1));base=points(e);adjusted=base*repeat*(c.quality?(e.q??1):1);raw+=base;earned+=adjusted;loss+=base-adjusted;total+=adjusted;seriesBase+=adjusted;count++;maxLevel=Math.max(maxLevel,level());}
 rows.push({...e,name:e.crash?"Krasch":trickName(e),base,adjusted,repeat,bonus:bonus-oldBonus,penalty:penalty-oldPenalty,delta:total-before,total,level:level()});
 }
 const unique=freq.size,richness=tricks>1?(unique-1)/(tricks-1):0,evenness=tricks>1?(1-[...freq.values()].reduce((s,x)=>s+(x.n/tricks)**2,0))/(1-1/tricks):0,variation=clamp(c.richnessWeight*richness+(1-c.richnessWeight)*evenness),variationFactor=1+c.variationMax*variation;
 let pending=seriesBase*(factor()-1),variationBonus=0,preVariation=total;
 if(time>=60){settle("Tid slut",60);pending=0;preVariation=total;variationBonus=total*(variationFactor-1);total+=variationBonus;}
 return {total,raw,earned,loss,bonus,penalty,pending,level:level(),factor:factor(),maxLevel,hops,tricks,crashes,lightCount,unique,variation,richness,evenness,variationFactor,variationBonus,preVariation,changes,rows,settlements,freq:[...freq.values()].sort((a,b)=>b.n-a.n)};
}

function label(t){if(t.crash)return "CRASH";if(isLight(t))return "STRAIGHT JUMP";let n=Math.abs(t.f),pose={tuck:"TUCK",pike:"PIKE",straight:"LAYOUT"}[t.p]||"LAYOUT";return (n?(n===1?"":n===2?"DOUBLE ":n===3?"TRIPLE ":n+"× ")+(t.transfer?"GAINER":t.f<0?"FRONT FLIP":"BACK FLIP")+" · "+pose:t.transfer?"OVERJUMP":"JUMP")+(t.w?" · "+t.w+" TWIST"+(t.w===1?"":"S"):"")}
function parts(t){let n=Math.abs(t.f);return {rotation:n*({tuck:.25,pike:.30,straight:.35}[t.p]||.35),difficulty:.1*n*(n-1),twist:t.w*(n?.2:.1),transfer:t.transfer?.5:0,forward:t.f<0?.3:0}}
window.teeterScoring={score,points,parts,label,defaults};
})();