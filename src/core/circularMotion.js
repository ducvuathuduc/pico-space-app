// PicoSpace Gallery core utility — pure, unit-tested.
// Centripetal acceleration/force and angular speed.
export const centripetalAccel=(speed,radiusM)=>speed*speed/radiusM;
export const centripetalForce=(massKg,speed,radiusM)=>massKg*centripetalAccel(speed,radiusM);
export const angularSpeed=(rpm)=>rpm*2*Math.PI/60;
export const tangentialSpeed=(omega,radiusM)=>omega*radiusM;
