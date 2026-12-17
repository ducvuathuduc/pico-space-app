// Achievements (pure logic): badges derived from visited/favourite counts,
// recomputed from state so they can never disagree with the HUD counters.
export const ACHIEVEMENTS=Object.freeze([
  {id:'first-steps',label:'First Steps',metric:'visited',threshold:1},
  {id:'explorer',label:'Explorer',metric:'visited',threshold:3},
  {id:'curator',label:'Curator',metric:'favourites',threshold:3},
  {id:'completionist',label:'Completionist',metric:'visitedRatio',threshold:1},
  {id:'tour-guide',label:'Tour Guide',metric:'toursCompleted',threshold:1}]);
export function evaluateAchievements({visited=0,favourites=0,total=0,toursCompleted=0}={}){
  const metrics={visited,favourites,toursCompleted,
    visitedRatio:total>0?visited/total:0};
  return ACHIEVEMENTS.map(a=>({...a,earned:metrics[a.metric]>=a.threshold,
    progress:Math.min(1,metrics[a.metric]/a.threshold)}));}
export function nextAchievement(state){
  return evaluateAchievements(state).filter(a=>!a.earned)
    .sort((a,b)=>b.progress-a.progress)[0]??null;}
