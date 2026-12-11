// CHURCH CATACOMBS MYSTERIES & SATURDAY BANYA COMEDY EPISODES FOR OBJECT-404
// 8 Full Multi-Choice Exploration & Bathhouse Episodes + CATACOMB_BANYA_QUESTS Catalog
// Every path terminates cleanly at next: "week_after_quest"

window.STORY_SCENES = window.STORY_SCENES || {};

window.CATACOMB_BANYA_QUESTS = [
  { id: "cb_crypt_1", scene: "catacombs_ep_1", title: "🕯️ Church Catacombs I: The Whispering Ossuary Below the Altar", tag: "Ghostly Mystery! +Samizdat/+💗", minWeek: 2 },
  { id: "cb_crypt_2", scene: "catacombs_ep_2", title: "👻 Church Catacombs II: The Blue Phantom of 1775", tag: "Valeria & Marta Spooked! +💗", minWeek: 5 },
  { id: "cb_crypt_3", scene: "catacombs_ep_3", title: "⚔️ Church Catacombs III: Secret Vault of the Zaporozhian Exiles", tag: "Cossack Lore! +Samizdat/+Rubles", minWeek: 9 },
  { id: "cb_crypt_4", scene: "catacombs_ep_4", title: "💀 Church Catacombs IV: Haunting Academician Krutov Out of His Boots", tag: "Ghost Prank! -15 NKVD/+💗", minWeek: 15 },
  { id: "cb_banya_boys_1", scene: "banya_boys_1", title: "🧖‍♂️ Banya With the Boys I: Cossack Steam, Birch Veniki & Salo", tag: "Event CG! +Troops/+Rubles", minWeek: 3 },
  { id: "cb_banya_mix_1", scene: "banya_mashup_1", title: "♨️ Banya Schedule Mashup I: Broken Clock & Fog of War!", tag: "Valeria & Darya Steam Chaos! +💗", minWeek: 6 },
  { id: "cb_banya_boys_2", scene: "banya_boys_2", title: "🧖‍♂️ Banya With the Boys II: Steaming Moscow Bureaucrats Into Submission", tag: "Chumak & Ostap Comedy! -NKVD", minWeek: 13 },
  { id: "cb_banya_mix_2", scene: "banya_mashup_2", title: "♨️ Banya Schedule Mashup II: Sofiya & Marta in the Steam!", tag: "New Event CG! ✨", minWeek: 12 },
  { id: "cb_banya_mix_3", scene: "banya_mashup_3", title: "♨️ Banya Schedule Mashup III: Klava, Nino & Grand Four-Girl Chaos!", tag: "2 New Event CGs! ✨", minWeek: 16 }
];

Object.assign(window.STORY_SCENES, {
  // =========================================================================
  // EPISODE 1: CHURCH CATACOMBS I — THE WHISPERING OSSUARY BELOW THE ALTAR
  // =========================================================================
  catacombs_ep_1: {
    bg: "catacombs",
    music: "mystery",
    clearStage: true,
    note: "bolbochan_history",
    lines: [
      {
        protagMood: "Lantern Archaeologist",
        protagEmote: "🕯️",
        text: "Saturday midnight, 00:15 hours. While trenching a floor conduit for Cyclotron Busbar Four behind St. Nicholas Monastery's dismantled baroque iconostasis, my crowbar struck hollow wrought iron instead of Ural granite."
      },
      {
        text: "Beneath three inches of pulverized plaster lay an octagonal trapdoor sealed with blackened beeswax, stamped with an Imperial double-headed eagle—and, scratched defiantly across its throat, the year **1775**."
      },
      {
        stage: {
          left: { char: "sofiya", mood: "Holding Brass Lantern", emote: "🕯️" },
          right: { char: "ostap", mood: "Reverent Scholar", emote: "📜" }
        },
        speaker: "bolbochan",
        text: "\"Careful on the seventh step, Sofiya. Two centuries of monastery lime-water have glazed these flagstones smoother than Major Voronova's execution warrants.\""
      },
      {
        speaker: "sofiya",
        text: "\"The air is astonishingly pure, Petro—cool, dry, and scented with ancient beeswax and wild thyme. Though... do you hear that faint polyphonic hum?\""
      },
      {
        text: "We pause at the bottom of the spiral stair. Stretching away beneath the monastery's foundations is a vaulted limestone ossuary—weeping mineral arches, niches of neatly stacked monastic skulls, and an eerie four-note choral whisper undulating through the darkness."
      },
      {
        speaker: "ostap",
        stage: {
          right: { char: "ostap", mood: "Listening Intently", emote: "✨" }
        },
        text: "\"Elliptical whispering galleries! Old Kyivan-baroque masons tuned crypt vaults so a solitary monk praying at one focal stone could be heard fifty paces away—while remaining silent to an eavesdropper standing in the middle.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Acoustic Appreciation",
        text: "\"Wait. Kyivan-baroque masons... fifteen hundred kilometers east in the Urals?\""
      },
      {
        sfx: "geiger",
        flash: "rgba(56, 217, 245, 0.35)",
        text: "Sofiya lifts the kerosene lantern higher—and the damp limestone ribs begin to answer back with an unearthly, pale-cerulean luminescence, tracing glowing blue veins across a wall of hand-fired red brick."
      },
      {
        speaker: "sofiya",
        stage: {
          left: { char: "sofiya", mood: "Radiochemist's Wonder", emote: "🧪" }
        },
        text: "\"Natural radon-excited fluorite and uranyl-calcite veins! When groundwater percolates through Ural pegmatite, trace radium salts make the travertine fluoresce blue under ultraviolet or flame flicker!\""
      },
      {
        speaker: "ostap",
        stage: {
          right: { char: "ostap", mood: "Trembling Finger", emote: "❗" }
        },
        text: "\"My God... Petro. Sofiya. Bring the lantern closer to the red bricks. That is not Church Slavonic—that is eighteenth-century *Kozatskyi skoropys*. Ukrainian Cossack cursive!\""
      },
      {
        text: "Carved deep into the clay bricks with an iron nail, framed by a carved Zaporozhian cross and spear, runs a verse in unmistakable Dnieper Ukrainian:"
      },
      {
        speaker: "ostap",
        text: "\"*'June of 1775: The Empress tore down our Mother Sich upon the Dnipro after we bled in her wars. Chained in iron, walled beneath foreign snow, Opanas Sokil of the Kushchivka Kurin leaves his name—for freedom dies not under stone.'*\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Ancestral Fire",
        protagEmote: "...",
        text: "\"After Catherine II treacherously surrounded and razed the Zaporozhian Sich, Petro Kalnyshevsky was entombed alive at Solovki—and dozens of senior Cossack *starshyna* were scattered in chains to remote Ural and Siberian monasteries.\""
      },
      {
        speaker: "sofiya",
        stage: {
          left: { char: "sofiya", mood: "Soft Empathy", emote: "🌸" }
        },
        text: "\"One hundred and sixty-eight years before they locked Ukrainian physicists into the very same monastery... they locked Zaporozhian elders right beneath our feet. And neither empire managed to erase their handwriting.\""
      },
      {
        speaker: "bolbochan",
        text: "\"My late namesake, Colonel Petro Bolbochan, used to say empires change their flags from black-gold eagles to red stars, yet their jailers always build over the same cellars.\""
      },
      {
        speaker: "ostap",
        effects: { samizdat: 2, rubles: 10 },
        text: "\"Look inside this dry alabaster niche behind the brick! Waxed linen scrolls preserved in tallow—lists of exiled Sich *kureni* and psalms copied by hand! Plus a pouch of silver monastery kopecks Klava's coin-collector contact in town will trade ten ration-rubles for!\""
      },
      {
        music: "comedy",
        shake: true,
        text: "Just as I reach for the waxed scroll, a plump, winter-drowsy horseshoe bat dislodges from an incense censer overhead—*FLAP-FLAP-SQUEAK!*—spiraling wildly inches past Sofiya's spectacles!"
      },
      {
        sfx: "heart",
        stage: {
          left: { char: "sofiya", mood: "Clinging Tight!", emote: "😳" }
        },
        speaker: "sofiya",
        text: "\"*Eep—!*\""
      },
      {
        text: "With the most delicate, un-scientific squeak ever uttered by a senior Kharkiv radiochemist, Sofiya hurtles sideways and wraps both arms tight around my left bicep, pressing her cheek squarely against my wool shoulder while shutting her eyes."
      },
      {
        speaker: "bolbochan",
        protagMood: "Chivalrous Composure",
        protagEmote: "🦇",
        text: "\"All clear, Dr. Vyshnevska. Comrade Chiroptera has returned to his belfry flue. Though you are welcome to retain my arm as long as safety protocols require.\""
      },
      {
        speaker: "sofiya",
        stage: {
          left: { char: "sofiya", mood: "Rosy Scientific Excuse", emote: "💗" }
        },
        text: "\"I—I was not startled by a harmless mammal, Petro! My heel slipped on calcium carbonate, and I stabilized our shared center of gravity so we wouldn't drop the kerosene lantern!\""
      },
      {
        speaker: "ostap",
        stage: {
          right: { char: "ostap", mood: "Coughing Politely", emote: "🤭" }
        },
        text: "\"A textbook conservation of angular momentum, my dear. Now, before the midnight sentry patrol checks the nave above, how shall we secure our ancestors' vault?\""
      }
    ],
    choicePrompt: "THE WHISPERING OSSUARY — How do you conclude your first descent beneath the altar?",
    choices: [
      {
        label: "🕯️ Keep Sofiya's hand tucked warmly on your arm while chipping glowing blue calcite crystals for her lab desk!",
        tag: "Sofiya +9💗 | Bimba +4% | +4 Rubles",
        effects: { affection: { sofiya: 9 }, bimba: 4, rubles: 4 },
        next: "catacombs_ep_1_sofiya"
      },
      {
        label: "📜 Make careful carbon-paper rubbings of Opanas Sokil's 1775 Zaporozhian brick verses with Prof. Ostap!",
        tag: "Samizdat +2 | Sofiya +5💗 | Dignity +6%",
        effects: { samizdat: 2, affection: { sofiya: 5 }, dignity: 6 },
        next: "catacombs_ep_1_ostap"
      },
      {
        label: "🔊 Map the crypt's whispering-arch focal points and oil the 1775 trapdoor hinges as a secret dissident hideout!",
        tag: "Suspicion -5% | Samizdat +1 | Sofiya +5💗",
        effects: { suspicion: -5, samizdat: 1, affection: { sofiya: 5 }, rubles: 4 },
        next: "catacombs_ep_1_acoustics"
      }
    ]
  },

  catacombs_ep_1_sofiya: {
    bg: "catacombs",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "sofiya", mood: "Warm Smile", emote: "💙" },
          right: { char: "ostap", mood: "Packing Scrolls", emote: "📜" }
        },
        text: "Keeping my arm steady beneath Sofiya's fingers, I use my pocketknife to pry two thumb-sized prisms of natural cerulean fluorite-calcite from the weeping arch, wrapping them in my handkerchief."
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentleman Geologist",
        text: "\"A night-light for your radiochemistry bench, Sofiya. Whenever the Ural winter feels endless, remember that even stone in this place glows Ukrainian blue.\""
      },
      {
        sfx: "heart",
        speaker: "sofiya",
        text: "\"Oh, Petro... look how softly it shimmers against your palm. I'll keep it right beside my rosehip teapot—and if another bat visits, I reserve the right to test your center of gravity again.\""
      },
      {
        speaker: "ostap",
        text: "\"Trapdoor re-sealed with dust and iron filings! Not even Beria's bloodhounds could spot the seam.\""
      },
      {
        clearStage: true,
        protagMood: "Custodian of Secrets",
        text: "We slip back into the silent monastery nave ten minutes before dawn muster—richer in history, samizdat, and a secret sanctuary beneath the NKVD's boots."
      }
    ],
    next: "week_after_quest"
  },

  catacombs_ep_1_ostap: {
    bg: "catacombs",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "sofiya", mood: "Holding Lantern Steady", emote: "🕯️" },
          right: { char: "ostap", mood: "Moved to Tears", emote: "✨" }
        },
        text: "While Sofiya holds the brass lantern close—still brushing my sleeve whenever a draft sighs—Ostap and I press thin cigarette-paper sheets over the 1775 Cossack brickwork, rubbing charcoal across every defiant letter."
      },
      {
        speaker: "ostap",
        text: "\"Opanas Sokil waited almost two centuries in the dark for a countryman to read his name aloud in Ukrainian. Tonight, when I read this by the barracks stove, Starshina Chumak's men will stand at attention.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Unbowed",
        text: "\"Tell them Colonel Bolbochan's namesake sends his regards—and that no prison outlives the song locked inside it.\""
      },
      {
        speaker: "sofiya",
        text: "\"Let's seal the wax seam carefully so we can return. Goodnight, Opanas—you aren't alone down here anymore.\""
      },
      {
        clearStage: true,
        text: "Sliding the heavy iconostasis panel back over the iron ring, we ascend into the chilly laboratory before the morning bell tolls."
      }
    ],
    next: "week_after_quest"
  },

  catacombs_ep_1_acoustics: {
    bg: "catacombs",
    music: "lab",
    lines: [
      {
        stage: {
          left: { char: "sofiya", mood: "Counting Paces", emote: "📐" },
          right: { char: "ostap", mood: "Whispering Test Verses", emote: "🗣️" }
        },
        text: "Pacing off twenty-four meters between opposing limestone ribs, I mark two chalk crosses on the flagstones. When Ostap breathes a barely audible line of Shevchenko at one cross, it rings clear as crystal beside my ear at the other."
      },
      {
        speaker: "bolbochan",
        protagMood: "Tactical Architect",
        text: "\"Magnificent. And a drop of vacuum-pump oil on the 1775 iron hinges makes the trapdoor open without a decibel. We have an un-buggable conference hall right below Isotope Sector B.\""
      },
      {
        speaker: "sofiya",
        text: "\"Plus natural forty-degree cold storage if we ever need to hide samizdat ink—or extra cherry preserves! Just... promise you'll walk in front for bats.\""
      },
      {
        speaker: "bolbochan",
        text: "\"My mustache is perpetually at your vanguard, Dr. Vyshnevska.\""
      },
      {
        clearStage: true,
        text: "With our secret subterranean refuge oiled, mapped, and concealed under cable trenching, we return triumphantly to surface civilization."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // EPISODE 2: CHURCH CATACOMBS II — THE BLUE PHANTOM OF 1775
  // =========================================================================
  catacombs_ep_2: {
    bg: "catacombs",
    music: "crisis",
    clearStage: true,
    lines: [
      {
        protagMood: "Roused From Tea",
        protagEmote: "👻",
        shake: true,
        text: "Saturday evening, 21:40 hours. My peaceful cup of chicory tea is interrupted when two burly NKVD perimeter sentries burst out of the monastery sub-cellar stairwell as pale as fresh quark, crossing themselves furiously despite fifteen years of Komsomol atheism."
      },
      {
        speakerName: "Panicked Sentry",
        speakerTitle: "NKVD Guard Detachment",
        text: "\"IT'S HIM! THE BLUE PHANTOM OF MONK LAVRENTIY! Floating six inches off the ossuary stones, glowing like corpse-fire and moaning in Old Church Slavonic! Take my rifle, Comrade Major—I'm requesting immediate transfer to Stalingrad!\""
      },
      {
        sfx: "stamp",
        stage: {
          left: { char: "valeria", mood: "Brandishing Nagant!", emote: "💢" }
        },
        speaker: "valeria",
        text: "\"COWARDICE AND IDEOLOGICAL SUPERSTITION! There are NO ghosts in the Union of Soviet Socialist Republics—dialectical materialism abolished the afterlife in nineteen-seventeen!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Dry Observation",
        text: "\"A bold decree, Citizen Major. Though your revolver holster appears to be trembling at approximately twelve hertz.\""
      },
      {
        speaker: "valeria",
        stage: {
          left: { char: "valeria", mood: "Flushed Indignation", emote: "😤" }
        },
        text: "\"That is TACTICAL TRIGGER READINESS, Prisoner Bolbochan! You are marching into those catacombs right beside me to prove it's merely swamp gas or an escaped raccoon—MOVE!\""
      },
      {
        stage: {
          right: { char: "marta", mood: "Mad Ghost-Hunter!", emote: "⚡" }
        },
        speaker: "marta",
        text: "\"Halt the expedition! No mortal descends into the Necropolis of Non-Euclidean Ectoplasm without Frau Blitz and my newly wired **Proton-Boson Spectral Sniffer Mark IV**!\""
      },
      {
        text: "Marta clatters down the stone steps wearing copper welding goggles, lugging an unholy contraption built from a brass accordion bellows, three vacuum triodes, and a coffee percolator funnel that emits ominous *BZZT-POP* sparks."
      },
      {
        speaker: "bolbochan",
        protagMood: "Scientific Skepticism",
        text: "\"Marta, is that the missing cathode tube from Oscilloscope Two taped to a church bellows?\""
      },
      {
        speaker: "marta",
        text: "\"Silence, Chief! If Monk Lavrentiy's disembodied wave-function manifests, I shall trap him inside a Leyden jar and force him to grade my differential topology homework!\""
      },
      {
        music: "lab",
        text: "Single-file, we descend into the freezing limestone ossuary. Overhead, the wet mineral ribs gleam with that eerie blue radon-calcite phosphorescence. Valeria sweeps her heavy military flashlight across rows of silent eighteenth-century skulls, her leather boot-heels clicking closer and closer to my coat hem."
      },
      {
        speaker: "valeria",
        stage: {
          left: { char: "valeria", mood: "Edging Closer...", emote: "👀" }
        },
        text: "\"P-purely for line-of-fire geometry, Bolbochan, stay within thirty centimeters of my left elbow! Why are those skulls staring at us?! Did that skull just wink?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Whispered Calm",
        text: "\"Water droplets refracting your flashlight beam from an eye socket, Valeria. Though if you pinch my coat sleeve any tighter, you'll amputate circulation to my slide-rule hand.\""
      },
      {
        speaker: "marta",
        stage: {
          right: { char: "marta", mood: "Goggles Gleaming", emote: "📡" }
        },
        text: "\"Aha! Barometric pressure dropping! Look at those carved stone drainage flues in the ceiling—when an outside blizzard gust hits the belfry louvers above, air rushes down through three hundred meters of hollow limestone pipes!\""
      },
      {
        cg: "cg_catacombs_ghost",
        clearStage: true,
        music: "crisis",
        flash: "rgba(56, 217, 245, 0.7)",
        shake: true,
        text: "Right on cue, an Arctic gale slams the monastery spire overhead. A freezing downdraft screams through the ancient acoustic stone organ-flues, swirling luminous blue calcite dust into a hovering spectral apparition while Valeria and Marta cling tightly to my lab-coat sleeves:"
      },
      {
        speakerName: "The Ossuary Flues",
        speakerTitle: "18th-Century Acoustic Resonance",
        text: "\"*OOOOOOOOH—VOOOOO-ROOOO-NOOOOO-VAAAAAAA...*\""
      },
      {
        shake: true,
        text: "*PFFFT!* The icy blast snuffs Marta's pilot spark—and Major Voronova's Soviet-issue battery flashlight picks that exact millisecond to short out into pitch blackness!"
      },
      {
        sfx: "heart",
        music: "comedy",
        stage: {
          left: { char: "valeria", mood: "AIRBORNE KOALA!", emote: "😱" }
        },
        speaker: "valeria",
        text: "\"*KYAAAAAH!*\""
      },
      {
        shake: true,
        text: "The fearless, iron-fisted NKVD State Security Major of Object-404 launches herself vertically off the flagstones and **leaps straight onto my chest like a panicked housecat**—locking both booted legs around my waist, clamping her arms around my neck, and burying her face beneath my chin!"
      },
      {
        speaker: "valeria",
        text: "\"H-HALT IN THE—*squeak*—NAME OF THE STATE DEFENSE COMMITTEE! PRESENT YOUR PROPISKA, CITIZEN PHANTOM! BOLBOCHAN, SHOOT IT WITH YOUR PHYSICS! DON'T YOU DARE DROP ME!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Supporting 58kg of NKVD",
        protagEmote: "😳",
        text: "\"Remarkable. Dialectical materialism has achieved full levitation—and smells distinctly of lilac hair-oil.\""
      },
      {
        cg: null,
        flash: "rgba(255, 245, 210, 0.85)",
        stage: {
          left: { char: "valeria", mood: "Caught Red-Handed!!", emote: "🍅" },
          right: { char: "marta", mood: "Holding Magnesium Flare", emote: "🤩" }
        },
        speaker: "marta",
        text: "\"*FWOOSH!* Fear not, mortals, I ignited my emergency magnesium ribbon—oh! Mein Gott! The Red Valkyrie has fused symbiotically with the Chief Designer!\""
      },
      {
        speaker: "valeria",
        text: "\"I—I TRIPPED ON ECTOPLASM! THIS IS AN EMERGENCY ELEVATED OBSERVATION POST! M-Marta, put that flare out this instant or you're scrubbing isotopes until nineteen-sixty!\""
      },
      {
        speaker: "bolbochan",
        effects: { rubles: 14, suspicion: -5 },
        text: "\"Take your time descending from the observation post, Comrade Major. Incidentally, the terrified sentries dropped fourteen rubles of their card-game pot on the stairs—consider it hazard pay for ghost-hunting.\""
      }
    ],
    choicePrompt: "OPERATION BLUE PHANTOM — Major Voronova is still clinging to your collar in crimson panic! What do you do?",
    choices: [
      {
        label: "🤍 Hold Valeria securely with gentlemanly warmth until the wind dies down, blaming 'gravitational anomalies' to save her pride!",
        tag: "Valeria +10💗 | Marta +3💗 | Suspicion -4%",
        effects: { affection: { valeria: 10, marta: 3 }, suspicion: -4 },
        next: "catacombs_ep_2_valeria"
      },
      {
        label: "⚡ Help Marta tune the limestone wind-flue dampers so you can summon the 'Blue Phantom' moan on command!",
        tag: "Marta +9💗 | Valeria +4💗 | Bimba +4%",
        effects: { affection: { marta: 9, valeria: 4 }, bimba: 4 },
        next: "catacombs_ep_2_marta"
      },
      {
        label: "🎩 Teasingly carry the 'Elevated Observation Post' halfway up the dark stairs while praising both ladies' bravery!",
        tag: "Valeria +6💗 | Marta +6💗 | Dignity +8%",
        effects: { affection: { valeria: 6, marta: 6 }, dignity: 8 },
        next: "catacombs_ep_2_carry"
      }
    ]
  },

  catacombs_ep_2_valeria: {
    bg: "catacombs",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "valeria", mood: "Shyly Adjusting Braids", emote: "😳" },
          right: { char: "marta", mood: "Taking Field Notes", emote: "📝" }
        },
        text: "Setting Valeria gently back onto dry flagstones only after wrapping my wool lab coat over her shivering shoulders, I tap her dead flashlight twice against my palm until the tungsten filament flickers warmly back to life."
      },
      {
        speaker: "bolbochan",
        protagMood: "Soul of Discretion",
        text: "\"Official engineering log: violent sub-basement Karst wind-shear forced Major Voronova to anchor Prisoner #0404 lest valuable state brainpower blow down a stairwell. Heroic reflexes, Citizen Major.\""
      },
      {
        sfx: "heart",
        speaker: "valeria",
        text: "\"...You are an infuriatingly smooth liar, Petro Bolbochan. If a single syllable of tonight reaches the garrison, I'll... well... thank you for not letting go in the dark.\""
      },
      {
        speaker: "marta",
        text: "\"My lips are sealed with high-vacuum beeswax! Provided my Proton Sniffer gets double copper rations on Monday!\""
      },
      {
        clearStage: true,
        text: "Upstairs, Valeria coolly informs the trembling sentries that the catacombs are 'quarantined for toxic radon physics'—keeping our secret basement blissfully guard-free—while quietly keeping her fingers brushed against my coat cuff all the way to her office door."
      }
    ],
    next: "week_after_quest"
  },

  catacombs_ep_2_marta: {
    bg: "catacombs",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "valeria", mood: "Clearing Throat Fiercely", emote: "😤" },
          right: { char: "marta", mood: "Conducting Ghost Organ!", emote: "🎶" }
        },
        text: "Once Valeria scrambles down and smooths her tunic twenty times in a row, Marta and I inspect the carved limestone air-flues—discovering sliding slate dampers built by eighteenth-century monks to ventilate incense smoke."
      },
      {
        speaker: "marta",
        text: "\"Behold! Slide Damper A half-shut and the wind plays a D-minor chord of eternal damnation! Slide Damper B open and luminous calcite dust swirls like a banshee waltz!\""
      },
      {
        sfx: "heart",
        speaker: "bolbochan",
        protagMood: "Impressed Collaborator",
        text: "\"Frau Blitz, your eye for weaponized theatrical acoustics borders on diabolical genius. Leave those dampers marked with chalk—we may need Monk Lavrentiy's encore if Moscow sends snoops.\""
      },
      {
        speaker: "marta",
        stage: {
          right: { char: "marta", mood: "Beaming Chuuni Pride!", emote: "💜" }
        },
        text: "\"Hehehe! Praise me louder, Chief! Together we rule both the atom AND the spectral realm!\""
      },
      {
        speaker: "valeria",
        text: "\"Just—point that spooky pipe away from MY quarters! Now march upstairs before another draft hits!\""
      },
      {
        clearStage: true,
        text: "Leaving the sentries convinced Major Voronova single-handedly arrested a poltergeist, we pocket our hazard rubles with a controllable 'haunting' ready in reserve."
      }
    ],
    next: "week_after_quest"
  },

  catacombs_ep_2_carry: {
    bg: "catacombs",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "valeria", mood: "Crimson Passenger!", emote: "💓" },
          right: { char: "marta", mood: "Lighting the Way", emote: "🔥" }
        },
        text: "Rather than risk Major Voronova twisting an ankle on slick travertine in pitch-dim magnesium light, I calmly adjust my grip and carry her effortlessly up the first twelve spiral steps while Marta marches ahead like an imperial torchbearer."
      },
      {
        speaker: "valeria",
        text: "\"P-put me down at the landing, Bolbochan! That is a direct order—effective *after* we pass that creepy niche with the abbot's skull!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Impeccable Gallantry",
        text: "\"Understood, Citizen Major. Postponing insubordination until Step Thirteen. And Marta—magnificent magnesium stoichiometry under fire.\""
      },
      {
        sfx: "heart",
        speaker: "marta",
        text: "\"Naturally! Though watching our fearsome NKVD Dragon turn into a purring kitten beats every opera in Prague!\""
      },
      {
        clearStage: true,
        text: "Set gently on her boots behind the iconostasis, Valeria tugs her visor down over her burning ears, declares the entire catacombs off-limits to patrol guards, and flees at speed-march pace."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // EPISODE 3: CHURCH CATACOMBS III — SECRET VAULT OF THE ZAPOROZHIAN EXILES
  // =========================================================================
  catacombs_ep_3: {
    bg: "catacombs",
    music: "mystery",
    clearStage: true,
    note: "roentgenizdat",
    lines: [
      {
        protagMood: "Cryptographer on Duty",
        protagEmote: "⚔️",
        text: "Saturday afternoon, 15:30 hours. Deciphering the last stanza of Opanas Sokil's 1775 brick cipher revealed a tantalizing postscript: *'Where the stone Hetman faces sunrise beneath the third weeping arch, Father Lavrentiy walled away what neither Tsaritsa nor devil may tax.'*"
      },
      {
        stage: {
          left: { char: "klava", mood: "Treasure-Hunter Gleam", emote: "💎" },
          right: { char: "darya", mood: "Flexing Warm-Up", emote: "💪" }
        },
        speaker: "klava",
        text: "\"'What neither Tsaritsa nor devil may tax'! Oh, sweet Odessa sunshine, Professor—do you know what eighteenth-century abbots hid when St. Petersburg auditors rode into town? Untaxed beeswax, silver chalices, and forty-year monastery vintage!\""
      },
      {
        speaker: "darya",
        text: "\"And Cossack sabers! My granddad in Poltava swore exiled Sich riders greased their curved *shabli* in badger fat and walled 'em into church foundations waiting for Judgment Day!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Measuring Arch Three",
        text: "\"Here is the third weeping arch, ladies—and carved into the keystone is a relief of St. George wearing an unmistakable Zaporozhian *oseledets* forelock. There is only one slight mechanical obstacle.\""
      },
      {
        text: "Blocking the low iron-bound sanctuary portal is a collapsed **three-hundred-kilogram slab of carved Ural limestone**—an empty cenotaph lid that slid across the threshold during some nineteenth-century frost heave."
      },
      {
        speaker: "bolbochan",
        text: "\"Give me twenty minutes to fetch two oak timber levers, a block-and-tackle pulley, and calculate the fulcrum—\""
      },
      {
        speaker: "darya",
        stage: {
          right: { char: "darya", mood: "Rolling Up Sleeves!", emote: "🔥" }
        },
        text: "\"Fulcrum schmulcrum! Step back before you dust your nice trousers, Petro—and Klava, hold my garrison cap!\""
      },
      {
        music: "comedy",
        shake: true,
        text: "Spitting lightly on both palms, six-foot Sergeant Darya Gromova sinks into a textbook artillery-loader squat, wedges her calloused fingers under the bevel of the three-hundred-kilo stone sarcophagus lid, inhales once—and **DEADLIFTS THE ENTIRE MONOLITH CLEAR OFF THE FLOOR** with a rumble like grinding tectonic plates!"
      },
      {
        speaker: "klava",
        stage: {
          left: { char: "klava", mood: "Jaw Dropped!", emote: "😲" }
        },
        text: "\"Sweet Mother of Pearl! Dasha, girl, forget the Red Army—after the war I'm billing you in Paris as *Mademoiselle Samson* and retiring to Monte Carlo!\""
      },
      {
        speaker: "darya",
        stage: {
          right: { char: "darya", mood: "Casual Shrug", emote: "😁" }
        },
        text: "\"Hah! Lighter than pulling a ZiS-3 cannon out of Voronezh mud! Where d'you want this pebble leaned, Professor—left wall or right?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Humbled Physicist",
        protagEmote: "👏",
        text: "\"Left wall, Sergeant Gromova. Isaac Newton himself just stood up and applauded.\""
      },
      {
        item: "cossack_relic",
        flash: "rgba(216, 178, 110, 0.55)",
        music: "jazz",
        effects: { rubles: 30, samizdat: 3 },
        text: "With the slab set aside, the oak door swings inward into a bone-dry cedar-lined vault untouched since the reign of Alexander III. Inside rest wax-sealed amphorae of 1898 Crimean Cahors wine, a silver 1775 Zaporozhian Cossack cross pendant, crimson-sealed Sich regimental scrolls, and silver Hetmanate *taliary* worth thirty black-market rubles!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Archivist's Reverence",
        text: "\"Look at the embossing on these calfskin covers—hand-copied ballads and *dumy* brought north by Sich scribes in 1776. Prof. Ostap is going to weep when he sees these.\""
      },
      {
        speaker: "klava",
        item: "ribs",
        stage: {
          left: { char: "klava", mood: "Spinning Bootleg!", emote: "🎷" }
        },
        text: "\"JACKPOT! Look in the corner—the last abbot before 1918 even stashed a wind-up Pathé horn gramophone! Good thing I always carry a freshly etched Odessa trombone classic pressed right onto Comrade Deputy Commissar's discarded chest X-ray!\""
      },
      {
        text: "Klava cranks the brass handle and drops the needle onto a translucent blue Roentgenogram ribcage. Instantly, warm, syncopated banned jazz echoes softly off centuries-old Cossack shields and amber honey jars."
      },
      {
        speaker: "darya",
        stage: {
          right: { char: "darya", mood: "Tapping Boot!", emote: "🎵" }
        },
        text: "\"Whoa... you can literally see seven ribs and a collarbone spinning under the needle while the trumpet plays! Klava, you're a wizard!\""
      },
      {
        speaker: "bolbochan",
        item: null,
        protagMood: "Inspecting Brass Pipe",
        protagEmote: "🔎",
        text: "\"Wait—turn the gramophone down half a notch, Klava. Listen to where the trumpet echo just went.\""
      },
      {
        text: "Behind an ornate wooden confessional grille at the back of Father Lavrentiy's sanctuary runs a polished, two-inch-wide **hollow bronze speaking-tube**, snaking straight upward into the monastery's central masonry chimney pier."
      },
      {
        speaker: "klava",
        stage: {
          left: { char: "klava", mood: "Scheming Grin!", emote: "😏" }
        },
        text: "\"Hold on... I know the plumbing blueprints of every brick in this sharashka! That central chimney pier runs straight behind the cast-iron radiator in the **Second-Floor VIP Inspector's & NKVD Overseer's Suite**!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Diabolical Epiphany",
        text: "\"Old Father Lavrentiy installed a hidden confessional tube so 'heavenly warnings' could whisper directly into the guest bishop's bedroom. Ladies... whoever sleeps in that VIP suite upstairs is completely at the mercy of our subterranean acoustics.\""
      },
      {
        speaker: "darya",
        text: "\"Ha! First Cossack treasure, then bone-jazz, and now a secret ghost-telephone straight to the bosses' radiator! What's our play, Chief?\""
      }
    ],
    choicePrompt: "THE EXILES' VAULT — How do you celebrate and secure Father Lavrentiy's hidden treasury?",
    choices: [
      {
        label: "💪 Toast Darya's 300-kilo deadlift with 1898 linden honey-wine and wrap a Cossack silk sash around her wrist!",
        tag: "Darya +10💗 | Klava +4💗 | 312th Troops +8",
        effects: { affection: { darya: 10, klava: 4 }, battalion: 8 },
        next: "catacombs_ep_3_darya"
      },
      {
        label: "🎷 Dance a two-step in the hidden vault with Klava to her X-ray jazz while appraising the smuggling haul!",
        tag: "Klava +10💗 | Darya +4💗 | +10 Extra Rubles",
        effects: { affection: { klava: 10, darya: 4 }, rubles: 10 },
        next: "catacombs_ep_3_klava"
      },
      {
        label: "🎺 Fit a brass shutoff valve & ear-trumpet onto the secret NKVD radiator speaking-tube for counter-espionage!",
        tag: "Suspicion -8% | Darya +5💗 | Klava +5💗",
        effects: { suspicion: -8, affection: { darya: 5, klava: 5 } },
        next: "catacombs_ep_3_tube"
      }
    ]
  },

  catacombs_ep_3_darya: {
    bg: "catacombs",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "klava", mood: "Pouring Crimean Wine", emote: "🍷" },
          right: { char: "darya", mood: "Blushing Powerhouse!", emote: "😳" }
        },
        text: "Uncorking a thimble-glass of ruby 1898 Cahors sweetened with crystallized monastery honey, I lift an embroidered crimson Zaporozhian *karmazyn* silk ribbon from the coffer and tie it neatly around Darya's wrist like a champion's favor."
      },
      {
        speaker: "bolbochan",
        protagMood: "Sincere Admiration",
        text: "\"To Sergeant Darya Gromova—stronger than Ural limestone, and worthy of any Zaporozhian *kurin* in history. You didn't even chip a fingernail, Dasha.\""
      },
      {
        sfx: "heart",
        speaker: "darya",
        text: "\"A-aw, quit looking at me with those gentleman eyes, Petro, or I'll drop the next boulder on my own boot! ...Seriously though, nobody ever tied silk on these calloused wrists before. I'm never taking it off.\""
      },
      {
        speaker: "klava",
        text: "\"Save two jars of that linden honey for the girls, lovebirds! Let's lock the vault tight—our thirty rubles and Cossack chronicles are safe as houses!\""
      },
      {
        clearStage: true,
        text: "Darya effortlessly slides a lighter false flagstone screen into place so we can come and go at will, glowing brighter than all the gold leaf in Kyiv."
      }
    ],
    next: "week_after_quest"
  },

  catacombs_ep_3_klava: {
    bg: "catacombs",
    music: "jazz",
    lines: [
      {
        stage: {
          left: { char: "klava", mood: "Purring Dance Partner", emote: "💚" },
          right: { char: "darya", mood: "Cheering Beat!", emote: "👏" }
        },
        text: "Offering Klava a courtly Kyiv bow beside the spinning X-ray gramophone, I sweep Object-404's Chief Quartermaster into a brisk Odessa foxtrot between stacks of nineteenth-century honey amphorae while Darya claps time."
      },
      {
        sfx: "heart",
        speaker: "klava",
        text: "\"Ooh, light on his feet AND impeccable posture! Careful, Professor—take a smuggler dancing in a secret wine vault and a girl starts planning which Black Sea port we're sailing out of together~\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Smooth Foxtrot",
        text: "\"Provided the ship carries an espresso machine, Cossack archives, and plenty of hospital X-rays, Quartermaster Zaitseva, consider my ticket booked.\""
      },
      {
        speaker: "darya",
        text: "\"Ten extra rubles' worth of silver candle-holders tucked in my ammo pouch! Time to head topside before supper call!\""
      },
      {
        clearStage: true,
        text: "Pocketing forty rubles in total barter wealth and priceless Zaporozhian samizdat, we seal the sanctuary with our secret speaking-tube primed for mischief."
      }
    ],
    next: "week_after_quest"
  },

  catacombs_ep_3_tube: {
    bg: "catacombs",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "klava", mood: "Fitting Brass Valve", emote: "🔧" },
          right: { char: "darya", mood: "Listening on Horn", emote: "🎧" }
        },
        text: "Using the horn off the antique Pathé gramophone and a greased brass stopcock from Klava's coat pocket, we convert Father Lavrentiy's speaking-tube into a crystal-clear two-way eavesdropping and ghost-projection periscope."
      },
      {
        speaker: "darya",
        text: "\"Shh! Put your ear here—you can literally hear the radiator clanking in the VIP inspector's suite upstairs and Major Voronova muttering about requisitioned éclairs down the hall!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Spymaster Mustache",
        text: "\"Close the stopcock tight so no basement draft gives it away. The day Moscow sends an Academy parasite to snoop through our reactor logs... Father Lavrentiy will ride again.\""
      },
      {
        speaker: "klava",
        text: "\"Deliciously wicked, handsome. Thirty rubles in the bank, Cossack history saved, and a hotline to heaven's radiator!\""
      },
      {
        clearStage: true,
        text: "We slip back into the boiler corridor unseen, armed with the sharpest psychological weapon in the Urals."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // EPISODE 4: CHURCH CATACOMBS IV — HAUNTING ACADEMICIAN KRUTOV OUT OF HIS BOOTS
  // =========================================================================
  catacombs_ep_4: {
    bg: "catacombs",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Director of Spectral Ops",
        protagEmote: "💀",
        text: "Saturday night, 23:30 hours. Emergency intelligence from Klava's switchboard: Moscow Special Envoy **Academician Arkady Krutov** has locked himself inside the second-floor VIP Suite with three informant dossiers and a stolen carbon copy of `Bimba-1`'s moderator logs, planning to telegraph Beria at dawn!"
      },
      {
        stage: {
          left: { char: "marta", mood: "Mixing Ghost Fog!", emote: "🧪" },
          center: { char: "ostap", mood: "Warming Baritone", emote: "🎭" },
          right: { char: "klava", mood: "Rattling Chains!", emote: "⛓️" }
        },
        speaker: "bolbochan",
        text: "\"Comrades of the Subterranean Resistance, synchronize watches. Krutov is an arrogant Moscow careerist who plagiarizes jailed Kharkiv physicists by daylight—and sleeps with two nightlights on because his grandmother told him fortune-teller stories.\""
      },
      {
        speaker: "klava",
        text: "\"Plus he drank four glasses of stolen Armenian cognac after supper! I loosened the brass floor-vent collar directly behind his cast-iron radiator at nine o'clock~ Ready on chains and empty wine-jug banshee wind!\""
      },
      {
        speaker: "marta",
        text: "\"And behold my **Chemiluminescent Ectoplasm Nebulizer**! Cold ultrasonic mist infused with harmless fluorescein and wintergreen oil! Pumped up Father Lavrentiy's speaking-tube, it will ooze out of Krutov's baseboard glowing radioactive graveyard green!\""
      },
      {
        speaker: "ostap",
        text: "\"In nineteen twenty-nine at Kharkiv's *Berezil* Theatre, Les Kurbas himself praised my tragic bass-baritone. Tonight, Academician Krutov meets the combined wrath of Abbot Lavrentiy, Tsar Ivan's executioner, and Hetman Ivan Mazepa!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Baton Raised",
        protagEmote: "🎼",
        text: "\"Open the acoustic wind-flue dampers to D-minor. Marta, pump the green wintergreen fog. Klava, rattle forty pounds of anchor iron. Professor Ostap... *unleash the eighteenth century.*\""
      },
      {
        bg: "office",
        music: "crisis",
        clearStage: true,
        flash: "rgba(46, 213, 115, 0.55)",
        shake: true,
        stage: {
          center: { char: "krutov", mood: "Silk Pajama Schemer", emote: "🍷" }
        },
        text: "Two floors directly above in the VIP Suite—monitored crystal-clear through our auxiliary listening horn—Academician Krutov sits in purple silk-striped pajamas, gleefully underlining stolen equations in red pencil."
      },
      {
        speaker: "krutov",
        text: "\"Hehehe... once I wire Moscow that Bolbochan's phase-matrix looks suspiciously symmetrical, the Order of Lenin is mine, the Chief Designer flat is mine, and—eh? Why does my radiator smell like peppermint tombstones?!\""
      },
      {
        flash: "rgba(56, 217, 245, 0.7)",
        shake: true,
        text: "*SHHHHHH—CLANK-CLANK-CLANK!* Luminous emerald-blue vapor curls thickly from behind the hissing radiator pipes, creeping across Krutov's Persian rug while the limestone walls vibrate with our catacomb organ-moan!"
      },
      {
        speaker: "krutov",
        stage: {
          center: { char: "krutov", mood: "Hair Standing Up!", emote: "😨" }
        },
        text: "\"W-who's there?! Guards! Sentry! If this is a leaky steam valve, I'll have the plumber shot—*GAAAAH!*\""
      },
      {
        shake: true,
        speakerName: "Voice From Beyond the Grave",
        speakerTitle: "Ostap's Cathedral Bass via Bronze Tube",
        text: "\"*ARKAAAADY KRUUUUTOV... THIEF OF KHARKIV... PLAGIARIST OF THIRD-ORDER POLYNOMIALS... BEHOLD THE CURSE OF ABBOT LAVRENTIY AND HETMAN MAZEPA'S IRON SCEPTER!*\""
      },
      {
        speaker: "krutov",
        stage: {
          center: { char: "krutov", mood: "Ash-White Terror!", emote: "😱" }
        },
        text: "\"M-M-MAZEPA?! Inside the radiator?! Stay back! I'm a corresponding member of the Academy of Sciences—I don't believe in feudal phantoms!\""
      },
      {
        speakerName: "Voice From Beyond the Grave",
        speakerTitle: "Klava's Jug-Howl + Marta's Banshee Pipe",
        text: "\"*WOOOOOO-OOOOOH! WE SAW THEE COPY SHUBNIKOV'S CRYOGENIC GRAPHS IN NINETEEN THIRTY-EIGHT, ARKADY! EVEN TSAR IVAN'S BOILING CAULDRON BLUSHES AT THY SHAMELESSNESS!*\""
      },
      {
        speaker: "krutov",
        text: "\"H-HOW DO THE DEAD KNOW ABOUT MY CRYOGENIC GRAPHS?! NOBODY WAS IN THAT ARCHIVE ROOM! SPARE ME, SPIRIT—WHAT DO YOU WANT?!\""
      },
      {
        speakerName: "Voice From Beyond the Grave",
        speakerTitle: "Subterranean Echo + Rattling Chains",
        text: "\"*WHOEVER AUDITS THE SACRED BIMBA OF KYIV'S MUSTACHIOED SON SHALL HAVE HIS HAIR FALL OUT BY TUESDAY, HIS LIVER TURN TO TURNIP, AND HIS STOLEN EQUATIONS EXPOSED BEFORE STALIN HIMSELF! BURN THY WICKED NOTEBOOK OR PERISH!*\""
      },
      {
        music: "comedy",
        shake: true,
        effects: { suspicion: -15, rubles: 16 },
        text: "Letting out a falsetto shriek two octaves above the Bolshoi soprano section, Krutov hurls his entire folder of informant denunciations and stolen reactor notes **straight into his blazing porcelain stove**, leaps clean out of his fur-lined boots, and bolts barefoot down the icy corridor in striped silk pajamas!"
      },
      {
        speaker: "krutov",
        stage: {
          center: { char: "krutov", mood: "Barefoot Sprint!!", emote: "🏃" }
        },
        text: "\"MAMA! COMRADE MAJOR! THE RADIATOR IS COUNTER-REVOLUTIONARY! IT KNOWS ABOUT MY 1938 FOOTNOTES! SAVE ME!\""
      },
      {
        bg: "catacombs",
        clearStage: true,
        stage: {
          left: { char: "marta", mood: "Cackling Genius!", emote: "😈" },
          center: { char: "ostap", mood: "Taking a Theatre Bow", emote: "🎩" },
          right: { char: "klava", mood: "Wiping Laugh-Tears!", emote: "😂" }
        },
        text: "Down in the catacombs, all four of us have to bite our coat sleeves to keep our howling laughter from echoing back up the bronze pipe! Better yet, sixteen rubles in dropped Moscow bribery bills fluttered straight down the loosened floor-vent grate into Klava's apron!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Standing Ovation",
        text: "\"Bravo, Professor Ostap. Not since the Zaporozhians wrote their letter to the Turkish Sultan has an imperial bureaucrat been demolished with finer diction.\""
      },
      {
        speaker: "klava",
        text: "\"Did you hear those silk pajamas flapping down the hall?! He burned three weeks of NKVD informant snitch-sheets in ten seconds flat!\""
      },
      {
        speaker: "marta",
        text: "\"My fluorescein mist achieved total psychological criticality! Oh, Chief, let me add ONE final supernatural flourish before Major Voronova checks his room!\""
      },
      {
        speaker: "ostap",
        text: "\"Quickly, Petro—how shall we bring down the curtain on Act Four before we seal the vent?\""
      }
    ],
    choicePrompt: "CURTAIN CALL FOR THE PHANTOM — How do you cap off Krutov's supernatural meltdown?",
    choices: [
      {
        label: "⚡ Let Marta pump a scent-free static-charge burst up the vent so Krutov's abandoned boots spark blue when touched!",
        tag: "Marta +9💗 | Klava +4💗 | Suspicion -4%",
        effects: { affection: { marta: 9, klava: 4 }, suspicion: -4 },
        next: "catacombs_ep_4_marta"
      },
      {
        label: "⛓️ Have Klava swipe Krutov's stashed Moscow cognac via floor-hook while framing his 'drunken delirium'!",
        tag: "Klava +9💗 | Marta +4💗 | +12 Extra Rubles",
        effects: { affection: { klava: 9, marta: 4 }, rubles: 12 },
        next: "catacombs_ep_4_klava"
      },
      {
        label: "🎙️ Deliver one last booming Ukrainian proverb into the tube yourself so Krutov respects 'Mustache Karma' forever!",
        tag: "Marta +5💗 | Klava +5💗 | Dignity +12% | Samizdat +2",
        effects: { affection: { marta: 5, klava: 5 }, dignity: 12, samizdat: 2 },
        next: "catacombs_ep_4_bolbochan"
      }
    ]
  },

  catacombs_ep_4_marta: {
    bg: "catacombs",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "marta", mood: "Cranking Wimshurst!", emote: "⚡" },
          right: { char: "klava", mood: "Giggling Spotter", emote: "🤭" }
        },
        text: "Marta spins a hand-cranked electrostatic generator wired to the radiator copper line. Thirty seconds later, through the listening horn, we hear Krutov timidly tiptoe back with a broom—*ZAP!*—followed by a second operatic yodel and Major Voronova furiously ordering him to stop drinking radiator antifreeze!"
      },
      {
        sfx: "heart",
        speaker: "marta",
        text: "\"Bwahaha! Four kilovolts at zero amperage—completely harmless to flesh, utterly fatal to Moscow pomposity! Admit it, Chief, I am your finest mad-science lieutenant!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Awarding Invisible Medal",
        text: "\"Order of the Glowing Poltergeist, First Class, Frau Blitz. Now cap that pipe before we electrocute Valeria's samovar.\""
      },
      {
        clearStage: true,
        text: "By Sunday morning, NKVD suspicion has cratered by nineteen percent, Krutov refuses to come within ten meters of `Bimba-1` after dark, and our secret Phase-Key remains untouchable."
      }
    ],
    next: "week_after_quest"
  },

  catacombs_ep_4_klava: {
    bg: "catacombs",
    music: "jazz",
    lines: [
      {
        stage: {
          left: { char: "marta", mood: "Admiring Precision", emote: "👏" },
          right: { char: "klava", mood: "Winking Bandit", emote: "🍾" }
        },
        text: "With surgical Odessa dexterity, Klava threads a telescoping brass wire-hook through the floor register, snagging Krutov's half-empty bottle of Five-Star Yerevan Cognac and leaving an empty medicinal ether vial in its place."
      },
      {
        sfx: "heart",
        speaker: "klava",
        text: "\"When Valeria inspects the crime scene, all she'll find is burned paper, missing cognac, and a pajama-clad Academician babbling about Hetman Mazepa! Plus twelve extra rubles from selling his cognac corked to the town surgeon~\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Clinking Tin Cups",
        text: "\"Not before the subterranean theatre troupe takes a founder's sip, Quartermaster. To Les Kurbas, Abbot Lavrentiy, and empty informant files!\""
      },
      {
        clearStage: true,
        text: "Sealing the vent seamlessly behind the radiator, we toast our resounding counter-intelligence triumph in the warm glow of the crypt."
      }
    ],
    next: "week_after_quest"
  },

  catacombs_ep_4_bolbochan: {
    bg: "catacombs",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "marta", mood: "Stifling Giggles", emote: "🤭" },
          center: { char: "ostap", mood: "Proud Coach", emote: "📜" },
          right: { char: "klava", mood: "Thumbs Up!", emote: "👍" }
        },
        text: "Leaning into the bronze horn just as Krutov peeks back through his keyhole, I pitch my voice three octaves down into resonant tomb-echo:"
      },
      {
        speaker: "bolbochan",
        protagMood: "Voice of Doom",
        text: "\"*AND TOUCH NOT THE MUSTACHE OF DR. BOLBOCHAN, LEST THY EYEBROWS MIGRATE TO SIBERIA WITHOUT THEE... AMEN.*\""
      },
      {
        speaker: "ostap",
        text: "\"Magnificent diction! We just heard his suitcase latch snap—he's sleeping on a cot in the guardhouse until Wednesday! And I transcribed our entire mock-anathema into two fresh samizdat satire pamphlets!\""
      },
      {
        clearStage: true,
        text: "Screw-capping Father Lavrentiy's speaking-tube and airing out the wintergreen fog, we ascend into the night with NKVD suspicion in tatters and our dignity soaring."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // EPISODE 5: BANYA WITH THE BOYS I — COSSACK STEAM, BIRCH VENIKI & SALO
  // =========================================================================
  banya_boys_1: {
    bg: "banya",
    music: "comedy",
    clearStage: true,
    note: "dnipro_blackcoats",
    lines: [
      {
        protagMood: "Saturday Parilka Mode",
        protagEmote: "🧖‍♂️",
        text: "Saturday night, 20:00 hours. Six days of heavy-water differential equations, Geiger counters, and NKVD glare melt away at the heavy cedar threshold of Zarechny-404's garrison *banya*."
      },
      {
        cg: "cg_banya_boys",
        item: "venik",
        flash: "rgba(255, 220, 175, 0.65)",
        shake: true,
        text: "*FSHHHHHH!* Starshina Taras Chumak hurls a full brass ladle of birch-infused water onto two tons of cherry-red Ural river peridotite boulders—unleashing a roaring, fragrant **105°C wall of silver-birch steam** across the tiered cedar benches!"
      },
      {
        speaker: "taras",
        text: "\"*OOOH-KHA!* Now THAT is proper Poltava artillery weather, brothers! Breathe through your mustache, Petro—let the birch oil cook every atom of prison damp right out of your ribs!\""
      },
      {
        speaker: "ostap",
        text: "\"*‘Еней був парубок моторний, і хлопець хоть куди козак!’* By Kotliarevsky's ghost, Taras, another half-ladle and we shall achieve direct thermodynamic ascension without needing Petro's cyclotron!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "105°C Stoic",
        protagEmote: "♨️",
        text: "\"Nonsense, Professor Ostap. At a hundred and five Celsius with forty percent relative vapor pressure, human skin enters blissful vasodilatory equilibrium—provided one wears a felt cap so one's cerebral cortex doesn't poach like an egg.\""
      },
      {
        shake: true,
        speaker: "taras",
        text: "\"Enough lectures—turn over on your belly, Chief Designer! A Ukrainian *banya* without soaked silver-birch *veniki* is just sitting in hot soup! *WHACK! THWACK! SWISH-WHACK!*\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Thrashed With Honor",
        text: "\"*Hngh!* Impressive kinetic follow-through, Starshina! Have you considered applying that wrist-snap to Academician Krutov's ears?\""
      },
      {
        speaker: "taras",
        text: "\"Ha! My grandmother in Myrhorod swung birch switches twice as hard whenever we raided the plum orchard! Your turn on Prof. Ostap's shoulders—get his circulation humming like nineteen-twenty-eight!\""
      },
      {
        text: "Through swirling clouds of fragrant birch-leaf vapor, the three of us—a Kyiv physicist, a Kharkiv *Slovo* poet, and a scarred Poltava infantry Starshina—thrash away six months of barbed wire, grief, and Siberian frost until our skin glows crimson as forge iron."
      },
      {
        speaker: "ostap",
        text: "\"Gentlemen... the thermometer just passed one hundred and ten! Sound the Cossack charge for the snowbank!\""
      },
      {
        cg: null,
        bg: "courtyard",
        flash: "rgba(220, 240, 255, 0.85)",
        shake: true,
        text: "Throwing open the heavy timber exterior door, we bolt steaming like three locomotives straight into the moonlit monastery snowdrift at minus twenty-two degrees—*CRUNCH-WHOOSH!*—diving chest-deep into powdery Ural snow while roaring laughter echoes off the bell tower!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Sub-Zero Euphoria!",
        text: "\"*HAAA!* Leidenfrost vapor-layer achieved! For three glorious seconds, minus twenty-two feels warmer than Yalta in August!\""
      },
      {
        bg: "banya",
        stage: {
          left: { char: "taras", mood: "Steaming & Grinning", emote: "🧖‍♂️" },
          right: { char: "ostap", mood: "Reborn Scholar!", emote: "✨" }
        },
        speaker: "taras",
        text: "\"*BRRRR-HAHAHA!* Every nerve in my old Dnipro shrapnel leg feels twenty years younger! Quick, back into the warm cedar *predbannik* before our eyebrows turn into icicles!\""
      },
      {
        speaker: "ostap",
        stage: {
          right: { char: "ostap", mood: "Scientific Awe", emote: "🧐" }
        },
        text: "\"Wait one moment. Taras, look closely at Petro's upper lip. Hundred-and-ten-degree saturated birch steam, a minus-twenty snowbank plunge, and a linen towel rubdown...\""
      },
      {
        speaker: "ostap",
        effects: { dignity: 10 },
        text: "\"...and Dr. Bolbochan's mustache has retained **one hundred percent geometric symmetry**! Not a single bristle out of alignment! What do you wax that thing with—enriched uranium?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Immaculate Bristles",
        protagEmote: "〰️",
        text: "\"Pure Carpathian beeswax and ancestral Kyiv willpower, Ostap. An officer's mustache never retreats.\""
      },
      {
        item: "salo",
        effects: { battalion: 18, rubles: 15 },
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: "Unwrapping Sacred Parcel", emote: "🥓" }
        },
        text: "\"A toast to unbreakable bristles, then! Look what a Poltava corporal's mother smuggled through field-post in an ammo crate—four-finger-thick, snow-white **home-cured Ukrainian salo**, rubbed with coarse Artemivsk salt, cracked black pepper, and fresh garlic cloves!\""
      },
      {
        text: "On a clean pine board between foaming wooden mugs of icy fermented bread *kvass*, Chumak slices translucent, melt-on-the-tongue ribbons of prime Poltava *salo* atop dark caraway rye bread, flanked by crisp green scallions and pickled cucumbers."
      },
      {
        speaker: "bolbochan",
        protagMood: "Heaven on Rye Bread",
        protagEmote: "🤤",
        text: "\"Good Lord... one bite of real Poltava garlic *salo* on dark rye after a birch *banya* violates at least four grim laws of Gulag scarcity. Taras, your battalion just won my undying fealty.\""
      },
      {
        speaker: "ostap",
        text: "\"Pink streak of smoked meat right down the center, soft as butter on black bread... I am writing an ode to that corporal's mother tonight!\""
      },
      {
        speaker: "taras",
        item: null,
        text: "\"Plus the boys in Third Platoon pooled fifteen rubles from winning the regimental skittles match so our Kyiv Professor can take a pretty lady out for Sunday ice cream tomorrow! Eat up, brothers—nobody listens behind two feet of cedar steam!\""
      },
      {
        speaker: "ostap",
        text: "\"My heart hasn't felt this light since springtime on Sumska Street in Kharkiv. How shall we crown the evening, Petro?\""
      }
    ],
    choicePrompt: "BANYA WITH THE BOYS — How do you cap off Saturday night around the cedar bench?",
    choices: [
      {
        label: "🌿 Challenge Starshina Chumak to a legendary Round Two top-bench Cossack steam endurance contest!",
        tag: "312th Troops +8 | Dignity +8% | +5 Rubles",
        effects: { battalion: 8, dignity: 8, rubles: 5 },
        next: "banya_boys_1_steam"
      },
      {
        label: "📕 Raise cold bread kvass with Ostap & Taras in a quiet brotherhood oath to Kyiv, Kharkiv & Poltava!",
        tag: "Samizdat +2 | 312th Troops +6 | Suspicion -4%",
        effects: { samizdat: 2, battalion: 6, suspicion: -4 },
        next: "banya_boys_1_oath"
      },
      {
        label: "🪒 Teach the boys your physics-grade birch-oil liniment for Chumak's war-wounded knee & aching riflemen!",
        tag: "312th Troops +10 | Bimba +3%",
        effects: { battalion: 10, bimba: 3 },
        next: "banya_boys_1_liniment"
      }
    ]
  },

  banya_boys_1_steam: {
    bg: "banya",
    music: "comedy",
    lines: [
      {
        cg: "cg_banya_boys",
        shake: true,
        text: "Marching shoulder-to-shoulder back into the roaring *parilka*, Taras and I climb straight to the ceiling bench while Ostap referees from below with a stopwatch and two ladles of mint-infused water!"
      },
      {
        speaker: "taras",
        text: "\"Twelve minutes at a hundred and twelve degrees without blinking! By St. Michael's golden domes, Petro, you've got cast-iron lungs under that scholar's ribcage!\""
      },
      {
        cg: null,
        stage: {
          left: { char: "taras", mood: "Respectful Handshake", emote: "🤝" },
          right: { char: "ostap", mood: "Pouring Kvass", emote: "🍺" }
        },
        speaker: "bolbochan",
        protagMood: "Forged in Cedar Steam",
        text: "\"Call it a draw between Kyiv and Poltava, Starshina—before we melt the solder out of Ostap's pocket-watch.\""
      },
      {
        speaker: "taras",
        text: "\"Deal! Here's five extra rubles off my side-bet—tell the 312th anytime you need three hundred bayonets behind that mustache!\""
      },
      {
        clearStage: true,
        text: "Stepping out into the crisp starlit Ural night smelling of silver birch, clean pine soap, and garlic *salo*, we head back to quarters ready to conquer Sunday."
      }
    ],
    next: "week_after_quest"
  },

  banya_boys_1_oath: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "taras", mood: "Solemn Veteran", emote: "🕯️" },
          right: { char: "ostap", mood: "Reciting Quietly", emote: "📜" }
        },
        text: "As embers glow orange behind the iron stove grate, we clink three wooden mugs of dark *kvass* softly together—for the Chornosvytnyky lads left on the Dnipro banks, the poets of Kharkiv's *Slovo* House, and Petro's mother and exiled father."
      },
      {
        speaker: "ostap",
        text: "\"*‘І на оновленій землі врага не буде, супостата...’* As long as three Ukrainians share bread, *salo*, and memory, no empire on earth owns tomorrow.\""
      },
      {
        speaker: "taras",
        text: "\"Amen to that, Professor. My sentries just erased tonight's bathhouse logbook—far as the NKVD knows, we were inspecting boiler rivets.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Brotherhood",
        text: "\"To walking down Khreshchatyk under chestnut blossoms as free men, brothers.\""
      },
      {
        clearStage: true,
        text: "Refreshed in body and unbreakable in spirit, we part ways in the snowy courtyard with pockets full of Sunday coupons."
      }
    ],
    next: "week_after_quest"
  },

  banya_boys_1_liniment: {
    bg: "banya",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "taras", mood: "Testing Knee!", emote: "😮" },
          right: { char: "ostap", mood: "Stirring Birch Balm", emote: "🌿" }
        },
        text: "Steeping crushed silver-birch buds, pine resin, and a pinch of camphor in warm tallow beside the stove stones, I show Taras how deep thermal vasodilation lets the balm soothe old shrapnel scar tissue."
      },
      {
        speaker: "taras",
        text: "\"Well salt my boots... look at that, Ostap! First time since the Bukryn crossing I've squatted without my left knee clicking like a rusty bolt! Wait till the wounded vets in Second Company try this!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Applied Biophysics",
        text: "\"Old Volhynian forester recipe plus basic diffusion kinetics, Starshina. Keep the jar warm inside your sheepskin coat.\""
      },
      {
        clearStage: true,
        text: "With the entire 312th Guard Battalion singing the Chief Physicist's praises—and fifteen fresh rubles jingling in my coat—Saturday night ends in triumph."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // EPISODE 6: BANYA SCHEDULE MASHUP I — BROKEN CLOCK & FOG OF WAR!
  // =========================================================================
  banya_mashup_1: {
    bg: "banya",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Solitary Steam Bliss",
        protagEmote: "♨️",
        text: "Saturday evening, 19:05 hours. According to the freshly painted brass schedule clock Klava hung outside the east bathhouse corridor, **19:00–20:00** is strictly reserved for *'Chief Specialists (Male — Solitary Decompression)'*."
      },
      {
        text: "What I do NOT yet know is that Klava scavenged the clock's planetary gearset from a jammed torpedo timer—causing the dial face on the *west* officers' corridor to simultaneously display **19:00–20:00: Senior Female Garrison Officers Only**."
      },
      {
        speaker: "bolbochan",
        protagMood: "Towel-Wrapped Serenity",
        text: "\"Ah... absolute silence, ninety-five-degree cedar steam, and a wall of white birch fog so thick I cannot even see my own knees. Finally, an hour where nobody yells about critical mass or arrest warrants.\""
      },
      {
        text: "Sitting peacefully on the lower cedar bench with a sturdy linen bath-sheet knotted securely around my waist, I close my eyes and carefully comb steam condensation from my mustache—when the west *parilka* door creaks open across the impenetrable milk-white cloud."
      },
      {
        speaker: "valeria",
        text: "\"—and I am telling you, Sergeant Gromova, you cannot requisition six bars of officers' linden-blossom soap just because you wash twice after weightlifting! One bar per month is regulation!\""
      },
      {
        speaker: "darya",
        text: "\"Aw, have a heart, Comrade Major! That gray laundry brick they issue enlisted guards smells like boiled axle-grease! Besides, nobody's in here—unwind your braids and relax before you sprout a wrinkle at twenty-six!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "FROZEN STATUE!!",
        protagEmote: "❗",
        text: "*...Wait. Those voices are not Starshina Chumak. Those voices are two meters in front of me inside this exact steam cloud—and one of them carries a Nagant revolver even in her sleep.*"
      },
      {
        speaker: "valeria",
        text: "\"I do NOT sprout wrinkles! *Sigh...* fine, take half the lavender bar, Dasha. Pass me that wooden ladle—at least in the women's bathhouse a State Security Major doesn't have to stare at Bolbochan's infuriatingly smug mustache—\""
      },
      {
        music: "crisis",
        flash: "rgba(255, 255, 255, 0.85)",
        shake: true,
        text: "At that exact instant, an icy draft sucks down the stove chimney flue—parting the dense white steam curtain right down the middle like the Red Sea for **two catastrophic seconds**!"
      },
      {
        cg: "cg_banya_mashup",
        clearStage: true,
        text: "Two meters away stand Major Valeria Voronova—golden twin braids unpinned over a thick white bathrobe, clutching a wooden wash-bucket—and Sergeant Darya Gromova wrapped in a linen bath-sheet, blinking in shock as I freeze in my felt banya hat holding a green birch venik."
      },
      {
        speaker: "bolbochan",
        protagMood: "Polite Nod of Doom",
        text: "\"...Good evening, Citizen Major. Sergeant. Lovely humidity we're having.\""
      },
      {
        cg: null,
        shake: true,
        sfx: "heart",
        stage: {
          left: { char: "valeria", mood: "INCANDESCENT SIREN!!", emote: "🍅" },
          right: { char: "darya", mood: "Short-Circuiting!!", emote: "💥" }
        },
        speaker: "valeria",
        text: "\"*KYAAAAAAAAAAAAH!! PERVERT! SABOTEUR! SPY IN THE PARILKA! ARTICLE FIFTY-EIGHT DASH INFINITY!!*\""
      },
      {
        music: "comedy",
        shake: true,
        text: "*WHOOSH—THUD!* Before the second wooden wash-bucket even leaves Valeria's hand, I execute an instantaneous **180-degree military heel-pivot**, plant my nose three centimeters from the cedar log wall, clamp both eyelids shut, and roar **Maxwell's Equations in differential Ukrainian form** to certify total optical non-compliance!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Facing Cedar Wall Blindly!",
        protagEmote: "🙈",
        text: "\"ROTATION OF ELECTRIC FIELD VECTOR EQUALS NEGATIVE PARTIAL DERIVATIVE OF MAGNETIC FLUX! MY EYES ARE SEALED TIGHTER THAN THE KREMLIN GOLD VAULT! CHECK THE EAST CORRIDOR SCHEDULE CLOCK!\""
      },
      {
        speaker: "darya",
        stage: {
          right: { char: "darya", mood: "Wait... He Saw Me?!", emote: "😳" }
        },
        text: "\"Hold your bucket-fire, Major—I'll suplex the intruder—wait. Wait a second! That's *Petro*! Petro saw me without my tunic?! Are my shoulders too broad in a towel?! *GAH!* Where did my spare shoulder-towel drop?!\""
      },
      {
        speaker: "valeria",
        stage: {
          left: { char: "valeria", mood: "Throwing Birch Veniki!", emote: "💢" }
        },
        text: "\"WHY ARE YOU WORRYING ABOUT YOUR SHOULDERS, SERGEANT?! THROW BIRCH BRANCHES AT HIM! *SWISH! THWACK!* DO NOT TURN AROUND BY HALF A RADIAN, BOLBOCHAN, OR I WILL SHOOT YOU WITH THIS SOAP!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Heroic Blind Chivalry",
        text: "\"Ow—excellent birch grouping on my shoulder blades, Valeria—and Sergeant Gromova, keeping my eyes strictly welded shut, my left foot just touched a dry linen towel beside the bench. Reaching blindly backward over my right shoulder... *now.*\""
      },
      {
        sfx: "heart",
        stage: {
          right: { char: "darya", mood: "Steaming Red Mess!", emote: "💓" }
        },
        text: "Without turning a single millimeter from the cedar knots in front of my nose, I hold the fluffy dry towel behind my back until Darya's trembling fingers snatch it through the returning fog."
      },
      {
        speaker: "darya",
        text: "\"H-he really didn't peek... not even half a squint... oh man, Major, why is that ten times more flustering than if we just fistfought?!\""
      },
      {
        speaker: "valeria",
        stage: {
          left: { char: "valeria", mood: "Steam-Cooked Tsundere", emote: "😳" }
        },
        text: "\"S-SHUT UP, GROMOVA! Wait—I just peeked out the east transom and Klava's stupid brass clock REALLY DOES say Men's Specialist Hour on his side! *Klavdiya Zaitseva is dead meat!*\""
      },
      {
        speaker: "bolbochan",
        effects: { rubles: 12, dignity: 8 },
        text: "\"Now that my legal innocence is established—and thick fog has mercifully refilled the room—I remain facing North-by-Cedar-Wall awaiting your tactical evacuation orders, ladies. Incidentally, Klava left twelve rubles in the soap dish as 'pre-paid apology insurance.'\""
      }
    ],
    choicePrompt: "FOG OF WAR IN THE BANYA — Eyes shut tight, nose to the cedar wall: how do you resolve the standoff?",
    choices: [
      {
        label: "🛡️ Catch a wobbling hot-water bucket off the high shelf blindly by sound before it splashes Valeria!",
        tag: "Valeria +10💗 | Darya +4💗 | Suspicion -4%",
        effects: { affection: { valeria: 10, darya: 4 }, suspicion: -4 },
        next: "banya_mashup_1_valeria"
      },
      {
        label: "💪 Sincerely assure Darya (still facing the wall!) that an athletic silhouette looks like classical Greek marble, never 'too broad'!",
        tag: "Darya +10💗 | Valeria +4💗 | Dignity +6%",
        effects: { affection: { darya: 10, valeria: 4 }, dignity: 6 },
        next: "banya_mashup_1_darya"
      },
      {
        label: "🎩 Execute a textbook blindfolded moonwalk out the east door while humming a truce waltz so both ladies keep the parilka!",
        tag: "Valeria +7💗 | Darya +7💗 | +6 Rubles",
        effects: { affection: { valeria: 7, darya: 7 }, rubles: 6 },
        next: "banya_mashup_1_retreat"
      }
    ]
  },

  banya_mashup_1_valeria: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "valeria", mood: "Heart Pounding!", emote: "💓" },
          right: { char: "darya", mood: "Impressed Whistle", emote: "😮" }
        },
        text: "Hearing a wet wooden bucket scrape toward the edge of the top shelf right above Valeria's gasp, I shoot one arm straight up through the steam—catching the sloshing oak rim by pure acoustic triangulation without opening an eyelid!"
      },
      {
        sfx: "heart",
        speaker: "valeria",
        text: "\"Y-you caught that by ear?! ...Don't think heroic reflexes excuse you from forgetting every cubic millimeter of the last three minutes, Petro! Now count to fifty facing that wall while we retreat to the dressing room!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Counting in Ukrainian",
        text: "\"*Одинадцять, дванадцять...* Take the whole linden soap bar with my compliments, Valeria. Unpinned hair suits you—theoretically speaking, of course.\""
      },
      {
        speaker: "valeria",
        text: "\"*FIFTY THOUSAND YEARS IN KOLYMA!* ...T-thank you for catching the bucket, idiot!\""
      },
      {
        clearStage: true,
        text: "By the time I reach fifty, only the sweet scent of lavender soap, two flustered sets of footsteps, and twelve apology rubles remain in the steam."
      }
    ],
    next: "week_after_quest"
  },

  banya_mashup_1_darya: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "valeria", mood: "Rolling Flushed Eyes", emote: "😳" },
          right: { char: "darya", mood: "Melting Tomboy!", emote: "💖" }
        },
        speaker: "bolbochan",
        protagMood: "Eyes Shut, Truth Spoken",
        text: "\"For the record, Sergeant Gromova—speaking strictly from a half-second peripheral impression before I pivoted—sculptors in Athens spent centuries chiseling marble to capture poise and shoulders half as striking as yours.\""
      },
      {
        sfx: "heart",
        speaker: "darya",
        text: "\"*Guh...* Major, carry me out of here, my knees just turned into boiled vermicelli! P-Petro, if you say stuff like that in hundred-degree steam, a girl's heart is gonna detonate before `Bimba-1` does!\""
      },
      {
        speaker: "valeria",
        text: "\"Out! Both of us out the west door before he starts reciting Pushkin to the cedar planks! And Bolbochan—NOT A WORD OF THIS AT MONDAY ROLL CALL!\""
      },
      {
        clearStage: true,
        text: "Left peacefully in command of the steam room with intact honor and a blushing bodyguard, I finish my Saturday soak like a king."
      }
    ],
    next: "week_after_quest"
  },

  banya_mashup_1_retreat: {
    bg: "banya",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "valeria", mood: "Stunned Respect", emote: "😳" },
          right: { char: "darya", mood: "Stifling Snort!", emote: "🤭" }
        },
        text: "Tying my spare towel securely across my eyes like a Cossack blindfold challenge, I bow toward the cedar wall, grab my bathrobe off the east peg by touch, and glide backward out the exit without grazing a single bench!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Blindfolded Aristocrat",
        text: "\"The *parilka* is unconditionally yours, ladies. Enjoy the birch steam—I shall go confiscate six extra rubles from Klava's screwdriver fund.\""
      },
      {
        sfx: "heart",
        speaker: "darya",
        text: "\"...Okay, Major, admit it. Walking backwards blindfolded through wet bathhouse benches without tripping once is the coolest thing any man in the Urals ever pulled off.\""
      },
      {
        speaker: "valeria",
        text: "\"...Shut up and pass the lavender soap, Dasha. My face is still on fire.\""
      },
      {
        clearStage: true,
        text: "Stepping safely into the east dressing room, I lock Klava's cursed clock on 'OCCUPIED' and head home with spotless Kyivan chivalry."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // EPISODE 7: BANYA WITH THE BOYS II — STEAMING MOSCOW BUREAUCRATS INTO SUBMISSION
  // =========================================================================
  banya_boys_2: {
    bg: "banya",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Hospitality Trap Armed",
        protagEmote: "🧖‍♂️",
        text: "Saturday night, 20:30 hours. Just as Starshina Chumak, Prof. Ostap, and I settle in for our sacred weekend *parilka*, the bathhouse door bangs open—admitting **Academician Arkady Krutov** in an embroidered Moscow silk bathrobe and monogrammed slippers."
      },
      {
        stage: {
          left: { char: "taras", mood: "Deadpan Side-Eye", emote: "😒" },
          center: { char: "krutov", mood: "Insufferable Snob", emote: "🦚" },
          right: { char: "ostap", mood: "Polite Trap-Smile", emote: "😌" }
        },
        speaker: "krutov",
        text: "\"Hmph! Call this lukewarm rural shed a bathhouse? At the VIP Sanduny Baths in Moscow, People's Commissars and Academy laureates take *real* Russian steam—far beyond what delicate provincial Ukrainian stomachs can endure!\""
      },
      {
        text: "Across the cedar room, three pairs of Ukrainian eyes—Poltava, Kyiv, and Kharkiv—lock in one microsecond of telepathic ancestral consensus. *Nobody insults Ukrainian steam endurance and walks out on two legs.*"
      },
      {
        speaker: "bolbochan",
        protagMood: "Velvet Spider",
        protagEmote: "🎩",
        text: "\"How humbling to host a titan of Sanduny thermodynamics, Comrade Academician! Naturally, the floor benches are for mere provincials like us—whereas the **Fourth Tier Ceiling Throne** directly above the stove stones is reserved strictly for Moscow genius.\""
      },
      {
        speaker: "ostap",
        text: "\"Oh, Petro, surely we shouldn't let Comrade Krutov climb all the way up there? Only old Zaporozhian iron-workers survived the Fourth Tier—\""
      },
      {
        speaker: "krutov",
        stage: {
          center: { char: "krutov", mood: "Puffed-Up Ego!", emote: "😤" }
        },
        text: "\"Ha! Out of my way, old man! Watch how a capital-city Academician commands heat! Pour whatever lukewarm puddle you've got on those pebbles!\""
      },
      {
        cg: "cg_banya_boys",
        text: "Stripping off his silk robe, Krutov struts pompously up to the highest cedar plank six inches below the vaulted ceiling—while down by the cast-iron furnace door, Starshina Chumak quietly swaps the water bucket for his **Special Poltava Artillery Brew**: fermented rye *kvass* infused with eucalyptus oil, mint, and a wicked pinch of grated horseradish root."
      },
      {
        speaker: "taras",
        text: "\"Hold onto your felt caps, boys... Stove stones at six hundred degrees. Vent damper closed. *FIRE BATTALION SALVO ONE, TWO, AND THREE!*\""
      },
      {
        flash: "rgba(255, 165, 80, 0.8)",
        shake: true,
        text: "*KRA-FSHHHHHHHHHHH!!* Three massive brass ladles vaporize instantaneously on white-hot Ural boulders! An invisible, roaring **118°C tsunami of eucalyptus-kvass superheated steam** rockets straight to the ceiling—right into Academician Krutov's nostrils!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Sipping Imaginary Tea",
        text: "\"Mmm. Refreshing crisp May morning on Trukhaniv Island. Pass the birch switch, Ostap—my left shoulder feels slightly cool.\""
      },
      {
        speaker: "ostap",
        text: "\"Delightfully mild, Petro! Reminds me of a gentle sea breeze at Yalta! How is the view up in Moscow, Comrade Academician?\""
      },
      {
        shake: true,
        speaker: "krutov",
        text: "\"*GACK—WHEEZE—MY EYEBALLS ARE BOILING!* W-WHAT DID YOU POUR ON THOSE ROCKS—LIQUID PLUTONIUM?! OPEN THE DAMPER! MY MOUSTACHE HAIR IS CURLING BACKWARDS!\""
      },
      {
        speaker: "taras",
        text: "\"Lukewarm puddle?! Goodness me, Comrade Envoy, we haven't even poured the *second* bucket for the warm-up round! *FSHHHHHHH!*\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Academic Inquiry",
        text: "\"Care to discuss your stolen 1938 Kharkiv low-temperature equations while we warm the stones to a hundred and twenty-five, Arkady?\""
      },
      {
        cg: null,
        music: "crisis",
        shake: true,
        stage: {
          center: { char: "krutov", mood: "BOILED LOBSTER!!", emote: "🦞" }
        },
        speaker: "krutov",
        text: "\"*MERCY! UNCLE! I CONFESS—SANDUNY ONLY GOES TO EIGHTY DEGREES! LET ME OUTTA HEEEEEEERE!*\""
      },
      {
        bg: "courtyard",
        music: "comedy",
        flash: "rgba(225, 242, 255, 0.85)",
        shake: true,
        clearStage: true,
        effects: { suspicion: -12, battalion: 15, rubles: 18 },
        text: "Turning the exact fluorescent scarlet of a May Day banner, Krutov scrambles down the cedar tiers on all fours, bursts straight through both bathhouse doors without a stitch of silk, and **dives headfirst like an ostrich into a four-foot snowbank** right in front of cheering 312th Battalion sentries!"
      },
      {
        bg: "banya",
        item: "salo",
        stage: {
          left: { char: "taras", mood: "Howling With Laughter!", emote: "😂" },
          right: { char: "ostap", mood: "Slicing Rye Bread", emote: "🍞" }
        },
        speaker: "taras",
        text: "\"*BWAHAHAHA!* Look out the frosted window—only two pale Moscow ankles kicking out of the snowdrift! And my boys won eighteen rubles betting he wouldn't last ninety seconds on Tier Four!\""
      },
      {
        speaker: "ostap",
        text: "\"Even better—he abandoned his monogrammed leather briefcase in the locker room, and his Monday 'surprise thermocouple inspection' warrant just steamed itself into illegible papier-mâché!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Triumphant Host",
        protagEmote: "🥓",
        text: "\"Never bring a Sanduny bathrobe to a Cossack *parilka*. Slice that peppered Poltava *salo* extra thick tonight, gentlemen—victory demands garlic.\""
      },
      {
        speaker: "taras",
        text: "\"Clink mugs, brothers—nothing washes down garlic *salo* like icy rye *kvass* and Moscow tears!\""
      },
      {
        item: null,
        text: "Through the cracked window, a muffled, shivering whimper floats in from the snowbank begging someone to toss out his trousers."
      },
      {
        speaker: "taras",
        text: "\"What's the verdict, Chief Designer—how generously do we treat our steamed Moscow lobster?\""
      }
    ],
    choicePrompt: "THE BOILED ACADEMICIAN — Krutov is shivering in a snowbank begging for his silk robe! What's your move?",
    choices: [
      {
        label: "📝 Have Krutov sign a damp 'Satisfactory Safety Waiver' canceling two weeks of lab snooping in exchange for dry socks!",
        tag: "Suspicion -6% | Bimba +4% | Dignity +8%",
        effects: { suspicion: -6, bimba: 4, dignity: 8 },
        next: "banya_boys_2_waiver"
      },
      {
        label: "🥓 Toss him his silk robe plus a slice of garlic salo on rye so he admits Ukrainian hospitality is undefeated!",
        tag: "312th Troops +8 | +8 Extra Rubles | Dignity +6%",
        effects: { battalion: 8, rubles: 8, dignity: 6 },
        next: "banya_boys_2_hospitality"
      },
      {
        label: "📜 Help Prof. Ostap immortalize 'The Ballad of the Boiled Academician' in underground barracks verse!",
        tag: "Samizdat +3 | 312th Troops +6 | Suspicion -3%",
        effects: { samizdat: 3, battalion: 6, suspicion: -3 },
        next: "banya_boys_2_ballad"
      }
    ]
  },

  banya_boys_2_waiver: {
    bg: "banya",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "taras", mood: "Holding Clipboard", emote: "📋" },
          center: { char: "krutov", mood: "Wrapped in Blanket", emote: "🥶" },
          right: { char: "ostap", mood: "Witnessing Signature", emote: "✒️" }
        },
        text: "Ushering a chattering, blanket-wrapped Krutov just inside the vestibule, I hand him an indelible pencil and a two-week 'Zero Anomalies Observed' clearance certificate alongside dry wool garrison socks."
      },
      {
        speaker: "krutov",
        text: "\"G-give me the pencil! Fine! Signed! You people aren't physicists, you're fire-breathing salamanders! Keep your cursed monastery steam away from me!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Stamped & Filed",
        text: "\"Pleasure doing thermodynamics with you, Comrade Envoy. Same time next Saturday?\""
      },
      {
        clearStage: true,
        text: "Krutov bolts back to town clutching his wool socks, leaving `Bimba-1` blessedly un-inspected and NKVD suspicion down eighteen percent."
      }
    ],
    next: "week_after_quest"
  },

  banya_boys_2_hospitality: {
    bg: "banya",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "taras", mood: "Magnanimous Victor", emote: "🍺" },
          right: { char: "ostap", mood: "Chuckling", emote: "😄" }
        },
        text: "Stepping onto the snowy porch, I drape Krutov's warmed silk bathrobe over his trembling shoulders and hand him a mug of sweet tea with thick garlic *salo* on dark rye."
      },
      {
        speaker: "bolbochan",
        protagMood: "Kyivan Magnanimity",
        text: "\"Eat before your teeth chatter loose, Arkady. Cossacks steam blowhards half to death—and then feed guests so nobody freezes.\""
      },
      {
        speaker: "taras",
        text: "\"Ha! He gobbled that Poltava *salo* down in two bites, muttered 'provincial sorcery,' and left eight rubles on the bench out of sheer embarrassment!\""
      },
      {
        clearStage: true,
        text: "Returning inside to finish our *kvass* in triumphant peace, the 312th Battalion toasts their undefeated Chief Designer until midnight."
      }
    ],
    next: "week_after_quest"
  },

  banya_boys_2_ballad: {
    bg: "banya",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "taras", mood: "Slapping Knee!", emote: "🤣" },
          right: { char: "ostap", mood: "Scribbling Couplets!", emote: "✍️" }
        },
        text: "After tossing Krutov's robe out the transom so he can waddle back to his hotel in peace, Ostap pulls out cigarette paper and composes twelve razor-sharp mock-heroic stanzas modeled on Rudansky's *Spivomovky*."
      },
      {
        speaker: "ostap",
        text: "\"*'To Tier Number Four climbed the Peacock of Moscow / And dived out the door like a boiled pink pierogi!'* By Tuesday morning, every soldier and lab assistant in Zarechny-404 will whistle this tune whenever Krutov walks past!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Literary Patron",
        text: "\"Ridicule is the one weapon tyrants and careerists can never confiscate, Ostap. Print three extra carbon copies.\""
      },
      {
        clearStage: true,
        text: "With fresh samizdat satire in pocket, eighteen rubles won, and Krutov thoroughly humbled, Saturday night enters Object-404 legend."
      }
    ],
    next: "week_after_quest"
  },

  // =========================================================================
  // EPISODE 8: BANYA SCHEDULE MASHUP II — KLAVA'S BROKEN VALVE & LOST TOWELS
  // =========================================================================
  banya_mashup_2: {
    bg: "banya",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Quick Pocket-Watch Errand",
        protagEmote: "⌚",
        text: "Saturday evening, 19:52 hours. Eight minutes before Women's Science & Quartermaster Hour officially begins, I duck into the empty cedar *predbannik*—the warm outer dressing and tea anteroom—strictly to retrieve my father's silver railway pocket-watch left on the samovar shelf."
      },
      {
        speaker: "bolbochan",
        protagMood: "Watch Retrieved",
        text: "\"Got it. Seven minutes to spare—even Major Voronova couldn't accuse me of lingering.\""
      },
      {
        shake: true,
        music: "crisis",
        text: "*CLANG—SNAP—HISSSSSSS!* Two disasters happen simultaneously: first, the spring-loaded brass security latch Klava 'improved' on the outer corridor door snaps shut without an inside handle; second, a high-pressure steam relief valve behind the samovar blows its gasket, flooding the entire *predbannik* with dense, rosehip-scented white fog!"
      },
      {
        speaker: "klava",
        text: "\"—and I'm telling you girls, soaking in rosehip-and-birch steam takes five years off your complexion! Step into the anteroom and I'll pour everyone lime-blossom tea before we grab our dresses~\""
      },
      {
        speaker: "bolbochan",
        protagMood: "TACTICAL CAMOUFLAGE!!",
        protagEmote: "🧺",
        text: "*Merciful saints of Pechersk Lavra—they finished early inside the inner parilka!* With zero seconds to spare and the corridor latch jammed solid, I dive behind the six-foot woven wicker linen screen beside the copper samovar!"
      },
      {
        music: "comedy",
        cg: "cg_banya_sofiya_marta",
        stage: {
          left: { char: "sofiya", mood: "Fogged-Up Spectacles", emote: "👓" },
          center: { char: "marta", mood: "Wrapped in Fluffy Towel", emote: "🫧" },
          right: { char: "klava", mood: "Lounging in Steam~", emote: "😏" }
        },
        text: "Out from the inner steam room drift Dr. Sofiya Vyshnevska, Marta Lindemann, and Klavdiya Zaitseva—each wrapped securely in plush bathhouse towels amidst waist-high billows of impenetrable white valve-steam that turn the room into a cloud bank!"
      },
      {
        speaker: "sofiya",
        text: "\"Oh my... Klava, did a steam pipe burst in here? My spectacles fogged completely opaque the instant I stepped through the door—I can barely see three inches past my nose!\""
      },
      {
        speaker: "marta",
        text: "\"Fascinating! Saturated water-droplet aerosol at ninety-eight percent optical turbidity! According to Gustav Mie's electromagnetic scattering equations, visible wavelengths are completely diffused—meaning we are functionally invisible past half a meter!\""
      },
      {
        speaker: "klava",
        text: "\"Relax, little Einstein, a warm fog cloud is good for the skin! Now where did we hang our dry—hm? Wait a second...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Praying Behind Wicker",
        text: "*Thank heaven for Gustav Mie. Now if I simply hold my breath until they step into the side changing cubicles—*"
      },
      {
        sfx: "geiger",
        text: "*TING-TING-TING-TING!* Inside my clenched fist, my father's antique 1912 railway pocket-watch chooses **20:00 sharp** to chime its miniature Westminster quarter-bell!"
      },
      {
        stage: {
          left: { char: "sofiya", mood: "Startled Blush!", emote: "❗" },
          center: { char: "marta", mood: "Goggles Perked!", emote: "👀" },
          right: { char: "klava", mood: "Spotting Mustache~", emote: "💚" }
        },
        speaker: "klava",
        text: "\"Well, well, well~ Unless our copper samovar just learned to chime eight o'clock... I spy the unmistakable silhouette of Kyiv's most distinguished mustache peeking above that wicker laundry screen~\""
      },
      {
        speaker: "sofiya",
        stage: {
          left: { char: "sofiya", mood: "Clutching Towel Rosily!", emote: "😳" }
        },
        text: "\"P-P-Petro?! You're behind the tea screen?! Oh, heavens—wait, I don't even have my lab coat on—no, wait, why are you trapped in ninety-degree valve steam in a wool waistcoat?! You'll faint from heatstroke!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Dignified Voice From Behind Screen",
        protagEmote: "🎩",
        text: "\"Good evening, ladies. Please remain completely calm: one, I am behind solid wicker with my gaze fixed strictly upon the ceiling rafters; two, Klava's outer brass door-latch snapped its spindle when I came for my watch; and three, thanks to Marta's Mie-scattering fog, nobody can see anything anyway.\""
      },
      {
        speaker: "klava",
        stage: {
          right: { char: "klava", mood: "Teasing Relentlessly~", emote: "😘" }
        },
        text: "\"My, my, Professor~ And here I didn't know theoretical physics required steaming yourself that charming shade of pink! Admit it, handsome—my broken latch is the luckiest accident of your week~\""
      },
      {
        speaker: "marta",
        stage: {
          center: { char: "marta", mood: "Furious Chalk Math!", emote: "📐" }
        },
        text: "\"WAIT! Don't panic, Sofiya—I am calculating whether a gentleman hidden behind wicker inside ninety-eight-percent Mie fog constitutes a collapsed wave-function or Schrödinger's Peeking Physicist! *Gah*, my towel knot is slipping while I carry the cosine—!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Eyes Welded to Ceiling!",
        text: "\"HOLD THE TOWEL KNOT, FRAU BLITZ—FORGET THE COSINE!\""
      },
      {
        sfx: "heart",
        stage: {
          left: { char: "sofiya", mood: "Shyly Offering Tea Cup", emote: "🍵" }
        },
        speaker: "sofiya",
        text: "\"H-here, Petro! Don't look down—just reach your right hand two inches past the edge of the wicker screen! I poured cool lime-blossom and honey tea from the pitcher so you don't overheat while you're stuck!\""
      },
      {
        text: "Around the edge of the woven screen appears a trembling porcelain teacup held by slender, rosy fingers—Sofiya worrying about my blood pressure even while blushing bright cherry behind fogged-up spectacles."
      },
      {
        speaker: "klava",
        effects: { rubles: 15 },
        text: "\"Aww, isn't she an angel? Meanwhile, there's a wide ventilation transom window right above your wicker screen leading onto the soft snowbank outside—AND fifteen rubles from the bathhouse kitty for fixing my leaky steam gasket on your way up!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Wrench & Tea in Hand",
        text: "\"A gentleman fixes the plumbing, drinks his tea, and vanishes through the transom without wrinkling a single lady's composure. How shall we execute the departure?\""
      }
    ],
    choicePrompt: "TRAPPED BEHIND THE WICKER SCREEN — Thick fog, three flustered heroines, and one high transom window!",
    choices: [
      {
        label: "🍵 Gently thank Sofiya for the honey tea from behind the screen while tightening the steam valve with your handkerchief!",
        tag: "Sofiya +9💗 | Klava +3💗 | Marta +3💗",
        effects: { affection: { sofiya: 9, klava: 3, marta: 3 } },
        next: "banya_mashup_2_sofiya"
      },
      {
        label: "⚡ Debate Marta's 'Schrödinger's Fog' theorem aloud to keep everyone laughing while vaulting cleanly out the transom!",
        tag: "Marta +9💗 | Sofiya +3💗 | Klava +3💗 | Bimba +3%",
        effects: { affection: { marta: 9, sofiya: 3, klava: 3 }, bimba: 3 },
        next: "banya_mashup_2_marta"
      },
      {
        label: "💚 Match Klava's shameless Odessa teasing word-for-word while repairing her door latch from the window ledge!",
        tag: "Klava +9💗 | Sofiya +3💗 | Marta +3💗 | +8 Rubles",
        effects: { affection: { klava: 9, sofiya: 3, marta: 3 }, rubles: 8 },
        next: "banya_mashup_2_klava"
      }
    ]
  },

  banya_mashup_2_sofiya: {
    bg: "banya",
    music: "tender",
    lines: [
      {
        stage: {
          left: { char: "sofiya", mood: "Warm Rosy Smile", emote: "💗" },
          center: { char: "marta", mood: "Relieved Sigh", emote: "😮‍💨" },
          right: { char: "klava", mood: "Approving Wink", emote: "😉" }
        },
        text: "Accepting the porcelain cup blind around the screen—letting my thumb brush warmly across Sofiya's knuckles for one reassuring heartbeat—I drink the cool honey-lime tea, cinch the hissing brass packing nut tight with my pocket wrench, and swing silently up to the transom sill."
      },
      {
        sfx: "heart",
        speaker: "bolbochan",
        protagMood: "Poised on Sill",
        text: "\"Best lime-blossom tea east of Kharkiv, Sofiya. Keep your spectacles warm so you don't catch a chill walking back to quarters.\""
      },
      {
        speaker: "sofiya",
        text: "\"S-safe landing in the snow, Petro! And... leave the empty teacup on the sill—I'll wash it myself!\""
      },
      {
        clearStage: true,
        bg: "courtyard",
        text: "Dropping lightly into clean powder snow as Klava tosses my overcoat down after me with a laugh, I stroll into the night fifteen rubles richer and thoroughly charmed."
      }
    ],
    next: "week_after_quest"
  },

  banya_mashup_2_marta: {
    bg: "banya",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "sofiya", mood: "Giggling Softly", emote: "🤭" },
          center: { char: "marta", mood: "Victorious Theorist!", emote: "✨" },
          right: { char: "klava", mood: "Amused Applause", emote: "👏" }
        },
        speaker: "bolbochan",
        protagMood: "Quantum Acrobat",
        text: "\"By Heisenberg's Uncertainty Principle, Frau Blitz, since you know my exact momentum exiting this transom window, my position inside the bathhouse was mathematically zero all along!\""
      },
      {
        sfx: "heart",
        speaker: "marta",
        text: "\"AHA! Irrefutable proof! Zero observation occurred! Wait—did he just tighten the steam valve AND vault through a forty-centimeter window in one motion?! Mein Chief is a phantom thief!\""
      },
      {
        speaker: "klava",
        text: "\"Catch your scarf, Professor Quantum—see you at breakfast!\""
      },
      {
        clearStage: true,
        bg: "courtyard",
        text: "Landing boots-first in the courtyard snowdrift with my father's silver watch ticking safely over my heart, I pocket my plumbing fee with intact honor."
      }
    ],
    next: "week_after_quest"
  },

  banya_mashup_2_klava: {
    bg: "banya",
    music: "jazz",
    lines: [
      {
        stage: {
          left: { char: "sofiya", mood: "Fanning Red Cheeks", emote: "😳" },
          center: { char: "marta", mood: "Taking Notes", emote: "📝" },
          right: { char: "klava", mood: "Flustered Tease!", emote: "💓" }
        },
        speaker: "bolbochan",
        protagMood: "Unflappable Odessa Counter",
        text: "\"A valiant trap, Quartermaster Zaitseva—though next time you sabotage a brass door-latch hoping to catch a physicist, simply invite me to tea over X-ray jazz. It saves steam gaskets.\""
      },
      {
        sfx: "heart",
        speaker: "klava",
        text: "\"Oho! Touché, Dr. Mustache~ Careful returning volley like that or I really WILL rig the cinema projector room lock next Sunday! Catch—eight bonus rubles for fixing the outer spindle from the porch!\""
      },
      {
        clearStage: true,
        bg: "courtyard",
        text: "Hopping down through the transom into the crisp night air, I unjam the corridor latch from the outside so the ladies aren't trapped, tipping my snow-dusted cap before strolling home."
      }
    ],
    next: "week_after_quest"
  }
});
