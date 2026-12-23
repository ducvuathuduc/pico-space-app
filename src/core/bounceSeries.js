// PicoSpace Gallery core utility — pure, unit-tested.
// Geometric bounce heights for a dropped exhibit prop.
export function bounceHeights(dropHeight,restitution,count){return Array.from({length:count},(_,i)=>dropHeight*restitution**(2*(i+1)));}
export function totalBounceDistance(dropHeight,restitution){if(restitution>=1)return Infinity;const r=restitution*restitution;return dropHeight*(1+r)/(1-r);}
export function bounceSpeed(dropHeight,restitution,g=9.81){return restitution*Math.sqrt(2*g*dropHeight);}
