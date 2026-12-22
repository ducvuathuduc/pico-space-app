// PicoSpace Gallery core utility — pure, unit-tested.
// Stereo disparity / vergence for judging comfortable exhibit depth
// ranges on the headset displays.
export function disparityPx(focalPx, ipdM, depthM) {
  if (depthM <= 0) return Infinity;
  return (focalPx * ipdM) / depthM;
}
export function depthFromDisparity(focalPx, ipdM, disparity) {
  if (disparity <= 0) return Infinity;
  return (focalPx * ipdM) / disparity;
}
export function vergenceDeg(ipdM, depthM) {
  if (depthM <= 0) return 180;
  return (2 * Math.atan(ipdM / 2 / depthM) * 180) / Math.PI;
}
