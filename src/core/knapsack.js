// PicoSpace Gallery core utility — pure, unit-tested.
// 0/1 knapsack: pick exhibits maximising value within a time budget.
export function knapsack(items,capacity){const n=items.length;
const dp=Array.from({length:n+1},()=>new Array(capacity+1).fill(0));
for(let i=1;i<=n;i++)for(let c=0;c<=capacity;c++){dp[i][c]=dp[i-1][c];
const {weight,value}=items[i-1];
if(weight<=c)dp[i][c]=Math.max(dp[i][c],dp[i-1][c-weight]+value);}
const chosen=[];let c=capacity;
for(let i=n;i>0;i--)if(dp[i][c]!==dp[i-1][c]){chosen.push(items[i-1]);c-=items[i-1].weight;}
return {value:dp[n][capacity],items:chosen.reverse()};}
