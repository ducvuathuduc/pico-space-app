// PicoSpace Gallery core utility — pure, unit-tested.
// Pr=nu/alpha; Dittus-Boelter Nu=0.023*Re^0.8*Pr^n (n=0.4 heating, 0.3 cooling).
export const prandtlNumber=(nu,alpha)=>nu/alpha;
export const dittusBoelterNu=(re,pr,heating=true)=>0.023*re**0.8*pr**(heating?0.4:0.3);
