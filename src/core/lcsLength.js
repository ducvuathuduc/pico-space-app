// PicoSpace Gallery core utility — pure, unit-tested.
// Longest common subsequence length via dynamic programming.
export const lcsLength = (a, b) => {
  let prev = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    const cur = new Array(b.length + 1).fill(0);
    for (let j = 1; j <= b.length; j++)
      cur[j] = a[i - 1] === b[j - 1]
        ? prev[j - 1] + 1
        : Math.max(prev[j], cur[j - 1]);
    prev = cur;
  }
  return prev[b.length];
};
// Dice-style similarity derived from LCS: 2|LCS| / (|a| + |b|).
export const lcsSimilarity = (a, b) =>
  a.length + b.length === 0 ? 1 : (2 * lcsLength(a, b)) / (a.length + b.length);
