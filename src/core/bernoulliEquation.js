// PicoSpace Gallery core utility — pure, unit-tested.
// p + 1/2 rho v^2 + rho g h = constant along a streamline.
export const G=9.81;
export const pressureAtPoint2=(p1Pa,density,v1,v2,h1M=0,h2M=0)=>
  p1Pa+0.5*density*(v1*v1-v2*v2)+density*G*(h1M-h2M);
export const dynamicPressurePa=(density,velocity)=>
  0.5*density*velocity*velocity;
export const totalPressurePa=(staticPa,density,velocity)=>
  staticPa+dynamicPressurePa(density,velocity);
