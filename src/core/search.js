// Exhibit search (pure logic, no DOM / no Three.js).
//
// Desktop HUD search box and any future in-headset keyboard share this:
// tokenised AND matching over title / subtitle / geometry / description,
// ranked so a title hit beats a description hit. Matching is case- and
// diacritic-insensitive ("hinh hoc" finds "Hình học", "torus" finds the
// torus exhibits) because catalogue copy may carry Vietnamese text.

export function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

const FIELD_WEIGHTS = [
  ['title', 8],
  ['subtitle', 4],
  ['geometry', 2],
  ['description', 1],
];

/**
 * Rank exhibits matching every token of `query`.
 * Empty query returns the catalogue in its original order (browse mode).
 * Returns [{ exhibit, score }] best-first; ties keep catalogue order.
 */
export function searchExhibits(exhibits, query, { limit = Infinity } = {}) {
  if (!Array.isArray(exhibits)) throw new Error('searchExhibits needs an exhibit array');
  const tokens = normalizeText(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) {
    return exhibits.slice(0, limit).map((exhibit) => ({ exhibit, score: 0 }));
  }
  const results = [];
  exhibits.forEach((exhibit, index) => {
    const fields = FIELD_WEIGHTS.map(([key, weight]) => [normalizeText(exhibit[key]), weight]);
    let score = 0;
    for (const token of tokens) {
      let best = 0;
      for (const [text, weight] of fields) {
        if (!text.includes(token)) continue;
        // Whole-word / prefix hits outrank a substring buried mid-word.
        const bonus = text === token ? 3 : text.startsWith(token) ? 2 : 1;
        best = Math.max(best, weight * bonus);
      }
      if (best === 0) return; // AND semantics: every token must match
      score += best;
    }
    results.push({ exhibit, score, index });
  });
  return results
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map(({ exhibit, score }) => ({ exhibit, score }));
}
