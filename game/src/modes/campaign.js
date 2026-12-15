// Campaign progression: unlock order and the next-scene hop.
import { SCENES } from '../data/scenes-index.js';
export function isUnlocked(save, index) { return index < save.unlocked; }
export function nextSceneIndex(index) {
  return index + 1 < SCENES.length ? index + 1 : 0;
}
export function campaignProgress(save) {
  const stars = Object.values(save.stars).reduce((a, b) => a + b, 0);
  return { stars, maxStars: SCENES.length * 3, unlocked: save.unlocked };
}
