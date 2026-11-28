/**
 * ====================================================================
 * CONTINUOUS FLOATING BALLOONS & CELEBRATION DECORATIONS CONTROLLER
 * ====================================================================
 * Automatically spawns realistic floating balloons that rise smoothly,
 * sways with natural air currents, and can be popped interactively!
 */

class FloatingBalloonsManager {
  constructor() {
    this.container = document.createElement('div');
    this.container.id = 'continuous-balloons-container';
    this.container.className = 'continuous-balloons-layer';
    document.body.appendChild(this.container);

    this.colors = ['gold', 'purple', 'violet', 'blue', 'pink'];
    this.maxActiveBalloons = 12;
    this.activeBalloons = 0;

    this.popMessages = [
      '✨ +1 Wish for Naveen!',
      '🎉 Happy Birthday Naveen!',
      '👑 Best Brother Ever!',
      '💖 Sibling Love!',
      '🌟 Dreams Come True!',
      '🥂 Cheers to Naveen!',
      '🎂 Make a Wish!',
      '🚀 Sky is the Limit!'
    ];

    this.init();
  }

  init() {
    // Initial batch of balloons at staggered heights
    for (let i = 0; i < 6; i++) {
      this.spawnBalloon(Math.random() * window.innerHeight * 0.7);
    }

    // Continuous spawn interval
    setInterval(() => {
      if (this.activeBalloons < this.maxActiveBalloons) {
        this.spawnBalloon();
      }
    }, 2800);
  }

  spawnBalloon(startY = null) {
    const balloon = document.createElement('div');
    const color = this.colors[Math.floor(Math.random() * this.colors.length)];
    const sizeScale = (Math.random() * 0.45 + 0.8).toFixed(2); // 0.8 to 1.25
    const leftPercent = Math.random() * 88 + 6; // 6% to 94% width
    const duration = Math.random() * 6 + 14; // 14s to 20s to rise

    balloon.className = `floating-balloon balloon-${color} auto-balloon`;
    balloon.style.left = `${leftPercent}%`;
    balloon.style.transform = `scale(${sizeScale})`;
    balloon.style.animationDuration = `${duration}s`;

    if (startY !== null) {
      balloon.style.bottom = `${startY}px`;
    } else {
      balloon.style.bottom = '-120px';
    }

    const string = document.createElement('span');
    string.className = 'balloon-string';
    balloon.appendChild(string);

    // Click to pop interaction
    balloon.addEventListener('click', (e) => {
      e.stopPropagation();
      this.popBalloon(balloon);
    });

    this.container.appendChild(balloon);
    this.activeBalloons++;

    // Remove balloon when it floats past top
    balloon.addEventListener('animationend', () => {
      if (balloon.parentNode) {
        balloon.parentNode.removeChild(balloon);
        this.activeBalloons--;
      }
    });
  }

  popBalloon(balloon) {
    if (balloon.classList.contains('popping')) return;
    balloon.classList.add('popping');

    // Pop sound
    if (window.birthdayAudio) {
      window.birthdayAudio.playPopSound();
    }

    // Coordinates for confetti burst
    const rect = balloon.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    if (window.celebrationFireworks) {
      window.celebrationFireworks.burstConfetti(x, y, 40);
    }

    // Floating celebratory text
    const popText = document.createElement('div');
    popText.className = 'balloon-pop-text';
    popText.textContent = this.popMessages[Math.floor(Math.random() * this.popMessages.length)];
    popText.style.left = `${x}px`;
    popText.style.top = `${y}px`;
    document.body.appendChild(popText);

    setTimeout(() => {
      if (popText.parentNode) popText.parentNode.removeChild(popText);
    }, 1200);

    setTimeout(() => {
      if (balloon.parentNode) {
        balloon.parentNode.removeChild(balloon);
        this.activeBalloons--;
      }
    }, 220);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.floatingBalloonsManager = new FloatingBalloonsManager();
});
