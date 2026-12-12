// SEASONAL FESTIVALS, SPRING THAW & SUMMER WEEKEND DATES — OBJECT-404: My Nuclear Bimba Can't Be This Cute!
// 1. Ukrainian Christmas Eve (Sviatyi Vechir — Jan 6, 1944)
// 2. Maslianytsia / Kolodiy Butter & Dumpling Festival (Late Feb 1944)
// 3. Spring Thaw & The Summer River Extension (March–April 1944)
// 4. 10 Full-Length Summer Weekend Dates (5 Heroines × Chusovaya River & Cedar Banya)
// 5. Ivana Kupala Midsummer Night Finale Prelude (July 6–7, 1944)

window.STORY_SCENES = window.STORY_SCENES || {};

Object.assign(window.STORY_SCENES, {
  // =========================================================================
  // 1. SEASONAL MILESTONE 1 — UKRAINIAN CHRISTMAS EVE (SVIATYI VECHIR)
  // =========================================================================
  festival_ukr_christmas: {
    chapter: "SVIATYI VECHIR • JANUARY 6, 1944",
    bg: "kitchen",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Quiet Reverence",
        protagEmote: "✨",
        text: "On the sixth of January—long after Moscow's official New Year banners have been swept from the parade square—a conspiratorial warmth steals through the stone vaults of the monastery back-kitchen."
      },
      {
        stage: {
          left: { char: "ostap", mood: "Keeper of Tradition", emote: "🌾" },
          center: { char: "sofiya", mood: "Hearthside Grace", emote: "🌸" },
          right: { char: "taras", mood: "Solemn Pride", emote: "🕯️" }
        },
        text: "Behind bolted oak shutters, Dr. Sofiya Vyshnevska, Prof. Ostap Kovalenko, Starshina Taras Chumak, and I have spent four covert hours preparing *Sviata Vecheria*—the Twelve Meatless Dishes of Ukrainian Christmas Eve."
      },
      {
        item: "dishes",
        speaker: "sofiya",
        text: "\"Count them with me, Petro: golden wheatberry *kutia* ground in a porcelain mortar with poppy seeds, cracked walnuts, and Bashkir wildflower honey; tiny mushroom *vushka* swimming in ruby beet borscht; smoky dried-plum *uzvar*; cabbage *holubtsi*; buckwheat *varenyky*; and a braided three-ring *kolach*.\""
      },
      {
        speaker: "taras",
        text: "\"Don't ask how the Bashkir honey bypassed Quartermaster Krutov's ledger, Doctor. Let's just say two beehives on the Ural collective farm volunteered patriotically for Poltava culinary defense.\""
      },
      {
        item: null,
        speaker: "ostap",
        text: "Prof. Ostap cradles a bundled sheaf of golden autumn wheat—a handmade *didukh* tied with red flax thread salvaged from grain sacks. \"Wait for the first evening star above the bell tower. Until she shines, not a spoon touches the bowl.\""
      },
      {
        bg: "barracks",
        clearStage: true,
        stage: {
          left: { char: "ostap", mood: "Placing the Didukh", emote: "🌾" },
          right: { char: "sofiya", mood: "Lighting Tapers", emote: "🕯️" }
        },
        text: "When indigo dusk settles over the snowdrifts and Venus pierces the Ural frost like a diamond pin, we carry the steaming earthenware pots into the barracks stove room, seating the *didukh* proudly in the corner of honor beneath a linen rushnyk."
      },
      {
        protagMood: "Poltava & Kolyma Memory",
        text: "At the end of the pine table, I set down one extra clay bowl, a wooden spoon, and a slice of braided *kolach*—the empty place reserved on *Sviatyi Vechir* for the souls of the departed and those torn far from home."
      },
      {
        speaker: "bolbochan",
        text: "\"For my mother Maria in Poltava, who hid sour cherries beneath the floorboards in thirty-three... and for my father Mykola, wherever the Kolyma blizzards blow tonight. May the star find every exile's window.\""
      },
      {
        stage: {
          left: { char: "darya", mood: "Snow-Dusted Sentry", emote: "❄️" },
          center: { char: "marta", mood: "Sniffing Cinnamon", emote: "✨" },
          right: { char: "klava", mood: "Bearing Contraband Wax", emote: "😏" }
        },
        text: "A soft triple-knock rattles the timber door. In slip Darya—shaking guardhouse snow off her sheepskin coat—followed by Marta clutching her slide rule and Klava producing a bundle of real church-grade beeswax tapers from her muff."
      },
      {
        speaker: "darya",
        text: "\"Coast is clear along the west cloister! Though if anyone asks, I'm investigating a highly suspicious aroma of fried onions and poppy-seed heaven!\""
      },
      {
        speaker: "marta",
        text: "\"Purely thermodynamic curiosity! My nostrils detected a localized cinnamon-and-plum anomaly defying standard gulag entropy by four hundred percent!\""
      },
      {
        sfx: "stamp",
        shake: true,
        stage: {
          left: { char: "klava", mood: "Amused Innocent", emote: "🎶" },
          center: { char: "valeria", mood: "Strictly Inspecting!", emote: "😳" },
          right: { char: "sofiya", mood: "Welcoming Smile", emote: "💗" }
        },
        text: "Suddenly the iron latch clicks again. Every breath catches as Major Valeria Voronova steps inside, frost sparkling on her silver-blonde braids—except instead of a revolver, both her gloved hands are occupied hauling a heavy slatted wooden crate."
      },
      {
        item: "oranges",
        speaker: "valeria",
        text: "\"Sit DOWN, all of you! I am merely investigating an unauthorized thermal signature of beeswax candles! Furthermore, this crate of Abkhazian tangerines was... improperly addressed to the officers' mess, and requires immediate civilian disposal before they freeze!\""
      },
      {
        speaker: "klava",
        text: "\"Why, Citizen Major, your ears are glowing brighter than those tangerines. Pull up a bench by our Chief Physicist before the borscht cools.\""
      },
      {
        item: null,
        speaker: "sofiya",
        text: "Sofiya presses a warm mug of smoky plum *uzvar* gently into Valeria's cold hands. For once, the NKVD Overseer doesn't cite a single statute—she simply unbuttons her collar and sits beside me at the crowded pine board."
      },
      {
        cg: "cg_christmas",
        clearStage: true,
        sfx: "heart",
        protagMood: "Full Heart",
        text: "Beeswax candlelight pools across nine faces gathered around twelve humble dishes and fragrant golden tangerines. Softly at first, Prof. Ostap hums the four falling notes of Leontovych's *Shchedryk*, and Sofiya's clear soprano weaves into *Dobryi Vechir Tobi, Pane Hospodariu*."
      },
      {
        text: "Soon Taras's deep Poltava baritone, Klava's smoky alto, Darya's earnest harmony, Marta's Prague counter-melody, and even Valeria's hushed, conservatory-trained murmur join my own—turning a barbed-wire barracks in the Urals into an unbroken cathedral of home."
      }
    ],
    choicePrompt: "As Chief Host of the Sviatyi Vechir table, how does Petro bless the gathering?",
    choices: [
      {
        label: "🌾 Toss the traditional first spoonful of sweet kutia toward the ceiling beam for luck and shared survival",
        tag: "Sofiya +7💗 | Darya +6💗 | Marta +6💗 | Battalion +6",
        effects: { affection: { sofiya: 7, darya: 6, marta: 6 }, battalion: 6, dignity: 6 },
        next: "festival_ukr_christmas_a"
      },
      {
        label: "🍊 Peel a fragrant Abkhazian tangerine and divide its segments one by one with Valeria and the circle",
        tag: "Valeria +9💗 | Klava +6💗 | Suspicion -8",
        effects: { affection: { valeria: 9, klava: 6 }, suspicion: -8, dignity: 5 },
        next: "festival_ukr_christmas_b"
      },
      {
        label: "🕯️ Raise warm plum uzvar to the empty plate—honoring lost mothers, Kolyma exiles, and free skies over Kyiv",
        tag: "All Heroines +5💗 | Samizdat +2",
        effects: { affection: { valeria: 5, sofiya: 6, darya: 5, marta: 5, klava: 5 }, samizdat: 2, dignity: 8 },
        next: "festival_ukr_christmas_c"
      }
    ]
  },

  festival_ukr_christmas_a: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Ancestral Playfulness",
        text: "Dipping the carved wooden spoon into the earthenware *makitra*, I lift a mound of honeyed wheatberries and poppy seeds. \"As our grandmothers in Poltava decreed: if the *kutia* sticks to the timber beam, our beehives swarm and everyone at this table sees spring whole.\""
      },
      {
        text: "With a practiced flick of the wrist, I send the first spoonful arcing upward—where every golden grain clings squarely to the rough-hewn pine rafter!"
      },
      {
        cg: null,
        stage: {
          left: { char: "darya", mood: "Cheering Whisper", emote: "🙌" },
          center: { char: "sofiya", mood: "Radiant Joy", emote: "💗" },
          right: { char: "marta", mood: "Calculating Adhesion!", emote: "🤓" }
        },
        speaker: "marta",
        text: "\"Inconceivable! Honey viscosity multiplied by boiled wheat starch defeated Newtonian gravity on the first trajectory! Write that down!\""
      },
      {
        speaker: "sofiya",
        text: "\"*Khrystos Rozhdaietsia*, Petro,\" Sofiya whispers, touching her spoon to mine with shining eyes. \"*Slavimo Yoho.* Even here, light remembers how to stick.\""
      },
      {
        clearStage: true,
        text: "Long past midnight, the scent of beeswax, tangerines, and mushroom *vushka* lingers in our coats—an unspoken pact that none of us will walk out of this winter alone."
      }
    ],
    next: "festival_ukr_christmas_done"
  },

  festival_ukr_christmas_b: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Chivalrous Warmth",
        text: "Picking up the brightest Abkhazian tangerine from the crate, I score its sun-oiled peel in a neat spiral until citrus mist perfumes the candlelit air, offering the first sweet crescent to Valeria and the next to Sofiya and Klava."
      },
      {
        cg: null,
        sfx: "heart",
        stage: {
          left: { char: "klava", mood: "Warmly Approving", emote: "🍊" },
          center: { char: "valeria", mood: "Softened & Rosy", emote: "💗" },
          right: { char: "sofiya", mood: "Gentle Smile", emote: "🌸" }
        },
        speaker: "valeria",
        text: "\"...My grandmother in Chernihiv used to dry tangerine peels on the porcelain stove so the house smelled of summer until Easter. Thank you, Petro. For saving a seat even for the jailer.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Sincerity",
        text: "\"Tonight there are no jailers or prisoner numbers at this table, Valeria. Only neighbors keeping the dark outside.\""
      },
      {
        speaker: "klava",
        text: "\"Careful, Professor—talk like that and you'll melt every icicle off the guard towers before February.\""
      },
      {
        clearStage: true,
        text: "We tuck twists of fragrant tangerine peel beside the golden *didukh* wheat sheaf, carrying the warmth of *Sviatyi Vechir* deep into the January frost."
      }
    ],
    next: "festival_ukr_christmas_done"
  },

  festival_ukr_christmas_c: {
    bg: "barracks",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Unbowed Dignity",
        text: "Rising quietly at the head of the pine board, I lift my tin cup of smoky plum *uzvar* toward the untouched clay plate gleaming in the beeswax glow."
      },
      {
        speaker: "bolbochan",
        text: "\"To those who cannot break bread with us tonight—from Poltava and Kharkiv's 'Slovo' House to Prague, Odessa, and the frozen barracks of Kolyma. Empires draw barbed wire across maps, yet twelve humble dishes outlive every tyrant.\""
      },
      {
        cg: null,
        stage: {
          left: { char: "ostap", mood: "Moved to Tears", emote: "🕯️" },
          center: { char: "sofiya", mood: "Deep Devotion", emote: "💗" },
          right: { char: "taras", mood: "Hand Over Heart", emote: "🌾" }
        },
        speaker: "ostap",
        text: "Prof. Ostap wipes his spectacles with a trembling thumb. \"*Sviatyi Vechir* teaches one eternal theorem, my friends: winter is mighty, yet the sun has already turned back toward spring.\""
      },
      {
        speaker: "taras",
        text: "\"*Budmo*, Colonel's namesake. May we eat next year's *kutia* beneath chestnut trees on the Dnipro.\""
      },
      {
        clearStage: true,
        text: "Nine cups clink softly in candlelight—sealing a quiet brotherhood and sisterhood no Moscow audit commission can ever break."
      }
    ],
    next: "festival_ukr_christmas_done"
  },

  // =========================================================================
  // 2. SEASONAL MILESTONE 2 — MASLIANYTSIA / KOLODIY FESTIVAL
  // =========================================================================
  festival_maslianytsia: {
    chapter: "MASLIANYTSIA • LATE FEBRUARY 1944",
    bg: "parade",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Suspiciously Surrounded",
        protagEmote: "⁉️",
        text: "Late February brightens the skies above Zarechny-404 with fierce cobalt sunlight, dripping icicles, and an ancient riot of butter, accordion music, and mischief: Ukrainian *Maslianytsia*—better known from Poltava to Podillia as *Kolodiy*!"
      },
      {
        stage: {
          left: { char: "taras", mood: "Accordion Marshal", emote: "🪗" },
          center: { char: "sofiya", mood: "Flour-Dusted Chef", emote: "🥟" },
          right: { char: "klava", mood: "Ribbon Conspirator", emote: "😏" }
        },
        speaker: "taras",
        text: "\"Step lively, citizens and specialists! Before Great Lent begins, winter gets evicted properly—with mountains of curd-cheese *varenyky* swimming in butter, lacy sun-yellow *mlyntsi* blini, and zero mercy for unmarried bachelors!\""
      },
      {
        item: "dishes",
        speaker: "sofiya",
        text: "Steam billows from cast-iron cauldrons along the square: plump half-moon *varenyky* stuffed with sweet farmer's cheese, drowned in golden melted butter and thick sour cream alongside stacks of sun-round crêpes."
      },
      {
        speaker: "bolbochan",
        protagMood: "Appreciative Gourmand",
        text: "\"Wait—wait a moment. Did Starshina Chumak just say 'zero mercy for unmarried bachelors'?\""
      },
      {
        item: null,
        sfx: "heart",
        shake: true,
        stage: {
          left: { char: "darya", mood: "Brandishing Kolodka!", emote: "🎀" },
          center: { char: "valeria", mood: "Official Ribbon Warrant!", emote: "😳" },
          right: { char: "marta", mood: "Tying Quantum Knot!", emote: "✨" }
        },
        text: "Too late. From five directions at once, Valeria, Sofiya, Darya, Marta, and Klava ambush me beside the bunting booth—each brandishing a carved birch *kolodka* billet decked in bright ribbons!"
      },
      {
        speaker: "klava",
        text: "\"Hold out your arms, Dr. Bolbochan! By ancient *Kolodiy* law, any eligible bachelor who failed to take a bride before Butter Week must wear a wooden *kolodka* tied to his sleeve until he ransoms himself with sweets or dances!\""
      },
      {
        speaker: "valeria",
        text: "\"M-Mine is purely a crimson NKVD administrative tag so the prisoner doesn't wander off in the crowd! Stop crowding my elbow, Zaitseva—my ribbon goes above the cuff!\""
      },
      {
        speaker: "sofiya",
        text: "\"There is plenty of sleeve for cornflower blue too, Major... hold still, Petro dear, you look positively festive with five *kolodky* clattering off your coat like campaign medals.\""
      },
      {
        item: "salo",
        stage: {
          left: { char: "taras", mood: "Judging the Pole!", emote: "🏆" },
          center: { char: "darya", mood: "Rolling Up Sleeves!", emote: "💪" },
          right: { char: "klava", mood: "Taking Bets!", emote: "🎟️" }
        },
        text: "While I jingle like a decorated sleigh horse, Chumak unveils the festival's centerpiece: a ten-meter peeled pine pole slicked in axle grease, crowned at the top with red ribbons, garlic-cured Poltava *salo*, and a pair of genuine Lend-Lease calfskin boots!"
      },
      {
        speaker: "darya",
        text: "\"Stand back, boys—three sappers already slid down on their backsides! Hold my sheepskin coat, Professor Mustache!\""
      },
      {
        item: null,
        sfx: "stamp",
        shake: true,
        text: "Before anyone can blink, Sergeant Darya kicks off her felt valenki, spits once on her palms, clamps the greased pine trunk in an iron bear-hug, and rockets vertically up ten meters in *four point two seconds flat*—snatching the prize boots cleanly with one hand!"
      },
      {
        stage: {
          left: { char: "darya", mood: "Boot Champion!", emote: "😁" },
          center: { char: "ostap", mood: "Torchbearer", emote: "🔥" },
          right: { char: "marta", mood: "Pyrotechnic Glee!", emote: "🔥" }
        },
        speaker: "marta",
        text: "\"Behold the grand finale! Behold *Kostrubonko* and *Mara*—the towering straw effigy of Old Winter! Wait... Klava, why is Winter's straw belly bulging with rectangular pink carbon paper?\""
      },
      {
        speaker: "klava",
        text: "\"Oh, purely recycled kindling, darling! Somebody accidentally swept Academician Krutov's three hundred triplicate denunciation forms right out of his briefcase and stuffed them inside the straw witch's corset!\""
      },
      {
        stage: {
          left: { char: "krutov", mood: "Distant Panic!", emote: "😱" },
          center: { char: "valeria", mood: "Looking Conveniently Away", emote: "☕" },
          right: { char: "ostap", mood: "Touching the Torch", emote: "🔥" }
        },
        speaker: "krutov",
        text: "\"MY SUB-SECTION NINE AUDIT LEDGERS! STOP THAT TORCH! MAJOR VORONOVA, ARREST THAT STRAW WOMAN!\""
      },
      {
        speaker: "valeria",
        text: "\"Alas, Citizen Academician, municipal fire-safety regulations mandate immediate combustion of seasonal effigies. Light her up, Prisoner Bolbochan!\""
      },
      {
        cg: "cg_maslianytsia",
        clearStage: true,
        flash: "rgba(255, 165, 60, 0.75)",
        protagMood: "Pyrotechnic Satisfaction",
        protagEmote: "🔥",
        text: "*WHOOSH!* A joyous column of golden flame roars skyward, turning six months of Ural gloom—and Krutov's pink triplicate bureaucracy—into harmless confetti of dancing sparks while four hundred voices cheer over steaming plates of buttered *varenyky* and *blini*!"
      }
    ],
    choicePrompt: "How does bachelor Bolbochan ransom the five ribbons tied to his sleeves?",
    choices: [
      {
        label: "💃 Spin each of our companions in turn around the roaring Maslianytsia bonfire to accordion music",
        tag: "All Companions +5💗 | Dignity +8",
        effects: { affection: { valeria: 5, sofiya: 5, darya: 5, marta: 5, klava: 5, nino: 5, gena: 5, rajesh: 5 }, dignity: 8 },
        next: "festival_maslianytsia_a"
      },
      {
        label: "🥟 Host a grand buttered cheese-varenyky & blini toast for the 312th Battalion and lab crew",
        tag: "Sofiya +7💗 | Darya +7💗 | Battalion +8",
        effects: { affection: { sofiya: 7, darya: 7 }, battalion: 8, suspicion: -5 },
        next: "festival_maslianytsia_b"
      },
      {
        label: "🔥 Deliver a deadpan 'thermodynamic eulogy' for Krutov's incinerated paperwork while sharing hot honey tea",
        tag: "Valeria +7💗 | Marta +6💗 | Klava +6💗 | Core +4%",
        effects: { affection: { valeria: 7, marta: 6, klava: 6 }, bimba: 4, suspicion: -6 },
        next: "festival_maslianytsia_c"
      }
    ]
  },

  festival_maslianytsia_a: {
    bg: "parade",
    music: "tango",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Kyiv Cavalier",
        text: "\"By *Kolodiy* statute, a gentleman pays his ribbon debt on his feet! Starshina Chumak—give us a Poltava hopak-polka in two-four time!\""
      },
      {
        sfx: "heart",
        stage: {
          left: { char: "darya", mood: "Whirling Laugh", emote: "💃" },
          center: { char: "valeria", mood: "Flustered Spin!", emote: "💓" },
          right: { char: "sofiya", mood: "Graceful Turn", emote: "🌸" }
        },
        text: "One after another around the crackling effigy embers, I whirl Sofiya's light step, match Darya's exuberant stomp, catch dizzy Marta before her goggles fly off, trade velvet banter with Klava, and sweep a scarlet-cheeked Valeria through a textbook officer's waltz turn!"
      },
      {
        speaker: "valeria",
        text: "\"W-Watch your hand placement on a Major's waist, Bolbochan! ...Though your footwork is passably symmetrical.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gallant Grin",
        text: "\"May I keep the five ribbons anyway? They improve the aerodynamics of my lab coat.\""
      },
      {
        clearStage: true,
        text: "Snow melts into sparkling puddles beneath four hundred stomping boots—winter's back officially broken over Zarechny-404."
      }
    ],
    next: "festival_maslianytsia_done"
  },

  festival_maslianytsia_b: {
    bg: "parade",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Generous Host",
        text: "Ladling melted golden butter across two steaming platters of Sofiya's curd-cheese *varenyky*, I hand the first heaping bowl to Pole-Champion Darya in her shiny new calfskin boots and call Chumak's sentries forward."
      },
      {
        stage: {
          left: { char: "darya", mood: "Blissful Chomping", emote: "🥟" },
          center: { char: "sofiya", mood: "Proud Baker", emote: "😊" },
          right: { char: "taras", mood: "Raising Sour Cream", emote: "🥄" }
        },
        speaker: "darya",
        text: "\"Mmmph! Sofiya, marry me if the Professor doesn't—these cheese *varenyky* could make a panzer crew surrender on the spot!\""
      },
      {
        speaker: "sofiya",
        text: "\"Eat warmly, everyone! Today is Forgiveness Sunday's eve—nobody carries a cold stomach or a heavy grudge into March.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Gratitude",
        text: "\"To the hands that kneaded the dough, and the shoulders that guard our gates—*budmo*!\""
      },
      {
        clearStage: true,
        text: "Soldiers and prisoner-scientists clink enamel mugs around the glowing embers, united by butter, laughter, and the first sweet wind from the south."
      }
    ],
    next: "festival_maslianytsia_done"
  },

  festival_maslianytsia_c: {
    bg: "parade",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Solemn Mock-Grief",
        text: "Removing my fur cap over my heart as pink ash drifts toward the clouds, I bow gravely toward Academician Krutov. \"Alas, Comrade Envoy. Behold the Second Law of Bureaucratic Thermodynamics: triplicate nonsense converts cleanly into radiant heat.\""
      },
      {
        stage: {
          left: { char: "marta", mood: "Cackling Triumph!", emote: "😈" },
          center: { char: "valeria", mood: "Hiding a Laugh", emote: "🤭" },
          right: { char: "klava", mood: "Clinking Mugs", emote: "🥂" }
        },
        speaker: "krutov",
        text: "\"Laugh while you can, Bolbochan! I have spare carbon ribbons in Sverdlovsk! Probably!\""
      },
      {
        speaker: "klava",
        text: "\"Not anymore you don't, darling—we used them to wrap the smoked *salo*! Happy *Maslianytsia*, boys and girls!\""
      },
      {
        speaker: "marta",
        text: "\"Scientifically speaking, his paperwork burned at an admirably festive orange wavelength!\""
      },
      {
        clearStage: true,
        text: "Even Valeria fails to suppress a bright laugh into her silver-fox collar as the straw witch collapses in a final shower of spring-heralding sparks."
      }
    ],
    next: "festival_maslianytsia_done"
  },

  // =========================================================================
  // 3. SEASONAL MILESTONE 3 — SPRING THAW & THE SUMMER EXTENSION
  // =========================================================================
  milestone_spring_summer_intro: {
    chapter: "SPRING THAW • APRIL 1944",
    bg: "lab",
    music: "jazz",
    clearStage: true,
    lines: [
      {
        sfx: "stamp",
        shake: true,
        protagMood: "Startled Attention",
        protagEmote: "⚡",
        text: "*CRACK-BOOM!*"
      },
      {
        text: "A sound like an eighteen-inch battleship broadside echoes up the valley outside the monastery lancet windows—not Bimba-1 going supercritical, for once, but six feet of blue winter ice splitting wide open down the **Chusovaya Mountain River**!"
      },
      {
        stage: {
          left: { char: "sofiya", mood: "Opening Windows", emote: "🌿" },
          center: { char: "valeria", mood: "Urgent Moscow Cipher!", emote: "📜" },
          right: { char: "marta", mood: "Blinking at Sunlight!", emote: "😎" }
        },
        text: "Fresh April wind smelling of wet pine needles, thawing black earth, and birch sap rushes into Isotope Hall as Major Voronova marches down the aisle waving a crimson-sealed Kremlin telegram."
      },
      {
        speaker: "valeria",
        text: "\"Specialists of Object-404, assemble! Direct cipher from General-Colonel Zubov in Moscow! Put down that blowtorch, Lindemann, and listen!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Bracing for Absurdity",
        text: "\"Don't tell me, Comrade Major. General Zubov discovered uranium is heavier than turnips and wants us to breed lighter atoms by Tuesday?\""
      },
      {
        speaker: "valeria",
        text: "\"Better—or rather, stranger! Foreign intelligence reports the Americans in their New Mexico desert are bogged down redesigning copper lenses until summer. Therefore, General Zubov refuses to rush a premature winter test!\""
      },
      {
        stage: {
          left: { char: "klava", mood: "Ears Perking Up", emote: "☀️" },
          center: { char: "valeria", mood: "Reading Verbatim", emote: "📋" },
          right: { char: "darya", mood: "Pumped Up!", emote: "🌊" }
        },
        speaker: "valeria",
        text: "\"I quote: *'Extend Object-404 operational calendar through **July 1944**! Commence immediate **Spring & Summer Hydro-Thermal River Cooling Trials** of Bimba-1's secondary heat-exchanger coils along the closed bend of the Chusovaya River!'*\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Stunned Calculation",
        protagEmote: "✨",
        text: "\"Four whole months of spring and summer... out in open mountain air, beside clean running water, with time to perfect both our Kyiv Phase-Key and a summer evacuation plan when July comes!\""
      },
      {
        bg: "river",
        clearStage: true,
        flash: "rgba(255, 248, 210, 0.8)",
        stage: {
          left: { char: "sofiya", mood: "Sunlit Bliss", emote: "🌼" },
          center: { char: "darya", mood: "Testing the Pier!", emote: "☀️" },
          right: { char: "klava", mood: "Unpacking Swim Rations!", emote: "👙" }
        },
        text: "One hour later, we step past the newly fenced riverside perimeter onto a sun-warmed timber pier overhanging crystal-turquoise Chusovaya rapids framed by towering limestone cliffs, green meadows, and painted wooden rowboats!"
      },
      {
        speaker: "sofiya",
        text: "\"Look at the coltsfoot and wild primroses along the bank, Petro... after six months of grey stone and snow, the green almost makes my eyes water!\""
      },
      {
        speaker: "darya",
        text: "\"Green grass! Real rowboats! Diving cliffs! Professor, look—the mountain trout are jumping right beside the copper cooling intake pipes!\""
      },
      {
        stage: {
          left: { char: "marta", mood: "Vampire in Sunlight!", emote: "🦇" },
          center: { char: "valeria", mood: "Inspecting Swimsuits?!", emote: "😳" },
          right: { char: "klava", mood: "Quartermaster Couture", emote: "😏" }
        },
        speaker: "marta",
        text: "\"Hiss! The yellow thermonuclear sky-orb is bombarding my retinas with unfiltered ultraviolet photons! I demand a riverside awning and three iced espressos immediately!\""
      },
      {
        speaker: "klava",
        text: "\"Already requisitioned, little bat! Along with canvas hammocks, a cedar riverside *banya* bathhouse reserved for weekend recovery shifts, and five sets of pre-war Black Sea resort swimwear 'essential for hydro-thermal wading inspections'!\""
      },
      {
        shake: true,
        speaker: "valeria",
        text: "\"Z-Zaitseva! Put that navy two-piece back inside the quartermaster crate at once! An NKVD Major does NOT conduct river patrols in Crimea beachwear! ...Even if the tailoring is remarkably well-cut!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Sun-Warmed Optimism",
        text: "Warm mountain breeze ruffles my sleeves as sunlight dances in liquid turquoise ripples below the pier—four golden months of life, laughter, and secret conspiracy stretching ahead until midsummer's *Ivana Kupala* night."
      }
    ],
    choicePrompt: "How does Chief Designer Bolbochan inaugurate Object-404's Summer River Campaign?",
    choices: [
      {
        label: "🚣 Declare Sunday 'Hydrodynamic Rowboat & Swimsuit Readiness Drills' mandatory for morale",
        tag: "Valeria +6💗 | Darya +6💗 | Klava +6💗 | Core +5%",
        effects: { affection: { valeria: 6, darya: 6, klava: 6 }, bimba: 5, dignity: 6 },
        next: "milestone_spring_summer_intro_a"
      },
      {
        label: "🌼 Gather the first riverside bouquet of wild spring primroses for Sofiya and shade Marta with your coat",
        tag: "Sofiya +8💗 | Marta +7💗 | Suspicion -5",
        effects: { affection: { sofiya: 8, marta: 7 }, suspicion: -5, dignity: 6 },
        next: "milestone_spring_summer_intro_b"
      },
      {
        label: "🌿 Commission the riverside cedar banya for 'post-shift thermal decontamination & herbal steam therapy'",
        tag: "All 5 Heroines +4💗 | Battalion +6 | Rubles +15",
        effects: { affection: { valeria: 4, sofiya: 4, darya: 4, marta: 4, klava: 4 }, battalion: 6, rubles: 15 },
        next: "milestone_spring_summer_intro_c"
      }
    ]
  },

  milestone_spring_summer_intro_a: {
    bg: "river",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Deadpan Admiral",
        text: "\"By authority of Project Yadriona Bimba, I hereby commission our painted skiffs as the 404th Ural River Flotilla. All personnel will log mandatory sunshine and rowboat hours before July.\""
      },
      {
        stage: {
          left: { char: "darya", mood: "Saluting Skipper!", emote: "🚣‍♀️" },
          center: { char: "valeria", mood: "Blushing Indignation!", emote: "💢" },
          right: { char: "klava", mood: "Measuring Sizes", emote: "✨" }
        },
        speaker: "valeria",
        text: "\"You are abusing General Zubov's telegram within ninety seconds of receiving it! ...Reserve Skiff Number One for Sunday command inspection, Bolbochan. With oars that do not squeak.\""
      },
      {
        speaker: "darya",
        text: "\"Last one into the shallows washes the lab beakers all May!\""
      },
      {
        speaker: "klava",
        text: "\"Pace yourself, Sergeant—save some splash for the July regatta!\""
      },
      {
        clearStage: true,
        text: "Laughter rings off the sunny limestone cliffs of the Chusovaya—ushering in the brightest season Object-404 has ever known."
      }
    ],
    next: "milestone_spring_summer_done"
  },

  milestone_spring_summer_intro_b: {
    bg: "river",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gentleman Naturalist",
        text: "Gallantly, I drape my light linen lab jacket over Marta's head like a parasol hood, then kneel by the mossy bank to pluck a cluster of golden coltsfoot blossoms for Sofiya's lapel."
      },
      {
        sfx: "heart",
        stage: {
          left: { char: "marta", mood: "Shaded & Smug", emote: "😎" },
          right: { char: "sofiya", mood: "Touching Blossom", emote: "💗" }
        },
        speaker: "marta",
        text: "\"Acceptable photon shielding, Assistant! Your jacket smells passably of bergamot tea and chalk dust.\""
      },
      {
        speaker: "sofiya",
        text: "\"Four whole months of blossoms and river wind, Petro... let us make every single week count before July.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Certainty",
        text: "\"Every sunbeam and every page, Sofiya.\""
      },
      {
        clearStage: true,
        text: "Above the turquoise bend, swallows wheel back from the south, tracing arcs of freedom across the cloudless Ural sky."
      }
    ],
    next: "milestone_spring_summer_done"
  },

  milestone_spring_summer_intro_c: {
    bg: "river",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Bureaucratic Genius",
        text: "\"Comrade Major, exposure to mountain river spray clearly requires weekly thermal re-equilibration in that fragrant cedar *banya* cabin tucked among the birches. Strictly two personnel per Sunday slot for confidentiality.\""
      },
      {
        stage: {
          left: { char: "klava", mood: "Winking Approval", emote: "🌿" },
          center: { char: "valeria", mood: "Seeing Right Through It!", emote: "😳" },
          right: { char: "sofiya", mood: "Planning Herbal Teas", emote: "🍵" }
        },
        speaker: "klava",
        text: "\"Genius, Professor! Birch *veniki*, wild mint steam, cold kvass on the porch—consider the Sunday reservation ledger open!\""
      },
      {
        speaker: "valeria",
        text: "\"'Thermal re-equilibration,' my foot... Stamp it under Medical Annex Four and don't let Krutov hog the samovar!\""
      },
      {
        speaker: "sofiya",
        text: "\"I shall hang bundles of fresh chamomile and peppermint in the cedar rafters this very afternoon.\""
      },
      {
        clearStage: true,
        text: "With both the sunny Chusovaya River pier and the birch-shaded cedar *banya* unlocked for weekend outings, summer officially begins!"
      }
    ],
    next: "milestone_spring_summer_done"
  },

  // =========================================================================
  // 4A. SUMMER RIVER DATES (bg: "river", music: "jazz" / "comedy")
  // =========================================================================

  // --- VALERIA × SUMMER RIVER ---
  date_valeria_river: {
    bg: "river",
    music: "summer",
    clearStage: true,
    lines: [
      {
        protagMood: "Rowboat Skipper",
        text: "June sunlight turns the Chusovaya River into liquid topaz and emerald glass. Dragonflies with iridescent sapphire wings skim the reeds as I pull the smooth spruce oars of Skiff Number One into a secluded cove beyond the limestone bend."
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Parasol & Navy Two-Piece!", emote: "😳" } },
        text: "Facing me on the cushioned stern seat—shaded beneath a delicate white Crimea lace parasol—sits Major Valeria Voronova in a shockingly chic vintage navy-blue two-piece swimsuit piped in crisp white sailor trim, a sheer silk pareo knotted hastily around her hips."
      },
      {
        speaker: "valeria",
        text: "\"S-Standard Black Sea Fleet hydrographic inspection attire, Bolbochan! Stop staring at my midriff or I shall confiscate both oars and make you swim back to the monastery!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Dazzled Chivalry",
        text: "\"Perish the thought, Citizen Major. I was merely admiring Soviet naval engineering. Had the Black Sea Fleet deployed you on the quarterdeck in forty-one, enemy cruisers would have run aground out of sheer distraction.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Hiding Behind Parasol!", emote: "💢" } },
        speaker: "valeria",
        text: "\"Incorrigible Kyiv smooth-talker! Row five meters left—there is shade beneath that overhanging willow where the watchtower binoculars cannot—ahem—where water-temperature readings are optimal!\""
      },
      {
        text: "Resting the oars inside the brass rowlocks, I let our wooden boat glide with a soft hush right into a floating garden of ivory and gold water-lilies."
      },
      {
        stage: { center: { char: "valeria", mood: "Trailing Fingers in Water", emote: "✨" } },
        text: "Thinking I am busy checking the brass thermometer, Valeria lowers her lace parasol an inch, dips one slender bare foot over the gunwale into the cool turquoise current, and lets out a quiet, unguarded sigh of pure summer contentment."
      },
      {
        speaker: "valeria",
        text: "\"...When I was seventeen in Yalta, before my father's arrest pushed me into the Academy to shield my mother, I used to swim out past the breakwater at dawn until the coast looked no bigger than a teacup.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Soft Understanding",
        text: "\"So that is why the iron Major keeps seashells hidden behind the inkpot on her desk.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Blushing Discovery!", emote: "💓" } },
        speaker: "valeria",
        text: "\"You noticed those?! You have eyes like a hawk behind a gentleman's mustache, Petro... Don't you dare smile at me like that!\""
      },
      {
        music: "comedy",
        shake: true,
        text: "When my mustache twitches despite heroic discipline, Valeria scoops a palmful of sparkling river water and flicks a silver arc straight across my rolled-up linen shirt!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Playful Counter-Salvo",
        protagEmote: "💦",
        text: "\"Mutiny on the high Chusovaya! Citizen Major, firing aquatic ordnance at your oarsman carries perilous consequences in a narrow skiff.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Laughing & Shielding!", emote: "😳" } },
        speaker: "valeria",
        text: "\"Stay on your bench, Prisoner 0404! If you capsize this boat, my lace parasol is classified state property!\""
      },
      {
        text: "The boat rocks gently among the white water-lilies as Valeria clutches her parasol handle with both hands, half-laughing and breathless in the dappled willow light."
      }
    ],
    choicePrompt: "How do you respond to Valeria's playful splash among the water-lilies?",
    choices: [
      {
        label: "🌺 Pluck a white river water-lily instead of splashing back, and tuck it behind her golden braid",
        tag: "Valeria +10💗 | Suspicion -5",
        effects: { affection: { valeria: 10 }, suspicion: -5, dignity: 6 },
        next: "date_valeria_river_a"
      },
      {
        label: "💦 Flick one surgical gentleman's splash back onto her ankle and steady her hand as the skiff rocks",
        tag: "Valeria +9💗 | Core +4%",
        effects: { affection: { valeria: 9 }, bimba: 4 },
        next: "date_valeria_river_b"
      },
      {
        label: "🌊 Promise that one day soon she will swim past a free sea breakwater again—without a uniform",
        tag: "Valeria +10💗 | Dignity +8",
        effects: { affection: { valeria: 10 }, dignity: 8 },
        next: "date_valeria_river_c"
      }
    ]
  },

  date_valeria_river_a: {
    bg: "river",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Velvet Devotion",
        text: "Dipping my hand into the cool current beside the boat, I lift not water, but a single ivory water-lily with a heart of sunlit gold—leaning forward to tuck its stem gently above Valeria's ear."
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Breathless Scarlet", emote: "💗" } },
        speaker: "valeria",
        text: "\"P-Petro... I splashed your shirt and you retaliate with flowers? That violates every rule of tactical engagement!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Smile",
        text: "\"Unconditional chivalry is devastating at close range, Valeria. Especially when ivory petals match your parasol.\""
      },
      {
        text: "Slowly, her fingers rise to touch the cool petals against her braid, her vivid emerald-green eyes softening until they shimmer like sunlit forest leaves."
      },
      {
        speaker: "valeria",
        text: "\"...Row back very slowly, Dr. Bolbochan. I forbid this afternoon to end on schedule.\""
      },
      {
        text: "When we finally dock at twilight, she presses the water-lily carefully between the pages of her pocket ledger like a medal of honor."
      }
    ],
    next: "week_end_step"
  },

  date_valeria_river_b: {
    bg: "river",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Precision Marksman",
        text: "\"Calibrating trajectory for surface tension... fire one!\" I flick three cool diamond droplets squarely onto her bare instep."
      },
      {
        shake: true,
        stage: { center: { char: "valeria", mood: "Squealing Wobble!", emote: "💓" } },
        speaker: "valeria",
        text: "\"Eep—cold! Wait, the skiff is tilting—Petro, catch my wrist!\""
      },
      {
        sfx: "heart",
        text: "I catch both her warm hands effortlessly, guiding her down onto the center thwart right beside me while her forgotten parasol rests safely against the gunwale."
      },
      {
        stage: { center: { char: "valeria", mood: "Pressed Shoulder-to-Shoulder", emote: "😳" } },
        speaker: "valeria",
        text: "\"Hmph... clearly a two-seat bench requires centered ballast. Hold my hand until we reach the pier—strictly for nautical stability!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gallant Obedience",
        text: "\"Aye-aye, Admiral Voronova.\""
      },
      {
        text: "With one oar and Valeria nestled warmly against my shoulder, we drift back down the golden Chusovaya like two runaways on holiday."
      }
    ],
    next: "week_end_step"
  },

  date_valeria_river_c: {
    bg: "river",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Quiet Oath",
        text: "Letting my wet sleeve dry in the sun, I lean my elbows on my knees and meet her gaze steadily. \"Yalta isn't the only warm coast in the world, Valeria. One day soon, you will swim past a sunlit breakwater again with nobody's dossier weighing on your shoulders.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Wistful Tenderness", emote: "💗" } },
        speaker: "valeria",
        text: "\"Careful what you promise an officer who memorizes every word you say, Petro... Because if we ever reach a warm sea together, I intend to race you to the buoy.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gallant Smile",
        text: "\"Deal—provided I get a ten-meter head start for mustache drag.\""
      },
      {
        speaker: "valeria",
        text: "\"Five meters, and not a centimeter more.\""
      },
      {
        text: "Her bright, melodic laugh ripples across the lily pads, lingering in my chest long after we tie our skiff at the twilight pier."
      }
    ],
    next: "week_end_step"
  },

  // --- SOFIYA × SUMMER RIVER ---
  date_sofiya_river: {
    bg: "river",
    music: "summer",
    clearStage: true,
    lines: [
      {
        protagMood: "Sunlit Serenity",
        text: "Downstream from the cooling pier, where weeping silver birches trail green ribbons into knee-deep gravel shallows, the Chusovaya sings over smooth river pebbles like a Ukrainian bandura."
      },
      {
        stage: { center: { char: "sofiya", mood: "Barefoot in Shallows", emote: "🌼" } },
        text: "With her floral summer skirt gathered modestly in one hand and her sandals tied by their ribbons over her shoulder, Dr. Sofiya Vyshnevska wades barefoot through the crystal water—sunlight haloing her chestnut hair."
      },
      {
        speaker: "sofiya",
        text: "\"Take off your boots and roll up your trousers, Petro! The stones are warm near the bank, and the current feels just like the Psel River in July!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Boyish Relief",
        text: "Obligingly unlacing my camp boots on the grassy bank, I step into the bracing, diamond-clear mountain shallows beside her—feeling five years of prison concrete dissolve from my heels in a single breath."
      },
      {
        speaker: "sofiya",
        text: "\"Look down by your ankle—silver river minnows! They aren't afraid of us at all.\""
      },
      {
        music: "tender",
        stage: { center: { char: "sofiya", mood: "Weaving Wildflowers", emote: "🌸" } },
        text: "Settling beneath the dappled shade of an ancient weeping birch, Sofiya opens a birch-bark basket brimming with tiny, intensely fragrant wild woodland strawberries (*sunytsi*) and freshly gathered meadow stems."
      },
      {
        speaker: "sofiya",
        text: "\"Open up, Chief Designer—one berry for every differential equation you solved this week. Careful, wild Ural strawberries taste twice as sweet because they have to hurry through a short summer.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Savoring Sweetness",
        text: "When she places a sun-warmed ruby berry directly against my lips, it bursts with wild honeyed tartness—and her fingertips linger for a heartbeat against the corner of my mustache."
      },
      {
        text: "While her nimble chemist's fingers braid white chamomile, blue cornflowers, and wild mint into a delicate summer *vinok* wreath, I open Prof. Ostap's pocket notebook of Maksym Rylsky's summer sonnets."
      },
      {
        speaker: "bolbochan",
        protagMood: "Poetic Baritone",
        text: "\"*'Sweet is the world, like first water from a country well; clear is the sky above golden rye...'*\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Crowned in Cornflowers", emote: "💗" } },
        text: "Sofiya sets the finished crown of chamomile and blue cornflowers upon her chestnut waves, then leans quietly against my shoulder as our bare feet dangle above the sparkling minnows."
      },
      {
        speaker: "sofiya",
        text: "\"Tell me honestly, Petro... when *Ivana Kupala* arrives next month and I set a flower wreath upon this current by candlelight, whose hands should catch it downstream?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Heart Stirred",
        text: "Her hazel eyes lift to mine behind wire-rimmed lenses, luminous with quiet courage."
      },
      {
        protagMood: "Tender Certainty",
        protagEmote: "💗",
        text: "A gentle summer breeze scatters white birch catkins across the water between us, waiting for my answer."
      }
    ],
    choicePrompt: "How do you answer Sofiya beneath the weeping river birches?",
    choices: [
      {
        label: "🌸 Promise you will wade waist-deep into the midnight river yourself before letting her wreath drift past",
        tag: "Sofiya +10💗 | Samizdat +1",
        effects: { affection: { sofiya: 10 }, samizdat: 1, dignity: 6 },
        next: "date_sofiya_river_a"
      },
      {
        label: "🍓 Weave a tiny matching cornflower boutonniere for her wrist and feed her the sweetest wild strawberry",
        tag: "Sofiya +9💗 | Core +4%",
        effects: { affection: { sofiya: 9 }, bimba: 4 },
        next: "date_sofiya_river_b"
      },
      {
        label: "📖 Read the rest of the summer sonnet softly with your arm around her waist until sunset",
        tag: "Sofiya +10💗 | Suspicion -5",
        effects: { affection: { sofiya: 10 }, suspicion: -5 },
        next: "date_sofiya_river_c"
      }
    ]
  },

  date_sofiya_river_a: {
    bg: "river",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Steadfast Heart",
        text: "\"You need not worry about the current, Sofiya. Even if the Chusovaya ran fast as a cataract on Kupala night, I would wade into the middle of the river before letting your chamomile crown pass me by.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Radiant Blush", emote: "💓" } },
        speaker: "sofiya",
        text: "\"Oh, Petro... do not make promises like that unless you mean to keep my cold hands warm for the next fifty winters too.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Smile",
        text: "\"Check my calculations in fifty winters, Dr. Vyshnevska. You will find zero rounding error.\""
      },
      {
        speaker: "sofiya",
        text: "\"Then I shall weave extra periwinkle into my wreath so it shines brightest on the water.\""
      },
      {
        text: "She presses a soft, strawberry-sweet kiss against my cheek, leaving us hand-in-hand beneath the whispering silver birches until evening gold paints the cliffs."
      }
    ],
    next: "week_end_step"
  },

  date_sofiya_river_b: {
    bg: "river",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Careful Artisan",
        text: "Choosing three sky-blue cornflowers and a sprig of fragrant river mint, I knot a slender bracelet gently around Sofiya's wrist before offering her the largest crimson berry left in the birch basket."
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Touched & Glowing", emote: "🌸" } },
        speaker: "sofiya",
        text: "\"Look how neatly you tied a weaver's knot! Who knew Kyiv's strictest theoretical physicist had the hands of a summer poet?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Warmth",
        text: "\"Only when inspired by Kharkiv's finest radiochemist.\""
      },
      {
        speaker: "sofiya",
        text: "\"I am going to press this cornflower bracelet inside my lab journal tonight so June never fades.\""
      },
      {
        text: "Walking barefoot back along the warm pebble bar, she keeps her cornflower-banded wrist laced securely through my arm the entire way home."
      }
    ],
    next: "week_end_step"
  },

  date_sofiya_river_c: {
    bg: "river",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Hushed Devotion",
        text: "Drawing her gently closer against my side beneath the birch canopy, I turn the tissue-thin page with one hand while my other rests warmly at her waist, reading stanza after stanza to the rhythm of the rapids."
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Eyes Closed in Peace", emote: "💗" } },
        speaker: "sofiya",
        text: "\"Your voice makes every line sound as if the war were already over, Petro... Stay just like this until the swallows go to sleep.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Promise",
        text: "\"Gladly, Sofiya. The equations can wait until Monday; today belongs to us.\""
      },
      {
        text: "Her chamomile crown brushes my chin, perfuming the warm river twilight with honeyed blossoms and unhurried peace."
      },
      {
        text: "When we finally tie our sandals at dusk, two wild strawberries remain saved in a folded birch leaf inside my pocket."
      }
    ],
    next: "week_end_step"
  },

  // --- DARYA × SUMMER RIVER ---
  date_darya_river: {
    bg: "river",
    music: "summer",
    clearStage: true,
    lines: [
      {
        protagMood: "Shading Eyes in Awe",
        protagEmote: "☀️",
        text: "\"HEY PROFESSOR MUSTACHE! WATCH THIS PIKE DIVE FROM SIX METERS!\""
      },
      {
        stage: { center: { char: "darya", mood: "Sun-Kissed Olympiad!", emote: "🏊‍♀️" } },
        text: "High atop the sun-bleached limestone bluff overhanging the Chusovaya swimming hole stands Sergeant Darya Gromova in a crimson athletic Dynamo one-piece swimsuit—sunlight gleaming across sculpted shoulders, tanned athletic legs, and a grin wide enough to outshine July."
      },
      {
        sfx: "stamp",
        text: "Springing off the cliff edge like a bronze Greek javelin champion, Darya executes a textbook swan-pike midair and slices cleanly into the deep emerald pool with barely a ripple—surfacing three seconds later shaking sparkling water droplets from her cropped hair!"
      },
      {
        stage: { center: { char: "darya", mood: "Treading Water & Grinning", emote: "😁" } },
        speaker: "darya",
        text: "\"WOOHOO! Twenty-two degrees and clean as snowmelt! Stop guarding your towel on the bank like an old academy dean, Petro—race me to that flat sun-rock across the cove!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Competitive Pride",
        text: "\"Very well, Sergeant! Though for the record, I won the 1931 Kyiv Polytechnic breaststroke pennant—prepare to eat hydrodynamic wake!\""
      },
      {
        text: "Plunging into the exhilarating turquoise current in swimming trunks, I match Darya stroke-for-stroke halfway across the sparkling pool, spray flying in rainbows around us—until I touch down on a submerged gravel bar near the boulder and—"
      },
      {
        shake: true,
        protagMood: "Ambush Victim!",
        protagEmote: "🦀",
        speaker: "bolbochan",
        text: "\"*Gah!* Good Lord—something armored down there just clamped onto my left big toe like an NKVD pair of pliers!\""
      },
      {
        stage: { center: { char: "darya", mood: "Lifeguard Rescue Mode!", emote: "❗" } },
        speaker: "darya",
        text: "\"Aha—a grumpy Ural river crayfish defending his pebble! Hold still, Professor, bodyguard extraction incoming!\""
      },
      {
        sfx: "heart",
        text: "Before I can even hop on one foot, Darya surges up out of the waist-deep eddies, scoops me effortlessly off my feet in a bridal carry as if I weighed no more than a willow twig, and deposits me atop the broad, sun-baked granite boulder!"
      },
      {
        stage: { center: { char: "darya", mood: "Inspecting Toe... Then Blushing!", emote: "😳" } },
        text: "Kneeling beside me with water streaming down her sun-warmed collarbones, she shoos the indignant miniature crayfish safely back into the reeds—then suddenly blinks as she realizes my hand is still braced around her bare shoulder and our faces are six inches apart."
      },
      {
        speaker: "darya",
        text: "\"U-Uh... toe intact! Zero casualties! S-Sorry for hoisting you like an artillery shell, Petro, my arms just reacted before my brain asked permission...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Disarmed Grin",
        text: "\"Do not apologize, Sergeant. Being swept off my feet by a crimson lifeguard was nowhere in my morning calculations.\""
      },
      {
        stage: { center: { char: "darya", mood: "Fierce Blush!", emote: "💓" } },
        speaker: "darya",
        text: "\"S-Sweep—I didn't *sweep*, it was a regulation tactical lift!\""
      },
      {
        protagMood: "Charmed & Disarmed",
        protagEmote: "💗",
        text: "The granite slab radiates afternoon warmth beneath us as beads of river water glisten on Darya's crimson cheeks."
      }
    ],
    choicePrompt: "How do you thank your powerhouse lifeguard atop the sunny river rock?",
    choices: [
      {
        label: "🏅 Crown her 'Undisputed Chusovaya Champion' and drape your warm dry towel gently around her shoulders",
        tag: "Darya +10💗 | Battalion +5",
        effects: { affection: { darya: 10 }, battalion: 5, dignity: 4 },
        next: "date_darya_river_a"
      },
      {
        label: "😊 Tell her honestly how breathtaking she looked diving against the summer sky like a bronze goddess",
        tag: "Darya +10💗 | Suspicion -4",
        effects: { affection: { darya: 10 }, suspicion: -4 },
        next: "date_darya_river_b"
      },
      {
        label: "🦀 Challenge her to sunbathe side-by-side on the warm rock and trade childhood river stories",
        tag: "Darya +9💗 | Core +4%",
        effects: { affection: { darya: 9 }, bimba: 4, dignity: 5 },
        next: "date_darya_river_c"
      }
    ]
  },

  date_darya_river_a: {
    bg: "river",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Warm Gallantry",
        text: "Reaching for my sun-heated linen towel, I drape it carefully over Darya's wet shoulders and gently pat dry a droplet clinging to the tip of her nose. \"Ten out of ten for the cliff dive, Dasha, and eleven out of ten for rescuing frail physicists from crustacean tyranny.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Short-Circuiting Blush!", emote: "💓" } },
        speaker: "darya",
        text: "\"H-Hey! You're the wounded swimmer, why are you toweling ME off like some porcelain ballerina?! ...Don't stop though, the towel smells really warm.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Care",
        text: "\"Even lifeguards get chilly in canyon wind, Dasha.\""
      },
      {
        text: "Wrapping both of us inside the wide cotton towel on the hot granite boulder, she leans her damp head shyly against my shoulder while dragonflies hum over the rapids."
      },
      {
        speaker: "darya",
        text: "\"Best Sunday patrol of my whole hitch, Petro. Crayfish included.\""
      }
    ],
    next: "week_end_step"
  },

  date_darya_river_b: {
    bg: "river",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Sincere Admiration",
        text: "\"Truthfully, Dasha, the crayfish only caught me because I lost count of my strokes watching you dive off that limestone cliff. Against the blue sky, you looked magnificent.\""
      },
      {
        sfx: "heart",
        shake: true,
        stage: { center: { char: "darya", mood: "Steam Rising From Ears!", emote: "😳" } },
        speaker: "darya",
        text: "\"M-Magnificent?! Me?! Guys in my regiment usually say 'terrifying' or 'built like a T-34 turret'! You can't drop poetry ambushes on an NCO without a warning flare, Petro!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Smile",
        text: "\"Consider yourself permanently warned, Dasha.\""
      },
      {
        speaker: "darya",
        text: "\"...Say it one more time on the walk back and I'll carry you all the way up the monastery hill too.\""
      },
      {
        text: "Too flustered to dive again, she sits beside me kicking crystal spray with her heels, sneaking happy sideways glances at me all afternoon."
      }
    ],
    next: "week_end_step"
  },

  date_darya_river_c: {
    bg: "river",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Sun-Lazy Composure",
        text: "Stretching out on the sun-toasted granite slab, I pat the warm stone beside me. \"Truce with the crayfish, Sergeant. Tell me where you learned to swim like a torpedo.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Sunny Nostalgia", emote: "☀️" } },
        speaker: "darya",
        text: "\"The Yenisei River outside Krasnoyarsk! My three big brothers bet five kopeks I couldn't swim across the log-raft channel—so I swam across AND back carrying our dog!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Chuckling",
        text: "\"Now I feel considerably better about being carried across one cove.\""
      },
      {
        speaker: "darya",
        text: "\"Hey, you squirmed way less than the dog! Plus you have a much fancier mustache.\""
      },
      {
        text: "Our knuckles brush on the warm stone as afternoon sun bakes the river mist from our skin, easy laughter echoing down the canyon."
      }
    ],
    next: "week_end_step"
  },

  // --- MARTA × SUMMER RIVER ---
  date_marta_river: {
    bg: "river",
    music: "summer",
    clearStage: true,
    lines: [
      {
        protagMood: "Safety Observer",
        protagEmote: "🦆",
        text: "Every peaceful Sunday beach along the Chusovaya enjoys gentle lapping waves—except our pebble spit, which currently sounds like a Swiss watch factory mated with an outboard torpedo."
      },
      {
        stage: { center: { char: "marta", mood: "Sunhat Over Goggles!", emote: "👒" } },
        text: "Crouched at the water's edge in a ruffled polka-dot summer playsuit—crowned by an enormous floppy straw sunhat strapped precariously *directly over* her brass welding goggles—is Marta 'Frau Blitz' Lindemann."
      },
      {
        speaker: "marta",
        text: "\"Witness naval history, Assistant Bolbochan! Behold Prototype MK-IV: the **Relativistic Clockwork Hydro-Duck**! Powered by two stolen gramophone mainsprings and a miniature Archimedes cavitation screw!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Scientific Concern",
        text: "\"Marta, why did you paint angry eyebrows on a tin decoy duck, and why is its tailpipe hissing pressurized Seltzer gas?\""
      },
      {
        stage: { center: { char: "marta", mood: "Mad Admiral Pose!", emote: "⚡" } },
        speaker: "marta",
        text: "\"Hydrodynamic intimidation! If this scale test succeeds, we could tow three physicists and an espresso machine clear to the Caspian Sea! Releasing safety pawl in three... two... *FEUER!*\""
      },
      {
        sfx: "geiger",
        shake: true,
        text: "*WHIRRRRR-SPLASH-BRRRRRR!* The tin Hydro-Duck rockets four meters across the turquoise eddy, hits a submerged river stone, executes a triumphant three-sixty barrel roll, and blasts a geyser of icy mountain water straight over Marta's giant straw sunhat!"
      },
      {
        stage: { center: { char: "marta", mood: "Drowned Kittens & Goggles", emote: "💦" } },
        speaker: "marta",
        text: "\"...Pfft-blub! Betrayed! Betrayed by my own aquatic creation! Wait—my waterproof notebook! Petro, rescue the duck before it achieves escape velocity down the rapids!\""
      },
      {
        text: "Wading swiftly out to mid-shin, I scoop the furiously paddling clockwork tin duck out of an eddy by its brass neck, click off its mainspring, and carry it back to its soaked, shivering inventor."
      },
      {
        music: "tender",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Wrapped in Petro's Shirt", emote: "😳" } },
        text: "Unbuttoning my dry, sun-warmed white linen overshirt, I drape it around Marta's petite shoulders—the cuffs hanging charmingly past her fingertips—and lift her fogged brass goggles up onto the brim of her drooping straw hat."
      },
      {
        speaker: "marta",
        text: "\"H-Hey... your shirt is gigantic. And warm. Like sitting inside a freshly ironed cloud...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Amusement",
        text: "With my pocket handkerchief, I dab a glistening river drop from her pale cheek. \"Without five layers of soot and goggles, Frau Blitz, you look remarkably like a twenty-two-year-old girl enjoying summer.\""
      },
      {
        stage: { center: { char: "marta", mood: "Crimson Overdrive!", emote: "💓" } },
        speaker: "marta",
        text: "\"S-Silence! My pulse rate is merely elevated by sudden cold-water vasoconstriction—NOT because you look unfairly dashing in rolled sleeves!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warmly Unconvinced",
        text: "\"Naturally. Vasoconstriction frequently turns one's ears bright pink.\""
      },
      {
        text: "Marta tugs the oversized collar of my linen shirt up to the tip of her nose, peeking over the fabric with wide, flustered violet-grey eyes."
      }
    ],
    choicePrompt: "How do you dry off your soaked mad-scientist genius by the sunny river?",
    choices: [
      {
        label: "👕 Button the top collar of your oversized linen shirt snugly under her chin and sit close in the sun",
        tag: "Marta +10💗 | Core +5%",
        effects: { affection: { marta: 10 }, bimba: 5 },
        next: "date_marta_river_a"
      },
      {
        label: "🦆 Co-design a stabilizing rudder for the Hydro-Duck together in the warm riverside sand",
        tag: "Marta +9💗 | Core +6% | Suspicion -3",
        effects: { affection: { marta: 9 }, bimba: 6, suspicion: -3 },
        next: "date_marta_river_b"
      },
      {
        label: "☀️ Coax her straw sunhat off for five minutes so Prague sunlight can warm her nose",
        tag: "Marta +10💗 | Dignity +6",
        effects: { affection: { marta: 10 }, dignity: 6 },
        next: "date_marta_river_c"
      }
    ]
  },

  date_marta_river_a: {
    bg: "river",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Protective Warmth",
        text: "Fastening the top mother-of-pearl button gently beneath her chin, I sit beside her on a sun-warmed driftwood log and pull her close until she stops shivering."
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Snuggled & Tiny", emote: "💗" } },
        speaker: "marta",
        text: "\"...Empirical observation: Assistant Bolbochan radiates approximately ninety-eight watts of surprisingly comforting thermal energy. Permission granted to remain docked for twenty minutes.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Soft Chuckle",
        text: "\"Take thirty, Marta. The river isn't going anywhere.\""
      },
      {
        speaker: "marta",
        text: "\"...Also, I am confiscating this shirt until Tuesday. For laundry calibration.\""
      },
      {
        text: "Clutching her rescued tin duck in her lap and flapping my oversized shirt cuffs contentedly, she drifts half-asleep against my arm in the golden breeze."
      }
    ],
    next: "week_end_step"
  },

  date_marta_river_b: {
    bg: "river",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Playful Collaborator",
        text: "Picking up a smooth willow twig, I sketch a twin-keel hydrofoil profile in the damp sand at our feet. \"Your propulsion torque is brilliant, Marta—it merely needs a Kravchuk-Lindemann stabilizing keel.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Sparkling Genius Eyes!", emote: "✨" } },
        speaker: "marta",
        text: "\"'Kravchuk-Lindemann'—wait, put 'Bolbochan-Lindemann' on the patent! Look how cleanly that cancels yaw turbulence!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Proud Partner",
        text: "Fashioning a tiny copper shim from my pocketknife, I slot the new keel under the tin duck's belly and hand her the winding key."
      },
      {
        speaker: "marta",
        text: "\"Behold! Smooth laminar triumph! Take notes, Stockholm!\""
      },
      {
        text: "On Launch Two, the modified tin Hydro-Duck purrs majestically across the glassy pool without flipping once—earning a triumphant high-five that turns into linked fingers."
      }
    ],
    next: "week_end_step"
  },

  date_marta_river_c: {
    bg: "river",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gentle Persuasion",
        text: "Untying the satin ribbon beneath her chin, I lift the soggy straw sunhat and goggles onto the driftwood beside us, letting dappled afternoon sun kiss her tousled hair. \"Five minutes of gentle Ural sunshine won't vaporize you, Marta. Look—three freckles already.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Blinking in Golden Light", emote: "💓" } },
        speaker: "marta",
        text: "\"Freckles?! Outrageous solar graffiti! ...Though my father used to take me rowing on the Vltava in Prague on June Sundays just like this. I had forgotten how warm real air feels.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Promise",
        text: "\"Then we will practice remembering every Sunday until you see the Vltava bridges again.\""
      },
      {
        speaker: "marta",
        text: "\"...You had better come to Prague too, Assistant. Somebody has to carry my oscilloscopes across Charles Bridge.\""
      },
      {
        text: "For once, Frau Blitz has no theatrical villain laugh—only a small, luminous smile hidden inside the collar of my shirt."
      }
    ],
    next: "week_end_step"
  },

  // --- KLAVA × SUMMER RIVER ---
  date_klava_river: {
    bg: "river",
    music: "summer",
    clearStage: true,
    lines: [
      {
        protagMood: "Pleasantly Kidnapped",
        text: "\"Close your eyes for three more paces, Professor... mind the fern root... and *voilà*: Arcadia Beach, Ural branch!\""
      },
      {
        stage: { center: { char: "klava", mood: "Odessa Riviera Queen", emote: "🥂" } },
        text: "Beyond a curtain of wild honeysuckle and limestone boulders, Klavdiya 'Klava' Zaitseva has transformed a hidden sandy cove into a miniature Black Sea resort—complete with a striped canvas hammock slung between two pines, an Oriental rug, and glowing birch-charcoal embers!"
      },
      {
        item: "salo",
        speaker: "klava",
        text: "Wearing an emerald-green halter sundress and cat-eye sunglasses perched in her raven curls, Klava turns sizzling lamb-and-onion *shashlik* skewers alongside thin appetizers of smoked garlic *salo* on toasted rye."
      },
      {
        speaker: "bolbochan",
        protagMood: "Astounded Admiration",
        text: "\"Klava, we are four hundred kilometers inside a restricted military zone. Where in heaven's name did you acquire marinated shashlik—and what is that green glass bottle wedged between two mossy rocks in the rapids?\""
      },
      {
        item: null,
        stage: { center: { char: "klava", mood: "Popping the Cork", emote: "😏" } },
        speaker: "klava",
        text: "\"Pre-war 1939 Massandra dry white from Crimea, chilled to an exact nine degrees Celsius by Mother Chusovaya herself! Trade secret: the garrison colonel needed spare carburetor needles for his staff car, and I needed a Sunday worthy of my favorite physicist.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Raising a Skewer",
        text: "\"If Odessa ever elects a Prime Minister, Klavdiya, my vote is already cast.\""
      },
      {
        text: "We feast barefoot on the Oriental rug—smoky rosemary shashlik, crisp river-chilled white wine in cut-glass tumblers, and golden sunlight flickering across the emerald current."
      },
      {
        stage: { center: { char: "klava", mood: "Lounging in Hammock", emote: "🌿" } },
        text: "Afterward, Klava kicks off her espadrilles and stretches languidly across the wide canvas hammock, patting the sun-dappled weave beside her with a slow, teasing smile."
      },
      {
        speaker: "klava",
        text: "\"Come test the tensile strength of Soviet sailcloth, Petro. Doctor's orders—no slide rules, no escape schematics, and zero brooding for forty-five minutes.\""
      },
      {
        sfx: "heart",
        text: "When I settle into the hammock beside her, the canvas sways gently inward until her warm bare shoulder rests flush against my chest, smelling of honeysuckle, woodsmoke, and crisp Crimean grapes."
      },
      {
        music: "tender",
        stage: { center: { char: "klava", mood: "Quietly Unguarded", emote: "💗" } },
        speaker: "klava",
        text: "\"...Funny thing, Professor. In Odessa I knew fifty clever men who could buy a table on Deribasovskaya Street. Not one of them ever made me feel safe enough to close my eyes in broad daylight the way you do.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Soft Voice",
        text: "\"Even the sharpest smuggler deserves a harbor where nobody asks the price, Klava.\""
      },
      {
        stage: { center: { char: "klava", mood: "Tracing His Lapel", emote: "💓" } },
        speaker: "klava",
        text: "\"Mmm... careful, darling, or I might make this harbor permanent.\""
      },
      {
        protagMood: "Warm Tenderness",
        protagEmote: "💗",
        text: "Above our gently swaying hammock, pine boughs whisper in the warm breeze while the river murmurs over smooth stones."
      }
    ],
    choicePrompt: "How do you spend this lazy summer hour in the riverside hammock with Klava?",
    choices: [
      {
        label: "🥂 Clink wine glasses to Odessa's sea breeze and slip your arm securely beneath her shoulders so she can nap",
        tag: "Klava +10💗 | Rubles +10",
        effects: { affection: { klava: 10 }, rubles: 10, dignity: 6 },
        next: "date_klava_river_a"
      },
      {
        label: "🌿 Tease the 'untouchable Odessa smuggler' gently back about going soft on a penniless prisoner",
        tag: "Klava +9💗 | Suspicion -6",
        effects: { affection: { klava: 9 }, suspicion: -6 },
        next: "date_klava_river_b"
      },
      {
        label: "🌊 Thank her quietly for tracking Kolyma rail dispatches for your father even amid her carefree smiles",
        tag: "Klava +10💗 | Samizdat +1",
        effects: { affection: { klava: 10 }, samizdat: 1, dignity: 7 },
        next: "date_klava_river_c"
      }
    ]
  },

  date_klava_river_a: {
    bg: "river",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Steady Sanctuary",
        text: "Touching my glass softly to hers, I set both tumblers down on a flat stone and draw my arm warmly beneath her shoulders as the hammock rocks. \"Close your eyes, Klavdiya. Today the sentry watch belongs to me.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Purring Contentment", emote: "💓" } },
        speaker: "klava",
        text: "\"Careful, Petro... spoil a black-market girl with honest tenderness and you'll never get rid of her.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Smile",
        text: "\"I have zero intention of trying.\""
      },
      {
        speaker: "klava",
        text: "\"Wake me when the shadows reach the water-mint...\""
      },
      {
        text: "With a soft sigh against my collarbone, Odessa's sharpest survivor falls peacefully asleep in my arms while golden river reflections dance through the pines."
      }
    ],
    next: "week_end_step"
  },

  date_klava_river_b: {
    bg: "river",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Velvet Banter",
        text: "\"What would the Rear Admirals of Odessa say if they knew the legendary Klavdiya Zaitseva spent a bottle of thirty-nine Massandra on a physicist whose net worth is twelve ration coupons?\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Playful Blush", emote: "😘" } },
        speaker: "klava",
        text: "\"They'd say I finally learned to invest in long-term gold instead of brass bathtubs, handsome.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Chivalrous Wit",
        text: "\"High-yield dividends guaranteed once we leave barbed wire behind.\""
      },
      {
        speaker: "klava",
        text: "\"Oh, I intend to collect every kopek of interest, Professor.\""
      },
      {
        text: "Tracing the curl of my mustache playfully with one fingertip, she shares the last sun-dappled splash of Crimean wine before we pack our secret cove without a trace."
      }
    ],
    next: "week_end_step"
  },

  date_klava_river_c: {
    bg: "river",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Deep Gratitude",
        text: "\"You act as though everything is a carefree hustle, Klava. Yet Sofiya told me you stayed awake three nights decoding Dalstroy freight manifests looking for my father's camp column. Thank you.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Caught Being Noble", emote: "💗" } },
        speaker: "klava",
        text: "\"...Sofiya talks too much when she drinks rosehip tea. Listen to me, Petro: trains go east, which means trains come west too. When our day comes, nobody we love stays behind on my watch.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Moved Sincerity",
        text: "\"You have the biggest heart in this entire valley, Klavdiya Zaitseva.\""
      },
      {
        speaker: "klava",
        text: "\"Shh—don't ruin my street credibility where the squirrels can hear!\""
      },
      {
        text: "I press her warm fingers to my lips in quiet gratitude, earning the rarest treasure in Object-404: Klava blushing speechless in the summer sun."
      }
    ],
    next: "week_end_step"
  },

  // =========================================================================
  // 4B. PRIVATE / COZY COUPLE BANYA DATES (bg: "banya", music: "tender" / "comedy")
  // =========================================================================

  // --- VALERIA × PRIVATE CEDAR BANYA ---
  date_valeria_banya: {
    bg: "banya",
    item: "venik",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Steamed & Relaxed",
        text: "Summer rain patters softly on the shingled roof of the reserved officers' cedar *banya* down by the birch grove, filling the warm timber anteroom (*predbannik*) with the intoxicating scent of resinous pinewood, dried linden blossoms, and fresh river steam."
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Unbraided & Rosy-Cheeked!", emote: "😳" } },
        text: "Across the carved wooden table—fresh from her turn in the cedar steam chamber—sits Major Valeria Voronova wrapped modestly from throat to ankle in a thick snowy linen bathrobe, her damp golden hair completely unbraided and tumbling in soft waves past her shoulders."
      },
      {
        speaker: "valeria",
        text: "\"D-Do not look at me so directly, Prisoner Bolbochan! Without my peaked cap and collar tabs, I feel entirely... un-statutory! This is strictly post-exposure heavy-water decontamination under Medical Annex Four!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Enchanted Composure",
        text: "\"Of course, Citizen Major. Though if State Security knew how disarming you look with pink steam-cheeks and loose golden hair, they would classify birch bathhouses as a counter-revolutionary hazard.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Fussing With Hair!", emote: "💓" } },
        speaker: "valeria",
        text: "\"Hush and pour the tea before my ears catch fire again! Honestly, I keep reaching up to adjust a cap visor that isn't there...\""
      },
      {
        item: "ribs",
        text: "From the brass samovar steaming on the sideboard, I pour two fragrant porcelain cups of golden linden-blossom tea with wild honey—then slip a translucent turquoise X-ray *'bone record'* onto the lounge's portable wind-up gramophone."
      },
      {
        speaker: "valeria",
        text: "\"Wait... is that Debussy's *Clair de Lune* pressed onto a hospital clavicle X-ray?! Zaitseva's contraband knows no fear of God or Beria!\""
      },
      {
        item: null,
        speaker: "bolbochan",
        protagMood: "Gentle Smile",
        text: "\"Consider it confiscated into your personal custody, Valeria. Drink while the linden honey is hot.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Melting Into Steam Glow", emote: "✨" } },
        text: "Cradling the warm porcelain cup in both hands as soft piano notes crackle lazily beneath the rain on the roof, Valeria's iron-straight shoulders finally drop two full inches—a dreamy, almost sleepy warmth softening her emerald-green eyes."
      },
      {
        speaker: "valeria",
        text: "\"...Six months ago, Petro, I slept with a Nagant revolver under my pillow because every Moscow inspector arrives expecting treachery. Sitting here listening to rain on cedar shingles with you... it is the first hour in three years my neck hasn't ached.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Empathy",
        text: "\"Carrying a whole town's survival behind an iron mask is heavy work, Valeria.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Softly Vulnerable", emote: "💗" } },
        speaker: "valeria",
        text: "\"...Much lighter when someone sees through the mask without trying to use it against me.\""
      },
      {
        text: "A stray lock of damp golden hair slips forward across her flushed cheek toward her teacup, and she blinks drowsily without her usual crisp reflexes."
      },
      {
        protagMood: "Protective Tenderness",
        protagEmote: "💗",
        text: "The brass samovar purrs softly in the lantern glow between us."
      }
    ],
    choicePrompt: "How do you tend to the delightfully flustered Major in the warm cedar lounge?",
    choices: [
      {
        label: "💛 Gently brush the damp golden lock behind her ear and tell her she never needs armor here",
        tag: "Valeria +10💗 | Suspicion -6",
        effects: { affection: { valeria: 10 }, suspicion: -6, dignity: 6 },
        next: "date_valeria_banya_a"
      },
      {
        label: "🍯 Offer to comb and loosely braid her damp hair with a warm cedar towel so she doesn't catch chill",
        tag: "Valeria +10💗 | Core +4%",
        effects: { affection: { valeria: 10 }, bimba: 4 },
        next: "date_valeria_banya_b"
      },
      {
        label: "🎶 Invite her to slow-dance barefoot on the warm pine floorboards to the crackling X-ray Debussy",
        tag: "Valeria +9💗 | Dignity +8",
        effects: { affection: { valeria: 9 }, dignity: 8 },
        next: "date_valeria_banya_c"
      }
    ]
  },

  date_valeria_banya_a: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Quiet Tenderness",
        text: "Reaching gently across the corner of the cedar table, I tuck the damp golden strand smoothly behind her ear, my thumb brushing the warm rose glow of her cheekbone. \"Leave the armor on the coat peg for an hour, Valeria. Here you are just Valeria.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Leaning Into Touch", emote: "💗" } },
        speaker: "valeria",
        text: "\"...Unfair man. Do you have any idea how impossible it is to glare at you tomorrow morning after you touch my cheek like that?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Murmur",
        text: "\"You will manage an heroic frown by nine-fifteen. And I will know the secret underneath it.\""
      },
      {
        speaker: "valeria",
        text: "\"Pour me half a cup more of linden tea, Petro... before I remember my rank.\""
      },
      {
        text: "Resting her palm briefly over my wrist against her cheek, she drinks her honeyed tea in blissful, unguarded silence."
      }
    ],
    next: "week_end_step"
  },

  date_valeria_banya_b: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Domestic Care",
        text: "\"Evening air off the river turns brisk after steam, Valeria. Sit on the low cedar bench—my mother taught me to dry long hair without pulling a single knot.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Bashful Surrender", emote: "💓" } },
        speaker: "valeria",
        text: "\"A prisoner combing his commanding officer's hair?! If Beria's portrait saw this it would fall off the wall... B-Be gentle near the temples.\""
      },
      {
        text: "With a warm linen towel and slow, rhythmic care, I blot the pearly moisture from her silk-fine blonde waves and gather them into a loose, comfortable evening braid."
      },
      {
        speaker: "valeria",
        text: "\"...You are dangerously good at taking care of people, Petro Bolbochan.\""
      },
      {
        text: "When we step out beneath one shared umbrella into the fragrant birch lane, her shoulder stays pressed warmly against mine all the way back."
      }
    ],
    next: "week_end_step"
  },

  date_valeria_banya_c: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Kyiv Salon Grace",
        text: "Rising in my linen banya tunic and trousers, I offer a courtly hand as Debussy's *Clair de Lune* shimmers softly from the bone-record. \"No jackboots to click today, Madame Major—just warm pine boards and two minutes before the needle runs out.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Swaying in Warmth", emote: "💗" } },
        speaker: "valeria",
        text: "\"Dancing in bathrobes to contraband French impressionism... Heaven help me, Petro, lead.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Soft Smile",
        text: "\"See how effortlessly you follow when you stop commanding the floor?\""
      },
      {
        speaker: "valeria",
        text: "\"Only with you. Never expect it twice... until next Sunday.\""
      },
      {
        text: "Barefoot on smooth, sun-scented cedar planks, Valeria rests her warm forehead briefly against my shoulder as we sway slowly until the last piano chord fades into summer rain."
      }
    ],
    next: "week_end_step"
  },

  // --- SOFIYA × PRIVATE CEDAR BANYA ---
  date_sofiya_banya: {
    bg: "banya",
    item: "venik",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Herbal Sanctuary",
        text: "Never trust an ordinary stoker with a *banya* stove when you can invite a Kharkiv radiochemist raised on Ukrainian apothecary lore."
      },
      {
        stage: { center: { char: "sofiya", mood: "Herbalist Glow", emote: "🌿" } },
        text: "Inside the amber-lit cedar anteroom after our gentle herbal steam session, Dr. Sofiya Vyshnevska—wrapped in an embroidered white linen robe with her spectacles set aside and her chestnut hair misted with dew—stirs a copper ladle of wild river mint, chamomile, and thyme."
      },
      {
        speaker: "sofiya",
        text: "\"Breathe deeply through your nose, Petro. Peppermint clears coal dust from the lungs, chamomile quiets overworked nerves, and birch leaf draws every winter ache straight out of your shoulders.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Reborn Physicist",
        text: "\"I swear my spine just grew two centimeters taller, Sofiya. Even my mustache feels twenty-two again.\""
      },
      {
        item: "dishes",
        stage: { center: { char: "sofiya", mood: "Pouring Honey Uzvar", emote: "🍵" } },
        text: "On the scrubbed pine table between us, Sofiya sets out a wooden tray holding chilled smoky-pear *uzvar* sweetened with clover honey, a stoneware jar of tart sour-cherry preserves, and warm poppy-seed buns."
      },
      {
        speaker: "sofiya",
        text: "\"In Ukraine, after the Saturday bathhouse, my aunt always served cold fruit *uzvar* and cherry jam on a spoon. Sit beside me while your hair is still damp—otherwise you will flatten it under your cap.\""
      },
      {
        item: null,
        sfx: "heart",
        text: "When she sits close on the smooth cedar bench without her wire-rimmed spectacles, I notice for the hundredth time how luminous and deep her warm hazel-brown eyes are—flecked with gold in the lantern light."
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Wonder",
        text: "Lifting the corner of a clean linen hand-towel, I gently blot three pearly droplets shimmering along her collarbone and the curve of her neck."
      },
      {
        stage: { center: { char: "sofiya", mood: "Softly Blushing", emote: "💓" } },
        speaker: "sofiya",
        text: "\"Petro... without my spectacles, everything more than an arm's length away turns into soft watercolor. Which means right now, the entire world consists solely of you.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Deep Affection",
        text: "\"Then I had better stay well within an arm's length, Sofiya.\""
      },
      {
        speaker: "sofiya",
        text: "\"Promise me you will. Even when the world grows loud again.\""
      },
      {
        text: "She tilts her damp chestnut waves lightly against my shoulder, breathing the sweet herbal warmth rising from the cedar walls."
      },
      {
        protagMood: "Heart Full",
        protagEmote: "💗",
        text: "Warm chamomile-and-mint vapor curls lazily around the lantern glass as her fingers rest lightly over mine beside the cherry preserves."
      }
    ],
    choicePrompt: "How do you cherish this quiet cedar-scented evening with Sofiya?",
    choices: [
      {
        label: "🌸 Brush and dry her damp chestnut hair gently while telling her of your mother's garden in Poltava",
        tag: "Sofiya +10💗 | Samizdat +1",
        effects: { affection: { sofiya: 10 }, samizdat: 1, dignity: 6 },
        next: "date_sofiya_banya_a"
      },
      {
        label: "🍒 Share sour-cherry preserves from a wooden spoon and kiss her warm forehead in the lantern glow",
        tag: "Sofiya +10💗 | Suspicion -5",
        effects: { affection: { sofiya: 10 }, suspicion: -5 },
        next: "date_sofiya_banya_b"
      },
      {
        label: "🌿 Massage her tired chemist's hands with warm birch-infused oil to thank her for mending everyone's coats",
        tag: "Sofiya +9💗 | Core +5%",
        effects: { affection: { sofiya: 9 }, bimba: 5 },
        next: "date_sofiya_banya_c"
      }
    ]
  },

  date_sofiya_banya_a: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Tender Memory",
        text: "Guiding her gently to lean back against my chest on the wide bench, I comb her fragrant chestnut waves slowly with a carved wooden comb, telling her how mint and mallow grew wild beside my mother's whitewashed porch."
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Eyes Shining", emote: "💗" } },
        speaker: "sofiya",
        text: "\"She would have been so proud of the man you became, Petro. Kind even in iron weather. And one day soon, we will plant river mint beside our own whitewashed porch.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Vow",
        text: "\"With sour cherries by the gate and a bench facing west.\""
      },
      {
        speaker: "sofiya",
        text: "\"I can already smell the blossoms in May...\""
      },
      {
        text: "She turns slightly in my arms to press her cheek over my heartbeat, lingering in the cedar warmth until twilight turns the birches silver."
      }
    ],
    next: "week_end_step"
  },

  date_sofiya_banya_b: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gentle Devotion",
        text: "Offering her a ruby spoonful of tart sour-cherry preserve followed by a sip of chilled honey *uzvar*, I cup her warm cheek and press a lingering, reverent kiss to her brow."
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Breathless Warmth", emote: "💓" } },
        speaker: "sofiya",
        text: "\"*Z lehkoyu paroiu*—may the steam rest lightly on us, my dear one... Though my heart is beating as if I ran up St. Andrew's Descent.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Smile",
        text: "\"Mine as well, Sofiya. Chamomile has limits against beauty.\""
      },
      {
        speaker: "sofiya",
        text: "\"Flatterer... help me find my spectacles before I walk straight into the samovar.\""
      },
      {
        text: "Even after I slip her round spectacles gently back onto her nose for our lantern-lit stroll to the monastery, her rosy smile never fades."
      }
    ],
    next: "week_end_step"
  },

  date_sofiya_banya_c: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Chivalrous Care",
        text: "Taking both her slender hands—hands that distill isotopes all day and mend inmates' torn sleeves all night—I warm a drop of fragrant birch balm between my palms and knead the tension gently from every knuckle."
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Melting Sigh", emote: "🌸" } },
        speaker: "sofiya",
        text: "\"Oh, heaven... Petro, nobody has looked after the caretaker like that since Kharkiv. You spoil me terribly.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Certainty",
        text: "\"Not nearly half as much as you deserve, Dr. Vyshnevska.\""
      },
      {
        speaker: "sofiya",
        text: "\"Careful—my hands will grow so relaxed I shall drop test tubes tomorrow morning.\""
      },
      {
        text: "Fingers intertwined and glowing from herbal steam, we walk back through the cool evening pines feeling invincible."
      }
    ],
    next: "week_end_step"
  },

  // --- DARYA × PRIVATE CEDAR BANYA ---
  date_darya_banya: {
    bg: "banya",
    item: "venik",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Bracing for Impact",
        protagEmote: "🌿",
        text: "\"Listen up, Professor! What they call a 'bath' in Kyiv is basically splashing cologne on a kitten! Today Sergeant Gromova teaches you *authentic Siberian birch-venik steam technique*!\""
      },
      {
        stage: { center: { char: "darya", mood: "Birch-Venik Instructor!", emote: "💪" } },
        text: "Inside the billowing, fragrant steam bench of the reserved couple's *banya*—both of us modestly wrapped in heavy linen *prostyradla* bath kilts and felt cone hats to shield our ears—Darya brandishes two leafy bundles of soaked green birch branches like ceremonial broadswords!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Alarmed Respect",
        text: "\"Sergeant Gromova, please recall that my shoulder blades are composed of mortal academic bone, not Krupp armor plate.\""
      },
      {
        speaker: "darya",
        text: "\"Relax! A proper *venik* doesn't whack—it fans hot birch-scented air down onto your muscles like a summer cloud! Turn around on the middle cedar bench—watch a master at work!\""
      },
      {
        text: "To my genuine astonishment, Darya's formidable strength translates into miraculous precision: rhythmic, rustling sweeps of warm, aromatic birch leaves cascade across my stiff shoulders, melting away six months of chalkboard hunch in sixty seconds flat."
      },
      {
        speaker: "bolbochan",
        protagMood: "Blissful Groan",
        text: "\"...Good heavens, Dasha. I take back every doubt. You have hands blessed by the gods of thermodynamics.\""
      },
      {
        music: "tender",
        sfx: "heart",
        shake: true,
        stage: { center: { char: "darya", mood: "Ladle Slip & Beet-Red!", emote: "😳" } },
        text: "Pleased by the praise, Darya reaches for the wooden water dipper—only for her damp sandal to slip a fraction on the smooth cedar slat, dropping her squarely down onto the narrow bench *flush* against my side!"
      },
      {
        text: "A fresh hiss of fragrant steam rises off the hot river stones, wrapping the two of us in a glowing white cloud. Bare shoulder pressed to bare shoulder, droplets glistening down her sun-kissed neck above her knotted linen wrap, six-foot powerhouse Darya turns the exact shade of a boiled Poltava beet."
      },
      {
        speaker: "darya",
        text: "\"U-Uh... bench width miscalculated! Geez, did someone throw extra pine logs in the furnace, Petro, or did it just hit two hundred degrees in here?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Smile",
        text: "\"The thermometer on the wall still reads seventy-five, Dasha. Though your pulse against my arm appears to be marching at double-time.\""
      },
      {
        stage: { center: { char: "darya", mood: "Fidgeting Birch Leaves", emote: "💓" } },
        speaker: "darya",
        text: "\"D-Don't tease me when we're sitting this close in the steam, Professor... I don't know what to do with my hands when there's nothing heavy to lift!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Soft Reassurance",
        text: "Up close in the amber steam light, her honest amber-gold eyes look disarmingly wide and shy."
      },
      {
        protagMood: "Warm Fondness",
        protagEmote: "💗",
        text: "Birch leaves rustle softly in her lap as another fragrant ribbon of steam curls around us."
      }
    ],
    choicePrompt: "How do you steady beet-red Darya on the warm cedar bench?",
    choices: [
      {
        label: "💗 Gently clasp her strong hand on the cedar bench and tell her she doesn't have to lift anything—just rest",
        tag: "Darya +10💗 | Battalion +5",
        effects: { affection: { darya: 10 }, battalion: 5, dignity: 5 },
        next: "date_darya_banya_a"
      },
      {
        label: "🌿 Take the fragrant birch venik yourself and return the gentle shoulder-fanning favor for your bodyguard",
        tag: "Darya +10💗 | Core +4%",
        effects: { affection: { darya: 10 }, bimba: 4 },
        next: "date_darya_banya_b"
      },
      {
        label: "🍺 Escort her out to the cool cedar porch for icy mint kvass and wipe her brow with a cold towel",
        tag: "Darya +9💗 | Suspicion -5",
        effects: { affection: { darya: 9 }, suspicion: -5 },
        next: "date_darya_banya_c"
      }
    ]
  },

  date_darya_banya_a: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Quiet Strength",
        text: "Lacing my fingers calmly through hers atop the warm cedar plank, I let my shoulder stay right beside hers. \"Leave your hands right here with mine, Dasha. Even the strongest guard in the Urals is allowed to lean on someone.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Shy Happy Glow", emote: "💗" } },
        speaker: "darya",
        text: "\"...Man, Petro. One quiet sentence from you hits harder than a whole battery of Katyushas. Five more minutes before we cool off, okay?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Nod",
        text: "\"Take all the minutes you like, Sergeant.\""
      },
      {
        speaker: "darya",
        text: "\"Just 'Dasha' when it's only the two of us in the steam, okay?\""
      },
      {
        text: "In the hush of birch-scented warmth, she rests her forehead shyly against my temple, squeezing my hand with surprisingly gentle care."
      }
    ],
    next: "week_end_step"
  },

  date_darya_banya_b: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Attentive Apprentice",
        text: "\"Turn around, Sergeant. Carrying eighty-kilo lead bricks all winter earns reciprocal Siberian birch therapy from your grateful ward.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Melting Puddle of Muscle!", emote: "😊" } },
        speaker: "darya",
        text: "\"Whoa... hey, you actually copied my wrist flick on the first try! Ohh, right between the shoulder blades—mrrgh, I'm turning into warm buckwheat jelly...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Pleased Craftsman",
        text: "\"Physics is simply applied mechanics, Dasha—and my favorite bodyguard deserves first-rate maintenance.\""
      },
      {
        speaker: "darya",
        text: "\"Sign me up for weekly inspections, Professor!\""
      },
      {
        text: "Afterward in the anteroom over frosty mugs of berry kvass, Darya stretches like a contented lioness, beaming at me with stars in her eyes."
      }
    ],
    next: "week_end_step"
  },

  date_darya_banya_c: {
    bg: "banya",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Coolheaded Gentleman",
        text: "Before my overheated bodyguard faints from sheer bashfulness, I wrap a dry linen robe over her shoulders, lead her into the breezy anteroom, and pour two tall clay mugs of cellar-cold mint bread kvass."
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Refreshed & Rosy", emote: "🍺" } },
        speaker: "darya",
        text: "\"*Ahhh!* Cold kvass after hot birch steam—that's pure heaven, Petro! Thanks for not laughing when I slipped.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Smile",
        text: "\"Laugh? It was my favorite tactical maneuver of the week, Dasha.\""
      },
      {
        speaker: "darya",
        text: "\"Heh... watch out, or I might 'accidentally' slip onto your bench next Sunday too.\""
      },
      {
        text: "Clinking clay mugs with a bashful grin, she walks me back under the birch trees standing half a step closer than protocol requires."
      }
    ],
    next: "week_end_step"
  },

  // --- MARTA × PRIVATE CEDAR BANYA ---
  date_marta_banya: {
    bg: "banya",
    item: "venik",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Baffled Chaperone",
        protagEmote: "💧",
        text: "Only one person in the entire Soviet Union brings two waterproof grease-pencil slates and a brass hygrometer inside a cedar bathhouse."
      },
      {
        stage: { center: { char: "marta", mood: "Thermodynamic Hubris!", emote: "📐" } },
        text: "Swaddled in a fluffy white bath towel twisted into a toga—her silver-white bob pinned in a messy topknot and her brass goggles mercifully left on the anteroom peg—Marta marches toward the upper cedar tier like Napoleon ascending the Alps."
      },
      {
        speaker: "marta",
        text: "\"Scoff not, Assistant Bolbochan! A traditional *banya* is nothing less than a macroscopic Carnot heat engine! While lesser minds sweat idly, Frau Blitz shall derive non-linear vapor enthalpy on the top bench!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Counting Down",
        text: "\"Marta, the top cedar shelf is eighty-five degrees Celsius. Please sit on the lower tier before you boil like a Prague plum dumpling.\""
      },
      {
        speaker: "marta",
        text: "\"Pah! My intellect thrives in high-energy plasma regimes! Behold as I ladle water onto the—*HISS!*—oh. Oh, that is an aggressively large number of calories.\""
      },
      {
        text: "Minute One: Marta scribbles furiously on her waterproof slate. Minute Two: her cheeks turn bright strawberry pink and her handwriting curves sideways. Minute Three: her grease pencil rolls softly *clack-clack-clack* down the steps."
      },
      {
        stage: { center: { char: "marta", mood: "Overheated & Woozy!", emote: "😵‍💫" } },
        speaker: "marta",
        text: "\"A-Assistant Bolbochan... alert the Academy... someone appears to have replaced my knees with warm strudel dough...\""
      },
      {
        music: "tender",
        sfx: "heart",
        text: "Catching her lightly around the waist before she wobbles an inch, I carry my featherweight, rose-flushed prodigy straight out into the cool, pine-scented cedar dressing room, seating her on a cushioned bench and pressing a frosty mug of cellar kvass against her cheek."
      },
      {
        stage: { center: { char: "marta", mood: "Resting on Collarbone", emote: "💓" } },
        text: "Letting out a tiny, dizzy sigh, Marta leans sideways and rests her warm, damp forehead squarely against my collarbone—both hands clutching her mug of cold bread kvass while I fan her gently with a felt banya hat."
      },
      {
        speaker: "marta",
        text: "\"...Do not gloat. Carnot won Round One... Hmm. Your collarbone is wonderfully cool, Petro. Stay completely stationary as my heat sink.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Tenderness",
        text: "\"Stationary as granite, Marta. Drink small sips so you don't get hiccups.\""
      },
      {
        speaker: "marta",
        text: "\"...Hic! Too late. Curse biological thermodynamics.\""
      },
      {
        protagMood: "Soft Affection",
        protagEmote: "💗",
        text: "Her small fingers curl loosely into the front of my linen tunic, trusting me completely while the summer breeze cools the cedar porch."
      }
    ],
    choicePrompt: "How do you look after dizzy, rose-cheeked Marta in the cool cedar anteroom?",
    choices: [
      {
        label: "💗 Hold a cool river-water compress gently to the back of her neck while letting her rest against your chest",
        tag: "Marta +10💗 | Suspicion -5",
        effects: { affection: { marta: 10 }, suspicion: -5, dignity: 5 },
        next: "date_marta_banya_a"
      },
      {
        label: "🍺 Clink cold bread-kvass mugs and declare 'Zero Equations Allowed' for the rest of Sunday",
        tag: "Marta +9💗 | Core +5%",
        effects: { affection: { marta: 9 }, bimba: 5 },
        next: "date_marta_banya_b"
      },
      {
        label: "📐 Rescue her dropped slate and finish her vapor-enthalpy proof neatly at the bottom as a gift",
        tag: "Marta +10💗 | Core +6%",
        effects: { affection: { marta: 10 }, bimba: 6 },
        next: "date_marta_banya_c"
      }
    ]
  },

  date_marta_banya_a: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gentle Caretaker",
        text: "Dipping a linen cloth into the bucket of cold spring water, I wring it out and press it softly behind her nape while my other arm steadies her small shoulders against my chest."
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Sleepy & Vulnerable", emote: "💗" } },
        speaker: "marta",
        text: "\"Mmm... oh, that feels magical. Nobody has fussed over me when I overheated my brain since Papa's clock shop in thirty-eight... Don't let go yet, Petro.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Warmth",
        text: "\"Not until your pulse returns to equilibrium, little genius.\""
      },
      {
        speaker: "marta",
        text: "\"My pulse actually speeds up slightly when you call me that... which is entirely your fault.\""
      },
      {
        text: "Listening to crickets stir outside the open louver window, Marta stays tucked safely under my chin until evening stars glimmer over the birches."
      }
    ],
    next: "week_end_step"
  },

  date_marta_banya_b: {
    bg: "banya",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Playful Doctor",
        text: "Confiscating her grease pencil into my pocket, I clink my clay mug of frothy dark kvass lightly against hers. \"Doctor's prescription: thirty minutes of zero Greek letters, cold kvass, and idle gossip.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Kvass Mustache!", emote: "😋" } },
        speaker: "marta",
        text: "\"Gossip is inefficient! ...Wait, this dark honey kvass is delicious! Look, Petro, I have a foam mustache matching yours!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Chuckling Fondly",
        text: "\"A formidable likeness, Frau Professor.\""
      },
      {
        speaker: "marta",
        text: "\"Hehe... wipe it off before Sofiya sees, my arms are still noodles.\""
      },
      {
        text: "Laughing as I wipe the kvass foam gently from her upper lip with my thumb, I watch color return to her cheeks—this time not from steam at all."
      }
    ],
    next: "week_end_step"
  },

  date_marta_banya_c: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Admiring Colleague",
        text: "Retrieving her slate from the steam doorway, I add two boundary terms at the bottom in neat Kyiv script and set it in her lap. \"Your Carnot derivation was actually brilliant, Marta—it unlocks thirty percent cleaner heat exchange on Bimba-1's river loop.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Glowing With Pride!", emote: "💓" } },
        speaker: "marta",
        text: "\"You... you finished my proof without mocking my dizzy collapse?! Truly, we are the twin titans of the atomic age!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gallant Smile",
        text: "\"Next time, however, we derive equations in the cool anteroom.\""
      },
      {
        speaker: "marta",
        text: "\"Deal... Carry my towel bag home for me anyway, Chief Titan?\""
      },
      {
        text: "Swinging our clasped hands lightly between us down the birch path, Marta chatters happily all the way back to the monastery."
      }
    ],
    next: "week_end_step"
  },

  // --- KLAVA × PRIVATE CEDAR BANYA ---
  date_klava_banya: {
    bg: "banya",
    item: "venik",
    music: "jazz",
    clearStage: true,
    lines: [
      {
        protagMood: "Eucalyptus Cloud",
        text: "Leave it to Klavdiya Zaitseva to turn a humble Ural timber bathhouse into a Sultan's spa from pre-war Odessa."
      },
      {
        stage: { center: { char: "klava", mood: "Eucalyptus & Silk Wrap", emote: "🌿" } },
        text: "Inside the lantern-warmed cedar anteroom, aromatic tendrils of Crimean eucalyptus oil and Black Sea coarse salt perfume the air. Klava reclines gracefully against stacked linen bolsters in a jade-trimmed cotton bath wrap, fanning her flushed collarbones with a woven reed fan."
      },
      {
        speaker: "klava",
        text: "\"*Ahh*, breathe that eucalyptus, Professor! Back at Isakovich's Marble Baths in Odessa, opera tenors paid ten rubles an hour for this exact steam blend before singing *Carmen*.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Wry Appreciation",
        text: "\"And let me guess: seventeen-year-old Klava sold them the eucalyptus oil at the back door AND bought front-row opera tickets at a discount?\""
      },
      {
        stage: { center: { char: "klava", mood: "Laughing Fondly", emote: "😏" } },
        speaker: "klava",
        text: "\"Second-row box, darling—front row gets splashed by the tuba! Oh, you should have seen Odessa in summer: acacia blossoms snowing onto warm cobblestones, sea-salt scrubs with apricot kernels, old aunts arguing prices while sharing sweet watermelon...\""
      },
      {
        music: "tender",
        text: "As she speaks of apricot sea-salt scrubs and sunlit courtyards, the practiced, teasing armor of Object-404's untouchable quartermaster softens in the amber lantern light—leaving her dark eyes unexpectedly wistful."
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Perception",
        text: "\"You miss the sea terribly, don't you, Klava?\""
      },
      {
        stage: { center: { char: "klava", mood: "Caught Off-Guard", emote: "😳" } },
        speaker: "klava",
        text: "\"...Don't look right past a girl's jokes like an X-ray machine, Petro. It ruins my reputation as a heartless profiteer.\""
      },
      {
        sfx: "heart",
        text: "Sitting beside her on the warm cedar bench, I reach out gently and brush a damp, curling raven lock back from her cheek, tucking it behind her ear while letting my fingers linger lightly at the line of her jaw."
      },
      {
        stage: { center: { char: "klava", mood: "Melting Confidence", emote: "💓" } },
        text: "Klava's reed fan stills completely in her lap. Her breath catches softly, her teasing smirk dissolving into genuine, unshielded tenderness as she turns her cheek subtly into my palm."
      },
      {
        speaker: "klava",
        text: "\"...Careful, Professor Bolbochan. Keep touching me like I'm precious porcelain instead of contraband, and I might forget every clever line I rehearsed.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Gaze",
        text: "\"I much prefer what you say unscripted, Klavdiya.\""
      },
      {
        protagMood: "Tender Stillness",
        protagEmote: "💗",
        text: "Eucalyptus fragrance hangs warm and hushed around us as her fingers rise to cover mine against her cheek."
      }
    ],
    choicePrompt: "How do you answer Klava's rare, unguarded tenderness in the cedar glow?",
    choices: [
      {
        label: "💗 Tell her softly that she doesn't need clever lines with you—and hold her close in the eucalyptus warmth",
        tag: "Klava +10💗 | Suspicion -5",
        effects: { affection: { klava: 10 }, suspicion: -5, dignity: 6 },
        next: "date_klava_banya_a"
      },
      {
        label: "🌊 Promise that when July's final train runs south, you'll walk Odessa's acacia boulevards beside her",
        tag: "Klava +10💗 | Rubles +10",
        effects: { affection: { klava: 10 }, rubles: 10, dignity: 6 },
        next: "date_klava_banya_b"
      },
      {
        label: "🍵 Pour her hot rose-petal tea from the samovar and trade real childhood stories with zero masks",
        tag: "Klava +9💗 | Samizdat +1",
        effects: { affection: { klava: 9 }, samizdat: 1 },
        next: "date_klava_banya_c"
      }
    ]
  },

  date_klava_banya_a: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Sincere Warmth",
        text: "\"Save the clever lines for colonels and auditors, Klavdiya. With me, you never have to sell a thing.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Resting in Embrace", emote: "💗" } },
        speaker: "klava",
        text: "\"...Heaven help me, I walked into a prison camp to run the radio rack and lost my heart to a Kyiv gentleman with a Colonel's mustache.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Murmur",
        text: "\"Best trade either of us ever made.\""
      },
      {
        speaker: "klava",
        text: "\"Don't let go for a minute, Petro... just hold me.\""
      },
      {
        text: "Slipping inside my open arm without another word of banter, she rests her damp raven curls against my chest while eucalyptus steam and twilight wrap us in quiet peace."
      }
    ],
    next: "week_end_step"
  },

  date_klava_banya_b: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Steady Vow",
        text: "Tracing her cheekbone gently with my thumb, I hold her dark gaze. \"Whether it's Odessa's Primorsky Boulevard or another warm harbor beyond the horizon, Klava—your inland exile ends this summer. We will hear seagulls again together.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Misty-Eyed Smile", emote: "💓" } },
        speaker: "klava",
        text: "\"Put it on my ledger in permanent ink, Petro. Because I hold gentlemen to their contracts.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Chivalrous Seal",
        text: "\"Signed, stamped, and witnessed by the samovar.\""
      },
      {
        speaker: "klava",
        text: "\"Mmm... seal it properly, then.\""
      },
      {
        text: "She presses a slow, lingering kiss to the corner of my jaw before we step out beneath the emerging summer stars."
      }
    ],
    next: "week_end_step"
  },

  date_klava_banya_c: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Unhurried Intimacy",
        text: "Pouring two steaming glasses of fragrant Crimean rose-bud tea from the brass samovar, I settle back beside her on the linen bolsters. \"Tell me about the real Klavdiya from Moldavanka Courtyard—before the legends started.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Warm Nostalgia", emote: "✨" } },
        speaker: "klava",
        text: "\"She had scraped knees, sang alto in the courtyard choir, and dreamed of marrying a man who read thick books without looking down his nose at her... Funny how dreams ambush you in the Urals, hm?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Warmth",
        text: "\"That girl from Moldavanka grew into an extraordinary woman, Klava.\""
      },
      {
        speaker: "klava",
        text: "\"Careful—make me cry in a bathhouse and I'll blame the eucalyptus oil.\""
      },
      {
        text: "Hand in hand over warm rose tea, we talk softly until the samovar embers glow ruby-red in the dark."
      }
    ],
    next: "week_end_step"
  },

  // =========================================================================
  // 5. SEASONAL MILESTONE 4 — IVANA KUPALA MIDSUMMER NIGHT FINALE PRELUDE
  // =========================================================================
  festival_ivana_kupala: {
    chapter: "IVANA KUPALA • JULY 6, 1944",
    bg: "kupala_bg",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Midsummer Destiny",
        protagEmote: "🔥",
        text: "Nine months have turned since the first October snow fell on St. Nicholas Monastery—and tonight, on the warm sixth of July, **Week 28** crowns the Ural summer with the oldest, most enchanted night of the Ukrainian year: **Ivana Kupala**."
      },
      {
        text: "Tomorrow at dawn, Moscow's final plenipotentiary train arrives to claim Bimba-1—and tomorrow our nine-month gambit of phase-keys, forged quarantine orders, and freedom launches for keeps. Tonight belongs to fire, water, and the human heart."
      },
      {
        stage: {
          left: { char: "taras", mood: "Bonfire Builder", emote: "🔥" },
          right: { char: "ostap", mood: "Voice of Antiquity", emote: "🌿" }
        },
        text: "Down along the velvety summer bank of the Chusovaya River, Starshina Chumak's 312th Battalion soldiers and sharashka inmates have stacked seasoned pine and birch logs into a towering **Kupala bonfire**, sending spirals of amber sparks swirling up into the Milky Way."
      },
      {
        speaker: "ostap",
        text: "\"Older than Tsars, older than commissars, older even than chroniclers in Kyiv,\" Prof. Ostap murmurs, firelight dancing in his spectacles. \"On Kupala night, sun and river wed. Whoever keeps faith tonight carries an unbreakable talisman through tomorrow's storm.\""
      },
      {
        speaker: "taras",
        text: "\"Look toward the willow path, Petro... Heaven above, our whole garrison forgot how to breathe.\""
      },
      {
        sfx: "heart",
        stage: {
          left: { char: "sofiya", mood: "Embroidered Vyshyvanka & Vinok", emote: "🌸" },
          center: { char: "valeria", mood: "Candlelit Wildflower Crown", emote: "😳" },
          right: { char: "darya", mood: "Sunflowers & Linen", emote: "🌻" }
        },
        text: "Out from the silver birches step all five women who have shared every peril of our long year—dressed in white summer linen blouses stitched with red-and-black Ukrainian embroidery, crowned in lush wildflower *vinky* wreaths studded with tiny flickering beeswax candles!"
      },
      {
        stage: {
          left: { char: "marta", mood: "Starlight & Periwinkle Crown", emote: "✨" },
          right: { char: "klava", mood: "Crimson Poppies & Candlelight", emote: "🌺" }
        },
        speaker: "klava",
        text: "\"Sofiya embroidered the collars, Darya gathered mountain ferns, Marta wired windproof beeswax holders, and even our Citizen Major traded her peaked cap for cornflowers and chamomile!\""
      },
      {
        stage: {
          left: { char: "valeria", mood: "Blushing in Firelight", emote: "💓" },
          right: { char: "sofiya", mood: "Serene Midsummer Glow", emote: "🕯️" }
        },
        speaker: "valeria",
        text: "\"I—it is merely culturally respectful camouflage for tonight's riverside perimeter, Bolbochan! ...Though the wild thyme smells rather lovely.\""
      },
      {
        speaker: "marta",
        stage: {
          left: { char: "marta", mood: "Enchanted Despite Herself", emote: "🕯️" },
          right: { char: "darya", mood: "Beaming in Wreath", emote: "🌻" }
        },
        text: "\"Even I must concede: bioluminescent fireflies plus beeswax refraction on running water produces an extraordinarily romantic wave function!\""
      },
      {
        cg: "cg_kupala",
        clearStage: true,
        sfx: "heart",
        text: "Kneeling along the warm gravel shallows as guitars and bandura strings hum *Oi na Ivana, ta i na Kupala*, the women set glowing wildflower *vinky* wreaths adrift upon the black-mirror river—dozens of reflected candle flames gliding past fireflies like a constellation fallen to earth."
      },
      {
        speaker: "sofiya",
        text: "\"Three sacred mysteries govern *Ivana Kupala*, Petro. First: **the Wreath on the Current**—if a maiden's candle burns steady and reaches the hands waiting for her downstream, devotion is true.\""
      },
      {
        speaker: "darya",
        text: "\"Second: **Jumping the Purifying Fire**! When two people clasp hands and leap together across the Kupala flames—if their fingers don't part in midair, no army or winter on earth can ever tear them apart!\""
      },
      {
        speaker: "ostap",
        text: "\"And third, at the stroke of midnight: venturing into the deep fern woods to seek the legendary **Fern Flower**—*Tsvit Paporti*—and scarlet **Chervona Ruta**, which bloom for a single breath of midnight only for two hearts brave enough to claim freedom together.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Deeply Moved",
        text: "Watching the golden river of floating candles mirror the stars above, nine months of snowy courtyards, stolen songs, midnight equations, and shared courage converge inside my chest."
      },
      {
        protagMood: "At the Crossroads of Fate",
        protagEmote: "💗",
        text: "Across the roaring gold of the Kupala bonfire, five pairs of luminous eyes catch the firelight—Valeria, Sofiya, Darya, Marta, and Klava—each knowing that when midnight strikes, one hand will clasp mine over the flames and into tomorrow's destiny."
      }
    ],
    choicePrompt: "Before stepping forward to choose your partner for the Kupala Fire & Fern Flower, how does Petro honor Midsummer Night?",
    choices: [
      {
        label: "🔥 Cast fragrant dried Poltava wormwood and thyme into the towering Kupala bonfire for everyone's safe passage tomorrow",
        tag: "All Companions +4💗 | Battalion +6",
        effects: { affection: { valeria: 4, sofiya: 4, darya: 4, marta: 4, klava: 4, nino: 4, gena: 4, rajesh: 4 }, battalion: 6, dignity: 6 },
        next: "festival_ivana_kupala_a"
      },
      {
        label: "🕯️ Wade ankle-deep to guide a stray candlelit wreath gently past an eddy so not a single light goes out",
        tag: "All Companions +4💗 | Suspicion -6",
        effects: { affection: { valeria: 4, sofiya: 4, darya: 4, marta: 4, klava: 4, nino: 4, gena: 4, rajesh: 4 }, suspicion: -6, dignity: 6 },
        next: "festival_ivana_kupala_b"
      },
      {
        label: "🌿 Sing the closing verse of the Kupala song with Ostap & Taras as fireflies rise from the midnight fern forest",
        tag: "All Companions +4💗 | Samizdat +2",
        effects: { affection: { valeria: 4, sofiya: 4, darya: 4, marta: 4, klava: 4, nino: 4, gena: 4, rajesh: 4 }, samizdat: 2, dignity: 8 },
        next: "festival_ivana_kupala_c"
      }
    ]
  },

  festival_ivana_kupala_a: {
    bg: "kupala_bg",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Solemn Courage",
        text: "Stepping close to the roaring hearth of logs, I cast a handful of fragrant summer wormwood (*ievshan-zillia*) into the blaze—sending an emerald-and-gold cascade of sweet-smelling sparks billowing toward the stars."
      },
      {
        speaker: "bolbochan",
        text: "\"May Kupala fire burn away every chain behind us, and light every mile ahead of us tomorrow!\""
      },
      {
        cg: null,
        stage: {
          left: { char: "taras", mood: "Fist Over Heart", emote: "🔥" },
          center: { char: "sofiya", mood: "Shining Eyes", emote: "💗" },
          right: { char: "valeria", mood: "Quiet Resolve", emote: "✨" }
        },
        speaker: "taras",
        text: "\"*Slava!* Not a soul breaks ranks tomorrow, Chief Designer—we ride or march together!\""
      },
      {
        text: "A low, heartfelt murmur answers from soldiers and scientists alike—and as the midnight bell tolls faintly from the monastery tower, the moment arrives to extend my hand across the fire."
      },
      {
        clearStage: true,
        text: "Fireflies drift along the edge of the dark fern woods, waiting to see whose hand I will hold."
      }
    ],
    next: "kupala_route_choice"
  },

  festival_ivana_kupala_b: {
    bg: "kupala_bg",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gentle Guardian",
        text: "Stepping into the warm dark shallows, I cup my palms softly in the water to turn a spinning periwinkle wreath clear of a snagging reed—sending its steady golden candle gliding safely out into the starry current."
      },
      {
        cg: null,
        stage: {
          left: { char: "darya", mood: "Warm Smile", emote: "🕯️" },
          center: { char: "klava", mood: "Touched Gaze", emote: "💗" },
          right: { char: "marta", mood: "Hopeful Glow", emote: "✨" }
        },
        speaker: "klava",
        text: "\"Not a single flame drowned tonight, Petro. That's a mighty good omen for tomorrow morning.\""
      },
      {
        speaker: "darya",
        text: "\"Look how far down the bend all five candles are shining—bright as signal flares!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Determination",
        text: "\"Every light we lit this year makes it downstream.\""
      },
      {
        clearStage: true,
        text: "Returning to the warm glow of the bonfire as midnight tolls across the valley, I turn toward the five figures waiting in flower crowns—ready to speak my heart once and for all."
      }
    ],
    next: "kupala_route_choice"
  },

  festival_ivana_kupala_c: {
    bg: "kupala_bg",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Kyiv Baritone",
        text: "Joining Ostap and Chumak beside the glowing embers, I let the ancient melody carry out across the canyon cliffs—a song of scarlet *Chervona Ruta* and hearts that refuse to fear the dark."
      },
      {
        cg: null,
        stage: {
          left: { char: "ostap", mood: "Blessing the Youth", emote: "🌿" },
          center: { char: "valeria", mood: "Heart Racing", emote: "💓" },
          right: { char: "sofiya", mood: "Waiting Breathlessly", emote: "🌸" }
        },
        speaker: "ostap",
        text: "\"Midnight is upon us, Petro. The Kupala flames have burned down to leaping height, and the fern forest waits.\""
      },
      {
        speaker: "sofiya",
        text: "\"Listen... even the rapids hushed for midnight.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Steadfast Heart",
        text: "Taking a deep breath of pine smoke, river mint, and wildflower wax, I step toward the glowing hearth."
      },
      {
        clearStage: true,
        text: "Sparks dance between earth and heaven as I reach out my hand to choose my partner for the Kupala leap and the Fern Flower."
      }
    ],
    next: "kupala_route_choice"
  }
});
