import test from 'node:test';
import assert from 'node:assert/strict';
import {
  QUALITY,
  QUALITY_TIERS,
  createQualityGovernor,
  pixelRatioFor,
  tierForFrameTime,
} from '../src/quality.js';

// Feed `windows` full evaluation windows of a constant frame time.
function feed(governor, frameMs, windows = 1, windowSize = 45) {
  let last;
  for (let i = 0; i < windows * windowSize; i += 1) last = governor.update(frameMs);
  return last;
}

test('pixel ratio is capped per tier, invalid DPR falls back to 1', () => {
  assert.equal(pixelRatioFor(1), 1);
  assert.equal(pixelRatioFor(3), QUALITY_TIERS[0].maxPixelRatio);
  assert.equal(pixelRatioFor(3, QUALITY_TIERS[3]), 1);
  assert.equal(pixelRatioFor(0), 1);
  assert.equal(pixelRatioFor(Number.NaN), 1);
});

test('tier table is monotonic: cheaper tiers never cost more', () => {
  for (let i = 1; i < QUALITY_TIERS.length; i += 1) {
    const prev = QUALITY_TIERS[i - 1];
    const cur = QUALITY_TIERS[i];
    assert.ok(cur.maxPixelRatio <= prev.maxPixelRatio, cur.name);
    assert.ok(cur.xrFramebufferScale <= prev.xrFramebufferScale, cur.name);
    assert.ok(cur.shadowMapSize <= prev.shadowMapSize, cur.name);
    assert.ok(cur.particleFraction <= prev.particleFraction, cur.name);
    assert.ok(cur.xrFoveation >= prev.xrFoveation, cur.name);
  }
  assert.ok(QUALITY.xrFramebufferScale >= 1 && QUALITY.xrFramebufferScale <= 1.5);
  assert.ok(QUALITY.bloomSettings.threshold > 0.5);
});

test('tierForFrameTime maps frame budgets to tiers', () => {
  assert.equal(tierForFrameTime(8).name, 'ultra');
  assert.equal(tierForFrameTime(11.1).name, 'ultra');
  assert.equal(tierForFrameTime(12.5).name, 'high');
  assert.equal(tierForFrameTime(15).name, 'balanced');
  assert.equal(tierForFrameTime(25).name, 'performance');
  assert.equal(tierForFrameTime(Number.NaN).name, 'ultra');
});

test('governor holds ultra at 90 Hz frame times', () => {
  const g = createQualityGovernor();
  const r = feed(g, 10, 6);
  assert.equal(r.tier.name, 'ultra');
  assert.equal(r.changed, false);
});

test('governor steps down when the frame budget is blown, then cools down', () => {
  const g = createQualityGovernor();
  const r = feed(g, 14, 1);
  assert.equal(r.changed, true);
  assert.equal(r.tier.name, 'high');
  // Cooldown windows are ignored even if frames stay slow.
  feed(g, 14, 2);
  assert.equal(g.tier.name, 'high');
  // After cooldown, continued overload steps down again.
  feed(g, 14, 1);
  assert.equal(g.tier.name, 'balanced');
});

test('severe overload skips a tier; floor is performance', () => {
  const g = createQualityGovernor();
  feed(g, 30, 1);
  assert.equal(g.tier.name, 'balanced', '30ms mean skips high');
  feed(g, 30, 3); // cooldown + next evaluation
  assert.equal(g.tier.name, 'performance');
  feed(g, 40, 6);
  assert.equal(g.tier.name, 'performance', 'never below the floor');
});

test('governor only steps up after sustained headroom (hysteresis)', () => {
  const g = createQualityGovernor({ initialTier: 'balanced' });
  feed(g, 8, 2); // cooldown from setTier-equivalent initial state? no: initial has no cooldown
  assert.equal(g.tier.name, 'balanced', 'two good windows are not enough');
  feed(g, 8, 1);
  assert.equal(g.tier.name, 'high', 'third consecutive good window steps up');
});

test('a single spike frame cannot tank the tier (spike clamping)', () => {
  const g = createQualityGovernor();
  for (let i = 0; i < 44; i += 1) g.update(10);
  const r = g.update(5000); // clamped to 50ms in the mean
  assert.ok(r.meanMs < 12.5, `mean ${r.meanMs} stays under downgrade threshold`);
  assert.equal(r.tier.name, 'ultra');
});

test('invalid samples are ignored; setTier validates names', () => {
  const g = createQualityGovernor();
  assert.equal(g.update(Number.NaN).meanMs, null);
  assert.equal(g.update(-3).changed, false);
  assert.equal(g.setTier('nope'), false);
  assert.equal(g.setTier('performance'), true);
  assert.equal(g.tier.name, 'performance');
});
