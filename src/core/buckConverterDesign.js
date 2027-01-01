// PicoSpace Gallery core utility — pure, unit-tested.
// Ideal buck: D = Vout/Vin; inductor ripple (Vin-Vout) D / (L f);
 // output ripple from capacitor charge balance, dI / (8 f C).
export const buckDutyCycle=(vinV,voutV)=>voutV/vinV;
export const buckInductorRippleA=(vinV,voutV,inductanceH,frequencyHz)=>
  (vinV-voutV)*buckDutyCycle(vinV,voutV)/(inductanceH*frequencyHz);
export const buckOutputRippleV=(rippleCurrentA,frequencyHz,capacitanceF)=>
  rippleCurrentA/(8*frequencyHz*capacitanceF);
