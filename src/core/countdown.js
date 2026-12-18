// Countdown to a gallery event; negative remaining clamps to zero / started.
export function countdownParts(now,target){
  const ms=Math.max(0,target-now);const s=Math.floor(ms/1000);
  return {started:target<=now,days:Math.floor(s/86400),hours:Math.floor(s%86400/3600),
          minutes:Math.floor(s%3600/60),seconds:s%60};
}
export function formatCountdown(now,target){
  const p=countdownParts(now,target);if(p.started)return 'started';
  const pad=n=>String(n).padStart(2,'0');
  return p.days>0?`${p.days}d ${pad(p.hours)}:${pad(p.minutes)}:${pad(p.seconds)}`
                 :`${pad(p.hours)}:${pad(p.minutes)}:${pad(p.seconds)}`;
}
