// PicoSpace Gallery core utility — pure, unit-tested.
// deltaG = deltaH - T*deltaS; K = exp(-deltaG/(R T)).
export const GAS_CONSTANT=8.314462618;
export const deltaGKj=(deltaHKj,temperatureK,deltaSKjPerK)=>
  deltaHKj-temperatureK*deltaSKjPerK;
export const equilibriumConstant=(deltaGKjValue,temperatureK)=>
  Math.exp(-deltaGKjValue*1000/(GAS_CONSTANT*temperatureK));
export const isSpontaneous=(deltaGKjValue)=>deltaGKjValue<0;
