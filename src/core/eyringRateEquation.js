// PicoSpace Gallery core utility — pure, unit-tested.
// Eyring: k=(kB*T/h)*exp(-dG/(R*T)); activation free energy from rate.
export const eyringRate=(dg,t)=>(1.380649e-23*t/6.62607015e-34)*Math.exp(-dg/(8.314462618*t));
export const eyringDeltaG=(k,t)=>-8.314462618*t*Math.log(k*6.62607015e-34/(1.380649e-23*t));
