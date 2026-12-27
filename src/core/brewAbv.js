// PicoSpace Gallery core utility — pure, unit-tested.
// ABV estimate from original/final gravity: (OG - FG) * 131.25.
export const abvPercent = (og, fg) => (og - fg) * 131.25;
export const apparentAttenuation = (og, fg) => ((og - fg) / (og - 1)) * 100;
export const gravityPoints = (sg) => (sg - 1) * 1000;
export const finalGravityForAbv = (og, targetAbv) => og - targetAbv / 131.25;
