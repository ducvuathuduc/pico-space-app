// PicoSpace Gallery core utility — pure, unit-tested.
// Annual parallax p (arcsec) gives distance d = 1/p parsecs by definition.
export const LIGHT_YEARS_PER_PARSEC=3.261563777;
export const parallaxDistancePc=(parallaxArcsec)=>1/parallaxArcsec;
export const parallaxDistanceFromMas=(parallaxMas)=>1000/parallaxMas;
export const parsecsToLightYears=(pc)=>pc*LIGHT_YEARS_PER_PARSEC;
export const distanceModulusMag=(distancePc)=>5*Math.log10(distancePc/10);
