// PicoSpace Gallery core utility — pure, unit-tested.
// Line slope, intercept and evaluation.
export const slope=(x1,y1,x2,y2)=>(y2-y1)/(x2-x1);
export const intercept=(x,y,m)=>y-m*x;
export const yAt=(m,b,x)=>m*x+b;
export const xAt=(m,b,y)=>(y-b)/m;
export const areParallel=(m1,m2)=>m1===m2;
export const arePerpendicular=(m1,m2)=>Math.abs(m1*m2+1)<1e-12;
