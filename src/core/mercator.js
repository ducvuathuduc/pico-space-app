// PicoSpace Gallery core utility — pure, unit-tested.
// Web Mercator projection helpers (latitude in degrees).
export const MAX_LATITUDE = 85.05112878;
export const clampLatitude = (latDeg) => Math.max(-MAX_LATITUDE, Math.min(MAX_LATITUDE, latDeg));
export const mercatorY = (latDeg) => {
  const phi = clampLatitude(latDeg) * Math.PI / 180;
  return Math.log(Math.tan(Math.PI / 4 + phi / 2));
};
export const latitudeFromMercatorY = (y) => (2 * Math.atan(Math.exp(y)) - Math.PI / 2) * 180 / Math.PI;
export const scaleFactor = (latDeg) => 1 / Math.cos(clampLatitude(latDeg) * Math.PI / 180);
