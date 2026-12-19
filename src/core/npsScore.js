// Net Promoter Score from 0-10 post-visit ratings.
export function nps(ratings) {
  if (!ratings.length) return null;
  const promoters = ratings.filter(r => r >= 9).length;
  const detractors = ratings.filter(r => r <= 6).length;
  return Math.round((promoters - detractors) / ratings.length * 100);
}
