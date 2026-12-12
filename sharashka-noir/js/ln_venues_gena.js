(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);
  const C = (uk, en, extra) => Object.assign({ label: L(uk, en) }, extra);

  Object.assign(window.STORY_SCENES, {
    date_gena_dancefloor: {
      chapter: () => L("Танцмайданчик у липовій тіні", "Dance Pavilion in the Linden Shadow"),
      bg: "dancefloor",
      music: "valse_noir",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "gena" }
      },
      lines: () => [
        {
          text: L(
            "Паперові ліхтарики гойдаються над дерев'яною естрадою парку, де духовий квартет виводить повільний недільний вальс і розсипає бурштинові відблиски по дошках. Біля різьблених перил Гена раптом завмирає на місці, стиснувши вилиці під скуйовдженим пасмом піщано-русявого волосся.",
            "Paper lanterns sway above the wooden park pavilion as a brass quartet winds into a slow Sunday waltz, scattering amber reflections across polished floorboards. Right by the carved balustrade Gena stops dead in his tracks, jaw clenched beneath a ruffled lock of sandy-blonde hair."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Суцільне буржуазне марнотратство обертального імпульсу, Петре Миколайовичу — десятки людей кружляють по замкненій траєкторії без жодного корисного вектора роботи! З точки зору раціональної механіки це навіть не рух, а чиста ентропія під трубу!»",
            "'Pure bourgeois rotational waste, Dr. Bolbochan—dozens of people expending angular momentum along a closed trajectory without a single productive work vector! From the standpoint of rational mechanics, this isn't motion at all, just dressed-up entropy with brass accompaniment!'"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«За моїми спостереженнями, Геннадію, ви ховаєтеся за рівняння Лагранжа лише тоді, коли вас щось відчайдушно лякає. Навряд чи чотири старі валторністи становлять загрозу для теоретичної фізики.»",
            "'By my observation, Gennadiy, you barricade yourself behind Lagrangian mechanics only when something frightens you out of your wits. Four elderly horn players scarcely pose an existential threat to theoretical physics.'"
          )
        },
        {
          text: L(
            "Гарячий багрянець миттєво заливає шию хлопця від комірця до самих кінчиків вух, а його зухвала постава одразу втрачає всю колючу броню. Пальці Гени так міцно стискають облуплене поруччя павільйону, що кісточки біліють у м'якому світлі ліхтарів.",
            "A fierce scarlet flush climbs instantly from the boy's collar to the tips of his ears, stripping every ounce of prickly bravado from his posture. Gena's fingers grip the peeling painted railing so tightly that his knuckles turn chalk-white under the lantern glow."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«У Дніпровському державному дитбудинку № 7 хлопців ставили в пари тільки строєм до їдальні під пронизливий свисток чергового вихователя... Я ніколи в житті не танцював, Петре Миколайовичу, і боюся відтоптати вам чоботи на очах у всього парку.»",
            "'At Dnipro State Orphanage No. 7, boys were only ever paired up to march in step toward the mess hall under a warden's shrill whistle... I've never danced once in my life, Petro Mykolaiovych, and I don't know where to put my feet without shaming you.'"
          )
        },
        {
          speaker: "bolbochan",
          music: "tender",
          text: L(
            "«Тут немає ні казенних свистків, ні наглядачів — ходімо на три кроки вбік, у тиху тінь старої липи на розі павільйону. Зведемо ваш страшний вальс до елементарної гармонічної системи на три чверті такту.»",
            "'There are neither whistles nor wardens here—come three paces aside with me into the quiet shadow of that old linden at the pavilion's corner. Let us reduce this terrifying waltz to an elementary harmonic system in three-quarter time.'"
          )
        },
        {
          text: L(
            "За густим липовим гіллям натовп гуляльників зникає, і лише мереживне золоте світло лягає на їхні пальта крізь запашне листя. Петро розкриває долоню без жодного поспіху, спокійно чекаючи, доки Гена наважиться вкласти в неї свої теплі пальці.",
            "Behind the low linden boughs the promenade crowd vanishes from sight, leaving only golden lacework light filtering through fragrant leaves across their coats. Petro opens his palm without haste or pressure, waiting steadily until Gena dares to rest his warm fingers inside it."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Три чисті ортогональні імпульси під контрабас, Геннадію: спокійний крок на раз, м'яке зміщення осі на два і плавне змикання векторів на три. Не дивіться під ноги — просто слухайте мій рахунок і дихайте зі мною в один такт.»",
            "'Three clean impulses matched to the bass viol, Gena: an unhurried step on one, a gentle shift of axis on two, and bringing the vectors smoothly home on three. Stop staring at our boots—simply listen to my count and breathe in measure with me.'"
          )
        },
        {
          text: L(
            "На першому такті Гена ще напружено здригається й ледь не черкає носком чобіт Петра, але надійна долоня старшого фізика на його спині втримує рівновагу. Вже за чотири такти плечі юнака м'якшають, і його кроки самі підхоплюють тихе маятникове коливання музики.",
            "On the first measure Gena flinches stiffly and nearly clips the toe of Petro's boot, yet the older physicist's steady palm across his shoulder blade holds the balance effortlessly. By the fourth bar the young man's shoulders unlock, his stride catching the quiet pendulum sway of the music."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Рівняння справді сходиться без похибки... і підлога зовсім перестає тікати з-під ніг, коли ви отак тримаєте центральну вісь. Хто б у сьомому корпусі повірив, що рухатися в парі можна без страху й наказаного кроку.»",
            "'The equation actually converges without error... and the floor stops slipping out from under me the instant you hold the central axis like this. Nobody back in Ward Seven would ever have believed two people could move together without fear or barked orders.'"
          )
        },
        {
          text: L(
            "Вони повільно обертаються в затишній кишені липової тіні, а ясні синьо-сірі очі Гени світяться тихим подивом за кілька вершків від Петрових вус. Коли фінальний акорд квартету розтає у вечірньому повітрі, юнак стоїть рівніше й достойніше, ніж у будь-якій академічній залі.",
            "They turn unhurriedly within their pocket of linden shadow, Gena's bright blue-grey eyes luminous with breathless wonder mere inches from Petro's handlebar mustache. When the quartet's final chord dissolves into the night breeze, the boy stands taller than he ever stood in any lecture hall."
          )
        }
      ],
      choicePrompt: () => L(
        "Останній акорд вальсу стихає в липовій тіні, проте Гена все ще не відпускає вашої долоні...",
        "The final chord of the waltz fades into the linden shadow, yet Gena still hasn't let go of your hand..."
      ),
      choices: () => [
        C(
          "Пригорнути його на півкроку ближче й прошепотіти, що він народжений для ніжності, а не для сирітського строю.",
          "Draw him half a step closer and murmur that he was meant for tenderness, never marching lines.",
          { next: "date_gena_dancefloor_a", affection: { gena: 13 }, noRivalry: true }
        ),
        C(
          "Тепло похвалити його бездоганне чуття гармонічного ритму, мов у справжнього київського кавалера.",
          "Warmly praise his quick grasp of three-quarter harmonics like a true Kyiv gentleman.",
          { next: "date_gena_dancefloor_b", affection: { gena: 10 }, noRivalry: true }
        ),
        C(
          "Відступити назад і сухо зауважити, що з такою дерев'яною ходою фізикам безпечніше біля дошки.",
          "Step back dryly and remark that stiff footwork is why physicists belong safely at chalkboards.",
          { next: "date_gena_dancefloor_c", affection: { gena: -10 }, resentment: { gena: 1 }, noRivalry: true }
        )
      ]
    },

    date_gena_dancefloor_a: {
      bg: "dancefloor",
      music: "tender",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "gena" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«Ви народжені не для казенних шеренг, мій хлопчику, а для музики, в якій вас бережуть і нікуди не підганяють. Поки моя рука тримає вашу — жоден свисток сюди не дістане.»",
            "'You were never meant for orphanage marching lines, dear boy—you belong wherever someone holds you gently without rushing a single step. So long as my hand holds yours, no whistle on earth can reach us here.'"
          )
        },
        {
          text: L(
            "Подих Гени перехоплює; вперше жодна уїдлива теорема не стає між ними щитом — лише швидкий пульс під Петровою долонею. На одну беззахисну мить юнак торкається чолом сукняного вилогу Петрового пальта, ховаючи обличчя від далеких ліхтарів.",
            "Gena's breath catches hard; for once no sharp theorem rises between them as armor, only the quick flutter of his pulse beneath Petro's palm. For one unguarded heartbeat the young man rests his forehead lightly against Petro's wool lapel, sheltered from the distant lamps."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Тоді не розмикайте векторів іще хоча б один такт, Петре Миколайовичу... навіть поки музиканти перегортають ноти.»",
            "'Then don't break the frame for just one more measure, Petro Mykolaiovych... even while the musicians are turning their sheet music.'"
          )
        },
        {
          text: L(
            "Петро ледь помітно всміхається у вуса й проводить його ще через один тихий, нелічений оберт під шелест липи, перш ніж вони рушають алеєю пліч-о-пліч.",
            "Petro smiles faintly behind his mustache and guides him through one last silent, uncounted turn beneath the whispering linden before they walk home shoulder to shoulder."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_dancefloor_b: {
      bg: "dancefloor",
      music: "tender",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "gena" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«Блискуча збіжність уже з четвертого такту, колего — у старому Києві на Хрещатику за таку легку поставу вас би вже запрошували на біс. Бачите, гармонічні коливання підкоряються талановитим фізикам усюди.»",
            "'Splendid convergence by the fourth bar, colleague—on old Khreshchatyk in Kyiv, posture like yours would already command an encore. You see, harmonic oscillations yield readily to gifted theorists everywhere.'"
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Ще дві неділі такої практики з вами — і я, чого доброго, виведу повну диференціальну теорію віденського повороту! Хоча визнаю чесно: уся заслуга тут у надійній системі відліку.»",
            "'Two more Sundays practicing beside you and I'll derive a full differential theory of the Viennese turn! Though in all honesty, every bit of credit belongs to a rock-steady frame of reference.'"
          )
        },
        {
          text: L(
            "Сяючи гордою, зовсім юною усмішкою, Гена поправляє комірець і всю дорогу до воріт парку тихо наспівує тридольний ритм поруч із Петром.",
            "Glowing with proud, boyish delight, Gena straightens his collar and quietly hums the three-quarter rhythm beside Petro all the way back to the park gates."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_dancefloor_c: {
      bg: "dancefloor",
      music: "noir",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "gena" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«Що ж, як для лабораторного досліду — терпимо, хоча з настільки дерев'яним кроком нам із вами таки безпечніше триматися біля крейдяної дошки.»",
            "'Passable enough as a laboratory trial, though with footwork quite that wooden, the two of us really are safer staying beside a chalkboard.'"
          )
        },
        {
          text: L(
            "Живе світло в синьо-сірих очах Гени миттєво гасне, ніби зачинилися залізні віконниці, а його долоні ховаються глибоко в кишені штанів. Уся крихка довіра під старою липою знову кам'яніє у звичну дитбудинківську настороженість.",
            "The open warmth vanishes from Gena's blue-grey eyes as though iron shutters slammed shut, his hands shoving deep into his trouser pockets. Every trace of fragile trust under the linden hardens instantly back into practiced orphanage wariness."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Ваша правда. Ходімо назад до барака — не варто витрачати ваш недільний вечір на казенну незграбність.»",
            "'Right, of course. Let's head back to the barracks—no sense wasting more of your Sunday evening on clumsy company.'"
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_photo_atelier: {
      chapter: () => L("Бурштинове світло фотоательє", "Amber Safelight at the Photo Atelier"),
      bg: "photo_atelier",
      music: "noir",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "gena" }
      },
      lines: () => [
        {
          text: L(
            "Важкі оксамитові портьєри відтинають старе міське фотоательє від денного сонця, залишаючи в повітрі запах фіксажу, колодію та теплий пил. Коли дим магнієвого спалаху розсіюється під стелею, сивий майстер просить їх зачекати біля ширми під бурштиновим ліхтарем проявної.",
            "Heavy velvet curtains seal the old town photo atelier from the afternoon glare, leaving dust motes drifting through the scent of hypo salts and collodion. Once the puff of magnesium smoke clears near the ceiling, the elderly master bids them wait behind the partition under an amber darkroom safelight."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Звичайнісіньке відновлення галоїдів срібла на желатиновій емульсії, а старий чаклує за ширмою з такою містикою, наче знімає щонайменше президію Академії наук!»",
            "'Plain photochemical reduction of silver halides in gelatin emulsion, yet the old gentleman conjures behind his curtain as though photographing the Presidium of the Academy of Sciences!'"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Не бурчіть задля годиться, Геннадію — я власними очима бачив, як ви перед виходом пів години старанно прасували цей білий комірець у пральні.»",
            "'Do not grumble merely for form's sake, Gennadiy—I watched with my own eyes while you spent half an hour meticulously pressing that white shirt collar before we left.'"
          )
        },
        {
          text: L(
            "Перш ніж Гена встигає вигадати уїдливу відповідь, фотограф виходить із кістяними щипцями й кладе йому на долоні щойно просушену, ще теплу картку в тонах сепії. Залишившись удвох із Петром у затишній ніші під бурштиновою лампою, хлопець опускає погляд на знімок і раптом замовкає.",
            "Before Gena can invent a sharp reply, the master emerges with bone tongs and lays a freshly dried, still-warm sepia postcard print across his palms. Left alone with Petro in the quiet velvet alcove beneath the amber lamp, the boy lowers his gaze to the image and falls completely silent."
          )
        },
        {
          text: L(
            "Довгі пальці юнака починають ледь помітно тремтіти вздовж фігурного білого краю цупкого картону. На світлині Гена сидить рівно у свіжому комірці зі своїм непокірним русявим чубом, а півкроку позаду стоїть Петро, тепло поклавши долоню йому на плече.",
            "The young man's long fingers begin to tremble noticeably along the deckled white border of the heavy pasteboard. In the portrait Gena sits upright in his crisp collar with tousled sandy hair, while Petro stands half a step behind with one steady palm resting warmly on his shoulder."
          )
        },
        {
          speaker: "bolbochan",
          music: "tender",
          text: L(
            "«Світло лягло напрочуд благородно, як у старих київських майстрів на Прорізній. Що вас так вразило на цій картці, Геннадію?»",
            "'The lighting fell with remarkable grace, worthy of the old Kyiv masters on Prorizna Street. What is it you see in that print, Gena?'"
          )
        },
        {
          speaker: "gena",
          text: L(
            "«До сьогоднішнього дня на всій білій землі існувала тільки одна моя фотографія — сірий клаптик три на чотири сантиметри з приймальні Дніпровського дитбудинку № 7.»",
            "'Until this afternoon, only one photograph of me existed anywhere on earth—a gray three-by-four centimeter scrap pinned inside the intake file at Dnipro Orphanage No. 7.'"
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Мене тоді обстригли наголо тупою машинкою, тицьнули під підборіддя чорну дощечку з крейдяним інвентарним номером і гаркнули не кліпати в казенний об'єктив.»",
            "'They shaved my skull bare with dull clippers, shoved a black wooden slate with a chalked inventory number beneath my chin, and barked at me not to blink at the state lens.'"
          )
        },
        {
          text: L(
            "Холодний, мовчазний гнів на давно недосяжних наглядачів стискає Петрові груди, проте його рух лишається спокійним і непохитним. Він підіймає руку й кладе живу теплу долоню Гені на плече — точнісінько так само, як закарбовано на теплому срібному відбитку.",
            "A quiet, cold fury toward wardens long out of reach tightens Petro's chest, yet his bearing remains calm and immovable beside the boy. He raises his arm and lays his living palm over Gena's shoulder in the exact spot immortalized upon the warm sepia card."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«А тут у мене чистий комірець, власне волосся без машинки... і ваша рука на моєму плечі, Петре Миколайовичу, наче я не безіменний інвентар, а справді комусь рідний у справжньому житті.»",
            "'And here I have a clean collar, my own hair untouched by clippers... and your hand resting on my shoulder, Petro Mykolaiovych, like I'm not numbered inventory, like I truly belong to someone in a real life.'"
          )
        },
        {
          text: L(
            "За важкими портьєрами десь далеко видзвонює трамвай на бруківці, не здатний порушити бурштинову тишу маленького ательє. Синьо-сірі очі Гени волого блищать у півтемряві, поки він тримає теплу картку обережніше за найтонший вакуумний прилад.",
            "Beyond the velvet drapes a distant streetcar bell chimes faintly down the cobbles, powerless to pierce the amber hush of the little studio. Gena's blue-grey eyes glisten fiercely in the half-light as he cradles the warm print more tenderly than delicate laboratory glass."
          )
        }
      ],
      choicePrompt: () => L(
        "Гена бережно тримає теплу сепієву картку під бурштиновим ліхтарем ательє...",
        "Gena cradles the warm sepia portrait beneath the amber safelight of the atelier..."
      ),
      choices: () => [
        C(
          "Написати присвяту на звороті й замовити другий відбиток, щоб носити його біля серця.",
          "Inscribe the back with your fountain pen and order a twin print so you carry him beside your heart too.",
          { next: "date_gena_photo_atelier_a", affection: { gena: 13 }, noRivalry: true }
        ),
        C(
          "Запевнити його, що це портрет блискучого молодого фізика, чиє ім'я переживе всі картотеки.",
          "Assure him this is the portrait of a brilliant young physicist whose name will outlast every state registry.",
          { next: "date_gena_photo_atelier_b", affection: { gena: 10 }, noRivalry: true }
        ),
        C(
          "Порадити не прив'язуватися до паперу, який можуть вилучити під час чергового обшуку в бараці.",
          "Advise him not to grow sentimental over paper that guards might confiscate during a barracks inspection.",
          { next: "date_gena_photo_atelier_c", affection: { gena: -10 }, resentment: { gena: 1 }, noRivalry: true }
        )
      ]
    },

    date_gena_photo_atelier_a: {
      bg: "photo_atelier",
      music: "tender",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "gena" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«Дайте-но картку на мить, Геннадію — я підпишу зворот своїм пером і попрошу майстра зробити близнюка з негатива. Один відбиток житиме у вашій нагрудній кишені, а другий завжди лежатиме біля мого серця.»",
            "'Lend me the card for a moment, Gena—I shall inscribe the reverse with my fountain pen and ask the master for a twin print from the negative. One portrait will rest inside your breast pocket, and its brother will stay beside my heart always.'"
          )
        },
        {
          text: L(
            "Гена невідривно стежить, як каліграфічне чорнило виводить *«Моєму дорогому Геннадієві — Петро»* під теплим бурштиновим склом. Коли Петро повертає знімок, хлопець рвучко й коротко стискає його зап'ясток вдячними пальцями.",
            "Gena watches transfixed as steady calligraphic ink traces *'To my dear Gennadiy, from Petro'* across the cream pasteboard under the amber lamp. As Petro hands it back, the young man catches his wrist in a brief, fierce clasp of unspoken gratitude."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Тепер цю картку в мене ніхто не відбере, Петре Миколайовичу — ні вахта, ні цілий світ.»",
            "'Nobody on earth is taking this card away from me now, Petro Mykolaiovych—not the guardhouse, not the whole world.'"
          )
        },
        {
          text: L(
            "Сховавши конверт із портретом у внутрішню кишеню просто над ребрами, Гена виходить на прохолодну вулицю, не відступаючи від Петра ні на півкроку.",
            "Tucking the paper sleeve safely into his inner jacket pocket right above his ribs, Gena steps out onto the cool afternoon pavement pressed close at Petro's side."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_photo_atelier_b: {
      bg: "photo_atelier",
      music: "tender",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "gena" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«Жодних інвентарних номерів тут немає і ніколи більше не буде, Геннадію — з цього знімка дивиться майбутній учений із власним чесним ім'ям. І я маю за високу честь стояти на цьому портреті поруч із вами як старший товариш.»",
            "'There are no inventory numbers in this frame and never shall be again, Gennadiy—looking out from this card is a rising scientist with an honest name of his own. And I count it a genuine honor to stand beside you in the portrait as your colleague and friend.'"
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Коли ми з вами видамо нашу першу спільну монографію у відкритому друці, Петре Миколайовичу, я вимагатиму саме таку світлину на фронтиспіс!»",
            "'When the two of us publish our first joint monograph in the open press, Petro Mykolaiovych, I'm insisting on this exact photograph for the frontispiece!'"
          )
        },
        {
          text: L(
            "Обережно вклавши картку в пергаментний конверт, Гена з легкою захисною усмішкою притискає долоню до грудей і бадьоро рушає з Петром уздовж залитого сонцем тротуару.",
            "Slipping the portrait carefully into a glassine envelope, Gena pats his breast pocket once with a quiet, protective smile and matches Petro's stride down the sunlit street."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_photo_atelier_c: {
      bg: "photo_atelier",
      music: "noir",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "gena" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«Не раджу надміру розчулюватися над шматком фотопаперу, Геннадію — під час раптового огляду тумбочок у бараці зайві сентименти лише привернуть увагу охорони.»",
            "'I advise against growing overly sentimental over photographic paper, Gennadiy—during a surprise locker inspection in the barracks, personal keepsakes only invite unwanted scrutiny.'"
          )
        },
        {
          text: L(
            "Гена здригається, немов від ляпаса, і квапливо ховає теплу сепієву картку в сірий крафтовий пакет, більше на неї не дивлячись. Тремтіння його пальців зникає, поступаючись холодному, затренованому байдужому виразу.",
            "Gena stiffens as if struck and slides the warm sepia card briskly into a plain brown wrapper without glancing at it a second time. Every trace of vulnerable tremor vanishes from his hands, replaced by cold, practiced indifference."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Звісно, ви праві. Звичайна соляна емульсія на картоні — нічого вартого зайвих розмов.»",
            "'Naturally, you're right. Just silver-salt emulsion on pasteboard—nothing worth making a fuss over.'"
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_chess_park: {
      chapter: () => L("Подвійний бліц під каштанами", "Simultaneous Blitz Under the Chestnuts"),
      bg: "chess_park",
      music: "lab",
      stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
      lines: () => [
        {
          text: L(
            "Під восьмикутним дахом паркової шахової альтанки сухо клацають дерев'яні фігури під шелест травневих каштанів. Петро й Гена зупиняються біля вільної лави з паперовими кульками смаженого насіння, спостерігаючи за недільними ендшпілями.",
            "Beneath the octagonal roof of the park chess gazebo, wooden pieces click briskly across scarred tables under rustling chestnut leaves. Petro and Gena pause by a free bench with paper cones of roasted sunflower seeds, watching the Sunday endgames."
          )
        },
        {
          text: L(
            "За центральними столами двоє приїжджих інженерів Комбінату в дорогих габардинових плащах голосно хизуються перед пенсіонерами. Один зверхньо постукує конем по клітинці й глузує, що «режимні теоретики за дротом» розгубилися б у першому ж живому цейтноті.",
            "At the central twin boards, two visiting Combine engineers in expensive gabardine coats hold court loudly before the local pensioners. One taps a carved knight and sneers that the special-zone 'prisoner theorists' behind wire would crumble in any real time-scramble."
          )
        },
        {
          text: L(
            "Спина Гени миттєво випрямляється мов струна, а ясні синьо-сірі очі звужуються під скуйовдженим піщано-русявим чубом. Перш ніж Петро встигає підняти брову, хлопець акуратно кидає кульок в урну й рішуче підходить одразу до обох столів.",
            "Gena's spine snaps ramrod-straight, his bright blue-grey eyes narrowing to steel beneath a tousled lock of sandy-blonde hair. Before Petro can arch an eyebrow, the boy drops his seed cone neatly into a bin and strides right up to both tables."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«По три хвилини на годиннику проти вас обох одночасно, товариші інженери — перевіримо, чи витримає ваш столичний габардин елементарну комбінаторику!»",
            "'Three minutes on the clock against both of you simultaneously, comrade engineers—let's see whether those fine gabardine coats survive elementary combinatorics!'"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Благаю принаймні залишити гостям їхні плащі, Геннадію — з річки сьогодні дме доволі свіжий вітер.»",
            "'Do try to leave our visitors their overcoats, Gennadiy—there is still a rather brisk wind off the river today.'"
          )
        },
        {
          music: "cossack",
          text: L(
            "Інженери самовдоволено переглядаються й б'ють по кнопках годинників, сподіваючись розчавити гарячкового юнака за двадцять ходів. Натомість Гена розвертається між двома дошками мов яструб: королівський гамбіт ліворуч і разюча сицилійська жертва праворуч.",
            "The engineers exchange smug grins and slap the brass clock plungers, expecting to crush an impulsive youth inside twenty moves. Instead, Gena pivots between the boards like a hawk, uncorking a fierce King's Gambit on the left and a razor Sicilian sacrifice on the right."
          )
        },
        {
          text: L(
            "Кожен його удар виріс не з оксамитових клубів, а з підлоги сьомого дитбудинку, розкресленої краденою крейдою з ґудзиками замість тур. Ліворуч він холоднокровно віддає ферзя заради відкритої вертикалі, а праворуч за чотири секунди сплітає подвійну коневу вилку.",
            "Every strike comes from tactical instincts forged not in velvet clubs, but on orphanage floorboards drawn in stolen chalk with coat buttons for rooks. On the left he sacrifices his queen to rip open the file; four ticks later on the right, twin knights weave an inescapable mating net."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Лінійний мат по сьомій горизонталі ліворуч і невідворотний мат у два ходи праворуч — а на моєму прапорці ще сорок вісім секунд. Дякую за змістовну розминку, громадяни.»",
            "'Mate along the seventh rank on the left, and forced mate in two on the right—with forty-eight seconds still standing on my flag. Thank you for the instructive warm-up, citizens.'"
          )
        },
        {
          text: L(
            "Старі шахісти навколо альтанки схвально аплодують, поки почервонілі інженери бурмочуть виправдання й квапливо ретируються гравійною доріжкою. Гена повільно видихає залишки адреналіну, розминає пальці й одразу обертається, шукаючи погляду Петра.",
            "Retired regulars around the gazebo break into appreciative applause while the flushed engineers mutter excuses and beat a hasty retreat down the gravel walk. Gena exhales slowly as the adrenaline ebbs, flexes his fingers, and turns at once to search Petro's face."
          )
        },
        {
          speaker: "bolbochan",
          music: "tender",
          text: L(
            "«Жертва ферзя на шістнадцятому ході була бездоганною, Геннадію, та найбільше мене захопила ваша крижана гідність у фіналі. Жодного зайвого слова — ви поставили їх на місце як справжній київський майстер.»",
            "'That queen sacrifice on move sixteen was immaculate, Gennadiy—yet what impressed me most was your icy dignity at the finish. Not one wasted word; you put them in their place like a true Kyiv master.'"
          )
        },
        {
          speaker: "gena",
          text: L(
            "«На крейдяній підлозі в дитбудинку я завжди грав лише зі злості, щоб не дати себе зламати, Петре Миколайовичу... А поруч із вами мені вперше в житті захотілося перемогти красиво й чисто.»",
            "'On the chalk floorboards at the orphanage I only ever played out of anger so nobody could break me, Petro Mykolaiovych... Walking beside you, I wanted for the first time in my life to win with grace.'"
          )
        }
      ],
      choicePrompt: () => L(
        "Гена крокує поруч під білими свічками каштанів, все ще сяючи після подвійної перемоги...",
        "Gena walks beside you beneath white chestnut blossoms, still glowing from his twin blitz triumph..."
      ),
      choices: () => [
        {
          label: L(
            "Торкнутися його пальців і зізнатися, що від його заступництва за вашу спільну честь перехопило подих.",
            "Brush his fingers warmly and confess that watching him defend your shared honor caught your breath."
          ),
          next: "date_gena_chess_park_a",
          affection: { gena: 13 },
          noRivalry: true
        },
        {
          label: L(
            "Урочисто попросити гросмейстера навчити вас тієї дитбудинківської коневої вилки за вечірнім чаєм.",
            "Courtly ask the young grandmaster to dissect that chalk-floor knight fork over evening tea."
          ),
          next: "date_gena_chess_park_b",
          affection: { gena: 10 },
          noRivalry: true
        },
        {
          label: L(
            "Суворо дорікнути йому за публічну сутичку з представниками Комбінату через дрібне самолюбство.",
            "Chide him sternly for provoking visiting Combine officials in public over bruised pride."
          ),
          next: "date_gena_chess_park_c",
          affection: { gena: -10 },
          resentment: { gena: 1 },
          noRivalry: true
        }
      ]
    },

    date_gena_chess_park_a: {
      bg: "chess_park",
      music: "tender",
      stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«Коли ви вийшли проти обох захищати нашу честь, Геннадію, у мене, старого скептика, від ніжності й гордості перехопило подих.»",
            "'When you stepped up to both boards to defend our honor, Gena, even an old skeptic like me felt his breath catch with tenderness and pride.'"
          )
        },
        {
          text: L(
            "Гена зупиняється просто під квітучим каштаном; його синьо-сірі очі теплішають, коли Петро легенько переплітає їхні пальці між пальтами.",
            "Gena halts beneath a blooming chestnut bough, his blue-grey eyes turning wondrously soft as Petro links their fingers lightly between their coats."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«За вас я вийшов би наосліп і проти десяти дошок поспіль, Петре Миколайовичу, аби лиш ви отак на мене дивилися після партії.»",
            "'For you I'd play ten boards blindfolded in a row, Petro Mykolaiovych, if it meant you'd look at me afterward the way you're looking right now.'"
          )
        },
        {
          text: L(
            "Вуса Петра кривляться в рідкісній, зовсім відкритій усмішці, і жоден із них не квапить тихої прогулянки золотими алеями назад.",
            "Petro's mustache curves into a rare, wholly unguarded smile, and neither of them hurries the quiet walk home along the sun-dappled alleys."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_chess_park_b: {
      bg: "chess_park",
      music: "cossack",
      stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«Сьогодні за вечірнім чаєм ви просто зобов'язані показати мені ту коневу вилку на чотирнадцятому ході, гросмейстере — моя академічна київська школа перед нею знімає капелюха.»",
            "'Over evening tea tonight you are duty-bound to dissect that fourteenth-move knight fork for me, grandmaster—my classical Kyiv opening book takes off its hat to you.'"
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Із превеликим задоволенням! Головний секрет там у тому, щоб без жалю віддати крайнього пішака заради темпу — на ґудзиках це засвоюється миттєво!»",
            "'With the greatest pleasure! The whole secret lies in tossing the flank pawn without flinching to seize tempo—playing with coat buttons teaches you that fast!'"
          )
        },
        {
          text: L(
            "Жваво обговорюючи комбінації руками в повітрі, вони виходять із парку мов двоє вільних університетських колег після вдалого турніру.",
            "Tracing variations excitedly through the air, they stroll out of the park gates like two free university scholars returning from a triumphant tournament."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_chess_park_c: {
      bg: "chess_park",
      music: "noir",
      stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«Комбінація ефектна, але вкрай необачна, Геннадію — публічно принижувати приїжджих інженерів Комбінату означає власними руками писати на себе доповідну.»",
            "'A flashy combination, yet thoroughly reckless, Gennadiy—humiliating visiting Combine engineers in front of witnesses practically writes a security report against us.'"
          )
        },
        {
          text: L(
            "Яскраве світло перемоги миттю спадає з обличчя юнака; він втягує підборіддя у комір і мовчки збиває носком черевика камінчик із доріжки.",
            "Every spark of triumph drains instantly from the young man's face; he sinks his chin into his collar and kicks a loose pebble silently off the gravel."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Я гадав, що заступаюся за вас. Пробачте — наступного разу мовчки проковтну й не висовуватимусь.»",
            "'I thought I was standing up for you. Forgive me—next time I'll swallow it quietly and keep my head down.'"
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_shooting_gallery: {
      chapter: () => L("Балістика та ягідний сироп у тирі", "Ballistics and Berry Soda at the Tir"),
      bg: "shooting_gallery",
      music: "comedy",
      stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
      lines: () => [
        {
          text: L(
            "У строкатому тирі Будинку культури за шість метрів від цинкового прилавка торохтять на ланцюгу бляшані качки й маленькі зірочки. Поруч у скляному конусі шипить малинова газована вода, змішуючи в повітрі аромат солодкого сиропу та рушничного мастила.",
            "Inside the brightly painted Dom Kultury shooting gallery, dented tin ducks and spinning stars clatter along a chain conveyor six meters behind a zinc counter. Nearby, a glass dispenser bubbles with crimson berry gazirovka, mingling sweet syrup with the tang of gun oil."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Чиста ньютонівська балістика, Петре Миколайовичу: маса свинцевої кульки пів грама, імпульс пружини сталий — лишається подумки проінтегрувати параболу та врахувати знесення Коріоліса!»",
            "'Pure Newtonian ballistics, Dr. Bolbochan: half-gram lead pellet, constant spring impulse—one merely integrates the drop parabola in one's head and compensates for planetary Coriolis drift!'"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Враховувати добове обертання Землі на шестиметровій дистанції у фанерному павільйоні — це, без сумніву, сміливий переворот у світовій артилерії.»",
            "'Factoring Earth's diurnal rotation across six meters inside a plywood booth is, beyond a shadow of a doubt, a daring revolution in artillery science.'"
          )
        },
        {
          text: L(
            "Не зважаючи на іронію, Гена бурмоче кутові поправки, задирає мушку високо ліворуч, затримує дихання й різко смикає спусковий гачок. Кулька дзвінко лупить у намальовану фанерну хмаринку рівно на пів метра вище за найтовстішу бляшану качку.",
            "Undeterred by the dry wit, Gena mutters angular corrections, tilts the muzzle absurdly high and left, holds his breath taut, and yanks the trigger. Pff-tink! The pellet slaps into a painted wooden cloud a full half-meter above the fattest tin duck."
          )
        },
        {
          text: L(
            "Сонний черговий тиру навіть не кліпає, поки непорушна качка велично пропливає повз них по залізній рейці. Дві секунди Гена приголомшено дивиться на цілу мішень — а потім, замість ображено наїжачитись, раптом вибухає щирим, дзвінким сміхом над самим собою.",
            "The sleepy booth attendant doesn't even blink as the unscathed tin duck trundles serenely past along its iron track. For two seconds Gena stares dumbfounded at the target—then, instead of bristling defensively, bursts out laughing brightly at himself."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Здається, я розрахував поправку Коріоліса для далекобійної морської гармати, а ця крива духівка просто плюнула горобцям у небо!»",
            "'All right, it seems I calculated Coriolis drift for a naval siege gun while this bent airgun cheerfully spat straight at the ceiling!'"
          )
        },
        {
          speaker: "bolbochan",
          music: "tender",
          text: L(
            "«Раз висока теорія визнала похибку, дозвольте старому київському експериментатору внести м'яку емпіричну поправку у ваші граничні умови, Геннадію.»",
            "'Since high theory concedes an error term, allow an old Kyiv experimentalist to introduce a gentle empirical correction to your boundary conditions, Gennadiy.'"
          )
        },
        {
          text: L(
            "Петро стає впритул за спиною юнака біля вузького прилавка — так близько, що вовняний жилет торкається лопаток Гени — і надійно підтримує однією долонею його правий лікоть, а другою вирівнює цівку. Дихання хлопця одразу сповільнюється, підлаштовуючись під рівний ритм Петрових грудей позаду.",
            "Petro steps right behind the young man at the narrow counter—close enough that his wool waistcoat brushes Gena's shoulder blades—cradling his tense right elbow in one warm palm while steadying the fore-end. Instantly Gena's breathing slows to match the calm rise and fall of Petro's chest."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Відпустіть скуте плече, забудьте про формули й плавно тисніть на гачок у самісінькій паузі після видиху — ось тепер.»",
            "'Let that tense shoulder drop, forget every equation, and squeeze smoothly in the quiet pause right at the bottom of your exhale—now.'"
          )
        },
        {
          text: L(
            "П'ять пострілів поспіль в один спільний подих збивають трьох качок і розкручують дві бляшані зірочки на сталевих шпилях. Коли черговий ставить перед ними дві високі гранчасті склянки шипучої ягідної води, Гена обертається просто в кільці Петрових рук із розпашілими щоками.",
            "Five crisp shots on one shared breath topple three tin ducks in succession and send two miniature stars whirling furiously on their spindles. As the attendant slides two tall faceted glasses of fizzing ruby berry soda onto the zinc counter, Gena turns around inside Petro's arms, cheeks glowing."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Чесно кажучи, Петре Миколайовичу, схибити першим пострілом було варто кожної копійки — інакше ви б не підійшли так близько, щоб потримати мій приціл.»",
            "'Honestly, Petro Mykolaiovych, missing that first shot was worth every kopeck—otherwise you never would have stepped so close behind me to steady my aim.'"
          )
        }
      ],
      choicePrompt: () => L(
        "Рубінові бульбашки шиплять у гранчастих склянках, а Гена дивиться на вас із беззахисною усмішкою...",
        "Ruby soda bubbles fizz in the faceted glasses while Gena looks up at you with an unguarded smile..."
      ),
      choices: () => [
        {
          label: L(
            "Стерти краплю ягідної піни з кутика його губ і сказати, що вам не потрібні промахи як привід обійняти його.",
            "Brush a drop of berry foam from the corner of his lip and tell him you need no missed shots as an excuse to hold him."
          ),
          next: "date_gena_shooting_gallery_a",
          affection: { gena: 13 },
          noRivalry: true
        },
        {
          label: L(
            "Підняти склянку ситро за непереможний дует його сміливої думки та вашої твердої київської руки.",
            "Raise your berry soda in toast to the unbeatable partnership of his bold theory and your steady Kyiv hand."
          ),
          next: "date_gena_shooting_gallery_b",
          affection: { gena: 10 },
          noRivalry: true
        },
        {
          label: L(
            "Уїдливо пожартувати, що без чужої допомоги його гучні рівняння Коріоліса не влучили навіть у фанеру.",
            "Quip sharply that without someone holding his elbow, all his grand Coriolis equations couldn't hit plywood."
          ),
          next: "date_gena_shooting_gallery_c",
          affection: { gena: -10 },
          resentment: { gena: 1 },
          noRivalry: true
        }
      ]
    },

    date_gena_shooting_gallery_a: {
      bg: "shooting_gallery",
      music: "tender",
      stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«Запам'ятайте на наступну неділю, Геннадію: мені не потрібні бляшані качки як виправдання, щоб стати впритул і тримати вас у теплі.»",
            "'Remember for next Sunday, Gena: I require no tin ducks as a pretext to stand close behind you and hold you warm.'"
          )
        },
        {
          text: L(
            "Великий палець Петра лагідно стирає крихітну малинову краплю з кутика губ юнака, і Гена завмирає, широко розкривши ясні синьо-сірі очі.",
            "Petro's thumb gently brushes a tiny crimson drop of soda foam from the corner of the boy's mouth, making Gena freeze still with wide blue-grey eyes."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Тоді наступного разу я влучатиму в десятку з першої ж кулі... але слово честі — ви все одно не відійдете ні на вершок.»",
            "'Then next time I'll hit dead center on the very first pellet... and I'm still holding you to staying right there without moving an inch.'"
          )
        },
        {
          text: L(
            "Допивши холодне солодке ситро, вони виходять у вечірні сутінки, і рука Петра ще довго залишається на спині щасливого хлопця.",
            "Finishing the cold berry fizz together, they step out into the purple dusk with Petro's hand resting warmly against the small of Gena's back."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_shooting_gallery_b: {
      bg: "shooting_gallery",
      music: "comedy",
      stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«За наш блискучий лабораторний тандем, колего: поєднання вашого зухвалого розрахунку й моєї практики не залишить шансів жодній мішені.»",
            "'To our formidable laboratory tandem, colleague: between your audacious theory and my practical hand, not a target in the district stands a chance.'"
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Найкращий експериментальний підсумок за весь квартал, Петре Миколайовичу — і замість нудного звіту видають малиновий сироп!»",
            "'Finest experimental result of the entire quarter, Petro Mykolaiovych—and instead of filing paperwork, they pay out in raspberry syrup!'"
          )
        },
        {
          text: L(
            "Дзвінко цокнувшись гранчастими склянками, Гена ховає на пам'ять подаровану черговим бляшану зірочку й легко крокує поруч із Петром додому.",
            "Clinking their faceted glasses with a bright ring, Gena pockets a tiny souvenir tin star from the attendant and walks buoyantly home beside Petro."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_shooting_gallery_c: {
      bg: "shooting_gallery",
      music: "noir",
      stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«Повчальний урок проти зайвої самовпевненості: стільки гучних слів про Коріоліса, а без чужої руки навіть у фанерний щит не влучили.»",
            "'A salutary lesson against academic conceit: so many grand pronouncements on Coriolis, yet without someone guiding your elbow you missed the whole backboard.'"
          )
        },
        {
          text: L(
            "Відкрита усмішка Гени миттєво згасає; він мовчки ставить недопиту склянку з ягідною водою на мокрий цинковий прилавок.",
            "Gena's open smile vanishes on the spot; silently he sets his half-finished glass of berry soda down onto the wet zinc counter."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Зрозумів, Петре Миколайовичу. Більше не докучатиму вам дилетантською балістикою — ходімо звідси.»",
            "'Message received, Dr. Bolbochan. I won't trouble you with amateur ballistics again—let's head back.'"
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_kalyna_sunset: {
      chapter: () => L("Вечірній цвіт калини над плесом", "Kalyna Blossoms Over the Sunset Lake"),
      bg: "kalyna_lake_sunset",
      music: "dnipro",
      note: "ukrainian_kalyna",
      stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
      lines: () => [
        {
          text: L(
            "Низьке весняне сонце виливає розплавлену мідь на тихе озерне плесо за селищем, перетворюючи кожну брижу на карбоване золото. Над самою водою схиляються крислаті кущі калини, вкриті густими шапками сніжно-білого травневого цвіту.",
            "Low spring sunlight pours molten copper across the quiet lake beyond the settlement, turning every ripple into hammered gold. Arching gracefully above the water's edge, wild kalyna bushes bend beneath thick crowns of snowy-white May blossoms."
          )
        },
        {
          text: L(
            "Петро розстеляє на сухому трав'яному схилі лляний рушник із червоно-чорним орнаментом і відкручує похідний термос із запашним липовим чаєм. Сидячи поруч і обхопивши коліна руками, Гена вдихає медово-терпкий аромат калинового цвіту без жодного захисного жарту.",
            "Petro spreads an embroidered red-and-black linen rushnyk across the grassy bank and unscrews a tin thermos of fragrant linden-flower tea. Sitting beside him with knees drawn up, Gena breathes in the honey-bitter scent of white kalyna bloom without a single defensive quip."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Ви сьогодні напрочуд задумливі, Геннадію — навіть не беретеся обчислювати кут заломлення цього заходу сонця над водою.»",
            "'You are remarkably quiet this evening, Gennadiy—not one attempt to calculate the refractive index of the sunset across the shallows.'"
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Це все запах білого цвіту... Там, унизу біля Дніпра, одразу за іржавою дротяною огорожею сьомого дитбудинку, вздовж плавнів так само буйно цвіла дика калина.»",
            "'It's the scent of these white blossoms... Down along the Dnipro river-meadows, just beyond the rusted wire fence of Orphanage No. 7, wild kalyna bloomed thick along the water.'"
          )
        },
        {
          text: L(
            "Теплий вітерець ворушить його піщано-русяве волосся, поки ластівки низько черкають крилами золоте дзеркало озера. У ясних синьо-сірих очах юнака зараз немає ні колючості, ні гіркоти — лише глибока, прозора тиша.",
            "A gentle breeze stirs his sandy-blonde hair while swallows skim low across the gilded mirror of the lake. Neither prickly bravado nor bitterness lingers in the young man's bright blue-grey eyes now—only a deep, translucent stillness."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Коли у загальній спальні ставало зовсім нестерпно від бійок і крику, я пролазив під дротом із позиченим пошарпаним задачником з арифметики й ховався під таким самим білим гіллям.»",
            "'Whenever the fights and shouting in the dormitory grew unbearable, I'd wriggle under the fence wire with a borrowed, tattered arithmetic book and hide beneath white branches just like these.'"
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Я розв'язував задачі аж до сутінків і вмовляв себе: якщо числа ніколи не брешуть, то десь за річкою мусить існувати світ, де не треба щохвилини стискати кулаки.»",
            "'I'd solve problems until dusk and tell myself: if numbers never lie or betray you, then somewhere beyond the river there must exist a world where you don't have to keep your fists raised.'"
          )
        },
        {
          speaker: "bolbochan",
          music: "tender",
          text: L(
            "«Ви таки перейшли ту річку власним розумом і серцем, мій хлопчику — і на цьому березі більше ні від кого не треба ховатися в плавнях.»",
            "'You crossed that river by your own mind and heart after all, dear boy—and on this shore you never have to hide beneath a fence again.'"
          )
        },
        {
          cg: "cg_kalyna_sunset_date",
          text: L(
            "Повільно скидаючи останню пластину своєї багаторічної броні, Гена присувається ближче по вишитому рушнику й тихо спирається скронею об широке плече Петра. Білі пелюстки калини тремтять мов весняний сніг на тлі багряно-золотого плеса, поки Петро надійно обіймає його за плечі.",
            "Slowly letting the last plate of his lifelong armor fall away, Gena shifts across the embroidered rushnyk and rests his temple quietly against Petro's broad shoulder. White kalyna petals tremble like spring snow against the crimson-gold lake while Petro wraps a steady arm around him."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Я весь час боявся, Петре Миколайовичу, що якщо раптом замовкну й перестану доводити теореми щосекунди — ви побачите звичайного нічийного сироту і відвернетесь.»",
            "'All this time I was terrified, Petro Mykolaiovych, that if I ever fell quiet and stopped proving theorems every minute—you'd just see nobody's orphan and turn away.'"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Ваші теореми блискучі, Геннадію, але найдорожчий моєму серцю ви саме отакий — тихий, живий і справжній під цим білим калиновим цвітом.»",
            "'Your theorems are brilliant, Gena, yet you are dearest to my heart right here—quiet, unguarded, and wholly yourself beneath these white kalyna blossoms.'"
          )
        },
        {
          text: L(
            "Над темніючим очеретом спалахує перша вечірня зоря, а суцвіття над їхніми головами м'яко біліють у сутінках мов маленькі ліхтарики. Жоден не ворушиться згортати рушник, доки останній золотий відблиск заходу мирно не розчиняється у воді.",
            "Above the darkening reeds the first evening star kindles, while blossom clusters overhead glow softly in the twilight like tiny paper lanterns. Neither moves to fold the rushnyk until the final golden ember of sunset dissolves peacefully into the water."
          )
        }
      ],
      choicePrompt: () => L(
        "Скроня Гени спокійно спочиває на вашому плечі під білим цвітом калини над вечірнім озером...",
        "Gena's temple rests peacefully against your shoulder beneath snowy kalyna blossoms over the darkening lake..."
      ),
      choices: () => [
        {
          label: L(
            "Ніжно поцілувати його русяве волосся й пообіцяти справжній спільний дім у Києві над Дніпром.",
            "Press a tender kiss to his sandy hair and promise him a real shared home in Kyiv above the Dnipro."
          ),
          next: "date_gena_kalyna_sunset_a",
          affection: { gena: 13 },
          noRivalry: true
        },
        {
          label: L(
            "Вкласти білу гілочку калинового цвіту в петлицю його піджака як знак чесного світу за річкою.",
            "Tuck a small sprig of white kalyna bloom into his lapel as proof that the world beyond the river kept its word."
          ),
          next: "date_gena_kalyna_sunset_b",
          affection: { gena: 10 },
          noRivalry: true
        },
        {
          label: L(
            "Стримано поплескати його по руці, підвестися збирати термос і нагадати про вечірню перевірку.",
            "Pat his arm briskly, rise to pack the thermos, and say childhood memories shouldn't delay evening roll call."
          ),
          next: "date_gena_kalyna_sunset_c",
          affection: { gena: -10 },
          resentment: { gena: 1 },
          noRivalry: true
        }
      ]
    },

    date_gena_kalyna_sunset_a: {
      bg: "kalyna_lake_sunset",
      music: "tender",
      stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«Коли одного дня впадуть і тутешні огорожі, Геннадію, ми повернемося до Києва у справжній дім над Дніпром — наш спільний дім, де на вас завжди чекатимуть.»",
            "'When the fences of this place fall one day too, Gena, we are returning to Kyiv together to a real home above the Dnipro—a shared home that belongs to us both.'"
          )
        },
        {
          text: L(
            "Петро схиляє голову й ніжно торкається губами м'якого піщано-русявого волосся юнака, щільніше огортаючи його плечі полою свого пальта.",
            "Petro bows his head and presses a lingering kiss into the young man's soft sandy hair, drawing the wool skirt of his coat closer around Gena's shoulders."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Тоді я вже вдома, Петре... просто тут на цьому рушнику, доки ви мене тримаєте.»",
            "'Then I'm already home, Petro... right here on this rushnyk, for as long as you're holding me.'"
          )
        },
        {
          text: L(
            "Дві білі пелюстки калини тихо опускаються Гені на волосся, поки весняні сутінки лагідно вкривають тихий берег озера.",
            "Two white kalyna petals drift softly onto Gena's hair like a quiet blessing as spring twilight folds gently over the lakeshore."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_kalyna_sunset_b: {
      bg: "kalyna_lake_sunset",
      music: "dnipro",
      stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«Візьміть із собою цю маленьку гілочку білого цвіту в петлицю, Геннадію — як живий доказ того, що світ за річкою справді дотримав слова.»",
            "'Carry this small cluster of white blossom in your buttonhole, Gennadiy—living proof that the world beyond the river truly kept its promise to you.'"
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Я засушу її між сторінками свого найголовнішого робочого зошита — поруч із формулами, яких навчився біля вас.»",
            "'I'll press it carefully between the pages of my best research notebook—right alongside everything I've learned working beside you.'"
          )
        },
        {
          text: L(
            "Удвох дбайливо склавши вишитий рушник, вони повертаються вздовж фіолетового берега в теплій, нічим не потривоженій злагоді.",
            "Folding the embroidered rushnyk neatly together, they walk back along the violet shoreline in warm, unhurried companionship."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_kalyna_sunset_c: {
      bg: "kalyna_lake_sunset",
      music: "noir",
      stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "«Минулого вже не виправиш, Геннадію — не варто роз'ятрювати старі спогади на ніч, бо за пів години почнеться вечірня перевірка.»",
            "'The past cannot be mended, Gennadiy—no good comes of stirring old childhood wounds at dusk, and evening roll call starts in half an hour.'"
          )
        },
        {
          text: L(
            "Раптово втративши тепло Петрового плеча в прохолодному вітрі з води, Гена рвучко випростується й струшує з рукава білу пелюстку калини.",
            "Left abruptly without the warmth of Petro's shoulder in the cool lake breeze, Gena sits bolt upright and brushes a fallen kalyna petal roughly off his sleeve."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Звісно, Петре Миколайовичу. Перепрошую за зайву відвертість — ходімо на перевірку.»",
            "'Of course, Dr. Bolbochan. Pardon the unnecessary confessions—let's get back for roll call.'"
          )
        }
      ],
      next: "week_end_step"
    }
  });
})();
