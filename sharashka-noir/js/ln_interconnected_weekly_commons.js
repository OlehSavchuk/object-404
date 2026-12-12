// INTERCONNECTED 28-WEEK ENSEMBLE COMMONS MODULE (BILINGUAL UK / EN)
// Transforms week_weekday_hub, week_after_weekday, week_after_quest, and week_end_step
// into a continuous 28-week multi-character serialized ensemble chronicle.

(function () {
  "use strict";

  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  function seasonalCloisterBg(wk) {
    const w = wk || 1;
    if (w <= 8) return "monastery_autumn";
    if (w <= 18) return "monastery_winter";
    if (w <= 22) return "monastery_spring";
    return "monastery_summer";
  }

  function S(char, moodUk, moodEn, emote) {
    if (!char) return null;
    return {
      char: char,
      mood: L(moodUk, moodEn),
      emote: emote || "✨"
    };
  }

  function stage3(left, center, right) {
    return {
      left: left || null,
      center: center || null,
      right: right || null
    };
  }

  // Two distinct colleagues paired with each Sunday date partner for Monday gossip
  const PARTNER_GOSSIP_TRIOS = {
    valeria: { c1: "klava", c2: "darya" },
    sofiya: { c1: "nino", c2: "ostap" },
    darya: { c1: "klava", c2: "taras" },
    marta: { c1: "gena", c2: "lev" },
    klava: { c1: "valeria", c2: "bubnov" },
    nino: { c1: "darya", c2: "rajesh" },
    gena: { c1: "marta", c2: "rajesh" },
    rajesh: { c1: "sofiya", c2: "ostap" }
  };

  // Venue-specific Monday morning observations from Colleague 1
  const VENUE_GOSSIP_CLUES = {
    cafe: {
      uk: "«А скажіть-но мені на милість, — лукаво примружується колега біля ранкового термоса в клуатрі, — чому це від ваших рукавів і досі віє ванільним пломбіром та заварними еклерами з мармурового кутка кафе \"Морозиво\"?»",
      en: "\"Pray tell, comrades,\" a teasing voice pipes up beside the morning cloister thermos, \"why do both of your coat sleeves still carry the unmistakable aroma of vanilla plombir and custard eclairs from the corner marble table at Cafe Morozhenoye?\""
    },
    cinema: {
      uk: "«Отакої! — лунає веселий шепіт під арками монастирського двору. — Половина Будинку культури вчора бачила два силуети в сьомому ряду кінозалу, які геть забули дивитися на екран уже після кіножурналу!»",
      en: "\"Well, well!\" a delighted stage-whisper echoes beneath the monastery cloister arches. \"Half the Dom Kultury matinee spotted two silhouettes in Row Seven yesterday who stopped watching the silver screen right after the newsreel!\""
    },
    town: {
      uk: "«Кондукторка четвертого червоного трамвая передавала привіт! — усміхається колега, струшуючи крихту маку з мого лацкана. — Каже, двоє пасажирів із теплими булочками в паперових кульках сміялися аж до кінцевої зупинки!»",
      en: "\"The conductress on crimson Streetcar Number Four sends her regards!\" our colleague grins, brushing a stray poppy seed from my coat lapel. \"She claims two passengers with hot bakery buns in paper cones laughed together all the way to the terminal loop!\""
    },
    park: {
      uk: "«Хтось учора так замріяно гуляв під сосновими ліхтарями біля старого ставка, — лукаво зауважує ранковий голос біля колонади, — що навіть забув струсити хвойну глицю з шарфа перед вечірньою повіркою!»",
      en: "\"Somebody strolled so dreamily beneath the pine-branch lanterns by the millpond yesterday,\" a sly morning voice observes near the colonnade, \"that a sprig of Ural pine needles is still tucked into that scarf from curfew bell!\""
    },
    banya: {
      uk: "«Легка пара була вчора в кедровій бані, еге ж? — сміється колега, поправляючи комір біля сходів лабораторії. — Такі рум'яні щоки й дух березового віника з евкаліптом за версту видають недільний самовар!»",
      en: "\"Fine steam in the cedar banya yesterday, wasn't it?\" our colleague chuckles by the laboratory steps. \"Rosy cheeks like those and the scent of birch leaves and eucalyptus mist give away a Sunday samovar outing from fifty paces!\""
    },
    river: {
      uk: "«На човновій пристані Чусової досі згадують ваш вечірній рейс! — грайливо гукає товариш через сонячний двір. — На манжетах річкові бризки, а у волоссі пелюстка березової сережки з тихого плеса!»",
      en: "\"Down at the Chusovaya boat pier they are still talking about yesterday's voyage!\" a playful voice calls across the sunlit courtyard. \"River spray on your cuffs and a birch catkin caught in your hair tell the whole story!\""
    },
    dancefloor: {
      uk: "«Баяніст із паркової танцплощадки клявся на ранковому базарі, — підморгує колега біля ганку, — що під кольоровими гірляндами одна пара кружляла у вальсі так легко, наче й немає жодної комендантської години!»",
      en: "\"The accordionist from the park dance pavilion swore at the morning market,\" our colleague winks by the porch, \"that under the string lights one pair turned every waltz as effortlessly as if curfews had never been invented!\""
    },
    photo_atelier: {
      uk: "«Магнієвий спалах у фотоательє Зарічного вчора гримнув так яскраво, — хихоче колега біля дошки змін, — що намальовані чорноморські пальми на полотні ледь не зазеленіли по-справжньому!»",
      en: "\"The magnesium flashlamp at Zarechny's vintage photo atelier popped so brightly yesterday,\" our colleague snickers by the shift board, \"that the painted Black Sea palms on the canvas backdrop nearly sprouted real coconuts!\""
    },
    chess_park: {
      uk: "«Ветерани з паркової шахової альтанки сьогодні зранку зняли капелюхи! — звучить лукавий голос у галереї. — Кажуть, біля столика з годинником і кістяним доміно розігрувалися значно тонші гамбіти, ніж захист Німцовича!»",
      en: "\"The old timers from the park chess gazebo tipped their caps this morning!\" a knowing voice remarks along the gallery. \"They say far subtler gambits than the Nimzo-Indian Defense were being played beside that wooden chess clock!\""
    },
    shooting_gallery: {
      uk: "«Грушева газировка з подвійним сиропом і призовий фарфоровий трофей із тиру! — сміється колега, киваючи на кишеню пальта. — Такої влучної стрільби в Будинку культури не бачили від минулої осені!»",
      en: "\"Double-syrup pear soda and a prize porcelain keepsake from the shooting gallery!\" our colleague laughs, nodding toward a coat pocket. \"The Dom Kultury rifle range hasn't witnessed marksmanship like yesterday's since last autumn!\""
    },
    kalyna_sunset: {
      uk: "«Дивіться-но, біла пелюстка калини зачепилася за петлицю! — тепло всміхається колега під ранковим склепінням. — Певно, захід сонця над Калиновим берегом учора світив яскравіше за всі наші осцилографи!»",
      en: "\"Look there—a snowy kalyna petal still caught on your buttonhole!\" our colleague smiles warmly under the morning vault. \"Sunset down along Kalyna Shore must have outshone every oscilloscope in the monastery yesterday!\""
    }
  };

  function buildPartnerMondayReply(pid, c1, c2, bg) {
    switch (pid) {
      case "valeria":
        return {
          speaker: "valeria",
          bg: bg,
          stage: stage3(
            S(c1, "Лукава посмішка", "Sly Grin", "😏"),
            S("valeria", "ШАЛЕНІЄ Й ЧЕРВОНІЄ", "Blushing Authority", "😳"),
            S(c2, "Стримує сміх", "Stifling Laughter", "🤭")
          ),
          text: L(
            "Валерія миттєво виструнчується, хоч зрадливий рум'янець заливає її вилиці аж до сріблястих кіс: «Це був плановий інспекційний обхід цивільного сектору з головним фізиком об'єкта! І якщо хтось у цьому дворі не візьметься за логарифмічні лінійки за тридцять секунд — випишу позачергове чергування!»",
            "Valeria stiffens to parade posture even as traitor crimson floods her cheekbones to her silver braids: \"That was a scheduled operational inspection of the civilian perimeter alongside Chief Physicist Bolbochan! And anyone in this courtyard not holding a slide rule within thirty seconds gets extra night watch!\""
          )
        };
      case "sofiya":
        return {
          speaker: "sofiya",
          bg: bg,
          stage: stage3(
            S(c1, "Добрий жарт", "Affectionate Tease", "✨"),
            S("sofiya", "Лагідний рум'янець", "Gentle Blush", "💗"),
            S(c2, "Тепла усмішка", "Warm Smile", "☕")
          ),
          text: L(
            "Софія лагідно поправляє окуляри тильною стороною долоні, не ховаючи тихої щасливої усмішки: «Після шести днів біля свинцевих екранів кожному серцю потрібна бодай година тиші й чистого неба... А за ранковий чай для зміни я вже подбала — чебрець заварюється в колбі».",
            "Sofiya gently adjusts her spectacles with the back of her wrist, not bothering to hide a quiet, radiant smile: \"After six days behind lead shielding, every human heart deserves an hour of peace and open sky... Besides, I already steeped wild thyme tea in the clean flask for morning shift.\""
          )
        };
      case "darya":
        return {
          speaker: "darya",
          bg: bg,
          stage: stage3(
            S(c1, "Підморгує", "Playful Wink", "😉"),
            S("darya", "Червона мов мак", "Flustered Powerhouse", "😳"),
            S(c2, "Хвацько вуса крутить", "Approving Chuckle", "😄")
          ),
          text: L(
            "Сержант Дар'я легко підхоплює однією рукою важкий ящик із трансформаторним залізом, але шаріється до самих кінчиків вух: «Я... я просто забезпечувала персональний супровід категорії \"А\"! І взагалі, Петре Миколайовичу, скажи їм, що ми поводилися цілком статутно!»",
            "Sergeant Darya effortlessly hoists an iron transformer crate under one arm while turning scarlet to the tips of her ears: \"I—I was strictly executing Category-A personal escort protocol! Tell them, Petro Mykolaiovych, everything proceeded strictly according to regulations!\""
          )
        };
      case "marta":
        return {
          speaker: "marta",
          bg: bg,
          stage: stage3(
            S(c1, "Іронічний погляд", "Wry Amusement", "😏"),
            S("marta", "Сяючі окуляри", "Sparkling Goggles", "⚡"),
            S(c2, "Лагідна мудрість", "Fatherly Twinkle", "😊")
          ),
          text: L(
            "Марта зсуває латунні окуляри на чоло й гордо підіймає підборіддя, хоча пальці щасливо тереблять ремінець блокнота: «Емпіричне польове спостереження довело, що в компанії доктора Болбочана мій коефіцієнт творчого натхнення зростає на сорок сім відсотків! Науковий факт!»",
            "Marta pushes her brass goggles up onto her forehead and lifts her chin proudly, though her fingers happily twist her notebook strap: \"Empirical field observation proves that in Doctor Bolbochan's company my theoretical inspiration coefficient rises by forty-seven percent! Pure physics!\""
          )
        };
      case "klava":
        return {
          speaker: "klava",
          bg: bg,
          stage: stage3(
            S(c1, "Суворий прищур", "Raised Eyebrow", "🤨"),
            S("klava", "Одеський шарм", "Odessa Panache", "💃"),
            S(c2, "Захоплено кліпає", "Admiring Blink", "😄")
          ),
          text: L(
            "Клава граційно спирається ліктем об кам'яну балюстраду й посилає мені лукавий погляд з-під пухнастих вій: «Заздрість, громадяни науковці, псує калібрування приладів! Коли пан головний фізик уміє тримати слово й підтримувати даму під лікоть, усій Одесі було б приємно подивитися!»",
            "Klava leans an elbow gracefully against the stone balustrade and shoots me a velvety sidelong wink: \"Envy ruins instrument calibration, citizen scientists! When our chief physicist knows how to keep witty company and offer a lady his arm, all Odessa would applaud!\""
          )
        };
      case "nino":
        return {
          speaker: "nino",
          bg: bg,
          stage: stage3(
            S(c1, "Схрестила руки", "Folded Arms", "😏"),
            S("nino", "Кахетинський вогник", "Kakhetian Glow", "🍷"),
            S(c2, "Щира радість", "Sunny Grin", "☀️")
          ),
          text: L(
            "Ніно весело крутить у пальцях гілочку сушеного базиліку й сяє темними очима: «У Тбілісі кажуть: неділя, прожита без гарної бесіди й теплого погляду, — це образа для самого сонця! А ми з Петром учора вшанували сонце на відмінно, правда ж?»",
            "Nino twirls a sprig of dried basil between her fingers, dark eyes dancing: \"In Tbilisi they say a Sunday spent without fine conversation and a warm glance is an insult to the sun itself! Petro and I paid proper tribute to the sunshine yesterday, didn't we?\""
          )
        };
      case "gena":
        return {
          speaker: "gena",
          bg: bg,
          stage: stage3(
            S(c1, "Підколює", "Teasing Grin", "⚡"),
            S("gena", "Вуха палають", "Burning Ears", "😳"),
            S(c2, "Дружній сміх", "Warm Chuckle", "☕")
          ),
          text: L(
            "Гена ледь не впускає коробку з крейдою, хапливо поправляє комірець і бурмоче, відвертаючи паруючі вуха: «Ми обговорювали крайові умови інтегрального рівняння! Просто... на свіжому повітрі формули сходяться значно чесніше. Дякую за вчорашній вечір, Петре Миколайовичу».",
            "Gena nearly drops his chalk box, tugs his collar straight, and mutters with flaming ears: \"We were debating boundary conditions on an integral equation! Formulas simply... converge much more honestly in fresh air. Thank you for yesterday evening, Petro Mykolaiovych.\""
          )
        };
      case "rajesh":
      default:
        return {
          speaker: "rajesh",
          bg: bg,
          stage: stage3(
            S(c1, "Тепла усмішка", "Gentle Smile", "✨"),
            S("rajesh", "Сонце Калькутти", "Radiant Warmth", "☀️"),
            S(c2, "Мудрий кивок", "Approving Nod", "📜")
          ),
          text: L(
            "Доктор Раджеш прикладає долоню до серця й відповідає такою відкритою, сонячною усмішкою, що навіть уральський вітер здається теплішим: «Рабіндранат Тагор писав, що дружба й близькість перетворюють чужину на дім. Учора цей край справді став мені рідним, друже Петре».",
            "Doctor Rajesh touches a palm over his heart and answers with a smile so open and sunlit that even the Ural breeze softens: \"Rabindranath Tagore wrote that true companionship turns exile into home. Yesterday this frozen ridge truly felt like home to me, my dear Petro.\""
          )
        };
    }
  }

  function buildMondayMorningFallback(wk, bg) {
    if (wk <= 1) {
      return [
        {
          speaker: "valeria",
          bg: bg,
          stage: stage3(
            S("klava", "Термос із цикорієм", "Chicory Thermos", "☕"),
            S("valeria", "Ранковий розклад", "Morning Roster", "📋"),
            S("cat", "Муркоче біля чобіт", "Purring by Boots", "🐾")
          ),
          text: L(
            "Під золотим жовтневим кленом у монастирському клуатрі майор Валерія звіряє табель першого робочого тижня з кишеньковим хронометром: «Увага всім секторам! Зміна біля циліндра \"Бімби-1\" починається рівно за п'ять хвилин — жодних запізнень і жодних сторонніх котів на пульті!»",
            "Beneath the golden October maple in the monastery cloister, Major Valeria checks the first week's shift roster against her pocket chronometer: \"Attention all sectors! The morning shift at the Bimba-1 cylinder commences in five minutes sharp—zero tardiness and zero unauthorized felines on the console!\""
          )
        },
        {
          speaker: "klava",
          bg: bg,
          stage: stage3(
            S("klava", "Підморгує Петру", "Winking at Petro", "😉"),
            S("valeria", "Суворий погляд", "Stern Gaze", "🤨"),
            S("cat", "Вусатий інспектор", "Whiskered Inspector", "🐱")
          ),
          text: L(
            "Клава незворушно наливає мені кухоль гарячого цикорію з фляги, доки кіт Шредінгер поважно треться рудим боком об мою халяву: «Не слухай громовиць, пане головний фізику, — Шредінгер уже затвердив твою перепустку муркотінням, а решта шарашки чекає твого слова».",
            "Klava calmly pours me a tin mug of steaming chicory from her flask while Comrade Schrodinger rubs his ginger flank decisively against my bootleg: \"Never mind the thunderbolts, Chief Physicist—Schrodinger already purr-stamped your clearance, and the whole sharashka is waiting on your lead.\""
          )
        }
      ];
    }

    const cycle = wk % 3;
    if (cycle === 1) {
      return [
        {
          speaker: "lev",
          bg: bg,
          stage: stage3(
            S("bubnov", "Рахівниця під пахвою", "Abacus Under Arm", "🧮"),
            S("lev", "Добрий ранок", "Gentle Morning Nod", "☕"),
            S("cat", "Теплий шарфик", "Knitted Scarf", "🐾")
          ),
          text: L(
            "На ранковій галереї професор Лев Бергер із вдячною усмішкою знімає капелюха, згадуючи тиху недільну партію за монастирським самоваром: «Дякую за вчорашній спокійний вечір і точні шахові етюди, Петре. У понеділок голова працює вдвічі ясніше, коли неділя минає серед друзів».",
            "Along the morning cloister gallery, Professor Lev Berger tips his hat with an appreciative twinkle, recalling Sunday's quiet samovar chess: \"Thank you for yesterday's peaceful evening and sharp endgame studies, Petro. A Monday mind works twice as clearly when Sunday was spent among friends.\""
          )
        },
        {
          speaker: "bubnov",
          bg: bg,
          stage: stage3(
            S("bubnov", "Бадьорий шепіт", "Cheerful Whisper", "🥒"),
            S("lev", "Спокійна мудрість", "Calm Wisdom", "😊"),
            S("ostap", "Записник під рукою", "Notebook Ready", "📜")
          ),
          text: L(
            "Семен «Балаганов» поправляє під пахвою дерев'яну рахівницю й тихо підсовує мені свіже яблуко зі складу: «А Остап Іванович із самого світанку вже підстриг олівці для всієї групи — тиждень обіцяє бути гарячим!»",
            "Semyon 'Balaganov' tucks his wooden abacus tighter under his arm and covertly slips a crisp storeroom apple into my palm: \"And Professor Ostap has had pencils sharpened for the whole group since dawn—this week promises plenty of sparks!\""
          )
        }
      ];
    }
    if (cycle === 2) {
      return [
        {
          speaker: "nino",
          bg: bg,
          stage: stage3(
            S("nino", "Теплі коржики", "Warm Flatbread", "🫓"),
            S("darya", "Ранкова розминка", "Morning Warm-Up", "💪"),
            S("rajesh", "Аромат кардамону", "Cardamom Steam", "☀️")
          ),
          text: L(
            "Біля входу до ізотопного корпусу Ніно роздає ще гарячі житні сухарики з кмином, доки Дар'я розминає плечі після ранкового кросу навколо мурів: «Їжте швидше, соколики, поки роса не зійшла й поки сержант Громова не записала всіх на присідання!»",
            "Outside the isotope wing doors, Nino hands out warm caraway rye crusts while Darya rolls her shoulders fresh off a perimeter jog: \"Eat up quickly, falcons, before the morning mist clears and Sergeant Gromova drafts the whole lab into squats!\""
          )
        },
        {
          speaker: "rajesh",
          bg: bg,
          stage: stage3(
            S("nino", "Веселий сміх", "Bright Laugh", "😄"),
            S("rajesh", "Пряний термос", "Spiced Thermos", "☕"),
            S("darya", "Добра усмішка", "Good-Natured Grin", "😊")
          ),
          text: L(
            "Доктор Раджеш доливає в мій підсклянник духмяного масала-чаю з імбиром: «Трохи калькуттського вогню для уральського понеділка, Петре! Куди сьогодні скеруєш нашу наукову думку?»",
            "Doctor Rajesh tops off my podstakannik glass with ginger-spiced masala chai: \"A splash of Calcutta warmth for a Ural Monday, Petro! Which sector gets your sharp eye first this week?\""
          )
        }
      ];
    }
    return [
      {
        speaker: "marta",
        bg: bg,
        stage: stage3(
          S("marta", "Креслення під пахвою", "Blueprints Rolled", "⚡"),
          S("gena", "Коробка крейди", "Chalk Box Ready", "📐"),
          S("sofiya", "Свіжі колби", "Clean Flasks", "🌿")
        ),
        text: L(
          "Під високими склепіннями ранкового двору Марта на ходу сперечається з Геною через фазовий зсув котушок, аж доки обидва не помічають мене біля сходів: «О! Докторе Болбочан, розсудіть нас на ранковій п'ятихвилинці — чи витримає срібний контур подвійний імпульс?»",
          "Beneath the high arches of the morning courtyard, Marta argues coil phase-shifts at full stride with Gena until both spot me by the steps: \"Aha! Doctor Bolbochan, settle this before morning bell—can the silver busbar take a double pulse?\""
        )
      },
      {
        speaker: "sofiya",
        bg: bg,
        stage: stage3(
          S("marta", "Чекає вердикту", "Eager for Verdict", "✨"),
          S("sofiya", "Спокійний усміх", "Serene Smile", "☕"),
          S("gena", "Поправляє комір", "Straightening Collar", "😳")
        ),
        text: L(
          "Софія з теплою усмішкою стає між ними, притримуючи лоток із чистими кварцовими пробірками: «Дайте Петрові бодай ковток ранкового повітря зробити, друзі — попереду цілий тиждень змін і вечірніх розмов».",
          "Sofiya steps gracefully between them holding a tray of clean quartz vials with a fond smile: \"Let Petro take at least one breath of morning air first, friends—we have a whole week of shifts and evening talks ahead.\""
        )
      }
    ];
  }

  function buildMondayAtmospherePulse(st, wk, bg) {
    if ((st.suspicion || 0) >= 55) {
      return {
        speaker: "taras",
        bg: bg,
        stage: stage3(
          S("taras", "Тихе попередження", "Low Warning", "👁️"),
          null,
          S("klava", "Пильний погляд", "Sharp Watch", "📻")
        ),
        text: L(
          "Біля арки прохідної старшина Чумак і Клава на мить стишують крок поруч зі мною. «Обережніше цього тижня, Петре Миколайовичу, — півголосом каже Тарас, нібито прикурюючи махорку. — Писарі особвідділу вночі двічі звіряли журнали перепусток. Тримай хвіст за вітром, а ми з хлопцями прикриємо тил».",
          "Near the gatehouse arch, Starshina Chumak and Klava match my stride for three quiet paces. \"Tread carefully this week, Petro Mykolaiovych,\" Taras murmurs while miming lighting his makhorka pipe. \"Special Section clerks audited the pass ledgers twice overnight. Keep your bearings clean—Klava and my lads have your back.\""
        )
      };
    }

    if (st.flags && st.flags.moleUnmasked) {
      return {
        speaker: "bubnov",
        bg: bg,
        stage: stage3(
          S("bubnov", "Розправлені плечі", "Unburdened Pride", "☕"),
          null,
          S("lev", "Батьківське тепло", "Fatherly Warmth", "😊")
        ),
        text: L(
          "На сонячному ґанку вільний від давнього страху Семен Бубнов бадьоро несе професорові Бергеру гарячий чай із скибочкою лимона: «Пийте на здоров'я, Леве Соломоновичу! Коли на душі немає чужого зашморгу, навіть ранковий туман пахне волею!» — і вдячно махає мені рукою.",
          "Out on the porch, freed from months of hidden dread, Semyon Bubnov cheerfully carries a steaming glass of lemon tea to Professor Berger: \"Drink up while it's hot, Lev Solomonovych! Once a man shakes off an informant's noose, even morning mist smells like liberty!\"—and waves warmly toward me."
        )
      };
    }

    const pulseIdx = wk % 4;
    if (pulseIdx === 1) {
      return {
        speaker: "sofiya",
        bg: bg,
        stage: stage3(
          S("valeria", "Стримана згода", "Reluctant Truce", "📋"),
          null,
          S("sofiya", "Тиха гідність", "Quiet Dignity", "🌿")
        ),
        text: L(
          "Трохи далі під колонадою Софія спокійно подає майору Валерії підписану відомість свинцевих фільтрів; Валерія мовчки киває й сама дописує до замовлення подвійну норму теплого молока для лаборантів нічної зміни.",
          "Further down the colonnade, Sofiya calmly hands Major Valeria a signed lead-filter requisition; without a word of bluster, Valeria countersigns it and adds double warm-milk rations for the night-shift technicians in her own red ink."
        )
      };
    }
    if (pulseIdx === 2) {
      return {
        speaker: "gena",
        bg: bg,
        stage: stage3(
          S("marta", "Іскри в очах", "Electric Grin", "⚡"),
          null,
          S("gena", "Впертий азарт", "Eager Focus", "📐")
        ),
        text: L(
          "Повз вікна першого поверху Марта й Гена вдвох тягнуть новий осцилограф: «Тільки не нахиляй катодну трубку, П'ятаков!» — «Сам знаю, Ліндман, я її всю ніч калібрував!» — у їхній перепалці вже звучить справжня цехова злагода.",
          "Beneath the ground-floor windows Marta and Gena carry a freshly wired oscilloscope together: \"Don't tilt the cathode neck, Pyatakov!\" — \"I know, Lindemann, I calibrated it till two in the morning!\"—their bickering humming with genuine lab camaraderie."
        )
      };
    }
    if (pulseIdx === 3) {
      return {
        speaker: "darya",
        bg: bg,
        stage: stage3(
          S("darya", "Надійне плече", "Steady Composure", "🛡️"),
          null,
          S("nino", "Жменька горіхів", "Walnut Share", "🌰")
        ),
        text: L(
          "Біля східної вежі Ніно нишком висипає жменю смажених волоських горіхів просто в кишеню шинелі сержанта Дар'ї; та бурчить про статут караульної служби, але кутики її губ теплішають.",
          "Beside the east bell tower, Nino slyly pours a handful of roasted walnuts straight into Sergeant Darya's greatcoat pocket; Darya mutters about guard-duty regulations, yet the corners of her mouth curve unmistakably upward."
        )
      };
    }
    return {
      speaker: "ostap",
      bg: bg,
      stage: stage3(
        S("rajesh", "Уважний слухач", "Thoughtful Listener", "☀️"),
        null,
        S("ostap", "Тихе слово", "Poetic Calm", "📖")
      ),
      text: L(
        "Під старими березами професор Остап і доктор Раджеш звіряють санскритські та давньоукраїнські корені слів «світло» і «воля», проводжаючи мене дружнім поглядом до дверей робочого корпусу.",
        "Under the old birches, Professor Ostap and Doctor Rajesh compare Sanskrit and Old Ukrainian roots for 'light' and 'freedom,' sending me an encouraging nod as the laboratory doors open for the week."
      )
    };
  }

  // Wrap week_weekday_hub.onEnter safely so lastEnsembleId resets cleanly each new Monday
  if (window.STORY_SCENES && window.STORY_SCENES.week_weekday_hub) {
    const origMondayEnter = window.STORY_SCENES.week_weekday_hub.onEnter;
    window.STORY_SCENES.week_weekday_hub.onEnter = function (st) {
      if (typeof origMondayEnter === "function") origMondayEnter(st);
      if (st && st.flags) {
        st.flags.lastEnsembleId = null;
      }
    };
  }

  window.weaveScene("week_weekday_hub", function (base, st) {
    const wk = st.week || 1;
    const bg = seasonalCloisterBg(wk);
    const normalizedBase = base.map(function (b) {
      return Object.assign(
        {
          speaker: b.speaker || "bolbochan",
          stage: b.stage || stage3(null, null, null)
        },
        b
      );
    });

    const extra = [];
    const pid = st.flags && st.flags.lastDatePartner;
    const vKey = st.flags && st.flags.lastDateVenue;
    const hadSundayDate =
      pid &&
      vKey &&
      PARTNER_GOSSIP_TRIOS[pid] &&
      st.flags.lastDateWeek === wk - 1;

    if (hadSundayDate) {
      const trio = PARTNER_GOSSIP_TRIOS[pid];
      const clue = VENUE_GOSSIP_CLUES[vKey] || VENUE_GOSSIP_CLUES.cafe;
      extra.push({
        speaker: trio.c1,
        bg: bg,
        protagMood: L("Ранкові жарти двору", "Cloister Morning Banter"),
        stage: stage3(
          S(trio.c1, "Гостре око", "Sharp-Eyed Tease", "👀"),
          S(pid, "Зненацька спіймано", "Caught Off-Guard", "✨"),
          S(trio.c2, "Зацікавлений усміх", "Amused Bystander", "😊")
        ),
        text: L(clue.uk, clue.en)
      });
      extra.push(buildPartnerMondayReply(pid, trio.c1, trio.c2, bg));
    } else {
      const fb = buildMondayMorningFallback(wk, bg);
      extra.push(fb[0], fb[1]);
    }

    extra.push(buildMondayAtmospherePulse(st, wk, bg));
    return normalizedBase.concat(extra);
  });

  // ===========================================================================
  // 2. 28 BESPOKE WEEKLY FRIDAY STOLOVAYA NO. 1 ENSEMBLE SCENES (WEEKS 1..28)
  // ===========================================================================
  function buildFridayStolovayaWeek(wk, st) {
    switch (wk) {
      case 1:
        return [
          {
            speaker: "nino",
            bg: "cafeteria",
            music: "comedy",
            protagMood: L("Перша п'ятниця в їдальні", "First Friday Supper"),
            stage: stage3(
              S("nino", "Флакон спецій", "Vial of Spices", "🌿"),
              S("ostap", "Перлова юшка", "Barley Soup", "🍲"),
              S("valeria", "Секундомір у руці", "Stopwatch Patrol", "⏱️")
            ),
            text: L(
              "Перший п'ятничний вечір у комбінатській «Столовій №1» зустрічає нас парою перлового супу й брязкотом алюмінієвих ложок. Поки майор Валерія з секундоміром міряє швидкість роздачі біля віконця, Ніно блискавично витрушує з лабораторної пробірки дрібку кахетинського хмелі-сунелі просто в миску професора Остапа: «Їжте, професоре, без коріандру перловка — це просто мокрий гравій!»",
              "Our very first Friday evening in Combine Stolovaya No. 1 greets us with clouds of pearl-barley steam and clattering aluminum spoons. While Major Valeria times the serving queue with her brass stopwatch, Nino deftly shakes a pinch of Kakhetian khmeli-suneli from a clean lab vial straight into Professor Ostap's bowl: \"Eat up, Professor—without coriander leaf, pearl barley is merely wet gravel!\""
            )
          },
          {
            speaker: "valeria",
            stage: stage3(
              S("nino", "Безневинні очі", "Angelic Innocence", "😇"),
              S("valeria", "Принюхується", "Suspicious Sniff", "🤨"),
              S("klava", "Спирається на тацю", "Leaning on Tray", "😏")
            ),
            text: L(
              "Валерія різко зупиняється між довгими дубовими столами й зводить брови, втягуючи носом раптовий аромат тбіліського базару: «Хто вніс незареєстровані органічні реагенти до харчоблоку?! Чому казенна перловка пахне пажитником і літнім садом?!»",
              "Valeria halts sharply between the long oak tables, nostrils flaring at the sudden aroma of a Tbilisi spice market: \"Who introduced unregistered organic reagents into the mess hall?! Why does state-issue barley broth smell of fenugreek and summer orchards?!\""
            )
          },
          {
            speaker: "klava",
            stage: stage3(
              S("klava", "Немигаючий шарм", "Deadpan Panache", "💃"),
              S("valeria", "Вагається", "Half-Convinced", "📋"),
              S("ostap", "Ховає усмішку", "Hiding a Smile", "☕")
            ),
            text: L(
              "Клава незворушно ставить перед кураторкою склянку яблучного узвару: «Це уральський лавровий лист осіннього збору, громадянко майор! Складська партія підвищеної духовитості — особисто приймала за накладною!»",
              "Klava smoothly sets a glass of dried-apple uzvar beside the Major's elbow: \"Autumn-harvest Ural bay leaf, Citizen Major! High-aroma quartermaster batch—I signed the manifest myself!\""
            )
          },
          {
            speaker: "ostap",
            stage: stage3(
              S("nino", "Сяє від гордості", "Beaming Pride", "✨"),
              S("ostap", "Теплий тост ложкою", "Quiet Gratitude", "🍲"),
              S("taras", "Ріже житній хліб", "Slicing Dark Rye", "🍞")
            ),
            text: L(
              "Коли Валерія, пирхнувши, рушає перевіряти титан з окропом, професор Остап куштує ложку й тихо каже старшині Чумакові: «Знаєш, Тарасе, доки в монастирській юшці живе щира дрібка сонячного півдня, нас тут ніяка казенщина не зламає».",
              "Once Valeria marches off to inspect the hot-water urn, Professor Ostap tastes a spoonful and murmurs to Starshina Chumak: \"You know, Taras, so long as a contraband pinch of southern sunshine survives inside monastery broth, no bureaucracy on earth will break our spirit.\""
            )
          },
          {
            speaker: "taras",
            stage: stage3(
              S("taras", "Підсовує окраєць", "Sliding Rye Crust", "🥖"),
              S("lev", "Лагідний кивок", "Gentle Nod", "😊"),
              S("cat", "Під столом чекає", "Waiting Under Table", "🐾")
            ),
            text: L(
              "Чумак посуває мені свіжий житній окраєць із сіллю, Лев Соломонович протирає окуляри на сусідній лаві, а під столом кіт Шредінгер делікатно торкається лапою мого чобота — наша уральська родина вперше вечеряє разом.",
              "Chumak slides a salted rye crust toward my tray, Lev Solomonovych polishes his spectacles across the bench, and underneath the table Comrade Schrodinger taps my boot with one polite paw—our unlikely Ural family sharing its first Friday supper together."
            )
          }
        ];

      case 2:
        return [
          {
            speaker: "gena",
            bg: "cafeteria",
            music: "comedy",
            protagMood: L("Термодинаміка за вечерею", "Suppertime Thermodynamics"),
            stage: stage3(
              S("gena", "Розмахує ложкою", "Brandishing Spoon", "🥄"),
              S("marta", "Креслить на серветці", "Napkin Equations", "⚡"),
              S("lev", "Спокійно п'є чай", "Sipping Quietly", "☕")
            ),
            text: L(
              "За третім столом «Столової №1» кипить запекла битва з солянок і гнутих алюмінієвих ложок. Гена гарячково стукає держаком по блюдцю: «Ти забуваєш конвективний теплообмін, Ліндман! Якщо ложка стоїть у склянці під кутом сорок п'ять градусів, ентропія чаю зростає повільніше!»",
              "Table Three of Stolovaya No. 1 has turned into a tactical battlefield of salt shakers and bent aluminum spoons. Gena taps his saucer fiercely: \"You are neglecting convective boundary layers, Lindemann! Tilt the spoon at forty-five degrees and the tea's thermal entropy decays slower!\""
            )
          },
          {
            speaker: "marta",
            stage: stage3(
              S("gena", "Насуплений", "Bristling", "😤"),
              S("marta", "Окуляри блищать", "Flashing Goggles", "⚡"),
              S("sofiya", "Несе глечик узвару", "Carrying Uzvar Jug", "🍎")
            ),
            text: L(
              "Марта фиркає й пересуває перечницю, мов високовольтний конденсатор: «Алюміній працює як радіаторне крило, П'ятаков! За три хвилини твій окріп охолоне до температури празького погреба — я можу довести це в тензорах просто на клейонці!»",
              "Marta scoffs and slides the pepper shaker forward like a high-voltage capacitor: \"Aluminum acts as a cooling fin, Pyatakov! Within three minutes your boiling tea drops to Prague cellar temperature—and I can prove it in tensors right on the oilcloth!\""
            )
          },
          {
            speaker: "lev",
            stage: stage3(
              S("gena", "Завмер із крейдою", "Frozen Mid-Proof", "😳"),
              S("lev", "Один рух цукром", "One Gentle Move", "😊"),
              S("marta", "Кліпає очима", "Blinking Fast", "✨")
            ),
            text: L(
              "Професор Лев Бергер не підводить голосу — лише лагідно посуває грудочку рафінаду на два сантиметри ліворуч між їхніми склянками: «Друзі мої, ви обоє загубили знак перед коефіцієнтом теплопровідності скла. А от якщо накрити склянку блюдцем — чай залишиться гарячим без жодної сварки».",
              "Professor Lev Berger never raises his voice—he merely nudges one lump of loaf sugar two centimeters left between their glasses: \"My dear young friends, you both dropped the minus sign before the glass conductivity term. Place the saucer over the rim, however, and the tea stays hot without bloodshed.\""
            )
          },
          {
            speaker: "sofiya",
            stage: stage3(
              S("sofiya", "Наливає узвар", "Pouring Uzvar", "☕"),
              S("lev", "Теплий усміх", "Fatherly Twinkle", "💛"),
              S("bubnov", "Записує премудрість", "Jotting Wisdom", "🧮")
            ),
            text: L(
              "Софія зі сміхом розливає всім рубіновий узвар із сушених груш, а Семен Бубнов шанобливо шепоче за моїм плечем: «Оце голова в Лева Соломоновича! Одним шматочком цукру двох фізиків помирив і ще й заварку зберіг!»",
              "Laughing softly, Sofiya pours ruby dried-pear uzvar around the table while Semyon Bubnov whispers reverently behind my shoulder: \"What a mind on Lev Solomonovych! Settled two fiery physicists and saved the tea leaves with a single cube of sugar!\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("gena", "Бурмоче вибачення", "Sheepish Grin", "😅"),
              S("lev", "Підморгує Петру", "Winking at Petro", "☕"),
              S("marta", "П'є гарячий узвар", "Sipping Happily", "✨")
            ),
            text: L(
              "Я цокаюся підсклянником із професором Бергером, спостерігаючи, як Марта й Гена вже мирно ділять один житній сухар над спільним аркушем поправок.",
              "I clink my silver podstakannik softly against Professor Berger's glass as Marta and Gena peacefully split a single rye biscuit over their corrected differential sheet."
            )
          }
        ];

      case 3:
        return [
          {
            speaker: "rajesh",
            bg: "cafeteria",
            music: "comedy",
            protagMood: L("Кулінарна дипломатія", "Spice Summit"),
            stage: stage3(
              S("rajesh", "Бенгальські прянощі", "Bengal Spice Tin", "🌶️"),
              S("darya", "Скептичний прищур", "Skeptical Squint", "💪"),
              S("taras", "Слоїк із хроном", "Horseradish Jar", "🫙")
            ),
            text: L(
              "Цієї п'ятниці над центральним столом «Столової №1» здіймається духмяний димок міжнародного обміну: доктор Раджеш відкриває маленьку бляшанку зі смаженим калькуттським кумином і пастою зеленого чилі, а старшина Чумак виставляє навпроти баночку бурякового полтавського хрону.",
              "This Friday a fragrant cloud of international diplomacy rises over the center table of Stolovaya No. 1: Doctor Rajesh opens a pocket tin of roasted Calcutta cumin and green-chili paste, while Starshina Chumak plants a jar of ruby Poltava beet horseradish squarely opposite."
            )
          },
          {
            speaker: "darya",
            stage: stage3(
              S("rajesh", "Шанобливе очікування", "Polite Suspense", "☀️"),
              S("darya", "Бере повну ложку", "Heaping Spoonful", "🔥"),
              S("nino", "Плескає в долоні", "Clapping Glee", "😄")
            ),
            text: L(
              "Сержант Дар'я гордо відсуває попередження Ніно: «Гвардійська розвідка від перцю не ховається!» — намащує добрячу ложку бенгальського чилі на житній окраєць, хвацько відкушує й завмирає з кам'яним обличчям, доки її щоки наливаються густим малиновим жаром.",
              "Sergeant Darya waves off Nino's warning—\"Guards reconnaissance never retreats from a pepper!\"—spreads a fearless spoonful of Bengal chili across dark rye, takes a heroic bite, and freezes stone-faced while her cheeks turn glowing crimson."
            )
          },
          {
            speaker: "taras",
            stage: stage3(
              S("darya", "Сльозинка гордості", "Unblinking Grit", "😳"),
              S("taras", "Регоче у вуса", "Mustache Laugh", "😂"),
              S("rajesh", "Куштує хрін", "Tasting Horseradish", "✨")
            ),
            text: L(
              "«Дихай носом, сержанте, не здавай позицій!» — добродушно гуде у вуса Чумак, а тим часом сам доктор Раджеш сміливо куштує полтавський хрін і захоплено розплющує очі, відчувши удар просто в перенісся!",
              "\"Breathe through the nose, Sergeant, hold the line!\" Chumak rumbles through his mustache, right as Doctor Rajesh bravely samples the Poltava horseradish and widens his eyes in delighted shock as the sinus lightning strikes!"
            )
          },
          {
            speaker: "rajesh",
            stage: stage3(
              S("nino", "Подає квас", "Passing Cold Kvass", "🍺"),
              S("rajesh", "Захват першовідкривача", "Scientific Awe", "🌶️"),
              S("darya", "Тисне руку Раджу", "Firm Handshake", "🤝")
            ),
            text: L(
              "«Велична сила природи! — сміється Раджеш, приймаючи від Ніно кухоль холодного хлібного квасу. — Бенгальський перець зігріває серце знизу вгору, а український хрін просвітлює розум одним блискавичним спалахом!»",
              "\"Magnificent force of nature!\" Rajesh laughs, accepting a wooden mug of cold bread kvass from Nino. \"Bengal chili warms the heart from the ribs upward, whereas Ukrainian horseradish illuminates the intellect in a single lightning bolt!\""
            )
          },
          {
            speaker: "nino",
            stage: stage3(
              S("nino", "Суддя дегустації", "Tasting Referee", "🍷"),
              S("darya", "Вже всміхається", "Grinning Warmly", "😊"),
              S("taras", "Нарізає сало", "Slicing Salo", "🥓")
            ),
            text: L(
              "Дар'я міцно тисне Раджешеві руку через стіл, Ніно оголошує бойову нічию дружби народів, і мені на тарілку лягає почесна скибка хліба з обома приправами одразу.",
              "Darya shakes Rajesh's hand solidly across the table, Nino declares an honorable tie between brotherly cuisines, and an honorary slice seasoned with both condiments lands squarely beside my tea glass."
            )
          }
        ];

      case 4:
        return [
          {
            speaker: "bubnov",
            bg: "cafeteria",
            music: "comedy",
            protagMood: L("Напередодні ревізії Зубова", "Eve of Zubov's Audit"),
            stage: stage3(
              S("bubnov", "Клацає кісточками", "Frantic Abacus", "🧮"),
              S("marta", "Неонова лампа", "Neon Indicator", "💡"),
              S("klava", "Банка огірків", "Pickle Jar", "🥒")
            ),
            text: L(
              "Напередодні недільного приїзду генерала-лейтенанта Зубова вся «Столова №1» гуде, мов штаб перед боєм. Семен «Балаганов» гарячково клацає рахівницею над мискою гречки: «Двадцять чотири метри мідної шини, сім таблиць і жодного атома завбільшки з гарбуз! Що ми йому покажемо, братці?!»",
              "With General-Lieutenant Zubov's October inspection looming at week's end, Stolovaya No. 1 buzzes like a frontline command tent. Semyon 'Balaganov' clicks his abacus frantically beside his buckwheat bowl: \"Twenty-four meters of copper busbar, seven charts, and still zero pumpkin-sized atoms! What on earth do we show him?!\""
            )
          },
          {
            speaker: "marta",
            stage: stage3(
              S("bubnov", "Витирає чоло", "Mopping Brow", "😅"),
              S("marta", "Хитрий план", "Gleeful Scheming", "⚡"),
              S("gena", "Дописує формулу", "Adding Harmonics", "📐")
            ),
            text: L(
              "Марта піднімає з-під фартуха блакитний тиратронний індикатор, а Гена швидко домальовує схему резонансу: «Покажемо йому таке гудіння індукційних котушок і таке черенковське сяйво, що пломби в генеральських зубах самі виведуть марш артилеристів!»",
              "Marta produces a glowing blue thyratron bulb from her apron pocket while Gena sketches a resonance bridge: \"We give him induction-coil harmonics and Cherenkov glow so crisp that the general's dental fillings hum the artillery march on command!\""
            )
          },
          {
            speaker: "klava",
            stage: stage3(
              S("klava", "Роздає огірки", "Passing Pickles", "🥒"),
              S("sofiya", "Спокійна впевненість", "Steady Calm", "☕"),
              S("ostap", "Іронічний усміх", "Dry Chuckle", "📜")
            ),
            text: L(
              "Клава виставляє на стіл трилітровий слоїк хрумких бочкових огірків для зміцнення нервів: «Спокійно, панове науковці! Генерали люблять гучний рапорт, блискучу мідь і впевнені вуса доповідача — а з цим у нашого Петра Миколайовича повний порядок».",
              "Klava plants a three-liter jar of crunchy barrel pickles mid-table to steady everyone's nerves: \"Easy now, citizen scholars! Artillery generals love booming reports, polished brass, and an unshakeable mustache at the podium—and our Petro Mykolaiovych leads the league in all three.\""
            )
          },
          {
            speaker: "valeria",
            stage: stage3(
              S("klava", "Невинний вигляд", "Innocent Blink", "😇"),
              S("valeria", "Вдає суворість", "Feigned Sternness", "📋"),
              S("lev", "Мудра усмішка", "Knowing Smile", "😊")
            ),
            text: L(
              "Майор Валерія проходить повз наш стіл і, не обертаючись, кидає впівголоса: «Зубов терпіти не може паперової води й обожнює точні балістичні метафори... І приберіть зі столу тиратрон, Ліндман, я його офіційно не бачила».",
              "Major Valeria strides past our bench and murmurs without turning her head: \"General Zubov despises bureaucratic waffle and adores crisp artillery metaphors... Also, put that thyratron back under the napkin, Lindemann; officially I never saw it.\""
            )
          },
          {
            speaker: "lev",
            stage: stage3(
              S("lev", "Підіймає склянку", "Raising Tea Glass", "☕"),
              S("sofiya", "Теплий погляд", "Encouraging Gaze", "✨"),
              S("bubnov", "Полегшено хукає", "Relieved Sigh", "🥒")
            ),
            text: L(
              "Лев Соломонович тихо підморгує мені над парою чаю: навіть сувора кураторка грає за нашу команду, коли на кону доля «Об'єкта-404».",
              "Lev Solomonovych winks quietly over his steaming tea glass: even our formidable overseer plays for the home team when Object-404's survival is on the line."
            )
          }
        ];

      case 5:
        return [
          {
            speaker: "darya",
            bg: "cafeteria",
            music: "comedy",
            protagMood: L("Шоколадний трофей листопада", "November Cocoa Trophy"),
            stage: stage3(
              S("darya", "Вартує какао-казан", "Guarding Cocoa Pot", "🍫"),
              S("gena", "Тягнеться з кухлем", "Reaching With Mug", "☕"),
              S("nino", "Святковий тост", "Tamada Poise", "✨")
            ),
            text: L(
              "Перша п'ятниця листопада пахне перемогою над генеральською комісією та справжнім гарячим какао з преміального пайка Зубова! Сержант Дар'я стоїть біля роздаткового баняка, мов скеля: «У чергу, аспіранте П'ятаков! Це вже твій третій черпак, залиш дівчатам із радіохімії!»",
              "The first Friday of November smells of surviving General Zubov's audit—and genuine hot cocoa brewed from his bonus ration! Sergeant Darya guards the steaming kettle like a fortress bastion: \"Back of the line, Aspirant Pyatakov! That's your third ladle—leave some for the radiochemistry girls!\""
            )
          },
          {
            speaker: "nino",
            stage: stage3(
              S("darya", "Пильна варта", "Watchful Guard", "🛡️"),
              S("nino", "Підіймає кухоль", "Raising Tin Mug", "🍫"),
              S("rajesh", "Додає корицю", "Dusting Cinnamon", "☀️")
            ),
            text: L(
              "Ніно вистрибує на нижню перекладину лави з емальованим кухлем у руці, а Раджеш урочисто трусить над парою щіпку меленої кориці: «Слухайте слово тамади! За людей, які вміють із холодного каміння й крейди зварити диво — і нікому не дати себе залякати!»",
              "Nino hops onto the lower bench rail holding her enameled mug aloft while Rajesh dusts cinnamon over the foam: \"Hear the tamada's toast! To people who brew miracles out of cold stone and chalk dust—and never let any general rattle their poise!\""
            )
          },
          {
            speaker: "marta",
            stage: stage3(
              S("marta", "Сьорбає какао", "Chocolate Mustache", "😋"),
              S("sofiya", "Простягає хустинку", "Offering Handkerchief", "💗"),
              S("gena", "Довольний усміх", "Contented Grin", "☕")
            ),
            text: L(
              "Марта так захоплено сьорбає густе какао, що над її верхньою губою залишається кумедна шоколадна смужка; Софія ніжно подає їй чисту хустинку, і навіть вічні суперниці на мить тепло сміються разом.",
              "Marta gulps her rich cocoa so enthusiastically that a comical chocolate mustache crowns her upper lip; Sofiya gently offers a clean linen handkerchief, and even our sharpest lab rivals share a burst of warm laughter."
            )
          },
          {
            speaker: "valeria",
            stage: stage3(
              S("valeria", "Поглядає на годинник", "Checking Pocket Watch", "⏱️"),
              S("lev", "Спокійна вдячність", "Quiet Appreciation", "😊"),
              S("klava", "Підливає добавку", "Topping Off Mugs", "🍫")
            ),
            text: L(
              "Біля дверей майор Валерія клацає кришкою годинника, дивлячись на перші морозні візерунки на шибках: «До вечірнього відбою... додається сім хвилин на завершення гарячого пайка. Але щоб жодної крихти на кресленнях!»",
              "By the doorway Major Valeria snaps her watch lid shut, glancing at November's first frost ferns creeping across the windowpanes: \"Evening lockup is extended by... seven minutes to finish hot rations. Not one crumb on the blueprints, however!\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("klava", "Несе кухоль Петру", "Bringing Petro's Mug", "😉"),
              S("lev", "Добрий погляд", "Warm Glance", "☕"),
              S("cat", "Лиже краплю какао", "Tasting Foam Drop", "🐾")
            ),
            text: L(
              "Клава ставить переді мною найгустіший кухоль какао, і поки листопадовий вітер виє за мурами, у нашій трапезній панує затишок великої спільної справи.",
              "Klava sets the thickest mug of cocoa before me, and while November wind rattles the monastery shutters outside, our refectory glows with hard-won solidarity."
            )
          }
        ];

      case 6:
        return [
          {
            speaker: "ostap",
            bg: "cafeteria",
            music: "tender",
            protagMood: L("Шосте листопада — Київ вільний!", "November 6 — Kyiv Liberated!"),
            stage: stage3(
              S("ostap", "Тремтячі пальці", "Trembling Joy", "🕯️"),
              S("sofiya", "Світлі сльози", "Shining Tears", "💛"),
              S("taras", "Зняв шапку", "Cap Over Heart", "🎖️")
            ),
            text: L(
              "Цієї п'ятниці після звістки про визволення Києва шостого листопада у «Столовій №1» стоїть особлива, трепетна тиша. Професор Остап розсипаною крупною сіллю виводить на темному дубі вигин Дніпра від Подолу до Лаври: «Вільний... Хлопці, дівчата — над Володимирською гіркою знову наше небо».",
              "This Friday, in the wake of November sixth's news that Kyiv has been liberated, a hushed and luminous stillness fills Stolovaya No. 1. With coarse salt on dark oak, Professor Ostap traces the bend of the Dnipro from Podil to the Lavra heights: \"Free... Lads, girls—our own sky stands open above Volodymyrska Hill once more.\""
            )
          },
          {
            speaker: "sofiya",
            stage: stage3(
              S("ostap", "Дивиться на карту з солі", "Gazing at Salt Map", "📜"),
              S("sofiya", "Стискає його плече", "Hand on His Shoulder", "💗"),
              S("taras", "Кладе житній хліб", "Sharing Dark Bread", "🍞")
            ),
            text: L(
              "Софія мовчки накриває долонею сухе плече старого поета, не витираючи світлої сльози на щоці, а старшина Чумак тихо кладе на край столу перед нами скибку чорного хліба з дрібкою солі — по-фронтовому, за живих і за полеглих на дніпровських кручах.",
              "Sofiya rests her palm wordlessly over the old poet's shoulder without wiping the bright tear on her cheek, while Starshina Chumak sets a thick slice of dark rye and salt before us in frontline tribute—for the living and for those who fell crossing the Dnipro bluffs."
            )
          },
          {
            speaker: "lev",
            stage: stage3(
              S("lev", "Тиха солідарність", "Deep Brotherhood", "🕯️"),
              S("rajesh", "Долоня біля серця", "Hand to Heart", "☀️"),
              S("klava", "Розливає гарячий чай", "Pouring Hot Tea", "☕")
            ),
            text: L(
              "Лев Соломонович знімає окуляри й неголосно звертається до мене: «Твій учитель Михайло Кравчук ходив тими каштановими алеями до політехнічного інституту, Петре. Поки його формули живі в твоїх руках — живий і той Київ, який вони хотіли стерти».",
              "Lev Solomonovych removes his spectacles and speaks softly across to me: \"Your mentor Mykhailo Kravchuk walked those chestnut avenues toward the Polytechnic Institute, Petro. So long as his equations live on in your hands, the Kyiv they tried to erase lives with them.\""
            )
          },
          {
            speaker: "rajesh",
            stage: stage3(
              S("lev", "Розуміючий кивок", "Solemn Nod", "😊"),
              S("rajesh", "Тепле слово друга", "Gentle Solidarity", "✨"),
              S("nino", "Ділить медовий корж", "Sharing Honey Cake", "🍯")
            ),
            text: L(
              "Доктор Раджеш і Ніно підсідають ближче до нашої лави; Ніно мовчки розламує свій бережений медовий коржик на вісім рівних частинок, а Раджеш тихо каже: «Коли одне древнє місто розправляє крила, тепліше стає всім берегам від Дніпра до Гангу».",
              "Doctor Rajesh and Nino slide closer along our bench; Nino quietly breaks her saved honey cake into eight equal shares while Rajesh murmurs: \"Whenever an ancient city spreads its wings again, every riverbank from the Dnipro to the Ganges grows warmer.\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("ostap", "Вдячний погляд", "Grateful Eyes", "🕯️"),
              S("sofiya", "Пліч-о-пліч", "Shoulder to Shoulder", "💛"),
              S("taras", "Міцний кивок", "Steadfast Nod", "🎖️")
            ),
            text: L(
              "Ми підіймаємо склянки міцного чаю без гучних промов — за каштани над Дніпром і за день, коли кожен за цим столом повернеться до свого порога вільним.",
              "We raise our glasses of dark tea without loud speeches—to the chestnuts above the Dnipro, and to the day everyone around this table walks home free."
            )
          }
        ];

      case 7:
        return [
          {
            speaker: "marta",
            bg: "cafeteria",
            music: "comedy",
            protagMood: L("Атом літію з пап'є-маше", "Papier-Mache Lithium Float"),
            stage: stage3(
              S("marta", "Дріт і клейстер", "Wire and Paste", "⚡"),
              S("gena", "Тримає орбіталь", "Holding Orbital Ring", "📐"),
              S("darya", "Гне залізний обруч", "Bending Iron Hoop", "💪")
            ),
            text: L(
              "Куток «Столової №1» перетворився на конструкторське бюро святкового параду: Дар'я голіруч вигинає сталевий обруч для макета «Пролетарського атома літію», а Марта з Геною сперечаються над мискою борошняного клейстеру, в який бік мають крутитися кулі з пап'є-маше!",
              "One corner of Stolovaya No. 1 has turned into a parade-float shipyard: Darya bends a heavy steel hoop barehanded for our 'Proletarian Lithium Atom' display while Marta and Gena argue over a bowl of flour paste about which direction the papier-mache electrons must spin!"
            )
          },
          {
            speaker: "gena",
            stage: stage3(
              S("marta", "Тицяє викруткою", "Pointing Screwdriver", "🔧"),
              S("gena", "Увесь у клейстері", "Paste on Nose", "😤"),
              S("bubnov", "Хапається за голову", "Clutching Bald Head", "🧮")
            ),
            text: L(
              "«Спін електрона — це квантове число, Ліндман, а не карусель у міському парку!» — кипить Гена з білою плямою клейстеру на щоці, поки Семен Бубнов стогне над накладною: «Людоньки, ви ж на одну орбіталь змотали весь мій річний ліміт в'язального дроту!»",
              "\"Electron spin is an intrinsic quantum number, Lindemann, not a park carousel!\" Gena fumes with a dab of flour paste on his cheek while Semyon Bubnov groans over his ledger: \"Good heavens, you wound my entire annual baling-wire quota onto a single orbital!\""
            )
          },
          {
            speaker: "klava",
            stage: stage3(
              S("klava", "Сувій кумачу", "Roll of Red Bunting", "🎀"),
              S("bubnov", "Махає рахівницею", "Waving Abacus", "😅"),
              S("darya", "Змикає каркас", "Locking Frame", "🔩")
            ),
            text: L(
              "Клава ефектно розгортає на сусідньому столі сувій червоного кумачу й підсовує Бубнову банку згущеного молока: «Не плач за дротом, Семене, я в міськраді виміняла два метри кумачу та срібну фольгу за лагодження їхнього репродуктора — макет сяятиме аж до вокзалу!»",
              "Klava unrolls a bolt of scarlet bunting across the neighboring bench and slides Bubnov a tin of condensed milk: \"Quit mourning the wire, Semyon—I swapped repairs on the town council loudspeaker for silver foil and two yards of bunting so our float outshines the railway station!\""
            )
          },
          {
            speaker: "darya",
            stage: stage3(
              S("darya", "Підіймає всю кулю", "Lifting Whole Frame", "💪"),
              S("marta", "Захоплено плескає", "Cheering", "✨"),
              S("nino", "Мастить хліб згущенкою", "Spreading Sweet Milk", "🥄")
            ),
            text: L(
              "Дар'я легко підіймає триметровий дротяний каркас однією рукою, щоб перевірити баланс, а Ніно тут-таки намащує всім ложку згущеного молока на сухарі — «за незламну міць уральської фізики!»",
              "Darya hoists the three-meter wire sphere one-handed to test its center of gravity while Nino promptly spreads condensed milk onto rusks for the whole crew—\"to the indestructible muscle of Ural physics!\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("gena", "Жує солодкий сухар", "Munching Sweet Rusk", "😊"),
              S("marta", "Прикручує зірку", "Wiring Foil Star", "⚡"),
              S("klava", "Задоволено мружиться", "Smug Grin", "😉")
            ),
            text: L(
              "Дивлячись на цей галасливий ярмарок талантів посеред їдальні, я розумію: навіть казенну повинність наша команда перетворює на спільну пригоду.",
              "Watching this exuberant carnival of talent fill the mess hall, I realize our crew can turn even a mandatory parade quota into a shared caper."
            )
          }
        ];

      case 8:
        return [
          {
            speaker: "taras",
            bg: "cafeteria",
            music: "comedy",
            protagMood: L("Вечір перед великим парадом", "Parade Eve Polish"),
            stage: stage3(
              S("taras", "Натирає пряжку", "Polishing Buckle", "🎖️"),
              S("nino", "Пришиває зірки", "Stitching Foil Stars", "🪡"),
              S("sofiya", "Прасує стрічки", "Smoothing Ribbons", "✨")
            ),
            text: L(
              "Останній п'ятничний вечір листопада гуде передсвятковою метушнею: завтра великий парад на центральній площі Зарічного-404. За кутовим столом старшина Чумак пастою натирає латунні пряжки для своїх хлопців із 312-го батальйону, а Ніно й Софія обшивають срібною фольгою кулі Мартиного макета.",
              "The final Friday evening of November hums with pre-parade bustle ahead of tomorrow's march on Zarechny-404's Town Square. At the corner table Starshina Chumak buffs brass belt buckles to a mirror shine for his 312th Battalion lads while Nino and Sofiya stitch silver foil stars onto Marta's orbital spheres."
            )
          },
          {
            speaker: "sofiya",
            stage: stage3(
              S("sofiya", "Поправляє комір Гені", "Fixing Gena's Collar", "💗"),
              S("gena", "Червоніє й терпить", "Blushing Patiently", "😳"),
              S("ostap", "Перевіряє гасло", "Checking Banner Text", "📜")
            ),
            text: L(
              "«Стій рівно, Геночко, не крутися, — лагідно сміється Софія, пришиваючи відірваний ґудзик на його вихідній куртці. — Завтра на тебе дивитиметься все місто, не годиться фізикові-теоретику крокувати з розстібнутим коміром».",
              "\"Hold still a second, Gena, quit squirming,\" Sofiya laughs softly, sewing a loose button tight on his dress jacket. \"Half the town will be watching tomorrow—a theoretical physicist cannot march down Main Street with a flapping collar.\""
            )
          },
          {
            speaker: "valeria",
            stage: stage3(
              S("marta", "Ховає бенгальські вогні", "Hiding Sparklers", "🎇"),
              S("valeria", "Грізне попередження", "Commanding Glare", "📋"),
              S("darya", "Честь по-гвардійськи", "Crisp Salute", "🛡️")
            ),
            text: L(
              "До зали входить майор Валерія в бездоганно відпрасованій шинелі й зупиняється біля нашого стола: «Попереджаю востаннє, Болбочан і Ліндман! Якщо ваш дротяний атом літію завтра пустить іскри біля трибуни міськвиконкому — назад до монастиря бігтимете підтюпцем!»",
              "Major Valeria sweeps in wearing an immaculately pressed greatcoat and halts beside our table: \"Final warning, Bolbochan and Lindemann! If your wire lithium atom throws sparks anywhere near the town council reviewing stand tomorrow, you are double-timing all the way back to the monastery!\""
            )
          },
          {
            speaker: "marta",
            stage: stage3(
              S("marta", "Ангельська посмішка", "Angelic Grin", "😇"),
              S("valeria", "Ледь помітний усміх", "Faint Smile", "😏"),
              S("rajesh", "Несе гарячий чай", "Serving Spiced Tea", "☕")
            ),
            text: L(
              "Марта ховає за спину в'язку магнієвих бенгальських свічок і сяє невинністю: «Суто безпечна холодна люмінесценція, громадянко майор! Навіть кошеня не злякається!» — і Валерія, ледь стримавши тінь усмішки, бажає всім доброї ночі.",
              "Marta slips a bundle of magnesium sparklers behind her back and beams pure innocence: \"Strictly low-voltage cold luminescence, Citizen Major! Wouldn't startle a kitten!\"—and Valeria, barely hiding the ghost of a smile, wishes the hall goodnight."
            )
          },
          {
            speaker: "taras",
            stage: stage3(
              S("taras", "Підморгує Петру", "Winking at Petro", "🎖️"),
              S("ostap", "Теплий настрій", "Warm Spirits", "😊"),
              S("rajesh", "Підіймає підсклянник", "Toasting Gently", "☀️")
            ),
            text: L(
              "«Нічого, Петре Миколайовичу, — тихо каже Чумак, наливаючи чаю з титана, — завтра пройдемо площею так достойно, щоб усі бачили: тут живуть люди з високо піднятою головою».",
              "\"Never fret, Petro Mykolaiovych,\" Chumak remarks quietly as he pours from the tea urn. \"Tomorrow we walk across that square with heads held high enough for the whole town to remember what dignity looks like.\""
            )
          }
        ];

      case 9:
        return [
          {
            speaker: "klava",
            bg: "cafeteria",
            music: "comedy",
            protagMood: L("Кіт у коробці з Піттсбурга", "Cat in the Pittsburgh Box"),
            stage: stage3(
              S("klava", "Розкладає галети", "Sharing Crackers", "📦"),
              S("cat", "Трон у картонці", "Cardboard Throne", "🐱"),
              S("sofiya", "Вовняні рукавиці", "Hand-Knit Mittens", "🧤")
            ),
            text: L(
              "Перша груднева п'ятниця у «Столовій №1» зігріта луною американської посилки ленд-лізу від родини Джона та Марини Ковальських із Піттсбурга! На столі лежать пшеничні галети й шматочки темного шоколаду, а порожню картонну коробку з-під консервації урочисто окупував кіт Шредінгер.",
              "The first Friday of December in Stolovaya No. 1 glows with the aftermath of our American Lend-Lease parcel from John and Maryna Kowalski of Pittsburgh! Wheat crackers and squares of dark chocolate circle the table, while Comrade Schrodinger has claimed the empty cardboard shipping carton as his sovereign throne."
            )
          },
          {
            speaker: "cat",
            stage: stage3(
              S("gena", "Дивується коту", "Baffled by Cat", "😄"),
              S("cat", "Гучне муркотіння", "Regal Purring", "🐾"),
              S("marta", "Заміряє коробку", "Measuring Carton", "📏")
            ),
            text: L(
              "Шредінгер згорнувся в тісній піттсбурзькій картонці так щільно, що назовні стирчать лише руді вуха й плетений шарфик, і задоволено муркоче на всю залу: «Мр-р-няу!» — ігноруючи м'яку подушку біля батареї.",
              "Schrodinger has wedged himself so blissfully inside the snug Pittsburgh carton that only ginger ears and his knitted scarf poke above the flaps, letting out a resonant \"Mrr-meow!\" while completely ignoring his plush radiator cushion."
            )
          },
          {
            speaker: "lev",
            stage: stage3(
              S("lev", "Жартівлива теорія", "Playful Theorem", "😊"),
              S("cat", "Мружить зелені очі", "Blinking Emerald Eyes", "🐱"),
              S("rajesh", "Щирий сміх", "Hearty Laugh", "☀️")
            ),
            text: L(
              "Професор Бергер поправляє окуляри й серйозно констатує: «Фундаментальний закон квантової котячої механіки, друзі: незалежно від країни походження коробки, хвильова функція кота неминуче колапсує всередину картону!»",
              "Professor Berger adjusts his spectacles and announces gravely: \"A universal constant of quantum feline mechanics, colleagues: regardless of which continent manufactured the box, a cat's wave function inevitably collapses straight into cardboard!\""
            )
          },
          {
            speaker: "sofiya",
            stage: stage3(
              S("sofiya", "Гладить пряжу", "Touching Warm Wool", "💛"),
              S("ostap", "Тепла задума", "Quiet Reflection", "📜"),
              S("taras", "Ділить тушонку", "Sharing Tushonka", "🥫")
            ),
            text: L(
              "Софія дбайливо торкається кремової вовняної рукавиці, сплетеної вручну за океаном, а професор Остап тихо каже: «Десь над річкою Мононгахілою сталевар Джон і пані Марина зараз сідають до ранкової кави — нехай їм легко гикнеться від нашої уральської подяки».",
              "Sofiya gently touches the cream-wool mitten hand-knitted across the ocean while Professor Ostap murmurs: \"Somewhere beside the Monongahela River, steelworker John and Maryna are sitting down to morning coffee right now—may our gratitude from the Urals reach their hearth.\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("klava", "Підсовує шоколад", "Sliding Chocolate", "🍫"),
              S("cat", "Лапа з коробки", "Paw From Carton", "🐾"),
              S("sofiya", "Лагідний погляд", "Warm Glance", "✨")
            ),
            text: L(
              "Клава ділить останню часточку гіркого шоколаду порівну на всіх, і ця маленька звістка людської доброти через полярні конвої гріє сильніше за чавунні батареї.",
              "Klava divides the last square of bittersweet chocolate evenly around the bench, and that small message of human kindness carried across polar seas warms the hall deeper than cast-iron radiators."
            )
          }
        ];

      case 10:
        return [
          {
            speaker: "lev",
            bg: "cafeteria",
            music: "lab",
            protagMood: L("Шифр Кравчука на серветках", "Kravchuk's Napkin Cipher"),
            stage: stage3(
              S("lev", "Олівець і серветка", "Pencil and Napkin", "📐"),
              S("sofiya", "Перевіряє матрицю", "Checking Matrix", "🔑"),
              S("darya", "Затуляє двері", "Blocking Sightline", "🛡️")
            ),
            text: L(
              "За двома зсунутими столами «Столової №1» під виглядом п'ятничних кросвордів триває тонка робота над нашим київським фазовим ключем академіка Кравчука. Лев Соломонович тихо передає паперову серветку Софії, а сержант Дар'я ніби випадково стає спиною в дверному прорізі, закриваючи огляд коридорному вартовому.",
              "Across two pushed-together tables in Stolovaya No. 1, disguised as Friday evening crossword grids, delicate work proceeds on our Kyiv Phase-Key built from Academician Kravchuk's polynomials. Lev Solomonovych slides a paper napkin quietly to Sofiya while Sergeant Darya casually parks her broad shoulders in the doorway sightline."
            )
          },
          {
            speaker: "marta",
            stage: stage3(
              S("marta", "Дописує власне число", "Writing Eigenvalue", "⚡"),
              S("gena", "Перевіряє збіжність", "Verifying Convergence", "✏️"),
              S("rajesh", "Симетрія Бозе", "Bose Symmetry", "☀️")
            ),
            text: L(
              "Марта вписує третій рядок резонансних частот під виглядом рецепта празького штруделя, Гена миттєво перевіряє збіжність у стовпчик без жодної похибки, а доктор Раджеш додає статистичну поправку Бозе на звороті чайної етикетки.",
              "Marta masks the third row of resonance frequencies as a Prague strudel recipe, Gena verifies column convergence in his head without a single slip, and Doctor Rajesh appends a Bose-statistics correction along the back of a tea wrapper."
            )
          },
          {
            speaker: "gena",
            stage: stage3(
              S("lev", "Схвальний кивок", "Approving Nod", "😊"),
              S("gena", "Тиха гордість", "Quiet Pride", "📐"),
              S("marta", "Поважний погляд", "Respectful Glance", "✨")
            ),
            text: L(
              "«Сходиться до сьомого знака, Леве Соломоновичу, — вже без колишньої хвалькуватості, тихо й зосереджено шепоче Гена. — Жоден московський ревізор не запустить установку без вашого з Болбочаном поліноміального замка».",
              "\"Converges to the seventh decimal place, Lev Solomonovych,\" Gena whispers with focused humility instead of his old bravado. \"Not a single Moscow inspector could ever trigger the core without your and Bolbochan's polynomial lock.\""
            )
          },
          {
            speaker: "sofiya",
            stage: stage3(
              S("sofiya", "Ховає аркуш у футляр", "Tucking Sheet Safe", "🔑"),
              S("darya", "Тихий кашель-сигнал", "Quiet Signal Cough", "🛡️"),
              S("lev", "Спокійно п'є чай", "Sipping Calmly", "☕")
            ),
            text: L(
              "Дар'я легенько покашлює біля порога — і за мить до появи чергового офіцера Софія ховає зведену формулу у футляр для окулярів, а на столі залишаються тільки шашки з хлібних скоринок і паруючий чай.",
              "Darya gives one soft signal cough by the threshold—and half a second before the duty officer strolls past, Sofiya slips the master proof into her spectacle case, leaving only bread-crust checkers and steaming tea in view."
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("lev", "Тепла довіра", "Steady Trust", "💛"),
              S("rajesh", "Мовчазний салют чаєм", "Silent Tea Salute", "☕"),
              S("sofiya", "Спокійний усміх", "Serene Smile", "✨")
            ),
            text: L(
              "П'ять різних шкіл — Київ, Харків, Прага, Калькутта і стара академічна совість Бергера — щойно замкнули спільний щит навколо нашої «Бімби-1».",
              "Five distinct traditions—Kyiv, Kharkiv, Prague, Calcutta, and Berger's unbending scientific conscience—have just locked a shared shield around Bimba-1."
            )
          }
        ];

      case 11:
        return [
          {
            speaker: "darya",
            bg: "cafeteria",
            music: "comedy",
            protagMood: L("Медове перемир'я грудня", "December Honey Truce"),
            stage: stage3(
              S("darya", "Підсовує слоїк меду", "Sliding Honey Jar", "🍯"),
              S("nino", "Здивовано кліпає", "Surprised Blink", "😮"),
              S("klava", "Хитро спостерігає", "Watching Slyly", "😏")
            ),
            text: L(
              "Середина грудня за вікнами тріщить тридцятиградусним морозом, але за столом охорони й хіміків раптом розквітає диво. Сержант Дар'я, не дивлячись у бік Ніно, мовчки посуває до її таці нерозпечатану баночку гречаного уральського меду зі свого гвардійського пайка: «Візьми. У тебе вчора в лабораторії голос хрипів».",
              "Mid-December frost cracks at thirty below outside, yet an unexpected thaw blooms between security and radiochemistry. Without looking directly at Nino, Sergeant Darya slides an unopened ration jar of dark Ural buckwheat honey across to her tray: \"Take it. Your voice sounded hoarse in the lab yesterday.\""
            )
          },
          {
            speaker: "nino",
            stage: stage3(
              S("darya", "Дивиться в стелю", "Staring at Ceiling", "😳"),
              S("nino", "Розчулений усміх", "Touched Warmth", "💗"),
              S("sofiya", "Перебирає пшеницю", "Sorting Wheatberries", "🌾")
            ),
            text: L(
              "Ніно кліпає великими темними очима, а тоді мовчки перекладає на тарілку Дар'ї два ще теплі пиріжки з меленими горіхами й родзинками: «Тільки не кажи, сержанте, що це порушення дисципліни — у Кахетії гостинність вища за всі статути!»",
              "Nino blinks wide dark eyes, then wordlessly sets two still-warm walnut-and-raisin pastries onto Darya's plate: \"Don't dare call it a breach of discipline, Sergeant—in Kakheti, hospitality outranks every field manual!\""
            )
          },
          {
            speaker: "ostap",
            stage: stage3(
              S("ostap", "Вузлик із маком", "Poppy-Seed Bundle", "📜"),
              S("sofiya", "Розуміючий шепіт", "Knowing Whisper", "🕯️"),
              S("bubnov", "Мішечок родзинок", "Pouch of Raisins", "✨")
            ),
            text: L(
              "На іншому кінці лави професор Остап, Софія та Семен Бубнов тихо переглядаються над маленьким полотняним вузликом чистої пшениці й маку: «Ще тиждень-другий, друзі, — шепоче Остап, — і буде в нас справжня кутя, як удома під образами».",
              "At the far end of the bench Professor Ostap, Sofiya, and Semyon Bubnov exchange a quiet glance over a small linen pouch of clean wheatberries and poppy seeds: \"Another week or two, friends,\" Ostap whispers, \"and we shall have true Christmas kutia just like home.\""
            )
          },
          {
            speaker: "klava",
            stage: stage3(
              S("klava", "Обмінює свічки", "Securing Beeswax", "🕯️"),
              S("bubnov", "Ховає вузлик", "Guarding Pouch", "🧮"),
              S("taras", "Киває з-за самовара", "Nodding by Samovar", "☕")
            ),
            text: L(
              "Клава лукаво торкається пальцем носа: «А воскові свічки й сушені вишні для узвару залиште на начальника постачання — у пасічника за річкою ще знайдуться запаси для добрих людей».",
              "Klava taps the side of her nose with a wink: \"Leave beeswax candles and dried sour cherries for the uzvar to your quartermaster—the old beekeeper across the river still keeps secret stock for decent folk.\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("darya", "Куштує пиріжок", "Tasting Walnut Bun", "😊"),
              S("nino", "Чай із медом", "Honeyed Tea", "🍯"),
              S("sofiya", "Тепле очікування", "Quiet Anticipation", "✨")
            ),
            text: L(
              "Дар'я з апетитом куштує горіховий пиріжок Ніно, а по залі вже нечутно витає передчуття зимових свят.",
              "Darya takes an appreciative bite of Nino's walnut pastry as the quiet promise of winter holidays settles softly across the dining hall."
            )
          }
        ];

      case 12:
        return [
          {
            speaker: "klava",
            bg: "cafeteria",
            music: "carol",
            protagMood: L("Запах мандаринів і Щедрика", "Tangerines and Shchedryk"),
            stage: stage3(
              S("klava", "Шкірка мандарина", "Tangerine Peel", "🍊"),
              S("ostap", "Тихо мугикає", "Humming Softly", "🎶"),
              S("sofiya", "Вишита серветка", "Stitched Napkin", "🕯️")
            ),
            text: L(
              "Остання п'ятниця грудня тоне за вікнами в білій уральській завірюсі, проте біля самовара «Столової №1» раптом розливається неймовірний південний аромат — Клава нишком кидає на гарячу конфорку свіжу шкірку контрабандного абхазького мандарина!",
              "The final Friday of December disappears behind a roaring Ural snowstorm outside, yet around the samovar of Stolovaya No. 1 an unmistakable southern fragrance blooms—Klava slyly drops a fresh peel of contraband Abkhazian tangerine onto the hot brass crown!"
            )
          },
          {
            speaker: "ostap",
            stage: stage3(
              S("ostap", "Чотири ноти Леонтовича", "Four Notes of Shchedryk", "🎶"),
              S("sofiya", "Підхоплює півголосом", "Soft Harmony", "💛"),
              S("rajesh", "Зачаровано слухає", "Spellbound Smile", "✨")
            ),
            text: L(
              "Під дзвін ложок і завивання хуртовини професор Остап ледь чутно наспівує чотири безсмертні ноти Леонтовичевого «Щедрика»; Софія тихо підхоплює другим голосом, а доктор Раджеш заплющує очі, вслухаючись у кришталевий ритм колядки.",
              "Beneath the clink of tea spoons and howling wind, Professor Ostap hums the four immortal notes of Leontovych's Shchedryk; Sofiya joins in soft alto harmony while Doctor Rajesh closes his eyes, absorbed in the crystalline cadence of the carol."
            )
          },
          {
            speaker: "gena",
            stage: stage3(
              S("marta", "Паперова сніжинка", "Paper Snowflake", "❄️"),
              S("gena", "Вішає на лампу", "Hanging Cutout", "✨"),
              S("lev", "Тепла задума", "Warm Nostalgia", "😊")
            ),
            text: L(
              "Марта вирізає з міліметрівки мереживну восьмикутну зірку, Гена підсаджує її причепити прикрасу до абажура над нашим столом, а Лев Соломонович тихо шепоче: «Світло завжди перемагає найдовшу ніч року, діти мої».",
              "Marta snips an intricate eight-pointed star out of graph paper, Gena steadies her elbow to hang it from the lampshade above our bench, and Lev Solomonovych murmurs fondly: \"Light always outlasts the longest night of the year, my children.\""
            )
          },
          {
            speaker: "valeria",
            stage: stage3(
              S("klava", "Часточка цитруса", "Citrus Segment", "🍊"),
              S("valeria", "Завмирає біля вікна", "Pausing by Frost", "❄️"),
              S("cat", "Грається зі стрічкою", "Batting Ribbon", "🐾")
            ),
            text: L(
              "Майор Валерія зупиняється біля замерзлого вікна, помічає паперову зірку й маленьку часточку мандарина, яку Клава мовчки залишила на краю її підноса, — і вперше за всю зиму виходить із зали без жодного зауваження.",
              "Major Valeria pauses beside the frosted windowpane, notices both the graph-paper star and a single tangerine segment Klava left discreetly on her tray corner—and for the first time all winter walks out without issuing one word of reprimand."
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("sofiya", "Теплий вогник в очах", "Candlelight Gaze", "🕯️"),
              S("ostap", "Святковий спокій", "Peaceful Heart", "📜"),
              S("klava", "Підморгує друзям", "Warm Wink", "🍊")
            ),
            text: L(
              "Попереду Новий рік і перша вечірня зоря Святого Вечора — і в цій засніженій фортеці ми зустрінемо їх пліч-о-пліч.",
              "Ahead lie New Year's Eve and the first evening star of Ukrainian Christmas Eve—and inside this snowbound fortress we will greet them side by side."
            )
          }
        ];

      case 13:
        return [
          {
            speaker: "klava",
            bg: "cafeteria",
            music: "jazz",
            protagMood: L("Січневий свінг на казанку", "January Kettle Swing"),
            stage: stage3(
              S("klava", "Вистукує свінг", "Tapping Swing Beat", "🎷"),
              S("gena", "Збивається з такту", "Clapping Off-Beat", "😅"),
              S("rajesh", "Ритм табли", "Tabla Finger-Count", "🎶")
            ),
            text: L(
              "Перша п'ятниця січня тисяча дев'ятсот сорок четвертого року пульсує відлунням нічних короткохвильових ефірів: Клава двома чайними ложками віртуозно вистукує синкопи свінгу на перевернутому казанку, а Гена відчайдушно намагається плескати в долоні на слабку долю!",
              "The first Friday of January 1944 pulses with echoes of late-night shortwave broadcasts: using two teaspoons on an overturned kettle, Klava drums crisp swing syncopation while Gena hopelessly tries to clap on the backbeat!"
            )
          },
          {
            speaker: "rajesh",
            stage: stage3(
              S("klava", "Сміється з Гени", "Laughing Warmly", "💃"),
              S("rajesh", "Рахує пальцями", "Counting Tala", "☀️"),
              S("gena", "Ловить ритм!", "Catching the Groove!", "✨")
            ),
            text: L(
              "«Не воюй із паузою, Гено, подружися з нею! — сміється доктор Раджеш, вибиваючи долонями по дубовій стільниці бенгальський ритм табли. — Раз-і-два, тик-та-дім! Джаз і класична раґа дихають однаково вільно!»",
              "\"Don't fight the rest, Gena—befriend it!\" Doctor Rajesh laughs, tapping a supple Bengali tabla cadence across the oak tabletop. \"One-and-two, dha-dhin-dha! Swing jazz and classical raga breathe the exact same freedom!\""
            )
          },
          {
            speaker: "marta",
            stage: stage3(
              S("marta", "Слухає склепіння", "Testing Dome Echo", "⚡"),
              S("nino", "Кружляє з тацею", "Twirling With Tray", "💃"),
              S("darya", "Тупотить у такт", "Boot Tapping Beat", "🥾")
            ),
            text: L(
              "Ніно підхоплює ритм, граційно розвертаючись із тацею компоту між лавами, Марта захоплено заміряє акустичний резонанс монастирського склепіння, і навіть чобіт сержанта Дар'ї під столом чітко відбиває свінговий такт.",
              "Nino catches the groove, spinning gracefully down the aisle with a tray of compote glasses while Marta clocks the acoustic bounce of the refectory vault—and under the bench even Sergeant Darya's heavy boot taps clean swing time."
            )
          },
          {
            speaker: "ostap",
            stage: stage3(
              S("ostap", "Усмішка мудреця", "Poet's Grin", "📜"),
              S("lev", "Диригує ложкою", "Conducting Gently", "☕"),
              S("sofiya", "Сяючі очі", "Bright Eyes", "💗")
            ),
            text: L(
              "Лев Соломонович легенько диригує чайною ложечкою, а професор Остап нахиляється до мене: «Бачиш, Петре, варто людям один раз почути живу музику крізь глушилки — і жоден мур уже не втримає весни в їхніх грудях».",
              "Lev Solomonovych conducts softly with his teaspoon as Professor Ostap leans toward me: \"You see, Petro—once people hear unscripted music cut through the jammers, no stone wall on earth can lock winter inside their chests.\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("klava", "Фінальний акорд", "Final Rimshot", "🎷"),
              S("rajesh", "Аплодує Гені", "Applauding Gena", "☀️"),
              S("gena", "Сяє від радості", "Beaming Triumph", "😄")
            ),
            text: L(
              "Гена нарешті бездоганно влучає у фінальну синкопу, і весь наш стіл вибухає теплим сміхом перед суботнім вихідним.",
              "Gena nails the final syncopated clap right on the dime, and our whole bench erupts into warm laughter heading into Saturday."
            )
          }
        ];

      case 14:
        return [
          {
            speaker: "bubnov",
            bg: "cafeteria",
            music: "noir",
            protagMood: L("Звістка про московський поїзд", "News of Moscow's Train"),
            stage: stage3(
              S("bubnov", "Блідий із телеграмою", "Pale With Rumor", "📄"),
              S("gena", "Стискає кулаки", "Clenched Fists", "😠"),
              S("lev", "Абсолютний спокій", "Unflappable Calm", "☕")
            ),
            text: L(
              "Друга п'ятниця січня приносить у «Столову №1» крижаний протяг зі станції: Семен Бубнов озирається на двері й пошепки повідомляє, що з Москви вже виїхав спецвагон ревізійної комісії академіка Аркадія Крутова.",
              "The second Friday of January carries an icy draft from the rail spur into Stolovaya No. 1: glancing toward the doors, Semyon Bubnov whispers that Academician Arkady Krutov's Special Audit saloon car has officially departed Moscow."
            )
          },
          {
            speaker: "gena",
            stage: stage3(
              S("bubnov", "Нервово кліпає", "Nervous Blink", "🧮"),
              S("gena", "Кипить обуренням", "Indignant Fire", "🔥"),
              S("lev", "Лагідно кладе руку", "Steadying Hand", "😊")
            ),
            text: L(
              "Гена блідне від гніву, стискаючи край столу: «Крутов же чотири роки тому завалив обрання Лева Соломоновича до Академії наук доносами й підкилимними інтригами! А тепер їде сюди привласнити розрахунки \"Бімби-1\"?!»",
              "Gena goes pale with indignation, gripping the bench edge: \"Four years ago Krutov blackballed Lev Solomonovych from the Academy with whispered denunciations! Now he rides east to hijack our Bimba-1 calculations?!\""
            )
          },
          {
            speaker: "lev",
            stage: stage3(
              S("gena", "Слухає наставника", "Listening Closely", "📐"),
              S("lev", "Спокійна іронія", "Gentle Irony", "👓"),
              S("marta", "Рішучий прищур", "Fierce Focus", "⚡")
            ),
            text: L(
              "Професор Бергер незворушно протирає скельця окулярів серветкою: «Не хвилюйся, Геночко. Посередні фізики завжди возять із собою товсті шкіряні теки саме тому, що в їхніх рівняннях порожньо. А крейда не бреше ні перед ким».",
              "Professor Berger calmly polishes his lenses with a linen corner: \"Never lose sleep over careerists, Gena. Mediocre physicists always travel with thick leather briefcases precisely because their equations are empty. Chalk never lies for any rank.\""
            )
          },
          {
            speaker: "taras",
            stage: stage3(
              S("taras", "Спокійно ріже хліб", "Slicing Bread Calmly", "🔪"),
              S("darya", "Схрестила руки", "Iron Resolve", "🛡️"),
              S("ostap", "Непохитний погляд", "Unbowed Gaze", "📜")
            ),
            text: L(
              "За сусіднім столом старшина Чумак рівними скибками нарізає житній хліб складаним ножем і спокійно каже Дар'ї: «Бачили ми під Дніпром і страшніших ревізорів, дочко. Головне — тримати стрій і не давати своїх поодинці».",
              "At the next table Starshina Chumak slices dark rye in steady strokes with his pocketknife and remarks calmly to Darya: \"We saw louder inspectors than him along the Dnipro, daughter. Hold formation and never let him pick off one of ours alone.\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("lev", "Твердий кивок", "Steady Nod", "☕"),
              S("taras", "Полтавська витримка", "Poltava Grit", "🎖️"),
              S("sofiya", "Рука поруч", "Steadfast Presence", "💛")
            ),
            text: L(
              "За два тижні Крутов переступить поріг нашого монастиря — і кожна дружня розмова зараз стає цеглиною нашої спільної оборони.",
              "In two weeks Krutov crosses our monastery threshold—and every bond forged around these tables becomes mortar in our defense."
            )
          }
        ];

      case 15:
        return [
          {
            speaker: "valeria",
            bg: "cafeteria",
            music: "noir",
            protagMood: L("Негласний пакт перед бурею", "Unspoken Pre-Audit Pact"),
            stage: stage3(
              S("valeria", "Звіряє відомість", "Aligning Ledgers", "📋"),
              S("klava", "Підписує лампи", "Counter-Signing", "📻"),
              S("sofiya", "Липовий чай", "Linden Tea Pot", "🌿")
            ),
            text: L(
              "За тиждень до прибуття московської ревізії я стаю свідком неймовірної картини біля самоварної стійки «Столової №1»: закляті опонентки майор Валерія та Клава Зайцева мовчки, без жодної шпильки звіряють журнали списаних радіоламп, щоб у комісії Крутова не було за що зачепитися!",
              "One week before Moscow's audit lands, I witness an astonishing sight beside the samovar counter of Stolovaya No. 1: perennial rivals Major Valeria and Klava Zaitseva wordlessly reconciling spare vacuum-tube ledgers line by line so Krutov's auditors find zero loose threads!"
            )
          },
          {
            speaker: "klava",
            stage: stage3(
              S("valeria", "Ховає відомість", "Closing Folder", "🔏"),
              S("klava", "Діловий шепіт", "Crisp Whisper", "😉"),
              S("bubnov", "Перевіряє пломби", "Checking Seals", "🧮")
            ),
            text: L(
              "«Сімнадцята серія проведена як резерв високочастотного стенда, громадянко майор, комар носа не підточить», — тихо каже Клава; Валерія коротко киває: «Добре, Зайцева. Зі своїми розберемося самі — чужим кар'єристам тут поживи не буде».",
              "\"Batch Seventeen is logged under high-frequency test reserve, Citizen Major—airtight down to the washer,\" Klava murmurs; Valeria gives one crisp nod: \"Good, Zaitseva. What happens inside my facility stays inside my facility—no Moscow careerist feeds on my staff.\""
            )
          },
          {
            speaker: "nino",
            stage: stage3(
              S("darya", "Вартує віконце", "Guarding Kitchen Hatch", "🛡️"),
              S("nino", "Ховає мідний змійовик", "Stashing Copper Coil", "🍷"),
              S("marta", "Маскує прилад", "Relabeling Gauge", "⚡")
            ),
            text: L(
              "Біля кухонного віконця інша пара колишніх суперниць працює так само злагоджено: Дар'я притримує важку ляду льоху, поки Ніно з Мартою ховають під мішками з крупою всі саморобні дистилятори й позапланові котушки!",
              "Over by the kitchen hatch our other rival duo operates with identical precision: Darya holds the heavy cellar trapdoor open one-handed while Nino and Marta stash every unauthorized condenser coil and wine carboy beneath sacks of barley!"
            )
          },
          {
            speaker: "sofiya",
            stage: stage3(
              S("sofiya", "Розливає липовий цвіт", "Pouring Linden Tea", "☕"),
              S("rajesh", "Спокійна підтримка", "Warm Assurance", "☀️"),
              S("gena", "Зібраний і серйозний", "Focused Poise", "📐")
            ),
            text: L(
              "Софія розливає по підсклянниках запашний липовий цвіт із медом, а доктор Раджеш тихо усміхається мені: «Поглянь на них, Петре. Страх роз'єднує тільки там, де немає довіри, — а тут кожен став спиною до спини».",
              "Sofiya pours fragrant honeyed linden-blossom tea down the row of podstakanniks as Doctor Rajesh smiles quietly across to me: \"Look at them, Petro. Fear divides people only where trust is absent—here every soul stands back to back.\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("valeria", "Зустрічає мій погляд", "Meeting My Gaze", "📋"),
              S("sofiya", "Тиха вірність", "Steadfast Warmth", "💛"),
              S("klava", "Ледь помітний кивок", "Subtle Nod", "✨")
            ),
            text: L(
              "Валерія й Клава одночасно ловлять мій погляд через залу — жодного зайвого слова не потрібно.",
              "Across the dining hall Valeria and Klava catch my eye at the exact same moment—not a single extra word needs speaking."
            )
          }
        ];

      case 16:
        return [
          {
            speaker: "nino",
            bg: "cafeteria",
            music: "cossack",
            protagMood: L("Гарячий борщ перед боєм", "Borscht Before the Storm"),
            stage: stage3(
              S("nino", "Черпак борщу", "Ladling Borscht", "🍲"),
              S("ostap", "Часникові пампушки", "Garlic Pampushky", "🧄"),
              S("taras", "Бойовий спокій", "Frontline Calm", "🎖️")
            ),
            text: L(
              "Чорний «ЗІС» академіка Крутова вже бачили на залізничному переїзді Зарічного-404 — а у «Столовій №1» Ніно та професор Остап виставляють на стіл величезний казан густого червоного борщу з гарячими часниковими пампушками: «На порожній шлунок з московськими інтриганами не воюють, друзі!»",
              "Academician Krutov's black limousine has already been sighted at the Zarechny-404 railway crossing—so inside Stolovaya No. 1 Nino and Professor Ostap plant a steaming cauldron of ruby beet borscht and hot garlic pampushky mid-table: \"Nobody fights Moscow schemers on an empty stomach, comrades!\""
            )
          },
          {
            speaker: "taras",
            stage: stage3(
              S("taras", "Ламає пампушку", "Breaking Garlic Roll", "🥖"),
              S("darya", "Непохитна постава", "Unflinching Guard", "💪"),
              S("bubnov", "Тримає квитанції", "Receipts Ready", "🧮")
            ),
            text: L(
              "Старшина Чумак розтирає зубчик часнику з сіллю й оглядає притихлу, але зібрану залу: «Запам'ятайте головне: Крутов шукатиме слабку ланку, обіцятиме золоті гори за підпис проти Болбочана. Тримайтеся правди й одне одного — і він зламає об нас зуби».",
              "Starshina Chumak crushes a garlic clove in coarse salt and surveys the quiet, resolute hall: \"Remember one rule: Krutov hunts for a weak link, promising Moscow promotions to anyone who signs against Bolbochan. Hold fast to truth and to each other, and he breaks his teeth on this monastery.\""
            )
          },
          {
            speaker: "marta",
            stage: stage3(
              S("marta", "Блиск латунних окулярів", "Fierce Goggle Glint", "⚡"),
              S("gena", "Готовий до захисту", " Equations Armed", "📐"),
              S("lev", "Спокійна гідність", "Quiet Majesty", "👓")
            ),
            text: L(
              "Марта рішуче опускає окуляри на перенісся, а Гена кладе руку на стос перевірених зошитів: «Нехай тільки спробує підмінити наші коефіцієнти в протоколі — ми розкладемо його фальшивку в ряди Фур'є просто перед генералами!»",
              "Marta snaps her brass goggles over her nose bridge while Gena rests a protective palm atop our verified calculation notebooks: \"Let him try doctoring one coefficient in the audit minutes—we will strip his forgery into Fourier series right in front of the generals!\""
            )
          },
          {
            speaker: "valeria",
            stage: stage3(
              S("valeria", "Холодна рішучість", "Steely Poise", "📋"),
              S("sofiya", "Незламна ніжність", "Quiet Courage", "💛"),
              S("rajesh", "Вірне плече", "Steadfast Ally", "☀️")
            ),
            text: L(
              "Валерія сідає за край нашого загального столу поруч із Софією та доктором Раджешем — жест, красномовніший за будь-які накази: «Усе вирішиться післязавтра в головній залі, Петре Миколайовичу. Відпочиньте перед ревізією».",
              "Valeria takes a seat right at the end of our shared physicists' bench beside Sofiya and Doctor Rajesh—a gesture louder than any decree: \"Everything will be decided after Sunday in the main isotope hall, Petro Mykolaiovych. Rest well before the commission convenes.\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("lev", "Батьківський кивок", "Fatherly Nod", "☕"),
              S("sofiya", "Теплий погляд", "Loyal Gaze", "✨"),
              S("valeria", "Пряма спина", "Unbending Spine", "🛡️")
            ),
            text: L(
              "Дивлячись в очі людям уздовж цього дубового стола, я відчуваю спокійну впевненість перед вирішальним січневим іспитом.",
              "Looking down this long oak bench into the eyes of my people, a deep and steady certainty settles in my chest ahead of January's showdown."
            )
          }
        ];

      case 17:
        return [
          {
            speaker: "klava",
            bg: "cafeteria",
            music: "jazz",
            protagMood: L("Змова «Оксамитового льоху»", "Velvet Cellar Conspiracy"),
            stage: stage3(
              S("klava", "Ключ від підвалу", "Cellar Key Glint", "🗝️"),
              S("sofiya", "Червоні нитки", "Embroidery Thread", "🧵"),
              S("nino", "Міряє шовковий пояс", "Silk Sash Measure", "💃")
            ),
            text: L(
              "Перша лютнева п'ятниця після розгрому ревізії Крутова іскриться у «Столовій №1» веселою змовою! Поки за мурами гуляє заметіль, Клава побрязкує важким кованим ключем від свого таємного нуар-бару «Оксамитовий льох»: «У неділю ввечері двері за другим котлом відчиняються тільки для своїх — і жодної сірої казенної роби!»",
              "The first Friday of February after routing Krutov's audit sparkles in Stolovaya No. 1 with joyful conspiracy! While snow swirls outside, Klava twirls the heavy wrought-iron key to her secret underground noir bar, The Velvet Cellar: \"Sunday night behind Boiler Number Two opens strictly for family—and zero drab facility coats allowed!\""
            )
          },
          {
            speaker: "sofiya",
            stage: stage3(
              S("sofiya", "Вишиваний манжет", "Embroidered Cuff", "🌺"),
              S("nino", "Кахетинські візерунки", "Georgian Embroidery", "✨"),
              S("marta", "Празькі стрічки", "Prague Ribbons", "🎀")
            ),
            text: L(
              "Під краєм скатертини Софія показує дівчатам моток червоної й чорної заполочі для вишиванки, Ніно захоплено описує крій грузинської сукні картулі каба, а Марта підбирає шовкові стрічки до старовинного празького строю своєї бабусі.",
              "Beneath the tablecloth edge Sofiya reveals skeins of red and black cotton thread for Ukrainian cross-stitching, Nino eagerly sketches the flowing sleeves of a Georgian kartuli dress, and Marta matches bright ribbons for her grandmother's traditional Prague bodice."
            )
          },
          {
            speaker: "darya",
            stage: stage3(
              S("darya", "Насуплений рум'янець", "Blushing Grumble", "😳"),
              S("valeria", "Ховає перлину", "Hiding Pearl Trim", "👑"),
              S("klava", "Лукавий сміх", "Teasing Chuckle", "😏")
            ),
            text: L(
              "Сержант Дар'я підозріло коситься на стрічки: «Тільки не думайте вдягати на мене мереживні рюші — я в чоловічій косоворотці почуваюся значно чесніше!» — а Валерія швидко ховає до кишені шинелі старовинну перламутрову тасьму, вдаючи, що вивчає меню компотів.",
              "Sergeant Darya eyes the ribbons warily: \"Nobody better come near me with lace frills—a clean-cut male kosovorotka suits me ten times better!\"—while Valeria swiftly tucks a strip of vintage pearl brocade into her pocket and pretends to audit the compote menu."
            )
          },
          {
            speaker: "rajesh",
            stage: stage3(
              S("rajesh", "Бенгальський шовк", "Bengali Silk Recall", "☀️"),
              S("ostap", "Козацький мотив", "Cossack Pride", "📜"),
              S("gena", "Шукає чисту сорочку", "Planning Smart Shirt", "😊")
            ),
            text: L(
              "Доктор Раджеш усміхається професорові Остапу: «На дні моєї валізи з Калькутти лежить вишитий шовковий панджабі кремового кольору. Настав час згадати, ким ми були до номерів на перепустках».",
              "Doctor Rajesh beams across at Professor Ostap: \"Folded at the bottom of my Calcutta trunk lies an embroidered cream-silk Bengali panjabi. High time we remembered who we were before badge numbers replaced our names.\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("klava", "Підморгує Петру", "Winking Invitation", "🗝️"),
              S("sofiya", "Теплий секрет", "Secret Smile", "💗"),
              S("ostap", "Світла радість", "Quiet Joy", "✨")
            ),
            text: L(
              "У повітрі їдальні вже бринить передчуття нашого таємного недільного вечора рідних барв і живої пам'яті.",
              "All around the canteen tables hangs the electric anticipation of Sunday's secret night of heritage and living memory."
            )
          }
        ];

      case 18:
        return [
          {
            speaker: "darya",
            bg: "cafeteria",
            music: "comedy",
            protagMood: L("Відлуння вечора строїв", "Afterglow of Heritage Night"),
            stage: stage3(
              S("darya", "Підколює кураторку", "Teasing the Major", "😄"),
              S("valeria", "Пурпуровий рум'янець", "Scarlet Blush", "😳"),
              S("klava", "Задоволено сміється", "Purring Chuckle", "💃")
            ),
            text: L(
              "Увесь тиждень після таємного вечора національних строїв в «Оксамитовому льоху» їдальня живе веселими спогадами! Сержант Дар'я пошепки підштовхує Клаву ліктем: «А бачила, Зайцева, як величаво товаришка майор носила перловий кокошник? Справжня бояриня з палехської шкатулки!»",
              "All week after our secret National Dress Night in the Velvet Cellar, the canteen sparkles with fond teasing! Sergeant Darya nudges Klava in a loud whisper: \"Did you catch how regally Comrade Major carried that pearl kokoshnik, Zaitseva? Straight off a Palekh lacquer box!\""
            )
          },
          {
            speaker: "valeria",
            stage: stage3(
              S("darya", "Шаріється у відповідь", "Caught Blushing Too", "😳"),
              S("valeria", "Контрудар з усміхом", "Sharp Counter-Tease", "😏"),
              S("nino", "Плескає від захвату", "Delighted Giggle", "✨")
            ),
            text: L(
              "Валерія спалахує рум'янцем, але миттєво переходить у контрнаступ: «Мовчала б уже, сержанте Громова! Хто в червоній шовковій косоворотці з поясом відтанцьовував так хвацько, що ледь цеглу під підборами не розкришив?!»",
              "Valeria flames crimson yet fires right back: \"You are one to talk, Sergeant Gromova! Who swaggered onto the cellar floor in a crimson silk kosovorotka and spun hard enough to crack the flagstones under her heels?!\""
            )
          },
          {
            speaker: "rajesh",
            stage: stage3(
              S("rajesh", "Мелодія човнярів", "Bengali Boat Song", "🎶"),
              S("sofiya", "Вишивана закладка", "Embroidered Bookmark", "🌺"),
              S("ostap", "Слухає з теплом", "Fondly Listening", "📜")
            ),
            text: L(
              "За сусіднім столом доктор Раджеш і Софія тихо порівнюють наспіви бенгальських річкових човнярів із українською піснею «Ой у вишневому саду» — дивуючись, як схоже звучить ніжна туга за домом на різних кінцях землі.",
              "At the neighboring table Doctor Rajesh and Sofiya softly compare Bengali river-boatmen melodies with Ukrainian 'Oi u vyshnevomu sadu'—marveling at how akin tender longing for home sounds across distant latitudes."
            )
          },
          {
            speaker: "marta",
            stage: stage3(
              S("marta", "Празька стрічка в косі", "Prague Ribbon Tucked", "🎀"),
              S("gena", "Робить комплімент", "Earnest Compliment", "😊"),
              S("nino", "Схвально киває", "Approving Nod", "🍷")
            ),
            text: L(
              "Марта досі носить у волоссі вузьку синю стрічку від празького строю, а Гена несподівано щиро каже їй, що цей колір пасує їй не менше за черенковське сяйво.",
              "Marta still wears a slender blue ribbon from her Prague costume woven into her hair, and Gena tells her with unexpected sincerity that the shade suits her every bit as brightly as Cherenkov light."
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("sofiya", "Теплий усміх Петру", "Warm Smile to Petro", "💛"),
              S("valeria", "Сховала посмішку в чай", "Hiding Smile in Tea", "☕"),
              S("rajesh", "Дружній уклін", "Warm Bow", "☀️")
            ),
            text: L(
              "Побачивши одне одного у справжніх рідних барвах, ми вже ніколи не повернемося до безликої сірості номерних бірок.",
              "Having seen one another in our true ancestral colors, none of us will ever shrink back into faceless gray serial numbers."
            )
          }
        ];

      case 19:
        return [
          {
            speaker: "lev",
            bg: "cafeteria",
            music: "noir",
            protagMood: L("Мовчазне коло крипти", "Lantern Circle Solidarity"),
            stage: stage3(
              S("lev", "Розуміючий погляд", "Knowing Gaze", "🕯️"),
              S("sofiya", "Спокійна вірність", "Quiet Fidelity", "💛"),
              S("valeria", "Закрита тека", "Sealed Ledger", "🔏")
            ),
            text: L(
              "Третя п'ятниця лютого після нашої нічної таємниці в катакомбах тисяча сімсот сімдесят п'ятого року єднає столи «Столової №1» особливою, невидимою для сторонніх довірою. Професор Бергер, Софія та Валерія обмінюються зі мною коротким спокійним поглядом над парою пшоняної каші.",
              "The third Friday of February, following our winter cover-up beneath the 1775 crypt vaults, binds the tables of Stolovaya No. 1 with an unspoken trust invisible to outsiders. Professor Berger, Sofiya, and Valeria trade one steady glance with me across steaming bowls of millet porridge."
            )
          },
          {
            speaker: "bubnov",
            stage: stage3(
              S("bubnov", "Пильнує коридор", "Watching Corridor", "👀"),
              S("ostap", "Наливає окріп", "Pouring Hot Tea", "☕"),
              S("cat", "Ластиться до чобіт", "Weaving by Boots", "🐾")
            ),
            text: L(
              "Семен Бубнов сідає ближче до вхідних дверей, ретельно протираючи окуляри й прислухаючись до кроків у коридорі, а кіт Шредінгер безпомилково виписує вісімки біля ніг тих, хто тримає спільну клятву.",
              "Semyon Bubnov chooses the seat nearest the corridor door, polishing his glasses while keeping subtle ear on passing footsteps, as Comrade Schrodinger weaves figure-eights exclusively around the boots of our inner circle."
            )
          },
          {
            speaker: "ostap",
            stage: stage3(
              S("ostap", "Тихе слово пам'яті", "Quiet Cossack Lore", "📜"),
              S("taras", "Міцне плече поруч", "Solid Presence", "🎖️"),
              S("lev", "Мудрий кивок", "Solemn Nod", "😊")
            ),
            text: L(
              "Професор Остап неголосно мовить до Чумака й Бергера: «Старі запорожці кущівського куреня під цим вівтарем двісті років тому знали головний закон зими: свічка не гасне, доки її затуляють живі долоні».",
              "Professor Ostap remarks softly to Chumak and Berger: \"The old Zaporozhian exiles beneath this altar two centuries ago understood winter's first law: a candle never goes out so long as living palms cup around the flame.\""
            )
          },
          {
            speaker: "valeria",
            stage: stage3(
              S("valeria", "Тиха рішучість", "Quiet Resolve", "📋"),
              S("sofiya", "Подає їй цукор", "Passing Sugar", "☕"),
              S("klava", "Схвальний погляд", "Respectful Nod", "✨")
            ),
            text: L(
              "Софія мовчки присуває цукорницю до склянки Валерії, і кураторка тихо дякує їй на ім'я — без звань і без колишньої крижаної дистанції.",
              "Sofiya quietly nudges the sugar bowl toward Valeria's glass, and the Major thanks her softly by her first name—without rank titles or her old icy armor."
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("lev", "Спокійний усміх", "Steady Warmth", "🕯️"),
              S("cat", "Стрибає на лаву", "Hopping Onto Bench", "🐱"),
              S("sofiya", "Лагідні очі", "Gentle Eyes", "💛")
            ),
            text: L(
              "Найсуворіший місяць уральської зими минає — а наше коло тільки міцнішає.",
              "The harshest month of the Ural winter is nearly behind us—and our circle stands unbroken."
            )
          }
        ];

      case 20:
        return [
          {
            speaker: "nino",
            bg: "cafeteria",
            music: "comedy",
            protagMood: L("Масниця пахне варениками!", "Maslianytsia Butter Week!"),
            stage: stage3(
              S("nino", "Підкидає млинець!", "Flipping Pancake!", "🥞"),
              S("sofiya", "Ліпить вареники з сиром", "Pinching Varenyky", "🥟"),
              S("marta", "Борошно на носі", "Flour on Nose", "😄")
            ),
            text: L(
              "Остання п'ятниця лютого перетворює «Столову №1» на веселу репетицію Масниці та Колодія! Ніно одним помахом сковорідки підкидає в повітря мереживний золотий млинець, а Софія з дівчатами ліпить пухкі вареники з домашнім сиром і вершковим маслом!",
              "The final Friday of February transforms Stolovaya No. 1 into a joyous rehearsal for Maslianytsia and Kolodiy! With one flick of her wrist Nino flips a lacy golden pancake midair while Sofiya shapes plump crescent varenyky stuffed with farmer's cheese!"
            )
          },
          {
            speaker: "marta",
            stage: stage3(
              S("marta", "Чхає від борошна", "Flour-Dusted Grin", "⚡"),
              S("gena", "Складає паперову шапку", "Folding Paper Hat", "📄"),
              S("klava", "Оберемок бланків", "Stack of Forms", "🔥")
            ),
            text: L(
              "Марта з білою цяткою борошна на кінчику носа міряє діаметр млинців циркулем, поки Клава й Гена зі сміхом скручують із забракованих потрійних анкет Крутова паперову корону для солом'яного опудала Зими!",
              "With a smudge of white flour on the tip of her nose, Marta measures pancake symmetry with brass calipers while Klava and Gena gleefully fold rejected triplicate Krutov questionnaires into kindling hats for Old Winter's straw effigy!"
            )
          },
          {
            speaker: "klava",
            stage: stage3(
              S("klava", "Приміряє вінок соломи", "Holding Straw Bundle", "🌾"),
              S("darya", "Змащує чоботи", "Ready for Prize Pole", "💪"),
              S("taras", "Несе сметану", "Carrying Sour Cream", "🥣")
            ),
            text: L(
              "«Горітимуть його циркуляри завтра ясним полум'ям аж до хмар!» — регоче Клава, а Дар'я вже розминає долоні перед завтрашнім ярмарковим стовпом із призами на площі Зарічного.",
              "\"His bureaucratic circulars will blaze straight to the clouds tomorrow!\" Klava laughs, while Darya flexes her callused palms ready to conquer tomorrow's greased Maslianytsia prize pole on Town Square."
            )
          },
          {
            speaker: "sofiya",
            stage: stage3(
              S("sofiya", "Пригощає вареником", "Offering Hot Varenyk", "🥟"),
              S("rajesh", "Захват від сметани", "Delighted Bite", "☀️"),
              S("lev", "Щасливий сміх", "Merry Chuckle", "😊")
            ),
            text: L(
              "Софія подає першу миску гарячих вареників у сметані докторові Раджешу та Леву Соломоновичу: «В Україні на Колодія зимі остаточно кажуть \"прощавай\" — куштуйте, поки масло шкварчить!»",
              "Sofiya sets the first steaming bowl of buttered cheese varenyky before Doctor Rajesh and Lev Solomonovych: \"In Ukraine on Kolodiy week we bid Old Winter farewell for good—eat up while the butter sizzles!\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("nino", "Ще одна гірка млинців", "Stack of Blini", "🥞"),
              S("sofiya", "Весняна усмішка", "Springtime Smile", "💛"),
              S("klava", "Підморгує команді", "Festive Wink", "✨")
            ),
            text: L(
              "За вікнами вже чути першу березневу крапель із дахів — ми пережили цю зиму разом.",
              "Outside the frosted panes, the first meltwater drops tap from the monastery eaves—we made it through the winter together."
            )
          }
        ];

      case 21:
        return [
          {
            speaker: "darya",
            bg: "cafeteria",
            music: "summer",
            protagMood: L("Перший травневий вітер у залі", "First May Breeze Indoors"),
            stage: stage3(
              S("darya", "Розчиняє вікна навстіж!", "Flinging Windows Wide!", "🌿"),
              S("taras", "Пучок черемші", "Wild Forest Ramps", "🌱"),
              S("rajesh", "Обличчя до сонця", "Basking in Sunbeam", "☀️")
            ),
            text: L(
              "Уперше від минулої осені сержант Дар'я одним потужним рухом розчиняє навстіж високі склепінчасті вікна «Столової №1»! До зали вривається теплий травневий вітер із березового гаю та річки Чусової, а старшина Чумак викладає на стіл свіжу лісову черемшу після нашого походу в гори.",
              "For the first Friday since autumn, Sergeant Darya flings the tall arched casements of Stolovaya No. 1 wide open! Warm May breeze from the birch groves and the Chusovaya River floods the dining hall as Starshina Chumak sets bunches of wild forest ramps down from our mountain camp."
            )
          },
          {
            speaker: "rajesh",
            stage: stage3(
              S("rajesh", "Закочені рукави", "Sleeves Rolled Up", "☀️"),
              S("nino", "Кришить зелень", "Chopping Fresh Greens", "🌿"),
              S("klava", "Скинула ватник", "No More Padded Coat", "💃")
            ),
            text: L(
              "Доктор Раджеш підставляє обличчя вечірньому сонячному променю, закотивши рукави сорочки до ліктів: «Друзі мої, я вже майже забув, якої ваги людина без ватника й кожуха — здається, зараз злечу під саму баню!»",
              "Doctor Rajesh tilts his face into the slanting golden sunbeam with his shirt sleeves rolled to the elbows: \"My friends, I had nearly forgotten how weightless a human feels without a quilted vatnik coat—I might float straight up into the rafters!\""
            )
          },
          {
            speaker: "marta",
            stage: stage3(
              S("marta", "Креслить торпеду", "Sketching Toy Boat", "🚤"),
              S("gena", "Сміється з креслення", "Laughing Warmly", "😄"),
              S("cat", "Ловить метелика", "Chasing Moth on Sill", "🐾")
            ),
            text: L(
              "На підвіконні кіт Шредінгер азартно полює лапою на першого травневого метелика, а Марта вже показує Гені креслення заводного кораблика для гідродинамічних випробувань на річковому плесі.",
              "Up on the sunlit stone sill Comrade Schrodinger bats cheerfully at the season's first white butterfly while Marta shows Gena schematics for a clockwork model boat to test river hydrodynamics."
            )
          },
          {
            speaker: "taras",
            stage: stage3(
              S("taras", "Ділить зелену цибулю", "Sharing Spring Scallions", "🌱"),
              S("ostap", "Дихає весною", "Breathing Spring Air", "📜"),
              S("sofiya", "Квітка черемхи", "Bird-Cherry Sprig", "🌸")
            ),
            text: L(
              "Професор Остап глибоко вдихає дух молодого листя й черемхи, яку принесла Софія: «Дивіться, як швидко зазеленіли уральські кручі — отже, й наша година вже не за горами».",
              "Professor Ostap breathes deep of young birch leaves and the bird-cherry sprig Sofiya set beside the teapot: \"See how swiftly green life reclaims these rocky ridges—our own hour is drawing close as well.\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("darya", "Весняний усміх", "Breezy Grin", "🌿"),
              S("rajesh", "Сяє теплом", "Radiant Joy", "☀️"),
              S("sofiya", "Сонячний зайчик", "Sunlit Eyes", "✨")
            ),
            text: L(
              "Сонячні зайчики від підсклянників стрибають по склепінню їдальні — попереду ціле літо річкових плес і вирішальних кроків.",
              "Reflections from our silver tea holders dance across the vaulted ceiling—an entire season of sunlit river bends and decisive choices opens ahead."
            )
          }
        ];

      case 22:
        return [
          {
            speaker: "sofiya",
            bg: "cafeteria",
            music: "tender",
            protagMood: L("Цвіт калини в мензурці", "Kalyna Bloom in a Beaker"),
            stage: stage3(
              S("sofiya", "Білий цвіт калини", "Blossoming Kalyna", "🌸"),
              S("ostap", "Розчулений погляд", "Moved Silence", "📜"),
              S("gena", "Малює пелюстки", "Sketching Petals", "✏️")
            ),
            text: L(
              "Посеред першого стола «Столової №1» у високій кварцовій мензурці стоїть пишна гілка білосніжного калинового цвіту з вечірнього берега озера. Софія обережно поправляє суцвіття: «Там над водою увесь схил побілів, ніби під Полтавою чи під Харковом у травні».",
              "Right in the center of Table One inside a tall quartz laboratory beaker stands a snowy spray of blossoming kalyna gathered from the lakeshore. Sofiya touches a petal gently: \"The entire bank above the water has turned white with blossoms, just like May evenings outside Kharkiv or Poltava.\""
            )
          },
          {
            speaker: "gena",
            stage: stage3(
              S("sofiya", "Заглядає в зошит", "Looking Over Shoulder", "😊"),
              S("gena", "Швидко закриває ескіз", "Shy Artist", "😳"),
              S("marta", "Несподівана похвала", "Earnest Praise", "✨")
            ),
            text: L(
              "Гена крадькома замальовує п'ятипелюсткову симетрію калини на березі свого зошита з хвильовими функціями; коли Марта зазирає йому через плече, вона цього разу не глузує: «Гарна лінія, П'ятаков. Не стирай».",
              "Gena quietly sketches the five-petal symmetry along the margin of his wave-function notebook; peering over his shoulder, Marta skips her usual teasing altogether: \"Clean linework, Pyatakov. Don't erase it.\""
            )
          },
          {
            speaker: "ostap",
            stage: stage3(
              S("ostap", "Читає тиху строфу", "Reciting Soft Stanza", "📖"),
              S("nino", "Підперла щоку", "Dreamy Sigh", "🌺"),
              S("lev", "Тепла задума", "Quiet Smile", "☕")
            ),
            text: L(
              "Професор Остап читає напам'ять чотири тихі рядки про калиновий міст над вечірньою водою, а Ніно замріяно зітхає, підливаючи всім духмяного чаю з суницями.",
              "Professor Ostap recites four hushed lines from memory about a kalyna bridge over twilight water while Nino sighs dreamily and pours wild-strawberry leaf tea around the bench."
            )
          },
          {
            speaker: "valeria",
            stage: stage3(
              S("valeria", "Торкається листка", "Brushing Green Leaf", "🌸"),
              S("sofiya", "Лагідний кивок", "Warm Nod", "💛"),
              S("darya", "Стоїть біля вікна", "Softened Guard", "🌿")
            ),
            text: L(
              "Під час вечірнього обходу майор Валерія зупиняється біля кварцової мензурки, легенько торкається кінчиком пальця зеленого листка — і мовчки залишає «необлікований ботанічний зразок» посеред нашого стола.",
              "During evening rounds Major Valeria pauses beside the quartz beaker, brushes one green leaf with a fingertip, and silently leaves the 'unregistered botanical specimen' standing undisturbed mid-table."
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("sofiya", "Тиха радість", "Serene Joy", "🌸"),
              S("lev", "Добрий погляд", "Gentle Eyes", "😊"),
              S("ostap", "Світла надія", "Quiet Hope", "✨")
            ),
            text: L(
              "Білий калиновий цвіт відбивається в темному чаї, нагадуючи кожному з нас, заради якого берега ми бережемо себе й науку.",
              "Snowy kalyna petals mirror inside our dark tea glasses, reminding everyone at the bench which distant shore we are keeping our hearts and science alive for."
            )
          }
        ];

      case 23:
        return [
          {
            speaker: "klava",
            bg: "cafeteria",
            music: "comedy",
            protagMood: L("Легенда про смугастий круг Крутова", "Krutov's Swim-Ring Legend"),
            stage: stage3(
              S("klava", "Сміється до сліз", "Laughing to Tears", "😂"),
              S("gena", "Показує послизання", "Miming the Slip", "🦆"),
              S("taras", "Крутить вуса від сміху", "Booming Chuckle", "😄")
            ),
            text: L(
              "Уся «Столова №1» цього п'ятничного вечора просто лежить від реготу на столах: Клава, Гена й старшина Чумак в особах показують, як пихатий академік Крутов послизнувся на моховитому камені Чусової в безглуздому смугастому трико часів царя Гороха та дитячому гумовому крузі!",
              "All of Stolovaya No. 1 is doubled over the benches howling with laughter tonight as Klava, Gena, and Starshina Chumak reenact pompous Academician Krutov slipping off a mossy Chusovaya boulder in an absurd 1910s striped bathing singlet and inflatable rubber swim-ring!"
            )
          },
          {
            speaker: "gena",
            stage: stage3(
              S("klava", "Витирає сльози", "Wiping Laugh Tears", "💃"),
              S("gena", "Пародіює Крутова", "Pompous Impression", "🦆"),
              S("darya", "Креслить дугу польоту", "Tracing Splash Arc", "🌊")
            ),
            text: L(
              "Гена бундючно надуває щоки, копіюючи московського інтригана: «Я вимагаю негайно запротоколювати коефіцієнт тертя цього валуна! Буль-буль-буль!» — а Дар'я серйозно креслить ложкою в повітрі балістичну параболу його падіння у мілководдя!",
              "Gena puffs out his cheeks in spot-on bureaucratic grandeur: \"I demand this boulder's friction coefficient be entered into the minutes immediately—glug-glug-glug!\"—while Darya traces the exact ballistic parabola of his splashdown with her soup spoon!"
            )
          },
          {
            speaker: "lev",
            stage: stage3(
              S("lev", "Ховає усміх за блюдцем", "Hiding Grin Behind Saucer", "😊"),
              S("rajesh", "Струшується від сміху", "Shoulders Shaking", "☀️"),
              S("marta", "Записує швидкість бризок", "Logging Splash Velocity", "⚡")
            ),
            text: L(
              "Навіть делікатний професор Бергер змушений затулитися чайним блюдцем, щоб не розсміятися вголос: «Закон Архімеда, друзі мої, залишається невблаганним навіть до членів-кореспондентів ревізійних комісій!»",
              "Even gentle Professor Berger has to hide behind his tea saucer to keep from laughing aloud: \"Archimedes' buoyancy principle, my dear colleagues, shows zero deference even to plenipotentiary audit envoys!\""
            )
          },
          {
            speaker: "valeria",
            stage: stage3(
              S("klava", "Підморгує кураторці", "Winking at Valeria", "😉"),
              S("valeria", "Кашляє в кулак", "Coughing Away Grin", "🤭"),
              S("nino", "Розливає компот", "Pouring Berry Compote", "🍒")
            ),
            text: L(
              "Майор Валерія суворо кашляє в кулак біля роздачі, намагаючись навести дисципліну, але її плечі зрадливо здригаються, коли Ніно називає новий кисіль «Смугастий рятувальний круг».",
              "Major Valeria clears her throat sternly near the serving counter in an attempt to restore order, yet her shoulders shake traitorously the instant Nino christens tonight's berry kissel 'The Striped Lifesaver.'"
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("taras", "Підіймає квас", "Toasting With Kvass", "🍺"),
              S("gena", "Щаслива розрядка", "Bright Relief", "😄"),
              S("klava", "Салютує ложкою", "Spoon Salute", "✨")
            ),
            text: L(
              "Жоден тиран чи донощик уже не страшний людям, які навчилися дружно сміятися йому в обличчя.",
              "No petty tyrant or informer holds power over a roomful of people who have learned to laugh together at his pomp."
            )
          }
        ];

      case 24:
        return [
          {
            speaker: "bubnov",
            bg: "cafeteria",
            music: "noir",
            protagMood: L("Тінь «Сови» перед розв'язкою", "Shadow of 'Sova'"),
            stage: stage3(
              S("bubnov", "Тремтячі пальці", "Trembling Abacus", "🧮"),
              S("lev", "Уважне милосердя", "Compassionate Eye", "🕯️"),
              S("sofiya", "Теплий окраєць", "Offering Warm Bread", "🍞")
            ),
            text: L(
              "Наприкінці травня, коли наше розслідування справи агента «Сови» підходить до розв'язки, за крайнім столом Семен Бубнов майже не торкається вечері — його пальці нервово перебирають кісточки дерев'яної рахівниці, поглядаючи на двері.",
              "As May draws to a close and our investigation into the informant code-named 'Sova' nears its reckoning, Semyon Bubnov barely touches his supper at the end of the bench—his fingers trembling across his wooden abacus beads."
            )
          },
          {
            speaker: "sofiya",
            stage: stage3(
              S("bubnov", "Розгублений погляд", "Startled Gratitude", "🥺"),
              S("sofiya", "Кладе хліб і сіль", "Setting Warm Rye", "💛"),
              S("lev", "Спокійна підтримка", "Gentle Steadiness", "☕")
            ),
            text: L(
              "Софія мовчки ставить перед Семеном миску гарячої картоплі з кропом і теплий житній окраєць: «Поїжте, Семене Григоровичу. Холодний суп нікому ще не додавав сил, а ви цієї весни схудли на всі три ґудзики».",
              "Sofiya quietly sets a bowl of hot dill potatoes and fresh dark rye before Semyon: \"Eat while it's warm, Semyon Hryhorovych. Cold broth never mended a heavy heart, and your jacket hangs three buttons looser this spring.\""
            )
          },
          {
            speaker: "lev",
            stage: stage3(
              S("bubnov", "Очі на мокрому місці", "Misty-Eyed", "🕯️"),
              S("lev", "Слово про совість", "Words of Grace", "😊"),
              S("taras", "Стоїть на варті", "Quiet Watch", "🎖️")
            ),
            text: L(
              "Професор Бергер лагідно наливає йому міцного чаю зі свого заварника: «Страх, Семене, перемагає людину лише тоді, коли вона вірить, ніби залишилася з бідою сам на сам. А за цим столом самотніх немає».",
              "Professor Berger pours dark tea from his own pot into Bubnov's glass: \"Fear only conquers a man, Semyon, when they convince him he stands completely alone with his trap. Around this bench, nobody stands alone.\""
            )
          },
          {
            speaker: "taras",
            stage: stage3(
              S("taras", "Твердий кивок Петру", "Meaningful Nod", "🛡️"),
              S("klava", "Перевірені списки", "Clean Ledgers", "📻"),
              S("ostap", "Розуміючий спокій", "Quiet Empathy", "📜")
            ),
            text: L(
              "Старшина Чумак і Клава переглядаються зі мною над самоваром: усі нитки підпільної перевірки вже сходяться докупи, і час правди настав.",
              "Starshina Chumak and Klava exchange a quiet look with me beside the samovar: every thread of our counter-investigation has come together, and the hour of truth is at hand."
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("bubnov", "Вдячний шепіт", "Hushed Thanks", "☕"),
              S("lev", "Батьківський спокій", "Steady Wisdom", "💛"),
              S("sofiya", "Світлий погляд", "Gentle Courage", "✨")
            ),
            text: L(
              "Бубнов тихо ковтає гарячий чай і дивиться на мене так, ніби ось-ось зважиться скинути камінь із душі.",
              "Bubnov takes a slow sip of hot tea and looks across at me like a man almost ready to set down a crushing stone."
            )
          }
        ];

      case 25:
        if (st && st.flags && st.flags.moleUnmasked) {
          return [
            {
              speaker: "bubnov",
              bg: "cafeteria",
              music: "comedy",
              protagMood: L("Вільне місце за головним столом!", "Seat of Honor Redeemed!"),
              stage: stage3(
                S("bubnov", "Слоїк хрумких огірків!", "Prized Pickle Jar!", "🥒"),
                S("taras", "Ляскає по плечу", "Hearty Shoulder Clap", "🎖️"),
                S("klava", "Перший черпак вишень", "Cherry Compote Toast", "🍒")
              ),
              text: L(
                "Перша червнева п'ятниця після викриття й порятунку «Сови» перетворюється на справжнє свято! Врятований від шантажу Семен «Балаганов» Бубнов із прямою спиною несе до нашого головного стола свій найцінніший резерв — трилітровий слоїк хрумких малосольних огірків із молодим кропом!",
                "The first June Friday after unmasking and redeeming 'Sova' feels like a quiet liberation day! Freed from his blackmailers' snare, Semyon 'Balaganov' Bubnov marches proudly to our main physicists' table carrying his supreme treasure—a three-liter jar of crisp dill pickles with fresh garlic!"
              )
            },
            {
              speaker: "taras",
              stage: stage3(
                S("bubnov", "Щасливий до сліз", "Beaming Through Tears", "😊"),
                S("taras", "Посуває лаву", "Pulling Out Bench", "🤝"),
                S("lev", "Підіймає підсклянник", "Raising Tea Glass", "☕")
              ),
              text: L(
                "Старшина Чумак по-братськи плескає його по плечу й відсуває місце в самому центрі лави: «Сідай між своїх, Семене! Помилитися під прицілом може кожен — а от знайти відвагу попередити друзів здатен тільки справжній чоловік!»",
                "Starshina Chumak claps his shoulder warmly and pulls open the center seat on our bench: \"Sit right among your own, Semyon! Any mortal can stumble under a gun barrel—it takes a real man to risk his neck warning his friends!\""
              )
            },
            {
              speaker: "klava",
              stage: stage3(
                S("klava", "Наливає вишневий компот", "Pouring Ruby Compote", "🍒"),
                S("bubnov", "Вклоняється друзям", "Grateful Bow", "🥒"),
                S("nino", "Додає гарячу перепічку", "Adding Warm Flatbread", "🫓")
              ),
              text: L(
                "Клава наливає Семенові повний кухоль рубінового вишневого компоту, а Ніно кладе поруч рум'яну сирну перепічку: «А фальшиві донесення ми тепер пишемо таким колективним почерком, що московський архів ще десять років шукатиме вітряка в полі!»",
                "Klava fills Semyon's mug to the brim with ruby sour-cherry compote while Nino adds a golden cheese flatbread: \"And from now on we draft dummy dispatches together so creatively that Moscow's archive will chase windmills for a decade!\""
              )
            },
            {
              speaker: "lev",
              stage: stage3(
                S("lev", "Мудра радість", "Radiant Wisdom", "💛"),
                S("sofiya", "Щира усмішка", "Warm Smile", "✨"),
                S("rajesh", "Дружній тост", "Joyful Salute", "☀️")
              ),
              text: L(
                "Лев Соломонович усміхається мені через стіл: «Ви обрали милосердя замість підозри, Петре, — і замість зламаного свідка здобули найвірнішого союзника».",
                "Lev Solomonovych beams across at me: \"You chose mercy over vengeance, Petro—and instead of a broken witness, we gained our fiercest ally.\""
              )
            },
            {
              speaker: "bolbochan",
              stage: stage3(
                S("bubnov", "Гордий і вільний", "Proud and Free", "🥒"),
                S("taras", "Міцна злагода", "Solid Brotherhood", "🎖️"),
                S("klava", "Святковий настрій", "Bright Spirits", "🍒")
              ),
              text: L(
                "Уперше за вісім місяців у жодному кутку нашої їдальні більше не ховається чужа тінь.",
                "For the first Friday in eight months, not a single corner of our dining hall harbors a hidden shadow."
              )
            }
          ];
        }
        return [
          {
            speaker: "taras",
            bg: "cafeteria",
            music: "summer",
            protagMood: L("Червнева єдність", "June Solidarity"),
            stage: stage3(
              S("taras", "Спокійна впевненість", "Steady Confidence", "🎖️"),
              S("klava", "Свіжий вишневий узвар", "Cherry Compote", "🍒"),
              S("lev", "Ясний погляд", "Clear Gaze", "☕")
            ),
            text: L(
              "Перший червневий вечір золотить високі вікна «Столової №1»: усі підступи Крутова та особвідділу розбилися об нашу взаємну поруку, а Клава виставляє на столи холодний компот із перших південних черешень.",
              "The first Friday evening of June washes the tall windows of Stolovaya No. 1 in amber light: every scheme of Krutov and the Special Section has broken against our solidarity, and Klava sets out chilled compote brewed from early southern cherries."
            )
          },
          {
            speaker: "marta",
            stage: stage3(
              S("marta", "Літній азарт", "Summer Spark", "⚡"),
              S("gena", "Чисті розрахунки", "Clean Equations", "📐"),
              S("rajesh", "Сонячний усміх", "Sunny Grin", "☀️")
            ),
            text: L(
              "Марта, Гена й доктор Раджеш звіряють графік літніх випробувань «Бімби-1», радіючи тому, як слухняно працює кожен захисний контур нашого проєкту.",
              "Marta, Gena, and Doctor Rajesh review the summer trial schedule for Bimba-1, trading proud grins over how cleanly every protective interlock responds."
            )
          },
          {
            speaker: "nino",
            stage: stage3(
              S("nino", "Молодий кріп і редиска", "Fresh Radishes", "🌱"),
              S("darya", "Хрумтить редискою", "Crunching Radish", "😊"),
              S("sofiya", "Теплична зелень", "Greenhouse Herbs", "🌿")
            ),
            text: L(
              "Софія та Ніно приносять із оранжереї цілу миску хрумкої червоної редиски й зеленої цибулі, і Дар'я задоволено наминає салат за обидві щоки.",
              "Sofiya and Nino carry in a brimming bowl of crisp greenhouse radishes and scallions, and Darya crunches happily into seconds."
            )
          },
          {
            speaker: "valeria",
            stage: stage3(
              S("valeria", "Літній кітель", "Summer Tunic", "📋"),
              S("ostap", "Добрий вечір", "Courteous Nod", "📜"),
              S("bubnov", "Акуратний табель", "Tidy Ledger", "🧮")
            ),
            text: L(
              "Майор Валерія у легкому літньому кітелі підписує дозвіл на вечірні прогулянки до березового гаю без озброєного конвою — довіра на об'єкті говорить сама за себе.",
              "Wearing her light summer tunic, Major Valeria signs off on unescorted evening walks through the birch grove—trust across the monastery now speaks for itself."
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("lev", "Теплий кивок", "Warm Nod", "☕"),
              S("sofiya", "Літній затишок", "Summer Peace", "💛"),
              S("taras", "Надійна варта", "Steady Watch", "🎖️")
            ),
            text: L(
              "Червневе тепло наповнює монастир відчуттям близької розв'язки й заслуженої волі.",
              "Early June warmth fills the monastery vaults with the unmistakable air of approaching resolution and earned freedom."
            )
          }
        ];

      case 26:
        return [
          {
            speaker: "nino",
            bg: "cafeteria",
            music: "summer",
            protagMood: L("Форель із Чусової та суниці", "River Trout & Wild Berries"),
            stage: stage3(
              S("nino", "Смажена форель!", "Pan-Seared Trout!", "🐟"),
              S("sofiya", "Кошик лісових суниць", "Wild Strawberries", "🍓"),
              S("marta", "Бамбукова вудка", "Proud Angler", "🎣")
            ),
            text: L(
              "Середина червня дарує «Столовій №1» царську п'ятничну вечерю: Ніно виносить із кухні пательню золотистої річкової форелі, виловленої з бамбукового помосту на Чусовій, а Софія й Марта ставлять на стіл повний кошик запашних лісових суниць!",
              "Mid-June gifts Stolovaya No. 1 a royal Friday supper: Nino emerges from the kitchen bearing a skillet of golden mountain trout caught off the bamboo river pier, while Sofiya and Marta set down a wicker basket brimming with wild pine-clearing strawberries!"
            )
          },
          {
            speaker: "gena",
            stage: stage3(
              S("gena", "Кінь із рафінаду", "Sugar-Cube Knight", "♟️"),
              S("valeria", "Холодний розрахунок", "Sharp Endgame", "👑"),
              S("cat", "Полює на пішака!", "Stalking a Pawn!", "🐾")
            ),
            text: L(
              "За сусіднім столом після вечері розгоряється бліц-реванш у шахи: Гена відважно атакує позицію майора Валерії, замінивши загубленого коня грудочкою рафінаду, аж раптом кіт Шредінгер одним граційним махом лапи збиває з дошки крайнього пішака!",
              "After supper a fierce blitz-chess rematch erupts at the corner table: Gena boldly storms Major Valeria's kingside using a lump of loaf sugar for a missing knight—right until Comrade Schrodinger swats a flank pawn cleanly off the board with one velvety paw!"
            )
          },
          {
            speaker: "valeria",
            stage: stage3(
              S("gena", "Обурено сміється", "Laughing Protest", "😄"),
              S("valeria", "Гладить кота за вухом", "Scratching Cat's Ear", "😊"),
              S("cat", "Задоволено муркоче", "Smug Purr", "🐱")
            ),
            text: L(
              "«Незалежний арбітр визнав твій фланг слабким, П'ятаков!» — уперше зовсім відкрито сміється Валерія, чухаючи задоволеного Шредінгера за рудим вухом.",
              "\"The independent arbiter ruled your queenside unsound, Pyatakov!\" Valeria laughs openly for everyone to hear, scratching smug Schrodinger behind one ginger ear."
            )
          },
          {
            speaker: "rajesh",
            stage: stage3(
              S("rajesh", "Пригощає суницями", "Passing Berry Bowl", "🍓"),
              S("darya", "Збирає ягоди в жменю", "Palmful of Berries", "😋"),
              S("ostap", "Літня гармонія", "Golden Dusk", "☀️")
            ),
            text: L(
              "Доктор Раджеш передає миску лісових суниць Дар'ї та Остапові: «У кожній ягоді стільки червневого сонця, що вистачить зігріти спогадами десять майбутніх зим!»",
              "Doctor Rajesh passes the earthenware bowl of wild strawberries along to Darya and Ostap: \"Every berry holds enough June sunlight to keep our memories warm across ten future winters!\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("nino", "Ситий тріумф шефа", "Chef's Triumph", "🍷"),
              S("valeria", "М'яка усмішка", "Softened Smile", "✨"),
              S("sofiya", "Суниця біля блюдця", "Berries by My Cup", "🍓")
            ),
            text: L(
              "Софія кладе жменьку найстигліших суниць біля мого підсклянника, поки вечірнє сонце повільно хилиться за соснові хребти.",
              "Sofiya places a handful of the ripest wild strawberries beside my tea glass as golden dusk settles slowly behind the pine ridges."
            )
          }
        ];

      case 27:
        return [
          {
            speaker: "marta",
            bg: "cafeteria",
            music: "lab",
            protagMood: L("Літня гроза і тиха готовність", "June Thunder & Readiness"),
            stage: stage3(
              S("marta", "Звіряє конденсатори", "Capacitor Checklist", "⚡"),
              S("rajesh", "Точний розрахунок", "Harmonic Check", "☀️"),
              S("lev", "Спокійний нагляд", "Master's Approval", "👓")
            ),
            text: L(
              "Над уральськими хребтами котиться далекий червневий грім, озонуючи повітря у відкритих вікнах «Столової №1». За тиждень до фінальних липневих випробувань усі відділи працюють як єдиний годинниковий механізм: Марта й Раджеш півголосом звіряють з професором Бергером ємність конденсаторних батарей.",
              "Distant June thunder rumbles across the Ural peaks, sending cool ozone air through the open casements of Stolovaya No. 1. One week before July's culminating trials, every department meshes like fine clockwork: in hushed shorthand Marta and Rajesh verify capacitor-bank tolerances with Professor Berger."
            )
          },
          {
            speaker: "valeria",
            stage: stage3(
              S("valeria", "Графік зовнішніх постів", "Gate Roster Alignment", "📋"),
              S("taras", "Короткий кивок", "Veteran Nod", "🎖️"),
              S("darya", "Ключі від гаража", "Motor-Pool Keys", "🔑")
            ),
            text: L(
              "Біля самовара майор Валерія та старшина Чумак одним поглядом узгоджують розклад караулів 312-го батальйону на наступний тиждень, а Дар'я спокійно звіряє запас пального для вантажівок і залізничної вітки.",
              "Over by the samovar Major Valeria and Starshina Chumak align next week's 312th Battalion perimeter roster with a single quiet nod while Darya calmly double-checks fuel reserves for the trucks and rail spur."
            )
          },
          {
            speaker: "ostap",
            stage: stage3(
              S("ostap", "Вощений згорток", "Oilcloth Packet", "📜"),
              S("sofiya", "Зав'язує стрічку", "Tying Linen Cord", "🧵"),
              S("klava", "Надійний сховок", "Smuggler's Seal", "📻")
            ),
            text: L(
              "На кутовій лаві професор Остап і Софія загортають у водонепроникну вощену тканину чисті примірники наших віршів і зошитів Кравчука, а Клава ховає резервний пакет під подвійне дно аптечної скриньки.",
              "Along the corner bench Professor Ostap and Sofiya wrap clean onion-skin copies of our poems and Kravchuk notebooks inside waterproof oilcloth while Klava seals a backup packet beneath a false-bottom medical chest."
            )
          },
          {
            speaker: "gena",
            stage: stage3(
              S("gena", "Зріла зібраність", "Mature Composure", "📐"),
              S("bubnov", "Чистий баланс", "Spotless Inventory", "🧮"),
              S("nino", "Чай із м'ятою", "Fresh Mint Tea", "🌿")
            ),
            text: L(
              "Гена без жодної метушні перевіряє резервні запобіжники головного пульта, Бубнов закриває всі складські відомості без жодної нестачі, а Ніно розносить гарячий м'ятний чай.",
              "Without a trace of his old bluster, Gena double-checks the main console's backup fuses, Bubnov closes every supply ledger cleanly to the kopek, and Nino circles the tables pouring fresh mint tea."
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("lev", "Віра в учня", "Deep Pride", "💛"),
              S("valeria", "Непохитна згода", "Silent Pact", "🛡️"),
              S("taras", "Готові до всього", "Ready for Anything", "🎖️")
            ),
            text: L(
              "Яким би шляхом ми не пішли у вирішальну ніч липня — кожна людина в цій залі готова підставити плече.",
              "Whichever path we choose on July's decisive night, every soul in this dining hall stands ready shoulder to shoulder."
            )
          }
        ];

      case 28:
      default:
        return [
          {
            speaker: "sofiya",
            bg: "cafeteria",
            music: "summer",
            protagMood: L("Переддень Івана Купала", "Eve of Ivana Kupala"),
            stage: stage3(
              S("sofiya", "Плете польові трави", "Weaving Meadow Stems", "🌿"),
              S("nino", "Ромашки й материнка", "Chamomile & Oregano", "🌼"),
              S("klava", "Купальські свічки", "Beeswax Tea Lights", "🕯️")
            ),
            text: L(
              "Двадцять восьма, остання п'ятнична вечеря нашої чотирисезонної хроніки пахне річковою м'ятою, чебрецем і диким луговим цвітом! Під краєм дубового стола Софія, Ніно та Клава вже переплітають гнучкі стебла ромашок і звіробою для купальських вінків, готуючи маленькі воскові свічечки.",
              "The twenty-eighth and final Friday supper of our four-season chronicle breathes wild river mint, thyme, and sun-warmed meadow blossoms! Beneath the oak table edge Sofiya, Nino, and Klava test-braid supple stems of chamomile and St. John's wort for Ivana Kupala wreaths beside tiny beeswax candles."
            )
          },
          {
            speaker: "ostap",
            stage: stage3(
              S("ostap", "Слово про папороть", "Midsummer Lore", "🔥"),
              S("rajesh", "Вогні на воді", "River-Lamps Kinship", "☀️"),
              S("marta", "Світлячки в банці", "Firefly Lantern", "✨")
            ),
            text: L(
              "Професор Остап розповідає Раджешу й Марті про вогняний цвіт папороті та вінки на нічній течії, а Раджеш тихо всміхається: «У Бенгалії ми так само пускаємо вогники на вечірню річку — бо вода пам'ятає всі щирі обітниці».",
              "Professor Ostap tells Rajesh and Marta of the mythical midsummer fern blossom and candlelit wreaths drifting on dark water, and Rajesh smiles gently: \"Along Bengal rivers we set little clay lamps afloat the exact same way—for flowing water remembers every honest vow.\""
            )
          },
          {
            speaker: "darya",
            stage: stage3(
              S("darya", "Польова волошка в петлиці", "Cornflower in Tunic", "💙"),
              S("valeria", "Теплий літній спокій", "Unarmed Warmth", "🌸"),
              S("gena", "Світла вдячність", "Quiet Gratitude", "😊")
            ),
            text: L(
              "У петлиці сержанта Дар'ї синіє польова волошка, Гена щиро сміється над жартом Валерії, а сама кураторка дивиться на гамірну залу не як на підзвітний об'єкт, а як на найдорожчих у світі людей.",
              "A blue wild cornflower rests in Sergeant Darya's buttonhole, Gena laughs warmly at a dry quip from Valeria, and the Major looks out over the noisy hall no longer as a guarded facility, but as the dearest company in her life."
            )
          },
          {
            speaker: "lev",
            stage: stage3(
              S("lev", "Зворушений тост", "Fatherly Toast", "💛"),
              S("taras", "Братнє плече", "Brotherhood", "🎖️"),
              S("bubnov", "Розчулено всміхається", "Misty Grin", "☕")
            ),
            text: L(
              "Професор Лев Бергер підводиться зі склянкою бурштинового чаю, і вся їдальня миттєво стихає: «Двадцять вісім тижнів тому ми зустріли осінь за колючим дротом як випадкові бранці. А сьогодні зустрічаємо літо Івана Купала як родина, яку згуртував наш Петро Миколайович».",
              "Professor Lev Berger rises holding his glass of amber tea, and the entire refectory falls into affectionate hush: \"Twenty-eight weeks ago we entered autumn behind barbed wire as scattered captives. Tonight we meet Midsummer's Ivana Kupala as one family—held together by our Petro Mykolaiovych.\""
            )
          },
          {
            speaker: "bolbochan",
            stage: stage3(
              S("sofiya", "Сяючі очі", "Luminous Gaze", "💛"),
              S("lev", "Теплий салют чаєм", "Raising Glass", "☕"),
              S("klava", "Ніжна посмішка", "Fond Smile", "🕯️")
            ),
            text: L(
              "Дзвін шістнадцяти склянок і кухлів лунає під старим монастирським склепінням — попереду остання субота й чарівна ніч Купальських багать.",
              "Sixteen tea glasses and tin mugs chime together beneath the ancient monastery vault—ahead lie one final Saturday and the blazing bonfires of Ivana Kupala night."
            )
          }
        ];
    }
  }

  function buildFridayShiftCallbackBeat(st) {
    const rub = (st && st.rubles) || 0;
    const ensId = st && st.flags && st.flags.lastEnsembleId;
    const talkId = st && st.flags && st.flags.lastTalkChar;

    if (ensId) {
      return {
        speaker: "klava",
        stage: stage3(
          S("klava", "Спільна змова", "Shared Caper", "✨"),
          S("sofiya", "Теплий спогад", "Fond Recall", "☕"),
          S("taras", "Поглядає на дошку", "Eyeing Duty Board", "📋")
        ),
        text: L(
          `Коли посуд прибирають зі столів, Клава, Софія та старшина Чумак ще довго обговорюють нашу спільну пригоду цього тижня: «Отакі вечори й тримають весь Об'єкт-404 докупи, Петре! Перевір кишеню — маєш ${rub} рублів і талонів, а завтра субота: катакомби, баня чи підпільні наряди вже чекають!»`,
          `As trays are cleared away, Klava, Sofiya, and Starshina Chumak linger warmly over this week's shared team gathering: "Nights like that hold all of Object-404 together, Petro! Check your coat—you have ${rub} Rubles in pocket, and Saturday's Catacombs, Banya, and underground quests await tomorrow!"`
        )
      };
    }

    switch (talkId) {
      case "valeria":
        return {
          speaker: "valeria",
          stage: stage3(
            S("klava", "Все помічає", "Noticing Everything", "😏"),
            S("valeria", "Тихий знак уваги", "Subtle Softening", "☕"),
            S("darya", "Вартує біля дверей", "Standing Post", "🛡️")
          ),
          text: L(
            `Біля виходу зі столової майор Валерія на мить затримується поруч зі мною, згадуючи нашу розмову на буденній зміні: «Ваші аргументи цього тижня... не позбавлені логіки, Петре Миколайовичу. У вас на рахунку ${rub} рублів — не встряньте завтра в суботню халепу без мого відома».`,
            `Near the dining hall exit Major Valeria pauses half a step beside me, recalling our weekday conversation: "Your arguments this week were... not entirely devoid of merit, Petro Mykolaiovych. You hold ${rub} Rubles on ledger—try not to land in Saturday trouble tomorrow without my knowledge."`
          )
        };
      case "sofiya":
        return {
          speaker: "sofiya",
          stage: stage3(
            S("ostap", "Добрий усміх", "Warm Smile", "📜"),
            S("sofiya", "Чай із чебрецем", "Thyme Tea Packet", "🌿"),
            S("nino", "Підморгує подрузі", "Friendly Wink", "✨")
          ),
          text: L(
            `Перед тим як розійтися по корпусах, Софія тихо вкладає мені в долоню паперовий згорток сушеного чебрецю на згадку про нашу буденну зміну: «Дякую за тепло цього тижня, Петре... У кишені маєш ${rub} рублів — бережи себе завтра і в катакомбах, і на суботніх чергуваннях».`,
            `Before the hall disperses, Sofiya slips a folded packet of dried thyme into my palm in memory of our weekday shift together: "Thank you for this week's quiet warmth, Petro... You have ${rub} Rubles set aside—take good care of yourself on tomorrow's Saturday adventures."`
          )
        };
      case "darya":
        return {
          speaker: "darya",
          stage: stage3(
            S("taras", "Схвально киває", "Approving Nod", "🎖️"),
            S("darya", "Дружній стусан плечем", "Playful Shoulder Bump", "💪"),
            S("nino", "Сміється поруч", "Laughing Nearby", "😄")
          ),
          text: L(
            `Сержант Дар'я легенько торкається мого плеча після нашого спільного чергування на тижні, ховаючи теплу посмішку: «Гарно попрацювали, Петре Миколайовичу! У кишені ${rub} рублів — якщо завтра підеш у катакомби чи на склад, тільки свисни, прикрию!»`,
            `Sergeant Darya gives my shoulder a gentle comrade tap after our weekday hours together, hiding a warm grin: "Fine shift work this week, Petro Mykolaiovych! You've got ${rub} Rubles in your pocket—if Saturday takes you down to the crypts or the yard tomorrow, just whistle!"`
          )
        };
      case "marta":
        return {
          speaker: "marta",
          stage: stage3(
            S("gena", "Перевіряє схему", "Checking Diagram", "📐"),
            S("marta", "Іскри натхнення", "Sparkling Goggles", "⚡"),
            S("lev", "Лагідний усміх", "Fond Chuckle", "😊")
          ),
          text: L(
            `Марта підбігає до мене з нотатником, досі заряджена енергією нашої буденної зміни на хорах: «Після вашої підказки контур співає як орган, докторе Болбочан! Маєте ${rub} рублів у запасі — завтра субота, саме час для експедиції в підземелля або в баню!»`,
            `Marta bounces over waving her notebook, still buzzing from our weekday shift in the choir loft: "After your pointer our circuit sings like a pipe organ, Doctor Bolbochan! You've got ${rub} Rubles in pocket—tomorrow is Saturday, prime time for catacomb fieldwork or banya steam!"`
          )
        };
      case "klava":
        return {
          speaker: "klava",
          stage: stage3(
            S("bubnov", "Рахує талони", "Counting Coupons", "🧮"),
            S("klava", "Одеський шепіт", "Velvet Whisper", "🎷"),
            S("valeria", "Поглядає здалеку", "Watching Across Hall", "🤨")
          ),
          text: L(
            `Клава, проходячи повз із порожнім підносом, лукаво шепоче мені на вухо після наших посиденьок у котельні: «Досі крутиться в голові наша розмова під джаз, Петре... У гаманці ${rub} рублів — зазирни завтра до суботньої дошки, там є де розгулятися!»`,
            `Gliding past with an empty samovar tray, Klava murmurs in my ear after our weekday hours down by the boiler: "Still smiling over our talk beneath the X-ray jazz, Petro... You hold ${rub} Rubles in your coat—check Saturday's board tomorrow, plenty of profitable mischief awaits!"`
          )
        };
      case "nino":
        return {
          speaker: "nino",
          stage: stage3(
            S("darya", "Теж хоче пиріжка", "Eyeing Pastry", "😋"),
            S("nino", "Гарячий хачапурі-кутик", "Warm Cheese Crust", "🧀"),
            S("rajesh", "Тепла усмішка", "Sunny Smile", "☀️")
          ),
          text: L(
            `Ніно непомітно підсовує до мого підсклянника ще гарячий сирний кутик на згадку про нашу зміну біля печей: «Це тільки для тебе, генацвале! Маєш ${rub} рублів на вихідні — завтра субота, обери собі пригоду до смаку!»`,
            `Nino covertly slides a still-warm triangle of cheese pastry beside my glass in tribute to our weekday shift by the ovens: "Saved strictly for you, genatsvale! With ${rub} Rubles for the weekend and Saturday wide open tomorrow, pick an adventure worthy of good appetite!"`
          )
        };
      case "gena":
        return {
          speaker: "gena",
          stage: stage3(
            S("marta", "Доброзичливий кивок", "Friendly Nod", "⚡"),
            S("gena", "Щира вдячність", "Earnest Thanks", "📐"),
            S("lev", "Гордий за учнів", "Proud Mentor", "☕")
          ),
          text: L(
            `Гена підходить до моєї лави, тримаючи охайно переписаний конспект нашої буденної розмови: «Я двічі перевірив те виведення, Петре Миколайовичу, — тепер жодної похибки! У вас ${rub} рублів у кишені, а завтра суботня дошка нарядів і пригод».`,
            `Gena steps up beside my bench holding a neatly recopied proof from our weekday talk: "I verified that derivation twice over, Petro Mykolaiovych—zero sloppiness left! You've got ${rub} Rubles in pocket, and Saturday's quest roster opens bright and early."`
          )
        };
      case "rajesh":
        return {
          speaker: "rajesh",
          stage: stage3(
            S("sofiya", "Лагідна згода", "Warm Agreement", "💛"),
            S("rajesh", "Аромат кардамону", "Cardamom Glow", "☀️"),
            S("ostap", "Поетичний кивок", "Poetic Nod", "📜")
          ),
          text: L(
            `Доктор Раджеш доливає мені останній ковток пряного чаю, продовжуючи нитку нашої буденної бесіди під зорями: «Твої слова цього тижня додали мені світла, друже Петре. Маєш ${rub} рублів на вихідні — нехай завтрашня субота принесе добру удачу!»`,
            `Doctor Rajesh pours the last fragrant splash of spiced tea into my glass, carrying forward the warmth of our weekday talk: "Your words this week brought real light to my heart, friend Petro. With ${rub} Rubles in pocket, may tomorrow's Saturday quest bring fine fortune!"`
          )
        };
      case "bubnov":
        return {
          speaker: "bubnov",
          stage: stage3(
            S("klava", "Прикриває спину", "Keeping Watch", "😉"),
            S("bubnov", "Конспіративний шепіт", "Hushed Tip-Off", "🥒"),
            S("taras", "Спокійний нагляд", "Steady Eye", "🎖️")
          ),
          text: L(
            `Семен «Балаганов» підсідає на хвилинку після нашої розмови на складі й тихо стукає по рахівниці: «Усе, про що шепотілися на тижні, тримаю під замком, Петре Миколайовичу! Баланс у кишені — ${rub} рублів, а завтра субота для нових маневрів!»`,
            `Semyon 'Balaganov' slips onto the bench corner after our weekday warehouse chat and taps his abacus softly: "Every clue we whispered over this week stays locked tight, Petro Mykolaiovych! Pocket balance stands at ${rub} Rubles—and Saturday opens fresh room to maneuver!"`
          )
        };
      case "lev":
        return {
          speaker: "lev",
          stage: stage3(
            S("gena", "Слухає з повагою", "Respectful Ear", "📐"),
            S("lev", "Мудре благословення", "Mentor's Warmth", "👓"),
            S("sofiya", "Тиха усмішка", "Gentle Smile", "☕")
          ),
          text: L(
            `Професор Лев Бергер тепло тисне мені лікоть на згадку про наш теоретичний семінар цього тижня: «Чудова ясність думки була на нашій зміні, Петре. Відпочиньте від дошки — у вас ${rub} рублів у кишені, а попереду ціла субота живих справ».`,
            `Professor Lev Berger squeezes my elbow warmly in memory of this week's theoretical seminar: "Splendid clarity of thought during our weekday session, Petro. Give the chalkboard a rest tonight—you have ${rub} Rubles in pocket and a full Saturday ahead."`
          )
        };
      case "ostap":
        return {
          speaker: "ostap",
          stage: stage3(
            S("ostap", "Тепле братнє слово", "Poet's Blessing", "📜"),
            S("taras", "Міцний потиск руки", "Firm Handclasp", "🎖️"),
            S("sofiya", "Світлий погляд", "Warm Gaze", "🕯️")
          ),
          text: L(
            `Професор Остап і старшина Чумак проводжають мене до дверей після наших вечірніх бесід біля барачної грубки: «Спасибі за щире слово цього тижня, козаче! Маєш у кишені ${rub} рублів — погляньмо, яку пригоду приготувала субота».`,
            `Professor Ostap and Starshina Chumak walk me to the doorway after our weekday talks beside the barracks stove: "Thank you for an honest word by the fire this week, Cossack! With ${rub} Rubles in your coat, let's see what adventure Saturday holds tomorrow."`
          )
        };
      case "cat":
        return {
          speaker: "cat",
          stage: stage3(
            S("sofiya", "Гладить котика", "Petting Ginger Fur", "💛"),
            S("cat", "Вдячне муркотіння", "Approving Purr", "🐾"),
            S("marta", "Сміється поруч", "Cheerful Grin", "✨")
          ),
          text: L(
            `Товариш Шредінгер вистрибує мені просто на коліна й голосно муркоче після нашого затишного чергування біля теплих радіоламп («Мр-р-няу!»), а Софія всміхається: «Головний інспектор задоволений! У кишені ${rub} рублів — попереду суботні пригоди».`,
            `Comrade Schrodinger hops straight onto my knee with a resonant purr after our quiet weekday shift beside the warm vacuum tubes ("Mrr-meow!"), while Sofiya chuckles: "Chief Inspector approved! You hold ${rub} Rubles in pocket for tomorrow's Saturday adventures."`
          )
        };
      default:
        return {
          speaker: "bolbochan",
          stage: stage3(
            S("klava", "Вечірній самовар", "Evening Samovar", "☕"),
            S("lev", "Добра ніч", "Warm Goodnight", "😊"),
            S("taras", "Суботній розклад", "Saturday Roster", "📋")
          ),
          text: L(
            `П'ятничний вечір у «Столовій №1» завершується дружнім гомоном біля самовара (у кишені ${rub} рублів і талонів). Завтра субота — час спуститися в катакомби, завітати до кедрової бані, допомогти на кухні або провернути підпільний квест!`,
            `Friday evening winds down in warm conversation around the Stolovaya No. 1 samovar (${rub} Rubles in pocket). Tomorrow is Saturday—time to explore the 1775 Church Catacombs, hit the Cedar Banya, help in the Kitchen, or run an underground Sharashka Quest!`
          )
        };
    }
  }

  if (window.STORY_SCENES && window.STORY_SCENES.week_after_weekday) {
    window.STORY_SCENES.week_after_weekday.lines = function (st) {
      const safeSt = st || { week: 1, rubles: 0, flags: {} };
      const wk = Math.max(1, Math.min(28, safeSt.week || 1));
      const sceneBeats = buildFridayStolovayaWeek(wk, safeSt);
      return sceneBeats.concat([buildFridayShiftCallbackBeat(safeSt)]);
    };
  }

  // ===========================================================================
  // 3. SATURDAY NIGHT BARRACKS SAMOVAR ENSEMBLE DEBRIEF (week_after_quest)
  // ===========================================================================
  function buildSaturdaySamovarBeats(qid) {
    const id = String(qid || "");

    if (id.indexOf("cb_crypt_") === 0) {
      return [
        {
          speaker: "ostap",
          bg: "barracks",
          music: "noir",
          protagMood: L("Пил катакомб і гарячий чай", "Crypt Dust & Samovar Tea"),
          stage: stage3(
            S("ostap", "Розглядає козацький знак", "Studying 1775 Sketch", "🕯️"),
            S("marta", "Крутить ектоплазмометр", "Calibrating Ghost Meter", "⚡"),
            S("valeria", "Струшує вапняк із плаща", "Brushing Off Limestone", "😳")
          ),
          text: L(
            "Суботній вечір збирає нас навколо мідного самовара в теплому бараці ще в крейдяному пилу церковних катакомб тисяча сімсот сімдесят п'ятого року. Професор Остап підносить до гасової лампи замальовку запорозького хреста з підземелля: «Ви тільки подумайте, друзі — під самим нашим реактором два століття мовчала жива козацька пам'ять!»",
            "Saturday night gathers us around the glowing brass barracks samovar still dusted with limestone from the 1775 church catacombs. Professor Ostap holds a charcoal rubbing of a Zaporozhian cross close to the lantern: \"Just think of it, friends—two centuries of living Cossack memory waiting silently right beneath our reactor hall!\""
          )
        },
        {
          speaker: "marta",
          stage: stage3(
            S("ostap", "Уважно слухає", "Listening Fondly", "📜"),
            S("marta", "Азарт мисливиці на привидів", "Ghost-Hunter Glee", "👻"),
            S("valeria", "Сердитий рум'янець", "Defensive Blush", "🤨")
          ),
          text: L(
            "Марта захоплено стукає пальцем по склу свого саморобного індикатора: «А стрибок іонізації біля блакитної арки бачили?! Клянуся котушкою Тесли, коли у темряві зашелестіло, хтось у офіцерській шинелі вчепився докторові Болбочану в рукав обома руками!»",
            "Marta taps the dial of her homemade ionization gauge with triumphant glee: \"And did you see that spike beside the blue crypt arch?! I swear by Tesla's coil, when the draft whispered in the dark, somebody in an officer's greatcoat grabbed Doctor Bolbochan's sleeve with both hands!\""
          )
        },
        {
          speaker: "valeria",
          stage: stage3(
            S("klava", "Хихоче з чайником", "Giggling With Teapot", "😏"),
            S("valeria", "П'є чай з гідністю", "Dignified Sip", "☕"),
            S("cat", "Муркоче на колінах", "Purring Calmly", "🐾")
          ),
          text: L(
            "Валерія гордо випростує спину над паруючим підсклянником: «Я перевіряла цілісність рукава головного фізика в умовах обмеженої видимості, Ліндман! І якщо Крутов після наших підземель ще тиждень гикатиме від кожного протягу — вважатимемо суботній рейд успішним».",
            "Valeria straightens regally over her steaming tea glass: \"I was verifying the structural integrity of the Chief Physicist's coat under zero-visibility conditions, Lindemann! And if old vaults give Moscow careerists cold feet for a month, tonight's reconnaissance succeeded admirably.\""
          )
        }
      ];
    }

    if (id.indexOf("cb_banya_boys_") === 0) {
      return [
        {
          speaker: "taras",
          bg: "barracks",
          music: "cossack",
          protagMood: L("Після стоп'ятиградусної пари!", "Rosy From 105-Degree Steam!"),
          stage: stage3(
            S("taras", "Ріже перчене сало!", "Slicing Peppered Salo!", "🥓"),
            S("ostap", "Повстяна шапка бані", "Felt Banya Hat", "🧖‍♂️"),
            S("rajesh", "Рум'яний і щасливий", "Glowing From Steam", "☀️")
          ),
          text: L(
            "Після богатирської чоловічої парилки на сто п'ять градусів барачний стіл біля самовара перетворюється на козацький курінь! Старшина Чумак тонкими сніжно-білими скибками нарізає полтавське сало з чорним перцем і часником на житній хліб: «З легкою парою, панове фізики! Такий березовий віник сто хвороб із кісток виганяє!»",
            "Fresh off a heroic hundred-and-five-degree men's cedar steam session, the barracks samovar table feels like a Zaporozhian camp! Starshina Chumak slices snowy Poltava salo with cracked pepper and raw garlic onto dark rye: \"Fine steam tonight, gentlemen physicists! Birch veniki like those drive a hundred winters straight out of a man's bones!\""
          )
        },
        {
          speaker: "rajesh",
          stage: stage3(
            S("taras", "Підсовує часник", "Passing Garlic Clove", "🧄"),
            S("rajesh", "П'є квас і чай", "Loving the Ritual", "☕"),
            S("gena", "Розпарений до вух", "Steamed Crimson", "😄")
          ),
          text: L(
            "Доктор Раджеш, загорнутий у вишитий рушник поверх сорочки, блаженно примружується над гарячим чаєм: «Неймовірна філософія контрастів! У Калькутті спека приходить із неба, а тут ви самі створюєте тропічний мусон на верхній полиці — і занурюєтеся в крижану купіль!»",
            "Draped in an embroidered linen towel over his collar, Doctor Rajesh beams blissfully above his steaming mug: \"What a magnificent philosophy of contrasts! In Calcutta heat descends from the sky, whereas here you brew your own tropical monsoon on the top cedar bench—then leap straight into ice water!\""
          )
        },
        {
          speaker: "ostap",
          stage: stage3(
            S("bubnov", "Наливає другу склянку", "Refilling Glasses", "🥒"),
            S("ostap", "Теплий братній тост", "Brotherhood Toast", "📜"),
            S("gena", "Гордий за витримку", "Proudly Unfazed", "✨")
          ),
          text: L(
            "Професор Остап, Гена й Семен Бубнов цокаються зі мною підсклянниками — після такої братньої бані і спина рівніша, і жоден ревізор не витримає нашого жару.",
            "Professor Ostap, Gena, and Semyon Bubnov clink silver tea holders against mine—after brotherhood steam like tonight's, every spine stands taller and no bureaucrat on earth can outlast our heat."
          )
        }
      ];
    }

    if (id.indexOf("cb_banya_mix_") === 0) {
      return [
        {
          speaker: "klava",
          bg: "barracks",
          music: "comedy",
          protagMood: L("Незворушні вуса після конфузу", "Unshakeable Gentleman Poise"),
          stage: stage3(
            S("klava", "Вдає цілковиту невинність", "Mock Innocence", "😇"),
            S("sofiya", "Ховає щоки за чашкою", "Hiding Rosy Cheeks", "😳"),
            S("darya", "Бурчить на годинник", "Grumbling at Clock", "♨️")
          ),
          text: L(
            "Біля суботнього самовара в бараці панує підозріло рум'яна тиша після грандіозної плутанини з розкладом жіночої та чоловічої бані! Клава з ангельським виглядом протирає чайник: «Ну хто ж міг подумати, дівчата, що пружина в банному годиннику поспішає рівно на сорок хвилин?»",
            "Around the Saturday night barracks samovar hangs a suspiciously rosy hush following tonight's catastrophic schedule mix-up at the cedar banya! Klava buffs the teapot with angelic poise: \"Honestly, girls, how could anyone foresee the banya wall clock running forty minutes fast?\""
          )
        },
        {
          speaker: "darya",
          stage: stage3(
            S("valeria", "П'є чай не підводячи очей", "Eyes Fixed on Tea", "😳"),
            S("darya", "Погрожує Клаві ложкою", "Pointing Teaspoon", "😤"),
            S("nino", "Хихоче в хустинку", "Giggling Into Shawl", "🤭")
          ),
          text: L(
            "Дар'я червоніє до коренів волосся, а Валерія ховає погляд за підсклянником: «На сорок хвилин із твоєю викруткою в механізмі, Зайцева! Добре хоч Петро Миколайович у своїй повстяній шапці повівся як справжній лицар і навіть оком не моргнув у парі!»",
            "Darya blushes to her hairline while Valeria stares fixedly into her tea glass: \"Forty minutes fast with your screwdriver marks on the pendulum, Zaitseva! Thank goodness Petro Mykolaiovych kept true gentlemanly discipline in his felt hat without blinking through the steam!\""
          )
        },
        {
          speaker: "sofiya",
          stage: stage3(
            S("sofiya", "Ніжний вдячний погляд", "Shy Grateful Glance", "💗"),
            S("marta", "Протирає запітнілі окуляри", "Wiping Fogged Lenses", "⚡"),
            S("klava", "Лукаво підморгує", "Mischievous Wink", "😉")
          ),
          text: L(
            "Софія тихо подає мені чашку липового чаю, Марта досі протирає запітнілі окуляри, а Клава шепоче, що завтрашній недільний ранок після такої легкої пари обіцяє бути особливо цікавим.",
            "Sofiya shyly passes me a cup of linden tea while Marta wipes lingering steam off her lenses and Klava whispers that Sunday morning promises especially lively invitations after tonight."
          )
        }
      ];
    }

    if (id === "q_carpathian_feast") {
      return [
        {
          speaker: "nino",
          bg: "barracks",
          music: "tender",
          protagMood: L("Тепло карпатської ватри", "Carpathian Hearth Glow"),
          stage: stage3(
            S("nino", "Захват кулінарки", "Chef's Reverence", "🍲"),
            S("sofiya", "Смак рідних гір", "Warm Mountain Memory", "💛"),
            S("taras", "Ситий і задоволений", "Contented Sigh", "🎖️")
          ),
          text: L(
            "Біля вечірнього самовара весь барак досі вдихає дивовижний аромат нашої карпатської гостини — гуцульського баноша з овечою бринзою та білими грибами, гострого бограча і золотих дерунів! Ніно урочисто тисне мені руку: «Петре, цей сметанний банош на відкритому вогні — чиста поезія високих полонин!»",
            "Around the evening samovar the whole barracks still savors the lingering aroma of our Carpathian feast—velvety Hutsul banosh with sheep brynza and porcini, smoky bograch stew, and crispy golden deruny! Nino shakes my hand solemnly: \"Petro, slow-stirring cornmeal in sour cream like that is pure mountain poetry!\""
          )
        },
        {
          speaker: "rajesh",
          stage: stage3(
            S("rajesh", "Записує рецепт бограча", "Copying Bograch Recipe", "🌶️"),
            S("ostap", "Пісня про Верховину", "Humming Verkhovyna", "🎶"),
            S("sofiya", "Розливає трав'яний чай", "Pouring Mountain Tea", "🌿")
          ),
          text: L(
            "Доктор Раджеш старанно записує в нотатник пропорції паприки для закарпатського бограча під диктування професора Остапа: «Коли повернемося у великий світ, я неодмінно приготую цю страву своїм колегам над Хуглі!»",
            "Doctor Rajesh carefully copies the paprika ratios for Transcarpathian bograch into his pocket notebook at Professor Ostap's dictation: \"The day we step back into the wide world, I am cooking this cauldron stew for my colleagues beside the Hooghly!\""
          )
        },
        {
          speaker: "sofiya",
          stage: stage3(
            S("sofiya", "Сердечна вдячність", "Heartfelt Warmth", "💛"),
            S("taras", "Підіймає кухоль", "Toasting Home", "☕"),
            S("nino", "Сяючі очі", "Radiant Smile", "✨")
          ),
          text: L(
            "Софія розливає запашний карпатський чай із материнки, і серед уральських мурів кожен із нас почувається так, ніби посидів біля живої смерекової ватри вдома.",
            "Sofiya pours fragrant wild-oregano tea from the samovar pot, and inside stone Ural walls every heart feels warmed by a sprucewood mountain hearth."
          )
        }
      ];
    }

    if (id === "q_potatoes" || id === "q_varenyky" || id === "q_bakery" || id === "q_cutlery") {
      return [
        {
          speaker: "nino",
          bg: "barracks",
          music: "comedy",
          protagMood: L("Кухонні трофеї суботи", "Midnight Kitchen Spoils"),
          stage: stage3(
            S("nino", "Тарілка гарячої здоби", "Warm Kitchen Platter", "🥟"),
            S("sofiya", "Задоволена зміною", "Warm Apron Glow", "☕"),
            S("darya", "Наминає окраєць", "Enjoying Fresh Crust", "😋")
          ),
          text: L(
            "Після нашого суботнього трудового десанту в монастирському харчоблоці та пекарні Ніно й Софія урочисто заносять до вечірнього самовара рушник із гарячими кухонними трофеями — пухкими варениками, свіжою хлібною скоринкою і печеною картоплею з кропом!",
            "Following our Saturday work detail in the monastery kitchen and bread ovens, Nino and Sofiya march up to the barracks samovar carrying an embroidered towel heaped with warm culinary spoils—plump varenyky, crisp oven crusts, and dill-roasted potatoes!"
          )
        },
        {
          speaker: "darya",
          stage: stage3(
            S("nino", "Щедра господиня", "Generous Hostess", "✨"),
            S("darya", "Хвалить головного фізика", "Impressed Nod", "💪"),
            S("bubnov", "Блискучі ложки", "Counted Spoons", "🥄")
          ),
          text: L(
            "Дар'я з повагою киває мені над кухлем чаю, а Бубнов сяє від щастя, що весь кухонний інвентар зійшовся до останньої ложки: «Рідко побачиш керівника проєкту, який не цурається ані печі, ані мішків із борошном!»",
            "Darya nods appreciatively across her tea mug while Bubnov beams over every spoon and ration sack tallying clean: \"Not every chief theorist rolls up his sleeves beside the bread ovens without a word of complaint!\""
          )
        },
        {
          speaker: "sofiya",
          stage: stage3(
            S("sofiya", "Подає гарячий чай", "Passing Hot Glass", "💛"),
            S("nino", "Дружній тост", "Warm Toast", "🫓"),
            S("cat", "Нюхає сметану", "Sniffing Sour Cream", "🐾")
          ),
          text: L(
            "Під тихе гудіння самовара і муркотіння кота Шредінгера зароблені чесною працею рублі гріють кишеню перед недільним вихідним.",
            "Beside the humming brass samovar and Comrade Schrodinger's contented purr, honestly earned Rubles warm my coat pocket ahead of Sunday leave."
          )
        }
      ];
    }

    if (id === "q_ribs" || id === "q_samizdat" || id === "q_spirit" || id === "q_wiretap") {
      return [
        {
          speaker: "klava",
          bg: "barracks",
          music: "jazz",
          protagMood: L("Чиста підпільна робота", "Clean Underground Tradecraft"),
          stage: stage3(
            S("klava", "Блакитна платівка", "X-Ray Disc Glint", "🎷"),
            S("ostap", "Цигаркові аркуші", "Samizdat Sheets", "📕"),
            S("bubnov", "Чарочка для протирки", "Rectified Spirit Vial", "🧪")
          ),
          text: L(
            "Коли двері барака щільно зачиняються на засув, біля суботнього самовара тихо оживає наше підпілля: Клава крутить на патефоні свіжонарізаний джаз «на ребрах», а професор Остап ховає під палітурку сухі цигаркові аркуші самвидаву.",
            "Once the heavy barracks bolt slides shut, our quiet underground comes alive beside the Saturday samovar: Klava spins a freshly etched blue X-ray jazz disc at whisper volume while Professor Ostap slips dry onion-skin samizdat sheets inside a cloth binding."
          )
        },
        {
          speaker: "bubnov",
          stage: stage3(
            S("klava", "Задоволений прищур", "Smuggler's Grin", "😏"),
            S("bubnov", "Шепіт полегшення", "Relieved Whisper", "🧮"),
            S("taras", "Вартує біля вікна", "Window Watch", "🛡️")
          ),
          text: L(
            "Семен Бубнов капнув краплю чистого лабораторного ректифікату в трав'яний бальзам для зігріву, а старшина Чумак біля вікна схвально киває: «Жоден провід у стіні нас більше не підслухає — чиста робота, Петре Миколайовичу!»",
            "Semyon Bubnov measures a medicinal drop of lab-rectified spirit into herbal tea while Starshina Chumak nods approval from the frosted casement: \"Not a single hidden wire in the plaster hears us tonight—spotless tradecraft, Petro Mykolaiovych!\""
          )
        },
        {
          speaker: "ostap",
          stage: stage3(
            S("ostap", "Вдячний потиск", "Grateful Clasp", "📜"),
            S("klava", "Ховає виручку", "Slipping Rubles", "🎟️"),
            S("sofiya", "Спокійний вогник", "Warm Candlelight", "🕯️")
          ),
          text: L(
            "Клава тихо відраховує мою частку виручених рублів і талонів, а Остап дякує за ще один врятований ковток вільного слова й музики.",
            "Klava quietly counts my share of contraband Rubles into my palm while Ostap thanks me for keeping free verse and free music breathing another week."
          )
        }
      ];
    }

    if (id === "q_coats" || id === "q_armwrestle" || id === "q_play" || id === "q_tram" || id === "q_pipes" || id === "q_cat") {
      return [
        {
          speaker: "taras",
          bg: "barracks",
          music: "comedy",
          protagMood: L("Повага батальйону й барака", "Battalion & Barracks Cheer"),
          stage: stage3(
            S("taras", "Міцне рукостискання", "Veteran Handshake", "🎖️"),
            S("darya", "Широка посмішка", "Broad Grin", "💪"),
            S("cat", "Виблискує шерстю", "Pampered Whiskers", "🐱")
          ),
          text: L(
            "Вечір біля суботнього самовара гуде дружніми оплесками! Старшина Чумак і сержант Дар'я наливають мені найміцнішого чаю з брусницею: «Увесь триста дванадцятий батальйон і половина Зарічного сьогодні тільки про вашу суботню виручку й говорять, Петре Миколайовичу!»",
            "Saturday evening around the barracks samovar rings with warm applause! Starshina Chumak and Sergeant Darya pour me the strongest cup of lingonberry tea: \"Half of Zarechny and every soldier in the 312th Battalion are talking up your Saturday handiwork tonight, Petro Mykolaiovych!\""
          )
        },
        {
          speaker: "gena",
          stage: stage3(
            S("gena", "Захоплено жестикулює", "Animated Recap", "😄"),
            S("marta", "Лагодить інструмент", "Tinkering Happily", "🔧"),
            S("cat", "Спить біля самовара", "Dozing by Brass Urn", "🐾")
          ),
          text: L(
            "Гена з Мартою жваво переповідають подробиці сьогоднішнього дня всім, хто чергував у лабораторії, а кіт Шредінгер поважно дрімає просто біля теплого крана самовара.",
            "Gena and Marta eagerly recount every highlight of today's outing for the lab-shift crew while Comrade Schrodinger snoozes regally beside the warm brass tap."
          )
        },
        {
          speaker: "darya",
          stage: stage3(
            S("taras", "Гордий за друга", "Proud Comrade", "🎖️"),
            S("darya", "Дружній кивок", "Warm Nod", "✨"),
            S("gena", "Доливає окріп", "Topping Off Tea", "☕")
          ),
          text: L(
            "Субота минула з користю для людей і гаманця — а попереду вже світає довгоочікуваний недільний вихідний.",
            "Saturday paid off handsomely for both our comrades and our pocketbook—and a well-earned Sunday pass awaits at dawn."
          )
        }
      ];
    }

    return [
      {
        speaker: "lev",
        bg: "barracks",
        music: "tender",
        protagMood: L("Тихий суботній самовар", "Quiet Saturday Samovar"),
        stage: stage3(
          S("lev", "Спокійний вечір", "Peaceful Evening", "☕"),
          S("rajesh", "Кардамон і сухарі", "Spiced Tea & Rusks", "☀️"),
          S("klava", "Підбиває підсумки", "Weekend Tally", "✨")
        ),
        text: L(
          "Після надійної суботньої зміни біля «Бімби-1» та швидкої березової пари в бані ми збираємося в бараці навколо співаючого мідного самовара. Професор Бергер із приємністю вдихає пару: «Немає кращого лікування після довгого тижня формул, ніж чесна пара і добра компанія».",
          "After a steady Saturday overtime shift beside Bimba-1 and a brisk birch steam in the banya, we gather in the barracks around the singing brass samovar. Professor Berger inhales the fragrant vapor fondly: \"No finer tonic exists after six days of equations than honest steam and trusted company.\""
        )
      },
      {
        speaker: "rajesh",
        stage: stage3(
          S("lev", "Лагідна згода", "Fond Nod", "😊"),
          S("rajesh", "Ділить медові пряники", "Sharing Gingerbread", "🍯"),
          S("klava", "Підморгує Петру", "Playful Wink", "😉")
        ),
        text: L(
          "Доктор Раджеш ділить між усіма медові пряники, а Клава схвально зазначає, що наш спокійний суботній графік і підозру особвідділу приспав, і преміальні рублі в кишеню додав.",
          "Doctor Rajesh shares honey gingerbread around the circle while Klava notes approvingly that a clean Saturday shift both lulled Special Section eyes and padded our Ruble pocket."
        )
      },
      {
        speaker: "klava",
        stage: stage3(
          S("klava", "Нагадує про неділю", "Eyeing Sunday Passes", "🎟️"),
          S("sofiya", "Прасує комірець", "Neatening Coat", "💛"),
          S("rajesh", "Тепла посмішка", "Sunny Grin", "☕")
        ),
        text: L(
          "«А тепер висипайся, пане головний фізику, — лукаво всміхається Клава біля дверей, — бо вже завтра зранку відкривають недільні перепустки за прохідну!»",
          "\"Get a good night's sleep now, Chief Physicist,\" Klava grins by the doorway, \"because bright and early tomorrow morning the Sunday town passes open!\""
        )
      }
    ];
  }

  if (window.STORY_SCENES && window.STORY_SCENES.week_after_quest) {
    window.STORY_SCENES.week_after_quest.bg = "barracks";
  }

  window.weaveScene("week_after_quest", function (_base, st) {
    const wk = st.week || 1;
    const rub = st.rubles || 0;
    const qid = st.flags && st.flags.lastQuestId;
    const samovarBeats = buildSaturdaySamovarBeats(qid);

    if ((st.suspicion || 0) >= 80) {
      return samovarBeats.concat([
        {
          speaker: "valeria",
          bg: seasonalCloisterBg(wk),
          music: "noir",
          sfx: "stamp",
          protagMood: L("Карантин НКВС!", "NKVD Lockdown!"),
          stage: stage3(
            S("taras", "Блокована брама", "Barred Gatehouse", "🚨"),
            S("valeria", "Крижана тривога", "Urgent Lockdown", "📋"),
            null
          ),
          text: L(
            `На світанку неділі біля прохідної спалахує червоний сигнал тривоги — ОСОБЛИВИЙ РЕЖИМ НКВС (підозра ${st.suspicion} відсотків)! Майор Валерія перехоплює мене біля варти старшини Чумака: «Усі вихідні перепустки до Зарічного-404 скасовано, Болбочан! Вартові не випустять вас за мури — негайно знизьте підозру, доки особвідділ не підписав ордер на Колиму!»`,
            `At Sunday dawn a red lockdown lantern flashes at the gatehouse—ARTICLE 58 NKVD LOCKDOWN (Suspicion ${st.suspicion}%)! Major Valeria intercepts me beside Starshina Chumak's sentry post: "All weekend passes to Zarechny-404 have been revoked, Bolbochan! Armed sentries bar the gate—you must lower suspicion immediately before a Kolyma warrant is signed!"`
          )
        }
      ]);
    }

    const sundayBg = wk >= 21 ? "river" : seasonalCloisterBg(wk);
    const sundayMusic = wk >= 21 ? "summer" : "jazz";
    return samovarBeats.concat([
      {
        speaker: "bolbochan",
        bg: sundayBg,
        music: sundayMusic,
        protagMood: L("Недільний ранок і перепустка", "Brushing Coat Lapels"),
        stage: stage3(
          S("klava", "Свіжі перепустки", "Weekend Passes Open", "🎟️"),
          null,
          S("rajesh", "Бажає гарного дня", "Warm Sunday Wish", "☀️")
        ),
        text: L(
          wk >= 21
            ? `Недільний ранок сяє літнім золотом над берегами Чусової та мурами монастиря! Клава й доктор Раджеш махають мені біля сонячної прохідної: відкрито вихідні перепустки до Зарічного-404, човнової пристані та кедрової бані (у кишені ${rub} рублів). Кого запросити на недільне побачення сьогодні?`
            : `Недільний ранок світає ясно й бадьоро над закритим містом Зарічний-404! Клава й доктор Раджеш зустрічають мене біля прохідної: відкрито вихідні перепустки в місто та теплу кедрову баню (у кишені ${rub} рублів). Кого запросити на прогулянку сьогодні?`,
          wk >= 21
            ? `Sunday morning blazes golden and warm across the Chusovaya River and monastery walls! Klava and Doctor Rajesh wave from the sunlit gatehouse: weekend passes to Zarechny-404, the Chusovaya River Pier, and the Cedar Banya are open (${rub} Rubles in pocket). Who should I invite out today?`
            : `Sunday morning dawns crisp and bright over Closed Town Zarechny-404! Klava and Doctor Rajesh greet me near the gatehouse: weekend passes into town and the warm Cedar Banya are open (${rub} Rubles in pocket). Who should I invite out today?`
        )
      }
    ]);
  });

  // ===========================================================================
  // 4. SUNDAY EVENING GATEHOUSE RETURN (week_end_step)
  // ===========================================================================
  const PARTNER_GATEHOUSE_GOODNIGHT = {
    valeria: {
      uk: "Біля самої арки прохідної Валерія стишує крок, поправляє комір шинелі й говорить майже пошепки, щоб не почув вартовий: «Дякую за сьогоднішній вихід, Петре... До понеділка ми знову майор і підслідний фізик, але цей вечір я запам'ятаю».",
      en: "Just inside the gatehouse arch Valeria slows her stride, straightens her greatcoat collar, and murmurs low enough to elude the sentry log: \"Thank you for today's outing, Petro... Come Monday morning we are Major and prisoner-physicist again, yet tonight stays with me.\""
    },
    sofiya: {
      uk: "У сутінках під монастирською аркою Софія на мить затримує теплі пальці на моєму рукаві: «Як спокійно на серці після нашої неділі, Петре... На добраніч — нехай новий тиждень буде до нас лагідним».",
      en: "In the lantern dusk beneath the monastery arch, Sofiya lets her warm fingers linger a heartbeat on my coat sleeve: \"How peaceful my heart feels after our Sunday together, Petro... Goodnight—may the coming week treat us gently.\""
    },
    darya: {
      uk: "Біля хвіртки Дар'я раптом ніяковіє, виструнчується по-військовому й тут-таки щиро всміхається: «Супровід завершено без пригод, Петре Миколайовичу! Чесно кажучи... це була найкраща неділя в усьому гарнізоні».",
      en: "Beside the postern gate Darya suddenly blushes, snaps to habit-formed attention, then breaks into a radiant grin: \"Escort concluded without incident, Petro Mykolaiovych! Truth be told... best Sunday leave in the entire garrison.\""
    },
    marta: {
      uk: "Марта сонливо позіхає під вечірнім ліхтарем, але її очі за скельцями окулярів світяться щастям: «Голова аж гуде від нових ідей після нашої прогулянки, докторе Болбочан! Побачимося завтра біля конденсаторів!»",
      en: "Marta stifles a sleepy yawn beneath the gatehouse lantern, eyes still sparkling behind her lenses: \"My head is positively humming with fresh ideas after today's outing, Doctor Bolbochan! See you tomorrow by the capacitor bank!\""
    },
    klava: {
      uk: "Клава легенько торкається мого лацкана під вечірнім ліхтарем прохідної й дарує оксамитову одеську усмішку: «Оце була неділя з розмахом, пане головний фізику. Солодких снів — а про решту подбає Клава».",
      en: "Klava brushes invisible lint from my lapel under the amber gatehouse lamp with a velvet Odessa smile: \"Now that was a Sunday with real style, Chief Physicist. Sweet dreams tonight—Klava has tomorrow's angles covered.\""
    },
    nino: {
      uk: "Під вечірнім дзвоном Ніно стає навшпиньки й тихо шепоче мені біля дверей корпусу: «У моєму серці після сьогоднішнього вечора тепліше, ніж у липневому Тбілісі, Петре. Добраніч, дорогий!»",
      en: "As the curfew bell chimes, Nino rises briefly onto tiptoe by the wing doorway to whisper: \"After tonight my heart feels warmer than Tbilisi in July, Petro. Sleep well, my dear!\""
    },
    gena: {
      uk: "Біля східців гуртожитку Гена ще раз міцно тисне мені руку, ховаючи щасливий усміх у комір пальта: «Спасибі за сьогодні, Петре Миколайовичу. Завтра зранку я першим буду біля дошки!»",
      en: "At the dormitory steps Gena shakes my hand firmly once more, ducking a happy grin into his coat collar: \"Thank you for today, Petro Mykolaiovych. Come morning bell I will be first at the chalkboard!\""
    },
    rajesh: {
      uk: "Під першими вечірніми зорями доктор Раджеш легенько вклоняється, приклавши долоню до грудей: «Дякую за прекрасну неділю, Петре. Після таких годин жодна ніч не здається холодною».",
      en: "Beneath the first evening stars Doctor Rajesh offers a warm inclination of his head, palm over heart: \"Thank you for a luminous Sunday, Petro. After hours like today's, not even a Ural night feels cold.\""
    }
  };

  function buildGatehouseReturnBeats(st, wk, count) {
    const bg = seasonalCloisterBg(wk);
    const music = wk >= 21 ? "summer" : "tender";
    const rawPid = st.flags && st.flags.lastDatePartner;
    const hadDateToday =
      rawPid &&
      PARTNER_GATEHOUSE_GOODNIGHT[rawPid] &&
      (st.flags.lastDateWeek === undefined || st.flags.lastDateWeek === wk);

    const sentry = rawPid === "darya" ? "taras" : wk % 2 === 0 ? "darya" : "taras";
    const owls = ["klava", "valeria", "lev", "cat"].filter(function (c) {
      return c !== rawPid && c !== sentry;
    });
    const owl = owls[wk % owls.length] || "lev";

    if (hadDateToday) {
      const b1 = {
        speaker: sentry,
        bg: bg,
        music: music,
        protagMood: L("Вечірнє повернення за браму", "Twilight Gatehouse Return"),
        stage: stage3(
          S(sentry, "Перевіряє перепустку", "Checking Gate Pass", "🏮"),
          S(rawPid, "Теплий вечірній настрій", "Warm Twilight Glow", "💗"),
          S(owl, "Нічна варта у дворі", "Evening Stroll", "🌙")
        ),
        text:
          sentry === "taras"
            ? L(
                "Коли вечірні сутінки опускаються на Зарічний-404 і ми вдвох повертаємося крізь ковану браму Свято-Миколаївського монастиря, старшина Чумак із доброю усмішкою у вусах відмічає наші перепустки під ліхтарем: «Якраз за дві хвилини до вечірнього дзвону, молодці! Проходьте в тепло».",
                "As Sunday twilight settles over Zarechny-404 and the two of us step back through St. Nicholas Monastery's wrought-iron gatehouse, Starshina Chumak logs our passes under the lantern with a fond twinkle behind his mustache: \"Two minutes clear of curfew bell—fine timing! Step right inside where it's warm.\""
              )
            : L(
                "Сутінки огортають монастирську браму, коли ми повертаємося з недільної прогулянки якраз перед вечірнім обходом. Сержант Дар'я біля вартового ліхтаря уважно штампує наші перепустки й тепло всміхається: «Вчасно повернулися, все спокійно на периметрі — заходьте грітися!»",
                "Blue dusk wraps the monastery gatehouse as we return from our Sunday outing just ahead of curfew rounds. Beside the sentry lantern Sergeant Darya stamps our passes and offers a warm comrade grin: \"Right on schedule and all quiet along the wall—head inside and warm up!\""
              )
      };

      const gn = PARTNER_GATEHOUSE_GOODNIGHT[rawPid];
      const b2 = {
        speaker: rawPid,
        bg: bg,
        stage: stage3(
          S(sentry, "Тактовно відвертається", "Tactfully Turning Away", "🏮"),
          S(rawPid, "Тихе прощання", "Soft Goodnight", "✨"),
          S(owl, "Теплий погляд здалеку", "Gentle Smile Nearby", "🌙")
        ),
        text: L(gn.uk, gn.en)
      };

      if (count === 2) return [b1, b2];

      const b3 =
        owl === "cat"
          ? {
              speaker: "cat",
              bg: bg,
              stage: stage3(
                S(sentry, "Зачиняє засув брами", "Bolting the Gate", "🔑"),
                S("cat", "Веде до корпусу", "Escorting Home", "🐾"),
                null
              ),
              text: L(
                `Вечірній дзвін лунає над банями монастиря, важкий засув прохідної замикає тиждень ${wk}, а кіт Шредінгер тихо муркоче, проводжаючи мене алеєю до нового тижня формул, випробувань і надій.`,
                `Evening bells chime above the monastery domes as the heavy gatehouse bolt closes on Week ${wk}, and Comrade Schrodinger purrs softly beside my boots all the way toward a brand-new week.`
              )
            }
          : {
              speaker: owl,
              bg: bg,
              stage: stage3(
                S(sentry, "Зачиняє засув брами", "Bolting the Gate", "🔑"),
                S(owl, "Побажання доброї ночі", "Night-Owl Greeting", "☕"),
                null
              ),
              text:
                owl === "lev"
                  ? L(
                      `На темній галереї професор Лев Бергер із вечірнім чайником тепло бажає мені доброї ночі під гул монастирського дзвону: Тиждень ${wk} добігає кінця, поступаючись новому тижню відкриттів.`,
                      `Along the lantern-lit gallery Professor Lev Berger pauses with his evening kettle to wish me a gentle goodnight beneath the monastery bell: Week ${wk} concludes as a new week awaits.`
                    )
                  : owl === "klava"
                    ? L(
                        `Із тіні колонади Клава лукаво бажає мені солодких снів під удар вечірнього дзвону: Тиждень ${wk} завершено, а завтра вранці шарашка закрутиться з новою силою.`,
                        `From the shadowed colonnade Klava wishes me sweet dreams under the chime of the curfew bell: Week ${wk} draws to a close, and tomorrow morning our sharashka spins anew.`
                      )
                    : L(
                        `На сходах головного корпусу майор Валерія коротко киває мені під удар вечірнього дзвону: Тиждень ${wk} офіційно закрито, попереду нові зміни та рішення.`,
                        `On the main wing steps Major Valeria gives me a quiet evening nod as curfew bells chime across the domes: Week ${wk} closes officially, and fresh trials await at dawn.`
                      )
            };

      return [b1, b2, b3];
    }

    // Quiet monastery Sunday (tea & chess inside or lockdown overtime)
    const m1 = {
      speaker: "taras",
      bg: bg,
      music: music,
      protagMood: L("Вечірня тиша у клуатрі", "Cloister Evening Calm"),
      stage: stage3(
        S("taras", "Замикає браму на ніч", "Locking Outer Gate", "🏮"),
        S("lev", "Після недільних шахів", "After Sunday Chess", "♟️"),
        S("cat", "Позіхає на сходинці", "Yawning on Step", "🐾")
      ),
      text: L(
        "Недільні сутінки тихо огортають Свято-Миколаївський монастир після спокійного дня за самоваром і шахівницею. Біля кованої брами старшина Чумак провертає важкий ключ у замку, а професор Бергер виходить зі мною на ґанок ковтнути свіжого вечірнього повітря.",
        "Sunday twilight settles peacefully over St. Nicholas Monastery after a restful afternoon beside the samovar and chessboard. By the outer arch Starshina Chumak turns the heavy iron key while Professor Berger steps onto the porch beside me for a breath of night air."
      )
    };
    const m2 = {
      speaker: "lev",
      bg: bg,
      stage: stage3(
        S("taras", "Запалює нічний ліхтар", "Lighting Night Lamp", "🏮"),
        S("lev", "Спокійна мудрість", "Peaceful Reflection", "☕"),
        S("klava", "Перевіряє котельню", "Evening Rounds", "🌙")
      ),
      text: L(
        "«Тиха неділя серед вірних людей іноді лікує душу краще за будь-який курорт, Петре», — лагідно каже Лев Соломонович, поки Клава махає нам рукою з доріжки до котельні.",
        "\"A quiet Sunday shared among loyal friends sometimes restores the spirit better than any resort, Petro,\" Lev Solomonovych remarks gently as Klava waves goodnight from the boiler path."
      )
    };
    if (count === 2) return [m1, m2];

    const m3 = {
      speaker: "bolbochan",
      bg: bg,
      stage: stage3(
        S("taras", "Добраніч на посту", "Steady Watch", "🎖️"),
        S("cat", "Треться об чобіт", "Purring Goodnight", "🐱"),
        null
      ),
      text: L(
        `Вечірній дзвін лунає над банями Свято-Миколаївського монастиря: Тиждень ${wk} добігає кінця, поступаючись новому тижню формул, інтриг і теплих зустрічей.`,
        `Evening bells chime across St. Nicholas Monastery's domes as Week ${wk} concludes, giving way to a brand-new week of equations, intrigues, and warm company.`
      )
    };
    return [m1, m2, m3];
  }

  window.weaveScene("week_end_step", function (base, st) {
    const wk = st.week || 1;
    const isMilestone =
      wk === 4 || wk === 8 || wk === 12 || wk === 16 || wk === 20 || wk >= 28;

    if (isMilestone) {
      const gateIntro = buildGatehouseReturnBeats(st, wk, 2);
      const milestoneBeats = base.map(function (b) {
        return Object.assign(
          {
            speaker: b.speaker || "bolbochan",
            bg: b.bg || (wk >= 28 ? "kupala_bg" : "lab"),
            music: b.music || (wk === 12 ? "carol" : "lab"),
            stage: b.stage || stage3(null, null, null)
          },
          b
        );
      });
      return gateIntro.concat(milestoneBeats);
    }

    return buildGatehouseReturnBeats(st, wk, 3);
  });
})();
