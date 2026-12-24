// PicoSpace Gallery core utility — pure, unit-tested.
// Quaternion slerp/normalize/multiply for smooth orientation blending.
export function normalizeQuat(q){const len=Math.hypot(q.x,q.y,q.z,q.w);if(len===0)throw new RangeError('zero quat');
return {x:q.x/len,y:q.y/len,z:q.z/len,w:q.w/len};}
export function multiplyQuat(a,b){return {x:a.w*b.x+a.x*b.w+a.y*b.z-a.z*b.y,
y:a.w*b.y-a.x*b.z+a.y*b.w+a.z*b.x,z:a.w*b.z+a.x*b.y-a.y*b.x+a.z*b.w,
w:a.w*b.w-a.x*b.x-a.y*b.y-a.z*b.z};}
export function slerpQuat(a,b,t){a=normalizeQuat(a);b=normalizeQuat(b);
let dot=a.x*b.x+a.y*b.y+a.z*b.z+a.w*b.w;
if(dot<0){b={x:-b.x,y:-b.y,z:-b.z,w:-b.w};dot=-dot;}
if(dot>0.9995)return normalizeQuat({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t,w:a.w+(b.w-a.w)*t});
const theta=Math.acos(Math.min(1,dot)),sin=Math.sin(theta);
const wa=Math.sin((1-t)*theta)/sin,wb=Math.sin(t*theta)/sin;
return {x:a.x*wa+b.x*wb,y:a.y*wa+b.y*wb,z:a.z*wa+b.z*wb,w:a.w*wa+b.w*wb};}
export function quatFromAxisAngle(axis,rad){const s=Math.sin(rad/2);
return normalizeQuat({x:axis.x*s,y:axis.y*s,z:axis.z*s,w:Math.cos(rad/2)});}
