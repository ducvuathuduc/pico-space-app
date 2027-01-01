// PicoSpace Gallery core utility — pure, unit-tested.
// Distortion-energy (von Mises) equivalent stress for ductile yielding.
export const vonMisesPlaneStress=(sigmaX,sigmaY,tauXY)=>
  Math.sqrt(sigmaX**2-sigmaX*sigmaY+sigmaY**2+3*tauXY**2);
export const vonMisesPrincipal=(s1,s2,s3)=>
  Math.sqrt(0.5*((s1-s2)**2+(s2-s3)**2+(s3-s1)**2));
export const yieldSafetyFactor=(yieldStrength,equivalentStress)=>yieldStrength/equivalentStress;
