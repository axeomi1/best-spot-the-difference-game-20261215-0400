// Living painters: people, animals, vehicles and vessels.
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
const SKIN = ['#f2c29b', '#c68642', '#8d5524', '#ffdbac'];
export function drawPerson(ctx, e) {
  flip(ctx, e, (c) => {
    const skin = SKIN[Math.abs(Math.round(e.x + e.y)) % SKIN.length];
    c.strokeStyle = '#22304a'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-3, 14); c.lineTo(-8, 36); c.stroke();
    c.beginPath(); c.moveTo(3, 14); c.lineTo(9, 36); c.stroke();
    rr(c, -11, -16, 22, 32, 9, e.c || '#457b9d');
    c.strokeStyle = e.c || '#457b9d'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(-10, -8); c.lineTo(-20, 8); c.stroke();
    c.beginPath(); c.moveTo(10, -8); c.lineTo(19, -18); c.stroke();
    circle(c, 0, -27, 11, skin);
    c.fillStyle = e.c2 || '#e63946';
    c.beginPath(); c.arc(0, -30, 12, Math.PI, 0); c.closePath(); c.fill();
    c.fillRect(-14, -31, 28, 4);
    circle(c, -4, -26, 1.8, '#22304a'); circle(c, 4, -26, 1.8, '#22304a');
  });
}
export function drawCat(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = e.c && e.c.length === 7 ? '#f4a261' : '#f4a261';
    c.beginPath(); c.ellipse(0, 8, 20, 12, 0, 0, Math.PI * 2); c.fill();
    circle(c, 17, -4, 11, '#f4a261');
    c.beginPath(); c.moveTo(9, -12); c.lineTo(11, -24); c.lineTo(18, -14);
    c.closePath(); c.fill();
    c.beginPath(); c.moveTo(19, -14); c.lineTo(26, -24); c.lineTo(27, -11);
    c.closePath(); c.fill();
    c.strokeStyle = '#f4a261'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-19, 6); c.quadraticCurveTo(-32, -6, -26, -20); c.stroke();
    circle(c, 14, -5, 2, '#22304a'); circle(c, 22, -5, 2, '#22304a');
    c.strokeStyle = '#b5651d'; c.lineWidth = 3;
    [-8, 0, 8].forEach((x) => {
      c.beginPath(); c.moveTo(x, -2); c.lineTo(x, 8); c.stroke();
    });
  });
}
export function drawDog(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = '#b08968';
    c.beginPath(); c.ellipse(0, 4, 24, 13, 0, 0, Math.PI * 2); c.fill();
    circle(c, 24, -8, 12, '#b08968');
    c.beginPath(); c.ellipse(18, -16, 6, 11, 0.4, 0, Math.PI * 2); c.fillStyle = '#7f5539'; c.fill();
    circle(c, 27, -10, 2.2, '#22304a'); circle(c, 35, -4, 3.4, '#22304a');
    c.strokeStyle = '#b08968'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-23, 0); c.quadraticCurveTo(-36, -12, -32, -22); c.stroke();
    c.lineWidth = 7;
    [[-15, 22], [13, 22]].forEach(([x, y]) => {
      c.beginPath(); c.moveTo(x, 12); c.lineTo(x, y); c.stroke();
    });
    rr(c, 14, -2, 16, 6, 3, '#e63946');
  });
}
export function drawBoat(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = e.c || '#457b9d';
    c.beginPath(); c.moveTo(-44, 8); c.lineTo(44, 8); c.lineTo(32, 30);
    c.lineTo(-30, 30); c.closePath(); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.moveTo(2, -46); c.lineTo(2, 4); c.lineTo(34, 4);
    c.closePath(); c.fill();
    c.fillStyle = e.c2 || '#ffd60a';
    c.beginPath(); c.moveTo(-4, -38); c.lineTo(-4, 4); c.lineTo(-30, 4);
    c.closePath(); c.fill();
    c.strokeStyle = '#6f4518'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(0, -50); c.lineTo(0, 10); c.stroke();
    c.fillStyle = '#e63946';
    c.beginPath(); c.moveTo(0, -50); c.lineTo(18, -45); c.lineTo(0, -40);
    c.closePath(); c.fill();
    if (e.f) c.scale(-1, 1);
    c.fillStyle = '#ffffff'; c.textAlign = 'center';
    c.font = '900 11px Trebuchet MS, sans-serif';
    c.fillText(e.t || 'SS WREN', 0, 22);
  });
}
export function drawCar(ctx, e) {
  flip(ctx, e, (c) => {
    rr(c, -42, -4, 84, 24, 10, e.c || '#e63946');
    rr(c, -26, -24, 50, 24, 9, e.c || '#e63946');
    rr(c, -21, -20, 19, 15, 4, '#caf0f8'); rr(c, 3, -20, 17, 15, 4, '#caf0f8');
    circle(c, -26, 20, 11, '#22304a'); circle(c, 26, 20, 11, '#22304a');
    circle(c, -26, 20, 5, '#ced4da'); circle(c, 26, 20, 5, '#ced4da');
    circle(c, 39, 6, 4, '#ffe66d');
  });
}
export function drawBike(ctx, e) {
  flip(ctx, e, (c) => {
    c.strokeStyle = '#22304a'; c.lineWidth = 4;
    circle(c, -24, 16, 14, 'rgba(0,0,0,0)');
    c.beginPath(); c.arc(-24, 16, 14, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(26, 16, 14, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = e.c && e.c.length === 7 ? e.c : '#e63946'; c.lineWidth = 4.4;
    c.beginPath(); c.moveTo(-24, 16); c.lineTo(-4, -10); c.lineTo(18, -8);
    c.lineTo(26, 16); c.lineTo(-2, 16); c.lineTo(-4, -10); c.stroke();
    c.strokeStyle = '#22304a';
    c.beginPath(); c.moveTo(-12, -14); c.lineTo(2, -14); c.stroke();
    c.beginPath(); c.moveTo(18, -8); c.lineTo(24, -18); c.stroke();
  });
}
export function drawTrain(ctx, e) {
  flip(ctx, e, (c) => {
    rr(c, -86, -26, 120, 48, 10, e.c || '#2a9d8f');
    rr(c, 34, -38, 52, 60, 10, e.c2 || '#e76f51');
    for (let i = 0; i < 4; i++) rr(c, -76 + i * 28, -16, 20, 18, 4, '#caf0f8');
    rr(c, 44, -28, 32, 20, 4, '#caf0f8');
    c.fillStyle = '#ffd60a'; c.fillRect(-86, 10, 172, 7);
    [-64, -30, 6, 52].forEach((x) => {
      circle(c, x, 28, 11, '#22304a'); circle(c, x, 28, 4.6, '#ced4da');
    });
    circle(c, 80, 2, 6, '#ffe66d');
    c.fillStyle = 'rgba(255,255,255,0.75)';
    circle(c, 58, -52, 9, 'rgba(255,255,255,0.8)');
    circle(c, 72, -64, 12, 'rgba(255,255,255,0.65)');
  });
}
export function drawRocket(ctx, e) {
  flip(ctx, e, (c) => {
    c.fillStyle = '#e8e8e4';
    c.beginPath(); c.moveTo(0, -52);
    c.quadraticCurveTo(20, -24, 18, 22); c.lineTo(-18, 22);
    c.quadraticCurveTo(-20, -24, 0, -52); c.fill();
    c.fillStyle = e.c || '#e63946';
    c.beginPath(); c.moveTo(-18, 8); c.lineTo(-36, 38); c.lineTo(-14, 34);
    c.closePath(); c.fill();
    c.beginPath(); c.moveTo(18, 8); c.lineTo(36, 38); c.lineTo(14, 34);
    c.closePath(); c.fill();
    circle(c, 0, -16, 10, '#90e0ef');
    c.strokeStyle = '#457b9d'; c.lineWidth = 3;
    c.beginPath(); c.arc(0, -16, 10, 0, Math.PI * 2); c.stroke();
    c.fillStyle = '#ffb703';
    c.beginPath(); c.moveTo(-9, 24); c.lineTo(0, 52); c.lineTo(9, 24);
    c.closePath(); c.fill();
  });
}
export function drawSnowman(ctx, e) {
  flip(ctx, e, (c) => {
    circle(c, 0, 24, 24, '#ffffff'); circle(c, 0, -8, 17, '#ffffff');
    circle(c, 0, -34, 12, '#ffffff');
    c.fillStyle = '#22304a'; c.fillRect(-13, -58, 26, 5);
    c.fillRect(-9, -76, 18, 19);
    c.fillStyle = '#f4841e';
    c.beginPath(); c.moveTo(2, -33); c.lineTo(22, -30); c.lineTo(2, -28);
    c.closePath(); c.fill();
    circle(c, -4, -38, 2, '#22304a'); circle(c, 5, -38, 2, '#22304a');
    rr(c, -14, -24, 28, 8, 4, '#e63946');
    circle(c, 0, -8, 3, '#22304a'); circle(c, 0, 4, 3, '#22304a');
    c.strokeStyle = '#8c5a2b'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-14, -12); c.lineTo(-34, -26); c.stroke();
    c.beginPath(); c.moveTo(14, -12); c.lineTo(32, -30); c.stroke();
  });
}
export const LIFE = { person:drawPerson, cat:drawCat, dog:drawDog, boat:drawBoat,
  car:drawCar, bike:drawBike, train:drawTrain, rocket:drawRocket, snowman:drawSnowman };
