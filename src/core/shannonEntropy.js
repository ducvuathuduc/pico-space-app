// PicoSpace Gallery core utility — pure, unit-tested.
// Bits per character of a string under its empirical symbol distribution.
export const shannonEntropy = (text) => {
  if (!text.length) return 0;
  const counts = new Map();
  for (const ch of text) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  let h = 0;
  for (const c of counts.values()) {
    const p = c / text.length;
    h -= p * Math.log2(p);
  }
  return h;
};
export const totalBits = (text) => shannonEntropy(text) * text.length;
export const distinctSymbols = (text) => new Set(text).size;
