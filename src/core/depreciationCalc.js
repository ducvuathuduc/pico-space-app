// PicoSpace Gallery core utility — pure, unit-tested.
export const straightLineAnnual = (cost, salvage, years) => (cost - salvage) / years;
export const straightLineBookValue = (cost, salvage, years, afterYears) =>
  Math.max(salvage, cost - straightLineAnnual(cost, salvage, years) * afterYears);
// Double-declining balance book value, floored at salvage.
export const decliningBookValue = (cost, salvage, years, afterYears) =>
  Math.max(salvage, cost * (1 - 2 / years) ** afterYears);
export const accumulatedDepreciation = (cost, bookValue) => cost - bookValue;
