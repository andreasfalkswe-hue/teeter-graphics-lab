import * as T from 'three';
import {artistCatalog,artistDefaults} from './artist-system-009.js';
export {artistCatalog,artistProfile,installVariantOutfit,installVariantExtras,setArtistSecondary,artistReplayNodes,restoreArtistSkirt,artistSecondaryReport} from './artist-system-009.js';
const smooth=x=>{x=T.MathUtils.clamp(x,0,1);return x*x*(3-2*x)};
const catalog=artistCatalog(),byId=new Map(catalog.map(p=>[p.id,p]));
export const defaultPair=['male-middle','female-middle'];
export function resolveArtist(id){return byId.has(id)?{...byId.get(id)}:null;}
export function normalizePair(input){
 if(!Array.isArray(input)||input.length!==2)return null;
 const pair=input.map((v,i)=>{if(!v||typeof v!=='object')return null;const p=v.artistId!==undefined?resolveArtist(v.artistId):Number.isInteger(v.id)&&v.id>=0&&v.id<=2?catalog[i*3+v.id]:null;if(!p)return null;const d=artistDefaults(p.variant);for(const k of ['body','height','style','face','level'])if(Number.isFinite(v[k]))d[k]=Math.max(0,Math.min(['style','face'].includes(k)?2:100,Math.round(v[k])));return {...d,artistId:p.id};});
 return pair.every(Boolean)&&pair[0].artistId!==pair[1].artistId?pair:null;
}
export function artistSlotDefaults(artistId){const p=resolveArtist(artistId);return p?{...artistDefaults(p.variant),artistId:p.id}:null;}
export function beginArtistLegs({bodies,air,u,levelFor,aim,active=true}){
 const backup=new Map(),keep=b=>{if(b&&!backup.has(b))backup.set(b,b.quaternion.clone());};const env=air>=0?smooth(u/.15)*(1-smooth((u-.83)/.17)):0;
 const levels=bodies.map(b=>T.MathUtils.clamp(Number(levelFor(b))||0,0,100));
 if(active&&air>=0&&bodies[air]?.valid&&env>0){const b=bodies[air],gate=Math.pow(1-levels[air]/100,1.3)*env;const q=b.pivot.getWorldQuaternion(new T.Quaternion()).invert();const adjust=(bone,child,x)=>{keep(bone);const d=child.getWorldPosition(new T.Vector3()).sub(bone.getWorldPosition(new T.Vector3())).normalize().applyQuaternion(q);d.x+=x;aim(b,bone,child,d.normalize());};if(gate>0)for(const [i,l] of b.limbs.entries()){const sign=i===0?1:-1;adjust(l.thigh,l.shin,sign*.08*gate);adjust(l.shin,l.foot,sign*.045*gate);}}

 const report={levels,air,u,gate:env,changed:backup.size,restoreError:null};return {report,restore(){for(const [b,q] of backup)b.quaternion.copy(q);for(const b of bodies)b.model.updateWorldMatrix(true,true);report.restoreError=Math.max(0,...[...backup].flatMap(([b,q])=>q.toArray().map((x,i)=>Math.abs(x-b.quaternion.toArray()[i]))));}};
}
const gazeStates=new WeakMap(),norm=n=>n.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^mixamorig[0-9]*/,'');
export const GAZE_PITCH_MAX=.42,GAZE_PITCH_MIN=-.35;
export function beginWaistGaze({bodies,air,dt,active=true}){
 const backups=[],gaze=[];
 for(const [i,b] of bodies.entries()){
  const entry=b.rest.find(([n])=>norm(n.name)==='head'),partner=bodies[1-i],pelvis=partner?.rest.find(([n])=>/^(hips|pelvis)$/.test(norm(n.name)))?.[0];if(!entry||!pelvis)continue;
  const [head,neutral]=entry;const state=gazeStates.get(b)||{pitch:0,yaw:0};gazeStates.set(b,state);let pitch=0,yaw=0,rawPitch=0,target=null,from=null;
  const following=active&&air>=0&&i!==air;
  if(following){from=head.getWorldPosition(new T.Vector3());target=pelvis.getWorldPosition(new T.Vector3());const d=target.clone().sub(from).applyQuaternion(b.pivot.getWorldQuaternion(new T.Quaternion()).invert());rawPitch=Math.atan2(d.y,Math.hypot(d.x,d.z));pitch=T.MathUtils.clamp(rawPitch,GAZE_PITCH_MIN,GAZE_PITCH_MAX);yaw=T.MathUtils.clamp(Math.atan2(d.x,d.z),-.65,.65);}
  const k=1-Math.exp(-Math.max(0,Math.min(dt,.1))*8);state.pitch=T.MathUtils.clamp(state.pitch+(pitch-state.pitch)*k,GAZE_PITCH_MIN,GAZE_PITCH_MAX);state.yaw+=(yaw-state.yaw)*k;
  if(active&&i!==air&&(following||Math.abs(state.pitch)+Math.abs(state.yaw)>.003)){backups.push([head,head.quaternion.clone()]);head.quaternion.copy(neutral);head.rotateX(-state.pitch);head.rotateY(state.yaw);}
  if(!active||i===air){state.pitch=0;state.yaw=0;}
  gaze.push({slot:b.slot,artist:b.profile.id,partner:partner.profile.id,following,targetBone:pelvis.name,target:target?.toArray()??null,from:from?.toArray()??null,rawPitch,pitch:state.pitch,yaw:state.yaw,limit:GAZE_PITCH_MAX});
 }
 return {gaze,restore(){for(const [head,q] of backups)head.quaternion.copy(q);for(const b of bodies)b.model.updateWorldMatrix(true,true);return Math.max(0,...backups.flatMap(([b,q])=>q.toArray().map((x,i)=>Math.abs(x-b.quaternion.toArray()[i]))));}};
}
