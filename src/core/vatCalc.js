// PicoSpace Gallery core utility — pure, unit-tested.
// VAT inclusive/exclusive conversion.
export const addVat=(net,pct)=>Math.round(net*(1+pct/100)*100)/100;
export const removeVat=(gross,pct)=>Math.round(gross/(1+pct/100)*100)/100;
export const vatPart=(gross,pct)=>gross-removeVat(gross,pct);
