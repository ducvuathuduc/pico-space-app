// PicoSpace Gallery core utility — pure, unit-tested.
// Beer-Lambert transmittance through tinted glass / fog volume.
export function transmittance(absorptionCoeff,distance){return Math.exp(-absorptionCoeff*distance);}
export function absorbance(transmittanceValue){return -Math.log10(transmittanceValue);}
export function thicknessForTransmittance(target,absorptionCoeff){return -Math.log(target)/absorptionCoeff;}
