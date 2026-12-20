// PicoSpace Gallery core utility — pure, unit-tested.
export function vignetteStrength(accel,full=3){return Math.min(1,Math.max(0,Math.abs(accel)/full));}
