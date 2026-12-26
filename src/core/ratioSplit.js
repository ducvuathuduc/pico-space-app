// PicoSpace Gallery core utility — pure, unit-tested.
// Splitting amounts by ratio and simplifying ratios.
const gcd=(a,b)=>b===0?a:gcd(b,a%b);
export const splitByRatio=(total,ratios)=>{const s=ratios.reduce((a,b)=>a+b,0);return ratios.map(r=>total*r/s);};
export const simplifyRatio=(ratios)=>{const g=ratios.reduce((a,b)=>gcd(a,b));return ratios.map(r=>r/g);};
export const ratioShare=(total,part,ratios)=>splitByRatio(total,ratios)[part];
