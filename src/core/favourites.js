// Favourites (pure logic + serialisation). Persistence (localStorage /
// PlayerPrefs in the Unity port) lives in the caller.
export function createFavourites(initial = []) {
  const set = new Set(initial);
  return { toggle(id) { set.has(id) ? set.delete(id) : set.add(id); return set.has(id); },
    add(id) { set.add(id); }, remove(id) { set.delete(id); }, has(id) { return set.has(id); },
    list() { return [...set]; }, get size() { return set.size; }, clear() { set.clear(); },
    serialize() { return JSON.stringify([...set]); } };
}
export function parseFavourites(json, validIds) {
  try { const arr = JSON.parse(json ?? '[]'); if (!Array.isArray(arr)) return createFavourites();
    const valid = validIds ? new Set(validIds) : null;
    return createFavourites(arr.filter((id) => typeof id === 'string' && (!valid || valid.has(id))));
  } catch { return createFavourites(); }
}
