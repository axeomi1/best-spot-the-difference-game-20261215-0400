// Shared colour stories. Every scene picks one palette; painters read
// element colours first and fall back to these for roofs, foliage, cloth.
export const PALETTES = {
  dawn:   { sky:['#ffd9a0','#ff9e7d'], far:'#b56576', ground:'#7f5539', accent:'#e76f51' },
  noon:   { sky:['#aee3ff','#e8f9ff'], far:'#7fb069', ground:'#588157', accent:'#f4d35e' },
  dusk:   { sky:['#5e548e','#e0aaff'], far:'#3c2a5e', ground:'#2a1e45', accent:'#ffb703' },
  night:  { sky:['#0b132b','#1c2541'], far:'#14213d', ground:'#0d1b2a', accent:'#ffd60a' },
  snow:   { sky:['#caf0f8','#ffffff'], far:'#90e0ef', ground:'#edf6f9', accent:'#e63946' },
  desert: { sky:['#ffe5b4','#ffb703'], far:'#e07a5f', ground:'#f2cc8f', accent:'#2a9d8f' },
  rain:   { sky:['#5a6b7c','#93a5b8'], far:'#3d4a5a', ground:'#2f3e46', accent:'#ffd166' },
  forest: { sky:['#b7e4c7','#e9f5db'], far:'#2d6a4f', ground:'#1b4332', accent:'#ffb703' },
};
export const CLOTH = ['#e63946','#f4a261','#e9c46a','#2a9d8f','#457b9d','#9b5de5','#f15bb5','#00bbf9'];
export const ROOFS = ['#b23a48','#8c4a2f','#5e548e','#2a9d8f','#e07a5f','#6d6875'];
export const WALLS = ['#fff1d6','#ffe5ec','#e0fbfc','#fefae0','#faedcd','#e8e8e4'];
export const GREENS = ['#2d6a4f','#40916c','#74c69d','#1b4332','#95d5b2'];
export const RECOLOR_PAIRS = [
  ['#e63946','#457b9d'],['#ffd60a','#9b5de5'],['#2a9d8f','#f15bb5'],
  ['#f4a261','#00bbf9'],['#ffffff','#e63946'],['#40916c','#ffb703'],
  ['#5e548e','#e76f51'],['#90e0ef','#f15bb5'],
];
export function recolorFor(hex) {
  for (const [a,b] of RECOLOR_PAIRS) {
    if (hex.toLowerCase() === a) return b;
    if (hex.toLowerCase() === b) return a;
  }
  return '#f15bb5';
}
