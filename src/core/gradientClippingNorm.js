// PicoSpace Gallery core utility — pure, unit-tested.
// Global-norm clipping scale=min(1,maxNorm/norm); clipped norm after scaling.
export const clipScale=(norm,maxNorm)=>Math.min(1,maxNorm/norm);
export const clippedNorm=(norm,maxNorm)=>norm*clipScale(norm,maxNorm);
