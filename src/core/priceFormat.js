// PicoSpace Gallery core utility — pure, unit-tested.
// Vietnamese đồng formatting (dot thousands separator) and compact
// counts for shop prices, visitor counters and like buttons.
export function formatVnd(amount) {
  const rounded=Math.round(amount);
  const sign=rounded<0?'-':'';
  const digits=String(Math.abs(rounded)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
  return `${sign}${digits}₫`;
}
export function formatCompact(n) {
  const abs=Math.abs(n);
  if (abs<1000) return String(Math.round(n));
  if (abs<1e6) return `${trim(n/1e3)}K`;
  return `${trim(n/1e6)}M`;
}
function trim(v) { return (Math.round(v*10)/10).toString().replace(/\.0$/,''); }
