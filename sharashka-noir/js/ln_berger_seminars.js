// FULL NOVELLA-LENGTH THEORETICAL & MORAL SEMINARS 1–6: PROF. LEV SOLOMONOVYCH BERGER
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // SEMINAR 1: ZERO IN THE DENOMINATOR & A PUPIL'S DIGNITY
    // =========================================================================
    lev_seminar_1: {
      chapter: () => L(
        "ПРОФ. ЛЕВ БЕРГЕР • СЕМІНАР 1: НУЛЬ У ЗНАМЕННИКУ ТА ГІДНІСТЬ УЧНЯ",
        "PROF. LEV BERGER • SEMINAR 1: ZERO IN THE DENOMINATOR & A PUPIL'S DIGNITY"
      ),
      bg: "lab",
      music: "lab",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Ранковий скепсис", "Morning Composure"),
          text: L(
            "Ранковий іній сріблить вузькі монастирські вікна, а головна грифельна дошка вже до половини вкрита стрімкими крейдяними інтегралами. Аспірант Гена П'ятаков працює з таким азартом, ніби штурмує рівняння Больцмана голіруч.",
            "Morning frost silvers the high lancet windows while the main slate board already bristles with rapid chalk integrals. Aspirant Gena Pyatakov attacks the surface as though storming Boltzmann's transport equation barehanded."
          )
        },
        {
          stage: {
            left: { char: "sofiya", mood: L("Пильна перевірка", "Careful Inspection"), emote: "📐" },
            right: { char: "gena", mood: L("Тріумфальний запал!", "Triumphant Bravado!"), emote: "✏️" }
          },
          speaker: "gena",
          text: L(
            "«Погляньте сюди, професоре Болбочан і Софіє! — вигукує Гена, змахуючи білими від крейди пальцями. — Я згорнув резонансний хвіст захоплення нейтронів удвічі без жодних ваших повільних таблиць!»",
            "\"Look right here, Professor Bolbochan and Sofiya!\" Gena announces, waving chalk-white fingers in triumph. \"I collapsed the resonance neutron-capture tail by half without touching a single slow interpolation table!\""
          )
        },
        {
          stage: {
            center: { char: "marta", mood: L("Хижа посмішка", "Mischievous Grin"), emote: "💥" }
          },
          speaker: "marta",
          text: L(
            "Марта Коваржова зиркає поверх латунної логарифмічної лінійки з лукавим вогником в очах: «Чудова швидкість, хлопче. А тепер підстав одиницю в сьомий рядок — твій хвалений знаменник щойно вибухнув нулем!»",
            "Marta Kovářová squints over her brass slide rule with a wicked glint: \"Magnificent velocity, boychik. Now substitute unity into line seven—your celebrated denominator just detonated straight into zero!\""
          )
        },
        {
          stage: {
            left: { char: "sofiya", mood: L("Співчутливий погляд", "Sympathetic Wince"), emote: "💧" },
            right: { char: "gena", mood: L("Палючий сором", "Crimson Mortification"), emote: "😳" }
          },
          speaker: "sofiya",
          text: L(
            "Крейда з сухим тріском ламається в Гениних пальцях, а його вуха вмить спалахують густим буряковим рум'янцем. Софія тихо зітхає, опускаючи олівець: у напруженій тиші нави чути лише цокання маятника.",
            "The chalk snaps cleanly between Gena's thumb and forefinger while his ears flare beet-crimson. Sofiya lowers her pencil with a soft sigh; across the vaulted nave, only the wall pendulum ticks."
          )
        },
        {
          protagMood: L("Гірка пам'ять", "Dry Recollection"),
          text: L(
            "Я добре знаю цю крижану паузу зі столичних інститутських вчених рад. Там старші метри любили публічно розчавити першу помилку юнака, аби довести начальству власну бездоганну пильність.",
            "I know this brittle hush all too well from Moscow institute tribunals. There, senior mandarins delighted in crushing a boy's first misstep publicly to advertise their own ideological vigilance."
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Сонячний спокій", "Warm Equanimity"), emote: "☕" }
          },
          speaker: "rajesh",
          text: L(
            "Важкі дубові двері м'яко відчиняються, і д-р Раджеш Чаттерджі входить із латунною тацею паруючого масала-чаю. Вловивши напругу біля дошки, він мовчки ставить найгарячішу склянку просто біля Гениного ліктя.",
            "The heavy oak side door eases open and Dr. Rajesh Chatterjee glides in carrying a brass tray of steaming masala chai. Reading the frozen tableau instantly, he sets the hottest glass beside Gena's elbow."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«У Калькутті вчитель Бозе казав нам просту річ, Гено, — лагідно всміхається Раджеш у хмарі кардамону. — Жоден полюс у комплексній площині не здається людині, чий чай охолов раніше за думку».",
            "\"In Calcutta, Professor Bose taught us an iron rule, Gena,\" Rajesh murmurs through a fragrant ribbon of cardamom steam. \"No singularity in the complex plane ever surrenders to a physicist with cold tea.\""
          )
        },
        {
          music: "tender",
          stage: {
            left: { char: "lev", mood: L("Батьківська мудрість", "Gentle Mastery"), emote: "🕯️" },
            center: { char: "rajesh", mood: L("Тиха підтримка", "Quiet Approval"), emote: "✨" },
            right: { char: "gena", mood: L("Завмерле очікування", "Braced Silence"), emote: "👀" }
          },
          speaker: "lev",
          text: L(
            "Із кутового столу неквапно підводиться сивочолий професор Лев Соломонович Бергер, тримаючи в долоні згаслу вересову люльку. Його скельця тепло виблискують, коли він підходить упритул до нещасливого сьомого рядка.",
            "From his corner desk rises silver-haired Professor Lev Solomonovych Berger, cradling an unlit briar pipe. Behind round spectacles his eyes shine gently as he steps up to the disastrous seventh line."
          )
        },
        {
          speaker: "lev",
          text: L(
            "Замість перекреслити помилку, Бергер бере жовту крейду й дбайливо обводить третій рядок Гениного виводу: «Яка смілива заміна змінної кутового імпульсу, колего. Скажіть лишень — що відбувається на межі контуру?»",
            "Instead of striking out the blunder, Berger picks up yellow chalk and circles Gena's third line: \"What a daring angular-momentum substitution, my young colleague. Tell me—what happens right on the contour boundary?\""
          )
        },
        {
          speaker: "gena",
          stage: { right: { char: "gena", mood: L("Чесне визнання", "Humbled Honesty"), emote: "💧" } },
          text: L(
            "Гена важко ковтає, не підводячи очей від підлоги: «Я забув узяти головне значення за Коші під час обернення ядра, Леве Соломоновичу. Весь мій ранковий тріумф нічого не вартий».",
            "Gena swallows hard, staring at his scuffed boots: \"I forgot the Cauchy principal value while inverting the kernel, Lev Solomonovych. My whole morning shortcut collapses into nonsense.\""
          )
        },
        {
          speaker: "lev",
          stage: { left: { char: "lev", mood: L("Світле натхнення", "Luminous Insight"), emote: "📐" } },
          text: L(
            "«Дурниці, юначе! — м'яко заперечує Бергер і домальовує дві витончені півдуги довкола особливої точки. — Ваш \"зламаний\" знаменник щойно оголив точний зсув фази розсіювання, який старі таблиці ховали за усередненням!»",
            "\"Nonsense, my boy!\" Berger counters softly, sketching two graceful semicircular arcs around the pole. \"Your 'broken' denominator just exposed the exact scattering phase shift that standard tables bury under averaging!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Школа Кравчука", "Kyiv Seminar Pride"),
          text: L(
            "Я підходжу до дошки поруч із Бергером і киваю Гені: «Мій учитель Михайло Кравчук у Києві повторював: чесна помилка на повному скаку дає науці вдесятеро більше, ніж боязке переписування чужих підручників».",
            "I step beside Berger at the slate and give Gena a steady nod: \"My teacher Mykhailo Kravchuk used to tell our Kyiv seminar: an honest mistake at full gallop yields ten times more science than timidly copying textbooks.\""
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Тепла посмішка", "Warm Nod"), emote: "✨" },
            center: { char: "sofiya", mood: L("Щира радість", "Quiet Relief"), emote: "😊" },
            right: { char: "gena", mood: L("Друге дихання!", "Rekindled Fire!"), emote: "🔥" }
          },
          speaker: "gena",
          text: L(
            "Гена підводить голову, не вірячи власним вухам, і жадібно робить ковток пряного чаю Раджеша. Уперше за колючим дротом на нього подивилися не як на гвинтик, а як на живого дослідника.",
            "Gena looks up in disbelief, taking a grateful gulp of Rajesh's spiced tea as fresh color returns to his cheeks. For the first time behind barbed wire, elders treated his stumble as the work of a peer."
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Тиха заповідь", "Quiet Credo"), emote: "🕯️" },
            center: null,
            right: null
          },
          speaker: "lev",
          text: L(
            "Згодом біля самовара Бергер тихо каже мені наодинці: «Принизь молодий розум один раз, Петре — і виростиш переляканого чиновника, який підганятиме цифри зі страху. Захисти його гідність — і він зрушить гори заради істини».",
            "Later beside the samovar, Berger murmurs to me alone: \"Humiliate a young mind once, Petro, and you breed a frightened clerk who falsifies numbers out of fear. Guard his dignity, and he will move mountains for truth.\""
          )
        }
      ],
      choicePrompt: () => L(
        "ЯКИЙ ПОРЯДОК ТЕОРЕТИЧНИХ РОЗБОРІВ ЗАПРОВАДИТИ В ЛАБОРАТОРІЇ «БІМБИ-1»?",
        "WHAT CHARTER DO YOU SET FOR OBJECT-404'S MORNING CHALKBOARD SEMINARS?"
      ),
      choices: () => [
        {
          label: L(
            "🗽 Відкрита кафедра сумління: біля дошки немає чинів, кожен молодший фізик має право сміливо помилятися й сперечатися з керівниками",
            "🗽 Open seminar of conscience: abolish rank at the chalkboard so every junior may hazard bold proofs and challenge directors freely"
          ),
          tag: L("🗽 Свобода +10 | Бімба +8% | Честь +8", "🗽 Liberty +10 | Bimba +8% | Dignity +8"),
          effects: { moral: 10, bimba: 8, dignity: 8, affection: { gena: 5, sofiya: 3 }, noRivalry: true },
          next: "lev_seminar_1_a"
        },
        {
          label: L(
            "🏛️ Захисний фільтр керівників: спершу ми з Бергером перевіряємо сміливі чернетки за зачиненими дверима, щоб жоден ревізор не назвав помилку «шкідництвом»",
            "🏛️ Protective two-door review: Berger and Bolbochan vet raw drafts privately first so no auditor ever twists a boy's error into sabotage"
          ),
          tag: L("🏛️ Порядок -10 | Підозра -6% | Бімба +7%", "🏛️ Order -10 | Suspicion -6% | Bimba +7%"),
          effects: { moral: -10, suspicion: -6, bimba: 7, affection: { gena: 4 }, noRivalry: true },
          next: "lev_seminar_1_b"
        }
      ]
    },

    lev_seminar_1_a: {
      bg: "lab",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Лагідна гордість", "Quiet Pride"), emote: "✨" },
            right: { char: "gena", mood: L("Чистий розрахунок", "Clean Derivation"), emote: "📐" }
          },
          speaker: "bolbochan",
          protagMood: L("Академічна свобода", "Academic Freedom"),
          text: L(
            "Я голосно оголошую правило київсько-копенгагенського семінару: перед крейдяною дошкою всі рівні, а єдиним цензором у цій залі є інтеграл Коші. Гена сам виходить і бездоганно завершує контурне інтегрування під схвальний кивок Софії.",
            "I announce the Kyiv-Copenhagen chalkboard rule aloud: rank stops at the threshold, and only Cauchy's integral holds veto power here. Gena steps back up and completes the contour residue cleanly under Sofiya's approving nod."
          )
        },
        {
          stage: {
            center: { char: "marta", mood: L("Чесна повага", "Grudging Respect"), emote: "👍" }
          },
          speaker: "marta",
          text: L(
            "Навіть гостра на язик Марта схвально клацає бігунком лінійки: «Непогано викрутився, П'ятаков. Збіжність у третьому знаку краща за мій вчорашній графік!»",
            "Even sharp-tongued Marta clicks her slide-rule cursor in salute: \"Tidy recovery, Pyatakov. Third-decimal convergence beats my own plot from yesterday!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Бергер задоволено торкається холодної люльки біля кутика вуст: «Бачите, Петре Миколайовичу? Варто зняти зі страху печатку державного закону — і навіть монастирська в'язниця починає дихати як справжній університет».",
            "Berger taps his unlit briar pipe against his palm with quiet joy: \"You see, Petro Mykolaiovych? Lift the lock of fear by half an inch, and even a prison monastery begins breathing like a true university.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    lev_seminar_1_b: {
      bg: "lab",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Розуміючий погляд", "Somber Understanding"), emote: "🕯️" },
            right: { char: "gena", mood: L("Вдячна зібраність", "Focused Discipline"), emote: "📋" }
          },
          speaker: "bolbochan",
          protagMood: L("Оберігаючий щит", "Protective Vigilance"),
          text: L(
            "Поки коридором не пройшов черговий наглядач, я власноруч витираю вологою губкою стовпчик із нульовим знаменником, залишаючи на дошці лише виправлений контур Бергера. Усі сирі гіпотези віднині проходять через мій сейф до офіційного журналу.",
            "Before the corridor sentry makes rounds, I wipe the zero-denominator column clean myself, leaving only Berger's corrected contour visible. From today, all raw conjectures pass through my locked drawer before touching numbered ledgers."
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена тихо збирає свої чернетки в пронумеровану теку: «Дякую, професоре Болбочан. Обіцяю двічі перевіряти кожен полюс, перш ніж виносити формулу на люди».",
            "Gena gathers his loose sheets carefully into his numbered folder: \"Thank you, Professor Bolbochan. I promise to check every boundary pole twice before putting chalk to public slate.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Бергер сумно, але з повагою киває мені: «У вовчі часи пастух мусить спершу лагодити огорожу, а вже потім хвалити пасовище. Ви бережете їхні голови, Петре — і я вам у цьому допоможу».",
            "Berger nods with somber respect: \"In wolfish winters a shepherd checks the fence posts before praising the pasture. You are keeping their young heads safe, Petro—and I shall help you stand watch.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // SEMINAR 2: THREE BLACKBALLS & KRAVCHUK'S SAFEGUARD
    // =========================================================================
    lev_seminar_2: {
      chapter: () => L(
        "ПРОФ. ЛЕВ БЕРГЕР • СЕМІНАР 2: ТРИ ЧОРНІ КУЛІ ТА ЗАМОК КРАВЧУКА",
        "PROF. LEV BERGER • SEMINAR 2: THREE BLACKBALLS & KRAVCHUK'S SAFEGUARD"
      ),
      bg: "barracks",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Нічна розмова", "Midnight Reflection"),
          text: L(
            "Опівнічна хуртовина глухо шурхотить об дощані віконниці нашого барака, поки в чавунній грубці тихо потріскує березовий жар. У вузькому колі світла пахне сушеними яблуками, тютюном і гарячим чаєм.",
            "Midnight snow hisses against the plank shutters of our specialists' barracks while birch embers purr inside the cast-iron stove. Within the amber lamp circle, dried apples, pipe leaf, and hot tea scent the air."
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Спокій біля вогню", "Fireside Serenity"), emote: "🕯️" },
            right: { char: "rajesh", mood: L("Щира цікавість", "Thoughtful Warmth"), emote: "☕" }
          },
          speaker: "rajesh",
          text: L(
            "Раджеш гріє долоні об бляшане горнятко й тихо питає: «Поясніть мені одну загадку, Леве Соломоновичу. Ваші роботи з релятивістського розсіювання цитували Дірак і Паулі в Цюриху — як ви досі не академік у власній країні?»",
            "Rajesh warms slim brown fingers around a tin mug and asks softly: \"Explain one riddle to me, Lev Solomonovych. Dirac and Pauli cited your relativistic scattering papers across Europe—how are you still unseated in Moscow's Academy?\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Бергер запалює сірник над чашечкою старої вересової люльки; у короткому спалаху його зморшкуваті повіки здригаються з тонкою, зовсім не злою єврейською іронією. Тонка цівка духмяного диму пнеться до сволока.",
            "Berger touches a wooden match to his worn briar bowl; in the brief flare his wrinkled eyelids crinkle with dry, unbitter Jewish irony. A thin ribbon of fragrant smoke curls toward the timber rafters."
          )
        },
        {
          speaker: "lev",
          text: L(
            "«О, Раджеше, мене висували тричі — можна сказати, я ветеран передпокою Академії наук! — лагідно усміхається старий професор. — У тридцять п'ятому молодий тоді Крутов шепотів у кулуарах, що у відділенні фізики забагато \"некорінних анкетних прізвищ\"».",
            "\"Oh, Rajesh, I was nominated three separate times—making me practically a veteran of the Academy coatroom!\" the old professor chuckles gently. \"In thirty-five, young Krutov whispered along the benches that physics already held too many 'cosmopolitan passport surnames.'\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київський спогад", "Kyiv Memory"),
          text: L(
            "«Я пам'ятаю ту осінню сесію, Леве Соломоновичу. Михайло Пилипович Кравчук повернувся тоді з Москви до Києва похмуріший за хмару, казав — у президії торгували кулями, мов квитками на бенефіс».",
            "\"I remember that autumn session well, Lev Solomonovych. Mykhailo Kravchuk returned from Moscow to Kyiv darker than a thundercloud, disgusted by careerists trading blackballs like theater tickets.\""
          )
        },
        {
          speaker: "lev",
          stage: { left: { char: "lev", mood: L("Непохитна пам'ять", "Unbroken Memory"), emote: "📜" } },
          text: L(
            "«Вдруге, восени тридцять сьомого, мені запропонували одностайне обрання за одну ніч, — голос Бергера стає тихішим за вітер за стіною. — Треба було лиш поставити підпис під колективним листом у газету проти заарештованих ленінградських колег».",
            "\"On the second ballot in autumn thirty-seven, an emissary offered unanimous election overnight,\" Berger's voice drops softer than the wind outside. \"All it cost was signing a collective newspaper denunciation branding our arrested Leningrad colleagues saboteurs.\""
          )
        },
        {
          speaker: "rajesh",
          stage: { right: { char: "rajesh", mood: L("Глибока повага", "Solemn Reverence"), emote: "🙏" } },
          text: L(
            "Раджеш повільно опускає горнятко: «І ви послали того посланця геть просто з порога своєї кафедри?»",
            "Rajesh lowers his tin mug slowly: \"And you sent the emissary straight back down your department stairs?\""
          )
        },
        {
          music: "tender",
          speaker: "lev",
          text: L(
            "«Навіть чаю йому не запропонував — гріх псувати заварку, — спокійно струшує попіл у піддувало Бергер. — Мій дід, старий палітурник із Бердичева, казав: мундир шиють у відомстві на сезон, а зі своїм ім'ям людині лягати в землю».",
            "\"I didn't even waste good tea leaves on him,\" Berger taps grey ash calmly onto the iron hearth. \"My grandfather, an old Berdychiv bookbinder, taught me: ministries tailor uniforms by the season, whereas a man carries his own name into the earth.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "«А на третьому голосуванні в тридцять дев'ятому крісло, дачу в Передєлкіні й орден отримав сам Крутов, — додає Бергер без тіні заздрості. — Щоправда, дванадцяту сторінку своєї доповіді він списав із моєї леми дисперсії разом із друкарською помилкою!»",
            "\"By the third ballot in thirty-nine, Krutov himself took the Academician's chair, ribbon, and Peredelkino dacha,\" Berger adds without a trace of rancor. \"Though page twelve of his inaugural address copied my dispersion lemma right down to a typesetting typo!\""
          )
        },
        {
          speaker: "rajesh",
          stage: { right: { char: "rajesh", mood: L("Братня мудрість", "Kindred Conviction"), emote: "✨" } },
          text: L(
            "«Як Рабіндранат Тагор, коли повернув британському віцекоролю лицарський титул після розстрілу в Амрітсарі! — тихо вигукує Раджеш. — Звання належать комітетам, професоре, а сумління належить тільки нам».",
            "\"Just as Rabindranath Tagore returned his British knighthood to the Viceroy after the Amritsar massacre!\" Rajesh whispers with shining eyes. \"Titles belong to committees, Professor, whereas conscience belongs exclusively to us.\""
          )
        },
        {
          speaker: "lev",
          stage: { left: { char: "lev", mood: L("Таємниця вченого", "Confidential Gravity"), emote: "🔑" } },
          text: L(
            "Бергер нахиляється ближче до мене, знижуючи голос до шепоту: «За місяць до свого арешту в Києві ваш учитель Кравчук надіслав мені відбиток статті про матриці моментів із олівцевою приміткою на берегах, Петре».",
            "Berger leans closer to my bunk, dropping his voice beneath the stove's crackle: \"One month before his arrest in Kyiv, Petro, your teacher Kravchuk mailed me an offprint on moment matrices penciled along the inner margin.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Миттєве осяяння", "Sudden Recognition"),
          text: L(
            "Серце пропускає удар — я впізнаю хід думки вчителя з півслова: «Нелінійний інваріант стійкості решітки! Якщо закласти його в геометрію сповільнювача \"Бімби-1\", систему неможливо розігнати без нашого парного ключа власних значень!»",
            "My pulse catches as I recognize my mentor's handiwork instantly: \"His non-linear lattice stability invariant! Woven into Bimba-1's moderator geometry, nobody can force supercritical excursion without holding our coupled eigenvalue key!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Саме так, друже мій, — тепло киває Бергер крізь сивий димок люльки. — Поки кар'єристи на кшталт Крутова женуться за медалями, математичний запобіжник Кравчука не дозволить їм перетворити нашу працю на сліпу катастрофу».",
            "\"Precisely so, my dear friend,\" Berger nods warmly through a halo of pipe smoke. \"While careerists like Krutov scramble after medals, Kravchuk's mathematical safeguard prevents reckless hands from turning our reactor into catastrophe.\""
          )
        },
        {
          protagMood: L("Тихе братерство", "Quiet Brotherhood"),
          text: L(
            "Ми втрьох стиха цокаємося бляшаними кухлями біля вистигаючої грубки. Київ, Бердичів і Калькутта тримають цієї ночі спільну варту, якої не здатна скасувати жодна президія.",
            "The three of us clink tin mugs softly beside the dimming embers. Kyiv, Berdychiv, and Calcutta stand a shared midnight watch that no Moscow presidium can blackball or dissolve."
          )
        }
      ],
      choicePrompt: () => L(
        "ЯК ВБУДУВАТИ МАТЕМАТИЧНИЙ ЗАПОБІЖНИК МИХАЙЛА КРАВЧУКА В ПРОЄКТ «БІМБИ-1»?",
        "HOW DO YOU INTEGRATE KRAVCHUK'S MATHEMATICAL SAFEGUARD INTO BIMBA-1?"
      ),
      choices: () => [
        {
          label: L(
            "🗽 Жива пам'ять школи: відкрито викласти метод матриць Кравчука нашій групі, зберігши чесне ім'я репресованого вчителя в робочих зошитах",
            "🗽 Living scientific lineage: teach Kravchuk's moment-matrix safeguard openly to our team and write our exiled teacher's true name in the notebooks"
          ),
          tag: L("🗽 Свобода +10 | Бімба +8% | Честь +8", "🗽 Liberty +10 | Bimba +8% | Dignity +8"),
          effects: { moral: 10, bimba: 8, dignity: 8, affection: { rajesh: 5 }, noRivalry: true },
          next: "lev_seminar_2_a"
        },
        {
          label: L(
            "🏛️ Невидимий замок двох ключів: зашифрувати інваріант як безіменну «Граничну лему IV», відому лише нам із Бергером, щоб убезпечити молодь",
            "🏛️ Invisible dual-key lock: disguise the invariant as unnamed 'Boundary Lemma IV' held solely by Petro and Berger so juniors stay shielded"
          ),
          tag: L("🏛️ Порядок -10 | Підозра -6% | Бімба +7%", "🏛️ Order -10 | Suspicion -6% | Bimba +7%"),
          effects: { moral: -10, suspicion: -6, bimba: 7, affection: { rajesh: 4 }, noRivalry: true },
          next: "lev_seminar_2_b"
        }
      ]
    },

    lev_seminar_2_a: {
      bg: "barracks",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Зворушена шана", "Deeply Moved"), emote: "🕯️" },
            right: { char: "rajesh", mood: L("Шляхетний тост", "Solemn Toast"), emote: "☕" }
          },
          speaker: "bolbochan",
          protagMood: L("Вірність учителю", "Filial Loyalty"),
          text: L(
            "Розгорнувши головний розрахунковий зошит на свіжій сторінці, я чітким чорнильним почерком виводжу заголовок: *«Теорема стійкості М. П. Кравчука (Київ, 1936)»*. Жоден цензорський штамп не викреслить учителя з його власної науки.",
            "Opening our master calculation ledger to a fresh leaf, I inscribe in steady fountain ink: *Stability Theorem of M. P. Kravchuk (Kyiv, 1936)*. No censor's stamp will erase my teacher from his own mathematics."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш піднімає кухоль до світла лампи: «За вчителів Києва, Бердичева й Бенгалії, чиї теореми переживуть усіх наглядачів цього століття!»",
            "Rajesh lifts his mug toward the lantern wick: \"To the teachers of Kyiv, Berdychiv, and Bengal—whose theorems shall outlive every warden of this century!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Окуляри Бергера ледь помітно пітніють від тепла грубки: «Дякую тобі, Петре. Ім'я, вимовлене вголос учнями серед зими — це вже половина вибореної свободи».",
            "Berger's spectacles mist faintly beside the warm iron stove: \"Thank you, Petro. A teacher's name spoken aloud by brave pupils in dead winter is already half of freedom won.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    lev_seminar_2_b: {
      bg: "barracks",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Мовчазна згода", "Sworn Custodian"), emote: "🔑" },
            right: { char: "rajesh", mood: L("Надійний вартовий", "Quiet Sentinel"), emote: "✨" }
          },
          speaker: "bolbochan",
          protagMood: L("Холодний розрахунок", "Disciplined Secrecy"),
          text: L(
            "Ми з Бергером розкладаємо інваріант Кравчука на дві пов'язані крайові умови під нейтральною назвою *«Допоміжна лема IV»*. Навіть якщо московська ревізія вилучить зошити, ніхто не знайде забороненого київського прізвища й не зламає замок самотужки.",
            "Berger and I split Kravchuk's invariant across two coupled boundary terms labeled simply *Auxiliary Lemma IV*. Even if Moscow auditors seize every workbook tomorrow, they will find neither the forbidden Kyiv surname nor a way past the lock."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш тихо причиняє заслінку грубки, гасячи зайві відблиски на віконниці: «Ваша таємниця залишиться між цими стінами, друзі мої. Часом тиша захищає істину краще за прапор».",
            "Rajesh slides the stove damper shut, dimming stray light along the frosted shutter: \"Your cipher stays inside these timbers, my friends. Some nights silence shelters truth better than a banner.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Старий професор міцно стискає моє зап'ястя: «Двоє хранителів надійніші за будь-який сейф, Петре. Михайло Пилипович схвалив би нашу витримку».",
            "The old professor clasps my wrist firmly: \"Two sworn keepers outlast any iron safe, Petro. Mykhailo Pylypovych himself would approve our discipline.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // SEMINAR 3: THE SEVENTH-DECIMAL CANARY TRAP
    // =========================================================================
    lev_seminar_3: {
      chapter: () => L(
        "ПРОФ. ЛЕВ БЕРГЕР • СЕМІНАР 3: ПАСТКА СЬОМОГО ЗНАКУ ПІСЛЯ КОМИ",
        "PROF. LEV BERGER • SEMINAR 3: THE SEVENTH-DECIMAL CANARY TRAP"
      ),
      bg: "lab",
      music: "mystery",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Холодна настороженість", "Noir Alertness"),
          text: L(
            "Вечірній дзвінок давно відлунав під склепіннями монастиря, та біля бічної дошки я помічаю свіжий слід стертого крейдяного пилу. У нічному журналі чергувань немає жодного підпису після двадцять першої нуль-нуль.",
            "The evening shift bell faded long ago beneath the monastery vaults, yet beside the secondary slate I spot fresh smears in the chalk dust. Nobody signed the night-access register after twenty-one hundred hours."
          )
        },
        {
          stage: {
            left: { char: "sofiya", mood: L("Стривожений шепіт", "Anxious Whisper"), emote: "🕵️" },
            right: { char: "marta", mood: L("Лютий прищур", "Fierce Scowl"), emote: "💢" }
          },
          speaker: "sofiya",
          text: L(
            "Софія стишує голос біля аналітичних терезів: «Петре Миколайовичу, вже вдруге за місяць шифрограма академіка Крутова з Москви вимагає звіту про поправки, які ми накидали крейдою лише напередодні ввечері!»",
            "Sofiya lowers her voice beside the analytical balance: \"Petro Mykolaiovych, twice this month Academician Krutov's Moscow telegrams have demanded figures on sub-critical corrections we only sketched in chalk the night before!\""
          )
        },
        {
          speaker: "marta",
          text: L(
            "Марта глухо стукає розвідним ключем об долоню: «Хтось із наших ночами списує дошку для Крутова! Дайте мені пів години й мідний дріт під порогом — вранці ваш стукач \"Сова\" шкутильгатиме на обидві ноги!»",
            "Marta slaps a brass spanner against her palm: \"Someone inside is copying our slates after lights-out for Krutov! Give me thirty minutes and a tripwire—by breakfast your precious 'Sova' will be limping on both ankles!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Крижана витримка", "Measured Restraint"),
          text: L(
            "«Жодних дротів і взаємних обшуків, Марто. Варто посіяти в шарашці полювання на відьом — і підозра розвалить нашу команду швидше за будь-якого слідчого».",
            "\"No tripwires and no locker searches, Marta. Sow a witch-hunt inside a sharashka, and mutual paranoia will shatter our crew faster than any interrogator.\""
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Тонка усмішка", "Sherlockian Twinkle"), emote: "👓" },
            center: { char: "sofiya", mood: L("Уважний погляд", "Keen Attention"), emote: "👀" },
            right: { char: "marta", mood: L("Скептичний інтерес", "Skeptical Curiosity"), emote: "🔧" }
          },
          speaker: "lev",
          text: L(
            "Від архівної шафи неквапно підходить професор Бергер, протираючи круглі окуляри батистовою хустинкою: «Петро Миколайович має цілковиту рацію. Навіщо ставити грубі капкани в темряві, коли в нас є сьомий знак після коми?»",
            "From the archive cabinet strolls Professor Berger, polishing his round spectacles with a linen square: \"Petro Mykolaiovych is entirely right. Why set clumsy bear-traps in the dark when mathematics grants us the seventh decimal place?\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Старі видавці логарифмічних таблиць у Бердичеві й Лейпцигу ловили плагіаторів дуже просто, — лагідно пояснює Бергер. — Вони друкували в останньому розряді одну-єдину нешкідливу хибну цифру, яка не псувала мостів, але видавала злодія з головою».",
            "\"Nineteenth-century publishers of logarithmic tables in Berdychiv and Leipzig caught pirates effortlessly,\" Berger explains gently. \"They planted one harmless false digit in the final decimal place—too tiny to buckle a bridge, yet unmistakable as a fingerprint.\""
          )
        },
        {
          music: "lab",
          speaker: "lev",
          stage: { left: { char: "lev", mood: L("Віртуозний хід", "Masterful Gambit"), emote: "📐" } },
          text: L(
            "Підійшовши до відкритої дошки, Лев Соломонович виводить витончений допоміжний інтеграл альбедо графітового відбивача. Наприкінці коефіцієнта дифузії він старанно креслить сталу: *0,4172809*.",
            "Stepping to the open chalkboard, Lev Solomonovych writes a graceful auxiliary albedo integral for our graphite reflector. At the tail of the diffusion constant he carefully chalks the figure *0.4172809*."
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Миттєвий підрахунок!", "Instant Calculation!"), emote: "✨" } },
          text: L(
            "Очі Софії спалахують захватом після трьох секунд усного рахунку: «Залишковий член Ейлера–Маклорена насправді закінчується на три, а не на дев'ять! Для реактивності різниця нульова — зате в чужій доповіді ця дев'ятка світитиметься, мов радій!»",
            "Sofiya's eyes light up after three seconds of mental arithmetic: \"The true Euler-Maclaurin remainder ends in three, not nine! Physically it alters reactivity by zero—yet inside a stolen Moscow memo that nine will glow like radium!\""
          )
        },
        {
          speaker: "marta",
          stage: { right: { char: "marta", mood: L("Хижий захват!", "Wicked Delight!"), emote: "🔥" } },
          text: L(
            "Марта захоплено присвистує: «Свята Праго, пане професоре! Якщо \"Сова\" перепише дошку сьогодні вночі, Крутов сам пришле нам цю дев'ятку у наступній директиві з власним підписом!»",
            "Marta lets out an admiring low whistle: \"Holy Prague, Herr Professor! If 'Sova' copies the slate tonight, Krutov himself will mail that exact nine straight back to us over his own signature!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Криптографічна точність", "Cryptographic Precision"),
          text: L(
            "Я беру крейду й додаю київський штрих до пастки Бергера: «Більше того — залишимо різні останні цифри у трьох секторах: дев'ятку тут, сімку в дозиметричній ніші й п'ятірку в креслярській. Так ми дізнаємося, яким саме ключем відчиняли двері».",
            "I pick up chalk to add a Kyiv refinement to Berger's trap: \"Better still—we vary that seventh digit across three rooms: nine in the nave, seven in dosimetry, five in drafting. The echoed digit will pinpoint which key entered after midnight.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Бергер схвально киває, ховаючи крейду до кишені жилета: «Жодного приниження чесних людей, жодного страху в колективі. Чиста математична інваріантність змусить донощика розписатися у власному доносі».",
            "Berger nods in quiet admiration, slipping the chalk into his waistcoat pocket: \"Zero humiliation of honest colleagues, zero poison inside our family. Pure mathematical invariance compels the plagiarist to sign his own confession.\""
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Лагідний спокій", "Fatherly Calm"), emote: "🕯️" },
            center: { char: "sofiya", mood: L("Невимушений вигляд", "Composed Calm"), emote: "📋" },
            right: { char: "gena", mood: L("Сонна старанність", "Sleepy Diligence"), emote: "🧥" }
          },
          speaker: "gena",
          text: L(
            "У дверях з'являється заспаний Гена в напівзастебнутій шинелі: «Леве Соломоновичу, професоре Болбочан — витерти західну дошку перед здачею ключів черговому, як завжди?»",
            "Sleepy-eyed Gena pokes his head in with his greatcoat half-buttoned: \"Lev Solomonovych, Professor Bolbochan—shall I sponge the west chalkboard clean before handing keys to the duty guard?\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Лев Соломонович по-батьківськи торкається Гениного плеча: «Не треба сьогодні, Геночко — залиш допоміжний ряд до ранкової звірки й біжи вечеряти, поки каша ще тепла».",
            "Lev Solomonovych rests a warm hand on Gena's shoulder: \"Leave tonight's auxiliary series standing for morning check, Genochka—run along to supper before the buckwheat cools.\""
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Тиха проникливість", "Quiet Acumen"), emote: "✨" },
            center: null,
            right: null
          },
          speaker: "lev",
          text: L(
            "Коли кроки юнака стихають, Бергер гасить верхнє світло й тихо каже мені: «Шпигуни поважають замки й револьвери, Петре, але ніколи не поважають сьомий знак після коми. І ця сліпота завжди буде нашим щитом».",
            "Once the boy's footsteps fade, Berger switches off the overhead bulbs and murmurs: \"Informers respect padlocks and pistols, Petro, yet they never respect the seventh decimal place. That arrogance will always be our shield.\""
          )
        }
      ],
      choicePrompt: () => L(
        "КОМУ ДОВІРИТИ ТАЄМНИЦЮ МАТЕМАТИЧНОЇ «КАНАРКОВОЇ ПАСТКИ» ПРОТИ АГЕНТА «СОВА»?",
        "WHO INSIDE THE LAB SHOULD KNOW ABOUT BERGER'S SEVENTH-DECIMAL CANARY TRAP?"
      ),
      choices: () => [
        {
          label: L(
            "🗽 Довіра вузького кола: посвятити Софію, Марту й Раджеша у принцип мічених цифр, щоб між друзями не виникло жодної тіні підозри",
            "🗽 Circle of open trust: brief Sofiya, Marta, and Rajesh transparently on the tagged decimals so loyal friends never feel secretly tested"
          ),
          tag: L("🗽 Свобода +10 | Бімба +8% | Честь +8", "🗽 Liberty +10 | Bimba +8% | Dignity +8"),
          effects: { moral: 10, bimba: 8, dignity: 8, affection: { sofiya: 4, marta: 4 }, noRivalry: true },
          next: "lev_seminar_3_a"
        },
        {
          label: L(
            "🏛️ Сувора конспірація двох: залишити точні коди трьох секторів виключно між мною та Бергером, не обтяжуючи команду небезпечним знанням",
            "🏛️ Two-man compartmentalization: keep the exact three-room digit key strictly between Bolbochan and Berger so nobody else carries perilous knowledge"
          ),
          tag: L("🏛️ Порядок -10 | Підозра -6% | Бімба +7%", "🏛️ Order -10 | Suspicion -6% | Bimba +7%"),
          effects: { moral: -10, suspicion: -6, bimba: 7, affection: { sofiya: 3 }, noRivalry: true },
          next: "lev_seminar_3_b"
        }
      ]
    },

    lev_seminar_3_a: {
      bg: "lab",
      music: "lab",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Світла згода", "Warm Accord"), emote: "📐" },
            center: { char: "sofiya", mood: L("Тверда рішучість", "Quiet Resolve"), emote: "✨" },
            right: { char: "marta", mood: L("Бойове братерство", "Loyal Grit"), emote: "🤝" }
          },
          speaker: "bolbochan",
          protagMood: L("Відкрите плече", "Candid Solidarity"),
          text: L(
            "Зачинивши двері нави, я коротко посвячую Софію, Марту й запрошеного Раджеша в усі три контрольні цифри. Ніхто з перевірених друзів не повинен почуватися піддослідним у власному домі.",
            "Bolting the inner nave door briefly, I share all three sector tag digits openly with Sofiya, Marta, and Rajesh. None of our proven companions should ever feel secretly baited inside our own sanctuary."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія з полегшенням стискає мій лікоть: «Дякую за довіру, Петре. Відзавтра я звірятиму кожну вхідну телеграму з Москви на ці три хвости!»",
            "Sofiya touches my sleeve with quiet relief: \"Thank you for trusting us, Petro. Starting tomorrow I will check every incoming Moscow circular for those three decimal tails!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Бергер тепло всміхається під зеленим абажуром: «Справжня солідарність вчених сильніша за будь-яку агентурну сітку, друзі мої. Тепер нехай цифри працюють за нас».",
            "Berger smiles beneath the green glass lampshade: \"Honest solidarity among scholars outlasts every spy network ever spun, my friends. Now let the decimals stand night watch for us.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    lev_seminar_3_b: {
      bg: "lab",
      music: "mystery",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Мовчазна точність", "Silent Precision"), emote: "🔑" }
          },
          speaker: "bolbochan",
          protagMood: L("Холодна конспірація", "Noir Discipline"),
          text: L(
            "Провівши дівчат до виходу, ми з Бергером залишаємося в порожній залі на три хвилини й потай змінюємо контрольні цифри у двох сусідніх кімнатах. Що менше людей знає ключ пастки, то безпечніший їхній сон під час допиту.",
            "After seeing Sofiya and Marta out to the cloister walk, Berger and I linger three quiet minutes to alter the two side-room constants alone. The fewer hearts hold a counter-espionage key, the safer they remain under questioning."
          )
        },
        {
          speaker: "lev",
          text: L(
            "Лев Соломонович ховає записник із шифром за підкладку футляра для окулярів: «Сувора наука конспірації, Петре. Гірко берегти таємниці від своїх, але їхня безпека дорожча».",
            "Lev Solomonovych slips the tiny cipher slip beneath the velvet lining of his spectacle case: \"A stern craft, Petro. Keeping secrets even from friends tastes bitter, yet shielding them comes first.\""
          )
        },
        {
          protagMood: L("Нічна варта", "Silent Watch"),
          text: L(
            "Клацає важкий замок лабораторних дверей. У темній монастирській наві залишаються тільки місячне проміння на кахлях і три невинні цифри, що чекають на нічного гостя.",
            "The heavy iron lock clicks shut behind us. Inside the darkened nave remain only moonlight across cold flagstones and three innocent seventh-decimal digits waiting for a midnight thief."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // SEMINAR 4: TWELVE NAMES IN THE FLYLEAF & COPENHAGEN 1934
    // =========================================================================
    lev_seminar_4: {
      chapter: () => L(
        "ПРОФ. ЛЕВ БЕРГЕР • СЕМІНАР 4: ДВАНАДЦЯТЬ ІМЕН НА ФОРЗАЦІ ТА КОПЕНГАГЕН 1934-ГО",
        "PROF. LEV BERGER • SEMINAR 4: TWELVE NAMES IN THE FLYLEAF & COPENHAGEN 1934"
      ),
      bg: "lab",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Вечірня тиша", "Late-Night Stillness"),
          text: L(
            "Лютнева завірюха б'ється у свинцеві палітурки монастирських вікон, вимітаючи подвір'я до чорного льоду. Зміна давно розійшлася по бараках, і лише одна латунна лампа світиться над кутовим столом професора Бергера.",
            "A February gale rattles the leaded monastery panes, scouring the courtyard down to black ice. Everyone else has turned in for the night; only a single brass gooseneck lamp glows above Professor Berger's desk."
          )
        },
        {
          stage: {
            center: { char: "lev", mood: L("Глибока задума", "Quiet Vigil"), emote: "🕯️" }
          },
          protagMood: L("Шаноблива увага", "Quiet Reverence"),
          text: L(
            "Старий учений сидить нерухомо перед потертим шкіряним томом таблиць Янке–Емде, двічі прошитим суворою палітурною ниткою. Коли я ставлю перед ним склянку гарячого чаю, мій погляд падає на розгорнутий передній форзац.",
            "The old physicist sits motionless before a battered leather volume of Jahnke-Emde function tables, its spine restitched twice in linen thread. As I set hot tea beside his hand, my gaze falls across the open front flyleaf."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Стиснуте серце", "Tightened Throat"),
          text: L(
            "На пожовклому папері дрібним каліграфічним тушевим почерком виведено дванадцять молодих імен, міст і років — між тридцять сьомим і сорок другим.",
            "Inscribed across the yellowed endpaper in microscopic calligraphic India ink stand twelve young names, cities, and years spanning 1937 through 1942."
          )
        },
        {
          speaker: "lev",
          text: L(
            "Бергер обережно торкається списку кінчиком пальця, не підводячи голови: «Мої найкращі аспіранти з Ленінграда, Києва й Харкова, Петре. Кожен із цих дванадцятьох мав би сьогодні очолювати університетську кафедру».",
            "Berger traces the margin gently with one fingertip without looking up: \"My finest graduate pupils from Leningrad, Kyiv, and Kharkiv, Petro. Every one of these twelve ought to be holding a university chair today.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Четверо зникли на північних етапах у тридцять сьомому й тридцять восьмому за те, що не вміли брехати на зборах, — тихо продовжує він. — Троє полягли під Лугою в липні сорок першого в народному ополченні з гвинтівками часів Порт-Артура».",
            "\"Four vanished into northern camp transports in thirty-seven and thirty-eight because they refused to lie at institute hearings,\" he murmurs. \"Three fell in the July forty-one militia trenches outside Luga clutching rifles older than themselves.\""
          )
        },
        {
          speaker: "lev",
          stage: { center: { char: "lev", mood: L("Невимовний біль", "Unspoken Grief"), emote: "💧" } },
          text: L(
            "Голос старого професора ледь чутно тремтить біля нижніх рядків: «А ось ці двоє — мої юні племінники-математики, які поїхали на літо до рідні під Кам'янець-Подільський. У серпні сорок першого їх розстріляли нацисти разом із усім містечком».",
            "His voice catches almost imperceptibly near the bottom lines: \"And these last two were my young mathematician cousins visiting family near Kamianets-Podilskyi. Nazi Einsatzgruppen shot them alongside the entire shtetl in August forty-one.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Спільна рана", "Shared Mourning"),
          text: L(
            "Я мовчки схиляю голову, згадуючи порожні лави київського семінару Кравчука й сірі коридори Лук'янівської в'язниці: «Два молоти били по одному поколінню з обох боків, Леве Соломоновичу».",
            "I bow my head silently, remembering the emptied benches of Kravchuk's Kyiv seminar and Lukianivka prison's grey corridors: \"Two anvils striking the very same generation from east and west, Lev Solomonovych.\""
          )
        },
        {
          music: "lullaby",
          speaker: "lev",
          stage: { center: { char: "lev", mood: L("Далекий берег", "Distant Memory"), emote: "🌊" } },
          text: L(
            "Бергер знімає окуляри й втомлено протирає повіки: «Знаєш, Петре, у квітні тридцять четвертого — під час мого останнього закордонного відрядження — ми дві години гуляли з Нільсом Бором уздовж набережної Лангелініє в Копенгагені».",
            "Berger removes his spectacles and rubs tired eyelids: \"Do you know, Petro, in April thirty-four—my final permitted trip abroad—Niels Bohr walked with me for two hours along Copenhagen's Langelinie seawall.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Бор уже тоді бачив, яка чорна гроза насувається на Європу й на нашу країну, — згадує Лев Соломонович. — Він делікатно поклав мені в кишеню запрошення на постійну кафедру в його інституті й оплачений квиток на пароплав через Стокгольм».",
            "\"Bohr already saw what dark thunderheads were gathering across both Germany and Russia,\" Lev Solomonovych recalls softly. \"He slipped a permanent Blegdamsvej fellowship letter and a prepaid Stockholm steamer ticket into my coat pocket.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тихе питання", "Quiet Question"),
          text: L(
            "«Ви могли пити ранкову каву в Копенгагені або Принстоні поруч із Ейнштейном і Паулі. Що змусило вас сісти у східний поїзд на Негорелоє?»",
            "\"You could have been drinking morning coffee in Copenhagen or Princeton beside Einstein and Pauli. What made you board the eastbound express back across the Soviet frontier?\""
          )
        },
        {
          speaker: "lev",
          stage: { center: { char: "lev", mood: L("Совість учителя", "Shepherd's Vow"), emote: "🕯️" } },
          text: L(
            "Він знову дивиться на шкіряний форзац: «У вівторок о дев'ятій ранку на мою лекцію з квантової електродинаміки чекали шістнадцятеро двадцятирічних дітей, Петре. Половина з них мала \"неправильні\" анкети, і крім моєї спини між ними й чистками не стояв ніхто».",
            "He looks back down at the leather flyleaf: \"Sixteen twenty-year-old students were waiting for my Tuesday nine-o'clock quantum electrodynamics lecture, Petro. Half carried 'bad' family dossiers, and nothing stood between them and institute purges except my back.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Капітан не сідає в данський рятувальний човен, поки його учні замкнені в трюмі, — просто каже Бергер. — Дванадцятьох я не вберіг... але дев'ятьох інших устиг перевести в тихі провінційні обсерваторії, і вони живі досі».",
            "\"A captain does not step into a Danish lifeboat while his pupils remain below decks,\" Berger says simply. \"Twelve I could not save... yet nine others I managed to transfer to quiet provincial observatories, and all nine live today.\""
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Батьківське тепло", "Fatherly Trust"), emote: "✨" }
          },
          speaker: "lev",
          text: L(
            "Він кладе теплу суху долоню мені на передпліччя, киваючи на охайні стоси зошитів Софії, Гени й Марти: «І дивлячись, як ти затуляєш собою нашу молодь тут, за дротом Об'єкта-404 — я жодної хвилини не шкодую, що повернув тоді Нільсові той квиток».",
            "He rests a warm hand on my forearm, glancing toward Sofiya's, Gena's, and Marta's stacked workbooks: \"And watching how you shield our young people behind Object-404's wire, Petro—I do not regret returning Niels's steamer ticket for a single instant.\""
          )
        },
        {
          protagMood: L("Непорушна обітниця", "Silent Oath"),
          text: L(
            "Щоночі Бергер перечитує дванадцять імен пошепки, щоб жодне з них не перетворилося на суху статистику. А щоранку стає до дошки так, ніби вільне майбутнє для живих уже почалося.",
            "Every night Berger reads the twelve names aloud in a whisper so not one dissolves into faceless statistics. And every morning he steps to the slate as though a free future for the living has already begun."
          )
        }
      ],
      choicePrompt: () => L(
        "ЯК УШАНУВАТИ ПАМ'ЯТЬ ДВАНАДЦЯТЬОХ УЧНІВ БЕРГЕРА В НАШІЙ ПРАЦІ?",
        "HOW DO YOU HONOR THE TWELVE NAMES IN BERGER'S FLYLEAF?"
      ),
      choices: () => [
        {
          label: L(
            "🗽 Самвидав-меморіал: переписати всі дванадцять імен на титульний аркуш наших підпільних лекцій, щоб вільні фізики майбутнього знали кожного поіменно",
            "🗽 Samizdat dedication leaf: inscribe all twelve lost pupils onto the front page of our underground physics notebooks so future scholars read every name"
          ),
          tag: L("🗽 Свобода +10 | Бімба +8% | Честь +8 | Самвидав +1", "🗽 Liberty +10 | Bimba +8% | Dignity +8 | Samizdat +1"),
          effects: { moral: 10, bimba: 8, dignity: 8, samizdat: 1, noRivalry: true },
          next: "lev_seminar_4_a"
        },
        {
          label: L(
            "🏛️ Живий щит для живих: переписати графік небезпечних пускових змін на власне ім'я, заприсягнувшись, що на цьому форзаці ніколи не з'явиться тринадцятий рядок",
            "🏛️ Shield the living first: reassign every hazardous criticality shift onto your own signature so a thirteenth name never touches Berger's flyleaf"
          ),
          tag: L("🏛️ Порядок -10 | Підозра -6% | Бімба +7%", "🏛️ Order -10 | Suspicion -6% | Bimba +7%"),
          effects: { moral: -10, suspicion: -6, bimba: 7, noRivalry: true },
          next: "lev_seminar_4_b"
        }
      ]
    },

    lev_seminar_4_a: {
      bg: "lab",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          item: "samizdat_book",
          stage: {
            center: { char: "lev", mood: L("Світлі сльози", "Glistening Pride"), emote: "📕" }
          },
          speaker: "bolbochan",
          protagMood: L("Літописець пам'яті", "Keeper of Names"),
          text: L(
            "Діставши зі сховку наш захалявний самвидавний зошит, я каліграфічно переношу всі дванадцять імен із Ленінграда, Києва, Харкова й Кам'янця на першу сторінку поруч із ім'ям Михайла Кравчука.",
            "Drawing our hidden linen-bound samizdat notebook from beneath the floorboard, I copy all twelve names from Leningrad, Kyiv, Kharkiv, and Kamianets onto the dedication leaf beside Mykhailo Kravchuk."
          )
        },
        {
          item: null,
          speaker: "lev",
          text: L(
            "Лев Соломонович повільно проводить пальцями по свіжому чорнилу крізь затуманені скельця: «Кращого пам'ятника їм не поставили б і в самому Копенгагені, Петре. Поки їх читають — вони серед нас».",
            "Lev Solomonovych touches the drying ink gently through misted lenses: \"Niels Bohr himself could raise no nobler monument in Copenhagen, Petro. So long as young eyes read these pages, our children remain among the living.\""
          )
        },
        {
          protagMood: L("Тихе світло", "Unbroken Flame"),
          text: L(
            "За свинцевими шибками лютує уральська завірюха, але маленька лампа на кутовому столі горить рівно й безстрашно до самого світанку.",
            "Beyond the leaded glass the Ural blizzard rages on, yet the single brass lamp on Berger's corner desk burns steady and unafraid till dawn."
          )
        }
      ],
      next: "week_after_weekday"
    },

    lev_seminar_4_b: {
      bg: "lab",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          stage: {
            center: { char: "lev", mood: L("Глибока вдячність", "Solemn Gratitude"), emote: "🕯️" }
          },
          speaker: "bolbochan",
          protagMood: L("Залізна відповідальність", "Quiet Command"),
          text: L(
            "Я дбайливо згортаю шкіряну палітурку таблиць і присовую графік березневих стендових випробувань. Усі зміни з підвищеним нейтронним фоном і політичним ризиком я викреслюю навпроти прізвищ Гени й Софії, вписуючи власний підпис.",
            "Closing the battered leather boards gently, I pull next month's assembly roster across the blotter. Beside every high-flux test and politically exposed sign-off, I strike out Gena's and Sofiya's names and write my own."
          )
        },
        {
          speaker: "lev",
          text: L(
            "Бергер довго дивиться на виправлений графік і тихо киває: «Найвища шана мертвим, Петре — не віддати жодної живої душі тим самим жорнам. Але бережи й себе, прошу тебе».",
            "Berger studies the amended duty sheet for a long moment and nods softly: \"The highest tribute to the dead, Petro, is refusing those millstones a single living soul more. Only promise you will guard yourself too.\""
          )
        },
        {
          protagMood: L("Пліч-о-пліч", "Shoulder to Shoulder"),
          text: L(
            "Замкнувши сейф на два оберти, ми вдвох виходимо в морозний монастирський двір — два вперті вартові над чужою молодістю.",
            "Turning the iron safe key twice, we walk out together across the frozen cloister—two stubborn sentinels keeping watch over another generation's youth."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // SEMINAR 5: THREE CHALK LINES IN STOLOVAYA NO. 1
    // =========================================================================
    lev_seminar_5: {
      chapter: () => L(
        "ПРОФ. ЛЕВ БЕРГЕР • СЕМІНАР 5: ТРИ РЯДКИ КРЕЙДОЮ В ЇДАЛЬНІ №1",
        "PROF. LEV BERGER • SEMINAR 5: THREE CHALK LINES IN STOLOVAYA NO. 1"
      ),
      bg: "cafeteria",
      music: "tango",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Обідня пауза", "Midday Composure"),
          text: L(
            "Опівдні в комбінатській їдальні №1 алюмінієві ложки мирно дзеленчать об миски з перловим супом, аж раптом подвійні двері розчахуються навстіж. До зали в супроводі референтів крокує академік Крутов у бобровому комірі й із золотим значком лауреата на лацкані.",
            "At noon inside Combine Stolovaya No. 1, aluminium spoons clink peacefully against barley-soup bowls until the double doors bang wide. In strides Academician Krutov wearing a beaver-collared Moscow coat and a gleaming prize medal on his lapel."
          )
        },
        {
          item: "ribs",
          stage: {
            center: { char: "krutov", mood: L("Чванливий тиск", "Pompous Bluster"), emote: "🎖️" }
          },
          speaker: "krutov",
          text: L(
            "Начальницьку тацю з копченими реберцями спецпайка ставлять просто на наш довгий стіл, а Крутов гучно ляскає сап'яновою текою по клейонці: «Болбочан! І ви, консультанте Бергер! Підійдіть сюди при всіх — маємо термінову директиву з Москви!»",
            "An orderly sets a special-ration platter of smoked ribs down on our oilcloth table while Krutov slaps a morocco-leather portfolio beside it: \"Bolbochan! And you, Consultant Berger! Step front and center—Moscow wants immediate compliance!\""
          )
        },
        {
          item: null,
          stage: {
            left: { char: "lev", mood: L("Незворушна гідність", "Serene Dignity"), emote: "👓" },
            center: { char: "krutov", mood: L("Владна вимога", "Imperious Demand"), emote: "📋" },
            right: { char: "sofiya", mood: L("Холодна тривога", "Alarmed Hush"), emote: "😨" }
          },
          speaker: "krutov",
          text: L(
            "Крутов тицяє червоним олівцем у зведену діаграму: «До Першого травня ми зобов'язані подати коефіцієнт розмноження на швидких нейтронах *1,14*! Скоротіть крок графітової решітки вдвічі й підпишіть мій акт сьогодні ж!»",
            "Krutov jabs a red pencil into a summary chart: \"Before May Day my directorate is reporting a fast-neutron multiplication factor of *1.14*! Halve your graphite lattice pitch and countersign my projection sheet before sundown!\""
          )
        },
        {
          stage: {
            left: { char: "gena", mood: L("Блідий жах", "Stricken Silence"), emote: "😳" },
            center: { char: "krutov", mood: L("Зверхній прищур", "Arrogant Sneer"), emote: "💢" },
            right: { char: "sofiya", mood: L("Стиснуті кулаки", "Taut Restraint"), emote: "📐" }
          },
          speaker: "sofiya",
          text: L(
            "За сусідньою лавою бліднуть Гена й Софія: кожен фізик у залі розуміє, що стиснення активної зони до *1,14* без запізнілих нейтронів означає миттєвий тепловий вибух на стенді.",
            "Along the neighboring bench Gena and Sofiya turn chalk-pale; every physicist within earshot knows compressing the lattice to *1.14* without delayed-neutron damping guarantees a lethal prompt-critical excursion."
          )
        },
        {
          speaker: "krutov",
          text: L(
            "Крутов зверхньо змірює поглядом заштопані манжети Бергера: «Мовчите, Леве Соломоновичу? Не забувайте, хто тут сидить у Президії Академії наук, а хто їсть казенну баланду за колючим дротом!»",
            "Krutov eyes Berger's neatly darned cuffs with a curl of his lip: \"Cat got your tongue, Lev Solomonovych? Do remember who sits on the Academy Presidium—and who eats prison gruel behind Ural wire!\""
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Спокій глибокої води", "Still-Water Calm"), emote: "🕯️" },
            center: { char: "krutov", mood: L("Самовдоволення", "Smug Glare"), emote: "🎖️" },
            right: null
          },
          speaker: "bolbochan",
          protagMood: L("Стриманий гнів", "Leashed Fury"),
          text: L(
            "Я роблю півкроку вперед, готовий відповісти московському вельможі всією київською прямотою — але легкий, теплий дотик пальців Бергера до мого зап'ястя зупиняє мене.",
            "I step half a pace forward, a razor-edged Kyiv reply poised on my tongue—until the light, steady touch of Berger's fingers against my wrist bids me wait."
          )
        },
        {
          speaker: "lev",
          text: L(
            "Не підвищуючи голосу ні на пів тону, Лев Соломонович перевертає догори дном суху бляшану їдальняну тацю, дістає з кишені жилета огризок білої крейди й чемно поправляє окуляри.",
            "Without raising his voice half a decibel, Lev Solomonovych turns an empty dark-tin serving tray upside down, draws a stub of white chalk from his waistcoat, and adjusts his spectacles."
          )
        },
        {
          speaker: "lev",
          stage: { left: { char: "lev", mood: L("Ввічлива точність", "Courtly Precision"), emote: "📐" } },
          text: L(
            "Першим рядком він каліграфічно виводить на темній жерсті формулу Крутова: «Дозвольте уточнити, товаришу академіку — ви спираєтеся на транспортний переріз зі своєї вступної доповіді тридцять дев'ятого року, сторінка дванадцята?»",
            "In Line One he writes Krutov's own transport ansatz cleanly across the tin: \"Permit me one clarification, Comrade Academician—you rely here on the scattering cross-section from page twelve of your 1939 inaugural address?\""
          )
        },
        {
          speaker: "krutov",
          stage: { center: { char: "krutov", mood: L("Пихата пастка!", "Puffed Chest!"), emote: "📢" } },
          text: L(
            "Крутов гордо випинає підборіддя перед п'ятдесятьма інженерами: «Звісно! Класичну працю давно внесено до всіх відомчих підручників!»",
            "Krutov puffs his chest out before fifty watching engineers: \"Naturally! That foundational paper is mandatory reading across every ministry institute!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Тоді вибачте за маленьку поправку», — лагідно каже Бергер і двома наступними рядками бере другу похідну часу життя запізнілих нейтронів, за десять секунд доводячи, що при *1,14* рівняння Крутова порушує закон збереження енергії на сорок відсотків і плавить уран за чотири мілісекунди.",
            "\"Then forgive a modest corollary,\" Berger murmurs, chalking Lines Two and Three—differentiating delayed-neutron lifetime twice to prove in ten seconds that *1.14* violates energy conservation by forty percent and vaporizes the core in four milliseconds."
          )
        },
        {
          stage: {
            left: { char: "rajesh", mood: L("Сяючий захват", "Luminous Awe"), emote: "✨" },
            center: { char: "krutov", mood: L("Буряковий шок", "Speechless Crimson"), emote: "😶" },
            right: { char: "marta", mood: L("Беззвучний тріумф!", "Stifled Cheer!"), emote: "🔥" }
          },
          protagMood: L("Холодне задоволення", "Deadpan Satisfaction"),
          text: L(
            "У їдальні №1 западає така мертва тиша, що чути, як за роздачею кипить казан. Раджеш ховає сяючу посмішку в долоні, а Марта кусає кісточку пальця, щоб не розреготатися на весь зал.",
            "Dead silence blankets Stolovaya No. 1 until only the soup cauldron bubbling behind the counter can be heard. Rajesh hides a radiant smile behind slim fingers while Marta bites her knuckle to keep from cheering."
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Лагідна незламність", "Quiet Majesty"), emote: "🕯️" },
            center: { char: "krutov", mood: L("Розгромлена пиха", "Shattered Pomp"), emote: "💢" },
            right: null
          },
          speaker: "lev",
          text: L(
            "Бергер охайно кладе крейду біля сільнички: «Ордени чіпляють на сукно пальта, товаришу академіку. А миттєві нейтрони підкоряються теоремі Ліувілля незалежно від постанов Президії».",
            "Berger sets the chalk stub neatly beside the salt cellar: \"Medals pin nicely onto wool lapels, Comrade Academician. Prompt neutrons, however, obey Liouville's theorem regardless of Presidium resolutions.\""
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Спокійний обід", "Unruffled Calm"), emote: "🍵" },
            center: null,
            right: null
          },
          protagMood: L("Іронічний спокій", "Dry Composure"),
          text: L(
            "Багряний до коренів волосся Крутов мовчки хапає зі столу сап'янову теку й вилітає крізь двері, навіть не торкнувшись своєї спецтаці з реберцями.",
            "Purple to the roots of his hair, Krutov snatches his morocco portfolio off the oilcloth and storms out through the swinging doors without touching his special-ration ribs."
          )
        },
        {
          music: "tender",
          stage: {
            left: { char: "lev", mood: L("Тиха скромність", "Humble Grace"), emote: "✨" },
            center: { char: "rajesh", mood: L("Шанобливий уклін", "Deep Respect"), emote: "🙏" },
            right: { char: "gena", mood: L("Захоплені очі!", "Starstruck Pride!"), emote: "🔥" }
          },
          speaker: "rajesh",
          text: L(
            "По всій залі інженери й креслярі стиха стукають ложками об бляшані кухлі в мовчазній підпільній овації, а Лев Соломонович спокійно сідає до свого охололого перлового супу.",
            "Across the long hall, engineers and drafters tap spoons softly against tin mugs in an unmistakable underground ovation while Lev Solomonovych sits back down to his lukewarm barley soup."
          )
        }
      ],
      choicePrompt: () => L(
        "ЯК ЗАКРІПИТИ ПЕРЕМОГУ БЕРГЕРА НАД АВАРІЙНОЮ ДИРЕКТИВОЮ КРУТОВА?",
        "HOW DO YOU LOCK IN BERGER'S REFUTATION OF KRUTOV'S RECKLESS DIRECTIVE?"
      ),
      choices: () => [
        {
          label: L(
            "🗽 Відкритий меморандум двох керівників: перенести три рядки Бергера в офіційний протокол Технічної ради за нашими спільними підписами",
            "🗽 Formal dissenting protocol: file Berger's three-line impossibility proof directly with the Technical Council over both our signatures"
          ),
          tag: L("🗽 Свобода +10 | Бімба +8% | Честь +8", "🗽 Liberty +10 | Bimba +8% | Dignity +8"),
          effects: { moral: 10, bimba: 8, dignity: 8, affection: { rajesh: 4, gena: 4 }, noRivalry: true },
          next: "lev_seminar_5_a"
        },
        {
          label: L(
            "🏛️ Бюрократичний щит: негайно витерти тацю від очей стукачів і заблокувати травневий штурм Крутова сухим актом про «доочищення графіту»",
            "🏛️ Bureaucratic shield: wipe the tray before informers photograph it and stall Krutov's May Day rush via an airtight graphite-purity hold"
          ),
          tag: L("🏛️ Порядок -10 | Підозра -6% | Бімба +7%", "🏛️ Order -10 | Suspicion -6% | Bimba +7%"),
          effects: { moral: -10, suspicion: -6, bimba: 7, affection: { sofiya: 4 }, noRivalry: true },
          next: "lev_seminar_5_b"
        }
      ]
    },

    lev_seminar_5_a: {
      bg: "cafeteria",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Тверда рука", "Steady Signature"), emote: "✒️" },
            right: { char: "sofiya", mood: L("Горда підтримка", "Proud Witness"), emote: "✨" }
          },
          speaker: "bolbochan",
          protagMood: L("Відкритий виклик", "Principled Defiance"),
          text: L(
            "Просто за обіднім столом я переписую три рядки Бергера чорнилом на номерний бланк особливої думки й ставлю свій підпис поруч із його ім'ям. Софія та Раджеш без вагань додають підписи свідків розрахунку.",
            "Right on the cafeteria oilcloth I transcribe Berger's three-line proof onto a numbered Technical Council dissent form and sign beside his name. Without hesitation, Sofiya and Rajesh add witness initials below."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "«Тепер жоден московський кар'єрист не смітиме підробити криву безпеки за нашими спинами, Петре Миколайовичу», — тихо каже Софія, скріплюючи аркуш.",
            "\"Now no Moscow careerist will dare falsify Object-404's safety curve behind our backs, Petro Mykolaiovych,\" Sofiya says softly as she blot-dries the sheet."
          )
        },
        {
          speaker: "lev",
          text: L(
            "Лев Соломонович надпиває чай із легкою усмішкою: «Правді не треба кричати з трибуни, друзі мої. Достатньо не відводити очей, коли брехня вимагає підпису».",
            "Lev Solomonovych sips his tea with a tranquil smile: \"Truth never needs to shout from a podium, my dear friends. It suffices simply not to lower one's eyes when falsehood demands a signature.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    lev_seminar_5_b: {
      bg: "cafeteria",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Мудра усмішка", "Wry Appreciation"), emote: "👓" },
            center: { char: "marta", mood: L("Трофейний обід!", "Spoils of Victory!"), emote: "🍖" },
            right: { char: "gena", mood: L("Щасливий апетит!", "Grateful Feast!"), emote: "😋" }
          },
          speaker: "bolbochan",
          protagMood: L("Дипломатичний маневр", "Tactical Finesse"),
          text: L(
            "Я неквапно протираю бляшану тацю серветкою, не залишаючи донощикам речового доказу публічного приниження академіка, і натомість оформлюю залізний технічний акт про затримку графітових блоків за зольністю.",
            "I casually wipe the tin serving tray clean with a paper napkin—denying informers physical proof of an Academician's public rout—and draft an unassailable engineering hold citing boron ash levels in the graphite blocks."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Тим часом Марта спритно підсовує забуту Крутовим тарілку копчених реберець до худющого Гени: «Їж, аспіранте — закон збереження матерії вимагає, щоб дефіцитні калорії дісталися справжнім фізикам!»",
            "Meanwhile Marta deftly slides Krutov's abandoned platter of smoked ribs over to gangly Gena: \"Eat up, aspirant—conservation of matter dictates VIP calories belong inside real physicists!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Бергер тихо сміється у вуса: «Ви воюєте як Фабій Кунктатор, Петре — позбавили Крутова і вибуху, і приводу написати на мене політичний донос».",
            "Berger chuckles softly behind his hand: \"You campaign like Fabius Cunctator, Petro—denying Krutov both his explosion and any pretext for a political denunciation against me.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // SEMINAR 6: SPRING IN THE CLOISTER & THE SAMIZDAT TESTAMENT
    // =========================================================================
    lev_seminar_6: {
      chapter: () => L(
        "ПРОФ. ЛЕВ БЕРГЕР • СЕМІНАР 6: ВЕСНЯНИЙ КЛУАТР І РУКОПИС УСІЄЇ ДОЛІ",
        "PROF. LEV BERGER • SEMINAR 6: CLOISTER SPRING & A LIFELONG MANUSCRIPT"
      ),
      bg: "monastery_spring",
      music: "vyshnevyi_sad",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Подих квітня", "April Renewal"),
          text: L(
            "Квітнева капель вистукує срібним метрономом із давніх монастирських карнизів, а вздовж зігрітого сонцем кам'яного муру наливаються зеленим соком бруньки дикої вишні. Навіть колючий дріт на вежах сьогодні здається іржавою павутиною минулої зими.",
            "April meltwater drips like silver metronomes from ancient monastery eaves while wild cherry buds swell bright green along sun-warmed cloister stone. Even the perimeter wire looks like rusted cobwebs left over from winter."
          )
        },
        {
          stage: {
            center: { char: "lev", mood: L("Весняне просвітлення", "Springtime Serenity"), emote: "🌸" }
          },
          protagMood: L("Тепла шана", "Affectionate Reverence"),
          text: L(
            "Професор Лев Соломонович Бергер стоїть без шапки біля старого замшілого сонячного годинника, мружачись проти високого весняного неба. Лагідний південний вітерець ворушить його тонке срібне волосся, приносячи запах талої хвої.",
            "Professor Lev Solomonovych Berger stands bareheaded beside the mossy stone sundial, squinting up into high spring blue. A mild south breeze stirs his thin silver hair with the scent of thawed pine and wet loam."
          )
        },
        {
          stage: {
            left: { char: "rajesh", mood: L("Сонячний сміх", "Sunlit Joy"), emote: "☀️" },
            center: { char: "sofiya", mood: L("Весняна усмішка", "Spring Glow"), emote: "🌿" },
            right: { char: "gena", mood: L("Жвава суперечка!", "Animated Debate!"), emote: "📐" }
          },
          speaker: "rajesh",
          text: L(
            "Трохи віддалік на дерев'яній лаві Раджеш, Софія, Марта й Гена жваво сперечаються над треками космічних променів, передаючи по колу термос із солодким чаєм — живі, незламані й рідні одне одному після лютої зими.",
            "Across the grass quadrangle Rajesh, Sofiya, Marta, and Gena debate cosmic-ray tracks eagerly over a shared thermos of sweet tea—alive, unbroken, and bound like kin after our fierce Ural winter."
          )
        },
        {
          stage: {
            center: { char: "lev", mood: L("Мудра вдячність", "Quiet Fulfillment"), emote: "✨" }
          },
          speaker: "lev",
          text: L(
            "Бергер повертається до мене зі світлою усмішкою: «Поглянь на них, Петре. Пів року тому нас звезли сюди у воронях і теплушках як поодиноких в'язнів, а зима переплавила нас на живу філософську школу».",
            "Berger turns toward me with a luminous smile: \"Look at them, Petro. Six months ago prison vans delivered isolated captives into snowdrifts, yet winter tempered us into a living school of natural philosophy.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Щира вдячність", "Heartfelt Tribute"),
          text: L(
            "«Без вашого тихого камертона біля дошки, Леве Соломоновичу, половина з нас замерзла б душею ще в грудні».",
            "\"Without your steady tuning fork beside the chalkboard, Lev Solomonovych, half our souls would have frozen solid before December ended.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Старий професор легко покашлює в батистову хустинку — сімдесятирічному серцю непросто давалася уральська висота — і жестом запрошує мене на хвилину до тихої нави: «Ходімо під склепіння, друже. Маю передати тобі одну річ без зайвих очей».",
            "The old professor coughs lightly into his linen handkerchief—seventy winters sit heavily on a heart at Ural altitude—and motions me gently indoors: \"Walk inside the nave with me, my boy. Something awaits your hands alone.\""
          )
        },
        {
          bg: "lab",
          music: "tender",
          stage: {
            center: { char: "lev", mood: L("Урочиста довіра", "Sacred Trust"), emote: "🕯️" }
          },
          protagMood: L("Уважна тиша", "Hushed Attention"),
          text: L(
            "У порожній високій лабораторії косі золоті промені сонця прорізають прохолодну півтінь, лягаючи просто на чисту грифельну дошку, де за пів року народжувалися й зникали тисячі тензорів.",
            "Inside the empty vaulted laboratory, slanting golden sunbeams pierce the cool hush across clean slate boards where thousands of tensors lived and vanished all winter."
          )
        },
        {
          item: "samizdat_book",
          speaker: "lev",
          text: L(
            "Із подвійного дна свого старого портфеля Бергер дбайливо дістає товстий рукопис у полотняній палітурці, зшитій бердичівською ниткою: *«Лекції з релятивістської інваріантності та натурфілософії (1924–1944)»*.",
            "From the false bottom of his battered leather satchel Berger lifts a thick cloth-bound manuscript stitched in Berdychiv thread: *Lectures on Relativistic Invariance & Natural Philosophy (1924–1944)*."
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Чотириста сторінок від руки, Петре, — тихо каже він, гладячи корінець. — Усе, що московські цензори заборонили як \"космополітичний ідеалізм\", усі мої листи до Еренфеста, Бора й твого Михайла Кравчука зібрані тут».",
            "\"Four hundred handwritten pages, Petro,\" he murmurs, stroking the cloth spine. \"Every theorem Moscow censors banned as 'cosmopolitan idealism,' along with twenty years of letters with Ehrenfest, Bohr, and your Mykhailo Kravchuk.\""
          )
        },
        {
          item: null,
          speaker: "bolbochan",
          protagMood: L("Хвилювання", "Deep Emotion"),
          text: L(
            "Я вражено відступаю на півкроку: «Леве Соломоновичу, це праця всього вашого життя. Ви самі відвезете її до друкарні, коли ми вийдемо за ці ворота!»",
            "I hesitate, moved to my core: \"Lev Solomonovych, this is your life's masterwork. You will carry it to the university press yourself the day these gates swing open!\""
          )
        },
        {
          speaker: "lev",
          stage: { center: { char: "lev", mood: L("Батьківське благословення", "Paternal Blessing"), emote: "📕" } },
          text: L(
            "Бергер м'яко, але владно вкладає теплий полотняний том у мої долоні: «Старі професори не завжди переживають імперії, Петре, а посівне зерно мусить нести через відлигу молодший господар. З тобою ця книга в надійніших руках».",
            "Berger presses the warm linen boards firmly between my palms: \"Seventy-year-old professors do not always outlive empires, Petro, whereas younger hands carry seed grain safely across the spring thaw. With you, these pages survive.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Крізь прозорі скельця він дивиться мені просто в душу: «Я знав Михайла Кравчука в розквіті його сил. Бачачи, як ти зберіг тут і наукову істину, і людську гідність кожного з нас — кажу тобі по праву старшого: ти гідний посісти його кафедру у вільному повоєнному Києві».",
            "Behind clear spectacles he looks straight into my eyes: \"I knew Mykhailo Kravchuk at his zenith. Watching you shelter both mathematical truth and every soul under this roof, I tell you plainly—you are worthy of his chair in a free postwar Kyiv.\""
          )
        },
        {
          protagMood: L("Комок у горлі", "Humbled Silence"),
          text: L(
            "Крізь прочинене вікно з весняного двору долинає дзвінкий сміх Софії, Марти, Гени й Раджеша під квітучою гілкою вишні, сплітаючись із пташиним щебетом високо над колючим дротом.",
            "Through the open casement drifts clear laughter from Sofiya, Marta, Gena, and Rajesh beneath the budding cherry bough, braiding with birdsong high above the guard towers."
          )
        },
        {
          speaker: "lev",
          stage: { center: { char: "lev", mood: L("Вічна інваріантність", "Timeless Wisdom"), emote: "✨" } },
          text: L(
            "Лев Соломонович набиває дрібку духмяного тютюну в згаслу люльку й усміхається: «Імперії осипаються, мов сира крейда з дошки, Петре. А чесна теорема й добре діло залишаються інваріантними в усіх системах відліку».",
            "Lev Solomonovych tamps a pinch of fragrant leaf into his unlit briar pipe and smiles: \"Empires crumble off history like damp chalk, Petro. Only an honest theorem and a kind deed remain invariant across every reference frame.\""
          )
        }
      ],
      choicePrompt: () => L(
        "ЯКУ ОБІТНИЦЮ ДАТИ ПРОФЕСОРУ БЕРГЕРУ, ПРИЙМАЮЧИ ЙОГО ЗАПОВІТНИЙ РУКОПИС?",
        "WHAT VOW DO YOU MAKE AS YOU ACCEPT PROFESSOR BERGER'S LIFELONG MANUSCRIPT?"
      ),
      choices: () => [
        {
          label: L(
            "🗽 Живий підручник свободи: вже сьогодні відкрити рукопис Бергера для вечірніх читань нашого кола й поклястися видати його у вільному Києві під його чесним ім'ям",
            "🗽 Living book of freedom: share Berger's manuscript tonight with our inner seminar circle and vow to publish it openly under his name in a free Kyiv"
          ),
          tag: L("🗽 Свобода +10 | Бімба +8% | Честь +8 | Самвидав +1", "🗽 Liberty +10 | Bimba +8% | Dignity +8 | Samizdat +1"),
          effects: { moral: 10, bimba: 8, dignity: 8, samizdat: 1, affection: { sofiya: 4, gena: 4, rajesh: 4 }, noRivalry: true },
          next: "lev_seminar_6_a"
        },
        {
          label: L(
            "🏛️ Свинцевий ковчег під вівтарем: герметично заховати єдиний оригінал у сухому свинцевому тубусі за каменем нави, доки кожен учень і сам Бергер не вийдуть на волю",
            "🏛️ Lead reliquary beneath the nave: seal the irreplaceable original inside an airtight lead cylinder until Berger and every pupil walk home safe"
          ),
          tag: L("🏛️ Порядок -10 | Підозра -6% | Бімба +7% | Самвидав +1", "🏛️ Order -10 | Suspicion -6% | Bimba +7% | Samizdat +1"),
          effects: { moral: -10, suspicion: -6, bimba: 7, samizdat: 1, affection: { rajesh: 4 }, noRivalry: true },
          next: "lev_seminar_6_b"
        }
      ]
    },

    lev_seminar_6_a: {
      bg: "monastery_spring",
      music: "vyshnevyi_sad",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Світле щастя", "Radiant Peace"), emote: "🌸" },
            center: { char: "sofiya", mood: L("Благоговійна шана", "Reverent Joy"), emote: "📕" },
            right: { char: "gena", mood: L("Гордість учня!", "Shining Pride!"), emote: "✨" }
          },
          speaker: "bolbochan",
          protagMood: L("Спадкоємець школи", "Torchbearer"),
          text: L(
            "Сховавши полотняний том під борт піджака біля самого серця, я виводжу Лева Соломоновича назад у сонячний клуатр до молодої вишні. Запросивши Софію, Гену, Марту й Раджеша ближче, я тихо оголошую, що відсьогодні наш підпільний семінар має власну біблію.",
            "Buttoning the linen volume over my heart, I walk Lev Solomonovych back out beneath the budding cloister cherry tree. Calling Sofiya, Gena, Marta, and Rajesh close, I whisper that tonight our evening seminar gains its true foundational text."
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Вологі скельця", "Misted Spectacles"), emote: "🕯️" },
            center: { char: "rajesh", mood: L("Уклін учителю", "Classic Pranam"), emote: "🙏" },
            right: { char: "marta", mood: L("Ніжна повага", "Softened Warmth"), emote: "🌿" }
          },
          speaker: "rajesh",
          text: L(
            "Раджеш складає долоні біля грудей у глибокому бенгальському уклоні *пранам* перед старим майстром: «У моєму краю кажуть, гурудеве: книга, переписана руками люблячих учнів, не горить у жодному вогні».",
            "Rajesh joins his palms before his chest in a deep Bengali *pranam* to the silver-haired master: \"In my homeland we say, Gurudev: a treatise copied into the hearts of loving pupils cannot burn in any earthly fire.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київська обітниця", "Kyiv Vow"),
          text: L(
            "«І даю вам слово честі, Леве Соломоновичу: першою книгою, яку видасть наша кафедра у вільному Києві поруч із працями Кравчука, будуть ваші \"Лекції\" — з вашим повним ім'ям золотом на обкладинці».",
            "\"And I give you my word of honor, Lev Solomonovych: the first book our restored Kyiv chair prints beside Kravchuk's collected works shall be your *Lectures*—with your full name stamped in gold across the spine.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Пелюстка раннього вишневого цвіту опускається на рукав старого професора, і він тихо всміхається крізь сльози: «Тоді моя зима минула недаремно, діти мої. Тоді весна вже перемогла».",
            "A first pale cherry petal drifts onto the old professor's sleeve as he smiles through shining eyes: \"Then my long winter was well spent, my children. Spring has already won.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    lev_seminar_6_b: {
      bg: "lab",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: {
            center: { char: "lev", mood: L("Спокійна певність", "Quiet Assurance"), emote: "🔑" }
          },
          speaker: "bolbochan",
          protagMood: L("Вартовий скарбу", "Sworn Guardian"),
          text: L(
            "Я дбайливо загортаю полотняний рукопис у проолієний креслярський пергамент і герметично замикаю його в сухому свинцевому циліндрі за наріжним каменем нави — там йому не страшні ні вогонь, ні вогкість, ні нічні обшуки.",
            "I wrap the cloth-bound *Lectures* carefully inside oiled archival parchment and seal them inside an airtight lead dosimetry cylinder behind the nave's stone plinth—proof against damp, fire, and midnight searches alike."
          )
        },
        {
          speaker: "lev",
          text: L(
            "Бергер із теплою усмішкою спостерігає за стародавнім палітурницьким ритуалом: «Точнісінько як сувої, які ховали у глиняних глеках під час облоги Єрусалима, доки не мине буря».",
            "Berger watches the ancient bookbinder's precaution with a gentle nod: \"Just like parchment scrolls sealed inside clay jars during an ancient siege until the storm passes overhead.\""
          )
        },
        {
          bg: "monastery_spring",
          stage: {
            left: { char: "lev", mood: L("Весняний спокій", "Sunlit Peace"), emote: "🌸" },
            right: { char: "rajesh", mood: L("Дружній чай", "Warm Fellowship"), emote: "☕" }
          },
          speaker: "bolbochan",
          protagMood: L("Непорушне слово", "Unbreakable Word"),
          text: L(
            "Коли ми виходимо назад у залитий квітневим сонцем двір до Раджеша й молоді, координати тайника існують лише в моїй пам'яті: «Ми повернемося по цей скарб удвох, Леве Соломоновичу — дорогою на київський поїзд».",
            "Stepping back out into the April sunshine where Rajesh waves a steaming cup, the plinth coordinates live solely inside my memory: \"We shall retrieve that cylinder together, Lev Solomonovych—on our way to the Kyiv train.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Старий учений мружиться на весняне сонце й стискає моє плече: «Ловлю тебе на слові, Петре. У Києві навесні, кажуть, каштани цвітуть не гірше за копенгагенські сади».",
            "The old physicist squints happily into the spring sun and squeezes my shoulder: \"I shall hold you to that ticket, Petro. They tell me Kyiv's chestnut blossoms rival anything along Copenhagen's harbor.\""
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();
