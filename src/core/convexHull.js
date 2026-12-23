// PicoSpace Gallery core utility — pure, unit-tested.
// Andrew monotonic chain convex hull, CCW, no repeated endpoint.
export function convexHull(points){const pts=[...points].sort((a,b)=>a.x-b.x||a.y-b.y);
if(pts.length<3)return pts;const cross=(o,a,b)=>(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x);
const build=(seq)=>{const h=[];for(const p of seq){while(h.length>=2&&cross(h[h.length-2],h[h.length-1],p)<=0)h.pop();h.push(p);}return h;};
const lower=build(pts),upper=build([...pts].reverse());lower.pop();upper.pop();return lower.concat(upper);}
export function hullArea(points){const h=convexHull(points);let s=0;for(let i=0;i<h.length;i++){const a=h[i],b=h[(i+1)%h.length];s+=a.x*b.y-b.x*a.y;}return Math.abs(s)/2;}
