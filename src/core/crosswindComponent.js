// PicoSpace Gallery core utility — pure, unit-tested.
const norm180 = (deg) => ((deg + 540) % 360) - 180;
// Wind direction is where the wind comes FROM; runway heading is takeoff direction.
export const windComponents = (windKt, windFromDeg, runwayHeadingDeg) => {
  const diff = (norm180(windFromDeg - runwayHeadingDeg) * Math.PI) / 180;
  return { headwindKt: windKt * Math.cos(diff), crosswindKt: windKt * Math.sin(diff) };
};
export const crosswindKt = (w, from, rwy) => Math.abs(windComponents(w, from, rwy).crosswindKt);
export const headwindKt = (w, from, rwy) => windComponents(w, from, rwy).headwindKt;
