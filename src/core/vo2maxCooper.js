// PicoSpace Gallery core utility — pure, unit-tested.
// Cooper 12-minute run: VO2max = (distance m - 504.9) / 44.73.
export const vo2maxFromCooper = (distanceM) => (distanceM - 504.9) / 44.73;
export const cooperDistanceFor = (vo2max) => vo2max * 44.73 + 504.9;
export const fitnessCategory = (vo2max) =>
  vo2max < 35 ? 'poor' : vo2max < 42 ? 'fair' : vo2max < 50 ? 'good' : 'excellent';
export const pacePerKmSec = (distanceM, seconds = 720) => seconds / (distanceM / 1000);
