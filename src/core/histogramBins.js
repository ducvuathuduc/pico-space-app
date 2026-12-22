// PicoSpace Gallery core utility — pure, unit-tested.
// Equal-width histogram bins (last bin inclusive) for dwell-time and
// frame-time distributions.
export function histogramBins(values, binCount) {
  if (!values.length || binCount < 1) return [];
  const min = Math.min(...values), max = Math.max(...values);
  if (min === max) return [{ min, max, count: values.length }];
  const width = (max - min) / binCount;
  const bins = Array.from({ length: binCount }, (_, i) => ({
    min: min + i * width, max: min + (i + 1) * width, count: 0,
  }));
  for (const value of values) {
    const idx = Math.min(binCount - 1, Math.floor((value - min) / width));
    bins[idx].count++;
  }
  return bins;
}
