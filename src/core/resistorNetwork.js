// PicoSpace Gallery core utility — pure, unit-tested.
// Series/parallel resistor networks and current division.
export const seriesResistance=(rs)=>rs.reduce((a,b)=>a+b,0);
export const parallelResistance=(rs)=>1/rs.reduce((a,r)=>a+1/r,0);
export const currentThrough=(volts,ohms)=>volts/ohms;
export const parallelBranchCurrent=(total,rBranch,rOther)=>total*rOther/(rBranch+rOther);
