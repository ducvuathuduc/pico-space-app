// PicoSpace Gallery core utility — pure, unit-tested.
// Luhn checksum for validating ticket / membership card numbers client-side.
export function luhnValid(number){const d=String(number).replace(/[\s-]/g,'');if(!/^\d{2,}$/.test(d))return false;
let sum=0;for(let i=0;i<d.length;i++){let v=Number(d[d.length-1-i]);if(i%2===1){v*=2;if(v>9)v-=9;}sum+=v;}return sum%10===0;}
export function luhnCheckDigit(prefix){for(let c=0;c<=9;c++)if(luhnValid(String(prefix)+c))return String(c);throw new Error('unreachable');}
export function maskCard(number){const d=String(number).replace(/\D/g,'');return d.length<=4?d:'*'.repeat(d.length-4)+d.slice(-4);}
