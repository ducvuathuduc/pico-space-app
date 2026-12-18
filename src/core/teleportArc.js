// Teleport aiming arc: projectile samples under gravity, landing = last point.
export function arcPoints(origin,velocity,{gravity=9.8,steps=16,dt=0.08}={}){
  if(!(steps>=1)||!(dt>0))throw new RangeError('steps/dt invalid');
  const pts=[];
  for(let i=0;i<=steps;i++){const t=i*dt;
    pts.push({x:origin.x+velocity.x*t,y:origin.y+velocity.y*t-0.5*gravity*t*t,z:origin.z+velocity.z*t});}
  return pts;
}
export function landingPoint(origin,velocity,opts){const p=arcPoints(origin,velocity,opts);return p[p.length-1];}
