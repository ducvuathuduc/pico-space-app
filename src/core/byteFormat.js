// PicoSpace Gallery core utility — pure, unit-tested.
// Human-readable byte sizes for asset download progress.
const UNITS=['B','KB','MB','GB','TB','PB'];
export function formatBytes(bytes,decimals=1){if(bytes<0)throw new RangeError('negative');if(bytes===0)return '0 B';
const i=Math.min(UNITS.length-1,Math.floor(Math.log(bytes)/Math.log(1024)));
const v=bytes/1024**i;return (i===0?String(bytes):v.toFixed(decimals).replace(/\.0$/,''))+' '+UNITS[i];}
export function parseBytes(text){const m=/^\s*([0-9]*\.?[0-9]+)\s*([KMGTP]?B)?\s*$/i.exec(text);if(!m)throw new RangeError('bad size');
const unit=(m[2]||'B').toUpperCase();const idx=unit==='B'?0:'KMGTP'.indexOf(unit[0])+1;return parseFloat(m[1])*1024**idx;}
