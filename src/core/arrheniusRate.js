// PicoSpace Gallery core utility — pure, unit-tested.
// k = A exp(-Ea/(R T)); rate ratio between two temperatures.
export const GAS_CONSTANT=8.314462618;
export const rateConstant=(preExponential,activationEnergyJ,temperatureK)=>
  preExponential*Math.exp(-activationEnergyJ/(GAS_CONSTANT*temperatureK));
export const rateRatio=(activationEnergyJ,t1K,t2K)=>
  Math.exp(-activationEnergyJ/GAS_CONSTANT*(1/t2K-1/t1K));
