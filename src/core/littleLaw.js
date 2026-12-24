// PicoSpace Gallery core utility — pure, unit-tested.
// Little's law L = lambda * W for gallery capacity planning.
export function littleLaw({L,lambda,W}={}){const known=[L,lambda,W].filter(v=>v!==undefined).length;
if(known!==2)throw new RangeError('provide exactly two of L, lambda, W');
if(L===undefined)return {L:lambda*W,lambda,W};
if(lambda===undefined)return {L,lambda:L/W,W};
return {L,lambda,W:L/lambda};}
export function maxArrivalRate(capacity,avgVisitMinutes){return capacity/(avgVisitMinutes/60);}
