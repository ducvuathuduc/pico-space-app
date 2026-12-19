// Fade anchored virtual exhibits as the visitor walks away from the anchor.
export function anchorOpacity(distance, near = 1.5, far = 6) {
  if (distance <= near) return 1;
  if (distance >= far) return 0;
  return +(1 - (distance - near) / (far - near)).toFixed(4);
}
