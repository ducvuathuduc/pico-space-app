// PicoSpace Gallery core utility — pure, unit-tested.
// Underdamped spring wobble after an exhibit is tapped.
export function dampedValue(amplitude,damping,angularFreq,t,phase=0){return amplitude*Math.exp(-damping*t)*Math.cos(angularFreq*t+phase);}
export function dampingRatio(c,k,m){return c/(2*Math.sqrt(k*m));}
export function isUnderdamped(c,k,m){return dampingRatio(c,k,m)<1;}
