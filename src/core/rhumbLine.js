// PicoSpace Gallery core utility — pure, unit-tested.
const R = 6371, rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
// Rhumb-line (constant bearing) distance in km between two points.
export const rhumbDistanceKm = (lat1, lon1, lat2, lon2) => {
  const dLat = rad(lat2 - lat1);
  let dLon = rad(lon2 - lon1);
  if (Math.abs(dLon) > Math.PI) dLon -= Math.sign(dLon) * 2 * Math.PI;
  const dPsi = Math.log(
    Math.tan(Math.PI / 4 + rad(lat2) / 2) /
    Math.tan(Math.PI / 4 + rad(lat1) / 2));
  const q = Math.abs(dPsi) > 1e-12 ? dLat / dPsi : Math.cos(rad(lat1));
  return R * Math.sqrt(dLat * dLat + q * q * dLon * dLon);
};
export const rhumbBearingDeg = (lat1, lon1, lat2, lon2) => {
  let dLon = rad(lon2 - lon1);
  if (Math.abs(dLon) > Math.PI) dLon -= Math.sign(dLon) * 2 * Math.PI;
  const dPsi = Math.log(
    Math.tan(Math.PI / 4 + rad(lat2) / 2) /
    Math.tan(Math.PI / 4 + rad(lat1) / 2));
  return (deg(Math.atan2(dLon, dPsi)) + 360) % 360;
};
