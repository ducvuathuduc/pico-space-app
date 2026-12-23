// PicoSpace Gallery core utility — pure, unit-tested.
// 2D signed distance functions (negative inside).
export function sdfCircle(p,r){return Math.hypot(p.x,p.y)-r;}
export function sdfBox(p,half){const dx=Math.abs(p.x)-half.x,dy=Math.abs(p.y)-half.y;
return Math.hypot(Math.max(dx,0),Math.max(dy,0))+Math.min(Math.max(dx,dy),0);}
export function sdfUnion(a,b){return Math.min(a,b);}
export function sdfIntersect(a,b){return Math.max(a,b);}
export function sdfSubtract(a,b){return Math.max(a,-b);}
