// PicoSpace Gallery core utility — pure, unit-tested.
// Chord transposition by semitones.
export const NOTES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
export const transposeNote=(note,semitones)=>NOTES[((NOTES.indexOf(note)+semitones)%12+12)%12];
export const transposeChord=(notes,semitones)=>notes.map(n=>transposeNote(n,semitones));
