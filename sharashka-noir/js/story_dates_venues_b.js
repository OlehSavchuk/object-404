// BESPOKE PERSONAL-STORY SUNDAY CITY & SHORE DATES — VENUES PACK B
// 20 Character-Specific Episodes (Klava, Nino, Aspirant Gena, Dr. Rajesh × 5 Venues:
// dancefloor, photo_atelier, chess_park, shooting_gallery, kalyna_sunset)
// Bilingual Ukrainian (UK) & English (EN)

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 1. KLAVA ZAITSEVA (klava) — 5 BESPOKE PERSONAL-STORY DATES
    // =========================================================================

    // --- 1A. KLAVA × PARK DANCE PAVILION (dancefloor) ---
    date_klava_dancefloor: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ТАНЦПЛОЩАДКА: ТАНГО МОЛДАВАНКИ Й ТРУБА АРКАДІЇ", "ZARECHNY-404 • DANCE PAVILION: MOLDAVANKA TANGO & ARCADIA'S TRUMPET"),
      bg: "dancefloor",
      music: "tango",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Вечірній вихід", "Sunday Evening Out"),
          text: L(
            "Над дерев'яним настилом паркової танцплощадки погойдуються теплі жовті лампочки на дротах, а старий духовий оркестр Будинку культури бере перші хрипкі, пристрасні акорди довоєнного танго.",
            "Strings of warm amber fairy bulbs sway above the timber planks of the park dance pavilion as the Dom Kultury brass band strikes the first husky, minor-key chords of a pre-war tango."
          )
        },
        {
          stage: { center: { char: "klava", expr: "smile", mood: L("Королева Молдаванки", "Queen of Moldavanka"), emote: "💃" } },
          speaker: "klava",
          text: L(
            "«Нумо, професоре, сховай уявну логарифмічну лінійку! — Клава лукаво примружує темні очі над крихітною родимкою під лівою повікою, а в її густому хвилястому чорному пучку блищить сталева шпилька-ключик. — На Молдаванці танго не рахують на пальцях, ним дихають!»",
            "\"Put away that imaginary slide rule, Professor!\" Klava's dark eyes sparkle above the small beauty mark beneath her left eye, the polished miniature wrench hairpin glinting in her wavy jet-black bun. \"Back in Odesa's Moldavanka district, nobody counts tango steps—you breathe them!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Галантна іронія", "Gallant Deadpan"),
          text: L(
            "«Зобов'язуюсь не наступити на жоден контрабандний черевик у радіусі двох метрів, пані Зайцева. Ведіть — сьогодні я повністю довіряю одеській навігації».",
            "\"I solemnly vow not to crush a single smuggled shoe within a two-meter radius, Madam Zaitseva. Lead away—tonight I place full faith in Odesite navigation.\""
          )
        },
        {
          stage: { center: { char: "klava", expr: "smile", mood: L("Бездоганний крок", "Effortless Glide"), emote: "✨" } },
          text: L(
            "Клава кладе теплу, легку долоню мені на плече й веде так невимушено, наче під нашими підошвами не уральські дошки, а нагрітий південним сонцем вапняк Приморського бульвару. Навіть місцеві пари мимоволі розступаються, милуючись її гострим, котячим поворотом.",
            "Klava sets a warm, sure palm against my shoulder and glides with effortless grace, as though beneath our soles lay sun-warmed Odesa limestone rather than Ural pine planks. Nearby couples part instinctively to watch the crisp, cat-like snap of her turn."
          )
        },
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Раптова тиша", "Sudden Stillness"), emote: "🎺" } },
          text: L(
            "Та раптом акордеон стихає, поступаючись місцем самотній трубі з сурдиною — повільній, трохи надтріснутій мелодії «Утомлённое солнце». Пальці Клави у моїй долоні враз здригаються й холонуть; усмішка спадає з її обличчя, як зірвана маска.",
            "Then the accordion drops out, leaving a lone muted trumpet to carry a slow, aching chorus. Inside my hand, Klava's fingers suddenly tighten and go still; her teasing grin slips away like a dropped mask."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха уважність", "Quiet Attentiveness"),
          text: L(
            "Я стишую крок біля самого краю гірлянд, під липовими тінями, не випускаючи її руки. «Клаво? Тобі незатишно від цієї мелодії?»",
            "I ease our pace toward the linden shadows at the edge of the lights without letting go of her hand. \"Klava? Does this tune hurt to hear?\""
          )
        },
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Пам'ять про жовтень 1941-го", "Memory of October 1941"), emote: "🕯️" } },
          speaker: "klava",
          text: L(
            "«Це була коронна партія мого старшого брата Льоні... — тихо каже вона, дивлячись повз мерехтливі лампочки кудись у далеке чорне море. — До війни він грав першу трубу на літній естраді в Аркадії. У білому піджаку з підкоченими рукавами, завжди з каніфоллю й мідною пастою в кишені».",
            "\"It was my older brother Lyonya's signature solo...\" she murmurs, staring past the swaying bulbs toward an unseen dark sea. \"Before the war he played lead trumpet at Odesa's Arcadia seaside pavilion. White linen jacket, sleeves rolled up, pockets smelling of brass polish and sea salt.\""
          )
        },
        {
          speaker: "klava",
          text: L(
            "«У жовтні сорок першого, коли останні транспорти відходили з Одеського порту під обстрілом, Льоня запхав мені у речовий мішок свій саморобний різець для платівок «на ребрах» — той самий, яким я ріжу джаз у нашій котельні. Сказав: «Пливи, мала, не дай їм зробити світ німим», — а сам залишився з портовим ополченням прикривати причал. Відтоді — ні листа, ні могили».",
            "\"In October forty-one, when the last evacuation ships pulled out of Odesa harbor under shellfire, Lyonya shoved his homemade X-ray record cutter into my canvas sack—the exact press I still use down in our boiler room. He told me, 'Sail, little sister, don't let them turn the world mute,' and stayed behind on the pier with the port militia to cover the embarkation. No letter, no grave since.\""
          )
        },
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Без броні", "Unarmored Heart"), emote: "💧" } },
          text: L(
            "Вона торкається маленької шпильки-ключика у волоссі — сталевого інструмента з братового футляра — і намагається звично віджартуватися, але вії біля родимки під лівим оком волого блищать у світлі гірлянд.",
            "Her fingertips brush the tiny steel wrench hairpin holding her dark bun—a tool from her brother's brass-repair kit—and she tries to summon a crooked smirk, though the lashes above her left beauty mark glisten in the lantern glow."
          )
        }
      ],
      choicePrompt: () => L("ПІД ЗВУКИ САМОТНЬОЇ ТРУБИ — Як відповісти на сповідь Клави про брата Льоню?", "BENEATH THE TRUMPET SOLO — How Do You Respond to Klava's Memory of Lyonya?"),
      choices: () => [
        {
          label: L("Дбайливо пригорнути її в повільному танці: «Щоразу, коли в котельні крутиться твій джаз на ребрах, Льоня живий. Дотанцюймо цю партію для нього, Клаво».", "Hold her gently in a slow sway: \"Every time your X-ray jazz spins in our boiler room, Lyonya's music lives on. Let's finish this trumpet chorus for him, Klava.\""),
          effects: { affection: { klava: 14 }, noRivalry: true },
          next: "date_klava_dancefloor_warm"
        },
        {
          label: L("Тепло стиснути її долоню й замовити у трубача ще один старий одеський фокстрот — із пошаною до Аркадії.", "Squeeze her fingers warmly and slip the trumpeter a coin for an Odesite seaside foxtrot in Arcadia's honor."),
          effects: { affection: { klava: 9 }, noRivalry: true },
          next: "date_klava_dancefloor_warm"
        },
        {
          label: L("Ніяково відсторонитися: «Не варто псувати рідкісний недільний вечір важкими фронтовими спогадами, ходімо звідси».", "Step back awkwardly: \"Let's not ruin a rare Sunday night out with heavy war stories—let's just head back.\""),
          effects: { affection: { klava: -10 }, resentment: { klava: 1 }, noRivalry: true },
          next: "date_klava_dancefloor_cold"
        }
      ]
    },

    date_klava_dancefloor_warm: {
      bg: "dancefloor",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          sfx: "heart",
          stage: { center: { char: "klava", expr: "blush", mood: L("Тиха вдячність", "Tender Gratitude"), emote: "💗" } },
          text: L(
            "Клава на мить завмирає, а тоді повільно видихає й кладе щоку просто на лацкан мого пальта, дозволяючи мені вести її в тихому колі під липами, доки труба дограє останню високу ноту.",
            "Klava goes still for a heartbeat, then exhales slowly and rests her cheek straight against my coat lapel, letting me guide her in a quiet circle under the lindens as the trumpet holds its final golden note."
          )
        },
        {
          speaker: "klava",
          text: L(
            "«Ти небезпечний чоловік, Петре Болбочане... — шепоче вона хрипкувато, але вже з теплою, справжньою усмішкою. — Я три роки нікому в цій шарашці не називала Льоніного імені вголос».",
            "\"You're a dangerous man, Petro Bolbochan...\" she whispers huskily, a real, unguarded warmth returning to her smile. \"In three years I haven't spoken Lyonya's name aloud to a single soul in this sharashka.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Ніжна повага", "Quiet Devotion"),
          text: L(
            "«Тоді вважайте, що відсьогодні у вашого підпільного радіо є другий вірний слухач, Клаво». До самої монастирської брами вона не випускає мого ліктя.",
            "\"Then consider your underground frequency permanently shared by a second listener, Klava.\" All the way back to the monastery gate, she never once lets go of my arm."
          )
        }
      ],
      next: "week_end_step"
    },

    date_klava_dancefloor_cold: {
      bg: "dancefloor",
      music: "valse_noir",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Замкнена броня", "Shutters Slammed Shut"), emote: "❄️" } },
          text: L(
            "Клава вмить відсмикує руку, наче обпеклася об розжарену трубу, і за секунду на її обличчі знову з'являється непроникна, крижана одеська посмішка.",
            "Klava pulls her hand back as if stung by live steam, and within half a second her impenetrable, brittle Odesite smirk locks back into place."
          )
        },
        {
          speaker: "klava",
          text: L(
            "«Авжеж, товаришу головний фізику. Вибачайте, що порушила святковий регламент зайвою лірикою. Більше не повториться».",
            "\"Right you are, Chief Physicist. Forgive me for cluttering your Sunday schedule with unauthorized sentiment. Won't happen twice.\""
          )
        },
        {
          text: L(
            "Вона повертається на підборах і швидким кроком іде з танцплощадки поперед мене, тримаючи руки глибоко в кишенях пальта до самої прохідної.",
            "She pivots cleanly on her heel and walks ahead of me off the pavilion planks, hands buried deep in her coat pockets all the way back to the guardhouse."
          )
        }
      ],
      next: "week_end_step"
    },

    // --- 1B. KLAVA × VINTAGE PHOTO ATELIER (photo_atelier) ---
    date_klava_photo_atelier: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ФОТОАТЕЛЬЄ: ВОРОНЦОВСЬКИЙ МАЯК НА ПОЛОТНІ", "ZARECHNY-404 • PHOTO ATELIER: THE VORONTSOV LIGHTHOUSE BACKDROP"),
      bg: "photo_atelier",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Антикварна цікавість", "Vintage Curiosity"),
          text: L(
            "У тісному фотоательє Зарічного-404 пахне гіпосульфітом, теплим пилом оксамитових портьєр і магнієвим порошком. Сивий майстер у нарукавниках ховається під чорним сукном старовинної дерев'яної камери на тринозі.",
            "Zarechny-404's narrow photo atelier smells of fixer salts, velvet curtain dust, and scorched magnesium powder. Behind a brass-fitted mahogany camera on a tall tripod, an elderly photographer adjusts his black focusing cloth."
          )
        },
        {
          stage: { center: { char: "klava", expr: "smile", mood: L("Грайливий скепсис", "Teasing Skepticism"), emote: "📸" } },
          speaker: "klava",
          text: L(
            "«Тільки попереджаю на березі, професоре, — Клава поправляє комірець і кокетливо торкається сталевої шпильки-ключика у хвилястому пучку, — якщо цей знімок потрапить у картотеку майора Воронової, я скажу, що ти заманив мене сюди обіцянкою пломбіру!»",
            "\"Fair warning up front, Professor,\" Klava teases, smoothing her collar and tapping the steel wrench hairpin pinning her jet-black curls. \"If this print ever lands in Major Voronova's dossier cabinet, I'm testifying you lured me in with black-market plombir!\""
          )
        },
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Завмерла на півслові", "Frozen Mid-Sentence"), emote: "❗" } },
          text: L(
            "Фотограф із рипінням опускає змінний мальований задник за плетеними кріслами — «Курортний південь» із пальмами у вазонах і білою вежею над намальованими хвилями. Клава раптом уриває жарт на півслові й робить повільний крок до полотна.",
            "With a pulley squeak, the photographer lowers his painted 'Southern Resort' canvas backdrop behind two wicker chairs—tubbed palms framing a slender white lighthouse out on painted waves. Klava stops dead mid-sentence and steps slowly toward the canvas."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Уважний погляд", "Observant Gaze"),
          text: L(
            "«Клаво? Що ти там розгледіла — помилку в перспективі?»",
            "\"Klava? What caught your eye—a flaw in the painter's perspective?\""
          )
        },
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Пізнала рідний берег", "Recognizing Home"), emote: "🌊" } },
          speaker: "klava",
          text: L(
            "«Ніяка це не вигадана декорація, Петре... Дивись сюди: чавунні поручні Карантинного молу, червоний ліхтарний купол на білій вежі й точно сім гранітних сходинок біля води. Це ж наш довоєнний Воронцовський маяк в Одесі!»",
            "\"This isn't some generic fantasy backdrop, Petro... Look right here: the cast-iron railing of the Quarantine Mole, the crimson lantern cupola atop the white tower, even the exact seven granite steps down to the surf. That's Odesa's pre-war Vorontsov Lighthouse!\""
          )
        },
        {
          text: L(
            "Старий фотограф визирає з-під сукна й лагідно киває: полотно у сорок другому за мішок картоплі розписав евакуйований художник-декоратор Одеської опери, який по пам'яті вивів кожен камінь рідного рейду — доки сам маяк не підірвали під час оборони міста.",
            "Peeking out from beneath his dark cloth, the old photographer nods softly: in forty-two, an evacuated scenic artist from the Odesa Opera House painted the canvas from memory in exchange for coal and potatoes—recreating every stone of the harbor beacon destroyed during the 1941 siege."
          )
        },
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Тиха ніжність до дому", "Aching Homesickness"), emote: "🕯️" } },
          speaker: "klava",
          text: L(
            "Кінчиками пальців Клава ледь-ледь торкається сухої темпери в кутку полотна, де дрібними літерами виведено «Одеса, дощ і сонце». «Ми з дівчатами бігали на цей мол зустрічати світанок після випускного... Боже, я думала, більше ніколи його не побачу навіть уві сні».",
            "Klava's fingertips barely graze the dry tempera in the bottom corner where tiny brushwork reads *Odesa, sun & sea-spray*. \"My schoolfriends and I ran out onto that mole to watch sunrise on graduation night... God, Petro, I thought I'd never lay eyes on that tower intact again, even in a dream.\""
          )
        },
        {
          stage: { center: { char: "klava", expr: "blush", mood: L("Справжнє обличчя", "Mask Dropped"), emote: "💗" } },
          speaker: "klava",
          text: L(
            "Вона сідає у плетене крісло на тлі намальованого Чорного моря без жодної своєї зухвалої пози — рівно, тихо й несподівано беззахисно — і простягає мені руку: «Сідай поруч, Петре. Не для жарту й не для конспірації. Хочу один-єдиний справжній знімок біля мого маяка — з тобою».",
            "Sitting in the wicker chair before the painted Black Sea without a trace of her usual swagger—quiet, poised, and disarmingly vulnerable—she reaches up for my hand: \"Sit beside me, Petro. No jokes, no alibis. I want one honest keepsake portrait by my lighthouse—with you in it.\""
          )
        },
        {
          protagMood: L("Перед спалахом магнію", "Before the Magnesium Flash"),
          text: L(
            "Фотограф підіймає латунну поличку з магнієвим порошком: «Завмріть на три удари серця, голуби мої...»",
            "The photographer raises his brass flash-tray of magnesium powder: \"Hold steady for three heartbeats now...\""
          )
        }
      ],
      choicePrompt: () => L("ЗА МИТЬ ДО СПАЛАХУ КАМЕРИ — Як розділити з Клавою цей портрет біля Воронцовського маяка?", "ONE HEARTBEAT BEFORE THE FLASH — How Do You Share This Portrait Beside Odesa's Lighthouse?"),
      choices: () => [
        {
          label: L("Ніжно накрити її долоню своєю на підлокітнику й прошепотіти: «Маяки відбудовують, Клаво — ми обов'язково пройдемо тим молом удвох наяву».", "Cover her hand gently on the wicker armrest and whisper: \"Lighthouses get rebuilt, Klava—someday we'll walk that real mole together.\""),
          effects: { affection: { klava: 14 }, noRivalry: true },
          next: "date_klava_photo_atelier_warm"
        },
        {
          label: L("Тепло обійняти її за плечі й попросити фотографа зробити два відбитки — по одному в кожну кишеню біля серця.", "Slip a warm arm around her shoulders and ask the photographer for twin prints—one for each coat pocket over the heart."),
          effects: { affection: { klava: 9 }, noRivalry: true },
          next: "date_klava_photo_atelier_warm"
        },
        {
          label: L("Відсмикнути руку перед об'єктивом: «Краще станьмо нарізно — спільні фотографії у закритому місті це зайвий компромат».", "Pull your hand back before the lens clicks: \"Better stand apart—joint photographs in a closed town are a security liability.\""),
          effects: { affection: { klava: -10 }, resentment: { klava: 1 }, noRivalry: true },
          next: "date_klava_photo_atelier_cold"
        }
      ]
    },

    date_klava_photo_atelier_warm: {
      bg: "photo_atelier",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          flash: true,
          sfx: "heart",
          stage: { center: { char: "klava", expr: "blush", mood: L("Світла усмішка в спалаху", "Soft Smile in the Flash"), emote: "✨" } },
          text: L(
            "Магній спалахує білим південним сонцем! У ту саму мить Клава схиляє голову до мого плеча так довірливо, що на сепійній картці залишається її найтепліша, ніким у шарашці не бачена усмішка.",
            "The magnesium flares bright as southern noon! At that exact fraction of a second Klava leans her temple gently against my shoulder, sealing onto the sepia postcard the softest, truest smile anyone in Object-404 has ever seen."
          )
        },
        {
          speaker: "klava",
          text: L(
            "Розглядаючи ще вологий відбиток, вона обережно загортає його в чистий аркуш цигаркового паперу й ховає у внутрішню кишеню біля серця: «Подивись на нас, професоре... Наче ми вже вдома на Приморському».",
            "Studying the damp sepia print, she folds clean tissue paper carefully around it and tucks it inside her breast pocket over her heart: \"Look at the two of us, Professor... As if we were already strolling Primorsky Boulevard.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха обіцянка", "Quiet Promise"),
          text: L(
            "«Репетиція пройшла бездоганно, Клаво. Залишилося дочекатися справжнього прибою».",
            "\"Consider the dress rehearsal a triumph, Klava. All that remains is the real Black Sea surf.\""
          )
        }
      ],
      next: "week_end_step"
    },

    date_klava_photo_atelier_cold: {
      bg: "photo_atelier",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          flash: true,
          stage: { center: { char: "klava", expr: "serious", mood: L("Крижана дистанція", "Chilled Distance"), emote: "❄️" } },
          text: L(
            "Спалах вихоплює два окремі, чужі силуети з порожнім плетеним кріслом посередині. Клава мовчки забирає у майстра лише один маленький відбиток — і просить відрізати ножицями половину з намальованим маяком.",
            "The flash freezes two stiff, separate silhouettes divided by empty wicker. In silence Klava pays for a single print—and asks the photographer's shears to trim off only the painted lighthouse corner."
          )
        },
        {
          speaker: "klava",
          text: L(
            "«Не хвилюйся за своє досьє, товаришу Болбочан. Компромату не залишилось — як і настрою».",
            "\"Rest easy about your security file, Comrade Bolbochan. Zero incriminating evidence left—and zero reason to linger.\""
          )
        },
        {
          text: L(
            "Дзвіночок над дверима фотоательє різко теленькає за її спиною у вогких сутінках вулиці.",
            "The brass bell above the studio door jangles sharply behind her in the grey dusk."
          )
        }
      ],
      next: "week_end_step"
    },

    // --- 1C. KLAVA × PARK CHESS & DOMINO GAZEBO (chess_park) ---
    date_klava_chess_park: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ПАРКОВА АЛЬТАНКА: ОДЕСЬКА «РИБА» ЗА ПАЙКОВИЙ ЧАЙ", "ZARECHNY-404 • PARK GAZEBO: ODESITE DOMINO HUSTLE FOR STOLEN TEA"),
      bg: "chess_park",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Розвідка в парку", "Park Reconnaissance"),
          text: L(
            "З-під різьбленого дерев'яного даху паркової альтанки лунає гучний ляскіт кістяних кісточок доміно й самовдоволений регіт. Біля пузатого самовара двоє гладких писарів комбінатівського постачання хизуються бляшаною коробкою грузинського байхового чаю.",
            "From beneath the carved wooden eaves of the park gazebo comes the sharp slap of bone dominoes and smug laughter. Beside a steaming brass samovar, two portly Combine supply clerks gloat over a sealed tin of Georgian black leaf tea."
          )
        },
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Мисливський прищур", "Predatory Squint"), emote: "🕵️‍♀️" } },
          speaker: "klava",
          text: L(
            "Клава миттєво примружується, впізнавши синю пломбу на бляшанці: «Ах ви ж пацюки тилові... Петре, це ж недільна чайна пайка нашого дисидентського бараку, яку вчора списали нібито як «відсирілу в дорозі»! Силою забирати — здіймають ґвалт. Отже, зіграємо по-одеськи».",
            "Klava's dark eyes narrow instantly at the blue warehouse seal on the tin: \"Why, those rear-echelon rats... Petro, that's our dissident dormitory's Sunday tea ration they wrote off yesterday as 'water-damaged in transit'! Make a scene and they'll call a patrol. So we take them to school—Odesa port style.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Комбінаторський інтерес", "Tactical Intrigue"),
          text: L(
            "«Теорія ймовірностей на двадцяти восьми кісточках проти двох казенних шахраїв? Озвучте протокол зв'язку, капітанко».",
            "\"Probability theory across twenty-eight bone tiles against two crooked supply clerks? Brief me on our signal code, Captain.\""
          )
        },
        {
          stage: { center: { char: "klava", expr: "smile", mood: L("Портовий шифр Пересипу", "Peresyp Dockyard Cipher"), emote: "😉" } },
          speaker: "klava",
          text: L(
            "Вона бере мене під руку й пошепки навчає за три кроки до столу: «Слухай уважно: мій дядько Яків працював вантажником на Пересипу і вчив мене з десяти років. Якщо мій великий палець лежить на обідку блюдця — бий шістками; якщо поправляю шпильку-ключик у волоссі — закриваємо пусто-пусто на глуху «рибу»!»",
            "Slipping close to my sleeve, she whispers rapid instructions three paces from the bench: \"Listen sharp: my Uncle Yakiv worked the Peresyp grain docks and taught me at age ten. Thumb resting on my tea saucer rim means slam sixes; two taps on my wrench hairpin means lock both ends on blanks for a dead *Ryba* block!\""
          )
        },
        {
          text: L(
            "Писарі поблажливо посміхаються, коли «науковець у пальті й чорнява радистка» просяться в пару «на скромний інтерес»: мовляв, наші талони на цукор проти тієї самої «списаної» бляшанки чаю.",
            "The two clerks smirk condescendingly when an 'absent-minded physicist and a pretty radio operator' ask to play partners for a modest wager: our sugar coupons against their 'salvaged' tea tin."
          )
        },
        {
          stage: { center: { char: "klava", expr: "smile", mood: L("Акторська наївність", "Velvet Hustle"), emote: "🎲" } },
          speaker: "klava",
          text: L(
            "Перші чотири ходи Клава грає геніальну виставу — зітхає, нібито плутає дублі й замріяно сьорбає чай з блюдця... рівно до тієї миті, коли її пальчик непомітно торкається сталевої шпильки-ключика над вухом.",
            "For four turns Klava stages pure theater—sighing innocently, pretending to hesitate over doubles, sipping tea from her saucer... right up until two slender fingers lightly tap the steel wrench hairpin above her ear."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Холодний математичний удар", "Surgical Endgame"),
          text: L(
            "Я незворушно викладаю «пусто-чотири», відрізаючи писарям єдиний вихід, а за секунду Клава з дзвінким, переможно-одеським стуком карбує дубль «пусто-пусто» посеред столу: «РИБА, громадяни постачальники! Підрахуємо ваші кілограми на руках!»",
            "Deadpan, I lay down blank-four to sever their last live suit—and half a second later Klava cracks double-blank onto the timber board like a pistol shot: \"*RYBA*, Citizen Quartermasters! Let's weigh all that dead bone stuck in your palms!\""
          )
        },
        {
          stage: { center: { char: "klava", expr: "smile", mood: L("Справедливий трофей", "Sweet Justice"), emote: "☕" } },
          text: L(
            "У писарів на руках лишається сорок сім очок! Під дружний регіт старих шахтарів за сусіднім столиком присоромлені тиловики мовчки відсувають повну духмяну бляшанку чаю до Клави й квапливо ретируються з альтанки.",
            "Caught holding forty-seven points of heavy tiles while retired miners at the neighboring bench roar with approval, the crimson-faced clerks slide the fragrant tea tin across the table and beat a hasty retreat down the path."
          )
        },
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Тепла пам'ять про Пересип", "Peresyp Tenderness"), emote: "🕯️" } },
          speaker: "klava",
          text: L(
            "Притиснувши відвойовану бляшанку до грудей, Клава раптом теплішає поглядом: «Дядько Яків завжди казав: шахраювати у своїх — гріх, а повернути вкрадене у ситих пацюків для голодних людей — святе діло. Сьогодні старий Бергер і Остап питимуть справжній чай, Петре».",
            "Cradling the rescued tea tin against her coat, Klava's dark eyes soften into sudden honesty: \"Uncle Yakiv always told me: cheating working folk is a sin, but winning back stolen bread from fat rats for cold neighbors is sacred work. Tonight old Prof. Berger and Ostap get real hot tea, Petro.\""
          )
        }
      ],
      choicePrompt: () => L("ПІСЛЯ БЛИСКУЧОЇ «РИБИ» В АЛЬТАНЦІ — Що скажете Клаві над виграним чаєм?", "AFTER THE DOMINO TRIUMPH — What Do You Say to Klava Over the Rescued Tea Tin?"),
      choices: () => [
        {
          label: L("Вклонитися їй із щирим захопленням: «Дядько Яків пишався б тобою, Клаво. Під твоєю одеською бронею б'ється найдобріше серце в Об'єкті-404».", "Tip an admiring bow: \"Uncle Yakiv would be proud, Klava. Beneath that Odesite hustle beats the most generous heart in Object-404.\""),
          effects: { affection: { klava: 14 }, noRivalry: true },
          next: "date_klava_chess_park_warm"
        },
        {
          label: L("Підморгнути й цокнутися склянками з самовара: «Відсьогодні ми офіційний чемпіонський дует Пересипу та Києва!»", "Clink samovar tea glasses with a grin: \"From this Sunday forward, consider Peresyp-and-Kyiv the reigning domino syndicate of the Urals!\""),
          effects: { affection: { klava: 9 }, noRivalry: true },
          next: "date_klava_chess_park_warm"
        },
        {
          label: L("Насупитися: «Вуличне шулерство з кісточками не личить науковцю — краще б ти не втягувала мене в портові витівки».", "Frown stiffly: \"Dockyard domino hustling sits poorly on an academic—I wish you hadn't dragged me into low street tricks.\""),
          effects: { affection: { klava: -10 }, resentment: { klava: 1 }, noRivalry: true },
          next: "date_klava_chess_park_cold"
        }
      ]
    },

    date_klava_chess_park_warm: {
      bg: "chess_park",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          sfx: "heart",
          stage: { center: { char: "klava", expr: "blush", mood: L("Піймана на доброті!", "Caught Being Kind!"), emote: "😳" } },
          speaker: "klava",
          text: L(
            "«Тс-с, професоре! Тільки не розпускай чуток, що Клава Зайцева добра — мені ще завтра з інтендантами торгуватися за валянки!» — вона сміється, але щоки біля родимки під лівим оком спалахують теплим рум'янцем.",
            "\"Shh, Professor! Don't go ruining my fearsome reputation by calling Klava Zaitseva soft-hearted—I still have to haggle over felt boots tomorrow!\" She laughs, though a warm rose blush rises right up past the beauty mark beneath her left eye."
          )
        },
        {
          text: L(
            "Ми заварюємо першу запашну щіпку відвойованого чаю просто біля паркового самовара, ділячи одне блюдце й шматочок цукру під схвальні кивки старих уральських майстрів.",
            "Right beside the gazebo samovar we brew the first fragrant pinch of reclaimed Georgian tea, sharing sugar cubes and conspiratorial grins while the old Ural craftsmen salute our table."
          )
        },
        {
          speaker: "klava",
          text: L(
            "«А пусто-чотири ти поклав як справжній король Молдаванки, Петре. Із тобою я хоч на край світу за один стіл сяду».",
            "\"And that blank-four cut of yours was pure Moldavanka royalty, Petro. I'd sit as your partner at any table to the ends of the earth.\""
          )
        }
      ],
      next: "week_end_step"
    },

    date_klava_chess_park_cold: {
      bg: "chess_park",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Уражена гідність", "Stung Odesite Pride"), emote: "💢" } },
          speaker: "klava",
          text: L(
            "Усмішка миттєво сходить з її губ. Клава сухо запихає бляшанку чаю у свою торбу й змітає кісточки доміно в дерев'яну коробку.",
            "Every trace of warmth vanishes from her lips. Klava tucks the tea tin sharply into her satchel and sweeps the bone tiles back into their wooden box."
          )
        },
        {
          speaker: "klava",
          text: L(
            "«Перепрошую, ваше високоблагородіє, що забруднила білі академічні манжети нашою «низькою» портовою справедливістю. Та зате ввечері питимеш цей чай без докорів сумління, правда ж?»",
            "\"Pardon me, Your Excellency, for soiling immaculate academic cuffs with 'low' dockyard justice. Funny how clean hands still never turn down a hot cup of that tea at supper.\""
          )
        },
        {
          text: L(
            "До самої прохідної Клава не промовляє більше жодного слова.",
            "All the way back to the monastery checkpoint, Klava does not spare me another word."
          )
        }
      ],
      next: "week_end_step"
    },

    // --- 1D. KLAVA × SHOOTING GALLERY & GAZIROVKA (shooting_gallery) ---
    date_klava_shooting_gallery: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ТИР І ГАЗИРОВКА: ЛІВА РУКА Й ОДЕСЬКІ КАТАКОМБИ", "ZARECHNY-404 • SHOOTING GALLERY: LEFT-HANDED AIM & ODESA'S CATACOMBS"),
      bg: "shooting_gallery",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Ярмарковий азарт", "Fairground Charm"),
          text: L(
            "У павільйоні тиру при Будинку культури пахне збройовим мастилом, карамельним сиропом «Дюшес» і шипучою вуглекислотою зі скляних конусів газировки.",
            "Inside the Dom Kultury shooting gallery pavilion, the air smells of gun oil, golden Duchesse pear syrup, and fizzing soda water jetting from tall glass syphon cones."
          )
        },
        {
          stage: { center: { char: "klava", expr: "smile", mood: L("Почесна гостя тиру", "VIP of the Booth"), emote: "🥂" } },
          text: L(
            "Вусатий інвалід-стрілець за прилавком, тільки-но угледівши шпильку-ключик у чорному волоссі Клави, розпливається в широкій усмішці: минулого місяця вона запаяла йому тріснутий латунний редуктор сатуратора! На стійці миттю з'являються дві високі гранчасті склянки газировки з подвійним грушевим сиропом — «від закладу».",
            "The mustachioed veteran running the counter lights up the instant he spots the wrench hairpin in Klava's jet-black bun—last month she brazed the cracked brass pressure valve on his soda carbonator! Two faceted glasses of sparkling *gazirovka* with double pear syrup appear on the counter on the house."
          )
        },
        {
          speaker: "klava",
          text: L(
            "«За точну механіку й солодкі бульбашки, професоре! — Клава цокається зі мною золотистою шипучкою, а тоді бере потерту пневматичну гвинтівку... і несподівано перекладає приклад під ліве плече. — Подивимось, чи не збилися приціли».",
            "\"To tight brass valves and sweet bubbles, Professor!\" Klava clinks her fizzing golden glass against mine, picks up a worn air-rifle... and smoothly seats the wooden stock against her *left* shoulder. \"Let's see if old Nikifor keeps his sights zeroed.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Приємний подив", "Impressed Surprise"),
          text: L(
            "«Ти стріляєш із лівої руки, Клаво? У котельні ти завжди паяєш правою».",
            "\"You shoot left-handed, Klava? Down in the boiler room you always wield the soldering iron with your right.\""
          )
        },
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Чотири постріли — чотири цілі", "Four Shots, Four Hits"), emote: "🎯" } },
          text: L(
            "*Клац. Дзень! Клац. Дзень! Клац. Дзень! Клац. Дзень!* Не кліпнувши лівим оком над родимкою, Клава за сім секунд без жодного промаху вкладає чотири найменші бляшані мішені в дальньому ряду.",
            "*Click—ping! Click—ping! Click—ping! Click—ping!* Sighting cleanly down the barrel without a single wasted breath, Klava flattens four tiny tin targets along the back rail in seven seconds flat."
          )
        },
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Тінь вапнякових штолень", "Shadow of the Limestone Tunnels"), emote: "🕯️" } },
          speaker: "klava",
          text: L(
            "Вона тихо переломлює ствол, кладе гвинтівку на сукно й обхоплює долонями холодну склянку газировки. «Мене відучили стріляти правою в дев'ятнадцять років, Петре. Під Одесою, у вапнякових катакомбах під Усатовим і Нерубайським».",
            "Quietly breaking the barrel open, she lays the rifle down on the green baize and wraps both palms around her cold glass of pear soda. \"I had to retrain myself left-handed when I was nineteen, Petro. Thirty meters underground in the limestone catacombs beneath Usatove outside Odesa.\""
          )
        },
        {
          speaker: "klava",
          text: L(
            "«Коли місто оточили восени сорок першого, я носила під землею пакунки з сульфідином, бинти й анодні батареї для підпільної рації у шпитальній штольні. Три кілометри в цілковитій темряві — гасиш каганець, щоб не випалювати кисень, і ведеш правою рукою по крейдяних зарубках на мокрому ракушняку, а лівою тримаєш карабін на випадок облави біля шурфу».",
            "\"During the forty-one siege, I ran sulfidin medicine packets, bandages, and dry-cell radio batteries to an underground dressing station inside the quarries. Three kilometers in pitch blackness—you snuffed your tallow wick to save oxygen, trailed your right fingertips along chalk notches carved in wet shell-limestone, and kept a carbine braced in your left arm in case a raiding party dropped down an air shaft.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибока повага", "Profound Respect"),
          text: L(
            "Я дивлюся на її тонкі зап'ястки з ледь помітним білим шрамом від гострого вапняку біля кісточки. «І скільки разів ти проходила тим темним лабіринтом наосліп?»",
            "My eyes catch a faint pale limestone scar tracing her right wristbone. \"How many runs did you make through that pitch-black labyrinth before they pulled your radio unit east?\""
          )
        },
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Скромна мужність", "Quiet Grit"), emote: "✨" } },
          speaker: "klava",
          text: L(
            "«Двадцять сім ходів, доки нас не вивезли останнім катером на Севастополь, — вона легенько знизує плечима й усміхається кутиком губ, підсуваючи до мене виграну порцелянову фігурку білого чайника й морської чайки. — Тож у вашій шарашці я темних підвалів не боюся, Петре. Боюся лише, коли поруч немає чиєїсь надійної руки».",
            "\"Twenty-seven runs before the last cutter evacuated our signal squad toward Sevastopol,\" she says softly, nudging the prize porcelain seagull figurine across the counter toward me with half a smile. \"So dark monastery sub-basements don't scare me one bit, Petro. The only thing that ever scared me down there was walking without a single steady hand beside mine.\""
          )
        }
      ],
      choicePrompt: () => L("НАД СКЛЯНКАМИ ГРУШЕВОЇ ГАЗИРОВКИ — Як відповісти на історію Клави про одеські катакомби?", "OVER FIZZING PEAR GAZIROVKA — How Do You Answer Klava's Catacomb Confession?"),
      choices: () => [
        {
          label: L("Дбайливо поцілувати білий шрам на її правому зап'ястку: «Ти більше ніколи не ходитимеш у темряві сама, Клаво. Моя рука завжди праворуч від тебе».", "Gently press a kiss to the pale limestone scar on her right wrist: \"You never have to walk the dark alone again, Klava. My hand stays on your right.\""),
          effects: { affection: { klava: 14 }, noRivalry: true },
          next: "date_klava_shooting_gallery_warm"
        },
        {
          label: L("Зробити чесний постріл на її честь, щоб виграти їй пару до порцелянової чайки, і цокнутися подвійним «Дюшесом»!", "Step up to win a matching second porcelain gull for her boiler-room shelf and toast her twenty-seven runs with pear soda!"),
          effects: { affection: { klava: 9 }, noRivalry: true },
          next: "date_klava_shooting_gallery_warm"
        },
        {
          label: L("Скептично хмикнути: «Двадцять сім ходів наосліп? Одеські контрабандисти завжди прикрашають свої байки втричі».", "Scoff skeptically: \"Twenty-seven blind runs underground? Odesite smugglers never tell a story without tripling the numbers.\""),
          effects: { affection: { klava: -10 }, resentment: { klava: 1 }, noRivalry: true },
          next: "date_klava_shooting_gallery_cold"
        }
      ]
    },

    date_klava_shooting_gallery_warm: {
      bg: "shooting_gallery",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          sfx: "heart",
          stage: { center: { char: "klava", expr: "blush", mood: L("Розтоплена ніжністю", "Disarmed & Glowing"), emote: "💗" } },
          speaker: "klava",
          text: L(
            "Незворушна королева підпілля раптом зашарілася так яскраво, що ледь не перекинула склянку з шипучкою: «Ох, Болбочане... з твоїми київськими манерами ніякий карабін не врятує!»",
            "The unshakeable queen of the underground flushes so fiercely she nearly tips her fizzing glass: \"Lord help me, Bolbochan... against Kyiv gallantry like that, no carbine on earth stands a chance!\""
          )
        },
        {
          text: L(
            "Вона ховає порцелянову білу чайку в кишеню мого пальта, а коли ми виходимо у вечірні сутінки Зарічного, сама сплітає свої пальці з моїми — саме тією правою рукою зі слідом одеського ракушняку.",
            "She slips the little porcelain gull into my coat pocket, and the moment we step out into Zarechny's lantern-lit dusk, she laces her right hand—limestone scar and all—firmly through my fingers."
          )
        },
        {
          speaker: "klava",
          text: L(
            "«Іди рівно, професоре. Крейдяних міток не треба — з тобою мені видно дорогу й так».",
            "\"Walk steady, Professor. No chalk notches needed tonight—beside you I can see the whole road clear.\""
          )
        }
      ],
      next: "week_end_step"
    },

    date_klava_shooting_gallery_cold: {
      bg: "shooting_gallery",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Гіркий холод", "Bitter Chill"), emote: "❄️" } },
          text: L(
            "Очі Клави темніють так різко, що навіть старий тирник за стійкою ніяково опускає погляд. Вона мовчки натягує рукав пальта поверх тонкого шраму на зап'ястку.",
            "Klava's eyes go dark so fast even the old booth keeper behind the counter looks down in discomfort. Quietly she tugs her coat cuff down over the scar on her wrist."
          )
        },
        {
          speaker: "klava",
          text: L(
            "«Авжеж, суцільні одеські вигадки, Петре. Певно, і хлопці, які залишилися в тих штольнях назавжди, теж усе вигадали». Вона залишає недопитий «Дюшес» на прилавку й виходить геть.",
            "\"Sure, Petro—all tall Odesite tales. Just like the boys still buried under those collapsed shafts must have made it up too.\" Leaving her pear soda untouched on the counter, she walks straight out the door."
          )
        },
        {
          text: L(
            "Солодкі бульбашки у моїй склянці враз здаються гіркими й непотрібними.",
            "Beside the silent rifle rack, the sweet bubbles in my glass suddenly taste flat and bitter."
          )
        }
      ],
      next: "week_end_step"
    },

    // --- 1E. KLAVA × KALYNA SHORE AT SUNSET (kalyna_sunset) ---
    date_klava_kalyna_sunset: {
      chapter: () => L("КАЛИНОВИЙ БЕРЕГ • КЛАВА: ГАВАНЬ ПІСЛЯ ВІЙНИ", "KALYNA SHORE AT SUNSET • KLAVA: ANCHOR AFTER THE STORM"),
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Вечірня тиша над водою", "Golden Lakeside Dusk"),
          text: L(
            "За західною брамою монастиря весняне сонце повільно тоне в дзеркальному плесі озера, перетворюючи воду на розплавлений бурштин під сніжно-білими мереживними суцвіттями української калини.",
            "Beyond the monastery's western gate, the lowering sun melts into the mirror-still bend of the lake, turning the water to liquid amber beneath arching snowy-white clusters of Ukrainian *kalyna* blossoms."
          )
        },
        {
          stage: { center: { char: "klava", expr: "smile", mood: L("Босоніж по траві", "Barefoot on the Shore"), emote: "🌸" } },
          text: L(
            "Клава скидає свої туфлі на м'яку прибережну траву, сідає на край дерев'яної лавки й виймає сталеву шпильку-ключик із волосся — густі чорні хвилі вільно спадають їй на плечі, ловлячи золоті промені заходу.",
            "Klava slips off her low-heeled shoes onto the cool lakeshore grass, settles on the weathered bench, and slides the metal wrench hairpin from her bun—letting rich waves of jet-black hair tumble loose across her shoulders in the golden dusk."
          )
        },
        {
          speaker: "klava",
          text: L(
            "«Пахне медом і мокрою вербою — точнісінько як на Хаджибейському лимані за Одесою в кінці травня... — тихо каже вона, стежачи, як біла пелюстка калини гойдається на воді. — Дивно, правда? Ані гудків паровозів, ані шифрів, ані стукоту в двері».",
            "\"Smells of wild honey and wet willow—just like Khadzhibey Estuary outside Odesa at the end of May...\" she murmurs, watching a single white *kalyna* petal rock on the ripples. \"Strange, isn't it? No train whistles, no cipher pads, no boots knocking on iron doors.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лагідна теплота", "Gentle Warmth"),
          text: L(
            "Я наливаю з термоса гарячий чай у дві склянки на вишитому рушнику й подаю одну їй. «Тобі рідко випадає просто посидіти без плану втечі в голові, Клаво».",
            "I pour steaming tea into two glasses set atop an embroidered *rushnyk* and pass one into her hands. \"You rarely let yourself sit anywhere without mapping three escape routes first, Klava.\""
          )
        },
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Перше правило контрабандистів", "The Smuggler's First Rule"), emote: "⚓" } },
          speaker: "klava",
          text: L(
            "Вона гріє пальці об скло й сумно всміхається кутиком губ: «У нас у порту було залізне правило, Петре: ніколи не кидай якір намертво. Маєш одну валізку, запасні документи під підкладкою і легке серце — тоді жоден обшук чи евакуація не розіб'є тебе навпіл».",
            "Warming her palms around the glass, she offers a rueful half-smile: \"Down by the port we grew up on one iron commandment, Petro: never drop permanent anchor. Keep one light valise, spare papers sewn inside your lining, and an unattached heart—that way no raid or evacuation can tear you in two.\""
          )
        },
        {
          speaker: "klava",
          text: L(
            "«Після жовтня сорок першого я поклялася собі, що більше ніколи не прив'яжуся ні до дому, ні до людини. Перекотиполе з паяльником і радіолампою — сьогодні Урал, завтра Ташкент, післязавтра куди вітер понесе».",
            "\"After October forty-one I swore I'd never tie my heart to another rooftop or another human soul again. Just tumbleweed with a soldering iron and a shortwave tube—the Urals today, Tashkent tomorrow, wherever the freight cars roll next.\""
          )
        },
        {
          stage: { center: { char: "klava", expr: "blush", mood: L("Щира беззахисність", "Unarmored Confession"), emote: "💗" } },
          speaker: "klava",
          text: L(
            "Вона повертає обличчя до мене; вечірнє сонце золотить темні очі й крихітну родимку під лівою повікою: «А потім з'явився ти — зі своїми незворушними вусами, київським зошитом Кравчука і звичкою захищати кожного в цьому монастирі, не просячи нічого взамін».",
            "She turns toward me, amber light catching her dark eyes and the tiny beauty mark beneath her left lid: \"And then along came you—with your unflappable mustache, Kravchuk's Kyiv notebook, and that quiet habit of shielding every soul in this monastery without asking a kopeck in return.\""
          )
        },
        {
          speaker: "klava",
          text: L(
            "«І знаєш, у чому моя катастрофа, професоре? — її голос падає майже до шепоту. — Я вперше від початку війни більше не хочу тікати сама. Твоя тиха вірність зробила те, чого не зміг жоден конвой: мені страшенно захотілося мати справжню гавань після війни... якщо ти там будеш».",
            "\"Want to hear my grand catastrophe, Professor?\" Her voice drops almost to a whisper over the water. \"For the first time since the war began, I don't want to run alone anymore. Your quiet loyalty did what no guard cordon ever could—it made me ache for a real harbor when this war ends... if you're the one waiting on the pier.\""
          )
        },
        {
          protagMood: L("Серце б'ється швидше", "Heart Full"),
          text: L(
            "Над водою шелестить теплий травневий вітерець, струшуючи сніжно-білі пелюстки калини просто на розпущене чорне волосся Клави та її простягнуту долоню.",
            "A warm spring breeze stirs the overhanging boughs, drifting snowy-white *kalyna* petals down across Klava's loose dark waves and her open hand resting beside mine."
          )
        }
      ],
      choicePrompt: () => L("ПІД БІЛИМ ЦВІТОМ КАЛИНИ НАД ОЗЕРОМ — Що відповісте Клаві про вашу спільну гавань?", "BENEATH THE BLOOMING KALYNA — How Do You Answer Klava's Wish for a Harbor?"),
      choices: () => [
        {
          label: L("Вплести білу гілочку калини в її розпущене волосся й міцно переплести пальці: «Кидай якір тут, Клаво. Де б не був наш берег після війни — я буду твоєю гаванню».", "Tuck a snowy sprig of kalyna into her loose dark waves and lace your fingers tightly with hers: \"Drop anchor right here, Klava. Wherever peace finds us—I am your harbor.\""),
          effects: { affection: { klava: 14 }, noRivalry: true },
          next: "date_klava_kalyna_sunset_warm"
        },
        {
          label: L("Пригорнути її до плеча над золотою водою: «Пообіцяймо одне одному будиночок біля Чорного моря, куща калини під вікном і жодних повісток».", "Draw her gently against your shoulder above the golden ripples: \"Let's promise each other a house above the Black Sea, a kalyna bush by the gate, and zero checkpoints.\""),
          effects: { affection: { klava: 9 }, noRivalry: true },
          next: "date_klava_kalyna_sunset_warm"
        },
        {
          label: L("Холодно відвести погляд: «У нашому становищі в'язнів загадувати про «гавані» після війни — небезпечна ілюзія, Клаво».", "Look away coolly: \"For prisoners in a sharashka, daydreaming about postwar 'harbors' is a foolish illusion, Klava.\""),
          effects: { affection: { klava: -10 }, resentment: { klava: 1 }, noRivalry: true },
          next: "date_klava_kalyna_sunset_cold"
        }
      ]
    },

    date_klava_kalyna_sunset_warm: {
      bg: "kalyna_lake_sunset",
      cg: "cg_kalyna_sunset_date",
      music: "nich_misiachna",
      clearStage: true,
      lines: () => [
        {
          cg: "cg_kalyna_sunset_date",
          sfx: "heart",
          stage: { center: { char: "klava", expr: "blush", mood: L("Причалена до серця", "Safely Anchored"), emote: "🌅" } },
          speaker: "klava",
          text: L(
            "У бурштиновому сяйві заходу Клава тихо видихає, притискається щокою до мого плеча й міцно стискає мою долоню обома руками: «Чуєш, як тихо на воді, Петре? Запиши в судновий журнал: Клава Зайцева офіційно кинула якір».",
            "Bathed in molten amber sunset light, Klava lets out a soft breath, rests her cheek against my shoulder, and holds my hand in both of hers: \"Hear how calm the water is, Petro? Log it in the ship's ledger—Klava Zaitseva has officially dropped anchor.\""
          )
        },
        {
          cg: "cg_kalyna_sunset_date",
          text: L(
            "Білі пелюстки калини повільно пливуть по рожево-золотій доріжці на озері, а сталева шпилька-ключик так і лишається лежати на вишитому рушнику поруч із двома склянками чаю.",
            "Snowy *kalyna* petals drift effortlessly down the rose-gold ribbon of sunlight on the lake while her little steel wrench hairpin lies forgotten on the embroidered *rushnyk* beside two warm tea glasses."
          )
        },
        {
          cg: "cg_kalyna_sunset_date",
          speaker: "bolbochan",
          protagMood: L("Глибокий спокій", "Deep Serenity"),
          text: L(
            "Ми сидимо пліч-о-пліч до першої вечірньої зорі над соснами — уже не як двоє засланців, а як двоє людей, що нарешті знайшли свій берег.",
            "Side by side we linger until the first evening star kindles above the Ural pines—no longer two exiles hiding from the storm, but two people who have already found home."
          )
        }
      ],
      next: "week_end_step"
    },

    date_klava_kalyna_sunset_cold: {
      bg: "kalyna_lake_sunset",
      music: "valse_noir",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "klava", expr: "serious", mood: L("Знову піднятий якір", "Anchor Raised Alone"), emote: "❄️" } },
          text: L(
            "Клава довго мовчки дивиться на темніючу воду, а тоді швидким, відточеним рухом скручує чорне волосся назад у тугий вузол і заколює його холодною сталевою шпилькою-ключиком.",
            "For a long quiet second Klava stares out across the darkening water; then in one practiced motion she twists her loose dark hair back into a tight knot and skewers it shut with the cold steel wrench pin."
          )
        },
        {
          speaker: "klava",
          text: L(
            "«І справді, професоре. Перше правило порту порушувати не варто було — дякую, що вчасно нагадав». Вона взуває туфлі, навіть не доторкнувшись до чаю.",
            "\"Quite right, Professor. Never break the first rule of the port—thank you for the timely reminder.\" Slipping her shoes back on, she leaves her tea glass untouched on the bench."
          )
        },
        {
          text: L(
            "Золоте світло над озером гасне за хмарою, і вечірній берег під калиною враз здається порожнім і прохолодним.",
            "As the last gold fades behind a ridge cloud, the lakeside shore beneath the *kalyna* feels abruptly empty and cold."
          )
        }
      ],
      next: "week_end_step"
    },
  });
})();
