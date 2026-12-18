// Deterministic capped exponential backoff (jitter injected for testability).
export function backoffDelay(attempt,{baseMs=250,capMs=8000,jitter=0}={}){
  if(!(attempt>=0))throw new RangeError('attempt must be >= 0');
  const raw=Math.min(capMs,baseMs*2**attempt);
  return Math.round(raw*(1+Math.min(0.5,Math.max(0,jitter))));
}
export function shouldRetry(attempt,maxAttempts=4){return attempt<maxAttempts;}
