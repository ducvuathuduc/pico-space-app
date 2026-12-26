// PicoSpace Gallery core utility — pure, unit-tested.
// Diffraction grating angles and maximum order.
export const gratingAngleDeg=(wavelengthM,grooveSpacingM,order=1)=>Math.asin(order*wavelengthM/grooveSpacingM)*180/Math.PI;
export const maxOrder=(wavelengthM,grooveSpacingM)=>Math.floor(grooveSpacingM/wavelengthM);
export const grooveSpacing=(linesPerMm)=>1/(linesPerMm*1000);
