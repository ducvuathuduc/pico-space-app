// PicoSpace Gallery core utility — pure, unit-tested.
// Pythagorean theorem helpers.
export const hypotenuse=(a,b)=>Math.hypot(a,b);
export const legLength=(hyp,leg)=>Math.sqrt(Math.max(0,hyp*hyp-leg*leg));
export const isRightTriangle=(a,b,c)=>{const s=[a,b,c].sort((x,y)=>x-y);return Math.abs(s[0]**2+s[1]**2-s[2]**2)<1e-9;};
