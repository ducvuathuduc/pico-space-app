// PicoSpace Gallery core utility — pure, unit-tested.
// Leaderboard ranks for scavenger-hunt/quiz scores: competition ranking
// (1,2,2,4) plus percentile so visitors see how they placed overall.
export function assignRanks(entries) {
  const sorted=[...entries].sort((a,b)=>b.score-a.score);
  let rank=0, prev=null;
  return sorted.map((e,i)=>{
    if (e.score!==prev) { rank=i+1; prev=e.score; }
    return {...e, rank};
  });
}
export function scorePercentile(scores, score) {
  if (!scores.length) return 0;
  const below=scores.filter(s=>s<score).length;
  return Math.round((below/scores.length)*100);
}
