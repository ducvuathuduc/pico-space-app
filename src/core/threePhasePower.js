// PicoSpace Gallery core utility — pure, unit-tested.
// Balanced three-phase: P = sqrt(3) V_LL I cos(phi); S = sqrt(3) V_LL I.
export const threePhaseActiveW = (vLineLine, currentA, powerFactor) =>
  Math.sqrt(3)*vLineLine*currentA*powerFactor;
export const threePhaseApparentVa = (vLineLine, currentA) =>
  Math.sqrt(3)*vLineLine*currentA;
export const threePhaseReactiveVar = (vLineLine, currentA, powerFactor) =>
  threePhaseApparentVa(vLineLine,currentA)*Math.sqrt(Math.max(0,1-powerFactor*powerFactor));
// Line current for a target active power.
export const threePhaseCurrentA = (powerW, vLineLine, powerFactor) =>
  powerW/(Math.sqrt(3)*vLineLine*powerFactor);
