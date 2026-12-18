// Ambient audio playlist: next/previous with off/all/one repeat behaviour.
export function createPlaylist(ids,{repeat='all'}={}){
  let i=ids.length?0:-1;
  return {
    current(){return i<0?null:ids[i];},
    next(){if(i<0)return null;
      if(repeat==='one')return ids[i];
      if(i===ids.length-1){if(repeat!=='all')return null;i=0;}else i++;
      return ids[i];},
    previous(){if(i<0)return null;i=(i-1+ids.length)%ids.length;return ids[i];},
  };
}
