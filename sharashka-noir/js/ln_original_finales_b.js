(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  if (window.STORY_UK) {
    [
      "finale_marta_1",
      "finale_marta_2",
      "finale_klava_1",
      "finale_klava_2",
      "finale_syndicate_1",
      "finale_syndicate_2",
      "ending_bad_kolyma"
    ].forEach((k) => delete window.STORY_UK[k]);
  }

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 1. MARTA 'FRAU BLITZ' LINDEMANN — ACT I: THE BELLTOWER CAPACITOR GAMBIT
    // =========================================================================
    finale_marta_1: {
      chapter: () =>
        L(
          "ЛИПЕНЬ 1944 • ФІНАЛ МАРТИ • АКТ I: КОФЕЇНОВА СИНГУЛЯРНІСТЬ",
          "JULY 1944 • MARTA FINALE • ACT I: THE CAFFEINATED SINGULARITY"
        ),
      bg: "lab",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Високовольтний подив", "High-Voltage Awe"),
          text: L(
            "Восьме липня тисяча дев'ятсот сорок четвертого року. Від допоміжного циклотрона зали «Бімба-1» аж під самі сторічні дубові крокви монастирської дзвіниці зміяться мідні шини завтовшки з пожежний рукав, а тепле нічне повітря над горами густо пахне розтопленим бджолиним воском, літнім грозовим озоном і свіжозмеленою арабікою з найпотаємніших запасів Клави.",
            "July eighth, nineteen forty-four. Copper busbars thick as firehoses snake upward from Hall Bimba-1's auxiliary cyclotron straight into the century-old oak rafters of the monastery belltower, saturating the warm mountain night air with the scent of melted beeswax insulation, summer storm ozone, and freshly ground Arabica smuggled from Klava's deepest reserves."
          )
        },
        {
          stage: {
            center: {
              char: "marta",
              mood: L("Блиск латунних окулярів", "Brass Goggles Gleaming"),
              emote: "⚡"
            }
          },
          text: L(
            "Посеред блискучої батареї масляних конденсаторів височіє двадцятидворічна пражанка Марта «Фрау Бліц» Ліндеманн — доросла донька староміського чеського годинникаря й неперевершений геній високих напруг. Її сніжно-біле каре пружно тріпоче на нічному протязі, важкі латунні окуляри сяють на чолі мов корона, а фіалкові очі палають зухвалим натхненням найбільшої електромагнітної містифікації з часів самого Ніколи Тесли.",
            "Perched amid a gleaming bank of oil-cooled capacitors stands twenty-two-year-old Marta 'Frau Blitz' Lindemann—adult daughter of an Old Town Prague clockmaker and peerless prodigy of high-voltage physics. Her snowy-white bob ruffles briskly in the night draft, brass welding goggles gleam like a crown atop her brow, and her violet eyes blaze with the grandest electromagnetic illusion since Nikola Tesla himself."
          )
        },
        {
          speaker: "marta",
          text: L(
            "«СЛУХАЙТЕ МЕНЕ, СРІБНОВУСИЙ ЕРЦГЕРЦОГУ КИЇВСЬКИЙ! Бачите в ущелині прожектор бронепоїзда Московської Спецкомісії? Рівно за вісім хвилин сонячний вітер сьогоднішньої геомагнітної бурі торкнеться верхньої іоносфери Уралу — і ми влаштуємо кремлівським ревізорам особисте світлопреставлення в чотирьох вимірах!»",
            "\"HEAR ME, SILVER-MUSTACHIOED ARCHDUKE OF KYIV! Do you see the headlamp of the Moscow Special Commission's armored train winding up the gorge? In exactly eight minutes tonight's geomagnetic solar storm strikes the upper Ural ionosphere—and we shall stage a four-dimensional apocalypse tailored specifically for Kremlin auditors!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Аналітичний захват", "Analytical Delight"),
          text: L(
            "Я підношу гасову лампу до списаної крейдою грифельної дошки й миттєво впізнаю елегантні рівняння дисперсії Максвелла — Кравчука: «Пані Марто... ви перетворили мідний шпиль дзвіниці на фазовану стоячу антену. Жодного вибуху — уся потужність піде вертикально в розріджені шари стратосфери».",
            "I raise an oil lantern toward her chalk-crowded slate and immediately recognize an exquisite Maxwell-Kravchuk dispersion matrix. \"Fräulein Marta... you have wired the copper belltower spire into a phased standing-wave antenna. Zero blast radius—the entire megavolt discharge channels vertically into the rarefied stratosphere.\""
          )
        },
        {
          speaker: "marta",
          text: L(
            "«Саме так! Імпульс теслівського масштабу розгорне над самим їхнім вагоном п'ятдесятимильне смарагдово-фіолетове полярне сяйво, абсолютно нешкідливе навіть для горобців, зате індукційний зворотний струм назавжди сплавить бойові котушки „Бімби-1“ у модерністську скульптуру! Ніхто й ніколи не зробить із неї бомби!»",
            "\"Precisely! One Tesla-scale capacitor pulse paints a completely harmless fifty-mile emerald-and-violet aurora directly above their salon car—doesn't even singe a sparrow—while the inductive back-surge fuses Bimba-1's primary weapon coils permanently into abstract modern sculpture! Nobody will ever turn our cylinder into a bomb!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Іронічна посмішка", "Deadpan Appreciation"),
          text: L(
            "Я розгладжую вуса, подумки оцінюючи бюрократичну психологію: «А забобонні уповноважені з Москви, побачивши фіолетове небо посеред липня, вирішать, що Урал пробив діру в Четвертий вимір — і негайно відправлять двох єдиних „фахівців із просторового стримування“ нейтральним коридором через Швецію до Цюриха».",
            "I smooth my mustache, admiring the sheer bureaucratic leverage of her scheme. \"Whereupon Moscow's superstitious commissioners, beholding violet curtains across a July sky, conclude the Urals breached the Fourth Dimension—and frantically dispatch the sole 'dimensional containment specialists' along a neutral corridor via Sweden straight to Zurich.\""
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Схвальна усмішка", "Approving Warmth"), emote: "📐" },
            center: { char: "marta", mood: L("Тріумфальний уклін", "Triumphant Bow"), emote: "⚡" },
            right: { char: "rajesh", mood: L("Пряне благословення", "Spiced Blessing"), emote: "☕" }
          },
          speaker: "lev",
          text: L(
            "З гвинтових сходів визирають професор Лев Бергер і доктор Раджеш із термосом кардамонового чаю. «Узгодження імпедансів бездоганне, дитино моя, сам Тесла аплодував би стоячи», — тепло каже Бергер, а Раджеш ставить термос біля кавоварки Марти: «Нехай вільний вітер Балтики береже вас обох, друзі!»",
            "Professor Lev Berger and Dr. Rajesh peer up from the spiral landing carrying a thermos of cardamom tea. \"Your impedance matching is immaculate, my dear—Nikola Tesla himself would applaud,\" Berger beams, while Rajesh sets the thermos beside Marta's brass percolator. \"May free Baltic winds carry you both home, my friends!\""
          )
        },
        {
          clearStage: true,
          stage: {
            center: {
              char: "marta",
              mood: L("Зосереджена тиша", "Focused Stillness"),
              emote: "⏱️"
            }
          },
          sfx: "geiger",
          text: L(
            "Коли кроки друзів стихають унизу, допоміжний циклотрон під нашими ногами виходить на резонансні оберти, наповнюючи дзвіницю глибоким шістдесятигерцовим гулом. Марта дістає з нагрудної кишені срібний празький кишеньковий годинник свого батька — тонке цокання анкерного механізму відважно сперечається з двадцятьма мегавольтами.",
            "Once our friends' footsteps fade down the stairwell, the auxiliary cyclotron beneath the floorboards climbs to resonance, saturating the belfry with a deep sixty-cycle hum. Marta draws her late father's silver Prague pocket watch from her breast pocket, its delicate escapement ticking steadily against twenty rising megavolts."
          )
        },
        {
          music: "tender",
          stage: {
            center: {
              char: "marta",
              mood: L("Без захисної маски", "Unarmored & Earnest"),
              emote: "💜"
            }
          },
          text: L(
            "Раптом вона підіймає обидві руки й повільно зсовує важкі латунні окуляри з чола собі на шию. Без свого ексцентричного обладунку двадцятидворічна вигнанка з Праги здається пронизливо справжньою: блакитний індикатор пульта м'яко золотить її сніжно-біле пасмо й легкий рум'янець на щоках.",
            "Slowly she raises both hands and slides the heavy brass goggles down from her forehead to rest around her collar. Stripped of her eccentric mad-scientist armor, the twenty-two-year-old Bohemian exile looks luminously human—the cyan console pilot lamp gilding her snowy-white locks and the warm rose flush across her cheeks."
          )
        },
        {
          speaker: "marta",
          text: L(
            "«Знаєш, Петре... у батьковій майстерні біля Староміської площі всі годинники опівночі дзвонили одночасно, і мені ніколи не було самотньо. А шість років за колючим дротом я кричала голосніше за трансформатори тільки для того, щоб ніхто не почув, як страшно заснути й більше ніколи не побачити Влтави».",
            "\"You know, Petro... in Father's workshop off Old Town Square, thirty clocks chimed midnight together and I never once felt alone. Across six years of exile and barbed wire, I shouted louder than transformers only so nobody would hear how terrified I was of never seeing the Vltava again.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Ніжна непохитність", "Gentle Resolve"),
          text: L(
            "Я підходжу впритул до порцелянового рубильника, обережно заправляю біле пасмо за її вухо й відчуваю, як дрібно тремтить її тепле плече під лабораторним халатом: «Ви більше не тікаєте самі крізь темряву, Марто. Ані берлінським, ані московським тюремникам не належать зорі над старою Прагою й золотим Києвом — сьогодні цієї липневої ночі ми відчиняємо високе небо для нас обох».",
            "I step close beside the porcelain knife-switch, gently tuck a stray snowy lock behind her ear, and feel the slight tremor in her warm shoulder beneath her lab coat. \"You are no longer outrunning the dark alone, Marta. Neither Berlin's jailers nor Moscow's wardens own the stars above old Prague and golden Kyiv—tonight we throw open the high summer sky for us both.\""
          )
        },
        {
          stage: {
            center: {
              char: "marta",
              mood: L("Сором'язливий шепіт під окулярами", "Shy Beneath Goggles"),
              emote: "💗"
            }
          },
          speaker: "marta",
          text: L(
            "Марта підіймає на мене великі фіалкові очі з-під темних вій, і її гучний театральний голос раптом опускається до тремтливого, сором'язливого дівочого шепоту, якого ніхто в шарашці ніколи не чув: «...І ще одне прохання, Петре? Будь ласка, міцно тримай мене за руку, коли ми рубатимемо головний вимикач. Бо навіть у Темних Імператриць Власних Значень шалено пурхають метелики біля єдиного чоловіка, якого вони кохають».",
            "Marta looks up through dark lashes with wide violet eyes, her grand theatrical cadence dropping to a shy, breathless whisper nobody else in the sharashka has ever heard beneath her brass collar-goggles. \"...Also, one small favor, Petro? Please hold my hand tight when we throw the main knife-switch. Because even Dark Empresses of Eigenvalues get wild butterflies around the one man they truly love.\""
          )
        },
        {
          text: L(
            "Над старим монастирським дахом стрілка дзеркального гальванометра різко здригається в унісон із першим магнітним поривом сонячної бурі; внизу в темній ущелині лунає протяжний свисток комісійного паровоза, а на спиртівці просто за спиною Марти її вірна мідна еспресо-кавоварка починає закипати урочистим оксамитовим баритоном свободи.",
            "Above the ancient monastery eaves the mirror-galvanometer needle shivers sharply in lockstep with the arriving solar squall; down in the shadowed gorge the Commission locomotive blows a long iron whistle, while right behind Marta her faithful copper espresso percolator begins rumbling toward a triumphant, velvety boil of impending freedom."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Вона кладе теплу, ледь тремтячу долоню на чорне ебонітове руків'я головного рубильника, глибоко вдихає гірське озонове повітря й не відводить від мене сяючого фіалкового погляду — чекаючи тієї самої миті, коли моя рука накриє її тонкі пальці для нашого спільного стрибка за колючий обрій.",
            "She rests her warm, lightly trembling fingers along the black ebonite grip of the master knife-switch, draws a deep breath of ozone-sweet mountain air, and holds my gaze with shining violet eyes—waiting for the exact heartbeat when my palm closes over her slender fingers to launch our shared leap beyond the barbed horizon."
          )
        }
      ],
      choicePrompt: () =>
        L(
          "Запаліть Кофеїнову Сингулярність разом із Мартою!",
          "Ignite the Caffeinated Singularity with Marta!"
        ),
      choices: () => [
        {
          label: L(
            "Переплести пальці з її пальцями, надіти запасні латунні окуляри й виголосити громовий українсько-вагнерівський відлік!",
            "Lace your fingers with hers, don her spare brass goggles, and declaim a glorious Ukrainian-Wagnerian countdown!"
          ),
          tag: L("Споріднені душі шаленої науки 💗💗", "Mad-Science Soulmates 💗💗"),
          effects: { affection: { marta: 20 } },
          next: "finale_marta_2"
        },
        {
          label: L(
            "Ніжно поцілувати її кісточки пальців, накрити її долоню своєю в тихому союзі Києва й Праги та замкнути двадцять мегавольт!",
            "Kiss her knuckles tenderly, fold your palm steady over hers in Kyiv-Prague solidarity, and throw the twenty-megavolt switch!"
          ),
          tag: L("Ніжність під зоряним розрядом 💗⚡", "Tenderness Under Megavolts 💗⚡"),
          effects: { affection: { marta: 20 } },
          next: "finale_marta_2"
        }
      ]
    },

    // =========================================================================
    // 2. MARTA 'FRAU BLITZ' LINDEMANN — ACT II: AURORA OVER ZARECHNY & BALTIC DAWN
    // =========================================================================
    finale_marta_2: {
      chapter: () =>
        L(
          "ЛИПЕНЬ 1944 • ФІНАЛ МАРТИ • АКТ II: П'ЯТДЕСЯТИМИЛЬНА АВРОРА Й ВІДЕНСЬКА КАВА",
          "JULY 1944 • MARTA FINALE • ACT II: FIFTY-MILE AURORA & VIENNA COFFEE"
        ),
      bg: "parade",
      music: "jazz",
      lines: () => [
        {
          cg: "cg_marta_romance",
          clearStage: true,
          flash: "rgba(162, 155, 254, 0.92)",
          sfx: "geiger",
          protagMood: L("Володар стратосфери", "Lord of the Stratosphere"),
          text: L(
            "Наші міцно переплетені долоні одним рішучим рухом до упору вганяють важкі мідні ножі рубильника в контактні губки — і беззвучний сліпучий стовп кришталево-фіолетового світла б'є з громовідводу старої дзвіниці просто в заряджену сонячною бурею стратосферу! Упродовж тридцяти перехопливих, неземних хвилин все нічне небо над скляною вежею «Бімби-1» розгортається п'ятдесятимильними смарагдовими й фіалковими завісами безпечного штучного полярного сяйва!",
            "Our tightly intertwined hands drive the heavy copper blades of the master knife-switch home in one decisive stroke—and a noiseless pillar of crystalline violet light shoots from the ancient belltower spire straight into the storm-charged stratosphere! For thirty breathtaking, unearthly minutes, the entire night sky above Bimba-1's glowing glass tower unfurls into shimmering fifty-mile curtains of harmless emerald and violet artificial aurora!"
          )
        },
        {
          speaker: "marta",
          text: L(
            "Щасливо вчепившись обома руками в рукав мого піджака на високому парапеті, Марта сміється так дзвінко й вільно, що її сніжно-біле каре світиться смарагдовими відблисками неба — а точнісінько їй у такт мідна еспресо-кавоварка за нашою спиною вибухає переможним паровим акордом у ля-бемоль мажорі!",
            "Clinging joyously to my coat sleeve along the high stone parapet, Marta laughs so bright and unchained that emerald sky-ribbons shimmer across her snowy-white bob—while right on cue behind us, her copper espresso percolator erupts into triumphant A-flat major steam chords!"
          )
        },
        {
          speaker: "marta",
          text: L(
            "«Поглянь на зеніт, Петре! П'ятдесят миль чистого збудженого кисню й азоту — жодної обпаленої соснової глиці, зате знизу в залі бойові обмотки „Бімби-1“ щойно тихо переплавилися на найдорожчий у світі підігрівач для чаю!»",
            "\"Look straight at the zenith, Petro! Fifty miles of pure excited oxygen and nitrogen—not a single singed pine needle anywhere, while downstairs Bimba-1's primary weapon windings just fused themselves peacefully into the world's grandest tea warmer!\""
          )
        },
        {
          cg: null,
          stage: {
            left: {
              char: "zubov",
              mood: L("Містичний переляк", "Superstitious Panic"),
              emote: "😱"
            },
            right: {
              char: "marta",
              mood: L("Поважна експертка", "Solemn Containment Expert"),
              emote: "🥽"
            }
          },
          text: L(
            "Коли ми статечно спускаємося на парадний плац Зарічного-404 біля зупиненого спецпоїзда, генерал-лейтенант Зубов і троє блідих московських уповноважених задкують по гравію, хапаючись за кашкети: нешкідливі вогні святого Ельма змушують золоту канитель на їхніх погонах тоненько бриніти в до-дієзі.",
            "By the time we descend with crisp dignity onto Zarechny-404's parade square beside the halted salon car, General-Lieutenant Zubov and three ashen Moscow commissioners are backing across the gravel clutching their caps as harmless coronal Saint Elmo's fire sets their gold epaulets humming softly in C-sharp."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Крижана академічна серйозність", "Grave Academic Authority"),
          text: L(
            "Поправивши запасні латунні окуляри на чолі, я карбую кожне слово з непохитністю київського професора: «Товариші члени Комісії, прошу зберігати абсолютну нерухомість. Уральська геомагнітна сингулярність увійшла в гіпермінковську інверсію Четвертого виміру. Ще сорок хвилин без екранування — і ми не виключаємо спонтанного утворення антиматерії безпосередньо у ваших формених штанях».",
            "Adjusting the spare brass goggles upon my brow, I address the delegation with the gravitas of a Kyiv department chair. \"Comrade Commissioners, kindly remain motionless. The Ural geomagnetic singularity has entered acute hyper-Minkowski Fourth-Dimensional inversion. Forty further minutes unshielded risks spontaneous antimatter condensation directly inside your regulation trousers.\""
          )
        },
        {
          speaker: "zubov",
          text: L(
            "Генерал Зубов з жахом переводить погляд зі своєї тихенько дзижчачої пряжки на смарагдові стовпи посеред липневого неба: «Антиматерії... у штанях?! Секретарю! Негайно неси сюди червону папку міжнародного коридору, поки нашу комісію не вивернуло в неевклідову геометрію!»",
            "General Zubov stares in sheer existential horror from his softly buzzing belt buckle up toward the emerald curtains rippling across the July stars. \"Antimatter... in our trousers?! Adjutant! Bring the crimson diplomatic transit ledger this instant before the entire committee inverts into non-Euclidean geometry!\""
          )
        },
        {
          sfx: "stamp",
          stage: {
            center: {
              char: "marta",
              mood: L("Прихована тріумфальна усмішка", "Concealed Triumphant Grin"),
              emote: "📜"
            }
          },
          text: L(
            "Перелякані перспективою «антиматерії у штанях», московські ревізори просто на капоті штабного автомобіля штампують нам безстрокові дипломатичні мандати нейтрального коридору через Фінляндію та Швецію до Цюриха — призначаючи доктора Болбочана й спеціаліста Ліндеманн надзвичайними уповноваженими зі стабілізації світового ефіру!",
            "Terrified of antimatter trousers, Moscow's commissioners lean straight over a staff-car fender and rubber-stamp unrestricted neutral-corridor diplomatic passes via Finland and Sweden to Zurich—appointing Dr. Bolbochan and Specialist Lindemann Plenipotentiary Wardens of Global Aether Containment on the spot!"
          )
        },
        {
          stage: {
            left: {
              char: "valeria",
              mood: L("Потайне схвалення", "Covert Fond Farewell"),
              emote: "🔏"
            },
            right: {
              char: "sofiya",
              mood: L("Теплі обійми на прощання", "Warm Parting Embrace"),
              emote: "🍒"
            }
          },
          speaker: "sofiya",
          text: L(
            "У смарагдовій півтіні дерев'яного перону Валерія мовчки, з ледь помітною теплою усмішкою в кутиках губ прикладає свій особистий контррозвідувальний сургуч до наших дорожніх валіз, а розчулена Софія міцно обіймає Марту за плечі й вкладає їй до рук теплий лляний вузлик гарячих вишневих пиріжків разом із врятованими празькими зошитами: «Бережіть одне одного й своє світло далеко за морем, любі мої друзі».",
            "In the emerald-lit shadow of the timber depot platform, Valeria silently presses her personal counter-intelligence wax seal onto our traveling bags with the faintest warm smile at the corners of her lips, while deeply moved Sofiya hugs Marta close and tucks a warm linen bundle of sour-cherry pirozhki beside her saved Prague notebooks: \"Guard each other and your bright light across the sea, my dearest friends.\""
          )
        },
        {
          music: "tender",
          clearStage: true,
          protagMood: L("Солоний вітер волі", "Salt Breeze of Freedom"),
          text: L(
            "Минає два благословенні тижні далеких доріг і прикордонних перонів. Далеко за останньою дерев'яною вартовою вежею й останнім променем табірного прожектора білобокий нейтральний шведський пароплав м'яко й неквапливо ріже посріблені повним місяцем хвилі вільного Балтійського моря, де свіже повітря пахне лише чистими солоними бризками, корабельною сосновою смолою та безкраїм мирним обрієм.",
            "Two blessed weeks of long rails and border platforms pass. Far beyond the last timber watchtower and final sweep of camp searchlights, a white-hulled neutral Swedish steamer cuts smoothly through moon-silvered swells of the free Baltic Sea, where the night air smells only of clean salt spray, shipboard pine tar, and boundless peaceful horizon."
          )
        },
        {
          stage: {
            center: {
              char: "marta",
              mood: L("Чотирнадцять годин мирного сну", "Fourteen Hours of Peaceful Sleep"),
              emote: "🌙"
            }
          },
          text: L(
            "Загорнувшись у моє сукняне пальто на затишній тиковій лаві верхньої палуби, двадцятидворічна Марта вперше за шість довгих років скидає з плечей свою високовольтну варту — і безпробудно, без жодного кошмару спить чотирнадцять годин поспіль, довірливо притиснувшись теплою щокою до мого плеча, з латунними окулярами на колінах.",
            "Wrapped inside my heavy wool overcoat on a sheltered teak bench along the upper deck, twenty-two-year-old Marta finally lays down six long years of high-voltage vigilance—sleeping fourteen peaceful, dreamless hours straight with her warm cheek nestled trustingly against my shoulder and her brass goggles resting safely in her lap."
          )
        },
        {
          text: L(
            "Коли золотий балтійський світанок заливає білі поручні палуби лагідним трояндовим сяйвом, а над щоглою срібляться перші чайки нейтральної Швеції, ввічливий літній стюард нечутно ставить перед нами на низький столик дві тонкі порцелянові філіжанки справжньої густої віденської кави під високою шапкою збитих вершків із корицею.",
            "As golden Baltic daybreak washes the white promenade railings in gentle rose-amber light and the first gulls of neutral Sweden wheel silver above the mast, an elderly steward quietly sets two fine porcelain cups of rich dark Vienna coffee crowned with whipped cream and fragrant cinnamon upon our table."
          )
        },
        {
          stage: {
            center: {
              char: "marta",
              mood: L("Сонне щастя й аромат арабіки", "Sunlit Bliss & Real Arabica"),
              emote: "☕"
            }
          },
          speaker: "marta",
          text: L(
            "Від забутих пахощів свіжосмаженої арабіки Марта кумедно ворушить носом уві сні, розплющує ясні сонні фіалкові очі, солодко потягується на морському сонці й підводиться навшпиньки, щоб ніжно поцілувати краєчок моїх вусів: «Доброго ранку у вільному світі, мій пане докторе... Боже милий, та це ж не табірний смажений жолудь, це справжня віденська кава!»",
            "Stirring in her sleep at the long-forgotten aroma of freshly roasted Arabica, Marta wrinkles her nose adorably, blinks clear sleep-soft violet eyes in the marine sunshine, and rises to kiss the corner of my mustache. \"Good morning in the free world, my dear Herr Doktor... Good heavens, that isn't camp-roasted acorn—that is genuine Vienna coffee!\""
          )
        },
        {
          speaker: "marta",
          text: L(
            "Зробивши перший благоговійний ковток із блискучими на довгих віях сльозами тихої радості, вона дбайливо дістає батьків срібний празький кишеньковий годинник, неквапно заводить тугу пружину до чистого кришталевого передзвону над водою й розгортає поруч свіжий кремовий зошит для нашої першої вільної від цензорів наукової праці.",
            "After one reverent sip with bright tears of quiet joy sparkling along her lashes, she carefully draws out her father's silver Prague pocket watch, winds its mainspring until the crystalline Bohemian chime rings clear across the water, and opens a fresh cream notebook beside our cups for our first uncensored treatise."
          )
        },
        {
          cg: "cg_marta_romance",
          clearStage: true,
          sfx: "heart",
          protagMood: L("Вільне небо Києва і Праги", "Free Skies of Kyiv & Prague"),
          text: L(
            "На чистій титульній сторінці статті «Про стоячі гармоніки іоносфери та вільні горизонти квантового поля» Марта довірливо накриває мою долоню своєю теплою рукою, і ми разом виводимо чорнильним пером єдину незламну присвяту: «Золотому Києву і старій Празі — до світлого дня, коли кожен годинник битиме на волі».",
            "Across the clean title leaf of our first free quantum electrodynamics paper—*On Ionospheric Standing-Wave Harmonics and Unbounded Field Horizons*—Marta folds her warm hand trustingly over mine as our fountain pen inscribes one enduring dedication side by side: *To golden Kyiv and old Prague, until every clock chimes free.*"
          )
        }
      ],
      ending: "marta_end"
    },

    // =========================================================================
    // 3. KLAVDIYA 'KLAVA' ZAITSEVA — ACT I: THE JUNCTION 19 HEIST BLUEPRINT
    // =========================================================================
    finale_klava_1: {
      chapter: () =>
        L(
          "ЛИПЕНЬ 1944 • ФІНАЛ КЛАВИ • АКТ I: КРЕСЛЕННЯ РОЗ'ЇЗДУ №19",
          "JULY 1944 • KLAVA FINALE • ACT I: BLUEPRINT OF JUNCTION 19"
        ),
      bg: "boiler",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Нічна змова під джаз", "Midnight Jazz Conspiracy"),
          text: L(
            "Пізня ніч сьомого липня тисяча дев'ятсот сорок четвертого року. У теплому цегляному підземеллі за другим паровим котлом тихо догорають багряні антрацитові жарини, пахне сухим вугіллям і вишневим цвітом, а на старому латунному патефоні Клави напівпрозорий блакитний рентген черепа м'яко й затишно шурхотить приглушеною золотою трубою Дюка Еллінгтона.",
            "Late on the night of July seventh, nineteen forty-four. Deep inside the warm brick sub-basement behind Furnace Two, crimson anthracite embers glow quietly amid the scent of dry coal and cherry cordial while a translucent cyan skull-X-ray record spins Duke Ellington's muted golden horn softly atop Klava's vintage brass gramophone."
          )
        },
        {
          stage: {
            center: {
              char: "klava",
              mood: L("План великого перехоплення", "Master Heist Blueprint"),
              emote: "📻"
            }
          },
          text: L(
            "На двох перевернутих ленд-лізівських ящиках Клавдія Зайцева розстелила здобуту залізничну схему Транссибірської магістралі, притиснувши кути чотирма латунними гільзами й двома кришталевими чарками густої вишневої наливки.",
            "Across two upturned Lend-Lease pine crates, Klavdiya 'Klava' Zaitseva has spread a stolen Trans-Siberian railway dispatch map, weighting its four corners with brass shell casings and two cut-glass tumblers of dark sour-cherry cordial."
          )
        },
        {
          speaker: "klava",
          text: L(
            "Вона постукує нігтем по червоному олівцевому колу за сорок кілометрів на схід від нашої долини: «Вісім місяців я підгодовувала нічних телеграфістів уздовж північної колії шоколадом і тютюном, Петре Миколайовичу. І сьогодні о десятій вечора мій короткохвильовий приймач нарешті зловив той самий шифр».",
            "She taps one lacquered fingernail against a red grease-pencil circle forty kilometers east of our valley. \"For eight straight months I kept night telegraphists along the northern trunk line supplied with chocolate and tobacco, Petro Mykolaiovych—and at ten tonight my shortwave receiver finally caught the cipher I promised you.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Завмерле серце", "Stilled Heartbeat"),
          text: L(
            "Я схиляюся над жовтим колом ліхтаря, і подих перехоплює в горлі від машинописного рядка на цигарковому бланку: «Ешелон паровозоремонтної колони Дальбуду №47, вагон четвертий — в'язень-механік №8814 Болбочан Микола Григорович. Стоянка під водонапірною вежею Роз'їзду №19 завтра опівночі — двадцять дві хвилини».",
            "I lean into the amber lantern glow, my breath catching hard at a carbon-typed line across onion-skin dispatch paper: *Dalstroy Locomotive-Repair Echelon No. 47, Car Four — Prisoner-Mechanic #8814 Mykola Hryhorovych Bolbochan. Water-tower halt at Trans-Siberian Junction 19 tomorrow midnight: twenty-two minutes.*"
          )
        },
        {
          text: L(
            "Кінчиками пальців я торкаюся батькового імені, яке одинадцять зим поспіль губилося за крижаними етапами Колими після страшного тридцять третього року. У тиші котельні чути лише рівне шипіння пари в мідних трубах і повільний стукіт власного пульсу у скронях.",
            "My fingertips brush my father's typed surname—lost for eleven bitter winters across Kolyma's frozen sidings since the terrible famine year of thirty-three. In the hush of the boiler vault only steam whispering through copper pipes and the steady hammer of my own pulse fill the dark."
          )
        },
        {
          sfx: "stamp",
          speaker: "klava",
          text: L(
            "Клава викладає поверх карти перший козир — важку гербову печатку Держбезпеки в оксамитовому футлярі: «Дивись сюди, красунчику. Майор Воронова сьогодні перед перезміною дуже демонстративно „загубила“ свій особистий штамп спецперевезень на краєчку незамкненого столу — і навіть відвернулася до вікна на цілі три хвилини».",
            "Klava sets her first trump card squarely atop the map—a heavy State Security transit seal nested in velvet. \"Look here, handsome. Twenty minutes before shift change today, Major Voronova conspicuously 'misplaced' her personal special-transport stamp on the edge of an unlocked drawer—and stared politely out the window for three full minutes.\""
          )
        },
        {
          stage: {
            left: {
              char: "taras",
              mood: L("Козацька порука", "Cossack Solidarity"),
              emote: "🧥"
            },
            center: {
              char: "klava",
              mood: L("Бездоганна логістика", "Impeccable Logistics"),
              emote: "📦"
            },
            right: {
              char: "bubnov",
              mood: L("Коньяк за накладною", "Ledger-Certified Cognac"),
              emote: "🍾"
            }
          },
          speaker: "taras",
          text: L(
            "З темного переходу нечутно виходять старшина Тарас Чумак і Семен «Балаганов» Бубнов, складаючи на лаву запасні офіцерські шинелі, трафарет «Спецвагон Кремлівського Ремонту» та два ящики тризіркового коньяку. «Шлагбаум на східному перевалі триматимуть мої полтавські хлопці, Петре Миколайовичу, — тихо каже Чумак. — Витягніть батька живим».",
            "Out of the shadowed pipe alley step Starshina Taras Chumak and Semyon 'Balaganov' Bubnov, laying down pressed officer greatcoats, a stenciled *Special Kremlin Repair Car* placard, and two crates of three-star cognac billed as boiler descaler. \"My Poltava lads hold the eastern pass gate until dawn, Petro Mykolaiovych,\" Chumak rumbles quietly. \"Bring your father out alive.\""
          )
        },
        {
          clearStage: true,
          stage: {
            center: {
              char: "klava",
              mood: L("Чорноморський маршрут", "Black Sea Escape Vector"),
              emote: "⚓"
            }
          },
          speaker: "klava",
          text: L(
            "Коли Чумак і розчулений Бубнов стискають мені руку й підіймаються на варту, Клава веде пальцем по карті на південь до звільненого узбережжя: «А за десять миль від Воронцовського маяка, у тихій бухті під Фонтанкою біля визволеної Одеси, вже стоїть на якорі турецька губоловна фелука мого дядька Яші з чистими стамбульськими паперами».",
            "Once Chumak and misty-eyed Bubnov clasp my forearm and slip upstairs to stand guard, Klava traces the southern rail line down to the liberated coast. \"And ten miles past Vorontsov Lighthouse, in a sheltered cove off Fontanka near liberated Odesa, my Uncle Yasha's Turkish sponge-trawler rides at anchor with clean Istanbul papers.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Непорушний київський ключ", "Unbreakable Kyiv Lock"),
          text: L(
            "Я дістаю з внутрішньої кишені латунну логарифмічну лінійку академіка Кравчука: «До півночі я замкну керуючий барабан „Бімби-1“ на дев'яностодев'ятирічний поліноміальний інваріант. Для всіх наших друзів в Об'єкті-404 вона навіки залишиться теплим мирним реактором, який жоден генерал не перетворить на зброю».",
            "I touch Academician Kravchuk's brass slide rule inside my breast pocket. \"Before midnight I will lock Bimba-1's control drum behind a ninety-nine-year polynomial invariant. For every colleague remaining at Object-404, our cylinder stays a warm, peaceful sanctuary reactor that no general on earth can weaponize.\""
          )
        },
        {
          music: "tender",
          stage: {
            center: {
              char: "klava",
              mood: L("Знята одеська броня", "Teasing Armor Dropped"),
              emote: "💚"
            }
          },
          text: L(
            "Остання нота рентгенівської платівки тихо тане під голкою. Клава береться налити нам вишневої наливки, але вперше за чотири пори року її безтурботна одеська бравада дає тріщину — шийка карафки ледь чутно дзенькає об край кришталевої чарки в її пальцях.",
            "The final piano chord on the cyan X-ray disc fades beneath the stylus. Klava reaches to pour the cherry cordial, yet for the first time across four seasons her effortless Odesa bravado falters—the crystal decanter neck chiming faintly against the rim in her trembling fingers."
          )
        },
        {
          speaker: "klava",
          text: L(
            "Вона ставить карафку на ящик і дивиться на мене відкритими морсько-зеленими очима без жодного жарту: «Усе життя на Молдаванці я знала одне правило, Петре: нікому не вір і тримай валізу спакованою. А потім побачила людину під статтею п'ятдесят вісім, яка посеред крижаного Уралу рятує кожного — від переляканого аспіранта до приблудного кота».",
            "She sets the decanter down and meets my gaze with unguarded sea-green eyes stripped of every jest. \"All my life on Moldavanka I lived by one rule, Petro: trust nobody and keep your valise packed. Then I watched a prisoner under Article Fifty-Eight spend four Ural seasons shielding everyone around him—from a frightened grad student to a stray monastery cat.\""
          )
        },
        {
          speaker: "klava",
          text: L(
            "Клава робить повільний крок уперед — так близько, що тонкий аромат чорноморської білої акації змішується з живим теплом розжареної цегляної печі — і довірливо кладе гарячу долоню мені просто на серце: «Завтра опівночі на глухому Роз'їзді №19 дозволь впертій одеській дівчині вкрасти для порядної людини рідного батька з лабет Колими... і вже назавжди залишити собі цього нестерпно благородного вусатого фізика».",
            "Klava takes one unhurried step closer—near enough that her Black Sea white-acacia perfume mingles with the living warmth of Furnace Two's brickwork—and lays her warm palm directly over my heart. \"Tomorrow at midnight out at lonely Junction 19, let a stubborn Odesa girl steal a good man's father back from Kolyma's jaws... and keep this impossibly noble mustachioed physicist for herself forever.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибока чоловіча ніжність", "Fierce Quiet Devotion"),
          text: L(
            "Я бережно накриваю її пальці на своїх грудях, відчуваючи, як швидко б'ється її відважне серце, і м'яко проводжу великим пальцем по її теплій щоці: «Клавдіє... за одинадцять чорних років ніхто на всій землі не подарував мені навіть тіні надії знову почути живий батьків голос. Хоч би до яких далеких берегів попливла дядькова фелука за вільним Чорним морем — мій єдиний дім віднині там, де смієтеся ви».",
            "I fold my hand tenderly over hers against my coat, feeling the rapid beat of her fearless heart, and brush my thumb gently along her warm cheek. \"Klavdiya... across eleven dark years nobody on earth gave me even the faintest shadow of hope of hearing my father's living voice again. To whatever distant shore your uncle's trawler sails beyond the free Black Sea, my only home from this night forward is wherever I hear your laugh.\""
          )
        },
        {
          text: L(
            "Десь далеко за високим монастирським муром нічний вантажний паровоз подає протяжний, кличний гудок у темній уральській долині. Клава охайно згортає залізничну схему Роз'їзду №19 поверх пурпурової гербової печатки Воронової, підіймає перед нами обидві кришталеві чарки рубінової вишневої наливки й мовчки чекає мого останнього слова, щоб розпочати найзухваліше нічне викрадення в усій історії таборів Дальбуду.",
            "Far beyond the high monastery ramparts a night freight locomotive sends a long, summoning whistle echoing down the dark Ural valley. Klava folds the railway blueprint of Junction 19 neatly around Major Voronova's purple seal, lifts both cut-glass tumblers of ruby sour-cherry cordial between us, and awaits my final word to launch the most audacious midnight train heist in all Dalstroy camp history."
          )
        }
      ],
      choicePrompt: () =>
        L(
          "Замкніть «Бімбу-1» київським ключем і вирушайте з Клавою на Роз'їзд №19!",
          "Lock Bimba-1 behind your Kyiv key and ride out to Junction 19 with Klava!"
        ),
      choices: () => [
        {
          label: L(
            "Поцілувати її пальці мов чорноморський князь, увімкнути 99-річний замок Кравчука й викрасти батьків вагон!",
            "Kiss her fingertips like a Black Sea prince, engage the 99-year Kravchuk lock, and hijack your father's train car!"
          ),
          tag: L("Велика одеська операція 💗💗", "The Great Odesa Heist 💗💗"),
          effects: { affection: { klava: 20 }, dignity: 15 },
          next: "finale_klava_2"
        },
        {
          label: L(
            "Пригорнути Клаву до серця, випити вишневу наливку за Одесу та Київ і рушити в ніч по в'язня №8814!",
            "Draw Klava close against your heart, toast Odesa and Kyiv in cherry cordial, and ride into the night for Prisoner #8814!"
          ),
          tag: L("Клятва під рентгенівський свінг 💗🎷", "Vow Under X-Ray Swing 💗🎷"),
          effects: { affection: { klava: 20 }, dignity: 15 },
          next: "finale_klava_2"
        }
      ]
    },

    // =========================================================================
    // 4. KLAVDIYA 'KLAVA' ZAITSEVA — ACT II: JUNCTION 19 & BLACK SEA SUNRISE
    // =========================================================================
    finale_klava_2: {
      chapter: () =>
        L(
          "ЛИПЕНЬ 1944 • ФІНАЛ КЛАВИ • АКТ II: РОЗ'ЇЗД №19 І ЧОРНОМОРСЬКИЙ СВІТАНОК",
          "JULY 1944 • KLAVA FINALE • ACT II: JUNCTION 19 & BLACK SEA DAWN"
        ),
      bg: "town",
      music: "jazz",
      lines: () => [
        {
          protagMood: L("Крижана витримка перед кидком", "Steel Poise in the Mist"),
          text: L(
            "Рівно опівночі восьмого липня на продутому крижаним північним вітром глухому Транссибірському Роз'їзді №19 густо клубочиться сивий гірський туман і пахне мокрим залізом та березовим димом. Під старою дерев'яною водонапірною вежею з важким, протяжним сичанням парових гальм повільно зупиняється темний ешелон паровозоремонтної колони Дальбуду.",
            "Precisely at midnight on July eighth, grey mountain mist curls thick across windswept Trans-Siberian Junction 19, smelling of wet iron rails and birch smoke. Beneath the dripping timber water tower, the dark Dalstroy locomotive-repair echelon grinds to a slow, hissing halt of steam brakes."
          )
        },
        {
          sfx: "stamp",
          stage: {
            center: {
              char: "klava",
              mood: L("Неперевершений одеський апломб", "Unstoppable Odesa Nerve"),
              emote: "📋"
            }
          },
          text: L(
            "У хвацько накинутій на плечі офіцерській шинелі старшини Чумака безстрашна Клава виходить просто в сліпучий промінь паровозного прожектора біля нашого заздалегідь причіпленого «Спецвагона Кремлівського Ремонту» й владно простягає промерзлому начальнику конвою спеціальний наказ із великою пурпуровою гербовою печаткою майора Воронової.",
            "Draped boldly in Starshina Chumak's crisp officer greatcoat beside our pre-coupled *Special Kremlin Repair Car*, fearless Klava strides straight into the blinding locomotive headlamp beam and hands the shivering convoy sergeant a priority transfer mandate bearing Major Voronova's large purple State Security seal."
          )
        },
        {
          speaker: "klava",
          text: L(
            "Перш ніж сонний сержант встигає кліпнути над грізним сургучем, Клава киває на два перекладені соломою ящики тризіркового коньяку: «Особиста подяка Наркомату шляхів сполучення за пильність у північну зміну, товаришу старший сержанте. Відмикайте четвертий вагон — механіка №8814 негайно забирає спецбригада!»",
            "Before the bleary sergeant can squint twice at the menacing wax crest, Klava gestures toward two straw-packed crates of three-star cognac. \"Personal gratitude from the Commissariat of Railways for northern night duty, Comrade Senior Sergeant. Unlock Car Four at once—Kremlin Special Repair is requisitioning Mechanic #8814!\""
          )
        },
        {
          music: "tender",
          clearStage: true,
          protagMood: L("Тремтіння ліхтаря в руці", "Trembling Lantern Beam"),
          text: L(
            "Два ящики коньяку й залізна одеська витримка розтоплюють пильність охорони за дванадцять секунд. Важкий засув клацає, чавунні коліщатка теплушки зі скреготом відкочують двері вбік, і я підіймаю латунний штормовий ліхтар у темне нутро вагона, де пахне мастилом, вугіллям і сирою соломою.",
            "Two crates of cognac and pure Odesa nerve dissolve the escort's caution in twelve seconds flat. The iron padlock clicks open, the heavy boxcar door rumbles back along its rusted track, and I raise my brass storm lantern into the dim interior smelling of axle grease, coal smoke, and damp straw."
          )
        },
        {
          text: L(
            "Біля розібраного парового клапана у латаній арештантській ватянці сидить схудлий, але широкоплечий літній залізничник — глибокі зморшки коло добрих сірих очей і ті самі сріблясті козацькі вуса київського машиніста першого класу. Прикривши очі шкарубкою долонею від світла ліхтаря, Микола Болбочан хрипко шепоче по-українськи: «Петрику?..»",
            "Beside a disassembled steam valve in a patched prisoner's jacket sits a gaunt, broad-shouldered older railwayman—deep lines around kind grey eyes and the unmistakable silver handlebar mustache of a Kyiv master locomotive engineer. Shading his eyes with a calloused palm against my lantern, Mykola Bolbochan whispers hoarsely in Ukrainian: *\"Petryk...?\"*"
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Одинадцять зим розтанули", "Eleven Winters Shattered"),
          text: L(
            "Одинадцять крижаних років розсипаються за один вдих: поставивши ліхтар на буферний брус, я вистрибую в теплушку й щосили пригортаю батька до грудей — відчуваючи, як його худі, загрубілі від заліза пальці судорожно стискають лацкани моєї шинелі: «Це я, тату... Живий. Ми забираємо тебе додому».",
            "Eleven frozen winters shatter in a single breath. Setting the lantern on the buffer beam, I swing up into the boxcar and hold my father fiercely against my chest—feeling his thin, iron-calloused fingers grip my coat lapels in disbelief. \"It is me, Father... alive. We are taking you home.\""
          )
        },
        {
          stage: {
            center: {
              char: "klava",
              mood: L("Вологі морсько-зелені очі", "Misty Sea-Green Eyes"),
              emote: "💗"
            }
          },
          speaker: "klava",
          text: L(
            "Внизу на гравійному насипі Клава високо підіймає комір шинелі, сердито змахує кісточкою пальця непрохану сльозу зі своїх морсько-зелених очей і бурмоче півголосом: «От клятий транссибірський вугільний пил, завжди летить просто у вічі... Швидше до купе, хлопці, поки конвой не допив першу пляшку!»",
            "Down on the gravel embankment, Klava turns up her greatcoat collar, fiercely brushes a knuckle across shimmering sea-green eyes, and mutters under her breath, \"Confounded Trans-Siberian coal dust always blows straight into a girl's lashes... Quick into the coupe, boys, before the escort finishes bottle one!\""
          )
        },
        {
          text: L(
            "Вже за десять хвилин наш відчеплений спецвагон із власним маневровим паровозом виходить на південну магістраль за зеленим семафором. У теплому купе батько, загорнутий у в'язаний плед Софії, гріє долоні об склянку гарячого чаю в срібному підскляннику й не зводить із нас щасливого погляду.",
            "Ten minutes later our switched repair car glides onto the southbound trunk line beneath an open green semaphore. Inside the heated compartment, wrapped warmly in Sofiya's knitted wool blanket, my father cradles steaming sweet tea in a silver podstakannik and gazes at us both in quiet wonder."
          )
        },
        {
          clearStage: true,
          protagMood: L("Подих південного степу", "Breath of Southern Steppe"),
          text: L(
            "П'ять діб перестуку коліс несуть нас геть із північної тайги крізь залиті сонцем українські степи, де у відчинене вікно вривається дух полину, чебрецю й стиглої пшениці — аж поки зоряної липневої ночі за визволеною Одесою ми не спускаємося крейдяною стежкою бухти під Фонтанкою на борт дядькової фелуки «Марічка».",
            "Five days of rhythmic southern rails carry us out of northern pines across sun-drenched Ukrainian steppe fragrant with wormwood, wild thyme, and ripening wheat—until on a starlit July night past liberated Odesa we slip down Fontanka cove's chalk path aboard Uncle Yasha's waiting sponge-trawler *Marichka*."
          )
        },
        {
          cg: "cg_klava_romance",
          clearStage: true,
          sfx: "heart",
          protagMood: L("Золотий світанок волі", "Golden Sunrise of Freedom"),
          text: L(
            "Світанок розливається розплавленим золотом і трояндовим сяйвом над безкраїм Чорним морем! Далеко за кормою біла колона Воронцовського маяка тане в ранковому серпанку, теплий південний бриз напинає косе вітрило, а на палубному патефоні Клави виблискує сонцем перша з шести блакитних рентгенівських платівок свінгу!",
            "Dawn spills molten gold and rose radiance across the open Black Sea! Far astern, the white pillar of Odesa's Vorontsov Lighthouse melts into morning haze while a warm southern breeze fills our lateen sail and the first of six translucent cyan X-ray swing records gleams spinning on Klava's brass deck gramophone!"
          )
        },
        {
          speaker: "klava",
          text: L(
            "Спершись на лакований планшир у легкій шовковій блузі під морським вітром, який грається її темними кучерями, Клава розливає рубінову вишневу наливку в три чарки й дзвінко сміється під соло саксофона: «Двоє вусатих Болбочанів на одній палубі — рятуйся, Середземне море!»",
            "Leaning against the varnished gunwale in a sea-breeze silk blouse with dark curls tumbling across her shoulders, Klava pours ruby sour-cherry cordial into three glasses and laughs brightly over the saxophone solo: \"Two Bolbochan mustaches on one deck—heaven help the Mediterranean!\""
          )
        },
        {
          text: L(
            "Микола Григорович, на чиїх обвітрених північними вітрами щоках під ласкавим морським сонцем уже проступає живий здоровий рум'янець, поважно підкручує свої срібні козацькі вуса точнісінько навпроти моїх, сьорбає духмяної вишнівки — і негайно вступає зі мною в запеклу, щасливу інженерну суперечку про тепловий коефіцієнт Карно корабельних парових машин подвійного розширення проти ермітових матриць Кравчука!",
            "Mykola Hryhorovych—healthy color already returning to his northern-weathered cheeks beneath the caressing marine sun—strokes his silver Cossack handlebar mustache directly across from mine, savors one sip of cherry cordial, and promptly launches into a joyous engineering debate over Carnot efficiency in compound marine steam engines versus Kravchuk Hermitian matrices!"
          )
        },
        {
          speaker: "klava",
          text: L(
            "Клава м'яко й ніжно торкається своєю кришталевою чаркою моєї, щільно притуляючись теплим плечем до мого боку, а її бездонні морсько-зелені очі світяться спокійною ранковою любов'ю: «От бачиш, я чесно дотримала обох половин нашого таємного договору з Молдаванки, мій Петре. Твій батько живий-здоровий сперечається з тобою про термодинаміку на теплому сонці — а найкращий у світі фізик віднині назавжди мій».",
            "Klava clinks her cut-glass tumbler gently against mine, pressing her warm shoulder close along my side while her fathomless sea-green eyes shine with tranquil morning love. \"There now—I kept both halves of our secret Moldavanka bargain fair and square, my Petro. Your father is alive in the sunshine arguing thermodynamics with you, and the finest physicist on earth belongs to me for good.\""
          )
        },
        {
          protagMood: L("Жодного дроту навіки", "Zero Barbed Wire Forever"),
          text: L(
            "Я міцно обіймаю її за гнучку талію під радісний перегук білих чорноморських мартинів над прозорою бірюзовою хвилею: попереду перед нашим носом лежить лише теплий південний вітер свободи, шість блакитних рентгенівських платівок свінгу під високим відкритим небом, солодка домашня вишнева наливка, двоє незламних вусатих Болбочанів і жодного метра іржавого колючого дроту до самого кінця віку.",
            "I wrap my arm securely around her waist beneath the bright cries of white Black Sea gulls wheeling above crystal-turquoise swells: ahead of our bow lie only warm southern winds of liberty, six cyan X-ray swing records spinning under boundless sky, sweet homemade cherry cordial, two unbowed Bolbochan mustaches, and not one inch of rusted barbed wire forevermore."
          )
        }
      ],
      ending: "klava_end"
    },

    // =========================================================================
    // 5. GRAND SYNDICATE SECRET ROUTE — ACT I: THE QUARANTINE CHARTER OF 404
    // =========================================================================
    finale_syndicate_1: {
      chapter: () =>
        L(
          "ТАЄМНИЙ ФІНАЛ • СИНДИКАТ ВІЧНОЇ БІМБИ • АКТ I: КАРАНТИННА РЕСПУБЛІКА",
          "SECRET FINALE • GRAND SYNDICATE • ACT I: THE CHERENKOV QUARANTINE CHARTER"
        ),
      bg: "lab",
      music: "cossack",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Урочисте скликання", "Extraordinary Plenary Convocation"),
          text: L(
            "Рівно опівночі восьмого липня тисяча дев'ятсот сорок четвертого року під високими стародавніми цегляними склепіннями монастирської ізотопної зали «Бімба-1», залитими лагідним, спокійним блакитним сяйвом Черенкова, на таємне пленарне засідання збирається вся наша велика, випробувана хуртовинами й літніми грозами незламна родина чотирьох сезонів Об'єкта-404.",
            "At the stroke of midnight on July eighth, nineteen forty-four, beneath the soaring brick vaults of Monastery Isotope Hall Bimba-1 bathed in tranquil cyan Cherenkov light, our entire blizzard-tested, storm-forged four-season family of Object-404 gathers in secret extraordinary plenary session."
          )
        },
        {
          stage: {
            left: {
              char: "sofiya",
              mood: L("Шипшинове шампанське", "Pouring Rosehip Champagne"),
              emote: "🌸"
            },
            center: {
              char: "valeria",
              mood: L("Гербова печатка напоготові", "Holding Quarantine Seal"),
              emote: "📋"
            },
            right: {
              char: "klava",
              mood: L("Рентгенівський джаз", "Spinning Bone-Jazz"),
              emote: "🎶"
            }
          },
          text: L(
            "Біля центрального дубового столу Софія розливає ігристе шипшиново-медове вино в мірні мензурки, Клава готує святкову блакитну платівку на патефоні, а майор Валерія Воронова стоїть із важкою гербовою печаткою Держбезпеки над свіжовіддрукованим багряним статутом.",
            "Around the central oak table Sofiya pours sparkling rosehip-and-honey cordial into laboratory beakers, Klava cues a celebratory cyan X-ray disc on her portable gramophone, and Major Valeria Voronova stands poising her heavy brass State Security seal above a freshly typed crimson charter."
          )
        },
        {
          stage: {
            left: {
              char: "nino",
              mood: L("Гарячі хачапурі з печі", "Carrying Molten Khachapuri"),
              emote: "🧀"
            },
            center: {
              char: "darya",
              mood: L("Лава під однією рукою", "Carrying Banquet Bench"),
              emote: "💪"
            },
            right: {
              char: "marta",
              mood: L("Святковий еспресо-салют", "Caffeinated Jubilee"),
              emote: "⚡"
            }
          },
          speaker: "nino",
          text: L(
            "Крихітна Ніно Кіпіані урочисто вносить дві дерев'яні дошки з паруючими золотими хачапурі по-аджарськи просто з ізотопної сушильної шафи, поки Даша легко несе під однією рукою дубову лаву для гостей, а Марта підкручує полум'я під своєю святковою кавоваркою: «Обережно, друзі, сир тягнеться аж до самого Тбілісі!»",
            "Pint-sized Nino Kipiani marches in balancing two wooden boards of bubbling, molten cheese-and-egg Adjaruli khachapuri fresh from the isotope drying oven, while Darya effortlessly hauls an oak bench under one arm and Marta tends her whistling percolator: \"Careful, friends—this cheese stretches all the way to Tbilisi!\""
          )
        },
        {
          stage: {
            left: {
              char: "lev",
              mood: L("Мудра батьківська гордість", "Paternal Academic Pride"),
              emote: "👓"
            },
            center: {
              char: "rajesh",
              mood: L("Духмяний масала-чай", "Pouring Cardamom Masala Chai"),
              emote: "☕"
            },
            right: {
              char: "gena",
              mood: L("Скромна ретельність", "Humbled Diligence"),
              emote: "📓"
            }
          },
          speaker: "rajesh",
          text: L(
            "Поруч із усміхненим професором Левом Бергером високий сяючий доктор Раджеш розливає пряний кардамоновий масала-чай у чотирнадцять порцелянових чашок, а подорослішалий аспірант Гена охайно розкладає копії протоколу без жодної хвалькуватої згадки про Больцмана: «Пийте гарячим, друзі — сьогодні навіть уральська ніч пахне вільним літом!»",
            "Beside smiling Professor Lev Berger, beaming Dr. Rajesh pours fragrant cardamom masala chai into fourteen porcelain cups while humbled Aspirant Gena neatly distributes protocol copies without a single boast about refuting Boltzmann: \"Drink while it steams, friends—tonight even the Ural night smells of free summer!\""
          )
        },
        {
          stage: {
            left: {
              char: "ostap",
              mood: L("Вільне українське слово", "Uncensored Slovo Verse"),
              emote: "📜"
            },
            center: {
              char: "taras",
              mood: L("Варта на перевалі", "Pass Guarded Solid"),
              emote: "🛡️"
            },
            right: {
              char: "bubnov",
              mood: L("Святкові огірочки зі схованки", "Emergency Pickles Unsealed"),
              emote: "🥒"
            }
          },
          sfx: "geiger",
          text: L(
            "Професор Остап викладає на стіл свіжий зшиток поезій на цигарковому папері, виправданий бухгалтер Семен «Балаганов» Бубнов дістає з корпусу старого вольтметра урочисту банку хрумких кропових огірків, старшина Тарас Чумак стає на варті коло дубових дверей — а Товариш Шредінгер у вишитому шарфику вистрибує на головний пульт, задоволено муркочучи в такт лічильнику Гейгера.",
            "Professor Ostap lays a crisp sheaf of onion-skin samizdat verse upon the board, redeemed accountant Semyon 'Balaganov' Bubnov unveils a celebratory jar of crunchy dill pickles from a gutted voltmeter box, Starshina Taras Chumak guards the oak portal—and Comrade Schrödinger leaps onto the main console in his embroidered scarf, purring at exact Geiger cadence."
          )
        },
        {
          clearStage: true,
          speaker: "bolbochan",
          protagMood: L("Гетьман термодинаміки", "Hetman of Thermodynamics"),
          text: L(
            "Піднявшись на латунний місток біля теплого циліндра «Бімби-1», я окидаю поглядом чотирнадцять рідних облич: «Пані та панове, дорогі побратими! Академік Крутов із ганьбою вигнаний за перевал, московська ревізія розбита нашою солідарністю, і сьогодні опівночі ми самі вирішуємо долю нашого дому».",
            "Stepping onto the brass gallery beside Bimba-1's warm cylinder, I look across all fourteen loyal faces. \"Ladies and gentlemen, dear comrades! Academician Krutov has fled across the ridge in disgrace, Moscow's audit shattered against our solidarity, and tonight at midnight we ourselves decree the destiny of our home.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київський математичний замок", "Kyiv Mathematical Key"),
          text: L(
            "Я торкаюся латунної логарифмічної лінійки біля серця: «Керуючий контур „Бімби-1“ віднині назавжди замкнений на ортогональний поліноміальний ключ мого вчителя, київського академіка Михайла Кравчука. Вона даватиме тепло й мирне блакитне світло нашій долині пів століття — але математично нездатна вибухнути в руках жодного тирана».",
            "I tap Kravchuk's brass slide rule over my heart. \"From this hour forward, Bimba-1's control drum stands permanently locked behind an orthogonal polynomial key devised by my Kyiv mentor, Academician Mykhailo Kravchuk. It will warm and light our valley peacefully for fifty years—yet remains mathematically incapable of ever exploding for any tyrant.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Проголошення автономії", "Proclamation of Autonomy"),
          text: L(
            "«Тому від сьогодні ми оголошуємо Об'єкт-404 та містечко Зарічний-404 **П'ятдесятирічною Автономною Черенковською Карантинною Зоною**! Жоден московський комісар не має права наблизитися до нашого перевалу ближче ніж на десять миль — під загрозою негайного гіпербаріонного намагнічування нирок!»",
            "\"Therefore, effective immediately, we proclaim Object-404 and the town of Zarechny-404 a **Fifty-Year Autonomous Cherenkov Quarantine Zone**! Not a single Moscow commissar may step within ten miles of our mountain pass—under grave medical warning of immediate hyper-baryonic kidney magnetization!\""
          )
        },
        {
          stage: {
            left: {
              char: "taras",
              mood: L("Полтавська залізна заслона", "Poltava Iron Barrier"),
              emote: "🚧"
            },
            right: {
              char: "cat",
              mood: L("Суворий котячий контроль", "Strict Feline Inspection"),
              emote: "🐾"
            }
          },
          speaker: "taras",
          text: L(
            "Старшина Чумак басовито регоче й плескає долонею по кобурі: «Мої хлопці з триста дванадцятого батальйону вже приварили на шлагбаумі черепи з блискавками, Петре Миколайовичу! На кожен луб'янський лімузин у нас напоготові спеціальний тріскаючий дозиметр Марти — розвертатимуться швидше за вітер!»",
            "Starshina Chumak bellows a hearty Poltava laugh and claps his holster. \"My lads of the 312th Guard Battalion already welded skull-and-lightning signs across the pass barrier, Petro Mykolaiovych! We've got one of Marta's loudest crackling Geiger boxes wired under the sentry booth to send any Lubyanka limousine spinning back down the mountain!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Вимоги першої категорії", "Category-One Requisitions"),
          text: L(
            "Я розгортаю другий аркуш меморандуму: «А за те, що ми героїчно утримуємо цю загадкову аномалію власними грудьми, Москва зобов'язана щомісяця постачати нам заварні еклери першої категорії, мідні саксофони, свіжі кінострічки, вершковий папір для самвидаву професора Остапа — і негайно перевести сюди головного інженера-залізничника **Миколу Болбочана**!»",
            "I unroll the second leaf of our charter. \"And in recognition of our heroic containment of this terrifying cyan anomaly, Moscow shall ship us monthly quotas of Category-One custard éclairs, brass saxophones, fresh cinema reels, fine rag paper for Professor Ostap's samizdat press—and execute the immediate specialist transfer of master railway engineer **Mykola Bolbochan**!\""
          )
        },
        {
          stage: {
            left: {
              char: "lev",
              mood: L("Тріумф чистої совісті", "Triumph of Conscience"),
              emote: "✨"
            },
            right: {
              char: "rajesh",
              mood: L("Тост вільної науки", "Toast of Free Science"),
              emote: "🫖"
            }
          },
          speaker: "lev",
          text: L(
            "Професор Бергер знімає окуляри й витирає зволожені очі хустинкою: «Вперше на моєму віку граничні умови квантової задачі розв'язано на користь людської гідності, Петре». А Раджеш високо підіймає чашку чаю: «За найвільнішу республіку науки між Києвом, Тбілісі, Прагою та Калькуттою!»",
            "Professor Berger removes his spectacles to dab quietly at shining eyes. \"For the first time in my lifetime, Petro, the boundary conditions of a quantum problem have been solved in favor of human dignity.\" Beside him Rajesh lifts his steaming teacup high: \"To the freest republic of science between Kyiv, Tbilisi, Prague, and Calcutta!\""
          )
        },
        {
          stage: {
            left: {
              char: "gena",
              mood: L("Вірний учень школи", "Devoted Seminar Scholar"),
              emote: "📐"
            },
            right: {
              char: "bubnov",
              mood: L("Віртуоз рахівниці", "Abacus Virtuoso"),
              emote: "🧮"
            }
          },
          speaker: "bubnov",
          text: L(
            "Гена палко випростується: «Клянуся берегти нашу семінарську дошку від будь-якої фальші, Петре Миколайовичу!» А Бубнов натхненно клацає кісточками дерев'яної рахівниці: «Я вже вписав у відомість дванадцять ящиків абхазьких мандаринів і цейлонського чаю як „ізотопні поглиначі нейтронів“!»",
            "Gena stands ramrod-straight with earnest pride: \"I swear to guard our seminar chalkboard from every lie, Petro Mykolaiovych!\" Beside him Bubnov rattles his wooden abacus triumphantly: \"And I have already entered twelve crates of Abkhazian tangerines and Ceylon leaf tea into the Kremlin supply ledger as 'essential neutron moderators'!\""
          )
        },
        {
          sfx: "stamp",
          stage: {
            left: {
              char: "darya",
              mood: L("Оплески на вісімдесят кіло", "Eighty-Kilo Applause"),
              emote: "👏"
            },
            center: {
              char: "valeria",
              mood: L("Пунцова державна рішучість", "Scarlet Official Resolve"),
              emote: "🔏"
            },
            right: {
              char: "marta",
              mood: L("Іскристий захват", "High-Voltage Glee"),
              emote: "⚡"
            }
          },
          speaker: "valeria",
          text: L(
            "Усі чотирнадцять поглядів у блакитній залі звертаються до Валерії. Спалахнувши гарячим рум'янцем аж до кінчиків вух під важкою сріблясто-русою косою, майор Воронова суворо поправляє манжети й офіційно кашляє: «Виключно з державною метою недопущення несанкціонованого витоку просторових квантів за межі Уралу... цілком затверджую!» — і з громовим стуком опускає гербову печатку просто на карантинний декрет!",
            "All fourteen pairs of eyes across the cyan-lit hall turn toward Valeria. Flushing scarlet to the tips of her ears beneath her heavy silver-blonde braid, Major Voronova straightens her cuffs and clears her throat officially: \"Strictly to prevent unauthorized leakage of spatial quanta beyond the Ural perimeter... approved in full!\"—bringing her brass State Security seal down upon the quarantine charter with a thunderous slam!"
          )
        },
        {
          stage: {
            left: {
              char: "sofiya",
              mood: L("Келих за братство", "Cup Raised to Kinship"),
              emote: "🥂"
            },
            center: {
              char: "nino",
              mood: L("Тамада вільної ночі", "Tamada of the Free Night"),
              emote: "🍷"
            },
            right: {
              char: "klava",
              mood: L("Джаз на повну гучність", "Full-Volume Swing"),
              emote: "🎷"
            }
          },
          text: L(
            "У ту ж мить Клава опускає срібну голку патефона на святковий рентгенівський свінг, Ніно високо підіймає гарячий сирний окраєць хачапурі поруч із іскристим шипшиновим вином Софії, віршами Остапа та пряним кардамоновим чаєм Раджеша — і всі чотирнадцять келихів одночасно здіймаються до лагідного блакитного циліндра «Бімби-1» в очікуванні мого першого гетьманського тосту!",
            "That very instant Klava lowers the silver gramophone needle onto jubilant X-ray swing, Nino lifts a golden cheese-rich wedge of molten khachapuri beside Sofiya's sparkling rosehip cordial, Ostap's samizdat verse, and Rajesh's spiced masala chai—and all fourteen vessels rise together toward Bimba-1's gentle cyan cylinder awaiting my inaugural toast!"
          )
        }
      ],
      choicePrompt: () =>
        L(
          "Виголосіть засновницький тост Синдикату Вічної Бімби!",
          "Proclaim the founding toast of the Grand Syndicate of the Eternal Bimba!"
        ),
      choices: () => [
        {
          label: L(
            "Підняти келих за вільну науку, київський ключ Кравчука, всіх шістьох дам серця і наше незламне братство Об'єкта-404!",
            "Raise your glass to free science, Kravchuk's Kyiv key, all six heroines of your heart, and the unbreakable fellowship of Object-404!"
          ),
          tag: L("Слава термодинаміці й любові! 💗🥂", "Glory to Thermodynamics & Love! 💗🥂"),
          effects: {
            dignity: 20,
            affection: { valeria: 10, sofiya: 10, darya: 10, marta: 10, klava: 10, nino: 10 }
          },
          next: "finale_syndicate_2"
        },
        {
          label: L(
            "Погладити Товариша Шредінгера, цокнутися з кожним другом по колу й оголосити Зарічний-404 територією еклерів і джазу!",
            "Stroke Comrade Schrödinger, clink glasses around the entire circle, and proclaim Zarechny-404 a republic of éclairs and jazz!"
          ),
          tag: L("Вічна карантинна вольниця! 🐾🎷", "Eternal Quarantine Sanctuary! 🐾🎷"),
          effects: {
            dignity: 20,
            affection: { valeria: 10, sofiya: 10, darya: 10, marta: 10, klava: 10, nino: 10 }
          },
          next: "finale_syndicate_2"
        }
      ]
    },

    // =========================================================================
    // 6. GRAND SYNDICATE SECRET ROUTE — ACT II: SIX-DEPARTMENT SANCTUARY LIFE
    // =========================================================================
    finale_syndicate_2: {
      chapter: () =>
        L(
          "ТАЄМНИЙ ФІНАЛ • СИНДИКАТ ВІЧНОЇ БІМБИ • АКТ II: ШЕСТИВІДДІЛОВИЙ РАЙ ЗАРІЧНОГО-404",
          "SECRET FINALE • GRAND SYNDICATE • ACT II: THE SIX-DEPARTMENT SANCTUARY"
        ),
      bg: "cafe",
      music: "jazz",
      lines: () => [
        {
          protagMood: L("Недільна ідилія з пломбіром", "Sunday Plombir Serenity"),
          text: L(
            "Теплого сонячного недільного полудня у затишному кафе «Мороженое» на квітучому липовому бульварі Зарічного-404 кришталево виблискують високі срібні креманки вершкового пломбіру під рубіновим вишневим варенням, солодко пахнуть свіжі заварні еклери з шоколадною глазур'ю й гарячий чай, а з кутового репродуктора легко ллється грайливий регтайм Скотта Джопліна.",
            "On a warm sunlit Sunday afternoon inside cozy Café 'Morozhenoye' along Zarechny-404's blooming linden boulevard, tall silver coupes of creamy vanilla plombir drizzled with ruby sour-cherry preserves sparkle beside fresh chocolate-glazed custard éclairs and steaming tea while playful Scott Joplin ragtime lilts from the corner horn."
          )
        },
        {
          stage: {
            left: {
              char: "darya",
              mood: L("П'ять порцій морозива!", "Ordering Five Sundaes!"),
              emote: "🍨"
            },
            center: {
              char: "valeria",
              mood: L("Пунцова над графіком", "Blushing Scarlet Over Roster"),
              emote: "😳"
            },
            right: {
              char: "marta",
              mood: L("Заводний збивач вершків", "Clockwork Cream-Whipper"),
              emote: "⚡"
            }
          },
          text: L(
            "За сусіднім білим мармуровим столиком руда Даша щасливо уминає одразу п'ять подвійних порцій пломбіру з горіхами, Марта через опущені латунні окуляри зосереджено випробовує свій кишеньковий заводний електрозбивач вершків, аж раптом до мого столика карбованим стройовим кроком підходить майор Валерія Воронова з товстою багряною текою «ЦІЛКОМ ТАЄМНО — ОСОБИСТО В РУКИ».",
            "At the neighboring white marble table red-haired Darya beams happily over five double walnut sundaes and Marta intently tests a pocket clockwork cream-whipper through lowered brass goggles—just as Major Valeria Voronova marches up to my booth in crisp parade cadence clutching a thick crimson folder stamped *TOP SECRET — PERSONAL EYES ONLY*."
          )
        },
        {
          sfx: "stamp",
          speaker: "valeria",
          text: L(
            "Залившись густим рум'янцем від комірця до самої коси, Валерія кладе переді мною суворо засекречений **Шестивідділовий Графік Побачень Зарічного-404** — і коли Клава з сусідньої ложі зауважує її подвійну квоту, майор спалахує: «Чому я вписала себе і на п'ятничне кіно, і на недільні еклери?! ПРИВІЛЕЙ ЗВАННЯ, МОВЧАТИ ВСІМ!»",
            "Flushing crimson from her collar to her silver-blonde braid, Valeria slaps down a strictly classified **Six-Department Zarechny-404 Date Rotation Roster**—and when Klava points out her double slot from the next booth, the Major sputters furiously: \"Why did I schedule myself for Friday cinema AND Sunday éclairs?! RANK PRIVILEGE, SHUT UP!\""
          )
        },
        {
          stage: {
            left: {
              char: "klava",
              mood: L("Вівторковий джаз заброньовано", "Tuesday Swing Reserved"),
              emote: "😉"
            },
            center: {
              char: "nino",
              mood: L("Суботні хачапурі святе!", "Saturday Khachapuri Sacred!"),
              emote: "🍷"
            },
            right: {
              char: "sofiya",
              mood: L("Лагідна миротвориця", "Serene Peacemaker"),
              emote: "🌸"
            }
          },
          speaker: "nino",
          text: L(
            "Клава підморгує поверх кави з наливкою: «Спокійно, громадянко майор, вівторковий джаз у підвалі та четвергові прогулянки над річкою вже мої!» А Ніно підіймає ложечку: «І ніхто не зазіхне на суботню дегустацію сапераві!» — доки Софія з тихою усмішкою не наливає всім липового чаю.",
            "Klava winks over her cherry-laced coffee: \"Easy, Citizen Major—Tuesday cellar swing and Thursday moonlit river walks are already mine!\" Nino brandishes her dessert spoon right back: \"And nobody touches Saturday sunset Saperavi tastings!\"—until Sofiya serenely pours everyone fragrant linden tea and restores warm laughter."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Багаточастинкова рівновага", "Multi-Body Harmonic Poise"),
          text: L(
            "Я роблю неквапливий ковток чаю зі срібного підсклянника й тепло всміхаюся у вуса всім шістьом: «Пані, запевняю вас честю київської теоретичної школи — фахівець із задачі багатьох тіл у гармонічному потенціалі ніколи не запізнюється на жодне побачення в календарі».",
            "Taking an unhurried sip of tea from my silver podstakannik, I offer all six remarkable women a warm smile beneath my mustache. \"Ladies, upon the honor of the Kyiv theoretical school, a specialist in multi-body harmonic equilibrium never misses a single appointment on the calendar.\""
          )
        },
        {
          clearStage: true,
          protagMood: L("Карпатсько-кахетинські неділі", "Carpathian-Kakhetian Feasts"),
          text: L(
            "Відтоді щовечора по неділях невтомна Ніно та лагідна Софія разом скликають під розлогими старими яблунями монастирського саду великі карпатсько-кахетинські родинні застілля на білих вишитих скатертинах: золотий гуцульський банош із овечою бринзою та білими грибами, пухкі вишневі вареники й вуджена полтавська ковбаса парують пліч-о-пліч із гарячими човниками хачапурі, пряним горіховим сациві та старим рубіновим сапераві.",
            "Every Sunday evening thereafter, irrepressible Nino and serene Sofiya co-host grand Carpathian-Kakhetian family feasts on embroidered white tablecloths beneath the spreading monastery apple boughs: golden Hutsul banosh crowned with sheep brynza and wild porcini, plump sour-cherry varenyky, and wood-smoked Poltava kovbasa steaming side by side with molten khachapuri boats, walnut satsivi, and aged ruby Saperavi."
          )
        },
        {
          stage: {
            left: {
              char: "ostap",
              mood: L("Читання без озирання", "Unfettered Poetry Reading"),
              emote: "📖"
            },
            center: {
              char: "taras",
              mood: L("Полтавське сало на житі", "Poltava Salo Master"),
              emote: "🥓"
            },
            right: {
              char: "bubnov",
              mood: L("Головний скарбник мандаринів", "Chief Tangerine Treasurer"),
              emote: "🍊"
            }
          },
          speaker: "ostap",
          text: L(
            "За тими довгими вечірніми столами під зорями професор Остап на повен вільний голос, більше ніколи не озираючись із тривогою на зачинені двері, читає врятовані поезії харківського будинку «Слово», старшина Тарас Чумак щедро нарізає біле перчене сало із часником на житній монастирський хліб для своїх бійців, а щасливий Семен Бубнов веде єдину в усьому світі кришталево чесну бухгалтерію зимових мандаринів і гірського меду.",
            "Along those starlit evening boards Professor Ostap recites rescued Kharkiv *Slovo* poetry in a full, unguarded voice without ever glancing anxiously toward a closed door, Starshina Taras Chumak generously slices snowy peppered salo with garlic onto dark monastery rye for his off-duty soldiers, and beaming Semyon Bubnov keeps the world's sole transparently honest ledger of winter tangerines and mountain honey."
          )
        },
        {
          stage: {
            left: {
              char: "lev",
              mood: L("Вільна кафедра фізики", "Open Seminar Chair"),
              emote: "📐"
            },
            center: {
              char: "rajesh",
              mood: L("Сонце Калькутти й Тагор", "Calcutta Sun & Tagore"),
              emote: "☀️"
            },
            right: {
              char: "gena",
              mood: L("Чесна крейда відкриттів", "Honest Chalk of Discovery"),
              emote: "✍️"
            }
          },
          speaker: "lev",
          text: L(
            "А щоранку по буднях у залитій ясним сонцем старій трапезній професор Лев Бергер і усміхнений доктор Раджеш ведуть відкриті теоретичні семінари без жодного цензора за дверима, де мерехтливі плазмові кільця Марти й бездоганно вивірені теореми Гени заповнюють одразу три великі грифельні дошки під паруючий кардамоновий масала-чай і вечірні читання Тагора, Франка та Шевченка.",
            "And every weekday morning inside the sunlit old refectory, Professor Lev Berger and beaming Dr. Rajesh lead open theoretical seminars without a single censor outside the door, where Marta's shimmering plasma rings and Gena's rigorously verified boundary theorems fill three wide chalkboards over steaming cardamom masala chai and evening readings from Tagore, Franko, and Shevchenko."
          )
        },
        {
          music: "tender",
          clearStage: true,
          protagMood: L("Осінній поїзд за перевалом", "Autumn Whistle on the Ridge"),
          text: L(
            "Коли золотий жовтень фарбує уральські берези в бурштин, крізь піднятий Чумаком шлагбаум на станцію Зарічного-404 повільно входить осінній поїзд постачання — і видає три довгі, фірмові гудки київського машиніста першого класу.",
            "When golden October paints the Ural birches amber along the ridge, the autumn supply train rolls slowly past Chumak's raised pass barrier into Zarechny-404 station—and sounds three unmistakable long whistles of a Kyiv master locomotive engineer."
          )
        },
        {
          text: L(
            "З підніжки паровоза сходить переведений за нашим карантинним викликом головний інженер **Микола Григорович Болбочан** — зі свіжопідкрученими срібними вусами й ясними сірими очима. Усі шестеро дівчат вибігають йому назустріч із хлібом-сіллю на вишитому рушнику, поки я міцно обіймаю батька серед ясного дня.",
            "Down from the locomotive cab steps newly transferred Senior Railway Engineer **Mykola Hryhorovych Bolbochan**—silver handlebar mustache freshly trimmed, grey eyes shining clear. All six heroines rush out to welcome him with bread and salt on an embroidered rushnyk as I embrace my father in broad daylight."
          )
        },
        {
          stage: {
            center: {
              char: "cat",
              mood: L("Незаперечний декан Об'єкта-404", "Undisputed Dean of Object-404"),
              emote: "🐾"
            }
          },
          text: L(
            "Навіть Товариш Шредінгер у зв'язаному Софією шарфику панує як повноправний декан нашої академії — дрімає на розстелених батькових кресленнях паровозів, приймає копчений сир від Ніно й милостиво дозволяє грізній майору Вороновій чухати себе за вухом.",
            "Even Comrade Schrödinger reigns in Sofiya's knitted scarf as undisputed Dean of our sanctuary—napping across my father's sunlit locomotive blueprints, collecting smoked-cheese tithes from Nino, and graciously permitting formidable Major Voronova to scratch behind his ginger ears."
          )
        },
        {
          cg: "cover_art",
          clearStage: true,
          music: "jazz",
          sfx: "heart",
          protagMood: L("Блакитний акваріум для Кремля", "Cyan Aquarium for the Kremlin"),
          text: L(
            "Рівно раз на пів року ми урочисто викочуємо перед нашим теплим мирним монастирським циліндром звичайнісінький скляний акваріум із підігрітою джерельною водою та синіми театральними софітами з будинку культури — і робимо одну сліпучу черенковську фотографію для тремтячих кремлівських фельд'єгерів, які чекають за десять миль від нашого перевалу!",
            "Every six months on the dot, we ceremoniously wheel an ordinary glass aquarium filled with warm spring water and blue Dom Kultury theatrical floodlamps before our peaceful monastery cylinder—snapping one dazzling cyan photograph for the trembling Kremlin couriers waiting ten full miles outside our mountain pass!"
          )
        },
        {
          text: L(
            "До кожної сяючої блакитної світлини незмінно додається наша сувора сургучева депеша на адресу московського Спецкомітету: *«Об'єкт Бімба-1 стабільно утримується на рівні 99,6% просторової готовності. Негайно надішліть сорок ящиків темного шоколаду, три мідні тенор-саксофони, вишневого конфітюру, цейлонського чаю та французького вершкового паперу. Слава термодинаміці!»*",
            "Pinned to every glowing cyan photograph goes our stern wax-sealed dispatch addressed to Moscow's Special Committee: *\"Bimba-1 holding steady at 99.6% dimensional readiness. Remit forty crates of dark chocolate, three brass tenor saxophones, sour-cherry preserves, Ceylon leaf tea, and French rag paper immediately. Glory to Thermodynamics.\"*"
          )
        },
        {
          protagMood: L("Незламний ковчег тепла і волі", "Unbroken Ark of Warmth & Freedom"),
          text: L(
            "І щовесни та щоосені перелякана Москва без жодного зайвого запитання справно надсилає кожен замовлений ящик, не наважуючись переступити наш бережений гірський рубіж — залишаючи тихий Зарічний-404 недоторканним чотирисезонним ковчегом вільної науки, живого українського слова, гарячої лазні, шістьох закоханих сердець і незламної людської гідності посеред вікових сосен.",
            "And promptly every spring and autumn, terrified Moscow bureaucrats ship every single requested crate without daring to cross our guarded mountain ridge—leaving quiet Zarechny-404 an untouchable four-season ark of free science, living Ukrainian samizdat verse, cedar banya steam, six devoted hearts, and unbowed human dignity amid the ancient pines."
          )
        }
      ],
      ending: "harem_end"
    },

    // =========================================================================
    // 7. ARTICLE 58 KOLYMA BAD ENDING — 3:00 AM VORONOK & STOLYPIN EAST
    // =========================================================================
    ending_bad_kolyma: {
      chapter: () =>
        L(
          "⛓️ СТАТТЯ 58 • НІЧНИЙ «ВОРОНОК» І ЕТАП НА КОЛИМУ",
          "⛓️ ARTICLE 58 • 3:00 AM VORONOK & TRANSPORT TO KOLYMA"
        ),
      bg: "monastery_winter",
      music: "valse_noir",
      clearStage: true,
      note: "bandera_upa_history",
      lines: () => [
        {
          sfx: "stamp",
          shake: true,
          protagMood: L("Тривога о третій ночі", "3:00 AM Knock in the Dark"),
          protagEmote: "⛓️",
          text: L(
            "Глуха третя година зимової ночі за засніженими мурами старого Свято-Миколаївського монастиря. Сталеві ланцюги важких коліс зловісно хрускотять по чорній кризі подвір'я, коли крізь широко розчинену ковану браму з вимкненими габаритами в'їжджає чорний тюремний «воронок» НКВС, сліпучим ножем фари розтинаючи вкриті памороззю вікна нашого сплячого барака. **Підозра НКВС сягнула критичних 100%.**",
            "Three o'clock on a dead winter morning outside the snow-banked walls of old St. Nicholas Monastery. Heavy steel tire chains crunch ominously across the courtyard's black ice as an unlit black NKVD *voronok* prison van rolls silently through the swung iron gates, its lone searchlight slicing across the frosted panes of our sleeping barracks. **NKVD Suspicion has reached a fatal 100%.**"
          )
        },
        {
          music: "crisis",
          shake: true,
          protagMood: L("Під дулами спецконвою", "Under Drawn Revolvers"),
          text: L(
            "Важкі ковані чоботи лунко гупають промерзлим кам'яним коридором і ударом приклада вибивають дерев'яні двері спальні ще до того, як у нашій чавунній грубці встигає згаснути останній вечірній жар. Четверо похмурих, нікому не знайомих оперативників Особливого відділу просто з Москви — у довгих шинелях із чужими малиновими кантами й воронованими наганами напоготові — півколом оточують моє вузьке ліжко.",
            "Iron-shod jackboots thunder down the frozen stone corridor and rifle-butt the wooden barracks door off its latch before the last evening embers in our cast-iron stove have cooled. Four grim, unfamiliar Special Department operatives dispatched straight from Moscow—long greatcoats topped with crimson-piped shoulder boards and blued Nagant revolvers leveled—fan out around my narrow cot."
          )
        },
        {
          sfx: "stamp",
          protagMood: L("Вирок без права листування", "Crimson Warrant Stamped"),
          text: L(
            "Старший московський слідчий кидає поверх мого фізичного зошита багряний ордер на арешт, де свіжим ліловим чорнилом виведено вирок: **«СТАТТЯ 58-1а / 58-10 — УКРАЇНСЬКИЙ БУРЖУАЗНИЙ НАЦІОНАЛІЗМ, САБОТАЖ, СИМПАТІЇ ДО БАНДЕРІВСЬКОГО ПІДПІЛЛЯ. 25 РОКІВ ОСОБЛИВОГО ТАБОРУ КОЛИМИ»**.",
            "The senior Moscow investigator slaps a crimson arrest warrant squarely across my open physics notebook, its purple ink stamped in merciless block capitals: **'ARTICLE 58-1a / 58-10 — UKRAINIAN BOURGEOIS NATIONALISM, SABOTAGE, BANDERITE SYMPATHY. 25 YEARS KOLYMA SPECIAL CAMP.'**"
          )
        },
        {
          protagMood: L("Наручники НКВС", "In Irons"),
          text: L(
            "Крижана сталь наручників клацає на моїх зап'ястках. На дошках підлоги біля перекинутого стільця під чиїмось каблуком навпіл тріскає латунна логарифмічна лінійка академіка Кравчука, поки чужі руки в рукавичках змітають наші розрахунки в брезентовий мішок речових доказів.",
            "Cold steel handcuffs snap shut around my wrists. On the floorboards beside my overturned chair, Academician Kravchuk's brass slide rule cracks in two beneath a heavy boot heel while gloved hands sweep our chalked equations and tea glass into a canvas evidence sack."
          )
        },
        {
          music: "valse_noir",
          stage: {
            center: {
              char: "valeria",
              mood: L("Безсилий відчай", "Pale & Powerless"),
              emote: "💧"
            }
          },
          text: L(
            "У протяжному склепінчастому коридорі стоїть майор Валерія Воронова — біла мов крейда, з розстебнутим коміром кітеля, стискаючи в пальцях пряму шифротелеграму з Луб'янки, яка за десять хвилин до приїзду конвою скасувала її місцеву печатку й повноваження.",
            "Out in the freezing vaulted corridor stands Major Valeria Voronova—pale as winter frost, tunic collar undone, clutching the direct Lubyanka cipher telegram that overrode her local seal and stripped her command authority ten minutes before the Moscow van arrived."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Коли конвоїри штовхають мене повз поріг її кабінету, пальці Валерії дрібно тремтять на холодному камені стіни, а пересохлі губи шепочуть ледь чутно, тільки для мене: «Я спалила в грубці кожен донос, до якого встигла дотягнутися, Петре... Москва обійшла мій шифр сьогодні вночі. Пробач мені...»",
            "As the escorts shove me past her threshold, Valeria's fingers tremble helplessly against the cold stone masonry, her voice breaking into a whisper meant for my ears alone: \"I burned every informant report I could reach in my stove, Petro... Moscow bypassed my cipher tonight. Forgive me...\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Незламний прощальний уклін", "Unbowed Parting Nod"),
          text: L(
            "Навіть у кайданах я на півкроку затримуюся, щоб спокійно схилити голову перед її зблідлим обличчям: «Не картайте себе за імперію, яка перемелює навіть власних вартових, Валеріє. Просто збережіть живими тих, хто залишився в лабораторії за вашою спиною».",
            "Even in irons I pause half a stride to incline my head calmly toward her stricken face. \"Do not curse yourself for an empire built to devour even its own wardens, Valeria. Simply keep alive the scholars who remain behind you.\""
          )
        },
        {
          stage: {
            left: {
              char: "sofiya",
              mood: L("Німі сльози за морозом скла", "Silent Tears Behind Frost"),
              emote: "❄️"
            },
            center: {
              char: "nino",
              mood: L("Долоні на крижаній шибці", "Palms Against Frosted Glass"),
              emote: "💧"
            },
            right: {
              char: "gena",
              mood: L("Безпорадно стиснуті кулаки", "Stricken Helpless Grief"),
              emote: "💔"
            }
          },
          text: L(
            "Через засніжене подвір'я, за вкритими памороззю шибками лабораторного крила, куди московські автоматники нікого не випускають, завмерли Софія, Ніно та юний Гена: Софія притискає вишиту хустинку до вуст, Ніно беззвучно плаче біля скла, а Гена дивиться в темряву очима хлопця, у якого відбирають другий дім.",
            "Across the snow-swept courtyard, held back behind the frosted windowpanes of the laboratory wing by armed Moscow guards, stand Sofiya, Nino, and young Gena—Sofiya pressing her embroidered handkerchief to her lips, Nino weeping silently against the glass, and Gena staring out in shattered, helpless grief."
          )
        },
        {
          stage: {
            left: {
              char: "lev",
              mood: L("Схилена сива голова", "Uncovered Grey Head Bowed"),
              emote: "🕯️"
            },
            right: {
              char: "rajesh",
              mood: L("Прощальний уклін біля серця", "Silent Prayer Over Heart"),
              emote: "🙏"
            }
          },
          text: L(
            "Під темною аркою зали «Бімба-1» старий професор Лев Бергер знімає на крижаному вітрі окуляри й шапку, мовчки проводжаючи мене поглядом скорботи й пошани, а поруч високий доктор Раджеш складає обидві долоні біля серця — дивлячись, як за одну ніч руйнується наш крихкий зимовий прихисток.",
            "Beneath the darkened archway of Hall Bimba-1, elderly Professor Lev Berger removes his cap and spectacles in the biting wind to bow his grey head in solemn salute, while tall Dr. Rajesh folds both palms reverently over his heart as our fragile winter sanctuary fractures in a single night."
          )
        },
        {
          clearStage: true,
          text: L(
            "Біля кованої брами під кулеметним наглядом московського взводу ані зухвала кмітливість Клави, ані нечисленна варта старшини Чумака не можуть зрушити з місця без негайного розстрілу всього монастиря. Лише рудий Товариш Шредінгер нерухомо сидить на сніговому заметі, проводжаючи мене бурштиновими очима в пітьму.",
            "Down by the iron gates under the machine-gun watch of Moscow's detachment, neither Klava's quick nerve nor Starshina Chumak's outnumbered sentry detail can move an inch without triggering a massacre across the monastery; only ginger Comrade Schrödinger sits motionless atop a drift, amber eyes following me into the dark."
          )
        },
        {
          sfx: "stamp",
          text: L(
            "Залізні задні дверцята чорного «воронка» захлопуються з глухим металевим брязкотом, назавжди відрізаючи лагідне блакитне світло Черенкова, запах кардамонового чаю і голоси друзів двома дюймами клепаної сталі. Три години крізь сліпучу уральську хуртовину фургон трясеться до сортувальних колій під Свердловськом.",
            "The sheet-iron rear doors of the black *voronok* slam shut with a hollow metallic clang, sealing away every trace of gentle Cherenkov blue light, cardamom tea, and warm laughter behind bolted steel. For three hours through blinding Ural snowdrifts the van pitches downward to the marshaling yards."
          )
        },
        {
          cg: "cg_kolyma_gulag",
          sfx: "stamp",
          text: L(
            "На сірому світанку вздовж промерзлої східної колії стоїть нескінченна валка зелених ґратчастих «столипінських» вагонів у клубах білої пари. Повз захриплих вівчарок у тісні залізні клітки заганяють десятки мовчазних людей — київських інженерів, галицьких учителів, харківських студентів, карпатських селян — етапом на Владивосток і трюми Колими.",
            "At ash-grey dawn an endless string of green barred *Stolypin* prisoner railcars hisses frozen steam along the eastern track. Past lunging guard dogs, dozens of silent men—Kyiv engineers, Galician schoolteachers, Kharkiv students, Carpathian farmers—are herded into iron-grated cages bound for Vladivostok and the Kolyma hulls."
          )
        },
        {
          protagMood: L("Братство п'ятдесят восьмої", "Silent Brotherhood of the Exiled"),
          text: L(
            "Коли важкі розсувні чавунні двері клітки з гуркотом замикаються за спиною і чорний паровоз із протяжним залізним стогоном смикає довгий ешелон на крижаний схід, я мовчки притуляюся плечем до вкритої білим інеєм дошки серед десятків незнайомців, які без жодного слова впізнають одне одного в сутінках за прямою, нескореною спиною політичної статті п'ятдесят вісім.",
            "When the heavy cast-iron cage door bolts shut behind us and the black locomotive jerks the long echelon eastward with a mournful iron groan, I lean my numbed shoulder quietly against the frost-rimed timber wall among dozens of strangers who recognize one another in the gloom without a single word by the straight, unbroken posture of political Article Fifty-Eight."
          )
        },
        {
          text: L(
            "Притиснувши закляклі від морозу пальці до внутрішнього рубця підкладки моєї старої латаної ватянки — точнісінько там, де Софія тихого зимового вечора зашивала надірваний шов при восковій свічці, — я раптом відчуваю ледь чутний сухий шелест, якого не помітив поспішний нічний обшук: складений учетверо цигарковий клаптик забороненого українського вірша професора Остапа про білий вишневий цвіт над Дніпром і нескуті весняні ріки.",
            "Pressing frost-stiffened fingers against the inner lining seam of my old patched quilted coat—along the exact stitch Sofiya once mended by beeswax candlelight on a quiet winter evening—I suddenly feel a faint, dry paper rustle the hurried night search missed: one folded onion-skin scrap of Professor Ostap's forbidden Ukrainian verse speaking of white cherry blossoms above the Dnipro and unchained spring rivers."
          )
        },
        {
          protagMood: L("Тонка крига виживання", "Razor-Thin Margin of Survival"),
          text: L(
            "Верста за тисячною сніговою верстою сталеві колеса «столипінського» вагона невблаганно відбивають свій крижаний ритм крізь безкраю німу сибірську тайгу до золотих копалень далекої Колими, поки осиротіла «Бімба-1» мовчить у темряві за нашою спиною — гірке, тверезе й пронизливе літературне нагадування кожному поколінню про те, якою страшно тонкою була межа людського виживання всередині імперії Сталіна і яким безцінним скарбом був кожен врятований подих свободи.",
            "Verst after thousandth snowy verst the steel wheels of the *Stolypin* prison railcar hammer their relentless frozen cadence across endless silent Siberian taiga toward the distant gold mines of Kolyma while orphaned Bimba-1 stands dark behind us—a stark, sobering literary testament to every generation of how razor-thin the margin of human survival remained inside Stalin's empire, and how priceless every guarded breath of freedom truly was."
          )
        }
      ],
      ending: "bad_kolyma"
    }
  });
})();
