// PicoSpace Gallery core utility — pure, unit-tested.
// Compact duration strings ("1h30m") for session / tour timers.
export function parseDuration(text){const re=/(\d+(?:\.\d+)?)\s*(d|h|m|s)/g;let total=0,matched='';
for(const m of String(text).matchAll(re)){const mult={d:86400,h:3600,m:60,s:1}[m[2]];total+=parseFloat(m[1])*mult;matched+=m[0];}
if(matched.replace(/\s/g,'')!==String(text).replace(/\s/g,''))throw new RangeError('bad duration');return total;}
export function formatDuration(seconds){if(seconds<0)throw new RangeError('negative');
const d=Math.floor(seconds/86400),h=Math.floor(seconds%86400/3600),m=Math.floor(seconds%3600/60),s=Math.floor(seconds%60);
const parts=[];if(d)parts.push(d+'d');if(h)parts.push(h+'h');if(m)parts.push(m+'m');if(s||!parts.length)parts.push(s+'s');return parts.join(' ');}
