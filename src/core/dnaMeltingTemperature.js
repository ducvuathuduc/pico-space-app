// PicoSpace Gallery core utility — pure, unit-tested.
// Primer melting estimates from base counts: Wallace rule for short oligos,
 // basic formula 64.9 + 41*(#GC - 16.4)/N for longer ones.
export const gcContentPercent=(a,t,g,c)=>100*(g+c)/(a+t+g+c);
export const wallaceMeltingTempC=(a,t,g,c)=>2*(a+t)+4*(g+c);
export const basicMeltingTempC=(a,t,g,c)=>64.9+41*((g+c)-16.4)/(a+t+g+c);
