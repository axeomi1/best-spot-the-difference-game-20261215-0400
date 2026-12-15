// Built-world painters: houses, towers, stalls, signs, lamps, fences.
function flip(ctx, e, fn) {
  ctx.save(); ctx.translate(e.x, e.y);
  if (e.f) ctx.scale(-1, 1);
  ctx.scale(e.s, e.s); fn(ctx, e); ctx.restore();
}
function rr(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill();
}
export function drawHouse(ctx, e) {
  flip(ctx, e, (c) => {
    rr(c, -30, -6, 60, 48, 3, e.c || '#fff1d6');
    c.fillStyle = e.c2 || '#b23a48';
    c.beginPath(); c.moveTo(-38, -6); c.lineTo(0, -40); c.lineTo(38, -6);
    c.closePath(); c.fill();
    rr(c, 16, -38, 10, 20, 2, '#8d6e63');
    rr(c, -8, 12, 16, 30, 6, '#6f4518');
    circle(c, 4, 28, 2.4, '#ffd60a');
    rr(c, -25, 6, 13, 13, 2, '#ffe66d'); rr(c, 13, 6, 13, 13, 2, '#aee3ff');
    c.strokeStyle = '#6f4518'; c.lineWidth = 2;
    c.strokeRect(-25, 6, 13, 13); c.strokeRect(13, 6, 13, 13);
  });
}
function circle(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = fill; c.fill();
}
export function drawTower(ctx, e) {
  flip(ctx, e, (c) => {
    rr(c, -17, -52, 34, 96, 4, e.c && e.c.length === 7 ? '#e8e8e4' : '#e8e8e4');
    c.fillStyle = '#e63946';
    c.beginPath(); c.moveTo(-23, -52); c.lineTo(0, -82); c.lineTo(23, -52);
    c.closePath(); c.fill();
    circle(c, 0, -34, 12, '#fff8e1');
    c.strokeStyle = '#22304a'; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(0, -34); c.lineTo(0, -43); c.stroke();
    c.beginPath(); c.moveTo(0, -34); c.lineTo(7, -30); c.stroke();
    rr(c, -8, 16, 16, 28, 7, '#6f4518');
    rr(c, -6, -12, 12, 14, 2, '#ffe66d');
    c.fillStyle = '#ffd60a';
    c.beginPath(); c.moveTo(0, -82); c.lineTo(20, -76); c.lineTo(0, -69);
    c.closePath(); c.fill();
  });
}
export function drawStall(ctx, e) {
  flip(ctx, e, (c) => {
    rr(c, -32, 6, 64, 30, 3, '#8c5a2b');
    for (let i = 0; i < 6; i++) {
      c.fillStyle = i % 2 ? '#ffffff' : (e.c2 || '#e63946');
      c.beginPath();
      c.moveTo(-38 + i * 13, -16); c.lineTo(-25 + i * 13, -16);
      c.lineTo(-28 + i * 13, 4); c.lineTo(-41 + i * 13, 4);
      c.closePath(); c.fill();
    }
    c.strokeStyle = '#6f4518'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-30, -14); c.lineTo(-30, 36); c.stroke();
    c.beginPath(); c.moveTo(30, -14); c.lineTo(30, 36); c.stroke();
    const goods = ['#e63946','#ffd60a','#2a9d8f','#f4a261','#9b5de5'];
    goods.forEach((g, i) => circle(c, -22 + i * 11, 2, 6, g));
  });
}
export function drawSign(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = '#6f4518'; c.fillRect(-3, 4, 6, 34);
    rr(c, -34, -24, 68, 30, 7, e.c || '#457b9d');
    c.strokeStyle = '#ffffff'; c.lineWidth = 2.4;
    c.beginPath(); c.roundRect(-34, -24, 68, 30, 7); c.stroke();
    if (e.f) c.scale(-1, 1);
    c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '900 ' + ((e.t || '').length > 6 ? 12 : 15) + 'px Trebuchet MS, sans-serif';
    c.fillText(e.t || 'OPEN', 0, -8);
  });
}
export function drawLamp(ctx, e) {
  flip(ctx, e, (c) => {
    c.strokeStyle = '#22304a'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 40); c.lineTo(0, -26); c.stroke();
    c.beginPath(); c.moveTo(0, -26); c.quadraticCurveTo(14, -32, 18, -22); c.stroke();
    const glow = c.createRadialGradient(18, -14, 2, 18, -14, 26);
    glow.addColorStop(0, 'rgba(255,214,10,0.85)');
    glow.addColorStop(1, 'rgba(255,214,10,0)');
    circle(c, 18, -14, 26, glow);
    circle(c, 18, -14, 8, '#ffe66d');
    rr(c, -9, 38, 18, 6, 3, '#22304a');
  });
}
export function drawLantern(ctx, e) {
  flip(ctx, e, (c) => {
    c.strokeStyle = 'rgba(20,16,33,0.6)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, -34); c.lineTo(0, -18); c.stroke();
    const glow = c.createRadialGradient(0, 0, 3, 0, 0, 34);
    glow.addColorStop(0, 'rgba(255,183,3,0.55)');
    glow.addColorStop(1, 'rgba(255,183,3,0)');
    circle(c, 0, 0, 34, glow);
    c.fillStyle = e.c || '#e63946';
    c.beginPath(); c.ellipse(0, 0, 17, 20, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 2;
    [-10, 0, 10].forEach((x) => {
      c.beginPath(); c.ellipse(x * 0.4, 0, Math.abs(17 - Math.abs(x)), 20, 0, 0, Math.PI * 2); c.stroke();
    });
    rr(c, -7, -24, 14, 6, 2, '#ffd60a'); rr(c, -7, 18, 14, 6, 2, '#ffd60a');
    c.strokeStyle = '#ffd60a'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(0, 24); c.lineTo(0, 36); c.stroke();
  });
}
export function drawFence(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = '#f4f1de';
    for (let i = 0; i < 5; i++) {
      const x = -34 + i * 16;
      c.beginPath(); c.moveTo(x, 18); c.lineTo(x, -12); c.lineTo(x + 5, -19);
      c.lineTo(x + 10, -12); c.lineTo(x + 10, 18); c.closePath(); c.fill();
    }
    c.fillRect(-36, -6, 74, 5); c.fillRect(-36, 8, 74, 5);
  });
}
export function drawBench(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = '#8c5a2b';
    rr(c, -32, -14, 64, 7, 3, '#8c5a2b'); rr(c, -32, -2, 64, 7, 3, '#a9713a');
    rr(c, -32, 10, 64, 7, 3, '#8c5a2b');
    c.fillStyle = '#22304a';
    c.fillRect(-28, 17, 6, 16); c.fillRect(22, 17, 6, 16);
  });
}
export function drawFountain(ctx, e) {
  flip(ctx, e, (c) => {
    c.strokeStyle = 'rgba(142,240,201,0.9)'; c.lineWidth = 3.4; c.lineCap = 'round';
    [-26, -13, 0, 13, 26].forEach((x) => {
      c.beginPath(); c.moveTo(0, -34);
      c.quadraticCurveTo(x * 0.6, -52, x, -8); c.stroke();
    });
    rr(c, -6, -34, 12, 34, 4, '#8d99ae');
    circle(c, 0, -40, 8, '#b8c4d4');
    c.fillStyle = '#457b9d';
    c.beginPath(); c.ellipse(0, 8, 46, 15, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#90e0ef';
    c.beginPath(); c.ellipse(0, 4, 40, 11, 0, 0, Math.PI * 2); c.fill();
    rr(c, -30, 14, 60, 16, 4, '#8d99ae');
  });
}
export function drawTent(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = e.c2 || '#e07a5f';
    c.beginPath(); c.moveTo(-40, 30); c.lineTo(0, -34); c.lineTo(40, 30);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.22)';
    c.beginPath(); c.moveTo(0, -34); c.lineTo(40, 30); c.lineTo(10, 30);
    c.closePath(); c.fill();
    c.fillStyle = '#3a2410';
    c.beginPath(); c.moveTo(-13, 30); c.lineTo(0, -6); c.lineTo(13, 30);
    c.closePath(); c.fill();
    c.strokeStyle = '#ffd60a'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(0, -34); c.lineTo(0, -48); c.stroke();
    c.fillStyle = '#e63946';
    c.beginPath(); c.moveTo(0, -48); c.lineTo(18, -43); c.lineTo(0, -38);
    c.closePath(); c.fill();
  });
}
export const BUILT = { house:drawHouse, tower:drawTower, stall:drawStall,
  sign:drawSign, lamp:drawLamp, lantern:drawLantern, fence:drawFence,
  bench:drawBench, fountain:drawFountain, tent:drawTent };
