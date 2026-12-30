// PicoSpace Gallery core utility — pure, unit-tested.
// EAN-13: weights 1,3 alternating from the left over the first 12 digits.
export const ean13CheckDigit = (first12) => {
  const s=String(first12);
  if(!/^\d{12}$/.test(s)) throw new RangeError('need exactly 12 digits');
  let sum=0;
  for(let i=0;i<12;i++) sum+=Number(s[i])*(i%2===0?1:3);
  return (10-(sum%10))%10;
};
export const isValidEan13 = (code) => {
  const s=String(code);
  return /^\d{13}$/.test(s)&&ean13CheckDigit(s.slice(0,12))===Number(s[12]);
};
