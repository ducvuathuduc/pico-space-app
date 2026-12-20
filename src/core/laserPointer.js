// PicoSpace Gallery core utility — pure, unit-tested.
export function nearestHit(hits){return hits.length?hits.reduce((a,b)=>b.dist<a.dist?b:a):null;}
