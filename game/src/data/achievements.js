// Badges awarded on the results screen and kept in the save file.
export const ACHIEVEMENTS = [
  { id:'first-clear', name:'First Clear',      test:(s)=>s.cleared>=1 },
  { id:'eagle-eye',   name:'Eagle Eye',        test:(s)=>s.accuracy>=0.95 && s.cleared>=1 },
  { id:'speedster',   name:'Speedster',        test:(s)=>s.bestTime>0 && s.bestTime<=45 },
  { id:'combo-5',     name:'Combo x5',         test:(s)=>s.bestCombo>=5 },
  { id:'no-hints',    name:'Unaided',          test:(s)=>s.noHintClears>=1 },
  { id:'hard-clear',  name:'Hard Hunter',      test:(s)=>s.hardClears>=1 },
  { id:'marathon',    name:'Marathon',         test:(s)=>s.cleared>=12 },
  { id:'daily-3',     name:'Daily Devotee',    test:(s)=>s.dailyClears>=3 },
];
export function earnedBadges(stats) {
  return ACHIEVEMENTS.filter((a)=>{ try { return a.test(stats); } catch { return false; } });
}
