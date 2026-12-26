// PicoSpace Gallery core utility — pure, unit-tested.
// Density, mass and volume relations.
export const density=(mass,volume)=>mass/volume;
export const massFromDensity=(d,volume)=>d*volume;
export const volumeFromDensity=(mass,d)=>mass/d;
export const specificGravity=(d)=>d/1000;
export const floatsInWater=(d)=>d<1000;
