// PicoSpace Gallery core utility — pure, unit-tested.
// Moller-Trumbore ray/triangle test for mesh picking.
const sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y,z:a.z-b.z});
const cross=(a,b)=>({x:a.y*b.z-a.z*b.y,y:a.z*b.x-a.x*b.z,z:a.x*b.y-a.y*b.x});
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
export function rayTriangle(origin,dir,a,b,c){const e1=sub(b,a),e2=sub(c,a);
const p=cross(dir,e2),det=dot(e1,p);if(Math.abs(det)<1e-12)return null;
const inv=1/det,tv=sub(origin,a),u=dot(tv,p)*inv;if(u<0||u>1)return null;
const q=cross(tv,e1),v=dot(dir,q)*inv;if(v<0||u+v>1)return null;
const t=dot(e2,q)*inv;return t>1e-9?{t,u,v}:null;}
