/**
 * ====================================================================
 * ROYAL MIDNIGHT CELEBRATION ENGINE
 * ====================================================================
 * Features:
 * - Continuous falling celebration confetti (ribbons, squares, stars, flakes)
 * - Twinkling diamond 4-point stars & shooting star comets
 * - Floating glowing stardust particles & embers
 * - Magical sparkling flares & interactive cursor sparkle trails
 */

class MagicalSparklesEngine {
  constructor(canvasId = 'particles-canvas') {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.stars = [];
    this.embers = [];
    this.confetti = [];
    this.sparkles = [];
    this.mouseSparkles = [];
    this.comets = [];

    // Counts for a lush, festive look
    this.starCount = 70;
    this.emberCount = 50;
    this.confettiCount = 85;

    this.mouse = { x: -1000, y: -1000, lastX: -1000, lastY: -1000 };

    this.confettiColors = [
      '#FFD76A', // Champagne Gold
      '#A855F7', // Electric Violet
      '#38BDF8', // Neon Blue
      '#EC4899', // Hot Pink
      '#FFFFFF', // Pure White
      '#F59E0B', // Amber Gold
      '#10B981', // Emerald Green
      '#C084FC'  // Lavender
    ];

    this.lastCometTime = Date.now();
    this.nextCometDelay = 4000 + Math.random() * 5000;

    this.resize();
    this.init();
    this.bindEvents();
    this.animate();
  }

  resize() {
    if (!this.canvas) return;
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  init() {
    this.stars = [];
    this.embers = [];
    this.confetti = [];

    // 1. Twinkling Stars (Diamond 4-Point & Soft Celestial Stars)
    for (let i = 0; i < this.starCount; i++) {
      this.stars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 2 + 0.8,
        alpha: Math.random() * 0.7 + 0.3,
        twinkleSpeed: Math.random() * 0.035 + 0.015,
        twinklePhase: Math.random() * Math.PI * 2,
        isDiamond: Math.random() > 0.45,
        color: Math.random() > 0.5 ? '#FFD76A' : (Math.random() > 0.5 ? '#38BDF8' : '#FFFFFF')
      });
    }

    // 2. Floating Stardust Embers (Drifting gently upward)
    for (let i = 0; i < this.emberCount; i++) {
      this.embers.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 2.4 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: -(Math.random() * 0.55 + 0.25),
        alpha: Math.random() * 0.65 + 0.3,
        phase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.5 ? '#FFD76A' : (Math.random() > 0.5 ? '#A855F7' : '#EC4899')
      });
    }

    // 3. Continuous Falling Multi-Colored Celebration Confetti
    for (let i = 0; i < this.confettiCount; i++) {
      this.confetti.push(this.createConfettiPiece(Math.random() * this.height));
    }
  }

  createConfettiPiece(yPos = -20) {
    const shapes = ['rect', 'ribbon', 'circle', 'star'];
    return {
      x: Math.random() * this.width,
      y: yPos,
      width: Math.random() * 8 + 5,
      height: Math.random() * 6 + 4,
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      speedY: Math.random() * 1.5 + 0.9,
      speedX: (Math.random() - 0.5) * 0.9,
      flutterSpeed: Math.random() * 0.045 + 0.02,
      flutterPhase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.06,
      color: this.confettiColors[Math.floor(Math.random() * this.confettiColors.length)],
      alpha: Math.random() * 0.3 + 0.7
    };
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.init();
    });

    window.addEventListener('mousemove', (e) => {
      const dist = Math.hypot(e.clientX - this.mouse.x, e.clientY - this.mouse.y);
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;

      // Spawn interactive diamond sparkles on cursor move
      if (dist > 12 && this.mouseSparkles.length < 40) {
        this.spawnCursorSparkle(e.clientX, e.clientY);
      }
    });
  }

  spawnCursorSparkle(x, y) {
    const count = Math.random() > 0.6 ? 2 : 1;
    for (let k = 0; k < count; k++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 2.5 + 0.8;
      this.mouseSparkles.push({
        x: x + (Math.random() - 0.5) * 12,
        y: y + (Math.random() - 0.5) * 12,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.5,
        radius: Math.random() * 3 + 1.5,
        alpha: 1,
        decay: Math.random() * 0.035 + 0.02,
        isDiamond: Math.random() > 0.3,
        color: Math.random() > 0.4 ? '#FFD76A' : (Math.random() > 0.5 ? '#38BDF8' : '#EC4899')
      });
    }
  }

  spawnShootingStar() {
    const startX = Math.random() * (this.width * 0.8);
    const startY = Math.random() * (this.height * 0.35);
    const speed = Math.random() * 8 + 10;
    const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.2; // approx 45 degrees downward

    this.comets.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length: Math.random() * 90 + 70,
      alpha: 1,
      decay: 0.022,
      color: Math.random() > 0.5 ? '#FFD76A' : '#38BDF8'
    });
  }

  // Periodic random sparkle flare on the page
  spawnRandomSparkle() {
    if (this.sparkles.length > 15) return;
    this.sparkles.push({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      size: 0,
      maxSize: Math.random() * 7 + 4,
      growing: true,
      alpha: 1,
      color: Math.random() > 0.5 ? '#FFD76A' : '#EC4899'
    });
  }

  animate() {
    if (!this.ctx) return;

    this.ctx.clearRect(0, 0, this.width, this.height);

    const now = Date.now();

    // 1. Shooting star comet trigger
    if (now - this.lastCometTime > this.nextCometDelay) {
      this.spawnShootingStar();
      this.lastCometTime = now;
      this.nextCometDelay = 4500 + Math.random() * 6000;
    }

    // Occasional sparkle flare
    if (Math.random() > 0.94) {
      this.spawnRandomSparkle();
    }

    // 2. Draw Twinkling Stars
    for (let star of this.stars) {
      star.twinklePhase += star.twinkleSpeed;
      const currentAlpha = star.alpha * (0.55 + 0.45 * Math.sin(star.twinklePhase));

      this.ctx.save();
      this.ctx.globalAlpha = currentAlpha;
      this.ctx.fillStyle = star.color;

      if (star.isDiamond) {
        // Draw 4-point diamond cross star
        const r = star.radius * 2.2;
        this.ctx.beginPath();
        this.ctx.moveTo(star.x, star.y - r);
        this.ctx.lineTo(star.x + r * 0.25, star.y);
        this.ctx.lineTo(star.x, star.y + r);
        this.ctx.lineTo(star.x - r * 0.25, star.y);
        this.ctx.closePath();
        this.ctx.fill();

        this.ctx.beginPath();
        this.ctx.moveTo(star.x - r, star.y);
        this.ctx.lineTo(star.x, star.y + r * 0.25);
        this.ctx.lineTo(star.x + r, star.y);
        this.ctx.lineTo(star.x, star.y - r * 0.25);
        this.ctx.closePath();
        this.ctx.fill();
      } else {
        this.ctx.beginPath();
        this.ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        this.ctx.fill();
      }
      this.ctx.restore();
    }

    // 3. Draw Shooting Stars / Comets
    for (let i = this.comets.length - 1; i >= 0; i--) {
      const comet = this.comets[i];
      comet.x += comet.vx;
      comet.y += comet.vy;
      comet.alpha -= comet.decay;

      if (comet.alpha <= 0) {
        this.comets.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = comet.alpha;
      const grad = this.ctx.createLinearGradient(
        comet.x, comet.y,
        comet.x - (comet.vx / 10) * comet.length,
        comet.y - (comet.vy / 10) * comet.length
      );
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.3, comet.color);
      grad.addColorStop(1, 'transparent');

      this.ctx.beginPath();
      this.ctx.strokeStyle = grad;
      this.ctx.lineWidth = 2.2;
      this.ctx.moveTo(comet.x, comet.y);
      this.ctx.lineTo(
        comet.x - (comet.vx / 10) * comet.length,
        comet.y - (comet.vy / 10) * comet.length
      );
      this.ctx.stroke();
      this.ctx.restore();
    }

    // 4. Draw Random Sparkle Flares
    for (let i = this.sparkles.length - 1; i >= 0; i--) {
      const sp = this.sparkles[i];
      if (sp.growing) {
        sp.size += 0.45;
        if (sp.size >= sp.maxSize) sp.growing = false;
      } else {
        sp.size -= 0.35;
        if (sp.size <= 0) {
          this.sparkles.splice(i, 1);
          continue;
        }
      }

      this.ctx.save();
      this.ctx.globalAlpha = Math.min(1, sp.size / sp.maxSize);
      this.ctx.fillStyle = sp.color;
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = sp.color;

      // 4-point sparkle cross
      const r = sp.size;
      this.ctx.beginPath();
      this.ctx.moveTo(sp.x, sp.y - r);
      this.ctx.lineTo(sp.x + r * 0.2, sp.y);
      this.ctx.lineTo(sp.x, sp.y + r);
      this.ctx.lineTo(sp.x - r * 0.2, sp.y);
      this.ctx.closePath();
      this.ctx.fill();

      this.ctx.beginPath();
      this.ctx.moveTo(sp.x - r, sp.y);
      this.ctx.lineTo(sp.x, sp.y + r * 0.2);
      this.ctx.lineTo(sp.x + r, sp.y);
      this.ctx.lineTo(sp.x, sp.y - r * 0.2);
      this.ctx.closePath();
      this.ctx.fill();
      this.ctx.restore();
    }

    // 5. Draw Floating Upward Stardust Embers
    for (let ember of this.embers) {
      ember.y += ember.speedY;
      ember.x += ember.speedX + Math.sin(ember.phase += 0.02) * 0.35;

      if (ember.y < -10) {
        ember.y = this.height + 10;
        ember.x = Math.random() * this.width;
      }

      this.ctx.save();
      this.ctx.globalAlpha = ember.alpha;
      this.ctx.fillStyle = ember.color;
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = ember.color;
      this.ctx.beginPath();
      this.ctx.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    }

    // 6. Draw Falling Multi-Colored Celebration Confetti
    for (let i = 0; i < this.confetti.length; i++) {
      const c = this.confetti[i];
      c.y += c.speedY;
      c.x += c.speedX + Math.sin(c.flutterPhase += c.flutterSpeed) * 1.2;
      c.rotation += c.rotSpeed;

      if (c.y > this.height + 25) {
        this.confetti[i] = this.createConfettiPiece(-15);
      }

      this.ctx.save();
      this.ctx.globalAlpha = c.alpha;
      this.ctx.translate(c.x, c.y);
      this.ctx.rotate(c.rotation);

      // Realistic 3D fluttering oscillation
      const scaleX = Math.cos(c.flutterPhase);
      this.ctx.scale(scaleX, 1);
      this.ctx.fillStyle = c.color;

      if (c.shape === 'circle') {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, c.width * 0.45, 0, Math.PI * 2);
        this.ctx.fill();
      } else if (c.shape === 'star') {
        this.drawStar(0, 0, 5, c.width * 0.5, c.width * 0.22);
      } else if (c.shape === 'ribbon') {
        this.ctx.fillRect(-c.width * 0.8, -c.height * 0.3, c.width * 1.6, c.height * 0.6);
      } else {
        this.ctx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height);
      }

      this.ctx.restore();
    }

    // 7. Draw Interactive Cursor Sparkles
    for (let i = this.mouseSparkles.length - 1; i >= 0; i--) {
      const s = this.mouseSparkles[i];
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        this.mouseSparkles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = s.alpha;
      this.ctx.fillStyle = s.color;
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = s.color;

      if (s.isDiamond) {
        const r = s.radius * 2;
        this.ctx.beginPath();
        this.ctx.moveTo(s.x, s.y - r);
        this.ctx.lineTo(s.x + r * 0.2, s.y);
        this.ctx.lineTo(s.x, s.y + r);
        this.ctx.lineTo(s.x - r * 0.2, s.y);
        this.ctx.closePath();
        this.ctx.fill();

        this.ctx.beginPath();
        this.ctx.moveTo(s.x - r, s.y);
        this.ctx.lineTo(s.x, s.y + r * 0.2);
        this.ctx.lineTo(s.x + r, s.y);
        this.ctx.lineTo(s.x, s.y - r * 0.2);
        this.ctx.closePath();
        this.ctx.fill();
      } else {
        this.ctx.beginPath();
        this.ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        this.ctx.fill();
      }
      this.ctx.restore();
    }

    requestAnimationFrame(() => this.animate());
  }

  drawStar(cx, cy, spikes, outerRadius, innerRadius) {
    let rot = (Math.PI / 2) * 3;
    let x = cx;
    let y = cy;
    const step = Math.PI / spikes;

    this.ctx.beginPath();
    this.ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius;
      y = cy + Math.sin(rot) * outerRadius;
      this.ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      this.ctx.lineTo(x, y);
      rot += step;
    }
    this.ctx.lineTo(cx, cy - outerRadius);
    this.ctx.closePath();
    this.ctx.fill();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.sparklesEngine = new MagicalSparklesEngine('particles-canvas');
});
