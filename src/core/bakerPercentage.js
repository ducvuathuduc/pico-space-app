// PicoSpace Gallery core utility — pure, unit-tested.
// Baker percentages are relative to flour weight = 100%.
export const hydrationPercent = (waterG, flourG) => (waterG / flourG) * 100;
export const ingredientGrams = (flourG, percent) => (flourG * percent) / 100;
export const totalDoughGrams = (flourG, percents) =>
  flourG + percents.reduce((s, p) => s + ingredientGrams(flourG, p), 0);
// Flour needed for a target dough weight given ingredient percentages.
export const flourForDough = (targetG, percents) =>
  targetG / (1 + percents.reduce((s, p) => s + p, 0) / 100);
