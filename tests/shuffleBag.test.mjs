import test from 'node:test'; import assert from 'node:assert/strict';
import { createShuffleBag } from '../src/core/shuffleBag.js';
test('shuffleBag cycles every item without adjacent repeats', () => {
  let state = 7;
  const rng = () => { state = (state * 1103515245 + 12345) % 2147483648; return state / 2147483648; };
  const bag = createShuffleBag(['a', 'b', 'c'], rng);
  const draws = Array.from({ length: 9 }, () => bag.next());
  for (const item of ['a', 'b', 'c'])
    assert.equal(draws.filter((d) => d === item).length, 3);
  for (let i = 1; i < draws.length; i++) assert.notEqual(draws[i], draws[i - 1]);
  assert.throws(() => createShuffleBag([]));
});
