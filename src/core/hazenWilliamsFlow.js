// PicoSpace Gallery core utility — pure, unit-tested.
// Hazen-Williams head loss (SI): hf = 10.67 L Q^1.852 / (C^1.852 d^4.87).
export const hazenWilliamsHeadLossM = (lengthM, flowM3s, coeffC, diameterM) =>
  10.67*lengthM*Math.pow(flowM3s,1.852)/(Math.pow(coeffC,1.852)*Math.pow(diameterM,4.87));
// Invert for flow given head loss.
export const hazenWilliamsFlowM3s = (lengthM, headLossM, coeffC, diameterM) =>
  Math.pow(headLossM*Math.pow(coeffC,1.852)*Math.pow(diameterM,4.87)/(10.67*lengthM),1/1.852);
