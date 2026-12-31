// PicoSpace Gallery core utility — pure, unit-tested.
// L = I*omega, rotational KE = 1/2 I omega^2, torque = I*alpha.
export const angularMomentum=(inertia,omega)=>inertia*omega;
export const rotationalKineticEnergy=(inertia,omega)=>0.5*inertia*omega*omega;
export const torqueFromAngularAcceleration=(inertia,alpha)=>inertia*alpha;
export const omegaFromAngularMomentum=(momentum,inertia)=>momentum/inertia;
