// PicoSpace Gallery core utility — pure, unit-tested.
// Edit distance powering "did you mean" suggestions in catalogue search.
export function levenshtein(a,b){const m=a.length,n=b.length;let prev=Array.from({length:n+1},(_,j)=>j);
for(let i=1;i<=m;i++){const cur=[i];for(let j=1;j<=n;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=cur;}return prev[n];}
export function similarity(a,b){const d=levenshtein(a,b);const max=Math.max(a.length,b.length);return max===0?1:1-d/max;}
export function closestMatch(query,candidates){let best=null,bestD=Infinity;for(const c of candidates){const d=levenshtein(query.toLowerCase(),c.toLowerCase());if(d<bestD){bestD=d;best=c;}}return best===null?null:{match:best,distance:bestD};}
