// Guided tour (pure logic): walks exhibits in catalogue order, wraps or
// stops at the ends, and reports progress for HUD / info-panel display.
export function createTour(ids, { wrap = true } = {}) {
  if (!Array.isArray(ids) || ids.length === 0) throw new Error('createTour needs a non-empty id list');
  if (new Set(ids).size !== ids.length) throw new Error('duplicate tour ids');
  let index = -1;
  const state = () => ({ active: index >= 0, index, currentId: index >= 0 ? ids[index] : null,
    total: ids.length, progress: index >= 0 ? (index + 1) / ids.length : 0,
    isFirst: index === 0, isLast: index === ids.length - 1 });
  const start = (atId) => { const i = atId === undefined ? 0 : ids.indexOf(atId);
    if (i < 0) throw new Error(`unknown tour id: ${atId}`); index = i; return state(); };
  return { get state() { return state(); }, start, goTo: start,
    next() { if (index < 0) index = 0; else if (index < ids.length - 1) index += 1; else if (wrap) index = 0; return state(); },
    prev() { if (index < 0) index = ids.length - 1; else if (index > 0) index -= 1; else if (wrap) index = ids.length - 1; return state(); },
    stop() { index = -1; return state(); } };
}
