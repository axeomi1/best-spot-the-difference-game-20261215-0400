// Prop painters: umbrellas, balloons, flags, crates and friends.
function flip(ctx, e, fn) {
  ctx.save(); ctx.translate(e.x, e.y);
  if (e.f) ctx.scale(-1, 1);
  ctx.scale(e.s, e.s); fn(ctx, e); ctx.restore();
}
function circle(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fillStyle = fill; c.fill();
}
function rr(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill();
}
export function drawUmbrella(ctx, e) {
  flip(ctx, e, (c) => {
    for (let i = 0; i < 4; i++) {
      c.fillStyle = i % 2 ? '#ffffff' : (e.c || '#e63946');
      c.beginPath(); c.moveTo(0, -26);
      c.arc(0, 2, 40, Math.PI + i * Math.PI / 4, Math.PI + (i + 1) * Math.PI / 4);
      c.closePath(); c.fill();
    }
    c.strokeStyle = '#6f4518'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, -28); c.lineTo(0, 34);
    c.quadraticCurveTo(0, 44, 10, 42); c.stroke();
  });
}
export function drawBalloon(ctx, e) {
  flip(ctx, e, (c) => {
    for (let i = 0; i < 5; i++) {
      c.fillStyle = i % 2 ? '#ffffff' : (e.c || '#e63946');
      c.beginPath(); c.ellipse(0, -16, 30 - Math.abs(i - 2) * 7, 34, 0,
        Math.PI * (0.5 + i * 0.2), Math.PI * (0.5 + (i + 1) * 0.2), i > 2);
      c.fill();
    }
    c.fillStyle = e.c || '#e63946';
    c.beginPath(); c.ellipse(0, -16, 30, 34, 0, 0, Math.PI * 2);
    c.globalAlpha = 0.28; c.fill(); c.globalAlpha = 1;
    c.strokeStyle = '#6f4518'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(-14, 12); c.lineTo(-9, 30); c.stroke();
    c.beginPath(); c.moveTo(14, 12); c.lineTo(9, 30); c.stroke();
    rr(c, -11, 30, 22, 16, 3, '#8c5a2b');
  });
}
export function drawFlag(ctx, e) {
  flip(ctx, e, (c) => {
    c.strokeStyle = '#6f4518'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-16, 34); c.lineTo(-16, -36); c.stroke();
    c.fillStyle = e.c || '#e63946';
    c.beginPath(); c.moveTo(-16, -36);
    c.quadraticCurveTo(6, -42, 28, -32);
    c.quadraticCurveTo(6, -24, -16, -18); c.closePath(); c.fill();
    circle(c, 2, -30, 5, '#ffffff');
  });
}
export function drawCrate(ctx, e) {
  flip(ctx, e, (c) => {
    rr(c, -22, -18, 44, 40, 3, '#b08968');
    c.strokeStyle = '#7f5539'; c.lineWidth = 4;
    c.strokeRect(-22, -18, 44, 40);
    c.beginPath(); c.moveTo(-22, -18); c.lineTo(22, 22); c.stroke();
    c.beginPath(); c.moveTo(22, -18); c.lineTo(-22, 22); c.stroke();
  });
}
export function drawBarrel(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = '#8c5a2b';
    c.beginPath(); c.ellipse(0, 0, 19, 26, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#5e3a17'; c.lineWidth = 4;
    [-15, 0, 15].forEach((y) => {
      c.beginPath(); c.ellipse(0, y, 19 - Math.abs(y) * 0.22, 6, 0, 0, Math.PI); c.stroke();
    });
    c.fillStyle = '#a9713a';
    c.beginPath(); c.ellipse(0, -24, 15, 5, 0, 0, Math.PI * 2); c.fill();
  });
}
export function drawPlanet(ctx, e) {
  flip(ctx, e, (c) => {
    circle(c, 0, 0, 26, e.c && e.c.length === 7 ? '#9b5de5' : '#9b5de5');
    circle(c, -9, -8, 7, 'rgba(255,255,255,0.35)');
    circle(c, 10, 9, 5, 'rgba(0,0,0,0.18)');
    c.strokeStyle = '#ffd60a'; c.lineWidth = 5;
    c.beginPath(); c.ellipse(0, 4, 44, 12, -0.28, 0, Math.PI * 2); c.stroke();
  });
}
export const PROPS = { umbrella:drawUmbrella, balloon:drawBalloon, flag:drawFlag,
  crate:drawCrate, barrel:drawBarrel, planet:drawPlanet };
