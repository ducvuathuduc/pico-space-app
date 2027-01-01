// PicoSpace Gallery core utility — pure, unit-tested.
// PCR copies grow as N = N0 (1+E)^cycles with per-cycle efficiency E in [0,1].
export const pcrYield=(initialCopies,efficiency,cycles)=>
  initialCopies*(1+efficiency)**cycles;
export const pcrCyclesNeeded=(initialCopies,targetCopies,efficiency)=>
  Math.ceil(Math.log(targetCopies/initialCopies)/Math.log(1+efficiency));
export const pcrEfficiencyFromFold=(initialCopies,finalCopies,cycles)=>
  (finalCopies/initialCopies)**(1/cycles)-1;
