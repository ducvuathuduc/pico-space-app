// PicoSpace Gallery core utility — pure, unit-tested.
// Ideal boost: Vout/Vin = 1/(1-D); inductor ripple Vin D / (L f);
 // average input (inductor) current is Iout / (1-D) by power balance.
export const boostDutyCycle=(vinV,voutV)=>1-vinV/voutV;
export const boostVoltageGain=(dutyCycle)=>1/(1-dutyCycle);
export const boostInductorRippleA=(vinV,voutV,inductanceH,frequencyHz)=>
  vinV*boostDutyCycle(vinV,voutV)/(inductanceH*frequencyHz);
export const boostInputCurrentA=(outputCurrentA,dutyCycle)=>outputCurrentA/(1-dutyCycle);
