// PicoSpace Gallery core utility — pure, unit-tested.
// Maximum detection range from the radar range equation:
// R^4 = Pt G^2 lambda^2 sigma / ((4 pi)^3 Pmin).
export const radarMaxRangeM = ({ txPowerW, antennaGain, wavelengthM,
  crossSectionM2, minDetectableW }) => (
  (txPowerW * antennaGain ** 2 * wavelengthM ** 2 * crossSectionM2) /
  ((4 * Math.PI) ** 3 * minDetectableW)) ** 0.25;
// Range from two-way echo time in seconds.
export const rangeFromEchoSeconds = (seconds) => (299792458 * seconds) / 2;
export const echoSecondsForRange = (rangeM) => (2 * rangeM) / 299792458;
// Doppler shift in Hz for radial velocity (positive closing).
export const radarDopplerHz = (radialVelocityMs, wavelengthM) =>
  (2 * radialVelocityMs) / wavelengthM;
