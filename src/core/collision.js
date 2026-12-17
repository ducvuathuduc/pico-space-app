// Collision (pure logic): keep the visitor rig out of pedestal circles
// on the floor plane; push-out preserves the approach direction.
export function circlesOverlap(a,ra,b,rb){return Math.hypot(a.x-b.x,a.z-b.z)<ra+rb;}
export function resolveCollision(point,radius,obstacle,obstacleRadius){
  const dx=point.x-obstacle.x,dz=point.z-obstacle.z;
  const dist=Math.hypot(dx,dz),min=radius+obstacleRadius;
  if(dist>=min) return {...point,collided:false};
  if(dist===0) return {x:obstacle.x+min,z:obstacle.z,collided:true};
  const s=min/dist; return {x:obstacle.x+dx*s,z:obstacle.z+dz*s,collided:true};}
export function resolveAll(point,radius,obstacles){
  let p={x:point.x,z:point.z},any=false;
  for(const o of obstacles){const r=resolveCollision(p,radius,o,o.radius??0.45);
    p={x:r.x,z:r.z}; any=any||r.collided;}
  return {...p,collided:any};}
