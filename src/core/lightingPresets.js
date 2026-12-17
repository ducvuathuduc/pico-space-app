// Lighting presets (pure logic): blend ambient/accent colours between
// gallery moods; the scene layer applies the resulting hex + intensity.
import {parseHex} from './color.js';
export const LIGHTING_PRESETS=Object.freeze({
  day:{ambient:'#ffffff',ambientIntensity:.85,accentIntensity:1},
  evening:{ambient:'#ffd9a0',ambientIntensity:.55,accentIntensity:1.35},
  night:{ambient:'#8fb4ff',ambientIntensity:.32,accentIntensity:1.7}});
const hex=(n)=>Math.round(n).toString(16).padStart(2,'0');
export function blendHex(a,b,t){
  const ca=parseHex(a),cb=parseHex(b),k=Math.min(1,Math.max(0,t));
  return '#'+['r','g','b'].map(c=>hex(ca[c]+(cb[c]-ca[c])*k)).join('');}
export function blendPresets(fromName,toName,t){
  const a=LIGHTING_PRESETS[fromName],b=LIGHTING_PRESETS[toName];
  if(!a||!b) throw new Error('unknown lighting preset');
  const k=Math.min(1,Math.max(0,t));
  return {ambient:blendHex(a.ambient,b.ambient,k),
    ambientIntensity:a.ambientIntensity+(b.ambientIntensity-a.ambientIntensity)*k,
    accentIntensity:a.accentIntensity+(b.accentIntensity-a.accentIntensity)*k};}
