// =============================================================================
// OBJECT-404: My Nuclear Bimba Can't Be This Cute!
// ln_interconnected_chapters_a.js — Lossless Bilingual Cross-Character Weaving
// Heroines Part A: Major Valeria Voronova (Ch.1–6), Dr. Sofiya Vyshnevska (Ch.1–6),
//                  & Sgt. Darya 'Dasha' Gromova (Ch.1–6) — 18 Chapters / 83 Beats
// =============================================================================
(function () {
  "use strict";

  if (typeof window.weaveScene !== "function" || typeof window.spliceBeatsBeforeEnd !== "function") {
    return;
  }

  // ===========================================================================
  // 1. MAJOR VALERIA VORONOVA (valeria_ch_1 .. valeria_ch_6)
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // VALERIA CH. 1: Klava's "Boiler Inspection" (Vol. II of Le Sabre et la Rose)
  //                & Semyon 'Balaganov' Bubnov's 'Sova' Ledger Foreshadowing
  // ---------------------------------------------------------------------------
  window.weaveScene("valeria_ch_1", (base, st, L) => {
    const extra = [
      {
        speaker: "klava",
        stage: {
          left: { char: "klava", mood: L("Зухвалий одеський прижмур", "Brazen Odessa Wink"), emote: "🔧" },
          center: { char: "valeria", mood: L("Наїжачена пильність", "Bristling Alert"), emote: "💢" },
          right: { char: "bubnov", mood: L("Трясе рахівницею", "Rattling Abacus"), emote: "🧮" }
        },
        text: L(
          "Перш ніж Валерія встигає дописати формулу, важкі дубові двері без церемоній прочиняються після одного дзвінкого удару гайковим ключем. На порозі постає Клава Зайцева в перекинутій через плече шкірянці, а за її спиною нервово клацає кісточками дерев'яної рахівниці лисий бухгалтер постачання Семен «Балаганов» Бубнов, притискаючи до грудей вечірні накладні й банку малосольних огірків із кропом. «Вечір добрий у хату, товаришко майор! Планова ревізія парового стояка — і свіжий *Довідник турбінних ущільнень, том другий*, просто на краєчок вашого сукна~»",
          "Before Valeria can finish underlining the formula, the heavy oak door swings open after a single brazen tap of a pipe wrench. In saunters Klavdiya 'Klava' Zaitseva with a grease-stained leather jacket slung over one shoulder, while bald supply clerk Semyon 'Balaganov' Bubnov rattles his wooden abacus nervously behind her, clutching the evening ration ledgers and a jar of dill pickles. \"Pleasant evening, Comrade Major! Scheduled steam-riser check—plus a fresh *Manual of Turbine Seals, Volume Two*, laid right on the corner of your blotter~\""
        )
      },
      {
        speaker: "valeria",
        stage: {
          left: { char: "klava", mood: L("Невинна усмішка", "Innocent Purr"), emote: "😏" },
          center: { char: "valeria", mood: L("Смарагдовий шок!", "Emerald-Eyed Panic!"), emote: "😳" },
          right: { char: "bubnov", mood: L("Ховає огірок", "Hiding Dill Pickle"), emote: "🥒" }
        },
        text: L(
          "Смарагдово-зелені очі Валерії спалахують панічним вогнем, коли з-під сірої технічної суперобкладинки «турбінного довідника» на мить визирає кремовий паризький корінець ***«Le Sabre et la Rose — Tome II»***. Вона блискавично накриває книжку долонею в темно-вугільному рукаві кітеля НКВС, ледь не зачепивши свої тугі сріблясто-золоті коси: «З-Зайцева! Хто пустив котельню в режимний сектор о десятій вечора?! Труби цілі — не смійте підморгувати моєму столу!»",
          "Valeria's vivid emerald-green eyes flare wide as the cream Parisian spine of ***Le Sabre et la Rose — Tome II*** peeks out from inside the grey 'turbine manual' dust-jacket. She slams a palm clad in her charcoal-black NKVD cuff straight over the volume, silver-blonde twin braids swinging sharp across her collarbones: \"Z-Zaitseva! Who cleared boiler maintenance into the security wing at twenty-two hundred hours?! My pipes are sound—stop winking at my blotter!\""
        )
      },
      {
        speaker: "bubnov",
        stage: {
          left: { char: "klava", mood: L("Прислухається", "Sharp Listening"), emote: "👀" },
          center: { char: "valeria", mood: L("Холодна увага", "Guarded Focus"), emote: "📋" },
          right: { char: "bubnov", mood: L("Шепіт змови", "Nervous Whisper"), emote: "🦉" }
        },
        text: L(
          "«Винуваті, товаришко майор, уже щезаємо!» — Семен Бубнов кладе реєстр на стіл і, скориставшись тим, що Клава демонстративно підкручує вентиль батареї, тихо шепоче мені просто під вуса: «Петре Миколайовичу, майорка в нас — золото, хоч і гарчить... Зі складу спецпаперу за тиждень щезло пів пачки сірих цигаркових бланків для таємних доносів. У бараці кажуть, завелася якась нічна *„Сова“* — добре, що товаришка Воронова палить ту гидоту швидше, ніж Москва читає!»",
          "\"Apologies, Comrade Major, vanishing at once!\" Semyon Bubnov sets the supply ledger down and—while Klava theatrically tightens a radiator valve—whispers urgently beneath my mustache: \"Petro Mykolayovych, our Major has a heart of pure gold under the bark... Half a ream of grey internal informant tissue vanished from stationery stores this week. Dormitory rumor says some nocturnal *'Owl'—'Sova'*—is pecking out denunciations, thank heavens Major Voronova feeds trash to the grate before Moscow sees!\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "klava", mood: L("Салютує ключем", "Wrench Salute"), emote: "😉" },
          center: { char: "valeria", mood: L("Непомітно ховає том II", "Slipping Vol. II Away"), emote: "📕" },
          right: { char: "bubnov", mood: L("Задкує до дверей", "Backing Out Fast"), emote: "🧮" }
        },
        text: L(
          "«Дякую за бухгалтерську пильність, Семене, — незворушно відповідаю я, спостерігаючи, як Валерія одним охайним рухом ховає *другий том* французького роману під статут гарнізонної служби. — Схоже, сьогодні ввечері парова тяга на Об'єкті-404 працює напрочуд злагоджено».",
          "\"Thank you for the actuarial vigilance, Semyon,\" I reply smoothly, watching Valeria slide *Volume Two* of her contraband French romance neatly beneath the Garrison Regulations binder. \"It appears steam circulation across Object-404 is operating with remarkable harmony tonight.\""
        )
      },
      {
        speaker: "valeria",
        stage: {
          left: null,
          center: { char: "valeria", mood: L("Палаючі вуха", "Scarlet Ears"), emote: "😳" },
          right: null
        },
        text: L(
          "«КРУГОМ І КРОКОМ РУШ ОБОЄ!! — грюкає за ними засувом Валерія, поправляючи темно-вугільний комір і відводячи смарагдовий погляд до кутової чавунної грубки. — Напустили протягу зі східців, чорти одеські... Болбочане, підкиньте он те березове полінце на жар, поки кабінет не вихолов!»",
          "\"ABOUT FACE AND MARCH, BOTH OF YOU!!\" Valeria shoots the brass latch behind them, tugs her charcoal-black tunic collar straight, and averts her emerald gaze toward the cast-iron corner stove. \"Letting stairwell drafts in like Odessa pirates... Bolbochan, toss that birch billet onto the embers before my office freezes!\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // VALERIA CH. 2: Prof. Lev Berger Praises Valeria's Spherical Trigonometry
  //                & Gena's Doorway Boast Withered (+ clash1 / krutovClash1 cb)
  // ---------------------------------------------------------------------------
  window.weaveScene("valeria_ch_2", (base, st, L) => {
    const hasClash = !!(st.flags.clash1Done || st.flags.krutovClash1Done);
    const cbUk = st.flags.krutovClash1Done
      ? " Особливо після того, як ви разом із Петром Миколайовичем так холоднокровно остудили пиху академіка Крутова на ревізії."
      : st.flags.clash1Done
        ? " Навіть після вашої палкої суперечки з Клавою біля самовара про порядок і волю видно, що за своїх людей ви стоїте горою."
        : "";
    const cbEn = st.flags.krutovClash1Done
      ? " Especially after the cool precision with which you and Petro Mykolayovych blunted Academician Krutov's bluster during inspection."
      : st.flags.clash1Done
        ? " Even after your spirited samovar debate with Klava over order and liberty, anyone with eyes can see how fiercely you shield this staff."
        : "";

    const extra = [
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Тепла мудрість ментора", "Gentle Mentor Warmth"), emote: "📚" },
          center: { char: "valeria", mood: L("Ховає окуляри за шаллю!", "Hiding Glasses Behind Shawl!"), emote: "😳" },
          right: { char: "gena", mood: L("Зазирає через поріг", "Crashing the Threshold"), emote: "🔥" }
        },
        text: L(
          "Не встигаю я сісти, як у двері делікатно стукають двічі: на порозі, струшуючи сніг із сивої бороди, з'являється шістдесятидворічний професор Лев Соломонович Берґер із червоно-покресленим томом Гайтлера під пахвою, а з-за його плеча визирає скуйовджений русявий аспірант Гена П'ятаков. «Даруйте за пізній візит, Валеріє Михайлівно, — лагідно всміхається Берґер, удаючи, що не помічає ні оренбурзької хустки поверх її блузки, ні сріблясто-золотої коси, що розплелася на плечі. — Ми на сходах почули бойовий свист вашого тульського самовара й подумали, чи не потрібна підмога».",
          "Before I can take a chair, two polite taps sound at the oak door: sixty-two-year-old Prof. Lev Solomonovych Berger steps modestly onto the threshold brushing snow from his beard with Valeria's red-penciled Heitler volume under one arm, while twenty-three-year-old sandy-blonde Aspirant Gena Pyatakov cranes his bare face eagerly over Berger's shoulder. \"Forgive the late knock, Valeria Mikhailovna,\" Berger smiles gently, tactfully ignoring both her grey Orenburg shawl and her half-undone silver-blonde braid. \"We heard your Tula samovar declare war from the stairwell and came to verify steam pressure.\""
        )
      },
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Щира похвала математика", "Sincere Scholarly Praise"), emote: "✨" },
          center: { char: "valeria", mood: L("Збентежена гордість", "Startled Scholarly Pride"), emote: "💗" },
          right: { char: "gena", mood: L("Набирає повітря для хвальби", "Inhaling to Boast"), emote: "😤" }
        },
        text: L(
          "Професор Берґер дбайливо кладе підручник на краєчок дубового столу: «І дозвольте повернути вашого Гайтлера. Ваші нічні викладки на берегах сьомого розділу — де ви звели кутове розсіяння фотонів через артилерійську сферичну тригонометрію — елегантніші за половину дисертацій у Москві. Полковник Воронов пишався б такою геометрією думки." + cbUk + "»",
          "Prof. Berger sets the monograph carefully on the corner of the oak desk: \"Allow me also to return your Heitler textbook. Your red-pencil margin derivation in Chapter Seven—reducing photon angular scattering via artillery spherical trigonometry—is cleaner than half the dissertations in Moscow. Colonel Voronov would be deeply proud of such geometric clarity." + cbEn + "\""
        )
      },
      {
        speaker: "gena",
        stage: {
          left: { char: "lev", mood: L("Лагідне зітхання", "Fond Teacher's Sigh"), emote: "💧" },
          center: { char: "valeria", mood: L("Крижаний смарагдовий приціл", "Icy Emerald Target-Lock"), emote: "💢" },
          right: { char: "gena", mood: L("Самовпевнений апломб!", "Dunning-Kruger Bravado!"), emote: "🦚" }
        },
        text: L(
          "Двадцятитрирічний Гена тут-таки випинає груди й відкидає з чола русяве пасмо: «Пхе, сферичні гармоніки — то вчорашній день, товаришко майор! От я сьогодні перед вечерею майже довів, що рівняння Больцмана для двофазної пари взагалі зайве — якби крейда в аудиторії не відсиріла, я б ваш самовар одним тензором приборкав!»",
          "Twenty-three-year-old Gena puffs out his chest at once, tossing back a lock of sandy-blonde hair with bare-eyed bravado: \"Pah, spherical harmonics are nineteenth-century warm-up, Comrade Major! Before supper tonight I practically proved Boltzmann's two-phase transport equation obsolete—had the dormitory chalk not been damp, I could have tamed your samovar with a single tensor!\""
        )
      },
      {
        speaker: "valeria",
        stage: {
          left: { char: "lev", mood: L("Ховає усмішку в бороду", "Hiding Smile in Beard"), emote: "🤭" },
          center: { char: "valeria", mood: L("Генеральський мороз!", "Sub-Zero NKVD Glare!"), emote: "❄️" },
          right: { char: "gena", mood: L("Миттєво здувся!", "Withered Into Dust!"), emote: "😱" }
        },
        text: L(
          "Валерія повільно підводить підборіддя — і прицвяховує аспіранта таким крижаним смарагдово-зеленим поглядом, що іній на вікні, здається, товщає на два міліметри: «Аспіранте П'ятаков. Якщо ви за три секунди не виведете теплоємність снігової кучугури з того боку моїх дверей — ви перевірятимете рівняння Больцмана ломом на розчищенні ґанку до сьомої ранку».",
          "Valeria lifts her chin half an inch—pinning the young aspirant with an emerald-green glare so sub-zero the window frost visibly thickens: \"Aspirant Pyatakov. Unless you wish to test Boltzmann's transport theorem manually with an ice-scraper on the monastery porch until 07:00 hours, evaporate from my doorway within three seconds.\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "valeria", mood: L("Цундере-гостинність", "Tsundere Hospitality"), emote: "😳" },
          right: null
        },
        text: L(
          "«Миттю випаровуюсь, товаришко майор! На добраніч, Леве Соломоновичу!» — червоний мов рак Гена щезає на сходах під тихий добродушний уклін Берґера. Щойно двері зачиняються, Валерія торкається пальцями повернутого підручника з раптовою сором'язливою теплотою — і рвучко розвертається до чайниці, ховаючи рум'янець.",
          "\"Evaporating immediately, Comrade Major! Good night, Prof. Berger!\" Crimson to his sandy roots, Gena vanishes down the spiral stairs behind Berger's warm, approving nod. Once the latch clicks shut, Valeria brushes her fingertips softly over her praised Heitler margin notes—then whirls briskly back toward her tea tin to hide her glowing cheeks."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // VALERIA CH. 3: Live Wiretap Field-Monitor Leak (Nino vs. Darya Midnight
  //                Khachapuri & Raj Reciting Tagore to Comrade Schrödinger)
  // ---------------------------------------------------------------------------
  window.weaveScene("valeria_ch_3", (base, st, L) => {
    const extra = [
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "valeria", mood: L("Вчепилася в лацкани!", "Clinging to Lapels!"), emote: "🎧" },
          right: { char: "darya", mood: L("Тримає ящики з ріпою", "Balancing Turnip Crates"), emote: "😆" }
        },
        text: L(
          "Намагаючись не роз'їхатися чобітьми на капустяній ожеледиці, Валерія стегном зачіпає відкриту польову сумку на поясі — і бакелітові навушники переносного контрольного апарата, під'єднаного до дворової розподільної коробки внутрішнього прослуховування, падають просто між нашими комірами, вмикаючи тумблер прямого ефіру!",
          "Fighting for traction on the glaze ice while still clutching my coat lapels, Valeria accidentally bumps open the leather dispatch satchel at her hip—spilling out a pair of bakelite wiretap test-headphones plugged into the courtyard perimeter junction post and snapping the live monitor switch wide open between our collars!"
        )
      },
      {
        speaker: "nino",
        stage: {
          left: { char: "nino", mood: L("Голос із кухонного дроту!", "Kitchen Wiretap Feed!"), emote: "🧀" },
          center: { char: "valeria", mood: L("Червоніє ще дужче", "Blushing Twice as Hard"), emote: "😳" },
          right: { char: "darya", mood: L("Впізнала свій патруль!", "Hearing Her Name Live!"), emote: "😂" }
        },
        text: L(
          "Із обох мембран просто нам у вуха лунає дзвінкий кахетинський голос двадцятидворічної Ніно Кіпіані з мікрофона біля кухонної печі: *«—Кажу тобі, товаришу Шредінґере, сьогодні опівночі я спечу таке гаряче хачапурі з сулугуні, що навіть залізна сержантка Громова забуде свій спартанський статут і пропустить нас у сушильну шафу!»* Дар'я на подвір'ї аж пирскає зі сміху над ящиками з ріпою: «Ох і шахрайка тбіліська — все одно до відбою не пущу!»",
          "Out of both earpieces crackles twenty-two-year-old Nino Kipiani's fiery Kakhetian soprano live from Kitchen Oven Mic Three: *\"—Mark my words, baking assistant, at midnight tonight I shall pull an Adjaruli khachapuri so molten with cheese that even Spartan Sergeant Gromova will surrender her guard manual at first sniff!\"* Right across the ice, Darya barks a delighted laugh over her turnip crates: \"Hah! Keep dreaming till off-shift, Tbilisi menace!\""
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "rajesh", mood: L("Читає Тагора в галереї", "Reciting Tagore on Feed"), emote: "☕" },
          center: { char: "valeria", mood: L("Сховала червоний олівець", "Hiding Red Erase-Pencil"), emote: "📋" },
          right: { char: "cat", mood: L("Муркоче в мікрофон", "Purring Into Mic"), emote: "🐾" }
        },
        text: L(
          "Клацнувши від мого ліктя на другий канал, навушники доносять оксамитовий баритон високого калькуттського фізика доктора Раджеша Чаттерджі та гучне, тракторне муркотіння рудо-білого кота у в'язаному шарфику біля батареї клуатру: *«„Де розум не знає страху і високо піднята голова...“ — пий тепле молоко з кардамоном, товаришу Шредінґере, бенгальська поезія чудово лікує уральські лапки!»*",
          "Jostled onto Channel Two against my shoulder, the headphones fill with six-foot-three Dr. Rajesh Chatterjee's warm Calcutta baritone alongside the resonant purr of a ginger-and-white cat in a knitted scarf beside the cloister radiator: *\"'Where the mind is without fear and the head is held high...' Drink your warm cardamom milk, Comrade Schrödinger—Rabindranath Tagore cures frostbitten paws better than coal!\"*"
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "valeria", mood: L("Спіймана на доброті!", "Caught Erasing Transcripts!"), emote: "💓" },
          right: { char: "darya", mood: L("Тепла повага", "Quiet Soldier's Smile"), emote: "✨" }
        },
        text: L(
          "Підтримуючи Валерію за талію однією рукою, другою я вимикаю тумблер і мимоволі помічаю в її розгорнутому журналі прослуховування акуратні червоні позначки навпроти всіх нічних кухонних теревенів Ніно та віршів Раджа: ***«СТЕРТО ЯК АТМОСФЕРНІ ПЕРЕШКОДИ — СКЛАДУ ЗЛОЧИНУ НЕМАЄ»***. «Виявляється, товаришко майор, ви стираєте зі звітів для Москви всю безневинну людську теплоту в цьому монастирі».",
          "Steadying Valeria's waist with one arm while clicking off the live switch with my free thumb, my eye catches her open monitoring ledger—where every midnight entry of Nino's kitchen baking and Raj's cat-side poetry has been crossed out in Valeria's own red pencil: ***[ERASED AS ATMOSPHERIC STATIC — ZERO SUBVERSIVE CONTENT]***. \"So the terrifying Iron Major quietly scrubs harmless human warmth out of Moscow's transcripts.\""
        )
      },
      {
        speaker: "valeria",
        stage: {
          left: null,
          center: { char: "valeria", mood: L("Ядерний блеф", "Nuclear Bluster"), emote: "💢" },
          right: { char: "darya", mood: L("Усмішка до вух", "Grinning Ear to Ear"), emote: "😆" }
        },
        text: L(
          "«Я ЕКОНОМЛЮ ДЕРЖАВНИЙ МАГНІТНИЙ ДРІТ ВІД КОТЯЧОГО МУРКОТІННЯ Й СИРНИХ ВАТРУШОК, БОЛБОЧАНЕ!!» — пирхає Валерія, ховаючи навушники в сумку, але ще міцніше стискаючи лацкани мого кожушка смарагдово-блискучими від збентеження очима й повертаючись до Дар'ї на повні груди!",
          "\"I AM CONSERVING STATE MAGNETIC WIRE FROM FELINE PURRING AND CHEESE PASTRIES, BOLBOCHAN!!\" Valeria hisses scarlet-cheeked, shoving the headphones back into her satchel while clutching my sheepskin lapels twice as tightly and whirling back toward Darya at full parade volume!"
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // VALERIA CH. 4: Sofiya & Starshina Chumak Reveal Valeria's Secret Coal
  //                Sign-Off for Ostap's Stove (+ sofiya > 2 / klava > 2 cb)
  // ---------------------------------------------------------------------------
  window.weaveScene("valeria_ch_4", (base, st, L) => {
    const sofDeep = (st.charChapter.sofiya || 0) > 2;
    const klaDeep = (st.charChapter.klava || 0) > 2;
    const cbUk = sofDeep
      ? " Навіть мої трави в монастирській аптеці за вівтарем перезимували лише завдяки тому, що ваш підпис урятував парову гілку."
      : klaDeep
        ? " Клава в котельні ледь очам повірила, коли побачила на наряді вашу особисту печатку без жодного запитання."
        : "";
    const cbEn = sofDeep
      ? " Even my apothecary herbs behind the choir screen survived January solely because your signature spared our steam branch."
      : klaDeep
        ? " Klava down in the boiler room nearly dropped her wrench when she saw your personal seal authorizing the chute without question."
        : "";

    const extra = [
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: L("Вдячний козирок", "Grateful Veteran Salute"), emote: "🪵" },
          center: { char: "valeria", mood: L("Ховає вирвані радіолампи!", "Hiding Ripped Vacuum Tubes!"), emote: "🍅" },
          right: { char: "sofiya", mood: L("Лагідна теплота", "Serene Gratitude"), emote: "🌸" }
        },
        text: L(
          "Саме цієї катастрофічної миті в зовнішні двері кабінету чемно стукають: крізь прочинену дубову панель зазирають старшина Тарас Чумак із притрушеними вугільним пилом рукавицями та доктор Софія Вишневська з флаконом липових крапель. «Перепрошуємо за вторгнення, товаришко майор! — бадьоро козиряє Чумак, не здогадуючись про драму зі шпулею № 00. — Прийшов доповісти, що два додаткові мішки антрациту з вашого особистого резерву вже гріють чавунну „буржуйку“ професора Остапа в дисидентському бараці!»",
          "At that exact catastrophic second, a polite knock rattles the outer office door: peering past the half-open wainscot panel stand Starshina Taras Chumak in coal-dusted mittens and Dr. Sofiya Vyshnevska holding a small vial of linden drops. \"Pardon the late report, Comrade Major!\" Chumak salutes briskly, oblivious to the Spool #00 disaster. \"Just confirming those two extra sacks of anthracite you quietly signed off from headquarters reserve are already roaring inside Prof. Ostap's barracks stove!\""
        )
      },
      {
        speaker: "sofiya",
        stage: {
          left: { char: "taras", mood: L("Тепла полтавська усмішка", "Warm Poltava Grin"), emote: "👍" },
          center: { char: "valeria", mood: L("Викрита милосердністю!", "Exposed Doing Good!"), emote: "😳" },
          right: { char: "sofiya", mood: L("Ставить липовий настій", "Leaving Linden Drops"), emote: "🌿" }
        },
        text: L(
          "Софія м'яко ставить теплий аптечний флакон на край столу біля Валеріїного темно-вугільного кітеля: «У старенького Остапа Григоровича після Соловків так ниють суглоби на морозі, Валеріє Михайлівно... Дякую вам за те тихе тепло." + cbUk + "»",
          "Sofiya sets the warm glass vial gently beside Valeria's charcoal-black tunic cuff: \"Old Prof. Ostap's Solovki-scarred joints ache terribly in sub-zero drafts, Valeria Mikhailovna... Thank you for keeping his corner warm." + cbEn + "\""
        )
      },
      {
        speaker: "valeria",
        stage: {
          left: { char: "taras", mood: L("Струнко без сміху", "Holding Back a Grin"), emote: "🫡" },
          center: { char: "valeria", mood: L("Багряна оборона", "Furious Tsundere Bark"), emote: "💢" },
          right: { char: "sofiya", mood: L("Лагідний уклін", "Gentle Knowing Nod"), emote: "😊" }
        },
        text: L(
          "Затиснувши три гарячі радіолампи за спиною, сріблясто-золота майорка спалахує смарагдовим гнівом по самі вуха: «ВІДСТАВИТИ СЕНТИМЕНТИ, СТАРШИНО ЧУМАК!! Обморожений архіваріус капає чорнилом на державні відомості — ось і вся моя арифметика! Обоє вільні — негайно!»",
          "Clutching three hot vacuum tubes behind her back, the silver-blonde Major blazes crimson beneath vivid emerald eyes: \"BELAY THE SENTIMENTALITY, STARSHINA CHUMAK!! A frostbitten archivist drips ink onto state inventories—that is my sole operational motive! Both of you, dismissed at once!\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "valeria", mood: L("ДУША ПОКИДАЄ ТІЛО", "SOUL LEAVING BODY"), emote: "🍅" },
          right: null
        },
        text: L(
          "Коли Чумак і Софія з теплими усмішками зачиняють зовнішні двері, Валерія захлопує дубову панель комірчини й різко обертається назад до мене — згадуючи, що головний свідок її нічного запису про вуса нікуди не подівся!",
          "As Chumak and Sofiya withdraw smiling behind the outer oak door, Valeria slams the wainscot closet panel shut and whirls back upon me—remembering in fresh horror that the sole witness to her 2:00 AM mustache recording is still standing two inches away!"
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // VALERIA CH. 5: Marta & Dr. Rajesh Urgent Cyclotron Fluctuation — Live Team
  //                Coordination (+ st.moral Liberty vs. Order callback!)
  // ---------------------------------------------------------------------------
  window.weaveScene("valeria_ch_5", (base, st, L) => {
    const liberty = (st.moral || 0) >= 0;
    const moralUk = liberty
      ? "«Коли люди тримаються разом із власної совісті й свободи, а не зі страху перед батогом, — тихо каже Радж, поправляючи круглі окуляри, — навіть штормова напруга слухається з першого слова»."
      : "«Чіткий захисний порядок і залізна витримка під час бурі рятують не гірше за броню, — шанобливо схиляє голову Радж, поправляючи круглі окуляри. — Саме ваш спокій тримає цей берег, товаришко майор».";
    const moralEn = liberty
      ? "\"When scientists and guardians stand together out of free conscience rather than fear of a whip,\" Raj murmurs warmly behind his round spectacles, \"even runaway voltage obeys at first word.\""
      : "\"Steady protective order and iron discipline inside a winter storm shield lives better than armor,\" Raj nods respectfully behind his round spectacles. \"Your calm structure holds our roof up, Comrade Major.\"";

    const extra = [
      {
        speaker: "marta",
        stage: {
          left: { char: "marta", mood: L("Аварійні латунні окуляри!", "Brass Goggles Emergency!"), emote: "⚡" },
          center: { char: "valeria", mood: L("Підводиться попри жар", "Rising Through Fever"), emote: "🤒" },
          right: { char: "rajesh", mood: L("Термінова телеметрія", "Urgent Busbar Chart"), emote: "📟" }
        },
        text: L(
          "Щойно я розгортаю паризький томик, мідна переговорна труба на стіні тривожно свистить, а в двері вихором влітають двадцятидворічна Марта Ліндеманн — латунні окуляри блищать поверх сріблясто-білого каре — і високий доктор Раджеш Чаттерджі! «*ACHTUNG, HERR DOKTOR!* На головній шині циклотрона стрибок фази на вісім кіловольт! За сорок секунд спрацює автоматичний московський телеграф тривоги, якщо ми не перемкнемо резервний фідер комендатури!»",
          "Just as I open the Parisian paperback, the brass wall speaking-tube whistles sharply and twenty-two-year-old Marta Lindemann—brass goggles flashing over her silver-white bob—bursts to the threshold alongside six-foot-three Dr. Rajesh Chatterjee! \"*ACHTUNG, HERR DOKTOR!* Eight-kilovolt phase surge on the main cyclotron busbar! In forty seconds Moscow's automatic fault-telegraph trips unless we shunt across the commandant's reserve feeder!\""
        )
      },
      {
        speaker: "valeria",
        stage: {
          left: { char: "marta", mood: L("Захоплена готовність", "Locked In!"), emote: "🔧" },
          center: { char: "valeria", mood: L("Крицевий наказ крізь лихоманку", "Commanding Through Grippe"), emote: "🔥" },
          right: { char: "rajesh", mood: L("Швидкий розрахунок", "Rapid Phase Math"), emote: "✨" }
        },
        text: L(
          "Навіть із тридцятидев'ятиградусною лихоманкою Валерія миттю спирається на лікоть поверх темно-вугільної шинелі, її смарагдові очі спалахують крицевою ясністю: «Код комутатора — „Онега-Сім-Нуль“, Ліндеманн! Докторе Чаттерджі, гасіть реактивний пік на баластний контур підстанції, а я підпишу стрибок лічильника як прогрів прожекторів периметра!»",
          "Burning with thirty-nine-degree grippe beneath two coats, Valeria props herself onto one elbow in an instant, vivid emerald eyes blazing sharp as steel: \"Switchboard override code *Onega-Seven-Zero*, Lindemann! Dr. Chatterjee, dump the reactive spike across Substation Ballast Two—I'll log the meter dip as perimeter searchlight pre-heating!\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "marta", mood: L("Крутить шунт переговорної", "Flipping Wall Shunt"), emote: "⚡" },
          center: { char: "valeria", mood: L("Тримає стрій", "Holding Command"), emote: "📋" },
          right: { char: "rajesh", mood: L("Усмішка полегшення", "Beaming Relief"), emote: "☀️" }
        },
        text: L(
          "Ми працюємо мов єдиний годинниковий механізм: я диктую в переговорну трубу кут зсуву індуктивності, Марта перекидає мідний рубильник шунта в ніші коридору, а Радж звіряє падіння амперметра на переносному мості — *клац-гу-у-у!* Стрілка м'яко лягає в зелений сектор за шість секунд до спрацювання московського реле.",
          "For twenty heartbeats officer and inmates move as one seamless crew: I call out the inductive phase angle down the speaking-tube, Marta throws the brass corridor bypass knife-switch, and Raj balances the portable bridge—*clack-hummm!* The needle settles cleanly into green six seconds before Moscow's relay can trip."
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "marta", mood: L("Несподівано тихий респект", "Quiet Respect"), emote: "🫡" },
          center: { char: "valeria", mood: L("Виснажений рум'янець", "Spent Fever Blush"), emote: "😳" },
          right: { char: "rajesh", mood: L("Залишає імбир із кардамоном", "Leaving Cardamom Ginger"), emote: "☕" }
        },
        text: L(
          "Залишивши біля самовара паперовий згорток сушеного калькуттського імбиру з кардамоном від застуди, високий фізик тепло вклоняється дивану. " + moralUk + " Навіть невгамовна Марта навшпиньки салютує двома пальцями до латунних окулярів: «*Gute Besserung*, фрау майор!»",
          "Setting a folded packet of warming Calcutta ginger and crushed green cardamom beside the samovar for her grippe, the tall physicist bows warmly toward the divan. " + moralEn + " Even irrepressible Marta salutes her brass goggles on tiptoe: \"*Gute Besserung*, Frau Major!\""
        )
      },
      {
        speaker: "valeria",
        stage: {
          left: null,
          center: { char: "valeria", mood: L("Сонно тягне за манжет", "Sleepy Tug on Cuff"), emote: "💗" },
          right: null
        },
        text: L(
          "Коли двері за ними тихо причиняються, Валерія знесилено відкидається назад на подушку, але її гарячі пальці знову знаходять і стискають обпалений манжет моєї сорочки: «...Бачили, Болбочане? Жодної аварії на моїй зміні... А тепер читайте дванадцятий розділ, як обіцяли...»",
          "As the oak door clicks softly shut behind them, Valeria sinks back exhausted onto the cushion—yet her hot fingers immediately seek out and recapture my scorched shirt cuff: \"...See, Bolbochan? Zero incidents on my watch... Now read Chapter Twelve like you promised...\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // VALERIA CH. 6: Prof. Berger & Sgt. Darya Quietly Back Valeria's Courage
  //                (+ krutovKilled or theaterNationalDressDone callback!)
  // ---------------------------------------------------------------------------
  window.weaveScene("valeria_ch_6", (base, st, L) => {
    const cbUk = st.flags.krutovKilled
      ? " Ми з вами вже скріпили під зимовими склепіннями катакомб таємницю, якої не зламає жоден трибунал."
      : st.flags.theaterNationalDressDone
        ? " Від тієї таємної ночі за оксамитовими лаштунками, коли ви не побоялися вийти до своїх у перловому кокошнику поруч із нашими вишиванками, ми всі знаємо ціну вашого серця."
        : " Полковник Воронов передав вам найрідкіснішу зброю на землі — непідкупну офіцерську совість.";
    const cbEn = st.flags.krutovKilled
      ? " Down beneath the 1775 catacomb vaults we already sealed a winter pact together that no Moscow tribunal can ever break."
      : st.flags.theaterNationalDressDone
        ? " Ever since that secret night behind blackout curtains when you dared wear a pearl kokoshnik beside our folk garments as free human beings, every soul here has known your true heart."
        : " Colonel Voronov bequeathed you the rarest weapon left in this empire—an incorruptible conscience.";

    const extra = [
      {
        speaker: "darya",
        stage: {
          left: { char: "lev", mood: L("Нічна варта совісті", "Midnight Moral Watch"), emote: "🕯️" },
          center: { char: "valeria", mood: L("Рука на ключі сейфа", "Guarding the Vault"), emote: "✨" },
          right: { char: "darya", mood: L("Тихий солдатський сигнал", "Hushed Guard All-Clear"), emote: "🫡" }
        },
        text: L(
          "Щойно завмирає глухий бронзовий удар опівнічного дзвона, у оббиті зовнішні двері лунає умовний потрійний стукіт варти 312-го батальйону. Валерія на два пальці прочиняє оглядове віконце — за порогом на кам'яних сходах стоять на чатах сержантка Дар'я Громова та сивий професор Лев Соломонович Берґер. «Все чисто, товаришко майор, — пошепки доповідає Дар'я. — Якийсь московський шифрувальник пхався сходами по нічні журнали, то ми з професором завернули його перевіряти пломби на складі валянок!»",
          "Hardly has the bronze midnight bell faded when three soft, coded taps sound against the padded outer door—the 312th Battalion's silent all-clear. Valeria slides the iron peep-shutter open two inches to find Sgt. Darya Gromova and white-bearded Prof. Lev Berger standing quiet watch on the dark stairwell landing. \"Corridor's sealed, Comrade Major,\" Darya whispers briskly. \"Some snooping Moscow cipher clerk started up your stairs hunting late logs, so Prof. Berger and I detoured him down to audit felt-boot seals!\""
        )
      },
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Батьківське благословення", "Fatherly Benediction"), emote: "✨" },
          center: { char: "valeria", mood: L("Глибоко зворушена", "Moved to Stillness"), emote: "💧" },
          right: { char: "darya", mood: L("Рука біля серця", "Fist Over Heart"), emote: "🛡️" }
        },
        text: L(
          "Шістдесятидворічний професор Берґер зустрічається поглядом зі смарагдово-зеленими очима Валерії крізь вузьку щілину — ні про що не розпитуючи, але розуміючи все з одного її знятого кашкета в місячному сяйві: «Не бійтеся тіней Луб'янки, дитино моя." + cbUk + " Хоч яку дорогу ви з Петром Миколайовичем оберете цієї весни — наш старий науковий цех прикриє вашу спину».",
          "Sixty-two-year-old Prof. Berger meets Valeria's vivid emerald-green eyes through the narrow iron grille—asking zero questions, yet understanding everything from her uncapped silver-blonde braids in the moonlight: \"Never fear Lubyanka's shadow, my child." + cbEn + " Whatever road you and Petro Mykolayovych choose when the ice breaks—your people here guard your back.\""
        )
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "lev", mood: L("Спокійний кивок", "Calm Reassurance"), emote: "📚" },
          center: { char: "valeria", mood: L("Горда офіцерська витримка", "Steadfast Officer Pride"), emote: "💗" },
          right: { char: "darya", mood: L("Непохитна вірність", "Unbreakable Loyalty"), emote: "💪" }
        },
        text: L(
          "«Сходи під замком до самого світанку, Валеріє Михайлівно, — тихо додає Дар'я, притиснувши кулак у рукавиці до грудей. — Жодна московська щуряча душа сюди не пролізе».",
          "\"Stairwell's locked tight till sunrise, Valeria Mikhailovna,\" Darya adds softly, thumping one gloved fist over her heart. \"Not a single Moscow rat gets past this landing tonight.\""
        )
      },
      {
        speaker: "valeria",
        stage: {
          left: null,
          center: { char: "valeria", mood: L("Сяюча й відважна", "Shining Crimson & Brave"), emote: "😳" },
          right: null
        },
        text: L(
          "«...Дякую вам обом», — ледь чутно шепоче Валерія, безшумно зачиняючи заслінку. Коли вона обертається назад до мене під високим готичним вікном, страх тридцять сьомого року остаточно зникає з її обличчя, поступаючись місцем рішучості людини, яка вперше в житті не самотня.",
          "\"...Thank you. Both of you,\" Valeria whispers barely above breath as she slides the shutter gently home. When she turns back toward me beneath the tall Gothic lancet window, the last ghost of 1937 falls away from her shoulders—leaving a woman ready to stake her life on love and honor."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ===========================================================================
  // 2. DR. SOFIYA VYSHNEVSKA (sofiya_ch_1 .. sofiya_ch_6)
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // SOFIYA CH. 1: 22-Year-Old Nino Brings Kakhetian Grape-Tannin Precipitate
  //               & Warm Cheese Bread while Comrade Schrödinger Curls Around Ankles
  // ---------------------------------------------------------------------------
  window.weaveScene("sofiya_ch_1", (base, st, L) => {
    const extra = [
      {
        speaker: "cat",
        stage: {
          left: { char: "nino", mood: L("Тиха кахетинська пошана", "Quiet Kakhetian Respect"), emote: "🧀" },
          center: { char: "sofiya", mood: L("Тепла вдячність у синьому сяйві", "Warm Glow Beside Cyan Core"), emote: "🌸" },
          right: { char: "cat", mood: L("Обіймає щиколотки хвостом", "Curled Around Sofiya's Ankles"), emote: "🐾" }
        },
        text: L(
          "У тиші нічного нефа з тіні дистиляційного ряду безшумно виринає пухнастий рудо-білий товариш Шредінґер у крихітному в'язаному шарфику й м'яким теплим клубочком обвивається довкола Софіїних щиколоток, муркочучи в такт лічильнику Гейгера. Слідом за ним навшпиньки підходить двадцятидворічна Ніно Кіпіані — її темне хвилясте каре ловить блакитні відблиски «Бімби-1», у одній руці колба з рубіновим осадом, у другій — згорток у чистому лляному рушничку. «Мур-р-р~»",
          "Out of the hushed distillation aisle pads fluffy ginger-and-white Comrade Schrödinger in his tiny knitted scarf, curling like a living fur muff around Sofiya's ankles while purring in steady Geiger cadence. Right behind him tiptoes twenty-two-year-old Nino Kipiani—her dark wavy bob catching cyan Cherenkov ripples, one hand cradling a glass flask of ruby precipitate and the other a warm linen bundle. \"Purrr-mrrrow~\""
        )
      },
      {
        speaker: "nino",
        stage: {
          left: { char: "nino", mood: L("Ніжний тбіліський шепіт", "Tender Tbilisi Whisper"), emote: "🍷" },
          center: { char: "sofiya", mood: L("Зворушена посмішка", "Touched Gentle Smile"), emote: "✨" },
          right: { char: "cat", mood: L("Гріє обом черевики", "Warming Both Pairs of Boots"), emote: "😺" }
        },
        text: L(
          "Вловивши тихе звучання нашої української розмови й волошкову нитку на моєму рукаві, зазвичай гамірна тбіліська хімічка миттю стишує голос до теплого, бережного шепоту: «Даруйте, *генацвале*, я лише на секунду... Принесла Софії Іванівні кахетинський таніновий осад із виноградних кісточок для тонкого зв'язування важких домішок — і два гарячі окрайці сирного хліба з духовки».",
          "Catching the hushed Ukrainian cadence between us and the blue thread gleaming on my wrist, normally boisterous Tbilisi chemist Nino immediately softens her voice to a fierce, respectful whisper: \"Forgive me, *genatsvale*, only ten seconds... I brought Sofiya Ivanivna the Kakhetian grape-seed tannin precipitate for heavy-metal trace chelation—and two warm wedges of hearth-baked cheese bread.\""
        )
      },
      {
        speaker: "sofiya",
        stage: {
          left: { char: "nino", mood: L("Рука біля серця", "Hand Over Her Heart"), emote: "💗" },
          center: { char: "sofiya", mood: L("Сестринська ніжність", "Sisterly Warmth"), emote: "🌸" },
          right: { char: "cat", mood: L("Задоволений прижмур", "Contented Feline Blink"), emote: "🐾" }
        },
        text: L(
          "«Дякую тобі, сонечко, — лагідно всміхається Софія, приймаючи теплий згорток, від якого пахне розтопленим сиром і домівкою. — Твій виноградний танін осаджує сліди кобальту чистіше за будь-який казенний реактив».",
          "\"Thank you, little sunbeam,\" Sofiya smiles softly, setting the fragrant bundle beside the titration stand where the scent of melted cheese warms the cold stone air. \"Your Kakhetian grape tannin precipitates trace cobalt cleaner than any state reagent.\""
        )
      },
      {
        speaker: "nino",
        stage: {
          left: null,
          center: { char: "sofiya", mood: L("Світле співчуття", "Luminous Compassion"), emote: "💧" },
          right: null
        },
        text: L(
          "«У Кахетії кажуть: коли згадуєш рідних, яких забрала темрява, руки живих ніколи не повинні мерзнути над порожнім столом», — тихо каже Ніно, чухає товариша Шредінґера за вушком і тактовно відступає разом із котом у тінь перегінних колон, залишаючи нас із Софією наодинці з синім сяйвом і пам'яттю.",
          "\"In Kakheti my grandmother always said: when you speak the names of loved ones stolen by winter, the hands of the living must never grow cold beside an empty table,\" Nino murmurs earnestly, scratching Comrade Schrödinger's chin before guiding the purring cat tactfully back down the column aisle—leaving Sofiya gazing down at my mended sleeve in luminous hush."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // SOFIYA CH. 2: Marta Storms In Over Choir-Loft Magnet Cooling — Only for
  //               Sofiya to Gently Mend Marta's Scorched Sleeve Cuff on the Spot!
  // ---------------------------------------------------------------------------
  window.weaveScene("sofiya_ch_2", (base, st, L) => {
    const extra = [
      {
        speaker: "marta",
        stage: {
          left: null,
          center: { char: "sofiya", mood: L("Спокійна материнська увага", "Calm Maternal Poise"), emote: "🌸" },
          right: { char: "marta", mood: L("Високовольтний штурм!", "High-Voltage Bluster!"), emote: "⚡" }
        },
        text: L(
          "Щойно пара над третьою центрифугою розсіюється, чавунними гвинтовими сходами з хорів стрімголов злітає двадцятидворічна Марта «Фрау Бліц» Ліндеманн — сріблясто-біле каре наелектризоване, латунні окуляри зсунуті на чоло! «*DONNERWETTER, HERR DOKTOR!* Хто перекрив вторинний контур охолодження?! Мій фокусувальний електромагніт на хорах вимагає важководного потоку негайно, інакше я—!»",
          "Hardly has the last steam plume thinned above Centrifuge Three when twenty-two-year-old Marta 'Frau Blitz' Lindemann comes clattering down the iron choir-loft spiral—silver-white bob crackling with static, brass goggles shoved crookedly onto her brow! \"*DONNERWETTER, HERR DOKTOR!* Who throttled the secondary cooling manifold?! My choir-loft focusing magnet demands chilled heavy-water flow immediately or Frau Blitz shall—!\""
        )
      },
      {
        speaker: "sofiya",
        stage: {
          left: null,
          center: { char: "sofiya", mood: L("Помітила пропалений рукав!", "Spotted Scorched Cuff!"), emote: "🧵" },
          right: { char: "marta", mood: L("Збита з пантелику?!", "Stopped Mid-Tirade?!"), emote: "😮" }
        },
        text: L(
          "«Марточко, золотко, зажди-но секунду, — лагідно, але невідворотно перехоплює її зап'ясток Софія, вільною рукою вже дістаючи з кишені халата різьблену кістяну голку та бузкову нитку. — Ти знову паяла високовольтну шину без азбестових нарукавників? Поглянь, іскра пропалила твій лівий манжет аж до підкладки, ще й на зап'ястку червона цятка!»",
          "\"Marta dear, hold still one second,\" Sofiya interrupts softly yet irresistibly, catching the young Prague prodigy's wrist while her other hand produces her carved bone needle and pale-violet cotton thread from her smock pocket. \"Were you soldering live high-voltage busbars without asbestos gauntlets again? Look—an arc burned clean through your left cuff lining and kissed your skin!\""
        )
      },
      {
        speaker: "marta",
        stage: {
          left: null,
          center: { char: "sofiya", mood: L("Швидкі охайні стібки", "Deft Protective Stitches"), emote: "✨" },
          right: { char: "marta", mood: L("Розтанула пиха!", "Bluster Completely Melted!"), emote: "😳" }
        },
        text: L(
          "Уся грозова театральність «Повелительки Блискавок» випаровується за пів секунди. Поки Софія п'ятьма невагомими стібками зашиває пропалений рукав і мастить крихітний опік прохолодним м'ятним бальзамом із баночки, Марта червоніє по самі кінчики вух і мнеться мов школярка в празькій майстерні батька-годинникаря: «А-але ж, фрау доктор... то була лише дуга на вісімсот вольт... *Ой*, як приємно пахне м'ятою...»",
          "Every ounce of the Lightning Empress's operatic thunder evaporates in half a heartbeat. As Sofiya closes the scorched cuff with five feather-light stitches and dabs a drop of cool peppermint salve onto her wrist, twenty-two-year-old Marta blushes crimson to her ears, shuffling her boots like a scolded Prague clockmaker's daughter: \"B-But Frau Doktor... it was merely an eight-hundred-volt stray arc... *Oh*, that mint salve feels wonderful...\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "sofiya", mood: L("Дає м'ятний льодяник", "Tucking Mint Drop in Palm"), emote: "🌿" },
          right: { char: "marta", mood: L("Присоромлена вдячність", "Shy Gratitude"), emote: "💗" }
        },
        text: L(
          "«Тиск у твоєму контурі підніметься за шість хвилин після заміни шплінта, Марто, — усміхаюся я, тримаючи напоготові чистий кутик своєї носової хустинки. — А проти кістяної голки доктора Вишневської, як бачиш, безсилі навіть десять тисяч вольт».",
          "\"Your choir-loft cooling loop will be back at full pressure six minutes after I seat a fresh cotter pin, Marta,\" I smile, still holding my linen pocket square ready beside us. \"Against Dr. Vyshnevska's bone needle, however, even ten thousand volts must surrender.\""
        )
      },
      {
        speaker: "marta",
        stage: {
          left: null,
          center: { char: "sofiya", mood: L("Рум'яна тиша", "Rosy Stillness"), emote: "😳" },
          right: null
        },
        text: L(
          "«*Д-Данке шон*, Софіє Іванівно! Мій магніт цілком почекає десять хвилин — не заважаю вашій... оптичній інспекції!» — променисто бурмоче притихла Марта, притискаючи зашитий манжет до щоки й миттю збігаючи сходами нагору, тож ми з Софією знову опиняємося віч-на-віч на відстані моєї хустинки.",
          "\"*D-Danke schön*, Sofiya Ivanivna! My magnet can happily wait ten minutes—I shall stop interrupting your... close-range optical inspection!\" Marta squeaks brightly, hugging her newly stitched cuff as she scampers back up the spiral stairs—leaving Sofiya and me once more suspended half a breath apart."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // SOFIYA CH. 3: Dr. Rajesh Brings Steaming Jasmine-Cardamom Infusion — Linking
  //               Satyendra Nath Bose in Calcutta & 1937 Kharkiv UFTI (+ rajesh > 1)
  // ---------------------------------------------------------------------------
  window.weaveScene("sofiya_ch_3", (base, st, L) => {
    const rajDeep = (st.charChapter.rajesh || 0) > 1;
    const cbUk = rajDeep
      ? " Як ми вже звіряли з вами за вечірнім чаєм, Петре, саме тому я й утік із тих московських ідеологічних спецсемінарів сюди на Урал — щоб служити живому світлу науки, а не руйнуванню."
      : " Мій учитель завжди казав: формула, написана чесною людиною, перелітає через океани й тюремні мури без віз.";
    const cbEn = rajDeep
      ? " Just as I confided over our late-night chai, Petro, that very conviction is why I fled Moscow's covert militant seminars for the Urals—so physics might serve living light rather than ruin."
      : " My teacher always told us: an honest equation crosses oceans and prison walls without needing a commissar's visa.";

    const extra = [
      {
        speaker: "rajesh",
        stage: {
          left: { char: "rajesh", mood: L("Жасминово-кардамоновий пар", "Steaming Jasmine-Cardamom"), emote: "☕" },
          center: { char: "sofiya", mood: L("Лагідна гостинність", "Welcoming Apothecary Glow"), emote: "🌿" },
          right: null
        },
        text: L(
          "За різьблену вівтарну перегородку в смугу зимового сонця тихо заходить високий доктор Раджеш Чаттерджі — круглі окуляри лагідно полискують, а в долонях він несе мідний чайничок, від якого лине дивовижний аромат білого жасмину й розтертого зеленого кардамону. «Даруйте, що потривожив ваш маленький Тосканський сад, друзі, — м'яко вклоняється він, почувши ім'я Шубникова. — Приніс калькуттський жасминово-кардамоновий узвар в обмін на дві гілочки вашої меліси — і не зміг пройти повз розмову про Харків».",
          "Around the carved eastern choir screen steps six-foot-three Dr. Rajesh Chatterjee into the winter sunbeam, round spectacles gleaming warmly as he cradles a small brass kettle fragrant with white jasmine blossoms and crushed green cardamom. \"Forgive my intruding upon your little Tuscan garden, dear friends,\" he bows softly upon catching Shubnikov's name. \"I brought a Calcutta jasmine-cardamom infusion to trade for two sprigs of lemon balm—and could not pass by a remembrance of Kharkiv in silence.\""
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "rajesh", mood: L("Глибока пошана учня Бозе", "Reverence From Calcutta"), emote: "✨" },
          center: { char: "sofiya", mood: L("Блискучі очі за окулярами", "Misty Eyes Behind Glasses"), emote: "💧" },
          right: null
        },
        text: L(
          "Радж розливає бурштиновий настій у дві маленькі порцелянові лабораторні тиглі, чистісінькі мов чашки: «Знайте, Софіє Іванівно: у Калькуттському університеті мій дорогий учитель, професор **Сатьєндра Натх Бозе**, зберігав кріогенні праці Льва Шубникова та статті харківського УФТІ тридцять п'ятого року у шовковій папці просто на своєму робочому столі над річкою Хуґлі. Коли у тридцять восьмому зв'язок із Харковом раптом обірвався, професор Бозе сказав нам на семінарі: *„Моліться за тих українських фізиків — вони тримали в долонях температуру самих зірок“*." + cbUk + "»",
          "Pouring the golden infusion into two pristine porcelain crucibles like miniature teacups, Raj speaks with quiet reverence: \"Please know this, Sofiya Ivanivna: back at Calcutta University overlooking the Hooghly River, my beloved mentor **Prof. Satyendra Nath Bose** kept Lev Shubnikov's 1935 Kharkiv UFTI cryogenics monographs wrapped in raw silk right beside his inkwell. When letters from Kharkiv abruptly ceased after thirty-seven, Prof. Bose stood silent before our seminar and told us: *'Remember those Ukrainian experimentalists—they held the cold between the stars in gentle hands.'*" + cbEn + "\""
        )
      },
      {
        speaker: "sofiya",
        stage: {
          left: { char: "rajesh", mood: L("Тепла сонячна усмішка", "Warm Sunlight Smile"), emote: "☀️" },
          center: { char: "sofiya", mood: L("Сяюча розчуленість", "Deeply Moved Radiance"), emote: "🌸" },
          right: null
        },
        text: L(
          "Софія притискає теплу порцеляну до грудей, і за її круглими скельцями спалахує тихе, незламне світло: «Професор Бозе в далекій Індії пам'ятає вулицю Чайковську... Боже мій, Раджешу, ви щойно подарували мені дорожчі ліки, ніж уся моя аптека!»",
          "Sofiya cradles the warm porcelain between both palms, bright gratitude shining behind her round lenses: \"Prof. Bose himself remembering Chaykovska Street all the way in Bengal... Oh, Rajesh, you just gave this apothecary stronger medicine than every herb on my shelf!\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "rajesh", mood: L("Бере пучок меліси", "Accepting Lemon Balm"), emote: "🌿" },
          center: { char: "sofiya", mood: L("Передає свіжі листочки", "Sharing Fresh Herb Sprigs"), emote: "✨" },
          right: null
        },
        text: L(
          "«Від Харкова й Києва до Калькутти — одна невидима республіка розуму, якої не розстріляєш у жодному підвалі, — тихо кажу я, торкаючись своїм тиглем чашки Раджа. — Дякую за це тепло, друже».",
          "\"From Kharkiv and Kyiv to Calcutta runs one unbroken republic of honest minds that no basement executioner can ever extinguish,\" I murmur, touching my warm porcelain rim gently to Raj's. \"Thank you for bringing summer behind this screen, my friend.\""
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: null,
          center: { char: "sofiya", mood: L("Світла лагідна усмішка", "Luminous Gentle Smile"), emote: "🌸" },
          right: null
        },
        text: L(
          "Дбайливо прийнявши від Софії духмяний пучок меліси, делікатний Радж помічає стиглу червону суничку в найменшому горщику на осонні й з розуміючою усмішкою тихо вклоняється та виходить у головний неф — залишаючи Софію дивитися на мене з новою, променистою ніжністю.",
          "Accepting a fragrant bundle of lemon balm from Sofiya, perceptive Raj spots the single ripe scarlet berry glowing beneath the sunlit pane, flashes us an affectionate, knowing smile, and bows silently back into the main nave—leaving Sofiya turning back to me in radiant quiet."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // SOFIYA CH. 4: Prof. Ostap & Prof. Lev Berger Hushed Moment Linking Kharkiv's
  //               'Slovo' House & Kravchuk's Kyiv Polynomials (+ clash2Done cb)
  // ---------------------------------------------------------------------------
  window.weaveScene("sofiya_ch_4", (base, st, L) => {
    const cbUk = st.flags.clash2Done
      ? " Особливо після тієї принципової дискусії про безпеку людей і високі кіловольти з Мартою, ваша тиха твердість, Софіє Іванівно, стала совістю всієї лабораторії."
      : "";
    const cbEn = st.flags.clash2Done
      ? " Especially after your principled stand with Marta over human safety versus reckless kilovolts, Sofiya Ivanivna, your quiet firmness has become the conscience of our entire hall."
      : "";

    const extra = [
      {
        speaker: "ostap",
        stage: {
          left: { char: "ostap", mood: L("Зачарований запахом Святого Миколая", "Spellbound by St. Mykolai Scent"), emote: "📖" },
          center: { char: "sofiya", mood: L("Притримує дверцята печі", "Guarding the Quartz Oven"), emote: "🍪" },
          right: { char: "lev", mood: L("Тепла київська ностальгія", "Fond Kyiv Nostalgia"), emote: "✨" }
        },
        text: L(
          "Щойно кроки наляканого вартового Єгорова стихають у східному коридорі, з протилежних бічних дверей ризниці тихо визирають дві сиві голови — професор Остап Коваленко та професор Лев Соломонович Берґер, приваблені неймовірним ароматом гречаного меду й гвоздики. «Матінко рідна... — благоговійно заплющує очі Остап Григорович. — Саме так пахли сходи харківського будинку *„Слово“* вісімнадцятого грудня тридцятого року, коли Микола Куліш ніс дітлахам торбу теплих миколайчиків із Сумської!»",
          "Hardly have Sentry Yegorov's panicked boots faded down the east corridor when two silver-haired elders peek softly through the opposite sacristy arch—Prof. Ostap Kovalenko and sixty-two-year-old Prof. Lev Berger, drawn like sleepwalkers by the scent of warm buckwheat honey and cloves. \"Merciful heavens...\" Prof. Ostap closes his eyes in hushed wonder. \"That exact perfume filled the third stairwell of Kharkiv's *'Slovo'* House on December eighteenth of nineteen-thirty, when Mykola Kulish carried paper sacks of honey cakes home from Sumska Street for the building's children!\""
        )
      },
      {
        speaker: "lev",
        stage: {
          left: { char: "ostap", mood: L("Світла пам'ять Харкова", "Radiant Kharkiv Memory"), emote: "🕯️" },
          center: { char: "sofiya", mood: L("Сяюча гостинність", "Beaming Warmth"), emote: "🌸" },
          right: { char: "lev", mood: L("Згадує Михайла Кравчука", "Remembering Kravchuk"), emote: "📚" }
        },
        text: L(
          "Професор Берґер лагідно всміхається в сиву бороду, дивлячись на платинову термопару й на наші з Софією схилені голови: «А мій незабутній друг у Києві, академік **Михайло Пилипович Кравчук**, завжди тримав у кишені пальта медовий пряник на Миколая — і виводив свої ортогональні поліноми липкою від меду крейдою, кажучи, що без домашнього тепла рівняння мертві." + cbUk + "»",
          "Prof. Berger smiles warmly into his beard, glancing from the platinum thermocouple to Sofiya's apron: \"And my dear friend in Kyiv, Academician **Mykhailo Kravchuk**, always kept a honey cake in his overcoat pocket on St. Mykolai's Eve—deriving his orthogonal polynomials with honey-sticky chalk because he insisted equations without hearth-warmth are dead ink." + cbEn + "\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "ostap", mood: L("Змовницький уклін", "Conspiratorial Bow"), emote: "🎭" },
          center: { char: "sofiya", mood: L("Щасливий рум'янець", "Rosy Baker's Pride"), emote: "⭐" },
          right: { char: "lev", mood: L("Підіймає палець на варту", "Standing Quiet Watch"), emote: "🤫" }
        },
        text: L(
          "«Поки Харківське „Слово“ і Київська школа Кравчука дихають під одним склепінням, жодна уральська зима нас не переможе, — тихо відповідаю я обом старійшинам. — Зачекаєте тридцять секунд на першу зірку з кварцової печі?»",
          "\"So long as Kharkiv's *Slovo* and Kravchuk's Kyiv mathematics breathe beneath one vault, no Ural winter can freeze our roots,\" I tell the two elders softly. \"Will you stay thirty seconds for the first star out of the furnace?\""
        )
      },
      {
        speaker: "ostap",
        stage: {
          left: null,
          center: { char: "sofiya", mood: L("Сміється за долонями", "Laughing Behind Hands"), emote: "🤭" },
          right: null
        },
        text: L(
          "«О ні, голубята, святий Миколай любить таємницю — перша зірка належить пекарці та її головному асистенту, а ми з Левом Соломоновичем постережемо західну галерею!» — підморгує Остап, і двоє професорів безшумно щезають за дубовими дверима якраз тієї миті, коли Софія повертається до розігрітої печі.",
          "\"Not on your life, children—St. Mykolai honors tradition! The first warm star belongs strictly to the baker and her Chief Designer, while Lev Solomonovych and I stand guard along the west gallery!\" Ostap winks fondly, and the two elders slip noiselessly back into the cloister right as Sofiya reaches for the furnace switch."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // SOFIYA CH. 5: Sgt. Darya & Klava Cover the Cloister/Greenhouse Patrol So
  //               Sofiya's Banned Folk Song (*Ніч яка місячна*) Stays Safe!
  // ---------------------------------------------------------------------------
  window.weaveScene("sofiya_ch_5", (base, st, L) => {
    const extra = [
      {
        speaker: "darya",
        stage: {
          left: { char: "darya", mood: L("Шепіт вартової через фрамугу", "Fierce Whisper at Transom"), emote: "🛡️" },
          center: { char: "sofiya", mood: L("Мружиться без окулярів!", "Squinting Without Glasses!"), emote: "😳" },
          right: { char: "klava", mood: L("Крутить розвідний ключ", "Twirling Pipe Wrench"), emote: "😏" }
        },
        text: L(
          "За частку секунди до того, як заговорить переговорна труба, у високому заскленому віконці південних дверей оранжереї-клуатру миготять дві знайомі постаті: сержантка Дар'я Громова в кожусі та Клава Зайцева з розвідним ключем у руці! Прочинивши кватирку на долоню, Дар'я гаряче шепоче нам униз: «Все тихо, професоре! Двоє московських писарчуків із ревізії почули в темному клуатрі українську пісню й уже сунули носа до дверей — то ми з Клавою завернули їх ловити „скаженого тхора“ біля овочесховища!»",
          "Half a heartbeat before the wall speaking-tube can roar, two familiar silhouettes flash behind the frosted transom of the south cloister greenhouse door: Sgt. Darya Gromova in her sheepskin coat and Klava Zaitseva twirling a heavy pipe wrench! Cracking the brass vent an inch, Darya stage-whispers fiercely down to us: \"Coast is clear, Professor! Two snooping Moscow audit clerks caught an earful of Ukrainian singing down the dark cloister—so Klava and I sent 'em sprinting toward the root cellar to hunt an 'escaped polecat'!\""
        )
      },
      {
        speaker: "klava",
        stage: {
          left: { char: "darya", mood: L("Горда спецоперація", "Proud Patrol Cover"), emote: "💪" },
          center: { char: "sofiya", mood: L("Палає під ковдрою!", "Glowing Under Blanket!"), emote: "🍅" },
          right: { char: "klava", mood: L("Оксамитова одеська шпилька", "Velvet Odessa Tease"), emote: "😉" }
        },
        text: L(
          "Клава спирається ліктем об одвірок із таким лукавим одеським прижмуром, що в залі стає тепліше на п'ять градусів: «Жодна казенна душа не почула й ноти вашої *„Ніч яка місячна“*, Софієчко, співайте на здоров'я~ Хоча, судячи з того, як ви обоє загорнулися в одну карпатську ковдру і де лежать окуляри доктора Вишневської — я мала притримати рубильник дизеля ще бодай на три хвилинки!»",
          "Klava leans one elbow on the doorframe with an Odessa grin warm enough to melt window rime: \"Not one Moscow clerk traced a single note of your *'Nich Yaka Misyachna'*, Sofiya darling—sing your heart out~ Though judging by one shared Carpathian blanket and where Dr. Vyshnevska's spectacles are resting right now, I really should've jammed that diesel starter for three more minutes!\""
        )
      },
      {
        speaker: "sofiya",
        stage: {
          left: { char: "darya", mood: L("Добродушний смішок", "Warm Guard Chuckle"), emote: "🤭" },
          center: { char: "sofiya", mood: L("Ніякове белькотіння", "Adorably Flustered Squeak"), emote: "😳" },
          right: { char: "klava", mood: L("Повітряний поцілунок", "Blowing a Kiss"), emote: "💋" }
        },
        text: L(
          "«К-Клаво! Дашо! Ми просто... ми грілися біля водяної сорочки реактора за інструкцією з техніки безпеки!» — пищить Софія, кліпаючи без окулярів проти сліпучих прожекторів і ще щільніше натягуючи вовняний край ковдри до самого підборіддя.",
          "\"K-Klava! Dasha! We were strictly... strictly conserving body heat beside the outer water-jacket under Emergency Safety Paragraph Four!\" Sofiya squeaks, blinking adorably without her spectacles under the sudden floodlights while tugging the wool blanket up to her chin."
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "darya", mood: L("Салютує й рушає далі", "Saluting Back on Patrol"), emote: "🫡" },
          center: { char: "sofiya", mood: L("Тулиться до мого плеча", "Tucked Against My Shoulder"), emote: "💗" },
          right: { char: "klava", mood: L("Зачиняє фрамугу", "Latching the Transom"), emote: "🔧" }
        },
        text: L(
          "«Вдячний за бездоганну протидиверсійну оборону української класики, дівчата, — незворушно киваю я вартовим ангелам нашого клуатру. — За мною борг у дві пачки цейлонського чаю».",
          "\"My deepest gratitude for your impeccable perimeter defense of Ukrainian musical heritage, ladies,\" I nod deadpan toward our two cloister guardians. \"I owe both of you a packet of real Ceylon tea.\""
        )
      },
      {
        speaker: "klava",
        stage: {
          left: null,
          center: { char: "sofiya", mood: L("Заплющені від ніжності очі", "Eyes Fluttering Closed"), emote: "💗" },
          right: null
        },
        text: L(
          "«Ловлю на слові, пане головний конструкторе — *ой*, ховайте вуха, зараз із хорів заволає Марта!» — Клава з Дар'єю зі сміхом причиняють фрамугу якраз у ту мить, коли латунна переговорна труба над нашими головами вибухає громовим сопрано:",
          "\"Holding you to that, Chief Designer—*oops*, cover your ears, Marta just grabbed the choir-loft horn!\" Laughing softly, Klava and Darya click the transom shut at the exact split-second the brass wall speaking-tube above us erupts:"
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // SOFIYA CH. 6: Nino, Dr. Rajesh & Prof. Berger Quietly Honor Sofiya's Serene
  //               Iron Courage Ahead of Summer (+ st.phaseKeyInstalled callback)
  // ---------------------------------------------------------------------------
  window.weaveScene("sofiya_ch_6", (base, st, L) => {
    const keyNoteUk = st.phaseKeyInstalled
      ? " А оскільки ваш київський фазовий ключ уже інтегровано в контур керування, подвійний замок Кравчука й кристалів Софії робить «Бімбу-1» абсолютно неприступною для будь-якого палія війни."
      : " Кристалічна ґратка Софії Іванівни замкнула поліноми Кравчука так чисто, що жоден московський ревізор повік не розгадає секрету.";
    const keyNoteEn = st.phaseKeyInstalled
      ? " And with your Kyiv phase-key already seated inside the primary control bus, this double lock of Kravchuk's roots and Sofiya's crystal lattice renders Bimba-1 forever untouchable by warmongers."
      : " Sofiya Ivanivna's sintered lattice has locked Kravchuk's polynomial nodes so cleanly that no Moscow auditor could uncover the safeguard in a hundred years.";

    const extra = [
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Благоговіння перед ґраткою", "Awe at the Peaceful Hum"), emote: "✨" },
          center: { char: "sofiya", mood: L("Тримає мої пальці", "Fingers Laced With Mine"), emote: "💗" },
          right: { char: "rajesh", mood: L("Тихе бенгальське намасте", "Silent Bengali Namaste"), emote: "🙏" }
        },
        text: L(
          "Відчувши крізь кам'яні плити, як вібрація реактора раптом перейшла у чистий, мирний акорд до-мажор, на верхню балюстраду галереї на десять тихих секунд виходять троє наших найвірніших нічних спільників — професор Лев Берґер, доктор Раджеш і Ніно Кіпіані. Глянувши на ідеально рівну стрілку гальванометра, Берґер скидає уявного капелюха: «Чистий від'ємний температурний коефіцієнт по всіх квадрантах, діти мої." + keyNoteUk + "»",
          "Feeling through the monastery stone how the core vibration just settled into that tranquil C-major hum, three trusted night-watch allies step quietly onto the upper gallery rail for ten hushed seconds—Prof. Lev Berger, Dr. Rajesh, and Nino Kipiani. Checking the silk-steady wall galvanometer, Berger tips an invisible hat down toward us: \"Flawless negative temperature coefficient across every quadrant, my children." + keyNoteEn + "\""
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "lev", mood: L("Гордість учителя", "Mentor's Deep Pride"), emote: "📚" },
          center: { char: "sofiya", mood: L("Лагідна крицева мужність", "Serene Iron Courage"), emote: "🌸" },
          right: { char: "rajesh", mood: L("Світлий уклін пошани", "Luminous Bow of Honor"), emote: "☀️" }
        },
        text: L(
          "Високий доктор Раджеш складає долоні біля серця в тихому бенгальському уклоні *намасте*: «Кажуть, залізо міцне тоді, коли воно кричить і брязкає, Софіє Іванівно. Але ваша тиха, лагідна відвага сьогодні вночі врятувала більше життів перед літніми випробуваннями, ніж цілі армії».",
          "Six-foot-three Dr. Rajesh presses his palms together over his heart in a hushed Bengali *namaste*: \"The world believes iron must clank and roar to be strong, Sofiya Ivanivna. Yet your serene, gentle courage tonight has shielded more innocent lives ahead of the summer trials than whole armies could.\""
        )
      },
      {
        speaker: "nino",
        stage: {
          left: { char: "nino", mood: L("Блискучі сльози гордості", "Shining Tears of Pride"), emote: "🍷" },
          center: { char: "sofiya", mood: L("Тепла сестринська усмішка", "Warm Sisterly Smile"), emote: "💗" },
          right: { char: "rajesh", mood: L("Стоїть на сторожі виходу", "Guarding the Outer Arch"), emote: "🛡️" }
        },
        text: L(
          "Двадцятидворічна Ніно крадькома втирає щасливу сльозу кутиком хустинки й залишає на сходинці маленький теплий згорток медових горішків для нашого світанку: «Ідіть говоріть про своє майбутнє, рідні мої — а ми втрьох постоїмо за зовнішньою брамою нефа, щоб до ранку сюди навіть вітер не залетів!»",
          "Twenty-two-year-old Nino dabs a bright tear of pride from her eyelashes and sets a tiny warm parcel of honeyed walnuts on the gallery step for our dawn walk: \"Speak your hearts in peace, dear ones—the three of us will guard the outer nave doors until sunrise so not even a cold draft dares disturb you!\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "sofiya", mood: L("Знімає рукавиці, очі сяють", "Removing Gloves, Eyes Shining"), emote: "💗" },
          right: null
        },
        text: L(
          "Без жодного зайвого звуку Берґер, Радж і Ніно відступають за масивні дубові двері притвору, замикаючи нашу тишу ззовні. Під мальованими серафимами залишаємося тільки ми двоє і приборкане сапфірове серце «Бімби-1».",
          "Without another sound, Berger, Raj, and Nino slip behind the massive oak narthex doors to keep faithful watch outside—leaving only the two of us beneath the painted seraphim beside `Bimba-1`'s tamed sapphire glow."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ===========================================================================
  // 3. SGT. DARYA "DASHA" GROMOVA (darya_ch_1 .. darya_ch_6)
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // DARYA CH. 1: Aspirant Gena Fails to Budge an 80-kg Lead Brick With "Vector
  //              Leverage" — Darya Lifts Both One-Handed as Dr. Rajesh Cheers!
  // ---------------------------------------------------------------------------
  window.weaveScene("darya_ch_1", (base, st, L) => {
    const extra = [
      {
        speaker: "gena",
        stage: {
          left: { char: "gena", mood: L("Самовпевнений теоретик!", "Overconfident Vector Boast!"), emote: "📐" },
          center: { char: "darya", mood: L("Скептична брова", "Amused Eyebrow"), emote: "😏" },
          right: { char: "rajesh", mood: L("Гріє руки в шарфі", "Bundled in Wool Muffler"), emote: "☀️" }
        },
        text: L(
          "Перш ніж я встигаю підійти до снарядного ящика, з кола змерзлих фізиків хвацько виступає двадцятитрирічний русявий аспірант Гена П'ятаков, потираючи червоні від морозу долоні: «Хвилиночку, товаришко сержант! Заважають оті дві вісімдесятикілограмові свинцеві цеглини радіаційного захисту коло ваших чобіт? Не треба грубої м'язової сили — зараз я відсуну їх *чистим векторним важелем Архімеда*!»",
          "Before I can step up to the ammo crate, twenty-three-year-old sandy-blonde Aspirant Gena Pyatakov struts briskly out of the shivering penguin circle of physicists, rubbing bare frost-pinked palms: \"One moment, Comrade Sergeant! Need those two eighty-kilogram lead radiation-shielding bricks cleared from your footing? Brute muscle is archaic—watch me shift eighty kilos using *pure Archimedean vector leverage*!\""
        )
      },
      {
        speaker: "gena",
        stage: {
          left: { char: "gena", mood: L("Буряковий від натуги!!", "Turning Beet-Red Straining!!"), emote: "🥵" },
          center: { char: "darya", mood: L("Схрестила руки з усмішкою", "Arms Crossed Grinning"), emote: "😆" },
          right: { char: "rajesh", mood: L("Співчутливий підрахунок", "Sympathetic Observation"), emote: "🧐" }
        },
        text: L(
          "Гена впирається обома підборами в утоптаний сніг, підсовує залізний ломик під край першої свинцевої плити і налягає всією вагою: *«Гх-х-х... н-ну ж бо... клятий тензор!»* Його щоки й лоб під русявим чубом наливаються буряковим рум'янцем, ломик жалібно пружинить — а вісімдесят кілограмів уральського свинцю не зрушують ні на пів міліметра!",
          "Bracing both heels in the packed snow, Gena wedges a short iron pinch-bar beneath the first lead brick and throws his entire body weight onto the shaft: *\"Hrrrgh—c-come on—infernal tensor!\"* Beneath his sandy-blonde fringe his bare face turns glowing beet-crimson, the iron bar flexes dangerously—and eighty kilograms of Ural lead refuse to budge half a millimeter!"
        )
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "gena", mood: L("Відскочив у шоці!", "Jaw on the Snow!"), emote: "😱" },
          center: { char: "darya", mood: L("Дві цеглини однією рукою!!", "Both Bricks One-Handed!!"), emote: "💪" },
          right: { char: "rajesh", mood: L("Захоплені оплески!", "Rapturous Applause!"), emote: "👏" }
        },
        text: L(
          "«Відійди, Архімеде, бо пупок розв'яжеться!» — регоче Дар'я, просовує одну долоню під прядив'яну мотузку, якою зв'язані **обидві** вісімдесятикілограмові свинцеві цеглини разом, і одним легким ривком біцепса переставляє сто шістдесят кілограмів свинцю під дзвіницю так невимушено, мов кошик із грибами!",
          "\"Step clear, Archimedes, before you pop a rivet!\" Darya laughs heartily, hooks one gloved palm beneath the hemp rope binding **both** eighty-kilogram lead bricks together, and hoists all one hundred and sixty kilos sideways against the bell-frame as effortlessly as a basket of wild mushrooms!"
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "gena", mood: L("Пурпурові вуха («Лід примерз!»)", "Scarlet Ears ('Permafrost!')"), emote: "😳" },
          center: { char: "darya", mood: L("Задоволений салют", "Beaming Flex"), emote: "🔥" },
          right: { char: "rajesh", mood: L("Сонячний захват!", "Radiant Calcutta Cheer!"), emote: "✨" }
        },
        text: L(
          "Двометровий доктор Раджеш заходиться захватом за круглими окулярами, плескаючи в рукавиці: «Браво, сержантко Громова! Блискуча біологічна гідравліка — сер Ісаак Ньютон аплодує стоячи!» Пурпуровий від сорому Гена бурмоче: «Т-там просто нижня грань примерзла до мерзлоти, коефіцієнт зчеплення аномальний!» — і стрімголов ховається за широку спину Раджа.",
          "Six-foot-three Dr. Rajesh beams behind his round spectacles, clapping thick wool mittens over his head: \"Bravo, Sergeant Gromova! Magnificent biological hydraulics—Sir Isaac Newton himself rises to applaud!\" Glowing crimson, Gena mutters furiously, \"Th-the bottom face was molecularly welded to permafrost—anomalous static adhesion!\" and ducks rapidly behind Raj's broad coat."
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "darya", mood: L("Грюкає по ящику!", "Slamming Ammo Crate!"), emote: "🔥" },
          right: null
        },
        text: L(
          "«Блискуча наочна демонстрація межі пружності, сержантко, — зауважую я, поки Радж веде принишкло-червоного Гену грітися до ґанку, а Дар'я знову владно впирається ліктем у снарядний ящик переді мною. — Проте вердикт ще не винесено».",
          "\"An illuminating empirical demonstration of yield strength, Sergeant,\" I observe dryly as Raj steers a chastened, glowing Gena toward the porch and Darya plants her elbow squarely back atop the ammo crate before me. \"Though the afternoon trial has yet to commence.\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // DARYA CH. 2: Starshina Chumak & Nino Collide at Guard Post Two Mid-Carry —
  //              Warm Walnut Rolls vs. Spartan Darya & 312th Battalion Truce!
  // ---------------------------------------------------------------------------
  window.weaveScene("darya_ch_2", (base, st, L) => {
    const extra = [
      {
        speaker: "nino",
        stage: {
          left: { char: "nino", mood: L("Рятує кошик булочок над водою!", "Holding Pastry Basket High!"), emote: "🥐" },
          center: { char: "darya", mood: L("Несе Петра на руках!", "Carrying Petro Mid-Flood!"), emote: "💪" },
          right: { char: "taras", mood: L("Кладе дошку через потік", "Laying Dry Plank Bridge"), emote: "😂" }
        },
        text: L(
          "Посеред затопленого двору Дар'я вискакує чобітьми на сухий острівець із мішків біля Вартового поста № 2 — і ніс у ніс зіштовхується з мініатюрною двадцятидворічною Ніно Кіпіані, яка балансує на ящику з кошиком гарячих кахетинських булочок із волоськими горіхами, та старшиною Тарасом Чумаком! «Обережно, сержантко Громова! Не забризкайте мою коричну глазур!»",
          "Halfway across the flooded courtyard rapid, Darya bounds onto the dry sandbagged island of Guard Post Two—colliding nose-to-nose with four-foot-eleven Nino Kipiani, perched atop a crate clutching a warm linen basket of Kakhetian walnut-cinnamon rolls, alongside Starshina Taras Chumak! \"Watch your wake, Sergeant Gromova—one splash on my walnut glaze and Tbilisi declares war!\""
        )
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "nino", mood: L("Руки в боки, очі примружені!", "Hands on Hips, Sassy Glare!"), emote: "😏" },
          center: { char: "darya", mood: L("Суворий статут... із Петром на руках!", "Barking Rules Mid-Bridal-Carry!"), emote: "😤" },
          right: { char: "taras", mood: L("Тримається за живіт від сміху", "Shaking With Laughter"), emote: "🤣" }
        },
        text: L(
          "Навіть тримаючи головного конструктора на руках горизонтально над крижаною водою, спартанська душа Дар'ї миттю вмикає режим вартової: «СТІЙ! Громадянко Кіпіані, пронесення неврахованої здобної випічки через режимний пост № 2 під час аварії суворо заборонено статутом!»",
          "Even while holding her Chief Designer horizontally across her arms two feet above churning slush, Spartan guard instinct fires automatically in Darya's chest: \"HALT! Citizen Kipiani, smuggling unlogged sweet pastry past Checkpoint Two during a plumbing emergency violates Guard Article Twelve!\""
        )
      },
      {
        speaker: "nino",
        stage: {
          left: { char: "nino", mood: L("Нищівний кахетинський контраргумент!", "Devastating Tbilisi Counter!"), emote: "🔥" },
          center: { char: "darya", mood: L("Ой — заскочена зненацька!!", "Wait—Caught Red-Handed!!"), emote: "😳" },
          right: { char: "taras", mood: L("Миротворець 312-го батальйону", "312th Battalion Mediator"), emote: "🤝" }
        },
        text: L(
          "Темне хвилясте каре Ніно аж підстрибує від праведного єхидства: «Хто б говорив про накладні, сержантко! А у вас самої подорожній лист на транспортування шістдесяти восьми кілограмів вродливого київського фізика *як викраденої нареченої* підписаний?!»",
          "Nino's dark wavy bob bounces with triumphant mischief: \"Look who's demanding transit manifests, Sergeant! Do *you* have a stamped quartermaster voucher to carry sixty-eight kilograms of handsome Kyiv physicist across the yard *like a stolen bride*?!\""
        )
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "nino", mood: L("Кладе горіхову булочку Петру", "Slipping Walnut Roll to Petro"), emote: "🥐" },
          center: { char: "darya", mood: L("Вуха починають диміти", "Ears Starting to Steam"), emote: "♨️" },
          right: { char: "taras", mood: L("Урочисте перемир'я!", "Official Battalion Truce!"), emote: "👍" }
        },
        text: L(
          "«ВІДСТАВИТИ БОЙОВІ ДІЇ! — регоче старшина Чумак, перекидаючи суху соснову дошку від мішків до ганку пекарні. — Оголошую офіційне перемир'я 312-го батальйону: Ніно переходить сухою дошкою в обмін на дві гарячі булочки з горіхами для хлопців на третій вежі, а пост № 2 урочисто заплющує очі на нестатутну евакуацію професорських чобіт!» Сяючи, Ніно кладе одну теплу горіхову булочку просто мені на кишеню пальта й пурхає по дошці!",
          "\"CEASE FIRE ON BOTH FLANKS!\" Starshina Chumak roars laughing, dropping a dry pine plank toward the kitchen steps. \"By authority of the 312th Battalion, I declare a truce: Nino crosses dry in exchange for two warm walnut rolls for the frozen boys in Watchtower Three—and Checkpoint Two logs zero remarks regarding unorthodox VIP boot-preservation!\" Grinning ear to ear, Nino tucks one steaming walnut roll onto my coat pocket with a wink and trots across the plank!"
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "darya", mood: L("Раптове усвідомлення...", "Sudden Realization..."), emote: "😳" },
          right: null
        },
        text: L(
          "«Мудра дипломатія, старшино Чумак», — ввічливо киваю я зі своєї висоти, притримуючи теплу булочку правою рукою, тоді як ліва залишається спокійно лежати коло коміра Дар'ї — яка раптом після слів Ніно усвідомлює, *як саме* вона несе мене через усе подвір'я!",
          "\"Solomonic diplomacy, Starshina Chumak,\" I nod politely from midair, steadying the fragrant walnut roll while my left hand rests calmly against Darya's collar—just as Nino's parting tease makes my fearless bodyguard abruptly realize *exactly* how close we are pressed!"
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // DARYA CH. 3: Prof. Lev Berger Happens By the Side-Chapel, Marvels at
  //              Darya's Intuitive Stalingrad Artillery Geometry & Encourages Her
  // ---------------------------------------------------------------------------
  window.weaveScene("darya_ch_3", (base, st, L) => {
    const extra = [
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Лагідне захоплення математика", "Gentle Mathematician's Awe"), emote: "📐" },
          center: { char: "darya", mood: L("Ой — схопилася струнко!", "Startled Into Attention!"), emote: "😳" },
          right: null
        },
        text: L(
          "Із-за графітової колони бічного приділу лунає тихе, схвальне покахикування: у світло свічки виходить шістдесятидворічний професор Лев Соломонович Берґер із термосом цикорію під пахвою. «Боже упаси, не вставайте, сержантко Дашо! — м'яко підіймає долоню сивий наставник, схиляючись над її кресленнями на пакувальному папері. — Я повертався від свого тензорного столу й почув найкраще запитання, яке взагалі існує у вищій геометрії».",
          "From behind the graphite moderator pillar comes a soft, approving chuckle as sixty-two-year-old Prof. Lev Solomonovych Berger steps into the candlelight carrying a tin thermos of late-night chicory. \"Heaven forbid, don't jump to attention, Sergeant Dasha!\" the revered mentor raises a gentle palm, leaning over her butcher-paper triangles. \"I was walking back from my tensor desk when I overheard the finest question a student of geometry can ever ask.\""
        )
      },
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Показує параболу олівцем", "Tracing Her Parabola"), emote: "✨" },
          center: { char: "darya", mood: L("Слухає затамувавши подих", "Listening Spellbound"), emote: "😮" },
          right: null
        },
        text: L(
          "Берґер обережно торкається кінчиком пальця її олівцевої дуги над намальованим яром: «Погляньте сюди, Петре Миколайовичу. Московські кабінетні чваньки на кшталт Крутова зубрять символи наосліп, не бачачи за ними живого простору. А сержантка Громова під Сталінградом інтуїтивно розклала тривимірний вектор бокового вітру на дотичну й нормаль до схилу — без жодного підручника! Такому просторовому зору позаздрив би сам Гаспар Монж».",
          "Berger taps the tip of one finger admiringly beside her penciled mortar arc across the valley ridge: \"Look right here, Petro Mykolayovych. Pompous Moscow careerists like Krutov memorize dead symbols while blind to living space. Yet outside Stalingrad, Sergeant Gromova intuitively decomposed a three-dimensional crosswind vector into slope-normal and tangent components without a single textbook! Gaspard Monge himself would applaud that spatial eye.\""
        )
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "lev", mood: L("Батьківська усмішка", "Warm Fatherly Smile"), emote: "📚" },
          center: { char: "darya", mood: L("Сяюча невіра!", "Glowing Disbelief!"), emote: "🥹" },
          right: null
        },
        text: L(
          "Бурштинові очі Дар'ї розширюються у світлі свічки, вона міцно притискає теслярський олівець до грудей: «П-професоре Берґер... ви це серйозно, не жартуєте з простої сибірської сержантки? Той московський лейтенант казав, що мені тільки ящики з мінами тягати...»",
          "Darya's amber eyes shine wide in the candlelight as she clutches the stubby carpenter's pencil against her tunic: \"P-Prof. Berger... you truly mean that—you aren't teasing a village sergeant? That Moscow artillery lieutenant swore my head was only built for hauling shell crates...\""
        )
      },
      {
        speaker: "lev",
        stage: {
          left: null,
          center: { char: "darya", mood: L("Справді?!", "Wait, Really?!"), emote: "😮" },
          right: null
        },
        text: L(
          "«Той лейтенант, дитино моя, не відрізнив би балістичної параболи від бублика, — лагідно всміхається Берґер, залишає на краю лави два сухі лимонні сухарики до чаю і делікатно відступає назад у тінь головного нефа. — Вчіться сміливо — у вас найкращий викладач із Києва!»",
          "\"That lieutenant, my child, couldn't distinguish a ballistic parabola from a bakery pretzel,\" Berger chuckles warmly, setting two dry lemon biscuits beside her manual before shuffling tactfully back toward the main nave. \"Study boldly—you have Kyiv's finest lecturer right beside you!\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // DARYA CH. 4: Klava & Marta Rope Darya Into Lifting a 300-kg Cyclotron Stator
  //              Housing While Teasing Her Over "Professor Mustache" (+ clash3Done)
  // ---------------------------------------------------------------------------
  window.weaveScene("darya_ch_4", (base, st, L) => {
    const cbUk = st.flags.clash3Done
      ? " Особливо після тієї вашої гарячої суперечки з Ніно про спартанську дисципліну й маленькі радощі — усі ж бачили, як ревно ти бережеш спокій нашого київського світила~"
      : " Весь комбінат давно помітив, що варто комусь косо глянути на нашого київського світила, як сержантка Громова готова стіни переставляти~";
    const cbEn = st.flags.clash3Done
      ? " Especially after your fiery clash with Nino over Spartan discipline versus earthly comforts—everyone saw how fiercely you guard our Kyiv luminary's peace of mind~"
      : " Half the Combine already knows that if anyone so much as breathes sideways near our Kyiv luminary, Sergeant Gromova starts rearranging brick walls~";

    const extra = [
      {
        speaker: "klava",
        stage: {
          left: { char: "klava", mood: L("Визирає з котельного люка", "Popping Out of Boiler Hatch"), emote: "🔧" },
          center: { char: "darya", mood: L("Кутається в шинель із мокрими косами", "Belted Coat & Damp Copper Hair"), emote: "😮" },
          right: { char: "marta", mood: L("Штовхає заклинений візок!", "Pushing Wedged Iron Trolley!"), emote: "⚡" }
        },
        text: L(
          "Щойно я затягую фланець і беру теплі рушники, чавунні дверцята сусіднього котельного переходу відчиняються: звідти викочують важкий рейковий візок Клава Зайцева та двадцятидворічна Марта Ліндеманн у латунних окулярах поверх сріблясто-білого каре! «О, Дашенько, сам Бог тебе послав! — радісно сплескує Клава. — Ліве колесо нашого візка провалилося в дренажний жолоб під **тристакілограмовим чавунним кожухом статора циклотрона**, удвох ніяк не висмикнемо!»",
          "Just as I clamp the flange tight and reach for the radiator-warmed towels, the iron sub-hatch to Boiler Passage Two swings open: out rattle Klava Zaitseva and twenty-two-year-old Marta Lindemann—brass goggles perched crookedly over her silver-white bob—straining behind an iron rail-cart! \"Oh, Dashenka, heaven sent you!\" Klava beams. \"Our left trolley wheel just dropped into the drain groove under a **three-hundred-kilogram cast-iron cyclotron stator housing**!\""
        )
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "klava", mood: L("Підсовує дубовий брус", "Sliding Oak Skid Under"), emote: "😏" },
          center: { char: "darya", mood: L("Тяга на 300 кілограмів!!", "300-kg Stator Deadlift!!"), emote: "💪" },
          right: { char: "marta", mood: L("Захоплений вереск!", "Awestruck Shriek!"), emote: "🤩" }
        },
        text: L(
          "«Потримайте поли моєї шинелі, щоб не намокли!» — Дар'я рішуче перехоплює чавунні вушка статора обома долонями, присідає з ідеальною прямою спиною і під бадьорий видих *«УХ — ПІШЛА!»* відриває всі триста кілограмів литого уральського металу від канави, м'яко ставлячи візок на сухі дубові полози!",
          "\"Hold my coat hems out of the puddle!\" Darya steps up squarely, hooks both calloused palms under the cast-iron lifting lugs, drops into a textbook flat-backed squat, and with one booming *\"HUP—AND UP!\"* deadlifts all three hundred kilograms of Ural iron clean out of the trench onto Klava's dry oak skids!"
        )
      },
      {
        speaker: "marta",
        stage: {
          left: { char: "klava", mood: L("Лукава одеська посмішка", "Sly Odessa Purr"), emote: "😉" },
          center: { char: "darya", mood: L("Гордо струшує руки", "Dusting Off Her Palms"), emote: "🔥" },
          right: { char: "marta", mood: L("Записує в блокнот!", "Scribbling Notes!"), emote: "⚡" }
        },
        text: L(
          "Марта аж підстрибує на місці, поправляючи латунні окуляри: «*MEIN GOTT IN PRAG!* Живий мостовий кран валькірій потужністю чотири кінські сили! І поглянь, Клаво, які розкішні мідні кучері, коли вона без кашкета — та ще й щойно відправила того п'яного тилового лейтенанта в замет за те, що посмів гаркнути на її „професора Вусика“!»",
          "Marta bounces on her heels, slapping her brass goggles in sheer scientific awe: \"*MEIN GOTT IN PRAG!* A living four-horsepower Valkyrie gantry crane! And look at her copper hair unbraided, Klava—right after bowling that drunken motor-pool lieutenant into a snowdrift for breathing rudely near her *'Professor Mustache'*!\""
        )
      },
      {
        speaker: "klava",
        stage: {
          left: { char: "klava", mood: L("Дражнить від душі~", "Maximum Teasing~"), emote: "💋" },
          center: { char: "darya", mood: L("Пунсова мов помідор!!", "Glowing Tomato-Red!!"), emote: "🍅" },
          right: { char: "marta", mood: L("Хихоче в кулак", "Giggling Behind Fist"), emote: "🤭" }
        },
        text: L(
          "Клава спирається на руків'я візка й муркоче оксамитовим одеським контральто: «Ой, не червоній так, богатирко, бо пара в котельні закипить вдруге~" + cbUk + " Сушіть їй коси швидше, Петре Миколайовичу, ми вже котимо статор далі!»",
          "Klava leans across the trolley handle with a velvety Odessa purr: \"Don't blush so hard, mighty warrior, or you'll boil my steam pipes a second time~" + cbEn + " Dry her locks before she catches cold, Petro Mykolayovych—we're rolling out!\""
        )
      },
      {
        speaker: "darya",
        stage: {
          left: null,
          center: { char: "darya", mood: L("Обтрушує долоні — й чхає!", "Dusting Palms—Then Shivering!"), emote: "🤧" },
          right: null
        },
        text: L(
          "«К-котіть уже своє залізяччя на хори, сороки безсовісні... *апчхи!*» — спалахнувши по самі вуха після того, як за Клавою і Мартою зачиняється люк, Дар'я знову здригається від вологого протягу на мокрому волоссі.",
          "\"R-Roll your scrap iron up to the choir loft already, shameless magpies... *achoo!*\" Glowing crimson down to her collar as the boiler hatch clicks shut behind Klava and Marta, Darya shivers once more as the corridor draft catches her damp hair."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // DARYA CH. 5: Major Valeria Inspects Darya's Watchtower Post — Mutual
  //              Soldier-to-Soldier Respect Between Colonel's Daughter & Sergeant
  // ---------------------------------------------------------------------------
  window.weaveScene("darya_ch_5", (base, st, L) => {
    const extra = [
      {
        speaker: "valeria",
        stage: {
          left: { char: "valeria", mood: L("Вечірній обхід периметра", "Twilight Perimeter Inspection"), emote: "📋" },
          center: { char: "darya", mood: L("Миттєва виправка на посту!", "Crisp Watchtower Attention!"), emote: "🫡" },
          right: null
        },
        text: L(
          "Перш ніж Дар'я встигає відповісти, знизу на дерев'яній драбині вежі лунають чіткі офіцерські кроки: на майданчик підіймається майор Валерія Воронова — припорошені снігом сріблясто-золоті коси під папахою, темно-вугільна форма під шинеллю і гострий смарагдово-зелений погляд, що миттю оцінює відремонтований реостат прожектора. «Пост номер чотири, вечірня перевірка зв'язку. Доповідайте, сержантко Громова».",
          "Before Darya can answer, crisp officer boots ring up the frosted timber ladder: over the platform hatch rises Major Valeria Voronova—snowflakes dusting her silver-blonde twin braids beneath her *papakha*, charcoal-black NKVD collar neat inside her greatcoat, vivid emerald-green eyes taking in the repaired searchlight rheostat at a glance. \"Watchtower Four, 17:15 perimeter check. Report, Sergeant Gromova.\""
        )
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "valeria", mood: L("Перевіряє тумблер прожектора", "Testing Searchlight Switch"), emote: "🔦" },
          center: { char: "darya", mood: L("Зразкова фронтова доповідь", "Flawless Stalingrad Report"), emote: "🛡️" },
          right: null
        },
        text: L(
          "«Товаришко майор! Північно-західний сектор без порушень, прожектор № 4 відновлено головним конструктором у моїй присутності, видимість до лісосмуги повна!» — карбує Дар'я так рівно й спокійно, як стояла колись під мінометним вогнем на Волзі.",
          "\"Comrade Major! Northwest pine sector secure, Searchlight Four restored to full output by Chief Designer Bolbochan under direct escort, visibility clear to the ridge!\" Darya reports with the calm, unshakeable bearing forged under mortar fire on the Volga."
        )
      },
      {
        speaker: "valeria",
        stage: {
          left: { char: "valeria", mood: L("Щира солдатська повага", "Soldier-to-Soldier Respect"), emote: "🫡" },
          center: { char: "darya", mood: L("Здивована й горда", "Touched Soldier's Pride"), emote: "✨" },
          right: null
        },
        text: L(
          "Погляд Валерії на мить затримується на блідому сталінградському шрамі над лівою бровою Дар'ї та на двох печених картоплинах біля кожуха прожектора — але замість догани донька розстріляного полковника артилерії раптом віддає сержантці по-справжньому чітку, рівну військову честь: «Мій батько, полковник Воронов, завжди казав: хребет будь-якого полку тримають не штабні генерали в Москві, а фронтові сержанти на вітрі, які ніколи не кидають ні поста, ні товариша. Дякую за службу, Дар'є».",
          "Valeria's emerald gaze lingers for one quiet beat on the pale Stalingrad shrapnel scar above Darya's left eyebrow—and on the foil-wrapped ember potatoes warming beside the lamp housing. Instead of barking a reprimand, the purged artillery colonel's daughter raises her gloved hand to her temple in a crisp, genuine soldier-to-soldier salute: \"My father, Colonel Voronov, always taught me that regiments aren't held together by Moscow staff brass, but by front-line sergeants in the wind who never abandon their post or their comrades. Good watch, Darya.\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "darya", mood: L("Ніжний погляд на Петра", "Shy Glance at Petro"), emote: "🥺" },
          right: null
        },
        text: L(
          "Розписавшись у вахтовому журналі («І не заморозьте мені головного конструктора на спуску, Громова»), Валерія швидко спускається драбиною у фіолетові сутінки. Коли ми знову залишаємося удвох під тихим снігопадом, плечі Дар'ї розправляються з новою тихою гідністю — і я роблю пів кроку ближче до неї.",
          "Initialing the watchbook briskly (\"And don't let my Chief Designer freeze his fingers on the ladder down, Gromova\"), Valeria descends swiftly into the indigo dusk. Left alone once more in the hushed snowfall thirty feet above the courtyard, Darya stands half an inch taller with quiet pride—as I step inside her guard."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ---------------------------------------------------------------------------
  // DARYA CH. 6: Chumak, Dr. Rajesh (With His Finest Calcutta Masala Chai!) &
  //              Nino Salute Darya's Unbreakable Heart (+ springCampingDone cb)
  // ---------------------------------------------------------------------------
  window.weaveScene("darya_ch_6", (base, st, L) => {
    const campUk = st.flags.springCampingDone
      ? " Від тієї весняної ночівлі в уральському бору на Стежці відваги, коли ти несла половину табірних казанів і стояла на сторожі біля багаття, кожен із нас знає: за твоєю спиною — як за кам'яною горою!"
      : " Від першого зимового дня кожен у цьому монастирі знає: за твоєю спиною, Дашо, наші люди — як за кам'яною горою!";
    const campEn = st.flags.springCampingDone
      ? " Ever since our spring camp under the Ural pines on the Trail of Courage—when you hauled half the camp kettles effortlessly and kept fearless watch over our fire—every soul here has known your heart is pure fortress stone!"
      : " From the first December blizzard onward, every soul in this monastery has known that behind Dasha Gromova's shoulders, her people stand safe as behind a mountain!";

    const extra = [
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: L("Вусата усмішка старшини", "Grinning Into Whiskers"), emote: "🫡" },
          center: { char: "darya", mood: L("Визирає зі снігового замету!", "Peeking Out of Snowdrift!"), emote: "😳" },
          right: { char: "rajesh", mood: L("Термос масала-чаю!", "Steaming Masala Chai Thermos!"), emote: "☕" }
        },
        text: L(
          "Поки ми лежимо в рожевому ранковому заметі за стіною ливарні, за рогом рипить свіжий сніг — і на ранковий обхід виходять старшина Тарас Чумак, високий доктор Раджеш із великим мідним термосом та двадцятидворічна Ніно Кіпіані! Помітивши дві пари валянок, що стирчать із кучугури, Чумак задоволено хмикає у полтавські вуса: «Десять балів за зимове маскування в окопі, сержантко Громова! Не вставайте — 312-й батальйон лише перевіряє фланги!»",
          "While we lie tumbled in the rose-lit snowbank behind the bell-foundry wall, crisp morning boots crunch around the corner buttress—revealing Starshina Taras Chumak on dawn rounds alongside six-foot-three Dr. Rajesh carrying a polished brass thermos and twenty-two-year-old Nino Kipiani! Spotting four felt boots protruding from the powder drift, Chumak grins into his Poltava whiskers: \"Ten out of ten trench snow-camouflage, Sergeant Gromova! At ease in the drift—the 312th is merely checking flanks!\""
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "taras", mood: L("Гордість за найкращу сержантку", "Proud of His Best Sergeant"), emote: "👍" },
          center: { char: "darya", mood: L("Рум'яна й розчулена", "Blushing & Touched"), emote: "💗" },
          right: { char: "rajesh", mood: L("Розливає найкращий калькуттський чай", "Pouring Best Calcutta Chai"), emote: "☀️" }
        },
        text: L(
          "Променисто всміхаючись за круглими окулярами, Радж наливає на сухому кам'яному парапеті два бляшані кухлі густого, паруючого **калькуттського масала-чаю** з кардамоном, гвоздикою та свіжим імбиром: «Спеціально зварив свій найкращий святковий чай для нашої незламної захисниці та головного конструктора! Пийте гарячим, коли закінчите... тактичне самбо — жодна ступка при приготуванні не постраждала!»",
          "Beaming behind his round spectacles, Dr. Rajesh pours two tin mugs of rich, steaming **Calcutta masala chai** spiced with green cardamom, cloves, and ginger onto the dry stone coping ledge: \"Brewed my finest holiday masala recipe specially for our unbreakable guardian and Chief Designer! Drink it piping hot once your... tactical sambo concludes—zero cast-iron mortars were harmed this morning!\""
        )
      },
      {
        speaker: "nino",
        stage: {
          left: { char: "nino", mood: L("Щире тепло суперниці", "Rival's Genuine Respect"), emote: "🥐" },
          center: { char: "darya", mood: L("Сяючі бурштинові очі", "Shining Amber Eyes"), emote: "🥹" },
          right: { char: "rajesh", mood: L("Дружній салют", "Warm Morning Salute"), emote: "✨" }
        },
        text: L(
          "Навіть вічна кухонна суперниця Ніно кладе поруч із кухлями теплу серветку з двома медовими рогаликами й щиро підморгує Дар'ї: «І не смій бурчати про накладні, спартанко!" + campUk + " Бережи його як зіницю ока!»",
          "Even her eternal checkpoint rival Nino sets a warm napkin holding two honey-butter crescents beside the steaming chai mugs with an earnest Tbilisi wink: \"Zero complaints about pastry manifests at dawn, Spartan!" + campEn + " Guard our professor like gold!\""
        )
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: L("Веде гурт далі двором", "Herding Friends Past Arch"), emote: "🫡" },
          center: { char: "darya", mood: L("Міцно тримає мої пальці", "Holding My Fingers Tight"), emote: "💗" },
          right: { char: "nino", mood: L("Махає рукою на бігу", "Cheerful Parting Wave"), emote: "😊" }
        },
        text: L(
          "«Кроком руш за ріг, товариство, не заважаємо інструктажу!» — добродушно командує Чумак, приклавши два пальці до шапки: «Знай одне, доню: що б не затіяла Москва на випробуваннях, уся рота піде за тобою й доктором Болбочаном у вогонь і в воду».",
          "\"Forward march past the arch, comrades—never interrupt close-quarters drill!\" Chumak chuckles, touching two gloved fingers to his fur cap: \"Just remember one thing, daughter: whatever Moscow tries at the trials, every rifleman in my company backs you and Dr. Bolbochan through fire or flood.\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "darya", mood: L("Палка відданість", "Fierce Devoted Glow"), emote: "💗" },
          right: null
        },
        text: L(
          "Коли кроки друзів стихають за рогом ливарні, над нашим заметом летить духмяна хмарка кардамонового масала-чаю, а Дар'я дивиться на мене знизу вгору з такою безстрашною ніжністю, що ранковий мороз відступає.",
          "As our friends' footsteps fade beyond the foundry arch, fragrant ribbons of cardamom masala steam curl through the rosy dawn air above our snowbank—and Darya gazes up into my eyes with fearless, unguarded devotion."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });
})();
