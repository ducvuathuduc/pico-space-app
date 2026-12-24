// PicoSpace Gallery core utility — pure, unit-tested.
// Axis-aligned bounding box algebra for scene bounds computation.
export function aabbUnion(a,b){return {min:{x:Math.min(a.min.x,b.min.x),y:Math.min(a.min.y,b.min.y),z:Math.min(a.min.z,b.min.z)},
max:{x:Math.max(a.max.x,b.max.x),y:Math.max(a.max.y,b.max.y),z:Math.max(a.max.z,b.max.z)}};}
export function aabbIntersection(a,b){const min={x:Math.max(a.min.x,b.min.x),y:Math.max(a.min.y,b.min.y),z:Math.max(a.min.z,b.min.z)};
const max={x:Math.min(a.max.x,b.max.x),y:Math.min(a.max.y,b.max.y),z:Math.min(a.max.z,b.max.z)};
return min.x>max.x||min.y>max.y||min.z>max.z?null:{min,max};}
export function aabbVolume(box){return Math.max(0,box.max.x-box.min.x)*Math.max(0,box.max.y-box.min.y)*Math.max(0,box.max.z-box.min.z);}
export function aabbContains(box,p){return p.x>=box.min.x&&p.x<=box.max.x&&p.y>=box.min.y&&p.y<=box.max.y&&p.z>=box.min.z&&p.z<=box.max.z;}
