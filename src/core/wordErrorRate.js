// PicoSpace Gallery core utility — pure, unit-tested.
// ASR scoring: WER = (substitutions + deletions + insertions) / reference words.
export const wordErrorRate=(substitutions,deletions,insertions,referenceWords)=>
  (substitutions+deletions+insertions)/referenceWords;
export const wordAccuracy=(substitutions,deletions,insertions,referenceWords)=>
  Math.max(0,1-wordErrorRate(substitutions,deletions,insertions,referenceWords));
export const characterErrorRate=(substitutions,deletions,insertions,referenceChars)=>
  (substitutions+deletions+insertions)/referenceChars;
