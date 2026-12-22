import test from 'node:test'; import assert from 'node:assert/strict';
import { createHysteresisGate } from '../src/core/hysteresisGate.js';
test('hysteresisGate holds state inside the dead band', () => {
  const gate = createHysteresisGate({ onAbove: 10, offBelow: 8 });
  assert.equal(gate.update(9), false);
  assert.equal(gate.update(10), true);
  assert.equal(gate.update(9), true);
  assert.equal(gate.update(8), false);
  assert.throws(() => createHysteresisGate({ onAbove: 8, offBelow: 10 }));
});
