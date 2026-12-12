// NINO KIPIANI — FULL NOVELLA-LENGTH BILINGUAL SUNDAY WEEKEND DATES 1–3 (CAFE, CINEMA, TOWN/TRAM)
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 1. CAFÉ "MOROZHENOYE": VANILLA PLOMBIR, CANDIED WALNUTS & RUSTAVELI AVE.
    // =========================================================================
    date_nino_cafe: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • КАФЕ «МОРОЖЕНОЕ»: ПЛОМБІР І ВОЛОСЬКІ ГОРІХИ", "SUNDAY DATE • CAFÉ 'MOROZHENOYE': VANILLA PLOMBIR & CANDIED WALNUTS"),
      bg: "cafe",
      item: "plombir",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Недільна галантність", "Sunday Chivalry"),
          text: L(
            "Недільного полудня за накрохмаленими мереживними фіранками кафе «Мороженое» в Зарічному-404 пахне ванільною пудрою, смаженим цикорієм і березневою відлигою. У кутку поблискує начищений до дзеркала мідний самовар, а старий патефон тихо виводить довоєнний реґтайм, заглушаючи завивання уральської хуртовини за склом.",
            "On Sunday afternoon behind the starched lace curtains of Zarechny-404's Café 'Morozhenoye,' the warm air smells of vanilla sugar, roasted chicory, and approaching thaw. A mirror-polished brass samovar gleams on the counter while a pre-war gramophone spins muted ragtime against the Ural snowdrifts outside."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Недільне сяйво", "Sunday Radiance"), emote: "✨" } },
          text: L(
            "Навпроти мене за маленьким мармуровим столиком сидить Ніно Кіпіані у теплому каштановому пальті, розстебнутому біля коміра. Її короткі темні хвилясті кучері підхоплені улюбленою бордовою шовковою хусткою, а карі очі сяють живіше за вогник під самоваром.",
            "Across our small veined-marble table sits Nino Kipiani in a warm chestnut wool coat unbuttoned at the throat. Her short dark wavy bob is caught beneath her favorite burgundy silk headband-shawl, her warm brown eyes glowing brighter than the coals beneath the samovar."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Клянуся таблицею Менделєєва, батоно Петре, — вона замружується від задоволення, вдихаючи солодку пару, — сорок вісім хвилин без запаху азотної кислоти й свинцевого пилу мають бути записані в конституції як невід'ємне право кожного хіміка!»",
            "\"By Mendeleev's periodic chart, Batono Petro,\" she sighs blissfully, inhaling the sweet steam, \"forty-eight minutes away from nitric-acid fumes and lead shielding ought to be enshrined in law as every chemist's birthright!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київська іронія", "Kyiv Salon Wit"),
          text: L(
            "«Цілком підтримую, панно Ніно. Хоча якби Дмитро Іванович побачив, з якою швидкістю ви реквізували найсонячніший столик біля вікна просто з-під носа в інтендантів гарнізону, він би негайно виділив вам окрему клітинку одразу після золота».",
            "\"I concur wholeheartedly, Miss Nino. Though had Dmitri Ivanovich witnessed the tactical velocity with which you annexed the sunniest window table ahead of two garrison quartermasters, he would have assigned you an atomic number directly above gold.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Солодке передчуття", "Epicurean Delight"), emote: "🍨" } },
          text: L(
            "Офіціантка в мереживному фартусі ставить перед нами дві крижані мельхіорові креманки з густим вершковим пломбіром, склянки міцного чаю в срібних підсклянниках і крихітну розетку темно-рубінового вишневого варення.",
            "A waitress in a starched apron sets before us two frosted silver coupes of dense vanilla plombir, steaming glasses of black samovar tea in filigree holders, and a porcelain dish of dark ruby cherry preserves."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Кахетинська змова", "Kakhetian Conspiracy"), emote: "🤫" } },
          text: L(
            "Перш ніж я встигаю торкнутися ложечки, Ніно швидко зиркає в бік буфетної стійки, нахиляється ближче й дістає з глибокої кишені пальта маленький пергаментний згорток, який іще зберігає ледь відчутне тепло.",
            "Before I can lift my spoon, Nino darts a conspiratorial glance toward the counter, leans across the marble, and produces a tiny parchment twist from her coat pocket, still faintly warm to the touch."
          )
        },
        {
          protagMood: L("Експериментальний подив", "Intrigued Appraisal"),
          text: L(
            "Коли вона розгортає папір, над холодним морозивом здіймається запаморочливий південний дух: четвертинки волоських горіхів, карамелізовані в гречаному меду й щедро притрушені свіжозмеленим зеленим кардамоном.",
            "As she unfolds the paper, an intoxicating southern bouquet rises over the chilled cream: plump walnut quarters glazed in wildflower honey and dusted with freshly crushed green cardamom pods."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Пустотлива гордість", "Mischievous Pride"), emote: "✨" } },
          text: L(
            "«Радянський пломбір, звісно, річ гідна поваги, Петре, — шепоче вона з переможним блиском в очах, щедро посипаючи бурштиновими горішками мою порцію, — але всьому на цьому світі бракує трошечки Кахетії!»",
            "\"Soviet ice cream is an admirable achievement, Petro,\" she whispers with triumphant glee, sprinkling amber crunch generously across my silver coupe, \"yet everything in this world needs a little Kakheti!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тонка насолода", "Refined Wonder"),
          text: L(
            "Я куштую першу ложку — крижана ванільна ніжність зустрічається з хрустким медовим горіхом і пряним теплом кардамону. «Неперевершений термодинамічний контраст. Дозвольте вгадати: сушильна шафа №3 працювала цієї ночі поза затвердженим графіком?»",
            "I taste a spoonful where icy vanilla velvet meets crisp honeyed walnut and warm cardamom spice. \"Sublime thermodynamic contrast. Let me hazard a theoretical guess: Drying Furnace Number Three worked an unscheduled midnight shift?\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Двісті градусів у стерильній порцеляновій чашці для випарювання ще нікого не зраджували! — Ніно тихо сміється, підпираючи щоку долонею. — А їсти прісний десерт у неділю — це гріх і проти хімії, і проти душі».",
            "\"Two hundred degrees in a virgin porcelain evaporating dish never betrayed a soul!\" Nino laughs softly, propping her chin on her palm. \"Whereas eating bland dessert on a Sunday is a sin against both chemistry and the human spirit.\""
          )
        },
        {
          music: "tender",
          stage: { center: { char: "nino", mood: L("Світлий спогад", "Sunlit Memory"), emote: "🕯️" } },
          text: L(
            "Патефон переходить на повільну ліричну мелодію. Помішуючи чай срібною ложечкою, Ніно задумливо дивиться крізь морозне мереживо вікна, і її усмішка стає тихою, далекою й незвично ніжною.",
            "The gramophone drifts into a slow, wistful melody. Stirring her tea with a tiny silver spoon, Nino gazes through the frost-feathered lace curtain, her smile turning quiet, distant, and disarmingly tender."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Знаєш, саме так пахло щонеділі на проспекті Руставелі в Тбілісі... Коли стихали ранкові дзвони над Мтацміндою, мій покійний тато одягав світлий лляний жилет і вів мене під смугасті тенти знаменитої кав'ярні вод Митрофана Лагідзе».",
            "\"You know, this exact scent lived on Tbilisi's Rustaveli Avenue every Sunday... After morning bells faded below Mtatsminda, my late father would button his pale linen vest and walk me beneath the striped awnings of Mitrofan Lagidze's famous fruit-syrup parlor.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Тепло батьківського дому", "Filial Tenderness"), emote: "💗" } },
          text: L(
            "«Зі срібних кранів у високі гранчасті склянки шипіла смарагдова тархунова вода й вершково-вишневий сироп. Тато був гімназійним провізором — він екзаменував мене за валентностями Менделєєва й замовляв додаткову трубочку із заварним кремом за кожен рідкісноземельний елемент без помилки».",
            "\"From tall silver taps into faceted crystal glasses hissed emerald tarragon soda and rich cream-cherry syrup. Papa was a gymnasium pharmacist—he quizzed twelve-year-old me on Mendeleev's valences, promising an extra pastry cream-horn for every lanthanide I named without stumbling.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тихе тепло", "Gentle Warmth"),
          text: L(
            "Я уявляю поважного тбіліського аптекаря й чорнооку дівчинку на залитій сонцем бруківці проспекту Руставелі. «Ваш батько виховав блискучу аналітикиню, Ніно. Хоча боюся, любов до заварного крему й медових горіхів у вас теж стала фундаментальною константою».",
            "I picture the grave Tbilisi pharmacist and his bright-eyed daughter on sun-warmed Rustaveli paving stones. \"Your father trained a formidable analytical chemist, Nino. Though I suspect your devotion to pastry cream and honeyed walnuts became an equally fundamental constant.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Крихка мужність", "Quiet Bravery"), emote: "🕯️" } },
          text: L(
            "Її тонкі пальці міцніше обіймають гарячий підсклянник. «Коли в жовтні тридцять сьомого його забрали й ми з мамою залишилися самі в Телаві, я поклялася собі ніколи не дозволяти дням ставати гіркими. Бо саме солодким тато вчив мене не боятися темряви».",
            "Her slender fingers tighten lightly around the warm silver tea-holder. \"After October thirty-seven took him and left Mama and me alone, I swore I would never let bitter days win. Because sweetness was how Papa taught me not to fear the dark.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Вишнева крапля", "Cherry-Syrup Blush"), emote: "🍒" } },
          text: L(
            "Швидко зморгнувши вологу з густих вій, вона намагається розвіяти смуток: зачерпує ложечкою пломбір із горіхами й вишневим варенням, та раптом крихітна рубінова крапля густого сиропу затримується просто в кутику її пухкої нижньої губи.",
            "Blinking the shimmer swiftly from her thick dark lashes, she tries to chase away the shadow with an eager spoonful of walnut-and-cherry plombir—leaving one glistening ruby drop of cherry syrup poised at the fullness of her lower lip."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Оксамитовий баритон", "Low Kyiv Baritone"),
          text: L(
            "Я трохи нахиляюся через вузький мармуровий столик, стишуючи голос майже до шепоту: «Ваші розрахунки валентності бездоганні, товаришко Кіпіані. Проте крапля вишневого сиропу щойно здійснила несанкціоновану висадку на вашу нижню губу».",
            "Leaning slightly across the narrow marble table, I lower my voice to an intimate murmur: \"Your valence calculations remain flawless, Comrade Kipiani. However, a drop of Rustaveli cherry syrup has just staged an unauthorized landing upon your lower lip.\""
          )
        },
        {
          sfx: "heart",
          stage: { center: { char: "nino", mood: L("Затамований подих", "Breathless & Rosy"), emote: "💓" } },
          text: L(
            "Ніно завмирає на півподиху, і густий рожевий рум'янець заливає її щоки аж до бордової хустки. Замість того щоб схопити паперову серветку, вона не відводить погляду — між нашими обличчями лише долоня теплого повітря з ароматом ванілі й кардамону.",
            "Nino freezes mid-breath as a rich rose blush sweeps up her cheeks to the edge of her burgundy headband. Instead of reaching for a paper napkin, her warm brown eyes hold mine across a handspan of vanilla-and-cardamom air."
          )
        }
      ],
      choicePrompt: () => L("ВИШНЕВА КРАПЛЯ В «МОРОЖЕНОМ» — Як ви відповісте на цю мить близькості?", "A DROP OF CHERRY SYRUP — How Do You Answer the Close Moment Across the Marble?"),
      choices: () => [
        {
          label: L("🤍 Ніжно торкнутися кутика її губ чистою лляною хустинкою і тихо вшанувати пам'ять її батька", "🤍 Gently dab the cherry drop from her lip with your clean linen handkerchief & honor her father's memory"),
          tag: L("Ніно +13💗 | Підозра -3%", "Nino +13💗 | Suspicion -3%"),
          effects: { affection: { nino: 13 }, suspicion: -3, noRivalry: true },
          next: "date_nino_cafe_a"
        },
        {
          label: L("🍨 Влаштувати їй грайливий іспит із лантаноїдів у дусі проспекту Руставелі й віддати свою вишеньку", "🍨 Quiz her playfully on lanthanide valences in Rustaveli Avenue style & offer the cherry from your coupe"),
          tag: L("Ніно +10💗 | Гідність +4", "Nino +10💗 | Dignity +4"),
          effects: { affection: { nino: 10 }, dignity: 4, noRivalry: true },
          next: "date_nino_cafe_b"
        },
        {
          label: L("😒 Сухо висміяти її саморобні горішки з муфельної печі та сентиментальні тбіліські спогади", "😒 Scoff tactlessly at her furnace-toasted walnuts and sentimental pre-war Tbilisi nostalgia"),
          tag: L("Ніно -9💔 | Образа +1", "Nino -9💔 | Resentment +1"),
          effects: { affection: { nino: -9 }, resentment: { nino: 1 }, noRivalry: true },
          next: "date_nino_cafe_c"
        }
      ]
    },

    date_nino_cafe_a: {
      bg: "cafe",
      music: "tender",
      lines: () => [
        {
          protagMood: L("Ніжна шана", "Tender Chivalry"),
          text: L(
            "Я виймаю з нагрудної кишені чисту випрасувану лляну хустинку і легким, бережним рухом знімаю рубінову краплю з кутика її теплої губи, на мить затримавши кінчики пальців біля її підборіддя.",
            "Unfolding a crisp clean linen handkerchief from my breast pocket, I reach across the marble and brush the ruby drop gently from the corner of her warm lip, my fingertips lingering a heartbeat beside her chin."
          )
        },
        {
          sfx: "heart",
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Серце тане", "Melting Warmth"), emote: "💗" } },
          text: L(
            "Її вії тремтять, а тепла долоня раптом накриває моє зап'ястя просто над срібними креманками. «У тебе руки справжнього київського джентльмена, Петре... Тато б одразу запросив тебе на недільний нарди й замовив подвійний тархун».",
            "Her dark lashes flutter, and her warm palm suddenly rises to cover my wrist above the silver coupes. \"You have the hands of a true Kyiv gentleman, Petro... Papa would have invited you for Sunday backgammon on the spot and ordered double tarragon.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Щира обіцянка", "Quiet Devotion"),
          text: L(
            "«Тоді піднімімо цей чай за гімназійного провізора Кіпіані, який знав головний закон природи: жодна темрява не здолає тих, хто береже смак життя».",
            "\"Then let us raise our tea to Pharmacist Kipiani, who understood nature's first theorem: no darkness endures against those brave enough to keep life sweet.\""
          )
        },
        {
          text: L(
            "До самого вечірнього дзвоника ми ділимо залишки медових горіхів навпіл, а коли виходимо на засніжений ґанок, Ніно міцно бере мене під руку й тулиться щокою до мого плеча.",
            "Until the evening curfew bell, we share the last honeyed walnuts half-and-half, and as we step out onto the snowy porch, Nino loops both hands around my arm and presses her cheek warmly against my coat."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_cafe_b: {
      bg: "cafe",
      music: "jazz",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Екзаменатор із Руставелі", "Salon Examiner"),
          text: L(
            "Постукавши ложечкою об край мельхіорової креманки з виглядом суворого київського доцента, я простягаю їй найбільшу вишню зі своєї порції: «Увага, позачерговий колоквіум імені Лагідзе! Назвіть ступені окиснення празеодиму та європію — і преміальна вишня ваша».",
            "Tapping my spoon gravely against the frosted silver rim like a Kyiv university docent, I balance my plumpest dark cherry across the table: \"Attention—unscheduled Lagidze Parlor colloquium! State the oxidation states of praseodymium and europium, and the prize cherry is yours.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Дзвінкий сміх", "Sparkling Laughter"), emote: "🍒" } },
          text: L(
            "Очі Ніно спалахують пустотливим вогнем; вона одним рухом злизує краплю сиропу з власної губи й гордо випрямляє спину: «Плюс три й плюс чотири у празеодиму, плюс два й плюс три у європію — завдяки напівзаповненій 4f-оболонці! Віддавай трофей, професоре!»",
            "Nino's eyes flash with delighted fire; catching the stray drop on her own lip with a quick flick of her tongue, she sits bolt upright: \"Plus three and four for praseodymium, plus two and three for europium courtesy of its half-filled 4f shell! Surrender the trophy, Professor!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Переможений усмішкою", "Charmed Surrender"),
          text: L(
            "«Блискуча відповідь. Відзнака з занесенням у протокол кафе „Мороженое“», — усміхаюся я, подаючи їй вишню просто з ложечки під схвальне муркотіння старого патефона.",
            "\"Flawless defense. Summa cum laude by protocol of Café 'Morozhenoye,'\" I smile, offering the ruby cherry straight from my spoon to the approving swing of the gramophone."
          )
        },
        {
          text: L(
            "Вона з'їдає вишню, сміючись так дзвінко, що навіть похмурі відвідувачі за сусідніми столиками мимоволі теплішають обличчями, а смуток у її карих очах остаточно розчиняється.",
            "She claims the cherry with a laugh so musical that even the weary engineers at neighboring tables soften, every trace of sorrow melting away from her radiant brown eyes."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_cafe_c: {
      bg: "cafe",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Черствий скепсис", "Tactless Dryness"),
          text: L(
            "Я відсуваю креманку з горіхами й сухо вказую на серветку: «Витріть губу, Ніно. Змащувати казенну лабораторну піч медом заради дитячих спогадів про довоєнні сиропи — це легковажність, за яку нас обох можуть позбавити перепусток».",
            "I push my walnut-topped coupe slightly aside and nod stiffly toward the napkin holder: \"Wipe your lip, Nino. Smearing state muffle furnaces with honey over childhood nostalgia for pre-war soda parlors is frivolous enough to cost us both our Sunday passes.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Тиха образа", "Wounded Dignity"), emote: "💔" } },
          text: L(
            "Рум'янець умить сходить з її обличчя. Вона мовчки притискає паперову серветку до губ, а потім обережно загортає решту медових горіхів назад у пергамент і ховає їх у кишеню пальта.",
            "The rose flush drains instantly from her cheeks. In silence, she presses a rough paper napkin to her lip, then carefully folds the remaining honeyed walnuts back into their parchment twist and slips them out of sight."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Вибачте, Петре Миколайовичу. Я забула, що декому безпечніше жити серед цифр і сірого бетону, ніж згадувати, який смак має справжній дім».",
            "\"Forgive me, Petro Mykolaiovych. I forgot that some men feel safer inside gray concrete and equations than remembering what home actually tasted like.\""
          )
        },
        {
          text: L(
            "Пломбір у срібних креманках тане недоїденим, а дорога назад до монастирської прохідної минає у крижаній, ввічливій тиші.",
            "Our vanilla plombir melts untouched in its silver coupes, and the walk back toward the monastery guardhouse passes in a polite, winter-chilled silence."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // 2. DOM KULTURY VELVET CINEMA: CELLULOID MOUNTAINS, SEEDS & FINGERS IN THE DARK
    // =========================================================================
    date_nino_cinema: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • КІНОЗАЛ БУДИНКУ КУЛЬТУРИ: ЦЕЛУЛОЇДНІ ГОРИ", "SUNDAY DATE • DOM KULTURY CINEMA: CELLULOID MOUNTAINS & VELVET DARK"),
      bg: "cinema",
      music: "valse_noir",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Оксамитова півтемрява", "Back-Row Sanctuary"),
          text: L(
            "Недільного вечора в останньому ряду кінозалу Будинку культури Зарічного-404 тихо поскрипують потерті крісла з малинового оксамиту. Над нашими головами гуде вуглецево-дуговий проєктор, розтинаючи напівтемряву сріблястим стовпом пилинок.",
            "On Sunday evening in the very back row of Zarechny-404's Dom Kultury cinema, worn crimson-velvet seats creak softly in the hush. High overhead, a carbon-arc projector hums to life, slicing the dim hall with a swirling silver beam of dust motes."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Кінематографічний захват", "Cinema Anticipation"), emote: "🎬" } },
          text: L(
            "Поруч зі мною зручно вмощується Ніно, вільно обгорнувши шию бордовою вовняною хусткою. Вона гріє обидві плетені рукавички на колінах, а її карі очі виблискують у відсвітах екрана з дитячим нетерпінням.",
            "Beside me, Nino settles deep into the plush velvet, her burgundy wool shawl draped loosely around her throat. She warms both knitted mittens atop her knees, her dark eyes catching the screen's glow with infectious anticipation."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тактичний розрахунок", "Tactical Geometry"),
          text: L(
            "«Мушу визнати, панно Ніно, маневр із захоплення двох кутових місць подалі від патруля майора Воронової вимагав неевклідової геометрії рівня Лобачевського».",
            "\"I must confess, Miss Nino, securing two back-row corner seats beyond Major Voronova's line of sight required non-Euclidean tactical geometry worthy of Lobachevsky.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Теплий гостинець", "Mitten Smuggler"), emote: "✨" } },
          text: L(
            "Ніно нахиляється до мого плеча й розкриває ліву рукавичку, де ховається теплий газетний фунтик із підсмаженим гарбузовим насінням: «Жоден пристойний кінотеатр у Тбілісі не починає сеанс без гостинця, батоно Петре! Бери половину, поки гасять люстру!»",
            "Nino leans toward my shoulder and opens her left mitten to reveal a warm paper cone of pan-roasted, lightly salted pumpkin seeds: \"No respectable Tbilisi picture-house lowers the chandelier without refreshments, Batono Petro—take half before the lights go down!\""
          )
        },
        {
          music: "comedy",
          text: L(
            "Стеля гасне, з хрипких репродукторів гримлять мідні фанфари, і перед основним фільмом на полотні спалахує кіножурнал «Сонячний Радянський Кавказ» — залиті сонцем тераси виноградників високо над стрімкою річкою Алазані!",
            "The chandelier dims, brass fanfares blare from crackling speakers, and before the feature film a travelogue newsreel titled \"Sunny Soviet Caucasus\" flickers across the silver sheet—sun-drenched vineyard terraces rising above the winding Alazani River!"
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Рідна долина!", "Alazani Recognition!"), emote: "🍇" } },
          text: L(
            "Ніно тихо зойкає й хапає мене за рукав піджака: на чорно-білому екрані засмаглі збирачі у повстяних шапках наповнюють плетені кошики виноградом, поки пихатий московський диктор карбує текст казенним баритоном.",
            "Nino gasps beneath her breath and clutches my coat sleeve as black-and-white harvesters fill woven baskets onscreen while a pompous radio announcer booms over the soundtrack in wooden bureaucratic baritone."
          )
        },
        {
          protagMood: L("Фонетичне співчуття", "Linguistic Wince"),
          text: L(
            "Уже за тридцять секунд диктор примудряється так безжально перекрутити назви «Цинандалі», «Гурджаані» та «Алаверді», що старовинні кахетинські села звучать як номенклатура чавунних деталей для паровоза.",
            "Within thirty seconds, the announcer contrives to mangle \"Tsinandali,\" \"Gurjaani,\" and \"Alaverdi\" so mercilessly that ancient Kakhetian wine villages sound like cast-iron locomotive spare parts."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Горде обурення", "Fierce Kakhetian Wit"), emote: "😤" } },
          text: L(
            "Прикривши долонею губи біля самого мого вуха — її теплий шепіт пахне смаженим насінням і ваніллю, — Ніно веде блискучий синхронний коментар: «Ти чув?! Він вимовив „Гурджаані“ як зламану коробку передач! Моя тітка Маро вигнала б його з виноградника садовим серпом!»",
            "Cupping one palm right against my ear—her warm whisper scented with toasted seeds and vanilla—Nino delivers fiercely proud, hilarious running commentary: \"Did you hear that?! He pronounced Gurjaani like a broken tractor axle! My Aunt Maro would chase him out of the vines with a pruning hook!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лукавий шепіт", "Conspiratorial Whisper"),
          text: L(
            "Безшумно розлущивши пальцями тепле зернятко, я нахиляюся до її скроні: «Московські диктори поводяться з південними голосними так само, як погані фізики з граничними умовами — розплющують їх циркуляром і вдають, що так і було».",
            "Cracking a warm seed silently between thumb and forefinger, I murmur against her temple: \"Radio announcers treat southern vowels the way mediocre physicists treat boundary conditions—crushing them flat by decree and hoping nature complies.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Приглушений сміх", "Muffled Giggle"), emote: "🤭" } },
          text: L(
            "Ніно ховає дзвінкий смішок у вовняну рукавичку й у сріблястій сутіні висипає просто в мою долоню три вже почищені нею теплі гарбузові зернятка, поки кінокамера повільно пливе вгору кипарисовим схилом.",
            "Nino stifles a musical giggle into her wool mitten and presses three warm, freshly shelled pumpkin kernels directly into my palm in the silver dusk as the camera pans up a cypress-lined ridge."
          )
        },
        {
          music: "tender",
          text: L(
            "Та раптом монтажна склейка виносить на весь екран зубчасті мури стародавньої фортеці й стару кам'яну дзвіницю на тлі снігових вершин Кавказького хребта — високий пагорб рідного для неї Телаві.",
            "Abruptly, a film splice sweeps onto the screen crenellated fortress walls and an old stone bell-tower framed against snow-crowned Caucasus peaks—the high ridge of her native Telavi."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Сльози на віях", "Glass-Bright Eyes"), emote: "🕯️" } },
          text: L(
            "Сміх обривається в горлі Ніно на півслові. У мерехтливому срібному світлі проєктора її губи ледь розтуляються, а на густих темних віях спалахують дві непрохані кришталеві краплі.",
            "Laughter catches straight in Nino's throat mid-breath. Washed in the flickering silver light from the screen, her lips part and twin crystalline drops gleam unbidden along her thick dark lashes."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Подивися туди, ліворуч від кипарисів... — ледь чутно видихає вона крізь тріскотіння кіноапарата. — П'ятдесят кроків униз брукованим провулком стоїть наш зелений різьблений балкон... А старий горіх у дворі вже переріс черепичний дах...»",
            "\"Look there, just left of the cypresses...\" she breathes, barely audible beneath the projector's clatter. \"Fifty paces down that cobble lane stands our green carved balcony... Our courtyard walnut tree has grown taller than the roof tiles...\""
          )
        },
        {
          protagMood: L("Тихе розуміння", "Silent Empathy"),
          text: L(
            "За мить бездушна ножиця монтажера обриває Телаві, перекидаючи кадр на бетонну греблю, а паперовий фунтик із насінням ледь помітно тремтить на її колінах у раптовій темряві залу.",
            "A second later the editor's ruthless splice cuts away to a concrete spillway, swallowing Telavi back into celluloid night while the paper seed-cone trembles almost imperceptibly in her lap."
          )
        },
        {
          sfx: "heart",
          protagMood: L("Бережне тепло", "Protective Warmth"),
          text: L(
            "Не кажучи жодного зайвого слова втіхи, я простягаю руку через оксамитовий підлокітник просто під сріблястим променем проєктора і дбайливо ховаю її похолоділі пальці у своїй гарячій долоні.",
            "Without offering a single clumsy word of consolation, I reach across the velvet armrest under the projector's silver dust-beam and gently fold her chilled fingers inside my warm palm."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Скроня на плечі", "Resting on Your Shoulder"), emote: "💗" } },
          text: L(
            "Ніно довго, тремтливо видихає. Вона не забирає руки — навпаки, тісно переплітає свої тонкі пальці з моїми й довірливо хилить темноволосу скроню на вовняне плече мого піджака.",
            "Nino lets out a long, unsteady breath. Instead of retreating, she laces her slender fingers tightly through mine and rests her dark-curled temple softly against the wool of my shoulder."
          )
        },
        {
          text: L(
            "Упродовж усієї другої частини галасливої кінокомедії жоден із нас майже не дивиться на екран — увесь світ звужується до тихого живого тепла там, де її щока торкається моєї ключиці.",
            "All through the noisy second reel of the feature comedy, neither of us pays the slightest heed to the screen—the entire room narrows to the quiet living warmth where her cheek rests near my collarbone."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Ніжний шепіт", "Velvet Confession"), emote: "💓" } },
          text: L(
            "Підвівши очі на мій профіль у мерехтливій напівтемряві, Ніно шепоче самими губами: «Фільм на екрані — страшенна дурниця, Петре... Але як добре, що я сьогодні прийшла. Дивитися на мої гори не так боляче, коли я дивлюся на них не сама».",
            "Lifting her gaze toward my profile in the flickering half-dark, Nino whispers: \"The feature picture on screen is dreadful nonsense, Petro... yet I am so glad we came. Seeing my mountains hurt half as much when I didn't have to watch them alone.\""
          )
        }
      ],
      choicePrompt: () => L("У МЕРЕХТЛИВІЙ ТЕМРЯВІ КІНОЗАЛУ — Що ви прошепочете Ніно у відповідь?", "FINGERS IN THE SILVER DARK — What Do You Whisper Back to Nino?"),
      choices: () => [
        {
          label: L("🤍 Міцніше стиснути її долоню й тихо пообіцяти, що одного дня ви разом пройдете тим брукованим провулком у Телаві", "🤍 Hold her hand closer & quietly promise that one day you will walk down that Telavi cobble lane beneath her walnut tree together"),
          tag: L("Ніно +13💗 | Гідність +5", "Nino +13💗 | Dignity +5"),
          effects: { affection: { nino: 13 }, dignity: 5, noRivalry: true },
          next: "date_nino_cinema_a"
        },
        {
          label: L("🍇 Лагідно пошепки продовжити коментарі від імені тітки Маро, доки на її губи не повернеться щира усмішка", "🍇 Whisper a playful tribute to Aunt Maro's vineyard standards until a warm, genuine smile returns to her lips"),
          tag: L("Ніно +10💗 | Підозра -2%", "Nino +10💗 | Suspicion -2%"),
          effects: { affection: { nino: 10 }, suspicion: -2, noRivalry: true },
          next: "date_nino_cinema_b"
        },
        {
          label: L("😠 Роздратовано цикнути на неї й висмикнути руку, щоб не заважала дивитися державну кінохроніку", "😠 Impatiently shush her whispering and pull your hand away to watch the state propaganda reel"),
          tag: L("Ніно -9💔 | Образа +1", "Nino -9💔 | Resentment +1"),
          effects: { affection: { nino: -9 }, resentment: { nino: 1 }, noRivalry: true },
          next: "date_nino_cinema_c"
        }
      ]
    },

    date_nino_cinema_a: {
      bg: "cinema",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Непорушна обітниця", "Quiet Vow"),
          text: L(
            "Я легко підношу наші сплетені руки й торкаюся губами кісточок її теплих пальців у сріблястій тіні: «Колючий дріт не вічний, Ніно. Настане осінь, коли ви самі покажете мені і ту стару дзвіницю, і зелений балкон під волоським горіхом».",
            "Lifting our joined hands slightly in the silver shadow, I brush my lips gently across her warm knuckles: \"Barbed wire does not outlast mountains, Nino. An autumn will come when you show me that stone bell-tower and your green balcony yourself.\""
          )
        },
        {
          sfx: "heart",
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Сяюча довіра", "Luminous Trust"), emote: "💗" } },
          text: L(
            "Її пальці трепетно стискають мою долоню. «Запам'ятай свої слова, київський фізику. В Кахетії таку обіцянку записують просто в серце — і мама накриє під тим горіхом стіл на весь провулок».",
            "Her fingers tighten tremblingly around mine. \"Remember those words, my Kyiv physicist. In Kakheti a promise like that is written straight on the heart—and Mama will set a table beneath that walnut tree long enough for the whole lane.\""
          )
        },
        {
          text: L(
            "Вона знову притуляється щокою до мого плеча, вже спокійно й щасливо заплющивши очі під рівне стрекотіння кінопроєктора.",
            "She settles her cheek back against my shoulder, closing her eyes in peaceful contentment to the steady, lullaby whir of the projector reels."
          )
        },
        {
          text: L(
            "Навіть коли в залі спалахує фінальне світло, Ніно ще кілька довгих секунд не розплітає наших пальців, перш ніж натягнути свої вовняні рукавички.",
            "Even after the house lights brighten at the final credits, Nino lets three unhurried seconds pass before unlacing her fingers from mine to slip on her wool mittens."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_cinema_b: {
      bg: "cinema",
      music: "valse_noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Теплий гумор", "Affectionate Banter"),
          text: L(
            "Не випускаючи її долоні, я стиха шепочу їй на вухо: «До речі, судячи з постановки кадру в головному фільмі, режисерові теж не завадила б виховна бесіда з садовим серпом тітки Маро».",
            "Keeping her fingers warm inside mine, I lean close to murmur: \"Incidentally, judging by the cinematography of this feature comedy, the director too stands in urgent need of disciplinary counsel from Aunt Maro's pruning hook.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Сміх крізь сльози", "Smiling Through Mist"), emote: "✨" } },
          text: L(
            "Ніно тихо пирскає зі сміху просто мені в комір, витираючи вологий кутик ока вільною рукою. «Тітка Маро спершу нагодувала б його чурчхелою, а вже потім прочитала лекцію про справжнє мистецтво!»",
            "Nino lets out a soft puff of laughter straight against my collar, dabbing the damp corner of one eye with her free hand. \"Aunt Maro would feed him two strings of churchkhela first, and only then lecture him on proper artistic standards!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Джентльменська згода", "Gallant Accord"),
          text: L(
            "«Надзвичайно гуманна педагогіка. Залиште мені ще три гарбузові зернятка, і ми складемо рецензію для стінгазети».",
            "\"An admirably humane pedagogy. Spare me three more pumpkin kernels, and we shall draft a definitive critical review together.\""
          )
        },
        {
          text: L(
            "Решту сеансу ми тихо перешіптуємося, тримаючись за руки під бордовою хусткою, і з кінозалу Ніно виходить із легким, зігрітим рум'янцем на щоках.",
            "We spend the rest of the screening trading hushed remarks hand-in-hand beneath the edge of her burgundy shawl, and Nino steps out into the snowy night with a restored, glowing warmth in her cheeks."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_cinema_c: {
      bg: "cinema",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Холодне роздратування", "Impatient Chill"),
          text: L(
            "Я обережно вивільняю руку й киваю на екран: «Тихіше, Ніно. Попереду сидять офіцери охорони, а ваш шепіт заважає слухати диктора. Це звичайна хроніка, немає чого розводити сентименти».",
            "I slip my hand free and nod stiffly toward the screen: \"Lower your voice, Nino. Garrison officers are two rows ahead, and your whispering drowns out the announcer. It's only newsreel footage—no call for theatrics.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Крижане відчуження", "Stung & Distant"), emote: "💔" } },
          text: L(
            "Ніно здригається, немов від ляпаса, і миттєво відсувається на самий край свого оксамитового крісла. Вона згортає паперовий фунтик із насінням і мовчки натягає обидві рукавички по самі зап'ястя.",
            "Nino flinches as though struck by frost and shifts immediately to the far edge of her velvet seat. Folding the paper cone of pumpkin seeds shut, she pulls both wool mittens tight over her wrists in silence."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Звісно, товаришу Болбочан. Дивіться свою хроніку. Більше я вам жодним словом не заваджу».",
            "\"Of course, Comrade Bolbochan. Enjoy your newsreel. I won't trouble your concentration with another word.\""
          )
        },
        {
          text: L(
            "До кінця фільму між нами лежить холодний оксамитовий підлокітник, який здається ширшим за цілий Кавказький хребет.",
            "Until the final reel ends, the narrow velvet armrest between us feels wider and colder than the entire Caucasus range."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // 3. ZARECHNY-404 BOULEVARD & CRIMSON TRAM NO. 4: ABKHAZIAN TANGERINES
    // =========================================================================
    date_nino_town: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • БУЛЬВАР І ТРАМВАЙ №4: АБХАЗЬКІ МАНДАРИНИ В СНІГУ", "SUNDAY DATE • BOULEVARD & CRIMSON TRAM NO. 4: ABKHAZIAN TANGERINES"),
      bg: "town",
      item: "oranges",
      music: "troika",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Морозний променад", "Winter Promenade"),
          text: L(
            "Ясний недільний мороз іскриться вздовж Березового бульвару Зарічного-404. Обважнілі від інею сосни тихо риплять над розчищеними цегляними доріжками, а вдалині на повороті мелодійно видзвонює мідним дзвоником малиновий трамвай №4.",
            "Crisp Sunday frost sparkles down Zarechny-404's Birch Boulevard. Snow-laden pines creak softly above swept brick walkways while down near the square Crimson Streetcar No. 4 clangs its bright brass bell."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Зимовий рум'янець", "Winter-Apple Glow"), emote: "❄️" } },
          text: L(
            "Крокуючи поруч зі мною під руку, Ніно яскраво вирізняється серед уральської білизни своєю бордовою хусткою. Від швидкої ходи її щоки пашать рум'янцем, а кожне слово злітає в морозне повітря сріблястою хмаркою пари.",
            "Strolling arm-in-arm beside me, Nino stands out brilliantly against the Ural white in her burgundy wool shawl. Brisk air paints her cheeks winter-apple pink, every word rising between us in a silver puff of breath."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Суха галантність", "Dry Gallantry"),
          text: L(
            "«Наша недільна перепустка гарантує сорок п'ять хвилин чистого озону, товаришко Кіпіані — за умови, що ми не з'їдемо з муніципальної крижаної гірки просто в обійми гарнізонного патруля».",
            "\"Our Sunday town pass affords forty-five minutes of pure sub-zero oxygen, Comrade Kipiani—provided we resist tobogganing down the municipal ice bank straight into the garrison patrol.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Нюх аналітика!", "Spectrometer Alert!"), emote: "✨" } },
          text: L(
            "Раптом біля дощатого наріжного кіоску військторгу Ніно зупиняється як вкопана й підводить носик проти вітру, мов надчутливий спектрометр, що вловив неймовірну домішку в атмосфері.",
            "Suddenly, beside the timbered corner co-op kiosk, Nino stops dead in her tracks and lifts her nose into the snowy wind like a precision spectrometer detecting an impossible atmospheric trace."
          )
        },
        {
          text: L(
            "За підмерзлим віконцем кіоску, поміж сірим господарським милом і в'язанками сушеної вобли, стоїть єдиний дощатий ящик із фіолетовим штампом «СУХУМІ» — повний золотисто-гарячих абхазьких мандаринів із блискучими темно-зеленими листочками!",
            "Behind the frosted kiosk pane, flanked by gray laundry soap and bundles of dried herring, sits a single slatted pine crate stamped \"SUKHUMI\"—gleaming with frost-kissed golden Abkhazian tangerines still wearing glossy green leaves!"
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Південне диво!", "Southern Miracle!"), emote: "🍊" } },
          text: L(
            "«Абхазькі мандарини! Посеред лютого! За уральським дротом!» — із захватом видихає Ніно й, не випускаючи мого ліктя, рішуче рушає просто до насупленого комірника в кожусі.",
            "\"Abkhazian mandarins! In mid-winter! Behind Ural wire!\" Nino gasps with incandescent southern joy and marches straight up to the scowling sheepskin-vested quartermaster vendor."
          )
        },
        {
          music: "carpathian_bloom",
          protagMood: L("Захоплений спостерігач", "Admiring Witness"),
          text: L(
            "Суворий продавець уже відкриває рота, щоб гаркнути звичне «Тільки за спецталонами для офіцерів!», — але не має жодного шансу проти двадцятидворічної кахетинської дипломатії з близької відстані.",
            "The gruff quartermaster opens his mouth to bark \"Officers' reserve allotment only!\"—and stands zero chance against twenty-two-year-old Kakhetian diplomacy at point-blank range."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Музична чарівність", "Georgian Charm Offensive"), emote: "🎶" } },
          text: L(
            "Перейшовши на співучу, сонячну інтонацію з м'яким південним «р», Ніно безпомилково вгадує за його бравими вусами службу на Чорноморському узбережжі під Батумі у двадцять восьмому році й щиро хвалить те, як грамотно він укрив ящик мішковиною від морозу.",
            "Shifting into rapid-fire, musical Georgian-accented banter laced with rolling southern r's, Nino deduces from his cavalry whiskers that he served near Batumi in twenty-eight and praises his wisdom in insulating the Sukhumi crate with burlap."
          )
        },
        {
          text: L(
            "Роззброєний комірник раптом ніяково всміхається у сиві вуса, махає рукою на інструкції й насипає в долоні Ніно чотири духмяні золоті мандарини з зеленими гілочками саме тієї миті, коли до зупинки з брязкотом підкочує малиновий трамвай №4!",
            "Flustered into a boyish grin beneath his gray moustache, the vendor waves protocol aside and slips four fragrant, leaf-stemmed golden tangerines into Nino's palms right as Crimson Streetcar No. 4 clangs up to the curb!"
          )
        },
        {
          bg: "tram",
          protagMood: L("Затишок вагона", "Warm Wooden Streetcar"),
          text: L(
            "Ми застрибуємо на підніжку напівпорожнього дерев'яного вагона й сідаємо поруч на теплу лаковану лавку просто над електричними пічками, що тихо гудуть, поки за замерзлими вікнами кружляє снігова завірюха.",
            "Hopping aboard the nearly empty wooden streetcar, we sink side by side onto a warm varnished slatted bench above humming under-seat heaters while snow swirls past the frosted windows."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Сонячні бризки", "Citrus Alchemy"), emote: "🍊" } },
          text: L(
            "Під мірне погойдування трамвая на засніжених рейках Ніно знімає рукавички й піддягає нігтем пухирчасту золоту шкірку — у промерзлому вагоні миттєво вибухає мікроскопічна хмарка ефірної олії та гарячого чорноморського літа!",
            "As the crimson tram sways along snowy rails, Nino pulls off her mittens and sinks her thumbnail into the dimpled golden rind—filling the entire winter car with a sparkling mist of essential oil and sudden Black Sea summer!"
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Чуттєве спостереження", "Sensory Marvel"),
          text: L(
            "Я глибоко вдихаю цей гіркувато-солодкий аромат. «За законами парціального тиску пари, Ніно, ви щойно анексували уральський муніципальний трамвай на користь субтропіків Сухумі».",
            "I inhale the bittersweet citrus perfume deeply. \"By pure vapor-pressure diffusion, Nino, you have just annexed a Ural municipal streetcar to the subtropical coast of Sukhumi.\""
          )
        },
        {
          music: "tender",
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Ніжне частування", "Feeding You Sunshine"), emote: "💗" } },
          text: L(
            "Тихо засміявшись, вона відділяє напівпрозору, налиту соком часточку й оголеними пальцями, що пахнуть цедрою, підносить її просто до моїх губ: «Відкривай рота, батоно фізику. Наукова теорія вимагає негайної емпіричної перевірки».",
            "Laughing softly, she separates a translucent, juice-plump crescent and raises it straight to my lips with bare, zest-scented fingertips: \"Open up, Batono Physicist. Sound theory demands immediate empirical sampling.\""
          )
        },
        {
          protagMood: L("Дотик тепла", "Lingering Touch"),
          text: L(
            "Холодно-солодкий абхазький сік спалахує на язиці живим сонцем, а теплі кінчики її пальців легенько торкаються краєчка моїх вусів — і затримуються там на одну ударну частку секунди довше, ніж вимагає експеримент.",
            "Cold-sweet Abkhazian juice bursts like liquid sun against the winter chill while her warm fingertips brush the edge of my mustache—and linger one heartbeat longer than strictly experimental."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Дитяча таємниця", "Shy Childhood Vow"), emote: "🕯️" } },
          text: L(
            "Покрутивши в долонях другий цілий мандарин, Ніно раптом усміхається з несподіваною сором'язливістю: «У нас у Телаві на Новий рік бабуся вчила дівчат старовинному ворожінню. Якщо зрізати чи зняти шкірку однією нерозривною спіральною стрічкою від полюса до полюса й кинути через плече — вона складеться в першу літеру імені судженого».",
            "Turning a second whole tangerine thoughtfully between her palms, Nino smiles with sudden shyness: \"Back in Telavi at New Year's, Grandmother taught us girls an old augury. Peel an orange in one unbroken spiral ribbon from pole to pole, toss it over your shoulder, and it curls into your betrothed's initial.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Грайливий виклик", "Playful Challenge"), emote: "✨" } },
          text: L(
            "З-під густих вій її карі очі лукаво зблискують, і вона кладе золотистий плід просто в мою долоню: «Тому в десять років я дала собі урочисту клятву: вийду заміж лише за того чоловіка, у якого вистачить терпіння й розуму почистити мандарин однією суцільною стрічкою, не надірвавши жодного місточка!»",
            "Beneath thick dark lashes her brown eyes glint sideways as she presses the golden fruit straight into my palm: \"So at age ten I swore a solemn vow—I would marry only a man patient and clever enough to peel a mandarin in one continuous ribbon without tearing a single bridge!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київська топологія", "Deadpan Kyiv Topology"),
          text: L(
            "Під мірний передзвін трамвая у сутінках я з абсолютно серйозним виглядом зважую духмяну кулю на долоні: «Розкласти замкнений двовимірний многовид роду нуль на однозв'язну гелікоїдальну смугу сталої кривини без розриву межі? У Київському університеті, панно Ніно, ми називали це заліком із диференціальної топології».",
            "As the streetcar bell rings through violet snowy dusk, I weigh the fragrant sphere with deadpan academic gravity: \"Decomposing a closed genus-zero manifold into a singly connected helicoidal strip without boundary fracture? At Kyiv University, Miss Nino, we called that a qualifying exam in differential topology.\""
          )
        },
        {
          sfx: "heart",
          stage: { center: { char: "nino", mood: L("Серце б'ється швидше", "Fluttering Pulse"), emote: "💓" } },
          text: L(
            "Ніно присувається по дерев'яній лавці впритул, аж її бордова хустка лягає на мій рукав. Затамувавши теплий подих біля самої моєї щоки, вона не відводить очей від моїх пальців, з-під яких починає повільно розгортатися бездоганна золота спіраль.",
            "Sliding close along the wooden bench until her burgundy shawl drapes across my coat sleeve, Nino watches my steady hands begin unwinding the golden spiral, her breath warm against my cheek and her pulse fluttering visibly at her throat."
          )
        }
      ],
      choicePrompt: () => L("ТОПОЛОГІЧНА ОБІТНИЦЯ У ТРАМВАЇ №4 — Як ви завершите випробування золотою спіраллю?", "THE TANGERINE SPIRAL ON TRAM NO. 4 — How Do You Complete Her Childhood Challenge?"),
      choices: () => [
        {
          label: L("🍊 Зняти бездоганну суцільну спіраль, непомітно компенсувати їй 3 рублі за сухумський скарб і вплести зелений листочок у її кучері", "🍊 Unwind one flawless unbroken spiral, slip 3 rubles into her pocket for the Sukhumi treat & tuck the green leaf into her curls"),
          tag: L("Ніно +13💗 | Рублі -3 | Гідність +4", "Nino +13💗 | Rubles -3 | Dignity +4"),
          effects: { affection: { nino: 13 }, rubles: -3, dignity: 4, noRivalry: true },
          next: "date_nino_town_a"
        },
        {
          label: L("📐 Супроводжувати очищення дотепною київською лекцією про крок гвинтової лінії та розділити солодкі часточки порівну", "📐 Narrate the unbroken peel as a deadpan Kyiv theorem on helicoidal pitch & share the sweet segments half-and-half"),
          tag: L("Ніно +10💗 | Бімба +3%", "Nino +10💗 | Bimba +3%"),
          effects: { affection: { nino: 10 }, bimba: 3, noRivalry: true },
          next: "date_nino_town_b"
        },
        {
          label: L("😒 Буркнути, що витрачати дорогоцінні талонні рублі на південні цитруси — марнотратна дурниця", "😒 Grumble that spending precious ration rubles on frivolous southern citrus is a foolish waste"),
          tag: L("Ніно -9💔 | Образа +1", "Nino -9💔 | Resentment +1"),
          effects: { affection: { nino: -9 }, resentment: { nino: 1 }, noRivalry: true },
          next: "date_nino_town_c"
        }
      ]
    },

    date_nino_town_a: {
      bg: "tram",
      music: "tender",
      lines: () => [
        {
          protagMood: L("Бездоганна спіраль", "Topological Triumph"),
          text: L(
            "Останній міліметр цедри сходить без жодного надриву: довга духмяна золота стрічка м'яко лягає на мою долоню, природним завитком утворюючи виразну літеру «П» — або, якщо перевернути, «Н».",
            "The final millimeter of fragrant rind comes free without a single tear: one unbroken golden spiral coils smoothly across my palm into a calligraphic loop reading either \"P\" or, inverted, \"N.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Ніжний жест", "Chivalrous Grace"),
          text: L(
            "Непомітно опустивши три хрусткі рублі в кишеню її пальта за сухумський гостинець, я обережно заправляю блискучий темно-зелений мандариновий листочок за її бордову хустку біля скроні: «Теорему доведено без похибки, панно Кіпіані».",
            "Slipping three crisp rubles discreetly into her coat pocket to cover our Sukhumi windfall, I tuck the glossy green tangerine leaf delicately behind her burgundy headband: \"Q.E.D. without boundary error, Miss Kipiani.\""
          )
        },
        {
          sfx: "heart",
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Закоханий погляд", "Smitten & Blushing"), emote: "💗" } },
          text: L(
            "Ніно торкається пальцями зеленого листочка у волоссі, а її щоки пашать гарячіше за трамвайну пічку: «Ох, Петре... Моя бабуся в Телаві зараз би сказала, що з київськими математиками дуже небезпечно жартувати про весільні прикмети».",
            "Nino touches the green leaf in her dark curls, her cheeks burning warmer than the streetcar heater: \"Oh, Petro... Grandmother in Telavi would warn me right now that joking about marriage auguries with a Kyiv mathematician is gloriously dangerous.\""
          )
        },
        {
          text: L(
            "До самої кінцевої зупинки біля монастирської брами ми їдемо, притулившись плечем до плеча у вагоні, просякнутому ароматом мандаринів, а золоту спіраль Ніно дбайливо ховає у свій записник на пам'ять.",
            "All the way to the monastery terminus we ride shoulder-to-shoulder in a car perfumed like a Black Sea orchard, while Nino carefully tucks the unbroken golden ribbon inside her pocket notebook as a keepsake."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_town_b: {
      bg: "tram",
      music: "carpathian_bloom",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Лекторська незворушність", "Academic Deadpan"),
          text: L(
            "«Зверніть увагу на сталий крок гвинтової лінії та збереження пружності альбедо на екваторі плоду», — урочисто коментую я, опускаючи цілісіньку золоту пружину просто в її розкриті долоні.",
            "\"Observe the constant helicoidal pitch and tensile preservation across the equatorial albedo,\" I intone solemnly, lowering the completely unbroken golden spring straight into her cupped palms."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Захоплений сміх", "Delighted Applause"), emote: "🍊" } },
          text: L(
            "«Браво, професоре! — Ніно дзвінко сміється на весь малиновий вагон, піднімаючи довгу спіраль до замерзлого вікна. — Таку стрічку можна хоч зараз здавати в Академію наук як еталон терпіння!»",
            "\"Bravo, Professor!\" Nino laughs brightly across the crimson car, holding the unbroken golden spiral up to the frosted windowlight. \"We could submit this ribbon straight to the Academy of Sciences as the platinum standard of patience!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Практична вимога", "Equitable Dividend"),
          text: L(
            "«Академія зачекає, а от гонорар доповідача становить рівно п'ятдесят відсотків очищених часточок. І, до речі, ваша ідея щодо безперервної спіралі щойно підказала мені витончену поправку для змійовика охолодження».",
            "\"The Academy may wait; the lecturer's honorarium is exactly fifty percent of the peeled segments. Incidentally, your continuous spiral just suggested an elegant geometry tweak for our cooling coil.\""
          )
        },
        {
          text: L(
            "Ми по черзі годуємо одне одного соковитими сухумськими часточками під веселий передзвін трамвая №4, перетворивши суворий уральський вечір на маленьке південне свято.",
            "Trading sweet Sukhumi segments one for one to the cheerful bell of Tram No. 4, we turn the bleak Ural twilight into a small, fragrant southern holiday."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_town_c: {
      bg: "tram",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Дріб'язкове бурчання", "Stingy Grumbling"),
          text: L(
            "Я кладу неочищений мандарин назад їй на коліна й невдоволено хмурюся: «Слухайте, Ніно, віддавати останні пайкові рублі за кислі фрукти й дитячі забобони зі шкіркою — це безвідповідальне марнотратство».",
            "I set the unpeeled tangerine flat back onto her coat lap with a frown: \"Honestly, Nino, squandering scarce ration rubles on luxury fruit and childhood peel superstitions is an irresponsible waste.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Згасла радість", "Extinguished Joy"), emote: "💔" } },
          text: L(
            "Усмішка повільно гасне на її обличчі. Вона мовчки ховає золотисті мандарини в кишені пальта, натягає рукавички й відвертається до замерзлого трамвайного вікна.",
            "The radiance slowly dies from her face. Without a word, she slips the golden tangerines back into her deep coat pockets, pulls on her wool mittens, and turns toward the frosted streetcar pane."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Я купила їх за власні преміальні рублі, Петре Миколайовичу. Хотіла подарувати тобі краплю сонця, але, бачу, тобі й у морозі цілком затишно».",
            "\"I paid for them out of my own lab bonus, Petro Mykolaiovych. I only wanted to share five minutes of sunshine with you—clearly you prefer the frost.\""
          )
        },
        {
          text: L(
            "Запах цитрусової цедри у вагоні раптом стає щемким і гірким, а решту маршруту під стукіт коліс ми долаємо як двоє незнайомців.",
            "The lingering scent of citrus zest in the rattling car suddenly feels poignant and bitter, and we ride out the final stops over the clatter of iron wheels like strangers."
          )
        }
      ],
      next: "week_end_step"
    }
  });
})();
