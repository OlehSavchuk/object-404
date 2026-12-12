// NOVELLA-LENGTH WEEKEND DATES 4–6: ASPIRANT GENA PYATAKOV (UK + EN BILINGUAL)
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // DATE 4: LANTERN MILLPOND RINK (DNIPRO ICE BRAGGING & CAUGHT IN PETRO'S ARMS)
    // =========================================================================
    date_gena_park: {
      chapter: () => L("ПОБАЧЕННЯ IV • СТАВОК ПІД ЛІХТАРЯМИ", "DATE IV • THE LANTERN MILLPOND RINK"),
      bg: "skating",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Зимова іронія", "Wintry Deadpan"),
          text: L(
            "Недільні сутінки опускаються на розчищений млиновий ставок Зарічного-404 синім порцеляновим холодом. Між обважнілими від снігу уральськими соснами погойдуються гірлянди бурштинових лампочок, кидаючи медові кола на чорно-синю дзеркальну кригу, а з дощатої будки прокату долинає хрипкий вальс старого баяна.",
            "Sunday twilight settles over Zarechny-404's swept millpond in a hush of blue porcelain cold. Strings of amber incandescent bulbs sway between snow-heavy Ural pines, casting honeyed rings across black-mirror ice while a wheezing button accordion drifts from the timber warming hut."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Самовпевнений азарт", "Supreme Confidence"), emote: "⛸️" } },
          speaker: "gena",
          text: L(
            "Гена сидить на сосновій лавці й із таким завзяттям затягує сиром'ятні шнурки на позичених довоєнних ковзанах, ніби готується брати штурмом стратосферу. Його розкуйовджений світло-русявий чуб вибився з-під шапки на лоба, а ясні синьо-сірі очі лукаво блищать: «Ви так прискіпливо оглядаєте лезо, Петре Миколайовичу, наче збираєтесь міряти його мікрометром!»",
            "Gena sits on a pine bench yanking rawhide laces tight on borrowed prewar steel skates as though preparing to storm the stratosphere. A unruly lock of sandy-blonde hair tumbles across his brow, bright blue-grey eyes glinting with mischief: \"You're inspecting that blade edge, Petro Mykolaiovych, as if you brought a micrometer in your pocket!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київська обачність", "Kyiv Circumspection"),
          text: L(
            "Я неквапливо поправляю вовняний шарф під вусами й пробую великим пальцем заточку казенної сталі. «У Києві на ковзанці біля Миколаївського скверу, Геннадію, джентльмен спершу перевіряє жолобок леза, і лише потім довіряє свою гідність першому закону Ньютона».",
            "I adjust my wool scarf beneath my mustache and test the hollow grind of state-issue steel with a gloved thumb. \"On the rink beside Saint Nicholas Garden in Kyiv, Gennadiy, a gentleman verifies his blade curvature before entrusting his dignity to Newton's First Law.\""
          )
        },
        {
          music: "troika",
          stage: { center: { char: "gena", mood: L("Дніпровський гонор", "Dnipro River Bravado"), emote: "💨" } },
          speaker: "gena",
          text: L(
            "Гена дзвінко вискакує обома лезами на лід, викресавши срібне віяло іскор. «Та який там жолобок! Ми пацанами в Дніпропетровську прикручували іржаві сталеві полози телеграфним дротом просто до валянок — і чіплялися баграми за вугільні буксири біля Амурського мосту! Хто втримався за кормовою хвилею на дніпровській кризі, тому ставок — дитяча калюжа!»",
            "Gena vaults onto the pond with a ringing metallic *shhhk*, shaving up a silver fan of frost. \"Hollow grind! Growing up in Dnipropetrovsk, we twisted telegraph wire around scrap-iron runners straight onto felt boots and hooked behind coal tugboats past Amur Bridge! Anyone who survived wake-ice on the Dnipro treats a millpond like a puddle!\""
          )
        },
        {
          text: L(
            "Розстебнуте сукняне пальто розлітається за його плечима крилами молодого кречета. Він зривається вперед у бурштинове світло ліхтарів, легко обминаючи закутаних друкарок і слюсарів, але кожні три секунди озирається через плече — перевірити, чи я точно дивлюся.",
            "His unbuttoned wool coat flares behind his shoulders like falcon wings. Launching into the amber lantern track, he weaves effortlessly past bundled typists and mechanics, yet glances back over his shoulder every three seconds to make quite certain I am watching."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Спокійний ковзок", "Unhurried Poise"),
          text: L(
            "Склавши руки за спиною в класичній київській манері, я виходжу на зовнішнє коло довгим, розміреним кроком. «Блискуча кінематика, колего! Тільки не забувайте, що момент імпульсу вже смиряв гордовитіших теоретиків, ніж двадцятитрирічні аспіранти!»",
            "Clasping my hands neatly behind my back in classic conservatory style, I glide onto the outer lane with long, measured strokes. \"Splendid kinematics, colleague! Only remember that angular momentum has humbled prouder theorists than twenty-three-year-old aspirants!\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Зухвалий викрутас", "Reckless Show-Off"), emote: "✨" } },
          speaker: "gena",
          text: L(
            "Його щоки пашать рум'янцем від смолистого морозного вітру, а усмішка сяє щирим хлоп'ячим щастям. «Момент імпульсу слухається того, хто не гальмує! Дивіться уважно, докторе Болбочан — зворотна вісімка на одній нозі навколо центрального стовпа, спеціально для київської кафедри!»",
            "Pine-scented frost whips bright rose across his cheekbones, his grin radiant with boyish triumph. \"Angular momentum obeys whoever refuses to brake! Watch closely, Doctor Bolbochan—a one-foot reverse figure-eight round the center post, dedicated personally to the Kyiv chair!\""
          )
        },
        {
          text: L(
            "Він круто закладає корпус на зовнішнє ребро, виписуючи по чорному льоду ідеальний срібний півмісяць. Три секунди поспіль він справді схожий на невагомий розчерк каліграфічного пера під медовими вогнями.",
            "He leans daringly onto his outside edge, carving a silver crescent into dark mirror-ice. For three glorious seconds beneath the honeyed lamps he looks completely untouchable, swift and weightless as a calligraphic flourish."
          )
        },
        {
          text: L(
            "А на четвертій секунді його лівий ковзан на повній швидкості врізається в стару санно-прорізану вибоїну, підступно притрушену сухою поземкою біля берега.",
            "On the fourth second, his left blade bites full-tilt into an old sleigh rut treacherously powdered over with windblown snow near the bank."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Втрата орбіти!", "Orbital Collapse!"), emote: "😳" } },
          speaker: "gena",
          text: L(
            "«Ой— чекайте— чорт!» Руки Гени відчайдушно змахують у повітрі, уся дніпровська рівновага розсипається на чисту дотичну траєкторію, і його несе просто в крутий злежаний замет під соснами!",
            "\"Whoa—wait—damn it!\" Gena's arms windmill wildly against the frost as all Dnipropetrovsk equilibrium dissolves into pure tangential velocity straight toward a chest-high crusted snowbank!"
          )
        },
        {
          music: "tender",
          protagMood: L("Точне перехоплення", "Clean Intercept"),
          text: L(
            "Я миттєво розчіплюю руки, трьома потужними перебіжками ріжу хорду дуги навперейми — і за метр до замету підхоплюю Гену обома руками поперек талії. Інерція закручує нас удвох у два широкі, затамовані оберти під сосновими ліхтарями, перш ніж мої внутрішні ребра м'яко гасять ковзання до повної тиші.",
            "Unclasping my hands at once, I drive three hard crossovers across the chord of his arc and intercept him a yard short of the drift—catching Gena cleanly with both arms around his waist. Our combined momentum spins us together through two wide, breathless circles beneath the swaying pine bulbs before my inside edges ease us to a hushed stop."
          )
        },
        {
          text: L(
            "Між нашими обличчями здіймається спільна біла хмарка пари. Пальці Гени судомно вчепилися у вовняні лацкани мого пальта; крізь сукно під моїми долонями відчувається, як швидко й лунко калатає його серце.",
            "A single white plume of frozen breath rises between our faces. Gena's fingers have clutched instinctively onto the wool lapels of my overcoat; beneath my palms through his coat, his ribs hammer rapid and bright as a caught finch."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Багряний рум'янець", "Crimson & Breathless"), emote: "💓" } },
          speaker: "gena",
          text: L(
            "Гена спалахує густим багрянцем від коміра светра аж до коренів скуйовдженого світло-русявого волосся. Він дивиться на мене знизу вгору з відстані долоні розширеними синьо-сірими очима — і чомусь зовсім не поспішає випускати мої лацкани, хоча ми вже давно стоїмо нерухомо.",
            "Crimson floods Gena from his sweater collar clear to the roots of his messy sandy-blonde hair. From barely six inches away he stares up at me with wide blue-grey eyes—and noticeably forgets to release my lapels long after our blades have stopped moving."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лагідне тепло", "Gentle Warmth"),
          text: L(
            "Я не прибираю долоні з його спини й питаю півголосом, щоб чув тільки він: «Цей гравітаційний захват теж входив до програми амурських буксирів, Геннадію, чи мені дозволено потримати вас іще хвилину, поки ставок перестане крутитися?»",
            "Keeping one steadying palm against the small of his back, I murmur low enough for his ears alone: \"Was that orbital capture part of the Amur tugboat syllabus, Gennadiy, or am I permitted to hold you another minute until the pond stops spinning?\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Сором'язлива впертість", "Shy Stubbornness"), emote: "🧣" } },
          speaker: "gena",
          text: L(
            "Він видихає тремтливий, беззахисний смішок просто в мій шарф, на мить стискаючи сукно моїх лацканів ще міцніше, перш ніж неохоче послабити хватку на пів сантиметра. «Там крига крива... диверсійна вибоїна», — бурмоче він хрипко. «А відпускати одразу не треба. Суто задля стійкості центра мас».",
            "He breathes a shaky, defenseless laugh straight against my scarf, fingers tightening on my coat wool for one honest heartbeat before easing half an inch. \"Sabotaged ice... hidden rut,\" he mutters huskily. \"And you don't need to let go right away. Purely for center-of-mass stability.\""
          )
        },
        {
          text: L(
            "За п'ять хвилин ми сидимо пліч-о-пліч на засніженій лавці під найтихішою сосною на краю ставка. Між нами парують два бляшані кухлі гарячого солодкого чаю з будки; Гена гріє об метал почервонілі долоні без рукавиць, не відсуваючи свого плеча від мого рукава.",
            "Five minutes later we sit side by side on a snow-dusted bench beneath the quietest pine along the bank. Two tin mugs of steaming sweet tea sit fragrant between us; Gena warms bare reddened palms around the hot metal, his shoulder resting snug against my sleeve."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Далекий спогад", "Quiet Memory"), emote: "🌙" } },
          speaker: "gena",
          text: L(
            "Він дивиться, як бурштинові вогники тремтять у темному льоду, і вся його звична колючість раптом тане. «У тридцять шостому, взимку, коли батько не повернувся з нічної зміни на заводі, я втік на Дніпро сам. Ковзав аж на середину фарватеру, де чорний лід гуде під ногами, а міські вогні стають як шпилькові головки... Бо поки летиш щодуху проти вітру — мороз не встигає стиснути горло».",
            "Watching amber reflections tremble across the dark ice, he lets every trace of his usual armor fall away. \"In the winter of thirty-six, the week my father didn't come home from the night factory shift, I ran out onto the Dnipro alone. Skated way out to the black mid-channel where the ice groans underfoot and city lights shrink to pinheads... because as long as you kept flying into the wind, the cold couldn't close around your throat.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тиха відданість", "Heart-Aching Devotion"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Він повільно повертає голову до мене; у теплому світлі соснової лампочки його синьо-сірі очі здаються глибокими й зовсім юними. «Мені тоді здавалося, що зима нескінченна — упадеш, і на десять верст навколо ніхто навіть не помітить. А сьогодні тут, за колючим дротом, зима раптом стала маленькою. І зовсім не страшною, бо ви встигли мене зловити».",
            "Slowly he turns his face toward mine; in the warm glow of the pine bulb above us, his blue-grey eyes look fathomless and very young. \"Winter always felt endlessly wide back then—like if you fell once, nobody across ten miles of river would ever notice. Tonight, even inside barbed wire, winter feels small. And safe, because you caught me.\""
          )
        }
      ],
      choicePrompt: () => L("Соснові ліхтарики тихо гойдаються над темною кригою, а плече Гени тулиться до вашого пальта...", "Amber pine bulbs sway quietly above the dark ice while Gena's shoulder leans warm against your coat..."),
      choices: () => [
        {
          label: L("Обійняти його надійно за талію й проїхати тихе синхронне коло під сосновими вогнями", "Keep a steady arm around him and skate a quiet synchronized circuit under the pine lanterns"),
          tag: L("Ніжна опора (+13💗 Гена, +5 Гідність)", "Steady Tenderness (+13💗 Gena, +5 Dignity)"),
          effects: { affection: { gena: 13 }, dignity: 5, noRivalry: true },
          next: "date_gena_park_a"
        },
        {
          label: L("Викликати його на дружній спринт із фізики тертя на приз у два кухлі гарячого чаю", "Challenge him to a friendly physics-of-friction sprint with hot tea as the prize"),
          tag: L("Хлоп'яча радість (+10💗 Гена, +3 Наука)", "Boyish Joy (+10💗 Gena, +3 Science)"),
          effects: { affection: { gena: 10 }, bimba: 3, noRivalry: true },
          next: "date_gena_park_b"
        },
        {
          label: L("Голосно розсміятися з його невдалої вісімки перед перехожими мешканцями містечка", "Laugh loudly at his near-wipeout in front of passing townsfolk"),
          tag: L("Болюче приниження (-10💗 Гена)", "Public Humiliation (-10💗 Gena)"),
          effects: { affection: { gena: -10 }, resentment: { gena: 1 }, noRivalry: true },
          next: "date_gena_park_c"
        }
      ]
    },

    date_gena_park_a: {
      bg: "skating",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Непорушна ніжність", "Unwavering Warmth"),
          text: L(
            "Я забираю порожні кухлі на край лавки, підводжуся на лід і подаю йому руку в шкіряній рукавиці. «На Дніпрі більше не доведеться ковзати самому, Геннадію. Ходімо — покажу вам київський парний крок по зовнішній алеї, без жодних заметів».",
            "Setting our empty tin mugs aside, I rise onto my blades and offer him my gloved hand. \"You need not skate any frozen river alone again, Gennadiy. Come—let me show you the Kyiv paired glide along the outer pines, snowdrifts strictly excluded.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Світле тремтіння", "Quiet Radiance"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Гена мовчки вкладає свої гарячі пальці в мою долоню. Коли я знову впевнено обіймаю його однією рукою за талію, ведучи в повільний синхронний розгін під засніженими вітами, він накриває моє передпліччя вільною рукою й шепоче: «Виявляється, київська школа таки знається на стійких орбітах...»",
            "Without a word Gena slips his warm fingers into my palm. As I settle a steady arm around his waist again and guide us into a slow, synchronized glide beneath snow-laden boughs, he rests his free hand over my forearm and whispers, \"Turns out the Kyiv school really does understand stable orbits...\""
          )
        },
        {
          text: L(
            "Баян біля будки вже стих, більшість ковзанярів розійшлася по домівках, і під бурштиновим намистом ліхтарів чути лише рівний, парний шелест чотирьох сталевих лез — крок у крок, подих у подих по темному склу ставка.",
            "The accordion by the hut has fallen quiet and the crowd has thinned away, leaving only the rhythmic paired whisper of four steel blades beneath the amber bulbs—stride for stride, breath for breath across dark mirror-glass."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Щаслива тиша", "Sheltered Peace"), emote: "✨" } },
          text: L(
            "Дорогою назад засніженим схилом до монастирської брами Гена несе обидві пари зв'язаних ковзанів на одному плечі, щоб його права долоня всю дорогу ніби випадково торкалася моєї кишені — і жоден із нас не відводить руки аж до самої варти.",
            "Walking back up the snowy hill toward the monastery gates, Gena slings both pairs of tied skates over one shoulder so his bare right hand can brush constantly against my coat pocket—and neither of us moves away until the sentry lamp appears."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_park_b: {
      bg: "skating",
      music: "troika",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Азартний виклик", "Sporting Challenge"),
          text: L(
            "Я підводжуся на кригу й легенько постукую носком ковзана об його полоз. «Теорія потребує чистого експерименту, колего. Пряма дистанція від цієї сосни до ліхтаря біля будки без вісімок — програвший купує два кухлі чаю з малиновим варенням».",
            "Rising onto the ice, I tap the toe of my blade lightly against his runner. \"Theory demands repeatable experiment, colleague. Straight sprint from this pine to the warming-hut lamp, zero figure-eights—loser buys two mugs of raspberry-jam tea.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Спалах радості", "Boyish Ignition"), emote: "🔥" } },
          speaker: "gena",
          text: L(
            "Уся меланхолія миттю злітає з його обличчя; синьо-сірі очі спалахують, мов вольфрамова нитка під струмом. «На прямій?! Готуйте талони на малину, Петре Миколайовичу, зараз побачите справжній дніпровський крейсерський хід!»",
            "Every shadow vanishes from his face in an instant; his blue-grey eyes light up like a tungsten filament under voltage. \"On a straightaway?! Ready your raspberry coupons, Petro Mykolaiovych—you're about to witness true Dnipro cruiser speed!\""
          )
        },
        {
          text: L(
            "Ми зриваємося пліч-о-пліч у вихорі срібного льодового пилу! Гена мчить низько й стрімко, мов випущена стріла; за три метри до фінішного стовпа я непомітно притримую крок рівно на пів леза, дозволяючи йому першим хлопнути долонею по засніженому брусу.",
            "Off we surge neck-and-neck in a spray of silver ice dust! Gena flies low and swift as a loosed arrow; three yards short of the lamp post I ease my final stride by half a blade-length, letting his palm slap the frosted timber first."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Здогадлива ніжність", "Fond Realization"), emote: "☕" } },
          speaker: "gena",
          text: L(
            "Захеканий, розтріпаний і сяючий, він примружується на мою надто невинну усмішку, дзвінко сміється на весь вечірній ставок і сам біжить до віконця по два кухлі з малиною: «Ви піддалися на останньому метрі, я ж бачив вектор прискорення! Тому чай сьогодні мій, докторе!»",
            "Breathless, windswept, and beaming, he narrows his eyes at my overly innocent expression, bursts out laughing across the twilight pond, and trots to the counter for two raspberry teas himself: \"You eased off on the last meter—I saw your acceleration vector! Tea's on me tonight, Doctor!\""
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_park_c: {
      bg: "skating",
      music: "lullaby",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Невдалий глум", "Misjudged Mockery"),
          text: L(
            "Помітивши двох креслярок із другого відділу, що саме ковзають повз нашу лавку, я надто голосно посміхаюся в вуса: «То ось як виглядає славнозвісна дніпровська школа фігурного катання, товаришу П'ятаков — головою просто в уральський замет?»",
            "Noticing two draftswomen from Division Two gliding past our bench, I chuckle far too loudly beneath my mustache: \"So that is the celebrated Dnipropetrovsk school of figure skating, Comrade Pyatakov—headfirst into a Ural snowbank?\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Крижана маска", "Shuttered Hurt"), emote: "❄️" } },
          text: L(
            "Дівчата хихочуть за рукавичками, і все відкрите тепло в очах Гени гасне в одну мить, ніби хтось висмикнув вилку зі стіни. Його вилиці кам'яніють, а погляд знову стає колючим і чужим.",
            "The draftswomen titter behind their mittens, and every spark of unguarded warmth in Gena's eyes snaps out as though a plug had been yanked from the wall. His cheekbones harden into stone, gaze shuttering cold and distant."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Уїдлива офіційність", "Stiff Formality"), emote: "🥀" } },
          speaker: "gena",
          text: L(
            "Він рвучко нахиляється й задубілими пальцями зриває шнурки з позичених ковзанів. «Пробачте, що зіпсував естетику вашого вечора, товаришу старший науковий співробітнику. Більше не затримуватиму».",
            "Jerking forward on the bench, he yanks the rawhide laces loose with stiff, reddened fingers. \"Forgive me for spoiling the aesthetics of your evening, Comrade Senior Researcher. I won't detain you further.\""
          )
        },
        {
          text: L(
            "Здавши ковзани у віконце без жодного слова, Гена рушає засніженою стежкою до казарм на три кроки попереду мене — випростаний, мовчазний і знову замкнений у своїй старій зимовій самотності.",
            "Handing his skates through the timber window without another glance, Gena marches up the snowy path toward the barracks three paces ahead of me—ramrod-straight, silent, and locked back inside his old winter solitude."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // DATE 5: CEDAR STEAM BANYA (105°C ENDURANCE CONTEST, COLD KVASS & HONESTY)
    // =========================================================================
    date_gena_banya: {
      chapter: () => L("ПОБАЧЕННЯ V • КЕДРОВА ПАРНА", "DATE V • THE CEDAR STEAM BANYA"),
      bg: "banya",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          item: "venik",
          protagMood: L("Знавець пари", "Seasoned Bathhouse Connoisseur"),
          text: L(
            "Недільного вечора стара кедрова лазня за монастирським садом дихає густим медово-смолистим жаром. У чавунній кам'янці вишнево світиться річкове каміння, а в дубових цебрах запарюються сріблясті березові віники, наповнюючи бурштинову напівтемряву духом літнього лісу.",
            "On Sunday evening the old cedar bathhouse behind the monastery orchard breathes deep, resin-sweet heat. River cobbles glow cherry-dark inside the iron stove while bundles of silver-birch *veniki* steep in oak tubs, filling the amber dusk with the scent of summer forest."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київська розважливість", "Kyiv Composure"),
          text: L(
            "Загорнувшись у лляне простирадло на найвищому кедровому полку під самою стелею — де загартована ще в київських лазнях на Подолі людина почувається як удома, — я ввічливо киваю Гені вниз: «Починайте з нижньої лави біля дверей, Геннадію. Термометр над кам'янкою вже показує сто п'ять градусів».",
            "Settled comfortably in a linen sheet atop the highest cedar tier near the ceiling—where a veteran of Kyiv's Podil bathhouses feels wholly at home—I gesture politely downward: \"Start on the lower bench by the door, Gennadiy. The brass thermometer above the stones reads one hundred and five degrees.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Уперта бравада", "Stubborn Bravado"), emote: "🔥" } },
          speaker: "gena",
          text: L(
            "Обгорнутий рушником навколо пояса, із вологими пасмами світло-русявого чуба на чолі, Гена ображено пирхає й рішуче дереться рипучими східцями просто на верхній полок поруч зі мною! «Нижня лава — для бухгалтерів, Петре Миколайовичу! Фізик-теоретик несприйнятливий до елементарної кінетичної енергії водяної пари!»",
            "Towel knotted tightly around his waist, damp strands of sandy-blonde hair clinging to his forehead, Gena gives an indignant snort and marches straight up the creaking steps onto the scorching top shelf beside me! \"Lower benches are for bookkeepers, Petro Mykolaiovych! A theoretical physicist is immune to mere water-vapor kinetic energy!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Іронічно піднята брова", "Dryly Raised Eyebrow"),
          text: L(
            "Я підкручую вологий кінчик вуса з лагідним скепсисом. «Смілива гіпотеза, колего. Боюся лише, що розподіл Максвелла—Больцмана за ста п'яти за Цельсієм не визнає комсомольського гонору».",
            "I smooth one damp tip of my mustache with gentle skepticism. \"A bold hypothesis, colleague. Though I fear the Maxwell-Boltzmann distribution at one hundred and five Celsius fails to recognize youthful bravado.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Непохитний виклик", "Defiant Chin"), emote: "😤" } },
          speaker: "gena",
          text: L(
            "Він демонстративно схрещує руки на грудях і задирає підборіддя. «Я в липні на заводській практиці біля мартенівської печі стояв і не мружився! Лийте сміливо, докторе!»",
            "He folds his arms squarely across his chest and lifts his chin. \"I stood July foundry praktikum beside open-hearth furnaces in Dnipropetrovsk without blinking! Ladle away, Doctor!\""
          )
        },
        {
          music: "bukovyna_hearth",
          text: L(
            "Я черпаю мідним ковшем на довгій ручці запашний березовий настій і хлюпаю першу порцію на розпечені валуни. Глухий гарячий вибух невидимої пари котиться під кедровою стелею й опускається на верхній полок важкою оксамитовою ковдрою.",
            "Dipping the long-handled copper ladle into the birch-steeped tub, I flick a first measure across the glowing cobbles. A deep *whoomph* of superheated invisible vapor rolls beneath the cedar ceiling and descends upon the top shelf like a velvet anvil."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Героїчне терпіння", "Heroic Stoicism"), emote: "♨️" } },
          speaker: "gena",
          text: L(
            "Синьо-сірі очі Гени помітно округлюються, коли пекуча хвиля обіймає його плечі. «Ого... дуже... бадьорить!» — витискає він на пів октави вище, ніж зазвичай. «Трохи підвищена ентальпія, але цілком у межах розрахунку!»",
            "Gena's blue-grey eyes widen sharply as the searing wave wraps round his bare shoulders. \"Hah... remarkably... brisk!\" he squeaks half an octave higher than intended. \"Slightly elevated enthalpy, yet entirely within theoretical bounds!\""
          )
        },
        {
          text: L(
            "Не кажучи ні слова, я повільно проводжу пухнастим березовим віником під стелею, заганяючи духмяний лист до наших плечей, і підкидаю на каміння другий, а за ним і третій ківш. Густий трав'яний жар огортає полок; я дихаю рівно й повільно крізь ніс.",
            "Without comment I sweep the fragrant birch *venik* once through the upper air and toss a second, then a third ladle across the roaring stones. Honeyed leaf-steam billows dense around us while I breathe slow and measured through my nose."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Варений рак!", "Boiled Crayfish!"), emote: "🦞" } },
          speaker: "gena",
          text: L(
            "На третьому ковші Гена стає густо-рожевим, мов щойно зварений дніпровський рак — від ключиць аж до мочок вух. Мокрі русяві пасма прилипли до скронь, пальці вчепилися в гарячу кедрову дошку, але спуститися бодай на сходинку раніше за мене не дозволяє залізна гордість: «Ще... абсолютно... нормальний... теплообмін...»",
            "By the third ladle Gena has turned vivid pink as a boiled Dnipro crayfish from collarbone to earlobes. Damp sandy locks plaster to his temples and his knuckles grip the hot cedar plank, yet fierce pride forbids descending one rung before me: \"Still... completely... nominal... heat transfer...\""
          )
        },
        {
          text: L(
            "Коли він намагається вагомо кивнути на підтвердження своїх слів і м'яко хитається вбік просто до мого плеча із затуманеним поглядом, я тієї ж миті відкладаю віник.",
            "The instant he tries to nod for emphasis and sways two inches sideways toward my shoulder with glazed eyes, I set the birch whisk aside."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тверда турбота", "Calm Rescue"),
          text: L(
            "Міцно підхопивши його під гарячий лікоть, я спокійно підводжуся: «Експеримент успішно завершено, колего — навіть ідеальному циклу Карно потрібен холодильник. Ходімо дихати сосною».",
            "Catching him securely beneath one warm elbow, I rise smoothly: \"Experiment successfully concluded, colleague—even an ideal Carnot cycle requires a cold sink. Come breathe some pine air.\""
          )
        },
        {
          music: "tender",
          item: null,
          text: L(
            "У просторому дерев'яному передбаннику панує лагідна прохолода, пахне сухою стружкою й тихо потріскують березові дрова в маленькій грубці. Я саджаю трохи запамороченого аспіранта на широку липову лаву, загортаю його розпашілі плечі сухим лляним простирадлом і дбайливо накидаю прохолодний вологий рушник на його мокрий русявий чуб.",
            "Cool resinous air greets us in the quiet timber *predbannik* lounge, lit by a single amber lantern while birch kindling crackles softly in the corner hearth. Seating the dizzy aspirant upon a wide linden bench, I drape a dry linen sheet around his steaming shoulders and fold a cool dampened towel gently across his wet sandy-blonde hair."
          )
        },
        {
          text: L(
            "Діставши з діжки з крижаною водою два запітнілі бляшані кухлі темного монастирського хлібного квасу, я спершу легко прикладаю холодний, вкритий росою метал до його палкої щоки, а вже потім вкладаю кухоль у його долоні.",
            "Lifting two frosted tin mugs of dark monastery bread kvass from the ice tub, I press the chilled, beaded metal gently against his flushed cheek first before curling his fingers around the handle."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Розпашіле полегшення", "Steamed Relief"), emote: "🍺" } },
          speaker: "gena",
          text: L(
            "Гена тихо зітхає від блаженного холодного дотику на щоці, заплющує очі й робить довгий, жадібний ковток терпкого житнього квасу. «Сто п'ять градусів — це... статистична аномалія», — винувато бурмоче він у край кухля.",
            "Gena lets out a soft sigh at the delicious cold shock against his burning skin, eyes fluttering shut before he takes a long, grateful swallow of tart rye kvass. \"One hundred and five degrees is... statistically anomalous,\" he mutters sheepishly into the tin rim."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха усмішка", "Affectionate Irony"),
          text: L(
            "Я неквапливо сідаю поруч із другим кухлем. «Витримати три березові ковші під стелею на самій лише впертості, Геннадію, — це вже абсолютний рекорд серед молодших наукових співробітників. Вам там нікому й нічого було доводити».",
            "Sitting unhurriedly beside him with the second mug, I offer a faint, warm smile beneath my mustache. \"Surviving three birch ladles under the ceiling on sheer stubbornness alone already breaks the junior-researcher record, Gennadiy. You had nothing left to prove in there.\""
          )
        },
        {
          text: L(
            "У порожньому передбаннику стає зовсім тихо — тільки цвіркун озивається за теплою грубкою. Увесь колючий панцир Гени ніби розчинився й випарувався в кедровій парі; він довго видихає і м'яко відкидає потилицю на теплу дерев'яну стіну поруч із моїм плечем.",
            "Silence settles deep and honey-warm across the empty lounge, save for a cricket behind the hearth bricks. Every ounce of Gena's prickly armor seems steamed right out of his bones; exhaling slowly, he rests the back of his head against the cedar planks beside my shoulder."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Оголена щирість", "Disarmed Honesty"), emote: "🕯️" } },
          speaker: "gena",
          text: L(
            "Він дивиться на бурштиновий відблиск ліхтаря у своєму кухлі й говорить зовсім тихо: «З п'ятнадцяти років — коли я сам прийшов у інститутський гуртожиток із залатаними ліктями серед професорських синків — я вбив собі в голову одне правило. Якщо бодай на хвилину покажеш, що чогось не витримуєш або чогось боїшся... тебе просто зітруть».",
            "Gazing down at the amber lantern reflection in his kvass, he speaks very softly. \"Ever since I was fifteen—walking into the institute dormitory alone with patched elbows among professors' sons—I hammered one rule into my skull. Show weakness or uncertainty for a single minute, and the world chews you up alive.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Сердечна довіра", "Quiet Devotion"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Гена повертає голову по кедровій дошці, зустрічаючи мій погляд ясними синьо-сірими очима без жодної тіні захисту. «Ви навіть не уявляєте, Петре Миколайовичу, як смертельно втомлюєшся вдавати бронепоїзд щогодини свого життя... аж поки не зустрінеш людину, яка бачить тебе наскрізь — і замість ударити просто прикладає холодний кухоль до щоки».",
            "Turning his head along the cedar wall, he meets my eyes—bright blue-grey and stripped of every last shield. \"You have no idea, Petro Mykolaiovych, how bone-exhausting it gets pretending to be an armored train every waking hour of your life... until somebody sees straight through every boast you make, and instead of striking, presses a cold mug against your cheek.\""
          )
        }
      ],
      choicePrompt: () => L("У передбаннику пахне березовим листом і хлібним квасом, а Гена дивиться на вас із тихою, беззахисною довірою...", "Birch leaf and dark bread kvass scent the quiet lounge as Gena watches you with unguarded trust..."),
      choices: () => [
        {
          label: L("Поправити рушник на його вологому чолі й тихо сказати, що поруч із вами броня йому більше ніколи не знадобиться", "Smooth the towel back from his damp brow and tell him quietly that with you he never needs armor again"),
          tag: L("Глибока близькість (+14💗 Гена, +6 Гідність)", "Deep Intimacy (+14💗 Gena, +6 Dignity)"),
          effects: { affection: { gena: 14 }, dignity: 6, noRivalry: true },
          next: "date_gena_banya_a"
        },
        {
          label: L("Цокнутися холодними кухлями й навчити його київського лазневого ритуалу з м'ятним чаєм і поступовою парою", "Clink frosted kvass mugs and teach him the Kyiv bathhouse ritual of mint tea and gradual steam intervals"),
          tag: L("Довірливий затишок (+10💗 Гена, -2 Підозра)", "Warm Camaraderie (+10💗 Gena, -2 Suspicion)"),
          effects: { affection: { gena: 10 }, suspicion: -2, noRivalry: true },
          next: "date_gena_banya_b"
        },
        {
          label: L("Кепкуючи зауважити, що солдати майора Чумака сидять під стелею пів години без такого ниття", "Scoff that Major Chumak's garrison conscripts sit under the ceiling half an hour without whining"),
          tag: L("Жорстокий укол (-10💗 Гена)", "Cruel Rebuke (-10💗 Gena)"),
          effects: { affection: { gena: -10 }, resentment: { gena: 1 }, noRivalry: true },
          next: "date_gena_banya_c"
        }
      ]
    },

    date_gena_banya_a: {
      bg: "banya",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Ніжна відвертість", "Gentle Tenderness"),
          text: L(
            "Я обережно поправляю край прохолодного рушника над його вологим русявим чубом, на мить затримавши пальці біля його гарячої скроні. «Бронепоїзди залишайте за порогом, Геннадію. Поруч зі мною вам ніколи не доведеться тримати оборону».",
            "Reaching out slowly, I smooth the cool linen edge above his damp sandy brow, letting my fingers linger a quiet moment against his warm temple. \"Leave the armored trains outside the door, Gennadiy. Beside me, you never have to hold a perimeter again.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тихе схиляння", "Soft Surrender"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Подих Гени ледь чутно здригається; він нахиляє голову на пів долоні ближче, легенько притулившись скронею до мого плеча крізь лляне простирадло. «Запам'ятаю, Петре Миколайовичу. Дивіться не візьміть свої слова назад... бо я вже звик».",
            "Gena's breath catches almost inaudibly; shifting two inches closer along the linden bench, he lets his temple come to rest gently against my shoulder through the dry linen sheet. \"I'm holding you to that, Petro Mykolaiovych. Don't take it back... because I'm already used to you.\""
          )
        },
        {
          text: L(
            "Ми сидимо в бурштиновій напівтемряві передбанника, поки в грубці повільно догоряють березові вуглинки, а прохолодний квас у кухлях пахне солодом і спокоєм.",
            "We sit together in the amber hush of the cedar lounge while birch embers settle to soft rose in the grate and the dark kvass breathes malt and quietude."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Лагідний спокій", "Restful Glow"), emote: "✨" } },
          text: L(
            "Коли ми виходимо в свіжу зоряну ніч після лазні, розпашілий і тихий Гена йде так близько, що його рукав торкається мого на кожному кроці під темними яблунями монастирського саду.",
            "Stepping out afterward beneath crisp Ural stars, a serene, rosy-cheeked Gena walks close enough that his coat sleeve brushes mine with every unhurried stride beneath the monastery apple trees."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_banya_b: {
      bg: "banya",
      music: "bukovyna_hearth",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Добродушний наставник", "Genial Mentor"),
          text: L(
            "Я дзвінко цокаюся своїм запітнілим кухлем об його бляшаний край. «Справжня наука пари, Геннадію, полягає не в штурмі стелі, а в трьох заходах по сім хвилин із м'ятним чаєм у перервах. Наступної неділі пройдемо повний подільський курс без героїчних жертв».",
            "I clink my frosted tin mug lightly against the rim of his. \"True bathhouse thermodynamics, Gennadiy, lies not in storming the ceiling at once, but in three seven-minute intervals punctuated by mint tea. Next Sunday we conduct the proper Podil syllabus—zero heroic casualties.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Легка усмішка", "Warm Grin"), emote: "🌿" } },
          speaker: "gena",
          text: L(
            "На губах Гени з'являється м'яка, жива усмішка без краплі пихи. «Домовилися, професоре! Тільки віником тоді командуватиму я — перевіримо, чи витримає київська школа справжній степовий вітер на середній полиці!»",
            "A genuine, unguarded grin curves Gena's mouth without an ounce of defensiveness. \"Deal, Professor! Though next Sunday I get command of the birch whisk—let's see how the Kyiv school handles a proper steppe gale on the middle bench!\""
          )
        },
        {
          text: L(
            "Я заварюю в глиняному чайнику сушену лісову м'яту з чебрецем на кутку грубки, і ми неквапливо допиваємо духмяний настій, розбираючи на полях серветки кумедний парадокс теплопровідності.",
            "Steeping dried wild mint and thyme in an earthen pot atop the corner stove, we linger another half-hour trading wry remarks over a heat-conduction paradox sketched on a scrap of wrapping paper."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Оновлена легкість", "Refreshed Ease"), emote: "☕" } },
          text: L(
            "Із лазні Гена повертається легким, бадьорим кроком, раз у раз сміючись у вечірній прохолоді — вперше за тиждень схожий просто на щасливого двадцятитрирічного хлопця.",
            "Gena walks back from the bathhouse light-footed and glowing in the evening cool—laughing easily and looking, for the first evening all week, simply happy to be twenty-three."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_banya_c: {
      bg: "banya",
      music: "lullaby",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Холодна шпилька", "Cutting Remark"),
          text: L(
            "Я роблю ковток квасу й сухо хмикаю: «Слабуваті легені у нинішніх теоретиків, Геннадію. Конвоїри майора Чумака сидять під цією стелею пів години й не скиглять про бронепоїзди».",
            "Taking a sip of kvass, I give a dry snort: \"Fragile lungs among modern theorists, Gennadiy. Major Chumak's garrison conscripts sit beneath that ceiling half an hour without philosophizing about armored trains.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Крижаний відступ", "Bitter Withdrawal"), emote: "🪨" } },
          text: L(
            "Гена здригається так, ніби його справді хльоснули по відкритій шкірі. Одним різким рухом він стягує прохолодний рушник із волосся й ставить майже повний кухоль квасу на край лави.",
            "Gena flinches as though struck across raw skin. In one sharp motion he pulls the cool towel off his hair and sets his nearly full mug of kvass hard onto the bench plank."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Замкнена гордість", "Wounded Pride"), emote: "🥀" } },
          speaker: "gena",
          text: L(
            "«Ви цілком слушно зауважили, Петре Миколайовичу», — глухо каже він, відвернувшись до вішалки й похапцем натягуючи сорочку на ще вологі плечі. «Більше не обтяжуватиму вас своїм ниттям».",
            "\"Quite right, Petro Mykolaiovych,\" he says flatly, turning his back toward the pegs to yank his shirt over still-damp shoulders. \"I'll make sure not to trouble you with whining again.\""
          )
        },
        {
          text: L(
            "Двері передбанника глухо стукають за його спиною, впускаючи струмінь холодного нічного повітря, а на липовій лаві самотньо темніє волога пляма від залишеного кухля.",
            "The bathhouse door thuds shut behind him on a gust of cold night air, leaving only a dark ring of condensation beside his untouched mug on the linden bench."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // DATE 6: CHUSOVAYA MOUNTAIN RIVER (SKIPPING STONES, DNIPRO RAPIDS & SUN)
    // =========================================================================
    date_gena_river: {
      chapter: () => L("ПОБАЧЕННЯ VI • БЕРЕГ ЧУСОВОЇ", "DATE VI • THE CHUSOVAYA RIVERBANK"),
      bg: "river",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Червнева безтурботність", "Golden June Serenity"),
          text: L(
            "Золота червнева неділя розливається над дозволеним плесом гірської Чусової за версту від монастиря. Білі вапнякові скелі віддзеркалюються в прозорій смарагдовій заводі, сріблясті верби полощуть вузьке листя в течії, а над нагрітою галькою зависають сапфірові бабки.",
            "Golden June sunlight spills across the permitted bend of the Chusovaya mountain river a mile below the monastery walls. Pale limestone cliffs shimmer in a clear emerald pool, silver willows trail slender leaves through the current, and sapphire dragonflies hover above warm shingle."
          )
        },
        {
          text: L(
            "Щойно перепливши холодну гірську бистрину туди й назад у сатинових плавках, Гена виходить на мілководдя, струшуючи блискучі бризки зі скуйовдженого світло-русявого чуба. Краплі сонця й води котяться по його засмаглих плечах, поки він дзвінко сміється на теплому вітрі.",
            "Fresh from swimming across the brisk mountain current and back in vintage cotton trunks, Gena wades onto the pebble bar shaking bright droplets from his tousled sandy-blonde hair. Sun-gilded river water beads across his lean shoulders as he laughs into the warm breeze."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Сонячний виклик", "Sunlit Challenge"), emote: "🌊" } },
          speaker: "gena",
          text: L(
            "Нахилившись над мокрою галькою, він зважує на долоні три пласкі сірі камінці й лукаво зиркає на мене через плече: «Ану ж бо, Петре Миколайовичу! Перевіримо, чого варта славетна київська гідродинаміка в офіційному чемпіонаті Чусової з пускання жабок!»",
            "Stooping over the wet shingle, he weighs three flat slate pebbles in his palm and shoots a bright glance over his shoulder: \"Come on, Petro Mykolaiovych! Let's see what celebrated Kyiv hydrodynamics is worth in the official Chusovaya stone-skipping championship!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Спортивна гідність", "Aristocratic Form"),
          text: L(
            "Витерши вуса складеним лляним рушником, я з належною поважністю підходжу до води, обираю збалансований диск темного сланцю й легким кистьовим рухом пускаю його понад зеленим плесом — раз, два, три, чотири, п'ять, шість рівних срібних кіл!",
            "Drying my mustache neatly with a folded linen towel, I step down to the shingle with due gravity, select a balanced disc of dark Ural slate, and send it skimming smoothly across the emerald glass—one, two, three, four, five, six crisp silver rings!"
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Стримане задоволення", "Measured Satisfaction"),
          text: L(
            "Я повертаюся до молодого теоретика з легкою посмішкою: «Шість чистих торкань на гірській течії — класичний довоєнний стандарт Труханового острова. Перевершити це без порушення законів збереження буде непросто».",
            "Turning mildly toward the young theorist, I incline my head: \"Six clean skips across mountain current—classic prewar Trukhaniv Island form. Difficult to surpass without tampering with conservation laws.\""
          )
        },
        {
          music: "dnipro",
          stage: { center: { char: "gena", mood: L("Хортицький азарт", "Khortytsia Pride"), emote: "✨" } },
          speaker: "gena",
          text: L(
            "Гена усміхається на всі тридцять два зуби, а його ясні синьо-сірі очі спалахують річковим сонцем. «Шість — це добре для тихого пляжу, докторе! А тепер дивіться, як пускали гранітні скалки нижче Хортиці, ще до того як гребля Дніпрогесу затопила старі пороги!»",
            "Gena grins from ear to ear, bright blue-grey eyes catching the river flare. \"Six is respectable for calm beach water, Doctor! Now watch how boys skipped granite chips below Khortytsia before the DniproHES dam flooded the old rapids!\""
          )
        },
        {
          text: L(
            "Він низько присідає на одне коліно, майже торкаючись передпліччям самої води, і різким батоговим клацанням кисті вистрілює плаский камінець. Сланець зі свистом прошиває смарагдове дзеркало — раз, два, три, чотири, п'ять, шість, сім, вісім, дев'ять! — аж під саму вербову тінь біля протилежної скелі!",
            "Dropping low onto one knee until his forearm nearly skims the water, he snaps his wrist like a whip-crack. The flat grey slate hisses across the emerald mirror—*one, two, three, four, five, six, seven, eight, nine!*—stitching silver dimples all the way into willow shadow beneath the far cliff!"
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Хлоп'ячий тріумф!", "Nine-Skip Triumph!"), emote: "🏆" } },
          speaker: "gena",
          text: L(
            "Він схоплюється на ноги, переможно підкинувши кулак у сонячне небо: «Дев'ять! Гіроскопічна стабілізація під кутом атаки двадцять градусів — сам лорд Релей зняв би капелюха!»",
            "Springing upright, he punches a triumphant fist into the sunlit sky: \"Nine! Gyroscopic stabilization at a twenty-degree angle of attack—Lord Rayleigh himself would tip his hat!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Щире захоплення", "Genuine Admiration"),
          text: L(
            "Вдихаючи теплий запах вербової кори й річкової м'яти, я повільно аплодую. «Беззастережна капітуляція, Геннадію. Хортицька школа експериментальної гідродинаміки бере першість».",
            "Breathing deep of warm willow bark and wild river mint, I applaud unhurriedly. \"Unconditional capitulation, Gennadiy. The Khortytsia school of experimental hydrodynamics takes the laurel.\""
          )
        },
        {
          text: L(
            "Приємно зморені холодною течією, ми вмощуємося пліч-о-пліч обсихати на широкому, пласкому й нагрітому сонцем валуні край піщаної коси, поки над головами ліниво шелестить срібне вербове віття.",
            "Pleasantly tired from cold mountain water, we settle side by side to dry off atop a wide, sun-baked flat boulder bordering a wet sandbar while silver willow leaves rustle lazily overhead."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Світла задума", "Wistful Reflection"), emote: "🌾" } },
          speaker: "gena",
          text: L(
            "Примружившись на сонячні блискітки в перекаті, Гена заговорює тихіше: «Мене дід у восьмирічному віці возив човном униз до Ненаситця — в останнє літо перед тим, як підняли воду на греблі. Пам'ятаю ті сірі гранітні брили посеред білої піни... а наступної весни приїхали — і над ними вже стояла тиха, глибока вода, наче їх ніколи й не було».",
            "Squinting out across sunlit riffles, Gena speaks more quietly: \"My grandfather rowed me down toward the Nenasytec rapids when I was eight—the last summer before the dam raised the reservoir. I still remember those ancient grey granite ledges roaring with white foam... and the next spring we came back, deep silent water stood over them as if they had never existed.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тиха філософія", "Quiet Conviction"), emote: "📐" } },
          speaker: "gena",
          text: L(
            "«Мабуть, я тоді й полюбив фізику», — додає він задумливо. «Бо острови можна затопити, міста перейменувати, людей викреслити зі списків... а рівняння хвилі залишається тим самим під будь-якою водою».",
            "\"Maybe that's when I fell in love with physics,\" he adds softly. \"Because islands can be drowned, cities renamed, people crossed off rosters... yet a wave equation holds fast beneath any floodgate on earth.\""
          )
        },
        {
          music: "tender",
          text: L(
            "Зірвавши біля валуна тонку зелену очеретину, Гена нахиляється вперед і починає виводити на гладенькому мокрому річковому піску біля наших ніг класичний клин корабельних хвиль Кельвіна — дев'ятнадцять градусів і двадцять вісім мінут.",
            "Plucking a slender green reed stem beside the boulder, Gena leans forward and begins tracing classic Kelvin wake angles—nineteen degrees and twenty-eight minutes—across the smooth wet river sand at our feet."
          )
        },
        {
          text: L(
            "Полудневе сонце лагідно пестить наші висохлі плечі; Гена ледь помітно зміщується по теплому каменю, аж поки його гаряче, зігріте сонцем плече м'яко й довірливо притуляється до мого. Жоден із нас не відсувається ні на міліметр.",
            "Afternoon sun warms the river-dried skin of our shoulders; shifting almost imperceptibly along the warm stone, Gena lets his bare, sun-heated shoulder come to rest steady and trusting against mine. Neither of us moves an inch away."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Потаємна мрія", "Secret Dream"), emote: "☀️" } },
          speaker: "gena",
          text: L(
            "Кінчиком очеретини він домальовує поруч із гідродинамічними кривими маленьке склепінчасте вікно на піску й каже ледь чутно під шелест верби: «Коли скінчиться ця війна, Петре Миколайовичу... і коли нам нарешті відчинять ці ворота...»",
            "With the tip of his reed he sketches a tall arched window beside the fluid-dynamics curves in the wet sand, his voice dropping low beneath the willow rustle: \"When this war finally ends, Petro Mykolaiovych... and when they unlock these gates at last...\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха увага", "Hushed Attention"),
          text: L(
            "Я дивлюся на вигоріле на сонці русяве пасмо біля свого плеча й питаю півголосом: «Куди ви рушите того ранку, Геннадію?»",
            "Glancing sideways at the sun-bleached sandy lock resting near my shoulder, I ask quietly: \"Where will you go on that morning, Gennadiy?\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Світла туга", "Luminous Longing"), emote: "🌿" } },
          speaker: "gena",
          text: L(
            "Він виводить очеретиною два столи під намальованим вікном над крутим берегом. «У Київ. Кудись високо над дніпровськими схилами, біля Печерська чи Ботанічного саду — у тиху університетську лабораторію, де ніхто не будує бомб під вишками. Тільки чисті дошки, розчинені у червні вікна з запахом липи, латунний чайник у кутку...»",
            "With gentle strokes of the reed he draws two desks beneath that sketched window high above a river bluff. \"Kyiv. Somewhere high over the Dnipro slopes near Pechersk or the Botanical Garden—a peaceful university laboratory where nobody builds weapons under watchtowers. Just clean blackboards, windows thrown open to June linden blossoms, a brass kettle hissing in the corner...\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Щемка відданість", "Heart-Aching Devotion"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Він підводить на мене ясні синьо-сірі очі, ще трохи тісніше притискаючись теплим плечем до мого: «...і два столи біля одного вікна, якщо вам доти не набридне виправляти мої крайові умови. Бо якщо чесно, Петре Миколайовичу — я не вмію уявити собі жодного мирного дня після всього цього, де вас не було б поруч зі мною».",
            "He lifts bright blue-grey eyes to mine, his sun-warmed shoulder pressing a fraction closer against my arm: \"...and two desks sharing the same window, provided you haven't tired of correcting my boundary terms by then. Because honestly, Petro Mykolaiovych—I don't know how to picture a single peaceful day after all this without you right beside me.\""
          )
        }
      ],
      choicePrompt: () => L("Срібна верба шелестить над смарагдовою водою, а на мокрому піску біля ваших ніг біліють два столи біля київського вікна...", "Silver willow leaves whisper above emerald water while two desks beside a Kyiv window shine traced in wet river sand at your feet..."),
      choices: () => [
        {
          label: L("Узяти очеретину з його пальців, домалювати балкон над Дніпром і пообіцяти збудувати це київське життя разом", "Take the reed gently from his fingers, draw a balcony overlooking the Dnipro, and promise to build that Kyiv life together"),
          tag: L("Обітниця майбутнього (+14💗 Гена, +6 Гідність, +5 Мораль)", "Shared Future (+14💗 Gena, +6 Dignity, +5 Moral)"),
          effects: { affection: { gena: 14 }, dignity: 6, moral: 5, noRivalry: true },
          next: "date_gena_river_a"
        },
        {
          label: L("Попросити негайного уроку хортицького кидка з двадцятиградусним кутом, щоб не осоромитися на майбутньому Дніпрі", "Ask for a hands-on lesson in the twenty-degree Khortytsia wrist flick so you are ready for your future Dnipro shore"),
          tag: L("Сонячна радість (+11💗 Гена, +4 Наука)", "Sunlit Joy (+11💗 Gena, +4 Science)"),
          effects: { affection: { gena: 11 }, bimba: 4, noRivalry: true },
          next: "date_gena_river_b"
        },
        {
          label: L("Холодно обірвати його мрію як наївну фантазію для номерних в'язнів шарашки, що назавжди належать державі", "Dismiss his postwar dream as naive fantasy for numbered sharashka inmates who belong to the state forever"),
          tag: L("Розбита надія (-10💗 Гена)", "Crushed Hope (-10💗 Gena)"),
          effects: { affection: { gena: -10 }, resentment: { gena: 1 }, noRivalry: true },
          next: "date_gena_river_c"
        }
      ]
    },

    date_gena_river_a: {
      bg: "river",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Тиха обітниця", "Quiet Vow"),
          text: L(
            "Я дбайливо беру зелену очеретину з його теплих пальців, нахиляюся й домальовую за тим вікном старий кований балкончик над кручею й каштанову гілку. «Біля Ботанічного саду є провулок, де в червні цвітуть старі липи, Геннадію. Другий стіл біля вікна офіційно закріплено за вами».",
            "Gently taking the green reed from his warm fingers, I lean forward and sketch an old wrought-iron balcony overhanging the bluff beside a chestnut bough. \"Near the Botanical Garden stands a quiet lane where old lindens bloom every June, Gennadiy. The second desk by that window is officially reserved in your name.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Сяюче щастя", "Luminous Devotion"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "У горлі Гени щось тихо перехоплює; він опускає долоню на теплий камінь просто поверх моєї руки й стискає мої пальці з такою трепетною, світлою силою, ніби тримає сам той майбутній ранок. «Тоді ми точно доживемо, Петре Миколайовичу. Хоч би скільки зим довелося перечекати».",
            "Something catches softly in Gena's throat; resting his palm over mine atop the sun-warmed boulder, he squeezes my fingers with quiet, fierce tenderness, as though holding fast to that future morning itself. \"Then we're going to make it there, Petro Mykolaiovych. No matter how many winters stand between here and Kyiv.\""
          )
        },
        {
          text: L(
            "Річковий вітерець гойдає тіні вербового листя по наших переплетених на теплій скелі пальцях, а смарагдова Чусова несе сонячні іскри вниз за поворот.",
            "A soft river breeze dapples willow-leaf shadows across our linked fingers on the sun-warmed stone while the emerald Chusovaya carries golden sparks round the bend."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Непорушний мир", "Golden Peace"), emote: "☀️" } },
          text: L(
            "Коли вечірній сурмач кличе всіх назад до лісової стежки, Гена навмисне обходить піщаний малюнок стороною, залишаючи наше київське вікно цілим у золотому призахідному світлі.",
            "When the distant evening whistle calls us back up the forest trail, Gena steps carefully around the sand drawing, leaving our Kyiv window untouched in the amber slant of sunset."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_river_b: {
      bg: "river",
      music: "dnipro",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Жвавий інтерес", "Playful Resolve"),
          text: L(
            "Я підводжуся на теплу гальку й підбираю ідеально плаский сірий камінець. «Якщо нам судилося жити над Дніпром, Геннадію, я не можу з'явитися на київський берег із результатом у шість кіл. Показуйте ваш двадцятиградусний хортицький хват негайно».",
            "Rising onto the warm shingle, I select an ideally flat grey slate disc. \"If we are to keep chambers above the Dnipro, Gennadiy, I refuse to arrive on a Kyiv riverbank capped at six skips. Demonstrate that twenty-degree Khortytsia grip immediately.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Захоплений учитель", "Beaming Instructor"), emote: "🌊" } },
          speaker: "gena",
          text: L(
            "Очі Гени спалахують чистим сонячним щастям; він підхоплюється одним стрибком і стає впритул за моїм правим плечем, накриваючи моє зап'ястя своєю теплою долонею. «Дивіться — вказівний палець уздовж ребра, лікоть нижче, і вся закрутка в останню мить!»",
            "Gena's eyes blaze with pure sunlit joy; leaping up in one bound, he steps close behind my right shoulder and wraps his warm hand gently over my wrist to guide the angle. \"Here—index finger snug along the rim, drop your elbow lower, and snap all the spin at the final instant!\""
          )
        },
        {
          text: L(
            "Під його гарячим подихом біля мого вуха я випускаю сланець — і камінець весело витанцьовує по смарагдовому плесу вісім дзвінких срібних кіл аж до тіні під скелею!",
            "With his warm breath brushing my ear as he steadies the release angle, I flick my wrist—and the grey slate dances eight bright silver rings clean across the emerald pool!"
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Щасливий сміх", "Radiant Laughter"), emote: "✨" } },
          speaker: "gena",
          text: L(
            "«Вісім!» — радісно вигукує Гена, обіймаючи мене однією рукою за плечі просто на сонячній косі. «До того дня, коли зійдемо до Дніпра з Печерська, зробимо всі дванадцять, слово честі!»",
            "\"Eight!\" Gena cheers aloud, slinging one sun-warmed arm exuberantly across my shoulders right on the pebble bar. \"By the day we walk down from Pechersk to the Dnipro together, we'll hit twelve—word of honor!\""
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_river_c: {
      bg: "river",
      music: "lullaby",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Крижаний реалізм", "Bleak Dismissal"),
          text: L(
            "Я похмуро дивлюся на його малюнок у мокрому піску й сухо хитаю головою. «Облиште ці дитячі казки про розчинені вікна, Геннадію. Люди з нашим допуском належать державному відомству до кінця своїх днів — жодного мирного Києва для нас не існує».",
            "Looking down darkly at his sand sketch, I shake my head with bleak finality. \"Spare yourself childish fairy tales about open windows, Gennadiy. Men holding our clearance belong to the directorate for life—no peaceful Kyiv awaits either of us.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Згасле світло", "Extinguished Light"), emote: "🌑" } },
          text: L(
            "Тепле плече Гени миттєво відсахнулося від мого, наче обпечене. Очеретина з тихим хрускотом переламується навпіл у його стиснутих пальцях.",
            "Gena's sun-warmed shoulder pulls back from mine at once as though burned. With a dry snap, the green reed stem breaks cleanly in two between his fingers."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Гірка тиша", "Hollow Quiet"), emote: "🥀" } },
          speaker: "gena",
          text: L(
            "Він підводиться з каменю й одним різким рухом босої п'яти стирає з мокрого піску і вікно, і обидва намальовані столи. «Справді. Дурницю зморозив, товаришу доктор. Забув, який на дворі рік».",
            "Standing up off the boulder, he drags his bare heel hard across the wet sand, wiping out both the arched window and the two desks beside it. \"Right. Stupid thing to say, Comrade Doctor. Forgot what year we live in.\""
          )
        },
        {
          text: L(
            "Відійшовши в холодну тінь під вербою, Гена мовчки застібає сорочку на всі ґудзики до самого коміра, більше жодного разу не глянувши ні на сонячну воду, ні в мій бік.",
            "Stepping back into cool willow shadow, Gena buttons his shirt silently all the way to the collar without looking once more toward the sunlit river—or toward me."
          )
        }
      ],
      next: "week_end_step"
    }
  });
})();
