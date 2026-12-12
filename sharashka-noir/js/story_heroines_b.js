// HEROINE ROUTES PART B — SGT. DARYA GROMOVA, MARTA LINDEMANN & KLAVDIYA ZAITSEVA
// 18 Full Weekday Chapters (6 per Heroine) for OBJECT-404: My Nuclear Bimba Can't Be This Cute!

Object.assign(window.STORY_SCENES, {
  // =========================================================================
  // 1. SGT. DARYA "DASHA" GROMOVA — MUSCULAR TOMBOY PERSONAL GUARD (CH 1–6)
  // =========================================================================

  darya_ch_1: {
    bg: "courtyard",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Dignified Frostbite",
        protagEmote: "❄️",
        text: "Fourteen hundred hours in the fortified courtyard of St. Nicholas Monastery: mandatory fifteen-minute 'fresh air and socialist calisthenics' at minus twelve degrees Celsius."
      },
      {
        text: "Around the snow-packed perimeter, forty nearsighted theoretical physicists shuffle in a miserable circle like deported emperor penguins, clutching their frostbitten ears and muttering differential equations into their collars."
      },
      {
        speaker: "bolbochan",
        protagMood: "Kyiv Posture",
        protagEmote: "",
        text: "\"Shoulders squared. Chin elevated five degrees. Mustache coated in two milligrams of lanolin grease against icicle formation. If Moscow expects a man from Kyiv to hunch over before mere December weather, Moscow will be gravely disappointed.\""
      },
      {
        shake: true,
        stage: { center: { char: "darya", mood: "One-Handed Pull-Ups!", emote: "💪" } },
        text: "Directly beneath the seventeenth-century cast-iron bell frame, a rhythmic metallic *CREAK—CLANG—CREAK* echoes across the snowyard."
      },
      {
        text: "My newly assigned personal guard, **Sergeant Darya 'Dasha' Gromova** of the 312th Ural Guard Battalion, has tossed her sheepskin coat onto an ammunition crate, rolled her khaki tunic sleeves past bulging biceps, and is casually executing **one-handed pull-ups** off a frozen iron beam—counting aloud in booming Siberian contralto."
      },
      {
        speaker: "darya",
        text: "\"...Twenty-seven! Twenty-eight! Hah—twenty-nine! Oi, Professor Mustache! Quit standing there like a bronze statue in a Tsarist park and come spot me before my palm freezes to the iron!\""
      },
      {
        stage: { center: { char: "darya", mood: "Steaming Grin", emote: "🔥" } },
        text: "She drops six feet into the snow with the grace of an armored lynx, actual clouds of white steam rising off her bare forearms as she shakes out a pair of knuckles scarred by frost and front-line shrapnel."
      },
      {
        speaker: "bolbochan",
        protagMood: "Deadpan Appraisal",
        text: "\"Impressive tensile endurance, Sergeant Gromova. Though according to Fourier's law of thermal conduction, leaving half your epidermis exposed at minus twelve will transfer approximately four hundred watts of body heat straight into the Ural atmosphere.\""
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Hearty Belly Laugh", emote: "😆" } },
        text: "\"Hah! Hear that, boys? Four hundred watts! Back outside Stalingrad last winter, my whole rifle platoon ran on frozen turnip soup and pure spite—until some fat rear-echelon commissar drove up in a staff car and tried to requisition our hot millet cauldron for his officers' sauna party!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Intrigued Eyebrow",
        text: "\"Dare I inquire as to the thermodynamic outcome of that requisition, Sergeant?\""
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Proud Uppercut Pose", emote: "🥊" } },
        text: "\"I hooked him once under the chin, sent him clean through a plywood latrine wall into a snowbank, and served my boys seconds while the soup was still bubbling! Only reason they shipped me to guard smarty-pants physicists instead of a penal company was Starshina Chumak swearing the commissar 'slipped on treacherous fascist ice'!\""
      },
      {
        shake: true,
        stage: { center: { char: "darya", mood: "Slamming Ammo Crate!", emote: "🔥" } },
        text: "Grinning from ear to ear, Darya kicks an olive-drab Lend-Lease ammunition crate upright between us, plants her right elbow with a bone-rattling *THUD*, and wiggles her calloused fingers in challenge."
      },
      {
        speaker: "darya",
        text: "\"Come on then, Chief Designer! If I'm gonna guard your fancy brain twenty-four hours a day around Bimba-1, I gotta test what kind of spine you've got! One round of arm-wrestling—loser surrenders Friday's butter ration!\""
      },
      {
        stage: {
          left: { char: "taras", mood: "Grinning Bystander", emote: "🚬" },
          center: { char: "darya", mood: "Smug Challenge", emote: "😏" }
        },
        speaker: "taras",
        text: "\"Careful, Doctor Bolbochan! Last sapper lieutenant who took that bet needed plaster up to his collarbone—though knowing Kyiv gentlemen, I'll wager five rubles you've got a trick up your cuff!\""
      },
      {
        protagMood: "Tactical Calculation",
        text: "Six feet of Stalingrad-forged Siberian muscle stares across an eighteen-inch pine crate at a hundred and sixty-five pounds of sleep-deprived theoretical physicist. Pure brute force is suicide. Fortunately, Sir Isaac Newton was never defeated by biceps alone."
      }
    ],
    choicePrompt: "How does Dr. Bolbochan answer Sgt. Darya's courtyard arm-wrestling challenge?",
    choices: [
      {
        label: "Deploy Newtonian fulcrum geometry—and lock unblinking Kyiv-colonel eye contact from six inches away.",
        tag: "Darya +12💗 | Core +4 | Fluster Her!",
        effects: { affection: { darya: 12 }, bimba: 4, battalion: 4 },
        next: "darya_ch_1_a"
      },
      {
        label: "Forfeit the butter immediately to wrap your cedar-scented Kyiv wool scarf around her frost-split knuckles.",
        tag: "Darya +14💗 | Chivalrous Melt",
        effects: { affection: { darya: 14 }, suspicion: -2, battalion: 3 },
        next: "darya_ch_1_b"
      },
      {
        label: "Roll up your prisoner cuff and clash grips with pure unyielding Cossack grit until the crate splinters!",
        tag: "Darya +10💗 | 312th Battalion +8",
        effects: { affection: { darya: 10 }, battalion: 8, rubles: 5 },
        next: "darya_ch_1_c"
      }
    ]
  },

  darya_ch_1_a: {
    bg: "courtyard",
    music: "tango",
    lines: [
      {
        stage: { left: null, center: { char: "darya", mood: "Wait—Huh?!", emote: "😳" } },
        protagMood: "Aristocratic Intensity",
        text: "I step close to the crate, plant my elbow two centimeters inward to shorten my torque radius, clasp her warm, calloused palm firmly—and lean forward until my steel-grey gaze locks directly onto her amber eyes from six inches away."
      },
      {
        speaker: "bolbochan",
        text: "\"Very well, Dasha. Though in Kyiv, when a gentleman holds a lady's hand across a table, he considers it impolite to look anywhere else.\""
      },
      {
        speaker: "darya",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Brain Short-Circuiting!", emote: "🍅" } },
        text: "\"W-Wha—lady?! Who're you calling a lady, Professor—quit staring like that with your stupid handsome eyelashes—I'm trying to—GAH!\""
      },
      {
        shake: true,
        text: "All eighty kilograms of Darya's terrifying tricep power evaporate into catastrophic neurological static. With one crisp, effortless pivot of my wrist, I tap the back of her knuckles gently onto a cushion of fresh snow atop the crate."
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Steaming Crimson", emote: "💢" } },
        text: "\"T-THAT WAS PSYCHOLOGICAL SABOTAGE! Nobody warned me physicists shoot hypnosis beams out of their eyeballs! Keep your own butter ration, you sneaky Kyiv fox—and button your collar before you catch pneumonia!\""
      },
      {
        protagMood: "Subtle Smirk",
        text: "She snatches up her sheepskin coat and marches five paces ahead toward the reactor wing, her ears glowing brighter than a heated tungsten filament all the way back inside."
      }
    ],
    next: "week_after_weekday"
  },

  darya_ch_1_b: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        stage: { left: null, center: { char: "darya", mood: "Blinking in Shock", emote: "😮" } },
        protagMood: "Gentlemanly Calm",
        text: "Instead of planting my elbow for combat, I unwind the dark grey Carpathian wool scarf from my throat—still faintly scented with dried cedarwood from my mother's chest—and gently lift Darya's outstretched right hand in both of mine."
      },
      {
        speaker: "bolbochan",
        text: "\"I concede the butter ration unconditionally, Sergeant. A civilized man does not bruise the hands that stand between him and the wolves—especially when the frost has already split two of your knuckles.\""
      },
      {
        speaker: "darya",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Scarlet & Speechless", emote: "😳" } },
        text: "\"H-Hey! Wait a second—that's your good scarf! My hands are rough as tank treads, Petro, you'll snag the wool—\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Warmth",
        text: "\"Wool can be mended, Darya. Hold still until I tuck the knot past your wrist.\""
      },
      {
        stage: { center: { char: "darya", mood: "Staring at Scarf", emote: "💗" } },
        text: "For the first time since she arrived in the Urals, the six-foot terror of Stalingrad goes utterly silent—lifting her wrapped knuckles an inch toward her nose when she thinks I am not looking, inhaling cedarwood and staring at the snow with saucer-wide eyes."
      },
      {
        speaker: "darya",
        text: "\"...You're a real menace, Professor Mustache. Come inside where it's warm—and tomorrow morning, we're splitting that butter fifty-fifty, that's an order!\""
      }
    ],
    next: "week_after_weekday"
  },

  darya_ch_1_c: {
    bg: "courtyard",
    music: "comedy",
    lines: [
      {
        stage: {
          left: { char: "taras", mood: "Cheering Loudly!", emote: "🔥" },
          center: { char: "darya", mood: "Fierce Grin!", emote: "💪" }
        },
        protagMood: "Iron Resolve",
        text: "I unbutton my faded grey cuff, plant my elbow squarely against the frosted pine, and lock fingers with Sergeant Gromova like coupling two steel railway cars."
      },
      {
        speaker: "bolbochan",
        text: "\"Whenever you are ready, Sergeant. For Kyiv and the First Law of Thermodynamics.\""
      },
      {
        shake: true,
        speaker: "darya",
        text: "\"NOW YOU'RE TALKING! HAAAAAH—HOLD ON, HE'S ACTUALLY HOLDING ME AT FORTY-FIVE DEGREES?! WHAT DO THEY FEED PHYSICISTS IN UKRAINE, CAST IRON?!\""
      },
      {
        shake: true,
        flash: true,
        text: "For twelve glorious, vein-popping seconds neither of us yields a millimeter—until with an almighty *CRACK*, the waterlogged Lend-Lease pine crate explodes down the middle beneath our combined torque, dumping snow over both our boots!"
      },
      {
        speaker: "taras",
        text: "\"BWAHAHAHA! Draw by structural demolition! Boys, pay up—five rubles says our Kyiv Chief Designer has Cossack iron in his elbows!\""
      },
      {
        stage: { left: null, center: { char: "darya", mood: "Beaming Respect", emote: "✨" } },
        speaker: "darya",
        text: "\"Hah! Look at that splintered wood! Alright, Petro, a draw's a draw—we toast with hot tea in the canteen, and woe to any guard who ever calls my scientist scrawny!\""
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // DARYA CHAPTER 2: THE FLOODED CAUSEWAY & THE BRIDAL CARRY
  // -------------------------------------------------------------------------
  darya_ch_2: {
    bg: "courtyard",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Calculated Dismay",
        protagEmote: "💧",
        text: "Zero-eight-thirty on Tuesday morning: disaster strikes the medieval plumbing of Object-404."
      },
      {
        shake: true,
        text: "A forty-year-old Tsarist cast-iron steam-return main has ruptured right across the sunken cobblestone causeway leading to the main reactor wing—transforming twenty yards of courtyard into a churning, ankle-deep Ural rapid of grey slush and floating ice chunks."
      },
      {
        speaker: "bolbochan",
        protagMood: "Protective of Footwear",
        text: "\"Catastrophic hydrodynamic failure. Worse still, these are my last intact pair of 1938 Pechersk cobbler-stitched calfskin boots. If salt slush penetrates the welt, I shall be reduced to wearing state canvas galoshes by Friday.\""
      },
      {
        stage: { center: { char: "darya", mood: "Hands on Hips", emote: "😤" } },
        speaker: "darya",
        text: "\"Forget your fancy boots, Petro—Major Voronova's already glaring out her second-story window with a stopwatch! If we're two minutes late to Bimba-1's morning calibration, she'll dock both our sugar rations!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Geometric Planning",
        text: "\"Patience, Dasha. Observe those three protruding granite curbstones. With an initial velocity of four meters per second and a parabolic stride across that overturned wheelbarrow—\""
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Rolling Eyes Fondly", emote: "😏" } },
        text: "\"On sheet ice? You'll do a triple ballet split and crack that pretty skull of yours! Nope—Guard Regulation Seventeen: 'Escort is personally responsible for delivering the Chief Specialist dry and unbroken.' Deep breath, Professor!\""
      },
      {
        shake: true,
        protagMood: "Airborne Aristocrat?!",
        protagEmote: "❗",
        stage: { center: { char: "darya", mood: "Effortless Lift!", emote: "💪" } },
        text: "Before I can cite Newton's Second Law, Sergeant Gromova hooks one muscular arm beneath my knees, sweeps the other firmly behind my shoulder blades, and hoists a grown Ukrainian physicist clean off the cobblestones in a **textbook fairy-tale bridal carry**!"
      },
      {
        speaker: "bolbochan",
        text: "\"...Sergeant Gromova. I feel compelled to point out that in ninety-nine percent of European literature, the vector orientation of this particular maneuver is reversed.\""
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Marching Through Flood", emote: "😄" } },
        text: "\"Hah! Ninety-nine percent of European heroes can't deadlift two hundred kilos in waterproof jackboots! Hang tight, you weigh less than a crate of 82-millimeter mortar shells!\""
      },
      {
        text: "Splash! Splash! She strides straight into the swirling icy torrent without breaking cadence. High above us in Watchtowers Two, Three, and Four, three frostbitten Red Army sentries freeze mid-yawn—and simultaneously drop their field binoculars straight into the snowdrift."
      },
      {
        stage: {
          left: { char: "taras", mood: "Choking on Smoke!", emote: "😂" },
          center: { char: "darya", mood: "Charging Ahead", emote: "💪" }
        },
        speaker: "taras",
        text: "\"*Khh—khh!* Mother of God in Poltava! Boys, nobody tell the Political Officer—Sergeant Gromova's carrying the Chief Physicist across the yard like a stolen Cossack bride!\""
      },
      {
        stage: { left: null, center: { char: "darya", mood: "Sudden Realization...", emote: "😳" } },
        text: "At the sound of the word *bride*, Darya's triumphant stride hitches halfway through the flood. Beneath my cheek, I hear her heartbeat suddenly hammer like a runaway Diesel piston beneath her wool tunic."
      },
      {
        protagMood: "Impeccable Composure",
        text: "Wishing neither to tumble into freezing water nor insult my rescuer's stability, I calmly adjust my wire-rimmed spectacles with my right hand and rest my left politely against the warm curve of her collarbone."
      },
      {
        speaker: "darya",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Nuclear Blush!!", emote: "🍅" } },
        text: "\"P-P-Petro?! W-Why is your neck right next to my chin?! And why do you smell like bergamot ink and ironed linen?! DON'T LOOK AT ME WHILE I'M CARRYING YOU, MY KNEES ARE GOING WEIRD!\""
      },
      {
        text: "Twenty yards of flooded courtyard remain, three watchtowers are gawking in delighted awe, and my fearless Stalingrad bodyguard is rapidly approaching critical thermal meltdown."
      }
    ],
    choicePrompt: "How do you ride out Darya's legendary courtyard bridal carry?",
    choices: [
      {
        label: "Keep your hand gently at her collar and compliment her suspension compared to Kyiv's Podil tramline.",
        tag: "Darya +14💗 | Maximum Fluster!",
        effects: { affection: { darya: 14 }, bimba: 3 },
        next: "darya_ch_2_a"
      },
      {
        label: "Hold her heavy PPSh-41 sling and clipboard aloft like a mounted officer's aide so you look tactical.",
        tag: "Darya +11💗 | Troops +6 | Suspicion -3",
        effects: { affection: { darya: 11 }, battalion: 6, suspicion: -3 },
        next: "darya_ch_2_b"
      },
      {
        label: "Whisper quietly near her ear to focus on your voice—saving her from slipping on submerged ice!",
        tag: "Darya +13💗 | Tender Rescue",
        effects: { affection: { darya: 13 }, bimba: 5 },
        next: "darya_ch_2_c"
      }
    ]
  },

  darya_ch_2_a: {
    bg: "lab",
    music: "comedy",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Overheating Engine", emote: "♨️" } },
        speaker: "bolbochan",
        protagMood: "Chivalrous Passenger",
        text: "\"Remarkably smooth damping coefficient, Dasha. Far superior to the Number Four electric tram descending Volodymyrskyi Uzviz in Kyiv—and considerably warmer.\""
      },
      {
        speaker: "darya",
        text: "\"S-SHUT UP, PROFESSOR! If you say one more smooth thing while your mustache is three inches from my ear, I swear I'm dropping you in a snowbank—EEP!\""
      },
      {
        text: "She does the exact opposite: cradling me two inches closer against her chest as she bounds up the dry stone steps into the arched vestibule of the monastery reactor hall (Bimba-1 humming cyan in the nave beyond) before setting me down like fragile Dresden porcelain."
      },
      {
        stage: {
          left: { char: "valeria", mood: "Stunned Stopwatch", emote: "😳" },
          center: { char: "darya", mood: "Saluting Blindly!", emote: "🫡" }
        },
        speaker: "valeria",
        text: "\"...Gromova. Did you just bridal-sprint the Chief Prisoner-Designer past my window with fourteen seconds to spare?\""
      },
      {
        speaker: "darya",
        text: "\"BOOTS DRY AND UNBROKEN, COMRADE MAJOR! PERMISSION TO GO STICK MY FACE IN A SNOWDRIFT, MA'AM!\""
      },
      {
        protagMood: "Spotless Calfskin Boots",
        text: "Looking down at my completely dry Kyiv leather boots, I tip an invisible hat to my retreating scarlet guard before turning smoothly toward the control console."
      }
    ],
    next: "week_after_weekday"
  },

  darya_ch_2_b: {
    bg: "lab",
    music: "comedy",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Wait, That Works!", emote: "😮" } },
        protagMood: "Cavalry Precision",
        text: "With brisk military efficiency, I steady her swinging PPSh submachine gun sling across my shoulder and raise her brass shift clipboard firmly in my hand like a cavalry standard-bearer."
      },
      {
        speaker: "bolbochan",
        text: "\"Eyes front, Sergeant Gromova! Let the watchtowers think this is a new Red Army rapid-deployment drill for armored reconnaissance.\""
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Flustered Grin", emote: "😄" } },
        text: "\"H-Hah! Armored reconnaissance—yeah! Good thinking, Petro, hold that clipboard high so Chumak stops cackling!\""
      },
      {
        text: "We clear the churning slush in five heroic bounds and land dry inside the stone portico of the reactor hall, where Darya sets me gently on my feet and smooths down my coat lapel with unexpectedly delicate fingers."
      },
      {
        speaker: "darya",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Shy Smile", emote: "💗" } },
        text: "\"...Thanks for having my back out there, Professor. Most officers would've yelled that a girl carrying 'em hurt their pride.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Respect",
        text: "\"Only a very small man has pride fragile enough to drown in puddle water, Dasha. Shall we calibrate Bimba-1?\""
      }
    ],
    next: "week_after_weekday"
  },

  darya_ch_2_c: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Slipping on Ice!", emote: "❗" } },
        text: "Halfway through the deepest channel, Darya's right heel skids across a submerged sheet of black glaze ice! Instantly I shift my center of mass inward toward her shoulder, counter-balancing the angular momentum."
      },
      {
        speaker: "bolbochan",
        protagMood: "Steady Baritone",
        text: "\"Easy, Dasha. Weight on your left boot—step onto the grey cobble ten centimeters ahead. Just listen to my voice.\""
      },
      {
        speaker: "darya",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Heart Pounding", emote: "😳" } },
        text: "\"G-Got it... left boot... grey stone... gods, Petro, don't whisper right next to my ear like that or I'll melt the whole courtyard myself...\""
      },
      {
        text: "Moving in seamless synchronization, she plants her boot squarely on dry stone inside the monastery reactor hall archway—and lingers for three quiet heartbeats before reluctantly letting my feet touch the floor."
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Touching Her Ear", emote: "🌸" } },
        text: "\"...Safe delivery, Chief Designer. Though next time a pipe bursts, warn my poor heart five minutes in advance, alright?\""
      },
      {
        protagMood: "Fond Smile",
        text: "As the cyan Cherenkov glow of Bimba-1 illuminates the stone nave behind us, Sergeant Gromova stands noticeably closer than ten regulation paces for the rest of the morning."
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // DARYA CHAPTER 3: BENCH-PRESSING LEAD & TRIGONOMETRY BY CANDLELIGHT
  // -------------------------------------------------------------------------
  darya_ch_3: {
    bg: "lab",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Late-Shift Curiosity",
        text: "Twenty-one hundred hours in the shadowy side-chapel storage bay off the main Bimba-1 monastery reactor hall."
      },
      {
        text: "Returning to retrieve a misplaced slide rule, I hear soft, rhythmic breathing and the unmistakable clink of high-density shielding metal behind a stack of graphite moderator blocks."
      },
      {
        stage: { center: { char: "darya", mood: "Bench-Pressing Lead!!", emote: "💪" } },
        text: "Peering around the stone pillar, I discover Sergeant Darya Gromova lying flat on an upturned carpenter's bench—smoothly bench-pressing an iron crowbar rigged with **two eighty-kilogram lead reactor shielding bricks** tied at either end with hemp rope!"
      },
      {
        speaker: "darya",
        text: "\"...Sine equals opposite over hypotenuse... *huff*... cosine equals adjacent over... wait, no, stupid Dasha, is tangent opposite over cosine or sine over cosine?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Affectionate Amusement",
        text: "\"Sine divided by cosine, Sergeant—which reduces neatly to opposite divided by adjacent. Though you are the first student in the history of mathematics to derive trigonometric identities under one hundred and sixty kilograms of lead.\""
      },
      {
        shake: true,
        stage: { center: { char: "darya", mood: "Caught Red-Handed!", emote: "😳" } },
        speaker: "darya",
        text: "\"GAAH! P-Petro! Don't sneak up on a girl mid-rep—help me rack this crowbar on the crates before I flatten my toes!\""
      },
      {
        text: "Once the improvised barbell rests safely across twin oak trestles, I notice an open, grease-thumbed Red Army artillery manual beside a stubby carpenter's pencil and three sheets of butcher paper covered in earnest, crooked triangles."
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Looking Away Shyly", emote: "😔" } },
        text: "\"...Go on, laugh if you want. Giant Siberian farm girl with seven grades of village school trying to read mortar-trajectory tables.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Gravity",
        text: "\"Laugh? Why on earth would a former lecturer of Kyiv University laugh at someone teaching herself mathematics after a twelve-hour guard shift?\""
      },
      {
        speaker: "darya",
        text: "\"Because last month at battalion drill, some snot-nosed artillery lieutenant from Moscow sneered that sergeants like me are only good for hauling shells—said my brain couldn't tell a cosine from a cabbage! I hated not knowing how to answer him, Petro. Could you... maybe show me what I'm doing wrong here?\""
      },
      {
        protagMood: "Born Educator",
        text: "Sitting beside her on the wooden bench beneath the pale cyan glow filtering from Bimba-1, I pick up her carpenter's pencil—and stop in genuine astonishment as I read her margin sketches."
      },
      {
        speaker: "bolbochan",
        text: "\"Darya... you made a sign error on line four, yes, because nobody showed you radian notation. Look at your sketch on the right, however: you intuitively estimated windage drift across a three-dimensional valley slope within half a degree without a table.\""
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Wait, Really?!", emote: "😮" } },
        text: "\"Huh? Well, sure—you just picture how snow blows across a pine ridge and tilt the barrel in your head! Doesn't everybody see shapes moving like that?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Genuine Admiration",
        text: "\"No, Dasha. Less than one in fifty engineering students possesses natural three-dimensional spatial visualization that sharp. And furthermore—your right tunic cuff split along the seam during that last bench press. Give me your wrist.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Melting Puddle", emote: "💗" } },
        text: "Producing the small bone sewing needle and olive thread every veteran prisoner keeps inside his lapel, I rest her warm forearm across my knee—leaving the mighty sergeant staring breathlessly at the crown of my head as steel needle flashes through khaki wool."
      }
    ],
    choicePrompt: "How do you conclude Darya's secret late-night trigonometry and mending lesson?",
    choices: [
      {
        label: "Tell her Academician Kravchuk would have seated her in the front row at Kyiv—and kiss the finished stitch.",
        tag: "Darya +15💗 | 📖 Kravchuk Note",
        effects: { affection: { darya: 15 }, bimba: 4, note: "kravchuk_math" },
        next: "darya_ch_3_a"
      },
      {
        label: "Draft custom pocket artillery-trigonometry reference cards disguised inside her guard-post logbook.",
        tag: "Darya +12💗 | 312th Battalion +7",
        effects: { affection: { darya: 12 }, battalion: 7, suspicion: -2 },
        next: "darya_ch_3_b"
      },
      {
        label: "Spot her on one triumphant final bench-press set while quizzing her on 30-60-90 elevation angles!",
        tag: "Darya +12💗 | Core +6",
        effects: { affection: { darya: 12 }, bimba: 6, battalion: 4 },
        next: "darya_ch_3_c"
      }
    ]
  },

  darya_ch_3_a: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Wide Misty Eyes", emote: "🥺" } },
        speaker: "bolbochan",
        protagMood: "Gentle Pride",
        text: "\"My late mentor in Kyiv, Academician Mykhailo Kravchuk, always said that polished Moscow Latin hides many empty heads—whereas true geometric intuition is a gift from heaven. He would have put you in the front row of his lecture hall, Dasha.\""
      },
      {
        text: "Biting off the olive thread neatly, I button her mended cuff and—before releasing her wrist—brush a light, chivalrous kiss right over the fresh seam."
      },
      {
        speaker: "darya",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Crimson & Trembling", emote: "💗" } },
        text: "\"P-Petro... nobody in my whole life ever called me smart before. Strong, sure. Useful, plenty. Never smart—and definitely never kissed my cuff like I'm some countess...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Soft Smile",
        text: "\"Then the men you met before Object-404 were lamentably poor observers. Same hour Thursday for quadratic parabolas, Sergeant?\""
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Clutching Cuff to Heart", emote: "🌸" } },
        text: "\"Y-Yes, Professor! With sharpened pencils! And heaven help anybody who snags this sleeve before spring!\""
      },
      {
        text: "She gathers up her artillery manual like a royal diploma, practically floating two inches above the flagstones back toward the barracks."
      }
    ],
    next: "week_after_weekday"
  },

  darya_ch_3_b: {
    bg: "barracks",
    music: "comedy",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Dazzled Student", emote: "✨" } },
        protagMood: "Master Tactician",
        text: "Flipping to the back cover of her official Guard Patrol Logbook, I draw a compact unit circle, three mnemonic elevation triangles, and a five-line shortcut table for crosswind range corrections."
      },
      {
        speaker: "bolbochan",
        text: "\"Memorize these three ratios, Dasha. Next time that Moscow artillery lieutenant opens his mouth, ask him to compute slant-range cosine drop on a twelve-degree reverse slope in his head.\""
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Wicked Grin!", emote: "😈" } },
        text: "\"Ooh, he's gonna turn greener than canteen pea soup! Look how neat your handwriting is—and look at my cuff, stitched cleaner than when the quartermaster issued it!\""
      },
      {
        stage: {
          left: { char: "taras", mood: "Impressed Nod", emote: "👍" },
          center: { char: "darya", mood: "Proudly Studying", emote: "📖" }
        },
        text: "Later by the barracks stove, Starshina Chumak peeks over Darya's shoulder at the clean geometric diagrams and tips me a quiet, approving two-finger salute."
      },
      {
        speaker: "taras",
        text: "\"Teaching my best sergeant officer's ballistics, Doctor? Soon half the 312th will be lining up outside your bunk with notebooks!\""
      },
      {
        speaker: "darya",
        text: "\"Back off, Starshina—Professor Mustache's tutoring hours are strictly booked by his personal escort!\""
      }
    ],
    next: "week_after_weekday"
  },

  darya_ch_3_c: {
    bg: "lab",
    music: "comedy",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Fired Up!", emote: "🔥" } },
        speaker: "bolbochan",
        protagMood: "Rigorous Coach",
        text: "\"Cuff secured. Now lie back on the bench, Sergeant—physical memory reinforces abstract retention. One rep per trigonometric value!\""
      },
      {
        shake: true,
        speaker: "darya",
        text: "\"YES SIR, PROFESSOR! HIT ME WITH THE ANGLES!\""
      },
      {
        speaker: "bolbochan",
        text: "\"Sine of thirty degrees!\""
      },
      {
        shake: true,
        speaker: "darya",
        text: "\"ONE-HALF! *CLANG!*\""
      },
      {
        speaker: "bolbochan",
        text: "\"Cosine of sixty degrees—and maximum range elevation in vacuum!\""
      },
      {
        shake: true,
        stage: { center: { char: "darya", mood: "Victorious Beam!", emote: "💪" } },
        speaker: "darya",
        text: "\"ALSO ONE-HALF, BECAUSE THEY'RE COMPLEMENTARY—AND FORTY-FIVE DEGREES! HAH! Look at me, Petro, I'm an intellectual heavyweight! Next week we move up to uranium bricks and calculus!\""
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // DARYA CHAPTER 4: BANYA STEAM LEAK, DRUNKEN LIEUTENANT & WARM TOWELS
  // -------------------------------------------------------------------------
  darya_ch_4: {
    bg: "boiler",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Bureaucratic Purgatory",
        protagEmote: "♨️",
        text: "Saturday evening outside the vaulted brick *banya* bathhouse in the lower boiler wing: proof that Soviet security regulations are written by surrealists."
      },
      {
        text: "Because NKVD Special Order 114 forbids Sergeant Gromova from letting Prisoner #0404 exceed ten paces of line-of-sight—even during her scheduled twenty-minute wash shift—I am seated dutifully on a wooden stool outside the heavy oak bathhouse door, facing the opposite brick wall like a blindfolded monk."
      },
      {
        speaker: "bolbochan",
        protagMood: "Stoic Propriety",
        text: "\"Seven minutes elapsed. Eyes fixed strictly on Mortar Brick Forty-Two. A gentleman's honor remains impervious to ambient humidity.\""
      },
      {
        shake: true,
        music: "crisis",
        text: "*WHOOOOOOOSH—CLANG!* Without warning, an overhead cast-iron pressure flange cracks open, flooding the stone corridor in billowing clouds of birch-scented white steam—just as heavy, slurred jackboots stumble down the basement steps!"
      },
      {
        text: "Out of the fog lurches a red-faced rear-echelon NKVD supply lieutenant from the Sverdlovsk motor pool, stinking of stolen commissary vodka and reaching greedily for the brass latch of the women's *banya* door!"
      },
      {
        protagMood: "Cold Fury",
        speaker: "bolbochan",
        text: "\"Halt right there, Lieutenant. That door marks the women's shift—and you are three corridors off your clearance.\""
      },
      {
        text: "The drunken supply officer sneers through the steam, shoving a thumb at my grey prisoner number patch: *'Outta my way, four-eyed zek, before I inspect these bathhouse pipes myself—!'*"
      },
      {
        shake: true,
        stage: { center: { char: "darya", mood: "Furious Bathrobe Valkyrie!", emote: "💢" } },
        text: "The oak door flies open! Out steps Darya—fully wrapped in an oversized canvas army overcoat belted over damp tunic trousers, soaked auburn hair cascading loose past her shoulders like burnished copper, glaring daggers at the intruder!"
      },
      {
        speaker: "darya",
        text: "\"Oi! Vodka-breath! Touch my physicist's lapel with one greasy finger and I'll fold your belt buckle behind your ears!\""
      },
      {
        protagMood: "Applied Thermodynamics",
        text: "As the drunken lout lunges clumsily forward, I calmly hook my wooden stool leg around the auxiliary cold-condensate drain lever beside my boot and yank downward."
      },
      {
        shake: true,
        flash: true,
        music: "comedy",
        text: "*PSSSHHHHH!* A harmless, blinding jet of dense mist erupts straight into the lieutenant's boots; he skids across wet soapstone straight into Darya's waiting left hand—which hoists him effortlessly by the scruff and belt and bowls him straight out the courtyard snow-chute door into a four-foot drift!"
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Dusting Palms—Then Shivering!", emote: "🤧" } },
        text: "\"STRIKE! Hah—ten out of ten snowbank landing! Nice assist on the steam valve, Petro... *achoo!* Brrr, okay, courtyard draft hits different with wet hair!\""
      },
      {
        music: "tender",
        protagMood: "Quiet Tenderness",
        text: "Shutting the outer snow-door and clamping the leaking flange with a spare wrench, I take two clean, radiator-warmed linen towels from the drying rack and motion toward the warm wooden bench beside Boiler Three."
      },
      {
        speaker: "bolbochan",
        text: "\"Sit down before you catch a chill, Dasha. Your hands are still trembling from adrenaline—allow me.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Hair Down & Blushing!", emote: "😳" } },
        text: "Usually braided tight beneath her regulation cap, Darya's damp auburn hair tumbles down to her shoulder blades, smelling faintly of birch soap. The instant I drape the warm linen towel over her head and begin gently blotting the water from her locks, her broad shoulders go rigid as a deer in lantern-light."
      }
    ],
    choicePrompt: "How do you tend to your flustered, damp-haired guard in the warm boiler alcove?",
    choices: [
      {
        label: "Dry her hair slowly and tell her softly how breathtaking she looks with her auburn hair down.",
        tag: "Darya +15💗 | Heart-Melting!",
        effects: { affection: { darya: 15 }, suspicion: -3 },
        next: "darya_ch_4_a"
      },
      {
        label: "Braid her dried auburn hair neatly for her—the way you remember winter mornings back in Ukraine.",
        tag: "Darya +14💗 | Domestic Sweetness",
        effects: { affection: { darya: 14 }, bimba: 3 },
        next: "darya_ch_4_b"
      },
      {
        label: "Wrap a second warm towel around her shoulders and brew hot birch-leaf tea on the boiler plate.",
        tag: "Darya +11💗 | Suspicion -5 | Troops +5",
        effects: { affection: { darya: 11 }, suspicion: -5, battalion: 5 },
        next: "darya_ch_4_c"
      }
    ]
  },

  darya_ch_4_a: {
    bg: "boiler",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Peeking Under Towel", emote: "🍅" } },
        speaker: "bolbochan",
        protagMood: "Sincere Admiration",
        text: "\"I had no idea your hair caught the firelight like polished amber when unbraided, Dasha. It suits you extraordinarily well.\""
      },
      {
        speaker: "darya",
        sfx: "heart",
        text: "\"P-Petro... stop saying stuff straight out of a cinema picture while you're rubbing my head like a kitten! My ears are so hot the towel's gonna catch fire!\""
      },
      {
        text: "Yet instead of pulling away, she leans almost imperceptibly backward against my waistcoat, closing her eyes with a tiny, contented sigh as warm linen dries every damp curl."
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Soft Vulnerable Smile", emote: "💗" } },
        text: "\"...Funny. I threw a grown officer into a snowbank two minutes ago without blinking, and one quiet compliment from you turns my knees to boiled macaroni.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Chuckle",
        text: "\"Rest assured, Sergeant, your fearsome reputation remains strictly classified between us and Boiler Three.\""
      },
      {
        text: "By the time we walk back upstairs, that drunken supply lieutenant will remember nothing except 'slipping on soap'—while Darya wears a tiny loose curl beside her cheek all evening."
      }
    ],
    next: "week_after_weekday"
  },

  darya_ch_4_b: {
    bg: "boiler",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Wait, You Can Braid?!", emote: "😮" } },
        protagMood: "Nostalgic Hands",
        text: "Once the warm towel draws out the dampness, I part the thick copper-red waves into three clean strands with gentle, unhurried precision."
      },
      {
        speaker: "bolbochan",
        text: "\"Hold your chin level a moment. When I was twelve on summer holidays near Myrhorod, my mother taught me to braid sour-cherry ribbons when her fingers ached from orchard work.\""
      },
      {
        speaker: "darya",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Eyes Shining", emote: "🥺" } },
        text: "\"...Your mom must've been wonderful, Petro. Nobody's brushed or braided my hair since my grandma passed when I was ten.\""
      },
      {
        text: "Tying off the end neatly with her khaki ribbon so not a single strand pulls tight beneath her cap, I rest my hands lightly on her shoulders."
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Touching Braid Gently", emote: "🌸" } },
        text: "\"It doesn't even pinch! Usually I yank it so tight it gives me a headache... Thank you, Petro. Really.\""
      },
      {
        protagMood: "Quiet Warmth",
        text: "She stands up slowly, beaming with a softness nobody in the Red Army has ever witnessed, and matches my step down the warm stone hall."
      }
    ],
    next: "week_after_weekday"
  },

  darya_ch_4_c: {
    bg: "boiler",
    music: "comedy",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Cozy Burrito!", emote: "☕" } },
        protagMood: "Field Quartermaster",
        text: "Tucking the second radiator-heated towel snugly around her neck, I set a clean tin kettle onto Boiler Three's cast-iron warming plate with dried birch leaves from Klava's shelf."
      },
      {
        speaker: "bolbochan",
        text: "\"First rule of winter defense: prevent post-skirmish hypothermia. Second rule: ensure the drunken lieutenant believes a ghost pipe tripped him so Major Voronova gets zero paperwork.\""
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Warm Chuckle", emote: "😄" } },
        text: "\"Hah! That fool drank so much motor-pool spirit he'll wake up saluting a snowman! Mmm—this towel's like a stove hug, Petro.\""
      },
      {
        text: "We clink two faceted glasses of fragrant birch tea together while steam purrs safely through the repaired flange overhead."
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Affectionate Bump", emote: "💗" } },
        text: "\"Best twenty-four-hour guard shift in the Urals. Next week we inspect the kitchen bakery ovens, deal?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Amused Consent",
        text: "\"Provided zero lieutenants require aerodynamic defenestration, Sergeant, it is a date.\""
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // DARYA CHAPTER 5: TWILIGHT WATCHTOWER, ROASTED POTATOES & "BEAR-GIRL"
  // -------------------------------------------------------------------------
  darya_ch_5: {
    bg: "courtyard",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Twilight Stillness",
        text: "Seventeen hundred hours: violet Ural twilight settles over the snow-laden pines beyond Object-404's outer timber watchtower."
      },
      {
        text: "Starshina Chumak asked me to repair a flickering searchlight rheostat on the upper wooden platform—giving Darya and me twenty rare, wind-sheltered minutes thirty feet above the monastery walls while fat, silent snowflakes drift down out of an indigo sky."
      },
      {
        speaker: "bolbochan",
        protagMood: "Tools Stowed",
        text: "\"Rheostat contact filed and greased. Searchlight Beam Four will hold steady till April.\""
      },
      {
        stage: { center: { char: "darya", mood: "Pocket Treasure!", emote: "🥔" } },
        speaker: "darya",
        text: "\"Right on cue! Don't put your gloves back on yet—hold out both hands, Professor!\""
      },
      {
        text: "Reaching deep inside her sheepskin *tulup* pockets, Darya produces two foil-wrapped, stove-charred Ural potatoes still radiating glorious oven heat, cracks the larger one open with a puff of fragrant white steam, sprinkles coarse grey salt from a matchbox, and presses it into my palms."
      },
      {
        speaker: "bolbochan",
        protagMood: "Deeply Moved",
        text: "\"Baked in wood embers... with real salt. Dasha, in winter 1943 this outranks pheasant under glass in Paris.\""
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Gazing Over Pines", emote: "❄️" } },
        text: "\"Eat the big half, I already snuck a crust earlier. Look out past the wire, Petro... those birch ridges look just like my village outside Tomsk at sundown.\""
      },
      {
        text: "Leaning her forearms on the frosted timber railing beside me, the irrepressibly loud sergeant grows unusually quiet, rolling her warm potato between wool mittens."
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Bittersweet Confession", emote: "😔" } },
        text: "\"...Can I tell you something stupid? Back home in Siberia, I shot up to five-foot-eleven by the time I was fourteen. Out-chopped my own uncles at the timber camp.\""
      },
      {
        speaker: "darya",
        text: "\"Every boy in three villages called me *Medveditsa*—'Bear-Girl.' Oh, they loved calling me over when a horse cart got stuck in spring mud! But at May Day accordion dances? Not one boy ever asked me to dance, or brought me a ribbon, or looked at me like... like I was actually a woman.\""
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Shy Glance at Petro", emote: "🥺" } },
        text: "\"So I figured fine—if the world wants a tank, I'll be the strongest damn tank in the Red Army. Right up until they assigned me to some polite, sharp-cheekboned Kyiv professor who wraps scarves round my knuckles, praises my math, and looks at me like I'm made of porcelain and sunlight.\""
      },
      {
        protagMood: "Unwavering Devotion",
        text: "Setting my wrapped potato carefully on the searchlight housing, I step inside her guard until the snow hushes every sound between us."
      },
      {
        speaker: "bolbochan",
        text: "\"Those village boys near Tomsk were blind fools, Darya Gromova. Where I come from in Ukraine, a woman whose shoulders can weather any storm and whose heart still shares her last warm bread is not mocked—she is revered.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Breath Caught", emote: "💗" } },
        text: "Tilting her chin gently upward with two gloved fingers, I brush back a stray lock of snow-dusted auburn hair and press a slow, warm kiss directly against the pale Stalingrad shrapnel scar just above her left eyebrow."
      },
      {
        speaker: "darya",
        text: "\"P-Petro...\""
      }
    ],
    choicePrompt: "Beneath the twilight snowfall in the outer watchtower, how do you hold Dasha?",
    choices: [
      {
        label: "Drape the heavy watchtower sheepskin cloak around both of you and promise her silk ribbons in free Kyiv.",
        tag: "Darya +16💗 | Pure Romance",
        effects: { affection: { darya: 16 }, suspicion: -2 },
        next: "darya_ch_5_a"
      },
      {
        label: "Kiss her warm blushing cheek next—leaving the six-foot warrior resting her forehead against yours.",
        tag: "Darya +15💗 | Heart-Melting!",
        effects: { affection: { darya: 15 }, bimba: 3 },
        next: "darya_ch_5_b"
      },
      {
        label: "Draw a crown of Ukrainian steppe wildflowers in the frost on the watchtower glass beside her reflection.",
        tag: "Darya +14💗 | Poetic Tenderness",
        effects: { affection: { darya: 14 }, samizdat: 1 },
        next: "darya_ch_5_c"
      }
    ]
  },

  darya_ch_5_a: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Snuggled Under Cloak", emote: "💗" } },
        protagMood: "Protective Warmth",
        text: "Lifting the heavy sentry sheepskin *tulup* from its peg, I sweep it around both our shoulders and guide her head gently down onto mine."
      },
      {
        speaker: "bolbochan",
        text: "\"When this war and these barbed-wire fences are behind us, Dasha, I am taking you down Khreshchatyk Boulevard in springtime—and buying every crimson and sky-blue ribbon in Kyiv for your hair.\""
      },
      {
        speaker: "darya",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Happy Tears", emote: "🥹" } },
        text: "\"...Careful making promises to a Siberian girl, Petro Bolbochan. I'll hold you to every single ribbon—and dance with you till the accordion breaks.\""
      },
      {
        text: "Her strong arms slip quietly around my waist beneath the heavy sheepskin, holding me with infinite gentleness while twilight turns the snowfields deep sapphire."
      },
      {
        speaker: "darya",
        text: "\"Here—open wide. Half my potato's still warm, and I'm feeding my favorite genius before we climb down.\""
      },
      {
        protagMood: "Contented Man",
        text: "Never in all the restaurants of pre-war Europe did roast potato taste half so royal."
      }
    ],
    next: "week_after_weekday"
  },

  darya_ch_5_b: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Eyes Fluttering Shut", emote: "😳" } },
        protagMood: "Tender Reverence",
        text: "Cupping her frost-pinked jaw in my bare palm, I move from her scarred brow down to press a second, lingering kiss against the warmth of her cheek."
      },
      {
        speaker: "bolbochan",
        text: "\"One for the soldier who saved her platoon at Stalingrad. And one for Dasha—whom I look at exclusively as a woman.\""
      },
      {
        speaker: "darya",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Forehead Against Yours", emote: "💗" } },
        text: "\"...Oh, Lord. If Starshina Chumak looks up with binoculars right now, he's gonna see his toughest sergeant melting clean through the floorboards.\""
      },
      {
        text: "Lowering her forehead softly against mine, she lets out a shaky, radiant laugh that mists white between our lips."
      },
      {
        speaker: "darya",
        text: "\"Don't you dare ever stop looking at me like that, Petro. You hear me?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Solemn Vow",
        text: "\"Not while stars burn according to nuclear fusion, my dear.\""
      }
    ],
    next: "week_after_weekday"
  },

  darya_ch_5_c: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Watching Enchanted", emote: "🌸" } },
        protagMood: "Artist in Frost",
        text: "Turning her gently toward the frosted wind-pane of the watchtower cab, I trace quick, delicate lines in the silver rime right above her faint reflection—framing her face in wild poppies, periwinkle, and wheat ears."
      },
      {
        speaker: "bolbochan",
        text: "\"Look in the glass, Dasha. That is a Ukrainian *vinok*—a maiden's blossom crown. That is what I see whenever you walk into the lab.\""
      },
      {
        speaker: "darya",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Hand Over Heart", emote: "🥹" } },
        text: "\"...Even with my fur earflaps sticking out sideways? Gods, Petro, you're gonna make me cry and freeze my eyelashes shut!\""
      },
      {
        text: "Impulsively she wraps me in a careful, bear-warm hug—lifting me half an inch off my heels before remembering herself and laughing softly against my collar."
      },
      {
        speaker: "darya",
        text: "\"Come on, let's finish our potatoes before they get cold. And nobody better wipe that window glass till spring!\""
      },
      {
        protagMood: "Warm Heart",
        text: "Descending the ladder behind her, even minus fifteen degrees feels remarkably like April."
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // DARYA CHAPTER 6: SAMBO HIP-THROW IN THE SNOWDRIFT & THE IRON GATE OATH
  // -------------------------------------------------------------------------
  darya_ch_6: {
    bg: "courtyard",
    music: "tango",
    clearStage: true,
    lines: [
      {
        protagMood: "Crisp Dawn Readiness",
        text: "Zero-six-forty behind the snow-drifted monastery bell-foundry wall: the sky glows pale rose, and Sergeant Gromova has summoned me for 'classified close-quarters survival training.'"
      },
      {
        stage: { center: { char: "darya", mood: "Combat Stance!", emote: "🥋" } },
        speaker: "darya",
        text: "\"Listen close, Petro. With Moscow's commission sniffing around Bimba-1 and slippery rats like Academician Krutov lurking in dark hallways, I can't bear the thought of someone grabbing you if they separate us for five minutes!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Attentive Pupil",
        text: "\"A prudent tactical contingency, Dasha. What is on the syllabus—Cossack saber parry or Queensberry pugilism?\""
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Tapping Collar", emote: "🔥" } },
        text: "\"Red Army *Sambo*! Specifically, the classic over-hip pivot throw—uses a bigger attacker's own momentum to flip 'em flat on their back! Grab my right lapel and left sleeve like we're clinching!\""
      },
      {
        text: "Stepping onto the packed snow beside a four-foot drift of fresh powder, I take hold of her thick sheepskin lapel and cuff. Up close, her cheeks are bright pink from morning frost, her amber eyes focused and fierce."
      },
      {
        speaker: "darya",
        text: "\"Good! Now watch my footwork: I step inside your stance, drop my center of gravity below your beltline, pivot my hips one-eighty—and don't worry, I'll catch you soft before you hit the snow!\""
      },
      {
        protagMood: "Relativistic Mechanics",
        text: "She steps smoothly inside my guard and pivots—a textbook rotational lever! Except over five months of watching her move, I have memorized every vector of Darya's balance—and mid-pivot, I feel her subtly hesitate, holding back ninety percent of her strength for fear of jarring my ribs!"
      },
      {
        shake: true,
        speaker: "bolbochan",
        protagMood: "Counter-Pivot!",
        text: "\"Conservation of angular momentum, Sergeant: never decelerate mid-orbit around a physicist!\""
      },
      {
        shake: true,
        text: "Stepping smoothly across her trailing heel and shifting our shared axis three inches tangent to the snowbank, I reverse the rotation—and with a stunned, delighted gasp, Darya lets herself go completely weightless in my arms!"
      },
      {
        music: "tender",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Pinned in Snowdrift!!", emote: "😳" } },
        text: "*POOF!* Together we tumble into the deep, pillow-soft drift of clean white powder! Catching my weight on my forearms so I don't crush her, I find myself hovering inches above Darya—her fur *ushanka* knocked crooked in the snow, auburn curls splayed like fire across white velvet, both her wrists pinned lightly beneath my gloved hands."
      },
      {
        speaker: "darya",
        text: "\"...*Huff*... O-Okay... maybe you learned the hip-pivot a little *too* fast, Professor...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Soft Knowing Gaze",
        text: "\"You kicked your left heel loose at the last tenth of a second so you wouldn't pull me down onto packed ice, Dasha. Even when throwing me, you protect me.\""
      },
      {
        stage: { center: { char: "darya", mood: "Fierce Devoted Glow", emote: "💗" } },
        text: "Lying in the glittering snowdrift beneath me, the crimson blush on Darya's cheeks deepens into a look of breathtaking, unshakable devotion. Turning her palms upward inside my grip, she laces her strong fingers tightly through mine."
      },
      {
        speaker: "darya",
        text: "\"Of course I do, you stubborn Kyiv fool. Listen to me, Petro Bolbochan—and remember every word.\""
      },
      {
        speaker: "darya",
        text: "\"I don't care what stamps Moscow puts on paper, or how many generals bark at the test trials. If Beria's hounds or Krutov ever try to put you on a prison train or stand you against a wall... Starshina Chumak's boys and I will rip Object-404's iron monastery gates off their hinges with our bare hands and carry you across the Urals ourselves!\""
      }
    ],
    choicePrompt: "Pinned together in the dawn snowdrift after Darya's solemn oath, how do you answer?",
    choices: [
      {
        label: "Lean down into the snowdrift and seal her soldier's oath with a tender, breathless kiss.",
        tag: "Darya +18💗 | True Love Seal!",
        effects: { affection: { darya: 18 }, battalion: 6 },
        next: "darya_ch_6_a"
      },
      {
        label: "Brush the snowflakes from her eyelashes and ask her to open a village bakery with you when peace comes.",
        tag: "Darya +16💗 | Future Dream",
        effects: { affection: { darya: 16 }, bimba: 4, battalion: 5 },
        next: "darya_ch_6_b"
      },
      {
        label: "Press her interlaced hands over your heart and swear Colonel Bolbochan's honor that neither of you falls.",
        tag: "Darya +15💗 | 312th Battalion +10",
        effects: { affection: { darya: 15 }, battalion: 10, suspicion: -3 },
        next: "darya_ch_6_c"
      }
    ]
  },

  darya_ch_6_a: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Kissed in the Snow!", emote: "💋" } },
        protagMood: "Heart Unarmed",
        speaker: "bolbochan",
        text: "\"Save the iron gates for March, my brave Dasha. Right now, you have entirely defeated me.\""
      },
      {
        sfx: "heart",
        text: "Lowering my head until our breath mingles in golden dawn mist, I kiss her softly, warmly, right there in the powdery snowbank."
      },
      {
        text: "For one stunned heartbeat Darya freezes—then frees one strong arm to wrap around the back of my coat, kissing me back with all the fierce, sunny, unguarded warmth of her soul until the snow around her ears practically sizzles into steam."
      },
      {
        speaker: "darya",
        stage: { center: { char: "darya", mood: "Radiant Crimson Daze", emote: "🥰" } },
        text: "\"...W-Whoa. Okay. Forget *sambo*—that move right there oughta be classified as a strategic superweapon, Petro...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentleman's Hand Up",
        text: "\"Strictly single-target, Sergeant. Allow me to help my instructor out of the drift before the morning bugle blows.\""
      },
      {
        text: "Brushing snow from each other's shoulders with lingering smiles, we walk toward Bimba-1 ready to face Moscow, winter, or hell itself side by side."
      }
    ],
    next: "week_after_weekday"
  },

  darya_ch_6_b: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Dreamy Blush", emote: "🥐" } },
        protagMood: "Gentle Smile",
        text: "Releasing one hand to gently brush three star-shaped snowflakes from her thick auburn eyelashes, I smile down at her."
      },
      {
        speaker: "bolbochan",
        text: "\"Ripping monastery gates off hinges sounds exhausting, Dasha. Once we outwit Moscow this spring, what do you say to a quiet cottage with cherry trees—where you knead cinnamon buns effortlessly and I keep the ledger and build bread ovens?\""
      },
      {
        speaker: "darya",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Beaming With Joy!", emote: "🥹" } },
        text: "\"A bakery?! Oh, Petro—I knead fifty kilos of rye dough in ten minutes flat! And you in a white apron with flour on that aristocratic mustache? Deal—hundred times deal!\""
      },
      {
        text: "She pulls me down for a quick, fierce forehead kiss that bumps my spectacles adorably askew before springing upright and hoisting me onto my boots with one hand."
      },
      {
        speaker: "darya",
        text: "\"Nobody touches my future master baker! Come on, Partner—let's go conquer today's shift!\""
      },
      {
        protagMood: "Flour-Dusted Future",
        text: "Adjusting my spectacles, I decide a peaceful village bakery beside Darya Gromova might outshine every Academy chair on earth."
      }
    ],
    next: "week_after_weekday"
  },

  darya_ch_6_c: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "darya", mood: "Unbreakable Bond", emote: "✨" } },
        protagMood: "Zaporozhian Oath",
        text: "Drawing our interlaced hands against my chest right over my heartbeat, I meet her amber gaze without a shadow of doubt."
      },
      {
        speaker: "bolbochan",
        text: "\"And I swear to you on my father's name, Darya: my equations in that reactor hall are building a key, not a chainsmith's hammer. When March comes, every soldier of the 312th and you beside me will walk out under open sky.\""
      },
      {
        speaker: "darya",
        sfx: "heart",
        stage: { center: { char: "darya", mood: "Proud Tearful Smile", emote: "💗" } },
        text: "\"...Gods, no wonder Chumak salutes your name like an old hetman's. Squeeze my hand once more before we get up, Petro—for luck.\""
      },
      {
        text: "I kiss her warm gloved knuckles in the rosy dawn light, then pull her upright from the drift and straighten her crooked *ushanka* fur hat."
      },
      {
        speaker: "darya",
        text: "\"Alright, Chief Designer! Sparring passed with honors—let's go make Bimba-1 purr!\""
      },
      {
        protagMood: "Unconquered",
        text: "Behind us in the snowbank remain two intertwined outlines—proof that steel and equations make an unbeatable alliance."
      }
    ],
    next: "week_after_weekday"
  },

  // =========================================================================
  // 2. MARTA "FRAU BLITZ" LINDEMANN — CHUUNIBYOU PRODIGY (CH 1–6)
  // =========================================================================

  marta_ch_1: {
    bg: "lab",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Ascending the Spire",
        protagEmote: "⚡",
        text: "High above the converted Tsarist Orthodox monastery stone nave—where the cylindrical cyan-glowing reactor **Bimba-1** hums between frescoed archangels—winds a narrow spiral stair to the old choir loft."
      },
      {
        sfx: "geiger",
        text: "Nobody from the regular physics pool dares climb up here without rubber-soled galoshes. Twin three-foot **Jacob's ladders** crackle with rising arcs of violet lightning, ozone hangs thick enough to curl my mustache, and an industrial cooling fan has been bolted to the floorboards at forty-five degrees purely for dramatic wind effects."
      },
      {
        stage: { center: { char: "marta", mood: "Billowing Lab-Coat Cape!", emote: "⚡" } },
        speaker: "marta",
        text: "\"MWAHAHAHAHA! TREMBLE, YE MORTAL EIGENVALUES OF EUCLIDEAN SPACE! FOR FRAU BLITZ HAS UNSEALED THE SEVENTH HARMONIC OF THE AETHER!\""
      },
      {
        text: "Perched precariously atop a three-legged wooden drafting stool stands twenty-two-year-old **Marta Lindemann**—oversized white lab coat snapping behind her like Count Dracula's opera cape in the fan blast, brass welding goggles crooked over wild dark bangs, brandishing a bakelite soldering wand at Bimba-1 below."
      },
      {
        speaker: "bolbochan",
        protagMood: "Impeccable Deadpan",
        text: "\"Good afternoon, Fräulein Lindemann. Should I fetch holy water, or merely the Tuesday capacitor impedance logs?\""
      },
      {
        stage: { center: { char: "marta", mood: "Startled Goggle Slip!", emote: "😳" } },
        speaker: "marta",
        text: "\"GAAH! *Ahem*—I mean, AH, HERR DOKTOR BOLBOCHAN! Thou hast ascended to my High-Voltage Sanctum at the precise astronomical conjunction! Mind the green wire by your boot, it bites at four kilovolts!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Stepping Neatly Over Wire",
        text: "\"Duly circumvented. Though I confess curiosity as to how Europe's youngest nonlinear oscillator prodigy traveled from the Kaiser Wilhelm Institute in Berlin to an Orthodox choir loft in the Urals.\""
      },
      {
        stage: { center: { char: "marta", mood: "Indignant Genius Rant", emote: "💢" } },
        speaker: "marta",
        text: "\"BAH! Berlin was full of pompous Prussian fossils! In thirty-eight, Herr Professor Heisenberg scoffed that a nineteen-year-old girl from Prague couldn't normalize coupled wave matrices—so I corrected his third chalk line AND hurled my Waterman inkwell straight onto his suede oxfords before catching the night train east!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Approving Nod",
        text: "\"A thoroughly sound peer-review rebuttal. And Moscow's hospitality?\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Outraged Hand-Waving", emote: "😤" } },
        text: "\"EVEN MORE ILLITERATE! Last winter, three turnip-headed NKVD mail censors kicked down my dormitory door waving my quantum perturbation notebooks—screaming that my capital Greek **Sigmas** (Σ) were secret sideways Luftwaffe lightning runes! SIX MONTHS IN LUBYANKA FOR SUMMATION NOTATION, PETRO!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Dry Sympathy",
        text: "\"Consider yourself fortunate you were not integrating triple contour integrals; they would have charged you with plotting submarine tunnels. Show me what your coils are feeding into Bimba-1.\""
      },
      {
        flash: true,
        sfx: "geiger",
        stage: { center: { char: "marta", mood: "Triumphant Cackle!", emote: "🔮" } },
        text: "Beaming with manic pride, Marta slams shut a porcelain knife-switch! Instantly, a breathtaking, whisper-quiet halo of royal-purple Tesla corona sparks blossoms around Bimba-1's upper torus ring below—smoothing the reactor's harmonic jitter by twelve percent!"
      },
      {
        speaker: "marta",
        text: "\"BEHOLD! Zero arc-flash! Pure resonant phase-locking! Even Heisenberg's stained shoes must kneel before my—*urp*—why are there three of your magnificent mustaches spinning clockwise...?\""
      },
      {
        music: "tender",
        stage: { center: { char: "marta", mood: "22-Hour Caffeine Crash!!", emote: "💫" } },
        text: "Beside her oscilloscope sits a tally chalked onto the stone parapet: **HOURS SINCE SLEEP: 22. REAL FOOD CONSUMED: ZERO.** Like a marionette whose strings have just been snipped, the Dark Empress of Eigenvalues sways sideways and topples clean off her tall drafting stool toward the stone floor!"
      },
      {
        protagMood: "Lightning Reflexes",
        text: "Dropping my clipboard instantly, I lunge two strides across the choir loft."
      }
    ],
    choicePrompt: "Marta is plummeting off her stool in a 22-hour blood-sugar crash! How do you catch her?",
    choices: [
      {
        label: "Sweep her gently into your arms, tuck your warm coat beneath her head, and feed her rationed sugar cubes.",
        tag: "Marta +14💗 | Gentleman Care",
        effects: { affection: { marta: 14 }, bimba: 6 },
        next: "marta_ch_1_a"
      },
      {
        label: "Catch her midair in full operatic pose: \"STEADY THYSELF, DARK EMPRESS! THE FOURTH DIMENSION NEEDS THY SIGMAS!\"",
        tag: "Marta +15💗 | Match Her Chuunibyou!",
        effects: { affection: { marta: 15 }, bimba: 5, suspicion: -2 },
        next: "marta_ch_1_b"
      },
      {
        label: "Catch her smoothly, switch off her dangerous Jacob's ladders, and issue an official 'Chief Designer's Sleep Decree.'",
        tag: "Marta +11💗 | Core +8 | Responsible",
        effects: { affection: { marta: 11 }, bimba: 8 },
        next: "marta_ch_1_c"
      }
    ]
  },

  marta_ch_1_a: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Caught & Sleepy Blink", emote: "😳" } },
        protagMood: "Chivalrous Catch",
        text: "I catch her four inches above the cold flagstones—she weighs scarcely more than a winter overcoat and a stack of journals—and settle her carefully onto the choir bench wrapped inside my wool jacket."
      },
      {
        speaker: "bolbochan",
        text: "\"Easy, Fräulein Lindemann. Even supreme rulers of the Aether remain bound by mammalian glucose metabolism. Open—two canteen sugar cubes and warm rosehip tea from my flask.\""
      },
      {
        speaker: "marta",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Chewing Sugar Like a Squirrel", emote: "🐿️" } },
        text: "\"*Mmph... crunch...* W-Wait... why am I wrapped in cedar-smelling wool? Did I perish gloriously and ascend to Valhalla?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Amusement",
        text: "\"Merely the choir bench of Object-404. And your violet corona stabilization on Bimba-1 is genuine brilliance, Marta—cleanest harmonic damping I have seen since Kharkiv.\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Glowing Behind Goggles", emote: "💗" } },
        text: "\"...You called it brilliant. Without stealing my circuit diagram OR yelling at my Sigmas... *yawn*... You may remain my Chief Arch-Chancellor forever, Petro...\""
      },
      {
        text: "Clutching my coat lapels up to her nose, Prague's fiercest mad scientist falls fast asleep within ten seconds, snoring like a contented kitten."
      }
    ],
    next: "week_after_weekday"
  },

  marta_ch_1_b: {
    bg: "lab",
    music: "comedy",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Dramatic Dip Catch!!", emote: "⚡" } },
        protagMood: "Grand Operatic Baritone",
        text: "Sweeping her up in a flawless tango dip right in front of the roaring cooling fan so both our coats billow dramatically above glowing Bimba-1, I summon my finest Kyiv conservatory baritone."
      },
      {
        speaker: "bolbochan",
        text: "\"FALTER NOT, O EMPRESS OF NONLINEAR EIGENVALUES! SHOULD THOU COLLAPSE NOW, WHO SHALL HUMILIATE HEISENBERG'S OXFORDS ACROSS THE ASTRAL PLANE?!\""
      },
      {
        speaker: "marta",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Dazzled Crimson Sparkle!!", emote: "🤩" } },
        text: "\"*GASP!* HE SPEAKS THE HIGH TONGUE OF APOCALYPTIC SCIENCE!! Oh, mein Gott—and look at that jawline angle from below—am I hallucinating from ozone poisoning?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Winking Gentleman",
        text: "\"Purely hypoglycemic, Your Imperial Majesty. Consume this sacred crystalline sucrose cube immediately, lest our Pact of the Purple Torus perish before supper.\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Flustered Cackle", emote: "😳" } },
        text: "\"A-ACCEPTED! *nom*... Hmph! Finally, a co-conspirator worthy of my genius! Put me gently on that cushion, Herr Doktor—my knees have mysteriously liquefied!\""
      },
      {
        text: "Even half-asleep with a sugar cube in her cheek, Marta beams up at me as if she has just discovered a brand-new fundamental particle."
      }
    ],
    next: "week_after_weekday"
  },

  marta_ch_1_c: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Pouting Bundle", emote: "😤" } },
        protagMood: "Stern Thesis Advisor",
        text: "Catching her neatly by the shoulders before her brass goggles hit the oscilloscope, I power down both Jacob's ladders, sit her safely on a quilted crate, and tear a crisp sheet from my Chief Designer pad."
      },
      {
        speaker: "bolbochan",
        text: "\"Official Directive 0404-M: 'Specialist Lindemann's twelve-percent harmonic damping breakthrough is hereby logged with distinction—and she is ordered to consume one bowl of hot soup and eight hours of horizontal sleep immediately.' Signed, P. Bolbochan.\""
      },
      {
        speaker: "marta",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Reading Slip Twice!", emote: "🥺" } },
        text: "\"...Wait. You logged the breakthrough under *my* name? In Berlin the senior professors always erased the junior girl's name before printing...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Unbending Honor",
        text: "\"Thieves of equations belong in the same circle of hell as thieves of grain, Marta. Every discovery you make in this hall bears your name.\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Folding Note Into Pocket", emote: "💗" } },
        text: "\"...Hmph! Very well, Herr Chief Designer! Frau Blitz shall honor thy sleep decree—right after you walk me to the canteen so I don't bump into pillars!\""
      },
      {
        text: "Holding lightly onto my coat cuff for balance, she follows me down the spiral stair without a single protest."
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // MARTA CHAPTER 2: STAINED GLASS, CHARLES BRIDGE & THE CLOCKMAKER'S MASK
  // -------------------------------------------------------------------------
  marta_ch_2: {
    bg: "lab",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Midnight Reverie",
        text: "Twenty-three hundred hours in the silent monastery nave of Bimba-1. The day shift has marched back to barracks; only the deep, cathedral-blue Cherenkov luminescence of the cylindrical core washes across Tsarist stained-glass lancets high overhead."
      },
      {
        text: "Carrying a warm poppy-seed roll saved from dinner in a napkin, I climb quietly to the choir loft—and pause on the top step."
      },
      {
        stage: { center: { char: "marta", mood: "Quiet & Unguarded", emote: "🌙" } },
        text: "The theatrical cooling fan is switched off. Her oversized white 'cape' hangs neatly over a chair. Sitting cross-legged beneath a stained-glass window with her knees hugged to her chin, Marta looks every bit her true twenty-two years—turning a faded sepia postcard slowly between ink-stained fingers."
      },
      {
        speaker: "marta",
        text: "\"...I heard your boot step on the seventh stone, Petro. Everyone else stomps; you walk like someone trying not to wake a sleeping house.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentle Voice",
        text: "\"Notice that, did you? No booming 'Frau Blitz' aria tonight?\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Wry Soft Smile", emote: "😔" } },
        text: "\"Vocal cords unionized after ten P.M. Sit beside me? Wait—is that a real poppy-seed roll?! Oh, bless Ukraine and all her bakeries...\""
      },
      {
        text: "As I sit beside her against the cool stone balustrade and break the warm roll in half, she tilts the sepia postcard into the cyan reactor light: gothic stone towers rising above mist-wreathed river arches studded with baroque saints."
      },
      {
        speaker: "bolbochan",
        protagMood: "Recognizing Beauty",
        text: "\"Karlův most. Charles Bridge over the Vltava in Prague.\""
      },
      {
        speaker: "marta",
        text: "\"Three streets east of that tower stood *Hodinarství Lindemann*—my father Jakob's horological workshop. He repaired seventeenth-century astronomical clocks, turret escapements, tiny silver pocket-chronometers... When I was six, I cut my teeth sorting brass gear-trains by tooth ratio on his workbench.\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Quiet Grief", emote: "💧" } },
        text: "\"On March fourteenth, nineteen thirty-nine—twelve hours before German tanks rolled across Prague—Papa sewed his mother's gold ring into my coat lining, pushed me onto the midnight train toward Warsaw and Berlin university friends, and stayed behind to lock his shop. Two weeks later, the Gestapo seized every clock on his shelves... and I haven't had a single letter since.\""
      },
      {
        protagMood: "Shared Exile",
        speaker: "bolbochan",
        text: "\"I know the weight of a silent postbox, Marta. Truly.\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Whispering Her Secret", emote: "🔍" } },
        text: "\"Want to know why I scream 'MWAHAHA' and wear welding goggles indoors, Petro? Because in Lubyanka and here, as long as NKVD guards and pompous Moscow academicians think Marta Lindemann is a harmless, screeching lunatic obsessed with comic-book lightning...\""
      },
      {
        speaker: "marta",
        text: "\"...none of them look closely enough at Winding Schematic Four to notice I machined a **seventeen-microsecond phase hysteresis** into the primary trigger ring—making Bimba-1 physically incapable of coupling into an uncontrolled prompt detonation!\""
      },
      {
        protagMood: "Stunned Respect",
        text: "Beneath the cyan glow of the reactor, I stare at the quiet clockmaker's daughter beside me—realizing that behind the theatrical 'Frau Blitz' cape beats a mind as brave and subversive as my own."
      }
    ],
    choicePrompt: "Marta just entrusted you with her life's secret beneath the stained glass. How do you respond?",
    choices: [
      {
        label: "Show her your own hidden Kyiv Phase-Key equations—uniting clockmaker and physicist as true partners.",
        tag: "Marta +16💗 | Core +6 | Secret Pact!",
        effects: { affection: { marta: 16 }, bimba: 6, suspicion: -3 },
        next: "marta_ch_2_a"
      },
      {
        label: "Adjust her crooked spectacles tenderly and tell her Jakob Lindemann would be overwhelmingly proud of her.",
        tag: "Marta +15💗 | Deep Comfort",
        effects: { affection: { marta: 15 }, suspicion: -2 },
        next: "marta_ch_2_b"
      },
      {
        label: "Tell her of Kyiv's golden domes over the Dnipro and vow to walk Charles Bridge together when Europe is free.",
        tag: "Marta +14💗 | Shared Homeland Dream",
        effects: { affection: { marta: 14 }, samizdat: 1 },
        next: "marta_ch_2_c"
      }
    ]
  },

  marta_ch_2_a: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Gasp of Wonder!", emote: "😮" } },
        protagMood: "Brother in Conspiracy",
        text: "Opening the leather spine of my pocket slide-rule case, I slide out a thin cigarette-paper strip bearing three lines of Krawtchouk orthogonal matrix transformations and hold it beside her schematic."
      },
      {
        speaker: "bolbochan",
        text: "\"Look at your seventeen-microsecond hysteresis alongside my boundary condition, Marta. You built the escapement pawl—and I have been building the mathematical key cylinder. Together, nobody in Moscow can ever fire Bimba-1 as a butcher's weapon.\""
      },
      {
        speaker: "marta",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Misty Starry Eyes", emote: "🥹" } },
        text: "\"...*Mein Gott.* They fit together to six decimal places! All year I thought I was sabotaging monsters completely alone in the dark...\""
      },
      {
        text: "Impulsively her ink-stained fingers catch my sleeve, resting her cheek briefly, warmly against my upper arm."
      },
      {
        speaker: "marta",
        text: "\"You aren't allowed to leave me behind now, Herr Doktor. A master lock needs both halves of its mechanism.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Vow",
        text: "\"Synchronized to the microsecond, Marta. Eat your poppy-seed roll while it's still warm.\""
      }
    ],
    next: "week_after_weekday"
  },

  marta_ch_2_b: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Blushing Softly", emote: "😳" } },
        protagMood: "Gentle Warmth",
        text: "Reaching out slowly, I straighten the slightly bent left wire of her reading spectacles and brush a smudge of charcoal graphite from beneath her eye with my thumb."
      },
      {
        speaker: "bolbochan",
        text: "\"Jakob Lindemann spent his life building delicate brass escapements to measure heaven's order, Marta. His daughter is using that exact craft to keep heaven from falling on innocent cities. He would burst with pride.\""
      },
      {
        speaker: "marta",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Sniffling Into Roll", emote: "💗" } },
        text: "\"...Unfair, Petro! You're supposed to be stoic and sarcastic—if you talk gently like Papa did, my nose gets red and Frau Blitz loses all terrifying credibility!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Smile",
        text: "\"Both ladies—loud Frau Blitz by day and brave Marta of Prague at midnight—have my highest esteem.\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Tiny Shy Smile", emote: "🌸" } },
        text: "\"...You're my favorite person in this whole frozen country, Petro. Don't let it inflate your mustache.\""
      },
      {
        text: "Under the stained-glass archangels, we finish our shared poppy-seed roll in companionable, glowing peace."
      }
    ],
    next: "week_after_weekday"
  },

  marta_ch_2_c: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Listening Closely", emote: "✨" } },
        protagMood: "Kyiv Memory",
        speaker: "bolbochan",
        text: "\"In Kyiv, when spring mist rises off the Dnipro at dawn, St. Andrew's Church looks like it is floating above green chestnut clouds—not unlike your Vltava towers here.\""
      },
      {
        speaker: "bolbochan",
        text: "\"Keep that postcard safe, Marta. Tyrants always look eternal right before their gears strip. One evening soon, you will show me your father's street in Prague—and then I shall buy you coffee in Kyiv.\""
      },
      {
        speaker: "marta",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Pinky-Promise Out!", emote: "💗" } },
        text: "\"Real Viennese-roast coffee? With whipped cream and zero chicory turnips?! Hook pinkies right now, Herr Doktor—that is a binding Central European treaty!\""
      },
      {
        text: "Smiling, I link my little finger solemnly with hers above the sepia postcard of Charles Bridge."
      },
      {
        speaker: "marta",
        text: "\"Treaty ratified! And tomorrow morning at nine sharp, pretend I'm scary again so the guards don't get suspicious!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Solemn Bow",
        text: "\"I shall tremble on cue, Your Imperial Majesty.\""
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // MARTA CHAPTER 3: THE GREAT ACORN-ESPRESSO CYCLOTRON MELTDOWN
  // -------------------------------------------------------------------------
  marta_ch_3: {
    bg: "lab",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Olfactory Suspicion",
        protagEmote: "☕",
        text: "Eleven-fifteen on a bleak Wednesday morning in the Bimba-1 monastery reactor hall: something smells suspiciously delicious—and catastrophically pressurized."
      },
      {
        text: "Usually our laboratory smells of transformer oil, beeswax insulation, and damp Ural limestone. Right now, drifting down from Auxiliary Magnet Alcove Three comes the unmistakable, intoxicating aroma of toasted hazelnuts, dark cocoa, and superheated steam—accompanied by a rising supersonic whine!"
      },
      {
        stage: { center: { char: "marta", mood: "Mad Barista Panic!!", emote: "😱" } },
        speaker: "marta",
        text: "\"HERR DOKTOR! CODE CRIMSON! MY RELATIVISTIC VACUUM SIPHON HAS ENTERED NON-NEWTONIAN FROTH RESONANCE!\""
      },
      {
        shake: true,
        text: "Rounding the stone iconostasis pillar at a brisk trot, I behold a monument to caffeinated hubris."
      },
      {
        text: "Marta has lashed three heavy-walled Pyrex vacuum distillation bulbs, a coiled copper microwave waveguide, crushed roasted Ural acorns, chicory root, and two smuggled squares of Klava's pre-war Belgian dark chocolate **directly across the eddy-current induction coils of Bimba-1's secondary cyclotron magnet**!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Appalled Admiration",
        text: "\"Marta! You wired a coffee percolator into a forty-kilogauss particle accelerator?! That brass gauge is passing nine atmospheres!\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Clutching Goggles!", emote: "💥" } },
        text: "\"CANTEEN CHICORY TASTED LIKE BOILED SOCKS, PETRO! My calculations predicted gentle magnetic induction heating at ninety-two Celsius—I forgot toasted acorn oils form a ferromagnetic emulsion under high flux! IF THAT PYREX DOME RUPTURES, HALF THE REACTOR HALL WILL BE PAINTED IN SUPERSONIC MOCHA!\""
      },
      {
        music: "crisis",
        shake: true,
        stage: {
          left: { char: "valeria", mood: "Approaching Catwalk!", emote: "💢" },
          center: { char: "marta", mood: "Frozen in Terror!", emote: "😨" }
        },
        text: "Worse than explosion—fifty feet away on the upper iron gallery, crisp leather NKVD jackboots ring out! Major Valeria Voronova pauses mid-patrol, her aristocratic nose twitching sharply in the air!"
      },
      {
        speaker: "valeria",
        text: "\"...Halt! Why does Sector Three of my top-secret nuclear facility smell like a Parisian patisserie?! Bolbochan! Lindemann! What are you distilling behind Magnet Three?!\""
      },
      {
        speaker: "marta",
        text: "\"WE'RE DOOMED! SHE'LL CONFISCATE MY CHOCOLATE AND SHIP ME TO SIBERIA WITH ZERO ESPRESSO!\""
      },
      {
        protagMood: "Emergency Thermodynamics",
        speaker: "bolbochan",
        text: "\"Silence and hand me those leather crucible tongs, Fräulein! Adiabatic expansion—now!\""
      },
      {
        shake: true,
        flash: true,
        text: "Moving like a wartime surgeon, I decouple the cyclotron shunt switch, plunge a copper bypass coil into a bucket of crushed courtyard snow to condense excess vapor pressure silently, and crack the Venturi petcock three degrees—decanting three thick, velvety streams of mahogany-crema acorn-mocha straight into white porcelain lab crucibles!"
      },
      {
        music: "comedy",
        stage: {
          left: { char: "valeria", mood: "Rounding Pillar!", emote: "🤨" },
          center: { char: "marta", mood: "Froth on Nose Tip!", emote: "😳" }
        },
        text: "Pressure needle drops smoothly to zero! Only two problems remain: three steaming porcelain crucibles of contraband mocha sit in plain sight—and a tiny dab of rich brown crema foam sits squarely on the cute upturned tip of Marta's nose as Major Voronova marches into the alcove!"
      },
      {
        speaker: "valeria",
        text: "\"AHA! Explain those steaming crucibles immediately, Prisoner 0404!\""
      }
    ],
    choicePrompt: "Major Voronova is staring straight at three steaming crucibles of Cyclotron Mocha! Your move?",
    choices: [
      {
        label: "Present Valeria a crucible as 'Colloidal Tannin-Theobromine Brain Tonic'—then wipe the foam off Marta's nose!",
        tag: "Marta +14💗 | Valeria +4 | Suspicion -5",
        effects: { affection: { marta: 14, valeria: 4 }, suspicion: -5, bimba: 4 },
        next: "marta_ch_3_a"
      },
      {
        label: "Pull Marta behind the warm capacitor bank first—wiping her nose with your handkerchief before facing Valeria!",
        tag: "Marta +15💗 | Close Call Blush!",
        effects: { affection: { marta: 15 }, bimba: 3, suspicion: -2 },
        next: "marta_ch_3_b"
      },
      {
        label: "Demonstrate how the magnetohydrodynamic siphon actually improved Magnet Three's cooling efficiency by 9%!",
        tag: "Marta +12💗 | Core +9% | Genius Cover",
        effects: { affection: { marta: 12 }, bimba: 9, suspicion: -4 },
        next: "marta_ch_3_c"
      }
    ]
  },

  marta_ch_3_a: {
    bg: "lab",
    music: "comedy",
    lines: [
      {
        protagMood: "Unflappable Sommelier",
        speaker: "bolbochan",
        text: "\"Right on schedule for quality inspection, Comrade Major. Allow me to present Specialist Lindemann's high-extraction Acorn-Theobromine Cognitive Stimulant—formulated to boost night-shift calculation speed by twenty-eight percent.\""
      },
      {
        stage: {
          left: { char: "valeria", mood: "Suspicious Sip... OMG!", emote: "😳" },
          center: { char: "marta", mood: "Holding Breath!", emote: "🤐" }
        },
        text: "Valeria takes one cautious, commanding sip from the warm porcelain crucible—and her severe crimson eyebrows shoot halfway to her cap visor at the velvety chocolate-hazelnut richness."
      },
      {
        speaker: "valeria",
        text: "\"*Ahem!* ...Acceptable viscosity, Bolbochan! Deliver one crucible to my office at fourteen hundred daily for... chemical auditing! Carry on!\""
      },
      {
        stage: { left: null, center: { char: "marta", mood: "Nose Wiped—EEP!", emote: "🍅" } },
        sfx: "heart",
        text: "The instant Valeria's boots recede up the stairs, I turn to my partner-in-crime, gently dab the speck of mocha crema off the tip of Marta's nose with my clean linen handkerchief, and clink my porcelain crucible against hers."
      },
      {
        speaker: "marta",
        text: "\"P-Petro! Warn a girl before deploying close-range handkerchief maneuvers! ...Though *mein Gott*, taste that crema—we are culinary Titans!\""
      },
      {
        protagMood: "Connoisseur's Sip",
        text: "Sipping supersonic cyclotron mocha from lab porcelain beside a blushing prodigy, I concede Vienna itself has been surpassed."
      }
    ],
    next: "week_after_weekday"
  },

  marta_ch_3_b: {
    bg: "lab",
    music: "comedy",
    lines: [
      {
        stage: { left: null, center: { char: "marta", mood: "Whispering Close!", emote: "😳" } },
        protagMood: "Sleight of Hand",
        text: "Sliding an iron radiation baffle across the siphon in half a second, I draw Marta behind the tall brass capacitor rack, sweep my thumb gently across the tip of her nose to erase the incriminating foam, and step smoothly out alone with a single decoy beaker of water."
      },
      {
        speaker: "bolbochan",
        text: "\"Merely scorching beeswax coil varnish on Magnet Three, Comrade Major. Already cooled in snow.\""
      },
      {
        text: "Satisfied after a brisk glance at the water beaker, Valeria clicks her heels and marches back toward her office—leaving me to duck back behind the warm humming capacitors where Marta sits clutching both hidden mocha crucibles, red down to her collar."
      },
      {
        speaker: "marta",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Steaming Redder Than Coffee", emote: "💗" } },
        text: "\"Y-You wiped foam off my nose with your bare thumb and lied to an NKVD Major without your pulse rising one beat! What ARE you made of, Herr Doktor?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Wink",
        text: "\"Fifty percent Ukrainian stubbornness, fifty percent desperation for decent espresso. Cheers, Frau Blitz.\""
      },
      {
        speaker: "marta",
        text: "\"*Clink!* ...Cheers, my dashing accomplice~.\""
      }
    ],
    next: "week_after_weekday"
  },

  marta_ch_3_c: {
    bg: "lab",
    music: "lab",
    lines: [
      {
        stage: {
          left: { char: "valeria", mood: "Baffled by Math", emote: "😵" },
          center: { char: "marta", mood: "Playing Along Smugly!", emote: "😎" }
        },
        protagMood: "Academic Authority",
        speaker: "bolbochan",
        text: "\"Observe the thermometer on Magnet Three, Comrade Major: Specialist Lindemann's closed-loop organic phase-change condenser just lowered eddy-current coil temperatures by nine degrees Celsius.\""
      },
      {
        speaker: "marta",
        text: "\"PRECISELY! Organic tannin-colloid heat transfer! Totally un-drinkable industrial coolant—definitely DO NOT touch our two test crucibles, Major!\""
      },
      {
        speaker: "valeria",
        text: "\"Hmph! Well, see that it doesn't stain the Tsarist frescoes, Moscow hates repainting expenses! Dismissed!\""
      },
      {
        stage: { left: null, center: { char: "marta", mood: "Giggling & Blushing", emote: "😆" } },
        text: "Once the gallery clears, I hand Marta a napkin for the cute dot of foam on her nose while we toast our genuine nine-degree magnet cooling upgrade."
      },
      {
        speaker: "marta",
        sfx: "heart",
        text: "\"Wait—my snow-bucket condenser coil *actually* cooled Magnet Three?! Hah! Even our accidental coffee crimes advance physics, Petro!\""
      },
      {
        protagMood: "Patent Approved",
        text: "On the back of a napkin, I solemnly co-sign Patent #001 for the **Lindemann–Bolbochan Magneto-Mocha Cycle**."
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // MARTA CHAPTER 4: THE 1760 ABBOT'S GHOST, KLAVA'S HAM & 20 MINUTES LOCKED IN
  // -------------------------------------------------------------------------
  marta_ch_4: {
    bg: "boiler",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Skeptical Rationalist",
        text: "Midnight in the ancient vaulted sub-crypt connecting Bimba-1's foundations to the monastery boiler cellars: superstition has paralyzed the night-shift technicians."
      },
      {
        text: "Three glassblowers and two conscript sentries swear on their mothers' icons that at midnight, the bricked-up 1760 tomb of Tsarist Abbot Filaret emits eerie groans, glowing green phantom eyes, and sulfur smoke!"
      },
      {
        stage: { center: { char: "marta", mood: "Ghost-Hunter Goggles!!", emote: "👻" } },
        speaker: "marta",
        text: "\"PATHETIC MEDIEVAL CREDULITY! Fear not, Petro—with my portable Helmholtz Ectoplasm-Detector and your unflappable mustache, we shall subject Abbot Filaret to merciless empirical falsification!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Looking Down at Sleeve",
        text: "\"An inspiring manifesto, Frau Blitz—though empirical falsification might proceed faster if you were not clutching my left coat sleeve with both hands like a shipwreck survivor.\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Clinging Tighter!", emote: "😳" } },
        text: "\"I-I AM GROUNDING OUR ELECTROSTATIC POTENTIAL SO PHANTOMS CANNOT IONIZE YOU! *CLANG!*—EEP!! WHAT WAS THAT?!\""
      },
      {
        text: "Around a mossy limestone arch drifts a thin wisp of aromatic blue smoke... and out of a carved stone niche stare two luminous emerald eyes!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Sniffing the Ectoplasm",
        text: "\"Fascinating. Unless eighteenth-century Russian Orthodox abbots crossed over into the afterlife marinated in garlic, juniper berries, and hickory-smoked pork fat...\""
      },
      {
        stage: { center: { char: "marta", mood: "Baffled Blink", emote: "🐱" } },
        text: "*Mrrrow.* Out of the shadow trots a plump, one-eared monastery tabby cat wearing a reflective brass boiler tag around its neck—guarding a disguised brick chimney vent where Quartermaster Klava has been secretly cold-smoking six glorious links of black-market Ukrainian *kovbasa* sausage!"
      },
      {
        speaker: "marta",
        text: "\"...THE ECTOPLASM IS SMOKED HAM?! Klava turned Abbot Filaret's crypt into a delicatessen—WAIT, SHH! Jackboots on the cellar stairs!\""
      },
      {
        music: "crisis",
        shake: true,
        text: "An unscheduled midnight interior guard patrol rounds the upper landing with flashlights! Caught without after-hours basement passes, Marta and I duck swiftly inside a narrow seventeenth-century stone vestment closet beside the arch—"
      },
      {
        shake: true,
        protagMood: "Mechanically Trapped",
        protagEmote: "🔒",
        text: "*CLICK—CLUNK.* The heavy oak door swings shut behind us, and two hundred years of rusted Tsarist iron spring-latch drop squarely into the exterior staple—locking us inside a stone niche measuring precisely twenty-six inches wide!"
      },
      {
        music: "tender",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Pressed Chest-to-Chest!!", emote: "🍅" } },
        text: "Pitch darkness. Warm scent of hickory smoke, ozone, and Marta's chamomile soap. In twenty-six inches of space, the fearless Ghost-Empress is pressed flush against my waistcoat from collarbone to knee—her brass goggles bumping softly against my chin."
      },
      {
        speaker: "marta",
        text: "\"...*whispers*... P-Petro? The patrol walked past... why isn't the handle turning from the inside?!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Calm Low Whisper",
        text: "\"Exterior monastic penance latch, Marta. Klava runs her boiler check at zero-zero-twenty—meaning we are guests of Abbot Filaret for approximately twenty minutes.\""
      },
      {
        text: "In the dark, I feel a sudden, tiny tremor run through her small shoulders—not cold, I realize instantly, but the memory of pitch-black Lubyanka punishment cells."
      }
    ],
    choicePrompt: "Locked chest-to-chest in the pitch-dark stone closet for twenty minutes, how do you care for Marta?",
    choices: [
      {
        label: "Hold your luminous green radium-dial pocket watch between you like a tiny star and hold her close.",
        tag: "Marta +16💗 | Deep Emotional Care",
        effects: { affection: { marta: 16 }, suspicion: -3 },
        next: "marta_ch_4_a"
      },
      {
        label: "Let her rest her burning cheek against your waistcoat while whispering soothing Maxwell equations.",
        tag: "Marta +15💗 | Cozy & Heart-Melting",
        effects: { affection: { marta: 15 }, bimba: 4 },
        next: "marta_ch_4_b"
      },
      {
        label: "Tease the 'Ghost-Empress' gently about her racing heartbeat—then pick the iron latch with your slide rule!",
        tag: "Marta +13💗 | Clever Escape + Sausage!",
        effects: { affection: { marta: 13 }, rubles: 5, suspicion: -4 },
        next: "marta_ch_4_c"
      }
    ]
  },

  marta_ch_4_a: {
    bg: "boiler",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Lit by Tiny Green Star", emote: "✨" } },
        protagMood: "Gentle Sanctuary",
        text: "Slipping one hand into my waistcoat pocket, I draw out my father's old railway watch—its painted radium numerals glowing like a tiny emerald constellation between our faces—and wrap my other arm protectively around her back."
      },
      {
        speaker: "bolbochan",
        text: "\"This is not Lubyanka, Marta. You have light, you have air, and I am right here with you.\""
      },
      {
        speaker: "marta",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Melting Into Hug", emote: "🥹" } },
        text: "\"...How do you always know without me saying a word, Petro? ...Hold me just like that. Actually, twenty minutes feels awfully short now.\""
      },
      {
        text: "Resting her forehead right beneath my chin in the soft green watch-glow, her breathing slows into peaceful warmth—until eighteen minutes later *CLICK!* Klava swings the oak door open with a wicked grin."
      },
      {
        stage: {
          left: { char: "klava", mood: "Smug Eyebrow Wiggle", emote: "😉" },
          center: { char: "marta", mood: "Scarlet Explosion!!", emote: "🍅" }
        },
        speaker: "klava",
        text: "\"Well, well~ Hunting ghosts in my sausage closet, darlings? Take half a ring of garlic *kovbasa* as hush money and don't mind me!\""
      },
      {
        speaker: "marta",
        text: "\"IT WAS PURELY AN ELECTROSTATIC CONTAINMENT INCIDENT, KLAVA!—though yes, hand over the garlic sausage!\""
      }
    ],
    next: "week_after_weekday"
  },

  marta_ch_4_b: {
    bg: "boiler",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Ear Pressed to Heart", emote: "💗" } },
        protagMood: "Soothing Baritone",
        text: "Gently slipping the uncomfortable brass goggles off her forehead so she can rest her cheek flat against the warm wool over my chest, I murmur Maxwell's curl equations for electromagnetic waves—*'Let there be light'* in differential form."
      },
      {
        speaker: "marta",
        sfx: "heart",
        text: "\"...Del cross E equals negative partial B over partial t... *sigh*... Wait a second, Petro. Why is *your* heart beating faster right under my ear too?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Honest Confession",
        text: "\"Because a very charming twenty-two-year-old physicist is currently hugging my ribs in a twenty-six-inch cupboard, Fräulein.\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Muffled Squeak!", emote: "😳" } },
        text: "\"*Mmph!!* D-Don't admit things that smoothly in the dark, there's nowhere for me to run away and cackle!\""
      },
      {
        text: "When Klava unlocks the latch fifteen minutes later to check her smoker, Marta emerges thoroughly pink-cheeked, cozy, and refusing to let go of my sleeve all the way back upstairs."
      },
      {
        protagMood: "Ghost-Hunt Concluded",
        text: "Empirical conclusion: zero Tsarist ghosts, one very warm heart."
      }
    ],
    next: "week_after_weekday"
  },

  marta_ch_4_c: {
    bg: "boiler",
    music: "comedy",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Indignant Whisper!", emote: "💢" } },
        speaker: "bolbochan",
        protagMood: "Teasing Gentleman",
        text: "\"Curious reading on my ribcage, Ghost-Empress. Either Abbot Filaret is drumming Morse code inside this closet, or your pulse just crossed one hundred and thirty.\""
      },
      {
        speaker: "marta",
        sfx: "heart",
        text: "\"T-THAT IS RESONANT ACOUSTIC ECHO FROM THE LIMESTONE, YOU HANDSOME MENACE! Unlock us before I spontaneously combust!\""
      },
      {
        text: "Smiling in the dark, I slide the thin steel cursor spring off my pocket slide rule, feed it carefully through the quarter-inch oak door crack, and lift the heavy iron latch bar—*CLACK!*"
      },
      {
        stage: {
          left: { char: "klava", mood: "Surprised with Sausages", emote: "😮" },
          center: { char: "marta", mood: "Dazzled Admiration!", emote: "🤩" }
        },
        text: "We step smoothly out into the smoky cellar right as Klava arrives—who laughs so hard at our lockpicking ingenuity she tips us five rubles' worth of warm smoked sausage on the spot!"
      },
      {
        speaker: "marta",
        text: "\"HA! No dungeon in Christendom can hold Frau Blitz and her Slide-Rule Phantom! Save me the crispy end of that sausage, Petro!\""
      },
      {
        protagMood: "Midnight Picnic",
        text: "Feasting on warm contraband garlic sausage beneath Bimba-1, we agree Abbot Filaret is the tastiest ghost in Russia."
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // MARTA CHAPTER 5: FRENCH ROMANCE NOVEL & THE OSCILLOSCOPE HEART-RATE DUEL
  // -------------------------------------------------------------------------
  marta_ch_5: {
    bg: "lab",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Summoned for Science",
        text: "Nineteen-thirty in the upper choir loft of Bimba-1: Marta has hung a hand-lettered sign on the balustrade reading **DO NOT DISTURB — CLASSIFIED BIOPHYSICAL TRIAL IN PROGRESS**."
      },
      {
        stage: { center: { char: "marta", mood: "Suspiciously Serious!", emote: "🧐" } },
        text: "Even stranger: she has combed her silver-white bob, tied a neat violet ribbon from a capacitor box at her throat, and sits beside a gleaming dual-beam **cathode-ray oscilloscope** while clutching a pink, rose-perfumed French paperback!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Recognizing Contraband",
        text: "\"*Les Soupirs du Marquis*... Unless my eyes deceive me, Marta, that novel comes directly from Major Voronova's 'locked' confiscation drawer.\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Clearing Throat Loudly!", emote: "😳" } },
        text: "\"PURELY BORROWED FOR LITERATURE REVIEW, HERR DOKTOR! Sit down on Chair B and roll up your left cuff immediately!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Obediently Rolling Cuff",
        text: "\"Dare I ask what parameter we are measuring tonight?\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Strapping Electrodes!", emote: "⚡" } },
        text: "\"MUTUAL CARDIAC PERTURBATION! Look: since our closet incident, my concentration has suffered an unacceptable 14% daydreaming variance whenever you stroke your mustache or solve integrals! This French novel claims 'adult romantic tension' makes hearts flutter uncontrollably—BAH! Unquantified literary hogwash!\""
      },
      {
        text: "With brisk laboratory solemnity, she straps a silver-chloride pulse electrode with conductive gel onto my left wrist, straps the matching Channel Two lead onto her own tiny ink-smudged wrist, and switches on the green phosphor CRT screen."
      },
      {
        sfx: "geiger",
        text: "Two glowing green waveform traces march steadily across the glass grid: **TRACE A (BOLBOCHAN): 64 BPM**. **TRACE B (LINDEMANN): 86 BPM**."
      },
      {
        speaker: "bolbochan",
        protagMood: "Observing Baseline",
        text: "\"Fascinating. Notice Trace B is already twenty-two beats above resting equilibrium before the experiment has commenced.\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Blushing Hypothesis!", emote: "💢" } },
        text: "\"CALIBRATION OFFSET FROM CLIMBING STAIRS! Now silence—according to Chapter Seven of *Le Marquis*, I shall execute Three Proven Seductive Stimuli upon you while maintaining icy Prussian-Czech detachment! First person whose trace crosses 120 BPM loses!\""
      },
      {
        music: "tango",
        stage: { center: { char: "marta", mood: "Trying 'Sultry Gaze'!!", emote: "👀" } },
        text: "Sliding her stool fifteen centimeters from my knees, Marta pushes her spectacles down her nose, leans forward trying desperately to imitate a Parisian femme fatale—winking with both eyes by mistake—and whispers in a theatrical voice:"
      },
      {
        speaker: "marta",
        text: "\"*...Oh, Petro... thy eigenvalues are so magnificently orthogonal tonight...* HAH! Look at the screen—wait, WHY IS YOUR TRACE ONLY AT SEVENTY-TWO?! ARE YOU CARVED OUT OF KYIV GRANITE?!\""
      },
      {
        protagMood: "Turnabout Protocol",
        speaker: "bolbochan",
        text: "\"A valiant Stimulus One, Fräulein. However, true scientific method requires testing reciprocity. Allow me a single control input.\""
      },
      {
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Wrist Kissed—CRITICAL!!", emote: "🍅" } },
        text: "Gently catching her small right hand in mine, I turn her palm upward, brush my thumb over the silver electrode strap on her inner wrist, press my warm lips softly right over her pulse point—and murmur in low velvet German: *\"Du bist bezaubernd, meine kleine Marta.\"*"
      },
      {
        shake: true,
        flash: true,
        text: "*BEEP—BEEP—BEEEEEEP—POP!!* On the oscilloscope screen, **TRACE B (LINDEMANN)** rockets vertically off the phosphor grid past **148 BPM**, overloads the vertical amplifier vacuum tube in a tiny shower of pink sparks, and puffs out a curl of sweet white smoke!"
      }
    ],
    choicePrompt: "Marta just blew an oscilloscope vacuum tube from sheer blushing tachycardia! What do you do?",
    choices: [
      {
        label: "Point out that your own Trace A jumped right before the tube blew—and kiss her forehead tenderly.",
        tag: "Marta +17💗 | Mutual Confession!",
        effects: { affection: { marta: 17 }, bimba: 4 },
        next: "marta_ch_5_a"
      },
      {
        label: "Cup her burning cheeks in both hands: \"Hypothesis confirmed—shall we run Trial Two without wires?\"",
        tag: "Marta +16💗 | Bold Romance!",
        effects: { affection: { marta: 16 }, suspicion: -2 },
        next: "marta_ch_5_b"
      },
      {
        label: "Solemnly enter 'Catastrophic Cute-Physicist Resonance' in her lab logbook while holding her hand.",
        tag: "Marta +14💗 | Adorable Banter + Core",
        effects: { affection: { marta: 14 }, bimba: 6 },
        next: "marta_ch_5_c"
      }
    ]
  },

  marta_ch_5_a: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Hiding Behind Paperback!", emote: "🙈" } },
        speaker: "marta",
        text: "\"I-IT WAS A FAULTY SOVIET PENTODE TUBE! VOLTAGE SPIKE FROM THE HYDRO DAM! NOBODY SAW 148 BEATS PER MINUTE!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Soft Confession",
        text: "\"Lower the French novel an inch, Marta. Had your pentode survived two seconds longer, you would have observed Trace A climbing past one hundred and ten the moment you tied that violet ribbon in your hair for me.\""
      },
      {
        speaker: "marta",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Peeking Over Book", emote: "🥺" } },
        text: "\"...You noticed the capacitor ribbon? ...And *your* heart jumped too?\""
      },
      {
        text: "Gently lowering *Les Soupirs du Marquis* from her scarlet face, I brush back her dark bangs and press a slow, warm kiss to her forehead."
      },
      {
        speaker: "bolbochan",
        text: "\"Peer review confirms the attraction is strictly symmetric, Fräulein Lindemann.\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Melting Happy Puddle", emote: "🥰" } },
        text: "\"...Best blown vacuum tube in the history of physics. Don't unstrap our wrists for five more minutes, Petro...\""
      }
    ],
    next: "week_after_weekday"
  },

  marta_ch_5_b: {
    bg: "lab",
    music: "tango",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Steam Coming Out Ears!!", emote: "♨️" } },
        protagMood: "Devastating Charm",
        text: "Unclipping the smoking electrode leads smoothly, I cup both her warm cheeks in my hands while her hazel eyes spin like twin gyroscopes behind her glasses."
      },
      {
        speaker: "bolbochan",
        text: "\"Electronic instrumentation appears inadequate for the magnitude of this phenomenon, Marta. Shall we advance directly to Chapter Eight without fragile glass tubes?\""
      },
      {
        speaker: "marta",
        sfx: "heart",
        text: "\"C-CHAPTER EIGHT?! In Chapter Eight the Marquis kisses her right against the observatory telescope—EEP!\""
      },
      {
        text: "Kissing the corner of her parted lips lightly enough to leave her breathless without overwhelming her, I steady her trembling elbows as she clutches my waistcoat."
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Dazed Genius", emote: "💗" } },
        text: "\"...Okay. French novelists know *one* or two legitimate things about physics. Save the full telescope experiment for when we pass our final trials, promise?\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Gentleman's Word",
        text: "\"Logged and scheduled, my dear.\""
      }
    ],
    next: "week_after_weekday"
  },

  marta_ch_5_c: {
    bg: "lab",
    music: "comedy",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Pelting Graph Paper!", emote: "💢" } },
        protagMood: "Diligent Scribe",
        text: "Keeping my fingers laced warmly with hers with my left hand, I pick up her fountain pen with my right and record the result neatly in her hardcover experiment log."
      },
      {
        speaker: "bolbochan",
        text: "\"'19:44 Hours: Subject B experienced spontaneous nonlinear cardiac resonance upon German vocal input, destroying Tube 6J7. Conclusion: Subject B is scientifically adorable.'\""
      },
      {
        speaker: "marta",
        sfx: "heart",
        text: "\"ADORABLE IS NOT AN SI UNIT, HERR DOKTOR!! Give me that pen—no, don't let go of my other hand while I'm scolding you!\""
      },
      {
        stage: { center: { char: "marta", mood: "Secretly Treasuring Log", emote: "😊" } },
        text: "Even as she huffs indignantly, she carefully blots the wet ink dry rather than crossing out a single word—and slips Major Voronova's French paperback back into her pocket to return before morning."
      },
      {
        speaker: "marta",
        text: "\"...Next week I'm building an oscilloscope with a *thousand*-volt scale. Then you'll see!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Looking Forward To It",
        text: "\"I await replication eagerly, Frau Blitz.\""
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // MARTA CHAPTER 6: BELLTOWER AURORA & THE BOLBOCHAN-LINDEMANN PAPER
  // -------------------------------------------------------------------------
  marta_ch_6: {
    bg: "courtyard",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Beneath the Stars",
        text: "Midnight atop the snow-crusted stone cupola of St. Nicholas Monastery's highest belltower: minus eighteen degrees, crystal-clear skies, and a rare solar storm painting curtains of emerald and violet **aurora borealis** across the Ural horizon."
      },
      {
        stage: { center: { char: "marta", mood: "Awestruck Under Aurora", emote: "🌌" } },
        text: "Bundled in double sheepskin coats beside a brass fluxgate magnetometer, Marta and I watch the needle dance in exact sympathy with the shimmering green ribbons overhead."
      },
      {
        speaker: "marta",
        text: "\"...Look at the vertical Z-component, Petro. Zero ground-wave reflection! Our upper-ionosphere coupling integral is completely real!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Triumphant Quiet",
        text: "\"Do you realize what we just proved, Marta? When Moscow demands a full-power field discharge of Bimba-1 in March, your oscillator ring and my Kyiv Phase-Key can invert the entire shockwave straight up magnetic field lines—turning their terrible weapon into fifty square miles of harmless, dazzling aurora.\""
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Laughing Into Night Sky!", emote: "✨" } },
        text: "\"THE BIGGEST LIGHT SHOW SINCE CREATION! Moscow's generals will think they broke into the Fourth Dimension while not a single sparrow falls out of a pine tree!\""
      },
      {
        text: "Switching on a hooded pocket flashlight, I reach inside my coat and draw out a slim, hand-stitched morocco-leather notebook disguised inside the cloth covers of a *1936 People's Commissariat Steam-Valve Table*."
      },
      {
        speaker: "bolbochan",
        protagMood: "Presenting Masterpiece",
        text: "\"Before history scatters blueprints or commissars stamp lies over our work, open page three, Marta.\""
      },
      {
        stage: { center: { char: "marta", mood: "Reading Title Page...", emote: "😮" } },
        text: "With gloved hands trembling slightly, she flips past two dummy steam tables to reveal thirty pages of luminous calligraphy penned in waterproof India ink:"
      },
      {
        text: "**ON NON-DESTRUCTIVE MAGNETO-HARMONIC PHASE INVERSION IN COUPLED TOROIDAL RESONATORS — *The Bolbochan–Lindemann Effect*. By Dr. Petro M. Bolbochan (Kyiv) & Dr. Marta J. Lindemann (Prague).**"
      },
      {
        speaker: "marta",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Tears Behind Goggles", emote: "🥹" } },
        text: "\"...*The Bolbochan–Lindemann Effect.* And you wrote *Doktor* Marta Lindemann... Petro, Berlin expelled me three months before my defense...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Academic & Personal Devotion",
        text: "\"By every standard of Kyiv, Prague, Göttingen, and Cambridge, these thirty pages outrank ten ordinary doctorates, Marta. Once we cross into free Europe, we submit this copy directly to Niels Bohr in Copenhagen.\""
      },
      {
        text: "Dropping the flashlight gently into her coat pocket, Marta throws both arms fiercely around my neck under the swirling green aurora—burying her cold nose and warm tears against my scarf."
      },
      {
        speaker: "marta",
        text: "\"No 'Frau Blitz' right now, Petro. Just Marta. Promise me—really promise—that when we turn the sky green in March, we run away together? We'll oil every rusty gear in my father's clocktower in Prague, and walk under your chestnut blossoms in Kyiv, and argue over espresso every morning until we're eighty!\""
      },
      {
        protagMood: "Full Heart",
        text: "Above the barbed wire of Object-404, emerald light ripples from horizon to zenith like an open road home."
      }
    ],
    choicePrompt: "Under the midnight Ural aurora atop the belltower, how do you seal your vow with Marta?",
    choices: [
      {
        label: "Slide her brass goggles onto her forehead and kiss her deeply beneath the emerald aurora.",
        tag: "Marta +18💗 | Aurora Kiss!",
        effects: { affection: { marta: 18 }, bimba: 6 },
        next: "marta_ch_6_a"
      },
      {
        label: "Engrave 'P.B. + M.L. — Kyiv & Prague' inside the bronze monastery bell rim as your eternal timestamp.",
        tag: "Marta +16💗 | Clockmaker's Vow",
        effects: { affection: { marta: 16 }, samizdat: 1, bimba: 5 },
        next: "marta_ch_6_b"
      },
      {
        label: "Wrap both of you inside one warm coat in the sheltered arch and plan your joint Stockholm lecture.",
        tag: "Marta +15💗 | Core +7 | Suspicion -3",
        effects: { affection: { marta: 15 }, bimba: 7, suspicion: -3 },
        next: "marta_ch_6_c"
      }
    ]
  },

  marta_ch_6_a: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Aurora Kiss!!", emote: "💋" } },
        protagMood: "Timeless Promise",
        text: "Gently lifting the iconic brass welding goggles onto her cap and wiping a warm tear from her cheek before the frost can touch it, I tilt her face up toward the green sky."
      },
      {
        speaker: "bolbochan",
        text: "\"Every clock in Prague, every chestnut blossom in Kyiv, and eighty years of morning arguments over coffee, Marta. I swear it.\""
      },
      {
        sfx: "heart",
        text: "I kiss her tenderly, unhurriedly beneath the dancing aurora—feeling her rise onto her tiptoes on the snowy stone, holding onto my lapels as if anchoring herself to the happiest coordinate in space-time."
      },
      {
        speaker: "marta",
        stage: { center: { char: "marta", mood: "Dazzled & Glowing", emote: "🥰" } },
        text: "\"...148 beats per minute was an underestimate, Petro. My heart just entered relativistic orbit.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Fond Smile",
        text: "\"Hold onto our leather notebook, Dr. Lindemann. Spring is almost here.\""
      },
      {
        text: "Hand in gloved hand, the co-authors of the Bolbochan–Lindemann Effect descend from the stars ready to outshine Moscow."
      }
    ],
    next: "week_after_weekday"
  },

  marta_ch_6_b: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Watching Engraving", emote: "✨" } },
        protagMood: "Master Horologist",
        text: "Drawing my tungsten-carbide glass-scribing pen from my breast pocket, I reach inside the sheltered lip of the great 1740 bronze monastery bell overhead and etch clean, tiny clockmaker's script into the metal:"
      },
      {
        text: "***P.B. + M.L. • KYIV — PRAGUE • ∞***"
      },
      {
        speaker: "marta",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Tracing Letters Softly", emote: "🥹" } },
        text: "\"...An infinity symbol between Kyiv and Prague! Even when they ring this bell a hundred years from now, every chime will carry our resonance out over the mountains!\""
      },
      {
        text: "Turning in my arms, she presses a quick, glowing kiss right beneath my mustache before hugging the hidden leather manuscript to her chest."
      },
      {
        speaker: "marta",
        text: "\"Wait till Heisenberg reads *our* hyphenated effect in Copenhagen—I'll bring a spare inkwell just in case!\""
      },
      {
        protagMood: "Amused Accomplice",
        text: "Laughing softly into the frosty night, I wrap an arm around my brilliant co-author and guide her down the icy steps."
      }
    ],
    next: "week_after_weekday"
  },

  marta_ch_6_c: {
    bg: "courtyard",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "marta", mood: "Tucked Under Coat", emote: "💗" } },
        protagMood: "Warm Shelter",
        text: "Unbuttoning my outer sheepskin coat so she can tuck squarely inside against my ribs out of the summit breeze, I hold her close beneath the wind-sheltered stone arch."
      },
      {
        speaker: "bolbochan",
        text: "\"First order of post-war business in Stockholm: deciding whether you wear the welding goggles with evening velvet when King Gustaf hands us the medal.\""
      },
      {
        speaker: "marta",
        sfx: "heart",
        stage: { center: { char: "marta", mood: "Happy Giggle", emote: "😊" } },
        text: "\"Gold-plated brass goggles AND emerald velvet! While you stand beside me looking devastatingly aristocratic in white tie! Oh, Petro... I've never felt safe dreaming past tomorrow until tonight.\""
      },
      {
        text: "Kissing the crown of her silver-white hair while green sky-fire shimmers across the snow, we linger five quiet minutes above a world that can no longer cage our minds."
      },
      {
        speaker: "marta",
        text: "\"Let's go hide our paper behind the stained-glass saint, Partner. March belongs to us.\""
      },
      {
        protagMood: "Ready for Dawn",
        text: "With the Bolbochan–Lindemann Effect safe inside leather covers, the countdown to freedom begins."
      }
    ],
    next: "week_after_weekday"
  },

  // =========================================================================
  // 3. KLAVDIYA "KLAVA" ZAITSEVA — TEASING ONEE-SAN SMUGGLER (CH 1–6)
  // =========================================================================

  klava_ch_1: {
    bg: "boiler",
    music: "jazz",
    clearStage: true,
    note: "roentgenizdat",
    lines: [
      {
        protagMood: "Subterranean Connoisseur",
        protagEmote: "🎷",
        text: "Twenty-two hundred hours behind Furnace Number Two in Object-404's sub-basement boiler room: three rhythmic taps with a brass wrench against Steam Pipe Seven slide open a false brick coal-chute bulkhead."
      },
      {
        text: "Stepping duck-headed through the warm opening, one leaves Joseph Stalin's grey empire entirely behind and enters **Little Odessa**."
      },
      {
        note: "roentgenizdat",
        text: "Salvaged burgundy velvet curtains from an Imperial Wagon-Lit sleeping car drape the stone walls; amber vacuum bulbs glow inside empty Cognac bottles; and spinning at 78 RPM atop a hand-cranked gramophone is a **translucent blue hospital chest X-ray**—Duke Ellington's muted brass *'Caravan'* etched directly across somebody's ghostly left clavicle and ribcage."
      },
      {
        stage: { center: { char: "klava", mood: "Teasing Speakeasy Queen", emote: "😉" } },
        speaker: "klava",
        text: "\"Evening, handsome~ Come in and shut the bricks before the draft chills my samovar! Like the new platter? Fresh *roentgenizdat*—music on ribs, trimmed with manicure scissors from Sverdlovsk Surgical Ward Four!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Polished Appreciation",
        text: "\"Exquisite acoustics, Klavdiya—though whoever donated that ribcage appears to have survived a healed sixth-rib fracture and smoked far too much Crimean tobacco.\""
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Musical Laugh", emote: "🍸" } },
        text: "\"Hah! Trust my favorite Kyiv aristocrat to diagnose the rhythm section! Sit on the velvet crate, Petro darling—pouring you real Georgian caravan tea laced with two thimbles of Odessa sour-cherry ratafia.\""
      },
      {
        text: "Usually **Quartermaster Klavdiya 'Klava' Zaitseva** lounges like a purring emerald-eyed cat who owns every padlock between here and the Black Sea. Tonight, however, once she places the steaming glass in my hand, her playful wink fades into quiet, electric seriousness."
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Serious & Gentle", emote: "📩" } },
        text: "\"Drink a sip first, Petro. Because what I pulled off the railway telegraph wire two hours ago is going to shake even those steel nerves of yours.\""
      },
      {
        protagMood: "Heart Stopping",
        text: "Reaching beneath a false bottom in her sewing tin, Klava slides a folded square of translucent purple carbon-copy railway dispatch tissue across the crate."
      },
      {
        speaker: "bolbochan",
        protagMood: "Whispered Disbelief",
        text: "\"...Dalstroy Far East Transport Authority. Special Winter Transfer Manifest, Magadan Port to Irkutsk Yard Three...\""
      },
      {
        shake: true,
        text: "Line Fourteen jumps off the tissue paper as if branded in white fire: **PRISONER #8814 — BOLBOCHAN, MYKOLA P. (BORN 1881, MASTER STEAM-LOCOMOTIVE ENGINEER). PULLED FROM UPPER KOLYMA SEIMCHAN CAMP; ASSIGNED MOBILE BOILER-REPAIR BRIGADE 14, TRANS-BAIKAL SPUR.**"
      },
      {
        music: "tender",
        protagMood: "Cracked Stoicism",
        protagEmote: "💧",
        speaker: "bolbochan",
        text: "\"...He is alive. Four winters in Kolyma without a single postcard—the camp commandant returned our parcels stamped 'NO SUCH ADDRESSEE' in forty-one... My father is alive, Klava.\""
      },
      {
        stage: { center: { char: "klava", mood: "Warm Squeeze of Hand", emote: "💗" } },
        text: "Before I realize my thumb is trembling against the faceted tea glass, Klava covers both my hands with hers—warm, steady, smelling faintly of cinnamon and machine oil."
      },
      {
        speaker: "klava",
        text: "\"Wartime Lend-Lease locomotives started cracking cylinder heads in minus-forty Siberian frost, sweetheart. Even the NKVD realized dead gold-miners can't weld American steam engines—so they pulled old masters like your papa onto heated repair trains!\""
      },
      {
        music: "jazz",
        stage: { center: { char: "klava", mood: "Playful Smile Returning", emote: "😏" } },
        speaker: "klava",
        text: "\"Now don't look at me with those devastating misty grey eyes or I'll lose my hard-hearted Odessa smuggler license~ Information on this market isn't free, Chief Designer. How are you paying your Quartermaster tonight?\""
      }
    ],
    choicePrompt: "Klava just gave you back hope for your father's life. How do you repay the Queen of Little Odessa?",
    choices: [
      {
        label: "Rise, bow like a pre-war Kyiv gentleman, and sweep her into a smooth ballroom foxtrot to Duke Ellington!",
        tag: "Klava +15💗 | Cellar Foxtrot!",
        effects: { affection: { klava: 15 }, suspicion: -2 },
        next: "klava_ch_1_a"
      },
      {
        label: "Build her a precision impedance-matched copper shortwave wave-guide on the spot so you can reach Irkutsk!",
        tag: "Klava +13💗 | Samizdat +2 | Core +4",
        effects: { affection: { klava: 13 }, samizdat: 2, bimba: 4 },
        next: "klava_ch_1_b"
      },
      {
        label: "Kiss her warm knuckles with genuine emotion and pledge half your specialist ruble stipend to her network.",
        tag: "Klava +14💗 | Sincere Chivalry",
        effects: { affection: { klava: 14 }, rubles: -5, samizdat: 1, suspicion: -3 },
        next: "klava_ch_1_c"
      }
    ]
  },

  klava_ch_1_a: {
    bg: "boiler",
    music: "jazz",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Pleasantly Surprised!", emote: "😳" } },
        protagMood: "Pechersk Cavalier",
        text: "Carefully folding my father's manifest over my heart, I rise from the crate, turn up the brass horn of the X-ray gramophone, and offer Klava a crisp, pre-war Kyiv ballroom bow."
      },
      {
        speaker: "bolbochan",
        text: "\"Gold would insult such news, Klavdiya. May a grateful son of Kyiv request the remainder of Duke Ellington's ribcage?\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Purring in Your Arms", emote: "💃" } },
        text: "\"Ooh, my~ Usually it's *me* sweeping shy men off their feet! Mind the low steam pipe, Professor—and show an Odessa girl what Pechersk dancing looks like!\""
      },
      {
        text: "Sliding my right palm firmly to the small of her waist, I guide her effortlessly across ten square feet of warm coal-cellar flagstone—gliding, pivoting, and dipping inches beneath glowing copper pipes while muted Harlem trumpets purr."
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Genuine Blush!", emote: "💗" } },
        text: "\"...Lord have mercy, Petro. Smooth lead, iron spine, and eyes that actually listen... Keep dancing like that and I'll start charging you *discounts*.\""
      },
      {
        protagMood: "Grateful Heart",
        text: "As the needle whispers into the center run-out groove of the blue X-ray, neither of us steps back right away."
      }
    ],
    next: "week_after_weekday"
  },

  klava_ch_1_b: {
    bg: "boiler",
    music: "jazz",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Intrigued Schemer", emote: "🔧" } },
        protagMood: "Master Radio Engineer",
        text: "Spotting her hidden Hallicrafters Lend-Lease shortwave transceiver tucked behind a sack of dried peas—currently crippled by a crude iron-wire aerial—I roll up my sleeves and reach for a coil of quarter-inch copper tubing."
      },
      {
        speaker: "bolbochan",
        text: "\"Reading intercepted mail is step one, Klava. Give me twenty minutes with your soldering iron to bend a quarter-wave folded dipole tuned to seven megahertz—and by next month, we can bounce Morse code straight off the night ionosphere to Irkutsk.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Eyes Sparkling Green!", emote: "✨" } },
        text: "\"Direct two-way skip straight to Uncle Solomon at Irkutsk Yard Three?! Oh, Petro darling, talk dirty electromagnetic physics to me every night!\""
      },
      {
        text: "Leaning over my shoulder close enough that her dark curls brush my cheek while I solder silver-lead joints, she feeds me sips of cherry-spiked tea whenever both my hands are occupied."
      },
      {
        speaker: "klava",
        text: "\"Look at the receiver hiss drop already! We're going to find your papa's exact train car, handsome—I guarantee it.\""
      },
      {
        protagMood: "Hope Ignited",
        text: "For the first night in four years, Kolyma feels less like a tomb and more like a lock waiting to be picked."
      }
    ],
    next: "week_after_weekday"
  },

  klava_ch_1_c: {
    bg: "boiler",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Caught Off Guard!", emote: "😳" } },
        protagMood: "Unfeigned Gratitude",
        text: "Lifting both her warm, wrench-calloused hands to my lips, I press an unhurried, deeply respectful kiss across her knuckles before laying five crisp specialist ruble notes beside the samovar."
      },
      {
        speaker: "bolbochan",
        text: "\"For four years I carried my father's memory like a funeral candle, Klavdiya. Tonight you handed me back a living man. Whatever my mind or hands can ever build for you in this place is yours.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Blushing Beneath Wink", emote: "💗" } },
        text: "\"...Hey now, no fair shooting straight through a girl's cynicism like that! In Odessa, when someone kisses your hand, they're usually trying to slip your wristwatch off!\""
      },
      {
        text: "Yet she tucks only half the rubles into her tin for telegraph bribes, sliding the rest firmly back into my breast pocket with a lingering pat right over my heart."
      },
      {
        speaker: "klava",
        text: "\"Family news is on the house for friends, Petro. Come back Thursday—we have a winter railway puzzle to crack together~.\""
      },
      {
        protagMood: "Lighter Step",
        text: "Walking back toward the barracks through falling snow, my boots feel ten pounds lighter."
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // KLAVA CHAPTER 2: SUBMARINE FOOT-PEDAL GAUGE & THE ADMIRAL'S BATHTUB
  // -------------------------------------------------------------------------
  klava_ch_2: {
    bg: "lab",
    music: "comedy",
    clearStage: true,
    lines: [
      {
        protagMood: "Supply Bottleneck",
        text: "Ten-thirty inside the cramped brass-lined maintenance crawlspace directly beneath the glowing cyan base of **Bimba-1** in the monastery reactor hall."
      },
      {
        text: "According to Official Kremlin Requisition Form 88-B, the high-precision differential pressure manometer required to keep Bimba-1's heavy-water cooling loop from burping radioactive steam is scheduled for delivery in **November 1947**."
      },
      {
        stage: { center: { char: "klava", mood: "Smuggling Brass Treasure!", emote: "🔧" } },
        speaker: "klava",
        text: "\"Knock-knock under the floorplates, Professor~ Room for one gorgeous Quartermaster and forty pounds of captured Kriegsmarine brass?\""
      },
      {
        text: "Sliding smoothly onto the wooden creeper mat beside me in the glowing blue crawlspace, Klava unwraps an oiled canvas bundle—revealing a gleaming, jewel-beveled **German U-boat depth-and-ballast foot-pedal gauge** stamped *Kiel 1941*!"
      },
      {
        speaker: "bolbochan",
        protagMood: "Engineering Delight",
        text: "\"Phosphor-bronze Bourdon tube, zero-hysteresis vernier dial, AND a manual foot-treadle bypass valve! Klava, we are eight hundred miles from the nearest salt water—how on earth did a U-boat gauge reach the Urals?!\""
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Nostalgic Odessa Grin", emote: "😏" } },
        text: "\"Traded two crates of Ural ball bearings to a Navy salvage Boatswain passing through Sverdlovsk! Hold the rosin-core solder steady near Flange Two, handsome—this reminds me of Summer '36 on Moldavanka Street in Odessa, when I sold Rear Admiral Pomidorov **his own brass bathtub three times**!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Soldering Iron Poised",
        text: "\"Three separate transactions for one identical tub? Pray illuminate the economics while I tin this capillary joint.\""
      },
      {
        speaker: "klava",
        music: "jazz",
        stage: { center: { char: "klava", mood: "Counting on Fingers!", emote: "✌️" } },
        text: "\"Well! First, the pompous old walrus ordered his orderly to dump his tarnished Tsarist claw-foot brass tub in the alley as 'ideologically decadent scrap.' My cousin Pasha polished the lions' paws with lemon juice—and sold it back to Madame Pomidorova that afternoon as 'Genuine French Empire Brass' for three hundred rubles!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Suppressing Chuckle",
        text: "\"Transaction One: arbitrage via citrus polish. And Transaction Two?\""
      },
      {
        speaker: "klava",
        text: "\"Next month, Naval Audit threatened to inspect officers' quarters for bourgeois luxuries! Panicking, the Admiral paid *me* fifty rubles to haul the 'French' tub away at midnight—whereupon we enameled the inside white, stenciled *RED FLEET HYGIENE TRUST* on the side, and sold it to his flagship quartermaster for four hundred rubles!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Awestruck Economist",
        text: "\"Wait. Don't tell me how Transaction Three happened.\""
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Wiping Laugh Tear!", emote: "😂" } },
        text: "\"When the Admiral retired in October, his Junior Officers' Club pooled six hundred rubles to buy him a surprise farewell gift—so naturally I gilded the lion paws gold and delivered the EXACT SAME TUB back to his dacha with a brass plaque!!\""
      },
      {
        text: "In the narrow three-foot alcove beneath Bimba-1, rosin smoke curls sweetly between us; our shoulders press warmly together as I bolt the submarine foot-pedal onto the lower control frame."
      },
      {
        speaker: "klava",
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Close Whisper in Cyan Glow", emote: "😉" } },
        text: "\"Careful leaning across me with that wrench, Professor... down here out of Major Voronova's sightlines, people might think we aren't strictly calibrating pressure valves~.\""
      }
    ],
    choicePrompt: "Pressed shoulder-to-shoulder beneath glowing Bimba-1, how do you match Odessa's finest?",
    choices: [
      {
        label: "Pitch 'Transaction Four': selling Moscow's Commission their own scrap lead painted cyan as 'Quantum Ingots'!",
        tag: "Klava +14💗 | Laughing Partners | Core +6",
        effects: { affection: { klava: 14 }, bimba: 6, rubles: 5 },
        next: "klava_ch_2_a"
      },
      {
        label: "Steady her wrist near the hot solder joint—and quietly mention you know she spent last month's profits on inmate medicine.",
        tag: "Klava +15💗 | See Beneath Her Mask",
        effects: { affection: { klava: 15 }, bimba: 5, suspicion: -2 },
        next: "klava_ch_2_b"
      },
      {
        label: "Stand close behind her at the lower console to calibrate the U-boat foot-pedal under her boot together.",
        tag: "Klava +14💗 | Teasing Tables Turned!",
        effects: { affection: { klava: 14 }, bimba: 7 },
        next: "klava_ch_2_c"
      }
    ]
  },

  klava_ch_2_a: {
    bg: "lab",
    music: "comedy",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Delighted Cackle!", emote: "🤣" } },
        protagMood: "Deadpan Con-Artist",
        speaker: "bolbochan",
        text: "\"Amateur margins, Klavdiya. Come January, we coat three tons of rejected lead piping in luminous watch paint, stamp them *ISOTOPE-404 DESK WEIGHTS*, and charge Academician Krutov's Moscow delegation two thousand rubles per kilo.\""
      },
      {
        speaker: "klava",
        text: "\"*BWAHAHA—shh, cover my mouth before Valeria hears us under the grating!* Oh, Petro, you missed your calling—on Moldavanka Street you'd own three steamships and the Mayor's pocket watch by Tuesday!\""
      },
      {
        sfx: "geiger",
        text: "Stepping on the newly soldered U-boat brass foot-treadle, Bimba-1's cooling loop purrs to a rock-steady 4.2 atmospheres!"
      },
      {
        speaker: "klava",
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Fond Cheek Tap", emote: "💗" } },
        text: "\"Listen to our girl purr~ Five rubles split from the salvage bonus, partner—and save your lunch hour for me next week.\""
      },
      {
        protagMood: "Smooth Partner",
        text: "Helping her gracefully out from beneath the reactor skirt, I pocket five crisp rubles and a lingering Odessa wink."
      }
    ],
    next: "week_after_weekday"
  },

  klava_ch_2_b: {
    bg: "lab",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Caught Being Good!", emote: "😳" } },
        protagMood: "Quiet Perception",
        text: "Guiding her wrist gently clear of the hot copper manifold, I meet her emerald eyes in the soft blue Cherenkov glow."
      },
      {
        speaker: "bolbochan",
        text: "\"You always paint yourself as a ruthless Moldavanka profiteer, Klava. Yet Prof. Ostap told me yesterday who anonymously slipped sulfa drugs and six fresh Odessa lemons onto the infirmary cot when the young glassblower caught pneumonia.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Flustered Ear-Tuck", emote: "🌸" } },
        text: "\"...Tch! Old Ostap talks too much poetry! Sick glassblowers cut into my vacuum-tube supply chain—purely cold business investment, Petro!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Smile",
        text: "\"Of course. Cold-blooded lemon philanthropy. Your terrible reputation is safe with me, Klavdiya.\""
      },
      {
        speaker: "klava",
        text: "\"...You're dangerous when you look at me softly like that, Professor. Test the foot-pedal before I smudge my lipstick on your collar.\""
      },
      {
        text: "The U-boat gauge locks cleanly onto pressure—nearly as steady as the unspoken trust growing between us."
      }
    ],
    next: "week_after_weekday"
  },

  klava_ch_2_c: {
    bg: "lab",
    music: "tango",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Wait—Tables Turned?!", emote: "😳" } },
        protagMood: "Unflappable Proximity",
        text: "Emerging onto the narrow lower control catwalk, I step smoothly right behind Klava, rest one steady hand over hers on the brass throttle quadrant, and tap the side of my boot lightly against hers over the U-boat pedal."
      },
      {
        speaker: "bolbochan",
        text: "\"Two millimeters of feather-touch travel on the spring, Klavdiya. Depress gently on my count—and try not to let my proximity disturb your calibration.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Pink Ears!", emote: "🍅" } },
        text: "\"O-Oh? Turning my own teasing right back on me in broad reactor light, Dr. Bolbochan? Careful... Odessa girls never bluff first and never fold second...\""
      },
      {
        sfx: "geiger",
        text: "Yet her boot presses the brass submarine treadle in flawless unison with mine, locking Bimba-1's harmonic pressure needle dead-center in the green zone!"
      },
      {
        speaker: "klava",
        text: "\"...Dead-center! Hmph—ten points to Kyiv for nerve. Come down to Boiler Two soon so I can win the rematch~.\""
      },
      {
        protagMood: "Chivalrous Victory",
        text: "Watching the unflappable Underground Queen saunter off fanning her flushed neck with a wrench, I return contentedly to my equations."
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // KLAVA CHAPTER 3: THE FOUR-LOOP COPPER CRATE CON & CRIMEAN MUSCATEL
  // -------------------------------------------------------------------------
  klava_ch_3: {
    bg: "boiler",
    music: "crisis",
    clearStage: true,
    lines: [
      {
        protagMood: "Audit Emergency",
        protagEmote: "📦",
        text: "Fourteen-ten in the sub-basement Quartermaster Vault off the main boiler room: catastrophe carries a leather briefcase and pince-nez spectacles."
      },
      {
        stage: { center: { char: "klava", mood: "Whispered Emergency!", emote: "😱" } },
        speaker: "klava",
        text: "\"Petro! Thank heaven you're here—Sverdlovsk Regional NKVD Supply Auditor Sidorov arrived forty-eight hours early! He's wiping his galoshes upstairs right now to count **twelve sealed crates of Category-A electrolytic copper wire**!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Rapid Arithmetic",
        text: "\"Twelve crates on the ledger. Minus four wound into Bimba-1's harmonic coils, minus two traded for barracks stove pipes, minus three powering Zarechny's illicit radios... leaving us a physical inventory of precisely **three crates**.\""
      },
      {
        speaker: "klava",
        text: "\"Nine missing crates of strategic copper equals twenty-five years timber-felling in Kolyma for both of us! Tell me that famous Kyiv brain has a miracle inside your mustache!\""
      },
      {
        protagMood: "Topological Genius",
        text: "My eyes dart from the vault's L-shaped brick partition wall to the oiled coal-chute trapdoor hidden behind Shelf B, looping underneath the floorboards back to Loading Alcove A."
      },
      {
        speaker: "bolbochan",
        text: "\"Poincaré recurrence in a closed manifold, Klava! Auditor Sidorov counts linearly along the front aisle while stamping clipboard forms. If you stall him ninety seconds between rows with Odessa charm and French perfume, we slide, chalk-renumber, and hoist the **exact same three sixty-kilo crates in a circle four times**!\""
      },
      {
        music: "comedy",
        stage: { center: { char: "klava", mood: "Wicked Con-Queen Grin!", emote: "😈" } },
        speaker: "klava",
        text: "\"THE PERPETUAL COPPER MERRY-GO-ROUND! Grab the chalk rag and grease the chute, Professor—curtain's up!\""
      },
      {
        sfx: "stamp",
        text: "Down the stone steps marches pinch-faced Auditor Sidorov, tapping Crates #1, #2, and #3 with his iron rod—*STAMP! STAMP! STAMP!*—before Klava drapes herself dramatically across Ledger Desk B!"
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Theatrical Distraction!", emote: "💅" } },
        text: "\"Oh, Comrade Senior Auditor—before we turn the corner to Row Two, admire how impeccably your cross-column tare weights reconcile with Sverdlovsk Directive 19-Bis! Wait, did smudge get on your lapel? Look toward the light!\""
      },
      {
        shake: true,
        protagMood: "Silent Weightlifter",
        text: "Behind the brick partition I work like a silent phantom on greased rollers: sliding Crates #1–#3 down the trapdoor chute, wiping chalk '1, 2, 3' into crisp '4, 5, 6', heaving sixty-kilo pine boxes onto Row Two without a squeak—then repeating for '7, 8, 9' while Klava drops three pencils and argues passionately over decimal commas!"
      },
      {
        shake: true,
        text: "Loop Four ('10, 11, 12')! Klava ducks behind the shelf for five seconds to help me haul the final crate upright—her emerald eyes blazing with breathless, silent laughter inches from mine—two heartbeats before Sidorov rounds the final corner!"
      },
      {
        sfx: "stamp",
        text: "*STAMP! STAMP! STAMP!* *'Twelve crates verified intact, Quartermaster Zaitseva! Most orderly vault in the Urals!'* Sidorov clicks his briefcase shut and marches triumphantly upstairs!"
      },
      {
        music: "tango",
        stage: { center: { char: "klava", mood: "Breathless & Exhilarated!", emote: "🥂" } },
        text: "The instant the upper iron door clangs shut, Klava collapses laughing against Crate #12—pulling me by both lapels behind the stacked boxes and popping the wax cork off a dusty emerald bottle of **1937 Crimean Massandra Pink Muscatel**!"
      },
      {
        speaker: "klava",
        sfx: "heart",
        text: "\"TWELVE CRATES OUT OF THREE!! *huff*... Oh, Petro Bolbochan, my heart hasn't hammered this deliciously since I outran harbor customs in thirty-seven! Drink up, my brilliant partner-in-crime!\""
      }
    ],
    choicePrompt: "Flushed with adrenaline and stolen 1937 Crimean Muscatel behind Crate #12, how do you celebrate?",
    choices: [
      {
        label: "Clink tin cups of sweet Muscatel and pull the breathless Odessa schemer into a dangerously close embrace.",
        tag: "Klava +16💗 | Suspicion -6 | Sparks!",
        effects: { affection: { klava: 16 }, suspicion: -6, rubles: 8 },
        next: "klava_ch_3_a"
      },
      {
        label: "Sit her down on Crate #12 and rub her sore shoulders after hauling sixty-kilo boxes together.",
        tag: "Klava +15💗 | Suspicion -5 | Tender Care",
        effects: { affection: { klava: 15 }, suspicion: -5, bimba: 4 },
        next: "klava_ch_3_b"
      },
      {
        label: "Fashion an 'Order of the Perpetual Crate' medal from copper wire and pin it onto her blouse collar.",
        tag: "Klava +14💗 | Charming Wit + Rubles",
        effects: { affection: { klava: 14 }, suspicion: -5, rubles: 10 },
        next: "klava_ch_3_c"
      }
    ]
  },

  klava_ch_3_a: {
    bg: "boiler",
    music: "tango",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Pinned Happily Against Crate!", emote: "😳" } },
        protagMood: "Dashing Accomplice",
        text: "Taking a slow sip of honeyed Crimean Muscatel from her tin cup, I set the cup atop Crate #12 and brace one palm on the pine wood right beside Klava's cheek."
      },
      {
        speaker: "bolbochan",
        text: "\"Vintage thirty-seven Massandra—sunlight bottled on the southern coast of Crimea. Almost as intoxicating as watching you dazzle an NKVD auditor while stealing nine crates from under his nose.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Flushed & Breathless", emote: "💗" } },
        text: "\"...Careful, Professor. Keep looking at my mouth with muscatel on yours and we won't come out from behind Crate Twelve till dinner~.\""
      },
      {
        text: "Her fingers curl lightly into my waistcoat, resting her warm forehead against my shoulder while we catch our breath in the amber speakeasy glow."
      },
      {
        speaker: "klava",
        text: "\"Best heist partner east of Odessa. Split eight rubles from the saved copper fund—and save the second half of this bottle for just the two of us.\""
      },
      {
        protagMood: "Audit Passed",
        text: "Chalk dust brushed cleanly from my cuffs, I emerge from the vault with NKVD suspicion at an all-time low."
      }
    ],
    next: "week_after_weekday"
  },

  klava_ch_3_b: {
    bg: "boiler",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Melting Under Massage", emote: "😌" } },
        protagMood: "Attentive Gentleman",
        text: "Noticing her subtly roll her right shoulder after helping heave Loop Four's crate upright, I guide her onto a folded burlap sack atop the crate and knead the tight muscle cleanly through her wool cardigan."
      },
      {
        speaker: "bolbochan",
        text: "\"Even Odessa magicians obey Newtonian mechanics when lifting sixty kilos at an awkward angle. Relax your neck a moment, Klava.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        text: "\"*Mmmph...* Oh, sweet mother of pearl... Where on earth did a theoretical physicist learn hands like *that*?! Everybody in this camp comes to Klava wanting favors—nobody ever fusses over *me*...\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Quiet Warmth",
        text: "\"Consider that policy permanently amended as of today. Sip your Crimean wine.\""
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Soft Cheek Lean", emote: "💗" } },
        text: "\"...Keep spoiling me like this, Petro, and you'll ruin me for ordinary men forever.\""
      },
      {
        text: "Looking down at her contented smile in the warm boiler glow, I have zero intention of leaving her to ordinary men."
      }
    ],
    next: "week_after_weekday"
  },

  klava_ch_3_c: {
    bg: "boiler",
    music: "comedy",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Admiring Copper Star!", emote: "🌟" } },
        protagMood: "Master Jeweler",
        text: "Twisting a six-inch scrap of gleaming electrolytic copper wire with needle-nose pliers into a neat five-pointed star looped around an infinity twist, I pin it carefully onto her cardigan lapel."
      },
      {
        speaker: "bolbochan",
        text: "\"By authority of Poincaré Topology and Moldavanka Street: the Order of the Perpetual Crate, First Class—with Muscatel Cluster.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Touching Lapel Warmly", emote: "🥰" } },
        text: "\"Hah! Prettier than half the brooches in Odessa Opera House—and made by my favorite genius! Look how it catches the firelight!\""
      },
      {
        text: "Clinking our tin cups together with a soft musical ring, she slips ten saved black-market rubles into my coat pocket for our growing escape chest."
      },
      {
        speaker: "klava",
        text: "\"Next time Sidorov audits us, darling, we'll sell him his own briefcase before he hits the stairs!\""
      },
      {
        protagMood: "Decorated Conspirator",
        text: "All week long, Klava wears that tiny twisted copper star pinned right over her collarbone."
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // KLAVA CHAPTER 4: 2 AM IONOSPHERE MORSE CONTACT — "LIVE FREE, SON"
  // -------------------------------------------------------------------------
  klava_ch_4: {
    bg: "boiler",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Midnight Watch",
        text: "Zero-two-fifteen on a sub-zero January night behind Furnace Two: outside, a Ural blizzard howls across the monastery roof; down here, five amber radio vacuum tubes glow like tiny campfires in the dark."
      },
      {
        text: "Across the crate sits our modified Hallicrafters shortwave transceiver, wired into the tuned copper dipole aerial we snaked up Chimney Flue Four."
      },
      {
        speaker: "bolbochan",
        protagMood: "Ionospheric Calculation",
        text: "\"Solar flux minimum at two A.M. local; winter F2-layer critical frequency sits right at 6.82 megahertz. Single-hop skip over Novosibirsk drops our signal straight down into Irkutsk Railway Yard Three—two thousand four hundred kilometers east.\""
      },
      {
        stage: { center: { char: "klava", mood: "Focused Telegrapher", emote: "🎧" } },
        text: "Gone is every trace of Klava's lounging speakeasy banter. Unclipping the steel headband of our single pair of black bakelite headphones, she holds one earcup against her right ear and presses the other earcup gently against my left—bringing our temples and cheekbones inches apart over the glowing dial."
      },
      {
        speaker: "klava",
        text: "\"Hold the earcup steady against mine, Petro. Uncle Solomon comes on night telegraph shift at two-twenty... Pray the NKVD direction-finders are snowed in tonight.\""
      },
      {
        text: "With crisp, feather-light Odessa port-operator speed, Klava taps her brass Morse key: *DIT-DAH-DIT... CALLING SEA-GULL SEVEN... URAL SPARROW...*"
      },
      {
        sfx: "geiger",
        text: "Ten agonizing seconds of cosmic aurora static hiss across our shared headphones... fifteen seconds... twenty..."
      },
      {
        shake: true,
        text: "Then—faint, crystalline, piercing straight across two thousand miles of frozen Siberian night—*DIT-DIT-DAH-DIT... SEA-GULL HEARS YOU, KLAVOCHKA! GO AHEAD FAST!*"
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Breathless Focus!", emote: "⚡" } },
        text: "\"Got him!! Hang on—he's sending the packet report on Repair Brigade Fourteen right now!\""
      },
      {
        protagMood: "Translating Every Dot",
        text: "Pressed temple-to-temple with Klava in the amber half-dark, I translate the tiny high-pitched chirps letter by letter in my head before her pencil even touches paper:"
      },
      {
        text: "**BRIGADE 14 ENGINE PASSED YARD YESTERDAY. OLD ENGINEER #8814 MYKOLA RECEIVED SHEEPSKIN SOCKS, LARD, AND MESSAGE: *'THE YOUNG CHESTNUT TREE IN KYIV STANDS TALL AND REMEMBERS.'***"
      },
      {
        text: "**OLD MAN WEPT ON FOOTPLATE. HEALTH HOLDING. SENDS THREE WORDS TO HIS BOY: *'LIVE FREE, SON.'* SIGNING OFF—BLIZZARD RISING.**"
      },
      {
        text: "Static washes back over the frequency. Klava powers down the transmitter immediately to evade triangulation, lowering the split headphones onto the crate."
      },
      {
        protagMood: "Words Gone",
        protagEmote: "💧",
        text: "For the first time since the NKVD led me out of Kyiv in chains in 1939, my voice refuses to form a syllable. My father wore warm socks last night. He knows I survived. *Live free, son.*"
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Mask Completely Gone", emote: "🥹" } },
        text: "Without a single joke, wink, or teasing word, Klava opens her arms quietly as I pull her tight against my chest—wrapping both arms around my shoulders and stroking the back of my neck tenderly in the silent glow of cooling radio tubes."
      }
    ],
    choicePrompt: "In the quiet warmth of the boiler room after hearing your father's words, how do you hold Klava?",
    choices: [
      {
        label: "Bury your face against her warm shoulder and whisper that she just saved two generations of Bolbochans.",
        tag: "Klava +17💗 | Deep Vulnerability",
        effects: { affection: { klava: 17 }, samizdat: 1 },
        next: "klava_ch_4_a"
      },
      {
        label: "Frame her face gently between your palms and press a slow, tender kiss to the corner of her lips.",
        tag: "Klava +17💗 | Unmasked Romance!",
        effects: { affection: { klava: 17 }, suspicion: -2 },
        next: "klava_ch_4_b"
      },
      {
        label: "Vow quietly that when Brigade 14 reaches Junction 19 in spring, you'll introduce her to Mykola as the woman you adore.",
        tag: "Klava +16💗 | Junction 19 Promise",
        effects: { affection: { klava: 16 }, samizdat: 2 },
        next: "klava_ch_4_c"
      }
    ]
  },

  klava_ch_4_a: {
    bg: "boiler",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Holding You Tight", emote: "💗" } },
        speaker: "klava",
        text: "\"Shh... let it out for once, Petro. Nobody down here sees the Chief Designer except me. You've been holding the whole sky up on those straight shoulders all winter.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Raw Gratitude",
        text: "\"*Live free, son.* He used to say those exact words whenever my train pulled out of Kyiv-Pasazhyrskyi station... Thank you, Klavdiya. With everything I am.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Soft Cheek Against Hair", emote: "🥹" } },
        text: "\"...God help me, Petro. Usually I keep ten walls around my heart so nobody can break anything—and you just walked right past every single one of them.\""
      },
      {
        text: "We sit wrapped together on the velvet-draped crate for long, wordless minutes while Furnace Two crackles softly behind the bricks."
      },
      {
        speaker: "klava",
        text: "\"Keep Solomon's slip burned in your memory, not on paper. Next stop for Brigade Fourteen come March thaw... is Ural Junction Nineteen.\""
      },
      {
        protagMood: "Renewed Soul",
        text: "Pressing one warm kiss to her temple before slipping back upstairs, I carry three immortal words through the winter dark."
      }
    ],
    next: "week_after_weekday"
  },

  klava_ch_4_b: {
    bg: "boiler",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Wide Emerald Eyes", emote: "😳" } },
        protagMood: "Unguarded Tenderness",
        text: "Drawing back just enough to cup her warm cheeks in both hands, I see moisture shining unshed along the lashes of Odessa's toughest survivor."
      },
      {
        speaker: "bolbochan",
        text: "\"No masks tonight, Klava. Just you and me.\""
      },
      {
        sfx: "heart",
        text: "Leaning in slowly so she has every chance to pull back—and instead feeling her fingers tighten softly on my wrists—I kiss the warm corner of her mouth, lingering until a shaky, velvet breath escapes her lips."
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "True Shy Blush", emote: "💗" } },
        text: "\"...Careful, Petro Bolbochan. Kiss Klavdiya Zaitseva when her guard is all the way down, and she plays for keeps.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Steady Gaze",
        text: "\"I never wager what I do not intend to keep, my dear.\""
      },
      {
        text: "Smiling with a quiet radiance prettier than any speakeasy spotlight, she walks me to the secret brickwork door and squeezes my hand twice before parting."
      }
    ],
    next: "week_after_weekday"
  },

  klava_ch_4_c: {
    bg: "boiler",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Flustered & Touched!", emote: "🥺" } },
        protagMood: "Looking Toward Spring",
        speaker: "bolbochan",
        text: "\"Brigade Fourteen's western turnaround switchyard is Junction Nineteen—twelve miles down our own monastery spur line. When we intercept that train in March, Klava, I am introducing you to Mykola Bolbochan not as a quartermaster, but as the woman who captured his son's heart.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        text: "\"M-Meet your papa?! Me—an Odessa black-marketeer meeting a proper Ukrainian master engineer?! Lord, I'll have to iron a respectable blouse and stop swearing in Greek!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Warm Chuckle",
        text: "\"My father punched a grain commissar in thirty-three and loves jazz trumpets. He will adore you within thirty seconds.\""
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Warm Fierce Hug", emote: "💗" } },
        text: "\"...Then it's a date at Junction Nineteen, handsome. Nobody leaves this mountain behind.\""
      },
      {
        text: "We hide the radio aerial smoothly inside the warm chimney housing—two conspirators bound now by blood, static, and love."
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // KLAVA CHAPTER 5: PREFERANS CARDSHARP VS. KRAVCHUK PROBABILITY
  // -------------------------------------------------------------------------
  klava_ch_5: {
    bg: "boiler",
    music: "jazz",
    clearStage: true,
    note: "kravchuk_math",
    lines: [
      {
        protagMood: "Evening Leisure",
        protagEmote: "🃏",
        text: "Friday night sleet hisses down the boiler flue while Coleman Hawkins's saxophone purrs off a ribcage record behind Furnace Two."
      },
      {
        stage: { center: { char: "klava", mood: "Riffle-Shuffling Deck!", emote: "😏" } },
        text: "Determined to reclaim her teasing upper hand after our emotional 2 A.M. broadcast last week, Klava sits cross-legged behind an upturned oak brandy barrel—executing a dazzling one-handed Odessa waterfall shuffle with a gilt-edged pre-revolutionary satin deck of thirty-two *Preferans* cards!"
      },
      {
        speaker: "klava",
        text: "\"Step right up to the green felt, Comrade Chief Designer! Three-hand cutthroat *Sochi Preferans* with dummy widow—ten hands flat!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Polite Caution",
        text: "\"In Kyiv student cafés, Klavdiya, my grandfather warned me against two perils: unboiled Dnipro river water in August, and playing *Preferans* against anyone born within ten miles of Odessa's Privoz Market.\""
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Wicked Wink!", emote: "💋" } },
        text: "\"Wise grandpa~ Which is why I'm sweetening the pot! You win: you get my hidden box of Havana panatelas AND six Solingen razor blades for that glorious jawline. *I* win...\""
      },
      {
        speaker: "klava",
        text: "\"...and Chief Designer Bolbochan owes Klavdiya Zaitseva one genuine, unhurried, Hollywood-cinema kiss right on the lips—no polite cheek-brushing allowed! Scared, Professor?\""
      },
      {
        protagMood: "Taking Seat Calmly",
        speaker: "bolbochan",
        text: "\"A scientist never shrinks from asymmetric expected-value experiments. Deal the cards, Madame Zaitseva.\""
      },
      {
        note: "kravchuk_math",
        text: "Now, Klava plays fierce, street-brilliant Odessa *Preferans*—palming zero cards (she plays clean with friends), bidding audacious seven-spade contracts, and flashing devastating smiles across the barrel to distract mortal opponents."
      },
      {
        protagMood: "Kravchuk Combinatorics",
        text: "She overlooked only one biographical detail in my NKVD dossier: between 1931 and 1935 at Kyiv University, I completed four advanced seminars in **discrete combinatorics, hypergeometric distributions, and Markov-chain conditional probability** directly under **Academician Mykhailo Kravchuk**."
      },
      {
        text: "Better still—by Hand Four, I discover an adorable empirical tell: whenever Klava bluffs an empty suit on a bold *Misère* bid (where taking even one trick loses everything), her left emerald eye narrows by half a millimeter and she hums two notes of *'Bublichki'*!"
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Confident Misère Bid!", emote: "😎" } },
        text: "\"Hand Ten—all for the match! I bid clean **Misère**! Try forcing a single trick onto this Odessa queen, handsome, and start puckering up~\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Checkmate Smile",
        text: "\"*Bublichki* in D-minor. Which means your discarded two-card widow held the Ace-King of Hearts, leaving your left hand exposed with an unguarded **Seven and Nine of Diamonds**.\""
      },
      {
        shake: true,
        music: "tango",
        stage: { center: { char: "klava", mood: "JAW DROPPED!!", emote: "😱" } },
        text: "*SNAP! SNAP! SNAP!* Underleading my Eight of Diamonds after stripping clubs, I force her trapped Nine of Diamonds to swallow Trick Eight—sweeping the entire ten-hand match scorecard cleanly in my favor!"
      },
      {
        speaker: "klava",
        text: "\"W-WHAT?! NOBODY UNDERLEADS AN EIGHT INTO A BLIND TALON! DID YOU X-RAY MY CARDS WITH BIMBA-1, YOU UKRAINIAN CARD-SHARK?!\""
      },
      {
        protagMood: "Rising Over the Barrel",
        text: "Gathering the satin cards into a neat stack, I lean smoothly across the narrow brandy barrel until Klava's indignant protest catches in her throat."
      }
    ],
    choicePrompt: "You just beat Odessa's undefeated cardsharp fair and square! How do you collect your winnings?",
    choices: [
      {
        label: "\"Keep your cigars, Klava—as victor, I elect to claim *your* half of the wager instead.\" Kiss her properly!",
        tag: "Klava +18💗 | Hollywood Kiss Collected!",
        effects: { affection: { klava: 18 }, rubles: 5 },
        next: "klava_ch_5_a"
      },
      {
        label: "Whisper the secret of her cute 'Bublichki' eyelash tell—making the master bluffer blush crimson and pull you closer!",
        tag: "Klava +16💗 | Teaser Out-Teased!",
        effects: { affection: { klava: 16 }, suspicion: -3 },
        next: "klava_ch_5_b"
      },
      {
        label: "Cut one blind card face-down between you: \"Red I kiss you, black you kiss me—Kravchuk unity probability.\"",
        tag: "Klava +16💗 | Playful Romance + Samizdat",
        effects: { affection: { klava: 16 }, samizdat: 1 },
        next: "klava_ch_5_c"
      }
    ]
  },

  klava_ch_5_a: {
    bg: "boiler",
    music: "tango",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Breathless Surprise!", emote: "😳" } },
        speaker: "bolbochan",
        protagMood: "Cinema Leading Man",
        text: "\"Keep the Havana cigars for bribing railway guards, Klavdiya. By victor's prerogative, I find the lady's proposed forfeit infinitely more valuable.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        text: "\"W-Wait, I *lost* the hand, Petro—mmmph!\""
      },
      {
        text: "Tilting her chin up across the oak barrel with one warm hand at her nape, I claim an unhurried, smoky, silver-screen kiss right on her lips while Coleman Hawkins's tenor sax sighs lazily in the background."
      },
      {
        text: "Within half a heartbeat, her satin cards scatter unnoticed across the floorstones as Klava melts into the kiss with a soft, thrilled hum—wrapping both arms around my collar."
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Dazed Odessa Blush", emote: "🥰" } },
        text: "\"...Sweet Lord above Moldavanka... If losing *Preferans* to Kyiv mathematicians pays out like THAT, deal twenty more hands immediately...\""
      },
      {
        protagMood: "Impeccably Satisfied",
        text: "Still, she slips two Solingen razor blades into my pocket anyway—insisting her favorite jawline stay velvet-smooth for rematches."
      }
    ],
    next: "week_after_weekday"
  },

  klava_ch_5_b: {
    bg: "boiler",
    music: "jazz",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Covering Left Eye!!", emote: "🙈" } },
        protagMood: "Warm Amusement",
        speaker: "bolbochan",
        text: "\"Academician Kravchuk calculated thirty-two-card conditional distributions—that gave me sixty percent. The remaining forty percent came from watching your left eyelash dip whenever you hum *'Bublichki'* on a bluff.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        text: "\"I DO NOT HUM *BUBLICHKI*!! ...Wait, do I really?! Twelve years hustling Black Sea sailors and NOBODY ever watched my face closely enough to spot that!\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Soft Voice",
        text: "\"Sailors watch their own cards, Klava. I much prefer watching you.\""
      },
      {
        stage: { center: { char: "klava", mood: "Tugging Your Tie Closer!", emote: "💗" } },
        text: "Blushing from collarbone to hairline, the fearless Odessa cardsharp reaches across the barrel, hooks two fingers around my collar button, and pulls me down into a warm, laughing kiss anyway."
      },
      {
        speaker: "klava",
        text: "\"Consider my debt paid in full anyway, Professor Too-Observant~.\""
      },
      {
        protagMood: "Happy Winner",
        text: "Never has four years of university probability yielded higher dividends."
      }
    ],
    next: "week_after_weekday"
  },

  klava_ch_5_c: {
    bg: "boiler",
    music: "tango",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Flipping Queen of Hearts!", emote: "♥️" } },
        protagMood: "Rigged for Joy",
        text: "Placing a single satin card face-down in the center of the barrel head, I rest my fingertips beside hers."
      },
      {
        speaker: "bolbochan",
        text: "\"A gentleman always grants double-or-nothing. Red suit, I kiss you; black suit, you kiss me. Total probability of romance equals exactly one.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        text: "\"Hah! Now *that's* Odessa mathematics! Let's see—Queen of Hearts! Looks like it's your lead, Professor~\""
      },
      {
        text: "Stepping smoothly around the barrel, I gather her up from her crate seat and kiss her warmly until her heels lift clear off the flagstones."
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Glowing Smile", emote: "💋" } },
        text: "\"...Mmm. Next Friday we play with an all-black deck too, just for experimental completeness.\""
      },
      {
        protagMood: "Peer-Reviewed Bliss",
        text: "Tucking the Queen of Hearts into my breast pocket as a lucky bookmark, I salute the undefeated charm of Odessa."
      }
    ],
    next: "week_after_weekday"
  },

  // -------------------------------------------------------------------------
  // KLAVA CHAPTER 6: JUNCTION 19 CHARTS, BROTHER KOSTYA & THE MASTER KEY
  // -------------------------------------------------------------------------
  klava_ch_6: {
    bg: "boiler",
    music: "tender",
    clearStage: true,
    lines: [
      {
        protagMood: "Strategic Midnight",
        text: "Late February behind Furnace Two: spread across two crates under weighted brass nuts lie a secret Ural railway switchyard diagram of **Junction 19**—and a salt-stained, pre-war hydrographic chart of the northwestern Black Sea from Odessa past the Danube delta."
      },
      {
        stage: { center: { char: "klava", mood: "Quiet & Reflective", emote: "🗺️" } },
        speaker: "klava",
        text: "\"Look here, Petro. March eighteenth: Moscow's State Commission runs Bimba-1's full-power trial at noon. That exact evening at nineteen-forty, Locomotive Repair Brigade Fourteen slows to six kilometers per hour on the snowy curve at **Junction 19** to take on boiler water.\""
      },
      {
        speaker: "bolbochan",
        protagMood: "Tracing the Spur",
        text: "\"Twelve miles down our monastery coal-delivery siding. With forged NKVD Special Transfer seals, we pull Mykola off Brigade Fourteen under cover of darkness—board the southbound freight through Rostov—\""
      },
      {
        speaker: "klava",
        text: "\"—and slip into Akkerman cove thirty miles southwest of Odessa, where Captain Yannis's Greek sponge-lugger still runs moonless nights toward Constanța and Istanbul.\""
      },
      {
        text: "Her finger pauses over the blue-inked depth soundings outside Odessa Harbor, tracing the lighthouse mark with gentle, aching familiarity."
      },
      {
        speaker: "bolbochan",
        protagMood: "Soft Inquiry",
        text: "\"You drew those cove bearings from memory, didn't you, Klava? That isn't smuggler's hearsay.\""
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Unmasked Memory", emote: "💧" } },
        text: "\"...No. Before thirty-eight, I wasn't 'Underground Queen Klava.' I was second-year piano student Klavdiya Zaitseva at the Odessa Conservatory—waiting on the Vorontsov Lighthouse pier every third month for my big brother **Kostya's** freighter to dock.\""
      },
      {
        speaker: "klava",
        text: "\"Kostya was twenty-eight, first mate in the Black Sea merchant marine. Tall, laughing, smelled of sea salt and pipe tobacco. Because his ship called at Marseille and Alexandria, he used to smuggle Louis Armstrong records and French sheet music home under his peacoat so I could play jazz chords after my Chopin lessons.\""
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Quiet Unbroken Fire", emote: "🕯️" } },
        text: "\"In November thirty-eight, two men in leather coats met his gangplank before he even kissed Mama hello. 'Contraband contact with foreign ports—Espionage Article 58-6.' Ten minutes' trial. No grave, no belongings—just three cracked shellac jazz records they stepped on in our hallway.\""
      },
      {
        speaker: "klava",
        text: "\"That night I swore: for every song those grey bastards crushed under their boots, I'd cut a hundred more onto X-ray bones—and steal back every living soul I could pry out of their cages.\""
      },
      {
        protagMood: "Deepest Reverence",
        text: "Stepping around the chart crate, I take her hands silently—two survivors of 1933 and 1938 standing unbroken in the belly of the beast."
      },
      {
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Offering Her Master Key", emote: "🗝️" } },
        text: "Reaching to the nape of her neck, Klava unclasps a slender silver chain from beneath her blouse and draws out a hand-filed, skeletonized **brass Master Key**—still warm from resting against her skin."
      },
      {
        speaker: "klava",
        text: "\"Five years it took me to file every ward on this duplicate, Petro. It opens every corridor gate, supply vault, motor-pool padlock, and the rail-siding switchbox in Object-404. I never trusted another living soul with my life's exit door... until you.\""
      },
      {
        text: "Pressing the warm brass key into my palm, she closes my fingers tightly around it and looks straight up into my eyes."
      }
    ],
    choicePrompt: "Klava has placed her brother's memory and Object-404's Master Key in your hands. How do you answer?",
    choices: [
      {
        label: "Clasp her warm silver chain around your own neck, pull her close, and kiss her deeply—promising Marseille jazz together.",
        tag: "Klava +18💗 | Master Key & True Love!",
        effects: { affection: { klava: 18 }, samizdat: 2, suspicion: -4 },
        next: "klava_ch_6_a"
      },
      {
        label: "Swear on Kostya's and your mother's names that Junction 19 will carry you, Mykola, and Klava out to open sea.",
        tag: "Klava +17💗 | Unbreakable Escape Pact",
        effects: { affection: { klava: 17 }, rubles: 10, suspicion: -3 },
        next: "klava_ch_6_b"
      },
      {
        label: "Put Duke Ellington softly back on the X-ray gramophone and hold her in a slow, wordless midnight embrace.",
        tag: "Klava +16💗 | Music for Kostya",
        effects: { affection: { klava: 16 }, samizdat: 2, bimba: 4 },
        next: "klava_ch_6_c"
      }
    ]
  },

  klava_ch_6_a: {
    bg: "boiler",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Heart Wide Open", emote: "💋" } },
        protagMood: "Sacred Trust",
        text: "Clasping the warm silver chain around my neck and tucking her brass Master Key beneath my shirt right beside my heartbeat, I gather Klavdiya into my arms."
      },
      {
        speaker: "bolbochan",
        text: "\"When we reach Marseille harbor with my father safe aboard, Klavdiya, we are buying you a grand piano overlooking blue water—and playing Louis Armstrong loud enough for Kostya to hear it in heaven.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        text: "\"...Oh, Petro. Don't make promises that beautiful unless you kiss me right now and seal them.\""
      },
      {
        text: "I kiss her deeply, tenderly above the spread nautical charts of the Black Sea—no teasing wagers, no masks left between us, just fierce devotion forged in underground fire."
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Radiant Whisper", emote: "🥰" } },
        text: "\"Two keys now, my darling—yours inside Bimba-1, and mine against your chest. Come March eighteenth, no lock in Russia holds us.\""
      },
      {
        protagMood: "Master Key Secured",
        text: "Rolling up the charts of Junction 19 and Odessa together, we step toward spring side by side."
      }
    ],
    next: "week_after_weekday"
  },

  klava_ch_6_b: {
    bg: "boiler",
    music: "tender",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Fierce Misty Smile", emote: "🥹" } },
        protagMood: "Solemn Blood Oath",
        text: "Holding the warm brass skeleton key between our clasped palms over the Black Sea lighthouse mark, I speak in the quietest, deadliest earnest of my life."
      },
      {
        speaker: "bolbochan",
        text: "\"For my mother in thirty-three, for Kostya on the Odessa pier in thirty-eight, and for my father rolling west toward Junction Nineteen: we finish Bimba-1's lock, we take that train, and we sail into free waters together.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        text: "\"...Amen to every syllable, Petro Bolbochan. Kostya would've liked you so much—two stubborn gentlemen who never took their hats off to bullies.\""
      },
      {
        text: "Rising onto her tiptoes, she kisses me warmly, fiercely, then slips the silver chain safely beneath my collar and adds ten emergency rubles to our travel pouch."
      },
      {
        speaker: "klava",
        stage: { center: { char: "klava", mood: "Partner for Life", emote: "💗" } },
        text: "\"Keep that key warm against your skin, handsome. Soon we trade coal dust for sea spray.\""
      },
      {
        protagMood: "Course Plotted",
        text: "Beneath my prison tunic rests the skeleton key to every door in Object-404."
      }
    ],
    next: "week_after_weekday"
  },

  klava_ch_6_c: {
    bg: "boiler",
    music: "jazz",
    lines: [
      {
        stage: { center: { char: "klava", mood: "Cheek on Your Chest", emote: "🎷" } },
        protagMood: "Silent Tribute",
        text: "Slipping the warm silver chain over my head so her Master Key rests safely over my sternum, I wind the gramophone crank three quiet turns and lower the needle onto the blue X-ray disc."
      },
      {
        text: "Soft, golden muted trumpets drift through the warm brick speakeasy—music that crossed oceans in sailors' coats and survived on hospital bones."
      },
      {
        speaker: "bolbochan",
        text: "\"For First Mate Kostya Zaitsev. And for his brave little sister, who never let the music die.\""
      },
      {
        speaker: "klava",
        sfx: "heart",
        stage: { center: { char: "klava", mood: "Peaceful Tears & Smile", emote: "💗" } },
        text: "\"...Dance slow with me, Petro. No fancy steps tonight—just hold me while the trumpet plays.\""
      },
      {
        text: "Wrapped in each other's arms beside the glowing furnace, we sway barely an inch to the beat until the record whispers to its end."
      },
      {
        protagMood: "Unbroken Melody",
        text: "Whatever Moscow brings in the weeks ahead, Little Odessa and Kyiv already belong to one another."
      }
    ],
    next: "week_after_weekday"
  }
});
