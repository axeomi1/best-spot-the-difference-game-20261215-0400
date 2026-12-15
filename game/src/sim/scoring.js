// Score, combo multiplier and star grading.
export function findPoints(combo) { return 100 + Math.min(combo, 10) * 25; }
export function comboAlive(lastFindAt, now) { return now - lastFindAt <= 8000; }
export function timeBonus(secondsLeft) { return Math.max(0, Math.round(secondsLeft)) * 5; }
export function accuracy(state) {
  return state.clicks ? state.foundCount / state.clicks : 1;
}
export function starsFor(state) {
  const acc = accuracy(state);
  let stars = 1;
  if (acc >= 0.72 && state.hintsUsed <= 2) stars = 2;
  if (acc >= 0.88 && state.hintsUsed === 0 && state.elapsed <= 150) stars = 3;
  return stars;
}
export function gradeWord(stars) {
  return ['Keep looking', 'Sharp eyes', 'Eagle-eyed', 'Legendary spotter'][stars];
}
export function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' +
    String(s % 60).padStart(2, '0');
}
