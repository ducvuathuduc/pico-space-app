// PicoSpace Gallery core utility — pure, unit-tested.
// Polynomial rolling hash (base 31, mod 1e9+7) with O(1) window roll.
export const RK_MOD=1000000007, RK_BASE=31;
export const rollingHash = (s) => {
  let h=0; for(const ch of s) h=(h*RK_BASE+ch.charCodeAt(0))%RK_MOD; return h;
};
// Hash of s[start..start+len) rolled from the previous window hash.
export const rollHash = (prevHash, outChar, inChar, windowLen) => {
  const pow=Math.pow(RK_BASE,windowLen-1)%RK_MOD;
  let h=(prevHash-outChar.charCodeAt(0)*pow)%RK_MOD;
  h=(h*RK_BASE+inChar.charCodeAt(0))%RK_MOD;
  return (h+RK_MOD)%RK_MOD;
};
