// PicoSpace Gallery core utility — pure, unit-tested.
// Capacitor reactive power to lift pf1 to pf2 at active power P:
// Qc = P (tan phi1 - tan phi2).
export const correctionVar = (powerW, pfFrom, pfTo) => {
  const tan=(pf)=>Math.sqrt(1-pf*pf)/pf;
  return powerW*(tan(pfFrom)-tan(pfTo));
};
// Single-phase capacitance for Qc at voltage V, frequency f: C = Q/(2 pi f V^2).
export const capacitorFarads = (varNeeded, voltageV, freqHz) =>
  varNeeded/(2*Math.PI*freqHz*voltageV*voltageV);
