// PicoSpace Gallery core utility — pure, unit-tested.
// Leap years, month lengths and day of year.
export const isLeapYear=(y)=>(y%4===0&&y%100!==0)||y%400===0;
export const daysInMonth=(y,m)=>[31,isLeapYear(y)?29:28,31,30,31,30,31,31,30,31,30,31][m-1];
export const daysInYear=(y)=>isLeapYear(y)?366:365;
export const dayOfYear=(y,m,d)=>{let n=d;for(let i=1;i<m;i++)n+=daysInMonth(y,i);return n;};
