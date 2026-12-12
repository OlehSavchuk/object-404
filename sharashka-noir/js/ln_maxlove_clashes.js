(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);
  Object.assign(window.STORY_SCENES, {
    max_love_valeria: {
      bg: "office",
      music: "tender",
      get title() { return L("Після комендантської години", "After Curfew"); },
      effects: { affection: { valeria: 15 }, noRivalry: true, flags: { maxLove_valeria: true } },
      next: "week_after_weekday",
      lines: () => [
        {
          stage: { center: { char: "valeria" } },
          get text() { return L(
            "Опівнічний дзвін над засніженим монастирем давно стих, а за подвійними рамами кабінету майора гуде лише уральська завірюха й потріскує розжарена чавунна піч.",
            "The midnight bell above the snowbound monastery died away long ago; beyond the double panes of the Major’s office, only the Ural blizzard hums while the cast-iron stove crackles."
          ); }
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "valeria" } },
          get text() { return L(
            "Ти викликала мене після відбою без конвою і без теки для допитів, Валеріє. Або Москва вже підписала наш вирок, або ти нарешті втомилася бути крицевою статуєю.",
            "You summoned me after lights-out with no escort and no interrogation dossier, Valeria. Either Moscow already signed our sentence, or you finally grew tired of playing a steel statue."
          ); }
        },
        {
          speaker: "valeria",
          stage: { left: { char: "bolbochan" }, right: { char: "valeria" } },
          get text() { return L(
            "Замовкни хоч на хвилину, Петре. Увесь день я тримаю на плечах цей крихкий ковчег, щоб жоден ревізор із Луб’янки не розчавив ні лабораторію, ні тебе.",
            "Be quiet for just one minute, Petro. All day I carry this fragile ark on my shoulders so no Lubyanka auditor crushes either the laboratory or you."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "valeria" } },
          get text() { return L(
            "Вона повертає важкий латунний ключ у дверях ізсередини. Темний кітель НКВС уже перекинутий через спинку крісла біля мідного самовара, що дихає парою й чебрецем.",
            "She turns the heavy brass key inside the lock. Her dark NKVD tunic already hangs draped over a chair beside the brass samovar breathing steam and wild thyme."
          ); }
        },
        {
          speaker: "valeria",
          stage: { left: { char: "bolbochan" }, right: { char: "valeria" } },
          get text() { return L(
            "Поглянь на мене без погонів. Я так довго вплітала свій страх за тебе у суворі накази, що майже забула, як звучить власний голос у тиші.",
            "Look at me without insignia. I wove my fear for your life into stern orders for so long that I nearly forgot how my own voice sounds in silence."
          ); }
        },
        {
          cg: "cg_max_valeria",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "valeria" } },
          get text() { return L(
            "Біля багряного відблиску печі Валерія вперше розплітає обидві сріблясто-русяві коси; густі шовковисті пасма тихо спадають на м’яку білу шовкову сорочку з розстебнутим коміром, відкриваючи ніжну лінію шиї.",
            "By the crimson glow of the stove, Valeria unbraids her twin silver-blonde braids for the first time; thick silken waves cascade across her open-collared white silk shirt, baring the delicate line of her throat."
          ); }
        },
        {
          cg: "cg_max_valeria",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "valeria" } },
          get text() { return L(
            "У тебе очі кольору весняного смарагду, коли ти не ховаєш їх під козирком. Я бачив, як ти тремтіла щоразу, коли мене викликали до високовольтної зали, і чув, як ти тамувала подих біля дверей.",
            "Your eyes are the color of spring emerald when you stop hiding them beneath a visor. I saw your hands tremble every time they sent me into the high-voltage hall, and heard your breath catch outside the door."
          ); }
        },
        {
          cg: "cg_max_valeria",
          speaker: "valeria",
          stage: { left: { char: "bolbochan" }, right: { char: "valeria" } },
          get text() { return L(
            "Бо ти єдиний чоловік у цій імперії страху, який дивився мені просто в душу й не прогинався, але й не зневажав. Ти роззброїв мене ще восени одним спокійним київським поглядом.",
            "Because you are the one man in this empire of fear who looked straight into my soul without flinching and without contempt. You disarmed me back in autumn with a single steady Kyiv glance."
          ); }
        },
        {
          cg: "cg_max_valeria",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "valeria" } },
          get text() { return L(
            "Вона ступає впритул і сама опиняється в обіймах Петра, притискаючи гарячу щоку до його грудей; у її яскравих смарагдових очах світиться довго стримувана, майже болісна беззахисна туга за живим теплом.",
            "She steps close and surrenders herself into Petro’s arms, pressing her warm cheek hard against his chest; long-held, aching, unguarded longing shines bright in her vivid emerald-green eyes."
          ); }
        },
        {
          cg: "cg_max_valeria",
          speaker: "valeria",
          stage: { left: { char: "bolbochan" }, right: { char: "valeria" } },
          get text() { return L(
            "Тут немає ні майора, ні в’язня, Петре, і немає більше жодних наказів. Є лише жінка, яка кохає тебе до запаморочення і більше не хоче командувати власним серцем.",
            "There is neither Major nor prisoner in this room, Petro, and not a single order left between us. Only a woman who loves you past all reason and refuses to command her own heart tonight."
          ); }
        },
        {
          cg: "cg_max_valeria",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "valeria" } },
          get text() { return L(
            "Тоді просто відпочинь у моїх обіймах, рідна Валеріє, й дозволь мені зігріти твої втомлені плечі. Доки горить ця чавунна піч і тихо співає мідний самовар, я триматиму незламну варту над твоїм спокоєм так само вірно, як ти берегла нас.",
            "Then simply rest inside my embrace, dear Valeria, and let me warm your weary shoulders. While this cast-iron stove glows and the brass samovar whispers, I will keep steadfast watch over your peace as faithfully as you guarded us."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "valeria" } },
          get text() { return L(
            "Її довгоочікуваний поцілунок — гарячий, повільний і глибоко трепетний, немов тиха клятва перед неминучою бурею; за морозяним склом шаленіє уральська зима, та біля живого вогню народжується їхня таємна, ніким не скорена внутрішня свобода.",
            "Her long-awaited kiss is warm, unhurried, and deeply breathless, like a quiet vow sworn ahead of the coming storm; beyond the frosted glass the Ural winter rages, yet beside the hearth their secret, unconquered freedom awakens."
          ); }
        }
      ]
    },

    max_love_sofiya: {
      bg: "lab",
      music: "lullaby",
      get title() { return L("Жасмин посеред зими", "Jasmine in Midwinter"); },
      effects: { affection: { sofiya: 15 }, noRivalry: true, flags: { maxLove_sofiya: true } },
      next: "week_after_weekday",
      lines: () => [
        {
          stage: { center: { char: "sofiya" } },
          get text() { return L(
            "Сутінки повільно заливають скляну оранжерею при лабораторії синім передвечірнім світлом; на морозяних шибках цвітуть крижані папороті, а всередині пахне живим білим жасмином.",
            "Twilight floods the laboratory’s glass conservatory with deep indigo dusk; frost-ferns bloom across the panes while the warm air inside breathes living white jasmine."
          ); }
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "bolbochan" }, right: { char: "sofiya" } },
          get text() { return L(
            "Дивись, Петре… Я врятувала цей кущ ще з університетського ботанічного куточка, і він розквітнув саме сьогодні, коли навколо сорок градусів морозу.",
            "Look, Petro… I nursed this cutting from an old university botanical shelf, and it chose tonight to blossom while forty degrees of frost press against the glass."
          ); }
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "sofiya" } },
          get text() { return L(
            "У нього вперта господиня, Софіє. Ти вмієш берегти життя навіть там, де інші бачать лише свинець, лічильники й колючий дріт.",
            "It shares its keeper’s quiet stubbornness, Sofiya. You know how to shelter life where everyone else sees only lead bricks, radiation counters, and barbed wire."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "sofiya" } },
          get text() { return L(
            "Софія обережно знімає окуляри й кладе їх на дерев’яний стіл поруч із лабораторним журналом, ніби відкладає останню перегородку між собою та світом.",
            "Sofiya gently removes her spectacles and sets them down beside her laboratory ledger, laying aside the last pane of glass separating her from the world."
          ); }
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "bolbochan" }, right: { char: "sofiya" } },
          get text() { return L(
            "Після харківських ночей, коли кроки на сходах означали кінець усього, я пообіцяла собі ніколи більше не прив’язуватися ні до людини, ні до дому.",
            "After those Kharkiv nights when footsteps on the stairwell meant the end of everything, I swore I would never bind my heart to a person or a home again."
          ); }
        },
        {
          cg: "cg_max_sofiya",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "sofiya" } },
          get text() { return L(
            "Темно-каштанові хвилі її розпущеного волосся м’яко спадають на тонку українську лляну сорочку з делікатною вишивкою, що ледь відкриває тепле плече серед запашних білих суцвіть жасмину.",
            "Loose waves of dark chestnut hair spill softly over her off-the-shoulder embroidered Ukrainian linen blouse, baring one warm shoulder amidst clusters of fragrant white jasmine blossoms."
          ); }
        },
        {
          cg: "cg_max_sofiya",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "sofiya" } },
          get text() { return L(
            "Я не можу подарувати тобі мирний Київ уже завтра, рідна моя душе. Але моє серце належить тобі без жодного залишку, і в його тиші тебе ніхто й ніколи більше не скривдить.",
            "I cannot hand you a peaceful Kyiv tomorrow, my dearest soul. Yet every beat of my heart belongs wholly to you, and inside its quiet shelter nothing will ever harm you again."
          ); }
        },
        {
          cg: "cg_max_sofiya",
          speaker: "sofiya",
          stage: { left: { char: "bolbochan" }, right: { char: "sofiya" } },
          get text() { return L(
            "Мені не потрібні обіцянки далекого завтрашнього дня, коли ти так близько сьогодні. Щоразу, коли ти береш мої змерзлі долоні у свої, навіть гіркий харківський попіл у пам’яті перестає пекти.",
            "I ask for no promises of a distant tomorrow when you stand so close beside me tonight. Whenever you fold my chilled hands inside yours, even the bitter ash of Kharkiv stops burning."
          ); }
        },
        {
          cg: "cg_max_sofiya",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "sofiya" } },
          get text() { return L(
            "Петро лагідно пригортає її до себе; Софія трепетно заплющує очі, вдихаючи живе тепло його шиї, доки біла пелюстка жасмину невагомо затримується в її темних каштанових локонах.",
            "Petro folds her tenderly against his chest; Sofiya closes her eyes with a soft sigh, breathing in his living warmth as a white jasmine petal settles weightlessly in her chestnut curls."
          ); }
        },
        {
          cg: "cg_max_sofiya",
          speaker: "sofiya",
          stage: { left: { char: "bolbochan" }, right: { char: "sofiya" } },
          get text() { return L(
            "Знаєш, чим стали для мене твої обійми після тих чорних років терору, Петре? Справжнім квітучим вишневим садом посеред найлютішої північної зими. Поруч із тобою я більше не боюся весни.",
            "Do you know what your embrace has become for me after all those dark years of terror, Petro? A living, blooming orchard in the dead of midwinter. In your arms, I am no longer afraid of spring."
          ); }
        },
        {
          cg: "cg_max_sofiya",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "sofiya" } },
          get text() { return L(
            "Ми неодмінно пройдемо справжнім квітучим садом високо над синім Дніпром, моя люба Софіє, під вільним весняним небом без жодної варти. А до того благословенного ранку кожен мій подих берегтиме твій тихий спокій і твоє ніжне світло.",
            "We will walk hand in hand through a real blossoming orchard high above the blue Dnipro, beloved Sofiya, beneath an open spring sky with no guards left. Until that blessed dawn, every breath in me guards your quiet light."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "sofiya" } },
          get text() { return L(
            "Під лагідну нічну колискову вітру під високим скляним куполом оранжереї їхні гарячі вуста зустрічаються ніжно, трепетно й довго, немов сама жива українська весна дивом проросла просто крізь віковічну уральську кригу.",
            "Beneath the wind’s soft nocturnal lullaby against the conservatory’s high glass dome, their warm lips meet in a long, tender kiss, as though living Ukrainian spring itself had miraculously bloomed straight through ancient Ural ice."
          ); }
        }
      ]
    },

    max_love_darya: {
      bg: "banya",
      music: "tender",
      get title() { return L("Кедровий жар і тиша", "Cedar Warmth and Frost"); },
      effects: { affection: { darya: 15 }, noRivalry: true, flags: { maxLove_darya: true } },
      next: "week_after_weekday",
      lines: () => [
        {
          stage: { center: { char: "darya" } },
          get text() { return L(
            "За тесаними колодами старого монастирського передбанника сухо тріщить нічний мороз, а всередині м’яко світиться бурштиновий ліхтар і густо пахне березовим листом та кедровою смолою.",
            "Beyond the hewn logs of the private bathhouse anteroom, deep frost crackles in the dark, while inside an amber lantern glows through birch-leaf fragrance and warm cedar resin."
          ); }
        },
        {
          speaker: "darya",
          stage: { left: { char: "bolbochan" }, right: { char: "darya" } },
          get text() { return L(
            "Я сама протопила піч і замкнула зовнішню хвіртку після зміни караулу, Петре. Сьогодні тут ніхто не потривожить ні тебе, ні мене.",
            "I stoked the stones myself and latched the outer wicket after the sentry change, Petro. Tonight not a soul in the garrison will disturb either of us."
          ); }
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "darya" } },
          get text() { return L(
            "Сержант Дар’я порушує власний графік обходу заради в’язня з київської лабораторії? Схоже, крига на Уралі справді скресла.",
            "Sergeant Darya bending her own patrol timetable for a prisoner from the Kyiv laboratory? It seems the Ural ice really has begun to break."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "darya" } },
          get text() { return L(
            "Легка пара вислизає з парної, огортаючи кедрову лаву теплом; без важкої шинелі й ременів висока Дар’я здається дивовижно юною й незвично тихою.",
            "Soft birch steam drifts out into the cedar predbannik; without her heavy greatcoat and duty belts, tall Darya looks wondrously young and uncharacteristically quiet."
          ); }
        },
        {
          speaker: "darya",
          stage: { left: { char: "bolbochan" }, right: { char: "darya" } },
          get text() { return L(
            "Не кепкуй, бо я й без того ледь дихаю… На варті легко бути суворою, а поруч із тобою всі мої статути розсипаються на порох.",
            "Don’t tease me when I can barely catch my breath… Standing stern at the guardhouse is easy, yet beside you every regulation I know crumbles into dust."
          ); }
        },
        {
          cg: "cg_max_darya",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "darya" } },
          get text() { return L(
            "Загорнута у білосніжний лляний рушник із традиційною червоною вишивкою, висока міднокоса Дар’я несміливо підіймає погляд; теплі краплі роси бурштиново мерехтять на її ключицях у світлі ліхтаря.",
            "Wrapped in a snowy white linen towel trimmed with traditional red embroidery, tall copper-haired Darya shyly lifts her gaze; warm droplets shimmer like amber along her collarbones in the lantern glow."
          ); }
        },
        {
          cg: "cg_max_darya",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "darya" } },
          get text() { return L(
            "Я щовечора шукав очима твій високий силует на вартовій вежі, мила Дашо. Навіть у найлютішу січневу хуртовину мені ставало затишно на серці від самої думки, що там стоїш саме ти.",
            "Every evening I searched the watchtower for your tall silhouette, sweet Dasha. Even through the fiercest northern gale, simply knowing you stood guard out there warmed my whole heart."
          ); }
        },
        {
          cg: "cg_max_darya",
          speaker: "darya",
          stage: { left: { char: "bolbochan" }, right: { char: "darya" } },
          get text() { return L(
            "А я рахувала довгі хвилини на морозі, доки у твоєму верхньому вікні засвітиться настільна лампа. Думала, серце вискочить із грудей, коли наші пальці вперше випадково торкнулися біля воріт.",
            "And out in the frost I counted every slow minute until your desk lamp flickered on upstairs. I thought my heart would leap straight from my ribs when our fingers first brushed by the gate."
          ); }
        },
        {
          cg: "cg_max_darya",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "darya" } },
          get text() { return L(
            "Уся її звична караульна суворість розтає без жодного сліду: Дар’я сором’язливо, затамувавши гарячий подих, ніжно притуляється чолом до чола Петра й тремтячими долонями обіймає його шию.",
            "Every trace of her guardhouse sternness melts completely away: shy and breathless, Darya presses her forehead tenderly against Petro’s and loops trembling warm hands around his neck."
          ); }
        },
        {
          cg: "cg_max_darya",
          speaker: "darya",
          stage: { left: { char: "bolbochan" }, right: { char: "darya" } },
          get text() { return L(
            "Обійми мене міцніше й не відпускай до ранку, Петре. Не як сержанта і не як вартову — просто як закохану жінку, яка так довго боялася повірити у власне тихе щастя.",
            "Hold me closer and don’t let go until dawn, Petro. Not as a sergeant and never as a sentry—simply as a woman in love who spent far too long afraid to believe in tenderness."
          ); }
        },
        {
          cg: "cg_max_darya",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "darya" } },
          get text() { return L(
            "Ти моє найтепліше, найвірніше полум’я серед усіх цих безкраїх снігів, кохана Дар’є. Від сьогоднішнього вечора тобі більше ніколи не доведеться стояти проти лютої холоднечі самій — ні цієї довгої ночі, ні будь-коли надалі.",
            "You are my warmest, truest flame across all these boundless snowfields, beloved Darya. From tonight onward you never again have to stand alone against the bitter cold—not through this winter night, and never in the years ahead."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "darya" } },
          get text() { return L(
            "За товстою кедровою стіною глухо виє північний січневий вітер, але в тихому медовому напівмороці теплого передбанника їхні повільні, жагучі поцілунки дихають запашним березовим літом і глибокою, мовчазною взаємною вірністю.",
            "Beyond the thick cedar logs the northern January wind howls softly, yet inside the honeyed dusk of the warm anteroom their slow, ardent kisses breathe of fragrant birch summer and deep, unspoken lifelong devotion."
          ); }
        }
      ]
    },

    max_love_marta: {
      bg: "lab",
      music: "lullaby",
      get title() { return L("Полярне сяйво над хорами", "Aurora Above the Choir Loft"); },
      effects: { affection: { marta: 15 }, noRivalry: true, flags: { maxLove_marta: true } },
      next: "week_after_weekday",
      lines: () => [
        {
          stage: { center: { char: "marta" } },
          get text() { return L(
            "Опівнічна мансарда високо над старими монастирськими хорами занурена в тишу; за стрільчастим вікном у чорному небі переливаються фіалкові стрічки полярного сяйва.",
            "The midnight attic study high above the monastery choir loft rests in deep stillness; beyond the arched window, violet ribbons of aurora shimmer across the ink-black sky."
          ); }
        },
        {
          speaker: "marta",
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Жоден осцилограф сьогодні не ввімкнений, Болбочане, клянуся Фарадеєм! Тільки іонізоване небо над дахом і дві філіжанки останнього віденського еспресо.",
            "Not a single oscilloscope is switched on tonight, Bolbochan, I swear by Faraday! Only ionized sky above the roof tiles and two cups of my last Viennese espresso."
          ); }
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Двадцятидворічна «Фрау Бліц» добровільно вимкнула трансформатори й позичила мою білу сорочку замість лабораторного фартуха? Це серйозна аномалія.",
            "Twenty-two-year-old ‘Frau Blitz’ voluntarily shut down her transformers and stole my white shirt instead of her rubberized lab apron? That qualifies as a major anomaly."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Її незмінні латунні захисні окуляри лежать недоторканими поруч із порцеляновими чашечками; без звичної бравади Марта раптом тихо підгортає босі ноги на старій софі.",
            "Her signature brass goggles rest untouched beside the tiny porcelain espresso cups; stripped of her usual bravado, Marta quietly tucks her bare feet onto the worn settee."
          ); }
        },
        {
          speaker: "marta",
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Усі вважають мене божевільною іскрою, якій байдуже до людей, аби тільки гуділи котушки… Бо коли ти смієшся першою, нікому не видно, як тобі самотньо.",
            "Everyone thinks I’m just a reckless spark who cares nothing for people so long as the coils roar… Because if you laugh loudest first, nobody notices how lonely you are."
          ); }
        },
        {
          cg: "cg_max_marta",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "У фіалковому відблиску полярного сяйва двадцятидворічна Марта, затишно згорнувшись у завеликій білій сорочці Петра, відкидає останні захисні жарти й довірливо притискає його теплу долоню до своєї рум’яної щоки.",
            "Bathed in shimmering violet aurora light, twenty-two-year-old Marta—curled up inside Petro’s oversized white shirt—sheds her last mad-scientist defense and presses his warm palm to her rosy cheek."
          ); }
        },
        {
          cg: "cg_max_marta",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Я бачив справжню тебе з найпершого тижня, моя неугомонна Марто. Не гучні електричні розряди, а відважну, тонку й дивовижно щиру дівчину, чиє світло рятувало цю похмуру вежу від безнадії.",
            "I saw the real you from our very first week, my restless Marta. Not the noisy electrical arcs, but the brave, sensitive, wondrously sincere soul whose light kept this grim tower from despair."
          ); }
        },
        {
          cg: "cg_max_marta",
          speaker: "marta",
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Формули й блискавки завжди слухалися мене з півслова, Петре, а от власне серце поруч із тобою б’ється поза всіма відомими законами. Жоден конденсатор у всій Європі не витримав би такого заряду ніжності.",
            "Equations and lightning arcs always obeyed my fingertips, Petro, yet beside you my heart races past every law in physics. Not a capacitor in all Europe could hold the tenderness you wake in me."
          ); }
        },
        {
          cg: "cg_max_marta",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Вона тихо перебирається просто до нього на коліна, довірливо ховаючи гаряче обличчя біля його відкритого коміра й трепетно зітхаючи, коли пальці Петра лагідно перебирають її непокірне волосся.",
            "She slips quietly straight into his lap, hiding her warm face against his open collar with a trembling sigh as Petro’s fingers stroke gently through her unruly locks."
          ); }
        },
        {
          cg: "cg_max_marta",
          speaker: "marta",
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Я шалено кохаю тебе, мій серйозний київський фізику. Ти мій єдиний надійний заземлювач серед бурі — і водночас моя найсолодша, найжаданіша блискавка.",
            "I love you fiercely, my solemn Kyiv physicist. You are the only true ground wire keeping me safe inside the tempest—and my sweetest, brightest lightning bolt all at once."
          ); }
        },
        {
          cg: "cg_max_marta",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "І я щиро кохаю тебе, моя маленька нестримна буре. Світи так сліпучо й відважно, як тільки забажає твоя душа — я завжди триматиму тебе близько біля серця і нікому у світі не дозволю погасити твій живий вогонь.",
            "And I love you with all my soul, my fearless little tempest. Shine as brilliantly and boldly as your spirit desires—I will hold you close against my heart and never allow anyone in this world to dim your living fire."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Фіалкове полярне сяйво тихо гойдається над високим склепінням старих монастирських хорів, доки Марта цілує його палко, ніжно й беззастережно довірливо, геть забувши про кіловольти, суворих ревізорів і лютий холод за кам’яними мурами.",
            "Violet aurora ribbons sway silently above the high vault of the ancient choir loft while Marta kisses him with ardent, unreserved trust, completely forgetting kilovolts, grim Moscow auditors, and the frost beyond the stone walls."
          ); }
        }
      ]
    },

    max_love_klava: {
      bg: "boiler",
      music: "jazz",
      get title() { return L("Блюз на рентгенівських ребрах", "X-Ray Midnight Blues"); },
      effects: { affection: { klava: 15 }, noRivalry: true, flags: { maxLove_klava: true } },
      next: "week_after_weekday",
      lines: () => [
        {
          stage: { center: { char: "klava" } },
          get text() { return L(
            "За теплими магістральними трубами котельні ховається завішений оксамитом таємний закапелок Клави, де на старому патефоні повільно крутиться синя рентгенівська платівка з тихим блюзом.",
            "Behind the warm main pipes of the boiler room hides Klava’s velvet-draped speakeasy nook, where a translucent blue X-ray blues record spins lazily on a battered gramophone."
          ); }
        },
        {
          speaker: "klava",
          stage: { left: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Заходь тихіше, професоре. Сьогодні в моєму маленькому одеському кабаре немає ні торгів, ні паролів — лише один столик і лише для одного гостя.",
            "Slip inside quietly, Professor. Tonight my little Odesa cabaret is closed to contraband deals and passwords—there’s only one candlelit table, reserved for one guest."
          ); }
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Клава в вечірньому сатині посеред монастирської котельні — це видовище, заради якого варто було пережити всі московські перевірки.",
            "Klava dressed in evening satin deep beneath a monastery boiler house is a sight worth surviving every Moscow inspection on the calendar."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Голка патефона доходить до останньої доріжки й завмирає м’яким вініловим шепотом; Клава підносить тонкі пальці до зачіски й виймає свою шпильку-ключик.",
            "The gramophone needle drifts into the final groove and sinks to a soft vinyl whisper; Klava raises slender fingers and slides the tiny wrench hairpin from her chignon."
          ); }
        },
        {
          speaker: "klava",
          stage: { left: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "На Молдаванці мене навчили золотому правилу, Петю: ніколи не показуй своїх справжніх карт. Але перед тобою мені вперше в житті набридло блефувати.",
            "Back in Odesa’s Moldavanka they taught me one golden rule, Petya: never show your real cards. Yet in front of you, for the first time in my life, I’m done bluffing."
          ); }
        },
        {
          cg: "cg_max_klava",
          music: "tender",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Густі хвилі смоляно-чорного волосся вільно розсипаються з-під шпильки по смарагдовій атласній сукні, а чарівна родимка біля кутика її вуст м’яко мерехтить у золотому полум’ї свічки.",
            "Wavy cascades of jet-black hair tumble free from her wrench pin across her emerald satin dress, and the captivating beauty mark beside her lip glows softly in golden candlelight."
          ); }
        },
        {
          cg: "cg_max_klava",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Ти приносила в цей похмурий кам’яний мішок сміх, солоний південний вітер і зухвалу волю, Клаво. Але найкоштовніший скарб, який ти ховала за усмішкою, — твоє живе, ніжне серце.",
            "You smuggled bright laughter, salty southern breeze, and defiant liberty into this stone prison, Klava. Yet the most priceless contraband you hid behind your smile was your own tender heart."
          ); }
        },
        {
          cg: "cg_max_klava",
          speaker: "klava",
          stage: { left: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Обережніше з ним, мій благородний київський джентльмене, бо запасного на складах немає. Усі приходили до Клави торгуватися за дефіцит, і тільки ти щовечора питав, чи не змерзли мої руки.",
            "Handle it gently, my noble Kyiv gentleman, because there isn’t a spare hidden in any crate. Everyone else came to Klava bargaining for contraband—only you ever asked whether my hands felt cold."
          ); }
        },
        {
          cg: "cg_max_klava",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Найгостріша й найнезалежніша контрабандистка Одеси тихо видихає, довірливо горнеться до грудей Петра й дозволяє йому тримати її відкрите серце без жодної світської маски чи іронічної броні.",
            "Odesa’s sharpest, proudest smuggler breathes out softly, pressing warm against Petro’s chest and letting him cradle her unguarded heart without a trace of cabaret mask or ironic armor."
          ); }
        },
        {
          cg: "cg_max_klava",
          speaker: "klava",
          stage: { left: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Я кохаю тебе до нестями, Петре. Більше за світанкове Чорне море, більше за білий цвіт каштанів на Дерибасівській і більше за всі золоті легенди цього шаленого світу.",
            "I love you beyond measure, Petro. More than the Black Sea breaking at dawn, more than white chestnut blossoms along Deribasivska Street, and more than every bright legend in this mad world."
          ); }
        },
        {
          cg: "cg_max_klava",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Ми обов’язково танцюватимемо удвох біля самого теплого чорноморського прибою без жодної варти й комендантської години, моя єдина кохана. А цієї опівнічної хвилини мій найрідніший берег — це твої лагідні долоні й твої гарячі вуста.",
            "We will dance together right beside the warm Black Sea surf one night with not a sentry or curfew bell in sight, my love. Yet at this midnight hour, the only harbor I crave is your gentle hands and warm lips."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Тонка воскова свічка повільно догорає на застеленому оксамитом столику, доки їхній глибокий, п’янкий поцілунок перетворює тісний потаємний куток монастирської котельні на найвільнішу й найтеплішу сонячну гавань усього далекого півдня.",
            "The slender wax candle burns slowly low across the velvet-draped table while their deep, intoxicating kiss transforms a hidden corner of the monastery boiler house into the freest, warmest sunlit harbor of the south."
          ); }
        }
      ]
    },

    max_love_nino: {
      bg: "kitchen",
      music: "bukovyna_hearth",
      get title() { return L("Свічка, кориця і Сапераві", "Beeswax, Cinnamon, and Saperavi"); },
      effects: { affection: { nino: 15 }, noRivalry: true, flags: { maxLove_nino: true } },
      next: "week_after_weekday",
      lines: () => [
        {
          stage: { center: { char: "nino" } },
          get text() { return L(
            "У затишній склепінчастій ніші під монастирською пекарнею тепло, мов у гірській оселі: пахне бджолиним воском, меленою корицею, свіжою скоринкою хліба й густим кахетинським Сапераві.",
            "Down in the warm vaulted cellar alcove beneath the monastery bakery, the air smells like a mountain hearth—beeswax candles, ground cinnamon, warm bread crust, and aged Kakhetian Saperavi."
          ); }
        },
        {
          speaker: "nino",
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Сідай ближче до жаровні, Петре. Усі печі наверху вже вичищені, тісто на ранок відпочиває, а цей глиняний глечик я берегла ще з осені для особливої ночі.",
            "Sit closer to the brazier, Petro. Every oven upstairs is swept clean, tomorrow’s dough is resting under linen, and I saved this clay jug since autumn for one sacred night."
          ); }
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "У твоєму маленькому царстві забуваєш, що за стінами крижана тайга, Ніно. Ти годуєш тут не лише людей — ти рятуєш їм душі.",
            "Inside your quiet sanctuary a man forgets the frozen taiga waiting beyond the walls, Nino. You don’t merely feed people here—you keep their souls alive."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Двадцятидворічна Ніно розливає рубінове вино у дві невеликі чаші; воскові свічки віддзеркалюються в її темних, променистих очах кольору гірського меду.",
            "Twenty-two-year-old Nino pours dark ruby wine into two small cups; beeswax candlelight dances inside her luminous dark eyes like mountain honey."
          ); }
        },
        {
          speaker: "nino",
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Бабуся в Телаві казала: коли ділиш хліб із усіма — це милосердя, а коли відкриваєш останнє вино одній людині опівночі — це вже доля.",
            "My grandmother in Telavi always told me: sharing bread with everyone is mercy, but uncorking your last jug of wine for one person at midnight is destiny."
          ); }
        },
        {
          cg: "cg_max_nino",
          music: "tender",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Її багряно-бордова вовняна шаль м’яко зісковзує з одного теплого смаглявого плеча, коли двадцятидворічна Ніно підіймає глиняну чашу й шепоче тихий, проникливий грузинський тост за вільне життя і незгасну любов.",
            "Her crimson-burgundy woven shawl slips gently off one warm shoulder as twenty-two-year-old Nino lifts her clay cup, whispering a quiet, soulful Georgian toast to free life and undying love."
          ); }
        },
        {
          cg: "cg_max_nino",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Гаумарджос, моя прекрасна й милосердна Ніно. За твої невтомні лагідні долоні, що пахнуть південним сонцем і стиглою пшеницею, і за світлий ранок, коли я побачу твої рідні виноградники поруч із тобою.",
            "Gaumarjos, my radiant, tender-hearted Nino. To your gentle hands fragrant with southern sun and golden wheat, and to the bright morning I walk beside you through your homeland’s vineyards."
          ); }
        },
        {
          cg: "cg_max_nino",
          speaker: "nino",
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Мій справжній дім тепер там, де звучить твій тихий голос, Петре. Щовечора, коли ти заходив на мою кухню струсити сніг із коміра й усміхнутися, моє серце спалахувало гарячіше за хлібну піч.",
            "My true home lives wherever your quiet voice reaches me now, Petro. Every snowy evening you stepped into my kitchen brushing frost from your collar, my heart blazed hotter than the bread oven."
          ); }
        },
        {
          cg: "cg_max_nino",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Вона обережно ставить чашу на дубовий край стола й без вагань тане в палких, ніжних обіймах Петра біля живого вогнища, притискаючись гарячими медовими вустами до його щоки й підборіддя.",
            "She sets her cup down upon the oak table edge and melts unreservedly into a tender, passionate hearthside embrace in Petro’s arms, pressing warm kisses along his cheek and jaw."
          ); }
        },
        {
          cg: "cg_max_nino",
          speaker: "nino",
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Я кохаю тебе всією душею і всім подихом, чемо сікваруло — моє єдине кохання. Ні уральська хуртовина, ні залізні ґрати ніколи не зможуть остудити вогонь, що горить між нами.",
            "I love you with all my soul and every breath, chemo sikvarulo—my one beloved. Neither howling Ural blizzards nor iron bars can ever chill the living fire burning between us."
          ); }
        },
        {
          cg: "cg_max_nino",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "І я безмежно кохаю тебе, моя сонячна Ніно. Ти — справжній смак живого, нескореного життя і те благословенне найтепліше домашнє вогнище, до якого я незмінно повертатимуся крізь будь-яку зимову темряву чи життєву негоду.",
            "And I love you endlessly, my sunlit Nino. You are the true taste of living, unbroken earth and the blessed hearthfire to which my heart will return unfailingly through every winter darkness and storm."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "На смак її довгий, ніжний поцілунок — немов витримане кахетинське Сапераві, запашна кориця й безмежна сердечна лагідність, а м’які золоті тіні воскових свічок тихо колишуться на давньому камені підземного склепіння аж до світанку.",
            "Her long, tender kiss tastes of aged Kakhetian Saperavi, sweet fragrant cinnamon, and boundless heartfelt warmth while golden beeswax shadows sway gently across the ancient stone vault until break of dawn."
          ); }
        }
      ]
    },

    max_love_gena: {
      bg: "lab",
      music: "nich_misiachna",
      get title() { return L("Зорі над чистим зошитом", "Starlight Over Clean Equations"); },
      effects: { affection: { gena: 15 }, noRivalry: true, flags: { maxLove_gena: true } },
      next: "week_after_weekday",
      lines: () => [
        {
          stage: { center: { char: "gena" } },
          get text() { return L(
            "Крізь похиле мансардне вікно верхньої лабораторії сиплеться кришталеве світло зимових сузір’їв, сріблячи креслярський стіл і новий зошит із чисто виведеними інтегралами.",
            "Crystal light from winter constellations pours through the upper laboratory’s slanted attic skylight, silvering the drafting desk and a fresh notebook of clean integrals."
          ); }
        },
        {
          speaker: "gena",
          stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
          get text() { return L(
            "Я перевірив останній ряд тричі, Петре Миколайовичу… ні, сьогодні просто Петре, як ти просив. Похибка дорівнює нулю, а ніч така ясна, що не хочеться спати.",
            "I checked the final series three times, Petro Mykolayovych… wait—just Petro tonight, the way you asked me. The error margin is zero, and the stars are too clear for sleep."
          ); }
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
          get text() { return L(
            "Накинь вовняний плед на плечі, Гено. Ти виріс у блискучого математика, але досі забуваєш, що навіть теоретикам потрібне тепло.",
            "Pull this wool blanket across your shoulders, Gena. You have grown into a brilliant mathematician, yet you still forget even theorists need warmth."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
          get text() { return L(
            "Двадцятитрирічний русявий Гена — з відкритим ясним поглядом без жодних окулярів — обережно загортає край широкого вовняного пледа так, щоб укрити їх обох.",
            "Twenty-three-year-old sandy-haired Gena—clear-eyed and barefaced, wearing no glasses—carefully opens the wide wool blanket wide enough to wrap around them both."
          ); }
        },
        {
          speaker: "gena",
          stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
          get text() { return L(
            "У дитячому будинку нас привчали ховати голову в плечі й нікому не вірити. Числа були єдиним місцем, де мене не могли вдарити чи зрадити… аж доки я не зустрів тебе.",
            "In the state orphanage they taught us to hunch our shoulders and trust nobody. Numbers were the only shelter that could never strike or betray me… until I met you."
          ); }
        },
        {
          cg: "cg_max_gena",
          music: "tender",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
          get text() { return L(
            "Під високим зоряним мансардним вікном остання болісна тінь сирітського страху назавжди сходить із його юного обличчя; русявий Гена довірливо й тихо схиляється на груди Петра під одним теплим вовняним пледом.",
            "Beneath the high starry skylight, the last aching shadow of orphanage fear fades forever from his young face; sandy-haired Gena leans close against Petro’s chest under their shared warm wool blanket."
          ); }
        },
        {
          cg: "cg_max_gena",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
          get text() { return L(
            "Тобі більше ніколи не доведеться ховатися від світу за сухими формулами, дорогий мій Гено. Твоя тиха відвага, вірність і внутрішня чистота рятували мене тут не менше, ніж моя фізика вела тебе.",
            "You never have to hide from the world behind dry equations again, my dear Gena. Your quiet courage, loyalty, and luminous honesty anchored me here every bit as much as my physics guided you."
          ); }
        },
        {
          cg: "cg_max_gena",
          speaker: "gena",
          stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
          get text() { return L(
            "Спочатку я думав, що просто безмежно захоплююся тобою як учителем і наставником. А потім раптом збагнув, що слухаю вже не лекцію — я слухаю рівне биття твого серця і не уявляю життя без тебе.",
            "At first I believed it was only a student’s boundless admiration for a mentor. Then one evening I realized I wasn’t listening to lectures—I was listening to your steady heartbeat, unable to imagine life apart."
          ); }
        },
        {
          cg: "cg_max_gena",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
          get text() { return L(
            "Його теплі пальці міцно переплітаються з пальцями Петра просто над розгорнутим чистим зошитом рівнянь; тихе учнівське захоплення остаточно розквітає у глибоку, безстрашну й цілісну чоловічу любов.",
            "His warm fingers entwine firmly with Petro’s right above the open notebook of clean equations as quiet admiration blossoms irreversibly into fearless, wholehearted, abiding love."
          ); }
        },
        {
          cg: "cg_max_gena",
          speaker: "gena",
          stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
          get text() { return L(
            "Я всім серцем кохаю тебе, Петре. Вперше за двадцять три роки я не боюся ні завтрашнього сірого ранку, ні цілого жорстокого світу, бо ти тримаєш мене за руку.",
            "I love you with all my heart, Petro. For the first night in twenty-three years I feel zero fear of tomorrow morning or this harsh world, because you are holding my hand."
          ); }
        },
        {
          cg: "cg_max_gena",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
          get text() { return L(
            "І я глибоко кохаю тебе, мій світлий, відважний хлопче. Від цієї тихої зоряної ночі в тебе назавжди є і вірний дім, і справжня родина, і любляче серце, яке невтомно битиметься поруч із твоїм за будь-яких випробувань.",
            "And I love you deeply, my bright, courageous soul. From this quiet starlit midnight onward you forever have a true home, a steadfast family, and a loving heart beating faithfully beside yours through every trial."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "gena" } },
          get text() { return L(
            "Чистий срібний місячний промінь повільно пливе по м’якому русявому волоссю Гени та розгорнутих сторінках чистого зошита, коли Петро лагідно цілує його у теплу скроню й довірливі вуста під мовчазною вартою високих зимових сузір’їв.",
            "A pure silver moonbeam drifts slowly across Gena’s soft sandy hair and the open pages of his equation notebook as Petro kisses his warm temple and trusting lips beneath the silent watch of high winter constellations."
          ); }
        }
      ]
    },

    max_love_rajesh: {
      bg: "barracks",
      music: "summer",
      get title() { return L("Калькуттське літо серед снігів", "Calcutta Summer in the Snow"); },
      effects: { affection: { rajesh: 15 }, noRivalry: true, flags: { maxLove_rajesh: true } },
      next: "week_after_weekday",
      lines: () => [
        {
          stage: { center: { char: "rajesh" } },
          get text() { return L(
            "За замерзлим вікном житлового крила беззвучно падає густий уральський сніг, а в затишному кутку доктора Раджеша горить свічка й духмяно парує масала-чай із кардамоном у латунних підсклянниках.",
            "Outside the frosted casement of the scholars’ quarters, Ural snow falls silently, while in Dr. Rajesh’s quiet corner candlelight warms steaming cardamom masala chai in filigree brass holders."
          ); }
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          get text() { return L(
            "Візьми склянку, мій любий Петре. Гвоздика, імбир і зелений кардамон з останніх калькуттських запасів — найкращі ліки проти імперської меланхолії.",
            "Take a glass, my dear Petro. Clove, ginger, and green cardamom from my last Calcutta tin—the finest remedy ever brewed against imperial melancholy."
          ); }
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          get text() { return L(
            "Ти примудряєшся створити вечір над Хуглі навіть у засніженому бараці, Раджеше. Що за томик лежить у тебе біля свічника?",
            "Somehow you conjure an evening beside the Hooghly River inside a snowbound barracks, Rajesh. What slim volume is resting beside your candlestick?"
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          get text() { return L(
            "Високий, шляхетний Раджеш лагідно всміхається, торкаючись пошарпаної сторінки бенгальських поезій Рабіндраната Тагора, списаної його тонкими нотатками на полях.",
            "Tall, graceful Rajesh smiles softly, resting long fingers upon a worn page of Rabindranath Tagore’s Bengali verses penciled with delicate marginal notes."
          ); }
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          get text() { return L(
            "Тагор писав: «Здається, я кохав тебе в незліченних формах і незліченних часах…» Я перечитував ці рядки тисячу разів, але зрозумів їх лише цієї зими — з тобою.",
            "Tagore wrote: ‘I seem to have loved you in numberless forms, numberless times…’ I read those lines a thousand evenings, yet understood them only this winter—with you."
          ); }
        },
        {
          cg: "cg_max_rajesh",
          music: "tender",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          get text() { return L(
            "Високий доктор Раджеш повільно знімає свої круглі окуляри, обережно відкладає їх поруч із різьбленими латунними підсклянниками й томиком Тагора та дивиться на Петра глибоким, оксамитово-теплим поглядом.",
            "Tall Dr. Rajesh slowly removes his round spectacles, setting them gently beside the filigree brass tea holders and Tagore’s verses before meeting Petro’s eyes with deep, velvety warmth."
          ); }
        },
        {
          cg: "cg_max_rajesh",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          get text() { return L(
            "Два неспокійні вигнанці з різних країв землі зустрілися на засніженому крижаному хребті Уралу, щоб несподівано знайти один в одному свій справжній дім. Доля має воістину дивовижну геометрію.",
            "Two restless exiles from distant corners of the earth met on the snowbound spine of the Urals only to discover their true sanctuary in one another. Fate keeps wondrous geometry."
          ); }
        },
        {
          cg: "cg_max_rajesh",
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          get text() { return L(
            "Твій непохитний спокій посеред бурі, твоя внутрішня гідність і лагідна київська іронія полонили мене задовго до того, як я наважився це вимовити, Петре. Моє серце більше не визнає жодних кордонів.",
            "Your unshakable calm inside the tempest, your quiet dignity, and your gentle Kyiv wit captivated me long before I dared speak it aloud, Petro. My heart recognizes no borders anymore."
          ); }
        },
        {
          cg: "cg_max_rajesh",
          sfx: "heart",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          get text() { return L(
            "Раджеш лагідно пригортає Петра в широкі, трепетні опівнічні обійми біля свічки, де живий пряний подих золотого калькуттського літа безслідно розтоплює найдовшу й найсуворішу північну зиму.",
            "Rajesh folds Petro tenderly into a wide, reverent midnight embrace beside the candle flame, where the spiced breath of golden Calcutta summer melts away the longest northern winter."
          ); }
        },
        {
          cg: "cg_max_rajesh",
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          get text() { return L(
            "Я безмежно кохаю тебе, прійотамо — мій найдорожчий друже й коханий. Пообіцяй мені цієї ночі, що коли ці мури впадуть, ми зустрінемо теплий мусонний дощ і над Гангом, і над твоїм Дніпром.",
            "I love you endlessly, priyotamo—my dearest companion and beloved. Promise me tonight that when these prison walls fall, we will watch warm monsoon rain sweep across both the Ganges and your Dnipro."
          ); }
        },
        {
          cg: "cg_max_rajesh",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          get text() { return L(
            "Обіцяю тобі всім серцем, дорогий Раджеше. Я кохаю тебе — і жодна північна зима чи тюремна імперія більше не має влади над нашими душами, доки ми бережемо це тихе незгасне світло удвох.",
            "I promise you with all my heart, dearest Rajesh. I love you—and neither northern winter nor any prison empire holds dominion over our souls so long as we guard this quiet, undying flame together."
          ); }
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          get text() { return L(
            "Під затишне потріскування воскової свічки, шелест поезій Тагора й теплий пряний аромат зеленого кардамону їхній ніжний, неквапливий поцілунок навіки єднає два далекі неба в одну глибоку, гармонійну й нероздільну нічну тишу.",
            "Amidst the gentle crackle of candle wax, open pages of Tagore’s verses, and the warm fragrance of green cardamom, their slow, tender kiss unites two distant skies into one deep, harmonious, indivisible midnight hush."
          ); }
        }
      ]
    },

    clash_valeria_klava: {
      bg: "lab",
      music: "valse_noir",
      get title() { return L("Вечірній самовар: Закон чи Воля", "Evening Samovar: Iron Order vs. Liberty"); },
      lines: () => [
        {
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "rajesh" } },
          get text() { return L(
            "Довгий кінець третього зимового тижня нарешті збирає всю втомлену лабораторію навколо киплячого, яскраво начищеного мідного самовара; за високими стрільчастими вікнами вже густішає синя груднева імла, тріщить вечірній мороз, а в тонких склянках духмяно парує гарячий міцний чай із сушеною лісовою малиною та м’ятою.",
            "The long close of the third winter week finally gathers the weary laboratory around the brightly polished, steaming brass samovar; beyond the tall arched windows blue December dusk thickens in the frost while strong tea brewed with wild raspberry leaf and mint steams in thin glasses."
          ); }
        },
        {
          speaker: "klava",
          stage: { left: { char: "marta" }, center: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Вище голови й не сумуйте так похмуро, панове поважні науковці! Я сьогодні роздобула новеньку синю платівку із золотим тромбоном самого Едді Рознера та щедру жменю справжнього одеського лимонного мармеладу — бо без живої музики в цій глушині навіть ваші атоми остаточно замерзають.",
            "Chins up and stop looking so funereal, my distinguished scholars! Tonight I tracked down a fresh blue pressing of Eddie Rosner’s golden trombone along with real Odesa lemon marmalade—because without living music out in this wilderness even your atoms freeze solid."
          ); }
        },
        {
          speaker: "valeria",
          stage: { left: { char: "valeria" }, center: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Рентгенівський джаз просто на лабораторному столі за десять хвилин до вечірнього обходу, Клаво? Ти хочеш перетворити режимний об’єкт на припортову таверну?",
            "Contraband X-ray jazz lying out on a laboratory bench ten minutes before evening rounds, Klava? Are you determined to turn a classified institute into a dockside tavern?"
          ); }
        },
        {
          speaker: "klava",
          stage: { left: { char: "valeria" }, center: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Краще припортова таверна з живими людьми, товаришу майор, ніж ідеальний мавзолей, де всі дихають виключно за стройовим статутом!",
            "Better a dockside tavern full of living human beings, Comrade Major, than a spotless mausoleum where everyone inhales strictly by parade-ground regulation!"
          ); }
        },
        {
          cg: "cg_heroine_clash",
          stage: { left: { char: "valeria" }, center: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Густа духмяна пара з мідного самовара здіймається між двома непримиренними жінками, мов театральна завіса: крицево зібрана Валерія у темному кітелі НКВС та зухвала Клава сходяться гарячими поглядами просто над чашкою Петра.",
            "Thick fragrant steam curls upward from the brass samovar between the two women like battle smoke: iron-poised Valeria in her dark NKVD uniform locks blazing eyes with defiant Klava right across Petro’s teacup."
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "valeria",
          stage: { left: { char: "valeria" }, center: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Ти справді думаєш, ніби мені приносять радість ці замки й обшуки?! Один-єдиний рапорт про підпільні платівки й контрабанду — і Москва ліквідує весь наш монастир разом із фізиками за двадцять чотири години!",
            "Do you truly imagine these padlocks and inspections bring me joy?! One single informant’s cable about bootleg records and contraband, and Moscow liquidates this entire monastery—physicists and all—within twenty-four hours!"
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "klava",
          stage: { left: { char: "valeria" }, center: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "А якщо живі люди розучаться сміятися, співати й почуватися вільними бодай пів години на вечір, то навіщо тоді взагалі виживати? Життя без контрабандного джазу, сміху й волі — це вже викопана могила, Валеріє!",
            "And if living people forget how to laugh, sing, and taste freedom for half an hour after dusk, what are we surviving for? Life stripped of contraband jazz, laughter, and liberty is already a grave, Valeria!"
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "sofiya",
          stage: { left: { char: "valeria" }, center: { char: "sofiya" }, right: { char: "klava" } },
          get text() { return L(
            "Ви обидві торкаєтеся надто болючої правди, дівчата… У довоєнному Харкові я на власні очі бачила, як одне необережне слово губило цілі інститути, але бачила й те, як постійний німий страх випалює душу зсередини.",
            "Both of you touch a terribly painful truth… Back in Kharkiv I watched one careless sentence doom entire institutes, yet I also witnessed how unbroken silent terror hollows the human spirit from within."
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "marta",
          stage: { left: { char: "valeria" }, center: { char: "marta" }, right: { char: "klava" } },
          get text() { return L(
            "Особисто я двома руками голосую за саксофон і лимонний мармелад! У стерильній мовчазній казармі жодна велика формула в голові не народиться — справжній науці потрібна жива іскра внутрішнього бунту!",
            "Personally I raise both hands for saxophones and lemon marmalade! Not a single great equation sparks inside a silent, sterile barracks—real discovery demands a living flash of inner rebellion!"
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "rajesh",
          stage: { left: { char: "valeria" }, center: { char: "rajesh" }, right: { char: "klava" } },
          get text() { return L(
            "У давній Індії казали: берег тримає річку, щоб вона не висохла в пустелі, але якщо стиснути річку камінням зусібіч — вода стане мертвою.",
            "An old Bengali proverb holds that riverbanks preserve the stream from vanishing into sand, yet wall a river in stone on every side and the water turns stagnant."
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "valeria",
          stage: { left: { char: "valeria" }, center: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Філософія прекрасна, докторе Раджеш, доки на порозі не стоїть спецтрибунал. Моя залізна дисципліна — це єдиний щит між вашими головами та ешафотом.",
            "Philosophy sounds lovely, Dr. Rajesh, right until a special tribunal boots down the door. My iron discipline is the sole shield standing between your heads and the scaffold."
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "klava",
          stage: { left: { char: "valeria" }, center: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Щит не повинен душити тих, кого захищає! Ковток контрабандного джазу й людського тепла дає нам сили не зламатися під цим небом.",
            "A shield isn’t meant to suffocate the people beneath it! One breath of contraband jazz and unguarded laughter is what keeps our spines unbroken under this sky."
          ); }
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "valeria" }, center: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Наш старий мідний самовар зараз вибухне від тиску значно швидше за дослідний реактор, якщо ви обидві негайно не переведете подих. І чомусь у кожній філософській суперечці всі погляди зрештою сходяться просто на моїй склянці чаю.",
            "Our old brass samovar is going to blow its lid well ahead of the experimental reactor unless both of you catch your breath. And somehow, in every philosophical storm, every pair of eyes converges straight upon my tea glass."
          ); }
        },
        {
          speaker: "valeria",
          stage: { left: { char: "valeria" }, center: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Тому що ти головний науковий керівник цієї групи, Петре Болбочане, і твоє слово має вагу для кожного в цій залі. Скажи вголос при всіх: нам потрібен залізний рятівний порядок чи безвідповідальний підпільний карнавал?",
            "Because you lead this scientific group, Petro Bolbochan, and every person in this room listens when you speak. Declare it plainly before us all: do we survive through iron protective order, or reckless underground carnival?"
          ); }
        },
        {
          speaker: "klava",
          stage: { left: { char: "valeria" }, center: { char: "bolbochan" }, right: { char: "klava" } },
          get text() { return L(
            "Не піддавайся похмурим казарменим страшилкам, любий Петре! Скажи їм по щирій совісті — хіба жива, нескорена душа вільного вченого не варта однієї забороненої джазової мелодії та теплого сміху біля вечірнього вогню?",
            "Don’t bow to grim barracks bogeymen, dear Petro! Tell everyone from pure conscience—isn’t the living, unbroken spirit of a free scientist worth one forbidden jazz melody and honest laughter beside the evening hearth?"
          ); }
        }
      ],
      choices: () => [
        {
          get text() { return L("Підтримати захисний порядок Валерії: без дисципліни Москва знищить усіх.", "Side with Valeria’s protective order: without discipline Moscow will crush us all."); },
          get label() { return this.text; },
          effects: { affection: { valeria: 10, klava: -7 }, resentment: { klava: 1 }, moral: -12, suspicion: -6, noRivalry: true },
          next: (st) => { st.week = 4; return "week_weekday_hub"; }
        },
        {
          get text() { return L("Стати на бік безстрашної волі Клави: без музики й гідності ми вже мертві.", "Side with Klava’s fearless liberty: without music and dignity we are already buried."); },
          get label() { return this.text; },
          effects: { affection: { klava: 10, valeria: -7 }, resentment: { valeria: 1 }, moral: 12, dignity: 6, noRivalry: true },
          next: (st) => { st.week = 4; return "week_weekday_hub"; }
        },
        {
          get text() { return L("Врівноважити суперечку сухою київською дипломатією й налити свіжого чаю обом.", "Mediate with dry Kyiv diplomacy and pour fresh steaming tea for both women."); },
          get label() { return this.text; },
          effects: { affection: { valeria: 4, klava: 4 }, dignity: 5, noRivalry: true },
          next: (st) => { st.week = 4; return "week_weekday_hub"; }
        }
      ]
    },

    clash_sofiya_marta: {
      bg: "lab",
      music: "valse_noir",
      get title() { return L("Вечірній самовар: Етика чи Блискавка", "Evening Samovar: Humane Shielding vs. High Voltage"); },
      lines: () => [
        {
          stage: { left: { char: "lev" }, center: { char: "bolbochan" }, right: { char: "gena" } },
          get text() { return L(
            "Напружений сьомий тиждень добігає свого кінця під сухий тріск білої крейди та затишний спів старого мідного самовара: широка грифельна дошка за спиною Петра Болбочана від краю до краю густо списана складними диференціальними рівняннями магнітного плазмового утримання для вирішального випробування установки «Бімба-1».",
            "Tense week seven winds to a close amidst the dry tap of white chalk and the steady hum of the old brass samovar; behind Petro Bolbochan’s bench, the wide slate blackboard stands covered edge to edge in differential equations for magnetic plasma confinement on Bimba-1."
          ); }
        },
        {
          speaker: "marta",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Годі вже нам обережно тупцювати на низьких струмах, колеги! Якщо завтра зранку ми сміливо подамо повні вісімдесят кіловольт просто на головні тороїдальні котушки, ми нарешті запалимо стійкий живий плазмовий шнур і назавжди засліпимо всіх прискіпливих московських ревізорів!",
            "Enough tiptoeing timidly around low test currents, colleagues! If tomorrow morning we boldly drive a full eighty kilovolts straight through the main toroidal coils, we will ignite a stable living plasma filament and dazzle every skeptical Moscow auditor once and for all!"
          ); }
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Вісімдесят кіловольт без завершеного свинцево-барієвого екрана, Марто?! Гальмівне випромінювання прошить пів лабораторії раніше, ніж ти встигнеш записати показники!",
            "Eighty kilovolts before the lead-barium shielding wall is sealed, Marta?! Hard bremsstrahlung radiation will flood half this hall before you finish logging a single reading!"
          ); }
        },
        {
          speaker: "marta",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Чиста фізика вимагає зухвалості, Софіє! Якщо ми місяць возитимемося з цеглинами захисту, комісія визнає наш проєкт мертвим і відправить усіх на лісоповал!",
            "Pure physics rewards audacity, Sofiya! If we spend another month stacking protective bricks, the commission will declare our program dead and ship us to timber camps!"
          ); }
        },
        {
          cg: "cg_heroine_clash",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Над гарячим мідним самоваром спалахує безкомпромісний двобій двох наукових світоглядів: непохитна, глибоко людяна Софія з дозиметричним журналом проти полум’яної «Фрау Бліц» із рулоном високовольтних схем.",
            "Above the steaming brass samovar an uncompromising duel of scientific worldviews ignites: steadfast, deeply humane Sofiya gripping her dosimetry ledger faces fiery ‘Frau Blitz’ brandishing high-voltage coil blueprints."
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "sofiya",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Фізика, яка калічить живих молодих лаборантів заради ефектного звіту перед московськими тиранами, назавжди втрачає право називатися наукою! «Бімба-1» ніколи й нізащо не повинна зашкодити жодній живій душі!",
            "Physics that irradiates living young assistants merely to dazzle Moscow tyrants forfeits every moral right to call itself science! Bimba-1 must never be allowed to harm a single living soul!"
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "marta",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "А фізик, який тремтить перед власною блискавкою, ніколи не зазирне за таємний обрій матерії! Ми стоїмо за один імпульс від відкриття всього століття — не можна гасити плазмову дугу з переляку!",
            "And a physicist who trembles before her own lightning will never peer beyond the secret horizon of matter! We stand one pulse away from the discovery of the century—we cannot smother the plasma arc!"
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "lev",
          stage: { left: { char: "sofiya" }, center: { char: "lev" }, right: { char: "marta" } },
          get text() { return L(
            "Ох, шановні колеги… Навіть на семінарах у Геттінгені ми сперечалися про квантові стрибки значно тихіше. Хоча мушу визнати гірку іронію: опромінений фізик уже нічого не відкриє, та й списаний у табір зек — також.",
            "Ah, esteemed colleagues… Even in Göttingen seminars we debated quantum leaps far more softly. Yet I must admit the bitter paradox: an irradiated physicist discovers nothing further, and neither does a prisoner shipped to felled timber."
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "gena",
          stage: { left: { char: "sofiya" }, center: { char: "gena" }, right: { char: "marta" } },
          get text() { return L(
            "Я щойно двічі перевірив інтеграл розсіювання по залі! При вісімдесяти кіловольтах Мартина плазма справді спалахне сліпуче, але жорсткий потік біля головного пульта керування перевищить безпечну межу рівно вчетверо…",
            "I just double-checked the hall’s scatter integral! At eighty kilovolts Marta’s plasma ring really will blaze brilliantly, yet hard radiation right beside the main operator console climbs fourfold past the safe limit…"
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "sofiya",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Чуєш цифри Гени, Марто? За тим пультом стоятимуть наші друзі! Жоден тріумф не вартий чужої крові й променевих опіків.",
            "Do you hear Gena’s numbers, Marta? Our own colleagues stand behind that console! No triumph on earth justifies invisible burns in human marrow."
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "marta",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Я сама стану за пульт першою, якщо треба! Коли покажемо Кремлю живу плазму, нам виділять тонни свинцю й повну недоторканність для всієї шарашки!",
            "I’ll stand at the switch myself if I have to! Once we show the Kremlin living plasma, they’ll grant us tons of lead and untouchable status for everyone here!"
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "lev",
          stage: { left: { char: "sofiya" }, center: { char: "lev" }, right: { char: "marta" } },
          get text() { return L(
            "Трагедія нашого віку в одній кімнаті: сумління Гіппократа проти вогню Прометея. Не заздрю я тобі сьогодні, Петре Миколайовичу.",
            "The whole tragedy of twentieth-century physics inside one room: Hippocratic conscience versus Promethean fire. I do not envy your chair tonight, Petro Mykolayovych."
          ); }
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Мій вечірній чай у підскляннику вже остаточно охолов, зате саме повітря посеред нашої лабораторії розжарилося майже до температури плазмової іонізації. Вирішили поставити остаточну крапку в цьому спорі моїм підписом у журналі?",
            "My evening tea has gone completely cold in its holder while the very air across our laboratory heated near plasma-ionization temperature. You both mean to settle this philosophical duel with my signature in the logbook?"
          ); }
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "Я благаю тебе всім серцем, Петре: постав безцінне людське здоров’я та чесний етичний захист вище за сліпу гонитву за кіловольтами. Навіть у неволі ми не маємо морального права перетворюватися на бездушних конструкторів смерті.",
            "I implore you with all my heart, Petro: place irreplaceable human health and ethical shielding above a blind race for kilovolts. Even inside captivity we have no moral right to become callous architects of harm."
          ); }
        },
        {
          speaker: "marta",
          stage: { left: { char: "sofiya" }, center: { char: "bolbochan" }, right: { char: "marta" } },
          get text() { return L(
            "А я гаряче прошу тебе повірити у великий науковий прорив, Петре Болбочане! Дозволь мені подати повні вісімдесят кіловольт завтра на світанку — і ми разом доведемо всьому світові, що чисту фізику неможливо спинити!",
            "And I passionately ask you to believe in a historic breakthrough, Petro Bolbochan! Authorize the full eighty kilovolts at dawn tomorrow—and together we will prove before the entire world that pure physics cannot be stopped!"
          ); }
        }
      ],
      choices: () => [
        {
          get text() { return L("Підтримати гуманну обережність Софії: спершу повний радіаційний захист людей.", "Back Sofiya’s humane caution: complete radiation shielding before any high-power run."); },
          get label() { return this.text; },
          effects: { affection: { sofiya: 10, marta: -7 }, resentment: { marta: 1 }, moral: 8, dignity: 7, noRivalry: true },
          next: (st) => { st.week = 8; return "week_weekday_hub"; }
        },
        {
          get text() { return L("Підтримати високовольтний прорив Марти: ризикнути заради 80-кіловольтної плазми.", "Back Marta’s high-voltage daring: authorize the bold 80-kilovolt plasma breakthrough."); },
          get label() { return this.text; },
          effects: { affection: { marta: 10, sofiya: -7 }, resentment: { sofiya: 1 }, bimba: 9, moral: -6, noRivalry: true },
          next: (st) => { st.week = 8; return "week_weekday_hub"; }
        },
        {
          get text() { return L("Поєднати математику екранування Софії з геометрією котушок Марти.", "Synthesize Sofiya’s shielding math directly into Marta’s magnetic coil geometry."); },
          get label() { return this.text; },
          effects: { affection: { sofiya: 4, marta: 4 }, bimba: 5, noRivalry: true },
          next: (st) => { st.week = 8; return "week_weekday_hub"; }
        }
      ]
    },

    clash_darya_nino: {
      bg: "kitchen",
      music: "valse_noir",
      get title() { return L("Вечірній самовар: Пайок чи Відкрите Вогнище", "Evening Samovar: Ration Ledger vs. Open Hearth"); },
      lines: () => [
        {
          stage: { left: { char: "darya" }, center: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Суворий одинадцятий тиждень зустрічає стародавній монастир скаженими січневими вітрами та сніговими заметами по самі вікна, тож сьогодні вечірній самовар перекочував униз до просторої теплої пекарні, де затишно пахне свіжим житнім хлібом, кмином і гарячим розтопленим сиром.",
            "Harsh week eleven batters the ancient monastery with howling January gales and snowdrifts piled up to the sills, drawing tonight’s evening samovar circle down into the spacious warm bakery kitchen fragrant with fresh rye loaves, caraway, and melted cheese."
          ); }
        },
        {
          speaker: "darya",
          stage: { left: { char: "darya" }, center: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Послухай мене уважно, Ніно, я щойно особисто звірила всі опечатані складські мішки! Уже за тиждень сюди нагряне сувора січнева інспекція військового округу, а в тебе за одну-єдину ніч безслідно зникло пів пуда добірного пшеничного борошна поза обліковою відомістю!",
            "Listen carefully to me, Nino—I just personally recounted every sealed storeroom sack! In barely a week the regional commissariat’s strict January inspection arrives here, yet in a single night half a pood of fine wheat flour vanished outside the ration ledger!"
          ); }
        },
        {
          speaker: "nino",
          stage: { left: { char: "darya" }, center: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Воно не зникло, Дашо, воно стало гарячими хачапурі для замерзлих вартових з третьої вежі й молодих лаборантів, які до півночі тремтіли над кресленнями!",
            "It didn’t vanish, Dasha—it turned into hot khachapuri for frostbitten sentries off the third watchtower and homesick young lab hands shivering until midnight!"
          ); }
        },
        {
          speaker: "taras",
          stage: { left: { char: "darya" }, center: { char: "taras" }, right: { char: "nino" } },
          get text() { return L(
            "Кхм… Товаришу сержант, я тут суто перевіряв справність печі… — бурмоче старшина Чумак, ніяково ховаючи за папахою рум’яну булочку з сиром.",
            "Ahem… Comrade Sergeant, I was strictly inspecting brickwork draft integrity… mutters Starshina Chumak, sheepishly hiding a steaming buttered cheese roll behind his fur cap."
          ); }
        },
        {
          cg: "cg_heroine_clash",
          stage: { left: { char: "darya" }, center: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Старшина Чумак бочком відступає до мідного самовара з недоїденою сирною булочкою в руці, а коло розжареної цегляної печі спалахує гаряча суперечка: непоступлива Дар’я з книгою обліку проти полум’яної Ніно біля хлібної лопати.",
            "Starshina Chumak sidles back toward the brass samovar clutching his half-eaten cheese roll, while beside the glowing brick oven a fierce clash erupts: unyielding Darya with the ration ledger versus fiery Nino by her wooden peel."
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "darya",
          stage: { left: { char: "darya" }, center: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Після вечірнього відбою всі печі мусять бути під надійним замком, а видача борошна — вивірена грам у грам! Якщо перевал замете снігом до березня або січнева комісія виявить нестачу, голодуватиме весь наш гарнізон!",
            "After evening curfew every oven grate must be securely padlocked and flour weighed down to the last gram! If blizzards bury the pass until March or January inspectors uncover a deficit, our entire garrison will starve!"
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "nino",
          stage: { left: { char: "darya" }, center: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Я ніколи в житті не повішу холодний замок на живу хлібну піч, чуєш мене?! Коли промерзлий солдат із вежі чи зажурений в’язень стукає в мої двері серед лютої січневої ночі, прогнати його — гріх перед Богом і людьми!",
            "I will never in my life hang a cold padlock across a living bread oven, do you hear me?! When a half-frozen sentry or homesick prisoner knocks softly on a brutal January night, turning them away betrays humanity itself!"
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "darya",
          stage: { left: { char: "darya" }, center: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Ти справді гадаєш, ніби в мене крижина замість живого серця?! Я підіймаю варту на нічні тренування й стережу кожен мішок зерна саме заради того, щоб до березневого сонця дожили всі без жодної втрати!",
            "Do you honestly believe an icicle beats inside my chest instead of a living heart?! I drill curfew watches in the snow and guard every grain sack precisely so every soul under these roofs survives to see March sunlight!"
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "taras",
          stage: { left: { char: "darya" }, center: { char: "taras" }, right: { char: "nino" } },
          get text() { return L(
            "Воно, звісно, військовий статут — святе й непорушне діло, Дарино… але коли молоді хлопці з охоронного батальйону гризуть мерзлий сухар на крижаному вітрі, одне гаряче сирне хачапурі Ніно рятує душу краще за овчинний кожух.",
            "Military regulations are sacred scripture, Daryna, no question there… yet when young battalion lads gnaw rock-hard biscuit in subzero wind, one steaming cheese khachapuri from Nino’s hearth saves a man’s spirit better than sheepskin."
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "nino",
          stage: { left: { char: "darya" }, center: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Людина живе не самими грамами у відомості, Дашо! Теплий окраєць і добре слово о півночі тримають людей людьми, коли навколо сама крига й неволя.",
            "People don’t survive on ledger columns alone, Dasha! Warm bread and kindness at midnight are what keep human beings human when everything around them is ice and captivity."
          ); }
        },
        {
          cg: "cg_heroine_clash",
          music: "bukovyna_hearth",
          speaker: "darya",
          stage: { left: { char: "darya" }, center: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "А якщо завтра інтендант опечатає кухню й віддасть тебе під трибунал за розтрату резерву, хто тоді пектиме їм хліб, Ніно? Моя суворість захищає і тебе також!",
            "And if a quartermaster seals this kitchen tomorrow and court-martials you for reserve deficits, who bakes their bread then, Nino? My strictness shields you too!"
          ); }
        },
        {
          cg: "cg_heroine_clash",
          speaker: "nino",
          stage: { left: { char: "darya" }, center: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Краще я відповідатиму за щедрість, ніж за черствість! Вогнище має світити тим, хто змерз, інакше воно перетворюється на холодний попіл.",
            "I would rather answer for generosity than hard-heartedness! A hearth exists to warm whoever comes in freezing—otherwise it’s nothing more than cold ash."
          ); }
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "darya" }, center: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Старшино Тарасе, доїдай уже швидше свою таємну «перевірку пічної тяги», бо просто на мене дивляться дві найрішучіші жінки всього зимового Уралу — одна зі сталевими ключами від комори, друга з гарячою хлібною лопатою.",
            "Starshina Taras, finish chewing your covert ‘oven-draft inspection’ quickly—two of the most determined women in all the winter Urals are staring straight at me, one gripping iron storeroom keys and the other a hot bread peel."
          ); }
        },
        {
          speaker: "darya",
          stage: { left: { char: "darya" }, center: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "Скажи їй чесно як досвідчена людина, що добре знає сувору ціну зимової облоги, Петре: без залізної пайкової дисципліни та чіткого нічного караульного режиму ми просто не переживемо безжальних січневих інспекцій!",
            "Tell her honestly as a seasoned man who knows the grim price of a winter siege, Petro: without strict ration discipline and unwavering curfew drills, none of us will survive the ruthless January commissariat inspections!"
          ); }
        },
        {
          speaker: "nino",
          stage: { left: { char: "darya" }, center: { char: "bolbochan" }, right: { char: "nino" } },
          get text() { return L(
            "А ти розсуди живим людським серцем, дорогий Петре! Хіба можна вішати замки на живе тепло й відмовляти змерзлим солдатам і тужливим в’язням у гарячому хачапурі, коли саме щедра доброта тримає наш маленький світ живим?",
            "Judge with a living human heart instead, dear Petro! How could anyone padlock living warmth or deny freezing soldiers and homesick prisoners hot khachapuri when open-handed kindness is what keeps our fragile world human?"
          ); }
        }
      ],
      choices: () => [
        {
          get text() { return L("Підтримати вартову дисципліну Дар’ї: суворий облік пайків урятує всіх у січні.", "Support Darya’s protective watch discipline: strict rationing gets everyone through January."); },
          get label() { return this.text; },
          effects: { affection: { darya: 10, nino: -7 }, resentment: { nino: 1 }, moral: -10, suspicion: -6, noRivalry: true },
          next: (st) => { st.week = 12; return "week_weekday_hub"; }
        },
        {
          get text() { return L("Підтримати щедрість відкритого вогнища Ніно: гарячий хліб і доброта тримають людей живими.", "Support Nino’s open-hearth generosity: hot bread and mercy keep everyone human."); },
          get label() { return this.text; },
          effects: { affection: { nino: 10, darya: -7 }, resentment: { darya: 1 }, moral: 10, battalion: 7, dignity: 6, noRivalry: true },
          next: (st) => { st.week = 12; return "week_weekday_hub"; }
        },
        {
          get text() { return L("Запропонувати позаобліковий «нічний термос-патруль», об’єднавши турботу обох.", "Propose an off-ledger ‘night-watch thermos patrol’ uniting Darya’s rounds with Nino’s oven."); },
          get label() { return this.text; },
          effects: { affection: { darya: 4, nino: 4 }, battalion: 4, noRivalry: true },
          next: (st) => { st.week = 12; return "week_weekday_hub"; }
        }
      ]
    }
  });
})();
