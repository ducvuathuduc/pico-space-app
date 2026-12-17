// Proximity (pure logic): which exhibit is the visitor standing by?
export function distance3d(a,b){return Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);}
export function nearestExhibit(positions,point){
  let best=null; for(const p of positions){const d=distance3d(p,point);
    if(!best||d<best.distance) best={id:p.id,distance:d};} return best;}
export function exhibitsWithin(positions,point,radius){
  if(!(radius>=0)) throw new Error('radius must be >= 0');
  return positions.map(p=>({id:p.id,distance:distance3d(p,point)}))
    .filter(x=>x.distance<=radius).sort((a,b)=>a.distance-b.distance);}
export function proximityLevel(distance,near=1.2,far=3){
  if(!Number.isFinite(distance)||distance>far) return 'far';
  return distance<=near?'near':'mid';}
