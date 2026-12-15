// Header HUD and footer dock: the big remaining counter lives here.
import { remaining } from '../sim/state.js';
import { fmtTime } from '../sim/scoring.js';
import { tipFor } from '../data/tips.js';
export function renderHud(el, state, save) {
  const left = state ? remaining(state) : 0;
  const clock = state && state.mode === 'blitz'
    ? fmtTime(state.timeLeft) : fmtTime(state ? state.elapsed : 0);
  el.innerHTML =
    '<div class="logo">TWIN PEAKS<small>SPOT THE DIFFERENCE</small></div>' +
    '<div class="scene-name">' + (state ? state.scene.name : 'Choose a hunt') +
    '<small>' + (state ? state.scene.sub : '12 scenes · 651 details · 7 kinds of change') + '</small></div>' +
    '<div class="counter"><b>' + left + '</b><span>LEFT TO FIND</span></div>' +
    '<div class="pill"><b>' + clock + '</b><span>' +
    (state && state.mode === 'blitz' ? 'TIME LEFT' : 'TIME') + '</span></div>' +
    '<div class="pill combo"><b>x' + (state ? Math.max(1, state.combo) : 1) +
    '</b><span>COMBO</span></div>' +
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
