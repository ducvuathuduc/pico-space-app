// Visit queue (pure logic): plan stops, walk them in order, skip freely.
export function createVisitQueue(ids=[]){
  let queue=[...new Set(ids)]; const done=[];
  return {enqueue(id){if(id&&!queue.includes(id)&&!done.includes(id))queue.push(id);return [...queue];},
    peek(){return queue[0]??null;},
    next(){const id=queue.shift()??null; if(id)done.push(id); return id;},
    skip(){const id=queue.shift()??null; if(id)queue.push(id); return queue[0]??null;},
    remove(id){queue=queue.filter(x=>x!==id);},
    list(){return [...queue];}, completed(){return [...done];},
    get size(){return queue.length;}, get isComplete(){return queue.length===0;}};}
