(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);
  Object.assign(window.STORY_SCENES, {
    finale_nino_1: {
      chapter: () => L("ФІНАЛ НІНО • АКТ I: СВІТАНОК СВОБОДИ", "NINO FINALE • ACT I: DAWN OF RELEASE"),
      bg: "kupala_bg",
      music: "bukovyna_hearth",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Світанковий спокій", "Daybreak Peace"),
          text: L(
            "Купальський світанок розливає рожеве золото над річковим туманом Об'єкта-404. Мій інваріант Кравчука назавжди замкнув «Бімбу-1» у безпечному мирному режимі — жодного вибуху, лише чиста фізика.",
            "Midsummer dawn pours rose-gold light across the river mist of Object-404. My Kravchuk invariance lock has bound Bimba-1 permanently into peaceful research—no weapon, only steady sub-critical physics."
          )
        },
        {
          stage: { left: { char: "lev", mood: L("Тиха гордість", "Quiet Pride"), emote: "📜" }, right: { char: "nino", mood: L("Світле тремтіння", "Radiant Tremor"), emote: "✨" } },
          speaker: "lev",
          text: L(
            "Професор Лев Бергер протирає окуляри й простягає нам два аркуші з гербовими печатками: «Підписано без жодних умов, друзі мої. Ви вільні — і ваші імена чисті перед наукою та людьми».",
            "Professor Lev Berger polishes his spectacles and hands us two stamped release orders. \"Signed unconditionally, my dear friends. You are free—and your names stand clear before science and humanity.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ніно торкається лілового сургучу кінчиками пальців, ніби перевіряє, чи не розтане сон: «Кіпіані... без жодної позначки „член родини“. Десять років холоду скінчилися сьогодні вранці, Петре».",
            "Nino traces the purple wax seal with trembling fingertips as if testing a dream. \"Kipiani... without a single 'enemy family' stamp. Ten years of winter ended this morning, Petro.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Ніжна певність", "Tender Certainty"),
          text: L(
            "Я накриваю її долоню своєю просто на очах у сонної варти біля розчиненої брами: «І більше ніхто не посміє зачинити перед тобою двері, Ніно. Збираймося — південний поїзд не чекатиме».",
            "I fold my hand warmly over hers right in front of the drowsy sentries by the open gate. \"And nobody will ever seal a door against you again, Nino. Let us pack—the southbound train awaits.\""
          )
        },
        {
          bg: "kitchen",
          clearStage: true,
          text: L(
            "У монастирській кухні вже пахне гарячим житнім хлібом, кропом і сосновим димом. Ранкове сонце косо падає на дубовий стіл, де Ніно укладає свій потертий шкіряний саквояж.",
            "The monastery kitchen already smells of hot rye bread, fresh dill, and pine smoke. Slanting morning sun gilds the scarred oak table where Nino packs her battered leather satchel."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Бережна пам'ять", "Reverent Care"), emote: "📘" } },
          speaker: "nino",
          text: L(
            "Найпершою вона загортає в лляний рушник врятовану тбіліську монографію батька про лантаноїди, а поруч ставить глиняний глечик духмяного уральського соснового меду для кахетинських сусідів.",
            "First she wraps her father's preserved Tbilisi lanthanide monograph in clean linen, setting beside it a wax-sealed clay jar of fragrant Ural pine honey for her neighbors in Kakheti."
          )
        },
        {
          stage: { left: { char: "nino", mood: L("Лагідний сміх", "Gentle Laughter") }, right: { char: "cat", mood: L("Поважна інспекція", "Regal Inspection"), emote: "🐾" } },
          speaker: "cat",
          text: L(
            "Товариш Шредінгер велично вистрибує на лаву, прискіпливо обнюхує ремені саквояжа й вимогливо торкає лапою рукав Ніно, нагадуючи про свій прощальний податок.",
            "Comrade Schrödinger leaps imperiously onto the bench, sniffs the satchel straps, and taps Nino's cuff with one velvet paw to demand his customary farewell tribute."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Звісно, головний академіку, як же без тебе», — сміється вона крізь легкі сльози, кладучи перед котом добрячу скоринку копченого сиру. Шредінгер задоволено мружиться й голосно муркоче.",
            "\"Of course, Chief Academician, how could I forget?\" she laughs through bright tears, laying a generous crust of smoked cheese before him. Schrödinger narrows his amber eyes in thunderous purring approval."
          )
        },
        {
          stage: { left: { char: "klava", mood: L("Материнська турбота", "Motherly Warmth"), emote: "🥧" }, right: { char: "sofiya", mood: L("Стримана теплота", "Wry Affection") } },
          speaker: "klava",
          text: L(
            "Клава рішуче запихає мені в кишені пальта згорток ще гарячих пиріжків із капустою: «Ані слова протесту, Петре Миколайовичу! До самої Грузії на одних рівняннях не доїдете!»",
            "Klava firmly stuffs a linen bundle of piping-hot cabbage pirozhki into my coat pockets. \"Not one word of protest, Petro Mykolaiovych! Equations alone won't feed you all the way to Georgia!\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія швидко, міцно обіймає Ніно за плечі: «Пишіть із Телаві, колего. І стежте, щоб наш київський теоретик нарешті навчився відрізняти сапераві від реактивів титрування».",
            "Sofiya embraces Nino swiftly by the shoulders. \"Write to us from Telavi, colleague. And make sure our Kyiv theoretician finally learns to tell Saperavi apart from titration reagents.\""
          )
        },
        {
          stage: { left: { char: "taras", mood: L("Козацький розмах", "Hearty Salute"), emote: "🚂" }, right: { char: "nino", mood: L("Сяюча вдячність", "Glowing Gratitude") } },
          speaker: "taras",
          text: L(
            "На дерев'яному пероні Тарас Чумак легко закидає нашу валізу до тамбура південного вагона й козиряє: «Щасливої дороги до сонця, друзі! Передавайте уклін Кавказьким горам від нашого Дніпра!»",
            "Out on the timber platform, Taras Chumak swings our trunk effortlessly aboard the southbound carriage and salutes. \"Fair rails toward the sun, friends! Give the Caucasus peaks a bow from our Dnipro!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибока вдячність", "Deep Gratitude"),
          text: L(
            "«До зустрічі на волі, Тарасе. Бережіть себе всіх», — я тисну його шорстку долоню, поки паровоз видає густий білий свисток, розриваючи останню тінь колючого дроту.",
            "\"Until we meet as free souls, Taras. Keep everyone safe,\" I say, clasping his calloused palm as the locomotive lets out a plumed white whistle that shatters the last shadow of barbed wire."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Подих волі", "Breath of Freedom"), emote: "☀️" } },
          speaker: "nino",
          text: L(
            "Коли колеса стукотять на південь, а Клава, Софія й Чумак махають нам із перону, Ніно схиляє голову мені на плече й шепоче: «Дивись, Петре... жодного конвоїра за вікном. Тільки ліс і небо».",
            "As the wheels clatter southward and Klava, Sofiya, and Chumak wave from the shrinking platform, Nino rests her head against my shoulder. \"Look, Petro... no guards outside the glass. Only forest and open sky.\""
          )
        },
        {
          text: L(
            "Я міцніше обіймаю її за плечі, відчуваючи крізь тканину саквояжа тверду обкладинку батькової книги. Попереду на нас чекають тисячі верст світла й осіннє золото Алазанської долини.",
            "I draw my arm closer around her shoulders, feeling the firm spine of her father's monograph against us. Ahead lie two thousand versts of open sunlight and the autumn gold of the Alazani Valley."
          )
        }
      ],
      next: "finale_nino_2"
    },

    finale_nino_2: {
      chapter: () => L("ФІНАЛ НІНО • АКТ II: ПІД ГОРІХОМ НАД АЛАЗАННЮ", "NINO FINALE • ACT II: BENEATH THE WALNUT TREE IN TELAVI"),
      bg: "river",
      cg: "cg_max_nino",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Сонячний подив", "Sunlit Wonder"),
          text: L(
            "Жовтневе сонце Кахетії зустрічає нас на станції Телаві густим медовим теплом, запахом стиглого інжиру, чабрецю й молодого вина. Над багряними виноградниками Алазанської долини сліпучо біліють вершини Кавказу.",
            "October sunshine in Kakheti greets us above Telavi station with rich honeyed warmth and the scent of ripe figs, wild thyme, and new wine. Beyond crimson Alazani vineyards gleam snow-crowned Caucasus peaks."
          )
        },
        {
          cg: null,
          stage: { center: { char: "nino", mood: L("Повернення додому", "Homecoming Grace"), emote: "🍇" } },
          speaker: "nino",
          text: L(
            "Ніно зупиняється на брукованій терасі своєї вулиці, вдихаючи тепле гірське повітря на повні груди: «Усе так само, Петре... навіть стара лоза ізабели все ще плететься понад нашою кам'яною огорожею».",
            "Nino pauses along the terraced cobbles of her childhood lane, breathing the warm mountain breeze deep into her lungs. \"Nothing faded, Petro... even the old Isabella vine still climbs our limestone wall.\""
          )
        },
        {
          text: L(
            "Ми підходимо до низького муру з жовтого каменю — того самого, де в страшному тридцять сьомому висіли свинцеві пломби, а безстрашні сусіди потай залишали для юної Ніно ще теплий хліб шоті.",
            "We reach the low yellow-stone courtyard wall—the very ledge sealed with lead in thirty-seven, where brave neighbors once crept at dusk to leave warm shoti bread for a stranded girl."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тихе благоговіння", "Quiet Reverence"),
          text: L(
            "Я кладу долоню на нагрітий сонцем камінь, де більше немає жодної печатки: «Сьогодні тобі не треба чекати сутінків біля цього муру, кохана. Ходімо відчинимо хвіртку при повному світлі дня».",
            "I rest my palm on the sun-warmed stone where not a trace of state lead remains. \"You never have to wait in the shadows beside this wall again, my love. Let us open the gate in broad daylight.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Сльози щастя", "Tears of Joy"), emote: "💛" } },
          speaker: "nino",
          text: L(
            "Ледве рипить дерев'яна хвіртка, як із сусідніх дворів вибігають сиві виноградарі й жінки в темних хустках — спершу завмирають, а тоді скрикують: «Ніно! Доню Вахтанга! Жива! Повернулася!»",
            "No sooner does the wooden latch click than silver-haired vintners and women in dark shawls rush from neighboring yards—freezing in disbelief before crying out: \"Nino! Vakhtang's daughter! Alive and home!\""
          )
        },
        {
          text: L(
            "Нас обіймають десятки теплих, шкарубких від виноградної лози рук. Мене вмить величають «батоно Петре», приймаючи як рідного сина за те, що привіз їхню дівчинку живою з північної криги.",
            "Dozens of vine-calloused hands pull us into fierce embraces. Within seconds the whole lane names me \"Batono Petro,\" welcoming me like a son for bringing their child back safe from northern ice."
          )
        },
        {
          cg: "cg_max_nino",
          music: "carpathian_bloom",
          text: L(
            "Під крислатим родинним горіхом, звідки відкривається вся золота чаша Алазанської долини, сусіди за пів години зсувають довгі столи, вкриті білими скатертинами, гранатами, горіхами й гарячим хлібом із тоне.",
            "Beneath the spreading ancestral walnut tree overlooking the golden bowl of the Alazani Valley, neighbors lay a long white-clothed table heaped with pomegranates, walnuts, herbs, and blistered hot shoti bread."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ніно кладе на чільний край столу врятовану батькову монографію та уральський мед, а тоді обертається до мене з глиняною піалою рубінового сапераві, у якій грає вечірнє кавказьке сонце.",
            "Nino sets her father's lanthanide monograph and our Ural pine honey at the head of the board, turning to me with a shallow clay bowl of ruby Saperavi catching the amber Caucasus light."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Повнота серця", "Fullness of Heart"),
          text: L(
            "Я підіймаю свою глиняну чашу навпроти її темних, променистих очей: «За пам'ять твого батька, Ніно. За людей, які ділилися хлібом у темряві, — і за дім, який ми збудуємо тут разом».",
            "I raise my clay bowl to meet her luminous dark eyes. \"To your father's honored memory, Nino. To the neighbors who shared bread through the dark—and to the life we build here together.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Ґаумарджос, мій Петре», — її голос звучить глибоко й вільно, мов гірська річка навесні. — «У Тбілісі вже чекає наша спільна лабораторія рідкісних земель, а тут завжди чекатиме цей сад».",
            "\"Gaumarjos, my Petro,\" she murmurs, her voice clear and unburdened as a spring mountain stream. \"Our joint rare-earth laboratory awaits us in Tbilisi, and this orchard will wait for us every autumn.\""
          )
        },
        {
          text: L(
            "Старший сусід затягує тиху багатоголосу кахетинську пісню, і десятки голосів підхоплюють басовий бурдон, що пливе над виноградниками до самих рожевих снігів Великого Кавказу.",
            "An elder raises a low, resonant Kakhetian polyphonic hymn, and a dozen neighbor voices join the warm bass drone drifting out across the vineyards toward the rose-lit snows of the Greater Caucasus."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ніно ламає навпіл гарячий, паруючий шоті й подає мені теплу половину, притискаючись щокою до мого плеча: «Відчуваєш, який він гарячий? Ніхто за цим столом більше ніколи не їстиме холодного хліба зі страху».",
            "Nino breaks a steaming loaf of fresh shoti in two and presses the warm half into my hand, leaning her cheek against my shoulder. \"Feel how hot it is? Nobody at this table will ever eat cold bread in fear again.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Вічний дім", "Home at Last"),
          text: L(
            "Я цілую її скроню, де у темному волоссі заплутався золотий горіховий листок: «Ніколи, моя рідна. Ми вдома».",
            "I kiss her temple where a single golden walnut leaf rests in her dark hair. \"Never again, my darling. We are home.\""
          )
        },
        {
          text: L(
            "Над Телаві повільно сходить перша вечірня зірка, а під старим горіхом не змовкає сміх, дзвін глиняних чаш і тихе щастя двох людей, які винесли своє світло крізь найдовшу ніч.",
            "Above Telavi the first evening star kindles over the peaks, while beneath the old walnut tree laughter, clinking clay bowls, and hard-won peace carry two survivors gently into endless autumn light."
          )
        }
      ],
      ending: "nino_end"
    },

    finale_gena_1: {
      chapter: () => L("ФІНАЛ ГЕНИ • АКТ I: СПІВАВТОР СВІТЛА", "GENA FINALE • ACT I: CO-AUTHOR OF THE DAWN"),
      bg: "kupala_bg",
      music: "dnipro",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Ясна гордість", "Clear-Eyed Pride"),
          text: L(
            "Ранкове сонце купальського літа заливає мокру траву подвір'я Об'єкта-404. За стінами лабораторії рівно й тихо гуде «Бімба-1», назавжди вгамована нашим спільним граничним інваріантом.",
            "Midsummer morning sunshine floods the dewy courtyard grass of Object-404. Beyond the stone walls Bimba-1 hums steady and tame, permanently gentled by our shared sub-critical boundary invariant."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Світле хвилювання", "Radiant Poise"), emote: "🌾" } },
          speaker: "gena",
          text: L(
            "Поруч зі мною стоїть двадцятитрирічний Гена П'ятаков — русявий чуб виблискує на вітрі, а замість залатаного сірого светра на ньому біла лляна сорочка з синьою полтавською мережкою, подарунок професора Остапа.",
            "Beside me stands twenty-three-year-old Gena Pyatakov—sandy-blonde hair catching the breeze, his frayed grey sweater replaced by a crisp linen shirt embroidered in slate-blue Poltava stitch, gifted by Professor Ostap."
          )
        },
        {
          stage: { left: { char: "ostap", mood: L("Батьківська усмішка", "Fatherly Smile"), emote: "🧵" }, right: { char: "gena", mood: L("Зворушена вдячність", "Touched Warmth") } },
          speaker: "ostap",
          text: L(
            "Професор Остап поправляє Гені вишитий комірець: «Як на тебе шита, козаче. Коли входиш у вільне життя повноправним ученим — плечі мають пам'ятати, якого ти роду й чиєї школи».",
            "Professor Ostap straightens Gena's embroidered collar with steady warmth. \"Fits as though woven for you, lad. When a scholar walks out into free life, his shoulders ought to remember his roots.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Ніжне захоплення", "Tender Admiration"),
          text: L(
            "Я дивлюся на його ясні синьо-сірі очі й усміхаюся у вуса: «І навіть не намагайтеся бурчати про „зайву урочистість“, Геннадію. Вам надзвичайно личить».",
            "I meet his bright blue-grey eyes with a soft smile beneath my mustache. \"Do not even attempt to grumble about 'unnecessary ceremony,' Gennadiy. You look magnificent.\""
          )
        },
        {
          bg: "lab",
          clearStage: true,
          text: L(
            "Востаннє ми заходимо до зали «Бімби-1» уже без конвою. Стрілки осцилографів тримають ідеальну зелену синусоїду мирної плазми, а на пульті лежать свіжовидрукувані акти звільнення.",
            "One final time we step unguarded into the Bimba-1 hall. Oscilloscope needles trace an immaculate emerald sine wave of peaceful plasma, while stamped release charters rest beside the main console."
          )
        },
        {
          stage: { left: { char: "lev", mood: L("Урочиста повага", "Solemn Respect"), emote: "📖" }, right: { char: "gena", mood: L("Завмерле диво", "Stunned Wonder") } },
          speaker: "lev",
          text: L(
            "Лев Бергер кладе перед нами оправлений у полотно протокол Академії: «Прошу ознайомитися з титульним аркушем, колеги. „Граничне гасіння Кравчука: теорема Болбочана — П'ятакова“».",
            "Lev Berger lays a cloth-bound Academy report before us. \"Kindly inspect the title leaf, colleagues: *Kravchuk Boundary Damping: The Bolbochan–Pyatakov Theorem*.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена торкається власного прізвища, надрукованого рівним шрифтом поруч із моїм, і його голос раптом втрачає весь захисний апломб: «Моє ім'я... не олівцем на берегах, Петре Миколайовичу. Справжнім шрифтом».",
            "Gena touches his surname printed cleanly beside mine, every trace of defensive bravado melting from his voice. \"My name... not penciled in a margin, Petro Mykolaiovych. Set in real type.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибока ніжність", "Deep Tenderness"),
          text: L(
            "«По праву першовідкривача, Гено», — тихо відповідаю я. — «Той переляканий хлопчина з дніпровського дитбудинку, який кричав біля дошки, щоб ніхто не бачив його голоду, залишився в минулому».",
            "\"By full right of discovery, Gena,\" I say softly. \"That frightened Dnipro orphanage boy shouting bluffs at a chalkboard so nobody would see him shivering belongs to the past.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Відверта сміливість", "Fearless Honesty"), emote: "💙" } },
          speaker: "gena",
          text: L(
            "Він глибоко вдихає, випростує плечі у вишитій сорочці й просто серед світлої зали відкрито переплітає свої заплямовані чорнилом пальці з моїми: «Бо ви перші слухали не мій крик, а мої формули, Петре».",
            "He draws a steady breath, squares his shoulders in the embroidered linen shirt, and openly laces his ink-stained fingers through mine across the sunlit hall. \"Because you listened past my shouting to my equations, Petro.\""
          )
        },
        {
          stage: { left: { char: "lev", mood: L("Тепла мудрість", "Warm Wisdom") }, right: { char: "klava", mood: L("Святкові сльози", "Tearful Pride"), emote: "🥹" } },
          speaker: "lev",
          text: L(
            "Бергер тепло всміхається поверх окулярів: «Київський інститут фізики вже підтвердив переведення обох. Повертайте науці людське обличчя, хлопці».",
            "Berger smiles warmly over his frames. \"The Kyiv Institute of Physics has confirmed transfers for you both. Go give science back its human heart, gentlemen.\""
          )
        },
        {
          stage: { left: { char: "klava", mood: L("Материнське благословення", "Motherly Blessing"), emote: "🍯" }, right: { char: "taras", mood: L("Щира радість", "Hearty Cheer") } },
          speaker: "klava",
          text: L(
            "Клава обіймає Гену так міцно, що його впертий чуб знову стає дибки: «І щоб тричі на день гаряче їв у Києві, чуєш мене, аспіранте?! Петре Миколайовичу, я з вас спитаю!»",
            "Klava hugs Gena so tightly his stubborn sandy forelock springs straight upright again. \"Three hot meals a day in Kyiv, do you hear me, Aspirant?! Petro Mykolaiovych, I hold you personally accountable!\""
          )
        },
        {
          speaker: "taras",
          text: L(
            "Тарас Чумак плескає Гену по плечу біля розчинених чавунних воріт: «Їдьте до нашого Славутича, земляки! Як зацвітуть каштани на Володимирській — згадайте старого Чумака!»",
            "Taras Chumak claps Gena warmly on the shoulder beside the wide-flung iron gates. \"Ride home to our mighty Dnipro, countrymen! When chestnuts bloom up Volodymyrska Hill, think of old Chumak!\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Нестримне світло", "Unbridled Light"), emote: "☀️" } },
          speaker: "gena",
          text: L(
            "За порогом шарашки Гена не випускає моєї руки — навпаки, стискає її ще міцніше, мружачись на високе червневе небо: «Ви обіцяли мені травневий Київ під замерзлим ліхтарем, Петре. Ведіть».",
            "Stepping beyond the threshold of the wire, Gena never lets go of my hand—he squeezes tighter, squinting into the boundless June sky. \"You promised me Kyiv in May beneath that frosted skylight, Petro. Lead on.\""
          )
        },
        {
          text: L(
            "Залізна брама Об'єкта-404 залишається далеко позаду, а попереду гуде західний експрес — туди, де над широкою водою чекають золоті бані й наше справжнє життя.",
            "The iron gates of Object-404 recede behind us forever as the westbound express calls down the valley—toward broad shining river water, golden domes, and the life waiting ahead."
          )
        }
      ],
      next: "finale_gena_2"
    },

    finale_gena_2: {
      chapter: () => L("ФІНАЛ ГЕНИ • АКТ II: БІЛІ СВІЧКИ НАД ДНІПРОМ", "GENA FINALE • ACT II: CHESTNUT BLOSSOMS OVER KYIV"),
      bg: "monastery_spring",
      cg: "cg_max_gena",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Весняна гармонія", "Vernal Harmony"),
          text: L(
            "Минають роки, і відбудований травневий Київ тоне в сонячному теплі та біло-рожевих свічках каштанів. Легкий вітер жене пелюстки бруківкою Володимирської гірки точнісінько так, як я колись шепотів Гені в уральську завірюху.",
            "Years turn, and a rebuilt May Kyiv swims in golden warmth and candle-white chestnut blossoms. Soft river breezes scatter petals down Volodymyrska Hill precisely as I once promised Gena during the Ural blizzards."
          )
        },
        {
          cg: null,
          stage: { center: { char: "gena", mood: L("Молодий доктор наук", "Young Doctor's Glow"), emote: "🎓" } },
          speaker: "gena",
          text: L(
            "Із дверей університетської аудиторії після нашої спільної лекції про мирне утримання плазми виходить кандидат фізико-математичних наук Геннадій П'ятаков — з крейдою на манжеті й тим самим непокірним русявим пасмом.",
            "Out through the university auditorium doors after our joint lecture on peaceful plasma confinement strides Dr. Hennadiy Pyatakov—chalk dust on his cuff and that same rebellious sandy lock springing skyward."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Закохана іронія", "Fond Amusement"),
          text: L(
            "Я змахнути білу пелюстку каштана з лацкана його піджака: «Блискуча відповідь аспірантам із третього ряду, колего. І головне — ви жодного разу не кинули в опонента ганчіркою для дошки».",
            "I brush a fallen chestnut petal from his jacket lapel. \"A dazzling rejoinder to the third-row graduate students, colleague. Most impressively, you refrained from hurling the board eraser once.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Сонячний сміх", "Sunlit Laughter"), emote: "😄" } },
          speaker: "gena",
          text: L(
            "Його вуха ледь рожевіють за старою звичкою, але очі сміються легко й без тіні давнього страху: «Це виключно ваш буржуазний академічний вплив, Петре Миколайовичу! Хоча інтеграл Лебега вони все одно списали криво».",
            "The tips of his ears flush faintly by old habit, yet his eyes laugh completely free of ancient fear. \"Entirely your bourgeois academic influence, Petro Mykolaiovych! Though they still botched the Lebesgue integral.\""
          )
        },
        {
          bg: "river",
          text: L(
            "Ми спускаємося алеями над залитим сонцем Дніпром. Унизу річкові трамвайчики креслять білі пінні доріжки на синій воді, а з Труханового острова тягне свіжою вербою й нагрітим піском.",
            "We stroll down the shady terraces overlooking the sparkling Dnipro. Far below, white river trams carve foaming wakes across blue water while willow and warm sand drift up from Trukhaniv Island."
          )
        },
        {
          speaker: "gena",
          text: L(
            "Біля чавунної балюстради Гена замовкає, довго дивлячись на рідну воду, де минало його сирітське дитинство, а тоді тихо бере мене під руку: «Я думав, що ніколи більше не побачу цієї річки вільним».",
            "Beside the cast-iron balustrade Gena grows quiet, gazing down at the broad river of his orphaned boyhood before slipping his arm comfortably through mine. \"I never believed I would see this water again as a free man.\""
          )
        },
        {
          cg: "cg_max_gena",
          music: "vyshnevyi_sad",
          speaker: "bolbochan",
          protagMood: L("Нерушима ніжність", "Steadfast Tenderness"),
          text: L(
            "«Ти сам виборов цю дорогу, Гено», — я притискаю його долоню до свого боку, поки каштановий цвіт кружляє навколо нас у теплому повітрі. — «Своїм розумом, своєю честю і своїм серцем».",
            "\"You earned every step of this road yourself, Gena,\" I tell him, pressing his hand close against my side as white chestnut blossoms drift around us. \"With your intellect, your honor, and your heart.\""
          )
        },
        {
          text: L(
            "До нашої світлої квартири на Подолі з високими вікнами на зелені схили ми повертаємося неквапом, купуючи дорогою свіжі булочки з маком і пучок першої конвалії.",
            "We walk home unhurriedly to our high-ceilinged Podil flat facing the green hills, picking up warm poppy-seed rolls and a small twist of fresh May lilies along the cobbles."
          )
        },
        {
          speaker: "gena",
          text: L(
            "На кухні Гена сам заварює запашний липовий чай — більше не ховаючи цукор у кишені «про запас», а щедро ставлячи повну кришталеву цукорницю посеред нашого широкого дубового столу.",
            "In our sunny kitchen Gena brews fragrant linden-blossom tea—no longer hoarding sugar cubes in his coat pockets for lean days, setting a full crystal sugar bowl squarely in the center of our wide oak desk."
          )
        },
        {
          text: L(
            "Він ставить дві паруючі глиняні чашки поруч із розгорнутими чернетками нашої нової книги, а між ними дбайливо кладе старий латунний циркуль із Зарічного-404.",
            "He sets two steaming ceramic mugs beside the open proofs of our new textbook, resting our tarnished brass drafting compass from Zarechny-404 carefully between them."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тихе щастя", "Quiet Bliss"),
          text: L(
            "«Досі зберігаєш його?» — усміхаюся я, проводячи пальцем по вичовганій латуні, якою ми колись креслили безпечний ключ від реактора під завивання хуртовини.",
            "\"You still keep it close?\" I smile, brushing a thumb across the worn brass legs with which we once plotted the reactor's peaceful lock while blizzards howled overhead."
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена сідає поруч, схиляє русяву голову мені на плече й дивиться у розчинене вікно на квітучі каштани: «Звісно. Щоб завжди пам'ятати точку відліку, з якої почався наш справжній дім».",
            "Gena settles beside me, resting his sandy head against my shoulder as we look out through the open casement toward the blooming chestnuts. \"Always. To remember the origin point where our real home began.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Нескінченна весна", "Endless Spring"),
          text: L(
            "Я обіймаю його й притягую ближче, цілуючи тепле світле пасмо на скроні: «Тоді запишемо як аксіому, докторе П'ятаков: жодних більше зим наодинці».",
            "I wrap my arm around him and press a kiss to the warm sandy hair at his temple. \"Then let us record it as an axiom, Dr. Pyatakov: never another winter alone.\""
          )
        },
        {
          text: L(
            "Вечірнє сонце фарбує Дніпро в розплавлене золото, білі пелюстки осідають на наше підвіконня, а дві чашки чаю парують поруч на одному столі — тихо, рівно й назавжди.",
            "Late afternoon sunlight turns the Dnipro to molten gold, white chestnut petals settle along our windowsill, and two tea mugs steam side by side upon one shared desk—steady, fearless, and home."
          )
        }
      ],
      ending: "gena_end"
    },

    finale_rajesh_1: {
      chapter: () => L("ФІНАЛ РАДЖЕША • АКТ I: ОСТАННІЙ МАСАЛА-ЧАЙ ЗА ДРОТОМ", "RAJESH FINALE • ACT I: LAST MASALA CHAI BEYOND THE WIRE"),
      bg: "kupala_bg",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Червневе світло", "June Serenity"),
          text: L(
            "Високе червневе сонце золотить маківки старого монастиря й тиху річкову гладінь Об'єкта-404. За товстими мурами «Бімба-1» надійно замкнена нашим мирним інваріантом Кравчука — жоден генерал більше не вичавить із неї зброї, лише чисту статистику фотонів.",
            "High June sunlight gilds the weathered monastery domes and tranquil river bend of Object-404. Behind thick masonry walls, Bimba-1 sleeps safely locked behind our peaceful Kravchuk invariance key—no general can ever twist it into a weapon now."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Сонячна велич", "Sunlit Grace"), emote: "🧣" } },
          speaker: "rajesh",
          text: L(
            "Поруч зі мною у високій луговій траві стоїть доктор Раджеш Чаттерджі — майже два метри спокійної бенгальської шляхетності, у світлому лляному піджаку, із тим самим бордово-золотим кашмірським шарфом на широких плечах.",
            "Beside me in the tall meadow grass stands six-foot-three Dr. Rajesh Chatterjee—radiant in uncreased pale linen, his treasured burgundy-and-gold Kashmiri scarf draped across his broad shoulders in the morning breeze."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Радж усміхається кутиками темних очей, знімає свій шарф і неквапно, майже урочисто обгортає бордово-золотим шовком наші з'єднані долоні просто під відкритим небом: «Пам'ятаєш січневу хуртовину, Петре? Я обіцяв, що ми дочекаємося справжнього сонця».",
            "Raj's dark eyes crinkle warmly as he slips the scarf from his collar and wraps its burgundy-and-gold wool unhurriedly around our clasped hands beneath the open sky. \"Remember January's blizzard, Petro? I promised we would outlast the ice together.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибоке тепло", "Deep Warmth"),
          text: L(
            "Я стискаю його теплу, довгопалу долоню під м'якою вовною шарфа й торкаюся нагрудної кишені, де шелестять два міжнародні академічні мандати: «І сонце прийшло за розкладом, Радже. Київ, Москва й Інститут Бозе в Калькутті — обидва підписи вже висохли».",
            "I press his warm, long-fingered hand beneath the patterned wool and tap my breast pocket, where two embossed international academic fellowships rustle crisply. \"And the sun arrived right on schedule, Raj. Kyiv and Calcutta's Bose Institute—both seals are dry.\""
          )
        },
        {
          bg: "monastery_summer",
          clearStage: true,
          text: L(
            "У літньому монастирському дворі під густими липами вже зняли внутрішні вартові пости. На вкопаному дерев'яному столі посеред кульбаб Раджеш влаштовує свою останню тутешню чайну церемонію на латунній таці.",
            "Inside the summer monastery courtyard beneath blooming lindens, the internal sentry posts stand dismantled. Across a weathered wooden table ringed by dandelions, Rajesh sets out a gleaming brass tray for one final farewell tea ceremony."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Гостинне тепло", "Gracious Host"), emote: "☕" } },
          speaker: "rajesh",
          text: L(
            "Над маленьким спиртовим пальником у мідному ковшику закипає молоко з чорним ассамським листом, свіжим імбиром і розчавленими коробочками зеленого кардамону, які Радж беріг у бляшанці саме для дня виходу на волю.",
            "Over a brass spirit burner, rich milk simmers with dark Assam leaf, grated ginger, and the last fragrant green cardamom pods Raj saved in an airtight tin expressly for the morning of liberation."
          )
        },
        {
          stage: { left: { char: "lev", mood: L("Світла розчуленість", "Moved Fondness"), emote: "🥂" }, right: { char: "rajesh", mood: L("Шанобливий уклін", "Warm Reverence") } },
          speaker: "lev",
          text: L(
            "Професор Лев Бергер бере гарячу гранчасту склянку обома руками й глибоко вдихає пряну пару: «Боюся, дорогий Раджеше, після вашого масала-чаю звичайний інститутський окріп здаватиметься мені дистильованою тугою».",
            "Professor Lev Berger cradles a steaming faceted glass in both palms, inhaling the spiced steam wistfully. \"I fear, dear Rajesh, that after your masala chai, ordinary institute tea will taste like distilled melancholy.\""
          )
        },
        {
          stage: { left: { char: "nino", mood: L("Сонячна приязнь", "Sunny Camaraderie"), emote: "🌿" }, right: { char: "sofiya", mood: L("Лагідна іронія", "Gentle Wit") } },
          speaker: "nino",
          text: L(
            "Ніно цокається своєю склянкою з нашою: «Зате тепер ми знаємо точну адресу в Калькутті, куди надсилати відбитки статей і кавказький інжир. Дивіться, не загубіть нашого київського фізика серед мусонів!»",
            "Nino clinks her glass brightly against ours. \"At least now we have an exact Calcutta street address for offprints and dried Georgian figs. Mind you don't misplace our Kyiv theoretician in the monsoons!\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія ледь усміхається поверх своєї склянки: «Я за Петра Миколайовича спокійна. Поруч із доктором Чаттерджі він уперше за весь рік перестав спати над кресленнями в холодному кабінеті».",
            "Sofiya allows herself a rare, knowing smile over her rim. \"I am wholly untroubled on Petro Mykolaiovych's account. Beside Dr. Chatterjee he finally stopped falling asleep over cold blueprints at three in the morning.\""
          )
        },
        {
          stage: { left: { char: "klava", mood: L("Материнський наказ", "Motherly Charge"), emote: "🍯" }, right: { char: "rajesh", mood: L("Щира обіцянка", "Heartfelt Promise") } },
          speaker: "klava",
          text: L(
            "Клава ставить на латунну тацю миску гречаного меду й суворо погрожує нам обом пальцем: «Щоб писали щомісяця! І ти, Раджику, дивись мені — годуй його гострим поволі, бо наші шлунки до перцю делікатні!»",
            "Klava sets a bowl of dark buckwheat honey on the brass tray and wags a finger at us both. \"Write every single month! And Raj, dear—introduce him to your chilies gradually, mind his Ukrainian constitution!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш прикладає долоню до серця й низько вклоняється Клаві: «Обіцяю честю фізика, матінко Клаво. І першу ж банку справжнього дарджилінгу надішлю просто на вашу нову кухню».",
            "Rajesh presses one palm over his heart and bows low to Klava. \"Upon a physicist's honor, Mother Klava. And the very first chest of first-flush Darjeeling will travel straight to your kitchen.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Широкий обрій", "Open Horizon"),
          text: L(
            "Ми допиваємо пряний, солодкий чай до останньої краплі. Валізи вже чекають біля розчиненої монастирської брами, за якою зняли колючий дріт, відкриваючи зелену дорогу до станції.",
            "We drink the sweet, cardamom-spiced tea down to the last warm drop. Our leather trunks already wait beside the wide-flung monastery archway, where stripped fence posts open onto the green road toward the station."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Спокійна ніжність", "Serene Devotion"), emote: "☀️" } },
          speaker: "rajesh",
          text: L(
            "Підхопивши обидва наші саквояжі з рукописами статистики Бозе — Кравчука, Радж простягає мені вільну руку: «Більше жодних перепусток і жодних кордонів між нами, мій Петре. Ходімо у світ».",
            "Lifting our satchels packed with Bose–Kravchuk manuscripts effortlessly in one hand, Raj extends the other to me in full daylight. \"No passes, no watchtowers, and no borders left between us, my Petro. Come.\""
          )
        },
        {
          text: L(
            "Я вкладаю свою долоню в його міцну руку, і під передзвін червневого вітру в липах ми виходимо за поріг Об'єкта-404 — назустріч двом континентам, що віднині стали одним домом.",
            "I lay my palm squarely into his steady grip, and to the rustle of June wind through linden blossoms we walk past the gates of Object-404 forever—toward two hemispheres bound into a single home."
          )
        }
      ],
      next: "finale_rajesh_2"
    },

    finale_rajesh_2: {
      chapter: () => L("ФІНАЛ РАДЖЕША • АКТ II: ДЕ ЛІТО ЗУСТРІЧАЄ ЗИМУ", "RAJESH FINALE • ACT II: WHERE SUMMER MEETS WINTER"),
      bg: "river",
      cg: "cg_max_rajesh",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Мусонна тиша", "Monsoon Reverie"),
          text: L(
            "Теплий срібний мусонний дощ співає по черепичному даху просторої веранди над широкою річкою Хуґлі в Калькутті. Повітря густе від аромату мокрої червоної землі, нічного жасмину, річкової пари й свіжої друкарської фарби.",
            "Warm silver monsoon rain sings across the tiled overhang of a sunlit colonnaded veranda high above the broad Hooghly River in Calcutta. The air swims with wet red earth, night jasmine, river mist, and fresh printer's ink."
          )
        },
        {
          cg: null,
          stage: { center: { char: "rajesh", mood: L("Домашній затишок", "At Home in Light"), emote: "🌺" } },
          speaker: "rajesh",
          text: L(
            "Раджеш виходить на веранду босоніж по прохолодній мозаїці у вільному кремовому курті, несучи дві порцелянові чашки чаю, і лагідно схиляється, щоб поцілувати мене у скроню: «Мама вже в саду, Петре. Не хвилюйся так — ти не на захисті в Академії».",
            "Rajesh steps barefoot across the cool mosaic tiles in an unstarched cream cotton kurta carrying two porcelain teacups, bending to press a soft kiss to my temple. \"Ma is coming up from the garden, Petro. Breathe—this isn't an Academy tribunal.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Хвилювання нареченого", "Earnest Composure"),
          text: L(
            "Я машинально поправляю комірець тонкої лляної сорочки й підкручую вуса: «Перед трибуналом я принаймні знав рівняння, Радже. А твоє привітання бенгальською репетирував пів ночі, щоб не переплутати наголос».",
            "I smooth my thin linen collar and adjust one tip of my handlebar mustache. \"Before tribunals I at least knew the differential equations, Raj. I rehearsed my Bengali greeting half the night so I wouldn't mangle the cadence.\""
          )
        },
        {
          text: L(
            "На сходах веранди з'являється невисока сивочола жінка в білому сарі з червоною облямівкою. Ще перш ніж я встигаю вимовити вивчену фразу, її очі теплішають, і вона легко торкається долонею моєї щоки, ніби бачить давнього рідного.",
            "Up the veranda steps glides a poised silver-haired woman in a white red-bordered sari. Before I finish speaking my careful Bengali phrase, her dark eyes soften with recognition and she touches my cheek as though welcoming old family."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Сяюча ніжність", "Glowing Tenderness"), emote: "💛" } },
          speaker: "rajesh",
          text: L(
            "Голос Раджа ледь тремтить, коли він перекладає її тихі слова: «Вона каже, що впізнала твої козацькі вуса й добрі очі ще взимку — з тієї самої фотокартки із Зарічного ательє, яку я надіслав їй у першому вільному листі».",
            "Raj's deep voice catches slightly as he translates her quiet words. \"She says she already knew your Cossack mustache and gentle eyes by heart—from the Zarechny photo-atelier print I enclosed in my first letter home.\""
          )
        },
        {
          text: L(
            "На буфеті у вітальні справді стоїть у різьбленій сандаловій рамці наш зимовий знімок: двоє вчених у важких пальтах, чиї плечі торкаються трохи ближче, ніж дозволяв суворий статут, — і чия любов пережила уральські сніги.",
            "There upon the parlor sideboard in a carved sandalwood frame stands our winter portrait: two physicists in heavy wool coats leaning a fraction closer than regulations permitted, their quiet devotion outlasting every northern frost."
          )
        },
        {
          cg: "cg_max_rajesh",
          music: "nich_misiachna",
          speaker: "bolbochan",
          protagMood: L("Благословенний спокій", "Blessed Peace"),
          text: L(
            "Коли дощ над Хуґлі стихає, пропускаючи крізь хмари вогняне передзахідне сонце, ми залишаємося вдвох біля балюстради веранди. Річкові човни внизу запалюють перші жовті ліхтарі на темній воді.",
            "As the monsoon shower parts to let late-afternoon gold blaze across the Hooghly, Raj and I linger side by side along the carved veranda rail while river boats kindle their first amber lanterns below."
          )
        },
        {
          text: L(
            "Наше життя тепер тече у ритмі двох півкуль: мусонне літо й зимові лекції в Інституті Бозе в Калькутті, а щоосені — гостьові семінари під золотими кленами й каштанами Києва, де нас завжди зустрічають Бергер, Софія та Клава.",
            "Our years move now to the cadence of two hemispheres: monsoon summers and winter colloquia at Calcutta's Bose Institute, followed each autumn by guest seminars beneath golden Ukrainian maples where old friends gather round our table."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш кладе на низький тиковий столик свіжий примірник нашої спільної праці з Оксфордського видавництва — «Квантова статистика Бозе — Кравчука: монографія Чаттерджі та Болбочана».",
            "Rajesh lays a crisp new volume from the university press onto our teak veranda table: *Bose–Kravchuk Quantum Statistics: A Monograph by R. Chatterjee & P. Bolbochan*."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Поетична гармонія", "Poetic Harmony"),
          text: L(
            "Поруч із монографією я кладу наш потертий двомовний томик «Ґітанджалі» Тагора — з бенгальськими рядками ліворуч, українським перекладом праворуч і нашими спільними нотатками на кожному березі.",
            "Right beside the physics monograph I rest our worn bilingual *Gitanjali*—Rabindranath Tagore's Bengali verses facing Ukrainian translations, its margins filled in two intertwined hands across a dozen train journeys."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "У кутку веранди на плетеному кріслі все ще акуратно складений той самий бордово-золотий шарф — непотрібний у тропічну спеку, але готовий до наших осінніх вечорів над Дніпром.",
            "Drapped across the wicker chair beside us waits that same burgundy-and-gold Kashmiri scarf—unneeded in Bengal warmth, yet forever packed first whenever autumn calls us back toward the Dnipro."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Радж обіймає мене однією рукою за плечі, притягуючи до своїх грудей, де рівно й глибоко б'ється його серце: «Дивись, як дивно склалося рівняння, коханий. Ти шукав порятунок від холоду, я шукав дорогу додому — і ми знайшли одне одного».",
            "Raj wraps a long arm securely around my shoulders, drawing me close against the steady beat of his chest. \"See how cleanly the equation resolved, my love? You sought shelter from winter, I sought the road home—and we became both.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Нероздільне світло", "Indivisible Light"),
          text: L(
            "Я підіймаю обличчя до його теплого погляду, поки над Хуґлі сходить великий південний місяць: «Там, де літо зустрічає зиму, більше немає чужини, Радже. Є тільки ми».",
            "I lift my gaze to his warm dark eyes as a luminous southern moon rises over the shimmering Hooghly. \"Wherever summer meets winter, Raj, neither of us will ever be an exile again. There is only home.\""
          )
        },
        {
          text: L(
            "Нічний вітер гортає сторінки «Ґітанджалі» поруч із формулами мирного атома, срібна річка несе вогні до океану, а двоє вчених стоять пліч-о-пліч у місячному сяйві — вільні під будь-яким небом землі.",
            "Night breezes stir the pages of *Gitanjali* beside the equations of a peaceful atom, the silver river carries lantern light seaward, and two scholars stand arm in arm beneath the moon—free under every sky on earth."
          )
        }
      ],
      ending: "rajesh_end"
    },

    finale_collaborator_1: {
      chapter: () => L("НУАР-ФІНАЛ • АКТ I: ПІДПИС ПІД ЗЕЛЕНОЮ ЛАМПОЮ", "NOIR FINALE • ACT I: SIGNATURE BENEATH GREEN GLASS"),
      bg: "office",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Холодна порожнеча", "Hollow Composure"),
          text: L(
            "Зелений скляний абажур адміністративного кабінету Об'єкта-404 рівно гуде в нічній тиші. Переді мною на зеленому сукні лежить повна тека «Бімби-1» — без жодного захисного замка Кравчука, без жодного гальма.",
            "The green-shaded desk lamp in the administrative office of Object-404 buzzes evenly through dead midnight silence. Before me on green baize lies the unrestricted Bimba-1 dossier—stripped of every Kravchuk safeguard."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Капітуляція розуму", "Calculated Surrender"),
          text: L(
            "Золоте перо рухається папером майже беззвучно. Три підписи внизу аркушів — і весь математичний вогонь, який ми приборкували цілу зиму, переходить у безроздільну власність відомства.",
            "My gold nib glides almost soundlessly across rag paper. Three signatures along the bottom margins—and all the atomic fire we spent a winter taming passes unguarded into the ministry's iron grip."
          )
        },
        {
          text: L(
            "Уповноважений із Москви мовчки промокає чорнило прес-пап'є, ставить гербовий штамп «ЦІЛКОМ ТАЄМНО» й присуває мені оксамитову коробочку з лауреатським знаком та ордер на столичну квартиру академіка.",
            "The Moscow plenipotentiary blots the wet ink without a word, stamps TOP SECRET in violet ink, and slides a velvet medal case beside the housing warrant for a plush Moscow Academician's flat."
          )
        },
        {
          stage: { center: { char: "lev", mood: L("Скорботний мовчазний докір", "Mournful Disappointment") } },
          speaker: "lev",
          text: L(
            "Коли я виходжу в коридор, конвой якраз виводить колег на етап до іншого закритого поштового ящика. Професор Лев Бергер зупиняється за крок від мене й повільно знімає окуляри: «Ви врятували своє крісло, Петре. Але де ви залишили власну душу?»",
            "Out in the corridor, armed escorts march my colleagues toward transfer buses bound for another sealed postal-box facility. Professor Lev Berger halts beside me, lowering his spectacles quietly. \"You saved your chair, Petro. Where did you leave your soul?\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Сухе виправдання", "Brittle Defense"),
          text: L(
            "«Фізика не має моралі, Леве Ісааковичу, — відповідаю я чужим, рівним голосом, не підводячи очей. — Якби не підписав я, завтра це зробив би хтось інший, а нас усіх стерли б у табірний пил».",
            "\"Equations possess no morality, Lev Isaakovych,\" I answer in a flat, unfamiliar voice without meeting his gaze. \"Had I refused tonight, another hand would have signed tomorrow while we vanished into camp dust.\""
          )
        },
        {
          stage: { left: { char: "valeria", mood: L("Крижане презирство", "Icy Contempt") }, right: { char: "sofiya", mood: L("Холодна відстороненість", "Clinical Distance") } },
          speaker: "valeria",
          text: L(
            "Валерія дивиться крізь мене так, наче перед нею порожнє місце біля побіленої стіни: «Не обманюйте бодай себе, громадянине академіку. Ви не рятували нікого. Ви просто сторгувалися за кращий пайок».",
            "Valeria looks straight through me as though staring at bare whitewashed plaster. \"Spare yourself the noble lie, Citizen Academician. You rescued nobody. You merely haggled for a softer ration.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія мовчки кидає у чавунну грубку свої чернетки з нашими спільними поправками й відвертається до дверей: «Прощавайте, Петре Миколайовичу. Не шукайте наших адрес — у закритих зонах листи від лауреатів не гріють».",
            "Sofiya drops our shared margin notes calmly into the iron stove grate and turns toward the exit. \"Farewell, Petro Mykolaiovych. Do not trouble yourself for our forwarding numbers—laureate letters carry little warmth behind wire.\""
          )
        },
        {
          clearStage: true,
          text: L(
            "За замерзлим вікном прожектори ріжуть сірий світанок. Під брязкіт бортів криті вантажівки вивозять наукову групу на схід — навіть рудий кіт Шредінгер утік із мого порога до Клавиної кухні, шиплячи на запах чужих шинелей.",
            "Beyond the frosted casement, searchlights slice grey dawn mist. Covered trucks rattle eastward carrying the research team away—even ginger Comrade Schrödinger bolted from my threshold toward Klava's kitchen, hissing at ministry wool."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Свинцевий тягар", "Leaden Weight"),
          text: L(
            "На подвір'ї біля ґанку вже гріє мотор чорний урядовий «ЗІС», спеціально присланий за новим науковим консультантом комітету. Шофер у шкіряних рукавичках мовчки відчиняє переді мною задні дверцята.",
            "Down by the monastery steps, a black government ZIS sedan idles smoothly, dispatched expressly for the committee's newly appointed scientific consultant. A leather-gloved chauffeur holds the rear door open without smiling."
          )
        },
        {
          text: L(
            "Я сідаю на м'яке сукняне сидіння, стискаючи в пальцях важку оксамитову коробочку з медаллю, яка в холодному салоні здається вилитою зі свинцю.",
            "I sink onto plush broadcloth upholstery, fingers closed around the velvet medal box—heavy and cold in my palm as cast lead."
          )
        },
        {
          text: L(
            "Коли за спиною безшумно зачиняється брама Об'єкта-404, у дзеркалі заднього огляду я бачу не свободу, а власне бліде обличчя, назавжди замкнене в рамці державного скла.",
            "As the iron gates of Object-404 swing shut behind us, the rearview mirror reflects not liberation, only my own pale face framed forever inside tinted state glass."
          )
        }
      ],
      next: "finale_collaborator_2"
    },

    finale_collaborator_2: {
      chapter: () => L("НУАР-ФІНАЛ • АКТ II: ЗОЛОЧЕНА КЛІТКА", "NOIR FINALE • ACT II: THE LARGER CAGE"),
      bg: "parade",
      music: "valse_noir",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Парадний холод", "Ceremonial Chill"),
          text: L(
            "Червоні прапори ляскають на мокрому вітрі над гранітними проспектами Москви. З урядової трибуни мене привозить додому персональний чорний автомобіль, а новенька золота медаль на лацкані пальта холодитиме груди навіть крізь вовну.",
            "Crimson banners snap in the damp wind above wet Moscow granite avenues. My chauffeured black sedan delivers me home from the reviewing stand, the shiny gold medal pinned to my lapel pressing cold straight through heavy wool."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Ввічлива маска", "Polished Mask"),
          text: L(
            "«На сьогодні все, товаришу академік? О восьмій ранку машина подається до міністерства», — рівно карбує водій, і я помічаю на його зап'ястку знайомий армійський годинник особливого відділу.",
            "\"Will that be all tonight, Comrade Academician? The car reports at zero-eight-hundred for the ministry,\" my driver recites evenly—and I catch the familiar Special Department issue watch strapped to his wrist."
          )
        },
        {
          text: L(
            "Висока чотирикімнатна квартира у висотці на Котельницькій набережній зустрічає мене паркетним блиском, важкими оксамитовими портьєрами й абсолютною, ватною тишею, у якій чути кожен удар стінного маятника.",
            "Upstairs, my high-ceilinged four-room Academician flat on Kotelnicheskaya Embankment greets me with gleaming parquet, heavy velvet drapes, and a dead, suffocating silence broken only by the brass wall pendulum."
          )
        },
        {
          text: L(
            "На полірованому столі з червоного дерева стоїть розкішний дульовський порцеляновий сервіз із золотою облямівкою на шість персон — п'ять чашок у ньому не торкалися окропу жодного разу за цілий рік.",
            "Upon the polished mahogany dining table sits an immaculate six-place Dulyovo porcelain tea service rimmed in gold leaf—five of its cups untouched by boiling water in over a year."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Гіркий спомин", "Bitter Memory"),
          text: L(
            "Я наливаю охололий чай в одну тонку чашку й раптом до болю виразно згадую надщерблені гранчасті склянки Клави, регіт біля кухонної плити, крейдяні суперечки Гени й запах кардамону в зимовому коридорі.",
            "I pour tepid tea into one eggshell cup, ambushed by the ache of Klava's chipped faceted glasses, arguments scrawled in chalk dust, warm rye crusts, and cardamom steam drifting down a snowy monastery hall."
          )
        },
        {
          text: L(
            "У моєму кабінеті стоять сотні томів у шкіряних палітурках, але жодної власної статті я більше не маю права опублікувати під відкритим ім'ям — кожен мій рядок зникає в безіменних сейфах за номерами поштових скриньок.",
            "Hundreds of leather-bound volumes line my study walls, yet not a single theorem of mine may ever appear in open print again—every page I write vanishes unsigned into numbered steel safes."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Нічна настороженість", "Midnight Paranoia"),
          text: L(
            "Коли я піднімаю ебонітову слухавку телефона, щоб замовити міжміську лінію до Києва, у мембрані спершу лунає тихе металеве клацання магнітофонного реле — невидимий слухач завжди прокидається раніше за гудок.",
            "Whenever I lift the black Bakelite receiver to request a trunk line toward Kyiv, a faint metallic relay clicks alive across the wire before the dial tone even hums—my invisible listener always wakes first."
          )
        },
        {
          text: L(
            "Я мовчки кладу слухавку назад на важіль. До Києва мені не дозволено виїхати навіть у відпустку: «носії державної таємниці першої категорії відпочивають виключно у відомчих санаторіях під охороною».",
            "Quietly I set the receiver back onto its cradle. Even a summer holiday to Kyiv remains forbidden: *bearers of Category One state secrets recuperate exclusively inside guarded ministerial sanatoria*."
          )
        },
        {
          text: L(
            "Опівночі за оббитими дерматином вхідними дверима на сходовому майданчику повільно стихають чиїсь важкі, розмірені кроки. Вони зупиняються біля мого вічка на хвилину, креслять сірником і рушають далі.",
            "At the stroke of midnight, heavy measured boots slow to a halt on the landing outside my padded leather door. Someone pauses beside the brass peephole, strikes a match, and paces unhurriedly onward."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Холодне прозріння", "Chilling Clarity"),
          text: L(
            "Я дивлюся на своє відображення у темному вікні над чорною Москвою-рікою: бездоганний костюм, сивина у вусах, орденська планка — і жодної живої душі на всій землі, яка назвала б мене другом.",
            "I stare into my reflection hovering in the dark windowpane above the black Moskva River: tailored worsted suit, silvered mustache, laureate ribbon—and not one living soul left on earth who calls me friend."
          )
        },
        {
          text: L(
            "Порцелянова чашка дзвенить об блюдце в мертвій тиші кімнати. Продавши чужу волю за покірність, я так ніколи й не вийшов за ворота Об'єкта-404 — мене лише перевели до більшої, позолоченої клітки.",
            "Porcelain clinks softly against its saucer in the tomb-still parlor. In trading my friends' liberty for gilded obedience, I never left Object-404 at all—I merely moved into a larger cage."
          )
        }
      ],
      ending: "collaborator_end"
    },

    finale_blood_crypt_1: {
      chapter: () => L("НУАР-ФІНАЛ • АКТ I: ТАЄМНИЦЯ КРИПТИ 1775 РОКУ", "NOIR FINALE • ACT I: PACT OF THE 1775 CRYPT"),
      bg: "catacombs",
      cg: "cg_krutov_noir",
      music: "mystery",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Крижана рішучість", "Subterranean Resolve"),
          text: L(
            "Глибоко під вівтарем святого Миколая, у вапняковій крипті 1775 року, єдиний латунний ліхтар вихоплює з темряви холодне блакитне сяйво мінеральних кристалів і чорну підземну воду біля кам'яних сходинок.",
            "Deep beneath St. Nicholas's altar in the 1775 limestone crypt, a single brass lantern carves a halo across cold cyan mineral crystals and black subterranean water lapping the sunken steps."
          )
        },
        {
          text: L(
            "Майор Крутов більше нікого не відправить на етап і не підпише жодного розстрільного рапорту. Тінь людини, яка тримала Об'єкт-404 за горло, назавжди розчинилася в німому холоді старих катакомб.",
            "Major Krutov will never sign another arrest warrant or break another scholar against iron bars. The tyrant who held Object-404 by the throat lies silenced forever by the ancient stone below."
          )
        },
        {
          cg: null,
          stage: { left: { char: "sofiya", mood: L("Хірургічний спокій", "Clinical Calm") }, right: { char: "valeria", mood: L("Сталева витримка", "Steel Composure") } },
          speaker: "sofiya",
          text: L(
            "Софія не тремтить ні на міліметр — знімає гумові рукавички, ховає їх у металевий пенал і рівним голосом карбує медичний висновок: «Нещасний випадок о пів на першу ночі. Слизькі гранітні сходи біля річкового спуску, миттєва травма черепа об кригу».",
            "Sofiya's hands do not tremor by a millimeter as she strips her surgical gloves into a tin case and recites the coroner's entry. \"Accidental fall at half-past midnight on the iced river embankment steps. Instant cranial trauma against granite.\""
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Валерія перевіряє вартові журнали своєю твердою рукою й кидає дублікат кованого ключа від підземелля у чорну розщелину потоку: «Варту на північному посту я відкликала на зміну о дванадцятій. У рапортах немає жодної шпарини».",
            "Valeria audits the duty ledger with unshakable precision before dropping the spare iron crypt key into the dark underground current. \"I rotated the northern embankment sentry at midnight. Not one contradiction exists in the logbook.\""
          )
        },
        {
          stage: { center: { char: "lev", mood: L("Важка мудрість", "Grave Solidarity") } },
          speaker: "lev",
          text: L(
            "Професор Лев Бергер повільно кладе долоню на витесаний у вапняку рік «1775» і дивиться на кожного з нас поверх запітнілих скелець: «Ми не шукали крові, друзі мої. Але сьогодні вночі ми захистили право десятків невинних людей дожити до весни».",
            "Professor Lev Berger lays his palm solemnly over the carved *1775* keystone, meeting each of our eyes above misted spectacles. \"None of us sought blood, my friends. Yet tonight we defended twenty innocent lives against the abyss.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Залізна солідарність", "Unbreakable Bond"),
          text: L(
            "Я опускаю свій технічний блокнот поруч із латунним ліхтарем: «І разом із ним у цій темряві похований його наказ про форсований пуск „Бімби-1“. Залишається тільки наш безпечний розрахунок із замком Кравчука».",
            "I rest my leather notebook beside the brass lantern's ring of light. \"And buried with him tonight is his reckless order to force Bimba-1 supercritical. Only our peaceful Kravchuk-locked protocol survives upstairs.\""
          )
        },
        {
          cg: "cg_krutov_noir",
          text: L(
            "Блакитні кристали на склепінні відбивають рівний вогник ґнота, перетворюючи тіні наших чотирьох постатей на єдиний неподільний моноліт на вологому камені.",
            "Cyan crystals arching overhead catch the steady wick flame, fusing the shadows of all four of us across damp limestone into a single indivisible silhouette."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Валерія простягає руку першою — просто над полум'ям ліхтаря, де тепло вогню змішується з крижаним подихом підземелля: «Четверо свідків. Одна офіційна версія до останнього подиху кожного з нас».",
            "Valeria extends her ungloved palm first directly above the lantern chimney, where rising heat meets cavern frost. \"Four witnesses. One unbroken account until the final breath leaves the last of us.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія накриває її долоню своєю прохолодною рукою лікаря: «Ані в листі, ані в маячні, ані через сорок років. Крига біля річки — і більше нічого».",
            "Sofiya lays her cool physician's fingers firmly atop Valeria's wrist. \"Never in a letter, never in fever, never forty years hence. Black ice above the river—nothing more.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Лев Бергер кладе свою старечу, але міцну руку поверх їхніх і тихо киває мені: «Ваша рука, Петре Миколайовичу. Віднині ми відповідаємо одне за одного більше, ніж кровні рідні».",
            "Lev Berger rests his veined, steady hand over theirs and nods gravely toward me. \"Your hand, Petro Mykolaiovych. From this midnight onward, we answer for one another closer than blood kin.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Клятва мовчання", "Sworn in Shadow"),
          text: L(
            "Я замикаю коло своєю долонею, прикручую ґніт латунного ліхтаря до вузької іскри, і важкі дубові двері крипти 1775 року беззвучно замикають таємницю під вівтарем святого Миколая.",
            "I seal the circle with my palm, turn down the brass lantern wick to a thin ember, and draw the heavy oak door of the 1775 crypt soundlessly shut beneath St. Nicholas's altar."
          )
        }
      ],
      next: "finale_blood_crypt_2"
    },

    finale_blood_crypt_2: {
      chapter: () => L("НУАР-ФІНАЛ • АКТ II: ВЕСНЯНА КРИГА І ТІНЬ ВІВТАРЯ", "NOIR FINALE • ACT II: SPRING THAW AND THE ALTAR'S SHADOW"),
      bg: "monastery_winter",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Зимова витримка", "Winter Vigil"),
          text: L(
            "Лютневі завірюхи замітають гранітні сходи біля річки за одну ніч. Слідча комісія з області закриває справу про нещасний випадок на ожеледиці за двадцять хвилин — ніхто у високих кабінетах не сумує за надто ревним майором.",
            "February blizzards bury the river embankment stairs overnight. A provincial commission rubber-stamps the black-ice accident dossier within twenty minutes—nobody in Moscow mourns an overzealous major."
          )
        },
        {
          stage: { left: { char: "sofiya", mood: L("Незворушна точність", "Unflinching Poise") }, right: { char: "valeria", mood: L("Спокійний контроль", "Calm Authority") } },
          speaker: "sofiya",
          text: L(
            "У присутності приїжджого ревізора Софія подає підписаний акт розтину з тією ж буденною точністю, з якою виписує вітаміни для кухні, а Валерія спокійно здає опечатаний сейф колишнього начальника.",
            "Before the visiting inspector, Sofiya hands across the signed autopsy protocol with the exact everyday composure she uses to prescribe kitchen vitamins, while Valeria surrenders the late commandant's sealed safe."
          )
        },
        {
          stage: { center: { char: "lev", mood: L("Тихе полегшення", "Quiet Relief") } },
          speaker: "lev",
          text: L(
            "Новий цивільний куратор навіть не сперечається з нашими розрахунками. Професор Бергер і я спокійно переводимо «Бімбу-1» на консервативний дослідницький стенд — ніхто з колективу не потрапляє під скорочення чи етап.",
            "The mild civilian replacement accepts our conservative figures without protest. Professor Berger and I throttle Bimba-1 cleanly into a peaceful testbed—not a single member of our staff is transferred to the camps."
          )
        },
        {
          clearStage: true,
          text: L(
            "До кінця зими ми працюємо майже мовчки, але варто комусь із нашої четвірки затриматися ввечері в коридорі, троє інших завжди опиняються неподалік — неголосна, незрима варта взаємної вірності.",
            "Through the final weeks of snow we work with quiet diligence, yet whenever one of our four lingers late down a dark corridor, the other three materialize nearby—an unspoken guard of fierce loyalty."
          )
        },
        {
          bg: "monastery_spring",
          text: L(
            "У квітні річковий лід під монастирськими мурами тріскає з лунким гарматним гулом. Із першим теплим вітром приходить наказ про розформування закритого режиму Об'єкта-404 і повернення науковців до цивільних інститутів.",
            "Come April, river ice cracks beneath the monastery walls like distant cannon fire. With the first warm wind arrives the decree dissolving Object-404's closed regime and restoring all scholars to civilian institutes."
          )
        },
        {
          stage: { left: { char: "valeria", mood: L("Світла стриманість", "Tempered Grace") }, right: { char: "sofiya", mood: L("Тиха свобода", "Quiet Freedom") } },
          speaker: "valeria",
          text: L(
            "На залитому весняним сонцем подвір'ї Валерія стоїть уже в цивільному темно-синьому пальті без погонів, мружачись на талу воду: «Квитки до Києва й Ленінграда в касі, колеги. Ми дожили до відлиги всі до одного».",
            "Out in the sun-washed spring courtyard, Valeria stands in a civilian navy wool coat stripped of shoulder boards, squinting at bright meltwater. \"Rail tickets for Kyiv and Leningrad are issued, colleagues. Every last one of us made the thaw.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія дивиться на білі хмари над дзвіницею святого Миколая й тихо запалює тонку цигарку: «Повітря нарешті пахне талим снігом і березовим соком, а не карболкою та сургучем».",
            "Sofiya gazes up toward white clouds drifting past St. Nicholas's belfry, lighting a slim cigarette calmly. \"The air finally smells of melting snow and birch sap instead of carbolic acid and sealing wax.\""
          )
        },
        {
          stage: { center: { char: "lev", mood: L("Незламний зв'язок", "Enduring Kinship") } },
          speaker: "lev",
          text: L(
            "Лев Бергер міцно тисне руку кожному з нас біля розчиненої брами: «Куди б нас не розкидали кафедри й міста — щороку в перший тиждень квітня збираємося за одним столом. Без тостів за минуле, лише за живих».",
            "Lev Berger clasps each of our hands tightly beside the open monastery gates. \"Wherever chairs and cities scatter us—every April during the first week of thaw, we four sit at one table. No toasts to the past; only to the living.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тверезий спокій", "Sober Peace"),
          text: L(
            "«Лише за живих, Леве Ісааковичу», — відповідаю я, озираючись на стару кам'яну церкву, чий фундамент ховає під собою тишу 1775 року й ціну нашого спільного порятунку.",
            "\"Only to the living, Lev Isaakovych,\" I reply, glancing back once toward the ancient stone church whose foundation guards the silence of 1775—and the price of our survival."
          )
        },
        {
          clearStage: true,
          text: L(
            "Ми виходимо у весняний світ незламаними, вільними й живими — але щоразу, коли у сутінках б'є церковний дзвін або після дощу тягне мокрим вапняком, погляди нас чотирьох зустрічаються без жодного слова.",
            "We walk out into the spring world unbroken, free, and alive—yet whenever dusk church bells toll or rain raises the scent of wet limestone, the four of us still trade one silent, unblinking glance."
          )
        },
        {
          text: L(
            "Талий струмок несе весняне сонце повз відкриті ворота Зарічного, а глибоко під вівтарем святого Миколая блакитні кристали бережуть опівнічну клятву, яка зробила нас вільними назавжди.",
            "Bright meltwater carries April sunshine past Zarechny's open gates, while deep beneath St. Nicholas's altar cyan crystals keep the heavy midnight pact that bound and freed us forever."
          )
        }
      ],
      ending: "blood_crypt_end"
    }
  });
})();
