// PicoSpace Gallery core utility — pure, unit-tested.
// Shuffle-bag: every item appears once per cycle in random order, with
// no immediate repeat across cycle boundaries (spotlight rotation).
export function createShuffleBag(items, rng = Math.random) {
  if (!items.length) throw new Error('shuffle bag needs items');
  let bag = [], last = undefined;
  const refill = () => {
    bag = [...items];
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    if (bag.length > 1 && bag[bag.length - 1] === last)
      [bag[bag.length - 1], bag[0]] = [bag[0], bag[bag.length - 1]];
  };
  refill();
  return {
    next() {
      if (!bag.length) refill();
      last = bag.pop();
      return last;
    },
    get remaining() { return bag.length; },
  };
}
