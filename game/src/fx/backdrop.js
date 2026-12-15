// Scene backdrops: sky gradient, far silhouette and ground/water band,
// keyed by the scene's backdrop type and palette.
import { PALETTES } from '../data/palettes.js';
export function drawBackdrop(ctx, scene, w, h) {
  const p = PALETTES[scene.palette] || PALETTES.noon;
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, p.sky[0]); sky.addColorStop(0.62, p.sky[1]);
  sky.addColorStop(0.63, p.ground); sky.addColorStop(1, p.ground);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = p.far; ctx.globalAlpha = 0.55;
  const t = scene.backdrop;
  if (t === 'mountains' || t === 'hills' || t === 'forest') {
    ctx.beginPath(); ctx.moveTo(0, h * 0.63);
    const peaks = t === 'mountains' ? [0.3, 0.16, 0.34, 0.2, 0.38] : [0.46, 0.38, 0.5, 0.42, 0.52];
    peaks.forEach((py, i) => ctx.lineTo(w * (i + 0.5) / peaks.length, h * py));
    ctx.lineTo(w, h * 0.63); ctx.closePath(); ctx.fill();
    if (t === 'mountains') {
      ctx.globalAlpha = 0.9; ctx.fillStyle = '#ffffff';
      peaks.forEach((py, i) => {
        const x = w * (i + 0.5) / peaks.length, y = h * py;
        ctx.beginPath(); ctx.moveTo(x - 22, y + 30); ctx.lineTo(x, y);
        ctx.lineTo(x + 22, y + 30); ctx.lineTo(x + 8, y + 20);
        ctx.lineTo(x, y + 28); ctx.lineTo(x - 9, y + 19);
        ctx.closePath(); ctx.fill();
      });
    }
  } else if (t === 'city' || t === 'alley' || t === 'station' || t === 'shelves') {
    let x = -10;
    let i = 0;
    while (x < w) {
      const bw = 52 + ((i * 37) % 44), bh = h * (0.24 + ((i * 53) % 30) / 100);
      ctx.fillRect(x, h * 0.63 - bh, bw, bh);
      ctx.globalAlpha = 0.85; ctx.fillStyle = '#ffe66d';
      for (let wy = h * 0.63 - bh + 12; wy < h * 0.6; wy += 22) {
        for (let wx = x + 8; wx < x + bw - 10; wx += 18) {
          if ((wx * 7 + wy * 13) % 3) ctx.fillRect(wx, wy, 8, 11);
        }
      }
      ctx.fillStyle = p.far; ctx.globalAlpha = 0.55;
      x += bw + 7; i++;
    }
  } else if (t === 'dunes' || t === 'fields' || t === 'garden') {
    ctx.beginPath(); ctx.moveTo(0, h * 0.63);
    ctx.quadraticCurveTo(w * 0.25, h * 0.44, w * 0.52, h * 0.58);
    ctx.quadraticCurveTo(w * 0.78, h * 0.7, w, h * 0.52);
    ctx.lineTo(w, h * 0.63); ctx.closePath(); ctx.fill();
  } else if (t === 'space') {
    ctx.globalAlpha = 0.9; ctx.fillStyle = '#3a506b';
    ctx.beginPath(); ctx.ellipse(w * 0.5, h * 1.02, w * 0.72, h * 0.42, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#5bc0be';
    ctx.beginPath(); ctx.ellipse(w * 0.38, h * 0.78, 90, 20, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(w * 0.66, h * 0.86, 70, 16, 0.15, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (t === 'harbor') {
    const water = ctx.createLinearGradient(0, h * 0.6, 0, h);
    water.addColorStop(0, '#48cae4'); water.addColorStop(1, '#0077b6');
    ctx.fillStyle = water; ctx.fillRect(0, h * 0.6, w, h * 0.4);
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2.4;
    for (let i = 0; i < 26; i++) {
      const x = (i * 83) % w, y = h * 0.64 + ((i * 47) % (h * 0.32));
      ctx.beginPath(); ctx.arc(x, y, 13, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    }
    ctx.fillStyle = '#8c5a2b'; ctx.fillRect(0, h * 0.86, w, h * 0.14);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    for (let x = 0; x < w; x += 46) ctx.fillRect(x, h * 0.86, 4, h * 0.14);
  } else {
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.fillRect(0, h * 0.63, w, 5);
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    for (let i = 0; i < 40; i++) {
      const x = (i * 97) % w, y = h * 0.68 + ((i * 61) % (h * 0.28));
      ctx.beginPath(); ctx.ellipse(x, y, 16, 4, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (scene.palette === 'rain' || t === 'alley') {
    ctx.strokeStyle = 'rgba(202,240,248,0.5)'; ctx.lineWidth = 2;
    for (let i = 0; i < 70; i++) {
      const x = (i * 67) % w, y = (i * 89) % h;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 17); ctx.stroke();
    }
  }
}
