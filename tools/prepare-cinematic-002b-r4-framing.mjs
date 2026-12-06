import fs from 'node:fs';import assert from 'node:assert/strict';
const framing={
 'arena-landscape':{bounds:{minX:-.345,maxX:.407,minY:-.691,maxY:.491},source:'R2 exact landscape, conservative projected stage envelope at original camera [7,4.2,9], target [0,1.4,0], fov 42'},
 'city-landscape':{bounds:{minX:-.261,maxX:.354,minY:-.714,maxY:.333},source:'R2 exact landscape, conservative projected stage envelope at original camera [10.1,3.3,7.3], target [0,1.85,0], fov 42'}
};
for(const key of ['arena-portrait','city-portrait','island-portrait','island-landscape']){
 const report=JSON.parse(fs.readFileSync('evidence/'+key+'.json','utf8')),f=report.framing;
 assert.equal(f.key+'-'+f.orientation,key);assert(f.distance<(f.key==='arena'?13:f.key==='city'?14:22));assert(report.distinctFrames>(report.loopFrames+report.blendFrames)*.6);assert(f.bounds.minX>=-f.safeX&&f.bounds.maxX<=f.safeX&&f.bounds.minY>=-f.safeY&&f.bounds.maxY<=f.safeY);
 framing[key]={bounds:f.bounds,source:'R4 capture-only fit',framing:f};
}
fs.writeFileSync('cinematic-menu-002b-r4/framing.json',JSON.stringify(framing,null,2)+'\n');
