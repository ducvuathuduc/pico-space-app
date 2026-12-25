// PicoSpace Gallery core utility — pure, unit-tested.
// Typing speed and accuracy.
export const wpm=(chars,seconds)=>chars/5/(seconds/60);
export const accuracy=(correct,total)=>total?correct/total*100:0;
export const adjustedWpm=(chars,seconds,correct,total)=>wpm(chars,seconds)*accuracy(correct,total)/100;
