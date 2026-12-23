// PicoSpace Gallery core utility — pure, unit-tested.
// Plane defined by unit normal n and offset d (n·p + d = 0).
export function planeFromPointNormal(p,n){const l=Math.hypot(n.x,n.y,n.z)||1;const u={x:n.x/l,y:n.y/l,z:n.z/l};return{normal:u,d:-(u.x*p.x+u.y*p.y+u.z*p.z)};}
export function planeSignedDistance(pl,p){return pl.normal.x*p.x+pl.normal.y*p.y+pl.normal.z*p.z+pl.d;}
export function planeClosestPoint(pl,p){const s=planeSignedDistance(pl,p);return{x:p.x-pl.normal.x*s,y:p.y-pl.normal.y*s,z:p.z-pl.normal.z*s};}
