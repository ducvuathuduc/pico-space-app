// PicoSpace Gallery core utility — pure, unit-tested.
// Business-day counting.
export function businessDaysBetween(start,end){let n=0;const d=new Date(start);while(d<end){d.setUTCDate(d.getUTCDate()+1);const day=d.getUTCDay();if(day!==0&&day!==6)n++;}return n;}
export const isWeekend=date=>[0,6].includes(date.getUTCDay());
