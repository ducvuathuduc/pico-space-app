// Match a speech transcript to a known command; low confidence is ignored.
export const COMMANDS = { 'next exhibit': 'next', 'previous exhibit': 'prev',
  'add to favourites': 'favourite', 'start tour': 'tour', 'go home': 'home' };
export function matchCommand(transcript, confidence = 1, minConfidence = 0.55) {
  if (confidence < minConfidence) return null;
  const key = transcript.toLowerCase().trim().replace(/[.!?]+$/, '');
  return COMMANDS[key] ?? null;
}
