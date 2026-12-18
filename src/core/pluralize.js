// Count labels: English singular/plural, Vietnamese invariant noun.
export function countLabel(count,noun,locale='en'){
  if(locale==='vi')return `${count} ${noun}`;
  return `${count} ${noun}${count===1?'':'s'}`;
}
