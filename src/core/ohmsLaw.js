// PicoSpace Gallery core utility — pure, unit-tested.
// Ohm's law and electrical power.
export const voltage=(amps,ohms)=>amps*ohms;
export const current=(volts,ohms)=>volts/ohms;
export const resistance=(volts,amps)=>volts/amps;
export const powerW=(volts,amps)=>volts*amps;
