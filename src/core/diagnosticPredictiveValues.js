// PicoSpace Gallery core utility — pure, unit-tested.
// Bayes applied to a diagnostic test: predictive values depend on prevalence,
 // likelihood ratios do not.
export const positivePredictiveValue=(sensitivity,specificity,prevalence)=>
  sensitivity*prevalence/(sensitivity*prevalence+(1-specificity)*(1-prevalence));
export const negativePredictiveValue=(sensitivity,specificity,prevalence)=>
  specificity*(1-prevalence)/(specificity*(1-prevalence)+(1-sensitivity)*prevalence);
export const positiveLikelihoodRatio=(sensitivity,specificity)=>sensitivity/(1-specificity);
export const negativeLikelihoodRatio=(sensitivity,specificity)=>(1-sensitivity)/specificity;
