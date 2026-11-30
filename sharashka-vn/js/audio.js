// Upgraded Multi-Voice Procedural Web Audio Synthesizer for OBJECT-404
// Includes authentic Ukrainian folk-inspired themes (Nich Yaka Misyachna, Shchedryk, Kupala) & atmospheric chamber/jazz loops

class SharashkaAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.enabled = true;
    this.volume = 0.75;
    this.currentMood = null;
    this.loopTimer = null;
    this.step = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.volume;
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.stopMusic();
    } else {
      this.init();
      if (this.currentMood) {
        const m = this.currentMood;
        this.currentMood = null;
        this.playMood(m);
      }
    }
    return this.enabled;
  }

  playTone(freq, duration = 0.28, type = "triangle", gainVal = 0.045, attack = 0.025) {
    if (!this.enabled || !this.ctx || !freq) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    // Warm low-pass filter so sawtooth/square waves sound mellow like vintage vacuum-tube synths
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(type === "sawtooth" || type === "square" ? 1350 : 2800, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain || this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  sfxTick() {
    if (!this.enabled || !this.ctx) return;
    this.playTone(580 + Math.random() * 120, 0.028, "sine", 0.011, 0.004);
  }

  sfxChoice() {
    this.init();
    this.playTone(523.25, 0.12, "triangle", 0.055, 0.01);
    setTimeout(() => this.playTone(659.25, 0.18, "triangle", 0.055, 0.01), 70);
  }

  sfxHeart() {
    this.init();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 0.3, "sine", 0.05, 0.015), i * 65);
    });
  }

  sfxStamp() {
    this.init();
    this.playTone(90, 0.22, "sawtooth", 0.09, 0.005);
    this.playTone(56, 0.28, "triangle", 0.11, 0.005);
  }

  sfxGeiger() {
    this.init();
    for (let i = 0; i < 6; i++) {
      setTimeout(
        () => this.playTone(1250 + Math.random() * 850, 0.02, "square", 0.022, 0.002),
        i * (35 + Math.random() * 55)
      );
    }
  }

  stopMusic() {
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  playMood(mood) {
    if (this.currentMood === mood && this.loopTimer) return;
    this.currentMood = mood;
    this.stopMusic();
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    this.step = 0;
    const themes = {
      // Mysterious Cherenkov minor arpeggio (16 steps)
      lab: {
        tempo: 410,
        wave: "triangle",
        vol: 0.034,
        notes: [
          220.0, 261.63, 329.63, 440.0, 415.30, 329.63, 293.66, 261.63,
          246.94, 293.66, 349.23, 440.0, 392.0, 329.63, 261.63, 246.94
        ],
        harmony: [164.81, 196.0, 174.61, 164.81],
        bass: [110.0, 110.0, 130.81, 123.47, 110.0, 98.0, 87.31, 98.0]
      },
      // Brisk comedic Soviet polka/march (16 steps)
      comedy: {
        tempo: 265,
        wave: "square",
        vol: 0.022,
        notes: [
          329.63, 392.0, 440.0, 392.0, 523.25, 493.88, 440.0, 392.0,
          349.23, 440.0, 392.0, 329.63, 293.66, 349.23, 329.63, 261.63
        ],
        harmony: [261.63, 293.66, 261.63, 196.0],
        bass: [130.81, 196.0, 146.83, 196.0, 174.61, 130.81, 146.83, 130.81]
      },
      // Sharp dramatic minor tango for Major Valeria (16 steps)
      tango: {
        tempo: 320,
        wave: "sawtooth",
        vol: 0.024,
        notes: [
          293.66, 349.23, 440.0, 466.16, 440.0, 349.23, 329.63, 277.18,
          293.66, 440.0, 523.25, 466.16, 440.0, 392.0, 349.23, 329.63
        ],
        harmony: [220.0, 233.08, 220.0, 164.81],
        bass: [146.83, 146.83, 116.54, 138.59, 146.83, 130.81, 116.54, 110.0]
      },
      // Inspired by Ukrainian lyrical romance "Ніч яка місячна" (Nich Yaka Misyachna)
      tender: {
        tempo: 470,
        wave: "sine",
        vol: 0.045,
        notes: [
          329.63, 392.0, 493.88, 493.88, 523.25, 493.88, 440.0, 392.0,
          349.23, 440.0, 392.0, 329.63, 293.66, 369.99, 329.63, 0
        ],
        harmony: [246.94, 261.63, 220.0, 196.0],
        bass: [164.81, 196.0, 130.81, 164.81, 146.83, 164.81, 123.47, 164.81]
      },
      // Ukrainian "Щедрик" (Shchedryk / Carol of the Bells) motif!
      carol: {
        tempo: 270,
        wave: "triangle",
        vol: 0.04,
        notes: [
          493.88, 440.0, 493.88, 392.0, 493.88, 440.0, 493.88, 392.0,
          587.33, 523.25, 587.33, 493.88, 659.25, 587.33, 659.25, 493.88
        ],
        harmony: [329.63, 293.66, 261.63, 246.94],
        bass: [164.81, 146.83, 130.81, 123.47, 164.81, 146.83, 130.81, 123.47]
      },
      // Warm Boiler-Room & Café Bone-Music Swing Jazz
      jazz: {
        tempo: 350,
        wave: "triangle",
        vol: 0.035,
        notes: [
          261.63, 311.13, 349.23, 369.99, 392.0, 466.16, 523.25, 466.16,
          392.0, 369.99, 349.23, 311.13, 293.66, 349.23, 311.13, 261.63
        ],
        harmony: [196.0, 233.08, 174.61, 196.0],
        bass: [130.81, 146.83, 155.56, 164.81, 174.61, 155.56, 146.83, 196.0]
      },
      // High-stakes inspection & sabotage crisis
      crisis: {
        tempo: 225,
        wave: "sawtooth",
        vol: 0.024,
        notes: [
          220.0, 233.08, 220.0, 261.63, 220.0, 233.08, 311.13, 293.66,
          220.0, 233.08, 349.23, 329.63, 311.13, 261.63, 246.94, 220.0
        ],
        harmony: [164.81, 174.61, 155.56, 164.81],
        bass: [110.0, 116.54, 110.0, 98.0, 110.0, 116.54, 103.83, 98.0]
      }
    };

    const cfg = themes[mood] || themes.lab;
    this.loopTimer = setInterval(() => {
      if (!this.enabled || !this.ctx) return;
      const n = cfg.notes[this.step % cfg.notes.length];
      if (n > 0) {
        this.playTone(n, (cfg.tempo / 1000) * 0.95, cfg.wave, cfg.vol, 0.03);
      }
      if (this.step % 2 === 0) {
        const b = cfg.bass[(this.step / 2) % cfg.bass.length];
        this.playTone(b, (cfg.tempo / 1000) * 1.85, "triangle", cfg.vol * 0.85, 0.04);
      }
      if (this.step % 4 === 0 && cfg.harmony) {
        const h = cfg.harmony[(this.step / 4) % cfg.harmony.length];
        this.playTone(h, (cfg.tempo / 1000) * 3.4, "sine", cfg.vol * 0.45, 0.08);
      }
      this.step++;
    }, cfg.tempo);
  }
}

window.audio = new SharashkaAudio();
