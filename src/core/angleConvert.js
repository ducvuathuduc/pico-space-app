// PicoSpace Gallery core utility — pure, unit-tested.
// Degrees, radians, gradians and degrees-minutes-seconds.
export const degToRad = (deg) => deg * Math.PI / 180;
export const radToDeg = (rad) => rad * 180 / Math.PI;
export const degToGradian = (deg) => deg * 200 / 180;
export const gradianToDeg = (grad) => grad * 180 / 200;
export const dmsToDecimal = (degrees, minutes = 0, seconds = 0) => {
  const sign = degrees < 0 ? -1 : 1;
  return sign * (Math.abs(degrees) + minutes / 60 + seconds / 3600);
};
export const decimalToDms = (decimal) => {
  const sign = decimal < 0 ? -1 : 1;
  const abs = Math.abs(decimal);
  const degrees = Math.floor(abs);
  const minutesFloat = (abs - degrees) * 60;
  const minutes = Math.floor(minutesFloat);
  const seconds = (minutesFloat - minutes) * 60;
  return { degrees: sign * degrees, minutes, seconds };
};
