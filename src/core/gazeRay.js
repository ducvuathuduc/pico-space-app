// Ray vs sphere picking math shared by gaze cursor and controller ray.
export function raySphere(origin,dir,center,radius){
  const ox=origin.x-center.x,oy=origin.y-center.y,oz=origin.z-center.z;
  const b=ox*dir.x+oy*dir.y+oz*dir.z;
  const c=ox*ox+oy*oy+oz*oz-radius*radius;
  const disc=b*b-c;
  if(disc<0)return null;
  const t=-b-Math.sqrt(disc);
  return t>=0?+t.toFixed(4):null;
}
export function nearestHit(origin,dir,spheres){
  let best=null;
  for(const s of spheres){const t=raySphere(origin,dir,s.center,s.radius);
    if(t!==null&&(!best||t<best.distance))best={id:s.id,distance:t};}
  return best;
}
