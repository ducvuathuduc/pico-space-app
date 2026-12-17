// Visited-history (pure logic): most-recent-first, de-duplicated, capped.
export function createHistory(limit = 10) {
  if (!Number.isInteger(limit) || limit <= 0) throw new Error('history limit must be a positive integer');
  let items = [];
  return { visit(id) { if (id) items = [id, ...items.filter((x) => x !== id)].slice(0, limit); return [...items]; },
    list() { return [...items]; }, has(id) { return items.includes(id); },
    get size() { return items.length; }, clear() { items = []; } };
}
export function unvisited(ids, history) {
  const seen = new Set(history.list()); return ids.filter((id) => !seen.has(id));
}
