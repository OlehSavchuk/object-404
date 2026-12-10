// WINTER OF WARM HEARTS • BILINGUAL (UK / EN) EXPANSION SCENES
// Themes: Human Warmth Through Long Winter, Dignity, Mutual Need & Liberty (🗽) vs. Protective Order (🏛️)

(function () {
  const isUk = () => window.LANG === "uk";
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 0. PROLOGUE EXTENSION: MEETING THE WARM WINTER CIRCLE (ALL 5 NEW CAST!)
    // =========================================================================
    prologue_winter_circle_intro: {
      bg: "lab",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Лагідне привітання", "Warm Collegial Welcome"), emote: "📐" },
            center: { char: "rajesh", mood: L("Промінь літа й масала-чай!", "Calcutta Sunshine & Chai!"), emote: "☀️" },
            right: { char: "gena", mood: L("Перша гучна заява!", "First Bold Boast!"), emote: "✏️" }
          },
          speaker: "rajesh",
          text: L(
            "Та перш ніж пролунає дзвін першої зміни, двері нави відчиняються — і разом із морозною парою заходить двометровий усміхнений **доктор Раджеш Чаттерджі** зі стипендії «Дружби народів», тримаючи дві гарячі склянки запашного масала-чаю: «Вітаю, друже Петре! Надворі уральський жовтень, але всередині нашого замку завжди буде тепле калькуттське літо!»",
            "Before the first shift bell chimes, the nave doors swing open on a swirl of snow and cardamom steam—ushering in six-foot-three, radiantly smiling **Dr. Rajesh Chatterjee** from the Peoples' Friendship fellowship holding two hot glasses of masala chai: \"Welcome, my friend Petro! October frost rules outside, yet inside these walls we keep warm Calcutta summer alive!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Поруч із ним тепло тисне мені руку сивочолий **професор Лев Соломонович Бергер** — той самий неперевершений фізик, якого московські кар'єристи не пустили в Академію: «Радий працювати пліч-о-пліч, Петре. У довгу зиму люди виживають не самими формулами, а теплом і повагою одне до одного». А з-за його плеча вже вигукує юний аспірант **Гена П'ятаков**: «І не хвилюйтеся, шефе — я вже до вівторка сам спростую Больцмана!»",
            "Beside him, silver-haired **Prof. Lev Solomonovych Berger**—the revered senior PI blackballed by Moscow Academy politics—shakes my hand warmly: \"Glad to stand beside you, Petro. Through a long winter, people survive not on equations alone, but on kindness and mutual dignity.\" Behind his shoulder, eager first-year aspirant **Gena Pyatakov** already pipes up: \"And don't worry, Chief—I'll have Boltzmann refuted by Tuesday!\""
          )
        },
        {
          stage: {
            left: { char: "nino", mood: L("Гаряче хачапурі на всіх!", "Warm Khachapuri for All!"), emote: "🍷" },
            right: { char: "bubnov", mood: L("Розсипав кісточки рахівниці", "Clattering Abacus & Pickles"), emote: "🥒" }
          },
          speaker: "nino",
          text: L(
            "У ту ж мить мініатюрна грузинка **Ніно Кіпіані** простягає всім окрайці гарячого сирного хачапурі з сушильної шафи, а лисий обліковець **Семен Бубнов** мало не впускає банку малосольних огірків та рахівницю! Що ж — різні культури, палкі суперечки про Свободу й Порядок і ціла зима, яку ми пройдемо разом.",
            "Right on cue, pint-sized Georgian chemist **Nino Kipiani** passes around steaming wedges of molten cheese khachapuri while rosy-cheeked bald clerk **Semyon Bubnov** nearly drops his abacus and pickle jar! Different cultures, spirited debates over Liberty and Order, and one long winter we will survive together."
          )
        }
      ],
      next: "week_weekday_hub"
    },

    // =========================================================================
    // 1. NINO KIPIANI — WEEKDAY CHAPTERS (KHACHAPURI, SAPERAVI & GEORGIAN WARMTH)
    // =========================================================================
    nino_ch_1: {
      bg: "kitchen",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Гаряче хачапурі з печі!", "Fresh Oven Khachapuri!"), emote: "🍷" } },
          protagMood: L("Здивовані вуса", "Intrigued Mustache"),
          text: L(
            "У глибині сушильної кімнати пахне не ізотопами, а розтопленим сулугуні й свіжим тістом! Стоячи навшпиньки на двох свинцевих цеглинах, мініатюрна **Ніно Кіпіані** дістає з муфельної шафи золотистий човник аджарського хачапурі з жовтком і розливає рубінове «Сапераві» у глиняні чарки.",
            "Deep behind Isotope Drying Oven #3, the air smells not of barium salts, but of bubbling sulguni cheese and baked dough! Perched on two lead bricks, four-foot-eleven **Nino Kipiani** slides out a molten boat of Adjaruli khachapuri topped with golden yolk and pours ruby Saperavi into clay cups."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Тсс, батоно Петре! Не стій на протязі — відламуй гарячий окраєць і вмочай у сир! Мій дідусь у Кахетії казав: якщо людина взимку їсть саму казенну брукву без тосту й друзів, у неї замерзає душа швидше за пальці!»",
            "\"Shh, Batono Petro! Don't let a draft hit the crust—tear a corner and swirl the butter! My grandfather in Kakheti always said: if people survive winter on state turnips alone without a warm table and a proper toast, their souls freeze long before their fingers!\""
          )
        }
      ],
      choicePrompt: () => L("Як відповісти на підпільне грузинське застілля Ніно?", "How do you respond to Nino's illicit Georgian feast?"),
      choices: () => [
        {
          label: L("🍷 Підняти чарку за вільну Кахетію та Київ і розділити хачапурі з Ніно", "🍷 Raise a clay cup to free Kakheti and Kyiv & share her molten khachapuri"),
          tag: L("🗽 Свобода +12 | Ніно +12💗", "🗽 Liberty +12 | Nino +12💗"),
          effects: { moral: 12, affection: { nino: 12 }, dignity: 6 },
          next: "week_after_weekday"
        },
        {
          label: L("🏛️ Подякувати за тепло, але домовитися пекти лише після відбою, щоб патруль не закрив піч", "🏛️ Share a bite warmly, then set a strict post-curfew schedule to keep her safe"),
          tag: L("🏛️ Порядок -10 | Ніно +7💗 | -4% Підозра", "🏛️ Order -10 | Nino +7💗 | -4% NKVD"),
          effects: { moral: -10, affection: { nino: 7 }, suspicion: -4 },
          next: "week_after_weekday"
        }
      ]
    },

    nino_ch_2: {
      bg: "boiler",
      music: "cossack",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "nino", mood: L("Таємний винний фільтр", "Grape-Tannin Chemistry"), emote: "✨" },
            right: { char: "rajesh", mood: L("Сонячний захват!", "Beaming Summer Smile"), emote: "☕" }
          },
          speaker: "nino",
          text: L(
            "«Дивіться сюди! Ваші московські реактиви брудні, зате дубильні таніни з мого кахетинського винограду осаджують важкі домішки в \"Бімбі-1\" за три хвилини! А Раджеш ще й приніс кардамон — пахне, як липень у Тбілісі!»",
            "\"Look here! Moscow's stock reagents are full of rust, whereas grape tannins from my Kakhetian wine lees precipitate heavy impurities out of Bimba-1 in three minutes flat! And Raj brought crushed cardamom—it smells like July in Tbilisi!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Ха-ха! За вікном мінус двадцять вісім, друже Петре, а тут у нас справжній південний базар науки! Коли ми ділимося тим, що любимо, ніякий колючий дріт не зробить із нас гвинтиків!»",
            "\"Haha! Minus twenty-eight outside, my friend Petro, yet down here we have a southern bazaar of pure science! So long as we share our spices and our laughter, no barbed wire on Earth can turn us into cogs!\""
          )
        }
      ],
      choicePrompt: () => L("Використати виноградний метод Ніно для очищення контуру?", "Adopt Nino's Georgian grape-tannin purification method?"),
      choices: () => [
        {
          label: L("🗽 Вписати метод Ніно у наш журнал і влаштувати тост тамади біля котла!", "🗽 Adopt her method proudly and let Nino lead a heartfelt tamada toast!"),
          tag: L("🗽 Свобода +10 | Ніно +12💗 | +8% Бімба", "🗽 Liberty +10 | Nino +12💗 | +8% Bimba"),
          effects: { moral: 10, affection: { nino: 12 }, bimba: 8 },
          next: "week_after_weekday"
        },
        {
          label: L("🏛️ Застосувати таніни тихо під кодовою назвою «Реагент К-7» задля безпеки всіх", "🏛️ Use the tannins quietly logged under neutral code 'Reagent K-7' for safety"),
          tag: L("🏛️ Порядок -8 | Ніно +8💗 | +6% Бімба", "🏛️ Order -8 | Nino +8💗 | +6% Bimba"),
          effects: { moral: -8, affection: { nino: 8 }, bimba: 6, suspicion: -4 },
          next: "week_after_weekday"
        }
      ]
    },
    nino_ch_3: {
      bg: "kitchen",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Тиха туга за Алазанню", "Quiet Alazani Memory"), emote: "🕯️" } },
          speaker: "nino",
          text: L(
            "«Знаєш, чому я завжди всіх годую, Петре? Коли у тридцять сьомому забрали дідусеву виноробню під Телаві, сусіди цілу зиму носили нашій мамі хліб і горіхи під двері, щоб ми вижили й не втратили гідності. Тепер моя черга тримати вогонь для своїх».",
            "\"Do you know why I'm always feeding everyone, Petro? When they seized my grandfather's vineyard near Telavi in '37, neighbors left warm bread and walnuts by our door all winter so we wouldn't lose hope or our dignity. Now it's my turn to keep the hearth warm for our people.\""
          )
        }
      ],
      choicePrompt: () => L("Що сказати Ніно біля теплої печі?", "What do you say to Nino beside the glowing oven?"),
      choices: () => [
        {
          label: L("💗 Накрити її маленькі долоні своїми й пообіцяти, що ми ще побачимо сонце над Алазанською долиною", "💗 Warm her flour-dusted hands in yours & promise she will see sunrise over the Alazani Valley again"),
          tag: L("Ніно +15💗 | 🗽 Свобода +10", "Nino +15💗 | 🗽 Liberty +10"),
          effects: { affection: { nino: 15 }, moral: 10, rubles: 8 },
          next: "week_after_weekday"
        }
      ]
    },

    // =========================================================================
    // 2. NINO SUNDAY WEEKEND DATES & ESTRANGED HEROINE RECONCILIATION
    // =========================================================================
    date_nino_cafe: {
      bg: "cafe",
      music: "jazz",
      lines: () => [
        {
          item: "plombir",
          stage: { center: { char: "nino", mood: L("Чотири порції пломбіру!", "Four Coupes of Plombir!"), emote: "🍨" } },
          speaker: "nino",
          text: L(
            "У кафе «Морозиво» Ніно замовляє одразу чотири срібні креманки пломбіру, посипає їх смаженими волоськими горіхами з кишені й сяє від щастя: «Їж, батоно Петре! Солодке серед зими — це теж маленька свобода!»",
            "At Café 'Morozhenoye', Nino orders four silver coupes of vanilla plombir at once, tops yours with toasted walnuts from her pocket, and beams: \"Eat up, Batono Petro! Sharing sweetness in midwinter is its own small declaration of freedom!\""
          )
        }
      ],
      next: "week_end_step"
    },
    date_nino_cinema: {
      bg: "cinema",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Теплі пиріжки в 7-му ряду", "Smuggled Pastries in Row 7"), emote: "🎬" } },
          text: L(
            "У сьомому ряду Будинку культури Ніно потай розгортає в серветці два теплі сирні пиріжки й притуляється щокою до мого плеча, пошепки коментуючи кожен кадр із неповторним тбіліським темпераментом.",
            "In Row Seven of the velvet cinema, Nino unwraps two still-warm cheese turnovers wrapped in linen and rests her cheek against my shoulder, whispering affectionate Tbilisi commentary beneath the projector beam."
          )
        }
      ],
      next: "week_end_step"
    },
    date_nino_town: {
      bg: "tram",
      music: "comedy",
      lines: () => [
        {
          item: "oranges",
          stage: { center: { char: "nino", mood: L("Королева ярмарку", "Queen of the Market"), emote: "🍊" } },
          text: L(
            "У червоному трамваї №4 Ніно везе цілий пакунок коріандру й мандаринів із ярмарку Зарічного-404, чаруючи кондукторку такою щирою усмішкою, що нам навіть дарують додатковий квиток «на щастя»!",
            "Aboard Crimson Streetcar No. 4, Nino cradles market coriander and fragrant tangerines, charming the conductor so thoroughly with her radiant Kakhetian warmth that he refuses to punch our return fare!"
          )
        }
      ],
      next: "week_end_step"
    },
    date_nino_park: {
      bg: "skating",
      music: "tender",
      lines: (st) => [
        {
          bg: st.week >= 21 ? "river" : "skating",
          stage: { center: { char: "nino", mood: L("В обіймах на льоду", "Caught Laughing on Ice"), emote: "💗" } },
          text: L(
            "Під ліхтарями біля сосен мініатюрна Ніно сміливо розганяється, але з веселим сміхом пірнає просто в мої обійми — гріючи долоні об мій шарф і тихо наспівуючи стару грузинську колискову.",
            "Beneath the pine lanterns, pint-sized Nino launches fearlessly onto the path and glides laughing straight into my arms—warming her fingers against my scarf while humming an old Georgian mountain song."
          )
        }
      ],
      next: "week_end_step"
    },
    date_nino_banya: {
      bg: "banya",
      music: "tender",
      lines: () => [
        {
          item: "venik",
          stage: { center: { char: "nino", mood: L("Рум'яна після пари", "Rosy Cedar Steam"), emote: "♨️" } },
          text: L(
            "У теплому кедровому передбаннику Ніно заварює чай із чебрецем і сушеними яблуками, проголошуючи тихий зворушливий тост за те, щоб у кожного з нас після цієї зими знову був рідний дім.",
            "In the fragrant cedar anteroom of the banya, Nino brews wild-thyme and dried-apple tea, offering a gentle, heartfelt toast that every soul in Object-404 makes it through winter back to a true home."
          )
        }
      ],
      next: "week_end_step"
    },
    date_nino_river: {
      bg: "river",
      music: "summer",
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Сонце над Чусовою", "Sunlit River Picnic"), emote: "🌻" } },
          text: L(
            "На сонячному березі Чусової Ніно плете вінок із конюшини, ділиться свіжим лавашем із зеленню в нашому човні й щасливо мружиться на воду: «Майже як Кура навесні, коли поруч хороша людина!»",
            "Along the sunlit bend of the Chusovaya River, Nino shares fresh herbs and flatbread in our drifting rowboat, squinting happily across the water: \"Almost like spring on the Kura River when you're beside the right person!\""
          )
        }
      ],
      next: "week_end_step"
    },

    noir_reconcile_heroine: {
      bg: "cafe",
      music: "tender",
      clearStage: true,
      lines: (st) => {
        const tid = (st.flags && st.flags.reconcileTarget) || "valeria";
        const c = isUk() ? window.CHARACTERS_UK[tid] : window.CHARACTERS[tid];
        return [
          {
            bg: st.week >= 21 ? "river" : "lab",
            stage: { center: { char: tid, mood: L("Щира розмова за чаєм", "Heart-to-Heart Over Tea"), emote: "☕" } },
            text: L(
              `Зима за колючим дротом занадто довга, щоб тримати образу на близьких людей. Я приношу дві склянки гарячого чаю та щиро вислуховую ${c.shortName} — визнаючи, що в наших суперечках про свободу й обережність ми все одно потрібні одне одному.`,
              `Winter behind barbed wire is far too cold to leave a rift festering between people who care for one another. Bringing two steaming glasses of tea, I listen honestly to ${c.shortName}—acknowledging that despite our clashes of belief, we need each other's trust and dignity.`
            )
          }
        ];
      },
      choicePrompt: () => L("Як відновити взаємну довіру та тепло?", "How do you mend the rift and restore warmth?"),
      choices: (st) => {
        const tid = (st.flags && st.flags.reconcileTarget) || "valeria";
        return [
          {
            label: L("🕯️ Щиро попросити вибачення, поділитися чаєм зі смаколиками й вислухати її серцем", "🕯️ Apologize sincerely with warm tea & treats, honoring her dignity and point of view"),
            tag: L("Повне примирення! (+12💗, знято образу)", "Reconciled! (+12💗, Resentment Cleared)"),
            onSelect: (s) => {
              if (s.resentment) s.resentment[tid] = 0;
              if ((s.affection[tid] || 0) < 16) s.affection[tid] = 16;
            },
            effects: { affection: { [tid]: 12 }, noRivalry: true, rubles: -4 },
            next: "week_after_weekday"
          }
        ];
      }
    },
    // =========================================================================
    // 3. THEORETICAL SEMINARS: PROF. LEV BERGER, SUNNY DR. RAJESH & ASPIRANT GENA
    // =========================================================================
    lev_seminar_1: {
      bg: "lab",
      music: "lab",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "gena", mood: L("Гучна заява біля дошки!", "Bold Claim at the Board!"), emote: "📐" },
            center: { char: "lev", mood: L("Лагідна мудрість", "Gentle Unerring Wisdom"), emote: "✨" },
            right: { char: "rajesh", mood: L("Сонячна усмішка й чай", "Summer Smile & Chai"), emote: "☕" }
          },
          speaker: "gena",
          text: L(
            "«Товариші науковці! До сніданку я спростував і Больцмана, і Ландау! Згідно з моєю \"Надстисненою теоремою П'ятакова\", якщо поділити потік нейтронів на різницю рівних інтегралів, ККД \"Бімби-1\" сягне чотирьохсот відсотків!»",
            "\"Colleagues! Before breakfast I have refuted both Boltzmann and Landau! By my 'Pyatakov Super-Compression Theorem,' dividing neutron flux by the difference of two equal integrals boosts Bimba-1's efficiency to four hundred percent!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Сивочолий **професор Лев Соломонович Бергер** — якого заздрісники з Московської академії наук тричі не пустили в академіки, хоча кожен фізик країни знає, що Бергер не помиляється ні в рівняннях, ні в совісті — лагідно підходить до дошки й одним рухом крейди обводить другий рядок: «Геночко, голубчику, енергія у вас молодецька, але ж у знаменнику у вас чистісінький нуль».",
            "Silver-haired **Prof. Lev Solomonovych Berger**—thrice blackballed from the Moscow Academy of Sciences by lesser men, yet revered across physics for being unerringly right in both tensor math and human conscience—steps up and gently circles line two: \"Gena, my dear boy, your spirit is admirable, yet your denominator there is an exact zero.\""
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "gena", mood: L("Спалахнув від обурення!", "Flustered Indignation!"), emote: "💢" } },
          text: L(
            "«Ц-це крейда вогка була! І взагалі, стара школа просто боїться сміливих молодих умів!» — Гена спалахує, мов буряк, але високий усміхнений **доктор Раджеш Чаттерджі**, наче тепле калькуттське літо посеред нашого зимового замку, вже простягає йому паруючу склянку пряного масала-чаю.",
            "\"Th-The chalk was damp! Old-school orthodoxy simply fears bold young minds!\" — Gena turns crimson, until six-foot-three **Dr. Rajesh Chatterjee**—radiating warm Calcutta summer sunshine inside our snowy monastery—hands him a steaming glass of cardamom masala chai with an infectious grin."
          )
        }
      ],
      choicePrompt: () => L("Як наставнику групи вчинити з помилкою аспіранта Гени?", "How do you handle Aspirant Gena's blunder in your group?"),
      choices: () => [
        {
          label: L("🗽 Разом із проф. Бергером терпляче розібрати інтеграл, зберігши гідність хлопця й чистоту науки", "🗽 Walk Gena honestly through the proof beside Prof. Berger—protecting truth and the boy's dignity"),
          tag: L("🗽 Свобода +10 | +8% Бімба | Честь +8", "🗽 Liberty +10 | +8% Bimba | Dignity +8"),
          effects: { moral: 10, bimba: 8, dignity: 8 },
          next: "week_after_weekday"
        },
        {
          label: L("🏛️ Запровадити сувору перевірку всіх розрахунків Бергером перед записом у журнал", "🏛️ Institute strict sign-off by Prof. Berger on every notebook page before logging"),
          tag: L("🏛️ Порядок -10 | +7% Бімба | -5% Підозра", "🏛️ Order -10 | +7% Bimba | -5% NKVD"),
          effects: { moral: -10, bimba: 7, suspicion: -5 },
          next: "week_after_weekday"
        }
      ]
    },

    lev_seminar_2: {
      bg: "barracks",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Тепла люлька й порада", "Warm Pipe & Quiet Counsel"), emote: "🕯️" },
            right: { char: "rajesh", mood: L("Пряний масала-чай", "Pouring Spiced Chai"), emote: "☀️" }
          },
          speaker: "rajesh",
          text: L(
            "«Пийте гарячим, друзі! Імбир, кориця і крапля згущеного молока від Клави! Знаєте, у Калькутті мій учитель Бозе казав: фізика без доброти — як лампа без нитки розжарення, світити не буде!»",
            "\"Drink while it steams, my friends! Ginger, cinnamon, and condensed milk! Back in Calcutta my teacher Bose used to tell us: physics without human kindness is a bulb without a filament—it sheds no light!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Професор Бергер тепло усміхається у сиву бороду: «Коли мене викреслили зі списків Московської академії, Крутов думав, що принизив мене. Але звання дає держава, Петре, а гідність ми бережемо одне для одного. Поки ми не даємо холоду залізти між нас — ми вільні люди».",
            "Prof. Berger smiles warmly behind his spectacles: \"When they struck my name from the Moscow Academy ballot, Krutov thought he had diminished me. Titles belong to committees, Petro, whereas dignity is something we safeguard for one another. So long as winter never gets between us, we remain free.\""
          )
        }
      ],
      choicePrompt: () => L("Про що порадитися з професором Бергером і Раджешем біля грубки?", "What counsel do you share with Prof. Berger and Raj by the stove?"),
      choices: () => [
        {
          label: L("🗽 Довірити Бергеру та Раджешу наш задум київського запобіжника Кравчука, щоб наука служила життю", "🗽 Entrust Prof. Berger and Raj with Kravchuk's Kyiv safeguard so our work serves life, not fear"),
          tag: L("🗽 Свобода +12 | Самвидав +2 | +8% Бімба", "🗽 Liberty +12 | Samizdat +2 | +8% Bimba"),
          effects: { moral: 12, samizdat: 2, bimba: 8 },
          next: "week_after_weekday"
        },
        {
          label: L("🏛️ Скласти з ними бездоганний захисний звіт, який вбереже всю лабораторію від прискіпувань Москви", "🏛️ Draft an airtight protective progress report together to shield every colleague from Moscow audits"),
          tag: L("🏛️ Порядок -10 | -8% Підозра | +6% Бімба", "🏛️ Order -10 | -8% NKVD | +6% Bimba"),
          effects: { moral: -10, suspicion: -8, bimba: 6 },
          next: "week_after_weekday"
        }
      ]
    },

    lev_seminar_3: {
      bg: "lab",
      music: "mystery",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Математична пастка-канарка", "Mathematical Canary-Trap"), emote: "🕵️" },
            center: { char: "gena", mood: L("Самовпевнено виправляє!", "Arrogantly Editing Board!"), emote: "✏️" },
            right: { char: "rajesh", mood: L("Добрий, але пильний", "Cheerful Watchfulness"), emote: "✨" }
          },
          speaker: "lev",
          text: L(
            "Після семінару професор Бергер тихо торкається мого ліктя: «Петре, хтось щосереди вночі переписує нашу дошку для московського спецзв'язку. Поглянь — Гена знову без дозволу дописав свій \"геніальний\" коефіцієнт 7/3 із фірмовою помилкою. Залишмо його на дошці як нешкідливу пастку-канарку — і взнаємо, хто саме носить шифри під тиском!»",
            "After seminar, Prof. Berger quietly touches my sleeve: \"Petro, someone copies our blackboard every Wednesday night for Moscow's cipher desk. Look—Gena just chalked his 'improved' 7/3 coefficient onto the corner again, signature error and all. Leave it overnight as a harmless canary-trap, and we'll learn which frightened soul is leaking notes!\""
          )
        }
      ],
      choicePrompt: () => L("Залишити математичну «канарку» Бергера та Гени на нічній дошці?", "Leave Prof. Berger and Gena's mathematical canary-trap on the blackboard?"),
      choices: () => [
        {
          label: L("🕵️ Залишити формулу-приманку й обіцяти Бергеру: ким би не виявився інформатор, ми шукатимемо правду, а не помсту", "🕵️ Set the canary-trap & promise Prof. Berger we seek understanding and safety, not cruelty"),
          tag: L("🕵️ Доказ «Сови» +1! | 🗽 Свобода +8 | +6% Бімба", "🕵️ 'Sova' Clue +1! | 🗽 Liberty +8 | +6% Bimba"),
          effects: { moleClue: 1, moral: 8, bimba: 6 },
          next: "week_after_weekday"
        }
      ]
    },
    // =========================================================================
    // 4. SEMYON "BALDY" BUBNOV & THE AGENT "SOVA" MYSTERY (WARM DETECTIVE ARC)
    // =========================================================================
    mole_hunt_1: {
      bg: "boiler",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          stage: { center: { char: "bubnov", mood: L("Спійманий із банкою огірків!", "Caught With Pickle Jar!"), emote: "🥒" } },
          speaker: "bubnov",
          text: L(
            "Об одинадцятій вечора я застаю в коморі спітнілого **Семена «Лисого» Бубнова** — його дзеркальна лисина відбиває блакитне сяйво ламп, а тремтячі руки викручують корпус резервного вольтметра... звідки виринає трилітрова банка малосольних огірків із часником!",
            "At 11 PM in the supply vault, I catch perspiring **Semyon 'Baldy' Bubnov**—his gleaming cranium reflecting vacuum-tube blue as his trembling hands unscrew a high-voltage voltmeter casing... pulling out a jar of garlic dill pickles!"
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "«Ой лишенько, товаришу Болбочан, не кажіть сержанту Громовій! Це ж мій стратегічний зимовий запас хрускоту для нервів! Хочете огірочок? Тільки не дивіться під телеграфний стіл — я там учора підмітав чиїсь обрізки копірки...»",
            "\"Merciful heavens, Dr. Bolbochan—don't tell Sergeant Gromova! It's my emergency winter crunch supply for frayed nerves! Care for a pickle? Just ignore the telegraph desk corner—someone left torn carbon-ribbon strips there last night...\""
          )
        }
      ],
      choicePrompt: () => L("Похрумтіти огірком із Бубновим і оглянути знахідку під телеграфом?", "Share a pickle with Bubnov and inspect the carbon-ribbon scraps?"),
      choices: () => [
        {
          label: L("🕵️ Пригостити Семена чаєм за огірок і тихо зібрати копірку з надщербленою літерою «Щ»", "🕵️ Share hot tea for his pickle & pocket the carbon strip showing a chipped Cyrillic 'Щ' key"),
          tag: L("🕵️ Доказ «Сови» +1! | -4% Підозра | +6 Рублів", "🕵️ 'Sova' Clue +1! | -4% NKVD | +6 Rubles"),
          effects: { moleClue: 1, suspicion: -4, rubles: 6 },
          next: "week_after_weekday"
        },
        {
          label: L("🗽 Просто посміятися з Бубновим біля грубки, щоб бідолаха хоч один вечір не тремтів від страху", "🗽 Sit and laugh kindly with Bubnov by the stove so the poor clerk isn't trembling all winter"),
          tag: L("🗽 Свобода +8 | Честь +8 | +8 Рублів", "🗽 Liberty +8 | Dignity +8 | +8 Rubles"),
          effects: { moral: 8, dignity: 8, rubles: 8 },
          next: "week_after_weekday"
        }
      ]
    },

    mole_hunt_2: {
      bg: "office",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "sofiya", mood: L("Флуоресцентний порошок", "Fluorescein Dust Check"), emote: "🧪" },
            center: { char: "bubnov", mood: L("Фіолетове чорнило на пальцях", "Violet Abacus Ink"), emote: "💧" },
            right: { char: "gena", mood: L("Гонор вище даху!", "Affronted Pride!"), emote: "😤" }
          },
          text: L(
            "Коли з поштової скриньки спецзв'язку зникає черговий аркуш, Гена пихато пирхає: «Перевіряти молодих геніїв — це образа науки!» — а тим часом Софія помічає на клавіші старої машинки слід фіолетового канцелярського чорнила й краплю огіркового розсолу...",
            "When another cipher sheet vanishes after hours, Gena huffs indignantly—\"Checking young theorists insults science itself!\"—while Sofiya quietly spots violet accounting ink and a tiny drop of dill brine on the reserve typewriter bar..."
          )
        }
      ],
      choicePrompt: () => L("Що робити з другим слідом нічного інформатора?", "How do you handle the second clue from the cipher typewriter?"),
      choices: () => [
        {
          label: L("🕵️ Зафіксувати з Софією відбиток надщербленої клавіші та фіолетового чорнила без публічного скандалу", "🕵️ Quietly log the chipped-key and violet-ink match with Sofiya without causing panic"),
          tag: L("🕵️ Доказ «Сови» +1! | Софія +6💗 (без ревнощів)", "🕵️ 'Sova' Clue +1! | Sofiya +6💗"),
          effects: { moleClue: 1, affection: { sofiya: 6 }, noRivalry: true },
          next: "week_after_weekday"
        }
      ]
    },

    mole_hunt_3: {
      bg: "catacombs",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "ostap", mood: L("Співчуття до загнаної душі", "Compassion for the Cornered"), emote: "📕" },
            right: { char: "bubnov", mood: L("Ховає листа зі Свердловська", "Hiding Sverdlovsk Hospital Note"), emote: "🕯️" }
          },
          text: L(
            "За нішею біля ризниці ми з професором Остапом знаходимо чернетку листа: хтось у Москві шантажує нашого колегу пайком і ліками для його хворої сестри у свердловському шпиталі! Остап тихо зітхає: «Страх ламає слабких, Петре, коли вони думають, що залишилися сам на сам із зимою».",
            "Behind a loose sacristy stone, Prof. Ostap and I discover an unsent tear-stained plea: an inspector in Moscow has been extorting someone on our staff by threatening their sick sister's hospital rations in Sverdlovsk! Ostap sighs gently: \"Fear bends fragile people when they believe they face the winter alone, Petro.\""
          )
        }
      ],
      choicePrompt: () => L("Зберегти цей доказ до вирішальної розмови з «Совою»?", "Keep this hospital-blackmail clue for the decisive talk with 'Sova'?"),
      choices: () => [
        {
          label: L("🕵️ Зберегти листа й попросити Клаву таємно передати ліки до свердловського шпиталю вже зараз!", "🕵️ Save the clue & ask Klava to smuggle medicine to that Sverdlovsk hospital ward right away!"),
          tag: L("🕵️ Доказ «Сови» +1! | 🗽 Свобода +12 | Самвидав +2", "🕵️ 'Sova' Clue +1! | 🗽 Liberty +12 | Samizdat +2"),
          effects: { moleClue: 1, moral: 12, samizdat: 2 },
          next: "week_after_weekday"
        }
      ]
    },
    // =========================================================================
    // 5. BELIEFS & CULTURES CLASHES: LIBERTY (🗽) VS. PROTECTIVE ORDER (🏛️)
    // =========================================================================
    clash_valeria_klava: {
      chapter: () => L("ВЕЧІР БІЛЯ САМОВАРА • СВОБОДА ЧИ БЕЗПЕКА?", "EVENING BY THE SAMOVAR • LIBERTY OR SAFETY?"),
      bg: "lab",
      music: "valse_noir",
      clearStage: true,
      lines: () => [
        {
          cg: "cg_heroine_clash",
          protagMood: L("Між двох правд за чаєм", "Between Two Truths Over Tea"),
          text: L(
            "За вікнами замітає жовтневий сніг, а біля гарячого самовара спалахує щира суперечка двох світоглядів. **Валерія** поклала долоню на графік чергувань, а **Клава** підняла блакитну рентген-платівку з одеським джазом.",
            "Snow swirls past the Gothic panes as an earnest clash of worldviews flares around the steaming samovar. **Valeria** rests her hand protectively over the shift ledger while **Klava** holds aloft a glowing blue X-ray jazz record."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Зрозумій нарешті, Клаво! Я вимагаю дисципліни не заради медалей — один перехоплений ефір твоєї котельні, і всіх вас вивезуть у крижані табори, де я вже нікого не захищу!»",
            "\"Understand me for once, Klava! I enforce order not for Moscow's applause—one intercepted broadcast from your boiler room, and a tribunal ships every soul here into freezing camps where I can no longer shield anyone!\""
          )
        },
        {
          speaker: "klava",
          text: L(
            "«А якщо ми самі замкнемо власні душі на сім замків зі страху, Валеріє, то навіщо тоді взагалі пережити цю зиму? Без музики, вільної думки й звісток про рідних людина гасне швидше, ніж свічка на вітрі! Скажи їй, Петре!»",
            "\"And if we lock our own souls behind seven padlocks out of fear, Valeria, what's left to survive winter for? Without music, laughter, and word of our loved ones, a person dims faster than a candle in a draft! Tell her, Petro!\""
          )
        }
      ],
      choicePrompt: () => L("Суперечка Валерії та Клави: Порядок задля захисту чи Свобода духу?", "Valeria vs. Klava: Protective Order, Free Spirit, or Respectful Neutrality?"),
      choices: () => [
        {
          label: L("🏛️ Підтримати обережний порядок Валерії — дисципліна зараз рятує життя всієї громади", "🏛️ Back Valeria's protective Order — careful discipline keeps our whole winter community alive"),
          tag: L("🏛️ Порядок -14 | Валерія +12💗 (зачепить Клаву)", "🏛️ Order -14 | Valeria +12💗 (stings Klava)"),
          effects: { moral: -14, affection: { valeria: 12 }, suspicion: -6, flags: { clash1Done: true } },
          next: (st) => { st.week = 4; return "week_weekday_hub"; }
        },
        {
          label: L("🗽 Підтримати вільний дух Клави — без музики й внутрішньої свободи ми втратимо себе", "🗽 Back Klava's Odessa Liberty — without music and inner freedom, survival loses its soul"),
          tag: L("🗽 Свобода +14 | Клава +12💗 (зачепить Валерію)", "🗽 Liberty +14 | Klava +12💗 (stings Valeria)"),
          effects: { moral: 14, affection: { klava: 12 }, samizdat: 2, flags: { clash1Done: true } },
          next: (st) => { st.week = 4; return "week_weekday_hub"; }
        },
        {
          label: L("☕ Не ставати між ними — налити обом гарячого чаю й нагадати, що щит Валерії та вогонь Клави потрібні одне одному", "☕ Refuse to pick sides — pour both women hot tea & remind them Valeria's shield and Klava's spark need each other"),
          tag: L("⚖️ Мудрий нейтралітет (Честь +12, без образ!)", "⚖️ Dignified Neutrality (Dignity +12, Zero Resentment!)"),
          effects: { dignity: 12, affection: { valeria: 4, klava: 4 }, noRivalry: true, flags: { clash1Done: true } },
          next: (st) => { st.week = 4; return "week_weekday_hub"; }
        }
      ]
    },

    clash_sofiya_marta: {
      chapter: () => L("ЗІТКНЕННЯ ПЕРЕКОНАНЬ • ОБЕРЕЖНЕ ЖИТТЯ ЧИ БЕЗМЕЖНИЙ ПОШУК?", "CLASH OF BELIEFS • CARE FOR LIFE OR BOUNDLESS DARING?"),
      bg: "lab",
      music: "valse_noir",
      clearStage: true,
      lines: () => [
        {
          cg: "cg_heroine_clash",
          text: L(
            "Після вечірнього розряду котушки Тесли **Софія** дбайливо загортає тріснуту колбу з паростками м'яти, тоді як **Марта** з палаючими очима тримає креслення нового резонатора.",
            "After an evening high-voltage surge rattles the lab windows, **Sofiya** cradles a cracked flask of winter mint shoots while **Marta** clutches her bold new resonator schematic with shining eyes."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "«Марто, сонечко, я бачила у Харкові тридцять сьомого, що стається, коли наука забуває про тендітність людського життя! Обережність і межа — це не боягузтво, це любов до живих!»",
            "\"Marta dear, in Kharkiv in '37 I saw what happens when ambition forgets how fragile human lives are! Restraint isn't cowardice—it's care for living people!\""
          )
        },
        {
          speaker: "marta",
          text: L(
            "«Але ж, фрау Софіє, празькі годинникарі й фізики живуть заради миті відкриття! Якщо ми самі ставитимемо думці огорожі, чим наша лабораторія краща за клітку?! Розсудіть нас, докторе Болбочан!»",
            "\"Yet Frau Sofiya, if physicists build fences around their own curiosity out of caution, how is our mind any freer than our courtyard?! Judge fairly, Herr Doktor Bolbochan!\""
          )
        }
      ],
      choicePrompt: () => L("Бережна межа Софії, зухвалий політ Марти чи невтручання?", "Sofiya's protective care, Marta's boundless daring, or let them resolve it together?"),
      choices: () => [
        {
          label: L("🏛️ Підтримати бережний підхід Софії — жоден експеримент не вартий ризику для людей поруч", "🏛️ Side with Sofiya's protective restraint — human safety comes before every spark"),
          tag: L("🏛️ Порядок -12 | Софія +12💗 (зачепить Марту)", "🏛️ Order -12 | Sofiya +12💗 (stings Marta)"),
          effects: { moral: -12, affection: { sofiya: 12 }, suspicion: -5, flags: { clash2Done: true } },
          next: (st) => { st.week = 8; return "week_weekday_hub"; }
        },
        {
          label: L("🗽 Підтримати наукову сміливість Марти — вільна думка не повинна боятися блискавок", "🗽 Side with Marta's fearless inquiry — free thought must dare to reach the stars"),
          tag: L("🗽 Свобода +12 | Марта +12💗 (зачепить Софію)", "🗽 Liberty +12 | Marta +12💗 (stings Sofiya)"),
          effects: { moral: 12, affection: { marta: 12 }, bimba: 8, flags: { clash2Done: true } },
          next: (st) => { st.week = 8; return "week_weekday_hub"; }
        },
        {
          label: L("☕ Відмовитися судити згори — залишити їм чай і дати двом блискучим вченим самим знайти гармонію", "☕ Step back respectfully — leave warm tea and trust two brilliant scientists to find balance themselves"),
          tag: L("⚖️ Довіра до обох (Честь +10, +5% Бімба, без образ!)", "⚖️ Mutual Respect (Dignity +10, +5% Bimba, Zero Resentment!)"),
          effects: { dignity: 10, bimba: 5, affection: { sofiya: 4, marta: 4 }, noRivalry: true, flags: { clash2Done: true } },
          next: (st) => { st.week = 8; return "week_weekday_hub"; }
        }
      ]
    },

    clash_darya_nino: {
      chapter: () => L("КУЛЬТУРИ ВИЖИВАННЯ • ФРОНТОВИЙ ПАЙОК ЧИ ГРУЗИНСЬКЕ ЗАСТІЛЛЯ?", "CULTURES OF WINTER • SPARTAN RATIONING OR GEORGIAN FEAST?"),
      bg: "kitchen",
      music: "cossack",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "darya", mood: L("Сувора рівність запасів", "Frontline Ration Discipline"), emote: "💪" },
            right: { char: "nino", mood: L("Щедрість від серця!", "Kakhetian Hospitality!"), emote: "🍷" }
          },
          speaker: "darya",
          text: L(
            "«Послухай, мала! Під Сталінградом взвод виживав у заметіль лише тоді, коли кожну крихту борошна й сиру берегли за графіком до березня! Розпечеш усі запаси за один вечір — чим годуватимемо хворих у лютому?!»",
            "\"Listen to me, little chef! At Stalingrad a platoon survived deep winter only by rationing every gram of flour and cheese evenly till March! Bake half the pantry tonight and what feeds the infirmary in February?!\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Ох, сержантко Дашо! У Грузії гість і товариш — від Бога! Коли люди всю зиму рахують сухарі по лінійці й не сміються за одним столом, вони перестають бути родиною! Скажи своє слово, Петре!»",
            "\"Oh, Sergeant Dasha! In Georgia a comrade at table is a blessing! When people measure dry crusts with a ruler all winter and forget how to feast together, their hearts grow cold! Speak fairly, Petro!\""
          )
        }
      ],
      choicePrompt: () => L("Спартанський запас Дар'ї чи щедра гостинність Ніно?", "Darya's protective rationing, Nino's generous feast, or stay out of their kitchen truce?"),
      choices: () => [
        {
          label: L("🏛️ Підтримати дисципліну запасів Дар'ї — рівний зимовий резерв захистить найслабших у лютому", "🏛️ Back Darya's winter reserve — disciplined rationing protects everyone through February"),
          tag: L("🏛️ Порядок -12 | Дар'я +12💗 (зачепить Ніно)", "🏛️ Order -12 | Darya +12💗 (stings Nino)"),
          effects: { moral: -12, affection: { darya: 12 }, battalion: 10, flags: { clash3Done: true } },
          next: (st) => { st.week = 12; return "week_weekday_hub"; }
        },
        {
          label: L("🗽 Підтримати грузинське тепло Ніно — спільний хліб і радість дають сили пережити будь-яку холоднечу", "🗽 Back Nino's Georgian hospitality — shared warmth and joy sustain the human spirit"),
          tag: L("🗽 Свобода +12 | Ніно +12💗 (зачепить Дар'ю)", "🗽 Liberty +12 | Nino +12💗 (stings Darya)"),
          effects: { moral: 12, affection: { nino: 12 }, rubles: 12, flags: { clash3Done: true } },
          next: (st) => { st.week = 12; return "week_weekday_hub"; }
        },
        {
          label: L("🥖 Не втручатися з наказом — нехай солдатська витримка Дар'ї та кахетинське серце Ніно самі домовляться біля печі", "🥖 Refuse to Pull Rank — let Darya's frontline care and Nino's Kakhetian warmth reach their own truce"),
          tag: L("⚖️ Мудра повага (Честь +10, обидві +4💗, без образ!)", "⚖️ Wise Respect (Dignity +10, Both +4💗, Zero Resentment!)"),
          effects: { dignity: 10, affection: { darya: 4, nino: 4 }, noRivalry: true, flags: { clash3Done: true } },
          next: (st) => { st.week = 12; return "week_weekday_hub"; }
        }
      ]
    },
    // =========================================================================
    // 6. JANUARY CRYPT PACT, INVESTIGATION COVER-UP & UNMASKING "SOVA"
    // =========================================================================
    noir_krutov_crypt_dilemma: {
      chapter: () => L("ОПІВНОЧІ В КАТАКОМБАХ • ОБІТНИЦЯ СОЛІДАРНОСТІ", "MIDNIGHT IN THE 1775 CRYPT • PACT OF SOLIDARITY"),
      bg: "catacombs",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "krutov", mood: L("Таємна тека доносів", "Secret Denunciation Dossier"), emote: "🐍" },
            right: { char: "lev", mood: L("Спокійна гідність", "Unshaken Dignity"), emote: "🕯️" }
          },
          speaker: "krutov",
          text: L(
            "Опівночі після слухань розлючений Крутов перестріває мене біля сходів у катакомби 1775 року, стискаючи шкіряну теку: «Святкувати рано, Болбочане! О шостій ранку я везу до Москви окремий рапорт — на старого Бергера, поета Остапа і кожну твою спільницю!»",
            "At midnight after the hearing, a seething Krutov intercepts me at the 1775 catacomb stairs clutching a cord-bound leather dossier: \"Celebrate nothing, Bolbochan! On the 6 AM train I carry a separate security file condemning old Berger, poet Ostap, and every woman who covered for you!\""
          )
        },
        {
          cg: "cg_krutov_noir",
          clearStage: true,
          text: L(
            "Та в темряві крипти я не сам: поруч із теплим ліхтарем тихо стають **професор Бергер**, **Софія** і **Валерія**, а нагорі біля дверей чергують хлопці старшини Чумака. До світанку ми маємо вирішити, як захистити нашу зимову родину — і разом нести відповідальність під майбутнім слідством.",
            "Yet in the quiet glow of the crypt I do not stand alone: **Prof. Berger**, **Sofiya**, and **Valeria** step silently into the circle of my brass lantern while Starshina Chumak's men watch the stairhead. Before dawn, we must choose how to protect our people—and stand together when Moscow investigates."
          )
        }
      ],
      choicePrompt: () => L("Опівнічний вибір у крипті 1775 року: як врятувати своїх людей?", "Midnight in the 1775 Crypt: How do you protect your people together?"),
      choices: () => [
        {
          label: L("🗽 Зухвалий карантинний завал — Ізолювати Крутова під актом «гострої радонової лихоманки», а його теку замурувати у козацькій ніші 1775 року!", "🗽 Daring Radon-Quarantine Cover-Up — Confine Krutov under an emergency 'radon fever quarantine' & wall his dossier inside the 1775 Cossack niche!"),
          tag: L("🗽 Свобода +18 | Таємниця під слідством! (+10% Підозра)", "🗽 Liberty +18 | High-Stakes Cover-Up! (+10% NKVD)"),
          effects: { moral: 18, suspicion: 10, dignity: 12, flags: { krutovKilled: true } },
          next: (st) => { st.week = 17; return "week_weekday_hub"; }
        },
        {
          label: L("🕯️ Тиха підміна в тумані — Поки Раджеш затримує супровід гарячим чаєм, вилучити доноси з теки й сховати оригінали під склепінням", "🕯️ Quiet Midnight Dossier Swap — While Raj delays the escort with hot masala chai, swap Krutov's pages & seal the originals in the crypt"),
          tag: L("🗽 Свобода +10 | -5% Підозра | +6% Бімба", "🗽 Liberty +10 | -5% NKVD | +6% Bimba"),
          effects: { moral: 10, suspicion: -5, bimba: 6, flags: { krutovQuarantined: true } },
          next: (st) => { st.week = 17; return "week_weekday_hub"; }
        },
        {
          label: L("🏛️ Протокол суворого контролю — Підписати офіційне зобов'язання особистого нагляду та закритого режиму в обмін на недоторканність Бергера й колег", "🏛️ Strict Protective Order Pact — Sign an official closed-regime protocol trading tighter supervision for everyone's guaranteed safety"),
          tag: L("🏛️ Порядок -26 | -14% Підозра | Всі у безпеці", "🏛️ Order -26 | -14% NKVD | Staff Shielded"),
          effects: { moral: -26, suspicion: -14, flags: { krutovPact: true } },
          next: (st) => { st.week = 17; return "week_weekday_hub"; }
        }
      ]
    },

    noir_investigation_coverup: {
      chapter: () => L("ЛЮТИЙ 1944 • РЕВІЗОР МОРОЗОВ І СПІЛЬНЕ АЛІБІ", "FEB 1944 • INSPECTOR MOROZOV & SHARED ALIBI"),
      bg: "office",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "valeria", mood: L("Спокійна витримка", "Calm Protective Poise"), emote: "📋" },
            center: { char: "rajesh", mood: L("Відволікає чаєм і посмішкою!", "Warm Chai Distraction!"), emote: "☕" },
            right: { char: "gena", mood: L("Ледь не проговорився!", "Almost Blabbing!"), emote: "😳" }
          },
          text: L(
            "Зі Свердловська прибуває особливий ревізор полковник Морозов — шукати зниклу січневу теку Крутова й перевіряти нічні журнали катакомб! Коли Гена вже набирає повітря похвалитися, як він «особисто бачив світло під вівтарем», Раджеш із широченною усмішкою вчасно вручає і Гені, і ревізору пекучий масала-чай із пиріжком Ніно!",
            "Special Inspector Colonel Morozov arrives from Sverdlovsk hunting for Krutov's missing January dossier and auditing the catacomb logs! Just as Gena inhales to brag that he 'personally saw lantern light beneath the altar,' beaming Raj cheerfully presses scalding masala chai and Nino's cheese pastry into both Gena's and the Inspector's hands!"
          )
        }
      ],
      choicePrompt: () => L("Як разом приховати сліди січневої ночі від ревізора Морозова?", "How does your team cover the traces of January's midnight pact?"),
      choices: () => [
        {
          label: L("🗽 Спертися на взаємну довіру: Софія й Ніно змивають сліди воску в крипті, а Клава з Чумаком прикривають вартові книги", "🗽 Rely on solidarity: Sofiya & Nino scrub the crypt wax traces while Klava & Chumak align the sentry logs"),
          tag: L("🗽 Свобода +10 | -12% Підозра | Військо +8", "🗽 Liberty +10 | -12% NKVD | Battalion +8"),
          effects: { moral: 10, suspicion: -12, battalion: 8, flags: { noirCoverup1Done: true } },
          next: (st) => { st.week = 19; return "week_weekday_hub"; }
        },
        {
          label: L("🏛️ Пред'явити бездоганний академічний протокол за підписом проф. Бергера та Валерії", "🏛️ Present an impeccable technical audit ledger co-signed by Prof. Berger and Valeria"),
          tag: L("🏛️ Порядок -10 | -15% Підозра | +6% Бімба", "🏛️ Order -10 | -15% NKVD | +6% Bimba"),
          effects: { moral: -10, suspicion: -15, bimba: 6, flags: { noirCoverup1Done: true } },
          next: (st) => { st.week = 19; return "week_weekday_hub"; }
        }
      ]
    },

    noir_mole_showdown: {
      chapter: () => L("ЧЕРВЕНЬ 1944 • ТАЄМНИЦЯ «СОВИ» ТА ЛЮДЯНІСТЬ", "JUNE 1944 • UNMASKING 'SOVA' WITH DIGNITY"),
      bg: "lab",
      music: "dnipro",
      clearStage: true,
      lines: (st) => [
        {
          stage: {
            left: { char: "lev", mood: L("Спрацювала пастка 7/3", "7/3 Canary-Trap Triggered"), emote: "📐" },
            center: { char: "bubnov", mood: L("Тремтить над рахівницею", "Trembling Over Abacus"), emote: "💧" },
            right: { char: "gena", mood: L("Гордий за свою формулу!", "Proud of His Typo!"), emote: "✏️" }
          },
          text: L(
            `Вечірня тиша в залі «Бімба-1». Клава перехопила шифрограму для ревізора Морозова, підписану псевдонімом «Сова» — і в ній слово в слово повторено помилковий коефіцієнт 7/3 з нашої дошки! (Зібрано доказів: **${st.moleClues || 0}/3** — надщерблена літера «Щ», фіолетове чорнило рахівниці й лист про хвору сестру у Свердловську).`,
            `Evening quiet settles over Bimba-1. Klava just intercepted an outgoing cipher to Inspector Morozov signed 'Sova'—repeating verbatim the 7/3 canary-trap equation from our board! (Clues gathered: **${st.moleClues || 0}/3**—chipped 'Щ' key, violet abacus ink, and the Sverdlovsk hospital blackmail note).`
          )
        }
      ],
      choicePrompt: () => L("З ким поговорити віч-на-віч про шифри «Сови»?", "Whom do you gently confront as the coerced informant 'Sova'?"),
      choices: () => [
        {
          label: L("🥒 Відвести Семена Бубнова на кухню за чаєм: показати літеру «Щ» і сказати, що його сестрі у шпиталі вже допомогли!", "🥒 Take Semyon Bubnov aside gently over tea: show the 'Щ' strip & tell him his hospitalized sister is already cared for!"),
          tag: L("✓ «Сову» врятовано! Бубнов стає нашим вірним союзником (-20% Підозра)", "✓ 'Sova' Redeemed! Bubnov sends Moscow an exoneration (-20% NKVD)"),
          effects: { suspicion: -20, moral: 14, dignity: 12, flags: { moleUnmasked: true, noirMoleShowdownDone: true } },
          next: "noir_mole_redeemed"
        },
        {
          label: L("✏️ Звинуватити гарячкуватого аспіранта Гену П'ятакова перед усією групою", "✏️ Accuse boastful Aspirant Gena Pyatakov in front of the group"),
          tag: L("Хибний слід! Гена лише псував крейду (+10% Підозра)", "Wrong Suspect! Gena only mangled calculus (+10% NKVD)"),
          effects: { suspicion: 10, flags: { noirMoleShowdownDone: true } },
          next: "noir_mole_missed"
        }
      ]
    },

    noir_mole_redeemed: {
      bg: "kitchen",
      music: "tender",
      lines: () => [
        {
          stage: {
            left: { char: "bubnov", mood: L("Сльози полегшення", "Tears of Relief"), emote: "🕯️" },
            center: { char: "lev", mood: L("Батьківське плече", "Fatherly Hand on Shoulder"), emote: "✨" },
            right: { char: "rajesh", mood: L("Обіймає Семена", "Warm Reassuring Smile"), emote: "☀️" }
          },
          speaker: "bubnov",
          text: L(
            "Семен витирає сльози рукавом біля теплої печі: «Ви... ви передали ліки Надійці у Свердловськ і навіть не проклинаєте мене?! Клянуся всім святим, Петре Миколайовичу — сьогодні ж відстукаю Морозову фінальний звіт, що ніякої змови тут нема, а Крутов сам загубив папери!»",
            "Semyon wipes grateful tears beside the warm bread oven: \"You... you sent medicine to my sister Nadya in Sverdlovsk and still treat me like a human being?! I swear on my life, Petro—tonight I'll transmit a final closing dispatch clearing every soul in Object-404 forever!\""
          )
        }
      ],
      next: (st) => { st.week = 25; return "week_weekday_hub"; }
    },

    noir_mole_missed: {
      bg: "lab",
      music: "comedy",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Червоний як помідор!", "Outraged Innocence!"), emote: "💢" } },
          speaker: "gena",
          text: L(
            "«ЩО?! Я навіть азбуки Морзе не знаю — я лише виправив ваш консервативний інтеграл!» — Гена ображено грюкає зошитом (хоча Бергер і Раджеш лагідно заспокоюють хлопця чаєм), а справжня «Сова» залишається нерозкритою...",
            "\"WHAT?! I don't even know cipher code—I merely improved your conservative integral!\" — Gena slams his notebook in wounded innocence (until Prof. Berger and Raj calm him over chai), leaving the true 'Sova' unmasked..."
          )
        }
      ],
      next: (st) => { st.week = 25; return "week_weekday_hub"; }
    },
    // =========================================================================
    // 7. THREE NEW WARM, DIGNIFIED GRAND FINALES
    // =========================================================================

    // --- ROUTE 6: NINO KIPIANI ("SAPERAVI DAWN OVER FREE KAKHETI") ---
    finale_nino_1: {
      chapter: () => L("ЛИПЕНЬ 1944 • ФІНАЛ НІНО КІПІАНІ", "JULY 1944 • NINO KIPIANI FINALE"),
      bg: "boiler",
      music: "cossack",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "taras", mood: L("Підвода з діжками готова!", "Wine-Cask Wagon Ready!"), emote: "🎖️" },
            center: { char: "nino", mood: L("Теплий хліб у дорогу", "Warm Khachapuri for the Road"), emote: "🍷" },
            right: { char: "rajesh", mood: L("Термос пряного чаю", "Thermos of Spiced Chai"), emote: "☀️" }
          },
          speaker: "nino",
          text: L(
            "«Порожні дубові діжки з-під \"Сапераві\" вже на возі старшини Чумака, батоно Петре! Професор Бергер благословив наші зошити, Раджеш поклав мішечок кардамону, а \"Бімба-1\" замкнена твоїм київським ключем навіки. Рушаймо на південь, де виноград росте під вільним небом!»",
            "\"Empty oak Saperavi casks are loaded onto Starshina Chumak's wagon, Batono Petro! Prof. Berger blessed our notebooks, Raj tucked cardamom into my shawl, and Bimba-1 sits locked behind your Kyiv key forever. Come—let's head south where grapevines grow beneath an open sky!\""
          )
        }
      ],
      choicePrompt: () => L("Підняти прощальний тост тамади перед дорогою до Кахетії!", "Offer a parting toast before setting off toward free Kakheti!"),
      choices: () => [
        {
          label: L("🍷 Виголосити тост за людей, які зігріли одне одного серед зими, і взяти Ніно за руку", "🍷 Toast the friends who kept each other warm all winter & clasp Nino's hand"),
          tag: L("Любов, гідність і сонце Кахетії 💗💗", "Love, Dignity & Kakhetian Sun 💗💗"),
          effects: { affection: { nino: 20 }, moral: 15 },
          next: "finale_nino_2"
        }
      ]
    },

    finale_nino_2: {
      bg: "river",
      music: "summer",
      lines: () => [
        {
          stage: { center: { char: "nino", mood: L("Сяюча господиня виноградника", "Radiant Vineyard Hostess"), emote: "💗" } },
          sfx: "heart",
          text: L(
            "За кілька місяців над сонячним схилом за старими горами ми з Ніно відкриваємо маленьку пекарню й таємний фізичний салон для вільних умів. Щоранку сир у її гарячому хачапурі тягнеться до самого сонця, а за нашим довгим столом завжди стоять зайві чарки для друзів із Об'єкта-404.",
            "Months later on a sun-drenched hillside far beyond barbed wire, Nino and I open a stone oven bakery and quiet physics salon for free minds. Every morning the cheese in her khachapuri stretches toward the sunrise, and extra clay cups always wait at our table for our winter family from Object-404."
          )
        }
      ],
      ending: "nino_end"
    },

    // --- PROTECTIVE ORDER FINALE ("WARDEN OF THE WINTER SANCTUARY") ---
    finale_collaborator_1: {
      chapter: () => L("ЛИПЕНЬ 1944 • ОХОРОНЕЦЬ ЗИМОВОГО КОВЧЕГА", "JULY 1944 • WARDEN OF THE WINTER SANCTUARY"),
      bg: "lab",
      music: "hymn",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Тиха повага до вибору", "Quiet Respect"), emote: "📐" },
            center: { char: "valeria", mood: L("Цивільний статус підписано", "Civilian Charter Signed"), emote: "📋" },
            right: { char: "rajesh", mood: L("Теплий чай для всіх", "Warm Tea for Everyone"), emote: "☀️" }
          },
          text: L(
            "Замість ризикованої втечі я обираю шлях обережного Порядку: завдяки київському запобіжнику ми переконуємо комісію перетворити Об'єкт-404 на мирний цивільний Інститут теплоенергетики — зі зняттям табірних номерів для Остапа, Софії, Марти, Ніно і навіть кумедного Бубнова.",
            "Instead of risking flight, I choose the path of protective Order: leveraging our Kyiv phase-lock, we persuade the committee to recharter Object-404 into a peaceful Civilian Thermal Research Institute—stripping inmate numbers from Ostap, Sofiya, Marta, Nino, and even grateful Bubnov."
          )
        }
      ],
      choicePrompt: () => L("Прийняти ключі директора мирного інституту заради безпеки всіх?", "Accept the stewardship of the Winter Sanctuary so everyone stays safe?"),
      choices: () => [
        {
          label: L("🏛️ Залишитися на чолі разом із проф. Бергером і Раджешем, бережучи гідність і спокій кожного колеги", "🏛️ Stay at the helm beside Prof. Berger and Dr. Rajesh, safeguarding every colleague's dignity"),
          tag: L("Мудрий фінал Порядку й турботи 🏛️", "Dignified Sanctuary Finale 🏛️"),
          next: "finale_collaborator_2"
        }
      ]
    },

    finale_collaborator_2: {
      bg: "courtyard",
      music: "tender",
      lines: () => [
        {
          text: L(
            "Над монастирським подвір'ям більше немає кулеметних веж — лише димок нашого самовара, сміх Раджеша, сперечання юного Гени біля дошки (де він нарешті навчився не ділити на нуль!) та тихе розуміння, що ми зберегли одне одного крізь найдовшу зиму.",
            "Watchtowers no longer shadow the monastery courtyard—only samovar steam, Raj's sunlit laughter, young Gena debating at the blackboard (having finally learned not to divide by zero!), and the quiet pride of having carried every soul safely through the longest winter."
          )
        }
      ],
      ending: "collaborator_end"
    },

    // --- SOLIDARITY EXODUS FINALE ("LANTERNS THROUGH THE URAL BLIZZARD") ---
    finale_blood_crypt_1: {
      chapter: () => L("ЛИПЕНЬ 1944 • ЛІХТАРІ КРІЗЬ ПЕРЕВАЛ", "JULY 1944 • LANTERNS OVER THE RIDGE"),
      bg: "catacombs",
      music: "dnipro",
      clearStage: true,
      lines: () => [
        {
          cg: "cg_krutov_noir",
          text: L(
            "Оскільки «Сову» не встигли переконати вчасно, ревізор Морозов дізнається про нашу січневу схованку в крипті 1775 року. Та замість паніки стається диво людської солідарності: за одну годину старшина Чумак, Клава, Валерія, Бергер і Раджеш збирають усю нашу громаду біля козацького підземного ходу до річки!",
            "Because 'Sova' was not turned in time, Inspector Morozov uncovers word of our January crypt secret. Yet instead of despair, a miracle of solidarity unfolds: within an hour Starshina Chumak, Klava, Valeria, Prof. Berger, and sunny Raj gather our entire winter family at the 1775 Zaporozhian river tunnel!"
          )
        }
      ],
      choicePrompt: () => L("Нікого не кинути — вивести всю спільноту Об'єкта-404 старим козацьким шляхом!", "Leave nobody behind — lead the whole Object-404 family out together!"),
      choices: () => [
        {
          label: L("🕯️ Назавжди замкнути «Бімбу-1», підняти ліхтар і вивести всіх — включно з розкаяним Бубновим та Геною — до волі!", "🕯️ Lock Bimba-1 forever, raise your brass lantern, and guide every friend—even contrite Bubnov and Gena—to freedom!"),
          tag: L("Незламне братерство й гідність 🕯️", "Unbreakable Solidarity & Dignity 🕯️"),
          next: "finale_blood_crypt_2"
        }
      ]
    },

    finale_blood_crypt_2: {
      bg: "kupala_bg",
      music: "cossack",
      lines: () => [
        {
          stage: {
            left: { char: "lev", mood: L("Зошити врятовано", "Notebooks Saved"), emote: "📕" },
            center: { char: "rajesh", mood: L("Розливає гарячий чай на перевалі", "Pouring Hot Chai on the Ridge"), emote: "☀️" },
            right: { char: "nino", mood: L("Ділить теплий хліб на всіх", "Sharing Warm Bread"), emote: "🥖" }
          },
          text: L(
            "Коли на світанку ми виходимо на вільний південний хребет, Раджеш розливає з термоса гарячий масала-чай, Ніно ламає теплий хліб на всіх, а професор Бергер тихо каже: «Бачите, друзі? Імперії тримаються на страху, а люди переживають будь-яку зиму завдяки теплу і гідності».",
            "As dawn breaks across the free southern ridge, Raj pours steaming masala chai from his brass thermos, Nino breaks warm bread for every hand, and Prof. Berger smiles softly: \"You see, my friends? Empires run on fear—yet human beings outlast every winter through warmth and dignity.\""
          )
        }
      ],
      ending: "blood_crypt_end"
    }
  });
})();
