// PicoSpace Gallery core utility — pure, unit-tested.
// Solid/hollow circular shaft torsion: J, shear stress, angle of twist.
export const polarMomentSolid = (diameterM) => Math.PI*Math.pow(diameterM,4)/32;
export const polarMomentHollow = (outerM, innerM) =>
  Math.PI*(Math.pow(outerM,4)-Math.pow(innerM,4))/32;
// tau = T*r/J (Pa with T in N m, lengths in m).
export const torsionShearPa = (torqueNm, radiusM, polarM4) => torqueNm*radiusM/polarM4;
// phi = T*L/(G*J) radians.
export const twistAngleRad = (torqueNm, lengthM, shearModulusPa, polarM4) =>
  torqueNm*lengthM/(shearModulusPa*polarM4);
