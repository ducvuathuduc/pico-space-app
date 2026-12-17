// Deep links (pure logic): ?exhibit=<id>&q=<query>&tour=1 so a gallery
// state can be shared/bookmarked; unknown params are ignored, not fatal.
export function parseDeepLink(search, validIds) {
  const params = new URLSearchParams(String(search ?? '').replace(/^\?/, ''));
  const exhibit = params.get('exhibit');
  const valid = validIds ? new Set(validIds) : null;
  return {
    exhibitId: exhibit && (!valid || valid.has(exhibit)) ? exhibit : null,
    query: params.get('q')?.trim() || '',
    tour: params.get('tour') === '1',
  };
}
export function formatDeepLink({ exhibitId, query, tour } = {}) {
  const params = new URLSearchParams();
  if (exhibitId) params.set('exhibit', exhibitId);
  if (query?.trim()) params.set('q', query.trim());
  if (tour) params.set('tour', '1');
  const s = params.toString(); return s ? `?${s}` : '';
}
