import test from 'node:test'; import assert from 'node:assert/strict';
import { createSnapTrigger, applyDeadzone } from '../src/core/gesture.js';
test('snap fires once per flick and re-arms near centre', () => {
  const g = createSnapTrigger();
  assert.equal(g.feed(0.5), 0); assert.equal(g.feed(0.9), -1);
  assert.equal(g.feed(0.95), 0); assert.equal(g.feed(0.1), 0);
  assert.equal(g.feed(-0.9), 1);
});
test('deadzone rescales remaining travel to [0,1]', () => {
  assert.equal(applyDeadzone(0.1), 0); assert.equal(applyDeadzone(1), 1);
  assert.ok(applyDeadzone(-0.575) < -0.49 && applyDeadzone(-0.575) > -0.51);
  assert.throws(() => createSnapTrigger({ threshold: 0.3, rearm: 0.5 }));
});
