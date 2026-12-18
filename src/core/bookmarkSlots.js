// Fixed bookmark slots (viewpoint + exhibit), save/recall/clear by slot number.
export function createBookmarks(slots=4){
  const data=new Array(slots).fill(null);
  const check=i=>{if(!Number.isInteger(i)||i<0||i>=slots)throw new RangeError('slot out of range');};
  return {
    save(i,value){check(i);data[i]={...value};},
    recall(i){check(i);return data[i]?{...data[i]}:null;},
    clear(i){check(i);data[i]=null;},
    used(){return data.map((v,i)=>v?i:null).filter(v=>v!==null);},
  };
}
