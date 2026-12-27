// PicoSpace Gallery core utility — pure, unit-tested.
export const brewRatio = (waterG, coffeeG) => waterG / coffeeG;
// Extraction yield % = TDS% * beverage mass / coffee dose.
export const extractionYield = (tdsPercent, beverageG, coffeeG) =>
  (tdsPercent * beverageG) / coffeeG;
export const strengthCategory = (tdsPercent) =>
  tdsPercent < 1.15 ? 'weak' : tdsPercent <= 1.45 ? 'ideal' : 'strong';
export const extractionCategory = (yieldPercent) =>
  yieldPercent < 18 ? 'under' : yieldPercent <= 22 ? 'ideal' : 'over';
