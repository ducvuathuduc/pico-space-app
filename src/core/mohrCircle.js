// PicoSpace Gallery core utility — pure, unit-tested.
// Plane-stress Mohr circle: principal stresses, max shear, principal angle.
export const principalStresses = (sx, sy, txy) => {
  const avg=(sx+sy)/2, r=Math.hypot((sx-sy)/2,txy);
  return {sigma1:avg+r, sigma2:avg-r, tauMax:r, center:avg, radius:r};
};
export const principalAngleDeg = (sx, sy, txy) =>
  0.5*Math.atan2(2*txy,sx-sy)*180/Math.PI;
// Von Mises equivalent stress for plane stress.
export const vonMisesPlane = (sx, sy, txy) =>
  Math.sqrt(sx*sx-sx*sy+sy*sy+3*txy*txy);
