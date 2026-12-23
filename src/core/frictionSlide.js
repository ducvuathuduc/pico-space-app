// PicoSpace Gallery core utility — pure, unit-tested.
// Coulomb friction: how far a pushed pedestal slides.
export function slideDistance(speed,mu,g=9.81){return mu<=0?Infinity:speed*speed/(2*mu*g);}
export function slideStopTime(speed,mu,g=9.81){return mu<=0?Infinity:speed/(mu*g);}
export function slideSpeedAfter(speed,mu,distance,g=9.81){return Math.sqrt(Math.max(0,speed*speed-2*mu*g*distance));}
