// PicoSpace Gallery core utility — pure, unit-tested.
export function batteryWarn(pct){return pct<=10?'critical':pct<=25?'low':'ok';}
