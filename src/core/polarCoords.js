// PicoSpace Gallery core utility — pure, unit-tested.
// Cartesian <-> polar conversion and angle normalisation.
export const toPolar = (x, y) => ({ radius: Math.hypot(x, y), theta: Math.atan2(y, x) });
export const toCartesian = (radius, theta) => ({ x: radius * Math.cos(theta), y: radius * Math.sin(theta) });
export const normalizeAngle = (theta) => {
  let t = theta % (2 * Math.PI);
  if (t <= -Math.PI) t += 2 * Math.PI;
  if (t > Math.PI) t -= 2 * Math.PI;
  return t;
};
export const normalizeAnglePositive = (theta) => ((theta % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
