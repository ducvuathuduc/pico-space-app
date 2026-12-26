// PicoSpace Gallery core utility — pure, unit-tested.
// Inclined plane force components and friction.
export const inclineParallelForce=(massKg,deg,g=9.80665)=>massKg*g*Math.sin(deg*Math.PI/180);
export const inclineNormalForce=(massKg,deg,g=9.80665)=>massKg*g*Math.cos(deg*Math.PI/180);
export const maxStaticFriction=(mu,normalN)=>mu*normalN;
export const slidesDown=(mu,deg)=>Math.tan(deg*Math.PI/180)>mu;
