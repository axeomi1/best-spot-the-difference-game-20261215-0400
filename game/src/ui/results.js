// Results screen: stars, stats, badges and the difference recap.
import { starsFor, gradeWord, accuracy, fmtTime } from '../sim/scoring.js';
import { earnedBadges } from '../data/achievements.js';
export function renderResults(el, state, save, onNext, onMenu) {
  el.hidden = false;
  const stars = state.won ? starsFor(state) : 0;
  const badges = earnedBadges(save.stats).map((b) => b.name).join(' · ');
  const list = state.diffs.map((d) =>
    '<div><b>' + (d.found ? '✓ ' + d.n : '✗ ' + d.n) + '</b> ' + d.label + '</div>').join('');
  el.innerHTML = '<div class="results">' +
    '<h1>' + (state.won ? gradeWord(stars) + '!' : 'Time up!') + '</h1>' +
    '<div class="sub">' + state.scene.name + ' · ' + state.mode + ' · ' + state.diffId + '</div>' +
    '<div class="big-stars">' + '★'.repeat(stars) + '☆'.repeat(3 - stars) + '</div>' +
    '<div class="stat-row">' +
    '<div class="stat"><b>' + state.score + '</b><span>SCORE</span></div>' +
    '<div class="stat"><b>' + fmtTime(state.elapsed) + '</b><span>TIME</span></div>' +
    '<div class="stat"><b>' + Math.round(accuracy(state) * 100) + '%</b><span>ACCURACY</span></div>' +
    '<div class="stat"><b>x' + Math.max(1, state.bestCombo) + '</b><span>BEST COMBO</span></div>' +
    '<div class="stat"><b>' + state.foundCount + '/' + state.diffs.length + '</b><span>FOUND</span></div>' +
    '</div>' +
    '<div class="diff-list">' + list + '</div>' +
    (badges ? '<div class="sub">Badges: ' + badges + '</div>' : '') +
    '<button id="btn-next" class="gold">Next scene</button> ' +
    '<button id="btn-again">Menu</button></div>';
  el.querySelector('#btn-next').addEventListener('click', onNext);
  el.querySelector('#btn-again').addEventListener('click', onMenu);
  return stars;
}
