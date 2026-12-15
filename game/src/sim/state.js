// One hunt's live state and its rules: clicks, hints, misses, winning.
import { buildDifferences } from './diffs.js';
import { difficulty } from '../data/difficulties.js';
import { findPoints, comboAlive } from './scoring.js';
export function createHunt(scene, mode, diffId, seedText) {
  const { diffs, right } = buildDifferences(scene, diffId, seedText);
  const spec = difficulty(diffId);
  return {
    scene, mode, diffId, seedText, diffs, right,
    foundCount: 0, score: 0, combo: 0, bestCombo: 0,
    clicks: 0, misses: 0, hintsLeft: spec.hints, hintsUsed: 0,
    elapsed: 0, timeLeft: mode === 'blitz' ? 180 : Infinity,
    lastFindAt: -99999, hintIdx: -1, hintUntil: 0,
    missMarks: [], over: false, won: false, paused: false,
    message: 'Find ' + diffs.length + ' differences. Click either picture!',
    banner: '', bannerUntil: 0,
  };
}
export function remaining(state) { return state.diffs.length - state.foundCount; }
export function guess(state, x, y, side, nowMs) {
  if (state.over || state.paused) return { result: 'ignored' };
  state.clicks += 1;
  const spec = difficulty(state.diffId);
  let best = null, bestDist = Infinity;
  for (const d of state.diffs) {
    if (d.found) continue;
    const px = side === 'left' ? d.lx : d.rx;
    const py = side === 'left' ? d.ly : d.ry;
    const dist = Math.hypot(x - px, y - py);
    if (dist < bestDist) { bestDist = dist; best = d; }
  }
  if (best && bestDist <= Math.max(spec.radius, best.r)) {
    best.found = true;
    state.foundCount += 1;
    state.combo = comboAlive(state.lastFindAt, nowMs) ? state.combo + 1 : 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    state.lastFindAt = nowMs;
    const points = findPoints(state.combo);
    state.score += points;
    if (state.hintIdx === best.n - 1) state.hintIdx = -1;
    state.message = best.label + '! ' + remaining(state) + ' to go.';
    if (state.combo >= 3) {
      state.banner = 'COMBO x' + state.combo + '  +' + points;
      state.bannerUntil = nowMs + 1600;
    }
    if (remaining(state) === 0) { state.over = true; state.won = true; }
    return { result: 'found', diff: best, points };
  }
  state.misses += 1;
  state.combo = 0;
  state.score = Math.max(0, state.score - spec.missScore);
  if (state.mode === 'blitz') state.timeLeft -= spec.missTime;
  state.missMarks.push({ x, y, side, at: nowMs });
  state.message = 'No difference there. -' + spec.missScore + ' pts' +
    (state.mode === 'blitz' ? ', -' + spec.missTime + 's' : '') + '.';
  return { result: 'miss' };
}
export function useHint(state, nowMs) {
  if (state.over || state.hintsLeft <= 0) return null;
  const open = state.diffs.filter((d) => !d.found);
  if (!open.length) return null;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 75);
  const d = open[Math.floor(Math.random() * open.length)];
  state.hintIdx = d.n - 1;
  state.hintUntil = nowMs + 4200;
  state.message = 'Hint: look inside the golden ring. (-75 pts)';
  return d;
}
export function tick(state, dt) {
  if (state.over || state.paused) return;
  state.elapsed += dt;
  if (state.mode === 'blitz') {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0; state.over = true; state.won = false;
      state.message = 'Time up! The differences keep their secrets.';
    }
  }
}
