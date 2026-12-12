// DEEP EXPANSION: GENA & BALAGANOV-BUBNOV ROMANCE ARCS, EXPANDED CAST (NINO/BERGER/RAJESH/CAT),
// 4 NEW 1940s SOVIET CITY DATES, 3 NON-OVERLAPPING SEASONAL BRANCHES & SPRING URAL CAMPING COURAGE TEST

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 1. ASPIRANT GENA PYATAKOV — FULL ROMANCE & GROWTH ARC (Ch. 1–4 + Finale)
    // =========================================================================
    gena_ch_1: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 1: КРЕЙДА НА РУКАВАХ", "ASPIRANT GENA • CH. 1: CHALK ON HIS SLEEVES"),
      bg: "lab",
      music: "comedy",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Самовпевнена лекція", "Fierce Lecture"), emote: "chalk" } },
          speaker: "gena",
          text: L(
            "«Професоре Болбочан! Ви даремно витрачаєте папір на ті триста інтегралів! Я за пів години вивів формулу, яка подвоїть вихід нейтронів без жодного графіту!» — двадцятитрирічний аспірант Гена П'ятаков урочисто ляскає по дошці, підіймаючи хмару крейдяного пилу.",
            "\"Professor Bolbochan! You're wasting reams of paper on those three hundred integrals! In thirty minutes I derived a shortcut that doubles neutron yield without graphite!\" Twenty-three-year-old Aspirant Gena Pyatakov slaps the blackboard in a triumphant puff of chalk dust."
          )
        },
        {
          stage: {
            left: { char: "gena", mood: L("Увесь спалахнув", "Flushed Defensive"), emote: "!" },
            right: { char: "lev", mood: L("Тихе співчуття", "Gentle Gaze"), emote: "glasses" }
          },
          speaker: "bolbochan",
          text: L(
            "Я дивлюся на рядок №4. Гена проігнорував поправку на теплове розширення й поділив на величину, яка при 400 кельвінах дорівнює нулю. Старий професор Лев Бергер поруч ледь помітно хитає головою, не перебиваючи мене. Як відповісти запальному юнакові?",
            "I glance at line four. Gena dropped the thermal-expansion term and divided by a denominator that hits zero at 400 Kelvin. Beside me, senior Prof. Lev Berger watches silently, leaving the call to me. How do I answer the fiery young aspirant?"
          )
        }
      ],
      choices: () => [
        {
          label: L("Взяти крейду й спокійно довести рядок №4 разом із ним: «Ідея смілива, Гено — давай перевіримо межу при 400K».", "Take the chalk calmly beside him: \"Bold instinct, Gena—let's test line four together at 400 Kelvin.\""),
          tag: L("Повага й наставництво", "Dignified Mentorship"),
          effects: { affection: { gena: 14 }, bimba: 6, flags: { genaRespected: true } },
          next: "gena_ch_1_warm"
        },
        {
          label: L("Публічно висміяти його помилку перед усім залом: «Ти поділив на нуль, генію! Іди мити пробірки!»", "Publicly mock his error in front of the hall: \"You divided by zero, genius! Go scrub beakers!\""),
          tag: L("Жорсткий урок", "Harsh Rebuke"),
          effects: { affection: { gena: -12 }, resentment: { gena: 2 }, bimba: -5, compass: -1 },
          next: "gena_ch_1_hurt"
        }
      ]
    },

    gena_ch_1_warm: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Сором'язливий рум'янець", "Flushed & Grateful"), emote: "✨" } },
          speaker: "gena",
          text: L(
            "Коли нуль у знаменнику спалахує перед очима, Гена спершу завмирає, готовий до крику — а тоді несподівано тихо видихає, втираючи крейду з щоки. «Ви... не стали принижувати мене перед кафедрою. У Москві за таке рвали заліковку. Можна я... приходитиму вечорами звіряти конспекти, Петре?»",
            "When the zero denominator appears under his own chalk, Gena braces for humiliation—then exhales softly, rubbing chalk from his cheek. \"You... didn't humiliate me in front of the hall. Back in Moscow they'd shred a student's dossier for less. Could I... check my notes with you in the evenings, Petro?\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_1_hurt: {
      bg: "lab",
      music: "valse_noir",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Ображена гордість", "Stung Pride"), emote: "💢" } },
          speaker: "gena",
          text: L(
            "У залі лунає чийсь незручний смішок. Гена біліє, з тріском ламає крейду навпіл і зриває свій зошит із підставки. «Усі ви однакові, світила...» — кидає він пошепки й грюкає дверима. Професор Бергер сумно зітхає: «Петре, юнак кричить лише тому, що боїться здатися зайвим. Сьогодні ми втратили тиждень довіри».",
            "An awkward snicker ripples through the hall. Gena goes pale, snaps the chalk in half, and snatches his notebook. \"You eminent professors are all the same...\" he mutters, slamming the door. Prof. Berger sighs sadly: \"Petro, the boy shouts only because he is terrified of not belonging. Today we lost more than an equation.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_2: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 2: ХЛОПЧИК ІЗ ДИТБУДИНКУ", "ASPIRANT GENA • CH. 2: THE ORPHANAGE SCHOLAR"),
      bg: "lab",
      music: "lullaby",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Нічні роздуми", "Midnight Confessions"), emote: "🕯️" } },
          speaker: "gena",
          text: L(
            "Після півночі в холодній мансарді біля радіатора Гена засинає над підручником Ландау, притиснувши до грудей пошарпаний том. Коли я тихо накидаю на нього вовняний плед, він прокидається й шаріється аж до кінчиків вух.",
            "Past midnight in the chilly attic loft, Gena nods off beside the radiator clutching a dog-eared Landau textbook. When I quietly drape a wool blanket over his shoulders, he blinks awake and blushes to the tips of his ears."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Я виріс у дніпровському дитбудинку, Петре», — зізнається він, крутячи в пальцях олівець. «Там, якщо не кричиш найголосніше, що знаєш відповідь, тебе відправляють у підмайстри без підручників. Я знаю, що часто мелю дурниці... але поруч із тобою мені вперше не страшно сказати: я не знаю, навчи мене».",
            "\"I grew up in an orphanage on the Dnipro, Petro,\" he confesses softly, turning a stubby pencil in his fingers. \"There, if you didn't shout loudest that you knew the answer, they pulled your scholarship and sent you to the foundry. I know I talk big... yet beside you, for the first time, I'm not terrified to say: I don't know—teach me.\""
          )
        }
      ],
      choices: () => [
        {
          label: L("Торкнутися його холодної руки на зошиті: «Твоя жага знати — найбільший талант тут. Я нікуди не піду, Гено».", "Cover his cold hand on the notebook: \"Your hunger to learn is the rarest gift here. I'm not going anywhere, Gena.\""),
          tag: L("Тепла близькість", "Warm Closeness"),
          effects: { affection: { gena: 18 }, bimba: 7, compass: 1 },
          next: "gena_ch_2_end"
        },
        {
          label: L("«Тільки менше емоцій, П'ятаков. Фізика любить дисципліну, а не сповіді».", "\"Keep emotion out of it, Pyatakov. Physics rewards discipline, not confessions.\""),
          tag: L("Холодна дистанція", "Cold Distance"),
          effects: { affection: { gena: -8 }, resentment: { gena: 1 }, compass: -1 },
          next: "gena_ch_2_cold"
        }
      ]
    },

    gena_ch_2_end: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Щасливий рум'янець", "Radiant Blush"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Його пальці несміливо переплітаються з моїми над формулами. «Ти найдивовижніша людина в цій фортеці, Петре... Навіть коту Шредінгеру з тобою тепло. Пообіцяй, що у неділю ми втечемо в Зарічний-404 просто так — без жодної дошки!»",
            "His fingers shyly lace with mine across the equations. \"You're the warmest soul in this entire stone fortress, Petro... Even Comrade Schrödinger curls up next to you. Promise me this Sunday we sneak into Zarechny-404 with zero blackboards!\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_2_cold: {
      bg: "lab",
      music: "valse_noir",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Закритий погляд", "Guarded & Hurt"), emote: "❄️" } },
          speaker: "gena",
          text: L(
            "Гена мовчки прибирає руку й застібає ґудзик на светрі. «Зрозумів, товаришу професоре. Більше не заважатиму». У мансарді враз стає так холодно, наче батарея замерзла.",
            "Gena quietly pulls his hand back and buttons his sweater collar. \"Understood, Comrade Professor. I won't waste your time again.\" The attic suddenly feels ten degrees colder."
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    gena_ch_3: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 3: ЗАХИСТ БІЛЯ ДОШКИ", "ASPIRANT GENA • CH. 3: STANDING UP TO KRUTOV"),
      bg: "lab",
      music: "noir",
      lines: () => [
        {
          stage: {
            left: { char: "gena", mood: L("Рішучий захист", "Fierce Loyalty"), emote: "🔥" },
            right: { char: "rajesh", mood: L("Схвальна усмішка", "Warm Support"), emote: "✨" }
          },
          speaker: "gena",
          text: L(
            "Коли інспектор із Москви намагається приписати похибку осцилографа «недбалості української групи Болбочана», Гена першим виходить до дошки — цього разу без жодної крикливості, зі спокійним, чистим виведенням, яке він перевірив тричі разом із професором Бергером і Раджешем.",
            "When a Moscow auditor tries to blame an oscilloscope drift on 'sloppiness in Bolbochan's Ukrainian team,' Gena steps straight up to the blackboard—no bragging this time, just a spotless three-step proof triple-checked with Prof. Berger and Rajesh."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Помилка у заводському калібруванні московського блока, а не в розрахунках професора Болбочана! Ось усі шість рядків!» — карбує Гена. Інспектор мовчки закриває папку й виходить. Щойно двері зачиняються, Гена видихає й усміхається мені на все обличчя: «Ну як я? Жодного ділення на нуль!»",
            "\"The drift comes from Moscow's factory calibration coil, not Professor Bolbochan's math! Here are all six lines!\" Gena states clearly. The auditor closes his binder in silence and leaves. The instant the door shuts, Gena lets out a huge breath and grins ear to ear: \"How was that? Zero divisions by zero!\""
          )
        }
      ],
      choices: () => [
        {
          label: L("Обійняти його за плечі перед усіма: «Ти врятував нашу лабораторію, Гено. Я пишаюся тобою».", "Pull him into a warm shoulder-hug: \"You saved the whole lab today, Gena. I'm proud of you.\""),
          tag: L("Визнання й тепло", "Pride & Devotion"),
          effects: { affection: { gena: 18 }, bimba: 10, suspicion: -6 },
          next: "week_after_weekday"
        },
        {
          label: L("«Молодець, але на майбутнє не влізай у конфлікт із комісією без мого дозволу».", "\"Good math, but next time don't challenge the commission without my permission.\""),
          tag: L("Сувора пересторога", "Strict Caution"),
          effects: { affection: { gena: -6 }, suspicion: -3, compass: -1 },
          next: "week_after_weekday"
        }
      ]
    },

    gena_ch_4: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 4: ЗІРКИ НАД ДЗВІНИЦЕЮ", "ASPIRANT GENA • CH. 4: STARS ABOVE THE BELL TOWER"),
      bg: "monastery_winter",
      music: "nich_misiachna",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Щире зізнання", "Heartfelt Confession"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "На засніженому балкончику дзвіниці Гена простягає мені старий латунний компас — єдину річ, що залишилася від батька. «Я завжди думав, що треба бути залізним, аби тебе любили. А ти полюбив мене тоді, коли я помилявся. Петре... я хочу залишитися поруч із тобою і після зими, і після «Бімби», назавжди».",
            "On the snow-dusted bell-tower gallery, Gena presses an old brass compass—his father's only keepsake—into my palm. \"I always thought I had to be flawless to deserve love. Yet you cared for me when I was stumbling. Petro... I want to stay by your side after this winter, after Bimba, for good.\""
          )
        }
      ],
      choices: () => [
        {
          label: L("Притягнути його до себе й ніжно поцілувати під зорями: «Тоді тримайся за мене, мій упертий фізику».", "Draw him close and kiss him softly beneath the stars: \"Then hold onto me, my stubborn physicist.\""),
          tag: L("Зізнання серця", "Heart's Promise"),
          effects: { affection: { gena: 22 }, compass: 1, flags: { genaConfessed: true } },
          next: "week_after_weekday"
        },
        {
          label: L("Тепло стиснути його плече: «Ти мені як молодший брат, Гено. Бережи свій компас».", "Squeeze his shoulder gently: \"You're like a younger brother to me, Gena. Keep your compass safe.\""),
          tag: L("Дружня межа", "Gentle Friendship"),
          effects: { affection: { gena: -10 }, bimba: 4 },
          next: "week_after_weekday"
        }
      ]
    },

    max_love_gena: {
      chapter: () => L("ТАЄМНИЙ ВЕЧІР СЕРЦЯ • АСПІРАНТ ГЕНА П'ЯТАКОВ", "SECRET HEART-BOND • ASPIRANT GENA PYATAKOV"),
      bg: "lab",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "Пізно вночі, коли хуртовина вкриває стрілчасте вікно мансарди сріблястим інеєм, настільна лампа заливає золотим світлом розкриті конспекти й дві чашки гарячого чаю.",
            "Late at night while drifting snow coats the arched attic window in silver frost, the brass desk lamp spills warm gold across open notebooks and two steaming mugs of tea."
          )
        },
        {
          cg: "cg_max_gena",
          sfx: "heart",
          speaker: "gena",
          text: L(
            "Без своєї звичної завзятої бравади, із теплим рум'янцем на щоках, Гена схиляє голову мені на плече й тихо торкається моїх пальців: «Здається, уперше в житті я нічого не намагаюся довести, Петре... Мені просто добре бути у твоїх обіймах. Не відпускай мене до світанку».",
            "All of his usual loud bravado melted away, his cheeks warm with an honest blush, Gena rests his head gently against my shoulder and twines his fingers with mine: \"For the first time in my whole life, I'm not trying to prove anything, Petro... I just love being held by you. Don't let go until morning.\""
          )
        }
      ],
      effects: { affection: { gena: 15 }, noRivalry: true, flags: { maxLove_gena: true } },
      next: "week_after_weekday"
    },

    finale_gena_1: {
      chapter: () => L("ФІНАЛ • ЗОРІ ЧУСОВОЇ З ГЕНОЮ", "FINALE • CHUSOVAYA STARS WITH GENA"),
      bg: "kupala_bg",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Сяйво Купальської ночі", "Kupala Firelight"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "У білій вишитій сорочці, яку йому позичив Остап, Гена стоїть край берега з польовим вінком у руках. «Колись я боявся, що мене виженуть за першу ж помилку. А тепер ми разом запускаємо мирну науку, й ти — моя найдорожча опора, Петре».",
            "Wearing a borrowed white embroidered shirt from Ostap, Gena stands beside the glowing river holding a woven wildflower wreath. \"I used to live in terror of one wrong line on a blackboard. Now we're building peaceful science together—and you are my home, Petro.\""
          )
        }
      ],
      next: "finale_gena_2"
    },

    finale_gena_2: {
      bg: "river",
      music: "tender",
      lines: () => [
        {
          cg: "cg_max_gena",
          sfx: "heart",
          text: L(
            "Через роки наші спільні статті з фізики плазми цитують у Києві, Празі й Калькутті. Гена більше ніколи не соромиться перепитати, а щовечора ставить на мій стіл дві чашки чаю й латунний компас — щоб нагадати, куди завжди повертається його серце.",
            "Years later, our co-authored papers on peaceful plasma physics are taught from Kyiv to Prague and Calcutta. Gena never fears asking questions anymore—and every evening he sets two mugs of tea and his father's brass compass on our shared desk, reminding me where his heart always points."
          )
        }
      ],
      ending: "gena_end"
    }
  });
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 2. SEMYON "BALAGANOV" BUBNOV — COMIC BUDDY & "SOVA" CLUE ARC (Ch. 1–3)
    // =========================================================================
    bubnov_ch_1: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 1: ВОЛЬТМЕТР З ОГІРКАМИ", "SEMYON 'BALAGANOV' • CH. 1: THE PICKLE VOLTMETER"),
      bg: "cafeteria",
      music: "comedy",
      lines: () => [
        {
          stage: { center: { char: "bubnov", mood: L("Хитра усмішка", "Playful Grin"), emote: "🥒" } },
          speaker: "bubnov",
          text: L(
            "«Тихо-тихо, Петре! Це не контрабанда, це прилад підвищеної солоності!» — Семен «Балаганов» Бубнов, круглий, добродушний лисий рахівник із найхітрішими очима на Уралі, урочисто витягує з футляра старого вольтметра... трилітрову банку хрустких огірків із кропом і часником.",
            "\"Easy, Petro! This isn't contraband—it's a high-salinity calibration instrument!\" Semyon 'Balaganov' Bubnov—our round, jovial, bald supply clerk with the merriest eyes in the Urals—solemnly pulls a three-liter jar of crisp dill pickles out of a wooden voltmeter box."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Він кладе мені на долоню ще й зім'яту квитанцію з комори: «І глянь-но, друже: хтось під позивним **«Сова»** списав три котушки мідного дроту на пошту Зарічного. Я не герой, Петре, але наших кривдити не дам!»",
            "Then he slips a crumpled supply voucher into my palm: \"And look here, friend—someone signing off as **'Sova' (Owl)** diverted three spools of copper wire to the Zarechny post office. I'm no action hero, Petro, but I won't let anyone hurt our crew!\""
          )
        }
      ],
      choices: () => [
        {
          label: L("Скуштувати огірок і розсміятися: «Семене, ти справжній ангел-охоронець цієї комори! Тримаймося разом».", "Crunch a dill pickle and laugh warmly: \"Semyon, you're the guardian angel of this monastery! Let's stick together.\""),
          tag: L("Дружня довіра й доказ «Сови»", "Camaraderie & 'Sova' Clue"),
          effects: { moleClue: 1, rubles: 10, bimba: 5 },
          next: "week_after_weekday"
        },
        {
          label: L("Холодно пригрозити рапортом: «А якщо «Сова» — це ти сам, Бубнов? Не грай зі мною в дурня!»", "Coldly threaten a report: \"What if 'Sova' is *you*, Bubnov? Don't play the clown with me!\""),
          tag: L("Підозра й образа", "Harsh Accusation"),
          effects: { suspicion: 8, moleClue: 1, rubles: -4 },
          next: "bubnov_ch_1_hurt"
        }
      ]
    },

    bubnov_ch_1_hurt: {
      bg: "cafeteria",
      music: "valse_noir",
      lines: () => [
        {
          stage: { center: { char: "bubnov", mood: L("Сумна тиша", "Quietly Wounded"), emote: "…" } },
          speaker: "bubnov",
          text: L(
            "Усмішка Семена згасає в одну мить. Він мовчки закриває банку кришкою й ховає назад у футляр. «Я ж до тебе по-братськи, Петре... А ти як ті слідчі. Гаразд, квитанцію забери — а огірки їжте самі».",
            "Semyon's easy smile vanishes in a heartbeat. He quietly lids the pickle jar and sets it back in the wooden box. \"I came to you as a true friend, Petro... and you sound just like the investigators. Keep the voucher—I'll leave you to your work.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    bubnov_ch_2: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 2: ЛИСТИ ДО СВЕРДЛОВСЬКА", "SEMYON 'BALAGANOV' • CH. 2: LETTERS TO SVERDLOVSK"),
      bg: "boiler",
      music: "lullaby",
      lines: () => [
        {
          stage: { center: { char: "bubnov", mood: L("Щира турбота", "Quiet Warmth"), emote: "💌" } },
          speaker: "bubnov",
          text: L(
            "Увечері я застаю Семена не з жартами, а біля теплої труби котельні з окулярами на кінчику носа — він акуратно пакує цукор із власного пайка й в'язані рукавиці у посилку на Свердловськ. «Для молодшої сестрички Наді... У неї легені слабкі після евакуації. А в посилковій книзі я знайшов другу зачіпку: **«Сова»** друкує нотатки на німецькій машинці з косою літерою 'е'!»",
            "That evening I find Semyon without a single joke, perched beside a warm boiler pipe packing sugar from his own ration and mittens for Sverdlovsk. \"For my little sister Nadya... Her lungs never recovered after the evacuation. Oh, and in the parcel ledger I spotted our second clue: **'Sova'** types messages on a German typewriter with a crooked letter 'e'!\""
          )
        }
      ],
      choices: () => [
        {
          label: L("Покласти в його посилку свої апельсини й міцно обійняти друга по-братськи.", "Tuck your own oranges into his parcel and clap your friend warmly on the back."),
          tag: L("Братня допомога й доказ", "Brotherhood & Clue"),
          effects: { moleClue: 1, rubles: -4, compass: 1, battalion: 6 },
          next: "week_after_weekday"
        },
        {
          label: L("«Добре, зачіпку записав. Не засиджуйся тут, щоб комендатура не оштрафувала».", "\"Good, I logged the clue. Don't linger here or the duty officer will fine us.\""),
          tag: L("Суха обережність", "Dry Caution"),
          effects: { moleClue: 1, suspicion: -2 },
          next: "week_after_weekday"
        }
      ]
    },

    bubnov_ch_3: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 3: ШИФР У ПІДСКЛЯННИКУ", "SEMYON 'BALAGANOV' • CH. 3: CIPHER IN THE TEACUP"),
      bg: "town",
      music: "jazz",
      lines: () => [
        {
          stage: { center: { char: "bubnov", mood: L("Зосереджений захисник", "Steady & Brave"), emote: "🔍" } },
          speaker: "bubnov",
          text: L(
            "У трамвайному депо Зарічного Семен дістає третю й вирішальну зачіпку: таємний графік радіопередач **«Сови»**, який він переписав, вдавши, ніби рахує мішки з картоплею! «Тепер ніхто не підставить ні тебе, ні наших друзів, Петре! Балаганов своїх не здає!»",
            "By Zarechny's tram depot, Semyon produces the third decisive clue: **'Sova's'** secret dispatch schedule, copied by heart while pretending to count potato sacks! \"Now nobody can frame you or our friends, Petro! Balaganov never lets his crew down!\""
          )
        }
      ],
      effects: { moleClue: 1, suspicion: -8, rubles: 8 },
      next: "week_after_weekday"
    }
  });
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 3. DEEPENED NEW CAST: NINO CH. 4–5, PROF. BERGER 4, DR. RAJESH 1–2, CAT
    // =========================================================================
    nino_ch_4: {
      chapter: () => L("НІНО КІПІАНІ • РОЗДІЛ 4: ВИНОГРАДНИК У КАХЕТІЇ", "NINO KIPIANI • CH. 4: THE KAKHETIAN VINEYARD"),
      bg: "kitchen",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Світла туга", "Bittersweet Memory"), emote: "🍇" } },
          speaker: "nino",
          text: L(
            "Ніно не просто куштує теплий сулугуні — цього вечора вона тихо виводить стару грузинську мелодію, розтираючи в долонях сушений чабрець. «Усі думають, що я лише сміюся й їм хачапурі, батоно Петре... А насправді я печу їх щоразу, коли боюся забути запах дідусевого виноградника під Телаві. Поки кухня пахне домом — нас не зможуть зламати».",
            "Tonight Nino isn't just laughing over warm sulguni cheese—she softly hums an old Georgian polyphonic lullaby while crushing dried mountain thyme between her fingers. \"Everyone thinks I only smile and feast on khachapuri, Batono Petro... Truth is, I bake whenever I fear forgetting the scent of my grandfather's vineyard near Telavi. As long as this kitchen smells like home, they can never break us.\""
          )
        }
      ],
      choices: () => [
        {
          label: L("Сісти поруч і попросити навчити тебе цієї грузинської пісні: «Твій дім живе у кожному, кого ти зігріла тут, Ніно».", "Sit beside her and ask her to teach you the melody: \"Your home lives inside every heart you warmed here, Nino.\""),
          tag: L("Щира глибина", "Deep Understanding"),
          effects: { affection: { nino: 18 }, compass: 1 },
          next: "week_after_weekday"
        },
        {
          label: L("Жартома перебити: «Облиш сум, принцесо — краще налий ще склянку «Сапераві»!»", "Tease lightly to brush it off: \"Drop the sadness, princess—just pour another Saperavi!\""),
          tag: L("Незграбний жарт", "Missed Her Heart"),
          effects: { affection: { nino: -8 }, resentment: { nino: 1 } },
          next: "week_after_weekday"
        }
      ]
    },

    nino_ch_5: {
      chapter: () => L("НІНО КІПІАНІ • РОЗДІЛ 5: ПІДТРИМКА ДЛЯ БАТОНО ПЕТРА", "NINO KIPIANI • CH. 5: TOAST OF TWO MOUNTAINS"),
      bg: "kitchen",
      music: "lullaby",
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Рум'янець кохання", "Radiant Devotion"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "Ніно підіймає маленький глиняний ріг із вином і ніжно торкається моєї щоки обома долонями. «Коли скінчиться ця довга зима, батоно Петре, я заберу тебе на перевал над Алазанською долиною — покажу сонце, яке ніколи не мерзне. Бо моє серце вже давно вибрало тебе».",
            "Nino raises a small clay drinking horn and cups my face gently between both warm hands. \"When this endless winter finally melts, Batono Petro, I am taking you up the pass above Alazani Valley—to show you sunshine that never freezes. Because my heart chose you long ago.\""
          )
        }
      ],
      effects: { affection: { nino: 18 }, bimba: 5 },
      next: "week_after_weekday"
    },

    lev_seminar_4: {
      chapter: () => L("ПРОФ. ЛЕВ БЕРГЕР • СЕМІНАР 4: ПАМ'ЯТЬ ПРО УЧНІВ", "PROF. LEV BERGER • SEMINAR 4: NAMES IN THE MARGIN"),
      bg: "lab",
      music: "lullaby",
      lines: () => [
        {
          stage: { center: { char: "lev", mood: L("Тиха гідність", "Quiet Dignity"), emote: "🕯️" } },
          speaker: "lev",
          text: L(
            "Старий професор Лев Бергер відкриває обкладинку свого потертого зошита. На форзаці дрібним почерком виписано дванадцять імен. «Мої найкращі аспіранти з Києва й Ленінграда, Петре... Коли Московська академія викреслила мене через прізвище, я боявся, що мої формули помруть разом зі мною. Але тут — у Гени, Софії, Марти, Раджеша й тебе — наука знову жива. Бережи їхню гідність понад усе».",
            "Old Professor Lev Berger opens the front flyleaf of his worn ledger. Twelve names are inscribed in tiny, neat ink. \"My brightest students from Kyiv and Leningrad, Petro... When the Moscow Academy blackballed me for my surname, I feared my life's work would vanish silently. Yet here—in Gena, Sofiya, Marta, Rajesh, and you—true science breathes again. Guard their dignity above all.\""
          )
        }
      ],
      effects: { bimba: 10, samizdat: 3, affection: { gena: 6, sofiya: 6 } },
      next: "week_after_weekday"
    },

    rajesh_ch_1: {
      chapter: () => L("Д-Р РАДЖЕШ «РАДЖ» • РОЗДІЛ 1: СОНЦЕ СЕРЕД ЗАМЕТІЛІ", "DR. RAJESH 'RAJ' • CH. 1: SUMMER INSIDE A BLIZZARD"),
      bg: "cafeteria",
      music: "summer",
      lines: () => [
        {
          stage: { center: { char: "rajesh", mood: L("Промениста усмішка", "Radiant Summer Smile"), emote: "☀️" } },
          speaker: "rajesh",
          text: L(
            "Високий, завжди усміхнений доктор Раджеш із Університету дружби народів розливає по склянках запашний калькуттський масала-чай із кардамоном і гвоздикою. «Професоре Петре! У вас на Уралі мінус тридцять, але ви грієтеся серцями, неначе біля Гангу в травні!»",
            "Tall, perpetually radiant Dr. Rajesh from the People's Friendship University pours steaming Calcutta masala chai fragrant with cardamom and cloves. \"Professor Petro! Outside it is minus thirty in the Urals, yet inside this room everyone warms each other like May sunlight on the Ganges!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Коли сміх вщухає, він на мить торкається складеного авіалиста у кишені пальта. «Моя мама в Калькутті пише, що зацвів манговий сад. Я усміхаюся щодня не тому, що не сумую, друже — а тому, що в цьому кам'яному замку хтось мусить бути літом».",
            "When the laughter softens, his fingers briefly brush a folded airmail letter in his coat pocket. \"My mother in Calcutta writes that the mango trees are blooming. I smile every morning not because I never miss home, my friend—but because inside a winter castle, someone has to be summer.\""
          )
        }
      ],
      choices: () => [
        {
          label: L("Підняти склянку масала-чаю й торкнутися його руки: «Сьогодні тобі не треба бути літом наодинці, Радже. Розкажи мені про ваш манговий сад».", "Raise your glass of masala chai and touch his sleeve: \"You don't have to be summer alone tonight, Raj. Tell me about your mother's mango orchard.\""),
          tag: L("Тепле зближення", "Warm Closeness"),
          effects: { affection: { rajesh: 16 }, bimba: 6, samizdat: 2, suspicion: -4 },
          next: "week_after_weekday"
        },
        {
          label: L("«Дякую за чай, Раджеше, але тримай закордонні листи подалі від столу — інспектори скрізь».", "\"Thanks for the chai, Rajesh, but hide foreign letters—auditors are everywhere.\""),
          tag: L("Холодна пересторога", "Cold Warning"),
          effects: { affection: { rajesh: -10 }, resentment: { rajesh: 1 }, suspicion: -4, compass: -1 },
          next: "rajesh_ch_1_hurt"
        }
      ]
    },

    rajesh_ch_1_hurt: {
      bg: "cafeteria",
      music: "valse_noir",
      lines: () => [
        {
          stage: { center: { char: "rajesh", mood: L("Стримана печаль", "Quietly Hurt"), emote: "…" } },
          speaker: "rajesh",
          text: L(
            "На мить його легендарна сонячна усмішка тьмяніє. Раджеш мовчки ховає маминого листа глибше до кишені й чемно киває: «Ви маєте рацію, професоре. Обережність понад усе». Від його столу раптом повіває справжньою уральською зимою.",
            "For one telling second his legendary summer smile fades. Rajesh quietly tucks his mother's letter deep into his pocket and bows politely: \"You are quite right, Professor. Caution above all.\" Suddenly the table feels as cold as the snow outside."
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_2: {
      chapter: () => L("Д-Р РАДЖЕШ «РАДЖ» • РОЗДІЛ 2: ТАЄМНИЦЯ «ДРУЖБИ НАРОДІВ» І ТАГОР", "DR. RAJESH 'RAJ' • CH. 2: ESCAPING MOSCOW'S 'FRIENDSHIP' HALLS"),
      bg: "lab",
      music: "lullaby",
      note: "druzhba_narodov_history",
      lines: () => [
        {
          stage: { center: { char: "rajesh", mood: L("Тиха серйозність", "Quiet Confession"), emote: "🕯️" } },
          speaker: "rajesh",
          text: L(
            "При світлі свічки Раджеш тихо читає напам'ять вірші Рабіндраната Тагора: «Де розум без страху, і голова піднята високо...» А тоді вперше за всю зиму його сонячна усмішка стихає, і він дивиться в темне вікно. «Ти ніколи не питав, Петре, чому я добровільно попросився сюди — у глухий засніжений уральський монастир — замість теплої Москви?»",
            "By warm candlelight Rajesh recites Rabindranath Tagore from memory: *\"Where the mind is without fear and the head is held high...\"* Then, for the first time all winter, his famous summer smile softens into quiet gravity as he looks toward the frosted pane. \"Have you ever wondered, Petro, why I volunteered for this remote frozen Ural monastery instead of staying in Moscow?\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«У московському Інституті \"Дружби народів\" нам обіцяли чисту науку й братерство — електростанції й лікарні для вільної Індії. Та за зачиненими дверима спецсемінарів куратори НКВС вербували іноземних студентів не у фізики, а у диверсантів і терористів — навчали підривати, вербувати й сіяти кров по світу... Мене нудило від тієї брехні. Мій учитель Бозе вчив запалювати світло, а не нести терор. Тож я втік сюди — у сніги, до справжніх учених, які бережуть людське життя».",
            "\"At Moscow's 'Peoples' Friendship' institute they promised pure science and brotherhood—power stations and hospitals for a free India. Yet behind locked doors in late-night 'special seminars,' NKVD handlers weren't training physicists—they were recruiting foreign students as saboteurs, underground agitators, and terrorists to export bloodshed abroad... It turned my stomach. My teacher Bose taught us to bring light, never terror. So I asked for the farthest laboratory on the map—and found real scientists here who still guard human life.\""
          )
        }
      ],
      choices: () => [
        {
          label: L("Взяти його за руку поверх розгорнутого томика Тагора: «Ти зберіг чисту совість, Радже. Саме тому ти й є нашим сонцем».", "Cover his hand gently atop the open volume of Tagore: \"You kept your conscience clean, Raj. That is why you are our sunshine.\""),
          tag: L("Єдність сумління й серця", "Kindred Conscience & Heart"),
          effects: { affection: { rajesh: 20 }, bimba: 6, samizdat: 2, compass: 2 },
          next: "week_after_weekday"
        },
        {
          label: L("«Ти зробив правильний вибір, але говори про ті московські семінари тихіше — за такі слова тут дають 58-му статтю».", "\"You made the right choice, but whisper it—talking about those Moscow recruitment halls can earn Article 58 here.\""),
          tag: L("Обачна підтримка", "Cautious Solidarity"),
          effects: { affection: { rajesh: 10 }, suspicion: -4 },
          next: "week_after_weekday"
        },
        {
          label: L("«Наївність, Раджеше. Велика політика завжди брудна — нам краще просто мовчки рахувати інтеграли».", "\"Naive, Rajesh. Great-power politics is always dirty—better we just shut up and solve integrals.\""),
          tag: L("Холодний цинізм", "Cold Cynicism"),
          effects: { affection: { rajesh: -10 }, resentment: { rajesh: 1 }, bimba: 4, compass: -2 },
          next: "week_after_weekday"
        }
      ]
    },

    rajesh_ch_3: {
      chapter: () => L("Д-Р РАДЖЕШ «РАДЖ» • РОЗДІЛ 3: ЩИТ ПЕРЕД БУРЕЮ", "DR. RAJESH 'RAJ' • CH. 3: STANDING BESIDE YOU"),
      bg: "monastery_winter",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "rajesh", mood: L("Незламна ніжність", "Steadfast Devotion"), emote: "✨" } },
          speaker: "rajesh",
          text: L(
            "У найлютіший мороз на подвір'ї Раджеш накидає свій товстий жовто-бордовий шарф просто мені на плечі, хоча сам стоїть у легкому пальті. «Московський комісар сьогодні натякав, щоб я перевівся в інший інститут і залишив вашу групу, Петре. Я відповів йому з найширшою посмішкою: моя наука й моє серце залишаються там, де Петро Болбочан».",
            "In biting frost across the snowy courtyard, Rajesh wraps his own thick gold-and-crimson scarf right around my shoulders despite his light coat. \"A Moscow commissioner offered to transfer me to an easier institute away from your group today, Petro. I gave him my brightest smile and told him: my physics—and my heart—stay right beside Petro Bolbochan.\""
          )
        }
      ],
      choices: () => [
        {
          label: L("Поділити шарф на двох і пригорнутися до його теплого плеча: «Тоді не мерзни сам — іди сюди, моє сонце».", "Wrap the long scarf around both of you and lean against his warm shoulder: \"Then don't freeze alone—come close, my sunshine.\""),
          tag: L("Спільне тепло", "Shared Warmth"),
          effects: { affection: { rajesh: 20 }, suspicion: -5, bimba: 6 },
          next: "week_after_weekday"
        },
        {
          label: L("Повернути шарф: «Не ризикуй своєю стипендією заради нашої шарашки, Радже».", "Hand back the scarf: \"Don't risk your fellowship over this sharashka, Raj.\""),
          tag: L("Стримана відмова", "Guarded Retreat"),
          effects: { affection: { rajesh: -8 }, resentment: { rajesh: 1 } },
          next: "week_after_weekday"
        }
      ]
    },

    rajesh_ch_4: {
      chapter: () => L("Д-Р РАДЖЕШ «РАДЖ» • РОЗДІЛ 4: ОБІТНИЦЯ ПІД СНІГОМ", "DR. RAJESH 'RAJ' • CH. 4: VOW BENEATH THE SNOW"),
      bg: "monastery_spring",
      music: "vyshnevyi_sad",
      lines: () => [
        {
          stage: { center: { char: "rajesh", mood: L("Щирий рум'янець", "Heartfelt Blush"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "Під першими білими яблуневими квітами у монастирському саду Раджеш тримає в долонях дві теплі склянки масала-чаю й дивиться на мене так ніжно, що подих перехоплює. «У Калькутті кажуть: справжнє тепло не боїться відстаней. Петре... коли ця війна й зима закінчаться, чи поїдеш ти зі мною туди, де ми зможемо любити одне одного відкрито й без страху?»",
            "Beneath the first white apple blossoms in the monastery orchard, Rajesh holds two warm glasses of masala chai and looks at me with a tenderness that steals my breath. \"In Calcutta we say true warmth fears no distance. Petro... when this war and winter finally end, will you walk into the sunlight with me—where we can love each other freely without fear?\""
          )
        }
      ],
      choices: () => [
        {
          label: L("Ніжно обійняти його й поцілувати під яблуневим цвітом: «Я піду з тобою хоч до самої Калькутти, Радже».", "Draw him close and kiss him softly beneath the apple blossoms: \"I'd follow your smile all the way to Calcutta, Raj.\""),
          tag: L("Зізнання серця", "Heart's Promise"),
          effects: { affection: { rajesh: 22 }, compass: 1, flags: { rajeshConfessed: true } },
          next: "week_after_weekday"
        },
        {
          label: L("Сумно усміхнутися: «Ти найсвітліший друг у моєму житті, Радже, але ми маємо лишитися друзями».", "Smile sadly: \"You are the brightest friend in my life, Raj, but we should stay friends.\""),
          tag: L("Дружня межа", "Stay Friends"),
          effects: { affection: { rajesh: -10 } },
          next: "week_after_weekday"
        }
      ]
    },

    max_love_rajesh: {
      chapter: () => L("ТАЄМНИЙ ВЕЧІР СЕРЦЯ • Д-Р РАДЖЕШ «РАДЖ» ЧАТТЕРДЖІ", "SECRET HEART-BOND • DR. RAJESH 'RAJ' CHATTERJEE"),
      bg: "lab",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "Опівночі у тихій дерев'яній мансарді за стрілчастим вікном кружляє тихий сніг, а золоте світло настільної лампи зігріває томик віршів Тагора та дві склянки пряного кардамонового масала-чаю.",
            "At midnight in the quiet timber attic study, soft snow drifts past the arched stone window while golden lamplight warms a volume of Tagore poetry and two steaming glasses of spiced cardamom masala chai."
          )
        },
        {
          cg: "cg_max_rajesh",
          sfx: "heart",
          speaker: "rajesh",
          text: L(
            "У м'якому кремовому светрі, без жодної захисної маски, Раджеш із глибоким ніжним рум'янцем схиляє голову мені на плече й обережно накриває мою долоню своєю: «Увесь цей час я намагався зігріти кожного в замку... а зігріти мене самого зміг лише ти, Петре. Залишся поруч до світанку».",
            "In his soft cream knit sweater, every ounce of brave façade resting peacefully aside, Rajesh blushes deeply, leans his cheek tenderly against my shoulder, and covers my hand with his: \"All winter I tried to be the sun for everyone in this castle... yet only you knew how to warm *me*, Petro. Stay right here with me until dawn.\""
          )
        }
      ],
      effects: { affection: { rajesh: 15 }, noRivalry: true, flags: { maxLove_rajesh: true } },
      next: "week_after_weekday"
    },

    finale_rajesh_1: {
      chapter: () => L("ФІНАЛ • СОНЯЧНИЙ ОБРІЙ ІЗ Д-РОМ РАДЖЕШЕМ", "FINALE • SUNLIT HORIZON WITH DR. RAJESH"),
      bg: "kupala_bg",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "rajesh", mood: L("Сяйво Купальської ночі", "Radiant Firelight"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "У білій вишиванці при світлі купальської ватри Раджеш простягає мені два закордонні наукові запрошення від самого Сатьєндри Бозе та усміхається зі сльозами радості: «Між Києвом і Калькуттою більше немає стін, Петре! Стрибнімо через вогнище разом — просто у наше вічне літо!»",
            "Wearing a white embroidered vyshyvanka beside the glowing Kupala bonfire, Rajesh holds out two international physics fellowship invitations signed by Satyendra Nath Bose himself, smiling through joyful tears: \"No more walls between Kyiv and Calcutta, Petro! Leap the bonfire with me—straight into our endless summer!\""
          )
        }
      ],
      next: "finale_rajesh_2"
    },

    finale_rajesh_2: {
      bg: "river",
      music: "tender",
      lines: () => [
        {
          cg: "cg_max_rajesh",
          sfx: "heart",
          text: L(
            "Під шепіт теплого бенгальського дощу на сонячній веранді в тіні мангових дерев наші студенти сперечаються про мирну квантову статистику, а щовечора Раджеш ставить на стіл дві склянки запашного масала-чаю й тихо торкається моєї долоні: «Зима минула назавжди, коханий».",
            "Beneath warm monsoon rain on a mango-shaded veranda, our students debate peaceful quantum statistics by day—and every twilight Rajesh sets down two steaming glasses of cardamom masala chai and laces his fingers through mine: \"Winter is gone forever, my love.\""
          )
        }
      ],
      ending: "rajesh_end"
    },

    cat_shift_1: {
      chapter: () => L("ТОВАРИШ ШРЕДІНГЕР • ТАЄМНА ІНСПЕКЦІЯ КОТА", "COMRADE SCHRÖDINGER • FELINE LAB INSPECTION"),
      bg: "lab",
      music: "comedy",
      lines: () => [
        {
          stage: { center: { char: "cat", mood: L("Задоволене муркотіння", "Regal Purring"), emote: "🐾" } },
          speaker: "cat",
          text: L(
            "Рудий пухнастий **товариш Шредінгер** у своєму в'язаному вишитому шарфику велично стрибає мені на коліна, а тоді рішуче веде мене за кожух старого трансформатора! Там, у теплій ніші, лежить його «таємний скарб»: забутий колись старий портсигар із талонами та рідкісний самвидавний вірш Тичини!",
            "Fluffy ginger-and-white **Comrade Schrödinger** in his tiny knitted vyshyvanka scarf hops majestically onto my lap, then trots insistently behind the warm transformer casing! Tucked inside his secret cozy nook lies a forgotten tin holding extra canteen coupons and a precious handwritten poem!"
          )
        }
      ],
      choices: () => [
        {
          label: L("Почухати Шредінгера за вушком і пригостити шматочком сала з кишені!", "Scratch behind Schrödinger's ears and share a warm scrap of salo from your pocket!"),
          tag: L("Дружба кота й знахідка!", "Feline Favor & Stash!"),
          effects: { rubles: 15, samizdat: 2, suspicion: -4, flags: { catBestFriend: true } },
          next: "week_after_weekday"
        },
        {
          label: L("Зігнати кота зі столу з приладами: «Брись, пухнастий диверсанте!»", "Shoo the cat off the instrument bench: \"Scat, you furry saboteur!\""),
          tag: L("Кіт образився!", "Cat Offended!"),
          effects: { bimba: -4, rubles: -2 },
          next: "cat_shift_offended"
        }
      ]
    },

    cat_shift_offended: {
      bg: "lab",
      music: "comedy",
      lines: () => [
        {
          stage: { center: { char: "cat", mood: L("Обурене «МЯУ!»", "Indignant Glare"), emote: "💢" } },
          speaker: "cat",
          text: L(
            "Шредінгер ображено задирає хвіст трубою й «випадково» скидає лапою мій найкращий олівець просто в щілину підлоги. Навіть Клава сміється з порога: «Не сварися з головним начальником шарашки, Петре!»",
            "Schrödinger raises his fluffy tail in offended majesty and 'accidentally' bats my best drafting pencil straight through a floorboard crack. Even Klava laughs from the doorway: \"Never cross the true director of Object-404, Petro!\""
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  // Hidden preference matrix (never shown in UI — players figure out each person's personality!)
  const VENUE_STYLE = {
    dancefloor: { bold: ["valeria", "darya", "klava", "nino"], shy: ["sofiya", "marta", "gena", "rajesh"] },
    photo_atelier: { playful: ["klava", "nino", "rajesh", "marta"], tender: ["valeria", "sofiya", "darya", "gena"] },
    chess_park: { serious: ["valeria", "marta", "gena", "rajesh"], rowdy: ["darya", "klava", "nino", "sofiya"] },
    shooting_gallery: { competitive: ["valeria", "darya", "gena", "marta"], sweet: ["sofiya", "klava", "nino", "rajesh"] }
  };

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 4. FOUR AUTHENTIC 1940s SOVIET CITY DATES (HIDDEN PREFERENCES + CONSEQUENCES)
    // =========================================================================
    date_any_dancefloor: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ТАНЦПЛОЩАДКА В ПАРКУ", "ZARECHNY-404 • PARK DANCE PAVILION"),
      bg: "dancefloor",
      music: "jazz",
      lines: (st) => {
        const pid = st.selectedDatePartner || "valeria";
        const p = window.LANG === "uk" ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            stage: { center: { char: pid, mood: L("Вогники гірлянд", "Fairy-Light Glow"), emote: "🪩" } },
            text: L(
              `На дерев'яній танцплощадці міського парку баяніст виводить «Ріо-Ріту», а над нашими головами погойдуються теплі лампочки. ${p.shortName} уважно дивиться на мене — чи запрошу на гучне коло танцюристів, чи на тихий повільний вальс край гірлянд?`,
              `On the wooden park dance pavilion, an accordionist strikes up *Rio-Rita* beneath swaying fairy bulbs. ${p.shortName} glances toward me—wondering whether I'll whirl right into the lively center or lead a quiet slow waltz near the edge of the lights.`
            )
          }
        ];
      },
      choices: (st) => {
        const pid = st.selectedDatePartner || "valeria";
        const likesBold = VENUE_STYLE.dancefloor.bold.includes(pid);
        return [
          {
            label: L("Впевнено вивести у центр майданчика під оплески й закружляти в запальному танго!", "Sweep boldly into the center of the dancefloor under cheers for a spirited tango!"),
            effects: { affection: { [pid]: likesBold ? 14 : -5 }, resentment: likesBold ? {} : { [pid]: 1 }, noRivalry: true },
            next: likesBold ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Запросити на тихий повільний вальс у тіні лип, де ніхто не штовхається.", "Invite them to a quiet slow waltz under the glowing linden trees, away from the crowd."),
            effects: { affection: { [pid]: !likesBold ? 14 : -4 }, noRivalry: true },
            next: !likesBold ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Лишитися біля огорожі й буркнути, що «серйозним фізикам не личить танцювати».", "Hang back by the railing and mutter that 'serious physicists don't dance.'"),
            effects: { affection: { [pid]: -12 }, resentment: { [pid]: 1 }, noRivalry: true },
            next: "date_venue_cold"
          }
        ];
      }
    },

    date_any_photo_atelier: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ФОТОАТЕЛЬЄ «ЗІРКА»", "ZARECHNY-404 • VINTAGE PHOTO ATELIER"),
      bg: "photo_atelier",
      music: "comedy",
      lines: (st) => {
        const pid = st.selectedDatePartner || "sofiya";
        const p = window.LANG === "uk" ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            stage: { center: { char: pid, mood: L("Перед об'єктивом", "Before the Camera"), emote: "📸" } },
            text: L(
              `У затишному фотоательє старий майстер ховається під чорним оксамитом великої камери на тринозі. Позаду нас — розмальоване полотно з пальмами Чорного моря й фанерний біплан! ${p.shortName} поправляє комір перед магнієвим спалахом.`,
              `Inside the cozy photo atelier, an elderly photographer ducks beneath the black velvet hood of a wooden bellows camera. Behind us hangs a painted canvas of Black Sea palms and a cardboard biplane! ${p.shortName} straightens their collar before the flash.`
            )
          }
        ];
      },
      choices: (st) => {
        const pid = st.selectedDatePartner || "sofiya";
        const likesPlay = VENUE_STYLE.photo_atelier.playful.includes(pid);
        return [
          {
            label: L("Застрибнути за фанерний штурвал біплана й скорчити кумедну позу пілотів на морі!", "Hop behind the cardboard biplane controls and strike a wild holiday-pilot pose!"),
            effects: { affection: { [pid]: likesPlay ? 14 : -4 }, noRivalry: true },
            next: likesPlay ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Сісти поруч на оксамитову лавку й обережно пригорнути плечем на тихий пам'ятний портрет.", "Sit close on the velvet bench, resting shoulder-to-shoulder for a quiet keepsake portrait."),
            effects: { affection: { [pid]: !likesPlay ? 14 : -4 }, noRivalry: true },
            next: !likesPlay ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Заявити фотографу, що «зайві знімки — порушення режиму секретності» і вийти без фото.", "Tell the photographer 'photographs violate secrecy protocol' and walk out empty-handed."),
            effects: { affection: { [pid]: -12 }, resentment: { [pid]: 1 }, suspicion: -3, noRivalry: true },
            next: "date_venue_cold"
          }
        ];
      }
    },

    date_any_chess_park: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ШАХИ Й ДОМІНО В АЛЬТАНЦІ", "ZARECHNY-404 • CHESS & DOMINO GAZEBO"),
      bg: "chess_park",
      music: "comedy",
      lines: (st) => {
        const pid = st.selectedDatePartner || "gena";
        const p = window.LANG === "uk" ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            stage: { center: { char: pid, mood: L("Азартна партія", "Match Ready"), emote: "♟️" } },
            text: L(
              `У різьбленій парковій альтанці лунає гучний стукіт кістяних фішок — пенсіонери кричать «РИБА!» за столом доміно, а поруч цокає механічний шаховий годинник. ${p.shortName} із цікавістю роззирається між двома столами.`,
              `Inside the carved timber park gazebo, retired millworkers slam bone dominoes shouting 'RYBA!' while beside them a brass chess clock ticks quietly. ${p.shortName} eyes both tables curiously.`
            )
          }
        ];
      },
      choices: (st) => {
        const pid = st.selectedDatePartner || "gena";
        const likesChess = VENUE_STYLE.chess_park.serious.includes(pid);
        return [
          {
            label: L("Сісти за шахову дошку з годинником — чесна дуель розумів без піддавків!", "Take the tournament chess table with the brass clock—an honest duel of minds!"),
            effects: { affection: { [pid]: likesChess ? 14 : -4 }, bimba: 3, noRivalry: true },
            next: likesChess ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Влетіти парою в гучний «козел» у доміно проти місцевих дідів під регіт усієї альтанки!", "Team up in a raucous dominoes match against the local grandpas amid roaring laughter!"),
            effects: { affection: { [pid]: !likesChess ? 14 : -4 }, rubles: 4, noRivalry: true },
            next: !likesChess ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Зверхньо підказувати їм кожен хід, ніби вони новачки.", "Condescendingly dictate every move for them as if they were a beginner."),
            effects: { affection: { [pid]: -12 }, resentment: { [pid]: 1 }, noRivalry: true },
            next: "date_venue_cold"
          }
        ];
      }
    },

    date_any_shooting_gallery: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ТИР ТА АВТОМАТ «ГАЗИРОВКА»", "ZARECHNY-404 • SHOOTING GALLERY & SODA STAND"),
      bg: "shooting_gallery",
      music: "jazz",
      lines: (st) => {
        const pid = st.selectedDatePartner || "darya";
        const p = window.LANG === "uk" ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            stage: { center: { char: pid, mood: L("Ярмарковий азарт", "Fairground Spark"), emote: "🎯" } },
            text: L(
              `Біля тиру Будинку культури дзвенять бляшані ведмедики, а поруч шипить хромований сифон із холодною грушевою «Газировкою» за три копійки. На полиці призів — крихітна порцелянова фігурка рудого котика! ${p.shortName} усміхається біля прилавка.`,
              `Inside the Dom Kultury shooting booth, tin bears clang down on hinges while beside it a chrome gazirovka stand hisses cold pear-syrup soda into thick glass tumblers. On the prize shelf sits a tiny porcelain ginger cat! ${p.shortName} smiles beside the counter.`
            )
          }
        ];
      },
      choices: (st) => {
        const pid = st.selectedDatePartner || "darya";
        const likesComp = VENUE_STYLE.shooting_gallery.competitive.includes(pid);
        return [
          {
            label: L("Кинути виклик на точність із пневматичної гвинтівки — хто виб'є більше мішеней, той обирає приз!", "Challenge them to a friendly air-rifle shootout—highest score claims the porcelain cat!"),
            effects: { affection: { [pid]: likesComp ? 14 : -4 }, noRivalry: true },
            next: likesComp ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Виграти порцелянового котика в подарунок і купити дві склянки шипучої грушевої газировки з подвійним сиропом.", "Win the porcelain cat as a gift for them and buy two sparkling double-syrup pear sodas."),
            effects: { affection: { [pid]: !likesComp ? 14 : -4 }, noRivalry: true },
            next: !likesComp ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Вихопити гвинтівку з рук і насуплено вимагати перегравання після промаху.", "Snatch the air-rifle back and grumpily argue with the booth keeper after missing a shot."),
            effects: { affection: { [pid]: -12 }, resentment: { [pid]: 1 }, noRivalry: true },
            next: "date_venue_cold"
          }
        ];
      }
    },

    date_venue_spark: {
      bg: "town",
      music: "tender",
      lines: (st) => {
        const pid = st.selectedDatePartner || "valeria";
        const p = window.LANG === "uk" ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            stage: { center: { char: pid, mood: L("Щасливий рум'янець", "Radiant Blush"), emote: "💗" } },
            text: L(
              `Я вгадав просто в серце! ${p.shortName} щасливо сміється й дорогою назад до монастирської брами бере мене під руку, не приховуючи теплого рум'янцю. «Ти так тонко відчуваєш людей, Петре... Це була найкраща неділя за всю зиму»!`,
              `I read their heart perfectly! ${p.shortName} laughs brightly and slips an arm warmly through mine on the walk back to the monastery gate, cheeks glowing. \"You understand me without a single word, Petro... This was the best Sunday all season!\"`
            )
          }
        ];
      },
      next: "week_end_step"
    },

    date_venue_awkward: {
      bg: "town",
      music: "comedy",
      lines: (st) => {
        const pid = st.selectedDatePartner || "valeria";
        const p = window.LANG === "uk" ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            stage: { center: { char: pid, mood: L("Ніякова посмішка", "Polite Awkwardness"), emote: "😅" } },
            text: L(
              `Здається, я не зовсім влучив у настрій... ${p.shortName} ввічливо посміхається, хоч у погляді й промайнула легка розгубленість. Дорогою назад я мовчки запам'ятовую, що ж насправді до вподоби цій людині.`,
              `Hmm—not quite their style. ${p.shortName} offers a polite smile, though a flicker of awkwardness crosses their eyes. Walking home, I make a quiet mental note to pay closer attention to what truly makes them light up.`
            )
          }
        ];
      },
      next: "week_end_step"
    },

    date_venue_cold: {
      bg: "town",
      music: "valse_noir",
      lines: (st) => {
        const pid = st.selectedDatePartner || "valeria";
        const p = window.LANG === "uk" ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            stage: { center: { char: pid, mood: L("Зіпсований вечір", "Quietly Disappointed"), emote: "❄️" } },
            text: L(
              `Атмосфера вмить крижаніє. ${p.shortName} відводить погляд і застібає пальто до підборіддя. «Якщо тобі було в тягар піти зі мною, Петре, міг просто сказати чесно». До самої брами ми йдемо в напруженій тиші.`,
              `The warmth freezes instantly. ${p.shortName} looks away and buttons their coat up to the chin. \"If coming out with me felt like a chore, Petro, you could have just said so.\" We walk all the way back to the gate in stiff silence.`
            )
          }
        ];
      },
      next: "week_end_step"
    }
  });
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 5. THREE NON-OVERLAPPING EXCLUSIVE SEASONAL BRANCHES (HIGH REPLAYABILITY)
    // =========================================================================
    branch_autumn_split: {
      chapter: () => L("ОСІННЯ РОЗВИЛКА (ТИЖДЕНЬ 5) • ДВА ШЛЯХИ", "AUTUMN EXCLUSIVE BRANCH (WEEK 5) • TWO PATHS"),
      bg: "monastery_autumn",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Важливий вибір", "Crossroads"),
          text: L(
            "Золотий листопад засипає подвір'я Свято-Миколаївського монастиря. У цей п'ятничний вечір в Об'єкті-404 відбуваються одразу дві таємні події — і **вибравши одну, ви назавжди пропустите іншу в цьому проходженні**!",
            "Golden autumn birch leaves whirl across St. Nicholas Monastery courtyard. Tonight two secret gatherings unfold simultaneously at Object-404—and **choosing one permanently locks out the other for this entire playthrough**!"
          )
        }
      ],
      choicePrompt: () => L("ОСІННЯ РОЗВИЛКА — Оберіть ексклюзивну гілку!", "AUTUMN SPLIT — Choose Your Exclusive Branch!"),
      choices: () => [
        {
          cardImg: "assets/bg/boiler.jpg",
          cardSub: L("Остап, Клава, Семен «Балаганов» і Софія", "Ostap, Klava, Balaganov & Sofiya"),
          label: L("Гілка А: Нічна підпільна друкарня самвидаву", "Path A: Midnight Underground Samizdat Press"),
          tag: L("Ексклюзивна гілка", "Exclusive Branch"),
          onSelect: (s) => { s.flags.branchAutumnDone = true; s.flags.branchAutumn = "press"; },
          next: "branch_autumn_press"
        },
        {
          cardImg: "assets/bg/lab.jpg",
          cardSub: L("Проф. Бергер, Раджеш, Марта, Гена й Ніно", "Prof. Berger, Rajesh, Marta, Gena & Nino"),
          label: L("Гілка Б: Таємний міжнародний симпозіум і масала-чай", "Path B: Secret International Physics & Chai Symposium"),
          tag: L("Ексклюзивна гілка", "Exclusive Branch"),
          onSelect: (s) => { s.flags.branchAutumnDone = true; s.flags.branchAutumn = "symposium"; },
          next: "branch_autumn_symposium"
        }
      ]
    },

    branch_autumn_press: {
      bg: "boiler",
      music: "cossack",
      lines: () => [
        {
          stage: {
            left: { char: "klava", mood: L("Чорнило на пальцях", "Ink-Stained Grin"), emote: "🗞️" },
            right: { char: "bubnov", mood: L("Вартовий комори", "Lookout Smile"), emote: "🥒" }
          },
          speaker: "klava",
          text: L(
            "У глибині котельні ми разом із Остапом, Софією, Клавою та Семеном «Балагановим» запускаємо тихий ручний гектограф — друкуємо заборонені вірші Лесі Українки й історію українських мислителів для хлопців 312-го батальйону. Семен вартує коридор із «вольтметром» огірків!",
            "Deep inside the warm boiler vault, Ostap, Sofiya, Klava, and Semyon 'Balaganov' run a whisper-quiet hectograph press—printing banned Ukrainian poetry and essays for the 312th Battalion while Semyon guards the corridor with his pickle voltmeter!"
          )
        }
      ],
      effects: { samizdat: 6, battalion: 10, compass: 2, suspicion: 6, affection: { klava: 8, sofiya: 8 }, noRivalry: true },
      next: (st) => { st.week = 6; return "week_weekday_hub"; }
    },

    branch_autumn_symposium: {
      bg: "lab",
      music: "lullaby",
      lines: () => [
        {
          stage: {
            left: { char: "rajesh", mood: L("Аромат кардамону", "Warm Chai Glow"), emote: "☕" },
            right: { char: "gena", mood: L("Захоплений блиск", "Inspired Spark"), emote: "📐" }
          },
          speaker: "lev",
          text: L(
            "За зачиненими віконницями професор Лев Бергер, Раджеш, Марта, Гена й Ніно влаштовують «Вільну Академію»: Раджеш заварює масала-чай, Ніно дістає гарячі хачапурі, а Гена й Марта разом знаходять блискучий мирний контур охолодження для «Бімби-1»!",
            "Behind shuttered windows, Prof. Lev Berger, Rajesh, Marta, Gena, and Nino convene a 'Free Academy': Rajesh brews spiced masala chai, Nino brings warm khachapuri, and Gena and Marta co-derive a brilliant peaceful cooling loop for Bimba-1!"
          )
        }
      ],
      effects: { bimba: 14, rubles: 10, suspicion: -6, affection: { marta: 8, nino: 8, gena: 10, rajesh: 10 }, noRivalry: true },
      next: (st) => { st.week = 6; return "week_weekday_hub"; }
    },

    branch_winter_split: {
      chapter: () => L("ЗИМОВА РОЗВИЛКА (ТИЖДЕНЬ 14) • ЗАМЕТІЛЬ ЧИ ПІДЗЕМЕЛЛЯ", "WINTER EXCLUSIVE BRANCH (WEEK 14) • TOWN NIGHT OR DEEP CRYPT"),
      bg: "monastery_winter",
      music: "carol",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Зимове перехрестя", "Winter Crossroads"),
          text: L(
            "Лютий мороз сковує Урал. У цей вечір перед нами знову два взаємовиключні шляхи — теплий вечір у вогнях Зарічного-404 або таємничий спуск у найглибші склепи 1775 року слідом за котом Шредінгером!",
            "Deep midwinter frost seals the Ural pass. Tonight offers two mutually exclusive adventures—a bright night out in snow-lit Zarechny-404, or a mysterious descent into the deepest 1775 monastery catacombs led by Comrade Schrödinger!"
          )
        }
      ],
      choicePrompt: () => L("ЗИМОВА РОЗВИЛКА — Обидві гілки не перетинаються!", "WINTER SPLIT — Pick One Exclusive Path!"),
      choices: () => [
        {
          cardImg: "assets/bg/dancefloor.jpg",
          cardSub: L("Танцплощадка, фотоательє та зимовий вечір", "Winter Dance, Photo Atelier & Town Lights"),
          label: L("Гілка А: Зимовий вихід усією командою до Зарічного-404", "Path A: Full Crew Winter Night in Zarechny-404"),
          tag: L("Ексклюзивна гілка", "Exclusive Branch"),
          onSelect: (s) => { s.flags.branchWinterDone = true; s.flags.branchWinter = "town_night"; },
          next: "branch_winter_town"
        },
        {
          cardImg: "assets/cg/cg_catacombs_ghost.jpg",
          cardSub: L("Кіт Шредінгер, Валерія, Софія й підземні скрижалі", "Comrade Schrödinger & the 1775 Crypt"),
          label: L("Гілка Б: Експедиція у глибокі катакомби 1775 року", "Path B: Deep 1775 Catacombs Expedition with the Cat"),
          tag: L("Ексклюзивна гілка", "Exclusive Branch"),
          onSelect: (s) => { s.flags.branchWinterDone = true; s.flags.branchWinter = "deep_crypt"; },
          next: "branch_winter_crypt"
        }
      ]
    },

    branch_winter_town: {
      bg: "photo_atelier",
      music: "jazz",
      lines: () => [
        {
          stage: {
            left: { char: "nino", mood: L("Сміх перед камерою", "Beaming Pose"), emote: "📸" },
            right: { char: "bubnov", mood: L("У паперовій пілотці", "Goofy Pilot Grin"), emote: "✨" }
          },
          text: L(
            "У фотоательє Зарічного вся наша команда тиснеться перед намальованими пальмами Чорного моря, а потім танцює просто на снігу біля гірлянд танцплощадки! Семен і Гена сперечаються, хто краще позує, а Ніно сміється так дзвінко, що навіть черговий комендант усміхається!",
            "Inside Zarechny's photo atelier our entire crew squeezes in front of the painted Black Sea palms before dancing in the falling snow beneath the pavilion fairy lights! Semyon and Gena bicker over who gets the cardboard airplane controls while Nino laughs so brightly even the duty officer smiles!"
          )
        }
      ],
      effects: { rubles: -6, affection: { valeria: 6, darya: 6, nino: 8, rajesh: 8, gena: 8 }, noRivalry: true },
      next: (st) => { st.week = 15; return "week_weekday_hub"; }
    },

    branch_winter_crypt: {
      bg: "catacombs",
      music: "mystery",
      lines: () => [
        {
          cg: "cg_catacombs_ghost",
          stage: { center: { char: "cat", mood: L("Сяючі очі провідника", "Lantern-Eyed Guide"), emote: "🐾" } },
          text: L(
            "Кіт Шредінгер упевнено веде нас повз срібне марево старого літописця до потаємної ніші 1775 року! Там ми знаходимо козацьку мідну скриньку з літописом засланих київських майстрів і рідкісний архівний манускрипт — безцінний для нашої гідності й пам'яті.",
            "Comrade Schrödinger trots fearlessly past the gentle silver apparition of the 1775 chronicler straight to a hidden stone alcove! Inside rests a copper Cossack box holding the chronicle of exiled Kyiv artisans—a priceless testament to quiet dignity."
          )
        }
      ],
      effects: { samizdat: 6, bimba: 6, affection: { valeria: 8, sofiya: 8, marta: 6 }, noRivalry: true, flags: { deepCryptSecret: true } },
      next: (st) => { st.week = 15; return "week_weekday_hub"; }
    },

    branch_summer_split: {
      chapter: () => L("ЛІТНЯ РОЗВИЛКА (ТИЖДЕНЬ 23) • РІЧКА ЧИ ОБСЕРВАТОРІЯ", "SUMMER EXCLUSIVE BRANCH (WEEK 23) • RIVER FEST OR OBSERVATORY"),
      bg: "monastery_summer",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Сонячне літо", "Midsummer Breeze"),
          text: L(
            "Золотий червень розквітчає монастирський сад польовими квітами. Перед Івана Купала на команду чекає остання ексклюзивна розвилка сезону!",
            "Golden June covers the monastery orchard in meadow wildflowers. Ahead of Ivana Kupala, one final mutually exclusive summer branch awaits our team!"
          )
        }
      ],
      choicePrompt: () => L("ЛІТНЯ РОЗВИЛКА — Оберіть свій унікальний літній спогад!", "SUMMER SPLIT — Choose Your Exclusive Summer Memory!"),
      choices: () => [
        {
          cardImg: "assets/bg/river.jpg",
          cardSub: L("Співи, хачапурі, човни й 312-й батальйон", "Boats, Songs, Khachapuri & Solidarity"),
          label: L("Гілка А: Великий пікнік солідарності на річці Чусовій", "Path A: Open Chusovaya River Solidarity Picnic"),
          tag: L("Ексклюзивна гілка", "Exclusive Branch"),
          onSelect: (s) => { s.flags.branchSummerDone = true; s.flags.branchSummer = "river_fest"; },
          next: "branch_summer_river"
        },
        {
          cardImg: "assets/bg/ural_forest_camp.jpg",
          cardSub: L("Телескоп на скелі, зорі й тиха розмова", "Mountain Ridge Telescope & Quiet Stars"),
          label: L("Гілка Б: Нічна гірська обсерваторія під зорями Уралу", "Path B: Quiet Mountain Ridge Stargazing Refuge"),
          tag: L("Ексклюзивна гілка", "Exclusive Branch"),
          onSelect: (s) => { s.flags.branchSummerDone = true; s.flags.branchSummer = "observatory"; },
          next: "branch_summer_observatory"
        }
      ]
    },

    branch_summer_river: {
      bg: "river",
      music: "cossack",
      lines: () => [
        {
          stage: {
            left: { char: "darya", mood: L("Сміх на воді", "Sunlit Laughter"), emote: "☀️" },
            right: { char: "rajesh", mood: L("Гітара й чай", "Summer Joy"), emote: "🎸" }
          },
          text: L(
            "На сонячному березі Чусової Клава, Ніно, Семен, Дар'я, Раджеш і хлопці з 312-го батальйону влаштовують справжнє свято дружби: човнові перегони, гарячі пиріжки, українські та грузинські пісні, від яких співає вся долина!",
            "Along the sparkling Chusovaya bank, Klava, Nino, Semyon, Darya, Rajesh, and the 312th Battalion throw a joyful river picnic—rowboat races, warm pies, and Ukrainian and Georgian harmonies echoing across the valley!"
          )
        }
      ],
      effects: { battalion: 12, rubles: 10, affection: { darya: 8, klava: 8, nino: 8, rajesh: 10 }, noRivalry: true },
      next: (st) => { st.week = 24; return "week_weekday_hub"; }
    },

    branch_summer_observatory: {
      bg: "ural_forest_camp",
      music: "lullaby",
      lines: () => [
        {
          stage: {
            left: { char: "marta", mood: L("Окуляри до зір", "Starlight Wonder"), emote: "🔭" },
            right: { char: "gena", mood: L("Тихе захоплення", "Quiet Awe"), emote: "✨" }
          },
          text: L(
            "Високо на гірському хребті, де повітря пахне живицею, професор Бергер, Валерія, Софія, Марта й Гена встановлюють старий латунний телескоп. Дивлячись на сузір'я Лебедя, ми даємо тиху клятву: нашу науку ніколи не використають для зла.",
            "High on the pine-scented Ural ridge, Prof. Berger, Valeria, Sofiya, Marta, and Gena set up an antique brass telescope. Gazing up at Cygnus, we swear a quiet vow: our science will serve life and peace, never fear."
          )
        }
      ],
      effects: { bimba: 12, compass: 2, suspicion: -6, affection: { valeria: 8, sofiya: 8, marta: 8, gena: 10 }, noRivalry: true },
      next: (st) => { st.week = 24; return "week_weekday_hub"; }
    }
  });
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 6. SPRING URAL MOUNTAIN CAMPING: RIVER SWIMSUIT COVE, FISHING, WATER GAMES & TRAIL OF COURAGE (WK 21)
    // =========================================================================
    spring_ural_camping: {
      chapter: () => L("ВЕСНЯНИЙ ПОХІД В УРАЛ • СОНЯЧНА РІЧКА І КУПАЛЬНИКИ!", "SPRING URAL CAMPING • SUNLIT RIVER COVE & SWIMSUIT DAY!"),
      bg: "monastery_spring",
      music: "verkhovyno",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Весняна експедиція!", "Spring Expedition!"),
          text: L(
            "У травні 1944-го яблуні й черемха біля стін Свято-Миколаївського монастиря вибухають білим цвітом! Генерал Зубов із несподіваним добродушшям дає команді дводенну перепустку на «польові магнітні виміри» — себто справжній **весняний похід із наметами в Уральські гори**!",
            "In May 1944, apple and bird-cherry blossoms burst snow-white around St. Nicholas Monastery! With rare gruff kindness, General Zubov signs a two-day pass for 'field geomagnetic surveys'—which means a real **spring camping trip into the Ural Mountains**!"
          )
        },
        {
          bg: "river",
          cg: "cg_river_swim_ensemble",
          sfx: "heart",
          text: L(
            "Щойно ми розбиваємо брезентові намети на сосновій галявині, за скелями відкривається справжній рай — **прогріта сонцем бірюзова річкова бухта**! За десять хвилин уся команда виходить до води: Валерія шаріється в елегантному **чорному купальнику** під солом'яним капелюшком, Софія — у ніжно-блакитному, Дар'я — у спортивному **червоному змагальному купальнику**, Марта — у класичному **темно-синьому шкільному купальнику** з латунними окулярами, Клава хизується **імпортним смарагдовим роздільним купальником**, Ніно чарівна у **червоно-білому в горошок**, а Гена з Раджешем регочуть у воді під наглядом кота Шредінгера!",
            "The moment our canvas tents go up in the pine clearing, we discover pure paradise beyond the boulders—a **sun-warmed turquoise mountain river cove**! Ten minutes later the crew steps onto the pebbles: Valeria blushes in a sleek **black swimsuit** beneath a straw sunhat, Sofiya wears soft sky-blue, Darya sports an athletic **crimson competition swimsuit**, Marta wears a classic **dark-navy school swimsuit** with brass goggles, Klava turns heads in a **smuggled imported emerald two-piece**, Nino beams in **cute red-and-white polka dots**, and Gena and Dr. Rajesh laugh in the shallows while Comrade Schrödinger supervises from a warm boulder!"
          )
        }
      ],
      onEnter: (st) => {
        st.flags.riverActivitiesDone = [];
      },
      next: "spring_camping_river_hub"
    },

    spring_camping_river_hub: {
      bg: "river",
      music: "carpathian_bloom",
      clearStage: true,
      lines: (st) => {
        const count = (st.flags.riverActivitiesDone || []).length;
        return [
          {
            protagMood: L("Сонячні забави!", "Sunlit River Fun!"),
            text: count === 0
              ? L(
                  "Сонце виблискує на бірюзовій воді, сміх лунає над уральськими соснами! Чим зайнятися спершу на нашому річковому пляжі? (Встигнете обрати дві розваги до заходу сонця!)",
                  "Sunlight glitters across turquoise rapids while laughter rings through the Ural pines! Which riverside adventure should we jump into first? (You have time for two activities before sunset!)"
                )
              : L(
                  "Сонце ще високо над соснами — встигнемо ще на одну веселу розвагу біля річки, перш ніж розпалювати вечірнє багаття!",
                  "The sun is still bright above the pines—just enough time for one more riverside adventure before evening campfire!"
                )
          }
        ];
      },
      choicePrompt: () => L("РІЧКОВИЙ ПЛЯЖ — Оберіть водяну гру, риболовлю чи волейбол!", "RIVER COVE — Choose Splash Games, Fishing, or Water Volleyball!"),
      choices: (st) => {
        const done = st.flags.riverActivitiesDone || [];
        const uk = window.LANG === "uk";
        const opts = [];
        if (!done.includes("splash")) {
          opts.push({
            cardImg: "assets/cg/cg_river_splash_girls.jpg",
            cardSub: uk ? "Валерія, Дар'я і Клава у бризках!" : "Valeria, Darya & Klava Splash Battle!",
            label: uk ? "💦 Водяна битва та веселі бризки!" : "💦 All-Out River Splash Fight!",
            onSelect: (s) => { s.flags.riverActivitiesDone.push("splash"); },
            next: "river_act_splash"
          });
        }
        if (!done.includes("fishing")) {
          opts.push({
            cardImg: "assets/cg/cg_river_fishing_cozy.jpg",
            cardSub: uk ? "Софія, Ніно, Марта й кіт Шредінгер" : "Sofiya, Nino, Marta & Schrödinger",
            label: uk ? "🎣 Затишна риболовля з бамбуковими вудками" : "🎣 Cozy Bamboo Pier Fishing & Cat Watch",
            onSelect: (s) => { s.flags.riverActivitiesDone.push("fishing"); },
            next: "river_act_fishing"
          });
        }
        if (!done.includes("volleyball")) {
          opts.push({
            cardImg: "assets/cg/cg_river_volleyball_games.jpg",
            cardSub: uk ? "Дар'я, Ніно, Гена, Раджеш і Валерія" : "Darya, Nino, Gena, Raj & Valeria",
            label: uk ? "🏐 Водний волейбол і перегони на плоті!" : "🏐 River Water-Volleyball & Raft Race!",
            onSelect: (s) => { s.flags.riverActivitiesDone.push("volleyball"); },
            next: "river_act_volleyball"
          });
        }
        if (!done.includes("boys_krutov")) {
          opts.push({
            cardImg: "assets/cg/cg_river_boys_krutov.jpg",
            cardSub: uk ? "Чумак, Остап, Гена, Раджеш і крінжовий Крутов!" : "Chumak, Ostap, Gena, Raj & Cringe Krutov!",
            label: uk ? "🤣 Чоловічий заплив і «гідродинаміка» Крутова" : "🤣 Boys' River Swim & Krutov's Cringe Float!",
            onSelect: (s) => { s.flags.riverActivitiesDone.push("boys_krutov"); },
            next: "river_act_boys_krutov"
          });
        }
        return opts;
      }
    },

    river_act_boys_krutov: {
      bg: "river",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          cg: "cg_river_boys_krutov",
          speaker: "krutov",
          text: L(
            "«НЕ СМІЯТИСЯ! ЦЕ НАУКОВА ПЕРЕВІРКА ПЛАВУЧОСТІ!» — на протилежному березі раптом виринає блідий московський кар'єрист **академік Крутов** у безглуздому смугастому трико 1910 року, велетенському надувному колі на животі та з прищіпкою на носі! Щойно він підіймає палець із лекцією про «пролетарський закон Архімеда», як із хлюпотом послизається на моховому камені — доки Чумак, Остап, Гена й Раджеш регочуть аж до сліз, а я зберігаю незворушні вуса!",
            "\"STOP LAUGHING! THIS IS AN OFFICIAL BUOYANCY INSPECTION!\" Across the cove appears pale Moscow careerist **Academician Krutov** squeezed into an absurd 1910s horizontal-striped Victorian bathing singlet, an oversized inflatable swim ring, and a clothespin on his nose! Mid-lecture on 'proletarian Archimedes principles,' he slips spectacularly on a mossy stone—sending Chumak, Ostap, Gena, and Dr. Rajesh into roaring tears of laughter while I raise one aristocratic eyebrow!"
          )
        }
      ],
      choices: () => [
        {
          cardImg: "assets/chars/rajesh_smile.jpg",
          cardPortrait: true,
          label: L("По-джентльменськи підтримати Раджеша й Остапа, сухо зауваживши: «Блискуча демонстрація центру тяжіння, академіку!»", "Trade grins with Dr. Rajesh & Ostap and deadpan: \"A textbook demonstration of unstable equilibrium, Academician!\""),
          effects: { affection: { rajesh: 12, gena: 8 }, dignity: 10, suspicion: -4, noRivalry: true },
          next: (st) => ((st.flags.riverActivitiesDone || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        },
        {
          cardImg: "assets/chars/taras.jpg",
          cardPortrait: true,
          label: L("Дати Чумаку й Гені влаштувати гігантську хвилю просто під рятівне коло Крутова!", "Let Starshina Chumak & Gena launch a colossal splash wave straight under Krutov's swim ring!"),
          effects: { affection: { gena: 12, rajesh: 8 }, battalion: 10, suspicion: 3, noRivalry: true },
          next: (st) => ((st.flags.riverActivitiesDone || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        }
      ]
    },

    river_act_splash: {
      bg: "river",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          cg: "cg_river_splash_girls",
          speaker: "klava",
          text: L(
            "«Тримайся, професоре, на тебе йде чорноморський шторм!» — Клава грайливо хлюпає цілою хвилею райдужних бризок, Дар'я регоче й підіймає фонтан води, а розшаріла Валерія сміється, намагаючись урятувати свої біляві коси й одночасно оббризкати мене у відповідь!",
            "\"Brace yourself, Professor—Black Sea squall incoming!\" Klava flicks a rainbow arc of sparkling spray, Darya bursts out laughing behind a tidal splash, and a blushing Valeria giggles furiously trying to shield her braids while splashing me right back!"
          )
        }
      ],
      choices: () => [
        {
          cardImg: "assets/chars/valeria_blush.jpg",
          cardPortrait: true,
          label: L("Встати щитом перед Валерією від хвилі Клави й зловити її щасливий погляд!", "Shield Valeria from Klava's splash wave & catch her dazzling flustered smile!"),
          effects: { affection: { valeria: 12, klava: 5, darya: 5 }, noRivalry: true },
          next: (st) => ((st.flags.riverActivitiesDone || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        },
        {
          cardImg: "assets/chars/klava_smile.jpg",
          cardPortrait: true,
          label: L("Об'єднатися з Клавою й Дар'єю у веселу «водну контратаку» проти всіх!", "Team up with Klava & Darya for a playful splash counter-attack!"),
          effects: { affection: { klava: 10, darya: 10, valeria: 4 }, noRivalry: true },
          next: (st) => ((st.flags.riverActivitiesDone || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        }
      ]
    },

    river_act_fishing: {
      bg: "river",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          cg: "cg_river_fishing_cozy",
          speaker: "nino",
          text: L(
            "«БАТОНО ПЕТРЕ, КЛЮЄ! ТЯГНИ!» — на сонячній дерев'яній кладці Ніно тріумфально витягає з прозорої води блискучу гірську форель! Поруч Софія ніжно сміється, тримаючи бамбукову вудку, Марта серйозно вивчає червоний поплавок крізь латунні окуляри, а кіт Шредінгер уже опустив пухнасту лапу просто до рибного відерця!",
            "\"BATONO PETRO, IT'S BITING! PULL!\" On the sunlit timber pier, Nino triumphantly reels a gleaming silver mountain trout out of the crystal current! Beside her Sofiya laughs softly with her bamboo rod, Marta inspects her red cork bobber through brass goggles, and Comrade Schrödinger is already dipping a fluffy paw into the fish bucket!"
          )
        }
      ],
      choices: () => [
        {
          cardImg: "assets/chars/sofiya_smile.jpg",
          cardPortrait: true,
          label: L("Сісти поруч із Софією, накрити її плечі сонячною шаллю й тихо ловити рибу разом.", "Sit close beside Sofiya, share the bamboo rod & enjoy quiet sunlit laughter."),
          effects: { affection: { sofiya: 12, nino: 6, marta: 5 }, rubles: 8, noRivalry: true },
          next: (st) => ((st.flags.riverActivitiesDone || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        },
        {
          cardImg: "assets/chars/nino_smile.jpg",
          cardPortrait: true,
          label: L("Допомогти Ніно й Марті наловити повне відерце для юшки (і пригостити кота Шредінгера першою рибкою!).", "Help Nino & Marta fill the bucket for campfire fish soup (and toss Comrade Schrödinger the first minnow!)."),
          effects: { affection: { nino: 12, marta: 10, sofiya: 5 }, rubles: 10, noRivalry: true },
          next: (st) => ((st.flags.riverActivitiesDone || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        }
      ]
    },

    river_act_volleyball: {
      bg: "river",
      music: "cossack",
      clearStage: true,
      lines: () => [
        {
          cg: "cg_river_volleyball_games",
          speaker: "darya",
          text: L(
            "«ПРИЙМАЙТЕ ПОДАЧУ, ФІЗИКИ!» — у блискучих бризках Дар'я злітає над водою, посилаючи смугастий пляжний м'яч просто через річку! Гена й Раджеш із реготом стрибають наперебій у воду, Ніно підстрибує від захвату, Марта вболіває з плота, а Валерія в капелюшку сміється, дуючи в суддівський свисток!",
            "\"RETURN THIS SERVE, PHYSICISTS!\" Leaping out of glittering spray, Darya spikes the striped beach ball straight across the river! Gena and Dr. Rajesh dive wildly in splashing arcs while Nino jumps cheering, Marta waves from the wooden raft, and Valeria laughs behind her brass referee whistle!"
          )
        }
      ],
      choices: () => [
        {
          cardImg: "assets/chars/gena_smile.jpg",
          cardPortrait: true,
          label: L("Стрибнути у воду пліч-о-пліч із Геною й Раджешем та витягти вирішальний м'яч!", "Dive into the sparkling spray beside Gena & Dr. Rajesh for the match-winning save!"),
          effects: { affection: { gena: 12, rajesh: 12, darya: 6 }, noRivalry: true },
          next: (st) => ((st.flags.riverActivitiesDone || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        },
        {
          cardImg: "assets/chars/darya_smile.jpg",
          cardPortrait: true,
          label: L("Зіграти в команді Дар'ї та Ніно — і відсвяткувати перемогу гучним стрибком із плота!", "Join Darya & Nino's powerhouse squad—and celebrate with a cannonball off the raft!"),
          effects: { affection: { darya: 12, nino: 10, marta: 6 }, noRivalry: true },
          next: (st) => ((st.flags.riverActivitiesDone || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        }
      ]
    },

    spring_camping_river_sunset: {
      bg: "river",
      music: "mountain_echoes",
      clearStage: true,
      lines: () => [
        {
          cg: "cg_river_sunset_swim",
          sfx: "heart",
          speaker: "sofiya",
          text: L(
            "Коли сонце сідає за уральські сосни, зафарбовуючи тиху річку золотом і трояндовим світлом, ми всі збираємося на теплій вишитій ковдрі край води. У м'яких рушниках після купання Валерія, Софія, Клава й Ніно розливають пахучий ягідний чай і діляться стиглими персиками: «Якби час міг зупинитися хоч на один такий вечір, Петре...» — шепоче Софія, поки в траві прокидаються перші світлячки.",
            "As the sun sinks behind the Ural pines turning the ripples amber and rose, everyone gathers on a warm woven blanket along the shore. Wrapped in soft dry towels after swimming, Valeria, Sofiya, Klava, and Nino pour fragrant berry tea and pass golden peaches: \"If only time could pause on one evening just like this, Petro...\" Sofiya murmurs as the first fireflies wake in the grass."
          )
        }
      ],
      next: "spring_camping_courage_intro"
    },

    spring_camping_courage_intro: {
      chapter: () => L("ВЕСНЯНИЙ ПОХІД В УРАЛ • СТЕЖКА ХОРОБРОСТІ", "SPRING URAL CAMPING • TRAIL OF COURAGE"),
      bg: "ural_forest_camp",
      music: "mystery",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "gena", mood: L("Рюкзак і компас", "Eager Explorer"), emote: "🏕️" },
            center: { char: "nino", mood: L("Шашлик і вогнище!", "Campfire Queen"), emote: "🔥" },
            right: { char: "bubnov", mood: L("Гітара й казанок", "Campfire Bard"), emote: "🎸" }
          },
          speaker: "bubnov",
          text: L(
            "Перевдягнувшись у теплі светри біля наметів, команда збирається коло вечірнього багаття, де в казанку вже парує свіжа форелева юшка! Щойно сутінки огортають вікові сосни, Ніно й Клава оголошують традиційне нічне випробування: **«Стежку хоробрості»** до Старого Каменя в лісі!",
            "Changed back into cozy wool sweaters beside the glowing campfire where fresh trout soup steams in the kettle, the crew gathers as twilight blankets the towering pines. Right on cue, Nino and Klava declare the classic camping rite: the **'Trail of Courage'** to Echo Stone deep in the woods!"
          )
        },
        {
          cg: "cg_forest_courage_test",
          music: "mystery",
          speaker: "gena",
          text: L(
            "«Правило просте!» — сяє Гена, підіймаючи латунний ліхтар над світлячками. «Ідемо парами без карти до Каменя Луни й назад — а хто з наших сміливців ховатиметься за соснами, щоб полоскотати нерви, дізнаємося дорогою! Петре, кого береш у пару на Стежку хоробрості?»",
            "\"Simple rules!\" Gena grins, lifting a glowing brass lantern amid floating fireflies. \"We walk in pairs without a map to Echo Stone and back—and whoever hides behind the pines to spook us gets zero marshmallows! Petro, who's your partner on the Trail of Courage?\""
          )
        }
      ],
      choicePrompt: () => L("СТЕЖКА ХОРОБРОСТІ — Оберіть напарника для нічного лісу!", "TRAIL OF COURAGE — Choose Your Forest Partner!"),
      choices: () => {
        const uk = window.LANG === "uk";
        const partners = [
          { id: "valeria", ukName: "Майор Валерія", enName: "Major Valeria", subUk: "Спокій серед темних сосен", subEn: "Steady nerve in the dark" },
          { id: "sofiya", ukName: "Д-р Софія", enName: "Dr. Sofiya", subUk: "Тримається за твій рукав", subEn: "Clutching your coat sleeve" },
          { id: "darya", ukName: "Сержант Дар'я", enName: "Sgt. Darya", subUk: "Лякає навіть лісовиків", subEn: "Fears neither bear nor ghost" },
          { id: "marta", ukName: "Марта «Фрау Бліц»", enName: "Marta Lindemann", subUk: "Вимірює привидів вольтметром", subEn: "Measuring ghosts by lantern" },
          { id: "klava", ukName: "Клава Зайцева", enName: "Klava Zaitseva", subUk: "Сміється з усіх страшилок", subEn: "Laughing at every shadow" },
          { id: "nino", ukName: "Ніно Кіпіані", enName: "Nino Kipiani", subUk: "Ховається за твоєю спиною", subEn: "Peeking over your shoulder" },
          { id: "gena", ukName: "Аспірант Гена", enName: "Aspirant Gena", subUk: "Несе ліхтар і клянеться, що не боїться", subEn: "Lantern-bearer swearing he's fearless" },
          { id: "rajesh", ukName: "Д-р Раджеш «Радж»", enName: "Dr. Rajesh 'Raj'", subUk: "Із термосом масала-чаю й теплою усмішкою", subEn: "Warm thermos of masala chai & steady smile" }
        ];
        return partners.map((p) => ({
          cardImg: window.CHARACTERS[p.id].img,
          cardPortrait: true,
          cardSub: uk ? p.subUk : p.subEn,
          label: uk ? p.ukName : p.enName,
          onSelect: (s) => { s.flags.couragePartner = p.id; s.flags.springCampingDone = true; },
          next: "spring_camping_trail"
        }));
      }
    },

    spring_camping_trail: {
      bg: "ural_forest_camp",
      music: "noir",
      lines: (st) => {
        const pid = st.flags.couragePartner || "valeria";
        const p = window.LANG === "uk" ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            stage: { center: { char: pid, mood: L("Світло ліхтаря", "Lantern Glow"), emote: "🌲" } },
            text: L(
              `Глибоко під віковими уральськими соснами вітер раптом задуває наш ліхтар! У кущах щось голосно тріщить, блимають два зелені вогники, й лунає моторошне завивання! ${p.shortName} завмирає поруч зі мною в напівтемряві.`,
              `Deep beneath ancient Ural pines, a mountain gust suddenly snuffs out our brass lantern! Twigs snap loudly in the ferns, two glowing eyes flash, and an eerie ghostly wail echoes! ${p.shortName} freezes beside me in the silver twilight.`
            )
          }
        ];
      },
      choices: (st) => {
        const pid = st.flags.couragePartner || "valeria";
        return [
          {
            label: L("Спокійно взяти їх за руку, заступити собою й знову запалити сірник: «Я поруч — гляньмо разом, хто там!»", "Take their hand calmly, step beside them, and strike a match: \"I've got you—let's see who's there together!\""),
            tag: L("Справжня хоробрість", "True Courage"),
            effects: { affection: { [pid]: 18 }, compass: 1, noRivalry: true },
            next: "spring_camping_reveal_brave"
          },
          {
            label: L("Вдатися до жарту й крикнути в темряву: «Виходь на чай, лісовику, у нас є хачапурі!»", "Laugh into the dark and shout: \"Come out for tea, forest spirit—we brought khachapuri!\""),
            tag: L("Весела кмітливість", "Witty Defusal"),
            effects: { affection: { [pid]: 14 }, bimba: 4, noRivalry: true },
            next: "spring_camping_reveal_brave"
          },
          {
            label: L("З переляку висміяти їхнє здригання й рвонути назад до табору першим!", "Tease them for flinching and sprint back toward the campfire ahead of them!"),
            tag: L("Егоїстична втеча", "Selfish Panic"),
            effects: { affection: { [pid]: -12 }, resentment: { [pid]: 2 }, noRivalry: true },
            next: "spring_camping_reveal_coward"
          }
        ];
      }
    },

    spring_camping_reveal_brave: {
      bg: "ural_forest_camp",
      music: "tender",
      lines: (st) => {
        const pid = st.flags.couragePartner || "valeria";
        const p = window.LANG === "uk" ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            stage: {
              left: { char: pid, mood: L("Щасливий сміх і рум'янець", "Relieved Blush"), emote: "💗" },
              right: { char: "cat", mood: L("Переможне «Мяу!»", "Triumphant Meow!"), emote: "🐾" }
            },
            text: L(
              `Спалах сірника освітлює «лісового привида»: на моховому камені сидить пухнастий кіт Шредінгер у вишитому шарфику, а з-за сосни, давлячись від сміху, вилазять Семен «Балаганов» і Дар'я з білим простирадлом! ${p.shortName} сміється крізь рум'янець і міцно стискає мою руку: «Ти не здригнувся ані на мить, Петре... Біля багаття посидиш сьогодні поруч зі мною?»`,
              `The match flame reveals our 'forest phantom': fluffy Comrade Schrödinger perched royally on Echo Stone while Semyon 'Balaganov' and Darya tumble out from behind a pine tree choking with laughter under a white bedsheet! ${p.shortName} laughs through a bright blush and squeezes my fingers tight: \"You didn't flinch once, Petro... Will you sit right beside me by the campfire tonight?\"`
            )
          }
        ];
      },
      next: (st) => { st.week = 22; return "week_weekday_hub"; }
    },

    spring_camping_reveal_coward: {
      bg: "ural_forest_camp",
      music: "valse_noir",
      lines: (st) => {
        const pid = st.flags.couragePartner || "valeria";
        const p = window.LANG === "uk" ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            stage: { center: { char: pid, mood: L("Холодне розчарування", "Stung Disappointment"), emote: "❄️" } },
            text: L(
              `Коли за хвилину з лісу виходять усміхнені Балаганов із котом Шредінгером, а слідом — ображена ${p.shortName}, біля багаття западає незручна тиша. «Значить, у темряві ти кидаєш своїх, Петре?» — кидає ${p.shortName} і сідає на інший бік вогнища. Довго доведеться повертати цю довіру...`,
              `A minute later Balaganov strolls out holding Comrade Schrödinger, followed by a quietly hurt ${p.shortName}. Awkward silence falls over the campfire. \"So when the dark closes in, you leave your partner behind, Petro?\" ${p.shortName} asks softly and sits on the far side of the fire. That trust won't heal easily...`
            )
          }
        ];
      },
      next: (st) => { st.week = 22; return "week_weekday_hub"; }
    }
  });
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  // =========================================================================
  // 7. PROGRESSIVE FRONTLINE RADIO & SHORTWAVE NEWS DISPATCHES (OCT 1943–JUNE 1944)
  // =========================================================================
  window.FRONTLINE_DISPATCHES = {
    2: {
      note: "ukraine_front_1943_44",
      uk: "📻 **ЗВЕДЕННЯ З ФРОНТУ (ЖОВТЕНЬ 1943 • БИТВА ЗА ДНІПРО):** Чорний репродуктор у їдальні хрипить про криваві плацдарми на Букрині й Лютіжі. Увечері старшина Чумак пошепки розповідає, як сотні тисяч українських хлопців-«чорносвитників» кидають на переправу без одностроїв. За столом западає важка тиша.",
      en: "📻 **FRONTLINE DISPATCH (OCTOBER 1943 • BATTLE OF THE DNIPRO):** The canteen loudspeaker crackles with reports of fierce fighting at the Bukryn and Lyutezh bridgeheads. That evening, Starshina Chumak whispers of hastily mobilized Ukrainian village youths—the *Chornosvytnyky*—sent across the freezing river without uniforms. A heavy silence settles over the hall."
    },
    6: {
      note: "ukraine_front_1943_44",
      uk: "📻 **ЗВЕДЕННЯ З ФРОНТУ (6 ЛИСТОПАДА 1943 • ВИЗВОЛЕННЯ КИЄВА):** З репродуктора лунає салют — Червона армія увійшла до Києва! Софія й Остап плачуть із полегшенням, але потайне короткохвильове радіо Клави приносить гірку правду: Хрещатик у руїнах, а слідом за піхотою вже йдуть трибунали НКВС.",
      en: "📻 **FRONTLINE DISPATCH (NOVEMBER 6, 1943 • KYIV LIBERATED):** The state radio booms with Moscow's victory salute—Kyiv has been retaken! Sofiya and Prof. Ostap weep with relief, yet Klava's hidden shortwave brings the bitter truth: Khreshchatyk lies in ruins, and NKVD tribunals are already rolling in behind the infantry."
    },
    10: {
      note: "ukraine_front_1943_44",
      uk: "📻 **ЗВЕДЕННЯ З ФРОНТУ (ГРУДЕНЬ 1943 • ЖИТОМИР І ВОЛИНЬ):** Фронт просувається на захід до Житомира й Бердичева. У бараці з'являється свіжа московська газета з грізною статтею про «буржуазних націоналістів на Волині» — політруки в Зарічному-404 раптом починають підозріло прислухатися до кожного українського слова.",
      en: "📻 **FRONTLINE DISPATCH (DECEMBER 1943 • ZHYTOMYR & VOLYN):** The front pushes west toward Zhytomyr and Berdychiv. A fresh Moscow newspaper arrives with a furious editorial condemning 'bourgeois nationalists in Volyn'—and suddenly every political officer in Zarechny-404 listens twice as sharply whenever Ukrainian is spoken."
    },
    14: {
      note: "bandera_upa_history",
      uk: "📻 **ЗВЕДЕННЯ З ФРОНТУ (СІЧЕНЬ 1944 • КОРСУНЬ І ШЕПІТ ПРО БАНДЕРУ):** Поки на Черкащині точиться Корсунь-Шевченківська битва, на коротких хвилях у котельні Клави чути тривожні вісті із Західної України: у лісах Волині й Карпат загони УПА б'ються і проти німців, і проти НКВС, а ім'я **Степана Бандери** — хоч самого його нацисти тримають у концтаборі Заксенгаузен ще з 1941-го — доводить московських слідчих до панічної люті. «Будьте вдесятеро обережніші, Петре, — шепоче Остап. — Сьогодні ярлик \"бандерівця\" — це миттєвий етап на Колиму».",
      en: "📻 **FRONTLINE DISPATCH (JANUARY 1944 • KORSUN & WHISPERS OF BANDERA):** While the Korsun-Cherkasy pocket rages in central Ukraine, Klava's shortwave catches urgent whispers from western Ukraine: in the forests of Volyn and the Carpathians, UPA insurgents fight both Nazi forces and returning NKVD units—and the mere name **Stepan Bandera** (though the Gestapo itself locked him in Sachsenhausen concentration camp back in 1941!) sends Moscow's investigators into a frenzy. \"Watch every single word, Petro,\" Ostap murmurs. \"Right now, getting stamped a 'Banderite' means an instant one-way train to Kolyma.\""
    },
    17: {
      note: "bandera_upa_history",
      uk: "📻 **ЗВЕДЕННЯ З ФРОНТУ (ЛЮТИЙ 1944 • РІВНЕ, ЛУЦЬК І НАКАЗ НКВС):** Після взяття Рівного й Луцька до Об'єкта-404 приходить таємний циркуляр Берії: посилити перевірки всіх українських фахівців на «симпатії до бандерівського підпілля». Навіть Гена й Дар'я стишують голос, коли повз проходять патрулі — кожна зайва папірчина самвидаву тепер пахне ГУЛАГом.",
      en: "📻 **FRONTLINE DISPATCH (FEBRUARY 1944 • RIVNE, LUTSK & NKVD DIRECTIVE):** Following the capture of Rivne and Lutsk, a secret Beria circular reaches Object-404 ordering tightened vetting of all Ukrainian specialists for 'sympathy toward the Banderite underground.' Even Gena and Darya lower their voices near patrols—every loose scrap of samizdat now carries the cold shadow of the GULAG."
    },
    20: {
      note: "ukraine_front_1943_44",
      uk: "📻 **ЗВЕДЕННЯ З ФРОНТУ (БЕРЕЗЕНЬ–КВІТЕНЬ 1944 • ПРОРИВ ДО ОДЕСИ):** Весняне бездоріжжя не спиняє фронту — армія виходить до Дністра й наближається до рідної Клавиної Одеси! Клава цілу ніч не відходить від радіоприймача, доки Раджеш підливає їй гарячий масала-чай.",
      en: "📻 **FRONTLINE DISPATCH (MARCH–APRIL 1944 • DRIVE ON ODESSA):** Spring mud cannot stall the offensive—frontline divisions reach the Dniester and close in on Klava's beloved Odessa! Klava sits glued to her shortwave all night while Dr. Rajesh quietly refills her glass with hot masala chai."
    },
    22: {
      note: "ukraine_front_1943_44",
      uk: "📻 **ЗВЕДЕННЯ З ФРОНТУ (ТРАВЕНЬ 1944 • КРИМ І ЧОРНА ЗВІСТКА):** З репродуктора лунають марші про визволення Севастополя — того самого Криму, який колись у 1918-му брав полковник Петро Болбочан. Та за кілька днів залізничники приносять страшну звістку: цілий кримськотатарський народ уночі вивозять у товарняках на схід. У бараці ніхто не спить до світанку.",
      en: "📻 **FRONTLINE DISPATCH (MAY 1944 • CRIMEA & A DARK SHADOW):** State loudspeakers celebrate the retaking of Sevastopol—the very peninsula Colonel Petro Bolbochan liberated in 1918. Yet days later, railwaymen whisper a chilling report: the entire Crimean Tatar people are being deported east in cattle cars overnight. Nobody in the barracks sleeps until dawn."
    },
    25: {
      note: "ukraine_front_1943_44",
      uk: "📻 **ЗВЕДЕННЯ З ФРОНТУ (ЧЕРВЕНЬ 1944 • НОРМАНДІЯ Й ОПЕРАЦІЯ «БАГРАТІОН»):** Союзники висадилися в Нормандії, а на Східному фронті почався грандіозний наступ! Кінець світової війни вже видніється на обрії — і всі в Об'єкті-404 відчувають, що Москва скоро вирішить нашу долю назавжди.",
      en: "📻 **FRONTLINE DISPATCH (JUNE 1944 • NORMANDY & OPERATION BAGRATION):** Allied troops have landed in Normandy while a massive Eastern Front offensive rolls west! The end of the war is finally in sight—and everyone at Object-404 knows Moscow will soon seal our fate forever."
    }
  };

  // =========================================================================
  // 8. SERIOUS NKVD ARTICLE 58 MIDNIGHT INTERROGATION CRISIS (SUSPICION >= 68%)
  // =========================================================================
  Object.assign(window.STORY_SCENES, {
    nkvd_article58_crisis: {
      chapter: () => L("🚨 НІЧНИЙ ДОПИТ НКВС • СТАТТЯ 58 (ЗАГРОЗА ГУЛАГУ!)", "🚨 2:00 AM NKVD INTERROGATION • ARTICLE 58 (GULAG RISK!)"),
      bg: "office",
      music: "crisis",
      clearStage: true,
      note: "bandera_upa_history",
      lines: (st) => [
        {
          cg: "cg_nkvd_interrogation",
          sfx: "stamp",
          shake: true,
          protagMood: L("Крижаний піт", "Cold Sweat"),
          text: L(
            `О другій ночі різкий стукіт у двері барака зриває мене з ліжка! **Підозра НКВС сягнула критичної позначки (${st.suspicion}%)!** Озброєний конвой заводить мене до сліпучо освітленого кабінету під портретом Берії. На зеленому сукні лежить товста червона папка з моїм прізвищем і печаткою **«СТАТТЯ 58-10 / АНТИРАДЯНСЬКА АГІТАЦІЯ»**.`,
            `At 2:00 AM a sharp rifle-butt knock tears me from sleep! **NKVD Suspicion has hit critical mass (${st.suspicion}%)!** Armed escorts march me beneath a blinding desk lamp. On the green baize sits a thick crimson dossier bearing my name and a fresh stamp: **'ARTICLE 58-10 / ANTI-SOVIET AGITATION.'**`
          )
        },
        {
          stage: {
            left: { char: "krutov", mood: L("Крижаний допит", "Cold Interrogation"), emote: "📋" },
            right: { char: "valeria", mood: L("Бліде занепокоєння", "Pale Tension"), emote: "💧" }
          },
          speaker: "krutov",
          text: L(
            "«Поясніть-но слідству, в'язню Болбочан! Випадкові розмови про **Степана Бандеру** і фронт, зниклий папір, заборонені вірші — і затримки з \"Бімбою-1\"! Один підпис — і завтра вранці ви в наручниках їдете у вагонзаку на **Колиму на двадцять п'ять років без права листування**! Що скажете на свій захист?»",
            "\"Explain yourself to State Security, Prisoner Bolbochan! Whispered frontline rumors about **Stepan Bandera**, missing paper, banned verses—and endless delays on Bimba-1! One signature and at dawn you ride in irons inside a Stolypin railcar to **Kolyma for twenty-five years without correspondence**! What do you say?\""
          )
        }
      ],
      choicePrompt: () => L("🚨 ПІД ЗАГРОЗОЮ ГУЛАГУ — ОДИН НЕВІРНИЙ КРОК ОЗНАЧАЄ АРЕШТ!", "🚨 GULAG WARRANT ON THE DESK — ONE WRONG WORD MEANS KOLYMA!"),
      choices: (st) => [
        {
          label: L("Пожертвувати частиною таємних запасів (віддати 12 рублів «компенсації» й знищити 2 зошити самвидаву), перевівши все у сухий фізичний звіт.", "Sacrifice contraband (pay 12 Rubles 'material audit' & burn 2 Samizdat notebooks) to bury the charge under dry physics logs."),
          tag: L("Важка жертва заради порятунку", "Heavy Sacrifice for Survival"),
          condition: () => st.rubles >= 10 || st.samizdat >= 2,
          effects: { rubles: -12, samizdat: -2, suspicion: -18, bimba: 4, compass: -2 },
          next: "nkvd_crisis_survived"
        },
        {
          label: L("Звернутися поглядом до Валерії й холоднокровно довести формулами на дошці, що затримка рятує реактор від вибуху (ризикований блеф!).", "Lock eyes with Valeria and launch a razor-sharp physics counter-bluff proving the delay prevents a catastrophic meltdown!"),
          tag: L("Ризикований блеф (залежить від довіри Валерії й «Бімби»)", "High-Stakes Bluff"),
          effects: {
            suspicion: (st.affection.valeria >= 35 || st.bimba >= 55) ? -14 : 18,
            bimba: 3
          },
          next: (s) => (s.suspicion >= 100 ? "ending_bad_kolyma" : (s.affection.valeria >= 35 || s.bimba >= 55) ? "nkvd_crisis_survived" : "nkvd_crisis_worse")
        },
        {
          label: L("Гнівно кинути слідчому правду в очі: «Ваш терор і табори не зламали Україну і не зламають мене!»", "Defiantly throw the truth in his face: \"Your terror and GULAG camps never broke Ukraine and won't break me!\""),
          tag: L("Смертельний ризик ГУЛАГу!", "Extreme GULAG Risk!"),
          effects: { suspicion: 24, compass: 4, samizdat: 1 },
          next: (s) => (s.suspicion >= 100 ? "ending_bad_kolyma" : "nkvd_crisis_worse")
        }
      ]
    },

    nkvd_crisis_survived: {
      bg: "office",
      music: "noir",
      lines: () => [
        {
          stage: { center: { char: "valeria", mood: L("Тремтячий видих", "Trembling Relief"), emote: "💧" } },
          speaker: "valeria",
          text: L(
            "Коли слідчий нарешті неохоче зачиняє червону папку, Валерія зачиняє за ним двері й притуляється чолом до одвірка. «Ти ходиш по лезу бритви, Петре... Ще раз дійде до такого — і навіть я не зможу зупинити етап на Колиму. Тримай підозру нижче, благаю тебе!»",
            "When the investigator finally snaps the crimson folder shut, Valeria closes the door behind him and presses her forehead against the frame. \"You're walking on a razor's edge, Petro... One more night like this and even I won't be able to stop the Kolyma transport. Keep your head down, I beg you!\""
          )
        }
      ],
      next: (st) => { st.week++; return "week_weekday_hub"; }
    },

    nkvd_crisis_worse: {
      bg: "courtyard",
      music: "crisis",
      lines: () => [
        {
          sfx: "stamp",
          shake: true,
          text: L(
            "Мене відпускають до барака лише під посиленим конвоєм — червона папка лишається відкритою на столі слідчого! Усі вихідні перепустки під загрозою, а похмура тінь ГУЛАГу нависає над кожним наступним кроком...",
            "Guards march me back to the barracks under double escort—the crimson dossier stays open on the investigator's desk! Weekend town passes hang by a thread, and the cold shadow of the GULAG looms over every choice ahead..."
          )
        }
      ],
      next: (st) => {
        if (st.suspicion >= 100) return "ending_bad_kolyma";
        st.week++;
        return "week_weekday_hub";
      }
    }
  });
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 9. AMERICAN LEND-LEASE PARCEL, WARM HANDWRITTEN LETTER & SHORTWAVE RADIO (WK 9)
    // =========================================================================
    event_lend_lease_america: {
      chapter: () => L("ГРУДЕНЬ 1943 • АМЕРИКАНСЬКА ПОСИЛКА Й ГОЛОС ІЗ-ЗА ОКЕАНУ", "DECEMBER 1943 • AMERICAN LEND-LEASE PARCEL & SHORTWAVE VOICE"),
      bg: "barracks",
      music: "bukovyna_hearth",
      clearStage: true,
      note: ["lend_lease_america", "western_radio_svoboda"],
      lines: () => [
        {
          item: "lend_lease_parcel",
          stage: {
            left: { char: "klava", mood: L("Трофейний ящик!", "Smuggler's Grin"), emote: "📦" },
            right: { char: "rajesh", mood: L("Тепле здивування", "Warm Wonder"), emote: "✉️" }
          },
          speaker: "klava",
          text: L(
            "«Тсс, хлопці й дівчата — дивіться, що привіз «Студебекер» із розподільника!» — Клава підважує цвяходером сосновий ящик **американського ленд-лізу**, встелений пахучою стружкою. Усередині — червоно-золоті бляшанки американської тушонки, справжній чорний шоколад, товсті кремові вовняні шкарпетки... і перев'язаний стрічкою рукописний авіалист!",
            "\"Shh, everyone—look what the Studebaker supply truck dropped off!\" Klava pries open a pine **American Lend-Lease** relief crate packed with wood shavings. Inside gleam red-and-gold tins of U.S. pork *tushonka*, a real dark chocolate bar, thick cream wool socks... and a twine-tied handwritten airmail letter!"
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Доктор Раджеш і професор Бергер обережно перекладають англійські рядки вголос: *«Дорогий невідомий друже за океаном! Ми — родина Мельників із Піттсбурга, Пенсільванія. Моя бабуся родом із Полтави. Нехай ці теплі шкарпетки й шоколад зігріють тебе в сувору зиму. Знай: у вільному світі про вас пам'ятають і моляться, щоб закінчилися і війна, і тиранія. Із теплом — Оксана та Джон»*.",
            "Dr. Rajesh and Prof. Berger gently translate the neat English handwriting aloud: *\"Dear unknown friend across the ocean—we are the Melnyk family in Pittsburgh, Pennsylvania; my grandmother came from Poltava. May these warm wool socks and chocolate carry you through the bitter frost. Know that people in the free world remember you and pray for the day both war and tyranny end. With warmth—Oksana & John.\"*"
          )
        },
        {
          item: "frontline_radio",
          stage: {
            left: { char: "ostap", mood: L("Вологий блиск очей", "Deeply Moved"), emote: "📻" },
            right: { char: "klava", mood: L("Атлантичні хвилі", "Shortwave Glow"), emote: "🎶" }
          },
          speaker: "ostap",
          text: L(
            "Тієї ж миті Клава тихо підкручує шкалу короткохвильового приймача — крізь тріск зимового ефіру пробивається далекий джаз і чіткий голос **«Голосу Америки» та BBC** з новинами союзників! Професор Остап тихо всміхається: «Чуєте, Петре? Ніби саме повітря свободи долітає з Америки... Колись на цих хвилях заговорить ціле вільне українське **Радіо Свобода** — і жодні глушилки його не спинять!»",
            "Right then Klava nudges her shortwave dial—through winter static bursts distant swing jazz and the crisp English & Ukrainian voices of **Voice of America and the BBC** reporting Allied news! Prof. Ostap smiles softly: \"Hear that, Petro? Fresh air straight across the Atlantic... One day an entire free **Radio Liberty (*Radio Svoboda*)** will speak straight to Kyiv on these waves, and no jammer on earth will silence it!\""
          )
        }
      ],
      choicePrompt: () => L("АМЕРИКАНСЬКА ПОСИЛКА ТА ЛИСТ — Як розпорядитися цим теплом (пам'ятайте про пильність НКВС!)?", "AMERICAN RELIEF CRATE & LETTER — How Do You Share This Warmth (Mind NKVD Eyes!)?"),
      choices: () => [
        {
          cardImg: "assets/items/lend_lease_parcel.jpg",
          cardSub: L("Поділити шоколад і тушонку між усіма в лабораторії", "Share chocolate & rations with everyone"),
          label: L("🍫 Влаштувати теплу вечерю для всієї команди й спалити конверт у печі заради безпеки", "🍫 Share the American Feast with Everyone & Safely Burn the Envelope"),
          effects: { affection: { valeria: 5, sofiya: 6, nino: 6, gena: 6, rajesh: 6 }, noRivalry: true, rubles: 8, suspicion: 3, compass: 1, flags: { lendLeaseDone: true } },
          next: (st) => { st.week = 10; return "week_weekday_hub"; }
        },
        {
          cardImg: "assets/bg/barracks.jpg",
          cardSub: L("Віддати вовняні шкарпетки й тушонку мерзлим солдатам", "Give warm socks & tins to freezing guards"),
          label: L("🎖️ Передати теплі американські шкарпетки й тушонку старшині Чумаку та 312-му батальйону", "🎖️ Gift the Wool Socks & Tins to Starshina Chumak's 312th Battalion"),
          effects: { battalion: 15, suspicion: -5, flags: { lendLeaseDone: true } },
          next: (st) => { st.week = 10; return "week_weekday_hub"; }
        },
        {
          cardImg: "assets/items/frontline_radio.jpg",
          cardSub: L("Зберегти лист і слухати вільний ефір (ризик НКВС!)", "Keep the letter & free radio (NKVD Risk!)"),
          label: L("📻 Зберегти лист із Піттсбурга в зошиті самвидаву та слухати короткі хвилі далі", "📻 Hide the Pittsburgh Letter in Your Samizdat & Keep Tuning the Shortwave"),
          effects: { samizdat: 3, compass: 3, suspicion: 8, affection: { klava: 8, rajesh: 8 }, noRivalry: true, flags: { lendLeaseDone: true, keptAmericaLetter: true } },
          next: (st) => { st.week = 10; return "week_weekday_hub"; }
        }
      ]
    }
  });
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 10. MIDWINTER 1944: TUNING INTO VOICE OF AMERICA (EST. 1942) & BBC LONDON (WK 13)
    // =========================================================================
    event_voa_bbc_1943: {
      chapter: () => L("СІЧЕНЬ 1944 • ОПІВНІЧНИЙ ЕФІР «ГОЛОСУ АМЕРИКИ» ТА BBC", "JANUARY 1944 • MIDNIGHT VOICE OF AMERICA (EST. 1942) & BBC"),
      bg: "boiler",
      music: "jazz",
      clearStage: true,
      note: "western_radio_svoboda",
      lines: () => [
        {
          item: "frontline_radio",
          stage: {
            left: { char: "klava", mood: L("Лампа шкали світиться!", "Amber Dial Glow"), emote: "📻" },
            center: { char: "sofiya", mood: L("Затамований подих", "Spellbound"), emote: "✨" },
            right: { char: "rajesh", mood: L("Вільне повітря!", "Beaming Wonder"), emote: "🗽" }
          },
          speaker: "klava",
          text: L(
            "Глухої січневої ночі за котлом №2 Клава піднімає мідну антену в димар і тихо передає мені бакелітові навушники. Крізь морозний тріск раптом чітко б'ють чотири легендарні ноти П'ятої симфонії Бетховена — позивний **BBC Лондон** («V — Перемога»)! А ще за пів поділки шкали лунає чистий голос із Нью-Йорка — **«Голос Америки» (Voice of America, заснований у лютому 1942 року)**!",
            "Deep past midnight behind Boiler #2, Klava slips a copper wire up the chimney flue and hands me her Bakelite headphones. Through icy static rings the iconic four-note Beethoven Fifth Morse 'V' of **BBC London**—and half a notch further on the amber dial breaks a crisp broadcast straight from New York: **Voice of America**, launched in February 1942!"
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш і професор Бергер тихо перекладають диктора з-за океану, поки Гена завмирає біля дверей на варті: *«Говорить голос із Америки. Щодня о цій порі ми приносимо вам новини війни. Новини можуть бути добрими. Новини можуть бути поганими. Ми скажемо вам правду»*. А за мить котельню наповнює живий нью-йоркський свінг Гленна Міллера!",
            "Dr. Rajesh and Prof. Berger softly translate the American announcer while Gena keeps watch by the door: *\"Here speaks a voice from America. Every day at this time we will bring you the news of the war. The news may be good. The news may be bad. We shall tell you the truth.\"* A heartbeat later, live New York Glenn Miller swing fills the warm boiler room!"
          )
        }
      ],
      choicePrompt: () => L("ОПІВНІЧНИЙ ЕФІР VOA ТА BBC — Патруль НКВС може пройти коридором щохвилини!", "VOA & BBC SHORTWAVE — An NKVD Patrol Could Pass Overhead Any Minute!"),
      choices: () => [
        {
          cardImg: "assets/items/ribs.jpg",
          cardSub: L("Записати джаз «Голосу Америки» на рентген-платівку", "Cut VOA swing jazz onto an X-ray disc"),
          label: L("🎶 Нарізати свінг із «Голосу Америки» на рентген-платівку разом із Клавою", "🎶 Etch Voice of America Swing onto an X-Ray Plate with Klava"),
          effects: { rubles: 12, affection: { klava: 10, rajesh: 6, gena: 6 }, suspicion: 5, noRivalry: true, flags: { voaBbcDone: true } },
          next: (st) => { st.week = 14; return "week_weekday_hub"; }
        },
        {
          cardImg: "assets/items/samizdat_book.jpg",
          cardSub: L("Занотувати чесні новини BBC і VOA у самвидав (Ризик НКВС!)", "Transcribe uncensored BBC/VOA news (NKVD Risk!)"),
          label: L("📕 Занотувати нецензуровані зведення BBC та VOA для барака (небезпечно!)", "📕 Transcribe Uncensored BBC & VOA News for the Barracks (Risky!)"),
          effects: { samizdat: 3, compass: 3, suspicion: 7, affection: { sofiya: 8, valeria: -3 }, noRivalry: true, flags: { voaBbcDone: true } },
          next: (st) => { st.week = 14; return "week_weekday_hub"; }
        },
        {
          cardImg: "assets/chars/valeria_serious.jpg",
          cardPortrait: true,
          cardSub: L("Вчасно вимкнути лампи, поки патруль не помітив", "Cut power cleanly before patrols hear"),
          label: L("🏛️ Послухати ще хвилину й обережно сховати приймач до приходу варти", "🏛️ Listen One Quiet Minute, Then Hide the Radio Before Patrols Pass"),
          effects: { suspicion: -6, compass: -1, affection: { valeria: 6, sofiya: 5 }, noRivalry: true, flags: { voaBbcDone: true } },
          next: (st) => { st.week = 14; return "week_weekday_hub"; }
        }
      ]
    }
  });
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 11. BANYA SCHEDULE MASHUP III: KLAVA, NINO & GRAND ALL-FOUR STEAM CHAOS
    // =========================================================================
    banya_mashup_3: {
      chapter: () => L("КЕДРОВА БАНЯ • ПЕРЕПЛУТАНИЙ РОЗКЛАД III", "CEDAR BANYA • SCHEDULE MIX-UP III"),
      bg: "banya",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Стоїчний спокій", "Stoic Composure"),
          text: L(
            "Суботній вечір у кедровій бані. За розкладом чоловіча година триває ще пів години — я спокійно підкидаю березовий настій на розпечене каміння у своїй повстяній банній шапці... аж раптом двері парної зі скрипом відчиняються, і крізь густу запашну пару заходять **Клава та Ніно**!",
            "Saturday evening inside the cedar banya. According to the posted schedule, men's steam hour still has thirty minutes left—so I calmly ladle birch infusion onto the glowing stones in my wool felt banya hat... until the heavy pine door creaks open and through the swirling steam stroll **Klava and Nino**!"
          )
        },
        {
          cg: "cg_banya_klava_nino",
          speaker: "klava",
          text: L(
            "«Ой, а хто це в нас тут запарює березові віники?» — Клава навіть не думає червоніти, хитро підморгуючи (бо саме вона перевела стрілки банного годинника вперед!), а рум'яна Ніно заходиться дзвінким сміхом, притискаючи дерев'яний кухоль квасу: «Батоно Петре, кажуть, у вашій шапці ви ще серйозніший, ніж на семінарі!»",
            "\"Well, well—look who's steaming birch branches all by himself~\" Klava doesn't even pretend to be surprised, winking mischievously (clearly SHE nudged the banya wall clock forward!), while rosy Nino bursts into bright laughter clutching her wooden kvass mug: \"Batono Petro, in that felt bell-hat you look even more dignified than at lecture!\""
          )
        },
        {
          cg: "cg_banya_all_four",
          shake: true,
          speaker: "marta",
          text: L(
            "Та перш ніж я встигаю чемно вклонитися й вийти, двері розчиняються вдруге — і до парної вбігають **Софія та Марта**! Софія миттєво ховає рум'яне обличчя за запітнілими окулярами, Марта тицяє дерев'яним термометром («ПОРУШЕННЯ ТЕРМОДИНАМІЧНОГО РОЗКЛАДУ! 104 ГРАДУСИ!»), Ніно хихотить за березовим віником, Клава регоче, а я зберігаю непохитну аристократичну виправку!",
            "Before I can even bow politely and excuse myself, the door swings wide a second time—and in step **Sofiya and Marta**! Sofiya instantly hides her bright blush behind fogged-up glasses, Marta waves a wooden thermometer (\"THERMODYNAMIC SCHEDULE VIOLATION! 104 DEGREES!\"), Nino giggles behind a birch *venik*, Klava laughs freely, and I hold my aristocratic poise without blinking!"
          )
        }
      ],
      choicePrompt: () => L("ВЕЛИКИЙ БАННИЙ ПЕРЕПОЛОХ — Як вийти із ситуації з гідністю?", "GRAND BANYA MIX-UP — How Do You Handle the Steam Chaos?"),
      choices: () => [
        {
          cardImg: "assets/cg/cg_banya_klava_nino.jpg",
          cardSub: L("Пожартувати з Клавою й Ніно про годинник та квас", "Banter with Klava & Nino over kvass"),
          label: L("😏 Сухо подякувати Клаві за «ремонт годинника» й пригостити Ніно свіжим квасом", "😏 Deadpan-Thank Klava for 'Clock Maintenance' & Toast Nino's Kvass"),
          effects: { affection: { klava: 10, nino: 10, sofiya: 4, marta: 4 }, rubles: 8, noRivalry: true },
          next: "week_after_quest"
        },
        {
          cardImg: "assets/cg/cg_banya_sofiya_marta.jpg",
          cardSub: L("Галантний уклін Софії й Марті та гідний відступ", "Chivalrous bow to Sofiya & Marta"),
          label: L("🎩 Галантно передати Марті термометр, вклонитися Софії й велично вийти до самовара", "🎩 Gallantly Hand Marta the Ladle, Bow to Sofiya & Retreat to the Samovar"),
          effects: { affection: { sofiya: 10, marta: 10, klava: 4, nino: 4 }, dignity: 10, noRivalry: true },
          next: "week_after_quest"
        }
      ]
    }
  });
})();
