// Hide exhibits above the visitor's age rating when parental mode is on.
const ORDER = { everyone: 0, teen: 1, mature: 2 };
export function visibleExhibits(exhibits, maxRating) {
  const cap = ORDER[maxRating] ?? 0;
  return exhibits.filter(e => (ORDER[e.rating] ?? 0) <= cap);
}
