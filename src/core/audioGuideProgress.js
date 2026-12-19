// Progress across audio-guide chapters for the HUD ring.
export function guideProgress(chapters, currentIndex, chapterFraction) {
  if (!chapters.length) return 0;
  const done = chapters.slice(0, currentIndex).reduce((s, c) => s + c.seconds, 0);
  const cur = (chapters[currentIndex]?.seconds ?? 0) * Math.min(1, Math.max(0, chapterFraction));
  const total = chapters.reduce((s, c) => s + c.seconds, 0);
  return total ? +((done + cur) / total).toFixed(4) : 0;
}
