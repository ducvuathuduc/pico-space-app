// PicoSpace Gallery core utility — pure, unit-tested.
// Inverted index over exhibit titles/descriptions with AND semantics
// for multi-word visitor searches.
export function tokenize(text) {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}
export function buildInvertedIndex(docs) {
  const index = new Map();
  for (const doc of docs)
    for (const term of new Set(tokenize(doc.text))) {
      if (!index.has(term)) index.set(term, new Set());
      index.get(term).add(doc.id);
    }
  return index;
}
export function searchIndex(index, query) {
  const terms = tokenize(query);
  if (!terms.length) return [];
  let result = null;
  for (const term of terms) {
    const postings = index.get(term);
    if (!postings) return [];
    result = result === null ? new Set(postings) : new Set([...result].filter((id) => postings.has(id)));
  }
  return [...result].sort();
}
