// PicoSpace Gallery core utility — pure, unit-tested.
// (P + a n^2/V^2)(V - n b) = n R T; a and b are gas-specific (SI units).
export const GAS_CONSTANT=8.314462618;
export const vanDerWaalsPressurePa=(moles,tempK,volumeM3,a,b)=>
  moles*GAS_CONSTANT*tempK/(volumeM3-moles*b)-a*moles*moles/(volumeM3*volumeM3);
export const compressibilityFactor=(pressurePa,volumeM3,moles,tempK)=>
  pressurePa*volumeM3/(moles*GAS_CONSTANT*tempK);
