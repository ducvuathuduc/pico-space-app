// PicoSpace Gallery core utility — pure, unit-tested.
// MCC from confusion matrix; +1 perfect, 0 random, -1 inverse prediction.
export const matthewsCorrelation=(tp,tn,fp,fn)=>(tp*tn-fp*fn)/Math.sqrt((tp+fp)*(tp+fn)*(tn+fp)*(tn+fn));
