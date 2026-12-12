// INTERCONNECTED ENSEMBLE WEAVING MODULE B:
// MARTA (CH 1-6), KLAVA (CH 1-6), PROF. OSTAP & CHUMAK (CH 1-6),
// 3 GRAND SEASONAL FESTIVALS & 4 CATACOMBS EPISODES (BILINGUAL UK / EN)
(function () {
  "use strict";

  if (typeof window.weaveScene !== "function" || typeof window.spliceBeatsBeforeEnd !== "function") {
    return;
  }

  // =========================================================================
  // 1. MARTA LINDEMANN ("FRAU BLITZ") — CHAPTERS 1..6
  // =========================================================================

  // marta_ch_1: Bald clerk Bubnov scurries in terrified that Marta's cyclotron
  // magnetized his abacus wires & dill-pickle lid, while Klava demands her
  // stolen boiler pressure gauge back!
  window.weaveScene("marta_ch_1", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "bubnov",
          stage: {
            left: { char: "bubnov", mood: L("Намагнічена паніка!", "Magnetized Panic!"), emote: "🥒" },
            center: { char: "marta", mood: L("Тріумф під окулярами!", "Goggle-Eyed Triumph!"), emote: "⚡" },
            right: null
          },
          text: L(
            "Знизу по гвинтових сходах хорів раптом вилітає захеканий лисий рахівник Семен «Балаганов» Бубнов, обома руками віддираючи свою дерев'яну рахівницю від залізної пряжки ременя: «Рятуйте, Петре Миколайовичу! Її фіолетова блискавка намагнітила спиці моєї рахівниці — копійки самі стрибають до рублів, а бляшана кришка на трилітровій банці кропових огірків приварилася намертво!»",
            "Up the spiral choir stairs scrambles breathless bald clerk Semyon 'Balaganov' Bubnov, wrestling desperately to pry his wooden abacus off his own iron belt buckle: \"Save us, Petro Mykolaiovych! Her violet lightning just magnetized my abacus rods—the kopek beads are leaping onto the ruble wire by themselves, and the tin lid on my three-liter jar of dill pickles welded itself shut!\""
          )
        },
        {
          speaker: "klava",
          stage: {
            left: { char: "bubnov", mood: L("Трясе банкою огірків", "Shaking Pickle Jar"), emote: "😱" },
            center: { char: "marta", mood: L("Невинний блиск лінз", "Innocent Goggle Gleam"), emote: "😗" },
            right: { char: "klava", mood: L("Руки в боки!", "Hands on Hips!"), emote: "🔧" }
          },
          text: L(
            "Слідом із нижньої галереї лунає владний одеський голос Клави Зайцевої, яка грізно стукає розвідним ключем по поруччю: «А заразом, маленька срібноволоса розбійнице, негайно поверни латунний манометр із другого парового котла! Я на дві хвилини відвернулася до самовара, а в котельні вже свистить дірка замість шкали!»",
            "Right behind him from the lower iron gallery rings the commanding Odesa alto of Klava Zaitseva, rapping a pipe wrench sharply against the railing: \"And while we're taking inventory, you little silver-haired Menace, hand back the brass pressure gauge off Steam Boiler Number Two! I turned my back on my samovar for two minutes and found a whistling pipe stub where my dial used to sit!\""
          )
        },
        {
          speaker: "marta",
          stage: {
            left: { char: "bubnov", mood: L("Ховає рахівницю за спину", "Hiding Abacus Behind Back"), emote: "🧮" },
            center: { char: "marta", mood: L("Величний помах паяльника!", "Imperious Soldering-Wand Wave!"), emote: "⚡" },
            right: { char: "klava", mood: L("Скептична брова", "Skeptical Eyebrow"), emote: "🤨" }
          },
          text: L(
            "Марта поправляє латунні зварювальні окуляри на срібно-білому каре й гордо змахує паяльником, мов маршальським жезлом: «Жодної крадіжки, фрау інтендантко — лише тимчасова реквізиція в ім'я нелінійної електродинаміки! А ваші солоні огірки, громадянине Бубнов, тепер освячені чотирма кіловольтами чистого прогресу!»",
            "Marta nudges her brass welding goggles higher on her silver-white bob and waves her soldering wand like an imperial scepter: \"Not theft, Frau Quartermaster—merely emergency requisition in the service of nonlinear electrodynamics! And your brined gherkins, Citizen Bubnov, have just been consecrated by four kilovolts of pure scientific progress!\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: null,
            center: { char: "marta", mood: L("Задоволене пирхання", "Smug Snicker"), emote: "🔮" },
            right: null
          },
          text: L(
            "Швидким дотиком заземлювальної шини я розмагнічую Семенову банку з огірками й заспокійливо киваю Клаві, обіцяючи повернути її котельний манометр до вечірньої зміни, — після чого обоє буркотливо спускаються сходами, залишаючи нас на хорах.",
            "With one brisk tap of a copper grounding strap I demagnetize Semyon's pickle lid and offer Klava a reassuring nod promising her boiler gauge back before evening shift—sending both of them grumbling back down the spiral steps and leaving the choir loft to us."
          )
        }
      ],
      3
    )
  );

  // marta_ch_2: Aspirant Gena challenges Marta's eigenvalue notation at the
  // choir-loft chalkboard and gets flamboyantly roasted while Prof. Lev Berger
  // nods approvingly at Marta's Prague horological math!
  window.weaveScene("marta_ch_2", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "gena",
          stage: {
            left: { char: "gena", mood: L("Самовпевнений наступ!", "Brash Academic Ambush!"), emote: "✏️" },
            center: { char: "marta", mood: L("Різкий поворот голови", "Sharp Head-Snap"), emote: "💢" },
            right: { char: "lev", mood: L("Тиха нічна прогулянка", "Quiet Midnight Stroll"), emote: "🕯️" }
          },
          text: L(
            "Раптом на верхній сходинці хорів рипить мостина: русявий аспірант Гена П'ятаков підіймається з крейдою в пальцях, а за ним неквапно крокує сивий професор Лев Соломонович Бергер. Гена одразу тицяє в Мартину грифельну дошку: «Ага! Я так і знав! Ліндеманн, у твоєму третьому рядку власних значень пропущено нормувальний множник Больцмана — уся матриця розсипається!»",
            "Suddenly a floorboard creaks at the top of the choir stair: sandy-blonde Aspirant Gena Pyatakov marches up twirling a stub of chalk, followed at an unhurried pace by sixty-two-year-old Prof. Lev Solomonovych Berger. Gena points triumphantly at Marta's slate board: \"Aha! Just as I suspected! Lindemann, row three of your eigenvalue expansion drops Boltzmann's normalization factor—your whole coupled matrix collapses!\""
          )
        },
        {
          speaker: "marta",
          stage: {
            left: { char: "gena", mood: L("Ошелешене моргання", "Blinking Under Fire"), emote: "😳" },
            center: { char: "marta", mood: L("Блискавична празька відсіч!", "Flamboyant Prague Roast!"), emote: "⚡" },
            right: { char: "lev", mood: L("Ледь помітна усмішка", "Faint Knowing Smile"), emote: "🧐" }
          },
          text: L(
            "За одну секунду тиха празька дівчина зникає — Марта схоплюється на рівні, стріпує срібно-білим каре й трьома віртуозними ударами крейди обводить Генин палець: «О небо, приберіть першокурсника від моєї дошки! Це не розподіл ідеального газу, юначе, а циклічне передаточне відношення анкерного спуску тринадцять до сімнадцяти! Ти щойно проінтегрував маятник задом наперед і отримав вічний двигун із мокрої крейди!»",
            "In half a heartbeat the quiet Prague exile vanishes—Marta springs upright, tosses her silver-white bob, and circles Gena's pointing finger with three razor-sharp chalk strokes: \"Good heavens, remove the first-year toddler from my slate! That isn't an ideal-gas partition, boychik—it is a cyclic thirteen-to-seventeen anchor-escapement gear ratio! You just integrated a coupled pendulum backward and invented a perpetual-motion machine out of damp chalk!\""
          )
        },
        {
          speaker: "lev",
          stage: {
            left: { char: "gena", mood: L("Вуха палають буряком!", "Ears Flaring Beet-Red!"), emote: "🍅" },
            center: { char: "marta", mood: L("Шанобливий уклін метру", "Respectful Nod to Master"), emote: "✨" },
            right: { char: "lev", mood: L("Тепле схвалення метра", "Warm Paternal Approval"), emote: "👏" }
          },
          text: L(
            "Професор Лев Бергер підходить до дошки, поправляє окуляри й із глибокою, майже батьківською повагою киває Марті: «Бездоганно, панно Марто. Звести нелінійне загасання фази до цілочисельної празької годинникарської механіки — це почерк справжнього майстра. Запишіть цей прийом, Геннадію, замість сперечатися з арифметикою Гюйгенса».",
            "Prof. Lev Berger steps close to the slate, adjusts his spectacles, and inclines his grey head toward Marta with warm, paternal admiration: \"Impeccable, Fräulein Marta. Reducing nonlinear phase damping to integer Prague horological gear-train mechanics is the touch of a true master. Copy that substitution into your notebook, Gennady, instead of picking quarrels with Huygens arithmetic.\""
          )
        },
        {
          speaker: "gena",
          stage: {
            left: { char: "gena", mood: L("Бурмоче виправдання", "Muttering About Chalk"), emote: "😤" },
            center: { char: "marta", mood: L("Схрещені на грудях руки", "Arms Crossed Victoriously"), emote: "😏" },
            right: { char: "lev", mood: L("Веде учня пити чай", "Guiding Pupil Downstairs"), emote: "🍵" }
          },
          text: L(
            "«Т-та тут просто освітлення синє під кутом падає, от індекс і злився!» — буряково бурмоче Гена, хапливо переписуючи Мартин дріб у блокнот, доки Лев Соломонович лагідно бере його за лікоть і веде сходами вниз до вечірнього самовара.",
            "\"Th-the cyan reactor lighting hit the chalkboard at a misleading angle, that's why the subscript blurred!\" Gena mutters crimson-eared, furiously copying Marta's fraction into his pad as Lev Solomonovych steers him gently by the elbow back down the stairs toward late tea."
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: null,
            center: { char: "marta", mood: L("Тиха довіра в напівтемряві", "Quiet Trust in Half-Dark"), emote: "🌙" },
            right: null
          },
          text: L(
            "Коли кроки старого метра й засоромленого аспіранта стихають унизу в наві, Марта повільно опускається назад на кам'яну балюстраду поруч зі мною і знову стає зовсім тихою.",
            "Once the footsteps of the revered elder physicist and the chastened grad student fade down the nave below, Marta sinks quietly back onto the stone balustrade beside me, her theatrical armor dropping away once more."
          )
        }
      ],
      3
    )
  );

  // marta_ch_3: Dr. Rajesh climbs up to the choir loft carrying warm spiced milk
  // to rescue sleep-deprived Marta from an acorn-espresso crash, bonding over
  // cosmic-ray cloud chambers!
  window.weaveScene("marta_ch_3", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "rajesh",
          stage: {
            left: { char: "rajesh", mood: L("Рятівне пряне молоко", "Warm Spiced-Milk Rescue"), emote: "🥛" },
            center: { char: "marta", mood: L("Тремтячі пальці на вентилі!", "Jittery Caffeine Tremor!"), emote: "☕" },
            right: null
          },
          text: L(
            "Перш ніж я встигаю схопитися за вентиль, з бічних сходів хорів легким кроком спускається двометровий доктор Раджеш Чаттерджі — круглі окуляри лагідно полискують у парі, а в руках він несе термос із гарячим пряним молоком: «Панно Марто, я ще з верхнього ярусу почув, як цокотять ваші зуби після третьої порції жолудевого еспресо! Випийте хоч три ковтки теплого молока з мускатним горіхом і кардамоном, інакше серце обжене власний циклотрон!»",
            "Before I can grab the relief petcock, six-foot-three Dr. Rajesh Chatterjee steps lightly down from the choir-loft landing—round spectacles glinting gently through the vapor as he holds out a brass flask of steaming spiced milk: \"Fräulein Marta, I could hear your pulse rattling all the way from the upper cosmic-ray platform after three shots of acorn espresso! Drink three swallows of warm milk steeped with nutmeg and green cardamom before you outrun your own cyclotron!\""
          )
        },
        {
          speaker: "marta",
          stage: {
            left: { char: "rajesh", mood: L("Лагідна калькуттська усмішка", "Beaming Calcutta Warmth"), emote: "☀️" },
            center: { char: "marta", mood: L("П'є обома руками!", "Sipping With Both Hands!"), emote: "😳" },
            right: null
          },
          text: L(
            "Марта хапає теплий кухоль обома забрудненими сажею долонями, робить жадібний ковток і вражено кліпає з-під латунних окулярів: «Ох, майн Ґотт... пряне молоко вмить приборкало тремор у пальцях! Докторе Раджешу, ваша калькуттська термодинаміка щойно врятувала мою нервову систему — майже як ваша вчорашня порада щодо перенасиченої пари в камері Вільсона!»",
            "Marta seizes the warm tin cup in both soot-smudged hands, takes a grateful gulp, and blinks wide-eyed behind her brass goggles: \"Oh, mein Gott... warm cardamom milk damped my finger tremor in four seconds flat! Dr. Rajesh, your Calcutta thermodynamics just rescued my nervous system—almost as brilliantly as your cloud-chamber supersaturation trick yesterday!\""
          )
        },
        {
          speaker: "rajesh",
          stage: {
            left: { char: "rajesh", mood: L("Захват від космічних променів", "Cosmic-Ray Kinship"), emote: "✨" },
            center: { char: "marta", mood: L("Осяяння фізика!", "Sudden Physics Epiphany!"), emote: "💡" },
            right: null
          },
          text: L(
            "Раджеш радісно сяє усмішкою, поправляючи круглі окуляри: «Адже переохолоджена спиртова пара в камері Вільсона ловить слід космічного мезона за тим самим законом адіабатичного розширення, панно Марто: дай тиску м'який холодний контур — і замість вибуху отримаєш чисту росу!»",
            "Rajesh beams like July sunshine behind his round spectacles: \"Because supersaturated vapor inside a cosmic-ray Wilson cloud chamber obeys the exact same adiabatic expansion law, Fräulein Marta: give nine atmospheres a gentle snow-cooled condenser path, and instead of an explosion you harvest pure velvet dew!\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: null,
            center: { char: "marta", mood: L("Слухає кроки на галереї!", "Ears Perking at Footsteps!"), emote: "😨" },
            right: null
          },
          text: L(
            "«Ви щойно підказали нам схему порятунку всієї зали, Раджеше!» — вдячно киваю я, коли тактовний фізик забирає порожній термос і відступає до східного нефа буквально за мить до того, як угорі лунає залізний цокіт підборів.",
            "\"You just handed us our emergency decompression schematic, Rajesh!\" I nod gratefully as our tall colleague tucks his thermos away and glides off toward the east nave—literally two heartbeats before crisp leather heels ring out overhead."
          )
        }
      ],
      7
    )
  );

  // marta_ch_4: Sofiya and Nino arrive with warm pastries after Marta blows
  // the east-wing fuses (+ callback if st.flags.clash2Done).
  window.weaveScene("marta_ch_4", (base, st, L) => {
    const truceLine = st.flags && st.flags.clash2Done
      ? L(
          "«Після нашої пам'ятної суперечки про науку й обережність ми з тобою домовилися, Марто: ти не палиш себе до попелу на нічних змінах, а я завжди тримаю для тебе гарячу випічку!» — лагідно всміхається Софія, розгортаючи лляну серветку з пухкими сирними пиріжками.",
          "\"Ever since our grand debate over daring science versus human care, we made a pact, Marta: you stop burning yourself to ash on midnight shifts, and I keep warm pastries waiting for you!\" Sofiya smiles fondly, unfolding a linen napkin piled with tender cheese rolls."
        )
      : L(
          "«Ми в радіохімічному крилі одразу здогадалися, чий портативний детектор привидів поклав запобіжники, Марто, тож захопили тобі гарячих сирних пиріжків, щоб ти не полювала на абата натщесерце!» — лагідно всміхається Софія, розгортаючи лляну серветку.",
          "\"Down in the radiochemistry wing we guessed immediately whose portable ghost-detector popped the fuses, Marta, so we brought hot cheese pastries to make sure you weren't hunting abbots on an empty stomach!\" Sofiya smiles warmly, unfolding a fragrant linen napkin."
        );

    return window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "nino",
          stage: {
            left: { char: "sofiya", mood: L("Теплий ліхтар і пиріжки", "Lantern & Warm Pastries"), emote: "🥐" },
            center: { char: "marta", mood: L("Спіймана на гарячому!", "Caught With Ectoplasm Coil!"), emote: "😳" },
            right: { char: "nino", mood: L("Кахетинський темперамент!", "Kakhetian Gusto!"), emote: "🔥" }
          },
          text: L(
            "З боку кухонного переходу раптом зринає теплий вогник ліхтаря — двадцятидворічна Ніно Кіпіані та Софія Вишневська спускаються в підвал із паруючим кошиком. Ніно обурено впирає кулачки в боки, хоча очі в неї сміються: «Ось ви де, мисливці за потойбічною ковбасою! Марто, твій вмикач котушки Гельмгольца щойно вибив пробки у всьому східному крилі — ледь мої сушильні печі з хачапурі не охололи!»",
            "Down the back kitchen stair bobs a warm lantern glow as twenty-two-year-old Nino Kipiani and Dr. Sofiya Vyshnevska descend carrying a steaming wicker basket. Pint-sized Nino plants both fists on her hips with laughing dark eyes: \"There you are, phantom-sausage hunters! Marta, priming your Helmholtz coil upstairs just blew the fuses across the entire east wing—my isotope drying ovens nearly cooled down mid-khachapuri!\""
          )
        },
        {
          speaker: "sofiya",
          stage: {
            left: { char: "sofiya", mood: L("Турботлива сестринська ніжність", "Sisterly Care"), emote: "🌸" },
            center: { char: "marta", mood: L("Нюхає гарячу здобу!", "Sniffing Fresh Pastry!"), emote: "🤩" },
            right: { char: "nino", mood: L("Частує від душі", "Generous Hostess"), emote: "🧀" }
          },
          text: truceLine
        },
        {
          speaker: "marta",
          stage: {
            left: { char: "sofiya", mood: L("Поправляє Марті комір", "Straightening Marta's Collar"), emote: "💗" },
            center: { char: "marta", mood: L("Набиті пиріжком щоки!", "Cheeks Stuffed With Pastry!"), emote: "🐿️" },
            right: { char: "nino", mood: L("Гордий кулінар", "Proud Kakhetian Baker"), emote: "✨" }
          },
          text: L(
            "Марта миттю відкушує пів пиріжка з розтопленим сиром і розчулено жмуриться за латунними окулярами: «Мммф! Клянуся рівняннями Максвелла, дівчата, заради цього тіста з кмином фрау Бліц готова особисто перемотати вам усі запобіжники срібним дротом!»",
            "Marta demolishes half a molten-cheese pastry in one bite, eyes crinkling behind her brass goggles: \"Mmmph! By Maxwell's equations, ladies, for crust flaky with toasted caraway like this, Frau Blitz will personally rewind every east-wing fuse with silver wire!\""
          )
        },
        {
          speaker: "nino",
          stage: {
            left: { char: "sofiya", mood: L("Наслухає кроки вгорі", "Alert to Upper Stairs"), emote: "👂" },
            center: { char: "marta", mood: L("Ховає другий пиріжок", "Pocketing Second Roll"), emote: "🥐" },
            right: { char: "nino", mood: L("Швидкий змовницький жест", "Quick Conspiratorial Wave"), emote: "🤫" }
          },
          text: L(
            "«Лови ще два в кишеню халата для Петра Миколайовича — і гасіть ліхтар!» — шепоче Ніно, чуйним вухом уловивши віддалений гуркіт кованих чобіт на верхньому марші. — «Ми з Софією відведемо чергового по кухонних сходах, а ви ховайтеся!»",
            "\"Tuck two more rolls into your coat pocket for Petro Mykolaiovych—and douse your lamp!\" Nino whispers sharply, her keen ear catching heavy jackboots clattering onto the upper landing. \"Sofiya and I will draw the orderly off toward the bakery stairs—duck out of sight!\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: null,
            center: { char: "marta", mood: L("Притискає пакунок до грудей", "Clutching Warm Napkin"), emote: "😨" },
            right: null
          },
          text: L(
            "Софія й Ніно безшумно зникають за цегляним поворотом до пекарні, залишаючи в повітрі теплий дух свіжого сиру й ромашки саме тієї миті, коли з головних сходів спалахують промені патрульних ліхтарів.",
            "Sofiya and Nino slip soundlessly up the back bakery passage, leaving the warm scent of baked cheese and chamomile hanging in the dark arch at the exact instant guard flashlights sweep down the main cellar stair."
          )
        }
      ],
      6
    );
  });

  // marta_ch_5: Darya accidentally lets slip that Major Valeria asked whether
  // Marta enjoyed Chapter Twelve of Les Soupirs du Marquis!
  window.weaveScene("marta_ch_5", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "darya",
          stage: {
            left: { char: "darya", mood: L("Весела простодушність!", "Cheerful Guard Slip!"), emote: "📋" },
            center: { char: "marta", mood: L("Ховає рожеву книжку!", "Hiding Pink Paperback!"), emote: "😳" },
            right: null
          },
          text: L(
            "Тут через балюстраду хорів перехиляється сержантка Дар'я Громова з вечірнім журналом обходу й добродушно підморгує: «Вечір добрий, науці! О, Марто, мало не забула — товаришка майор Воронова за вечерею в штабі так суворо поправляла русяві коси на чорному кітелі й між іншим спитала мене, чи сподобався тобі дванадцятий розділ роману „Зітхання маркіза“!»",
            "Just then Sergeant Darya Gromova leans cheerfully over the choir-loft balustrade holding the evening patrol clipboard and winks: \"Evening, science department! Oh, hey Marta, nearly forgot—at supper in headquarters Major Voronova smoothed her silver-blonde braids against her charcoal-black tunic and casually asked me whether you enjoyed Chapter Twelve of *Les Soupirs du Marquis* yet!\""
          )
        },
        {
          speaker: "darya",
          stage: {
            left: { char: "darya", mood: L("Щиро переказує інструкцію", "Relaying Strict Orders!"), emote: "😆" },
            center: { char: "marta", mood: L("Червона до кінчиків вух!!", "Scarlet to Her Ear-Tips!!"), emote: "🍅" },
            right: null
          },
          text: L(
            "«І ще наказала переказати, — безтурботно додає Дар'я, — щоб ти, цитую, „не загинала сторінку зі сценою поцілунку біля обсерваторського телескопа і повернула книжку в шухляду до п'ятниці, бо сама майор ще епілог не дочитала“!»",
            "\"Plus she ordered me to tell you,\" Darya adds brightly, \"and I quote: 'tell that silver-haired lightning gremlin not to dog-ear the observatory-telescope kiss page and to slip the paperback back into my drawer by Friday, because I haven't finished the epilogue myself!'\""
          )
        },
        {
          speaker: "marta",
          stage: {
            left: { char: "darya", mood: L("Регоче, спускаючись униз", "Trotting Down Chuckling"), emote: "🫡" },
            center: { char: "marta", mood: L("Панічна наукова оборона!", "Panicked Academic Denial!"), emote: "💢" },
            right: null
          },
          text: L(
            "«Щ-ЩО?! Тобто вона сама залишила шухляду незамкненою?!» — Марта спалахує яскравіше за власний катодний екран і замахується логарифмічною лінійкою вслід Дар'ї, що весело тупотить сходами вниз. — «Це наклеп, сержантко Громова! Мене в дванадцятому розділі цікавила виключно оптика рефрактора!»",
            "\"W-WHAT?! You mean she left the confiscation drawer unlocked on purpose?!\" Marta flares brighter than a neon rectifier tube, waving her slide rule after Darya's retreating boots. \"Slander, Sergeant Gromova! My interest in Chapter Twelve was strictly limited to refractor-lens focal optics!\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: null,
            center: { char: "marta", mood: L("Сердито продуває клеми", "Fiercely Prepping Electrodes"), emote: "⚡" },
            right: null
          },
          text: L(
            "Я з бездоганною київською стриманістю ховаю усмішку у вуса: «Радий знати, що кураторка держбезпеки та провідна дослідниця високих енергій підтримують такий плідний міжвідомчий семінар із французької белетристики».",
            "With impeccable Kyiv composure I tuck an amused smile beneath my mustache: \"Heartening to learn that State Security oversight and our high-energy physics chair maintain such a productive interdepartmental seminar in French literature.\""
          )
        }
      ],
      11
    )
  );

  // marta_ch_6: Berger, Gena (now genuinely respectful!), and Comrade Schrödinger
  // witness Marta & Petro's midnight aurora calibration (+ callback if st.phaseKeyInstalled).
  window.weaveScene("marta_ch_6", (base, st, L) => {
    const phaseKeyLine = st.phaseKeyInstalled
      ? L(
          "Лев Соломонович дивиться на зелене небо над куполом і тихо всміхається: «А оскільки ваш київський фазовий ключ уже встановлено в контур ядра, Петре Миколайовичу, разом із гармонічним кільцем панни Марти ви щойно перетворили смертоносний молот Москви на чисте північне сяйво».",
          "Prof. Lev Berger gazes up at the emerald curtains rippling above the cupola and smiles softly: \"And since your Kyiv Phase-Key is already seated inside the core matrix, Petro Mykolaiovych, locking it to Fräulein Marta's harmonic ring means you two have officially turned Moscow's hammer into harmless northern light.\""
        )
      : L(
          "Лев Соломонович дивиться на зелене небо над куполом і тихо всміхається: «Коли ви поєднаєте свій київський фазовий ключ із гармонічним кільцем панни Марти, Петре Миколайовичу, смертоносний заряд Москви розчиниться в іоносфері чистим північним сяйвом».",
          "Prof. Lev Berger gazes up at the emerald curtains rippling above the cupola and smiles softly: \"Once you lock your Kyiv Phase-Key to Fräulein Marta's harmonic ring, Petro Mykolaiovych, Moscow's warhead charge will dissolve across the upper ionosphere as pure northern light.\""
        );

    return window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "cat",
          stage: {
            left: { char: "cat", mood: L("Муркоче в шарфику під сяйвом", "Purring Under Aurora in Scarf"), emote: "🐾" },
            center: { char: "marta", mood: L("Дивиться на пухнастого гостя", "Delighted by Feline Inspector"), emote: "✨" },
            right: { char: "lev", mood: L("З теодолітом під пахвою", "Carrying Brass Theodolite"), emote: "🔭" }
          },
          text: L(
            "«Мур-р-р... няв!» — із засніженого люка дзвіниці першим поважно виходить пухнастий рудо-білий кіт Товариш Шредінгер у своєму крихітному вишитому шарфику, тручись теплою щокою об Мартин валянок, а слідом підіймаються професор Лев Бергер із кутовим теодолітом та русявий аспірант Гена з термосом чаю.",
            "\"Mrrrow... prrrt!\" Up through the frost-rimed belfry hatch pads fluffy ginger-and-white Comrade Schrödinger in his tiny embroidered scarf, rubbing a warm whisker against Marta's felt boot as Prof. Lev Berger climbs out behind him with a brass optical theodolite alongside sandy-blonde Aspirant Gena hauling a steaming tea thermos."
          )
        },
        {
          speaker: "gena",
          stage: {
            left: { char: "gena", mood: L("Щира наукова пошана", "Genuine Earned Respect"), emote: "📐" },
            center: { char: "marta", mood: L("Здивована Гениною чемністю", "Blinking at Polite Gena"), emote: "😮" },
            right: { char: "lev", mood: L("Гордість за обох учнів", "Proud of Both Young Minds"), emote: "🌟" }
          },
          text: L(
            "Цього разу від Гениної звичної задиристості немає й сліду — хлопець скидає рукавицю на вісімнадцятиградусному морозі, звіряє стрілку нашого магнітометра зі своїм журналом зенітних кутів і тихо видихає: «Збіг до четвертого знака після коми, Марто. Я три вечори намагався знайти дірку у твоєму інтегралі зв'язку з іоносферою — і знімаю шапку. Це справжня велика фізика».",
            "Tonight every trace of Gena's old graduate-student swagger is gone—pulling off one mitten in the minus-eighteen frost, he checks our fluxgate needle against his zenith ledger and exhales softly: \"Agreement to the fourth decimal place, Marta. I spent three nights hunting a flaw in your ionospheric coupling integral—and I take my cap off to you. That is real, first-rank physics.\""
          )
        },
        {
          speaker: "marta",
          stage: {
            left: { char: "gena", mood: L("Наливає гарячий чай", "Pouring Steaming Tea"), emote: "☕" },
            center: { char: "marta", mood: L("Розчулена похвала колеги", "Touched Colleague's Nod"), emote: "😊" },
            right: { char: "lev", mood: L("Споглядає смарагдове небо", "Watching Emerald Sky"), emote: "🌌" }
          },
          text: L(
            "Марта несподівано лагідно всміхається й плескає Гену по рукаву кожуха: «Ого! Якщо вже Геннадій П'ятаков не списав усе на вологу крейду, значить, наша небесна механіка справді бездоганна! Дякую за перевірку зеніту, колего».",
            "Marta blinks in surprise before offering Gena an uncommonly gentle smile and a comradely pat on his sheepskin sleeve: \"Whoa! When Gennady Pyatakov doesn't blame damp chalk once, our celestial mechanics truly are bulletproof! Thank you for verifying the zenith drift, colleague.\""
          )
        },
        {
          speaker: "lev",
          stage: {
            left: { char: "cat", mood: L("Застрибнув Леву на руки", "Tucked in Berger's Arms"), emote: "🐱" },
            center: { char: "marta", mood: L("Сяючі очі під зорями", "Starlit Pride"), emote: "✨" },
            right: { char: "lev", mood: L("Мудре благословення", "Wise Benediction"), emote: "🕯️" }
          },
          text: phaseKeyLine
        },
        {
          speaker: "bolbochan",
          stage: {
            left: null,
            center: { char: "marta", mood: L("Дивиться на Петра з трепетом", "Turning Back to Petro"), emote: "🌌" },
            right: null
          },
          text: L(
            "Взявши на руки муркотливого Товариша Шредінгера, делікатний Лев Соломонович легко торкає Гену за плече й веде його вниз по сходах дзвіниці, залишаючи нас із Мартою сам на сам під смарагдовим куполом неба.",
            "Scooping purring Comrade Schrödinger warmly into his coat crook, tactful Lev Solomonovych taps Gena's shoulder and guides the young aspirant quietly back down the belfry ladder—leaving Marta and me alone beneath the cathedral of green sky-fire."
          )
        }
      ],
      9
    );
  });

  // =========================================================================
  // 2. KLAVDIYA "KLAVA" ZAITSEVA — CHAPTERS 1..6
  // =========================================================================

  // klava_ch_1: Nino slips down the boiler stairs trading Kakhetian coriander
  // and grape spirit for Klava's Odesa black-pepper tins—revealing the
  // Odesa-Tbilisi underground pantry!
  window.weaveScene("klava_ch_1", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "nino",
          stage: {
            left: { char: "nino", mood: L("Контрабанда з Кахетії!", "Kakhetian Spice Courier!"), emote: "🌿" },
            center: { char: "klava", mood: L("Вітає молодшу спільницю", "Welcoming Junior Accomplice"), emote: "😏" },
            right: null
          },
          text: L(
            "По сьомій паровій трубі лунає короткий потрійний перестук — і крізь фальшиву цегляну заслінку прослизає мініатюрна двадцятидворічна Ніно Кіпіані, притискаючи до халата полотняний мішечок духмяного коріандру й пласку пляшечку прозорої виноградної чачі: «Вечір добрий, королево Одеси! Ой, і Петро Миколайович тут! Тим краще — у мене свіжий кахетинський коріандр і уцхо-сунелі з материної посилки за твою бляшанку чорного одеського перцю!»",
            "Three brisk taps chime along Steam Pipe Seven, and four-foot-eleven twenty-two-year-old Nino Kipiani slips deftly through the false brick chute hugging a linen pouch of crushed coriander seed and a flat flask of crystal-clear grape chacha: \"Good evening, Queen of Odesa! Oh—Petro Mykolaiovych is here too! Even better: fresh Kakhetian coriander and blue fenugreek straight from Mama's parcel in exchange for your pre-war Odesa black-peppercorn tin!\""
          )
        },
        {
          speaker: "klava",
          stage: {
            left: { char: "nino", mood: L("Оцінює перець на запах!", "Testing Peppercorn Aroma!"), emote: "✨" },
            center: { char: "klava", mood: L("Чорноморсько-кавказький пакт", "Black Sea-Caucasus Treaty"), emote: "🤝" },
            right: null
          },
          text: L(
            "Клава зі спритністю фокусниці виймає з-під оксамитової завіси синю жерстяну коробочку мадагаскарського перцю довоєнного одеського порту й міняється з Ніно: «Тримай, ластівко тбіліська! Завдяки нашій підпільній коморі Одеса — Тбілісі половина цього монастиря досі пам'ятає смак людської їжі, а не казенної брукви!»",
            "With a sleight-of-hand flourish from behind the burgundy curtain, Klava produces an embossed blue tin of pre-war Odesa-port Madagascar peppercorns and swaps cleanly with Nino: \"Catch, little Tbilisi swallow! Thanks to our Odesa–Tbilisi underground pantry treaty, half this monastery still remembers what human supper tastes like instead of boiled state turnip!\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "nino", mood: L("Підморгує Головному фізику", "Winking at Chief Physicist"), emote: "😉" },
            center: { char: "klava", mood: L("Ховає чачу за самовар", "Tucking Chacha Behind Samovar"), emote: "🍷" },
            right: null
          },
          text: L(
            "Я схвально вдихаю теплий пряний дух коріандру й свіжомеленого перцю: «Мушу визнати, пані: чорноморсько-кахетинська торговельна угода працює у сто разів надійніше за весь Держплан Радянського Союзу».",
            "Inhaling the intoxicating mingle of crushed coriander and Tellicherry pepper, I incline my head: \"I am bound to concede, ladies: the Black Sea–Kakhetian trade concordat operates a hundred times more reliably than the entire State Planning Committee.\""
          )
        },
        {
          speaker: "nino",
          stage: {
            left: null,
            center: { char: "klava", mood: L("Замикає цегляний засув", "Sliding Brick Latch Shut"), emote: "🕯️" },
            right: null
          },
          text: L(
            "«Заходьте завтра на гарячі коржі з травами, Петре Миколайовичу!» — весело шепоче Ніно, ховаючи перець у кишеню й пурхаючи назад за цегляну перегородку, після чого Клава надійно засуває заслінку.",
            "\"Come taste fresh herb flatbreads tomorrow evening, Petro Mykolaiovych!\" Nino whispers brightly, pocketing her pepper tin before darting back up the boiler steps—leaving Klava to slide the brick latch firmly home."
          )
        }
      ],
      9
    )
  );

  // klava_ch_2: Dr. Rajesh helps Klava solder a copper resonant filter on her
  // hidden shortwave behind Boiler #2 so BBC/VOA jazz cuts cleanly through
  // Moscow's jammers!
  window.weaveScene("klava_ch_2", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "rajesh",
          stage: {
            left: { char: "rajesh", mood: L("Тримає мідний фільтр-контур", "Presenting Copper LC Filter"), emote: "📻" },
            center: { char: "klava", mood: L("Сяючі смарагдові очі!", "Sparkling Emerald Eyes!"), emote: "✨" },
            right: null
          },
          text: L(
            "До оглядового люка під реактором раптом делікатно нахиляється високий доктор Раджеш Чаттерджі й простягає Клаві мініатюрну мідну котушку на порцеляновому каркасі: «Пані Клаво, я щойно доматав другий вузькосмуговий режекторний фільтр до того контуру, який ми з вами на світанку впаяли у ваш короткохвильовик за другим котлом! Перевірив розрахунок — тепер московські глушилки зрізає начисто!»",
            "At the edge of the crawlspace hatch, six-foot-three Dr. Rajesh Chatterjee crouches politely and hands Klava a gleaming hand-wound copper coil mounted on ceramic pins: \"Madame Klava, I just finished winding the companion resonant LC notch-filter matching the stage we soldered onto your hidden shortwave behind Boiler Number Two at dawn! I verified the impedance curve—Moscow's skywave jammers drop out cleanly!\""
          )
        },
        {
          speaker: "klava",
          stage: {
            left: { char: "rajesh", mood: L("Любов до нічного джазу", "Shared Love of Midnight Jazz"), emote: "🎶" },
            center: { char: "klava", mood: L("Захоплений поцілунок у повітря!", "Blowing Grateful Kiss!"), emote: "💚" },
            right: null
          },
          text: L(
            "Клава обережно приймає блискучу мідну спіраль, мов діамантову брошку з Дерибасівської: «Золоті ваші калькуттські руки, Раджеше! Сьогодні о шостій ранку крізь тріск глушилок так чисто прорізався кларнет Бенні Гудмена на хвилі Бі-Бі-Сі та Голосу Америки, що я ледь не пустилася в танець біля вугільної топки!»",
            "Klava cradles the precision copper coil like a diamond brooch from Deribasivska Street: \"Bless those golden Calcutta hands of yours, Rajesh! At six this morning Benny Goodman's clarinet sliced straight through the buzzer noise on BBC and Voice of America so clearly I nearly danced a Charleston beside the coal hopper!\""
          )
        },
        {
          speaker: "rajesh",
          stage: {
            left: { char: "rajesh", mood: L("Тепла солідарність вільних хвиль", "Free-Airwaves Solidarity"), emote: "☀️" },
            center: { char: "klava", mood: L("Ховає котушку у ватник", "Tucking Coil Inside Vest"), emote: "🔧" },
            right: null
          },
          text: L(
            "«Музика й істина мають однакову хвильову природу, друзі мої: жоден цензор ні в Делі, ні в Москві не збудує паркан заввишки з іоносферу», — лагідно всміхається Раджеш крізь круглі окуляри й передає мені свіжу паличку срібно-каніфольного припою.",
            "\"Good jazz and honest news share the same wave nature, my friends—no censor in Delhi or Moscow has yet built a fence tall enough to block the ionosphere,\" Rajesh murmurs warmly behind his round spectacles, passing me a fresh stick of silver-rosin solder."
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: null,
            center: { char: "klava", mood: L("Знову схиляється до Петра", "Leaning Close to Petro Again"), emote: "😉" },
            right: null
          },
          text: L(
            "«Із вашим резонансним фільтром у котельні й німецьким манометром під реактором ми сьогодні озброєні краще за Королівське товариство», — тихо дякую я Раджешу, коли той тактовно підводиться й рушає в глиб зали, залишаючи нас із Клавою в синьому напівмороці під підлогою.",
            "\"Between your resonant shortwave filter in the boiler room and captured Kriegsmarine brass under the core, we are outfitted finer than Cambridge today,\" I thank Raj quietly as he straightens his tall frame and strolls discreetly down the nave—leaving Klava and me close together in the cyan crawlspace."
          )
        }
      ],
      2
    )
  );

  // klava_ch_3: Nervous Semyon Bubnov comes down looking for missing radio-tube
  // vouchers—dropping a subtle 'Sova' clue about Sverdlovsk hospital bills while
  // Chumak backs Klava's cover ledger!
  window.weaveScene("klava_ch_3", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "bubnov",
          stage: {
            left: { char: "bubnov", mood: L("Тріскотить кісточками рахівниці!", "Rattling Abacus Frantically!"), emote: "🧮" },
            center: { char: "klava", mood: L("Втирає крейду з долонь", "Dusting Chalk Off Palms"), emote: "😮‍💨" },
            right: null
          },
          text: L(
            "Ледве чоботи ревізора Сидорова стихають на верхньому майданчику, як униз боком скочується блідий лисий Семен «Балаганов» Бубнов, нервово клацаючи дерев'яною рахівницею: «Клавочко, Петре Миколайовичу, хух — пронесло з міддю! Але в папки Сидорова випав ще корінець на три пентодні радіолампи, списані повз мою відомість!»",
            "Scarcely have Auditor Sidorov's galoshes faded up the upper steps when pale, bald Semyon 'Balaganov' Bubnov scurries sideways down into the vault, rattling his wooden abacus beads in a cold sweat: \"Klavochka, Petro Mykolaiovych—phew, we dodged the copper noose! Except a voucher stub for three missing pentode radio tubes just slipped out of Sidorov's sub-folder!\""
          )
        },
        {
          speaker: "bubnov",
          stage: {
            left: { char: "bubnov", mood: L("Конспіративний шепіт про «Сову»", "Hushed 'Sova' Ledger Clue"), emote: "🦉" },
            center: { char: "klava", mood: L("Миттєва зосередженість", "Instant Street-Sharp Focus"), emote: "👀" },
            right: null
          },
          text: L(
            "Семен озирається на сходи й понижує голос до шепоту: «І знаєте, що дивно, Петре Миколайовичу? У тому ж свердловському кур'єрському пакеті я краєм ока помітив позаштатні аптечні рахунки обласної свердловської лікарні — оплачені спецфондом за тим самим почерком і шифром „Сова“!»",
            "Semyon glances up the stairwell and drops his voice to a conspiratorial whisper: \"And here's the queerest part, Petro Mykolaiovych—tucked inside that exact same Sverdlovsk courier pouch I glimpsed off-ledger pharmacy invoices from Sverdlovsk Regional Hospital, settled out of special funds under that same cramped cipher: 'Sova'!\""
          )
        },
        {
          speaker: "taras",
          stage: {
            left: { char: "bubnov", mood: L("Полегшено зітхає", "Relieved Exhale"), emote: "😅" },
            center: { char: "klava", mood: L("Вдячна усмішка старшині", "Grateful Wink at Starshina"), emote: "😏" },
            right: { char: "taras", mood: L("Печатка батальйону напоготові", "Battalion Stamp Ready"), emote: "🎖️" }
          },
          text: L(
            "На порозі комори з'являється кремезний старшина Тарас Чумак і без зайвих слів прикладає трикутний штамп триста дванадцятого батальйону поверх Клавиної накладної: «Спокійно, бухгалтере. Усі три радіолампи офіційно пішли на ремонт гучномовця караульної вишки за моїм рапортом. Жодна московська ревізія до батальйонного зв'язку зуба не підточить».",
            "Broad-shouldered Starshina Taras Chumak steps smoothly onto the vault threshold and plants the triangular garrison stamp of the 312th Battalion squarely across Klava's duplicate voucher: \"Easy there, accountant. All three radio tubes were officially expended repairing the guard-tower loudspeaker on my requisition. Not a clerk in Sverdlovsk dares audit frontline perimeter comms.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "bubnov", mood: L("Ховає корінець у жилетку", "Tucking Stub Into Vest"), emote: "📋" },
            center: { char: "klava", mood: L("Ховає журнал під замок", "Locking Cover Ledger"), emote: "🗝️" },
            right: { char: "taras", mood: L("Надійний кивок", "Solid Frontline Nod"), emote: "🫡" }
          },
          text: L(
            "«Свердловські лікарняні рахунки під шифром „Сова“... Дякую за пильність, Семене, і за залізний тил, Тарасе Івановичу», — тихо карбую я нову зачіпку в пам'яті.",
            "\"Sverdlovsk hospital pharmacy bills signed under the 'Sova' cipher... Thank you for sharp eyes, Semyon, and for iron rear-guard cover, Taras Ivanovych,\" I murmur, filing the crucial clue cleanly in memory."
          )
        },
        {
          speaker: "taras",
          stage: {
            left: null,
            center: { char: "klava", mood: L("Наслухає засув верхніх дверей", "Listening for Upper Door Bolt"), emote: "🥂" },
            right: null
          },
          text: L(
            "«Гуляйте спокійно, панове підпільники, я замкну верхні залізні двері на засув!» — підморгує Чумак у вуса, виводячи заспокоєного Бубнова нагору.",
            "\"Celebrate in peace, underground syndicate—I'll drop the upper iron bar myself on the way out!\" Chumak chuckles into his mustache, escorting a visibly relieved Bubnov back up the stairs."
          )
        }
      ],
      2
    )
  );

  // klava_ch_4: Major Valeria descends to "inspect steam pressure" while Duke
  // Ellington spins behind a false coal chute—leading to razor-sharp
  // cat-and-mouse banter between Valeria and Klava (+ callback if st.flags.clash1Done)!
  window.weaveScene("klava_ch_4", (base, st, L) => {
    const samovarCallback = st.flags && st.flags.clash1Done
      ? L(
          "Валерія схрещує руки на вугільно-чорному кітелі НКВС, а сріблясто-русяві коси холодно блищать під лампою: «Ще під час нашої дискусії біля самовара ви доводили мені переваги одеської „ініціативи“, Зайцева, але якщо за цією вугільною заслінкою крутиться контрабандний саксофон, ваш самовар переїде на Північ!»",
          "Valeria folds her arms crisp across her charcoal-black NKVD uniform tunic, silver-blonde braids glinting under the cage bulb: \"Ever since our samovar debate over order versus Odesa 'initiative,' Zaitseva, you have pushed your luck—and if that is contraband saxophone spinning behind Coal Chute Seven, your samovar is transferring north!\""
        )
      : L(
          "Валерія схрещує руки на вугільно-чорному кітелі НКВС, а сріблясто-русяві коси холодно блищать під лампою: «Не випробовуйте моє терпіння, інтендантко Зайцева! Мені здається, чи за цією цегляною заслінкою щойно зітхнув саксофон Дюка Еллінгтона?!»",
          "Valeria folds her arms crisp across her charcoal-black NKVD uniform tunic, silver-blonde braids glinting under the cage bulb: \"Do not test my patience at two in the morning, Quartermaster Zaitseva! Did my ears deceive me, or did a Duke Ellington trumpet mute just sigh behind Coal Chute Seven?!\""
        );

    return window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "valeria",
          stage: {
            left: { char: "valeria", mood: L("Нічна перевірка тиску пари!", "2 AM Steam-Pressure Audit!"), emote: "💢" },
            center: { char: "klava", mood: L("Спирається на вугільний люк~", "Leaning Lazily on Coal Chute~"), emote: "😏" },
            right: null
          },
          text: L(
            "Раптом по залізних сходах котельні лунко цокають знайомі підбори — на нижній поміст спускається майор Валерія Воронова у бездоганному вугільно-чорному однострої НКВС: «Болбочан?! Зайцева?! Чому ви вдвох чатуєте біля другої топки о другій ночі? Я спустилася особисто перевірити падіння тиску пари у східному стояку!»",
            "Suddenly crisp leather heels ring down the iron boiler stair—and Major Valeria Voronova steps onto the lower grate in her immaculate charcoal-black NKVD uniform: \"Bolbochan?! Zaitseva?! What are the two of you doing behind Furnace Two at zero-two-fifteen?! I descended personally to inspect a steam-pressure drop in the east radiator riser!\""
          )
        },
        {
          speaker: "klava",
          stage: {
            left: { char: "valeria", mood: L("Підозріло принюхується й слухає", "Sharp Acoustic Suspicion"), emote: "🤨" },
            center: { char: "klava", mood: L("Кошеняча невинність", "Purring Feline Innocence"), emote: "🎶" },
            right: null
          },
          text: L(
            "За фальшивою цегляною стінкою останні три такти платівки Дюка Еллінгтона на рентгенівських ребрах м'яко завмирають під голкою, але Клава навіть бровою не веде: «Яка похвальна турбота про труби, громадянко майор! А те муркотіння за цеглою — суто кавітаційний свист конденсату в старих монастирських колінах, Петро Миколайович саме знімає частоту!»",
            "Behind the false brick bulkhead the final three muted brass bars of Duke Ellington's X-ray platter coast softly to silence under the needle, yet Klava doesn't blink an eyelash: \"Such tireless devotion to plumbing, Citizen Major! That syncopated purr behind the bricks was merely condensate cavitation in the old monastery elbows—Dr. Bolbochan came down to calculate the harmonic damping!\""
          )
        },
        {
          speaker: "valeria",
          stage: {
            left: { char: "valeria", mood: L("Холодний прищур кураторки", "Razor-Sharp Cat-and-Mouse"), emote: "⚡" },
            center: { char: "klava", mood: L("Граційно поправляє хустку", "Unflappable Odesa Poise"), emote: "💅" },
            right: null
          },
          text: samovarCallback
        },
        {
          speaker: "klava",
          stage: {
            left: { char: "valeria", mood: L("Ледь помітний рум'янець на вилицях", "Faint Flush on Cheekbones"), emote: "😳" },
            center: { char: "klava", mood: L("Лукавий контрудар!", "Velvet Counter-Parry!"), emote: "😉" },
            right: null
          },
          text: L(
            "Клава схиляє голову з найсолодшою одеською усмішкою: «Хіба ж я посміла б крутити американський свінг без куратора, товаришко майор? От коли завітаєте без протоколу на вишневий чай — самі переконаєтеся, як гарно співає чавун у ля-мінорі».",
            "Klava tilts her dark curls with velvet Odesa sweetness: \"Why, Citizen Major, would I ever spin Harlem swing without inviting oversight? Drop down off-protocol for sour-cherry tea sometime and judge for yourself how musically our cast-iron pipes hum in A-minor.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: null,
            center: { char: "klava", mood: L("Видихає й береться за навушники", "Exhaling & Reaching for Headset"), emote: "🎧" },
            right: null
          },
          text: L(
            "Я спокійно демонструю Валерії манометр із вирівняною стрілкою на чотирьох атмосферах; змірявши нас обох довгим поглядом і буркнувши мені «не застудіть горло на протязі, Болбочан», майор підіймається сходами й зачиняє за собою важкі двері котельні.",
            "Calmly tapping the boiler gauge to show four steady atmospheres on the dial, I offer a polite nod; after fixing us both with one long look and muttering \"don't catch a draft down here, Bolbochan,\" Valeria marches back up the iron steps and latches the upper boiler door shut."
          )
        }
      ],
      12
    );
  });

  // klava_ch_5: Sofiya and Prof. Ostap quietly thank Klava for smuggling
  // streptomycin and onion-skin samizdat carbon paper into the barracks!
  window.weaveScene("klava_ch_5", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "sofiya",
          stage: {
            left: { char: "sofiya", mood: L("Щира лікарська вдячність", "Deep Infirmary Gratitude"), emote: "🌸" },
            center: { char: "klava", mood: L("Зніяковіло тасує колоду", "Abashed Card-Shuffle"), emote: "😳" },
            right: { char: "ostap", mood: L("Теплий уклін біля порога", "Gentle Scholar's Bow"), emote: "📜" }
          },
          text: L(
            "Перш ніж Клава встигає роздати карти, у дверях за другим котлом тихо з'являються Софія Вишневська та професор Остап Коваленко. Софія підходить до бочки й тепло стискає Клавині зап'ястя: «Клаво, ми лише на хвилинку — сказати, що у молодого склодува з третьої палати спала гарячка. Ті дві ампули стрептоміцину, які ти провезла в мішку з крейдою зі Свердловська, буквально витягли хлопця з того світу».",
            "Before Klava can deal the opening hand, a gentle triple-tap brings Dr. Sofiya Vyshnevska and Prof. Ostap Kovalenko ducking briefly out of the Friday sleet. Sofiya steps to the barrel and squeezes Klava's wrists warmly: \"Only for a moment, Klava dear—just to tell you the young glassblower's fever finally broke in Ward Three. Those two vials of streptomycin you smuggled inside a sack of boiler chalk pulled that boy straight back from the brink.\""
          )
        },
        {
          speaker: "ostap",
          stage: {
            left: { char: "sofiya", mood: L("Лагідна усмішка", "Serene Warm Smile"), emote: "💗" },
            center: { char: "klava", mood: L("Відмахується від ніяковості", "Waving Off Praise"), emote: "💚" },
            right: { char: "ostap", mood: L("Кладе печене яблуко біля самовара", "Leaving Warm Baked Apple"), emote: "🍎" }
          },
          text: L(
            "Професор Остап кладе біля самовара два рум'яні печені яблука з медом і низько схиляє сиву голову: «А за сорок аркушів тонкого цигаркового копіювального паперу, захованих під подвійним дном білизняного кошика, прийміть уклін від усієї української поезії, пані Клаво. Сьогодні вночі ще два рукописи отримали друге життя».",
            "Prof. Ostap sets two honey-baked apples beside the samovar and bows his white head with old-world reverence: \"And for the forty sheets of lilac onion-skin carbon paper tucked beneath the false bottom of Tuesday's laundry basket, accept the gratitude of Ukrainian letters, Madame Klava. Two more vanished manuscripts breathed fresh ink tonight because of you.\""
          )
        },
        {
          speaker: "klava",
          stage: {
            left: { char: "sofiya", mood: L("Тихе розуміння", "Knowing Affection"), emote: "✨" },
            center: { char: "klava", mood: L("Ховає рум'янець за жартом~", "Masking Blush With Bravado~"), emote: "😉" },
            right: { char: "ostap", mood: L("Добрий усміх в окулярах", "Twinkling Spectacles"), emote: "🕯️" }
          },
          text: L(
            "Вушка грізної королеви чорного ринку помітно рожевіють, і вона поквапно перекладає атласну колоду з руки в руку: «Ой, та годі вам робити з чесної одеської контрабандистки святу великомученицю! Мені просто потрібні здорові склодуви для ламп і розумні люди для розмови — ідіть пийте липовий чай, поки я не програла нашому Професорові останні сірники!»",
            "The tips of the fearsome black-market queen's ears turn distinctly rosy as she riffles the satin deck twice to cover her emotion: \"Oh, stop trying to canonize an honest Odesa smuggler into a plaster saint, you two! I merely need healthy glassblowers for my radio tubes and literate company at supper—now off with you before you jinx my card sharking against our Chief Designer!\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: null,
            center: { char: "klava", mood: L("Знову азартний прищур!", "Reclaiming Cardsharp Grin!"), emote: "🃏" },
            right: null
          },
          text: L(
            "Коли Софія й Остап із тихою усмішкою зачиняють за собою потайні дверцята, я дивлюся на Клаву з тим особливим теплом, від якого вона ще завзятіше береться за карти.",
            "Once Sofiya and Ostap slip quietly back out into the corridor with fond goodnights, I look across the oak barrel at Klava with a quiet admiration that makes her slap the deck onto the felt twice as fiercely."
          )
        }
      ],
      13
    )
  );

  // klava_ch_6: Starshina Chumak and Prof. Berger confirm the Far East railway
  // junction routing for Petro's father Mykola Bolbochan!
  window.weaveScene("klava_ch_6", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "taras",
          stage: {
            left: { char: "taras", mood: L("Перевіряє залізничну схему", "Marking Rail Switchyard"), emote: "🚂" },
            center: { char: "klava", mood: L("Координує маршрут", "Coordinating Escape Line"), emote: "🗺️" },
            right: { char: "lev", mood: L("Звіряє графік ешелонів", "Verifying Train Timetable"), emote: "🕰️" }
          },
          text: L(
            "Біля розкладеної під латунними гайками схеми дев'ятнадцятого вузла стоять ще двоє надійних свідків нашої змови — старшина Тарас Чумак і професор Лев Соломонович Бергер. Тарас червоним олівцем обводить водонапірну вежу: «Сьогодні ввечері мої полтавські сержанти з пермського роз'їзду підтвердили телеграму, Петре Миколайовичу: далекосхідний ремонтний поїзд номер чотирнадцять із твоїм батьком Миколою Болбочаном іде точно за цим графіком, а у хвості конвою лише четверо сонних тиловиків».",
            "Bent over the weighted blueprint of Junction Nineteen beside us stand two trusted pillars of our circle—Starshina Taras Chumak and Prof. Lev Solomonovych Berger. Taras circles the water-tower spur in red pencil: \"Two hours ago my Poltava sergeants on the Perm troop-siding confirmed the Far East rail routing, Petro Mykolaiovych: Dalstroy Locomotive Repair Brigade Fourteen carrying your father Mykola Bolbochan rolls straight onto this curve, with only four drowsy rear-echelon guards in the caboose.\""
          )
        },
        {
          speaker: "lev",
          stage: {
            left: { char: "taras", mood: L("Упевнений фронтовий розрахунок", "Frontline Tactical Calm"), emote: "🎖️" },
            center: { char: "klava", mood: L("Повага до старого професора", "Warm Respect for Elder PI"), emote: "✨" },
            right: { char: "lev", mood: L("Точна балістика гальмування", "Exact Braking Calculation"), emote: "📐" }
          },
          text: L(
            "Лев Соломонович торкає кінчиком олівця профіль ухилу колії перед водокачкою: «Я перерахував гальмівний шлях важкого паровоза на березневому снігу при повному тендері. На підйомі перед стрілкою склад неминуче скине хід до шести кілометрів на годину на цілих сім хвилин — достатньо, щоб передати наказ про спецпереведення без жодного пострілу».",
            "Lev Solomonovych taps his pencil nib lightly against the track-gradient chart below the water crane: \"I recalculated the braking curve of a heavy tender locomotive on wet March snow. Climbing that three-percent grade into the switch, the engine must drop to six kilometers per hour for seven full minutes—ample window to execute a forged transfer warrant without firing a single shot.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "taras", mood: L("Міцна рука на плечі", "Firm Hand on Shoulder"), emote: "🤝" },
            center: { char: "klava", mood: L("Тиха гордість за друзів", "Quiet Pride in Their Crew"), emote: "💗" },
            right: { char: "lev", mood: L("Батьківське тепло в очах", "Fatherly Warmth"), emote: "🕯️" }
          },
          text: L(
            "«Фронтова розвідка триста дванадцятого батальйону, безпомильна фізика Лева Соломоновича і одеські морські мапи Клави... Ви даруєте моєму батькові дорогу з пекла, друзі», — тихо кажу я, відчуваючи, як стискається горло.",
            "\"312th Battalion rail reconnaissance, Lev Solomonovych's unerring mechanics, and Klava's Black Sea charts... Together you are building my father a bridge straight out of hell, my friends,\" I say quietly, a fierce warmth tightening my chest."
          )
        },
        {
          speaker: "lev",
          stage: {
            left: { char: "taras", mood: L("Збирається в нічний обхід", "Buttoning Greatcoat for Watch"), emote: "❄️" },
            center: { char: "klava", mood: L("Схиляється над картою моря", "Gazing Over Harbor Chart"), emote: "🗺️" },
            right: { char: "lev", mood: L("Лагідне прощання", "Gentle Goodnight"), emote: "🌟" }
          },
          text: L(
            "Бергер тепло тисне мою долоню обома руками: «У нашій книзі написано: хто рятує одну душу — рятує цілий світ, Петре. А тепер ми зі старшиною перевіримо зовнішній периметр, щоб вам із панною Клавою ніхто не заважав довершити морську частину маршруту».",
            "Prof. Berger clasps my hand warmly between both of his: \"Our ancient sages taught that whoever saves a single life saves an entire world, Petro. Now the Starshina and I shall walk the outer perimeter so nobody interrupts you and Madame Klava over the maritime leg.\""
          )
        },
        {
          speaker: "taras",
          stage: {
            left: null,
            center: { char: "klava", mood: L("Задумливий погляд на Одесу", "Quiet Gaze on Odesa Soundings"), emote: "💧" },
            right: null
          },
          text: L(
            "Коли важкі кроки Чумака й тиха хода старого професора тануть за цегляним переходом, у підвалі лишається тільки потріскування топки й шелест старої морської карти під Клавиними пальцями.",
            "As Chumak's steady boots and the elder physicist's quiet tread fade beyond the brick bulkhead, only the crackle of Furnace Two and the rustle of the salt-stained sea chart remain around Klava and me."
          )
        }
      ],
      10
    )
  );

  // =========================================================================
  // 3. PROF. OSTAP KOVALENKO & STARSHINA CHUMAK — CHAPTERS 1..6
  // =========================================================================

  // ostap_ch_1 (Slovo House): 22-year-old Nino quietly recalls how Georgia's
  // great theater director Sandro Akhmeteli—close friend of Kharkiv's martyred
  // Les Kurbas—was taken in 1937 too, uniting Ukrainian and Georgian memory
  // by the stove!
  window.weaveScene("ostap_ch_1", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "nino",
          stage: {
            left: { char: "taras", mood: L("Уважна повага", "Quiet Respect"), emote: "🕯️" },
            center: { char: "ostap", mood: L("Теплий погляд на гостю", "Moved Recognition"), emote: "📜" },
            right: { char: "nino", mood: L("Тиха грузинська скорбота", "Hushed Georgian Memory"), emote: "🥀" }
          },
          text: L(
            "Від напівпричинених дверей барака раптом озивається незвично тихий, приглушений голос двадцятидворічної Ніно Кіпіані — вона зайшла принести сушеної шипшини до чайника й завмерла, слухаючи ім'я Леся Курбаса: «Пробачте, професоре Остапе... Коли ви назвали Курбаса й тридцять сьомий рік, у мене аж серце стиснулося. У Тбілісі мій дядько грав у театрі Руставелі під орудою великого Сандро Ахметелі».",
            "From the half-open barracks doorway speaks the uncommonly hushed voice of twenty-two-year-old Nino Kipiani—having slipped in with dried rosehips for the stove kettle and frozen at the name of Les Kurbas: \"Forgive me, Professor Ostap... When you spoke of Kurbas and thirty-seven, my breath caught. Back in Tbilisi my uncle acted at the Rustaveli Theatre under Georgia's great director Sandro Akhmeteli.\""
          )
        },
        {
          speaker: "nino",
          stage: {
            left: { char: "taras", mood: L("Похмуро стискає люльку", "Grim Nod Over Pipe"), emote: "🔥" },
            center: { char: "ostap", mood: L("Братній біль у погляді", "Shared Brotherly Grief"), emote: "💧" },
            right: { char: "nino", mood: L("Нескорена пам'ять Тбілісі", "Unbowed Tbilisi Pride"), emote: "🕯️" }
          },
          text: L(
            "Ніно підходить до розжареної буржуйки, і відблиски вогню тремтять у її темних очах: «Сандро Ахметелі й ваш харківський Лесь Курбас називали один одного братами сцени, листувалися про вільний європейський театр без московської указки. І в тому самому кривавому тридцять сьомому році Берія катував і розстріляв Ахметелі в Тбілісі, а поетів Тіціана Табідзе й Паоло Яшвілі знищили так само, як ваших мешканців будинку „Слово“...»",
            "Nino steps into the ruby glow of the cast-iron stove, ember light trembling in her dark eyes: \"Sandro Akhmeteli and your Kharkiv master Les Kurbas called each other brothers of the stage, exchanging letters on free modernist theater unchained from Moscow's whip. And in that exact same bloody year of thirty-seven, Beria tortured and shot Akhmeteli in Tbilisi while crushing poets Titsian Tabidze and Paolo Iashvili just like your writers of the 'Slovo' House...\""
          )
        },
        {
          speaker: "ostap",
          stage: {
            left: { char: "darya", mood: L("Підсуває Ніно теплий кухоль", "Offering Nino Warm Mug"), emote: "🍵" },
            center: { char: "ostap", mood: L("Глибокий уклін Грузії", "Deep Bow to Georgia"), emote: "🎭" },
            right: { char: "nino", mood: L("Вдячно гріє долоні", "Warming Hands Gratefully"), emote: "💗" }
          },
          text: L(
            "Професор Остап підводиться біля грубки й низько вклоняється юній грузинці: «Я бачив виставу трупи Ахметелі на гастролях у тридцятому році, дитино моя, — сцена дихала гірським вітром Кавказу! Курбас тоді аплодував стоячи пів години. Одна імперська куля косила і Харків, і Тбілісі, бо боялася народів, які пам'ятають власну пісню».",
            "Prof. Ostap rises beside the glowing stovepipe and bows deeply to the young Kakhetian chemist: \"I witnessed Akhmeteli's troupe on tour in nineteen-thirty, my child—the stage breathed pure mountain wind off the Caucasus! Les Kurbas stood cheering for half an hour. One imperial executioner targeted Kharkiv and Tbilisi alike because tyrants dread nations that remember their own song.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "taras", mood: L("Схвальний кивок ветерана", "Veteran's Approving Nod"), emote: "🫡" },
            center: { char: "ostap", mood: L("Незламний вогонь духу", "Unbroken Spirit"), emote: "🔥" },
            right: { char: "darya", mood: L("Тиха солідарність", "Quiet Solidarity"), emote: "🕯️" }
          },
          text: L(
            "«Поки українське й грузинське слово гріються біля однієї печі, пані Ніно, ні Сандармох, ні підвали Тбілісі не перемогли», — тихо кажу я, коли Ніно висипає шипшину в казанок і з теплою вдячністю повертається до своєї зміни.",
            "\"So long as Ukrainian and Georgian memory warm their hands around the same stove, Nino, neither Sandarmokh nor Tbilisi's cellars won the last word,\" I say quietly as Nino pours her dried rosehips into the kettle and slips back toward night lab watch with a brave, shining nod."
          )
        }
      ],
      3
    )
  );

  // ostap_ch_2 (Chornosvytnyky on the Dnipro): Dnipro-born orphan Gena listens
  // silently by the doorway, his usual swagger gone as Chumak names villages
  // along Gena's own river, while Darya stands at quiet soldier's attention!
  window.weaveScene("ostap_ch_2", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "gena",
          stage: {
            left: { char: "taras", mood: L("Помічає юнака біля одвірка", "Spotting Boy in Doorway"), emote: "👀" },
            center: { char: "ostap", mood: L("Лагідне співчуття", "Gentle Compassion"), emote: "🕯️" },
            right: { char: "gena", mood: L("Бліда тиша без жодного гонору", "Pale Silence, Swagger Gone"), emote: "💧" }
          },
          text: L(
            "Біля темного одвірка раптом тихо шелестить папір: двадцятитрирічний русявий аспірант Гена П'ятаков, який прийшов був із вечірніми розрахунками, стоїть притулившись плечем до стіни — блідий, без крихти звичного гонору. Його пальці стискають зошит до білих кісточок: «Ви сказали... нижче Кременчука й Переяслава, товаришу старшино? Я ж виріс у сиротинці над самим тим берегом Дніпра... Хлопці з сусіднього двору, з якими ми рибу вудили, були двадцять п'ятого й двадцять шостого року народження...»",
            "By the shadowed doorframe paper rustles faintly: twenty-three-year-old sandy-blonde Aspirant Gena Pyatakov—who arrived minutes ago carrying evening calculations—stands frozen against the timber post, pale and stripped of every ounce of his usual bravado. His knuckles grip his notebook white: \"You said... along the bends between Kremenchuk and Pereiaslav, Starshina? I grew up in the state children's home right above that stretch of the Dnipro... The village boys who shared fishing lines with us were all born in twenty-five and twenty-six...\""
          )
        },
        {
          speaker: "darya",
          stage: {
            left: { char: "taras", mood: L("Батьківський біль ветерана", "Veteran's Paternal Ache"), emote: "🔥" },
            center: { char: "darya", mood: L("Мовчазна солдатська стрункість", "Silent Soldier's Attention"), emote: "🫡" },
            right: { char: "gena", mood: L("Опущені очі", "Eyes Lowered Quietly"), emote: "🕯️" }
          },
          text: L(
            "Сержантка Дар'я Громова, яка нечутно підійшла з коридору під час розповіді Чумака, мовчки знімає шапку-вушанку й виструнчується біля порога в суворій фронтовій пошані: «Під Сталінградом ми хоч гвинтівки й патрони мали... А кинути неозброєних сільських хлопчаків у крижану воду без форми — цього жоден чесний солдат їм довіку не простить, Тарасе Івановичу».",
            "Sergeant Darya Gromova, who paused silently outside the corridor latch mid-story, removes her fur garrison cap and stands at quiet Stalingrad soldier's attention beside the threshold: \"At Stalingrad at least they gave us rifles and winter coats... Driving unarmed village boys into freezing river current in homespun jackets is a sin no honest soldier will ever forgive those rear commissars, Taras Ivanovych.\""
          )
        },
        {
          speaker: "taras",
          stage: {
            left: { char: "taras", mood: L("Кличе хлопця до вогню", "Beckoning Boy to Stove"), emote: "🤝" },
            center: { char: "ostap", mood: L("Тихе тепло пам'яті", "Solemn Hearthside Warmth"), emote: "📜" },
            right: { char: "gena", mood: L("Ковтає клубок у горлі", "Swallowing Hard"), emote: "💧" }
          },
          text: L(
            "Старшина Чумак важко дивиться на занімілого сироту й лагідно простягає йому кухоль гарячого чаю з кришкою буржуйки: «Підійди погрій руки біля вогню, синку. Твої однолітки з дніпровських круч трималися за ті плоти, як козацькі леви, — тож живи й учися тут за двох, щоб їхня кров не пішла в пісок марно».",
            "Starshina Chumak looks steadily at the orphaned young physicist and reaches out a steaming tin mug of brick tea off the stove lid: \"Step inside and warm your hands by the iron, son. Your age-mates off those Dnipro bluffs clung to those rafts like Zaporozhian lions—so live and calculate twice as fiercely in this place, that their youth never sinks unnamed into silt.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "taras", mood: L("Сувора правда фронту", "Unflinching Frontline Truth"), emote: "🔥" },
            center: { char: "ostap", mood: L("Скорботна мудрість", "Somber Historical Witness"), emote: "🕯️" },
            right: null
          },
          text: L(
            "Гена мовчки приймає гарячий кухоль обома долонями, коротко й по-дорослому вклоняється старшині і тихо відступає в тінь біля Дар'ї, слухаючи кожне слово без жодного заперечення.",
            "Taking the hot tin mug in both hands without a single boastful syllable, Gena inclines his sandy-blonde head in quiet, grown-up gratitude before stepping silently aside beside Darya to listen."
          )
        }
      ],
      2
    )
  );

  // ostap_ch_3 (Kravchuk & UFTI): Prof. Lev Berger and Sofiya join Ostap around
  // the stove, recalling Academician Kravchuk's lectures in Kyiv and
  // Shubnikov's cryogenics lab in Kharkiv!
  window.weaveScene("ostap_ch_3", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "lev",
          stage: {
            left: { char: "lev", mood: L("Світлий спогад про Київ", "Luminous Kyiv Memory"), emote: "🕯️" },
            center: { char: "ostap", mood: L("Радий старому другові", "Welcoming Senior Scholar"), emote: "✨" },
            right: { char: "sofiya", mood: L("Несе глек липового чаю", "Carrying Linden-Tea Jug"), emote: "🍵" }
          },
          text: L(
            "Двері барака тихо прочиняються, і на вогник буржуйки заходять професор Лев Соломонович Бергер та Софія Вишневська з глиняним глеком гарячого липового настою. Почувши ім'я Михайла Кравчука, Лев Соломонович знімає окуляри й тепло усміхається: «Я мав честь сидіти поруч із Михайлом Пилиповичем на математичному з'їзді в Києві тридцять п'ятого року. Коли столичні кар'єристи намагалися викреслити з програми опальних молодих учених, Кравчук підвівся й українською мовою сказав: „У формули немає партійного квитка — у неї є лише совість і доказ“».",
            "The barracks door eases open, admitting sixty-two-year-old Prof. Lev Solomonovych Berger alongside Dr. Sofiya Vyshnevska carrying a stoneware jug of steaming linden tea. Catching Academician Kravchuk's name, Berger removes his spectacles with a gentle smile: \"I had the honor of sitting beside Mykhailo Pylypovych at the nineteen thirty-five Kyiv Mathematical Congress. When Moscow careerists tried striking blackballed young scholars off the program, Kravchuk stood up and declared in ringing Ukrainian: 'A theorem carries no Party card—only conscience and proof.'\""
          )
        },
        {
          speaker: "sofiya",
          stage: {
            left: { char: "lev", mood: L("Сумний і гордий кивок", "Somber & Proud Nod"), emote: "📜" },
            center: { char: "sofiya", mood: L("Пам'ять про харківський УФТІ", "Kharkiv UFTI Remembrance"), emote: "❄️" },
            right: { char: "ostap", mood: L("Слухає з глибокою пошаною", "Reverent Attention"), emote: "🕯️" }
          },
          text: L(
            "Софія розливає бурштиновий липовий чай по кухлях, і її лагідний голос тремтить від живого спогаду: «Так само дихала свободою кріогенна лабораторія Лева Шубнікова в нашому харківському УФТІ... До осені тридцять сьомого року до нас на Чайковську вулицю приїздили Ландау, Бор, Віскопф — ми першими у світі бачили надпровідність другого роду у рідкому гелії, поки чорні воронки не забрали Шубнікова, Розенкевича й Горського за одну ніч».",
            "Sofiya pours amber linden tea into our tin mugs, her serene voice quivering with living memory: \"That exact spirit breathed inside Lev Shubnikov's cryogenics laboratory at our Kharkiv UFTI institute... Until autumn thirty-seven, Landau, Bohr, and Weisskopf walked Tchaikovska Street with us—we watched Type-II liquid-helium superconductivity blossom before anywhere else on earth, right up to the night black vans took Shubnikov, Rozenkevych, and Horsky away.\""
          )
        },
        {
          speaker: "ostap",
          stage: {
            left: { char: "lev", mood: L("Гріє долоні об кухоль", "Warming Palms on Mug"), emote: "🍵" },
            center: { char: "ostap", mood: L("Нерозривна нитка шкіл", "Unbroken Scholarly Chain"), emote: "🔥" },
            right: { char: "sofiya", mood: L("Світла рішучість", "Quiet Unbroken Resolve"), emote: "🌸" }
          },
          text: L(
            "«Київська школа Кравчука, харківський УФТІ Шубнікова, наш будинок „Слово“ за два квартали від вашої лабораторії, Софіє... — тихо каже Остап. — Вони думали, що вирубали українську науку під корінь, а її насіння проросло навіть тут, серед уральського снігу».",
            "\"Kravchuk's Kyiv seminar, Shubnikov's Kharkiv UFTI laboratory, and our 'Slovo' Writers' House two tram stops down from your cryogenics hall, Sofiya...\" Ostap murmurs softly. \"They imagined they had felled Ukrainian intellect at the root, yet its seeds sprouted right through Ural stone.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "lev", mood: L("Підіймає кухоль за вчителів", "Raising Cup to Lost Masters"), emote: "✨" },
            center: { char: "marta", mood: L("Слухає затамувавши подих", "Rapt Young Prodigy"), emote: "😮" },
            right: { char: "sofiya", mood: L("Теплий погляд на Петра", "Warm Gaze on Petro"), emote: "💗" }
          },
          text: L(
            "Я мовчки підіймаю кухоль липового чаю, зустрічаючись поглядом із Левом Соломоновичем та Софією: «І жоден плагіатор на кшталт Крутова ніколи не привласнить ні графіків Шубнікова, ні поліномів Кравчука, доки ми живі».",
            "Raising my mug of linden tea silently toward Lev Solomonovych and Sofiya, I answer quietly: \"And no careerist plagiarist like Krutov will ever claim Shubnikov's curves or Kravchuk's polynomials while one of us draws breath.\""
          )
        },
        {
          speaker: "lev",
          stage: {
            left: { char: "ostap", mood: L("Іскорка гумору повертається", "Twinkling Eyes Returning"), emote: "😏" },
            center: { char: "marta", mood: L("Готова до гучної тиради!", "Winding Up Censor Rant!"), emote: "💢" },
            right: { char: "taras", mood: L("Посміхається у вуса", "Chuckling Into Whiskers"), emote: "😄" }
          },
          text: L(
            "Побажавши нам доброї ночі й залишивши глек гарячого липового чаю біля грубки, Бергер і Софія тихо повертаються до лабораторного корпусу, а Марта тим часом войовничо підхоплюється на скрині.",
            "Leaving the steaming stoneware jug beside the stove with a fond goodnight, Prof. Berger and Sofiya step quietly back toward the night dispensary—whereupon Marta springs dramatically upright atop her footlocker."
          )
        }
      ],
      7
    )
  );

  // ostap_ch_4 (1775 Zaporozhian exiles): Dr. Rajesh connects colonial erasure
  // in Bengal with Catherine II's destruction of the Zaporozhian Sich, pouring
  // hot masala chai into tin soldiers' mugs!
  window.weaveScene("ostap_ch_4", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "rajesh",
          stage: {
            left: { char: "taras", mood: L("Принюхується до пряного чаю", "Inhaling Spiced Tea Steam"), emote: "☕" },
            center: { char: "ostap", mood: L("Вітає гостя з Калькутти", "Welcoming Calcutta Scholar"), emote: "✨" },
            right: { char: "rajesh", mood: L("Мідний чайник масала-чаю", "Pouring Hot Masala Chai"), emote: "🫖" }
          },
          text: L(
            "У двері вартової кімнати делікатно стукає високий доктор Раджеш Чаттерджі — струсивши сніг із пальта, він підходить до буржуйки з паруючим мідним чайником пряного масала-чаю й розливає духмяний напій у солдатські бляшані кухлі: «Прошу до вогню, друзі! Я ненароком почув із порога уривок того казенного підручника й розповідь про козацьких полковників — у Калькутті ми читали достеменно таку саму імперську брехню у британських шкільних книжках!»",
            "A polite knock brings six-foot-three Dr. Rajesh Chatterjee ducking through the guardroom doorframe—shaking snow off his coat as he approaches the stove carrying a steaming copper kettle of spiced masala chai and pours fragrant amber streams into our tin soldiers' mugs: \"Warm yourselves, my friends! Crossing the threshold I caught that state textbook passage alongside your Zaporozhian chronicle—in Calcutta we grew up reading the exact same imperial slanders printed in British colonial schoolbooks!\""
          )
        },
        {
          speaker: "rajesh",
          stage: {
            left: { char: "taras", mood: L("Глибока фронтова повага", "Deep Soldierly Kinship"), emote: "🫡" },
            center: { char: "ostap", mood: L("Історик розуміє історика", "Scholar's Deep Resonance"), emote: "📜" },
            right: { char: "rajesh", mood: L("Паралель Бенгалії й Січі", "Bengal & Zaporozhian Parallel"), emote: "🕯️" }
          },
          text: L(
            "Круглі окуляри Раджеша серйозно зблискують у світлі жарин: «Той самий тисяча сімсот сімдесят п'ятий рік, коли імператриця Катерина Друга підступно зруйнувала вашу Запорозьку Січ і замурувала козацьку старшину по північних монастирях, у моїй рідній Бенгалії був часом, коли Ост-Індійська компанія грабувала ремісників і переписувала нашу тисячолітню культуру як „дикунів, нездатних до самоврядування“. Імперії змінюють мундири, але завжди однаково бояться вільних республік».",
            "Rajesh's round spectacles glint earnestly in the stove-grate embers: \"That very decade of seventeen seventy-five—when Empress Catherine II treacherously razed your Zaporozhian Sich and entombed exiled Cossack elders beneath northern monastery vaults—was the exact era East India Company governors plundered my native Bengal while rewriting our thousand-year scholarship as 'unruly tribes unfit to govern themselves.' Empires wear different uniforms, yet every one of them fears free self-ruling communities.\""
          )
        },
        {
          speaker: "taras",
          stage: {
            left: { char: "taras", mood: L("Смакує чай з імбиром!", "Savoring Ginger Fire!"), emote: "🔥" },
            center: { char: "darya", mood: L("Захоплено гріє долоні", "Delighted by Cardamom Mug"), emote: "🤩" },
            right: { char: "rajesh", mood: L("Тепла братерська усмішка", "Radiant Brotherly Smile"), emote: "☀️" }
          },
          text: L(
            "Старшина Чумак робить добрий ковток гарячого чаю з імбиром та перцем і схвально крякає: «Оце напій, докторе Раджеше — прогріває аж до козацьких кісток! Виходить, від Дніпра до вашого Гангу чесним людям одна наука: берегти власну пам'ять і не вірити чужим писарям!»",
            "Starshina Chumak takes a deep draught of peppery ginger-cardamom chai and exhales with booming approval: \"Now that is a garrison brew, Dr. Rajesh—warms a soldier straight down to his Cossack marrow! Turns out from the Dnipro to your Ganges honest folk share one order of battle: guard your own memory and never trust an imperial scribe!\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "taras", mood: L("Примружено дивиться на Петра", "Squinting Closely at Petro"), emote: "🧐" },
            center: { char: "ostap", mood: L("Вдячний уклін Раджешу", "Grateful Nod to Raj"), emote: "😊" },
            right: { char: "darya", mood: L("Раптом приглядається до вусів!", "Suddenly Studying Mustache!"), emote: "👀" }
          },
          text: L(
            "Подякувавши нам лагідним поклоном, Раджеш залишає повний чайник на плиті й рушає до вечірньої лабораторії, а в кімнаті на три секунди западає тепла, замислена тиша.",
            "Offering a warm bow, Rajesh leaves the full copper kettle simmering on the stove plate and heads off to his evening cosmic-ray readings—leaving three seconds of warm, reflective silence around the stove."
          )
        }
      ],
      5
    )
  );

  // ostap_ch_5 (Shevchenko inspection): Bubnov nervously warns the barracks
  // thirty seconds before Valeria's boots arrive, and Klava helps hide the
  // carbon sheets!
  window.weaveScene("ostap_ch_5", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "bubnov",
          stage: {
            left: { char: "bubnov", mood: L("Бліда паніка в умивальні!", "Sweating Thirty-Second Warning!"), emote: "😱" },
            center: { char: "ostap", mood: L("Завмер із аркушами", "Poised With Lilac Sheets"), emote: "📜" },
            right: { char: "klava", mood: L("Кошик із білизною напоготові!", "Laundry Basket at the Ready!"), emote: "🧺" }
          },
          text: L(
            "Раптом із бічних дверцят умивальні висувається спітніла лиса голова Семена «Балаганова» Бубнова — дерев'яна рахівниця тремтить у його руках, як осиковий лист: «Полундра, братці! Майор Воронова в чорному кітелі щойно звернула в коридор „Б“ із позаплановою перевіркою режиму — тридцять секунд до ваших дверей!»",
            "Suddenly through the side washroom door pokes the sweating bald dome of Semyon 'Balaganov' Bubnov, his wooden abacus trembling like an aspen leaf against his chest: \"Red alert, friends! Major Voronova in full charcoal-black uniform just turned down Corridor B on an unscheduled curfew sweep—thirty seconds till her boots hit your latch!\""
          )
        },
        {
          speaker: "klava",
          stage: {
            left: { char: "bubnov", mood: L("Стоїть на сторожі біля крана", "Keeping Watch by Wash-Tap"), emote: "👀" },
            center: { char: "ostap", mood: L("Передає пачку самвидаву", "Passing Main Samizdat Stack"), emote: "📕" },
            right: { char: "klava", mood: L("Блискавичне подвійне дно!", "Lightning False-Bottom Sweep!"), emote: "⚡" }
          },
          text: L(
            "Тієї ж секунди Клава Зайцева, яка саме несла повз комірчину плетений кошик прасованих простирадл, кулею влітає до грубки: «Давайте всю пачку сюди, Остапе Григоровичу! Під крохмальні наволочки в подвійне дно — живо! Семене, прикрий вентиляційну кватирку, щоб димом свічки в коридор не тягло!»",
            "That very instant Klava Zaitseva—passing the back pantry with a wicker basket of starched bedsheets—darts smoothly to the stove: \"Hand me the main packet, Ostap Hryhorovych! Straight under the ironed pillowcases into the false wicker bottom—quick! Semyon, pull the transom vent shut so candle smoke doesn't drift into the hall!\""
          )
        },
        {
          speaker: "sofiya",
          stage: {
            left: { char: "sofiya", mood: L("Ховає підбори чобота під лаву", "Sliding Hollow Boot Under Bench"), emote: "🌸" },
            center: { char: "ostap", mood: L("Один аркуш лишився в пальцях!", "One Sheet Left in Fingers!"), emote: "😳" },
            right: { char: "klava", mood: L("Накриває кошик рушником", "Smoothing Towel Over Basket"), emote: "🤫" }
          },
          text: L(
            "Софія блискавично загвинчує порожнистий каблук запасного чобота й засуває його під лаву, доки Клава ховає шість дорогоцінних аркушів Євгена Плужника та «Кобзаря» під гарячу білизну — у пальцях професора Остапа лишається тільки один останній непідписаний бузковий листок.",
            "Sofiya twists the hollow wooden boot heel shut in two seconds and slides it beneath the bench while Klava buries six precious sheets of Yevhen Pluzhnyk and uncensored *Kobzar* beneath warm linen—leaving only a single unsigned lilac carbon leaf gleaming between Prof. Ostap's fingers."
          )
        },
        {
          speaker: "bubnov",
          stage: {
            left: { char: "bubnov", mood: L("Шмигає за труби!", "Slipping Out Back Door!"), emote: "🏃" },
            center: { char: "taras", mood: L("Стає біля головного засува", "Taking Post by Front Latch"), emote: "🕯️" },
            right: { char: "klava", mood: L("Зникає з кошиком без звуку", "Vanishing Quietly With Basket"), emote: "😉" }
          },
          text: L(
            "«Тримайтеся, Петре Миколайовичу, вона вже біля порога!» — пищить Бубнов і разом із Клавою та врятованим кошиком безшумно вислизає через чорний хід пральні.",
            "\"Hold fast, Petro Mykolaiovych—her shadow's right outside the timber!\" squeaks Bubnov, slipping soundlessly out the back laundry passage right behind Klava and her rescued basket."
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "taras", mood: L("Залізна витримка біля дверей", "Bracing by the Door"), emote: "🫡" },
            center: { char: "ostap", mood: L("Глибокий вдих перед грозою", "Steadying Breath"), emote: "🔥" },
            right: { char: "sofiya", mood: L("Тримає кухоль шипшини", "Cradling Rosehip Mug"), emote: "💓" }
          },
          text: L(
            "Дверцята умивальні ледь устигають клацнути за їхніми спинами, коли в коридорі просто за дубовими дверима лунає різкий металевий удар.",
            "The washroom latch clicks shut behind their heels by half a second—just as heavy iron rings sharply against the outer corridor oak."
          )
        }
      ],
      16
    )
  );

  // ostap_ch_6 (Bridge to Sixtiers): Gena, Marta, Raj, and Sofiya vow beside
  // Ostap, Chumak, and Berger that the notebooks hidden behind these walls
  // will reach free young readers one day!
  window.weaveScene("ostap_ch_6", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "lev",
          stage: {
            left: { char: "lev", mood: L("Благословляє капсулу часу", "Blessing the Time-Capsule"), emote: "🕯️" },
            center: { char: "ostap", mood: L("Сяюча віра в майбутнє", "Radiant Faith in Posterity"), emote: "✨" },
            right: { char: "sofiya", mood: L("Кладе гілочку сухого чебрецю", "Tucking Dried Wild Thyme"), emote: "🌿" }
          },
          text: L(
            "Перш ніж старшина береться за різьбову пробку гільзи, до столу тихо підходять решта нашого наукового братства — професор Лев Бергер, Софія, Марта, доктор Раджеш і зосереджений Гена. Лев Соломонович кладе долоню на теплу латунь снаряда, а Софія опускає всередину суху гілочку степового чебрецю: «Нехай молоді фізики й поети шістдесятих років знають, Остапе Григоровичу: ми не просто виживали за дротом — ми зберегли для них чесну науку й чисте сумління».",
            "Before Starshina Chumak threads the brass nose-plug home, the rest of our scientific circle steps quietly around the scarred oak table—Prof. Lev Berger, Sofiya, Marta, Dr. Rajesh, and an earnest Gena. Lev Solomonovych rests his palm against the warm artillery brass while Sofiya slips a sprig of dried steppe thyme atop the cotton wadding: \"Let those young physicists and poets of the nineteen-sixties know, Ostap Hryhorovych, that we did more than survive behind wire—we kept honest science and clean conscience intact for their hands.\""
          )
        },
        {
          speaker: "gena",
          stage: {
            left: { char: "gena", mood: L("Тверда присяга молодого покоління", "Young Generation's Vow"), emote: "✊" },
            center: { char: "marta", mood: L("Незвично тиха урочистість", "Uncommonly Quiet Solemnity"), emote: "🌟" },
            right: { char: "rajesh", mood: L("Долоні біля серця", "Hand Over Heart"), emote: "☀️" }
          },
          text: L(
            "Русявий Гена П'ятаков і ровесниця-вундеркінд Марта стають пліч-о-пліч — наймолодші в кімнаті, кому самий вік судив дожити до тих шістдесятих. Гена говорить тихо й твердо: «Клянуся вам, професоре Остапе, Леве Соломоновичу, Петре Миколайовичу: ми з Мартою доживемо до того дня і власноруч передамо ці зошити в руки вільним студентам у Києві, Харкові й Празі».",
            "Sandy-blonde twenty-three-year-old Gena and twenty-two-year-old Marta stand shoulder to shoulder—the youngest scholars in the room, young enough to walk squarely into that promised decade. Gena speaks low and steady: \"I swear to you, Professor Ostap, Lev Solomonovych, Petro Mykolaiovych: Marta and I will live to see that morning, and with our own hands we will place these notebooks before free young readers in Kyiv, Kharkiv, and Prague.\""
          )
        },
        {
          speaker: "marta",
          stage: {
            left: { char: "gena", mood: L("Міцний товариський кивок", "Steadfast Comradely Nod"), emote: "📐" },
            center: { char: "marta", mood: L("Світла обітниця без маски", "Unmasked Prague Vow"), emote: "🕯️" },
            right: { char: "rajesh", mood: L("Сяюча підтримка", "Luminous Solidarity"), emote: "✨" }
          },
          text: L(
            "Марта знімає латунні окуляри з чола й торкається пальцями краю гільзи: «Жоден тиран не розрахує період напіврозпаду правди. Коли ці мури впадуть, кожне ім'я з ваших плівок звучатиме в університетських аудиторіях уголос».",
            "Marta lifts her brass goggles respectfully from her brow and touches her fingertips to the shell rim: \"No dictator can calculate the half-life of truth. When these prison walls crumble, every name on your microfilm will be spoken aloud inside sunlit lecture halls.\""
          )
        },
        {
          speaker: "rajesh",
          stage: {
            left: { char: "sofiya", mood: L("Блискучі від розчулення очі", "Shining Moved Eyes"), emote: "💗" },
            center: { char: "rajesh", mood: L("Поетичне благословення Тагора", "Tagore's Blessing of Dawn"), emote: "🌅" },
            right: { char: "lev", mood: L("Мудра згода метра", "Elder Master's Nod"), emote: "📜" }
          },
          text: L(
            "Доктор Раджеш тихо додає слова свого великого земляка Тагора: «„Там, де розум не знає страху і голова піднята високо“ — одного світанку наші діти читатимуть і Куліша, і Кравчука від Дніпра аж до Бенгальської затоки».",
            "Dr. Rajesh murmurs the immortal line of his countryman Rabindranath Tagore: \"'Where the mind is without fear and the head is held high'—one dawn soon, free youths from the Dnipro to the Bay of Bengal will read Kulish and Kravchuk in open daylight.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "ostap", mood: L("Готовий нести скарб у ніч", "Ready for Courtyard March"), emote: "🎞️" },
            center: { char: "taras", mood: L("Бере ключ для герметизації", "Gripping Wrench to Seal"), emote: "🎖️" },
            right: { char: "klava", mood: L("Останній шар чистого воску", "Brushing Golden Beeswax"), emote: "🕯️" }
          },
          text: L(
            "Скріпивши нашу спільну обітницю мовчазним потиском рук навколо столу, друзі розступаються, даючи старшині Чумаку герметично замкнути латунну капсулу перед виходом на зоряне подвір'я.",
            "Sealing our shared oath with a circle of silent handclasps around the table, our colleagues step respectfully back so Starshina Chumak can wrench the brass capsule airtight for the starlit courtyard."
          )
        }
      ],
      9
    )
  );

  // =========================================================================
  // 4. THREE GRAND SEASONAL FESTIVALS
  // =========================================================================

  // festival_ukr_christmas (5 beats spliced right before the cg_christmas carol beat!):
  // Another gentle knock brings Prof. Lev Berger, beaming Dr. Rajesh, Nino
  // (carrying toasted Kakhetian walnuts for the kutia!), humbled Gena, shy
  // Bubnov, and Comrade Schrödinger in his tiny embroidered scarf!
  window.weaveScene("festival_ukr_christmas", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "nino",
          stage: {
            left: { char: "lev", mood: L("Святкова теплота мудреця", "Festive Elder Warmth"), emote: "🕯️" },
            center: { char: "nino", mood: L("Несе смажені горіхи до куті!", "Bearing Toasted Kakhetian Walnuts!"), emote: "🌰" },
            right: { char: "cat", mood: L("Святковий вишитий шарфик!", "Festive Embroidered Scarf!"), emote: "🐾" }
          },
          text: L(
            "У двері барака лунає ще один обережний, майже сором'язливий стукіт — і на поріг у хмарі морозної пари заходять професор Лев Бергер, усміхнений доктор Раджеш, Ніно з глиняною мискою підсмажених кахетинських волоських горіхів, притихлий русявий Гена, зніяковілий Семен Бубнов із баночкою груш у меду та пухнастий кіт Товариш Шредінгер у своєму маленькому вишитому шарфику! «Софіє, Петре Миколайовичу, приймайте колядників! — сяє очима Ніно. — Я підсмажила материні кахетинські горіхи просто до вашої різдвяної куті!»",
            "One more gentle, almost shy knock sounds on the timber door—admitting Prof. Lev Berger, beaming Dr. Rajesh, Nino cradling a warm clay bowl of toasted Kakhetian walnuts, humbled sandy-blonde Gena, bashful Semyon Bubnov hugging a jar of spiced monastery pears, and fluffy ginger-and-white Comrade Schrödinger sporting his tiny embroidered scarf! \"Sofiya, Petro Mykolaiovych—make room for late carolers!\" Nino's dark eyes sparkle. \"I toasted Mama's Kakhetian walnuts specially to crown your Christmas *kutia*!\""
          )
        },
        {
          speaker: "rajesh",
          stage: {
            left: { char: "rajesh", mood: L("Шанобливий уклін дідухові", "Reverent Bow Before Didukh"), emote: "🙏" },
            center: { char: "ostap", mood: L("Розчулений господар покуті", "Deeply Moved Keeper of Hearth"), emote: "🌾" },
            right: { char: "nino", mood: L("Висипає горіхи в макітру", "Folding Walnuts Into Kutia"), emote: "✨" }
          },
          text: L(
            "Високий доктор Раджеш складає долоні біля грудей і з глибокою пошаною вклоняється золотому пшеничному дідухові під вишитим рушником: «Яка дивовижна спорідненість душ, професоре Остапе! У моїй рідній Бенгалії на зимове свято Набанна ми так само ставимо в покуті перший сніп нового зерна, дякуючи землі й предкам за життя посеред темряви».",
            "Six-foot-three Dr. Rajesh joins his palms over his heart and bows in quiet reverence before the golden wheat *didukh* beneath its embroidered rushnyk: \"What wondrous kinship across continents, Professor Ostap! During Bengal's winter *Nabanna* harvest feast, my mother's house likewise honors a braided sheaf of new grain—thanking earth and ancestors for sustaining life across the dark season.\""
          )
        },
        {
          speaker: "lev",
          stage: {
            left: { char: "lev", mood: L("Запалює свічку пам'яті", "Lighting Memorial Beeswax Taper"), emote: "🕯️" },
            center: { char: "sofiya", mood: L("Тиха молитва серця", "Silent Hearthside Prayer"), emote: "🌸" },
            right: { char: "bubnov", mood: L("Схилив лису голову в пошані", "Bowing Bald Head Quietly"), emote: "💧" }
          },
          text: L(
            "Професор Лев Соломонович Бергер бере тонку воскову свічку, запалює її від Остапового вогника й обережно ставить біля порожньої глиняної миски на краю столу: «Нехай цей маленький вогник зігріє пам'ять усіх наших рідних, яких розметала війна й неволя — від Полтави, Харкова й Мінська до Праги, Тбілісі, Одеси та далекої Калькутти».",
            "Sixty-two-year-old Prof. Lev Berger takes a slender golden beeswax taper, lights it from Ostap's flame, and sets it gently beside the empty memorial bowl at the end of the pine board: \"May this small flame warm the memory of every mother, father, and child torn from our tables tonight—from Poltava, Kharkiv, and Minsk to Prague, Tbilisi, Odesa, and distant Calcutta.\""
          )
        },
        {
          speaker: "gena",
          stage: {
            left: { char: "bubnov", mood: L("Підсуває Гені теплий колач", "Passing Gena Braided Kolach"), emote: "🥨" },
            center: { char: "gena", mood: L("Перше в житті родинне Різдво", "First Family Christmas Ever"), emote: "🥹" },
            right: { char: "cat", mood: L("Вмостився Гені на коліна", "Curled Warm on Gena's Knees"), emote: "🐱" }
          },
          text: L(
            "Стиснутий на лаві між добрим Бубновим і Левом Соломоновичем, сирота Гена раптом опускає погляд на Товариша Шредінгера, який тепло згорнувся клубком просто на його колінах, і ледь чутно шепоче: «Знаєте... за двадцять три роки в казенних інтернатах і гуртожитках я сьогодні вперше в житті сиджу за справжнім родинним різдвяним столом...»",
            "Squeezed onto the pine bench between gentle Bubnov and Lev Solomonovych, orphaned Gena looks down at Comrade Schrödinger curling warmly across his knees, swallows hard, and whispers so softly the candle flames barely stir: \"You know... in twenty-three years of state orphanages and dormitory cots, tonight is the first time in my entire life I have ever sat at a real family Christmas table...\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "valeria", mood: L("Лагідний погляд без суворості", "Softened Candlelit Gaze"), emote: "🍊" },
            center: { char: "sofiya", mood: L("Єдина велика родина", "One Unbroken Family"), emote: "💗" },
            right: { char: "ostap", mood: L("Бере першу ноту колядки", "Drawing Breath for Shchedryk"), emote: "🎶" }
          },
          text: L(
            "Я міцно кладу долоню Гені на плече, поки Софія й Бубнов подають ложки кожному вздовж тісного столу: цієї святої ночі всі тринадцятеро душ — і наш муркотливий монастирський кіт — стають однією нероздільною сім'єю й разом підхоплюють перші кришталеві такти «Щедрика».",
            "I rest a firm, brotherly hand on Gena's shoulder while Sofiya and Bubnov pass wooden spoons down the crowded board: tonight all thirteen living souls around this table—plus one purring monastery cat—are one indivisible family, lifting our voices together into the opening bell-notes of *Shchedryk*."
          )
        }
      ],
      2
    )
  );

  // festival_maslianytsia (4 beats): Nino proclaims Sofiya's buttered cheese
  // varenyky blood sisters to Kakhetian khachapuri, Gena tries calculating
  // greased-pole static friction right before Darya rockets up in 4.2 seconds,
  // and Raj & Berger toast Forgiveness Sunday!
  window.weaveScene("festival_maslianytsia", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "nino",
          stage: {
            left: { char: "sofiya", mood: L("Щаслива господиня біля казана", "Beaming Cauldron Chef"), emote: "🥟" },
            center: { char: "nino", mood: L("Урочистий кулінарний вердикт!", "Solemn Gourmet Proclamation!"), emote: "🧀" },
            right: { char: "bubnov", mood: L("Наминає третій млинець!", "Polishing Off Third Blin!"), emote: "😋" }
          },
          text: L(
            "Біля паруючого казана Ніно Кіпіані з насолодою куштує пухкий Софіїн вареник із солодким сиром у золотому маслі й урочисто підіймає виделку до неба: «Слухайте всі офіційний декрет Тбілісі! Софіїні сирні вареники в розтопленому маслі — рідні кровні сестри нашого кахетинського хачапурі! Віднині Україна й Грузія пов'язані вічним молочно-вершковим братерством!»",
            "Beside the steaming cauldron Nino Kipiani savors one of Sofiya's plump farmer's-cheese *varenyky* swimming in golden butter and lifts her fork skyward: \"Hear ye an official decree from Tbilisi! Sofiya's butter-drenched curd-cheese *varenyky* are blood sisters to Kakhetian *khachapuri*! From this afternoon onward, Ukraine and Georgia stand united in eternal dairy sisterhood!\""
          )
        },
        {
          speaker: "lev",
          stage: {
            left: { char: "lev", mood: L("Тост Прощеної неділі", "Forgiveness Sunday Toast"), emote: "🕯️" },
            center: { char: "rajesh", mood: L("Сонячна усмішка весни", "Radiant Pre-Spring Warmth"), emote: "☀️" },
            right: { char: "sofiya", mood: L("Лагідний уклін друзям", "Gentle Bow of Peace"), emote: "🌸" }
          },
          text: L(
            "Поруч доктор Раджеш і професор Лев Бергер цокаються гарячими кухлями медового узвару з кардамоном. «На завершення Масниці настає Прощена неділя, — лагідно каже Лев Соломонович, і Раджеш тепло схиляє голову в знак згоди. — Тож пробачмо одне одному всі зимові тривоги, друзі, щоб зустріти весну з чистим серцем».",
            "Nearby, Dr. Rajesh and Prof. Lev Berger clink steaming mugs of cardamom-spiced honey tea. \"At the close of Butter Week comes Forgiveness Sunday,\" Lev Solomonovych says gently as Raj bows his head in radiant accord. \"Let us pardon every wintersharp word among friends today so we walk into spring carrying light hearts.\""
          )
        },
        {
          speaker: "gena",
          stage: {
            left: { char: "gena", mood: L("Розмахує формулами тертя!", "Brandishing Friction Equations!"), emote: "📐" },
            center: { char: "darya", mood: L("Розминає богатирські плечі!", "Cracking Stalingrad Knuckles!"), emote: "💪" },
            right: { char: "klava", mood: L("Підіймає ставки вдвічі!", "Doubling Bets Against Gena!"), emote: "🎟️" }
          },
          text: L(
            "Тим часом під самим десятиметровим намащеним стовпом русявий Гена П'ятаков азартно стукає олівцем по блокноту: «Стривайте, сержантко Громова, це ж елементарна статика! На морозі коефіцієнт тертя спокою мю на коломазі менший за нуль цілих чотири соті — за законами класичної механіки людина фізично не може втриматися на вертикальній сосні!»",
            "Right at the base of the ten-meter greased pine pole, sandy-blonde Aspirant Gena Pyatakov waves his pocket pad excitedly: \"Hold everything, Sergeant Gromova—it's elementary statics! With cold axle grease dropping the static friction coefficient mu below 0.04, classical mechanics proves no human biped can generate enough normal force to ascend that trunk barehanded!\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "taras", mood: L("Судить стовп зі свистком!", "Judging the Pole!"), emote: "🏆" },
            center: { char: "darya", mood: L("Готова до злету за 4,2 с!", "Coiled for 4.2-Second Launch!"), emote: "🔥" },
            right: { char: "klava", mood: L("Збирає рублі глядачів!", "Collecting Spectator Wagers!"), emote: "😏" }
          },
          text: L(
            "Тримаючи на руці Дар'їн кожушок, я незворушно раджу юному теоретику: «Відійдіть на пів кроку від стовпа, Геннадію, бо зараз сталінградський експеримент спростує ваш блокнот швидше за чотири з половиною секунди».",
            "Holding Darya's sheepskin coat neatly over one arm, I offer our young theorist calm advice: \"Step half a pace back from the splash zone, Gennady—empirical Stalingrad mechanics is about to falsify your notebook in under four and a half seconds.\""
          )
        }
      ],
      6
    )
  );

  // festival_ivana_kupala (5 beats): Dr. Rajesh compares the candlelit wildflower
  // vinky drifting down the dark Chusovaya to evening lamps on the Hooghly/Ganges;
  // Nino, Klava, Gena, Marta, Berger, and Bubnov share laughter and quiet
  // midsummer wonder around the roaring Kupala fire!
  window.weaveScene("festival_ivana_kupala", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "rajesh",
          stage: {
            left: { char: "rajesh", mood: L("Споглядає річку в свічках", "Gazing Over Candlelit Current"), emote: "🕯️" },
            center: { char: "lev", mood: L("Тихе зачарування літньої ночі", "Midsummer Reverence"), emote: "✨" },
            right: null
          },
          text: L(
            "Стоячи біля самої кромки темної води Чусової, високий доктор Раджеш зачаровано стежить за золотою вервечкою свічкових вінків у круглих окулярах: «Погляньте, Леве Соломоновичу, Петре... Коли ваші українські вінки пливуть нічною течією повз світлячків, мені здається, ніби я знову стою з матір'ю над вечірньою Хуглі й Гангом, де глиняні світильники діяс несуть людські молитви до зірок».",
            "Standing right at the dark shingle edge of the Chusovaya, six-foot-three Dr. Rajesh watches the drifting ribbon of candlelit wildflower *vinky* reflected in his round spectacles: \"Look there, Lev Solomonovych, Petro... Watching your Ukrainian wreaths glide past fireflies down the midnight river, I could swear I am standing beside my mother on the steps of the Hooghly and the Ganges while earthen *diya* lamps carry human hopes out toward the stars.\""
          )
        },
        {
          speaker: "nino",
          stage: {
            left: { char: "nino", mood: L("У вінку з чебрецю й маків!", "Crowned in Poppies & Thyme!"), emote: "🌺" },
            center: { char: "klava", mood: L("Лукавий літній сміх", "Warm Midsummer Tease"), emote: "😉" },
            right: { char: "bubnov", mood: L("Плете вінок для кота!", "Braiding Tiny Cat Wreath!"), emote: "🌿" }
          },
          text: L(
            "Біля високого купальського багаття Ніно в пишному вінку з червоних маків і гірського чебрецю дзвінко сміється поруч із Клавою, поки Семен Бубнов старанно заплітає ромашковий віночок для Товариша Шредінгера: «Клаво, дивися — наші вінки попливли пліч-о-пліч по найшвидшому струменю! Це точно знак, що до осені ми питимемо молоде вино над вільним Чорним морем!»",
            "Beside the roaring Kupala bonfire, Nino—crowned in wild mountain thyme and scarlet poppies—laughs brightly alongside Klava while Semyon Bubnov carefully braids a tiny chamomile garland for Comrade Schrödinger: \"Look, Klava—both our candle wreaths caught the fastest midstream current side by side! That is an ironclad omen we'll be clinking young wine above the open Black Sea before autumn!\""
          )
        },
        {
          speaker: "marta",
          stage: {
            left: { char: "gena", mood: L("Сміється без жодної пихи", "Easy Unforced Laughter"), emote: "😊" },
            center: { char: "marta", mood: L("Барвінковий вінок без окулярів!", "Periwinkle Crown, No Goggles!"), emote: "✨" },
            right: { char: "klava", mood: L("Підштовхує молодих до вогню", "Playful Firelight Nudge"), emote: "🔥" }
          },
          text: L(
            "Трохи далі русявий Гена добродушно сперечається з Мартою, чиє срібно-біле каре сьогодні прикрашене синім барвінком замість латунних окулярів: «Зізнаюся чесно, Марто, цього вечора навіть я не шукатиму формулу гідродинаміки для свічок на воді — інколи краса не потребує жодного диференціала!» — на що Марта щиро сміється й кидає в багаття запашну гілку папороті.",
            "A few paces down the shingle bank, sandy-blonde Gena trades easy banter with Marta, whose silver-white bob wears wild periwinkle blossoms tonight in place of brass goggles: \"I confess freely, Marta—tonight not even I am calculating fluid-dynamics boundary layers for floating candles; some things need zero differential equations!\"—earning a genuine ringing laugh from Marta as she tosses a fragrant fern frond into the sparks."
          )
        },
        {
          speaker: "lev",
          stage: {
            left: { char: "lev", mood: L("Глибокий спокій літньої ночі", "Serene Midsummer Wisdom"), emote: "🕯️" },
            center: { char: "bubnov", mood: L("Тихе щастя серед своїх", "Quiet Joy Among Friends"), emote: "🌾" },
            right: { char: "rajesh", mood: L("Тепле сяйво багаття", "Warm Firelit Kinship"), emote: "☀️" }
          },
          text: L(
            "Професор Лев Соломонович Бергер обводить теплим поглядом усе наше коло — від усміхненого Бубнова й Раджеша до дівчат у вишитих сорочках біля річки: «Запам'ятайте цю хвилину, друзі мої. Посеред найстрашнішого століття тринадцятеро вільних сердець стоять біля одного вогню — і жодна темрява не має над ними влади».",
            "Prof. Lev Solomonovych Berger surveys our entire circle—from smiling Bubnov and Rajesh to the women glowing in white embroidered summer linen along the water—and murmurs softly: \"Hold fast to this moment, my dear friends. Right in the middle of a dark century, thirteen free hearts stand warm around one midsummer fire—and fear holds zero dominion here.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: null,
            center: null,
            right: null
          },
          text: L(
            "Тихий сміх друзів і потріскування соснових колод сплітаються з плюскотом Чусової в одну незабутню мелодію останньої ночі перед світанком нашої долі.",
            "The quiet laughter of our companions and the crackle of resinous pine logs weave into the murmur of the Chusovaya—one luminous chord on the final night before tomorrow's dawn."
          )
        }
      ],
      2
    )
  );

  // =========================================================================
  // 5. FOUR CHURCH CATACOMBS EPISODES (catacombs_ep_1..4)
  // =========================================================================

  // catacombs_ep_1: Comrade Schrödinger guiding the lantern beam down 1775
  // Zaporozhian arches alongside Prof. Lev Berger!
  window.weaveScene("catacombs_ep_1", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "cat",
          stage: {
            left: { char: "sofiya", mood: L("Упізнає свого пухнастого улюбленця!", "Spotting Her Scarf-Clad Cat!"), emote: "🐱" },
            center: { char: "cat", mood: L("Провідник крізь арки 1775 року", "1775 Archway Lantern Guide"), emote: "🐾" },
            right: { char: "ostap", mood: L("Дивується котячій стежці", "Marveling at Feline Trail"), emote: "🕯️" }
          },
          text: L(
            "«Мур-р-р... няв!» — просто в коло нашого ліхтаря з-за третьої вапнякової колони м'яко виходить пухнастий рудо-білий Товариш Шредінгер у вишитому Софіїному шарфику. Муркочучи в бездоганному ритмі лічильника Гейгера, монастирський кіт високо здіймає хвіст і впевнено веде промінь світла вздовж сухого тесаного карниза тисяча сімсот сімдесят п'ятого року!",
            "\"Mrrrow... prrrt!\" Straight into our kerosene lantern ring from behind the third limestone pier pads fluffy ginger-and-white Comrade Schrödinger wearing Sofiya's tiny embroidered scarf. Purring at exact Geiger-counter cadence, the monastery cat hoists his tail like a plume and guides our beam along a bone-dry carved mason's ledge from 1775!"
          )
        },
        {
          speaker: "lev",
          stage: {
            left: { char: "sofiya", mood: L("Радісно світить Леву під ноги", "Lighting Steps for Berger"), emote: "🕯️" },
            center: { char: "lev", mood: L("Благоговіння перед козацьким написом", "Awe Before 1775 Carving"), emote: "📜" },
            right: { char: "ostap", mood: L("Показує кущівський скоропис", "Pointing Out Cossack Cursive"), emote: "✨" }
          },
          text: L(
            "Слідом за котом із гвинтових сходів обережно спускається професор Лев Соломонович Бергер: «Побачив у наві прочинений кований люк і Товариша Шредінгера на варті — мусив перевірити, чи ви часом не провалилися крізь віки! Боже праведний... Остапе Григоровичу, та це ж справжній запорозький напис кущівського куреня!»",
            "Quietly following the cat down the spiral flagstones comes Prof. Lev Solomonovych Berger: \"I spotted the open wrought-iron trapdoor behind the iconostasis with Comrade Schrödinger standing sentry and had to make sure you hadn't fallen through time! Good Lord above... Ostap Hryhorovych, genuine 1775 Zaporozhian cursive of the Kushchivka Kurin!\""
          )
        },
        {
          speaker: "lev",
          stage: {
            left: { char: "cat", mood: L("Лащиться до цегли предків", "Brushing Whiskers on Old Brick"), emote: "🐾" },
            center: { char: "lev", mood: L("Філософська тиша під склепінням", "Quiet Subterranean Wisdom"), emote: "🕯️" },
            right: { char: "ostap", mood: L("Братня згода", "Deep Scholarly Accord"), emote: "🤝" }
          },
          text: L(
            "Бергер легенько торкається кінчиками пальців блакитного прожилка кальциту біля викарбуваного хреста: «Дві імперії зводили тут свої тюрми, Петре Миколайовичу, а під фундаментом усе одно світиться козацьке слово — і рудий кіт знає сюди дорогу краще за всіх генералів».",
            "Berger touches two reverent fingertips to the cerulean calcite vein framing the carved Zaporozhian cross: \"Two empires stacked prison walls above this hill, Petro Mykolaiovych, yet exiled Cossack letters still glow beneath their boots—and a ginger monastery cat knows the true floorplan better than every general in Moscow.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "sofiya", mood: L("Підіймає ліхтар до ніші", "Raising Lantern Toward Niche"), emote: "🕯️" },
            center: null,
            right: { char: "ostap", mood: L("Розгортає вощений сувій", "Reaching for Waxed Scroll"), emote: "📜" }
          },
          text: L(
            "Підхопивши задоволеного Товариша Шредінгера під пахву, Лев Соломонович підіймається на верхній майданчик повартувати біля люка, поки я простягаю руку до вощеного сувою в ніші.",
            "Tucking contented Comrade Schrödinger warmly under one arm, Lev Solomonovych climbs back up to stand quiet watch beside the iconostasis hatch—just as I reach into the dry alabaster niche for the waxed scroll."
          )
        }
      ],
      6
    )
  );

  // catacombs_ep_2: Dr. Rajesh & Prof. Lev Berger marveling at phosphorescent
  // radon-calcite acoustics right before the Arctic gale triggers the Blue Phantom!
  window.weaveScene("catacombs_ep_2", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "rajesh",
          stage: {
            left: { char: "valeria", mood: L("Рука на кобурі в чорному кітелі!", "Hand on Holster in Black Tunic!"), emote: "💢" },
            center: { char: "rajesh", mood: L("Камертон і блакитна фосфоресценція!", "Tuning Fork & Calcite Glow!"), emote: "🎶" },
            right: { char: "lev", mood: L("Вимірює акустичний фокус", "Measuring Acoustic Focus"), emote: "📐" }
          },
          text: L(
            "Із бічної еліптичної галереї раптом лунає чистий срібний передзвін камертона — назустріч нам виходять високий доктор Раджеш Чаттерджі та професор Лев Бергер із кишеньковим електроскопом! «О, добрий вечір, товаришко майор, Петре, панно Марто! — захоплено сяє окулярами Раджеш. — Погляньте на ці склепіння: природна радоново-кальцитова фосфоресценція поєднана з кам'яними резонаторами вісімнадцятого століття!»",
            "Out of a side elliptical gallery chimes the silver ring of an acoustic tuning fork—and six-foot-three Dr. Rajesh Chatterjee steps calmly into view alongside Prof. Lev Berger carrying a gold-leaf electroscope! \"Ah, good evening, Citizen Major, Petro, Fräulein Marta!\" Rajesh beams behind his round spectacles. \"Marvel at this vault: natural radon-calcite phosphorescence paired with eighteenth-century Helmholtz stone organ resonators!\""
          )
        },
        {
          speaker: "valeria",
          stage: {
            left: { char: "valeria", mood: L("Обурений шепіт кураторки!", "Flustered Overseer Scolding!"), emote: "😤" },
            center: { char: "rajesh", mood: L("Чемна наукова незворушність", "Polite Scientific Calm"), emote: "☀️" },
            right: { char: "marta", mood: L("Гордо підтримує колег!", "Backing Fellow Physicists!"), emote: "⚡" }
          },
          text: L(
            "Майор Валерія Воронова нервово поправляє сріблясто-русяву косу на комірі вугільно-чорного однострою НКВС: «Що за несанкціонований фізичний симпозіум посеред ночі у моєму підземеллі?! Бергер! Чаттерджі! Мої вартові з переляку кинули пости, а ви тут камертонами дзвените?!»",
            "Major Valeria Voronova stiffens in her dark charcoal-black NKVD uniform, brushing a silver-blonde braid sharply behind her shoulder: \"Why is half my theoretical division holding an unscheduled midnight symposium inside a haunted cellar?! Berger! Chatterjee! Two armed sentries abandoned their posts upstairs and you two are striking tuning forks?!\""
          )
        },
        {
          speaker: "lev",
          stage: {
            left: { char: "valeria", mood: L("Косує на черепи в нішах", "Side-Eyeing Skull Niches"), emote: "👀" },
            center: { char: "lev", mood: L("Спокійне пояснення резонансу", "Unflappable Acoustic Proof"), emote: "🕯️" },
            right: { char: "marta", mood: L("Крутить ручку приладу!", "Cranking Spectral Sniffer!"), emote: "📡" }
          },
          text: L(
            "Лев Соломонович лагідно торкає вапнякову арку: «Жодної містики, громадянко майор — лише чудова хвильова акустика! Коли зимовий шквал б'є у верхні продухи дзвіниці, триста метрів порожнистих кам'яних труб співають у низькому регістрі, мов соборний орган, підіймаючи хмарку світно́го кальцитового пилу».",
            "Lev Solomonovych taps the damp limestone rib gently: \"Zero mysticism, Citizen Major—pure wave acoustics! Whenever an Arctic squall strikes the belfry louvers overhead, three hundred meters of hollow masonry drainage pipes sing in low organ register while stirring a cloud of luminescent calcite dust.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "valeria", mood: L("Притискається ближче до Петра", "Edging Closer to Petro"), emote: "👀" },
            center: null,
            right: { char: "marta", mood: L("Окуляри блищать у темряві", "Goggles Gleaming"), emote: "📡" }
          },
          text: L(
            "«Ходімо заміряємо бічний неф, Леве Соломоновичу, бо барометр падає!» — киває Раджеш, і обидва фізики звертають за ріг колонади буквально за секунду до того, як над куполом монастиря зривається скажений порив уральської бурі.",
            "\"Let us log the north transept before the barometer drops further, Lev Solomonovych!\" Rajesh nods brightly, and both physicists step around the side colonnade literally one heartbeat before a ferocious Arctic gale slams the spire above us."
          )
        }
      ],
      10
    )
  );

  // catacombs_ep_3: Comrade Schrödinger, Nino, and Bubnov appraise the 1898
  // Cahors amphorae and trace the VIP radiator speaking-tube riser!
  window.weaveScene("catacombs_ep_3", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "nino",
          stage: {
            left: { char: "nino", mood: L("Благоговіння винороба!", "Kakhetian Vintner's Awe!"), emote: "🍷" },
            center: { char: "cat", mood: L("Вмостився на оксамитовій подушці", "Claiming Velvet Cushion"), emote: "🐱" },
            right: { char: "bubnov", mood: L("Клацає рахівницею від захвату!", "Clicking Abacus at Silver!"), emote: "🧮" }
          },
          text: L(
            "На приглушені звуки Клавиного патефона в кедрову скарбницю раптом прослизає Товариш Шредінгер, а слідом заглядають Ніно Кіпіані та Семен Бубнов із кресленнями опалення під пахвою! Ніно побожно проводить долонею по запечатаній воском амфорі: «Пресвята лоза Алазані... Тисяча вісімсот дев'яносто восьмий рік, кримський кагор монастирської витримки! Та за одну краплю такого букета в Тбілісі складали поеми!»",
            "Drawn down the steps by the faint syncopated echo of Klava's horn gramophone, Comrade Schrödinger trots straight into Father Lavrentiy's cedar vault—followed on tiptoe by Nino Kipiani and Semyon Bubnov clutching heating-pipe blueprints! Nino strokes a wax-sealed amphora in hushed reverence: \"Holy vines of Alazani... Eighteen ninety-eight cellar-aged Crimean Cahors! In Tbilisi poets composed whole odes for one thimble of vintage like this!\""
          )
        },
        {
          speaker: "bubnov",
          stage: {
            left: { char: "klava", mood: L("Звіряє стояк із Семеном", "Checking Riser With Bubnov"), emote: "😏" },
            center: { char: "bubnov", mood: L("Знавець кожної труби!", "Master of Supply Blueprints!"), emote: "📐" },
            right: { char: "darya", mood: L("Притримує важку плиту ліктем", "Leaning Casually on Stone"), emote: "💪" }
          },
          text: L(
            "Семен Бубнов поправляє комірець жилетки й тицяє пальцем у бронзову слухову трубу за сповідальною решіткою: «Точно як Клава каже, Петре Миколайовичу! По моїй інвентарній схемі цей центральний димовий стояк виходить прямо за чавунну батарею люксового кабінету для московських ревізорів на другому поверсі — акустика як у телефонній трубці!»",
            "Semyon Bubnov tugs his vest collar and points excitedly at the polished bronze speaking-tube behind the confessional grille: \"Dead on the mark, Petro Mykolaiovych! According to my maintenance inventory chart, this central masonry pier vents straight behind the cast-iron radiator of the second-floor Moscow VIP Inspector's Suite—clearer than a desk telephone!\""
          )
        },
        {
          speaker: "nino",
          stage: {
            left: { char: "nino", mood: L("Хитрий кахетинський вогник!", "Mischievous Kakhetian Spark!"), emote: "🔥" },
            center: { char: "klava", mood: L("Спільниці з півслова", "Instant Co-Conspirators"), emote: "😉" },
            right: { char: "bubnov", mood: L("Обіцяє мовчати як риба", "Zipping Lips Tight"), emote: "🤫" }
          },
          text: L(
            "Очі Ніно спалахують пустотливим вогником: «Ох, якщо в тому кабінеті оселиться якийсь пихатий столичний донощик, покличте мене — я зварю таку шипучу м'ятно-винну пару для цієї труби, що він за п'ять хвилин покається за всі гріхи від часів царя Гороха!»",
            "Nino's dark eyes light up with wicked Kakhetian glee: \"Ooh, the moment some pompous Moscow informer unpacks his slippers upstairs, summon me—I'll brew an effervescent wintergreen-tartaric vapor for this bronze pipe that will have him repenting sins back to Ivan the Terrible!\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "klava", mood: L("Хижа усмішка змовниці", "Scheming Grin!"), emote: "😏" },
            center: null,
            right: { char: "darya", mood: L("Потирає руки в передчутті", "Rubbing Palms Eagerly"), emote: "🎵" }
          },
          text: L(
            "Забравши сонного кота й пообіцявши тримати таємницю стояка за сімома замками, Ніно з Бубновим тихо повертаються нагору, а я ще раз уважно оглядаю бронзовий розтруб старого ігумена.",
            "Scooping up the drowsy monastery cat and swearing sevenfold secrecy over the chimney riser, Nino and Bubnov slip quietly back topside while I inspect Father Lavrentiy's bronze mouthpiece with newfound appreciation."
          )
        }
      ],
      2
    )
  );

  // catacombs_ep_4: Nino & Gena helping rig the phantom prank that terrifies Krutov!
  window.weaveScene("catacombs_ep_4", (base, st, L) =>
    window.spliceBeatsBeforeEnd(
      base,
      [
        {
          speaker: "nino",
          stage: {
            left: { char: "marta", mood: L("З'єднує шланги туману!", "Coupling Fog Hoses!"), emote: "🧪" },
            center: { char: "nino", mood: L("Додає шипучий ефір!", "Adding Effervescent Ester!"), emote: "🔥" },
            right: { char: "klava", mood: L("Напоготові з ланцюгами", "Chains Poised!"), emote: "⛓️" }
          },
          text: L(
            "До бронзової труби підбігають ще двоє добровольців нашої підземної опери — двадцятидворічна Ніно Кіпіані з мідною колбою та русявий аспірант Гена П'ятаков із конічним латунним рупором! Ніно вливає шипучий винний камінь із м'ятною есенцією просто в Мартин випарник: «Тримай підсилювач, Марто! Із моєю кахетинською винною реакцією твій зелений цвинтарний туман підніметься на другий поверх густою крижаною хмарою за вісім секунд!»",
            "Two more eager volunteers of our subterranean opera dart up to the bronze speaking-tube—twenty-two-year-old Nino Kipiani cradling a copper flask and sandy-blonde Aspirant Gena Pyatakov brandishing a tapered brass horn! Nino pours effervescent cream-of-tartar and wintergreen ester straight into Marta's nebulizer: \"Catch the booster charge, Marta! With Kakhetian tartaric fizz driving your fluorescein mist, cold graveyard fog will billow out of Krutov's second-floor baseboard in eight seconds flat!\""
          )
        },
        {
          speaker: "gena",
          stage: {
            left: { char: "gena", mood: L("Точний акустичний розрахунок!", "Exact Helmholtz Horn Fit!"), emote: "📐" },
            center: { char: "ostap", mood: L("Перевіряє басовий резонанс", "Testing Tragic Bass Note"), emote: "🎭" },
            right: { char: "marta", mood: L("Схвально показує великий палець!", "Approving Thumbs-Up!"), emote: "⚡" }
          },
          text: L(
            "Гена з азартом закручує латунний рупор-резонатор на гирлі ігуменової труби: «Я перерахував довжину стояка за формулою органної труби, Петре Миколайовичу! Цей конус підсилить бас професора Остапа рівно на дванадцять децибелів на частоті власного резонансу чавунної батареї Крутова — у плагіатора аж зуби зацокотять!»",
            "Gena clamps his tapered brass impedance cone tightly onto the mouth of Father Lavrentiy's speaking-tube, grinning ear to ear: \"I calculated the chimney pipe length as an open-organ wave column, Petro Mykolaiovych! This flare boosts Professor Ostap's bass by twelve full decibels right at the resonant frequency of Krutov's cast-iron radiator—that plagiarist's fillings are going to rattle!\""
          )
        },
        {
          speaker: "ostap",
          stage: {
            left: { char: "gena", mood: L("Гордий інженер привидів", "Proud Spectral Engineer"), emote: "😁" },
            center: { char: "ostap", mood: L("Захват від молодої зміни", "Delighted by Young Crew"), emote: "✨" },
            right: { char: "nino", mood: L("Передчуває тріумф!", "Savoring Imminent Justice!"), emote: "😈" }
          },
          text: L(
            "Професор Остап тихо сміється у вуса, поплескуючи Гену й Ніно по плечах: «Коли фізика хвиль, кахетинська хімія та харківський театр „Березіль“ виступають єдиним фронтом, жоден московський кар'єрист не встоїть у чоботях!»",
            "Prof. Ostap chuckles richly, clapping Gena and Nino warmly on the shoulders: \"When wave mechanics, Kakhetian chemistry, and Kharkiv's *Berezil* stage unite on one front, not an Academy careerist in Moscow can stay inside his boots!\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "marta", mood: L("Рука на помпі туману!", "Hand on Fog Bellows!"), emote: "🧪" },
            center: { char: "ostap", mood: L("Готовий до громового вступу", "Poised at Bronze Horn"), emote: "🎭" },
            right: { char: "klava", mood: L("Підіймає якірні ланцюги!", "Hoisting Anchor Chains!"), emote: "⛓️" }
          },
          text: L(
            "Ніно й Гена займають місця біля допоміжних міхів, притамувавши сміх, а я підіймаю руку як диригент перед першим ударом грому.",
            "Stifling their grins as they man the auxiliary bellows, Nino and Gena give me the ready signal—and I lift my hand like an orchestra conductor before the opening thunderclap."
          )
        }
      ],
      17
    )
  );
})();
