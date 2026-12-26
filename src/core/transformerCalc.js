// PicoSpace Gallery core utility — pure, unit-tested.
// Transformer turns ratio and secondary values.
export const turnsRatio=(primaryTurns,secondaryTurns)=>secondaryTurns/primaryTurns;
export const secondaryVoltage=(primaryV,ratio)=>primaryV*ratio;
export const secondaryCurrent=(primaryI,ratio)=>primaryI/ratio;
export const reflectedImpedance=(loadOhms,ratio)=>loadOhms/(ratio*ratio);
