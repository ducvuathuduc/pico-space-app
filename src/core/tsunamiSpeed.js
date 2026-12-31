// PicoSpace Gallery core utility — pure, unit-tested.
// Shallow-water wave speed c = sqrt(g * depth).
export const G=9.81;
export const shallowWaterSpeedMs=(depthM)=>Math.sqrt(G*depthM);
export const shallowWaterSpeedKmh=(depthM)=>shallowWaterSpeedMs(depthM)*3.6;
export const travelTimeHours=(distanceKm,depthM)=>
  distanceKm/shallowWaterSpeedKmh(depthM);
