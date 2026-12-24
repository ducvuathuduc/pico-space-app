// PicoSpace Gallery core utility — pure, unit-tested.
// SMPTE-style timecode for the guided-tour video timeline.
const pad=n=>String(n).padStart(2,'0');
export function formatTimecode(seconds,fps=25){if(seconds<0)throw new RangeError('negative');
const totalFrames=Math.round(seconds*fps);const f=totalFrames%fps;const s=Math.floor(totalFrames/fps)%60;
const m=Math.floor(totalFrames/(fps*60))%60;const h=Math.floor(totalFrames/(fps*3600));
return pad(h)+':'+pad(m)+':'+pad(s)+':'+pad(f);}
export function parseTimecode(tc,fps=25){const m=/^(\d+):(\d{2}):(\d{2}):(\d{2})$/.exec(tc);if(!m)throw new RangeError('bad timecode');
const [,h,mi,s,f]=m.map(Number);if(mi>59||s>59||f>=fps)throw new RangeError('out of range');
return h*3600+mi*60+s+f/fps;}
