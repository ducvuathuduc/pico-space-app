// Grades a connection for shared/multiuser gallery sessions.
export function gradeNetwork({rttMs,jitterMs=0,lossPct=0}={}){
  if(!Number.isFinite(rttMs))return 'unknown';
  const score=rttMs+jitterMs*2+lossPct*20;
  return score<80?'excellent':score<150?'good':score<300?'fair':'poor';
}
export function suitableForMultiuser(stats){return ['excellent','good'].includes(gradeNetwork(stats));}
