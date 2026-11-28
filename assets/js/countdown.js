/**
 * ====================================================================
 * BIRTHDAY COUNTDOWN CONTROLLER
 * ====================================================================
 * Live countdown to December 4th.
 * Dynamically adjusts to current year or next year, and detects when
 * today is the actual birthday!
 */

class BirthdayCountdown {
  constructor() {
    this.daysEl = document.getElementById('cd-days');
    this.hoursEl = document.getElementById('cd-hours');
    this.minutesEl = document.getElementById('cd-minutes');
    this.secondsEl = document.getElementById('cd-seconds');
    this.statusBanner = document.getElementById('cd-status-banner');
    this.countdownCards = document.getElementById('countdown-cards');

    this.targetDate = this.calculateTargetDate();
    this.lastValues = { days: null, hours: null, minutes: null, seconds: null };
    this.timerInterval = null;

    this.start();
  }

  calculateTargetDate() {
    const config = window.BIRTHDAY_CONFIG || {};
    const birthMonth = (config.birthMonth || 12) - 1; // 0-indexed (11 = December)
    const birthDay = config.birthDay || 4;

    const now = new Date();
    const currentYear = now.getFullYear();

    // Check target for this year
    let target = new Date(currentYear, birthMonth, birthDay, 0, 0, 0);

    // If today is the birthday (same month & day)
    if (now.getMonth() === birthMonth && now.getDate() === birthDay) {
      this.isBirthdayToday = true;
      return target;
    }

    // If Dec 4 has already passed this year, count down to next year's Dec 4
    if (now.getTime() > target.getTime()) {
      target = new Date(currentYear + 1, birthMonth, birthDay, 0, 0, 0);
    }

    this.isBirthdayToday = false;
    return target;
  }

  start() {
    this.update();
    this.timerInterval = setInterval(() => this.update(), 1000);
  }

  update() {
    const now = new Date();
    const config = window.BIRTHDAY_CONFIG || {};
    const birthMonth = (config.birthMonth || 12) - 1;
    const birthDay = config.birthDay || 4;

    // Is it currently the birthday?
    if (now.getMonth() === birthMonth && now.getDate() === birthDay) {
      this.renderBirthdayToday();
      return;
    }

    const diffMs = this.targetDate.getTime() - now.getTime();

    // Target passed while viewing
    if (diffMs <= 0) {
      this.targetDate = this.calculateTargetDate();
      return;
    }

    const seconds = Math.floor((diffMs / 1000) % 60);
    const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
    const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    this.renderDigits(this.daysEl, days, 'days');
    this.renderDigits(this.hoursEl, hours, 'hours');
    this.renderDigits(this.minutesEl, minutes, 'minutes');
    this.renderDigits(this.secondsEl, seconds, 'seconds');
  }

  renderDigits(element, value, key) {
    if (!element) return;
    const formatted = String(value).padStart(2, '0');

    if (this.lastValues[key] !== formatted) {
      this.lastValues[key] = formatted;
      element.textContent = formatted;

      // Subtle flip / pulse glow
      const card = element.closest('.countdown-card');
      if (card) {
        card.classList.remove('pulse-tick');
        void card.offsetWidth; // trigger reflow
        card.classList.add('pulse-tick');
      }
    }
  }

  renderBirthdayToday() {
    if (this.statusBanner) {
      this.statusBanner.innerHTML = `
        <div class="special-day-banner">
          <span class="badge-icon">👑</span>
          <h3>TODAY IS YOUR SPECIAL DAY!</h3>
          <p>December 4th has arrived! Let the magnificent celebration begin!</p>
        </div>
      `;
      this.statusBanner.classList.add('show-special');
    }

    if (this.countdownCards) {
      this.countdownCards.style.display = 'none';
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.birthdayCountdown = new BirthdayCountdown();
});

