// PicoSpace Gallery core utility — pure, unit-tested.
// Erasure coding k data + m parity shards: overhead m/k, tolerates m losses.
export const erasureOverhead=(k,m)=>m/k;
export const erasureStorageFactor=(k,m)=>(k+m)/k;
export const erasureToleratedLosses=(k,m)=>m;
