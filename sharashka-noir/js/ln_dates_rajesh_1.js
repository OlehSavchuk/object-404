(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);
  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // DATE 1: CAFÉ "MOROZHENOYE" — COLLEGE STREET COFFEE HOUSE, PLOMBIR & CARDAMOM
    // =========================================================================
    date_rajesh_cafe: {
      chapter: () => L(
        "НЕДІЛЬНЕ ПОБАЧЕННЯ • КАФЕ «МОРОЖЕНОЕ»: КАЛЬКУТТСЬКА КАВ'ЯРНЯ, ПЛОМБІР І КАРДАМОН",
        "SUNDAY DATE • CAFÉ 'MOROZHENOYE': COLLEGE STREET COFFEE HOUSE, PLOMBIR & CARDAMOM"
      ),
      bg: "cafe",
      item: "plombir",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Недільний київський шарм", "Sunday Kyiv Savoir-Faire"),
          text: L(
            "Після колючого уральського морозу двері кафе «Мороженое» впускають нас у теплу хмару смаженого цикорію, ванільної пудри й талого снігу. За крохмальними фіранками тихенько шурхотить довоєнна ленінградська платівка з м'яким свінгом, а мідний самовар на прилавку сяє, мов купол обсерваторії.",
            "Stepping out of the biting Ural frost, the glass door of Café 'Morozhenoye' admits us into a warm drift of roasted chicory, vanilla sugar, and melting snow. Behind starched lace curtains a pre-war Leningrad swing record purrs softly, while the giant brass samovar on the counter gleams like an observatory dome."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Витончена грація", "Long-Limbed Grace"), emote: "☕" } },
          text: L(
            "Майже двометровий доктор Раджеш Чаттерджі з балетною делікатністю складає свої нескінченні ноги під крихітним круглим мармуровим столиком. Його бордово-золотий вовняний шарф із візерунком «пейслі» палахкотить живим полум'ям на тлі зимового пальта й ледь запотілих круглих окулярів.",
            "Six-foot-three Dr. Rajesh Chatterjee folds his impossibly long legs with balletic courtesy beneath a tiny round marble table built for far shorter citizens. His burgundy-and-gold paisley wool scarf glows like banked fire against his dark overcoat and faintly misted wire spectacles."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Коли його коліна ледь не піднімають мармурову стільницю на вершок угору, Радж розсміявся тим своїм сонячним сміхом, поправляючи окуляри: «Клянуся, Петре, конструктор цих меблів вважав, що кожен фізик-теоретик нижче пояса підлягає наближенню матеріальної точки!»",
            "As his knees nearly levitate the marble tabletop half an inch, Raj laughs with sunlit warmth and nudges his spectacles right: \"Upon my word, Petro, whoever engineered this café furniture assumed every theoretical physicist obeys a point-particle approximation below the waist!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Суха салонна усмішка", "Dry Salon Amusement"),
          text: L(
            "Я акуратно вішаю капелюха на ріжок вішалки й підкручую вуса: «У радянському громадському харчуванні, Радже, зріст понад метр вісімдесят п'ять розцінюється як несанкціоноване перевищення меблевого плану. Втішаймося тим, що стільниця ще не вийшла на навколоземну орбіту».",
            "I hang my winter hat neatly on the bentwood hook and smooth my mustache: \"In municipal Soviet catering, Raj, stature above six feet is classified as an unauthorized deviation from the Five-Year Furniture Plan. Let us rejoice that the marble has not yet entered low orbit.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Сліпуча галантність", "Disarming Gallantry"), emote: "☀️" } },
          text: L(
            "До нас підходить грізна буфетниця Зінаїда Петрівна, чий погляд зазвичай заморожує окріп швидше за січневу хуртовину. Та варто Раджеві підвестися на пів голови вище абажура й звернутися до неї співучою російською мовою зі старомодною калькуттською шанобливістю, похваливши аромат її заварки, як сувора дама несподівано розквітає щирим сміхом.",
            "Stern counter-matron Zinaida Petrovna marches over, pencil poised like a bayonet and gaze cold enough to freeze boiling water. Yet the moment Raj rises half a head above the fringed lampshade and addresses her in melodious accented Russian—praising the fragrance of her samovar with old-world Calcutta gallantry—an astonished, genuine laugh escapes her."
          )
        },
        {
          item: "plombir",
          text: L(
            "Уже за дві хвилини перед нами з'являються дві високі мельхіорові креманки вершкового ванільного пломбіру — з такими щедрими кульками, яких не бачив навіть гарнізонний комендант, — два підсклянники з бурштиновим чаєм із самовара та хрусткі вафельні трикутники.",
            "Two minutes later, twin tall silver coupes of creamy vanilla *plombir*—scooped with a generosity no garrison colonel ever enjoyed—materialize before us alongside filigree glass-holders of steaming samovar tea and crisp wafer triangles."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Змовницький блиск", "Conspiratorial Sparkle"), emote: "✨" } },
          speaker: "rajesh",
          text: L(
            "Провівши порожевілу буфетницю вдячним уклоном, Радж нахиляється до мене через мармур із лукавим вогником у темних очах і дістає з жилетної кишені крихітну срібну шкатулку з карбованим орнаментом, не більшу за кишеньковий годинник.",
            "Seeing the pink-cheeked waitress off with a courtly nod, Raj leans toward me across the marble with a conspiratorial glint behind his lenses and produces a tiny chased-silver spice box, no larger than a pocket watch, from his waistcoat."
          )
        },
        {
          text: L(
            "Ледь клацає срібна кришечка, як над нашим столиком посеред закритого уральського містечка розквітає п'янкий, напоєний тропічним сонцем дух: дві свіжорозчавлені коробочки зеленого малабарського кардамону й кілька багряно-золотих ниточок кашмірського шафрану.",
            "The instant he clicks open the silver lid, an intoxicating, sun-drenched aroma blooms across our table in the middle of a closed Ural garrison: two freshly bruised pods of green Malabar cardamom and half a dozen crimson-gold filaments of Kashmiri saffron."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Удавана суворість", "Mock Counter-Intelligence"),
          text: L(
            "Я схиляю голову, вдихаючи цей неймовірний запах південного порту: «Ботанічна контрабанда в режимній зоні, докторе Чаттерджі? Ще один такий подих Малабарського узбережжя — і пів охоронного батальйону дезертирує на південь просто у валянках».",
            "I incline my head, breathing in that miraculous scent of southern sea-lanes: \"Botanical contraband inside a restricted atomic zone, Dr. Chatterjee? One more whiff of the Malabar Coast and half the guard battalion will desert southward in their felt boots.\""
          )
        },
        {
          music: "summer",
          stage: { center: { char: "rajesh", mood: L("Натхненний алхімік", "Inspired Alchemist"), emote: "🍨" } },
          speaker: "rajesh",
          text: L(
            "«Вважай це індо-уральським фазовим переходом, Петре! — шепоче Радж, обережно притрушуючи мій пломбір і свій дрібкою темних зернят кардамону та двома золотими нитками шафрану. — Удома в Бенгалії ми заморожуємо густе пряжене молоко з кардамоном і шафраном у конічних формочках у солоному льоді — це зветься \"кулфі\". Спробуй, що вийде, коли уральські вершки зустрінуть Калькутту!»",
            "\"Call it an Indo-Uralic phase transition, Petro!\" Raj murmurs, dusting a delicate pinch of dark cardamom seeds and two saffron threads over my *plombir* and his own. \"At home in Bengal we freeze dense reduced milk with cardamom and saffron inside conical tin molds packed in salted ice—*kulfi*. Taste what happens when Ural cream meets Calcutta!\""
          )
        },
        {
          text: L(
            "Я набираю першу ложечку з мельхіорової креманки: крижана, оксамитова солодкість пломбіру раптом розкривається на язиці смолистим теплом кардамону й тонкою медовою гірчинкою шафрану — ніби грудневий сніг раптом пронизало полудневе субтропічне сонце.",
            "I take a slow spoonful from the silver coupe: the cold velvet sweetness of the *plombir* suddenly opens on the tongue into warm resinous cardamom and honeyed saffron—as if December snow had been pierced straight through by subtropical noon."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Тепла ностальгія", "Fond Nostalgia"), emote: "🏛️" } },
          speaker: "rajesh",
          text: L(
            "Помітивши моє щире захоплення, Радж обіймає склянку чаю довгими смаглявими пальцями й задумливо дивиться на круглий мармур між нами: «Знаєш, що мені нагадує цей столик? Індійську кав'ярню на Коледж-стріт у Калькутті — просто навпроти Презіденсі-коледжу та нескінченних книжкових яток».",
            "Catching my unfeigned delight, Raj cradles his tea glass in long brown fingers and gazes fondly at the round marble slab between us: \"Do you know what this little table brings back to me? The Indian Coffee House on College Street in Calcutta, straight across from Presidency College and the second-hand bookstalls.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Його голос стає м'яким і майже музичним: «Уяви височенну білу залу на два поверхи з балконом, де під стелею ліниво крутяться трилопатеві вентилятори, розганяючи синій тютюновий дим і вологу спеку мусону. Офіціанти в білих тюрбанах із зеленими поясами носять по десять порцелянових чашок одразу поміж сотнею ось таких мармурових столиків».",
            "His voice softens into lyrical cadence: \"Picture a soaring two-story whitewashed hall with a gallery above, where three-bladed ceiling fans spin lazily through blue cigarette haze and monsoon heat, while waiters in starched white turbans and green sashes balance ten porcelain cups at once across a sea of round marble tables just like ours.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Палахкотлива пам'ять", "Luminous Memory"), emote: "📖" } },
          speaker: "rajesh",
          text: L(
            "«За чотири анни — ціну однієї чашки чорної кави — бідний студент-фізик міг сидіти там від другої дня до самої півночі, — усміхається він. — За нашим кутовим столиком учні Бозе сперечалися про космічні зливи й квантову статистику, поруч бенгальські поети-символісти черкали вірші на серветках, а через прохід молоді мрійники пошепки планували день, коли Індія сама володітиме своїм небом».",
            "\"For four annas—the price of a single black coffee—a penniless physics student could hold a table from two in the afternoon till midnight,\" he smiles. \"At our corner table Satyendra Bose's students argued cosmic-ray showers and quantum statistics, beside Bengali poets scribbling verse on napkins and fierce young dreamers plotting the day India would govern her own sky.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тихе впізнавання", "Quiet Recognition"),
          text: L(
            "Я повільно розмішую чай срібною ложечкою, відчуваючи дивний укол спорідненості: «У Києві кінця двадцятих у нас були такі самі столики в кав'ярнях на Хрещатику й Володимирській, Радже. Ми сперечалися про гільбертові простори й поліноми Кравчука за два кроки від поетів-неокласиків, які перекладали сонети над турецькою кавою... поки зиму не оголосили єдиною офіційною порою року».",
            "Stirring my tea slowly with a silver spoon, I feel an unexpected ache of kinship: \"Late-twenties Kyiv had those very marble tables along Khreshchatyk and Volodymyrska Street, Raj. Mathematicians from Kravchuk's seminar argued Hilbert spaces two paces from Neoclassicist poets translating French sonnets over Turkish coffee... before winter was decreed our sole official season.\""
          )
        },
        {
          music: "tender",
          stage: { center: { char: "rajesh", mood: L("Глибока ніжність", "Quiet Intimacy"), emote: "💗" } },
          text: L(
            "Гомін сусідніх столиків і тихе потріскування грамофона наче відступають за морозні візерунки на вікні. Сліпуча усмішка Раджа м'якшає, перетворюючись на щось набагато тихіше, беззахисніше й магнетично близьке, коли він невідривно дивиться мені в очі.",
            "Around us, the clink of spoons and the gramophone's murmur seem to recede behind the frost-ferns patterning the windowpane. Raj's radiant grin softens into something far quieter, unguarded, and magnetically close as his dark gaze holds mine."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Першої зими за колючим дротом, — промовляє він зовсім тихо, оксамитовим баритоном, призначеним лише для мене, — я прокидався о четвертій ранку від такого гострого тужіння за тими вечорами на Коледж-стріт, що аж у грудях нило. Навіть не за сонцем, Петре. За відчуттям, що навпроти сидить людина, перед якою не треба цензурувати власну душу».",
            "\"During my first winter behind barbed wire here,\" he says very softly, in a velvet baritone meant for my ears alone, \"I used to wake at four in the morning aching so fiercely for those College Street afternoons that my ribs hurt. Not even for the sun, Petro—for the feeling of sitting across from someone before whom you never had to edit your own soul.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Відкрите серце", "Open-Hearted Warmth"), emote: "☀️" } },
          speaker: "rajesh",
          text: L(
            "Радж обережно підсуває карбовану срібну шкатулку з кардамоном на середину мармурового столика — і його теплі довгі пальці неквапно торкаються краю моєї долоні біля креманки: «А тепер поглянь на мене. За вікном мінус п'ятнадцять, сніг по підвіконня — а недільний чай навпроти тебе повернув мені всю мою кав'ярню на Коледж-стріт, де між двома розумами й двома серцями немає жодної стіни».",
            "Gently, Raj slides the chased-silver cardamom box to the exact center of the marble—letting his long, warm fingertips come to rest deliberately against the edge of my hand beside the coupe: \"And look at me now. Fifteen below zero outside, snow banked to the sill—yet Sunday tea across from you has given me back my entire College Street Coffee House, without a single wall between two minds or two hearts.\""
          )
        }
      ],
      choicePrompt: () => L(
        "Як відповісти на відверте зізнання Раджа й дотик його теплих пальців за мармуровим столиком?",
        "How do you answer Raj's quiet confession and the warmth of his fingers across the marble table?"
      ),
      choices: () => [
        {
          label: L(
            "💗 Накрити його пальці своєю долонею біля срібної шкатулки й проголосити ваш столик вільною республікою Калькутти та Києва",
            "💗 Let your fingers close warmly over his beside the silver spice box and proclaim your table a free republic of Calcutta and Kyiv"
          ),
          tag: L("Раджеш +13💗 | Гідність +5", "Rajesh +13💗 | Dignity +5"),
          effects: { affection: { rajesh: 13 }, dignity: 5, noRivalry: true },
          next: "date_rajesh_cafe_a"
        },
        {
          label: L(
            "📐 Накреслити з ним на серветці жартівливу фазову діаграму «Коледж-стріт — Хрещатик», роззброївши пильного патрульного за буфетом",
            "📐 Sketch a playful 'College Street–Khreshchatyk' quantum phase diagram together on a napkin, disarming the patrol officer by the counter"
          ),
          tag: L("Раджеш +10💗 | Бімба +3% | Підозра -2", "Rajesh +10💗 | Bimba +3% | Suspicion -2"),
          effects: { affection: { rajesh: 10 }, bimba: 3, suspicion: -2, noRivalry: true },
          next: "date_rajesh_cafe_b"
        },
        {
          label: L(
            "❄️ Відсмикнути руку й сухо назвати його спогади про калькуттські кав'ярні пустими буржуазними мріями",
            "❄️ Withdraw your hand stiffly and dismiss his Calcutta Coffee House memories as idle bourgeois daydreaming"
          ),
          tag: L("Раджеш -9💗 | Образа +1", "Rajesh -9💗 | Resentment +1"),
          effects: { affection: { rajesh: -9 }, resentment: { rajesh: 1 }, noRivalry: true },
          next: "date_rajesh_cafe_c"
        }
      ]
    },

    date_rajesh_cafe_a: {
      bg: "cafe",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Ніжна відвага", "Unarmored Tenderness"),
          text: L(
            "Я не прибираю руки — навпаки, ледь повертаю долоню за тінню підсклянника, щоб мої пальці м'яко переплелися з його теплими пальцями просто біля срібної шкатулки. «Тоді домовилися, Радже: поки ми ділимо один мармуровий столик, Коледж-стріт і довоєнний Хрещатик залишаються непідвладними жодній комендатурі».",
            "I do not draw back; instead I turn my palm subtly in the shadow of the tea-glass holder until my fingers entwine warmly with his beside the silver box. \"Then let the treaty stand, Raj: wherever the two of us share a marble table, College Street and pre-war Khreshchatyk answer to no commandant on earth.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Сяюче щастя", "Radiant Tenderness"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "За круглими скельцями окулярів у Раджа перехоплює подих від тихого подиву, а великий палець ніжно стискає мою руку: «Ох, Петре... якби ти знав, як довго я чекав людину, яка розмовляє цією ж мовою тиші. Вип'ємо ж нашого пряного пломбіру за республіку двох!»",
            "Behind his round wire lenses Raj's breath catches in quiet wonder, his thumb pressing a warm, steady pulse against mine: \"Oh, Petro... if you only knew how far I traveled hoping to meet someone fluent in that exact silence. Let us toast our republic of two in saffron *plombir*!\""
          )
        },
        {
          text: L(
            "Ми цокаємося срібними ложечками з тихим кришталевим дзвоном і ще пів години неквапно допиваємо гарячий самоварний чай, обговорюючи поезію Тагора, київські каштани в травні й дивну геометрію долі, яка звела Бенгалію та Україну під одним засніженим дахом.",
            "We clink our silver spoons with a faint chime and linger another half-hour over steaming samovar refills—trading verses of Tagore for memories of Kyiv chestnut blossoms in May and marveling at the improbable geometry that brought Bengal and Ukraine to one snowbound table."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Закохане тепло", "Lingering Warmth"), emote: "☀️" } },
          text: L(
            "Коли ми виходимо в сині сутінки Зарічного-404, Радж непомітно перекладає срібну шкатулку з кардамоном у кишеню мого пальта — «на зберігання до наступної неділі» — і його плече торкається мого вздовж усієї засніженої алеї до монастиря.",
            "When we step back out into Zarechny-404's indigo dusk, Raj slips the tiny silver cardamom box into my overcoat pocket—\"for safekeeping until next Sunday\"—and walks close enough beside me down the snowy lane that our shoulders brush at every lamp-post."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_cafe_b: {
      bg: "cafe",
      music: "summer",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Іскристий інтелект", "Playful Brilliance"),
          text: L(
            "Залишивши мізинець біля його долоні, я дістаю вічне перо й присуваю паперову серветку: «Чотири анни за десятигодинний семінар поетів і фізиків — це ж ідеальна модель зв'язаних осциляторів! Погляньте, Радже: якщо взяти ароматичну ентропію кардамону за константу зв'язку...»",
            "Leaving my little finger resting warm against his knuckles, I uncapped my fountain pen and smoothed a paper napkin between our coupes: \"Four annas for a ten-hour symposium of poets and physicists is an ideal coupled-oscillator ensemble! Look here, Raj—if cardamom entropy acts as our coupling constant...\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Захоплений сміх", "Delighted Laughter"), emote: "📐" } },
          speaker: "rajesh",
          text: L(
            "Радж схиляється так близько, що його бордово-золотий шарф лоскоче мій рукав, і підхоплює перо з сяючими очима: «Стривай-стривай! Твій жартівливий інтеграл на серветці щойно скоротив розбіжний член у нашій матриці розсіювання для понеділкового звіту!»",
            "Raj leans in so close that his burgundy-and-gold scarf brushes my sleeve, seizing the pen with shining eyes: \"Wait—wait one second! Your joke partition integral on this napkin just canceled the divergent cross-term in our Monday scattering matrix!\""
          )
        },
        {
          text: L(
            "Черговий лейтенант охорони біля буфетної стійки підозріло зиркає на наш столик, але бачить лише двох диваків-учених, які натхненно списують серветку диференціалами під наглядом привітної Зінаїди Петрівни, — і заспокоєно махає рукою, викреслюючи нас зі списку спостереження.",
            "A duty security lieutenant peering suspiciously from the counter sees only two eccentric physicists furiously covering a dessert napkin in differential operators under Zinaida Petrovna's indulgent smile—and waves off his notebook with visible relief."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Сонячна вдячність", "Sunlit Complicity"), emote: "✨" } },
          speaker: "rajesh",
          text: L(
            "Ховаючи безцінну серветку з формулами до нагрудної кишені біля самого серця, Радж тепло стискає мій лікоть у дверях кафе: «Клянуся Коледж-стріт, Петре Болбочан — лише з тобою можна водночас їсти кулфі, дурити контррозвідку й розв'язувати квантову механіку!»",
            "Folding the priceless equation-covered napkin carefully into his breast pocket right over his heart, Raj squeezes my elbow warmly at the café door: \"By all the muses of College Street, Petro Bolbochan—only with you could a man eat *kulfi*, disarm counter-intelligence, and advance quantum mechanics in one sitting!\""
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_cafe_c: {
      bg: "cafe",
      music: "valse_noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Холодна броня", "Stiff Guardedness"),
          text: L(
            "Я різко прибираю руку зі столика й випрямляюся, ховаючись за крижану офіційність: «Студентські посиденьки в колоніальних кав'ярнях — це безплідне буржуазне мрійництво, докторе Чаттерджі. Раджу не романтизувати балаканину за чотири анни там, де від нас вимагають точних розрахунків».",
            "I pull my hand back stiffly from the marble and straighten into clipped formality: \"Bohemian lounging in colonial coffee houses is idle bourgeois daydreaming, Dr. Chatterjee. I advise against romanticizing four-anna café chatter in a place that demands hard wartime calculations.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Згасле світло", "Dimmed Warmth"), emote: "❄️" } },
          speaker: "rajesh",
          text: L(
            "Живе калькуттське літо миттєво згасає за скельцями його окулярів. Радж повільно збирає пальці, тихо клацає кришечкою срібної шкатулки й ховає її глибоко в кишеню жилета: «Вибачте, професоре Болбочан. Я забув, що навіть у неділю стіни тут переносять із собою за стіл».",
            "The living Calcutta summer vanishes behind his wire lenses in an instant. Slowly folding his fingers back, Raj clicks the little silver spice box shut and buries it deep inside his waistcoat: \"Forgive me, Professor Bolbochan. I forgot that some men carry the garrison walls right to the Sunday table.\""
          )
        },
        {
          text: L(
            "Недоїдений пломбір із золотими нитками шафрану самотньо тане в мельхіорових креманках, а веселий ленінградський джаз із грамофона раптом звучить фальшиво й пусто в раптовій мовчанці між нами.",
            "Between us, the saffron-flecked *plombir* melts untouched inside its silver coupes, while the cheerful Leningrad swing on the gramophone suddenly sounds tinny and hollow across twelve inches of cold stone."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Ввічлива відстань", "Polite Distance"), emote: "🧣" } },
          text: L(
            "Радж мовчки залишає рублі на блюдці, чемно притримує переді мною вхідні двері й крокує назад до монастиря на пів кроку осторонь — щільно закутавшись у свій шарф, мов у чужу зиму.",
            "Raj lays the rubles silently beside the saucer, holds the street door open with faultless, distant courtesy, and walks back toward the monastery half a pace apart—wrapped tightly inside his scarf against a chill that no longer comes solely from the Urals."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // DATE 2: DOM KULTURY VELVET CINEMA — DOVZHENKO'S EARTH, MONSOON SKIES & SILENCE
    // =========================================================================
    date_rajesh_cinema: {
      chapter: () => L(
        "НЕДІЛЬНЕ ПОБАЧЕННЯ • КІНОЗАЛ БУДИНКУ КУЛЬТУРИ: ЯБЛУНЕВИЙ ДОЩ ДОВЖЕНКА Й МУСОНИ БЕНГАЛІЇ",
        "SUNDAY DATE • DOM KULTURY VELVET CINEMA: DOVZHENKO'S RAIN, MONSOON SKIES & SHARED SILENCE"
      ),
      bg: "cinema",
      music: "valse_noir",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Оксамитова меланхолія", "Velvet Matinee Reverie"),
          text: L(
            "Недільний зал Будинку культури Зарічного-404 пахне старим вишневим оксамитом, кедровою тирсою, нагрітим целулоїдом і смаженим насінням у кишенях шинелей. Якимось дивом обласного кінопрокату замість чергового артилерійського журналу сьогодні крутять рідкісну архівну копію раннього українського поетичного кіно — сонячну притчу в дусі Довженкової «Землі».",
            "On Sunday afternoon Zarechny-404's Dom Kultury auditorium smells of faded crimson velvet, cedar sawdust, warm celluloid, and roasted sunflower seeds tucked inside overcoat pockets. By some miracle of misrouted regional film cans, today's archival matinee is no artillery newsreel, but a rare pre-war Ukrainian poetic print echoing Oleksandr Dovzhenko's *Earth*."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Тихе зачудування", "Hushed Wonder"), emote: "🎞️" } },
          text: L(
            "У останньому ряду під срібним вікном кінобудки Раджеш влаштовує свою високу постать у вузькому плюшевому кріслі поруч зі мною, поклавши пальто на коліна. Його бордово-золотий шарф ловить бурштинові відблиски настінних бра.",
            "In the back row beneath the projection booth's square window, Rajesh settles his tall frame into the narrow plush seat beside mine, folding his dark coat across his knees while his burgundy-and-gold paisley scarf catches the amber glow of the wall sconces."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Розглядаючи ліпних гіпсових амурів і потьмянілі золоті зірки на склепінні, Радж нахиляється до мене з лагідною усмішкою: «Поглянь на цю арку сцени, Петре! Наполовину провінційна опера, наполовину планетарій. Навіть порошинки у промені проєктора танцюють, мов треки космічних частинок у камері Вільсона!»",
            "Gazing up at the dusty plaster cherubs and flaking gilt stars overhead, Raj leans toward me with a fond grin: \"Look at that proscenium arch, Petro! Half provincial opera house, half planetarium. Even the dust motes drifting across the projector beam dance like cosmic-ray tracks inside a Wilson cloud chamber!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Стримана іронія", "Understated Wit"),
          text: L(
            "Я стишую голос до камерного шепоту: «У закритому атомному містечку, Радже, останній ряд напівпорожнього недільного кіносеансу — це найближчий аналог дипломатичної екстериторіальності, доступний двом фізикам без фальшивих паспортів».",
            "I lower my voice to a back-row murmur: \"Inside a fenced atomic garrison, Raj, the back row of a half-empty Sunday matinee is the closest thing to diplomatic extraterritoriality two theoretical physicists can obtain without forged passports.\""
          )
        },
        {
          music: "vyshnevyi_sad",
          text: L(
            "Бронзові бра повільно згасають; над нашими головами зацокотів кіноапарат, мов срібна швейна машинка часу, — і раптом біле полотно екрана заливають хвилі безкрайого українського жита, високі соняшники, обернені до світла, мов живі геліостати, й старі сади, обважнілі від серпневих яблук.",
            "The brass sconces dim to embers; overhead the projector clatters alive like a silver sewing machine of memory—and all at once the vast white screen floods with wind-rippled Ukrainian rye, towering sunflowers turned skyward like living heliostats, and ancient orchard boughs bowed heavy with August apples."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Зачарований погляд", "Spellbound Gaze"), emote: "✨" } },
          text: L(
            "Поруч зі мною Радж миттєво забуває про жарти й трохи подається вперед, цілком зачарований: мерехтливе срібло з екрана ковзає по його високих вилицях, густих віях і вигнутих скельцях круглих окулярів.",
            "Beside me, Raj forgets all playful banter and leans slightly forward, completely spellbound—flickering orchard silver gliding across his high cheekbones, dark lashes, and the curved lenses of his round wire spectacles."
          )
        },
        {
          text: L(
            "На екрані над степовим обрієм виростають величні грозові хмари, а за мить тепла літня злива обрушується просто крізь сонячне проміння: великі важкі краплі блищать на боках яблук, мокрому вишневому листі й задертих до неба, усміхнених обличчях женців.",
            "On screen, immense thunderheads tower above the steppe horizon, and seconds later a warm summer cloudburst breaks straight through blinding sunlight—fat raindrops glistening down the globes of apples, drenched cherry leaves, and the upturned, laughing faces of harvesters."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Трепетне впізнавання", "Hushed Recognition"), emote: "🌧️" } },
          speaker: "rajesh",
          text: L(
            "Радж схиляється до мого плеча так близько, що м'яка вовняна торочка його бордово-золотого шарфа торкається моєї шиї, приносячи тонкий дух сандалу й зеленого кардамону: «Боже милий, Петре... подивися на це світло крізь воду. Ти знаєш, на що це схоже?»",
            "Raj leans sideways until the soft wool fringe of his burgundy-and-gold scarf brushes my collar with its faint trace of sandalwood and green cardamom, whispering in awed hush: \"My God, Petro... look at that sunlight streaming right through the rain. Do you know what that is?\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха туга за домом", "Soft Homesick Warmth"),
          text: L(
            "Дивлячись на мокрі яблука, від яких стискається серце кожного киянина, я шепочу у відповідь: «В Україні ми звемо це сліпим дощем — коли сонце й громова хмара ділять одне серпневе небо над садами понад Россю та Дніпром».",
            "Watching those rain-washed apples that tighten every Kyiv heart, I whisper back: \"In Ukraine we call it a blind rain—*slipyi doshch*—when full sun and thundercloud share one August sky above the orchards along the Ros and the Dnipro.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Поетичне сяйво", "Poetic Luminosity"), emote: "🌿" } },
          speaker: "rajesh",
          text: L(
            "«А в Бенгалії ми зустрічаємо його рідного брата щороку наприкінці травня й у червні! — гаряче шепоче Радж, і в його темних очах відбивається срібна злива з екрана. — Ми звемо його \"Калбайшакхі\" — перший північно-західний передмусонний шквал, що летить до річки Хуґлі після тижнів білої спеки, саме тоді, коли манго в гаях наливаються соком!»",
            "\"In Bengal we greet its twin brother every late May and June!\" Raj whispers back, orchard rain shimmering across his dark pupils. \"We call it *Kalbaishakhi*—the first nor'wester monsoon burst rushing toward the Hooghly after weeks of white-hot dust, right when the mangoes hang heaviest in the groves!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Його тихий голос звучить у напівтемряві мов старовинна раґа: «Спершу над дахами Калькутти замовкають ворони, небо стає фіолетово-індиговим, а потім тепла злива періщить по манговому листю, поки крізь завісу води б'ють золоті списи сонця. Тагор склав десятки пісень мусону — \"Варша Манґал\" — саме про цю мить, коли спрагла земля знову п'є».",
            "His murmur carries the cadence of an evening raga: \"First the crows fall silent above Calcutta's rooftops, the sky bruises violet-indigo, and then warm rain hammers the mango leaves while golden lances of sun pierce straight through the water. Tagore composed dozens of monsoon songs—*Varsha Mangal*—for that exact shiver when parched earth drinks again.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибоке зворушення", "Stirred Stillness"),
          text: L(
            "Я дивлюся вже не на екран, а на профіль Раджа, освітлений українським садовим дощем, — вражений тихим дивом того, як за шість тисяч кілометрів одна від одної дві річки й дві поезії навчилися дихати одним і тим самим трепетом перед небом.",
            "For a long moment I look not at the screen, but at Raj's profile silvered by Ukrainian orchard rain—struck by the quiet miracle that six thousand kilometers apart, two great rivers and two poetries learned to breathe the very same awe beneath a storm."
          )
        },
        {
          music: "tender",
          text: L(
            "На середині епізоду хвіст кіноплівки м'яко ляскає в апаратній нагорі: заслінка проєктора клацає на перезарядку бобіни, але сонний кіномеханік забуває увімкнути люстри, залишаючи оксамитову залу в густих рубінових сутінках аварійних ліхтарів.",
            "Mid-sequence, the film tail slaps softly inside the booth upstairs: the shutter clicks shut for a reel change, yet the drowsy projectionist forgets to raise the house chandeliers, leaving the velvet hall suspended in deep ruby twilight from the exit lamps."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Неквапна ніжність", "Steady Tenderness"), emote: "💗" } },
          text: L(
            "Жоден із нас не відсовується. У раптовій тиші після фортепіанного супроводу я відчуваю надійне тепло його плеча біля свого — а за мить довгі, гарячі пальці Раджа м'яко й напрочуд спокійно лягають просто поверх моєї руки на потертому оксамитовому підлокітнику між нами.",
            "Neither of us shifts away. In the sudden hush after the recorded piano fades, I feel the solid warmth of Raj's shoulder resting against mine—and a breath later his long, warm fingers settle gently, unmistakably steady, right over my hand on the worn velvet armrest between us."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Він не відсмикує долоні й не вдає, ніби цей дотик випадковий. Лише ледь повертає голову так, що наші скроні розділяють лічені вершки в рубіновій півтемряві: «Ти помічав одну річ у старому кіно, Петре? П'ять комісій можуть різати титри, викидати сцени, замикати коробки з плівкою в іржавих сейфах на п'ятнадцять років...»",
            "He does not flinch or pretend the contact happened by chance. Turning his head just enough that mere inches separate our temples in the ruby half-dark, he murmurs: \"Have you ever noticed one truth about old cinema, Petro? Five committees can scissor intertitles, cut scenes, bolt film cans inside rusty vaults for fifteen years...\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Тиха віра", "Luminous Conviction"), emote: "🕯️" } },
          speaker: "rajesh",
          text: L(
            "Його великий палець проводить повільну, заспокійливу лінію по тильному боку моєї долоні: «...але варто одній лампі засвітити крізь целулоїд хоч на двадцять секунд — і цілий втрачений сад, його вітер, його гідність і ніжність виходять із неволі просто нам у груди. Світло просто відмовляється сидіти під замком у залізній коробці».",
            "His thumb traces a slow, reassuring arc across the back of my hand: \"...yet the instant one lamp shines through celluloid for twenty seconds, an entire vanished orchard—its wind, its dignity, its tenderness—walks straight out of captivity into our chests. Light flatly refuses to stay locked inside an iron projector box.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Живе серцебиття", "Disarmed Pulse"),
          text: L(
            "Під його широкою теплою долонею я раптом виразно чую власний пульс — рівний, живий і беззахисний після стількох років крижаної витримки в слідчих коридорах та режимних лабораторіях.",
            "Beneath the quiet shelter of his palm I suddenly feel my own pulse—steady, unhurried, and disarmingly alive after so many years of armored composure down interrogation corridors and guarded laboratories."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Ніжне очікування", "Quiet Devotion"), emote: "☀️" } },
          speaker: "rajesh",
          text: L(
            "Нагорі друга бобіна тихо стає на зубці механізму, готуючись знову пролити срібний світанок на темні ряди, а темні очі Раджа невідривно дивляться в мої крізь рубінову сутінь: «Залишся ось так поруч, коли на екран повернеться дощ, Петре. Здається, сьогодні я нарешті зрозумів твою Україну — бо вона відчувається як дім».",
            "Upstairs, the second reel clicks onto its brass sprockets, ready to pour silver dawn back over the dark rows, while Raj's dark gaze holds mine through the ruby hush: \"Stay right here beside me when the rain returns on screen, Petro. I think today I finally understood your Ukraine—because beside you, she feels like home.\""
          )
        }
      ],
      choicePrompt: () => L(
        "Поки кінозал завмер у рубіновій півтемряві перед другою частиною фільму, як ти відповіси на дотик Раджа?",
        "While the velvet auditorium hangs in ruby twilight before the second reel begins, how do you answer Raj's hand over yours?"
      ),
      choices: () => [
        {
          label: L(
            "💗 Повернути долоню назустріч його пальцям під краєм його шарфа й пошепки відповісти рядком української поезії на його бенгальський мусон",
            "💗 Turn your palm upward to entwine your fingers with his beneath his paisley scarf, answering his Bengali monsoon with a whispered Ukrainian verse"
          ),
          tag: L("Раджеш +13💗 | Гідність +6 | Мораль +4", "Rajesh +13💗 | Dignity +6 | Moral +4"),
          effects: { affection: { rajesh: 13 }, dignity: 6, moral: 4, noRivalry: true },
          next: "date_rajesh_cinema_a"
        },
        {
          label: L(
            "📖 Не забираючи руки з-під його тепла, пошепки розповісти йому про вирізані цензурою сцени й передати рукописний аркуш заборонених віршів",
            "📖 Keep your hand warm beneath his while whispering the uncut history of the censored montage—and slip him a hand-copied leaf of forbidden verse"
          ),
          tag: L("Раджеш +10💗 | Самвидав +1", "Rajesh +10💗 | Samizdat +1"),
          effects: { affection: { rajesh: 10 }, samizdat: 1, noRivalry: true },
          next: "date_rajesh_cinema_b"
        },
        {
          label: L(
            "❄️ Скуто висмикнути руку з підлокітника й сухо розкритикувати фільм за невиконання норм тракторного обробітку",
            "❄️ Pull your hand back stiffly from the armrest and mutter a dry critique of the film's collective tractor quotas"
          ),
          tag: L("Раджеш -9💗 | Образа +1", "Rajesh -9💗 | Resentment +1"),
          effects: { affection: { rajesh: -9 }, resentment: { rajesh: 1 }, noRivalry: true },
          next: "date_rajesh_cinema_c"
        }
      ]
    },

    date_rajesh_cinema_a: {
      bg: "cinema",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Відверта ніжність", "Quiet Devotion"),
          text: L(
            "У рубіновій сутіні я повільно повертаю долоню догори, сплітаючи пальці з його довгими теплими пальцями під складкою його бордово-золотого шарфа, і шепочу йому на вухо рядок Максима Рильського про стиглі яблука й прозору осінню блакить, якої не візьме жодна іржа.",
            "In the ruby gloom I turn my palm upward, twining my fingers completely through his long warm ones beneath a fold of his burgundy-and-gold scarf, and whisper against his ear Maksym Rylsky's verse of heavy apples and clear skies that no iron rust can stain."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Глибоке щастя", "Moved Beyond Words"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "Проєктор знову оживає срібним спалахом, і я бачу, як зволоженими від розчулення очима Радж усміхається мені за окулярами, притискаючи наші сплетені руки до теплого сукна свого пальта: «Дві річки, Петре... Хуґлі й Дніпро тепер течуть в один океан».",
            "Overhead the projector flares back to silver life, catching the luminous sheen behind Raj's spectacles as he presses our joined hands gently against the warm wool of his coat: \"Two rivers, Petro... from tonight the Hooghly and the Dnipro empty into the same sea.\""
          )
        },
        {
          text: L(
            "Усю другу частину фільму ми дивимося пліч-о-пліч у майже невагомій тиші: щоразу, коли на екрані вітер гойдає соняшники чи яблуневе гілля, його пальці м'яко відповідають моїм у затінку вовняного шарфа.",
            "Through the entire second reel we sit shoulder-to-shoulder in weightless stillness; every time wind ripples across the screen's sunflowers or rain-bright boughs, his fingers answer mine with a quiet squeeze beneath the paisley wool."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Сяючий спокій", "Serene Radiance"), emote: "🌙" } },
          text: L(
            "Коли ми виходимо на засніжені сходи Будинку культури під першими вечірніми зорями, жодному з нас не потрібні гучні слова — те срібне світло з кінозалу й далі світиться між нами в зимовій тиші.",
            "When we step out onto the snow-dusted portico beneath the first winter stars, neither of us needs loud declarations—that escaped silver orchard light keeps glowing steadily between us all the way back through the frost."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_cinema_b: {
      bg: "cinema",
      item: "samizdat_book",
      music: "vyshnevyi_sad",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Довіра підпільника", "Conspiratorial Trust"),
          text: L(
            "Не забираючи руки з-під його теплої долоні, я тихо розповідаю йому історію трьох вирізаних цензурою філософських сцен тридцятого року — про кругообіг зерна, смерті й свободи — і непомітно виймаю з внутрішньої кишені тонкий зшиток цигаркового паперу.",
            "Leaving my hand resting warmly beneath his palm, I whisper the true history of three philosophical montage sequences excised by censors in nineteen-thirty—on grain, mortality, and free human dignity—and slip a thin sheaf of onion-skin paper from my inner breast pocket."
          )
        },
        {
          item: "samizdat_book",
          stage: { center: { char: "rajesh", mood: L("Священна повага", "Reverent Gratitude"), emote: "📖" } },
          speaker: "rajesh",
          text: L(
            "При світлі проєктора Радж розгортає край аркуша й упізнає мою каліграфічну копію заборонених сонетів київських неокласиків поруч із моїм власним українським перекладом «Ґітанджалі» Тагора: «Петре... ти переписав Тагора українською мовою для мене?»",
            "By the returning silver beam Raj unfolds one corner and recognizes my fountain-pen transcription of banned Kyiv Neoclassicist sonnets paired beside my own Ukrainian rendering of Tagore's *Gitanjali*: \"Petro... you translated Tagore into Ukrainian by hand—for me?\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тепла посмішка", "Gentle Kyiv Smile"),
          text: L(
            "«Ви ж самі щойно довели, докторе Чаттерджі, що світло не сидить у залізній коробці, — шепочу я, коли його пальці вдячно стискають мої. — Тепер Калькутта й Київ мають спільний рукопис».",
            "\"You proved the theorem yourself thirty seconds ago, Dr. Chatterjee—light refuses to stay locked in iron cans,\" I murmur as his fingers tighten gratefully around mine. \"Now Calcutta and Kyiv share a single manuscript.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Незламне світло", "Undefeated Light"), emote: "✨" } },
          text: L(
            "Радж ховає безцінний зшиток до внутрішньої кишені біля самого серця й до кінця сеансу тримає мою руку під прикриттям свого шарфа, немов охороняючи нашу спільну таємницю від усього світу.",
            "Tucking the fragile samizdat leaves into his inner pocket directly over his heart, Raj keeps his warm hand folded over mine beneath his scarf till the final frame fades, guarding our shared contraband of light against the entire century."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_cinema_c: {
      bg: "cinema",
      music: "valse_noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Казенна сухість", "Bureaucratic Frost"),
          text: L(
            "Я рвучко прибираю руку з оксамитового підлокітника на власне коліно й прокашлююся: «Надмірний ліризм монтажу лише маскує відсталу агротехніку тридцятого року, докторе Чаттерджі. У фільмі геть не розкрито норми виробітку машинно-тракторних станцій».",
            "I jerk my hand off the velvet armrest onto my own knee and clear my throat stiffly: \"Excessive lyrical montage merely obscures backward nineteen-thirty agronomy, Dr. Chatterjee. The script fails entirely to quantify machine-tractor station output quotas.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Тихий біль", "Wounded Stillness"), emote: "❄️" } },
          speaker: "rajesh",
          text: L(
            "Пальці Раджа на мить завмирають на порожньому червоному оксамиті, а потім він повільно складає руки на колінах і щільніше загортає край свого шарфа: «Звісно, професоре. Машинно-тракторні станції. Як необачно з мого боку було заговорити про дощ».",
            "Raj's fingers linger half a second on the bare crimson velvet before he folds both hands quietly back into his lap, drawing the fringe of his paisley scarf inward: \"Of course, Professor. Machine-tractor stations. How careless of me to speak of rain.\""
          )
        },
        {
          text: L(
            "Коли спалахує друга бобіна, срібні яблуневі сади на екрані раптом здаються холодними й чорно-білими, а два вершки між нашими кріслами перетворюються на нездоланну крижану прірву.",
            "When the second reel flickers across the hall, the silver orchards on screen suddenly look stark and ash-gray, and the two inches separating our armrests yawn wider than an Arctic strait."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Стримана самотність", "Guarded Solitude"), emote: "🧣" } },
          text: L(
            "Після сеансу Радж чемно пропускає мене вперед до виходу й усю дорогу до монастирської брами мовчить, дивлячись лише на низьке олов'яне небо над колючим периметром.",
            "After the curtain falls, Raj motions me politely ahead through the lobby doors and walks all the way back to the monastery gatehouse in unbroken silence, his eyes fixed solely on the leaden sky above the wire."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // DATE 3: ZARECHNY-404 BOULEVARD & CRIMSON TRAM NO. 4 — CALCUTTA TRAMS & TANGERINES
    // =========================================================================
    date_rajesh_town: {
      chapter: () => L(
        "НЕДІЛЬНЕ ПОБАЧЕННЯ • БУЛЬВАР ЗАРІЧНОГО-404 І ТРАМВАЙ №4: МАНДАРИНИ ТА КАЛЬКУТТСЬКІ РЕЙКИ",
        "SUNDAY DATE • ZARECHNY-404 BOULEVARD & CRIMSON TRAM NO. 4: CALCUTTA TRAMWAYS & WINTER TANGERINES"
      ),
      bg: "town",
      item: "oranges",
      music: "troika",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Бадьорий бульварний променад", "Crisp Boulevard Promenade"),
          text: L(
            "Сонячний недільний полудень перетворює засніжену липову алею Зарічного-404 на сліпучу галерею з кришталю й інею. Повз дерев'яні кіоски та вітрину «Воєнторгу» риплять полози санок, а з міського репродуктора бадьоро котиться акордеонний вальс.",
            "Bright Sunday noon turns Zarechny-404's snow-laden linden boulevard into a dazzling gallery of quartz and hoarfrost. Past painted timber kiosks and the *Voentorg* shopfront, sleigh runners squeak cheerfully in crisp snow while a lively accordion tune drifts from the municipal loudspeaker."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Сонце серед зими", "Summer in the Snow"), emote: "☀️" } },
          text: L(
            "Крокуючи поруч зі мною широким легким кроком, майже двометровий Раджеш притягує захоплені погляди половини вулиці: стрункий смаглявий бенгальський джентльмен у блискучих круглих окулярах, чий довгий бордово-золотий шарф із візерунком «пейслі» майорить на морозі, мов святковий прапор.",
            "Striding easily shoulder-to-shoulder beside me, six-foot-three Rajesh draws enchanted second glances from half the promenade—a tall, bronze-skinned Bengali gentleman with gleaming wire spectacles whose long burgundy-and-gold paisley scarf streams through the frost like a festival banner."
          )
        },
        {
          item: "oranges",
          text: L(
            "Біля зеленого дощатого ятки, куди щойно завезли рідкісний зимовий ящик духмяних грузинських мандаринів, троє закутаних у кролячі шапки й валянки малюків завмирають із роззявленими ротами — дивлячись на Раджа знизу вгору так, наче зі сторінок казкової книжки просто в сніг зійшов заморський звездочет.",
            "Outside a green timber stall where a rare winter crate of fragrant Georgian tangerines has drawn a lively Sunday queue, three toddlers bundled into rabbit-fur hats and felt *valenki* boots freeze in round-eyed wonder—staring up at Raj as though a star-prince had stepped straight out of a storybook onto the snow."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лагідна київська іронія", "Fond Kyiv Deadpan"),
          text: L(
            "Я стиха всміхаюся в засніжені вуса: «Обережніше, докторе Чаттерджі. Юні громадяни Зарічного-404 переконані, що ви прибули сюди прямим рейсом із багдадської астрономічної академії Шахерезади».",
            "I murmur fondly behind my frost-rimmed mustache: \"Tread gently, Dr. Chatterjee. Zarechny-404's youngest citizens appear convinced you arrived nonstop from Scheherazade's Royal Academy of Astronomy.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Дитяча щирість", "Pure Warmhearted Delight"), emote: "🦢" } },
          text: L(
            "Анітрохи не ніяковіючи, Радж дарує малечі свою сліпучу літню усмішку, присідає в сніг на рівень очей найменшого хлопчика — який ось-ось розплачеться через упущену в замет рукавичку, — обтрушує її від снігу й дістає з кишені квадратик цупкого обгорткового паперу.",
            "Not a whit self-conscious, Raj beams that summer-in-a-winter-castle smile of his, crouches right down in the snow to eye level with the smallest boy—who is trembling on the verge of tears over dropping a mitten—brushes the snow off the wool, and draws a crisp square of wrapping paper from his pocket."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Чотирма вправними рухами довгих пальців експериментатора, звиклих збирати фольгу для камер космічних променів, Радж складає витонченого паперового лебедя з гофрованими крилами, легенько натискає на хвіст, щоб птах вклонився, і садовить його малюкові на рукавичку: «Тримай міцно! У Бенгалії цей птах летить попереду весняних човнів — він підкаже квітню дорогу сюди!»",
            "With four deft creases of an experimentalist's long fingers accustomed to mounting cloud-chamber foils, Raj folds an exquisite paper swan with pleated wings, taps its tail so the bird bows, and sets it atop the child's mittened palm: \"Hold him tight! In Bengal this fellow flies ahead of the spring riverboats—he'll show April the way here!\""
          )
        },
        {
          item: "oranges",
          text: L(
            "Малюк заходиться дзвінким, щасливим реготом, втомлені матері в черзі розцвітають теплими усмішками, а суворий продавець за прилавком без зайвих слів насипає нам у паперовий кульок цілий кілограм найсоковитіших абхазьких мандаринів із живими смарагдовими листочками на гілочках.",
            "The toddler gasps and bursts into silvery giggles, weary mothers down the queue thaw into beaming smiles, and when our turn arrives the gruff vendor wordlessly scoops a full kilogram of his plumpest, sun-bright Abkhazian tangerines—emerald leaves still clinging to the stems—into our paper cone."
          )
        },
        {
          bg: "tram",
          music: "summer",
          text: L(
            "З кінця бульвару лунає веселий мідний передзвін! Червоний дерев'яний трамвай №4, вкритий морозним мереживом і сиплючи синьо-фіолетовими іскрами з дуги на обмерзлий дріт, зі скрипом гальмує біля зупинки — і ми з Раджем заскакуємо на задній майданчик, сідаючи на рейкову дубову лаву.",
            "Down the avenue rings a merry brass gong! Rattling Crimson Streetcar No. 4—its red timber flanks laced with rime and overhead pantograph showering blue-violet sparks along the copper wire—groans to a halt at the stop, and Raj and I swing aboard onto the slatted oak bench in back."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Хлоп'ячий захват", "Boyish Exultation"), emote: "🚋" } },
          speaker: "rajesh",
          text: L(
            "Коли вагон рушає з мелодійним гудінням тягових моторів, Радж із неприхованим хлоп'ячим щастям розглядає плетений шкіряний шнур дзвінка й латунні поручні: «Ох, послухай лише цей спів якоря, Петре! Причепи позаду другий дерев'яний вагон і повісь спереду латунний круг маршруту — і ми вже котимося по Коледж-стріт у Калькутті!»",
            "As the car lurches forward with a musical whirr of traction motors, Raj gazes up at the braided leather bell-cord and polished brass grab-rails in unguarded boyish delight: \"Oh, just listen to that armature sing, Petro! Hitch a second wooden trailer behind us and hang a brass route-disc on the fender, and we could be gliding down College Street in Calcutta!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Сонячний аромат цитрусів", "Citrus-Bright Curiosity"),
          text: L(
            "Я починаю чистити один із яскравих мандаринів, наповнюючи наш морозний куток трамвая солодким ефірним туманом південної цедри: «У Калькутті під мусонними зливами бігають електричні трамваї? Зізнаюся, я уявляв пороми на Хуґлі й легкі двоколки».",
            "I begin peeling one of the bright tangerines, filling our frosty corner of the tramcar with a sweet mist of citrus oil and southern sun: \"Calcutta runs electric streetcars straight through the monsoon? Somehow my imagination stopped at Hooghly river ferries.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Гордий калькуттець", "Proud Calcuttan Glow"), emote: "⚡" } },
          speaker: "rajesh",
          text: L(
            "«Найкращі електричні трамваї в усій Азії ще з тисяча дев'ятсот другого року! — гордо виголошує Радж, вдячно приймаючи з моїх пальців соковиту часточку мандарина. — Кремово-зелені подвійні вагони з відкритими решітчастими вікнами й вентиляторами під стелею! Щоранку о пів на восьму я їхав п'ятим маршрутом повз велетенські баньяни Майдану й книжкові ряди Еспланади до Презіденсі-коледжу».",
            "\"The finest electric tramways in all Asia since nineteen-oh-two!\" Raj proclaims proudly, accepting a jewel-bright tangerine segment from my fingers with a grateful nod. \"Cream-and-green double cars with slatted breeze-windows and ceiling fans overhead! Every morning at half-past seven I rode Route Five past the giant banyan trees of the Maidan and the Esplanade bookstalls toward Presidency College.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "За скельцями окулярів світиться жива юність, поки за вікном трамвая миготять засніжені уральські сосни: «Перший клас коштував сім пайсів, а другий — п'ять, із точнісінько такими дерев'яними лавами! Я завжди сідав у другий клас біля вікна, тримаючи на колінах \"Принципи квантової механіки\" Поля Дірака, вдихав запах смаженого арахісу й річкового вітру з Хуґлі, поки трамвайні дзвінки перегукувалися на кожному перехресті».",
            "Youthful sunlight dances behind his lenses as snowy Ural pines blur outside the glass: \"First class cost seven pice, second class five—with wooden slat benches identical to this one! I always rode second class by the open window with Paul Dirac's *Principles of Quantum Mechanics* balanced on my knees, breathing roasted peanuts and wet breeze off the Hooghly while tram bells sang at every crossing.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Ніжна усмішка", "Warm Visualization"),
          text: L(
            "Простягаючи йому ще одну бурштинову часточку мандарина, я мимоволі всміхаюся, так виразно уявивши двадцятирічного Раджа, який складає ці свої нескінченні ноги на дерев'яній лаві калькуттського трамвая над розгорнутим томом Дірака.",
            "Offering him another amber wedge of tangerine, I cannot help smiling at the vivid picture of twenty-year-old Raj folding those endless legs onto a rattling Calcutta wooden bench over an open volume of Dirac."
          )
        },
        {
          text: L(
            "На лісовому розвороті двері вагона ненадовго розчиняються, випускаючи двох закутаних пенсіонерів, — і різкий порив крижаного вітру зі сніговою крупою пролітає вздовж підлоги, змушуючи мене мимохіть здригнутися в комірі пальта.",
            "At the pine-wood junction the sliding doors bang open briefly to let off two bundled pensioners, sending a sudden gust of icy wind and spindrift swirling down the aisle until an involuntary shiver catches my collar."
          )
        },
        {
          music: "tender",
          stage: { center: { char: "rajesh", mood: L("Дбайлива ніжність", "Protective Tenderness"), emote: "🧣" } },
          text: L(
            "Радж помічає це ледь вловиме тремтіння тієї ж миті. Не кажучи ні слова, він розмотує половину свого довгого, густого бордово-золотого шарфа з кашемірової вовни й дбайливо перекидає її через мої груди й далеке плече, надійно заправляючи торочку під борт мого пальта.",
            "Raj catches that tiny tremor in the same heartbeat. Without a word of preamble, he unwinds half the generous length of his thick burgundy-and-gold cashmere-wool scarf from his own throat and drapes it carefully across my chest and far shoulder, tucking the fringed end snugly inside my lapel."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Оскільки другий кінець шарфа залишається на шиї самого Раджа, спільна вовняна петля притягує нас впритул один до одного на хисткій лаві — тепла від його тіла, напоєна духом кардамону, кедра й свіжої мандаринової цедри. Радж тихо сміється з лагідною лукавинкою в очах: «Суто закон збереження тепла, професоре Болбочан. Два зв'язані тіла в одній оболонці втрачають удвічі менше енергії на уральському протязі».",
            "Because the other half of the scarf still loops Raj's own neck, the shared wool draws us within inches on the swaying bench—warm from his skin and fragrant with cardamom, cedar, and fresh tangerine zest. Raj chuckles softly, dark eyes crinkling with tender mischief: \"Strictly conservation of thermal energy, Professor Bolbochan. Two coupled bodies sharing one boundary layer lose half the heat to a Ural draft.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тепла близькість", "Tethered Warmth"),
          text: L(
            "Я опускаю погляд на багряно-золотий візерунок «пейслі», що з'єднав моє темне київське пальто з його коміром, і відчуваю, як кожне погойдування вагона на засніжених рейках м'яко притискає наші плечі й коліна одне до одного.",
            "Glancing down at the glowing burgundy-and-gold paisley bridge linking my dark Kyiv overcoat to his lapel, I feel every gentle roll of the streetcar along the snowy rails press our shoulders and knees warmly together."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Щира закоханість", "Soft Devotion"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "За вікном ранні зимові сутінки перетворюють ліхтарі вздовж колії на розмиті бурштинові зірки крізь паморозь на склі. Радж стишує голос так, що він звучить лише всередині нашого спільного теплого кокона: «Тоді, в ранкових трамваях повз Майдан із Діраком на колінах, я часто гадав, куди врешті-решт виведе моя світова лінія. Якби хтось сказав мені, що найкращою поїздкою в моєму житті стане засніжений уральський трамвай, де один шарф зв'язує мене з блискучим, неможливим чоловіком із Києва... я б усміхався до самої річки».",
            "Outside, early winter dusk blurs the trackside lamps into amber stars across the frosted pane. Raj lowers his voice until it lives solely inside the warm cocoon of our shared scarf: \"Back on those morning trams past the Maidan with Dirac on my knees, Petro, I used to wonder where on earth my world-line would carry me. Had someone told me the finest ride of my life would be a snowy Ural streetcar tethered by one scarf to a brilliant, impossible man from Kyiv... I would have smiled all the way to the river.\""
          )
        }
      ],
      choicePrompt: () => L(
        "Трамвай №4 підходить до вечірнього лісового кільця, а один бордово-золотий шарф тримає вас плече до плеча. Що ти зробиш?",
        "Crimson Streetcar No. 4 approaches the evening forest loop while one burgundy-and-gold scarf holds you shoulder-to-shoulder. What do you do?"
      ),
      choices: () => [
        {
          label: L(
            "💗 Заплатити кондукторці три рублі за повне додаткове коло маршруту, щоб не розмотувати спільний шарф, і ділити з ним мандарини в сутінках",
            "💗 Pay the conductress three rubles for a full extra loop of the line so neither of you has to unwind the shared scarf, sharing tangerines into the dusk"
          ),
          tag: L("Раджеш +14💗 | Рублі -3 | Гідність +5", "Rajesh +14💗 | Rubles -3 | Dignity +5"),
          effects: { affection: { rajesh: 14 }, rubles: -3, dignity: 5, noRivalry: true },
          next: "date_rajesh_town_a"
        },
        {
          label: L(
            "⚡ Залишаючись у спільному шарфі, разом вивести пальцем на замерзлому склі трамвая релятивістську траєкторію Дірака для іскор пантографа",
            "⚡ Stay tucked inside the shared scarf and trace a relativistic Dirac trajectory together on the frosted tram window beside the trolley sparks"
          ),
          tag: L("Раджеш +10💗 | Бімба +3%", "Rajesh +10💗 | Bimba +3%"),
          effects: { affection: { rajesh: 10 }, bimba: 3, noRivalry: true },
          next: "date_rajesh_town_b"
        },
        {
          label: L(
            "❄️ Ніяково скинути його половину шарфа зі свого плеча, буркнувши, що громадський трамвай — не місце для фамільярності",
            "❄️ Push his half of the scarf off your shoulder self-consciously, muttering that a municipal streetcar is no place for familiarity"
          ),
          tag: L("Раджеш -9💗 | Образа +1", "Rajesh -9💗 | Resentment +1"),
          effects: { affection: { rajesh: -9 }, resentment: { rajesh: 1 }, noRivalry: true },
          next: "date_rajesh_town_c"
        }
      ]
    },

    date_rajesh_town_a: {
      bg: "tram",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Ніжна щедрість", "Unrushed Tenderness"),
          text: L(
            "Коли старенька кондукторка в пуховій хустці зазирає з переднього майданчика, я не ворушу лівим плечем, щоб не натягувати наш спільний шарф, а правою рукою простягаю їй три рублі: «Два квитки на повне лісове коло без висадки, матінко. У нас триває важливий індо-український тепловий експеримент».",
            "When the elderly conductress in her knitted shawl peers back down the aisle, I keep my left shoulder perfectly still so as not to tug our shared scarf and press three rubles into her mitten with my right: \"Two full forest-loop tickets without disembarking, little mother. We are conducting a delicate Indo-Ukrainian thermal experiment.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Сяюча ніжність", "Luminous Joy"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "Кондукторка добродушно всміхається й відриває нам стрічку квитків, а в напівпорожньому задньому кутку вагона Радж тихо сміється й бере з моїх пальців солодку мандаринову часточку, ледь торкнувшись мого кінчика пальця теплими губами: «П'ять пайсів за другий клас у Калькутті ніколи не купували такого щастя, Петре».",
            "Chuckling kindly, the conductress tears off two paper ribbons and retreats up front, while in our quiet rear corner Raj laughs softly and takes a sweet tangerine wedge straight from my fingers, his warm lips brushing my fingertip for a heartbeat: \"Five pice in Calcutta second class never bought half this happiness, Petro.\""
          )
        },
        {
          text: L(
            "Ми їдемо крізь засніжений сосновий бір ціле вечірнє коло: сині спалахи трамвайної дуги осявають верхівки ялин, мов падаючі зірки, а під прикриттям бордово-золотого шарфа широка долоня Раджа знаходить мою руку просто в кишені мого пальта й більше не відпускає.",
            "All around the snowy pine loop the crimson tram sways onward: blue pantograph flashes light the fir treetops like shooting stars, while beneath the shelter of the burgundy-and-gold scarf Raj's warm hand slips inside my coat pocket to fold steadily around mine."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Тихе благословення", "Radiant Devotion"), emote: "🌙" } },
          text: L(
            "Лише біля самої монастирської зупинки ми неохоче розмотуємо один шарф на двох — але в кишенях наших пальт залишаються стиглі південні мандарини, а на губах — солодкий смак цитрусів і спільної зими, що раптом стала теплішою за травень.",
            "Only when the monastery gatehouse stop finally clangs outside do we reluctantly unwind our single scarf for two—carrying pockets full of fragrant tangerines and the quiet certainty of a winter evening suddenly warmer than May."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_town_b: {
      bg: "tram",
      music: "summer",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Граційний азарт", "Playful Physics Spark"),
          text: L(
            "Анітрохи не відсуваючись у нашому спільному вовняному шарфі, я проводжу пальцем по паморозі на трамвайному склі, малюючи спіральну криву просто поверх бурштинового ореолу вуличного ліхтаря: «Раз ми вже їдемо з вашим томом Дірака, Радже, подивіться на іскри пантографа — це ж чиста спінова прецесія в поперечному полі!»",
            "Without yielding an inch inside our shared wool cocoon, I trace a clean spiral curve with one fingertip across the frosted tram window right over an amber streetlamp halo: \"Since we are riding with your copy of Dirac in spirit, Raj, watch those trolley sparks—pure spinor precession across a transverse field!\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Іскристий захват", "Dazzled Complicity"), emote: "⚡" } },
          speaker: "rajesh",
          text: L(
            "Радж захоплено подається ще ближче — його щока майже торкається моєї скроні, поки його довгий палець домальовує поруч на крижаному склі матричний комутатор: «Геніально! І тоді другий член розкладу для нашого циклотронного інжектування зникає тотожно! Дай ще одну часточку мандарина за цю красу!»",
            "Raj leans closer in sheer delight—his warm cheek brushing my temple as his long finger sketches a commutator bracket beside mine in the rime: \"Magnificent! Then the second-order drift term in our injector lattice vanishes identically! Feed me one more tangerine wedge to celebrate!\""
          )
        },
        {
          text: L(
            "Наш спільний подих зігріває морозне віконце, стираючи крижані папороті навколо формул, поки ми по черзі ділимо запашні мандарини й сміємося над тим, як старий трамвай №4 перетворився на пересувний семінар Калькутти та Києва.",
            "Together our warm breath melts a clear oval across the frost-ferns framing our equations, as we trade sweet tangerine segments and laugh quietly at turning rattling Streetcar No. 4 into a rolling colloquium between Calcutta and Kyiv."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Щаслива єдність", "Warm Camaraderie"), emote: "☀️" } },
          text: L(
            "Виходячи на нашій зупинці, Радж залишає свій шарф на моєму плечі аж до самої прохідної, підтримуючи мене під руку на слизьких східцях із такою ніжною турботою, що навіть вечірня хуртовина здається лагідною.",
            "Stepping down onto the snowy platform at our stop, Raj keeps half his paisley scarf draped across my shoulder right up to the perimeter gate, steadying my elbow down the icy steps with such affectionate care that even the rising snow-wind feels gentle."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_town_c: {
      bg: "tram",
      music: "valse_noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Нервова відчуженість", "Self-Conscious Chill"),
          text: L(
            "Озирнувшись на порожній передній майданчик, я сквапливо знімаю його половину бордово-золотого шарфа зі свого плеча й повертаю йому: «Не варто влаштовувати театральні сцени в муніципальному транспорті, докторе Чаттерджі. Моє пальто цілком витримує уральський клімат».",
            "Glancing uneasily toward the front bulkhead, I lift his half of the burgundy-and-gold scarf off my shoulder and push it back into his hands: \"Let us avoid theatrical familiarity aboard municipal transport, Dr. Chatterjee. My overcoat is quite adequate for the Ural climate.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Згасла усмішка", "Extinguished Boyishness"), emote: "❄️" } },
          speaker: "rajesh",
          text: L(
            "Хлоп'яча радість у його очах гасне, мов іскра на мокрому снігу. Радж мовчки обмотує шарф двічі навколо власної шиї й трохи відсовується до замерзлого вікна: «Звісно. Даруйте за нетактовність, професоре. У Калькутті ми іноді забуваємо, як пильно тут вимірюють відстань між людьми».",
            "All boyish brightness dies behind his spectacles like a trolley spark hitting wet snow. Wordlessly, Raj winds the paisley wool twice around his own throat and shifts six inches back toward the icy pane: \"Of course. Forgive the presumption, Professor. In Calcutta one forgets how strictly distance between human beings is policed here.\""
          )
        },
        {
          text: L(
            "Паперовий кульок із недочищеними мандаринами самотньо лежить між нами на дубовій лаві, а веселий дзвінок трамвая на поворотах звучить тепер різко й самотньо в сутінковому вагоні.",
            "Between us on the slatted oak bench, the paper cone of half-peeled tangerines sits untouched, while the brass tram bell clanging at the turns now rings harsh and lonely through the darkening car."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Холодна ввічливість", "Distant Courtesy"), emote: "🧣" } },
          text: L(
            "На кінцевій зупинці біля монастиря Радж сходить на сніг першим, сухо вклоняється на прощання біля воріт і швидко зникає за рогом лабораторного корпусу.",
            "At the monastery terminus Raj steps down onto the snow first, offers a brief, formal bow inside the gatehouse shadow, and disappears briskly around the corner of the laboratory wing alone."
          )
        }
      ],
      next: "week_end_step"
    }
  });
})();
