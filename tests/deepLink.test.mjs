import test from 'node:test'; import assert from 'node:assert/strict';
import { parseDeepLink, formatDeepLink } from '../src/core/deepLink.js';
test('parses exhibit/query/tour and rejects unknown exhibit ids', () => {
  assert.deepEqual(parseDeepLink('?exhibit=torus&q=ring&tour=1', ['torus']),
    { exhibitId: 'torus', query: 'ring', tour: true });
  assert.equal(parseDeepLink('?exhibit=ghost', ['torus']).exhibitId, null);
  assert.deepEqual(parseDeepLink(''), { exhibitId: null, query: '', tour: false });
});
test('format/parse round-trips and empty state is empty string', () => {
  const s = formatDeepLink({ exhibitId: 'cone', query: 'point', tour: true });
  assert.deepEqual(parseDeepLink(s, ['cone']), { exhibitId: 'cone', query: 'point', tour: true });
  assert.equal(formatDeepLink({}), '');
});
