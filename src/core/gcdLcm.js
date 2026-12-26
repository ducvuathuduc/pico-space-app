// PicoSpace Gallery core utility — pure, unit-tested.
// Greatest common divisor and least common multiple.
export const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
export const lcm=(a,b)=>Math.abs(a*b)/gcd(a,b);
export const areCoprime=(a,b)=>gcd(a,b)===1;
export const gcdMany=(ns)=>ns.reduce((a,b)=>gcd(a,b));
