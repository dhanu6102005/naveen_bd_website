/**
 * ====================================================================
 * AUDIO ENGINE & MUSIC PLAYER
 * ====================================================================
 * Handles background music (both custom MP3 file and procedural Web Audio synth),
 * equalizer visualizer, and joyful sound effects for interactions.
 */

class BirthdayAudioEngine {
  constructor() {
    this.audioCtx = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.volume = 0.65;
    this.useSynth = true;
    this.synthLoopTimeout = null;
    this.customAudio = null;
    this.hasUserInteracted = false;

    this.initAudioElements();
  }

  initAudioElements() {
    // Check if custom audio file exists
    const config = window.BIRTHDAY_CONFIG?.music;
    const audioPath = config?.customAudioPath || 'assets/audio/birthday-song.mp3';

    this.customAudio = new Audio();
    this.customAudio.loop = true;
    this.customAudio.preload = 'auto';
    this.customAudio.volume = this.volume;
    this.customAudio.src = audioPath;

    this.customAudio.addEventListener('canplay', () => {
      this.useSynth = false;
      this.updateTrackInfo();
    });

    this.customAudio.addEventListener('loadeddata', () => {
      this.useSynth = false;
      this.updateTrackInfo();
    });

    this.customAudio.addEventListener('ended', () => {
      if (this.isPlaying) {
        this.customAudio.currentTime = 0;
        this.customAudio.play().catch(e => console.log(e));
      }
    });

    this.customAudio.addEventListener('error', (e) => {
      console.warn("Custom audio load error, using fallback synth:", e);
      this.useSynth = true;
    });

    // Populate track labels
    this.updateTrackInfo();
  }

  updateTrackInfo() {
    const config = window.BIRTHDAY_CONFIG?.music;
    const trackLabel = document.getElementById('music-track-name');
    const trackSub = document.querySelector('.music-track-sub');

    if (trackLabel && config?.trackTitle) {
      trackLabel.textContent = config.trackTitle;
    }
    if (trackSub && config?.trackSub) {
      trackSub.textContent = config.trackSub;
    }
  }

  ensureContext() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  play() {
    this.hasUserInteracted = true;
    this.ensureContext();
    this.isPlaying = true;

    if (this.customAudio) {
      this.customAudio.muted = this.isMuted;
      this.customAudio.volume = this.volume;
      const playPromise = this.customAudio.play();

      if (playPromise !== undefined) {
        playPromise.then(() => {
          this.useSynth = false;
          this.stopSynthMelody();
          this.updateUI();
        }).catch((err) => {
          console.warn("Custom audio play error, falling back to synth:", err);
          if (this.isPlaying) {
            this.useSynth = true;
            this.startSynthMelody();
            this.updateUI();
          }
        });
      }
    } else {
      this.useSynth = true;
      this.startSynthMelody();
    }

    this.updateUI();
  }

  pause() {
    this.isPlaying = false;
    if (this.customAudio) {
      this.customAudio.pause();
    }
    this.stopSynthMelody();
    this.updateUI();
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.customAudio) {
      this.customAudio.muted = this.isMuted;
    }
    this.updateUI();
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.customAudio) {
      this.customAudio.volume = this.volume;
    }
    if (this.volume === 0) {
      this.isMuted = true;
    } else if (this.isMuted) {
      this.isMuted = false;
    }
    this.updateUI();
  }

  loadCustomFile(file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (!this.customAudio) {
      this.customAudio = new Audio();
      this.customAudio.loop = true;
    }
    this.customAudio.src = url;
    this.useSynth = false;
    this.stopSynthMelody();
    if (this.isPlaying) {
      this.customAudio.play().catch(e => console.error(e));
    }
    const trackLabel = document.getElementById('music-track-name');
    if (trackLabel) {
      trackLabel.textContent = file.name.replace(/\.[^/.]+$/, "");
    }
  }

  /**
   * Procedural Happy Birthday Melody Synthesizer
   * Plays a warm, emotional music-box / harp-like arrangement of "Happy Birthday"
   * using Web Audio API nodes with polyphonic warm chord pads.
   */
  startSynthMelody() {
    this.stopSynthMelody();
    if (!this.audioCtx || this.isMuted) return;

    // Melody notes in Hz (C Major / G Major key)
    // "Happy Birthday to you..."
    const G3 = 196.00, A3 = 220.00, B3 = 246.94, C4 = 261.63;
    const D4 = 293.66, E4 = 329.63, F4 = 349.23, G4 = 392.00;
    const A4 = 440.00, B4 = 493.88, C5 = 523.25, D5 = 587.33;

    // Note timings: [freq, durationInBeats, chordFrequencies]
    const melody = [
      // Phrase 1: Hap-py Birth-day to you
      { f: G3, d: 0.75, c: [C4, E4] },
      { f: G3, d: 0.25 },
      { f: A3, d: 1.0 },
      { f: G3, d: 1.0 },
      { f: C4, d: 1.0, c: [E4, G4] },
      { f: B3, d: 2.0 },

      // Phrase 2: Hap-py Birth-day to you
      { f: G3, d: 0.75, c: [D4, F4] },
      { f: G3, d: 0.25 },
      { f: A3, d: 1.0 },
      { f: G3, d: 1.0 },
      { f: D4, d: 1.0, c: [F4, A4] },
      { f: C4, d: 2.0, c: [E4, G4] },

      // Phrase 3: Hap-py Birth-day dear brother
      { f: G3, d: 0.75, c: [C4, G4] },
      { f: G3, d: 0.25 },
      { f: G4, d: 1.0, c: [C4, E4, C5] },
      { f: E4, d: 1.0 },
      { f: C4, d: 1.0, c: [F4, A4] },
      { f: B3, d: 1.0 },
      { f: A3, d: 2.0, c: [F4, C5] },

      // Phrase 4: Hap-py Birth-day to you
      { f: F4, d: 0.75, c: [D4, F4] },
      { f: F4, d: 0.25 },
      { f: E4, d: 1.0, c: [C4, G4] },
      { f: C4, d: 1.0 },
      { f: D4, d: 1.0, c: [G3, B3, D4] },
      { f: C4, d: 2.5, c: [C4, E4, G4, C5] }
    ];

    const tempoMsPerBeat = 460;
    let accumulatedTime = 0;

    const playNote = (freq, durationMs, chords) => {
      if (!this.isPlaying || this.isMuted || !this.audioCtx) return;
      const now = this.audioCtx.currentTime;

      // Primary chime oscillator
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      // Volume envelope (bell/harp shape)
      const noteGain = (this.volume * 0.28);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(noteGain, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (durationMs / 1000) * 1.5);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(now);
      osc.stop(now + (durationMs / 1000) * 1.6);

      // Soft harmonic sparkle
      const sparkleOsc = this.audioCtx.createOscillator();
      const sparkleGain = this.audioCtx.createGain();
      sparkleOsc.type = 'sine';
      sparkleOsc.frequency.setValueAtTime(freq * 2, now);
      sparkleGain.gain.setValueAtTime(0.001, now);
      sparkleGain.gain.exponentialRampToValueAtTime(noteGain * 0.25, now + 0.02);
      sparkleGain.gain.exponentialRampToValueAtTime(0.0001, now + (durationMs / 1000) * 0.8);
      sparkleOsc.connect(sparkleGain);
      sparkleGain.connect(this.audioCtx.destination);
      sparkleOsc.start(now);
      sparkleOsc.stop(now + (durationMs / 1000) * 0.9);

      // Chords support for warmth
      if (chords && chords.length) {
        chords.forEach(cfreq => {
          const cOsc = this.audioCtx.createOscillator();
          const cGain = this.audioCtx.createGain();
          cOsc.type = 'sine';
          cOsc.frequency.setValueAtTime(cfreq, now);
          cGain.gain.setValueAtTime(0.001, now);
          cGain.gain.exponentialRampToValueAtTime(noteGain * 0.2, now + 0.08);
          cGain.gain.exponentialRampToValueAtTime(0.0001, now + (durationMs / 1000) * 1.8);
          cOsc.connect(cGain);
          cGain.connect(this.audioCtx.destination);
          cOsc.start(now);
          cOsc.stop(now + (durationMs / 1000) * 1.9);
        });
      }
    };

    let totalDuration = 0;
    melody.forEach((item) => {
      const durationMs = item.d * tempoMsPerBeat;
      const scheduledTimeout = setTimeout(() => {
        playNote(item.f, durationMs, item.c);
      }, accumulatedTime);

      this.activeNoteTimeouts = this.activeNoteTimeouts || [];
      this.activeNoteTimeouts.push(scheduledTimeout);
      accumulatedTime += durationMs;
    });

    totalDuration = accumulatedTime + 1800; // brief pause between loops

    this.synthLoopTimeout = setTimeout(() => {
      if (this.isPlaying && this.useSynth) {
        this.startSynthMelody();
      }
    }, totalDuration);
  }

  stopSynthMelody() {
    if (this.synthLoopTimeout) {
      clearTimeout(this.synthLoopTimeout);
      this.synthLoopTimeout = null;
    }
    if (this.activeNoteTimeouts) {
      this.activeNoteTimeouts.forEach(t => clearTimeout(t));
      this.activeNoteTimeouts = [];
    }
  }

  // Interaction Sound Effects
  playGiftOpenSound() {
    this.ensureContext();
    if (!this.audioCtx || this.isMuted) return;
    const now = this.audioCtx.currentTime;

    // Golden sparkle arpeggio
    const freqs = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
    freqs.forEach((f, i) => {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + i * 0.07);
      gain.gain.setValueAtTime(0.0001, now + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.15 * this.volume, now + i * 0.07 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.07 + 0.4);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.45);
    });
  }

  playPopSound() {
    this.ensureContext();
    if (!this.audioCtx || this.isMuted) return;
    const now = this.audioCtx.currentTime;

    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(700, now + 0.04);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.08);

    gain.gain.setValueAtTime(0.25 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  playChimeSound() {
    this.ensureContext();
    if (!this.audioCtx || this.isMuted) return;
    const now = this.audioCtx.currentTime;
    const freqs = [659.25, 880, 1046.5];
    freqs.forEach((f, i) => {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + i * 0.05);
      gain.gain.setValueAtTime(0.001, now + i * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.12 * this.volume, now + i * 0.05 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.05 + 0.35);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now + i * 0.05);
      osc.stop(now + i * 0.05 + 0.4);
    });
  }

  playCandleBlowSound() {
    this.ensureContext();
    if (!this.audioCtx || this.isMuted) return;
    const now = this.audioCtx.currentTime;

    // Breath / white noise puff
    const bufferSize = this.audioCtx.sampleRate * 0.6;
    const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }

    const noise = this.audioCtx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, now);
    filter.frequency.exponentialRampToValueAtTime(200, now + 0.5);

    const gain = this.audioCtx.createGain();
    gain.gain.setValueAtTime(0.2 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.audioCtx.destination);

    noise.start(now);
  }

  playCelebrationCheer() {
    this.ensureContext();
    if (!this.audioCtx || this.isMuted) return;
    const now = this.audioCtx.currentTime;

    // Grand fanfare chord
    const chord = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
    chord.forEach((f) => {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.12 * this.volume, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.9);
    });
  }

  playTypeSound() {
    if (!this.audioCtx || this.isMuted) return;
    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(700 + Math.random() * 250, now);
    gain.gain.setValueAtTime(0.02 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
    osc.connect(gain);
    gain.connect(this.audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  updateUI() {
    const playBtn = document.getElementById('music-play-btn');
    const muteBtn = document.getElementById('music-mute-btn');
    const equalizer = document.getElementById('music-equalizer');
    const playerWidget = document.getElementById('music-player-widget');

    if (playBtn) {
      playBtn.innerHTML = this.isPlaying 
        ? '<i data-lucide="pause"></i>' 
        : '<i data-lucide="play"></i>';
      playBtn.setAttribute('title', this.isPlaying ? 'Pause Music' : 'Play Music');
    }

    if (muteBtn) {
      muteBtn.innerHTML = this.isMuted 
        ? '<i data-lucide="volume-x"></i>' 
        : '<i data-lucide="volume-2"></i>';
      muteBtn.setAttribute('title', this.isMuted ? 'Unmute Sound' : 'Mute Sound');
    }

    if (equalizer) {
      if (this.isPlaying && !this.isMuted) {
        equalizer.classList.add('is-playing');
      } else {
        equalizer.classList.remove('is-playing');
      }
    }

    if (playerWidget) {
      if (this.isPlaying) {
        playerWidget.classList.add('active');
      } else {
        playerWidget.classList.remove('active');
      }
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
}

// Global audio engine instance
window.birthdayAudio = new BirthdayAudioEngine();

