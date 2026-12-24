// PicoSpace Gallery core utility — pure, unit-tested.
// Heart-rate training zones (Karvonen) for the fitness exhibit.
export function maxHeartRate(age){return 220-age;}
export function heartRateZones(age,restingHr){const max=maxHeartRate(age);const reserve=max-restingHr;
const bounds=[[0.5,0.6],[0.6,0.7],[0.7,0.8],[0.8,0.9],[0.9,1.0]];
return bounds.map(([lo,hi],i)=>({zone:i+1,min:Math.round(restingHr+reserve*lo),max:Math.round(restingHr+reserve*hi)}));}
export function zoneForBpm(bpm,age,restingHr){const zones=heartRateZones(age,restingHr);
for(const z of zones)if(bpm<=z.max)return z.zone;return 5;}
