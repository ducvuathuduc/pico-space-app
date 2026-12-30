// PicoSpace Gallery core utility — pure, unit-tested.
// Wet Bulb Globe Temperature: outdoor (solar) and indoor weightings.
export const wbgtOutdoorC = (naturalWetBulbC, globeC, dryBulbC) =>
  0.7*naturalWetBulbC+0.2*globeC+0.1*dryBulbC;
export const wbgtIndoorC = (naturalWetBulbC, globeC) =>
  0.7*naturalWetBulbC+0.3*globeC;
// Simplified work/rest guidance flag from WBGT (screening only, not medical advice).
export const wbgtRiskBand = (wbgtC) =>
  wbgtC<26?'low':wbgtC<28?'moderate':wbgtC<30?'high':wbgtC<32?'very-high':'extreme';
