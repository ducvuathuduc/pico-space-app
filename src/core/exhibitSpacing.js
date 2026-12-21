// PicoSpace Gallery core utility — pure, unit-tested.
// Flags exhibit pairs placed closer than a minimum walkway spacing so
// visitors are not funnelled into pedestals.
export function findSpacingViolations(exhibits, minDist) {
  const out=[];
  for (let i=0;i<exhibits.length;i++) for (let j=i+1;j<exhibits.length;j++) {
    const a=exhibits[i], b=exhibits[j];
    const d=Math.hypot(a.pos[0]-b.pos[0], a.pos[2]-b.pos[2]);
    if (d<minDist) out.push({a:a.id,b:b.id,distance:d});
  }
  return out.sort((x,y)=>x.distance-y.distance);
}
export function nearestNeighbourDistance(exhibits, id) {
  const self=exhibits.find(e=>e.id===id);
  if (!self) return null;
  let best=Infinity;
  for (const e of exhibits) if (e.id!==id)
    best=Math.min(best,Math.hypot(e.pos[0]-self.pos[0],e.pos[2]-self.pos[2]));
  return best===Infinity?null:best;
}
