// Orders pending assets: nearer first, smaller first within similar distance.
export function sortByLoadPriority(assets){
  return [...assets].sort((a,b)=>
    (Math.round(a.distance)-Math.round(b.distance))||(a.sizeKb-b.sizeKb));
}
export function totalSizeKb(assets){return assets.reduce((s,a)=>s+a.sizeKb,0);}
