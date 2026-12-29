// PicoSpace Gallery core utility — pure, unit-tested.
// Log mean temperature difference from the two end temperature gaps.
export const logMeanTempDiff = (dt1, dt2) => {
  if (dt1 <= 0 || dt2 <= 0) throw new RangeError('temperature gaps must be > 0');
  return dt1 === dt2 ? dt1 : (dt1 - dt2) / Math.log(dt1 / dt2);
};
// Heat duty Q = U A LMTD (watts with U in W/m2K and A in m2).
export const heatExchangerDutyW = (overallUWm2K, areaM2, dt1, dt2) =>
  overallUWm2K * areaM2 * logMeanTempDiff(dt1, dt2);
// Required area for a target duty.
export const heatExchangerAreaM2 = (dutyW, overallUWm2K, dt1, dt2) =>
  dutyW / (overallUWm2K * logMeanTempDiff(dt1, dt2));
