// PicoSpace Gallery core utility — pure, unit-tested.
// Logistic curve P(t) = K / (1 + ((K-P0)/P0) e^(-r t)).
export const populationAt=(t,carryingCapacity,growthRate,initial)=>
  carryingCapacity/(1+((carryingCapacity-initial)/initial)*Math.exp(-growthRate*t));
export const inflectionTime=(carryingCapacity,growthRate,initial)=>
  Math.log((carryingCapacity-initial)/initial)/growthRate;
export const maxGrowthRate=(carryingCapacity,growthRate)=>
  growthRate*carryingCapacity/4;
