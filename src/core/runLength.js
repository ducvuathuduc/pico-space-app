// PicoSpace Gallery core utility — pure, unit-tested.
// Run-length encoding of sequences into [value, count] pairs.
export const encode = (values) => {
  const out = [];
  for (const v of values) {
    if (out.length && out[out.length - 1][0] === v) out[out.length - 1][1] += 1;
    else out.push([v, 1]);
  }
  return out;
};
export const decode = (pairs) => pairs.flatMap(([v, count]) => Array(count).fill(v));
export const compressionRatio = (originalLength, pairs) =>
  originalLength === 0 ? 0 : pairs.length * 2 / originalLength;
