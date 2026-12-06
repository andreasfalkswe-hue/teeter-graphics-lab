import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const box={};vm.runInNewContext(fs.readFileSync('menu-lab/storage-075a.js','utf8'),box);
const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,String(v))};
const normal=box.create075Storage('normal',storage),creator=box.create075Storage('creator-test',storage);
for(const k of ['teeter.careerTest071.profile','teeter.careerTest071.players','teeter.careerTest070.players','teeter.career.v1','teeter.pb.v1']){
 normal.setItem(k,'real');assert.equal(creator.getItem(k),null);creator.setItem(k,'test');assert.equal(normal.getItem(k),'real');assert.equal(creator.getItem(k),'test');
 assert.equal(normal.key(k),k);assert.notEqual(creator.key(k),k);
}
assert.equal(normal.replayDatabase,'teeter-replay-068');assert.notEqual(creator.replayDatabase,normal.replayDatabase);
assert.throws(()=>box.create075Storage('unknown',storage),/Unknown storage scope/);
console.log('075 parent storage namespaces: normal keys preserved, creator records and replay DB isolated');
