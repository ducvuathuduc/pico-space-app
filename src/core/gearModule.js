// PicoSpace Gallery core utility — pure, unit-tested.
// Metric spur gear: module m = pitch diameter / teeth.
export const gearModuleMm = (pitchDiaMm, teeth) => pitchDiaMm/teeth;
export const pitchDiameterMm = (moduleMm, teeth) => moduleMm*teeth;
// Circular pitch p = pi*m; centre distance of a meshing pair.
export const circularPitchMm = (moduleMm) => Math.PI*moduleMm;
export const centreDistanceMm = (moduleMm, teeth1, teeth2) => moduleMm*(teeth1+teeth2)/2;
// Outside (tip) diameter for standard full-depth teeth: d + 2m.
export const tipDiameterMm = (moduleMm, teeth) => moduleMm*(teeth+2);
