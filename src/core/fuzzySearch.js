// PicoSpace Gallery core utility — pure, unit-tested.
// Typo-tolerant exhibit search: Levenshtein distance turned into a
// 0..1 score so "sculptre" still finds the sculpture wing.
export function levenshtein(a,b) {
  a=a.toLowerCase(); b=b.toLowerCase();
  const dp=Array.from({length:a.length+1},(_,i)=>[i,...Array(b.length).fill(0)]);
  for (let j=0;j<=b.length;j++) dp[0][j]=j;
  for (let i=1;i<=a.length;i++) for (let j=1;j<=b.length;j++)
    dp[i][j]=Math.min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return dp[a.length][b.length];
}
export function fuzzyScore(query, title) {
  const q=query.trim().toLowerCase(), t=title.trim().toLowerCase();
  if (!q) return 0;
  if (t.includes(q)) return 1;
  const best=Math.max(...t.split(/\s+/).map(word=>1-levenshtein(q,word)/Math.max(q.length,word.length)));
  return Math.max(0,best);
}
export function fuzzyFilter(items, query, threshold=0.6) {
  return items.map(item=>({item,score:fuzzyScore(query,item.title)}))
    .filter(r=>r.score>=threshold).sort((a,b)=>b.score-a.score).map(r=>r.item);
}
