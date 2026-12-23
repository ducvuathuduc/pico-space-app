// PicoSpace Gallery core utility — pure, unit-tested.
// Slab-method ray vs axis-aligned box; returns [tNear,tFar].
export function rayBox(origin,dir,min,max){let tNear=-Infinity,tFar=Infinity;
for(const ax of ['x','y','z']){if(Math.abs(dir[ax])<1e-12){if(origin[ax]<min[ax]||origin[ax]>max[ax])return null;continue;}
let t1=(min[ax]-origin[ax])/dir[ax],t2=(max[ax]-origin[ax])/dir[ax];
if(t1>t2)[t1,t2]=[t2,t1];tNear=Math.max(tNear,t1);tFar=Math.min(tFar,t2);
if(tNear>tFar)return null;}
return[tNear,tFar];}
