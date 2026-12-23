// PicoSpace Gallery core utility — pure, unit-tested.
// Pointy-top axial hex coordinates for gallery floor tiling.
export function axialToPixel(q,r,size){return{x:size*Math.sqrt(3)*(q+r/2),y:size*1.5*r};}
export function axialDistance(a,b){const dq=a.q-b.q,dr=a.r-b.r;return (Math.abs(dq)+Math.abs(dr)+Math.abs(dq+dr))/2;}
export function axialNeighbors(q,r){return [[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]].map(([dq,dr])=>({q:q+dq,r:r+dr}));}
export function axialRound(q,r){const s=-q-r;let rq=Math.round(q),rr=Math.round(r),rs=Math.round(s);
const dq=Math.abs(rq-q),dr=Math.abs(rr-r),ds=Math.abs(rs-s);
if(dq>dr&&dq>ds)rq=-rr-rs;else if(dr>ds)rr=-rq-rs;return{q:rq,r:rr};}
