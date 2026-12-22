// PicoSpace Gallery core utility — pure, unit-tested.
// Schlick Fresnel + Blinn-Phong specular: the clearcoat rim and glints
// on the PBR sculptures, mirrored in pure math for material tuning.
export function fresnelSchlick(cosTheta, f0) {
  const c = Math.max(0, Math.min(1, cosTheta));
  return f0 + (1 - f0) * (1 - c) ** 5;
}
const normalize = (v) => {
  const len = Math.hypot(v[0], v[1], v[2]);
  return len ? v.map((x) => x / len) : [0, 0, 0];
};
export function blinnPhongSpecular(normal, lightDir, viewDir, shininess) {
  const n = normalize(normal), l = normalize(lightDir), v = normalize(viewDir);
  const half = normalize([l[0] + v[0], l[1] + v[1], l[2] + v[2]]);
  if (!half.some(Boolean)) return 0;
  const ndoth = Math.max(0, n[0] * half[0] + n[1] * half[1] + n[2] * half[2]);
  const ndotl = Math.max(0, n[0] * l[0] + n[1] * l[1] + n[2] * l[2]);
  return ndotl > 0 ? ndoth ** shininess : 0;
}
