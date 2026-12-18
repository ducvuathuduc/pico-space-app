// Simulates deuteranopia (red-green) so exhibit palettes can be checked.
export function simulateDeuteranopia({r,g,b}){
  const clamp=v=>Math.min(255,Math.max(0,Math.round(v)));
  return {r:clamp(0.625*r+0.375*g),g:clamp(0.7*r+0.3*g),b:clamp(0.3*g+0.7*b)};
}
export function distinguishable(a,b,minDistance=40){
  const sa=simulateDeuteranopia(a),sb=simulateDeuteranopia(b);
  return Math.hypot(sa.r-sb.r,sa.g-sb.g,sa.b-sb.b)>=minDistance;
}
