// PicoSpace Gallery core utility — pure, unit-tested.
// Motor shaft power, three-phase input and slip.
export const efficiency = (outputW, inputW) => outputW / inputW;
export const shaftPowerW = (torqueNm, rpm) => torqueNm * 2 * Math.PI * rpm / 60;
export const torqueFromPowerNm = (powerW, rpm) => powerW * 60 / (2 * Math.PI * rpm);
export const threePhaseInputW = (lineVoltage, lineCurrent, powerFactor) =>
  Math.sqrt(3) * lineVoltage * lineCurrent * powerFactor;
export const slip = (synchronousRpm, rotorRpm) => (synchronousRpm - rotorRpm) / synchronousRpm;
