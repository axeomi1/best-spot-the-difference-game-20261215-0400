// Blitz rules: shared clock, clear bonus, scene rotation.
export const BLITZ_START = 180;
export const BLITZ_CLEAR_BONUS = 25;
export function blitzNext(current, cleared) {
  return (current + 1 + (cleared % 3)) % 12;
}
export function blitzClockLabel(timeLeft) {
  if (timeLeft > 60) return 'comfortable';
  if (timeLeft > 25) return 'hurry';
  return 'critical';
}
