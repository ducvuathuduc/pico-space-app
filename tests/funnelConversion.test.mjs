import test from 'node:test'; import assert from 'node:assert/strict';
import { funnelConversion } from '../src/core/funnelConversion.js';
test('funnelConversion computes step and overall conversion', () => {
  const funnel = funnelConversion([
    { name: 'entered', count: 1000 },
    { name: 'toured', count: 400 },
    { name: 'favourited', count: 100 },
  ]);
  assert.equal(funnel[1].fromPrevious, 0.4);
  assert.equal(funnel[2].fromPrevious, 0.25);
  assert.equal(funnel[2].fromStart, 0.1);
  assert.equal(funnel[2].dropOff, 300);
  assert.equal(funnelConversion([{ name: 'a', count: 5 }, { name: 'b', count: 9 }])[1].anomaly, true);
});
