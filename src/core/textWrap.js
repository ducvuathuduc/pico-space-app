// Greedy word wrap for info panels; over-long words are hard-split.
export function wrapText(text,width=28){
  if(!(width>=4))throw new RangeError('width too small');
  const lines=[];let line='';
  for(const raw of String(text).split(/\s+/).filter(Boolean)){
    let word=raw;
    while(word.length>width){if(line){lines.push(line);line='';}
      lines.push(word.slice(0,width));word=word.slice(width);}
    if(!line)line=word;
    else if(line.length+1+word.length<=width)line+=' '+word;
    else{lines.push(line);line=word;}
  }
  if(line)lines.push(line);
  return lines;
}
