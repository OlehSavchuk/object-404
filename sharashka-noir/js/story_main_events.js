// MAIN CAMPAIGN EVENTS FOR OBJECT-404 (GRAND 6-MONTH DIRECTOR'S CUT)
// 1. Classic Monastery Reactor Prologue (Restored & Expanded!)
// 2. Oct Milestone (Wk 4): General Zubov's "Soviet Pumpkin Atom" Inspection
// 3. Nov Milestone (Wk 8): The Great Holiday Parade in Zarechny-404
// 4. Dec Milestone (Wk 12): New Year's Eve Blizzard Masquerade & Kyiv Phase-Key
// 5. Jan Milestone (Wk 16): Academician Krutov's Rival Sabotage Commission (Dynamic 5-Heroine Loyalty!)
// 6. Feb Milestone (Wk 20): Red Army Day Parade, Maslenitsa & Starlight Confession Lock
// 7. March 1944 Multi-Scene Romance Finales (All 7 Endings!)

Object.assign(window.STORY_SCENES, {
  // =========================================================================
  // 1. RESTORED CLASSIC MONASTERY REACTOR PROLOGUE ("ENTROPY & BIMBA-1")
  // =========================================================================
  prologue_start: {
    chapter: "PROLOGUE • OCTOBER 1943",
    bg: "lab",
    music: "lab",
    clearStage: true,
    note: ["bolbochan_history", "sharashka_system"],
    lines: [
      {
        protagMood: "Stoic Mustache",
        protagEmote: "",
        text: "There are three fundamental laws of thermodynamics, and Special Design Bureau No. 404 violates all of them before breakfast."
      },
      {
        text: "First: energy can neither be created nor destroyed—unless Comrade Beria sends a telegram demanding twenty percent more of it by Friday, in which case we draw steeper arrows on the chalkboard."
      },
      {
        text: "Second: entropy in a closed system always increases. Take an eighteenth-century Tsarist Orthodox monastery in the Ural Mountains, wrap it in triple-strand barbed wire alongside a secret closed town called **Zarechny-404**, stuff forty arrested physicists beneath frescoes of weeping saints, and order them to invent an atomic superweapon out of scrap copper and turnip peelings."
      },
      {
        text: "Third: as temperature approaches absolute zero, motion ceases—except for my mustache, which requires three drops of stolen castor oil every morning lest I look like a defeated Bolshevik."
      },
      {
        speaker: "bolbochan",
        item: "ribs",
        protagMood: "Aristocratic Composure",
        text: "\"Slide rule: calibrated. Tea in podstakannik: lukewarm, tastes faintly of pine resin and state paranoia. Cylindrical reactor core 'Bimba-1': glowing a deeply convincing shade of theatrical cyan.\""
      },
      {
        item: null,
        sfx: "geiger",
        text: "In the center of the vaulted monastery nave, our pride and joy—a seven-foot glass-and-boiler-steel cylinder surrounded by brass vacuum-tube racks and stained-glass lenses—emits an ominous, soothing hum. Inside it sits enriched heavy-water moderator coils, two industrial heaters, and a genuine sub-critical lattice Moscow expects us to test across the coming seasons."
      },
      {
        text: "Moscow calls it Project *Yadriona Bimba*. Roughly translated from bureaucratic panic: 'The Atomic Mega-Whopper.' Outside these frosted walls, the autumn of 1943 burns across half a continent as divisions clash along the Dnipro River toward Kyiv."
      },
      {
        music: "tender",
        note: "holodomor_kyiv",
        protagMood: "Kyiv Melancholy",
        text: "Kyiv. Even after five years in transit prisons and sharashka laboratories, the name still catches behind my ribs like a shard of winter ice."
      },
      {
        text: "Ten years ago—the winter of thirty-two and spring of thirty-three—I was twenty, starving on watery millet in a freezing student dormitory near Volodymyrska Street, filling margins with Dirac equations under Academician Mykhailo Kravchuk until my fingers turned blue."
      },
      {
        text: "Letters from my mother's village near Poltava simply stopped arriving. The dean told us rural mail trains were 'reorganized for grain quotas.' OGPU troops stood at the railway stations turning back skeletal peasants whose dialect sounded like my mother's lullabies."
      },
      {
        text: "I buried my nose deeper in quantum mechanics because equations did not lie. I did not know—God forgive me, I *did not know*—until autumn thirty-three, when a cousin slipped into Kyiv in a coal tender and handed me my mother's embroidered collar and a jar of dried sour cherries she had hidden under a floorboard for my graduation. She had died in April in the Holodomor."
      },
      {
        text: "When my father Mykola—forty years a senior locomotive engineer—walked into the district committee hall and called the requisition commissar a murderer to his face, they gave him ten years in the Kolyma gold mines without right of correspondence."
      },
      {
        protagMood: "Deadpan Defiance",
        text: "As for me? By 1939 they called me 'Bolbochan'—first as an insult during my NKVD interrogation because of my surname, my posture, and my refusal to shave the Colonel-style mustache; later out of grudging awe when they realized nobody else in the camp could integrate neutron diffusion equations in his head."
      },
      {
        speaker: "bolbochan",
        text: "\"Four seasons ahead—twenty-eight weeks from October blizzards to Midsummer's Ivana Kupala night in July 1944. If Bimba-1 fails Moscow's audits, four hundred inmates and guards go to Kolyma. Yet if I hand Comrade Stalin an unlocked city-killer... nobody from Kyiv to Prague will ever breathe free air again. Therefore, Bimba-1 must hum, dazzle, heat our tea—and answer to a secret mathematical lock only I possess.\""
      },
      {
        music: "comedy",
        shake: true,
        sfx: "stamp",
        protagMood: "Startled Dignity",
        protagEmote: "⁉️",
        text: "*CRASH!*"
      },
      {
        stage: {
          center: { char: "darya", mood: "Cheerful Powerhouse", emote: "💪" }
        },
        text: "The heavy oak sacristy doors fly off a brass hinge—not from fission, thank heaven, but because Sergeant Darya Gromova of the **312th Ural Guard Battalion** has entered carrying an eighty-kilogram lead radiation brick under each arm like loaves of rye bread."
      },
      {
        speaker: "darya",
        stage: {
          center: { char: "darya", mood: "Grinning Escort", emote: "✨" }
        },
        text: "\"Morning, Professor Mustache! Rise and shine! Where do you want these shiny grey marshmallows? Major Voronova's marching down the cloister right behind me, and her braids are swinging at Defcon Three!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Polite Disbelief",
        protagEmote: "💧",
        text: "\"Good morning, Sergeant Gromova. First, those 'marshmallows' normally require a crane and two sober sappers. Second, please set them gently beside the oscilloscope before you crack the eighteenth-century crypt floor.\""
      },
      {
        speaker: "darya",
        stage: {
          center: { char: "darya", mood: "Flexing", emote: "😁" }
        },
        text: "\"Bah! Cranes are for artillerymen who skip buckwheat porridge! Besides, my orders say: 'Protect Prisoner-Specialist Bolbochan from Nazi paratroopers, falling icicles, and his own frail bourgeois wrists.'\""
      },
      {
        stage: {
          left: { char: "darya", mood: "At Attention", emote: "" },
          right: { char: "sofiya", mood: "Serene Smile", emote: "🌸" }
        },
        text: "From behind a bank of bubbling glass distillation coils steps Dr. Sofiya Vyshnevska, adjusting her round wire-rimmed spectacles. Even in a state-issue lab coat patched at the elbows, she radiates pre-war conservatory grace—having embroidered tiny blue cornflowers right over her prisoner number."
      },
      {
        speaker: "sofiya",
        text: "\"Good morning, Petro. Good morning, Dasha dear. Mind your boots near the mercury barometer—it gets terribly nervous when people slam doors. Here, Petro, swap that cold tea for fresh rosehip infusion warmed on the heavy-water mantle.\""
      },
      {
        music: "tango",
        shake: true,
        sfx: "stamp",
        stage: {
          left: { char: "darya", mood: "Saluting-ish", emote: "❗" },
          center: { char: "valeria", mood: "Imperious Glare", emote: "💢" },
          right: { char: "sofiya", mood: "Polite Composure", emote: "☕" }
        },
        text: "Sharp jackboots click across the flagstones like a metronome set to *Allegro Furioso*. Major Valeria Voronova sweeps into Isotope Hall 'Bimba-1', razor-tailored dark charcoal-black NKVD greatcoat flared over her shoulders, twin platinum braids whipping beneath her dark red-star peaked cap, vivid emerald-green eyes flashing as she clutches a crimson 'TOP SECRET' folder like a battle shield."
      },
      {
        speaker: "valeria",
        text: "\"ATTEN-SHUN! Why is there steam smelling of wild berries rising from Isotope Condenser Number Four?! Prisoner Bolbochan! Explain yourself before I reclassify your mustache as anti-Soviet agitation!\""
      }
    ],
    choicePrompt: "How does Bolbochan greet Major Voronova's morning inspection?",
    choices: [
      {
        label: "\"Purely an exothermic heavy-proton aromatic test, Comrade Major. Also, your cap badge is polished to mirror perfection today.\"",
        tag: "Smooth + Valeria 💗",
        effects: { affection: { valeria: 8 }, bimba: 4, suspicion: -4, dignity: 5 },
        next: "prologue_valeria_smooth"
      },
      {
        label: "\"Technically, Comrade Major, Moscow sent us three crates of pickled herring instead of pitchblende last Tuesday.\"",
        tag: "Deadpan Sarcasm",
        effects: { affection: { valeria: 4, sofiya: 4 }, suspicion: 4, dignity: 10 },
        next: "prologue_valeria_sarcastic"
      },
      {
        label: "Shield Sofiya's teapot behind your back and offer Valeria a freshly poured glass in a ceremonial podstakannik.",
        tag: "Chivalrous + Sofiya/Valeria 💗",
        effects: { affection: { sofiya: 7, valeria: 5, darya: 3 }, dignity: 8 },
        next: "prologue_valeria_tea"
      }
    ]
  },

  prologue_valeria_smooth: {
    lines: [
      {
        speaker: "valeria",
        stage: {
          left: { char: "darya", mood: "Snickering", emote: "🤭" },
          center: { char: "valeria", mood: "Blushing Fury", emote: "😳" },
          right: { char: "sofiya", mood: "Gentle Amusement", emote: "" }
        },
        text: "\"M-Mirror perfection?! Do you think an officer of State Security polishes her brass so—so decadent Kyiv physicists can check their infuriating facial hair in it?!\""
      },
      {
        speaker: "valeria",
        text: "\"I-It's not like I came down here early to see you, Prisoner 0404! The People's Commissariat simply requires daily confirmation that you haven't evaporated yourself!\""
      }
    ],
    next: "prologue_marta_klava_intro"
  },

  prologue_valeria_sarcastic: {
    lines: [
      {
        speaker: "valeria",
        stage: {
          left: { char: "darya", mood: "Holding Back Laughter", emote: "🤣" },
          center: { char: "valeria", mood: "Eye Twitching", emote: "💢" },
          right: { char: "sofiya", mood: "Quiet Smile", emote: "" }
        },
        text: "\"That herring was misrouted from the Northern Fleet Supply Directorate, and you KNOW it! Do not mock Soviet logistics with that—that unbearably aristocratic eyebrow raise, Bolbochan!\""
      },
      {
        speaker: "darya",
        text: "\"To be fair, Comrade Major, the herring did glow in the dark after Thursday. Might still split an atom if we throw it hard enough!\""
      }
    ],
    next: "prologue_marta_klava_intro"
  },

  prologue_valeria_tea: {
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Old-World Gentleman",
        text: "\"Entirely my experiment, Comrade Major. Dr. Vyshnevska was merely recording boiling points. Please—even the iron fist of the proletariat deserves warm fingers in October.\""
      },
      {
        speaker: "valeria",
        stage: {
          left: { char: "darya", mood: "Impressed", emote: "✨" },
          center: { char: "valeria", mood: "Caught Off Guard", emote: "💗" },
          right: { char: "sofiya", mood: "Grateful Glance", emote: "🌸" }
        },
        text: "\"Wh— Fraternizing with inmates over contraband botanical beverages is strictly irregular! ...Hmph. Acceptable thermal conductivity. Barely!\""
      }
    ],
    next: "prologue_marta_klava_intro"
  },

  prologue_marta_klava_intro: {
    music: "comedy",
    lines: [
      {
        flash: "rgba(162, 155, 254, 0.65)",
        shake: true,
        sfx: "geiger",
        text: "Before Major Voronova can open her crimson dossier, an overhead ventilation grille bursts open in a cloud of chalk dust and roasted chicory smoke!"
      },
      {
        stage: {
          left: { char: "valeria", mood: "Exasperated", emote: "💢" },
          center: { char: "marta", mood: "Apocalyptic Pose", emote: "⚡" },
          right: { char: "klava", mood: "Amused Smirk", emote: "🔧" }
        },
        text: "Landing on a workbench with her oversized lab coat billowing like a vampire's cape is twenty-two-year-old quantum prodigy Marta 'Frau Blitz' Lindemann—followed leisurely up the cellar stairs by Quartermaster Klavdiya 'Klava' Zaitseva twirling a pipe wrench."
      },
      {
        speaker: "marta",
        text: "\"EUREKA UND GOTTERDAMMERUNG! Tremble, mortals of Object-404! By cross-wiring the cyclotron magnet to three Italian artillery shells, I have birthed... THE QUANTUM ESPRESSO PERCOLATOR!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Deadpan Appraisal",
        protagEmote: "☕",
        text: "\"Fraulein Lindemann, please tell me you did not use our monthly heavy-water ration to brew acorn coffee again.\""
      },
      {
        speaker: "klava",
        stage: { right: { char: "klava", mood: "Winking Tease", emote: "😉" } },
        text: "\"Easy, Little Sparkplug, before you blow my boiler fuses. Morning, Major. Morning, handsome~ Every time you frown like an exiled Hetman, Petro, the steam pressure in this monastery goes up two atmospheres. Drop by the boiler speakeasy soon—picked up a Far East rail dispatch you'll want to hear.\""
      },
      {
        speaker: "valeria",
        stage: { left: { char: "valeria", mood: "Command Briefing", emote: "📋" } },
        text: "\"QUIET, ALL OF YOU! Listen to Moscow's four-season directive: Object-404 must bring Bimba-1 to operational readiness by **Midsummer 1944**—with monthly Moscow checks, mandatory town parades, and escorted **Sunday passes into Closed Town Zarechny-404** for specialists who meet their weekly quotas!\""
      },
      {
        stage: {
          left: { char: "ostap", mood: "Adjusting Taped Glasses", emote: "📕" },
          right: { char: "taras", mood: "Friendly Nod at Door", emote: "🎖️" }
        },
        text: "By the sacristy archway, elder Kharkiv dissident scholar **Prof. Ostap Kovalenko** and veteran **Starshina Taras Chumak** of the 312th Guard Battalion exchange a quiet, knowing nod with me. Twenty-eight four-season weeks ahead: daily sharashka talks, Saturday kitchen and underground quests, Sunday cinema, banya, and river dates, and surviving the winter together with our dignity intact."
      },
      {
        speaker: "bolbochan",
        protagMood: "Master Strategist",
        text: "\"Very well, gentlemen of science—and since there are no other gentlemen in the room, I address my mustache. Let Week One begin.\""
      }
    ],
    next: "prologue_winter_circle_intro"
  },

  // =========================================================================
  // 2. END OF OCTOBER (WEEK 4): GENERAL ZUBOV'S "PUMPKIN ATOM" INSPECTION
  // =========================================================================
  milestone_oct_zubov: {
    chapter: "OCT FINALE • GENERAL ZUBOV'S INSPECTION",
    bg: "lab",
    music: "crisis",
    clearStage: true,
    lines: [
      {
        shake: true,
        sfx: "stamp",
        protagMood: "Battle Readiness",
        text: "October 30th, 1943. Surrounded by snow-dusted bodyguards, **General-Lieutenant Zubov**—fifty-eight, shaped like an armored turnip, chest clinking with nineteen brass medals awarded mostly for shouting at tractor schedules—storms into Monastery Hall 'Bimba-1'!"
      },
      {
        stage: {
          left: { char: "sofiya", mood: "Poised at Glycerol Valve", emote: "🧪" },
          center: { char: "zubov", mood: "Inspecting With Pocket Watch!", emote: "🎖️" },
          right: { char: "valeria", mood: "Snapping Salute", emote: "📋" }
        },
        speaker: "zubov",
        text: "\"SO! This is Object-404's cylindrical *Yadriona Bimba*! Hmph! Prisoner Bolbochan—suspiciously neat mustache! Tell me: my nephew in artillery says an atom is too tiny to see with a magnifying glass. WHY ARE WE SPLITTING TINY ATOMS?! Build me a Soviet atom the size of a pumpkin and split THAT with a pickaxe!\""
      },
      {
        protagMood: "Maintaining Sanity",
        protagEmote: "💧",
        text: "Behind Zubov's shoulder, Major Voronova shoots me a look of pure pleading terror: *Do not tell him his nephew is an idiot or we all shovel snow in Magadan.*"
      }
    ],
    choicePrompt: "Explain 'Soviet Pumpkin Atoms' to General-Lieutenant Zubov!",
    choices: [
      {
        label: "\"Comrade General, small bourgeois atoms selfishly hoard energy—only proletarian compression forces millions into collective solidarity at once!\"",
        tag: "Master Ideological Bluff (+12% Bimba, -8 NKVD)",
        effects: { bimba: 12, suspicion: -8, affection: { valeria: 6, klava: 4 } },
        next: "milestone_oct_zubov_2"
      },
      {
        label: "\"If Comrade General steps within forty centimeters of our cylinder without lead trousers, his nineteen medals will magnetize straight to his kidneys.\"",
        tag: "Intimidation Comedy (+10% Bimba, +Darya/Marta 💗)",
        effects: { bimba: 10, dignity: 10, affection: { darya: 6, marta: 6 } },
        next: "milestone_oct_zubov_2"
      }
    ]
  },

  milestone_oct_zubov_2: {
    lines: [
      {
        flash: "rgba(56, 217, 245, 0.85)",
        shake: true,
        sfx: "geiger",
        text: "When Zubov lunges for the red switch, our entire monastery crew fires our synchronized spectacle: Sofiya swirls luminescent barium-glycerol inside the cyan cylinder, Marta arcs harmless violet lightning across the frescoes, Klava pumps the submarine gauge pedal, Nino vents fragrant cardamom-steam from the drying pipes, Gena and Rajesh spin the brass gyroscopes, and Darya drops a 200-pound anvil onto an oil drum behind the altar curtain!"
      },
      {
        stage: { center: { char: "zubov", mood: "Dazzled & Humming!", emote: "🤩" } },
        speaker: "zubov",
        text: "\"MOTHER OF—MY DENTAL FILLINGS ARE HUMMING THE INTERNATIONALE! MAGNIFICENT! Major Voronova—double chocolate rations and Sunday town privileges approved through winter! Carry on until the January Academy Audit!\""
      }
    ],
    effects: { rubles: 20 },
    next: (st) => {
      st.week = 5;
      return "week_weekday_hub";
    }
  },

  // =========================================================================
  // 3. END OF NOVEMBER (WEEK 8): THE GREAT HOLIDAY PARADE IN ZARECHNY-404
  // =========================================================================
  milestone_nov_parade: {
    chapter: "NOV FINALE • THE GREAT TOWN PARADE",
    bg: "parade",
    music: "comedy",
    clearStage: true,
    note: ["closed_towns", "dnipro_blackcoats"],
    lines: [
      {
        protagMood: "Marching in Waxed Mustache",
        text: "Holiday Parade Day on **Zarechny-404's Central Square**! Scarlet banners drape the yellow neoclassical columns, garlands of warm bulbs glitter through falling snow, and the garrison brass band plays so bravely in minus fifteen that the tuba player's mustache freezes briefly to his mouthpiece."
      },
      {
        stage: {
          left: { char: "marta", mood: "Atop the Atom Float!", emote: "⚡" },
          center: { char: "valeria", mood: "Ceremonial Dress Coat", emote: "✨" },
          right: { char: "darya", mood: "Carrying Float Axle!", emote: "💪" }
        },
        text: "Object-404's mandatory 'Float of Proletarian Physics' rolls across the cobblestones—featuring a ten-foot papier-mâché lithium atom built by Marta that shoots real blue sparks, until its left wooden wheel snaps right in front of the Mayor's reviewing stand!"
      },
      {
        speaker: "darya",
        shake: true,
        text: "\"DON'T STOP MARCHING, PROFESSOR! I GOT THE AXLE!\" — Before two thousand cheering townsfolk, Sergeant Darya ducks under the truck bed, hoists the entire rear corner of the parade float onto her shoulder like Atlas, and keeps marching in step!"
      },
      {
        speaker: "valeria",
        stage: { center: { char: "valeria", mood: "Blushing Salute", emote: "😳" } },
        text: "\"Keep waving your slide rule with dignity, Bolbochan! Every party official in Ural District is applauding—and stop looking at my ceremonial white gloves like that!\""
      }
    ],
    choicePrompt: "After the Parade Fireworks, who do you share hot spiced sbiten with behind the bandstand?",
    choices: [
      {
        label: "📋 Major Valeria — Compliment her parade command & warm her freezing gloved hands (+10💗 Valeria)",
        tag: "Valeria +10💗",
        effects: { affection: { valeria: 10 }, rubles: 15 },
        next: "milestone_nov_parade_end"
      },
      {
        label: "🌸 Dr. Sofiya & Prof. Ostap — Quiet toast behind the pines as radio news arrives from Kyiv (+10💗 Sofiya, +Samizdat)",
        tag: "Sofiya +10💗 | Samizdat +2",
        effects: { affection: { sofiya: 10 }, samizdat: 2, rubles: 15 },
        next: "milestone_nov_parade_end"
      },
      {
        label: "💪 Darya, Marta & Klava — Sneak off to Café 'Morozhenoye' with parade prize coupons! (+7💗 Each)",
        tag: "Darya/Marta/Klava +7💗",
        effects: { affection: { darya: 7, marta: 7, klava: 7 }, rubles: 15 },
        next: "milestone_nov_parade_end"
      }
    ]
  },

  milestone_nov_parade_end: {
    bg: "barracks",
    music: "hymn",
    clearStage: true,
    lines: [
      {
        stage: {
          left: { char: "taras", mood: "Solemn Frontline Toast", emote: "🎖️" },
          right: { char: "ostap", mood: "Quiet Prayer", emote: "📕" }
        },
        text: "Late that night by the barracks stove, Starshina Chumak pours tin mugs of tea in quiet memory of the Ukrainian village boys—the *Chornosvytnyky* in homespun black coats—who fell crossing the freezing Dnipro for Kyiv earlier this month. Not a dry eye remains around the kettle as December begins."
      }
    ],
    next: (st) => {
      st.week = 9;
      return "week_weekday_hub";
    }
  },

  // =========================================================================
  // 4. END OF DECEMBER (WEEK 12): NEW YEAR'S BLIZZARD & KYIV PHASE-KEY
  // =========================================================================
  milestone_dec_newyear: {
    chapter: "DEC FINALE • NEW YEAR'S EVE 1944",
    bg: "lab",
    music: "carol_inst",
    clearStage: true,
    note: "kravchuk_math",
    lines: [
      {
        protagMood: "Midnight Precision",
        sfx: "geiger",
        text: "December 31st, 1943. While a ferocious Ural blizzard buries the telephone lines and locks Moscow's censors out for the night, our cylindrical reactor **Bimba-1** reaches genuine critical-lattice capability."
      },
      {
        speaker: "bolbochan",
        text: "\"Before midnight strikes, I am sliding seven bronze vernier pins—calibrated to my martyred Kyiv mentor **Academician Mykhailo Kravchuk's** orthogonal polynomials—directly into Bimba-1's control collar. Without the latitude coordinates of St. Sophia's belltower in Kyiv, nobody on Earth can push this cylinder past harmless Cherenkov glow.\""
      },
      {
        bg: "boiler",
        music: "jazz",
        item: "oranges",
        stage: {
          left: { char: "sofiya", mood: "Singing Shchedryk Softly", emote: "🌸" },
          center: { char: "klava", mood: "Spinning X-Ray Swing!", emote: "🎶" },
          right: { char: "valeria", mood: "Looking the Other Way", emote: "🥂" }
        },
        effects: { phaseKey: true, bimba: 10, rubles: 20 },
        text: "Down in the glowing warmth of the Boiler Speakeasy, crates of smuggled Abkhazian tangerines perfume the steam. Klava spins Glenn Miller on a blue ribcage X-ray, Sofiya and Prof. Ostap harmonize softly beneath the pipes, Darya cracks walnuts two at a time in her biceps, Marta lights magnesium sparklers, and even Major Voronova accepts a faceted glass of Georgian fizz!"
      },
      {
        item: null,
        speaker: "sofiya",
        text: "\"And in six nights, Petro—when the first evening star rises on January sixth—come to the brick kitchen after curfew. We are keeping **Sviatyi Vechir** alive behind these walls.\""
      }
    ],
    next: "festival_ukr_christmas"
  },

  // =========================================================================
  // 5. END OF JANUARY (WEEK 16): KRUTOV'S RIVAL SABOTAGE COMMISSION
  // =========================================================================
  milestone_jan_krutov: {
    chapter: () => (window.LANG === "uk" ? "ФІНАЛ СІЧНЯ • РЕВІЗІЯ ТА САБОТАЖ КРУТОВА" : "JAN FINALE • MOSCOW SABOTAGE COMMISSION"),
    bg: "lab",
    music: "crisis",
    clearStage: true,
    onEnter: (st) => {
      if (window.saveSeasonCheckpoint) window.saveSeasonCheckpoint("cp_jan", "🐍 Jan 1944 Audit");
      st.alliesList = [];
      st.saboteursList = [];
      ["valeria", "sofiya", "darya", "marta", "klava", "nino", "gena", "rajesh"].forEach((id) => {
        if ((st.affection[id] || 0) >= 45) st.alliesList.push(id);
        else st.saboteursList.push(id);
      });
      st.loyalCount = st.alliesList.length;
    },
    lines: (st) => {
      const uk = window.LANG === "uk";
      const steps = [
        {
          stage: { center: { char: "krutov", mood: uk ? "Отруйна посмішка" : "Venomous Moscow Smirk", emote: "🐍" } },
          speaker: "krutov",
          text: uk
            ? "«Так-так — в'язень 0404 Болбочан! Я — **академік Аркадій Крутов**, надзвичайний уповноважений Московської комісії. Яка провінційна ідилія — стара церква і підсвічена банка з-під огірків! До вечора п'ятниці ваш \"саботований\" циліндр провалить ревізію, ваші ж жінки підпишуть свідчення проти вас, а лаври проєкту \"Бімба\" повезу до Кремля *я*!»"
            : "\"Well, well—Prisoner 0404 Bolbochan! I am **Academician Arkady Krutov**, Special Plenipotentiary of the Moscow Academy Commission. How charmingly rustic—an old monastery nave and a glowing glass pickle-jar! By Friday evening, your 'sabotaged' cylinder will fail its power audit, your own female staff will sign depositions against you, and *I* shall carry Project Bimba's laurels to the Kremlin!\""
        },
        {
          speaker: "bolbochan",
          protagMood: uk ? "Крижаний погляд полковника" : "Ice-Cold Colonel's Gaze",
          text: uk
            ? "«Ласкаво просимо на Об'єкт-404, академіку Крутов. Я одразу впізнав ваш почерк — переважно тому, що третій розділ вашої дисертації 1939 року списаний слово в слово із зошита мого розстріляного харківського колеги разом із друкарською помилкою»."
            : "\"Welcome to Object-404, Academician Krutov. I recognized your style immediately—mostly because Chapter Three of your 1939 thesis was copied verbatim from my murdered Kharkiv colleague's notebook, typos included.\""
        },
        {
          clearStage: true,
          text: uk
            ? "Упродовж сімдесяти двох напружених годин Крутов викликає кожного ключового члена моєї команди за зачинені двері — пускаючи в хід справи репресованих батьків, візи Комінтерну, московські стипендії та хабарі у десять тисяч рублів..."
            : "Over seventy-two tense hours, Krutov summons every key member of my circle behind closed doors—wielding purged family files, Comintern exit visas, coveted Moscow chairs, and ten-thousand-ruble bribes..."
        }
      ];

      if (st.affection.valeria >= 45) {
        steps.push({
          bg: "office",
          stage: { left: { char: "krutov", mood: "Шантаж", emote: "📋" }, right: { char: "valeria", mood: "Блискучий контрблеф", emote: "💢" } },
          speaker: "valeria",
          effects: { suspicion: -10 },
          text: uk
            ? "Коли Крутов кидає на стіл справу її репресованого батька 1937 року, **вірна Валерія** вдає покірність — а опівночі в клуатрі тицяє мені дублікат ключа від сейфа Крутова, шаріючись до вух: «Н-ніхто не сміє шантажувати МІЙ об'єкт і підставляти МОГО фізика, дурню!»"
            : "When Krutov slaps Valeria's purged father's 1937 file on her desk, **Loyal Valeria** pretends to cooperate—then slips me Krutov's hotel safe key in the snowy cloister while blushing crimson: \"N-Nobody blackmails MY sharashka or frames MY physicist, idiot!\""
        });
      } else {
        steps.push({
          bg: "office",
          stage: { right: { char: "valeria", mood: "Загнана у кут", emote: "💧" } },
          effects: { suspicion: 16 },
          text: uk
            ? "Притиснута до стіни справою репресованого батька — і ще не маючи достатньої близькості зі мною (`Валерія < 45💗`) — Валерія заморожує мої нічні перепустки й віддає Крутову журнали змін, ховаючи очі від пекучого сорому."
            : "Cornered with her purged father's 1937 dossier—and not yet close enough to risk her neck for me (`Valeria < 45💗`)—Valeria freezes my night passes and surrenders our shift ledgers to Krutov, averting her eyes in silent shame."
        });
      }

      if (st.affection.sofiya >= 45) {
        steps.push({
          bg: "lab",
          stage: { center: { char: "sofiya", mood: "Спокійний контрхід", emote: "🌸" } },
          speaker: "sofiya",
          effects: { bimba: 6 },
          text: uk
            ? "Коли хімік Крутова наказує **вірній Софії** влити у «Бімбу-1» «московський стабілізатор» (насправді їдку азотну кислоту!), Софія незворушно підмінює бутель талою водою і ховає пробу кислоти як доказ: «Справді, Петрику, дурити харківську хімікиню азотною кислотою — це навіть неввічливо~»."
            : "When Krutov's chemist orders **Loyal Sofiya** to pour 'Moscow stabilizer' (secretly corrosive nitric acid!) into Bimba-1's glass cylinder, Sofiya calmly swaps the carboy for distilled snow-water and saves the acid vial as evidence: \"Really, Petro, trying to trick a Kharkiv chemist with nitric acid is almost insulting~.\""
        });
      } else {
        steps.push({
          bg: "lab",
          stage: { center: { char: "sofiya", mood: "Ошукана фальшивкою", emote: "💧" } },
          effects: { bimba: -10 },
          text: uk
            ? "Введена в оману підробним наказом Крутова про лікування її тітки (`Софія < 45💗`), Софія допускає московських лаборантів до Бака №2 — і ті роз'їдають кислотою ущільнювач «Бімби-1»!"
            : "Deceived by Krutov's forged hospital-transfer promise for her aunt (`Sofiya < 45💗`), Sofiya lets Krutov's Moscow assistants access Mixing Tank Two—etching acid micro-cracks onto Bimba-1's outer gasket!"
        });
      }

      if (st.affection.darya >= 45) {
        steps.push({
          bg: "lab",
          shake: true,
          stage: { center: { char: "darya", mood: "Розплющений портфель!", emote: "💪" } },
          speaker: "darya",
          effects: { battalion: 10 },
          text: uk
            ? "У відповідь на обіцянку зняти сталінградську догану за зраду поста о 2-й ночі **вірна Дар'я** широко всміхається і «випадково» впускає 80-кілограмову свинцеву цеглину просто на шкіряний портфель Крутова: «Ой! Рукавиці слизькі, товаришу академіку! Схоже, ночуватиму біля реактора Професора Вусаня!»"
            : "Offered a clean Stalingrad record to abandon my post at 2 AM, **Loyal Darya** grins and 'accidentally' drops an 80-kilo lead brick straight onto Krutov's leather Moscow briefcase: \"Oops! Slippery mittens, Comrade Academician! Guess I'm sleeping beside Professor Mustache's reactor all night!\""
        });
      } else {
        steps.push({
          bg: "courtyard",
          stage: { center: { char: "darya", mood: "Відіслана на вежу", emote: "❗" } },
          effects: { bimba: -10 },
          text: uk
            ? "Відряджена ад'ютантом Крутова на дальній пост (`Дар'я < 45💗`), Дар'я підкоряється наказу — а тим часом посіпаки Крутова наполовину перепилюють головну мідну шину «Бімби-1»!"
            : "Ordered out to snow-fence sentry duty (`Darya < 45💗`), Darya marches out without mutinying—leaving the nave unguarded while Krutov's lackeys saw halfway through Bimba-1's copper busbar!"
        });
      }

      if (st.affection.marta >= 45) {
        steps.push({
          bg: "lab",
          stage: { center: { char: "marta", mood: "Вирок біля дошки!", emote: "⚡" } },
          speaker: "marta",
          effects: { suspicion: -8 },
          text: uk
            ? "Коли Крутов обіцяє надрукувати праці Марти в Москві в обмін на критику моїх формул, **вірна Марта** вилітає до дошки і в сім рядків крейдою доводить усій комісії, що Крутов загубив знак «мінус» і порушив закон збереження енергії: «РИДАЙТЕ, ГЕРР ПЛАГІАТОР! Моя кавоварка інтегрує краще за вас!»"
            : "Promised Moscow publication to denounce my math, **Loyal Marta** leaps onto the lectern and proves in seven chalk lines before the entire Commission that Krutov dropped a minus sign and violated conservation of energy: \"WEEP, HERR PLAGIARIST! Even my espresso machine integrates better than you!\""
        });
      } else {
        steps.push({
          bg: "lab",
          stage: { center: { char: "marta", mood: "Впіймана на лестощі!", emote: "💢" } },
          effects: { suspicion: 14 },
          text: uk
            ? "Підкуплена обіцянкою власного циклотрона у Москві (`Марта < 45💗`), ображена на неувагу Марта публічно розносить мої рівняння перед стенографістами — надто пізно з жахом усвідомлюючи, що Крутов шиє мені статтю за «шкідництво»!"
            : "Flattered by Krutov's promise of her own Moscow cyclotron (`Marta < 45💗`), Marta vents her neglected frustration at my moderator equations in front of the stenographers—realizing too late in horror that Krutov is twisting her words into a treason charge!"
        });
      }

      if (st.affection.klava >= 45) {
        steps.push({
          bg: "boiler",
          stage: { center: { char: "klava", mood: "Одеський гамбіт!", emote: "😉" } },
          speaker: "klava",
          effects: { suspicion: -12, rubles: 25 },
          text: uk
            ? "Отримавши від Крутова 10 000 рублів, щоб підкинути американські радіолампи під мій матрац, **вірна Клава** ховає гроші в кишеню, зашиває шпигунські лампи **у шовкову підкладку власного каракулевого пальта Крутова** і шепоче пароль патрулю старшини Чумака!"
            : "Handed 10,000 rubles by Krutov to plant American RCA radio tubes in my bunk, **Loyal Klava** pockets his bribe, sews the American spy tubes **inside the silk lining of Krutov's own astrakhan fur coat**, and tips off Starshina Chumak's gate guards!"
        });
      } else {
        steps.push({
          bg: "boiler",
          stage: { center: { char: "klava", mood: "Холодний розрахунок", emote: "🔧" } },
          effects: { suspicion: 12 },
          text: uk
            ? "Дбаючи про власну шкуру через брак довіри між нами (`Клава < 45💗`), Клава продає писарю Крутова дублікат ключа від підвалу — пускаючи диверсантів до парового клапана!"
            : "Looking out for her own neck since we barely bonded (`Klava < 45💗`), Klava trades Krutov's clerk a duplicate cellar key—letting his saboteurs tamper with our steam relief valve!"
        });
      }

      if ((st.affection.nino || 0) >= 45) {
        steps.push({
          bg: "kitchen",
          stage: { center: { char: "nino", mood: uk ? "Нестримний тост тамади!" : "Unstoppable Tamada Toast!", emote: "🍷" } },
          speaker: "nino",
          effects: { suspicion: -10, rubles: 15 },
          text: uk
            ? "Коли ревізор Крутова заходить у сушильну кімнату шукати компромат, **вірна Ніно** вистрибує з гарячим хачапурі й пекучою аджикою та затягує сорокахвилинний кахетинський тост — поки його помічники червоніють, витирають сльози й начисто забувають опечатати наші журнали!"
            : "When Krutov's inspector storms into the drying room looking for violations, **Loyal Nino** traps his entire delegation with molten khachapuri, fiery Georgian adjika, and an unstoppable forty-minute tamada toast—leaving them sweating, smiling, and completely forgetting to seal our logs!"
        });
      } else {
        steps.push({
          bg: "kitchen",
          stage: { center: { char: "nino", mood: uk ? "Замкнена піч" : "Oven Locked", emote: "💧" } },
          effects: { suspicion: 8 },
          text: uk
            ? "Поки ми з Ніно майже не зблизилися (`Ніно < 45💗`), писар Крутова встигає опломбувати її сушильну шафу з сиром і винести попередження всьому цеху."
            : "With Nino and me still distant (`Nino < 45💗`), Krutov's clerk padlocks her warm cheese-drying oven and files a formal kitchen infraction against our wing."
        });
      }

      if ((st.affection.gena || 0) >= 45) {
        steps.push({
          bg: "lab",
          stage: { center: { char: "gena", mood: uk ? "Непідкупна вірність!" : "Fierce Loyalty!", emote: "🔥" } },
          speaker: "gena",
          effects: { bimba: 5, suspicion: -6 },
          text: uk
            ? "Коли Крутов обіцяє **вірному аспіранту Гені** персональну кафедру в МДУ за підпис під сфабрикованим актом про «теплову помилку Болбочана», Гена на очах у ревізора рве папір і крейдою доводить на дошці, що підроблені цифри самого Крутова порушують закон збереження енергії!"
            : "Offered a fast-track Moscow doctoral chair to co-sign a fabricated 'Bolbochan thermal-error report,' **Loyal Gena** tears Krutov's draft in half and proves on the blackboard in three lines that Krutov's own falsified table violates conservation of energy!"
        });
      } else {
        steps.push({
          bg: "lab",
          stage: { center: { char: "gena", mood: uk ? "Заляканий ревізором" : "Pressured Student", emote: "💧" } },
          effects: { suspicion: 6 },
          text: uk
            ? "Заляканий погрозою відрахування назад у ливарний цех (`Гена < 45💗`), розгублений Гена віддає помічникам Крутова чернетки наших нічних розрахунків."
            : "Intimidated by threats of expulsion (`Gena < 45💗`), rattled Gena surrenders our rough midnight blackboard notebooks to Krutov's aides."
        });
      }

      if ((st.affection.rajesh || 0) >= 45) {
        steps.push({
          bg: "lab",
          stage: { center: { char: "rajesh", mood: uk ? "Сонячна гідність Калькутти" : "Luminous Calcutta Dignity", emote: "☀️" } },
          speaker: "rajesh",
          effects: { suspicion: -8, dignity: 8 },
          text: uk
            ? "Погрозам анулювати його індійську візу **вірний д-р Раджеш** відповідає осяйною посмішкою — і кладе перед секретарем комісії англійський відбиток журналу *Nature* 1938 року, з якого Крутов безсоромно переписав розділ про космічні промені!"
            : "Threatened with revocation of his Indian exit visa, **Loyal Dr. Rajesh** replies with a luminous smile—laying a 1938 *Nature* offprint from Calcutta straight before the Commission secretary, exposing where Krutov plagiarized his cosmic-ray chapter!"
        });
      } else {
        steps.push({
          bg: "lab",
          stage: { center: { char: "rajesh", mood: uk ? "Відсторонений наказом" : "Sidelined by Visa Hold", emote: "💧" } },
          effects: { bimba: -5 },
          text: uk
            ? "Через відсутність нашої спільної координації (`Раджеш < 45💗`) Крутов тимчасово відсторонює д-ра Раджеша від калібрування камери Вільсона під приводом «іноземного допуску»."
            : "Without close coordination between us (`Rajesh < 45💗`), Krutov sidelines Dr. Rajesh from the cloud-chamber calibration on 'foreign-clearance review.'"
        });
      }

      steps.push({
        bg: "lab",
        cg: "cg_krutov_showdown",
        clearStage: true,
        protagMood: uk ? "Година розплати" : "Showdown Hour",
        text: uk
          ? `П'ятничне засідання комісії у залі «Бімба-1»: **${st.loyalCount} із 8 близьких соратників** стали за мене горою проти інтриг Крутова!`
          : `Friday's Commission Hearing begins inside Monastery Hall 'Bimba-1': **${st.loyalCount} of 8 companions** stood shoulder-to-shoulder with me against Krutov's plot!`
      });

      return steps;
    },
    choicePrompt: () =>
      window.LANG === "uk"
        ? "ЗАВДАЙТЕ УДАРУ У ВІДПОВІДЬ АКАДЕМІКУ КРУТОВУ!"
        : "COUNTER-STRIKE ACADEMICIAN KRUTOV AT THE REACTOR HEARING!",
    choices: (st) => {
      const uk = window.LANG === "uk";
      const c = [];
      if (st.loyalCount >= 4) {
        c.push({
          label: uk
            ? `🔥 ЗАХЛОПНУТИ ПАСТКУ (${st.loyalCount}/8 вірних!) — Пред'явити підмінену кислоту, плагіат і обшукати каракулеве пальто Крутова!`
            : `🔥 SPRING THE TRAP (${st.loyalCount}/8 Loyal!) — Present the swapped nitric acid, plagiarism proof & search Krutov's fur coat!`,
          tag: uk ? "Розгром Крутова! (-25% Підозра, +15% Бімба)" : "Total Victory! (-25 NKVD, +15% Bimba)",
          effects: { suspicion: -25, bimba: 15, battalion: 12 },
          next: "milestone_jan_triumph"
        });
      }
      c.push({
        label: uk
          ? "⚡ Київський високовольтний трюк — Замкнути підпиляну шину ізольованими кліщами наживо й вивести «Бімбу-1» на ідеальний резонанс!"
          : "⚡ High-Voltage Kyiv Genius Stunt — Shunt the sabotaged busbar live with insulated tongs and bring Bimba-1 to dazzling cyan resonance!",
        tag: uk ? "Сольний тріумф (+12% Бімба, +6% Підозра)" : "Solo Masterstroke (+12% Bimba, +6 NKVD)",
        effects: { bimba: 12, suspicion: 6 },
        next: "milestone_jan_solo"
      });
      return c;
    }
  },

  milestone_jan_triumph: {
    music: "comedy",
    lines: [
      {
        cg: "cg_krutov_showdown",
        shake: true,
        sfx: "stamp",
        speaker: "taras",
        text: "\"Comrade Commission Stenographer—write this down! Three American RCA radio tubes just fell out of Academician Krutov's astrakhan coat lining, matching the nitric-acid burn on his cuff!\""
      },
      {
        speaker: "krutov",
        text: "\"IMPOSSIBLE! FRAMED BY A MUSTACHIOED KYIV SORCERER! Beria will hear of this in March, Bolbochan—mark my words!\""
      },
      {
        text: "Disgraced before his own committee while Bimba-1 hums in serene cyan perfection, Krutov storms back to his railway car—leaving us triumphant as February begins!"
      }
    ],
    next: () => "noir_krutov_crypt_dilemma"
  },

  milestone_jan_solo: {
    lines: [
      {
        flash: "rgba(56, 217, 245, 0.85)",
        shake: true,
        sfx: "geiger",
        stage: { center: { char: "krutov", mood: "Foiled & Seething", emote: "💢" } },
        text: "Sparks arc across my brass tongs as I manually bridge the sabotaged busbar! Against every trap Krutov laid, Bimba-1 blazes into flawless cyan Cherenkov equilibrium—forcing Moscow's stenographers to applaud... yet Krutov whispers darkly as he exits: *'Meet me in the 1775 crypt at midnight, Bolbochan—I already photographed your Kyiv vernier pins.'*"
      }
    ],
    next: () => "noir_krutov_crypt_dilemma"
  },

  // =========================================================================
  // 6. MIDSUMMER IVANA KUPALA ROUTE CONFESSION ("THE FERN FLOWER")
  // =========================================================================
  kupala_route_choice: {
    chapter: () => (window.LANG === "uk" ? "ЛИПЕНЬ 1944 • ЗІЗНАННЯ НА ІВАНА КУПАЛА" : "JULY 1944 • IVANA KUPALA CONFESSION"),
    bg: "kupala_bg",
    music: "tender",
    clearStage: true,
    note: "kupala_maslianytsia",
    onEnter: () => {
      if (window.saveSeasonCheckpoint) window.saveSeasonCheckpoint("cp_kupala", "🔥 Ivana Kupala Finale Choice");
    },
    lines: (st) => {
      const uk = window.LANG === "uk";
      const arr = [
        {
          cg: "cg_kupala",
          protagMood: uk ? "Купальські чари" : "Midsummer Wonder",
          text: uk
            ? "Вінки з польових квітів із запаленими свічками пливуть, мов упалі сузір'я, темною теплою течією річки Чусової, а іскри високої купальської ватри злітають просто у Чумацький Шлях."
            : "Candlelit wildflower *vinky* crowns drift like fallen constellations across the dark, warm current of the Chusovaya River, while sparks from the towering Kupala bonfire spiral toward the Milky Way."
        },
        {
          cg: null,
          stage: {
            left: { char: "ostap", mood: uk ? "Мікрофільм надійно сховано" : "Microfilm Secured", emote: "📕" },
            right: { char: "taras", mood: uk ? "Попередження пошепки" : "Whispered Warning", emote: "🎖️" }
          },
          speaker: "taras",
          text: uk
            ? "«Слухай уважно біля багаття, Петре. Наступного тижня з Москви прибуває бронепоїзд спецконвою — вивезти \"Бімбу-1\" і назавжди замурувати її Головного конструктора у підземному бункері Берії. Сьогодні вночі — доки гарнізон святкує Купала — обирай, із ким підеш у папороть вирішувати свою долю»."
            : "\"Listen close by the bonfire, Petro. Next week Moscow's special armored echelon arrives to extract Bimba-1 AND lock its Chief Designer inside Beria's permanent underground bunker beneath Moscow. Tonight—while the garrison celebrates Kupala—choose who walks into the fern woods with you to seal your fate.\""
        }
      ];
      if (st.saboteursList && st.saboteursList.length > 0) {
        const names = st.saboteursList
          .map((id) => (uk ? window.CHARACTERS_UK[id].shortName : window.CHARACTERS[id].shortName))
          .join(", ");
        arr.push({
          text: uk
            ? `Біля самої води ${names} тихо вкладають мені в долоню викрадений розклад московського ешелону, щиро просячи пробачення за січневу слабкість.`
            : `By the river's edge, ${names} press stolen copies of Moscow's extraction schedule into my palm, their eyes shining with heartfelt remorse for January's pressure.`
        });
      }
      arr.push({
        protagMood: uk ? "Вибір серця" : "Heart on the Line",
        text: uk
          ? "Чотири повні пори року — осіння бруква, містичні катакомби, різдвяна кутя, парова баня, масничні вареники та сонячні літні купання — привели нас до цього опівнічного вогнища. Чий вінок пристане до моїх рук, і чию долоню я стисну у стрибку через купальське полум'я?"
          : "Four full seasons—autumn turnips, haunted church catacombs, Christmas *kutia*, banya steam, *Maslianytsia* pancakes, and sunlit summer river swims—have led to this midnight bonfire. Whose candlelit wreath reaches my hands, and whose hand do I hold as we leap over the Kupala flame?"
      });
      return arr;
    },
    choicePrompt: () =>
      window.LANG === "uk"
        ? "ОПІВНОЧІ НА ІВАНА КУПАЛА — Чию руку ви триматимете у стрибку через ватру?"
        : "IVANA KUPALA MIDNIGHT — Whose Hand Do You Hold Over the Bonfire Into Your Grand Finale?",
    choices: (st) => {
      const uk = window.LANG === "uk";
      const opts = [
        {
          cardImg: "assets/chars/valeria.jpg",
          cardPortrait: true,
          cardSub: uk ? "Біля старої вежі" : "On the Old Parapet",
          label: uk ? "Майор Валерія Воронова" : "Major Valeria Voronova",
          tag: uk ? "Фінал Валерії" : "Valeria Finale",
          next: "finale_valeria_1"
        },
        {
          cardImg: "assets/chars/sofiya.jpg",
          cardPortrait: true,
          cardSub: uk ? "Під сяйвом «Бімби-1»" : "Beside Bimba-1",
          label: uk ? "Д-р Софія Вишневська" : "Dr. Sofiya Vyshnevska",
          tag: uk ? "Фінал Софії" : "Sofiya Finale",
          next: "finale_sofiya_1"
        },
        {
          cardImg: "assets/chars/darya.jpg",
          cardPortrait: true,
          cardSub: uk ? "Стрибок через ватру на волю" : "Break Out Together",
          label: uk ? "Сержант Дар'я Громова" : "Sgt. Darya Gromova",
          tag: uk ? "Фінал Дар'ї" : "Darya Finale",
          next: "finale_darya_1"
        },
        {
          cardImg: "assets/chars/marta.jpg",
          cardPortrait: true,
          cardSub: uk ? "На дзвіниці під зорями" : "Atop the Belltower",
          label: uk ? "Марта «Фрау Бліц»" : "Marta Lindemann",
          tag: uk ? "Фінал Марти" : "Marta Finale",
          next: "finale_marta_1"
        },
        {
          cardImg: "assets/chars/klava.jpg",
          cardPortrait: true,
          cardSub: uk ? "Поїзд №19 і море Одеси" : "Junction 19 & Odessa",
          label: uk ? "Клавдія «Клава» Зайцева" : "Klava Zaitseva",
          tag: uk ? "Фінал Клави" : "Klava Finale",
          next: "finale_klava_1"
        },
        {
          cardImg: "assets/chars/nino.jpg",
          cardPortrait: true,
          cardSub: uk ? "Винні діжки до Кахетії" : "South to Free Kakheti",
          label: uk ? "Ніно Кіпіані" : "Nino Kipiani",
          tag: uk ? "Фінал Ніно 🍷" : "Nino Finale 🍷",
          next: "finale_nino_1"
        },
        {
          cardImg: "assets/chars/gena.jpg",
          cardPortrait: true,
          cardSub: uk ? "Компас і вільна фізика" : "Brass Compass & Science",
          label: uk ? "Аспірант Гена П'ятаков" : "Aspirant Gena Pyatakov",
          tag: uk ? "Фінал Гени ✨" : "Gena Finale ✨",
          next: "finale_gena_1"
        },
        {
          cardImg: "assets/chars/rajesh.jpg",
          cardPortrait: true,
          cardSub: uk ? "Масала-чай і сонячна Калькутта" : "Cardamom Dawn & Calcutta",
          label: uk ? "Д-р Раджеш «Радж» Чаттерджі" : "Dr. Rajesh 'Raj' Chatterjee",
          tag: uk ? "Фінал Раджеша ☀️" : "Rajesh Finale ☀️",
          next: "finale_rajesh_1"
        }
      ];

      if ((st.moral || 0) <= -25) {
        opts.push({
          cardImg: "assets/bg/monastery_summer.jpg",
          cardSub: uk ? "Мирний інститут і захист людей" : "Civilian Sanctuary",
          label: uk ? "🏛️ Охоронець Зимового Ковчега" : "🏛️ Warden of the Winter Sanctuary",
          tag: uk ? "Фінал Порядку 🏛️" : "Order Finale 🏛️",
          next: "finale_collaborator_1"
        });
      }

      if (st.flags && st.flags.krutovKilled && !st.flags.moleUnmasked) {
        opts.unshift({
          cardImg: "assets/cg/cg_catacombs_ghost.jpg",
          cardSub: uk ? "Спільний вихід усієї родини" : "Evacuate Everyone Together",
          label: uk ? "🕯️ Ліхтарі крізь хуртовину" : "🕯️ Lanterns Through the Blizzard",
          tag: uk ? "Спільний вихід 🕯️" : "Solidarity Exodus 🕯️",
          next: "finale_blood_crypt_1"
        });
      }

      const heroIds = ["valeria", "sofiya", "darya", "marta", "klava", "nino"];
      const anyEstranged = heroIds.some((id) => ((st.resentment && st.resentment[id]) || 0) >= 3 || (st.affection[id] || 0) <= 10);
      const highCount = heroIds.filter((id) => (st.affection[id] || 0) >= 52).length;

      if (!anyEstranged && st.bimba >= 65 && highCount >= 5) {
        opts.unshift({
          label: uk
            ? "☢️🌟 ТАЄМНИЙ ФІНАЛ ЄДНОСТІ — Об'єднати всіх шістьох героїнь, наукову раду та 312-й батальйон у «Великий Синдикат Вічної Бімби»!"
            : "☢️🌟 SECRET TRUE HAREM ROUTE — Unite All Six Heroines, Your Winter Circle & The 312th Battalion into 'The Grand Syndicate of the Eternal Bimba'!",
          tag: uk ? "Синдикат Вічної Бімби 🌟" : "Grand Syndicate Finale 🌟",
          next: "finale_syndicate_1"
        });
      }
      return opts;
    }
  },

  // =========================================================================
  // 7. MARCH 1944 MULTI-SCENE ROMANCE FINALES (ALL 7 ENDINGS!)
  // =========================================================================

  // --- ROUTE 1: MAJOR VALERIA VORONOVA ---
  finale_valeria_1: {
    chapter: "JULY 1944 • VALERIA FINALE",
    bg: "office",
    music: "tango",
    clearStage: true,
    lines: [
      {
        stage: { center: { char: "valeria", mood: "Open Safe & Trembling Telegram", emote: "❗" } },
        text: "July 7th, 1944 — dawn after Ivana Kupala. Warm summer rain taps the Gothic panes of Major Voronova's office. Her iron safe stands wide open, two leather valises sit packed behind the samovar, and a crimson cipher from Moscow trembles in her gloved hand."
      },
      {
        speaker: "valeria",
        text: "\"Krutov convinced Beria's secretariat to audit our October furnace ash, Petro. They matched my initials to the burned denunciations—and ordered a tribunal car at dawn to arrest *both* of us while shipping Bimba-1 to Moscow.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Colonel's Calm",
        text: "\"Bimba-1 is locked permanently behind Academician Kravchuk's Kyiv matrix—Moscow could hit it with sledgehammers and get only warm bathwater. Now show me what you hid at the bottom of your safe in January, Valeria.\""
      },
      {
        speaker: "valeria",
        stage: { center: { char: "valeria", mood: "Explosive Scarlet Tsundere", emote: "😳" } },
        text: "\"...Two diplomatic courier passes stamped with General Zubov's own seal—routing 'Technical Attaché P. Bolbochan and Spouse' via Sverdlovsk to Baku and the Allied rail corridor in Tehran! AND DON'T SMIRK BEHIND THAT MUSTACHE, IDIOT! 'Spouse' simply requires fewer border signatures than 'Prisoner Escort'! Pure bureaucratic optimization!\""
      }
    ],
    choicePrompt: "Seal the Protocol of Mutual Defection!",
    choices: [
      {
        label: "Pull the terrifying NKVD Major into your arms, kiss her squarely, and praise her flawless bureaucratic optimization.",
        tag: "True Tsundere Meltdown 💗💗",
        effects: { affection: { valeria: 20 } },
        next: "finale_valeria_2"
      },
      {
        label: "Drop to one knee with your brass slide rule and propose making the forged marriage passport mathematically eternal.",
        tag: "Aristocratic Kyiv Proposal 💗💗",
        effects: { affection: { valeria: 20 }, dignity: 20 },
        next: "finale_valeria_2"
      }
    ]
  },

  finale_valeria_2: {
    bg: "cafe",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "valeria", mood: "Peaked Cap Knocked Off, Teary", emote: "💗" } },
        text: "Her crimson folder slides softly onto the carpet as Valeria clutches my lapels—kissing me back hard enough to knock her peaked cap clean off."
      },
      {
        speaker: "valeria",
        text: "\"You insufferable, noble, impossible Kyiv stubbornness... Before we board: I already signed civilian meteorological transfers sending Sofiya, Marta, Darya, Klava, and Prof. Ostap's poetry trunks to a sunny Georgian valley where Krutov's tribunal will never find them—and slipped your father Mykola's Irkutsk file into an amnesty medical train.\""
      },
      {
        cg: "cg_valeria_romance",
        clearStage: true,
        sfx: "heart",
        text: "Before dawn breaks, Valeria tosses her NKVD shoulder boards into the snow outside Zarechny-404. As the Tehran-bound diplomatic express thunders south past the Caspian Sea, my 'strictly operational wife' clinks steaming tea glasses with me across our sunlit table, sharing custard éclairs and reading Chapter Twelve of *Le Sabre et la Rose* aloud—still threatening me with Arctic exile every time I kiss her forehead."
      }
    ],
    ending: "valeria_end"
  },

  // --- ROUTE 2: DR. SOFIYA VYSHNEVSKA ---
  finale_sofiya_1: {
    chapter: "JULY 1944 • SOFIYA FINALE",
    bg: "lab",
    music: "tender",
    clearStage: true,
    lines: [
      {
        stage: { center: { char: "sofiya", mood: "Serene Iron Courage", emote: "🌸" } },
        text: "July 8th, 1944. Beneath the cyan shimmer of Bimba-1 in the quiet monastery nave, Sofiya lays out three flasks of harmless magnesium flash-powder, luminescent zinc sulfide, and rotten Northern Fleet pickled-herring phosphines."
      },
      {
        speaker: "sofiya",
        text: "\"Everything is ready for tomorrow's Moscow extraction crew, Petro dear. When we trigger our Kravchuk phase-inversion together, Bimba-1's inner moderator vitrifies into inert glass—while venting a dazzling emerald cloud that makes Geiger counters click wildly from harmless potassium salts.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Awestruck Love",
        text: "\"Prisoners 0404 and 0412 will tragically 'evaporate into pure quantum energy' while slipping out through Klava's drainage conduit to Starshina Chumak's waiting ambulance sleigh. Dr. Vyshnevska, you are the gentlest mastermind in history.\""
      }
    ],
    choicePrompt: "Before lighting the Great Pickled-Herring Meltdown...",
    choices: [
      {
        label: "Slip a silver ring lathe-turned from a harmless cyclotron fitting onto Sofiya's finger: 'Atomic number: Forever.'",
        tag: "Physicist's Vow 💗💗",
        effects: { affection: { sofiya: 20 } },
        next: "finale_sofiya_2"
      }
    ]
  },

  finale_sofiya_2: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        flash: "rgba(56, 217, 245, 0.92)",
        shake: true,
        sfx: "geiger",
        text: "At noon on March 19th, the most spectacular—and completely harmless—emerald Cherenkov plume in Ural history billows from St. Nicholas Monastery. Watching through binoculars two miles back, Moscow's commissioners cross themselves in superstitious terror and quarantine Object-404 for fifty years."
      },
      {
        cg: "cg_sofiya_romance",
        clearStage: true,
        sfx: "heart",
        text: "Months later, carrying rural schoolteacher papers far beyond reach in a sunlit Carpathian orchard—with Prof. Ostap's *Executed Renaissance* samizdat safely hidden in our beehive—Sofiya weaves a wildflower crown beside me beneath blooming sour-cherry and chestnut trees."
      },
      {
        speaker: "sofiya",
        text: "\"Look, Petro—the first white blossom already. Come inside before your mustache catches the evening dew; the cherry tea is steeping, and we have a lifetime of peaceful mornings ahead.\""
      }
    ],
    ending: "sofiya_end"
  },

  // --- ROUTE 3: SGT. DARYA GROMOVA ---
  finale_darya_1: {
    chapter: "JULY 1944 • DARYA FINALE",
    bg: "lab",
    music: "crisis",
    clearStage: true,
    lines: [
      {
        shake: true,
        sfx: "stamp",
        stage: { center: { char: "darya", mood: "Ripping Iron Cell Bars!", emote: "💪" } },
        text: "July 7th, 1944. When I permanently fuse Bimba-1's core rather than sign weaponization blueprints for Moscow's advance escort squad, they lock me inside the monastery's eighteenth-century iron solitary cell. At two AM, I hear two dull thuds in the hall—followed by wrought iron groaning under Siberian fury!"
      },
      {
        speaker: "darya",
        text: "\"HRRAAAGH—*CLANG!* Nobody! Claps! My! Professor! In! Irons! Starshina Chumak's 312th boys tied up the Moscow escorts in the potato cellar, Klava fired up the rotary snowplow locomotive, and Major Voronova 'accidentally' dropped the garrison keys in the samovar! Now—legs or bridal carry, Petro?!\""
      }
    ],
    choicePrompt: "Break out of Object-404 with Sergeant Gromova!",
    choices: [
      {
        label: "\"Bridal carry, naturally—provided I get to kiss the bride before we smash the perimeter gate!\"",
        tag: "Peak Romantic Action 💗💗",
        effects: { affection: { darya: 20 } },
        next: "finale_darya_2"
      }
    ]
  },

  finale_darya_2: {
    bg: "town",
    music: "comedy",
    lines: [
      {
        cg: "cg_darya_romance",
        clearStage: true,
        sfx: "heart",
        text: "Plumes of silver snow roar past the locomotive cab as we burst past Zarechny-404's timber barrier into moonlit pine forest—Dasha grinning ear-to-ear while effortlessly bridal-carrying me (slide rule and steaming teacup still perfectly level!) onto the footplate."
      },
      {
        speaker: "darya",
        text: "\"Listen to the plan, Pani-Professor Gromova-Bolbochan! Once we cross south through Samarkand with Klava's papers, you teach village kids geometry upstairs, and downstairs I'm kneading fifty kilos of cinnamon *bulochki* dough barehanded! Kiss me again—we need more steam pressure!\""
      }
    ],
    ending: "darya_end"
  },

  // --- ROUTE 4: MARTA 'FRAU BLITZ' LINDEMANN ---
  finale_marta_1: {
    chapter: "JULY 1944 • MARTA FINALE",
    bg: "lab",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        stage: { center: { char: "marta", mood: "Brass Goggles Gleaming", emote: "⚡" } },
        text: "July 8th, 1944. Up in the monastery belltower wired directly to Bimba-1's auxiliary cyclotron, Marta unveils the grandest electromagnetic illusion since Nikola Tesla."
      },
      {
        speaker: "marta",
        text: "\"HEAR ME, SILVER-MUSTACHIOED ARCHDUKE OF KYIV! By firing Bimba-1's entire capacitor bank straight into the upper ionosphere during tonight's solar storm, we paint a fifty-mile violet-and-crimson aurora directly over the Moscow Commission's train—convincing them we tore open the Fourth Dimension and must evacuate immediately to neutral Zurich via Sweden as 'dimensional containment specialists'!\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Shy Beneath Goggles", emote: "💗" } },
        text: "\"...Also, Petro? Hold my hand when we throw the knife-switch. Even Dark Empresses of Eigenvalues get butterflies around the man they love.\""
      }
    ],
    choicePrompt: "Ignite the Caffeinated Singularity with Marta!",
    choices: [
      {
        label: "Lace your fingers with hers, don spare brass goggles, and declaim a glorious Ukrainian-Wagnerian countdown!",
        tag: "Mad-Science Soulmates 💗💗",
        effects: { affection: { marta: 20 } },
        next: "finale_marta_2"
      }
    ]
  },

  finale_marta_2: {
    bg: "parade",
    music: "jazz",
    lines: [
      {
        cg: "cg_marta_romance",
        clearStage: true,
        flash: "rgba(162, 155, 254, 0.92)",
        sfx: "geiger",
        text: "For thirty breathtaking minutes, the Ural night sky ripples with emerald and violet curtains of harmless ionized light above Bimba-1's glowing glass tower while Marta clings joyously to my sleeve—and her espresso percolator whistles triumphant A-flat steam chords!"
      },
      {
        text: "Terrified of 'antimatter trousers,' the Moscow commissioners rubber-stamp every neutral-corridor evacuation pass on the spot. Two weeks later aboard a Swedish steamer, Marta sleeps fourteen peaceful hours on my shoulder—waking only to kiss my mustache, order real Vienna coffee, and dedicate our first free physics paper to Kyiv and Prague."
      }
    ],
    ending: "marta_end"
  },

  // --- ROUTE 5: KLAVDIYA 'KLAVA' ZAITSEVA ---
  finale_klava_1: {
    chapter: "JULY 1944 • KLAVA FINALE",
    bg: "boiler",
    music: "jazz",
    clearStage: true,
    lines: [
      {
        stage: { center: { char: "klava", mood: "Master Heist Blueprint", emote: "📻" } },
        text: "July 7th, 1944. Behind Furnace Two, Klava spreads a stolen railway map of Trans-Siberian Junction 19 across two crates while our blue skull-X-ray record spins Duke Ellington softly."
      },
      {
        speaker: "klava",
        text: "\"Tomorrow at midnight, handsome, the Dalstroy locomotive-repair echelon carrying **Prisoner #8814 Mykola Bolbochan** halts forty kilometers east for water. I've got Major Voronova's 'misplaced' State Security seal, Starshina Chumak's spare uniform coats, and my uncle's Turkish sponge-trawler waiting past Odessa. Let an Odessa girl steal back a good man's father—and steal the physicist for herself.\""
      }
    ],
    choicePrompt: "Lock Bimba-1 forever and ride out to Junction 19 with Klava!",
    choices: [
      {
        label: "Kiss her fingertips like a Black Sea prince, set Bimba-1's 99-year Kyiv lock, and hijack your father's train car!",
        tag: "The Great Odessa Heist 💗💗",
        effects: { affection: { klava: 20 } },
        next: "finale_klava_2"
      }
    ]
  },

  finale_klava_2: {
    bg: "town",
    music: "jazz",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Misty Sea-Green Eyes", emote: "💗" } },
        text: "Armed with two crates of requisitioned cognac and Klava's unstoppable Odessa bluff, the freezing convoy sergeant at Junction 19 hands Prisoner-Mechanic #8814 straight into our 'Special Kremlin Repair Car.' When the boxcar slides open and a gaunt, silver-mustachioed railwayman blinks into my lantern light whispering *'Petryk...?'*, even Klava blames coal dust for her tears."
      },
      {
        cg: "cg_klava_romance",
        clearStage: true,
        sfx: "heart",
        speaker: "klava",
        text: "\"Two Bolbochan mustaches in one compartment—heaven help the Mediterranean! Pour the cherry cordial, boys: next stop warm Black Sea sunrise, six X-ray swing records spinning on deck, and zero barbed wire forever!\""
      }
    ],
    ending: "klava_end"
  },

  // --- SECRET ROUTE 6: GRAND SYNDICATE OF THE ETERNAL BIMBA ---
  finale_syndicate_1: {
    chapter: "SECRET FINALE • SYNDICATE OF THE BIMBA",
    bg: "lab",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        stage: {
          left: { char: "sofiya", mood: "Pouring Rosehip Champagne", emote: "🌸" },
          center: { char: "valeria", mood: "Stamping Quarantine Seal", emote: "📋" },
          right: { char: "klava", mood: "Spinning Bone-Jazz", emote: "🎶" }
        },
        text: "At midnight on July 8th, 1944, I convene an Extraordinary Plenary Session inside Monastery Hall 'Bimba-1'—attended by Valeria, Sofiya, Darya, Marta, Klava, Nino (carrying molten khachapuri!), Prof. Lev Berger, beaming Dr. Rajesh pouring steaming masala chai, humbled Aspirant Gena, grateful Bubnov, Prof. Ostap, and Starshina Chumak."
      },
      {
        speaker: "bolbochan",
        protagMood: "Hetman of Thermodynamics",
        text: "\"Comrades. With Krutov disgraced, the 312th Guard Battalion holding the single Ural pass, and Bimba-1 locked exclusively to my Kyiv mathematical key, we declare Object-404 and Zarechny-404 a **Fifty-Year Autonomous Cherenkov Quarantine Zone**: zero Moscow bureaucrats may step within ten miles lest their kidneys magnetize—while Moscow keeps sending us Category-One éclairs, cinema reels, French novels, samizdat paper, and specialist transfers... starting with Engineer Mykola Bolbochan!\""
      },
      {
        bg: "cafe",
        stage: {
          left: { char: "darya", mood: "Ordering 5 Sundaes!", emote: "💪" },
          center: { char: "valeria", mood: "Blushing Over Roster", emote: "😳" },
          right: { char: "marta", mood: "Caffeinated Joy", emote: "⚡" }
        },
        speaker: "valeria",
        text: "\"AND REGARDING YOUR WEEKLY DATE ROSTER IN ZARECHNY-404, BOLBOCHAN—I have drafted a strictly classified Five-Department Rotation! Why did I give myself Friday cinema AND Sunday éclairs?! RANK PRIVILEGE, SHUT UP!\""
      },
      {
        cg: "cover_art",
        clearStage: true,
        text: "Every six months thereafter, Moscow receives a dazzling cyan photograph of our aquarium-heated monastery cylinder with a solemn telegram: *'Bimba-1 at 99.6% readiness. Send more chocolate, saxophones, and sour cherries. Glory to Thermodynamics.'*"
      }
    ],
    ending: "harem_end"
  },

  // --- SERIOUS BAD ENDING: ARTICLE 58 GULAG ARREST & KOLYMA SPECIAL CAMP ---
  ending_bad_kolyma: {
    chapter: () => (window.LANG === "uk" ? "⛓️ СТАТТЯ 58 • ЕТАП У ГУЛАГ (КОЛИМА)" : "⛓️ ARTICLE 58 • GULAG TRANSPORT TO KOLYMA"),
    bg: "monastery_winter",
    music: "crisis",
    clearStage: true,
    note: "bandera_upa_history",
    lines: () => {
      const uk = window.LANG === "uk";
      return [
        {
          sfx: "stamp",
          shake: true,
          protagMood: uk ? "Наручники НКВС" : "In Irons",
          protagEmote: "⛓️",
          text: uk
            ? "О третій годині ночі під вікнами Свято-Миколаївського монастиря гуркоче чорний «воронок». **Підозра НКВС сягнула 100%!** Конвой заходить до барака з червоним ордером, на якому чорнилом виведено: **«СТАТТЯ 58-1а / 58-10 — УКРАЇНСЬКИЙ БУРЖУАЗНИЙ НАЦІОНАЛІЗМ, САБОТАЖ, СИМПАТІЇ ДО БАНДЕРІВСЬКОГО ПІДПІЛЛЯ. 25 РОКІВ КОЛИМИ»**."
            : "At 3:00 AM a black NKVD prison van rumbles through the snow outside St. Nicholas Monastery. **NKVD Suspicion has reached 100%!** Armed escorts burst in with a crimson warrant stamped: **'ARTICLE 58-1a / 58-10 — UKRAINIAN BOURGEOIS NATIONALISM, SABOTAGE, BANDERITE SYMPATHY. 25 YEARS KOLYMA SPECIAL CAMP.'**"
        },
        {
          stage: { center: { char: "valeria", mood: uk ? "Безсилий відчай" : "Helpless Despair", emote: "💧" } },
          speaker: "valeria",
          text: uk
            ? "У сніговому коридорі Валерія стоїть біла як полотно — її власний наказ анульовано телеграмою з Москви. «Я спалила все, що змогла, Петре... пробач мені...» — шепоче вона, поки конвоїри виводять мене на мороз, а за ґратами тихо плачуть Софія, Ніно й Гена."
            : "In the snowy corridor Valeria stands pale as frost—her authority overridden by Moscow's telegram. \"I burned every report I could, Petro... forgive me...\" she whispers as the guards push me into the freezing night while Sofiya, Nino, and Gena watch helplessly behind the lit windows."
        },
        {
          clearStage: true,
          text: uk
            ? "Залізні двері столыпінського вагона зачиняються з глухим гуркотом, і поїзд бере курс на схід — крізь нескінченну сибірську тайгу до колимських рудників. «Бімба-1» лишається за спиною незавершеною, а в кишені моєї ватянки ховається єдиний зім'ятий клаптик вірша. Свобода й гідність вимагали обережності..."
            : "The iron door of the Stolypin prison railcar slams shut and the locomotive pulls east across endless Siberian snow toward the gold mines of Kolyma. Bimba-1 stands silent behind you, and only one crumpled scrap of poetry survives sewn into your coat lining. Inside Stalin's empire, dignity required watching every shadow..."
        }
      ];
    },
    ending: "bad_kolyma"
  }
});
