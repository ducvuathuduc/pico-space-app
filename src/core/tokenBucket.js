// Token bucket: burst up to capacity, steady refill, injected clock.
export function createTokenBucket({capacity=10,refillPerSec=5}={}){
  let tokens=capacity,last=null;
  return {
    allow(now,cost=1){
      if(last!==null)tokens=Math.min(capacity,tokens+(now-last)/1000*refillPerSec);
      last=now;
      if(tokens<cost)return false;tokens-=cost;return true;
    },
    get tokens(){return +tokens.toFixed(3);},
  };
}
