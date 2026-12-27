// PicoSpace Gallery core utility — pure, unit-tested.
// Roof pitch from rise over run (same length units).
export const pitchPercent = (rise, run) => rise / run * 100;
export const pitchDegrees = (rise, run) => Math.atan2(rise, run) * 180 / Math.PI;
export const pitchPer12 = (rise, run) => rise / run * 12;
export const rafterLength = (rise, run) => Math.hypot(rise, run);
export const riseFromPitchDegrees = (degrees, run) => Math.tan(degrees * Math.PI / 180) * run;
