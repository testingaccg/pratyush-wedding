import { WEDDING_DATA } from '../data/weddingData';
import { isWeddingDay } from './schedule';

const BGM_VOLUME = 0.24;
const BGM_DUCKED_VOLUME = 0.06;

/**
 * Wedding Music & Tactile Ritual Sound Engine
 * - Plays WEDDING_DATA.couple.musicUrl (or `/music.mp3` if provided).
 * - Falls back seamlessly to a built-in Romantic Bridal Ballad if offline/blocked.
 */
class WeddingSoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.reverbSend = null;
    this.isPlaying = false;
    this.sfxEnabled = true;
    this.loopTimer = null;
    this.audioEl = null;
    this.shankhaEl = null;
    this.shankhaFadeTimer = null;
    this.shankhaFadeInterval = null;
    this.musicFadeInterval = null;
    this.usingMp3 = false;
    this.beatIndex = 0;
    this.pausedByVisibility = false;
    this.desiredPlaying = true;
    this.onPlaybackChange = null;

    if (typeof document !== 'undefined') {
      // Pause the soundtrack when the tab/app is backgrounded; resume on return.
      document.addEventListener('visibilitychange', () => {
        if (document.hidden && this.isPlaying) {
          this.pausedByVisibility = true;
          this.stopMusic(false);
        } else if (!document.hidden && this.pausedByVisibility) {
          this.pausedByVisibility = false;
          this.startMusic();
        }
      });
    }
  }

  /**
   * Called synchronously from the door-opening tap. Enables SFX, plays the
   * opening chime, and starts the soundtrack inside the user gesture so that
   * iOS Safari / Chrome autoplay policies allow playback.
   */
  beginCelebration() {
    this.sfxEnabled = true;
    this.ensureContext();
    this.playShubhoDrishti();
    // On the wedding day itself, the doors open to the call of the shankha.
    if (isWeddingDay()) setTimeout(() => this.playShankha(), 700);
    this.startMusic();
  }

  setEnabled(on) {
    this.sfxEnabled = on;
    this.pausedByVisibility = false;
    if (on) this.startMusic();
    else this.stopMusic(true);
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.master = this.ctx.createGain();
      this.master.gain.setValueAtTime(1.2, this.ctx.currentTime);
      this.master.connect(this.ctx.destination);

      // Lush warm hall reverb bus
      const delayL = this.ctx.createDelay(1.0);
      delayL.delayTime.setValueAtTime(0.32, this.ctx.currentTime);
      const delayR = this.ctx.createDelay(1.0);
      delayR.delayTime.setValueAtTime(0.47, this.ctx.currentTime);

      const feedback = this.ctx.createGain();
      feedback.gain.setValueAtTime(0.34, this.ctx.currentTime);

      const wetFilter = this.ctx.createBiquadFilter();
      wetFilter.type = 'lowpass';
      wetFilter.frequency.setValueAtTime(1750, this.ctx.currentTime);

      const wetGain = this.ctx.createGain();
      wetGain.gain.setValueAtTime(0.36, this.ctx.currentTime);

      delayL.connect(wetFilter);
      delayR.connect(wetFilter);
      wetFilter.connect(feedback);
      feedback.connect(delayL);
      wetFilter.connect(wetGain);
      wetGain.connect(this.master);

      this.reverbSend = delayL;
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /* Warm Felt-Piano / Acoustic Harp note for romantic bridal chords */
  playWarmPiano(freq, duration = 2.4, volume = 0.055) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);
    const hGain = ctx.createGain();
    hGain.gain.setValueAtTime(0.14, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    harmonic.connect(hGain);
    hGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    gain.connect(this.reverbSend);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration + 0.05);
  }

  /* Lyrical Singing Flute / Violin Lead */
  playLeadMelody(freq, duration = 1.9, volume = 0.048) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq, now);

    lfo.frequency.setValueAtTime(4.6, now);
    lfoGain.gain.setValueAtTime(2.2, now);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    lfoGain.connect(overtone.frequency);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1450, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.22);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    overtone.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    gain.connect(this.reverbSend);

    osc.start(now);
    overtone.start(now);
    lfo.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
    lfo.stop(now + duration + 0.05);
  }

  async startMusic({ allowSynthFallback = true } = {}) {
    this.desiredPlaying = true;
    this.sfxEnabled = true;
    if (this.isPlaying && this.usingMp3) return;
    this.isPlaying = true;

    // 1. Play configured self-hosted wedding track (./wedding-song.m4a), falling back cleanly if blocked
    // Resolve relative paths so the comparison with audio.src (always absolute)
    // holds — otherwise every unmute rebuilt the player and restarted the song.
    const trackUrl = new URL(WEDDING_DATA?.couple?.musicUrl || './wedding-song.m4a', document.baseURI).href;
    try {
      if (!this.audioEl || this.audioEl.src !== trackUrl) {
        this.audioEl = new Audio(trackUrl);
        this.audioEl.loop = true;
        this.audioEl.preload = 'auto';
        this.audioEl.playsInline = true;
      }
      this.clearMusicFade();
      this.audioEl.volume = 0;
      await this.audioEl.play();
      if (this.loopTimer) {
        clearInterval(this.loopTimer);
        this.loopTimer = null;
      }
      this.usingMp3 = true;
      this.onPlaybackChange?.(true);
      this.fadeInMusic(1400);
      return;
    } catch (err) {
      // If autoplay was blocked before any user gesture, wait for the gesture
      // instead of locking into the WebAudio synth fallback on mobile.
      if (!allowSynthFallback || err?.name === 'NotAllowedError') {
        this.isPlaying = false;
        return;
      }
    }

    if (!this.isPlaying || this.loopTimer) return;
    this.usingMp3 = false;
    this.ensureContext();

    // 2. Built-in Kudmayi-Inspired Romantic Bridal Ballad in F Major
    // Progression: Fmaj7 -> Dm9 -> Bbmaj7 -> C6 (8 beats each, 32-step lush loop)
    const chords = [
      [174.61, 261.63, 329.63, 440.0], // Fmaj7
      [146.83, 220.0, 261.63, 349.23], // Dm7
      [116.54, 174.61, 220.0, 293.66], // Bbmaj7
      [130.81, 196.0, 261.63, 329.63], // C6
    ];

    // Expressive bridal ballad lead melody (F4, G4, A4, Bb4, C5, D5, E5, F5)
    const lead = [
      440.0, null, 466.16, 523.25, 440.0, null, 392.0, 349.23,
      349.23, null, 440.0, 523.25, 587.33, null, 523.25, null,
      587.33, null, 523.25, 466.16, 440.0, null, 392.0, 349.23,
      392.0, null, 440.0, 392.0, 349.23, null, null, null,
    ];

    this.beatIndex = 0;
    const tick = () => {
      if (!this.isPlaying) return;
      const step = this.beatIndex % 32;
      const chordIdx = Math.floor(step / 8);
      const chord = chords[chordIdx];

      // Gentle rolling piano arpeggio across chord tones
      const arpNote = chord[step % 4];
      this.playWarmPiano(arpNote, 2.3, step % 8 === 0 ? 0.03 : 0.018);
      if (step % 8 === 0) {
        this.playWarmPiano(chord[0] / 2, 3.6, 0.022); // Warm bass root
      }

      // Lyrical lead line
      const melodyNote = lead[step];
      if (melodyNote) {
        this.playLeadMelody(melodyNote, 1.85, 0.018);
      }

      this.beatIndex += 1;
    };

    tick();
    this.loopTimer = setInterval(tick, 540);
  }

  clearMusicFade() {
    if (this.musicFadeInterval) {
      clearInterval(this.musicFadeInterval);
      this.musicFadeInterval = null;
    }
  }

  fadeInMusic(durationMs = 1400) {
    this.clearMusicFade();
    if (!this.audioEl || !this.isPlaying) return;
    const startTime = Date.now();
    this.musicFadeInterval = setInterval(() => {
      if (!this.audioEl || !this.isPlaying || this.audioEl.paused) {
        this.clearMusicFade();
        return;
      }
      const t = Math.min(1, (Date.now() - startTime) / durationMs);
      const eased = 1 - (1 - t) * (1 - t);
      this.audioEl.volume = BGM_VOLUME * eased;
      if (t >= 1) {
        this.audioEl.volume = BGM_VOLUME;
        this.clearMusicFade();
      }
    }, 35);
  }

  stopMusic(userInitiated = false) {
    if (userInitiated) this.desiredPlaying = false;
    this.isPlaying = false;
    this.clearMusicFade();
    this.clearShankhaTimers();
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.volume = BGM_VOLUME;
    }
    if (this.shankhaEl) {
      this.shankhaEl.pause();
      this.shankhaEl.currentTime = 0;
    }
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  /* ---- Tactile Bengali Ritual Sound Effects ---- */

  playShubhoDrishti() {
    if (!this.sfxEnabled) return;
    this.playLeadMelody(349.23, 2.0, 0.055);
    setTimeout(() => this.playWarmPiano(523.25, 2.4, 0.075), 110);
    setTimeout(() => this.playWarmPiano(659.25, 2.4, 0.07), 240);
    setTimeout(() => this.playWarmPiano(880.0, 2.8, 0.08), 380);
  }

  playKansaThali() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 784.0, 1188.0, 1640.0].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.055 / (i + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1 - i * 0.25);
      osc.connect(gain);
      gain.connect(this.master);
      gain.connect(this.reverbSend);
      osc.start(now);
      osc.stop(now + 2.2);
    });
  }

  playHoludSplash() {
    if (!this.sfxEnabled) return;
    [523.25, 587.33, 698.46, 880.0, 1046.5].forEach((f, idx) => {
      setTimeout(() => this.playWarmPiano(f, 1.4, 0.06), idx * 75);
    });
  }

  playDhakBeat(isSecond = false) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isSecond ? 165 : 145, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.24);

    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

    osc.connect(gain);
    gain.connect(this.master);
    gain.connect(this.reverbSend);
    osc.start(now);
    osc.stop(now + 0.45);

    if (isSecond) {
      setTimeout(() => this.playWarmPiano(880, 1.8, 0.075), 110);
      setTimeout(() => this.playWarmPiano(1046.5, 2.2, 0.075), 220);
    }
  }

  playSaatPaakStep(stepIndex) {
    if (!this.sfxEnabled) return;
    const scale = [349.23, 392.0, 440.0, 466.16, 523.25, 587.33, 698.46];
    const freq = scale[Math.min(stepIndex, scale.length - 1)];
    this.playWarmPiano(freq, 1.8, 0.08);
    if (stepIndex === 6) {
      setTimeout(() => this.playWarmPiano(880.0, 2.6, 0.075), 150);
    }
  }

  playPradipLit() {
    if (!this.sfxEnabled) return;
    [349.23, 440.0, 523.25, 698.46].forEach((f, idx) => {
      setTimeout(() => this.playWarmPiano(f, 2.4, 0.07), idx * 95);
    });
  }

  clearShankhaTimers() {
    if (this.shankhaFadeTimer) {
      clearTimeout(this.shankhaFadeTimer);
      this.shankhaFadeTimer = null;
    }
    if (this.shankhaFadeInterval) {
      clearInterval(this.shankhaFadeInterval);
      this.shankhaFadeInterval = null;
    }
  }

  /* Shankha (conch) — plays the authentic self-hosted `./shankha.mp3`
     recording (4.2s body + 1.3s smooth fade-out = 5.5s total) while softly
     ducking the background song, falling back to a warm synth if blocked. */
  async playShankha() {
    if (!this.sfxEnabled || typeof window === 'undefined') return;

    const restoreMusicVolume = () => {
      if (this.audioEl) this.audioEl.volume = BGM_VOLUME;
    };

    const onEndedOrStopped = () => {
      this.clearMusicFade();
      this.clearShankhaTimers();
      restoreMusicVolume();
    };

    const shankhaUrl = new URL(
      WEDDING_DATA?.couple?.shankhaUrl || './shankha.mp3',
      document.baseURI,
    ).href;

    try {
      this.clearMusicFade();
      this.clearShankhaTimers();
      if (!this.shankhaEl || this.shankhaEl.src !== shankhaUrl) {
        this.shankhaEl = new Audio(shankhaUrl);
        this.shankhaEl.preload = 'auto';
        this.shankhaEl.addEventListener('ended', onEndedOrStopped);
        this.shankhaEl.addEventListener('pause', onEndedOrStopped);
        this.shankhaEl.addEventListener('error', onEndedOrStopped);
      }
      this.shankhaEl.currentTime = 0;
      this.shankhaEl.volume = 0.65;
      if (this.audioEl && this.isPlaying) {
        this.audioEl.volume = BGM_DUCKED_VOLUME;
      }
      await this.shankhaEl.play();

      // Hold clean conch call for 4.2s, then cross-fade out over 1.3s (5.5s total)
      const holdMs = 4200;
      const fadeMs = 1300;
      this.shankhaFadeTimer = setTimeout(() => {
        this.shankhaFadeTimer = null;
        const startTime = Date.now();
        this.shankhaFadeInterval = setInterval(() => {
          if (!this.shankhaEl || this.shankhaEl.paused) {
            onEndedOrStopped();
            return;
          }
          const progress = Math.min(1, (Date.now() - startTime) / fadeMs);
          this.shankhaEl.volume = Math.max(0, 0.65 * (1 - progress));
          if (this.audioEl && this.isPlaying) {
            this.audioEl.volume = BGM_DUCKED_VOLUME + (BGM_VOLUME - BGM_DUCKED_VOLUME) * progress;
          }
          if (progress >= 1) {
            this.clearMusicFade();
      this.clearShankhaTimers();
            this.shankhaEl.pause();
            this.shankhaEl.currentTime = 0;
            restoreMusicVolume();
          }
        }, 40);
      }, holdMs);
      return;
    } catch {
      onEndedOrStopped();
    }

    this.playShankhaSynth();
  }

  /* Warm Web Audio conch fallback if audio file cannot be played. */
  playShankhaSynth() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const blow = (start, dur, base) => {
      const t = ctx.currentTime + start;
      const out = ctx.createGain();
      out.gain.setValueAtTime(0.0001, t);
      out.gain.linearRampToValueAtTime(0.09, t + 0.36);
      out.gain.setValueAtTime(0.09, t + dur - 0.5);
      out.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      // Rounded resonant conch formants without harshness
      const f1 = ctx.createBiquadFilter();
      f1.type = 'lowpass';
      f1.frequency.setValueAtTime(680, t);
      f1.Q.setValueAtTime(2.0, t);
      const f2 = ctx.createBiquadFilter();
      f2.type = 'bandpass';
      f2.frequency.setValueAtTime(460, t);
      f2.Q.setValueAtTime(2.6, t);
      const f2Gain = ctx.createGain();
      f2Gain.gain.setValueAtTime(0.42, t);

      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();
      vib.frequency.setValueAtTime(4.6, t);
      vibGain.gain.setValueAtTime(1.6, t);
      vib.connect(vibGain);

      [1, 2, 3].forEach((h) => {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(base * h * 0.988, t);
        osc.frequency.linearRampToValueAtTime(base * h, t + 0.32);
        osc.frequency.setValueAtTime(base * h, t + dur - 0.55);
        osc.frequency.linearRampToValueAtTime(base * h * 1.04, t + dur - 0.12);
        vibGain.connect(osc.frequency);
        const g = ctx.createGain();
        g.gain.setValueAtTime(1 / (h * 1.6), t);
        osc.connect(g);
        g.connect(f1);
        g.connect(f2);
        osc.start(t);
        osc.stop(t + dur + 0.05);
      });

      // Gentle enveloped breath attack only
      const len = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.sin((Math.PI * i) / len);
        data[i] = (Math.random() * 2 - 1) * 0.06 * env;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      noise.connect(f1);

      f1.connect(out);
      f2.connect(f2Gain);
      f2Gain.connect(out);
      out.connect(this.master);
      out.connect(this.reverbSend);
      vib.start(t);
      vib.stop(t + dur + 0.05);
      noise.start(t);
      noise.stop(t + dur);
    };

    blow(0, 1.6, 233.08);
    blow(1.85, 2.4, 233.08);
  }

  playSoftTick() {
    if (!this.sfxEnabled) return;
    this.playWarmPiano(698.46, 0.4, 0.022);
  }
}

export const soundEngine = new WeddingSoundEngine();
