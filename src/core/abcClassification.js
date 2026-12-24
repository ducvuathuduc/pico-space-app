// PicoSpace Gallery core utility — pure, unit-tested.
// ABC (Pareto) classification of gift-shop SKUs by revenue share.
export function abcClassification(items){const total=items.reduce((a,i)=>a+i.revenue,0);
const sorted=[...items].sort((a,b)=>b.revenue-a.revenue);let cumulative=0;
return sorted.map(item=>{const share=total===0?0:item.revenue/total;cumulative+=share;
const cls=cumulative<=0.8+1e-9?'A':cumulative<=0.95+1e-9?'B':'C';
return {...item,share,cumulativeShare:cumulative,class:cls};});}
export function classCounts(classified){const counts={A:0,B:0,C:0};
for(const i of classified)counts[i.class]++;return counts;}
