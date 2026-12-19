// Split narration text into timed caption cues at a readable pace.
export function captionCues(text, charsPerSecond = 14, startAt = 0) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const cues = []; let line = [], t = startAt;
  const flush = () => { if (!line.length) return;
    const s = line.join(' '); const dur = Math.max(1.2, s.length / charsPerSecond);
    cues.push({ text: s, start: +t.toFixed(2), end: +(t + dur).toFixed(2) }); t += dur; line = []; };
  for (const w of words) { if (line.join(' ').length + w.length > 42) flush(); line.push(w); }
  flush(); return cues;
}
