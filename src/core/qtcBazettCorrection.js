// PicoSpace Gallery core utility — pure, unit-tested.
// Heart-rate correction of the ECG QT interval: Bazett QT/sqrt(RR),
 // Fridericia QT/RR^(1/3); RR in seconds, QT in milliseconds.
export const rrIntervalSeconds=(heartRateBpm)=>60/heartRateBpm;
export const qtcBazettMs=(qtMs,rrSeconds)=>qtMs/Math.sqrt(rrSeconds);
export const qtcFridericiaMs=(qtMs,rrSeconds)=>qtMs/rrSeconds**(1/3);
