// Nature painters: sky bodies, trees and plants. Each painter draws one
// element centred on (e.x, e.y) at scale e.s, honouring e.f (mirrored).
function flip(ctx, e, fn) {
  ctx.save(); ctx.translate(e.x, e.y);
  if (e.f) ctx.scale(-1, 1);
  ctx.scale(e.s, e.s); fn(ctx, e); ctx.restore();
}
function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
export function drawSun(ctx, e) {
  flip(ctx, e, (c) => {
    c.strokeStyle = '#ffb703'; c.lineWidth = 4; c.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      c.beginPath();
      c.moveTo(Math.cos(a) * 26, Math.sin(a) * 26);
      c.lineTo(Math.cos(a) * 38, Math.sin(a) * 38); c.stroke();
    }
    circle(c, 0, 0, 23, '#ffd60a'); circle(c, -7, -4, 3, '#7a4a00');
    circle(c, 7, -4, 3, '#7a4a00');
    c.strokeStyle = '#7a4a00'; c.lineWidth = 3;
    c.beginPath(); c.arc(0, 3, 9, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
  });
}
export function drawMoon(ctx, e) {
  flip(ctx, e, (c) => {
    circle(c, 0, 0, 22, '#f4f1de');
    circle(c, 10, -6, 18, 'rgba(11,19,43,0.92)');
    circle(c, -8, 8, 4, '#d9d4b8'); circle(c, -13, -6, 3, '#d9d4b8');
  });
}
export function drawCloud(ctx, e) {
  flip(ctx, e, (c) => {
    const col = e.c && e.c.startsWith('#') && e.c.length === 7 ? '#ffffff' : '#ffffff';
    c.globalAlpha = 0.92;
    circle(c, -20, 6, 15, col); circle(c, 0, -4, 20, col);
    circle(c, 20, 6, 15, col); circle(c, 2, 9, 16, col);
    c.globalAlpha = 1;
  });
}
export function drawStar(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = '#ffe66d'; c.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 6 : 14, a = -Math.PI / 2 + i * Math.PI / 5;
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.closePath(); c.fill();
  });
}
export function drawBird(ctx, e) {
  flip(ctx, e, (c) => {
    c.strokeStyle = '#22304a'; c.lineWidth = 3.4; c.lineCap = 'round';
    c.beginPath(); c.arc(-11, 0, 11, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    c.beginPath(); c.arc(11, 0, 11, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    circle(c, 0, 3, 3.4, '#22304a');
  });
}
export function drawTree(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = '#8c5a2b'; c.fillRect(-4, 8, 8, 30);
    circle(c, 0, -18, 27, e.c); circle(c, -20, 2, 19, e.c);
    circle(c, 20, 2, 19, e.c); circle(c, -8, -26, 6, '#ffb703');
    circle(c, 12, -8, 5, '#e63946'); circle(c, 2, 8, 5, '#e63946');
  });
}
export function drawPine(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = '#6f4518'; c.fillRect(-4, 26, 8, 16);
    c.fillStyle = e.c;
    for (let i = 0; i < 3; i++) {
      const w = 30 - i * 7, y = 30 - i * 22;
      c.beginPath(); c.moveTo(-w, y); c.lineTo(w, y); c.lineTo(0, y - 34);
      c.closePath(); c.fill();
    }
    circle(c, 0, -44, 4, '#ffd60a');
  });
}
export function drawPalm(ctx, e) {
  flip(ctx, e, (c) => {
    c.strokeStyle = '#8c5a2b'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 42); c.quadraticCurveTo(6, 0, 16, -30); c.stroke();
    c.strokeStyle = e.c; c.lineWidth = 5;
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * (0.05 + i * 0.17);
      c.beginPath(); c.moveTo(16, -30);
      c.quadraticCurveTo(16 + Math.cos(a) * 30, -30 - Math.sin(a) * 26 - 8,
        16 + Math.cos(a) * 46, -30 - Math.sin(a) * 20 + 14); c.stroke();
    }
    circle(c, 12, -26, 5, '#6f4518'); circle(c, 21, -24, 5, '#6f4518');
  });
}
export function drawCactus(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = e.c; c.strokeStyle = e.c; c.lineCap = 'round';
    c.beginPath(); c.roundRect(-8, -34, 16, 68, 8); c.fill();
    c.lineWidth = 11;
    c.beginPath(); c.moveTo(-8, -8); c.lineTo(-22, -8); c.lineTo(-22, -26); c.stroke();
    c.beginPath(); c.moveTo(8, 4); c.lineTo(22, 4); c.lineTo(22, -14); c.stroke();
    circle(c, 0, -38, 6, '#f15bb5');
  });
}
export function drawFlower(ctx, e) {
  flip(ctx, e, (c) => {
    c.strokeStyle = '#2d6a4f'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(0, 16); c.lineTo(0, -4); c.stroke();
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      circle(c, Math.cos(a) * 9, -12 + Math.sin(a) * 9, 7, e.c);
    }
    circle(c, 0, -12, 6, '#ffd60a');
  });
}
export function drawMushroom(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = '#f4f1de'; c.fillRect(-6, -2, 12, 20);
    c.fillStyle = e.c === '#ffffff' ? '#e63946' : '#e63946';
    c.beginPath(); c.arc(0, 0, 20, Math.PI, 0); c.closePath(); c.fill();
    circle(c, -9, -9, 4, '#fff'); circle(c, 6, -14, 5, '#fff');
    circle(c, 11, -4, 3, '#fff');
  });
}
export function drawRock(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = '#8d99ae';
    c.beginPath(); c.moveTo(-24, 14); c.lineTo(-14, -10); c.lineTo(4, -18);
    c.lineTo(22, -4); c.lineTo(26, 14); c.closePath(); c.fill();
    c.fillStyle = '#b8c4d4';
    c.beginPath(); c.moveTo(-14, -10); c.lineTo(4, -18); c.lineTo(8, 2);
    c.lineTo(-6, 6); c.closePath(); c.fill();
  });
}
export const NATURE = { sun:drawSun, moon:drawMoon, cloud:drawCloud, star:drawStar,
  bird:drawBird, tree:drawTree, pine:drawPine, palm:drawPalm, cactus:drawCactus,
  flower:drawFlower, mushroom:drawMushroom, rock:drawRock };
