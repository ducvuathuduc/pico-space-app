// PicoSpace Gallery core utility — pure, unit-tested.
// Picks an anisotropy level (power of two) from how obliquely a floor/
// wall texture is viewed, capped by device support and quality tier.
export function selectAnisotropy(viewAngleDeg, maxAnisotropy=8, qualityCap=16) {
  const cap=Math.min(maxAnisotropy,qualityCap);
  const angle=Math.min(89,Math.max(0,viewAngleDeg));
  const wanted=1.000001/Math.max(0.05,Math.cos(angle*Math.PI/180));
  let level=1;
  while (level*2<=cap && level*2<=wanted) level*=2;
  return Math.max(1,Math.min(level,cap));
}
