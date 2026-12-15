// VYRIY: CHRONICLES OF KYIVAN RUS' — Procedural Bandura, Sopilka, Tulumbas War-Drums & Survival SFX Engine

(function () {
  'use strict';

  // Dorian / Ukrainian Folk D-minor scale frequencies (D3 .. A5)
  const SCALE_MEADOWS = [146.83, 164.81, 174.61, 220.0, 246.94, 293.66, 329.63, 349.23, 440.0];
  const SCALE_DARK = [110.0, 130.81, 146.83, 155.56, 164.81, 220.0, 261.63, 293.66];
  const SCALE_BOSS = [73.42, 87.31, 110.0, 116.54, 146.83, 174.61, 220.0];

  class RusAudioEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.musicGain = null;
      this.sfxGain = null;
      this.windGain = null;
      this.rainGain = null;
      this.muted = false;
      this.volume = 0.8;
      this.musicTimer = 0;
      this.drumTimer = 0;
      this.currentMood = 'meadows'; // 'meadows' | 'forest' | 'swamp' | 'steppe' | 'boss'
      this.noteIdx = 0;
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();

      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.volume;
      this.master.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.34;
      this.musicGain.connect(this.master);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.75;
      this.sfxGain.connect(this.master);

      this._createNoiseBuffer();
      this._startAmbientWind();
    }

    _createNoiseBuffer() {
      const len = this.ctx.sampleRate * 2;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuf = buf;
    }

    _startAmbientWind() {
      if (!this.ctx || !this.noiseBuf) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      src.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 320;
      filter.Q.value = 1.8;

      this.windGain = this.ctx.createGain();
      this.windGain.gain.value = 0.035;

      src.connect(filter);
      filter.connect(this.windGain);
      this.windGain.connect(this.master);
      src.start();
      this.windFilter = filter;

      // Rain / River hiss layer
      const rainSrc = this.ctx.createBufferSource();
      rainSrc.buffer = this.noiseBuf;
      rainSrc.loop = true;
      const rainFilter = this.ctx.createBiquadFilter();
      rainFilter.type = 'highpass';
      rainFilter.frequency.value = 1350;
      this.rainGain = this.ctx.createGain();
      this.rainGain.gain.value = 0.0;
      rainSrc.connect(rainFilter);
      rainFilter.connect(this.rainGain);
      this.rainGain.connect(this.master);
      rainSrc.start();
    }

    setVolume(v) {
      this.volume = Math.max(0, Math.min(1, v));
      if (this.master && !this.muted) {
        this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
      }
    }

    setMuted(m) {
      this.muted = m;
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(m ? 0 : this.volume, this.ctx.currentTime, 0.05);
      }
    }

    update(dt, mood = 'meadows', rainAmount = 0, nearWater = 0) {
      if (!this.ctx || this.ctx.state !== 'running') return;
      this.currentMood = mood;

      const t = this.ctx.currentTime;
      if (this.rainGain) {
        const targetRain = Math.min(0.11, rainAmount * 0.08 + nearWater * 0.035);
        this.rainGain.gain.setTargetAtTime(targetRain, t, 0.3);
      }
      if (this.windFilter) {
        const baseFreq = mood === 'steppe' ? 480 : mood === 'swamp' ? 230 : 320;
        this.windFilter.frequency.setTargetAtTime(baseFreq + Math.sin(t * 0.35) * 80, t, 0.4);
      }

      // Procedural Bandura / Kobza plucking & Boss Tulumbas War-Drums
      this.musicTimer -= dt;
      if (this.musicTimer <= 0) {
        if (mood === 'boss') {
          const note = SCALE_BOSS[Math.floor(Math.random() * SCALE_BOSS.length)];
          this._playBanduraPluck(note * 2, 0.24, 0.7);
          this.musicTimer = 0.32 + Math.random() * 0.24;
        } else {
          const scale = (mood === 'forest' || mood === 'swamp') ? SCALE_DARK : SCALE_MEADOWS;
          const pattern = [0, 2, 3, 5, 3, 2, 4, 1];
          const idx = (pattern[this.noteIdx % pattern.length] + Math.floor(Math.random() * 2)) % scale.length;
          this.noteIdx++;
          this._playBanduraPluck(scale[idx], 0.16, 1.8);
          if (Math.random() < 0.28) {
            // Soft Sopilka overtone breath
            this._playSopilka(scale[Math.min(scale.length - 1, idx + 2)] * 2, 0.055, 1.5);
          }
          this.musicTimer = 0.85 + Math.random() * 1.15;
        }
      }

      if (mood === 'boss') {
        this.drumTimer -= dt;
        if (this.drumTimer <= 0) {
          this._playTulumbasDrum(0.32);
          this.drumTimer = 0.64;
        }
      }
    }

    _playBanduraPluck(freq, vol = 0.18, dur = 1.4) {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc2.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc2.frequency.setValueAtTime(freq * 2, t);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(freq * 5.5, t);
      filter.frequency.exponentialRampToValueAtTime(freq * 1.4, t + dur);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0008, t + dur);

      const g2 = this.ctx.createGain();
      g2.gain.value = 0.35;

      osc.connect(filter);
      osc2.connect(g2);
      g2.connect(filter);
      filter.connect(g);
      g.connect(this.musicGain);

      osc.start(t);
      osc2.start(t);
      osc.stop(t + dur + 0.05);
      osc2.stop(t + dur + 0.05);
    }

    _playSopilka(freq, vol = 0.06, dur = 1.4) {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.32);
      g.gain.exponentialRampToValueAtTime(0.0005, t + dur);

      osc.connect(g);
      g.connect(this.musicGain);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    }

    _playTulumbasDrum(vol = 0.3) {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(108, t);
      osc.frequency.exponentialRampToValueAtTime(38, t + 0.28);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);

      osc.connect(g);
      g.connect(this.musicGain);
      osc.start(t);
      osc.stop(t + 0.36);
    }

    _noiseBurst(dur, filterFreq, filterType = 'bandpass', vol = 0.25) {
      if (!this.ctx || !this.noiseBuf) return;
      const t = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;

      const f = this.ctx.createBiquadFilter();
      f.type = filterType;
      f.frequency.setValueAtTime(filterFreq, t);
      f.Q.value = 1.6;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);

      src.connect(f);
      f.connect(g);
      g.connect(this.sfxGain);
      src.start(t);
      src.stop(t + dur + 0.02);
    }

    playFootstep(inWater = false) {
      if (!this.ctx) return;
      if (inWater) {
        this._noiseBurst(0.14, 900 + Math.random() * 300, 'bandpass', 0.14);
      } else {
        this._noiseBurst(0.07, 240 + Math.random() * 90, 'lowpass', 0.12);
      }
    }

    playSwing(heavy = false) {
      if (!this.ctx) return;
      this._noiseBurst(heavy ? 0.26 : 0.16, heavy ? 380 : 620, 'bandpass', heavy ? 0.28 : 0.18);
    }

    playChopWood() {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(210 + Math.random() * 35, t);
      osc.frequency.exponentialRampToValueAtTime(75, t + 0.09);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.42, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.12);
      this._noiseBurst(0.07, 1100, 'bandpass', 0.22);
    }

    playTreeFall() {
      if (!this.ctx) return;
      // Creaking wood + heavy earth crash
      this._noiseBurst(0.65, 320, 'lowpass', 0.38);
      setTimeout(() => {
        this._playTulumbasDrum(0.55);
      }, 280);
    }

    playMineRock(metallic = false) {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = 'square';
      const base = metallic ? 1180 : 720;
      osc.frequency.setValueAtTime(base + Math.random() * 140, t);
      osc.frequency.exponentialRampToValueAtTime(base * 0.45, t + 0.14);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.22, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.17);
      this._noiseBurst(0.08, 1800, 'highpass', 0.18);
    }

    playBuildSnap() {
      if (!this.ctx) return;
      this.playChopWood();
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, t + 0.04);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.16, t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t + 0.04);
      osc.stop(t + 0.17);
    }

    playBowShoot() {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, t);
      osc.frequency.exponentialRampToValueAtTime(115, t + 0.13);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.28, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.15);
      this._noiseBurst(0.11, 2100, 'bandpass', 0.16);
    }

    playHitFlesh() {
      this._noiseBurst(0.11, 420, 'lowpass', 0.34);
    }

    playBlock(parry = false) {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = parry ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(parry ? 980 : 310, t);
      osc.frequency.exponentialRampToValueAtTime(parry ? 1480 : 140, t + (parry ? 0.32 : 0.14));
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(parry ? 0.42 : 0.3, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + (parry ? 0.36 : 0.16));
      osc.connect(g);
      g.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.38);
    }

    playEat() {
      this._noiseBurst(0.09, 650, 'bandpass', 0.2);
      this._playBanduraPluck(440, 0.18, 0.45);
    }

    playLevelUp() {
      if (!this.ctx) return;
      [293.66, 369.99, 440.0, 587.33].forEach((f, idx) => {
        setTimeout(() => this._playBanduraPluck(f, 0.24, 0.9), idx * 95);
      });
    }

    playThunder() {
      if (!this.ctx) return;
      this._noiseBurst(1.4, 150, 'lowpass', 0.62);
      this._playTulumbasDrum(0.6);
    }
  }

  window.RUS_AUDIO = { RusAudioEngine };
})();
