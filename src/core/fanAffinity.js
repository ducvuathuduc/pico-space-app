// PicoSpace Gallery core utility — pure, unit-tested.
// Fan affinity laws: flow ~ speed, pressure ~ speed^2, power ~ speed^3.
export const flowAtSpeed = (flow, speedRatio) => flow * speedRatio;
export const pressureAtSpeed = (pressure, speedRatio) => pressure * speedRatio ** 2;
export const powerAtSpeed = (power, speedRatio) => power * speedRatio ** 3;
export const speedRatioForFlow = (targetFlow, currentFlow) => targetFlow / currentFlow;
export const powerSavingFraction = (speedRatio) => 1 - speedRatio ** 3;
