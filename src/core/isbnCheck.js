// PicoSpace Gallery core utility — pure, unit-tested.
// ISBN validation for book exhibits in the catalogue.
const clean=s=>String(s).replace(/[\s-]/g,'').toUpperCase();
export function isValidIsbn13(s){const d=clean(s);if(!/^\d{13}$/.test(d))return false;
let sum=0;for(let i=0;i<13;i++)sum+=Number(d[i])*(i%2?3:1);return sum%10===0;}
export function isValidIsbn10(s){const d=clean(s);if(!/^\d{9}[\dX]$/.test(d))return false;
let sum=0;for(let i=0;i<10;i++)sum+=(d[i]==='X'?10:Number(d[i]))*(10-i);return sum%11===0;}
export function isValidIsbn(s){return isValidIsbn13(s)||isValidIsbn10(s);}
export function isbn13CheckDigit(first12){let sum=0;for(let i=0;i<12;i++)sum+=Number(first12[i])*(i%2?3:1);return String((10-sum%10)%10);}
