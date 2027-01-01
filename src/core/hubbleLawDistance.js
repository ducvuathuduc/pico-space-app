// PicoSpace Gallery core utility — pure, unit-tested.
// v = H0 d for low-redshift galaxies; Hubble time 1/H0 as an age scale.
export const SPEED_OF_LIGHT_KM_S=299792.458;
export const recessionVelocityKmS=(distanceMpc,h0=70)=>h0*distanceMpc;
export const hubbleDistanceMpc=(velocityKmS,h0=70)=>velocityKmS/h0;
export const redshiftApprox=(velocityKmS)=>velocityKmS/SPEED_OF_LIGHT_KM_S;
export const hubbleTimeGyr=(h0=70)=>977.79222168/h0;
