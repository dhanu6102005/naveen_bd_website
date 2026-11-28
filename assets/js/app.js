/**
 * ====================================================================
 * MAIN APPLICATION ORCHESTRATOR
 * ====================================================================
 * Coordinates the full surprise opening sequence, navigation, music
 * player interaction, grand celebration triggers, and dynamic personalization.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Populate Config Data
  const config = window.BIRTHDAY_CONFIG || {};
  populateDynamicText(config);

  // 3. Welcome / Surprise Unwrap Sequence
  initHeroSurprise(config);

  // 4. Header & Navigation Controls
  initNavigation();

  // 5. Music Player Controls
  initMusicPlayerControls();

  // 6. Finale Actions ("Celebrate Again" & "Send Sibling Love")
  initFinaleActions();

  // 7. Background Color & Theme Switcher
  initThemeSwitcher();

  // 8. Balloon Popping & Interactive Cards
  initBalloonPopping();
  initReasonCards();
});

/**
 * Injects dynamic strings from config into DOM elements
 */
function populateDynamicText(config) {
  const brotherName = config.brotherName || "Brother";
  const siblingName = config.siblingName || "Your Sibling ❤️";

  // Replace occurrences of data-brother-name
  document.querySelectorAll('[data-bind="brotherName"]').forEach(el => {
    el.textContent = brotherName;
  });

  // Replace occurrences of data-sibling-name
  document.querySelectorAll('[data-bind="siblingName"]').forEach(el => {
    el.textContent = siblingName;
  });

  // Hero Texts
  if (config.hero) {
    const heroTitle = document.getElementById('hero-title');
    const heroSubtitle = document.getElementById('hero-subtitle');
    const heroBtn = document.getElementById('hero-open-btn');
    if (heroTitle && config.hero.title) heroTitle.textContent = config.hero.title;
    if (heroSubtitle && config.hero.subtitle) heroSubtitle.textContent = config.hero.subtitle;
    if (heroBtn && config.hero.btnText) {
      heroBtn.innerHTML = `<span>${config.hero.btnText}</span> <i data-lucide="sparkles"></i>`;
    }
  }

  // Celebration Texts
  if (config.celebration) {
    const celebHeading = document.getElementById('celebration-heading');
    const celebQuote = document.getElementById('celebration-quote');
    if (celebHeading && config.celebration.heading) celebHeading.textContent = config.celebration.heading;
    if (celebQuote && config.celebration.quote) celebQuote.textContent = config.celebration.quote;
  }

  if (window.lucide) window.lucide.createIcons();
}

/**
 * Handles the magical Welcome Screen transition
 */
function initHeroSurprise(config) {
  const heroSection = document.getElementById('hero-welcome');
  const openBtn = document.getElementById('hero-open-btn');
  const giftBox = document.getElementById('hero-gift-box');
  const mainContent = document.getElementById('main-content');
  const navbar = document.getElementById('main-nav');
  const musicWidget = document.getElementById('music-player-widget');

  if (!openBtn || !heroSection) return;

  openBtn.addEventListener('click', () => {
    // A. Play gift chime sound & start background music
    if (window.birthdayAudio) {
      window.birthdayAudio.playGiftOpenSound();
      window.birthdayAudio.play();
    }

    // B. Trigger 3D gift box opening animation
    if (giftBox) {
      giftBox.classList.add('opened');
    }

    // C. Golden burst from gift center
    if (window.celebrationFireworks) {
      const rect = giftBox.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.4;
      window.celebrationFireworks.burstConfetti(cx, cy, 100);
      window.celebrationFireworks.launchRocket(cx - 120, cy, undefined, 'gold');
      window.celebrationFireworks.launchRocket(cx + 120, cy, undefined, 'purple');
    }

    // D. Smooth curtain reveal of the main celebration hub
    setTimeout(() => {
      heroSection.classList.add('fade-out');

      if (mainContent) {
        mainContent.classList.remove('hidden');
        mainContent.classList.add('visible');
      }

      if (navbar) {
        navbar.classList.add('visible');
      }

      if (musicWidget) {
        musicWidget.classList.add('visible');
      }

      // Smooth scroll to celebration banner
      const celebrationSection = document.getElementById('celebration-hub');
      if (celebrationSection) {
        celebrationSection.scrollIntoView({ behavior: 'smooth' });
      }

      // Additional celebratory confetti
      setTimeout(() => {
        if (window.celebrationFireworks) {
          window.celebrationFireworks.triggerGrandCelebration(3500);
        }
      }, 700);

      // Clean up hero element after fade completes
      setTimeout(() => {
        heroSection.style.display = 'none';
      }, 1200);
    }, 900);
  });
}

/**
 * Navigation Bar Scroll & Links
 */
function initNavigation() {
  const nav = document.getElementById('main-nav');
  const links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      nav?.classList.add('scrolled');
    } else {
      nav?.classList.remove('scrolled');
    }
  });

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSec = document.querySelector(targetId);
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/**
 * Floating Music Player Controls
 */
function initMusicPlayerControls() {
  const playBtn = document.getElementById('music-play-btn');
  const muteBtn = document.getElementById('music-mute-btn');
  const volumeSlider = document.getElementById('music-volume-slider');
  const customFileInput = document.getElementById('custom-audio-input');
  const uploadBtn = document.getElementById('music-upload-btn');

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (window.birthdayAudio) window.birthdayAudio.togglePlay();
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      if (window.birthdayAudio) window.birthdayAudio.toggleMute();
    });
  }

  if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      if (window.birthdayAudio) window.birthdayAudio.setVolume(val);
    });
  }

  if (uploadBtn && customFileInput) {
    uploadBtn.addEventListener('click', () => customFileInput.click());
    customFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file && window.birthdayAudio) {
        window.birthdayAudio.loadCustomFile(file);
      }
    });
  }
}

/**
 * Finale Buttons: "Celebrate Again 🎊" & "Send Sibling Love ❤️"
 */
function initFinaleActions() {
  const celebrateAgainBtn = document.getElementById('celebrate-again-btn');
  const sendLoveBtn = document.getElementById('send-love-btn');

  if (celebrateAgainBtn) {
    celebrateAgainBtn.addEventListener('click', () => {
      // 1. Play grand fanfare & celebrate
      if (window.birthdayAudio) {
        window.birthdayAudio.playCelebrationCheer();
      }

      // 2. Launch grand fireworks & confetti show
      if (window.celebrationFireworks) {
        window.celebrationFireworks.triggerGrandCelebration(6000);
      }

      // 3. Smoothly scroll back to celebration banner
      const celebrationSection = document.getElementById('celebration-hub');
      if (celebrationSection) {
        celebrationSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  if (sendLoveBtn) {
    sendLoveBtn.addEventListener('click', () => {
      if (window.celebrationFireworks) {
        window.celebrationFireworks.rainHearts(35);
      }
      if (window.birthdayAudio) {
        window.birthdayAudio.playGiftOpenSound();
      }

      // Button sparkle feedback
      sendLoveBtn.classList.add('heart-pump');
      setTimeout(() => sendLoveBtn.classList.remove('heart-pump'), 600);
    });
  }
}

/**
 * Background Color & Theme Switcher (Disabled - Fixed to Luxury Black & Gold)
 */
function initThemeSwitcher() {
  try {
    localStorage.removeItem('birthday_theme');
  } catch (e) {}
  document.body.classList.remove(
    'theme-sapphire', 'theme-velvet', 'theme-aurora', 
    'theme-ruby', 'theme-emerald', 'theme-midnight'
  );
}

/**
 * Interactive Balloon Popping with Sound & Mini Confetti
 */
function initBalloonPopping() {
  const balloons = document.querySelectorAll('.floating-balloon');
  const popMessages = [
    '✨ +1 Wish!',
    '🎉 Happy Birthday Naveen!',
    '👑 Best Brother Ever!',
    '💖 Sibling Love!',
    '🌟 Make a Dream Come True!',
    '🥂 Cheers to Naveen!'
  ];

  balloons.forEach(balloon => {
    balloon.addEventListener('click', () => {
      if (balloon.classList.contains('popping')) return;
      balloon.classList.add('popping');

      // Pop sound
      if (window.birthdayAudio) {
        window.birthdayAudio.playPopSound();
      }

      // Coordinates
      const rect = balloon.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      // Confetti burst
      if (window.celebrationFireworks) {
        window.celebrationFireworks.burstConfetti(x, y, 35);
      }

      // Floating pop text
      const popText = document.createElement('div');
      popText.className = 'balloon-pop-text';
      popText.textContent = popMessages[Math.floor(Math.random() * popMessages.length)];
      popText.style.left = `${x}px`;
      popText.style.top = `${y}px`;
      document.body.appendChild(popText);

      setTimeout(() => {
        if (popText.parentNode) popText.parentNode.removeChild(popText);
      }, 1200);

      // Respawn balloon after 2.5s
      setTimeout(() => {
        balloon.classList.remove('popping');
        const randomLeft = 10 + Math.random() * 80;
        balloon.style.left = `${randomLeft}%`;
      }, 2500);
    });
  });
}

/**
 * Interactive Reason Cards
 */
function initReasonCards() {
  const reasonCards = document.querySelectorAll('.reason-card');
  reasonCards.forEach(card => {
    card.addEventListener('click', () => {
      if (window.birthdayAudio) {
        window.birthdayAudio.playChimeSound();
      }
      if (window.celebrationFireworks) {
        window.celebrationFireworks.rainHearts(12);
      }
      card.style.transform = 'translateY(-10px) scale(1.03)';
      setTimeout(() => {
        card.style.transform = '';
      }, 350);
    });
  });
}



