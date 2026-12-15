// localStorage save: campaign unlocks, stars, best scores, badges.
const KEY = 'twin-peaks-spot-save-v1';
export function loadSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...freshSave(), ...JSON.parse(raw) };
  } catch { /* private mode */ }
  return freshSave();
}
export function freshSave() {
  return { unlocked: 1, stars: {}, best: {}, muted: false,
    stats: { cleared: 0, accuracy: 0, bestTime: 0, bestCombo: 0,
      noHintClears: 0, hardClears: 0, dailyClears: 0 } };
}
export function storeSave(save) {
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* ignore */ }
}
export function recordClear(save, sceneId, stars, score, state) {
  save.stars[sceneId] = Math.max(save.stars[sceneId] || 0, stars);
  save.best[sceneId] = Math.max(save.best[sceneId] || 0, score);
  save.unlocked = Math.max(save.unlocked, Math.min(12, sceneId + 2));
  const st = save.stats;
  st.cleared += 1;
  st.bestCombo = Math.max(st.bestCombo, state.bestCombo);
  if (!st.bestTime || state.elapsed < st.bestTime) st.bestTime = Math.round(state.elapsed);
  if (state.hintsUsed === 0) st.noHintClears += 1;
  if (state.diffId === 'hard') st.hardClears += 1;
  if (state.mode === 'daily') st.dailyClears += 1;
  const acc = state.clicks ? state.foundCount / state.clicks : 1;
  st.accuracy = Math.max(st.accuracy, acc);
  storeSave(save);
}
