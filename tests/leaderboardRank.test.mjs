import test from 'node:test'; import assert from 'node:assert/strict';
import { assignRanks, scorePercentile } from '../src/core/leaderboardRank.js';
test('leaderboardRank uses competition ranking and percentiles', () => {
  const ranked=assignRanks([{name:'a',score:10},{name:'b',score:30},{name:'c',score:30},{name:'d',score:5}]);
  assert.deepEqual(ranked.map(r=>[r.name,r.rank]),[['b',1],['c',1],['a',3],['d',4]]);
  assert.equal(scorePercentile([10,20,30,40],30),50);
  assert.equal(scorePercentile([],10),0);
});
