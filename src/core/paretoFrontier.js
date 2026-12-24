// PicoSpace Gallery core utility — pure, unit-tested.
// Pareto frontier (maximise all objectives) for exhibit selection.
export function dominates(a,b){let strictly=false;
for(let i=0;i<a.length;i++){if(a[i]<b[i])return false;if(a[i]>b[i])strictly=true;}return strictly;}
export function paretoFrontier(points){return points.filter((p,i)=>!points.some((q,j)=>j!==i&&dominates(q,p)));}
export function isOnFrontier(point,points){return !points.some(q=>dominates(q,point));}
