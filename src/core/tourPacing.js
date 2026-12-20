// PicoSpace Gallery core utility — pure, unit-tested.
export function stopSeconds(words,wpm=150,min=8){return Math.max(min,Math.ceil(words/wpm*60));}
