import test from 'node:test'; import assert from 'node:assert/strict';
import {evaluateAchievements,nextAchievement} from '../src/core/achievements.js';
test('badges derive from counters; next is closest unearned',()=>{
  const list=evaluateAchievements({visited:3,favourites:1,total:6});
  assert.ok(list.find(a=>a.id==='explorer').earned);
  assert.equal(list.find(a=>a.id==='completionist').progress,.5);
  assert.equal(nextAchievement({visited:6,favourites:3,total:6,toursCompleted:1}),null);
  assert.equal(nextAchievement({visited:2,total:6}).id,'explorer');});
