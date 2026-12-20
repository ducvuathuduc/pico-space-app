// PicoSpace Gallery core utility — pure, unit-tested.
export function drawCallStatus(calls,budget=150){return calls<=budget?'ok':calls<=budget*1.5?'warn':'over';}
