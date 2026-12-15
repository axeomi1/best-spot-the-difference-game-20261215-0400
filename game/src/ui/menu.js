// Mode + difficulty + level-select screen with live scene thumbnails.
import { MODES } from '../modes/modes.js';
import { DIFFICULTIES, DIFF_ORDER } from '../data/difficulties.js';
import { SCENES } from '../data/scenes-index.js';
import { paintScene } from '../render/twin.js';
export function renderMenu(el, ui, save, onPick) {
  el.hidden = false;
  const modes = MODES.map((m) =>
    '<div class="mode-card' + (ui.mode === m.id ? ' sel' : '') +
    '" data-mode="' + m.id + '"><h3>' + m.name + '</h3><p>' + m.blurb + '</p></div>').join('');
  const diffs = DIFF_ORDER.map((id) =>
    '<button data-diff="' + id + '"' + (ui.diffId === id ? ' class="sel"' : '') +
    '>' + DIFFICULTIES[id].name + ' · ' + DIFFICULTIES[id].label + '</button>').join('');
  const cards = SCENES.map((s, i) => {
    const locked = ui.mode === 'campaign' && i >= save.unlocked;
    const stars = save.stars[i] || 0;
    return '<div class="level-card' + (locked ? ' locked' : '') + '" data-scene="' + i + '">' +
      '<canvas width="298" height="150" data-thumb="' + i + '"></canvas>' +
      '<h4>' + (i + 1) + '. ' + s.name + '</h4>' +
      '<p>' + s.elements.length + ' details' + (locked ? ' · locked' : '') + '</p>' +
      '<div class="stars">' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</div></div>';
  }).join('');
  el.innerHTML = '<h1>12 scenes · 651 details · 7 kinds of change</h1>' +
    '<div class="sub">Two pictures, almost twins. Find every difference hiding between them.</div>' +
    '<div class="mode-row">' + modes + '</div>' +
    '<div class="diff-row">' + diffs + '</div>' +
    '<div class="level-grid">' + cards + '</div>';
  el.querySelectorAll('[data-thumb]').forEach((cv) => {
    const scene = SCENES[Number(cv.dataset.thumb)];
    const ctx = cv.getContext('2d');
    ctx.save(); ctx.scale(0.5, 0.5); ctx.translate(0, -150);
    paintScene(ctx, scene, scene.elements, 596, 600);
    ctx.restore();
  });
  el.querySelectorAll('[data-mode]').forEach((n) =>
    n.addEventListener('click', () => onPick({ mode: n.dataset.mode })));
  el.querySelectorAll('[data-diff]').forEach((n) =>
    n.addEventListener('click', () => onPick({ diffId: n.dataset.diff })));
  el.querySelectorAll('[data-scene]').forEach((n) =>
    n.addEventListener('click', () => onPick({ scene: Number(n.dataset.scene) })));
}
