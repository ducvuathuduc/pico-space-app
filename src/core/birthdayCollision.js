// PicoSpace Gallery core utility — pure, unit-tested.
// Exact probability that n people share a birthday (365 days).
export const birthdayCollisionProb = (n, days = 365) => {
  if (n > days) return 1;
  let noCollision = 1;
  for (let i = 0; i < n; i++) noCollision *= (days - i) / days;
  return 1 - noCollision;
};
// Approximation for hash collisions: 1 - exp(-n(n-1) / (2 * space)).
export const hashCollisionProb = (n, space) => 1 - Math.exp((-n * (n - 1)) / (2 * space));
export const peopleForProbability = (p, days = 365) =>
  Math.ceil(Math.sqrt(2 * days * Math.log(1 / (1 - p))));
