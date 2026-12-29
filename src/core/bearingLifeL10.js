// PicoSpace Gallery core utility — pure, unit-tested.
// ISO 281 basic rating life L10 in millions of revolutions: (C/P)^p,
// p = 3 for ball bearings, 10/3 for roller bearings.
export const bearingL10MillionRev = (dynamicRatingN, equivalentLoadN,
  type = 'ball') => {
  const p = type === 'roller' ? 10 / 3 : 3;
  return (dynamicRatingN / equivalentLoadN) ** p;
};
export const bearingL10Hours = (dynamicRatingN, equivalentLoadN, rpm,
  type = 'ball') =>
  (bearingL10MillionRev(dynamicRatingN, equivalentLoadN, type) * 1e6) / (60 * rpm);
