// Field notes shown after a clear: one line of local colour per scene.
export const SCENE_NOTES = [
  'Lantern Town swears the cat has never moved. The cat disagrees.',
  'Harbor Morning gulls keep count of every boat name.',
  'Pinewood Hollow mushrooms mark the oldest paths.',
  'Night Market lanterns are lit in a strict, secret order.',
  'Snowpeak snowmen are judged by the village every Sunday.',
  'Oasis palms lean toward whoever carries water.',
  'The Grand Library cats hold honorary memberships.',
  'Central Station clocks argue about the time, politely.',
  'Sunflower Farm rooster inspects the fences at dawn.',
  'Botanical Garden fountain grants wishes, small ones only.',
  'Orbital Station K-9 tea floats, but never spills.',
  'Rainy Lantern Alley puddles reflect a second, wetter town.',
];
export function noteFor(sceneId) { return SCENE_NOTES[sceneId % SCENE_NOTES.length]; }
