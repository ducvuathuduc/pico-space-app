// Fade to passthrough when the head moves fast near the boundary.
export function passthroughAlpha(headSpeed, boundaryDistance) {
  const speedPart = Math.min(1, Math.max(0, (headSpeed - 1.2) / 1.3));
  const distPart = Math.min(1, Math.max(0, (0.6 - boundaryDistance) / 0.6));
  return +Math.max(speedPart, distPart).toFixed(4);
}
