// Chunk long narration for TTS engines with per-utterance limits.
export function chunkForTts(text, maxChars = 180) {
  const sentences = String(text).match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [];
  const chunks = []; let cur = '';
  for (const s of sentences.map(x => x.trim()).filter(Boolean)) {
    if ((cur + ' ' + s).trim().length > maxChars && cur) { chunks.push(cur); cur = s; }
    else cur = (cur + ' ' + s).trim();
  }
  if (cur) chunks.push(cur);
  return chunks;
}
export function clampRate(rate) { return Math.min(2, Math.max(0.5, rate)); }
