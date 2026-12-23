// PicoSpace Gallery core utility — pure, unit-tested.
// Intersection of two infinite 2D lines; null when parallel.
export function lineIntersection(p1,p2,p3,p4){const den=(p1.x-p2.x)*(p3.y-p4.y)-(p1.y-p2.y)*(p3.x-p4.x);
if(Math.abs(den)<1e-12)return null;const t=((p1.x-p3.x)*(p3.y-p4.y)-(p1.y-p3.y)*(p3.x-p4.x))/den;
return{x:p1.x+t*(p2.x-p1.x),y:p1.y+t*(p2.y-p1.y)};}
export function linesParallel(p1,p2,p3,p4){return Math.abs((p2.x-p1.x)*(p4.y-p3.y)-(p2.y-p1.y)*(p4.x-p3.x))<1e-12;}
