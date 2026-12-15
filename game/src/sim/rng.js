// Deterministic seeded RNG (mulberry32) so a seed always rebuilds the
// same scene dressing and the same difference set. Daily mode feeds it
// the calendar date; random mode feeds it a fresh word-seed.
export function hashSeed(text) {
  let h = 2166136261 >>> 0;
  const s = String(text);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function rngFrom(text) { return mulberry32(hashSeed(text)); }
export function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }
export function range(rng, lo, hi) { return lo + rng() * (hi - lo); }
export function intRange(rng, lo, hi) { return lo + Math.floor(rng() * (hi - lo + 1)); }
export function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const WORDS = ['amber','birch','cinder','dune','ember','fern','garnet','harbor',
  'indigo','juniper','kestrel','lantern','marble','nettle','onyx','pepper',
  'quartz','rowan','saffron','tundra','umber','velvet','willow','zephyr'];
export function wordSeed(rng) {
  return pick(rng, WORDS) + '-' + pick(rng, WORDS) + '-' + intRange(rng, 10, 99);
}
