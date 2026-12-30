// PicoSpace Gallery core utility — pure, unit-tested.
// Decimal degrees <-> degrees/minutes/seconds with hemisphere letters.
export const decimalToDms = (decimal, isLatitude=true) => {
  const hemi=isLatitude?(decimal<0?'S':'N'):(decimal<0?'W':'E');
  const abs=Math.abs(decimal);
  let degrees=Math.floor(abs);
  let minutesFloat=(abs-degrees)*60;
  let minutes=Math.floor(minutesFloat);
  let seconds=Math.round((minutesFloat-minutes)*60*1000)/1000;
  if(seconds>=60){seconds-=60;minutes++;}
  if(minutes>=60){minutes-=60;degrees++;}
  return {degrees,minutes,seconds,hemisphere:hemi};
};
export const dmsToDecimal = ({degrees,minutes,seconds,hemisphere}) => {
  const sign=(hemisphere==='S'||hemisphere==='W')?-1:1;
  return sign*(degrees+minutes/60+seconds/3600);
};
