/**
 * ====================================================================
 * ROYAL MIDNIGHT CINEMATIC FIREWORKS & CELEBRATION ENGINE
 * ====================================================================
 * Renders continuous, elegant cinematic fireworks in the midnight sky.
 * Featuring electric violet, neon blue, champagne gold, and hot pink bursts,
 * glowing ascent trails, and responsive celebratory triggers.
 */

class FireworksEngine {
  constructor(canvasId = 'fireworks-canvas') {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.fireworks = [];
    this.particles = [];
    this.isRunning = false;
    this.lastLaunch = Date.now();
    this.launchInterval = 1800; // launches every 1.8 - 3s for a constant festive night sky

    // Royal Midnight Neon Color Palettes
    this.colorPalettes = [
      // Champagne Gold & White Willow
      ['#FFD76A', '#FFF3B0', '#F59E0B', '#FFFFFF'],
      // Electric Violet & Neon Blue
      ['#A855F7', '#C084FC', '#38BDF8', '#67E8F9'],
      // Hot Pink & Magenta
      ['#EC4899', '#F472B6', '#FB7185', '#FFF1F2'],
      // Royal Purple & Gold
      ['#8B5CF6', '#A855F7', '#FFD76A', '#FDE047'],
      // Multi-Neon Fiesta
      ['#38BDF8', '#A855F7', '#EC4899', '#FFD76A']
    ];

    this.resize();
    this.bindEvents();
    this.startLoop();
  }

  resize() {
    if (!this.canvas) return;
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());
  }

  startLoop() {
    if (this.isRunning) return;
    this.isRunning = true;

    const loop = () => {
      this.updateAndDraw();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // Launches a single rocket upward from bottom
  launchRocket(targetX, targetY, customPalette) {
    const x = typeof targetX === 'number' ? targetX : Math.random() * (this.width * 0.8) + (this.width * 0.1);
    const startY = this.height + 10;
    const destY = typeof targetY === 'number' ? targetY : Math.random() * (this.height * 0.42) + (this.height * 0.08);

    const palette = customPalette || this.colorPalettes[Math.floor(Math.random() * this.colorPalettes.length)];
    const speed = Math.random() * 3 + 12;
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.28;

    this.fireworks.push({
      x,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      targetY: destY,
      palette,
      trail: [],
      alpha: 1,
      radius: 2.2
    });
  }

  // Explodes rocket into a starburst
  explode(x, y, palette, particleCount = 75) {
    const primaryColor = palette[0];
    const count = particleCount;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 / count) * i + (Math.random() - 0.5) * 0.4;
      const speed = Math.random() * 5.5 + 1.5;
      const color = palette[Math.floor(Math.random() * palette.length)];
      const isGlitter = Math.random() > 0.45;

      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        friction: 0.945,
        gravity: 0.065,
        color,
        radius: Math.random() * 2.2 + 1.2,
        alpha: 1,
        decay: Math.random() * 0.018 + 0.012,
        glitter: isGlitter,
        shimmerPhase: Math.random() * Math.PI * 2
      });
    }

    // Flash illumination
    this.ambientFlash(primaryColor);
  }

  ambientFlash(color) {
    if (!this.ctx) return;
    this.ctx.save();
    this.ctx.fillStyle = color;
    this.ctx.globalAlpha = 0.04;
    this.ctx.fillRect(0, 0, this.width, this.height);
    this.ctx.restore();
  }

  // Burst confetti at given screen coordinates
  burstConfetti(x, y, count = 60) {
    const colors = ['#FFD76A', '#38BDF8', '#A855F7', '#EC4899', '#FFFFFF', '#F59E0B'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 3;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        friction: 0.93,
        gravity: 0.12,
        color: colors[Math.floor(Math.random() * colors.length)],
        radius: Math.random() * 3 + 2,
        alpha: 1,
        decay: Math.random() * 0.015 + 0.01,
        isConfetti: true,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.2
      });
    }
  }

  // Rain / Float hearts on love actions
  rainHearts(count = 25) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: this.height + Math.random() * 50,
        vx: (Math.random() - 0.5) * 2,
        vy: -(Math.random() * 4.5 + 2.5),
        friction: 0.985,
        gravity: -0.015,
        alpha: 1,
        decay: Math.random() * 0.012 + 0.008,
        isHeart: true,
        size: Math.random() * 12 + 18,
        color: Math.random() > 0.4 ? '#EC4899' : '#FFD76A'
      });
    }
  }

  // Grand celebration trigger (multiple rockets in sequence)
  triggerGrandCelebration(durationMs = 4000) {
    const endTime = Date.now() + durationMs;
    const interval = setInterval(() => {
      if (Date.now() > endTime) {
        clearInterval(interval);
        return;
      }
      this.launchRocket(Math.random() * this.width, Math.random() * (this.height * 0.4) + 60);
    }, 250);
  }

  updateAndDraw() {
    if (!this.ctx) return;

    // Soft clear with trailing fade effect
    this.ctx.globalCompositeOperation = 'destination-out';
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    this.ctx.fillRect(0, 0, this.width, this.height);

    this.ctx.globalCompositeOperation = 'lighter';

    const now = Date.now();
    // Ambient periodic fireworks launch in background
    if (now - this.lastLaunch > this.launchInterval) {
      this.launchRocket();
      this.lastLaunch = now;
      this.launchInterval = 1600 + Math.random() * 1800;
    }

    // 1. Update & Render Rockets
    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const fw = this.fireworks[i];
      fw.trail.push({ x: fw.x, y: fw.y, alpha: 1 });
      if (fw.trail.length > 7) fw.trail.shift();

      fw.x += fw.vx;
      fw.y += fw.vy;
      fw.vy += 0.04; // slight drag

      // Draw glowing trail
      this.ctx.beginPath();
      for (let t = 0; t < fw.trail.length; t++) {
        const pt = fw.trail[t];
        const trailAlpha = (t / fw.trail.length) * 0.7;
        this.ctx.strokeStyle = fw.palette[0];
        this.ctx.lineWidth = fw.radius * (t / fw.trail.length);
        if (t === 0) this.ctx.moveTo(pt.x, pt.y);
        else this.ctx.lineTo(pt.x, pt.y);
      }
      this.ctx.stroke();

      // Draw head
      this.ctx.beginPath();
      this.ctx.arc(fw.x, fw.y, fw.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = '#FFFFFF';
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = fw.palette[0];
      this.ctx.fill();
      this.ctx.shadowBlur = 0;

      // Explode condition
      if (fw.y <= fw.targetY || fw.vy >= -0.5) {
        this.explode(fw.x, fw.y, fw.palette);
        this.fireworks.splice(i, 1);
      }
    }

    // 2. Update & Render Spark Particles & Confetti
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= p.friction;
      p.vy *= p.friction;
      p.vy += p.gravity;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = p.alpha;

      if (p.isHeart) {
        this.ctx.font = `${p.size}px serif`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('💖', p.x, p.y);
      } else if (p.isConfetti) {
        p.rotation += p.rotSpeed;
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate(p.rotation);
        this.ctx.fillStyle = p.color;
        this.ctx.fillRect(-p.radius, -p.radius * 0.6, p.radius * 2, p.radius * 1.2);
      } else {
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = p.color;
        if (p.glitter && Math.sin(p.shimmerPhase += 0.3) > 0.5) {
          this.ctx.fillStyle = '#FFFFFF';
        }
        this.ctx.shadowBlur = 8;
        this.ctx.shadowColor = p.color;
        this.ctx.fill();
      }
      this.ctx.restore();
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.celebrationFireworks = new FireworksEngine('fireworks-canvas');
});
