import test from 'node:test'; import assert from 'node:assert/strict';
import { createDwell } from '../src/core/dwell.js';
test('fires once after dwell, resets on new target', () => {
  const d = createDwell({ dwellMs: 1000 });
  d.focus('a', 0); assert.equal(d.poll(999), null); assert.equal(d.progress(500), 0.5);
  assert.equal(d.poll(1000), 'a'); assert.equal(d.poll(2000), null);
  d.focus('b', 2000); assert.equal(d.poll(2999), null); assert.equal(d.poll(3000), 'b');
  d.blur('b'); assert.equal(d.progress(4000), 0);
});
test('rejects non-positive dwell', () => assert.throws(() => createDwell({ dwellMs: 0 }), RangeError));
