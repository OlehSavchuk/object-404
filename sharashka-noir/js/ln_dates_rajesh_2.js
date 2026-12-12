// FULL NOVELLA-LENGTH SUNDAY WEEKEND DATES 4–6: DR. RAJESH "RAJ" CHATTERJEE
// Bilingual Ukrainian (UK) & English (EN) — Park Skating Rink, Cedar Steam Banya, Chusovaya Summer River
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // DATE 4: LANTERN MILLPOND RINK — CRICKET FOOTWORK ON URAL ICE & FIRST SNOW
    // =========================================================================
    date_rajesh_park: {
      chapter: () => L(
        "ЗАРІЧНИЙ-404 • КОВЗАНКА НА СТАВКУ: КРИКЕТНИЙ КРОК НА КРИЗІ Й ПЕРШИЙ СНІГ",
        "ZARECHNY-404 • MILLPOND RINK: CRICKET FOOTWORK ON URAL ICE & FIRST SNOW"
      ),
      bg: "skating",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Зимова київська елегантність", "Pre-War Kyiv Skating Poise"),
          text: L(
            "Над замерзлим млиновим ставком Зарічного-404 гойдаються гірлянди бурштинових лампочок, перекинуті між засніженими уральськими соснами. Навіть гарнізонна водойма під вартою намагається сьогодні вдавати старовинну київську ковзанку в «Шато-де-Флер», де крига пахне хвоєю й недільною відлигою.",
            "Strings of amber filament bulbs sway above Zarechny-404's frozen millpond, slung between snow-heavy Ural pines. Even a guarded garrison pond does its level best tonight to impersonate pre-war Kyiv's old Château-de-Fleurs skating garden, all mirror-black ice and resinous winter air."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Урочиста рішучість першопрохідця", "Solemn Pioneer Resolve"), emote: "⛸️" } },
          text: L(
            "Біля дощатого павільйону прокату височіє майже двометрова постать доктора Раджеша Чаттерджі в темно-синьому пальті й незмінному бордово-золотому вовняному шарфі. Він розглядає позичені сталеві ковзани сорок п'ятого розміру з таким благоговінням, наче це реліквія з камери Вільсона.",
            "Beside the timber skate-shed towers six-foot-three Dr. Rajesh Chatterjee in his dark wool overcoat and radiant burgundy-and-gold paisley scarf. He is inspecting a borrowed pair of size-forty-five steel skates with the reverent awe most physicists reserve for rare cloud-chamber plates."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Професоре Петре, ви стаєте свідком історичного експерименту! — його сліпуча усмішка зігріває морозні сутінки за круглими окулярами в тонкій дротяній оправі. — За двадцять вісім років між Коледж-стріт у Калькутті та туманами Кембриджа я вперше стаю на замерзлу воду, озброєний двома сталевими лезами!»",
            "\"Professor Petro, you witness a historic trial!\" His luminous smile warms the frosty dusk behind round wire-rimmed spectacles. \"In twenty-eight years between Calcutta's College Street and Cambridge's rainy fens, this is my very first attempt to walk upon frozen water shod in twin knife-blades!\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Крикетна стійка на льоду!", "Cricket Batting Stance on Ice!"), emote: "🏏" } },
          text: L(
            "Радж відважно сходить із гумової доріжки на дзеркальну кригу — і миттєво приймає бездоганну стійку відкриваючого бетсмена крикетної команди Президенсі-коледжу: коліна пружно зігнуті, лікті виставлені для відбиття м'яча, тоді як обидва ковзани починають плавно роз'їжджатися за протилежними векторами.",
            "Raj steps gallantly off the rubber mat onto the mirror-ice—and instantaneously drops into an immaculate Presidency College opening-batsman cricket stance, knees bent and elbows poised to drive a fast bowler across Eden Gardens, even as both steel blades begin migrating along opposite vectors."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Блискавичний порятунок", "Aristocratic Reflexes"),
          text: L(
            "Одним відпрацьованим ковзким кроком я підхоплюю його під лікоть і міцно притримую за стан, перш ніж перший закон Ньютона встигає повалити світило космічних променів у замет. «Докторе Чаттерджі, крикетна стійка розрахована на тертя бенгальського газону. На уральській кризі ви щойно майже винайшли поздовжній шпагат».",
            "With one practiced glide I catch him firmly by forearm and coat-waist before Newton's first law can fell six feet three inches of cosmic-ray genius into a snowbank. \"Dr. Chatterjee, a cricket crease assumes turf friction. On Ural ice you were half a second from pioneering an involuntary split.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Щирий дзвінкий сміх", "Wholehearted Laughter"), emote: "😄" } },
          speaker: "rajesh",
          text: L(
            "Радж сміється на повні груди — без жодної тіні ніяковості — тримаючись довгими пальцями у вовняних рукавицях за мій рукав. «Визнаю поразку класичної механіки! Капітан нашої університетської збірної вчив тримати удар проти крученого м'яча, але про нульовий тангенціальний опір у підручнику не було ні слова. Доручаю свій центр мас тобі, Петре!»",
            "Raj laughs aloud—utterly unembarrassed, rich and musical in the crisp air—while his mittened hands steady themselves against my lapel. \"Classical mechanics concedes defeat! My college captain drilled us against wicked leg-spin, never zero tangential resistance. I entrust my center of mass entirely to your hands, Petro!\""
          )
        },
        {
          music: "valse_noir",
          text: L(
            "Я беру обидві його руки у свої рукавиці й м'яко рушаю спиною вперед, задаючи плавний, розмірений ритм старого вальсу. Ми вислизаємо з гомінкого кола біля павільйону на дальню дугу ставка, де гілля сосен під шапками снігу схиляється над тихою бурштиновою водою з льоду.",
            "I take both of his mittened hands in mine and push off backward at the unhurried, measured cadence of an old waltz. Together we glide clear of the noisy rental shed toward the pond's far pine-bordered curve, where snow-hooded boughs lean low over pools of amber lantern light."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Знайдена рівновага", "Graceful New Stride"), emote: "✨" } },
          text: L(
            "Крок за кроком довгі, напрочуд координовані ноги Раджа вловлюють діагональний поштовх і ковзання. Його високі плечі розслабляються, рухи стають впевненими, але ні він, ні я чомусь не поспішаємо розмикати сплетені долоні, навіть коли суто фізична потреба в страхуванні давно зникає.",
            "Beat by beat, Raj's long, athletic stride discovers the diagonal push-and-glide of the edge. His tall shoulders relax into my lead, his balance growing remarkably sure—yet neither of us shows the slightest inclination to unlace our hands long after strict mechanical necessity has passed."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тепла похвала", "Warm Approval"),
          text: L(
            "«Мушу засвідчити як киянин, вирослий на дніпровських затоках, Радже: варто вам забути про захист уявних воріт — і ви ковзаєте з природженою грацією. Ще три кола, і судді присудили б вам премію за артистизм».",
            "\"Speaking as a Kyivan raised on frozen Dnipro coves, Raj: the instant you stop defending an imaginary wicket, you possess an astonishingly natural glide. Three more laps and pre-war judges would award high marks for artistic impression.\""
          )
        },
        {
          text: L(
            "З темного індигового неба починає тихо сіятися свіжий сніг — великі, невагомі пушинки повільно кружляють у конусах жовтого світла. Біля засніженого очерету Радж сповільнює хід, вивільняє одну руку й обережно підставляє темну вовняну рукавицю під падаючі зірочки.",
            "Out of the deep indigo sky fresh snow begins to sift—large, weightless flakes drifting lazily down through the warm cones of lantern light. Near the frosted reed bank Raj slows to a halt, slips one hand free, and lifts his dark wool mitten to catch a single descending star."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Дитяче зачарування", "Pure Unguarded Wonder"), emote: "❄️" } },
          speaker: "rajesh",
          text: L(
            "Він підносить рукавицю майже впритул до круглих окулярів, затамувавши подих, щоб не розтопити кристал. «Поглянь лише, Петре... Бездоганна шестипроменева дендритна симетрія! Жодного креслення, жодного верстата — лише водневі зв'язки під кутом сто чотири з половиною градуси пишуть поезію просто з повітря!»",
            "He raises the mitten close to his round spectacles, holding his breath lest it melt the crystal. \"Look at it, Petro... Flawless six-fold dendritic symmetry! No blueprint, no lathe—only hydrogen bonds at a hundred and four point five degrees composing crystal poetry out of empty air!\""
          )
        },
        {
          protagMood: L("Обеззброєна ніжність", "Disarmed Tenderness"),
          text: L(
            "Світло ліхтаря золотить тонку оправу його окулярів, густі темні вії й сніжинки, що осіли на бордово-золотому шарфі. У грудях раптом стискається тихе, забуте тепло: посеред колючого дроту й табірних зим переді мною стоїть дорослий вчений, чиєї щирої радості перед дивом світу цей мороз не пригасив ні на крихту.",
            "Lantern gold catches the thin wire of his spectacles, his dark lashes, and the flakes powdering his burgundy-and-gold scarf. Something quiet and unguarded tightens inside my chest: amid watchtowers and barrack winters stands a grown scholar whose luminous wonder at the living world has not dimmed by half a candle."
          )
        },
        {
          music: "tender",
          text: L(
            "Ми підкочуємося до чавунної жаровні з березовим жаром на дерев'яному помості й сідаємо пліч-о-пліч на обмету колоду. Радж дістає з кишені пальта потертий латунний термос і відкручує кришку — над кригою враз здіймається духмяна хмарка свіжого імбиру, зеленого кардамону й міцного дарджилінгу.",
            "We coast together to a glowing iron brazier along the timber embankment and settle shoulder to shoulder on a snow-brushed log. From his deep coat pocket Raj draws a battered brass flask; the moment he twists the cap, a fragrant plume of steeped ginger root, green cardamom, and brisk Darjeeling rises into the frost."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Зігріта іронія", "Warmed Affection"),
          text: L(
            "Я приймаю гаряче бляшане горнятко в замерзлі долоні, вдихаючи пряну пару крізь запорошені інеєм вуса. «Переконаний, Радже, ви єдина людина на всьому Уралі, здатна контрабандою пронести субтропічний клімат просто на крижаний ставок».",
            "I cradle the steaming tin cup between gloved palms, drawing spiced warmth past my frost-rimmed mustache. \"I remain convinced, Raj, that you are the sole man in the entire Urals capable of smuggling a subtropical microclimate directly onto a frozen millpond.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Далекий світанок у Дарджилінгу", "Memory of Darjeeling Dawn"), emote: "🏔️" } },
          speaker: "rajesh",
          text: L(
            "Радж гріє довгі пальці об другу чашку, дивлячись на червоний відблиск вугілля. «Знаєш, Петре, до цього року я бачив сніг лише раз у житті — і лише здалеку. Коли мені виповнилося дванадцять, батько повіз мене вузькоколійним гірським поїздом зі спекотної Калькутти високо в Дарджилінг».",
            "Raj warms his long fingers around the second cup, gazing into the copper glow of the birch embers. \"You know, Petro, before this winter I had seen snow only once in my life—and from seventy miles away. When I turned twelve, my father took me by narrow-gauge mountain train up from sweltering Calcutta to Darjeeling.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Ми піднялися вдосвіта на пагорб Тайгер-Гілл. Я тремтів у затонкій бавовняній куртці й дивився на північ через сині гімалайські прірви — туди, де над хмарами спалахували рожевим золотом вічні сніги Канченджанґи. Тоді мені здавалося, що сніг належить лише богам і суворим самітникам: прекрасний, холодний і недосяжний для людського тепла».",
            "\"We climbed Tiger Hill before daybreak. I stood shivering in a thin cotton jacket, staring north across deep blue Himalayan gorges as first light set Kanchenjunga's eternal snow-peaks ablaze in rose and gold. As a boy I thought snow belonged solely to gods and austere ascetics—sublime, remote, untouched by human warmth.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Тихе освідчення біля вогню", "Tender Emberlight Confession"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "Він повертає голову до мене; за скельцями окулярів у відблисках жаровні світиться глибока, спокійна ніжність. «Той хлопчик у Дарджилінгу ніколи б не повірив, що справжній сніг пахне сосновим димом та імбирним чаєм... і що зима на іншому краю землі подарує йому руку людини, яка стала для нього найдорожчою».",
            "He turns toward me in the brazier's copper glow, a quiet, luminous tenderness steady behind his lenses. \"That twelve-year-old boy in Darjeeling could never have imagined that real snow smells of pine smoke and ginger tea... or that crossing half the earth into winter would place my hand inside the hand of the person I cherish most.\""
          )
        },
        {
          text: L(
            "Навколо нашої лави тихо потріскує березовий жар, а десь удалині шурхотять чужі ковзани під приглушений вальс із репродуктора. Рука Раджа в темній вовняній рукавиці лежить відкрито на колоді зовсім поруч із моєю — тепла, довірлива й беззахисна перед морозом.",
            "Around our log bench birch coals crackle softly while distant skate-blades whisper under a faint waltz from the pond loudspeaker. Raj's wool-clad hand rests open beside mine on the timber—warm, steady, and quietly unguarded against the night."
          )
        }
      ],
      choicePrompt: () => L(
        "БІЛЯ ЖАРОВНІ ПІД ПЕРШИМ СНІГОМ — Як відповісти на тихе зізнання Раджеша?",
        "BY THE BRAZIER IN FALLING SNOW — How Do You Answer Rajesh's Quiet Confession?"
      ),
      choices: () => [
        {
          label: L(
            "💗 Зняти рукавичку й переплести теплі пальці з його рукою: «Жодна київська чи уральська зима не мала такого тепла, доки ви не ступили на цю кригу поруч зі мною, Радже»",
            "💗 Slip off one glove to lace warm fingers through his: \"No winter in Kyiv or the Urals ever held real warmth until you stepped onto the ice beside me, Raj\""
          ),
          effects: { affection: { rajesh: 13 }, dignity: 5, noRivalry: true },
          next: "date_rajesh_park_a"
        },
        {
          label: L(
            "❄️ Цокнутися горнятками за Канченджанґу, обговорити фазові діаграми снігових кристалів Накаї й зробити ще одне радісне коло рука в руці",
            "❄️ Clink tin cups to Kanchenjunga, trade notes on Nakaya's snow-crystal phase diagrams, and take one more joyful lap hand-in-hand"
          ),
          effects: { affection: { rajesh: 10 }, bimba: 3, noRivalry: true },
          next: "date_rajesh_park_b"
        },
        {
          label: L(
            "💨 Нетерпляче пробурчати, що няньчитися з новачком увесь вечір — марна трата чудової криги, й поїхати кататися наодинці",
            "💨 Grumble impatiently that tutoring a beginner all evening slows your stride on fine ice, and skate off for fast solo laps"
          ),
          effects: { affection: { rajesh: -9 }, resentment: { rajesh: 1 }, noRivalry: true },
          next: "date_rajesh_park_c"
        }
      ]
    },

    date_rajesh_park_a: {
      bg: "skating",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Відверта київська ніжність", "Unarmored Kyiv Tenderness"),
          text: L(
            "Я стягую шкіряну рукавичку й обережно вивільняю його довгу смагляву долоню з вовни, переплітаючи наші пальці просто біля теплого дихання жаровні. «Я виріс серед снігів над Дніпром, Радже, але мушу визнати: справжнє тепло в зимі з'явилося лише тієї миті, коли ви ступили на цю кригу поруч зі мною».",
            "I draw off my leather glove and gently slip his long brown hand free of its wool mitten, lacing our bare fingers together beside the brazier's warmth. \"I grew up amid deep snows above the Dnipro, Raj—yet winter never truly held warmth for me until the evening you stepped onto this ice beside me.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Сяюче щастя", "Radiant Tenderness"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "Пальці Раджа міцно, бережно стискають мою долоню — його шкіра гаряча від імбирного чаю й хвилювання, а темні очі за окулярами сяють яскравіше за всю гірлянду над ставком. «Ох, Петре... Якби Гімалаї знали, які слова вміють говорити в Києві, вічні льодовики давно б розтанули до самого Бенгальського заливу».",
            "Raj's fingers close tenderly and surely around mine—his skin warm from ginger tea and quiet emotion, his dark eyes behind wire spectacles outshining every amber bulb across the pond. \"Oh, Petro... If the Himalayas knew how Kyiv men speak from the heart, every glacier above Bengal would have melted centuries ago.\""
          )
        },
        {
          text: L(
            "Коли останні пізні ковзанярі розходяться до бараків, ми ще раз виходимо на спорожнілий лід під густим тихим снігопадом. Тепер Радж тримається легко й впевнено: його високе плече торкається мого, а крок у вальсовій дузі збігається з моїм без жодного підрахунку.",
            "As the last late skaters drift homeward toward the quarters, we glide back onto the empty pond beneath thick, hush-soft snowfall. Now Raj holds his edge with quiet assurance, his tall shoulder brushing mine as our strides match arc for arc around the lantern-lit bend."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Спокійна близькість", "Serene Intimacy"), emote: "❄️" } },
          text: L(
            "Повертаючись засніженою алеєю до монастирських мурів із перекинутими через плече ковзанами, він обережно струшує сніжинку з мого коміра й весь шлях не випускає мого ліктя — наче ми вдвох несемо крізь уральську ніч власне невелике, незгасне літо.",
            "Walking back up the snow-hushed lane toward the monastery walls with skates slung over our shoulders, he softly brushes a snowflake from my coat collar and keeps his arm linked warmly through mine—as though together we carry an inextinguishable summer straight through the Ural night."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_park_b: {
      bg: "skating",
      music: "valse_noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Жваве наукове тепло", "Spirited Scholarly Warmth"),
          text: L(
            "Я легко цокаюся бляшаним горнятком об його чашку над червоним жаром. «За рожеві вершини Канченджанґи, докторе Чаттерджі! Між іншим, Укітіро Накая в Саппоро довів, що форма кожної такої зірочки — це точний лист із верхніх шарів тропосфери про вологість і переохолодження водяної пари».",
            "I touch the rim of my tin cup lightly to his above the glowing coals. \"To Kanchenjunga's rose-lit peaks, Dr. Chatterjee! You recall Ukichiro Nakaya's work in Sapporo—every six-branched crystal on your mitten is quite literally a meteorological telegram dispatched from the upper troposphere.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Захоплений науковий азарт", "Delighted Physics Spark"), emote: "✨" } },
          speaker: "rajesh",
          text: L(
            "Очі Раджа враз спалахують тим неповторним вогнем, який буває в нього біля лабораторної дошки. «\"Сніжинки — це ієрогліфи, надіслані з неба\"! Точно! Уявляєш, Петре, якби ми змогли пов'язати нуклеацію кристалів у перенасиченій парі з іонізаційними треками наших космічних мезонів?!»",
            "Raj's eyes catch fire with the exact radiance he wears before a chalk-covered slate. \"'Snowflakes are hieroglyphs sent from the sky'—Nakaya's very phrase! Imagine, Petro, correlating supersaturated crystal nucleation kinetics directly with ionization tracks in our high-altitude cloud chambers!\""
          )
        },
        {
          text: L(
            "Допивши пряний чай до останньої краплі, ми повертаємося на кригу, жваво обговорюючи поверхневу енергію граней льоду. Захоплений рівняннями, Радж раптом забуває боятися швидкості — і ми рука в руці описуємо широке, стрімке коло по всьому периметру ставка під схвальний свист поодиноких глядачів.",
            "Finishing the last spiced drop of Darjeeling, we step back onto the rink absorbed in lattice surface-energy equations. Lost in the physics, Raj forgets every trace of beginner's caution—and hand-in-hand we carve a wide, exhilarating circuit around the entire pond to appreciative whistles from the bank."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Тріумф і вдячність", "Triumphant Gratitude"), emote: "⛸️" } },
          speaker: "rajesh",
          text: L(
            "«Я лечу, Петре, клянуся рікою Хуґлі, я справді ковзаю!» — дзвінко сміється він із розчервонілими на морозі щоками, міцно стискаючи мою руку на фінішному віражі, і його щаслива усмішка гріє мене до самої лабораторії.",
            "\"I am flying, Petro—by the waters of the Hooghly, I am genuinely skating!\" he laughs aloud, cheeks flushed warm against the frost as he squeezes my hand tight around the final turn, leaving both of us glowing with fresh ideas all the way home."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_park_c: {
      bg: "skating",
      music: "lullaby",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Холодна нетерплячість", "Brusque Impatience"),
          text: L(
            "Я ставлю порожнє горнятко на колоду й підводжуся, поправляючи рукавиці різкіше, ніж слід. «Краєвиди Гімалаїв — річ поетична, докторе Чаттерджі, але возитися з початківцем пів вечора на такій рідкісній дзеркальній кризі — занадто велика жертва для темпу. Проїдуся кілька швидких кіл сам».",
            "I set my empty tin cup down on the log and rise, tugging my leather cuffs straight more sharply than needful. \"Himalayan vistas are poetic enough, Dr. Chatterjee, yet coaching a novice all evening wastes rare mirror-ice when a man wants real speed. Practice by the rail while I take proper laps.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Пригасла усмішка", "Dimmed Quiet Hurt"), emote: "🥀" } },
          text: L(
            "Відкрита долоня Раджа повільно стискається й ховається назад у кишеню темно-синього пальта. Тепле світло за круглими скельцями не гасне зовсім — у ньому занадто багато вродженої гідності — але щира беззахисність миттєво зачиняється за чемною, спокійною стриманістю.",
            "Raj's open hand closes quietly and slips back inside his dark overcoat pocket. The warmth behind his wire spectacles does not turn bitter—he possesses far too much quiet dignity for rancor—yet his unguarded openness shutters at once behind polite, composed reserve."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Звісно, професоре Болбочан. Будь ласка, не стримуйте свій крок через мою незграбність, — рівно й лагідно відповідає він, закручуючи латунний термос. — Крига справді чудова, вам варто насолодитися нею на повну швидкість».",
            "\"Of course, Professor Bolbochan. Pray do not curb your stride on account of my clumsiness,\" he answers evenly, screwing the brass cap back onto his flask with steady fingers. \"The ice is very fine tonight; you ought to enjoy it unhindered.\""
          )
        },
        {
          protagMood: L("Запізнілий присмак льоду", "Chill Aftertaste of Regret"),
          text: L(
            "Я зриваюся в швидкий біговий розгін уздовж темних сосен, але вітер в обличчя раптом здається колючим і порожнім. Коли я озираюся через плече, висока постать у бордово-золотому шарфі вже самотньо розшнуровує ковзани біля павільйону, не підводячи голови.",
            "I launch into a fast racing stride past the dark pines, yet the wind cutting across the pond suddenly tastes hollow and biting. When I glance back across the lantern-lit ice, a tall figure in a burgundy-and-gold scarf is already unlacing his skates alone by the shed without looking up."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // DATE 5: CEDAR STEAM BANYA — CALCUTTA MONSOON HUMIDITY VS. 100°C BIRCH STEAM
    // =========================================================================
    date_rajesh_banya: {
      chapter: () => L(
        "ЗАРІЧНИЙ-404 • КЕДРОВА ЛАЗНЯ: КАЛЬКУТТСЬКИЙ МУСОН, СТО ГРАДУСІВ І ТИХИЙ СПОКІЙ",
        "ZARECHNY-404 • CEDAR STEAM BANYA: CALCUTTA MONSOON VS. 100°C BIRCH STEAM"
      ),
      bg: "banya",
      item: "venik",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Лазневий скепсис і подив", "Steamed Kyiv Astonishment"),
          text: L(
            "Половина нашого інституту потай закладалася на пайковий цукор, що гість із тропічної Бенгалії втече зі справжньої уральської парильні щонайбільше на другій хвилині. Очевидно, ніхто з наших теоретиків ніколи не звіряв свої прогнози з кліматологією дельти Гангу.",
            "Half our institute secretly wagered ration sugar that a scholar born in tropical Bengal would bolt from an authentic Ural cedar steam chamber inside ninety seconds. Evidently none of our theoreticians ever cross-checked their assumptions against Ganges-delta climatology."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Блаженна стихія ста градусів", "Blissfully In His Element"), emote: "🌿" } },
          text: L(
            "У густій, смолистій імлі кедрової парильні я сиджу на середній липовій полиці, загорнутий у лляне простирадло, тоді як сходинкою вище — під самою стелею, де жар найлютіший — незворушно й щасливо розсівся майже двометровий Раджеш Чаттерджі, завбачливо залишивши окуляри в сухому передбаннику.",
            "Inside the resinous mist of the cedar steam chamber I sit draped in bleached linen on the middle linden bench, while one tier higher—right beneath the ceiling where heat reigns fiercest—six-foot-three Rajesh Chatterjee sits in utter serenity, his wire spectacles safely stowed out in the dry *predbannik*."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Суха повага крізь пару", "Parboiled Aristocratic Respect"),
          text: L(
            "Я витираю краплю конденсату з підкрученого вуса, позираючи на латунний спиртовий термометр, чий стовпчик щойно перетнув позначку сто градусів за Цельсієм. «Докторе Чаттерджі, за законами фізіології ви мали б зараз вимагати евакуації, а ви виглядаєте так, наче слухаєте камерний концерт».",
            "I brush a bead of condensation from my handlebar mustache, eyeing the brass wall thermometer whose red column has just crossed one hundred degrees Celsius. \"Dr. Chatterjee, by every rule of garrison folklore you ought to be demanding evacuation, yet you look as though attending an afternoon string quartet.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Безтурботний сміх крізь пару", "Serene Steam Laughter"), emote: "☀️" } },
          speaker: "rajesh",
          text: L(
            "Радж розкотисто, лагідно сміється крізь білу хмару пари, легенько обмахуючи розпарене каміння запашним березовим віником. «Любий мій Петре, в Об'єкті-404 просто забувають елементарну термодинаміку! Спробував би хтось пройтися пішки з Президенсі-коледжу наприкінці травня за годину до першої мусонної зливи!»",
            "Raj laughs—a rich, easy sound rolling through the white cedar cloud—as he fans a soaked birch *venik* lightly above the glowing stones. \"My dear Petro, everyone in Object-404 forgets elementary thermodynamics! Let them try walking home from Presidency College in late May an hour before a monsoon cloudburst breaks!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Сорок два градуси в тіні за дев'яносто п'яти відсотків вологості — і ти при цьому в накрохмаленому комірці несеш стос зошитів через Майдан! — безтурботно усміхається він. — Порівняно з калькуттським серпнем перед грозою, ця чесна кедрова парна — просто свіжий гірський курорт, та ще й ніхто не змушує читати лекцію з векторного аналізу!»",
            "\"Forty-two degrees in the shade at ninety-five percent humidity—while wearing a starched collar and carrying exam scripts across the Maidan!\" he beams serenely. \"Beside August in Calcutta before thunder rolls in, this honest cedar steam room is practically a brisk hill-station breeze—and nobody expects me to lecture on vector calculus!\""
          )
        },
        {
          text: L(
            "Плавним, неквапливим рухом Радж занурює зелений березовий віник у дерев'яний цебер із гарячою водою й струшує кілька крапель на розжарені річкові валуни. Парильня миттєво наповнюється густим, цілющим духом молодого березового листя, дикої м'яти й нагрітої кедрової живиці.",
            "With unhurried grace Raj dips the leafy birch *venik* into the wooden tub and flicks a few aromatic droplets across the red-hot river cobbles. At once the timber vault fills with a heady, restorative wave of steeped summer birch sap, wild mint leaf, and resinous cedar wood."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київська майстерність пари", "Kyiv Banya Connoisseur"),
          text: L(
            "«Що ж, усі цукрові парі Лабораторії №1 офіційно програно, — визнаю я, піднімаючись до нього з другим запареним віником. — Та якщо вже бенгальський фізик підкорив сто градусів, дозвольте киянину показати справжнє мистецтво м'якого нагнітання пари — без казарменого шмагання».",
            "\"Well then, every sugar wager in Laboratory No. 1 stands officially lost,\" I concede, stepping up beside his bench with a second steamed birch whisk. \"Since Bengal has conquered one hundred degrees, permit a Kyivan to demonstrate proper gentle heat-fanning—high art rather than barracks flagellation.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Глибоке розслаблення", "Sigh of Pure Peace"), emote: "🍃" } },
          text: L(
            "Замість грубих ударів я широкими, м'якими рухами опускаю духмяну хвилю гарячого повітря й теплого листя на його широкі плечі та спину. Радж заплющує очі з тихим зітханням щирого блаженства, муркочучи, що цей березовий компрес дивовижно нагадує давню аюрведичну парову терапію *сведана*.",
            "Rather than sharp blows, I sweep wide, rhythmic cushions of fragrant hot air and warm birch leaves down across his broad shoulders. Raj closes his eyes with a low sigh of pure contentment, murmuring that the herbal compress feels astonishingly akin to classic Ayurvedic *swedana* steam healing back home."
          )
        },
        {
          music: "bukovyna_hearth",
          text: L(
            "За двадцять хвилин ми виходимо в тихий, освітлений мідним ліхтарем кедровий передбанник, загорнуті від горла до п'ят у цупкі білі лляні халати. Дихається неймовірно легко, немов із легенів вимило весь сірий вапняковий пил шарашки, а за маленьким замерзлим віконцем безсило шелестить сніг.",
            "Twenty minutes later we step out into the copper-lantern glow of the cedar *predbannik* lounge, wrapped throat to ankle in thick bleached-linen robes. Every breath feels impossibly clean, as if months of limestone corridor dust have lifted from our lungs while snow whispers harmlessly against the frosted pane."
          )
        },
        {
          text: L(
            "На чисто вишкрябаному сосновому столі стоїть глиняний глечик холодного медово-м'ятного квасу, вкритий дрібною росою конденсату, та заварник липового цвіту. Я наливаю два високі дерев'яні кухлі й підсуваю один Раджеві через вузьку стільницю.",
            "Upon the scrubbed pine table waits an earthenware pitcher of chilled honey-mint kvass beaded with cool moisture beside a pot of linden-blossom infusion. I pour two tall carved wooden mugs and slide one across the narrow board toward Raj."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Без окулярів — відкритий погляд", "Spectacles Off, Soft Dark Eyes"), emote: "✨" } },
          protagMood: L("Несподіване хвилювання", "Quietly Arrested Gaze"),
          text: L(
            "Радж не поспішає вдягати свої круглі окуляри, що лежать на полиці біля шафки. Зблизька його обличчя без звичної дротяної оправи здається зовсім іншим — беззахиснішим і вражаюче вродливим: темні очі в густих вологих віях глибокі, мов нічна річка, а через легку короткозорість він трохи нахиляється вперед, вдивляючись у моє обличчя.",
            "Raj is in no hurry to retrieve his round wire spectacles resting on the locker shelf. Up close without their familiar metal frame, his face looks startlingly unguarded and striking: dark, heavy-lashed eyes deep as night water, slightly nearsighted so that he leans gently forward across the table to focus wholly on mine."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Він робить повільний ковток прохолодного м'ятного квасу й лагідно мружить кутики очей. «Даруй, якщо нахиляюся надто близько, Петре. Без моїх лінз увесь світ навколо розпливається в м'яку імпресіоністичну акварель — що, між іншим, неабияк покращує казенну архітектуру. Чітко я зараз бачу тільки тебе».",
            "He takes a slow sip of cold honey-mint kvass, the corners of his eyes crinkling softly. \"Forgive me if I lean close, Petro. Without my lenses the rest of the room softens into an impressionist watercolor—which frankly improves state architecture no end. At twenty inches, the one thing clearly in focus is you.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха усмішка", "Soft Unhurried Smile"),
          text: L(
            "«Запевняю вас, Радже, в радіусі двадцяти миль немає жодного іншого предмета, який би заслуговував на різкість, — тихо відповідаю я над кухлем. — Дивовижна річ ця кедрова тиша: тут уперше за цілий тиждень перестаєш чути цокіт друкарських машинок і кроки в коридорі».",
            "\"I assure you, Raj, nothing else within a twenty-mile radius merits optical resolution,\" I answer quietly over my mug. \"Remarkable thing, cedar silence: for the first hour all week one stops hearing corridor boots and security typewriters inside one's skull.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Тепла задума про дім", "Sacred Hospitality Memory"), emote: "🕯️" } },
          speaker: "rajesh",
          text: L(
            "Радж задумливо проводить довгим пальцем по різьбленому вінцю кухля. «Знаєш, чому мені тут так легко на душі, Петре? І в індуїстській традиції мого дому, і у вашому українському звичаї є та сама свята гостинність: перш ніж розпитувати подорожнього, дай йому чисту воду, тепло й біле полотно, щоб змити дорожній пил і давню скорботу».",
            "Raj traces the carved rim of his wooden mug with one long brown finger. \"Do you know why my heart feels so at home here, Petro? Both Hindu household tradition and Ukrainian custom share the same sacred hospitality: before questioning a weary traveler, offer clean water, warmth, and white linen to wash away road-dust and old grief.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«У Калькутті, коли я повертався додому змоклим до нитки після крижаної мусонної зливи, мама завжди чекала на веранді з сухим домотканим рушником, теплим пряним молоком і тихими руками. Вода перестає бути негодою й стає прихистком тієї миті, коли комусь небайдуже, щоб ти зігрівся».",
            "\"Back in Calcutta, whenever I came indoors drenched to the bone from a sudden monsoon downpour, my mother waited on the veranda with hand-loomed dry cotton, warm spiced milk, and quiet hands. Water stops being weather and becomes sanctuary the moment someone cares whether you are warm.\""
          )
        },
        {
          music: "tender",
          stage: { center: { char: "rajesh", mood: L("Прониклива тиха ніжність", "Deep Unguarded Tenderness"), emote: "💗" } },
          text: L(
            "Вогник у мідному ліхтарі м'яко здригається, відкидаючи бурштинові тіні на кедрові колоди. Радж дивиться на мене невідривно — без скляної перегородки окулярів його темний погляд сповнений такої тихої, всерозуміючої проникливості, від якої не сховаєшся за жодною салонною іронією.",
            "The copper lantern wick flickers gently, casting warm amber light across the cedar timbers. Across the narrow table Raj holds my gaze—without glass lenses between us, his dark eyes carry a quiet, all-seeing tenderness against which no salon irony offers cover."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Він простягає руку через вузький сосновий стіл і лагідно накриває своєю широкою, гарячою після пари долонею моє оголене зап'ястя там, де відгорнувся лляний рукав. «Навіть найстійкіший київський лицар не може носити залізний панцир сім днів на тиждень, Петре. Хоча б тут, у теплі, поруч зі мною — дозволь цій вазі зійти».",
            "Reaching across the narrow pine table, he rests his broad, steam-warmed palm gently over my bare wrist where the linen cuff falls back. \"Even Kyiv's bravest knight cannot wear iron plate seven days a week, Petro. Here in the warmth—at least beside me—let the weight wash off.\""
          )
        },
        {
          text: L(
            "Живе, спокійне тепло його долоні просто на моєму пульсі звучить у кедровій тиші виразніше за будь-які гучні клятви. За маленьким замерзлим вікном гуде уральський вітер, безсилий дістатися туди, де пахне березовим листом, медом і людською довірою.",
            "The steady, unmistakable warmth of his palm resting directly over my pulse speaks louder in the cedar hush than any grand vow. Beyond the frosted pane the Ural wind sighs in vain, powerless to reach a sanctuary smelling of birch leaf, wild honey, and quiet human trust."
          )
        }
      ],
      choicePrompt: () => L(
        "У ТИШІ КЕДРОВОГО ПЕРЕДБАННИКА — Як відповісти на дотик і слова Раджеша?",
        "IN THE CEDAR LOUNGE HUSH — How Do You Respond to Rajesh's Touch and Words?"
      ),
      choices: () => [
        {
          label: L(
            "💗 Повернути долоню й міцно переплести пальці з його теплою рукою: «Поруч із тобою, Радже, я вперше за довгі роки можу зняти броню без страху»",
            "💗 Turn your wrist to fold your fingers warmly into his bare hand: \"Beside you, Raj, is the first place in years where I can lay the armor down unafraid\""
          ),
          effects: { affection: { rajesh: 14 }, dignity: 6, noRivalry: true },
          next: "date_rajesh_banya_a"
        },
        {
          label: L(
            "🍯 Вдячно стиснути його руку й підняти кухоль холодного медового квасу за святу гостинність українського й бенгальського дому",
            "🍯 Press his hand gratefully and raise chilled honey-mint kvass to the shared sacred hospitality of Ukrainian and Bengali hearths"
          ),
          effects: { affection: { rajesh: 10 }, suspicion: -2, noRivalry: true },
          next: "date_rajesh_banya_b"
        },
        {
          label: L(
            "❄️ Відсмикнути зап'ястя й холодно кинути, що екзотичному іноземцеві не варто повчати місцевих про наші звичаї та залізну витримку",
            "❄️ Pull your wrist back and remark stiffly that an exotic outsider hardly needs to lecture locals on their own customs or endurance"
          ),
          effects: { affection: { rajesh: -10 }, resentment: { rajesh: 1 }, noRivalry: true },
          next: "date_rajesh_banya_c"
        }
      ]
    },

    date_rajesh_banya_a: {
      bg: "banya",
      item: "venik",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Повна тиха довіра", "Unarmored Quiet Trust"),
          text: L(
            "Я не відводжу руки — лише повільно повертаю зап'ястя долонею вгору й переплітаю свої пальці з його довгими, гарячими пальцями просто на сосновій стільниці. «Ти занадто добре бачиш навіть без окулярів, Радже. Поруч із тобою — єдине місце за всі ці роки, де я можу зняти броню й просто дихати».",
            "I do not draw back—instead I turn my wrist palm-upward beneath his and fold my fingers slowly through his warm, long fingers on the scrubbed pine board. \"You see far too clearly even without your spectacles, Raj. Beside you is the first place in years where I can set the armor down and simply breathe.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Глибоке мовчазне зворушення", "Luminous Quiet Reverence"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "Погляд Раджа теплішає до такої глибини, що мені перехоплює подих; великим пальцем він ледь чутно гладить тильний бік моєї кисті. «Тоді ми берегтимемо цей прихисток посеред зими удвох, Петре. Жодна буря за вікном не має влади над тим, що люди зігріли добровільно».",
            "Raj's dark eyes soften with an emotion so deep it nearly steals my breath; his thumb traces a slow, soothing arc across my knuckles. \"Then we shall guard this sanctuary together right through the winter, Petro. No storm outside that glass holds jurisdiction over warmth freely given.\""
          )
        },
        {
          text: L(
            "Ми неквапливо допиваємо холодний медово-м'ятний квас і липовий відвар у такій мирній, цілющій близькості, якої не купиш за жодні привілеї. Коли я нарешті подаю йому з полиці круглі окуляри й обережно сам вдягаю тонкі дужки йому за скроні, він на мить прихиляється щокою до моєї долоні.",
            "We linger over the last chilled honey-mint kvass and linden tea in a restorative quiet no privilege on earth could purchase. When at last I reach his round wire spectacles down from the shelf and slip the thin earpieces gently into place myself, he leans his warm cheek briefly into my palm."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Умиротворене сяйво", "Serene Evening Glow"), emote: "🌿" } },
          text: L(
            "На зворотному шляху крізь березовий гай морозне повітря здається легким і солодким, а бордово-золотий шарф Раджа маячить поруч із моїм плечем мов тихий домашній вогонь.",
            "Walking back up through the snowy birch hollow toward the quarters, the crisp night air tastes sweet and weightless, Raj's burgundy-and-gold scarf glowing right beside my shoulder like a steady hearth fire."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_banya_b: {
      bg: "banya",
      item: "venik",
      music: "bukovyna_hearth",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Вдячне братнє тепло", "Grateful Hearth Warmth"),
          text: L(
            "Я вдячно стискаю його теплу долоню вільною рукою й піднімаю різьблений кухоль із холодним росяним квасом. «За веранду вашої матінки в Калькутті й за старі київські пороги, Радже. Де б нас не занесла доля, доки ми пам'ятаємо закон хліба, води й чистого рушника — шарашка нас не переробить».",
            "I press my free hand gratefully over his warm fingers and raise my carved wooden mug of cold, beaded kvass. \"To your mother's veranda in Calcutta and to old thresholds above Kyiv, Raj. So long as two men keep the law of clean water, honest steam, and shared linen, no garrison can remake our souls.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Щира радість єднання", "Warm Shared Kinship"), emote: "🍯" } },
          speaker: "rajesh",
          text: L(
            "Дерев'яні кухлі глухо й затишно стукаються над сосновим столом, і обличчя Раджа розквітає спокійною, світлою усмішкою. «Мудро сказано, Петре! Калькутта й Київ стоять на різних річках, але серце дому в них б'ється на одній частоті».",
            "Our wooden mugs meet with a resonant timber knock across the pine board, and Raj's unspectacled face lights with a serene, radiant smile. \"Wisely spoken, Petro! Calcutta and Kyiv stand upon different rivers, yet the pulse of home beats at the selfsame frequency in both.\""
          )
        },
        {
          text: L(
            "Під тихе потріскування дров у печі він розповідає мені про бенгальські річкові свята вогників на воді, а я — про літні вечори на Трухановому острові, і постійна настороженість секретного об'єкта відступає далеко за засніжені дерева.",
            "To the low crackle of birch logs inside the stove masonry, he tells me of Bengali autumn lamps floated down wide monsoon rivers while I recall summer evenings on Kyiv's Trukhaniv Island, until the watchtower tension of Object-404 recedes miles beyond the pines."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Відновлена сила духу", "Refreshed Serenity"), emote: "✨" } },
          text: L(
            "Вдягнувши окуляри перед виходом на мороз, Радж бадьоро поправляє комір пальта на моїх плечах — ми повертаємося до монастиря відпочилими, ясними й непомітно ріднішими, ніж дві години тому.",
            "Slipping his wire spectacles back on before we step out into the frost, Raj cheerily smooths my overcoat collar straight—and together we walk back toward the monastery clear-headed, rested, and unmistakably closer than two hours before."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_banya_c: {
      bg: "banya",
      music: "lullaby",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Колюча захисна зверхність", "Defensive Chill"),
          text: L(
            "Я різко прибираю зап'ястя з-під його долоні, застібаючи манжет халата. «Не перебільшуйте з екзотичною сентиментальністю, докторе Чаттерджі. Гостю з далеких тропіків, звісно, цікаво погратися в наші тубільні лазневі звичаї, але читати мені проповіді про те, як тримати спину, зайве».",
            "I draw my wrist stiffly out from beneath his palm and fasten my linen cuff. \"Spare me the exotic sentimentality, Dr. Chatterjee. A visitor from the tropics naturally finds local banya customs a quaint curiosity, yet I hardly require outside instruction on how a man carries his own spine.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Глибока тиха рана", "Wounded Quiet Dignity"), emote: "🥀" } },
          text: L(
            "Рука Раджа завмирає на порожніх соснових дошках. Без окулярів у його темних очах на одну болісну секунду видно весь неприхований біль людини, якій щойно нагадали, що вона тут чужинець — перш ніж він мовчки тягнеться до полиці й повертає дротяну оправу на перенісся.",
            "Raj's hand stills upon the bare pine planks. Without spectacles to veil them, his dark eyes flash for one raw second with the unmistakable sting of a man abruptly reminded he is treated as a foreign specimen—before he reaches silently to the shelf and settles his wire frames back onto his nose."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Прошу вибачення, професоре Болбочан, — тихо й бездоганно ввічливо промовляє він, підводячись зі своєї лави. — Я забув своє місце й переступив межу особистої бесіди. На добраніч і легкої вам пари».",
            "\"Pray forgive the intrusion, Professor Bolbochan,\" he says quietly, rising from the cedar bench with faultless, distant courtesy. \"I overstepped the bounds of collegial acquaintance. Good evening—and may the steam bring you rest.\""
          )
        },
        {
          protagMood: L("Гіркий осад у тиші", "Bitter Cedar Silence"),
          text: L(
            "Двері роздягальні м'яко зачиняються за його високою спиною. Медово-м'ятний квас у моєму кухлі враз здається прісним і крижаним, а густий дух березового листя в порожньому передбаннику більше не гріє.",
            "The dressing-room door latches softly behind his tall shoulders. All at once the honey-mint kvass in my mug tastes flat and icy, and the fragrant birch steam lingering in the empty cedar room holds no warmth at all."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // DATE 6: CHUSOVAYA SUMMER RIVER — PAPER LOTUS BOATS, HOOGHLY SONGS & SUNSET
    // =========================================================================
    date_rajesh_river: {
      chapter: () => L(
        "ЧУСОВА • ЧЕРВНЕВА РІКА: ПАПЕРОВІ ЧОВНИКИ ТАҐОРА, ПІСНЯ ХУҐЛІ Й ЗАХІД СОНЦЯ",
        "CHUSOVAYA RIVER • JUNE BEND: TAGORE'S PAPER BOATS, HOOGHLY SONG & SUNSET"
      ),
      bg: "river",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Червнева річкова воля", "Sunlit June Reprieve"),
          text: L(
            "Червневе недільне сонце заливає високі вапнякові кручі над Чусовою медовим світлом, нагріваючи дикий чебрець, конюшину й біле прибережне каміння. Після нескінченних місяців уральського снігу смарагдово-прозора гірська течія дихає таким живим простором, що забуваєш про перепустки в кишені.",
            "A sunlit June afternoon pours warm honey light down the high limestone bluffs of the Chusovaya, steeping wild thyme, riverside clover, and bleached boulders in summer heat. After endless months of Ural winter, the clear emerald mountain current breathes a freedom wide enough to make a man forget the pass in his pocket."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Сяюча радість плавця", "Sun-Drenched Swimmer's Joy"), emote: "🌊" } },
          text: L(
            "Щойно перепливши широке гірське плесо туди й назад потужним, рівним кролем, Раджеш виходить із мілководдя, сміючись і струшуючи сонячні бризки з густого темного волосся, а потім босоніж сідає поруч зі мною на широкий, нагрітий сонцем гранітний валун.",
            "Fresh from a strong, effortless crawl clear across the deep mountain bend and back, six-foot-three Rajesh wades ashore laughing, shakes bright river droplets from his thick dark waves, and settles barefoot beside me onto a broad sun-warmed granite boulder."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Схвальна київська оцінка", "Approving Dnipro Swimmer's Eye"),
          text: L(
            "Я віджимаю воду з лляного рушника й акуратно підкручую підсохлі на вітрі вуса. «Мушу визнати, докторе Чаттерджі: як на астрофізика, ви ріжете швидку гірську течію з упевненістю спадкового перевізника з ріки Хуґлі».",
            "I wring river water from my linen towel and smooth my wind-dried mustache back into civilized symmetry. \"I am bound to observe, Dr. Chatterjee: for a cosmic-ray theoretician, you cut upstream against mountain rapids like a hereditary ferryman off the Hooghly.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Спогад про бенгальські ріки", "Warm Hooghly Childhood"), emote: "☀️" } },
          speaker: "rajesh",
          text: L(
            "Радж вдягає сухі круглі окуляри на зігріте сонцем перенісся й розстібає комір білої бавовняної сорочки назустріч вітерцю. «Родове село мого діда стояло під Чандернагором на широкому березі Хуґлі, Петре! У Бенгалії хлопчаки вчаться плавати в повноводих літніх річках раніше, ніж таблиці множення».",
            "Raj settles his dry wire spectacles back onto his sun-warmed bridge and rolls open the collar of his white cotton shirt to the breeze. \"My grandfather's ancestral village lay near Chandernagore along the wide Hooghly, Petro! In Bengal a boy learns to swim swollen summer rivers before he masters the multiplication table.\""
          )
        },
        {
          text: L(
            "Сонячні зайчики грають на наших босих щиколотках над прозорою мілиною, де між гладенької гальки сріблястими іскрами шугають мальки. Відкинувшись на обидві долоні на теплому камені, Радж починає тихо наспівувати незнайому, хвилясту мелодію — довгі, задумливі ноти здіймаються й опадають, мов весла на великій воді.",
            "Reflected sun-ripples dance across our bare ankles above the clear shallows where silver minnows dart among smooth stones. Leaning back on both palms against warm granite, Raj begins humming an unhurried, undulating melody—long, yearning phrases rising and falling like sweep-oars over deep water."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Зачароване слухання", "Captivated Stillness"),
          text: L(
            "Я мовчки слухаю, як цей незвичний східний лад напрочуд органічно сплітається з шепотом уральського перекату. «Що це за пісня, Радже? У ній чути такий простір, наче берегів зовсім не видно».",
            "I listen quietly as the unfamiliar modal cadence weaves itself effortlessly into the rush of the Ural riffle. \"What song is that, Raj? One hears such expanse inside it—as if neither riverbank were even in sight.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Лагідна річкова задума", "Gentle River Reverie"), emote: "🎶" } },
          speaker: "rajesh",
          text: L(
            "«Це стародавня бенгальська *бхатіялі* — пісня човнярів, — тепло усміхається Радж, дивлячись на течію. — *Бхаті* означає воду, що плине вниз за відпливом. Самотні перевізники співають її надвечір, коли човен сам котиться широкою рікою, вогні сіл далеко, а вода з'єднує землю з безкінечністю».",
            "\"An old Bengali *Bhatiyali* boatman's air,\" Raj smiles softly toward the current. \"*Bhati* means the downstream flow. Lone boatmen sing it at dusk when they ship their oars and let the wide river carry the hull by itself, shore lamps far off and water joining earth to infinity.\""
          )
        },
        {
          music: "nich_misiachna",
          text: L(
            "Передвечірнє сонце опускається нижче до верховіття сосен, перетворюючи зелену воду Чусової на розплавлений бурштин. Майже не замислюючись, я тихо підхоплюю його останню ноту — і наспівую у відповідь шість повільних тактів «Баркароли» Миколи Лисенка, вражений тим, як природно українська річкова туга виростає з бенгальської *бхатіялі*.",
            "The late afternoon sun dips toward the pine crests across the gorge, turning the emerald Chusovaya into liquid amber. Almost without thinking, I catch his closing note—and hum softly in answer six slow bars of Mykola Lysenko's *Barcarolle*, startled by how effortlessly Ukrainian river longing flows straight out of Bengali *Bhatiyali*."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Глибоке зачудування", "Hushed Musical Wonder"), emote: "✨" } },
          speaker: "rajesh",
          text: L(
            "Радж слухає не ворухнувшись, доки останній звук не тане над водою. «Чуєш, Петре?.. П'ять тисяч миль між Хуґлі, Дніпром і Чусовою — а людське серце біля вечірньої води співає ту саму пісню про дім, волю й кохання».",
            "Raj sits motionless until the final note dissolves over the water. \"Do you hear that, Petro? Five thousand miles separate the Hooghly, the Dnipro, and the Chusovaya—yet every human heart sitting beside evening water sings the selfsame song of home, freedom, and love.\""
          )
        },
        {
          text: L(
            "Потягнувшись до своєї полотняної торби на сухому березі, він дістає дві рівно відрізані білі смужки цупкого лабораторного міліметрового паперу — зайві береги від списаних рулонів самописця — і з лагідною хлоп'ячою лукавинкою починає складати їх довгими вправними пальцями.",
            "Reaching back into his dry canvas satchel upon the grass, he draws out two crisp trimmed margin-strips of heavy squared chart paper salvaged from recorder rolls—and with a look of gentle, boyish mischief begins creasing precise geometric folds between long nimble fingers."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лагідна допитливість", "Fond Amusement"),
          text: L(
            "Спостерігаючи, як під його руками з розграфленого паперу виростають гострі, витончені лінії, я з усмішкою підіймаю брову: «Готуєте масштабні моделі катамаранів для вимірювання числа Рейнольдса на перекаті, докторе Чаттерджі?»",
            "Watching crisp millimeter-ruled paper take graceful shape beneath his hands, I arch one eyebrow fondly: \"Constructing scale river-craft for open-channel Reynolds-number trials, Dr. Chatterjee?\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Ніжна поезія Таґора", "Tagore's Paper Boats"), emote: "🛶" } },
          speaker: "rajesh",
          text: L(
            "Радж тихо сміється, вигинаючи високі, схожі на пелюстки лотоса носи двох паперових човників. «Хіба ти не читав маленький вірш Рабіндраната Таґора \"Паперові човники\" зі збірки \"Молодий місяць\", Петре? Щороку під час мусонів діти в Бенгалії пускають у потоки паперові човни, навантажені білими нічними квітами *шіулі*, сподіваючись, що їх знайде хтось у далекому краї».",
            "Raj chuckles softly, curving twin lotus-petal prows upward until two trim paper boats rest side by side on his knee. \"Did you ever come across Rabindranath Tagore's little poem *Paper Boats* from *The Crescent Moon*, Petro? Every monsoon in Bengal, children fold paper boats, load them with white night-blooming *shiuli* flowers, and launch them down rain-streams hoping someone far away receives them.\""
          )
        },
        {
          text: L(
            "Відкрутивши ковпачок свого вічного пера, Радж низько схиляється над першим човником і виводить уздовж внутрішнього кіля два дрібні рядки: один — певною, співучою бенгальською в'яззю, а просто під ним — старанно, літера до літери виписані українські слова, над якими він, вочевидь, потай працював не один вечір.",
            "Uncapping his fountain pen, Raj bends close over the first paper hull and writes two tiny lines along the inner keel: above, flowing looped Bengali script, and directly beneath it, painstakingly formed Ukrainian Cyrillic letters he has clearly practiced in secret for weeks."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибоке зворушення", "Disarmed Quiet Emotion"),
          text: L(
            "Упізнавши охайно виведені синім чорнилом слова *«Світла й волі двом берегам»* поруч із бенгальським рядком, я відчуваю, як звична іронія відступає перед комком у горлі. «Радже... коли це ви встигли так чисто опанувати український правопис?»",
            "Catching sight of the neat blue-ink inscription—*\"Світла й волі двом берегам\"*, 'Light and freedom to both shores'—beside the Bengali verse, I feel every trace of habitual irony give way in my throat. \"Raj... whenever did you quietly teach yourself Ukrainian calligraphy so cleanly?\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Світлий рум'янець на заході сонця", "Warm Sunset Devotion"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "На смаглявих вилицях Раджа під золотим промінням заходу проступає ледь помітний теплий рум'янець, коли він простягає другий човник мені. «Чоловікові годиться знати мову серця, яке стало йому найріднішим, Петре. У вірші Таґора хлопчик пускає човники, мріючи про незнайомого друга за обрієм — а мій скарб уже сидить поруч зі мною на цьому камені».",
            "Beneath the copper sunset glow a faint, warm flush touches Raj's cheekbones as he places the second paper boat into my palm. \"A man ought to learn the script of the heart he holds dearest, Petro. In Tagore's poem a child launches boats hoping some unknown friend across the dark receives his dream—whereas my treasure is already sitting right beside me on this stone.\""
          )
        },
        {
          text: L(
            "Ми разом опускаємося на коліна на теплу кам'яну плиту біля самої води й одночасно ставимо обидва маленькі човники на золоту гладінь. Лагідна прибережна течія підхоплює їх, не перекинувши жодного: дві білі паперові пелюстки легенько кружляють і вирівнюються борт об борт униз за рікою.",
            "Kneeling side by side at the warm limestone lip of the shallows, we set both small graph-paper lotus boats onto the gleaming surface together. A gentle eddy catches them upright; spinning once in miniature concert, the twin white hulls align side by side and glide outward onto the copper stream."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Плече до плеча над золотою рікою", "Shoulder to Shoulder at Dusk"), emote: "🌅" } },
          text: L(
            "Ми знову вмощуємося поруч на нагрітому валуні, проводжаючи поглядом дві крихітні білі цятки, що пливуть нерозлучно за поворот — туди, де кінчаються вартові вежі й починаються вільні ліси. Радж м'яко, довірливо прихиляє своє високе тепле плече до мого; ми дихаємо в один такт із вечірньою водою.",
            "Settling back together on the sun-warmed boulder, we watch the two tiny white specks sail unseparated around the far river bend—out past the last sentry post toward wild, unguarded timberlands. Raj lets his tall, warm shoulder rest steadily against mine, our breathing matched to the evening hush of the water."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Не відриваючи очей від золотої доріжки на воді, Радж промовляє ледь чутно: «Річки не визнають ні колючого дроту, ні кордонів на штабних картах, Петре. Колись, коли ця темна доба мине, ти покажеш мені червневий Дніпро з київських круч — а я покажу тобі Хуґлі під мусонними зорями».",
            "Eyes following the golden wake across the bend, Raj speaks barely louder than the current: \"Rivers recognize neither barbed wire nor border ink on staff maps, Petro. One day, when this dark age passes, show me the Dnipro in June from Kyiv's hills—and let me show you the Hooghly under monsoon stars.\""
          )
        }
      ],
      choicePrompt: () => L(
        "НАД ЗОЛОТОЮ ТЕЧІЄЮ ЧУСОВОЇ — Як відповісти на обітницю Раджеша?",
        "ABOVE THE GOLDEN CHUSOVAYA — How Do You Answer Rajesh's Quiet Promise?"
      ),
      choices: () => [
        {
          label: L(
            "💗 Обійняти його за тепле плече й тихо пообіцяти: «Ми обов'язково пройдемо обома тими берегами вільними людьми разом, Радже — даю тобі слово»",
            "💗 Rest your arm around his warm shoulder and vow quietly: \"We shall walk both those riverbanks together as free men, Raj—you have my word\""
          ),
          effects: { affection: { rajesh: 14 }, dignity: 7, moral: 5, noRivalry: true },
          next: "date_rajesh_river_a"
        },
        {
          label: L(
            "🎶 Прихилитися до його плеча, тихо наспівуючи удвох Лисенка й *бхатіялі* та спостерігаючи за вихоровими доріжками Кармана за човниками",
            "🎶 Lean warmly into his shoulder, humming Lysenko and *Bhatiyali* together while tracing von Kármán vortex wakes behind your twin boats"
          ),
          effects: { affection: { rajesh: 11 }, bimba: 3, noRivalry: true },
          next: "date_rajesh_river_b"
        },
        {
          label: L(
            "😒 Глузливо пирхнути, що складати паперові кораблики й загадувати бажання — дитяча нісенітниця, негідна дорослих фізиків",
            "😒 Scoff dismissively that folding paper boats and scribbling wishes is childish nonsense unworthy of grown physicists"
          ),
          effects: { affection: { rajesh: -10 }, resentment: { rajesh: 1 }, noRivalry: true },
          next: "date_rajesh_river_c"
        }
      ]
    },

    date_rajesh_river_a: {
      bg: "river",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Непорушна тиха обітниця", "Quiet Unbreakable Vow"),
          text: L(
            "Я кладу руку йому на широке, зігріте сонцем плече й притягую ближче до себе, дивлячись туди, де у вечірньому золоті щойно зникли наші два човники. «Ми пройдемо обома берегами вільними людьми й разом, Радже — і Володимирською гіркою над Дніпром, і набережною Чандернагора. Вважай це словом честі».",
            "I lay my arm firmly around his sun-warmed shoulder and draw him close against my side, gazing downriver where our twin white hulls have just rounded into pure evening gold. \"We shall walk both shores together as free men, Raj—Volodymyrska Hill above the Dnipro and Chandernagore's riverfront alike. Hold that as my word of honor.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Світле безмежне щастя", "Luminous Devotion"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "Радж повертає обличчя до мене — в останніх червоно-золотих променях за круглими окулярами світиться така чиста, незламна віра, що всі сторожові вишки Уралу здаються тимчасовими тінями на піску. Його рука м'яко накриває мої пальці на своєму плечі: «Я берегтиму це слово щодня до тієї самої миті, коханий мій Петре».",
            "Raj turns his face toward mine—in the last rose-gold light behind his round spectacles shines a faith so clear and unshakeable that every watchtower in the Urals shrinks to a passing shadow upon sand. His warm hand rises to cover my fingers on his shoulder: \"I shall carry that promise through every day until it comes true, my dearest Petro.\""
          )
        },
        {
          text: L(
            "Над стихлою Чусовою спалахує перша вечірня зоря, відбиваючись у темніючому плесі поруч із нашими босими ногами. Ще довгі хвилини ми сидимо нерухомо на теплому граніті, слухаючи крики стрижів над кручами й спокійне биття двох сердець, які більше не бояться самотності.",
            "Above the hushing Chusovaya the first evening star kindles, mirroring itself in the darkening pool below our bare feet. For long, unhurried minutes we sit side by side on the warm granite, listening to swifts wheeling high over the limestone cliffs and the quiet certainty of two hearts no longer alone."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Спокій вечірньої зорі", "Evening Star Serenity"), emote: "🌟" } },
          text: L(
            "Взувшись у сутінки й рушаючи стежкою крізь запашні трави назад до воріт, Радж несе наші рушники в одній руці, щоб друга до самого лісу залишалася сплетеною з моєю.",
            "Slipping our shoes back on at dusk to climb the herb-scented footpath toward the gates, Raj slings both towels over one arm so his other hand can stay quietly intertwined with mine until the edge of the trees."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_river_b: {
      bg: "river",
      music: "nich_misiachna",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Поетична гармонія фізики", "Poetic Hydrodynamic Harmony"),
          text: L(
            "Я тепліше прихиляюся плечем до нього й вказую на дві тонкі сріблясті доріжки брижів, що симетрично розходяться за кормою наших човників. «Поглянь на їхній слід, Радже: ідеально синхронізована вихорова доріжка Кармана! Два корпуси в резонансі стабілізують курс один одного проти бічної течії».",
            "I lean warmly back against his shoulder, pointing toward the twin silver ribbons of ripples trailing behind our miniature hulls. \"Observe their wake, Raj: a textbook phase-locked von Kármán vortex street! Two hulls travelling in coupled resonance stabilize one another against cross-stream shear.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Захоплена усмішка мислителя", "Radiant Lyric Physics"), emote: "🎶" } },
          speaker: "rajesh",
          text: L(
            "Радж тихо, щасливо сміється, поправляючи окуляри. «Саме так! Навіть гідродинаміка підтверджує Таґора: поодинці маленький човен крутить у кожному вирі, а вдвох у фазовому резонансі можна переплисти цілий океан! До речі, це наводить мене на чудову ідею для наших рівнянь зв'язаних осциляторів!»",
            "Raj laughs softly with delight, nudging his spectacles straight. \"Precisely so! Even fluid mechanics vindicates Tagore: a lone little boat spins helplessly in every eddy, whereas two travelling in phase-locked resonance can cross an ocean! Wait—that gives me a splendid idea for our coupled-oscillator boundary equations!\""
          )
        },
        {
          text: L(
            "Доки рожеві сутінки повільно опускаються на гірську долину, ми впівголоса сплітаємо мотив його бенгальської човнярської пісні з українською мелодією над водою, час від часу креслячи мокрим пальцем на граніті формули хвильової інтерференції.",
            "As rose-amber twilight settles slowly down the river gorge, we hum his Bengali boatman's cadence intertwined with Ukrainian evening song, pausing now and then to sketch coupled wave-interference terms onto the smooth granite with wet fingertips."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Натхненний вечірній спокій", "Inspired Dusk Kinship"), emote: "🌅" } },
          text: L(
            "Ми повертаємося до Зарічного-404 під срібним серпиком молодого місяця — зі свіжим натхненням для завтрашньої дошки й теплим відчуттям спільного плавання.",
            "We stroll back toward Zarechny-404 beneath a thin silver crescent moon—carrying fresh inspiration for tomorrow's blackboard and the abiding warmth of two voyagers sharing one current."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_river_c: {
      bg: "river",
      music: "lullaby",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Суха зневажлива шпилька", "Cold Cynical Dismissal"),
          text: L(
            "Я відсуваюся на краю валуна й сухо струшую піщинки з долонь. «Паперові кораблики з бажаннями на міліметрівці, докторе Чаттерджі? Залишмо цю дитячу сентиментальність для початкової школи — двом дорослим фізикам під арештом смішно бавитися в казки на річці».",
            "I shift briskly away along the boulder and brush river sand from my palms with a dry scoff. \"Paper boats scribbled with wishes on recorder paper, Dr. Chatterjee? Leave nursery games to primary schoolchildren—two grown physicists under detention look ridiculous playing fairy-tales at a creek.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Мовчазний біль за окулярами", "Stilled Quiet Sorrow"), emote: "🥀" } },
          text: L(
            "Радж миттєво випрямляється, прибираючи плече, щоб більше не торкатися мого рукава. Радісне золоте світло згасає на його обличчі; він мовчки закручує своє вічне перо й ховає його в нагрудну кишеню сорочки повільним, обережним рухом.",
            "Raj straightens at once, drawing his tall shoulder clear so it no longer brushes my sleeve. The golden joy drains quietly from his face; without protest, he screws the cap back onto his fountain pen and slips it carefully into his breast pocket."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Ви маєте рацію, професоре Болбочан. Це була наївна дитяча примха з мого боку, — рівно й тихо каже він, підводячись із теплого каменя та беручи свою полотняну торбу. — Сонце вже сідає, нам час повертатися до вечірньої перевірки».",
            "\"You are quite right, Professor Bolbochan. It was a foolishly childish fancy on my part,\" he replies in a quiet, level voice, rising barefoot from the granite to lift his canvas satchel. \"The sun is nearly down; we ought to head back before evening roll call.\""
          )
        },
        {
          protagMood: L("Порожній вечірній берег", "Cold Lengthening Shadows"),
          text: L(
            "Він іде стежкою на кілька кроків попереду, більше не наспівуючи жодної ноти. Унизу за поворотом золотий полиск на воді швидко тьмяніє в сірих сутінках, і вечірній вітер із річки раптом пробирає холодом крізь мокру сорочку.",
            "He walks three paces ahead up the darkening trail without humming another note. Down around the river bend the last copper gleam vanishes into leaden dusk, and a sudden chill wind off the rapids cuts straight through my damp shirt."
          )
        }
      ],
      next: "week_end_step"
    }
  });
})();
