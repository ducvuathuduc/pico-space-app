// PicoSpace Gallery core utility — pure, unit-tested.
// Ballistic arc preview for thrown/teleport markers.
export function projectilePosition(v0,angleRad,t,g=9.81){return{x:v0*Math.cos(angleRad)*t,y:v0*Math.sin(angleRad)*t-0.5*g*t*t};}
export function projectileRange(v0,angleRad,g=9.81){return v0*v0*Math.sin(2*angleRad)/g;}
export function projectileApex(v0,angleRad,g=9.81){const vy=v0*Math.sin(angleRad);return vy*vy/(2*g);}
export function projectileFlightTime(v0,angleRad,g=9.81){return 2*v0*Math.sin(angleRad)/g;}
