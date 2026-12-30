// PicoSpace Gallery core utility — pure, unit-tested.
// Carnot COP for refrigeration and heat pump (absolute temperatures).
export const carnotCopRefrigeration = (coldK, hotK) => {
  if (hotK<=coldK) throw new RangeError('hot side must be warmer');
  return coldK/(hotK-coldK);
};
export const carnotCopHeatPump = (coldK, hotK) => carnotCopRefrigeration(coldK,hotK)+1;
// EER (Btu/Wh) = COP * 3.412; SEER-style conversion back.
export const copToEer = (cop) => cop*3.412141633;
export const eerToCop = (eer) => eer/3.412141633;
