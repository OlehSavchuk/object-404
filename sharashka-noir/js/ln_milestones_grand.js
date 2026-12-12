// GRAND NOVELLA MILESTONES EXPANSION FOR OBJECT-404 (BILINGUAL UK / EN)
// Expands the 12 core seasonal campaign milestones into rich 7–14 beat literary chapters
// while preserving 100% of original transitions, stat effects, codex notes, checkpoints, and conditional choices.

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  if (window.STORY_UK) {
    [
      "prologue_valeria_smooth",
      "prologue_valeria_sarcastic",
      "prologue_valeria_tea",
      "prologue_winter_circle_intro",
      "milestone_oct_zubov",
      "milestone_oct_zubov_2",
      "milestone_nov_parade",
      "milestone_nov_parade_end",
      "milestone_dec_newyear",
      "milestone_jan_triumph",
      "milestone_jan_solo",
      "kupala_route_choice"
    ].forEach((k) => delete window.STORY_UK[k]);
  }

  window.STORY_SCENES = window.STORY_SCENES || {};

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 1A. PROLOGUE BRANCH A: VALERIA — SMOOTH COMPLIMENT (7 BEATS)
    // =========================================================================
    prologue_valeria_smooth: {
      bg: "lab",
      music: "tango",
      lines: () => [
        {
          speaker: "valeria",
          stage: {
            left: { char: "darya", mood: L("Пихкає зі сміху", "Snickering"), emote: "🤭" },
            center: { char: "valeria", mood: L("Спалахнула від обурення", "Blushing Fury"), emote: "😳" },
            right: { char: "sofiya", mood: L("Лагідна усмішка", "Gentle Amusement"), emote: "" }
          },
          text: L(
            "«Д-Дзеркального блиску?! Ви що, гадаєте, офіцер Державної безпеки начищає кокарду суконкою, аби занепадницькі київські фізики перевіряли в ній симетрію своїх нестерпних вусів?!»",
            "\"M-Mirror perfection?! Do you think an officer of State Security polishes her cap brass with flannel so decadent Kyiv physicists can check the symmetry of their infuriating facial hair in it?!\""
          )
        },
        {
          text: L(
            "Майор Воронова рвучко поправляє темний, ідеально приталений вугільно-чорний мундир НКВС; дві тугі сріблясто-русяві коси злітають над її коміром, а яскраві смарагдові очі мечуть блискавки, які, втім, геть не гармоніюють із малиновим рум'янцем на вилицях.",
            "Major Voronova tugs down the hem of her razor-tailored dark charcoal-black NKVD officer tunic; her twin silver-blonde braids whip across her collar while her vivid emerald eyes flash lightning utterly undercut by the crimson blush climbing her cheekbones."
          )
        },
        {
          speaker: "darya",
          stage: {
            left: { char: "darya", mood: L("Шепіт на всю залу", "Stage-Whispering"), emote: "😁" },
            center: { char: "valeria", mood: L("Смарагдовий приціл", "Emerald Glare"), emote: "💢" },
            right: { char: "sofiya", mood: L("Ховає усмішку за склянкою", "Hiding Smile Behind Glass"), emote: "☕" }
          },
          text: L(
            "«Між іншим, професоре, — сержант Дар'я заговорницьки підморгує, не випускаючи з рук вісімдесятикілограмової свинцевої цеглини, — товариш майор сьогодні двічі зупинялася біля замерзлого вікна в галереї, щоб підрівняти кашкет перед входом у наву!»",
            "\"Between us, Professor,\" Sergeant Darya stage-whispers cheerfully without setting down her eighty-kilogram lead brick, \"Comrade Major stopped twice by the frosted cloister window to straighten her peaked cap before marching in here!\""
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Сержанте Громова! Я перевіряла товщину крижаної кірки на монастирських шибках згідно з інструкцією протиповітряної оборони! Ще слово — і будете присідати зі свинцем до обіду!»",
            "\"Sergeant Gromova! I was inspecting frost accumulation on monastery glazing per air-defense regulations! One more syllable and you'll do squats with that lead shielding until lunch!\""
          )
        },
        {
          speaker: "sofiya",
          stage: {
            left: { char: "darya", mood: L("Охоче киває", "Cheerfully Unfazed"), emote: "💪" },
            center: { char: "valeria", mood: L("Підозріло мружиться", "Suspicious Squint"), emote: "📋" },
            right: { char: "sofiya", mood: L("Консерваторський спокій", "Conservatory Grace"), emote: "🌸" }
          },
          text: L(
            "Софія м'яко поправляє круглі окуляри в тонкій оправі, прикриваючи долонею вишиті сині волошки над табірним номером: «Справедливості заради, товаришу майор, пара шипшини справді конденсується рівномірніше, коли в лабораторії панує висока естетична дисципліна».",
            "Sofiya gently adjusts her wire-rimmed spectacles, resting one slender hand over the tiny blue cornflowers embroidered above her prisoner number: \"In fairness, Comrade Major, rosehip vapor really does condense more evenly when high aesthetic discipline prevails in the laboratory.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Старосвітська гречність", "Aristocratic Composure"),
          text: L(
            "«Бачите, товаришу майор? Навіть другий закон термодинаміки тушується перед вашим ранковим обходом. Ентропія падає, вакуумні лампи співають у мажорі, а важкі протони шикуються по двоє».",
            "\"You see, Comrade Major? Even the second law of thermodynamics stands at attention during your morning rounds. Entropy retreats, vacuum tubes hum in major thirds, and heavy protons line up two by two.\""
          )
        },
        {
          speaker: "valeria",
          stage: {
            left: { char: "darya", mood: L("Тихе хихотіння", "Muffled Giggle"), emote: "🤭" },
            center: { char: "valeria", mood: L("Ховає обличчя за текою", "Shielding Behind Dossier"), emote: "😳" },
            right: { char: "sofiya", mood: L("Теплий погляд", "Warm Glance"), emote: "" }
          },
          text: L(
            "«Я-Я взагалі спустилася сюди на пів години раніше не заради вас, в'язню 0404! Наркомат просто вимагає щоденного підтвердження, що ви ще не випарували себе разом із казенним барієм!»",
            "\"I-It's not like I came down here half an hour early to see you, Prisoner 0404! The People's Commissariat simply requires daily confirmation that you haven't evaporated yourself along with state barium!\""
          )
        }
      ],
      next: "prologue_marta_klava_intro"
    },

    // =========================================================================
    // 1B. PROLOGUE BRANCH B: VALERIA — DEADPAN SARCASM (7 BEATS)
    // =========================================================================
    prologue_valeria_sarcastic: {
      bg: "lab",
      music: "tango",
      lines: () => [
        {
          speaker: "valeria",
          stage: {
            left: { char: "darya", mood: L("Ледве стримує регіт", "Holding Back Laughter"), emote: "🤣" },
            center: { char: "valeria", mood: L("Сіпається повіка", "Eye Twitching"), emote: "💢" },
            right: { char: "sofiya", mood: L("Тиха усмішка", "Quiet Smile"), emote: "" }
          },
          text: L(
            "«Той оселедець помилково переадресувало Управління постачання Північного флоту, і ви чудово це ЗНАЄТЕ! Не смійте глузувати з радянської логістики цим своїм нестерпно шляхетським вигином брови, Болбочан!»",
            "\"That herring was misrouted from the Northern Fleet Supply Directorate, and you KNOW it! Do not mock Soviet logistics with that—that unbearably aristocratic eyebrow raise, Bolbochan!\""
          )
        },
        {
          speaker: "darya",
          text: L(
            "«Якщо чесно, товаришу майор, після четверга той оселедець почав світитися в темряві біля комори. Якщо добре розмахнутися — ним і зараз можна розщепити атом об монастирську стіну!»",
            "\"To be fair, Comrade Major, the herring did start glowing in the dark outside the pantry after Thursday. Might still split an atom if I throw one hard enough against the apse wall!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Академічна незворушність", "Deadpan Gravity"),
          text: L(
            "«Я вже вніс його до журналу як \"Балтійський ізотоп-235 у пряному розсолі\", товаришу майор. На жаль, при спробі бомбардування нейтронами піддослідний чудово пасував лише до вареної картоплі».",
            "\"I already logged the shipment as 'Baltic Isotope-235 in Spiced Brine,' Comrade Major. Regrettably, under slow-neutron bombardment the specimen proved critical only alongside boiled potatoes.\""
          )
        },
        {
          text: L(
            "Смарагдові очі Валерії небезпечно звужуються під козирком форменого кашкета з червоною зіркою; її рука в чорній шкіряній рукавичці так стискає пурпурову теку «ЦІЛКОМ ТАЄМНО», аж картон жалібно порипує.",
            "Valeria's emerald eyes narrow dangerously beneath her red-star peaked cap; her black-gloved fingers squeeze her crimson 'TOP SECRET' folder tightly enough to make the pasteboard creak."
          )
        },
        {
          speaker: "sofiya",
          stage: {
            left: { char: "darya", mood: L("Чекає вироку", "Grinning Wide"), emote: "✨" },
            center: { char: "valeria", mood: L("Бореться з кутиком губ", "Fighting a Twitching Lip"), emote: "💢" },
            right: { char: "sofiya", mood: L("Лагідна дипломатія", "Serene Diplomacy"), emote: "🌸" }
          },
          text: L(
            "«Зате завдяки бочкам із-під оселедця ми отримали чудовий дубовий чан для охолодження дистилятора, товаришу майор, — лагідно втручається Софія. — А запах солі Петро Миколайович нейтралізував лісовою шипшиною».",
            "\"Though thanks to the herring barrels we gained an excellent oak cooling tub for the heavy-water still, Comrade Major,\" Sofiya interjects serenely. \"And Petro Mykolaiovych neutralized the brine odor with wild rosehips.\""
          )
        },
        {
          speaker: "valeria",
          stage: {
            center: { char: "valeria", mood: L("Суворий вугільно-чорний силует", "Crisp Officer Composure"), emote: "📋" }
          },
          text: L(
            "Валерія перекидає сріблясто-русяву косу через плече свого бездоганного вугільно-чорного кітеля й прокашлюється, ховаючи зрадливе тремтіння кутика вуст: «Хм. Винахідливе використання вторинної тари буде відзначено в квартальному звіті... без згадки про картоплю».",
            "Valeria tosses one silver-blonde braid back over the shoulder of her immaculate charcoal-black tunic and clears her throat, burying the treacherous twitch at the corner of her lips: \"Hmph. Resourceful secondary-container utilization will be noted in the quarterly ledger... minus the potatoes.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лукавий поклін", "Wry Courtly Bow"),
          text: L(
            "«Служу науці й наркомівській звітності, товаришу майор. Мої вуса залишаються в межах затвердженого креслення».",
            "\"At the service of science and commissariat bookkeeping, Comrade Major. My mustache remains strictly within approved tolerances.\""
          )
        }
      ],
      next: "prologue_marta_klava_intro"
    },

    // =========================================================================
    // 1C. PROLOGUE BRANCH C: VALERIA — CHIVALROUS TEA SHIELD (7 BEATS)
    // =========================================================================
    prologue_valeria_tea: {
      bg: "lab",
      music: "tango",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Старосвітський київський лицар", "Old-World Kyiv Gentleman"),
          text: L(
            "«Виключно мій термічний дослід, товаришу майор. Доктор Вишневська лише звіряла точку кипіння за барометром. Прошу — навіть залізному кулаку пролетаріату в жовтневий мороз не завадить зігріти пальці».",
            "\"Entirely my thermal experiment, Comrade Major. Dr. Vyshnevska was merely logging boiling points against the barometer. Please—even the iron fist of the proletariat deserves warm fingers in October frost.\""
          )
        },
        {
          text: L(
            "Закривши спиною фаянсовий чайничок Софії, я з м'яким поклоном простягаю Валерії гарячу склянку рубінового настою в мельхіоровому підскляннику з дореволюційним виноградним карбуванням.",
            "Stepping smoothly in front of Sofiya's porcelain teapot, I incline my head and offer Valeria a steaming glass of ruby rosehip infusion set inside a silver-plated podstakannik embossed with pre-revolutionary grapevines."
          )
        },
        {
          speaker: "valeria",
          stage: {
            left: { char: "darya", mood: L("Захоплено кліпає", "Impressed"), emote: "✨" },
            center: { char: "valeria", mood: L("Заскочена зненацька", "Caught Off Guard"), emote: "💗" },
            right: { char: "sofiya", mood: L("Вдячний погляд", "Grateful Glance"), emote: "🌸" }
          },
          text: L(
            "«Щ-Що за... Панібратство з підслідними фахівцями за позастатутними ботанічними напоями суворо суперечить інструкції!..»",
            "\"Wh— Fraternizing with detained specialists over irregular botanical beverages strictly violates internal directives!...\""
          )
        },
        {
          text: L(
            "Проте її пальці, змерзлі під час ранкового обходу зовнішнього периметра у вугільно-чорній шинелі, мимоволі торкаються теплого металу. Смарагдові очі майорки на мить м'якшають у парі, що пахне дикою шипшиною та медом, а сріблясто-русяві коси ловлять блакитний відблиск «Бімби-1».",
            "Yet her fingers, stiff with chill after walking the outer barbed-wire perimeter in her charcoal-black greatcoat, instinctively curl around the warm metal. Her vivid emerald eyes soften for half a breath in the honeyed wild-berry steam while her silver-blonde braids catch Bimba-1's cyan glow."
          )
        },
        {
          speaker: "sofiya",
          stage: {
            right: { char: "sofiya", mood: L("Тиха солідарність", "Quiet Warmth"), emote: "🌸" }
          },
          text: L(
            "З-за мого плеча Софія ледь помітно всміхається кутиками очей — мовчазна київська подяка за прикритий чайничок, у якому на дні ще й плаває щіпка сушеної липи з монастирського саду.",
            "From behind my shoulder Sofiya offers a subtle, shining glance of gratitude—silent Kyiv solidarity for shielding the teapot where a pinch of dried monastery linden blossom steeps beneath the berries."
          )
        },
        {
          speaker: "darya",
          stage: {
            left: { char: "darya", mood: L("Схвально киває", "Approving Nod"), emote: "😊" }
          },
          text: L(
            "«Оце витримка, товаришу майор! А то на північній вишці сьогодні вітер такий, що в караульного кожуха ґудзики дзвенять!»",
            "\"Good call, Comrade Major! The wind off the north watchtower this morning could freeze the brass buttons right off a sentry sheepskin!\""
          )
        },
        {
          speaker: "valeria",
          stage: {
            center: { char: "valeria", mood: L("Гідно робить ковток", "Dignified Sip"), emote: "☕" }
          },
          text: L(
            "Валерія робить обережний ковток, прикриваючи рум'янець червоною текою, і сухо карбує: «...Хм. Теплопровідність задовільна. Ледве-ледве! Але не думайте, Болбочан, що склянка вітамінного відвару звільняє вас від московського графіка!»",
            "Valeria takes one cautious sip, hiding her warmed cheeks behind her crimson folder as she clips out: \"...Hmph. Acceptable thermal conductivity. Barely! Do not imagine, Bolbochan, that a glass of vitamin decoction buys you five minutes' grace on Moscow's schedule!\""
          )
        }
      ],
      next: "prologue_marta_klava_intro"
    },

    // =========================================================================
    // 2. PROLOGUE ENSEMBLE: MEETING THE WARM WINTER CIRCLE (12 BEATS)
    // =========================================================================
    prologue_winter_circle_intro: {
      bg: "lab",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          sfx: "stamp",
          protagMood: L("Очікування зміни", "Curious Welcome"),
          text: L(
            "Та перш ніж пролунає мідний дзвін першої зміни, важкі дубові двері монастирської нави розчиняються знову — цього разу впускаючи круговерть жовтневих сніжинок і несподівану, густу хмару солодкої пари з ароматом кардамону, кориці та гвоздики.",
            "Yet before the brass bell of the first shift can toll, the heavy oak doors of the monastery nave swing wide once more—admitting a swirl of October snowflakes and an unexpected, fragrant cloud of steam rich with cardamom, cinnamon, and cloves."
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Калькуттське сонце й масала-чай!", "Calcutta Sunshine & Chai!"), emote: "☀️" }
          },
          speaker: "rajesh",
          text: L(
            "Через поріг переступає височенний — добрих шість футів і три дюйми зросту — променисто усміхнений індієць у круглих окулярах та бордово-золотому вовняному шарфі, обережно несучи тацю з паруючими склянками масала-чаю: «Намасте й доброго ранку, друзі мої! Доктор **Раджеш Чаттерджі**, стипендіат програми \"Дружби народів\" із Калькутти, прибув у розпорядження камери Вільсона!»",
            "Stepping across the threshold comes a six-foot-three, radiantly beaming Indian physicist in round spectacles and a burgundy-and-gold wool scarf, balancing a brass tray of steaming masala chai glasses: \"Namaste and good morning, my friends! **Dr. Rajesh Chatterjee**, Peoples' Friendship Fellow from Calcutta, reporting for cloud-chamber duty!\""
          )
        },
        {
          speaker: "rajesh",
          stage: {
            left: { char: "sofiya", mood: L("Приємно вражена", "Delighted Welcome"), emote: "🌸" },
            center: { char: "rajesh", mood: L("Простягає гарячу склянку", "Offering Steaming Chai"), emote: "☕" },
            right: { char: "valeria", mood: L("Звіряє анкету", "Checking Credentials"), emote: "📋" }
          },
          text: L(
            "Він простягає гарячу склянку просто мені в долоні, і його сміх відлунює під похмурими склепіннями вісімнадцятого століття: «Друже Петре, я чув про ваші рівняння ще на семінарах Бозе! Надворі лютує уральський жовтень, але присягаюся — всередині цих мурів ми берегтимемо тепле калькуттське літо!»",
            "He presses a piping-hot glass straight into my hands, his warm baritone ringing beneath the austere eighteenth-century vaults: \"My friend Petro, I admired your diffusion papers back in Bose's seminars! Ural October rules outside, yet I promise you—inside these stones we shall keep warm Calcutta summer alive!\""
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Мудра колегіальна усмішка", "Warm Collegial Wisdom"), emote: "📐" },
            center: { char: "rajesh", mood: L("Шанобливий поклін", "Respectful Nod"), emote: "☀️" },
            right: { char: "ostap", mood: L("Давня пошана", "Old Scholar's Regard"), emote: "📕" }
          },
          text: L(
            "Слідом за ним, обтрушуючи сніг із поношеного драпового пальта, заходить шістдесятидворічний сивочолий **професор Лев Соломонович Бергер** — легендарний керівник теоретичного сектору, якого московські кар'єристи на кшталт Крутова витіснили з Академії наук за відмову підписувати політичні пасквілі.",
            "Right behind him, brushing snow from a threadbare wool overcoat, enters sixty-two-year-old silver-haired **Prof. Lev Solomonovych Berger**—the revered senior Jewish principal investigator blackballed from the Moscow Academy by careerists like Krutov after refusing to sign political denunciations."
          )
        },
        {
          speaker: "lev",
          text: L(
            "Лев Соломонович міцно, обома руками тисне мою правицю, уважно вдивляючись поверх окулярів лагідними, трохи втомленими очима: «Маю за честь працювати поруч із учнем Михайла Пилиповича Кравчука, Петре. У довгу зиму люди виживають не самими диференціалами, а совістю, взаємною повагою і вчасно поданою рукою».",
            "Lev Solomonovych clasps my hand firmly in both of his, studying me with gentle, ironic warmth: \"An honor to work beside a student of Mykhailo Kravchuk, Petro. Through a long winter, human beings survive not on differentials alone, but on conscience, mutual dignity, and an outstretched hand.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Щира шана", "Deep Respect"),
          text: L(
            "«Честь повністю моя, Леве Соломоновичу. Ваша монографія про розсіяння в кристалічних ґратках пережила в моїй валізі три пересильні тюрми — хоч конвоїри й підозрювали в грецьких літерах шифр гетьманської розвідки».",
            "\"The honor is entirely mine, Lev Solomonovych. Your monograph on crystal-lattice scattering survived three transit prisons in my valise—even when guards suspected your Greek indices were Hetmanate cipher.\""
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Батьківська іронія", "Paternal Irony"), emote: "📐" },
            center: { char: "gena", mood: L("Перша гучна заява!", "First Bold Boast!"), emote: "✏️" },
            right: { char: "marta", mood: L("Скептично схрестила руки", "Skeptical Scowl"), emote: "⚡" }
          },
          speaker: "gena",
          text: L(
            "Із-за плеча професора Бергера негайно виринає двадцятитрирічний русявий аспірант-першокурсник **Гена П'ятаков** — без жодних окулярів, із непокірним пшеничним чубом, крейдою на ліктях і латунним штангенциркулем у нагрудній кишені: «Товаришу Головний конструкторе! Дозвольте доповісти — не переживайте за ентропію, я вже до вівторка особисто спростую Больцмана!»",
            "Popping out from behind Prof. Berger's shoulder comes twenty-three-year-old sandy-blonde first-year aspirant **Gena Pyatakov**—clear-eyed without a trace of spectacles, sporting an unruly wheat-colored cowlick, chalk-streaked elbows, and a brass vernier caliper jutting from his breast pocket: \"Comrade Chief Designer! Reporting for duty—don't sweat entropy, Chief, I'll refute Boltzmann personally by Tuesday!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Геночко, голубе мій, — лагідно зітхає професор Бергер, поплескуючи хлопця по плечу, — помилуй старого Больцмана хоча б до середи, поки ти ще не здав мені залік із граничних умов Пуассона».",
            "\"Genochka, my dear boy,\" Prof. Berger sighs fondly, patting the young aspirant's shoulder, \"spare poor Boltzmann until Wednesday at least—you still owe me a passing oral exam on Poisson boundary conditions.\""
          )
        },
        {
          stage: {
            left: { char: "nino", mood: L("Гаряче хачапурі з печі!", "Molten Khachapuri Tray!"), emote: "🍷" },
            center: { char: "darya", mood: L("Вже чує сир!", "Instant Appetite!"), emote: "✨" },
            right: { char: "gena", mood: L("Почервонів, але гордий", "Flushed & Eager"), emote: "✏️" }
          },
          speaker: "nino",
          text: L(
            "У ту ж мить із бокових дверей хімічної препарувальної виходить мініатюрна двадцятидворічна кахетинська хімікиня **Ніно Кіпіані**, несучи загорнутий у вишитий рушник деко з муфельної сушильної печі: «Який Больцман натщесерце, вах! Беріть гаряче аджарське хачапурі з розтопленим сулугуні — у Кахетії кажуть, що на порожній шлунок навіть нейтрони лінуються літати!»",
            "Right on cue, pint-sized twenty-two-year-old Kakhetian gourmet chemist **Nino Kipiani** emerges from the side prep room carrying a linen-wrapped muffle tray straight from the drying kiln: \"What Boltzmann on an empty stomach, vakh! Take hot Adjaruli khachapuri dripping molten sulguni cheese—in Kakheti we know even neutrons refuse to fly on turnip water alone!\""
          )
        },
        {
          stage: {
            left: { char: "nino", mood: L("Пригощає всіх по черзі", "Sharing Golden Wedges"), emote: "🧀" },
            center: { char: "bubnov", mood: L("Брязкіт рахівниці й огірків!", "Rattling Abacus & Pickles!"), emote: "🥒" },
            right: { char: "klava", mood: L("Регоче біля вентиля", "Chuckling by the Valve"), emote: "🔧" }
          },
          speaker: "bubnov",
          text: L(
            "За нею, відсапуючись, дріботить рум'янощокий лисий обліковець постачання **Семен «Балаганов» Бубнов**, одночасно притискаючи до живота трилітрову банку малосольних огірків із часником і шалено клацаючи дерев'яною рахівницею: «Товариші науковці! Хто списує сушильну шафу № 2 на грузинську випічку?! Я ж мушу провести сир по відомості як термостійку замазку для фланців!»",
            "Trotting breathlessly after her comes rosy-cheeked bald supply clerk **Semyon 'Balaganov' Bubnov**, clutching a three-liter jar of garlic-dill pickles against his belly while furiously rattling his wooden abacus: \"Comrade scientists! Who requisitioned Drying Kiln Number Two for Georgian pastry?! Now I have to book molten cheese in the ledger as high-viscosity flange putty!\""
          )
        },
        {
          speaker: "klava",
          text: L(
            "Клава весело стукає гайковим ключем по перилах: «Запиши два шматки на котельню, Семене, а огірочок залиш для вольтметра — і жодна ревізія не підкопається!»",
            "Klava taps her pipe wrench merrily against the iron rail: \"Log two wedges under boiler maintenance, Semyon, save a pickle for the emergency voltmeter, and not an auditor in Moscow will catch a discrepancy!\""
          )
        },
        {
          protagMood: L("Тепло серед зими", "Warmth Against the Frost"),
          stage: {
            left: { char: "lev", mood: L("Тепла згода", "Quiet Nod"), emote: "📐" },
            center: { char: "rajesh", mood: L("Підіймає масала-чай", "Raising Masala Chai"), emote: "☀️" },
            right: { char: "nino", mood: L("Іскриста усмішка", "Sparkling Smile"), emote: "🍷" }
          },
          text: L(
            "Я підіймаю склянку пряного масала-чаю Раджеша під блакитним сяйвом «Бімби-1», вдихаючи аромат кахетинського хліба, шипшини й крейди. Київ і Калькутта, Харків і Тбілісі, Кенігсберг, Одеса й уральський гарнізон — різні мови, палкі суперечки про Свободу й Порядок, і дванадцятеро живих сердець, з якими ми пройдемо крізь цю довгу зиму.",
            "Beneath Bimba-1's cyan glow I raise Rajesh's spiced masala chai, breathing in Kakhetian cheese bread, wild rosehips, and blackboard chalk. Kyiv and Calcutta, Kharkiv and Tbilisi, Königsberg, Odessa, and the Ural garrison—many tongues, spirited debates over Liberty and Order, and twelve living hearts bound together against the long winter ahead."
          )
        }
      ],
      next: "week_weekday_hub"
    },

    // =========================================================================
    // 3A. END OF OCTOBER (WEEK 4): GENERAL ZUBOV'S "PUMPKIN ATOM" INSPECTION (12 BEATS)
    // =========================================================================
    milestone_oct_zubov: {
      chapter: () => L("ФІНАЛ ЖОВТНЯ • РЕВІЗІЯ ГЕНЕРАЛА ЗУБОВА", "OCT FINALE • GENERAL ZUBOV'S INSPECTION"),
      bg: "lab",
      music: "crisis",
      clearStage: true,
      lines: () => [
        {
          shake: true,
          sfx: "stamp",
          protagMood: L("Бойова готовність", "Battle Readiness"),
          text: L(
            "30 жовтня 1943 року. У супроводі чотирьох засніжених охоронців до монастирської зали «Бімба-1» вкочується **генерал-лейтенант Зубов** — п'ятдесят вісім років, статура броньованої кормової ріпи, а на грудях брязкають дев'ятнадцять латунних медалей, отриманих переважно за героїчний крик на розклад руху тракторів.",
            "October 30th, 1943. Surrounded by four snow-dusted bodyguards, **General-Lieutenant Zubov**—fifty-eight, shaped like an armored turnip, chest clinking with nineteen brass medals awarded mostly for shouting heroically at tractor schedules—storms into Monastery Hall 'Bimba-1'!"
          )
        },
        {
          stage: {
            left: { char: "darya", mood: L("Струнко біля свинцю", "Braced at Attention"), emote: "🎖️" },
            center: { char: "zubov", mood: L("Клацає золотим годинником", "Checking Pocket Watch"), emote: "⏱️" },
            right: { char: "valeria", mood: L("Бездоганний рапорт", "Razor-Sharp Salute"), emote: "📋" }
          },
          speaker: "valeria",
          text: L(
            "Майор Воронова у відпрасованому вугільно-чорному кітелі карбує привітання, аж її сріблясто-русяві коси завмирають по струнці: «Товаришу генерал-лейтенанте! Спецбюро № 404 працює в штатному режимі, підкритичний контур стабільний!»",
            "Major Voronova snaps a textbook salute in her crisp charcoal-black tunic, her twin silver-blonde braids rigid with tension: \"Comrade General-Lieutenant! Special Bureau No. 404 is at full operational station, sub-critical loop stable!\""
          )
        },
        {
          speaker: "zubov",
          text: L(
            "«Вільно, Воронова! Папери я й у Москві почитаю — показуйте залізо!» — Зубов важко тупотить чоботами навколо семифутового скляного циліндра «Бімби-1», підозріло принюхуючись до озону та вчорашнього кардамону.",
            "\"At ease, Voronova! Paperwork I can read in Moscow—show me the iron!\" Zubov stomps around Bimba-1's seven-foot glass-and-steel cylinder, sniffing suspiciously at the mingled tang of ozone and yesterday's cardamom."
          )
        },
        {
          stage: {
            left: { char: "bubnov", mood: L("Ховається за осцилографом", "Crouching Behind Rack"), emote: "🥒" },
            center: { char: "zubov", mood: L("Примружений огляд", "Suspicious Squint"), emote: "🎖️" },
            right: { char: "klava", mood: L("Крутить вентиль для виду", "Polishing Brass Valve"), emote: "🔧" }
          },
          text: L(
            "За стояком осцилографа Семен Бубнов про всяк випадок ховає банку огірків за спину й завмирає з рахівницею, поки Клава з ангельським обличчям протирає ганчіркою манометр від трофейного підводного човна.",
            "Behind an oscilloscope rack Semyon Bubnov discreetly tucks his pickle jar out of sight and freezes over his abacus, while Klava wears an expression of angelic diligence polishing a salvaged submarine pressure gauge."
          )
        },
        {
          stage: {
            left: { char: "sofiya", mood: L("Напоготові біля вентиля", "Poised at Glycerol Valve"), emote: "🧪" },
            center: { char: "zubov", mood: L("Націлив лупу на циліндр!", "Squinting Through Lens!"), emote: "🔍" },
            right: { char: "valeria", mood: L("Напружена тиша", "Rigid Composure"), emote: "📋" }
          },
          speaker: "zubov",
          text: L(
            "Зубов дістає з кишені масивну артилерійську лупу в роговій оправі, притуляє її впритул до блакитного скла реактора, потім переводить погляд на мене — і невдоволено хмикає: «ТАК-ТАК! Оце і є циліндрична *Ядрьона Бімба* Об'єкта-404! Гм! В'язню Болбочан — підозріло чепурні гусарські вуса!»",
            "Zubov fishes a horn-rimmed artillery magnifying glass from his tunic, presses it flat against the reactor's cyan glass, then swivels toward me with a grunt: \"SO! This is Object-404's cylindrical *Yadriona Bimba*! Hmph! Prisoner Bolbochan—suspiciously neat hussar mustache!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Крижана ввічливість", "Impeccable Composure"),
          text: L(
            "«Вони служать природним індикатором електростатичного поля, товаришу генерале. Коли кінчики підіймаються на три градуси — потік теплових нейтронів у нормі».",
            "\"They serve as a calibrated electrostatic field indicator, Comrade General. When the tips rise three degrees above horizontal, thermal neutron flux is nominal.\""
          )
        },
        {
          speaker: "zubov",
          shake: true,
          text: L(
            "«Не забивайте мені баки інтелігентськими градусами! А скажіть-но мені прямо: мій небіж служить в артилерії й пише, ніби ваш атом такий дрібний, що його навіть у цей цейсівський скельце не видно!»",
            "\"Don't muddle me with intellectual degrees! Answer me straight: my nephew in heavy artillery wrote me that an atom is so tiny you can't even spot one through a Zeiss magnifying lens!\""
          )
        },
        {
          speaker: "zubov",
          stage: {
            center: { char: "zubov", mood: L("Гримить на всю наву!", "Bellowing Demand!"), emote: "💢" }
          },
          text: L(
            "Зубов б'є кулаком по чавунній станині так, що з фресок сиплеться вапно: «ТО НАВІЩО МИ РОЗЩЕПЛЮЄМО ДРІБНІ АТОМИ?! Це ж кустарщина! Викуйте мені радянський атом завбільшки з добрий колгоспний гарбуз — і розрубайте його саперним кайлом!»",
            "Zubov slams his fist onto the cast-iron bedplate hard enough to shake lime dust off the frescoes: \"SO WHY ARE WE SPLITTING TINY ATOMS?! That's petty handicraft! Build me a Soviet atom the size of a prize collective-farm pumpkin and split THAT with a sapper's pickaxe!\""
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Притримав Гену за плече!", "Clamping Gena's Shoulder!"), emote: "📐" },
            center: { char: "gena", mood: L("Захлинувся крейдяним пилом", "Choking Back Physics"), emote: "😳" },
            right: { char: "rajesh", mood: L("Філософський подив", "Polite Philosophical Awe"), emote: "☀️" }
          },
          text: L(
            "Біля дошки русявий Гена роззявляє рота, вже набираючи повітря для лекції про сталу Планка, але професор Бергер блискавично й по-батьківськи стискає його плече, рятуючи юного теоретика від негайного етапу на лісоповал. Поруч Раджеш лише з гідністю протирає круглі окуляри.",
            "By the blackboard sandy-blonde Gena inhales sharply to lecture the General on Planck's constant, only for Prof. Berger to clamp a swift paternal hand onto the boy's shoulder—saving our young theorist from immediate timber duty. Beside them, Dr. Rajesh merely polishes his round spectacles in philosophical awe."
          )
        },
        {
          stage: {
            left: { char: "marta", mood: L("Шепоче німецькі прокляття", "Muttering Quantum Curses"), emote: "⚡" },
            right: { char: "nino", mood: L("Рука на вентилі пари", "Hand on Kiln Damper"), emote: "🍷" }
          },
          speaker: "marta",
          text: L(
            "«*Mein Gott*, гарбузовий нуклон... Різерфорд зараз обертається в труні зі швидкістю центрифуги», — ледь чутно сичить Марта за котушкою Тесли, поки Ніно непомітно кладе долоню на заслінку сушильної печі.",
            "\"*Mein Gott*, a pumpkin-sized nucleon... Rutherford is spinning in his grave at centrifuge RPM,\" Marta hisses behind her Tesla coil while Nino quietly rests one hand on the drying-kiln steam damper."
          )
        },
        {
          protagMood: L("Зберігає здоровий глузд", "Maintaining Sanity"),
          protagEmote: "💧",
          stage: {
            center: { char: "zubov", mood: L("Чекає відповіді!", "Awaiting Explanation!"), emote: "🎖️" },
            right: { char: "valeria", mood: L("Благальний смарагдовий погляд!", "Silent Pleading Terror!"), emote: "😳" }
          },
          text: L(
            "За спиною Зубова смарагдові очі майора Воронової посилають мені сигнал чистого, німого благання: *Благаю всіма святими, Болбочан — не смійте казати йому, що його небіж дурень, інакше до вечора всі чиститимемо сніг у Магадані.*",
            "Behind Zubov's broad shoulder, Major Voronova's emerald eyes flash a silent telegram of pure pleading terror: *By everything holy, Bolbochan—do not tell him his nephew is an idiot or we all shovel snow in Magadan by sundown.*"
          )
        },
        {
          speaker: "zubov",
          text: L(
            "«Ну, товаришу Головний конструкторе?! Чому я не бачу тут жодного гарбуза й жодного кайла?! Доповідайте по-більшовицькому — за тридцять секунд!»",
            "\"Well, Chief Designer?! Why do I see neither a pumpkin nor a pickaxe in this nave?! Report in plain Bolshevik terms—you have thirty seconds!\""
          )
        }
      ],
      choicePrompt: () => L(
        "Поясніть генералу-лейтенанту Зубову природу «радянських гарбузових атомів»!",
        "Explain 'Soviet Pumpkin Atoms' to General-Lieutenant Zubov!"
      ),
      choices: () => [
        {
          label: L(
            "«Товаришу генерале, дрібні буржуазні атоми егоїстично ховають енергію — лише пролетарське стиснення гуртує мільйони в колективну солідарність!»",
            "\"Comrade General, small bourgeois atoms selfishly hoard energy—only proletarian compression forces millions into collective solidarity at once!\""
          ),
          tag: L("Блискучий блеф (+12% Бімба, -8% Підозра)", "Master Ideological Bluff (+12% Bimba, -8 NKVD)"),
          effects: { bimba: 12, suspicion: -8, affection: { valeria: 6, klava: 4 } },
          next: "milestone_oct_zubov_2"
        },
        {
          label: L(
            "«Якщо товариш генерал підійде до нашого циліндра ближче ніж на сорок сантиметрів без свинцевих галіфе, дев'ятнадцять медалей примагнітяться просто до нирок».",
            "\"If Comrade General steps within forty centimeters of our cylinder without lead trousers, his nineteen medals will magnetize straight to his kidneys.\""
          ),
          tag: L("Залякування з гумором (+10% Бімба, +Дар'я/Марта 💗)", "Intimidation Comedy (+10% Bimba, +Darya/Marta 💗)"),
          effects: { bimba: 10, dignity: 10, affection: { darya: 6, marta: 6 } },
          next: "milestone_oct_zubov_2"
        }
      ]
    },

    // =========================================================================
    // 3B. END OF OCTOBER PART 2: THE 12-SOUL MONASTERY SPECTACLE (12 BEATS)
    // =========================================================================
    milestone_oct_zubov_2: {
      bg: "lab",
      music: "crisis",
      lines: () => [
        {
          stage: {
            center: { char: "zubov", mood: L("Урочисто киває", "Impressed Grunt"), emote: "🎖️" }
          },
          speaker: "zubov",
          text: L(
            "Зубов повільно підтягує портупею, перетравлюючи мою тезу, а тоді раптом тицяє товстим пальцем у бік червоного стендового рубильника: «Гаразд, логіка залізна! Тоді вмикайте свою колективну реакцію просто зараз — хочу відчути ударну хвилю печінкою!»",
            "Zubov hitches up his Sam Browne belt, digesting my thesis with a slow nod—then suddenly lunges his thick thumb straight toward the red test-ignition knife switch: \"Sound logic! Then fire up this collective reaction right now—I want to feel atomic shockwaves in my liver!\""
          )
        },
        {
          protagMood: L("Диригент ілюзії", "Maestro of Illusion"),
          text: L(
            "Я непомітно здіймаю латунну логарифмічну лінійку Кравчука, немов диригентську паличку у Київській опері. Жодного слова — усі дванадцятеро мешканців нашого монастирського ковчега знають свою партію напам'ять!",
            "Imperceptibly I flick Kravchuk's brass slide rule upward like a conductor's baton at the Kyiv Opera House. Not a word is needed—all twelve members of our monastery ark know their cues by heart!"
          )
        },
        {
          flash: "rgba(56, 217, 245, 0.85)",
          sfx: "geiger",
          stage: {
            left: { char: "sofiya", mood: L("Вихор черенковського сяйва!", "Swirling Cyan Vortex!"), emote: "🧪" },
            right: { char: "marta", mood: L("Повелителька блискавок!", "Tesla Storm Empress!"), emote: "⚡" }
          },
          text: L(
            "Софія плавно відкручує голчастий клапан, закручуючи всередині семифутового циліндра сліпучу спіраль люмінесцентного барій-гліцерину, а Марта вмикає роторну котушку Тесли — і нешкідливі фіолетові блискавки сплітають корону просто по фресках плачучих святих над кашкетом генерала!",
            "Sofiya opens the needle valve, sending a dazzling spiral of luminescent cyan barium-glycerol swirling up the seven-foot cylinder, while Marta throws her rotary Tesla coil—arcing harmless violet lightning crowns across the weeping saints painted above the General's cap!"
          )
        },
        {
          stage: {
            left: { char: "klava", mood: L("Тисне педаль субмарини!", "Pumping Submarine Gauge!"), emote: "🔧" },
            center: { char: "ostap", mood: L("Тріск лічильника Гейгера", "Driving Geiger Horn"), emote: "📕" },
            right: { char: "lev", mood: L("Урочисто рахує секунди", "Calling Countdown"), emote: "📐" }
          },
          speaker: "lev",
          text: L(
            "Клава щосили тисне педаль трофейного підводного манометра, змушуючи всі стрілки битися об червоні обмежувачі, Остап подає в рупор кулеметний тріск лічильника Гейгера, а професор Бергер баритоном карбує латинські індекси: «Коефіцієнт розмноження — одиниця ціла й нуль-чотири сотих!»",
            "Klava stomps the salvaged submarine pressure pedal until every brass needle pins red, Ostap feeds machine-gun Geiger crackles through the horn loudspeaker, and Prof. Berger sonorously calls out metrics: \"Multiplication factor unity point zero-four—holding boundary convergence!\""
          )
        },
        {
          stage: {
            left: { char: "nino", mood: L("Хмара кардамонової пари!", "Venting Cardamom Steam!"), emote: "💨" },
            center: { char: "rajesh", mood: L("Розкручує гіроскопи!", "Spinning Brass Gyroscopes!"), emote: "☀️" },
            right: { char: "gena", mood: L("Кричить цифри потоку!", "Shouting Flux Readings!"), emote: "✏️" }
          },
          speaker: "nino",
          text: L(
            "Ніно рвучко відкриває заслінку сушильної труби, огортаючи генеральські чоботи густою теплою парою з ароматом кардамону й коріандру («Важка іонізаційна пара, товаришу генерале!»), поки Раджеш і Гена розкручують два латунні гіроскопи до високого турбінного співу!",
            "Nino flings wide the drying-pipe damper, enveloping the General's boots in billowing clouds of fragrant cardamom-and-coriander steam (\"Heavy ionization vapor, Comrade General!\"), while Rajesh and sandy-blonde Gena spin twin brass gyroscopes into a soaring turbine whine!"
          )
        },
        {
          stage: {
            left: { char: "bubnov", mood: L("Віртуоз на рахівниці!", "Abacus Cascade Solo!"), emote: "🥒" },
            right: { char: "darya", mood: L("Підіймає 200-фунтове ковадло!", "Hoisting 200-lb Anvil!"), emote: "💪" }
          },
          text: L(
            "За щитом приладів Семен Бубнов із заплющеними очима трясе дерев'яною рахівницею, бездоганно імітуючи каскад релейних лічильників, — а за оксамитовою завісою вівтаря сержант Дар'я Громова здіймає над головою двохсотфунтове ковальське ковадло...",
            "Behind the instrument panel Semyon Bubnov rattles his wooden abacus with eyes shut tight, flawlessly mimicking high-speed relay counters—while behind the velvet altar curtain Sergeant Darya Gromova hoists a two-hundred-pound blacksmith's anvil overhead..."
          )
        },
        {
          flash: "rgba(255, 220, 140, 0.9)",
          shake: true,
          sfx: "stamp",
          text: L(
            "*БА-БАХ-ДЗЕНЬ!* — Ковадло з розмаху падає просто на порожню залізну бочку з-під мастила! Монастирська підлога здригається так переконливо, що в Зубова підскакують усі дев'ятнадцять медалей!",
            "*BOOOOOOM-CLANG!* — The anvil drops onto an empty iron oil drum! The eighteenth-century flagstones shudder with such sub-audible majesty that all nineteen medals on Zubov's chest leap in unison!"
          )
        },
        {
          stage: {
            center: { char: "zubov", mood: L("Ошелешений захват!", "Dazzled & Humming!"), emote: "🤩" }
          },
          speaker: "zubov",
          text: L(
            "«МАТИ БОЖА — У МЕНЕ СТАЛЕВІ ПЛОМБИ В ЗУБАХ ЗАСПІВАЛИ \"ІНТЕРНАЦІОНАЛ\"! І навіть у роті запахло східним порохом!» — Зубов хапається за щоку в священному благоговінні. — «ГЕНІАЛЬНО, БОЛБОЧАН!»",
            "\"MOTHER OF—MY STEEL DENTAL FILLINGS ARE HUMMING THE INTERNATIONALE! And the ozone tastes like Oriental spices!\" Zubov clutches his jaw inreverent ecstasy. \"MAGNIFICENT, BOLBOCHAN!\""
          )
        },
        {
          music: "comedy",
          stage: {
            left: { char: "bubnov", mood: L("Підставляє відомість", "Holding Out Clipboard"), emote: "📋" },
            center: { char: "zubov", mood: L("Розмашистий підпис!", "Signing Flourish!"), emote: "✒️" },
            right: { char: "valeria", mood: L("Потай видихає", "Hidden Sigh of Relief"), emote: "✨" }
          },
          speaker: "zubov",
          text: L(
            "Вихопивши чернільний олівець у тремтячого Бубнова, генерал ставить розмашисту резолюцію впоперек акта: «Майоре Воронова — подвійний пайок шоколаду, преміальні карбованці та недільні перепустки в Зарічний-404 затверджую на всю зиму! Працюйте до січневої академічної комісії!»",
            "Snatching an indelible pencil from trembling Bubnov, the General slashes his signature diagonally across the inspection sheet: \"Major Voronova—double chocolate rations, bonus rubles, and escorted Sunday passes into Zarechny-404 approved through winter! Carry on until the January Academy Audit!\""
          )
        },
        {
          sfx: "stamp",
          clearStage: true,
          text: L(
            "Щойно броньований «Емка» генерала з гуркотом зникає за засніженою брамою монастиря, у залі вибухає змовницький регіт, а Дар'я виходить з-за вівтарної завіси, обтрушуючи долоні від іржі.",
            "The instant the General's staff car roars out past the snow-drifted monastery gates, our nave erupts in conspiratorial laughter as Darya strolls out from behind the altar curtain dusting rust from her palms."
          )
        },
        {
          stage: {
            left: { char: "sofiya", mood: L("Сміється до сліз", "Laughing Softly"), emote: "🌸" },
            center: { char: "valeria", mood: L("Поправляє срібну косу", "Smoothing Silver Braid"), emote: "😳" },
            right: { char: "klava", mood: L("Салютує ключем", "Wrench Salute"), emote: "🔧" }
          },
          speaker: "valeria",
          text: L(
            "Валерія притуляється плечем до кам'яної колони, пригладжуючи сріблясто-русяву косу, і кидає на мене косий смарагдовий погляд, у якому суворість програє ледь стриманій усмішці: «...Кардамонова іонізація і ковадло в бочку. Якщо доживемо до літа, Болбочан, я сама віддам вас під трибунал за цирк на режимному об'єкті».",
            "Valeria leans one charcoal-black shoulder against a stone pillar, smoothing her silver-blonde braid as she shoots me a sidelong emerald look where severity loses to a reluctant half-smile: \"...Cardamom ionization and an anvil on an oil drum. If we survive till summer, Bolbochan, I ought to court-martial you myself for running a circus inside a classified facility.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Переможне підкручування вуса", "Victorious Mustache Twist"),
          text: L(
            "«Навпаки, товаришу майор — ми щойно зберегли дванадцять голів, заробили шоколад до чаю і виграли цілий листопад. До роботи, друзі!»",
            "\"On the contrary, Comrade Major—we just kept twelve heads attached to their collars, earned chocolate for tea, and bought ourselves all of November. Back to the chalkboards, my friends!\""
          )
        }
      ],
      effects: { rubles: 20 },
      next: (st) => {
        st.week = 5;
        return "week_weekday_hub";
      }
    },

    // =========================================================================
    // 4A. END OF NOVEMBER (WEEK 8): THE GREAT TOWN PARADE IN ZARECHNY-404 (14 BEATS)
    // =========================================================================
    milestone_nov_parade: {
      chapter: () => L("ФІНАЛ ЛИСТОПАДА • ВЕЛИКИЙ ПАРАД У МІСТІ", "NOV FINALE • THE GREAT TOWN PARADE"),
      bg: "parade",
      music: "comedy",
      clearStage: true,
      note: ["closed_towns", "dnipro_blackcoats"],
      lines: () => [
        {
          protagMood: L("Парадний крок і навощені вуса", "Marching in Waxed Mustache"),
          text: L(
            "День великого святкового параду на **Центральній площі Зарічного-404**! Пурпурові полотнища спадають із жовтих неокласичних колон закритого містечка, гірлянди теплих лампочок мерехтять крізь густий снігопад, а гарнізонний оркестр грає на п'ятнадцятиградусному морозі з такою відвагою, що вуса тубіста на пів такту примерзають до латунного мундштука.",
            "Holiday Parade Day on **Zarechny-404's Central Square**! Scarlet banners drape the closed town's yellow neoclassical columns, garlands of warm bulbs glitter through falling snow, and the garrison brass band plays so bravely at minus fifteen that the tuba player's mustache freezes for half a bar to his brass mouthpiece."
          )
        },
        {
          stage: {
            left: { char: "ostap", mood: L("У зимовому кашне", "Bundled in Wool Scarf"), emote: "📕" },
            center: { char: "valeria", mood: L("Парадна чорна шинель", "Ceremonial Charcoal Coat"), emote: "✨" },
            right: { char: "sofiya", mood: L("Слухає вуличний репродуктор", "Listening to Street Horn"), emote: "🌸" }
          },
          text: L(
            "Попереду колони Об'єкта-404 крокує майор Воронова у парадній вугільно-чорній шинелі, білосніжних рукавичках і з блискучими сріблясто-русявими косами під кашкетом, а я тримаю в руці логарифмічну лінійку мов гетьманську булаву.",
            "At the head of Object-404's column marches Major Voronova in her ceremonial charcoal-black greatcoat, snow-white gloves, and gleaming silver-blonde braids, while I carry Kravchuk's slide rule tucked beneath my arm like a Hetman's baton."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Коли ми минаємо засніжені сосни біля Будинку культури, з вуличного репродуктора раптом проривається хрипке зведення про **визволення Києва шостого листопада**. Пальці Софії в рукавичці здригаються й на мить міцно стискають мій рукав — між нами й Остапом пробігає мовчазна, пекуча іскра надії та тривоги.",
            "As we pass the snow-laden pines by the House of Culture, a crackling loudspeaker bulletin announces the **November 6th liberation of Kyiv**. Sofiya's gloved fingers tremble and tighten briefly around my coat sleeve—a silent, aching spark of hope and dread passing between her, Prof. Ostap, and me."
          )
        },
        {
          stage: {
            left: { char: "marta", mood: L("На верхівці атома!", "Atop the Atom Float!"), emote: "⚡" },
            center: { char: "rajesh", mood: L("Махає прапорцем електрона!", "Waving Electron Pennant!"), emote: "☀️" },
            right: { char: "gena", mood: L("Гордо позує на борту", "Proudly Posing Aboard"), emote: "✏️" }
          },
          text: L(
            "Слідом за нами бруківкою котиться обов'язкова «Платформа пролетарської фізики» на базі тритонного ЗІСа — з десятифутовим атомом літію з пап'є-маше, який змайструвала Марта і який щосекунди чхає справжніми синіми магнієвими іскрами!",
            "Rolling behind us across the cobblestones comes Object-404's mandatory 'Float of Proletarian Physics' aboard a three-ton ZIS flatbed—crowned by a ten-foot papier-mâché lithium atom built by Marta that sneezes real blue magnesium sparks!"
          )
        },
        {
          stage: {
            left: { char: "nino", mood: L("Гріє пиріжки за пазухою", "Keeping Pastries Warm"), emote: "🍷" },
            center: { char: "bubnov", mood: L("Тримає транспарант", "Clutching Banner Pole"), emote: "🥒" },
            right: { char: "klava", mood: L("Підкидає конфетті з гайок", "Tossing Foil Confetti"), emote: "🔧" }
          },
          speaker: "marta",
          text: L(
            "На кузові Раджеш у бордово-золотому шарфі та русявий Гена розмахують фанерними орбітами, Ніно й Бубнов тримають гасло «АТОМ — У П'ЯТИРІЧКУ!», Клава сипле сріблястою фольгою, а Марта з вершини ядра вигукує в мегафон: «Милуйтеся квантовою величчю, прості смертні!»",
            "Aboard the truck bed Rajesh in his burgundy-gold scarf and sandy-blonde Gena wave plywood electron orbits, Nino and Bubnov brace a 'SPLIT THE ATOM IN FIVE YEARS!' banner, Klava tosses condenser-foil confetti, and Marta shouts through a tin megaphone: \"Behold quantum majesty, mortals!\""
          )
        },
        {
          shake: true,
          sfx: "stamp",
          text: L(
            "*ХРУСЬ-Трісь!* — Просто навпроти головної трибуни міськвиконкому та уральського обкому партії ліве дерев'яне колесо причепа влітає у крижану вибоїну й розлітається навпіл!",
            "*CRACK-SNAP!* — Directly in front of the Town Soviet Mayor's reviewing stand and visiting Ural District officials, the float's left wooden wheel strikes an icy rut and splinters clean in two!"
          )
        },
        {
          stage: {
            left: { char: "marta", mood: L("Обхопила ядро літію!", "Clinging to Lithium Core!"), emote: "😱" },
            center: { char: "bubnov", mood: L("Очі по п'ять копійок!", "Pure Bureaucratic Panic!"), emote: "💧" },
            right: { char: "valeria", mood: L("Затамувала подих!", "Frozen Breath!"), emote: "❗" }
          },
          text: L(
            "Десятифутовий атом небезпечно крениться в бік трибуни! Марта ледве втримується за пап'є-машевий протон, у Бубнова випадає древко, секретар міськкому хапається за перила, а Валерія блідне під козирком кашкета...",
            "The ten-foot lithium atom tilts perilously toward the VIP balustrade! Marta clings for dear life to a papier-mâché proton, Bubnov fumbles his pole, the District Secretary gasps over the railing, and Valeria goes pale beneath her peaked cap..."
          )
        },
        {
          speaker: "darya",
          shake: true,
          stage: {
            center: { char: "darya", mood: L("Тримає вісь на плечі!", "Carrying Float Axle!"), emote: "💪" }
          },
          text: L(
            "«НЕ ЗБИВАЙТЕ КРОК, ПРОФЕСОРЕ! Я ТРИМАЮ ВІСЬ!» — На очах у двох тисяч ошелешених містян сержант Дар'я Громова пірнає під нахилений кузов, упирається чоботами в бруківку, мов античний Атлант звалює весь задній кут вантажної платформи собі на плече — і бадьоро карбує парадний крок!",
            "\"DON'T BREAK STEP, PROFESSOR! I GOT THE AXLE!\" — Before two thousand gasping townsfolk, Sergeant Darya Gromova ducks under the sagging truck bed, plants her boots, hoists the entire rear corner of the parade float onto her broad shoulder like Atlas—and keeps marching smoothly in time with the band!"
          )
        },
        {
          stage: {
            left: { char: "gena", mood: L("Миттєва імпровізація!", "Instant Scientific Spin!"), emote: "✏️" },
            center: { char: "darya", mood: L("Усміхається під платформою!", "Beaming Under the Truck!"), emote: "😁" },
            right: { char: "rajesh", mood: L("Уклін магараджі фізики", "Regal Calcutta Bow"), emote: "☀️" }
          },
          speaker: "gena",
          text: L(
            "Гена не губиться ні на мить і кричить з борту просто до трибуни: «Ура передовій радянській науці! Демонстрація безколісної баріонної левітації!» — а Раджеш урочисто вклоняється спантеличеному меру, наче все це було закладено в кресленнях!",
            "Not missing a beat, Gena cups his hands and shouts toward the reviewing stand: \"Hurrah for advanced Soviet physics! Live demonstration of wheelless baryon levitation!\"—while Rajesh executes a sweeping royal bow to the bewildered Mayor as though every splinter were scripted!"
          )
        },
        {
          sfx: "stamp",
          text: L(
            "Секунда тиші — і вся Центральна площа вибухає громовими оваціями! Дітлахи на плечах у батьків верещать від захвату, оркестр врізає подвійне фортіссімо, а секретар обкому стоячи плескає в хутряних рукавицях!",
            "One heartbeat of silence—then all of Central Square erupts in thunderous applause! Children perched on fathers' shoulders cheer wildly, the brass band blasts double fortissimo, and the District Party Secretary claps standing up in his fur mittens!"
          )
        },
        {
          speaker: "valeria",
          stage: {
            center: { char: "valeria", mood: L("Червоніє під час салюту", "Blushing Ceremonial Salute"), emote: "😳" }
          },
          text: L(
            "Тримаючи бездоганне рівняння долонею біля скроні, Валерія крізь зуби шепоче мені кутиком губ: «Продовжуйте махати своєю логарифмічною лінійкою з гідністю, Болбочан! Увесь уральський обком аплодує — і негайно припиніть так дивитися на мої парадні білі рукавички!»",
            "Holding a crisp salute at the brim of her cap, Valeria hisses to me out of the corner of her mouth with scarlet cheeks: \"Keep waving your slide rule with dignity, Bolbochan! Every party official in Ural District is applauding—and stop looking at my ceremonial white gloves like that!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Елегантний салют лінійкою", "Gallant Slide-Rule Salute"),
          text: L(
            "«Я лише захоплююся тим, товаришу майор, як біле сукно підкреслює смарагдову суворість вашого командування. Дар'є, золотко — не підкидай платформу на повороті, бо Марта злетить у стратосферу».",
            "\"I am merely admiring how white kidskin accents the emerald authority of your command, Comrade Major. Darya, my dear—do avoid bouncing the truck on the turn, lest we launch Fraulein Lindemann into the stratosphere.\""
          )
        },
        {
          stage: {
            left: { char: "klava", mood: L("Махає талонами на премію!", "Waving Prize Coupons!"), emote: "🎟️" },
            right: { char: "taras", mood: L("Частує біля самовара", "Guarding Copper Samovar"), emote: "🎖️" }
          },
          text: L(
            "Коли над засніженими ялинами Зарічного-404 розквітають зелені й золоті грона святкового салюту, голова міськради вручає нашій колоні преміальні талони та п'ятнадцять карбованців на гарячі частування за дерев'яною естрадою.",
            "As emerald and gold fireworks blossom above the snowy spruces of Zarechny-404, the Town Mayor awards our column first-prize ration coupons and fifteen bonus rubles behind the timber bandstand."
          )
        },
        {
          protagMood: L("Теплий вечір у снігу", "Spiced Steam in Falling Snow"),
          text: L(
            "За сценою парують пузаті мідні самовари з гарячим медовим збитнем на гвоздиці й імбирі. Музика стихає, сніг лагідно кружляє у світлі ліхтарів — і настає рідкісна година перепочинку серед друзів.",
            "Behind the bandstand, bellied copper samovars billow fragrant steam from hot honeyed *sbiten* brewed with cloves and ginger. Brass echoes soften, fat snowflakes drift through lantern halos, and one rare unguarded hour opens before curfew."
          )
        }
      ],
      choicePrompt: () => L(
        "Із ким ви розділите гарячий пряний збитень за сценою після салюту?",
        "After the Parade Fireworks, who do you share hot spiced sbiten with behind the bandstand?"
      ),
      choices: () => [
        {
          label: L(
            "📋 Майор Валерія — Зробити комплімент її парадному мундиру й зігріти змерзлі долоні (+10💗 Валерія)",
            "📋 Major Valeria — Compliment her parade command & warm her freezing gloved hands (+10💗 Valeria)"
          ),
          tag: L("Валерія +10💗", "Valeria +10💗"),
          effects: { affection: { valeria: 10 }, rubles: 15 },
          next: "milestone_nov_parade_end"
        },
        {
          label: L(
            "🌸 Д-р Софія та проф. Остап — Тихий тост за соснами після радіозведення з Києва (+10💗 Софія, +Самвидав)",
            "🌸 Dr. Sofiya & Prof. Ostap — Quiet toast behind the pines as radio news arrives from Kyiv (+10💗 Sofiya, +Samizdat)"
          ),
          tag: L("Софія +10💗 | Самвидав +2", "Sofiya +10💗 | Samizdat +2"),
          effects: { affection: { sofiya: 10 }, samizdat: 2, rubles: 15 },
          next: "milestone_nov_parade_end"
        },
        {
          label: L(
            "💪 Дар'я, Марта і Клава — Втекти до кафе «Морозиво» з преміальними талонами! (+7💗 кожній)",
            "💪 Darya, Marta & Klava — Sneak off to Café 'Morozhenoye' with parade prize coupons! (+7💗 Each)"
          ),
          tag: L("Дар'я/Марта/Клава +7💗", "Darya/Marta/Klava +7💗"),
          effects: { affection: { darya: 7, marta: 7, klava: 7 }, rubles: 15 },
          next: "milestone_nov_parade_end"
        }
      ]
    },

    // =========================================================================
    // 4B. NOVEMBER NIGHT VIGIL: SCARRED KYIV & THE CHORNOSVYTNYKY (10 BEATS)
    // =========================================================================
    milestone_nov_parade_end: {
      bg: "barracks",
      music: "hymn",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Нічна тиша біля грубки", "Midnight Vigil by the Stove"),
          text: L(
            "Опівночі святковий гамір міської площі залишається далеко за потрійним колючим дротом. У напівтемному бараці-гуртожитку тріщать березові поліна в чавунній буржуйці 312-го батальйону, кидаючи багряні відблиски на замерзлі вікна.",
            "By midnight the brass fanfares of Central Square lie far behind triple-strand barbed wire. Inside the dim dissident barracks, birch logs crackle in the cast-iron stove of the 312th Guard Battalion, throwing amber shadows across frost-feathered panes."
          )
        },
        {
          stage: {
            left: { char: "taras", mood: L("Фронтовий спомин", "Solemn Frontline Toast"), emote: "🎖️" },
            right: { char: "ostap", mood: L("Тиха молитва", "Quiet Prayer"), emote: "📕" }
          },
          speaker: "taras",
          text: L(
            "Старшина Тарас Чумак мовчки розставляє на ящику бляшані солдатські кухлі, крає буханець житнього хліба і дістає з нагрудної кишені зім'ятий трикутник польової пошти від брата-сапера з-під Букрина й Лютежа.",
            "Starshina Taras Chumak sets battered tin mugs in a quiet ring atop an ammunition crate, slices dark monastery rye, and unfolds a creased field-post triangle sent by his sapper cousin near the Bukryn and Liutizh bridgeheads."
          )
        },
        {
          speaker: "taras",
          text: L(
            "«Шостого листопада наші увійшли в Київ, Петре, — глухо каже Чумак, дивлячись у вогонь. — Золоті бані Софії стоять над димом, Хрещатик лежить у руїнах... але в газетах не напишуть, чиєю кров'ю загатили Дніпро, щоб устигнути зі звітом під червону дату».",
            "\"On November sixth our units entered Kyiv, Petro,\" Chumak speaks low into the firelight. \"St. Sophia's golden domes still stand above the smoke, though Khreshchatyk lies in ruins... yet no Moscow newspaper will print whose blood choked the Dnipro to meet the holiday deadline.\""
          )
        },
        {
          speaker: "ostap",
          stage: {
            left: { char: "taras", mood: L("Стиснуті щелепи", "Jaw Clenched"), emote: "🕯️" },
            center: { char: "sofiya", mood: L("Сльози на віях", "Shining Tears"), emote: "🌸" },
            right: { char: "ostap", mood: L("Зняв клеєні окуляри", "Glasses in Hand"), emote: "📕" }
          },
          text: L(
            "Професор Остап повільно знімає заклеєні ниткою окуляри: «Польові військкомати вимітали щойно визволені села Полтавщини й Чернігівщини під чисту. Сімнадцятирічних хлопчаків і сивих батьків гнали на крижані переправи без обмундирування, часом з однією гвинтівкою на п'ятьох — аби \"змили провину окупації\"».",
            "Prof. Ostap slowly removes his thread-taped spectacles: \"Field conscription teams swept newly freed Left-Bank villages across Poltava and Chernihiv bare. Seventeen-year-old boys and grey-haired fathers were driven straight into the freezing river crossings without uniforms, pontoons, or rifles—told to 'wash away the stain of occupation' in their own blood.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія розстеляє біля гасової лампи вузьку полотняну серветку з червоно-чорним хрестиком і шепоче ледь чутно: «**Чорносвитники**... Так їх прозвали самі солдати, бо хлопці йшли під німецькі кулемети просто в материнських домотканих чорних свитах. Скільки їх залишилося на темній воді під кручами Володимирської гірки...»",
            "Sofiya lays a narrow linen cloth stitched in red and black beside the kerosene lamp, whispering: \"The ***Chornosvytnyky***—the Black-Coats. Frontline soldiers gave them that name because village boys charged German machine-gun nests wearing only their mothers' homespun black wool coats. Thousands sank beneath the dark ice below Volodymyrska Hill...\""
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Скорботна солідарність", "Mournful Solidarity"), emote: "🕯️" },
            right: { char: "rajesh", mood: L("Тихий уклін пам'яті", "Bowed Head in Reverence"), emote: "☀️" }
          },
          speaker: "lev",
          text: L(
            "З темряви біля дверей тихо підходять професор Бергер і Раджеш. Лев Соломонович кладе долоню на спинку лави: «Від ярів Бабиного Яру на околиці Києва до дніпровських плавнів — одна й та сама незагойна рана. Імперії рахують дивізії на папері, але кожен із тих хлопчиків був цілим всесвітом для своєї матері».",
            "Out of the shadows by the doorway step Prof. Berger and Dr. Rajesh. Lev Solomonovych rests his hand on the bench back: \"From the ravines of Babyn Yar on Kyiv's edge to those freezing Dnipro sandbars runs one unhealed wound. Empires tally divisions on paper, yet every drowned boy was an entire universe to his mother.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш схиляє голову над бляшаним кухлем, і його голос звучить тихо, без звичної безтурботності: «Цієї ж осені голод косить села моєї рідної Бенгалії, бо чужі генерали вивезли рис і човни. Різні річки — Ганг і Дніпро — а сльози матерів однаково солоні, брате Петре».",
            "Rajesh bows his head over his tin mug, his voice hushed and stripped of carefree ease: \"This very autumn famine stalks the villages of my own Bengal because distant generals requisitioned our rice and riverboats. Different rivers—the Hooghly and the Dnipro—yet mothers' tears carry the exact same salt, brother Petro.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Непорушна обітниця", "Unbreakable Vow"),
          text: L(
            "Я торкаюся пальцями теплого самшиту логарифмічної лінійки академіка Кравчука у внутрішній кишені: «Вони полягли в холодній воді під Києвом, щоб їхні матері дочекалися весни. І поки я дихаю — жоден маршал чи нарком не отримає від нас відімкненої зброї, якою можна спалювати міста мов суху солому».",
            "My fingers close over the worn boxwood of Academician Kravchuk's slide rule inside my breast pocket: \"Those boys entered the freezing Dnipro hoping their mothers might see spring. So long as I draw breath, no marshal or commissar will ever receive an unlocked weapon from this hall to burn human cities like dry chaff.\""
          )
        },
        {
          stage: {
            left: { char: "taras", mood: L("Не цокаючись", "Silent Remembrance"), emote: "🎖️" },
            center: { char: "sofiya", mood: L("Світла печаль", "Luminous Sorrow"), emote: "🌸" },
            right: { char: "ostap", mood: L("Вічна пам'ять", "Eternal Memory"), emote: "📕" }
          },
          text: L(
            "Ми підіймаємо гарячі бляшані кухлі з міцним чорним чаєм — не цокаючись, у глибокій, чистій тиші, яку порушує лише потріскування смолистих дров і шурхіт снігу за шибкою.",
            "Together we lift our scalding tin mugs of dark tea—without clinking metal, in a deep, unbroken silence punctuated only by resin popping in the stove and dry snow brushing the glass."
          )
        },
        {
          text: L(
            "Жодні очі навколо буржуйки не лишаються сухими цієї останньої листопадової ночі. Над Уралом починається грудень — місяць великих хуртовин і нашого таємного київського ключа.",
            "Not a dry eye remains around the barracks kettle on this last night of November. Across the Urals December descends—bringing deep winter blizzards and the hour of our secret Kyiv phase-key."
          )
        }
      ],
      next: (st) => {
        st.week = 9;
        return "week_weekday_hub";
      }
    },

    // =========================================================================
    // 5. END OF DECEMBER (WEEK 12): NEW YEAR'S BLIZZARD & KYIV PHASE-KEY (14 BEATS)
    // =========================================================================
    milestone_dec_newyear: {
      chapter: () => L("ФІНАЛ ГРУДНЯ • НОВОРІЧНА ЗАВІРЮХА", "DEC FINALE • NEW YEAR'S EVE 1944"),
      bg: "lab",
      music: "carol_inst",
      clearStage: true,
      note: "kravchuk_math",
      lines: () => [
        {
          protagMood: L("Опівнічна точність", "Midnight Precision"),
          sfx: "geiger",
          text: L(
            "31 грудня 1943 року, за двадцять п'ять хвилин до півночі. Поки шалена уральська хуртовина замітає телеграфні стовпи під самі ізолятори й обриває московську лінію спецзв'язку на всю ніч, наш циліндричний реактор **«Бімба-1»** тихо виходить на справжній поріг критичної решітки.",
            "December 31st, 1943, twenty-five minutes before midnight. While a ferocious Ural blizzard buries telegraph poles to their crossbars and severs Moscow's trunk telephone line for the night, our cylindrical reactor **Bimba-1** quietly reaches genuine critical-lattice capability."
          )
        },
        {
          stage: {
            left: { char: "ostap", mood: L("Вартує біля дубових дверей", "Guarding the Oak Doors"), emote: "📕" },
            center: { char: "sofiya", mood: L("Тримає мікрометр", "Holding Micrometer Case"), emote: "🌸" },
            right: { char: "lev", mood: L("Перевіряє матрицю збіжності", "Verifying Drift Curve"), emote: "📐" }
          },
          text: L(
            "У порожній монастирській наві немає жодного конвоїра — караул ховається від завірюхи біля караульної грубки. Лагідне черенковське світло фарбує іній на високих склепіннях у колір глибокої зимової ночі над Києвом.",
            "Not a single sentry stands inside the vaulted nave tonight—the perimeter guard huddles around the gatehouse stove out of the gale. Bimba-1's serene Cherenkov glow bathes the frost-laced frescoes in the deep sapphire of a winter night above Kyiv."
          )
        },
        {
          speaker: "lev",
          text: L(
            "Професор Бергер відкладає логарифмічну таблицю й тихо киває мені: «Нейтронний баланс вирівнявся до п'ятого знака, Петре. Якби ти передав цей контур Москві відкритим — навесні вони мали б промисловий плутонієвий котел. Час ставити твій замок».",
            "Prof. Berger lays down his logarithmic chart and gives me a quiet nod: \"Neutron multiplication has converged to the fifth decimal place, Petro. Handed open to Moscow, this lattice would yield weapons-grade breeding by spring. It is time to set your lock.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Учень академіка Кравчука", "Kravchuk's Heir"),
          text: L(
            "Я відкриваю оксамитовий футляр від старого київського мікрометра, де на сукні лежать сім виточених із фосфористої бронзи ноніусних штифтів — кожен із мікроскопічною насічкою.",
            "I unlatch a worn velvet micrometer case from pre-war Kyiv, revealing seven slender vernier pins machined from phosphor bronze—each engraved with microscopic harmonic notches."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Доки куранти не пробили дванадцяту, я вводжу сім бронзових штифтів — розрахованих за ортогональними поліномами четвіркового порядку мого замученого на Колимі вчителя **академіка Михайла Кравчука** — безпосередньо в головне кільце керування \"Бімби-1\"».",
            "\"Before midnight strikes, I am sliding seven bronze vernier pins—calibrated to the fourth-order orthogonal polynomials of my martyred Kyiv mentor **Academician Mykhailo Kravchuk**, who perished in Kolyma—directly into Bimba-1's primary control collar.\""
          )
        },
        {
          speaker: "sofiya",
          stage: {
            left: { char: "ostap", mood: L("Світла гордість", "Quiet Pride"), emote: "🕯️" },
            center: { char: "sofiya", mood: L("Шепоче координати", "Whispering Kyiv Coordinates"), emote: "🌸" },
            right: { char: "lev", mood: L("Схвальний уклін", "Reverent Nod"), emote: "📐" }
          },
          text: L(
            "Софія подає мені останній, сьомий штифт, і її губи ледь чутно шепочуть священні цифри як молитву: «П'ятдесят градусів, двадцять сім мінут північної широти... тридцять градусів, тридцять мінут східної довготи».",
            "Sofiya hands me the seventh pin, whispering the sacred coordinates like a benediction: \"Fifty degrees, twenty-seven minutes north latitude... thirty degrees, thirty minutes east longitude.\""
          )
        },
        {
          sfx: "stamp",
          speaker: "bolbochan",
          text: L(
            "Тихе, чисте клацання бронзи в пазах — і фазовий ключ стає на місце: «Тепер без точних координат **дзвіниці Софії Київської** жоден фізик, генерал чи нарком на земній кулі не зрушить цей циліндр далі мирного блакитного сяйва й гарячої води для чаю».",
            "With a crisp metallic click the seventh bronze pin seats home: \"Now, without the exact phase-coordinates of **St. Sophia's Belltower in Kyiv**, no physicist, general, or commissar on Earth can push this cylinder past harmless cyan glow and hot water for tea.\""
          )
        },
        {
          bg: "boiler",
          music: "jazz",
          item: "oranges",
          clearStage: true,
          effects: { phaseKey: true, bimba: 10, rubles: 20 },
          text: L(
            "Саме цієї миті крізь виття хуртовини долинають дванадцять ударів монастирського дзвона, сповіщаючи прихід **1944 року**! Ми спускаємося гвинтовими сходами в бурштинове тепло котельного спікізі Клави, де морозний ящик контрабандних абхазьких мандаринів наповнює пару запаморочливим ароматом південного сонця!",
            "At that exact instant twelve muffled strokes toll from the monastery belltower through the gale, heralding **1944**! Down the spiral iron stair we descend into the amber glow of Klava's **Boiler Speakeasy**, where a frost-kissed crate of smuggled Abkhazian tangerines fills the steam with sun-drenched citrus perfume!"
          )
        },
        {
          item: null,
          stage: {
            left: { char: "klava", mood: L("Крутить свінг на рентгені!", "Spinning X-Ray Swing!"), emote: "🎶" },
            center: { char: "marta", mood: L("Магнієві бенгальські вогні!", "Magnesium Sparklers!"), emote: "✨" },
            right: { char: "darya", mood: L("Коле горіхи біцепсом!", "Cracking Walnuts in Bicep!"), emote: "💪" }
          },
          speaker: "klava",
          text: L(
            "Клава опускає голку патефона на блакитний рентгенівський знімок грудної клітки з фокстротом Ґленна Міллера, Марта запалює сліпучі магнієві бенгальські вогні, а Дар'я під загальний регіт коле волоські горіхи по два за раз просто згином ліктя!",
            "Klava drops her gramophone needle onto a blue ribcage X-ray pressing of Glenn Miller swing, Marta ignites dazzling magnesium-ribbon sparklers beneath the copper pipes, and Darya cracks walnuts two at a time in the crook of her bicep to roaring cheers!"
          )
        },
        {
          stage: {
            left: { char: "nino", mood: L("Розливає пряне Сапераві!", "Ladling Spiced Saperavi!"), emote: "🍷" },
            center: { char: "rajesh", mood: L("Тост п'ятьма мовами!", "Five-Language Toast!"), emote: "☀️" },
            right: { char: "bubnov", mood: L("Танцює з мандаринами!", "Juggling Tangerines!"), emote: "🍊" }
          },
          speaker: "nino",
          text: L(
            "Ніно розливає по гранчаках рубіновий глінтвейн із кахетинського сапераві з корицею, Раджеш, професор Бергер і русявий Гена проголошують новорічний тост п'ятьма мовами за вільну науку, а розчулений Бубнов роздає мандарини без жодної накладної!",
            "Nino ladles ruby Kakhetian Saperavi mulled with cinnamon stick, Rajesh, Prof. Berger, and sandy-blonde Gena raise a five-language toast to free science, and misty-eyed Bubnov hands out tangerines without demanding a single requisition receipt!"
          )
        },
        {
          stage: {
            left: { char: "klava", mood: L("Підморгує майорці", "Winking at the Major"), emote: "🥂" },
            center: { char: "valeria", mood: L("Вдає, що не бачить джазу", "Looking the Other Way"), emote: "😳" },
            right: { char: "sofiya", mood: L("Чистить мандаринку", "Peeling Tangerine"), emote: "🍊" }
          },
          speaker: "valeria",
          text: L(
            "На порозі котельні з'являється майор Воронова — зі сніжинками на вугільно-чорному кітелі та сріблясто-русявих косах. Зустрівши мій погляд, вона театрально зітхає, приймає з моїх рук гранчак грузинського ігристого й відвертає смарагдові очі від патефона: «Я спустилася лише перевірити тиск у магістралі, Болбочан... З Новим роком, нестерпні ви люди».",
            "In the brick archway appears Major Voronova, snowflakes melting along her charcoal-black tunic and silver-blonde braids. Meeting my eyes, she exhales a theatrical sigh, accepts a faceted glass of Georgian fizz from my hand, and averts her emerald gaze from the contraband gramophone: \"I merely came down to inspect steam-main pressure, Bolbochan... Happy New Year, you impossible people.\""
          )
        },
        {
          stage: {
            left: { char: "ostap", mood: L("Тихе багатоголосся", "Humming Tenor Harmony"), emote: "🎶" },
            center: { char: "sofiya", mood: L("Співає «Щедрика» півголосом", "Singing Shchedryk Softly"), emote: "🌸" },
            right: { char: "taras", mood: L("Слухає біля сходів", "Listening by the Stairs"), emote: "🕯️" }
          },
          text: L(
            "Коли свінгова платівка стихає, під теплим гудінням парових труб Софія, Остап і старшина Чумак тихо, на три голоси заводять стародавнього Леонтовичевого «Щедрика» — і вся котельня замовкає, слухаючи, як ластівка весни б'ється крилом серед уральської зими.",
            "When the swing record spins to a hush, beneath the warm hum of the steam pipes Sofiya, Prof. Ostap, and Starshina Chumak harmonize softly in three-part *Shchedryk*—and the entire boiler room falls still, listening to Ukraine's winter swallow beat its wings inside Ural stone."
          )
        },
        {
          stage: {
            center: { char: "sofiya", mood: L("Таємне запрошення пошепки", "Whispered Invitation"), emote: "🌟" }
          },
          speaker: "sofiya",
          text: L(
            "Торкнувшись моєї долоні пальцями, що пахнуть мандариновою цедрою, Софія підіймає на мене сяючі очі за круглими скельцями: «А за шість ночей, Петрику — коли шостого січня зійде перша вечірня зоря — приходь після відбою до старої цегляної пекарні».",
            "Touching my sleeve with fingers fragrant of tangerine peel, Sofiya lifts shining eyes behind her wire-rimmed spectacles: \"And in six nights, Petro—when the first evening star rises on January sixth—come to the old brick bakery after curfew.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "«Ми вже приховали пшеницю, мак і мед. Навіть за потрійним дротом ми збережемо наш **Святий Вечір** живим».",
            "\"We have already hidden golden wheatberries, poppy seeds, and honey. Even behind triple barbed wire, we are keeping **Sviatyi Vechir** alive.\""
          )
        }
      ],
      next: "festival_ukr_christmas"
    },

    // =========================================================================
    // 6A. END OF JANUARY (WEEK 16): TEAM TRIUMPH OVER ACADEMICIAN KRUTOV (12 BEATS)
    // =========================================================================
    milestone_jan_triumph: {
      bg: "lab",
      music: "comedy",
      lines: () => [
        {
          cg: "cg_krutov_showdown",
          shake: true,
          sfx: "stamp",
          protagMood: L("Безжальний контрудар", "Checkmate Precision"),
          text: L(
            "За довгим сукняним столом Московської ревізійної комісії три сиві референти розгортають протоколи, поки академік Аркадій Крутов у застебнутому каракулевому пальті хижо потирає руки — чекаючи, що підпиляний регулятор «Бімби-1» зараз вибухне іскрами.",
            "Behind the green-baize table of the Moscow Audit Commission, three grey-coated referees open their ledgers while Academician Arkady Krutov smirks predatorily inside his buttoned astrakhan fur coat—waiting for Bimba-1's sabotaged regulator to short-circuit on command."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Замість того щоб вмикати пошкоджену шину, я спокійно виходжу перед стіл комісії: «Перш ніж подавати напругу, товариші члени комісії, прошу долучити до протоколу речові докази умисної диверсії проти державного реактора».",
            "Instead of throwing the sabotaged knife switch, I step calmly before the referees' desk: \"Before energizing the primary loop, Comrade Commissioners, kindly enter into the record material evidence of deliberate sabotage against a state reactor.\""
          )
        },
        {
          cg: null,
          stage: {
            left: { char: "sofiya", mood: L("Крижана точність доказів", "Forensic Precision"), emote: "🧪" },
            center: { char: "nino", mood: L("Пробірка з кислотою!", "Holding Swapped Acid!"), emote: "🍷" },
            right: { char: "krutov", mood: L("Зблід за окулярами", "Sudden Pallor"), emote: "❗" }
          },
          speaker: "sofiya",
          text: L(
            "Софія та Ніно одночасно ставлять на зелене сукно опечатану колбу й титрувальну смужку: «Ось технічна азотна кислота з гаража спецвагона Крутова, якою вночі підмінили наш важководний електроліт, щоб роз'їсти мідні контакти до початку слухань!»",
            "Sofiya and Nino set a wax-sealed flask and titration strip squarely onto the baize: \"Here is industrial nitric acid drawn from Academician Krutov's private railcar garage—swapped overnight into our heavy-water electrolyte cell to corrode the copper contacts before this hearing!\""
          )
        },
        {
          stage: {
            left: { char: "rajesh", mood: L("Відбиток Nature 1938 року!", "1938 Calcutta Nature Offprint!"), emote: "☀️" },
            center: { char: "lev", mood: L("Вирок наукової честі", "Implacable Scholarly Verdict"), emote: "📐" },
            right: { char: "gena", mood: L("Формули на дошці!", "Pointing to Chalk Proof!"), emote: "✏️" }
          },
          speaker: "rajesh",
          text: L(
            "Слідом Раджеш і професор Бергер розгортають перед головою комісії англійський журнал *Nature* за 1938 рік поруч із доповіддю Крутова, а Гена стукає крейдою по дошці: «А ось три абзаци, списані слово в слово з калькуттської статті — разом із друкарською помилкою в індексі, яка доводить фальсифікацію його таблиць!»",
            "Next, Dr. Rajesh and Prof. Berger lay open a 1938 *Nature* issue beside Krutov's monograph while sandy-blonde Gena taps the slate: \"And here are three cosmic-ray paragraphs copied verbatim from Calcutta—complete with a typographical exponent error proving his thermal indictment was fabricated!\""
          )
        },
        {
          speaker: "krutov",
          shake: true,
          stage: {
            center: { char: "krutov", mood: L("Істеричний крик!", "Cornered Snarl!"), emote: "💢" }
          },
          text: L(
            "«Наклеп ув'язнених космополітів! — зривається на вереск Крутов, хапаючись за поли свого каракулевого пальта. — Я вимагаю негайно припинити цей фарс! До мене ніхто не має права торкатися!»",
            "\"Slander concocted by detained cosmopolitans!\" Krutov shrills, clutching the lapels of his heavy astrakhan coat. \"I demand this farce cease immediately! My person carries Kremlin immunity!\""
          )
        },
        {
          stage: {
            left: { char: "darya", mood: L("Перегородила вихід!", "Blocking the Doorway!"), emote: "💪" },
            center: { char: "valeria", mood: L("Крижаний наказ НКВС", "Icy NKVD Authority"), emote: "📋" },
            right: { char: "taras", mood: L("Крок до вішалки", "Stepping Forward"), emote: "🎖️" }
          },
          speaker: "valeria",
          text: L(
            "Смарагдові очі майора Воронової спалахують холодним тріумфом над коміром вугільно-чорного кітеля: «На режимному Об'єкті-404 імунітету від виносу секретних радіодеталей не має ніхто, громадянине академіку. Старшино Чумак, сержанте Громова — оглянути верхній одяг!»",
            "Major Voronova's emerald eyes flash cold triumph above her charcoal-black collar: \"Inside Regime Zone A of Object-404, nobody holds immunity from contraband component inspection, Citizen Academician. Starshina Chumak, Sergeant Gromova—inspect outer garments!\""
          )
        },
        {
          cg: "cg_krutov_showdown",
          shake: true,
          sfx: "stamp",
          speaker: "taras",
          text: L(
            "Старшина Чумак одним вправним фронтовим рухом струшує полу важкого пальта Крутова — шовковий рубець лускає, і на кам'яні плити перед носом стенографіста з дзвоном викочуються скляні циліндри!",
            "With one practiced frontline flick Starshina Chumak shakes the hem of Krutov's heavy fur coat—a basted silk seam parts, and gleaming glass vacuum cylinders clatter straight across the flagstones before the stenographer's boots!"
          )
        },
        {
          speaker: "taras",
          text: L(
            "«Товаришу стенографісте комісії — пишіть розбірливо! Із шовкової підкладки каракулевого пальта академіка Крутова щойно випали три американські радіолампи RCA без інвентарного штампа — а на його лівому манжеті жовтий опік від тієї самої азотної кислоти!»",
            "\"Comrade Commission Stenographer—write this down legibly! Three unstamped American RCA radio tubes just fell out of Academician Krutov's silk coat lining—matching the fresh yellow nitric-acid splash burn on his left wool cuff!\""
          )
        },
        {
          cg: null,
          stage: {
            left: { char: "klava", mood: L("Свистить у два пальці!", "Whistling Applause!"), emote: "🔧" },
            center: { char: "bubnov", mood: L("Простягає ганчірку з розсолу", "Offering Pickle Rag"), emote: "🥒" },
            right: { char: "marta", mood: L("Злорадний регіт!", "Victorious Cackle!"), emote: "⚡" }
          },
          speaker: "bubnov",
          text: L(
            "Марта й Клава не стримують переможних оплесків на галереї, а Бубнов співчутливо простягає позеленілому ревізору мокру ганчірку з огіркового відра: «Ви протріть манжетик розсолом, товаришу академіку, бо казенне сукно до вечора геть проїсть!»",
            "Marta and Klava burst into open applause from the gallery while Bubnov helpfully holds out a damp cloth from his pickle bucket: \"Better dab that cuff with brine right quick, Comrade Academician, or the acid'll eat clean through your wool before supper!\""
          )
        },
        {
          speaker: "krutov",
          stage: {
            center: { char: "krutov", mood: L("Багряний від сказу!", "Purple With Fury!"), emote: "💢" }
          },
          text: L(
            "«НЕМОЖЛИВО! ЗМОВА! ПІДСТАВА ВІД ВУСАТОГО КИЇВСЬКОГО ЧАКЛУНА! — захлинається люттю Крутов, задкуючи під суворими поглядами московських референтів. — Секретаріат Берії ще почує про ваше кубло в березні, Болбочан — згадаєте моє слово!»",
            "\"IMPOSSIBLE! CONSPIRACY! FRAMED BY A MUSTACHIOED KYIV SORCERER!\" Krutov chokes out, backing away beneath the icy stares of his own Moscow referees. \"Beria's secretariat will hear of this nest in March, Bolbochan—mark my words!\""
          )
        },
        {
          sfx: "geiger",
          text: L(
            "Поки Клава замикає резервну шину, «Бімба-1» за нашою спиною розгоряється бездоганним, лагідним блакитним сяйвом Черенкова — і голова комісії без зайвих слів підписує акт про повну перемогу конструкторської групи Болбочана.",
            "As Klava latches the clean auxiliary busbar, Bimba-1 rises behind us into serene, flawless cyan Cherenkov luminescence—prompting the Chief Commissioner to stamp full operational commendation for Chief Designer Bolbochan's team on the spot."
          )
        },
        {
          protagMood: L("Тінь біля крипти", "Shadow at the Crypt Arch"),
          text: L(
            "Осоромлений перед власною комісією, Крутов тікає з зали до свого спецвагона під наше дружне святкування на порозі лютого... проте в темній арці біля входу в крипту 1775 року його силует затримується на одну тривожну мить — ніч іще не скінчилася.",
            "Disgraced before his own committee, Krutov retreats toward his railway car while our laboratory celebrates on the threshold of February... yet inside the dark archway leading down to the 1775 crypt his silhouette lingers for one chilling heartbeat—tonight is not quite finished."
          )
        }
      ],
      next: () => "noir_krutov_crypt_dilemma"
    },

    // =========================================================================
    // 6B. END OF JANUARY ALT: SOLO HIGH-VOLTAGE KYIV MASTERSTROKE (12 BEATS)
    // =========================================================================
    milestone_jan_solo: {
      bg: "lab",
      music: "crisis",
      lines: () => [
        {
          protagMood: L("Холодна рішучість", "High-Voltage Resolve"),
          stage: {
            center: { char: "krutov", mood: L("Передчуває катастрофу", "Predatory Smirk"), emote: "💢" }
          },
          text: L(
            "Під важким поглядом трьох московських ревізорів головний трансформатор зали «Бімба-1» набирає обертів. За столом комісії Аркадій Крутов ледь помітно посміхається — знаючи, що мідна шина регулятора № 3 підпиляна наполовину й протравлена кислотою.",
            "Beneath the heavy gaze of three Moscow auditors, the main transformer inside Monastery Hall 'Bimba-1' climbs toward load. At the committee table Arkady Krutov wears a razor-thin smile—knowing the primary copper busbar behind Regulator Three has been filed halfway through and etched with acid."
          )
        },
        {
          sfx: "geiger",
          text: L(
            "Стрілка вольтметра перетинає червону позначку! Від підпиляного стику раптом валить їдкий сизий дим озону, мідь починає розжарюватися до вишневого кольору, а за спиною референтів нервово скрипить перо стенографіста.",
            "The voltmeter needle crosses the crimson line! Acrid blue ozone curls from the sabotaged joint, the weakened copper glows cherry-red under load, and behind the referees the stenographer's pen scratches nervously."
          )
        },
        {
          speaker: "krutov",
          text: L(
            "Крутов повільно підводиться зі стільця, вже розтуляючи рота для вироку: «Як я й попереджав Москву, товариші — тепловий розрахунок Болбочана веде до короткого замикання...»",
            "Krutov rises smoothly from his chair, opening his mouth to pronounce sentence: \"Just as I warned Moscow, Comrades—Bolbochan's provincial thermal math is driving a catastrophic short circuit...\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київська школа високих напруг!", "Kyiv High-Voltage School!"),
          text: L(
            "«Ще не вечір, Аркадію Борисовичу. В КПІ нас учили рахувати перехідний імпеданс швидше, ніж плавиться мідь!» — Я хапаю зі стенда важкі латунні тигельні кліщі з подвійними гумовими руків'ями й одним стрибком стаю на сухий порцеляновий ізолятор!",
            "\"Not before curtain call, Arkady Borisovich. In Kyiv Polytechnic we learned to integrate transient impedance faster than copper melts!\" Snatching heavy rubber-wrapped brass crucible tongs from the bench, I leap squarely onto the dry porcelain insulator plinth!"
          )
        },
        {
          stage: {
            left: { char: "valeria", mood: L("Зірвалася з місця!", "Half Out of Seat!"), emote: "😳" },
            center: { char: "sofiya", mood: L("Тримає клапан потоку!", "Trimming Flow Valve!"), emote: "🧪" },
            right: { char: "darya", mood: L("Утримує раму кожуха!", "Bracing Transformer Frame!"), emote: "💪" }
          },
          speaker: "valeria",
          text: L(
            "«Болбочан, назад, там три тисячі вольт!» — скрикує майор Воронова, зриваючись на ноги, поки Дар'я плечем фіксує вібруючу раму трансформатора, а Софія до міліметра вирівнює потік важкої води!",
            "\"Bolbochan, stand back—that bus carries three thousand volts!\" Major Voronova gasps, springing to her feet while Darya braces the shuddering transformer housing with her shoulder and Sofiya trims heavy-water flow to the millimeter!"
          )
        },
        {
          flash: "rgba(56, 217, 245, 0.85)",
          shake: true,
          sfx: "geiger",
          text: L(
            "*ТРІСЬ-ДЗЗЗЗ!* — Сліпуча біло-блакитна дуга б'є по губках латунних кліщів, коли я вручну шунтую підпиляну ділянку шини просто під робочою напругою! Гаряче повітря обпікає обличчя й ледь підсмажує навощені кінчики моїх вусів!",
            "*CRACK-ZZZZZT!* — A blinding blue-white arc snaps across the jaws of my brass tongs as I manually bridge the sabotaged copper busbar live! Searing ionized air washes across my knuckles, singeing the waxed tips of my mustache!"
          )
        },
        {
          stage: {
            left: { char: "marta", mood: L("Скидає фазову ємність!", "Dumping Phase Capacitors!"), emote: "⚡" },
            right: { char: "lev", mood: L("Стежить за осцилографом!", "Watching Sine Lock!"), emote: "📐" }
          },
          speaker: "marta",
          text: L(
            "«Тримайте чотири секунди, професоре — я гашу реактивний сплеск конденсаторами!» — Марта з розмаху вмикає демпферну батарею, і скажена синусоїда на екрані осцилографа професора Бергера слухняно вирівнюється в ідеальну струну!",
            "\"Hold four seconds, Professor—dumping reactive surge into the damper bank!\" Marta slams home the auxiliary capacitor switch, and the bucking sine wave on Prof. Berger's oscilloscope locks into a crystalline thread!"
          )
        },
        {
          flash: "rgba(56, 217, 245, 0.55)",
          sfx: "geiger",
          clearStage: true,
          text: L(
            "Клава блискавично затягує болтовий шунт поверх моїх кліщів — і всупереч усім пасткам Крутова семифутовий циліндр **«Бімби-1»** спалахує чистим, рівним, соборно-блакитним черенковським сяйвом!",
            "Klava bolts a solid copper jumper clamp home beside my tongs—and against every trap Krutov laid, **Bimba-1's** seven-foot cylinder blazes into serene, cathedral-pure cyan Cherenkov equilibrium!"
          )
        },
        {
          sfx: "stamp",
          stage: {
            left: { char: "valeria", mood: L("Тремтячий видих полегшення", "Shaky Exhale of Awe"), emote: "💗" },
            center: { char: "krutov", mood: L("Розгромлений і лютий", "Foiled & Seething"), emote: "💢" },
            right: { char: "sofiya", mood: L("Сяюча гордість", "Radiant Relief"), emote: "🌸" }
          },
          text: L(
            "На мить у наві панує абсолютна тиша — а потім навіть казенні московські стенографісти мимоволі починають аплодувати! Голова ревізії ставить гербовий штамп: *«Повноваження Головного конструктора П. М. Болбочана підтвердити беззастережно»*.",
            "For two heartbeats dead silence holds the nave—then even Moscow's stone-faced stenographers burst into involuntary applause! The Chief Referee brings his seal down hard: *'Operational authority of Chief Designer P. Bolbochan confirmed unconditionally.'*"
          )
        },
        {
          text: L(
            "Валерія шумно видихає повітря, яке затримувала сорок секунд, і буравить мій задимлений рукав смарагдовим поглядом на межі гніву й захвату, а ті з колег, кого Крутов залякав напередодні, опускають очі, пекуче соромлячись власної хвилинної слабкості.",
            "Valeria exhales the breath she had held for forty seconds, glaring at my smoking cuff with equal parts fury and awe—while those colleagues whom Krutov intimidated yesterday lower their eyes in burning remorse, silently vowing never to bend before him again."
          )
        },
        {
          stage: {
            center: { char: "krutov", mood: L("Крижаний шепіт у тіні", "Venomous Corridor Whisper"), emote: "🕶️" }
          },
          speaker: "krutov",
          text: L(
            "Та коли комісія збирає портфелі, блідий від люті Крутов порівнюється зі мною під кам'яною аркою біля гардероба — і його шепіт ріже мов лезо під гудіння реактора:",
            "Yet as the auditors latch their briefcases, livid Krutov brushes past my shoulder beneath the stone cloakroom arch—his voice dropping to a razor whisper under the reactor's hum:"
          )
        },
        {
          speaker: "krutov",
          text: L(
            "*«Браво за цирковий трюк, Болбочан. А тепер чекаю вас рівно опівночі в крипті 1775 року сам на сам — бо я вже сфотографував ваші сім київських бронзових штифтів».*",
            "*\"Bravo on the high-wire act, Bolbochan. Now meet me alone at midnight in the 1775 church crypt—because I already photographed your seven Kyiv vernier pins.\"*"
          )
        }
      ],
      next: () => "noir_krutov_crypt_dilemma"
    },

    // =========================================================================
    // 7. MIDSUMMER IVANA KUPALA ROUTE CONFESSION ("THE FERN FLOWER") (14+ BEATS)
    // =========================================================================
    kupala_route_choice: {
      chapter: () => L("ЛИПЕНЬ 1944 • ЗІЗНАННЯ НА ІВАНА КУПАЛА", "JULY 1944 • IVANA KUPALA CONFESSION"),
      bg: "kupala_bg",
      music: "tender",
      clearStage: true,
      note: "kupala_maslianytsia",
      onEnter: () => {
        if (window.saveSeasonCheckpoint) window.saveSeasonCheckpoint("cp_kupala", "🔥 Ivana Kupala Finale Choice");
      },
      lines: (st) => {
        const arr = [
          {
            cg: "cg_kupala",
            protagMood: L("Купальські чари", "Midsummer Wonder"),
            text: L(
              "Вінки з польових квітів, чебрецю, ромашки й синіх волошок із запаленими восковими свічками пливуть, мов упалі сузір'я, темною теплою течією річки Чусової, а золоті іскри високої купальської ватри злітають просто у липневий Чумацький Шлях.",
              "Candlelit wildflower *vinky* crowns woven of thyme, chamomile, and blue cornflowers drift like fallen constellations across the dark, warm current of the Chusovaya River, while golden sparks from the towering Kupala bonfire spiral straight into the July Milky Way."
            )
          },
          {
            text: L(
              "Цієї найтеплішої ночі літа 1944 року колючі вишки Об'єкта-404 здаються безсилими примарами десь за лісом: бійці 312-го батальйону повісили карабіни за плечі й ділять берестяні кухлі ягідного квасу з фізиками під шепіт сосен і перебори семиструнної гітари.",
              "On this warmest night of summer 1944, Object-404's barbed-wire watchtowers feel a hundred leagues away behind the pines: soldiers of the 312th Guard Battalion have slung their carbines back to share birch-bark cups of berry kvass with detained physicists beneath warm stars and seven-string guitar chords."
            )
          },
          {
            cg: null,
            stage: {
              left: { char: "sofiya", mood: L("Плете вінок із м'яти й волошок", "Weaving Mint & Cornflower Wreath"), emote: "🌸" },
              center: { char: "valeria", mood: L("Без кашкета біля парапету", "Cap Off by the Old Parapet"), emote: "✨" },
              right: { char: "darya", mood: L("Кличе стрибати через жар!", "Ready to Leap the Flames!"), emote: "🔥" }
            },
            text: L(
              "У тремтливому світлі ватри кожне рідне обличчя світиться по-особливому: Софія біля верболозу наспівує давню полтавську купальську пісню, вплітаючи дику м'яту у вінок; Валерія стоїть біля старого кам'яного парапету у розстебнутому біля коміра вугільно-чорному кітелі без кашкета, і живий вогонь грає у її смарагдових очах та сріблясто-русявих косах; а Дар'я дзвінко сміється біля колод, перестрибуючи перші язики полум'я.",
              "In the dancing firelight every beloved face shines unguarded: Sofiya hums an old Poltava Kupala air by the willows as she braids wild mint into her wreath; Valeria stands beside the old stone parapet in her charcoal-black officer's tunic with her cap tucked under her arm, emerald eyes and silver-blonde braids gilded by amber flame; and Darya laughs ringingly by the drift-logs, daring sappers to outleap the blaze."
            )
          },
          {
            stage: {
              left: { char: "marta", mood: L("Малює світлячків у блокноті", "Sketching Firefly Trajectories"), emote: "⚡" },
              center: { char: "klava", mood: L("Налаштовує гітару й вишневу наливку", "Tuning Seven-String Guitar"), emote: "🎶" },
              right: { char: "nino", mood: L("Пригощає горіховим гозінакі", "Sharing Walnut Gozinaki"), emote: "🍷" }
            },
            text: L(
              "На замшілому валуні Марта натхненно замальовує траєкторії світлячків як хвильові пакети Шредінгера, Клава перебирає струни поруч із плетеним кошиком одеської вишнівки, а Ніно пригощає всіх медовим гозінакі з волоських горіхів і духмяним лавашем із травами.",
              "Perched atop a mossy boulder, Marta fervently sketches firefly flights as Schrödinger wavepackets, Klava plucks rich minor chords beside a wicker basket of Odessa cherry cordial, and Nino passes around honeyed walnut *gozinaki* and herb-strewn flatbread."
            )
          },
          {
            stage: {
              left: { char: "gena", mood: L("Шукає квітку папороті з компасом!", "Tracking Fern Bioluminescence!"), emote: "✏️" },
              center: { char: "rajesh", mood: L("Спогад про вогники на Гангу", "Recalling Hooghly River Lamps"), emote: "☀️" },
              right: { char: "bubnov", mood: L("Списав свічки на освітлення!", "Wrote Off Wax Candles!"), emote: "🕯️" }
            },
            text: L(
              "Біля берега русявий Гена з латунним компасом палко доводить розчуленому Бубнову фізичну можливість біолюмінесценції цвіту папороті, а Раджеш, у чиїх круглих окулярах відбиваються десятки свічок на воді, тихо розповідає про глиняні світильники *дівалі* на нічних хвилях річки Хуглі в Калькутті.",
              "Along the bank sandy-blonde Gena brandishes a brass compass proving the quantum plausibility of glowing fern blossoms to misty-eyed Bubnov, while Dr. Rajesh—dozens of river candles reflected in his round spectacles—speaks softly of *diya* clay lamps drifting down the Hooghly in Calcutta."
            )
          },
          {
            stage: {
              center: { char: "lev", mood: L("Батьківське благословення", "Paternal Benediction"), emote: "📐" }
            },
            speaker: "lev",
            text: L(
              "Під білокорою березою професор Бергер тепло кладе долоню мені на плече: «Подивися на них, Петре. Зберегти живі, незламані душі посеред крижаної імперії — це куди більше диво, ніж розщепити ядро урану. Ти збудував їм справжній ковчег».",
              "Beneath a silver birch Prof. Berger rests a warm hand on my shoulder: \"Look at them, Petro. Keeping human souls tender and unbroken inside an iron empire is a far greater miracle than splitting uranium. You built these people a true sanctuary.\""
            )
          },
          {
            stage: {
              left: { char: "ostap", mood: L("Мікрофільм надійно сховано", "Microfilm Secured"), emote: "📕" },
              right: { char: "taras", mood: L("Попередження пошепки", "Whispered Warning"), emote: "🎖️" }
            },
            text: L(
              "Та за хвилину з густої тіні прибережних верб мені подають знак професор Остап і старшина Тарас Чумак. Остап торкається вощеної гільзи на грудях, де надійно зашито резервний мікрофільм із поліномами Кравчука.",
              "Moments later, from the deep willow shadows along the bend, Prof. Ostap and Starshina Taras Chumak motion me aside. Ostap pats the waxed brass cylinder beneath his shirt where the backup Kravchuk polynomial microfilm rests sealed."
            )
          },
          {
            speaker: "taras",
            text: L(
              "«Слухай уважно біля багаття, Петре, — неголосно карбує Чумак, перекриваючи тріск смолистих соснових гілок. — Годину тому наш зв'язківець перехопив шифрограму зі Свердловська. Наступного тижня до роз'їзду № 19 прибуває бронепоїзд спецконвою з Москви».",
              "\"Listen close by the bonfire, Petro,\" Chumak murmurs beneath the crackle of pine boughs. \"An hour ago our signalman copied a cipher dispatch out of Sverdlovsk. Next week Moscow's special armored echelon pulls into Junction Nineteen.\""
            )
          },
          {
            speaker: "taras",
            text: L(
              "«У них подвійний наказ: демонтувати й вивезти \"Бімбу-1\", а її Головного конструктора назавжди замурувати під землею у закритому бункері Берії під Москвою — без права листування й без денного світла до кінця віку».",
              "\"They carry dual orders: crate and extract Bimba-1, AND seal its Chief Designer permanently inside Beria's subterranean bunker beneath Moscow—no letters, no sky, no exit for the rest of your life.\""
            )
          },
          {
            speaker: "ostap",
            text: L(
              "Остап поправляє окуляри тремтячими пальцями: «Сьогодні обласне начальство бенкетує на дачі міськкому, а на всіх зовнішніх заставах стоять хлопці Чумака з 312-го батальйону. Ця купальська ніч — останнє вікно, доки пастка не захлопнулася назавжди. Обирай, із ким підеш у папороть вирішувати свою долю».",
              "Ostap adjusts his taped spectacles urgently: \"Tonight regional command is drinking at the Town Soviet dacha, and Chumak's own 312th Battalion veterans hold every perimeter post. This Kupala night is the final open window before the iron trapdoor drops. Choose who walks into the fern woods with you to seal your fate.\""
            )
          }
        ];

        if (st.saboteursList && st.saboteursList.length > 0) {
          const names = st.saboteursList
            .map((id) =>
              window.LANG === "uk" && window.CHARACTERS_UK && window.CHARACTERS_UK[id]
                ? window.CHARACTERS_UK[id].shortName
                : (window.CHARACTERS[id] && window.CHARACTERS[id].shortName) || id
            )
            .join(", ");
          arr.push({
            clearStage: true,
            text: L(
              `Біля самої води, де комиші гойдають вогники свічок, ${names} тихо підходять і вкладають мені в долоню викрадений графік руху московського ешелону — в їхніх очах блищать сльози щирого каяття за січневу слабкість і готовність стояти за мене до кінця.`,
              `By the river's edge where reeds cradle floating candle flames, ${names} approach quietly and press stolen copies of Moscow's extraction schedule into my palm—their eyes shining with heartfelt remorse for January's pressure and fierce devotion.`
            )
          });
        }

        arr.push(
          {
            clearStage: true,
            protagMood: L("Ключ біля серця", "The Kyiv Key Over My Heart"),
            text: L(
              "Я підходжу до самої кромки теплої річкової води, відчуваючи за пазухою холодну бронзу ключа Кравчука. «Бімба-1» надійно замкнена на координати дзвіниці Софії Київської — тирани ніколи не отримають від моїх рук вогню для знищення міст.",
              "I step down to the warm river shallows, feeling Kravchuk's bronze phase-key resting over my heart. Bimba-1 stands locked forever upon the coordinates of St. Sophia's Belltower in Kyiv—no tyrant on Earth will ever draw city-burning fire from my work."
            )
          },
          {
            text: L(
              "Перед очима у відблисках багать пропливають усі двадцять вісім тижнів нашої чотирисезонної одіссеї: жовтневий іній та «гарбузовий атом» Зубова, тріснуте колесо листопадового параду і нічні сльози за чорносвитниками на крижаному Дніпрі...",
              "Across the shimmering water all twenty-eight weeks of our four-season odyssey pass before my eyes: October frost and General Zubov's pumpkin atom, November's broken parade axle and midnight tears for the *Chornosvytnyky* along the icy Dnipro..."
            )
          },
          {
            text: L(
              "Запах новорічних мандаринів у котельному спікізі й різдвяна кутя при свічках, кедрова пара суботньої бані й таємниці катакомб 1775 року, гарячі масничні млинці, весняні багаття над Калиновим берегом і сонячні літні бризки гірської річки.",
              "New Year's tangerines in the boiler speakeasy and *Sviatyi Vechir* wheatberry *kutia* by candlelight; Saturday cedar banya steam and 1775 catacomb lanterns; *Maslianytsia* sun-crepes, spring campfires above Kalyna shore, and sunlit summer splashes in the mountain river."
            )
          },
          {
            protagMood: L("Вибір серця", "Heart on the Line"),
            text: L(
              "Висока купальська ватра здіймає до зірок стовп золотого полум'я, за річковим туманом шелестить темний папоротевий ліс, і любі очі дивляться на мене крізь нічне сяйво. Чий вінок зі свічкою пристане сьогодні до моїх долонь — і чию руку я стисну у стрибку через купальський вогонь назустріч нашій долі?",
              "Now the great Kupala bonfire roars skyward in a pillar of golden sparks, the fern woods whisper beyond the river mist, and beloved eyes turn toward me across the firelight. Whose candlelit wreath reaches my hands tonight—and whose hand do I hold as we leap over the Kupala flame into destiny?"
            )
          }
        );

        return arr;
      },
      choicePrompt: () => L(
        "ОПІВНОЧІ НА ІВАНА КУПАЛА — Чию руку ви триматимете у стрибку через ватру?",
        "IVANA KUPALA MIDNIGHT — Whose Hand Do You Hold Over the Bonfire Into Your Grand Finale?"
      ),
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
    }
  });
})();
