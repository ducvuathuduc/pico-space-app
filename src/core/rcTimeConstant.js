// PicoSpace Gallery core utility — pure, unit-tested.
// RC time constant and capacitor charging curve.
export const rcTau=(ohms,farads)=>ohms*farads;
export const chargeVoltage=(vSupply,seconds,tau)=>vSupply*(1-Math.exp(-seconds/tau));
export const dischargeVoltage=(v0,seconds,tau)=>v0*Math.exp(-seconds/tau);
export const timeToChargeFraction=(fraction,tau)=>-tau*Math.log(1-fraction);
