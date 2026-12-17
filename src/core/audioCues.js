// Audio cues (pure logic): each geometry family gets a recognisable pitch
// class so selection feedback is identifiable without looking.
const BASE={torusKnot:523.25,icosahedron:587.33,octahedron:659.25,
  dodecahedron:698.46,cone:783.99,torus:880};
export function cueFrequency(geometry,semitones=0){
  const base=BASE[geometry]; if(!base) throw new Error(`unknown geometry: ${geometry}`);
  return base*2**(semitones/12);}
export function cueSequence(geometry,kind='select'){
  if(kind==='select') return [0,4,7].map(s=>cueFrequency(geometry,s));
  if(kind==='clear') return [7,4,0].map(s=>cueFrequency(geometry,s));
  if(kind==='hover') return [cueFrequency(geometry,12)];
  throw new Error(`unknown cue kind: ${kind}`);}
export function gainForDistance(distance,near=1,far=7){
  if(!Number.isFinite(distance)||distance>=far) return 0;
  return Math.min(1,near/Math.max(distance,near));}
