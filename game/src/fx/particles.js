// Celebration particles and floating score text.
export class Particles {
  constructor() { this.bits = []; this.floaters = []; }
  burst(x, y, colors) {
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 190;
      this.bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90,
        life: 0, ttl: 0.7 + Math.random() * 0.5,
        c: colors[i % colors.length], r: 3 + Math.random() * 4 });
    }
  }
  floater(x, y, text, color) {
    this.floaters.push({ x, y, text, color: color || '#ffd75e', life: 0 });
  }
  update(dt) {
    for (const b of this.bits) {
      b.life += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 420 * dt;
    }
    this.bits = this.bits.filter((b) => b.life < b.ttl);
    for (const f of this.floaters) { f.life += dt; f.y -= 44 * dt; }
    this.floaters = this.floaters.filter((f) => f.life < 1.5);
  }
  draw(ctx) {
    for (const b of this.bits) {
      ctx.globalAlpha = Math.max(0, 1 - b.life / b.ttl);
      ctx.fillStyle = b.c;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.textAlign = 'center';
    for (const f of this.floaters) {
      ctx.globalAlpha = Math.max(0, 1 - f.life / 1.5);
      ctx.font = '900 27px Trebuchet MS, sans-serif';
      ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(20,16,33,0.85)';
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color; ctx.fillText(f.text, f.x, f.y);
    }
    ctx.globalAlpha = 1;
  }
}
export const CONFETTI = ['#ffd60a', '#2ee59d', '#f15bb5', '#00bbf9', '#f4a261'];
