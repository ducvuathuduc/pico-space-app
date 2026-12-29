// PicoSpace Gallery core utility — pure, unit-tested.
// Smoothed inverse document frequency: ln((1+N)/(1+df)) + 1.
export const inverseDocumentFrequency = (docFreq, totalDocs) =>
  Math.log((1 + totalDocs) / (1 + docFreq)) + 1;
// Term frequency as a share of document length.
export const termFrequency = (count, docLength) =>
  docLength === 0 ? 0 : count / docLength;
export const tfidfScore = (count, docLength, docFreq, totalDocs) =>
  termFrequency(count, docLength) * inverseDocumentFrequency(docFreq, totalDocs);
