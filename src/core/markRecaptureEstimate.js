// PicoSpace Gallery core utility — pure, unit-tested.
// Closed-population estimate from marked M, second sample C, recaptures R.
 // Chapman form corrects the small-sample bias of Lincoln-Petersen.
export const lincolnPetersenEstimate=(marked,secondSample,recaptured)=>
  marked*secondSample/recaptured;
export const chapmanEstimate=(marked,secondSample,recaptured)=>
  (marked+1)*(secondSample+1)/(recaptured+1)-1;
export const chapmanStandardError=(marked,secondSample,recaptured)=>Math.sqrt(
  (marked+1)*(secondSample+1)*(marked-recaptured)*(secondSample-recaptured)/
  ((recaptured+1)**2*(recaptured+2)));
