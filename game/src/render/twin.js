// Twin-panel renderer: same scene twice, right side mutated, with
// numbered found-rings mirrored on both panels.
import { drawBackdrop } from '../fx/backdrop.js';
import { NATURE } from '../fx/painters-nature.js';
import { BUILT } from '../fx/painters-built.js';
import { LIFE } from '../fx/painters-life.js';
import { PROPS } from '../fx/painters-props.js';
import { drawFoundRing, drawHintRing, drawMissX, drawCursorRing } from '../fx/markers.js';
export const PANEL = { w: 596, h: 600, leftX: 24, rightX: 660, y: 20 };
const PAINTERS = { ...NATURE, ...BUILT, ...LIFE, ...PROPS };
export function paintElement(ctx, e) {
  const fn = PAINTERS[e.k];
  if (fn && !e.hidden) fn(ctx, e);
}
export function paintScene(ctx, scene, elements, w, h) {
  drawBackdrop(ctx, scene, w, h);
  const sorted = elements.slice().sort((a, b) => a.y - b.y);
  for (const e of sorted) paintElement(ctx, e);
}
function panelFrame(ctx, x, label, color) {
  ctx.save();
  ctx.strokeStyle = color; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(x, PANEL.y, PANEL.w, PANEL.h, 18); ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.roundRect(x + 14, PANEL.y + 12, 132, 30, 15); ctx.fill();
  ctx.fillStyle = '#141021'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '900 15px Trebuchet MS, sans-serif';
  ctx.fillText(label, x + 80, PANEL.y + 28);
  ctx.restore();
}
export function drawTwin(ctx, state, view) {
  ctx.clearRect(0, 0, 1280, 640);
  const shakeX = view.shake ? (Math.random() - 0.5) * view.shake : 0;
  ctx.save(); ctx.translate(shakeX, 0);
  for (const side of ['left', 'right']) {
    const x = side === 'left' ? PANEL.leftX : PANEL.rightX;
    ctx.save();
    ctx.beginPath(); ctx.roundRect(x, PANEL.y, PANEL.w, PANEL.h, 18); ctx.clip();
    ctx.translate(x, PANEL.y);
    paintScene(ctx, state.scene,
      side === 'left' ? state.scene.elements : state.right, PANEL.w, PANEL.h);
    for (const d of state.diffs) {
      if (!d.found) continue;
      drawFoundRing(ctx, side === 'left' ? d.lx : d.rx,
        side === 'left' ? d.ly : d.ry, d.r, d.n, view.pulse);
    }
    if (state.hintIdx >= 0 && view.now < state.hintUntil) {
      const d = state.diffs[state.hintIdx];
      if (d && !d.found) {
        drawHintRing(ctx, side === 'left' ? d.lx : d.rx,
          side === 'left' ? d.ly : d.ry, d.r, view.t);
      }
    }
    for (const m of state.missMarks) {
      if (m.side === side) drawMissX(ctx, m.x, m.y, (view.now - m.at) / 1000);
    }
    if (view.cursor && view.cursor.side === side) {
      drawCursorRing(ctx, view.cursor.x, view.cursor.y);
    }
    ctx.restore();
    panelFrame(ctx, x, side === 'left' ? 'ORIGINAL' : 'CHANGED?',
      side === 'left' ? '#8ef0c9' : '#ffd75e');
  }
  ctx.save();
  ctx.fillStyle = '#ffd75e'; ctx.textAlign = 'center';
  ctx.font = '900 30px Trebuchet MS, sans-serif';
  ctx.fillText('VS', 640, 330);
  ctx.font = '900 13px Trebuchet MS, sans-serif'; ctx.fillStyle = '#cbb8ff';
  ctx.fillText('SPOT', 640, 300); ctx.fillText('IT!', 640, 356);
  ctx.restore();
  ctx.restore();
}
export function panelAt(px, py) {
  if (py < PANEL.y || py > PANEL.y + PANEL.h) return null;
  if (px >= PANEL.leftX && px <= PANEL.leftX + PANEL.w) {
    return { side: 'left', x: px - PANEL.leftX, y: py - PANEL.y };
  }
  if (px >= PANEL.rightX && px <= PANEL.rightX + PANEL.w) {
    return { side: 'right', x: px - PANEL.rightX, y: py - PANEL.y };
  }
  return null;
}
