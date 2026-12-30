// PicoSpace Gallery core utility — pure, unit-tested.
// KMP prefix function and all-occurrences search (linear time).
export const prefixFunction = (pattern) => {
  const pi=new Array(pattern.length).fill(0);
  for(let i=1;i<pattern.length;i++){
    let j=pi[i-1];
    while(j>0&&pattern[i]!==pattern[j]) j=pi[j-1];
    if(pattern[i]===pattern[j]) j++;
    pi[i]=j;
  }
  return pi;
};
export const kmpSearchAll = (text, pattern) => {
  if(!pattern) return [];
  const pi=prefixFunction(pattern), out=[];
  let j=0;
  for(let i=0;i<text.length;i++){
    while(j>0&&text[i]!==pattern[j]) j=pi[j-1];
    if(text[i]===pattern[j]) j++;
    if(j===pattern.length){out.push(i-pattern.length+1);j=pi[j-1];}
  }
  return out;
};
