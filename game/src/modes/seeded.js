// Seeded-random hunts: a word seed chooses scene and differences.
import { rngFrom, wordSeed, intRange } from '../sim/rng.js';
import { SCENES } from '../data/scenes-index.js';
export function freshSeed() {
  return wordSeed(rngFrom(String(Date.now()) + Math.random()));
}
export function sceneForSeed(seed) {
  const rng = rngFrom('scene|' + seed);
  return intRange(rng, 0, SCENES.length - 1);
}
