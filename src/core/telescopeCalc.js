// PicoSpace Gallery core utility — pure, unit-tested.
// Telescope magnification and focal ratio.
export const magnification=(scopeFocalMm,eyepieceMm)=>scopeFocalMm/eyepieceMm;
export const focalRatio=(focalMm,apertureMm)=>focalMm/apertureMm;
export const maxUsefulMag=apertureMm=>apertureMm*2;
