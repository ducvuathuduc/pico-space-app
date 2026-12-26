// PicoSpace Gallery core utility — pure, unit-tested.
// Linear and volumetric thermal expansion.
export const linearExpansion=(lengthM,alphaPerK,deltaT)=>lengthM*alphaPerK*deltaT;
export const expandedLength=(lengthM,alphaPerK,deltaT)=>lengthM+linearExpansion(lengthM,alphaPerK,deltaT);
export const volumetricExpansion=(volumeM3,betaPerK,deltaT)=>volumeM3*betaPerK*deltaT;
