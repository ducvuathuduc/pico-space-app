// PicoSpace Gallery core utility — pure, unit-tested.
export const countSyllables = (word) => {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!w) return 0;
  const groups = w.replace(/e$/, '').match(/[aeiouy]+/g);
  return Math.max(1, groups ? groups.length : 1);
};
export const textStats = (text) => {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const sentences = Math.max(1, (text.match(/[.!?]+/g) ?? []).length);
  const syllables = words.reduce((s, w) => s + countSyllables(w), 0);
  return { words: words.length, sentences, syllables };
};
export const readingEase = (text) => {
  const { words, sentences, syllables } = textStats(text);
  return 206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words);
};
export const gradeLevel = (text) => {
  const { words, sentences, syllables } = textStats(text);
  return 0.39 * (words / sentences) + 11.8 * (syllables / words) - 15.59;
};
