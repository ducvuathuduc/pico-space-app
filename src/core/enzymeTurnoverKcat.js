// PicoSpace Gallery core utility — pure, unit-tested.
// kcat = Vmax/[E]total; catalytic efficiency kcat/Km; specificity constant comparison.
export const kcatFromVmax=(vmax,enzymeTotal)=>vmax/enzymeTotal;
export const catalyticEfficiency=(kcat,km)=>kcat/km;
