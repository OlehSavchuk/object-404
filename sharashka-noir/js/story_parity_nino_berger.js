// FULL LITERARY PARITY MODULE A: SEAMLESS PROLOGUE ARRIVAL, NINO KIPIANI CH. 1–6,
// PROF. LEV BERGER SEMINARS 1–4, SEMYON "BALAGANOV" BUBNOV CH. 1–4 & COMRADE SCHRÖDINGER
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 0. SEAMLESS PROLOGUE EXTENSION (MATCHING PROLOGUE_START LITERARY VOICE)
    // =========================================================================
    prologue_winter_circle_intro: {
      bg: "lab",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Філософське терпіння", "Philosophical Composure"),
          text: L(
            "Здавалося б, для однієї жовтневої зміни вибухів еспресо-перколятора вже цілком достатньо. Та важкі дубові двері монастирської нави відчиняються вдруге — впускаючи не морозний протяг, а густу золоту хмару кардамону, кориці й імбиру.",
            "One might reasonably assume a single quantum-espresso detonation was enough excitement before noon. Instead, the heavy oak nave doors swing open a second time—admitting not an Arctic draft, but a fragrant golden cloud of crushed green cardamom, cinnamon, and ginger."
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Шляхетний спокій", "Quiet Gravitas"), emote: "📐" },
            center: { char: "rajesh", mood: L("Калькуттське літо!", "Calcutta Sunshine!"), emote: "☀️" },
            right: { char: "gena", mood: L("Крейда напоготові!", "Chalk Poised!"), emote: "✏️" }
          },
          speaker: "rajesh",
          text: L(
            "«Намаскар, колеги! Надворі уральський жовтень, та всередині нашого кам'яного замку сьогодні пануватиме липень над річкою Хуглі!» — Двометровий усміхнений бенгальський фізик **д-р Раджеш Чаттерджі** в круглих окулярах і бордово-золотому шарфі несе латунну тацю з паруючими склянками пряного масала-чаю.",
            "\"Namaskar, my friends! October snow may rule the Urals outside, yet inside our stone castle today is July along the Hooghly River!\" Six-foot-three Bengali cosmic-ray physicist **Dr. Rajesh Chatterjee**—round spectacles gleaming above a burgundy-and-gold scarf—strides in balancing a brass tray of steaming masala chai."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Приємний подив", "Cultured Approval"),
          text: L(
            "«Докторе Чаттерджі. Якщо Москва заслала сюди учня самого Сатьєндри Натха Бозе, отже, в Наркоматі справді закипають мізки. Сподіваюся, ваш чай не підлягає радіаційному обліку?»",
            "\"Dr. Chatterjee. If Moscow dispatched a Presidency College protégé of Satyendra Nath Bose to our frozen monastery, the Commissariat must truly be desperate. Tell me that cardamom isn't listed on the uranium ledger.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Поруч із Раджешем міцно й тепло тисне мені руку сивочолий **професор Лев Соломонович Бергер** — легенда теоретичної фізики, якого московські кар'єристи тричі викреслювали зі списків Академії наук через прізвище в анкеті й відмову підписувати доноси тридцять восьмого року.",
            "Beside Rajesh, silver-haired **Professor Lev Solomonovych Berger** clasps my hand with quiet warmth—the legendary theoretical PI thrice blackballed from the Moscow Academy of Sciences for his Jewish surname and his flat refusal to sign denunciations in thirty-eight."
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Радий нарешті працювати з учнем Михайла Кравчука, Петре Миколайовичу, — лагідно каже Бергер, поправляючи окуляри. — У довгу зиму люди виживають не самими інтегралами. Вони виживають тоді, коли бережуть гідність одне одного».",
            "\"An honor at last to work beside Mykhailo Kravchuk's finest pupil, Petro Mykolaiovych,\" Berger says softly behind his spectacles. \"Through a long winter, human beings do not survive on integrals alone. We survive by guarding one another's dignity.\""
          )
        },
        {
          speaker: "gena",
          stage: { right: { char: "gena", mood: L("Самовпевнений виклик!", "Brash Proclamation!"), emote: "🔥" } },
          text: L(
            "«І можете не сумніватися, професоре Болбочан — за два тижні я скорочу ваші таблиці розсіювання нейтронів утричі!» — вистрибує з-за плеча Бергера двадцятитрирічний куйовджений блондин **аспірант Гена П'ятаков**, ледь не впустивши стос списаних зошитів.",
            "\"And don't worry, Professor Bolbochan—within two weeks I'll compress your neutron-scattering tables by two-thirds!\" pipes up twenty-three-year-old tousled sandy-blonde **Aspirant Gena Pyatakov** from behind Berger's shoulder, nearly dropping an armful of notebooks."
          )
        },
        {
          stage: {
            left: { char: "nino", mood: L("Гаряче хачапурі!", "Molten Khachapuri!"), emote: "🧀" },
            center: { char: "bubnov", mood: L("Брязкіт рахівниці", "Abacus & Pickles!"), emote: "🥒" },
            right: { char: "cat", mood: L("Владне муркотіння", "Regal Purr"), emote: "🐾" }
          },
          speaker: "nino",
          text: L(
            "«Ой, помовч хоч хвилинку зі своїми таблицями, Гено, поки сир не охолов!» — Із сушильної кімнати №3 випурхує двадцятидворічна грузинська хімікиня **Ніно Кіпіані** в бордовій кахетинській хустці, тримаючи на свинцевій плитці рум'яні човники аджарського хачапурі!",
            "\"Hush about your tables for sixty seconds, Gena, before the sulguni cools!\" Out from Drying Room #3 darts twenty-two-year-old Kakhetian chemist **Nino Kipiani** in a patterned burgundy shawl, balancing golden boats of molten Adjaruli khachapuri on a warm lead tile!"
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Слідом за нею, перечепившись через пухнастого рудого кота в маленькому вишитому шарфику, влітає лисий обліковець **Семен «Балаганов» Бубнов** — притискаючи до живота дерев'яну рахівницю й трилітрову банку малосольних огірків: «Товариші! Котра година?! Товариш Шредінгер знову спав на відомостях обліку спирту!»",
            "Right behind her, tripping gracefully over a plump orange tabby cat wearing a tiny embroidered scarf, tumbles rosy-cheeked bald supply clerk **Semyon 'Balaganov' Bubnov**—clutching a wooden abacus and a three-liter jar of garlic pickles: \"Comrades! Comrade Schrödinger fell asleep on the alcohol inventory ledger again!\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Мігрень держбезпеки", "State Security Migraine"), emote: "💢" } },
          speaker: "valeria",
          text: L(
            "Майор Валерія Воронова притискає долоню в чорній шкіряній рукавичці до скроні під козирком темного кашкета: «Боже милий... Київський уїдливий естет, празька піроманка, одеська контрабандистка, грузинська пекарня в муфельній печі, індійський поет і кіт на секретних лампах... Болбочан! Ви відповідаєте за весь цей Ноїв ковчег головою!»",
            "Major Valeria Voronova presses a black-gloved palm to her temple beneath her dark NKVD cap visor: \"Good Lord... A sarcastic Kyiv aesthete, a Prague pyromaniac, an Odesite smuggler, a Georgian bakery in the muffle furnace, a Bengali poet, and an unauthorized cat on classified tubes... Bolbochan! You answer for this entire Noah's Ark with your head!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тепла рішучість", "Warm Resolve"),
          text: L(
            "Я обводжу поглядом нашу дивну зимову родину під високими склепіннями монастиря. За мурами — війна, сніги й імперія страху. Та поки ми тримаємося разом — у нас є шанс пережити всі чотири сезони людьми.",
            "I look around our improbable winter family beneath the vaulted monastery arches. Beyond the barbed wire wait blizzards, war, and an empire of fear. Yet so long as we hold fast to one another, we just might make it through all four seasons human."
          )
        }
      ],
      choicePrompt: () => L("ПЕРШИЙ РАНОК У КОЛІ КОМАНДИ — З чого почати знайомство з новими колегами?", "FIRST MORNING WITH THE FULL CIRCLE — How Does Bolbochan Open Shift One?"),
      choices: () => [
        {
          label: L("☕ Прийняти пряний масала-чай від д-ра Раджеша і привітати проф. Лева Бергера", "☕ Accept Dr. Rajesh's steaming masala chai & honor Prof. Lev Berger"),
          tag: L("Раджеш +8💗 | Честь +6", "Rajesh +8💗 | Dignity +6"),
          effects: { affection: { rajesh: 8 }, dignity: 6, noRivalry: true },
          next: "prologue_circle_chai"
        },
        {
          label: L("🧀 Відламати гарячий окраєць хачапурі Ніно й пригостити кота Шредінгера сиром", "🧀 Tear a warm corner of Nino's khachapuri & slip Comrade Schrödinger a taste"),
          tag: L("Ніно +8💗 | Підозра -3%", "Nino +8💗 | Suspicion -3%"),
          effects: { affection: { nino: 8, valeria: 3 }, suspicion: -3, noRivalry: true },
          next: "prologue_circle_khachapuri"
        },
        {
          label: L("✏️ Кинути аспіранту Гені крейду: «Нумо, юначе — покажи свій перший інтеграл до обіду!»", "✏️ Toss Aspirant Gena a fresh piece of chalk: 'Show me your best integral before lunch!'"),
          tag: L("Гена +8💗 | Бімба +4%", "Gena +8💗 | Bimba +4%"),
          effects: { affection: { gena: 8 }, bimba: 4, noRivalry: true },
          next: "prologue_circle_chalk"
        }
      ]
    },

    prologue_circle_chai: {
      bg: "lab",
      music: "summer",
      lines: () => [
        {
          stage: { left: { char: "rajesh", mood: L("Сяюча вдячність", "Radiant Joy"), emote: "☀️" }, right: { char: "lev", mood: L("Тепла посмішка", "Warm Nod"), emote: "✨" } },
          speaker: "rajesh",
          text: L(
            "Перший ковток обпікає піднебіння імбиром і сонячним кардамоном. Очі Раджеша світяться щирою радістю: «Бачите, професоре Бергер? Наш керівник розуміє головний закон термодинаміки: тепле серце сильніше за будь-яку зиму!»",
            "The first sip warms my ribs with ginger and sun-ripened cardamom. Rajesh beams: \"You see, Professor Berger? Our director grasps the Zeroth Law of Thermodynamics—a warm heart outlasts every winter!\""
          )
        }
      ],
      next: "week_weekday_hub"
    },

    prologue_circle_khachapuri: {
      bg: "lab",
      music: "comedy",
      lines: () => [
        {
          stage: { left: { char: "nino", mood: L("Щасливий сміх!", "Delighted Giggle!"), emote: "💗" }, right: { char: "cat", mood: L("Сирне блаженство", "Cheese Bliss"), emote: "🐾" } },
          speaker: "nino",
          text: L(
            "Ніно розцвітає, коли розтоплений сулугуні тягнеться за хрусткою скоринкою, а рудий кіт Шредінгер голосно муркоче біля наших чобіт: «Їж на здоров'я, батоно Петре! Поки я біля печі — голодним у цьому монастирі не буде ніхто!»",
            "Nino glows with pride as golden sulguni stretches from the crisp crust and Comrade Schrödinger purrs thunderously against my boot: \"Eat well, Batono Petro! While I guard the ovens, nobody in this monastery goes cold or hungry!\""
          )
        }
      ],
      next: "week_weekday_hub"
    },

    prologue_circle_chalk: {
      bg: "lab",
      music: "comedy",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Гордий рум'янець!", "Flushed & Eager!"), emote: "🔥" } },
          speaker: "gena",
          text: L(
            "Гена на льоту ловить крейду, шаріючись від несподіваної довіри: «Побачите, професоре Болбочан — я не підведу! До вечірньої перевірки матимете три сторінки без жодної похибки!»",
            "Gena snatches the chalk mid-air, ears turning pink with sudden pride: \"Watch me, Professor Bolbochan—I won't let you down! Three clean pages before evening roll call!\""
          )
        }
      ],
      next: "week_weekday_hub"
    }
  });
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 1. NINO KIPIANI — CHAPTERS 1–3 (DEEP LITERARY ARC)
    // =========================================================================
    nino_ch_1: {
      chapter: () => L("НІНО КІПІАНІ • РОЗДІЛ 1: ПЕКАРНЯ В МУФЕЛЬНІЙ ШАФІ", "NINO KIPIANI • CH. 1: THE MUFFLE-FURNACE KHACHAPURI"),
      bg: "kitchen",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Підозрілий нюх", "Aromatic Suspicion"),
          text: L(
            "За паспортом сушильна шафа №3 призначена для прожарювання кварцового піску при чотирьохстах градусах. Проте о десятій вечора з-під її чавунних дверцят тягне зовсім не кварцом, а розтопленим вершковим маслом, підрум'яненою пшеничною скоринкою та тягучим розсольним сиром.",
            "According to Combine blueprints, Muffle Furnace #3 exists strictly to calcine quartz sand at four hundred Celsius. At ten o'clock at night, however, its cast-iron gasket breathes no quartz whatever—only browned butter, blistered wheat crust, and molten brined cheese."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Спіймана на гарячому!", "Caught Red-Handed!"), emote: "🧀" } },
          speaker: "nino",
          text: L(
            "Стоячи навшпиньки на двох свинцевих цеглинах, двадцятидворічна грузинська хімікиня **Ніно Кіпіані** дерев'яною лопаткою виймає з печі золотистий човник аджарського хачапурі, всередині якого тремтить сонячний яєчний жовток!",
            "Balanced on tiptoe atop two lead shielding bricks, twenty-two-year-old Kakhetian chemist **Nino Kipiani** slides a wooden paddle beneath a golden boat of Adjaruli khachapuri crowned with a glossy amber yolk!"
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Удавана суворість", "Mock Severity"),
          text: L(
            "«Товаришко Кіпіані. Якщо це новий ізотоп урану, мушу визнати — виглядає він значно апетитніше за казенну перловку».",
            "\"Comrade Kipiani. If that is a novel uranium isotope, I confess it smells infinitely more promising than Combine pearl-barley.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Гостинне сяйво", "Radiant Hospitality"), emote: "🍷" } },
          text: L(
            "«Тсс, батоно Петре! Зачиняй двері, поки протяг не остудив тісто! — Ніно хитро сміється й наливає з лабораторної колби Ерленмеєра густе рубінове «Сапераві» у дві маленькі глиняні чарки. — Я виміняла молоко у селян із обозу, сама заквасила молодий сулугуні на водяній бані, а вино мені мама передала в бутлі з-під гранатового соку!»",
            "\"Shh, Batono Petro! Shut the latch before a draft hits the crust!\" Nino giggles, pouring dark ruby Saperavi from an Erlenmeyer flask into two tiny clay cups. \"I bartered milk from the supply sleigh, cultured fresh sulguni myself in a warm water-bath, and Mama smuggled this wine labeled as pomegranate syrup!\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Відламуй гострий ріжок і вмочай просто в сир із маслом! Мій дідусь Сандро в Телаві завжди казав: якщо людина серед зими жує саму мерзлу брукву без друзів, хліба й доброго слова — у неї замерзає душа задовго до пальців!»",
            "\"Tear the pointed corner and swirl the butter straight into the cheese! My grandfather Sandro in Telavi always taught me: when people endure winter on cold turnips alone without warm bread, company, and a proper toast—their souls freeze weeks before their fingers!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Розчулений гурман", "Disarmed Gourmet"),
          text: L(
            "Гаряча сирна скоринка хрустить на зубах так божественно, що я на мить забуваю про колючий дріт за вікном. І все ж за сміхом Ніно я помічаю, що собі вона залишила найменший підгорілий краєць, роздавши чотири інші порції черговим лаборантам.",
            "The hot buttered crust crunches so gloriously that for ten seconds the barbed wire outside ceases to exist. Yet behind Nino's bright laughter I notice she left herself only a tiny scorched corner after packing four full portions for the night-shift assistants."
          )
        }
      ],
      choicePrompt: () => L("Як відповісти на підпільну гостинність Ніно біля гарячої печі?", "How do you respond to Nino's illicit Georgian feast?"),
      choices: () => [
        {
          label: L("🍷 Розділити свій великий шматок хачапурі з нею навпіл і підняти тост грузинською: «Гаумарджос за Телаві й Київ!»", "🍷 Split your big wedge evenly with her & raise a clay cup: 'Gaumarjos to Telavi and Kyiv!'"),
          tag: L("Ніно +14💗 | 🗽 Свобода +10", "Nino +14💗 | 🗽 Liberty +10"),
          effects: { affection: { nino: 14 }, moral: 10, dignity: 6, noRivalry: true },
          next: "nino_ch_1_warm"
        },
        {
          label: L("🏛️ Тепло подякувати і налагодити їй тихий нічний графік випічки після зміни варти, щоб ніхто не спіймав", "🏛️ Thank her warmly & arrange a safe post-patrol baking window so security never catches her"),
          tag: L("Ніно +10💗 | Підозра -4%", "Nino +10💗 | Suspicion -4%"),
          effects: { affection: { nino: 10 }, moral: -6, suspicion: -4, noRivalry: true },
          next: "nino_ch_1_warm"
        },
        {
          label: L("Насупитися: «Муфельна піч — не духан, Кіпіані. Негайно вилийте вино в раковину!»", "Scowl coldly: 'A muffle furnace isn't a tavern, Kipiani. Pour that wine down the drain!'"),
          tag: L("Крижана образа (-10💗)", "Cold Rebuke (-10💗)"),
          effects: { affection: { nino: -10 }, resentment: { nino: 1 }, noRivalry: true },
          next: "nino_ch_1_cold"
        }
      ]
    },

    nino_ch_1_warm: {
      bg: "kitchen",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Зворушений рум'янець", "Touched Blush"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "Коли я кладу половину гарячого човника назад їй у долоні, Ніно спершу кліпає від подиву, а тоді її щоки заливає теплий рум'янець: «Ти диви який уважний, батоно Петре... Зазвичай усі хапають і біжать, а ти помітив. Гаумарджос — хай наш вогонь гріє нас цілу зиму!»",
            "When I press half the molten cheese boat back into her flour-dusted palms, Nino blinks in surprise before a rosy blush warms her cheeks: \"Look how observant you are, Batono Petro... Usually everyone grabs and runs, yet you noticed. *Gaumarjos*—may this hearth keep us warm all winter!\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_1_cold: {
      bg: "kitchen",
      music: "tension",
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Згаслі очі", "Hurt Silence"), emote: "💧" } },
          speaker: "nino",
          text: L(
            "Посмішка Ніно миттєво згасає. Вона мовчки загортає хачапурі в рушник і ховає колбу під фартух: «Вибачте, товаришу керівник. Забула, що на півночі навіть тепло вважають порушенням режиму».",
            "Nino's bright smile vanishes at once. Quietly wrapping the bread in linen, she tucks the flask away: \"Forgive me, Comrade Director. I forgot that up north even warmth counts as an infraction.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_2: {
      chapter: () => L("НІНО КІПІАНІ • РОЗДІЛ 2: ТАЄМНИЦЯ КАХЕТИНСЬКИХ ТАНІНІВ", "NINO KIPIANI • CH. 2: KAKHETIAN TANNIN CHEMISTRY"),
      bg: "boiler",
      music: "cossack",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Хімічна криза", "Reagent Crisis"),
          text: L(
            "Чергова партія хімікатів із Свердловська виявляється катастрофою: замість чистого щавлевого осаджувача для контуру охолодження «Бімби-1» нам прислали іржавий технічний шлам. Ще доба — і солі заліза заб'ють кварцові трубки.",
            "Tuesday's reagent crate from Sverdlovsk is an unmitigated disaster: instead of pure oxalic chelating agent for Bimba-1's cooling loop, supply clerks shipped rusted industrial sludge. Twenty-four hours more and iron scale will choke our quartz coils."
          )
        },
        {
          stage: { left: { char: "nino", mood: L("Азарт хімікині!", "Brilliant Spark!"), emote: "🧪" }, right: { char: "rajesh", mood: L("Захоплена підтримка", "Sunny Applause"), emote: "✨" } },
          speaker: "nino",
          text: L(
            "«Не панікуй, Петре — дивися у склянку!» — Ніно ставить на верстак високий циліндр із каламутною водою, додає туди густий темно-бордовий екстракт із сушених виноградних кісточок і шкірок, і за шістдесят секунд уся іржа випадає на дно щільним темним осадом, залишаючи кришталево чистий розчин!",
            "\"Don't frown yet, Petro—watch the graduated cylinder!\" Setting a turbid sample on the bench, Nino pipettes in a dark burgundy extract brewed from crushed grape skins and pips. Within sixty seconds every trace of iron flocculates cleanly to the bottom, leaving crystal-pure water!"
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Науковий захват", "Scientific Admiration"),
          text: L(
            "«Поліфенольні хелатні комплекси виноградних танінів! Ніно, та це ж елегантніше за будь-який німецький патент!»",
            "\"Polyphenolic tannin chelation complexes! Nino, that's cleaner than half the patents in Berlin!\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Це робота мого тата в Тбіліському університеті, Петре, — з тихою гордістю каже вона, поправляючи бордову стрічку у хвилястому волоссі. — У Кахетії тисячу років витримують вино у глиняних квеврі під землею й знають про дубильні речовини все. А Раджеш підказав точний pH буфера!»",
            "\"It was my father's research at Tbilisi University, Petro,\" she says with quiet pride, smoothing the burgundy ribbon in her dark wavy bob. \"In Kakheti we aged wine underground in clay *qvevri* amphorae for three thousand years—we know tannins inside out. And Raj helped me nail the exact buffer pH!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«І пахне в котельні тепер не сірчаною кислотою, а осіннім виноградником над Алазанню й моїм кардамоном! — сміється Раджеш. — Справжня наука народжується там, де зустрічаються різні культури!»",
            "\"Plus the boiler room now smells of an autumn vineyard above the Alazani mixed with my green cardamom instead of sulfuric fumes!\" Rajesh laughs warmly. \"True science blooms wherever cultures meet freely!\""
          )
        }
      ],
      choicePrompt: () => L("Як оформити відкриття виноградного фільтра Ніно для «Бімби-1»?", "How do you log Nino's Kakhetian grape-tannin breakthrough?"),
      choices: () => [
        {
          label: L("🗽 Вписати у лабораторний журнал справжнє ім'я методу «Хелатування Кіпіані» та відсвяткувати тостом!", "🗽 Credit ' The Kipiani Tannin Process' proudly in our main ledger & celebrate with a toast!"),
          tag: L("Ніно +14💗 | Бімба +8% | 🗽 Свобода +8", "Nino +14💗 | Bimba +8% | 🗽 Liberty +8"),
          effects: { affection: { nino: 14, rajesh: 4 }, bimba: 8, moral: 8, noRivalry: true },
          next: "nino_ch_2_end"
        },
        {
          label: L("🏛️ Застосувати негайно під шифром «Органічний реагент К-7», щоб Москва не чіплялася до прізвища батька", "🏛️ Deploy it at once under neutral code 'Organic Chelator K-7' to shield her father's name from censors"),
          tag: L("Ніно +10💗 | Бімба +7% | Підозра -4%", "Nino +10💗 | Bimba +7% | Suspicion -4%"),
          effects: { affection: { nino: 10 }, bimba: 7, suspicion: -4, moral: -6, noRivalry: true },
          next: "nino_ch_2_end"
        }
      ]
    },

    nino_ch_2_end: {
      bg: "boiler",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Сяюча гордість", "Glowing Pride"), emote: "✨" } },
          speaker: "nino",
          text: L(
            "Коли чистий контур «Бімби-1» починає рівно муркотіти блакитним світлом, Ніно щасливо притискає записник до грудей: «Чуєш, тату... твої формули працюють навіть на Уралі. Дякую, що віриш у мене як у вчену, Петре, а не лише як у кухарку».",
            "As Bimba-1's purified loop purrs to life in clear cyan glow, Nino hugs her notebook to her chest: \"Do you hear that, Papa... your equations still work even in the Urals. Thank you for trusting me as a chemist, Petro—not just the girl who bakes.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_3: {
      chapter: () => L("НІНО КІПІАНІ • РОЗДІЛ 3: ЗИМА ТРИДЦЯТЬ СЬОМОГО ПІД ТЕЛАВІ", "NINO KIPIANI • CH. 3: WINTER OF '37 IN TELAVI"),
      bg: "kitchen",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Нічна тиша", "Midnight Quiet"),
          text: L(
            "Північ після важкої зміни. Хуртовина б'є у вузькі вікна пекарні. Я заходжу підкинути дров у піч і бачу рідкісну картину: Ніно сидить на лавці сама, без своєї незмінної усмішки, повільно перебираючи пальцями жменю волоських горіхів у дерев'яній мисці.",
            "Midnight after a grueling shift. Wind rattles snow against the narrow bakery lancets. Stepping in to bank the bread-oven coals, I stop short at a rare sight: Nino sitting completely alone without her bright smile, quietly turning dried walnuts in a wooden bowl."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Тиха туга за домом", "Unmasked Melancholy"), emote: "🕯️" } },
          speaker: "nino",
          text: L(
            "«Ой, це ти, Петре... Сідай ближче до тепла. Сьогодні сім років, як уночі заїхали дві чорні півторатонки на дідусеве подвір'я під Телаві».",
            "\"Oh—it's you, Petro... Sit close to the bricks. Tonight makes seven years since two black trucks drove into my grandfather's courtyard outside Telavi.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Вони викопували наші старі глиняні квеврі просто ломами, наче шукали золото чи зброю, — її голос тремтить, хоч вона вперто тримає спину рівно. — А там було лише молоде вино з лози, яку садив іще прадід. Дядька Георгія й тата забрали тієї ж ночі за \"грузинський націонал-ухил\". Мені було п'ятнадцять».",
            "\"They smashed our family's buried clay *qvevri* jars with iron crowbars looking for gold or rifles,\" she says softly, spine stubbornly straight even as her voice trembles. \"All they spilled into the snow was young wine from vines my great-grandfather planted. They took Uncle Giorgi and Papa that night for 'national deviation.' I was fifteen.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Нас вигнали з дому в одну холодну кімнатку, а сусідам пригрозили арештом, якщо допоможуть \"сім'ї ворогів\". І знаєш, що сталося, Петре? Щоранку на світанку на нашому ґанку лежав згорток: гарячий лаваш, жменя горіхів, грудка овечого сиру, пучок сухого чебрецю. Без жодної записки. Цілу зиму вся вулиця мовчки рятувала нас від голоду й розпачу».",
            "\"They evicted Mama and me into one unheated shed and warned the village nobody dare help an 'enemy household.' And do you know what happened, Petro? Every single dawn on our doorstep lay an unmarked linen bundle: warm lavash bread, shelled walnuts, sheep cheese, dried mountain thyme. All winter long, our neighbors silently kept us alive and dignified.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибоке розуміння", "Deep Kinship"),
          text: L(
            "Я дивлюся на маленькі забруднені борошном долоні Ніно — і раптом уся її невгамовна кулінарна метушня в шарашці стає пронизливо зрозумілою.",
            "Looking down at Nino's small flour-dusted hands, every single midnight pastry and smuggled feast she bakes in Object-404 suddenly clicks into piercing focus."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Тепер ти знаєш мій секрет, батоно Петре. Усі думають, ніби Ніно просто весела ненажера, яка любить бенкети... А я боюся, що як хоч один вечір перестану годувати людей навколо — холод знову переможе».",
            "\"Now you know my secret, Batono Petro. Half the lab thinks Nino is just a cheerful glutton obsessed with feasts... Truth is, I'm terrified that if I stop feeding the people around me for even one night, the winter will win.\""
          )
        }
      ],
      choicePrompt: () => L("Що відповісти Ніно в нічній тиші біля печі?", "What do you say to Nino beside the midnight embers?"),
      choices: () => [
        {
          label: L("💗 Накрити її борошняні долоні своїми: «Ти не сама тримаєш цей вогонь, Ніно. Відсьогодні дозволь і мені берегти тебе».", "💗 Fold her flour-dusted hands in yours: 'You aren't carrying that fire alone anymore, Nino. Let me take care of you too.'"),
          tag: L("Ніно +16💗 | Глибока довіра", "Nino +16💗 | Deep Trust"),
          effects: { affection: { nino: 16 }, dignity: 8, moral: 8, noRivalry: true },
          next: "nino_ch_3_warm"
        },
        {
          label: L("🕯️ Розповісти їй про вишні своєї мами з Полтавщини й мовчки розколоти волоські горіхи на двох", "🕯️ Share the story of your mother's Poltava sour cherries & quietly crack walnuts together by the fire"),
          tag: L("Ніно +14💗 | Спільна пам'ять", "Nino +14💗 | Shared Memory"),
          effects: { affection: { nino: 14 }, samizdat: 1, dignity: 8, noRivalry: true },
          next: "nino_ch_3_warm"
        }
      ]
    },

    nino_ch_3_warm: {
      bg: "kitchen",
      music: "lullaby",
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Тепла сльоза й посмішка", "Tearful Warm Smile"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "Ніно вперше не ховає вологих вій, довірливо притуляючись чолом до мого плеча біля теплих цеглин: «Я знала, що ти зрозумієш без зайвих пояснень, Петре... Між Полтавою і Кахетією не так уже й далеко, коли серця пам'ятають одне й те саме».",
            "For once Nino doesn't hide her damp lashes, resting her forehead quietly against my shoulder beside the warm bricks: \"I knew you would understand without needing an explanation, Petro... Poltava and Kakheti aren't far apart at all when two hearts remember the same things.\""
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
    // =========================================================================
    // NINO KIPIANI — CHAPTERS 4–6
    // =========================================================================
    nino_ch_4: {
      chapter: () => L("НІНО КІПІАНІ • РОЗДІЛ 4: ЗАГУБЛЕНИЙ ТБІЛІСЬКИЙ ЗОШИТ", "NINO KIPIANI • CH. 4: THE LOST TBILISI MANUSCRIPT"),
      bg: "lab",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Вечірня тиша", "Quiet Evening Lab"),
          text: L(
            "За бічним лабораторним столом під зеленим абажуром Ніно дрібно списує аркуші міліметрівки хімічними структурними формулами, час від часу заплющуючи очі й тихо шепочучи щось грузинською, немов молитву чи вірш.",
            "Under a green glass lampshade at the side bench, Nino fills sheets of graph paper with intricate structural benzene rings, periodically closing her eyes to whisper rhythmic Georgian syllables like poetry."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Зосереджена пам'ять", "Fierce Memory"), emote: "📕" } },
          speaker: "nino",
          text: L(
            "«Не смійся, Петре... Це не вірші Руставелі. Це третій розділ татової монографії про селективне осадження рідкісних земель. Коли у тридцять сьомому конфіскували його рукопис, мені було п'ятнадцять — і мама змусила мене за дві ночі вивчити всі чотирнадцять таблиць напам'ять, рядок за рядком, як пісню».",
            "\"Don't laugh, Petro... It isn't Rustaveli verse. It's Chapter Three of Papa's monograph on selective rare-earth chelation. The night before officers confiscated his papers in thirty-seven, Mama had fifteen-year-old me memorize all fourteen reaction tables by heart like a song.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Захоплена повага", "Profound Awe"),
          text: L(
            "Я схиляюся над її міліметрівкою. Сім років пронести в голові складну координаційну хімію лантаноїдів — і лише зараз наважитися викласти її на папір. На сьомій формулі бракує лише константи рівноваги за низьких температур.",
            "Leaning over her graph paper, my breath catches. Carrying lanthanide coordination chemistry inside a teenager's memory across seven winters of fear—only one low-temperature equilibrium constant is missing on table seven."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Дозволиш київському теоретику додати термодинамічний місток у сьомому рівнянні, Ніно? Разом ми відновимо рукопис професора Кіпіані до останньої коми».",
            "\"Would you permit a Kyiv theorist to reconstruct the thermodynamic bridge in equation seven, Nino? Together we can restore Professor Kipiani's treatise to the final decimal.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Сяйво вдячності", "Luminous Gratitude"), emote: "✨" } },
          speaker: "nino",
          text: L(
            "Ніно повільно передає мені своє перо, і її пальці тремтять коло моїх: «Я боялася, що забула сьому таблицю назавжди... Коли скінчимо, сховаємо один примірник у крипті разом із самвидавом проф. Остапа, щоб татова праця пережила їх усіх!»",
            "Nino passes me her fountain pen, warm fingers trembling against mine: \"I was terrified I had lost table seven forever... When we finish, let's seal a clean copy inside Prof. Ostap's crypt archive so Papa's work outlives every censor in Moscow!\""
          )
        }
      ],
      choicePrompt: () => L("Як допомогти Ніно зберегти наукову спадщину її батька?", "How do you help Nino preserve her father's Tbilisi manuscript?"),
      choices: () => [
        {
          label: L("📕 Просидіти з нею до світанку, вивести всі відсутні константи й переплести рукопис у шкіряну оправу", "📕 Work beside her till dawn deriving every missing constant & bind the restored treatise in leather"),
          tag: L("Ніно +16💗 | Самвидав +2 | Бімба +6%", "Nino +16💗 | Samizdat +2 | Bimba +6%"),
          effects: { affection: { nino: 16 }, samizdat: 2, bimba: 6, dignity: 8, noRivalry: true },
          next: "nino_ch_4_end"
        },
        {
          label: L("Tease lightly: «Навіщо старі папери, Ніночко — краще ходімо перекусимо!»", "Brush it aside lightly: 'Forget dusty old tables, Nino—let's just grab a snack!'"),
          tag: L("Поверхневість (-10💗)", "Hurtful Dismissal (-10💗)"),
          effects: { affection: { nino: -10 }, resentment: { nino: 1 }, noRivalry: true },
          next: "nino_ch_4_cold"
        }
      ]
    },

    nino_ch_4_end: {
      bg: "lab",
      music: "lullaby",
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Тихе щастя", "Deep Peace"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "На світанку на обкладинці відновленого зошита світиться напис двома почерками: *«К. Кіпіані та Н. Кіпіані, Тбілісі — Урал»*. Ніно цілує мене в щоку швидко й гаряче: «Цього разу їм не вдалося стерти мою родину, Петре. Завдяки тобі».",
            "At dawn, two handwritings grace the freshly stitched cover: *'K. Kipiani & N. Kipiani, Tbilisi – Urals.'* Nino presses a swift, warm kiss to my cheek: \"They failed to erase my family, Petro. Because of you.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_4_cold: {
      bg: "lab",
      music: "tension",
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Гірка тиша", "Quiet Hurt"), emote: "💧" } },
          speaker: "nino",
          text: L(
            "Ніно мовчки згортає аркуші міліметрівки: «Звісно, батоно Петре. Для всіх я лише весела дівчина з пирогами. Вибач, що відволікла».",
            "Nino folds her graph sheets shut without a word: \"Of course, Batono Petro. To everyone I'm only the cheerful girl with pastries. Forgive the interruption.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_5: {
      chapter: () => L("НІНО КІПІАНІ • РОЗДІЛ 5: ПІДПІЛЬНА СУПРА ПІД ЧАС УРІЗАННЯ ПАЙКІВ", "NINO KIPIANI • CH. 5: MIDNIGHT SUPRA AGAINST RATION CUTS"),
      bg: "kitchen",
      music: "bukovyna_hearth",
      clearStage: true,
      lines: () => [
        {
          item: "banosh",
          protagMood: L("Солідарність", "Quiet Solidarity"),
          text: L(
            "Московська інспекція урізала вечірній пайок для «допоміжного спецконтингенту» на третину, назвавши це «зимовою економією». Та опівночі в задній пекарні Ніно влаштовує тихий грузинсько-український бунт: на плиті парує чавунець золотого баношу з бринзою і деко горіхових рулетів для виснажених двірників і літніх креслярів!",
            "Moscow's audit bureau slashed evening rations for 'auxiliary inmates' by a third in the name of winter economy. By midnight in the back bakery, Nino has staged a quiet Georgian-Ukrainian rebellion: a cast-iron pot of golden *banosh* with sheep cheese steams beside trays of walnut rolls for the oldest, weakest drafters!"
          )
        },
        {
          item: null,
          stage: { left: { char: "nino", mood: L("Непохитна тамада", "Fierce Tamada"), emote: "🔥" }, right: { char: "darya", mood: L("Вартова на шухері", "Friendly Lookout"), emote: "💪" } },
          speaker: "nino",
          text: L(
            "«Дар'я стоїть на варті біля воріт, а ми з тобою рознесемо гаряче по бараках! — шепоче Ніно з вогнем у карих очах. — У Грузії кажуть: хліб, з'їдений поодинці у темряві, гірчить як полин. А розділений із братом — стає святом!»",
            "\"Darya's keeping lookout by the cloister arch while you and I carry hot bowls to the dormitories!\" Nino whispers, brown eyes blazing. \"In Georgia we say bread eaten alone in the dark tastes of wormwood—shared with neighbors, it becomes a feast!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лицарська підтримка", "Gallant Accomplice"),
          text: L(
            "Ми удвох несемо загорнуті в рушники горщики засніженим подвір'ям. Старі креслярі приймають гарячу їжу зі сльозами на очах. А коли ми повертаємося до теплої печі, Ніно тихо навчає мене другого голосу старовинної кахетинської багатоголосної пісні *«Мравалжамієр»* («Многая літа»).",
            "Together we slip across the snowy cloister carrying towel-wrapped crocks. Elderly drafters accept the steaming bowls with trembling gratitude. Back beside the glowing oven bricks, Nino softly teaches me the bass drone of an ancient Kakhetian polyphonic song—*Mravalzhamier*, 'Many Years.'"
          )
        }
      ],
      choicePrompt: () => L("Підтримати підпільну кухню Ніно своїми талонами та голосом?", "Back Nino's midnight relief kitchen with your own stipend & harmony?"),
      choices: () => [
        {
          label: L("🍷 Віддати частину преміальних рублів на борошно й заспівати з нею другий голос кахетинської пісні", "🍷 Put your stipend rubles toward extra flour & sing the Georgian bass harmony beside her"),
          tag: L("Ніно +16💗 | Військо +8 | Рублі -6", "Nino +16💗 | Battalion +8 | Rubles -6"),
          effects: { affection: { nino: 16, darya: 4 }, battalion: 8, rubles: -6, dignity: 10, noRivalry: true },
          next: "nino_ch_5_end"
        },
        {
          label: L("📋 Підробити в журналі витрату «крохмального клею для креслень», щоб списати її борошно абсолютно законно!", "📋 Log her flour cleanly as 'blueprint starch paste' so no auditor ever catches her!"),
          tag: L("Ніно +14💗 | Підозра -6%", "Nino +14💗 | Suspicion -6%"),
          effects: { affection: { nino: 14 }, suspicion: -6, bimba: 4, noRivalry: true },
          next: "nino_ch_5_end"
        }
      ]
    },

    nino_ch_5_end: {
      bg: "kitchen",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Закохана посмішка", "Adoring Warmth"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "Наші голоси несподівано чисто зливаються під цегляним склепінням пекарні. Ніно замовкає на півслові, дивлячись на мене знизу вгору сяючими очима: «У тебе справжній грузинський слух і українське серце, батоно Петре. Небезпечне поєднання для бідної дівчини з Телаві...»",
            "Our two voices lock in resonant harmony beneath the brick bakery arch. Nino trails off mid-note, gazing up at me with shining eyes: \"A true Kakhetian ear and a Kyiv gentleman's heart, Batono Petro. A perilous combination for a girl from Telavi...\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_6: {
      chapter: () => L("НІНО КІПІАНІ • РОЗДІЛ 6: СВІТАНОК НАД АЛАЗАНСЬКОЮ ДОЛИНОЮ", "NINO KIPIANI • CH. 6: SUNRISE OVER ALAZANI VALLEY"),
      bg: "kitchen",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Ніжна тиша", "Tender Stillness"),
          text: L(
            "Глибокий вечір у винному погребі під пекарнею. На дубовій бочці горить одна воскова свічка, освітлюючи два глиняні келихи, сушений інжир і маленьку вишиту скатертину Ніно.",
            "Late evening down in the warm cellar beneath the bread ovens. A single beeswax candle flickers atop an oak cask, illuminating two clay cups, dried figs, and Nino's small woven Kakhetian cloth."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Трепетна відвертість", "Vulnerable Devotion"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "«Петре... підійди сюди на хвилинку. Сьогодні я не пекла хачапурі для всього барака. Сьогодні я накрила стіл лише для нас двох».",
            "\"Petro... come sit close a moment. Tonight I didn't bake for the whole dormitory. Tonight I set this little table only for the two of us.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Вона підіймається навшпиньки й обережно, обома теплими долонями торкається моїх щік: «Сім років після тієї зими в Телаві я жила як гостя, яка всюди боїться залишитися сама. А поруч із тобою я раптом перестала рахувати кілометри до Кавказу. Бо мій дім тепер там, де ти дивишся на мене ось так».",
            "Rising onto tiptoe, she gently cradles both my cheeks between her warm hands: \"For seven winters after thirty-seven, I lived like a traveler terrified of being left behind in the snow. Yet beside you, I stopped counting the miles back to the Caucasus—because home is wherever you look at me the way you're looking right now.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Коли розтане останній сніг і відчинять ці ворота, батоно Петре... поїдеш зі мною зустрічати світанок над Алазанською долиною? Мама спече нам хліб у справжньому тоне, а я більше ніколи не відпущу твою руку».",
            "\"When the last snow melts and these gates open, Batono Petro... will you come watch sunrise over the Alazani Valley with me? Mama will bake fresh bread in our clay *tone*, and I will never let go of your hand again.\""
          )
        }
      ],
      choicePrompt: () => L("Відповісти на щире зізнання Ніно Кіпіані?", "How do you answer Nino Kipiani's heartfelt confession?"),
      choices: () => [
        {
          label: L("💗 Пригорнути її до серця: «Від Дніпра до Алазані — я буду там, де твоє тепло, моя люба Ніно».", "💗 Draw her close against your heart: 'From the Dnipro to the Alazani—wherever your warmth is, Nino, I am yours.'"),
          tag: L("Ніно +22💗 | Зізнання прийнято!", "Nino +22💗 | Heart-Bond Sealed!"),
          effects: { affection: { nino: 22 }, dignity: 8, flags: { ninoConfessed: true }, noRivalry: true },
          next: "nino_ch_6_love"
        },
        {
          label: L("🕯️ Ніжно поцілувати її долоні й пообіцяти завжди залишатися її найвірнішим другом і захисником", "🕯️ Kiss her hands gently & vow to remain her steadfast friend and protector through every storm"),
          tag: L("Ніно +8💗 | Тепла дружба", "Nino +8💗 | Cherished Friendship"),
          effects: { affection: { nino: 8 }, bimba: 4, noRivalry: true },
          next: "nino_ch_6_friend"
        }
      ]
    },

    nino_ch_6_love: {
      bg: "kitchen",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Безмежне щастя", "Radiant Bliss"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "Ніно щасливо сміється крізь сльози, ховаючи обличчя на моїх грудях під запах свічки й винограду: «Шен міквархар, мій київський лицарю... Тепер жодна зима у світі нам не страшна!»",
            "Laughing softly through happy tears, Nino tucks her face against my chest in the candlelit glow: \"*Shen mikvarkhar*, my Kyiv knight... Now not a winter on this earth can touch us!\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_6_friend: {
      bg: "kitchen",
      music: "lullaby",
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Світла вдячність", "Graceful Warmth"), emote: "✨" } },
          speaker: "nino",
          text: L(
            "Ніно тепло стискає мої пальці й усміхається з істинно кахетинською гідністю: «Чесне слово чесної людини дорожче за пусті обіцянки, Петре. Тоді вип'ємо за дружбу, міцнішу за уральський граніт!»",
            "Nino squeezes my fingers warmly, smiling with true Kakhetian grace: \"An honest man's word is worth ten empty vows, Petro. Then let us drink to a friendship stronger than Ural granite!\""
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
    // =========================================================================
    // 2. PROF. LEV BERGER (4 SEMINARS), BUBNOV (CH. 1–4) & COMRADE SCHRÖDINGER
    // =========================================================================
    lev_seminar_1: {
      chapter: () => L("ПРОФ. ЛЕВ БЕРГЕР • СЕМІНАР 1: СИМЕТРІЯ ТА СУМЛІННЯ", "PROF. LEV BERGER • SEMINAR 1: SYMMETRY & CONSCIENCE"),
      bg: "lab",
      music: "lab",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "lev", mood: L("Лагідна мудрість", "Unerring Wisdom"), emote: "📐" }, right: { char: "sofiya", mood: L("Уважний конспект", "Careful Notes"), emote: "✨" } },
          protagMood: L("Повага колеги", "Collegial Reverence"),
          text: L(
            "Вечірній теоретичний семінар біля малої дошки. Сивочолий **професор Лев Соломонович Бергер** виводить тензорне рівняння Нетер крейдою так легко, ніби диригує камерним квартетом Моцарта. Навіть невгамовна Марта слухає, забувши про свої вибухівки.",
            "Evening theoretical seminar by the alcove chalkboard. Silver-haired **Professor Lev Solomonovych Berger** writes Noether's symmetry tensors across the slate as gracefully as if conducting a Mozart string quartet. Even manic Marta listens spellbound."
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Погляньте на теорему Еммі Нетер, друзі мої, — тихо каже Бергер, обводячи інтеграл. — Кожен закон збереження у Всесвіті народжується зі свободи симетрії. А там, де систему ламають страхом і примусом — руйнується не лише етика, руйнується сама фізика».",
            "\"Consider Emmy Noether's theorem, my dear friends,\" Berger murmurs, circling the action integral. \"Every conservation law in nature springs from an unbroken symmetry. Wherever fear and coercion distort truth to please authorities, you corrupt not merely ethics—you break the physics itself.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тонке розуміння", "Knowing Nod"),
          text: L(
            "«Саме за цю тезу, Леве Соломоновичу, президія в Москві назвала вашу монографію \"ідеалістичним формалізмом\"?»",
            "\"Was that the exact sentence, Lev Solomonovych, for which Moscow's presidium branded your monograph 'idealistic formalism'?\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Бергер лагідно посміхається в сиві вуса: «О ні, Петре. Формалізмом мене назвали тоді, коли я відмовився приписати прізвище заступника наркома першим автором своєї книги. І знаєте — ніколи не спав так спокійно, як тієї ночі після звільнення!»",
            "Berger smiles gently behind his spectacles: \"Oh no, Petro. They called me a formalist the afternoon I declined to list the Deputy Commissar as first author on twenty years of my equations. And do you know—I never slept more peacefully than the night they fired me!\""
          )
        }
      ],
      choicePrompt: () => L("Який принцип покласти в основу наших теоретичних семінарів із Бергером?", "What principle do you set for Object-404's theoretical seminars?"),
      choices: () => [
        {
          label: L("🗽 Повна академічна чесність: жодної підігнаної цифри для Москви, кожен має право заперечити керівнику", "🗽 Unconditional scientific honesty: zero fudged numbers for Moscow, and every junior may challenge us"),
          tag: L("🗽 Свобода +10 | Бімба +8% | Честь +8", "🗽 Liberty +10 | Bimba +8% | Dignity +8"),
          effects: { moral: 10, bimba: 8, dignity: 8, affection: { sofiya: 4, gena: 4 }, noRivalry: true },
          next: "week_after_weekday"
        },
        {
          label: L("🏛️ Подвійний журнал: чиста правда на дошці Бергера, і обережний «захисний звіт» для московських ревізорів", "🏛️ Dual ledgers: pure truth on Berger's chalkboard, paired with cautious protective summaries for Moscow"),
          tag: L("🏛️ Порядок -8 | Бімба +7% | Підозра -5%", "🏛️ Order -8 | Bimba +7% | Suspicion -5%"),
          effects: { moral: -8, bimba: 7, suspicion: -5, noRivalry: true },
          next: "week_after_weekday"
        }
      ]
    },

    lev_seminar_2: {
      chapter: () => L("ПРОФ. ЛЕВ БЕРГЕР • СЕМІНАР 2: ПІДПИС, ЯКОГО НЕ БУЛО", "PROF. LEV BERGER • SEMINAR 2: THE UNSIGNED DENUNCIATION"),
      bg: "lab",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "lev", mood: L("Пам'ять 1938 року", "Memory of 1938"), emote: "🕯️" } },
          speaker: "lev",
          text: L(
            "За вечірнім чаєм Лев Соломонович раптом помічає на моєму столі київську логарифмічну лінійку академіка Михайла Кравчука — і довго, бережно гладить її латунний бігунок пальцями.",
            "Over evening tea, Lev Solomonovych spots Academician Mykhailo Kravchuk's brass Kyiv slide rule on my blotter—and traces its cursor with quiet reverence."
          )
        },
        {
          speaker: "lev",
          text: L(
            "«У вересні тридцять восьмого, Петре, мене викликали у відділ науки ЦК і поклали колективний лист проти Кравчука й Ландау. Сказали: \"Підпишеш, Леве — завтра станеш дійсним членом Академії й отримаєш дачу в Передєлкіно. Не підпишеш — вилетиш з інституту з вовчим білетом\"».",
            "\"In September thirty-eight, Petro, they summoned me to Moscow's Science Directorate and laid out a collective denunciation against Kravchuk and Landau. 'Sign, Lev,' they smiled, 'and tomorrow you receive full Academician robes and a dacha. Refuse, and you walk out blacklisted.'\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибока шана", "Deep Reverence"),
          text: L(
            "«Я читав газети того вересня у київській камері, Леве Соломоновичу. Вашого прізвища під тим ганебним листом не було».",
            "\"I saw that newspaper clipping inside a Kyiv transit cell, Lev Solomonovych. Your signature was conspicuously absent.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Мій дід, палітурник із Бердичева, вчив мене простої речі, Петре: дачу можуть відібрати завтра, а з власною совістю тобі сидіти в одній кімнаті до останнього подиху. Нехай наш математичний замок на \"Бімбі-1\" буде нашим спільним непідписаним листом тиранії».",
            "\"My grandfather, a bookbinder from Berdychiv, taught me a simple rule, Petro: the state can confiscate a dacha tomorrow, whereas you must sit in one room with your own conscience until your final breath. Let our mathematical phase-lock on Bimba-1 be our shared refusal.\""
          )
        }
      ],
      effects: { bimba: 8, dignity: 10, samizdat: 2 },
      next: "week_after_weekday"
    },

    lev_seminar_3: {
      chapter: () => L("ПРОФ. ЛЕВ БЕРГЕР • СЕМІНАР 3: СКРИПКА З БЕРДИЧЕВА", "PROF. LEV BERGER • SEMINAR 3: THE BERDYCHIV VIOLIN"),
      bg: "barracks",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "lev", mood: L("Тиха мелодія", "Soulful Klezmer"), emote: "🎻" }, right: { char: "ostap", mood: L("Світлий спогад", "Moved Scholar"), emote: "📕" } },
          text: L(
            "У недільний сутінок біля грубки барака проф. Бергер дістає зі старого футляра потемнілу скрипку й стиха грає старий подільський «фрейлехс», який непомітно перетікає в українську колискову. Навіть суворі вартові біля дверей заслуховуються.",
            "At twilight beside the dormitory stove, Prof. Berger lifts a dark-varnished violin from a worn case, drawing out a tender Podillia *freylekhs* that melts seamlessly into a Ukrainian lullaby. Even the sentries outside the door fall still."
          )
        },
        {
          speaker: "ostap",
          text: L(
            "Проф. Остап Коваленко витирає окуляри: «Боже мій, Леве Соломоновичу... точнісінько так грали весільні музики на Подолі й у Вінниці в моєму дитинстві, доки імперії не почали ділити людей за графами паспорта!»",
            "Prof. Ostap Kovalenko wipes his taped spectacles: \"Good heavens, Lev Solomonovych... that is the exact sound of market twilight in Vinnytsia and Podil from my boyhood, before commissars carved neighbors apart by passport line!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Музика пам'ятає правду краще за підручники, Остапе, — тихо всміхається Бергер. — Поки ми пам'ятаємо мелодії одне одного, нас неможливо перетворити на натовп».",
            "\"Melodies remember historical truth far longer than state decrees, Ostap,\" Berger smiles gently. \"So long as we guard each other's songs, no prison can turn us into a faceless crowd.\""
          )
        }
      ],
      effects: { dignity: 10, suspicion: -5, samizdat: 2, battalion: 6 },
      next: "week_after_weekday"
    },

    lev_seminar_4: {
      chapter: () => L("ПРОФ. ЛЕВ БЕРГЕР • СЕМІНАР 4: ДВАНАДЦЯТЬ ІМЕН НА ФОРЗАЦІ", "PROF. LEV BERGER • SEMINAR 4: TWELVE NAMES IN THE FLYLEAF"),
      bg: "lab",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "lev", mood: L("Батьківська довіра", "Fatherly Trust"), emote: "🕯️" } },
          speaker: "lev",
          text: L(
            "Старий професор відкриває передню палітурку свого пошарпаного довідника Янке–Емде. На форзаці дрібним каліграфічним почерком вписано дванадцять молодих імен і дат між 1937 та 1942 роками.",
            "Old Professor Berger opens the front board of his battered Jahnke-Emde tables. Inscribed across the flyleaf in tiny calligraphic ink are twelve young names dated between 1937 and 1942."
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Мої учні з Ленінграда, Києва й Харкова, Петре... Хтось загинув під Лугою в ополченні, хтось зник у таборах, двоє були з родини з-під Кам'янця, яку розстріляли нацисти в сорок першому. Я щовечора перечитую їхні імена, щоб жоден із них не став статистикою».",
            "\"My graduate pupils from Leningrad, Kyiv, and Kharkiv, Petro... Three fell in the '41 militia trenches, four vanished into northern camps, two perished with my cousins near Kamianets under Nazi occupation. Every night I read their names aloud so not one becomes mere statistics.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Він кладе теплу долоню мені на плече: «Дивлячись, як ти ведеш за собою Софію, Гену, Марту, Раджеша, Ніно й навіть нашу сувору Валерію — я знаю, що жива школа науки не перервалася. Бережи їх, Петре. Ти для них — опора».",
            "He rests a warm hand on my shoulder: \"Watching how you shelter Sofiya, Gena, Marta, Rajesh, Nino—and even our stern Major Valeria—I know our living chain of human science did not break. Guard them well, Petro.\""
          )
        }
      ],
      effects: { bimba: 10, samizdat: 3, dignity: 12, affection: { gena: 5, sofiya: 5, rajesh: 5 } },
      next: "week_after_weekday"
    },

    // =========================================================================
    // 3. SEMYON "BALAGANOV" BUBNOV — CHAPTERS 1 TO 4 (DETECTIVE & COMIC HEART)
    // =========================================================================
    bubnov_ch_1: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 1: ОГІРКИ ТА ПІДОЗРІЛИЙ КОПІР", "SEMYON 'BALAGANOV' • CH. 1: PICKLES & CARBON PAPER"),
      bg: "cafeteria",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "bubnov", mood: L("Конспіративний шепіт!", "Conspiratorial Whisper!"), emote: "🥒" } },
          speaker: "bubnov",
          text: L(
            "За горою порожніх ящиків у коморі Столової №1 лисий рум'янощокий обліковець **Семен «Балаганов» Бубнов** озирається на всі боки й урочисто простягає мені хрусткий малосольний огірок на виделці: «Петре Миколайовичу! Закусіть для конспірації — маю новину державної ваги!»",
            "Behind afortress of cabbage crates in Canteen Vault No. 1, rosy-cheeked bald inventory clerk **Semyon 'Balaganov' Bubnov** glances left and right before thrusting a crunchy garlic pickle toward me on a tin fork: \"Petro Mykolaiovych! Take a bite for operational cover—I bear intelligence!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Незворушний детектив", "Deadpan Sleuth"),
          text: L(
            "«Якщо це знову про те, що кіт Шредінгер з'їв казенну сметану, Семене, то я вже виписав йому алібі».",
            "\"If Comrade Schrödinger raided the sour-cream churn again, Semyon, I have already drafted his alibi.\""
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "«Та куди там коту! Ви ж знаєте, на маленького смішного бухгалтера з рахівницею ніхто не звертає уваги — ні свої, ні начальство! А я вчора списував копіювальний папір у канцелярії... і знайшов аркуш чорної копірки з відбитком шифрограми за підписом **\"АГЕНТ СОВА\"**! Хтось у нашому монастирі потай стукає просто ревізорам Крутова в Москву!»",
            "\"Bigger than sour cream, Chief! Nobody ever notices a chubby bald clerk clicking an abacus—I'm practically invisible wallpaper! Yesterday while auditing used carbon paper in the registry... I found a fresh black carbon sheet stamped **'INFORMANT SOVA (OWL)'**! Someone inside our monastery is secretly feeding reports straight to Krutov's Moscow bureau!\""
          )
        }
      ],
      effects: { moleClue: 1, suspicion: -4, dignity: 4 },
      next: "week_after_weekday"
    },

    bubnov_ch_2: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 2: СЛІДИ БІЛЯ ТЕЛЕГРАФУ", "SEMYON 'BALAGANOV' • CH. 2: BOOTS BY THE TELEGRAPH"),
      bg: "boiler",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "bubnov", mood: L("Шерлок із рахівницею", "Abacus Sherlock"), emote: "🔍" }, right: { char: "klava", mood: L("Схвальний усміх", "Impressed Grin"), emote: "🔧" } },
          speaker: "bubnov",
          text: L(
            "У підпільній котельні Семен розкладає на ящику таблицю нічних чергувань і з гордістю стукає кісточкою рахівниці: «Другий доказ у кишені, Петре Миколайовичу! Клава дала мені журнал напруги вузла зв'язку — щоразу, коли \"Сова\" передавала шифровку о третій ночі, використовувався ключ не в'язнів, а когось, чию родину Москва тримає в заручниках у пересильній лікарні!»",
            "Down in the boiler speakeasy, Semyon spreads out night-duty rosters and clicks three abacus beads triumphantly: \"Clue Number Two secured, Chief! Klava let me cross-check telegraph voltage drops—every time 'Sova' transmitted at 3:00 AM, the cipher key belonged not to a career spy, but to someone Moscow is blackmailing over a sick relative in a transit hospital!\""
          )
        },
        {
          speaker: "klava",
          text: L(
            "Клава поважно плескає Бубнова по плечу: «Бачив, Петре? А всі думали, Семен лише огірки по бочках рахує! Наш Балаганов — чисте золото контррозвідки!»",
            "Klava claps Bubnov proudly on the shoulder: \"See that, Petro? Half the Combine thinks Semyon only counts pickled cucumbers—turns out our Balaganov is pure counter-intelligence gold!\""
          )
        }
      ],
      effects: { moleClue: 1, suspicion: -6, rubles: 8 },
      next: "week_after_weekday"
    },

    bubnov_ch_3: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 3: ШИФР У ПІДСКЛЯННИКУ", "SEMYON 'BALAGANOV' • CH. 3: CIPHER IN THE TEACUP"),
      bg: "town",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "bubnov", mood: L("Тиха відвага", "Quiet Courage"), emote: "🔍" } },
          speaker: "bubnov",
          text: L(
            "Біля вантажної платформи трамвайного депо Зарічного Семен потай передає мені списану пачку з-під цигарок «Казбек» — третій, вирішальний ключ до таємниці **«Сови»**! Він переписав розклад кур'єра ревізії, вдаючи, ніби незграбно розсипав мішок мерзлої картоплі просто під ноги зв'язковому!",
            "Behind Zarechny-404's freight tram siding, Semyon slips me a flattened *Kazbek* cigarette packet covered in tiny numbers—the third, decisive proof unmasking **'Sova'**! He memorized the courier's drop schedule while pretending to spill a sack of frozen potatoes across the liaison's boots!"
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "«Тепер у тебе всі три докази, Петре Миколайовичу! Коли настане час — ти зможеш не погубити цю нещасну людину, а перетягнути її на наш бік і обвести Москву навколо пальця! Балаганов своїх у біді не кидає!»",
            "\"That gives you all three clues, Petro Mykolaiovych! When the showdown comes, you won't even have to destroy the poor soul—you can turn 'Sova' cleanly to our side and feed Moscow harmless decoys! Balaganov never abandons his crew!\""
          )
        }
      ],
      effects: { moleClue: 1, suspicion: -8, rubles: 10 },
      next: "week_after_weekday"
    },

    bubnov_ch_4: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 4: ЧОМУ БЛАЗЕНЬ НОСИТЬ МАСКУ", "SEMYON 'BALAGANOV' • CH. 4: WHY THE FOOL WEARS A MASK"),
      bg: "barracks",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          item: "kovbasa",
          stage: { center: { char: "bubnov", mood: L("Людяна щирість", "Gentle Honesty"), emote: "🕯️" } },
          speaker: "bubnov",
          text: L(
            "У тихий вечір біля грубки Семен нарізає кружальця домашньої ковбаси й уперше говорить без своєї кумедної метушні: «До арешту в тридцять восьмому я був головним інженером-економістом тресту в Харкові, Петре. У таборі я швидко зрозумів: розумних і гордих ламають першими. А з незграбного товстуна з огірками конвоїри лише сміються — і не помічають, як я переписую норми пайків, щоб молоді хлопці на лісоповалі не вмерли з голоду».",
            "Beside the glowing barracks stove, Semyon slices smoked *kovbasa* onto rye bread and speaks for once without comic bustle: \"Before my arrest in thirty-eight I was chief industrial economist of a Kharkiv trust, Petro. In camp I learned fast: guards crush proud men first, whereas they laugh at a clumsy bald clerk with pickles—never noticing while I juggle ration ledgers so twenty-year-old boys on timber detail don't starve.\""
          )
        },
        {
          item: null,
          speaker: "bolbochan",
          protagMood: L("Глибока повага", "Profound Respect"),
          text: L(
            "Я мовчки тисну руку Семена Бубнова обома долонями. Іноді найбільша мужність у імперії страху носить не ордени, а стару дерев'яну рахівницю.",
            "I clasp Semyon Bubnov's hand silently in both of mine. Sometimes the quietest heroism inside an empire of fear wears no medals at all—only a battered wooden abacus."
          )
        }
      ],
      effects: { dignity: 12, suspicion: -5, rubles: 12 },
      next: "week_after_weekday"
    },

    cat_shift_1: {
      chapter: () => L("ТОВАРИШ ШРЕДІНГЕР • ПУХНАСТИЙ ДИРЕКТОР РЕАКТОРА", "COMRADE SCHRÖDINGER • FURRY DIRECTOR OF BIMBA-1"),
      bg: "lab",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "cat", mood: L("Квантове муркотіння", "Quantum Purr"), emote: "🐾" } },
          protagMood: L("Котяча дипломатія", "Feline Diplomacy"),
          text: L(
            "На найтеплішій панелі лампового підсилювача «Бімби-1», огорнувши пухнастим рудим хвостом маленький червоно-чорний вишитий шарфик (таємний подарунок Софії й Ніно), велично дрімає **Товариш Шредінгер**.",
            "Curled atop Bimba-1's warmest vacuum-tube amplifier rack, plump orange tail tucked neatly over his tiny red-and-black embroidered scarf (knitted in secret by Sofiya and Nino), slumbers **Comrade Schrödinger**."
          )
        },
        {
          stage: { left: { char: "cat", mood: L("Вимогливе «Мяу!»", "Imperious Meow!"), emote: "🐟" }, right: { char: "valeria", mood: L("Спіймана з котлетою!", "Caught With Cutlet!"), emote: "😳" } },
          speaker: "valeria",
          text: L(
            "Раптом із-за колони обережно визирає майор Валерія в темній шинелі НКВС — і потайки викладає перед котом на блюдечко шматочок відварної курки зі свого офіцерського пайка! Побачивши мене, вона спалахує, мов маків цвіт: «В-в'язню Болбочан! Я просто перевіряю біологічний детектор гризунів! Жодного слова — це державна таємниця!»",
            "Suddenly Major Valeria peers around a stone pillar in her dark NKVD greatcoat—and stealthily sets a saucer of boiled chicken from her officer's ration before the cat! Spotting me, she turns scarlet under her peaked cap: \"P-Prisoner Bolbochan! I am merely fueling the facility's biological rodent-detector! Breathe one word and it's treason!\""
          )
        }
      ],
      effects: { affection: { valeria: 6, sofiya: 4, nino: 4 }, suspicion: -6, dignity: 5, noRivalry: true },
      next: "week_after_weekday"
    }
  });
})();
