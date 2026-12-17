// Annotations (pure logic): short visitor notes pinned to exhibits.
const MAX=280;
export function createAnnotations(){
  const map=new Map();
  return {set(id,text){const clean=String(text??'').trim().slice(0,MAX);
      if(!clean){map.delete(id);return null;} map.set(id,clean); return clean;},
    get(id){return map.get(id)??null;}, has(id){return map.has(id);},
    remove(id){map.delete(id);}, list(){return [...map.entries()].map(([id,text])=>({id,text}));},
    serialize(){return JSON.stringify([...map.entries()]);}, get size(){return map.size;}};}
export function parseAnnotations(json,validIds){
  const a=createAnnotations(); try{const entries=JSON.parse(json??'[]');
    if(Array.isArray(entries)) for(const [id,text] of entries)
      if(typeof id==='string'&&(!validIds||validIds.includes(id))) a.set(id,text);
  }catch{} return a;}
