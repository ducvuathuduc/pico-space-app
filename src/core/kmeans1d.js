// PicoSpace Gallery core utility — pure, unit-tested.
// Deterministic 1D k-means for segmenting visitor dwell times.
export function kmeans1d(values,k,iterations=100){if(k<1||k>values.length)throw new RangeError('k');
const sorted=[...values].sort((a,b)=>a-b);
let centroids=Array.from({length:k},(_,i)=>sorted[Math.floor((i+0.5)*sorted.length/k)]);
let assignments=new Array(values.length).fill(0);
for(let iter=0;iter<iterations;iter++){let changed=false;
values.forEach((v,i)=>{let best=0,bestD=Infinity;centroids.forEach((c,j)=>{const d=Math.abs(v-c);
if(d<bestD){bestD=d;best=j;}});if(assignments[i]!==best){assignments[i]=best;changed=true;}});
const sums=new Array(k).fill(0),counts=new Array(k).fill(0);
values.forEach((v,i)=>{sums[assignments[i]]+=v;counts[assignments[i]]++;});
centroids=centroids.map((c,j)=>counts[j]?sums[j]/counts[j]:c);
if(!changed)break;}
return {centroids,assignments};}
export function clusterSizes(assignments,k){const sizes=new Array(k).fill(0);
for(const a of assignments)sizes[a]++;return sizes;}
