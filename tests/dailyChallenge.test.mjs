import test from 'node:test'; import assert from 'node:assert/strict';
import { hashString, pickDailyChallenge } from '../src/core/dailyChallenge.js';
test('dailyChallenge is stable per date and spreads across days', () => {
  const pool=['find-bronze','photo-tour','quiz-master','speed-run','detail-hunt'];
  assert.equal(pickDailyChallenge(pool,'2026-12-21'),pickDailyChallenge(pool,'2026-12-21'));
  const picks=new Set(Array.from({length:30},(_,i)=>pickDailyChallenge(pool,`2026-12-${String(i+1).padStart(2,'0')}`)));
  assert.ok(picks.size>=3);
  assert.equal(pickDailyChallenge([],'2026-12-21'),null);
  assert.notEqual(hashString('2026-12-21'),hashString('2026-12-22'));
});
