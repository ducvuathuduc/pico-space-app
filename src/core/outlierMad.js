// PicoSpace Gallery core utility — pure, unit-tested.
// Median absolute deviation outlier detection: robust against the very
// spikes it is meant to find in frame-time / dwell samples.
import { median } from './medianFilter.js';
export function detectOutliers(values, threshold = 3.5) {
  if (!values.length) return { median: NaN, mad: 0, outlierIndices: [] };
  const med = median(values);
  const mad = median(values.map((v) => Math.abs(v - med)));
  const outlierIndices = [];
  values.forEach((value, i) => {
    const flagged = mad === 0
      ? value !== med
      : Math.abs((0.6745 * (value - med)) / mad) > threshold;
    if (flagged) outlierIndices.push(i);
  });
  return { median: med, mad, outlierIndices };
}
