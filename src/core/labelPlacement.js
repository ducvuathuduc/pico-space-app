// Pushes sorted label positions apart so name plates never overlap.
export function deoverlapLabels(positions,minGap=1.2){
  const sorted=[...positions].sort((a,b)=>a-b);const out=[];
  for(const p of sorted)out.push(out.length?Math.max(p,out[out.length-1]+minGap):p);
  return out.map(v=>+v.toFixed(3));
}
