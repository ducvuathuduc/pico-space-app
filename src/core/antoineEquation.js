// PicoSpace Gallery core utility — pure, unit-tested.
// Antoine equation log10(P)=A-B/(C+T), P in mmHg, T in Celsius (water constants default).
export const antoinePressureMmhg=(t,a=8.07131,b=1730.63,c=233.426)=>10**(a-b/(c+t));
export const antoineTemperatureC=(p,a=8.07131,b=1730.63,c=233.426)=>b/(a-Math.log10(p))-c;
