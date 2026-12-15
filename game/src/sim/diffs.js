// Difference generation: pick well-spread elements and mutate the
// right-hand copy. Seven mutation kinds keep every hunt varied.
import { rngFrom, shuffle, intRange } from './rng.js';
import { recolorFor } from '../data/palettes.js';
import { swapLabel } from '../data/labels.js';
import { difficulty } from '../data/difficulties.js';
export const DIFF_TYPES = ['vanish', 'recolor', 'move', 'resize', 'flip', 'label', 'appear'];
const VERBS = {
  vanish: 'vanished', recolor: 'changed colour', move: 'moved house',
  resize: 'grew or shrank', flip: 'turned around', label: 'changed its words',
  appear: 'appeared from nowhere',
};
const SYMMETRIC = new Set(['sun', 'star', 'cloud', 'flower', 'fountain', 'snowman', 'planet']);
export function describeDiff(d) {
  const name = d.kind.replace(/^\w/, (ch) => ch.toUpperCase());
  return 'The ' + name.toLowerCase() + ' ' + VERBS[d.type];
}
export function buildDifferences(scene, diffId, seedText) {
  const rng = rngFrom(seedText + '|' + scene.id + '|' + diffId);
  const spec = difficulty(diffId);
  const count = intRange(rng, spec.diffs[0], spec.diffs[1]);
  const candidates = shuffle(rng, scene.elements.map((e, i) => ({ e, i }))
    .filter(({ e }) => e.s >= 0.62 && e.k !== 'star'));
  const chosen = [];
  for (const cand of candidates) {
    if (chosen.length >= count) break;
    const far = chosen.every(({ e }) =>
      Math.hypot(e.x - cand.e.x, e.y - cand.e.y) > 96);
    if (far) chosen.push(cand);
  }
  for (const cand of candidates) {
    if (chosen.length >= count) break;
    if (!chosen.includes(cand)) chosen.push(cand);
  }
  const types = shuffle(rng, DIFF_TYPES.concat(DIFF_TYPES)).slice(0, chosen.length);
  const right = scene.elements.map((e) => ({ ...e }));
  const diffs = chosen.map((cand, n) => {
    let type = types[n];
    const src = cand.e;
    if (type === 'label' && !src.t) type = 'recolor';
    if (type === 'flip' && SYMMETRIC.has(src.k)) type = 'recolor';
    const d = { n: n + 1, idx: cand.i, kind: src.k, type, found: false,
      lx: src.x, ly: src.y, rx: src.x, ry: src.y,
      r: Math.max(30, 40 * src.s) };
    const target = right[cand.i];
    if (type === 'vanish') { target.hidden = true; }
    else if (type === 'recolor') {
      target.c = recolorFor(src.c || '#e63946');
      if (src.c2) target.c2 = recolorFor(src.c2);
    } else if (type === 'move') {
      const dx = src.x > 300 ? -58 : 58, dy = src.y > 320 ? -34 : 30;
      target.x += dx; target.y += dy; d.rx = target.x; d.ry = target.y;
      d.r = Math.max(d.r, 46);
    } else if (type === 'resize') {
      target.s = src.s > 1.05 ? src.s * 0.58 : src.s * 1.55;
    } else if (type === 'flip') {
      target.f = src.f ? 0 : 1;
      if (src.k === 'sign' || src.k === 'boat') target.t = swapLabel(src.t, rng);
    } else if (type === 'label') {
      target.t = swapLabel(src.t, rng);
    } else if (type === 'appear') {
      const extra = { ...src, x: Math.min(548, src.x + 74),
        y: Math.max(44, src.y - 52), extra: true };
      right.push(extra);
      d.rx = extra.x; d.ry = extra.y; d.lx = extra.x; d.ly = extra.y;
    }
    d.label = describeDiff(d);
    return d;
  });
  return { diffs, right };
}
