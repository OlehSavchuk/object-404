// SUNDAY WEEKEND DATE EPISODES — OBJECT-404: My Nuclear Bimba Can't Be This Cute!
// 20 Full-Length Interactive Dates (5 Heroines × 4 Closed-Town Venues)

window.STORY_SCENES = window.STORY_SCENES || {};

Object.assign(window.STORY_SCENES, {
  // =========================================================================
  // 1. CAFÉ "MOROZHENOYE" (bg: "cafe", music: "jazz")
  // =========================================================================

  // --- VALERIA × CAFÉ ---
  date_valeria_cafe: {
    bg: "cafe",
    item: "plombir",
    music: "jazz",
    clearStage: true,
    lines: [
      {
        protagMood: "Aristocratic Chivalry",
        text: "Sunday afternoon inside Zarechny-404's Café 'Morozhenoye' smells of roasted chicory, vanilla sugar, and thaw. Behind starched lace curtains, a pre-war gramophone spins muted Leningrad swing while a giant brass samovar gleams like an artillery shell polished for inspection."
      },
      {
        stage: { center: { char: "valeria", mood: "Strictly Undercover", emote: "🕵️‍♀️" } },
        text: "Across our tiny marble table sits Major Valeria Voronova—not in NKVD blue-piped wool, for once, but swathed in a tailored dark-plum civilian coat with a silver-fox collar that frames her cheekbones like a winter portrait."
      },
      {
        speaker: "valeria",
        text: "\"Cease staring at the collar, Prisoner 0404. Counter-intelligence directives require plainclothes surveillance of municipal catering establishments on alternate Sundays. You are merely my operational cover.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Polite Amusement",
        text: "\"Naturally, Citizen Major. Nothing says 'unobtrusive counter-intelligence' quite like ordering half the pastry display with the posture of an empress reviewing the Baltic Fleet.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Custard Reconnaissance", emote: "✨" } },
        text: "Our waitress sets down crystal sundae bowls and a porcelain platter bearing three plump custard éclairs glazed in dark ration-chocolate. For two point four seconds, State Security discipline locks in mortal combat with Valeria's sweet tooth."
      },
      {
        text: "State Security loses unconditionally. With surgical precision and a tiny, involuntary sigh of pure bliss, Valeria demolishes the first éclair, ambushes the second while pretending to inspect the samovar, and corners the third behind her teacup."
      },
      {
        speaker: "bolbochan",
        protagMood: "Cultured Tone",
        text: "\"Tell me, Major—since we are conducting purely literary counter-espionage today—did you ever finish that confiscated volume of Paul Verlaine I saw quarantined inside your desk drawer?\""
      },
      {
        stage: { center: { char: "valeria", mood: "Caught Off-Guard!", emote: "😳" } },
        speaker: "valeria",
        text: "\"I—I was cataloging decadent bourgeois metaphors for the censor's index! Though... Verlaine's autumn violins are passably musical. Even if his meter grows shamelessly sentimental in the third stanza—\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Smile",
        text: "\"Almost as shameless, perhaps, as the dollop of whipped Chantilly cream currently stationed on the very tip of your nose.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Crimson Emergency!", emote: "💢" } },
        shake: true,
        speaker: "valeria",
        text: "\"Wh-what?! Where?! Why did you not file an immediate verbal report two éclairs ago?!\""
      },
      {
        text: "Before she can scrub half her face raw with a paper ration slip, I unfold my clean linen table napkin, lean across the marble table, and gently dab the speck of cream from the tip of her nose."
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Frozen & Scarlet", emote: "💓" } },
        text: "Valeria freezes completely. Up close, her vivid emerald-green eyes widen, her breath catches against my wrist, and a spectacular rose blush surges from her collarbone clear to the tips of her ears."
      },
      {
        speaker: "valeria",
        text: "\"P-Prisoner Bolbochan... unauthorized proximity within thirty centimeters of a commanding officer's nose is... is surely a violation of Statute Seven...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Velvet Wit",
        protagEmote: "✨",
        text: "I hold the corner of the linen napkin respectfully between two fingers as the gramophone drifts into a slow foxtrot."
      }
    ],
    choicePrompt: "How do you handle Major Voronova's custard-cream crisis?",
    choices: [
      {
        label: "🎭 Quote Verlaine softly in French and praise how radiant she looks out of uniform",
        tag: "Valeria +10💗 | Suspicion -4",
        effects: { affection: { valeria: 10 }, suspicion: -4 },
        next: "date_valeria_cafe_a"
      },
      {
        label: "🍰 Gallantly slide your own untouched fourth pastry onto her plate as 'hush-money'",
        tag: "Valeria +8💗 | Suspicion -6",
        effects: { affection: { valeria: 8 }, suspicion: -6 },
        next: "date_valeria_cafe_b"
      },
      {
        label: "🧐 Tease her gravely with a 'classified protocol' rating her éclair-devouring velocity",
        tag: "Valeria +9💗 | Core +4%",
        effects: { affection: { valeria: 9 }, bimba: 4 },
        next: "date_valeria_cafe_c"
      }
    ]
  },

  date_valeria_cafe_a: {
    bg: "cafe",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Kyiv Salon Charm",
        text: "\"*Les sanglots longs des violons...* Forgive me, Valeria. When you wear plum wool instead of state steel, it becomes dangerously easy to forget we are in the Urals and not a café on Paris's Left Bank.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Melting Behind Teacup", emote: "💗" } },
        speaker: "valeria",
        text: "\"...Don't say my given name in that low Kyiv baritone without warning, Petro. A person's pulse needs three seconds to man the barricades.\""
      },
      {
        text: "She hides her smile behind her porcelain teacup, though her fingers brush mine beside the sugar bowl and—miraculously—do not retreat."
      },
      {
        speaker: "valeria",
        text: "\"For the record, Verlaine's third stanza is my favorite. If you breathe a word of that—or the éclairs—to Starshina Chumak, I shall have your mustache placed under house arrest.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Devotion",
        text: "\"My mustache and I are tombs of state secrecy, Madame Major.\""
      },
      {
        text: "Outside the frosted glass, twilight turns Zarechny-404 violet, and Valeria lets our escort clock run twenty minutes past curfew before signing my return pass with a lingering look."
      }
    ],
    next: "week_end_step"
  },

  date_valeria_cafe_b: {
    bg: "cafe",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Conspiratorial Gentleman",
        text: "\"Clearly the bakery committed sabotage by over-pressurizing the pastry cream. Allow me to surrender my own éclair to your custody for immediate forensic disposal.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Torn Between Pride & Custard", emote: "😳" } },
        speaker: "valeria",
        text: "\"Four éclairs?! Do you take me for a glutton, Bolbochan?! ...Wait. Is that real toasted hazelnut crumble on top?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Chivalrous",
        text: "\"Split it down the center with me, then. Half a crime apiece leaves neither of us room to denounce the other.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Softly Smiling", emote: "✨" } },
        text: "With reluctant grace, Valeria slices the pastry cleanly in two with her silver dessert fork and offers me the larger half first—a small, wordless gesture that says more than a stack of cleared dossiers."
      },
      {
        speaker: "valeria",
        text: "\"You are an infuriatingly civilized prisoner, Petro. Next Sunday... see that you bring a larger appetite so I don't look conspicuous.\""
      },
      {
        text: "As we step back into the snowy lane, her fur cuff brushes my sleeve the entire walk back toward the monastery gates."
      }
    ],
    next: "week_end_step"
  },

  date_valeria_cafe_c: {
    bg: "cafe",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Deadpan Physicist",
        text: "\"By my pocket watch, Citizen Major, three éclairs vanished in forty-one seconds. Even Marta's high-voltage particle injector cannot achieve that throughput.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Indignant Blush!", emote: "💢" } },
        shake: true,
        speaker: "valeria",
        text: "\"Forty-one—you were TIMING me?! Give me that pocket watch! No—stop chuckling behind your mustache like a pre-revolutionary hussar!\""
      },
      {
        text: "Her attempted glare cracks at the corners until an unexpectedly bright, genuine laugh escapes her—startling even herself before she covers her mouth with gloved fingertips."
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Disarmed Laughter", emote: "💗" } },
        speaker: "valeria",
        text: "\"Heaven help me, I haven't laughed in a café since Leningrad in thirty-nine. You are a menace to public order, Dr. Bolbochan.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Smile",
        text: "\"Only to gloomy Sundays, Valeria. Never to you.\""
      },
      {
        text: "Energized by sugar, jazz, and rare laughter, I return to Combine-404 with fresh mathematical clarity—and the lingering scent of fox fur and vanilla on my lapel."
      }
    ],
    next: "week_end_step"
  },

  // --- SOFIYA × CAFÉ ---
  date_sofiya_cafe: {
    bg: "cafe",
    item: "plombir",
    music: "jazz",
    clearStage: true,
    lines: [
      {
        protagMood: "Serene Warmth",
        text: "Snowflakes the size of goose feathers drift past the arched windows of Café 'Morozhenoye,' muffling the rumble of Zarechny-404's streetcar outside while brass lamps cast honeyed pools across our corner booth."
      },
      {
        stage: { center: { char: "sofiya", mood: "Porcelain & Amber Glow", emote: "🌸" } },
        text: "Dr. Sofiya Vyshnevska unwinds her knitted grey shawl, revealing a neat cream blouse embroidered along the collar with tiny blue cornflowers she stitched herself by barracks candlelight."
      },
      {
        speaker: "sofiya",
        text: "\"Smell that, Petro... cinnamon bark, sour cherries, and real Georgian black leaf tea instead of boiled carrot tops. For an hour, we could almost pretend the barbed wire melted in the night.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Nostalgic Gentleman",
        text: "When the waitress brings a flaky oblong of warm sour-cherry strudel dusted with powdered sugar and two glasses of tea in silver *podstakannik* holders, I pour Sofiya's cup first and slide the lemon saucer toward her."
      },
      {
        speaker: "bolbochan",
        text: "\"Do you remember Semadeni's confectionery on Khreshchatyk in Kyiv? Or 'Pokryshkin's Basement' near Kharkiv University, where graduate students argued matrix mechanics over five-kopek cherry pies until midnight?\""
      },
      {
        stage: { center: { char: "sofiya", mood: "Fondly Reminiscing", emote: "😊" } },
        speaker: "sofiya",
        text: "\"Oh, 'The Cellar of Constants'! Lev Shubnikov once drew phase diagrams on our paper napkins in cherry juice because we ran out of chalk. And you Kyiv physicists always arrived wearing impeccably ironed collars that made us chemists look like chimney sweeps.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Wry Smile",
        text: "\"Academician Kravchuk insisted a sloppy collar bred sloppy eigenvalues. Though I confess, had I met a certain Kharkiv lattice chemist back in thirty-five, my eigenvalues would have been in grave jeopardy.\""
      },
      {
        stage: { center: { char: "sofiya", mood: "Rosy Warmth", emote: "💗" } },
        speaker: "sofiya",
        text: "\"Flatterer. Come—let us play the old student café game while the strudel is hot. Word association, first honest thought, no censorship allowed. Ready?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Attentive",
        text: "\"Begin, Dr. Vyshnevska.\""
      },
      {
        speaker: "sofiya",
        text: "\"'Quartz.'\" — \"'Symmetry,'\" I answer. \"'Winter.'\" — \"'Temporary.'\" Her eyes crinkle behind her wire-rimmed spectacles. \"Very good. 'Kyiv.'\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Longing",
        text: "\"'Chestnut candles in May.' My turn, Sofiya: 'Sanctuary.'\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Tender Gaze", emote: "💓" } },
        text: "Sofiya pauses with her tea spoon poised above the amber glass. Slowly, without looking away from my eyes, she speaks a single quiet word across the marble table."
      },
      {
        speaker: "sofiya",
        text: "\"'...Present company.'\""
      },
      {
        protagMood: "Heart Stirred",
        protagEmote: "💗",
        text: "The samovar hums softly in the hush between us, snow dusting the windowpane as her slender fingers rest beside the warm strudel plate."
      }
    ],
    choicePrompt: "How do you answer Sofiya's quiet confession across the marble table?",
    choices: [
      {
        label: "🌸 Reach across the marble table, clasp her hand, and give your next word: 'Tomorrow'",
        tag: "Sofiya +10💗 | Core +4%",
        effects: { affection: { sofiya: 10 }, bimba: 4 },
        next: "date_sofiya_cafe_a"
      },
      {
        label: "🍒 Sketch a tiny future Kyiv cherry-orchard house for the two of you on a café napkin",
        tag: "Sofiya +9💗 | Samizdat +1",
        effects: { affection: { sofiya: 9 }, samizdat: 1 },
        next: "date_sofiya_cafe_b"
      },
      {
        label: "☕ Toast her Kharkiv mentors quietly and promise their gentle science will outlive the Combine",
        tag: "Sofiya +9💗 | Suspicion -4",
        effects: { affection: { sofiya: 9 }, suspicion: -4 },
        next: "date_sofiya_cafe_c"
      }
    ]
  },

  date_sofiya_cafe_a: {
    bg: "cafe",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Deep Sincerity",
        text: "I cover her warm, ink-faint fingers with mine across the lace runner. \"My next word is 'Tomorrow,' Sofiya. And my honest association is walking down St. Volodymyr's Hill beside you without a numbered badge on either of our coats.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Misty-Eyed Smile", emote: "💗" } },
        speaker: "sofiya",
        text: "\"That is fourteen words, Dr. Bolbochan... and I refuse to deduct a single point.\""
      },
      {
        text: "She turns her palm upward under mine, lacing our fingers together while we share the last flaky, ruby-sweet corner of sour-cherry strudel."
      },
      {
        speaker: "sofiya",
        text: "\"Even if winter lasts until April here, Petro, you make it feel as though the thaw has already started under the snow.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Devotion",
        text: "\"Then we shall guard that thaw like our best crystal seed.\""
      },
      {
        text: "When I drape her knitted shawl around her shoulders at the door, she leans briefly against my chest, smelling of rosehips, cinnamon, and home."
      }
    ],
    next: "week_end_step"
  },

  date_sofiya_cafe_b: {
    bg: "cafe",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Playful Architect",
        text: "Borrowing my fountain pen, I turn over our clean paper napkin and sketch a sunlit veranda overlooking Dnipro slopes—complete with three sour-cherry trees, a beehive, and strictly zero Geiger counters."
      },
      {
        stage: { center: { char: "sofiya", mood: "Delighted Wonder", emote: "🌸" } },
        speaker: "sofiya",
        text: "\"Wait—give me the pen! Your roof pitch won't shed spring rain properly, and we clearly need a greenhouse window on the south wall for my winter herbs.\""
      },
      {
        sfx: "heart",
        text: "Heads close together over the marble table, we co-design an entire peacetime cottage in fountain-pen ink until our shoulders press warmly together."
      },
      {
        speaker: "sofiya",
        text: "\"May I keep the blueprint, Chief Designer? I want to tuck it inside my crystallography ledger for grey Tuesdays.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Promise",
        text: "\"Keep it safely, Sofiya. One day we will check our measurements on site.\""
      },
      {
        text: "She folds the napkin like a treasure into her handbag, her smile glowing warmer than every brass lamp on the streetcar avenue."
      }
    ],
    next: "week_end_step"
  },

  date_sofiya_cafe_c: {
    bg: "cafe",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Quiet Reverence",
        text: "I touch the rim of my silver tea-holder softly against hers—the old student toast when speeches were unsafe. \"To the Cellar of Constants, Sofiya. And to proving that gentle hands build stronger lattices than iron fists.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Radiant Composure", emote: "✨" } },
        speaker: "sofiya",
        text: "\"To gentle hands, Petro. You know, Prof. Ostap told me yesterday that you carry Kyiv in your spine the way musicians carry pitch. Sitting here with you, I believe him.\""
      },
      {
        text: "She spoons a tart ruby cherry onto my saucer with domestic grace, watching with quiet delight as I savor every drop of real sugar and tea."
      },
      {
        speaker: "bolbochan",
        protagMood: "Restored Spirit",
        text: "\"Careful, Dr. Vyshnevska. Spoil me like this and Stolovaya barley shrapnel will become wholly survivable on Mondays.\""
      },
      {
        speaker: "sofiya",
        text: "\"Then we shall simply have to make Sunday strudel a recurring experimental constant~.\""
      },
      {
        text: "Calm, discreet, and quietly radiant together, we stroll back past the patrol booth without drawing a shred of suspicion—carrying an unshakable warmth into the week ahead."
      }
    ],
    next: "week_end_step"
  },

  // --- DARYA × CAFÉ ---
  date_darya_cafe: {
    bg: "cafe",
    item: "plombir",
    music: "jazz",
    clearStage: true,
    lines: [
      {
        protagMood: "Amused Chivalry",
        text: "Outside Café 'Morozhenoye,' the street thermometer reads minus twenty-two Celsius—cold enough to freeze birch sap solid. Inside, Sgt. Darya Gromova unbuttons her 312th Battalion sheepskin coat, flexes shoulders broad enough to clear a trench doorway, and beams at the dessert menu like a kid storming a toy shop."
      },
      {
        stage: { center: { char: "darya", mood: "Heroic Sweet Tooth!", emote: "🍨" } },
        speaker: "darya",
        text: "\"Comrade Waitress! Forget tea—bring me the **Mount Elbrus Triple Plombir Sundae** with extra raspberry syrup and crushed wafer! Hot weather, cold weather, a Ural girl eats ice cream when she sees ice cream!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Dry Concern",
        text: "\"Dasha, my dear sergeant, that crystal chalice arriving at our table appears to contain half a kilogram of sub-zero dairy snow. Even Arctic explorers pace themselves.\""
      },
      {
        stage: { center: { char: "darya", mood: "Boisterous Grin", emote: "💪" } },
        speaker: "darya",
        text: "\"Hah! Listen to Professor Mustache worrying about frostbite indoors! Watch and learn how the 312th Guard Rifle Battalion conquers Mount Elbrus in three spoonfuls!\""
      },
      {
        text: "True to her terrifying word, Darya excavates a trench-shovel-sized scoop of creamy vanilla Plombir, follows it immediately with a second heroic charge, and grins triumphantly for approximately one point five seconds."
      },
      {
        shake: true,
        stage: { center: { char: "darya", mood: "CATASTROPHIC BRAIN-FREEZE!", emote: "🥶" } },
        speaker: "darya",
        text: "\"—GHHHKKKK! Oi, mama—MY FOREHEAD! Petro, an artillery shell just detonated behind my eyebrows! Why is the ceiling spinning in waltz time?!\""
      },
      {
        text: "Six feet of fearless Red Army muscle claps both calloused hands to her temples, squeezing her eyes shut with a pathetic little whimper that makes her look twelve years old."
      },
      {
        speaker: "bolbochan",
        protagMood: "Calm Rescuer",
        text: "\"Press your tongue flat against the roof of your mouth, Sergeant—basic thermodynamics! Conduct heat back into the sphenopalatine ganglion before Mount Elbrus claims another casualty.\""
      },
      {
        stage: { center: { char: "darya", mood: "Groaning Adorably", emote: "😵‍💫" } },
        speaker: "darya",
        text: "\"Th-thphenopalatine whaaat?! Ow, ow, it's working... Curse that delicious glacial ambush! And now my fingers are freezing from holding the silver goblet!\""
      },
      {
        text: "Without hesitation, I set my steaming porcelain teacup between us, reach across the lace tablecloth, and cradle both of Darya's chilled, battle-roughened hands gently between my warm palms right above the rising steam."
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Short-Circuiting Blush!", emote: "😳" } },
        text: "The fearless sergeant who once knocked out a corrupt commissar with one punch goes rigid as a birch plank. Her tanned cheeks flush bright poppy-red from cheekbone to hairline."
      },
      {
        speaker: "darya",
        text: "\"P-Petro?! Wh-what are you doing?! My hands are all rough from rifle oil and magnet chains—you shouldn't hold 'em like some fine Kyiv lady's!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Chivalrous Warmth",
        protagEmote: "💗",
        text: "I gently rub warmth back into her knuckles over the fragrant tea steam, never letting go."
      }
    ],
    choicePrompt: "How do you melt Darya's shyness over the steaming teacup?",
    choices: [
      {
        label: "🫖 Tell her softly that the strong hands protecting you every day deserve gentler care than anyone's",
        tag: "Darya +10💗 | Troops +6",
        effects: { affection: { darya: 10 }, battalion: 6 },
        next: "date_darya_cafe_a"
      },
      {
        label: "🍨 Offer to 'co-assault' the rest of Mount Elbrus spoon-by-spoon together at safe thermal speed",
        tag: "Darya +9💗 | Suspicion -4",
        effects: { affection: { darya: 9 }, suspicion: -4 },
        next: "date_darya_cafe_b"
      },
      {
        label: "🎩 Kiss her knuckles like a Kyiv cavalier and praise how pretty she looks with her braid down",
        tag: "Darya +10💗 | Core +3%",
        effects: { affection: { darya: 10 }, bimba: 3 },
        next: "date_darya_cafe_c"
      }
    ]
  },

  date_darya_cafe_a: {
    bg: "cafe",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Sincere Respect",
        text: "\"These hands steady eighty-kilogram shielding blocks when a slip would crush my ribs, Dasha, and sneak extra buckwheat onto my tray when no one is looking. In Kyiv, we would call them noble hands indeed.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Shyly Glowing", emote: "💓" } },
        speaker: "darya",
        text: "\"...Aw, quit talking like a poem, Professor Mustache, or my ears are gonna melt the rest of my sundae.\""
      },
      {
        text: "Despite her protest, she doesn't pull her fingers back—instead curling her thumb shyly around mine above the warm porcelain cup."
      },
      {
        speaker: "darya",
        text: "\"Nobody's ever warmed my hands before. Usually folks ask me to carry an anvil or open stuck jam jars. ...You can hold 'em a minute longer, if yours aren't getting cold.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Smile",
        text: "\"Not in the slightest, Sergeant.\""
      },
      {
        text: "By the time we leave 'Morozhenoye,' Darya walks half a step closer than military escort regulations require, humming happily all the way back to the barracks."
      }
    ],
    next: "week_end_step"
  },

  date_darya_cafe_b: {
    bg: "cafe",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Tactical Humor",
        text: "\"Clearly a frontal charge against Mount Elbrus was reckless, Sergeant. Allow your Chief Designer to regulate the cadence: one small spoonful of Plombir, followed by one sip of hot sweet tea.\""
      },
      {
        stage: { center: { char: "darya", mood: "Eager Grin", emote: "😊" } },
        speaker: "darya",
        text: "\"Deal! Here—open ranks, Professor, you take the cherry-syrup ridge on the left flank first!\""
      },
      {
        sfx: "heart",
        text: "Leaning across the marble table, Darya holds out a silver spoonful of raspberry-drizzled Plombir for me herself, blushing furiously the instant she realizes how much we look like newlyweds at a resort."
      },
      {
        speaker: "bolbochan",
        protagMood: "Gallant",
        text: "\"Magnificent reconnaissance, Dasha. Truly the finest dairy campaign since Hannibal crossed the Alps.\""
      },
      {
        speaker: "darya",
        text: "\"Hehe! Stick with me, Petro—we'll conquer every dessert menu from here to the Black Sea!\""
      },
      {
        text: "Laughing together behind the lace curtains, even nearby town patrols smile and wave us past without a second glance."
      }
    ],
    next: "week_end_step"
  },

  date_darya_cafe_c: {
    bg: "cafe",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Old-World Cavalier",
        text: "Lifting her warmed fingers lightly, I brush a courteous Kyiv salute against her knuckles. \"Besides, Sergeant Gromova, brain-freeze or no, letting your braid rest over your shoulder today suits you wonderfully.\""
      },
      {
        sfx: "heart",
        shake: true,
        stage: { center: { char: "darya", mood: "Steam-Engine Crimson!", emote: "😳" } },
        speaker: "darya",
        text: "\"Wha—YOU NOTICED?! Sofiya helped me comb it out with birch water before roll call and—gah! My face is hotter than the samovar now, brain-freeze cured, mission accomplished!\""
      },
      {
        text: "She hides half her face behind the empty crystal sundae goblet, peeking over the rim at me with bright, bashful amber-brown eyes."
      },
      {
        speaker: "darya",
        text: "\"...Do you really think I look alright? Not just like a big birch tree in boots?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Assurance",
        text: "\"You look thoroughly enchanting, Dasha. Though I pity any fool who underestimates your right hook.\""
      },
      {
        text: "Beaming from ear to ear, Darya practically floats beside me down the snowy sidewalk, swinging her mittens with newly discovered maidenly pride."
      }
    ],
    next: "week_end_step"
  },

  // --- MARTA × CAFÉ ---
  date_marta_cafe: {
    bg: "cafe",
    item: "plombir",
    music: "jazz",
    clearStage: true,
    lines: [
      {
        protagMood: "Bracing for Genius",
        text: "Taking twenty-two-year-old oscillator prodigy Marta Lindemann into a peaceful pastry café is, as I quickly discover, akin to smuggling a live Tesla coil into a porcelain museum."
      },
      {
        stage: { center: { char: "marta", mood: "Caffeinated Sorceress!", emote: "☕" } },
        speaker: "marta",
        text: "\"Behold, Mein Chief Designer! Genuine roasted coffee beans—liberated from the directorate reserve! Waitress, one double espresso, black as the cosmic void... plus four—nein, FIVE cubes of beet sugar!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Dry Calculations",
        text: "\"Marta, five sugar cubes in an espresso cup will not dissolve; they will form an archipelago. Your resting heart rate already rivals a hummingbird's.\""
      },
      {
        stage: { center: { char: "marta", mood: "Mad Engineering!", emote: "⚡" } },
        speaker: "marta",
        text: "\"Nonsense! Sugar is pure ATP for the prefrontal cortex! Watch—before we consume them, observe how I solve Tuesday's phase-leakage in our Bimba-Sphere using café cutlery!\""
      },
      {
        text: "In ninety breathless seconds, Marta commandeers twelve sugar cubes, three silver teaspoons, two saucers, and the salt shaker—constructing a miraculous, self-supporting cantilevered arch across our marble tabletop."
      },
      {
        speaker: "marta",
        text: "\"Zere! Each sugar cube represents a potential barrier! Classically, the poppy-seed crumb cannot cross without toppling the spoons—UNTIL I tap the saucer at harmonic resonance and—*voilà!* Quantum tunneling straight into your teacup!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Genuinely Impressed",
        text: "She strikes the saucer rim with a fingernail; the poppy-seed crumb hops cleanly over the sugar arch while the twelve-cube bridge holds steady without collapsing a millimeter. Even the neighboring table's chess players gape in awe."
      },
      {
        speaker: "bolbochan",
        text: "\"Good grief, Marta. That cantilevered damping ratio... you just solved the third-harmonic standing wave reflection with café tableware.\""
      },
      {
        stage: { center: { char: "marta", mood: "Triumphant Smugness", emote: "✨" } },
        speaker: "marta",
        text: "\"Mwahaha! Tremble before Frau Blitz, Architect of the Sugar Continuum! Naturally, only a supreme intellect like yours could appreciate my geometry on sight!\""
      },
      {
        text: "Then her stomach lets out a tiny, betrayed squeak—reminding us both she skipped breakfast again in the oscillator loft. Flushing pink, Marta spears a flaky almond horn on her dessert fork and points it imperiously at my mustache."
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Flustered Caretaking!", emote: "😳" } },
        speaker: "marta",
        text: "\"O-open up, Mein Chief Designer! If my sole worthy scientific rival faints from hypoglycemia, I shall perish of intellectual loneliness! I am fueling your magnificent cerebral cortex—do NOT read romantic sentiment into this pastry vector!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Tender Amusement",
        protagEmote: "⚡",
        text: "Her sleeve slips back as she holds the fork steady, showing ink-stained wrists and earnest, wide violet-grey eyes waiting anxiously for my verdict."
      }
    ],
    choicePrompt: "How do you accept 'Frau Blitz's' scientific pastry offering?",
    choices: [
      {
        label: "🥐 Accept the bite gracefully, then insist on feeding the hungry genius the other half yourself",
        tag: "Marta +10💗 | Core +5%",
        effects: { affection: { marta: 10 }, bimba: 5 },
        next: "date_marta_cafe_a"
      },
      {
        label: "📐 Write down her sugar-arch equation together and declare it the 'Lindemann-Bolbochan Theorem'",
        tag: "Marta +10💗 | Core +6%",
        effects: { affection: { marta: 10 }, bimba: 6 },
        next: "date_marta_cafe_b"
      },
      {
        label: "☕ Confiscate her fifth sugar cube, order her hot cocoa & buttered rolls, and fuss over her cold fingers",
        tag: "Marta +9💗 | Suspicion -4",
        effects: { affection: { marta: 9 }, suspicion: -4 },
        next: "date_marta_cafe_c"
      }
    ]
  },

  date_marta_cafe_a: {
    bg: "cafe",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gallant Turnabout",
        text: "I take a polite bite from her fork—crisp almond marzipan and warm butter—then gently turn her wrist 180 degrees so the remaining half aims straight back at its creator. \"Newton's Third Law, Fräulein Lindemann. Equal and opposite pastry vectors.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Short-Circuiting Empress!", emote: "💓" } },
        speaker: "marta",
        text: "\"Wha—using classical mechanics against a quantum sorceress is cheating! ...Mmph.\""
      },
      {
        text: "She takes the bite with cheeks glowing bright peony-pink, chewing in tiny, unusually quiet nibbles like an appeased squirrel."
      },
      {
        speaker: "marta",
        text: "\"...Delicious. In Prague, my Papa used to buy almond horns after Saturday colloquia. Nobody has shared one with me since thirty-eight, Petro.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Promise",
        text: "\"Then consider Saturday and Sunday colloquia officially reinstated, Marta.\""
      },
      {
        text: "For the rest of the afternoon, 'Frau Blitz' forgets her villainous laugh entirely, happily swinging her boots beneath the booth as we trade equations and crumbs."
      }
    ],
    next: "week_end_step"
  },

  date_marta_cafe_b: {
    bg: "cafe",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Academician's Salute",
        text: "After savoring the almond pastry, I pull out my pocket notebook and transcribe her spoon-and-sugar geometry carefully, titling the top line in bold ink: **The Lindemann-Bolbochan Damping Bridge (Café Morozhenoye, 1943)**."
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Starry-Eyed Wonder", emote: "✨" } },
        speaker: "marta",
        text: "\"You... put my name first? Academician Krutov's ilk in Berlin and Moscow always erased junior assistants' names before the ink dried...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Unwavering Integrity",
        text: "\"You built the arch, Marta. When this madness ends and the journals in Zurich and Kyiv open again, the world will read your name where it belongs.\""
      },
      {
        stage: { center: { char: "marta", mood: "Fierce Devotion", emote: "💗" } },
        text: "Marta's eyes shimmer brightly; she snatches up her espresso cup and clinks it decisively against my tea glass."
      },
      {
        speaker: "marta",
        text: "\"Zhen hear my oath, Petro Bolbochan: my coils, my lightning, and my genius belong to OUR laboratory alone! Let Moscow send ten commissions—we shall blind them with brilliance!\""
      },
      {
        text: "After mercifully paying the baffled waitress two extra rubles for twelve slightly sticky sugar cubes, we march back to Combine-404 practically crackling with inspiration."
      }
    ],
    next: "week_end_step"
  },

  date_marta_cafe_c: {
    bg: "cafe",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gentle Authority",
        text: "I accept the almond bite, smoothly intercept her fifth sugar cube mid-air, and signal the waitress for a mug of steamed milk-cocoa and two hot buttered buns. \"Even dark-matter empresses require real calories and warm hands, Marta.\""
      },
      {
        stage: { center: { char: "marta", mood: "Grumbling Purr", emote: "😳" } },
        speaker: "marta",
        text: "\"Tch! Tyranny! Maternal tyranny disguised behind a dashing Ukrainian mustache! ...Ooh, wait, has that cocoa got real cinnamon foam on top?\""
      },
      {
        sfx: "heart",
        text: "When I tuck a warm napkin around the steaming mug and place her ink-stained hands around it, Marta lets out a tiny, blissful sigh and slumps contentedly against the plush booth back."
      },
      {
        speaker: "marta",
        text: "\"...My hands are always freezing in the oscillator loft. You notice absurdly small boundary conditions, Petro.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Soft Smile",
        text: "\"Only the important ones, Frau Blitz.\""
      },
      {
        text: "Warm, fed, and sporting a tiny cocoa mustache of her own, Marta skips beside me through the snowdrifts back to the monastery gates."
      }
    ],
    next: "week_end_step"
  },

  // --- KLAVA × CAFÉ ---
  date_klava_cafe: {
    bg: "cafe",
    item: "plombir",
    music: "jazz",
    clearStage: true,
    lines: [
      {
        protagMood: "Dashing Conspirator",
        text: "Walking into Café 'Morozhenoye' on Sunday with Combine Quartermaster Klavdiya Zaitseva is like entering Monte Carlo on the arm of its secret proprietor. Before I even hang my coat, the head waitress gasps in delight."
      },
      {
        stage: { center: { char: "klava", mood: "Odessa VIP Queen", emote: "😉" } },
        speaker: "klava",
        text: "\"Sonya, golden heart! Haven't seen those dimples since Deribasovskaya Street in forty! Meet Dr. Petro Bolbochan—the smartest mustache between Kyiv and Vladivostok. Put us by the velvet drape, darling, away from drafty ears.\""
      },
      {
        text: "Within three minutes, standard ration menus vanish. From beneath the counter arrives an unmarked silver tier holding rose-water Turkish delight, hot spiced tea with cognac lemon peel, and six crisp **Crimean almond macarons** rumored extinct north of Rostov."
      },
      {
        speaker: "bolbochan",
        protagMood: "Wry Admiration",
        text: "\"Heaven preserve me, Klava. If we parachuted you into Antarctica, within forty-eight hours you would have penguin waiters serving chilled Caucasian champagne.\""
      },
      {
        stage: { center: { char: "klava", mood: "Sultry Chuckle", emote: "✨" } },
        speaker: "klava",
        text: "\"Forty-eight? Sweetheart, you wound my professional pride—give me twelve and a crate of nylon stockings. Eat an almond macaron; you've been squinting at blueprints all week.\""
      },
      {
        text: "Resting her chin lightly on one palm, Klava traces the rim of her tea glass while the gramophone croons an old Leonid Utyosov Odessa tango. Then her green eyes glint with playful mischief."
      },
      {
        speaker: "klava",
        text: "\"Give me your right hand across the lace, Professor. My grandmother on Moldavanka taught me gypsy palm-reading before I learned multiplication. Let's see what fate wrote for Chief Designer 0404.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Indulgent Wit",
        text: "\"A theoretical physicist consulting chiromancy? If the Academy hears of this, they will revoke my chalk ration. Proceed, Madame Zaitseva.\""
      },
      {
        stage: { center: { char: "klava", mood: "Tracing His Palm", emote: "💚" } },
        text: "Her fingertips are warm, deft, and unexpectedly gentle as she cradles my upturned palm over the lace tablecloth, tracing the creases slowly."
      },
      {
        speaker: "klava",
        text: "\"Mmm... stubborn head line—sharp enough to cut glass, hides secrets inside equations. Long life line, thank goodness, provided somebody keeps smuggling butter into your soup. And this heart line here...\""
      },
      {
        speaker: "klava",
        text: "Her voice drops half an octave, losing a trace of its armor. \"...Deep, loyal to a fault, and terribly dangerous for a cynical black-market girl who swore off idealists.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Old-World Turnabout",
        text: "Slowly, I turn my hand beneath hers, catching her slender fingers gently—and lift her hand to press a warm, unhurried kiss directly to the soft pulse point inside her wrist, just below her cuff."
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Genuinely Flustered!", emote: "😳" } },
        speaker: "klava",
        text: "\"—Oh! P-Petro... wait, hold on, that wasn't in the Moldavanka manual—\""
      },
      {
        protagMood: "Velvet Composure",
        protagEmote: "💗",
        text: "For the first time since October, Zarechny-404's unflappable underground queen blushes to the roots of her dark curls, her pulse fluttering rapidly beneath my thumb."
      }
    ],
    choicePrompt: "Klava is genuinely flustered for once! How do you follow up?",
    choices: [
      {
        label: "💋 Hold her gaze softly and read HER palm right back: predicting Black Sea sun and freedom together",
        tag: "Klava +10💗 | Samizdat +2",
        effects: { affection: { klava: 10 }, samizdat: 2 },
        next: "date_klava_cafe_a"
      },
      {
        label: "🥂 Clink tea glasses smoothly and tease that an Odessa queen looks breathtaking when she blushes",
        tag: "Klava +9💗 | Suspicion -5",
        effects: { affection: { klava: 9 }, suspicion: -5 },
        next: "date_klava_cafe_b"
      },
      {
        label: "🍬 Pocket two Crimean macarons carefully for Prof. Ostap while thanking Klava for guarding everyone's hope",
        tag: "Klava +10💗 | Samizdat +1 | Core +3%",
        effects: { affection: { klava: 10 }, samizdat: 1, bimba: 3 },
        next: "date_klava_cafe_c"
      }
    ]
  },

  date_klava_cafe_a: {
    bg: "cafe",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Kyiv Romantic",
        text: "Turning her slender palm upward between mine, I trace the line beneath her fingers. \"Allow a Kyiv amateur a counter-reading, Klavdiya. Here I see salt wind off Arcadia Beach, acacia blossoms in May, and zero quartermaster ledgers to forge.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Breathless Smile", emote: "💓" } },
        speaker: "klava",
        text: "\"...And is there a certain impossible physicist in a linen shirt arguing thermodynamics on my balcony in that reading?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Certainty",
        text: "\"Try sailing out of Odessa harbor without him and see how far you get.\""
      },
      {
        text: "Klava's teasing armor melts into a slow, luminous smile. She squeezes my fingers tightly across the lace tablecloth before resting her cheek on her other hand."
      },
      {
        speaker: "klava",
        text: "\"Lord help me, Sonya's gonna tell half of Odessa that Klavdiya Zaitseva went weak in the knees over one kiss on the wrist. Worth every rumor, handsome.\""
      },
      {
        text: "Arm-in-arm beneath the snowy streetlamps, she slips two extra black-market news dispatches into my pocket before we reach the Combine checkpoint."
      }
    ],
    next: "week_end_step"
  },

  date_klava_cafe_b: {
    bg: "cafe",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Playful Charm",
        text: "\"Imagine that—the Underground Empress of Combine-404, undone not by SMERSH auditors, but by standard nineteenth-century Kyiv manners. The crimson suits your green eyes magnificently, Klava.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Playful Surrender", emote: "💚" } },
        speaker: "klava",
        text: "\"Oh, you wicked aristocrat! You hide behind chalk dust all week and then ambush a girl like Count Monte Cristo over macarons!\""
      },
      {
        text: "Laughing low in her throat, she taps her lemon-spiced tea glass against mine and leans close enough for her perfume—clove, cedar, and contraband French soap—to drift across the table."
      },
      {
        speaker: "klava",
        text: "\"Fair warning, Petro: now that you know how to make me blush, I'm doubling my Sunday monopoly on your calendar.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gallant Bow",
        text: "\"An embargo I accept with pleasure.\""
      },
      {
        text: "Even Sonya refuses payment at the register, winking at Klava as we slip smoothly past every town snooper back into the monastery."
      }
    ],
    next: "week_end_step"
  },

  date_klava_cafe_c: {
    bg: "cafe",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gratitude",
        text: "Still holding her hand warmly with one of mine, I wrap two almond macarons neatly in clean paper for Prof. Ostap's barracks tea. \"People call you a smuggler, Klava. What you actually smuggle into Combine-404 is dignity—and reminders that beauty still exists.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Deeply Moved", emote: "💗" } },
        speaker: "klava",
        text: "\"...Don't look at me like that, Petro, or you'll ruin my mascara in front of an Odessa witness.\""
      },
      {
        text: "She blinks rapidly, then reaches up to straighten my coat lapel with lingering tenderness, her thumb brushing just beneath my collar."
      },
      {
        speaker: "klava",
        text: "\"Tell Ostap those almonds came off a sunny hillside above Yalta. And keep your head high this week, my Chief Designer—I've got your back in every tunnel under this mountain.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Steadfast",
        text: "\"I know you do, Klava. Always.\""
      },
      {
        text: "With warm macarons in my coat pocket and an unbreakable ally beside me, the frozen Ural dusk feels ten degrees warmer."
      }
    ],
    next: "week_end_step"
  },

  // =========================================================================
  // 2. DOM KULTURY VELVET CINEMA (bg: "cinema", music: "tender")
  // =========================================================================

  // --- VALERIA × CINEMA ---
  date_valeria_cinema: {
    bg: "cinema",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Matinee Poise",
        text: "Inside Zarechny-404's grand Palace of Culture, heavy crimson velvet drapes hush the winter wind. Dust motes waltz down the silver beam of the 35mm carbon-arc projector as we settle into Row Seven for a Sunday screening of *Circus* paired with reels from *Volga-Volga*."
      },
      {
        stage: { center: { char: "valeria", mood: "Inspecting Sightlines", emote: "📋" } },
        speaker: "valeria",
        text: "\"Row Seven, seats twelve and thirteen. Acceptable perimeter visibility, emergency exit four meters to port, and minimal acoustic leakage. You may remove your coat, Dr. Bolbochan.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Whispered Wit",
        text: "\"A relief, Citizen Major. I feared you might demand identity papers from Lyubov Orlova the moment she stepped onto the screen.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Professional Critique", emote: "💢" } },
        speaker: "valeria",
        text: "\"Well, look at that circus cannon stunt! Zero safety harness, unvetted foreign impresario, and not a single stamped municipal permit in frame! Who approved this choreography?!\""
      },
      {
        text: "For the first fifteen minutes, Valeria whispers crisp state-security critiques of slapstick steamboat captains and runaway musical numbers—yet as the theater darkens and the sweeping romantic waltz swells from the horns, her posture gradually softens."
      },
      {
        stage: { center: { char: "valeria", mood: "Spellbound in Silver Light", emote: "✨" } },
        text: "Silver screen-light catches the curve of her eyelashes. Unconsciously, she pulls off her leather gloves, resting her bare left hand on the plush crimson velvet armrest between our seats while humming three bars of the lullaby under her breath."
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Stillness",
        text: "My own hand already rests two centimeters away on that very armrest. As the heroine onscreen leaps into her beloved's arms beneath papier-mâché stars, Valeria's cool, slender fingers slide sideways—and curl directly over mine."
      },
      {
        sfx: "heart",
        text: "Ten seconds pass. Twenty. Her thumb strokes once—absentmindedly, tenderly—across my knuckle before her brain abruptly receives a telegram from her nervous system."
      },
      {
        stage: { center: { char: "valeria", mood: "Velvet Armrest Panic!", emote: "😳" } },
        shake: true,
        speaker: "valeria",
        text: "\"—!\""
      },
      {
        text: "She stiffens like a bayonet, glances down at our intertwined fingers in the silver projector glow, starts to yank her hand back—and then stubbornly tightens her grip instead, staring dead ahead with glowing crimson ears."
      },
      {
        speaker: "valeria",
        text: "\"I-It's drafty in Row Seven! Notoriously substandard municipal heating! This is purely bilateral thermal conservation so neither of us shivers during lab calibration tomorrow—understood, 0404?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Chivalrous Whisper",
        protagEmote: "💗",
        text: "Keeping my eyes politely on the silver screen so nobody in Row Eight notices her blush, I turn my palm warmly upward beneath hers."
      }
    ],
    choicePrompt: "How do you cooperate with Major Voronova's 'thermal conservation' in Row Seven?",
    choices: [
      {
        label: "🤝 Interlace your fingers firmly with hers and drape your wool coat over both your hands",
        tag: "Valeria +10💗 | Suspicion -4",
        effects: { affection: { valeria: 10 }, suspicion: -4 },
        next: "date_valeria_cinema_a"
      },
      {
        label: "🎶 Whisper that her quiet humming beats the Moscow State Orchestra by a landslide",
        tag: "Valeria +10💗 | Core +4%",
        effects: { affection: { valeria: 10 }, bimba: 4 },
        next: "date_valeria_cinema_b"
      },
      {
        label: "🍬 Slip a paper-wrapped lemon drop into her free palm like two truant schoolkids",
        tag: "Valeria +9💗 | Suspicion -5",
        effects: { affection: { valeria: 9 }, suspicion: -5 },
        next: "date_valeria_cinema_c"
      }
    ]
  },

  date_valeria_cinema_a: {
    bg: "cinema",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Protective Warmth",
        text: "Without a word of teasing, I lace my fingers securely between hers and spread my folded wool overcoat across the armrest—hiding our joined hands completely from every prying eye in the hall."
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Hidden Hand-Hold", emote: "💓" } },
        speaker: "valeria",
        text: "\"...Clever concealment protocol, Bolbochan. Five out of five for operational tradecraft.\""
      },
      {
        text: "Underneath the heavy wool coat, her fingers relax completely, squeezing mine whenever the orchestra swells during the finale."
      },
      {
        speaker: "valeria",
        text: "\"When I was sixteen in Leningrad, my father took me to see *Circus* the week before his arrest. I never thought I could watch this reel again without my chest aching... Thank you, Petro.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Devotion",
        text: "\"Any Sunday you wish to sit in Row Seven, Valeria, Seat Twelve is reserved.\""
      },
      {
        text: "Even after the house chandeliers flicker back to life, she waits until the aisle empties before reluctantly letting my hand go."
      }
    ],
    next: "week_end_step"
  },

  date_valeria_cinema_b: {
    bg: "cinema",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Velvet Baritone",
        text: "Leaning two inches toward her ear, I murmur beneath the film score: \"Incidentally, Citizen Major, your mezzo-soprano on that lullaby has considerably truer pitch than the soundtrack horn section.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Blushing Scarlet in the Dark", emote: "😳" } },
        speaker: "valeria",
        text: "\"Y-you heard that?! The projector fan is sixty decibels—do you possess bat ears in addition to an insufferable mustache?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Smile",
        text: "\"A physicist is trained to detect pure harmonics through background noise.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Secretly Pleased", emote: "💗" } },
        text: "Valeria bites her lip to suppress a smile, leaning just close enough that a silver-blonde lock from her braid brushes my shoulder in the silver light."
      },
      {
        speaker: "valeria",
        text: "\"...Hmph. Perhaps if Combine-404 survives till spring without exploding, I may hum the second verse. Strictly off the record.\""
      },
      {
        text: "Walking out under the Palace of Culture portico, her step is lighter than I have ever seen it—and my Monday security audit mysteriously shrinks to a rubber stamp."
      }
    ],
    next: "week_end_step"
  },

  date_valeria_cinema_c: {
    bg: "cinema",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Playful Gallantry",
        text: "Keeping her left hand warm in mine, I reach into my waistcoat with my right and press a contraband Leningrad lemon drop silently into her other palm. \"Emergency rations for drafty rows, Major.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Delighted Surprise", emote: "✨" } },
        speaker: "valeria",
        text: "\"Real lemon oil?! Where on earth—Klava. Do NOT answer, I refuse to open an inquiry into delicious evidence.\""
      },
      {
        sfx: "heart",
        text: "With the tiniest rustle of wax paper, she pops the candy past her lips and sighs contentedly, letting her shoulder rest squarely against mine through the entire third act."
      },
      {
        speaker: "valeria",
        text: "\"Sweet and tart at once... Rather like sharing an afternoon pass with a stubborn Kyiv academician.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Charmed",
        text: "\"High praise from Zarechny-404's toughest film critic.\""
      },
      {
        text: "As the credits roll in Cyrillic silver, Valeria slips the folded candy wrapper into her coat pocket like a pressed souvenir."
      }
    ],
    next: "week_end_step"
  },

  // --- SOFIYA × CINEMA ---
  date_sofiya_cinema: {
    bg: "cinema",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Gentle Attentiveness",
        text: "The Sunday matinee at the Dom Kultury is a faded pre-war historical romance filmed along sunlit riverbanks—all fluttering parasols, nineteenth-century string quartets, and letters carried through snowstorms."
      },
      {
        stage: { center: { char: "sofiya", mood: "Wistful Radiance", emote: "🌸" } },
        text: "Beside me in the plush crimson row, Dr. Sofiya Vyshnevska sits with her hands folded neatly over her handbag, the silver projector beam turning the fine wisps of hair at her temples into spun moonlight."
      },
      {
        speaker: "sofiya",
        text: "\"Look at those poplar trees behind the ferry landing, Petro... Whoever filmed that river bend shot it south of Kaniv. You can tell by the chalk cliffs and the way the summer light hits the water.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Soft Nostalgia",
        text: "\"Good eye, Dr. Vyshnevska. My father took me past those exact cliffs on a mail steamer when I was ten. I dropped my straw cap overboard trying to salute Taras Hill.\""
      },
      {
        stage: { center: { char: "sofiya", mood: "Quiet Chuckle", emote: "😊" } },
        speaker: "sofiya",
        text: "\"Somehow I can picture ten-year-old Petro Bolbochan saluting with complete military gravity even without the mustache.\""
      },
      {
        text: "On screen, the film reaches its final act: after years of exile and winter separation, two lovers recognize each other across a foggy railway platform just as the station bell rings."
      },
      {
        stage: { center: { char: "sofiya", mood: "Misty Spectacles", emote: "💧" } },
        text: "Beside me, Sofiya goes very still. In the pale reflection from the screen, I notice the lenses of her wire-rimmed spectacles misting faintly as a single silent tear slips toward her cheek."
      },
      {
        speaker: "sofiya",
        text: "\"Oh, forgive me... How silly. I told myself I wouldn't cry at melodrama, yet when the train steam cleared and he still knew her voice after all those years...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Tender Chivalry",
        text: "Without speaking loud enough to break the spell, I offer my clean folded handkerchief and gently steady her elbow."
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Resting on His Shoulder", emote: "💗" } },
        text: "Sofiya removes her misted spectacles, dabs her eyelashes gratefully, and then—with a soft, trusting exhale—lets her head come to rest gently against my shoulder in the warm projector glow."
      },
      {
        speaker: "sofiya",
        text: "\"...Is my leaning too heavy on your coat, Petro? Everything looks blurry without my glasses, which makes the whole theater look like candlelight.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Heart Full",
        protagEmote: "💓",
        text: "Her hair smells faintly of dried lavender and monastery beeswax as the strings swell toward the final cadence."
      }
    ],
    choicePrompt: "Sofiya rests her head peacefully against your shoulder in the dark...",
    choices: [
      {
        label: "🧣 Clean her misted spectacles carefully with your handkerchief while telling her not to move an inch",
        tag: "Sofiya +10💗 | Core +4%",
        effects: { affection: { sofiya: 10 }, bimba: 4 },
        next: "date_sofiya_cinema_a"
      },
      {
        label: "🤍 Rest your cheek lightly against the crown of her hair and whisper a promise of sunny railway platforms",
        tag: "Sofiya +10💗 | Samizdat +1",
        effects: { affection: { sofiya: 10 }, samizdat: 1 },
        next: "date_sofiya_cinema_b"
      },
      {
        label: "🎶 Hum the old Ukrainian folk melody underlying the film's cello theme softly for her ear alone",
        tag: "Sofiya +9💗 | Suspicion -4",
        effects: { affection: { sofiya: 9 }, suspicion: -4 },
        next: "date_sofiya_cinema_c"
      }
    ]
  },

  date_sofiya_cinema_a: {
    bg: "cinema",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gentle Care",
        text: "\"Stay right where you are, Sofiya. Allow your chief optical technician to handle lens maintenance.\" Carefully taking her wire-rimmed spectacles, I polish both lenses crystal-clear on soft linen while she rests warm and undisturbed against my collarbone."
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Eyes Closed in Peace", emote: "🌸" } },
        speaker: "sofiya",
        text: "\"Mmm... Take your time, technician. Candlelight blur has considerable charm when one's pillow has such a steady heartbeat.\""
      },
      {
        text: "Only when КОНЕЦ ('THE END') shimmers across the silver screen do I slip her warmed spectacles gently back onto the bridge of her nose."
      },
      {
        speaker: "sofiya",
        text: "\"Crystal clear again. Though I warn you, Petro—looking at you in sharp focus from six inches away is almost harder on my pulse than the movie.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Smile",
        text: "\"An experimental hazard I gladly share, Dr. Vyshnevska.\""
      },
      {
        text: "Outside in the twilight snow, Sofiya keeps her gloved hand tucked securely inside the crook of my elbow all the way home."
      }
    ],
    next: "week_end_step"
  },

  date_sofiya_cinema_b: {
    bg: "cinema",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Quiet Vow",
        text: "Resting my cheek lightly against her soft hair, I whisper beneath the cello finale: \"No matter how thick the winter steam gets, Sofiya, I would recognize your voice across a hundred stations.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Trembling Smile", emote: "💓" } },
        text: "I feel her breath catch softly against my lapel; her fingers find the edge of my coat button and hold on as if anchoring us both against the century."
      },
      {
        speaker: "sofiya",
        text: "\"Promise me something simple, Petro. When we board a peacetime steamer past Kaniv one day... wear a straw hat again, and I shall tie a ribbon to it so the wind never steals it.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Devoted",
        text: "\"On my honor as a Kyiv gentleman—it is a pact.\""
      },
      {
        speaker: "sofiya",
        text: "\"Then this was the finest film I have ever barely watched.\""
      },
      {
        text: "Refreshed in spirit and bound by a quiet shared horizon, we step out beneath Zarechny-404's lantern-lit pines like two souls already halfway free."
      }
    ],
    next: "week_end_step"
  },

  date_sofiya_cinema_c: {
    bg: "cinema",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Lyrical Warmth",
        text: "Recognizing the disguised folk cadence the composer wove beneath the orchestral censors, I hum *Місяць на небі* (*The Moon in the Sky*) so softly only Sofiya, resting against my shoulder, can feel the resonance in my chest."
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Radiant Recognition", emote: "✨" } },
        speaker: "sofiya",
        text: "\"...You caught it too! My grandmother sang that exact melody shelling peas on summer evenings near Poltava.\""
      },
      {
        text: "In the velvet hush of the back row, she joins me on the final four bars—two barely audible harmonies blending seamlessly beneath the projector's whir."
      },
      {
        speaker: "sofiya",
        text: "\"See? Even inside state celluloid, old songs find a way through.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Serene Pride",
        text: "\"Just like us, Sofiya.\""
      },
      {
        text: "When the lights rise, not a soul around us suspects why Dr. Vyshnevska's cheeks carry the warm glow of a July orchard in mid-winter."
      }
    ],
    next: "week_end_step"
  },

  // --- DARYA × CINEMA ---
  date_darya_cinema: {
    bg: "cinema",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Bracing for Commentary",
        text: "When Sgt. Darya Gromova spotted posters for a thrilling frontline partisan adventure reel at the Dom Kultury, wild horses could not have dragged her toward any other Sunday venue. Armed with two paper cones of roasted sunflower seeds, she claims the plush seats beside me with gleaming eyes."
      },
      {
        stage: { center: { char: "darya", mood: "Tactical Film Critic!", emote: "💪" } },
        speaker: "darya",
        text: "\"Alright, Professor Mustache, prepare for authentic combat cinema! Wait—HOLD ON! Did that actor just throw an RGD-33 stick grenade like a turnip?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Hushed Amusement",
        text: "\"Shh, Dasha, half of Row Five is turning around—though I admit his parabolic trajectory looked suspiciously optimistic.\""
      },
      {
        stage: { center: { char: "darya", mood: "Whisper-Roaring", emote: "💢" } },
        speaker: "darya",
        text: "\"Optimistic?! He didn't even slide the fragmentation sleeve! And look how he's holding that Mosin carbine—one recoil kick and his collarbone goes to Vladivostok! Honestly, Moscow directors need two weeks with Starshina Chumak!\""
      },
      {
        text: "Then, halfway through Reel Two, the director abruptly pivots into Gothic suspense: our heroes creep onto a derelict, fog-shrouded **armored ghost-train** drifting riderless through a dead marsh at midnight."
      },
      {
        music: "crisis",
        text: "Violin strings screech like banshees. Rusted iron doors creak open by themselves. Fog coils past shattered lanterns—and suddenly a pale, hollow-eyed phantom conductor lunges straight into the camera lens with an echoing shriek!"
      },
      {
        shake: true,
        flash: true,
        stage: { center: { char: "darya", mood: "TERRIFIED DEATH-GRIP!", emote: "😱" } },
        speaker: "darya",
        text: "\"—EEP! MAMA RODNAYA, IT'S A LESHY ON RAILS!\""
      },
      {
        text: "In zero point one seconds, the six-foot titan of the 312th Guard Battalion—terror of corrupt commissars and heavy lifter of eighty-kilo lead bricks—launches sideways across the armrest, clamps both muscular arms around my right bicep in a hydraulic death-grip, and buries her face squarely into the crook of my neck!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Heroic Circulation Loss",
        text: "\"Ghk—! Courage, Sergeant! By my rough calculation, that phantom is merely double-exposed silver halide emulsion—and my humerus bone is approaching its elastic limit!\""
      },
      {
        music: "tender",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Hiding in His Shoulder!", emote: "😳" } },
        speaker: "darya",
        text: "\"I-Is the ghost gone?! Tell me when it's gone! Artillery I can punch, Germans I can shoot, tank treads I can pry with a crowbar—but SPOOKS?! Why didn't the poster warn us there were spooks, Petro?!\""
      },
      {
        text: "She peeks up from my collar with one wide, mortified amber eye, suddenly realizing she is practically sitting in my lap while clinging to me like a frightened kitten."
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Protector",
        protagEmote: "💗",
        text: "Feeling her heart hammering twenty-four beats a second against my ribs, I gently free my left hand to steady her trembling shoulder."
      }
    ],
    choicePrompt: "Your fearless bodyguard is terrified of cinema ghosts! What do you do?",
    choices: [
      {
        label: "🛡️ Pat her back gently and promise to 'shield her from every phantom' while describing the safe scenes",
        tag: "Darya +10💗 | Troops +6",
        effects: { affection: { darya: 10 }, battalion: 6 },
        next: "date_darya_cinema_a"
      },
      {
        label: "🔬 Demystify the spook by whispering the exact optical mirror trick used by the cameraman",
        tag: "Darya +9💗 | Core +4%",
        effects: { affection: { darya: 9 }, bimba: 4 },
        next: "date_darya_cinema_b"
      },
      {
        label: "🤫 Swear a solemn Cossack oath never to tell Starshina Chumak—in exchange for keeping your arm intact",
        tag: "Darya +10💗 | Suspicion -4",
        effects: { affection: { darya: 10 }, suspicion: -4 },
        next: "date_darya_cinema_c"
      }
    ]
  },

  date_darya_cinema_a: {
    bg: "cinema",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Warm Chivalry",
        text: "\"Fair division of labor, Dasha: you guard me from armed patrols and falling steel beams, and I shall personally intercept all ghosts, goblins, and marsh phantoms. Coast is clear now—we are back to regular explosions.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Bashful Snuggle", emote: "💓" } },
        speaker: "darya",
        text: "\"...Really? Just regular explosions? Phew! Though... maybe I oughta stay braced right here against your shoulder for five more minutes. In case that sneaky conductor comes back for Act Three.\""
      },
      {
        text: "Loosening her grip from 'bone-crushing' to 'warmly affectionate,' Darya stays tucked securely under my arm, resting her braided head just beneath my jaw."
      },
      {
        speaker: "darya",
        text: "\"You smell like cedar soap and chalkboard dust, Petro. Way nicer than barracks grease. Weird how a skinny physicist makes a girl feel safer than an armored bunker.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Chuckle",
        text: "\"Anytime a haunted locomotive threatens Zarechny-404, Sergeant, report straight to my shoulder.\""
      },
      {
        text: "When we exit into the sunlit snow, Darya puffs her chest back out for passing soldiers—while secretly hooking her pinky finger around mine inside my coat pocket."
      }
    ],
    next: "week_end_step"
  },

  date_darya_cinema_b: {
    bg: "cinema",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Soothing Professor",
        text: "\"Look closely at the phantom's boots, Dasha—it's Pepper's Ghost! Just an angled pane of glass reflecting an actor wrapped in a bedsheet offstage while flour blows past a studio fan.\""
      },
      {
        stage: { center: { char: "darya", mood: "Blinking in Relief", emote: "😮" } },
        speaker: "darya",
        text: "\"Wait... a bedsheet and flour?! That's IT?! Hah! Let an actor in a bedsheet jump out at me in a real alley, I'll fold him into a neat square for the laundry cart!\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Grateful Blush", emote: "💗" } },
        text: "Her confidence roaring back, she realizes her arms are still wrapped tight around mine—and blushes furiously instead of letting go."
      },
      {
        speaker: "darya",
        text: "\"Man, you know everything, Professor Mustache! Next time Marta talks spooky fourth-dimension nonsense, I'm calling you in to translate.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Wry Smile",
        text: "\"At your service, Sergeant—provided my right bicep survives to write equations tomorrow.\""
      },
      {
        text: "Sharing the rest of her roasted sunflower seeds hand-to-hand in the dark, we laugh softly through every absurd stunt until the closing march."
      }
    ],
    next: "week_end_step"
  },

  date_darya_cinema_c: {
    bg: "cinema",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Solemn Gentleman",
        text: "Placing my free hand over my heart, I whisper gravely: \"On my honor, Dasha, Starshina Chumak and the 312th Battalion shall hear only that Sergeant Gromova stared down the Ghost Train without blinking.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Melting Relief!", emote: "🥰" } },
        speaker: "darya",
        text: "\"Oh, Petro, you're a saint! If Taras found out I squeaked like a field mouse, the boys would paint little ghosts on my soup ladle till 1950!\""
      },
      {
        text: "Impulsively, Darya turns her head and presses a quick, warm, fiercely grateful kiss right onto my cheek—then freezes with eyes wide as saucers."
      },
      {
        speaker: "darya",
        text: "\"U-uh—that was a standard fraternal medal-of-silence salute! Eyes front, Prisoner 0404!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Touched Smile",
        text: "\"The highest decoration I have ever received, Dasha.\""
      },
      {
        text: "Rubbing my tingling cheek while Darya hides behind her sunflower-seed cone, the rest of Sunday afternoon feels positively golden."
      }
    ],
    next: "week_end_step"
  },

  // --- MARTA × CINEMA ---
  date_marta_cinema: {
    bg: "cinema",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Scientific Anticipation",
        text: "By miraculous luck, the Dom Kultury Sunday matinee is screening a rare archival print of *Cosmic Voyage* (*Kosmicheskiy Reys*, 1936)—complete with miniature lunar rockets, heroic Soviet cosmonauts, and Tsiolkovsky-approved stop-motion moonscapes."
      },
      {
        stage: { center: { char: "marta", mood: "Vibrating at 60 Hz!", emote: "🚀" } },
        text: "Beside me in the crimson plush seats, Marta Lindemann clutches the armrests so hard I expect sparks to shoot from her fingertips."
      },
      {
        speaker: "marta",
        text: "\"A SPACESHIP, Petro! Look at the tapered booster ramp! Finally, cinema worthy of my transcendent intellect—WAIT A SECOND! NEIN, NEIN, NEIN!\""
      },
      {
        shake: true,
        stage: { center: { char: "marta", mood: "Astrophysical Outrage!", emote: "💢" } },
        speaker: "marta",
        text: "\"Did they launch cats and an old academician in an unbaffled alcohol-oxygen cabin at NINE G's without gimbaled liquid dampers?! Zose poor astronauts are raspberry jam on the bulkhead!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Dry Hush",
        text: "\"Strictly speaking, Tsiolkovsky gave them padded water baths in Scene Four, Fräulein—though your whisper is currently audible on the Moon itself.\""
      },
      {
        stage: { center: { char: "marta", mood: "Furious Calculations", emote: "⚡" } },
        speaker: "marta",
        text: "\"And look at their lunar hops! One-sixth gravity does NOT conserve horizontal momentum like underwater ballet! Give me a piece of chalk, I am marching up to correct the projection screen!\""
      },
      {
        text: "Before Combine-404's mad oscillator prodigy gets us both arrested for vandalizing state celluloid, I deploy a tactical countermeasure: unwrapping a sweet, chewy milk-caramel *iriska* candy in the dark and slipping it neatly between her parted lips mid-rant."
      },
      {
        stage: { center: { char: "marta", mood: "Caramel-Muffled!", emote: "😳" } },
        speaker: "marta",
        text: "\"—Mmph?! Wh-what iz zis viscous sweet adhesive?! My jaws are—mmph—deliciously immobilized!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Deadpan Physics",
        text: "As she chews the rich caramel in wide-eyed silence, I smoothly slide my arm around the back of her velvet seat and draw her shiveringly slight shoulders gently against my side."
      },
      {
        speaker: "bolbochan",
        text: "\"And to compensate for the director's inadequate launch telemetry, allow me to simulate proper high-gravity acceleration restraint across the passenger bulkhead.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Overheating Cosmonaut!", emote: "💓" } },
        text: "Marta blinks rapidly up at me in the flickering silver moon-glow, cheeks glowing brighter than a cathode tube while the chewy caramel keeps her from launching a single chuunibyou speech for five glorious seconds."
      },
      {
        speaker: "marta",
        text: "\"*Gulp!* ...H-high-gravity restraint?! Mein Chief Designer, my heart rate just spiked to seven G's without leaving Earth's crust! Your experimental methods are dangerously unorthodox!\""
      },
      {
        protagMood: "Warm Amusement",
        protagEmote: "✨",
        text: "Yet instead of pulling away, she tucks both her ink-stained hands against my waistcoat and peers up from inside the curve of my arm."
      }
    ],
    choicePrompt: "Marta is tucked snugly in your 'high-gravity' embrace! How do you continue?",
    choices: [
      {
        label: "🌙 Whisper a genuine dream of building real peacetime rockets together once this war is behind you",
        tag: "Marta +10💗 | Core +5%",
        effects: { affection: { marta: 10 }, bimba: 5 },
        next: "date_marta_cinema_a"
      },
      {
        label: "🍬 Offer a second caramel whenever she starts lecturing—turning it into a playful game",
        tag: "Marta +9💗 | Suspicion -4",
        effects: { affection: { marta: 9 }, suspicion: -4 },
        next: "date_marta_cinema_b"
      },
      {
        label: "🪐 Name an imaginary lunar crater on screen 'Crater Lindemann' in honor of her brilliance",
        tag: "Marta +10💗 | Core +4%",
        effects: { affection: { marta: 10 }, bimba: 4 },
        next: "date_marta_cinema_c"
      }
    ]
  },

  date_marta_cinema_a: {
    bg: "cinema",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Visionary Warmth",
        text: "\"Laugh at the papier-mâché rocks if you like, Marta, but mark my words: within twenty years, harmonic telemetry like yours won't sit in subterranean weapons pits—it will guide instruments past the Moon.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Starlight in Her Eyes", emote: "✨" } },
        speaker: "marta",
        text: "\"...Past the Moon? No barbed wire, no secret stamps—just vacuum, starlight, and clean mathematics?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Promise",
        text: "\"And you and I arguing over the damping coils in the control room, with real Viennese coffee on the console.\""
      },
      {
        text: "Marta lets out a quiet, shaky breath, resting her temple fully against my chest as the miniature silver rocket touches down safely on screen."
      },
      {
        speaker: "marta",
        text: "\"...Don't you dare let go of the bulkhead until the credits finish, Co-Pilot Bolbochan. Space is cold without thermal coupling.\""
      },
      {
        text: "Wrapped warmly under my arm, Combine-404's fiercest prodigy watches the stars in rare, blissful peace."
      }
    ],
    next: "week_end_step"
  },

  date_marta_cinema_b: {
    bg: "cinema",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Playful Strategist",
        text: "I hold up a second wax-wrapped *iriska* between thumb and forefinger. \"Fair warning, Frau Blitz: every audible violation of theater silence incurs immediate caramel containment.\""
      },
      {
        stage: { center: { char: "marta", mood: "Scheming Genius!", emote: "😏" } },
        speaker: "marta",
        text: "\"Aha! Wait—if complaining about bad physics earns me free butter-caramels from your hand... LOOK, PETRO, THAT METEOR SHOWER VIOLATES KEPLER'S SECOND LAW! Open containment protocol!\""
      },
      {
        sfx: "heart",
        text: "Suppressing a laugh into my mustache, I oblige with a second caramel—which she catches happily from my fingertips like a triumphant cat who just cracked an encryption code."
      },
      {
        speaker: "marta",
        text: "\"Mmph~ Pavlovian conditioning reversed! Once again, Lindemann outmaneuvers classical physics!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Surrender",
        text: "\"Utterly defeated, Fräulein.\""
      },
      {
        text: "By the time the house lights return, my caramel supply is zero, my shoulder is thoroughly claimed, and Marta is beaming brighter than the projector arc."
      }
    ],
    next: "week_end_step"
  },

  date_marta_cinema_c: {
    bg: "cinema",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Aristocratic Tribute",
        text: "Pointing subtly down the silver beam toward the bright ringed peak on the Moon's horizon, I murmur: \"Right there at forty degrees north latitude—when astronomers chart the far ridges properly, that sunlit peak should be **Montes Lindemann**.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Bashful Grandeur", emote: "💗" } },
        speaker: "marta",
        text: "\"M-Montes Lindemann?! Only if the neighboring basin with the stubbornly symmetrical ridge is named **Mare Bolbochan**! You cannot maroon me on the Moon without proper peer review nearby!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Charmed",
        text: "\"Adjacent coordinates, then—within easy walking distance in one-sixth gravity.\""
      },
      {
        text: "Marta's fingers curl tightly into my lapel, a small, unguarded smile softening every sharp angle of her sleep-deprived face."
      },
      {
        speaker: "marta",
        text: "\"...Best Sunday simulation ever recorded, Mein Chief Designer.\""
      },
      {
        text: "Floating down the snowy Palace steps afterward, she demonstrates 'lunar one-sixth hops' all the way to the tram stop while holding fast to my hand."
      }
    ],
    next: "week_end_step"
  },

  // --- KLAVA × CINEMA ---
  date_klava_cinema: {
    bg: "cinema",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Intrigued Accomplice",
        text: "Ordinary mortals at the Dom Kultury queue for parquet tickets downstairs. Klava Zaitseva, naturally, leads me up a hidden spiral service stair behind a velvet fire curtain, slips the projectionist two packs of Kazbek cigarettes, and unlocks the **private mezzanine loge box** originally built for visiting Regional Party Secretaries."
      },
      {
        stage: { center: { char: "klava", mood: "Velvet Loge Queen", emote: "🍷" } },
        speaker: "klava",
        text: "\"After you, Comrade Chief Designer. Plush Empire loveseat for two, zero elbows from strangers, and best of all—nobody down in the stalls can look up past the brass rail.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Impressed Chuckle",
        text: "\"Remind me never to play poker against you, Klava. If Moscow knew who was sitting in the Party Secretary's box right now, half the town committee would faint.\""
      },
      {
        stage: { center: { char: "klava", mood: "Pouring Contraband", emote: "😉" } },
        text: "As the chandelier dims, Klava produces a silver pocket flask from her muff and pours two miniature thimble-cups of dark, ruby-fragrant **homemade Odessa cherry cordial (*vyshnivka*)**."
      },
      {
        speaker: "klava",
        text: "\"First we survive fifteen minutes of pompous newsreel tractors. Quick, Petro—mute the loudspeaker in your head and dub that portly Factory Director cutting the ribbon!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Pompous Baritone Impersonation",
        text: "Clearing my throat into a booming bureaucratic bass as the silent-faced official waves his arms onscreen, I whisper: \"*'Comrades! Thanks to heroic five-year planning, our turnip factory has exceeded its quota of decorative scissors by three hundred percent!'*\""
      },
      {
        stage: { center: { char: "klava", mood: "Stifling Giggles!", emote: "😂" } },
        speaker: "klava",
        text: "\"*Pffft!* Stop, I'll spill the cordial! My turn, watch the lady pinning his medal: *'Smile wider, Arkady, I already traded your spare tires to Klavdiya Zaitseva for silk stockings!'*\""
      },
      {
        text: "Laughing silently shoulder-to-shoulder behind the brass balustrade, we clink tiny silver cups—sweet summer cherries and warm brandy blooming through the winter dark."
      },
      {
        text: "Then the newsreel ends, the main romance feature begins in soft silver-grey shadows, and our whispered jokes gradually trail into a warm, charged hush."
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Close in the Shadows", emote: "💓" } },
        text: "On the narrow Empire loveseat, Klava turns slightly toward me rather than the screen. Silver light from the projector beam below gilds one side of her dark curls and the curve of her cherry-stained lips, barely a hand's breadth away."
      },
      {
        speaker: "klava",
        text: "\"...Funny thing, Petro. I brought you up here to tease you in peace, and now I can't remember a single line on that screen.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Magnetic Stillness",
        protagEmote: "💗",
        text: "Her breath is warm with sweet *vyshnivka* as her fingers come to rest lightly over my lapel in the shadowed balcony box."
      }
    ],
    choicePrompt: "In the shadowed mezzanine box, Klava leans inches away...",
    choices: [
      {
        label: "🍒 Cup her cheek gently and brush your thumb near her lips, tasting of Odessa summer",
        tag: "Klava +10💗 | Samizdat +2",
        effects: { affection: { klava: 10 }, samizdat: 2 },
        next: "date_klava_cinema_a"
      },
      {
        label: "🥂 Toast softly to 'stealing every Party Secretary's balcony from the Urals to Paris'",
        tag: "Klava +9💗 | Suspicion -5",
        effects: { affection: { klava: 9 }, suspicion: -5 },
        next: "date_klava_cinema_b"
      },
      {
        label: "🤫 Invite her to rest in the crook of your shoulder where even the Underground Queen doesn't have to stay on guard",
        tag: "Klava +10💗 | Core +3%",
        effects: { affection: { klava: 10 }, bimba: 3 },
        next: "date_klava_cinema_c"
      }
    ]
  },

  date_klava_cinema_a: {
    bg: "cinema",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Unchecked Tenderness",
        text: "Cradling her warm jawline gently in my palm, I brush my thumb softly at the corner of her lip. \"Who needs celluloid shadows downstairs, Klavdiya, when the real marvel of Zarechny-404 is sitting right beside me?\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Eyes Half-Closed", emote: "💗" } },
        speaker: "klava",
        text: "\"...Careful, Dr. Bolbochan. One inch closer and this whole balcony forgets we're supposed to wait till spring.\""
      },
      {
        text: "She leans her cheek into my palm, pressing a slow, lingering kiss into the center of my hand before resting her forehead softly against mine in the velvet dark."
      },
      {
        speaker: "klava",
        text: "\"Save the rest of that kiss for the day we blow past Junction Nineteen on an outbound train, Petro. Give me something huge to stay lucky for.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Solemn Promise",
        text: "\"Held in reserve with compound interest, my queen.\""
      },
      {
        text: "Slipping back down the projectionist's stair after the finale, Klava's fingers stay intertwined with mine until the last shadow before the streetlamp."
      }
    ],
    next: "week_end_step"
  },

  date_klava_cinema_b: {
    bg: "cinema",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Roguish Aristocrat",
        text: "Raising my miniature silver cup a millimeter between our faces, I murmur: \"To Klavdiya Zaitseva—may we commandeer every velvet box from here to the Théâtre de l'Opéra while bureaucrats sit in the drafty stalls.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Dazzled Grin", emote: "✨" } },
        speaker: "klava",
        text: "\"Now THAT is the spirit! A Kyiv professor with a taste for grand larceny—my Odessa grandmother would have adored you on sight!\""
      },
      {
        text: "She drains the last ruby drop, tucks the silver flask away, and hooks both arms comfortably around mine on the Empire loveseat."
      },
      {
        speaker: "klava",
        text: "\"Tell me how the movie ends if I doze off for ten minutes, handsome. Running two black markets takes it out of a girl.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Watchfulness",
        text: "\"Sleep easy, Klava. The hero and heroine outsmart every inspector in town.\""
      },
      {
        text: "By the time we emerge into the crisp night air, our alibis are airtight and both our spirits are sky-high."
      }
    ],
    next: "week_end_step"
  },

  date_klava_cinema_c: {
    bg: "cinema",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Quiet Sanctuary",
        text: "\"Everyone in Combine-404 leans on Klava for miracles, medicine, and news,\" I say softly, opening my arm along the velvet sofa back. \"For the next hour, nobody needs a thing from you. Lean back and rest.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Unguarded Softness", emote: "💚" } },
        text: "Klava blinks in surprise—as though nobody has offered to carry her weight in years. Slowly, her teasing smile fades into genuine, quiet relief as she settles warmly against my chest."
      },
      {
        speaker: "klava",
        text: "\"...You play unfair, Petro. Every other man tries to out-banter me; you go straight for the chink in the armor.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Strength",
        text: "\"Even armor needs taking off on Sundays.\""
      },
      {
        speaker: "klava",
        text: "\"Mmm... Don't let the projectionist wake us early, then.\""
      },
      {
        text: "Listening to the distant film score while Klava breathes peacefully against my heart, the locked mezzanine box becomes the safest room in the Urals."
      }
    ],
    next: "week_end_step"
  },

  // =========================================================================
  // 3. ZARECHNY-404 SNOWY TRAMWAY & BOOKSHOP BOULEVARD (bg: "town", music: "jazz")
  // =========================================================================

  // --- VALERIA × TOWN ---
  date_valeria_town: {
    bg: "tram",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Boulevard Escort",
        text: "Crisp Ural sunshine sparkles off snow-laden lindens along Zarechny-404's central boulevard as a crimson streetcar clangs cheerfully past the *Voentorg* Officers' Department Store and adjoining Antiquarian Stationery Shop."
      },
      {
        stage: { center: { char: "valeria", mood: "Inspecting Fountain Pens", emote: "✒️" } },
        speaker: "valeria",
        text: "\"State Security consumes three liters of violet ink per week, Prisoner 0404, and Moscow's standard steel nibs scratch like angry badgers. Since you write twenty pages of differential matrices a day without blotting a cuff, advise me.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Connoisseur's Eye",
        text: "Stepping beside her at the glass counter, I test two pre-war Leningrad ebonite fountain pens on scrap vellum, listening to the nibs sing."
      },
      {
        speaker: "bolbochan",
        text: "\"Skip the gilt parade model—its feed will flood at high altitude. Take this dark burgundy 'Soyuz' with the iridium-tipped semi-flex nib. Hold it twenty degrees lighter than a pistol grip... may I?\""
      },
      {
        stage: { center: { char: "valeria", mood: "Breath Held", emote: "😳" } },
        text: "Adjusting her ungloved fingers gently around the burgundy barrel, I guide her hand through a single flowing calligraphic flourish across the test pad—her knuckles warming instantly beneath my touch."
      },
      {
        speaker: "valeria",
        text: "\"...Oh. That glides like ice skates on mirror glass. Acceptable recommendation, Dr. Bolbochan.\""
      },
      {
        text: "While Valeria steps to the cashier desk, my eye catches a dusty French paperback wedged behind old engineering almanacs on the used-book rack: **Tome II of *Le Sabre et la Rose***—the exact sequel to the contraband romance hidden in her office desk!"
      },
      {
        text: "Slipping the clerk four crumpled ration rubles, I have it wrapped discreetly in brown kraft blueprint paper just as the shop bell jingles—and a fresh-faced NKVD Junior Lieutenant marches in, snapping a thunderous salute!"
      },
      {
        shake: true,
        stage: { center: { char: "valeria", mood: "Caught Shopping!", emote: "❗" } },
        text: "Before the eager subaltern can ask why Combine-404's fearsome Security Chief is browsing ribboned stationery on a Sunday with her own top prisoner, I step smoothly half a pace forward, slap the brown-wrapped French novel squarely onto my palm like a technical dossier, and bark in crisp academician cadence:"
      },
      {
        speaker: "bolbochan",
        protagMood: "Impeccable Cover Story",
        text: "\"—And therefore, Citizen Major, without proper iridium nibs and French-to-Russian logarithmic tables from this shop, Monday's harmonic ledger cannot meet Moscow standards!\""
      },
      {
        stage: { center: { char: "valeria", mood: "Playing Along Brilliantly", emote: "📋" } },
        speaker: "valeria",
        text: "\"Hmph! See that it does, Prisoner 0404! At ease, Lieutenant—escort inspection complete, carry on!\""
      },
      {
        text: "The awestruck junior lieutenant salutes so hard his earflaps bounce and hurries back out into the snow. Once we round the corner behind a frosted chestnut kiosk, I hand Valeria the brown-wrapped parcel."
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Peeking Inside the Paper!", emote: "💓" } },
        speaker: "valeria",
        text: "\"Logarithmic tables, Bolbochan? What did you actually—*gasp!* ...Tome Deux?! *Le Retour du Chevalier*?! Where in the Urals did you find Volume Two?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Chivalrous Wink",
        protagEmote: "✨",
        text: "Clutching the brown-wrapped paperback to her chest like crown jewels, Major Voronova stares up at me with shining, utterly defenseless eyes."
      }
    ],
    choicePrompt: "Valeria is thrilled beyond words by the secret sequel! What do you say?",
    choices: [
      {
        label: "📕 Ask only that she tell you over tea next week whether the Chevalier finally wins her heart",
        tag: "Valeria +10💗 | Suspicion -5",
        effects: { affection: { valeria: 10 }, suspicion: -5 },
        next: "date_valeria_town_a"
      },
      {
        label: "✒️ Offer to inscribe the inside cover in invisible lemon-juice ink with your new burgundy pen",
        tag: "Valeria +10💗 | Samizdat +1",
        effects: { affection: { valeria: 10 }, samizdat: 1 },
        next: "date_valeria_town_b"
      },
      {
        label: "🎩 Salute her crisp improvisation with the lieutenant—declaring the two of you unbeatable partners",
        tag: "Valeria +9💗 | Core +4%",
        effects: { affection: { valeria: 9 }, bimba: 4 },
        next: "date_valeria_town_c"
      }
    ]
  },

  date_valeria_town_a: {
    bg: "town",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gentle Gallantry",
        text: "\"Consider it a consulting fee, Valeria. My sole condition is a full literary briefing next week on whether the stubborn Chevalier finally confesses before Chapter Twenty.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Softly Radiant", emote: "💗" } },
        speaker: "valeria",
        text: "\"...If he possesses half the nerve of a certain Kyiv physicist, she probably knew by Chapter Three.\""
      },
      {
        text: "Tucking the disguised French novel safely inside her coat over her heart, Valeria slips her gloved hand briefly against my sleeve behind the chestnut kiosk."
      },
      {
        speaker: "valeria",
        text: "\"Thank you, Petro. Truly. Nobody has bought me a book that wasn't a regulation manual since my father was alive.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Devotion",
        text: "\"Then we have a great many volumes to catch up on, Valeria.\""
      },
      {
        text: "All the way past the ringing streetcars, she tests her new burgundy pen in the air with a small, secret smile."
      }
    ],
    next: "week_end_step"
  },

  date_valeria_town_b: {
    bg: "town",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Playful Conspirator",
        text: "\"Every proper gift requires a dedication, Major—though out of respect for your post, I shall write mine only on the blank flyleaf with a dry nib indentation visible solely by slant-lamplight.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Intrigued Blush", emote: "😳" } },
        speaker: "valeria",
        text: "\"Subversive cryptographic tradecraft on my own contraband! ...Give me the pen, wait—write it right here in the doorway.\""
      },
      {
        sfx: "heart",
        text: "Using the smooth rounded back of her uninked burgundy nib, I press five faint, inkless French words onto the inner page: *À la plus brave lectrice* (*To the bravest reader*)."
      },
      {
        speaker: "valeria",
        text: "\"...I am locking this volume in my personal safe tonight, 0404. Heaven help anyone from Moscow who tries to crack the combination.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Aristocratic Bow",
        text: "\"Safe reading, Citizen Major.\""
      },
      {
        text: "As snow swirls down the boulevard, our shared secret glows warmer than any streetlamp."
      }
    ],
    next: "week_end_step"
  },

  date_valeria_town_c: {
    bg: "town",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Admiring Chuckle",
        text: "\"Did you see that poor junior lieutenant's ears? Between my 'logarithmic tables' and your terrifying bark, we could talk our way past the Kremlin gatehouse.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Smug Partners-in-Crime", emote: "😏" } },
        speaker: "valeria",
        text: "\"Naturally! Though 'French-to-Russian logarithmic tables' was outrageously thin, Bolbochan—lucky for you my command presence is unimpeachable!\""
      },
      {
        text: "Laughing softly into her silver-fox collar, she taps the brown paper parcel lightly against my arm."
      },
      {
        speaker: "valeria",
        text: "\"Still... quick thinking, partner. Buy yourself a hot *pirozhok* on my tab before we clock back in—that's a direct order.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Charmed Obedience",
        text: "\"Executed immediately, Major.\""
      },
      {
        text: "Sharing hot cabbage pies in the sunny winter lane, State Security's strictest officer looks ten years lighter."
      }
    ],
    next: "week_end_step"
  },

  // --- SOFIYA × TOWN ---
  date_sofiya_town: {
    bg: "tram",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Kyiv Tramway Nostalgia",
        text: "Clang-clang! Zarechny-404's single crimson wooden streetcar rattles cheerfully around its snowy three-kilometer boulevard loop, frost ferns blooming like crystal lace across every curved windowpane."
      },
      {
        stage: { center: { char: "sofiya", mood: "Browsing Old Spines", emote: "📚" } },
        text: "Hopping off at Antiquarian Row first, Dr. Sofiya Vyshnevska and I duck beneath a tin owl signboard into a cramped secondhand bookshop smelling heavenward of linen rag-paper, dry glue, and cedar."
      },
      {
        speaker: "sofiya",
        text: "\"Petro, come look up on the astronomy shelf! Someone traded in an **1898 Pulkovo Celestial Star-Atlas**—with hand-tinted copperplate engravings of the northern constellations!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Reach",
        text: "Standing just behind her shoulder, I reach up to lift the heavy clothbound folio down for her, opening the deep indigo fold-out chart of Cygnus, Lyra, and Cassiopeia between our gloved hands."
      },
      {
        speaker: "bolbochan",
        text: "\"Printed in ninety-eight... Think of it, Sofiya. Borders have shifted four times since this ink dried, empires collapsed, yet Deneb and Vega haven't drifted half an arc-second.\""
      },
      {
        stage: { center: { char: "sofiya", mood: "Quiet Wonder", emote: "✨" } },
        speaker: "sofiya",
        text: "\"Reassuring, isn't it? No commissariat can pass a decree rearranging Orion.\""
      },
      {
        text: "Pooling our Sunday stipends to rescue the orphan atlas—and stopping at Auntie Motrya's street brazier for a paper bag of steaming, honey-glazed **poppy-seed *bulochki***—we hop aboard the nearly empty tail-end bench of the crimson streetcar for a full loop around town."
      },
      {
        stage: { center: { char: "sofiya", mood: "Warm Buns & Frosted Glass", emote: "🌸" } },
        text: "As the wooden tram sways gently over rail joints with a rhythmic *clack-clack*, Sofiya breaks a warm, fragrant poppy-seed roll in half, steam curling upward between our faces, and offers me the sweeter sugar-crusted center."
      },
      {
        speaker: "sofiya",
        text: "\"Close your eyes for three seconds and listen to the rail joints, Petro... Doesn't it sound exactly like Tram Number Two climbing up Volodymyrska Descent from Podil toward Golden Gate?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Transported",
        text: "\"Right past the Opera House chestnut trees... If we were two ordinary Kyiv university lecturers on a Sunday afternoon, Sofiya, where would we get off next?\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Tender Daydream", emote: "💓" } },
        text: "Sofiya's shoulder sways warmly into mine with the curve of the track, the 1898 star-atlas resting across both our knees like a shared lap-robe."
      },
      {
        speaker: "sofiya",
        text: "\"Mariinsky Park overlook, just before sunset... And I wouldn't be in any hurry to catch the return car.\""
      },
      {
        protagMood: "Soft Devotion",
        protagEmote: "💗",
        text: "With her breath fogging a small oval on the frosted tram window beside us, she glances shyly sideways at me through her spectacles."
      }
    ],
    choicePrompt: "Inside the swaying crimson streetcar, how do you share this Kyiv moment with Sofiya?",
    choices: [
      {
        label: "❄️ Draw two tiny intertwined initials and a star inside the frost on the tram windowpane",
        tag: "Sofiya +10💗 | Samizdat +1",
        effects: { affection: { sofiya: 10 }, samizdat: 1 },
        next: "date_sofiya_town_a"
      },
      {
        label: "🗺️ Pay the conductress two extra kopeks to ride a second full loop shoulder-to-shoulder",
        tag: "Sofiya +10💗 | Suspicion -4",
        effects: { affection: { sofiya: 10 }, suspicion: -4 },
        next: "date_sofiya_town_b"
      },
      {
        label: "🌟 Open the 1898 Star-Atlas on your knees and pick a guiding star to watch from the monastery courtyard",
        tag: "Sofiya +9💗 | Core +5%",
        effects: { affection: { sofiya: 9 }, bimba: 5 },
        next: "date_sofiya_town_c"
      }
    ]
  },

  date_sofiya_town_a: {
    bg: "town",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Playful Sweetheart",
        text: "With the tip of one gloved finger, I trace a small six-pointed star on the frosted glass—and tucked discreetly inside its rays, a tiny Cyrillic **П + С** that will melt cleanly away at the depot."
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Blushing Like a Student", emote: "💗" } },
        speaker: "sofiya",
        text: "\"Petro Bolbochan! Chief Designer of Object-404, vandalizing municipal tram frost like a nineteen-year-old sophomore!\""
      },
      {
        text: "Yet her laugh is pure sunlit crystal—and with her own fingertip, she adds two little cherry-blossom petals beside our initials before tucking her hand inside mine under the star-atlas."
      },
      {
        speaker: "sofiya",
        text: "\"Let the sun read it through the glass until the terminus. Best five kopeks ever spent.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Contented",
        text: "\"Worth a hundred rubles in gold, Sofiya.\""
      },
      {
        text: "Sharing the second poppy-seed *bulochka* crumb for crumb, we step off at the monastery stop with warm hands and light hearts."
      }
    ],
    next: "week_end_step"
  },

  date_sofiya_town_b: {
    bg: "town",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Unhurried Gentleman",
        text: "When the sleepy conductress passes down the aisle, I press two more copper coins into her palm. \"Two tickets to Mariinsky Park, Comrade—which means one more full circle around the mountain.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Warmly Nestled", emote: "🌸" } },
        speaker: "sofiya",
        text: "\"Oh, wonderful... Twenty whole minutes more before we have to be Prisoner 0404 and Prisoner 0412 again.\""
      },
      {
        text: "As the streetcar swings around the snowy pine turnaround, Sofiya tucks both hands around my arm, resting her cheek contentedly against my wool coat sleeve."
      },
      {
        speaker: "sofiya",
        text: "\"When we really ride Number Two up from Podil one spring, Petro, remind me to buy poppy-seed buns twice as big.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Certainty",
        text: "\"I already have the route memorized, my dear.\""
      },
      {
        text: "Rocked gently by the wooden streetcar, not a trace of NKVD gloom dares board our car."
      }
    ],
    next: "week_end_step"
  },

  date_sofiya_town_c: {
    bg: "town",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Stargazer",
        text: "Opening Plate IV of the 1898 Pulkovo folio across both our coats, I point to bright golden Capella in Auriga. \"Right there—directly above the monastery belltower at nine PM every clear night this winter.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Luminous Gaze", emote: "✨" } },
        speaker: "sofiya",
        text: "\"Capella—the Little She-Goat star! Whenever they lock our separate dormitory wings after evening roll call, I'll look up at Capella and know you're looking at the exact same photons.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Physicist's Romance",
        text: "\"Forty-two light-years away—meaning the light hitting our eyes tonight left Capella in 1901, long before a single labor camp existed.\""
      },
      {
        stage: { center: { char: "sofiya", mood: "Deeply Touched", emote: "💗" } },
        speaker: "sofiya",
        text: "\"Only you could make astrophysics sound like a love letter, Petro.\""
      },
      {
        text: "Cradling our 1898 star-atlas carefully between us, we return to Combine-404 with a secret constellation of our own—and fresh geometric inspiration for Monday's crystal lattice."
      }
    ],
    next: "week_end_step"
  },

  // --- DARYA × TOWN ---
  date_darya_town: {
    bg: "tram",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Festive Escort",
        text: "Near the Zarechny-404 tramway turnaround, colored bunting flaps above a lively Sunday winter fair—accordion music, roasted turnip stalls, and a towering wooden **High-Striker Strength Bell** surrounded by off-duty Ural foundrymen."
      },
      {
        stage: { center: { char: "darya", mood: "Challenge Accepted!", emote: "🔨" } },
        speaker: "darya",
        text: "\"Hold my mittens, Professor Mustache! That loudmouth foundry foreman in the fur hat just bet five prize tickets no girl in town can ring the top brass gong!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Stepping Back Wisely",
        text: "Holding her embroidered mittens dutifully while stepping two meters clear of the blast radius, I tip my hat to the unsuspecting carnival barker. \"Comrade Barker, I strongly advise checking your overhead insurance.\""
      },
      {
        stage: { center: { char: "darya", mood: "Cossack Wind-Up!", emote: "💪" } },
        text: "Rolling up her coat sleeves in minus-eighteen air, Sgt. Darya Gromova plants her boots wide, hoists the ten-kilogram oak mallet like a feather duster, and brings it down on the lever block with a crack like a 76mm field gun!"
      },
      {
        shake: true,
        flash: true,
        text: "*KRA-KOOOOONG—PING!* The sliding brass puck shoots up the twenty-foot rail, obliterates the top bell's mounting pin, launches six meters into the air, and embeds itself squarely inside a snow-laden pine branch across the lane!"
      },
      {
        stage: { center: { char: "darya", mood: "Oops—Too Strong!", emote: "😅" } },
        speaker: "darya",
        text: "\"U-uh... Does lodging the puck in a pine tree still count as ringing the bell, Comrade Barker?!\""
      },
      {
        text: "Amidst thunderous cheering and whistling from thirty stunned foundrymen and Red Army troopers, the pale-faced barker thrusts the entire roll of **Grand Champion Prize Tickets** into Darya's hands and begs her never to hit his machine again."
      },
      {
        speaker: "darya",
        text: "\"Woohoo! Top prize is yours, Petro—pick anything on the counter! Smoked sausage ring? Tin harmonica? Stuffed bear?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Aristocratic Design",
        text: "Instead of sausage or tin toys, my eye lands on a velvet-lined glass box at the corner of the booth: a length of shimmering, pre-war **emerald-green silk hair ribbon** embroidered at the tips with tiny gold wheat-ears."
      },
      {
        text: "Handing over the entire champion roll, I lift the emerald silk ribbon from the tissue paper and turn toward my towering six-foot bodyguard beneath the snowy lanterns."
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Beet-Red Short-Circuit!", emote: "😳" } },
        speaker: "darya",
        text: "\"W-wait a second—Petro, you traded a whole smoked sausage ring for... for a silk ribbon?! For ME?! I'm a rifle sergeant, not a ballerina—what am I supposed to do with emerald silk?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Cavalier",
        protagEmote: "💗",
        text: "Holding the shimmering green ribbon smoothly against the winter breeze, I ask her quietly to bend her head down just two inches so I can reach the end of her thick auburn-brown braid."
      }
    ],
    choicePrompt: "Darya is beet-red in front of the cheering winter fair! How do you present the ribbon?",
    choices: [
      {
        label: "🎀 Tie the emerald silk ribbon neatly into her braid yourself right there under the lanterns",
        tag: "Darya +10💗 | Troops +6",
        effects: { affection: { darya: 10 }, battalion: 6 },
        next: "date_darya_town_a"
      },
      {
        label: "💚 Tell her emerald silk matches the fearless spark in her eyes—and buy her a hot sausage roll with your own rubles too!",
        tag: "Darya +10💗 | Suspicion -4",
        effects: { affection: { darya: 10 }, suspicion: -4 },
        next: "date_darya_town_b"
      },
      {
        label: "🏅 Declare her 'Fair Champion of Zarechny-404' so the whole crowd applauds her grace as well as her strength",
        tag: "Darya +9💗 | Troops +8",
        effects: { affection: { darya: 9 }, battalion: 8 },
        next: "date_darya_town_c"
      }
    ]
  },

  date_darya_town_a: {
    bg: "town",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Deft Tenderness",
        text: "Replacing the frayed string at the end of her braid, I tie the emerald silk into a crisp, graceful bow that catches the golden fairground bulbs against her sheepskin collar. \"There. Now you look like a Cossack hetman's daughter on feast day, Dasha.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Touching Her Braid Shyly", emote: "💓" } },
        speaker: "darya",
        text: "\"...Aw, quit it, Petro. My knees feel wobblier than when I carried three mortar tubes across the Donets.\""
      },
      {
        text: "Checking her reflection timidly in a shopfront window, Darya touches the soft green silk with two fingertips—and a radiant, girlish smile breaks across her face."
      },
      {
        speaker: "darya",
        text: "\"...It really is pretty, isn't it? Nobody's bought me a ribbon since Mama in thirty-six. Woe betide any snowstorm that tries getting mud on this bow!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Pride",
        text: "\"Any snowstorm that dares will answer to both of us.\""
      },
      {
        text: "Returning her mittens, I find Darya keeping her hand linked bashfully through my arm the entire march back to Combine-404."
      }
    ],
    next: "week_end_step"
  },

  date_darya_town_b: {
    bg: "town",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Thoughtful Gentleman",
        text: "\"Tickets are for silk ribbons that bring out the gold in your eyes, Dasha. My Sunday stipend rubles, meanwhile, are for two hot garlic-sausage rolls from the next kiosk over—so nobody goes hungry for fashion.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Overwhelmed Happiness!", emote: "🥰" } },
        speaker: "darya",
        text: "\"SILK RIBBON AND HOT GARLIC SAUSAGE?! Petro Bolbochan, are you trying to propose to me in the middle of Tramway Square?! Because Starshina Chumak already offered to play accordion!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Mustachioed Chuckle",
        text: "\"One Sunday miracle at a time, Sergeant—first let us put the ribbon in your braid before grease gets near it.\""
      },
      {
        text: "After I tie the emerald silk securely into her hair, Darya happily devours a steaming sausage roll while guarding her new ribbon from every stray snowflake like priceless treasure."
      },
      {
        speaker: "darya",
        text: "\"Best Sunday leave in Red Army history, Professor. Hands down!\""
      },
      {
        text: "Even the gate sentries whistle admiringly at Darya's emerald ribbon—earning me an immediate salute from the 312th."
      }
    ],
    next: "week_end_step"
  },

  date_darya_town_c: {
    bg: "town",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Grand Presenter",
        text: "Draping the emerald silk ribbon across her palm with a courtly Kyiv bow, I announce clearly enough for the foundrymen to hear: \"In ancient tournaments, the champion who shattered the target always received silk colors—and Zarechny-404 has never seen a finer champion!\""
      },
      {
        text: "Thirty burly Ural foundrymen and soldiers burst into warm applause—not laughing at her size for once, but cheering her like a genuine folk heroine!"
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Glowing with Pride!", emote: "💗" } },
        speaker: "darya",
        text: "\"Whoa... Usually boys get sore when I out-lift 'em at fairs, Petro. Look at 'em cheering! Tie it on quick before I start blubbering like a recruit!\""
      },
      {
        text: "Once the emerald bow gleams at the tip of her braid, Darya stands six feet tall and prouder than a cathedral spire beside me."
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Admiration",
        text: "\"Never shrink an inch for anyone, Dasha.\""
      },
      {
        text: "Walking back down the snowy boulevard, she carries herself like royalty—and saves her warmest smile exclusively for me."
      }
    ],
    next: "week_end_step"
  },

  // --- MARTA × TOWN ---
  date_marta_town: {
    bg: "tram",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Indulgent Colleague",
        text: "Give Marta Lindemann a two-hour Sunday town pass, and she ignores clothing shops, perfume counters, and bakeries completely—dragging me at breakneck velocity straight to **Old Master Weissman's Clockwork & Radio-Parts Kiosk** off Boulevard Lane!"
      },
      {
        stage: { center: { char: "marta", mood: "Treasure-Hunting Gremlin!", emote: "🔧" } },
        speaker: "marta",
        text: "\"Hurry, Mein Chief Designer! Rumor says Weissman received crates of salvaged Telefunken vacuum tubes and copper Litz wire! My fingertips are itching for precision solder!\""
      },
      {
        text: "Inside the cramped, ticking wonderland of brass pendulums and glowing radio valves, poor seventy-year-old Master Weissman is despairing with a jeweler's loupe over an intricate **1890s Black Forest cuckoo clock** whose double-escapement refuses to chime."
      },
      {
        stage: { center: { char: "marta", mood: "Clockwork Diagnosis!", emote: "⚡" } },
        speaker: "marta",
        text: "\"Aha! Step aside, Herr Horologist—your verge pallet is catching on a warped third-wheel pinion by zero-point-two millimeters! Petro, hold the brass counterweight steady while I apply micro-tweezers!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Precision Assistant",
        text: "Rolling back my cuffs beside her at the workbench, I steady the delicate brass weight-chain and calculate the pendulum length correction on a scrap receipt while Marta's nimble fingers dance through tiny bronze gears like a concert violinist."
      },
      {
        text: "For ten absorbed minutes, our heads practically touch beneath the warm workbench lamp—my thumb steadying her wrist during the hair-thin spring alignment until—*tick, tock, tick, WHIRRR—CUCKOO! CUCKOO!*"
      },
      {
        stage: { center: { char: "marta", mood: "Victorious Sparkle!", emote: "✨" } },
        speaker: "marta",
        text: "\"JA! Resurrected from mechanical purgatory! Bow before the combined chronometric supremacy of Lindemann and Bolbochan!\""
      },
      {
        text: "Overjoyed that the town Mayor's heirloom clock actually chimes on the hour again, old Master Weissman refuses a single kopek for Marta's radio condensers—and presses a velvet pouch of **three vintage Carl Zeiss brass-mounted optical lenses** into her hands as a gift!"
      },
      {
        stage: { center: { char: "marta", mood: "Hugging Zeiss Lenses!", emote: "🥹" } },
        speaker: "marta",
        text: "\"Jena-ground achromatic doublets?! Oh, Petro, look at the anti-reflection bloom! My father had a Zeiss bench just like this at Charles University in Prague...\""
      },
      {
        sfx: "heart",
        text: "Stepping back out onto the snowy lantern-lit boulevard as dusk settles purple over the tram wires, Marta unexpectedly loops both her small gloved hands tightly around my left arm and presses her cheek against my wool bicep."
      },
      {
        stage: { center: { char: "marta", mood: "Clinging Warmly", emote: "💓" } },
        speaker: "marta",
        text: "\"...Don't walk too fast, Mein Chief Designer. Holding your arm keeps me from floating into the stratosphere—and besides, watching you calculate pendulum harmonics beside me was... dangerously attractive.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Charmed Smile",
        protagEmote: "⚡",
        text: "Her violet-grey eyes peek up from beneath her knitted beret, unusually soft and sincere in the falling snow."
      }
    ],
    choicePrompt: "Marta clings happily to your arm down the snowy avenue! How do you respond?",
    choices: [
      {
        label: "🕰️ Promise that one day the two of you will open a peaceful precision workshop in Prague or Kyiv",
        tag: "Marta +10💗 | Core +5%",
        effects: { affection: { marta: 10 }, bimba: 5 },
        next: "date_marta_town_a"
      },
      {
        label: "🧤 Tuck her bare-wristed hand deeper into your warm coat pocket alongside the Zeiss pouch",
        tag: "Marta +10💗 | Suspicion -4",
        effects: { affection: { marta: 10 }, suspicion: -4 },
        next: "date_marta_town_b"
      },
      {
        label: "🔭 Test one Zeiss lens against the streetlamps together and praise her concert-pianist hands",
        tag: "Marta +9💗 | Core +6%",
        effects: { affection: { marta: 9 }, bimba: 6 },
        next: "date_marta_town_c"
      }
    ]
  },

  date_marta_town_a: {
    bg: "town",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gentle Vision",
        text: "\"You have a gift for healing broken mechanisms rather than building weapons, Marta. When Europe breathes again, what do you say to a quiet streetfront laboratory between Prague's Astronomical Clock and Kyiv's hills?\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Blushing Prodigy", emote: "💗" } },
        speaker: "marta",
        text: "\"'Lindemann & Bolbochan: Precision Oscillators, Pocket Chronometers & Cosmic Rays Repaired While You Wait!' ...Ja. I want brass lettering on the door and an espresso machine on Bench One!\""
      },
      {
        text: "She squeezes my arm tighter, matching my longer stride with happy little double-steps through the crisp powder."
      },
      {
        speaker: "marta",
        text: "\"Promise you won't vanish on me when the project ends, Petro. Co-authors are bound for life—it's practically a law of thermodynamics.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Steadfast",
        text: "\"Strictly conserved across all reference frames, Marta.\""
      },
      {
        text: "Cradling her new Zeiss lenses and humming an off-key Mozart rondo, she stays glued to my side clear to the monastery gate."
      }
    ],
    next: "week_end_step"
  },

  date_marta_town_b: {
    bg: "town",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Protective",
        text: "Noticing half an inch of bare, chilled wrist between her shrunken cardigan and glove, I slip her hand—along with mine—deep inside my fleece-lined overcoat pocket. \"Precision tweezers require unfrozen tendons, Fräulein.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Cozy Overheating!", emote: "😳" } },
        speaker: "marta",
        text: "\"O-oh! Shared pocket thermodynamics! Careful, Petro—at this rate of heat transfer I shall melt into a puddle of contented plasma before curfew!\""
      },
      {
        text: "Inside my warm pocket, her small fingers curl unhesitatingly between mine, holding tight as streetcars clang past in golden halos."
      },
      {
        speaker: "marta",
        text: "\"...You always take care of me without treating me like a lunatic, Petro. Nobody else knows how to do both.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Chuckle",
        text: "\"Years of taming nonlinear differential equations prepared me well.\""
      },
      {
        text: "With warm fingers and three priceless Zeiss doublets for our lab bench, Sunday evening closes on a note of pure triumph."
      }
    ],
    next: "week_end_step"
  },

  date_marta_town_c: {
    bg: "town",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Sincere Admiration",
        text: "Holding one brass-rimmed Zeiss lens up to catch the rainbow refraction of a snowy streetlamp, I smile down at her. \"Watching you align that hairspring without a tremor was remarkable, Marta. Those are surgeon's—or concert pianist's—hands.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Proud & Flustered!", emote: "✨" } },
        speaker: "marta",
        text: "\"H-hmph! Only because YOU steadied my wrist at the critical torque moment! Without a rock-solid anchor, even Frau Blitz oscillates!\""
      },
      {
        text: "Peerless pride and bashful delight war across her face as she sights the streetlamp flare through the Jena glass—already sketching an improved optical interferometer for our Bimba diagnostics in her head."
      },
      {
        speaker: "marta",
        text: "\"Wait till Monday morning, Mein Chief Designer! With these Zeiss doublets, our laser-collimated—er, quartz-collimated—beam accuracy doubles!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Inspired",
        text: "\"Lead the way, Chief Optician.\""
      },
      {
        text: "Arm-in-arm down Boulevard Lane, we turn a two-hour town walk into a scientific breakthrough and a cherished memory at once."
      }
    ],
    next: "week_end_step"
  },

  // --- KLAVA × TOWN ---
  date_klava_town: {
    bg: "tram",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Curiosity Piqued",
        text: "\"Forget the front-street shops, handsome,\" Klava murmurs, steering me behind Zarechny-404's brick tramway depot down an unmarked snowy courtyard. Three rhythmic knocks on a green iron door—and we step through a heavy velvet curtain into another universe."
      },
      {
        stage: { center: { char: "klava", mood: "Proprietress of Miracles", emote: "✨" } },
        text: "Lit by Tiffany-style stained glass lamps salvaged from some pre-revolutionary dacha, Klava's secret **Back-Room Tailor & Flea-Market Parlor** brims with Persian rugs, silent Singer sewing machines, French perfume atomizers, and racks of civilian finery."
      },
      {
        speaker: "bolbochan",
        protagMood: "Astounded",
        text: "\"Good Lord, Klava... Half the NKVD thinks you merely trade lard and gramophone needles. You are running a Parisian salon behind the municipal snowplow shed!\""
      },
      {
        stage: { center: { char: "klava", mood: "Playful Wink", emote: "😉" } },
        speaker: "klava",
        text: "\"Even colonels' wives want silk linings, sweetheart—which means nobody raids Uncle Solomon's sewing room. And today, Solomon's at synagogue, so the fitting mirror belongs strictly to you and me.\""
      },
      {
        text: "Before I can protest, Klava lifts a magnificent, double-breasted **charcoal-grey English herringbone wool overcoat** from a cedar hanger—utterly devoid of prisoner numbers, military insignia, or Soviet shoulder pads—and drapes it smoothly onto my shoulders."
      },
      {
        speaker: "bolbochan",
        protagMood: "Looking in the Mirror",
        text: "Staring into the tall beveled mirror, I feel a strange jolt in my chest: looking back at me is not Prisoner #0404-Kyiv, but Dr. Petro Bolbochan as he might walk down Khreshchatyk or Vienna's Ringstrasse in peacetime."
      },
      {
        stage: { center: { char: "klava", mood: "Measuring Tape Around Neck", emote: "💚" } },
        speaker: "klava",
        text: "\"Oh, mercy... Look at those shoulders in proper English wool. Hold still, Professor—tailor's inspection.\""
      },
      {
        text: "With a yellow cloth measuring tape slung around her neck, Klava steps directly in front of me between the velvet drapes and the three-way mirror."
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Inches from His Lips", emote: "💓" } },
        text: "Taking both charcoal lapels in her warm hands, she smooths them flat across my chest, adjusts the collar behind my neck, and pauses—standing so close her upturned chin is barely three inches below my lips, her green eyes searching mine without a trace of banter."
      },
      {
        speaker: "klava",
        text: "\"...I started stitching a hidden passport pocket inside the left lining last Tuesday, Petro. For 'when winter ends.' Tell me I'm not crazy for keeping this coat waiting for you.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Intensity",
        protagEmote: "💗",
        text: "In the hush of the velvet-curtained parlor, the distant clang of a depot tram sounds a thousand miles away while her hands rest steady over my lapels."
      }
    ],
    choicePrompt: "Klava stands inches away, smoothing the lapels of your freedom coat...",
    choices: [
      {
        label: "🧥 Cover her hands on your lapels and promise to wear this coat the day you walk into freedom with her",
        tag: "Klava +10💗 | Samizdat +2",
        effects: { affection: { klava: 10 }, samizdat: 2 },
        next: "date_klava_town_a"
      },
      {
        label: "🧣 Drape a nearby cream cashmere scarf around HER shoulders so the mirror shows the full peacetime picture",
        tag: "Klava +10💗 | Suspicion -4",
        effects: { affection: { klava: 10 }, suspicion: -4 },
        next: "date_klava_town_b"
      },
      {
        label: "📏 Gently tug the tailor's tape around her neck an inch closer and kiss her forehead like a Kyiv gentleman",
        tag: "Klava +9💗 | Samizdat +1 | Core +3%",
        effects: { affection: { klava: 9 }, samizdat: 1, bimba: 3 },
        next: "date_klava_town_c"
      }
    ]
  },

  date_klava_town_a: {
    bg: "town",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Unwavering Vow",
        text: "Closing my hands warmly over hers where they hold my lapels, I meet her gaze squarely. \"Stitch two passport pockets, Klavdiya—because I have zero intention of boarding that spring train while leaving my quartermaster behind.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Shining Eyes", emote: "💗" } },
        speaker: "klava",
        text: "\"...Two pockets. You hear that, mirror? The Kyiv professor drives a hard bargain.\""
      },
      {
        text: "Rising half an inch onto her tiptoes, Klava brushes her cheek softly against mine—a warm, lingering promise smelling of cedarwood and clove—before patting my chest twice over the hidden pocket."
      },
      {
        speaker: "klava",
        text: "\"Coat stays locked in my cedar trunk until March, handsome. Don't you dare lose weight—the shoulders fit like a dream.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Wry Devotion",
        text: "\"With your contraband butter rations, Madame Tailor, how could I?\""
      },
      {
        text: "Changing back into Combine wool feels like slipping on a temporary costume now—because behind the tram depot, our real future already hangs pressed and waiting."
      }
    ],
    next: "week_end_step"
  },

  date_klava_town_b: {
    bg: "town",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Artist's Eye",
        text: "Reaching to the neighboring hat-stand, I lift a soft cream cashmere shawl and drape it gently around Klava's shoulders, turning her subtly toward the tall three-way glass. \"Look in the mirror now, Klava. That is not a crazy dream—that is two travelers waiting for their steamer.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Spellbound in the Glass", emote: "✨" } },
        text: "For a long, silent moment, Klava stares at our reflection side-by-side in civilian wool and cream cashmere—no badges, no boiler soot, just a handsome couple in warm lamplight."
      },
      {
        speaker: "klava",
        text: "\"...My God, Petro. We actually look like ordinary happy people. I'd forgotten what that looked like.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Assurance",
        text: "\"Keep the scarf beside the coat. We will need them on the same morning.\""
      },
      {
        speaker: "klava",
        text: "\"Count on it, darling.\""
      },
      {
        text: "Slipping back out behind the snowplow shed ten minutes later, Klava's smile carries a quiet radiance no winter patrol could ever dim."
      }
    ],
    next: "week_end_step"
  },

  date_klava_town_c: {
    bg: "town",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Tender Turnabout",
        text: "Taking the two ends of the yellow tailor's measuring tape draped around her neck, I draw her gently an inch closer and press a warm, unhurried kiss onto her brow between her dark curls. \"Finest tailor north of Odessa, without question.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Flushed & Melting!", emote: "😳" } },
        speaker: "klava",
        text: "\"H-hey! Misusing precision tailoring equipment on the management! ...Though for quality craftsmanship like that, I might waive the fitting fee.\""
      },
      {
        text: "Laughing softly against my collarbone, she straightens my tie one last time before helping me slip the herringbone coat safely back into its moth-proof canvas bag."
      },
      {
        speaker: "klava",
        text: "\"Here—take this packet of carbon paper inside your boot for Ostap too. Sunday special from Solomon's cellar.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Grateful Bow",
        text: "\"Always three moves ahead, Klava.\""
      },
      {
        text: "Strolling back toward the ringing tramway, my prisoner coat feels lighter than air knowing what waits in the cedar chest."
      }
    ],
    next: "week_end_step"
  },

  // =========================================================================
  // 4. FROZEN PINE OVERLOOK & WINTER SKATING RINK (bg: "courtyard", music: "comedy" / "tender")
  // =========================================================================

  // --- VALERIA × PARK ---
  date_valeria_park: {
    bg: "skating",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Lacing Up Skates",
        text: "Behind the fortified monastery dam, strings of colored paper lanterns sway above the frozen millpond, where Zarechny-404's municipal band plays tinny Strauss waltzes over loudspeakers for Sunday ice-skaters."
      },
      {
        stage: { center: { char: "valeria", mood: "Supreme Overconfidence", emote: "⛸️" } },
        speaker: "valeria",
        text: "\"Do not hover at my elbow like a nursemaid, Prisoner 0404! For your information, I took second ribbon in the 1934 Leningrad Young Pioneers Figure-Skating Trials on the Fontanka Canal!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Courteous Skepticism",
        text: "\"Nineteen thirty-four was nine winters ago, Citizen Major, and these rented combine skates appear to have been sharpened on a tractor axle. Allow me at least to offer a stabilizing arm onto the ice—\""
      },
      {
        stage: { center: { char: "valeria", mood: "Proud Chin High", emote: "💢" } },
        speaker: "valeria",
        text: "\"State Security officers do NOT wobble! Observe proper Neva River posture!\""
      },
      {
        text: "Stepping majestically off the wooden plank onto mirror-slick black ice, Major Valeria Voronova glides forward half a meter like a swan—before her left blade hits a frost ridge and both ankles veer simultaneously toward opposite time zones!"
      },
      {
        shake: true,
        stage: { center: { char: "valeria", mood: "WINDMILLING ARMS!", emote: "😱" } },
        speaker: "valeria",
        text: "\"—WHOA! W-wait—treasonous friction coefficient—BOLBOCHAAAN!\""
      },
      {
        text: "Pushing off smoothly on old Kyiv Dynamo Pond instincts, I sweep across the ice in two crisp strides and catch her securely around the waist with one arm while clasping her flailing hand with the other—arresting her fall two inches above disaster!"
      },
      {
        music: "tender",
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Caught in Mid-Waltz!", emote: "😳" } },
        text: "Spun half-around by momentum, we glide slowly to a stop beneath a string of amber lanterns—Valeria arched slightly in my embrace like a ballroom partner at the end of a tango, her fur hat askew and her cheeks flaming brighter than a flare pistol."
      },
      {
        speaker: "bolbochan",
        protagMood: "Impeccable Gallantry",
        text: "\"Magnificent form, Citizen Major. Though in Kyiv we usually save the dramatic dip for the third waltz.\""
      },
      {
        speaker: "valeria",
        text: "\"S-silence! The municipality clearly failed to plane Sector Four to regulation flatness! ...Wait. Do NOT let go yet! My ankles are still recalibrating!\""
      },
      {
        text: "Crossing both hands into classic crossed-skater hold—left in left, right in right—I guide her smoothly into an unhurried, sweeping circle around the lantern-lit pond."
      },
      {
        stage: { center: { char: "valeria", mood: "Skating Hand-in-Hand", emote: "💓" } },
        text: "One lap becomes two; two becomes three. Gradually her death-grip softens into effortless rhythm, our blades whispering *shhhk-shhhk* in unison as snow flurries drift through golden lantern halos."
      },
      {
        speaker: "valeria",
        text: "\"...Where on earth did a theoretical physicist learn to lead an ice-waltz this smoothly, Petro?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Smile",
        protagEmote: "✨",
        text: "Holding both her gloved hands securely in mine as we round the quiet pine-shadowed bend of the pond, I match every breath to hers."
      }
    ],
    choicePrompt: "Gliding hand-in-hand on Lap Three, how do you lead Major Voronova across the ice?",
    choices: [
      {
        label: "⛸️ Guide her through a gentle, effortless waltz turn in the lantern shadow so she feels like a champion",
        tag: "Valeria +10💗 | Suspicion -5",
        effects: { affection: { valeria: 10 }, suspicion: -5 },
        next: "date_valeria_park_a"
      },
      {
        label: "🧣 Straighten her crooked fur hat tenderly and tell her Leningrad's judges robbed her of first ribbon",
        tag: "Valeria +10💗 | Core +4%",
        effects: { affection: { valeria: 10 }, bimba: 4 },
        next: "date_valeria_park_b"
      },
      {
        label: "☕ Skate her safely to the timber bench, unlace her skates kneeling like a knight, and fetch hot spiced tea",
        tag: "Valeria +9💗 | Suspicion -6",
        effects: { affection: { valeria: 9 }, suspicion: -6 },
        next: "date_valeria_park_c"
      }
    ]
  },

  date_valeria_park_a: {
    bg: "skating",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Ballroom Grace",
        text: "\"Trust my right shoulder on three, Valeria—weight on the inside edge. One, two, three—\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Radiant Ice Waltz!", emote: "✨" } },
        text: "Supporting her waist smoothly through the pivot, I carry us through a seamless 180-degree Viennese glide beneath the frosted pines—earning an involuntary, breathless laugh of pure joy from Combine-404's iron Major."
      },
      {
        speaker: "valeria",
        text: "\"I did it! Did you see that edge?! Not a single wobble!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Charmed",
        text: "\"First ribbon on the Fontanka, beyond all dispute.\""
      },
      {
        stage: { center: { char: "valeria", mood: "Glowing Happiness", emote: "💗" } },
        speaker: "valeria",
        text: "\"...One more lap before curfew, Petro. Strictly to verify reproducibility of the maneuver.\""
      },
      {
        text: "Hand-in-hand under the paper lanterns, we circle the frozen millpond until the band packs up its brass horns in the snow."
      }
    ],
    next: "week_end_step"
  },

  date_valeria_park_b: {
    bg: "skating",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gentle Teasing",
        text: "Slowing in the quiet shadow behind the willow bank, I reach up with one hand to straighten her silver-fox kubanka hat and brush a snowflake from her brow. \"Clearly the 1934 Leningrad judges were blind, Valeria. First place by a mile.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Shy Beneath Fur Hat", emote: "😳" } },
        speaker: "valeria",
        text: "\"Shameless perjurer... You literally caught me three centimeters from becoming a snow-pancake.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Sincere",
        text: "\"And I would cross any sheet of ice in Russia to do so again.\""
      },
      {
        text: "Valeria looks down at our crossed mittens, squeezing my fingers once—tightly, honestly—before lifting her chin again."
      },
      {
        speaker: "valeria",
        text: "\"See that you keep those Kyiv reflexes sharp, Prisoner 0404. I may require further... perimeter skating lessons next Sunday.\""
      },
      {
        text: "Returning our skates at the warming hut, even the grumpy attendant blinks at how softly Major Voronova smiles tonight."
      }
    ],
    next: "week_end_step"
  },

  date_valeria_park_c: {
    bg: "skating",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Chivalrous Care",
        text: "Gliding her smoothly back to the pine-bough bench before the rental blades blister her heels, I kneel on one knee in the snow to unlace her skates and slip her warm felt-lined boots back on."
      },
      {
        sfx: "heart",
        stage: { center: { char: "valeria", mood: "Flustered Royalty!", emote: "💓" } },
        speaker: "valeria",
        text: "\"B-Bolbochan, get up off one knee before an off-duty corporal thinks you're proposing under the loudspeaker!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Wry Smile",
        text: "\"Merely preventing blisters on State Security personnel, Major—followed by two tin mugs of hot cinnamon tea from the brazier.\""
      },
      {
        text: "Cradling the hot tin mug I bring her thirty seconds later, Valeria watches the skaters glide past with a wistful, softened gaze."
      },
      {
        speaker: "valeria",
        text: "\"...You make chivalry feel dangerously addictive, Petro. Come—walk me back before my nose freezes.\""
      },
      {
        text: "Side by side up the snowy monastery path, the gulf between guard and prisoner vanishes into thin winter air."
      }
    ],
    next: "week_end_step"
  },

  // --- SOFIYA × PARK ---
  date_sofiya_park: {
    bg: "skating",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Twilight Peace",
        text: "Above the monastery walls, a footpath winds onto Frozen Pine Overlook, where ancient Ural cedars stand draped in alabaster snow and the late Sunday sky deepens from rose-gold to luminous indigo."
      },
      {
        stage: { center: { char: "sofiya", mood: "Feeding Winter Birds", emote: "🐦" } },
        text: "Standing motionless as a woodland saint, Dr. Sofiya Vyshnevska holds out her open palm filled with unroasted sunflower seeds saved from her botany bench."
      },
      {
        text: "With a tiny *flit-flit* of slate-grey wings, two plump, scarlet-breasted **Eurasian bullfinches (*snihuri*)** hop fearless onto her wool mitten—looking like living drops of rowan-berry paint against the snow."
      },
      {
        speaker: "sofiya",
        text: "\"Look how round they puff their feathers against the frost, Petro... In Kharkiv we always said when bullfinches sit tame on your hand, news from home isn't far behind.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Smile",
        text: "\"Then bribe that little fellow generously, Sofiya. Ask him how the chestnuts look along Shevchenko Boulevard.\""
      },
      {
        stage: { center: { char: "sofiya", mood: "Playful Astronomer", emote: "❄️" } },
        text: "Once the bullfinches flutter contentedly back into the pine boughs, we pack clean, sparkling crust-snow atop the stone parapet—sculpting a miniature domed **Pulkovo Snow-Observatory** complete with an icicle refractor telescope aimed at the rising evening star."
      },
      {
        speaker: "sofiya",
        text: "\"Observation log, Chief Designer: aperture one icicle wide, magnification zero, aesthetic charm infinite. Come sight Venus over the pine ridge!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Looking at Her Instead",
        text: "Bending beside the snow dome as twilight violet wraps the ridge, I glance not at Venus—but at Sofiya, whose fair cheeks and nose-tip have turned rosy pink in the crisp minus-fifteen breeze while she adjusts her thin knitted gloves."
      },
      {
        speaker: "bolbochan",
        text: "\"Dr. Vyshnevska, you spent ten minutes bare-gloved sculpting snow domes and feeding songbirds. You are half-frozen.\""
      },
      {
        stage: { center: { char: "sofiya", mood: "Soft Protest", emote: "😳" } },
        speaker: "sofiya",
        text: "\"Only a tiny bit around my cheeks—the view was too lovely to go inside—\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Cradled in His Palms", emote: "💓" } },
        text: "Pulling off my own fleece-lined leather gloves while my palms are still blazing warm, I step gently close and cradle both of Sofiya's chilled, porcelain-soft cheeks tenderly between my bare hands."
      },
      {
        speaker: "sofiya",
        text: "\"...Oh, Petro...\""
      },
      {
        protagMood: "Deep Tenderness",
        protagEmote: "💗",
        text: "Her breath clouds softly in the narrow space between our faces, her long lashes fluttering behind her spectacles as she leans instinctively into the warmth of my hands beneath the first silver stars."
      }
    ],
    choicePrompt: "Holding Sofiya's rosy cheeks between your palms under the twilight pines...",
    choices: [
      {
        label: "🌟 Brush your thumb gently beneath her spectacles and tell her she is your truest northern star",
        tag: "Sofiya +10💗 | Core +5%",
        effects: { affection: { sofiya: 10 }, bimba: 5 },
        next: "date_sofiya_park_a"
      },
      {
        label: "🧣 Wrap your own heavy wool scarf double around her neck and tuck both her hands inside your coat",
        tag: "Sofiya +10💗 | Suspicion -4",
        effects: { affection: { sofiya: 10 }, suspicion: -4 },
        next: "date_sofiya_park_b"
      },
      {
        label: "🌿 Make a quiet wish together at your tiny snow-observatory for cherry blossoms and free skies",
        tag: "Sofiya +9💗 | Samizdat +2",
        effects: { affection: { sofiya: 9 }, samizdat: 2 },
        next: "date_sofiya_park_c"
      }
    ]
  },

  date_sofiya_park_a: {
    bg: "skating",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Whispered Devotion",
        text: "\"Keep your snow telescope aimed at Venus if you wish, Sofiya. Whenever the fog rolls into Combine-404, I already know which quiet light keeps me from losing my bearings.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Hands Over His Wrists", emote: "💗" } },
        text: "Lifting her mittened hands, Sofiya covers both my wrists so my palms stay against her cheeks—now warm not from friction, but from a deep, luminous blush."
      },
      {
        speaker: "sofiya",
        text: "\"If my heart beats any warmer, Petro, we are going to melt our entire snow-observatory right off the parapet.\""
      },
      {
        text: "Resting her forehead gently against my chin for three silent, starlit breaths, she lets the hush of the Ural pines seal the moment."
      },
      {
        speaker: "bolbochan",
        protagMood: "Peaceful Strength",
        text: "\"Come, my dear. Let us get you to the monastery stove before the sentry bell rings.\""
      },
      {
        text: "Hand in hand down the snowy pine trail, even winter twilight feels gentle as a Kyiv May."
      }
    ],
    next: "week_end_step"
  },

  date_sofiya_park_b: {
    bg: "skating",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Protective Warmth",
        text: "Once pink warmth returns to her cheeks, I unwind my thick plaid Kyiv wool scarf, loop it twice around her chin and ears, and slip my fleece-lined gloves straight onto her smaller hands."
      },
      {
        stage: { center: { char: "sofiya", mood: "Swaddled & Smiling!", emote: "🌸" } },
        speaker: "sofiya",
        text: "\"Mmph! Now I look like one of the puffed-up bullfinches—and your gloves go an inch past my fingertips! What about your hands, stubborn gentleman?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gallant",
        text: "\"Into my pockets—right beside yours.\""
      },
      {
        sfx: "heart",
        text: "Linking her oversized-gloved hand inside my coat pocket, Sofiya laughs softly behind the wool scarf, eyes crinkling like crescent moons."
      },
      {
        speaker: "sofiya",
        text: "\"Your scarf smells like pipe-cedar and mathematics, Petro. I may 'accidentally' forget to return it until Tuesday.\""
      },
      {
        text: "Returning past the courtyard lanterns warm and rosy, our shared laughter lingers among the frosted pines."
      }
    ],
    next: "week_end_step"
  },

  date_sofiya_park_c: {
    bg: "skating",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Solemn Hope",
        text: "Still warming her cheeks gently, I nod toward the tiny icicle dome shining violet in the starlight. \"Old observatory custom I just invented, Sofiya: first sighting of the evening star grants two wishes—one spoken, one kept safe until spring.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "sofiya", mood: "Starlit Reverence", emote: "✨" } },
        speaker: "sofiya",
        text: "\"My spoken wish is simple: that nothing we build down in that cavern ever harms an innocent soul.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Shared Oath",
        text: "\"My Kravchuk matrices and your crystal lattices already stand guard on that wish. And your silent one?\""
      },
      {
        stage: { center: { char: "sofiya", mood: "Tender Secret", emote: "💗" } },
        speaker: "sofiya",
        text: "\"...Ask me under real cherry blossoms, Petro, and I will tell you every word.\""
      },
      {
        text: "Sprinkling the last three sunflower seeds atop the parapet for tomorrow's bullfinches, we walk home through starlight with unshakable resolve."
      },
      {
        text: "Even Prof. Ostap smiles knowingly when he sees the serene light in our eyes at evening tea."
      }
    ],
    next: "week_end_step"
  },

  // --- DARYA × PARK ---
  date_darya_park: {
    bg: "skating",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Calculating Survival Odds",
        text: "At the crest of Monastery Hill above the frozen river gorge, Sgt. Darya Gromova stands proudly beside a massive, iron-runnered **312th Battalion supply toboggan** waxed to lethal mirror polish with bacon rind."
      },
      {
        stage: { center: { char: "darya", mood: "Cossack Charioteer!", emote: "🛷" } },
        speaker: "darya",
        text: "\"Hop on behind me and grab my belt, Professor Mustache! Corporal Vasyl bet two tins of condensed milk nobody can clear the Devil's Elbow run under forty seconds!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Rapidly Computing",
        text: "\"Dasha, the incline of Monastery Hill is twenty-eight degrees over four hundred meters of packed ice! Neglecting air drag, our terminal velocity at the bottom will rival a Messerschmitt!\""
      },
      {
        stage: { center: { char: "darya", mood: "Fearless Roar!", emote: "💪" } },
        speaker: "darya",
        text: "\"Less calculus, more hanging on! HAAA—YAHHH!\""
      },
      {
        shake: true,
        text: "With one mighty running shove of her felt boots, Darya vaults onto the front seat, seizes the rope reins like a Zaporozhian Cossack driving a war-troika, and launches us straight down the sheer icy chute!"
      },
      {
        text: "Pine trees blur into emerald streaks! Wind flattens my mustache horizontally against my cheekbones! Darya whoops with sheer ecstatic thunder, banking left around Boulder One, sparks flying off the iron runners around Devil's Elbow—"
      },
      {
        speaker: "bolbochan",
        protagMood: "Wind-Swept Alarm",
        text: "\"DASHA—FROST MOGUL AT TWELVE O'CLOCK—!\""
      },
      {
        shake: true,
        flash: true,
        stage: { center: { char: "darya", mood: "AIRBORNE!", emote: "😆" } },
        speaker: "darya",
        text: "\"WOOHOO—LOOK, PETRO, WE'RE AN AIRPLANE—WHOA-OA-OAAA!\""
      },
      {
        text: "Launching two glorious meters into crystal sunlight, the toboggan sails wide off the banked track and plunges us—tumbling, rolling, and laughing breathlessly—straight into a chest-deep drift of untouched, feathery powder snow beneath overhanging spruce boughs!"
      },
      {
        music: "tender",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Pinned Inches Above Him!", emote: "😳" } },
        text: "When the glittering cloud of diamond snow-dust settles, I am lying flat on my back in soft deep powder—and six-foot Darya has landed braced squarely on both elbows above me, her rosy face hovering barely four inches over mine, snow crystals sparkling in her eyelashes and loose auburn curls."
      },
      {
        speaker: "darya",
        text: "\"Hahahaha—thirty-six seconds, NEW BATTALION RE—oh.\""
      },
      {
        text: "Her triumphant grin abruptly freezes as she registers our exact geometry: my hands resting instinctively on her waist to break her fall, our breaths mingling in tiny white puffs under the quiet spruce canopy, and my mustache practically brushing her nose."
      },
      {
        speaker: "darya",
        text: "\"U-uh... Petro? Are all your ribs still attached?! S-sorry, I'm heavy as an ammo cart, lemme scramble off before I squash—\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Dazzled Smile",
        protagEmote: "💗",
        text: "Looking up at her glowing cheeks and sunlit amber eyes framed against deep blue sky, I don't let go of her waist just yet."
      }
    ],
    choicePrompt: "Pinned together in the sparkling snowdrift beneath the spruces, what do you do?",
    choices: [
      {
        label: "❄️ Brush a snowflake gently from her eyelashes and tell her you've never had a lovelier landing",
        tag: "Darya +10💗 | Troops +6",
        effects: { affection: { darya: 10 }, battalion: 6 },
        next: "date_darya_park_a"
      },
      {
        label: "😆 Pull her down laughing into a playful snow-angel truce and claim half the condensed-milk prize",
        tag: "Darya +9💗 | Troops +8",
        effects: { affection: { darya: 9 }, battalion: 8 },
        next: "date_darya_park_b"
      },
      {
        label: "🧣 Adjust her loosened scarf warmly and confess your heart raced faster from her closeness than the hill",
        tag: "Darya +10💗 | Suspicion -4",
        effects: { affection: { darya: 10 }, suspicion: -4 },
        next: "date_darya_park_c"
      }
    ]
  },

  date_darya_park_a: {
    bg: "skating",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Soft Sincerity",
        text: "Reaching up with one gloved finger, I brush a tiny six-pointed snow crystal gently from her cheek. \"Every rib present and accounted for, Dasha. In fact, if thirty-six-second records end with a view this charming, we should crash into spruce drifts every Sunday.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Melting Snow-Maiden!", emote: "💓" } },
        speaker: "darya",
        text: "\"P-Petro! Don't say smooth stuff like that while I'm upside-down over you—my elbows are gonna give out and you'll get a faceful of sheepskin!\""
      },
      {
        text: "Her elbows do dip an inch—bringing her warm forehead softly against mine in a breathless, laughing bump before she rolls gracefully onto the powder beside me, staring up at the spruce branches with a dreamy grin."
      },
      {
        speaker: "darya",
        text: "\"...Thirty-six seconds AND Professor Mustache called me charming. Eat your heart out, Corporal Vasyl.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Chuckle",
        text: "\"Come, record-holder—let us go collect our two tins of condensed milk.\""
      },
      {
        text: "Hauling me effortlessly to my feet with one hand and brushing snow off my shoulders with unexpected gentleness, Darya beams all the way up the hill."
      }
    ],
    next: "week_end_step"
  },

  date_darya_park_b: {
    bg: "skating",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Playful Mischief",
        text: "\"Thirty-six seconds is historic, Sergeant—and every historic victory requires immediate snow-angel documentation on site!\""
      },
      {
        stage: { center: { char: "darya", mood: "Joyful Burst of Laughter!", emote: "😄" } },
        speaker: "darya",
        text: "\"HAH! Now you're talking my language! Move over, Professor, watch wingspan class of forty-three!\""
      },
      {
        sfx: "heart",
        text: "Flopping onto her back right beside me in the chest-deep drift, Darya sweeps gigantic snow-angel wings next to my narrower ones until we are both breathless, snow-dusted, and laughing at the clear winter sky."
      },
      {
        speaker: "darya",
        text: "\"Look when we stand up—one tall angel and one neat mustache angel right beside her! And tonight at barracks tea, you get first spoon out of Vasyl's condensed milk tin!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Restored Youth",
        text: "\"Sweetest victory spoils imaginable, Dasha.\""
      },
      {
        text: "Pulling the toboggan back up Monastery Hill together while soldiers of the 312th cheer our record time, battalion morale—and our bond—hits an all-time peak."
      }
    ],
    next: "week_end_step"
  },

  date_darya_park_c: {
    bg: "skating",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Velvet Honesty",
        text: "Gently tucking her snow-dampened scarf back under her chin so the frost won't nip her throat, I smile quietly up at her. \"Truthfully, Dasha, Devil's Elbow only got my pulse halfway up. The rest happened right after we landed.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Glowing Poppy-Red!", emote: "🥰" } },
        speaker: "darya",
        text: "\"...Gosh, Petro. Good thing there's three feet of snow underneath us, otherwise we'd start a forest fire right here in December.\""
      },
      {
        text: "Sitting up in the drift, Darya shyly offers both hands to pull me upright—and instead of letting go once I'm standing, gives me a quick, bear-warm hug that lifts my boots half an inch off the snow."
      },
      {
        speaker: "darya",
        text: "\"Next Sunday I'll steer gentler, promise! ...Unless you WANT to land in the spruce drift again.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gallant Wink",
        text: "\"I leave the trajectory entirely in your capable hands, Sergeant.\""
      },
      {
        text: "Dusting powder snow from each other's coats like two teenagers playing hooky, we head back to the Combine glowing from head to boot."
      }
    ],
    next: "week_end_step"
  },

  // --- MARTA × PARK ---
  date_marta_park: {
    bg: "skating",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Ambushed Pedestrian",
        text: "It begins innocently enough during a brisk Sunday constitutional across the snowy park meadow outside Zarechny-404's schoolhouse—until a rogue snowball thrown by a ten-year-old Pioneer scout *splats* squarely off Marta Lindemann's knitted beret!"
      },
      {
        shake: true,
        stage: { center: { char: "marta", mood: "APOCALYPTIC RETALIATION!", emote: "⚡" } },
        speaker: "marta",
        text: "\"—WAS IST DAS?! Unprovoked ballistic aggression against Frau Blitz?! Foolish ankle-biters, you have awakened the Valkyrie of Applied Geometry! Petro—TO ARMS!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Adjusting Mustache Gravely",
        text: "Ducking neatly as three giggling town schoolkids launch a second volley from behind a park bench, I turn up my coat collar with full Hetmanate staff-officer composure. \"A frontal charge across open snow invites flanking fire, Fräulein. First: field fortifications.\""
      },
      {
        stage: { center: { char: "marta", mood: "Chief Siege Engineer!", emote: "📐" } },
        speaker: "marta",
        text: "\"JA! Behold—no crude round snow-pile for us! Using wooden ration-crate forms, we construct a **Truncated Icosahedral Snow-Citadel** with sixty-degree angled glacis plates to deflect incoming projectiles elastically!\""
      },
      {
        text: "Within twenty glorious, hilarious minutes, Combine-404's two top theoretical physicists erect a mathematically flawless, multifaceted polyhedral snow-bastion—complete with embrasures, ammunition niches, and a handkerchief banner flying from a birch twig!"
      },
      {
        speaker: "marta",
        text: "\"Mwahaha! Look how their puny snowballs ricochet off my angled facets! Commander-in-Chief Bolbochan, feed compacted spheres to your Chief Artillery Sorceress—elevation forty-five degrees for maximum range!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Master Gunner",
        text: "Packing perfectly spherical snowballs in crisp assembly-line cadence behind our rampart while calling windage corrections, I watch Marta hurl rapid-fire parabolic arcs that knock three Pioneers' fur caps harmlessly askew in five seconds flat!"
      },
      {
        text: "Awestruck by our impenetrable polyhedral geometry, the six town kids wave a white mitten of surrender, salute 'General Mustache and the Snow Witch,' and scamper off laughing when the supper bell rings across town."
      },
      {
        music: "tender",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Rosy-Cheeked Triumph!", emote: "✨" } },
        text: "Panting happily inside our quiet snow-citadel as sunset paints every angled ice-facet rose and gold, Marta slumps back beside me against the snow wall—cheeks bright crimson, eyes sparkling brighter than I have seen since October."
      },
      {
        speaker: "marta",
        text: "\"*Huff, puff...* Total strategic victory! Zero structural breaches! ...Gott im Himmel, Petro, I haven't had a snowball fight since my brother and I were ten in Prague.\""
      },
      {
        text: "Pulling off one soggy knitted mitten, she looks down at her reddened fingers with a sudden, bashful little smile and nudges her shoulder softly against mine inside the cozy bastion."
      },
      {
        speaker: "marta",
        text: "\"Most grown-up professors would have scolded me to behave with dignity. Instead you became my Commander-in-Chief and packed ammunition for twenty minutes... Why are you always on my side, Petro?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Fondness",
        protagEmote: "💗",
        text: "Brushing loose snow off her beret while twilight settles peacefully around our fortress walls, I take her damp-mittened hands in mine."
      }
    ],
    choicePrompt: "Inside your victorious polyhedral snow-fortress at sunset, how do you answer Marta?",
    choices: [
      {
        label: "🏰 Tell her softly that any fortress built with her is worth defending—and swap your dry gloves onto her hands",
        tag: "Marta +10💗 | Core +5%",
        effects: { affection: { marta: 10 }, bimba: 5 },
        next: "date_marta_park_a"
      },
      {
        label: "🎖️ Pin a tiny pine-cone 'Order of the Icosahedron' onto her coat lapel with full military ceremony",
        tag: "Marta +10💗 | Suspicion -4",
        effects: { affection: { marta: 10 }, suspicion: -4 },
        next: "date_marta_park_b"
      },
      {
        label: "📐 Sketch your snow-citadel's facet angles in your notebook—realizing it upgrades the Bimba's acoustic shielding!",
        tag: "Marta +9💗 | Core +7%",
        effects: { affection: { marta: 9 }, bimba: 7 },
        next: "date_marta_park_c"
      }
    ]
  },

  date_marta_park_a: {
    bg: "skating",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Gentle Sincerity",
        text: "Peeling off her snow-soaked wool mittens, I rub her cold fingers briskly between my warm hands before slipping my dry leather gloves over hers. \"Because a mind—and a heart—as bright as yours wasn't meant to be scolded into greyness, Marta.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Speechless & Glowing", emote: "💓" } },
        speaker: "marta",
        text: "\"...Unfair! Critical direct hit right through the citadel glacis! My defenses are at zero percent, Mein Chief Designer!\""
      },
      {
        text: "Hiding her blushing cheeks briefly inside my oversized leather gloves, she leans sideways until her beret rests snugly against my shoulder."
      },
      {
        speaker: "marta",
        text: "\"Stay sitting in our castle for two more minutes, Commander. Outside the wall we're prisoners again; inside here, we're undefeated.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Smile",
        text: "\"Two minutes—or five. The citadel holds.\""
      },
      {
        text: "Watching the rose-gold sky fade over our mathematically perfect snow-fortress, Marta holds my sleeve all the way home."
      }
    ],
    next: "week_end_step"
  },

  date_marta_park_b: {
    bg: "skating",
    music: "comedy",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Ceremonial Commander",
        text: "Plucking a neat, frost-silvered miniature spruce cone from an overhanging bough, I tuck its stem ceremoniously through Marta's top buttonhole. \"For valorous ballistic calculus under ten-year-old fire, I award you the **Order of the Sacred Icosahedron, First Class**.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Saluting Proudly!", emote: "✨" } },
        speaker: "marta",
        text: "\"HA! Eat dirt, Swedish Nobel Committee—my Commander-in-Chief just awarded me pine-cone honors on the field of glory!\""
      },
      {
        text: "Beaming like an empress at coronation, she touches the tiny frost-sparkled spruce cone on her lapel as if it were solid platinum."
      },
      {
        speaker: "marta",
        text: "\"I am pressing this pine cone in lacquer on my oscillator desk tonight! Anyone from Moscow who touches it gets forty kilovolts to the eyebrows!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Charmed Chuckle",
        text: "\"Heaven help Moscow, then.\""
      },
      {
        text: "Marching triumphantly back to Combine-404 with damp mittens and radiant spirits, not an ounce of winter stress survives."
      }
    ],
    next: "week_end_step"
  },

  date_marta_park_c: {
    bg: "skating",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Sudden Eureka!",
        text: "\"Wait a moment, Marta—look at how the sixty-degree snow facets scattered those impacts tangentially without transmitting shock inward! If we machine Monday's inner bismuth liner to this exact truncated icosahedron...\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Synchronized Genius!", emote: "⚡" } },
        speaker: "marta",
        text: "\"—WE CUT BACKSCATTER RESONANCE BY FORTY PERCENT! Mein Gott, Petro, even our snowball fights advance theoretical physics! Our brains are quantum-entangled!\""
      },
      {
        text: "Grabbing my sleeve in ecstatic delight, she scribbles angle ratios onto the palm of my cuff while laughing breathlessly."
      },
      {
        speaker: "marta",
        text: "\"Truly, there is no other man on Earth who can pack snowballs like a Cossack AND co-invent polyhedral wave-baffles at sunset!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Pride",
        text: "\"Only with the right Chief Artillery Sorceress beside me.\""
      },
      {
        text: "Racing back toward the Combine warm, blushing, and armed with a genuine engineering breakthrough, our Sunday fortress enters laboratory legend."
      }
    ],
    next: "week_end_step"
  },

  // --- KLAVA × PARK ---
  date_klava_park: {
    bg: "skating",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Moonlit Stillness",
        text: "Sunday night falls clear and silver over the high stone balustrade above the gorge, where a lone wooden kiosk with a charcoal samovar sells steaming tin mugs of **hot spiced honey-kvass (*sbiten*)** overlooking the twinkling lights of Zarechny-404 far below."
      },
      {
        stage: { center: { char: "klava", mood: "Moonlight on Fur", emote: "🌙" } },
        text: "Wrapping both hands around her steaming mug, Klava leans her elbows on the snow-dusted stone rail beside me. Clove, ginger, and wild Ural honey drift upward into the crisp moonlit air—and for once, Klavdiya Zaitseva isn't rushing a deal, flashing a wink, or scanning over her shoulder."
      },
      {
        speaker: "klava",
        text: "\"Look down at those yellow windows in the valley, Petro... From three hundred meters up, you almost can't see the guard towers at the road junction.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Companionship",
        text: "\"Just chimney smoke, snow, and moonlight. Like looking down from Primorsky Boulevard toward Odessa port on a January night.\""
      },
      {
        stage: { center: { char: "klava", mood: "Wistful Honesty", emote: "💚" } },
        text: "At the mention of Primorsky Boulevard, something guarded loosens in Klava's shoulders. She gazes out across the moonlit pines as if watching invisible water."
      },
      {
        speaker: "klava",
        text: "\"You know what nobody from inland understands about the Black Sea, Petro? In winter it turns dark slate-grey and angry. Then one morning in late March, the south wind shifts from Istanbul—and overnight the waves turn green as bottle glass, smelling of salt, wet limestone, and apricot buds.\""
      },
      {
        speaker: "klava",
        text: "\"When the NKVD swept Moldavanka in forty and shipped me east for 'speculation,' I swore I'd keep laughing, keep trading, keep winning—because if I ever stopped joking for five minutes, I'd miss that green water so badly I wouldn't get back up.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Deep Respect",
        text: "I listen without interrupting—honoring the rare gift of a woman who survives by masks setting every mask down beside me in the snow."
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Vulnerable Gaze", emote: "💓" } },
        text: "Slowly, Klava sets her tin mug on the stone parapet and turns to face me in the silver moonlight—no teasing purr, no Odessa bravado, just clear, searching green eyes."
      },
      {
        speaker: "klava",
        text: "\"Tell me the truth without polite Kyiv sugarcoating, Petro... Out there in the real world, when the barbed wire's behind us—could an honorable university physicist ever really love an Odessa smuggler with forged stamps in her pocket?\""
      },
      {
        protagMood: "Unwavering Heart",
        protagEmote: "💗",
        text: "Moonlight silvers the rising steam between us as she waits, unusually still, for an answer she has clearly been afraid to ask."
      }
    ],
    choicePrompt: "Under the winter moon, Klava asks her most honest question without a single joke...",
    choices: [
      {
        label: "🌊 Take both her hands and tell her plainly: you don't admire her despite who she is—you love her FOR who she is",
        tag: "Klava +10💗 | Samizdat +2",
        effects: { affection: { klava: 10 }, samizdat: 2 },
        next: "date_klava_park_a"
      },
      {
        label: "🤍 Draw her gently inside your open overcoat out of the wind and promise to watch the Black Sea turn green beside her",
        tag: "Klava +10💗 | Suspicion -5",
        effects: { affection: { klava: 10 }, suspicion: -5 },
        next: "date_klava_park_b"
      },
      {
        label: "🥂 Clink hot spiced mugs softly and remind her that a 'prisoner-dissident' and an 'Odessa queen' are cut from the exact same free cloth",
        tag: "Klava +9💗 | Samizdat +1 | Troops +5",
        effects: { affection: { klava: 9 }, samizdat: 1, battalion: 5 },
        next: "date_klava_park_c"
      }
    ]
  },

  date_klava_park_a: {
    bg: "skating",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Absolute Truth",
        text: "Setting my mug beside hers, I take both her cold-rimmed hands firmly in mine. \"Listen to me carefully, Klavdiya Zaitseva. I watched 'respectable' academicians with clean hands sign their colleagues' death warrants in thirty-seven.\""
      },
      {
        speaker: "bolbochan",
        text: "\"Meanwhile, an 'Odessa smuggler' risks Kolyma every night to sneak medicine to feverish draftsmen, save executed poets' verses, and search Far East rail logs for my father. Any physicist who couldn't love a woman like you would be a blind fool—and my eyesight is twenty-twenty.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Bright Unchecked Tears", emote: "💗" } },
        speaker: "klava",
        text: "\"...Damn you, Petro Bolbochan. Five winters without crying once, and you break my streak in thirty seconds.\""
      },
      {
        text: "Stepping straight against my chest, Klava buries her face briefly in my wool collar while I hold her close beneath the moonlit pines—feeling her warm, shaky laugh against my throat."
      },
      {
        speaker: "klava",
        text: "\"Alright, Professor. Come spring, I'm holding you to every word on Primorsky Boulevard.\""
      },
      {
        text: "Walking down from the moonlit overlook with our fingers locked tight inside my pocket, nothing in Moscow or the Urals could shake what just took root between us."
      }
    ],
    next: "week_end_step"
  },

  date_klava_park_b: {
    bg: "skating",
    music: "tender",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Enfolding Warmth",
        text: "Unbuttoning my heavy wool overcoat against the night breeze, I wrap both lapels around Klava's shoulders and draw her snugly against my chest. \"Not only could he, Klavdiya—he intends to stand on that limestone seawall beside you the morning the south wind turns the water green.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Held Close Under Stars", emote: "💓" } },
        text: "Tucked inside my coat with her hands resting over my ribs, Klava lets out a long, quiet breath that carries five years of solitary vigilance away into the night."
      },
      {
        speaker: "klava",
        text: "\"...Warmest hiding place in the Soviet Union right here. Don't let go until the curfew whistle blows.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Steadfast",
        text: "\"Let the whistle wait.\""
      },
      {
        speaker: "klava",
        text: "\"Wait till you taste real Odessa fried *bychki* fish on Arcadia Beach, Petro. You'll never look at Stolovaya cod again.\""
      },
      {
        text: "Sharing the last hot spiced honey-kvass under a canopy of winter stars, our pact for spring feels closer than tomorrow morning."
      }
    ],
    next: "week_end_step"
  },

  date_klava_park_c: {
    bg: "skating",
    music: "jazz",
    lines: [
      {
        speaker: "bolbochan",
        protagMood: "Wry Solidarity",
        text: "Picking up my steaming tin mug, I tap it gently against hers on the parapet. \"Have you looked at my dossier lately, Klava? Numbered prisoner, Ukrainian dissident, secret phase-key saboteur. Frankly, Madame Smuggler, I was worried I wasn't respectable enough for YOU.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Startled, Radiant Laugh!", emote: "✨" } },
        speaker: "klava",
        text: "\"Ha! Oh, Petro—trust you to turn my tragic midnight confession inside-out and make me laugh at the moon!\""
      },
      {
        text: "Her green eyes shining with fierce affection, she catches my lapel and pulls me down half an inch to press a warm, honey-spiced kiss right at the corner of my mustache."
      },
      {
        speaker: "klava",
        text: "\"Outlaws of a feather, then, Chief Designer. Heaven help any empire that tries keeping the two of us penned up past March.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gallant Smile",
        text: "\"To March, green waves, and free horizons, Klava.\""
      },
      {
        text: "Descending the snowy steps toward Combine-404 shoulder to shoulder, Zarechny-404's Underground Queen walks beside me not as an accomplice—but as an equal heart."
      }
    ],
    next: "week_end_step"
  }
});
