/**
 * ====================================================================
 * INTERACTIVE 3D BIRTHDAY CAKE CONTROLLER
 * ====================================================================
 * Controls candle flames, blowing interaction, smoke puff animation,
 * wish reveal banner, sound synchronization, and relighting.
 */

class InteractiveBirthdayCake {
  constructor() {
    this.cakeContainer = document.getElementById('cake-stage');
    this.flames = document.querySelectorAll('.candle-flame');
    this.blowBtn = document.getElementById('cake-blow-btn');
    this.relightBtn = document.getElementById('cake-relight-btn');
    this.wishBanner = document.getElementById('cake-wish-banner');
    this.cakeWrapper = document.getElementById('interactive-cake');

    this.isBlownOut = false;
    this.bindEvents();
  }

  bindEvents() {
    if (this.blowBtn) {
      this.blowBtn.addEventListener('click', () => this.blowCandles());
    }

    if (this.relightBtn) {
      this.relightBtn.addEventListener('click', () => this.relightCandles());
    }

    // Direct click on the cake or candles also blows them out
    if (this.cakeWrapper) {
      this.cakeWrapper.addEventListener('click', () => {
        if (!this.isBlownOut) {
          this.blowCandles();
        }
      });
    }

    // Interactive 3D mouse parallax tilt
    if (this.cakeContainer && this.cakeWrapper) {
      this.cakeContainer.addEventListener('mousemove', (e) => {
        const rect = this.cakeContainer.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) / (rect.width / 2);
        const deltaY = (e.clientY - centerY) / (rect.height / 2);

        // Natural smooth tilt angles
        const rotY = Math.max(-16, Math.min(16, deltaX * 14));
        const rotX = Math.max(8, Math.min(22, 15 - deltaY * 8));

        this.cakeWrapper.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
      });

      this.cakeContainer.addEventListener('mouseleave', () => {
        this.cakeWrapper.style.transform = 'rotateX(15deg) rotateY(0deg) scale(1)';
      });
    }
  }

  blowCandles() {
    if (this.isBlownOut) return;
    this.isBlownOut = true;

    // 1. Play candle blowing sound
    if (window.birthdayAudio) {
      window.birthdayAudio.playCandleBlowSound();
    }

    // 2. Extinguish flames & spawn smoke puffs
    const candles = document.querySelectorAll('.cake-candle');
    candles.forEach((candle, idx) => {
      setTimeout(() => {
        const flame = candle.querySelector('.candle-flame');
        if (flame) {
          flame.classList.add('extinguished');
        }
        this.spawnSmokePuff(candle);
      }, idx * 120);
    });

    // 3. Trigger celebration explosion after short suspense
    setTimeout(() => {
      // Confetti & fireworks burst
      if (window.celebrationFireworks) {
        const rect = this.cakeContainer ? this.cakeContainer.getBoundingClientRect() : null;
        const centerX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
        const centerY = rect ? rect.top + rect.height * 0.4 : window.innerHeight * 0.5;

        window.celebrationFireworks.burstConfetti(centerX, centerY, 110);
        window.celebrationFireworks.launchRocket(centerX - 100, undefined, undefined, 'gold');
        window.celebrationFireworks.launchRocket(centerX + 100, undefined, undefined, 'purple');
      }

      // Play joyful fanfare chime
      if (window.birthdayAudio) {
        window.birthdayAudio.playCelebrationCheer();
      }

      // 4. Reveal "May All Your Dreams Come True!" Banner
      if (this.wishBanner) {
        this.wishBanner.classList.add('revealed');
      }

      // 5. Toggle buttons
      if (this.blowBtn) this.blowBtn.style.display = 'none';
      if (this.relightBtn) {
        this.relightBtn.style.display = 'inline-flex';
        this.relightBtn.classList.add('pulse-glow');
      }
    }, 600);
  }

  spawnSmokePuff(candleEl) {
    const smoke = document.createElement('div');
    smoke.className = 'smoke-puff';
    candleEl.appendChild(smoke);

    setTimeout(() => {
      if (smoke.parentNode) {
        smoke.parentNode.removeChild(smoke);
      }
    }, 1500);
  }

  relightCandles() {
    this.isBlownOut = false;

    // Relight flames
    const flames = document.querySelectorAll('.candle-flame');
    flames.forEach(flame => {
      flame.classList.remove('extinguished');
    });

    // Hide wish banner
    if (this.wishBanner) {
      this.wishBanner.classList.remove('revealed');
    }

    // Toggle buttons back
    if (this.relightBtn) this.relightBtn.style.display = 'none';
    if (this.blowBtn) {
      this.blowBtn.style.display = 'inline-flex';
    }

    // Sound effect
    if (window.birthdayAudio) {
      window.birthdayAudio.playGiftOpenSound();
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.interactiveCake = new InteractiveBirthdayCake();
});

