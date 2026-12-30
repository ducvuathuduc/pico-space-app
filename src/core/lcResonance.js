// PicoSpace Gallery core utility — pure, unit-tested.
// LC resonant frequency f0 = 1/(2 pi sqrt(LC)); series RLC Q and bandwidth.
export const lcResonantHz = (inductanceH, capacitanceF) =>
  1/(2*Math.PI*Math.sqrt(inductanceH*capacitanceF));
export const seriesQ = (inductanceH, capacitanceF, resistanceOhm) =>
  Math.sqrt(inductanceH/capacitanceF)/resistanceOhm;
export const bandwidthHz = (resonantHz, q) => resonantHz/q;
export const characteristicImpedanceOhm = (inductanceH, capacitanceF) =>
  Math.sqrt(inductanceH/capacitanceF);
