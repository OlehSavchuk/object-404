// INTERCONNECTED MULTI-CHARACTER CHAIN EPISODES MODULE (BILINGUAL UK / EN)
// Defines window.CHAIN_EPISODE_CATALOG and 8 full-length (14-16 beat) dynamic ensemble episodes
// unlocking across the 28-week chronicle on the Weekday Hub & Interactive Monastery Map.

(function () {
  "use strict";

  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  window.CHAIN_EPISODE_CATALOG = [
    {
      id: "chain_kharkiv_prague_kyiv",
      minWeek: 3,
      condition: (st) =>
        (((st && st.charChapter && st.charChapter.sofiya) || 1) >= 2 ||
          ((st && st.charChapter && st.charChapter.marta) || 1) >= 2),
      cardImg: "assets/items/samizdat_book.jpg",
      cardPortrait: false,
      subUk: "🔗 Переплетена історія • Харків — Прага — Київ (Тиж. 3+)",
      subEn: "🔗 Interconnected Arc • Kharkiv — Prague — Kyiv (Wk 3+)",
      titleUk: "📜 Маргіналії 1935 року: Спільна нитка Харкова, Праги й Києва",
      titleEn: "📜 The 1935 Marginalia: Threads of Kharkiv, Prague & Kyiv",
      tagUk: "Софія • Марта • Остап • Бергер",
      tagEn: "Sofiya • Marta • Ostap • Berger"
    },
    {
      id: "chain_odessa_tbilisi_axis",
      minWeek: 5,
      condition: (st) =>
        (((st && st.charChapter && st.charChapter.klava) || 1) >= 2 ||
          ((st && st.charChapter && st.charChapter.nino) || 1) >= 2),
      cardImg: "assets/items/oranges.jpg",
      cardPortrait: false,
      subUk: "🔗 Переплетена історія • Одеса — Тбілісі — Полтава (Тиж. 5+)",
      subEn: "🔗 Interconnected Arc • Odesa — Tbilisi — Poltava (Wk 5+)",
      titleUk: "🍊 Чорноморсько-Алазанський синдикат і ріпний баланс",
      titleEn: "🍊 The Black Sea–Alazani Syndicate & the Turnip Ledger",
      tagUk: "Клава • Ніно • Чумак • Бубнов",
      tagEn: "Klava • Nino • Chumak • Bubnov"
    },
    {
      id: "chain_calcutta_kyiv_lantern",
      minWeek: 7,
      condition: (st) =>
        (((st && st.charChapter && st.charChapter.rajesh) || 1) >= 2 ||
          ((st && st.charChapter && st.charChapter.gena) || 1) >= 2),
      cardImg: "assets/items/frontline_radio.jpg",
      cardPortrait: false,
      subUk: "🔗 Переплетена історія • Калькутта — Київ — Харків (Тиж. 7+)",
      subEn: "🔗 Interconnected Arc • Calcutta — Kyiv — Kharkiv (Wk 7+)",
      titleUk: "🏮 Ліхтар біля барачної печі: Тагор, Тичина й дніпровська колискова",
      titleEn: "🏮 Lantern by the Barracks Stove: Tagore, Tychyna & a Dnipro Lullaby",
      tagUk: "Раджеш • Остап • Софія • Гена",
      tagEn: "Rajesh • Ostap • Sofiya • Gena"
    },
    {
      id: "chain_blizzard_cable_truce",
      minWeek: 9,
      condition: (st) => ((st && st.week) || 1) >= 9,
      cardImg: "assets/bg/monastery_winter.jpg",
      cardPortrait: false,
      subUk: "🔗 Переплетена історія • Крижаний буран -38°C (Тиж. 9+)",
      subEn: "🔗 Interconnected Arc • The -38°C Ural Whiteout (Wk 9+)",
      titleUk: "🌨️ Кабель крізь хуртовину: Перемир'я по обидва боки дроту",
      titleEn: "🌨️ Cable Through the Whiteout: Truce Across the Wire",
      tagUk: "Валерія • Дар'я • Клава • Чумак",
      tagEn: "Valeria • Darya • Klava • Chumak"
    },
    {
      id: "chain_mens_chalkboard_vigil",
      minWeek: 13,
      condition: (st) => ((st && st.week) || 1) >= 13,
      cardImg: "assets/bg/lab.jpg",
      cardPortrait: false,
      subUk: "🔗 Переплетена історія • Нічне чоловіче братство (Тиж. 13+)",
      subEn: "🔗 Interconnected Arc • Midnight Men's Brotherhood (Wk 13+)",
      titleUk: "📐 Опівнічна варта біля дошки: Честь науки й чоловіче слово",
      titleEn: "📐 Midnight Vigil at the Chalkboard: Scientific Honor & Brotherhood",
      tagUk: "Бергер • Раджеш • Гена • Бубнов",
      tagEn: "Berger • Rajesh • Gena • Bubnov"
    },
    {
      id: "chain_six_heroines_samovar_pact",
      minWeek: 17,
      condition: (st) => ((st && st.week) || 1) >= 17,
      cardImg: "assets/bg/banya.jpg",
      cardPortrait: false,
      subUk: "🔗 Переплетена історія • Усі 6 героїнь у передбаннику (Тиж. 17+)",
      subEn: "🔗 Interconnected Arc • All 6 Heroines in the Banya Lounge (Wk 17+)",
      titleUk: "🫖 Пакт шести героїнь біля самовара: Жоден трибунал нас не розділить",
      titleEn: "🫖 The Six Heroines' Samovar Pact: No Tribunal Shall Divide Us",
      tagUk: "Усі 6 героїнь • Сестринство",
      tagEn: "All 6 Heroines • Sisterhood Pact"
    },
    {
      id: "chain_schrodinger_cipher_chase",
      minWeek: 19,
      condition: (st) => ((st && st.week) || 1) >= 19,
      cardImg: "assets/chars/cat.jpg",
      cardPortrait: true,
      subUk: "🔗 Переплетена історія • Весняний переполох у монастирі (Тиж. 19+)",
      subEn: "🔗 Interconnected Arc • Spring Monastery Relay Chaos (Wk 19+)",
      titleUk: "🐈 Операція «Рожева стрічка»: Велика гонитва за котом Шредінгером",
      titleEn: "🐈 Operation Pink Ribbon: The Great Comrade Schrödinger Relay Chase",
      tagUk: "Шредінгер • Марта • Ніно • Бубнов • Валерія",
      tagEn: "Schrödinger • Marta • Nino • Bubnov • Valeria"
    },
    {
      id: "chain_kupala_eve_war_council",
      minWeek: 25,
      condition: (st) => ((st && st.week) || 1) >= 25,
      cardImg: "assets/cg/cg_krutov_noir.jpg",
      cardPortrait: false,
      subUk: "🔗 Переплетена історія • Усі 13 побратимів у крипті 1775 р. (Тиж. 25+)",
      subEn: "🔗 Interconnected Arc • All 13 Comrades in the 1775 Crypt (Wk 25+)",
      titleUk: "🕯️ Таємна рада перед Купалом: Нерозривне коло тринадцяти",
      titleEn: "🕯️ Secret Council Before Kupala: The Unbreakable Circle of Thirteen",
      tagUk: "Усі 13 героїв • Велика рада",
      tagEn: "All 13 Characters • Grand Summit"
    }
  ];

  window.STORY_SCENES = window.STORY_SCENES || {};

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 1. KHARKIV — PRAGUE — KYIV: THE 1935 MARGINALIA (14 BEATS + 2 OUTCOMES)
    // =========================================================================
    chain_kharkiv_prague_kyiv: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА I • ХАРКІВ — ПРАГА — КИЇВ (1935–1943)",
        "INTERCONNECTED CHRONICLE I • KHARKIV — PRAGUE — KYIV (1935–1943)"
      ),
      bg: "lab",
      music: "tender",
      clearStage: true,
      note: ["ufti_affair", "kravchuk_math"],
      lines: (st) => {
        const keyHintUk = st && st.phaseKeyInstalled
          ? " — ті самі ортогональні поліноми, на яких нині тримається наш таємний київський фазовий ключ «Бімби-1»!"
          : " — ті самі ортогональні ряди, які академік Михайло Кравчук виводив нам на крейдяній дошці в Києві!";
        const keyHintEn = st && st.phaseKeyInstalled
          ? "—the very orthogonal polynomials upon which our secret Kyiv phase-key for Bimba-1 now rests!"
          : "—the very orthogonal series Academician Mykhailo Kravchuk used to derive on our Kyiv chalkboard!";
        return [
          {
            item: "samizdat_book",
            protagMood: L("Архівна знахідка", "Archival Discovery"),
            stage: {
              left: { char: "marta", mood: L("Викрутка в зубах", "Screwdriver in Teeth"), emote: "⚡" },
              right: { char: "ostap", mood: L("Харківський архіваріус", "Kharkiv Archivist"), emote: "📜" }
            },
            text: L(
              "У високій склепінчастій ніші за органною галереєю «Бімби-1», де професор Остап Коваленко зберігав евакуйовані ящики з довоєнною науковою періодикою, пахло старим папером, каніфоллю й сухим кедром. Двадцятидворічна Марта Ліндеманн стояла навколішки біля чавунного стояка, прикручуючи резервний понижувальний трансформатор для свого кварцового хронометра.",
              "High in the vaulted archive alcove behind Bimba-1's organ gallery, where Prof. Ostap Kovalenko cataloged crated pre-war physics periodicals evacuated from Ukraine, the air smelled of rag paper, pine rosin, and dry cedar. Twenty-two-year-old Marta Lindemann knelt beside an iron conduit, wiring a spare step-down transformer for her auxiliary quartz chronometer."
            )
          },
          {
            speaker: "marta",
            text: L(
              "«Герр професоре Остапе, посуньте, будь ласка, отой дубовий ящик на три сантиметри! — попросила Марта, поправляючи латунні окуляри на переніссі. — Мій заземлювальний дріт уперся в чиюсь німецьку підшивку тридцять п'ятого року!» Коли я допоміг їй вивільнити пакунок, на стіл вислизнув обпалений з кутика том *Zeitschrift für Physik* за весну 1935-го.",
              "\"Herr Professor Ostap, shift that oak crate three centimeters left, please!\" Marta called out, nudging her brass goggles up the bridge of her nose. \"My grounding braid is wedged against somebody's German bound volume from thirty-five!\" When I helped pry the bundle loose, a scorched cloth-bound spring 1935 issue of *Zeitschrift für Physik* slid onto the reading table."
            )
          },
          {
            stage: {
              left: { char: "sofiya", mood: L("Завмерлий подих", "Breath Caught"), emote: "🕯️" },
              center: { char: "ostap", mood: L("Дбайлива підтримка", "Gentle Support"), emote: "📜" },
              right: { char: "marta", mood: L("Здивована тиша", "Startled Hush"), emote: "✨" }
            },
            speaker: "sofiya",
            text: L(
              "Саме тієї миті вузькими гвинтовими сходами піднялася доктор Софія Вишневська з тацею паруючого чаю із сушених яблук. Її погляд упав на розгорнуту сторінку зі статтею про магнітну сприйнятливість при наднизьких температурах, помережану стрімким фіолетовим хімічним олівцем, — і таця ледь не вислизнула з її зблідлих пальців: «Боже милий... Петрику... я впізнаю кожну літеру цього почерку».",
              "At that exact moment Dr. Sofiya Vyshnevska climbed the spiral iron stair carrying a tray of steaming dried-apple tea. Her gaze fell across an open paper on ultra-low-temperature magnetic susceptibility covered in slanting violet indelible-pencil marginalia—and the tray nearly slipped from her pale fingers: \"Dear God... Petro... I know every single stroke of that handwriting.\""
            )
          },
          {
            speaker: "ostap",
            text: L(
              "Я миттю підхопив тацю, а Остап обережно нахилив настільну лампу до титульного аркуша, де хтось нашвидкуруч зішкрябав фіолетову бібліотечну печатку перед евакуацією: «Погляньте під кутом до світла, Софієчко. Рельєф паперу зберіг тиснення: *„УФТІ — Харків, вул. Чайковська, 1935“*. А на форзаці — два рядки олівцем із нашого вечора в будинку „Слово“, коли молоді фізики приходили слухати акторів Курбаса!»",
              "I caught the tray smoothly while Ostap tilted the shaded lamp across the flyleaf, where an archivist had hastily scraped away an ink stamp during evacuation: \"Look at the paper embossing against the light, dear Sofiya: *'UFTI — Kharkiv, Chaikovska St., 1935'*. And on the endpaper—two penciled lines from an evening at our 'Slovo' Writers' House when young physicists walked over to hear Kurbas's actors!\""
            )
          },
          {
            speaker: "sofiya",
            text: L(
              "Софія тремтячими кінчиками пальців торкнулася олівцевої позначки на полях, немов боялася стерти живий голос: «Це робочий примірник мого вчителя з кріогенного корпусу УФТІ... Він робив ці помітки в травні тридцять п'ятого, коли ми вперше вимірювали стрибок опору в рідкому гелії. За два роки його розстріляли у сфабрикованій „справі УФТІ“, а всі його лабораторні журнали спалили у дворі на Раднаркомівській».",
              "Sofiya touched the penciled margin note with trembling fingertips as though afraid of smudging a living voice: \"This was my mentor's working copy from the UFTI cryogenic hall... He wrote these corrections in May thirty-five when we first measured resistance jumps in liquid helium. Two years later they executed him in the fabricated 'UFTI Affair' and burned his laboratory notebooks in the courtyard.\""
            )
          },
          {
            stage: {
              left: { char: "sofiya", mood: L("Світла пам'ять", "Luminous Memory"), emote: "🌸" },
              center: { char: "marta", mood: L("Уражена до глибини душі!", "Stunned to Her Core!"), emote: "😳" },
              right: { char: "ostap", mood: L("Хранитель слова", "Keeper of Memory"), emote: "🕯️" }
            },
            speaker: "marta",
            text: L(
              "Марта опустила на око свою годинникарську лупу, вчиталася в підкреслену тричі німецьку примітку про вимірювальний прилад — і раптом уся її гучна театральність зникла без сліду. Вона прошепотіла пересохлими губами: «Зачекайте... *„Quarz-Chronometer System Lindemann, Prag-Smíchov, Serien-Nr. 114“*... Серійний номер сто чотирнадцять?! Це ж майстерня мого батька Йозефа Ліндеманна на Влтавській вулиці!»",
              "Marta flipped down her jeweler's loupe, leaned over the thrice-underlined apparatus footnote in German—and suddenly every trace of her loud theatrical bravado vanished. She whispered through dry lips: \"Wait... *'Quarz-Chronometer System Lindemann, Prag-Smíchov, Serien-Nr. 114'*... Serial number one-fourteen?! That's my father Josef Lindemann's workshop on Vltava Street in Prague!\""
            )
          },
          {
            speaker: "sofiya",
            text: L(
              "Софія рвучко обернулася до Марти, і її карі очі розширилися від неймовірного здогаду: «Кедрова скринька із зеленим оксамитом усередині й двома кварцовими реле з Праги! Я сама розпаковувала її у квітні тридцять п'ятого й власноруч писала німецькою листівку подяки з табличкою калібрування на ім'я *Meister J. Lindemann, Praha*!» — «А тато приколов ту харківську листівку над моїм дитячим верстатом!» — видихнула Марта.",
              "Sofiya turned sharply toward Marta, her dark eyes widening in disbelief: \"A fragrant cedar case lined with green velvet holding twin quartz relays from Prague! I unpacked № 114 myself in April thirty-five—and wrote the German calibration thank-you postcard in my own hand to *Meister J. Lindemann, Praha*!\" — \"And Papa pinned that exact Kharkiv postcard above my girlhood workbench!\" Marta breathed."
            )
          },
          {
            stage: {
              left: { char: "sofiya", mood: L("Сльози радості", "Tears of Recognition"), emote: "💗" },
              center: { char: "lev", mood: L("Тихе благоговіння", "Profound Reverence"), emote: "📐" },
              right: { char: "marta", mood: L("Тремтяча усмішка", "Trembling Smile"), emote: "✨" }
            },
            speaker: "lev",
            text: L(
              `Зачувши нашу раптову тишу, на галерею неквапом піднявся професор Лев Соломонович Бергер із крейдяним зошитом під пахвою. Схилившись над третьою сторінкою маргіналій, він лагідно усміхнувся у сиву бороду: «Друзі мої, читайте на чотири рядки нижче. Похибку празького реле ваш харківський учитель згладив через *Polynomes de M. Kravtchouk (Kyïv, 1929)*${keyHintUk} І дописав олівцем подяку молодому колезі П. Болбочану з київського семінару та моїй ранній роботі з дисперсії!»`,
              `Drawn by the sudden hush above the nave, Prof. Lev Solomonovych Berger climbed into the alcove with a chalk-dusted notebook under his arm. Bending over the third page of marginalia, he smiled gently into his silver beard: "My dear friends, read four lines lower. Your Kharkiv teacher damped the Prague relay drift using *Polynomes de M. Kravtchouk (Kyïv, 1929)*${keyHintEn} And he penciled his thanks to young colleague P. Bolbochan of the Kyiv seminar alongside my own early dispersion paper!"`
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Глибоке зворушення", "Deeply Moved"),
            text: L(
              "Я дивився на власне прізвище, виведене фіолетовим олівцем за вісім років до колючого дроту «Об'єкта-404», поруч із празьким хронометром Йозефа Ліндеманна, формулою Лева Соломоновича й інтегралами Михайла Кравчука. «Я пам'ятаю той лист до Харкова навесні тридцять п'ятого... Кравчук тоді сказав мені на Володимирській: „Пошліть їм доведення без зволікань, Петре — наука живе лише там, де люди діляться світлом через усі кордони“».",
              "I stared down at my own name written in violet pencil eight years before Object-404's barbed wire—right beside Josef Lindemann's Prague chronometer, Lev Solomonovych's dispersion relation, and Mykhailo Kravchuk's integrals. \"I remember posting that proof to Kharkiv in spring thirty-five... Academician Kravchuk told me on Volodymyrska Street: 'Send them the derivation today, Petro—science lives only where scholars share light across every border.'\""
            )
          },
          {
            speaker: "marta",
            text: L(
              "Зазвичай нестримна «Фрау Бліц» швидко тернула рукавом комбінезона під круглими окулярами, вперто ховаючи блиск на віях: «Коли слідчий у внутрішній тюрмі назвав мої грецькі „сигми“ шпигунськими рунами, я думала, що від майстерні мого батька в цьому світі не лишилося навіть пилу... А виявляється, його сто чотирнадцятий хронометр бився в одній формулі з вашими вчителями — і привів мене просто до вас».",
              "Usually irrepressible 'Frau Blitz' scrubbed her overall cuff fiercely beneath her round spectacles to hide the sudden shine on her lashes: \"When that prison interrogator called my Greek Sigmas espionage runes, I thought nothing of Papa's Prague workshop survived anywhere on earth... Yet all along his № 114 chronometer beat inside the same equation as your teachers—and led me straight to this room.\""
            )
          },
          {
            music: "bukovyna_hearth",
            speaker: "sofiya",
            text: L(
              "Софія простягнула руку поверх розгорнутого тома 1935 року й міцно, по-сестринськи стиснула обпалені паяльником пальці Марти. Між розважливою харківською радіохімікинею та вибуховою празькою винахідницею в ту мить розтанула остання тінь лабораторних суперечок: «Вашого батька не стерли, Мартусю. І наших учителів не стерли — доки їхні годинники й формули живі в наших руках».",
              "Sofiya reached across the open 1935 volume and clasped Marta's solder-scarred fingers with warm sisterly strength. Between the careful Kharkiv radiochemist and the reckless Prague prodigy, every trace of laboratory rivalry melted clean away: \"They never erased your father, dear Marta. And they never erased our teachers—so long as their clocks and equations live on in our hands.\""
            )
          },
          {
            stage: {
              left: { char: "ostap", mood: L("Незламне слово", "Unbroken Word"), emote: "📕" },
              center: { char: "lev", mood: L("Мудрість поколінь", "Wisdom of Generations"), emote: "🕯️" },
              right: { char: "sofiya", mood: L("Сестринське тепло", "Sisterly Warmth"), emote: "🌸" }
            },
            speaker: "lev",
            text: L(
              "Професор Бергер зняв окуляри й тихо поклав долоню на корінець журналу: «Імперії палять каталожні картки, зішкрябують штемпелі й заганяють людей у теплушки, щиро вірячи, ніби розірвали Харків, Прагу, Київ і Москву на німі атоми. Вони одного не враховують: чесна думка залишає олівцеві сліди, які переживають будь-якого цензора».",
              "Prof. Berger removed his spectacles and rested one gentle palm on the journal's spine: \"Empires burn catalog cards, scrape ink stamps off flyleaves, and load scholars into prison railcars believing they have shattered Kharkiv, Prague, Kyiv, and Moscow into mute atoms. They forget one law: honest thought leaves pencil tracks across borders that outlive every censor.\""
            )
          },
          {
            speaker: "ostap",
            text: L(
              "Остап дбайливо дістав із шухляди сувору лляну нитку, кістяний фальцбейн і аркуш тонкого цигаркового паперу: «Якщо ревізори Крутова або спецвідділ колись перетрусять верхні полиці, цей безцінний зошит піде під ніж як „застаріла макулатура“. Але ми можемо або вшити таємну кишеню в палітурку монастирського літопису, або перенести саму формулу 1935 року просто в живий контур нашого хронометра».",
              "Ostap opened his binder's drawer and laid out raw linen thread, a bone folder, and thin onion-skin paper: \"If Krutov's auditors or the Special Department ever sweep these upper shelves, this priceless signature would be pulped as 'obsolete scrap.' Yet tonight we can either stitch a secret pocket inside my 18th-century monastery chronicle—or build their 1935 formula straight into our living cyclotron clockwork.\""
            )
          },
          {
            stage: {
              left: { char: "sofiya", mood: L("Чекає нашого рішення", "Awaiting Your Word"), emote: "☕" },
              center: { char: "lev", mood: L("Гордий наставник", "Proud Mentor"), emote: "📐" },
              right: { char: "marta", mood: L("Готова до дії!", "Ready to Build!"), emote: "⚡" }
            },
            speaker: "bolbochan",
            text: L(
              "Я дістав із нагрудної кишені латунну логарифмічну лінійку академіка Кравчука й поклав її вздовж олівцевого рядка 1935 року, поки Софія розливала гарячий яблучний чай у п'ять кухлів під одним абажуром. Чотири міста й два покоління науки дивилися на мене в очікуванні слова.",
              "Drawing Academician Kravchuk's brass slide rule from my breast pocket, I laid it parallel to the 1935 pencil margin while Sofiya poured steaming dried-apple tea into five tin cups beneath the single shaded lamp. Four cities and two generations of science looked to me for the closing word."
            )
          }
        ];
      },
      choicePrompt: () => L(
        "СПАДЩИНА 1935 РОКУ — Як увічнити спільну нитку Харкова, Праги й Києва?",
        "THE 1935 LINEAGE — How Do You Honor the Thread of Kharkiv, Prague & Kyiv?"
      ),
      choices: () => [
        {
          label: L(
            "📕 Дописати п'яту таємну маргіналію 1943 року нашими підписами й зашити аркуші в хроніку Остапа",
            "📕 Add a Secret 1943 Fifth Margin Note Signed by All Five & Stitch It Into Ostap's Chronicle"
          ),
          tag: L("Пам'ять учителів • Архів", "Teachers' Memory • Archive"),
          effects: {
            affection: { sofiya: 8, marta: 8 },
            samizdat: 1,
            suspicion: -3,
            moral: 8,
            dignity: 8,
            noRivalry: true
          },
          next: "chain_kharkiv_prague_kyiv_a"
        },
        {
          label: L(
            "⚙️ Втілити формулу Ліндеманна — УФТІ — Кравчука у живий кварцовий хронометр «Бімби-1» просто зараз",
            "⚙️ Build the 1935 Lindemann–UFTI–Kravchuk Damping Formula Straight Into Bimba-1's Chronometer"
          ),
          tag: L("Живий хронометр • Наука", "Living Clockwork • Science"),
          effects: {
            affection: { marta: 8, sofiya: 8 },
            bimba: 8,
            dignity: 8,
            moral: -4,
            noRivalry: true
          },
          next: "chain_kharkiv_prague_kyiv_b"
        }
      ]
    },

    chain_kharkiv_prague_kyiv_a: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА I • П'ЯТИЙ ПІДПИС НА ПОЛЯХ",
        "INTERCONNECTED CHRONICLE I • THE FIFTH SIGNATURE IN THE MARGIN"
      ),
      bg: "lab",
      music: "bukovyna_hearth",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "sofiya", mood: L("Берегиня пам'яті", "Guardian of Memory"), emote: "🌸" },
            center: { char: "ostap", mood: L("Тайнопис літопису", "Chronicle Cipher"), emote: "📕" },
            right: { char: "marta", mood: L("Горда донька майстра", "Proud Clockmaker's Daughter"), emote: "✨" }
          },
          speaker: "bolbochan",
          text: L(
            "Тим самим фіолетовим олівцем із пенала Остапа кожен із нас залишив у нижньому полі крихітний шифрований ініціал — Київ, Харків, Прага і школа Бергера — із датою нашої уральської ночі: *«Ланцюг не перервано»*.",
            "With a violet pencil from Ostap's case, each of us added a tiny ciphered initial along the bottom margin—Kyiv, Kharkiv, Prague, and Berger's school—dated from our snowbound Ural night: *'The chain remains unbroken.'*"
          )
        },
        {
          speaker: "ostap",
          text: L(
            "Остап майстерно вшив дорогоцінний зошит за лляний форзац монастирської книги XVIII століття, а Марта й Софія спустилися зі сходів пліч-о-пліч, тихо домовляючись завтра разом перебрати всі запасні реле на хорах.",
            "Ostap stitched the priceless signature invisibly behind the linen endpaper of an 18th-century liturgical register, and Sofiya and Marta walked down the spiral stair arm-in-arm, already planning tomorrow's relay calibration together."
          )
        }
      ],
      next: "week_after_weekday"
    },

    chain_kharkiv_prague_kyiv_b: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА I • СЕРЦЕБИТТЯ СТО ЧОТИРНАДЦЯТОГО",
        "INTERCONNECTED CHRONICLE I • HEARTBEAT OF CHRONOMETER NO. 114"
      ),
      bg: "lab",
      music: "lab",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "marta", mood: L("Ювелірна точність!", "Jeweler's Precision!"), emote: "⚡" },
            center: { char: "lev", mood: L("Чиста гармонія!", "Pure Harmony!"), emote: "📐" },
            right: { char: "sofiya", mood: L("Світла усмішка", "Radiant Smile"), emote: "✨" }
          },
          speaker: "marta",
          sfx: "geiger",
          text: L(
            "За сорок хвилин спільної праці Марта перепаяла демпферний міст точно за поправкою харківського вчителя Софії, я виставив фазові коефіцієнти Кравчука, а Лев Соломонович звірив осцилограф — зелена синусоїда завмерла без жодного мікросекундного тремтіння!",
            "Within forty minutes of seamless teamwork, Marta re-soldered the damping bridge to Sofiya's teacher's exact note, I dialed in Kravchuk's orthogonal weights, and Lev Solomonovych checked the scope—the emerald sine wave locked rock-steady without a microsecond of drift!"
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Приклавши долоню до теплого латунного кожуха хронометра, Софія тихо усміхнулася Марті: «Чуєш, як рівно цокає, Мартусю? Наче Прага, Харків і Київ б'ються в унісон просто під склепінням нашого монастиря».",
            "Resting her palm against the warm brass chronometer housing, Sofiya smiled tenderly at Marta: \"Hear how steadily it ticks, Marta? As though Prague, Kharkiv, and Kyiv are beating in unison right beneath our monastery vault.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // 2. ODESA — TBILISI — POLTAVA AXIS & BUBNOV'S LEDGER (14 BEATS + 2 OUTCOMES)
    // =========================================================================
    chain_odessa_tbilisi_axis: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА II • ЧОРНОМОРСЬКО-АЛАЗАНСЬКИЙ СИНДИКАТ",
        "INTERCONNECTED CHRONICLE II • THE BLACK SEA–ALAZANI SYNDICATE"
      ),
      bg: "boiler",
      music: "jazz",
      clearStage: true,
      lines: (st) => {
        const sovaCallbackUk = st && st.flags && st.flags.moleUnmasked
          ? " — той самий підлий шантажний гачок «Сови», який ми згодом вивели на чисту воду!"
          : " — отже, невідомий куратор мережі «Сова» тримає дрібних службовців на гачку через хлібні картки їхніх родин у Свердловську!";
        const sovaCallbackEn = st && st.flags && st.flags.moleUnmasked
          ? "—the exact 'Sova' family-ration blackmail hook we fought so hard to break!"
          : "—meaning whoever pulls the strings of the 'Sova' network squeezes vulnerable clerks by threatening their families' ration cards in Sverdlovsk!";
        return [
          {
            item: "oranges",
            protagMood: L("Підпільна ревізія", "Sub-Basement Inspection"),
            stage: {
              left: { char: "klava", mood: L("Одеська дипломатія", "Odesa Port Diplomacy"), emote: "😉" },
              center: { char: "nino", mood: L("Кахетинська тамада!", "Kakhetian Tamada!"), emote: "🍷" },
              right: { char: "taras", mood: L("Козацький тил", "Poltava Quartermaster"), emote: "🎖️" }
            },
            text: L(
              "Глибоко в цегляному підземеллі за другим паровим котлом тихо шурхотів рентгенівський фокстрот, а густе тепле повітря пахло так, наче уральську зиму скасували декретом: розім'ятою шкіркою абхазьких мандаринів, кахетинським шафраном, сушеним чебрецем і полтавським копченим часником.",
              "Deep in the warm brick sub-basement behind Steam Boiler #2, an X-ray foxtrot purred softly while the air smelled as though Ural winter had been repealed by decree: crushed Abkhazian tangerine peel, Kakhetian marigold saffron, wild thyme, and Poltava smoked garlic."
            )
          },
          {
            speaker: "klava",
            text: L(
              "На трьох перевернутих снарядних ящиках, застелених вишитим рушником, засідав повноважний тріумвірат. Клавдія Зайцева хвацько клацнула фіолетовою печаткою по накладній і підморгнула мені: «Заходь, Петрику! Ти якраз встиг на підписання історичної угоди між Одеським портом, Алазанською долиною та 312-м стрілецьким батальйоном!»",
              "Around three upturned ammunition crates draped in an embroidered towel sat a full plenipotentiary triumvirate. Klavdiya Zaitseva stamped a purple seal onto a waybill with flourish and winked at me: \"Step right in, Petryk! You're just in time for the founding treaty uniting Odesa Port, the Alazani Valley, and the 312th Guard Battalion!\""
            )
          },
          {
            speaker: "nino",
            text: L(
              "Мініатюрна Ніно Кіпіані вилізла на дерев'яний піддон, щоб стояти нарівні з кремезним старшиною Чумаком, і урочисто підняла лабораторну мензурку з рубіновим молодим сапераві: «Слухай сюди, батоно Петре! Московські тиловики пишуть у нормах, що вчений у січні має жити на мороженій брукві, а самі їдять ікру! Тому Тбілісі й Одеса беруть вітамінну оборону монастиря у власні руки!»",
              "Four-foot-eleven Nino Kipiani hopped onto a pine duckboard so she could stand eye-to-eye with barrel-chested Starshina Chumak, raising a graduated lab beaker of ruby young Saperavi: \"Listen well, Batono Petro! Moscow quartermasters decree that captive scholars should survive January on frozen rutabaga while they eat caviar! So Tbilisi and Odesa hereby assume direct command of our monastery's winter vitamins!\""
            )
          },
          {
            speaker: "taras",
            text: L(
              "Старшина Тарас Чумак добродушно хмикнув у сиві козацькі вуса, поплескавши долонею по сосновому ящику з трафаретом *«ЗАПЧАСТИНИ ДО ЛЕБІДКИ №7»*: «Мої хлопці-водії на американських „Студебекерах“ щовівторка возять порожні бочки на станцію під Свердловськ. Гріх було б ганяти тритонку порожняком, пане докторе, коли у вагоні провідників із півдня їдуть мандарини, горіхова чурчхела й гречаний мед для наших людей».",
              "Starshina Taras Chumak chuckled beneath his scarred Cossack mustache, patting a stenciled pine crate marked *'WINCH SPARES NO. 7'*: \"My 312th drivers run American Studebaker three-tonners out to the Sverdlovsk rail siding every Tuesday. It'd be a sin before God to roll back empty, Doctor, when southbound mail conductors carry tangerines, walnut churchkhela, and buckwheat honey for our folks.\""
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              "Я взяв зі скрині Клавину накладну з трьома гербовими штемпелями й прочитав її з незворушною академічною повагою: «„Реагент лимонно-ефірний для декальцинації парового колектора Б — сорок кілограмів нето“. Мушу визнати, громадянко Зайцева: жоден професор неорганічної хімії ще не списував ящик абхазьких цитрусів із такою поезією».",
              "Picking up Klava's triple-stamped voucher, I read the heading aloud with deadpan academic gravity: \"'Citric-ester descaling reagent for Steam Manifold B—forty kilograms net.' I must concede, Citizen Zaitseva: no professor of inorganic chemistry has ever written off a crate of Abkhazian tangerines with finer poetry.\""
            )
          },
          {
            speaker: "klava",
            text: L(
              "«Одеська школа фінансів, котику! — розсміялася Клава, підкидаючи на долоні сонячний мандарин. — У Привозі кажуть: якщо папірець має три фіолетові печатки й нерозбірливий підпис полковника інтендантської служби, ревізор радше засумнівається у власному прізвищі, ніж у нашому лимонному реагенті!»",
              "\"Classic Odesa accounting, darling!\" Klava laughed, tossing a bright tangerine in her palm. \"At Privoz Market we have an iron law: put three purple stamps and an illegible quartermaster colonel's scrawl on a form, and an auditor will doubt his own surname before he questions our citric reagent!\""
            )
          },
          {
            shake: true,
            music: "noir",
            stage: {
              left: { char: "bubnov", mood: L("У холодному поту!", "Drenched in Cold Sweat!"), emote: "❗" },
              center: { char: "klava", mood: L("Миттєва пильність", "Razor Street Alertness"), emote: "🕵️" },
              right: { char: "nino", mood: L("Хапає ополоник!", "Ready with a Ladle!"), emote: "💢" }
            },
            speaker: "bubnov",
            text: L(
              "РАПТОМ залізні сходи котельні загуркотіли від шаленого тупоту й відчайдушного цокотіння дерев'яних кісточок рахівниці — *клац-клац-клац!* Крізь завісу парових труб увірвався лисий Семен «Балаганов» Бубнов, притискаючи до грудей товстелезну амбарну книгу: «Рятуйте, братці! Катастрофа союзного масштабу! Чотириста карбованців недостачі по графі „Ріпа кормова квашена та лужний очисник“!»",
              "SUDDENLY the iron boiler stairwell clanged with frantic footsteps and the desperate rattle of wooden abacus beads—*klats-klats-klats!* Through the steam-pipe curtain burst bald Semyon 'Balaganov' Bubnov, clutching a massive ledger to his chest: \"Save me, comrades! All-Union catastrophe! A four-hundred-ruble discrepancy under 'Pickled Forage Turnips and Alkaline Descaler'!\""
            )
          },
          {
            speaker: "taras",
            stage: {
              left: { char: "bubnov", mood: L("Тремтить над книгою", "Trembling Over Ledger"), emote: "💧" },
              center: { char: "taras", mood: L("Рука на портупеї", "Hand on Belt"), emote: "📋" },
              right: { char: "klava", mood: L("Холодний розрахунок", "Sharp Calculation"), emote: "🕵️" }
            },
            text: L(
              "Усмішка вмить зійшла з обличчя Чумака; старшина мовчки зачинив ляду на сходах і перевірив засув, а Клава звузила зелені очі: «Стривай, Семене. Річний баланс здають аж у кінці кварталу. Який дідько поліз у твою кормову ріпу о дев'ятій вечора посеред тижня?»",
              "Chumak's grin vanished in a blink; the grizzled Starshina quietly swung the stairwell hatch shut and slid the iron bolt while Klava narrowed her emerald eyes: \"Hold on, Semyon. Quarterly audits aren't due for weeks. Who the devil went digging through your pickled turnip column at nine o'clock on a weeknight?\""
            )
          },
          {
            speaker: "bubnov",
            text: L(
              "Бубнов важко опустився на сосновий ящик із мандаринами, судорожно притиснувши рахівницю до живота, і голос його раптом зірвався на шепіт: «Не головбух... Пів години тому зі Свердловська примчав спецкур'єр без петлиць. Вимагає до ранку копірку всіх розбіжностей по складу № 2. І... і перед тим як піти, поклав мені на стіл розпечатаний конверт листа від моєї сестри Олі зі Свердловська...»",
              "Bubnov sank heavily onto a tangerine crate, hugging his wooden abacus against his ribs as his voice cracked into a terrified whisper: \"Not the chief bookkeeper... Half an hour ago an unmarked courier rode in from Sverdlovsk demanding carbon copies of every Store № 2 variance by dawn. And... before leaving, he laid an opened envelope from my sister Olya in Sverdlovsk right on my blotter...\""
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Гострий погляд слідчого", "Noir Detective Focus"),
            text: L(
              `У котельні запала така тиша, що було чути лише рівне гудіння полум'я в топці. Я присів навпочіпки перед блідим бухгалтером, дивлячись йому просто в очі: «Що саме стояло на конверті, Семене? Згадайте кожну літеру». — «Кутовий штамп без номера, Петре Миколайовичу... тільки літери „СОВА-КОНТРОЛЬ“ і натяк, що коли до світанку не зійдеться баланс — Олю з моїм малим племінником знімуть із хлібного постачання!»${sovaCallbackUk}`,
              `Silence fell so deep across the boiler room that only the low roar of the firebox remained. I crouched eye-level before the trembling accountant: "What exactly was stamped on that envelope, Semyon? Every letter." — "An unnumbered corner mark, Petro Mykolaiovych... just the words 'SOVA-CONTROL' and a quiet warning that unless every missing ruble is reported by dawn, Olya and my six-year-old nephew lose their Sverdlovsk bread ration card!"${sovaCallbackEn}`
            )
          },
          {
            music: "tender",
            stage: {
              left: { char: "bubnov", mood: L("Не вірить очам", "Blinking Back Tears"), emote: "💧" },
              center: { char: "nino", mood: L("Лютість і доброта!", "Fierce Tenderness!"), emote: "🍊" },
              right: { char: "taras", mood: L("Слово фронтовика", "Soldier's Word"), emote: "🎖️" }
            },
            speaker: "nino",
            text: L(
              "Ніно не сказала жодного слова докору переляканому рахівникові. Натомість маленька грузинка рішуче підійшла до Бубнова, вклала в його крижані долоні два найбільші мандарини й теплий горіховий рулет і палко вигукнула: «Щоб якийсь пацюк із портфелем лякав дитину голодом?! Не в нашому домі, батоно Семене! Запам'ятай: від сьогодні твоя сестра Оля й малий — під захистом нашого столу!»",
              "Nino uttered not one syllable of reproach to the frightened clerk. Instead, the four-foot-eleven Georgian chemist marched straight up, pressed two huge tangerines and a warm walnut roll into Bubnov's icy hands, and declared fiercely: \"Some briefcase rat dares threaten a child with hunger?! Not under our roof, Batono Semyon! From tonight on, your sister Olya and her boy stand under the protection of this table!\""
            )
          },
          {
            speaker: "taras",
            text: L(
              "Чумак важко поклав широку фронтову долоню на плече Бубнова: «Слухай мене, бухгалтере. Завтра о шостій ранку мій мотоцикліст однаково везе пакет у штаб округу в Свердловськ. Завезе твоїй Олі мішок білого борошна, дві банки американської тушонки й мандаринів малому просто в руки, поза всякими картками. Тож батіг із рук тих шантажистів ми вже вибили».",
              "Chumak rested a broad, battle-scarred hand squarely on Bubnov's shoulder: \"Hear me, accountant. Tomorrow at 06:00 my battalion dispatch rider carries mail to district headquarters in Sverdlovsk anyway. He'll deliver a sack of white flour, two tins of American tushonka, and fresh tangerines straight into your sister Olya's kitchen off the books. That breaks half the blackmailer's whip before breakfast.\""
            )
          },
          {
            stage: {
              left: { char: "klava", mood: L("Контррозвідувальний азарт", "Counter-Trap Ready"), emote: "😉" },
              center: { char: "bubnov", mood: L("Віддана вдячність", "Devoted Gratitude"), emote: "✨" },
              right: { char: "nino", mood: L("Хімічна хитрість", "Chemical Cunning"), emote: "🍷" }
            },
            speaker: "klava",
            text: L(
              "Бубнов шумно шморгнув носом, витираючи хустинкою спітнілу лисину, а Клава вже швидко розкладала на ящику копірку й хімічний олівець: «А тепер друга половина гри, Петрику. Ми можемо або непомітно помітити дублікат для свердловського кур'єра безбарвним індикатором Ніно, щоб вистежити, кому саме в монастирі ляже на стіл папка „Сови“, — або закрити всі 400 карбованців залізним актом хімічної пасивації труб!»",
              "Bubnov sniffled mightily, dabbing his bald head with a handkerchief while Klava swiftly spread carbon paper and an indelible pencil across the crate: \"Now for our counter-stroke, Petryk. Either we bait the Sverdlovsk courier's duplicate sheet with Nino's invisible chemical indicator so we trace whose desk inside Object-404 receives 'Sova's' mail—or we wipe out all 400 rubles with an ironclad chemical pipe-passivation protocol!\""
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              "Усі четверо — одеська контрабандистка, кахетинська хімікиня, полтавський старшина й врятований від розпачу бухгалтер — схилилися над розгорнутою амбарною книгою під теплим гудінням котла, чекаючи мого підпису.",
              "All four comrades—Odesa smuggler, Kakhetian chemist, Poltava Starshina, and the rescued accountant—leaned together around the open ledger beside the glowing boiler firebox, awaiting my signature."
            )
          }
        ];
      },
      choicePrompt: () => L(
        "РІПНИЙ БАЛАНС І СЛІД «СОВИ» — Який хід обере Чорноморсько-Алазанський синдикат?",
        "THE TURNIP LEDGER & 'SOVA'S' TRAIL — How Does Your Underground Syndicate Strike Back?"
      ),
      choices: () => [
        {
          label: L(
            "🕵️ Нанести невидимий фенолфталеїновий слід Ніно на копірку кур'єра й вистежити канал «Сови»",
            "🕵️ Bait the Courier's Carbon Copy With Nino's Invisible Chemical Trace to Track 'Sova'"
          ),
          tag: L("Слідство «Сова» • Пастка", "Agent 'Sova' Clue • Trap"),
          effects: {
            moleClue: 1,
            affection: { klava: 8, nino: 7 },
            suspicion: -5,
            dignity: 8,
            noRivalry: true
          },
          next: "chain_odessa_tbilisi_axis_a"
        },
        {
          label: L(
            "🍊 Списати всі 400 рублів актом «цитратної пасивації котлів», передати гостинець сестрі Бубнова й розділити цитруси",
            "🍊 Sign the Ironclad 'Citric Boiler Passivation' Write-Off, Send Olya's Parcel & Share the Citrus Bounty"
          ),
          tag: L("Батальйон і достаток • Тепло", "Battalion & Rubles • Warmth"),
          effects: {
            affection: { nino: 8, klava: 7 },
            rubles: 16,
            battalion: 10,
            dignity: 8,
            noRivalry: true
          },
          next: "chain_odessa_tbilisi_axis_b"
        }
      ]
    },

    chain_odessa_tbilisi_axis_a: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА II • НЕВИДИМЕ ЧОРНИЛО КАХЕТІЇ",
        "INTERCONNECTED CHRONICLE II • INVISIBLE INK OF KAKHETI"
      ),
      bg: "boiler",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "klava", mood: L("Ловець шпигунів", "Spycatcher Grin"), emote: "🕵️" },
            center: { char: "bubnov", mood: L("Хоробрий кур'єр!", "Brave Double-Agent!"), emote: "📋" },
            right: { char: "nino", mood: L("Майстер індикаторів", "Indicator Chemist"), emote: "✨" }
          },
          speaker: "nino",
          sfx: "stamp",
          text: L(
            "Ніно тоненьким скляним капіляром нанесла краплю спиртового фенолфталеїну на кутик копірки, а я вписав туди таку бездоганну формулу лужного промивання котлів, що прискіпатися не зміг би й нарком фінансів!",
            "With a hair-thin glass capillary Nino brushed dry phenolphthalein indicator along the carbon sheet's corner while I drafted an alkaline boiler-flush equation so mathematically watertight not even the Finance Commissar could fault a kopek!"
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Розправивши плечі й сховавши в кишеню мандарин для племінника, Семен Бубнов поніс пастку кур'єрові — вже не як залякана жертва, а як повноправний розвідник нашого підпільного кола.",
            "Squaring his shoulders with a fresh tangerine tucked in his coat for his nephew, Semyon Bubnov marched upstairs to hand over the baited sheet—no longer a cornered victim, but a trusted scout of our circle."
          )
        }
      ],
      next: "week_after_weekday"
    },

    chain_odessa_tbilisi_axis_b: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА II • МАНДАРИНИ ДЛЯ СВЕРДЛОВСЬКА Й БАРАКА",
        "INTERCONNECTED CHRONICLE II • TANGERINES FOR SVERDLOVSK & THE BARRACKS"
      ),
      bg: "boiler",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "klava", mood: L("Золотий баланс!", "Golden Ledger!"), emote: "🍊" },
            center: { char: "taras", mood: L("Посилка в дорозі", "Parcel Dispatched"), emote: "🎖️" },
            right: { char: "nino", mood: L("Тост за родину!", "Toast to Family!"), emote: "🍷" }
          },
          speaker: "klava",
          sfx: "stamp",
          text: L(
            "Три підписи — головного фізика, хіміка-ізотопника та старшини охорони — миттєво перетворили чотириста карбованців «ріпної недостачі» на зразкову економію державного металу, залишивши нам ще й шістнадцять талонів преміального резерву!",
            "Three crisp signatures—Chief Physicist, Isotope Chemist, and Guard Starshina—instantly transformed a four-hundred-ruble turnip deficit into an award-worthy savings of state boiler steel, netting sixteen bonus ration coupons to boot!"
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Поки Чумак пакував ранішній гостинець для Бубнової сестри у Свердловськ, Семен із просвітленим обличчям розносив запашні мандарини по бараку — і до півночі вся шарашка пахла південним сонцем.",
            "While Chumak strapped the dawn food parcel onto his dispatch motorcycle for Bubnov's sister in Sverdlovsk, a beaming Semyon slipped fragrant tangerines onto every bunk—filling the winter barracks with southern sunshine."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // 3. CALCUTTA — KYIV — KHARKIV LANTERN: TAGORE, TYCHYNA & GENA (15 BEATS)
    // =========================================================================
    chain_calcutta_kyiv_lantern: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА III • ТАГОР, ТИЧИНА І КОЛИСКОВА НАД ДНІПРОМ",
        "INTERCONNECTED CHRONICLE III • TAGORE, TYCHYNA & A DNIPRO LULLABY"
      ),
      bg: "barracks",
      music: "nich_misiachna",
      clearStage: true,
      note: ["slovo_renaissance", "druzhba_narodov_history"],
      lines: () => [
        {
          protagMood: L("Вечірнє тепло біля печі", "Evening Hearth Quiet"),
          stage: {
            left: { char: "rajesh", mood: L("Бенгальський зошит", "Bengali Verse Notebook"), emote: "☀️" },
            center: { char: "ostap", mood: L("Слово поетів", "Poet's Ear"), emote: "📜" },
            right: { char: "sofiya", mood: L("Лагідне світло", "Warm Lantern Glow"), emote: "🕯️" }
          },
          text: L(
            "Ранній зимовий вітер сік замерзлі шибки барака сухою крижаною крупою, так що підсліпуваті лампочки під стелею ледь жевріли мідними нитками. Зате в затишному закутку за високою кахляною піччю горів гасовий ліхтар, пахло сушеною корицею й теплим вовняним сукном.",
            "Early winter gales lashed the frosted barracks panes with dry ice pellets until the overhead bulbs dimmed to dull copper threads. Yet back in the sheltered alcove behind the tall brick dormitory stove, an amber kerosene lantern glowed amid the warm scent of cinnamon bark and drying wool."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Двометровий доктор Раджеш Чаттерджі сидів по-турецьки на складеній ковдрі з чорнильним пером і кишеньковим калькуттським виданням «Ґітанджалі» Рабіндраната Тагора, разом із професором Остапом і Софією переводячи бенгальські рядки напряму українською мовою — без жодних цензурованих московських підрядників.",
            "Six-foot-three Dr. Rajesh Chatterjee sat cross-legged on a folded blanket with fountain pen and a pocket Calcutta edition of Rabindranath Tagore's *Gitanjali*, working directly alongside Prof. Ostap and Sofiya to translate the Bengali verses straight into living Ukrainian—bypassing censored Moscow intermediaries."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Спочатку Раджеш тихо проспівав співучий оригінал — *«Чітто джетха бхойшуньйо, уччо джетха шір...»* — а тоді підвів сяючі темні очі й дбайливо, трохи м'яко вимовляючи українське «р», прочитав свіжий переклад: **«Там, де розум не знає страху і високо піднесене чоло; де знання вільне, а світ не розбитий на тісні клітки вузькими мурами...»**",
            "First Rajesh chanted the flowing Bengali cadence under his breath—*'Chitto jetha bhoyshunyo, uchcho jetha shir...'*—then lifted his luminous dark eyes and read his fresh Ukrainian draft aloud with tender care: **'Where the mind is without fear and the head is held high; where knowledge is free; where the world has not been broken up into fragments by narrow domestic walls...'**"
          )
        },
        {
          speaker: "ostap",
          text: L(
            "Професор Остап заплющив очі, смакуючи кожен склад, і тихо мовив: «Ви навіть не уявляєте, яке диво щойно звершили, друже Раджешу. У двадцять дев'ятому році в нашому харківському будинку „Слово“ Василь Мисик і Микола Зеров мріяли саме про це — щоб Київ і Харків розмовляли зі Сходом і Європою напряму, як рівні з рівними, а не через дозволене начальством віконце».",
            "Prof. Ostap closed his eyes, savoring every syllable before speaking softly: \"You cannot imagine what a quiet miracle you just wrought, dear Rajesh. Back in twenty-nine inside Kharkiv's 'Slovo' House, Vasyl Mysyk and Mykola Zerov dreamed of this very thing—for Kyiv and Kharkiv to converse directly with the East and Europe as equals, never through an overseer's approved grate.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія зігріла долоні об бляшаний кухоль пряного чаю й відповіла молитві Тагора раннім Павлом Тичиною з «Сонячних кларнетів» — ще тим, вільним і кришталевим, доки страх не зламав поетові голос, — а за ним тихо проказала Лесине *Contra spem spero!*: **«Без надії таки сподіватись, / Жити хочу! Геть, думи сумні!»**",
            "Sofiya warmed her palms around a tin mug of spiced tea and answered Tagore's prayer with early Pavlo Tychyna from *Clarinets of the Sun*—still luminous and unbowed before terror forced state odes into his throat—followed softly by Lesya Ukrainka's *Contra spem spero!*: **'Against all hope I still shall hope, / I choose to live! Away, dark thoughts!'**"
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш аж подався вперед від захвату, торкаючись пером обох аркушів: «Погляньте, друзі! Ваша Леся Українка, яка сіє квіти на морозі, і наш Тагор під колоніальним небом Бенгалії співають одну й ту саму пісню через океани: свобода починається всередині нескореної голови задовго до того, як упаде брама!»",
            "Rajesh leaned forward in radiant wonder, touching his pen tip across both sheets: \"Look at these two pages side by side! Your Lesya Ukrainka sowing blossoms across frost-bound stone and our Tagore under colonial skies in Bengal are singing the exact same anthem across oceans: freedom begins inside an unbowed mind long before the prison gate falls!\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я підсів до теплої цегли печі, додавши спогад із київського скверу біля Червоного корпусу: «Академік Кравчук після найважчих лекцій з інтегральних рівнянь любив читати нам напам'ять Франків пролог до „Мойсея“. Він казав, що фізик без власної культури й сумління — то лише дуже дорогий арифмометр у чужих руках».",
            "Pulling up a low bench beside the warm stove bricks, I shared a memory from the chestnut garden outside Kyiv University's Red Building: \"After our hardest seminars on integral equations, Academician Kravchuk used to recite Ivan Franko's prologue to *Moses* from memory. He warned us that a physicist stripped of culture and conscience is merely an expensive adding machine in someone else's hands.\""
          )
        },
        {
          shake: true,
          stage: {
            left: { char: "gena", mood: L("Спійманий на гарячому!", "Caught Eavesdropping!"), emote: "😳" },
            center: { char: "ostap", mood: L("Лагідний погляд", "Gentle Glance"), emote: "🏮" },
            right: { char: "rajesh", mood: L("Привітна посмішка", "Welcoming Smile"), emote: "☕" }
          },
          text: L(
            "Зненацька в сутінках за чавунним ящиком для вугілля біля сушарки дзенькнула залізна кочерга! Остап трохи підняв ґніт ліхтаря — і вихопив із темряви двадцятитрирічного аспіранта Геннадія П'ятакова, який причаївся на краєчку дров'яної колоди з розкритим задачником на колінах і посинілими від холоду пальцями.",
            "Suddenly an iron poker clinked sharply in the dim shadow behind the coal scuttle! Ostap turned the lantern wick up half a notch—illuminating twenty-three-year-old Aspirant Gennady Pyatakov perched tensely on a firewood block with an open physics textbook across his knees and frost-reddened ink-stained fingers."
          )
        },
        {
          speaker: "gena",
          text: L(
            "Спійманий на підслуховуванні, Гена спалахнув буряковим рум'янцем аж до коренів русявого чуба й миттю виставив свою колючу аспірантську броню: «Я... я зовсім не слухав вашу сентиментальну лірику! Просто біля моїх нар протяг заморозив чорнильницю! Справжні фізики рахують перерізи розсіяння нейтронів, а не витрачають вечір на метафори дев'ятнадцятого століття!»",
            "Caught eavesdropping red-handed, Gena flushed crimson to the roots of his sandy hair and threw up his prickly graduate-student armor on instinct: \"I—I wasn't listening to your sentimental lyricism! A draft by my bunk froze my inkwell, that's all! Real physicists calculate neutron scattering cross-sections—we don't waste evening hours sighing over nineteenth-century metaphors!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Жоден із нас не посміявся з його наїжаченої пихи. Натомість Раджеш мовчки налив повний кухоль гарячого чаю з кардамоном та імбиром, поставив його на ослінчик біля самого Гени й лагідно зауважив: «До речі, Геннадію, мій калькуттський учитель Шатьєндранат Бозе — над чиєю квантовою статистикою ти бився весь ранок — між формулами перекладав вірші й чудово грав на смичковому есраджі».",
            "Not one of us mocked his bristling bluster. Instead, Rajesh quietly poured a full tin mug of steaming cardamom-ginger tea, set it within easy reach beside the coal scuttle without crowding him, and remarked mildly: \"Incidentally, Gennady, my Calcutta teacher Satyendra Nath Bose—whose quantum statistics you wrestled with all morning—translated poetry and played the bowed *esraj* between derivations.\""
          )
        },
        {
          music: "bukovyna_hearth",
          stage: {
            left: { char: "gena", mood: L("Завмер над зошитом", "Frozen Over Notebook"), emote: "🕯️" },
            center: { char: "sofiya", mood: L("Тиха колискова", "Soft Dnipro Lullaby"), emote: "🌸" },
            right: { char: "ostap", mood: L("Батьківське розуміння", "Fatherly Understanding"), emote: "📜" }
          },
          speaker: "sofiya",
          text: L(
            "Помітивши, як дрібно тремтять Генині зап'ястя у потертих манжетах, Софія навіть не стала з ним сперечатися — вона лише взяла спиці з вовняним клубком і ледь чутно, майже пошепки замугикала стару наддніпрянську колискову: *«Ой ходить сон коло вікон, а дрімота коло плота... Пливе туман понад Дніпром, спи, соколе, під крилом...»*",
            "Noticing how Gena's wrists trembled inside his frayed cuffs, Sofiya never argued a word—she simply picked up her knitting needles and began softly humming an old riverside lullaby from the banks above the middle Dnipro: *'Sleep walks gently past the pane, slumber drifts along the lane... River mist across the Dnipro wide, rest, young falcon, safe inside...'*"
          )
        },
        {
          text: L(
            "На другому куплеті Гена перестав вдавати, ніби переписує інтеграл. Графітовий кінчик його олівця з тихим хрускотом зламався об клітинчастий папір. Плечі хлопця напружилися, і три довгі секунди самовпевнений аспірант невідривно дивився в дошки підлоги, зціпивши щелепи так, щоб не затремтіло підборіддя.",
            "Halfway through the second verse, Gena stopped pretending to copy integrals. His pencil lead snapped against the graph paper with a tiny click. The boastful young aspirant went rigid, staring hard at the pine floorboards for three long seconds with his jaw clenched tight to keep his chin from trembling."
          )
        },
        {
          speaker: "gena",
          text: L(
            "Коли він заговорив, від гучної показної бравади не лишилося ні крихти — тільки хрипкий, зовсім юний шепіт: «Звідки... звідки ви знаєте саме цей другий куплет про пором і туман над водою? Мені його бабуся під Каневом співала, коли мама в нічну зміну на залізничному депо лишалася... А в Москві в гуртожитку я пів року перед дзеркалом вимову ламав, щоб ніхто не сміявся зі стипендіата з-під Черкас».",
            "When he finally spoke, every ounce of loud bravado had fallen away—leaving only a rough, bare whisper: \"Where... where did you learn that second verse about the ferry mist over the water? My grandmother near Kaniv sang me those exact words whenever Mama worked night shift at the rail depot... In my Moscow dorm I spent six months drilling my accent in a mirror so nobody would mock the scholarship kid from Cherkasy.\""
          )
        },
        {
          stage: {
            left: { char: "gena", mood: L("Уперше серед своїх", "Home Among Kin"), emote: "💗" },
            center: { char: "sofiya", mood: L("Тепла хустка на плечі", "Warm Shawl Shared"), emote: "🧣" },
            right: { char: "rajesh", mood: L("Сяюча братерська радість", "Radiant Brotherly Warmth"), emote: "☀️" }
          },
          speaker: "ostap",
          text: L(
            "За кахляною піччю запала тепла, цілюща тиша. Остап мовчки посунувся на широкій дубовій лаві, звільняючи місце біля самого ліхтаря; Софія лагідно накинула зігрітий вовняний плед Гені на плечі, а Раджеш вклав гарячий кухоль пряного чаю просто в його замерзлі, забруднені чорнилом долоні.",
            "Behind the tiled brick stove fell a deep, healing stillness. Without a word Ostap shifted over on the oak bench to clear the warmest spot right beside the lantern; Sofiya draped a heated wool blanket across Gena's shoulders, and Rajesh pressed the steaming mug of spiced tea gently into his ink-stained hands."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха гордість наставника", "Mentor's Quiet Pride"),
          text: L(
            "Гена більше не ховався за вугільним ящиком — він сидів у нашому колі, гріючи пальці об калькуттський чай, поки на столі під одним полум'ям лежали бенгальські літери Тагора й українські рядки Тичини. Дві великі річки — Хуглі й Дніпро — зійшлися цієї ночі біля однієї барачної печі, чекаючи мого слова.",
            "No longer hiding behind the coal scuttle, young Gena sat inside our circle warming his hands around Calcutta tea while Tagore's Bengali script and Tychyna's Ukrainian stanzas glowed side by side under one flame. Two great rivers—the Hooghly and the Dnipro—had met beside our barracks stove, awaiting my word."
          )
        }
      ],
      choicePrompt: () => L(
        "ДВІ РІЧКИ ПІД ОДНИМ ЛІХТАРЕМ — Як завершити цей тихий вечір біля печі?",
        "TWO RIVERS BENEATH ONE LANTERN — How Do You Seal Tonight's Fireside Circle?"
      ),
      choices: () => [
        {
          label: L(
            "📜 Попросити Гену записати з пам'яті бабусину канівську колискову поруч із українським перекладом Тагора",
            "📜 Invite Gena to Write Down His Grandmother's Kaniv Lullaby Beside Raj's Ukrainian *Gitanjali*"
          ),
          tag: L("Жива пам'ять • Самвидав", "Living Memory • Anthology"),
          effects: {
            affection: { rajesh: 8, gena: 8, sofiya: 6 },
            samizdat: 1,
            suspicion: -3,
            moral: 10,
            dignity: 8,
            noRivalry: true
          },
          next: "chain_calcutta_kyiv_lantern_a"
        },
        {
          label: L(
            "📐 Показати Гені й Раджешу на звороті зошита, як квантова симетрія Бозе перегукується з київськими поліномами Кравчука",
            "📐 Show Gena & Rajesh How Bose's Calcutta Quantum Symmetry Connects With Kravchuk's Kyiv Polynomials"
          ),
          tag: L("Калькутта — Київ • Прорив", "Calcutta — Kyiv • Physics"),
          effects: {
            affection: { gena: 9, rajesh: 8, sofiya: 5 },
            bimba: 7,
            dignity: 10,
            noRivalry: true
          },
          next: "chain_calcutta_kyiv_lantern_b"
        }
      ]
    },

    chain_calcutta_kyiv_lantern_a: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА III • ЗОШИТ ДВОХ БЕРЕГІВ",
        "INTERCONNECTED CHRONICLE III • NOTEBOOK OF TWO RIVERBANKS"
      ),
      bg: "barracks",
      music: "bukovyna_hearth",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "gena", mood: L("Пише від серця", "Writing From the Heart"), emote: "✏️" },
            center: { char: "rajesh", mood: L("Братня шана", "Brotherly Reverence"), emote: "☀️" },
            right: { char: "ostap", mood: L("Скарб для нащадків", "Treasure Preserved"), emote: "📕" }
          },
          speaker: "gena",
          text: L(
            "Уперше не соромлячись свого м'якого наддніпрянського голосу, Гена старанно вивів чорнильним пером Раджеша всі три куплети бабусиної канівської колискової на одному аркуші з молитвою Тагора про розум, що не знає страху.",
            "Unashamed of his soft middle-Dnipro cadence for the first time all winter, Gena carefully wrote out all three stanzas of his grandmother's Kaniv lullaby with Rajesh's fountain pen on the very sheet holding Tagore's prayer for a fearless mind."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш дбайливо просушив чорнило біля кахлів і тихо пообіцяв юнакові: «Коли скінчиться війна, Геннадію, цю пісню з-під Канева почують і на березі Хуглі в Калькутті — слово честі!»",
            "Rajesh dried the fresh ink gently beside the warm stove tiles and promised softly: \"Once this war ends, Gennady, your grandmother's song from Kaniv will be sung along the banks of the Hooghly in Calcutta—upon my honor!\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    chain_calcutta_kyiv_lantern_b: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА III • СИМЕТРІЯ БОЗЕ І КРАВЧУКА",
        "INTERCONNECTED CHRONICLE III • SYMMETRY OF BOSE & KRAVCHUK"
      ),
      bg: "barracks",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "rajesh", mood: L("Квантове натхнення!", "Quantum Delight!"), emote: "✨" },
            center: { char: "gena", mood: L("Справжнє прозріння!", "Genuine Epiphany!"), emote: "📐" },
            right: { char: "sofiya", mood: L("Лагідна посмішка", "Tender Smile"), emote: "☕" }
          },
          speaker: "bolbochan",
          sfx: "geiger",
          text: L(
            "За п'ятнадцять хвилин на звороті Гениного зошита ми вивели елегантний місток між розподілом Бозе з Калькутти й дискретними вагами Кравчука з Києва — і очі молодого аспіранта спалахнули тим чистим вогнем, задля якого й існує наука!",
            "In fifteen luminous minutes on the back leaf of Gena's notebook, we bridged Bose's Calcutta occupation distribution directly to Kravchuk's discrete Kyiv weights—and the young aspirant's eyes lit with the pure fire for which science exists!"
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Виходить, Петре Миколайовичу, щоб робити велику фізику, не треба відрікатися від того, звідки ти родом...» — тихо сказав Гена, притискаючи списаний зошит до грудей, мов найдорожчий оберіг.",
            "\"So to do first-rate physics, Petro Mykolaiovych, a man never had to erase where he came from after all...\" Gena murmured, holding the filled notebook to his chest like a talisman."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // 4. BLIZZARD CABLE TRUCE (-38°C URAL WHITEOUT • 14 BEATS + 2 OUTCOMES)
    // =========================================================================
    chain_blizzard_cable_truce: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА IV • КАБЕЛЬ КРІЗЬ БУРАН (-38°C)",
        "INTERCONNECTED CHRONICLE IV • CABLE THROUGH THE -38°C WHITEOUT"
      ),
      bg: "monastery_winter",
      music: "crisis",
      clearStage: true,
      lines: () => [
        {
          flash: true,
          shake: true,
          protagMood: L("Аварійний вихід у буран", "Into the -38°C Gale"),
          text: L(
            "О двадцять другій сорок лютий уральський буран ударив у мури Свято-Миколаївського монастиря, мов артилерійський залп. Стовпчик спиртового термометра впав до мінус тридцяти восьми — і раптом сліпучий синій спалах за дзвіницею обірвав головний броньований електрокабель на північній опорі!",
            "At 22:40 a ferocious Ural *buran* slammed into St. Nicholas Monastery like an artillery salvo. The alcohol thermometer plunged to minus thirty-eight Celsius—and with a blinding cobalt arc behind the bell tower, ice-laden gales snapped the main armored power feeder atop the north pylon!"
          )
        },
        {
          text: L(
            "Тієї ж секунди згасло світло й зупинилися циркуляційні насоси по обидва боки колючого дроту: і в нашому в'язничному бараці, і в лазареті 312-го батальйону, де троє обморожених молодих вартових лежали з тяжким запаленням легень. При мінус тридцяти восьми сорок хвилин без струму означали розірвані труби й смерть.",
            "In the same heartbeat every bulb and heating pump died on both sides of the barbed wire: inside our prisoner dormitory AND across the 312th Guard Battalion infirmary, where three frostbitten teenage sentries lay fighting pneumonia. At -38°C, forty minutes dead meant burst mains and lost lives."
          )
        },
        {
          stage: {
            left: { char: "valeria", mood: L("У темній шинелі в буран!", "Dark Greatcoat in the Gale!"), emote: "❄️" },
            right: { char: "darya", mood: L("Шістдесят кіло міді на плечі!", "60kg Cable Spool on Shoulder!"), emote: "💪" }
          },
          speaker: "valeria",
          text: L(
            "Схопивши монтерські кліщі, муфту й штормовий ліхтар, я вибіг на завіяне подвір'я — і ледь не зіткнувся з **майором Валерією Вороновою**. У темній чорно-сірій офіцерській шинелі НКВС та шапці-вушанці вона не відсиджувалася в кабінеті, а сама командувала аварійною групою проти крижаного вітру: «Болбочан! Обрив на зовнішньому контрфорсі між периметром і постом № 3!»",
            "Grabbing insulated lineman's pliers, a crimp sleeve, and a storm lantern, I charged out into the howling courtyard—nearly colliding with **Major Valeria Voronova**. Wrapped in her dark charcoal-black NKVD officer greatcoat and fur ushanka rather than waiting behind a desk, she shouted clear into the gale: \"Bolbochan! Break's halfway up the outer buttress between the wire perimeter and Post № 3!\""
          )
        },
        {
          stage: {
            left: { char: "taras", mood: L("Страхувальний канат!", "Lifeline Ropes Ready!"), emote: "🎖️" },
            center: { char: "valeria", mood: L("Без страху перед хугою", "Unflinching in Whiteout"), emote: "🕯️" },
            right: { char: "darya", mood: L("Сталінградська міць", "Stalingrad Grit"), emote: "💪" }
          },
          speaker: "darya",
          text: L(
            "Крізь білу стіну хуртовини до нас уже пробивалися **сержантка Дар'я Громова**, несучи на одному широкому плечі шістдесятикілограмову котушку мідного кабелю, мов в'язку соломи, та **старшина Тарас Чумак**, обв'язаний конопляним штормовим канатом: «Тримайтеся за линву, бо за насипом яр — знесе вітром, і до весни не знайдемо!»",
            "Out of the swirling white wall plowed **Sergeant Darya Gromova**, lugging a sixty-kilogram drum of armored copper cable on one broad shoulder like a sheaf of straw, alongside **Starshina Taras Chumak** roped with thick hemp lifelines: \"Clip onto my guide-rope, all of you—one slip past the embankment drops straight into the gorge!\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Діставшись обледенілого кам'яного контрфорса на самій межі колючого дроту, я підсвітив розірвані жили високовольтного фідера й стиснув зуби: штатної короткої гільзи замало — крига видерла пів метра міді, а двері казенного інтендантського складу завалило двометровим заметом! Потрібна флотська паяльна лампа й товстостінна з'єднувальна муфта!",
            "Reaching the ice-sheathed stone buttress right along the barbed-wire divide, I held the storm lantern to the shredded high-voltage cores and swore softly: a standard short splice couldn't span a half-meter ice tear, and the official depot doors lay buried behind a two-meter drift! We needed a windproof blowtorch and a heavy brass junction coupler—immediately!"
          )
        },
        {
          stage: {
            left: { char: "valeria", mood: L("Побачила контрабанду!", "Spots Contraband Gear!"), emote: "❗" },
            center: { char: "klava", mood: L("Рятівний тайник Одеси!", "Odesa Smuggler Rescue!"), emote: "🔥" },
            right: { char: "taras", mood: L("Схвальний кивок", "Grim Approval"), emote: "🎖️" }
          },
          speaker: "klava",
          text: L(
            "Тієї ж миті під південною аркою галереї з гуркотом відчинилася потайна підвальна ляда — і зі снігової круговерті випірнула **Клавдія Зайцева** в кожушку й хустці до самих вій, тягнучи розжарену флотську бензинову лампу та новеньку ленд-лізівську мідну муфту просто зі свого контрабандного сховку!",
            "That very instant a concealed cellar trapdoor banged open beneath the south cloister arch—and out through the driving snow scrambled **Klavdiya Zaitseva** in a sheepskin coat with a wool scarf tied across her nose, hauling a roaring naval blowtorch and a gleaming Lend-Lease copper junction sleeve straight from her contraband cache!"
          )
        },
        {
          text: L(
            "На одну дзвінку секунду в промені штормового ліхтаря перетнулися погляди майора держбезпеки Валерії Воронової та в'язня-контрабандистки Клави Зайцевої — над абсолютно необлікованим американським обладнанням, за яке в інший день світив карцер і протокол допиту.",
            "For one razor-tense heartbeat across the storm-lantern beam, State Security Major Valeria Voronova and prisoner-smuggler Klava Zaitseva locked eyes over a piece of unmistakably unlogged American hardware—enough on any ordinary Tuesday for solitary confinement and an interrogation protocol."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Валерія навіть не глянула на свисток чи планшет. Вона мовчки стягнула зовнішню чорну шкіряну крагу, обома руками вхопилася за крижану сталеву розтяжку поруч із Клавою, притискаючи драбину до каменю проти сімдесятикілометрового шквалу, і крикнула крізь вітер: «Тримай полум'я рівно, Зайцева! У моєму журналі ця муфта стоїть на цій стіні з сорок першого року!»",
            "Valeria never glanced toward her whistle or clipboard. Instead she tore off her outer black leather gauntlet, seized the freezing steel guy-wire right beside Klava to anchor the ladder against a seventy-kilometer gust, and shouted over the wind: \"Hold that torch flame steady, Zaitseva! In my logbook that coupler was installed in forty-one and never left the wall!\""
          )
        },
        {
          speaker: "klava",
          text: L(
            "«Слухаюсь, товаришу майоре! Найкраща бухгалтерія цієї зими!» — Клава блиснула очима з-під засніжених вій і затулила синій язик паяльної лампи полами власного кожушка, поки я піднявся на два щаблі над прірвою, зачищаючи й запресовуючи обмерзлі мідні жили задубілими до крові пальцями.",
            "\"Aye-aye, Comrade Major! Finest accounting I've heard all winter!\" Klava flashed a fierce grin behind frost-rimmed lashes and shielded the roaring blue torch flame with her own sheepskin coat while I climbed two iced rungs above the drop, stripping and crimping the frozen copper cores with numb, bleeding knuckles."
          )
        },
        {
          shake: true,
          stage: {
            left: { char: "darya", mood: L("Тримає з усієї сили!", "Titanic Stalingrad Hold!"), emote: "💪" },
            center: { char: "valeria", mood: L("Пліч-о-пліч у заметі!", "Bracing the Rungs!"), emote: "❄️" },
            right: { char: "taras", mood: L("Не пустимо!", "Hold the Line!"), emote: "🎖️" }
          },
          text: L(
            "Раптовий боковий удар бурану зламав дерев'яну підпірку й рвонув важкий обледенілий кабель назад у яр, ледь не скинувши драбину разом зі мною! Дар'я вросла валянками в кригу, мов сталінградський бетон, мертвою хваткою втримавши барабан кабелю; Чумак навалився своїм пораненим плечем поруч із нею, а Валерія й Клава чотирма руками втримали нижні стояки!",
            "A vicious crosswind shattered the timber brace and yanked the heavy ice-crusted feeder cable backward toward the ravine, nearly tearing the ladder out from under me! Darya planted both felt boots like Stalingrad concrete, locking her arms around the cable drum while Chumak threw his scarred shoulder beside hers and Valeria and Klava braced the lower rails with all four hands!"
          )
        },
        {
          flash: "rgba(255, 214, 102, 0.82)",
          music: "cossack",
          sfx: "geiger",
          speaker: "taras",
          text: L(
            "Майор НКВС, червоноармійський старшина, сержантка охорони, одеська арештантка й київський фізик злилися в один живий ланцюг посеред крижаної ночі! Останній латунний болт сів до упору, я махнув ліхтарем — Чумак увімкнув головний рубильник, і тепле бурштинове світло одночасно залило вікна батальйонного лазарету й нашого барака!",
            "NKVD Major, Red Army Starshina, guard sergeant, Odesa inmate, and Kyiv physicist held fast as one unbroken human chain against the arctic night! My final brass clamp bit home, I swung the lantern—Chumak threw the master knife-switch, and warm amber light flooded both the 312th infirmary panes and our prisoner barracks at once!"
          )
        },
        {
          bg: "courtyard",
          music: "tender",
          stage: {
            left: { char: "valeria", mood: L("Змерзлі пальці", "Shivering Hands"), emote: "☕" },
            center: { char: "taras", mood: L("Один кухоль на всіх", "One Cup for All"), emote: "🎖️" },
            right: { char: "klava", mood: L("Тиха повага", "Unspoken Respect"), emote: "🧣" }
          },
          speaker: "taras",
          text: L(
            "Сховавшись від скаженого вітру під низьким кам'яним склепінням воріт, щоб перевести дух, Чумак відкоркував солдатську флягу з гарячим липовим чаєм на темному гречаному меду — і пустив **один** бляшаний кухоль по колу без чинів і номерів: від Дар'ї до Клави, від Клави просто в руки майорові Валерії, а від неї — мені.",
            "Ducking beneath the leeward stone gatehouse arch to catch our breath out of the gale, Chumak uncorked a field canteen of scalding linden tea laced with dark buckwheat honey—and passed **one** tin cup around the circle without rank or prisoner number: Darya to Klava, Klava straight to Major Valeria, and Valeria to me."
          )
        },
        {
          stage: {
            left: { char: "valeria", mood: L("Ніяковий рум'янець", "Faint Warm Blush"), emote: "😳" },
            center: { char: "darya", mood: L("Щира гордість", "Warm Soldier's Grin"), emote: "✨" },
            right: { char: "klava", mood: L("Дарує теплі рукавиці", "Sharing Wool Mittens"), emote: "🧤" }
          },
          speaker: "klava",
          text: L(
            "Пальці Валерії дрібно тремтіли після крижаного сталевого троса. Клава мовчки дістала з глибокої кишені кожушка запасну пару грубих в'язаних рукавиць із овечої вовни й простягнула майорові: «Одягніть, товаришу майоре. Бо якщо відморозите пальці, хто ж на мене суворі догани писатиме?»",
            "Valeria's bruised fingers trembled uncontrollably from gripping the sub-zero steel guy-wire. Without fanfare Klava pulled a spare pair of thick sheep's-wool mittens from her deep smuggler pocket and held them out: \"Put these on, Comrade Major. If you frostbite your fingers tonight, who's going to write stern reprimands about me tomorrow?\""
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Валерія секунду дивилася на вовняні рукавиці в руках своєї одвічної опонентки, ледь помітно порожевіла в світлі ліхтаря й мовчки натягнула їх — уперше за всю зиму не пригрозивши нікому Сибіром, — а тоді перевела теплий, стомлений погляд на мене.",
            "Valeria stared for a heartbeat at the wool mittens offered by her ideological opposite, flushed faintly pink in the lantern glow, and pulled them over her aching hands without a single threat of Arctic exile—before turning her tired, softened gaze toward me."
          )
        }
      ],
      choicePrompt: () => L(
        "ПЕРЕМИР'Я ПІСЛЯ БУРАНУ — Як скріпити цю нічну солідарність під аркою?",
        "TRUCE AFTER THE WHITEOUT — How Do You Seal Tonight's Solidarity Under the Arch?"
      ),
      choices: () => [
        {
          label: L(
            "🧣 Перев'язати подряпані тросом долоні Валерії й Дар'ї та подякувати Клаві й Чумаку за врятовані життя",
            "🧣 Bandage Valeria's & Darya's Cable-Burned Hands and Thank Klava & Chumak for Saving Both Wards"
          ),
          tag: L("Турбота і довіра • Лазарет", "Care & Trust • Infirmary"),
          effects: {
            affection: { valeria: 8, darya: 8, klava: 8 },
            battalion: 10,
            suspicion: -8,
            dignity: 8,
            noRivalry: true
          },
          next: "chain_blizzard_cable_truce_a"
        },
        {
          label: L(
            "🔥 Укласти негласний «Штормовий протокол» між Валерією, Клавою й Чумаком — залишити аварійний тайник недоторканним",
            "🔥 Propose an Unwritten 'Storm Protocol' Keeping Klava & Chumak's Emergency Cache Off Inspection Lists"
          ),
          tag: L("Штормовий пакт • Солідарність", "Storm Pact • Solidarity"),
          effects: {
            affection: { klava: 9, valeria: 8, darya: 7 },
            bimba: 6,
            battalion: 12,
            suspicion: -5,
            moral: 8,
            noRivalry: true
          },
          next: "chain_blizzard_cable_truce_b"
        }
      ]
    },

    chain_blizzard_cable_truce_a: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА IV • ОДИН БИНТ І ОДИН ЧАЙ",
        "INTERCONNECTED CHRONICLE IV • ONE BANDAGE & ONE CANTEEN"
      ),
      bg: "courtyard",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "valeria", mood: L("Вдячне мовчання", "Quiet Gratitude"), emote: "💗" },
            center: { char: "darya", mood: L("Сором'язлива посмішка", "Bashful Warmth"), emote: "😳" },
            right: { char: "klava", mood: L("Теплий погляд", "Warm Solidarity"), emote: "✨" }
          },
          speaker: "bolbochan",
          text: L(
            "Розділивши чистий індивідуальний пакет із польової сумки Чумака, я обережно перев'язав обідрані крижаним тросом долоні Дар'ї та Валерії, поки Клава підігрівала їм ще по ковтку медового чаю над згасаючим пальником.",
            "Splitting a clean field dressing from Chumak's pouch, I gently bound Darya's and Valeria's cable-burned palms while Klava warmed a final swallow of honeyed linden tea over the cooling torch nozzle."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Кутаючись у темну шинель і ховаючи руки в Клавині вовняні рукавиці, Валерія тихо кивнула всім чотирьом: «Ідіть грітися, товариші... У рапорті черговому по округу я напишу, що особовий склад діяв бездоганно».",
            "Pulling her dark greatcoat close with her hands tucked inside Klava's wool mittens, Valeria nodded quietly to all four of us: \"Get inside to a warm stove, comrades... My district report will state that every soul on duty acted beyond reproach.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    chain_blizzard_cable_truce_b: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА IV • НЕПИСАНИЙ ШТОРМОВИЙ ПРОТОКОЛ",
        "INTERCONNECTED CHRONICLE IV • THE UNWRITTEN STORM PROTOCOL"
      ),
      bg: "courtyard",
      music: "cossack",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "klava", mood: L("Чесний союз!", "Honest Pact!"), emote: "😉" },
            center: { char: "valeria", mood: L("Офіцерське слово", "Officer's Word"), emote: "📋" },
            right: { char: "taras", mood: L("Міцний тил!", "Iron Rearguard!"), emote: "🎖️" }
          },
          speaker: "valeria",
          text: L(
            "Валерія подивилася на залізну ляду під південною аркою й сухо, але з ледь помітною теплою іскоркою в очах промовила: «Ключ від аварійного люка № 4 залишається на спільному пості старшини Чумака й завгоспа Зайцевої. Планових обшуків під цією аркою до весни не передбачено».",
            "Valeria glanced at the iron trapdoor beneath the south cloister arch and spoke briskly, though a faint warm spark danced in her eyes: \"Key № 4 to the emergency conduit remains under joint custody of Starshina Chumak and Quartermaster Zaitseva. No routine searches are scheduled beneath this arch before spring.\""
          )
        },
        {
          speaker: "darya",
          text: L(
            "Дар'я легко підхопила порожній барабан кабелю під пахву, широко всміхаючись Клаві й Чумакові: «Ну от! Коли свої тримаються купи — жоден тридцятивосьмиградусний мороз нам зуби не виб'є!»",
            "Darya hoisted the empty cable drum effortlessly under one arm, grinning from ear to ear at Klava and Chumak: \"There now! When our people pull on the same rope, not even minus thirty-eight stands a chance against us!\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // 5. MEN'S MIDNIGHT CHALKBOARD VIGIL (15 BEATS + 2 OUTCOMES)
    // =========================================================================
    chain_mens_chalkboard_vigil: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА V • ОПІВНІЧНА ВАРТА БІЛЯ КРЕЙДЯНОЇ ДОШКИ",
        "INTERCONNECTED CHRONICLE V • MIDNIGHT VIGIL AT THE CHALKBOARD"
      ),
      bg: "lab",
      music: "lab",
      clearStage: true,
      note: "sharashka_system",
      lines: () => [
        {
          item: "ribs",
          protagMood: L("Нічне чоловіче коло", "Midnight Watch"),
          stage: {
            left: { char: "lev", mood: L("Нічний семінар", "Midnight Seminar"), emote: "📐" },
            center: { char: "rajesh", mood: L("Пряний чай о першій ночі", "1 AM Spiced Chai"), emote: "☕" },
            right: { char: "bubnov", mood: L("Черговий по огірках!", "Pickle Quartermaster!"), emote: "🥒" }
          },
          text: L(
            "Була перша година п'ятнадцять хвилин по півночі у високій монастирській наві «Бімби-1». Блакитне черенковське сяйво м'яко колихалося під кам'яними склепіннями, сухий січневий сніг шелестів у вузькі вітражі, а п'ятеро чоловіків несли тиху нічну варту біля шестиметрової грифельної дошки.",
            "It was quarter past one in the morning inside Bimba-1's vaulted nave. Soft cyan Cherenkov light rippled lazily across the stone ribs overhead, dry January snow brushed the high lancet panes, and five men kept quiet midnight vigil before the six-meter slate chalkboard."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "На лабораторному табуреті, перетвореному на імпровізований нічний стіл, парував мідний чайник доктора Раджеша з густим гвоздично-кардамоновим масала-чаєм, а поруч красувалася літрова банка фірмових хрустких малосольних огірків Семена Бубнова із часником та скоринками житнього хліба: «Підкріплюйтеся, товариші мислителі! Без правильного розсолу жоден інтеграл до ранку не вистоїть!»",
            "Atop a laboratory stool drafted into service as a midnight table steamed Dr. Rajesh's battered brass kettle of clove-cardamom masala chai right beside Semyon Bubnov's prized jar of crisp garlic-dill pickles and dark rye crusts: \"Keep your strength up, comrade thinkers! Without proper brine no integral survives past two in the morning!\""
          )
        },
        {
          stage: {
            left: { char: "gena", mood: L("Спантеличений розрахунком", "Puzzled by Derivation"), emote: "✏️" },
            center: { char: "lev", mood: L("Сумна впізнаваність", "Somber Recognition"), emote: "🕯️" },
            right: { char: "rajesh", mood: L("Уважна тиша", "Quiet Attention"), emote: "☕" }
          },
          speaker: "gena",
          text: L(
            "Аспірант Гена стояв на дерев'яній приступці біля верхнього краю дошки зі шматком крейди в руці, втретє звіряючи граничну умову резонансного поглинання за казенною московською монографією 1939 року в золотому тисненні. Раптом хлопець насупився: «Професоре Бергере... Петре Миколайовичу... я чогось не розумію. У знаменитій теоремі академіка Крутова на сторінці сорок вісім пропущено чотири проміжні переходи — наче автор сам не знав, чому цей ряд збігається!»",
            "Aspirant Gena stood on a wooden step-stool near the top of the slate chalk in hand, triple-checking a resonance-capture boundary condition against a gold-embossed 1939 Moscow Academy monograph. Suddenly he frowned: \"Prof. Berger... Petro Mykolaiovych... something makes no sense here. On page forty-eight of Academician Krutov's famous theorem, four intermediate steps are skipped clean over—as if the author himself didn't understand why the series converges!\""
          )
        },
        {
          music: "noir",
          speaker: "lev",
          text: L(
            "Лев Соломонович повільно зняв окуляри в тонкій дротяній оправі й довго протирав скельця краєм рукава. Коли старий професор заговорив, його лагідний голос звучав кришталево тихо: «Тому що Аркадій Крутов і справді не знав, як він збігається, Геночко. Ті чотири рядки були записані скороченим олівцевим шифром на полях зеленого зошита, який йому не належав».",
            "Lev Solomonovych slowly removed his thin wire-rimmed spectacles and polished the lenses against his cuff. When the elder mentor spoke, his gentle voice carried crystal stillness: \"Because Arkady Krutov truly did not know why it converged, dear Gena. Those four missing steps were jotted in pencil shorthand along the margin of a green cloth notebook that never belonged to him.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Ми всі четверо завмерли біля дошки, а Бергер тихо вів далі: «У листопаді тридцять восьмого, одразу після арештів у харківському УФТІ та розгрому нашого теоретичного семінару, Крутов увійшов до комісії з опису „конфіскованих паперів ворогів народу“. Двоє моїх молодих колег зникли в таборах, моє прізвище викреслили з академічного бюлетеня — а через пів року їхній зелений зошит вийшов друком під одноосібним прізвищем Крутова. Без тих чотирьох скорочених рядків, яких він не зумів розшифрувати».",
            "All four of us fell still around the chalkboard as Berger continued without rancor yet with piercing clarity: \"In November thirty-eight, right after the Kharkiv UFTI arrests and the purge of our theoretical seminar, Krutov sat on the commission inventorying 'confiscated papers of enemies of the people.' Two young colleagues vanished into camps, my own name was struck off the Academy ballot—and six months later their green notebook appeared in print under Krutov's sole signature, minus the four shorthand lines he couldn't decipher.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Непохитна пам'ять", "Unbroken Witness"),
          text: L(
            "Я поклав тверду долоню на плече свого сивого вчителя: «Те саме я бачив у Києві восени тридцять восьмого, Леве Соломоновичу. Ті, хто вчора запобігливо кланявся академікові Кравчуку в коридорі Інституту математики, наступного ранку після його арешту квапливо вирізали бритвою його ім'я зі своїх бібліографій — тоді як сам Кравчук на допитах не підписав жодного кривого слова проти колег».",
            "I laid a steady hand upon my elder mentor's shoulder: \"I witnessed the exact twin of it in Kyiv in autumn thirty-eight, Lev Solomonovych. Men who had bowed obsequiously to Academician Kravchuk in the Mathematics Institute corridor took razor blades the morning after his arrest to slice his name out of their bibliographies—while Kravchuk himself refused under interrogation to sign one false syllable against a colleague.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена повільно спустився зі сходинки й дивився на роззолочену обкладинку монографії Крутова так, наче перед ним лежав шматок отруєного свинцю. Усю осінь юнак марив академічними званнями, лауреатськими значками й власним прізвищем на московських палітурках — і цієї ночі вперше побачив на власні очі, якою ціною купують крадені лаври.",
            "Gena climbed slowly down off the step-stool, staring at Krutov's gold-stamped monograph on the bench as though it were poisoned slag. All autumn the boy had dreamed aloud of Academy titles, laureate badges, and seeing his name embossed on Moscow covers—and tonight at 1:30 AM he saw the true price of stolen laurels."
          )
        },
        {
          music: "tender",
          stage: {
            left: { char: "rajesh", mood: L("Тиха мужність Калькутти", "Quiet Calcutta Courage"), emote: "☀️" },
            center: { char: "gena", mood: L("Глибоке переосмислення", "Deep Reckoning"), emote: "🕯️" },
            right: { char: "lev", mood: L("Батьківський погляд", "Fatherly Gaze"), emote: "📐" }
          },
          speaker: "rajesh",
          text: L(
            "Доктор Раджеш неквапно підлив гарячого масала-чаю в наші гранчасті склянки й тихо поділився власною північною розповіддю: «Коли я їхав із Калькутти до Москви за стипендією „дружби народів“, Геннадію, я вірив, що їду у храм чистої квантової науки. А на третій місяць чемні інструктори покликали мене у зачинений вечірній кабінет Комінтерну — і запропонували блискавичну кар'єру, якщо я повезу до Бенгалії підпільні диверсійні інструкції та списки вербування».",
            "Dr. Rajesh refilled our faceted glasses with steaming masala chai and quietly shared his own midnight crossroads: \"When I sailed from Calcutta for Moscow on a 'Friendship of Peoples' fellowship, Gennady, I believed I was entering a temple of pure quantum science. Three months in, polite Comintern instructors invited me to a locked evening office—promising fast academic glory if I agreed to carry covert militant directives and sabotage manuals back to Bengal.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Високий бенгалець лагідно всміхнувся, дивлячись на блакитне світло реакторної зали: «Я глянув на ті глянцеві теки й згадав слова мого вчителя Бозе: фізика — це світло, покликане лікувати й просвітлювати людину, а не ніж у рукаві студента. Я сказав їм „ні“, сам попросився у найдальшу засніжену лабораторію на карті — і замість фальшивих орденів знайшов тут справжніх братів».",
            "Six-foot-three Raj smiled gently against the cyan glow of the isotope hall: \"I looked down at those glossy folders and remembered Prof. Bose telling me that physics is light meant to heal and illuminate humanity, never a knife hidden up a student's sleeve. So I told them no, volunteered for the coldest, farthest laboratory on their map—and instead of counterfeit medals, I found real brothers here in the snow.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена мовчки підняв новий білий брусок крейди, рішучою рискою перекреслив сфальшоване наближення Крутова й власним чітким почерком відновив на дошці всі чотири пропущені рядки чесного доведення — а в кутку дошки дбайливо підписав справжню дату: *«Харків — Ленінград, 1937»*.",
            "Without a word Gena picked up a fresh stick of white chalk, drew one decisive stroke across Krutov's fudged approximation, and derived all four missing intermediate steps across the slate in crisp, honest script—carefully crediting the corner margin: *'Kharkiv — Leningrad, 1937'*."
          )
        },
        {
          stage: {
            left: { char: "gena", mood: L("Клятва чесного вченого", "Oath of an Honest Scholar"), emote: "✨" },
            center: { char: "lev", mood: L("Пишається учнем", "Deep Mentor Pride"), emote: "📐" },
            right: { char: "rajesh", mood: L("Тепле рукостискання", "Warm Brotherhood"), emote: "☀️" }
          },
          speaker: "gena",
          text: L(
            "Обернувшись до нас чотирьох зі світлими очима й забрудненими крейдою долонями, Гена твердо промовив: «Якщо мені за все життя не дадуть жодного московського титулу — хай мого імені ніколи не буде на золотих обкладинках. Я ніколи не підпишу чужого рядка й не скривлю рівняння під наказ комісара. Даю слово перед цією дошкою».",
            "Turning back to the four of us with chalk-dusted palms and clear, steady eyes, Gena spoke quietly: \"If I never earn a single Moscow title in my life, let my name stay off every gold-stamped cover forever. I will never sign a stolen line or bend an equation to flatter a commissar. You have my word before this board.\""
          )
        },
        {
          stage: {
            left: { char: "bubnov", mood: L("Більше не тремтить", "No Longer Trembling"), emote: "🕯️" },
            center: { char: "lev", mood: L("Щира повага", "Genuine Respect"), emote: "📐" },
            right: { char: "gena", mood: L("Пліч-о-пліч", "Shoulder to Shoulder"), emote: "✨" }
          },
          speaker: "bubnov",
          text: L(
            "Біля табурета з огірками раптом стихло звичне цокотіння дерев'яної рахівниці. Лисий маленький Семен Бубнов повільно обвів поглядом чотирьох фізиків і важко ковтнув клубок у горлі: «Я, братці, ваших тензорних інтегралів від китайської грамоти не відрізню... Я простий комірник, який все життя ховав огірки в ящиках із вольтметрами й тремтів перед кожним ревізором».",
            "Over by the pickle jar, the nervous rattle of wooden abacus beads abruptly ceased. Bald little Semyon Bubnov looked slowly around at the four physicists and swallowed hard: \"Comrades, I couldn't tell your tensor integrals from Chinese calligraphy... My whole life I've been a small supply clerk hiding dill pickles inside voltmeter crates and trembling whenever an inspector cleared his throat.\""
          )
        },
        {
          music: "hymn",
          speaker: "bubnov",
          text: L(
            "Та раптом Семен вирівняв зім'ятий жилет із несподіваною тихою гідністю й поклав скибку житнього хліба з часниковим огірком перед Левом Соломоновичем: «Але дивлюся я на вас чотирьох цієї ночі... Коли налетять московські круки Крутова — Семен Бубнов не продасть жодної душі з цього залу. Навіть маленькому рахівникові раз на віку випадає щастя стояти поруч із порядними людьми».",
            "Then Semyon straightened his rumpled vest with sudden, quiet dignity and set a slice of dark rye topped with a crisp garlic pickle before Lev Solomonovych: \"Yet watching the four of you tonight... when Krutov and those Moscow vultures swoop down on this hall, Semyon Bubnov won't betray a single soul at this table. Even a little abacus clerk gets one chance in life to stand among decent men.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Лев Соломонович розчулено стиснув руку Бубнова обома долонями: «Дорогий ви мій Семене Івановичу... для совісті не існує ні кандидатських ступенів, ні академічних мантій. Перед зимовою бурею всі чесні чоловіки стоять в одному званні».",
            "Deeply moved, Lev Solomonovych clasped Bubnov's hand between both of his own: \"My dear Semyon Ivanovych... human conscience recognizes neither doctoral degrees nor academic robes. Before a winter storm, all honest men hold the exact same rank.\""
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Незламний учитель", "Unbowed Mentor"), emote: "☕" },
            center: { char: "rajesh", mood: L("Братський тост", "Brotherly Toast"), emote: "☀️" },
            right: { char: "bubnov", mood: L("Вірний побратим", "Steadfast Comrade"), emote: "🥒" }
          },
          speaker: "bolbochan",
          text: L(
            "П'ять гранчастих склянок із гарячим калькуттським масала-чаєм тихо дзенькнули одна об одну перед списаною крейдою дошкою «Бімби-1» — сивий єврейський професор, київський фізик, бенгальський квантовий стипендіат, змужнілий аспірант і відважний рахівник чекали мого заключного слова.",
            "Five faceted glasses of steaming Calcutta masala chai clinked softly before Bimba-1's chalk-filled slate—silver-bearded Jewish mentor, Kyiv chief physicist, Bengali quantum fellow, newly forged young aspirant, and brave bald accountant awaiting my closing word at half past one."
          )
        }
      ],
      choicePrompt: () => L(
        "ОПІВНІЧНЕ БРАТСТВО БІЛЯ ДОШКИ — Чим увінчати цю чоловічу варту?",
        "MIDNIGHT BROTHERHOOD AT THE BOARD — How Do You Crown Tonight's Vigil?"
      ),
      choices: () => [
        {
          label: L(
            "🕵️ Відновити повний рукопис украденої теореми 1938 року разом із Бергером, Раджешем і Геною, а Бубнову довірити сховок копії",
            "🕵️ Reconstruct the Stolen 1938 Proof With Berger, Rajesh & Gena—and Entrust Bubnov With Guarding Its Secret Copy"
          ),
          tag: L("Доказ плагіату • Слідство", "Plagiarism Proof • Clue"),
          effects: {
            affection: { rajesh: 8, gena: 9 },
            bimba: 7,
            moleClue: 1,
            dignity: 10,
            moral: 8,
            noRivalry: true
          },
          next: "chain_mens_chalkboard_vigil_a"
        },
        {
          label: L(
            "📐 Підготувати з Геною, Раджешем і Бергером математичну пастку на дошці, об яку зламає зуби будь-яка ревізія Крутова",
            "📐 Drill Gena, Rajesh & Berger on a Chalkboard Counter-Audit Trap That Will Shatter Krutov's Inspection"
          ),
          tag: L("Залізний захист • Наука", "Counter-Audit Shield • Lab"),
          effects: {
            affection: { gena: 8, rajesh: 8 },
            bimba: 9,
            suspicion: -6,
            dignity: 12,
            noRivalry: true
          },
          next: "chain_mens_chalkboard_vigil_b"
        }
      ]
    },

    chain_mens_chalkboard_vigil_a: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА V • ХРАНИТЕЛЬ ЗЕЛЕНОГО ЗОШИТА",
        "INTERCONNECTED CHRONICLE V • KEEPER OF THE GREEN NOTEBOOK"
      ),
      bg: "lab",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Відновлена справедливість", "Justice Restored"), emote: "📐" },
            center: { char: "bubnov", mood: L("Таємний архіваріус!", "Secret Vault Keeper!"), emote: "📋" },
            right: { char: "gena", mood: L("Чистий почерк", "Flawless Proof"), emote: "✏️" }
          },
          speaker: "bubnov",
          sfx: "stamp",
          text: L(
            "Ми переписали відновлену теорему зі справжніми іменами харківських авторів, а розчулений до глибини душі такою довірою Бубнов заховав подвійний аркуш під подвійне дно ящика з рахівницями — принагідно шепнувши мені номер підозрілого шифрового бланка зі свердловської пошти!",
            "We transcribed the restored 1938 derivation bearing its true Kharkiv authors' names, and deeply honored by our trust, Bubnov sealed the sheet beneath the false bottom of his abacus chest—whispering me a crucial cipher-voucher number he had spotted in the Sverdlovsk mailbag!"
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Допиваючи останній ковток гарячого масала-чаю під хрускіт часникового огірка, Раджеш обійняв за плечі й Гену, й Семена: «Тепер ця зала має не лише реактор, а й незламний хребет!»",
            "Finishing the last warm drop of masala chai beside a crisp garlic pickle, Rajesh threw one long arm around both Gena's and Semyon's shoulders: \"Now this hall possesses not merely a reactor, my brothers, but an unbreakable spine!\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    chain_mens_chalkboard_vigil_b: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА V • ШАХ І МАТ НА ГРИФЕЛЬНІЙ ДОШЦІ",
        "INTERCONNECTED CHRONICLE V • CHECKMATE ON SLATE"
      ),
      bg: "lab",
      music: "hymn",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "gena", mood: L("Блискучий захист!", "Razor-Sharp Defense!"), emote: "✨" },
            center: { char: "lev", mood: L("Гросмейстер фізики", "Physics Grandmaster"), emote: "📐" },
            right: { char: "rajesh", mood: L("Сонячна впевненість", "Radiant Confidence"), emote: "☀️" }
          },
          speaker: "bolbochan",
          sfx: "geiger",
          text: L(
            "До другої ночі ми вибудували бездоганний каскад перевірочних рівнянь: варто буде Крутову послатися на власну крадену монографію, як Гена й Раджеш при всій комісії попросять його вивести ті чотири пропущені рядки!",
            "By two in the morning we had forged an airtight cascade of verification equations: the instant Krutov cited his stolen monograph before any commission, Gena and Rajesh could politely invite him to derive those four missing lines at the board!"
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Бубнов із захватом потер руки, ховаючи порожню банку з-під огірків під полу пальта: «Ох і видовище буде, братці! За таку науку я вам щотижня найкращий кріп зі складу діставатиму!»",
            "Bubnov rubbed his hands in glee, tucking the empty pickle jar under his coat: \"What a spectacle that'll be, brothers! For physics like that, I'll smuggle you top-shelf crown dill every week till summer!\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // 6. THE SIX HEROINES' SAMOVAR PACT (15 BEATS + 2 OUTCOMES)
    // =========================================================================
    chain_six_heroines_samovar_pact: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА VI • ПАКТ ШЕСТИ ГЕРОЇНЬ БІЛЯ САМОВАРА",
        "INTERCONNECTED CHRONICLE VI • THE SIX HEROINES' SAMOVAR PACT"
      ),
      bg: "banya",
      music: "comedy",
      clearStage: true,
      lines: (st) => {
        const warmCount = ["valeria", "sofiya", "darya", "marta", "klava", "nino"].filter(
          (id) => ((st && st.affection && st.affection[id]) || 0) >= 35
        ).length;
        const bondNoteUk = warmCount >= 4
          ? "Кожна з шести вже не раз переконалася цієї зими, що може звірити мені таємницю без страху й оглядки"
          : "Навіть попри різні характери й посади, спільна зима непомітно зв'язала їх тепліше за будь-які інструкції";
        const bondNoteEn = warmCount >= 4
          ? "Every one of the six had already learned across this winter that she could trust our shared circle without fear"
          : "Even across starkly different temperaments and ranks, our shared winter had bound them warmer than any regulation";
        return [
          {
            item: "venik",
            protagMood: L("Терміновий виклик слюсаря", "Emergency Valve Call"),
            text: L(
              "О двадцять першій п'ятнадцять — у святая святих вечірнього жіночого чаювання після кедрової лазні, куди чоловічій половині «Об'єкта-404» зась під страхом розстрілу, — єфрейтор Мороз приніс мені записку: у зовнішньому теплому передбаннику заклинило паровий клапан великого тульського самовара, і той ось-ось рвоне окропом у стелю!",
              "At 21:15—smack in the middle of women's post-banya evening tea hour, strictly off-limits to every male soul in Object-404 on pain of summary execution—Corporal Moroz rushed me an urgent chit: out in the warm dressed cedar tea lounge, the big brass Tula samovar had jammed its steam relief valve and threatened to geyser boiling water across the ceiling!"
            )
          },
          {
            text: L(
              "Озброївшись розвідним ключем, шкіряною прокладкою та бездоганним буковинським тактом — тричі голосно постукавши й попередивши з засніженого ґанку! — я переступив поріг просторої чайної кімнати, де духмяний березовий лист змішувався з ароматом печених горіхів, сушених яблук і липового меду.",
              "Armed with a brass spanner, a spare leather washer, and impeccable Bukovynian discretion—knocking thrice and announcing my arrival loudly from the snowy porch!—I stepped into the cozy outer cedar tea lounge, where birch-leaf fragrance mingled with toasted walnuts, dried orchard apples, and linden honey."
            )
          },
          {
            stage: {
              left: { char: "klava", mood: L("Лукавий допит!", "Mischievous Cross-Exam!"), emote: "😉" },
              center: { char: "valeria", mood: L("Уся в рум'янці!", "Caught Off-Guard!"), emote: "☕" },
              right: { char: "sofiya", mood: L("Теплий вечірній затишок", "Cozy Tea Hostess"), emote: "🌸" }
            },
            text: L(
              "І на пів секунди закляк біля порога: за довгим сосновим столом під мереживним абажуром у теплих вовняних хустках, светрах і з рожевими після легкої пари щоками сиділи **ВСІ ШІСТЬ ГЕРОЇНЬ РАЗОМ** — майор Валерія Воронова (у застебнутому темному кітелі, але з м'якою пуховою шаллю поверх сріблясто-русої коси), Софія, Дар'я, Марта, Клава й Ніно!",
              "And froze for half a heartbeat on the mat: gathered around the long pine table beneath a lace lampshade in warm wool shawls, sweaters, and rosy post-steam cheeks sat **ALL SIX HEROINES AT ONCE**—Major Valeria Voronova (her dark charcoal tunic neatly buttoned, yet a soft down shawl draped over her silver-blonde braid), Sofiya, Darya, Marta, Klava, and Nino!"
            )
          },
          {
            speaker: "klava",
            text: L(
              "Ще гірше для артеріального тиску майора Воронової було те, що крізь свист самовара я несамохіть почув кінець фрази, яку Клава саме доводила подругам спиною до дверей: «...отже, вже ЧЕТВЕРО з нас помітили, що Болбочан поправляє вуса рівно на два міліметри, коли таємно задоволений, а товариш майор ДОСІ запевняє нас, ніби її вечірні чаювання з Петриком двічі на тиждень — це суто форма контррозвідки № 7-Б!»",
              "Worse still for Major Voronova's blood pressure, right over the whistling samovar spout I inadvertently caught the tail end of Klava's sentence before she spotted me in the doorway: \"...so that makes FOUR of us who've caught Bolbochan adjusting his mustache by two millimeters whenever he's secretly pleased, yet Comrade Major STILL claims her twice-weekly evening teas with Petryk are strictly Counter-Intelligence Form 7-B!\""
            )
          },
          {
            shake: true,
            stage: {
              left: { char: "klava", mood: L("Регоче від задоволення!", "Delighted Laughter!"), emote: "🎶" },
              center: { char: "valeria", mood: L("Пурпурова по самі вуха!", "Crimson to Her Ears!"), emote: "😳" },
              right: { char: "nino", mood: L("Прикриває рота долонькою!", "Giggling Behind Palm!"), emote: "🍷" }
            },
            speaker: "valeria",
            text: L(
              "Побачивши мене за два кроки від вируючого самовара з розвідним ключем у руці, Валерія спалахнула пурпуровим вогнем від комірця до кінчиків вух і ледь не перекинула свій срібний підсклянник: «Б-БОЛБОЧАН?! Хто пустив вас у жіночий передбанник?! Клапан — негайно полагодьте клапан і забудьте все, що чули, за п'ятдесят восьмою статтею!»",
              "Spotting me two paces from the whistling samovar spanner in hand, Valeria turned scarlet from collar to hairline and nearly capsized her silver podstakannik: \"B-BOLBOCHAN?! Who authorized you inside the women's tea lounge?! The valve—repair that valve this instant and strike everything you heard from memory under Article 58!\""
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Мармурова незворушність", "Carved-Marble Poise"),
            text: L(
              "Зберігаючи обличчя, витесане з буковинського мармуру, я за сорок секунд стравив надлишковий тиск, замінив шкіряну прокладку золотника й закрутив латунну гайку: «Суто акустична профілактика, товаришу майоре. При свисті тульської пари понад дев'яносто децибелів фізик за законами природи не чує нічого, крім рівняння Бернуллі».",
              "Maintaining a countenance carved from Bukovynian marble, I bled the excess steam pressure, seated the fresh leather washer, and tightened the brass cap in forty seconds flat: \"Purely acoustic maintenance, Comrade Major. Above ninety decibels of Tula steam whistle, a physicist hears nothing by natural law save Bernoulli's equation.\""
            )
          },
          {
            stage: {
              left: { char: "sofiya", mood: L("Наливає яблучний чай", "Pouring Orchard Tea"), emote: "☕" },
              center: { char: "nino", mood: L("Частує горіховою кадою!", "Serving Walnut Pastries!"), emote: "🥖" },
              right: { char: "marta", mood: L("Науковий звіт!", "Empirical Audit!"), emote: "⚡" }
            },
            speaker: "nino",
            text: L(
              "Маленька Ніно зайшлася дзвінким сміхом, присуваючи на край столу тарілку зі своїм медово-горіховим козинакі та листковою кадою, а Софія вже наливала мені паруючий настій із харківських сушених яблук і чебрецю: «Куди ж ви на двадцятип'ятиградусний мороз без гарячої чашки, Петрику? Майстер чесно заробив гостинець!»",
              "Four-foot-eleven Nino dissolved into musical giggles, sliding over a plate of her honey-walnut *gozinaki* and flaky *kada* pastries while Sofiya poured me a fragrant cup of Kharkiv dried-apple and thyme infusion: \"You can't step back into minus twenty-five without warming your hands first, Petro! The repairman earned his tea fairly!\""
            )
          },
          {
            speaker: "marta",
            text: L(
              "Марта поважно поправила круглі окуляри й помахала переді мною чайною ложечкою: «Між іншим, герр доктор, звіряючи наші робочі графіки за чаєм, ми виявили кричущу емпіричну аномалію! О двадцятій ви калібрували мій дросель, о двадцять другій куштували випічку Ніно, о півночі лагодили центрифугу Софії, а о шостій ранку вже страхували штангу Дар'ї — ви офіційно порушуєте закон збереження сну!»",
              "Marta adjusted her round spectacles with scientific gravity and wagged a teaspoon at me: \"Incidentally, Herr Doktor, while cross-referencing our shift logs over tea we uncovered a flagrant empirical anomaly! At 20:00 you calibrated my choke coil, at 22:00 you sampled Nino's oven test, at midnight you balanced Sofiya's centrifuge, and at 06:00 you spotted Darya's barbell—violating conservation of sleep!\""
            )
          },
          {
            stage: {
              left: { char: "darya", mood: L("Щира відкритість", "Earnest Soldier's Heart"), emote: "🕯️" },
              center: { char: "sofiya", mood: L("Мудра ніжність", "Gentle Wisdom"), emote: "🌸" },
              right: { char: "valeria", mood: L("Заспокоїлася й слухає", "Softened Composure"), emote: "☕" }
            },
            speaker: "darya",
            text: L(
              "Мускулиста Дар'я обережно поставила своє блюдце на скатертину й серйозно глянула на мене ясними очима: «Ви тільки не подумайте, Петре Миколайовичу, що ми тут зібралися ділити вас чи сваритися! Навпаки — за десять хвилин до того, як засвистів самовар, ми згадували січневі інтриги Крутова».",
              "Muscular Darya set her saucer down gently on the linen cloth and met my eyes with earnest candor: \"Don't go thinking we gathered here to squabble over you, Petro Mykolaiovych! Just the opposite—ten minutes before the samovar jammed, we were talking about what Krutov and Moscow's auditors tried pulling in January.\""
            )
          },
          {
            music: "bukovyna_hearth",
            speaker: "sofiya",
            text: L(
              `${bondNoteUk}. Софія обвела теплим поглядом усіх п'ятьох сусідок за столом: «Уся табірна й шарашкова система тримається на одному розрахунку, Петрику — що страх, заздрість і дрібне суперництво пересварять в'язнів з охороною, празьку гордість із харківською тишею, грузинську щедрість із військовим статутом».`,
              `${bondNoteEn}. Sofiya looked warmly around at all five women sharing the table: "The entire camp and sharashka machinery rests on one cynical wager, Petro—that fear, envy, and petty rivalry will pit prisoners against guards, Prague daring against Kharkiv patience, Georgian abundance against Red Army regulations."`
            )
          },
          {
            stage: {
              left: { char: "klava", mood: L("Пліч-о-пліч із майором", "Shoulder to Shoulder"), emote: "✨" },
              center: { char: "valeria", mood: L("Непохитна гідність", "Quiet Resolve"), emote: "🕯️" },
              right: { char: "nino", mood: L("Сестринський тост!", "Sisterly Pride!"), emote: "🍷" }
            },
            speaker: "klava",
            text: L(
              "Клава сперлася ліктем об сосновий стіл просто поруч із Валерією — і жодна з двох колишніх суперниць не відсунулася ні на міліметр: «Крутов був упевнений, що одеська контрабандистка й майор держбезпеки перегризуть одна одній горло за перший тиждень. А натомість кожна жінка за цим столом уже десять разів прикрила спину іншим».",
              "Klava rested her elbow on the scrubbed pine table right beside Valeria—and neither former rival shifted a millimeter away: \"Krutov bet his fur coat that an Odesa smuggler and a State Security Major would tear each other apart inside a week. Instead, every single woman at this table has covered the others' backs ten times over.\""
            )
          },
          {
            speaker: "nino",
            text: L(
              "Ніно сяюче цокнулася своєю глиняною піалою об емальований кухоль Дар'ї: «Даша потайки носить зайвий мішок борошна до моєї печі, я кладу гарячі булки з горіхами в кишеню її караульного кожуха, Софійка зашиває пропалені рукави Марті, а грубка товариша майора дивовижним чином спалює всі дрібні доноси до ранку!»",
              "Nino clinked her glazed clay cup brightly against Darya's red enamel mug: \"Dasha sneaks extra flour sacks beside my oven, I slip hot walnut rolls into her sentry coat before midnight watch, Sofiya mends Marta's scorched cuffs, and Comrade Major's stove mysteriously devours every petty informant slip before dawn!\""
            )
          },
          {
            speaker: "valeria",
            text: L(
              "Ще трохи рум'яна, але сповнена тієї тихої внутрішньої сили, якої ніколи не бачили московські кабінети, Валерія випросталася й поклала бліду долоню на край спільної лляної скатертини поруч із руками Софії та Клави: «Які б накази чи списки на етап не прийшли з Москви, коли скресне крига... цього столу ніхто не розіб'є. Ні трибунал, ні ревізія, ні академік Крутов».",
              "Still faintly rosy yet radiant with a quiet inner resolve no Moscow headquarters had ever witnessed, Valeria straightened and laid one pale hand on the shared linen tablecloth beside Sofiya's and Klava's: \"Whatever transfer lists or decrees arrive from Moscow when the river ice breaks... nobody divides this table. Not a tribunal, not an audit, and never Academician Krutov.\""
            )
          },
          {
            stage: {
              left: { char: "sofiya", mood: L("Шість чашок разом", "Six Cups United"), emote: "🌸" },
              center: { char: "valeria", mood: L("Пакт біля самовара", "Samovar Sisterhood Pact"), emote: "☕" },
              right: { char: "marta", mood: L("Нерозривна формула!", "Unbreakable Bond!"), emote: "✨" }
            },
            text: L(
              "Шість несхожих чашок — срібний підсклянник, порцелянова філіжанка з волошками, солдатський емальований кухоль, мірна мензурка, одеська гранчаста склянка й кахетинська піала — зійшлися в центрі столу над паруючим яблучним чаєм і горіховим печивом, скріплюючи **Пакт шести героїнь**, поки за вікном безсило кружляла завірюха.",
              "Six mismatched vessels—silver podstakannik, cornflower porcelain teacup, soldier's enamel mug, Pyrex lab beaker, Odesa faceted glass, and Kakhetian clay bowl—met dead-center over steaming dried-apple tea and walnut pastries, sealing the **Six Heroines' Samovar Pact** while winter snow swirled harmlessly outside."
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Тепла лицарська шана", "Warm Chivalrous Pride"),
            text: L(
              "Шість пар теплих, лукавих і відданих очей одночасно повернулися до мене — біля лагідно муркотливого, полагодженого самовара, — чекаючи мого слова перед тим, як я побажаю їхньому вечірньому колу доброї ночі.",
              "Six pairs of warm, teasing, steadfast eyes turned in unison back toward me beside the softly purring repaired samovar—inviting my answer to their pact before I bowed goodnight."
            )
          }
        ];
      },
      choicePrompt: () => L(
        "ПАКТ ШЕСТИ ГЕРОЇНЬ — Яким словом відповісти їхньому нерозривному колу?",
        "THE SIX HEROINES' PACT — How Do You Answer Their Sisterhood Circle?"
      ),
      choices: () => [
        {
          label: L(
            "🎩 Вклонитися з буковинською лицарською шаною й дати слово берегти тепло і волю кожної душі за цим столом",
            "🎩 Bow With Bukovynian Chivalry & Pledge to Guard the Warmth and Freedom of Every Soul at This Table"
          ),
          tag: L("Лицарська обітниця • Усі 6", "Chivalrous Vow • All 6"),
          effects: {
            affection: { valeria: 7, sofiya: 7, darya: 7, marta: 7, klava: 7, nino: 7 },
            dignity: 12,
            suspicion: -6,
            moral: 6,
            noRivalry: true
          },
          next: "chain_six_heroines_samovar_pact_a"
        },
        {
          label: L(
            "☕ Із незворушною серйозністю прийняти «догану за порушення сну», похвалити чай Софії й горіхи Ніно та м'яко підморгнути Валерії про форму 7-Б",
            "☕ Deadpan-Accept Their 'Sleep-Conservation Reprimand,' Praise the Tea & Pastries, and Gently Tease Valeria Over Form 7-B"
          ),
          tag: L("Теплий гумор • Усі 6", "Warm Wit & Tea • All 6"),
          effects: {
            affection: { valeria: 8, sofiya: 7, darya: 7, marta: 7, klava: 8, nino: 7 },
            rubles: 10,
            dignity: 10,
            noRivalry: true
          },
          next: "chain_six_heroines_samovar_pact_b"
        }
      ]
    },

    chain_six_heroines_samovar_pact_a: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА VI • ЛИЦАРСЬКЕ СЛОВО В ПЕРЕДБАННИКУ",
        "INTERCONNECTED CHRONICLE VI • A GENTLEMAN'S VOW BY THE SAMOVAR"
      ),
      bg: "banya",
      music: "bukovyna_hearth",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "sofiya", mood: L("Світла ніжність", "Radiant Tenderness"), emote: "💗" },
            center: { char: "valeria", mood: L("Тихе тепло в очах", "Softened Gaze"), emote: "☕" },
            right: { char: "darya", mood: L("Зворушена усмішка", "Touched Smile"), emote: "✨" }
          },
          speaker: "bolbochan",
          sfx: "heart",
          text: L(
            "Притиснувши правицю до серця, я вклонився всьому столу: «Пані та товаришки, жоден реактор у світі не вартий і крихти тепла цієї кімнати. Поки я дихаю, жодна буря не розлучить наше коло».",
            "Pressing my right hand over my heart, I bowed to the entire table: \"Ladies and comrades, not a reactor on earth is worth a fraction of the warmth inside this room. So long as I draw breath, no storm shall scatter our circle.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Коли я вже зачиняв за собою кедрові двері з пакуночком горіхового печива Ніно в кишені, вслід мені долинув тихий, щасливий сміх усіх шести голосів під одним дахом.",
            "As I stepped gently back out onto the snowy porch with Nino's paper packet of walnut pastries warming my coat pocket, the quiet, happy laughter of all six voices rose together beneath one roof."
          )
        }
      ],
      next: "week_after_weekday"
    },

    chain_six_heroines_samovar_pact_b: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА VI • ПРОТОКОЛ № 7-Б ТА ГОРІХОВА КАДА",
        "INTERCONNECTED CHRONICLE VI • FORM 7-B & WALNUT KADA"
      ),
      bg: "banya",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "klava", mood: L("Переможний регіт!", "Triumphant Glee!"), emote: "😉" },
            center: { char: "valeria", mood: L("Ховає усмішку за чашкою!", "Hiding Smile Behind Cup!"), emote: "😳" },
            right: { char: "nino", mood: L("Повні кишені смаколиків!", "Pockets Full of Sweets!"), emote: "🥖" }
          },
          speaker: "bolbochan",
          text: L(
            "Відпивши ковток духмяного яблучного чаю, я незворушно поправив вуса рівно на два міліметри: «Зауваження щодо режиму сну приймаю до виконання. А щодо вечірньої форми № 7-Б, товаришу майоре — ваш самовар працює бездоганно, готовий засвідчити це у вівторок о дев'ятій».",
            "Taking a grateful sip of orchard tea, I deadpan-adjusted my mustache by two exact millimeters: \"I log your sleep-conservation reprimand for immediate compliance. And regarding evening Form 7-B, Comrade Major—your samovar runs impeccably, as I remain ready to verify Tuesday at nine.\""
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Увесь стіл вибухнув дружнім сміхом, а Валерія, ховаючи щасливу посмішку за срібним підсклянником, махнула мені рукою: «Ідіть уже спати, нестерпний фізик — і візьміть із собою шарф, надворі вітер!»",
            "The entire table erupted in affectionate laughter while Valeria, hiding her own helpless smile behind her silver tea glass, waved me toward the porch: \"Go get some sleep already, impossible physicist—and wrap your scarf tight against the wind!\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // 7. COMRADE SCHRÖDINGER'S PINK RIBBON RELAY CHASE (14 BEATS + 2 OUTCOMES)
    // =========================================================================
    chain_schrodinger_cipher_chase: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА VII • ВЕЛИКА ГОНИТВА ЗА КОТОМ ШРЕДІНГЕРОМ",
        "INTERCONNECTED CHRONICLE VII • THE GREAT COMRADE SCHRÖDINGER CHASE"
      ),
      bg: "lab",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Весняна пильність", "Spring Archival Duty"),
          stage: {
            center: { char: "cat", mood: L("Прицілився вухами!", "Target Locked!"), emote: "🐈" }
          },
          text: L(
            "Березнева капель весело вистукувала по підвіконнях зали «Бімба-1», коли я поклав на креслярський стіл прошитий інспекційний формуляр Спецкомітету, перев'язаний хрусткою **рожевою шовковою стрічкою** — тією самою казенною стрічкою, яку майор Воронова суворо наказала берегти як зіницю ока до п'ятничного фельд'єгеря.",
            "March thaw dripped merrily along the stone sills outside Bimba-1 as I set a stitched Special Committee inspection binder onto the drafting bench, tied neatly with a crisp **pink silk archival ribbon**—the exact official ribbon Major Voronova had sternly ordered kept immaculate for Friday's Moscow courier."
          )
        },
        {
          speaker: "cat",
          text: L(
            "З теплого кожуха лампового підсилювача безшумно зістрибнула рудо-біла пухнаста блискавка в крихітному в'язаному шарфику з волошками: **товариш Шредінгер** двічі ляснув лапою по тремтливому шовковому бантику, одним зухвалим рухом підчепив рожеву стрічку в зуби (*«Мур-мяу!»*) і рвонув через усю наву, задерши пухнастого хвоста, мов козацький бунчук!",
            "Down from a warm vacuum-tube amplifier dropped a ginger-and-white thunderbolt wearing Sofiya's tiny knitted cornflower scarf: **Comrade Schrödinger** batted the fluttering silk bow twice, hooked the pink Moscow ribbon smartly in his teeth (*\"Murr-meow!\"*), and streaked down the nave with his plumed tail held high like a Cossack standard!"
          )
        },
        {
          bg: "kitchen",
          speaker: "bolbochan",
          protagMood: L("Аристократичний спринт!", "Dignified Sprint!"),
          stage: {
            left: { char: "cat", mood: L("Королівський трофей!", "Royal Silk Trophy!"), emote: "🎀" },
            right: { char: "nino", mood: L("Тісто на качалці!", "Flour & Rolling Pin!"), emote: "🥖" }
          },
          text: L(
            "«Товаришу головний інспекторе, негайно поверніть казенну канцелярію!» — зберігаючи максимально достойну поставу, я кинувся навперейми саме тієї миті, коли рудий розбійник прослизнув у прочинені двері **монастирської пекарні Ніно**!",
            "\"Comrade Chief Inspector, surrender state stationery at once!\" Maintaining maximum Bukovynian dignity at full stride, I lunged in pursuit at the exact instant our ginger outlaw vaulted cleanly through the swinging door into **Nino's warm monastery bakery**!"
          )
        },
        {
          shake: true,
          speaker: "nino",
          text: L(
            "Шредінгер на повному ходу проїхався по щедро посипаній борошном стільниці, здіймаючи білу пшеничну хуртовину до самої стелі, віртуозно оминув качалку Ніно, не випускаючи стрічки підхопив шматочок розплавленого сулугуні й залишив чотири сніжно-білі відбитки лап просто на її фартусі! «Вах, ах ти ж рудий хачапурний пірат! Тримайте його, батоно Петре!»",
            "Schrödinger power-slid straight across a heavily floured kneading board—sending a snowstorm of white wheat flour billowing to the rafters—dodged Nino's rolling pin by a whisker, snagged a stray crumb of molten Sulguni cheese without dropping the ribbon, and stamped four snowy pawprints right across her apron! \"Vakh, you ginger khachapuri pirate! Catch him, Batono Petro!\""
          )
        },
        {
          bg: "lab",
          stage: {
            left: { char: "nino", mood: L("Уся в борошні регоче!", "Powdered With Flour!"), emote: "🎶" },
            center: { char: "cat", mood: L("Шість футів шовку!", "Six Feet of Pink Silk!"), emote: "🐈" },
            right: { char: "marta", mood: L("Заряджена котушка Тесли!", "Live Tesla Coil!"), emote: "⚡" }
          },
          text: L(
            "Чхаючи крізь білу хмару й регочучи до сліз, чотири-з-чимось-футова Ніно приєдналася до погоні з теплою скоринкою сирного пирога як приманкою, поки кіт стрілою вилетів чавунними гвинтовими сходами просто на **верхні хори циклотрона**, де Марта Ліндеманн саме налаштовувала свою іскристу котушку Тесли!",
            "Sneezing through flour dust and laughing helplessly, four-foot-eleven Nino joined the relay waving a warm cheese-bread crust as ransom while the cat rocketed up the spiral iron stair onto the **cyclotron choir loft**—where Marta Lindemann was balancing an oscilloscope lead while tuning her sparking Tesla coil!"
          )
        },
        {
          flash: true,
          speaker: "marta",
          text: L(
            "Пухнастий метеор у білих борошняних шкарпетках пролетів просто крізь безпечне електростатичне поле Мартиного генератора — і за долю секунди кожнісінька руда шерстинка на товаришеві Шредінгері стала дибки, збільшивши кота **вдвічі в об'ємі**, мов кульбабу, а рожева стрічка попливла за ним у невагомості! «МАЙН ГОТТ! КІТ УВІЙШОВ У КВАНТОВУ СУПЕРПОЗИЦІЮ!» — вереснула Марта, хапаючи сачок для ектоплазми й мчачи за нами!",
            "The flour-socked ginger meteor shot straight across the harmless electrostatic halo of Marta's generator—and in a split second every single hair on Comrade Schrödinger puffed outward to **twice his natural volume** like an illuminated dandelion sphere while six feet of pink silk floated weightlessly behind him! \"MEIN GOTT! DER KATER HAS ENTERED QUANTUM SUPERPOSITION!\" Marta shrieked, grabbing her ectoplasm net and pelting down the stairs behind us!"
          )
        },
        {
          bg: "cafeteria",
          shake: true,
          stage: {
            left: { char: "marta", mood: L("Махає сачком!", "Brandishing Net!"), emote: "⚡" },
            center: { char: "cat", mood: L("Пухнаста куля-блискавка!", "Fluffed Ball-Lightning!"), emote: "✨" },
            right: { char: "bubnov", mood: L("Атака на рахівницю!", "Abacus Under Siege!"), emote: "❗" }
          },
          speaker: "bubnov",
          text: L(
            "Наелектризована руда куля пірнула у відкриту фрамугу **облікової комори Семена Бубнова** і приземлилася чотирма лапами точно посеред його великої дерев'яної рахівниці! *КЛАЦ-ШВАХ!* Кісточки квартального капустяного балансу бризнули віялом, Шредінгер пружно відштовхнувся від лискучої маківки Семена, мов від батута, а приголомшений Бубнов підхопив трилітрову банку огірків і помчав коридором четвертим у нашому ескорті!",
            "The static-fluffed ginger sphere dove straight through the open transom into **Semyon Bubnov's accounting vault**, landing all four paws dead-center on his wooden abacus! *KLATS-SHVAKH!* Four rows of quarterly cabbage-ledger beads sprayed sideways as Schrödinger bounced off Semyon's gleaming bald dome like a trampoline—sending the startled clerk sprinting into our corridor conga line clutching his prized three-liter pickle jar!"
          )
        },
        {
          bg: "office",
          stage: {
            left: { char: "cat", mood: L("Ідеальна посадка!", "Flawless Desk Landing!"), emote: "🐈" },
            right: { char: "valeria", mood: L("Чорнильниця в руці!", "Inkpot in Hand!"), emote: "📋" }
          },
          text: L(
            "Попереду в кінці дубового коридору саме прочинилися важкі двері **кабінету майора Валерії Воронової** — і розпушений, наче кульбаба, товариш Шредінгер велично перелетів через поріг, безшумно приземлившись у самісінький центр зеленого сукна перед її столом!",
            "At the far end of the upper oak corridor, the heavy door to **Major Valeria Voronova's NKVD office** swung half-open—and dandelion-fluffed Comrade Schrödinger sailed majestically across the threshold, touching down in silent feline perfection dead-center on her green baize desk blotter!"
          )
        },
        {
          shake: true,
          stage: {
            left: { char: "nino", mood: L("Чхає борошном!", "Flour Sneeze!"), emote: "🥖" },
            center: { char: "marta", mood: L("Сачок навскіс!", "Goggles Askew!"), emote: "😳" },
            right: { char: "bubnov", mood: L("Обіймає банку огірків!", "Hugging Pickle Jar!"), emote: "🥒" }
          },
          text: L(
            "Уся наша четвірка — я, припорошена білим борошном Ніно, Марта зі збитими набакир окулярами й сачком для привидів та захеканий Бубнов в обіймах із трилітровим бутлем малосольних огірків — врізалася гальмами на порозі кабінету держбезпеки, подумки вже пакуючи валянки на Нову Землю.",
            "All four pursuers—myself, flour-powdered Nino, goggle-askew Marta gripping an ectoplasm butterfly net, and wheezing Bubnov hugging a three-liter jar of garlic dill pickles—skidded to a dead halt in the State Security doorway, mentally packing our felt boots for Novaya Zemlya."
          )
        },
        {
          stage: {
            left: { char: "cat", mood: L("Котяча доповідь здана!", "Mission Accomplished!"), emote: "🎀" },
            right: { char: "valeria", mood: L("Дивиться на це видовище...", "Staring at the Tableau..."), emote: "❗" }
          },
          speaker: "cat",
          text: L(
            "Посеред столу наїжачений статикою кіт статечно сів біля грифа *«ЦІЛКОМ ТАЄМНО»*, акуратно поклав трохи пожовану рожеву московську стрічку просто поверх чорнильниці Валерії, кліпнув смарагдовими очима й завів оглушливе муркотіння в ритмі лічильника Гейгера, топчучи її манжет двома білими від борошна лапами.",
            "Atop the desk, static-haloed Comrade Schrödinger sat down primly beside the *'TOP SECRET'* folder, deposited the damp pink silk Moscow ribbon neatly across Valeria's brass inkwell, blinked huge emerald eyes, and launched into a thunderous Geiger-cadence purr while kneading her dark tunic cuff with two flour-white paws."
          )
        },
        {
          music: "tender",
          stage: {
            left: { char: "nino", mood: L("Затамувала подих", "Holding Breath"), emote: "😳" },
            center: { char: "valeria", mood: L("Справжній дзвінкий сміх!", "Genuine Helpless Laughter!"), emote: "💗" },
            right: { char: "marta", mood: L("Не вірить своїм вухам!", "Stunned Grin!"), emote: "✨" }
          },
          speaker: "valeria",
          text: L(
            "Валерія перевела погляд із пухнастої рудої кульбаби на столі на нашу фантасмагоричну процесію з сачком, борошном та огірками в дверях. Її суворі губи здригнулися раз... удруге... і раптом грізний майор НКВС прикрила обличчя долонею й розсміялася — так чисто, дзвінко й беззахисно-щиро, що всі четверо в дверях засяяли від подиву й полегшення!",
            "Valeria looked from the spherical ginger dandelion kneading her sleeve up to our absurd doorway tableau of flour, butterfly net, and pickled cucumbers. Her stern lips twitched once... twice... and suddenly the terrifying NKVD Major buried her face behind one palm and laughed—a clear, helpless, bell-bright peal of genuine laughter that left all four of us grinning in stunned relief!"
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Усе ще рум'яна від сміху, Валерія з несподіваною вправністю підхопила муркотливого Шредінгера на коліна й крадькома дістала з верхньої шухляди столу половинку сушеної кільці — чим остаточно видала таємницю, хто підгодовував нашого кота всю зиму! — «Товаришу інспекторе, ви знову конфіскували мій фельд'єгерський шовк без ордера».",
            "Still rosy with laughter, Valeria scooped the purring cat effortlessly onto her lap and absentmindedly produced half a dried sprat from her top desk drawer—accidentally exposing who had been spoiling him behind closed doors all winter long! \"Comrade Inspector, you've confiscated my courier silk without a warrant again.\""
          )
        },
        {
          stage: {
            left: { char: "bubnov", mood: L("Сміється разом з усіма!", "Relieved Chuckle!"), emote: "🥒" },
            center: { char: "valeria", mood: L("Ласкаво гладить кота", "Stroking Ginger Cat"), emote: "🐈" },
            right: { char: "nino", mood: L("Теплі булочки для всіх!", "Sharing Bakery Rolls!"), emote: "🥖" }
          },
          speaker: "bubnov",
          text: L(
            "Бубнов полегшено видихнув, обережно опускаючи свій трилітровий бутель на підвіконня, а Марта опустила сачок і задоволено констатувала: «Експеримент підтвердив, фрау майор: цей кіт перетинає всі відомчі кордони монастиря зі швидкістю світла!»",
            "Bubnov exhaled a monumental sigh of relief, setting his three-liter pickle jar carefully on the windowsill while Marta lowered her net in triumph: \"Experiment verified, Frau Major: this cat crosses every departmental boundary in Object-404 faster than light!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Бездоганна витримка", "Impeccable Deadpan"),
          text: L(
            "Обережно розплутавши рожеву стрічку з пухнастих лап задоволеного Шредінгера, Валерія підвела на мене іскристі сірі очі — чекаючи мого офіційного наукового пояснення цієї чотириособової експедиції.",
            "Untangling the pink silk ribbon from contented Schrödinger's floury paws, Valeria arched one eyebrow toward me with sparkling gray eyes—awaiting my official scientific report on this four-person expedition."
          )
        }
      ],
      choicePrompt: () => L(
        "ОПЕРАЦІЯ «РОЖЕВА СТРІЧКА» — Як завершити котячий переполох у кабінеті майора?",
        "OPERATION PINK RIBBON — How Do You Conclude the Feline Relay in Valeria's Office?"
      ),
      choices: () => [
        {
          label: L(
            "📋 Із серйозним виглядом доповісти про успішне «випробування електростатичного кур'єра» й почастувати всіх теплими булочками Ніно",
            "📋 Deliver a Deadpan Report on Our 'Electrostatic Courier Trial' While Nino Shares Warm Rolls Around the Desk"
          ),
          tag: L("Теплий сміх • Розрядка", "Shared Laughter • Warmth"),
          effects: {
            affection: { valeria: 8, marta: 7, nino: 7 },
            suspicion: -8,
            dignity: 10,
            noRivalry: true
          },
          next: "chain_schrodinger_cipher_chase_a"
        },
        {
          label: L(
            "🎀 Зав'язати врятовану рожеву стрічку урочистим бантом біля шарфика Шредінгера й оголосити його Почесним ревізором вище за Крутова",
            "🎀 Tie the Rescued Pink Ribbon Into a Ceremonial Bow on Schrödinger & Name Him Honorary Chief Inspector Over Krutov"
          ),
          tag: L("Почесний кіт • Весняний дух", "Honorary Cat • Spring Cheer"),
          effects: {
            affection: { marta: 8, nino: 8, valeria: 7 },
            rubles: 10,
            dignity: 8,
            moral: 6,
            noRivalry: true
          },
          next: "chain_schrodinger_cipher_chase_b"
        }
      ]
    },

    chain_schrodinger_cipher_chase_a: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА VII • ЧАЮВАННЯ В КАБІНЕТІ НАГЛЯДУ",
        "INTERCONNECTED CHRONICLE VII • TEA IN THE OVERSEER'S OFFICE"
      ),
      bg: "office",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "nino", mood: L("Частує всіх!", "Feeding Everyone!"), emote: "🥖" },
            center: { char: "valeria", mood: L("Лагідна посмішка", "Rare Gentle Smile"), emote: "☕" },
            right: { char: "cat", mood: L("Дрімає на колінах", "Purring on Her Lap"), emote: "🐈" }
          },
          speaker: "bolbochan",
          text: L(
            "«Доповідаю за формою, товаришу майоре: час доставки стрічки з лабораторії через пекарню й обліковий відділ склав сорок дві секунди — жоден московський фельд'єгер не витримає конкуренції». Валерія знову тихо розсміялася й сама розлила чай із самовара на п'ять чашок!",
            "\"Reporting by regulation, Comrade Major: ribbon transit time from laboratory via bakery and accounting vault clocked forty-two seconds flat—no Moscow courier can compete.\" Laughing softly again, Valeria poured hot samovar tea for all five of us right across her desk!"
          )
        },
        {
          speaker: "nino",
          text: L(
            "Жуючи теплу сирну булочку поруч із Бубновим та Мартою, Ніно почухала сплячого на колінах Валерії кота: «Здається, наш рудий товариш щойно провів найуспішніші мирні переговори за всю весну!»",
            "Sharing warm cheese rolls beside Bubnov and Marta, Nino scratched the sleeping cat's chin on Valeria's lap: \"Seems our ginger comrade just conducted the single finest diplomatic summit of spring!\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    chain_schrodinger_cipher_chase_b: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА VII • ГОЛОВНИЙ ПУХНАСТИЙ РЕВІЗОР",
        "INTERCONNECTED CHRONICLE VII • CHIEF FELINE INSPECTOR"
      ),
      bg: "office",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "marta", mood: L("Віддає честь котові!", "Saluting the Cat!"), emote: "⚡" },
            center: { char: "cat", mood: L("У рожевому банті!", "Wearing Pink Bow!"), emote: "🎀" },
            right: { char: "valeria", mood: L("Підписує перепустку!", "Stamping Cat's Pass!"), emote: "✨" }
          },
          speaker: "valeria",
          sfx: "stamp",
          text: L(
            "Валерія власноруч зав'язала врятовану рожеву стрічку акуратним бантом поруч із в'язаним шарфиком Софії на шиї Шредінгера: «Принаймні цей ревізор не краде чужих формул і чесно ловить мишей у архіві. Зараховано на подвійний рибний пайок!»",
            "Valeria tied the rescued pink silk into a crisp bow beside Sofiya's knitted cornflower scarf around Schrödinger's neck: \"At least this inspector steals nobody's equations and catches mice in the archive. Approved for double sprat rations!\""
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Ми вийшли в сонячний весняний коридор однією веселою юрбою, а гордий кіт крокував попереду, поблискуючи рожевим бантом на весь монастир.",
            "We trooped back down the sunlit spring corridor in one laughing company while our newly decorated feline inspector marched proudly ahead, sporting his pink silk bow for the whole monastery to admire."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // 8. KUPALA EVE WAR COUNCIL: ALL 13 CHARACTERS TOGETHER (16 BEATS + 2 OUTCOMES)
    // =========================================================================
    chain_kupala_eve_war_council: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА VIII • ТАЄМНА РАДА ТРИНАДЦЯТИ В КРИПТІ 1775 РОКУ",
        "INTERCONNECTED CHRONICLE VIII • GRAND COUNCIL OF THIRTEEN IN THE 1775 CRYPT"
      ),
      bg: "catacombs",
      music: "cossack",
      cg: "cg_krutov_noir",
      clearStage: true,
      note: "sich_monastery_exiles",
      lines: (st) => {
        const hasKey = !!(st && st.phaseKeyInstalled);
        const sovaTurned = !!(st && st.flags && st.flags.moleUnmasked);
        const cryptSecret = !!(st && st.flags && st.flags.krutovKilled);
        const moralVal = (st && st.moral) || 0;
        const highAffCount = [
          "valeria",
          "sofiya",
          "darya",
          "marta",
          "klava",
          "nino",
          "gena",
          "rajesh"
        ].filter((id) => ((st && st.affection && st.affection[id]) || 0) >= 45).length;
        const allyCnt = Math.max((st && st.loyalCount) || 0, highAffCount);

        const keyLineUk = hasKey
          ? "Таємний київський поліномний ключ Михайла Кравчука вже вмонтовано в серце фазового контуру — без нашої спільної згоди жоден генерал у світі не виведе «Бімбу-1» на бойовий режим!"
          : "Ми підготували резервний фазовий демпфер за київськими таблицями Кравчука, щоб тримати реактивність «Бімби-1» виключно в наших руках під час літнього пуску!";
        const keyLineEn = hasKey
          ? "Mykhailo Kravchuk's secret Kyiv polynomial phase-key is already locked inside the control loop—without our circle's consent, not a general on earth can drive Bimba-1 to weapon criticality!"
          : "We have wired a backup phase damper from Kravchuk's Kyiv tables so critical reactivity stays strictly in our own hands during the midsummer trial!";

        const bubnovLineUk = sovaTurned
          ? "Семен Бубнов сяяв тихою гордістю вільного чоловіка: «Павутину шантажу „Сови“ розірвано назавжди, братці! Усі накладні продубльовано так чисто, що Москва шукатиме вітра в полі три тижні!»"
          : "Семен Бубнов рішуче поклав долоню на свою рахівницю: «Навіть якщо в Москві ще сидять нишпорки „Сови“, у вирішальну годину я заплутаю телеграфні зведення постачання так, що вони три доби рахуватимуть порожні бочки!»";
        const bubnovLineEn = sovaTurned
          ? "Semyon Bubnov beamed with the quiet pride of a freed man: \"'Sova's' blackmail web is broken for good, comrades! Every supply ledger carries double phantom alibis that'll send Moscow chasing wind for three weeks!\""
          : "Semyon Bubnov laid a steady palm flat across his abacus: \"Even if 'Sova's' handlers still lurk on the Sverdlovsk wire, at zero hour I'll scramble the telegraph manifests so thoroughly they'll spend three days auditing empty barrels!\"";

        const valeriaLineUk =
          moralVal >= 15
            ? `Валерія поклала свою гербову печатку поруч із козацьким хрестом 1775 року: «Я бачу, як високо ви ставите волю сумління, Петре${cryptSecret ? ", і нашу січневу таємницю цих склепінь ми пронесемо разом до кінця" : ""}. Дипломатичні бланки, маршрути роз'їздів і графік варти на ніч Івана Купала готові для будь-якого прориву до свободи».`
            : moralVal <= -15
              ? `Валерія поклала свою гербову печатку поруч із козацьким хрестом 1775 року: «Ви всю зиму будували захисний порядок заради життя кожного з нас, Петре${cryptSecret ? ", і наша січнева обітниця під цими склепіннями непорушна" : ""}. Акти про переведення об'єкта в недоторканний цивільний інститут і охоронні ордери на Купала вже завірені».`
              : `Валерія поклала свою гербову печатку поруч із козацьким хрестом 1775 року: «Між сміливою волею та захистом дому ви тримали нас усіх живими від жовтня до літа, Петре${cryptSecret ? ", включно з нашою січневою таємницею цих склепінь" : ""}. І перепустки на волю, і щит недоторканного прихистку на ніч Купала — у ваших руках».`;
        const valeriaLineEn =
          moralVal >= 15
            ? `Valeria set her brass Special Department seal right beside the 1775 Cossack cross: "I know how fiercely you prize freedom of conscience, Petro${cryptSecret ? ", and we carry January's secret beneath these vaults together to the end" : ""}. Blank transit passes, patrol gaps, and rail warrants for Ivana Kupala night stand ready for every path to liberty."`
            : moralVal <= -15
              ? `Valeria set her brass Special Department seal right beside the 1775 Cossack cross: "All winter you built protective order to keep every soul alive, Petro${cryptSecret ? ", and our January pact beneath these arches holds unbroken" : ""}. Civilian sanctuary charters and perimeter shields for Ivana Kupala night are already stamped."`
              : `Valeria set her brass Special Department seal right beside the 1775 Cossack cross: "Between bold liberty and protective shelter, you kept all of us whole from October to midsummer, Petro${cryptSecret ? "—including January's secret beneath these stones" : ""}. Both open-road passes and sanctuary shields for Ivana Kupala night await your command."`;

        return [
          {
            item: "cossack_relic",
            protagMood: L("Голова таємної ради", "Convener of the Thirteen"),
            text: L(
              `Напередодні вирішальних літніх випробувань і ночі на Івана Купала глибоко під вівтарем у запорозькій крипті 1775 року, куди не сягав жоден мікрофон Москви, зібралося все наше братство — **усі тринадцятеро друзів і соратників** (${allyCnt}/8 сердець у нерозривній довірі) довкола одного латунного ліхтаря під блакитними кристалами склепінь.`,
              `Ahead of the decisive midsummer reactor trial and Ivana Kupala night, deep beneath the altar inside the 1775 Zaporozhian crypt where no Moscow microphone had ever reached, our entire fellowship gathered—**all thirteen comrades and companions** (${allyCnt}/8 inner-circle hearts locked in deep trust) around one brass oil lantern beneath cyan-glinting stone arches.`
            )
          },
          {
            cg: null,
            stage: {
              left: { char: "ostap", mood: L("Голос Січі 1775 року", "Voice of 1775 Sich"), emote: "📜" },
              center: { char: "cat", mood: L("Вартовий на камені!", "Crypt Sentinel!"), emote: "🐈" },
              right: { char: "lev", mood: L("Мудрість поколінь", "Elder Anchor"), emote: "🕯️" }
            },
            speaker: "ostap",
            text: L(
              "На стародавньому камені Кущівського куреня поруч із ліхтарем поважно сидів **товариш Шредінгер**, муркочучи на сторожі проходу, а **професор Остап Коваленко** торкнувся висіченого козацького хреста: «Двісті сімдесят років тому ув'язнені запорожці вирізьбили під цим каменем свій заповіт волі. Усі двадцять шість зошитів нашого самвидаву й наукових щоденників я вже запакував у вощену полотнину — жоден рядок не згорить».",
              "Perched atop the carved 1775 Kushchivka Kurin stone beside our lantern sat **Comrade Schrödinger** purring guard over the tunnel mouth while **Prof. Ostap Kovalenko** touched the ancient Cossack cross: \"Nearly two centuries ago imprisoned Zaporozhians carved their testament of liberty into this vault. Every samizdat poem and true research journal of our winter now lies sealed in oiled canvas—not one line shall burn.\""
            )
          },
          {
            speaker: "lev",
            text: L(
              `**Професор Лев Соломонович Бергер** розгорнув на камені зведену схему активної зони й лагідно оглянув своїх учнів: «Теоретичний баланс перевірено до шостого знака. ${keyLineUk} Те, що починалося в Харкові, Празі, Києві й Калькутті, стало нашим спільним щитом».`,
              `**Prof. Lev Solomonovych Berger** unrolled the master core schematic across the stone slab and looked warmly around at his pupils: "Theoretical balance is verified to the sixth decimal. ${keyLineEn} What began in Kharkiv, Prague, Kyiv, and Calcutta has become our shared shield."`
            )
          },
          {
            stage: {
              left: { char: "sofiya", mood: L("Смарагдовий буфер готовий", "Cherenkov Buffer Ready"), emote: "🌸" },
              center: { char: "marta", mood: L("Празьке сяйво на поготові!", "Aurora Shunt Armed!"), emote: "⚡" },
              right: { char: "gena", mood: L("Тричі звірений тиск", "Triple-Checked Margins"), emote: "📐" }
            },
            speaker: "sofiya",
            text: L(
              "**Доктор Софія Вишневська** міцно тримала за руку **Марту Ліндеманн**: «Ізотопний розчин і безпечний смарагдовий черенковський буфер відкалібровано до міліграма, Петрику. Якщо знадобиться світлова завіса над річкою — уся комісія побачить диво небес без жодної шкоди для живого листка».",
              "**Dr. Sofiya Vyshnevska** stood hand-in-hand beside **Marta Lindemann**: \"Our isotopic solution and harmless emerald Cherenkov luminescence buffer are balanced to the milligram, Petro. Should we need a blinding curtain of light above the river, Moscow's commission will behold a miracle without scorching a single leaf.\""
            )
          },
          {
            speaker: "marta",
            text: L(
              "Марта з гордістю клацнула тумблером кишенькового празького реле — того самого нащадка хронометра № 114: «Високовольтні конденсатори на хорах заряджені на сто відсотків, герр доктор! За вашим сигналом я за пів мікросекунди переведу весь імпульс у п'ятдесятимильне штучне полярне сяйво над Уралом!»",
              "Marta clicked the brass toggle of her pocket Prague relay—heir to Chronometer № 114—with fierce pride: \"Choir-loft capacitor banks stand ready at one hundred percent, Herr Doktor! On your mark I can shunt the entire discharge into a fifty-mile artificial aurora across the Ural sky in half a microsecond!\""
            )
          },
          {
            speaker: "gena",
            text: L(
              "Поруч із ними виступив **аспірант Геннадій П'ятаков** — без колишньої осінньої пихи, зі спокійним і ясним поглядом справжнього вченого: «Ми з доктором Раджешем тричі прогнали теплові навантаження на всіх клапанах кожуха. Молодша група не підведе, Петре Миколайовичу — кожен манометр у наших руках».",
              "Beside them stepped **Aspirant Gennady Pyatakov**—every trace of autumn arrogance gone, replaced by the calm clarity of a true physicist: \"Dr. Rajesh and I ran three independent checks on every thermal-stress valve across the jacket. The junior bench won't falter, Petro Mykolaiovych—every gauge is ours.\""
            )
          },
          {
            stage: {
              left: { char: "rajesh", mood: L("Дипломатичний міст і чай", "Calcutta Bridge & Chai"), emote: "☀️" },
              center: { char: "nino", mood: L("Кахетинський запас!", "Kakhetian Provisions!"), emote: "🍷" },
              right: { char: "darya", mood: L("Залізна варта шлюзу", "Sluice-Gate Guardian"), emote: "💪" }
            },
            speaker: "rajesh",
            text: L(
              "Високий **доктор Раджеш Чаттерджі** налив із похідного термоса запашного кардамонового чаю в бляшану чашку, пускаючи її по колу підземелля: «Квантові поглиначі за методом Бозе стабільні, друзі, а через академічну пошту нейтральних колег я вже підготував відкриті наукові канали на випадок, якщо комусь із нас доведеться перетинати великі кордони».",
              "Six-foot-three **Dr. Rajesh Chatterjee** poured steaming cardamom chai from a field thermos to warm hands around the cool stone vault: \"Bose-quantum flux dampeners hold rock-steady, my friends—and through neutral academic relays I have already quietly prepared safe scholarly channels should any of us need to cross wider borders.\""
            )
          },
          {
            speaker: "nino",
            text: L(
              "Мініатюрна **Ніно Кіпіані** поставила біля вівтарного уступу два дубові барильця й вовняний мішок: «Сухий пайок із волоських горіхів, в'яленого сиру й сапераві запаковано на два тижні дороги, батоно Петре! А на додачу я змішала нешкідливу густу димову суміш під виглядом садової сірки — за дві секунди сховаємо хоч цілий поїзд!»",
              "Four-foot-eleven **Nino Kipiani** patted two oak casks and a canvas pack tucked beside the altar plinth: \"Walnut trail rations, aged cheese, and Saperavi flasks are sealed for a fortnight's march, Batono Petro! Plus I compounded a harmless dense white smoke-screen disguised as vineyard sulfur—thick enough to hide a whole locomotive in two seconds!\""
            )
          },
          {
            speaker: "darya",
            text: L(
              "**Сержантка Дар'я Громова** тепло всміхнулася Ніно й розправила могутні плечі: «Пости біля річкового шлюзу в ніч на Купала чергують за моїм списком. Якщо треба буде відкрити прохід до човнів на Чусовій — я ті чавунні засуви голими руками з петель зніму, ніхто й не писне!»",
              "**Sergeant Darya Gromova** grinned fondly down at Nino and squared her powerful shoulders: \"River-sluice sentry posts for Ivana Kupala night follow my roster. If anyone needs clear passage out to the Chusovaya boats, I'll lift those cast-iron gate pins off their hinges barehanded without a squeak!\""
            )
          },
          {
            stage: {
              left: { char: "taras", mood: L("312-й батальйон за нами!", "312th Battalion Behind Us!"), emote: "🎖️" },
              center: { char: "klava", mood: L("Колії та ефір відкриті", "Rails & Shortwave Ready"), emote: "📻" },
              right: { char: "bubnov", mood: L("Непохитний скарбник", "Steadfast Quartermaster"), emote: "📋" }
            },
            speaker: "taras",
            text: L(
              "**Старшина Тарас Чумак** оперся на карабін і твердо кивнув кожному в колі: «Мої фронтовики з 312-го батальйону, які Дніпро форсували, московським кар'єристам своїх не видають. Усі „Студебекери“, дорожні шлагбауми Зарічного-404 і ключі від зброярні тієї ночі слухатимуть тільки моєї команди й слова доктора Болбочана».",
              "**Starshina Taras Chumak** rested a scarred palm on his carbine sling and nodded solemnly around the circle: \"My Dnipro veterans of the 312th Battalion never hand our own people over to Moscow careerists. Every Studebaker truck, roadblock around Zarechny-404, and armory key answers solely to my whistle and Dr. Bolbochan's word that night.\""
            )
          },
          {
            speaker: "klava",
            text: L(
              "**Клавдія Зайцева** розклала на сукні розклад дев'ятнадцятого залізничного вузла й частоти свого короткохвильового передавача, обмінявшись прямим, шанобливим поглядом із Валерією: «Ефір чистий, резервні літерні бланки та маршрути на південь і північ готові. Хоч би який шлях обрав наш капітан — жоден семафор перед нами не закриється».",
              "**Klavdiya Zaitseva** spread out the Junction 19 rail schedule beside her shortwave frequency card, trading a steady, respectful nod with Valeria: \"Airwaves are clear, forged quartermaster passes and timetables north and south are set. Whichever heading our captain calls—not a railway semaphore on the line stays shut against us.\""
            )
          },
          {
            speaker: "bubnov",
            text: L(bubnovLineUk, bubnovLineEn)
          },
          {
            stage: {
              left: { char: "klava", mood: L("Союз без кордонів", "Unbroken Alliance"), emote: "✨" },
              center: { char: "valeria", mood: L("Печатка поруч із хрестом", "Seal Beside the Cross"), emote: "🕯️" },
              right: { char: "lev", mood: L("Гордість за родину", "Pride in Our Circle"), emote: "📐" }
            },
            speaker: "valeria",
            text: L(valeriaLineUk, valeriaLineEn)
          },
          {
            speaker: "bolbochan",
            protagMood: L("Серце зимової родини", "Heart of the Circle"),
            text: L(
              "Я повільно обвів поглядом усі тринадцять облич у голубому мерехтінні підземелля: маргіналії 1935 року між Харковом, Прагою й Києвом, мандариновий синдикат Одеси й Тбілісі, калькуттський Тагор і канівська колискова біля печі, крижаний кабель у тридцятивосьмиградусний буран, північна крейда честі, пакт шести героїнь біля самовара й навіть рудий кіт із рожевою стрічкою — усе злилося цієї миті в одну нездоланну силу.",
              "Looking slowly around all thirteen faces illuminated by the cyan crypt glow, I saw every thread of our year weave into one tapestry: the 1935 Kharkiv–Prague–Kyiv marginalia, our Odesa–Tbilisi citrus syndicate, Calcutta Tagore and a Kaniv lullaby beside the stove, frozen cable hauled through a -38°C gale, midnight chalk of honor, the six heroines' samovar pact, and even our ginger cat's pink silk ribbon."
            )
          },
          {
            music: "hymn",
            stage: {
              left: { char: "sofiya", mood: L("Рука на спільному колі", "Hands Joined as One"), emote: "💗" },
              center: { char: "valeria", mood: L("Нерозривна присяга", "Unbreakable Oath"), emote: "🕯️" },
              right: { char: "taras", mood: L("Братство до кінця!", "Brotherhood Forever!"), emote: "🎖️" }
            },
            text: L(
              "Один за одним усі тринадцятеро простягнули руки над стародавнім козацьким каменем навколо теплого ліхтаря — долоні в крейді й борошні, у слідах паяльника й пороху, у чорнилі й шрамах від троса, з рукавичками й без них, — а зверху товариш Шредінгер м'яко поклав свою пухнасту руду лапу під тихе муркотіння!",
              "One by one, all thirteen comrades reached across the ancient Cossack altar stone around our warm brass lantern—palms dusted with chalk and wheat flour, scarred by solder iron and freezing cable, stained with fountain ink and gunpowder, gloved and bare alike—crowned gently on top by Comrade Schrödinger's soft ginger paw!"
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              "Над нашими головами вже дихало червневе літо й наближалися купальські вогні над річкою Чусовою. У тиші крипти 1775 року тринадцять вірних сердець чекали мого головного напутнього слова.",
              "Above these stone vaults June summer breathed across the hills, and the bonfires of Ivana Kupala drew near along the Chusovaya River. Inside the hush of the 1775 crypt, thirteen loyal hearts awaited my guiding vow."
            )
          }
        ];
      },
      choicePrompt: () => L(
        "РАДА ТРИНАДЦЯТИ ПЕРЕД КУПАЛОМ — Якою обітницею скріпити наше єдине коло?",
        "COUNCIL OF THIRTEEN BEFORE KUPALA — What Guiding Oath Seals Your Unbreakable Circle?"
      ),
      choices: () => [
        {
          label: L(
            "🔥 Скласти «Присягу Нескореної Волі» — тримати напоготові всі шляхи прориву, черенковську завісу й вощені скрині самвидаву",
            "🔥 Swear the 'Oath of Unbroken Liberty' — Arm Every Escape Route, Cherenkov Curtain & Samizdat Chest for Kupala Night"
          ),
          tag: L("Поклик волі • Усі 13", "Vow of Liberty • All 13"),
          effects: {
            affection: {
              valeria: 7,
              sofiya: 7,
              darya: 7,
              marta: 7,
              klava: 7,
              nino: 7,
              gena: 7,
              rajesh: 7
            },
            bimba: 8,
            battalion: 10,
            moral: 12,
            dignity: 12,
            noRivalry: true
          },
          next: "chain_kupala_eve_war_council_a"
        },
        {
          label: L(
            "🛡️ Скласти «Присягу Недоторканного Дому» — замкнути фазовий ключ і спільний щит навколо нашої родини, щоб вистояти разом",
            "🛡️ Swear the 'Oath of the Winter Sanctuary' — Lock Our Phase-Key & Shared Shield Around Every Soul So None Are Lost"
          ),
          tag: L("Щит прихистку • Усі 13", "Sanctuary Shield • All 13"),
          effects: {
            affection: {
              valeria: 7,
              sofiya: 7,
              darya: 7,
              marta: 7,
              klava: 7,
              nino: 7,
              gena: 7,
              rajesh: 7
            },
            bimba: 8,
            suspicion: -10,
            moral: -10,
            dignity: 12,
            noRivalry: true
          },
          next: "chain_kupala_eve_war_council_b"
        }
      ]
    },

    chain_kupala_eve_war_council_a: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА VIII • ПРИСЯГА НЕСКОРЕНОЇ ВОЛІ",
        "INTERCONNECTED CHRONICLE VIII • OATH OF UNBROKEN LIBERTY"
      ),
      bg: "catacombs",
      music: "cossack",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "ostap", mood: L("Воля не вмирає!", "Liberty Lives!"), emote: "📜" },
            center: { char: "klava", mood: L("Усі семафори відкриті!", "Every Signal Green!"), emote: "✨" },
            right: { char: "marta", mood: L("Сяйво над Уралом!", "Aurora Armed!"), emote: "⚡" }
          },
          speaker: "bolbochan",
          sfx: "heart",
          text: L(
            "«Друзі мої! Ми зберегли чесну науку й живе сумління крізь найтемнішу зиму — і в ніч на Івана Купала жодна клітка імперії не втримає ні наших формул, ні наших сердець!» Тринадцять голосів тихо й твердо відповіли під козацьким склепінням: **«Разом — до волі!»**",
            "\"My friends! We kept honest science and living conscience burning through the darkest winter—and when Ivana Kupala's bonfires rise, no cage of empire shall hold our equations or our hearts!\" Thirteen voices answered low and steady beneath the Cossack vault: **\"Together—into freedom!\"**"
          )
        },
        {
          speaker: "taras",
          text: L(
            "Гасячи ліхтар потайного ходу й пропускаючи друзів по двоє назад до монастиря, старшина Чумак міцно потис мені руку: «До зустрічі біля купальського багаття, пане докторе. Козацький рід не перевівся».",
            "Dimming the secret tunnel lantern as our comrades slipped back upstairs in quiet pairs, Starshina Chumak gripped my hand hard: \"Until the Kupala bonfire by the river, Doctor. The Cossack line endures.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    chain_kupala_eve_war_council_b: {
      chapter: () => L(
        "ПЕРЕПЛЕТЕНА ХРОНІКА VIII • ПРИСЯГА НЕДОТОРКАННОГО ДОМУ",
        "INTERCONNECTED CHRONICLE VIII • OATH OF THE WINTER SANCTUARY"
      ),
      bg: "catacombs",
      music: "hymn",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Дім, що вистояв", "Sanctuary Forged"), emote: "📐" },
            center: { char: "valeria", mood: L("Непорушний щит", "Unbreakable Shield"), emote: "🕯️" },
            right: { char: "sofiya", mood: L("Тепло для кожного", "No One Left Behind"), emote: "🌸" }
          },
          speaker: "bolbochan",
          sfx: "heart",
          text: L(
            "«Друзі мої! Справжня фортеця — це не мури з колючим дротом, а люди, які не залишають жодного свого побратима на поталу бурі. На Івана Купала ми замкнемо наш спільний щит так міцно, що жодне місце за нашим столом не спорожніє!» Тринадцять голосів відповіли в один подих: **«Один за всіх — і всі за одного!»**",
            "\"My friends! A true fortress is never stone and barbed wire—it is people who refuse to leave a single comrade behind in the storm. Come Ivana Kupala, we lock our shared shield so fast that not one seat at our table shall ever fall empty!\" Thirteen voices answered in one breath: **\"One for all—and all for one!\"**"
          )
        },
        {
          speaker: "lev",
          text: L(
            "Піднімаючись сходами з крипти з товаришем Шредінгером на руках, Лев Соломонович тихо сказав мені: «Академік Кравчук пишався б вами сьогодні, Петре. Ви побудували посеред криги справжній дім».",
            "Climbing the hidden steps out of the crypt with Comrade Schrödinger purring in his arms, Lev Solomonovych murmured to me: \"Academician Kravchuk would be proud of you tonight, Petro. Out of sheer ice, you built a true home.\""
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();
