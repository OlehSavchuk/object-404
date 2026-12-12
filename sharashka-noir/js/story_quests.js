// SATURDAY SIDE-QUESTS & COMBINE OPERATIONS FOR OBJECT-404
// 14 Full Multi-Choice Saturday Quests + QUEST_CATALOG for the Weekend Hub
// Earns Black-Market Rubles & Ration Coupons for Sunday Town Dates, plus Affection, Bimba Core, Samizdat & 312th Battalion Respect.

window.STORY_SCENES = window.STORY_SCENES || {};

window.QUEST_CATALOG = [
  {
    id: "q_carpathian_feast",
    scene: "quest_carpathian_feast",
    title: "🔥 Carpathian Hearth Feast: Hutsul Banosh, Kovbasa & Bograch!",
    tag: "+16 Rubles | 3 Dish Artworks | All Companions 💗",
    minWeek: 1
  },
  {
    id: "q_potatoes",
    scene: "quest_potatoes",
    title: "🥔 Kitchen Duty: The 400-Kilo Potato Mountain",
    tag: "+15 Rubles | Darya & Sofiya 💗",
    minWeek: 1
  },
  {
    id: "q_varenyky",
    scene: "quest_varenyky",
    title: "🍒 Operation Midnight Varenyky",
    tag: "+12 Rubles | Samizdat +1 | Sofiya & Valeria 💗",
    minWeek: 1
  },
  {
    id: "q_cutlery",
    scene: "quest_cutlery",
    title: "🥄 The Magnetized Stolovaya Cutlery Crisis",
    tag: "+14 Rubles | Bimba +5% | Marta & Valeria 💗",
    minWeek: 1
  },
  {
    id: "q_cat",
    scene: "quest_cat",
    title: "🐈 Comrade Schrödinger: The Radioactive Barn Cat",
    tag: "+12 Rubles | Suspicion -6% | Valeria & Marta 💗",
    minWeek: 1
  },
  {
    id: "q_ribs",
    scene: "quest_ribs",
    title: "🎶 Illegal Press: 'Music on Ribs' Bootleg Studio",
    tag: "+25 Rubles | Samizdat +2 | Klava 💗",
    minWeek: 2
  },
  {
    id: "q_samizdat",
    scene: "quest_samizdat",
    title: "📕 Seven Layers of Cigarette Paper",
    tag: "+10 Rubles | Samizdat +4 | Sofiya 💗",
    minWeek: 1
  },
  {
    id: "q_spirit",
    scene: "quest_spirit",
    title: "🥃 Distilling 'Dew of the Proletariat'",
    tag: "+20 Rubles | 312th Troops +18 | Darya 💗",
    minWeek: 3
  },
  {
    id: "q_pipes",
    scene: "quest_pipes",
    title: "🔧 The Great Officers' Bathhouse Freeze",
    tag: "+18 Rubles | Suspicion -8% | Klava & Darya 💗",
    minWeek: 2
  },
  {
    id: "q_play",
    scene: "quest_play",
    title: "🎭 Amateur Dramatics at the Dom Kultury",
    tag: "+16 Rubles | Cast Affection Boost 💗",
    minWeek: 4
  },
  {
    id: "q_coats",
    scene: "quest_coats",
    title: "🧥 Sheepskin Coats at the Midnight Siding",
    tag: "+8 Rubles | Samizdat +3 | Troops +15 | Darya 💗",
    minWeek: 4
  },
  {
    id: "q_bakery",
    scene: "quest_bakery",
    title: "🥖 The Zarechny-404 Bakery Yeast Emergency",
    tag: "+22 Rubles | Darya +7💗 & Sofiya +7💗",
    minWeek: 3
  },
  {
    id: "q_wiretap",
    scene: "quest_wiretap",
    title: "🎧 Splicing the Town Hotel Switchboard",
    tag: "+15 Rubles | Samizdat +3 | Suspicion -6% | Klava 💗",
    minWeek: 10
  },
  {
    id: "q_armwrestle",
    scene: "quest_armwrestle",
    title: "💪 The 312th Battalion Arm-Wrestling & Chess Triathlon",
    tag: "+20 Rubles | 312th Troops +16 | Darya 💗",
    minWeek: 2
  },
  {
    id: "q_tram",
    scene: "quest_tram",
    title: "🚋 Runaway Streetcar on Lenin Prospect",
    tag: "+18 Rubles | Bimba +6% | Marta & Klava 💗",
    minWeek: 4
  }
];

Object.assign(window.STORY_SCENES, {
  // =========================================================================
  // QUEST 1: KITCHEN DUTY — THE 400-KILO POTATO MOUNTAIN
  // =========================================================================
  quest_potatoes: {
    bg: "kitchen",
    music: "comedy",
    clearStage: true,
    note: "stolovaya_culture",
    lines: [
      {
        protagMood: "Apron of Dignity",
        protagEmote: "🥔",
        text: "Saturday morning, 07:00 hours. Because an unnamed junior physicist used Commissar Mikoyan's 1939 *Book of Tasty and Healthy Food* as a shim under Cyclotron Magnet Three, the Chief Prisoner-Designer has volunteered for punitive scullery duty."
      },
      {
        text: "Deep inside the vaulted monastery kitchen, steam billows around blackened cast-iron vats. Between me and freedom stands Mount Narodnaya's ugly twin: **four hundred kilograms of rock-solid, frost-bitten Ural potatoes**."
      },
      {
        speaker: "bolbochan",
        protagMood: "Thermodynamic Disdain",
        text: "\"Fascinating. These tubers have achieved the Mohs hardness of industrial corundum. If Moscow dropped crates of Sverdlovsk potatoes from Pe-8 bombers, the Wehrmacht would surrender by Tuesday.\""
      },
      {
        shake: true,
        stage: {
          left: { char: "darya", mood: "Bayonet Blur!", emote: "🔪" },
          right: { char: "sofiya", mood: "Testing Broth pH", emote: "🥣" }
        },
        text: "Beside a galvanized zinc tub sits Sergeant Darya Gromova, sleeves rolled over her sculpted forearms. She isn't using a paring knife—she is wielding a honed 1891/30 Mosin-Nagant cruciform bayonet, skinning tubers so fast that continuous ribbons of peel fly through the air like wood shavings off a lathe."
      },
      {
        speaker: "darya",
        text: "\"Ha! Pick up your cadence, Professor Mustache! You've peeled three potatoes in ten minutes, and all three look like Platonic dodecahedrons! At the Voronezh front I skinned a whole wagonload before the mortar barrels cooled!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Geometric Defense",
        text: "\"A twelve-sided polyhedron minimizes starch waste for a spherical tuber, Sergeant Gromova. Academician Kravchuk proved the surface-integral optimization on a café napkin in nineteen thirty-four.\""
      },
      {
        speaker: "darya",
        text: "\"Yeah? Well, until Kravchuk's napkin grows elbows, tuck your thumb in before you nick those million-ruble physicist fingers!\""
      },
      {
        speaker: "sofiya",
        stage: {
          right: { char: "sofiya", mood: "Alarmed Sniff!", emote: "❗" }
        },
        text: "\"Petro! Dasha! Never mind the potato geometry—we have a much bigger catastrophe on Vat Number Two!\""
      },
      {
        music: "crisis",
        shake: true,
        text: "Sofiya lifts the timber lid off the two-hundred-liter state cauldron. The head cook slipped away to trade lard with the motor pool, leaving the coal damper wide open. A crimson volcano of Combine borscht is bubbling violently, threatening to scorch its bottom layer and ruin lunch for four hundred hungry inmates and riflemen."
      },
      {
        speaker: "sofiya",
        text: "\"The Maillard charring hasn't diffused upward yet! If we transfer the upper hundred and eighty liters immediately—without agitating the boundary layer at the bottom—and rebalance the organic acid pH with pickled beet *kvas* and sautéed onion caramel, nobody will taste a single scorched molecule!\""
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "darya", mood: "Rolling Shoulders", emote: "💪" }
        },
        text: "\"Transfer it? Easy! Hand me two wet quilted mittens and stand back—I'll deadlift the spare copper kettle onto the cold grate while you two work your sour-cream alchemy!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Chief Borscht Engineer",
        protagEmote: "✨",
        text: "\"Wait. Real Ukrainian borscht is not an industrial cabbage puddle, ladies—it is a sacred symphony of Poltava garlic *pampushky*, ruby beet acid, and slow-simmered marrow. Today, Combine-404 dines like Hetmans!\""
      },
      {
        stage: {
          center: { char: "klava", mood: "Peeking Through Hatch", emote: "💰" }
        },
        speaker: "klava",
        text: "\"Ooh, rescue that cauldron before the head cook gets slapped with 'culinary wrecking,' handsome, and he'll pay out fifteen crisp black-market rubles plus double butter coupons from the kitchen safe!\""
      },
      {
        speaker: "sofiya",
        text: "\"The thermometer is passing ninety-nine degrees—give the order, Chief Designer!\""
      }
    ],
    choicePrompt: "KITCHEN EMERGENCY — How do you command the Great Borscht & Potato Rescue?",
    choices: [
      {
        label: "💪 Spot Darya on a laminar-flow siphon rig while building a hand-cranked mechanical potato-tumbler drum!",
        tag: "+15 Rubles | Darya +9💗 | Sofiya +4💗",
        effects: { rubles: 15, affection: { darya: 9, sofiya: 4 }, battalion: 4 },
        next: "quest_potatoes_darya"
      },
      {
        label: "🧪 Partner closely with Sofiya on exact Kharkiv-style beet-brine titration, dill infusion, and crushed garlic!",
        tag: "+15 Rubles | Sofiya +9💗 | Darya +4💗",
        effects: { rubles: 15, affection: { sofiya: 9, darya: 4 }, suspicion: -3 },
        next: "quest_potatoes_sofiya"
      },
      {
        label: "🎩 Conduct both stations like an aristocratic Kyiv chef—roasting marrow bones while coaching bayonet ergonomics!",
        tag: "+18 Rubles | Darya +6💗 | Sofiya +6💗",
        effects: { rubles: 18, affection: { darya: 6, sofiya: 6 } },
        next: "quest_potatoes_both"
      }
    ]
  },

  quest_potatoes_darya: {
    bg: "kitchen",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "darya", mood: "Grinning Titan", emote: "🔥" },
          center: null,
          right: { char: "sofiya", mood: "Impressed Applause", emote: "🌸" }
        },
        text: "Grabbing two lengths of clean dairy hose and a wooden barrel lined with coarse river-stone slats, I rig an impromptu centrifugal peeler while Darya hoists the eighty-kilo copper reserve vat onto the stone hob without even breathing hard."
      },
      {
        speaker: "darya",
        text: "\"Hah! Look at that barrel spin! Four cranks on the iron handle and thirty potatoes come out naked as recruits at the bathhouse! Petro, your brain is terrifying!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Mustachioed Pride",
        text: "\"Pure Archimedes, Dasha—assisted by two hundred horsepower of Red Army bicep. Careful, you have a smudge of beet sour cream right on your nose.\""
      },
      {
        sfx: "heart",
        stage: {
          left: { char: "darya", mood: "Furious Blush!", emote: "😳" }
        },
        text: "When I dab the crimson drop off the tip of her nose with a clean linen towel, six-foot Sergeant Gromova freezes solid, turning the exact ruby shade of our saved borscht."
      },
      {
        speaker: "darya",
        text: "\"D-don't ambush an armed escort like that, Professor! Here—eat the crispest fried potato cake before I arrest you for... unauthorized gallantry!\""
      },
      {
        speaker: "sofiya",
        text: "\"pH four-point-eight, zero smoke taint, and rich velvet color! The head cook is practically weeping with relief—he just slipped fifteen rubles and a packet of sugar cubes into your coat, Petro.\""
      },
      {
        protagMood: "Weekend Wallet Full",
        text: "By noon, Stolovaya No. 1 erupts into a standing ovation over the best borscht served east of the Dnipro since 1930—and my pocket jingles with fresh Sunday date funds."
      }
    ],
    next: "week_after_quest"
  },

  quest_potatoes_sofiya: {
    bg: "kitchen",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "darya", mood: "Guarding the Door", emote: "👍" },
          center: null,
          right: { char: "sofiya", mood: "Radiant Nostalgia", emote: "🌸" }
        },
        text: "Side by side over the simmering copper vat, Sofiya and I work with the silent choreography of a Kharkiv radiochemistry bench—decanting the clean scarlet broth via glass siphon before stirring in fermented beet *kvas*, bay leaf, and mortar-crushed garlic."
      },
      {
        speaker: "sofiya",
        text: "\"Smell that, Petro? Close your eyes for two seconds, and the monastery stones disappear. It's Sunday afternoon on Sumska Street, and Grandmother is calling us in from the orchard.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Gentleness",
        text: "\"With sun-warmed dill and black bread cooling on an embroidered rushnyk. Taste this spoonful, Dr. Vyshnevska—strictly for quantitative peer review.\""
      },
      {
        sfx: "heart",
        stage: {
          right: { char: "sofiya", mood: "Shy Happiness", emote: "💗" }
        },
        text: "I hold the wooden ladle to her lips, cupping my palm beneath it. Sofiya takes a delicate sip, her hazel eyes crinkling with a warmth that could thaw the entire Ural mountain range."
      },
      {
        speaker: "sofiya",
        text: "\"Peer review complete: Nobel-caliber borscht, Chief Designer. Though I suspect the secret reagent was your patience.\""
      },
      {
        speaker: "darya",
        text: "\"Save some peer review for the rest of us, lovebirds! Potatoes are conquered, and the head cook just paid up fifteen rubles in ration scrip for saving his neck!\""
      },
      {
        protagMood: "Restored Spirit",
        text: "Armed with fifteen crisp rubles and a jar of hot borscht reserved for Prof. Ostap, we march out of the kitchen triumphant."
      }
    ],
    next: "week_after_quest"
  },

  quest_potatoes_both: {
    bg: "kitchen",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "darya", mood: "Saluting with Ladle", emote: "🥄" },
          center: null,
          right: { char: "sofiya", mood: "Garnishing Herbs", emote: "🌿" }
        },
        text: "Standing atop an overturned flour crate like a symphony conductor, I coordinate a precision culinary offensive: Darya flash-roasts cracked beef marrow bones in the bread oven while Sofiya balances the beet reduction to jewel-bright perfection."
      },
      {
        speaker: "bolbochan",
        protagMood: "Maestro of the Cauldron",
        text: "\"Bayonet Squad, forty-five-degree paring stroke! Chemistry Division, deploy the caramelized onion emulsion on three—one, two, *now*!\""
      },
      {
        speaker: "darya",
        text: "\"Yes, Comrade Marshal of the Soup! Four hundred kilos peeled, diced, and dunked with twelve minutes to spare!\""
      },
      {
        speaker: "sofiya",
        text: "\"Even Major Voronova just asked the serving window why the canteen smells like a Kyiv tourist hotel instead of boiled galoshes!\""
      },
      {
        speaker: "bolbochan",
        text: "\"Tell the Major it is applied dialectical nutrition—and reserve two extra marrow bowls for our scullery brigade.\""
      },
      {
        sfx: "stamp",
        protagMood: "Flush with Coupons",
        text: "Overwhelmed with gratitude, the head cook presses eighteen black-market rubles and a parcel of warm garlic *pampushky* into my hands before the lunch bell rings."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // QUEST 2: OPERATION MIDNIGHT VARENYKY
  // =========================================================================
  quest_varenyky: {
    bg: "kitchen",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Midnight Conspirator",
        protagEmote: "🍒",
        text: "01:15 AM. Outside the frosted lancet windows, Ural blizzards howl past the guard towers, but down in the vaulted monastery bakehouse, residual warmth radiates lazily from the sleeping brick *pich* oven."
      },
      {
        stage: {
          left: { char: "ostap", mood: "Whispering Poem", emote: "🕯️" },
          right: { char: "sofiya", mood: "Dusting Flour", emote: "🥟" }
        },
        text: "By the amber glow of a single tallow candle, three Ukrainian prisoners are committing high culinary treason: **Operation Midnight Varenyky**."
      },
      {
        speaker: "ostap",
        text: "\"Young Tymish in Bunk Fourteen hasn't spoken since word came from Poltava that his village burned during the autumn retreat. When a man stops speaking in a camp, Petro... winter gets inside his ribs. Only a taste of home pulls him back.\""
      },
      {
        speaker: "sofiya",
        text: "\"Klava traded two radio tubes for a sack of fine white wheat flour and a jar of dried Bessarabian sour cherries, and I saved mashed potatoes and browned onions from supper. Petro—take the rolling glass!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Nostalgic Craftsmanship",
        text: "\"A sixteen-faceted *granyonyi stakan* tumbler makes a surprisingly precise dough cutter. My mother always pinched a braided wheat-ear seam along the cherry ones so they wouldn't burst in boiling water.\""
      },
      {
        speaker: "sofiya",
        text: "\"Mine too! Look at your fingers go—not a single drop of cherry juice leaking, and every pleat neat as embroidery.\""
      },
      {
        text: "For forty peaceful minutes, our six flour-dusted hands roll circles, tuck plump ruby sour cherries sweetened with crushed sugar-beet crystals inside, and pinch crescent moons by the dozen. Prof. Ostap softly hums an old folk song from Cherkasy as steam rises from the kettle."
      },
      {
        speaker: "sofiya",
        stage: {
          right: { char: "sofiya", mood: "Tossing in Butter", emote: "✨" }
        },
        text: "\"Look how they float—plump as snowbirds! Just a spoonful of melted butter over the potato batch, and—\""
      },
      {
        music: "tango",
        shake: true,
        sfx: "stamp",
        stage: {
          left: { char: "ostap", mood: "Hiding Sack!", emote: "❗" },
          center: { char: "valeria", mood: "Flashlight Drawn!", emote: "🔦" },
          right: { char: "sofiya", mood: "Frozen with Spoon", emote: "😳" }
        },
        text: "CLICK-CLACK. The heavy oak kitchen door swings open. Major Valeria Voronova stands framed in the corridor in her greatcoat, Tokarev holster unbuckled, following her nose straight toward the unmistakable aroma of browned onions and real melted butter."
      },
      {
        speaker: "valeria",
        text: "\"HALT! Nobody move a millimeter! Curfew was three hours ago! What clandestine chemical synthesis are you conducting in State Kitchen Sector B—and why does it smell *unbelievably* delicious?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Ice-Cool Suavity",
        text: "\"Good evening, Comrade Major. You have intercepted an unauthorized stress-test of... thermoplastic gluten-starch containment vessels encapsulating high-viscosity *Prunus cerasus* payloads.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Stomach Growling...", emote: "💢" }
        },
        text: "\"Do not 'Prunus cerasus' me, Bolbochan! Those are cherry dumplings! And before you say a word—that noise just now was the floorboards creaking, NOT the stomach of a State Security Major who worked through supper auditing fuel manifests!\""
      },
      {
        speaker: "ostap",
        text: "\"Heaven forbid a floorboard should go hungry on night patrol, Citizen Major...\""
      },
      {
        speaker: "sofiya",
        text: "\"*(Whispering)* Petro—the butter is still sizzling and she's staring right at the cherry bowl! Do something!\""
      }
    ],
    choicePrompt: "CAUGHT RED-HANDED AT 1 AM — How do you neutralize Major Voronova?",
    choices: [
      {
        label: "🍒 Pull up a warm bench by the brick oven and serve Valeria a steaming plate of cherry varenyky 'for toxicological confiscation'!",
        tag: "+12 Rubles | Samizdat +1 | Valeria +10💗 | Suspicion -4%",
        effects: { rubles: 12, samizdat: 1, affection: { valeria: 10, sofiya: 4 }, suspicion: -4 },
        next: "quest_varenyky_valeria"
      },
      {
        label: "🌸 Have Sofiya charm Valeria with hot rosehip tea while you and Ostap slip two hot pots out the pantry hatch to the barracks!",
        tag: "+12 Rubles | Samizdat +2 | Sofiya +9💗 | Valeria +4💗",
        effects: { rubles: 12, samizdat: 2, affection: { sofiya: 9, valeria: 4 } },
        next: "quest_varenyky_sofiya"
      },
      {
        label: "🎩 Invoke 'Category-One Brain Nutrition Regulations'—trading Klava our surplus savory batch for Sunday rubles while feeding everyone!",
        tag: "+16 Rubles | Samizdat +1 | Valeria +6💗 | Sofiya +6💗",
        effects: { rubles: 16, samizdat: 1, affection: { valeria: 6, sofiya: 6 }, suspicion: -2 },
        next: "quest_varenyky_feast"
      }
    ]
  },

  quest_varenyky_valeria: {
    bg: "kitchen",
    music: "tender",
    lines: [
      {
        stage: {
          left: null,
          center: { char: "valeria", mood: "Suspicious Nibbling", emote: "🍒" },
          right: { char: "sofiya", mood: "Hiding a Smile", emote: "😊" }
        },
        text: "Without breaking eye contact, I set an earthenware bowl of glistening sour-cherry *varenyky* dusted with sugar on the butcher's block, lay a polished tin fork beside it, and drape a dry towel over the bench near the warm bricks."
      },
      {
        speaker: "bolbochan",
        protagMood: "Chivalrous Accomplice",
        text: "\"Paragraph Nine of NKVD Garrison Regulations requires the commanding officer to personally test suspect rations for bourgeois decadence before filing charges. Proceed, Comrade Major.\""
      },
      {
        sfx: "heart",
        stage: {
          center: { char: "valeria", mood: "Melting Bliss!", emote: "😳" }
        },
        text: "Valeria glares, spears one dumpling, takes a cautious bite—and her shoulders drop two inches as tart cherry juice and warm butter hit a palate raised on dry Moscow ration crackers."
      },
      {
        speaker: "valeria",
        text: "\"Mmph...! The... the dough elasticity is dangerously subversive. I shall have to confiscate at least seven more to complete a statistically valid sample!\""
      },
      {
        speaker: "sofiya",
        text: "\"Here is a spoonful of sweet cream on top, Comrade Major—strictly to test dairy viscosity, of course.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Averted Gaze", emote: "💗" }
        },
        text: "After demolishing the entire bowl, she clears her throat, pulls twelve rubles in canteen scrip from her cuff, and slaps them onto the flour sack."
      },
      {
        speaker: "valeria",
        text: "\"Payment for emergency night-shift overtime! Take that covered pot straight to your homesick draftsman in Barracks Two, Bolbochan—and if anyone asks, I saw nothing but mice!\""
      }
    ],
    next: "week_after_quest"
  },

  quest_varenyky_sofiya: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "ostap", mood: "Beaming Warmly", emote: "🥟" },
          center: null,
          right: { char: "sofiya", mood: "Gentle Triumph", emote: "🌸" }
        },
        text: "While Sofiya disarms Major Voronova with fragrant cherry syrup and quiet Kharkiv grace—sending the blushing officer back to her quarters with a wrapped parcel—Ostap and I spirit sixty hot potato-and-onion *varenyky* into the dim barracks."
      },
      {
        speaker: "ostap",
        text: "\"Wake up, Tymish, lad. Look what grew on Ural pine trees tonight.\""
      },
      {
        text: "At the first bite of real Ukrainian dough and caramelized onion, the silent nineteen-year-old draftsman blinks back tears, whispers *'Dyakuyu, panove,'* and begins sketching a chestnut-leaf cover for our hidden barracks chronicle."
      },
      {
        speaker: "bolbochan",
        protagMood: "Quietly Moved",
        text: "\"Eat every last one, Tymish. Next autumn we'll eat them hot off a stove in free Poltava.\""
      },
      {
        sfx: "heart",
        speaker: "sofiya",
        stage: {
          right: { char: "sofiya", mood: "Flour on Cheek", emote: "💗" }
        },
        text: "\"Look at him smiling again, Petro... And the civilian night watchmen insisted on paying twelve rubles for a mug of our cherry dumplings! Not a bad haul for midnight bakers, hm?\""
      },
      {
        protagMood: "Twelve Rubles & Warmth",
        text: "Brushing a last dusting of white flour from Sofiya's sleeve, we slip back to sleep before dawn roll call."
      }
    ],
    next: "week_after_quest"
  },

  quest_varenyky_feast: {
    bg: "kitchen",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "sofiya", mood: "Pouring Berry Tea", emote: "🍵" },
          center: { char: "valeria", mood: "Reluctant Accomplice", emote: "😳" },
          right: { char: "klava", mood: "Counting Rubles", emote: "💰" }
        },
        text: "Within ten minutes, my solemn citation of 'Cerebral Glycogen Maintenance for Nuclear Specialists' transforms an arrest into a whispering 2 AM supper club—joined by Klava, who buys our extra savory tray for the boiler-room poker game."
      },
      {
        speaker: "klava",
        text: "\"Sixteen rubles cash on the barrelhead, Professor! Honest to heaven, if the Bimba doesn't work out, we're opening a Kyiv dumpling restaurant in Stockholm!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Diplomatic Host",
        text: "\"Provided Dr. Vyshnevska runs the kitchen and Major Voronova bounces unruly critics at the door.\""
      },
      {
        speaker: "valeria",
        text: "\"Quiet, both of you! Every prisoner in bed in five minutes—and Vyshnevska... leave the dough proportions in my blotter folder. For... archival completeness.\""
      },
      {
        speaker: "sofiya",
        text: "\"Already written in neat ink, Comrade Major~.\""
      },
      {
        protagMood: "Warm Heart & Full Pocket",
        text: "Both the barracks prisoners and the NKVD's fiercest Major sleep warmer tonight—and Sunday's town fund grows sixteen rubles richer."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // QUEST 3: THE MAGNETIZED STOLOVAYA CUTLERY CRISIS
  // =========================================================================
  quest_cutlery: {
    bg: "cafeteria",
    music: "comedy",
    clearStage: true,
    note: "stolovaya_culture",
    lines: [
      {
        protagMood: "Ducking Flying Forks!",
        protagEmote: "🥄",
        shake: true,
        text: "CLANG! SHHHK-THWACK! Saturday Fish Day lunch in Combine Stolovaya No. 1 has just violated Maxwell's equations and public safety simultaneously."
      },
      {
        stage: {
          left: { char: "marta", mood: "Human Magnet!", emote: "⚡" },
          center: { char: "valeria", mood: "Pinned by Belt!", emote: "💢" },
          right: { char: "darya", mood: "Holding Table Down", emote: "💪" }
        },
        text: "At the exact center of the tiled dining hall hovers a terrifying, humming three-foot orb of fused steel soup spoons, stamped tin trays, belt buckles, ladles, and salt-shaker lids—a **Giant Metallic Hedgehog** orbiting a tiny smoking solenoid clipped to Marta Lindemann's belt!"
      },
      {
        speaker: "marta",
        text: "\"TRIUMPH AND CATASTROPHE, HERR DOKTOR BOLBOCHAN! My pocket Helmholtz micro-inductor achieved super-saturation after I wired it to a salvaged tank battery! Three hundred utensils now obey my dark magnetic destiny!\""
      },
      {
        speaker: "valeria",
        shake: true,
        text: "\"YOUR DARK DESTINY HAS YANKED MY NICKEL-PLATED NKVD WHISTLE—LANYARD STILL AROUND MY COLLAR—STRAIGHT INTO A BALL OF GREASY BORSCHT LADLES, LINDEMANN!!\""
      },
      {
        text: "Indeed, poor Major Voronova is leaning forward at a perilous forty-degree angle, hands braced against a canteen pillar while her regulation lanyard strains taut against the buzzing metallic porcupine two feet from Marta's nose."
      },
      {
        speaker: "bolbochan",
        protagMood: "Diagnostic Calm",
        text: "\"Hold perfectly still, Comrade Major—and everyone take your steel spectacle frames off! Fraulein Lindemann, why didn't you simply pull the battery lead?\""
      },
      {
        speaker: "marta",
        stage: {
          left: { char: "marta", mood: "Sheepish Genius", emote: "😅" }
        },
        text: "\"Ah. Well. Forty-seven steel forks snapped across the toggle switch, welding the contacts shut! Also, the high-carbon martensitic steel spoons have acquired permanent remanent magnetization—if the battery dies abruptly, inductive flyback will launch three hundred spoons outward like shrapnel!\""
      },
      {
        speaker: "darya",
        text: "\"Ooh, spoon-grenade! Don't worry, Petro—say the word and I'll tackle the whole spiky meatball under an iron soup tub!\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Flushed Panic!", emote: "😳" }
        },
        text: "\"IF YOU TACKLE THAT BALL WHILE MY NECK LANYARD IS FUSED TO IT, SERGEANT GROMOVA, WE ARE BOTH GOING THROUGH THE DISHWASHER WINDOW! Bolbochan—use your big Kyiv physicist brain and DE-GAUSS THIS MONSTROSITY!\""
      },
      {
        speaker: "darya",
        text: "\"Look—even Starshina Chumak's soup bowl is creeping across Table Four toward Marta like a tin crab!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Electromagnetic Maestro",
        protagEmote: "💡",
        text: "\"To collapse both the active field and the remanent hysteresis loop without flyback shrapnel, we need a decaying alternating-current degaussing coil—improvised from whatever exists inside this cafeteria in the next ninety seconds!\""
      },
      {
        text: "Behind the serving counter, the desperate canteen manager waves fourteen rubles in crisp bills, begging us to rescue his cutlery before the second guard shift marches in for kasha."
      },
      {
        speaker: "marta",
        text: "\"My belt stitches are ripping, Herr Doktor—choose our electromagnetic salvation NOW!\""
      }
    ],
    choicePrompt: "ELECTROMAGNETIC CRISIS — How do you de-gauss the Giant Metallic Hedgehog?",
    choices: [
      {
        label: "⚡ Wind the 50-hz samovar heating cable around a soup cauldron with Marta—harvesting eddy-current data for the Bimba!",
        tag: "+14 Rubles | Bimba +7% | Marta +10💗",
        effects: { rubles: 14, bimba: 7, affection: { marta: 10, valeria: 3 } },
        next: "quest_cutlery_marta"
      },
      {
        label: "✂️ Heroically sever Valeria's lanyard at point-blank range first, catching her in your arms as you ground the battery!",
        tag: "+14 Rubles | Bimba +5% | Valeria +10💗 | Suspicion -4%",
        effects: { rubles: 14, bimba: 5, affection: { valeria: 10, marta: 3 }, suspicion: -4 },
        next: "quest_cutlery_valeria"
      },
      {
        label: "🔥 Use Curie-point thermal demagnetization—have Darya dunk the fused spoon-sphere into boiling dishwater via insulated tongs!",
        tag: "+16 Rubles | Bimba +5% | Darya +7💗 | Marta +5💗",
        effects: { rubles: 16, bimba: 5, affection: { darya: 7, marta: 5 } },
        next: "quest_cutlery_curie"
      }
    ]
  },

  quest_cutlery_marta: {
    bg: "cafeteria",
    music: "lab",
    lines: [
      {
        flash: "rgba(162, 155, 254, 0.65)",
        sfx: "geiger",
        stage: {
          left: { char: "marta", mood: "Ecstatic Resonance!", emote: "⚡" },
          center: { char: "valeria", mood: "Hair Standing Up!", emote: "😳" },
          right: null
        },
        text: "Snatching the heavy braided copper power cord from the industrial samovar, I loop twelve turns around an enamel washbasin and plug it through the kitchen rheostat—walking the fifty-hertz alternating field slowly backward while Marta scribbles hysteresis curves onto a paper napkin."
      },
      {
        speaker: "marta",
        text: "\"JA! Look at the Barkhausen domain walls collapsing in harmonic unison! Herr Doktor, if we scale this decaying AC envelope to our Bismuth Coils, Core stability jumps seven percent overnight!\""
      },
      {
        text: "With a musical *tinkle-clatter-crash*, three hundred demagnetized spoons, seven trays, and one NKVD whistle rain harmlessly into the washbasin."
      },
      {
        speaker: "bolbochan",
        protagMood: "Coolly Adjusting Tie",
        text: "\"Zero shrapnel, zero magnetized soup bowls, and one textbook hysteresis curve preserved on a Fish Day napkin.\""
      },
      {
        sfx: "heart",
        speaker: "marta",
        stage: {
          left: { char: "marta", mood: "Starry-Eyed", emote: "💗" }
        },
        text: "\"Nobody in Berlin or Moscow ever improvised a laboratory out of a soup samovar with me before, Petro... Truly, we are twin titans of electrodynamics!\""
      },
      {
        speaker: "valeria",
        text: "\"Twin titans who owe me a dry-cleaned collar! Take the canteen manager's fourteen rubles and get that maniac back to the lab!\""
      }
    ],
    next: "week_after_quest"
  },

  quest_cutlery_valeria: {
    bg: "cafeteria",
    music: "tango",
    lines: [
      {
        stage: {
          left: { char: "marta", mood: "Adjusting Rheostat", emote: "🔧" },
          center: { char: "valeria", mood: "Caught Mid-Swoon!", emote: "😳" },
          right: null
        },
        text: "Using a non-magnetic ceramic butter knife sharpened on the underside of a porcelain mug, I step straight into the humming field, slice Valeria's taut lanyard cleanly, and sweep her backward into a textbook tango dip just as Marta bleeds the inductor through a bucket of salt-water brine."
      },
      {
        sfx: "heart",
        text: "Three hundred spoons cascade onto the floor behind us. In the sudden hush of Stolovaya No. 1, two hundred physicists and guards stare as Major Voronova blinks up at my neatly waxed mustache from six inches away."
      },
      {
        speaker: "bolbochan",
        protagMood: "Impeccable Gallantry",
        text: "\"Whistle recovered, Comrade Major. Though I fear your pulse is exceeding state safety norms.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Crimson Fury", emote: "💗" }
        },
        text: "\"T-THAT IS RESIDUAL EDDY-CURRENT TACHYCARDIA, PRISONER BOLBOCHAN! Put me down vertically this instant—and... thank you. Everyone back to your cod cutlets!\""
      },
      {
        speaker: "marta",
        text: "\"Ooh, check the salt-brine discharge curve too—five percent cleaner damping for Bimba's primary choke!\""
      },
      {
        protagMood: "Fourteen Rubles Richer",
        text: "The grateful canteen director presses fourteen rubles into my palm while Valeria marches out hiding her burning ears behind her cap visor."
      }
    ],
    next: "week_after_quest"
  },

  quest_cutlery_curie: {
    bg: "cafeteria",
    music: "comedy",
    lines: [
      {
        shake: true,
        stage: {
          left: { char: "marta", mood: "Taking Notes!", emote: "📝" },
          center: null,
          right: { char: "darya", mood: "Wielding Wooden Oars", emote: "💪" }
        },
        text: "After unclipping Valeria's collar clasp, Darya clamps two dry wooden bakery paddles around the buzzing Hedgehog, pries the shorted battery free with an insulated boot heel, and plunges the magnetized spoon-clump straight into the roaring dishwasher boiler!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Applied Physics",
        text: "\"Thermal agitation plus mechanical percussion knocks the weak magnetic domains clean back to randomness—and washes all three hundred spoons in thirty seconds flat!\""
      },
      {
        speaker: "marta",
        text: "\"Magnificent! Even the inductive quench spark gave me the exact snubber-resistor value our Bimba relays needed!\""
      },
      {
        speaker: "darya",
        text: "\"Cleanest Fish Day in Combine history! And the canteen chief threw in an extra two rubles for saving dishwashing soap!\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Straightening Tunic", emote: "😤" }
        },
        text: "\"Next person who brings an electromagnet to lunch eats soup with a wooden ruler! Dismissed!\""
      },
      {
        protagMood: "Sixteen Rubles Earned",
        text: "With sixteen rubles pocketed and fresh coil damping notes tucked into my breast pocket, Saturday lunch resumes in triumph."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // QUEST 4: COMRADE SCHRÖDINGER — THE RADIOACTIVE BARN CAT
  // =========================================================================
  quest_cat: {
    bg: "lab",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Geiger Confusion",
        protagEmote: "🐈",
        sfx: "geiger",
        text: "For three consecutive nights, Sector Four's infrared perimeter tripwires have triggered shrill NKVD sabotage klaxons—yet every patrol found nothing except muddy pawprints and a faint trail of shed marmalade fur."
      },
      {
        stage: {
          left: { char: "marta", mood: "Waving Dosimeter", emote: "☢️" },
          center: { char: "cat", mood: "Unbothered Sovereign", emote: "🐾" },
          right: { char: "valeria", mood: "Sleep-Deprived Glare", emote: "💢" }
        },
        text: "At Saturday noon inside the Radiochemistry Wing, we finally corner the phantom spy: a twenty-pound, battle-scarred, cross-eyed orange monastery tomcat snoozing blissfully wedged between the warm 6L6 vacuum tubes of Bimba-1's primary harmonic amplifier."
      },
      {
        speaker: "marta",
        text: "\"GREAT HEAVENS! The beast exists in a quantum superposition of extreme chonk and zero remorse! I christen him **Genosse Schrödinger**! Wait—let me check his tail with the Geiger counter!\""
      },
      {
        sfx: "geiger",
        speaker: "bolbochan",
        protagMood: "Relieved Physicist",
        text: "\"Zero alpha or gamma contamination—thank goodness, he only nested in the low-voltage filament rack because the vacuum tubes stay a cozy thirty-eight degrees Celsius. However, every time he stretches a hind leg, he shorts Relay Nine and calls out the garrison.\""
      },
      {
        speaker: "valeria",
        text: "\"That furball has cost me eleven hours of sleep and three angry telegrams to Sverdlovsk reporting 'suspected British paratroopers'! Seize him at once so I can deport him to the town granary!\""
      },
      {
        shake: true,
        text: "*MROWWR-HISSS!* Sensing authoritarian bureaucracy, Comrade Schrödinger launches himself off Capacitor Two like an orange cannonball, ricochets off my chest, snatches a smoked sprat off Marta's blueprint, and bolts straight out the oak doorway toward the command wing!"
      },
      {
        speaker: "marta",
        text: "\"AFTER HIM! HE HAS MY LUNCH AND MY GRAPHITE CAPACITOR PENCIL!\""
      },
      {
        bg: "office",
        music: "tender",
        clearStage: true,
        text: "While Valeria takes the main gallery corridor to cut him off, Marta and I sprint up the back servants' spiral stairs toward the NKVD Command Office—skidding to a silent halt outside her half-open padded leather door."
      },
      {
        stage: {
          center: { char: "valeria", mood: "Secret Baby-Talk!!", emote: "😻" }
        },
        text: "Inside, having arrived thirty seconds ahead of us and believing herself completely alone, the feared Iron Major of State Security is kneeling on her Persian rug, cradling the enormous purring orange tomcat against her cheek!"
      },
      {
        speaker: "valeria",
        sfx: "heart",
        text: "\"Who's a fluffy little counter-revolutionary pumpkin? Yes, you are! Look at those little pink toe-beans! Did the mean cold Urals freeze your whiskers, sweet Pasha-kins? Oh, my little marmalade commissar—\""
      },
      {
        stage: {
          left: { char: "marta", mood: "Stifling Giggles!", emote: "🤭" },
          center: { char: "valeria", mood: "MORTIFIED FREEZE!!", emote: "😳" }
        },
        text: "Marta's goggles squeak against the doorframe. Valeria's head snaps around. For four eternal seconds, NKVD authority dies of acute embarrassment while Comrade Schrödinger licks butter off her silver Major's star."
      },
      {
        speaker: "bolbochan",
        protagMood: "Supreme Poker Face",
        text: "\"...Remarkable interrogation technique, Comrade Major. The suspect appears ready to sign a full confession.\""
      },
      {
        speaker: "valeria",
        music: "comedy",
        shake: true,
        text: "\"I WAS APPLYING PSYCHOLOGICAL SOFTENING PROTOCOLS!! Speak one syllable of 'toe-beans' outside this room, Bolbochan, and you will mine uranium with a teaspoon!!\""
      }
    ],
    choicePrompt: "SECRET EXPOSED — How do you resolve the Case of Comrade Schrödinger?",
    choices: [
      {
        label: "🤫 Swear grave scientific secrecy—and build Valeria a heated velvet 'Chief Mouser' basket right beside her office radiator!",
        tag: "+12 Rubles | Suspicion -8% | Valeria +11💗",
        effects: { rubles: 12, suspicion: -8, affection: { valeria: 11, marta: 3 } },
        next: "quest_cat_valeria"
      },
      {
        label: "⚡ Design a warm dummy vacuum-tube decoy box with Marta in the lab so Schrödinger guards our cables from real rats!",
        tag: "+12 Rubles | Suspicion -6% | Bimba +4% | Marta +10💗",
        effects: { rubles: 12, suspicion: -6, bimba: 4, affection: { marta: 10, valeria: 4 } },
        next: "quest_cat_marta"
      },
      {
        label: "🎖️ Draft an official 'Category-III Feline Security Specialist' ID badge so both Valeria and the lab share custody + milk rations!",
        tag: "+15 Rubles | Suspicion -6% | Valeria +7💗 | Marta +7💗",
        effects: { rubles: 15, suspicion: -6, affection: { valeria: 7, marta: 7 } },
        next: "quest_cat_joint"
      }
    ]
  },

  quest_cat_valeria: {
    bg: "office",
    music: "tender",
    lines: [
      {
        stage: {
          left: null,
          center: { char: "valeria", mood: "Clutching Purring Cat", emote: "😳" },
          right: null
        },
        speaker: "bolbochan",
        protagMood: "Gentleman's Oath",
        text: "\"Toe-beans? I heard only ruthless Dzerzhinsky-school counter-espionage, Comrade Major. In fact, since mice chewed two telephone cords last week, stationing Operative 'Pumpkin' in a felt-lined crate beside your radiator seems mandatory.\""
      },
      {
        text: "Sending Marta ahead with solemn instructions to install copper mesh shields on the lab racks, I line a spare ammunition box with warm crimson felt beside Valeria's desk. Comrade Schrödinger curls into an instant cinnamon roll and snores."
      },
      {
        sfx: "heart",
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Softened Smile", emote: "💗" }
        },
        text: "\"...When I was nine in Leningrad, before they arrested my father, we had an orange tom just like him. Thank you, Petro. Truly.\""
      },
      {
        speaker: "valeria",
        text: "\"Here—take twelve rubles from the pest-control discretionary fund, and I'm striking all three false perimeter alerts off your security dossier.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Bow",
        text: "\"Good evening, Comrade Major. Good evening, Comrade Pumpkin.\""
      },
      {
        protagMood: "Trusted Keeper of Secrets",
        text: "Leaving Major Voronova sneaking canned sprats to her new 'Chief Mouser,' I step out with lower NKVD suspicion and twelve rubles for Sunday."
      }
    ],
    next: "week_after_quest"
  },

  quest_cat_marta: {
    bg: "lab",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "marta", mood: "Petting Orange Chonker", emote: "😻" },
          center: null,
          right: { char: "valeria", mood: "Pretending Strictness", emote: "😳" }
        },
        text: "Back in the lab, Marta and I wire four low-wattage carbon filament bulbs inside a shielded wooden penthouse atop Oscillator Rack One—maintaining a purr-inducing forty degrees while locking the live relays behind perforated brass mesh."
      },
      {
        speaker: "marta",
        text: "\"BEHOLD! The Schrödinger Thermal Throne! Already he has frightened away two field mice who were nibbling our cloth-insulated busbars—saving our harmonic phase stability!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Pleased Architect",
        text: "\"Zero false alarms, protected high-voltage insulation, and a deeply contented twenty-pound guardian.\""
      },
      {
        speaker: "valeria",
        text: "\"Hmph. Acceptable engineering. I shall inspect his... anti-rodent metrics every evening at nineteen hundred hours. Alone. Without witnesses!\""
      },
      {
        sfx: "heart",
        speaker: "marta",
        text: "\"*(Whispering)* Look, she brought a saucer of cream in her map case! Plus twelve rubles from quartermaster pest funds for us, Herr Doktor!\""
      },
      {
        protagMood: "Purr-fectly Calibrated",
        text: "With the false alarms solved, Bimba's wiring safe from mice, and twelve rubles earned, Comrade Schrödinger reigns supreme."
      }
    ],
    next: "week_after_quest"
  },

  quest_cat_joint: {
    bg: "office",
    music: "comedy",
    lines: [
      {
        sfx: "stamp",
        stage: {
          left: { char: "marta", mood: "Holding Tiny Collar", emote: "🎀" },
          center: { char: "valeria", mood: "Stamping Cat Dossier", emote: "🐾" },
          right: null
        },
        text: "With immaculate bureaucratic solemnity, I draft Form 404-Kot: enrolling 'Operative Schrödinger' onto garrison rations at a salary of half a Baltic herring per diem, daytime mouse patrol in the Lab, and night duty in Major Voronova's office."
      },
      {
        speaker: "marta",
        text: "\"Wait—let me ink his front paw for the official biometric signature! *Boop!* Official Soviet specialist!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Deadpan Bureaucrat",
        text: "\"Note that Operative Schrödinger holds higher security clearance than half the Academy of Sciences—and never denounces colleagues.\""
      },
      {
        speaker: "valeria",
        text: "\"Pawprint witnessed and stamped! And since he replaces three contracted civilian rat-catchers, I am disbursing fifteen rubles in maintenance savings to your section and canceling the perimeter alerts!\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Blushing Command", emote: "💗" }
        },
        text: "\"Now dismissed—both of you—before he wakes up from his herring nap!\""
      },
      {
        protagMood: "Master of Soviet Paw-litics",
        text: "Marta high-fives me in the corridor as our pockets jingle with fifteen well-earned rubles."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // QUEST 5: ILLEGAL PRESS — 'MUSIC ON RIBS' BOOTLEG STUDIO
  // =========================================================================
  quest_ribs: {
    bg: "boiler",
    music: "jazz",
    clearStage: true,
    note: "roentgenizdat",
    lines: [
      {
        protagMood: "Underground Acoustician",
        protagEmote: "🎶",
        text: "Saturday evening behind Boiler Number Four. Through a curtain of asbestos pipe-lagging lies Quartermaster Klava Zaitseva's velvet-draped speakeasy—smelling of soldering rosin, Odessa tobacco, and cheerful felony."
      },
      {
        stage: {
          center: { char: "klava", mood: "Holding Skull X-Ray", emote: "💀" }
        },
        text: "Tonight, Klava isn't pouring plum brandy. Spread across a workbench sits a homemade overhead record-lathe built from a cannibalized German Telefunken gramophone, a sewing-machine drive belt, and a sapphire needle ground from a broken watch jewel."
      },
      {
        speaker: "klava",
        text: "\"Step into the studio, Maestro! The Zarechny-404 polyclinic orderly owed me a favor, so instead of burning last month's discarded medical X-ray plates, he dropped forty beauties down my coal chute!\""
      },
      {
        text: "She holds a translucent blue-black celluloid sheet up to the amber bulb: a crisp radiograph of a healed collarbone and a grinning human skull."
      },
      {
        speaker: "bolbochan",
        protagMood: "Admiring Audacity",
        text: "\"*Roentgenizdat*—'Music on Ribs.' Cut into circles with manicure scissors, center-punched with a glowing cigarette tip, and etched at seventy-eight RPM right across somebody's thoracic cavity.\""
      },
      {
        speaker: "klava",
        stage: {
          center: { char: "klava", mood: "Teasing Wink", emote: "😉" }
        },
        text: "\"Town engineers pay twenty-five rubles a stack for Glenn Miller's *In the Mood*, Pyotr Leshchenko romances, and banned Oleksandr Vertinsky tangos! Only trouble is, my cutter head chatters on high brass notes—turns Miller's trombones into an angry sawmill. Fix my feed-screw damping, handsome, and we split the pot!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Precision Machinist",
        text: "\"Your stylus rake angle is two degrees too steep for soft X-ray emulsion, Klava, and boiler vibrations are coupling through the table legs. Hand me three drops of heavy castor oil, a warm lamp over the celluloid, and four rubber gas-mask gaskets.\""
      },
      {
        text: "Once floated on rubber isolators and counterweighted with a brass nut, the sapphire stylus glides like silk across a ghostly ribcage, curling off a single shimmering hair-thin filament of black plastic."
      },
      {
        text: "When we play back Test Pressing One, Oleksandr Vertinsky's bittersweet voice fills the brick vault singing of Kyiv chestnuts and distant seas, followed by velvety Glenn Miller saxophones."
      },
      {
        speaker: "klava",
        sfx: "heart",
        stage: {
          center: { char: "klava", mood: "Swaying Closer", emote: "💃" }
        },
        text: "\"Mmm~ Listen to that bass response, Petro. In Odessa we'd dance on Primorsky Boulevard till the harbor fog rolled in... Careful how you look at me in this light, Professor, or I'll forget we're printing contraband—\""
      },
      {
        music: "crisis",
        shake: true,
        sfx: "stamp",
        stage: {
          center: { char: "klava", mood: "Listening to Pipe!", emote: "❗" }
        },
        text: "CLANG-CLANG-CLANG! Three sharp wrench taps echo down the overhead steam riser—Starshina Chumak's sentry warning code! Heavy jackboots are clattering down the iron boiler stairs for a surprise NKVD fire-code inspection!"
      },
      {
        speaker: "klava",
        text: "\"Devil take it—twelve freshly cut skull-discs on the table, the lathe still warm, and forty seconds before the duty lieutenant rounds Boiler Three!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Split-Second Cool",
        text: "\"Nobody panics. Follow my lead, Klava!\""
      }
    ],
    choicePrompt: "SURPRISE RAID IN 40 SECONDS — How do you save the 'Music on Ribs' studio?",
    choices: [
      {
        label: "💃 Stash the X-rays inside the medical first-aid cabinet, swap on a Stalin speech disc, and pull Klava into a 'rehearsal waltz'!",
        tag: "+25 Rubles | Samizdat +2 | Suspicion +3% | Klava +11💗",
        effects: { rubles: 25, samizdat: 2, suspicion: 3, affection: { klava: 11 } },
        next: "quest_ribs_dance"
      },
      {
        label: "⚙️ Disguise the lathe as an 'Acoustic Steam-Valve Fault Recorder'—feeding the patrol technical jargon until their eyes glaze over!",
        tag: "+25 Rubles | Samizdat +2 | Suspicion +2% | Bimba +3% | Klava +7💗",
        effects: { rubles: 25, samizdat: 2, suspicion: 2, bimba: 3, affection: { klava: 7 } },
        next: "quest_ribs_science"
      },
      {
        label: "🎷 Double down before hiding—cut one bonus luxury pressing of Ellington & Vertinsky to sell to the town hospital chief for top ruble!",
        tag: "+32 Rubles | Samizdat +3 | Suspicion +5% | Klava +8💗",
        effects: { rubles: 32, samizdat: 3, suspicion: 5, affection: { klava: 8 } },
        next: "quest_ribs_bold"
      }
    ]
  },

  quest_ribs_dance: {
    bg: "boiler",
    music: "tango",
    lines: [
      {
        stage: {
          center: { char: "klava", mood: "Breathless Grin", emote: "💃" }
        },
        text: "In twelve seconds flat, Klava slides the X-ray discs behind a Red Cross lung-tuberculosis chart, drops an official Gosmuztrest shellac 78 of a collective-farm choir onto the turntable, and I sweep her into a crisp conservatory ballroom hold right in front of the furnace."
      },
      {
        text: "When the junior NKVD duty lieutenant bursts around Boiler Four, he finds Combine-404's Chief Physicist solemnly counting *one-two-three* with the Quartermaster for 'Holiday Club Worker Morale.'"
      },
      {
        speaker: "bolbochan",
        protagMood: "Stiff Ideological Posture",
        text: "\"Comrade Lieutenant! Kindly judge whether Citizen Zaitseva's left elbow exhibits sufficient proletarian discipline for the Palace of Culture Waltz.\""
      },
      {
        text: "Mortified by ballroom choreography, the young lieutenant mutters *'Check your fire sand buckets,'* stamps our card, and flees back up the iron stairs."
      },
      {
        sfx: "heart",
        music: "jazz",
        speaker: "klava",
        stage: {
          center: { char: "klava", mood: "Genuine Blush", emote: "💗" }
        },
        text: "\"Well, well~ You didn't let go of my waist for ten whole seconds after his boots faded, Petro Bolbochan.\""
      },
      {
        speaker: "klava",
        text: "\"Here's your twenty-five rubles—and I'm keeping the Vertinsky tango skull-disc for just the two of us.\""
      }
    ],
    next: "week_after_quest"
  },

  quest_ribs_science: {
    bg: "boiler",
    music: "comedy",
    lines: [
      {
        stage: {
          center: { char: "klava", mood: "Holding Clipboard", emote: "📋" }
        },
        text: "Clamping a brass pressure gauge onto the tonearm and slipping the X-ray plates inside an envelope marked **'RADIOGRAPHIC WELD SEAM DEFECTS — BOILER #4'**, I greet the patrol with a slide rule pointed straight at the lieutenant's nose."
      },
      {
        speaker: "bolbochan",
        protagMood: "Weaponized Pedagogy",
        text: "\"Aha! Just in time to witness fourth-order Fourier cavitation analysis on our cast-iron steam headers! Notice this dark rib-like stress fracture—if you have forty minutes, I shall derive the partial differential equations—\""
      },
      {
        text: "Terrified of Saturday evening calculus lectures, the lieutenant signs off instantly and retreats at double-time."
      },
      {
        speaker: "bolbochan",
        protagMood: "Satisfied Nod",
        text: "\"Amusingly enough, that rubber-gasket isolation mount really will cut vibration noise on Bimba's diagnostic seismograph.\""
      },
      {
        speaker: "klava",
        music: "jazz",
        text: "\"Hah! Death by differential equations! Twenty-five shiny rubles for your pocket, Professor, and twelve flawless bone-records bound for Zarechny-404's hidden turntables tonight!\""
      },
      {
        protagMood: "Jazz & Calculus",
        text: "Clinking two thimblefuls of Odessa apricot cordial, we pack up the studio without a trace."
      }
    ],
    next: "week_after_quest"
  },

  quest_ribs_bold: {
    bg: "boiler",
    music: "jazz",
    lines: [
      {
        stage: {
          center: { char: "klava", mood: "Thrilled Smuggler", emote: "🔥" }
        },
        text: "Holding my breath as boots clatter down the catwalk overhead, I let the sapphire needle finish the final shimmering chord of Duke Ellington's *Caravan* across a pelvic X-ray, snatch the whole rig into the cold ash-pit hatch with five seconds to spare, and blow coal dust over our sleeves!"
      },
      {
        text: "The patrol sniffs suspiciously at the warm rosin smell, jots a minor note in the logbook, finds nothing but coal shovels, and tramps away."
      },
      {
        speaker: "bolbochan",
        protagMood: "Brushing Off Soot",
        text: "\"Never interrupt Duke Ellington mid-solo, Klava—some artistic crimes are unforgivable.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        stage: {
          center: { char: "klava", mood: "Adoring Laugh", emote: "💗" }
        },
        text: "\"Nerves of tempered Kyiv steel, darling! That extra Ellington pressing sold to the chief surgeon before the wax cooled—thirty-two rubles for your weekend wallet!\""
      },
      {
        protagMood: "King of Bone-Jazz",
        text: "Half of Zarechny-404 will be secretly swinging behind closed curtains tonight while my pockets bulge with Sunday date cash."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // QUEST 6: SEVEN LAYERS OF CIGARETTE PAPER
  // =========================================================================
  quest_samizdat: {
    bg: "barracks",
    item: "samizdat_book",
    music: "tender",
    clearStage: true,
    note: ["samizdat_history", "slovo_renaissance"],
    lines: [
      {
        protagMood: "Guardian of the Word",
        protagEmote: "📕",
        text: "23:30 hours in the back corner of Barracks Two, behind a drying line of coarse gray prison blankets. A quilted winter *vatnik* jacket sits muffled around an unlisted pre-revolutionary *Underwood* portable typewriter smuggled out of Kharkiv in 1941."
      },
      {
        stage: {
          left: { char: "ostap", mood: "Reciting from Memory", emote: "📜" },
          right: { char: "sofiya", mood: "Interleaving Carbon", emote: "🕯️" }
        },
        text: "Tonight is a *samizdat* run: seven tissue-thin sheets of translucent *papirosa* cigarette paper interleaved with six worn sheets of violet carbon paper. One strike of each key produces seven fragile ghosts of forbidden memory."
      },
      {
        speaker: "ostap",
        text: "\"Every registered typewriter in the USSR has its strike-sample filed with the NKVD First Special Department—a chipped serif on the Cyrillic 'Р' can send a typist to Kolyma. That is why this old Underwood lives disassembled inside three stove-ash cans between Saturdays.\""
      },
      {
        speaker: "sofiya",
        text: "\"And look at the cover binder I stitched from discarded agricultural ministry stationery: **'THERMODYNAMICS OF WINTER TURNIP SILAGE FERMENTATION IN THE NORTHERN URALS (VOL. IV)'**. Even Academician Krutov would fall asleep on page one!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Reverent Precision",
        text: "\"Pages one through four: genuine differential equations of turnip enthalpy—written by yours truly so any casual censor sees authentic math. Pages five through twenty: Mykola Kulish's banned final scenes from *Patetychna Sonata*, Les Kurbas's Berezil theatre director's notes, and Mykhailo Dray-Khmara's sonnet *Swans*.\""
      },
      {
        speaker: "ostap",
        stage: {
          left: { char: "ostap", mood: "Eyes Shining", emote: "✨" }
        },
        text: "\"*O cluster of Five Unconquered Bards, through storm and snow your trumpets ring...* In autumn thirty-seven, when they marched my neighbors from Kharkiv's *Slovo* House into the Karelian pines at Sandarmokh, they thought bullets could erase a whole nation's modernist soul. Type softly, Petro.\""
      },
      {
        speaker: "sofiya",
        text: "\"Copy One stays hidden under our chapel stone; Copies Two through Seven go to trusted Ukrainian engineers and doctors in Zarechny-404—one night per reader, memorized and passed along before dawn.\""
      },
      {
        text: "Click-thump. Click-thump. Muffled under heavy felt, my fingers fly across the keys while Sofiya trims ragged cigarette-paper margins and binds them with fine linen thread."
      },
      {
        speaker: "bolbochan",
        protagMood: "Absorbed in Verse",
        text: "\"Strange, isn't it? Down in the cavern we build a twenty-foot sphere of brass and megawatts—yet Moscow fears seven grams of cigarette paper far more.\""
      },
      {
        music: "crisis",
        speaker: "sofiya",
        stage: {
          right: { char: "sofiya", mood: "Sudden Whisper!", emote: "❗" }
        },
        text: "\"Wait—Petro, stop! The upper Ukrainian 'ї' key-bar bent slightly on the sixth strike! And worse: look through the frost crack—Corporal Zorin, the barracks stool-pigeon who reports to Moscow's informants, is shuffling back from the latrine ten minutes early!\""
      },
      {
        speaker: "ostap",
        text: "\"Twenty paces from our blanket curtain, and two stanzas of Kulish still left in the roller!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quick Tactician",
        text: "\"Plus three sympathetic civilian engineers in Zarechny-404 have pooled ten rubles in paper stipends inside tonight's courier tin. Hold steady—I have a plan.\""
      }
    ],
    choicePrompt: "BARRACKS SURVEILLANCE ALERT — How do you finish the Samizdat run?",
    choices: [
      {
        label: "🌸 Hand-letter the final Ukrainian 'ї' dots in violet aniline dye with Sofiya while stalling the snitch with turnip math!",
        tag: "+10 Rubles | Samizdat +4 | Suspicion -3% | Sofiya +10💗",
        effects: { rubles: 10, samizdat: 4, suspicion: -3, affection: { sofiya: 10 } },
        next: "quest_samizdat_sofiya"
      },
      {
        label: "🔧 Micro-forge the Underwood's typebar alignment with pocket pliers so zero forensic font trace ever links to Combine-404!",
        tag: "+10 Rubles | Samizdat +4 | Suspicion -5% | Sofiya +6💗",
        effects: { rubles: 10, samizdat: 4, suspicion: -5, affection: { sofiya: 6 } },
        next: "quest_samizdat_forge"
      },
      {
        label: "📜 Type a bold extra eighth manifesto leaf linking Kravchuk's Kyiv math circle to Kurbas's theatre—maximum underground reach!",
        tag: "+13 Rubles | Samizdat +5 | Suspicion +3% | Sofiya +7💗",
        effects: { rubles: 13, samizdat: 5, suspicion: 3, affection: { sofiya: 7 } },
        next: "quest_samizdat_manifesto"
      }
    ]
  },

  quest_samizdat_sofiya: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "ostap", mood: "Hiding Typewriter", emote: "🤫" },
          center: null,
          right: { char: "sofiya", mood: "Delicate Calligraphy", emote: "🖋️" }
        },
        text: "Ostap vanishes the Underwood into the cold stove pipe in eight seconds flat. Stepping past the blanket curtain, I ambush Corporal Zorin with forty minutes' worth of enthusiastic questions about rutabaga silage enthalpy until he dives under his quilt pretending to snore."
      },
      {
        text: "Behind the curtain, by candle-glow, Sofiya uses a sharpened birch splinter dipped in carbon pigment to hand-dot every Ukrainian *ї* across all seven translucent copies—so cleanly no NKVD magnifier could ever spot a defect."
      },
      {
        speaker: "bolbochan",
        protagMood: "Whispered Admiration",
        text: "\"Steadier hands than a monastery illuminator, Sofiya.\""
      },
      {
        sfx: "heart",
        speaker: "sofiya",
        stage: {
          right: { char: "sofiya", mood: "Touching Your Hand", emote: "💗" }
        },
        text: "\"Look how thin the paper is, Petro—lighter than a snowflake, yet heavier than all their iron gates. Here are the ten rubles our town readers sent in the binding tube.\""
      },
      {
        speaker: "ostap",
        text: "\"Seven copies safe. Tomorrow night, Kulish and Kurbas walk free across seven Ural tables.\""
      },
      {
        protagMood: "Keeper of the Flame",
        text: "Extinguishing the tallow wick between two fingers, we slip back to our bunks with cleaner dossiers, four Samizdat volumes saved, and ten rubles for Sunday."
      }
    ],
    next: "week_after_quest"
  },

  quest_samizdat_forge: {
    bg: "barracks",
    music: "lab",
    lines: [
      {
        stage: {
          left: { char: "ostap", mood: "Admiring Nod", emote: "📕" },
          center: null,
          right: { char: "sofiya", mood: "Stitching Cover", emote: "🌸" }
        },
        text: "While Sofiya calmly asks the passing corporal for hot water from the barracks kettle, I slip brass jeweler's pliers onto the Underwood's typebar, true the serif to factory-neutral geometry, and type the closing stanzas silently under double felt."
      },
      {
        speaker: "bolbochan",
        protagMood: "Forensic Ghost",
        text: "\"Zero unique strike signature. Even Lubyanka's central typewriter laboratory couldn't distinguish this page from ten thousand pre-war machines.\""
      },
      {
        speaker: "sofiya",
        text: "\"And Corporal Zorin went straight to sleep convinced we were arguing over turnip moisture coefficients!\""
      },
      {
        speaker: "ostap",
        text: "\"Colonel Bolbochan himself could not have run a cleaner reconnaissance, lad! Ten rubles from the town circle's collection box—and four new *Turnip Manuals* bound for immortality.\""
      },
      {
        speaker: "sofiya",
        sfx: "heart",
        text: "\"Get some rest, Petro. Tomorrow is Sunday—and you've earned fresh air outside these walls.\""
      },
      {
        protagMood: "Untraceable Precision",
        text: "With the disassembled Underwood tucked safely back into the cold ash cans, Barracks Two sleeps in peace."
      }
    ],
    next: "week_after_quest"
  },

  quest_samizdat_manifesto: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "ostap", mood: "Moved to Tears", emote: "✨" },
          center: null,
          right: { char: "sofiya", mood: "Proud Smile", emote: "💗" }
        },
        text: "Timing each keystroke to the loud iron clanks of the barracks steam radiator so Corporal Zorin hears nothing, I add a closing page honoring Academician Mykhailo Kravchuk alongside Kharkiv's Executed Renaissance poets."
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Defiance",
        text: "\"Let young students know that Ukrainian mathematics and Ukrainian poetry grew from the same free root.\""
      },
      {
        speaker: "ostap",
        text: "\"Science and poetry under one roof—the true Kyiv and Kharkiv republic of minds! The town doctors sent thirteen rubles in tonight's drop-tin when they heard you added Kravchuk's biography!\""
      },
      {
        speaker: "sofiya",
        sfx: "heart",
        text: "\"Every copy stitched and sealed inside waxed linen, Petro. You would have made your mentor proud tonight.\""
      },
      {
        protagMood: "Unbowed Dissident",
        text: "Tucking the thirteen rubles away and hiding the seven tissue-paper booklets inside hollowed slide-rule cases, we blow out the candle in quiet triumph."
      },
      {
        text: "Outside the frosted pane, dawn begins to silver the Ural pines."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // QUEST 7: DISTILLING 'DEW OF THE PROLETARIAT'
  // =========================================================================
  quest_spirit: {
    bg: "lab",
    music: "comedy",
    clearStage: true,
    note: "dnipro_blackcoats",
    lines: [
      {
        protagMood: "Organic Alchemist",
        protagEmote: "🥃",
        text: "Saturday twilight in the Radiochemistry Annex. Officially, I am regenerating spent vacuum-pump coolant. Unofficially, a towering spiral of Pyrex Liebig condensers, Soxhlet extractors, and copper Vigreux columns is dripping crystal-clear magic at seventy-eight-point-three-seven degrees Celsius."
      },
      {
        stage: {
          left: { char: "taras", mood: "Reverent Salute", emote: "🫡" },
          right: { char: "darya", mood: "Crushing Pine Needles", emote: "🌲" }
        },
        text: "Standing guard over the Bunsen burners like two Cossack elders watching a sacred icon are Starshina Taras Chumak and Sergeant Darya Gromova of the **312th Ural Guard Rifle Battalion**."
      },
      {
        speaker: "taras",
        text: "\"Lord have mercy, Petro Mykolayovych... Look at those glass spirals gleam! At the Bukryn bend on the Dnipro, our field quartermaster issued antifreeze filtered through a gas-mask canister—if a boy didn't go blind, we called it a vintage year!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Master Distiller",
        text: "\"No soldier of the 312th goes blind on my watch, Starshina. Technical coolant contains trace methanol and fusel oils. We discard the entire low-boiling 'heads' fraction below seventy-eight degrees, draw only the pure ethanol 'heart,' and infuse it through Darya's botanical basket of young Ural pine needles, dried tangerine peel, and charred oak shavings.\""
      },
      {
        speaker: "darya",
        stage: {
          right: { char: "darya", mood: "Sniffing Flask!", emote: "🤩" }
        },
        text: "\"Smells like New Year's Eve in a pine forest! The riflemen in Watchtower Four have icicles hanging off their eyebrows at minus thirty—one canteen cup of **'Dew of the Proletariat'** after shift, and the whole battalion will carry you on their shields!\""
      },
      {
        speaker: "taras",
        music: "tender",
        stage: {
          left: { char: "taras", mood: "Quiet Solemnity", emote: "🕯️" }
        },
        text: "\"Tomorrow's also a remembrance night in our barracks, Petro. Six weeks since we pulled out of the icy Dnipro reeds beside those poor Ukrainian *Chornosvytnyky* village lads thrown into battle in their homespun black coats.\""
      },
      {
        speaker: "taras",
        text: "\"Rear-echelon commissars treated those boys as expendable—didn't even count half their dog-tags. My surviving riflemen chipped in twenty rubles from their front-pay pool so we could toast the fallen with clean spirit instead of rotgut.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Deep Respect",
        text: "\"Keep your boys' pay if they're short, Taras—it's an honor to distill for front-line men.\""
      },
      {
        speaker: "taras",
        music: "comedy",
        stage: {
          left: { char: "taras", mood: "Stern Cossack Pride", emote: "🍺" }
        },
        text: "\"Not a chance, Professor! Cossacks pay their master craftsman—especially when he needs pocket money to buy sweet buns for pretty escorts on Sunday!\""
      },
      {
        speaker: "darya",
        stage: {
          right: { char: "darya", mood: "Blushing Protest!", emote: "😳" }
        },
        text: "\"STARSHINA! Eyes on the thermometer, not my Sunday schedule—WAIT! Look at the pressure manometer!\""
      },
      {
        music: "crisis",
        shake: true,
        text: "A chunk of Ural river slush has suddenly clogged the cold-water tap feeding our Liebig condenser! Boiling ninety-six-proof botanical vapor is surging upward—if the ground-glass stopper blows, the entire monastery will smell like a pine-scented tavern before evening inspection!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Cool Under Pressure",
        text: "\"Pinch the Bunsen gas hose to quarter-flame and move fast—we have twenty seconds before that stopper launches!\""
      }
    ],
    choicePrompt: "DISTILLATION PRESSURE SPIKE — How do you save the 'Dew of the Proletariat'?",
    choices: [
      {
        label: "❄️ Pack snow from the window ledge around the condenser with Darya while cutting it to smooth 45% Poltava *horilka* strength!",
        tag: "+20 Rubles | Troops +18 | Suspicion +3% | Darya +10💗",
        effects: { rubles: 20, battalion: 18, suspicion: 3, affection: { darya: 10 } },
        next: "quest_spirit_darya"
      },
      {
        label: "🎖️ Re-route liquid-nitrogen boil-off from the Bimba cryostat for ultra-pure freeze-polishing—and join Chumak's barracks toast!",
        tag: "+20 Rubles | Troops +22 | Suspicion +5% | Darya +5💗",
        effects: { rubles: 20, battalion: 22, suspicion: 5, affection: { darya: 5 } },
        next: "quest_spirit_battalion"
      },
      {
        label: "🍊 Bottle a spiced 'Medicinal Citrus Elixir' label for the clinic shelf so even NKVD inspectors overlook the spare flasks!",
        tag: "+23 Rubles | Troops +18 | Suspicion +1% | Darya +6💗",
        effects: { rubles: 23, battalion: 18, suspicion: 1, affection: { darya: 6 } },
        next: "quest_spirit_stealth"
      }
    ]
  },

  quest_spirit_darya: {
    bg: "lab",
    music: "comedy",
    lines: [
      {
        stage: {
          left: null,
          center: { char: "darya", mood: "Snow-Packing Champ", emote: "❄️" },
          right: { char: "taras", mood: "Filling Canteens", emote: "🥃" }
        },
        text: "Darya wrenches open the frozen casement with one tug, scoops an armful of powder snow into a copper trough, and cradles it around the Pyrex coil while my hands steady hers over the glass joints. Within seconds, vapor condenses into a cool emerald-tinted stream."
      },
      {
        speaker: "bolbochan",
        protagMood: "Scientific Sommelier",
        text: "\"Diluted with boiled snowmelt and three drops of pharmaceutical glycerin to forty-five degrees proof. Smooth as velvet, zero headache. Clink beakers with your chemist, Sergeant Gromova.\""
      },
      {
        sfx: "heart",
        stage: {
          center: { char: "darya", mood: "Warm Glow", emote: "💗" }
        },
        text: "We tap fifty-milliliter Pyrex beakers. Darya downs hers cleanly, exhales a contented pine-and-tangerine sigh, and grins with rosy cheeks."
      },
      {
        speaker: "darya",
        text: "\"Whoa... Smooth enough to make an artillery mule weep! My hands aren't even cold from the snow anymore!\""
      },
      {
        speaker: "taras",
        text: "\"Masterpiece, Petro! Twenty rubles cash on the bench, and six full aluminum canteens headed to the guardhouse!\""
      },
      {
        speaker: "darya",
        text: "\"And remember, Professor—if any Moscow goon ever lays a finger on you, he answers to three hundred bayonets of the 312th!\""
      }
    ],
    next: "week_after_quest"
  },

  quest_spirit_battalion: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "taras", mood: "Raising Faceted Glass", emote: "🕯️" },
          center: null,
          right: { char: "darya", mood: "Standing Proud", emote: "🫡" }
        },
        text: "Chilled through a copper loop over our liquid-nitrogen Dewar, six liters of diamond-pure botanical spirit emerge without a single stray vapor leak. An hour later around the 312th Battalion stove, veteran riflemen lay slices of dark rye bread across faceted tumblers."
      },
      {
        speaker: "taras",
        text: "\"Silence in the squadbay, lads. First glass isn't drunk with cheers—it's for the boys in black homespun coats left along the Dnipro banks.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Solemn Tribute",
        text: "\"And for every family waiting for word from the river. *Vichnaya pamyat*—eternal memory.\""
      },
      {
        text: "Thirty grizzled veterans drink in silent unison. Afterward, Starshina Chumak clasps my shoulder with an iron grip and slips the battalion's twenty-ruble stipend into my breast pocket."
      },
      {
        speaker: "darya",
        text: "\"You're officially blood-kin to the 312th now, Petro. Not a sentry on these walls wouldn't march through fire for you.\""
      },
      {
        protagMood: "Brotherhood Forged",
        text: "Walking back across the snowy courtyard, every guard in the watchtowers snaps a crisp front-line salute."
      }
    ],
    next: "week_after_quest"
  },

  quest_spirit_stealth: {
    bg: "lab",
    music: "comedy",
    lines: [
      {
        sfx: "stamp",
        stage: {
          left: { char: "taras", mood: "Winking Approval", emote: "😉" },
          center: null,
          right: { char: "darya", mood: "Pasting Latin Labels", emote: "🏷️" }
        },
        text: "After stabilizing the condenser with crushed window-icicles, I type impeccable Latin apothecary labels reading **'TINCTURA PINUS URALENSIS — ANTI-SCURVY GARRISON PROPHYLAXIS'** across twelve amber reagent bottles."
      },
      {
        speaker: "bolbochan",
        protagMood: "Deadpan Pharmacist",
        text: "\"Dosage: fifty milliliters orally following sub-zero sentry duty. Contraindicated for NKVD informants.\""
      },
      {
        speaker: "darya",
        text: "\"Bahaha! Even if Major Voronova inspects the guardroom cabinet, she'll commend us for vitamin C compliance!\""
      },
      {
        speaker: "taras",
        text: "\"Pure genius! Now we can march six liters right past the checkpoint gate as 'scurvy medicine'! Twenty-three rubles for your trouble, Professor, including three extra from the battalion medic!\""
      },
      {
        speaker: "darya",
        sfx: "heart",
        text: "\"Save a couple of those rubles for tomorrow's town pass, Professor Mustache~.\""
      },
      {
        protagMood: "Licensed Apothecary",
        text: "The 312th Battalion marches off fortified against scurvy, frostbite, and tyranny alike."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // QUEST 8: THE GREAT OFFICERS' BATHHOUSE FREEZE
  // =========================================================================
  quest_pipes: {
    bg: "boiler",
    music: "crisis",
    clearStage: true,
    lines: [
      {
        protagMood: "Subterranean Plumber",
        protagEmote: "🔧",
        shake: true,
        text: "WHOOOOSH-CRACK! At minus thirty-four Celsius, a seventeenth-century cast-iron steam header beneath the Officers' & Specialists' *Banya* bathhouse has split along its flange, turning the sub-corridor into a blinding geyser of scalding steam and instant stalactites!"
      },
      {
        stage: {
          left: { char: "klava", mood: "Goggles & Pipe Wrench", emote: "🔧" },
          center: { char: "valeria", mood: "Shivering in Greatcoat!", emote: "🥶" },
          right: { char: "darya", mood: "Holding Lead Collar", emote: "💪" }
        },
        speaker: "valeria",
        text: "\"THIS IS AN UNMITIGATED DISASTER! Saturday evening is Women's Bathhouse Shift, the staff wing radiators are dropping ten degrees an hour, and the civilian plumber fainted when he saw the crawlspace! Fix it, Bolbochan, and I will strike eight whole points of suspicion off your file!\""
      },
      {
        speaker: "klava",
        text: "\"Bad news, Major: the ruptured T-junction sits twelve meters down the old monastery ossuary conduit—stone arch is barely a meter high, slick with ice at one end and billowing live steam at the other!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Thermodynamic Problem-Solver",
        text: "\"Wait—don't shut the main boiler fire down completely! If static water sits in the upper return pipes at minus thirty-four while we wrench on the flange, every radiator in the Combine will freeze solid and burst within twenty minutes.\""
      },
      {
        speaker: "darya",
        stage: {
          right: { char: "darya", mood: "Flexing Ready", emote: "🔥" }
        },
        text: "\"Then how do we clamp a live steam line without getting parboiled like pelmeni, Professor Mustache?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Bernoulli Strategist",
        protagEmote: "💡",
        text: "\"Venturi ejector physics! If we crack the sub-basement blowdown valve at a calculated angle, the high-velocity draft will suck the scalding steam plume *away* from the split junction into the drain culvert—creating a negative-pressure pocket just long enough to bolt on a copper-asbestos patch collar!\""
      },
      {
        speaker: "valeria",
        text: "\"Plus eighteen rubles cash from the garrison emergency repair fund if my bathwater is hot by 19:00! Crawl, physicists, crawl!\""
      },
      {
        music: "comedy",
        clearStage: true,
        stage: {
          left: { char: "klava", mood: "Squeezing Into Tunnel", emote: "😉" },
          right: { char: "darya", mood: "Crawling Behind You", emote: "😳" }
        },
        text: "Five minutes later, Klava, Darya, and I are wedged shoulder-to-hip inside the narrow medieval stone conduit—flashlight beams bouncing off frosted granite while my Venturi bypass roars like a caged dragon two feet ahead."
      },
      {
        speaker: "klava",
        text: "\"My, my, Professor~ Three of us packed tighter than Riga sardines in a dark monastery tunnel, and steam fogging up your noble brow... Watch where you brace that wrench elbow, or buy me dinner on Sunday first!\""
      },
      {
        speaker: "darya",
        text: "\"Quit teasing him in a three-foot pipe, Klava, my shoulders barely fit between these stones! Petro—I've got the split iron main pinched shut with chain-tongs, but the bolt holes are off by four millimeters from thermal contraction!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Tunnel Commander",
        text: "\"Hold that grip ten seconds longer—Klava's benzine blowtorch is glowing cherry-red, and our Venturi pocket won't hold forever!\""
      },
      {
        text: "Water droplets hiss on hot copper inches from our noses. One decisive thermodynamic play saves the bathhouse!"
      }
    ],
    choicePrompt: "TIGHT CONDUIT CLIMAX — How do you seal the burst bathhouse main?",
    choices: [
      {
        label: "🔧 Use thermal-expansion shrink-fitting with Klava—heating the collar with her torch so it locks airtight as it cools!",
        tag: "+18 Rubles | Suspicion -8% | Klava +10💗 | Darya +4💗",
        effects: { rubles: 18, suspicion: -8, affection: { klava: 10, darya: 4 } },
        next: "quest_pipes_klava"
      },
      {
        label: "💪 Brace chest-to-back with Darya on a double leverage bar to align the iron main by pure physics & muscle!",
        tag: "+18 Rubles | Suspicion -8% | Darya +10💗 | Klava +4💗",
        effects: { rubles: 18, suspicion: -8, affection: { darya: 10, klava: 4 } },
        next: "quest_pipes_darya"
      },
      {
        label: "♨️ Install a bonus heat-exchanger tap while sealing the flange—giving the prisoners' barracks free hot water too!",
        tag: "+20 Rubles | Suspicion -9% | Klava +6💗 | Darya +6💗 | Troops +6",
        effects: { rubles: 20, suspicion: -9, affection: { klava: 6, darya: 6 }, battalion: 6 },
        next: "quest_pipes_bonus"
      }
    ]
  },

  quest_pipes_klava: {
    bg: "boiler",
    music: "jazz",
    lines: [
      {
        stage: {
          left: { char: "klava", mood: "Smoky Grin", emote: "🔥" },
          center: null,
          right: { char: "darya", mood: "Torquing Final Nut", emote: "👍" }
        },
        text: "Working nose-to-nose with Klava in the glowing amber mist, I guide her benzine blowtorch evenly around the brass-copper sleeve until thermal expansion opens those exact four millimeters—sliding the bolts home before quenching it with a snowball so the collar shrinks tighter than a weld!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Satisfied Engineer",
        text: "\"Coefficient of linear expansion of copper: seventeen-point-seven parts per million per Kelvin. Zero leaks at six atmospheres!\""
      },
      {
        sfx: "heart",
        speaker: "klava",
        stage: {
          left: { char: "klava", mood: "Wiping Soot Off Your Cheek", emote: "💗" }
        },
        text: "\"Hot metal and cool physics—you really know how to handle pressure, Petro. Oh, and since we saved the banya, first private birch-whisk steam voucher goes to the repair crew~.\""
      },
      {
        speaker: "darya",
        text: "\"Let's crawl backward out of this stone sausage tube before we get stuck till spring!\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Clutching Bath Towel", emote: "😌" }
        },
        text: "\"Radiators are singing at seventy degrees! Eighteen rubles authorized from garrison maintenance, Bolbochan, and your security file looks considerably cleaner!\""
      },
      {
        protagMood: "Clean & Paid",
        text: "Washed up with hot birch-scented water and eighteen crisp rubles richer, Saturday evening ends in steamy triumph."
      }
    ],
    next: "week_after_quest"
  },

  quest_pipes_darya: {
    bg: "boiler",
    music: "comedy",
    lines: [
      {
        shake: true,
        stage: {
          left: { char: "klava", mood: "Cheering Referee", emote: "👏" },
          center: null,
          right: { char: "darya", mood: "Flushed Powerhouse!", emote: "😳" }
        },
        text: "Wedging an iron pry-bar against the granite arch for five-to-one mechanical advantage, I brace my chest directly behind Darya's warm shoulders. Together we heave—groaning cast iron yields four millimeters with a metallic *thunk*, and Klava spins all six flange nuts home!"
      },
      {
        sfx: "heart",
        speaker: "darya",
        text: "\"W-whew! Warn a girl before you lean in that close in a warm steam tunnel, Professor Mustache—my heart's pounding louder than Boiler Two!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentleman Mechanic",
        text: "\"Pure teamwork, Sergeant Gromova—nobody else in the Urals could have held that iron main steady against six atmospheres.\""
      },
      {
        speaker: "klava",
        text: "\"Hurry out, lovebirds—the banya stones are sizzling and Major Voronova is already waving our eighteen-ruble pay voucher!\""
      },
      {
        speaker: "darya",
        stage: {
          right: { char: "darya", mood: "Shy Grin", emote: "💗" }
        },
        text: "\"Save me a mug of cold kvass after the steam room, Petro!\""
      },
      {
        protagMood: "Hero of the Banya",
        text: "We scramble out smeared with honest soot, greeted by roaring radiators, lower NKVD suspicion, and eighteen crisp rubles."
      }
    ],
    next: "week_after_quest"
  },

  quest_pipes_bonus: {
    bg: "boiler",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "klava", mood: "Impressed Whistle", emote: "💰" },
          center: { char: "valeria", mood: "Signing Voucher", emote: "📋" },
          right: { char: "darya", mood: "Thumbs Up", emote: "💪" }
        },
        text: "Not content with a mere patch, I slip a pre-threaded copper T-coil onto the bleed return—restoring scalding steam to the Officers' Bathhouse *and* sneaking constant hot wash-water into the prisoner dormitory and 312th guardroom!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Subversive Humanitarian",
        text: "\"Waste condensate heat recovery, Comrade Major—reduces coal consumption by four percent while preventing typhus in the barracks.\""
      },
      {
        speaker: "valeria",
        text: "\"Hmph. Efficient and hygienic. I am deducting nine points of suspicion from your ledger and approving a twenty-ruble master-fitter bonus!\""
      },
      {
        speaker: "klava",
        text: "\"Hot shaving water for four hundred men without dropping pressure a single atmosphere—you're a saint in a lab coat, Petro!\""
      },
      {
        speaker: "darya",
        text: "\"The 312th boys are cheering at the wash-troughs already!\""
      },
      {
        protagMood: "Thermodynamic Robin Hood",
        text: "Suspicion plunges, the entire Combine thaws out in blissful steam, and Sunday's pockets jingle with twenty rubles."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // QUEST 9: AMATEUR DRAMATICS AT THE DOM KULTURY
  // =========================================================================
  quest_play: {
    bg: "cinema",
    music: "comedy",
    clearStage: true,
    note: "closed_towns",
    lines: [
      {
        protagMood: "Reluctant Stage Director",
        protagEmote: "🎭",
        text: "Saturday afternoon inside the red-velvet auditorium of Zarechny-404's neoclassical **Dom Kultury** (Palace of Culture). Moscow's Political Enlightenment Directorate has decreed that our secret town must perform an 'Ideologically Uplifting Scientific Pageant' for three hundred workers and guards!"
      },
      {
        stage: {
          left: { char: "ostap", mood: "Berezil Theatre Spark", emote: "🎭" },
          center: { char: "marta", mood: "Wiring Tesla Props!", emote: "⚡" },
          right: { char: "darya", mood: "Cardboard Tractor!", emote: "🚜" }
        },
        text: "Naturally, putting Prof. Ostap—a veteran friend of avant-garde genius Les Kurbas—in charge of a propaganda skit has produced something wildly dangerous and unspeakably hilarious."
      },
      {
        speaker: "ostap",
        text: "\"Officially, our play is titled **'COMRADE ATOM SMASHES BARON ENTROPY!'** On the surface, pure Socialist Realism. Between the lines, Baron Entropy recites word-for-word pompous speeches stolen from Moscow Academy bureaucrats!\""
      },
      {
        speaker: "darya",
        text: "\"And check out my costume, Petro! They cast me as **Heroic Stakhanovite Tractor KTZ-7**! When Baron Entropy gloats, I march across stage carrying two real tractor wheels and flex until my silver-painted cardboard fenders pop!\""
      },
      {
        speaker: "marta",
        text: "\"UND WHEN HERR BOLBOCHAN RAISES THE SWORD OF DIALECTICAL THERMODYNAMICS, my hidden Van de Graaff generator fires three-foot harmless violet arcs into the ceiling chandelier! WAGNER MEETS TESLA!\""
      },
      {
        music: "crisis",
        shake: true,
        stage: {
          left: { char: "klava", mood: "Selling Program Tickets", emote: "🎟️" },
          center: { char: "valeria", mood: "Backstage Inspection", emote: "📋" },
          right: { char: "sofiya", mood: "Holding Honey Tea", emote: "🍵" }
        },
        text: "Five minutes to curtain! Suddenly, the town telegraph operator playing our female lead—*The Radiant Muse of Soviet Electrification*—drinks ice-cold seltzer backstage and loses her voice to a raspy squeak!"
      },
      {
        speaker: "klava",
        text: "\"Uh-oh! Three hundred seats sold at sixteen rubles' buffet-and-program profit for the stage crew, garrison brass in Row One, and zero leading lady! Sofiya's running the prompt book, Marta's on the lightning switch, Darya's bolted inside a tractor—\""
      },
      {
        text: "Slowly, six pairs of eyes turn toward the one woman standing backstage in crisp boots with impeccable diction: **Major Valeria Voronova**."
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Backing Toward Exit!", emote: "😳" }
        },
        text: "\"NO! ABSOLUTELY NOT! I am the NKVD Chief of State Security, NOT a shimmering tinsel fairy in a cardboard star crown! Do not bring that silver curtain drape near me, Vyshnevska—BOLBOCHAN, ORDER THEM TO STOP!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Silver-Tongued Producer",
        text: "\"Alas, Comrade Major—canceling an Enlightenment Pageant before three hundred workers constitutes 'Cultural Defeatism.' Whereas stepping onstage opposite Baron Entropy—played by yours truly in a monocle and cape—fulfills Moscow's directive heroically!\""
      },
      {
        speaker: "sofiya",
        text: "\"Hold still just one second, Comrade Major—this silver foil star looks lovely against your silver-blonde braids, and I'll whisper every line from the prompt box!\""
      },
      {
        music: "comedy",
        text: "Half-bullied by patriotism and draped in glittering aluminum-foil garlands over her uniform tunic, a beet-red Valeria gets pushed into the spotlight opposite me just as the velvet curtain rises!"
      }
    ],
    choicePrompt: "LIVE ON STAGE AT THE DOM KULTURY — How do you steer Act III's grand finale?",
    choices: [
      {
        label: "💘 Improvise a sweeping poetic duet with 'Muse Valeria'—turning stiff propaganda lines into a breathtaking romantic confession!",
        tag: "+16 Rubles | Valeria +11💗 | Sofiya +4💗 | Suspicion -4%",
        effects: { rubles: 16, affection: { valeria: 11, sofiya: 4 }, suspicion: -4 },
        next: "quest_play_valeria"
      },
      {
        label: "⚡ Cue Marta's maximum Tesla lightning & Darya's Heroic Tractor bench-press for a roaring avant-garde spectacle!",
        tag: "+16 Rubles | Marta +8💗 | Darya +8💗 | Bimba +3%",
        effects: { rubles: 16, affection: { marta: 8, darya: 8 }, bimba: 3 },
        next: "quest_play_spectacle"
      },
      {
        label: "🎭 Deliver Ostap's razor-sharp Kurbas satire as 'Baron Entropy'—making the whole town laugh at pompous Moscow careerists!",
        tag: "+19 Rubles | Samizdat +2 | Klava +6💗 | Sofiya +6💗 | Valeria +4💗",
        effects: { rubles: 19, samizdat: 2, affection: { klava: 6, sofiya: 6, valeria: 4 } },
        next: "quest_play_satire"
      }
    ]
  },

  quest_play_valeria: {
    bg: "cinema",
    music: "tango",
    lines: [
      {
        stage: {
          left: { char: "sofiya", mood: "Whispering Prompts", emote: "🌸" },
          center: { char: "valeria", mood: "Tinsel Crown Blush!", emote: "😳" },
          right: null
        },
        text: "When Valeria freezes under the footlights, I sweep my cardboard cape aside, take her gloved hand gently in mine, and improvise blank-verse lines praising a fiercely guarded heart that hides spring blossoms beneath winter iron."
      },
      {
        sfx: "heart",
        text: "Remembering all those confiscated French novels in her desk drawer, Valeria's stage fright melts into astonishing dramatic fire—her clear alto ringing to the balcony as she 'vanquishes' Baron Entropy while never letting go of my fingers!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Stage Whisper",
        text: "\"*(Bowing over her hand)* Brava, Radiant Muse. Sarah Bernhardt herself never commanded a spotlight half so fiercely.\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Dazed by Applause!", emote: "💗" }
        },
        text: "\"*(Whispering through roses)* T-they're throwing paper carnations at us, Petro! Three curtain calls! Never mention this aluminum crown again... though you make a dangerously handsome villain.\""
      },
      {
        speaker: "klava",
        stage: {
          right: { char: "klava", mood: "Jingling Cash Box", emote: "💰" }
        },
        text: "\"Sold every program in the lobby! Sixteen rubles split for our leading man!\""
      },
      {
        protagMood: "Toast of Zarechny-404",
        text: "Valeria tucks one crumpled paper carnation secretly inside her coat pocket as the whole Dom Kultury cheers."
      }
    ],
    next: "week_after_quest"
  },

  quest_play_spectacle: {
    bg: "cinema",
    music: "comedy",
    lines: [
      {
        flash: "rgba(56, 217, 245, 0.7)",
        shake: true,
        stage: {
          left: { char: "marta", mood: "Cackling Lightning!", emote: "⚡" },
          center: null,
          right: { char: "darya", mood: "Overhead-Pressing Props!", emote: "💪" }
        },
        text: "On my cue, Marta cranks the Van de Graaff sphere to dazzling corona ribbons that make every hair in Row One stand upright, while Darya marches center-stage chanting *'CHUGGA-CHUGGA FIVE-YEAR PLAN!'* and overhead-presses Baron Entropy's papier-mâché throne—with me still sitting on it!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Airborne Aristocrat",
        text: "\"Behold! Even Baron Entropy must bow before electrostatic resonance and unstoppable agricultural horsepower!\""
      },
      {
        speaker: "darya",
        text: "\"WOOHOO! Look at the 312th boys stamping the floorboards! You weigh nothing at all, Professor Mustache!\""
      },
      {
        speaker: "marta",
        sfx: "heart",
        text: "\"ART! SCIENCE! MEGAVOLTS! Plus testing that spark-gap in humid theater air solved our secondary coil arcing problem!\""
      },
      {
        speaker: "valeria",
        stage: {
          center: { char: "valeria", mood: "Relieved Applause", emote: "😅" }
        },
        text: "\"Thank heavens the tractor stole the scene before I had to sing a solo! Take your sixteen-ruble stage stipend, Bolbochan!\""
      },
      {
        protagMood: "Avant-Garde Triumph",
        text: "Three curtain calls, three percent cleaner Bimba coils, and sixteen rubles richer—Saturday night theatre at its peak!"
      }
    ],
    next: "week_after_quest"
  },

  quest_play_satire: {
    bg: "cinema",
    music: "jazz",
    lines: [
      {
        stage: {
          left: { char: "ostap", mood: "Wiping Joyful Tear", emote: "🎭" },
          center: { char: "klava", mood: "Counting Encore Tips", emote: "💰" },
          right: { char: "sofiya", mood: "Warm Applause", emote: "🌸" }
        },
        text: "Twirling my monocle with Berezil-school theatrical timing, I have 'Baron Entropy' demand credit for every equation written by his captives while confusing a volt with a turnip—sending every scientist and soldier in the hall into helpless, cathartic laughter!"
      },
      {
        speaker: "ostap",
        text: "\"Les Kurbas is smiling tonight, Petro. Three hundred people just laughed fear out of their lungs—and the censors had to clap because 'Baron Entropy' lost in the end!\""
      },
      {
        speaker: "sofiya",
        text: "\"Even Major Voronova had to bite her lip behind her silver fan to keep from laughing at your Moscow Academician impression!\""
      },
      {
        speaker: "klava",
        text: "\"And the town engineers bought out every souvenir script booklet at the cloakroom—nineteen rubles profit for our star villain!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Satirical Virtuoso",
        text: "\"When truth cannot wear street clothes, Prof. Ostap, dress it as comedy and hand it a monocle.\""
      },
      {
        text: "Stepping out into the snowy town square with nineteen crisp rubles, our whole cast glows with shared mischief."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // QUEST 10: SHEEPSKIN COATS AT THE MIDNIGHT SIDING
  // =========================================================================
  quest_coats: {
    bg: "courtyard",
    music: "tender",
    clearStage: true,
    note: ["holodomor_kyiv", "dnipro_blackcoats"],
    lines: [
      {
        protagMood: "Midnight Resolve",
        protagEmote: "🧥",
        text: "Saturday, 23:45 hours. Snowflakes sting like blown glass across Combine-404's outer rail spur. Beyond the barbed-wire switch gate sits a stalled red-timber freight echelon bound north toward Perm and the Pechora timber camps."
      },
      {
        stage: {
          left: { char: "taras", mood: "Grim Jaw", emote: "❄️" },
          right: { char: "darya", mood: "Carrying Heavy Bale", emote: "🧥" }
        },
        text: "Through the frosted air drifts the unmistakable, heart-wrenching sound of an old woman from Left-Bank Ukraine singing a lullaby to a shivering child behind barred boxcar slats."
      },
      {
        speaker: "taras",
        text: "\"Deportee transit—families from Chernihiv and Poltava villages accused of 'staying behind under occupation,' shipped east in autumn jackets while their sons bled on the Dnipro. Locomotive water tower froze at our siding till 02:00.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Haunted Memory",
        text: "\"Ten winters ago at Kyiv-Pasazhyrskyi station, I watched cordons turn back freezing villagers with empty hands... Never again while I draw breath, Starshina. Show me the manifest.\""
      },
      {
        speaker: "darya",
        text: "\"Look here, Petro: Supply Depot Three just received two hundred and forty sheepskin *bekesha* coats, felt *valenki* boots, and brick-tea crates—billed on a duplicate Sverdlovsk carbon sheet! Thirty coats don't officially exist yet if somebody rewrites the tare-weight math on the depot ledger!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Forger for Mercy",
        text: "\"Tare-weight reconciliation is elementary arithmetic: if two crates of damp canvas tarpaulins absorb eighteen percent Ural humidity, the gross railway axle-load matches to the kilogram even with thirty sheepskin coats and four sacks of hard sugar missing.\""
      },
      {
        speaker: "taras",
        text: "\"Signed with your Chief Specialist seal, no depot clerk will dare question a humidity equation. Let's move while the blizzard masks the fence.\""
      },
      {
        music: "crisis",
        text: "Crunching quietly through waist-deep snowdrifts behind the coal tender, Darya hauls two massive canvas bales on her broad shoulders while Taras distracts the drowsy convoy sentry at the caboose braziers with strong Poltava *makhorka* tobacco."
      },
      {
        text: "Through the iron-grated high window of Boxcar Seven, pale frostbitten hands reach out in stunned disbelief as we pass thick sheepskin coats, toddler-sized felt boots, hard sugar lumps, and hot bricks wrapped in wool up through the slot."
      },
      {
        speaker: "bolbochan",
        protagMood: "Whispering in Ukrainian",
        text: "\"*(Softly)* Тримайтеся, рідні. Distribute the felt boots to the children first, and burn the canvas tags in your stove.\""
      },
      {
        speaker: "darya",
        stage: {
          right: { char: "darya", mood: "Fierce Compassion", emote: "💧" }
        },
        text: "\"*(Whispering)* Take this big sheepskin too, *babusiu*—wrap the little girl double... Uh-oh. Petro, freeze! Searchlight sweeping down the track from Watchtower Two, and the stationmaster's dog just barked!\""
      },
      {
        text: "The blinding white carbon-arc beam slices across the boxcar roofs, ten seconds from illuminating our bootprints in the fresh snow!"
      }
    ],
    choicePrompt: "SEARCHLIGHT SWEEPING THE SIDING — How do you cover the coat drop?",
    choices: [
      {
        label: "💪 Let Darya sweep you under the locomotive cowcatcher shadow while brushing out your bootprints with a pine bough!",
        tag: "+8 Rubles | Samizdat +3 | Troops +15 | Darya +11💗",
        effects: { rubles: 8, samizdat: 3, battalion: 15, affection: { darya: 11 } },
        next: "quest_coats_darya"
      },
      {
        label: "📋 Step boldly into the light holding depot clipboards—ordering the tower sentry to 'guard your axle-load inspection'!",
        tag: "+8 Rubles | Samizdat +3 | Troops +16 | Suspicion -3% | Darya +6💗",
        effects: { rubles: 8, samizdat: 3, battalion: 16, suspicion: -3, affection: { darya: 6 } },
        next: "quest_coats_bluff"
      },
      {
        label: "🕯️ Slip a pencil, paper, and hidden rail-route note into the last coat pocket so families can mail word back to Ukraine!",
        tag: "+10 Rubles | Samizdat +5 | Troops +15 | Suspicion +2% | Darya +7💗",
        effects: { rubles: 10, samizdat: 5, battalion: 15, suspicion: 2, affection: { darya: 7 } },
        next: "quest_coats_letters"
      }
    ]
  },

  quest_coats_darya: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        stage: {
          left: null,
          center: { char: "darya", mood: "Shielding You Close", emote: "💗" },
          right: null
        },
        text: "Effortlessly hooking one muscular arm around my waist, Darya vaults us both beneath the shadowed iron skirt of the hissing tender, sweeping snow smoothly over our trail with a fallen spruce branch as the white searchlight beam glides harmlessly past."
      },
      {
        sfx: "heart",
        text: "Pressed chest-to-chest in the warm steam mist beneath the locomotive, Darya lets out a shaky breath, her wool collar tickling my cheek."
      },
      {
        speaker: "darya",
        text: "\"...You didn't hesitate one second to risk your neck for strangers, Petro. Most educated big-shots wouldn't look twice at a boxcar.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Steadiness",
        text: "\"Neither did you, Dasha. Though next time you carry ninety kilograms of sheepskin through waist-deep snow, let me take at least half.\""
      },
      {
        speaker: "darya",
        text: "\"Hah! Over my dead body, Professor—just keep those ears of yours warm for tomorrow!\""
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: "Quiet Nod", emote: "🫡" }
        },
        text: "\"Train's whistling out—thirty souls warm till spring, and the civilian brakeman pressed eight rubles from the railwaymen's mutual aid tin into my glove for you, Professor. Let's get inside.\""
      }
    ],
    next: "week_after_quest"
  },

  quest_coats_bluff: {
    bg: "courtyard",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "taras", mood: "Snapping to Attention!", emote: "🫡" },
          center: null,
          right: { char: "darya", mood: "Holding Lantern", emote: "🔦" }
        },
        text: "Adjusting my frost-rimmed collar with aristocratic irritation, I step directly into the searchlight beam, shielding my eyes and barking upward in my sharpest Chief Specialist baritone."
      },
      {
        speaker: "bolbochan",
        protagMood: "Imperious Inspector",
        text: "\"TOWER TWO! Dip that arc-lamp three degrees left so I can read Coupling Pin Seven before this rolling stock delays Combine-404's priority coal spur!\""
      },
      {
        text: "Apologizing profusely over the field megaphone, the tower sentry holds the spotlight steady for us—lighting our safe walk right back through the monastery gate!"
      },
      {
        speaker: "darya",
        text: "\"*(Stifling a laugh)* You just ordered an NKVD watchtower to hold your flashlight while thirty stolen coats rolled out of the yard! Unbelievable!\""
      },
      {
        speaker: "taras",
        text: "\"Pure Colonel Bolbochan nerve! Plus the civilian locomotive engineer slipped eight rubles into my mitten for helping unfreeze his tender valve!\""
      },
      {
        protagMood: "Conscience Clear",
        text: "Watching the red tail-lantern vanish safely into the snowy pines, we return to warm barracks unspotted."
      }
    ],
    next: "week_after_quest"
  },

  quest_coats_letters: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "taras", mood: "Wiping Frosty Mustache", emote: "🕯️" },
          center: null,
          right: { char: "darya", mood: "Warm Smile", emote: "💗" }
        },
        text: "Seconds before ducking behind the coal bank, I tuck pre-stamped Sverdlovsk postcards, a stub of graphite, and railway junction names into the elder's sheepskin pocket—allowing thirty vanished families to send word home that they are still alive."
      },
      {
        text: "From behind the frosted iron grate comes a whispered blessing from Chernihiv: *'May God shield your head, son of Kyiv.'*"
      },
      {
        speaker: "taras",
        text: "\"And look here—the sympathetic locomotive fireman saw what we did from his cab and tossed down ten rubles from the railway brotherhood fund to cover our depot ink and risk.\""
      },
      {
        speaker: "darya",
        sfx: "heart",
        text: "\"Come on, Petro—your eyelashes are frosted white. I'm marching you straight to the barracks stove for hot tea!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Peace",
        text: "\"Godspeed through the snow, friends. May every train one day run south toward home.\""
      },
      {
        text: "Ten rubles in pocket and thirty lives warmed against the northern dark, we slip back inside before the clock strikes two."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // QUEST 11: THE ZARECHNY-404 BAKERY YEAST EMERGENCY
  // =========================================================================
  quest_bakery: {
    bg: "kitchen",
    music: "comedy",
    clearStage: true,
    note: "closed_towns",
    lines: [
      {
        protagMood: "Fermentation Rescuer",
        protagEmote: "🥖",
        text: "Saturday afternoon in Closed Town Zarechny-404's Municipal Bakery No. 1—housed in a tile-lined brick hall identical to our monastery bakehouse. Tomorrow is Sunday market day, when every engineer, guard, and sweetheart lines up for hot poppy-seed *bulochki* buns."
      },
      {
        text: "There is only one problem: the night stoker fell asleep, the proofing room dropped to minus twelve, and the town's entire **mother-yeast starter vat looks like a lifeless slab of gray permafrost**!"
      },
      {
        stage: {
          left: { char: "darya", mood: "Flour Apron Rolled Up!", emote: "💪" },
          right: { char: "sofiya", mood: "Inspecting Microscope", emote: "🔬" }
        },
        speaker: "sofiya",
        text: "\"Good news first, Petro! *Saccharomyces cerevisiae* doesn't all die at minus twelve—about twelve percent of the yeast cells formed protective trehalose spores! If we wake them in a thirty-two-degree maltose bath buffered with potassium phosphate and trace dried-raisin wild yeast, exponential budding will double the colony every ninety minutes!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Biochemical Optimist",
        text: "\"Logarithmic microbiology saves Sunday breakfast! What is the bad news, Dr. Vyshnevska?\""
      },
      {
        shake: true,
        speaker: "darya",
        text: "\"The bad news is the electric dough-hook gearbox snapped trying to turn half-frozen flour paste—leaving **eighty kilograms of stiff sweet-bun dough** sitting in the oak trough needing forty minutes of high-energy mechanical gluten development by hand!\""
      },
      {
        text: "The elderly master baker wrings his cap, promising twenty-two crisp rubles and the first basket of hot glazed buns out of the oven if Combine-404's finest can prevent a Sunday morning bun riot."
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "darya", mood: "Cracking Knuckles!", emote: "🔥" }
        },
        text: "\"Step aside, citizens! Eighty kilos of stubborn dough? I wrestled mud-stuck ZIS-5 ammunition trucks out of ruts that fought harder than wheat! Watch the 312th Battalion Heavy Kneading Technique!\""
      },
      {
        text: "Plunging both bare, muscular arms elbow-deep into the colossal white mound, Darya lifts, folds, and slams eighty kilograms of elastic dough against the oak trough with rhythmic *WHUMP-THUD* shockwaves that rattle flour dust off the rafters!"
      },
      {
        speaker: "sofiya",
        stage: {
          right: { char: "sofiya", mood: "Preparing Poppy Glaze", emote: "🌸" }
        },
        text: "\"Incredible! She's generating measurable thermal friction right inside the dough mass—raising it toward twenty-eight degrees! Petro, my resurrected yeast culture is foaming over the beaker rim—help us merge chemistry and horsepower!\""
      },
      {
        speaker: "darya",
        text: "\"Whew! Even my shoulders are warming up—pour that bubbly science Potion right down the middle, Professor!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Master Baker-Physicist",
        text: "\"Careful—too much kinetic shear tears the gluten matrix, while uneven heat kills the bloom. Time to turn this bakery into a precision Ukrainian patisserie!\""
      },
      {
        text: "Golden butter melts in copper pans while sweet yeast perfume begins to conquer the winter chill."
      }
    ],
    choicePrompt: "THE GREAT SUNDAY BUN RESCUE — Where do you lend your hands?",
    choices: [
      {
        label: "💪 Knead shoulder-to-shoulder with Darya—braiding giant Ukrainian *kalach* rings while matching her powerhouse rhythm!",
        tag: "+22 Rubles | Darya +11💗 | Sofiya +7💗",
        effects: { rubles: 22, affection: { darya: 11, sofiya: 7 } },
        next: "quest_bakery_darya"
      },
      {
        label: "🌸 Whisk vanilla-sugar glaze & honeyed poppy-seed filling beside Sofiya while monitoring exact proofing thermodynamics!",
        tag: "+22 Rubles | Sofiya +11💗 | Darya +7💗",
        effects: { rubles: 22, affection: { sofiya: 11, darya: 7 } },
        next: "quest_bakery_sofiya"
      },
      {
        label: "🥖 Repair the planetary dough-mixer's sheared shear-pin AND bake cinnamon *plyushki* hearts—bonus output for the whole town!",
        tag: "+26 Rubles | Darya +8💗 | Sofiya +8💗 | Bimba +2%",
        effects: { rubles: 26, affection: { darya: 8, sofiya: 8 }, bimba: 2 },
        next: "quest_bakery_mixer"
      }
    ]
  },

  quest_bakery_darya: {
    bg: "kitchen",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "darya", mood: "Flour-Dusted Grin!", emote: "🥖" },
          center: null,
          right: { char: "sofiya", mood: "Brushing Egg Wash", emote: "✨" }
        },
        text: "Rolling up my shirtsleeves beside Darya at the oak trough, I fold Sofiya's foaming yeast starter smoothly into the warm, silky dough—teaching Darya how Kyiv bakers braid three-strand festival *kalach* loaves without tearing a single bubble."
      },
      {
        speaker: "bolbochan",
        protagMood: "Artisan Coach",
        text: "\"Gentle wrist turn on the third braid, Dasha—treat it like silk ribbon, not a Panzer turret.\""
      },
      {
        sfx: "heart",
        speaker: "darya",
        stage: {
          left: { char: "darya", mood: "Shy Dreamy Smile", emote: "💗" }
        },
        text: "\"Look how golden they puffed up in the brick oven, Petro... You know, when this war and all these barbed-wire fences are done, opening a real village bakery—just warm bread, no commissars, and somebody smart keeping the books—wouldn't be bad at all.\""
      },
      {
        speaker: "sofiya",
        text: "\"Four hundred pillowy *bulochki* saved! And you two both have matching white flour mustaches!\""
      },
      {
        speaker: "darya",
        text: "\"Hey—mine looks distinguished! And the master baker just counted twenty-two rubles plus three hot poppy-seed buns into our basket!\""
      },
      {
        protagMood: "Twenty-Two Rubles & Warm Bread",
        text: "Munching steaming *bulochki* in the snowy dusk, we head home flush with funds for Sunday."
      }
    ],
    next: "week_after_quest"
  },

  quest_bakery_sofiya: {
    bg: "kitchen",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "darya", mood: "Proudly Eating Bun", emote: "😋" },
          center: null,
          right: { char: "sofiya", mood: "Sweet Vanilla Glow", emote: "💗" }
        },
        text: "While Darya conquers the kneading trough in record time, Sofiya and I grind poppy seeds with warm milk and beet honey in a stone mortar, rigging steam pans inside the proofing cabinet to maintain thirty-one degrees at eighty percent humidity."
      },
      {
        sfx: "heart",
        text: "When the iron oven doors swing open at dusk, a golden wave of sweet vanilla and toasted poppy perfume fills the snowy street outside. Sofiya breaks a steaming heart-shaped bun in half and holds the warm crumb to my hand."
      },
      {
        speaker: "sofiya",
        text: "\"Light as cotton clouds, Petro. Sometimes saving Sunday morning bread feels infinitely nobler than splitting atoms.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Tender Smile",
        text: "\"Atoms power empires, Sofiya. Poppy-seed buns make life worth living inside them.\""
      },
      {
        speaker: "darya",
        text: "\"Amen to that! Master baker paid up twenty-two crisp rubles—and swore he's naming Sunday's Poppy Special after Dr. Vyshnevska!\""
      },
      {
        protagMood: "Twenty-Two Rubles Richer",
        text: "With twenty-two rubles tucked safely away, tomorrow's Sunday outing in Zarechny-404 smells sweet already."
      }
    ],
    next: "week_after_quest"
  },

  quest_bakery_mixer: {
    bg: "kitchen",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "darya", mood: "Holding Gearbox", emote: "🔧" },
          center: null,
          right: { char: "sofiya", mood: "Icing Cinnamon Hearts", emote: "🥐" }
        },
        text: "Filing down a spare steel carriage bolt to replace the dough-hook's sheared safety pin, I bring the roaring cast-iron planetary mixer back to life for Batch Two while Darya and Sofiya glaze two hundred extra sugar-crusted *plyushki* hearts!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Hero of Municipal Carbs",
        text: "\"Microbiology, rheology, and mechanical gear-train repair—all in service of a crusty golden crumb!\""
      },
      {
        speaker: "sofiya",
        text: "\"Six hundred buns rising on the cooling racks! Half of Zarechny-404 is already lining up outside sniffing the chimney!\""
      },
      {
        speaker: "darya",
        text: "\"And the bakery cooperative added four bonus rubles for fixing their mixer—twenty-six rubles cash on the barrel!\""
      },
      {
        sfx: "heart",
        text: "Both heroines tuck warm cinnamon buns into my coat pockets for the walk back to the monastery."
      },
      {
        protagMood: "Rich in Rubles & Pastry",
        text: "Twenty-six rubles richer, Sunday's town pass promises to be unforgettable."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // QUEST 12: SPLICING THE TOWN HOTEL SWITCHBOARD (MIN WEEK 10)
  // =========================================================================
  quest_wiretap: {
    bg: "boiler",
    music: "crisis",
    clearStage: true,
    lines: [
      {
        protagMood: "Counter-Intelligence Focus",
        protagEmote: "🎧",
        text: "Late winter, Week Ten+. Word has reached our underground circle that **Academician Arkady Krutov's Special Moscow Commission** has reserved the VIP third-floor suite at Zarechny-404's brick *Gostinitsa Severnaya* (Northern Hotel)—complete with a dedicated trunk line to Lubyanka!"
      },
      {
        stage: {
          center: { char: "klava", mood: "Coiling Copper Wire", emote: "🎧" }
        },
        text: "Down in the steam-distribution cellar connecting the monastery heating grid to the town square, Klava unfolds a stolen blueprint of the municipal telephone exchange."
      },
      {
        speaker: "klava",
        text: "\"Listen close, handsome. Every long-distance call from Suite 301 passes through Junction Box B-12 right behind the hotel coal cellar. If we splice a passive pickup onto Pair Seven, we'll hear every trap Moscow plans before Krutov even steps into your lab!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Circuit Tactician",
        text: "\"Hold on, Klava. NKVD high-security trunk lines run a continuous DC bridge-resistance monitor. If you clamp an ordinary tap directly onto stripped copper wires, the impedance drop trips an immediate 'LINE TAMPER' red lamp on the operator's board.\""
      },
      {
        speaker: "klava",
        stage: {
          center: { char: "klava", mood: "Arching Eyebrow", emote: "😉" }
        },
        text: "\"Which is why I brought Zarechny-404's handsomest physicist instead of a pair of wire-cutters! Plus, two nervous town factory directors who despise Moscow auditors pooled fifteen rubles to fund our 'preventative line maintenance.' Can you make our tap invisible?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Zero-Load Engineer",
        text: "\"Zero galvanic contact! We wrap a split toroidal permalloy core *around* the unstripped insulation of Pair Seven, coupled to a high-impedance cathode-follower pentode hidden inside a hollowed fire-alarm bell. Bridge resistance changes by zero-point-zero ohms.\""
      },
      {
        bg: "town",
        text: "Slipping into town on a Saturday utility repair pass disguised in soot-streaked canvas boiler overalls, Klava and I descend behind the hotel's snowy courtyard into the cramped switchboard cable vault."
      },
      {
        stage: {
          center: { char: "klava", mood: "Whispering Over Your Shoulder", emote: "🔦" }
        },
        speaker: "klava",
        text: "\"There's Lead Trunk Cable B-12—and look, Pair Seven has the red silk tracer thread just like my blueprint promised.\""
      },
      {
        text: "Halfway through clamping the permalloy ring over Pair Seven, static crackles in my high-impedance crystal earpiece: the night operator upstairs is running a live Moscow test-tone sweep *right now*, while heavy boots pause outside the cellar grate!"
      },
      {
        speaker: "klava",
        text: "\"*(Breathing warm against your ear)* Thirty seconds before the bridge pulse sweeps Pair Seven, Petro, and the hotel duty warden is checking padlock seals!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Jeweler's Nerves",
        text: "\"Hold the penlight steady on my screwdriver tip—not a single tremble!\""
      }
    ],
    choicePrompt: "LIVE MOSCOW LINE CHECK IN 30 SECONDS — Execute the Wiretap!",
    choices: [
      {
        label: "🎧 Balance the capacitive reactance bridge by ear while Klava oils and reseals the NKVD lead lock without a scratch!",
        tag: "+15 Rubles | Samizdat +3 | Suspicion -8% | Klava +11💗",
        effects: { rubles: 15, samizdat: 3, suspicion: -8, affection: { klava: 11 } },
        next: "quest_wiretap_ghost"
      },
      {
        label: "📼 Route the tap straight onto Klava's hidden boiler-room X-ray cutter so Krutov's own voice can be recorded on disc!",
        tag: "+15 Rubles | Samizdat +5 | Suspicion -6% | Klava +9💗",
        effects: { rubles: 15, samizdat: 5, suspicion: -6, affection: { klava: 9 } },
        next: "quest_wiretap_record"
      },
      {
        label: "⚡ Also cross-patch the informant tip-line to play harmless 50-hz hum—blinding Moscow's local snitches & earning bonus pay!",
        tag: "+20 Rubles | Samizdat +3 | Suspicion -10% | Klava +8💗",
        effects: { rubles: 20, samizdat: 3, suspicion: -10, affection: { klava: 8 } },
        next: "quest_wiretap_jam"
      }
    ]
  },

  quest_wiretap_ghost: {
    bg: "boiler",
    music: "jazz",
    lines: [
      {
        stage: {
          center: { char: "klava", mood: "Listening on Headphones", emote: "🎧" }
        },
        text: "Trimming a mica trimmer capacitor by a quarter-turn with steady fingers, I null out inductive loading to four decimal places just as the 1000-hertz Moscow test tone glides across Pair Seven—reporting 'LINE CLEAR' to Lubyanka while crystal-clear audio pipes down our unused steam-sensor wire!"
      },
      {
        text: "Outside the grate, Klava smoothly presses a heated signet die over the lead padlock seal so the warden sees an unbroken stamp and strolls past whistling."
      },
      {
        speaker: "bolbochan",
        protagMood: "Listening In",
        text: "\"Wait—listen on the return channel! A local clerk is reading off minor Combine infraction reports to Sverdlovsk's night desk.\""
      },
      {
        speaker: "klava",
        text: "\"Aha! Now I know exactly which courier pouch to swap at the post office tomorrow morning—goodbye, eight points of NKVD suspicion!\""
      },
      {
        sfx: "heart",
        speaker: "klava",
        stage: {
          center: { char: "klava", mood: "Adoring Smirk", emote: "💗" }
        },
        text: "\"Fifteen rubles in your pocket, darling—and when Moscow's VIP snake checks into Suite 301, we own every secret he whispers.\""
      },
      {
        protagMood: "Invisible Ears",
        text: "Back in our warm boiler speakeasy, the hidden monitor lamp glows emerald green—ready for whatever winter brings."
      }
    ],
    next: "week_after_quest"
  },

  quest_wiretap_record: {
    bg: "boiler",
    music: "jazz",
    lines: [
      {
        stage: {
          center: { char: "klava", mood: "Testing Sapphire Needle", emote: "💿" }
        },
        text: "Linking our invisible permalloy pickup down the steam conduit straight into Klava's record-cutting amplifier, we test the circuit on a scrap chest X-ray—capturing the hotel director complaining about Moscow bureaucrats in pristine fidelity!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Chessmaster Prepared",
        text: "\"Words spoken in secret vanish into air, Klava—unless a sapphire needle carves them onto cellulose at seventy-eight revolutions per minute.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        stage: {
          center: { char: "klava", mood: "Blowing Kiss", emote: "💗" }
        },
        text: "\"Ooh, blackmail on ribs—my absolute favorite musical genre! Plus intercepting the hotel security log lets me scrub six points of suspicion right off our backs!\""
      },
      {
        speaker: "klava",
        text: "\"Here's your fifteen-ruble split from the town directors, Professor. Spend it somewhere glamorous tomorrow!\""
      },
      {
        protagMood: "Checkmate Armed",
        text: "With five points of Samizdat intelligence banked and Suite 301 wired for sound, we vanish cleanly into the night."
      },
      {
        text: "Not a soul in Zarechny-404 suspects that the hotel's fire-alarm bell now listens for freedom."
      }
    ],
    next: "week_after_quest"
  },

  quest_wiretap_jam: {
    bg: "boiler",
    music: "comedy",
    lines: [
      {
        stage: {
          center: { char: "klava", mood: "Raising Victory Glass", emote: "🥂" }
        },
        text: "After locking in the silent VIP tap on Pair Seven, I slip a tiny carbon bleed-resistor across Extension Twelve—the anonymous informant tip-line—turning every local snitch call into unreadable fifty-hertz transformer hum!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Dry Amusement",
        text: "\"Any stool-pigeon telephoning security this month will sound like an electric shaver dropped into a bucket of borscht.\""
      },
      {
        speaker: "klava",
        text: "\"Bahaha! Listen on the earpiece—Corporal Zorin is yelling *'ALO! ALO!'* into pure buzz right now! Suspicion across the whole Combine just dropped ten percent!\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        text: "\"And the grateful factory directors threw in a five-ruble bonus—twenty crisp rubles cash for our weekend wallet!\""
      },
      {
        protagMood: "Master of the Switchboard",
        text: "Toasting our triumph with hot spiced tea behind Boiler Four, we close the blueprint folder without a trace."
      },
      {
        text: "Moscow's ears are deafened, our ears are sharp, and Sunday awaits."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // QUEST 13: THE 312TH BATTALION ARM-WRESTLING & CHESS TRIATHLON
  // =========================================================================
  quest_armwrestle: {
    bg: "barracks",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Athletic Tactician",
        protagEmote: "💪",
        shake: true,
        text: "\"ONE! TWO! PINNED!!\" Every Saturday night around the roaring cast-iron barracks stove, Combine-404 settles the eternal philosophical rivalry between Brain and Brawn: the **312th Guard Battalion vs. Physicists Arm-Wrestling & Blitz-Chess Triathlon**!"
      },
      {
        stage: {
          left: { char: "taras", mood: "Waving Prize Hat!", emote: "🎖️" },
          center: { char: "darya", mood: "Undefeated Champion!", emote: "💪" },
          right: { char: "klava", mood: "Taking Side Bets", emote: "💰" }
        },
        speaker: "taras",
        text: "\"Step right up, eggheads and riflemen! Rules of the Triathlon: Round One, two-minute blitz chess! Round Two, right-handed arm-wrestling on the ammunition crate! Tied one-all? Sudden-death grip while reciting front-line proverbs! Winner's team takes the twenty-ruble pot!\""
      },
      {
        text: "Already, three burly Ural machine-gunners are rubbing sore wrists after challenging reigning Combine Titan **Sergeant Darya Gromova**—while three physicists have been flattened at the crate by Starshina Chumak's terrifying Siberian mortar-loader, Corporal 'Bear-Paw' Medvedev."
      },
      {
        speaker: "darya",
        text: "\"Hey! Professor Mustache! Score's tied four-all, and Bear-Paw says theoretical physicists have boiled macaroni for tendons! Partner up with me for the Championship Doubles—you handle the knights and bishops, and coach my leverage angles against Bear-Paw!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Biomechanical Analyst",
        text: "\"Corporal Medvedev outweighs you by thirty kilograms, Dasha—yet observe how he flares his humerus forty degrees wide of his torso. He relies purely on pectoralis brute force rather than pronator teres torque and body-weight lock.\""
      },
      {
        speaker: "darya",
        stage: {
          center: { char: "darya", mood: "Eyes Sparkling", emote: "🔥" }
        },
        text: "\"Talk nerdy lever-arms to me, Petro! First crush Starshina Chumak on the chessboard so we take the lead!\""
      },
      {
        text: "Sitting across the scarred wooden chessboard from Taras while fifty soldiers and scientists crowd three rows deep, I meet his aggressive Cossack King's Gambit with an icy Kyiv Counter-Sacrifice—checkmating his king with a quiet knight fork in eighty-four seconds!"
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: "Booming Laugh!", emote: "♟️" }
        },
        text: "\"Hah! Forked like a Poltava pike! One-zero for Team Bolbochan! Now let's see if science survives two hundred and forty pounds of Siberian lumberjack on the crate!\""
      },
      {
        speaker: "klava",
        text: "\"Twenty rubles in the fur hat, gentlemen—plus three-to-one side odds if the Chief Designer calls the exact pin!\""
      },
      {
        shake: true,
        text: "Chalk dust clouds the stove-light as Corporal Medvedev slams a forearm thick as a railway tie onto the ammunition box—wait: under Doubles Rules, either Darya takes the Titan bout with my coaching, OR I can step in for an exhibition physics-lock myself!"
      },
      {
        speaker: "darya",
        text: "\"Your call, Captain Mustache—how do we bring this bear down?!\""
      }
    ],
    choicePrompt: "CHAMPIONSHIP DOUBLES FINALE — How do you win the 20-Ruble Barracks Pot?",
    choices: [
      {
        label: "💪 Coach Darya ring-side with exact biomechanical pronation cues—then celebrate when she sweeps you off your feet!",
        tag: "+20 Rubles | Troops +16 | Darya +11💗",
        effects: { rubles: 20, battalion: 16, affection: { darya: 11 } },
        next: "quest_armwrestle_darya"
      },
      {
        label: "🎩 Step up to the crate yourself first—using top-roll tendon geometry and stoic eye-contact to shock the entire 312th Battalion!",
        tag: "+20 Rubles | Troops +20 | Darya +8💗",
        effects: { rubles: 20, battalion: 20, affection: { darya: 8 } },
        next: "quest_armwrestle_petro"
      },
      {
        label: "💰 Whisper a 3-to-1 odds parlay to Klava before Darya executes a delayed hook-reversal slam—maximum ruble payout!",
        tag: "+26 Rubles | Troops +16 | Darya +7💗 | Klava +5💗",
        effects: { rubles: 26, battalion: 16, affection: { darya: 7, klava: 5 } },
        next: "quest_armwrestle_bet"
      }
    ]
  },

  quest_armwrestle_darya: {
    bg: "barracks",
    music: "comedy",
    lines: [
      {
        shake: true,
        stage: {
          left: { char: "taras", mood: "Dropping Handkerchief!", emote: "🏁" },
          center: { char: "darya", mood: "VEINS OF VICTORY!", emote: "🔥" },
          right: null
        },
        text: "Standing inches behind Darya's shoulder, I call out calm vector adjustments—*'Thumb high, lock lats to sternum, pronate five degrees inward to peel his fingers—NOW DRIVE!'*"
      },
      {
        text: "WHAM! Utilizing rotational lever-arm physics multiplied by glorious Red Army muscle, Darya cracks Bear-Paw's wrist leverage clean open and slams his knuckles into the felt pad as fifty men roar!"
      },
      {
        sfx: "heart",
        stage: {
          center: { char: "darya", mood: "Spinning You Around!!", emote: "💗" }
        },
        text: "Before I can adjust my cuffs, Darya whirls around, scoops me clean off my boots in a jubilant bear-hug, spins twice around the stove, and sets me down blushing to the roots of her hair!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Slightly Dizzy Dignity",
        text: "\"Angular momentum conserved admirably, Sergeant Gromova.\""
      },
      {
        speaker: "darya",
        text: "\"WE DID IT, PETRO! Brains plus Brawn undefeated! Twenty rubles from the fur hat for our champion coach—and Bear-Paw owes me extra *kompot* tomorrow!\""
      },
      {
        speaker: "taras",
        text: "\"Three cheers for Gromova and the Professor! Best Saturday night since Kremenchuk!\""
      }
    ],
    next: "week_after_quest"
  },

  quest_armwrestle_petro: {
    bg: "barracks",
    music: "tango",
    lines: [
      {
        shake: true,
        stage: {
          left: { char: "taras", mood: "Jaw Dropped!", emote: "😲" },
          center: { char: "darya", mood: "Heart-Eyes Cheering!", emote: "😍" },
          right: null
        },
        text: "Removing my jacket and folding my cuffs twice, I take the opening exhibition grip against the battalion's middleweight champion—locking my humerus tight to my ribcage, sliding into a textbook top-roll that isolates his index finger against my entire back chain, and pinning him cleanly in four seconds without disturbing a single hair of my mustache!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Rolling Down Cuffs",
        text: "\"Give me a lever long enough and a fulcrum on which to place it, gentlemen, and I shall move Siberia. Your turn on Bear-Paw, Dasha.\""
      },
      {
        text: "Fired up beyond mortal limits, Darya demolishes Corporal Medvedev in three seconds flat while the entire barracks erupts!"
      },
      {
        speaker: "taras",
        text: "\"BY ST. GEORGE! The Professor fights with Archimedes' lever! Twenty rubles cash and eternal respect from every rifleman in the 312th!\""
      },
      {
        sfx: "heart",
        speaker: "darya",
        text: "\"Whoa, Petro... Watching you pin an infantry sergeant with pure icy geometry just did something *very* unfair to my pulse!\""
      },
      {
        protagMood: "Gentleman Champion",
        text: "Chalk brushed neatly from my sleeves, I pocket the twenty-ruble prize pot to thunderous applause."
      }
    ],
    next: "week_after_quest"
  },

  quest_armwrestle_bet: {
    bg: "barracks",
    music: "jazz",
    lines: [
      {
        stage: {
          left: { char: "darya", mood: "Winking Champ", emote: "💪" },
          center: null,
          right: { char: "klava", mood: "Handing Over Cash!", emote: "💰" }
        },
        text: "On my discreet two-finger tap, Darya absorbs Bear-Paw's opening surge two inches above the losing pad—letting Klava sweep up extra three-to-one side-bets from cocky mortar crews—before rotating her shoulder inward and pinning him thunderously!"
      },
      {
        speaker: "taras",
        text: "\"ROBBED BY ROPE-A-DOPE PHYSICS! Look at that hustle!\""
      },
      {
        speaker: "darya",
        text: "\"Hey, Bear-Paw tired his bicep out pushing against bone lock—just like Petro drew on the chalkboard!\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        text: "\"Twenty-six rubles total after parlay odds, sweethearts! Never bet against a six-foot Valkyrie backed by a Kyiv mathematician!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Counting Banknotes",
        text: "\"Probability theory remains undefeated, comrades.\""
      },
      {
        protagMood: "Flush for Sunday",
        text: "With twenty-six rubles in hand and the 312th laughing over mugs of tea, Saturday night ends in glory."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // QUEST 14: RUNAWAY STREETCAR ON LENIN PROSPECT
  // =========================================================================
  quest_tram: {
    bg: "tram",
    music: "troika",
    clearStage: true,
    note: "closed_towns",
    lines: [
      {
        protagMood: "Traction Engineer",
        protagEmote: "🚋",
        shake: true,
        text: "DING-DING-DING-DING! Saturday afternoon on Zarechny-404's snowy main avenue—and Closed Town Pride **Tramcar No. 4** (a bright crimson pre-war Kharkiv *Kh*-series electric streetcar) is currently sliding *backward* down icy Lenin Prospect!"
      },
      {
        stage: {
          left: { char: "marta", mood: "Hanging Out Tram Door!", emote: "⚡" },
          right: { char: "klava", mood: "Cranking Handbrake!", emote: "🔧" }
        },
        text: "Even worse: directly at the bottom of the six-percent cobble grade stands a newly unveiled, twelve-foot compacted-ice snow sculpture of **President Mikhail Kalinin** surrounded by Party dignitaries preparing to cut a red ribbon!"
      },
      {
        speaker: "klava",
        text: "\"PETRO! JUMP ABOARD! The driver hopped off to sand the rails, the cast-iron handbrake pawl snapped in the frost, and if we decapitate Snow-Kalinin in front of the Town Soviet, everyone gets ten years for 'Terrorism by Municipal Transit'!\""
      },
      {
        text: "Sprinting alongside the groaning red wooden tram as blue sparks spit from its overhead pantograph pole, I grab the brass handrail and swing onto the rear platform at fifteen kilometers an hour!"
      },
      {
        speaker: "marta",
        text: "\"GLORIOUS KINETIC PERIL, HERR DOKTOR! Look inside the brass drum controller: ice condensation welded the forward contact fingers open, so we have zero forward power—AND sliding locked wheels on glazed ice have near-zero friction!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Regenerative Braking Genius",
        protagEmote: "💡",
        text: "\"Forget mechanical wheel locks—sliding iron skids straight into Kalinin's frozen goatee! Listen to me, Marta: my father drove locomotives for forty years, and a series-wound DC traction motor spinning backward *is a self-exciting dynamo*!\""
      },
      {
        speaker: "marta",
        stage: {
          left: { char: "marta", mood: "Sudden Epiphany!", emote: "🤩" }
        },
        text: "\"RHEOSTATIC DYNAMIC BRAKING! Even disconnected from the overhead six-hundred-volt wire, if we cross-wire the armature leads across the cast-iron roof resistors, the tram's own backward momentum generates massive electromagnetic counter-torque without locking the wheels!\""
      },
      {
        speaker: "klava",
        shake: true,
        text: "\"Less cheering, more wiring, geniuses—Snow-Kalinin's icy spectacles are eighty meters behind our rear bumper and growing fast!\""
      },
      {
        speaker: "klava",
        text: "\"Also, the town transport director is running along the sidewalk waving eighteen rubles cash for whoever stops his streetcar in one piece!\""
      },
      {
        text: "Sparks shower off the brass controller drum as I pry the frozen inspection cover open with my steel wrench. Sixty meters to impact!"
      },
      {
        speaker: "bolbochan",
        protagMood: "High-Voltage Conductor",
        text: "\"Brace your boots against the bulkhead, ladies—pulling the overhead pole NOW!\""
      }
    ],
    choicePrompt: "SIXTY METERS TO SNOW-KALININ — How do you halt Runaway Tram No. 4?",
    choices: [
      {
        label: "⚡ Cross-couple the dual traction motors into regenerative braking with Marta—harvesting high-current surge data for Bimba!",
        tag: "+18 Rubles | Bimba +8% | Marta +11💗 | Klava +4💗",
        effects: { rubles: 18, bimba: 8, affection: { marta: 11, klava: 4 } },
        next: "quest_tram_marta"
      },
      {
        label: "🔧 Jam a copper busbar shunt across the drum with Klava while dumping hot stove sand directly under the rear wheels!",
        tag: "+21 Rubles | Bimba +6% | Klava +10💗 | Marta +4💗 | Suspicion -3%",
        effects: { rubles: 21, bimba: 6, affection: { klava: 10, marta: 4 }, suspicion: -3 },
        next: "quest_tram_klava"
      },
      {
        label: "🎩 Feather the electromagnetic track-brake pulse to kiss Snow-Kalinin's pedestal within TWO CENTIMETERS—pure showmanship!",
        tag: "+20 Rubles | Bimba +6% | Marta +7💗 | Klava +7💗 | Suspicion -4%",
        effects: { rubles: 20, bimba: 6, affection: { marta: 7, klava: 7 }, suspicion: -4 },
        next: "quest_tram_style"
      }
    ]
  },

  quest_tram_marta: {
    bg: "tram",
    music: "lab",
    lines: [
      {
        flash: "rgba(56, 217, 245, 0.75)",
        sfx: "geiger",
        stage: {
          left: { char: "marta", mood: "Laughing in Blue Sparks!", emote: "⚡" },
          center: null,
          right: { char: "klava", mood: "Ringing Tram Bell!", emote: "🔔" }
        },
        text: "Yanking the trolley pole rope down first, Marta and I slam the reversed field leads across the roof resistor grid! Instantly, electromagnetic counter-EMF groans deeply beneath the floorboards, turning kinetic panic into pure Joulean heat that melts roof icicles into billowing steam clouds!"
      },
      {
        text: "Tram No. 4 glides to a velvety, wheel-rolling halt three meters shy of Comrade Kalinin's icy boots—while Marta breathlessly jots down transient counter-inductance equations that boost our Bimba damper design by eight percent!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Dusting Off Gloves",
        text: "\"Lenz's Law: an induced current always opposes the motion that created it. Even on Lenin Prospect.\""
      },
      {
        sfx: "heart",
        speaker: "marta",
        stage: {
          left: { char: "marta", mood: "Clinging to Your Arm!", emote: "💗" }
        },
        text: "\"DID YOU FEEL THAT LORENTZ FORCE, PETRO?! Oh, riding runaway streetcars with you beats every roller-coaster in Vienna!\""
      },
      {
        speaker: "klava",
        text: "\"And the panting transport chief just handed over eighteen crisp rubles! Sunday strudel at the town café is officially funded!\""
      },
      {
        protagMood: "Hero of the Rails",
        text: "Stepping off the platform to townsfolk applause, Mykola Bolbochan's son tips his cap to a Kharkiv-built streetcar."
      }
    ],
    next: "week_after_quest"
  },

  quest_tram_klava: {
    bg: "tram",
    music: "comedy",
    lines: [
      {
        shake: true,
        stage: {
          left: { char: "marta", mood: "Cheering Victory!", emote: "🙌" },
          center: null,
          right: { char: "klava", mood: "Blowing Kiss to Crowd", emote: "😘" }
        },
        text: "While I bridge the dynamic brake terminals with Klava's heavy brass wrench, she kicks open the jammed under-seat sand hopper and pours warm cab-heater embers down the chute—biting gritty traction into the icy rails with ten meters to spare!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Impressed Nod",
        text: "\"Hot sand melts a micro-film into the glaze and triples the friction coefficient. Brilliant improvisation, Quartermaster.\""
      },
      {
        sfx: "heart",
        speaker: "klava",
        stage: {
          right: { char: "klava", mood: "Sly Affection", emote: "💗" }
        },
        text: "\"Saved Snow-Kalinin's nose AND talked the terrified depot chief into twenty-one rubles plus lifetime free tram passes! Stick with me, Professor—we run this town!\""
      },
      {
        speaker: "marta",
        text: "\"Plus six percent better surge-resistor math for our Harmonic Sphere! Everybody wins!\""
      },
      {
        text: "Even the local militia lieutenant waves us off with a grateful salute, shaving three points off NKVD suspicion."
      },
      {
        protagMood: "Twenty-One Rubles Richer",
        text: "Ringing the brass foot-bell *ding-ding!* one last time, we hop down into the sunny snow."
      }
    ],
    next: "week_after_quest"
  },

  quest_tram_style: {
    bg: "tram",
    music: "jazz",
    lines: [
      {
        stage: {
          left: { char: "marta", mood: "Applauding Genius", emote: "👏" },
          center: null,
          right: { char: "klava", mood: "Collecting Reward", emote: "💰" }
        },
        text: "Modulating the controller resistor notches like a conservatory organ keyboard, I decelerate twelve tons of Kharkiv streetcar down to a gentle whisper—kissing the ceremonial red ribbon taut across Snow-Kalinin's plinth within two centimeters without cracking a single crystal of ice!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Tipping Frosty Hat",
        text: "\"Your ceremonial tram has arrived on schedule, Citizen Chairman. Mind the step.\""
      },
      {
        text: "Mistaking near-catastrophe for a rehearsed stunt of socialist precision, the Town Soviet erupts into thunderous applause!"
      },
      {
        speaker: "marta",
        text: "\"Two centimeters! Even Herr Doktor's showmanship obeys six-sigma precision—and look at the regenerative surge curve we captured!\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        text: "\"Twenty crisp rubles from the weeping depot director, zero suspicion, and half the town thinks you walk on water, handsome!\""
      },
      {
        protagMood: "Unflappable Legend",
        text: "With twenty rubles warming my pocket and Bimba's braking circuits solved, Saturday in Zarechny-404 belongs to us."
      }
    ],
    next: "week_after_quest"
  }
});
