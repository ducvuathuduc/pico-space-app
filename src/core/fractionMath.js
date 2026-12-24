// PicoSpace Gallery core utility — pure, unit-tested.
// Exact fractions for reducing aspect ratios / scale factors.
export function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;}
export function lcm(a,b){return a===0||b===0?0:Math.abs(a*b)/gcd(a,b);}
export function simplifyFraction(n,d){if(d===0)throw new RangeError('zero denominator');
const g=gcd(n,d)||1;const sign=d<0?-1:1;return {n:sign*n/g,d:Math.abs(d)/g};}
export function addFractions(a,b){return simplifyFraction(a.n*b.d+b.n*a.d,a.d*b.d);}
export function fractionToDecimal(f){return f.n/f.d;}
