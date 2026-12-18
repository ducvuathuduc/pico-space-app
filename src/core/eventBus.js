// Minimal pub/sub for core modules; handler errors do not break other handlers.
export function createEventBus(){
  const handlers=new Map();
  const add=(type,fn,once)=>{const h={fn,once};
    if(!handlers.has(type))handlers.set(type,new Set());
    handlers.get(type).add(h);return ()=>handlers.get(type)?.delete(h);};
  return {
    on:(t,fn)=>add(t,fn,false),
    once:(t,fn)=>add(t,fn,true),
    emit(type,payload){let delivered=0;
      for(const h of [...(handlers.get(type)||[])]){
        if(h.once)handlers.get(type).delete(h);
        try{h.fn(payload);delivered++;}catch{/* isolate handler faults */}}
      return delivered;},
    listenerCount:type=>handlers.get(type)?.size||0,
  };
}
