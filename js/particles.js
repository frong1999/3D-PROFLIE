/* ==========================================
   js/particles.js — Particle Network Effect
   ========================================== */

const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');

let W, H, particles = [];
const mouse = { x: -1000, y: -1000 };

/* ---- Resize ---- */
function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });
document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

/* ---- Particle class ---- */
class Particle {
  constructor() { this.reset(); }

  reset() {
    this.x     = Math.random() * W;
    this.y     = Math.random() * H;
    this.vx    = (Math.random() - 0.5) * 0.5;
    this.vy    = (Math.random() - 0.5) * 0.5;
    this.r     = Math.random() * 2 + 1;
    this.alpha = Math.random() * 0.6 + 0.2;
    const palette = ['#00ff88', '#00d4ff', '#7c3aed'];
    this.color = palette[Math.floor(Math.random() * palette.length)];
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    // Bounce walls
    if (this.x < 0 || this.x > W) this.vx *= -1;
    if (this.y < 0 || this.y > H) this.vy *= -1;

    // Mouse repel
    const dx   = this.x - mouse.x;
    const dy   = this.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 100) {
      const force = (100 - dist) / 100;
      this.x += dx * force * 0.04;
      this.y += dy * force * 0.04;
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle      = this.color;
    ctx.globalAlpha    = this.alpha;
    ctx.shadowBlur     = 8;
    ctx.shadowColor    = this.color;
    ctx.fill();
    ctx.shadowBlur  = 0;
  }
}

/* ---- Init ---- */
function initParticles() {
  const count = Math.floor(W * H / 14000);
  particles   = Array.from({ length: count }, () => new Particle());
}
initParticles();

/* ---- Draw connecting lines ---- */
function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a    = particles[i], b = particles[j];
      const dx   = a.x - b.x, dy = a.y - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 130) {
        const alpha = (1 - dist / 130) * 0.2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle  = `rgba(0,212,255,${alpha})`;
        ctx.globalAlpha  = alpha;
        ctx.lineWidth    = 0.5;
        ctx.stroke();
      }
    }
  }
}

/* ---- Animation loop ---- */
function animParticles() {
  ctx.clearRect(0, 0, W, H);
  ctx.globalAlpha = 1;
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animParticles);
}
animParticles();
