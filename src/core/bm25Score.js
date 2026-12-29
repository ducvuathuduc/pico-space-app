// PicoSpace Gallery core utility — pure, unit-tested.
// BM25 inverse document frequency (Robertson form).
export const bm25Idf = (docFreq, totalDocs) =>
  Math.log(1 + (totalDocs - docFreq + 0.5) / (docFreq + 0.5));
// BM25 term score with saturation k1 and length normalisation b.
export const bm25Score = (termFreq, docLength, avgDocLength, docFreq, totalDocs,
  k1 = 1.2, b = 0.75) => {
  if (termFreq === 0) return 0;
  const norm = 1 - b + b * (docLength / avgDocLength);
  return bm25Idf(docFreq, totalDocs) *
    (termFreq * (k1 + 1)) / (termFreq + k1 * norm);
};
