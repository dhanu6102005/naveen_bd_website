/**
 * ====================================================================
 * SPECIAL SIBLING MESSAGE & TYPEWRITER ENGINE
 * ====================================================================
 * Types out the emotional letter letter-by-letter with authentic
 * typing cadence, soft keystroke audio, and interactive replay/skip.
 */

class SpecialLetterTypewriter {
  constructor() {
    this.container = document.getElementById('letter-content');
    this.statusTag = document.getElementById('letter-status');
    this.playPauseBtn = document.getElementById('letter-play-pause-btn');
    this.skipBtn = document.getElementById('letter-skip-btn');
    this.replayBtn = document.getElementById('letter-replay-btn');
    this.cursorEl = document.getElementById('letter-cursor');

    this.letterData = window.BIRTHDAY_CONFIG?.letter || {};
    this.paragraphs = this.letterData.paragraphs || [];
    this.closing = this.letterData.closing || "With love,";
    this.signature = this.letterData.signature || "Your Sibling ❤️";

    this.fullTextSequence = this.prepareSequence();
    this.currentIndex = 0;
    this.isTyping = false;
    this.isFinished = false;
    this.timer = null;
    this.typingSpeedMs = 28;

    this.hasTriggeredOnScroll = false;
    this.init();
  }

  prepareSequence() {
    // Builds array of characters with paragraph breaks
    let seq = [];
    this.paragraphs.forEach((p, pIdx) => {
      for (let i = 0; i < p.length; i++) {
        seq.push({ char: p[i], isParaBreak: false });
      }
      seq.push({ char: '\n\n', isParaBreak: true });
    });

    // Add closing and signature
    const closingFull = `${this.closing}\n${this.signature}`;
    for (let i = 0; i < closingFull.length; i++) {
      seq.push({ char: closingFull[i], isClosing: true });
    }

    return seq;
  }

  init() {
    this.bindEvents();
    this.setupIntersectionObserver();
  }

  setupIntersectionObserver() {
    const letterSection = document.getElementById('special-message');
    if (!letterSection) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.hasTriggeredOnScroll) {
          this.hasTriggeredOnScroll = true;
          this.start();
        }
      });
    }, { threshold: 0.25 });

    observer.observe(letterSection);
  }

  bindEvents() {
    if (this.playPauseBtn) {
      this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());
    }

    if (this.skipBtn) {
      this.skipBtn.addEventListener('click', () => this.skipToEnd());
    }

    if (this.replayBtn) {
      this.replayBtn.addEventListener('click', () => this.replay());
    }
  }

  start() {
    if (this.isFinished) return;
    this.isTyping = true;
    this.updateControlsUI();
    this.step();
  }

  step() {
    if (!this.isTyping) return;

    if (this.currentIndex >= this.fullTextSequence.length) {
      this.finish();
      return;
    }

    const item = this.fullTextSequence[this.currentIndex];
    this.appendChar(item);
    this.currentIndex++;

    // Keystroke sound (randomized subtle clicks)
    if (this.currentIndex % 3 === 0 && window.birthdayAudio) {
      window.birthdayAudio.playTypeSound();
    }

    // Dynamic speed jitter for human touch
    let delay = this.typingSpeedMs + (Math.random() * 16 - 8);
    if (item.char === '.' || item.char === '!' || item.char === '?') {
      delay += 280; // Natural pause after sentence
    } else if (item.char === ',') {
      delay += 140;
    } else if (item.isParaBreak) {
      delay += 400; // Pause between paragraphs
    }

    this.timer = setTimeout(() => this.step(), delay);
  }

  appendChar(item) {
    if (!this.container) return;

    if (item.char === '\n\n') {
      this.container.innerHTML += '<br><br>';
    } else if (item.char === '\n') {
      this.container.innerHTML += '<br>';
    } else {
      const span = document.createElement('span');
      span.textContent = item.char;
      span.className = item.isClosing ? 'signature-char' : 'letter-char';
      this.container.appendChild(span);
    }
  }

  togglePlayPause() {
    if (this.isFinished) {
      this.replay();
      return;
    }

    if (this.isTyping) {
      this.isTyping = false;
      if (this.timer) clearTimeout(this.timer);
    } else {
      this.isTyping = true;
      this.step();
    }
    this.updateControlsUI();
  }

  skipToEnd() {
    if (this.timer) clearTimeout(this.timer);
    this.isTyping = false;

    if (!this.container) return;
    this.container.innerHTML = '';

    this.paragraphs.forEach(p => {
      const pEl = document.createElement('p');
      pEl.className = 'letter-para';
      pEl.textContent = p;
      this.container.appendChild(pEl);
    });

    const sigWrap = document.createElement('div');
    sigWrap.className = 'letter-signature-block';
    sigWrap.innerHTML = `
      <p class="letter-closing">${this.closing}</p>
      <p class="letter-signature">${this.signature}</p>
    `;
    this.container.appendChild(sigWrap);

    this.finish();
  }

  finish() {
    this.isFinished = true;
    this.isTyping = false;
    if (this.timer) clearTimeout(this.timer);
    if (this.cursorEl) this.cursorEl.style.display = 'none';

    this.updateControlsUI();
  }

  replay() {
    if (this.timer) clearTimeout(this.timer);
    this.currentIndex = 0;
    this.isFinished = false;
    this.isTyping = true;

    if (this.container) this.container.innerHTML = '';
    if (this.cursorEl) this.cursorEl.style.display = 'inline-block';

    this.start();
  }

  updateControlsUI() {
    if (this.playPauseBtn) {
      if (this.isFinished) {
        this.playPauseBtn.innerHTML = '<i data-lucide="rotate-ccw"></i><span>Read Again</span>';
      } else if (this.isTyping) {
        this.playPauseBtn.innerHTML = '<i data-lucide="pause"></i><span>Pause</span>';
      } else {
        this.playPauseBtn.innerHTML = '<i data-lucide="play"></i><span>Resume</span>';
      }
    }

    if (this.skipBtn) {
      this.skipBtn.style.display = this.isFinished ? 'none' : 'inline-flex';
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.specialLetter = new SpecialLetterTypewriter();
});

