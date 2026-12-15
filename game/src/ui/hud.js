// Header HUD and footer dock: the big remaining counter lives here.
import { remaining } from '../sim/state.js';
import { comboAlive, fmtTime } from '../sim/scoring.js';
import { tipFor } from '../data/tips.js';
// The combo pill tells the truth about the 8-second chain window:
// while a chain is alive it counts the seconds left to extend it,
// and once the window lapses it reads x1 / COOLED instead of
// advertising a multiplier the next find would not actually get.
// A finished hunt keeps its earned combo on display.
function comboPill(state) {
  if (!state || state.combo < 2) return { value: 1, label: 'COMBO' };
  if (state.over) return { value: state.combo, label: 'COMBO' };
  const now = performance.now();
  if (!comboAlive(state.lastFindAt, now)) return { value: 1, label: 'COOLED' };
  const secs = Math.max(1, Math.ceil((state.lastFindAt + 8000 - now) / 1000));
  return { value: state.combo, label: 'COMBO · ' + secs + 'S' };
}
export function renderHud(el, state, save) {
  const left = state ? remaining(state) : 0;
  const combo = comboPill(state);
  const clock = state && state.mode === 'blitz'
    ? fmtTime(state.timeLeft) : fmtTime(state ? state.elapsed : 0);
  el.innerHTML =
    '<div class="logo">TWIN PEAKS<small>SPOT THE DIFFERENCE</small></div>' +
    '<div class="scene-name">' + (state ? state.scene.name : 'Choose a hunt') +
    '<small>' + (state ? state.scene.sub : '12 scenes · 651 details · 7 kinds of change') + '</small></div>' +
    '<div class="counter"><b>' + left + '</b><span>LEFT TO FIND</span></div>' +
    '<div class="pill"><b>' + clock + '</b><span>' +
    (state && state.mode === 'blitz' ? 'TIME LEFT' : 'TIME') + '</span></div>' +
    '<div class="pill combo"><b>x' + combo.value +
    '</b><span>' + combo.label + '</span></div>' +
    '<div class="pill"><b>' + (state ? state.score : 0) + '</b><span>SCORE</span></div>' +
    '<button id="btn-hint" class="gold"' + (state && state.hintsLeft > 0 ? '' : ' disabled') +
    '>Hint (' + (state ? state.hintsLeft : 0) + ')</button>' +
    '<button id="btn-mute">' + (save.muted ? 'Unmute' : 'Mute') + '</button>';
}
export function renderDock(el, state, tipIndex) {
  if (!state) { el.innerHTML = '<div id="msg">Pick a mode and a scene to begin.</div>'; return; }
  const dots = state.diffs.map((d) =>
    '<div class="dot' + (d.found ? ' found' : '') + '">' +
    (d.found ? d.n : '?') + '</div>').join('');
  el.innerHTML = '<div class="dots">' + dots + '</div>' +
    '<div id="msg">' + state.message + '<small>' + tipFor(tipIndex) +
    ' Keys: arrows + Enter guess · H hint · M mute · Esc menu</small></div>' +
    '<button id="btn-menu">Menu</button>' +
    '<button id="btn-restart">Restart</button>';
}
