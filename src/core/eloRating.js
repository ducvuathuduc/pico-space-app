// PicoSpace Gallery core utility — pure, unit-tested.
// Elo rating updates for exhibit face-off voting ("which sculpture do
// you prefer?") with zero-sum transfers.
export function expectedScore(ratingA, ratingB) {
  return 1 / (1 + 10 ** ((ratingB - ratingA) / 400));
}
export function updateElo(ratingA, ratingB, scoreA, k = 32) {
  const expected = expectedScore(ratingA, ratingB);
  const delta = k * (scoreA - expected);
  return [ratingA + delta, ratingB - delta];
}
