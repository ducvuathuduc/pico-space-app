// PicoSpace Gallery core utility — pure, unit-tested.
// Open belt drive: speed ratio, belt length and belt speed.
export const drivenRpm = (driverRpm, driverDiameter, drivenDiameter) =>
  driverRpm * driverDiameter / drivenDiameter;
export const beltLength = (centreDistance, bigDiameter, smallDiameter) =>
  2 * centreDistance + Math.PI * (bigDiameter + smallDiameter) / 2 +
  (bigDiameter - smallDiameter) ** 2 / (4 * centreDistance);
export const beltSpeedMs = (diameterMm, rpm) => Math.PI * diameterMm * rpm / 60000;
export const torqueRatio = (driverDiameter, drivenDiameter) => drivenDiameter / driverDiameter;
