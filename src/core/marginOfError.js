// PicoSpace Gallery core utility — pure, unit-tested.
export const marginOfError = (proportion, n, z = 1.96) =>
  z * Math.sqrt((proportion * (1 - proportion)) / n);
export const confidenceInterval = (proportion, n, z = 1.96) => {
  const moe = marginOfError(proportion, n, z);
  return { low: Math.max(0, proportion - moe), high: Math.min(1, proportion + moe), moe };
};
// Sample size for a target margin of error at worst-case p = 0.5.
export const requiredSample = (targetMoe, z = 1.96) =>
  Math.ceil((z ** 2 * 0.25) / targetMoe ** 2);
