// PicoSpace Gallery core utility — pure, unit-tested.
// Deterministic daily challenge: every visitor gets the same challenge
// on the same date without a server round-trip (stable string hash).
export function hashString(str) {
  let h=2166136261;
  for (let i=0;i<str.length;i++) { h^=str.charCodeAt(i); h=Math.imul(h,16777619); }
  return h>>>0;
}
export function pickDailyChallenge(challenges, dateISO) {
  if (!challenges.length) return null;
  return challenges[hashString(dateISO)%challenges.length];
}
