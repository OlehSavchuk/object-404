// Open-Domain Ukrainian Academic & Classical Music Engine for OBJECT-404
// Streams real loudness-normalized concert & historical recordings bundled in assets/music/
// Featuring Mykola Lysenko (6 works), Mykola Leontovych's Shchedryk / Carol of the Bells (1922 Koshetz Chorus + Instrumental),
// Pyotr Tchaikovsky's "November: In the Troika", 1908 Gramophone Troika, Scott Joplin's "Bethena", & Saint-Saëns G-minor Concerto,
// with 900ms dual-deck crossfading + WebAudio tactile UI/story sound effects.

(function () {
  const TRACK_META = {
    summer: {
      file: "assets/music/summer.mp3",
      uk: "М. Лисенко — «Баркарола» (Пливе човен)",
      en: "Mykola Lysenko — 'Barcarolle' (Concert Piano)",
      composerUk: "Микола Лисенко",
      composerEn: "Mykola Lysenko"
    },
    lab: {
      file: "assets/music/lab.mp3",
      uk: "М. Лисенко — «Експромт ля-бемоль мажор»",
      en: "Mykola Lysenko — 'Impromptu in A-flat Major'",
      composerUk: "Микола Лисенко",
      composerEn: "Mykola Lysenko"
    },
    tender: {
      file: "assets/music/tender.mp3",
      uk: "М. Лисенко — «На солодких мріях» (Op. 12)",
      en: "Mykola Lysenko — 'On Sweet Dreams', Op. 12",
      composerUk: "Микола Лисенко",
      composerEn: "Mykola Lysenko"
    },
    lullaby: {
      file: "assets/music/lullaby.mp3",
      uk: "М. Лисенко — «Пісня при колисці» (Op. 33)",
      en: "Mykola Lysenko — 'Lullaby', Op. 33",
      composerUk: "Микола Лисенко",
      composerEn: "Mykola Lysenko"
    },
    carol: {
      file: "assets/music/shchedryk_1922.mp3",
      uk: "М. Леонтович — «Щедрик» (Хор О. Кошиця, 1922 р.)",
      en: "Mykola Leontovych — 'Shchedryk / Carol of the Bells' (1922 Ukrainian National Chorus)",
      composerUk: "Микола Леонтович",
      composerEn: "Mykola Leontovych"
    },
    carol_inst: {
      file: "assets/music/carol.mp3",
      uk: "М. Леонтович — «Щедрик / Carol of the Bells» (Інструментальна)",
      en: "Mykola Leontovych — 'Carol of the Bells' (Instrumental)",
      composerUk: "Микола Леонтович",
      composerEn: "Mykola Leontovych"
    },
    comedy: {
      file: "assets/music/comedy.mp3",
      uk: "П. Чайковський — «Листопад: На тройці» (Пори року)",
      en: "P. Tchaikovsky — 'November: In the Troika', Op. 37a",
      composerUk: "П. Чайковський",
      composerEn: "P. Tchaikovsky"
    },
    troika: {
      file: "assets/music/troika_1908.mp3",
      uk: "«Вот мчится тройка почтовая» (Грамплатівка 1908 р.)",
      en: "Traditional 'Troika' (1908 Vintage Gramophone Record)",
      composerUk: "Запис 1908 р.",
      composerEn: "1908 Recording"
    },
    mystery: {
      file: "assets/music/mystery.mp3",
      uk: "М. Лисенко — Духовний концерт «Камо пойду» (Катакомби)",
      en: "Mykola Lysenko — Sacred Choral Concerto 'Kamo Poidu'",
      composerUk: "Микола Лисенко",
      composerEn: "Mykola Lysenko"
    },
    hymn: {
      file: "assets/music/hymn.mp3",
      uk: "М. Лисенко — «Боже великий, єдиний» (Хор)",
      en: "Mykola Lysenko — 'Prayer for Ukraine' (Choir)",
      composerUk: "Микола Леонтович / М. Лисенко",
      composerEn: "Mykola Lysenko"
    },
    jazz: {
      file: "assets/music/jazz.mp3",
      uk: "Скотт Джоплін — «Бетена» (Регтайм-вальс у кафе й котельні)",
      en: "Scott Joplin — 'Bethena: A Concert Ragtime Waltz'",
      composerUk: "Скотт Джоплін",
      composerEn: "Scott Joplin"
    },
    tango: {
      file: "assets/music/tango.mp3",
      uk: "К. Сен-Санс — Концерт №2 соль мінор (Драматичне Анданте)",
      en: "C. Saint-Saëns — Piano Concerto No. 2 in G Minor (Andante)",
      composerUk: "Каміль Сен-Санс",
      composerEn: "Camille Saint-Saëns"
    },
    crisis: {
      file: "assets/music/crisis.mp3",
      uk: "К. Сен-Санс — Концерт №2 соль мінор (Бурхливе Престо)",
      en: "C. Saint-Saëns — Piano Concerto No. 2 in G Minor (Presto)",
      composerUk: "Каміль Сен-Санс",
      composerEn: "Camille Saint-Saëns"
    },
    cossack: {
      file: "assets/music/cossack_march.mp3",
      uk: "М. Лисенко — «Запорозький марш» (Козацька тема)",
      en: "Mykola Lysenko — 'Zaporozhian Cossack March'",
      composerUk: "Микола Лисенко",
      composerEn: "Mykola Lysenko"
    },
    dnipro: {
      file: "assets/music/dnipro_rages.mp3",
      uk: "М. Лисенко / Т. Шевченко — «Реве та стогне Дніпр широкий»",
      en: "Mykola Lysenko — 'The Wide Dnipro Roars and Groans'",
      composerUk: "Микола Лисенко",
      composerEn: "Mykola Lysenko"
    },
    noir: {
      file: "assets/music/noir_elegy.mp3",
      uk: "М. Лисенко — «Елегія суму» (Нуар і слідство)",
      en: "Mykola Lysenko — 'Elegy of Sadness' (Noir Investigation)",
      composerUk: "Микола Лисенко",
      composerEn: "Mykola Lysenko"
    },
    valse_noir: {
      file: "assets/music/valse_noir.mp3",
      uk: "М. Лисенко — «Вальс розлуки» (Драма і ревнощі)",
      en: "Mykola Lysenko — 'Waltz of Farewell' (Rivalry & Drama)",
      composerUk: "Микола Лисенко",
      composerEn: "Mykola Lysenko"
    },
    carpathian_bloom: {
      file: "assets/music/carpathian_bloom.mp3",
      uk: "«Карпатський цвіт» (Ориг. присвята буковинській естраді)",
      en: "'Carpathian Meadow Bloom' (Original Bukovynian Folk-Estrada Tribute)",
      composerUk: "Ориг. композиція (CC0 / Steam-safe)",
      composerEn: "Original Tribute (Royalty-Free)"
    },
    mountain_echoes: {
      file: "assets/music/mountain_echoes.mp3",
      uk: "«Гомін синіх гір» (Карпатська лірична балада)",
      en: "'Echo of the Blue Peaks' (Original Carpathian Mountain Ballad)",
      composerUk: "Ориг. композиція (CC0 / Steam-safe)",
      composerEn: "Original Tribute (Royalty-Free)"
    },
    bukovyna_hearth: {
      file: "assets/music/bukovyna_hearth.mp3",
      uk: "«Родинний вогник» (Буковинський гімн тепла і дому)",
      en: "'Bukovynian Family Hearth' (Original Anthem of Home & Dignity)",
      composerUk: "Ориг. композиція (CC0 / Steam-safe)",
      composerEn: "Original Tribute (Royalty-Free)"
    },
    verkhovyno: {
      file: "assets/music/verkhovyno.mp3",
      uk: "«Верховино, світку ти наш» (Карпатська класика XIX ст.)",
      en: "'Verkhovyno, Svitku Ty Nash' (19th-Century Carpathian Folk Classic)",
      composerUk: "Народна / М. Устиянович (Public Domain)",
      composerEn: "Traditional Carpathian Folk (Public Domain)"
    },
    nich_misiachna: {
      file: "assets/music/nich_misiachna.mp3",
      uk: "«Ніч яка місячна» (Український романс XIX ст.)",
      en: "'Nich Yaka Misiachna' (1870s Ukrainian Moonlit Romance)",
      composerUk: "М. Лисенко / Народна (Public Domain)",
      composerEn: "Traditional / Lysenko (Public Domain)"
    },
    vyshnevyi_sad: {
      file: "assets/music/vyshnevyi_sad.mp3",
      uk: "«Ой у вишневому саду» (Українська народна пісня)",
      en: "'Oi u Vyshnevomu Sadu' (In the Cherry Orchard — Folk Song)",
      composerUk: "Українська народна (Public Domain)",
      composerEn: "Ukrainian Traditional Folk (Public Domain)"
    }
  };

  const TRACK_ORDER = [
    "carpathian_bloom",
    "mountain_echoes",
    "bukovyna_hearth",
    "verkhovyno",
    "nich_misiachna",
    "vyshnevyi_sad",
    "cossack",
    "noir",
    "valse_noir",
    "dnipro",
    "summer",
    "lab",
    "tender",
    "carol",
    "carol_inst",
    "comedy",
    "troika",
    "mystery",
    "lullaby",
    "hymn",
    "jazz",
    "tango",
    "crisis"
  ];

  class SharashkaAudio {
    constructor() {
      this.ctx = null;
      this.sfxGain = null;
      this.enabled = true;
      const savedVol = typeof localStorage !== "undefined" ? parseFloat(localStorage.getItem("object404_music_vol")) : NaN;
      this.volume = !isNaN(savedVol) ? Math.max(0, Math.min(1, savedVol)) : 0.58;
      const savedAmb = typeof localStorage !== "undefined" ? parseFloat(localStorage.getItem("object404_amb_vol")) : NaN;
      this.ambienceVolume = !isNaN(savedAmb) ? Math.max(0, Math.min(1, savedAmb)) : 0.65;
      const savedSfx = typeof localStorage !== "undefined" ? parseFloat(localStorage.getItem("object404_sfx_vol")) : NaN;
      this.sfxVolume = !isNaN(savedSfx) ? Math.max(0, Math.min(1, savedSfx)) : 0.72;
      this.ambienceGainNode = null;
      this.ambienceBaseGain = 0.016;
      this.ambienceEnabled = typeof localStorage === "undefined" || localStorage.getItem("object404_ambience") !== "0";
      this.ambienceKey = null;
      this.ambienceNodes = [];
      this.ambienceTimer = null;
      this.currentMood = null;
      this.onTrackChange = null;
      this.schedulerTimer = false; // Flag compatibility for title-screen check
      this.fadeInterval = null;
      this.pendingMood = null;

      // Dual HTML5 Audio Decks for silky 900ms crossfades
      this.decks = [this._createDeck(), this._createDeck()];
      this.activeDeckIdx = 0;

      // Unlock pending audio automatically on first user gesture if autoplay was deferred
      if (typeof window !== "undefined" && window.addEventListener) {
        const unlock = () => {
          if (this.enabled && this.pendingMood) {
            const m = this.pendingMood;
            this.pendingMood = null;
            this.currentMood = null;
            this.playMood(m);
          }
        };
        window.addEventListener("pointerdown", unlock, { passive: true });
        window.addEventListener("keydown", unlock, { passive: true });
      }
    }

    _createDeck() {
      if (typeof Audio === "undefined") {
        return { src: "", volume: 0, loop: true, paused: true, play: () => Promise.resolve(), pause: () => {} };
      }
      const a = new Audio();
      a.preload = "auto";
      a.loop = true;
      a.volume = 0;
      return a;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = (typeof window !== "undefined") && (window.AudioContext || window.webkitAudioContext);
        if (AudioCtx) {
          this.ctx = new AudioCtx();
          this.sfxGain = this.ctx.createGain();
          this.sfxGain.gain.value = this.sfxVolume;
          this.sfxGain.connect(this.ctx.destination);
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
    }

    setVolume(val) {
      this.volume = Math.max(0, Math.min(1, val));
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("object404_music_vol", String(this.volume));
      }
      const active = this.decks[this.activeDeckIdx];
      if (active && !active.paused) {
        active.volume = this.volume;
      }
    }

    setAmbienceVolume(val) {
      this.ambienceVolume = Math.max(0, Math.min(1, val));
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("object404_amb_vol", String(this.ambienceVolume));
      }
      if (this.ambienceGainNode) {
        this.ambienceGainNode.gain.value = this.ambienceBaseGain * this.ambienceVolume;
      }
    }

    setSfxVolume(val) {
      this.sfxVolume = Math.max(0, Math.min(1, val));
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("object404_sfx_vol", String(this.sfxVolume));
      }
      if (this.sfxGain) {
        this.sfxGain.gain.value = this.sfxVolume;
      }
    }

    getTrackList() {
      return TRACK_ORDER.map((id) => Object.assign({ id }, TRACK_META[id]));
    }

    toggle() {
      this.enabled = !this.enabled;
      if (!this.enabled) {
        this.stopMusic();
      } else {
        this.init();
        const m = this.currentMood || "summer";
        this.currentMood = null;
        this.playMood(m);
      }
      return this.enabled;
    }

    stopMusic() {
      if (this.fadeInterval) {
        clearInterval(this.fadeInterval);
        this.fadeInterval = null;
      }
      this.stopAmbience();
      this.schedulerTimer = false;
      this.decks.forEach((d) => {
        try {
          d.pause();
          d.volume = 0;
        } catch (_) {}
      });
    }

    getCurrentTrackTitle(lang) {
      const m = this.currentMood || "summer";
      const info = TRACK_META[m] || TRACK_META.summer;
      return lang === "uk" ? info.uk : info.en;
    }

    cycleNextTrack() {
      this.init();
      if (!this.enabled) this.enabled = true;
      const idx = TRACK_ORDER.indexOf(this.currentMood || "summer");
      const nextMood = TRACK_ORDER[(idx + 1) % TRACK_ORDER.length];
      this.playMood(nextMood);
      return nextMood;
    }

    playMood(mood) {
      const resolved = TRACK_META[mood] ? mood : "lab";
      const activeDeck = this.decks[this.activeDeckIdx];
      if (this.currentMood === resolved && activeDeck && !activeDeck.paused) {
        return;
      }

      this.currentMood = resolved;
      if (!this.enabled) return;
      this.init();

      const meta = TRACK_META[resolved];
      const nextIdx = 1 - this.activeDeckIdx;
      const prevDeck = this.decks[this.activeDeckIdx];
      const nextDeck = this.decks[nextIdx];
      this.activeDeckIdx = nextIdx;
      this.schedulerTimer = true;

      if (this.fadeInterval) {
        clearInterval(this.fadeInterval);
        this.fadeInterval = null;
      }

      try {
        if (!nextDeck.src || !nextDeck.src.endsWith(meta.file)) {
          nextDeck.src = meta.file;
        }
        nextDeck.currentTime = 0;
        nextDeck.volume = 0.01;
        const p = nextDeck.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            // Browser hasn't had a user gesture yet; queue for immediate unlock on click/key
            this.pendingMood = resolved;
            this.schedulerTimer = false;
          });
        }
      } catch (_) {
        this.pendingMood = resolved;
      }

      // Smooth 900ms Crossfade between prevDeck and nextDeck
      const steps = 18;
      let step = 0;
      const startPrevVol = prevDeck && !prevDeck.paused ? prevDeck.volume : 0;
      const targetVol = this.volume;

      this.fadeInterval = setInterval(() => {
        step++;
        const ratio = step / steps;
        if (nextDeck && !nextDeck.paused) {
          nextDeck.volume = Math.min(targetVol, targetVol * ratio);
        }
        if (prevDeck && !prevDeck.paused) {
          prevDeck.volume = Math.max(0, startPrevVol * (1 - ratio));
        }
        if (step >= steps) {
          clearInterval(this.fadeInterval);
          this.fadeInterval = null;
          if (prevDeck && prevDeck !== nextDeck) {
            try {
              prevDeck.pause();
              prevDeck.volume = 0;
            } catch (_) {}
          }
        }
      }, 50);
    }

    // =======================================================================
    // TACTILE WEBAUDIO UI & STORY SOUND EFFECTS
    // =======================================================================
    playTone(freq, duration = 0.22, type = "triangle", gainVal = 0.04, attack = 0.012) {
      if (!this.enabled || !this.ctx || !freq) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gainVal, t + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      osc.connect(g);
      g.connect(this.sfxGain || this.ctx.destination);
      osc.start(t);
      osc.stop(t + duration + 0.02);
    }

    sfxTick() {
      if (!this.enabled || !this.ctx) return;
      this.playTone(690 + Math.random() * 80, 0.02, "sine", 0.008, 0.003);
    }

    sfxChoice() {
      this.init();
      this.playTone(440, 0.14, "triangle", 0.045, 0.008);
      setTimeout(() => this.playTone(659.25, 0.22, "triangle", 0.048, 0.008), 65);
    }

    sfxHeart() {
      this.init();
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        setTimeout(() => this.playTone(f, 0.34, "sine", 0.042, 0.012), i * 65);
      });
    }

    sfxStamp() {
      this.init();
      this.playTone(84, 0.18, "triangle", 0.1, 0.004);
      this.playTone(52, 0.24, "sine", 0.12, 0.004);
    }

    sfxGeiger() {
      this.init();
      for (let i = 0; i < 6; i++) {
        setTimeout(
          () => this.playTone(1450 + Math.random() * 850, 0.016, "square", 0.018, 0.002),
          i * (35 + Math.random() * 50)
        );
      }
    }

    stopAmbience() {
      if (this.ambienceTimer) {
        clearInterval(this.ambienceTimer);
        this.ambienceTimer = null;
      }
      this.ambienceNodes.forEach((n) => {
        try {
          if (n.stop) n.stop();
          if (n.disconnect) n.disconnect();
        } catch (_) {}
      });
      this.ambienceNodes = [];
    }

    toggleAmbience() {
      this.ambienceEnabled = !this.ambienceEnabled;
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("object404_ambience", this.ambienceEnabled ? "1" : "0");
      }
      if (!this.ambienceEnabled) {
        this.stopAmbience();
      } else if (this.ambienceKey) {
        const k = this.ambienceKey;
        this.ambienceKey = null;
        this.setAmbience(k);
      }
      return this.ambienceEnabled;
    }

    setAmbience(bgKey) {
      let profile = "lab";
      if (["kitchen", "barracks", "boiler", "kupala_bg", "ural_forest_camp"].includes(bgKey)) profile = "hearth";
      else if (["courtyard", "town", "parade", "skating", "tram", "monastery_autumn", "monastery_winter", "dancefloor", "chess_park"].includes(bgKey)) profile = "wind";
      else if (bgKey === "banya") profile = "banya";
      else if (["river", "monastery_spring", "monastery_summer"].includes(bgKey)) profile = "river";

      if (this.ambienceKey === profile && this.ambienceNodes.length > 0) return;
      this.ambienceKey = profile;
      this.stopAmbience();
      if (!this.enabled || !this.ambienceEnabled || !this.ctx) return;

      try {
        const sr = this.ctx.sampleRate;
        const buf = this.ctx.createBuffer(1, sr * 2, sr);
        const data = buf.getChannelData(0);
        let last = 0;
        for (let i = 0; i < data.length; i++) {
          const white = Math.random() * 2 - 1;
          last = (last + 0.03 * white) / 1.03;
          data[i] = last * 3.0;
        }
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;

        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();
        if (profile === "hearth") {
          filter.type = "lowpass";
          filter.frequency.value = 340;
          gain.gain.value = 0.02;
          this.ambienceTimer = setInterval(() => {
            if (this.enabled && this.ambienceEnabled && Math.random() < 0.45) {
              this.playTone(950 + Math.random() * 1400, 0.015, "triangle", 0.007, 0.002);
            }
          }, 540);
        } else if (profile === "wind") {
          filter.type = "bandpass";
          filter.frequency.value = 460;
          filter.Q.value = 2.6;
          gain.gain.value = 0.016;
          this.ambienceTimer = setInterval(() => {
            if (this.ctx && filter.frequency) {
              filter.frequency.setTargetAtTime(340 + Math.random() * 260, this.ctx.currentTime, 1.2);
            }
          }, 2200);
        } else if (profile === "banya") {
          filter.type = "highpass";
          filter.frequency.value = 1800;
          gain.gain.value = 0.011;
        } else if (profile === "river") {
          filter.type = "bandpass";
          filter.frequency.value = 920;
          filter.Q.value = 1.1;
          gain.gain.value = 0.016;
        } else {
          filter.type = "lowpass";
          filter.frequency.value = 190;
          gain.gain.value = 0.011;
        }

        this.ambienceBaseGain = gain.gain.value;
        gain.gain.value = this.ambienceBaseGain * this.ambienceVolume;
        this.ambienceGainNode = gain;

        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        src.start();
        this.ambienceNodes.push(src, filter, gain);
      } catch (_) {}
    }
  }

  window.TRACK_META = TRACK_META;
  window.audio = new SharashkaAudio();
})();
