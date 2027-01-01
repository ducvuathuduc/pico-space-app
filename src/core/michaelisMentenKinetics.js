// PicoSpace Gallery core utility — pure, unit-tested.
// Enzyme rate v = Vmax [S] / (Km + [S]); Lineweaver-Burk is its reciprocal form.
export const michaelisMentenRate=(vmax,km,substrate)=>vmax*substrate/(km+substrate);
export const substrateForRateFraction=(km,fraction)=>km*fraction/(1-fraction);
export const lineweaverBurkInverseRate=(vmax,km,substrate)=>
  (km/vmax)*(1/substrate)+1/vmax;
