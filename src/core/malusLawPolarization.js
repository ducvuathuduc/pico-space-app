// PicoSpace Gallery core utility — pure, unit-tested.
// Polarized light through an analyser: I = I0 cos^2(theta).
export const malusIntensity=(i0,angleDeg)=>i0*Math.cos(angleDeg*Math.PI/180)**2;
export const unpolarizedThroughPolarizer=(i0)=>i0/2;
export const angleFromIntensityRatioDeg=(ratio)=>Math.acos(Math.sqrt(ratio))*180/Math.PI;
