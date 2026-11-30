// Studio-Grade Multi-Instrument Procedural WebAudio Soundtrack Engine for OBJECT-404
// Features:
// - Sample-accurate WebAudio lookahead scheduler (zero setInterval jitter)
// - Stereo Concert-Hall / Monastery Convolution Reverb + Warm Bus Compression + Smooth Crossfading
// - 7 Synthesized Acoustic Instruments: Felt Piano, Fingerpicked Acoustic Guitar (Everlasting Summer style),
//   Warm Chamber Strings, Poltava Bandoneon/Accordion, Cherenkov Celesta, Plucked Upright Bass & Brushed Jazz Kit
// - 9 Full Multi-Section Compositions (48–64 steps each):
//   summer, lab, tender (Ніч яка місячна), jazz, tango, comedy, carol (Щедрик), mystery, crisis

(function () {
  // MIDI note helper (60 = C4 = 261.63 Hz, 69 = A4 = 440 Hz)
  function mtof(midi) {
    if (!midi || midi <= 0) return 0;
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  // Named MIDI pitch constants for clean, readable sheet-music notation
  const N = {
    _: 0,
    Ab1: 32, A1: 33, Bb1: 34, B1: 35,
    C2: 36, Cs2: 37, Db2: 37, D2: 38, Eb2: 39, E2: 40, F2: 41, Fs2: 42, G2: 43, Gs2: 44, Ab2: 44, A2: 45, Bb2: 46, B2: 47,
    C3: 48, Cs3: 49, Db3: 49, D3: 50, Eb3: 51, E3: 52, F3: 53, Fs3: 54, G3: 55, Gs3: 56, Ab3: 56, A3: 57, Bb3: 58, B3: 59,
    C4: 60, Cs4: 61, Db4: 61, D4: 62, Eb4: 63, E4: 64, F4: 65, Fs4: 66, G4: 67, Gs4: 68, Ab4: 68, A4: 69, Bb4: 70, B4: 71,
    C5: 72, Cs5: 73, Db5: 73, D5: 74, Eb5: 75, E5: 76, F5: 77, Fs5: 78, G5: 79, Gs5: 80, Ab5: 80, A5: 81, Bb5: 82, B5: 83,
    C6: 84
  };

  const TRACK_META = {
    summer: {
      uk: "Літо над Чусовою (Акустична гітара і піаніно)",
      en: "Ural Summer Breeze (Acoustic Guitar & Felt Piano)"
    },
    lab: {
      uk: "Ноктюрн Черенкова (Піаніно, челеста і віолончель)",
      en: "Cherenkov Nocturne (Felt Piano, Celesta & Cello)"
    },
    tender: {
      uk: "Ніч яка місячна (Український романс-вальс)",
      en: "Moonlit Night — 'Nich Yaka Misyachna' (Ukrainian Waltz)"
    },
    jazz: {
      uk: "Одеський джаз «на ребрах» (Свінг 78 об/хв)",
      en: "Odessa Bone-Music Swing (1940s Club Quartet)"
    },
    tango: {
      uk: "Опівнічне танго майора Воронової (Бандонеон і скрипки)",
      en: "Major Voronova's Midnight Tango (Bandoneon & Strings)"
    },
    comedy: {
      uk: "Колодій у Столовій №1 (Полтавська полька)",
      en: "Sharashka Mischief Polka (Accordion & Pizzicato)"
    },
    carol: {
      uk: "Щедрик М. Леонтовича (Дзвони та хор струнних)",
      en: "Leontovych's 'Shchedryk' (Monastery Bells & Strings)"
    },
    mystery: {
      uk: "Шепіт катакомб 1775 року (Крипта і флейти)",
      en: "Whispering Crypt of 1775 (Subterranean Echoes)"
    },
    crisis: {
      uk: "Московська ревізія (Трилер-остинато)",
      en: "Special Commission Audit (Cinematic Ostinato)"
    }
  };

  const TRACK_ORDER = ["summer", "lab", "tender", "jazz", "tango", "comedy", "carol", "mystery", "crisis"];

  // =========================================================================
  // 9 FULL MULTI-SECTION COMPOSITIONS (48–64 STEPS EACH)
  // =========================================================================
  const COMPOSITIONS = {
    // 1. EVERLASTING SUMMER HOMAGE: Fingerpicked Acoustic Guitar + Wistful Felt Piano + Cello
    // Progression (64 sixteenth/eighth steps @ 190ms):
    // Section A (0..31): Am - Fmaj7 - C - G | Am - Fmaj7 - Dm7 - E7
    // Section B (32..63): Fmaj7 - G - Em7 - Am | Dm7 - G - Cmaj7 - E7 (with soaring piano melody)
    summer: {
      stepSec: 0.23,
      swing: 0.0,
      length: 64,
      chords: [
        // 16 bars of 4 steps each = 64 steps
        [N.A2, N.E3, N.A3, N.C4, N.E4], // Am
        [N.F2, N.C3, N.A3, N.C4, N.E4], // Fmaj7
        [N.C3, N.G3, N.C4, N.E4, N.G4], // C
        [N.G2, N.D3, N.B3, N.D4, N.G4], // G
        [N.A2, N.E3, N.A3, N.C4, N.E4], // Am
        [N.F2, N.C3, N.A3, N.C4, N.E4], // Fmaj7
        [N.D3, N.A3, N.C4, N.F4, N.A4], // Dm7
        [N.E2, N.B2, N.Gs3, N.D4, N.E4], // E7
        // Section B
        [N.F2, N.C3, N.A3, N.C4, N.E4], // Fmaj7
        [N.G2, N.D3, N.B3, N.D4, N.G4], // G
        [N.E2, N.B2, N.G3, N.D4, N.G4], // Em7
        [N.A2, N.E3, N.C4, N.E4, N.A4], // Am
        [N.D3, N.A3, N.C4, N.F4, N.A4], // Dm7
        [N.G2, N.D3, N.B3, N.D4, N.G4], // G
        [N.C3, N.G3, N.B3, N.E4, N.G4], // Cmaj7
        [N.E2, N.B2, N.Gs3, N.B3, N.E4]  // E7
      ],
      arpPattern: [0, 2, 3, 4], // Travis-style fingerpicking indices into current chord
      pianoMelody: [
        // Section A: gentle breathing phrases
        N.E5, 0, 0, N.D5, N.C5, 0, N.A4, 0,  N.G4, 0, N.E5, 0, N.D5, 0, 0, 0,
        N.E5, 0, N.G5, N.E5, N.C5, 0, N.A4, 0,  N.F5, 0, N.E5, N.D5, N.E5, 0, 0, 0,
        // Section B: soaring wistful Everlasting Summer melody
        N.A5, 0, N.G5, N.E5, N.G5, 0, N.D5, 0,  N.G5, 0, N.F5, N.E5, N.C5, 0, N.E5, 0,
        N.F5, 0, N.E5, N.D5, N.G5, 0, N.D5, N.B4,  N.E5, 0, N.D5, N.C5, N.B4, 0, N.Gs4, 0
      ]
    },

    // 2. LAB: Cherenkov Monastery Nocturne (Felt Piano + Crystalline Celesta + Deep Strings)
    lab: {
      stepSec: 0.26,
      swing: 0.0,
      length: 64,
      chords: [
        [N.A2, N.E3, N.B3, N.C4, N.E4], // Am9
        [N.A2, N.E3, N.B3, N.C4, N.G4], // Am9/G
        [N.F2, N.C3, N.A3, N.C4, N.E4], // Fmaj7
        [N.D3, N.A3, N.C4, N.E4, N.F4], // Dm9
        [N.E2, N.B2, N.A3, N.B3, N.E4], // Esus4
        [N.E2, N.B2, N.Gs3, N.B3, N.D4], // E7
        [N.A2, N.E3, N.A3, N.C4, N.E4], // Am
        [N.C3, N.G3, N.B3, N.E4, N.G4], // Cmaj7
        // Section B: Kravchuk Kyiv Harmonic Lift
        [N.D3, N.A3, N.E4, N.F4, N.A4], // Dm9
        [N.G2, N.D3, N.B3, N.F4, N.A4], // G9
        [N.C3, N.G3, N.B3, N.E4, N.G4], // Cmaj7
        [N.F2, N.C3, N.A3, N.E4, N.A4], // Fmaj7#11
        [N.B2, N.Fs3, N.A3, N.D4, N.F4], // Bm7b5
        [N.E2, N.B2, N.Gs3, N.D4, N.F4], // E7b9
        [N.A2, N.E3, N.B3, N.C4, N.E4], // Am9
        [N.A2, N.E3, N.A3, N.C4, N.E4]  // Am
      ],
      melody: [
        0, 0, N.E5, 0, N.B4, 0, N.C5, 0,  N.A4, 0, N.E5, 0, N.F5, 0, N.E5, N.D5,
        N.B4, 0, 0, N.C5, N.D5, 0, N.Gs4, 0,  N.A4, 0, N.C5, 0, N.E5, 0, 0, 0,
        N.A5, 0, N.F5, N.E5, N.D5, 0, N.G5, 0,  N.E5, 0, N.C5, N.B4, N.A4, 0, N.E5, 0,
        N.F5, 0, N.D5, N.B4, N.Gs4, 0, N.B4, N.D5,  N.C5, 0, N.B4, 0, N.A4, 0, 0, 0
      ]
    },

    // 3. TENDER: Authentic 3/4 Waltz Arrangement of Ukrainian Romance "Ніч яка місячна" (48 beats = 16 bars of 3/4)
    tender: {
      stepSec: 0.34,
      waltz: true,
      length: 48,
      // 16 bars of 3 beats each in E minor / G major
      waltzChords: [
        [N.E2, N.B3, N.E4, N.G4],  // Em
        [N.E2, N.B3, N.E4, N.G4],  // Em
        [N.B2, N.A3, N.Eb4, N.Fs4], // B7
        [N.E2, N.B3, N.E4, N.G4],  // Em
        [N.E2, N.B3, N.E4, N.G4],  // Em
        [N.D3, N.A3, N.C4, N.Fs4], // D7
        [N.G2, N.B3, N.D4, N.G4],  // G
        [N.B2, N.A3, N.Eb4, N.Fs4], // B7
        [N.A2, N.C4, N.E4, N.A4],  // Am
        [N.A2, N.C4, N.E4, N.A4],  // Am
        [N.E2, N.B3, N.E4, N.G4],  // Em
        [N.C3, N.G3, N.C4, N.E4],  // C
        [N.B2, N.A3, N.Eb4, N.Fs4], // B7
        [N.B2, N.A3, N.Eb4, N.Fs4], // B7
        [N.E2, N.B3, N.E4, N.G4],  // Em
        [N.E2, N.B3, N.E4, N.G4]   // Em
      ],
      melody: [
        // "Ніч я-ка мі-сяч-на, зо-ря-на, яс-на-я..."
        N.B4, N.E5, N.Fs5,  N.G5, 0, N.E5,   N.Fs5, 0, N.Eb5,  N.E5, 0, 0,
        N.G5, N.A5, N.B5,   N.A5, 0, N.Fs5,  N.G5, 0, 0,       N.Fs5, 0, 0,
        // "Ви-дно, хоч го-лки зби-рай..."
        N.A5, N.G5, N.Fs5,  N.E5, 0, N.C5,   N.G5, N.Fs5, N.E5, N.B4, 0, N.C5,
        N.B4, N.Fs5, N.Eb5, N.B4, N.Cs5, N.Eb5, N.E5, 0, 0,    0, 0, 0
      ]
    },

    // 4. JAZZ: 1940s Odessa X-Ray "Bone Music" Swing Quartet (64 eighth-note steps with real swing!)
    jazz: {
      stepSec: 0.205,
      swing: 0.34,
      length: 64,
      // 16 bars of 4 eighth-notes (2 beats per chord Entry, 32 chord slots -> let's use 16 4-step bars)
      chords: [
        [N.F3, N.A3, N.C4, N.E4],   // Dm9
        [N.F3, N.B3, N.E4, N.A4],   // G13
        [N.E3, N.B3, N.D4, N.G4],   // Cmaj9
        [N.G3, N.Cs4, N.F4, N.A4],  // A7#5
        [N.F3, N.A3, N.C4, N.E4],   // Dm9
        [N.F3, N.B3, N.D4, N.A4],   // G9
        [N.E3, N.A3, N.D4, N.G4],   // C6/9
        [N.G3, N.Cs4, N.E4, N.Bb4], // A7b9
        // Bridge
        [N.A3, N.C4, N.E4, N.G4],   // Fmaj9
        [N.Ab3, N.C4, N.Eb4, N.G4], // Fm9
        [N.G3, N.B3, N.D4, N.F4],   // Em7
        [N.G3, N.Cs4, N.E4, N.A4],  // A7
        [N.F3, N.A3, N.C4, N.E4],   // Dm9
        [N.F3, N.B3, N.Eb4, N.A4],  // G7#5
        [N.E3, N.G3, N.A3, N.D4],   // C6
        [N.G3, N.Cs4, N.F4, N.Bb4]  // A7alt
      ],
      walkingBass: [
        // 32 quarter-note walking bass steps (played every 2 eighth-steps)
        N.D2, N.F2, N.G2, N.Ab2,  N.C2, N.E2, N.A2, N.Cs2,
        N.D2, N.A2, N.G2, N.B2,   N.C2, N.G2, N.A2, N.E2,
        N.F2, N.A2, N.F2, N.Ab2, N.E2, N.G2, N.A2, N.Cs2,
        N.D2, N.F2, N.G2, N.B1,   N.C2, N.E2, N.A2, N.E2
      ],
      hornMelody: [
        0, N.A4, N.C5, N.E5,  N.D5, 0, N.B4, N.A4,   N.G4, N.B4, N.D5, 0,     N.Cs5, 0, N.A4, 0,
        0, N.F5, N.E5, N.D5,  N.B4, N.D5, N.A4, N.G4, N.E5, 0, 0, N.D5,        N.Cs5, N.Bb4, N.A4, 0,
        N.A5, 0, N.G5, N.E5,  N.G5, N.F5, N.Eb5, N.C5, N.D5, 0, N.B4, N.G4,    N.Cs5, N.E5, N.G5, 0,
        N.F5, N.E5, N.D5, N.C5, N.B4, N.D5, N.F5, N.Eb5, N.E5, 0, N.C5, 0,     0, 0, 0, 0
      ]
    },

    // 5. TANGO: Major Voronova's Midnight Tango in D Minor (Bandoneon + Marcato Piano + Strings)
    tango: {
      stepSec: 0.21,
      swing: 0.0,
      length: 64,
      chords: [
        [N.D3, N.F3, N.A3, N.D4],   // Dm
        [N.C3, N.F3, N.A3, N.D4],   // Dm/C
        [N.Bb2, N.G3, N.Bb3, N.D4], // Gm/Bb
        [N.A2, N.G3, N.Cs4, N.E4],  // A7
        [N.D3, N.F3, N.A3, N.D4],   // Dm
        [N.D3, N.Fs3, N.A3, N.C4],  // D7
        [N.G2, N.G3, N.Bb3, N.D4],  // Gm
        [N.A2, N.G3, N.Cs4, N.E4],  // A7
        // Section B: Passionate Dramatic Lift
        [N.G2, N.Bb3, N.D4, N.G4],  // Gm
        [N.C3, N.Bb3, N.E4, N.G4],  // C7
        [N.F2, N.A3, N.C4, N.F4],   // F
        [N.Bb2, N.A3, N.D4, N.F4],  // Bbmaj7
        [N.E2, N.Bb3, N.D4, N.G4],  // Em7b5
        [N.A2, N.G3, N.Cs4, N.E4],  // A7
        [N.D3, N.F3, N.A3, N.D4],   // Dm
        [N.A2, N.G3, N.Cs4, N.E4]   // A7 turnaround
      ],
      melody: [
        N.D5, 0, N.F5, N.E5,  N.D5, 0, N.A4, 0,    N.Bb4, N.A4, N.G4, N.Bb4,  N.A4, 0, N.Cs5, 0,
        N.D5, 0, N.A5, 0,     N.Fs5, N.G5, N.A5, 0, N.Bb5, 0, N.G5, N.E5,     N.A5, 0, 0, 0,
        N.Bb5, 0, N.A5, N.G5, N.E5, 0, N.G5, N.Bb5, N.A5, 0, N.F5, N.C5,      N.D5, 0, N.F5, 0,
        N.G5, N.F5, N.E5, N.D5, N.Cs5, 0, N.Bb4, N.A4, N.D5, 0, N.D5, 0,      0, 0, N.A4, N.Cs5
      ]
    },

    // 6. COMEDY: Poltava Kolodiy Polka-Scherzo (Accordion + Pizzicato Upright Bass + Acoustic Guitar)
    comedy: {
      stepSec: 0.19,
      swing: 0.0,
      length: 64,
      chords: [
        [N.C3, N.G3, N.C4, N.E4], // C
        [N.G2, N.G3, N.B3, N.F4], // G7
        [N.C3, N.G3, N.C4, N.E4], // C
        [N.F2, N.A3, N.C4, N.F4], // F
        [N.C3, N.G3, N.C4, N.E4], // C
        [N.D3, N.A3, N.D4, N.F4], // Dm
        [N.G2, N.G3, N.B3, N.F4], // G7
        [N.C3, N.G3, N.C4, N.E4], // C
        // Playful A-minor Kolodiy Bridge!
        [N.A2, N.A3, N.C4, N.E4], // Am
        [N.E2, N.Gs3, N.B3, N.E4], // E7
        [N.A2, N.A3, N.C4, N.E4], // Am
        [N.D3, N.A3, N.D4, N.F4], // Dm
        [N.C3, N.G3, N.C4, N.E4], // C
        [N.G2, N.G3, N.B3, N.D4], // G
        [N.C3, N.G3, N.C4, N.E4], // C
        [N.C3, N.G3, N.C4, N.E4]  // C
      ],
      melody: [
        N.G4, N.C5, N.E5, N.C5,  N.D5, N.B4, N.G4, 0,     N.E5, N.F5, N.G5, N.E5,  N.A5, N.G5, N.F5, 0,
        N.E5, N.G5, N.C5, N.E5,  N.F5, N.E5, N.D5, N.C5,  N.B4, N.D5, N.G5, N.B4,  N.C5, 0, 0, 0,
        N.E5, N.A5, N.G5, N.E5,  N.Gs5, N.E5, N.B4, 0,    N.C5, N.B4, N.A4, N.C5,  N.D5, N.E5, N.F5, 0,
        N.E5, N.G5, N.E5, N.C5,  N.D5, N.F5, N.B4, N.D5,  N.C5, 0, N.G5, N.E5,     N.C5, 0, 0, 0
      ]
    },

    // 7. CAROL: Mykola Leontovych's "Щедрик" (Shchedryk / Carol of the Bells) Polyphonic Suite (48 steps in 3/4 = 8 bars of 6 eighth-notes)
    carol: {
      stepSec: 0.215,
      length: 48,
      // Iconic 6-eighth-note bar ostinato: G5 - Fs5, G5 - E5 (quarter, eighth, quarter, eighth = [G5, 0, Fs5, G5, 0, E5])
      ostinato: [
        N.G5, 0, N.Fs5, N.G5, 0, N.E5,   N.G5, 0, N.Fs5, N.G5, 0, N.E5,
        N.G5, 0, N.Fs5, N.G5, 0, N.E5,   N.G5, 0, N.Fs5, N.G5, 0, N.E5,
        // Section B: Octave Ascent ("Прилетіла ластівочка...")
        N.B5, 0, N.A5,  N.B5, 0, N.G5,   N.B5, 0, N.A5,  N.B5, 0, N.G5,
        N.E5, N.Fs5, N.G5, N.A5, N.B5, N.G5,  N.Fs5, 0, N.Eb5, N.E5, 0, 0
      ],
      bassLine: [
        // Classic descending Em - D/E - C/E - B/E
        N.E2, N.D2, N.C2, N.B1,  N.E3, N.D3, N.C3, N.B2
      ],
      counterChords: [
        [N.E3, N.B3, N.E4],
        [N.D3, N.A3, N.Fs4],
        [N.C3, N.G3, N.E4],
        [N.B2, N.Fs3, N.Eb4],
        [N.G3, N.D4, N.G4],
        [N.Fs3, N.D4, N.Fs4],
        [N.C3, N.G3, N.E4],
        [N.B2, N.Fs3, N.E4]
      ]
    },

    // 8. MYSTERY: 1775 Zaporozhian Church Catacombs (Deep Drone Fifths + Echoing Chimes + Dorian Harp)
    mystery: {
      stepSec: 0.31,
      length: 48,
      drones: [
        [N.D2, N.A2, N.D3, N.F3],
        [N.C2, N.G2, N.C3, N.E3],
        [N.Bb1, N.F2, N.Bb2, N.D3],
        [N.A1, N.E2, N.A2, N.Cs3],
        [N.D2, N.A2, N.D3, N.A3],
        [N.G2, N.D3, N.Bb3, N.D4],
        [N.Bb1, N.F2, N.D3, N.A3],
        [N.A1, N.E2, N.Cs3, N.G3]
      ],
      chimes: [
        N.A5, 0, 0, N.E5, 0, N.F5,   N.D5, 0, 0, 0, N.G5, 0,
        N.F5, 0, N.D5, 0, N.Bb4, 0,  N.A4, 0, 0, N.Cs5, 0, 0,
        N.D5, 0, N.A5, 0, N.G5, N.F5, N.Bb5, 0, N.A5, 0, N.G5, 0,
        N.F5, 0, N.E5, N.D5, 0, 0,   N.Cs5, 0, N.A4, 0, 0, 0
      ]
    },

    // 9. CRISIS: Moscow Sabotage Audit (Driving C-minor Cello/Piano Ostinato & Dramatic Brass/Strings)
    crisis: {
      stepSec: 0.185,
      length: 64,
      ostinatoBass: [
        N.C2, N.C3, N.G2, N.C3, N.Ab1, N.Ab2, N.G1, N.G2
      ],
      chords: [
        [N.C3, N.G3, N.C4, N.Eb4], // Cm
        [N.Ab2, N.Eb3, N.C4, N.Eb4], // Abmaj7
        [N.F2, N.C3, N.Ab3, N.C4], // Fm
        [N.G2, N.D3, N.B3, N.F4],  // G7
        [N.C3, N.G3, N.C4, N.Eb4], // Cm
        [N.Bb2, N.F3, N.D4, N.F4], // Bb
        [N.Ab2, N.Eb3, N.C4, N.Eb4], // Ab
        [N.G2, N.D3, N.B3, N.D4]   // G
      ],
      melody: [
        N.C5, 0, N.Eb5, N.D5, N.C5, 0, N.G4, 0,   N.Ab4, 0, N.C5, N.B4, N.G4, 0, 0, 0,
        N.F5, 0, N.Eb5, N.D5, N.Eb5, 0, N.C5, 0,  N.D5, 0, N.B4, N.C5, N.D5, 0, N.G4, 0,
        N.G5, 0, N.Ab5, N.G5, N.F5, 0, N.Eb5, N.D5, N.Eb5, 0, N.C5, 0, N.F5, 0, N.D5, 0,
        N.Eb5, N.D5, N.C5, N.B4, N.C5, 0, N.Ab4, N.F4, N.G4, 0, N.B4, 0, N.C5, 0, 0, 0
      ]
    }
  };

  class SharashkaAudio {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.musicBus = null;
      this.sfxBus = null;
      this.reverbNode = null;
      this.noiseBuffer = null;

      this.enabled = true;
      this.volume = 0.78;
      this.currentMood = null;

      this.schedulerTimer = null;
      this.nextNoteTime = 0;
      this.step = 0;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();

        // Master Compressor -> Master Gain -> Destination
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -16;
        comp.knee.value = 18;
        comp.ratio.value = 3.5;
        comp.attack.value = 0.012;
        comp.release.value = 0.22;

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.volume;

        this.musicBus = this.ctx.createGain();
        this.musicBus.gain.value = 0.92;

        this.sfxBus = this.ctx.createGain();
        this.sfxBus.gain.value = 0.95;

        // Build Lush 2.4s Stereo Monastery/Concert-Hall Reverb Impulse
        this.reverbNode = this.ctx.createConvolver();
        this.reverbNode.buffer = this._buildReverbImpulse(2.35, 2.7);
        const reverbWet = this.ctx.createGain();
        reverbWet.gain.value = 0.36;

        this.reverbSend = this.ctx.createGain();
        this.reverbSend.gain.value = 1.0;
        this.reverbSend.connect(this.reverbNode);
        this.reverbNode.connect(reverbWet);
        reverbWet.connect(this.musicBus);

        this.musicBus.connect(comp);
        this.sfxBus.connect(comp);
        comp.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);

        this.noiseBuffer = this._buildNoiseBuffer(1.5);
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
    }

    _buildReverbImpulse(seconds, decay) {
      const rate = this.ctx.sampleRate;
      const length = Math.floor(rate * seconds);
      const impulse = this.ctx.createBuffer(2, length, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < length; i++) {
          const t = i / length;
          // Pre-delay + smooth velvet decay + one-pole warm lowpass damping
          const env = i < rate * 0.018 ? (i / (rate * 0.018)) * 0.5 : Math.pow(1 - t, decay);
          const white = Math.random() * 2 - 1;
          lp = lp * 0.74 + white * 0.26;
          data[i] = lp * env * 0.65;
        }
      }
      return impulse;
    }

    _buildNoiseBuffer(seconds) {
      const rate = this.ctx.sampleRate;
      const len = Math.floor(rate * seconds);
      const buf = this.ctx.createBuffer(1, len, rate);
      const data = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        // Pink-ish warm noise
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.18) * 0.6;
      }
      return buf;
    }

    _connectVoice(node, panVal = 0, reverbAmt = 0.35, toSfx = false) {
      let out = node;
      if (this.ctx.createStereoPanner && panVal !== 0) {
        const panner = this.ctx.createStereoPanner();
        panner.pan.value = Math.max(-0.85, Math.min(0.85, panVal));
        node.connect(panner);
        out = panner;
      }
      out.connect(toSfx ? this.sfxBus : this.musicBus);
      if (!toSfx && reverbAmt > 0 && this.reverbSend) {
        const send = this.ctx.createGain();
        send.gain.value = reverbAmt;
        out.connect(send);
        send.connect(this.reverbSend);
      }
    }

    // =======================================================================
    // EXPRESSIVE SYNTHESIZED ACOUSTIC INSTRUMENTS
    // =======================================================================

    // 1. Warm Felt Upright Piano (3 partials + dynamic hammer filter)
    feltPiano(freq, t, dur = 1.1, vel = 0.08, pan = 0) {
      if (!freq || !this.ctx) return;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(Math.min(3400, freq * 5.2), t);
      filter.frequency.exponentialRampToValueAtTime(Math.max(380, freq * 1.65), t + dur * 0.85);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(vel, t + 0.012);
      env.gain.exponentialRampToValueAtTime(vel * 0.42, t + 0.18);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      const o1 = this.ctx.createOscillator();
      o1.type = "triangle";
      o1.frequency.setValueAtTime(freq, t);

      const o2 = this.ctx.createOscillator();
      o2.type = "sine";
      o2.frequency.setValueAtTime(freq * 2, t);
      o2.detune.setValueAtTime(3.5, t);
      const g2 = this.ctx.createGain();
      g2.gain.value = 0.28;

      const o3 = this.ctx.createOscillator();
      o3.type = "sine";
      o3.frequency.setValueAtTime(freq * 3, t);
      const g3 = this.ctx.createGain();
      g3.gain.value = 0.07;

      o1.connect(filter);
      o2.connect(g2); g2.connect(filter);
      o3.connect(g3); g3.connect(filter);
      filter.connect(env);
      this._connectVoice(env, pan, 0.46);

      o1.start(t); o2.start(t); o3.start(t);
      const stopT = t + dur + 0.04;
      o1.stop(stopT); o2.stop(stopT); o3.stop(stopT);
    }

    // 2. Fingerpicked Acoustic Guitar (Everlasting Summer warmth!)
    acousticGuitar(freq, t, dur = 0.95, vel = 0.068, pan = -0.18) {
      if (!freq || !this.ctx) return;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(Math.min(3800, freq * 6.5), t);
      filter.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.8), t + dur * 0.7);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(vel, t + 0.007);
      env.gain.exponentialRampToValueAtTime(vel * 0.36, t + 0.14);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      const o1 = this.ctx.createOscillator();
      o1.type = "triangle";
      o1.frequency.setValueAtTime(freq, t);

      const o2 = this.ctx.createOscillator();
      o2.type = "sawtooth";
      o2.frequency.setValueAtTime(freq, t);
      const g2 = this.ctx.createGain();
      g2.gain.setValueAtTime(0.22, t);
      g2.gain.exponentialRampToValueAtTime(0.02, t + 0.16);

      o1.connect(filter);
      o2.connect(g2); g2.connect(filter);
      filter.connect(env);
      this._connectVoice(env, pan, 0.42);

      o1.start(t); o2.start(t);
      o1.stop(t + dur + 0.03); o2.stop(t + dur + 0.03);
    }

    strumGuitar(midiNotes, t, dur = 1.0, vel = 0.045, pan = -0.22) {
      midiNotes.forEach((m, idx) => {
        this.acousticGuitar(mtof(m), t + idx * 0.018, dur, vel * (idx === 0 ? 1.15 : 0.85), pan);
      });
    }

    // 3. Warm Chamber Strings / Cello-Viola Pad
    warmStrings(midiNotes, t, dur = 1.8, vel = 0.028) {
      if (!this.ctx) return;
      midiNotes.forEach((m, i) => {
        const freq = mtof(m);
        if (!freq) return;
        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(920, t);

        const env = this.ctx.createGain();
        env.gain.setValueAtTime(0.0001, t);
        env.gain.linearRampToValueAtTime(vel, t + Math.min(0.42, dur * 0.35));
        env.gain.setValueAtTime(vel * 0.88, t + dur * 0.72);
        env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

        const oA = this.ctx.createOscillator();
        const oB = this.ctx.createOscillator();
        oA.type = "sawtooth";
        oB.type = "sawtooth";
        oA.frequency.setValueAtTime(freq, t);
        oB.frequency.setValueAtTime(freq, t);
        oA.detune.setValueAtTime(-6.5, t);
        oB.detune.setValueAtTime(6.5, t);

        oA.connect(filter);
        oB.connect(filter);
        filter.connect(env);
        this._connectVoice(env, (i % 2 === 0 ? -1 : 1) * 0.32, 0.62);

        oA.start(t); oB.start(t);
        oA.stop(t + dur + 0.05); oB.stop(t + dur + 0.05);
      });
    }

    // 4. Musette Bandoneon / Poltava Accordion (Warm wooden reed ensemble)
    bandoneon(freq, t, dur = 0.45, vel = 0.048, pan = 0.15) {
      if (!freq || !this.ctx) return;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(Math.min(1800, freq * 2.4), t);
      filter.Q.value = 1.15;

      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(1950, t);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(vel, t + 0.032);
      env.gain.setValueAtTime(vel * 0.82, t + dur * 0.75);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      const o1 = this.ctx.createOscillator();
      const o2 = this.ctx.createOscillator();
      o1.type = "sawtooth";
      o2.type = "triangle";
      o1.frequency.setValueAtTime(freq, t);
      o2.frequency.setValueAtTime(freq, t);
      o1.detune.setValueAtTime(4.5, t);
      o2.detune.setValueAtTime(-4.5, t);

      o1.connect(filter);
      o2.connect(lp);
      filter.connect(lp);
      lp.connect(env);
      this._connectVoice(env, pan, 0.44);

      o1.start(t); o2.start(t);
      o1.stop(t + dur + 0.04); o2.stop(t + dur + 0.04);
    }

    // 5. Crystalline Celesta / Monastery Chime Bell
    celestaBell(freq, t, dur = 1.15, vel = 0.045, pan = 0.25) {
      if (!freq || !this.ctx) return;
      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(vel, t + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      const o1 = this.ctx.createOscillator();
      o1.type = "sine";
      o1.frequency.setValueAtTime(freq, t);

      const o2 = this.ctx.createOscillator();
      o2.type = "sine";
      o2.frequency.setValueAtTime(freq * 2.756, t);
      const g2 = this.ctx.createGain();
      g2.gain.setValueAtTime(0.18, t);
      g2.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.35);

      o1.connect(env);
      o2.connect(g2); g2.connect(env);
      this._connectVoice(env, pan, 0.65);

      o1.start(t); o2.start(t);
      o1.stop(t + dur + 0.03); o2.stop(t + dur + 0.03);
    }

    // 6. Plucked Upright Double Bass
    uprightBass(freq, t, dur = 0.48, vel = 0.095) {
      if (!freq || !this.ctx) return;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(520, t);
      filter.frequency.exponentialRampToValueAtTime(190, t + dur * 0.8);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(vel, t + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      const o1 = this.ctx.createOscillator();
      o1.type = "triangle";
      o1.frequency.setValueAtTime(freq, t);

      const o2 = this.ctx.createOscillator();
      o2.type = "sine";
      o2.frequency.setValueAtTime(freq * 2, t);
      const g2 = this.ctx.createGain();
      g2.gain.value = 0.35;

      o1.connect(filter);
      o2.connect(g2); g2.connect(filter);
      filter.connect(env);
      this._connectVoice(env, 0, 0.16);

      o1.start(t); o2.start(t);
      o1.stop(t + dur + 0.03); o2.stop(t + dur + 0.03);
    }

    // 7. Brushed Jazz Percussion & Soft Kick
    brushPerc(kind, t, vel = 0.035) {
      if (!this.ctx || !this.noiseBuffer) return;
      if (kind === "kick") {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(118, t);
        osc.frequency.exponentialRampToValueAtTime(44, t + 0.14);
        g.gain.setValueAtTime(vel * 1.6, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        osc.connect(g);
        this._connectVoice(g, 0, 0.1);
        osc.start(t);
        osc.stop(t + 0.2);
        return;
      }

      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();

      if (kind === "brush") {
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1900, t);
        filter.Q.value = 0.9;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vel, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.19);
        src.connect(filter); filter.connect(g);
        this._connectVoice(g, -0.12, 0.25);
        src.start(t, Math.random() * 0.4, 0.22);
      } else if (kind === "ride") {
        filter.type = "highpass";
        filter.frequency.setValueAtTime(5200, t);
        g.gain.setValueAtTime(vel * 0.65, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
        src.connect(filter); filter.connect(g);
        this._connectVoice(g, 0.22, 0.2);
        src.start(t, Math.random() * 0.5, 0.11);
      } else if (kind === "crackle") {
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(2800, t);
        g.gain.setValueAtTime(vel * 0.28, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.012);
        src.connect(filter); filter.connect(g);
        this._connectVoice(g, (Math.random() - 0.5) * 0.5, 0.05);
        src.start(t, Math.random() * 0.8, 0.015);
      }
    }

    // =======================================================================
    // SOUND EFFECTS (Upgraded Organic Foley & Musical Chimes)
    // =======================================================================
    playTone(freq, duration = 0.25, type = "triangle", gainVal = 0.045, attack = 0.015) {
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
      this._connectVoice(g, 0, 0.15, true);
      osc.start(t);
      osc.stop(t + duration + 0.02);
    }

    sfxTick() {
      if (!this.enabled || !this.ctx) return;
      // Subtle soft typewriter / fountain-pen tick
      this.playTone(680 + Math.random() * 90, 0.022, "sine", 0.009, 0.003);
    }

    sfxChoice() {
      this.init();
      if (!this.enabled || !this.ctx) return;
      const t = this.ctx.currentTime;
      this.feltPiano(mtof(N.A4), t, 0.35, 0.06, -0.1);
      this.feltPiano(mtof(N.E5), t + 0.065, 0.45, 0.065, 0.1);
    }

    sfxHeart() {
      this.init();
      if (!this.enabled || !this.ctx) return;
      const t = this.ctx.currentTime;
      [N.C5, N.E5, N.G5, N.B5, N.C6].forEach((m, i) => {
        this.celestaBell(mtof(m), t + i * 0.065, 0.75, 0.048, (i - 2) * 0.15);
      });
    }

    sfxStamp() {
      this.init();
      if (!this.enabled || !this.ctx) return;
      const t = this.ctx.currentTime;
      this.brushPerc("kick", t, 0.09);
      this.playTone(78, 0.16, "triangle", 0.09, 0.004);
    }

    sfxGeiger() {
      this.init();
      if (!this.enabled || !this.ctx) return;
      const t = this.ctx.currentTime;
      for (let i = 0; i < 6; i++) {
        const dt = i * 0.048 + Math.random() * 0.03;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(1500 + Math.random() * 900, t + dt);
        g.gain.setValueAtTime(0.018, t + dt);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dt + 0.014);
        osc.connect(g);
        this._connectVoice(g, 0, 0.08, true);
        osc.start(t + dt);
        osc.stop(t + dt + 0.018);
      }
    }

    // =======================================================================
    // SAMPLE-ACCURATE STEP SCHEDULER FOR ALL 9 COMPOSITIONS
    // =======================================================================
    _scheduleStep(mood, stepIdx, t) {
      const cfg = COMPOSITIONS[mood] || COMPOSITIONS.lab;
      const s = stepIdx % cfg.length;

      if (mood === "summer") {
        const bar = Math.floor(s / 4);
        const sub = s % 4;
        const chord = cfg.chords[bar];
        // Fingerpicked acoustic guitar on every step!
        const noteMidi = chord[cfg.arpPattern[sub]];
        this.acousticGuitar(mtof(noteMidi), t, cfg.stepSec * 2.8, sub === 0 ? 0.072 : 0.052, -0.22);
        // Warm cello root + fifth pad on bar start (stronger in Section B)
        if (sub === 0) {
          this.uprightBass(mtof(chord[0] - 12), t, cfg.stepSec * 3.8, 0.058);
          if (s >= 32 || bar % 2 === 0) {
            this.warmStrings([chord[0], chord[2], chord[3]], t, cfg.stepSec * 4.1, s >= 32 ? 0.026 : 0.016);
          }
        }
        // Wistful Felt Piano Melody
        const mel = cfg.pianoMelody[s];
        if (mel) {
          this.feltPiano(mtof(mel), t, cfg.stepSec * 3.4, s >= 32 ? 0.082 : 0.066, 0.2);
          if (s >= 32 && sub === 0) {
            this.celestaBell(mtof(mel + 12), t, cfg.stepSec * 2.5, 0.02, 0.35);
          }
        }
        return;
      }

      if (mood === "lab") {
        const bar = Math.floor(s / 4);
        const sub = s % 4;
        const chord = cfg.chords[bar];
        const arpIdx = [0, 2, 3, 4][sub];
        this.feltPiano(mtof(chord[arpIdx]), t, cfg.stepSec * 2.6, sub === 0 ? 0.058 : 0.042, -0.15);
        if (sub === 0) {
          this.warmStrings([chord[0], chord[1], chord[3]], t, cfg.stepSec * 4.0, s >= 32 ? 0.026 : 0.018);
        }
        const mel = cfg.melody[s];
        if (mel) {
          this.feltPiano(mtof(mel), t, cfg.stepSec * 3.2, 0.072, 0.22);
          this.celestaBell(mtof(mel), t + 0.005, cfg.stepSec * 2.8, 0.028, 0.32);
        }
        return;
      }

      if (mood === "tender") {
        // 3/4 Ukrainian Waltz ("Ніч яка місячна")
        const bar = Math.floor(s / 3);
        const beat = s % 3;
        const chord = cfg.waltzChords[bar];
        if (beat === 0) {
          this.uprightBass(mtof(chord[0]), t, cfg.stepSec * 2.6, 0.072);
          if (bar >= 8) {
            this.warmStrings([chord[1], chord[2], chord[3]], t, cfg.stepSec * 3.0, 0.024);
          }
        } else {
          this.strumGuitar([chord[1], chord[2], chord[3]], t, cfg.stepSec * 1.4, 0.036, -0.25);
        }
        const mel = cfg.melody[s];
        if (mel) {
          this.feltPiano(mtof(mel), t, cfg.stepSec * 2.6, 0.082, 0.16);
          if (bar >= 4) {
            this.warmStrings([mel], t, cfg.stepSec * 2.2, 0.022);
          }
        }
        return;
      }

      if (mood === "jazz") {
        const bar = Math.floor(s / 4);
        const sub = s % 4;
        const chord = cfg.chords[bar];
        // Walking Upright Bass on beats 1 & 3 (sub 0 & 2)
        if (sub % 2 === 0) {
          const bNote = cfg.walkingBass[Math.floor(s / 2) % cfg.walkingBass.length];
          this.uprightBass(mtof(bNote), t, cfg.stepSec * 1.95, 0.095);
          this.brushPerc("ride", t, 0.032);
        } else if (sub === 3) {
          // Swung "ding-a-ding" ride skip beat!
          this.brushPerc("ride", t, 0.024);
        }
        // Brushed Snare on backbeat (sub 2)
        if (sub === 2) {
          this.brushPerc("brush", t, 0.034);
        }
        // Syncopated Jazz Piano Comping
        if (sub === 0 || (sub === 3 && bar % 2 === 0)) {
          chord.forEach((m, idx) => {
            this.feltPiano(mtof(m), t + idx * 0.008, cfg.stepSec * 1.8, 0.036, -0.25);
          });
        }
        // Subtle 78-RPM X-ray record warmth
        if (Math.random() < 0.28) this.brushPerc("crackle", t, 0.022);
        // Smooth Clarinet / Muted Horn Melody
        const mel = cfg.hornMelody[s];
        if (mel) {
          this.bandoneon(mtof(mel), t, cfg.stepSec * 1.85, 0.046, 0.22);
        }
        return;
      }

      if (mood === "tango") {
        const bar = Math.floor(s / 4);
        const sub = s % 4;
        const chord = cfg.chords[bar];
        // Habanera / Marcato Tango Bass & Staccato Piano
        if (sub === 0 || sub === 3) {
          this.uprightBass(mtof(chord[0] - 12), t, cfg.stepSec * 1.5, 0.095);
          this.brushPerc("kick", t, sub === 0 ? 0.038 : 0.022);
        }
        if (sub === 0 || sub === 2) {
          chord.slice(1).forEach((m) => this.feltPiano(mtof(m), t, cfg.stepSec * 0.85, 0.044, -0.22));
        }
        if (s >= 32 && sub === 0) {
          this.warmStrings([chord[1], chord[2], chord[3] + 12], t, cfg.stepSec * 3.8, 0.026);
        }
        const mel = cfg.melody[s];
        if (mel) {
          this.bandoneon(mtof(mel), t, cfg.stepSec * 1.9, 0.056, 0.2);
        }
        return;
      }

      if (mood === "comedy") {
        const bar = Math.floor(s / 4);
        const sub = s % 4;
        const chord = cfg.chords[bar];
        // Bouncy Poltava Oom-Pah Bass + Guitar Offbeats
        if (sub === 0) {
          this.uprightBass(mtof(chord[0] - 12), t, cfg.stepSec * 1.4, 0.088);
          this.brushPerc("kick", t, 0.03);
        } else if (sub === 2) {
          this.uprightBass(mtof(chord[1] - 12), t, cfg.stepSec * 1.4, 0.075);
        } else {
          this.strumGuitar(chord.slice(1), t, cfg.stepSec * 0.9, 0.035, -0.22);
          this.brushPerc("brush", t, 0.022);
        }
        const mel = cfg.melody[s];
        if (mel) {
          this.bandoneon(mtof(mel), t, cfg.stepSec * 1.55, 0.048, 0.18);
          if (s % 4 === 0) this.feltPiano(mtof(mel), t, cfg.stepSec * 1.2, 0.038, 0.28);
        }
        return;
      }

      if (mood === "carol") {
        // Leontovych's Shchedryk (8 bars of 6 steps = 48 steps)
        const bar = Math.floor(s / 6);
        const sub = s % 6;
        const ost = cfg.ostinato[s];
        if (ost) {
          this.celestaBell(mtof(ost), t, cfg.stepSec * 2.4, 0.052, 0.22);
          this.feltPiano(mtof(ost), t, cfg.stepSec * 2.0, 0.054, -0.14);
        }
        if (sub === 0) {
          this.uprightBass(mtof(cfg.bassLine[bar]), t, cfg.stepSec * 5.8, 0.082);
          this.warmStrings(cfg.counterChords[bar], t, cfg.stepSec * 6.0, bar >= 4 ? 0.03 : 0.02);
        }
        return;
      }

      if (mood === "mystery") {
        const bar = Math.floor(s / 6);
        const sub = s % 6;
        const drone = cfg.drones[bar];
        if (sub === 0) {
          this.warmStrings(drone, t, cfg.stepSec * 6.2, 0.028);
          this.uprightBass(mtof(drone[0]), t, cfg.stepSec * 5.5, 0.068);
        }
        if (sub === 3) {
          this.acousticGuitar(mtof(drone[2] + 12), t, cfg.stepSec * 3.0, 0.042, -0.25);
        }
        const ch = cfg.chimes[s];
        if (ch) {
          this.celestaBell(mtof(ch), t, cfg.stepSec * 4.2, 0.042, 0.28);
        }
        return;
      }

      if (mood === "crisis") {
        const bar = Math.floor(s / 8);
        const sub = s % 8;
        const chord = cfg.chords[bar];
        const bNote = cfg.ostinatoBass[sub];
        this.uprightBass(mtof(bNote), t, cfg.stepSec * 1.35, 0.085);
        if (sub === 0 || sub === 3 || sub === 6) {
          this.feltPiano(mtof(bNote + 12), t, cfg.stepSec * 1.2, 0.048, -0.2);
        }
        if (sub === 0) {
          this.brushPerc("kick", t, 0.052);
          this.warmStrings(chord, t, cfg.stepSec * 7.5, 0.026);
        }
        const mel = cfg.melody[s];
        if (mel) {
          this.feltPiano(mtof(mel), t, cfg.stepSec * 2.2, 0.068, 0.2);
          if (s >= 32) this.bandoneon(mtof(mel), t, cfg.stepSec * 1.9, 0.036, 0.12);
        }
      }
    }

    setVolume(val) {
      this.volume = Math.max(0, Math.min(1, val));
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
      }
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
      if (this.schedulerTimer) {
        clearInterval(this.schedulerTimer);
        this.schedulerTimer = null;
      }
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
      const resolved = COMPOSITIONS[mood] ? mood : "lab";
      if (this.currentMood === resolved && this.schedulerTimer) return;
      this.currentMood = resolved;
      this.stopMusic();
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;

      // Smooth fade-in on musicBus to prevent any click on mood transitions
      const now = this.ctx.currentTime;
      this.musicBus.gain.cancelScheduledValues(now);
      this.musicBus.gain.setValueAtTime(0.22, now);
      this.musicBus.gain.linearRampToValueAtTime(0.92, now + 0.45);

      this.step = 0;
      this.nextNoteTime = now + 0.05;
      const cfg = COMPOSITIONS[resolved];

      this.schedulerTimer = setInterval(() => {
        if (!this.enabled || !this.ctx || this.ctx.state !== "running") return;
        const horizon = this.ctx.currentTime + 0.14;
        while (this.nextNoteTime < horizon) {
          const swingOffset =
            cfg.swing && this.step % 2 === 1 ? cfg.stepSec * cfg.swing : 0;
          this._scheduleStep(resolved, this.step, this.nextNoteTime + swingOffset);
          this.nextNoteTime += cfg.stepSec;
          this.step++;
        }
      }, 25);
    }
  }

  window.TRACK_META = TRACK_META;
  window.audio = new SharashkaAudio();
})();
