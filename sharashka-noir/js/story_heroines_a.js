// =============================================================================
// OBJECT-404: My Nuclear Bimba Can't Be This Cute!
// story_heroines_a.js — Major Valeria Voronova (Ch.1–6), Dr. Sofiya Vyshnevska (Ch.1–6),
//                       & Dissident / 312th Battalion Stove Chronicles (Ostap & Chumak Ch.1–6)
// =============================================================================

Object.assign(window.STORY_SCENES, {
  // ===========================================================================
  // 1. MAJOR VALERIA VORONOVA — COMMANDING NKVD TSUNDERE IN POWER (6 CHAPTERS)
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // VALERIA CHAPTER 1: Le Sabre et la Rose, Bremsstrahlung & The Stove Ashes
  // ---------------------------------------------------------------------------
  valeria_ch_1: {
    bg: "office",
    music: "tango",
    clearStage: true,
    note: "sharashka_system",
    lines: [
      {
        protagMood: "Aristocratic Calm",
        text: "Major Valeria Voronova's office occupies what used to be the Abbot's consistory chamber of St. Nicholas Monastery—a study in Gothic stone ribs, crimson-fringed banners, and enough polished oak to panel a battleship."
      },
      {
        text: "Whenever an inmate is summoned here after supper, dormitory betting pools immediately open at three-to-one odds between 'extra soap ration' and 'twenty-five years of counting frostbitten larches in Magadan.'"
      },
      {
        sfx: "stamp",
        stage: {
          center: { char: "valeria", mood: "Imperious Focus", emote: "📋" }
        },
        text: "I knock twice, enter with the unhurried posture my late mother insisted upon at Kyiv dinner tables, and find our twenty-six-year-old NKVD Combine Security Chief hunched furiously over a fortress of red-ribboned binders."
      },
      {
        speaker: "bolbochan",
        protagMood: "Polite Irony",
        text: "\"Prisoner-Designer #0404-Kyiv reporting as ordered, Comrade Major. Should I leave my slide rule at the door, or is mathematical calculation still legal after nine o'clock?\""
      },
      {
        speaker: "valeria",
        music: "comedy",
        shake: true,
        stage: {
          center: { char: "valeria", mood: "Startled Jolt", emote: "❗" }
        },
        text: "\"GAH—! Do NOT materialize silently like a bourgeois phantom, Bolbochan! Knock louder! Use proletarian knuckles!\""
      },
      {
        text: "In her haste to sit bolt upright, Valeria's elbow clips a towering black dossier stenciled **EXECUTION & TRIBUNAL PROTOCOLS — CATEGORY I**. It slides off the green baize blotter and hits the parquet floor with a theatrical *thwack*."
      },
      {
        text: "Left completely naked in the pool of amber desk-lamp light is a dog-eared Parisian paperback printed on cream paper: ***Le Sabre et la Rose***, featuring an embossed gold-foil illustration of a dashing French hussar sweeping a scandalously corseted countess off a balcony."
      },
      {
        protagMood: "Deadpan Literary Critic",
        protagEmote: "🧐",
        text: "Between pages two hundred and fourteen and two hundred and fifteen rests a pressed Ural snowdrop bookmark. For two glorious seconds, the only sound in the office is the cast-iron stove crackling in sympathetic embarrassment."
      },
      {
        speaker: "valeria",
        flash: "rgba(255,107,122,0.45)",
        stage: {
          center: { char: "valeria", mood: "Crimson Panic", emote: "😳" }
        },
        text: "\"CONFISCATED! That is—that is Class-Four Cosmopolitan Ideological Contraband seized from the Moscow courier train! I am conducting a—a line-by-line forensic lexical audit for embedded Abwehr micro-ciphers!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Velvet Deadpan",
        text: "\"Of course, Comrade Major. Chapter Eleven—where Chevalier Gaston scale-climbs the rose trellis in riding boots to kiss Madame de Varennes—has long been notorious among German cryptographers.\""
      },
      {
        speaker: "valeria",
        sfx: "stamp",
        stage: {
          center: { char: "valeria", mood: "Furious Blush", emote: "💢" }
        },
        text: "\"HOW DO YOU EVEN KNOW CHAPTER ELEVEN?! Silence! One smirk out of that counter-revolutionary mustache and you'll be auditing permafrost thickness with a pickaxe! Sit down!\""
      },
      {
        music: "tango",
        text: "She shoves *Le Sabre et la Rose* into her top drawer so fast the brass handle rattles. Yet before the drawer slides shut, my eye catches something resting beside her spare Nagant cartridges."
      },
      {
        text: "It is a small silver photograph frame laid face-up: a tall Red Army artillery colonel from the early thirties, wearing collar tabs from before the Great Terror, with Valeria's exact fierce eyebrows and a ten-year-old girl perched proudly on his boot."
      },
      {
        speaker: "valeria",
        music: "tender",
        stage: {
          center: { char: "valeria", mood: "Guarded Quiet", emote: "" }
        },
        text: "\"...Stop looking with physics-professor X-ray eyes, Bolbochan. Everyone in this monastery has ghosts in a drawer. Colonel Mikhail Voronov, 4th Heavy Artillery Division. Arrested June thirty-seven on Tukhachevsky's fabricated roster. Rehabilitated posthumously—never.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Respect",
        text: "\"Then your Moscow superiors watch your signature blocks twice as hungrily as they watch my equations. A daughter of thirty-seven guarding prisoners of thirty-eight. Soviet dialectics truly adores symmetry.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Defiant Pride", emote: "😤" }
        },
        text: "\"Which is precisely why I called you here! Look at this quarterly telemetry dispatch for Bimba-1. Moscow's First Chief Directorate wants my countersignature on your *bremsstrahlung* shielding ratios and heavy-water criticality moderation curves by dawn.\""
      },
      {
        text: "Beside her inkwell sits Walter Heitler's *Quantum Theory of Radiation*—propped open with a bayonet scabbard, covered in neat red-pencil margin notes written in Valeria's cramped midnight hand. Half the Greek gammas are drawn upside down, yet she has stubbornly worked through twelve pages of calculus alone."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Stubborn Embarrassment", emote: "💧" }
        },
        text: "\"Don't you dare laugh! My father taught me spherical trigonometry for artillery ranging before I turned fourteen, not relativistic electron-braking! I refuse to sign my name to a single page Moscow could later call 'sabotage through technical negligence'! Explain it—plainly!\""
      },
      {
        speaker: "bolbochan",
        music: "lab",
        protagMood: "Gentleman Tutor",
        text: "\"Gladly. Imagine Chevalier Gaston galloping at full tilt across a cobblestone courtyard toward Madame's balcony. If a sentry forces his stallion to swerve sharply around a fountain, he loses kinetic energy—and throws off sparks from his horseshoes. Those sparks, in high-energy electrons swerving past heavy nuclei, are *bremsstrahlung*: braking radiation.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Reluctantly Fascinated", emote: "✨" }
        },
        text: "\"...Hmph. And criticality moderation inside the cylindrical Bimba-1 tank? Why does slowing neutrons down make them *more* likely to sustain resonance instead of less?\""
      },
      {
        speaker: "bolbochan",
        text: "\"Because a hussar galloping past a lady at sixty versts an hour can barely tip his shako, whereas a gentleman strolling slowly through the heavy-water garden is captured effortlessly. Moderator nuclei cushion the fast neutrons down to thermal promenade speed.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Scarlet Ears", emote: "😳" }
        },
        text: "\"MUST EVERY PARTICLE IN YOUR UNIVERSE BEHAVE LIKE A FRENCH CAVALRYMAN?! ...Wait. Let me write that down—without the balcony part! Thermal cross-section increases inversely with velocity... Ha! Take that, Moscow Directorate!\""
      },
      {
        music: "tender",
        protagMood: "Observant Warmth",
        text: "As I step beside the cast-iron corner stove to toss a birch billet onto the embers for her, a curled ribbon of charred grey tissue paper catches on the brass grate—standard NKVD internal informant stationery."
      },
      {
        text: "Only two blackened lines remain legible above the orange coals: *'...report that Prisoner #0404-Kyiv (Bolbochan, P.M.) exhibited aristocratic contempt during morning soup and expressed doubts regarding glorious turbine quotas—'* Major Voronova didn't file it in my dossier. She fed it straight to her stove."
      }
    ],
    choicePrompt: "How do you respond after catching both her secret novel and the burned denunciation?",
    choices: [
      {
        label: "Bow gallantly and thank her in flawless Parisian French—while casually praising how warmly 'cheap grey paper' heats her office.",
        tag: "Romantic Banter + Valeria 💗",
        effects: { affection: { valeria: 9 }, suspicion: -5, bimba: 4 },
        next: "valeria_ch_1_a"
      },
      {
        label: "Offer to hold private ten-minute physics briefings every Tuesday so no Moscow Academician can ever intimidate her signature.",
        tag: "Scientific Alliance + Core ☢️",
        effects: { affection: { valeria: 7 }, bimba: 7, suspicion: -3 },
        next: "valeria_ch_1_b"
      },
      {
        label: "Salute the drawer holding Colonel Voronov's photograph with quiet sincerity: \"Your father raised an officer who knows honor from slander.\"",
        tag: "Deep Respect + Valeria 💗",
        effects: { affection: { valeria: 10 }, suspicion: -4 },
        next: "valeria_ch_1_c"
      }
    ]
  },

  valeria_ch_1_a: {
    bg: "office",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Chevalier of Kyiv",
        protagEmote: "🌹",
        text: "\"*Merci infiniment, Madame la Commandante.* One rarely encounters such refined taste in nineteenth-century prose—or such admirable efficiency in using slanderous grey tissue paper as kindling.\""
      },
      {
        speaker: "valeria",
        flash: "rgba(255,107,122,0.4)",
        stage: {
          center: { char: "valeria", mood: "Steam Coming Off Ears", emote: "😳" }
        },
        text: "\"I—I BURNED THAT SLIP BECAUSE THE SNITCH SPELLED 'THERMODYNAMICS' WITH THREE YERS AND INSULTED MY INTELLIGENCE! Do NOT flatter yourself in foreign tongues, Prisoner Bolbochan!\""
      },
      {
        speaker: "bolbochan",
        text: "\"Naturally, Comrade Major. Orthography is the last bastion of civilization. Should the informant try again, tell him 'enthalpy' takes a theta in Greek.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Fighting a Smile", emote: "💢" }
        },
        text: "\"Insufferable! Completely incorrigible! If you weren't the only brain within five hundred kilometers who can balance Bimba-1's flux equations, I'd make you copy the entire Criminal Code in Old Church Slavonic!\""
      },
      {
        text: "Despite the ferocious bark, she hastily straightens her crimson collar tabs in the brass samovar's reflection—checking, very subtly, whether her silver-blonde braids are neat."
      }
    ],
    next: "valeria_ch_1_end"
  },

  valeria_ch_1_b: {
    bg: "office",
    music: "tango",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Strategic Ally",
        text: "\"Let us strike a gentlemen's pact, Comrade Major. Leave Heitler's textbook on the corner of your blotter whenever Moscow sends an audit questionnaire. Ten minutes with chalk and coffee, and you will spot a fraudulent equation faster than half the Academy.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Caught Off Guard", emote: "✨" }
        },
        text: "\"You... would actually teach your own jailer real theoretical physics? Most Academicians treat security officers like trained guard dogs who only understand rubber stamps.\""
      },
      {
        speaker: "bolbochan",
        text: "\"A guard who understands neutron moderation won't panic when a valve hisses—and evidently already knows the difference between real science and an informant's garbage in the stove grate.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Averted Gaze", emote: "😳" }
        },
        text: "\"Hmph! That denunciation lacked corroborating witnesses under Paragraph Seven, nothing more! ...Tuesday evenings at twenty-one hundred hours. And bring sharp chalk—I despise squeaky blackboards!\""
      },
      {
        text: "She underlines my equation twice with her red pencil, looking fiercely proud that the Greek gammas now face the proper direction."
      }
    ],
    next: "valeria_ch_1_end"
  },

  valeria_ch_1_c: {
    bg: "office",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Solemn Gentleman",
        text: "I draw my heels together—not in the hunched slouch expected of Gulag convicts, but in the crisp, old-school Kyiv cadet nod—and incline my head toward her closed desk drawer."
      },
      {
        speaker: "bolbochan",
        text: "\"My father Mykola drove express locomotives out of Kyiv for forty years before they shipped him to Kolyma for speaking plain truth. Colonel Voronov raised an officer who still knows honor from basement slander. Thank you for the clean air in this room, Valeria Mikhailovna.\""
      },
      {
        speaker: "valeria",
        sfx: "heart",
        stage: {
          center: { char: "valeria", mood: "Wide-Eyed Stillness", emote: "💗" }
        },
        text: "\"...Nobody inside this uniform has called me by my patronymic without reading it off a reprimand sheet in six years.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Flustered Recovery", emote: "😳" }
        },
        text: "\"A-Ahem! That is *Comrade Major* during duty hours, #0404! And stop poking around my stove before you get soot on your jacket—Dr. Vyshnevska will scold me if you return to the lab looking like a chimney sweep!\""
      },
      {
        text: "Her voice softens despite every effort to keep its iron edge, her fingers lingering over the drawer knob where her father's portrait rests."
      }
    ],
    next: "valeria_ch_1_end"
  },

  valeria_ch_1_end: {
    bg: "office",
    music: "tango",
    lines: [
      {
        speaker: "valeria",
        sfx: "stamp",
        stage: {
          center: { char: "valeria", mood: "Official Composure", emote: "📋" }
        },
        text: "\"Your night-corridor pass is stamped! Dismissed to quarters, Chief Designer! Keep Bimba-1's moderation curve clean—and if a single word about nineteenth-century French cavalry leaves this room—\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Wry Smile",
        text: "\"—I shall personally volunteer to measure snowdrifts in Franz Josef Land. Good night, Comrade Major.\""
      },
      {
        clearStage: true,
        text: "As I pull the heavy oak door shut behind me, I hear the unmistakable whisper of a desk drawer sliding back open—and the soft turn of cream-colored Parisian pages resuming at Chapter Twelve."
      },
      {
        protagMood: "Thoughtful Strategist",
        text: "Beneath the crimson NKVD epaulets and the barking threats beats the terrified, stubbornly decent heart of a girl trying to outrun 1937. Combine-404 just became considerably more interesting."
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // VALERIA CHAPTER 2: Midnight Snow, File #0404-Kyiv & The Rebellious Samovar
  // ---------------------------------------------------------------------------
  valeria_ch_2: {
    bg: "office",
    music: "tender",
    clearStage: true,
    note: "holodomor_kyiv",
    lines: [
      {
        protagMood: "Snow-Dusted Quiet",
        text: "Ural blizzards do not merely fall on Object-404; they lay siege to the seventeenth-century monastery walls like white artillery, howling through the belfry arches long past midnight."
      },
      {
        text: "Carrying the signed late-shift heavy-water log from `Bimba-1`, I climb the spiral stone stair to Major Voronova's office. Light glows golden beneath her oak door, accompanied by an ominous metallic *hiss-clatter-hiss*."
      },
      {
        stage: {
          center: { char: "valeria", mood: "Unbraided & Off-Guard", emote: "👓" }
        },
        text: "When she calls a distracted *'Enter,'* I freeze half a step across the threshold. For once, the terrifying Iron Major of Object-404 is not wearing her stiff-collared NKVD tunic."
      },
      {
        text: "A dark grey Orenburg goat-down shawl is draped over her white cotton blouse; round horn-rimmed reading spectacles sit low on the bridge of her nose; and her severe dark braid has come half-undone, spilling in soft waves over her left shoulder."
      },
      {
        speaker: "bolbochan",
        protagMood: "Pleasantly Surprised",
        text: "\"Good evening, Comrade Major. Forgive the late intrusion—I appear to have interrupted either state security or a Turgenev heroine.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Startled Scramble", emote: "😳" }
        },
        text: "\"BOLBOCHAN?! It's half-past eleven! Wait—don't look! These spectacles are strictly for squinting at tiny typewriter carbon—and my hair pins bent—stop standing there looking tall!\""
      },
      {
        text: "She snatches off her glasses and tries to slap shut the thick manila folder spread across her blotter—but not before I recognize the faded purple Kyiv Oblast OGPU archive stamps and my own twenty-four-year-old mugshot stapled to the inside cover."
      },
      {
        speaker: "bolbochan",
        protagMood: "Kyiv Melancholy",
        text: "\"File #0404-Kyiv. Careful with the 1933 annexes, Comrade Major—even the paper smells of winter millet and station coal.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Genuine Remorse", emote: "💧" }
        },
        text: "\"...I wasn't hunting for leverage against you, Petro Mykolayovych. Moscow requested updated biographical clearances on all Section Chiefs. I read the Poltava village registrar certificate tucked into the back... about your mother, Hanna Pavlivna, in April thirty-three.\""
      },
      {
        speaker: "bolbochan",
        text: "\"I was twenty, solving Schrödinger wave equations in a freezing Kyiv dormitory three hundred versts away. Letters from the countryside were intercepted at rail cordons. By the time my cousin slipped into the city that autumn with her embroidered collar and a jar of dried sour cherries she'd hidden under the floor for my graduation... the grass had already grown over the unmarked trench.\""
      },
      {
        speaker: "valeria",
        text: "\"And your father Mykola stood up at the Kyiv-Pasazhyrskyi locomotive depot assembly and threw his Party candidate card at the grain-requisition plenipotentiary's boots. Ten years Kolyma camp regime, extended administratively.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Quiet Empathy", emote: "" }
        },
        text: "\"...When they took my father in thirty-seven, my mother burned our family albums in a washbasin so my little brother wouldn't be expelled from school. I know what silence tastes like, Bolbochan. I didn't open this folder to mock it.\""
      },
      {
        music: "comedy",
        shake: true,
        text: "Before I can answer, the heirloom Tula brass samovar on her side table lets out an ear-splitting *WHEEEEE-CLANG!* like a furious teapot possessed by Trotskyist demons, belching scalding vapor straight toward a gilt-framed portrait of Comrade Beria!"
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Samovar Emergency!", emote: "😱" }
        },
        text: "\"AAAH! IT'S GOING CRITICAL! Stand back, it's jammed! Every time the lime scale clogs the crown vent, the brass tap seizes up and tries to assassinate the wall portraits!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Experimental Physicist",
        protagEmote: "🔧",
        text: "\"Allow me, Comrade Major—never fight pressurized two-phase thermodynamics with bare hands. Pass me that brass scabbard and your blotter towel.\""
      },
      {
        text: "Wrapping the thick towel around the scalding collar ring, I tap the calcified steam-relief valve cleanly at forty-five degrees to break the mineral seal, crack the inner charcoal damper to equalize Bernoulli draft pressure, and ease the brass spigot open."
      },
      {
        text: "Instantly, the demonic shriek subsides into a contented, domestic Tula purr, streaming fragrant amber water into her porcelain teapot while Beria's spectacles survive with only mild condensation."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Dazed Admiration", emote: "✨" }
        },
        text: "\"...Three armorers from the motor pool hit that thing with hammers last week and accomplished nothing! How did you do that in nine seconds?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Dry Mustache Bow",
        text: "\"My father drove steam locomotives, Comrade Major. Compared to a 1912 Luhansk freight engine on an icy grade, your grandmother's samovar is a kitten.\""
      },
      {
        speaker: "valeria",
        music: "tender",
        stage: {
          center: { char: "valeria", mood: "Tsundere Hospitality", emote: "😳" }
        },
        text: "\"It—it was my mother's samovar, actually! ...Sit down for five minutes! Your hands are blue from the stairwell draft, and if my Chief Designer catches pleurisy, Moscow will blame my heating budget!\""
      },
      {
        text: "Moving briskly to hide her crimson cheeks, she sets two faceted glass tumblers in silver filigree *podstakanniki* on the desk, pours dark, smoky real Georgian No. 36 loose-leaf tea, and pushes over a tin lid holding two precious white cubes of pre-war lump sugar."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Ferocious Blush", emote: "💢" }
        },
        text: "\"DRINK! That is an operational order! And if you breathe HALF A SYLLABLE to Zaitseva or Gromova that I wear spectacles, unbraid my hair after ten, or gave an inmate real Georgian tea—you will spend April shoveling nickel ore in Norilsk! Understood?!\""
      }
    ],
    choicePrompt: "Over steaming Georgian tea in the snow-hushed office, how do you reply?",
    choices: [
      {
        label: "Clink your silver tea-holder gently against hers: \"To our mothers' heirlooms—and to keeping your hair unbraided whenever you please.\"",
        tag: "Tender Flirtation + Valeria 💗",
        effects: { affection: { valeria: 10 }, suspicion: -4 },
        next: "valeria_ch_2_a"
      },
      {
        label: "Take half a sugar cube and nibble it Kyiv-style (*vprykusku*): \"Norilsk sounds chilly. Tell me about your little brother instead.\"",
        tag: "Warm Trust + Valeria 💗",
        effects: { affection: { valeria: 9 }, suspicion: -5, rubles: 5 },
        next: "valeria_ch_2_b"
      },
      {
        label: "Put her spectacles gently back into her hand: \"Never hide good lenses, Major. Clear sight is the rarest contraband in the USSR.\"",
        tag: "Dissident Wit + Core ☢️",
        effects: { affection: { valeria: 8 }, bimba: 5, suspicion: -3 },
        next: "valeria_ch_2_c"
      }
    ]
  },

  valeria_ch_2_a: {
    bg: "office",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Old-World Charm",
        sfx: "heart",
        text: "I lift my silver *podstakannik* until its rim chimes softly—like a tiny monastery bell—against hers. \"To mothers' samovars and sour-cherry jars. And between us, Valeria Mikhailovna, the Turgenev braid suits you far better than NKVD regulations.\""
      },
      {
        speaker: "valeria",
        flash: "rgba(255,107,122,0.35)",
        stage: {
          center: { char: "valeria", mood: "Hiding Behind Tea Glass", emote: "😳" }
        },
        text: "\"*Cough—!* Too hot! The tea is far too hot! Who authorized you to deploy pre-revolutionary salon compliments against an officer on night watch?!\""
      },
      {
        text: "Yet she consciously stops her hand from reaching up to pin the loose dark curl back behind her ear, letting it rest softly against her grey wool shawl as she sips."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Softened Gaze", emote: "💗" }
        },
        text: "\"...Real Georgian tea really does taste better when someone isn't barking slogans across the table, doesn't it?\""
      }
    ],
    next: "valeria_ch_2_end"
  },

  valeria_ch_2_b: {
    bg: "office",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Warm Listener",
        text: "I snap a sugar lump cleanly in half between my thumb and knuckle, sliding the second piece back toward her saucer while holding mine between my teeth *vprykusku* as hot tea washes over it."
      },
      {
        speaker: "bolbochan",
        text: "\"Norilsk has dreadful tea service, so my lips are sealed. You mentioned a younger brother—where is he this winter?\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Wistful Warmth", emote: "✨" }
        },
        text: "\"Alyosha. Nineteen—lieutenant in a Katyusha rocket battery near Kyiv right now. Every salary ruble I don't spend on shoe polish goes into his field-post parcels... and into keeping my service record spotless so no Special Department reptile touches him.\""
      },
      {
        speaker: "bolbochan",
        text: "\"Near Kyiv... Then tonight I have twice the reason to hope the autumn crossings spare good boys. Drink your tea while it's hot, Valeria.\""
      },
      {
        text: "She nods quietly, picking up the half-cube of sugar I slid back to her, the eternal tension in her shoulders easing by two full inches."
      }
    ],
    next: "valeria_ch_2_end"
  },

  valeria_ch_2_c: {
    bg: "office",
    music: "tango",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gentleman Philosopher",
        text: "I pick up her horn-rimmed spectacles by the bridge, polish a tiny smudge of samovar steam off the left lens with my clean cuff, and place them back into her palm."
      },
      {
        speaker: "bolbochan",
        text: "\"Dr. Vyshnevska wears hers like a crown, and half of Göttingen wore pince-nez. Never apologize for needing sharp optics, Comrade Major—clear eyesight is the rarest contraband in this country.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Reluctant Smile", emote: "👓" }
        },
        text: "\"Careful, Bolbochan—that sounded dangerously like an aphorism Prof. Ostap would scribble on cigarette paper! ...Though they *do* stop my temples from aching at midnight.\""
      },
      {
        text: "After a second's hesitation, she slips the spectacles right back onto her nose—blushing faintly, yet looking disarmingly scholarly and twenty-six instead of sixty."
      }
    ],
    next: "valeria_ch_2_end"
  },

  valeria_ch_2_end: {
    bg: "office",
    music: "tender",
    lines: [
      {
        text: "For fifteen stolen minutes while snow hisses against the Gothic leaded glass, there is neither prisoner nor commandant—only two people from shattered families warming their palms on silver tea-holders while the brass samovar hums."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Quiet Resolve", emote: "📋" }
        },
        text: "\"I'm locking File #0404-Kyiv inside my personal safe tonight, Petro—not the general registry cabinet. When Moscow's winter auditors come snooping in January, they don't need every line of your family's grief on the table.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Grateful Bow",
        text: "\"Thank you, Comrade Major. And tap the crown valve at forty-five degrees before lighting the charcoal tomorrow.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Flustered Bark", emote: "😳" }
        },
        text: "\"OUT! Curfew was twenty minutes ago! Go calculate neutrons before I fine myself for unauthorized tea expenditure!\""
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // VALERIA CHAPTER 3: Black Ice, Nagant Revolvers & "Tactical Balance Drills"
  // ---------------------------------------------------------------------------
  valeria_ch_3: {
    bg: "courtyard",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Freezing Mustache",
        protagEmote: "❄️",
        text: "Bright, knife-sharp Ural sunshine glitters across the fortified courtyard of Object-404, turning every seventeenth-century monastery cobble into an Olympic skating rink polished by kitchen sledges."
      },
      {
        sfx: "stamp",
        stage: {
          center: { char: "valeria", mood: "Commanding Parade Stance", emote: "🔫" }
        },
        text: "Standing atop a packed snowbank in her tailored greatcoat and fur *papakha* cap is Major Valeria Voronova, slapping a leather holster containing her gleaming 1895 Nagant seven-shot service revolver."
      },
      {
        speaker: "valeria",
        text: "\"LISTEN UP, SPECIALIST BOLBOCHAN! Directive 44-B mandates quarterly perimeter emergency orientation for all Category-One Key Brains! Should fascist paratroopers ever land in the Urals, you must know which end of an officer's pistol goes bang—purely so you don't stand in my line of fire!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Deadpan Ballistician",
        text: "\"Fascist paratroopers landing two thousand kilometers behind the front to steal heavy water, Comrade Major? Even Baron Münchhausen riding a cannonball required favorable tailwinds.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Bristling Pride", emote: "💢" }
        },
        text: "\"VIGILANCE KNOWS NO LONGITUDE! Besides, you mocked the 1895 Nagant's gas-seal cylinder-gap velocity at breakfast yesterday—yes, the canteen orderly told me! Watch closely while a Voroshilov First-Class Marksman hits three tin sauerkraut cans at twenty-five paces!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Polite Physics Warning",
        text: "\"Far be it from a mere theoretical physicist to question Chekist marksmanship, Major, yet may I point out two local variables? First, at minus twenty-two Celsius, double-action trigger springs stiffen by fourteen percent.\""
      },
      {
        speaker: "bolbochan",
        text: "\"Second—and far more urgently—you are currently standing in leather-soled officer boots atop four millimeters of supercooled black glaze ice left by Klava's cabbage barrel sled.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Supreme Overconfidence", emote: "😤" }
        },
        text: "\"HA! A State Security officer's center of gravity is anchored in iron proletarian discipline, Bolbochan! Observe proper firing stance: heels forty degrees, right arm extended, shoulder locked—\""
      },
      {
        text: "She thumbs back the Nagant's hammer with dramatic flair, shifts her weight forward onto her front boot heel—and encounters Isaac Newton's First Law of Motion at zero friction."
      },
      {
        shake: true,
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Airborne Panic!!", emote: "😱" }
        },
        text: "\"—WHOA-A-A-AAAH! ICE! TREASONOUS ICE!\""
      },
      {
        text: "Both of her polished boots shoot skyward like synchronized swallows! Fortunately, her discipline holds just enough to toss the uncocked Nagant safely sideways into a deep fluffy snowdrift before gravity claims the rest of Major Voronova!"
      },
      {
        sfx: "heart",
        flash: "rgba(255,255,255,0.65)",
        protagMood: "Reflexive Tango Catch",
        protagEmote: "🕺",
        text: "Lunging two strides across the flagstones, I plant my felt *valenki* boots against a dry mortar seam and catch all fifty-five kilograms of wool greatcoat, silver belt buckle, and panicked NKVD Major squarely around the waist!"
      },
      {
        music: "tango",
        stage: {
          center: { char: "valeria", mood: "Tango Dip Shock", emote: "😳" }
        },
        text: "Momentum spins us half a turn into an immaculate Argentine tango dip—her gloved hands clutching both lapels of my sheepskin jacket for dear life, her fur *papakha* tilted rakishly over one wide crimson eye, three inches below my mustache."
      },
      {
        speaker: "bolbochan",
        protagMood: "Suave Gentleman",
        text: "\"Magnificent form, Comrade Major. Though in Buenos Aires we usually wait until the bandoneón starts before attempting the *corte*.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Short-Circuiting", emote: "💓" }
        },
        text: "\"I—you—put me—don't drop me, the ice is still moving! Why are you surprisingly solid for a man who eats stolovaya barley?!\""
      },
      {
        music: "comedy",
        stage: {
          center: { char: "valeria", mood: "Frozen Horror", emote: "😳" },
          right: { char: "darya", mood: "Carrying Turnip Crates", emote: "💪" }
        },
        text: "*Crunch, crunch, whistle~* Around the bell-tower buttress strolls Sergeant Darya 'Dasha' Gromova, effortlessly balancing two sixty-kilogram wooden crates of frozen turnips on her forearms—and stopping dead in her tracks at the sight of her commanding officer draped across my arm like a romantic operetta poster."
      },
      {
        speaker: "darya",
        text: "\"WHOA! Uh—begging pardon, Comrade Major! Professor Mustache! Didn't realize we were holding ballroom gymnastics by the sauerkraut cans! Ten out of ten on the back-arch, though!\""
      },
      {
        speaker: "valeria",
        shake: true,
        flash: "rgba(255,107,122,0.5)",
        stage: {
          center: { char: "valeria", mood: "Nuclear Bluster", emote: "💢" },
          right: { char: "darya", mood: "Grinning Ear to Ear", emote: "😆" }
        },
        text: "\"TACTICAL DRILL, SERGEANT GROMOVA!!\""
      },
      {
        text: "Noticeably *still* refusing to let go of my coat lapels lest her leather boots betray her again, Valeria barks at a volume audible in Sverdlovsk!"
      },
      {
        speaker: "valeria",
        text: "\"I AM DEMONSTRATING CLASSIFIED NKVD SAMBO COUNTER-GRAPPLING AND CLOSE-QUARTERS CENTER-OF-MASS VERIFICATION ON PRISONER #0404! Notice how completely immobilized his arms are while holding my spine!\""
      },
      {
        speaker: "darya",
        stage: {
          center: { char: "valeria", mood: "Glowing Like Beets", emote: "😳" },
          right: { char: "darya", mood: "Impressed Salute", emote: "🫡" }
        },
        text: "\"Ooh, diabolical technique, Comrade Major! Trapping the enemy's hands right on your waist while staring deeply into his eyes to blind him! Want me to fetch your revolver out of that snowbank before it rusts?\""
      }
    ],
    choicePrompt: "With Valeria still clinging to your lapels on the ice in front of Darya, what do you do?",
    choices: [
      {
        label: "Play along deadpan: \"Brutal technique, Sergeant Gromova—tell the troops I am completely helpless against Major Voronova's embrace.\"",
        tag: "Hilarious Cover + Valeria & Darya 💗",
        effects: { affection: { valeria: 9, darya: 4 }, battalion: 4, suspicion: -4 },
        next: "valeria_ch_3_a"
      },
      {
        label: "Lift Valeria effortlessly off the ice patch onto the dry monastery steps before brushing the snow off her revolver yourself.",
        tag: "Chivalrous Strength + Valeria 💗",
        effects: { affection: { valeria: 10 }, suspicion: -3 },
        next: "valeria_ch_3_b"
      },
      {
        label: "Pick up her Nagant from the drift, account for the cold windage, and shoot all three sauerkraut cans clean off the fence for her.",
        tag: "Colonel Bolbochan Style! 🎖️💗",
        effects: { affection: { valeria: 8, darya: 5 }, battalion: 6, bimba: 3 },
        next: "valeria_ch_3_c"
      }
    ]
  },

  valeria_ch_3_a: {
    bg: "courtyard",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Martyr of Sambo",
        protagEmote: "😌",
        text: "\"Save yourself, Sergeant Gromova. Major Voronova's forty-five-degree lateral hip-lock has completely neutralized my ability to escape. Truly, State Security martial arts know no mercy.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Whispered Hiss", emote: "😳" },
          right: { char: "darya", mood: "Holding Back Laughter", emote: "🤭" }
        },
        text: "\"*(Stop talking and slide me three feet left toward the gravel, you villain, or I'll draft you into kitchen peeling—slowly! My left boot has zero traction!)*\""
      },
      {
        speaker: "darya",
        text: "\"Inspiring stuff, Comrade Major! I'll tell Starshina Chumak the courtyard's secure—carry on grappling!\" Darya trots off toward the root cellar, shoulders shaking with poorly muffled giggles."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Mortified Groan", emote: "🙈" },
          right: null
        },
        text: "\"My career is ashes. By suppertime half the 312th Battalion will think I tango with physicists by the cabbage barrels...\""
      }
    ],
    next: "valeria_ch_3_end"
  },

  valeria_ch_3_b: {
    bg: "courtyard",
    music: "tango",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Chivalrous Lift",
        sfx: "heart",
        text: "Rather than letting her scramble awkwardly across four meters of glaze ice in leather heels, I tighten my arm securely beneath her shoulders and lift her clean off the cobblestones, setting her boots gently onto the sanded granite porch steps."
      },
      {
        speaker: "valeria",
        flash: "rgba(255,107,122,0.4)",
        stage: {
          center: { char: "valeria", mood: "Weightless Shock", emote: "😳" },
          right: { char: "darya", mood: "Approving Whistle", emote: "😗" }
        },
        text: "\"Wha—hey! Put—oh! That was... remarkably steady footing for a theoretician!\""
      },
      {
        speaker: "darya",
        text: "\"Not bad at all, Professor! Clean core lift, zero lumbar wobble! Here's your Nagant out of the drift, Comrade Major—dry as a bone!\" Darya winks broadly and marches off with her turnips."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Straightening Papakha", emote: "💗" },
          right: null
        },
        text: "\"...Thank you, Petro. Had I broken my collarbone on Klava's cabbage ice, Moscow would have sent some brute from Sverdlovsk to replace me within forty-eight hours.\""
      }
    ],
    next: "valeria_ch_3_end"
  },

  valeria_ch_3_c: {
    bg: "courtyard",
    music: "tango",
    lines: [
      {
        text: "Steadying Valeria onto sanded stone first, I retrieve her 1895 Nagant from the powder drift, blow the snowflakes smoothly off the front sight blade, and glance toward Darya."
      },
      {
        speaker: "bolbochan",
        protagMood: "Cadet Marksman",
        text: "\"Before an inmate returns an officer's sidearm under Emergency Directive 44-B, Sergeant, we should verify snow didn't foul the barrel—with Comrade Major's permission, of course.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Blinking Surprise", emote: "😮" },
          right: { char: "darya", mood: "Eager Audience", emote: "🤩" }
        },
        text: "\"You? At twenty-five paces double-action in crosswind? Fine—one miss and you sand the whole courtyard!\""
      },
      {
        shake: true,
        text: "*CRACK! CRACK! CRACK!* Compensating two millimeters high for cold propellant drop—just as an old Poltava uncle once taught me with a rusted carbine—all three tin sauerkraut cans leap spinning off the fence rail into the snow. I flip the Nagant safe and present it grip-first."
      },
      {
        speaker: "darya",
        text: "\"HOLY MOTHER OF POLTAVA! Three cans, three shots, one hand in pocket! Remind me never to steal Professor Mustache's dessert compote!\" Darya beams and marches into the kitchen."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Awestruck Blush", emote: "😳" },
          right: null
        },
        text: "\"...Okay, perhaps your namesake Colonel wasn't exaggerating in the history archives. Give me back my pistol before you outrank me!\""
      }
    ],
    next: "valeria_ch_3_end"
  },

  valeria_ch_3_end: {
    bg: "courtyard",
    music: "comedy",
    lines: [
      {
        speaker: "valeria",
        sfx: "stamp",
        stage: {
          center: { char: "valeria", mood: "Regaining Dignity", emote: "📋" }
        },
        text: "\"Perimeter orientation is officially CONCLUDED with high marks! Tomorrow I am requisitioning felt *valenki* overshoes—purely for winter stealth acoustics, NOT because of your smug physics lecture!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentleman's Wink",
        text: "\"Wise tactical doctrine, Comrade Major. Coefficient of static friction increases fourfold—though Buenos Aires will mourn the loss.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Parting Blush", emote: "😳" }
        },
        text: "\"Back to Bimba-1, #0404! March! ...And watch that left flagstone by the arch, it's slick!\""
      },
      {
        clearStage: true,
        text: "Walking back toward the warm stone hall of the reactor wing, my sheepskin lapels still carry a faint trace of lavender soap and snowy wool."
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // VALERIA CHAPTER 4: The Wiretap Closet & The Mustache Confession Spool
  // ---------------------------------------------------------------------------
  valeria_ch_4: {
    bg: "office",
    music: "jazz",
    clearStage: true,
    note: "sharashka_system",
    lines: [
      {
        protagMood: "Bemused Cryptographer",
        text: "Hidden behind a false oak wainscot panel in Major Voronova's office lies the heartbeat of every proper Soviet *sharashka*: Acoustic Monitoring Closet Beta."
      },
      {
        stage: {
          center: { char: "valeria", mood: "Wearing Headphones", emote: "🎧" }
        },
        text: "Crammed between racks of glowing 6Zh7 vacuum tubes and spinning magnetic steel-wire spools sits Valeria, wearing oversized bakelite headphones over her silver-blonde braids and scowling furiously at a notepad."
      },
      {
        speaker: "valeria",
        text: "\"Shut the panel behind you, Bolbochan! Moscow's Second Special Department demands weekly summaries of our covert Combine microphone transcripts—and half your lunatic inmates speak in impenetrable code! Sit down and translate!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Deadpan Consultant",
        text: "\"Ah, scientific counter-espionage. Have my colleagues been plotting to tunnel out to Switzerland with soup spoons?\""
      },
      {
        speaker: "valeria",
        music: "comedy",
        stage: {
          center: { char: "valeria", mood: "Exasperated Glare", emote: "💢" }
        },
        text: "\"WORSE! Listen to Spool Fourteen—recorded yesterday behind Radiator Three in the *stolovaya*! Tell me whether 'Zero-Mass Cabbage Singularity' is a sabotage signal!\""
      },
      {
        sfx: "geiger",
        text: "She flips a brass toggle. Out of the cloth-grille monitor speaker crackles static, soup-spoon clatter, and the high-pitched Leningrad tenor of Junior Mathematician Zilberman arguing with Opticist Brodsky:"
      },
      {
        speakerName: "Wiretap Spool #14",
        speakerTitle: "Stolovaya Radiator Mic",
        text: "\"*—I tell you, Arkasha, today's cabbage soup refutes Einstein! By $E = mc^2$, a bowl containing zero grams of actual cabbage should liberate zero ergs—yet my stomach has achieved supercritical flatulence! Explain THAT without bourgeois non-Euclidean geometry!*\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Stone-Faced Expert",
        protagEmote: "🧐",
        text: "\"Grave material, Comrade Major. Clearly an empirical critique of Cook Feofilaktov's rutabaga-to-water ratio. If Moscow learns our soup violates special relativity, Planck himself may intervene.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Rubbing Temples", emote: "💧" }
        },
        text: "\"Unbelievable. Fine! What about Spool Nineteen—recorded under Worktable Two in the oscillator corner?!\""
      },
      {
        text: "Click-whirrr. Over the speaker roars Marta Lindemann's theatrical German-accented soprano, followed immediately by Klava Zaitseva's velvety Odessa contralto whispering *directly* against the hidden microphone diaphragm:"
      },
      {
        speakerName: "Wiretap Spool #19",
        speakerTitle: "Oscillator Bench Mic",
        text: "\"*MARTA: TREMBLE, MORTAL CAPACITOR, FOR FRAU BLITZ COMMANDS TEN THOUSAND VOLTS—OW, MEIN THUMB!* ... *KLAVA (tapping mic): Evening, Comrade Major's cute ears~ Need genuine French nylon stockings, size two? Leave twelve rubles behind the fire bucket!*\""
      },
      {
        speaker: "valeria",
        shake: true,
        stage: {
          center: { char: "valeria", mood: "Outraged Twitch", emote: "💢" }
        },
        text: "\"ZAITSEVA FOUND THE CARBON CAPSULE IN TWENTY MINUTES AND TURNED STATE SURVEILLANCE INTO A MAIL-ORDER CATALOGUE!! ...And size two isn't even—NEVER MIND WHAT SIZE I WEAR!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Struggling Not to Laugh",
        text: "\"A tragic breach of tradecraft, Major. Clearly the only dignified course is to negotiate her down to nine rubles.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Flustered Haste", emote: "😤" }
        },
        text: "\"Quiet! There IS one genuinely suspicious nocturnal recording from 02:15 last night—unlabeled steel spool on Reel Three! Let's hear who was whispering in French cadences after lights-out!\""
      },
      {
        text: "Without glancing at the grease-pencil tag on the brass reel, Valeria slams the playback lever forward and cranks the vacuum-tube gain knob to maximum."
      },
      {
        sfx: "heart",
        music: "tango",
        text: "Out of the loudspeaker pours the unmistakable sound of Major Valeria Voronova's own desk chair creaking, pages fluttering, and *her own voice* murmuring dreamily at two in the morning:"
      },
      {
        speakerName: "Wiretap Spool #00",
        speakerTitle: "Major's Own Desk Mic (Left On!)",
        text: "\"*...Honestly, whoever illustrated Chevalier Gaston on page two-forty drew his nose far too pointy. Even Prisoner Bolbochan has infinitely nobler cheekbones—and that devastatingly neat Kyiv mustache when he raises one eyebrow over his slide rule... Wait. Why is the red amplifier bulb glowing?! OH NO—*\""
      },
      {
        text: "*KSHHHHHH-CLICK.* Silence descends upon Acoustic Monitoring Closet Beta like a lead sarcophagus."
      },
      {
        flash: "rgba(255,80,100,0.65)",
        shake: true,
        stage: {
          center: { char: "valeria", mood: "SOUL LEAVING BODY", emote: "🍅" }
        },
        text: "Valeria turns a shade of incandescent scarlet heretofore achieved only inside hydrogen emission spectra. For three seconds she does not breathe; then she lunges across the console like a panther, ripping three vacuum tubes out of their sockets with her bare hands!"
      },
      {
        speaker: "valeria",
        text: "\"MAGNETIC INTERFERENCE!! SOLAR FLARES!! IONOSPHERIC VOICE SPOOFING BY FINNISH SABOTEURS!! YOU HEARD ABSOLUTELY NOTHING, #0404, OR I WILL SHOOT THIS MACHINE AND THEN MYSELF AND THEN SEND YOU TO KOLYMA!!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Devastating Mustache",
        protagEmote: "✨",
        text: "In the tiny, warm vacuum-tube closet, our knees are two inches apart. I thoughtfully stroke one corner of my allegedly devastating Kyiv mustache."
      }
    ],
    choicePrompt: "How do you handle Major Voronova's catastrophic wiretap self-incrimination?",
    choices: [
      {
        label: "Hand her the bulk-eraser magnet calmly: \"Shocking Finnish radio-spoofing indeed, Major. Let us degauss this enemy propaganda before Moscow hears it.\"",
        tag: "Chivalrous Accomplice + Valeria 💗",
        effects: { affection: { valeria: 10 }, suspicion: -6 },
        next: "valeria_ch_4_a"
      },
      {
        label: "Lean an inch closer with a velvet grin: \"Page two-forty, was it? For the record, Comrade Major, your profile in lamplight puts Madame de Varennes to shame.\"",
        tag: "Bold Romance + Valeria 💗",
        effects: { affection: { valeria: 11 }, suspicion: -3 },
        next: "valeria_ch_4_b"
      },
      {
        label: "Write an official 'Acoustic Physics Report' blaming Bimba-1 Cherenkov harmonics for erasing all Combine wiretap spools this week!",
        tag: "Master Sabotage + Samizdat 📕",
        effects: { affection: { valeria: 8 }, suspicion: -8, samizdat: 1, bimba: 4 },
        next: "valeria_ch_4_c"
      }
    ]
  },

  valeria_ch_4_a: {
    bg: "office",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gentleman Conspirator",
        text: "Without a single teasing smirk, I lift the heavy horseshoe degaussing magnet from the repair shelf and pass it across Steel Spool #00 three smooth times—wiping every magnetic domain clean into harmless white hiss."
      },
      {
        speaker: "bolbochan",
        text: "\"Solar-flare interference confirmed and neutralized, Comrade Major. Strange how space weather mimics the human voice—though I am flattered the ionosphere approves of my grooming.\""
      },
      {
        speaker: "valeria",
        sfx: "heart",
        stage: {
          center: { char: "valeria", mood: "Melting Relief", emote: "😳" }
        },
        text: "\"...You didn't even gloat. Any careerist from the Academy would have hoarded that spool in his mattress to blackmail me for extra butter rations.\""
      },
      {
        speaker: "bolbochan",
        text: "\"Blackmailing a lady over an accidental compliment would offend every ghost in Kyiv, Valeria. Besides, butter gives me heartburn.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Tiny Shy Whisper", emote: "💗" }
        },
        text: "\"...Idiot. Next time you wax it with machine oil, ask Klava for clean beeswax instead—I'll sign the requisition.\""
      }
    ],
    next: "valeria_ch_4_end"
  },

  valeria_ch_4_b: {
    bg: "office",
    music: "tango",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Unfairly Charming",
        sfx: "heart",
        text: "In the amber glow of the remaining rectifier valves, I lean down just far enough for my voice to stay off any surviving microphone."
      },
      {
        speaker: "bolbochan",
        text: "\"If we are comparing Parisian engravings to reality, Valeria Mikhailovna—the artist on page two-forty also failed entirely to capture how fiercely lovely a woman looks when she tries to arrest a tape recorder.\""
      },
      {
        speaker: "valeria",
        flash: "rgba(255,107,122,0.45)",
        stage: {
          center: { char: "valeria", mood: "Backed Against Rack", emote: "💓" }
        },
        text: "\"P-Petro...! Closet regulations mandate fifty centimeters clearance between—between officers and devastatingly cheeky prisoners!\""
      },
      {
        text: "Her hand presses lightly against my chest to enforce those fifty centimeters—and lingers right over my pocket where my heart beats steadily beneath wool, before she snatches the degaussing magnet and wipes the spool in frantic silence."
      }
    ],
    next: "valeria_ch_4_end"
  },

  valeria_ch_4_c: {
    bg: "office",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Genius Bureaucrat",
        text: "\"Wait—don't just wipe one spool, Comrade Major. Think dialectically! If Moscow notices a gap on Reel Zero, they ask questions. Whereas if Chief Designer Bolbochan certifies that Bimba-1's magnetic containment pulse accidentally demagnetized ALL surveillance spools this week...\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Dawning Brilliance", emote: "💡" }
        },
        text: "\"...Then I don't have to transcribe Zilberman's cabbage-soup flatulence OR Klava's nylon-stocking commercials OR—or Finnish solar-flare interference!\""
      },
      {
        speaker: "bolbochan",
        text: "\"Precisely. Science serves State Security, my colleagues keep their privacy for seven whole days, and nobody in Lubyanka ever hears about Chevalier Gaston's pointy nose.\""
      },
      {
        speaker: "valeria",
        sfx: "stamp",
        stage: {
          center: { char: "valeria", mood: "Triumphant Blush", emote: "😳" }
        },
        text: "\"Draft the memorandum immediately! Five syllables of technical Latin per sentence! Honestly, Bolbochan, as a criminal conspirator you're terrifyingly convenient!\""
      }
    ],
    next: "valeria_ch_4_end"
  },

  valeria_ch_4_end: {
    bg: "office",
    music: "jazz",
    lines: [
      {
        text: "Five minutes later, an entire basket of steel surveillance spools sits blissfully erased beside the radiator—buying everyone in Combine-404 a week of unmonitored breathing room."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Refusing Eye Contact", emote: "😳" }
        },
        text: "\"And just so there is ZERO ideological misunderstanding, #0404—calling a mustache 'neat' is purely an inspection remark under Garrison Hygiene Article Four! Dismissed!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Amused Salute",
        text: "\"Article Four shall be my guiding star, Comrade Major. Oh—and Klava says size two comes in Parisian smoke-grey.\""
      },
      {
        speaker: "valeria",
        shake: true,
        text: "\"GET OUT BEFORE I THROW A VACUUM TUBE!!\""
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // VALERIA CHAPTER 5: Winter Grippe, Shielded Ledgers & Chapter Twelve Aloud
  // ---------------------------------------------------------------------------
  valeria_ch_5: {
    bg: "office",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Concerned Observer",
        text: "Midwinter grips the Urals by the throat. For three straight days, telegraph wires from Moscow have clattered like machine guns, demanding to know why `Bimba-1`'s enriched heavy-isotope yield lags behind Academician Krutov's theoretical boasts."
      },
      {
        text: "What Moscow does not know is that I deliberately throttled the cascade separators to prevent premature weaponization—and that Major Valeria Voronova has stayed awake seventy-two hours straight burying that discrepancy beneath forty pages of glorious bureaucratic fog."
      },
      {
        stage: {
          center: { char: "valeria", mood: "Feverish Pallor", emote: "🤒" }
        },
        text: "When I bring the evening cylinder pressure chart at ten o'clock, the office is freezing—she forgot to feed the stove—and Valeria stands behind her desk clutching the chair back with white knuckles, twin spots of scarlet fever burning high on her pale cheeks."
      },
      {
        speaker: "valeria",
        text: "\"R-Report, Chief Designer... Annex Nine is wired to Moscow... blamed Sverdlovsk rail-axle frost and—and copper gasket tolerances... Nobody from Directorate B gets an excuse to audit your staff this week...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Urgent Alarm",
        text: "\"Valeria, you're shivering through wool. When did you last sleep or eat anything besides chicory ink?\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Stubborn Sway", emote: "💫" }
        },
        text: "\"Nonsense... Chekist constitution... merely a draft from the lancet win—oh... why did the ceiling turn into two ceilings...?\""
      },
      {
        shake: true,
        sfx: "heart",
        text: "Her knees buckle silently. Dropping my clipboard, I vault the corner of her oak desk and catch her mid-fall before her temple can strike the brass inkstand—her forehead blazing with thirty-nine-degree winter grippe against my palm!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Protective Care",
        text: "\"Easy, easy—I have you. Seventy-two hours fighting Moscow paperwork single-handed so four hundred inmates wouldn't face a tribunal, and you didn't even light your own stove. Stubborn, impossible girl.\""
      },
      {
        text: "Carrying her across the rug—startlingly light without her heavy holster belt—I lay her gently on the tufted leather Chesterfield divan beneath the Gothic window, slip off her boots, and tuck both her greatcoat and my own wool jacket up to her chin."
      },
      {
        text: "Within six minutes I have birch logs roaring inside the cast-iron stove, a cool damp linen handkerchief folded across her brow, and Dr. Sofiya's dried wild-raspberry and linden-blossom infusion steeping ruby-red in the brass samovar."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Feverish Whisper", emote: "💧" }
        },
        text: "\"...Mmmh... smells like summer dacha outside Kaluga... Papa? Did the battery horses cross the river...?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Voice",
        text: "\"It's Petro, Valeria. Lift your head an inch—drink this while it's warm. Sofiya swears linden and wild raspberry outranks penicillin against Ural grippe.\""
      },
      {
        text: "Supporting her shoulders with one arm, I hold the warm silver *podstakannik* to her lips. Half-asleep, all her barking defenses gone, she drinks obediently in small sips and sighs against my sleeve."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Vulnerable Truth", emote: "😢" }
        },
        text: "\"...Don't hate my uniform, Petro... please... When they shot Papa in thirty-seven, my uncle in military logistics got me into the border-school academy under my mother's maiden name first so Alyosha and I wouldn't starve...\""
      },
      {
        speaker: "valeria",
        text: "\"When they posted me to Object-404, I swore... even if I had to bark like Cerberus so the informants feared me... not one scientist, not one poet on my roster would go into an unmarked ditch on my watch...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Deep Tenderness",
        text: "I gently smooth a damp dark lock of hair back from the cool compress on her forehead. \"I stopped seeing the uniform weeks ago, Valeria Mikhailovna. Everyone in this monastery sleeps warmer tonight because of the Cerberus at this desk.\""
      },
      {
        speaker: "valeria",
        sfx: "heart",
        stage: {
          center: { char: "valeria", mood: "Sleepy Tug on Cuff", emote: "💗" }
        },
        text: "As I start to rise to bank the fire, her hot, slender fingers catch the scorched wool cuff of my shirt—tugging once, weakly, like a child afraid the lamp will go out."
      },
      {
        speaker: "valeria",
        text: "\"...Stay ten minutes? My head hurts too much for French verbs... Did Chevalier Gaston ever make it past the Cardinal's guards in Chapter Twelve of *Le Sabre et la Rose*...?\""
      },
      {
        protagMood: "Midnight Storyteller",
        text: "Smiling quietly, I pull the carved oak armchair beside the divan, retrieve the battered Parisian paperback from her top drawer with my free hand—leaving my right wrist captured in her sleepy clasp—and translate the French into soft, unhurried Russian."
      },
      {
        speaker: "bolbochan",
        text: "\"*'Beneath the snow-laden eaves of the abbey,'* Chapter Twelve begins, *'the Chevalier unclasped his cloak and laid it over the Countess's trembling shoulders—for even a blade sworn to kings knows when its true duty is merely to keep one brave heart warm until dawn.'*\""
      },
      {
        stage: {
          center: { char: "valeria", mood: "Peaceful Slumber", emote: "💤" }
        },
        text: "By page two hundred and sixty, the crimson fever on her cheeks begins to break into healthy warmth; her breathing evens out, deep and tranquil, with my shirt cuff still pressed snugly against her cheek."
      }
    ],
    choicePrompt: "Before slipping out at dawn so no sentry compromises her reputation, what do you leave behind?",
    choices: [
      {
        label: "Write a crisp, completed Moscow technical dispatch on her pad—ready for her signature—so she can sleep till noon.",
        tag: "Devoted Partner + Core & Valeria 💗",
        effects: { affection: { valeria: 10 }, bimba: 5, suspicion: -6 },
        next: "valeria_ch_5_a"
      },
      {
        label: "Tuck a handwritten translation of Chapter Thirteen inside *Le Sabre et la Rose*—with a tiny sketch of a neat Kyiv mustache.",
        tag: "Romantic Wit + Valeria 💗",
        effects: { affection: { valeria: 12 }, suspicion: -3 },
        next: "valeria_ch_5_b"
      },
      {
        label: "Whisper a gentle kiss onto her knuckles where she holds your cuff, stoke the stove full of birch, and enlist Sofiya to check on her.",
        tag: "Old-World Tenderness + Valeria 💗",
        effects: { affection: { valeria: 11, sofiya: 2 }, suspicion: -4 },
        next: "valeria_ch_5_c"
      }
    ]
  },

  valeria_ch_5_a: {
    bg: "office",
    music: "tender",
    lines: [
      {
        text: "Carefully easing my cuff free only after sliding a rolled velvet cushion into her clasp as a decoy, I sit at her blotter for forty minutes while dawn turns the snowy monastery lancet blue."
      },
      {
        speaker: "bolbochan",
        protagMood: "Silent Guardian",
        text: "\"Form 19-K completed in triplicate, enriched cascade variance mathematically justified via thermal viscosity tables, zero loose threads for Academician Krutov to pull. Sleep until noon, Comrade Major.\""
      },
      {
        text: "On the corner of the blotter beside a fresh thermos of raspberry tea, I leave a single three-word note in neat Kyiv calligraphy: *Rest. All secure.*"
      },
      {
        text: "On the divan, Valeria murmurs softly in her sleep, hugging the velvet cushion as the stove purrs."
      }
    ],
    next: "valeria_ch_5_end"
  },

  valeria_ch_5_b: {
    bg: "office",
    music: "tender",
    lines: [
      {
        text: "With my left hand—while my right cuff remains hostage to State Security—I tear two blank leaves from the back of a requisition pad and translate all six pages of Chapter Thirteen into flowing verse-like prose."
      },
      {
        speaker: "bolbochan",
        protagMood: "Affectionate Artist",
        protagEmote: "✒️",
        text: "At the bottom margin, where Chevalier Gaston duels three musketeers on a frozen bridge, I ink a tiny caricature of the hero sporting an unmistakably familiar Kyiv mustache and carrying a brass samovar."
      },
      {
        text: "Slipping the pages inside *Le Sabre et la Rose* on the side table, I ease my wrist gently from her warm fingers and pull the greatcoat snug around her shoulders."
      },
      {
        text: "Even asleep, the corners of Valeria's lips curve upward in a faint, unguarded smile nobody in Combine-404 has ever witnessed."
      }
    ],
    next: "valeria_ch_5_end"
  },

  valeria_ch_5_c: {
    bg: "office",
    music: "tender",
    lines: [
      {
        sfx: "heart",
        protagMood: "Old-World Devotion",
        text: "Before gently untangling her warm fingers from my cuff, I bow my head and brush a silent, feather-light gentleman's kiss across her knuckles."
      },
      {
        speaker: "bolbochan",
        text: "\"Get well quickly, Valeria Mikhailovna. Who else is going to threaten me with Franz Josef Land before breakfast?\""
      },
      {
        text: "Even deep in sleep, her fingers curl slightly around the warmth left behind. I load the cast-iron stove with slow-burning oak logs so the room stays cozy until midday, then slip quietly down the dark stone stairs to send Sofiya up with fresh rosehip broth at eight."
      }
    ],
    next: "valeria_ch_5_end"
  },

  valeria_ch_5_end: {
    bg: "office",
    music: "tango",
    lines: [
      {
        text: "Two days later, when Major Voronova marches back through the `lab` gallery fully recovered, she barks twice as loudly at the junior mathematicians—yet pauses right beside my workbench when nobody is looking."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Shy Gratitude Beneath Iron", emote: "😳" }
        },
        text: "\"...Your French translation of Chapter Twelve took minor liberties with the subjunctive, #0404. Also... here is your coat back. I mended the loose button. Do NOT make a habit of catching officers, or my authority is finished!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Smile",
        text: "\"Perish the thought, Comrade Major. Welcome back to the land of the living.\""
      },
      {
        clearStage: true,
        text: "The coat button is sewn on with military-grade crimson silk thread—strong enough to survive a hurricane."
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // VALERIA CHAPTER 6: The Safe Beneath the Gothic Window & Diplomatic Passes
  // ---------------------------------------------------------------------------
  valeria_ch_6: {
    bg: "office",
    music: "tender",
    clearStage: true,
    note: "closed_towns",
    lines: [
      {
        protagMood: "Midnight Gravity",
        text: "Pale blue moonlight pours through the pointed Gothic lancet window of the monastery office, casting silver cross-shadows across the floorboards while snow drifts silently over Closed Town Zarechny-404 below."
      },
      {
        stage: {
          center: { char: "valeria", mood: "Solemn & Unmasked", emote: "" }
        },
        text: "Tonight, Major Valeria Voronova does not sit behind her desk. She locks the padded outer doors with a heavy iron key, walks to the wainscot panel, and deliberately pulls the copper jack out of the wall surveillance terminal."
      },
      {
        speaker: "bolbochan",
        protagMood: "Quietly Alert",
        text: "\"Locked doors and dead wires at midnight, Valeria. Either Moscow just ordered Combine-404 liquidated, or you're about to read me Chapter Twenty.\""
      },
      {
        speaker: "valeria",
        text: "\"Come stand beside me, Petro. No numbers, no titles tonight.\""
      },
      {
        text: "Kneeling before the heavy green-painted Krupp steel safe bolted into the monastery stone beneath the window, she spins the brass combination dial—using, I cannot help noticing, June 12, her father's birthday—and swings the four-inch door wide."
      },
      {
        text: "Passing over secret Kremlin ciphers and emergency gold reserves, she lifts out a dark blue velvet pouch tied with faded artillery ribbon and lays its contents on the moonlit windowsill."
      },
      {
        protagMood: "Stunned Realization",
        protagEmote: "❗",
        text: "Resting on the velvet are an old silver pocket watch engraved *To Col. M.V.*, a dried sprig of Crimean lavender—and two crisp, dark-maroon booklets embossed in gold French and Russian: **DIPLOMATIC COURIER LAISSEZ-PASSER — PEOPLE'S COMMISSARIAT OF FOREIGN AFFAIRS**."
      },
      {
        speaker: "bolbochan",
        text: "\"...Unnumbered courier passes stamped with plenipotentiary exit visas via Baku and Tehran. Possession of even one blank booklet carries an automatic firing squad from Lubyanka, Valeria. Where on earth did you get these?\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Fierce Quiet", emote: "✨" }
        },
        text: "\"Eighteen months ago, before Zarechny-404 was sealed off from Soviet maps as a numbered closed town, I escorted an archive train evacuated from Kuibyshev during the diplomatic panic. Two booklets slipped behind a splintered crate slat. Something—call it my father's ghost—told me not to log them.\""
      },
      {
        speaker: "valeria",
        text: "\"Do you know what happens to Prisoner-Chief-Designers once their secret apparatus actually passes State Trials, Petro? Half get a Stalin Prize behind barbed wire for the rest of their lives so they can never talk; the other half vanish the moment a Moscow careerist like Krutov wants sole credit.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Honesty",
        text: "\"Which is why I have spent all winter making very sure Bimba-1 never becomes a toy that careerists or tyrants can fire without me.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Knowing Half-Smile", emote: "💗" }
        },
        text: "\"...Do you really think a daughter of an artillery colonel who learned Heitler's physics from *you* didn't notice your moderation curves flattening two weeks ago, Petro Mykolayovych?\""
      },
      {
        sfx: "heart",
        protagMood: "Caught Breath",
        text: "My breath catches in the moonlight. She reaches up, lifts off her peaked NKVD cap, and sets it face-down on the filing cabinet—leaving only Valeria in the silver snow-glow."
      },
      {
        speaker: "valeria",
        text: "\"You're taming that glowing cylinder in the monastery hall so it makes power instead of graveyards—aren't you? Don't answer aloud. Just know why I spent seventy-two hours burying your numbers from Moscow.\""
      },
      {
        speaker: "valeria",
        music: "tango",
        stage: {
          center: { char: "valeria", mood: "Unwavering Devotion", emote: "❤️" }
        },
        text: "\"Look at those two maroon booklets, Petro. One already has my photograph dry-pressed under the seal from my foreign-liaison cadet file. The second square is blank—waiting for a remarkably stubborn physicist from Kyiv.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Deeply Moved",
        text: "\"Valeria... You're twenty-six, with a Major's stars and a brother at the front. Tying your fate to Inmate #0404 means walking off the edge of every map you've ever known.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Shining Crimson & Brave", emote: "😳" }
        },
        text: "\"Alyosha wrote last week—his battery crossed the Dnipro into Right-Bank Ukraine, healthy as an ox, promoted to Captain under his own merits! For the first time since nineteen thirty-seven, nobody owns my conscience anymore!\""
      },
      {
        text: "Outside in the snowy courtyard, the midnight bell of the old monastery tower tolls once—deep, bronze, and solemn—as if witnessing an oath older than empires."
      },
      {
        text: "Stepping close beneath the Gothic window until the cold silver light catches her dark lashes, she lays both palms flat against the lapels of my prisoner's jacket—not in a courtyard slip this time, but steady as forged steel."
      },
      {
        speaker: "valeria",
        sfx: "heart",
        text: "\"Hear me clearly, Petro Bolbochan—and don't you dare make a French cavalry joke while my heart is pounding like this! Whether we turn this closed town into our own fortress in spring, or board a midnight train south with these passes: **no Moscow tribunal, no Special Department executioner, will ever touch a hair on your head while I draw breath.** That is Major Voronova's final order!\""
      }
    ],
    choicePrompt: "Beneath the snow-lit Gothic window with her hands on your lapels, how do you seal her vow?",
    choices: [
      {
        label: "Cup her face gently and kiss her beneath the monastery window: \"Then consider Prisoner #0404 willingly sentenced for life, Valeria.\"",
        tag: "True Romance Kiss + Valeria 💗",
        effects: { affection: { valeria: 15 }, suspicion: -6 },
        next: "valeria_ch_6_a"
      },
      {
        label: "Clasp both her hands over her father's silver watch: \"Together we finish Bimba-1 safely, break Krutov's teeth, and walk into spring free.\"",
        tag: "Sworn Pact + Core & Valeria 💗",
        effects: { affection: { valeria: 13 }, bimba: 6, suspicion: -8 },
        next: "valeria_ch_6_b"
      },
      {
        label: "Smile softly against her forehead: \"One condition, Madame la Commandante—we pack *Le Sabre et la Rose* and your mother's samovar on that train.\"",
        tag: "Tender Wit + Embrace 💗",
        effects: { affection: { valeria: 14 }, samizdat: 1, suspicion: -5 },
        next: "valeria_ch_6_c"
      }
    ]
  },

  valeria_ch_6_a: {
    bg: "office",
    music: "tender",
    lines: [
      {
        sfx: "heart",
        flash: "rgba(255,180,195,0.45)",
        protagMood: "Wholehearted Devotion",
        text: "I fold my palms gently around her warm cheeks, feeling her breath hitch once before every ounce of iron armor melts beneath my thumbs."
      },
      {
        speaker: "bolbochan",
        text: "\"No cavalry jokes tonight, Valeria. Only the truth: in a place built to turn human beings into numbers, you remained magnificent. Consider #0404 yours—here, in Baku, or in free Kyiv.\""
      },
      {
        text: "When I lean down and kiss her in the blue snow-light of the Gothic window, the terrifying Security Chief of Object-404 rises onto her tiptoes, wraps both arms tightly around my neck, and kisses back with seven years of bottled-up longing and fierce, trembling joy."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Breathless & Radiant", emote: "💗" }
        },
        text: "\"...Oh, Lord. Chapter Twelve was wildly understated... Your mustache actually tickles, you dreadful man...\""
      }
    ],
    next: "valeria_ch_6_end"
  },

  valeria_ch_6_b: {
    bg: "office",
    music: "tango",
    lines: [
      {
        sfx: "heart",
        protagMood: "Unbreakable Pact",
        text: "I cover both of her hands with mine, drawing them down gently until our joined fingers rest above Colonel Voronov's silver pocket watch on the velvet pouch."
      },
      {
        speaker: "bolbochan",
        text: "\"Colonel Voronov and locomotive engineer Mykola Bolbochan would get along famously over Georgian tea, Valeria. Together we bring Bimba-1 through the spring trials safely, send Moscow's vultures packing empty-handed, and walk into the sunlight on our own terms.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Shining Eyes", emote: "💗" }
        },
        text: "\"Sworn, Petro Mykolayovych. Let Moscow send ten commissions—they have no idea what an artilleryman's daughter and a Kyiv physicist can engineer together.\""
      },
      {
        text: "She leans up and presses her warm cheek fiercely against mine, her fingers intertwined with mine like an unbreakable lock."
      }
    ],
    next: "valeria_ch_6_end"
  },

  valeria_ch_6_c: {
    bg: "office",
    music: "tender",
    lines: [
      {
        sfx: "heart",
        protagMood: "Warm Embrace",
        text: "Drawing her straight into my arms until her dark head tucks neatly beneath my chin, I rest my cheek against her hair."
      },
      {
        speaker: "bolbochan",
        text: "\"Deal accepted, *Madame la Commandante*—on one non-negotiable condition. Whether our road leads to Paris, Prague, or Podil, we pack *Le Sabre et la Rose* and your mother's Tula samovar in the luggage.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Laughing Through Tears", emote: "💗" }
        },
        text: "\"*Sniff*... Do you have any idea how heavy a brass samovar is on a border crossing, you hopeless romantic?! ...Fine! Since you're the only man alive who can unjam its steam valve, you're carrying it!\""
      },
      {
        text: "She laughs softly against my collarbone, clutching the back of my wool coat as if she never intends to let go."
      }
    ],
    next: "valeria_ch_6_end"
  },

  valeria_ch_6_end: {
    bg: "office",
    music: "tender",
    lines: [
      {
        text: "Relocking the maroon diplomatic passes and her father's watch safely inside the Krupp steel vault, Valeria straightens her collar, sets her cap back at its crisp angle, and pauses at the oak door."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Secret Smile", emote: "🌹" }
        },
        text: "\"Good night, Chief Designer Bolbochan. Keep warm—spring isn't nearly as far away as Moscow thinks.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Joy",
        text: "\"Good night, Valeria.\""
      },
      {
        clearStage: true,
        text: "Stepping down into the quiet monastery cloister, even the Ural frost feels lighter against my lungs: in the heart of the NKVD's own citadel, the jailer and the prisoner now guard the same secret."
      }
    ],
    next: "week_after_weekday"
  },

  // ===========================================================================
  // 2. DR. SOFIYA VYSHNEVSKA — YAMATO NADESHIKO SCIENTIST (6 CHAPTERS)
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // SOFIYA CHAPTER 1: Barium Crystals, Bone Needles & The 1933 Cherry Jar
  // ---------------------------------------------------------------------------
  sofiya_ch_1: {
    bg: "lab",
    music: "tender",
    clearStage: true,
    note: "holodomor_kyiv",
    lines: [
      {
        protagMood: "Midnight Reverie",
        sfx: "geiger",
        text: "After midnight, when the daytime shift marches back to the dormitory and the overhead arc lamps are dimmed to save coal, the converted nave of St. Nicholas Monastery remembers that it was once built for prayer."
      },
      {
        text: "High above our workbenches, seventeenth-century Tsarist frescoes of six-winged seraphim peer faintly through flaking Bolshevik whitewash—gazing down at the towering, twelve-meter cylindrical heavy-water vessel of **Bimba-1**, whose quartz sight-ports breathe a tranquil, underwater cyan Cherenkov glow."
      },
      {
        stage: {
          center: { char: "sofiya", mood: "Bathed in Cyan Glow", emote: "🌸" }
        },
        text: "At Slate Titration Bench Two stands Dr. Sofiya Vyshnevska, gently swirling a glass flask filled with tiny, star-bright emerald-cyan flecks suspended in viscous liquid."
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Curiosity",
        text: "\"Still awake on third watch, Sofiya Ivanivna? Don't tell me Moscow ordered you to bottle the aurora borealis.\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Warm Smile", emote: "✨" }
        },
        text: "\"*Dobryi vechir*, Petro dear. Nothing half so perilous—only harmless luminescent barium-platinocyanide micro-crystals suspended in warm pharmaceutical glycerol.\""
      },
      {
        speaker: "sofiya",
        text: "\"Two of the nineteen-year-old lab assistants drafted from Perm were having nightmares about radiation in the dark. So I sealed little night-lantern vials for their bunks—activated purely by ordinary ultraviolet lamp light, zero curies, zero danger, just gentle stars until morning.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Soft Admiration",
        text: "\"Leave it to Kharkiv's finest radiochemist to cure Gulag insomnia with nineteenth-century fluorescence. Though before you mother half the Urals—\""
      },
      {
        speaker: "sofiya",
        music: "comedy",
        stage: {
          center: { char: "sofiya", mood: "Gentle Scolding!", emote: "😮" }
        },
        text: "\"—Oh, heavens! Petro Mykolayovych, look at your right jacket cuff! Did you lean across Marta's wire-wound ballast resistor again?! You've scorched a hole the size of a five-kopek piece right through the wool!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Caught Guilty",
        protagEmote: "💧",
        text: "\"In my defense, Fraulein Lindemann's oscilloscope was about to slide into a bucket of heavy water. My sleeve made a gallant sacrifice for science.\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Firm Maternal Grace", emote: "🧵" }
        },
        text: "\"Gallantry does not excuse catching drafts on your wrists in November! Sit right here on this choir stool—no, don't bother taking the jacket off, the monastery stones are chilly. Hold your hand out to me.\""
      },
      {
        music: "tender",
        text: "From the pocket of her spotless white lab smock she produces a tiny cedarwood spool wound with cornflower-blue embroidery cotton, and a slender sewing needle hand-carved and polished from mutton bone."
      },
      {
        speaker: "bolbochan",
        protagMood: "Quietly Touched",
        text: "\"A carved bone needle, Sofiya?\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Serene Resilience", emote: "🌸" }
        },
        text: "\"Steel needles are confiscated during monthly cell searches under Article Twelve. Bone from the stolovaya soup pot, smoothed on an agate mortar stone, passes every magnet inspection—and stitches Poltava cross-patterns almost as neatly as my grandmother's silver set.\""
      },
      {
        sfx: "heart",
        text: "Sitting half a step before me in the soft cyan shimmer of `Bimba-1`, she cradles my upturned wrist in her warm left palm while her right draws the cornflower thread deftly through the scorched dark wool."
      },
      {
        text: "Every tug of the thread sends a tiny, grounding warmth against my radial pulse. Instinctively, without checking for wall microphones—because the heavy-water circulation pumps drown out whispers here—we slip from Russian into soft, musical Ukrainian."
      },
      {
        speaker: "sofiya",
        text: "\"*Ти завжди тримаєш спину так рівно, Петре...* You always carry your shoulders so straight, Petro—just like the old gymnasium professors who used to stroll down Volodymyrska Hill in Kyiv when the white chestnuts bloomed in May.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Nostalgic Ache",
        text: "\"You remember Kyiv in chestnut season?\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Wistful Memory", emote: "" }
        },
        text: "\"Every petal. My Uncle Mykola—Academician-Botanist at the Academy garden—took me there in twenty-eight before they sent him to the Solovki monastery camp for 'bourgeois taxonomy.' Another old monastery turned into a cage... yet somehow the lilacs he planted outside St. Sophia's still bloom every spring without asking permission.\""
      },
      {
        speaker: "bolbochan",
        text: "\"...Spring thirty-three was the last time I walked beneath those chestnuts without ghosts, Sofiya. I was starving thin in our physics hostel on watery millet, forbidden to buy a train ticket south while OGPU patrols ringed the stations, telling myself my parents at least had their garden and orchard in Poltava province.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Unmasked Grief",
        text: "\"When my cousin finally made it past the checkpoints that October, all he carried in his rucksack was my mother's cornflower-embroidered collar—almost this exact shade of blue—and a glass jar of dried sour cherries she had hidden beneath a floorboard with a scrap of paper saying *'For Petryk, when he becomes a scientist.'* She had died in April without eating a single one.\""
      },
      {
        stage: {
          center: { char: "sofiya", mood: "Luminous Compassion", emote: "💧" }
        },
        text: "Sofiya's bone needle pauses. Instead of offering hollow platitudes, she turns my wrist gently over and lays both of her warm, steady hands wholly around mine."
      },
      {
        speaker: "sofiya",
        text: "\"Look at your cuff now, Petro. Three tiny cornflowers stitched right into the scorch mark. They burned censuses, they plowed over village graveyards, they locked us under Ural stone—yet here is her blue thread on her scientist's sleeve, and here we are speaking her tongue beside the future. Nothing sewn into living hearts can ever be confiscated.\""
      }
    ],
    choicePrompt: "With Sofiya's warm hands holding yours beside the glowing cyan tank, how do you answer?",
    choices: [
      {
        label: "Reply in gentle Ukrainian, pressing her fingers warmly: \"Then I shall guard this cuff more fiercely than every blueprint in Object-404.\"",
        tag: "Deep Soul Bond + Sofiya 💗",
        effects: { affection: { sofiya: 11 }, samizdat: 1, suspicion: -2 },
        next: "sofiya_ch_1_a"
      },
      {
        label: "Ask if you may keep one of her glowing barium-crystal starlight vials beside your bunk—to remember this quiet hour.",
        tag: "Romantic Token + Sofiya 💗",
        effects: { affection: { sofiya: 10 }, bimba: 4 },
        next: "sofiya_ch_1_b"
      },
      {
        label: "Promise quietly that when this long winter ends, you will walk Volodymyrska Hill together under free chestnut blossoms.",
        tag: "Shared Dream + Sofiya 💗",
        effects: { affection: { sofiya: 10 }, suspicion: -3 },
        next: "sofiya_ch_1_c"
      }
    ]
  },

  sofiya_ch_1_a: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Tender Gratitude",
        sfx: "heart",
        text: "\"*Дякую тобі, Софіє...* Thank you, Sofiya. If Marta's resistors ever dare singe this cuff again, I shall unplug the entire Ural power grid in self-defense.\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Soft Laugh & Blush", emote: "💗" }
        },
        text: "\"Oh, please don't—Marta without electricity makes twice as much noise as Marta *with* electricity! Just bring your torn sleeves straight to me instead.\""
      },
      {
        text: "Rather than cutting the cornflower thread with scissors, she leans forward slightly—spectacles glinting cyan—and bites the knot neatly close to my wrist, sending a shy pink warmth across her cheeks when she realizes how near her lips brushed my skin."
      },
      {
        speaker: "sofiya",
        text: "\"T-Traditional seamstress superstition! If you bite the final thread on someone you care for, you sew good fortune into their road... or—or so my aunt always claimed!\""
      }
    ],
    next: "sofiya_ch_1_end"
  },

  sofiya_ch_1_b: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gentle Smile",
        text: "\"Those Perm assistants aren't the only ones whose nights grow dark, Sofiya Ivanivna. Might the Chief Designer petition for one small glycerol starlight vial of his own?\""
      },
      {
        speaker: "sofiya",
        sfx: "heart",
        stage: {
          center: { char: "sofiya", mood: "Radiant Delight", emote: "✨" }
        },
        text: "\"Truly? Oh—take this little cobalt-stoppered ampoule! I added a pinch of zinc sulfide to the barium salt so it glows warm sea-green for four hours after lights-out.\""
      },
      {
        text: "As she presses the warm glass vial into my palm, her fingertips curl softly over my knuckles—lingering three quiet heartbeats longer than laboratory protocol requires."
      },
      {
        speaker: "sofiya",
        text: "\"Whenever you shake it before sleep, Petro, know someone in the women's wing is wishing you peaceful dreams.\""
      }
    ],
    next: "sofiya_ch_1_end"
  },

  sofiya_ch_1_c: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Quiet Vow",
        sfx: "heart",
        text: "\"One May morning when barbed wire is only museum rust, Sofiya, allow me to escort you up Volodymyrska Hill—and check whether your Uncle Mykola's lilacs beside St. Sophia's still outshine every chemist's flask.\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Shining Blush", emote: "🌸" }
        },
        text: "\"...Careful making promises to a Kharkiv girl, Petro Mykolayovych. Chemists keep remarkably precise notebooks, and I shall hold you to every single blossom.\""
      },
      {
        text: "She finishes tying off the tiny cornflower stitch with a delicate, trembling smile, smoothing the wool flat against my wrist with the heel of her hand."
      }
    ],
    next: "sofiya_ch_1_end"
  },

  sofiya_ch_1_end: {
    bg: "lab",
    music: "lab",
    lines: [
      {
        sfx: "geiger",
        text: "Behind us, `Bimba-1`'s heavy-water circulation pump shifts down into its quiet predawn cycle, casting gentle blue ripples across the monastery's stone columns."
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Serene Wave", emote: "🌸" }
        },
        text: "\"Get four hours of real sleep before morning roll call, Petro dear. Your cornflowers—and I—will be right here at Bench Two tomorrow.\""
      },
      {
        clearStage: true,
        protagMood: "Warm Heart",
        text: "Touching the three tiny blue stitches on my cuff as I walk back through the cloister, the bitter Ural cold feels curiously powerless tonight."
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // SOFIYA CHAPTER 2: Centrifuge Three, Panic Under Pews & The Sooty Cheek
  // ---------------------------------------------------------------------------
  sofiya_ch_2: {
    bg: "lab",
    music: "crisis",
    clearStage: true,
    lines: [
      {
        protagMood: "Sharp Alert",
        shake: true,
        flash: "rgba(255,255,255,0.8)",
        text: "*KRA-KOWWW—SHHHHHHHHHHH!!* Without half a second's warning during Tuesday's afternoon isotope-separation run, a fatigued brass cotter pin shears clean off the secondary steam-jacket relief valve of **Centrifuge Three**!"
      },
      {
        text: "Instantly, a roaring white geyser of non-radioactive high-pressure turbine steam and atomized graphite bearing grease erupts across the vaulted stone hall of the monastery `lab`, blotting out the cyan glow of `Bimba-1` in swirling fog!"
      },
      {
        music: "comedy",
        protagMood: "Exasperated Chief",
        protagEmote: "💧",
        text: "Chaos explodes among our theoretical guests. Three junior mathematicians transferred from Moscow shriek in unison and dive headfirst underneath a row of seventeenth-century carved oak monastery pews!"
      },
      {
        speakerName: "Junior Mathematician Zilberman",
        speakerTitle: "From Under Oak Pew #4",
        text: "\"IT'S TRANSMUTING!! TELL THE ACADEMY MY HILBERT-SPACE PAPER WAS NEARLY FINISHED!! GOODBYE, CRUEL CONTINUUM!!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Commanding Calm",
        text: "\"Zilberman, it's ordinary boiler steam on a grease bearing, not the Apocalypse! Stay clear of the hot manifold—I'll circle behind Pillar Two for the main cutoff wrench—!\""
      },
      {
        stage: {
          center: { char: "sofiya", mood: "Calm Iron Composure", emote: "🧣" }
        },
        text: "Before I can cover three strides, a slender figure in a white lab coat moves *toward* the roaring white cloud instead of away from it."
      },
      {
        text: "Without raising her voice by half a decibel, gentle, soft-spoken Dr. Sofiya Vyshnevska slips her thick grey Carpathian wool shawl off her shoulders, wraps it four tight layers deep around both hands and forearms, and takes one deep breath."
      },
      {
        speaker: "sofiya",
        text: "\"Twelve slate tiles forward from the choir step, two left past the condensate drain... Excuse me a moment, Petro dear.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Heart in Throat",
        text: "\"Sofiya, wait—visibility is zero in there—!\""
      },
      {
        shake: true,
        text: "Stepping into the swirling white cloud by pure memorized geometry of the monastery floor, she locates the secondary worm-gear isolation wheel entirely by touch, braces one small booted foot against the cast-iron plinth, and hauls downward with brisk chemist's leverage: *CLANK—SQUEAK—THUD!*"
      },
      {
        music: "tender",
        text: "The deafening hiss dies instantly into a harmless trickle. As the monastery ceiling fans clear the warm mist away from the glowing cyan cylinder of `Bimba-1`, three dusty Moscow heads poke sheepishly out from beneath the oak pews."
      },
      {
        stage: {
          center: { char: "sofiya", mood: "Fogged Glasses & Soot!", emote: "👓" }
        },
        text: "Out of the thinning vapor steps Dr. Sofiya, unwrapping her damp wool shawl as calmly as if she had just taken bread out of an oven—her round spectacles completely fogged white, and an adorably fierce streak of black graphite soot smeared right across her nose and left cheek."
      },
      {
        speaker: "sofiya",
        text: "\"Secondary steam bypass closed, Chief Designer. Centrifuge Three's rotor bearings stayed cool, and zero heavy water was lost. Oh—Comrade Zilberman, you may come out from under the pew now; your Hilbert space survived.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Relieved & Enchanted",
        text: "Hurrying straight to her side, I check both of her hands first—blessedly cool and unreddened inside the four layers of heavy lanolin wool—before letting out the breath I had been holding."
      },
      {
        speaker: "bolbochan",
        text: "\"Remind me never to underestimate Kharkiv laboratory training, Dr. Vyshnevska. Half the Red Army engineering corps couldn't have found that valve blindfolded—though you did take one small casualty in action.\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Cute Blinking Confusion", emote: "😮" }
        },
        text: "\"A casualty? Oh dear, did I tear my hem? I can barely see a thing through these steamed lenses—\""
      },
      {
        sfx: "heart",
        protagMood: "Gentleman Caretaker",
        text: "Drawing the clean white linen pocket square from my breast pocket, I step half a pace closer, gently slip her fogged spectacles up onto her forehead with two fingers, and tilt her chin slightly toward the cyan light."
      },
      {
        speaker: "bolbochan",
        text: "\"Hold very still, fearless engineer. Graphite grease on porcelain cheekbones is strictly against Combine aesthetic regulations.\""
      },
      {
        flash: "rgba(244,192,149,0.4)",
        stage: {
          center: { char: "sofiya", mood: "Rosy Stillness", emote: "😳" }
        },
        text: "The fearless conqueror of high-pressure steam valves freezes completely. As I gently dab the black smudge off the bridge of her nose and the soft curve of her left cheek with my linen square, a delicate rose-blush blooms beneath my thumb."
      },
      {
        sfx: "geiger",
        text: "At my belt, the portable Geiger-Müller counter clicks a steady, peaceful background rhythm—*tick... tick... tick*—ten times slower than the sudden flutter visible at the hollow of Sofiya's throat."
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Flustered Whisper", emote: "💓" }
        },
        text: "\"P-Petro Mykolayovych... Walking into six atmospheres of blind steam didn't raise my pulse at all, yet if you stand half an inch closer with that handkerchief... Moscow is going to hear my heart out-clicking your Geiger counter.\""
      }
    ],
    choicePrompt: "With the junior mathematicians still dusting off their knees across the hall, how do you reply?",
    choices: [
      {
        label: "Polish her spectacles crystal-clear and slide them gently back onto her nose: \"Purely normal background resonance between two compatible elements, Sofiya.\"",
        tag: "Sweet Chemistry Wit + Sofiya 💗",
        effects: { affection: { sofiya: 10 }, bimba: 5, suspicion: -2 },
        next: "sofiya_ch_2_a"
      },
      {
        label: "Announce grandly to the cowering mathematicians that Dr. Vyshnevska now outranks them all in courage—earning her a hero's applause!",
        tag: "Public Honor + Core & Sofiya 💗",
        effects: { affection: { sofiya: 9 }, bimba: 6, battalion: 3 },
        next: "sofiya_ch_2_b"
      },
      {
        label: "Fold the graphite-smudged pocket square back over your heart: \"I'll keep the war paint as proof that angels occasionally fix steam turbines.\"",
        tag: "Old-World Romance + Sofiya 💗",
        effects: { affection: { sofiya: 11 }, suspicion: -2 },
        next: "sofiya_ch_2_c"
      }
    ]
  },

  sofiya_ch_2_a: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        text: "Using the clean corner of the linen square, I buff both lenses of her round spectacles until they gleam, then slide the wire temples gently back behind her ears."
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Half-Smile",
        sfx: "heart",
        text: "\"Nothing for Moscow to be alarmed about, Dr. Vyshnevska. Merely sympathetic harmonic resonance—entirely natural when my own pulse was racing watching you vanish into that steam.\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Glowing Behind Glasses", emote: "💗" }
        },
        text: "\"...Oh, now that my lenses are clean, you're even closer than I estimated without them! Thank you, Petro... for worrying, and for the handkerchief.\""
      },
      {
        text: "She touches her newly clean cheek with two shy fingertips, smiling so warmly the cyan glow of `Bimba-1` seems to brighten."
      }
    ],
    next: "sofiya_ch_2_end"
  },

  sofiya_ch_2_b: {
    bg: "lab",
    music: "comedy",
    lines: [
      {
        text: "Slipping her cleaned spectacles back onto her nose first with a quiet wink, I turn toward the three dusty Moscow theoreticians crawling out from under Pew Four."
      },
      {
        speaker: "bolbochan",
        protagMood: "Chief Designer Decree",
        text: "\"Gentlemen of the Academy! Take note for your memoirs: while three able-bodied Hilbert-space specialists inspected floor dust, Dr. Sofiya Vyshnevska saved Centrifuge Three armed solely with a wool shawl. Today's butter ration goes unanimously to Bench Two!\""
      },
      {
        speakerName: "Junior Mathematician Zilberman",
        speakerTitle: "Sheepish Applause",
        text: "\"Hear, hear! Long live Dr. Vyshnevska—Empress of Thermodynamics!\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Blushing Curtsy", emote: "😳" }
        },
        text: "\"Oh, stop, you're embarrassing me in front of the whole nave, Petro! Though... if they really insist about the butter, we can bake something proper with it later...\""
      }
    ],
    next: "sofiya_ch_2_end"
  },

  sofiya_ch_2_c: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        sfx: "heart",
        protagMood: "Chivalrous Keepsake",
        text: "Lowering her spectacles gently back into place, I fold the linen pocket square neatly with the tiny smudge of graphite grease tucked inside and slip it back into my left breast pocket—directly over my ribs."
      },
      {
        speaker: "bolbochan",
        text: "\"Knights in medieval ballads carried silk ribbons into battle, Sofiya. In a monastery reactor hall, a spot of Centrifuge Three soot from its bravest chemist will bring me far better luck.\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Hands on Flushed Cheeks", emote: "💗" }
        },
        text: "\"You are impossible! First I have to wash soot off my sleeve, and now you won't even let me launder your pocket square! ...Just promise me you won't walk into live steam either, Petro.\""
      },
      {
        speaker: "bolbochan",
        text: "\"Deal—provided we always inspect dangerous valves as a pair.\""
      }
    ],
    next: "sofiya_ch_2_end"
  },

  sofiya_ch_2_end: {
    bg: "lab",
    music: "lab",
    lines: [
      {
        text: "Within twenty minutes I fit a freshly machined steel cotter pin onto Centrifuge Three's relief valve while Sofiya hangs her damp wool shawl over a warm heavy-water return pipe to dry."
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Secret Warm Smile", emote: "🌸" }
        },
        text: "\"All pressures nominal again, Chief Designer. Come by the south apse glasshouse when your calculations are done—my mint pots loved that burst of extra humidity!\""
      },
      {
        clearStage: true,
        text: "Even Zilberman bows ninety degrees from the waist every time he passes Sofiya's bench for the rest of the afternoon."
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // SOFIYA CHAPTER 3: Monastery Apothecary, Rochelle Salt & Kharkiv's UFTI
  // ---------------------------------------------------------------------------
  sofiya_ch_3: {
    bg: "lab",
    music: "lab",
    clearStage: true,
    note: "ufti_affair",
    lines: [
      {
        protagMood: "Curious Sanctuary",
        text: "Tucked behind the eastern choir screen of the monastery `lab`—where angled south lancet windows catch pale winter sun and copper return pipes from `Bimba-1` radiate steady twenty-four-degree warmth—lies Combine-404's smallest miracle."
      },
      {
        stage: {
          center: { char: "sofiya", mood: "Tending Herbs & Crystals", emote: "🌿" }
        },
        text: "Everyone calls it 'Sofiya's Apothecary.' On the left shelf, rows of glass beakers grow flawless, diamond-clear **piezoelectric Rochelle-salt crystals** suspended on silk threads for our acoustic pressure sensors; on the right shelf, cracked clay pots burst with fragrant chamomile, lemon balm, peppermint, and tiny white-blossomed wild woodland strawberries."
      },
      {
        speaker: "bolbochan",
        protagMood: "Breathing In Deeply",
        text: "\"Walking five steps behind this screen is like crossing the border from Siberia to Tuscany, Sofiya. Outside it is minus twenty-six; in here you have summer mint and crystal geometry.\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Bright Welcoming Smile", emote: "🌸" }
        },
        text: "\"Welcome to the microclimate, Petro! Hold these ivory tweezers steady for me while I lift Seed Crystal Four out of its supersaturated potassium-sodium-tartrate bath—look at those orthorhombic facets!\""
      },
      {
        text: "Working shoulder to shoulder in the sunbeam, I hold the silk suspension filament while she dries a prism-sharp Rochelle-salt crystal the size of a walnut—capable of converting the faintest harmonic vibration inside `Bimba-1` into measurable millivolts."
      },
      {
        speaker: "bolbochan",
        protagMood: "Scientist's Respect",
        text: "\"Not a single twin-plane defect in the lattice. Only two laboratories in the entire Union grew crystals this clean before the war—Leningrad Ioffe, and Kharkiv's **UFTI**.\""
      },
      {
        speaker: "sofiya",
        music: "tender",
        stage: {
          center: { char: "sofiya", mood: "Nostalgic Radiance", emote: "✨" }
        },
        text: "\"Ah, Chaykovska Street in Kharkiv... You should have seen the **Ukrainian Physico-Technical Institute** in thirty-two and thirty-three, Petro, when I was a twenty-year-old junior lab assistant washing quartz Dewar flasks for Lev Shubnikov's cryogenics wing!\""
      },
      {
        speaker: "sofiya",
        text: "\"It felt as though the whole twentieth century lived on one sunny hilltop! In October thirty-two—barely months after Cockcroft and Walton in Cambridge—Sinelnikov, Leipunsky, Valter, and Latyshev split the lithium atom right down the hall! Niels Bohr came to visit; Paul Dirac walked our corridors in silence; Fritz Houtermans filled café napkins with equations for how stars burn!\""
      },
      {
        speaker: "bolbochan",
        music: "comedy",
        protagMood: "Fond Academic Grin",
        text: "\"And unless Kyiv physics rumors exaggerated wildly, young **Lev Landau** terrorized the institute tennis court?\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Laughing Memory", emote: "🤭" }
        },
        text: "\"Oh, 'Dau' was an absolute menace! Skinny as a heron in blazing white shorts, holding his tennis racket like a frying pan! He couldn't hit a backhand over the net to save his life, yet if a visiting professor beat him six-love, Landau would ambush the poor man at the chalkboard after supper with a 'Theoretical Minimum' integral until the victor begged for mercy!\""
      },
      {
        speaker: "sofiya",
        text: "\"He hung a sign on his office door warning *'Beware, He Bites!'*—yet when my cousin couldn't afford textbooks, Dau quietly left three German monographs on my bench pretending he 'hated their font.'\""
      },
      {
        music: "tender",
        stage: {
          center: { char: "sofiya", mood: "Quiet Sorrow & Strength", emote: "" }
        },
        text: "Her fingers brush a green peppermint leaf in the clay pot, the laughter fading gently into solemn remembrance."
      },
      {
        speaker: "sofiya",
        text: "\"And then came thirty-seven—the **UFTI Affair**. Overnight, the NKVD declared Europe's finest physics institute a 'Gestapo-Trotskyist sabotage center.' Lev Shubnikov—who liquefied hydrogen and mentored us all—was shot that November alongside Rozenkevich and Gorsky. They didn't even tell Olga Trapeznikova he was dead while she carried their child.\""
      },
      {
        speaker: "sofiya",
        text: "\"Alexander Weissberg and Fritz Houtermans—anti-fascist refugees who came to Kharkiv believing socialism would shelter science—were tortured in prison and handed straight over to the Gestapo on the bridge at Brest-Litovsk in forty. Landau himself only survived Lubyanka because Pyotr Kapitsa wrote frantic letters to the Kremlin swearing Soviet cryogenics would collapse without him.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Awed Quiet",
        text: "\"And you, Sofiya? How did a junior chemist from Shubnikov's corridor end up in a Ural monastery instead of an unmarked Kharkiv ravine?\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Humble Grace", emote: "🌸" }
        },
        text: "\"Five years in a Karaganda camp pharmacy under Article 58-10 for refusing to testify that Shubnikov poisoned liquid nitrogen... until someone in Moscow realized `Bimba-1` needed piezoelectric lattices and heavy-water purification more than Karaganda needed iodine.\""
      },
      {
        text: "She pours warm distilled water gently around the roots of the chamomile pot, every movement unhurried and luminous in the winter sunbeam."
      },
      {
        speaker: "bolbochan",
        protagMood: "Deep Admiration",
        text: "\"Look at me a moment, Sofiya Ivanivna. Academician Krutov climbed over UFTI corpses into Academy leather armchairs and turned venomous. Half of Moscow turned cynical. You walked through 1937 and five years of barbed wire—and the very first thing you did with waste reactor heat was grow peppermint for sick guards and wild strawberries in January. How?\""
      },
      {
        speaker: "sofiya",
        sfx: "heart",
        stage: {
          center: { char: "sofiya", mood: "Luminous Gentle Smile", emote: "🍓" }
        },
        text: "Reaching into the smallest clay pot beneath the sunny monastery pane, she pinches the stem of a single, jewel-red winter woodland strawberry—barely the size of a thimble, impossibly fragrant—and holds it up toward my lips."
      },
      {
        speaker: "sofiya",
        text: "\"Because if cruelty makes us cruel, Petro, then the men who shot Shubnikov win twice. Whereas if one tiny Kharkiv strawberry ripens behind their nuclear reactor... then life is still stubbornly smarter than tyranny. Open—chief designer's quality inspection.\""
      }
    ],
    choicePrompt: "As Sofiya holds the tiny, fragrant winter strawberry up to you in the sunlit apse, how do you accept it?",
    choices: [
      {
        label: "Accept the berry directly from her fingertips, catching her hand gently to kiss her wrist in gratitude.",
        tag: "Intimate Tenderness + Sofiya 💗",
        effects: { affection: { sofiya: 12 }, bimba: 4, suspicion: -2 },
        next: "sofiya_ch_3_a"
      },
      {
        label: "Insist on slicing the tiny strawberry cleanly in half with a clean quartz scalpel so you both taste July in January together.",
        tag: "Shared Sweetness + Sofiya 💗",
        effects: { affection: { sofiya: 11 }, bimba: 5 },
        next: "sofiya_ch_3_b"
      },
      {
        label: "Toast Lev Shubnikov and Kharkiv's UFTI silently first, promising her crystal work will never serve murderers.",
        tag: "Dissident Scientist Oath + Core ☢️",
        effects: { affection: { sofiya: 10 }, bimba: 6, samizdat: 1 },
        next: "sofiya_ch_3_c"
      }
    ]
  },

  sofiya_ch_3_a: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        sfx: "heart",
        flash: "rgba(244,192,149,0.45)",
        protagMood: "Devoted Gentleman",
        text: "Leaning forward in the narrow band of Ural winter sunlight, I take the tiny woodland strawberry straight from her fingertips—sweet, sun-warmed, bursting with impossible summer—and gently catch her wrist before she can draw back, brushing a soft kiss to the inside of her palm."
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Crimson to Her Ears", emote: "😳" }
        },
        text: "\"O-Oh...! Petro! My hands smell of peppermint and tartrate solution!\""
      },
      {
        speaker: "bolbochan",
        text: "\"Peppermint, Kharkiv sunshine, and the bravest soul in Combine-404. Best quality inspection of my career.\""
      },
      {
        text: "She presses both hands lightly to her glowing cheeks, spectacles misting faintly at the edges as she smiles down at the little strawberry plant."
      }
    ],
    next: "sofiya_ch_3_end"
  },

  sofiya_ch_3_b: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Fair Mathematician",
        text: "\"A Chief Designer who eats the sole harvest while its gardener watches deserves Kolyma. Hand me that sterile quartz spatula, Dr. Vyshnevska—symmetry demands equal distribution.\""
      },
      {
        text: "Setting the jewel-red berry on a clean watch-glass, I divide it to the half-millimeter with crystal-cleaving precision and hold one half back up to her lips just as she held it to mine."
      },
      {
        speaker: "sofiya",
        sfx: "heart",
        stage: {
          center: { char: "sofiya", mood: "Shy Bliss", emote: "💗" }
        },
        text: "Blushing rose-pink, Sofiya leans forward and takes her half from my fingers. For three quiet seconds we both close our eyes as three drops of July sun dissolve away six months of gray Ural stone."
      },
      {
        speaker: "sofiya",
        text: "\"...Somehow half a strawberry shared tastes twice as sweet as a whole basket in Kharkiv.\""
      }
    ],
    next: "sofiya_ch_3_end"
  },

  sofiya_ch_3_c: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Solemn Oath",
        text: "Taking the tiny red berry gently from her fingers, I pause in the sunbeam beside the gleaming Rochelle-salt prism."
      },
      {
        speaker: "bolbochan",
        text: "\"To Lev Shubnikov, to Kharkiv's golden hill, and to your hands, Sofiya. I swear to you on this crystal: the men who destroyed UFTI will never use what we build in this monastery to destroy anyone else.\""
      },
      {
        speaker: "sofiya",
        sfx: "heart",
        stage: {
          center: { char: "sofiya", mood: "Deep Trust & Wonder", emote: "✨" }
        },
        text: "\"...I already suspected what was hidden inside your resonance notebooks, Petro Mykolayovych. Whenever you need a chemist's hand on that lock—you already have mine.\""
      },
      {
        text: "Tasting the sweet woodland berry, our silent alliance is sealed deeper than any Kremlin decree."
      }
    ],
    next: "sofiya_ch_3_end"
  },

  sofiya_ch_3_end: {
    bg: "lab",
    music: "lab",
    lines: [
      {
        text: "Mounting the harvested Rochelle-salt crystal carefully into `Bimba-1`'s brass transducer housing, the oscilloscope needle settles into a pure, crystalline sine wave."
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Tucking Mint in Pocket", emote: "🌿" }
        },
        text: "Before I return to the main drafting table, Sofiya tucks a fresh sprig of green peppermint into my breast pocket—leaving its clean summer scent hovering beside my lapel all evening."
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // SOFIYA CHAPTER 4: Quartz Muffle Furnace Medivnyky & The Sentry Ruse
  // ---------------------------------------------------------------------------
  sofiya_ch_4: {
    bg: "lab",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Suspicious Nose",
        protagEmote: "👃",
        text: "At twenty-three forty-five on December eighteenth—St. Nicholas's Eve by the old Kyiv calendar—a profoundly illegal phenomenon drifts past the glowing cyan cylinder of `Bimba-1`."
      },
      {
        text: "Normally the monastery `lab` smells of ozone, beeswax vacuum grease, and wet stone. Tonight, the nave smells unmistakably, intoxicatingly of **warm buckwheat honey, toasted almonds, ground cloves, and Ceylon cinnamon**."
      },
      {
        stage: {
          center: { char: "sofiya", mood: "Caught With Crucible Tongs!", emote: "🍪" }
        },
        text: "Rounding Analytical Bench Four on silent felt soles, I discover Dr. Sofiya Vyshnevska kneeling in a white apron before a brand-new, uncontaminated **fused-quartz laboratory muffle furnace**, clutching long nickel crucible tongs and watching a precision platinum-rhodium thermocouple dial!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Deadpan Inspector",
        text: "\"Fascinating experiment, Dr. Vyshnevska. Either heavy hydrogen has spontaneously transmuted into a Poltava Christmas fair, or you are baking pastries inside a four-thousand-ruble state spectrographic furnace.\""
      },
      {
        speaker: "sofiya",
        flash: "rgba(244,192,149,0.4)",
        stage: {
          center: { char: "sofiya", mood: "Guilty Scarlet Blush!", emote: "😳" }
        },
        text: "\"EEK—! Petro! You scared ten years off my half-life! Look—the quartz chamber arrived straight from the Leningrad glassworks this morning, completely sterile, never touched a single milligram of uranium or lead!\""
      },
      {
        speaker: "sofiya",
        text: "\"Tomorrow is St. Mykolai's Day! Back home in Kharkiv and Kyiv, nobody wakes up on December nineteenth without ***medivnyky***—spiced honey biscuits—under their pillow! Klava traded me buckwheat honey and six crushed almonds, I synthesized ultra-pure sodium bicarbonate for leavening, and at 178.5 degrees Celsius the Maillard reaction is practically poetry!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Delighted Accomplice",
        text: "\"Reagent-grade baking soda and thermocouple-calibrated *medivnyky* accurate to half a degree Kelvin. Academician Kravchuk would nominate you for the Nobel Prize in Confectionery—\""
      },
      {
        music: "crisis",
        shake: true,
        sfx: "stamp",
        text: "*THUD-THUD-CLANK!* Heavy hobnailed guard boots halt abruptly right outside the arched oak doors of the monastery lab! A brass-bound rifle butt taps the timber as a sleepy, nasal voice calls through the iron grille:"
      },
      {
        speakerName: "Perimeter Sentry Yegorov",
        speakerTitle: "2nd Platoon (Sniffing Loudly)",
        text: "\"*sniff-sniff*... Uh, Specialists inside Sector One?! Open the inspection hatch! Why does the secret atomic hall smell exactly like my Aunt Pelageya's gingerbread kitchen in Tambov?!\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Cute Panic!", emote: "😱" }
        },
        text: "\"*(Oh no! Yegorov isn't one of Starshina Chumak's regulars—he's a temporary transfer from the Sverdlovsk garrison! If he reports unauthorized food synthesis in laboratory apparatus, Major Voronova will have to confiscate the furnace!)*\""
      },
      {
        speaker: "bolbochan",
        music: "comedy",
        protagMood: "Relativistic Bluff Mode",
        protagEmote: "🥽",
        text: "\"*(Keep your eye on that thermocouple so the bottoms don't scorch—leave Tambov's finest to me!)*\""
      },
      {
        sfx: "geiger",
        text: "Snatching a pair of thick green glass welding goggles over my eyes and clapping a rubber respirator mask loosely against my chin, I crank the audio speaker on a harmless calibration pulse-generator until it clicks like an angry machine gun, then slide open the small iron door-grille!"
      },
      {
        speaker: "bolbochan",
        text: "\"STAND BACK THREE METERS FROM THE KEYHOLE, COMRADE SENTRY, IF YOU VALUE YOUR EYEBROWS!!\""
      },
      {
        speakerName: "Perimeter Sentry Yegorov",
        speakerTitle: "Jumping Backward!",
        text: "\"GAAH! Wh-what's clicking in there, Comrade Chief Designer?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Doomsday Physicist",
        text: "\"You are inhaling trace **Trans-Uranic Cinnamaldehyde Beta-Esters** from Bimba-1's midnight parity inversion! Every textbook in Göttingen warns that heavy-isotope orbital decay mimics hot honey and cloves roughly ninety seconds before turning unshielded moustaches bright chartreuse!\""
      },
      {
        speakerName: "Perimeter Sentry Yegorov",
        speakerTitle: "Clutching His Upper Lip!",
        text: "\"CH-CHARTREUSE?! GREEN?! Holy saints, I'm getting married on furlough in March! I smelled NOTHING, Comrade Professor—carrying on down the east corridor at double-time!!\""
      },
      {
        text: "*CLATTER-CLATTER-SPRINT!* Hobnailed boots vanish down the stone cloister at Olympic speed. I slide the iron grille shut, push the green welding goggles up onto my forehead, and turn back toward Bench Four."
      },
      {
        music: "tender",
        stage: {
          center: { char: "sofiya", mood: "Laughing Behind Hands", emote: "🤭" }
        },
        text: "Sofiya has sunk onto a laboratory stool clutching her ribs, laughing so silently and helplessly that bright tears sparkle behind her round spectacles."
      },
      {
        speaker: "sofiya",
        text: "\"*Trans-uranic cinnamaldehyde beta-esters*?! Turning moustaches chartreuse?! Petro Mykolayovych, you kept a face carved out of marble while spouting the most shameless alchemy since Paracelsus!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Dignified Baker's Assistant",
        text: "\"Pure applied psychology, Dr. Vyshnevska—and your thermocouple just hit 180.0 Celsius.\""
      },
      {
        stage: {
          center: { char: "sofiya", mood: "Presenting Warm Medivnyky", emote: "⭐" }
        },
        text: "Gasping softly, she clicks off the quartz muffle coils and slides out a platinum-foil sheet bearing eight golden-brown, six-pointed star *medivnyky* biscuits, each glazed with a drop of shiny honey water and half a toasted almond pressed into its heart."
      },
      {
        speaker: "sofiya",
        sfx: "heart",
        text: "Blowing gently on the warmest star until it won't burn, she holds it out on a clean filter-paper doily beside the soft cyan glow of `Bimba-1`. \"Happy St. Mykolai's Eve, Petryk. Since your father Mykola carries the saint's own name... tonight we wish health to him across all the snow of Siberia.\""
      }
    ],
    choicePrompt: "Over warm honey-almond medivnyky beside the glowing blue core at midnight, how do you celebrate?",
    choices: [
      {
        label: "Clink two honey stars together softly: \"To Mykola Bolbochan, to St. Mykolai—and to the sweetest baker in all of physics.\"",
        tag: "Heartfelt Toast + Sofiya 💗",
        effects: { affection: { sofiya: 11 }, suspicion: -3 },
        next: "sofiya_ch_4_a"
      },
      {
        label: "Brush a tiny crumb of honey glaze gently from the corner of her lip with your thumb while praising her 'Maillard symmetry.'",
        tag: "Romantic Flutter + Sofiya 💗",
        effects: { affection: { sofiya: 12 }, bimba: 3 },
        next: "sofiya_ch_4_b"
      },
      {
        label: "Help her wrap five warm *medivnyky* stars in filter paper to slip secretly beside Prof. Ostap's, Darya's, and Marta's pillows!",
        tag: "Secret St. Mykolai Mission! 🌟",
        effects: { affection: { sofiya: 10, darya: 3, marta: 3 }, battalion: 3, samizdat: 1 },
        next: "sofiya_ch_4_c"
      }
    ]
  },

  sofiya_ch_4_a: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Moved Beyond Words",
        sfx: "heart",
        text: "Hearing my childhood diminutive *Petryk*—the name on my mother's 1933 cherry jar—spoken in Sofiya's warm voice over fresh honey biscuits catches in my throat for a second before I tap my biscuit star gently against hers."
      },
      {
        speaker: "bolbochan",
        text: "\"To my father Mykola wherever the northern rails run tonight—and to you, Sofiya, for smuggling home into a fortress.\""
      },
      {
        text: "The biscuit is crisp at the six star-points, tender and warm with clove and buckwheat honey in the center. Sofiya watches my face anxiously until I close my eyes in sheer bliss, making her beam from ear to ear."
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Happy Glow", emote: "💗" }
        },
        text: "\"178.5 Celsius vindicated! Take a second star for your coat pocket—chief designers burn twice the calories bluffing sentries.\""
      }
    ],
    next: "sofiya_ch_4_end"
  },

  sofiya_ch_4_b: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        text: "Taking a bite of the warm, fragrant honey-almond biscuit while Sofiya nibbles hers beside me, I notice a glistening amber speck of honey glaze caught right at the corner of her smile."
      },
      {
        speaker: "bolbochan",
        protagMood: "Soft Teasing Touch",
        sfx: "heart",
        text: "\"Magnificent Maillard kinetics, Dr. Vyshnevska—hundred out of a hundred, save for one uncontained trace sample right... here.\""
      },
      {
        flash: "rgba(244,192,149,0.45)",
        stage: {
          center: { char: "sofiya", mood: "Frozen Strawberry-Pink!", emote: "😳" }
        },
        text: "When my thumb gently brushes the corner of her lower lip to lift away the speck of warm honey, Sofiya inhales softly—her round spectacles catching two twin moons of cyan reactor light—and forgets how to breathe for four full seconds."
      },
      {
        speaker: "sofiya",
        text: "\"Y-You really must warn a chemist before conducting direct tactile sampling, Petro...! My heart cannot survive two surprises in one shift!\""
      }
    ],
    next: "sofiya_ch_4_end"
  },

  sofiya_ch_4_c: {
    bg: "lab",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "St. Mykolai's Deputy",
        text: "\"After eating one glorious star each for quality control, Dr. Vyshnevska—proper Kyiv tradition demands St. Mykolai work stealthily before dawn. Pass me five clean filter-paper cones.\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Conspiratorial Joy", emote: "✨" }
        },
        text: "\"Oh, yes! One for Prof. Ostap's coat pocket, one for Darya's guard post, one beside Marta's voltmeter, one for Klava's boiler hatch—and dare we leave one anonymously outside Major Voronova's oak door?\""
      },
      {
        speaker: "bolbochan",
        text: "\"Especially outside Major Voronova's door. Watching her open an investigation into treasonously delicious pastry will warm all of January.\""
      },
      {
        text: "Laughing like schoolmates skipping vespers, we fold five neat white filter-paper stars tied with blue titration string."
      }
    ],
    next: "sofiya_ch_4_end"
  },

  sofiya_ch_4_end: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        text: "Wiping the quartz furnace spotless so not a single almond crumb betrays our midnight bakery, we air out the monastery transom for two brisk minutes until only faint winter snow and cinnamon linger."
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Warm Goodnight", emote: "⭐" }
        },
        text: "\"Sweet dreams, Petro dear. And thank you for saving both my biscuits and Sentry Yegorov's wedding mustache.\""
      },
      {
        clearStage: true,
        text: "Back in the barracks, Prof. Ostap discovers a warm honey star inside his felt boot at dawn and smiles silently at the ceiling."
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // SOFIYA CHAPTER 5: Ice-Storm Blackout, One Blanket & "Nich Yaka Misyachna"
  // ---------------------------------------------------------------------------
  sofiya_ch_5: {
    bg: "lab",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Listening to the Gale",
        text: "All evening, freezing rain and Ural mountain gales hammer the high-voltage transmission pylons climbing down from the gorge hydroelectric dam."
      },
      {
        shake: true,
        flash: "rgba(56,217,245,0.65)",
        sfx: "geiger",
        text: "At twenty-one thirty, a muffled thunderclap echoes down the valley as ice-weighted cables snap. Every incandescent lamp, circulation pump, and steam radiator in the monastery `lab` dies in a single heartbeat!"
      },
      {
        text: "Pitch darkness swallows the stone vaults—and then our eyes adjust to something breathtaking."
      },
      {
        text: "With all harsh electric bulbs extinguished, the silent, twelve-meter cylindrical quartz-windowed tank of **Bimba-1** transforms the ancient Orthodox nave into an underwater cathedral of pure, luminous sapphire-cyan **Cherenkov light**, throwing giant silver fern-shadows of window frost across the frescoed dome."
      },
      {
        speaker: "bolbochan",
        protagMood: "Calm Assessment",
        text: "\"Gravity-fed cadmium safety rods dropped automatically on power loss—core reactivity subcritical and stable. Don't move in the dark, Sofiya; there's glass on Bench Three. I'm coming to you.\""
      },
      {
        stage: {
          center: { char: "sofiya", mood: "Illuminated in Sapphire", emote: "❄️" }
        },
        text: "Guided by the dreamlike blue radiance of the core, I reach the titration aisle where Sofiya stands rubbing her upper arms as the unheated stone hall's temperature begins plummeting fast."
      },
      {
        speaker: "sofiya",
        text: "\"The diesel emergency generator in the courtyard shed always takes twenty minutes of blowtorch pre-heating when it's thirty below... Brrr—monastery granite remembers the Ice Age remarkably fast, doesn't it?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Resourceful Gentleman",
        text: "\"Bimba-1's outer thermal water jacket will stay thirty-eight degrees for hours, and the emergency first-aid locker holds one wide, lead-free Carpathian wool blanket. Come—doctor's orders go both ways tonight.\""
      },
      {
        text: "Setting a low wooden reagent crate directly against the pleasantly warm curved steel outer casing of `Bimba-1`, I shake out the thick wool blanket and drape it squarely around both of our shoulders as we sit side by side in the sapphire hush."
      },
      {
        sfx: "heart",
        stage: {
          center: { char: "sofiya", mood: "Nestled Close Under Wool", emote: "😳" }
        },
        text: "One single blanket for two adults leaves zero room for formal Soviet spacing. Sofiya's warm shoulder tucks naturally under mine; when I pull the wool edges snug to keep the floor draft off her ankles, her fingers brush mine in the folds and quietly stay there."
      },
      {
        speaker: "sofiya",
        text: "\"...Look up at the vaulted ceiling, Petro. Without the electric glare, the blue water ripples through the sight-ports look just like midsummer moonlight over the Dnipro slopes.\""
      },
      {
        text: "Resting her temple lightly against my shoulder while our breaths rise in faint silver plumes, Sofiya begins to hum—then sing barely above a whisper, in a clear, velvety alto that makes the ancient monastery stone resonate like a cello:"
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Singing Softly", emote: "🌙" }
        },
        text: "\"*Ніч яка місячна, зоряна, ясная — видно, хоч голки збирай... Вийди, коханая, працею зморена, хоч на хвилиночку в гай...*\""
      },
      {
        protagMood: "Enchanted Stillness",
        text: "*What a moonlit, starry, luminous night—so bright one could gather dropped needles... Come out, my beloved, weary from labor, if only for a moment into the grove.* Mykhailo Starytsky's timeless serenade, drifting beneath a secret nuclear cylinder two thousand kilometers from home."
      },
      {
        text: "On the second stanza, I join her in a quiet baritone harmony. When the final chord fades into the gentle ticking of cooling pipes, neither of us lets go of the hand hidden beneath the wool blanket."
      },
      {
        speaker: "sofiya",
        sfx: "heart",
        stage: {
          center: { char: "sofiya", mood: "Shy Upward Gaze", emote: "💓" }
        },
        text: "Slowly, Sofiya turns her face upward toward mine. Because her cheek was resting on my wool coat shoulder, her round wire-rimmed spectacles sit charmingly tilted five degrees askew, catching the blue Cherenkov shimmer in her wide hazel eyes."
      },
      {
        speaker: "bolbochan",
        protagMood: "Whispered Tenderness",
        text: "\"Your optics have suffered an orbital perturbation, Sofiya... Allow me.\""
      },
      {
        text: "Instead of straightening her spectacles, I slip them gently off by the thin gold-wire temples and fold them safely into her lap—so nothing hard or cold stands between us."
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Eyes Fluttering Closed", emote: "💗" }
        },
        text: "\"...Petro...\" Her breath touches my chin, warm with peppermint; her eyelashes flutter shut as I cup her cheek and lean down the last silent inch—"
      },
      {
        music: "comedy",
        shake: true,
        flash: "rgba(255,235,150,0.85)",
        text: "*CHUGGA-BANG-ZZZZZZT!!* Twenty floodlights blaze simultaneously to blinding yellow life overhead while the brass wall speaking-tube blasts Marta Lindemann's triumphant shriek straight into our ears:"
      },
      {
        speaker: "marta",
        text: "\"*JA! BEHOLD THE RESURRECTION OF PROMETHEUS, HERR DOKTOR! MY ESPRESSO COIL LIVES AGAIN!!*\""
      },
      {
        stage: {
          center: { char: "sofiya", mood: "Hiding Scarlet Face!", emote: "🙈" }
        },
        text: "Blinking blindly without her glasses, glowing crimson from collarbone to hairline, Sofiya lets out a tiny squeak and buries her entire face straight against my chest beneath the wool blanket, shoulders shaking with mortified, joyful laughter!"
      }
    ],
    choicePrompt: "With emergency lights blazing and Sofiya hiding her crimson face against your chest, what do you do?",
    choices: [
      {
        label: "Keep one arm securely around her under the blanket and kiss the crown of her hair anyway—refusing to let Marta's coffee win!",
        tag: "Undeterred Romance + Sofiya 💗",
        effects: { affection: { sofiya: 13 }, suspicion: -2 },
        next: "sofiya_ch_5_a"
      },
      {
        label: "Call calmly into the speaking-tube that 'optical recalibration requires three more minutes' before gently returning her glasses.",
        tag: "Smooth Gentleman + Core & Sofiya 💗",
        effects: { affection: { sofiya: 11 }, bimba: 4, suspicion: -3 },
        next: "sofiya_ch_5_b"
      },
      {
        label: "Whisper the closing line of *Nich Yaka Misyachna* in her ear and promise the next moonlit night won't have diesel generators.",
        tag: "Poetic Promise + Sofiya 💗",
        effects: { affection: { sofiya: 12 }, samizdat: 1 },
        next: "sofiya_ch_5_c"
      }
    ]
  },

  sofiya_ch_5_a: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        sfx: "heart",
        protagMood: "Unbothered Suitor",
        text: "Ignoring twenty thousand watts of Soviet tungsten lighting and Fraulein Lindemann's caffeinated gloating, I wrap my arm more snugly around Sofiya's shoulders under the Carpathian blanket and press a warm, unhurried kiss into her soft hair—and then a second right onto her forehead when she peeks up."
      },
      {
        speaker: "bolbochan",
        text: "\"Diesel generators may interrupt timing, *kokhana*, never intention.\""
      },
      {
        speaker: "sofiya",
        flash: "rgba(244,192,149,0.45)",
        stage: {
          center: { char: "sofiya", mood: "Dazzled & Radiant", emote: "💗" }
        },
        text: "\"*Kokhana...* Oh, Petro Mykolayovych, thank goodness my glasses are in my lap or they would have melted clean through the frames!\""
      },
      {
        text: "Her fingers tighten warmly on my lapel before she slips her spectacles shyly back on, humming the melody under her breath."
      }
    ],
    next: "sofiya_ch_5_end"
  },

  sofiya_ch_5_b: {
    bg: "lab",
    music: "comedy",
    lines: [
      {
        text: "Keeping one arm warmly around Sofiya while she recovers her breath against my lapel, I lean six inches sideways toward the brass speaking-tube whistle."
      },
      {
        speaker: "bolbochan",
        protagMood: "Imperturbable Chief",
        text: "\"Acknowledged, Fraulein Lindemann. Hold power draw steady for three minutes—Dr. Vyshnevska and I are finalizing close-range Cherenkov optical alignment.\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Playful Pinch & Blush", emote: "😳" }
        },
        text: "\"*'Close-range optical alignment'*?! You silver-tongued rogue! Give me back my spectacles before someone walks around the tank and sees me squinting like a mole!\""
      },
      {
        text: "Laughing softly, I slide her wire frames gently back onto her nose, brushing her warm cheek once more with my thumb."
      }
    ],
    next: "sofiya_ch_5_end"
  },

  sofiya_ch_5_c: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        sfx: "heart",
        protagMood: "Lyric Promise",
        text: "Bending my head close to her ear beneath the shelter of the wool shawl, I murmur the final Ukrainian line in a quiet baritone: \"*'Ти не лякайся, що ніженьки босії — змочиш в холодну росу; я ж тебе, вірная, аж до хатиноньки на руках однесу...'*\""
      },
      {
        speaker: "bolbochan",
        text: "\"Next time the moon rises over real trees instead of reactor glass, Sofiya, there won't be a diesel generator within a hundred versts.\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Touched to the Core", emote: "💗" }
        },
        text: "\"...I shall hold you to that verse too, Petro. Every single syllable.\""
      },
      {
        text: "When I slip her spectacles gently back into place, her hazel eyes shine brighter than all twenty lamps overhead."
      }
    ],
    next: "sofiya_ch_5_end"
  },

  sofiya_ch_5_end: {
    bg: "lab",
    music: "lab",
    lines: [
      {
        text: "As radiator steam clanks warmly back through the monastery pipes, we fold the Carpathian wool blanket together—carefully, corner to corner, lingering as the square halves and quarters bring our hands together each time."
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Lingering Smile", emote: "🌙" }
        },
        text: "\"Never thought I would thank an Ural ice storm, Chief Designer... Good night, Petro.\""
      },
      {
        clearStage: true,
        text: "All night long, the melody of *Nich Yaka Misyachna* hums quietly behind my ribs."
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // SOFIYA CHAPTER 6: Kravchuk's Polynomials, Peaceful Core & Spring Cherries
  // ---------------------------------------------------------------------------
  sofiya_ch_6: {
    bg: "lab",
    music: "lab",
    clearStage: true,
    note: "kravchuk_math",
    lines: [
      {
        protagMood: "Master Architect",
        sfx: "geiger",
        text: "Two o'clock in the morning, late winter. Every Moscow directive stacked on my drafting board demands one thing by March: that **Bimba-1** cross prompt supercriticality—turning nuclear physics into a hammer for generals and secret policemen."
      },
      {
        stage: {
          center: { char: "sofiya", mood: "Solemn Co-Conspirator", emote: "🔬" }
        },
        text: "At the foot of the glowing cyan cylindrical vessel stand only two people in the entire monastery hall: Chief Prisoner-Designer #0404-Kyiv, and Lead Lattice Chemist #0412-Kharkiv, guarding three newly sintered boron-cadmium-silicate moderator rods."
      },
      {
        speaker: "sofiya",
        text: "\"Perimeter sentry changed twenty minutes ago, Petro. Major Voronova's duty log marks this window as 'routine heavy-water purity calibration.' Show me the spacing matrix one final time.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Tribute to a Mentor",
        text: "Unrolling a sheet of graph paper hidden inside the false cardboard backing of a Soviet steam table, I trace a sequence of discrete binomial weight functions written in Kyiv ink."
      },
      {
        speaker: "bolbochan",
        text: "\"Ten years ago at Kyiv University, **Academician Mykhailo Kravchuk** taught us a family of discrete orthogonal functions—*Krawtchouk polynomials*—capable of diagonalizing coupled harmonic lattices with surgical perfection. In thirty-eight, the NKVD slandered that gentle genius and sent him to freeze to death in Kolyma.\""
      },
      {
        speaker: "bolbochan",
        text: "\"Tonight, Kravchuk's mathematics gets the last word over his executioners. Look at how your gadolinium-boron micro-crystals are spaced along Moderator Rod Seven according to his fifth-order polynomial roots.\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Awestruck Realization", emote: "✨" }
        },
        text: "\"Wait... At thermal operating temperatures, the polynomial nodes sit completely transparent to slow neutrons—so Bimba-1 generates steady megawatts of glorious steam heat, turbine electricity, and medical isotopes...\""
      },
      {
        speaker: "sofiya",
        text: "\"...Whereas the instant *anyone* tries to slam the core into prompt weaponized supercriticality, Doppler broadening shifts the neutron spectrum squarely onto all five Kravchuk resonance peaks at once—quenching the chain reaction into a harmless sapphire Cherenkov pulse! **It can warm a city, Petro—it can NEVER flatten one!**\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Gravity",
        text: "\"And once sintered inside quartz-clad graphite, no Moscow auditor—least of all a plagiarist like Academician Krutov—can detect the non-uniform crystal distribution without smashing the entire core to dust.\""
      },
      {
        speaker: "bolbochan",
        text: "\"Still, I must ask one last time before we turn the bolts, Sofiya. Under Article 58, encoding a permanent pacifist lock into a Kremlin superweapon carries only one sentence if discovered.\""
      },
      {
        speaker: "sofiya",
        music: "tender",
        stage: {
          center: { char: "sofiya", mood: "Unshakeable Calm", emote: "🌸" }
        },
        text: "\"Article 58 called my Uncle Mykola's lilacs and Lev Shubnikov's liquid hydrogen treason too, Petro. Saving innocent cities with Kyiv algebra and Kharkiv chemistry is the purest loyalty to science I have ever touched. Hand me the hoist grip.\""
      },
      {
        text: "Climbing the iron gantry catwalk together above the luminous cyan top-plate of `Bimba-1`, we fit Moderator Rod Assembly Seven into the central seal lock."
      },
      {
        text: "Sofiya places both of her gloved hands on the brass winch wheel; I step behind her and cover her hands steadily with mine."
      },
      {
        sfx: "geiger",
        flash: "rgba(56,217,245,0.7)",
        text: "Turn by slow, silent turn, we lower Kravchuk's hidden safeguard deep into the heavy-water heart of `Bimba-1`. Below the quartz viewport, a ring of pure, tranquil sapphire light blooms outward—and the reactor's background hum settles into a deep, resonant, peaceful C-major chord."
      },
      {
        speaker: "bolbochan",
        protagMood: "Triumphant Peace",
        text: "\"Resonance locked. Negative temperature coefficient verified across all six quadrants. Prometheus keeps his fire for hearths and lamps—not graveyards.\""
      },
      {
        text: "On the main console dial, thermal kilowatt output climbs smoothly along a silk-steady curve, warming the monastery hall without a single erratic neutron spike."
      },
      {
        sfx: "heart",
        stage: {
          center: { char: "sofiya", mood: "Removing Gloves, Eyes Shining", emote: "💗" }
        },
        text: "Descending to the monastery stone floor beside the warm cyan cylinder, Sofiya pulls off her protective leather gauntlets, lets them drop onto the bench, and steps straight into my arms—interlacing all ten of her warm, bare fingers with mine."
      },
      {
        speaker: "sofiya",
        text: "\"No blankets or diesel blackouts needed for an excuse tonight, Petro Mykolayovych. Look what our hands built together in a place meant to break us.\""
      },
      {
        text: "Above us in the shadowy Orthodox dome, the painted seraphim seem to guard our corner of cyan twilight in gentle benediction."
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Wholehearted Love", emote: "❤️" }
        },
        text: "\"Listen to me, Petryk. When March comes—whether we outwit Moscow's commission right here or vanish behind a curtain of harmless Cherenkov aurora—I don't want medals, or Academy titles, or another lonely bench.\""
      },
      {
        speaker: "sofiya",
        text: "\"I want a small whitewashed house with a sunny windowsill for crystal jars, a kettle that never fears midnight knocks, and sour-cherry trees planted beside *you*.\""
      }
    ],
    choicePrompt: "Beside the tamed sapphire glow of Bimba-1, with Sofiya's fingers laced tightly through yours, how do you answer her vow?",
    choices: [
      {
        label: "Lift her chin gently and kiss her properly in the sapphire glow—sealing both your peaceful reactor and your life together.",
        tag: "True Love Kiss + Sofiya 💗",
        effects: { affection: { sofiya: 15 }, bimba: 7, suspicion: -4 },
        next: "sofiya_ch_6_a"
      },
      {
        label: "Hold her close against your heart and promise in Ukrainian: \"Every spring cherry blossom my mother never saw, we will plant together.\"",
        tag: "Sacred Ukrainian Vow + Sofiya 💗",
        effects: { affection: { sofiya: 14 }, bimba: 6, samizdat: 1, suspicion: -3 },
        next: "sofiya_ch_6_b"
      },
      {
        label: "Touch the three blue cornflowers she stitched on your cuff to her cheek: \"You mended more than my coat this winter, Sofiya—you mended me.\"",
        tag: "Deep Emotional Bond + Sofiya 💗",
        effects: { affection: { sofiya: 14 }, bimba: 5, suspicion: -5 },
        next: "sofiya_ch_6_c"
      }
    ]
  },

  sofiya_ch_6_a: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        sfx: "heart",
        flash: "rgba(56,217,245,0.45)",
        protagMood: "Complete Devotion",
        text: "This time no emergency generator dares interrupt. Slipping one hand gently beneath her jawline while keeping our other hands intertwined between our chests, I lean down in the tranquil sapphire light of `Bimba-1` and kiss Sofiya Vyshnevska—slowly, tenderly, wholly."
      },
      {
        text: "Her breath sighs softly against my lips—tasting faintly of honey and peppermint—as her free hand rises to curl into the wool at the nape of my neck, holding me with all the quiet, unbreakable strength that carried her through Kharkiv and Karaganda."
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Radiant & Tear-Bright", emote: "💗" }
        },
        text: "\"...Worth every winter verst between Kharkiv and the Urals, Petryk. Every single verst.\""
      }
    ],
    next: "sofiya_ch_6_end"
  },

  sofiya_ch_6_b: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        sfx: "heart",
        protagMood: "Sacred Promise",
        text: "Drawing her wholly into my embrace until her cheek rests over my heart and the cyan glow halos her hair, I answer in the quiet Ukrainian of our homes:"
      },
      {
        speaker: "bolbochan",
        text: "\"*Обіцяю тобі, моя єдина...* I promise you, my only one: a whitewashed porch, two sunny benches for Rochelle crystals and wild strawberries, and an orchard of Poltava sour cherries where no commissar will ever count the blossoms.\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Blissful Embrace", emote: "🌸" }
        },
        text: "Rising onto her tiptoes, she kisses my cheek just beside my mustache and locks her arms around my waist, smiling through two bright, happy tears."
      }
    ],
    next: "sofiya_ch_6_end"
  },

  sofiya_ch_6_c: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        sfx: "heart",
        protagMood: "Unmasked Tenderness",
        text: "Raising my right wrist between us so the three tiny cornflower-blue stitches she sewed in October brush softly against her warm cheek, I look straight into the hazel eyes behind her spectacles."
      },
      {
        speaker: "bolbochan",
        text: "\"When they dragged me into Object-404, Sofiya, I planned only to survive and sabotage tyrants with cold equations. You didn't just mend a scorched sleeve—you reminded me what a human future actually feels like.\""
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Kissing the Blue Stitches", emote: "💗" }
        },
        text: "Turning her lips gently against my cuff, she kisses the little blue cornflowers—and then looks up to meet my kiss halfway beneath the seraphim vault."
      }
    ],
    next: "sofiya_ch_6_end"
  },

  sofiya_ch_6_end: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        sfx: "geiger",
        text: "Behind us, `Bimba-1` hums its steady, tamed C-major note—Academician Kravchuk's silent polynomials standing eternal watch inside Dr. Vyshnevska's crystal lattice."
      },
      {
        speaker: "sofiya",
        stage: {
          center: { char: "sofiya", mood: "Peaceful Dawn Smile", emote: "🌸" }
        },
        text: "\"Let spring come whenever it dares, Chief Designer. Our garden is already planted.\""
      },
      {
        clearStage: true,
        text: "Hand in hand until the cloister archway, we walk toward dawn unafraid."
      }
    ],
    next: "week_after_weekday"
  },

  // ===========================================================================
  // 3. DISSIDENT & GUARD BATTALION CHRONICLES — PROF. OSTAP & STARSHINA CHUMAK
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // OSTAP CHAPTER 1: Budynok "Slovo", Les Kurbas & Memorizing Banned Plays
  // ---------------------------------------------------------------------------
  ostap_ch_1: {
    bg: "barracks",
    item: "samizdat_book",
    music: "lullaby",
    clearStage: true,
    note: "slovo_renaissance",
    lines: [
      {
        protagMood: "Evening Warmth",
        text: "Every evening after nine o'clock, the back corner of the converted monk's dormitory—where the prisoner bunkhouse shares a brick chimney wall with the **312th Ural Guard Battalion** warm-up room—becomes the freest salon between Moscow and Vladivostok."
      },
      {
        stage: {
          left: { char: "taras", mood: "Whittling Birch Pipe", emote: "🪵" },
          center: { char: "ostap", mood: "Toasting Potato Peels", emote: "📖" },
          right: { char: "darya", mood: "Cracking Sunflower Seeds", emote: "🌻" }
        },
        text: "Around the cherry-red cast-iron *burzhuyka* stove sit three pillars of unofficial Combine life: fifty-six-year-old literary historian **Prof. Ostap Kovalenko**, grizzled Poltava veteran **Starshina Taras Chumak**, and Sergeant Darya Gromova perched backward on an ammo crate."
      },
      {
        speaker: "taras",
        text: "\"Evening, Chief Designer! Pull up that nail keg before Gromova eats all the salted potato skins off the stove lid! Ostap Hryhorovych was just explaining how forty Ukrainian writers once convinced the Soviet state to build them an apartment house shaped like a giant letter of the alphabet!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Kyiv Smile",
        text: "\"Ah—66 Chervonykh Pysmennykiv Street in Kharkiv. **Budynok 'Slovo'**—built from above in the exact shape of the Cyrillic letter *С* for *Slovo*, 'The Word.' I walked past its courtyard once in thirty-one on a student excursion.\""
      },
      {
        speaker: "ostap",
        stage: {
          center: { char: "ostap", mood: "Sparkling Storyteller", emote: "✨" }
        },
        text: "\"Apartment Forty-Two, third stairwell on the sunny side! Lord above, Petro, Dasha, you cannot imagine the electricity in those five stories between twenty-nine and thirty-two! You couldn't go down for morning milk without tripping over three geniuses and a hunting dog!\""
      },
      {
        speaker: "ostap",
        text: "\"On the second floor, Mike Johansen—poet, polyglot, champion footballer—would practice trick billiard shots with a broomstick while translating Edgar Allan Poe! Upstairs, Mykola Khvylovy argued European modernism till three in the morning after duck-hunting in the marshes, while Ostap Vyshnia wrote satires so funny even the mailman sat on the stairs crying with laughter!\""
      },
      {
        speaker: "darya",
        stage: {
          right: { char: "darya", mood: "Grinning Wide", emote: "😆" }
        },
        text: "\"Hold on, Professor Ostap—my grandpa in Voronezh border country had a tattered booklet of Ostap Vyshnia's hunting stories! The one about shooting at a wild boar and hitting his own cap?!\""
      },
      {
        speaker: "ostap",
        text: "\"The very same Pavlo Hubenko! Even on the roof solarium of 'Slovo,' painters and poets sunbathed while debating whether Ukrainian cinema under Dovzhenko had already surpassed Paris and Berlin!\""
      },
      {
        speaker: "ostap",
        text: "\"And two tram stops down Sumska Street stood **Les Kurbas's *Berezil* Theatre**! Forget dusty museum melodrama—Kurbas staged Shakespeare and **Mykola Kulish** with jazz syncopation, constructivist flying staircases, and actors trained like acrobats!\""
      },
      {
        speaker: "ostap",
        stage: {
          center: { char: "ostap", mood: "Theatrical Impression!", emote: "🎭" }
        },
        text: "Rising from his crate beside the glowing stove, thin white hair haloed by embers, Prof. Ostap suddenly puffs out his cheeks, hitches an imaginary shawl around his shoulders, and launches into Aunt Motya from Kursk in Mykola Kulish's banned 1929 comedy ***Myna Mazailo***:"
      },
      {
        speaker: "ostap",
        text: "\"*'Єй-богу, краще бути ізнасілованною, ніж українізірованною!!'* ('Good Lord, better to be ravished than Ukrainized!')—while poor clerk Mazailo hires a diction coach to change his good Kharkiv surname into something pompously Muscovite!\""
      },
      {
        shake: true,
        speaker: "darya",
        stage: {
          left: { char: "taras", mood: "Slapping Knee Laughing!", emote: "😂" },
          right: { char: "darya", mood: "Howling With Laughter", emote: "🤣" }
        },
        text: "\"BWAHAHAHA! Do the pompous diction teacher next, Professor! That voice sounds dead-on like our old regimental quartermaster from Tambov!\""
      },
      {
        music: "tender",
        stage: {
          left: { char: "taras", mood: "Solemn Respect", emote: "" },
          center: { char: "ostap", mood: "Gentle Melancholy", emote: "" },
          right: { char: "darya", mood: "Quiet Listening", emote: "" }
        },
        text: "As the laughter settles warmly into the crackle of birch bark, Ostap sits back down and warms his scarred knuckles near the iron stovepipe."
      },
      {
        speaker: "bolbochan",
        protagMood: "Somber Knowledge",
        text: "\"...By thirty-four, the OGPU joked that building 'Slovo' under one roof saved them gasoline on midnight arrests.\""
      },
      {
        speaker: "ostap",
        text: "\"Apartment by apartment, stairwell by stairwell. Khvylovy shot himself in May thirty-three after riding back from starving villages he couldn't save. Then they took Kulish, Kurbas, Zerov, Pidmohylny, Pluzhnyk... Forty out of sixty-six apartments in 'Slovo' were emptied.\""
      },
      {
        speaker: "ostap",
        text: "\"In October thirty-seven—to celebrate the twentieth anniversary of the October Revolution—NKVD Captain Matveyev personally shot Les Kurbas, Mykola Kulish, and over two hundred and fifty jewels of Ukrainian culture in a Karelian pine clearing called **Sandarmokh**. Rumor says Matveyev put Kurbas and Kulish face-to-face so a single bullet would save brass.\""
      },
      {
        speaker: "taras",
        text: "\"...And you only missed that transport barge on the White Sea because the camp doctor quarantined Barrack Six with spotted typhus, aye, Ostap Hryhorovych?\""
      },
      {
        speaker: "ostap",
        stage: {
          center: { char: "ostap", mood: "Unbroken Spirit", emote: "🔥" }
        },
        text: "\"Forty-one-degree typhus saved my life—and gave me my orders. When Moscow's censors pulped every printed copy of Kulish's *Patetychna Sonata* and *Narodnyi Malakhii*, they forgot one fatal flaw in totalitarian engineering.\""
      },
      {
        speaker: "ostap",
        text: "He taps two ink-stained fingers lightly against his white-haired temple. \"An actor's skull has no lock for Chekists to pick. Every single night in Solovki solitary, I walked the stage in my head from Curtain Act One to Final Bow—three plays, four hundred poems, word for word, comma for comma!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Deep Reverence",
        text: "\"A living Alexandria library walking around in prison felt boots, right under Lubyanka's nose.\""
      }
    ],
    choicePrompt: "Around the glowing barracks stove, how do you honor Prof. Ostap's living library?",
    choices: [
      {
        label: "Supply thin condenser-tissue paper from the lab so Ostap can secretly transcribe Mykola Kulish's plays for posterity!",
        tag: "Save Samizdat + Battalion 📕🎖️",
        effects: { samizdat: 2, battalion: 4, suspicion: 2 },
        next: "ostap_ch_1_a"
      },
      {
        label: "Recite the opening scene of *Myna Mazailo* alongside Ostap from your Kyiv student memory—delighting Darya and Chumak!",
        tag: "Cultural Brotherhood + Darya 💗",
        effects: { samizdat: 1, battalion: 5, affection: { darya: 4 }, suspicion: -2 },
        next: "ostap_ch_1_b"
      },
      {
        label: "Brew strong brick tea on the *burzhuyka* lid and toast the ghosts of Apartment 42: \"They killed the men, never The Word.\"",
        tag: "Solemn Toast + Respect 🎖️",
        effects: { samizdat: 1, battalion: 6, suspicion: -3 },
        next: "ostap_ch_1_c"
      }
    ]
  },

  ostap_ch_1_a: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Quiet Quartermaster",
        text: "Reaching inside my slide-rule leather case, I draw out a tightly rolled cylinder of ultra-thin, tear-proof mica-condenser tissue paper used in high-voltage capacitors."
      },
      {
        speaker: "bolbochan",
        text: "\"Waterproof, rot-proof, and forty sheets fold smaller than a matchbox, Ostap Hryhorovych. One skull should not carry three masterpieces alone through winter—start putting Kulish back on paper tonight.\""
      },
      {
        speaker: "ostap",
        stage: {
          center: { char: "ostap", mood: "Tears in Old Eyes", emote: "📕" }
        },
        text: "\"Condenser tissue... My God, Petro, a whole four-act play will fit inside a hollow coat hem on this! Taras, stand watch at the corridor peep-slot after midnight!\""
      },
      {
        speaker: "taras",
        text: "\"Anyone who comes near your bunk tonight gets tripped by my mop bucket, Professor. Write every blessed comma.\""
      }
    ],
    next: "ostap_ch_1_end"
  },

  ostap_ch_1_b: {
    bg: "barracks",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Amateur Actor",
        protagEmote: "🎭",
        text: "\"Wait—don't play all four roles solo, Professor! In thirty-one, four physics students in Kyiv snuck into the gallery for *Myna Mazailo*. Cue me on Uncle Taras from Poltava!\""
      },
      {
        speaker: "ostap",
        stage: {
          center: { char: "ostap", mood: "Overjoyed Partner!", emote: "🤩" }
        },
        text: "\"HA! You know Uncle Taras's speech on Cossack grammar?! Hit it, Chief Designer!\""
      },
      {
        text: "For ten glorious minutes around the glowing stove, a prisoner-physicist and an exiled scholar perform banned Kharkiv comedy while Starshina Chumak roars into his sleeve and Darya applauds with two tin mugs."
      },
      {
        speaker: "darya",
        stage: {
          right: { char: "darya", mood: "Wiping Laughing Tears", emote: "😆" }
        },
        text: "\"Better than Moscow Art Theatre! Next Sunday we're charging five kopeks admission in cabbage pies!\""
      }
    ],
    next: "ostap_ch_1_end"
  },

  ostap_ch_1_c: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        text: "Shaving dark curls off a compressed brick of Kazakh caravan tea into Chumak's blackened kettle on the stove lid, I pour four tin mugs steaming into the ember light."
      },
      {
        speaker: "bolbochan",
        protagMood: "Dignified Tribute",
        text: "\"No clinking metal—just as prisoners and artillerymen toast the fallen. To *Budynok Slovo*, to Les Kurbas and Mykola Kulish in the pines of Karelia: they murdered the authors, yet The Word sits warm beside our fire tonight.\""
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: "Solemn Salute", emote: "🫡" }
        },
        text: "\"*Вічна пам'ять.* Eternal memory—and sharp teeth for the living.\""
      },
      {
        text: "All four of us drink silently together while Ural wind rattles harmlessly against the barred shutters."
      }
    ],
    next: "ostap_ch_1_end"
  },

  ostap_ch_1_end: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        text: "When the ten-thirty curfew bell clangs down the hall, Darya slings her rifle cheerfully over her shoulder while Ostap tucks a sharpened pencil stub behind his ear."
      },
      {
        speaker: "ostap",
        stage: {
          left: null,
          center: { char: "ostap", mood: "Peaceful Gratitude", emote: "🕯️" },
          right: null
        },
        text: "\"Good night, Petro Mykolayovych. Tonight Act One of *Patetychna Sonata* breathes outside prison bars again.\""
      },
      {
        clearStage: true,
        text: "Falling asleep on my narrow iron cot, I can still hear the faint, rhythmic scratch of Ostap's pencil across condenser tissue in the dark."
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // OSTAP CHAPTER 2: Dominoes, Klava's Cards & The 1943 Dnipro "Black-Coats"
  // ---------------------------------------------------------------------------
  ostap_ch_2: {
    bg: "barracks",
    music: "lullaby",
    clearStage: true,
    note: "dnipro_blackcoats",
    lines: [
      {
        protagMood: "Amused Spectator",
        shake: true,
        text: "*SLAP-CLACK!* \"FISH! BLOCKED AT BOTH ENDS—PAY UP IN MAKHORKA TOBACCO, BOYS!\""
      },
      {
        stage: {
          left: { char: "taras", mood: "Domino Champion", emote: "🎲" },
          center: { char: "klava", mood: "Shuffling Playing Cards", emote: "🃏" },
          right: { char: "ostap", mood: "Keeping Score", emote: "📝" }
        },
        text: "Friday night inside the 312th Battalion stove room sounds like a Zaporozhian Cossack encampment colliding with an Odessa gambling yacht. Starshina Taras Chumak has just slammed the double-six bone domino onto an upturned ammunition crate with enough force to rattle the tea mugs!"
      },
      {
        speaker: "klava",
        text: "\"Oh, brag louder, Starshina~ While you were bullying two Privates at *Kozel* dominoes, I just relieved Corporal Petrenko of six weeks' sugar coupons with a pair of queens and an eyebrow wink!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Dry Probability Expert",
        text: "\"Never play draw poker against an Odessa quartermaster, gentlemen. By Bayes' theorem, Klava already knows the backs of those cards better than the printer in Leningrad.\""
      },
      {
        speaker: "klava",
        stage: {
          center: { char: "klava", mood: "Blowing a Kiss", emote: "😉" }
        },
        text: "\"Listen to my favorite handsome physicist slander pure feminine intuition! Here, Taras Ivanovich—since your scarred left shoulder always aches when snow's coming, I left a half-pint flask of ninety-proof surgical spirit behind the stove pipe. Strictly external liniment, naturally~\""
      },
      {
        stage: {
          left: { char: "taras", mood: "Grateful Grin", emote: "🥃" },
          center: { char: "ostap", mood: "Warm Chuckle", emote: "😊" },
          right: null
        },
        text: "With a swish of her quilted skirt, Klava heads off to raid the kitchen pantry, while the two young corporals head out to relieve the gatehouse watch—leaving only Chumak, Prof. Ostap, and me around the glowing red *burzhuyka*."
      },
      {
        music: "tender",
        stage: {
          left: { char: "taras", mood: "Rubbing Shrapnel Scar", emote: "" },
          center: { char: "ostap", mood: "Quiet Attention", emote: "" }
        },
        text: "Uncorking Klava's flask, Starshina Chumak pours three modest thimbles into tin cups instead of rubbing it on his coat, rolling his stiff collarbone where a jagged purple German mortar-shrapnel scar disappears beneath his undershirt."
      },
      {
        speaker: "bolbochan",
        protagMood: "Respectful Inquiry",
        text: "\"Late September forty-three on the Bukryn bend south of Kyiv, wasn't it, Taras Ivanovich? Moscow's *Krasnaya Zvezda* printed three whole pages of heroic woodcuts about that crossing.\""
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: "Bitter Frontline Truth", emote: "🔥" }
        },
        text: "\"*Pah.* If I ever meet the Moscow ink-licker who drew those smiling woodcuts, Petro Mykolayovych, I'll feed him his own printing press. You want to know what actually turned the Dnipro water black this autumn?\""
      },
      {
        speaker: "taras",
        text: "\"As soon as our regular divisions pushed across Poltava and Chernihiv provinces in September, behind us marched the NKVD field mobilization tribunals—*польові військкомати*. Every village we liberated had just survived two years of Nazi occupation after the Red Army abandoned them in forty-one.\""
      },
      {
        speaker: "ostap",
        text: "\"And in Stalin's eyes, merely breathing air in occupied Ukraine made every sixteen-year-old farmboy and fifty-year-old blacksmith 'tainted with treason' needing to wash away his guilt in blood...\""
      },
      {
        speaker: "taras",
        text: "\"Every male from sixteen to fifty—rounded up out of burnt cottages at dawn. Zero days of training. Zero Red Army tunics issued, because Marshal Zhukov and the front commissars didn't want 'unreliable' Ukrainians wasting warehouse cloth. They marched straight to the muddy bank of the Dnipro in whatever dark homespun village jackets their mothers wove.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Cold Fury & Grief",
        text: "\"***Chornosvytnyky***... the Black-Coats.\""
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: "Haunted Eyes", emote: "💧" }
        },
        text: "\"Aye. *Pidzhachnyky*, *Chornosvytnyky*. One rusted Mosin rifle for every three boys—sometimes half a brick in their pocket and orders to 'take a weapon from the dead.' No pontoon boats had arrived from the rear yet, so they lashed gates and barn rafters together under German MG-42 crossfire and parachute flares across eight hundred meters of freezing current.\""
      },
      {
        text: "Outside the small frosted pane, snow hisses softly, yet inside the room we can practically hear the icy slap of autumn river water against splintered barn timber."
      },
      {
        speaker: "taras",
        text: "\"My sapper platoon disobeyed rear orders three nights running—dragging soaked seventeen-year-old boys from Myrhorod and Lubny onto our ammunition rafts, giving them our spare grenades and dry footwraps. On the fourth morning, a shiny-booted Special Department captain behind the reeds screamed at me to push them off the raft because *'khokhol traitors are meant to soak up German bullets before the Guards cross!'*\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Approval",
        text: "\"Let me guess how a frontline Starshina ended up reassigned to guard a Ural monastery instead of Berlin.\""
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: "Fierce Unrepentant Grin", emote: "✊" }
        },
        text: "\"German mortar shell landed thirty yards off right after my rifle butt accidentally rearranged that captain's jawbone into the mud! Took shrapnel in my shoulder pulling two Poltava kids ashore, and my regimental colonel—decent man from Sumy—certified me 'unfit for front climate, transfer to Ural garrison' before Smersh could write up charges!\""
      },
      {
        speaker: "ostap",
        text: "\"In thirty-three they starved the fathers; in forty-three they drowned the sons in homespun coats so marshals could meet a holiday deadline.\""
      },
      {
        speaker: "taras",
        text: "He raises his tin cup firmly toward Ostap and me. \"Quarter of a million Ukrainian boys lie in that river silt without dog-tags so marshals could take Kyiv by November Seventh Revolution Day for Stalin's calendar. That's why my 312th Battalion treats scholars in this monastery like brothers—not convicts. We've seen who the real criminals are.\""
      }
    ],
    choicePrompt: "After Starshina Chumak's raw testimony of the Dnipro Black-Coats, how do you respond?",
    choices: [
      {
        label: "Ask Chumak to dictate every single fallen Poltava boy's name he remembers so you and Ostap can preserve an eternal roll of honor.",
        tag: "Sacred Roll of Honor + Samizdat 📕🎖️",
        effects: { battalion: 8, samizdat: 2 },
        next: "ostap_ch_2_a"
      },
      {
        label: "Clink tin cups with iron solidarity and swear your Bimba-1 physics will never hand those marshals an unchecked weapon.",
        tag: "Soldier-Scientist Pact + Battalion 🎖️",
        effects: { battalion: 9, bimba: 4, suspicion: -3 },
        next: "ostap_ch_2_b"
      },
      {
        label: "Set up a fresh round of bone dominoes for the Starshina—and teach him a mathematical probability trick to beat Moscow inspectors!",
        tag: "Comradely Warmth + Rubles 🎲🎖️",
        effects: { battalion: 7, rubles: 8, suspicion: -2 },
        next: "ostap_ch_2_c"
      }
    ]
  },

  ostap_ch_2_a: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Keeper of Names",
        text: "\"Unissued dog-tags were meant to erase them twice, Taras Ivanovich—just like thirty-three. Ostap Hryhorovych has waterproof condenser tissue. Every single boy's name and village from your raft that you still remember—speak them aloud tonight. We write them down.\""
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: "Voice Thick With Emotion", emote: "🫡" },
          center: { char: "ostap", mood: "Poised With Pen", emote: "✒️" }
        },
        text: "For five seconds the grizzled veteran stares into the stove fire, blinking hard; then his calloused fist comes down softly on his knee."
      },
      {
        speaker: "taras",
        text: "\"...Vasyl Koval, age seventeen, Khorol village—wanted to build tractors. Mykola Rudy, eighteen, Shyshaky—sang tenor while bailing water with his cap... Write them straight, Professor. Their mothers deserve a stone someday.\""
      },
      {
        text: "Until midnight, Ostap's neat hand records thirty-seven forgotten names onto indestructible mica tissue."
      }
    ],
    next: "ostap_ch_2_end"
  },

  ostap_ch_2_b: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Steel Resolve",
        text: "I tap my tin cup squarely against the Starshina's scarred knuckles. \"To the boys on the Bukryn rafts—and hear my word as a Kyiv man, Taras Ivanovich: the commissars who spent lives like brass kopeks on the Dnipro will never receive an unlocked superweapon from my hands.\""
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: "Iron Handshake", emote: "🤝" }
        },
        text: "\"Didn't figure a man named Bolbochan was building toys for butchers anyway, Chief Designer. Whenever the Kremlin sends hounds through that gate—count thirty rifles behind you.\""
      },
      {
        text: "We drink the ninety-proof spirit in one clean swallow—burning like liquid starfire down to the ribs."
      }
    ],
    next: "ostap_ch_2_end"
  },

  ostap_ch_2_c: {
    bg: "barracks",
    music: "comedy",
    lines: [
      {
        text: "After a quiet toast in silence to the boys on the river, I sweep the twenty-eight carved bone dominoes back across the ammunition crate to lift the heavy air."
      },
      {
        speaker: "bolbochan",
        protagMood: "Combinatorics Shark",
        text: "\"Now then, Starshina—next week Moscow's supply inspectors visit the garrison mess. Allow me to show you Eulerian graph-cycle counting in seven-pip dominoes so you win every single ruble in their wallets legally.\""
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: "Wicked Grin", emote: "😁" },
          center: { char: "ostap", mood: "Laughing", emote: "😆" }
        },
        text: "\"Eulerian what-now?! If Kyiv math lets me fleece rear-echelon quartermasters down to their suspenders, Petro Mykolayovych, you're promoted to Honorary Sergeant of the 312th!\""
      },
      {
        text: "Within three hands, Chumak masters tile-parity tracking and cackles like a Zaporozhian hetman."
      }
    ],
    next: "ostap_ch_2_end"
  },

  ostap_ch_2_end: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        text: "Banking the glowing *burzhuyka* coals with ash for the night, Chumak claps a heavy, fatherly hand onto my shoulder before heading out to inspect the midnight perimeter."
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: "Quiet Nod", emote: "🎖️" },
          center: null
        },
        text: "\"Sleep easy, Professor. Good men watch the walls tonight.\""
      },
      {
        clearStage: true,
        text: "Between exiled scholars and frontline soldiers, an invisible republic is quietly taking root inside Object-404."
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // OSTAP CHAPTER 3: Academician Kravchuk, Korolev & Outsmarting Censors
  // ---------------------------------------------------------------------------
  ostap_ch_3: {
    bg: "barracks",
    music: "lullaby",
    clearStage: true,
    note: "kravchuk_math",
    lines: [
      {
        protagMood: "Intellectual Salon",
        text: "Roasted rutabaga slices sizzle in sunflower oil atop the barracks stove lid—tonight's gourmet delicacy—while an unexpected guest perches atop a footlocker swinging her boots."
      },
      {
        stage: {
          left: { char: "ostap", mood: "Polishing Glasses", emote: "👓" },
          center: { char: "marta", mood: "Eating Rutabaga Chips!", emote: "⚡" },
          right: { char: "taras", mood: "Smoking Birch Pipe", emote: "💨" }
        },
        text: "Twenty-two-year-old prodigy **Marta 'Frau Blitz' Lindemann** wandered over from the women's corridor claiming she needed 'emergency nichrome wire,' smelled fried turnips, and immediately colonized the warmest crate."
      },
      {
        speaker: "marta",
        text: "\"*Mein Gott*, Herr Professor Ostap, put a pinch of salt on hot rutabaga and my brain almost hallucinates Vienna *Apfelstrudel*! Tell me—is it true Herr Doktor Bolbochan once studied under the legendary Kyiv wizard who invented Krawtchouk matrices?!\""
      },
      {
        speaker: "bolbochan",
        music: "tender",
        protagMood: "Warm Reverence",
        text: "\"Even in Prague and Berlin you knew **Academician Mykhailo Kravchuk**'s papers, Marta?\""
      },
      {
        speaker: "marta",
        stage: {
          center: { char: "marta", mood: "Earnest Fangirl!", emote: "🤩" }
        },
        text: "\"Knew them?! Max Born praised his moment-method approximations in Göttingen, and French probabilists cited him like gospel! We assumed 'M. Krawtchouk' was eighty years old with a white wizard beard!\""
      },
      {
        speaker: "bolbochan",
        text: "\"He was forty-one when I sat in his front row at Kyiv University—energetic, broad-shouldered, born in a Volyn village, with eyes that danced whenever a student spotted a shortcut! He lectured in luminous, effortless Ukrainian that made differential equations sound like folk songs, and slipped cafeteria meal tickets into poor village students' coat pockets whenever nobody looked.\""
      },
      {
        speaker: "bolbochan",
        text: "\"Little wonder future electronic computing pioneers across the ocean are already building upon his linear algebraic solvers—he saw five decades ahead of every chalkboard he touched.\""
      },
      {
        speaker: "ostap",
        stage: {
          left: { char: "ostap", mood: "Proud Memory", emote: "✨" }
        },
        text: "\"I met Mykhailo Pylypovych twice at the All-Ukrainian Academy of Sciences commission on scientific terminology! Together we coined crisp Ukrainian terms for calculus and mechanics before Moscow burned our dictionaries as 'bourgeois nationalism.' Did you know he also mentored a fiery young glider-and-rocket obsessive from Zhytomyr Polytechnic named **Serhiy Korolev**?\""
      },
      {
        speaker: "taras",
        stage: {
          right: { char: "taras", mood: "Raising Eyebrow", emote: "😮" }
        },
        text: "\"Hold on—Korolev? Our aviation mechanics on the Don Front whispered about a prisoner-engineer named Korolev hauled out of Kolyma gold mines into Andrei Tupolev's Moscow *sharashka* to build Tu-2 dive bombers!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Sharashka Brotherhood",
        text: "\"True to the letter, Starshina. When they dragged Korolev out of Maldyak gold mine in thirty-nine, he had lost half his teeth to scurvy, survived a fractured jaw from an interrogator's carafe, and barely missed a sunken prisoner ship in the Sea of Okhotsk.\""
      },
      {
        speaker: "bolbochan",
        text: "\"Yet rumor through the Omsk aircraft transfers says he spends every midnight in Tupolev's sharashka secretly calculating **multi-stage orbital space rockets** on the backs of cigarette cartons—convinced humanity belongs among the stars even while locked in a cage!\""
      },
      {
        speaker: "ostap",
        text: "\"While poor Academician Kravchuk—because he refused in thirty-eight to slander his own teachers and defended Ukrainian mathematical schools—was sent to that exact same Kolyma permafrost with a weak heart. Last whisper from Magadan transit camp said he died on his feet in March forty-two after they forced an exhausted scholar to push ore carts at forty below.\""
      },
      {
        speaker: "bolbochan",
        text: "\"And yet his polynomials live right across the courtyard inside `Bimba-1`—quietly outsmarting every bureaucrat who signed his sentence.\""
      },
      {
        music: "comedy",
        speaker: "marta",
        stage: {
          left: { char: "ostap", mood: "Twinkling Eyes", emote: "😏" },
          center: { char: "marta", mood: "Dramatic Outrage!", emote: "💢" },
          right: { char: "taras", mood: "Chuckling", emote: "😄" }
        },
        text: "\"HA! Outsmarting NKVD bureaucrats with notation is practically a moral duty! Do you gentlemen know WHY Lubyanka arrested me in forty-one after I fled Hitler's Berlin to Moscow hoping to fight fascism with physics?!\""
      },
      {
        speaker: "taras",
        text: "\"Do tell, Fraulein Blitz—did you electrocute a commissar's cat?\""
      },
      {
        speaker: "marta",
        shake: true,
        text: "\"WORSE! A border-security lieutenant confiscated my notebook of **quantum electrodynamic loop integrals**—little wavy photon lines and closed fermion circles—held it upside-down, and screamed: *'CONFESS, FRÄULEIN! THESE SQUIGGLY SAUSAGES ARE CLEARLY KRIEGSMARINE U-BOAT MAPS OF THE MOSCOW CANAL!!'*\""
      },
      {
        speaker: "marta",
        text: "\"I yelled back that if Admiral Dönitz steered submarines through four-dimensional Minkowski momentum space, Berlin would have imploded already—which earned me five extra years for 'insolent geometry'!\" "
      },
      {
        speaker: "ostap",
        text: "\"Bahaha! Oh, blessed illiteracy! In thirty-nine at Butyrka transit prison, I smuggled forty pages of seventeenth-century Hetmanate Cossack chronicles straight past Chief Censor Gavrilov simply by writing **'EMPIRICAL TABLES OF CAST-IRON SLAG VISCOSITY'** across the top in red pencil and sprinkling random $\\Sigma$ sigmas in the margins!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Deadpan Connoisseur",
        protagEmote: "🧐",
        text: "\"Amateur hour, Ostap Hryhorovych. Last month Moscow's censorship clerk stamped 'APPROVED FOR TECHNICAL ARCHIVE' on a sheet where I wrote Taras Shevchenko's *Testament* backwards in Greek subscript variables—because I titled it *'Boundary Conditions for Non-Bourgeois Steam Flanges.'*\""
      },
      {
        speaker: "taras",
        stage: {
          right: { char: "taras", mood: "Nearly Swallowing Pipe!", emote: "🤣" }
        },
        text: "\"*Cough-BWAHAHA!* Stop, stop, I'm gonna swallow my pipe stem! Half the secret policemen in Russia are terrified of the Greek alphabet!\""
      }
    ],
    choicePrompt: "How do you cap off tonight's hilarious & moving tribute to Kravchuk, Korolev, and outwitting censors?",
    choices: [
      {
        label: "Compose a mock 'Slag Viscosity Manual' together with Ostap and Marta—hiding Kravchuk's Kyiv biography right inside the equations!",
        tag: "Ingenious Samizdat + Marta 📕💗",
        effects: { samizdat: 2, affection: { marta: 5 }, bimba: 4 },
        next: "ostap_ch_3_a"
      },
      {
        label: "Teach Marta and Ostap one of Kravchuk's elegant probability puzzles around the stove, keeping your mentor's classroom alive.",
        tag: "Kyiv Classroom Spirit + Core ☢️",
        effects: { bimba: 6, affection: { marta: 4 }, battalion: 4, suspicion: -2 },
        next: "ostap_ch_3_b"
      },
      {
        label: "Ask Starshina Chumak and Klava's rail contacts if any Magadan transit guards ever crossed paths with Kravchuk or Mykola Bolbochan.",
        tag: "Kolyma Trail + Battalion 🎖️📕",
        effects: { battalion: 6, samizdat: 1, suspicion: -2 },
        next: "ostap_ch_3_c"
      }
    ]
  },

  ostap_ch_3_a: {
    bg: "barracks",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Master Forger",
        text: "\"Strike while the rutabagas are hot! Marta, draw three intimidating 'U-boat photon squiggles' at the top of this ledger sheet. Ostap Hryhorovych, write Academician Kravchuk's true life story between the integral signs—and we'll file it right inside Combine-404's fireproof library!\""
      },
      {
        speaker: "marta",
        stage: {
          center: { char: "marta", mood: "Evil Genius Cackle!", emote: "⚡" }
        },
        text: "\"MWAHAHA! I shall add quadruple tensor indices so any censor who opens it faints from acute migraine within four seconds!\""
      },
      {
        speaker: "ostap",
        stage: {
          left: { char: "ostap", mood: "Delighted Scribe", emote: "✒️" }
        },
        text: "\"*'Theorem IV: On the Unbroken Integrity of Academician M.P. Kravchuk (1892–1942)...'* Magnificent! Even fire won't touch the technical vault!\""
      }
    ],
    next: "ostap_ch_3_end"
  },

  ostap_ch_3_b: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        text: "Picking up a lump of white limestone chalk, I sketch Academician Kravchuk's famous binomial urn puzzle directly onto the iron side-plate of the stove area floor."
      },
      {
        speaker: "bolbochan",
        protagMood: "Kyiv Lecturer",
        text: "\"Watch how Mykhailo Pylypovych used to start every October freshman seminar in Kyiv—no terror, no jargon, just three chalk lines that turn chaos into music...\""
      },
      {
        speaker: "marta",
        stage: {
          center: { char: "marta", mood: "Mesmerized Genius", emote: "✨" }
        },
        text: "\"...Oh! Look how the orthogonality drops out in two steps without brute-force expansion! Your Kyiv wizard really was an artist, Herr Doktor!\""
      },
      {
        speaker: "ostap",
        text: "\"So long as one student teaches with his joy, Petro, Kolyma never took him.\""
      }
    ],
    next: "ostap_ch_3_end"
  },

  ostap_ch_3_c: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Quiet Hope",
        text: "\"Taras Ivanovich—since Dalstroy escort guards occasionally rotate back through Sverdlovsk rail junctions... if any decent soldier from the northern lines ever mentions Maldyak camp or locomotive mechanics in Magadan, let me know.\""
      },
      {
        speaker: "taras",
        stage: {
          right: { char: "taras", mood: "Firm Promise", emote: "🫡" }
        },
        text: "\"Already put the word out with two Poltava sergeants on the Perm troop-train siding, Petro Mykolayovych. Your father Mykola's name is circulating quietly among railwaymen who don't talk to Chekists.\""
      },
      {
        text: "A sudden warmth tighter than stove heat steadies my chest at the old soldier's quiet loyalty."
      }
    ],
    next: "ostap_ch_3_end"
  },

  ostap_ch_3_end: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        text: "Finishing the last crispy rutabaga chip, Marta salutes dramatically with a bent fork and skips back toward the women's wing humming Wagner, while Ostap carefully tucks our evening notes beneath the false floorboard."
      },
      {
        speaker: "ostap",
        stage: {
          left: { char: "ostap", mood: "Warm Goodnight", emote: "🌟" },
          center: null,
          right: null
        },
        text: "\"Perhaps one day Serhiy Korolev really will hurl silver ships past the stars, Petro—and drop a wreath of Kyiv chestnuts from orbit.\""
      },
      {
        clearStage: true,
        text: "Looking through the frosted barracks pane at the winter constellations over the Urals, I wouldn't bet a single kopek against him."
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // OSTAP CHAPTER 4: Colonel Petro Bolbochan's 1918 Crimea & Mustache Rank
  // ---------------------------------------------------------------------------
  ostap_ch_4: {
    bg: "courtyard",
    music: "lullaby",
    clearStage: true,
    note: "bolbochan_history",
    lines: [
      {
        protagMood: "Brisk Winter Air",
        text: "Clear emerald twilight hangs over the snow-covered monastery `courtyard` as I help Starshina Chumak and Sergeant Darya shovel drifted powder away from the guardhouse cellar steps before evening lockup."
      },
      {
        stage: {
          left: { char: "taras", mood: "Leaning on Snow Shovel", emote: "❄️" },
          right: { char: "darya", mood: "Tossing Huge Snowloads!", emote: "💪" }
        },
        text: "Naturally, 'helping Darya shovel' means I clear tidy geometric rectangles while Dasha hurls fifty-kilo glaciers clean over the monastery wall like snowballs."
      },
      {
        speaker: "darya",
        text: "\"Whew! Last drift cleared! Come inside the guardroom stove for five minutes, Professor Mustache—Prof. Ostap is re-gluing torn bindings from the town school library and cursing like a boatswain!\""
      },
      {
        bg: "barracks",
        music: "comedy",
        stage: {
          left: { char: "taras", mood: "Shaking Snow Off Coat", emote: "" },
          center: { char: "ostap", mood: "Holding Propaganda Book", emote: "📕" },
          right: { char: "darya", mood: "Warming Hands", emote: "🔥" }
        },
        text: "Stepping into the warm `barracks` stove room, we find Prof. Ostap holding a state-approved 1939 *History of the Civil War* textbook with two fingers as if it were a dead rat."
      },
      {
        speaker: "ostap",
        text: "\"Ah, Petro Mykolayovych! Just in time to admire Soviet historiography! Listen to Page One-Hundred-Twelve: *'In spring 1918, counter-revolutionary Ukrainian Petliurite bands consisted exclusively of drunken operetta atamans in ragged sheepskins incapable of modern military maneuver...'*\""
      },
      {
        speaker: "taras",
        shake: true,
        stage: {
          left: { char: "taras", mood: "Snorting Outrage!", emote: "💢" }
        },
        text: "\"*Тьху!* Spit in that liar's inkwell! Ragged sheepskins?! My late Uncle Hnat—mother's older brother from Kremenchuk—rode as a mounted scout in the **2nd Zaporozhian Infantry Regiment** in **April nineteen-eighteen**! Guess whose command he rode under, Dasha?\""
      },
      {
        speaker: "darya",
        stage: {
          right: { char: "darya", mood: "Pointing Dramatically!", emote: "😮" }
        },
        text: "\"NO WAY! Wait—**Colonel Petro Bolbochan**?! Same name as our Professor Mustache?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quietly Proud",
        text: "\"Distant cousin's branch from Chernihiv-Bessarabia roots, if my grandfather counted right—though in thirty-nine my Kyiv NKVD interrogator spent three whole nights screaming at me just for refusing to change my surname.\""
      },
      {
        speaker: "taras",
        music: "tango",
        stage: {
          left: { char: "taras", mood: "Fierce Cavalry Pride", emote: "⚔️" }
        },
        text: "\"And well the Chekists feared that name! Uncle Hnat kept his Zaporozhian cockade hidden behind our barn icon till the day he died! He told me **Colonel Petro Bolbochan** ran the finest, cleanest, most disciplined corps in all Eastern Europe—grey-blue tailored tunics, shaved chins, gleaming boots, and an iron order that any soldier who stole so much as an egg from a peasant or harmed a prisoner faced immediate court-martial!\""
      },
      {
        speaker: "ostap",
        stage: {
          center: { char: "ostap", mood: "Historian's Fire", emote: "✨" }
        },
        text: "\"And the **April 1918 Crimean Operation** was pure military genius! Imperial German divisions under General Kosch thought the Bolshevik fortifications across the Sivash 'Rotten Sea' salt marshes were impregnable without weeks of heavy siege artillery!\""
      },
      {
        speaker: "taras",
        text: "\"Not to Bolbochan! On the foggy night of April twenty-second, he sent twenty Zaporozhian scouts pumping silent railway handcars across the mined Chongar bridge right under Red machine-gun noses, backed by armored trains *Sichovyi Strilets* and *Khortytsia*! Broke the line in minutes!\""
      },
      {
        speaker: "taras",
        text: "\"While German generals stared through binoculars with their monocles dropping off, Bolbochan's cavalry and bicycle-mounted machine-gunners flanked across the mountain passes, liberated Dzhankoi, Simferopol, and Bakhchysarai in six days flat—and on April twenty-ninth, the entire Black Sea Fleet in Sevastopol hoisted the blue-and-yellow Ukrainian flag!\""
      },
      {
        speaker: "darya",
        stage: {
          right: { char: "darya", mood: "Starstruck Awe!", emote: "🤩" }
        },
        text: "\"Bicycle machine-gunners beating both the Bolsheviks AND the Kaiser's army to Crimea?! Why didn't they make a man like that Commander-in-Chief?!\""
      },
      {
        speaker: "ostap",
        music: "tender",
        stage: {
          center: { char: "ostap", mood: "Tragic Irony", emote: "" }
        },
        text: "\"Ah, Dasha... Ukraine's eternal curse has never been a shortage of lions at the front, only jealous petty politicians in the rear. Left-wing Kyiv socialist ministers in the Directory panicked that a popular, disciplined, anti-Bolshevik commander would outshine their endless committees.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Somber Reflection",
        text: "\"They stripped him of his corps while Red armies poured into Left-Bank Ukraine, arrested him on trumped-up intrigue, and shot him by a railway siding at Balyn station in June nineteen-nineteen. He was thirty-five years old. His last request was simply that Ukraine not be surrendered to chaos.\""
      },
      {
        music: "comedy",
        stage: {
          left: { char: "taras", mood: "Squinting Closely", emote: "🧐" },
          center: { char: "ostap", mood: "Smiling Knowingly", emote: "😊" },
          right: { char: "darya", mood: "Inspecting Petro's Face!", emote: "👀" }
        },
        text: "Silence holds for three respectful seconds—before Sergeant Darya suddenly leans six inches from my nose, squinting furiously back and forth between my face and Starshina Chumak."
      },
      {
        speaker: "darya",
        text: "\"...Hold the soup ladle! Spine straight as a bayonet! Refuses to slouch even in prison trousers! Polishes his boots with stove soot AND waxes that aristocratic mustache every single morning before touching a slide rule!\""
      },
      {
        speaker: "darya",
        shake: true,
        text: "\"STARSHINA! Our Professor didn't just inherit the surname—that mustache is practically conducting its own Crimean offensive on Combine-404!\""
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: "Booming Laughter!", emote: "😂" }
        },
        text: "\"BWAHAHA! Dead ringer for Uncle Hnat's regimental photograph—except our Petro commands neutrons and five terrifying women instead of armored trains!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Immaculate Composure",
        protagEmote: "✨",
        text: "\"Purely aerodynamic drag reduction in windy corridors, Sergeant Gromova. Though I assure you, managing this entire monastery circle and Moscow's bureaucracy makes the Sivash marshes look relaxing.\""
      }
    ],
    choicePrompt: "Between historical pride and Darya's roast of your tactical mustache, how do you respond?",
    choices: [
      {
        label: "Slip a truthful handwritten footnote about the 1918 Crimean march inside Ostap's library binding before gluing the cover shut!",
        tag: "Hidden History + Samizdat 📕🎖️",
        effects: { samizdat: 2, battalion: 5 },
        next: "ostap_ch_4_a"
      },
      {
        label: "Demonstrate Colonel Bolbochan's 1918 Chongar bridge flank on the stove floor using dominoes and teacup armoured trains!",
        tag: "Tactical Masterclass + Darya 💗🎖️",
        effects: { battalion: 7, affection: { darya: 5 }, bimba: 3 },
        next: "ostap_ch_4_b"
      },
      {
        label: "Solemnly bequeath your secret castor-oil mustache-wax formula to the 312th Battalion NCO mess for Sunday parades!",
        tag: "Legendary Banter + Troops 🎖️",
        effects: { battalion: 8, suspicion: -3, affection: { darya: 3 } },
        next: "ostap_ch_4_c"
      }
    ]
  },

  ostap_ch_4_a: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Quiet Chronicler",
        text: "Before Prof. Ostap brushes hot hide-glue onto the cardboard endpaper of the town library textbook, I pen six crisp lines on durable rag paper summarizing the true April 1918 Chongar and Simferopol campaign—and slide it neatly inside the hollow spine."
      },
      {
        speaker: "ostap",
        stage: {
          center: { char: "ostap", mood: "Pressing Binding Firm", emote: "📕" }
        },
        text: "\"Fifty years from now, some curious schoolboy in Zarechny will rebind this cover and discover what real Zaporozhians looked like. Well played, Colonel's namesake.\""
      },
      {
        speaker: "taras",
        text: "\"Uncle Hnat is smiling over his pipe in heaven tonight.\""
      }
    ],
    next: "ostap_ch_4_end"
  },

  ostap_ch_4_b: {
    bg: "barracks",
    music: "tango",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Armchair Strategist",
        text: "\"Curious how twenty handcars beat concrete bunkers, Sergeant? Set those three tin mugs across the chalk line as the Chongar causeway, and give me two matchboxes for *Sichovyi Strilets*...\""
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "taras", mood: "Nodding Approvingly", emote: "🎖️" },
          right: { char: "darya", mood: "Leaning In Fascinated", emote: "🔥" }
        },
        text: "\"Whoa... Draw their searchlights onto the main rail bridge for ninety seconds while the mountain detachment cuts the telegraph line behind Simferopol! Professor, if physics ever gets boring, Chumak and I are electing you platoon commander!\""
      },
      {
        speaker: "taras",
        text: "\"Cleanest flank geometry since Bohdan Khmelnytsky at Zhovti Vody. You learned well, Petro.\""
      }
    ],
    next: "ostap_ch_4_end"
  },

  ostap_ch_4_c: {
    bg: "barracks",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Supreme Generosity",
        protagEmote: "✨",
        text: "\"Since garrison morale depends upon grooming, Starshina Chumak—three parts clarified beeswax from the transformer shop, one drop pine resin, warmed three inches from the samovar. Guaranteed to hold sharp points in minus-thirty Ural blizzards.\""
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: "Twirling Own Whiskers!", emote: "😎" },
          right: { char: "darya", mood: "Saluting Laughingly", emote: "🫡" }
        },
        text: "\"HA! Hear that, Gromova?! By Sunday parade the entire 312th NCO corps is gonna look like Zaporozhian colonels! Moscow inspectors won't dare chirp!\""
      },
      {
        speaker: "darya",
        text: "\"Just don't wax my eyebrows by mistake, Starshina!\""
      }
    ],
    next: "ostap_ch_4_end"
  },

  ostap_ch_4_end: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        text: "When I step out into the crisp night snow toward my bunk, Starshina Chumak doesn't just nod—he snaps a quiet, razor-sharp Zaporozhian two-finger salute to his cap visor."
      },
      {
        protagMood: "Unbowed Heritage",
        text: "At Balyn station in 1919 they thought a firing squad ended a name. Twenty-five years later in the Urals, that name still keeps its spine straight."
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // OSTAP CHAPTER 5: Secret Kobzar Reading & The "Turbine Ode" Bluff!
  // ---------------------------------------------------------------------------
  ostap_ch_5: {
    bg: "barracks",
    music: "lullaby",
    clearStage: true,
    note: "samizdat_history",
    lines: [
      {
        protagMood: "Hushed Reverence",
        text: "March ninth approaches—the birthday of **Taras Shevchenko**—and inside the late-night sanctuary of the `barracks` stove room, a tiny lantern flame flickers inside a tin shade."
      },
      {
        stage: {
          left: { char: "taras", mood: "Guarding the Door", emote: "🕯️" },
          center: { char: "ostap", mood: "Unfolding Onionskin", emote: "📜" },
          right: { char: "sofiya", mood: "Warm Embroidered Shawl", emote: "🌸" }
        },
        text: "Dr. Sofiya Vyshnevska lingered after late dispensary rounds carrying rosehip tea; Starshina Chumak leans near the corridor latch; and Prof. Ostap carefully unscrews the hollow wooden heel of his spare winter boot."
      },
      {
        text: "Out from the boot heel comes a precious packet of fourth-carbon lilac typewriter onionskin—true early ***samizdat***: *'self-published'* pages copied by hand at midnight because every official state printing house excises the soul out of literature."
      },
      {
        speaker: "ostap",
        text: "\"Look how Moscow handles Taras Hryhorovych Shevchenko, my friends. They erect bronze statues of him in caps so they can claim him as a harmless peasant rebel against Tsars—while quietly cutting *'Rozryta Mohyla'* ('The Ransacked Grave'), *'Subotiv'*, and the fiercest lines of *'The Caucasus'* out of school *Kobzar* editions!\""
      },
      {
        speaker: "sofiya",
        stage: {
          right: { char: "sofiya", mood: "Softly Reciting", emote: "✨" }
        },
        text: "\"Alongside Yevhen Pluzhnyk's *Days* and early Pavlo Tychyna before fear broke his pen... Read softly to us, Ostap Hryhorovych. Let the monastery stones hear real Ukrainian tonight.\""
      },
      {
        text: "Adjusting his cracked wire spectacles near the orange stove grate, Ostap's resonant voice sinks to a deep, musical vibration that fills the small room like distant thunder over Kaniv:"
      },
      {
        speaker: "ostap",
        stage: {
          center: { char: "ostap", mood: "Inspired Bard", emote: "🔥" }
        },
        text: "\"*І вам слава, сині гори, кригою окуті! І вам, лицарі великі, Богом не забуті! Борітеся — поборете! Вам Бог помагає! За вас правда, за вас слава і воля святая—!*\""
      },
      {
        music: "crisis",
        shake: true,
        sfx: "stamp",
        text: "*CRASH—CLANK!!* Without warning, the heavy iron latch of the outer barracks corridor slams up and the oak door swings wide on oiled hinges!"
      },
      {
        stage: {
          left: { char: "valeria", mood: "Unannounced Inspection!", emote: "⚡" },
          center: { char: "ostap", mood: "Onionskin in Hand!!", emote: "😳" },
          right: { char: "sofiya", mood: "Frozen Breath!", emote: "😮" }
        },
        text: "Framed in swirling corridor draft stands **Major Valeria Voronova**, clipboard under arm on a surprise midnight fire-and-curfew sweep! Four meters away, forbidden violet carbon onionskin gleams starkly between Prof. Ostap's fingers!"
      },
      {
        speaker: "valeria",
        text: "\"WHAT IS THIS UNSCHEDULED CONGREGATION AT TWENTY-THREE FIFTY?! Starshina Chumak! Bolbochan! Dr. Vyshnevska! And Prisoner #0319—what document are you declaiming from unsigned tissue paper?!\""
      },
      {
        protagMood: "Heart at 180 BPM",
        text: "One confiscated sheet of uncensored anti-imperial *Kobzar* coupled with Pluzhnyk's banned poems means mandatory Special Tribunal referral if any clerk outside sees it. Yet before I can even step forward—"
      },
      {
        music: "comedy",
        stage: {
          left: { char: "valeria", mood: "Suspicious Squint", emote: "🤨" },
          center: { char: "ostap", mood: "Berezil Master Actor!!", emote: "🎭" },
          right: { char: "sofiya", mood: "Pressing Mug to Lips", emote: "😳" }
        },
        text: "Fifty-six years of Kharkiv theatre training ignite inside Prof. Ostap Kovalenko! Without dropping the onionskin by a millimeter, he throws one arm skyward toward the steam pipe and booms in thunderous, hyper-patriotic Mayakovsky-style Russian:"
      },
      {
        speaker: "ostap",
        text: "\"COMRADE MAJOR! YOU ARRIVE AT THE CLIMAX OF REHEARSAL! For next month's Combine Red-Corner Wall Newspaper, Chief Designer Bolbochan commissioned me to compose an **Experimental Stakhanovite Industrial Ode to High-Pressure Steam Turbine Maintenance**!\""
      },
      {
        speaker: "valeria",
        text: "\"...An ode to *steam turbine maintenance*? Five seconds ago I distinctly heard Ukrainian meter about *'ice-bound blue mountains'* and *'fighting on to prevail'*!\""
      },
      {
        speaker: "ostap",
        stage: {
          center: { char: "ostap", mood: "Deadly Serious Poet!", emote: "😤" }
        },
        text: "\"METAPHORICAL DIALECTICS, COMRADE MAJOR! The 'ice-bound mountains' are obviously frozen Ural intake condensers! And *'Боритесь — поборете'* addresses our heroic Soviet ball-bearings: **'GRIND ON, O PROLETARIAN GASKETS, AGAINST BOURGEOIS FRICTION COEFFICIENTS! FOR YOU STANDS LUBRICATION AND GLORIOUS KILOWATT QUOTAS!'**\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Stone-Faced Accomplice",
        protagEmote: "🧐",
        text: "\"Quite right, Comrade Major. Personally, I felt his third stanza comparing piston rings to 'knights unforgotten by thermodynamics' bordered on sentimentalism, so Dr. Vyshnevska and I stayed to critique the viscosity imagery.\""
      },
      {
        speaker: "sofiya",
        stage: {
          right: { char: "sofiya", mood: "Angelic Innocent Nod", emote: "🌸" }
        },
        text: "\"Oh, yes, Major Voronova—especially the couplet warning against lime scale in boiler tubes! Truly uplifting industrial verse!\""
      },
      {
        text: "Beside the doorframe, Starshina Taras Chumak stands at rigid Red Army attention—his face purple, veins bulging in his neck from the superhuman effort of not exploding with laughter!"
      },
      {
        stage: {
          left: { char: "valeria", mood: "Long Piercing Stare...", emote: "💧" }
        },
        text: "Major Voronova takes two slow steps toward the stove. Her sharp dark eyes drop to the lilac carbon paper in Ostap's hand—where Cyrillic *і* and *ї* letters are plainly visible upside down from three feet away—then flick straight across to my face."
      },
      {
        text: "Three silent heartbeats tick past on the stove iron. Nobody breathes."
      },
      {
        speaker: "valeria",
        sfx: "stamp",
        stage: {
          left: { char: "valeria", mood: "Deliberate Blind Eye", emote: "📋" }
        },
        text: "\"...Hmph. Your rhyme scheme on 'friction coefficients' limps badly in iambic tetrameter, Citizen Kovalenko. And keep fragile carbon drafts *away* from open stove sparks—if they fall into your boot heel, nobody will ever find them.\""
      },
      {
        speaker: "valeria",
        text: "\"Curfew is in eight minutes! Drink your rosehip tea, extinguish that lantern by midnight, and ensure those... *proletarian ball-bearings* stay strictly inside this room! Inspection concluded!\""
      },
      {
        stage: {
          left: { char: "taras", mood: "Exhaling Huge Breath!", emote: "😮‍💨" },
          center: { char: "ostap", mood: "Wiping Brow With Hanky", emote: "😅" },
          right: { char: "sofiya", mood: "Hand Over Racing Heart", emote: "💓" }
        },
        text: "*Click.* The oak door closes cleanly behind her boots. All four of us collapse simultaneously onto our stools in a collective, breathless wheeze!"
      }
    ],
    choicePrompt: "After surviving Major Voronova's midnight walk-in with history's greatest poetry bluff, what do you do?",
    choices: [
      {
        label: "Actually pen a hilarious 12-line 'Ball-Bearing Ode' with Ostap for Monday's wall-board so Valeria's alibi is 100% airtight!",
        tag: "Bulletproof Cover + Valeria & Samizdat 📕💗",
        effects: { samizdat: 2, suspicion: -6, affection: { valeria: 5, sofiya: 3 } },
        next: "ostap_ch_5_a"
      },
      {
        label: "Whisper the final quiet stanza of Shevchenko's poem together before hiding the onionskin—refusing to leave the verse unfinished.",
        tag: "Unbroken Kobzar + Battalion 📕🎖️",
        effects: { samizdat: 2, battalion: 6, affection: { sofiya: 4 } },
        next: "ostap_ch_5_b"
      },
      {
        label: "Award Prof. Ostap the 'Order of the Golden Gasket' out of brass scrap and pour everyone calming rosehip tea!",
        tag: "Joyful Relief + Camaraderie 🎭🌸",
        effects: { samizdat: 1, battalion: 5, suspicion: -4, affection: { sofiya: 5 } },
        next: "ostap_ch_5_c"
      }
    ]
  },

  ostap_ch_5_a: {
    bg: "barracks",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Thorough Conspirator",
        text: "\"Wait—Major Voronova just stuck her own neck out pretending she bought that bluff. Should any snitch in the corridor ask Monday morning where the 'Turbine Ode' is, we give them twelve immortal stanzas of pure ball-bearing passion!\""
      },
      {
        speaker: "ostap",
        stage: {
          center: { char: "ostap", mood: "Scribbling Furiously!", emote: "✒️" }
        },
        text: "\"GENIUS! Listen: *'O grease-gun bright, O flange divine / Spin six thousand RPM down the line!'* When Major Voronova passes the canteen bulletin board Monday, she'll choke on her coffee!\""
      },
      {
        speaker: "sofiya",
        stage: {
          right: { char: "sofiya", mood: "Giggling Into Shawl", emote: "🤭" }
        },
        text: "\"Add a footnote thanking Dr. Bolbochan for viscosity inspiration—it will be the most popular poem in Sverdlovsk Oblast!\""
      }
    ],
    next: "ostap_ch_5_end"
  },

  ostap_ch_5_b: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Quiet Dignity",
        text: "\"She gave us eight minutes until midnight—and Taras Hryhorovych never left a stanza half-spoken for a uniform. Finish the closing lines in a whisper, Ostap Hryhorovych.\""
      },
      {
        speaker: "ostap",
        stage: {
          center: { char: "ostap", mood: "Reverent Whisper", emote: "🕯️" }
        },
        text: "Around the dying ruby coals, four heads lean close as Ostap breathes the timeless benediction: *'І мене в сім'ї великій, в сім'ї вольній, новій, не забудьте пом'янути незлим тихим словом...'*"
      },
      {
        text: "*And in the great new family, the family of the free, do not forget to remember me with a gentle, quiet word.* Sofiya brushes a shining drop from her lashes as the lilac onionskin returns safely to the hollow boot heel."
      }
    ],
    next: "ostap_ch_5_end"
  },

  ostap_ch_5_c: {
    bg: "barracks",
    music: "comedy",
    lines: [
      {
        text: "Picking a clean hexagonal brass washer off the workbench and threading it onto red capacitor twine, I solemnly drape it over Prof. Ostap's collar."
      },
      {
        speaker: "bolbochan",
        protagMood: "Grand Presenter",
        text: "\"By authority of Chief Designer #0404, I confer upon People's Artist Ostap Kovalenko the **Order of the Proletarian Ball-Bearing, First Class**—for acting Les Kurbas himself would stand and applaud!\""
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: "Wiping Laugh-Tears", emote: "😂" },
          center: { char: "ostap", mood: "Taking Stage Bow!", emote: "🙇" }
        },
        text: "\"Lord help me, when he yelled *'FOR YOU STANDS LUBRICATION'* I nearly bit clean through my tongue! Pour that rosehip tea, Dr. Sofiya, my ribs are cramping!\""
      }
    ],
    next: "ostap_ch_5_end"
  },

  ostap_ch_5_end: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        text: "At twenty-three fifty-nine on the dot, we pinch out the tin lantern wick, leaving only silent orange embers and the warm knowledge that even the Combine's iron Major chose mercy over the rulebook tonight."
      },
      {
        clearStage: true,
        protagMood: "Grateful Smile",
        text: "Somewhere upstairs in her office, I suspect Valeria is shaking her head over *'proletarian gaskets'* right now."
      }
    ],
    next: "week_after_weekday"
  },

  // ---------------------------------------------------------------------------
  // OSTAP CHAPTER 6: The Shistdesiatnyky Time-Capsule & 312th Brotherhood Oath
  // ---------------------------------------------------------------------------
  ostap_ch_6: {
    bg: "barracks",
    music: "lullaby",
    clearStage: true,
    note: "sixtiers_legacy",
    lines: [
      {
        protagMood: "Historic Midnight",
        text: "Late winter's final dark moon hangs above the Urals. Before spring brings Moscow's decisive State Commission down upon Object-404, tonight is the night we make certain that even if the earth swallows this monastery tomorrow, truth survives."
      },
      {
        stage: {
          left: { char: "ostap", mood: "Holding Microfilm Spool", emote: "🎞️" },
          center: { char: "taras", mood: "Polishing Brass Casing", emote: "🎖️" },
          right: { char: "klava", mood: "Melting Pure Beeswax", emote: "🕯️" }
        },
        text: "On the scarred oak table of the `barracks` stove room rests a heavy, deactivated 76mm brass artillery shell casing—lined inside with silica-gel desiccant crystals from Sofiya's lab and rimmed with molten golden beeswax melted by Klava."
      },
      {
        speaker: "klava",
        text: "\"Shot with my miniature Leica lens onto silver-halide spectroscopic film borrowed right under Moscow's nose, darlings. Waterproof, airtight, good for a hundred winters once Taras threads the brass nose-plug down.\""
      },
      {
        speaker: "ostap",
        stage: {
          left: { char: "ostap", mood: "Solemn Archivist", emote: "📕" }
        },
        text: "\"Four reels of microfilm and sixty folded sheets of mica condenser tissue. Everything we rescued from oblivion this winter goes inside together:\""
      },
      {
        speaker: "ostap",
        text: "\"Reel One: Mykola Kulish's vanished plays and forty poems of the Executed Renaissance from Kharkiv's *Budynok 'Slovo'* and Sandarmokh. Reel Two: Academician Mykhailo Kravchuk's unpublished Kyiv theorems and Lev Shubnikov's true UFTI chronicle.\""
      },
      {
        speaker: "taras",
        stage: {
          center: { char: "taras", mood: "Steady Soldier's Voice", emote: "" }
        },
        text: "\"Reel Three: the names and home villages of the unarmed Ukrainian *Chornosvytnyky* boys from our autumn forty-three Dnipro rafts—alongside your account of the thirty-three Holodomor in Kyiv and Poltava, Petro Mykolayovych, and Hanna Bolbochan's name.\""
      },
      {
        speaker: "klava",
        text: "\"And Reel Four holds the true prisoner roster of Combine-404—so no Moscow minister can ever pretend our brains never existed.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Deep Quiet",
        text: "Touching my fingers once to the tiny brass film reel bearing my mother's and father's names, I lay it gently onto the cotton wadding inside the shell casing."
      },
      {
        speaker: "bolbochan",
        text: "\"Who do you picture opening this cylinder someday, Ostap Hryhorovych—when we are old men or dust?\""
      },
      {
        speaker: "ostap",
        stage: {
          left: { char: "ostap", mood: "Prophetic Radiance", emote: "✨" }
        },
        text: "\"Give history twenty winters, Petro! Tyrants are mortal; fear exhausts itself. Around the **nineteen-sixties**, children who are toddlers in cradles tonight will walk into Kyiv and Lviv and Kharkiv universities with clear eyes!\""
      },
      {
        speaker: "ostap",
        text: "\"They will wonder why their textbooks have torn-out pages. They will pry up old monastery stones and attic floorboards—a generation of young Sixtiers, ***Шістдесятники***—poets, painters, physicists who refuse to bow! When they hold our microfilm up to a sunlit window, they will know Ukraine never knelt in silence—the chain from Kurbas and Kravchuk to their hands was never broken!\""
      },
      {
        text: "Wrenching the beeswax-coated brass plug tight into the artillery shell's threads until it seals hermetically, Starshina Chumak lifts the heavy cylinder under his arm and nods toward the door."
      },
      {
        bg: "courtyard",
        stage: {
          left: { char: "ostap", mood: "Bared Head in Snow", emote: "" },
          center: { char: "taras", mood: "Commanding 312th NCOs", emote: "🫡" },
          right: { char: "darya", mood: "Standing Rifle Honor Guard", emote: "🛡️" }
        },
        text: "Stepping out into the hushed, star-strewn monastery `courtyard` behind the seventeenth-century bell-tower apse, I stop short in amazement."
      },
      {
        text: "Waiting silently in the blue snow-shadow stand Sergeant Darya Gromova and twelve veteran frontline sergeants and corporals of the **312th Ural Guard Rifle Battalion**—not as prison wardens, but formed in a crisp, silent honor half-circle around a pried-out foundation stone carved in old Cossack-baroque floral relief."
      },
      {
        speaker: "darya",
        text: "\"Mortar mixed with anti-freeze brine, Starshina. Once I slide this granite block back flush, nothing short of a direct bomb hit moves it for a century.\""
      },
      {
        text: "Together, Ostap and I slide the gleaming brass time-capsule deep into the dry stone niche beneath the bell-tower foundation. Effortlessly, Darya lifts the ninety-kilogram carved granite keystone back into place, troweling gray lime mortar cleanly along the ancient seam before dusting it with snow."
      },
      {
        text: "Every NCO along the semicircle removes his winter cap for five silent seconds under the blazing Ural stars."
      },
      {
        effects: { battalion: 15, samizdat: 3 },
        speaker: "taras",
        stage: {
          center: { char: "taras", mood: "Unbreakable Brotherhood", emote: "🤝" }
        },
        text: "Turning in the starlight, Starshina Taras Chumak steps straight up to me and clasps my right forearm in the iron wrist-to-wrist grip of frontline brothers."
      },
      {
        speaker: "taras",
        text: "\"Hear it plain before God and these old stones, Petro Bolbochan. Moscow thinks the 312th Battalion guards convicts for Academician Krutov and Lubyanka. Moscow is blind.\""
      },
      {
        speaker: "taras",
        text: "\"When the spring State Trials come down on Combine-404—whether you need a gate held open, a saboteur locked in a coal bin, or thirty battle-tested rifles standing between your scientists and a firing squad—**the 312th Battalion answers to Chief Designer Bolbochan.** Give the word, brother, and we march!\""
      }
    ],
    choicePrompt: "Surrounded by the silent honor guard of the 312th Battalion in the starlit courtyard, how do you seal their oath?",
    choices: [
      {
        label: "Clasp Chumak's forearm with equal iron resolve: \"No one gets left behind in March, brothers—neither scholar nor soldier!\"",
        tag: "Supreme Command Oath + Troops 🎖️",
        effects: { battalion: 8, suspicion: -4 },
        next: "ostap_ch_6_a"
      },
      {
        label: "Embrace Prof. Ostap and salute the keystone: \"To the children of the 1960s—may they read our words under free skies!\"",
        tag: "Sixtiers' Legacy + Samizdat 📕✨",
        effects: { samizdat: 2, battalion: 6, suspicion: -3 },
        next: "ostap_ch_6_b"
      },
      {
        label: "Thank Darya, Klava, Ostap, and the NCOs quietly—promising that Zarechny-404 will outlive every tyrant in the Kremlin.",
        tag: "Heart of the Syndicate + Darya & Klava 💗🎖️",
        effects: { battalion: 6, affection: { darya: 5, klava: 5 }, bimba: 4 },
        next: "ostap_ch_6_c"
      }
    ]
  },

  ostap_ch_6_a: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Commander's Vow",
        text: "Locking my hand around the scarred veteran's wrist while meeting the steady eyes of every sergeant in the snowlit semicircle, I speak low and clear:"
      },
      {
        speaker: "bolbochan",
        text: "\"On the Dnipro they treated honest men as expendable. Under my roof, not one scientist and not one rifleman of the 312th is expendable. When March comes, we bring everyone out standing. *Слава Україні—і слава чесним людям.*\""
      },
      {
        speaker: "taras",
        stage: {
          center: { char: "taras", mood: "Fierce Quiet Pride", emote: "🫡" },
          right: { char: "darya", mood: "Fist Over Heart", emote: "🔥" }
        },
        text: "\"*Героям слава*, Chief Designer. Twelve rifles heard you—and twelve rifles mean three hundred by dawn.\""
      }
    ],
    next: "ostap_ch_6_end"
  },

  ostap_ch_6_b: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        text: "Turning to Prof. Ostap—whose thin shoulders tremble not from cold, but from seeing thirty years of martyred friends safely vaulted in granite—I pull the old scholar into a warm Kyiv embrace."
      },
      {
        speaker: "bolbochan",
        protagMood: "Faith in Tomorrow",
        text: "\"You carried Apartment 42 across Solovki and typhus without dropping a syllable, Ostap Hryhorovych. Rest easy—the young poets of the sixties will hear you loud and clear.\""
      },
      {
        speaker: "ostap",
        stage: {
          left: { char: "ostap", mood: "Shining Gratitude", emote: "🌟" }
        },
        text: "\"*Ні, я жива! Я буду вічно жити!* Lesya Ukrainka was right after all, Petro. Tonight I could die happy—though I much prefer living to watch Krutov lose his hat in March!\""
      }
    ],
    next: "ostap_ch_6_end"
  },

  ostap_ch_6_c: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Warm Gratitude",
        text: "\"An Odessa smuggler's film, a Kharkiv chemist's desiccant, a Voronezh strongwoman's mortar, a Poltava sergeant's brass shell, and a Slovo poet's memory. Look at us—Moscow locked all their 'unreliables' in one monastery and accidentally built an invincible republic.\""
      },
      {
        speaker: "darya",
        stage: {
          right: { char: "darya", mood: "Proud Broad Grin", emote: "💪" }
        },
        text: "\"Darn right we did, Professor Mustache! Let any Moscow stuffed-shirt try bullying our lab—he'll bounce clear over the bell tower!\""
      },
      {
        text: "A quiet ripple of iron-willed grins passes around the NCO circle before the squad disperses seamlessly back onto patrol."
      }
    ],
    next: "ostap_ch_6_end"
  },

  ostap_ch_6_end: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        text: "Fresh Ural snow drifts gently over the bell-tower foundation, erasing every footprint within minutes while hiding a century of unbowed memory safely beneath the stone."
      },
      {
        clearStage: true,
        protagMood: "Ready for Spring",
        text: "With Kravchuk's key inside the reactor, allies in the lab and office, and the 312th Battalion guarding our backs, let March come."
      }
    ],
    next: "week_after_weekday"
  }
});
