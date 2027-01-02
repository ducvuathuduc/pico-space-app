// PicoSpace Gallery core utility — pure, unit-tested.
// Stokes-Einstein D=kB*T/(6*pi*eta*r) for a spherical particle in a viscous fluid.
export const stokesEinsteinD=(t,eta,r)=>1.380649e-23*t/(6*Math.PI*eta*r);
export const particleRadiusFromD=(t,eta,d)=>1.380649e-23*t/(6*Math.PI*eta*d);
