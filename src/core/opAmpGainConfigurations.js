// PicoSpace Gallery core utility — pure, unit-tested.
// Ideal op-amp closed-loop gains; output saturates at the supply rails.
export const invertingGain=(rfOhm,rinOhm)=>-rfOhm/rinOhm;
export const nonInvertingGain=(rfOhm,rinOhm)=>1+rfOhm/rinOhm;
export const gainDb=(gain)=>20*Math.log10(Math.abs(gain));
export const clampedOutputVoltage=(idealOutputV,saturationV)=>
  Math.max(-saturationV,Math.min(saturationV,idealOutputV));
