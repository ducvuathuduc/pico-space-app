// PicoSpace Gallery core utility — pure, unit-tested.
// Cooling tower: range = hot in - cold out; approach = cold out - wet bulb.
export const towerRangeC = (hotInC, coldOutC) => hotInC-coldOutC;
export const towerApproachC = (coldOutC, wetBulbC) => coldOutC-wetBulbC;
// Effectiveness = range / (range + approach) as a fraction.
export const towerEffectiveness = (hotInC, coldOutC, wetBulbC) => {
  const range=towerRangeC(hotInC,coldOutC);
  return range/(hotInC-wetBulbC);
};
// Heat rejected Q = m cp range (kW with kg/s and cp kJ/kgK).
export const towerHeatKw = (flowKgs, rangeC, cpKjKgK=4.186) => flowKgs*cpKjKgK*rangeC;
