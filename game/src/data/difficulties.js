// Difficulty shapes the hunt: how many differences hide in a scene,
// how generous the click radius is, hints granted and miss penalties.
export const DIFFICULTIES = {
  easy:   { id:'easy',   name:'Easy',   diffs:[5,6],  radius:44, hints:5, missTime:3,  missScore:25,  label:'5-6 differences · 5 hints' },
  normal: { id:'normal', name:'Normal', diffs:[7,8],  radius:38, hints:3, missTime:5,  missScore:50,  label:'7-8 differences · 3 hints' },
  hard:   { id:'hard',   name:'Hard',   diffs:[9,10], radius:32, hints:2, missTime:8,  missScore:100, label:'9-10 differences · 2 hints' },
};
export const DIFF_ORDER = ['easy','normal','hard'];
export function difficulty(id) { return DIFFICULTIES[id] || DIFFICULTIES.normal; }
