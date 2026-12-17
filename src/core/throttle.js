// Throttle/debounce (pure logic, injected clock): raycast hover and HUD
// search updates are rate-limited without depending on real timers in tests.
export function createThrottle(fn,intervalMs,now=()=>Date.now()){
  let last=-Infinity,pending=null;
  return {call(...args){const t=now();
      if(t-last>=intervalMs){last=t;pending=null;fn(...args);return true;}
      pending=args;return false;},
    flush(){if(pending){const args=pending;pending=null;last=now();fn(...args);return true;}return false;},
    get hasPending(){return pending!==null;}};}
export function createDebounce(fn,waitMs,now=()=>Date.now()){
  let lastCall=null,args=null;
  return {call(...a){lastCall=now();args=a;},
    poll(){if(args&&now()-lastCall>=waitMs){const a=args;args=null;fn(...a);return true;}return false;},
    cancel(){args=null;},get pending(){return args!==null;}};}
