// PicoSpace Gallery core utility — pure, unit-tested.
// Buoyant force and submerged fraction.
export const buoyantForce=(fluidDensity,submergedVolumeM3,g=9.80665)=>fluidDensity*submergedVolumeM3*g;
export const submergedFraction=(objectDensity,fluidDensity)=>Math.min(1,objectDensity/fluidDensity);
export const displacedMass=(fluidDensity,volumeM3)=>fluidDensity*volumeM3;
