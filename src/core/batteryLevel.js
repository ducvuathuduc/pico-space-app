// Battery classification for HUD warnings; unknown readings stay unknown.
export function batteryStatus(pct){
  if(!Number.isFinite(pct))return {level:'unknown',warn:false};
  const p=Math.min(100,Math.max(0,pct));
  const level=p<=10?'critical':p<=25?'low':p<=60?'medium':'good';
  return {level,warn:p<=25,percent:Math.round(p)};
}
export function estimateMinutes(pct,fullMinutes=150){
  if(!Number.isFinite(pct))return null;
  return Math.round(Math.min(100,Math.max(0,pct))/100*fullMinutes);
}
