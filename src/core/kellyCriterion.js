// PicoSpace Gallery core utility — pure, unit-tested.
// Kelly fraction f = (b*p - q) / b, b = net odds, p = win probability.
export const kellyFraction = (netOdds, winProb) => {
  if (!(netOdds > 0 && winProb > 0 && winProb < 1)) throw new RangeError('need odds > 0, 0 < p < 1');
  return Math.max(0, (netOdds * winProb - (1 - winProb)) / netOdds);
};
export const halfKelly = (netOdds, winProb) => kellyFraction(netOdds, winProb) / 2;
export const edgePerUnit = (netOdds, winProb) => netOdds * winProb - (1 - winProb);
export const stakeForBankroll = (bankroll, netOdds, winProb, fraction = 0.5) =>
  bankroll * kellyFraction(netOdds, winProb) * fraction;
