// PicoSpace Gallery core utility — pure, unit-tested.
// Character-trigram Jaccard similarity: typo-tolerant exhibit name
// matching and lost-and-found description matching.
export function trigrams(text) {
  const padded = `  ${text.toLowerCase().replace(/[^a-z0-9 ]/g, '')}  `;
  const set = new Set();
  for (let i = 0; i + 3 <= padded.length; i++) set.add(padded.slice(i, i + 3));
  return set;
}
export function trigramSimilarity(a, b) {
  const ta = trigrams(a), tb = trigrams(b);
  if (!ta.size && !tb.size) return 1;
  let intersection = 0;
  for (const gram of ta) if (tb.has(gram)) intersection++;
  return intersection / (ta.size + tb.size - intersection);
}
