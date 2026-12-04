// 073: Preserve the locked original six and add only the two locked Korean artists.
import * as core from './artist-system-013.js';
import * as korea from './artist-neolttwigi-005g.js';
export {beginArtistLegs,beginWaistGaze,hasHair011,installHair011,hair011Report} from './artist-system-013.js';
export const defaultPair=core.defaultPair;
const korean=id=>typeof id==='string'&&id.startsWith('korea-');
const api=id=>korean(id)?korea:core;
export function artistCatalog(){return [...core.artistCatalog(),...korea.artistCatalog().filter(p=>korean(p.id))];}
export function resolveArtist(id){return api(id).resolveArtist(id);}
export function artistSlotDefaults(id){return api(id).artistSlotDefaults(id);}
export function normalizePair(input){if(!Array.isArray(input)||input.length!==2)return null;const p=input.map((v,i)=>{if(!v||typeof v!=='object')return null;const d=artistSlotDefaults(v.artistId??defaultPair[i]);if(!d)return null;for(const k of ['body','height','style','face','level'])if(Number.isFinite(v[k]))d[k]=Math.max(0,Math.min(['style','face'].includes(k)?2:100,Math.round(v[k])));return d;});return p.every(Boolean)&&p[0].artistId!==p[1].artistId?p:null;}
export function installVariantOutfit(source,p){return api(p.id).installVariantOutfit(source,p);}
export function installVariantExtras(body,...args){return api(body.profile.id).installVariantExtras(body,...args);}
export function setArtistSecondary(body,...args){return api(body.profile.id).setArtistSecondary(body,...args);}
export function artistReplayNodes(body){return api(body.profile.id).artistReplayNodes(body);}
export function restoreArtistSkirt(body,...args){return api(body.profile.id).restoreArtistSkirt(body,...args);}
export function artistSecondaryReport(body){return api(body.profile.id).artistSecondaryReport(body);}
