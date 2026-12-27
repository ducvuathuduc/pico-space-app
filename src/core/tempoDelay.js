// PicoSpace Gallery core utility — pure, unit-tested.
// Beat / note durations in milliseconds from tempo (BPM, quarter-note beats).
export const quarterMs = (bpm) => 60000 / bpm;
export const eighthMs = (bpm) => quarterMs(bpm) / 2;
export const dottedEighthMs = (bpm) => quarterMs(bpm) * 0.75;
export const tripletEighthMs = (bpm) => quarterMs(bpm) / 3;
export const barMs = (bpm, beatsPerBar = 4) => quarterMs(bpm) * beatsPerBar;
export const bpmFromQuarterMs = (ms) => 60000 / ms;
