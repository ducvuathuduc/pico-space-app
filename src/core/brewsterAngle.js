// PicoSpace Gallery core utility — pure, unit-tested.
// Reflected light is fully polarized at tan(thetaB) = n2 / n1; the refracted
 // ray is then perpendicular to the reflected ray.
export const brewsterAngleDeg=(n1,n2)=>Math.atan(n2/n1)*180/Math.PI;
export const refractionAngleAtBrewsterDeg=(n1,n2)=>90-brewsterAngleDeg(n1,n2);
export const indexRatioFromBrewsterDeg=(angleDeg)=>Math.tan(angleDeg*Math.PI/180);
