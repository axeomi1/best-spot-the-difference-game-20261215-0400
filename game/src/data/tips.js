// Rotating coach tips shown in the dock between hunts.
export const TIPS = [
  'Tip: scan in rows — sky first, then rooftops, then the street.',
  'Tip: signs and clocks love to change their words and numbers.',
  'Tip: a missing bird is still a difference. Count the flock!',
  'Tip: click either picture — both panels accept your guess.',
  'Tip: fast finds build your combo multiplier. Hesitation resets it.',
  'Tip: hints cost score but save the clock. Spend them late.',
  'Tip: mirrored flags and flipped boats hide in plain sight.',
  'Tip: check every window row — one lit window often goes dark.',
  'Tip: colours swap in pairs. If a roof looks wrong, trust it.',
  'Tip: the daily seed is the same for everyone. Compare times!',
];
export function tipFor(n) { return TIPS[Math.abs(n) % TIPS.length]; }
