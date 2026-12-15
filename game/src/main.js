// Twin Peaks — Spot the Difference. Entry point: wires modes, hunts,
// rendering, input, sound and the deterministic screenshot states.
import { SCENES } from './data/scenes-index.js';
import { createHunt, guess, useHint, tick, remaining } from './sim/state.js';
import { loadSave, storeSave, recordClear } from './sim/save.js';
import { starsFor, timeBonus } from './sim/scoring.js';
import { MODES, dailySeed, dailySceneIndex } from './modes/modes.js';
import { nextSceneIndex, isUnlocked } from './modes/campaign.js';
import { BLITZ_CLEAR_BONUS, blitzNext } from './modes/blitz.js';
import { freshSeed, sceneForSeed } from './modes/seeded.js';
import { drawTwin, panelAt, PANEL } from './render/twin.js';
import { renderHud, renderDock } from './ui/hud.js';
import { renderMenu } from './ui/menu.js';
import { renderResults } from './ui/results.js';
import { attachKeyboard } from './ui/keyboard.js';
import { Particles, CONFETTI } from './fx/particles.js';
import { SoundBank } from './fx/audio.js';
import { shotParams, applyShot, SHOT_SCENES } from './shots.js';
import { noteFor } from './data/scene-notes.js';

const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const hudEl = document.getElementById('hud');
const dockEl = document.getElementById('dock');
const screenEl = document.getElementById('screen');
const bannerEl = document.getElementById('banner');
const save = loadSave();
const sound = new SoundBank();
sound.muted = save.muted;
const particles = new Particles();
const ui = { mode: 'campaign', diffId: 'normal' };
let state = null;
let sceneIndex = 0;
let blitzCleared = 0;
let shake = 0;
let tipIndex = 0;
let lastFrame = performance.now();
const shot = shotParams();
const frozen = Boolean(shot.shot);

function refreshChrome() {
  renderHud(hudEl, state, save);
  renderDock(dockEl, state, tipIndex);
  const hintBtn = document.getElementById('btn-hint');
  if (hintBtn) hintBtn.addEventListener('click', doHint);
  const muteBtn = document.getElementById('btn-mute');
  if (muteBtn) muteBtn.addEventListener('click', toggleMute);
  const menuBtn = document.getElementById('btn-menu');
  if (menuBtn) menuBtn.addEventListener('click', showMenu);
  const restartBtn = document.getElementById('btn-restart');
  if (restartBtn) restartBtn.addEventListener('click', () => startHunt(sceneIndex));
}
function showMenu() {
  state = null;
  bannerEl.hidden = true;
  renderMenu(screenEl, ui, save, (pick) => {
    if (pick.mode) { ui.mode = pick.mode; sound.click(); showMenu(); return; }
    if (pick.diffId) { ui.diffId = pick.diffId; sound.click(); showMenu(); return; }
    if (pick.scene !== undefined) {
      if (ui.mode === 'campaign' && !isUnlocked(save, pick.scene)) return;
      startHunt(pick.scene);
    }
  });
  refreshChrome();
}
function seedFor(index) {
  if (ui.mode === 'daily') return dailySeed();
  if (ui.mode === 'seeded') return freshSeed();
  return 'campaign-' + index + '-' + (save.stats.cleared + 1);
}
function startHunt(index) {
  if (ui.mode === 'daily') index = dailySceneIndex(new Date(), SCENES.length);
  if (ui.mode === 'seeded' && !frozen) index = sceneForSeed(freshSeed());
  sceneIndex = index;
  screenEl.hidden = true;
  state = createHunt(SCENES[index], ui.mode, ui.diffId, seedFor(index));
  if (ui.mode === 'blitz' && blitzCleared > 0 && window.__blitzClock) {
    state.timeLeft = window.__blitzClock;
  }
  tipIndex += 1;
  refreshChrome();
}
function finishHunt() {
  if (!state) return;
  if (state.won) {
    state.score += timeBonus(Math.max(0, 240 - state.elapsed));
    const stars = starsFor(state);
    recordClear(save, sceneIndex, stars, state.score, state);
    state.message = noteFor(sceneIndex);
    sound.fanfare();
    for (let i = 0; i < 5; i++) {
      particles.burst(220 + i * 210, 180 + (i % 2) * 90, CONFETTI);
    }
    if (ui.mode === 'blitz') {
      blitzCleared += 1;
      window.__blitzClock = state.timeLeft + BLITZ_CLEAR_BONUS;
      state.message = 'Blitz clear #' + blitzCleared + '! +' +
        BLITZ_CLEAR_BONUS + 's on the clock.';
    }
  }
  renderResults(screenEl, state, save,
    () => startHunt(ui.mode === 'blitz'
      ? blitzNext(sceneIndex, blitzCleared) : nextSceneIndex(sceneIndex)),
    showMenu);
  refreshChrome();
}
function doGuess(x, y, side) {
  if (!state || state.over) return;
  const now = performance.now();
  const res = guess(state, x, y, side, now);
  const px = (side === 'left' ? PANEL.leftX : PANEL.rightX) + x;
  const py = PANEL.y + y;
  if (res.result === 'found') {
    sound.found(state.combo);
    particles.burst(px, py, CONFETTI);
    particles.floater(px, py - 44, '+' + res.points, '#2ee59d');
    if (state.combo >= 3) {
      bannerEl.textContent = state.banner;
      bannerEl.hidden = false;
    }
  } else if (res.result === 'miss') {
    sound.miss();
    shake = 9;
    particles.floater(px, py - 40, 'MISS', '#ff5d73');
  }
  refreshChrome();
  if (state.over) setTimeout(finishHunt, frozen ? 0 : 650);
}
function doHint() {
  if (!state) return;
  const d = useHint(state, performance.now());
  if (d) { sound.hint(); refreshChrome(); }
}
function toggleMute() {
  save.muted = !save.muted;
  sound.muted = save.muted;
  storeSave(save);
  refreshChrome();
}
canvas.addEventListener('click', (ev) => {
  const rect = canvas.getBoundingClientRect();
  const px = (ev.clientX - rect.left) * (1280 / rect.width);
  const py = (ev.clientY - rect.top) * (640 / rect.height);
  const hit = panelAt(px, py);
  if (hit) doGuess(hit.x, hit.y, hit.side);
});
const cursor = attachKeyboard({
  guess: doGuess, hint: doHint, mute: toggleMute, menu: showMenu,
});
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state && !frozen) {
    const before = Math.ceil(state.timeLeft);
    tick(state, dt);
    if (state.mode === 'blitz' && Math.ceil(state.timeLeft) !== before &&
        state.timeLeft <= 10 && state.timeLeft > 0) sound.tick();
    if (state.over && screenEl.hidden && !state.won) finishHunt();
    if (Math.floor(now / 500) !== Math.floor((now - dt * 1000) / 500)) refreshChrome();
  }
  particles.update(frozen ? 0 : dt);
  shake = Math.max(0, shake - dt * 42);
  if (bannerEl.hidden === false && state && now > state.bannerUntil && !frozen) {
    bannerEl.hidden = true;
  }
  if (state) {
    drawTwin(ctx, state, {
      now, t: frozen ? 1.25 : now / 1000,
      pulse: frozen ? 0 : Math.sin(now / 280) * 2.2,
      shake, cursor: cursor.active ? cursor : null,
    });
    particles.draw(ctx);
  } else {
    ctx.clearRect(0, 0, 1280, 640);
  }
  requestAnimationFrame(frame);
}
// Boot: screenshot states jump straight into their frozen moment.
if (shot.shot === 'levels') {
  save.unlocked = 12;
  save.stars = { 0: 3, 1: 3, 2: 2, 3: 2, 4: 1 };
  showMenu();
} else if (shot.shot) {
  ui.mode = 'campaign'; ui.diffId = 'normal';
  sceneIndex = SHOT_SCENES[shot.shot] ?? 0;
  state = createHunt(SCENES[sceneIndex], 'campaign', 'normal',
    'shot-' + shot.seed);
  applyShot(state, shot.shot, performance.now());
  if (shot.shot === 'hint') {
    bannerEl.textContent = state.banner;
    bannerEl.hidden = false;
    const d = state.diffs[state.hintIdx];
    if (d) {
      particles.floater(PANEL.rightX + d.rx, PANEL.y + d.ry - 64,
        '+200', '#ffd75e');
      particles.floater(PANEL.leftX + d.lx, PANEL.y + d.ly - 64,
        'HINT', '#ffd75e');
    }
  }
  if (shot.shot === 'play') {
    const d = state.diffs[3];
    particles.floater(PANEL.rightX + d.rx, PANEL.y + d.ry - 58,
      '+175', '#2ee59d');
  }
  screenEl.hidden = true;
  refreshChrome();
  if (shot.shot === 'results') {
    renderResults(screenEl, state, save, () => {}, () => {});
    refreshChrome();
  }
} else {
  showMenu();
}
requestAnimationFrame(frame);
export { MODES, remaining };
