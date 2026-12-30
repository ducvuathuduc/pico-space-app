// PicoSpace Gallery core utility — pure, unit-tested.
// Lead = pitch * starts; lead angle tan = lead / (pi * pitch diameter).
export const threadLeadMm = (pitchMm, starts=1) => pitchMm*starts;
export const leadAngleDeg = (pitchMm, pitchDiaMm, starts=1) =>
  Math.atan(threadLeadMm(pitchMm,starts)/(Math.PI*pitchDiaMm))*180/Math.PI;
// Approximate efficiency of a square thread with friction coefficient mu.
export const squareThreadEfficiency = (leadAngleDegrees, mu) => {
  const l=leadAngleDegrees*Math.PI/180, phi=Math.atan(mu);
  return Math.tan(l)/Math.tan(l+phi);
};
