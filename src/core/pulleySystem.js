// PicoSpace Gallery core utility — pure, unit-tested.
// Pulley mechanical advantage and rope length.
export const pulleyEffort=(loadN,ropeSegments,efficiency=1)=>loadN/(ropeSegments*efficiency);
export const ropePulled=(loadDistanceM,ropeSegments)=>loadDistanceM*ropeSegments;
export const mechanicalAdvantage=(loadN,effortN)=>loadN/effortN;
