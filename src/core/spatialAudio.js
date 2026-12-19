// Inverse-distance attenuation and azimuth pan for exhibit audio cues.
export function attenuation(distance, refDistance = 1, maxDistance = 20) {
  if (distance <= refDistance) return 1;
  if (distance >= maxDistance) return 0;
  return +(refDistance / distance).toFixed(4);
}
export function stereoPan(azimuthRad) {
  return +Math.max(-1, Math.min(1, Math.sin(azimuthRad))).toFixed(4);
}
