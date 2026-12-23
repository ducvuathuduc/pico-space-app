// PicoSpace Gallery core utility — pure, unit-tested.
// Egress width / occupant-load estimates (planning aid only,
// not a code-compliance certification).
export function occupantLoad(areaM2,m2PerPerson){return Math.floor(areaM2/m2PerPerson);}
export function requiredExitWidthMm(occupants,mmPerPerson=5){return occupants*mmPerPerson;}
export function exitCapacity(widthMm,mmPerPerson=5){return Math.floor(widthMm/mmPerPerson);}
export function evacuationTimeSeconds(occupants,exitWidthM,flowPerMPerS=1.3){return occupants/(exitWidthM*flowPerMPerS);}
