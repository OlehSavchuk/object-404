// NINO KIPIANI — FULL NOVELLA-LENGTH BILINGUAL LAB CHAPTERS 1–3 & BRANCHED SUB-SCENES
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // NINO CHAPTER 1: MUFFLE FURNACE #3, ADJARULI KHACHAPURI & LANTHANIDE CRUCIBLES
    // =========================================================================
    nino_ch_1: {
      chapter: () => L(
        "НІНО КІПІАНІ • РОЗДІЛ 1: МУФЕЛЬНА ПІЧ №3, АДЖАРСЬКЕ ХАЧАПУРІ Й ТИГЛІ ЛАНТАНОЇДІВ",
        "NINO KIPIANI • CH. 1: MUFFLE FURNACE #3, ADJARULI KHACHAPURI & LANTHANIDE CRUCIBLES"
      ),
      bg: "kitchen",
      music: "jazz",
      note: "salo_borscht_culture",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Нічна інтрига", "Nocturnal Intrigue"),
          text: L(
            "О дев'ятій вечора ізотопний коридор нашого уральського монастиря зазвичай пахне азотною кислотою, вологим вапняком і казенною безнадією. Та сьогодні, відклавши таблиці перерізів захоплення барію-140, я вловлюю в крижаному повітрі щось абсолютно антирадянське: густий, запаморочливий дух пряженого вершкового масла, підрум'яненої пшеничної скоринки й розплавленого розсольного сиру.",
            "At nine in the evening, the isotope corridor of our Ural monastery ordinarily smells of nitric acid, damp limestone, and state-allocated despair. Tonight, however, setting aside my barium-140 capture matrices, I catch an unmistakably subversive drift on the icy air: browned farm butter, blistered wheat dough, and bubbling brined cheese."
          )
        },
        {
          bg: "lab",
          protagMood: L("Експериментальний нюх", "Experimental Curiosity"),
          text: L(
            "Теплий аромат веде мене повз опломбовані шафи з реактивами прямісінько до сушильної кімнати №3, де керамічні муфельні печі за паспортом прожарюють оксалати рідкісноземельних металів при дев'ятистах градусах Цельсія. Я безшумно натискаю ковану клямку важких дубових дверей.",
            "The warm current leads me past lead-sealed reagent cabinets straight to Drying Room #3, where ceramic muffle furnaces are officially rated to calcine rare-earth oxalates at nine hundred degrees Celsius. Soundlessly, I depress the forged iron latch of the heavy oak door."
          )
        },
        {
          stage: {
            center: { char: "nino", mood: L("Спіймана біля печі!", "Caught at the Oven!"), emote: "🧀" },
            right: { char: "cat", mood: L("Імперське очікування", "Imperial Patience"), emote: "🐾" }
          },
          speaker: "nino",
          text: L(
            "Стоячи навшпиньки на двох теплих свинцевих плитках радіаційного захисту, двадцятидворічна грузинська хімікиня **Ніно Кіпіані** нікельованими тигельними щипцями виймає з розжареного муфеля №3 два рум'яні човники аджарського хачапурі! Її короткі темні хвилясті кучері підхоплені візерунчастою бордовою хусткою, а на лабораторному фартусі й щоці біліє пустотливий мазок борошна.",
            "Balanced on tiptoe atop two warm lead radiation-shielding tiles, twenty-two-year-old analytical chemist **Nino Kipiani** wields nickel crucible tongs to slide two golden boat-shaped Adjaruli khachapuri from the glowing throat of Muffle Furnace #3! Her short dark wavy bob is caught beneath a patterned burgundy headband-shawl, a telltale smudge of white flour dusting her lab apron and cheekbone."
          )
        },
        {
          speaker: "cat",
          text: L(
            "Під дубовим столом аналітичних терезів велично сидить **товариш Шредінгер**. Коли крапля розтопленого масла шкварчить на теплій свинцевій підставці, рудий кіт видає таке басовите, владне муркотіння, ніби особисто затверджує державний акт приймання випічки.",
            "Beneath the analytical balance bench sits **Comrade Schrödinger** in sphinx-like majesty. As a drop of melted butter sizzles onto the warm lead tile, the plump ginger tom issues a bass purr of imperial approval, as though counter-signing a state bakery inspection."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київська незворушність", "Deadpan Kyiv Poise"),
          text: L(
            "«Добрий вечір, товаришко Кіпіані. Мій покійний учитель Михайло Пилипович Кравчук викладав мені теорію некомутуючих операторів, але чомусь оминув металургію випікання грузинських сирних човників у дев'ятисотградусній печі для лантаноїдів».",
            "\"Good evening, Comrade Kipiani. My revered mentor Mykhailo Kravchuk drilled me thoroughly in non-commuting operators, yet somehow neglected the metallurgy of baking Georgian cheese-boats inside a nine-hundred-degree lanthanide muffle furnace.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Теплий сміх", "Chestnut-Eyed Laughter"), emote: "✨" } },
          text: L(
            "«Ой, батоно Петре, налякав до смерті! Заходь швидше і причини двері, бо протяг осадить бортики!» — Її карі очі сміються так тепло, що в сірій лабораторії враз стає світліше. Спритним рухом вона розбиває сире яйце, випускаючи сонячний жовток і шматочок масла просто в кипляче біле озеро сулугуні.",
            "\"Oh, Batono Petro, you scared half my soul out! Slip inside quickly and latch the door before a draft collapses the rim!\" Her warm brown eyes crinkle with such disarming sunniness that the bleak stone room brightens at once. With practiced grace, she cracks an egg to drop a glossy amber yolk and a pat of butter straight into the molten white lake of sulguni."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Науковий інтерес", "Scientific Appraisal"),
          text: L(
            "«Віртуозна фазова рівновага. Дозвольте поцікавитися суто з експериментального боку: як ви не спалили тісто у високотемпературній камері — і звідки за потрійним колючим дротом узявся справжній сулугуні?»",
            "\"Impeccable phase-equilibrium technique. Purely as an experimentalist, may I ask how you avoided carbonizing the dough in a refractory kiln—and where behind triple barbed wire one synthesizes authentic sulguni?\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Горда майстриня", "Artisanal Pride"), emote: "🔥" } },
          text: L(
            "«Ображаєш аналітика, Петре Миколайовичу! Після п'яти тиглів оксалату церію я вимкнула верхню спіраль, опустила реостат рівно до двохсот шістдесяти градусів і тричі протерла шамот перегнаним спиртом. А молоко я виміняла у візника з підсобного хутора за два полагоджені гноти до ліхтаря — сама заквасила й витягнула шаруватий сир у термостаті при шістдесяти п'яти!»",
            "\"You insult an analytical chemist, Petro Mykolaiovych! After igniting five cerium-oxalate crucibles, I cut the upper coil, stepped the rheostat down to exactly two hundred sixty degrees, and scrubbed the firebrick thrice with redistilled ethanol. As for the cheese—I traded two mended lantern wicks to the supply carter for raw farm milk, then cultured and stretched the curds myself in a sixty-five-degree water bath!\""
          )
        },
        {
          music: "comedy",
          protagMood: L("Раптова тривога", "Sudden Alert"),
          text: L(
            "Я вже відкриваю рота, щоб належно оцінити цей тріумф прикладної термодинаміки, коли за дверима лунає чіткий, неквапливий цокіт підкованих чобіт по монастирських плитах. Так о двадцять першій нуль-нуль ходить лише одна людина на об'єкті — майор держбезпеки Валерія Воронова.",
            "I open my mouth to salute this triumph of applied thermodynamics when crisp, unhurried steel-heeled boots ring down the corridor flagstones outside. Only one person in the entire facility walks with that metronomic cadence at twenty-one hundred hours: State Security Major Valeria Voronova."
          )
        },
        {
          speaker: "nino",
          stage: {
            left: { char: "nino", mood: L("Блискавична конспірація!", "Split-Second Cover-Up!"), emote: "😳" },
            right: { char: "cat", mood: L("Стратегічний відступ", "Tactical Vanishing"), emote: "💨" }
          },
          text: L(
            "«Валерія!» — пошепки ахає Ніно. Ховати два паруючі двадцятисантиметрові човники пізно: за пів секунди вона заштовхує плитку з хачапурі під кварцовий ковпак охолоджувальної камери «Б», кидає мені в руки журнал випалу, а товариш Шредінгер розчиняється за бутлем дистиляту.",
            "\"Valeria!\" Nino gasps under her breath. There is zero time to spirit away two steaming twenty-centimeter cheese boats: in half a heartbeat she slides the lead tile beneath the opaque silica bell-hood of Cooling Chamber B and thrusts the firing logbook into my hands while Comrade Schrödinger evaporates behind a carboy."
          )
        },
        {
          stage: {
            left: { char: "nino", mood: L("Зразкова лаборантка", "Angelic Chemist"), emote: "📋" },
            center: { char: "valeria", mood: L("Крижана підозра", "Razor Suspicion"), emote: "🦅" }
          },
          speaker: "valeria",
          text: L(
            "Двері розчиняються. На порозі у темному вугільно-чорному кітелі офіцера НКВС і чорних шкіряних рукавичках височіє **майор Валерія Воронова**. Срібні петлиці холодно поблискують у світлі ламп, а її тонкі ніздрі раптом здригаються, жадібно втягуючи вершково-хлібне повітря.",
            "The oak door swings wide. Framed on the threshold in her dark charcoal-black NKVD officer tunic and black leather gloves stands **Major Valeria Voronova**. Her collar tabs glint frostily beneath the overhead bulb—and then her nostrils flare sharply as the rich, buttery air hits her."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Болбочан. Кіпіані. — Валерія повільно обводить важким поглядом розжарену шафу, наші занадто невинні обличчя й порожній стіл. — Поясніть мені, чому о дев'ятій вечора секретна сушильна кімната лантаноїдної групи пахне не безводними оксидами, а духаном на проспекті Руставелі?»",
            "\"Bolbochan. Kipiani.\" Valeria sweeps a slow, flint-gray gaze across the glowing furnace casing, our aggressively innocent faces, and the bare slate counter. \"Explain to me why at twenty-one hundred hours a classified lanthanide calcination chamber smells less like anhydrous oxides and more like a tavern on Rustaveli Avenue.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Академічний покерфейс", "Impenetrable Academic Monotone"),
          text: L(
            "Не змигнувши й оком, я вмикаю свій найнудніший тон київського університетського лектора: «Громадянко майоре, ви стали свідком випробування нового органічного зв'язувача. Ми з товаришкою Кіпіані тестуємо силікатно-казеїнову матрицю, пластифіковану молочними ліпідами, аби запобігти мікротріщинам порцелянових тиглів при різкому термічному зсуві».",
            "Without blinking, I summon my driest Kyiv University lecture-hall monotone: \"Citizen Major, you have walked in on an organic-binder trial. Comrade Kipiani and I are testing a silicate-casein thermal-expansion matrix plasticized with butyric lipids to prevent micro-fractures in high-alumina crucibles under rapid thermal shock.\""
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino", mood: L("Наукове натхнення", "Earnest Improvisation"), emote: "🧪" } },
          text: L(
            "Ніно миттєво підхоплює пас, поважно постукуючи тигельними щипцями по шкалі пірометра: «Саме так, товаришко майоре! Денатуровані білки казеїну та пшеничного глютену при двохстах п'ятдесяти градусах утворюють леткі лактони. Непідготовленому спостерігачеві ця полімеризація справді може нагадати свіжу здобу!»",
            "Nino catches the pass without missing a beat, tapping the pyrometer dial solemnly with her tongs: \"Precisely, Comrade Major! Above two hundred fifty Celsius, denatured casein and gluten polymers cross-link and release volatile lactone esters. To an untrained nose, high-density protein vulcanization regrettably mimics fresh pastry!\""
          )
        },
        {
          speaker: "valeria",
          stage: { center: { char: "valeria", mood: L("Примружений скепсис", "Narrow-Eyed Scrutiny"), emote: "🤨" } },
          text: L(
            "Валерія мружиться, переводячи погляд із моїх бездоганно підкручених вусів на білу цятку борошна на кінчику носа Ніно — а тоді вниз, до скляного бутля, з-за якого на мить зрадливо визирає й ховається пухнастий рудий кінчик хвоста.",
            "Valeria's eyes narrow as she looks from my impeccably waxed handlebar mustache to the white speck of wheat flour perched on the tip of Nino's nose—and down toward the distilled-water carboy, behind which one plush orange tail-tip twitches once and vanishes."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Вона легенько ляскає шкіряною рукавичкою по халяві чобота, ще раз глибоко — майже із заздрістю — вдихає теплий дух сиру й сухо кидає біля дверей: «Дивіться мені, хіміки. Якщо ваша „силікатно-казеїнова матриця“ розведе мишей біля спектрографів — поїдете вимірювати теплове розширення вічної мерзлоти. Відбій о одинадцятій». Замок клацає.",
            "She taps her folded black glove once against her bootleg, inhales the warm cheese-scented air one beat longer than strictly operational—almost wistfully—and remarks by the doorway: \"See to it your 'silicate-casein matrix' leaves zero crumbs near the spectrographs, or you'll both measure thermal expansion in Norilsk permafrost. Lights out at twenty-three hundred.\" The latch clicks shut."
          )
        },
        {
          music: "tender",
          clearStage: true,
          protagMood: L("Полегшений видих", "Relieved Exhale"),
          text: L(
            "Десять секунд у сушильній кімнаті чути лише тихе потріскування остигаючої спіралі. А потім Ніно спирається спиною об теплу цегляну кладку печі, затуляє обличчя долонями й вибухає таким дзвінким, стримуваним сміхом, що в неї тремтять плечі.",
            "For ten full seconds the only sound in Drying Room #3 is the soft ticking of cooling nichrome coils. Then Nino slumps back against the warm brick housing of the furnace, claps both hands over her mouth, and dissolves into breathless, silvery laughter until her shoulders shake."
          )
        },
        {
          stage: {
            left: { char: "nino", mood: L("Сяюча змовниця", "Radiant Conspirator"), emote: "🍷" },
            right: { char: "cat", mood: L("Законна частка!", "Rightful Tribute!"), emote: "🧀" }
          },
          speaker: "nino",
          text: L(
            "«„Вулканізація глютену“! Ох, батоно Петре, у Тбілісі тебе б обрали тамадою Академії наук!» — Вона знімає кварцовий ковпак із дивом врятованих, золотистих хачапурі, кладе підсмажений сирний кутик на пергамент перед щасливим Шредінгером, а з-за ексикатора дістає темну склянку з грізним написом: «D₂O — ВАЖКА ВОДА — НЕ ПИТИ».",
            "\"'High-density protein vulcanization'! Oh, Batono Petro, in Tbilisi they would elect you Tamada of the Academy of Sciences!\" She lifts the silica hood off the miraculously golden khachapuri, sets a sizzling cheese-crusted corner on parchment before a blissful Schrödinger, and reaches behind a desiccator for an amber reagent bottle stenciled `D2O — HEAVY WATER — DO NOT DRINK`."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Витончений скепсис", "Raised Eyebrow"),
          text: L(
            "Я підіймаю брову, спостерігаючи, як вона виймає притертий скляний корок і розливає у два крихітні порцелянові тиглі для відпалу густу, оксамитово-гранатову рідину, що аж ніяк не нагадує оксид дейтерію.",
            "I arch one eyebrow as she twists free the ground-glass stopper and pours into two tiny new porcelain annealing crucibles a thick, velvet-crimson liquid bearing remarkably little resemblance to deuterium oxide."
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino", mood: L("Кахетинський секрет", "Kakhetian Secret"), emote: "🍇" } },
          text: L(
            "«Не бійся, тиглі новісінькі, зі складу! — шепоче Ніно, простягаючи мені теплий порцеляновий наперсток, від якого віє ожиною, вишневою кісточкою й південним сонцем. — Навіть Бубнов і ревізори НКВС ніколи не нюхають бутлі з черепом і написом „D₂O“. Найкращий погріб в СРСР для маминого домашнього „Сапераві“ з Телаві!»",
            "\"Never fear, those crucibles came virgin off the supply shelf!\" Nino whispers, pressing into my palm a porcelain thimble breathing wild blackberry, dark cherry stone, and southern sun. \"Not even Bubnov or NKVD auditors ever uncork a flask bearing a skull and `D2O`. It's the safest wine cellar in the Soviet Union for two liters of Mama's home-pressed Telavi Saperavi!\""
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino", mood: L("Тиха туга за домом", "Wistful Warmth"), emote: "🕯️" } },
          text: L(
            "Вона відламує хрусткий носик човника, вмочує його у густу суміш тягучого сулугуні з жовтком і подає мені, а в її очах раптом пробігає тиха тінь: «У нас у Телаві під старим горіхом стояла кругла глиняна піч — *тоне*. Батько казав: поки в глиняному череві горить вогонь і ми ділимо гарячий хліб, ніхто не перетворить нас на номери в теках. Тому я й печу тут, Петре. Щоб люди в сірих ватниках пам'ятали, які на смак живі дні».",
            "She tears off the crisp prow of the bread-boat, swirls it deep through molten sulguni and golden yolk, and offers it to me as a brief shadow crosses her dark eyes: \"In our Telavi courtyard, beneath an old walnut tree, stood a round clay bread-oven—a *tone*. Papa always said that so long as fire burns in clay and warm bread passes from hand to hand, nobody can turn human beings into file numbers. That is why I bake here, Petro. So cold, frightened people behind wire remember what living tastes like.\""
          )
        },
        {
          protagMood: L("Глибока повага", "Quiet Reverence"),
          text: L(
            "Солонуватий, гарячий сир і терпка крапля кахетинського вина раптом розтоплюють крижаний вузол у грудях, якого я навіть не помічав від дня арешту в Києві. Ця двадцятидворічна дівчина з борошном на щоці веде власну тиху війну проти небуття — і її зброя виявляється міцнішою за тюремні мури.",
            "The hot, briny stretch of melted cheese and the earthy sip of Kakhetian wine thaw an icy knot behind my ribs I scarcely knew I had been carrying since Kyiv. This twenty-two-year-old chemist with flour on her cheek is waging her own quiet war against erasure—and her weapons are older and sturdier than prison walls."
          )
        }
      ],
      choicePrompt: () => L(
        "ТАЄМНА ВЕЧЕРЯ БІЛЯ ПЕЧІ №3 — Як відповісти на кахетинську гостинність Ніно?",
        "MIDNIGHT BY MUFFLE FURNACE #3 — How Do You Answer Nino's Contraband Feast?"
      ),
      choices: () => [
        {
          label: L(
            "🍷 Розділити гаряче хачапурі й підняти тигель із «Сапераві» грузинським тостом «Гаумарджос!»",
            "🍷 Savor the molten khachapuri & raise your Saperavi crucible with a Georgian toast: 'Gaumarjos!'"
          ),
          tag: L("Ніно +10💗 | Бімба +3% | Підозра -2%", "Nino +10💗 | Bimba +3% | Suspicion -2%"),
          effects: { affection: { nino: 10 }, bimba: 3, suspicion: -2, noRivalry: true },
          next: "nino_ch_1_a"
        },
        {
          label: L(
            "🔧 Разом відкалібрувати термопару муфеля, щоб і тиглі лантану, і нічна випічка працювали бездоганно й непомітно",
            "🔧 Co-calibrate the furnace thermocouple so her lanthanide crucibles and midnight baking run undetected"
          ),
          tag: L("Ніно +8💗 | Бімба +6%", "Nino +8💗 | Bimba +6%"),
          effects: { affection: { nino: 8 }, bimba: 6, noRivalry: true },
          next: "nino_ch_1_b"
        },
        {
          label: L(
            "📋 Суворо вичитати її, як казенний бюрократ, за забруднення державних лабораторних печей їжею",
            "📋 Scold her stiffly like a bureaucrat about contaminating state laboratory furnaces"
          ),
          tag: L("Ніно -7💔 | Образа +1 | Совість -5", "Nino -7💔 | Resentment +1 | Moral -5"),
          effects: { affection: { nino: -7 }, resentment: { nino: 1 }, moral: -5, noRivalry: true },
          next: "nino_ch_1_c"
        }
      ]
    },

    nino_ch_1_a: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Шляхетний тост", "Aristocratic Warmth"),
          text: L(
            "Я бережно приймаю гарячий окраєць із розтопленим сулугуні й підіймаю крихітний порцеляновий тигель на рівень її очей: «У Києві кажуть, що хліб на столі — то Божа присутність у домі. За твій телавський горіх, за твою маму і за вогонь, який не гасне за дротом, Ніно. *Гаумарджос!*»",
            "I accept the steaming cheese-drenched crust reverently and lift my tiny porcelain crucible level with her eyes: \"In Kyiv they say warm bread on a table keeps human grace inside a house. To your walnut tree in Telavi, to your mother, and to the fire that refuses to die behind wire, Nino. *Gaumarjos!*\""
          )
        },
        {
          stage: {
            left: { char: "nino", mood: L("Сльози радості й сміх", "Glowing With Emotion"), emote: "💗" },
            right: { char: "cat", mood: L("Ситий сон", "Buttery Slumber"), emote: "😺" }
          },
          speaker: "nino",
          text: L(
            "Ніно вражено завмирає, а тоді її щоки заливає гарячий рум'янець, яскравіший за жар муфеля. Дзенькнувши своєю порцеляною об мою, вона тихо відповідає: «*Гаумарджос*, батоно Петре... Ти вимовив це майже без акценту — як справжній гість нашого дому!»",
            "Nino stills in wonder, a sudden flush warmer than the furnace glow rising across her cheeks. Touching her porcelain rim softly chime-clear against mine, she whispers back: \"*Gaumarjos*, Batono Petro... You spoke that almost like a native guest under our own vine-arbor!\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Протягом наступних двадцяти хвилин ми пошепки бенкетуємо на свинцевих плитках, поки за вікном завиває уральський вітер, а ситий товариш Шредінгер засинає просто на моєму черевику. Коли останній шматочок скоринки збирає золотий жовток, Ніно легенько, кінчиками пальців витирає крихту з мого рукава — а я у відповідь здіймаю пучку борошна з її носа.",
            "For twenty stolen minutes we feast in whispers beside the warm brickwork while Ural gusts rattle the casements and a butter-contented Comrade Schrödinger curls asleep across my boot. When the last crisp crust mops up the golden yolk, Nino brushes a crumb from my cuff—and I gently flick the white flour-speck from the tip of her nose."
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino", mood: L("Лагідна довіра", "Shy Tenderness"), emote: "✨" } },
          text: L(
            "Вона на мить затримує погляд на моєму обличчі, не відхиляючись, і загортає другий теплий човник у чистий фільтрувальний папір: «Візьми з собою в кабінет, коли рахуватимеш опівночі свої матриці. Тепер ти знаєш пароль від сушильної №3».",
            "She holds my gaze a heartbeat longer without leaning away, then wraps the second warm khachapuri neatly in clean ashless filter paper: \"Slip this into your coat for your midnight neutron matrices. You officially know the password to Drying Room #3 now.\""
          )
        },
        {
          protagMood: L("Зігріте серце", "Quietly Charmed"),
          text: L(
            "Повертаючись темним коридором із теплим згортком біля серця, я ловлю себе на думці, що мої вечірні розрахунки розщеплення лантаноїдів раптом набули значно приємнішого кахетинського присмаку.",
            "Walking back down the dark stone corridor with that warm parcel tucked against my ribs, I reflect that lanthanide fission calculations have abruptly acquired an altogether richer Kakhetian dimension."
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_1_b: {
      bg: "lab",
      music: "jazz",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Інженерна змова", "Conspiratorial Precision"),
          text: L(
            "Насолодившись першим ковтком «Сапераві» й гарячим сиром, я дістаю з кишені викрутку та оглядаю платино-родієву термопару печі: «Випічка геніальна, Ніно, але самописець чергового електрика фіксує провал струму при перемиканні реостата. Давай перепаяємо шунт баластного опору — тоді і прожарювання лантану стане точнішим на півтора градуса, і твоя пекарня на графіку виглядатиме як штатний відпал».",
            "After savoring a sip of Saperavi and molten cheese, I draw a pocket screwdriver and inspect the furnace's platinum-rhodium thermocouple: \"Your pastry is sublime, Nino, yet the night electrician's strip-chart logs a current drop whenever you step down the rheostat. Let us re-shunt the ballast resistor—your lanthanum ignitions will gain half a degree of precision, and your midnight bakery will trace on paper like routine annealing.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Захоплений захват!", "Sparkling Admiration!"), emote: "⚡" } },
          speaker: "nino",
          text: L(
            "Очі Ніно спалахують щирим професійним захватом: «Оце так фізик! А я все думала, як обдурити самописець на щиті! Тримай ліхтарик, батоно Петре — у мене в шухляді є срібний припій і слюдяні прокладки!»",
            "Nino's brown eyes light up with fierce professional delight: \"Now *that* is a physicist! Here I spent all week wondering how to outwit the switchboard recorder! Hold the pocket-lamp, Batono Petro—I have silver solder and mica washers right in my drawer!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Злагоджений дует", "Seamless Duet"),
          text: L(
            "Плече до плеча біля теплого корпусу шафи ми за пів години встановлюємо компенсуючий місток: вона тримає контакти дивовижно твердими пальцями аналітика і в перервах годує мене з рук гарячими шматочками сирного бортика, бо мої долоні зайняті калібрувальним мілівольтметром.",
            "Shoulder to shoulder beside the warm furnace casing, we wire a compensating Wheatstone bridge in thirty deft minutes—her analytical chemist's fingers steady on the leads, pausing between solder joints to feed torn bits of warm cheese crust directly to me while both my hands balance the millivoltmeter."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Тріумфальна посмішка", "Triumphant Grin"), emote: "🔧" } },
          text: L(
            "«Дивись — стрілка стоїть як вкопана! — радісно шепоче Ніно, поправляючи бордову хустку тильною стороною зап'ястя. — Завтра наші оксалати церію й лантану дадуть найчистішу вагову форму в інституті. І щочетверга о дев'ятій гарячий човник чекатиме на головного інженера печі!»",
            "\"Look—the needle holds rock-steady!\" Nino whispers triumphantly, pushing back her burgundy headband with the back of her wrist. \"Tomorrow our cerium and lanthanum oxalates will yield the cleanest gravimetric precipitates in the Combine—and every Thursday at nine, a hot cheese boat awaits my chief furnace engineer!\""
          )
        },
        {
          protagMood: L("Подвійний виграш", "Double Dividend"),
          text: L(
            "Чистота рідкісноземельних проб зросла, конспірація пекарні бездоганна, а на прощання мені дістається ще й прихований у кишені теплий згорток хачапурі.",
            "Our rare-earth gravimetric accuracy just climbed a notch, Drying Room #3's culinary cover is airtight, and I depart with both clean data and a warm khachapuri folded in my coat pocket."
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_1_c: {
      bg: "lab",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Казенний холод", "Stiff Formality"),
          text: L(
            "Я відсуваю порцеляновий тигель із вином і сухо поправляю манжети: «Товаришко Кіпіані, перед майором Вороновою я вас прикрив лише заради репутації відділу. Але перетворювати прецизійну піч для лантаноїдів на харчевню — неприпустима легковажність. Негайно приберіть це й прожарте камеру вхолосту».",
            "I set the porcelain thimble untouched upon the slate and straighten my cuffs stiffly: \"Comrade Kipiani, I covered for you before Major Voronova strictly to spare our section an inquiry. Turning a precision lanthanide furnace into a bakehouse, however, is inexcusable laxity. Clear this out at once and run a blank burn-off cycle.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Згасла усмішка", "Extinguished Warmth"), emote: "🥀" } },
          speaker: "nino",
          text: L(
            "Світло в карих очах Ніно гасне так само миттєво, як лампа при обриві спіралі. Вона повільно опускає руку з відламаним гарячим окрайцем, мовчки коркує пляшку з маминим «Сапераві» і ховає її в найдальший куток шафи.",
            "The light goes out of Nino's brown eyes as abruptly as a snapped filament. Slowly she lowers the warm crust she had held out toward me, corks her mother's Saperavi without a word, and slides the bottle out of sight behind the reagent jars."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Слухаюсь, громадянине начальнику лабораторії, — рівним, крижано-ввічливим голосом відповідає вона, вже без тіні грузинського звертання „батоно“. — Холосте прожарювання на дев'ятистах градусах буде виконано за інструкцією. Більше я ваш регламент хлібом не потурбую».",
            "\"Understood, Citizen Laboratory Chief,\" she replies in a flat, wintry voice stripped clean of her warm *Batono*. \"A nine-hundred-degree blank burn-off will be logged per regulations. I shall not trouble your schedule with bread again.\""
          )
        },
        {
          protagMood: L("Гіркий осад", "Ash in the Mouth"),
          text: L(
            "Навіть товариш Шредінгер невдоволено притискає вуха й вислизає повз мене в коридор. Коли двері зачиняються, запах холодної азотної кислоти здається мені огиднішим, ніж будь-коли — наче я щойно власними руками загасив єдине живе багаття на версту навколо.",
            "Even Comrade Schrödinger flattens his ears at me before slipping out into the hall. As the door clicks behind me, the corridor's cold nitric-acid reek tastes fouler than ever—as though with my own hands I just stamped out the solitary living hearth for miles around."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // NINO CHAPTER 2: QVEVRI GRAPE-TANNIN CHELATION & CALCUTTA SPICE CROSSFIRE
    // =========================================================================
    nino_ch_2: {
      chapter: () => L(
        "НІНО КІПІАНІ • РОЗДІЛ 2: ХЕЛАТУВАННЯ ТАНІНАМИ КВЕВРІ Й КАЛЬКУТТСЬКИЙ ПЕРЕХРЕСНИЙ ВОГОНЬ",
        "NINO KIPIANI • CH. 2: QVEVRI GRAPE-TANNIN CHELATION & CALCUTTA SPICE CROSSFIRE"
      ),
      bg: "lab",
      music: "lab",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Хімічний глухий кут", "Analytical Impasse"),
          text: L(
            "Третю добу поспіль наш важководний каскад розділення барію й лантану впирається в глуху стіну. Старі монастирські труби та латунні вентилі труять розчин слідами тривалентного заліза й міді: замість чистих кристалів випадає іржавий бурий шлам, який спотворює всі мої вимірювання перерізів поглинання нейтронів.",
            "For three consecutive mornings our heavy-water barium-lanthanum carrier separation has struck an infuriating chemical wall. Corroded monastery pipes and brass valves leach trace ferric iron and copper ions into the mother liquor, co-precipitating a rusty brown sludge that ruins every neutron-capture cross-section assay."
          )
        },
        {
          stage: { left: { char: "nino", mood: L("Упертий азарт", "Fierce Concentration"), emote: "🍇" } },
          speaker: "nino",
          text: L(
            "Біля четвертого витяжного столу **Ніно Кіпіані**, закотивши рукави халата по лікті й зсунувши бордову хустку на потилицю, завзято розтирає в агатовій ступці темні виноградні кісточки та золотаво-брунатне лушпиння волоських горіхів.",
            "At Fume Bench #4, **Nino Kipiani**—lab sleeves rolled to her elbows, burgundy headband pushed rakishly back—is furiously grinding dark dried grape seeds and papery walnut pellicles inside an agate mortar."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Іронічна цікавість", "Dry Kyiv Curiosity"),
          text: L(
            "«Товаришко Кіпіані, якщо ви не плануєте замаринувати таблицю Менделєєва під соусом сациві, мушу запитати: що робить горіхове лушпиння за пів метра від радіоактивного хлориду лантану?»",
            "\"Comrade Kipiani, unless you intend to marinate Mendeleev's periodic table in satsivi walnut sauce, allow me to inquire what Kakhetian grape pips are doing eighteen inches from our lanthanum chloride bath.\""
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino", mood: L("Іскра відкриття!", "Eureka Spark!"), emote: "✨" } },
          text: L(
            "Ніно підводить голову — на переніссі в неї біліє кумедний слід крейди — і переможно стукає товкачиком: «Синтетичних комплексонів Москва не везе вже четвертий місяць, батоно Петре! Тож я згадала, як мій дідусь Георгій у Телаві рятував молоде „Сапераві“, коли залізиста червона глина або мідний купорос із лози каламутили сусло!»",
            "Nino looks up—a smudge of white chalk perched across the bridge of her nose—and taps her pestle triumphantly: \"Moscow hasn't shipped synthetic aminocarboxylate chelators in four months, Batono Petro! So I asked myself how Grandfather Giorgi in Telavi rescued young Saperavi whenever iron-rich red clay or vineyard copper sulfate clouded the must!\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Дивись сюди! — захоплено пояснює вона, розгортаючи аркуш зі структурними формулами поліфенолів. — У закопаних у землю глиняних амфорах — *квеврі* — винороби осаджують важкі домішки меленою виноградною кісточкою та шкіркою горіха. Їхні катехіни й елаготаніни мають орто-дифенольні кільця: у слабкокислому середовищі вони хапають залізо й мідь у кліщі, а лантан і барій лишають вільно плавати!»",
            "\"Look here!\" she beams, unrolling a sheet covered in hand-drawn polyphenol rings. \"Inside buried clay *qvevri* amphorae, Kakhetian winemakers strip stray metals with crushed grape-seed catechins and walnut-skin ellagitannins. Their ortho-diphenol hydroxyls snap shut like iron traps around ferric and cupric ions in mild acid—while leaving barium and trivalent lanthanum completely untouched!\""
          )
        },
        {
          music: "carpathian_bloom",
          stage: {
            left: { char: "nino", mood: L("Спільний захват", "Kindred Delight"), emote: "🍷" },
            center: { char: "rajesh", mood: L("Бенгальське натхнення!", "Calcutta Illumination!"), emote: "☀️" }
          },
          speaker: "rajesh",
          text: L(
            "«Браво, сестро Ніно! Тисячу разів браво!» — До нашого столу широким кроком підходить усміхнений **д-р Раджеш Чаттерджі**, балансуючи трьома склянками паруючого чаю з кардамоном. Круглі скельця його окулярів радісно виблискують, коли він вдихає терпкий дух товчених горіхів.",
            "\"Bravo, Sister Nino! A thousand times bravo!\" Six-foot-three **Dr. Rajesh Chatterjee** strides over balancing three steaming glasses of green-cardamom tea, his round spectacles flashing delight as he inhales the earthy tang of crushed walnut skins."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Кахетія і Бенгалія — рідні сестри по обидва боки Гімалаїв! — вигукує Раджеш, ставлячи тацю біля бюреток. — У Калькутті під час мусонів, коли каламутна вода Хуглі несе іржу, наші майстри-фарбарі кидають у чани миробалан *харітакі* та гранатову шкірку! Галотаніни зв'язують усе залізо до останнього іона, щоб пурпуровий шовк сяяв чистотою!»",
            "\"Kakheti and Bengal are chemical cousins across the Himalayas!\" Rajesh declares, setting his brass tray beside our burettes. \"Along the Hooghly River during monsoon floods, Calcutta master silk-dyers steep crushed *haritaki* myrobalan nuts and pomegranate rind in the vats! Those gallotannins cage every stray iron ion so crimson bridal silk comes out flawless!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Квантовий азарт", "Quantum Synthesis"),
          text: L(
            "Я беру крейду й швидко накидаю на дошці енергетичні рівні орбіталей: «Маєте цілковиту рацію обоє! Енергія стабілізації кристалічним полем для `3d`-оболонок заліза й міді в п'ятичленному фенольному хелаті при pH 3,8 величезна, тоді як глибоко екрановані `4f`-орбіталі лантану просто ігнорують таніновий капкан!»",
            "I snatch up chalk and sketch orbital splitting tiers across the slate board: \"Both of you have hit the quantum bull's-eye! At pH 3.8, crystal-field stabilization locks the exposed `3d` orbitals of iron and copper into five-membered ortho-phenolic chelate rings—whereas lanthanum's deeply shielded `4f` shell slips past the tannin trap untouched!\""
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino", mood: L("Бойова готовність!", "Let's Brew Science!"), emote: "🔥" } },
          text: L(
            "Ніно дзвінко плескає в припорошені крейдою долоні: «Телавські *квеврі*, калькуттський шовк і київська квантова механіка в одній колбі! Наливай мені сорок мілілітрів свого кардамонового чаю для хоробрості, батоно Раджеше, а ти, Петре, готуй лійку Бюхнера!»",
            "Nino claps her chalk-dusted hands with a ringing laugh: \"Telavi *qvevri* amphorae, Calcutta silk vats, and Kyiv quantum mechanics in one Erlenmeyer flask! Pour me forty milliliters of cardamom tea for courage, Batono Rajesh—and ready the Büchner funnel, Batono Petro!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Поки гарячий пряний чай зігріває нам пальці, ми збираємо імпровізований екстрактор: зі зворотного холодильника Лібіха густий бурштиново-рубіновий витяг виноградної кісточки крапля за краплею сходить у зіпсований маточний розчин хлориду лантану-барію.",
            "With hot cardamom tea warming our fingers, we rig an improvised reflux extractor: drop by measured drop from a Liebig condenser, rich amber-ruby grape-seed polyphenol extract falls into the poisoned barium-lanthanum chloride mother liquor."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Точна рука", "Measured Precision"),
          text: L(
            "Я по краплі додаю з бюретки ацетатний буфер, утримуючи кислотність рівно на межі 3,8, і милуюся тим, як Ніно обертає колбу — не рвучко, як заводський лаборант, а м'яким, пружним рухом зап'ястя досвідченої виноробки, щоб кисень ледь торкався меніска.",
            "Drop by drop from a glass burette I feed ammonium-acetate buffer to hold pH dead on 3.8, admiring the supple winemaker's turn of Nino's wrist as she swirls the flask—never splashing, rolling the liquor gently so air barely kisses the meniscus."
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino", mood: L("Пустотливий погляд", "Playful Glance"), emote: "😉" } },
          text: L(
            "Помітивши, як близько я нахилився над її плечем з індикаторним папірцем, Ніно лукаво всміхається кутиком губ: «Дідусь казав: ніколи не довіряй ні жениху, ні хіміку, який трясе посудину замість того, щоб колисати її, мов молоде вино навесні».",
            "Catching how close I have leaned over her shoulder with the indicator strip, Nino shoots me a sidelong, dimpled smile: \"Grandfather always said never trust either a suitor or a chemist who shakes a vessel violently instead of cradling it like young wine waking in March.\""
          )
        },
        {
          stage: {
            left: { char: "nino", mood: L("Спокійний виклик", "Unfazed Poise"), emote: "🤨" },
            center: { char: "rajesh", mood: L("Добродушна іронія", "Amused Patience"), emote: "☕" },
            right: { char: "gena", mood: L("Академічна паніка!", "Textbook Horror!"), emote: "📚" }
          },
          speaker: "gena",
          text: L(
            "У цю саму мить двостулкові двері розлітаються навстіж і до зали влітає розкуйовджений **аспірант Гена П'ятаков** із товстелезним німецьким довідником Гмеліна під пахвою. Побачивши чорно-фіолетову каламуть танінату заліза в нашій першій колбі, він хапається за голову!",
            "At that exact instant the double doors bang wide and tousled **Aspirant Gena Pyatakov** barges in clutching a brick-thick German Gmelin *Handbuch*. Catching sight of the ink-purple iron-tannate swirl inside our reaction flask, he clutches his blonde hair in horror!"
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Професоре Болбочан! Ніно! Та ви що — звар'ювали?! — верещить Гена на всю наву. — Ви налили якогось компоту в режимну ванну лантану-140! Подивіться на це чорнильне болото! У Гмеліна на сторінці чотириста дванадцять чорним по білому написано: рослинні поліфеноли засмолюють фільтри рідкісних земель!»",
            "\"Professor Bolbochan! Nino! Have you lost your minds?!\" Gena squawks across the vaulted nave. \"You poured vegetable compote into a classified lanthanum-140 bath! Look at that ink-black swamp! Gmelin page four-twelve states in black and white that plant polyphenols tar up rare-earth filtrations!\""
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino", mood: L("Кахетинський гонор", "Kakhetian Spirit"), emote: "🔥" } },
          text: L(
            "Ніно навіть бровою не веде — лише впирає забруднену крейдою долоню в бік і гордо скидає підборіддя: «Твій гер Гмелін, Гено, жодного разу в житті не мив тридцять *квеврі* в Телаві до перших приморозків! Дивись на скляний фільтр Шотта, перш ніж писати некролог!»",
            "Nino does not so much as blink—merely plants one chalk-dusted hand on her hip and tilts her chin at him: \"Your Herr Gmelin never scrubbed thirty clay *qvevri* in Telavi before autumn frost, Gena! Watch the sintered-glass Schott funnel before you compose our obituary!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Театральний спокій", "Theatrical Composure"),
          text: L(
            "Із незворушністю салонного фокусника я відкриваю кран водоструминного вакуум-насоса: «Спостерігайте уважно, товаришу аспіранте, що стається, коли п'ятичленні `3d`-хелати зустрічають шар активованого березового вугілля, тоді як незв'язаний `4f`-лантан проходить крізь пори».",
            "With the unhurried aplomb of a Kyiv salon conjurer, I open the water-jet vacuum tap: \"Observe closely, Comrade Aspirant, what transpires when bulky `3d` polyphenol chelates meet a pad of activated birch charcoal while uncomplexed `4f` lanthanum traverses the pores.\""
          )
        },
        {
          protagMood: L("Кришталевий момент", "Crystal Filtration"),
          text: L(
            "Під тихе шипіння вакууму весь чорнильно-темний комплекс заліза й міді осідає акуратним оксамитовим коржем поверх вугільного шару — а вниз, у приймальну колбу Ерленмеєра, збігає фільтрат, прозоріший за гірську джерельну воду Алазані!",
            "With a soft vacuum hiss, every trace of ink-dark iron and copper tannate arrests in a neat velvet cake atop the charcoal pad—while down into the receiving Erlenmeyer flask streams a filtrate clearer than mountain snowmelt off the Alazani ridge!"
          )
        },
        {
          music: "tender",
          speaker: "nino",
          stage: { left: { char: "nino", mood: L("Затамований подих", "Breathless Focus"), emote: "💧" } },
          text: L(
            "Пальці Ніно ледь помітно тремтять від хвилювання, коли вона бере піпетку з підігрітою щавлевою кислотою і пускає по скляній стінці прозорого фільтрату три відміряні мілілітри.",
            "Nino's fingers tremble almost imperceptibly with suspense as she lifts a pipette of warm oxalic acid and lets three measured milliliters glide down the inner glass wall of the crystal-clear filtrate."
          )
        },
        {
          speaker: "rajesh",
          stage: { center: { char: "rajesh", mood: L("Поетичний захват!", "Poetic Awe!"), emote: "❄️" } },
          text: L(
            "«Погляньте на ґратку... справжній гімалайський сніг!» — благоговійно шепоче Раджеш. У прозорому розчині розквітає сліпучо-біла, іскриста заметіль чистого кристалічного оксалату лантану — без жодного рудого відтінку заліза чи сизуватої плями міді!",
            "\"Behold that crystal lattice... pure Himalayan snow!\" Rajesh whispers in reverence. Blossoming through the limpid liquid swirls a dazzling, diamond-white snowstorm of pure crystalline lanthanum oxalate—devoid of the faintest rust tint of iron or blue-green ghost of copper!"
          )
        },
        {
          speaker: "gena",
          stage: { right: { char: "gena", mood: L("Розгромлений скептик", "Stunned Humility"), emote: "😳" } },
          text: L(
            "Гена тричі кліпає очима, вмочує роданідний індикатор у маточний розчин — папірець лишається бездоганно білим, нуль заліза! — і приголомшено бурмоче: «Виноградні кісточки... проти Гмеліна... Та це ж дев'яносто дев'ять і вісім десятих чистоти! Піду перерахую свої похибки...» — і боком вислизає за двері.",
            "Gena blinks thrice, dips a thiocyanate test strip into the liquor—dead colorless, zero ferric ion!—and mutters in dazed surrender: \"Kakhetian grape seeds... beating Herr Gmelin... That's ninety-nine point eight percent purity! I—I have to go recalculate my error bars...\" Backing out, he vanishes into the hall."
          )
        },
        {
          speaker: "rajesh",
          stage: { center: { char: "rajesh", mood: L("Мудра делікатність", "Tactful Exit"), emote: "🙏" } },
          text: L(
            "Раджеш тепло сміється, салютує нам порожньою склянкою з-під чаю і бере пробірку з білосніжним осадом: «Я негайно віднесу зразок професору Бергеру на спектрограф, друзі мої — а ви вдвох спокійно оформлюйте відкриття в журналі! Сьогодні великий день для науки!»",
            "Rajesh chuckles warmly, saluting the two of us with his empty tea glass as he lifts a sample vial of snow-white crystals: \"I shall carry this straight to Professor Berger's spectrograph, my friends—while the two of you properly christen the discovery in the logbook! A glorious afternoon for chemistry!\""
          )
        },
        {
          clearStage: true,
          protagMood: L("Тепла близькість", "Quiet Admiration"),
          text: L(
            "Коли кроки Раджеша стихають, Ніно щасливо видихає, притуляючись плечем до дубового столу поруч із колбою сніжно-білих кристалів. Вона дістає з кишені фартуха паперовий кульок підсмажених горіхів у бурштиновому меду й дивиться на мене сяючими очима, навіть не здогадуючись про білу цятку оксалатної крейди на своєму носі.",
            "Once Rajesh's footsteps fade down the nave, Nino exhales happily against the oak bench beside our flask of snow-white crystals. From her apron pocket she draws a paper cone of roasted walnuts glazed in amber honey, looking up at me with shining brown eyes—utterly unaware of the tiny streak of white chalk still perched across her nose."
          )
        }
      ],
      choicePrompt: () => L(
        "ПРОРИВ ХЕЛАТУВАННЯ КВЕВРІ — Як оформити й відсвяткувати ваше спільне відкриття?",
        "THE QVEVRI CHELATION BREAKTHROUGH — How Do You Log and Celebrate the Discovery?"
      ),
      choices: () => [
        {
          label: L(
            "✒️ Вписати Ніно Кіпіані першим автором методики в лабораторний журнал і відсвяткувати горіхами з медом",
            "✒️ Credit Nino Kipiani as first author on the chelation protocol & celebrate with roasted walnuts in honey"
          ),
          tag: L("Ніно +10💗 | Раджеш +3💗 | Бімба +6% | Честь +5", "Nino +10💗 | Rajesh +3💗 | Bimba +6% | Dignity +5"),
          effects: { affection: { nino: 10, rajesh: 3 }, bimba: 6, dignity: 5, noRivalry: true },
          next: "nino_ch_2_a"
        },
        {
          label: L(
            "🔬 Залишитися вдвох до пізнього вечора, щоб довести вихід лантану до максимуму, жартома витерши крейду з її носа",
            "🔬 Stay late together pushing the chelation yield even higher, teasingly brushing the chalk from her nose"
          ),
          tag: L("Ніно +9💗 | Бімба +7%", "Nino +9💗 | Bimba +7%"),
          effects: { affection: { nino: 9 }, bimba: 7, noRivalry: true },
          next: "nino_ch_2_b"
        },
        {
          label: L(
            "📁 Зареєструвати метод виключно під власним київським шифром керівника «задля адміністративної простоти»",
            "📁 File the discovery solely under your own director's registration code 'for administrative simplicity'"
          ),
          tag: L("Ніно -8💔 | Образа +1 | Бімба +4% | Совість -6", "Nino -8💔 | Resentment +1 | Bimba +4% | Moral -6"),
          effects: { affection: { nino: -8 }, resentment: { nino: 1 }, bimba: 4, moral: -6, noRivalry: true },
          next: "nino_ch_2_c"
        }
      ]
    },

    nino_ch_2_a: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Лицарська справедливість", "Chivalrous Integrity"),
          text: L(
            "Я розгортаю прошитий сургучем журнал протоколів, вмочую перо в туш і каліграфічно виводжу у графі першого автора: *«Метод поліфенольного хелатування Кіпіані (з доповненням Болбочана — Чаттерджі)»*. Потім підсуваю аркуш їй для першого підпису.",
            "Opening the wax-corded protocol ledger, I dip my steel nib in India ink and inscribe in calligraphic script across the primary author line: *'The Kipiani Polyphenol-Chelation Method (with Bolbochan–Chatterjee coordination notes)'*—then slide the register across for her signature first."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Зворушений подив", "Deeply Moved"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "Ніно вражено дивиться на свіжі чорнильні літери свого прізвища. Протягом кількох секунд вона мовчить, закусивши губу: «Петре Миколайовичу... У Тбіліському інституті після тридцять сьомого року моє прізвище викреслювали навіть із курсових робіт, щоб не дратувати спецвідділ. А ти ставиш його першим у головному журналі об'єкта...»",
            "Nino stares down at the wet ink of her family surname. For several seconds she cannot speak, catching her lower lip softly: \"Petro Mykolaiovych... At the Tbilisi Institute after thirty-seven, professors quietly scrubbed my surname off lab papers so Special Section wouldn't ask questions. And you place it first in the Combine's master ledger...\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тепла гідність", "Quiet Gravitas"),
          text: L(
            "«Імена в науці належать тим, хто знайшов істину, Ніно, а не тим, хто носить печатки в кишені, — лагідно кажу я. — Твій дідусь Георгій і твій батько пишалися б цим рядком».",
            "\"Names in science belong to those who uncover truth, Nino—never to the clerks carrying rubber stamps,\" I reply gently. \"Grandfather Giorgi and your father both earned their share of that line.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Сяюча ніжність", "Radiant Tenderness"), emote: "🍯" } },
          text: L(
            "Вона ставить підпис твердим, красивим почерком, а тоді швидко витирає кутик ока й бере з кулька половинку волоського горіха в густому гірському меду — підносячи її просто до моїх губ: «Це *гозінакі*, який я берегла з осені на особливий день. Скуштуй — щоб наше спільне життя в цій науці було солодким попри всі морози!»",
            "She signs beneath mine in a bold, graceful hand, brushes the corner of one eye, and lifts a toasted walnut half glazed in golden mountain honey straight to my lips: \"*Gozinaki* I saved since autumn for a truly worthy day. Taste it—so our science stays sweet no matter how fiercely the winter bites!\""
          )
        },
        {
          protagMood: L("Медовий післясмак", "Honeyed Warmth"),
          text: L(
            "Хрусткий горіх із гіркуватим каштановим медом на її теплих пальцях смакує краще за будь-які банкети довоєнного Києва, а каскад лантану відтепер працює з годинниковою чистотою.",
            "Crisp walnut and dark chestnut honey offered from her warm fingers outshine every pre-war Kyiv banquet I remember—and our lanthanum cascade runs crystal-pure from that hour onward."
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_2_b: {
      bg: "lab",
      music: "carpathian_bloom",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Ніжний гумор", "Affectionate Teasing"),
          text: L(
            "«Перша партія дала дев'яносто дев'ять і вісім десятих, товаришко Кіпіані, — кажу я з легкою усмішкою, простягаючи руку й кінчиком чистої хустинки обережно стираючи білу смужку крейди з її носа. — Але якщо ми залишимося ще на дві години й проженемо каскад у протитоці, ми перевершимо світовий стандарт Гмеліна. Тільки вже без крейди на обличчі провідного хіміка».",
            "\"Batch one hit ninety-nine point eight, Comrade Kipiani,\" I murmur with a quiet smile, reaching out with the corner of a clean handkerchief to brush the streak of white chalk gently from the bridge of her nose. \"Stay two hours more with me on a counter-current stage, and we'll beat Gmelin's world standard—without chalk war-paint on my lead chemist.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Збентежений рум'янець", "Flustered Dimples"), emote: "😳" } },
          speaker: "nino",
          text: L(
            "Ніно затамовує подих, коли моя рука затримується біля її щоки, і шаріється до самих кінчиків вух під бордовою хусткою: «Ой... і чому ти мовчав, поки Гена тут розмахував книжкою?! Хоча за таку допомогу я дозволяю тобі витирати крейду хоч щовечора — ділимо горіхи навпіл і ставимо другу колонку!»",
            "Nino catches her breath as my fingers linger near her cheek, blushing clean to the tips of her ears beneath her burgundy shawl: \"Oh! And you let me lecture Gena like a stern professor with chalk on my nose?! Still—for a second extraction column together, you have permission to tidy me up any evening. Split these honey-walnuts with me and let's run Stage Two!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Натхненний тандем", "Effortless Harmony"),
          text: L(
            "До десятої вечора висока монастирська зала належить лише нам двом: тихе дзюрчання скляних холодильників, запах меду, волоських горіхів і кардамону, та ідеальна злагодженість чотирьох рук над бюретками.",
            "Until ten at night the vaulted monastery nave belongs solely to the two of us: the quiet murmur of glass condensers, the scent of honeyed walnuts and cardamom, and four hands moving in wordless rhythm across the burettes."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Сонне щастя", "Radiant Fatigue"), emote: "✨" } },
          text: L(
            "Коли другий фільтрат дає сліпучо-білий вихід із чотирма дев'ятками після коми, приємно втомлена Ніно на мить прихиляє голову до мого плеча, записуючи цифри в журнал: «Дев'яносто дев'ять цілих дев'яносто чотири сотих... Бачиш, батоно Петре, як добре ладнають Київ і Телаві?»",
            "When the counter-current stage yields snow-white crystals at four nines of purity, a happily tired Nino rests her temple briefly against my shoulder while logging the final figure: \"Ninety-nine point nine-four percent... Look how wonderfully Kyiv and Telavi balance an equation, Batono Petro.\""
          )
        },
        {
          protagMood: L("Тиха гармонія", "Warm Satisfaction"),
          text: L(
            "Важководний каскад очищено на тижні вперед, а тепло її плеча поруч зі мною залишається зі мною ще довго після вечірньої повірки.",
            "Our heavy-water cascade is purified for weeks ahead, and the lingering warmth of her temple against my coat stays with me long past evening roll call."
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_2_c: {
      bg: "lab",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Холодний прагматизм", "Bureaucratic Detachment"),
          text: L(
            "Я сам беру журнал обліку й сухо записую протокол виключно під власним шифром «БП-14/Київ»: «Задля адміністративної простоти, товаришко Кіпіані, методику зареєструємо на моє ім'я як керівника групи. Можемо обійтися без зайвих згадок про народне виноробство у звітах для Москви».",
            "I pull the protocol register toward myself and log the procedure solely under my director's cipher `BP-14/Kyiv`: \"For administrative simplicity, Comrade Kipiani, I am filing this separation under my own registration code. Moscow reports require no whimsical references to folk winemaking.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Тихий біль", "Wounded Pride"), emote: "💔" } },
          speaker: "nino",
          text: L(
            "Рука Ніно, яка вже простягала мені кульок із медовими горіхами, повільно завмирає в повітрі. Вона мовчки згортає папір і ховає гостинець назад у кишеню фартуха, а її карі очі стають темними й непроникними.",
            "Nino's hand—already outstretched to offer me her paper cone of honeyed walnuts—freezes mid-air. Wordlessly she folds the paper shut and slips it back into her apron pocket, her warm brown eyes turning dark and shuttered."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Звісно, громадянине начальнику групи, — тихо й рівно каже вона, витираючи крейду з рукава. — У Тбілісі мої професори теж любили „адміністративну простоту“, коли забирали формули дочки репресованого. Колби я помию до шостої».",
            "\"Naturally, Citizen Section Chief,\" she says in a low, level voice, brushing the chalk dust from her sleeves. \"My professors in Tbilisi favored 'administrative simplicity' too whenever they appropriated the work of an arrested man's daughter. I will have the glassware washed before six.\""
          )
        },
        {
          protagMood: L("Сором у грудях", "Corrosive Shame"),
          text: L(
            "Осад лантану в колбі сяє бездоганною білизною, та дивлячись на свій самотній підпис у журналі, я почуваюся дрібним крадієм чужого сонячного світла.",
            "The lanthanum oxalate inside the flask gleams immaculate white, yet staring down at my lone signature in the register, I feel like a petty thief who pocketed someone else's sunlight."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // NINO CHAPTER 3: OCTOBER 1937 IN TELAVI — THE VINEYARD LANTERNS THAT REFUSED TO GO OUT
    // =========================================================================
    nino_ch_3: {
      chapter: () => L(
        "НІНО КІПІАНІ • РОЗДІЛ 3: ЖОВТЕНЬ 1937-ГО В ТЕЛАВІ — ЛІХТАРІ НАД ВИНОГРАДНИКОМ, ЯКІ НЕ ЗГАСЛИ",
        "NINO KIPIANI • CH. 3: OCTOBER 1937 IN TELAVI — THE VINEYARD LANTERNS THAT REFUSED TO GO OUT"
      ),
      bg: "boiler",
      music: "mountain_echoes",
      note: "kakheti_georgia_1937",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Листопадова хуга", "Late-Autumn Blizzard"),
          text: L(
            "Пізня осіння завірюха цієї ночі б'є у вузькі монастирські бійниці крижаним шротом. Навіть чавунні радіатори у верхній лабораторії глухо стугонять від перепаду тиску, тож після вечірньої зміни я спускаюся з розвідним ключем у склепінчасту котельню — перевірити манометри парової магістралі дистилятора.",
            "A fierce late-autumn blizzard lashes the monastery casements with ice pellets tonight. Even the cast-iron radiators in the upper laboratory groan under falling steam pressure, sending me down into the vaulted brick boiler cellar after shift with a wrench to check our heavy-water distillation manifold."
          )
        },
        {
          protagMood: L("Несподіваний вогник", "Amber Alcove"),
          text: L(
            "Оминувши гарячі мідні колектори, я раптом помічаю м'яке бурштинове світло гасового ліхтаря в тихому цегляному закутку за теплоізольованими трубами — там, де гул топок стихає до рівного, заколисуючого дихання.",
            "Rounding the main copper steam headers, I catch a soft amber lantern glow spilling from a quiet brick alcove behind the lagged pipes—where the roar of the coal grates softens to a steady, rhythmic hum."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Тиха задума", "Unwonted Stillness"), emote: "🕯️" } },
          speaker: "nino",
          text: L(
            "Уперше від дня нашого знайомства **Ніно Кіпіані** не клопочеться біля печей, не сміється і не сперечається над тиглями. Загорнувшись поверх халата в темну вовняну шаль, вона нерухомо сидить на перевернутому сосновому ящику біля двох глиняних горняток із чебрецевим узваром.",
            "For the first time since the morning we met, **Nino Kipiani** is neither baking, laughing, nor sparring over crucibles. Wrapped in a dark wool shawl over her lab coat, her burgundy headband warm against the soot-darkened brick, she sits motionless on an upturned pine crate beside two clay cups of steaming wild-thyme tea."
          )
        },
        {
          protagMood: L("Дбайлива уважність", "Quiet Observation"),
          text: L(
            "На її розкритих долонях лежить маленький полотняний мішечок, вишитий вицвілим гранатовим шовком у формі кахетинського виноградного листя. Шнурок розв'язано, і на тканині темніє жменя сухих, зморшкуватих кісточок «Сапераві» — тих особливих, яких вона вчора не кинула в лабораторну ступку.",
            "Cradled across her open palms lies a small linen pouch embroidered in faded crimson silk with Kakhetian vine leaves. Its cord is untied, revealing a handful of dark, wrinkled Saperavi grape seeds—the treasured ones she never touched to yesterday's laboratory mortar."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Делікатний такт", "Gentle Deference"),
          text: L(
            "Я зупиняюся на межі світла, щоб не сполохати її тиші: «Не заваджу, Ніно? Я спустився підкрутити вентиль пари, але бачу, що сьогодні ввечері тут гріють не труби, а пам'ять».",
            "I halt respectfully at the edge of the lantern light so as not to startle her silence: \"Am I intruding, Nino? I came down to bleed the steam valve, though I suspect tonight this alcove is warming memories rather than pipes.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Сумна лагідність", "Soft Welcome"), emote: "🍂" } },
          text: L(
            "Вона підводить очі — не ховаючи вологого блиску на віях — і легенько торкається долонею сухого краю ящика поруч із собою: «Сідай подалі від протягу, батоно Петре. Візьми друге горнятко, я ніби знала, що ти спустишся. Сьогодні двадцять восьме жовтня».",
            "She lifts her gaze—making no haste to hide the dampness gleaming along her lashes—and pats the dry pine crate beside her: \"Sit out of the draft, Batono Petro. Take the second clay cup; half of me knew you would come down tonight. Today is the twenty-eighth of October.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Мовчазна присутність", "Unhurried Presence"),
          text: L(
            "Я сідаю поруч біля теплої цегляної стіни й обхоплюю долонями гарячу глину горнятка, не кваплячи її жодним розпитуванням. Ті, хто пройшов нічні коридори Лук'янівки чи Луб'янки, добре знають: справжні спогади відкриваються лише тоді, коли їх ніхто не виламує силою.",
            "I settle beside her against the warm brickwork and cup my palms around the hot clay without pressing a single question. Anyone who has walked night prison corridors knows that sacred memories open only when nobody tries to pry the lock."
          )
        },
        {
          music: "noir",
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Осінь тридцять сьомого", "October Thirty-Seven"), emote: "🌑" } },
          text: L(
            "Помовчавши під гудіння парових труб, Ніно тихо торкається пальцем сухих виноградних зернят: «Шість років тому цієї ночі, восени тридцять сьомого, мені було шістнадцять. У Кахетії щойно закінчився *ртвелі* — збір винограду. Усе Телаві ще пахло давленим гроном, димом виноградної лози й першим приморозком на листі горіхів».",
            "After a long silence stitched by the thrum of steam pipes, Nino touches one dried seed with her fingertip: \"Six years ago tonight, in October thirty-seven, I was sixteen. *Rtveli*—the autumn grape harvest—had just ended across Kakheti. All Telavi still smelled of crushed skins, vine-pruning smoke, and first frost on walnut leaves.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Мій батько, професор Зураб Кіпіані, викладав агрохімію в Тбіліському університеті, — її голос звучить рівно й тихо, від чого стискається серце. — Двадцять літ поспіль він їздив гірськими селами, вивчав мікроелементи червоних ґрунтів і виводив підщепи, стійкі до філоксери, щоб селянські лози не гинули».",
            "\"My father, Professor Zurab Kipiani, held the chair of agricultural soil chemistry at Tbilisi State University,\" she continues in a low, steady voice more piercing than tears. \"For twenty summers he walked mountain villages mapping red-earth trace minerals and grafting phylloxera-resistant rootstocks so peasant vineyards would survive.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Того вересня ранній град і бракований державний купорос погубили половину колгоспних виноградників району. А в жовтні слідчі НКВС поклали перед татом готовий акт експертизи: підпиши, ніби хвороба лози — це „організоване хімічне шкідництво старих виноробів“. Десятки сільських родин пішли б під розстріл за одним його підписом».",
            "\"That September, early hail and contaminated state copper sulfate blighted half the district's collective vines. In October, regional NKVD investigators laid a prepared forensic protocol across Papa's desk: sign as chief chemist that the blight was 'organized chemical sabotage by kulak winegrowers.' Forty village families stood to be shot on his single signature.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Гірке розуміння", "Somber Recognition"),
          text: L(
            "«І справжній учений відмовився підписувати смертний вирок під виглядом хімічного аналізу ґрунту», — тихо промовляю я, впізнаючи знайомий почерк доби.",
            "\"And an honest analytical chemist refused to sign a death warrant disguised as soil analysis,\" I murmur quietly, recognizing every gear of that familiar machine."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Тінь тієї ночі", "3 AM Memory"), emote: "🕯️" } },
          text: L(
            "Ніно повільно киває: «Тато повернувся з Тбілісі вечірнім автобусом, поцілував маму в чоло й спалив у грубці лише листи своїх друзів, щоб нікого не потягли слідом. О третій ночі по нашій гравійній вуличці без фар зашурхотіли дві чорні машини, і чоботи оточили садибу».",
            "Nino nods slowly: \"Papa rode the evening bus home from Tbilisi, kissed Mama's forehead, and burned nothing in the stove except letters from colleagues so nobody else would be implicated. At three in the morning two black cars crept up our gravel lane with headlamps extinguished, and boots surrounded the vineyard fence.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Поки двоє нишпорили в кабінеті й розбили три глиняні глеки, шукаючи якісь „шифри“, батько на порозі непомітно вклав у кишеню моєї шкільної сукні оцей вишитий мішечок із насінням свого найкращого морозостійкого гібрида „Сапераві“. І прошепотів мені по-грузинськи: *„Бережи корінь, ластівко. Зими минають — лоза пам'ятає“*».",
            "\"While two operatives ransacked his study and smashed three clay jars hunting 'foreign ciphers,' Papa paused by the threshold, slipped this embroidered pouch of his hardiest frost-resistant Saperavi cross into my school-dress pocket, and whispered in Georgian: *'Guard the rootstock, little swallow. Winters pass; vines remember.'*\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Її голос уперше ледь помітно здригається: «Перед від'їздом уповноважений опечатав сургучем дві кімнати нашого дому, а вранці на сході села пригрозив наганом: хто подасть „осиному гнізду ворога народу“ бодай окраєць хліба чи в'язку дров — поїде наступною вантажівкою на північ».",
            "Her voice catches for a single heartbeat: \"Before driving away, the district plenipotentiary pressed lead seals across two rooms of our house—and at dawn warned the village square with drawn pistol that anyone handing 'an enemy's brood' so much as a crust of bread or bundle of firewood would board the next truck north.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тихе співчуття", "Hushed Attention"),
          text: L(
            "Над нашими головами у високо прорізаному підвальному віконці виє уральська хуга, розбиваючись об старі ґрати. «І що сталося наступної ночі в Телаві, Ніно?» — питаю я ледь чутно.",
            "High above us against the iron cellar grating, the Ural gale hurls sleet against stone. \"And what happened the next night in Telavi, Nino?\" I ask softly."
          )
        },
        {
          music: "tender",
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Світло крізь сльози", "Luminous Through Tears"), emote: "✨" } },
          text: L(
            "Крізь вологу пелену на її очах раптом проступає тремтлива, сонячна усмішка: «Ми з мамою сиділи в неопечатаній кухні в темряві до четвертої ранку, боячись навіть розпалити піч. І раптом я почула за вікном тихий стукіт глини об камінь нашої огорожі... потім шеурхіт кроків... а високо на схилах пагорба між лозами один за одним замиготіли маленькі прикриті долонями виноградарські ліхтарі, які вперто не гасли».",
            "Through the shimmer in her brown eyes breaks a trembling, luminous smile: \"Mama and I sat shivering inside the unsealed kitchen until four in the morning, afraid even to strike a match. Then out by our low stone courtyard wall I heard the soft *clink* of clay on stone... hushed footsteps... and all along the terraced hillside above us, tiny hand-shielded vineyard lanterns flickered between the rows—refusing to go out.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Коли перед світанком я відчинила хвіртку, Петре — увесь наш кам'яний мур був заставлений! Ще гарячі, загорнуті в полотняні рушники серпики хліба *шотіс пурі*, два глеки виноградного сусла, торбинка волоських горіхів, головка білого сиру й нарубані дубові поліна. Жодної записки, щоб нікого не видати на допиті — але в темряві прийшла кожна вулиця!»",
            "\"When I unlatched the wicket before dawn, Petro—the entire length of our stone wall was covered! Still-warm crescents of *shotis puri* bread wrapped in clean linen towels, two clay jugs of sweet grape must, walnuts, a wheel of white cheese, split oak kindling. Not one written name, so nobody could incriminate a neighbor under interrogation—yet every house on our ridge had walked through the dark!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Відкрите серце", "Unguarded Soul"),
          text: L(
            "Я стискаю пальцями гаряче глиняне горнятко, відчуваючи, як у грудях озивається давній, священний біль, про який я ніколи не говорив у жодній лабораторії. Цієї миті я відкладаю всю свою київську салонну іронію.",
            "My fingers tighten around the warm clay cup as an old, sacred ache stirs behind my breastbone—something I have spoken of in no laboratory on earth. For tonight, I set down every ounce of my Kyiv salon irony."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Я розумію кожен камінь твого муру, Ніно, — тихо кажу я, дивлячись на вогник ліхтаря. — Навесні тридцять третього, молодим доцентом, я їхав між Києвом і тітчиним хутором під Полтавою крізь великий голод. На станціях стояли кордони, люди падали мовчки... І біля глухого полустанка стара дружина стрілочника, навіть не підводячи очей, просунула крізь щілину в дощаному паркані просто мені в кишеню шинелі половину печеного буряка й черствий житній окраєць у ганчірці. Прошепотіла тільки: *„Живи, синку, хтось мусить нас пам'ятати“*».",
            "\"I know every stone of your courtyard wall, Nino,\" I tell her quietly, watching the lantern flame. \"In the spring of thirty-three, as a young docent traveling between Kyiv and my aunt's hamlet near Poltava through the Great Famine, soldiers ringed barren platforms while people fell in silence. At a wayside halt, an old switchman's wife—without ever risking eye contact—slipped half a baked beet and a dark rye crust wrapped in clean rag through a split board fence straight into my coat pocket, whispering only: *'Live, son; somebody has to remember us.'*\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Глибоке споріднення", "Soul Recognition"), emote: "💗" } },
          text: L(
            "Ніно повільно повертається до мене всім корпусом на вузькому ящику; її великі карі очі широко розкриті в бурштиновому напівмороці: «То ось що ти носиш за своїми елегантними жартами й підкрученими вусами, Петре Миколайовичу... Ти теж ніколи не забув того житнього окрайця через паркан».",
            "Nino turns slowly toward me along the narrow crate, her wide brown eyes luminous in the amber half-light as she sees past all my armor: \"So you carry a stone wall inside you too, Petro Mykolaiovych... Behind all your dry salon wit and waxed mustaches—you never once forgot that woman's rye crust through the fence.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха правда", "Quiet Truth"),
          text: L(
            "«Мабуть, саме тому твоє хачапурі з муфельної печі обеззброїло мене першого ж вечора, Ніно, — відповідаю я з лагідною посмішкою. — Хто бачив, на що голод і страх намагаються перетворити людину, той з першого погляду впізнає священство теплого хліба».",
            "\"Perhaps that is why your muffle-furnace khachapuri disarmed me on the very first night, Nino,\" I answer with a gentle smile. \"Anyone who has witnessed what hunger and terror try to make of human beings recognizes the priesthood of warm bread on sight.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Тепла довіра", "Trembling Closeness"), emote: "🍇" } },
          text: L(
            "Вона дбайливо зав'язує гранатовий шовковий шнурок на батьковому мішечку, зберігаючи кожне дорогоцінне зернятко цілим, і присовується зовсім близько в теплому цегляному закутку. Її змерзлі пальці тремтливо лягають на шорстку дошку між нами, поки за товстими монастирськими мурами безсило лютує уральська завірюха.",
            "Reverently she draws the crimson silk cord snug around her father's grape seeds—keeping every single seed whole—and shifts close beside me in the warm brick alcove. Her chilled fingers rest trembling upon the rough pine between us while the Ural blizzard rages powerless outside the monastery walls."
          )
        }
      ],
      choicePrompt: () => L(
        "ПАМ'ЯТЬ ТЕЛАВІ Й ПОЛТАВИ — Що сказати Ніно в тиші нічної котельні?",
        "MEMORIES OF TELAVI & POLTAVA — How Do You Answer Nino in the Quiet Boiler Alcove?"
      ),
      choices: () => [
        {
          label: L(
            "🤍 Ніжно зігріти її холодні пальці навколо горнятка й пообіцяти: у день, коли впаде цей дріт, ви разом пройдете батьковим виноградником у Телаві",
            "🤍 Gently wrap her cold fingers around the warm cup & promise that when this wire comes down, you will walk her father's Telavi vineyard ridge together"
          ),
          tag: L("Ніно +12💗 | Честь +7 | Совість +5", "Nino +12💗 | Dignity +7 | Moral +5"),
          effects: { affection: { nino: 12 }, dignity: 7, moral: 5, noRivalry: true },
          next: "nino_ch_3_a"
        },
        {
          label: L(
            "📓 Запропонувати таємно зберегти агрохімічні й хелатні формули її батька у твоїх зашифрованих київських зошитах, щоб його ім'я жило в науці",
            "📓 Offer to preserve her father's soil-and-chelation formulas inside your encrypted Kyiv notebooks so his scientific name endures"
          ),
          tag: L("Ніно +10💗 | Бімба +4% | Честь +8", "Nino +10💗 | Bimba +4% | Dignity +8"),
          effects: { affection: { nino: 10 }, bimba: 4, dignity: 8, noRivalry: true },
          next: "nino_ch_3_b"
        },
        {
          label: L(
            "🧊 Ніяково порадити їй забути 1937 рік і ніколи не зберігати реліквій заарештованих родичів на режимному об'єкті",
            "🧊 Awkwardly tell her it's safer to forget 1937 and never keep relics from arrested relatives inside a classified facility"
          ),
          tag: L("Ніно -9💔 | Образа +1 | Совість -6", "Nino -9💔 | Resentment +1 | Moral -6"),
          effects: { affection: { nino: -9 }, resentment: { nino: 1 }, moral: -6, noRivalry: true },
          next: "nino_ch_3_c"
        }
      ]
    },

    nino_ch_3_a: {
      bg: "boiler",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Ніжна обітниця", "Tender Vow"),
          text: L(
            "Я обережно накриваю її прохолодні пальці своїми долонями, притискаючи їх до теплої глини горнятка: «Бережи це насіння, Ніно. Жодна імперія страху не вічна — і в день, коли з цих воріт знімуть колючий дріт, я даю тобі слово честі: ми поїдемо в Телаві, піднімемося на гребінь батькового виноградника й посадимо ці лози під старим горіхом».",
            "Gently I fold both my palms over her chilled fingers around the warm clay cup: \"Guard every seed, Nino. No empire of fear outlives winter forever—and on the day this barbed wire comes down, you have my word of honor: I will walk your father's vineyard ridge in Telavi beside you and help plant that rootstock beneath your walnut tree.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Щемлива ніжність", "Radiant Devotion"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "Одна гаряча сльоза скочується по її щоці й падає на наші сплетені руки, але Ніно вже всміхається так світло, наче за цегляною стіною зійшло сонце над Алазанською долиною: «Обережно з обіцянками кахетинській дівчині, батоно Петре... бо ми запам'ятовуємо кожне слово на все життя».",
            "A single hot tear slips down her cheek onto our joined hands, yet Nino smiles with sudden radiance as though dawn just broke across the Alazani Valley: \"Be careful making vows to a Kakhetian girl, Batono Petro... we hold a man to every word for life.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Непохитна певність", "Quiet Certainty"),
          text: L(
            "«Я фізик-теоретик школи Кравчука, Ніно, — відповідаю я тихо, не випускаючи її теплих пальців. — Необдуманих постулатів я не формулюю».",
            "\"I am a theoretical physicist of Kravchuk's school, Nino,\" I murmur without releasing her fingers. \"I never state a postulate I do not intend to prove.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Спокій біля серця", "Peaceful Closeness"), emote: "🕯️" } },
          text: L(
            "Вона тихо зітхає, прихиляючи темноволосу голову в бордовій хустці до мого плеча, і ховає батьків мішечок у внутрішню кишеню біля самого серця: «Тоді мама спече для тебе найперший хліб у нашому *тоне*. А поки що... посидь зі мною ще десять хвилин, поки горить ліхтар».",
            "She exhales softly, resting her dark curls and burgundy headband against my shoulder as she tucks her father's seed-pouch inside her lapel over her heart: \"Then Mama will bake the very first *shotis puri* loaf in our courtyard *tone* for you. Until that morning... stay beside me ten minutes more while the lantern burns.\""
          )
        },
        {
          protagMood: L("Незгасне світло", "Unquenchable Lantern"),
          text: L(
            "Надворі завиває крижана ніч сорок другого року, та в нашому цегляному закутку за паровими трубами горить ще один маленький телавський ліхтар, який нікому не під силу загасити.",
            "Outside howls the frozen night of forty-two, yet here behind the monastery steam manifolds burns one more small Telavi vineyard lantern that no storm on earth can blow out."
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_3_b: {
      bg: "boiler",
      music: "mountain_echoes",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Братство вчених", "Scholarly Solidarity"),
          text: L(
            "Я дістаю з внутрішньої кишені піджака свій шкіряний київський записник, списаний матричними позначеннями: «Вони опечатали його кабінет, Ніно, але не твою пам'ять. Продиктуй мені все, що пам'ятаєш із батькових рівнянь ґрунтового хелатування мікроелементів — я зашифрую їх серед своїх операторних рядів під ініціалами „З. К.“, щоб праця професора Зураба Кіпіані пережила всіх його слідчих».",
            "From inside my breast pocket I draw my leather-bound Kyiv notebook filled with operator notation: \"They sealed his study, Nino, not your memory. Dictate every soil trace-metal chelation ratio you recall from your father's lectures—I will encode them inside my tensor series under the initials `Z. K.` so Professor Zurab Kipiani's science outlives every investigator who touched his door.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Вогненна вдячність!", "Fierce Gratitude!"), emote: "✨" } },
          speaker: "nino",
          text: L(
            "Ніно випростується, і в її карих очах спалахує гордий вогонь батькової учениці: «Я пам'ятаю всі його таблиці кислотності червоноземів Алазані напам'ять — я ж переписувала їх начисто перед здачею до друку в тридцять шостому! Дай мені олівець, Петре!»",
            "Nino straightens on the crate, her dark eyes catching fierce fire as her father's true pupil: \"I know every red-earth pH dissociation constant from his Alazani tables by heart—I copied his fair manuscript before press in thirty-six! Hand me your pencil, Petro!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Таємний літопис", "Secret Chronicle"),
          text: L(
            "При світлі гасового ліхтаря ми схиляємо голови над одним зошитом: її швидкий почерк хіміка лягає поруч із моїми тензорними перетвореннями — і раптом дві з батькових констант комплексоутворення підказують нам елегантну поправку для завтрашнього очищення важкої води!",
            "Heads bent together in the amber lantern ring, her swift chemist's hand alternates lines with my Kyiv operator transforms—and mid-page, two of her father's humic-acid stability constants unexpectedly unlock a cleaner pH threshold for tomorrow's heavy-water purification!"
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Світла гордість", "Luminous Pride"), emote: "📓" } },
          text: L(
            "Ніно тремтячими пальцями проводить по зашифрованих літерах «З. К. (Телаві — Київ)» унизу сторінки й стискає мою руку обома долонями: «Бачиш? Тато навіть сьогодні допомагає нам вести реакцію. Дякую тобі, батоно Петре... ти повернув йому голос».",
            "Nino traces trembling fingertips across the ciphered subscript `Z. K. (Telavi–Kyiv)` at the foot of the page, then clasps my hand tightly between both of hers: \"You see? Even tonight Papa is helping us balance the reaction. Thank you, Batono Petro... you gave him back his voice.\""
          )
        },
        {
          protagMood: L("Незнищенна наука", "Indestructible Lineage"),
          text: L(
            "Закриваючи записник біля серця, я знаю напевно: жодні сургучеві печатки не здатні стерти думку, передану з живих рук у живі руки.",
            "Slipping the notebook back over my heart, I know beyond doubt that no lead seal ever forged can erase human thought passed from living hand to living hand."
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_3_c: {
      bg: "boiler",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Боязка обережність", "Timid Caution"),
          text: L(
            "Я неспокійно озираюся на темний прохід між котлами й сухо відсуваюся: «Ніно, я вам співчуваю, але тримати на режимному об'єкті речі заарештованого в тридцять сьомому батька — безглуздий ризик для нас обох. Минулого не повернеш; безпечніше спалити цей мішечок у топці й забути».",
            "I glance uneasily toward the dark boiler passageway and draw back stiffly: \"You have my sympathy, Nino, yet keeping relics from a father arrested in thirty-seven inside a classified plant puts us both at pointless risk. Thirty-seven is dead and gone; you would be far wiser to drop that pouch into the coal grate and forget.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Кам'яний холод", "Shattered Trust"), emote: "🥀" } },
          speaker: "nino",
          text: L(
            "Ніно відсмикує долоню з вишитим мішечком так різко, наче я простягнув руку до живого птаха з ножем. Уся лагідна довіра зникає з її обличчя, поступаючись місцем крижаній, гордій відчуженості.",
            "Nino snatches the embroidered vine-leaf pouch back against her chest as fiercely as though I had reached for a living bird with a blade. Every trace of unguarded tenderness vanishes from her face, replaced by proud, wintry distance."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Спалити в топці й забути... — тихо повторює вона, підводячись із ящика й щільніше загортаючись у шаль. — Дарма я розв'язала цей вузлик перед вами, професоре Болбочан. Ті селяни з ліхтарями в Телаві не знали квантової фізики, але мали у сто разів відважніше серце. На добраніч».",
            "\"Drop it in the coal grate and forget...\" she echoes quietly, rising from the crate and drawing her dark shawl tight across her shoulders. \"I made a mistake untying this cord before you, Professor Bolbochan. Those peasant neighbors on our Telavi hillside knew zero quantum physics, yet carried ten times the courage in their ribs. Good night.\""
          )
        },
        {
          protagMood: L("Порожнеча в темряві", "Hollow Cold"),
          text: L(
            "Вона забирає ліхтар і швидко зникає за паровими колекторами, залишаючи мене самого в напівтемряві котельні з вистиглим горнятком чебрецевого узвару в руках.",
            "Taking her lantern with her, she disappears swiftly past the steam manifolds—leaving me alone in the cold brick shadows holding a cup of thyme tea rapidly turning stone-cold."
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();
