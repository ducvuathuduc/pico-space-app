// Session stats (pure logic): selections + dwell per exhibit, for the HUD
// visited line. Clock is injected (ms) so tests need no timers.
export function createSessionStats(now = () => Date.now()) {
  const counts = new Map(); const dwellMs = new Map();
  let currentId = null; let since = null;
  const closeDwell = () => {
    if (currentId && since !== null) dwellMs.set(currentId, (dwellMs.get(currentId) ?? 0) + Math.max(now() - since, 0));
    since = null;
  };
  return {
    select(id) { closeDwell(); currentId = id ?? null; since = currentId ? now() : null;
      if (currentId) counts.set(currentId, (counts.get(currentId) ?? 0) + 1); },
    snapshot() { const extra = currentId && since !== null ? Math.max(now() - since, 0) : 0;
      return { totalSelections: [...counts.values()].reduce((n, v) => n + v, 0),
        uniqueViewed: counts.size,
        perExhibit: [...counts.keys()].map((id) => ({ id, selections: counts.get(id),
          dwellMs: (dwellMs.get(id) ?? 0) + (id === currentId ? extra : 0) })) }; },
  };
}
