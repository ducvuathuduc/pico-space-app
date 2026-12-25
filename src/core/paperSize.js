// PicoSpace Gallery core utility — pure, unit-tested.
// ISO A-series paper dimensions.
export function aSeries(n){let w=841,h=1189;for(let i=0;i<n;i++){[w,h]=[Math.floor(h/2),w];}return{widthMm:w,heightMm:h};}
export const a4AreaM2=()=>0.210*0.297;
