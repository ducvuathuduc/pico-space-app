// Seated mode raises the virtual camera to standing eye height.
export function eyeOffset(actualEyeHeight, targetEyeHeight = 1.6) {
  return +Math.max(0, targetEyeHeight - actualEyeHeight).toFixed(4);
}
export function reachHeight(actualEyeHeight, targetEyeHeight = 1.6) {
  return +(actualEyeHeight + eyeOffset(actualEyeHeight, targetEyeHeight)).toFixed(4);
}
