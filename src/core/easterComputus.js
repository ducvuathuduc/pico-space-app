// PicoSpace Gallery core utility — pure, unit-tested.
// Anonymous Gregorian computus: Easter Sunday for a Gregorian year.
export const easterSunday = (year) => {
  if (!Number.isInteger(year) || year < 1583) throw new RangeError('year must be an integer >= 1583');
  const a=year%19,b=Math.floor(year/100),c=year%100;
  const d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3);
  const h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4;
  const l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451);
  const month=Math.floor((h+l-7*m+114)/31);
  const day=((h+l-7*m+114)%31)+1;
  return {year,month,day};
};
// Good Friday is two days before Easter Sunday (may cross month boundary).
export const goodFriday = (year) => {
  const e=easterSunday(year);
  const t=new Date(Date.UTC(e.year,e.month-1,e.day-2));
  return {year:t.getUTCFullYear(),month:t.getUTCMonth()+1,day:t.getUTCDate()};
};
