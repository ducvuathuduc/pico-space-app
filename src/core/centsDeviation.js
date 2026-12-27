// PicoSpace Gallery core utility — pure, unit-tested.
// Cents between two frequencies: 1200 per octave, 100 per semitone.
export const centsBetween = (freq, reference) => 1200 * Math.log2(freq / reference);
export const freqFromCents = (reference, cents) => reference * 2 ** (cents / 1200);
export const nearestSemitoneOffset = (freq, reference) =>
  Math.round(centsBetween(freq, reference) / 100);
export const isInTune = (freq, reference, toleranceCents = 5) =>
  Math.abs(centsBetween(freq, reference)) <= toleranceCents;
