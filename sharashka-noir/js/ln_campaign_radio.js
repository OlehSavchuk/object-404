(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);
  Object.assign(window.STORY_SCENES, {
    event_lend_lease_america: {
      bg: "barracks",
      item: "lend_lease_parcel",
      note: "lend_lease_america",
      music: "jazz",
      onEnter: (st) => {
        st.flags.lendLeaseEventDone = true;
      },
      lines: () => [
        {
          item: "lend_lease_parcel",
          stage: { left: { char: "klava" }, right: { char: "bubnov" } },
          text: L(
            "Крижана крупа січе у замерзлі монастирські шибки після вечірньої повірки, коли дубові двері барака розчиняються в клубах морозної пари. Клава та Семен «Балаганов» на санях-волокушах вкочують важку соснову скриню з синім трафаретом стиснутих долонь — «U.S.A. — MURMANSK CONVOY», ще білу від морської солі Баренцового моря.",
            "Sleet rattles against the frosted monastery casements after evening roll call when the oak barracks door swings open in a billow of freezing vapor. Klava and Semyon 'Balaganov' haul in a heavy white-pine crate stenciled in navy ink with clasped hands — 'U.S.A. — MURMANSK CONVOY' — its corners still crusted with Barents Sea salt."
          )
        },
        {
          speaker: "bubnov",
          stage: { left: { char: "klava" }, center: { char: "bubnov" }, right: { char: "taras" } },
          text: L(
            "Панове інженери, підходьте ближче до рампи — без квитків і без черги! Тилові писарі на тупиковій колії вже примірялися списати наш техбатівський пайок як «усушку в дорозі», та раптом над їхніми вагами виросла широка постать старшини Чумака з накладною в руці.",
            "Step right up to the footlights, comrades engineers — no tickets and no ration queue! Rear-echelon clerks down at the rail spur were already sharpening pencils to write off our tech-battalion allotment as 'transit shrinkage,' right up until Starshina Chumak's broad shadow fell across their scale."
          )
        },
        {
          speaker: "taras",
          stage: { left: { char: "klava" }, center: { char: "taras" }, right: { char: "bubnov" } },
          text: L(
            "Авжеж, «усушка» у них за коміром. Хлопці на конвойних транспортах ішли крізь полярну ніч і вовчі зграї підводних човнів повз Ведмежий острів не для того, щоб тилові щури жирували. Тут кожен грам по совісті піде людям у барак і вартовим на вітрі.",
            "Transit shrinkage behind their collars, more like. Merchant crews steamed through polar darkness and U-boat wolfpacks past Bear Island, and they didn't brave icy water so depot rats could fatten up. Every ounce in this pine box goes straight to working hands and the freezing watch."
          )
        },
        {
          speaker: "klava",
          stage: { left: { char: "klava" }, center: { char: "gena" }, right: { char: "nino" } },
          text: L(
            "Цвяхи скриплять під ломиком, і від самого запаху з-під кришки в бараці стає тепліше! Дивіться: червоно-золоті бляшанки чиказької свинячої тушонки, жовті вощені пачки яєчного порошку, плитки темного польового шоколаду у фользі й цілий оберемок грубих кремових вовняних шкарпеток!",
            "The nails squeal under the pry bar, and just the scent rising from the pine shavings warms half the room! Look at this treasure: red-and-gold tins of Chicago pork tushonka, waxed yellow cartons of dried eggs, foil-wrapped bars of dark field chocolate, and bundles of thick cream-wool socks!"
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "klava" }, center: { char: "gena" }, right: { char: "nino" } },
          text: L(
            "Справжній шоколад… — Гена обережно тримає темно-брунатну плитку порепаними від каніфолі пальцями, вдихаючи гіркуватий дух смаженого какао крізь вощений папір. — Востаннє я куштував такий у дванадцять років біля трамвайного кола в Харкові, ще коли батько був живий і небо не гуло.",
            "Real chocolate... Gena cradles the dark brown bar in rosin-scarred fingers, breathing the bittersweet aroma of roasted cacao right through the waxed wrapper. The last time I tasted real chocolate I was twelve years old by the Kharkiv tram loop, before my father was gone and the sky started roaring."
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino" }, center: { char: "gena" }, right: { char: "marta" } },
          text: L(
            "Тільки фольгу з радості не проковтни, соколику, — лагідно сміється Ніно біля розжареної чавунної буржуйки, а в її темних очах танцюють золоті іскри. — Коли розтопити дві такі плитки в казанку з кип'ятком і дрібкою солі, запахне майже як у старій кав'ярні на Руставелі.",
            "Just don't swallow the tin foil in your excitement, little falcon, Nino laughs softly beside the glowing cast-iron stove, golden sparks dancing in her dark eyes. Melt two of those bars in a kettle of boiling water with a pinch of salt, and this barracks will smell like an old cafe on Rustaveli Avenue."
          )
        },
        {
          speaker: "marta",
          stage: { left: { char: "nino" }, center: { char: "marta" }, right: { char: "sofiya" } },
          text: L(
            "А яка пряжа, дівчата — жива, ланолінова, у три нитки! Марта підіймає з кутка скрині пару важких кремових рукавиць і раптом завмирає: манжета зв'язана не фабричною машиною, а вручну на спицях, і глибоко у правому рукаві шарудить складений учетверо блакитний конверт авіапошти.",
            "And feel this yarn — unbleached three-ply wool still rich with lanolin! Marta lifts a pair of heavy cream mittens from the corner of the crate and suddenly pauses: the ribbed cuff isn't factory machine-knit, it's hand-cast purl work, and tucked deep inside the right thumb rustles a folded blue airmail sheet."
          )
        },
        {
          speaker: "sofiya",
          music: "bukovyna_hearth",
          note: "lend_lease_america",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Софія дбайливо розгортає тонкий цигарковий аркуш біля відкритих дверцят грубки. На папері виведено два рядки почерків: спершу рівна, старанна англійська чорнильним пером, а нижче — трохи старомодна, округла довоєнна українська мова, писана жіночою рукою.",
            "Dr. Sofiya carefully unfolds the thin onion-skin airmail sheet beside the amber glow of the stove grate. Two distinct scripts share the page: above, steady fountain-pen English written in an earnest hand, and beneath it, slightly old-fashioned pre-war Ukrainian penned in warm, rounded strokes."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "sofiya" }, center: { char: "rajesh" }, right: { char: "bolbochan" } },
          text: L(
            "Доктор Раджеш протирає окуляри й неголосно, урочисто перекладає англійські рядки: «Від Джона та Марини Ковальських, Саут-Сайд, Піттсбург, штат Пенсильванія. Джон розливає мартенівську сталь у нічну зміну над річкою Мононгахіла, а Марина в'яже рукавиці для комітету допомоги союзникам, коли засинають діти».",
            "Dr. Rajesh polishes his spectacles and reads the English lines aloud in a hushed, resonant cadence: 'From John and Maryna Kowalski, South Side, Pittsburgh, Pennsylvania. John pours open-hearth steel on the night shift along the Monongahela River, and Maryna knits for Allied War Relief after the children fall asleep.'"
          )
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Голос Софії ледь тремтить, коли вона читає допис українською: «Мої батьки родом із-під Полтави, з-над тихої Ворскли. Ми не знаємо ваших імен і не відаємо, в якому снігу ви відкриєте цю скриню, та знайте — за океаном про вас моляться й пам'ятають живі люди. Тримайте руки в теплі, бережіть гідність і дочекайтеся миру».",
            "Sofiya's voice trembles almost imperceptibly as she reads Maryna's Ukrainian postscript: 'My parents hailed from near Poltava, beside the quiet Vorskla River. We do not know your names or in what snowdrift you will open this crate, yet know that living people across the ocean remember you. Keep your hands warm, guard your dignity, and live to see peace.'"
          )
        },
        {
          stage: { left: { char: "sofiya" }, center: { char: "taras" }, right: { char: "darya" } },
          text: L(
            "У бараці западає така тиша, що чути лише, як тріщить березова кора в череві буржуйки та зітхає хуртовина за мурами шарашки. Навіть сержант Дар'я біля піраміди з карабінами опускає погляд на пухнасту рукавицю, наче торкається кладки, перекинутої через темну крижану Атлантику.",
            "For ten heartbeats nobody in the barracks speaks — only birch bark crackles in the iron belly of the stove while wind sighs over the monastery walls. Even Sgt. Darya, standing near the carbine rack by the doorway, gazes down at the wool mitten as though touching a footbridge strung across the dark Atlantic."
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "taras" } },
          text: L(
            "Газети й плакати завжди зводять народи до чавунних шестерень, тонн прокату й геополітичних графіків. А потім сталевар після дванадцяти годин біля печі в Пенсильванії та донька полтавських емігрантів кладуть у рукавицю кілька живих слів — і вся казенна брехня розсипається на попіл.",
            "Newspapers and state posters always reduce nations to iron gears, tonnage charts, and abstract alliances. Then a steelworker coming off a twelve-hour furnace shift in Pennsylvania and a daughter of Poltava emigrants slip twenty honest words into a mitten — and every cold official slogan turns to ash."
          )
        },
        {
          speaker: "darya",
          stage: { left: { char: "darya" }, center: { char: "valeria" }, right: { char: "bolbochan" } },
          text: L(
            "Струнко біля грубки… — стиха попереджає Дар'я, коли зовнішня клямка клацає і на порозі в хмарі снігового пилу з'являється майор Валерія в темній шинелі НКВС із шкіряною текою під пахвою. Балаганов миттю насуває віко скрині, але густий дух какао й гвоздики в повітрі вже не сховаєш.",
            "Eyes front by the stove... Darya murmurs as the outer iron latch clicks and Major Valeria steps inside out of the blowing snow, her dark NKVD greatcoat dusted silver at the shoulders, leather folder tucked under one arm. Balaganov slides the crate lid halfway over, though the warm scent of cocoa already fills the rafters."
          )
        },
        {
          speaker: "valeria",
          stage: { left: { char: "sofiya" }, center: { char: "valeria" }, right: { char: "bolbochan" } },
          text: L(
            "Прохолодний сірий погляд Валерії ковзає по відкритій сосновій тарі, червоно-золотих бляшанках і зупиняється на блакитному аркуші в спокійних долонях Софії. — Планова ревізія упаковки іноземних поставок за лінією ленд-лізу. Будь-які сторонні друковані чи рукописні вкладення підлягають вилученню за описом.",
            "Valeria's cool gray eyes sweep the stenciled pine crate, the red-and-gold Chicago pork tins, and finally the blue airmail sheet resting openly in Sofiya's calm hands. 'Routine counter-intelligence audit of foreign Lend-Lease packaging. Any unauthorized printed or handwritten enclosures are subject to inventory confiscation.'"
          )
        },
        {
          speaker: "bolbochan",
          music: "tender",
          stage: { left: { char: "sofiya" }, center: { char: "valeria" }, right: { char: "bolbochan" } },
          text: L(
            "Я роблю крок уперед, не затуляючи листа спиною. — Тут немає ні шифрів, ні агітаційних листівок, товаришу майор. Лише дружина піттсбурзького сталевара, чий рід із Полтавщини, бажає теплих рук і перемоги тим, хто стоїть проти цієї зими.",
            "I step forward calmly without shielding the letter. 'There are no ciphers or agitation leaflets here, Comrade Major. Only a steelworker's wife in Pittsburgh whose family came from Poltava, wishing warm hands and survival to whoever holds out against this winter.'"
          )
        },
        {
          speaker: "valeria",
          stage: { left: { char: "sofiya" }, center: { char: "valeria" }, right: { char: "gena" } },
          text: L(
            "Валерія знімає шкіряну рукавичку, бере блакитний листок двома пальцями й мовчки пробігає очима і англійські, і полтавські рядки. Відблиск вогню пом'якшує суворі риси її обличчя, а Гена раптом несміливо, але щиро простягає їй на клаптику чистого пергаменту відламаний квадратик гіркого американського шоколаду.",
            "Valeria draws off one leather glove, takes the blue airmail sheet between two fingers, and reads both the English and the Poltava Ukrainian lines in silence. Stove light softens the severe geometry of her cheekbones just as young Gena earnestly holds out a snapped square of dark American chocolate on clean wax paper."
          )
        },
        {
          speaker: "valeria",
          stage: { left: { char: "klava" }, center: { char: "valeria" }, right: { char: "bolbochan" } },
          text: L(
            "Повільно склавши піттсбурзького листа точно за старими згинами, вона кладе його назад поверх кремових рукавиць і ледь помітним кивком приймає шоколад із рук хлопця. — Тару оглянуто. Забороненої кореспонденції не виявлено, — тихо карбує майор, затримавшись біля живого тепла грубки ще на один короткий вдих.",
            "Slowly folding the Pittsburgh letter back along its original creases, she sets it untouched atop the cream-wool mittens and accepts the chocolate square from the boy with a barely perceptible nod. 'Crate packaging inspected. No prohibited correspondence found,' she murmurs, lingering one quiet breath beside the stove's human warmth."
          )
        },
        {
          stage: { left: { char: "sofiya" }, center: { char: "klava" }, right: { char: "nino" } },
          text: L(
            "Коли важкі двері зачиняються за нею, між Клавою, Ніно, Раджешем і Софією пробігає тиха, світла усмішка. За мурами все ще лежать замети й колючий дріт, але навколо розжареної буржуйки аромат далекого какао й полтавського слова з-за океану робить цю воєнну ніч широкою, людяною й нездоланною.",
            "As the heavy oak door latches behind her, a quiet, luminous smile passes among Klava, Nino, Rajesh, and Sofiya. Barbed wire and snowdrifts still ring the monastery walls outside, yet around the glowing stove the scent of distant cocoa and a Poltava blessing from across the ocean makes the war winter feel wide, dignified, and unbroken."
          )
        }
      ],
      choices: () => [
        {
          label: L(
            "Чесно розділити теплі шкарпетки й тушонку з промерзлими вартовими 312-го батальйону, а лист із Піттсбурга зберегти в архіві самвидаву",
            "Divide the warm wool socks and pork tins fairly with the freezing 312th sentries & preserve the Pittsburgh letter in the samizdat archive"
          ),
          effects: {
            battalion: 10,
            dignity: 8,
            samizdat: 1,
            affection: { sofiya: 6, rajesh: 6, gena: 5 },
            noRivalry: true
          },
          next: (st) => {
            st.week = 10;
            return "week_weekday_hub";
          }
        },
        {
          label: L(
            "Розтопити темний шоколад разом із Ніно та Клавою на гаряче опівнічне какао для всієї зміни лабораторії",
            "Melt the dark chocolate with Nino and Klava into steaming midnight cocoa mugs for the entire lab crew"
          ),
          effects: {
            affection: { klava: 6, nino: 7, marta: 6, darya: 5 },
            bimba: 5,
            noRivalry: true
          },
          next: (st) => {
            st.week = 10;
            return "week_weekday_hub";
          }
        },
        {
          label: L(
            "Передати майору Валерії чистий зовнішній митний сертифікат скрині, щоб московські ревізори ніколи не чіпали наш барак",
            "Hand Major Valeria the clean outer customs manifest so Moscow inspectors never question our barracks"
          ),
          effects: {
            affection: { valeria: 8 },
            suspicion: -8,
            dignity: 4,
            noRivalry: true
          },
          next: (st) => {
            st.week = 10;
            return "week_weekday_hub";
          }
        }
      ]
    },
    event_voa_bbc_1943: {
      bg: "boiler",
      item: "frontline_radio",
      note: "western_radio_svoboda",
      music: "noir",
      onEnter: (st) => {
        st.flags.voaBbcEventDone = true;
      },
      lines: () => [
        {
          stage: { left: { char: "klava" }, right: { char: "darya" } },
          text: L(
            "Груднева завірюха кінця сорок другого року замітає монастирські дахи по самі бійниці, заганяючи чатових у будки й глушачи кожен крок на подвір'ї. Глибоко під склепіннями, за гарячим цегляним черевом Котла №2, Клава простягає тонку емальовану мідну жилу диполя вгору теплим димоходом.",
            "A late-December blizzard of 1942 buries the monastery roofs up to the embrasures, driving watchtower guards inside their sentry boxes and muffling every sound across the yard. Deep beneath the vaults behind the hot brick belly of Boiler #2, Klava threads a fine enameled copper dipole up the warm brick flue."
          )
        },
        {
          speaker: "darya",
          stage: { left: { char: "klava" }, center: { char: "bolbochan" }, right: { char: "darya" } },
          text: L(
            "Сержант Дар'я прикриває важкі залізні двері котельні на півзасува й спирається плечем об одвірок, не знімаючи руки з ременя карабіна. — Снігова статика поклала телефонну лінію периметра, а черговий офіцер пішов грітися в штаб. Маємо двадцять чистих хвилин, поки вітер рве дахи.",
            "Sgt. Darya eases the heavy iron boiler-room door onto its half-latch and leans one shoulder against the stone jamb, hand resting quietly on her carbine sling. 'Snow static knocked out the perimeter telephone wire, and the duty officer turned in early. We have twenty clean minutes while the gale tears across the ridge.'"
          )
        },
        {
          speaker: "klava",
          item: "frontline_radio",
          stage: { left: { char: "klava" }, center: { char: "bolbochan" }, right: { char: "gena" } },
          text: L(
            "Клава клацає тумблером свого короткохвильового лампового приймача. Усередині шасі м'яким жовтогарячим жаром розгоряються пентоди, спалахує смарагдове вічко індикатора настройки, і бурштинове світло шкали вихоплює з вугільної сутіні шість схилених облич.",
            "Klava flips the toggle on her salvaged vacuum-tube shortwave receiver. Inside the chassis, glass pentodes bloom like tiny orange coals, the emerald tuning-eye tube opens wide, and warm amber dial light carves six leaned-in faces out of the coal-scented shadow."
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "klava" }, center: { char: "gena" }, right: { char: "ostap" } },
          text: L(
            "Спочатку з паперового дифузора виривається лютий, пилкоподібний вереск глушилок, що рвуть тридцятиоднометровий діапазон. Гена кривиться від цього залізного виття: — Скільки ж кіловатів струму палять щоночі лиш задля того, щоб жива людина не почула чужого речення…",
            "At first the paper speaker cone spits a vicious buzz-saw whine — state jamming transmitters ripping across the thirty-one-meter band. Gena winces at the mechanical snarl: 'Think how many kilowatts of power they burn every night solely so one human being cannot hear an unapproved sentence...'"
          )
        },
        {
          speaker: "klava",
          stage: { left: { char: "klava" }, center: { char: "ostap" }, right: { char: "sofiya" } },
          text: L(
            "З терпінням годинникаря Клава веде верньєр на частку міліметра вище за поверхневу хвилю глушилки, ловлячи зимове нічне відбиття від високої іоносфери. Раптом пилка провалюється в оксамитовий шелест океанського ефіру — і крізь тріск полярного сяйва лунають чотири глухі удари литавр.",
            "With watchmaker delicacy Klava nudges the vernier condenser a hair's breadth past the ground-wave jammer, catching the high winter skywave skip off the upper ionosphere. Suddenly the buzz-saw drops away into velvet transatlantic hiss — and four steady timpani beats pulse through the aurora crackle."
          )
        },
        {
          stage: { left: { char: "klava" }, center: { char: "sofiya" }, right: { char: "rajesh" } },
          text: L(
            "Із далекого Нью-Йорка, перелетівши крижану Атлантику, народжується спокійний, неквапливий баритон щойно заснованого цього року «Голосу Америки»: «Here speaks a voice from America… Щодня о цій порі ми говоритимемо з вами про Америку та війну. Новини можуть бути добрими чи лихими — ми казатимемо вам правду».",
            "Out of distant New York across the icy Atlantic rises the calm, unhurried baritone of the newly founded Voice of America: 'Here speaks a voice from America... Daily at this hour we shall speak to you of America and the war. The news may be good or bad — we shall tell you the truth.'"
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "ostap" }, center: { char: "rajesh" }, right: { char: "sofiya" } },
          text: L(
            "Доктор Раджеш півголосом синхронно перекладає нью-йоркське зведення, а згодом Клава ледь торкає ручку — і поруч озивається Європейська служба Бі-Бі-Сі з лондонського Буш-Гаузу. Жодного казенного крику чи фанфар: тільки точні, нецензуровані повідомлення з усіх фронтів.",
            "Dr. Rajesh translates the New York dispatch in a steady undertone before Klava eases the dial half a notch to London's BBC European Service broadcasting from Bush House. No bombastic slogans or brass fanfares shout from the speaker — only measured, uncensored dispatches mapping the real war."
          )
        },
        {
          speaker: "ostap",
          stage: { left: { char: "ostap" }, center: { char: "bolbochan" }, right: { char: "sofiya" } },
          text: L(
            "Професор Остап заплющує очі, обома руками стискаючи руків'я ціпка, поки диктор називає справжні рубежі від берегів Середземного моря до східних засніжених степів на підступах до українського Придніпров'я та поневоленого Києва — без прикрас, із реальними втратами й реальною надією.",
            "Prof. Ostap closes his eyes, gripping his cane with both hands as the London announcer traces true frontline dispatches from Mediterranean beaches to the frozen eastern steppes looking toward the Ukrainian Dnipro bend and captive Kyiv — naming real losses, real towns, and real hope without triumphalist lies."
          )
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "ostap" }, center: { char: "sofiya" }, right: { char: "bolbochan" } },
          text: L(
            "А слідом за воєнною хронікою Лондон читає п'ятихвилинний літературний меморіал — вірші та імена замовчуваних і розстріляних європейських письменників від Варшави й Праги до Харкова та Києва. Софія притискає пальці до вуст, і в її очах тремтить бурштиновий відблиск радіошкали.",
            "Following the military bulletin, London airs a five-minute literary tribute — reciting banned verses and honoring silenced European writers from Warsaw and Prague to Kharkiv and Kyiv, proving burned manuscripts still endure in free libraries abroad. Sofiya presses fingertips to her lips, eyes glistening with amber dial light."
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "ostap" }, center: { char: "bolbochan" }, right: { char: "sofiya" } },
          text: L(
            "У закритій шарашці тишу будують як інженерну споруду — щоб в'язень повірив, ніби світ за вахтою забув його мову й саме його існування. А проте достатньо тридцяти секунд чистої короткої хвилі з нічного неба, щоб уся ця бетонна самотність дала тріщину.",
            "Inside a sharashka, silence is engineered like reinforced concrete — meant to convince captives that the world beyond the guardhouse has forgotten their language and their very existence. Yet thirty seconds of one clear shortwave carrier dropping out of the night sky cracks that entire illusion wide open."
          )
        },
        {
          music: "jazz",
          stage: { left: { char: "klava" }, center: { char: "gena" }, right: { char: "marta" } },
          text: L(
            "Коли нью-йоркський диктор прощається, студійний мікрофон раптом перемикають на пряму трансляцію з манхеттенської естради — і просто з-за Котла №2 вибухають чотири дивовижні хвилини живого свінгу: стрімкий кларнет Бенні Гудмена й оксамитова мідь оркестру Гленна Міллера!",
            "As the New York newsreader signs off, the studio circuit clicks live to a Manhattan bandstand relay — and out from behind Boiler #2 burst four miraculous minutes of live American swing: Benny Goodman's quicksilver clarinet soaring above Glenn Miller's warm, brazen brass!"
          )
        },
        {
          speaker: "klava",
          stage: { left: { char: "klava" }, center: { char: "gena" }, right: { char: "marta" } },
          text: L(
            "Клава затуляє долонею щасливий сміх, щоб звук не пішов вентиляційною шахтою, а її плечі самі гойдаються в такт гудменівським синкопам! Марта, яка щойно спустилася з лазарету з флягою гарячого чаю, застигає на сходинці, заворожена цією зухвалою, живою легкістю.",
            "Klava claps a palm over her delighted laugh so it won't travel up the air shaft, her shoulders swaying irresistibly to Goodman's syncopated clarinet runs, while Marta — slipping down from the infirmary with a flask of hot tea — freezes on the bottom step, spellbound by such effortless joy."
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "klava" }, center: { char: "gena" }, right: { char: "darya" } },
          text: L(
            "Гена легенько вистукує свінговий ритм двома пальцями по азбестовій обмотці труби й усміхається так, ніби вперше побачив море: — Уявіть тільки… просто зараз у Нью-Йорку музиканти в розстебнутих комірцях грають у прямий ефір, і жоден цензор не вивіряє кожну вісімку в нотах!",
            "Gena taps feather-light swing triplets against an asbestos steam-pipe wrap, grinning like a boy seeing the ocean for the first time: 'Just imagine... at this exact second in New York, musicians in unbuttoned collars are blowing brass live into the night air without a censor auditing every eighth-note rest!'"
          )
        },
        {
          speaker: "darya",
          stage: { left: { char: "darya" }, center: { char: "bolbochan" }, right: { char: "klava" } },
          text: L(
            "Навіть біля залізних дверей сержант Дар'я трохи повертає голову у вушанці до приймача. Сувора зморшка між її бровами розгладжується, коли саксофони Гленна Міллера мерехтять крізь океанський шурхіт, мов ліхтарі на мокрій бруківці мирного вечірнього міста.",
            "Even at her post by the iron door, Sgt. Darya tilts her fur-capped ear toward the receiver. The stern crease between her brows softens as Glenn Miller's muted saxophones shimmer through ocean static like streetlights reflecting off wet cobblestones in a peacetime city."
          )
        },
        {
          speaker: "ostap",
          music: "tender",
          note: "western_radio_svoboda",
          stage: { left: { char: "ostap" }, center: { char: "sofiya" }, right: { char: "rajesh" } },
          text: L(
            "Коли останній мідний акорд тане в полярному шипінні й Клава прикручує гучність до шепоту, професор Остап тихо каже: — Імперії здатні обплутати колючим дротом цілі материки й замурувати монастирські вікна. Але жоден конвой ніколи не зведе паркану заввишки до іоносфери.",
            "As the final brass chord dissolves back into polar static and Klava trims the volume to a whisper, Prof. Ostap speaks with quiet clarity: 'Empires can string barbed wire across whole continents and brick over monastery windows. Yet no guard detachment will ever build a fence high enough to reach the ionosphere.'"
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "ostap" }, center: { char: "rajesh" }, right: { char: "bolbochan" } },
          text: L(
            "Доктор Раджеш задумливо киває, дивлячись у зелене вічко лампи: — Сьогодні це Нью-Йорк і Лондон, а минуть роки — і вигнанці напевне говоритимуть через кордони рідними мовами поневолених народів, своїм власним «Радіо Свобода». Бо непідцензурний людський голос над океаном — це вже початок волі.",
            "Dr. Rajesh nods thoughtfully, watching the emerald tuning eye narrow and breathe: 'Today it comes from New York and London, and in decades yet to come exiles will surely broadcast back in the native tongues of captive nations — a true Radio Svoboda, Radio Liberty. For an unscripted human voice crossing the dark is already freedom.'"
          )
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "klava" } },
          text: L(
            "Софія на мить торкається мого зап'ястя теплою долонею поруч із вистигаючим шасі: — Людина витримує довгу зиму не самим лише пайком хліба. Вона тримається, доки знає, що десь на землі правда називається своїм ім'ям — і що ми все ще чуємо одне одного.",
            "Sofiya rests her warm palm briefly over my wrist beside the cooling chassis: 'People endure long winters on more than bread rations alone. We hold on so long as we know truth is still spoken plainly somewhere on earth — and that we remain part of humanity's living conversation.'"
          )
        },
        {
          stage: { left: { char: "klava" }, center: { char: "bolbochan" }, right: { char: "darya" } },
          text: L(
            "Нагорі груднева хуртовина замітає сліди на монастирському подвір'ї швидше, ніж вони крижаніють. Лампи приймача поволі гаснуть від бурштину до темно-вишневого жару, Дар'я мовчки підіймає два пальці — за п'ять хвилин зміна обходу, — і залишається вирішити, як зберегти сьогоднішню вільну хвилю.",
            "Above the vaults, the December blizzard erases footprints across the courtyard faster than they freeze. Vacuum tubes dim slowly from amber to dark cherry glow as Darya raises two fingers in a silent patrol warning — leaving us to choose how tonight's free frequency carries forward into the coming week."
          )
        }
      ],
      choices: () => [
        {
          label: L(
            "Переписати нецензуровані фронтові й культурні новини на цигарковий папір для Остапа та бійців 312-го батальйону",
            "Transcribe the uncensored frontline and cultural news onto onion-skin sheets for Ostap and the 312th soldiers"
          ),
          effects: {
            samizdat: 2,
            battalion: 8,
            moral: 10,
            suspicion: 4,
            affection: { sofiya: 7, rajesh: 6 },
            noRivalry: true
          },
          next: (st) => {
            st.week = 14;
            return "week_weekday_hub";
          }
        },
        {
          label: L(
            "Нарізати чотири хвилини живого свінгу «Голосу Америки» просто на блакитний рентгенівський знімок ребер разом із Клавою та Мартою",
            "Cut the four minutes of live VOA swing straight onto a glowing blue X-ray rib-plate with Klava and Marta"
          ),
          effects: {
            affection: { klava: 8, marta: 6, gena: 5 },
            dignity: 7,
            noRivalry: true
          },
          next: (st) => {
            st.week = 14;
            return "week_weekday_hub";
          }
        },
        {
          label: L(
            "Змонтувати швидкознімний перемикач заземлення антени під вартою Дар'ї, щоб пеленгаторні машини ніколи не вирахували Котел №2",
            "Rig a quick-release antenna ground switch with Darya standing guard so direction-finder trucks never trace Boiler #2"
          ),
          effects: {
            affection: { darya: 8, valeria: 4 },
            suspicion: -7,
            bimba: 4,
            noRivalry: true
          },
          next: (st) => {
            st.week = 14;
            return "week_weekday_hub";
          }
        }
      ]
    }
  });
})();
