// Preload queue: hands out batches up to a concurrency limit, tracks done.
export function createPreloadQueue(ids,{concurrency=3}={}){
  const pending=[...ids];const active=new Set();const done=new Set();
  return {
    nextBatch(){const batch=[];
      while(active.size<concurrency&&pending.length){const id=pending.shift();active.add(id);batch.push(id);}
      return batch;},
    complete(id){if(active.delete(id))done.add(id);},
    get pendingCount(){return pending.length;},
    get activeCount(){return active.size;},
    get doneCount(){return done.size;},
    get finished(){return pending.length===0&&active.size===0;},
  };
}
