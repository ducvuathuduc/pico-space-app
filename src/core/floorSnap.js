// PicoSpace Gallery core utility — pure, unit-tested.
export function snapFloor(y,floor=0,tol=0.03){return Math.abs(y-floor)<=tol?floor:y;}
