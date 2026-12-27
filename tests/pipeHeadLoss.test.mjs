import test from 'node:test'; import assert from 'node:assert/strict';
import { flowVelocityMs, darcyHeadLossM, hazenWilliamsHeadLossM } from '../src/core/pipeHeadLoss.js';
const approx = (a, b, e = 0.05) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('pipeHeadLoss', () => {
  approx(flowVelocityMs(0.05, 0.2), 1.59);
  approx(darcyHeadLossM(0.02, 100, 0.2, 1.592), 1.29);
  approx(hazenWilliamsHeadLossM(100, 0.05, 130, 0.2), 1.28, 0.1);
  assert.ok(hazenWilliamsHeadLossM(100, 0.1, 130, 0.2) > hazenWilliamsHeadLossM(100, 0.05, 130, 0.2) * 3);
});
