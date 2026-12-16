import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ringLayout,
  ringSpacing,
  panelPoseFor,
  clampToRoom,
  snapTurn,
  damp,
  dampAngle,
  easeOutCubic,
  wrapAngle,
  seededRandom,
} from '../src/core/layout.js';

const near = (a, b, eps = 1e-9) => Math.abs(a - b) < eps;

test('ring layout: 6 exhibits on a 3 m ring, exhibit 0 on +Z', () => {
  const layout = ringLayout(6, { radius: 3 });
  assert.equal(layout.length, 6);
  assert.ok(near(layout[0].x, 0) && near(layout[0].z, 3));
  for (const p of layout) assert.ok(near(Math.hypot(p.x, p.z), 3, 1e-9));
  // Even angular spacing.
  for (let i = 1; i < 6; i += 1) assert.ok(near(layout[i].angle - layout[i - 1].angle, Math.PI / 3));
});

test('ring spacing for 6 @ 3 m is 3 m (no pedestal overlap)', () => {
  assert.ok(near(ringSpacing(6, 3), 3));
  assert.ok(ringSpacing(6, 3) > 1.6, 'pedestal diameter 1.56 m fits');
  assert.equal(ringSpacing(1, 3), Infinity);
});

test('facing angle points local +Z at the room centre', () => {
  for (const p of ringLayout(6, { radius: 3 })) {
    // Forward vector for yaw θ is (sin θ, cos θ); it must oppose position.
    const fx = Math.sin(p.facingAngle);
    const fz = Math.cos(p.facingAngle);
    const dot = (fx * p.x + fz * p.z) / 3;
    assert.ok(near(dot, -1, 1e-9), `dot ${dot}`);
  }
});

test('panel pose pulls toward centre at reading height', () => {
  const pose = panelPoseFor({ x: 0, z: 3 });
  assert.ok(near(pose.x, 0) && near(pose.z, 1.95) && near(pose.y, 1.55));
  const diag = panelPoseFor({ x: 3, z: 0 }, { pullIn: 1.05, height: 1.4 });
  assert.ok(near(diag.x, 1.95) && near(diag.z, 0) && near(diag.y, 1.4));
});

test('clampToRoom keeps the player inside the wall margin', () => {
  assert.deepEqual(clampToRoom({ x: 1, z: 1 }, 6.5), { x: 1, z: 1 });
  const c = clampToRoom({ x: 10, z: 0 }, 6.5, 0.6);
  assert.ok(near(c.x, 5.9) && near(c.z, 0));
  assert.deepEqual(clampToRoom({ x: 0, z: 0 }, 6.5), { x: 0, z: 0 });
});

test('snap turn steps 30 degrees and wraps', () => {
  assert.ok(near(snapTurn(0, +1), Math.PI / 6));
  assert.ok(near(snapTurn(0, -1), -Math.PI / 6));
  assert.ok(near(snapTurn(Math.PI - 0.1, +1), -Math.PI + (Math.PI / 6 - 0.1), 1e-9));
  assert.equal(snapTurn(1.23, 0), wrapAngle(1.23));
  // Twelve snap turns = full circle.
  let yaw = 0;
  for (let i = 0; i < 12; i += 1) yaw = snapTurn(yaw, +1);
  assert.ok(near(yaw, 0, 1e-9));
});

test('damp is frame-rate independent and converges', () => {
  // Two 1/60 steps ≈ one 1/30 step.
  const twoSteps = damp(damp(0, 1, 7, 1 / 60), 1, 7, 1 / 60);
  const oneStep = damp(0, 1, 7, 1 / 30);
  assert.ok(near(twoSteps, oneStep, 1e-12));
  assert.equal(damp(0.5, 1, 7, 0), 0.5, 'dt=0 is a no-op');
  let v = 0;
  for (let i = 0; i < 240; i += 1) v = damp(v, 1, 7, 1 / 60);
  assert.ok(v > 0.999, 'converges to target');
});

test('dampAngle takes the shortest way around', () => {
  const v = dampAngle(Math.PI - 0.1, -Math.PI + 0.1, 5, 1 / 60);
  assert.ok(v > Math.PI - 0.1 || v < -Math.PI + 0.1, `moved across the wrap, got ${v}`);
});

test('easeOutCubic endpoints and monotonicity', () => {
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(-2), 0);
  assert.equal(easeOutCubic(5), 1);
  assert.ok(easeOutCubic(0.5) > 0.5);
});

test('seededRandom is deterministic and in [0,1)', () => {
  const a = seededRandom(42);
  const b = seededRandom(42);
  for (let i = 0; i < 100; i += 1) {
    const v = a();
    assert.equal(v, b());
    assert.ok(v >= 0 && v < 1);
  }
});

test('ringLayout rejects nonsense input', () => {
  assert.throws(() => ringLayout(0));
  assert.throws(() => ringLayout(6, { radius: 0 }));
});
