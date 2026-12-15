// Difference markers: numbered rings on both panels, hint pulse and
// the red X flash for a wrong click.
export function drawFoundRing(ctx, x, y, r, num, pulse) {
  ctx.save();
  ctx.strokeStyle = '#2ee59d'; ctx.lineWidth = 5;
  ctx.shadowColor = 'rgba(46,229,157,0.9)'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.arc(x, y, r + (pulse || 0), 0, Math.PI * 2); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y, r + 5 + (pulse || 0), 0, Math.PI * 2); ctx.stroke();
  const bx = x + r * 0.72, by = y - r * 0.72;
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.fillStyle = '#0d4d33'; ctx.fill();
  ctx.strokeStyle = '#2ee59d'; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '900 15px Trebuchet MS, sans-serif';
  ctx.fillText(String(num), bx, by + 1);
  ctx.restore();
}
export function drawHintRing(ctx, x, y, r, t) {
  ctx.save();
  const pulse = Math.sin(t * 5) * 6;
  ctx.strokeStyle = '#ffd60a'; ctx.lineWidth = 5;
  ctx.setLineDash([12, 8]); ctx.lineDashOffset = -t * 40;
  ctx.shadowColor = 'rgba(255,214,10,0.95)'; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.arc(x, y, r + 14 + pulse, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]); ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffd60a';
  ctx.beginPath();
  ctx.moveTo(x, y - r - 34 + pulse); ctx.lineTo(x - 11, y - r - 52 + pulse);
  ctx.lineTo(x + 11, y - r - 52 + pulse); ctx.closePath(); ctx.fill();
  ctx.restore();
}
export function drawMissX(ctx, x, y, age) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, 1 - age * 1.6);
  ctx.strokeStyle = '#ff3355'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  const r = 17;
  ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r); ctx.stroke();
  ctx.restore();
}
export function drawCursorRing(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,215,94,0.95)'; ctx.lineWidth = 3;
  ctx.setLineDash([7, 6]);
  ctx.beginPath(); ctx.arc(x, y, 30, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ffd75e';
  ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
