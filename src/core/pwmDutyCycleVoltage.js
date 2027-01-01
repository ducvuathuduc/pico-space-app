// PicoSpace Gallery core utility — pure, unit-tested.
// PWM average is D * Vsupply; RMS is Vsupply * sqrt(D) (heating equivalent).
export const pwmAverageVoltage=(supplyV,dutyCycle)=>supplyV*dutyCycle;
export const pwmRmsVoltage=(supplyV,dutyCycle)=>supplyV*Math.sqrt(dutyCycle);
export const dutyCycleForVoltage=(targetV,supplyV)=>targetV/supplyV;
