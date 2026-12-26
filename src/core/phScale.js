// PicoSpace Gallery core utility — pure, unit-tested.
// pH scale conversions and categories.
export const phFromH=(h)=>-Math.log10(h);
export const hFromPh=(ph)=>10**(-ph);
export const phCategory=(ph)=>ph<7?'acidic':ph>7?'alkaline':'neutral';
export const phDifferenceFactor=(a,b)=>10**Math.abs(a-b);
