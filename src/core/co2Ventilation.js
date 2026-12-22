// PicoSpace Gallery core utility — pure, unit-tested.
// Indoor CO2 mass balance for the physical gallery: steady-state level
// and the fresh-air rate needed to hold a target.
export function steadyStateCo2({ occupants, airflowLps, outdoorPpm = 420, co2PerPersonLps = 0.005 }) {
  if (airflowLps <= 0) return Infinity;
  return outdoorPpm + ((occupants * co2PerPersonLps) / airflowLps) * 1e6;
}
export function requiredAirflowLps({ occupants, targetPpm, outdoorPpm = 420, co2PerPersonLps = 0.005 }) {
  const delta = targetPpm - outdoorPpm;
  if (delta <= 0) return Infinity;
  return (occupants * co2PerPersonLps) / (delta / 1e6);
}
export function decayCo2(currentPpm, outdoorPpm, airflowLps, volumeM3, seconds) {
  const airChanges = (airflowLps / 1000 / volumeM3) * seconds;
  return outdoorPpm + (currentPpm - outdoorPpm) * Math.exp(-airChanges);
}
