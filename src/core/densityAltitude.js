// PicoSpace Gallery core utility — pure, unit-tested.
// ISA temperature (degC) at pressure altitude (feet): 15C at sea level, -1.98C/1000ft.
export const isaTempC = (pressureAltFt) => 15 - 1.98 * (pressureAltFt / 1000);
// Rule of thumb: density altitude rises ~120 ft per degC above ISA.
export const densityAltitudeFt = (pressureAltFt, oatC) =>
  pressureAltFt + 120 * (oatC - isaTempC(pressureAltFt));
export const performanceWarning = (densityAltFt) =>
  densityAltFt >= 8000 ? 'high' : densityAltFt >= 5000 ? 'caution' : 'normal';
