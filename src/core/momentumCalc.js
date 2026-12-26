// PicoSpace Gallery core utility — pure, unit-tested.
// Momentum, impulse and inelastic collisions.
export const momentum=(massKg,speed)=>massKg*speed;
export const impulse=(forceN,seconds)=>forceN*seconds;
export const inelasticVelocity=(m1,v1,m2,v2)=>(m1*v1+m2*v2)/(m1+m2);
export const velocityFromMomentum=(p,massKg)=>p/massKg;
