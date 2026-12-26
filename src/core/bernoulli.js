// PicoSpace Gallery core utility — pure, unit-tested.
// Bernoulli pressure-velocity relation.
export const dynamicPressure=(rho,speed)=>0.5*rho*speed*speed;
export const speedFromPressureDiff=(deltaPa,rho)=>Math.sqrt(2*deltaPa/rho);
export const pressureAtSpeed=(p1,rho,v1,v2)=>p1+0.5*rho*(v1*v1-v2*v2);
