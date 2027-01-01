// PicoSpace Gallery core utility — pure, unit-tested.
// TE10 mode of a rectangular guide of broad wall a: fc = c / (2a).
export const SPEED_OF_LIGHT_MS=299792458;
export const te10CutoffHz=(broadWallM)=>SPEED_OF_LIGHT_MS/(2*broadWallM);
export const cutoffWavelengthM=(broadWallM)=>2*broadWallM;
export const guideWavelengthM=(frequencyHz,broadWallM)=>{
  const fc=te10CutoffHz(broadWallM);
  return (SPEED_OF_LIGHT_MS/frequencyHz)/Math.sqrt(1-(fc/frequencyHz)**2);
};
