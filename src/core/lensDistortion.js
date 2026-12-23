// PicoSpace Gallery core utility — pure, unit-tested.
// Brown radial distortion model for headset lens correction.
export function distortRadius(r,k1,k2=0,k3=0){const r2=r*r;return r*(1+k1*r2+k2*r2*r2+k3*r2*r2*r2);}
export function distortPoint(p,k1,k2=0){const r=Math.hypot(p.x,p.y);if(r===0)return{x:0,y:0};
const s=distortRadius(r,k1,k2)/r;return{x:p.x*s,y:p.y*s};}
