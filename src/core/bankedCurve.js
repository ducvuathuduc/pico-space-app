// PicoSpace Gallery core utility — pure, unit-tested.
// Frictionless banked curve: tan(theta) = v^2 / (r g).
export const G=9.81;
export const designSpeedMs=(radiusM,bankAngleDeg)=>
  Math.sqrt(radiusM*G*Math.tan(bankAngleDeg*Math.PI/180));
export const bankAngleDeg=(speedMs,radiusM)=>
  Math.atan(speedMs*speedMs/(radiusM*G))*180/Math.PI;
export const designSpeedKmh=(radiusM,bankAngleDeg)=>designSpeedMs(radiusM,bankAngleDeg)*3.6;
