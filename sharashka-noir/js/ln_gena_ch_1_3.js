// NOVELLA-LENGTH LAB CHAPTERS 1–3: ASPIRANT GENA PYATAKOV (UK + EN BILINGUAL)
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // CHAPTER 1: THE DOPPLER-BROADENING CHALKBOARD DUEL & TREMBLING CUFFS
    // =========================================================================
    gena_ch_1: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 1: ДУЕЛЬ ДОППЛЕРІВСЬКОГО РОЗШИРЕННЯ", "ASPIRANT GENA • CH. 1: THE DOPPLER-BROADENING DUEL"),
      bg: "lab",
      music: "tango",
      note: "kravchuk_math",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Аристократичний спокій", "Aristocratic Deadpan"),
          text: L(
            "Ранкова оперативка під склепінням монастирської нави починається з крейдяної куряви. На перевернутому снаружиному ящику перед високою чотиристулковою грифельною дошкою височіє двадцятитрирічний аспірант Гена П'ятаков — розкуйовджений світло-русявий чуб припорошений крейдою, поверх потертого сірого вовняного светра теліпається завеликий халат, а ясні синьо-сірі очі палають так, ніби він штурмує барикаду. Поруч із моїми вчорашніми чотирнадцятьма аркушами теплового захоплення нейтронів він розмашисто вивів три зухвалі рядки.",
            "Morning briefing beneath the vaulted monastery nave begins in a haze of chalk dust. Perched atop an upturned ammunition crate before the towering four-panel slate blackboard stands twenty-three-year-old Aspirant Gena Pyatakov—messy sandy-blonde hair powdered white, an oversized lab coat billowing over a frayed grey wool sweater, bright blue-grey eyes blazing as though he were storming a barricade. Right beside my fourteen-page thermal neutron capture derivation from yesterday, he has slashed three defiant lines across the slate."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Революційний тріумф", "Firebrand Triumph"), emote: "✏️" } },
          speaker: "gena",
          text: L(
            "«Товариші фізики, можете здавати свої арифмометри в архів! Я просидів над розрахунком четвертого сектора пів ночі й офіційно заявляю: чотирнадцять сторінок інтегралів доктора Болбочана — це чистісінький буржуазний київський орнаменталізм! Увесь резонансний захват згортається у трирядкову формулу зі сталим перерізом!»",
            "\"Comrade physicists, you may retire your mechanical calculators to the archive! I spent half the night auditing Sector Four and I declare officially: Doctor Bolbochan's fourteen-page capture integral is pure bourgeois Kyiv ornamentalism! The entire resonance absorption collapses into a three-line constant-cross-section formula!\""
          )
        },
        {
          music: "comedy",
          stage: { left: { char: "gena", mood: L("Гордовита поза", "Defiant Bravado") }, right: { char: "marta", mood: L("Маніакальний захват", "Manic Glee"), emote: "⚡" } },
          speaker: "marta",
          text: L(
            "Марта Ліндеманн підсуває латунні окуляри на короткий білий боб і шкіриться з хижим захватом. «Ох, mein Gott, гер П'ятаков! Або ви щойно виграли Сталінську премію ще до сніданку, або ми зараз побачимо найвитонченішу публічну страту з часів Веймара!»",
            "Marta Lindemann shoves her brass goggles up onto her white bob and grins with electric delight. \"Oh, mein Gott, Herr Pyatakov! Either you have won the Stalin Prize before breakfast, or we are about to witness the most exquisite public vivisection since Weimar!\""
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Непохитний запал", "Cocky Fire") }, right: { char: "sofiya", mood: L("Крижаний скепсис", "Dry Skepticism"), emote: "📋" } },
          speaker: "sofiya",
          text: L(
            "Софія складає руки на грудях поверх лабораторного журналу, змірявши хлопця прискіпливим поглядом. «Обережніше на поворотах, П'ятаков. Коли в Петра Миколайовича з'являються чотирнадцять сторінок крайових членів, це зазвичай тому, що природа відмовляється підписувати трирядкові декрети, хоч як голосно на неї кричи».",
            "Sofiya folds her arms over her titration ledger, fixing the boy with an exacting gaze. \"Careful on the curves, Pyatakov. Whenever Petro Mykolaiovych writes fourteen pages of boundary terms, it is usually because nature refuses to sign three-line decrees, no matter how loudly an aspirant shouts at her.\""
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Зухвалий виклик", "Sweeping Boast"), emote: "🔥" }, right: { char: "sofiya", mood: L("Піднята брова", "Raised Eyebrow") } },
          speaker: "gena",
          text: L(
            "Гена лише зневажливо махає рукою, блиснувши забрудненими чорнилом і крейдою манжетами светра, й двічі обводить рамкою свій третій рядок. «Природа любить економію, Софіє! Якщо замінити контур Брейта—Вігнера моєю підстановкою в другому рядку, усі нескінченні ряди, якими нас лякає київська школа академіка Кравчука, скорочуються до нуля!»",
            "Gena waves a dismissive hand, ink-and-chalk-stained sweater cuffs flashing as he boxes his third line in double strokes. \"Nature loves economy, Sofiya! Once you fold the Breit-Wigner contour with my substitution on line two, all those infinite series from Academician Kravchuk's Kyiv school cancel cleanly to zero!\""
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Чекає двобою", "Spoiling for a Fight") }, right: { char: "lev", mood: L("Лагідна іронія", "Gentle Amusement"), emote: "📐" } },
          text: L(
            "Біля готичної кам'яної колони спирається на тростину професор Лев Бергер. Старий метр переводить на мене теплий, ледь усміхнений погляд — йому відверто цікаво, чи витягну я зараз шаблю, чи обмежуся хірургічним пінцетом.",
            "By the Gothic stone pillar, Professor Lev Berger rests both hands atop his cane. The old master turns a warm, faintly amused glance toward me—plainly curious whether I am about to draw a cavalry sabre or use a surgical forceps."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Салонна ввічливість", "Velvet Salon Wit"),
          text: L(
            "Я повільно допиваю ковток гіркого цикорію з бляшаного кухля, пригладжую кінчик вуса й неквапно підходжу до дошки, легенько постукуючи латунною логарифмічною лінійкою по долоні. «Мушу визнати, колего П'ятаков, як людина лінива до зайвого писання, я завжди щиро вдячний, коли двадцятитрирічний геній звільняє моє старе київське зап'ястя від одинадцяти сторінок чорнила».",
            "I take a slow sip of bitter chicory from my tin mug, smooth one tip of my handlebar mustache, and stroll toward the blackboard, tapping my brass slide rule lightly against my palm. \"I must confess, Colleague Pyatakov, as a man fundamentally averse to clerical labor, I am always grateful when twenty-three-year-old genius spares my aging Kyiv wrist eleven pages of ink.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Самовпевнений блиск", "Puffed-Up Pride"), emote: "✨" } },
          speaker: "gena",
          text: L(
            "Сприйнявши мій тон за капітуляцію, Гена гордо розправляє плечі у потертому сірому светрі й погойдується на підборах просто на ящику. «От бачите, Петре Миколайовичу! Передова радянська фізика не має часу на салонні мережива, коли стала сігма-нуль закриває баланс ґратки за півтори хвилини!»",
            "Taking my velvet tone for surrender, Gena squares his shoulders inside the frayed grey sweater and rocks triumphantly on his heels atop the crate. \"There, you see, Petro Mykolaiovych! Progressive Soviet physics has no time for salon lacework when a constant sigma-zero closes the lattice balance in ninety seconds!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Холоднокровна точність", "Deadpan Precision"),
          text: L(
            "Спершись на латунну лінійку, я схиляю голову перед його другим рядком і кажу цілком серйозно, без жодної тіні глузування: «До речі, контурна заміна у другому рядку справді дотепна. Для мертвого кристала при абсолютному нулі кельвінів ваша формула мала б навіть рідкісну чесноту — вона була б правильною».",
            "Leaning lightly on my brass slide rule, I incline my head toward his second line and speak without a trace of mockery: \"Incidentally, your contour substitution on line two is genuinely clever. For a frozen crystal resting at absolute zero Kelvin, your formula would even possess the rare virtue of being true.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Насторожений спалах", "Bristling Alert"), emote: "💢" } },
          speaker: "gena",
          text: L(
            "Гена кліпає, і його ясні синьо-сірі очі миттєво звужуються на слові «мертвого». «То-тобто як це при абсолютному нулі?! Металевий уран — важка решітка, ядра двісті тридцять восьмого майже стоять на місці порівняно з нейтроном, який летить дві тисячі метрів за секунду!»",
            "Gena blinks, his bright blue-grey eyes narrowing instantly at the word *frozen*. \"W-What do you mean, absolute zero?! Metallic uranium is a massive lattice—uranium-238 nuclei practically stand still compared with a neutron flying at two thousand meters per second!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тихе питання", "One Quiet Question"),
          text: L(
            "Я стишую голос рівно настільки, щоб уся склепінчаста зала мимоволі подалася вперед: «А що стається з вашою трирядковою константою, Геннадію, коли уран-двісті тридцять вісім нагрівається до шестисот кельвінів — і теплові коливання ядер допплерівськи розширюють гострі резонансні піки просто впоперек вікна повільних нейтронів?»",
            "I lower my voice just enough that the entire vaulted hall leans subtly inward: \"And what happens to your three-line constant, Gennadiy, when uranium-238 warms to six hundred Kelvin—and thermal nuclear vibrations Doppler-broaden those needle-sharp resonance peaks right across the slow-neutron window?\""
          )
        },
        {
          stage: { left: { char: "sofiya", mood: L("Затамована увага", "Focused Silence") }, right: { char: "lev", mood: L("Тихий кивок", "Knowing Nod") } },
          text: L(
            "Під монастирськими склепіннями западає така тиша, що чути, як сичить пара в чавунній трубі під вікном. Перо Софії завмирає над папером; професор Бергер ледь помітно киває підборіддям.",
            "A hush settles beneath the monastery vaults deep enough to hear steam hissing in the iron pipe under the lancet window. Sofiya's fountain pen freezes above her ledger; Professor Berger gives the faintest, knowing nod."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Багряний гнів", "Crimson Defensiveness"), emote: "💢" } },
          speaker: "gena",
          text: L(
            "Гаряча багряна хвиля заливає шию Гени аж до коренів скуйовдженого русявого волосся. «Вони... вони симетрично усереднюються!» — вигукує він надто гучно, рвучко розвертаючись до грифеля. «Ядра, що рухаються назустріч і навздогін, взаємно гасять перший момент! Дивіться — я зараз сам продиференціюю ваговий потік і доведу, що залишок дорівнює нулю!»",
            "A hot crimson tide surges up Gena's neck to the roots of his messy sandy-blonde hair. \"It—it averages out symmetrically!\" he barks far too loudly, whirling back toward the slate. \"Approaching and receding nuclei cancel in the first moment! Watch—I'll differentiate the flux-weighted integral right now and prove the remainder vanishes!\""
          )
        },
        {
          text: L(
            "Крейда пронизливо вищить по чорному каменю. Ставши навшпиньки на своєму ящику, Гена шалено строчить частинні похідні, бурмочучи під ніс показники експоненти з відчайдушною впертістю вуличного бійця, який не вміє відступати.",
            "Chalk shrieks across black slate. Rising on tiptoe atop his wooden crate, Gena scribbles partial derivatives at breakneck fury, muttering exponents under his breath with the desperate stubbornness of a street fighter who has never learned how to step backward."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Ламає крейду!", "Snapping Chalk!"), emote: "💥" } },
          speaker: "gena",
          text: L(
            "Хрусь! Перший шматок крейди розлітається об показник самоекранування, і білий уламок котиться під черевик Марти. Гена глухо лається крізь зуби, хапає з жолоба другий брусок, підставляє експоненту ослаблення потоку під розширене крило резонансу — і хрусь! — ламає другу крейду просто на знаку інтеграла.",
            "*Snap!* The first piece of chalk shatters against the self-shielding exponent, sending a white shard skittering past Marta's boot. Cursing through clenched teeth, Gena snatches a second stick from the ledge, plugs flux-depression into the broadened resonance wing—and *snap!*—breaks the second chalk right across the integral sign."
          )
        },
        {
          music: "tender",
          text: L(
            "Його рука раптом кам'яніє в повітрі. Висота піка справді падає з температурою, але через насичення самоекранування в центрі лінії розширені допплерівські крила виходять у неекранований потік — замість нуля його власна похідна вибухає розбіжним логарифмічним хвостом до нескінченності.",
            "Abruptly his hand turns to stone in mid-air. Peak height drops with temperature, yes—but because self-shielding saturates the resonance core while the Doppler-broadened wings spread into fresh unshielded flux, nothing cancels at all: before the entire room, his own derivative blows straight up to infinity."
          )
        },
        {
          stage: { left: { char: "marta", mood: L("Ніякове мовчання", "Subdued Hush") }, right: { char: "sofiya", mood: L("Стримана тиша", "Somber Restraint") } },
          text: L(
            "Ні Марта, ні Софія більше не всміхаються. Тиша навколо дерев'яного ящика стає крихкою, майже болючою.",
            "Neither Marta nor Sofiya smiles now. Around the upturned crate, the quiet in the nave has turned brittle, almost painful to breathe."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Вуха палають, манжети тремтять", "Ears Scarlet, Cuffs Trembling"), emote: "💧" } },
          text: L(
            "Ступивши пів кроку ближче до дошки, я помічаю те, чого не видно з задніх столів. Вуха Гени пашать буряковим жаром, щелепи зціплені до судоми, а забруднений чорнилом і крейдою манжет його потертого сірого светра дрібно, нестримно тремтить біля самого грифельного бортика.",
            "Stepping half a pace closer to the slate, I catch what cannot be seen from the rear benches. Gena's ears are burning scarlet, his jaw locked hard enough to crack enamel—and the ink-and-chalk-stained cuff of his frayed grey sweater is trembling uncontrollably against the chalk rail."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Загнаний страх", "Cornered Dread"), emote: "💧" } },
          speaker: "gena",
          text: L(
            "«Дайте... дайте мені тридцять секунд», — хрипко шепоче він, не відводячи застиглих синьо-сірих очей від розкришеної крейди у власній долоні. «Я просто загубив знак у гауссовому ядрі, от і все! Не витирайте ще — я сам виправлю до того, як писар майора занесе ранковий рапорт!»",
            "\"Give—give me thirty seconds,\" he rasps in a hoarse whisper, bright blue-grey eyes fixed rigidly on the crushed chalk in his palm. \"I only dropped a sign in the Gaussian kernel, that's all! Don't wipe it yet—I'll fix it before the Major's clerk logs the morning report!\""
          )
        },
        {
          protagMood: L("Миттєве прозріння", "Sudden Recognition"),
          text: L(
            "Я миттєво впізнаю це тремтіння — і воно не з університетських кафедр, де розпещені професорські синки ображено надувають губи після зауваження. Так тремтять хлопці, які виросли там, де одна публічна помилка перед комісією означає викреслення зі списків і етап на чорні роботи. Він захищає не пиху — він нажаханий тим, що його зараз виженуть.",
            "I recognize that tremor instantly—and it does not come from university seminars where pampered professors' sons sulk over a bruised grade. Only boys raised where a single public stumble before an inspection board meant expulsion to heavy labor tremble like that. He is not defending vanity; he is terrified of being unmasked and cast out."
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Заціпеніння на ящику", "Frozen Atop the Crate") }, right: { char: "lev", mood: L("Довірливий погляд", "Silent Trust") } },
          text: L(
            "Крізь сизу хмарку крейди професор Бергер зустрічається зі мною очима. Старий фізик мовчить, віддаючи рішення мені: одне їдке слово зараз загне цього талановитого їжака в глуху броню на роки, а правильний рух біля дошки може врятувати живий розум від власного страху.",
            "Across the drifting chalk haze, Professor Berger meets my eyes without a word, entrusting the verdict wholly to me: one cutting remark from Kyiv's senior theorist right now will lock this gifted hedgehog inside bitter armor for years, whereas the right hand on the chalk tray may free a brilliant mind from its terror."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Виважений вибір", "Mentor's Poise"),
          text: L(
            "Я повільно перекочую латунну логарифмічну лінійку між пальцями, дивлячись знизу вгору на двадцятитрирічного бунтаря, який завмер на снаружиному ящику з побілілими віями та тремтячим манжетом.",
            "Slowly I roll my brass slide rule once between my fingers, looking up at the twenty-three-year-old firebrand frozen atop his ammunition crate with chalk dust on his eyelashes and panic humming in his cuffs."
          )
        }
      ],
      choicePrompt: () => L(
        "Гена застиг перед розбіжною похідною, тремтячи від жаху публічної ганьби. Як відповісти біля дошки?",
        "Gena stands frozen before his blown-up derivative, cuffs trembling in dread of public disgrace. How do you respond?"
      ),
      choices: () => [
        {
          label: L(
            "Тихо стати поруч, щиро похвалити його контурну підстановку в другому рядку й показати поліноміальний прийом Кравчука як співавтору, а не як підсудному.",
            "Step quietly beside him, praise the genuine elegance of his contour substitution on line two, and show him Kravchuk's orthogonal polynomial trick as a co-author rather than a judge."
          ),
          tag: L("Гена +11💗 | Лев +3 | Бімба +6% | Гідність +7", "Gena +11💗 | Lev +3 | Bimba +6% | Dignity +7"),
          effects: { affection: { gena: 11, lev: 3 }, bimba: 6, dignity: 7, noRivalry: true },
          next: "gena_ch_1_a"
        },
        {
          label: L(
            "Із добродушною іронією викликати його на вечірній реванш із чаєм і крейдою, щоб він сам приборкав допплерівський член до завтрашньої зміни.",
            "Challenge him playfully to an after-hours tea-and-chalk rematch so he fixes the Doppler term himself before tomorrow's shift."
          ),
          tag: L("Гена +9💗 | Бімба +7%", "Gena +9💗 | Bimba +7%"),
          effects: { affection: { gena: 9 }, bimba: 7, noRivalry: true },
          next: "gena_ch_1_b"
        },
        {
          label: L(
            "Розгромити його похибку дошкульним сарказмом перед усією лабораторією, щоб відучити від гучних гасел.",
            "Demolish his mistake with biting sarcasm in front of the entire laboratory."
          ),
          tag: L("Гена -10💗 | Образа +1 | Бімба +3% | Гідність -5", "Gena -10💗 | Resentment +1 | Bimba +3% | Dignity -5"),
          effects: { affection: { gena: -10 }, resentment: { gena: 1 }, bimba: 3, dignity: -5, noRivalry: true },
          next: "gena_ch_1_c"
        }
      ]
    },

    gena_ch_1_a: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Шляхетне наставництво", "Chivalrous Mentorship"),
          text: L(
            "Я спокійно стаю біля самого ящика, беру цілий брусок крейди й легенько торкаюся його другого рядка, звертаючись до всієї нави: «Панове, не поспішайте ховати революцію. Контурне згортання товариша П'ятакова в другому рядку справді економить нам чотири сторінки марудних асимптотик — йому бракує лише сідла для шестисот кельвінів».",
            "Stepping quietly beside the wooden crate, I pick up a fresh stick of chalk and tap his second line, addressing the whole nave: \"Colleagues, do not bury the revolution prematurely. Comrade Pyatakov's contour folding on line two genuinely spares us four pages of tedious asymptotics—all it lacks is a proper saddle for six hundred Kelvin.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Приголомшена увага", "Stunned Focus"), emote: "✨" } },
          text: L(
            "Стишивши голос так, щоб чув лише він, я виводжу поруч із його гауссовим ядром ортогональну поліноміальну вагу Михайла Кравчука й вкладаю крейду назад у його побілілі пальці: «А тепер розклади крило по Ерміту—Кравчуку сам, Гено. Дивись, куди дівається логарифм».",
            "Lowering my voice to a quiet colleague's murmur meant for his ears alone, I sketch Mykhailo Kravchuk's orthogonal polynomial weight beside his Gaussian kernel and press the chalk gently back into his whitened fingers: \"Now expand the wing in Hermite-Kravchuk polynomials yourself, Gena. Watch where the logarithm goes.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Ошелешений рум'янець", "Disarmed Wonder"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "За дві хвилини під його власною рукою нескінченність приборкується у стрункий температурний профіль Фойгта. Тремтіння повільно зникає з його забрудненого манжета; Гена опускає на мене ясні синьо-сірі очі, повні майже дитячого подиву: «Ви... ви залишили моє прізвище над верхньою дужкою. Чому ви не розмазали мене перед Бергером і Софією? Я ж назвав ваш інтеграл орнаменталізмом...»",
            "Within two minutes, under his own hand, the divergence tames itself into a crisp temperature-dependent Voigt profile. Slowly the tremor leaves his stained cuff; Gena looks down at me with bright blue-grey eyes wide in almost boyish bewilderment: \"You... you left my name above the upper bracket. Why didn't you flatten me in front of Berger and Sofiya? I called your integral ornamentalism...\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тепла київська іронія", "Warm Kyiv Poise"),
          text: L(
            "Я здмухую крейдяну порошинку з рукава з незворушною київською гречністю: «На семінарі академіка Кравчука, мій юний друже, рівняння судили за хребтом, а не за гучністю автора. У другого рядка є хребет — третій просто забув прихопити термометр».",
            "Brushing a fleck of chalk from my sleeve with deadpan Kyiv courtesy, I offer the faintest smile beneath my mustache: \"In Academician Kravchuk's seminar, my young friend, we judged an equation by its spine rather than its author's decibels. Line two has spine; line three merely forgot to pack a thermometer.\""
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Тиха відданість", "Shy Fierce Loyalty"), emote: "✨" }, right: { char: "lev", mood: L("Тепле схвалення", "Warm Approval") } },
          text: L(
            "Зістрибуючи нарешті зі снаружиного ящика, Гена вперше забуває грати роль непогрішного трибуна. Вуха в нього ще рожеві, але на обличчі проступає боязке, палке світло довіри, а біля колони професор Бергер тепло салютує мені двома пальцями.",
            "Hopping down from the ammunition crate at last, Gena forgets for the first time all morning to play the infallible tribune. His ears are still pink, yet a shy, fiercely loyal warmth breaks across his face as Professor Berger salutes me quietly with two fingers from the pillar."
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_1_b: {
      bg: "lab",
      music: "comedy",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Лукавий виклик", "Playful Sporting Challenge"),
          text: L(
            "Я чіпляю двома пальцями край дерев'яного ящика й обдаровую хлопця сухою змовницькою усмішкою з-під вусів: «Товариш П'ятаков щойно натрапив на прецікавий парадокс у допплерівських крилах! Пропоную не псувати інтригу поспіхом: о восьмій вечора чекаю вас біля цієї ж дошки з двома кухлями гарячого цикорію на реванш».",
            "Hooking two fingers over the edge of his crate, I flash the boy a dry, conspiratorial grin beneath my handlebar mustache: \"Comrade Pyatakov has stumbled onto a delightfully treacherous paradox in the Doppler wings! Let us not spoil the sport by rushing—at eight tonight I expect a rematch at this very slate over two mugs of hot chicory.\""
          )
        },
        {
          stage: { left: { char: "sofiya", mood: L("Тонка посмішка", "Knowing Half-Smile") }, right: { char: "marta", mood: L("Дружній салют", "Cheerful Salute"), emote: "🔧" } },
          text: L(
            "Софія розуміюче примружується й повертається до своїх таблиць, а Марта бадьоро салютує Гені викруткою — напруга трибуналу миттєво розчиняється, не залишивши на хлопцеві жодного тавра ганьби.",
            "Sofiya arches a knowing brow and returns to her tables while Marta salutes Gena cheerfully with a screwdriver—dissolving the courtroom tension in a heartbeat without leaving a single brand of humiliation upon the boy."
          )
        },
        {
          music: "tender",
          stage: { center: { char: "gena", mood: L("Невгамовний азарт", "Breathless Determination"), emote: "✏️" } },
          text: L(
            "Рівно о восьмій Гена влітає під хори з двома парующими бляшаними кухлями та п'ятьма свіжими брусками крейди. Три години поспіль він вперто штурмує інтеграл уширення, відмовляючись сідати, поки я з крісла раз на двадцять хвилин підкидаю йому одне сократівське запитання.",
            "Sharp at eight, Gena charges back beneath the choir loft carrying two steaming tin mugs and five fresh sticks of chalk. For three straight hours he storms the broadening integral, refusing to sit while I toss him one calm Socratic hint from my stool every twenty minutes."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Щирий захват", "Radiant Breakthrough"), emote: "🌟" } },
          speaker: "gena",
          text: L(
            "Чверть на одинадцяту він із розмаху ставить фінальну збіжну дужку на четвертій стулці й розвертається до мене — русявий чуб стирчить їжаком, синьо-сірі очі сяють: «Шістсот кельвінів, Петре Миколайовичу! Дивіться — додатний приріст захвату по всьому надтепловому крилу! Ви ж із самого ранку знали, де воно рветься, правда?»",
            "At quarter to eleven he slams the final convergent bracket onto panel four and spins toward me—sandy-blonde hair sticking up in every direction, blue-grey eyes luminous: \"Six hundred Kelvin, Petro Mykolaiovych! Look—positive capture growth right across the epithermal wing! You knew all morning right where it broke, didn't you?\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тихе задоволення", "Quiet Mentor's Pride"),
          text: L(
            "Я легенько цокаю своїм бляшаним кухлем об його побілілі від крейди кісточки пальців, відзначаючи про себе, яким сліпучо ясним стає розум цього хлопця тієї ж миті, коли над його помилкою ніхто не заносить батога.",
            "I clink my tin mug lightly against his chalk-whitened knuckles, noting quietly to myself how incandescent the boy's mind becomes the exact moment nobody holds a whip above his errors."
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_1_c: {
      bg: "lab",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Крижаний сарказм", "Cutting Academic Frost"),
          text: L(
            "Поправивши манжет із холодною кафедральною точністю, я беру повстяну ганчірку й одним повільним рухом стираю його третю рамку з дошки: «Перш ніж визволяти київську фізику від чотирнадцяти сторінок аналізу, аспіранте П'ятаков, варто принаймні засвоїти з гімназійного курсу, чому гарячі ядра рухаються швидше за холодні».",
            "Adjusting my cuff with icy departmental precision, I pick up the felt eraser and wipe his third boxed equation clean in one unhurried sweep: \"Before liberating Kyiv physics from fourteen pages of calculus, Aspirant Pyatakov, one ought at least to master from secondary school why hot nuclei jiggle faster than cold ones.\""
          )
        },
        {
          stage: { left: { char: "marta", mood: L("Співчутлива гримаса", "Sympathetic Wince") }, right: { char: "lev", mood: L("Сумний подих", "Troubled Sigh") } },
          text: L(
            "Марта мимоволі морщиться під своїми латунними окулярами; біля колони професор Бергер важко опускає погляд на наконечник тростини, а Софія мовчки перегортає сторінку.",
            "Marta winces beneath her brass goggles; over by the stone column Professor Berger lowers his gaze heavily toward the tip of his cane while Sofiya turns a page in silence."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Крейдяна блідість", "Chalk-White Shutters"), emote: "❄️" } },
          speaker: "gena",
          text: L(
            "Багрянець миттєво відпливає зі щік Гени, залишаючи обличчя сіро-білим, наче крейда. Не зронивши жодного виправдання, він злазить із ящика, так стискає зламані уламки в кулаці, що вони кришаться на пил, і дерев'яно схиляє голову: «Зрозумів, громадянине докторе наук. Дозвольте повернутися за четвертий обчислювальний стіл».",
            "Every trace of scarlet drains abruptly from Gena's cheeks, leaving him chalk-pale. Without uttering a word of defense, he climbs down off the crate, crushes the broken chalk stubs to powder inside his fist, and bows his head with wooden stiffness: \"Understood, Citizen Doctor of Sciences. Permission to return to computation desk four.\""
          )
        },
        {
          text: L(
            "За п'ять хвилин я сам виписую бездоганну фойгтівську поправку на допплерівське розширення — таблиці четвертого сектора врятовано, проте між дошкою і задніми рядами повисає колючий арктичний протяг.",
            "Within five minutes I write out the exact Voigt Doppler-broadening correction alone—Sector Four's resonance tables are saved, yet a barbed Arctic draft hangs between the blackboard and the rear benches."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Замкнена броня", "Hunched Behind Armor") } },
          text: L(
            "Увесь залишок дня за четвертим столом Гена рахує, жодного разу не підвівши своїх синьо-сірих очей і втягнувши голову в потертий сірий светр — точнісінько як хлопець за казенним муром, який щойно вкотре переконався, що старшим вірити не можна.",
            "All afternoon at desk four, Gena calculates without once lifting his bright blue-grey eyes, shoulders hunched deep inside the frayed grey sweater—every inch a boy behind an institution wall who has just relearned never to trust an elder."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // CHAPTER 2: 1:30 AM BEHIND THE RADIATOR — THE SUGAR-SACK TEXTBOOK
    // =========================================================================
    gena_ch_2: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 2: ПІДРУЧНИК ІЗ ЦУКРОВОГО МІШКА", "ASPIRANT GENA • CH. 2: THE SUGAR-SACK TEXTBOOK"),
      bg: "barracks",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Нічна безсонність", "Midnight Vigil"),
          text: L(
            "Пів на другу ночі; крижаний протяг гуляє темним барачним коридором, де під сірими шинелями хропуть стомлені обчислювачі. Не стуливши очей через крайову умову переносу нейтронів, я беру бляшаний кухоль гарячого цикорію, загорнуту в папір житню булку з маслом і рушаю до нави.",
            "It is half past one in the morning, and an icy draft prowls the dark barracks corridor where exhausted calculators snore beneath grey greatcoats. Kept awake by a stubborn neutron-transport boundary term, I take a tin mug of hot chicory, a paper-wrapped buttered rye roll, and walk toward the nave."
          )
        },
        {
          bg: "lab",
          text: L(
            "Проходячи повз кам'яні сходи на хори в напівтемній лабораторії, я раптом помічаю вузьку смужку синього лампового світла за товстою чавунною трубою парового опалення. Звідти долинає тихий шурхіт паперу й нервове постукування олівця об залізо.",
            "Passing the stone choir-loft staircase in the darkened laboratory, I spot a thin sliver of blue lamp-light leaking from behind a thick cast-iron steam radiator pipe. From that warm alcove comes the faint rustle of paper and the anxious tap of a pencil against iron."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Нічний сховок", "Huddled Midnight Study"), emote: "📖" } },
          text: L(
            "Безшумно ступивши за колону, я бачу Гену: хлопець скоцюрбився на снаружиному ящику у в'язаних рукавичках без пальців, натягнувши комір потертого сірого светра аж до підборіддя. Світло-русяві пасма впали йому на чоло, поки він гарячково виводить рядки під самою батареєю.",
            "Stepping noiselessly behind the pillar, I find Gena curled atop an ammunition crate in fingerless knitted mittens, his frayed grey wool sweater pulled up to his chin. Messy sandy-blonde locks fall across his brow as he scribbles feverishly beside the hissing radiator."
          )
        },
        {
          text: L(
            "На його колінах лежить пошарпаний том математичного аналізу, чию відірвану палітурку він власноруч зшив із грубої бурої мішковини з-під пайкового цукру. Усі береги сторінок списані дрібним олівцем — він по кроках виводить сферичні гармоніки з найпростіших шкільних тотожностей.",
            "Balanced across his knees lies a tattered mathematical analysis textbook whose missing cover he has hand-stitched out of coarse brown ration-sugar sackcloth. Every margin is crammed in tiny pencil—painstakingly re-deriving spherical harmonics from elementary school identities."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Спійманий зненацька!", "Startled Panic!"), emote: "💥" } },
          speaker: "gena",
          text: L(
            "Під моїм черевиком тихо рипить кам'яна плита — Гена здригається, обома долонями захлопує обшиту мішковиною книгу й схоплюється так рвучко, що огризок олівця котиться мені під ноги. «Хто тут?! Я... у мене дозвіл чергового на нічну роботу з таблицями!»",
            "A flagstone creaks softly beneath my boot—Gena gasps, slams the sackcloth-bound volume shut with both hands, and scrambles upright so violently his pencil stub rolls to my feet. \"Who's there?! I—I have the duty officer's clearance for late table work!\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Відчайдушний блеф", "Crimson Bluff"), emote: "💢" } },
          speaker: "gena",
          text: L(
            "Побачивши мене, він спалахує до кінчиків вух і миттєво задирає підборіддя у звичному захисному блефі: «А, це ви, Петре Миколайовичу! Я просто перевіряв друкарські помилки у викладках Тамма по поліномах Лежандра, щоб ваші старші теоретики завтра не спіткнулися!»",
            "Recognizing me, he flushes scarlet to the tips of his ears and throws his chin up in a reflex bluff: \"Oh—it's you, Petro Mykolaiovych! I was just auditing Tamm's Legendre tables for typographical errors so your senior theorists wouldn't trip tomorrow!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лагідна проникливість", "Gentle Perception"),
          text: L(
            "Не викриваючи його хитрощів жодним словом, я нахиляюся, підіймаю погризений олівець і мимохідь бачу чернетку на підлозі — елементарне інтегрування частинами з п'ятого класу гімназії. Цей хлопець потайки серед ночі латає три пропущені роки базової шкільної математики.",
            "Without exposing his bluff by a single syllable, I stoop to retrieve the chewed pencil stub and catch sight of a loose scratch sheet—elementary gymnasium integration by parts. Secretly, in the dead of night, this boy is patching three missing years of formal school mathematics by hand."
          )
        },
        {
          music: "tender",
          item: "salo",
          speaker: "bolbochan",
          protagMood: L("Тиха турбота", "Quiet Warmth"),
          text: L(
            "Замість допиту я мовчки розгортаю на краю ящика теплу житню булку з маслом і скибкою домашнього сала та присуваю свійруючий кухоль цикорію до його забруднених чорнилом рукавичок. «Перевіряти Тамма натщесерце о другій ночі — злочин проти термодинаміки, Гено. Їж, поки булка не охолола».",
            "Instead of an interrogation, I quietly unwrap a warm buttered rye roll with a slice of cured lard on the crate edge and slide my steaming mug of chicory toward his ink-stained mittens. \"Auditing Tamm on an empty stomach at half past one is a crime against thermodynamics, Gena. Eat while the bread holds heat.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тріщина в броні", "Armor Cracking"), emote: "💧" } },
          speaker: "gena",
          text: L(
            "Гена дивиться на хліб, потім на пару над кухлем, відкриває рота для чергової колючої відповіді — і раптом його плечі у завеликому халаті безсило опадають. «Ви... ви ж усе побачили на чернетці, правда? Я навіть формулу Родріга виводжу навпомацки, як сліпий...»",
            "Gena stares at the bread, then at the steam curling off the mug, opens his mouth for another prickly retort—and abruptly his shoulders sag inside the oversized coat. \"You... you saw the scratch sheet, didn't you? I'm deriving Rodrigues's formula blind by hand because nobody ever taught me the steps...\""
          )
        },
        {
          item: null,
          stage: { center: { char: "gena", mood: L("Гірка щирість", "Stripped Honesty") } },
          speaker: "gena",
          text: L(
            "Він повільно сідає назад до теплої труби, проводячи великим пальцем по суворому шпагату на мішковинній обкладинці. «У мене не було ні десятирічки, ні репетиторів, Петре Миколайовичу. Я перескочив із вечірнього робітфаку одразу на фізфак — просто зубрив фінальні теореми напам'ять, а ночами докопувався, звідки вони беруться».",
            "Slowly he sinks back beside the warm pipe, running his thumb along the rough twine stitching of the sugar-sack cover. \"I never had a ten-year school or private tutors, Petro Mykolaiovych. I leaped straight from a night workers' rabfak sheet into university physics—memorizing theorems from the top down and staying up nights to reverse-engineer their roots.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Шана до праці", "Deep Respect"),
          text: L(
            "Спершись плечем об чавунну колону біля радіатора, я дивлюся на акуратні стібки цукрової мішковини. «Математики-самоуки нерідко беруть крутіші скелі, ніж вихованці столичних гімназій. Де ти навчився так лагодити книжки, Геннадію?»",
            "Leaning my shoulder against the iron pillar beside the radiator, I study the neat twine stitches holding the sackcloth spine together. \"Self-taught mathematicians often scale steeper cliffs than capital gymnasium boys. Where did you learn to mend a book like that, Gennadiy?\""
          )
        },
        {
          music: "lullaby",
          stage: { center: { char: "gena", mood: L("Далекий спогад 1933-го", "Haunted Memory of 1933"), emote: "🕯️" } },
          speaker: "gena",
          text: L(
            "Ясні синьо-сірі очі хлопця опускаються на чавунні ребра батареї, а голос тихшає майже до шепоту пари: «У Дніпропетровському державному дитбудинку номер сім. Мене привезли туди навесні тридцять третього року — я був такий малий, що навіть не пам'ятаю обличчя батька й матері».",
            "The boy's clear blue-grey eyes drop to the cast-iron ribs of the radiator, his voice sinking nearly to the whisper of the steam: \"At Dnipropetrovsk State Children's Home Number Seven. They brought me in during the spring of thirty-three—I was too small even to remember my father's or mother's faces.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Материн буквар", "Mother's Primer") } },
          speaker: "gena",
          text: L(
            "«Пам'ятаю тільки оточений залізничний перон, свистки патруля і крижані материні пальці, які запхнули мені за пазуху старий арифметичний задачник за хвилину до того, як натовп розірвали. Той задачник я теж обшивав мішком з-під казенної крупи, щоб старші хлопці не пустили на самокрутки».",
            "\"All I remember is a cordoned railway platform, patrol whistles, and my mother's freezing fingers pressing a torn arithmetic primer inside my coat a minute before the crowd broke apart. I stitched that primer in ration-grain sacking too, so the older boys wouldn't shred the pages for cigarette paper.\""
          )
        },
        {
          protagMood: L("Стиснуте серце", "Pierced Silence"),
          text: L(
            "У синьому колі маленької настільної лампи вся його денна задиристість раптом стає пронизливо зрозумілою. Кожна його гучна заява біля дошки оплачена роками сирітського холоду, де за спиною не стояло жодної живої душі.",
            "Inside the small blue pool of the desk lamp, all of his loud daytime bravado comes suddenly into aching focus. Every sweeping proclamation he shouts at the chalkboard was forged across years of orphan cold with not a single living soul standing behind his back."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Холодна стіна 1937-го", "The 1937 Inspection Wall"), emote: "❄️" } },
          speaker: "gena",
          text: L(
            "Гена ковтає клубок у горлі й стискає кухоль обома долонями в рукавичках. «А восени тридцять сьомого половину наших вихователів забрали за одну ніч, а чотирнадцятирічних пацанів вишикували вздовж холодної тинькованої стіни перед комісією трудрезервів — кого на технічний робітфак, а кого просто в шлакові цехи до доменних печей».",
            "Swallowing hard, Gena wraps both mittened hands tightly around the hot tin mug. \"Then in autumn thirty-seven half our teachers vanished overnight, and state labor selectors lined us fourteen-year-olds along a freezing plaster wall—sorting who went to technical rabfak and who marched straight to the blast-furnace slag pits.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тінь товариша", "Ghost of a Friend"), emote: "💧" } },
          speaker: "gena",
          text: L(
            "«Поруч зі мною стояв мій друг Павло — тихий хлопець, креслив краще за всіх у спальні. Коли інспектор гаркнув на нього із кубічним коренем, Павло розгубився, затнувся й прошепотів \"я не знаю\"... і вже за годину його повезли у відкритій вугільній платформі на ливарний двір».",
            "\"Right next to me stood my friend Pavlo—quiet kid, best draftsman in our dormitory. When the selector barked a cubic root at him, Pavlo flinched, stammered *'I don't know'*... and within an hour they loaded him onto an open coal flatbed bound for the foundry yards.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Крик заради виживання", "Shouting to Survive") } },
          speaker: "gena",
          text: L(
            "«Коли інспектор ступив до мене, я викрикнув відповідь на всі легені ще до того, як устиг перемножити числа в голові. А потім три ночі поспіль сидів під голою лампочкою в умивальні без сну, поки не довів те рівняння до кінця, щоб до наступної перевірки воно стало правдою».",
            "\"When the inspector stepped in front of me next, I shouted an answer at the top of my lungs before I'd even finished multiplying in my head. Then I sat awake three nights straight beneath a naked washroom bulb until I made that theorem true before the next inspection.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Беззахисний погляд", "Unarmored Blue-Grey Eyes"), emote: "🕯️" } },
          speaker: "gena",
          text: L(
            "Він підводить на мене чисті, беззахисні синьо-сірі очі й криво всміхається кутиком губ: «Десять років минуло, Петре Миколайовичу, а щоразу, коли ви чи Бергер ставите мені питання, потилиця знову чує ту крижану тиньковану стіну. Здається — скажу \"не знаю\", і мене завтра ж спишуть у шлаковий цех».",
            "He lifts bare, unguarded blue-grey eyes to mine with a crooked tremor at the corner of his mouth: \"Ten years later, Petro Mykolaiovych, every time you or Berger ask me a question, the back of my neck still feels that freezing plaster wall. Part of me still believes one *'I don't know'* puts me straight on the slag-pit truck.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Батьківська ніжність", "Fierce Mentor Tenderness"),
          text: L(
            "Я дивлюся на підручник у цукровій мішковині й на двадцятитрирічного вцілілого хлопчика біля монастирської труби, відчуваючи під ребрами такий гострий, захисний щем, якого не будила в мені жодна академічна нагорода. Скільки ж ночей він сам-один тримав на плечах власне небо.",
            "Looking down at the sugar-sack textbook and the twenty-three-year-old survivor huddled against the monastery steam pipe, I feel a fierce, protective ache beneath my ribs that no academic honor ever stirred. How many hundreds of nights has he held up his own sky entirely alone."
          )
        },
        {
          text: L(
            "За високим стрілчастим вікном зимовий вітер січе паморозь по склу, а в тісному колі синьої лампи Гена мовчки чекає, що я зроблю з його вперше оголеною таємницею.",
            "Outside the high lancet window winter wind lashes frost across the leaded panes, while inside our small blue ring of lamp-light Gena waits silently to see what I will do with his stripped-bare secret."
          )
        }
      ],
      choicePrompt: () => L(
        "О пів на другу ночі за гарячою трубою Гена вперше відкрив правду про дитбудинок №7. Як ви відповісте?",
        "At 1:30 AM behind the steam pipe, Gena has laid bare the truth of Orphanage No. 7. How do you answer him?"
      ),
      choices: () => [
        {
          label: L(
            "Сісти поруч на ящик, розділити хліб із чаєм і тихо сказати: «Під моїм дахом, Гено, зі слів \"я ще не знаю\" починається кожне справжнє відкриття — у жодну ливарню тебе звідси ніхто не пожене».",
            "Sit right beside him on the crate, share the midnight bread and tea, and tell him gently: \"Under my roof, Gena, 'I don't know yet' is how every real discovery begins—no one is marching you to any foundry here.\""
          ),
          tag: L("Гена +12💗 | Гідність +8 | Мораль +5", "Gena +12💗 | Dignity +8 | Moral +5"),
          effects: { affection: { gena: 12 }, dignity: 8, moral: 5, noRivalry: true },
          next: "gena_ch_2_a"
        },
        {
          label: L(
            "Подарувати йому власні київські конспекти задачника академіка Кравчука й започаткувати таємні нічні штудії удвох, де ніхто не виставляє оцінок.",
            "Gift him Academician Kravchuk's Kyiv problem-book notes and start a private midnight tutorial where nobody keeps score."
          ),
          tag: L("Гена +10💗 | Бімба +6% | Самвидав +1", "Gena +10💗 | Bimba +6% | Samizdat +1"),
          effects: { affection: { gena: 10 }, bimba: 6, samizdat: 1, noRivalry: true },
          next: "gena_ch_2_b"
        },
        {
          label: L(
            "Суворо наказати йому негайно йти спати, бо невиспані аспіранти влаштовують аварії в лабораторії.",
            "Tell him sternly to get to sleep because sleep-deprived aspirants cause lab accidents."
          ),
          tag: L("Гена -6💗 | Образа +1 | Бімба +2%", "Gena -6💗 | Resentment +1 | Bimba +2%"),
          effects: { affection: { gena: -6 }, resentment: { gena: 1 }, bimba: 2, noRivalry: true },
          next: "gena_ch_2_c"
        }
      ]
    },

    gena_ch_2_a: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Надійне плече", "Steadfast Sanctuary"),
          text: L(
            "Я сідаю просто поруч із ним на вузький снаружиний ящик, розламую житню булку навпіл і кладу більшу частину йому в долоню: «Послухай мене уважно, Геннадію. Під моїм дахом зі слів \"я ще не знаю\" починається кожне справжнє відкриття — у жодну ливарню тебе звідси ніхто й ніколи не пожене».",
            "Sitting right beside him on the narrow ammunition crate, I break the buttered rye roll in two and press the larger half into his mittened palm: \"Listen to me carefully, Gennadiy. Under my roof, *'I don't know yet'* is how every real discovery begins—and no one is ever marching you to any foundry from here.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Сльози полегшення", "Trembling Relief"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Гена опускає погляд на хліб, довго мовчить, тільки часто кліпає світлими віями, щоб не виказати вологи в кутиках синьо-сірих очей. «Дивно так... За десять років мені вперше дозволили чогось не знати — і земля під ногами не провалилася».",
            "Gena stares down at the bread in long silence, blinking his pale lashes hard to keep the moisture at the corners of his blue-grey eyes from spilling. \"Strange... In ten years nobody ever gave me permission not to know something—and the floor didn't even collapse.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха усмішка", "Gentle Evening Humor"),
          text: L(
            "Наше плече до плеча гріє краще за чавунну трубу; я розгортаю його підручник у цукровій мішковині на розділі про приєднані поліноми Лежандра. «Пів години на сферичні гармоніки й допивання цикорію, юначе, а тоді марш у ліжко — це вже наказ наукового керівника».",
            "Shoulder to shoulder beside the warm iron pipe, I open his sugar-sack textbook gently to the chapter on associated Legendre polynomials. \"Thirty minutes on spherical harmonics while we finish the chicory, young man, and then straight to your bunk—by order of your advisor.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Спокійне тепло", "Peaceful Trust"), emote: "✨" } },
          text: L(
            "Коли о другій з чвертю я гашу синю лампу, Гена вперше йде до барака без своєї колючої військової ходи — інколи він поглядає на мене збоку так, ніби нарешті знайшов дім, якого не мав із тридцять третього року.",
            "When I click off the blue lamp at quarter past two, Gena walks back toward the barracks stripped of his prickly defensive stride—glancing sideways at me as though he has finally stumbled into a home missing since thirty-three."
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_2_b: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          item: "samizdat_book",
          speaker: "bolbochan",
          protagMood: L("Спадкоємність школи", "Passing the Torch"),
          text: L(
            "Я дістаю з внутрішньої кишені піджака власний потертий зошит у полотняній палітурці — рукописні задачі з київського семінару Михайла Пилиповича Кравчука — і кладу його поверх цукрової мішковини. «Тут уся відсутня ланка від елементарних інтегралів до ортогональних систем, Гено. Тричі на тиждень о півночі розбиратимемо їх удвох — без протоколів і без свідків».",
            "Reaching inside my coat pocket, I draw out my own worn clothbound notebook—hand-copied problem sets from Academician Mykhailo Kravchuk's Kyiv seminar—and lay it atop his sugar-sack cover. \"Here is every missing rung from basic integrals to orthogonal systems, Gena. Three midnights a week we climb them together—off the record, nobody keeping score.\""
          )
        },
        {
          item: null,
          stage: { center: { char: "gena", mood: L("Благоговійний захват", "Reverent Awe"), emote: "📘" } },
          speaker: "gena",
          text: L(
            "Гена обережно торкається мого зошита кінчиками пальців у в'язаних рукавичках, наче святині, боючись забруднити сторінки чорнилом. «Справжні семінарські листки Кравчука... Їх же вилучили з усіх бібліотек після тридцять восьмого! І ви довіряєте їх мені?»",
            "Gena touches the clothbound notebook reverently with his mittened fingertips as though handling a relic, terrified of smudging a page. \"Kravchuk's actual Kyiv seminar sheets... They pulled every copy from university libraries after thirty-eight! And you trust me with yours?\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Аристократична віра", "Unshakeable Faith"),
          text: L(
            "«Жива наука зберігається не в спецхранах, Геннадію, а в головах учнів, яким вистачило впертості шити підручники з мішковини. Тільки одна умова: після першої години ночі жодної математики — інакше Кравчук би сам відібрав у нас крейду».",
            "\"Living mathematics isn't preserved in locked censors' vaults, Gennadiy, but inside the heads of students stubborn enough to stitch textbooks out of sugar sacks. One condition only: lights out strictly at one in the morning, or Kravchuk's ghost would confiscate our chalk himself.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Горде світло", "Fierce Devotion"), emote: "🌟" } },
          text: L(
            "Притиснувши обидві книги до грудей поверх потертого сірого светра, хлопець виструнчується з таким сяйвом у синьо-сірих очах, що я вже знаю: за кілька місяців цей сирота з Дніпра наздожене й пережене столичних доцентів.",
            "Pressing both volumes tightly against his frayed grey sweater, the boy stands tall with such fierce radiance in his blue-grey eyes that I already know: within months, this Dnipro orphan will outrun every spoiled docent from Moscow."
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_2_c: {
      bg: "lab",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Сувора дисципліна", "Stern Regulation"),
          text: L(
            "Я залишаю булку на краю ящика, але говорю сухо й безапеляційно, як керівник зміни: «Твоє минуле пояснює прогалини, П'ятаков, проте о пів на другу ночі місце аспіранта — в казармі, а не за батареєю. Невиспані голови завтра спалюють прилади й підводять увесь колектив».",
            "I leave the roll on the crate edge, yet keep my tone dry and uncompromising as a shift director: \"Your past explains the gaps, Pyatakov, but at half past one an aspirant belongs in his bunk, not behind a steam pipe. Sleep-deprived heads burn out instruments tomorrow and endanger the entire laboratory.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Різке закриття", "Slammed Shutters"), emote: "❄️" } },
          speaker: "gena",
          text: L(
            "Гена здригається так, наче йому дали ляпаса за відвертість; миттєво ховає обличчя в тінь і запихає підручник із цукрової мішковини під пахву. «Вибачте за порушення режиму, Петре Миколайовичу. Більше не повториться — булку візьміть собі».",
            "Gena flinches as though struck across the mouth for speaking plainly; in a heartbeat his face shutters into shadow and he shoves the sugar-sack textbook beneath his arm. \"Apologies for the curfew breach, Petro Mykolaiovych. It won't happen again—keep your bread.\""
          )
        },
        {
          text: L(
            "Він клацає вимикачем синьої лампи й швидко минає мене по кам'яних сходах, навіть не доторкнувшись до гарячого цикорію.",
            "He clicks off the blue desk lamp and brushes swiftly past me down the flagstones without touching either the bread or the steaming chicory."
          )
        },
        {
          protagMood: L("Гіркий осад", "Lingering Regret"),
          text: L(
            "Формально режим сну відновлено, але дивлячись на самотній паруючий кухоль біля батареї, я розумію, що щойно власноруч повернув хлопця обличчям до тієї холодної тинькованої стіни.",
            "Technically dormitory discipline stands preserved, yet staring down at the untouched mug steaming beside the radiator, I know I have just turned the boy back toward that freezing plaster wall myself."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // CHAPTER 3: FRAU BLITZ'S SMOKING COIL & THE COURAGE OF THREE QUIET WORDS
    // =========================================================================
    gena_ch_3: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 3: ТРИ НАЙСМІЛИВІШІ СЛОВА", "ASPIRANT GENA • CH. 3: THREE QUIET WORDS"),
      bg: "lab",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Передчуття грози", "Pre-Storm Observation"),
          text: L(
            "На високих кам'яних хорах над монастирською навою басовито гудуть мідні шини високої напруги. Двадцятидворічна Марта «Фрау Бліц» Ліндеманн підключає допоміжну батарею імпульсних конденсаторів до живлення високочастотного контуру циклотрона.",
            "High up in the stone choir loft above the monastery nave, thick copper busbars hum with high-voltage promise. Twenty-two-year-old Marta \"Frau Blitz\" Lindemann clamps an auxiliary pulse-capacitor bank onto the cyclotron oscillator feed."
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Нетерплячий запал", "Eager Confidence") }, right: { char: "marta", mood: L("Азартна посмішка", "Manic Grin"), emote: "⚡" } },
          speaker: "marta",
          text: L(
            "Насунувши латунні окуляри з білого боба на очі, Марта хижо шкіриться до Гени через плече: «Гере П'ятаков, ви точно перевірили паразитну індуктивність цієї плетеної мідної шини на шести мегагерцах, перш ніж ми дамо повний розряд?»",
            "Pulling her brass goggles down from her white bob, Marta grins manic delight over her shoulder at Gena: \"Herr Pyatakov, did you actually measure the parasitic inductance of this braided copper lead at six megacycles before we unleash full juice?\""
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Стара звичка хизуватися", "Old Reflex Bravado"), emote: "🔥" }, right: { char: "marta", mood: L("Рука на реостаті", "Hand on the Dial") } },
          speaker: "gena",
          text: L(
            "Помітивши, як я підіймаюся крученими сходами із записником, Гена за старою звичкою випинає груди в потертому сірому светрі й недбало махає забрудненим манжетом: «Елементарно, фройляйн Ліндеманн! Я порахував поріг контуру в голові ще за обідом — крутіть реостат одразу на вісімдесят кіловольт!»",
            "Spotting me climbing the spiral stairs with my notebook, Gena swells by old habit inside his frayed grey sweater and waves an ink-stained cuff: \"Elementary, Fräulein Lindemann! I calculated the parasitic threshold in my head over lunch—spin the rheostat straight to eighty kilovolts!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Миттєва тривога", "Sharp Warning"),
          text: L(
            "Ступивши на верхню сходинку, я підіймаю руку: «Стій на п'ятдесяти, Марто — на шести мегагерцах скін-ефект у плетеній міді підкине опір утричі!» — та рука Марти в гумовій рукавиці вже радісно докручує порцелянове колесо за сімдесят п'ять.",
            "Reaching the top step, I throw up a warning hand: \"Hold at fifty, Marta—at six megacycles skin-effect in braided copper triples the damping surge!\"—just as Marta's rubber-gloved hand joyfully twists the porcelain wheel past seventy-five."
          )
        },
        {
          music: "crisis",
          text: L(
            "ТРІСЬ-БАХ! Фіолетова дуга перестрибує через дросельну котушку, заливаючи хори різким металевим духом озону, а за мить паперово-масляний конденсатор вибухає з таким святковим пістолетним пострілом, що під склепінням злітають голуби.",
            "*CRACK-BANG!* A violet arc leaps across the choke coil, flooding the choir loft with the sharp metallic bite of ozone before a paper-oil condenser explodes like a celebratory pistol shot loud enough to scatter pigeons in the rafters."
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Ошелешений шок", "Stunned Shock"), emote: "💥" }, right: { char: "marta", mood: L("У диму, але щаслива", "Sooty Glee"), emote: "💨" } },
          text: L(
            "Клуби білого парафінового диму здіймаються до вітражного вікна-троянди, і тієї ж секунди всі верхні люстри монастиря гаснуть до тьмяного аварійного світла — внизу з важким залізним стуком вибило головний автомат підстанції.",
            "Clouds of white paraffin smoke billow toward the stained-glass rose window, and in the same heartbeat every chandelier in the monastery drops to dim emergency battery glow—downstairs, the main substation breaker has clanked shut."
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Блідий як крейда", "Chalk-White Dread") }, right: { char: "marta", mood: L("Кашляє крізь сміх", "Coughing Grin") } },
          speaker: "marta",
          text: L(
            "Зсунувши закопчені окуляри на чоло, Марта весело відкашлюється: «Пречудова акустика, гере П'ятаков, хоча ваша усна індуктивність помилилася десь на два порядки!» — але Гена біля димлячої котушки вже побілів як полотно.",
            "Shoving soot-smudged goggles up onto her forehead, Marta coughs brightly: \"Magnificent acoustics, Herr Pyatakov, though your mental inductance missed by two orders of magnitude!\"—yet beside the smoking coil Gena has already drained white as linen."
          )
        },
        {
          text: L(
            "Перш ніж я встигаю замкнути розрядну штангу на землю, знизу по кам'яних сходах лунає швидкий карбований стукіт чобіт, і важкі дубові двері хорів розчахуються навстіж.",
            "Before I can even hook the grounding rod onto the busbar, brisk military boots ring rapidly up the stone steps and the heavy oak doors of the choir loft bang wide open."
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Крижана лють", "Commanding Fury"), emote: "⚡" } },
          speaker: "valeria",
          text: L(
            "Крізь сизий дим на хори входить майор Валерія у темному однострої НКВС, одним гострим поглядом окидаючи розірваний конденсатор і погаслу наву внизу.",
            "Major Valeria strides through the drifting blue smoke in her dark NKVD uniform, her sharp eyes sweeping in a single glance from the ruptured oil condenser to the darkened nave below."
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Вимога рапорту", "Demanding Accountability") } },
          speaker: "valeria",
          text: L(
            "«Негайно доповісти!» — карбує Валерія, поклавши долоню в рукавичці біля ременя кобури. «Ви щойно знеструмили весь об'єкт разом із моїм шифрувальним телеграфом! Чий халатний розрахунок спалив батарею — чи це дефектний німецький монтаж Ліндеманн?!»",
            "\"Report immediately!\" Valeria snaps, resting one gloved hand beside her holster strap. \"You just knocked out main monastery power right down to my cipher telegraph! Whose negligent calculation blew this bank—or was it Lindemann's faulty German wiring?!\""
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Буря всередині", "Inner Tempest") }, right: { char: "marta", mood: L("Напружена тиша", "Rigid Silence"), emote: "💧" } },
          text: L(
            "Усмішка миттєво зникає з обличчя Марти: для двадцятидворічної німецької полоненої в шарашці слова «дефектний німецький монтаж» у рапорті майора пахнуть статтею про саботаж.",
            "The grin vanishes instantly from Marta's soot-streaked face: for a twenty-two-year-old German prisoner in a sharashka, the phrase *faulty German wiring* in an officer's report smells lethally of a sabotage charge."
          )
        },
        {
          protagMood: L("Мовчазна перевірка", "Silent Crucible"),
          text: L(
            "Я бачу, як судомно сіпається кадик над коміром потертого сірого светра Гени. Усі десять років сирітського інстинкту з-під тієї холодної стіни тридцять сьомого року зараз кричать йому блефувати, сипати термінами або промовчати, коли підозра вже впала на Мартин дріт.",
            "I see Gena's throat work convulsively above the collar of his frayed grey sweater. Every survival reflex hammered into him along that 1937 orphanage wall is screaming at him right now to bluff, flood the room with jargon, or stay quiet while suspicion lands on Marta's lead."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Погляд на наставника", "Looking to Petro") } },
          text: L(
            "На одну невагому секунду його ясні синьо-сірі очі повертаються просто до мене — перевіряючи, чи справді дах, про який ми говорили біля нічної батареї, витримає, коли в кімнату ввійшов однострій.",
            "For one suspended second his bright blue-grey eyes dart straight to mine—testing whether the sanctuary roof promised behind the midnight radiator actually holds when a dark uniform fills the doorway."
          )
        },
        {
          music: "tender",
          stage: { center: { char: "gena", mood: L("Тремтяча відвага", "Trembling Courage"), emote: "🕯️" } },
          text: L(
            "Тяжко ковтнувши десятирічний страх, Гена робить крок уперед на помітно тремтячих колінах, затуляючи собою Марту, і ховає забруднені чорнилом руки за спину.",
            "Swallowing hard against ten years of terror, Gena steps one full pace forward on visibly trembling knees, placing himself squarely ahead of Marta with his ink-stained hands locked behind his back."
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Чесний голос", "Unarmored Truth"), emote: "✨" }, right: { char: "valeria", mood: L("Пильний подив", "Surprised Scrutiny") } },
          speaker: "gena",
          text: L(
            "«Монтаж фрау Ліндеманн був бездоганний, товаришу майор. Я не знав коефіцієнта загасання скін-ефекту на шести мегагерцах і сам наказав дати вісімдесят кіловольт наодинці з пам'яті. Зачекайте — дозвольте нам із Петром Миколайовичем виміряти імпеданс як слід, і за сорок хвилин ми відновимо лінію».",
            "\"Frau Lindemann's wiring was flawless, Comrade Major. I didn't know the skin-effect damping factor at six megacycles, and I ordered eighty kilovolts off an unverified mental guess. Wait—let Petro Mykolaiovych and me measure the impedance properly, and we'll have the line restored within forty minutes.\""
          )
        },
        {
          text: L(
            "«Я не знав». Три тихі слова, які половину життя здавалися йому квитком на вугільну платформу до шлакових печей, чисто й рівно звучать під кам'яним склепінням хорів — і стеля не падає йому на голову.",
            "*I didn't know.* Those three quiet words he spent half his life believing would march him onto a coal truck for the slag pits ring clear beneath the stone ribs of the loft—and the sky does not fall."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Блискуче прикриття", "Imperturbable Backing"),
          text: L(
            "Я миттєво стаю пліч-о-пліч із хлопцем і з незворушною київською елегантністю торкаюся латунною лінійкою п'ятикарбованцевого пробитого конденсатора: «Цілком робоча калібровка пробою на високих частотах, майоре Валеріє. Відрадно бачити, що ваш головний автомат спрацьовує саме тоді, коли мої аспіранти перевіряють верхню межу контуру».",
            "Stepping smoothly shoulder-to-shoulder with the boy, I tap the burst five-ruble paper condenser with my brass slide rule in deadpan Kyiv poise: \"Entirely routine high-frequency breakdown calibration, Major Valeria. Gratifying to confirm your substation breaker trips cleanly when my aspirants probe the upper envelope.\""
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Стійкий погляд", "Unflinching") }, right: { char: "valeria", mood: L("Охололий гнів", "Tempered Authority") } },
          speaker: "valeria",
          text: L(
            "Валерія примружено переводить погляд із моїх спокійних вусів на блідого, але прямого Гену — навіть її підкуповує молодий фізик, який бере провину прямо на себе замість звичного перекладання на сусіда.",
            "Valeria narrows her dark eyes from my calm handlebar mustache to Gena's pale yet upright posture—disarmed despite herself by a young physicist who claims an error straight to her face instead of pointing at a prisoner."
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Очікує слова керівника", "Awaiting Chief's Word") } },
          speaker: "valeria",
          text: L(
            "«Даю двадцять хвилин на відновлення фази в шифрувальній, докторе Болбочан, і підписаний акт вимірювань мені на стіл до вечора! А щодо дисциплінарного стягнення для П'ятакова за самовільний пуск — слухаю вашу рекомендацію як керівника сектору».",
            "\"Twenty minutes to restore phase power to my cipher room, Doctor Bolbochan, and a signed impedance log on my desk by dusk! As for disciplinary penalties on Pyatakov's rash surge—I am waiting on your recommendation as sector chief.\""
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Запаморочлива свобода", "Dizzying Liberation"), emote: "🌟" }, right: { char: "marta", mood: L("Мовчазна вдячність", "Quiet Gratitude") } },
          text: L(
            "Біля холонучої котушки Гена повільно видихає повітря на повні груди, немов людина, яка щойно скинула пудовий залізний панцир, а Марта з тихою повагою дивиться на хлопця, який прикрив її перед одностроєм.",
            "Beside the cooling coil Gena draws a deep, dizzying breath like a diver shedding iron armor, while Marta watches the boy who shielded her before an NKVD officer with newfound quiet respect."
          )
        }
      ],
      choicePrompt: () => L(
        "Майор Валерія чекає вашого слова щодо провини Гени, який щойно вперше в житті чесно вимовив «я не знав». Як ви вчините?",
        "Major Valeria awaits your word on Gena after he spoke the bravest honest confession of his life. What do you do?"
      ),
      choices: () => [
        {
          label: L(
            "Взяти половину відповідальності на власні плечі перед Валерією, а потім тепло стиснути плече Гени й сказати, що сьогодні пишаєтеся його чесністю більше, ніж десятьма теоремами.",
            "Take half the blame onto your own shoulders in front of Valeria, then clasp Gena's shoulder warmly afterward and tell him you were prouder of his honesty today than of ten perfect theorems."
          ),
          tag: L("Гена +12💗 | Валерія +2 | Підозра -4 | Гідність +8", "Gena +12💗 | Valeria +2 | Suspicion -4 | Dignity +8"),
          effects: { affection: { gena: 12, valeria: 2 }, suspicion: -4, dignity: 8, noRivalry: true },
          next: "gena_ch_3_a"
        },
        {
          label: L(
            "Перетворити спалений конденсатор на тріумфальний спільний експеримент утрьох із Мартою та Геною, одразу знявши точну криву скін-ефекту.",
            "Turn the blown capacitor into a triumphant three-way experiment with Marta and Gena, mapping the exact skin-effect curve together."
          ),
          tag: L("Гена +9💗 | Марта +3 | Бімба +8%", "Gena +9💗 | Marta +3 | Bimba +8%"),
          effects: { affection: { gena: 9, marta: 3 }, bimba: 8, noRivalry: true },
          next: "gena_ch_3_b"
        },
        {
          label: L(
            "Дозволити Валерії позбавити Гену недільної перепустки «для виховання скромності через статутну дисципліну».",
            "Let Valeria dock Gena's Sunday pass \"to teach him humility through regulation discipline.\""
          ),
          tag: L("Гена -10💗 | Образа +1 | Мораль -7", "Gena -10💗 | Resentment +1 | Moral -7"),
          effects: { affection: { gena: -10 }, resentment: { gena: 1 }, moral: -7, noRivalry: true },
          next: "gena_ch_3_c"
        }
      ]
    },

    gena_ch_3_a: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "valeria", mood: L("Стримана повага", "Crisp Respect") } },
          speaker: "bolbochan",
          protagMood: L("Шляхетний щит", "Aristocratic Shield"),
          text: L(
            "«Жодних стягнень, товаришу майор: пуск затвердив я сам як науковий керівник, отже й відповідальність за п'ятикарбованцевий конденсатор лежить порівну на мені», — спокійно відповідаю я. Валерія уважно витримує мій погляд, коротко киває й виходить за дубові двері без жодного запису в штрафний журнал.",
            "\"No disciplinary entries, Comrade Major: as sector chief I authorized the high-voltage run, so half that five-ruble condenser rests squarely on my ledger,\" I answer evenly. Valeria holds my gaze a beat, nods curtly in quiet respect for clean command, and exits through the oak doors without logging a reprimand."
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Легке запаморочення", "Breathless Wonder"), emote: "💗" }, right: { char: "marta", mood: L("Теплий поштовх ліктем", "Warm Salute"), emote: "🔧" } },
          speaker: "marta",
          text: L(
            "Коли кроки чобіт стихають унизу, Марта легенько штовхає Гену ліктем у сірий светр і незвично м'яко каже: «Дякую, гере П'ятаков... це було по-лицарськи», — перш ніж спуститися вмикати головний рубильник.",
            "Once her boots fade down the spiral stairs, Marta nudges Gena's grey sweater sleeve with her elbow and says with rare softness, \"Danke, Herr Pyatakov... that was proper chivalry,\" before trotting down to reset the main breaker."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Сяючі очі", "Luminous Eyes"), emote: "✨" } },
          speaker: "bolbochan",
          protagMood: L("Глибока гордість", "Profound Pride"),
          text: L(
            "Залишившись із ним наодинці серед запаху озону, я міцно кладу долоню на його худорляве плече: «Слухай мене, Геннадію. Сьогодні, коли ти ступив уперед і сказав правду, я пишався тобою більше, ніж якби ти приніс мені десять бездоганних теорем».",
            "Alone with him amid the fading tang of ozone, I clasp his lean shoulder warmly: \"Hear me well, Gennadiy. When you stepped forward today and spoke those three honest words, I was prouder of you than if you had handed me ten flawless theorems.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Вільна усмішка", "Unburdened Smile"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Гена накриває мою кисть своєю теплою, забрудненою крейдою долонею на одну щиру мить і вперше сміється легко й вільно, без жодної тіні сирітського страху: «Тоді бери міст Вітстона, Петре Миколайовичу — зараз виміряємо цей проклятий скін-ефект по-справжньому!»",
            "Gena covers my hand briefly with his own warm, chalk-stained palm and laughs—light, boyish, wholly free of orphanage dread for the first time in his life: \"Then grab the Wheatstone bridge, Petro Mykolaiovych—let's measure this damned skin-effect for real!\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_3_b: {
      bg: "lab",
      music: "comedy",
      lines: () => [
        {
          stage: { center: { char: "valeria", mood: L("Прагматична згода", "Pragmatic Nod") } },
          speaker: "bolbochan",
          protagMood: L("Науковий азарт", "Experimental Panache"),
          text: L(
            "«Найкраще стягнення для фізика, майоре Валеріє — змусити його за годину перетворити аварію на таблицю коефіцієнтів для всієї установки», — ввічливо пропоную я. Валерія сухо хмикає, дає нам рівно годину й залишає хори у нашому розпорядженні.",
            "\"The finest penance for any physicist, Major Valeria, is turning a blown condenser within one hour into an impedance table for the entire accelerator,\" I propose briskly. Valeria gives a dry snort, grants us sixty minutes flat, and leaves the choir loft in our hands."
          )
        },
        {
          music: "tender",
          stage: { left: { char: "gena", mood: L("Чистий захват", "Pure Scientific Joy"), emote: "📐" }, right: { char: "marta", mood: L("Іскристий дует", "Electric Teamwork"), emote: "⚡" } },
          text: L(
            "Те, що починається далі, схоже на джаз утрьох: Марта впаює свіжий масляний блок і плавно жене частоту від одного до восьми мегагерців, я знімаю фазовий зсув на осцилографі, а Гена блискавично будує логарифмічну пряму скін-ефекту.",
            "What follows plays out like three-piece chamber jazz: Marta solders a fresh oil block and sweeps frequency smoothly from one to eight megacycles, I read phase lag off the cathode scope, and Gena plots the logarithmic skin-effect slope at lightning speed."
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Нове відкриття", "Unarmored Discovery"), emote: "🌟" }, right: { char: "marta", mood: L("Щирий захват", "Impressed Grin") } },
          speaker: "gena",
          text: L(
            "«Корінь квадратний із частоти плюс поправка на крок плетіння жилки!» — вигукує Гена, але вже без колишньої пихи, а з чистим захватом дослідника, якому більше не треба прикидатися всезнайком. «Господи, наскільки ж легше думати, коли не витрачаєш пів мозку на блеф!»",
            "\"Square-root frequency scaling plus a braid-pitch correction term!\" Gena exclaims—no longer boasting from behind a mask, just blazing with pure experimental joy. \"Good Lord, how much faster a brain runs when half of it isn't busy guarding a bluff!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тепла гармонія", "Warm Satisfaction"),
          text: L(
            "Коли ми всі троє ставимо підписи під бездоганним графіком для Валерії, русявий чуб Гени скуйовджений від озону й щастя — сьогодні на цих хорах народився справжній фізик.",
            "When all three of us sign the finished calibration curve for Valeria's desk, Gena's sandy-blonde hair stands tousled with ozone and sheer happiness—up in this loft today, a true physicist came of age."
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_3_c: {
      bg: "lab",
      music: "noir",
      lines: () => [
        {
          stage: { center: { char: "valeria", mood: L("Холодний наказ", "Cold Sanction") } },
          speaker: "bolbochan",
          protagMood: L("Казенна суворість", "Cold Detachment"),
          text: L(
            "«Самовільний пуск на вісімдесят кіловольт порушив техніку безпеки, товаришу майор — позбавлення недільної перепустки піде аспірантові П'ятакову на користь для засвоєння дисципліни», — рівно вимовляю я. Валерія схвально киває, робить швидку позначку в блокноті й карбованим кроком залишає хори.",
            "\"Ordering eighty kilovolts unverified breached high-voltage protocol, Comrade Major—docking his Sunday town pass will teach Aspirant Pyatakov proper laboratory humility,\" I state flatly. Valeria nods approval, jots a sharp mark in her ledger, and marches out of the loft."
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Гірке зціпеніння", "Bitter Betrayal"), emote: "❄️" }, right: { char: "marta", mood: L("Розгублений жаль", "Troubled Pity") } },
          text: L(
            "Марта розгублено переводить погляд із мене на Гену, намагаючись щось сказати, але хлопець мовчки підіймає долоню, зупиняючи її.",
            "Marta glances in troubled dismay from me to Gena, opening her mouth to protest on his behalf, before the boy raises one stiff palm to stop her."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Крижана стіна", "Back Against the Plaster Wall") } },
          speaker: "gena",
          text: L(
            "Світло в його синьо-сірих очах гасне так швидко, наче знову вибило головний рубильник. «Он воно як працює, Петре Миколайовичу... Варто один раз у житті чесно сказати \"я не знав\", і тебе одразу записують у штрафники».",
            "The light inside his bright blue-grey eyes snaps out as abruptly as the tripped breaker. \"So that's how the rule still works, Petro Mykolaiovych... Say *'I didn't know'* honestly once in your life, and your name goes straight onto the punishment roll.\""
          )
        },
        {
          text: L(
            "За пів години він мовчки допомагає Марті замінити конденсатор і відновити фазу, але більше не дивиться в мій бік — його плечі в потертому сірому светрі знову кам'яніють у старій сирітській обороні.",
            "Within half an hour he silently helps Marta swap the condenser and restore main power, never once looking my way again—his shoulders inside the frayed grey sweater hardening right back into their old orphanage armor."
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();
