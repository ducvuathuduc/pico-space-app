// PicoSpace Gallery core utility — pure, unit-tested.
// Small-angle pendulum period and swing angle decay.
export function pendulumPeriod(lengthM,g=9.81){return 2*Math.PI*Math.sqrt(lengthM/g);}
export function pendulumFrequency(lengthM,g=9.81){return 1/pendulumPeriod(lengthM,g);}
export function pendulumAngle(amplitude,lengthM,t,g=9.81){return amplitude*Math.cos(2*Math.PI*pendulumFrequency(lengthM,g)*t);}
