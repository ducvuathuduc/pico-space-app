// Least-recently-used cache bounding texture/thumbnail memory.
export function createLru(capacity=32){
  if(!(capacity>=1))throw new RangeError('capacity must be >= 1');
  const map=new Map();
  return {
    get(k){if(!map.has(k))return undefined;const v=map.get(k);map.delete(k);map.set(k,v);return v;},
    set(k,v){map.delete(k);map.set(k,v);while(map.size>capacity)map.delete(map.keys().next().value);},
    has(k){return map.has(k);},
    keys(){return [...map.keys()];},
    get size(){return map.size;},
  };
}
