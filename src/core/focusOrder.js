// PicoSpace Gallery core utility — pure, unit-tested.
// Reading-order focus sequence for spatial UI panels (y down): group
// items into rows within a tolerance, then sort left-to-right.
export function spatialFocusOrder(items, rowTolerance = 24) {
  const byY = [...items].sort((a, b) => (a.y + a.h / 2) - (b.y + b.h / 2) || a.x - b.x);
  const rows = [];
  for (const item of byY) {
    const centreY = item.y + item.h / 2;
    const row = rows.find((r) => Math.abs(r.centreY - centreY) <= rowTolerance);
    if (row) row.items.push(item);
    else rows.push({ centreY, items: [item] });
  }
  return rows
    .sort((a, b) => a.centreY - b.centreY)
    .flatMap((row) => row.items.sort((a, b) => a.x - b.x).map((item) => item.id));
}
