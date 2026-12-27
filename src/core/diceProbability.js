// PicoSpace Gallery core utility — pure, unit-tested.
// Number of ways to roll `sum` with `dice` dice of `sides` faces (DP).
export const diceWays = (dice, sides, sum) => {
  let dp = [1];
  for (let d = 0; d < dice; d++) {
    const next = new Array(dp.length + sides).fill(0);
    for (let s = 0; s < dp.length; s++)
      for (let f = 1; f <= sides; f++) next[s + f] += dp[s];
    dp = next;
  }
  return dp[sum] ?? 0;
};
export const diceSumProbability = (dice, sides, sum) =>
  diceWays(dice, sides, sum) / sides ** dice;
export const diceMean = (dice, sides) => (dice * (sides + 1)) / 2;
export const diceVariance = (dice, sides) => (dice * (sides ** 2 - 1)) / 12;
