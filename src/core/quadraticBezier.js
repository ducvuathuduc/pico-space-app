// PicoSpace Gallery core utility — pure, unit-tested.
// Quadratic Bezier evaluation for curved guided-tour camera paths.
export function quadraticPoint(p0,p1,p2,t){const u=1-t;return{x:u*u*p0.x+2*u*t*p1.x+t*t*p2.x,y:u*u*p0.y+2*u*t*p1.y+t*t*p2.y};}
export function quadraticTangent(p0,p1,p2,t){return{x:2*(1-t)*(p1.x-p0.x)+2*t*(p2.x-p1.x),y:2*(1-t)*(p1.y-p0.y)+2*t*(p2.y-p1.y)};}
export function quadraticLength(p0,p1,p2,steps=32){let L=0,prev=quadraticPoint(p0,p1,p2,0);for(let i=1;i<=steps;i++){const p=quadraticPoint(p0,p1,p2,i/steps);L+=Math.hypot(p.x-prev.x,p.y-prev.y);prev=p;}return L;}
