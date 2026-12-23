// PicoSpace Gallery core utility — pure, unit-tested.
// Pearson correlation and covariance for visitor analytics.
export function covariance(xs,ys){const n=Math.min(xs.length,ys.length);if(!n)return 0;
const mx=xs.slice(0,n).reduce((a,b)=>a+b,0)/n,my=ys.slice(0,n).reduce((a,b)=>a+b,0)/n;
let s=0;for(let i=0;i<n;i++)s+=(xs[i]-mx)*(ys[i]-my);return s/n;}
export function pearson(xs,ys){const vx=covariance(xs,xs),vy=covariance(ys,ys);
if(vx===0||vy===0)return 0;return covariance(xs,ys)/Math.sqrt(vx*vy);}
