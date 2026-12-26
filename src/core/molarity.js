// PicoSpace Gallery core utility — pure, unit-tested.
// Moles, molarity and dilution (C1V1=C2V2).
export const moles=(massG,molarMass)=>massG/molarMass;
export const molarity=(mol,litres)=>mol/litres;
export const massForMoles=(mol,molarMass)=>mol*molarMass;
export const dilutedConcentration=(c1,v1,v2)=>c1*v1/v2;
export const volumeForDilution=(c1,v1,c2)=>c1*v1/c2;
