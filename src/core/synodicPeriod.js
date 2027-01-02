// PicoSpace Gallery core utility — pure, unit-tested.
// Synodic period: 1/S = |1/T1 - 1/T2| for two orbiting bodies.
export const synodicPeriod=(t1,t2)=>1/Math.abs(1/t1-1/t2);
export const synodicFrequency=(t1,t2)=>Math.abs(1/t1-1/t2);
