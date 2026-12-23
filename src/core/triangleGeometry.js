// PicoSpace Gallery core utility — pure, unit-tested.
// Triangle measurements for exhibit footprint planning.
export function triangleArea(a,b,c){return Math.abs((b.x-a.x)*(c.y-a.y)-(c.x-a.x)*(b.y-a.y))/2;}
export function triangleCentroid(a,b,c){return{x:(a.x+b.x+c.x)/3,y:(a.y+b.y+c.y)/3};}
export function trianglePerimeter(a,b,c){const d=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);return d(a,b)+d(b,c)+d(c,a);}
export function isRightTriangle(a,b,c,eps=1e-9){const s=[a,b,c].map((p,i,arr)=>{const q=arr[(i+1)%3];return (p.x-q.x)**2+(p.y-q.y)**2;}).sort((x,y)=>x-y);return Math.abs(s[0]+s[1]-s[2])<eps;}
