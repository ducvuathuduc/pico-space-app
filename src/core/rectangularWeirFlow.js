// PicoSpace Gallery core utility — pure, unit-tested.
// Francis formula for a rectangular weir (SI): Q = 1.838 (L - 0.2 H) H^1.5
// for end contractions; without contractions Q = 1.838 L H^1.5.
export const weirFlowM3s = (crestLengthM, headM, endContractions=true) => {
  const eff=endContractions?crestLengthM-0.2*headM:crestLengthM;
  if (eff<=0||headM<0) throw new RangeError('effective crest/head invalid');
  return 1.838*eff*Math.pow(headM,1.5);
};
// Invert (no contractions) for head given flow.
export const weirHeadM = (crestLengthM, flowM3s) =>
  Math.pow(flowM3s/(1.838*crestLengthM),2/3);
