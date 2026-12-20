// PicoSpace Gallery core utility — pure, unit-tested.
export function quizScore(correct,total,streak=0){if(!total)return 0;return Math.round(correct/total*100)+Math.min(20,streak*2);}
