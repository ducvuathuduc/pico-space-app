// 0-100 comfort estimate: penalises low fps, fast turning, hard acceleration.
export function comfortScore({fps=72,turnRateDeg=0,accel=0}={}){
  let score=100;
  if(fps<72)score-=(72-fps)*1.5;
  score-=Math.max(0,turnRateDeg-45)*0.2;
  score-=Math.max(0,accel-2)*8;
  return Math.round(Math.min(100,Math.max(0,score)));
}
export function comfortLabel(score){return score>=85?'comfortable':score>=60?'moderate':'uncomfortable';}
