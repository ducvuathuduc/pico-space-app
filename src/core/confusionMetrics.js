// PicoSpace Gallery core utility — pure, unit-tested.
// Precision / recall / F1 / accuracy / specificity from confusion counts.
export const confusionMetrics = ({ tp, fp, fn, tn }) => {
  const precision = tp + fp === 0 ? 0 : tp / (tp + fp);
  const recall = tp + fn === 0 ? 0 : tp / (tp + fn);
  const f1 = precision + recall === 0 ? 0
    : (2 * precision * recall) / (precision + recall);
  return {
    precision, recall, f1,
    accuracy: (tp + tn) / (tp + fp + fn + tn),
    specificity: tn + fp === 0 ? 0 : tn / (tn + fp),
  };
};
export const balancedAccuracy = (c) => {
  const m = confusionMetrics(c);
  return (m.recall + m.specificity) / 2;
};
