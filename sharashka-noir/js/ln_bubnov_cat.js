(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);
  Object.assign(window.STORY_SCENES, {
    bubnov_ch_1: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 1: ВОЛЬТМЕТР ПІДВИЩЕНОЇ СОЛОНОСТІ", "SEMYON 'BALAGANOV' • CH. 1: HIGH-SALINITY CALIBRATION VOLTMETER"),
      bg: "cafeteria",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "bubnov", mood: L("Конспіративний захват", "Conspiratorial Glee"), emote: "📦" } },
          protagMood: L("Пізня вечеря й інтрига", "Late Supper & Intrigue"),
          text: L(
            "Після вечірньої баланди за діжками з капустою в коморі Столової №1 мене підкликає кругла лиса тінь. Семен «Балаганов» Бубнов пригортає до стьобаної жилетки дубовий футляр вольтметра, наче імператорську корону.",
            "After evening soup, a round bald shadow beckons me behind the cabbage barrels of Canteen Pantry No. 1. Semyon 'Balaganov' Bubnov cradles an oak voltmeter case against his quilted vest like a crown jewel."
          )
        },
        {
          stage: { left: { char: "bolbochan", mood: L("Скептична брова", "Skeptical Brow") }, right: { char: "bubnov", mood: L("Хитрий прищур", "Mischievous Squint"), emote: "🥒" } },
          speaker: "bubnov",
          text: L(
            "«Тихо, Петре Миколайовичу, Москва вимагає точної калібровки приладів!» — шепоче Семен, відщіпаючи латунний гачок. З-під кришки раптом б'є духмяний аромат товченого часнику, смородинового листа й літнього кропу.",
            "\"Hush, Petro Mykolaiovych—Moscow demands strict instrument calibration!\" Semyon whispers, flicking open the brass latch. Out from under the lid bursts the glorious aroma of crushed garlic, blackcurrant leaf, and summer dill."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Семене, еталонні вольтметри Вестона рідко вміщують трилітрову банку хрустких монастирських огірків із перцем. Тітка Клава вже знає, що її льох зазнав стратегічного перегрупування?»",
            "\"Semyon, standard Weston voltmeters rarely house a three-liter jar of crunchy monastery pickles with peppercorns. Does Auntie Klava know her winter cellar just suffered a strategic redeployment?\""
          )
        },
        {
          stage: { left: { char: "klava", mood: L("Грізна черпачка", "Formidable Ladle"), emote: "🥄" }, right: { char: "bubnov", mood: L("Янгольська невинність", "Angelic Innocence"), emote: "😇" } },
          speaker: "klava",
          text: L(
            "Із-за мішків із борошном лунає брязкіт алюмінієвого ополоника: «Хто там шарудить біля солінь?! Якщо хоч один огірок зникне — чиясь лисина заблищить яскравіше за мій казан!»",
            "From beyond the flour sacks comes the clang of an aluminum ladle: \"Who's rustling near the brine jars?! If one gherkin goes missing, somebody's bald dome will shine brighter than my soup cauldron!\""
          )
        },
        {
          stage: { left: { char: "bolbochan", mood: L("Тихий сміх", "Stifled Chuckle") }, right: { char: "bubnov", mood: L("Віртуоз тиші", "Stealth Virtuoso"), emote: "🤫" } },
          speaker: "bubnov",
          text: L(
            "Семен завмирає навшпиньках, рум'яні щоки надуваються, мов у спійманого біля варення школяра. Щойно чоботи Клави гупають до мийної, він видихає й настромлює два крижані огірки на чисту скіпку.",
            "Semyon freezes on tiptoe, rosy cheeks puffing like a schoolboy caught by the jam cupboard. Once Klava's boots clomp toward the scullery vat, he exhales and spears two icy pickles on a clean wooden skewer."
          )
        },
        {
          text: L(
            "Перший укус вибухає на язиці терпким часниковим розсолом, наче осінній базар у довоєнному Києві. Навіть під ґратованими склепіннями шарашки цей кумедний рахівник уміє пронести п'ять хвилин живого людського щастя.",
            "The first bite bursts across my tongue with tart garlic brine like an autumn market in peacetime Kyiv. Even beneath barred monastery vaults, this merry abacus clerk knows how to smuggle five minutes of ordinary human joy."
          )
        },
        {
          music: "noir",
          stage: { left: { char: "bolbochan", mood: L("Насторожена увага", "Sharp Alertness") }, right: { char: "bubnov", mood: L("Серйозний шепіт", "Grave Whisper"), emote: "🦉" } },
          speaker: "bubnov",
          text: L(
            "Раптом веселий прищур зникає з обличчя Бубнова, і він незвично твердими пальцями прикриває дубову кришку. З-під солом'яної підкладки банки Семен дістає рожевий копіювальний бланк зі штампом складського обліку.",
            "Suddenly the playful squint vanishes from Bubnov's face, and he lowers the oak lid with unusually steady fingers. From beneath the jar's straw padding, he draws a pink carbon requisition slip bearing the supply registry seal."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "«На смішного товстуна з кісточками рахівниці начальство не зважає, Петре, — для них я як шафа в кутку. Але сьогодні після відбою я звіряв залишки шинопровідної міді й спіймав фантомне списання повз лабораторію».",
            "\"Bosses never mind a chubby fellow clicking abacus beads, Petro—to them I'm just corner furniture. Tonight after lights-out I reconciled busbar copper stock and caught a phantom write-off bypassing your laboratory.\""
          )
        },
        {
          text: L(
            "Підношу рожевий аркуш до тьмяної лампочки комори: три котушки емальованого мідного дроту виписано на міську пошту Зарічного. У графі одержувача замість прізвища інтенданта виведено дрібний шифр: **«Сова»**.",
            "I tilt the pink sheet toward the dim pantry bulb: three spools of high-grade enameled copper wire were routed to Zarechny's municipal post office. In the recipient box sits no surname—only a cramped cipher: **'Sova'**."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Холодний розрахунок", "Cold Calculation"),
          text: L(
            "«Наші генераторні контури задихаються без чистої міді, а хтось виводить дефіцитний дріт просто в місто. І головне — цей \"Сова\" має прямий доступ до гербової печатки нічної експедиції».",
            "\"Our oscillator coils are starving for pure copper while someone funnels scarce wire straight into town. Worse still, whoever signs as 'Sova' holds direct access to the night dispatch registry stamp.\""
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Семен притискає дерев'яну рахівницю до грудей: «Я двічі перевірив тару, перш ніж нести вам, Петре Миколайовичу! Балаганов може позичити огірок для голодних фізиків, але щура, який продає своїх, покривати не буде».",
            "Semyon presses his wooden abacus over his heart: \"I checked the tare column twice before coming straight to you, Petro Mykolaiovych! Balaganov may borrow a pickle for hungry physicists, yet he'll never shield a rat selling out his crew.\""
          )
        },
        {
          text: L(
            "У трапезному коридорі дзенькають ключі нічного чергового, що обходить двері складу. Я ховаю рожеву копірку в чохол логарифмічної лінійки, поки Семен безшумно защіпає «калібрувальний вольтметр».",
            "Down the refectory corridor jingle the keys of the night orderly making his lockup rounds. I slip the pink carbon voucher inside my slide-rule sleeve while Semyon silently latches his 'calibration voltmeter.'"
          )
        },
        {
          stage: { center: { char: "bubnov", mood: L("Тривожне очікування", "Hopeful Watchfulness"), emote: "🤝" } },
          speaker: "bubnov",
          text: L(
            "Поправивши круглі окуляри на переніссі, Бубнов уважно дивиться мені в очі, чекаючи вироку. Чи повірить старший інженер маленькому комірнику у великій і небезпечній грі?",
            "Adjusting the round spectacles on his nose, Bubnov watches my eyes carefully for a verdict. Will the chief engineer trust a small-time pantry jester inside a dangerous counterintelligence game?"
          )
        }
      ],
      choices: () => [
        {
          label: L("Цокнутися половинками огірка й тепло потиснути руку: «Дякую за пильність, Семене! Вистежимо цю \"Сову\" разом».", "Clink pickle halves together and clasp his hand warmly: \"Thank you for watching our backs, Semyon! We'll track this 'Sova' down together.\""),
          tag: L("Братня довіра й Доказ №1 («Сова»)", "Brotherhood & Mole Clue #1 ('Sova')"),
          effects: { moleClue: 1, rubles: 10, bimba: 5, suspicion: -4, dignity: 4 },
          next: "bubnov_ch_1_a"
        },
        {
          label: L("Суворо звузити очі: «Гляди мені, Бубнов: якщо \"Сова\" — твоя власна димова завіса, огірками не відкупишся».", "Narrow your eyes sternly: \"Watch yourself, Bubnov—if 'Sova' turns out to be your own smokescreen, pickles won't buy mercy.\""),
          tag: L("Сувора підозра й Доказ №1 («Сова»)", "Gruff Suspicion & Mole Clue #1 ('Sova')"),
          effects: { moleClue: 1, suspicion: 6, dignity: -2, rubles: -2 },
          next: "bubnov_ch_1_b"
        }
      ]
    },

    bubnov_ch_1_a: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 1: ТОСТ ПІД КАПУСНИМИ ДІЖКАМИ", "SEMYON 'BALAGANOV' • CH. 1: TOAST BEHIND CABBAGE BARRELS"),
      bg: "cafeteria",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "bolbochan", mood: L("Тепла усмішка", "Warm Grin") }, right: { char: "bubnov", mood: L("Сяє до маківки", "Beaming Ear to Ear"), emote: "🥒" } },
          speaker: "bolbochan",
          text: L(
            "Я цокаюся хрустким огірком об Семенів, мов кришталевим келихом, і називаю його головним хранителем нашого здорового глузду. Жоден грам лабораторної міді більше не вислизне повз наші чотири ока.",
            "I clink my crisp pickle spear against Semyon's like cut-crystal champagne flutes, dubbing him chief quartermaster of our sanity. Not another gram of laboratory copper will slip past our four watchful eyes."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Семен розцвітає аж до лисої маківки й спритно ховає мені в кишеню ватника ще один часниковий огірок у пергаменті — «на нічну пайку». Він клянеться перевіряти кожен кошик із копіркою в канцелярії.",
            "Semyon glows right up to his bald crown and deftly tucks an extra parchment-wrapped gherkin into my coat pocket for late-night soldering. He vows to inspect every carbon-paper wastebasket around the registry."
          )
        },
        {
          text: L(
            "Повертаючись до лабораторії з першою зачіпкою біля серця й солоним присмаком кропу на губах, я відчуваю, як крижаний коридор теплішає.",
            "Walking back toward the lab with Clue #1 tucked against my ribs and dill brine tingling on my lips, I feel the freezing stone corridor grow a degree warmer."
          )
        }
      ],
      next: "week_after_weekday"
    },

    bubnov_ch_1_b: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 1: ХОЛОДНА ПЕРЕВІРКА", "SEMYON 'BALAGANOV' • CH. 1: COLD VERIFICATION"),
      bg: "cafeteria",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "bolbochan", mood: L("Крижаний тон", "Icy Caution") }, right: { char: "bubnov", mood: L("Тиха образа", "Quiet Hurt"), emote: "😔" } },
          speaker: "bolbochan",
          text: L(
            "Я сухо ховаю рожеву накладну й попереджаю Семена, що обліковці з подвійною бухгалтерією завжди перші в списку підозрюваних. Якщо слід «Сови» виявиться підробкою, жодна комора його не прикриє.",
            "I pocket the pink voucher dryly and warn Semyon that clerks who juggle inventory are always the first suspects in a leak. If this 'Sova' lead proves a decoy, no pantry barrel will shield him."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Рум'яна веселість сходить зі щік Бубнова; він мовчки закриває дубовий футляр і з тихою гідністю схиляє голову. «Табірний бушлат усіх вчить недовіри, Петре Миколайовичу, але чесна рахівниця не бреше».",
            "The rosy cheer drains from Bubnov's cheeks; he quietly latches the oak box and bows his head with wounded dignity. \"A prison coat teaches everyone mistrust, Petro Mykolaiovych, yet an honest abacus never lies.\""
          )
        },
        {
          text: L(
            "Із першим доказом у кишені та гірким уколом совісті я дивлюся, як Семен самотньо несе свою нерозділену банку темним переходом.",
            "Left with Clue #1 in my pocket and an awkward sting of regret, I watch Semyon carry his unshared jar alone down the dark passageway."
          )
        }
      ],
      next: "week_after_weekday"
    },

    bubnov_ch_2: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 2: ПАКУНОК НА СВЕРДЛОВСЬК І КРИВА «Е»", "SEMYON 'BALAGANOV' • CH. 2: PARCEL TO SVERDLOVSK & THE CROOKED 'E'"),
      bg: "boiler",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "bubnov", mood: L("Ніжна зосередженість", "Gentle Focus"), emote: "🕯️" } },
          protagMood: L("Нічна тиша котельні", "Midnight Boiler Hush"),
          text: L(
            "Далеко за північ пара тихо сичить у цегляних ребрах Котла №2, поки закіптюжене віконце січе уральська крупа. За теплою живильною трубою на перевернутому ящику сидить Семен — без жодного жарту на обличчі.",
            "Long past midnight, steam hisses softly through the brick ribs of Boiler No. 2 while Ural sleet rattles the soot-darkened transom. Behind the warm feedwater pipe sits Semyon on an upturned crate—without a single joke on his face."
          )
        },
        {
          text: L(
            "Під бурштиновою переносною лампою його короткі пальці з хірургічною ніжністю загортають у крафтовий папір в'язані овечі рукавички й сушений липовий цвіт. Поруч акуратним стовпчиком складено тритижневу пайку білого рафінаду.",
            "Under an amber drop-lamp, his stubby fingers fold brown parcel paper with surgical tenderness around knitted sheep's-wool mittens and dried linden blossoms. Beside them sits a neat stack of three weeks' untouched white sugar cubes."
          )
        },
        {
          stage: { left: { char: "bolbochan", mood: L("Лагідне розуміння", "Quiet Understanding") }, right: { char: "bubnov", mood: L("Збентежена усмішка", "Shy Smile"), emote: "🧣" } },
          speaker: "bolbochan",
          text: L(
            "Ступивши по вугільному пилу, я тихо кажу, що тепер розумію, чому Семен цілий місяць пив гіркий морквяний окріп без цукру. Здригнувшись, він спершу затуляє шпагат ліктем, але, впізнавши мене, видихає.",
            "Stepping softly across the coal dust, I murmur that now I know why Semyon drank bitter unsweetened carrot tea all month. Startled, he shields the twine with his elbow before exhaling in relief at seeing me."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "«Надійці, сестричці моїй меншій, наступного четверга чотирнадцять виповниться у Свердловську, — тихо зізнається Бубнов. — Після евакуаційного ешелону легені в неї слабкі: щойно мороз на шибках — одразу кашляє».",
            "\"Little Nadya—my baby sister—turns fourteen next Thursday in Sverdlovsk,\" Bubnov confesses quietly. \"Ever since the winter evacuation train her lungs stayed frail; the moment frost hits the windowpane, the coughing starts.\""
          )
        },
        {
          music: "tender",
          speaker: "bubnov",
          text: L(
            "Без звичної бравади він зав'язує вузол: «Коли смішиш конвой у їдальні, Петре, легше випросити поштовий штамп на цивільну посилку. Нехай думають, що Балаганов блазень — аби Надійці було тепло».",
            "Without a trace of theatrical bravado, he pulls the twine taut: \"Making guards laugh in the canteen earns approval for my monthly civilian parcel stamp, Petro. Let everyone think Balaganov's a clown, so long as Nadya stays warm.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я опускаюся на коліно біля теплої решітки котла й мовчки притискаю пальцем перехрестя шпагату, щоб Семен туго затягнув бантик. За круглими рум'яними щоками цього «комірника» б'ється крицеве братнє серце.",
            "I kneel beside the warm iron grate and press my thumb squarely onto the crossed twine so Semyon can cinch the knot tight. Behind those round rosy clerk's cheeks beats a brother's heart forged of pure steel."
          )
        },
        {
          stage: { left: { char: "bolbochan", mood: L("Пильний слідчий", "Keen Investigator") }, right: { char: "bubnov", mood: L("Зіркий архіваріус", "Sharp-Eyed Archivist"), emote: "🔎" } },
          speaker: "bubnov",
          text: L(
            "Витерши сажу з носа, Семен раптом стишує голос до нашого детективного регістру й сягає під журнал обліку вугілля. Оформлюючи Надійчин пакунок через експедицію, він натрапив на другий слід нічного крота.",
            "Wiping coal soot from his nose, Semyon lowers his voice to our detective register and reaches beneath the fuel ledger. Registering Nadya's parcel at the mail desk uncovered a second trace of our nocturnal mole."
          )
        },
        {
          text: L(
            "На краю ящика біля відблисків топки лягають два вибракувані поштові корінці з кошика канцелярії. Обидва оформлені на вівторкову нічну відправку до абонентської скриньки №14 у Зарічному за підписом **«Сова»**.",
            "Beside the glowing firebox door he flattens two discarded postal dispatch slips salvaged from the registry wastebasket. Both authorize Tuesday-night deliveries to Post Box 14 in Zarechny under the cipher **'Sova'**."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "«Придивіться до кожної малої літери \"е\", Петре Миколайовичу!» — шепоче Семен, вказуючи вістрям столярного олівця. Кожна «е» підстрибує на пів міліметра вище рядка й має щербату верхню дужку.",
            "\"Look closely at every lowercase letter 'e', Petro Mykolaiovych!\" Semyon whispers, pointing with a sharpened carpenter's pencil. Every single 'e' jumps half a millimeter above the baseline with a nicked upper loop."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Інженерна дедукція", "Forensic Deduction"),
          text: L(
            "«Тільки одна друкарська машинка в усьому монастирі має таку криву перепаяну літеру \"е\" — трофейний німецький \"Континенталь\". А він стоїть під замком у спецчастині обліку після вечірньої перевірки!»",
            "\"Only one typewriter in the entire monastery prints that crooked resoldered Cyrillic 'e'—the captured German Continental portable. And that machine sits locked inside the Administrative Records annex after evening roll call!\""
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "«І ще деталь: фіолетова стрічка на цих бланках видається виключно черговим із нічним допуском до канцелярії! Коло підозрюваних звузилося з двох сотень душ до вузького штабного списку».",
            "\"Better yet, the purple ink ribbon on those slips goes exclusively to personnel holding night-registry clearance! Our suspect pool just shrank from two hundred inmates to a handful of trusted pass-holders.\""
          )
        },
        {
          text: L(
            "Котел №2 глибоко зітхає парою, кидаючи багряні смуги світла на Надійчину посилку з цукром і викривальні папірці «Сови». Ніжність і контррозвідка дивовижно сусідять на одному вугільному ящику.",
            "Boiler No. 2 sighs deeply with iron steam, throwing crimson bars of light across Nadya's sugar parcel and 'Sova''s incriminating slips. Tenderness and counterespionage sit side by side atop one coal-dusted crate."
          )
        },
        {
          stage: { center: { char: "bubnov", mood: L("Братня відвертість", "Brotherly Candor"), emote: "✉️" } },
          speaker: "bubnov",
          text: L(
            "Семен дбайливо пригортає пакунок до грудей і ніяково зиркає на мене, наче вибачається за свої родинні тривоги посеред нашого полювання.",
            "Semyon cradles his sister's parcel carefully against his chest, glancing up sheepishly as if apologizing for sharing family worries mid-hunt."
          )
        }
      ],
      choices: () => [
        {
          label: L("Тихо підсунути під шпагат два власні пакетики цукру: «Додай від наших інженерів, Семене — хай Надійка одужує».", "Slip two saved sugar packets of your own beneath the twine: \"Add these from the lab crew, Semyon—so Nadya heals warm and strong.\""),
          tag: L("Спільний пайок і Доказ №2 (Крива «е»)", "Shared Ration & Mole Clue #2 (Crooked 'e')"),
          effects: { moleClue: 1, dignity: 6, bimba: 4, suspicion: -4, rubles: 5 },
          next: "bubnov_ch_2_a"
        },
        {
          label: L("Суворо наказати негайно сховати посилку: «Патруль у котельні спалить і нашу зачіпку, і твою пошту, Бубнов».", "Order him gruffly to hide the parcel at once: \"A boiler patrol shakedown will burn both our lead and your mail stamp, Bubnov.\""),
          tag: L("Залізна конспірація й Доказ №2 (Крива «е»)", "Strict OpSec & Mole Clue #2 (Crooked 'e')"),
          effects: { moleClue: 1, suspicion: 4, dignity: -2, bimba: 3 },
          next: "bubnov_ch_2_b"
        }
      ]
    },

    bubnov_ch_2_a: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 2: СОЛОДКИЙ ЧАЙ ДЛЯ СВЕРДЛОВСЬКА", "SEMYON 'BALAGANOV' • CH. 2: SWEET TEA FOR SVERDLOVSK"),
      bg: "boiler",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "bolbochan", mood: L("Братнє тепло", "Fraternal Warmth") }, right: { char: "bubnov", mood: L("Сльози за окулярами", "Misty Spectacles"), emote: "💛" } },
          speaker: "bolbochan",
          text: L(
            "Я дістаю з внутрішньої кишені два збережені пакунки рафінаду й жменьку сушеної малини, обережно підкладаючи їх під шпагат. Кажу Семенові, що розрахунки йдуть точніше, коли молодші сестри п'ють гарячий солодкий чай.",
            "I pull two saved lump-sugar packets and dried raspberries from my inner pocket, tucking them gently beneath Nadya's twine. Equations balance cleaner, I tell Semyon, when little sisters in Sverdlovsk drink hot sweet tea."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Семен швидко кліпає за круглими скельцями, бурмоче щось про їдкий вугільний дим і несподівано міцно стискає моє передпліччя. Із другим доказом у кишені цей щербатий «Континенталь» уже не сховає «Сову».",
            "Semyon blinks rapidly behind his round lenses, blames stinging coal smoke, and grips my forearm with startling strength. With Clue #2 secured, that nicked Continental typewriter won't shield 'Sova' much longer."
          )
        },
        {
          text: L(
            "Поки Котел №2 муркоче залізну колискову, двоє людей у номерних бушлатах розділяють тиху усмішку, дорожчу за будь-які московські ордени.",
            "While Boiler No. 2 purrs an iron lullaby, two men in numbered jackets share a quiet smile worth more than any Moscow medal."
          )
        }
      ],
      next: "week_after_weekday"
    },

    bubnov_ch_2_b: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 2: БЕЗ ПРАВА НА СЕНТИМЕНТИ", "SEMYON 'BALAGANOV' • CH. 2: NO ROOM FOR SENTIMENT"),
      bg: "boiler",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "bolbochan", mood: L("Суворий прагматизм", "Stern Pragmatism") }, right: { char: "bubnov", mood: L("Покірна тиша", "Subdued Nod"), emote: "📦" } },
          speaker: "bolbochan",
          text: L(
            "Я ховаю друковані корінці під підкладку й різко нагадую Семену, що нічні посиденьки в котельні кличуть позаплановий обшук. Один необережний сентимент поховає і розслідування, і Надійчині рукавички.",
            "I tuck the typed slips into my coat lining and warn Semyon briskly that lingering in boiler alcoves invites a surprise shakedown. One careless sentimental moment could sink both our mole hunt and Nadya's mittens."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Семен ледь помітно здригається й ховає крафтовий згорток під ватник, наче птах, що прикриває пташеня від граду. Він мовчки киває: «Ви праві, Петре Миколайовичу, дисципліна доведе листа додому».",
            "Semyon flinches slightly, buttoning the brown-paper bundle inside his quilted jacket like a bird shielding its fledgling from hail. He nods without argument: \"You're right, Petro Mykolaiovych—discipline gets letters home.\""
          )
        },
        {
          text: L(
            "Другий доказ надійно лежить біля моїх ребер, але вигляд тих дитячих рукавичок важким каменем осідає на душі дорогою до барака.",
            "Clue #2 rests safely against my ribs, yet the sight of those small wool mittens lingers heavily in my chest all the way back to barracks."
          )
        }
      ],
      next: "week_after_weekday"
    },

    bubnov_ch_3: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 3: КАРТОПЛЯНИЙ ФЕЄРВЕРК У ДЕПО", "SEMYON 'BALAGANOV' • CH. 3: POTATO AVALANCHE AT THE TRAM DEPOT"),
      bg: "town",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "taras", mood: L("Морозна варта", "Frosty Escort"), emote: "❄️" }, right: { char: "bubnov", mood: L("Артистичний азарт", "Theatrical Spark"), emote: "🥔" } },
          protagMood: L("Виїзд за припасами", "Town Supply Run"),
          text: L(
            "Під засніженими ліхтарями Зарічного старшина Тарас Чумак зупиняє господарські сани біля міського вантажного двору по мастило й брукву. Семен дріботить поруч зі мною, перекинувши дерев'яну рахівницю через плече, мов гусарський патронташ.",
            "Beneath snow-haloed streetlamps in Zarechny, Starshina Taras Chumak halts the monastery supply sleigh outside the municipal freight yard for grease tins and turnips. Semyon trots beside me with his wooden abacus slung across his chest like a hussar's bandolier."
          )
        },
        {
          speaker: "taras",
          text: L(
            "Тарас оббиває сніг із валянок і бурчить, що маємо десять хвилин на підпис накладних, доки мороз не прихопив коневі вуса. Він рушає до будки вагаря погріти кисет біля пічки, лишивши нас біля перону.",
            "Taras stamps snow off his felt valenki and mutters that we have ten minutes to sign the manifests before frost stiffens the horse's whiskers. He heads toward the weighbridge stove to warm his tobacco pouch, leaving us by the platform."
          )
        },
        {
          stage: { left: { char: "bolbochan", mood: L("Швидка оцінка", "Tactical Scan") }, right: { char: "bubnov", mood: L("Одеський примруж", "Scamp's Twinkle"), emote: "😉" } },
          speaker: "bubnov",
          text: L(
            "Семен штовхає мене ліктем із бешкетним вогником Ільфа й Петрова в очах і киває на засклений павільйон біля трамвайної колії. Саме там висить графік нічної спецпошти, що обслуговує скриньку №14.",
            "Semyon nudges my elbow with an Ilf-and-Petrov twinkle in his eye and nods toward the glazed freight shed beside the tram tracks. Inside hangs the special night-dispatch ledger serving Post Box 14."
          )
        },
        {
          bg: "tram",
          text: L(
            "Червоний вантажний трамвай Зарічного пролітає повз нас у снопі синіх іскор з-під дуги, коли ми заходимо під дощатий навіс багажної. За високим бар'єром сонний міський експедитор стереже розгорнуту шкіряну книгу «Нічний експрес».",
            "A red Zarechny freight tram clangs past in a shower of blue pantograph sparks as we step inside the timber baggage shed. Behind a high counter, a drowsy municipal dispatch clerk guards an open leather ledger stamped 'Night Express.'"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Семене, в'язень у номерному бушлаті не може просто перехилитися через прилавок — черговий за секунду зніме слухавку комендатури. Нам потрібно тридцять чистих секунд біля тієї книги без свідків».",
            "\"Semyon, a man in a numbered coat can't simply lean across that counter—the clerk would crank the garrison phone within a second. We need thirty clean, unwatched seconds beside that ledger.\""
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "«Фізична комедія, Петре Миколайовичу, — це недооцінений розділ прикладної механіки!» — сяє Бубнов, збиваючи шапку-вушанку набакир. Зваливши на круглий бік слабко зав'язаний лантух мерзлої картоплі, він героїчно чимчикує до віконця.",
            "\"Physical comedy, Petro Mykolaiovych, is an underrated branch of applied mechanics!\" Bubnov beams, tilting his earflap cap at a rakish angle. Hoisting a loosely knotted sack of frozen potatoes onto his round hip, he waddles heroically toward the wicket."
          )
        },
        {
          stage: { center: { char: "bubnov", mood: L("Оперне падіння!", "Operatic Tumble!"), emote: "🎪" } },
          text: L(
            "Рівно перед конторкою Семен видає оперний зойк, віртуозно чіпляється підбором і на льоту смикає мотузку мішка! Чотири десятки кам'яних уральських картоплин гуркочуть по дошках підлоги, мов гарматні ядра в кегельбані.",
            "Right before the clerk's desk Semyon lets out an operatic gasp, hooks his own bootheel artfully, and yanks the draw-cord mid-stumble! Four dozen rock-hard Ural potatoes thunder across the floorboards like cannonballs down a bowling alley."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Голосячи про порятунок державного коренеплоду, Семен падає навкарачки й виманює ошелешеного експедитора з-за перегородки ловити бульбу під трамвайною лавою. Повзучи, він ще й непомітно підсовує мені під прилавок порожній ящик.",
            "Wailing about rescuing state root vegetables, Semyon drops on all fours and lures the bewildered clerk out from behind the rail to chase tubers under a bench. Mid-crawl, he subtly kicks a wooden crate against the counter for me."
          )
        },
        {
          music: "mystery",
          stage: { center: { char: "bolbochan", mood: L("Стрімкий перегляд", "Lightning Scan"), emote: "🦉" } },
          protagMood: L("Холодна пам'ять", "Photographic Focus"),
          text: L(
            "Скориставшись тридцятисекундним вікном, я перехиляюся над порожньою стійкою й пробігаю очима фіолетову графу «Спецбагаж». Ось воно: шифр **«Сова»** — передача пакетів щовівторка о 23:45 через задній інструментальний ящик вантажного трамвая №4!",
            "Seizing the thirty-second opening, I lean across the deserted counter and scan the purple-stamped 'Special Baggage' column. There it sits in ink: cipher **'Sova'**—pouch pickup every Tuesday at 23:45 inside Freight Tram No. 4's rear toolbox!"
          )
        },
        {
          stage: { left: { char: "bolbochan", mood: L("Стримане захоплення", "Impressed Nod") }, right: { char: "bubnov", mood: L("Фотографічна пам'ять", "Ledger Memory"), emote: "🧠" } },
          text: L(
            "Збираючи картоплю зі швидкістю кулемета, Семен на дві миті виринає біля конторки й беззвучно карбує губами кожну цифру маршруту у свою бухгалтерську пам'ять. Коли експедитор розгинається, у мішку акуратно зав'язано всю картоплю — ще й дві нічийні ріпи зверху.",
            "Scooping potatoes at machine-gun speed, Semyon pops above the counter rail for two heartbeats and mouths every route digit into his accountant's memory. By the time the clerk straightens up, every potato—plus two stray turnips—sits neatly re-knotted in burlap."
          )
        },
        {
          stage: { left: { char: "taras", mood: L("Підозрілий прищур", "Wary Squint"), emote: "🤨" }, right: { char: "bubnov", mood: L("Браве рапортування", "Jaunty Salute"), emote: "🫡" } },
          speaker: "taras",
          text: L(
            "На порозі з'являється старшина Тарас, здивовано оглядаючи забруднені крейдою коліна й розпашілі щоки комірника. Семен бадьоро козиряє: мовляв, гравітація Зарічного випробувала радянську мішковину, але зазнала повної поразки.",
            "Starshina Taras steps into the doorway, eyeing the supply clerk's chalk-dusted knees and flushed cheeks. Semyon salutes briskly, declaring that Zarechny gravity briefly tested Soviet burlap and suffered total defeat."
          )
        },
        {
          bg: "town",
          stage: { left: { char: "bolbochan", mood: L("Пазл склався", "Puzzle Complete") }, right: { char: "bubnov", mood: L("Шепіт переможця", "Triumphant Whisper"), emote: "🗝️" } },
          speaker: "bubnov",
          text: L(
            "Уже біля саней Семен пошепки без жодної запинки повторює весь розклад тайника: вівторок, 23:45, трамвай №4, вузлова станція. Усі три елементи загадки агента **«Сова»** нарешті замкнулися в єдиний капкан.",
            "Out beside the sleigh Semyon whispers back the entire dead-drop schedule without missing a beat: Tuesday, 23:45, Tram No. 4, regional rail junction. All three pieces of the Agent **'Sova'** puzzle have finally locked into a trap."
          )
        },
        {
          stage: { center: { char: "bubnov", mood: L("Чекає рецензії", "Awaiting Review"), emote: "🎭" } },
          speaker: "bubnov",
          text: L(
            "Обтрушуючи картопляний пил із ватяних колін у хмарці морозної пари, наш самодіяльний актор захекано усміхається й чекає моєї оцінки прем'єри.",
            "Brushing potato dust from his quilted knees in a puff of frosty breath, our amateur stage star grins breathlessly, awaiting my review of his premiere."
          )
        }
      ],
      choices: () => [
        {
          label: L("Тихо поаплодувати рукавицями: «Браво, маестро Балаганов! Із цим розкладом \"Сова\" вже в наших руках».", "Applaud softly in your mittens: \"Bravo, Maestro Balaganov! With this Tuesday timetable, 'Sova' is practically caught.\""),
          tag: L("Тріумф дуету й Доказ №3 (Тайник 23:45)", "Duet Triumph & Mole Clue #3 (23:45 Drop)"),
          effects: { moleClue: 1, bimba: 5, rubles: 12, suspicion: -5, dignity: 5 },
          next: "bubnov_ch_3_a"
        },
        {
          label: L("Похмуро осмикнути його біля саней: «Графік ми взяли, але ще один такий цирк перед міськими — і нас обох закують».", "Check him grimly by the sleigh: \"We got the schedule, Bubnov, but one more circus stunt in town will put us both in irons.\""),
          tag: L("Холодна догана й Доказ №3 (Тайник 23:45)", "Stern Rebuke & Mole Clue #3 (23:45 Drop)"),
          effects: { moleClue: 1, suspicion: 4, dignity: -1, bimba: 3 },
          next: "bubnov_ch_3_b"
        }
      ]
    },

    bubnov_ch_3_a: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 3: ЗАСЛУЖЕНИЙ АРТИСТ ЕКСПЕДИЦІЇ", "SEMYON 'BALAGANOV' • CH. 3: HONORED ARTIST OF FREIGHT DISPATCH"),
      bg: "town",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "bolbochan", mood: L("Щирий сміх", "Genuine Laughter") }, right: { char: "bubnov", mood: L("Уклін віртуоза", "Virtuoso Bow"), emote: "🎩" } },
          speaker: "bolbochan",
          text: L(
            "Я тихо плескаю вовняними рукавицями й шепочу, що за такий етюд із картоплею Київський театр Франка дав би йому контрамарку в перший ряд. Третій доказ у нас, і тепер вівторкова ніч працюватиме проти крота.",
            "I clap my wool mittens together softly and whisper that Kyiv's Franko Theater would grant front-row season tickets for that potato étude. Clue #3 is ours, and next Tuesday midnight belongs to us."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Семен театрально вклоняється біля полозів саней і простягає мені теплу печену картоплину, яку встиг виміняти у вагаря за жарт. Гаряча шкірка зігріває змерзлі долоні дорогою назад до монастирської брами.",
            "Semyon takes a sweeping theatrical bow beside the sleigh runners and slips me a piping-hot baked potato traded from the weighman for a joke. Its charred skin warms our numb palms all the way back to the monastery gate."
          )
        },
        {
          text: L(
            "Сани скриплять по срібному снігу Зарічного, а петля навколо таємничого агента «Сова» затягується до останнього вузла.",
            "The sleigh runners sing across Zarechny's silver snow as our net around the mysterious Agent 'Sova' draws taut to the final knot."
          )
        }
      ],
      next: "week_after_weekday"
    },

    bubnov_ch_3_b: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 3: РИЗИК НА ТОНКОМУ ЛЬОДУ", "SEMYON 'BALAGANOV' • CH. 3: GAMBLE ON THIN ICE"),
      bg: "town",
      music: "mystery",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "bolbochan", mood: L("Суворий шепіт", "Grim Whisper") }, right: { char: "bubnov", mood: L("Стримана згода", "Chastened Nod"), emote: "❄️" } },
          speaker: "bolbochan",
          text: L(
            "Притиснувши плечем борт саней, я холодно нагадую Семену, що міський експедитор міг викликати патруль за псування казенного вантажу. На фініші розслідування один зайвий фарс коштуватиме нам голови.",
            "Bracing a shoulder against the sleigh rail, I remind Semyon coldly that the depot clerk could have summoned a garrison patrol over spilled state rations. This close to unmasking 'Sova,' one extra farce could cost our necks."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Семен витирає спітніле чоло рукавом, ховає усмішку й поправляє вушанку: «Вибачте, Петре Миколайовичу, імпровізував із того, що було під рукою. Зате вівторок о 23:45 тепер записаний у нас залізно».",
            "Semyon wipes his brow on his sleeve, tucks his grin away, and straightens his earflaps: \"Forgive me, Petro Mykolaiovych—I improvised with what was at hand. Still, Tuesday at 23:45 is carved into memory like iron.\""
          )
        },
        {
          text: L(
            "Ми мовчки повертаємося крізь колючу хуртовину до воріт шарашки, несучи в голові повне досьє на нічні маршрути «Сови».",
            "We ride back silently through blowing snow toward the sharashka gates, carrying the complete dispatch dossier on 'Sova''s midnight drops."
          )
        }
      ],
      next: "week_after_weekday"
    },

    bubnov_ch_4: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 4: ВІРТУОЗНА ФУГА НА РАХІВНИЦІ", "SEMYON 'BALAGANOV' • CH. 4: VIRTUOSO FUGUE FOR WOODEN ABACUS"),
      bg: "barracks",
      item: "kovbasa",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "krutov", mood: L("Ревізорська суворість", "Auditor's Severity"), emote: "📋" }, right: { char: "bubnov", mood: L("Скромний уклін", "Polite Deference"), emote: "🧮" } },
          protagMood: L("Крижаний барак", "Freezing Barracks"),
          text: L(
            "Іній вкриває внутрішні шибки барака, коли академік Крутов заходить разом із сухорлявим інтендантом-ревізором із Москви різати «непродуктивні зимові ліміти». Під конфіскацію потрапляють три дорогоцінні мішки донбаського антрациту біля нашої буржуйки.",
            "Frost feathers the inner panes of our barracks when Academician Krutov marches in beside a pinch-faced Moscow quartermaster auditor to slash 'unproductive winter reserves.' Targeted for confiscation sit three precious sacks of gleaming Donbas anthracite beside our iron stove."
          )
        },
        {
          speaker: "krutov",
          text: L(
            "Крутов ляскає шкіряними рукавичками й оголошує режим суворої економії: кожен понаднормовий кілограм палива та харчової тари має негайно повернутися на офіцерський склад. На холодних нарах креслярі глибше ховають посинілі пальці під тонкі ковдри.",
            "Krutov slaps his leather gloves together and proclaims strict austerity: every unallocated kilogram of fuel and ration tare must transfer immediately to the officers' depot. Along the icy bunks, shivering draftsmen tuck numb fingers deeper beneath thin blankets."
          )
        },
        {
          stage: { left: { char: "taras", mood: L("Похмуре мовчання", "Grim Restraint"), emote: "🥶" }, right: { char: "krutov", mood: L("Бюрократичний натиск", "Bureaucratic Chill") } },
          speaker: "taras",
          text: L(
            "Навіть старшина Тарас Чумак похмуро хмуриться біля одвірка: його вартовий взвод 312-го полку гріється від спільного димаря після сорокаградусних змін на вежах. Але перечити московському мандату з гербовою печаткою не може навіть фронтовик.",
            "Even Starshina Taras Chumak glowers grimly by the doorpost; his 312th Regiment sentries share the outer guardroom flue after forty-below watchtower shifts. Yet not even a Stalingrad veteran can openly defy a stamped Moscow audit order."
          )
        },
        {
          stage: { center: { char: "bubnov", mood: L("Натхненний маестро", "Inspired Maestro"), emote: "🎻" } },
          speaker: "bubnov",
          text: L(
            "І тут уперед виступає Семен «Балаганов» Бубнов, притиснувши стареньку вишневу рахівницю під підборіддям, наче скрипку Страдіварі. Найшанобливішим тоном він просить дозволу врятувати високу комісію від «прикрої похибки вологості тари за циркуляром №44-Б».",
            "Then forward steps Semyon 'Balaganov' Bubnov, cradling his worn cherry-wood abacus beneath his chin like a Stradivarius violin. In velvety deference, he begs leave to rescue the illustrious commission from an 'embarrassing tare-moisture discrepancy under Circular 44-B.'"
          )
        },
        {
          text: L(
            "Перш ніж московський ревізор встигає моргнути, короткі пальці Семена перетворюються на вихор: *клац-клац-шшх!* — кісточки літають по дротах швидше за телеграфний ключ у грозу. Повітря наповнюється каскадами коефіцієнтів намерзання мішковини, шлакового баласту й усушки антрацитового пилу.",
            "Before the Moscow auditor can blink, Semyon's stubby fingers blur across the brass wires—*clack-clack-shhhk!*—snapping beads faster than a telegraph key in a thunderstorm. Cascades of burlap frost-absorption ratios, slag-ballast offsets, and coal-dust shrinkage pour forth like liturgical Latin."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Щоразу, коли інспектор намагається додати два стовпчики на папері, Семен миттєво ділить їх на уральський барометричний тиск і переносить три фантомні поправки тари! Виходить, що вивезення цих трьох мішків створить у звіті самого Крутова... від'ємну недостачу казенного вугілля!",
            "Every time the inspector tries adding two columns on paper, Semyon instantly divides by Ural barometric humidity and carries three phantom tare corrections! Moving those three coal sacks, he proves triumphantly, would register a negative net deficit on Krutov's own quarterly balance!"
          )
        },
        {
          stage: { left: { char: "bolbochan", mood: L("Кам'яна серйозність", "Deadpan Gravity") }, right: { char: "bubnov", mood: L("Шалений темп", "Dazzling Tempo"), emote: "⚡" } },
          speaker: "bolbochan",
          text: L(
            "Я вступаю з абсолютно серйозним обличчям і клацаю бігунком логарифмічної лінійки, підтверджуючи Семенову термодинамічну поправку до третього знака після коми. Дивитися, як наш круглий комірник переграє московську ревізію чистим ритмом рахівниці, — справжня симфонія.",
            "I step in completely deadpan with my slide rule, gravely confirming Semyon's thermodynamic moisture correction to the third decimal place. Watching our round pantry clerk out-duel Moscow officialdom through sheer rhythmic velocity is pure symphony."
          )
        },
        {
          stage: { left: { char: "krutov", mood: L("Головний біль", "Splitting Headache"), emote: "😵" }, right: { char: "bubnov", mood: L("Фінальний акорд", "Final Chord"), emote: "✨" } },
          speaker: "krutov",
          text: L(
            "Потираючи скроні від гіпнотичного тріскоту кісточок, Крутов роздратовано махає рукою й підписує Семенів «акт нульового залишку тари», аби тільки цифри перестали літати. За хвилину спантеличений інтендант відступає геть на подвір'я.",
            "Rubbing his temples against the hypnotic hurricane of clicking beads, Krutov waves an exasperated hand and signs Semyon's 'zero-surplus tare reconciliation' just to stop the flying numbers. Within sixty seconds, the dazed auditor retreats out into the snow."
          )
        },
        {
          music: "bukovyna_hearth",
          item: "kovbasa",
          stage: { left: { char: "taras", mood: L("Щирий подив", "Stunned Awe"), emote: "🍖" }, right: { char: "bubnov", mood: L("Тріумфальний фокусник", "Triumphant Magician"), emote: "🧄" } },
          speaker: "bubnov",
          text: L(
            "Щойно засув за ними клацає, Семен видихає, піднімає подвійне дно «порожнього тарного ящика» й урочисто витягує духмяне кільце домашньої копченої ковбаси з часником! Він урятував не лише три мішки антрациту, а й виміняний у возія гостинець просто під носом ревізора.",
            "The instant the outer bolt clicks shut, Semyon exhales, flips open the false bottom of the 'empty tare crate,' and lifts out a fragrant ring of home-smoked garlic kovbasa! Not only did all three anthracite sacks stay—he saved the teamster's barter parcel right under the auditor's nose."
          )
        },
        {
          speaker: "taras",
          text: L(
            "Старшина Тарас переводить погляд із чорного лискучого вугілля на копчене кільце ковбаси й так гупає широкою долонею Семена по плечу, що рахівниця відгукується акордом: «Ну, бухгалтере... під Сталінградом за таку оборону обозу медаль давали!»",
            "Starshina Taras looks from the gleaming black coal sacks to the smoked kovbasa ring, then claps a massive palm onto Semyon's shoulder hard enough to make the abacus chime: \"By God, clerk... at Stalingrad men earned medals holding supply lines against smaller odds!\""
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Червоніючи від тихого щастя, Семен складаним ножиком нарізає соковиті кружальця часникової ковбаси на житні окрайці — порівну для змерзлого барака в'язнів і для вартових хлопців 312-го полку. Антрацит сиплеться в чавунне черево пічки, спалахуючи золотим жаром.",
            "Blushing crimson with quiet happiness, Semyon slices glistening rounds of garlic kovbasa onto rye crusts with his pocketknife—half for the prisoners' freezing bunks, half for the frostbitten lads of the 312th guard post. Anthracite tumbles into the stove belly, roaring into golden heat."
          )
        },
        {
          text: L(
            "Коли теплий димок копченого м'яса, чорного хліба й розжареного вугілля огортає дерев'яний барак, невидима межа між номерними ватниками та солдатськими шинелями тане хоча б на один зимовий вечір.",
            "As the hearth-warm fragrance of smoked garlic sausage, dark rye, and glowing coal fills the timber barracks, the invisible boundary between numbered jackets and worn sentry greatcoats melts away for one winter night."
          )
        },
        {
          stage: { center: { char: "bubnov", mood: L("Скромне щастя", "Humble Joy"), emote: "🥖" } },
          speaker: "bubnov",
          text: L(
            "Витерши лезо ножика об чистий пергамент, наш лисий Паганіні бухгалтерії з лагідною усмішкою простягає мені центральну скибку ковбаси на теплому хлібі.",
            "Wiping his blade clean on parchment, our bald Paganini of double-entry bookkeeping offers me the center cut of kovbasa on warm bread with a gentle grin."
          )
        }
      ],
      choices: () => [
        {
          label: L("Підняти скибку з ковбасою за «Паганіні рахівниці» й посадити Семена й Тараса на найтеплішу лаву біля пічки!", "Raise your kovbasa slice in toast to our 'Abacus Paganini' and seat Semyon and Taras right beside the glowing stove!"),
          tag: L("Братнє вогнище барака", "Barracks Hearth Brotherhood"),
          effects: { rubles: 15, bimba: 6, dignity: 6, suspicion: -5 },
          next: "bubnov_ch_4_a"
        },
        {
          label: L("Мовчки взяти хліб і пробурчати, що його авантюра з подвійним дном ледь не довела тебе до сивини перед Крутовим.", "Accept the bread quietly while grumbling that his false-bottom crate gamble nearly gave you gray hair in front of Krutov."),
          tag: L("Буркотлива вдячність", "Gruff Gratitude"),
          effects: { bimba: 3, rubles: 6, suspicion: 2, dignity: 2 },
          next: "bubnov_ch_4_b"
        }
      ]
    },

    bubnov_ch_4_a: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 4: ТЕПЛО ОДНОГО ВОГНИЩА", "SEMYON 'BALAGANOV' • CH. 4: WARMTH OF ONE HEARTH"),
      bg: "barracks",
      music: "bukovyna_hearth",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "taras", mood: L("Фронтова повага", "Veteran's Respect") }, right: { char: "bubnov", mood: L("Розчулений маестро", "Touched Maestro"), emote: "🔥" } },
          speaker: "bolbochan",
          text: L(
            "Я піднімаю житню скибку з духмяною ковбасою за нашого віртуоза, який однією вишневою рахівницею переміг московську зиму й казенну черствість. Барак відповідає тихим, але дружним схвальним гулом.",
            "I raise my rye crust crowned with garlic kovbasa to the virtuoso who defeated Moscow frost and bureaucratic callousness with one cherry-wood abacus. Down the bunks answers a low, unanimous murmur of gratitude."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Семен сідає між мною й Тарасом біля червоної дверці буржуйки, гріючи долоні, і вперше не ховається за кумедними примовками. «Поки ми ділимо хліб і вугілля навпіл, Петре Миколайовичу, жодна зона нас не зламає».",
            "Semyon squeezes onto the bench between Taras and me beside the cherry-red stove door, warming his palms without hiding behind clownish patter. \"So long as we split our bread and coal fairly, Petro Mykolaiovych, no barbed-wire zone can break us.\""
          )
        },
        {
          text: L(
            "Тієї ночі ніхто в бараці не кашляє від холоду, а димар співає над снігами Зарічного тиху домашню пісню.",
            "Nobody in the barracks coughs from cold that night as the stovepipe hums a quiet song of home above Zarechny's snows."
          )
        }
      ],
      next: "week_after_weekday"
    },

    bubnov_ch_4_b: {
      chapter: () => L("СЕМЕН «БАЛАГАНОВ» • РОЗДІЛ 4: НЕРВИ СТАРШОГО ІНЖЕНЕРА", "SEMYON 'BALAGANOV' • CH. 4: CHIEF ENGINEER'S NERVES"),
      bg: "barracks",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "bolbochan", mood: L("Суворе бурчання", "Wry Grumble") }, right: { char: "bubnov", mood: L("Винувата усмішка", "Sheepish Grin"), emote: "😅" } },
          speaker: "bolbochan",
          text: L(
            "Відкусивши духмяну ковбасу, я бурчу Семену на вухо, що коли б ревізор зазирнув під подвійне дно ящика, ми б зараз рахували білих ведмедів на Колимі. Авантюризм у бухгалтерії шкідливий для серця фізиків.",
            "Biting into the smoky sausage, I grumble into Semyon's ear that had the auditor lifted that false crate bottom, we'd be counting polar bears in Kolyma right now. Bookkeeping brinkmanship is rough on a physicist's heart."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Семен винувато розводить руками, але його очі сміються у відблисках розпеченої буржуйки: «Не гнівайтеся, Петре Миколайовичу — ревізори дивляться тільки в папери, а не людям під ноги! Головне, що хлопці сьогодні сплять у теплі».",
            "Semyon spreads his hands sheepishly, though his eyes dance in the glow of the roaring stove: \"Don't stay cross, Petro Mykolaiovych—inspectors only ever look at ledger columns, never beneath their boots! What matters is the lads sleep warm tonight.\""
          )
        },
        {
          text: L(
            "Навіть бурчачи для порядку, я не можу стримати легкої усмішки, коли антрацит весело тріщить у печі до самого світанку.",
            "Even while grumbling for discipline's sake, I can't suppress a small smile as the rescued anthracite crackles cheerfully until dawn."
          )
        }
      ],
      next: "week_after_weekday"
    },

    cat_shift_1: {
      chapter: () => L("ТОВАРИШ ШРЕДІНГЕР • ЗМІНА 1: КОТЯЧА ЄМНІСТЬ І ЛІВЕРНА КОВБАСА", "COMRADE SCHRÖDINGER • SHIFT 1: FELINE CAPACITANCE & LIVERWURST"),
      bg: "lab",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "cat", mood: L("Величний інспектор", "Regal Inspector"), emote: "🐾" } },
          protagMood: L("Капризний осцилограф", "Jittery Oscilloscope"),
          text: L(
            "Тиратрони Секції №2 ниють від упертого паразитного фону, а зелений промінь осцилографа тремтить, мов оголений нерв. Раптом пухкий рудий кіт у крихітному червоно-чорному вишитому шарфику граційно стрибає на теплу сталеву решітку кожуха.",
            "Bank No. 2's thyratron tubes whine with stubborn parasitic hum while our oscilloscope trace jitters like an exposed nerve. Suddenly a plump orange tabby wearing a tiny red-and-black embroidered scarf leaps gracefully atop the warm steel louver."
          )
        },
        {
          stage: { left: { char: "bolbochan", mood: L("Науковий подив", "Scientific Wonder") }, right: { char: "cat", mood: L("П'ятдесят герц муркотіння", "Fifty-Hertz Purr"), emote: "⚡" } },
          speaker: "bolbochan",
          text: L(
            "Не встигаю я потягтися по ізоляційну штангу, як товариш Шредінгер підгортає всі чотири лапки під смугасте черевце просто над контуром зв'язку. Стається диво: сім кілограмів теплої котячої ємності гасять наводку до ідеальної синусоїди!",
            "Before I can reach for an insulated rod, Comrade Schrödinger tucks all four paws beneath his striped belly squarely above the coupling grid. Miraculously, seven kilograms of purring feline capacitance dampens stray resonance into a flawless sine wave!"
          )
        },
        {
          speaker: "cat",
          text: L(
            "Товариш Шредінгер повільно мружить бурштинові очі на екран трубки й видає оксамитове баритонове «мрр-няв» рівно на п'ятдесяти герцах. Лаборанти пошепки сходяться на думці, що кіт має вищий ступінь із радіофізики, ніж половина наркомату.",
            "Comrade Schrödinger blinks slow amber eyes at the cathode screen and emits a velvety baritone purr tuned precisely to fifty hertz. Around the bench, technicians whisper that our monastery tabby holds a higher physics doctorate than half of Moscow's ministry."
          )
        },
        {
          stage: { left: { char: "krutov", mood: L("Пихата ревізія", "Pompous Inspection"), emote: "💼" }, right: { char: "cat", mood: L("Нюховий радар", "Olfactory Radar"), emote: "👃" } },
          speaker: "krutov",
          text: L(
            "Важкі двері нави розчиняються, і академік Крутов у супроводі майора Валерії входить перевірити денні журнали калібровки. Поставивши лискучий шкіряний портфель на край столу, Крутов залишає під клапаном вощений папірець із дефіцитним московським бутербродом із ліверною ковбасою.",
            "The heavy nave doors swing wide as Academician Krutov strides in beside Major Valeria to inspect afternoon calibration logs. Setting his polished briefcase on a side table, Krutov leaves a wax-paper wrap of private Moscow liverwurst peeking beneath the flap."
          )
        },
        {
          speaker: "krutov",
          text: L(
            "Тицяючи пещеним пальцем у Секцію №2, Крутов суворо вимагає пояснити, чому стороння пухнаста біомаса займає високовольтний державний стенд. Товариш Шредінгер царствено позіхає, але одне руде вухо вже повертається на запах копченої печінки.",
            "Pointing a manicured finger toward Bank No. 2, Krutov demands to know why unauthorized furry biomass occupies high-voltage state apparatus. Comrade Schrödinger yawns royally, though one ginger ear swivels instantly toward the aroma of smoked liver sausage."
          )
        },
        {
          text: L(
            "Доки Крутов повертається читати мені нотацію про стерильну дисципліну, руда оксамитова лапа безшумно витягується зі стенда, мов гачок пантери. Одним хірургічним рухом Шредінгер підчіплює бутерброд із портфеля й миттєво щезає за головним трансформатором!",
            "While Krutov turns to lecture me on sterile laboratory discipline, a velvet orange paw extends silently off the rack like a panther's hook. With surgical grace, Schrödinger snags the liverwurst sandwich from the briefcase and vanishes behind the main transformer!"
          )
        },
        {
          stage: { left: { char: "krutov", mood: L("Багряне обурення", "Crimson Outrage"), emote: "🥪" }, right: { char: "valeria", mood: L("Героїчно стримує сміх", "Heroically Stifling Laughter"), emote: "🤭" } },
          speaker: "krutov",
          text: L(
            "Побачивши лише порожній вощений папірець і самотню крихту на замку портфеля, Крутов багровіє й задихається від крику про зухвалу біологічну диверсію. За його спиною майор Валерія щосили притискає білу рукавичку до губ, а її плечі здригаються від беззвучного реготу.",
            "Turning back to empty wax paper and a lone crumb on his briefcase clasp, Krutov turns purple sputtering about brazen biological sabotage. Behind his shoulder, Major Valeria presses a gloved knuckle tightly against her lips, shoulders shaking with silent laughter."
          )
        },
        {
          music: "tender",
          speaker: "valeria",
          text: L(
            "Повернувши сталевий стройовий голос, хоч у кутиках вій ще блищать сльозинки сміху, Валерія доповідає про відсутність гризунів і виводить розлюченого академіка. Минаючи мій стіл, кутики її суворих уст дарують рідкісну, майже домашню усмішку.",
            "Recovering an iron parade-ground tone while tears of mirth still glisten on her lashes, Valeria declares the sector clear of rodents and escorts the fuming Academician out. Passing my bench, her stern lips curve into a rare, radiant human smile."
          )
        },
        {
          stage: { left: { char: "bolbochan", mood: L("Тиха вдячність", "Fond Amusement") }, right: { char: "cat", mood: L("Сите облизування", "Satisfied Whisker-Lick"), emote: "😸" } },
          speaker: "cat",
          text: L(
            "Із-за теплого кожуха трансформатора визирає переможна руда мордочка, старанно злизуючи крихту московської ковбаси з білих вусів. Синусоїда Секції №2 тримається бездоганно, а справжній господар шарашки виходить приймати овації.",
            "Out from behind the warm transformer peeks a triumphant ginger muzzle licking a trace of Moscow liverwurst off snowy whiskers. Bank No. 2's sine wave holds rock-steady as the true master of the sharashka trots forth for applause."
          )
        },
        {
          stage: { center: { char: "cat", mood: L("Чекає премії", "Awaiting Commendation"), emote: "🧣" } },
          text: L(
            "Поправивши задньою лапкою свій вишитий шарфик, товариш Шредінгер зручно вмощується на моєму табуреті в очікуванні офіційної подяки.",
            "Straightening his tiny embroidered ribbon-scarf with one hind paw, Comrade Schrödinger claims my workbench stool and awaits official commendation."
          )
        }
      ],
      choices: () => [
        {
          label: L("Почухати пухнастого фізика за вушком і записати в журнал: «Стабілізація контуру біоємністю кота».", "Scratch behind the furry physicist's ears and log 'Circuit stabilized via feline bio-capacitance' in your notebook."),
          tag: L("Пошана головному інспектору", "Honor to the Chief Inspector"),
          effects: { bimba: 6, suspicion: -5, dignity: 4, affection: { valeria: 4 }, flags: { catBestFriend: true } },
          next: "cat_shift_1_a"
        },
        {
          label: L("Жартома посваритися логарифмічною лінійкою й лагідно зняти злодюжку з високовольтного стенда.", "Wag your slide rule playfully and lift the plump sandwich thief safely down from high-voltage racks."),
          tag: L("Лагідна техніка безпеки", "Fond Safety Protocol"),
          effects: { bimba: 4, suspicion: -2, rubles: 2, dignity: 2 },
          next: "cat_shift_1_b"
        }
      ]
    },

    cat_shift_1_a: {
      chapter: () => L("ТОВАРИШ ШРЕДІНГЕР • ЗМІНА 1: СПІВАВТОР КАЛІБРОВКИ", "COMRADE SCHRÖDINGER • SHIFT 1: CO-AUTHOR OF CALIBRATION"),
      bg: "lab",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "bolbochan", mood: L("Лагідний сміх", "Gentle Chuckle") }, right: { char: "cat", mood: L("Квантове блаженство", "Quantum Bliss"), emote: "💛" } },
          speaker: "bolbochan",
          text: L(
            "Чухаючи оксамитове руде підборіддя, я кажу Шредінгеру, що експропріація дефіцитного ліверу в Крутова варта окремої сталінської премії. Кіт задоволено буцає мою долоню лобом, залишаючи на кресленні відбиток теплої лапи.",
            "Scratching beneath his velvety ginger chin, I whisper that expropriating Krutov's private liverwurst merits a special prize of its own. Schrödinger butts his warm forehead against my palm, stamping a dusty pawprint on my margin notes."
          )
        },
        {
          speaker: "cat",
          text: L(
            "Влаштувавшись клубочком біля теплих ламп каскаду, наш пухнастий стабілізатор муркоче в унісон із трансформатором до кінця зміни.",
            "Curling back beside the warm amplifier tubes, our furry capacitor hums in contented harmony with the transformer through afternoon shift."
          )
        },
        {
          text: L(
            "Навіть найсуворіша лабораторія за колючим дротом стає схожою на дім, коли в ній є кому безкарно вкрасти бутерброд у начальника.",
            "Even a guarded laboratory behind barbed wire feels close to home whenever a plump tabby can rob the boss's briefcase unpunished."
          )
        }
      ],
      next: "week_after_weekday"
    },

    cat_shift_1_b: {
      chapter: () => L("ТОВАРИШ ШРЕДІНГЕР • ЗМІНА 1: ІНСТРУКТАЖ ІЗ БЕЗПЕКИ", "COMRADE SCHRÖDINGER • SHIFT 1: VOLTAGE SAFETY BRIEFING"),
      bg: "lab",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "bolbochan", mood: L("Жартівлива суворість", "Mock Sternness") }, right: { char: "cat", mood: L("Царствена зневага", "Royal Indifference"), emote: "😼" } },
          speaker: "bolbochan",
          text: L(
            "Я легенько стукаю лінійкою по краю столу й підхоплюю важкого рудого розбійника попід боки подалі від анодної напруги. Попереджаю його, що другий бутерброд Крутов охоронятиме вже з озброєним конвоєм.",
            "Tapping my slide rule lightly on the bench, I scoop the heavy ginger bandit safely down from anode-voltage panels. Next time, I warn him, Krutov will guard his lunch under armed sentry escort."
          )
        },
        {
          speaker: "cat",
          text: L(
            "Товариш Шредінгер дивиться на мене з поблажливою вищістю ситого аристократа, демонстративно помахує пухнастим хвостом і йде спати на мій ватник.",
            "Comrade Schrödinger regards me with the indulgent superiority of a well-fed aristocrat, flicks his plumed tail once, and claims my folded coat for a nap."
          )
        },
        {
          text: L(
            "Уся лабораторія ще пів дня ховає усмішки за приладами, згадуючи багряне обличчя академіка над порожнім папірцем.",
            "Half the laboratory hides grins behind their oscilloscopes all afternoon whenever someone recalls Krutov staring at empty wax paper."
          )
        }
      ],
      next: "week_after_weekday"
    },

    cat_shift_2: {
      chapter: () => L("ТОВАРИШ ШРЕДІНГЕР • ЗМІНА 2: ТАЄМНИЦЯ ЧОТИРЬОХ СНІДАНКІВ", "COMRADE SCHRÖDINGER • SHIFT 2: MYSTERY OF THE FOUR BREAKFASTS"),
      bg: "kitchen",
      item: "salo",
      music: "carpathian_bloom",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "cat", mood: L("Діловита хода", "Purposeful Strut"), emote: "🐈" } },
          protagMood: L("Ранкова загадка маси", "Dawn Conservation of Mass"),
          text: L(
            "Зайшовши вдосвіта до кухонного крила по окріп для креслярні, я помічаю товариша Шредінгера на ранковому маршруті. Як на воєнну зиму з бруквяною юшкою, наш рудий інспектор повертає за ріг із підозріло купецькою округлістю.",
            "Stopping by the kitchen annex at dawn for drafting-room tea water, I spot Comrade Schrödinger making his morning rounds. For a lean wartime winter of turnip broth, our ribbon-scarfed tabby rounds corners like a plump merchant galleon."
          )
        },
        {
          stage: { left: { char: "nino", mood: L("Таємна турбота", "Secret Tenderness"), emote: "🧀" }, right: { char: "cat", mood: L("Голодне сирітство", "Starving Orphan Act"), emote: "🥺" } },
          speaker: "nino",
          text: L(
            "За теплою хлібною піччю грузинська математикиня Ніно сторожко озирається й простягає котові рум'яний окрайчик сирного коржа з домашньої посилки. Побачивши мене, вона палко шепоче: «Тільки нікому, Петре — бідне кошеня тут ніхто, крім мене, не підгодовує!»",
            "Behind the warm bread oven, Georgian mathematician Nino glances both ways before slipping the cat a golden cheese-bread crust from her home parcel. Spotting me, she whispers earnestly: \"Breathe no word, Petro—nobody else here feeds the poor starving darling!\""
          )
        },
        {
          speaker: "cat",
          text: L(
            "Шредінгер видає таке жалісне, тоненьке сирітське «няв», що камінь би заплакав, з'їдає частування за дві секунди й поважно рушає за скриню з борошном. Не минає й півтори хвилини, як клацає бічна клямка комори.",
            "Schrödinger produces an orphan's squeak fragile enough to melt granite, inhales the crust in two purring bites, and strolls behind the flour bin. Barely ninety seconds pass before the side larder latch clicks open."
          )
        },
        {
          stage: { left: { char: "darya", mood: L("Спіймана на доброті", "Caught Being Soft"), emote: "🥛" }, right: { char: "cat", mood: L("Другий акт драми", "Act Two Pathos"), emote: "🐾" } },
          speaker: "darya",
          text: L(
            "На порозі з'являється радіоінженерка Дар'я і швидко наливає в чисте блюдце дві ложки збереженого згущеного молока. Зустрівшись зі мною поглядом, вона спалахує й суворо бурчить, що без калорійної підтримки безпритульний кіт не переживе уральських морозів.",
            "Out steps radio engineer Darya, kneeling briskly to pour two saved spoonfuls of condensed milk onto a porcelain saucer. Catching my eye, she blushes scarlet and mutters defensively that neglected strays freeze without proper caloric maintenance."
          )
        },
        {
          stage: { left: { char: "sofiya", mood: L("Лагідна опіка", "Gentle Solicitude"), emote: "🥣" }, right: { char: "cat", mood: L("Актор МХАТу", "Master Thespian"), emote: "🎭" } },
          speaker: "sofiya",
          text: L(
            "Ще за п'ять хвилин під в'язками сушених трав ніжна Софія поправляє на котові вишитий шарфик і пригощає його теплою гречкою з краплею масла. Вона зітхає мені: «Погляньте лишень, які в нього запалі боки — про малого всі забувають із самого ранку!»",
            "Five minutes later beneath drying herb bundles, gentle Sofiya straightens the cat's embroidered scarf and serves warm buttered buckwheat groats. She sighs softly to me: \"Just look how hollow his poor flanks seem—everyone forgets him all morning!\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я в німому захваті спостерігаю, як семикілограмовий віртуоз за командою втягує щоки й тужливо треться об вовняну спідницю Софії. Чотири театральні премії не охопили б драматичного діапазону цього рудого шахрая.",
            "I watch in silent awe as the seven-kilogram virtuoso hollows his cheeks on cue and rubs pitifully against Sofiya's wool hem. Four academy medals in stagecraft could never match this orange con artist's dramatic range."
          )
        },
        {
          item: "salo",
          stage: { left: { char: "taras", mood: L("Солдатська ніжність", "Gruff Tenderness"), emote: "🥓" }, right: { char: "cat", mood: L("Бойовий товариш", "Regimental Mascot"), emote: "😺" } },
          speaker: "taras",
          text: L(
            "Фінальний акорд лунає біля дровітні, де суворий старшина Тарас Чумак розгортає хустинку з рожевим перченим українським салом! Відрізавши складаним ножем ніжну скибочку, фронтовик буркотить у вуса, що крім старого солдата за котом тут і глянути нікому.",
            "The grand finale unfolds by the woodshed step, where grizzled Starshina Taras Chumak unwraps a clean handkerchief holding pink peppered Ukrainian salo! Slicing a tender sliver with his clasp knife, the veteran mutters gruffly that nobody else here looks after an honest cat."
          )
        },
        {
          music: "tender",
          stage: { left: { char: "bolbochan", mood: L("Тепле прозріння", "Warm Realization") }, right: { char: "cat", mood: L("Сонячна дрімота", "Sunbeam Contentment"), emote: "☀️" } },
          text: L(
            "Коли Тарас крокує до вартівні, товариш Шредінгер блаженно потягується в смузі зимового сонця після чотирьох сніданків за двадцять хвилин. Я раптом розумію: цей круглий бешкетник збирає не просто крихти — він збирає всю сховану ніжність, яку люди бояться показати вголос.",
            "Once Taras marches off toward the guardhouse, Comrade Schrödinger stretches blissfully in a winter sunbeam, four breakfasts richer in twenty minutes. Suddenly it hits me: this round rascal isn't hoarding scraps—he gathers every drop of tenderness people here fear showing aloud."
          )
        },
        {
          speaker: "cat",
          text: L(
            "Поклавши важке смугасте підборіддя на мій валянок, головний інспектор муркоче, мов добре змащена динамо-машина, і вичікувально примружується на П'ятий сніданок.",
            "Resting his heavy striped chin atop my felt boot, the Chief Inspector purrs like an oiled dynamo and squints up hopefully for Breakfast Number Five."
          )
        },
        {
          stage: { center: { char: "cat", mood: L("Зберігач таємниць", "Keeper of Secrets"), emote: "🧣" } },
          text: L(
            "Червоно-чорна нитка його маленького шарфика світиться на сніговому осонні, єднаючи в'язнів і варту в одну мовчазну змову доброти.",
            "The red-and-black embroidery of his tiny scarf gleams in snowlight, binding prisoners and sentries alike into one unwitting conspiracy of kindness."
          )
        }
      ],
      choices: () => [
        {
          label: L("Тихо розсміятися, зберегти його велику таємницю й поділитися крихтою власного житнього сухаря.", "Laugh softly, swear to keep his four-breakfast secret, and offer a crumb of your own toasted rye crust."),
          tag: L("П'ятий спільник доброти", "Fifth Accomplice in Kindness"),
          effects: { dignity: 5, suspicion: -4, rubles: 8, affection: { nino: 3, darya: 3, sofiya: 3 } },
          next: "cat_shift_2_a"
        },
        {
          label: L("Жартома полоскотати його семикілограмовий живіт: «Жодної крихти більше, пухнастий спекулянте!»", "Poke his plush seven-kilo belly playfully: \"Not one crumb more, you furry black-market profiteer!\""),
          tag: L("Весела ревізія калорій", "Playful Ration Audit"),
          effects: { bimba: 4, dignity: 3, suspicion: -2 },
          next: "cat_shift_2_b"
        }
      ]
    },

    cat_shift_2_a: {
      chapter: () => L("ТОВАРИШ ШРЕДІНГЕР • ЗМІНА 2: П'ЯТИЙ СНІДАНОК", "COMRADE SCHRÖDINGER • SHIFT 2: BREAKFAST NUMBER FIVE"),
      bg: "kitchen",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "bolbochan", mood: L("Лагідна змова", "Gentle Complicity") }, right: { char: "cat", mood: L("Благородне муркотіння", "Gracious Purr"), emote: "💛" } },
          speaker: "bolbochan",
          text: L(
            "Присівши на сходинку, я ділюся зі Шредінгером скоринкою сухаря й урочисто обіцяю не видавати його мережу постачальників. Нехай кожен у цьому суворому монастирі й далі вірить, що рятує рудого кота одноосібно.",
            "Crouching by the doorstep, I share a rye crust crumb with Schrödinger and solemnly swear never to expose his supply network. Let every soul inside this stern monastery keep believing they single-handedly rescue one little ginger cat."
          )
        },
        {
          speaker: "cat",
          text: L(
            "Товариш Шредінгер делікатно приймає сухарик із долоні — не з голоду, а з чистої дипломатичної ввічливості до старшого інженера.",
            "Comrade Schrödinger accepts the crumb delicately from my palm—not out of hunger, clearly, but pure diplomatic courtesy toward a chief engineer."
          )
        },
        {
          text: L(
            "Несучи гарячий чайник назад до креслярні, я усміхаюся теплу, яке один пухнастий дипломат тихо зшиває по всій шарашці.",
            "Carrying the steaming kettle back toward the drafting hall, I smile at the quiet warmth one furry diplomat stitches across the entire sharashka."
          )
        }
      ],
      next: "week_after_weekday"
    },

    cat_shift_2_b: {
      chapter: () => L("ТОВАРИШ ШРЕДІНГЕР • ЗМІНА 2: СУВОРА ДІЄТА ДИРЕКТОРА", "COMRADE SCHRÖDINGER • SHIFT 2: DIRECTOR'S DIET"),
      bg: "kitchen",
      music: "carpathian_bloom",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "bolbochan", mood: L("Веселий докір", "Playful Tease") }, right: { char: "cat", mood: L("Незворушна гідність", "Unbothered Dignity"), emote: "😾" } },
          speaker: "bolbochan",
          text: L(
            "Я легенько лоскочу пухке смугасте черевце й оголошую, що з такими темпами постачання він скоро не пролізе у вентиляційний люк реакторної зали. Закони збереження маси діють навіть на котів.",
            "I tickle his plush striped belly lightly and warn him that at current supply rates he'll soon wedge tight inside the reactor vent hatch. Conservation of mass applies even to monastery cats."
          )
        },
        {
          speaker: "cat",
          text: L(
            "Шредінгер обурено пирхає рудими вусами, проте ліниво перекочується на спину в сонячній плямі, дозволяючи почухати себе за комірцем.",
            "Schrödinger huffs indignantly through white whiskers yet flops lazily onto his back in the sunbeam, graciously permitting a collar scratch."
          )
        },
        {
          text: L(
            "Його секрет лишається між нами: у світі сірих шинелей сім кілограмів живого рудого щастя — цілком законний стратегічний запас.",
            "His secret stays safe with me: in a world of gray greatcoats, seven kilograms of warm ginger joy counts as a vital strategic reserve."
          )
        }
      ],
      next: "week_after_weekday"
    },

    cat_shift_3: {
      chapter: () => L("ТОВАРИШ ШРЕДІНГЕР • ЗМІНА 3: ТЕПЛИЙ ДИМАР І ЯНГОЛ НА ВАТМАНІ", "COMRADE SCHRÖDINGER • SHIFT 3: MONASTIC FLUE & BLUEPRINT GUARDIAN"),
      bg: "catacombs",
      music: "mystery",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "cat", mood: L("Нічний поводир", "Midnight Guide"), emote: "🏮" } },
          protagMood: L("Крижана північ", "Freezing Midnight"),
          text: L(
            "Опівночі люта уральська завірюха б'є в монастирські мури так, що туш гусне просто на рейсфедері над моїми кресленнями. Біля склепінчастих сходів у підземелля товариш Шредінгер наполегливо тягне мене кігтиком за холошу.",
            "At midnight a fierce Ural blizzard hammers the monastery walls so bitterly that India ink thickens right inside my ruling pen. Down by the arched cellar steps, Comrade Schrödinger tugs persistently at my trouser cuff with one velvet paw."
          )
        },
        {
          stage: { left: { char: "bolbochan", mood: L("За ліхтарем", "Lantern in Hand") }, right: { char: "cat", mood: L("Впевнений крок", "Sure-Footed Escort"), emote: "🐾" } },
          speaker: "bolbochan",
          text: L(
            "Піднявши мідний гасовий ліхтар, я рушаю за рудим хвостом і вишитим шарфиком під низькі цегляні склепіння вісімнадцятого століття. Іній іскриться на старому вапняковому розчині там, де майже ніхто не ступав від часів давніх ченців.",
            "Raising a brass kerosene lantern, I follow his bobbing ginger tail and embroidered scarf beneath low eighteenth-century brick vaults. Frost sparkles along ancient lime mortar where few boots have echoed since the old monks departed."
          )
        },
        {
          speaker: "cat",
          text: L(
            "Біля сухої кедрової обшивки просто під навою нашої лабораторії Шредінгер двічі цвірінькає по-котячому й шкребе лапою коване кільце заслінки в камені. Тут немає ні плісняви, ні вогкості — лише чистий вапняний пил і ледь чутний дух теплої живиці.",
            "Beside dry cedar wainscoting directly beneath our laboratory nave, Schrödinger chirrups twice and paws a wrought-iron damper ring set into dressed stone. Neither dampness nor cobwebs cling here—only clean lime dust and faint resin warmth."
          )
        },
        {
          text: L(
            "Налігши плечем, я зрушую стародавню чавунну в'юшку на три пальці — і чую глибокий, рівний гул тяги від нижнього пекарського димаря! Давні монастирські муляри сховали в товщі опорної стіни сухий калориферний канал, щоб у скрипторії не замерзало чорнило.",
            "Bracing my shoulder, I slide the ancient cast-iron damper open three fingers' breadth—and hear a deep steady draft link straight to the lower bakery chimney! Monastic masons hid a dry hypocaust warming flue inside the thick nave wall so scriptorium ink would never freeze."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Уже за кілька хвилин лагідне сухе тепло починає підніматися порожнистою цегляною жилою просто до нашого крижаного креслярського кутка нагорі. Шредінгер сидить біля ліхтаря рівно й гордо, мов маленький хранитель прадавнього монастирського вогню.",
            "Within minutes, gentle dry heat rises up the hollow masonry spine straight toward our freezing drafting alcove overhead. Schrödinger sits upright beside the lantern, golden eyes gleaming like a miniature guardian proud of his monastery's forgotten secret."
          )
        },
        {
          bg: "lab",
          music: "lullaby",
          stage: { left: { char: "bolbochan", mood: L("Відігріті долоні", "Thawed Hands") }, right: { char: "cat", mood: L("Лагідна варта", "Gentle Vigil"), emote: "🕯️" } },
          text: L(
            "Коли ми повертаємося нагору до темної лабораторної нави, кам'яний мур за моєю дошкою вже дихає рівним, затишним теплом старої кахляної печі. Здерев'янілі пальці нарешті слухаються олівця під зеленим абажуром настільної лампи.",
            "Back upstairs inside the darkened laboratory nave, the stone wall behind my board now breathes steady, comforting warmth like an old tiled stove. My stiffened fingers thaw enough to draw clean logarithmic curves beneath the green-shaded desk lamp."
          )
        },
        {
          speaker: "cat",
          text: L(
            "Безшумно стрибнувши на похилу соснову дошку, товариш Шредінгер тричі обертається й згортається теплим рудим півмісяцем на верхньому полі ватману — не зачепивши жодної свіжої лінії туші. Його розмірене муркотіння заповнює високе склепіння, відганяючи виття завірюхи за вікнами.",
            "Hopping silently onto the tilted pine board, Comrade Schrödinger circles thrice and curls into a warm ginger crescent along the upper blueprint margin—sparing every wet ink line. His rhythmic purring fills the vaulted hall, holding the howling Ural gale at bay."
          )
        },
        {
          text: L(
            "Поклавши втомлену долоню на теплий смугастий бік, я відчуваю, як тижні безсоння, конвойного нагляду й туги за домом повільно відпускають груди. Навіть у номерному бушлаті за тисячі верст від Києва милість приходить на чотирьох м'яких лапах.",
            "Resting one tired hand lightly against rising and falling ginger fur, I feel weeks of sleepless strain, surveillance dread, and homesickness loosen inside my chest. Even in a numbered coat thousands of kilometers from Kyiv, grace arrives on four soft paws."
          )
        },
        {
          stage: { center: { char: "cat", mood: L("Пухнастий янгол-охоронець", "Furry Guardian Angel"), emote: "😴" } },
          speaker: "cat",
          text: L(
            "Під його пухнастим підборіддям у такт сонному диханню тихо здіймається маленький український вишитий шарфик — мов жаринка, яку не здатна загасити жодна зима.",
            "Tucked beneath his fluffy chin, the tiny Ukrainian embroidered scarf rises and falls with each sleepy breath like an ember no winter can extinguish."
          )
        },
        {
          text: L(
            "За ґратами прожектори креслять снігову колючку, а біля теплої монастирської стіни інженер і рудий кіт несуть тиху опівнічну варту до світанку.",
            "Beyond barred windows searchlights sweep snowy wire, while beside the warm monastic wall an engineer and an orange tabby keep peaceful watch till dawn."
          )
        }
      ],
      choices: () => [
        {
          label: L("Прикрити кота краєм власного шарфа й тихо креслити поруч зі своїм пухнастим янголом-охоронцем.", "Drape the corner of your wool scarf gently beside him and keep drafting next to your purring guardian angel."),
          tag: L("Тиха благодать опівночі", "Midnight Monastic Grace"),
          effects: { bimba: 7, dignity: 6, suspicion: -5, samizdat: 1 },
          next: "cat_shift_3_a"
        },
        {
          label: L("Лагідно посунути сонного пухнастика на дюйм від кутика креслення, пошепки подякувавши за стародавній димар.", "Gently nudge the sleepy furball an inch off the blueprint corner while whispering thanks for the ancient flue."),
          tag: L("Ніжна інженерна точність", "Fond Blueprint Care"),
          effects: { bimba: 5, dignity: 4, suspicion: -3 },
          next: "cat_shift_3_b"
        }
      ]
    },

    cat_shift_3_a: {
      chapter: () => L("ТОВАРИШ ШРЕДІНГЕР • ЗМІНА 3: ВАРТА ПІД ЗЕЛЕНИМ АБАЖУРОМ", "COMRADE SCHRÖDINGER • SHIFT 3: VIGIL UNDER THE GREEN LAMP"),
      bg: "lab",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "bolbochan", mood: L("Спокійне натхнення", "Peaceful Clarity") }, right: { char: "cat", mood: L("Солодкий сон", "Deep Purring Slumber"), emote: "🌙" } },
          speaker: "bolbochan",
          text: L(
            "Я обережно вкриваю руду спинку вільним краєм свого вовняного кашне й проводжу рейсфедером найчистішу лінію за весь зимовий місяць. У рівному теплі старого муру рівняння сходяться легко й беззвучно.",
            "I drape the spare tail of my wool muffler gently across his ginger back and draw my cleanest ruling-pen curve all winter. Bathed in the ancient wall's steady warmth, every equation converges effortlessly."
          )
        },
        {
          speaker: "cat",
          text: L(
            "Уві сні товариш Шредінгер витягує одну рожеву подушечку лапи просто до мого зап'ястя, затверджуючи креслення вищою котячою печаткою.",
            "Half-asleep, Comrade Schrödinger stretches one pink paw-pad lightly against my wrist, certifying the blueprint with supreme feline approval."
          )
        },
        {
          text: L(
            "Коли над Уралом займається блідий світанок, і креслення ціле, і душа вперше за довгі тижні зігріта до самого дна.",
            "When pale dawn breaks across the Urals, the finished blueprint gleams dry and my spirit feels warmed straight through to the bone."
          )
        }
      ],
      next: "week_after_weekday"
    },

    cat_shift_3_b: {
      chapter: () => L("ТОВАРИШ ШРЕДІНГЕР • ЗМІНА 3: ПОРЯДОК НА КРЕСЛЯРНІ", "COMRADE SCHRÖDINGER • SHIFT 3: ORDER ON THE DRAFTING BOARD"),
      bg: "lab",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "bolbochan", mood: L("Лагідний жарт", "Affectionate Tease") }, right: { char: "cat", mood: L("Сонне бурчання", "Sleepy Chirrup"), emote: "🐾" } },
          speaker: "bolbochan",
          text: L(
            "Двома пальцями я делікатно посуваю теплу руду кулю зі штампа специфікації на суху соснову рамку й пошепки дякую за монастирський секрет. Навіть головним інспекторам не личить спати просто на грифі «Цілком таємно».",
            "With two gentle hands I slide the warm ginger loaf off the title-block stamp onto clean pine framing, whispering thanks for his monastic flue. Even Chief Inspectors shouldn't nap directly atop a 'Top Secret' header."
          )
        },
        {
          speaker: "cat",
          text: L(
            "Шредінгер сонно цвірінькає, не розплющуючи очей, сильніше загортає ніс у пухнастий хвіст і продовжує гріти мені лікоть до ранку.",
            "Schrödinger chirrups drowsily without opening an eye, tucks his nose deeper under his plumed tail, and keeps warming my elbow until morning."
          )
        },
        {
          text: L(
            "Стародавній димар тихо дихає теплом у наші спини, перетворюючи крижану нічну зміну на тихий прихисток.",
            "Behind us the eighteenth-century flue breathes steady warmth, turning a bitter winter night shift into a quiet sanctuary."
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();
