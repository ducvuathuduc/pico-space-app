// PicoSpace Gallery core utility — pure, unit-tested.
// Sphere-sphere overlap volume for proximity trigger zones.
export function spheresIntersect(a,b){return Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<a.r+b.r;}
export function sphereOverlapVolume(a,b){const d=Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
const r=a.r,R=b.r;if(d>=r+R)return 0;
const small=Math.min(r,R);if(d<=Math.abs(R-r))return 4/3*Math.PI*small**3;
return Math.PI*(r+R-d)**2*(d*d+2*d*(r+R)-3*(r-R)**2)/(12*d);}
export function sphereVolume(r){return 4/3*Math.PI*r**3;}
