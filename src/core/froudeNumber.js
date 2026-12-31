// PicoSpace Gallery core utility — pure, unit-tested.
// Froude number Fr = v / sqrt(g L); displacement hull speed in knots
// is about 1.34 * sqrt(waterline length in feet).
export const G=9.81;
export const froudeNumber=(velocityMs,lengthM)=>
  velocityMs/Math.sqrt(G*lengthM);
export const hullSpeedKnots=(waterlineLengthFt)=>
  1.34*Math.sqrt(waterlineLengthFt);
export const speedForFroude=(froude,lengthM)=>froude*Math.sqrt(G*lengthM);
