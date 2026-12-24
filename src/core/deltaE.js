// PicoSpace Gallery core utility — pure, unit-tested.
// CIE76 Delta E over CIELAB, for matching exhibit accent colours.
export function rgbToLab(r,g,b){const lin=v=>{v/=255;return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4;};
const R=lin(r),G=lin(g),B=lin(b);
let x=(R*0.4124+G*0.3576+B*0.1805)/0.95047,y=R*0.2126+G*0.7152+B*0.0722,z=(R*0.0193+G*0.1192+B*0.9505)/1.08883;
const f=t=>t>0.008856?Math.cbrt(t):7.787*t+16/116;x=f(x);y=f(y);z=f(z);
return {l:116*y-16,a:500*(x-y),b:200*(y-z)};}
export function deltaE(lab1,lab2){return Math.hypot(lab1.l-lab2.l,lab1.a-lab2.a,lab1.b-lab2.b);}
export function isPerceptiblyDifferent(rgb1,rgb2,threshold=2.3){return deltaE(rgbToLab(...rgb1),rgbToLab(...rgb2))>threshold;}
