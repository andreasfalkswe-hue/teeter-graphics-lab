/* 075 only: separate parent storage namespaces; not an authentication mechanism. */
(function(root){
 'use strict';
 function create075Storage(scope,storage){
  if(scope!=='normal'&&scope!=='creator-test')throw new Error('Unknown storage scope');
  const prefix=scope==='normal'?'':'teeter.075.creator-test.';
  const key=name=>prefix+name;
  return Object.freeze({scope,key,getItem:name=>storage.getItem(key(name)),setItem:(name,value)=>storage.setItem(key(name),value),replayDatabase:key('teeter-replay-068')});
 }
 root.create075Storage=create075Storage;
})(globalThis);
