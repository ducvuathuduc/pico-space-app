// PicoSpace Gallery core utility — pure, unit-tested.
// Area under the ROC curve via the Mann-Whitney rank statistic (ties = 1/2).
export const rocAuc = (scores, labels) => {
  const pos = scores.filter((_, i) => labels[i] === 1);
  const neg = scores.filter((_, i) => labels[i] === 0);
  if (pos.length === 0 || neg.length === 0) throw new RangeError('need both classes');
  let wins = 0;
  for (const p of pos) for (const n of neg)
    wins += p > n ? 1 : p === n ? 0.5 : 0;
  return wins / (pos.length * neg.length);
};
// Youden's J optimal threshold summary helper: TPR - FPR at a threshold.
export const youdenJ = (scores, labels, threshold) => {
  let tp = 0, fp = 0, fn = 0, tn = 0;
  scores.forEach((s, i) => {
    const pred = s >= threshold ? 1 : 0;
    if (pred === 1 && labels[i] === 1) tp++; else if (pred === 1) fp++;
    else if (labels[i] === 1) fn++; else tn++;
  });
  return tp / (tp + fn) - fp / (fp + tn);
};
