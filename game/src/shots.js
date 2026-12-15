// Deterministic screenshot states (?shot=play|hint|levels|results).
// Fixed seeds and pre-found differences make every render reproducible.
export function shotParams() {
  const q = new URLSearchParams(location.search);
  return { shot: q.get('shot') || '', seed: q.get('seed') || '1' };
}
export function applyShot(state, shot, nowMs) {
  const find = (n) => {
    const d = state.diffs[n];
    if (d && !d.found) {
      d.found = true; state.foundCount += 1;
    }
  };
  if (shot === 'play') {
    [0, 1, 2, 3].forEach(find);
    state.combo = 3; state.bestCombo = 3; state.score = 475;
    state.elapsed = 83; state.clicks = 5; state.lastFindAt = nowMs;
    state.message = 'The boat changed its words! ' +
      (state.diffs.length - state.foundCount) + ' to go.';
  } else if (shot === 'hint') {
    [0, 1, 2].forEach(find);
    state.combo = 4; state.bestCombo = 4; state.score = 620;
    state.elapsed = 64; state.clicks = 4; state.lastFindAt = nowMs;
    let open = state.diffs.findIndex((d) => !d.found && d.ly > 250);
    if (open < 0) open = state.diffs.findIndex((d) => !d.found);
    state.hintIdx = open; state.hintUntil = nowMs + 60000;
    state.hintsLeft = Math.max(0, state.hintsLeft - 1);
    state.hintsUsed = 1;
    state.banner = 'COMBO x4  +200';
    state.bannerUntil = nowMs + 60000;
    state.message = 'Hint: look inside the golden ring. (-75 pts)';
  } else if (shot === 'results') {
    state.diffs.forEach((d) => { d.found = true; });
    state.foundCount = state.diffs.length;
    state.combo = 5; state.bestCombo = 6; state.score = 1480;
    state.elapsed = 97; state.clicks = state.diffs.length;
    state.over = true; state.won = true;
    state.message = 'Every difference found.';
  }
  return state;
}
export const SHOT_SCENES = { play: 1, hint: 3, results: 9, levels: 0 };
