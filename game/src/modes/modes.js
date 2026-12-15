// Four ways to hunt: campaign, blitz, daily seed and seeded random.
export const MODES = [
  { id:'campaign', name:'Campaign', blurb:'12 scenes in order. Clear one to unlock the next; earn up to 3 stars each.' },
  { id:'blitz', name:'Blitz Challenge', blurb:'180 seconds on the clock, scene after scene. Clears add 25s; misses burn time.' },
  { id:'daily', name:'Daily Seed', blurb:'One scene, one difference set, same for everyone today. Beat your best time.' },
  { id:'seeded', name:'Seeded Random', blurb:'A fresh word-seed shuffles scene and differences. Share the seed, share the hunt.' },
];
export function modeById(id) { return MODES.find((m) => m.id === id) || MODES[0]; }
export function dailySeed(date) {
  const d = date || new Date();
  return 'daily-' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}
export function dailySceneIndex(date, count) {
  const d = date || new Date();
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  return ((day % count) + count) % count;
}
