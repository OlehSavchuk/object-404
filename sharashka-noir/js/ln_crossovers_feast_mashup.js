// NOVELLA EXPANSION: COZY SAMOVAR CROSSOVERS, CARPATHIAN HEARTH FEAST & GRAND BANYA MASHUP III (UK / EN)
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  if (window.STORY_UK) {
    [
      "cozy_raj_darya_chai",
      "cozy_lev_valeria_chess",
      "cozy_nino_sofiya_kitchen",
      "cozy_gena_marta_roast",
      "cozy_rivals_truce",
      "cozy_gena_growth_arc",
      "banya_mashup_3",
      "banya_mashup_3_a",
      "banya_mashup_3_b",
      "quest_carpathian_feast",
      "quest_carpathian_feast_end"
    ].forEach((k) => {
      delete window.STORY_UK[k];
    });
  }

  window.STORY_SCENES = window.STORY_SCENES || {};

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 1. COZY SAMOVAR: DR. RAJESH TEACHES SGT. DARYA CALCUTTA MASALA CHAI
    // =========================================================================
    cozy_raj_darya_chai: {
      chapter: () => L(
        "ВЕЧІРНІЙ САМОВАР • КАЛЬКУТТСЬКИЙ МАСАЛА-ЧАЙ І ЧАВУННА СТУПКА",
        "EVENING SAMOVAR • CALCUTTA MASALA CHAI & THE CAST-IRON MORTAR"
      ),
      bg: "kitchen",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Тепла цікавість", "Warm Curiosity"),
          text: L(
            "Пізній зимовий вечір оповив монастирські мури синьою тишею, але з напівпрочинених дверей кухні раптом повіяло чимось неймовірним — підсмаженим зеленим кардамоном, свіжим імбиром і цейлонською корицею. Я вже ступив на поріг, коли біля цегляної печі пролунав лункий металевий «ХРУСЬ!».",
            "Late winter dusk wrapped the monastery walls in cobalt silence, yet from the half-open kitchen doorway drifted an astonishing perfume—toasted green cardamom, fresh ginger root, and Ceylon cinnamon bark. I was just crossing the threshold when a sharp metallic CRACK echoed beside the brick stove."
          )
        },
        {
          stage: {
            left: { char: "rajesh", mood: L("Сонячний учитель чаю", "Beaming Chai Teacher"), emote: "☀️" },
            right: { char: "darya", mood: L("Розтерла ступку на порох!", "Accidentally Crushed Mortar!"), emote: "😳" }
          },
          speaker: "darya",
          text: L(
            "Сержантка Дар'я Громова стояла посеред кухні червона по самі вуха, тримаючи в широких долонях дві рівні половинки товстостінної чавунної ступки: «Ой... товаришу докторе Раджешу, клянуся статутом, я лише злегка натиснула на кардамон! Хто ж знав, що уральський чавун кришиться, мов волоський горіх?!»",
            "Sergeant Darya Gromova froze in the middle of the kitchen crimson to the tips of her ears, holding two clean halves of a heavy cast-iron mortar in her broad palms: \"Whoa... Dr. Rajesh, I swear by the guard manual, I barely pressed the cardamom! Who knew Ural pig-iron cracks like a dry walnut?!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Двометровий доктор Раджеш Чаттерджі зайшовся таким дзвінким, сонячним реготом — наче теплий липневий грім прокотився над нашою засніженою кухнею — і дбайливо змів розчавлені зелені коробочки на чистий пергамент: «Жодної біди, сержантко Дашо! Ці руки здатні захистити весь наш монастир, а сьогодні вони навчаться найніжнішому чаю Калькутти!»",
            "Six-foot-three Dr. Rajesh Chatterjee burst into radiant laughter—like warm July thunder rolling straight through our snowbound kitchen—and carefully swept the fragrant crushed pods onto clean parchment: \"No harm done whatsoever, Sergeant Dasha! Those hands can defend our entire monastery, and tonight they shall master the gentlest masala chai in Calcutta!\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я підійшов ближче й із незворушною серйозністю оглянув лінію зламу на чавуні: «Як фізик мушу зафіксувати експериментальний факт, сержантко Громова: сталінградська виправка проти ливарного чавуну — рахунок один-нуль на вашу користь. На щастя, аромат кардамону від цього став лише переконливішим».",
            "Stepping closer, I inspected the clean fracture line in the iron with deadpan solemnity: \"As a physicist I must log the experimental result, Sergeant Gromova: Stalingrad grip versus Ural foundry iron—one-nil in your favor. Fortunately, the cardamom aroma only gained authority from the impact.\""
          )
        },
        {
          speaker: "darya",
          text: L(
            "«Та ну вас, Петре Миколайовичу, не смійтеся!» — Дар'я зніяковіло сховала обличчя за рукавом гімнастерки, але кутики її губ мимоволі здригнулися в усмішці. — «Я ж усе життя або вісімдесятикілограмові свинцеві цеглини в лабораторії тягаю, або дрова сокирою колю. Мені страшно до таких дрібних зерняток і торкатися...»",
            "\"Aw, quit teasing me, Petro Mykolaiovych!\" Darya ducked half her blushing face behind her tunic cuff, though a sheepish grin tugged at her lips. \"My whole life I've been hauling eighty-kilo lead shielding bricks or splitting birch logs with an axe. Touching tiny little spice seeds scares me stiff—everything breaks!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш дістав зі своєї дорожньої скриньки гладеньку латунну ступку з важким округлим товкачиком і поставив її перед Дар'єю: «У моєму домі на Коледж-стріт мати казала: прянощі не треба перемагати силою, Дашо. Їх треба будити, мов сонну пташку — м'яким перекочуванням зап'ястя, щоб коробочка розкрилася й віддала ефірну олію, але не згіркла».",
            "Rajesh fetched a smooth thick-walled brass mortar and rounded pestle from his Calcutta trunk, setting it gently before her: \"In my mother's house on College Street she always told me: spices are never conquered by force, Dasha. You wake them like a sleeping songbird—rolling the wrist softly so the green pod opens its essential oil without bruising bitter.\""
          )
        },
        {
          text: L(
            "Він накрив її напружену правицю своєю широкою смаглявою долонею, показуючи плавний круговий рух. Дар'я прикусила губу від старанності, тримаючи латунний товкачик із такою побожною обережністю, наче розміновувала німецький фугас посеред кришталевої крамниці.",
            "Guiding her tense wrist with two gentle fingers, Raj showed her the slow circular rock of the pestle. Darya bit her lip in fierce concentration, cradling the brass cylinder with such reverent caution you would think she was defusing an unexploded artillery shell inside a porcelain shop."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Чудово, саме так! Слухай, як вони співають!» — очі Раджеша засвітилися щирим захватом, коли під товкачиком Дар'ї тихо хруснув зелений кардамон, змішуючись зі скибочками імбиру, гвоздикою й паличкою кориці. — «Кардамон дарує мелодію, імбир — вогонь у грудях, а кориця — пам'ять про теплий бенгальський дощ над Хуглі».",
            "\"Splendid—just like that! Listen to them sing!\" Rajesh's dark eyes shone with delight as green cardamom pods popped softly beneath Darya's measured pressure, mingling with shaved ginger, cloves, and bruised cinnamon bark. \"Cardamom gives the melody, ginger brings hearth-fire to the ribs, and cinnamon carries the memory of warm monsoon rain over the Hooghly.\""
          )
        },
        {
          speaker: "darya",
          text: L(
            "Дар'я нахилилася над латунною чашею, вдихнула цитрусово-пряну хвилю й розгублено моргнула: «Слухайте... нічого не тріснуло! І пахне так, наче посеред січня раптом розквітнув цілий сад. Невже мої руки справді можуть робити щось таке делікатне?»",
            "Darya leaned over the brass bowl, inhaled the citrus-sweet spice cloud, and blinked in genuine wonder: \"Would you look at that... nothing cracked! And it smells like a whole summer orchard just bloomed in the middle of January. Can hands like mine really make something this gentle?\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Справжня ніжність, Дашо, можлива лише там, де є велика сила, яка вміє себе стримати, — тихо відповів я, підсуваючи ближче до жару емальований кухоль із молоком і джерельною водою. — Мій батько-залізничник одним ривком розчіплював змерзлі буфери вагонів, а ввечері чистив мені яблуко однією тоненькою спіраллю, не порвавши шкірки».",
            "\"True gentleness, Dasha, only exists where great strength knows how to hold back,\" I said quietly, edging the enamel pot of whole milk and spring water over the glowing embers. \"My railwayman father could wrench frozen freight couplings apart barehanded, yet peel an apple for me at night in one unbroken ribbon.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Коли чорний ассамський лист і розтерті Дар'єю спеції закипіли в густому молоці, забарвлюючи піну в колір темного бурштину, Раджеш узяв два бляшані кухлі й підняв струмінь високо над головою — «протягуючи» масала-чай у повітрі так майстерно, що по всій пекарні розійшовся оксамитовий медово-пряний пар!",
            "Once the brisk Assam tea leaves and Darya's crushed spices boiled up in creamy milk, turning the foam rich caramel-amber, Rajesh lifted two tin vessels high apart—'pulling' the steaming masala chai in a long golden arc through the air until velvety spiced mist filled every corner of the bakery!"
          )
        },
        {
          speaker: "darya",
          text: L(
            "Під бадьорий рахунок Раджеша — «Раз, два, сміливіше, сержантко!» — Дар'я сама повторила високий перелив між кухлями, не зронивши на плиту жодної краплі! Вона переможно засміялася, розливаючи пінистий напій по трьох гарячих чашках, і її очі сяяли гордістю дужче, ніж після стрільб на полігоні.",
            "Cheered on by Raj's rhythmic count—\"One, two, steady wrist, Sergeant!\"—Darya tried the high pour herself and caught every steaming drop without spilling a millimeter on the iron range! Laughing aloud in triumph, she poured three foaming mugs, glowing prouder than after scoring ten bullseyes on the rifle range."
          )
        },
        {
          stage: {
            left: { char: "rajesh", mood: L("Бенгальський тост!", "Bengali Toast!"), emote: "☕" },
            right: { char: "darya", mood: L("Щасливий рум'янець", "Proud Rosy Glow"), emote: "💗" }
          },
          speaker: "darya",
          text: L(
            "Ми цокнулися гарячими кухлями біля палахкотливих дверцят печі. Зробивши перший ковток, Дар'я блаженно примружилася й тихо підсунула найповнішу чашку з густою пінкою до мене: «Гріє ребра швидше за окопну горілку, чесне слово... Дякую вам обом. Пийте гарячим, Петре Миколайовичу, це мій перший калькуттський випуск!»",
            "We clinked hot enamel mugs beside the glowing firebox door. After one velvety sip, Darya closed her eyes in bliss and shyly nudged the fullest, foamiest cup toward my hand: \"Warms a soldier's ribs faster than trench vodka, honest to goodness... Thank you both. Drink up while it's piping hot, Petro Mykolaiovych—my very first Calcutta batch!\""
          )
        }
      ],
      choicePrompt: () => L(
        "ВЕЧІРНІЙ МАСАЛА-ЧАЙ — За що підняти гарячий кухоль?",
        "EVENING MASALA CHAI — What Toast Do You Raise?"
      ),
      choices: () => [
        {
          label: L(
            "☕ Випити за найсильнішу захисницю монастиря, чиї руки тепер варять найніжніший чай",
            "☕ Toast our monastery's strongest guardian—whose gentle hands now brew Calcutta's finest chai"
          ),
          effects: { affection: { darya: 7, rajesh: 5 }, noRivalry: true, dignity: 8, rubles: 6 },
          next: "week_after_weekday"
        },
        {
          label: L(
            "☀️ Подякувати Раджешу й Дар'ї за шматочок калькуттського літа посеред уральської хуги",
            "☀️ Thank Rajesh & Darya for bringing warm Calcutta summer into our Ural snowstorm"
          ),
          effects: { affection: { darya: 7, rajesh: 5 }, noRivalry: true, dignity: 8, rubles: 6 },
          next: "week_after_weekday"
        }
      ]
    },

    // =========================================================================
    // 2. COZY SAMOVAR: PROF. BERGER & MAJOR VALERIA OVER CHESS (MORAL CALLBACK)
    // =========================================================================
    cozy_lev_valeria_chess: {
      chapter: () => L(
        "ВЕЧІРНІЙ САМОВАР • ШАХОВИЙ ГАМБІТ БІЛЯ ВОГНЮ",
        "EVENING SAMOVAR • CHESS GAMBIT BESIDE THE SAMOVAR"
      ),
      bg: "office",
      music: "tender",
      clearStage: true,
      lines: (st) => {
        const moralVal = st.moral || 0;
        const lean = moralVal >= 15
          ? L(
              "Петро майже завжди обирає ризиковану свободу сумління замість зручної клітки",
              "Petro nearly always chooses risky freedom of conscience over a convenient cage"
            )
          : moralVal <= -15
            ? L(
                "Петро будує обережний захисний порядок не менш ретельно за вас, аби вберегти кожного",
                "Petro builds careful protective order no less vigilantly than you, to keep every soul safe"
              )
            : L(
                "Петро дивовижно тримає рівновагу між внутрішньою волею та обережним захистом своїх людей",
                "Petro walks a rare razor's edge between inner liberty and quiet protective care for his people"
              );
        const petroReply = moralVal >= 15
          ? L(
              "«Якщо людина за дротом забуде, який смак має власний вибір, Леве Соломоновичу, то навесні з цих стін вийде лише слухняна тінь, а не вчений».",
              "\"If a person behind wire forgets the taste of free choice, Lev Solomonovych, then come spring only an obedient shadow walks out of these walls, not a scientist.\""
            )
          : moralVal <= -15
            ? L(
                "«Поки за ворітьми лютує завірюха й московські ревізори, мій перший обов'язок — щоб жодне місце за нашим столом не спорожніло до весни».",
                "\"While blizzards and Moscow auditors prowl outside the gate, my first duty is making sure not a single chair at our table falls empty before spring.\""
              )
            : L(
                "«Стіни мають тримати тепло й спиняти хуртовину, майоре, але всередині дому люди повинні дихати на повні груди — інакше навіщо ті стіни?»",
                "\"Walls should hold warmth in and keep the blizzard out, Major, yet inside the house people must breathe freely—otherwise what are walls even guarding?\""
              );
        return [
          {
            protagMood: L("Вечірня зосередженість", "Quiet Evening Poise"),
            text: L(
              "Після відбою в обшитому темним дубом кабінеті панував рідкісний мир. За заґратованим вікном тихо сіявся сухий сніг, латунний самовар муркотів на кутовому столику, а різьблені самшитові фігури відкидали довгі бурштинові тіні на шахівницю.",
              "After lights-out, a rare stillness settled over the dark-oak office. Dry snow whispered against the barred casement, the brass samovar purred softly on its corner tray, and carved boxwood chessmen threw long amber shadows across the board."
            )
          },
          {
            stage: {
              left: { char: "lev", mood: L("Мудра задума", "Gentle Contemplation"), emote: "♟️" },
              right: { char: "valeria", mood: L("Зосереджений захист", "Focused Defense"), emote: "☕" }
            },
            text: L(
              "Майор Валерія Воронова сиділа у своєму бездоганно випрасуваному темно-чорному мундирі НКВС, проте чорні шкіряні рукавички лежали осторонь, а бліді пальці з насолодою грілися об срібний підсклянник із міцним чаєм, поки вона вивчала пішаковий ланцюг професора Бергера.",
              "Major Valeria Voronova sat upright in her crisp dark charcoal-black NKVD officer uniform, yet her black leather gloves lay folded aside and her pale fingers warmed gratefully around a silver tea-glass holder as she studied Prof. Berger's patient pawn chain."
            )
          },
          {
            speaker: "lev",
            text: L(
              "Коли я тихо увійшов зі свіжим окропом і сушеним липовим цвітом, Валерія миттю випрямилася за статутом — але Лев Соломонович лише лагідно усміхнувся у сиву бороду: «Проходьте, Петре. Ми саме обговорюємо ендшпіль, у якому головна невідома величина — це ви».",
              "When I stepped quietly inside carrying fresh boiling water and dried linden blossoms, Valeria stiffened reflexively to regulation posture—until Lev Solomonovych smiled into his silver beard: \"Come sit, Petro. We were just analyzing an endgame whose decisive variable happens to be you.\""
            )
          },
          {
            speaker: "valeria",
            text: L(
              "Валерія трохи збентежено відвела погляд і рішуче перевела білу туру на відкриту вертикаль: «Я лише доводила професорові просту істину, Болбочан. На відкритій крижаній місцевості незахищені клітини ведуть до катастрофи. Фортеця переживає зиму тільки завдяки суворій дисципліні».",
              "Valeria averted her gaze a fraction and slid her white rook decisively onto the open file: \"I was merely demonstrating an elementary truth to the Professor, Bolbochan. Across exposed winter terrain, unguarded squares invite disaster. A fortress survives January solely through strict discipline.\""
            )
          },
          {
            speaker: "lev",
            text: L(
              `Професор Бергер м'яко переставив чорного коня в центр дошки, навіть не оголошуючи загрози: «А я відповів майорові, що фортеця, де всі засуви замкнені ззовні, врешті заморожує власний гарнізон. Погляньте на нашого керівника групи, Валеріє: ${lean}».`,
              `Prof. Berger placed his black knight gently on a central outpost without uttering a single threat: "And I reminded the Major that a fortress bolted exclusively from the outside eventually freezes its own garrison. Observe our group leader, Valeria: ${lean}."`
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              `Я налив у її склянку свіжого гарячого чаю, дивлячись, як у темно-рубіновому настої кружляє пелюстка липи: ${petroReply}`,
              `Pouring fresh steaming tea into her glass until a golden linden petal swirled across the dark ruby surface, I met her eyes calmly: ${petroReply}`
            )
          },
          {
            speaker: "valeria",
            text: L(
              "Валерія довго дивилася у гарячу склянку, і сувора лінія її брів поволі пом'якшала: «У моєму дитинстві під Вологдою хуртовини замітали хати під самі стріхи. Дід щовечора підгортав сніг під зруб і перевіряв віконниці — не для того, щоб замкнути нас у темряві, а щоб вітер не задув лампаду й діти не застудилися».",
              "Valeria stared down into the steaming glass for a long beat while the stern crease between her brows gradually softened: \"In my childhood outside Vologda, blizzards buried timber houses to the eaves. Every dusk my grandfather banked snow high against the logs and latched the shutters—not to lock us in darkness, but so the gale wouldn't blow out the lamp or chill the children.\""
            )
          },
          {
            speaker: "lev",
            text: L(
              "«Ось ви й самі назвали різницю, дитино моя, — тихо мовив Лев Соломонович, поправляючи окуляри. — Державна машина вчила вас називати кожен мур страхом і наглядом. Але я бачу, чия рука щомісяця виписує для бараків додаткове вугілля й чиє перо зупиняється над дрібними доносами».",
              "\"There—you have named the difference yourself, my child,\" Lev Solomonovych murmured softly, adjusting his spectacles. \"State manuals trained you to call every wall surveillance and fear. Yet an old physicist notices whose signature quietly doubles the barracks coal allotment every month, and whose pen pauses above petty informant slips.\""
            )
          },
          {
            stage: {
              left: { char: "lev", mood: L("Лагідна проникливість", "Warm Insight"), emote: "✨" },
              right: { char: "valeria", mood: L("Спіймана на доброті!", "Caught Being Kind!"), emote: "😳" }
            },
            speaker: "valeria",
            text: L(
              "Щічки Валерії миттєво спалахнули аж до високого коміра темного кітеля: «Це... це суто раціональна виробнича необхідність, професоре! Замерзлі теоретики повільніше пишуть крейдою й псують мені квартальну звітність перед Москвою! Жодної сентиментальності!»",
              "Valeria's cheeks flushed bright rose right down to the stiff collar of her dark tunic: \"That—that is strictly rational operational efficiency, Professor! Shivering theorists write chalk equations thirty percent slower and ruin my quarterly Moscow progress tables! Zero sentimentality!\""
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              "«Звісно, товаришко майор, — лагідно підтакнув я з абсолютно кам'яним виразом обличчя. — Особливо суто виробничою була та банка малинового варення, яка загадково з'явилася в лазареті після того, як аспірант П'ятаков застудив горло».",
              "\"Naturally, Comrade Major,\" I agreed with unimpeachable gravity. \"Especially that jar of Vologda raspberry preserves that mysteriously materialized on the infirmary shelf ten minutes after Aspirant Pyatakov lost his voice.\""
            )
          },
          {
            speaker: "lev",
            text: L(
              "На шахівниці професор Бергер запропонував витончений розмін ферзів, перевівши партію в чисту, симетричну рівновагу, де жоден король більше не стояв під прицілом: «Бачите? Коли двоє гравців довіряють честі одне одного, їм не потрібні залізні клітки, щоб зберегти мир на дошці».",
              "Across the board, Prof. Berger offered an elegant queen exchange that dissolved the sharp tactical tension into symmetric harmony where neither king stood hunted: \"You see? When two players trust one another's restraint, no iron cage is needed to preserve peace on the board.\""
            )
          },
          {
            stage: {
              left: { char: "lev", mood: L("Почесна нічия", "Honorable Draw"), emote: "🤝" },
              right: { char: "valeria", mood: L("Тиха усмішка", "Rare Soft Smile"), emote: "💗" }
            },
            speaker: "valeria",
            text: L(
              "Валерія повільно перевела білого слона на тихе захисне поле, визнаючи почесну нічию, і вперше за вечір усміхнулася без жодної броні: «Ви хитрий дипломат, професоре Бергере. У Москві за таку філософію ставлять на олівець... а тут вона чомусь звучить майже логічно».",
              "Valeria slid her white bishop onto a quiet sanctuary square, accepting the honorable draw, and allowed herself an unguarded half-smile: \"You are a dangerous diplomat, Professor Berger. In Moscow such philosophy earns a red pencil mark in one's file... yet beside this samovar it almost sounds rigorous.\""
            )
          },
          {
            speaker: "valeria",
            text: L(
              "Вона крадькома зиркнула на мене поверх срібного підсклянника й тихо кашлянула: «...Хм. Професоре Бергере, якщо цей упертий київський фізик наллє мені ще гарячого липового чаю й зіграє партію сам, я, мабуть, сьогодні забуду помітити, що патефон Зайцевої крутить джаз аж до опівночі».",
              "Glancing sideways up at me over the rim of her silver tea holder, she cleared her throat softly: \"...Hmph. Professor Berger, if that stubborn Kyiv physicist pours me one more glass of hot linden tea and plays the next board himself, I might even forget to notice Zaitseva's gramophone spinning until midnight.\""
            )
          }
        ];
      },
      choicePrompt: () => L(
        "ШАХІВНИЦЯ БІЛЯ САМОВАРА — Як відповісти Валерії та професору?",
        "CHESS BESIDE THE SAMOVAR — How Do You Answer Valeria & Prof. Berger?"
      ),
      choices: () => [
        {
          label: L(
            "♟️ Налити Валерії гарячого липового чаю й сісти за шахівницю на вечірній реванш",
            "♟️ Pour Valeria steaming linden tea and take the chair opposite her for a quiet rematch"
          ),
          effects: { affection: { valeria: 7 }, noRivalry: true, suspicion: -6 },
          next: "week_after_weekday"
        },
        {
          label: L(
            "🕯️ Подякувати їй за «виробниче тепло» в бараках, пообіцявши зберегти цю таємницю",
            "🕯️ Thank her discreetly for keeping our winter hearth warm—strictly off the official record"
          ),
          effects: { affection: { valeria: 7 }, noRivalry: true, suspicion: -6 },
          next: "week_after_weekday"
        }
      ]
    },

    // =========================================================================
    // 3. COZY SAMOVAR: NINO'S KHACHAPURI MEETS SOFIYA'S KHARKIV CHERRY VARENYKY
    // =========================================================================
    cozy_nino_sofiya_kitchen: {
      chapter: () => L(
        "ВЕЧІРНІЙ САМОВАР • ХАРКІВСЬКІ ВИШНІ ТА КАХЕТИНСЬКЕ СОНЦЕ",
        "EVENING SAMOVAR • KHARKIV CHERRIES & KAKHETIAN SUN"
      ),
      bg: "kitchen",
      music: "jazz",
      item: "dishes",
      clearStage: true,
      lines: () => [
        {
          item: "dishes",
          protagMood: L("Зачарований теплом", "Warmed to the Soul"),
          text: L(
            "За вікнами монастирської пекарні завивала січнева хурделиця, але всередині панувало справжнє свято: у золотому світлі гасової лампи танцював борошняний пилок, а біля розжареної цегляної печі пліч-о-пліч чаклували Софія Вишневська та двадцятидворічна Ніно Кіпіані.",
            "Beyond the monastery bakery casements howled a fierce January gale, yet inside glowed a sanctuary of golden lamplight and dancing flour dust where Sofiya Vyshnevska and twenty-two-year-old Nino Kipiani stood shoulder-to-shoulder at the wide oak pastry board."
          )
        },
        {
          item: "dishes",
          stage: {
            left: { char: "sofiya", mood: L("Вишневі вареники", "Cherry Varenyky"), emote: "🌸" },
            right: { char: "nino", mood: L("Гаряче хачапурі!", "Molten Khachapuri!"), emote: "🍷" }
          },
          speaker: "nino",
          text: L(
            "Ніно врочисто вихопила з челюстів печі широку дерев'яну лопату, на якій шкварчав рум'яний човник аджарського **хачапурі** на кахетинський лад — з розплавленим білим сиром, сонячним жовтком посередині й щедрим шматочком вершкового масла: «Софійко, люба, дивися, яке золото!»",
            "With theatrical flourish Nino slid a long wooden peel from the brick oven, unveiling a golden boat-shaped Adjaruli **khachapuri** baked Kakhetian-style—bubbling with molten white cheese, crowned by a sun-bright egg yolk and melting butter: \"Sofiya darling, look at this pure sunshine!\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "У відповідь Софія поставила поруч глибоку глиняну миску пухких напівмісяців — харківських **вареників із вишнями**, що купалися в бурштиновому топленому маслі й виблискували дрібками дорогоцінного білого цукру, пускаючи густий рубіновий сік.",
            "Right beside it, Sofiya set down a steaming stoneware bowl of plump crescent-shaped Kharkiv **sour-cherry varenyky**, swimming in golden clarified butter, glistening with precious white sugar crystals, and bleeding drops of dark ruby juice."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Вах, погляньте на цей шедевр високої дипломатії!» — дзвінко вигукнула Ніно, підводячись навшпиньки, щоб обійняти Софію за припорошене борошном плече. — «Зліва — твої харківські вареники з вишнями, справа — моє гаряче хачапурі! Якщо Україна і Грузія об'єдналися біля однієї печі — уральська зима офіційно капітулювала!»",
            "\"Vakh, behold a masterpiece of high diplomacy!\" Nino exclaimed brightly, rising on tiptoe to loop an arm around Sofiya's flour-dusted shoulder. \"On the left—your Kharkiv cherry varenyky; on the right—my molten khachapuri! Once Ukraine and Georgia unite beside one warm oven, Ural winter has officially surrendered!\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я струсив сніг із коміра й шанобливо схилив голову перед обома господинями: «Пані амбасадорки, як незалежний експерт із термодинаміки мушу засвідчити: жоден реактор у Москві не випромінює стільки живої енергії, скільки цей стіл».",
            "Brushing courtyard snow from my collar, I bowed gravely before both culinary ambassadors: \"Mesdames Ambassadors, as an independent thermodynamics referee I must certify that no reactor in Moscow radiates half as much life-giving energy as this oak table.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Тоді негайно до справи, батоно Петре!» — Ніно хрумко відламала гарячий ріжок сирного човника, розмішала ним жовток із тягучим сиром і простягнула мені й Софії. — «У Тбілісі кажуть: хто їсть хачапурі виделкою — той не розуміє поезії!»",
            "\"Then straight to laboratory testing, Batono Petro!\" Nino tore off the crispy pointed prow of the cheese-boat, swirled yolk and butter deep into the stretchy molten cheese, and offered the first bites to Sofiya and me. \"In Tbilisi we say anyone who eats khachapuri with a fork understands nothing of poetry!\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія тихо розсміялася, куштуючи солонувато-вершковий хліб, а тоді поклала на тарілку Ніно три гарячі вишневі вареники: «Обережно, Нінусю, всередині кипить вишневий сік! Моя бабуся під Харковом завжди казала: якщо вареник не бризне рубіновим літом — значить, тісто ліпили без любові».",
            "Sofiya laughed softly as she savored the rich, salty-creamy bread, then spooned three plump cherry varenyky onto Nino's plate: \"Careful, dear Nino, the cherry juice inside is piping hot! My grandmother outside Kharkiv always said if a varenyk doesn't burst with ruby summer, the dough was rolled without love.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ніно заплющила очі від першого укусу, коли кислувата стигла вишня зустрілася з солодким тістом і маслом: «Ой, мамо рідна... це ж чистий оксамит! Знаєш, Софіє, у нашому дворі в Телаві росла стара мореля над глиняною піччю *тоне*. Бабуся Тамара співала багатоголосся, поки пекла хліб... ще до тридцять сьомого року, коли наш великий стіл спорожнів».",
            "Nino closed her eyes at the first bite as bright tart cherry met tender buttered dough: \"Oh, sweet heavens... pure velvet! You know, Sofiya, an old sour-cherry tree grew right beside the clay *tone* oven in our Telavi courtyard. Grandmother Tamara sang polyphonic hymns while baking... back before thirty-seven scattered our family table.\""
          )
        },
        {
          stage: {
            left: { char: "sofiya", mood: L("Світла пам'ять роду", "Tender Family Memory"), emote: "🕯️" },
            right: { char: "nino", mood: L("Тепла солідарність", "Heartfelt Kinship"), emote: "💗" }
          },
          speaker: "sofiya",
          text: L(
            "Усмішка Софії стала тихою й глибокою; вона лагідно накрила маленьку, вимазану борошном долоню Ніно своєю рукою: «І наш харківський дім розвіяли тієї ж осені, Ніно. Вони думали, що коли заберуть стіни й книжки, ми забудемо, хто ми є. А бабусині руки живуть у кожному защипі тіста».",
            "Sofiya's smile turned quiet and luminous; she rested her palm gently over Nino's small flour-dusted hand: \"That same autumn swept through our Kharkiv home too, Nino. They imagined if they confiscated walls and books, we would forget who we are. Yet our grandmothers' hands live on in every pinch of dough.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Імперії вміють перекроювати карти й ставити печатки на архівах, — неквапно промовив я, дивлячись на вогонь у печі. — Але поки живий смак вишні з материнського саду й теплий хліб, яким діляться з друзями, їхні циркуляри безсилі. Моя мама на Буковині ліпила точно таку плетену косичку по краю вареника».",
            "\"Empires know how to redraw maps and padlock archives,\" I said quietly, watching the birch embers shift. \"Yet as long as the taste of cherries from a mother's orchard and warm bread broken among friends endure, every censor's stamp fails. My own mother used to pleat that exact wheat-ear braid along every varenyk seam.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Очі Ніно знову заіскрилися непереможним кахетинським вогником: «Покажи мені цю українську косичку просто зараз, Софійко! А я навчу тебе скручувати гострі носики аджарського човника так туго, щоб жодна крапля сулугуні не втекла на черінь!»",
            "Nino's dark eyes sparkled anew with irrepressible Kakhetian fire: \"Teach me that Ukrainian wheat-ear pleat right this minute, Sofiya! And I'll show your fingers the Tbilisi twist for sealing an Adjaruli cheese-boat prow so not a single drop of melted sulguni ever escapes!\""
          )
        },
        {
          text: L(
            "За хвилину обидві дівчини схилилися над залишками теплого тіста, весело сміючись під далеке потріскування патефонного джазу з коридору: жодної тіні суперництва — лише дві юні хранительки домашнього вогнища, які зшивали пам'ять своїх родів посеред крижаного Уралу.",
            "Within moments both women bent heads together over the remaining warm dough, trading bright laughter over the faint crackle of corridor gramophone jazz—not a shadow of rivalry between them, only two keepers of the hearth stitching ancestral memory back together across frozen Ural exile."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія, з білою цяточкою борошна на щоці, підсунула до мене велику спільну тарілку, де поруч парували вишневі вареники й золотий клин хачапурі: «Сідай швидше до вогню, Петрику! Поки ми ділимося стравами наших матерів і бабусь, жодна завірюха за мурами не забере нашого дому».",
            "With a smudge of white flour on her cheek, Sofiya slid a generous shared platter toward me where ruby-juiced cherry varenyky nestled right against molten Georgian cheese-bread: \"Sit close to the fire, Petro! So long as we share the dishes our mothers and grandmothers taught us, no storm outside these walls can ever take home away.\""
          )
        }
      ],
      choicePrompt: () => L(
        "КУЛІНАРНА ДИПЛОМАТІЯ — Як вшанувати спільний вечір біля печі?",
        "CULINARY DIPLOMACY — How Do You Honor Their Shared Hearth?"
      ),
      choices: () => [
        {
          label: L(
            "🥟 Скуштувати і вишневі вареники Софії, і гаряче хачапурі Ніно, піднявши тост за їхніх бабусь",
            "🥟 Savor both Sofiya's cherry varenyky and Nino's molten khachapuri with a quiet toast to their grandmothers"
          ),
          effects: { affection: { sofiya: 6, nino: 6 }, noRivalry: true, rubles: 8 },
          next: "week_after_weekday"
        },
        {
          label: L(
            "🔥 Закотити рукави й самому зліпити буковинську косичку на тісті під сміх обох господинь",
            "🔥 Roll up your sleeves and pleat a Bukovynian braid on the last dough round beside them both"
          ),
          effects: { affection: { sofiya: 6, nino: 6 }, noRivalry: true, rubles: 8 },
          next: "week_after_weekday"
        }
      ]
    },

    // =========================================================================
    // 4. COZY SAMOVAR: GENA'S "REAL NUMBERS" BOAST & MARTA'S CLOCKWORK LESSON
    // =========================================================================
    cozy_gena_marta_roast: {
      chapter: () => L(
        "ВЕЧІРНІЙ САМОВАР • УЯВНІ ЧИСЛА ТА ПРАЗЬКІ ШЕСТЕРНІ",
        "EVENING SAMOVAR • IMAGINARY NUMBERS & PRAGUE CLOCKWORK"
      ),
      bg: "lab",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Іронічний арбітр", "Amused Referee"),
          text: L(
            "Вечірня зміна в головній фізичній залі вже добігала кінця. Я саме варив на пальнику Бунзена духмяну жолудево-цикорієву «еспресо-каву», коли двадцятитрирічний русявий аспірант Гена П'ятаков бадьоро покрокував до грифельної дошки Марти Ліндеманн, розмахуючи крейдою, мов гусарською шаблею.",
            "Evening shift in the main physics hall was winding down. I was brewing fragrant roasted-acorn and chicory 'espresso' over a Bunsen ring when twenty-three-year-old sandy-blonde Gena Pyatakov marched straight up to Marta Lindemann's slate blackboard flourishing a stick of chalk like a hussar's saber."
          )
        },
        {
          stage: {
            left: { char: "gena", mood: L("Тріумфальна лекція!", "Triumphant Lecture!"), emote: "✏️" },
            right: { char: "marta", mood: L("Передчуття бурі...", "Storm Approaching..."), emote: "⚡" }
          },
          speaker: "gena",
          text: L(
            "«Фройляйн Марто, вітайте раціоналізацію!» — гордо оголосив Гена, поправляючи комір піджака. — «Я переписав ваш високовольтний контур для котушки і прибрав усі ці зайві уявні одиниці та комплексні експоненти! Справжня передова фізика має стояти на реальних числах, а не на містичних коренях із мінус одиниці!»",
            "\"Fraulein Marta, behold streamlined engineering!\" Gena proclaimed proudly, puffing out his lapel. \"I rewrote your high-voltage coil oscillator circuit and crossed out every last unnecessary imaginary unit and complex exponential! Real vanguard physics stands on solid real numbers, not mystical square roots of minus one!\""
          )
        },
        {
          text: L(
            "У лабораторії запала така дзвінка тиша, що стало чути, як за вікном осипається іній із соснової гілки. Двадцятидворічна празька вундеркіндка повільно опустила латунну годинникарську лупу, а її фіалково-сірі очі розширилися до небезпечної високовольтної напруги.",
            "Such crystalline silence fell over the laboratory bench that you could hear frost needles slipping off a pine bough outdoors. Twenty-two-year-old Prague prodigy Marta slowly lowered her brass watchmaker's loupe while her violet-gray eyes widened to lethal kilovolt potential."
          )
        },
        {
          stage: {
            left: { char: "gena", mood: L("Вуха вже червоніють!", "Ears Turning Crimson!"), emote: "😳" },
            right: { char: "marta", mood: L("Оперний празький гнів!", "Operatic Prague Roast!"), emote: "💥" }
          },
          speaker: "marta",
          text: L(
            "«МАЙН ГОТТ, ГЕРР КОСМІЧНА САМОВПЕВНЕНІСТЬ!» — голос Марти загримів під склепінням, мов орган у соборі Святого Віта, а її вказівний палець застукав по дошці зі швидкістю кулемета. — «Ти щойно викреслив дев'яностоградусний реактивний зсув фази між індуктивністю та ємністю! Без комплексного імпедансу твій „прямолінійний“ контур випарує мідні шини швидше, ніж закипить мій кавник!»",
            "\"MEIN GOTT, HERR COSMIC OVERCONFIDENCE!\" Marta's voice reverberated off the monastery vaulting like the pipe organ of St. Vitus Cathedral while her forefinger machine-gunned the slate. \"You just erased the ninety-degree reactive phase shift between inductance and capacitance! Without complex impedance your 'straightforward' circuit will vaporize our copper busbars faster than my espresso pot boils!\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена миттєво спалахнув буряковим рум'янцем від шиї до самого чуба й почав гарячково крутити крейду в пальцях: «Та я ж... це просто крейда вогка трапилася, Марто Карлівно! І освітлення під цим кутом спотворює індекс індуктивності...»",
            "Gena instantly blazed beet-red from collar to forelock, rolling the chalk frantically between ink-smudged fingers: \"Well, I only—the chalk was damp tonight, Marta Karlovna! And the lamp glare at this angle makes your inductance subscript look totally ambiguous...\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Перш ніж празька блискавка спопелила нашого аспіранта остаточно, я підійшов до дошки з двома гарячими бляшаними чашечками жолудевої кави: «Дозвольте оголосити хвилинне перемир'я, колеги. Віддамо Геннадію належне: активний опір постійного струму в нижній гілці він порахував охайно — просто спробував сплющити колесо, що обертається, у плоску лінійку».",
            "Before Prague ball-lightning could char our junior aspirant to ash, I stepped smoothly between them bearing steaming tin demitasse cups of acorn espresso: \"Allow me to declare a sixty-second ceasefire, colleagues. Credit where due: Gennady did compute the DC resistance branch cleanly—he merely tried flattening a spinning wheel into a flat wooden ruler.\""
          )
        },
        {
          text: L(
            "Почувши спокійний тон, Гена вперше не став сперечатися — його плечі тихо опустилися, і він винувато буркнув собі під ніс, що на третьому курсі їм начитували змінні струми похапцем перед евакуацією, і він так і не побачив фізичного змісту за формулою Ейлера.",
            "Hearing the unmocking tone, Gena dropped his defensive bluster for once—his shoulders sagged slightly, and he admitted under his breath that wartime evacuation had rushed their third-year AC circuit lectures until Euler's exponential felt like pure paper trickery he couldn't picture."
          )
        },
        {
          stage: {
            left: { char: "gena", mood: L("Щирий подив", "Surprised Curiosity"), emote: "⚙️" },
            right: { char: "marta", mood: L("Несподівана лагідність", "Unexpected Gentleness"), emote: "✨" }
          },
          speaker: "marta",
          text: L(
            "Театральна суворість Марти раптом розтанула. Вона зробила ковток гіркої жолудевої кави, тихо зітхнула й дістала зі своєї шкіряної сумки оксамитову скриньку з батьківської годинникарні на Староміській площі: «...Гаразд, не вішай носа, упертий Геннадію. Сідай сюди на табурет — ближче до лампи».",
            "Marta's operatic fury melted in an instant. Taking one sip of bitter acorn coffee, she exhaled softly and reached into her leather tool satchel for a velvet-lined cedar box from her father's horological shop off Prague's Old Town Square: \"...Oh, stop looking tragic, stubborn Gennady. Pull that stool closer to the lamp.\""
          )
        },
        {
          text: L(
            "На дубовому столі заблищали три тонко виточені латунні шестерні анкерного механізму, зчеплені під прямим кутом. Марта обережно повернула головне колесо великим пальцем так, що тінь від штифта на білому аркуші паперу почала плавно гойдатися вперед-назад, мов справжня косинусоїда!",
            "Out onto the oak bench gleamed three finely milled brass escapement gears meshed at right angles. Gently rotating the primary wheel with her thumb, Marta angled the desk lamp so a brass pin's shadow glided smoothly back and forth across white graph paper in a living cosine wave!"
          )
        },
        {
          speaker: "marta",
          text: L(
            "«Дивись на тінь, Гено, — голос Марти став напрочуд теплим і зосередженим, без жодної краплі глузування. — На папері ти бачиш лише реальну напругу, яка росте і спадає. Але щоб знати, куди вона рушить за мить — вгору чи вниз — треба знати кут повного латунного колеса! Уявна вісь — це не привид, це просто другий вимір обертання, який зберігає енергію в полі котушки».",
            "\"Watch the shadow, Gena,\" Marta explained, her voice remarkably warm and unhurried, stripped of every trace of sarcasm. \"On flat paper you see only real voltage rising and falling. Yet to know whether it climbs or drops next millisecond, you must track the full brass wheel's rotation! The imaginary axis isn't a ghost—it's simply the perpendicular turn storing energy inside the magnetic field.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена подався вперед, затамувавши подих, поки золоті зубці тихо цокали під його пальцями: «Чекайте... тобто множення на *i* — це буквально поворот цієї празької шестерні рівно на чверть оберту без втрати моменту?! Чому ж нам у підручнику цього ніхто так не показав?!»",
            "Gena leaned in breathless as the golden gear teeth clicked steadily beneath his fingertips: \"Wait a second... so multiplying by *i* is literally turning this Prague pinion one quarter-revolution ahead without losing torque?! Why on earth didn't a single textbook ever show it like that?!\""
          )
        },
        {
          speaker: "marta",
          text: L(
            "Марта ледь помітно усміхнулася, поправляючи пасмо волосся за вухом: «Бо більшість авторів підручників ніколи не ремонтували баштових курантів, як мій тато в Празі. Мені було дванадцять, коли він пояснив мені фазу саме на цих трьох коліщатах. А тепер бери суху крейду й сам поверни фазовий вектор на місце!»",
            "Marta smiled faintly, tucking a stray lock behind her ear: \"Because most textbook authors never repaired astronomical tower clocks with my father in Prague. I was twelve when he taught me phase angles on these very three wheels. Now take a dry stick of chalk and restore my phase vector yourself!\""
          )
        },
        {
          stage: {
            left: { char: "gena", mood: L("Справжнє осяяння!", "Genuine Eureka!"), emote: "💡" },
            right: { char: "marta", mood: L("Задоволена наставниця", "Pleased Clockmaker"), emote: "☕" }
          },
          speaker: "bolbochan",
          text: L(
            "Сяючи від щирого захвату, Гена власноруч відновив усі комплексні рівняння імпедансу й навіть помітив, де демпферний конденсатор зменшить пульсацію на два кіловольти! Марта схвально плеснула в долоні («Не такий уже й безнадійний, герр П'ятаков!»), і ми втрьох цокнулися бляшаними чашечками за красу обертової фази.",
            "Glowing with authentic excitement, Gena restored every complex impedance term across the lower slate himself—even spotting where a snubber capacitor shaved two kilovolts of ripple off the coil! Marta clapped once in crisp approval (\"Not hopeless after all, Herr Pyatakov!\"), and all three of us clinked tin espresso cups to rotating phases."
          )
        }
      ],
      choicePrompt: () => L(
        "НІЧНИЙ УРОК БІЛЯ ДОШКИ — Як підсумувати спільне відкриття?",
        "LATE-NIGHT BLACKBOARD LESSON — How Do You Arbitrate the Finale?"
      ),
      choices: () => [
        {
          label: L(
            "⚙️ Похвалити празькі шестерні Марти й закріпити знайдений Геною демпфер у схемі «Бімби-1»",
            "⚙️ Praise Marta's Prague clockwork pedagogy and adopt Gena's snubber tweak into Bimba-1"
          ),
          effects: { affection: { marta: 7, gena: 5 }, noRivalry: true, bimba: 7 },
          next: "week_after_weekday"
        },
        {
          label: L(
            "☕ Підлити обом гарячої жолудевої кави за найкращий дует теорії й годинникарського мистецтва",
            "☕ Refill both their acorn espresso cups—toasting Object-404's finest new circuit partnership"
          ),
          effects: { affection: { marta: 7, gena: 5 }, noRivalry: true, bimba: 7 },
          next: "week_after_weekday"
        }
      ]
    },

    // =========================================================================
    // 5. MIDWINTER TRUCE: BUBNOV'S BRAVE BLUFF & RIVALS HELPING EACH OTHER
    // =========================================================================
    cozy_rivals_truce: {
      chapter: () => L(
        "ПЕРЕМИР'Я ПОСЕРЕД ЗИМИ • БЛЕФ БУБНОВА ТА ТИХА ДОБРОТА",
        "MIDWINTER TRUCE • BUBNOV'S BLUFF & QUIET KINDNESSES"
      ),
      bg: "boiler",
      music: "cossack",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Зимова тривога", "Midwinter Vigilance"),
          text: L(
            "У середині зими мороз за мурами «Об'єкта-404» впав до мінус тридцяти восьми. Коли іній укрив кам'яні склепіння білою кригою, міська управа Зарічного раптом урізала наш тижневий пайок березових дров удвічі.",
            "At the dead heart of winter, frost outside Object-404 plunged to minus thirty-eight. Just as white rime coated the stone ribs of the monastery, the Zarechny town supply office abruptly slashed our weekly birch firewood ration in half."
          )
        },
        {
          stage: {
            left: { char: "taras", mood: L("Хмурий підрахунок", "Grim Tally"), emote: "❄️" },
            right: { char: "bubnov", mood: L("Раптова рішучість!", "Sudden Resolve!"), emote: "🧮" }
          },
          speaker: "taras",
          text: L(
            "Біля чавунних котлів старшина Тарас Чумак похмуро зміряв поглядом останній стос полін: «До світанку вистигнуть і бараки, і скляні вакуумні лампи в залі, Петре Миколайовичу. А той пихатий інтендант на вартівні навіть слухати не хоче!»",
            "Down beside the cast-iron boilers, Starshina Taras Chumak eyed the dwindling woodpile grimly: \"By dawn both the barracks radiators and your glass vacuum tubes upstairs will crack, Petro Mykolaiovych. And that pompous town quartermaster at the gatehouse won't budge!\""
          )
        },
        {
          text: L(
            "І раптом завжди боязкий, рум'яно-лисий рахівник **Семен «Балаганов» Бубнов** рішуче поправив дротяні окуляри, затиснув під пахвою стару дерев'яну рахівницю, мов маршальський жезл, і рушив просто до прохідної!",
            "All at once, normally timid, rosy-bald supply clerk **Semyon 'Balaganov' Bubnov** straightened his wire spectacles, tucked his battered wooden abacus under one arm like a field marshal's baton, and marched straight up to the courtyard gatehouse!"
          )
        },
        {
          stage: {
            center: { char: "bubnov", mood: L("Геніальний блеф!", "Heroic Clerk Bluff!"), emote: "🥒" }
          },
          speaker: "bubnov",
          text: L(
            "Я ледь встиг стати в дверях, коли Бубнов із рушничним ляскотом гепнув рахівницею об стіл ситого постачальника й загримів міністерським баритоном: «Ви що, товаришу, порушуєте Таємну Постанову Раднаркому №404-Б про критичну температуру турбін і стратегічного огіркового розсолу?!»",
            "I reached the doorway just as Bubnov slammed his wooden abacus onto the fur-coated quartermaster's desk like a rifle shot and boomed in ministerial baritone: \"Are you willfully violating Secret Sovnarkom Decree 404-B on the Critical Thermal Stability of Special Turbines and Pickled Brine Reserves?!\""
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Не кліпнувши жодного разу, Семен переможно клацнув трьома кісточками рахівниці перед самим носом чиновника: «Падіння температури на два градуси вимагає вашого особистого підпису у московській Формі №19-Ч про зрив оборонного графіка! Писати ваше прізвище великими літерами?!»",
            "Without blinking once, Semyon snapped three abacus beads right beneath the official's nose: \"A two-degree drop requires your personal signature on Moscow Form 19-Ch accepting responsibility for defense-schedule failure! Shall I spell your surname in block capitals?!\""
          )
        },
        {
          text: L(
            "Побліднувши від магічних слів «особистий підпис у Формі №19-Ч», переляканий постачальник за тридцять секунд поставив круглу печатку на **подвійний** саний обоз сухих березових дров із міського резерву!",
            "Turning pale as chalk at the dread words 'personal signature on Form 19-Ch,' the terrified town quartermaster stamped an emergency release for a **double** sledge-convoy of bone-dry seasoned birch logs on the spot!"
          )
        },
        {
          stage: {
            left: { char: "taras", mood: L("Козацька повага!", "Cossack Respect!"), emote: "🔥" },
            right: { char: "bubnov", mood: L("Ноги тремтять, дух сяє", "Knees Shaking, Proud!"), emote: "😅" }
          },
          speaker: "bolbochan",
          text: L(
            "Коли за ворітьми вже рипіли сани з білокорої березою, у котельні коліна Бубнова нарешті затремтіли й він обмахнув лисину хустинкою — аж поки ми з Чумаком не потисли йому обидві руки: «Семене Івановичу, сьогодні ви врятували весь монастир без жодного пострілу!»",
            "Once two heaped sledges of white-bark birch creaked inside our gates, Bubnov's knees finally turned to jelly behind the boiler—until Chumak and I clasped both his hands in salute: \"Semyon Ivanovych, tonight you defended this entire monastery without firing a single shot!\""
          )
        },
        {
          text: L(
            "Свіжий березовий вогонь загудів у димарях, наповнюючи крижані коридори золотим теплом — і ця маленька відвага мовчки розтопила давню осінню колючість між суперницями по всій шарашці.",
            "Fresh birch flames roared up the monastery flues, sending golden warmth pulsing down every icy corridor—and that single spark of courage quietly melted months of autumn friction between rival pairs across the facility."
          )
        },
        {
          stage: {
            left: { char: "darya", mood: L("Мовчазна турбота", "Silent Kindness"), emote: "🌾" },
            right: { char: "nino", mood: L("Розчулена посмішка", "Touched Smile"), emote: "💗" }
          },
          text: L(
            "У сутінках біля пекарні сержантка Дар'я — яка ще тиждень тому сперечалася з Ніно за пайки — тихо принесла на плечі десятикілограмовий мішок білого пшеничного борошна з вартової комори, поклала зверху ялинову гілочку біля печі Ніно й непомітно пішла.",
            "At dusk outside the bakery, Sgt. Darya—who had sparred sharply with Nino over rations a week prior—quietly shouldered a ten-kilo sack of fine wheat flour from the guard larder, left it beside Nino's warm oven topped with a green pine sprig, and slipped away unseen."
          )
        },
        {
          stage: {
            left: { char: "sofiya", mood: L("Сині волошки на рукаві", "Stitching Cornflowers"), emote: "🪡" },
            right: { char: "marta", mood: L("Сонна вдячність", "Sleepy Gratitude"), emote: "✨" }
          },
          text: L(
            "А на теплій лаві біля батареї Софія побачила пропалений електричною дугою рукав Марти — і без жодного слова про їхні наукові суперечки сіла поруч із голкою та синьою ниткою, вишиваючи охайні захисні волошки поверх дірки, поки зморена Марта довірливо схилила голову їй на плече.",
            "Beside the warm hall radiator, Sofiya spotted the arc-scorched tear on Marta's wool cuff—and without uttering a word of their theoretical debates, sat beside her with needle and blue thread, embroidering neat cornflowers over the burn while drowsy Marta leaned softly against her shoulder."
          )
        },
        {
          stage: {
            left: { char: "valeria", mood: L("Дивиться на сніг", "Quietly Looking Away"), emote: "🕯️" },
            right: { char: "klava", mood: L("Тепла вдячність", "Grateful Nod"), emote: "✨" }
          },
          speaker: "valeria",
          text: L(
            "Пізніше в засніженому переході до лазарету майор Валерія ніс у ніс зіткнулася з Клавою, під чиєю хусткою дзенькнули контрабандні пляшечки чебрецевого сиропу від кашлю для застуджених вартових. Клава завмерла — та Валерія лише щільніше запахнула шинель і тихо мовила у вікно: «Іди швидше, Зайцева, поки сніг свіжий. Я нічого не бачила».",
            "Later in the snowy infirmary passage, Major Valeria rounded a corner straight into Klava, whose shawl clinked unmistakably with smuggled bottles of honey-thyme cough syrup for wheezing 312th sentries. Klava froze—yet Valeria simply drew her dark greatcoat closer, gazed out the frosted pane, and murmured: \"Hurry along, Zaitseva, while fresh snow falls. I saw nothing.\""
          )
        },
        {
          speaker: "klava",
          text: L(
            "Клава тепло всміхнулася їй очима й прошепотіла: «Доброї ночі, товаришко майор». Зустрівши мій погляд у кінці коридору, ми всі троє без слів зрозуміли: у таку люту зиму люди за колючим дротом виживають лише тоді, коли стають одне одному щитом.",
            "Klava gave a soft, genuine smile—\"Goodnight, Comrade Major\"—and slipped softly down the hall. Catching Valeria's quiet glance from the corridor lamp, I knew without speaking that people survive deepest winter behind barbed wire only when they become one another's shelter."
          )
        }
      ],
      effects: {
        affection: { valeria: 5, sofiya: 5, darya: 5, marta: 5, klava: 5, nino: 5 },
        noRivalry: true,
        battalion: 10,
        dignity: 10
      },
      next: "week_after_weekday"
    },

    // =========================================================================
    // 6. GENA'S GROWTH ARC (WEEK 15+): TRUE HUMILITY & BREAKTHROUGH
    // =========================================================================
    cozy_gena_growth_arc: {
      chapter: () => L(
        "ЗМУЖНІННЯ ВЧЕНОГО • «Я НЕ ЗНАВ, СКІЛЬКИ ВСЬОГО НЕ ЗНАЮ»",
        "MAKING OF A PHYSICIST • 'I DIDN'T KNOW HOW MUCH I DIDN'T KNOW'"
      ),
      bg: "lab",
      music: "hymn",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Нічна варта науки", "Midnight Watch"),
          text: L(
            "Було вже далеко за північ: у тихому теоретичному кутку лабораторії горіла лише одна лампа під зеленим скляним абажуром, де ми з професором Левом Бергером і доктором Раджешем перевіряли московські креслення зовнішнього кожуха.",
            "Well past midnight, only a single green-shaded desk lamp burned in the quiet theoretical alcove where Prof. Lev Berger, Dr. Rajesh, and I were reviewing Moscow's stamped blueprints for the outer pressure casing."
          )
        },
        {
          stage: {
            left: { char: "gena", mood: L("Тиха зосередженість", "Quiet Earnestness"), emote: "📓" },
            center: { char: "lev", mood: L("Уважний погляд", "Attentive Gaze"), emote: "📐" },
            right: { char: "rajesh", mood: L("Добрий привіт", "Warm Welcome"), emote: "☕" }
          },
          text: L(
            "Важкі дубові двері тихо рипнули, і до зали увійшов двадцятитрирічний Гена П'ятаков — але без жодного сліду звичної гучної пихи. Ніяких гасел із порога: лише темні кола від трьох безсонних ночей під очима й товстий цератовий зошит, дбайливо притиснутий обома руками.",
            "The heavy oak door clicked open and twenty-three-year-old Gena Pyatakov stepped inside—without a trace of his usual autumn swagger. No loud declarations from the threshold: only dark hollows of three sleepless nights beneath his eyes and a thick oilcloth notebook held carefully in both hands."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш привітно підвів голову від паперів, готуючись налити чай і почути чергову зухвалу теорію, а Лев Соломонович повільно відклав авторучку, одразу відчувши зміну в поставі юнака.",
            "Rajesh looked up warmly toward the kettle, half-expecting another bold proclamation, while Lev Solomonovych slowly set down his fountain pen, sensing immediately the changed bearing in the young aspirant."
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена обережно поклав розгорнутий зошит на стіл перед нами й заговорив тихо, але твердо: «Петре Миколайовичу... професоре Бергере... я всю осінь гнівався, кричав і сперечався з усіма, бо навіть не розумів, скільки всього я насправді не знаю».",
            "Gena laid the neatly ruled notebook open before us and spoke in a quiet, steady voice: \"Petro Mykolaiovych... Professor Berger... I spent all autumn getting angry and arguing loudly because I didn't know how much I didn't know.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Коли я приїхав сюди після прискорених евакуаційних курсів і побачив вас — київську школу Кравчука, празьку точність Марти, калькуттські ряди Раджеша, — мені стало страшно, — чесно зізнався він, не ховаючи очей. — Здавалося, якщо я хоч раз скажу „я не розумію“, мене спишуть як баласт».",
            "\"When I arrived from rushed wartime institute classes and saw all of you—Kravchuk's Kyiv school, Marta's Prague precision, Rajesh's Calcutta series—I was terrified,\" he admitted openly without dropping his gaze. \"I thought if I ever once said 'I don't understand,' I'd be exposed as dead weight.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я підсунув для нього вільний стілець під зелене світло лампи: «Справжній фізик, Геннадію, народжується рівно в ту хвилину, коли вмирає поза і починається чесне запитання до природи. Покажи нам, над чим ти не спав три ночі».",
            "I pulled an empty chair straight into the green circle of lamplight beside me: \"A true physicist is born at the exact instant posturing dies and an honest question to nature begins, Gennady. Show us what kept your lamp burning three nights running.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Указівка гостро заточеного олівця Гени навіть не здригнулася, коли він розгорнув офіційне московське креслення фланцевого кожуха — підписане апаратом академіка Крутова — і застосував тензорний метод граничних напружень із наших вечірніх семінарів.",
            "Gena's sharpened pencil tip never trembled as he laid out Moscow's official flange-casing blueprint—initialed by Academician Krutov's ministry bureau—and applied the boundary-layer tensor stress method from our evening seminars."
          )
        },
        {
          text: L(
            "Перша сторінка, друга, третя: кожен символ Крістоффеля, коефіцієнт теплового розширення сталі й інтеграл зсуву вздовж зварного шва були перевірені трьома незалежними способами з бездоганно виведеними межами похибки червоним чорнилом!",
            "Page one, page two, page three: every Christoffel symbol, steel thermal-contraction coefficient, and weld-seam shear integral stood triple-checked by three independent paths, complete with rigorous error bounds inked neatly in red!"
          )
        },
        {
          stage: {
            left: { char: "gena", mood: L("Точний розрахунок!", "Flawless Tensor Proof!"), emote: "✨" },
            center: { char: "lev", mood: L("Вражена повага", "Deep Admiration"), emote: "🔍" },
            right: { char: "rajesh", mood: L("Широкі очі!", "Astounded Pride!"), emote: "⚡" }
          },
          speaker: "gena",
          text: L(
            "«Ось тут, у сьомому вузлі, — спокійно показав Гена. — Москва рахувала кожух за кімнатної температури. Але коли в березні крижана річкова вода зустрінеться з імпульсним скиданням пари, виникне резонансний зріз, який розірве головний клапан просто під час пуску!»",
            "\"Right here at node seven,\" Gena pointed calmly. \"Moscow modeled the casing solely at static room temperature. When March ice-melt cooling water meets pulsed steam-relief surge, thermal shear resonance fractures the main valve straight across the neck!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Професор Бергер двічі пробіг очима фінальну перевірку граничних умов, повільно зняв окуляри, підвівся з крісла й обома руками міцно потис забруднену чорнилом правицю юнака: «Погляньте на цей аркуш, Петре. Жодного пропущеного припущення. Відсьогодні, Геннадію, ви — справжній фізик».",
            "Prof. Berger scanned the final boundary proof twice, removed his spectacles softly, and rose from his armchair to clasp the young man's ink-stained right hand in both of his: \"Look at this sheet, Petro. Not a single skipped assumption. From tonight onward, Gennady, you are a true physicist.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Двометровий Раджеш засяяв від вуха до вуха й по-братськи обійняв Гену за плечі: «Браво, мій юний друже! У Калькутті, коли учень перемагає власну гординю й чистою математикою рятує життя всієї лабораторії, професори самі заварюють йому святковий масала-чай!»",
            "Six-foot-three Rajesh beamed from ear to ear and clapped a brotherly arm around Gena's shoulders: \"Bravo, my young friend! In Calcutta, when a scholar conquers his own pride and saves lives through pure mathematics, the senior faculty brews masala chai in his honor!\""
          )
        },
        {
          stage: {
            left: { char: "gena", mood: L("Щира скромність і щастя", "Humble & Moved"), emote: "🥹" },
            center: { char: "lev", mood: L("Горда батьківська усмішка", "Proud Mentor's Smile"), emote: "📐" },
            right: { char: "rajesh", mood: L("Сяючий захват!", "Beaming Pride!"), emote: "☀️" }
          },
          speaker: "gena",
          text: L(
            "Вперше за всі місяці Гена не став ховатися за жартами — його очі під зеленою лампою трохи заблищали від вологи, коли він потер потилицю: «Дякую вам... Петре Миколайовичу, Леве Соломоновичу, Раджешу. За те, що не махнули на мене рукою восени, коли я був нестерпним».",
            "For the first time all winter Gena neither bluffed nor deflected—his eyes glistened slightly in the green lamplight as he rubbed the back of his neck: \"Thank you... Petro Mykolaiovych, Lev Solomonovych, Raj. For never giving up on me back in autumn when I was insufferable.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я вписав ім'я аспіранта Г. П'ятакова першим рядком в офіційний протокол аварійного посилення клапана, скріпивши його своїм підписом поруч із підписом Бергера, поки Раджеш розливав по чотирьох бляшаних кухлях гарячий пряний чай на честь народження нового вченого.",
            "I inscribed Junior Aspirant G. Pyatakov on the top author line of our corrective valve-reinforcement protocol, counter-signing right beside Prof. Berger while Rajesh poured four steaming tin cups of spiced night chai to toast the birth of a real scientist."
          )
        }
      ],
      effects: { affection: { gena: 7 }, bimba: 10, dignity: 12, moral: 10, suspicion: -6 },
      next: "week_after_weekday"
    },

    // =========================================================================
    // 7–9. BANYA SCHEDULE MASHUP III: KLAVA, NINO & GRAND ALL-FOUR STEAM CHAOS
    // =========================================================================
    banya_mashup_3: {
      chapter: () => L(
        "КЕДРОВА БАНЯ • ПЕРЕПЛУТАНИЙ РОЗКЛАД III",
        "CEDAR BANYA • SCHEDULE MIX-UP III"
      ),
      bg: "banya",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Стоїчний спокій", "Stoic Composure"),
          text: L(
            "Суботній вечір у монастирській кедровій бані видався на диво тихим. Чоловіча зміна щойно розійшлася по бараках, а за розкладом на крейдяній дошці залишалося ще цілих пів години законної тиші — рідкісна нагода подумати без московських ревізорів над головою.",
            "Saturday evening inside the monastery cedar bathhouse felt blissfully serene. The rest of the men's shift had just strolled back to barracks, and according to the chalk schedule outside, thirty honest minutes of solitude remained—a rare sanctuary free of Moscow auditors."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Охайно загорнутий у лляне простирадло й у своїй вірній конусоподібній повстяній шапці, я неквапно хлюпнув березовим настоєм на вишнево-розпечене каміння, вдихаючи густу хвилю кедрової живиці та евкаліпту.",
            "Wrapped neatly in a linen bath-sheet and wearing my trusty conical wool-felt banya hat, I calmly ladled warm silver-birch infusion across the cherry-red stones, breathing deep as fragrant cedar resin and eucalyptus mist billowed up."
          )
        },
        {
          text: L(
            "Чого я аж ніяк не міг знати з верхньої полиці — то це того, що двадцять хвилин тому в передбаннику одна невгамовна одеська інтендантка шпилькою для волосся тихесенько перевела стрілку стінного годинника рівно на тридцять хвилин уперед!",
            "What I could not possibly observe from the upper aspen bench was that twenty minutes earlier out in the vestibule, a certain irrepressible Odessa quartermaster had delicately nudged the wall clock's minute hand thirty minutes forward with a hairpin!"
          )
        },
        {
          text: L(
            "Важкі соснові двері парної протяжно зарипіли, впускаючи струмінь свіжого повітря — і просто крізь густу сріблясту пару всередину безтурботно ввійшли **Клава та двадцятидворічна Ніно** в банних рушниках!",
            "The heavy pine steam-room door creaked wide open on brass hinges—and straight through the swirling silver birch vapor strolled **Klava and twenty-two-year-old Nino** wrapped in bath towels!"
          )
        },
        {
          cg: "cg_banya_klava_nino",
          speaker: "klava",
          text: L(
            "«Ой, а хто це в нас тут наодинці запарює березові віники?» — Клава навіть не подумала збентежитися, спираючись рукою в бік і хитро підморгуючи мені крізь пару: «Яка приємна несподіванка зустріти нашого пунктуального керівника посеред жіночої години~»",
            "\"Well, well—look who's steaming silver-birch branches all by himself~\" Klava didn't even pretend to gasp, resting one hand on her hip with a shameless Odessa wink: \"Fancy meeting our punctual chief physicist right in the middle of ladies' hour!\""
          )
        },
        {
          cg: "cg_banya_klava_nino",
          speaker: "nino",
          text: L(
            "Поруч із нею розпашіла мініатюрна Ніно зайшлася дзвінким, заливчастим сміхом, притискаючи до себе запітнілий дерев'яний кухоль хлібного квасу: «Вах, батоно Петре! У цьому повстяному дзвоні на голові ви виглядаєте вдвічі поважніше, ніж на семінарі з тензорного аналізу!»",
            "Beside her, rosy-cheeked four-foot-eleven Nino burst into musical giggles, clutching a frosted wooden mug of dark bread kvass to her chest: \"Vakh, Batono Petro! In that pointed felt bell-hat you look twice as solemn and dignified as during tensor calculus seminar!\""
          )
        },
        {
          cg: "cg_banya_klava_nino",
          speaker: "bolbochan",
          text: L(
            "Не ворухнувши жодною бровою, я поправив криси повстяної шапки рівно на два міліметри: «За лабораторним хронометром зараз дев'ятнадцята тридцять шість, громадянко Зайцева. Отже, прискорити сам потік часу в цьому передбаннику могли лише одні одеські пальці».",
            "Without flinching an eyelash, I adjusted the brim of my felt banya hat by two precise millimeters: \"By the laboratory chronometer it is nineteen thirty-six, Citizen Zaitseva—meaning only one pair of Odessa fingers in Object-404 could have accelerated time itself out in the vestibule.\""
          )
        },
        {
          cg: "cg_banya_klava_nino",
          speaker: "klava",
          text: L(
            "Клава грудно розсміялася, обмахуючись духмяним березовим віником («Уральські морози викликають спонтанний зсув годинникових пружин, Петрику!»), а Ніно гостинно простягнула мені кухоль холодного квасу з м'ятою — я вже підвівся, щоб галантно вклонитися й вийти...",
            "Klava laughed throatily, fanning her collarbones with a leafy birch *venik* (\"Ural frosts cause spontaneous clockwise spring drift, Petryk!\"), while Nino generously held up her mug of mint-spiced kvass—and I was just rising to bow politely and take my leave..."
          )
        },
        {
          cg: "cg_banya_all_four",
          shake: true,
          text: L(
            "— КОЛИ СОСНОВІ ДВЕРІ ПАРНОЇ РОЗЧАХНУЛИСЯ ВДРУГЕ! Крізь клуби білої березової пари на поріг бадьоро ступили **Софія та двадцятидворічна Марта** з липовим милом, свіжими рушниками й дерев'яним термометром у руках!",
            "—WHEN THE HEAVY PINE DOOR SWUNG WIDE OPEN A SECOND TIME! Straight through the billowing birch mist stepped **Sofiya and twenty-two-year-old Marta** carrying linden soap, folded towels, and a wooden bathhouse thermometer!"
          )
        },
        {
          cg: "cg_banya_all_four",
          speaker: "sofiya",
          text: L(
            "На пів секунди в парній запала абсолютна тиша — а тоді скельця окулярів Софії миттєво стали молочно-білими від пари, а її обличчя залив густий півонієвий рум'янець: «Ой, Боже милий... Петрику?! Але ж на годиннику в роздягальні вже восьма з чвертю!»",
            "For half a heartbeat nobody breathed—then Sofiya's spectacles fogged solid milk-white in an instant as a brilliant peony blush raced to her hairline: \"Oh, dear heavens—Petro?! B-but the dressing-room clock already says quarter past eight!\""
          )
        },
        {
          cg: "cg_banya_all_four",
          shake: true,
          speaker: "marta",
          text: L(
            "Марта виставила вперед дерев'яний спиртовий термометр, мов фехтувальну шпагу, вмить рожевіючи від спеки: «МАЙН ГОТТ! ГРУБЕ ПОРУШЕННЯ ТЕРМОДИНАМІЧНОГО РОЗКЛАДУ! СТО ЧОТИРИ ГРАДУСИ ЗА ЦЕЛЬСІЄМ І НЕВРАХОВАНИЙ КЕРІВНИК ГРУПИ НА ВЕРХНІЙ ПОЛИЦІ!»",
            "Marta aimed her wooden alcohol thermometer like a fencing rapier, flushing bright pink in the heatwave: \"MEIN GOTT! FLAGRANT THERMODYNAMIC SCHEDULE VIOLATION! 104 DEGREES CELSIUS AND AN UNACCOUNTED CHIEF PHYSICIST ON THE UPPER TIER!\""
          )
        },
        {
          cg: "cg_banya_all_four",
          speaker: "nino",
          text: L(
            "Ніно весело захихотіла з-за широкого березового віника, відпиваючи ковток холодного квасу: «Заходьте швидше, дівчата, бо випустите найкращу кахетинську пару! Батоно Петро саме читав нам лекцію про теорію відносності одеських годинників!»",
            "Nino giggled behind a broad silver-birch *venik* before taking a delighted sip of cold kvass: \"Hurry inside and shut the door, girls, you're letting out prime steam! Batono Petro was just lecturing us on the Special Relativity of Odessa wall clocks!\""
          )
        },
        {
          cg: "cg_banya_all_four",
          speaker: "klava",
          text: L(
            "Клава від задоволення аж присіла на нижню кедрову лаву, регочучи над влаштованим нею чотиристороннім переполохом, поки засліплена парою Софія марно протирала окуляри краєм рушника, а Марта вже перегрівалася, мов радіолампа без охолодження!",
            "Klava dissolved into triumphant laughter on the lower cedar tier, relishing the four-way logjam she had engineered, while blind-fogged Sofiya dabbed helplessly at her lenses with a towel corner and Marta began overheating like an uncooled vacuum triode!"
          )
        },
        {
          cg: "cg_banya_all_four",
          speaker: "bolbochan",
          text: L(
            "Опинившись у парній чотири на чотири метри в оточенні всіх чотирьох спантеличених, рум'яних і озброєних термометром колежанок, я зберіг непохитну буковинську аристократичну виправку: справжній джентльмен перетворює будь-який хаос на витончений етикет.",
            "Surrounded inside a four-by-four-meter cedar steam room by all four blushing, laughing, thermometer-brandishing colleagues at once, I maintained unshakable Bukovynian poise: a true gentleman turns even 104-degree chaos into impeccable grace."
          )
        }
      ],
      choicePrompt: () => L(
        "ВЕЛИКИЙ БАННИЙ ПЕРЕПОЛОХ — Як вийти із ситуації з гідністю?",
        "GRAND BANYA MIX-UP — How Do You Handle the Steam Chaos?"
      ),
      choices: () => [
        {
          cardImg: "assets/cg/cg_banya_klava_nino.jpg",
          cardSub: L("Пожартувати з Клавою й Ніно про годинник та квас", "Banter with Klava & Nino over kvass"),
          label: L(
            "😏 Сухо подякувати Клаві за «ремонт годинника» й пригостити Ніно свіжим квасом",
            "😏 Deadpan-Thank Klava for 'Clock Maintenance' & Toast Nino's Kvass"
          ),
          effects: { affection: { klava: 10, nino: 10, sofiya: 4, marta: 4 }, rubles: 8, noRivalry: true },
          next: "banya_mashup_3_a"
        },
        {
          cardImg: "assets/cg/cg_banya_sofiya_marta.jpg",
          cardSub: L("Галантний уклін Софії й Марті та гідний відступ", "Chivalrous bow to Sofiya & Marta"),
          label: L(
            "🎩 Галантно передати Марті черпак, вклонитися Софії й велично вийти до самовара",
            "🎩 Gallantly Hand Marta the Ladle, Bow to Sofiya & Retreat to the Samovar"
          ),
          effects: { affection: { sofiya: 10, marta: 10, klava: 4, nino: 4 }, dignity: 10, noRivalry: true },
          next: "banya_mashup_3_b"
        }
      ]
    },

    banya_mashup_3_a: {
      chapter: () => L(
        "КЕДРОВА БАНЯ • КВАС І ГОДИННИКОВА ДИВЕРСІЯ",
        "CEDAR BANYA • KVASS & CLOCKWORK SABOTAGE"
      ),
      bg: "banya",
      music: "comedy",
      cg: "cg_banya_klava_nino",
      clearStage: true,
      lines: () => [
        {
          cg: "cg_banya_klava_nino",
          speaker: "bolbochan",
          text: L(
            "Я легенько торкнувся крисів повстяної шапки перед Клавою: «Моє шанування найкращому годинникарю Одеси — завдяки вашій шпильці весь „Об'єкт-404“ став на пів години ближчим до весни».",
            "Tipping the brim of my felt banya hat toward Klava without cracking a smile, I bowed gravely: \"My compliments to Odessa's finest horologist—thanks to your hairpin, all of Object-404 now stands thirty minutes closer to spring.\""
          )
        },
        {
          cg: "cg_banya_klava_nino",
          speaker: "klava",
          text: L(
            "«Завжди до ваших послуг, товаришу головний фізик!» — Клава розпливлася у задоволеній посмішці, оцінивши витримку. — «Чесно кажучи, я ставила три карбованці на те, що ви хоч трохи почервонієте, але буковинська школа незламна!»",
            "\"Always at your service, Comrade Chief Physicist!\" Klava beamed back in genuine admiration of the composure. \"Truth be told, I wagered three rubles with myself that I'd finally make you blush, yet Bukovynian breeding refuses to crack!\""
          )
        },
        {
          cg: "cg_banya_klava_nino",
          speaker: "nino",
          text: L(
            "Я взяв чистий дерев'яний ковшик із полиці, налив із глечика Ніно крижаного житнього квасу з м'ятою й цокнувся з її кухлем за легку пару — на що Ніно радісно проголосила: «Вах, справжній князь! Навіть у ста чотирьох градусах виголошує тост за всіма правилами Тбілісі!»",
            "Pouring two fingers of chilled mint-rye kvass from the pitcher into a spare wooden dipper, I clinked rims politely against Nino's mug for safe steam—prompting Nino to cheer: \"Vakh, a true prince! Even at 104 degrees he honors Tbilisi toasting etiquette!\""
          )
        },
        {
          cg: "cg_banya_all_four",
          speaker: "sofiya",
          text: L(
            "Знявши запітнілі окуляри, рум'яна Софія не витримала й тихо розсміялася разом із Мартою, яка вже завзято обмахувала себе березовим віником: «Ідіть уже відпочивати, Петрику, поки наша фройляйн Ліндеманн не закипіла!»",
            "Lowering her fogged glasses at last, rosy Sofiya couldn't help laughing softly alongside Marta, who was already fanning both cheeks furiously with a birch branch: \"Off you go now, Petro, before poor Fraulein Lindemann reaches boiling point!\""
          )
        },
        {
          text: L(
            "Вийшовши з бездоганною гідністю в прохолодний передбанник, я охайно перевів стрілки годинника на справжній час і залишив для всіх чотирьох дівчат свіжозаварений самовар із чебрецем, слухаючи їхній дружний дзвінкий сміх за кедровими дверима.",
            "Stepping calmly out into the cool cedar vestibule, I reset the wall clock to honest laboratory time and stoked a fresh thyme-scented samovar for all four ladies, smiling at the bright chorus of shared laughter echoing behind the steam door."
          )
        }
      ],
      next: "week_after_quest"
    },

    banya_mashup_3_b: {
      chapter: () => L(
        "КЕДРОВА БАНЯ • АРИСТОКРАТИЧНИЙ ВІДСТУП",
        "CEDAR BANYA • ARISTOCRATIC RETREAT"
      ),
      bg: "banya",
      music: "comedy",
      cg: "cg_banya_all_four",
      clearStage: true,
      lines: () => [
        {
          cg: "cg_banya_all_four",
          speaker: "bolbochan",
          text: L(
            "Я врочисто, мов скіпетр, передав довгий кедровий черпак розпашілій Марті: «Фройляйн Ліндеманн, офіційно передаю керування сточотириградусним термодинамічним реактором у ваші надійні празькі руки. Рекомендую не підніматися на верхню полицю довше ніж на три хвилини».",
            "Presenting the long-handled cedar ladle to overheating Marta as if handing over a royal scepter, I inclined my head: \"Fraulein Lindemann, I formally transfer command of this 104-degree thermodynamic reactor into your capable Prague hands—and advise staying off the top tier past three minutes.\""
          )
        },
        {
          cg: "cg_banya_all_four",
          speaker: "marta",
          text: L(
            "Марта схопила черпак обома руками, густо червоніючи, але гордо виструнчившись: «Д-дякую, герр Болбочан! Нарешті хоч хтось у цій лазні поважає теплоємність та інженерну субординацію!»",
            "Marta seized the wooden ladle with both hands, blushing fiercely yet standing at proud scientific attention: \"Th-thank you, Herr Bolbochan! At last someone in this bathhouse respects heat capacity and proper engineering protocol!\""
          )
        },
        {
          cg: "cg_banya_all_four",
          speaker: "sofiya",
          text: L(
            "Потім я дбайливо поклав суху чисту серветку просто в долоню Софії, щоб вона протерла окуляри, і вклонився їй за старим чернівецьким звичаєм. Софія лагідно всміхнулася, опустивши вії: «Дякую, Петрику... справжній лицар навіть у повстяній шапці залишається лицарем».",
            "Next I placed a dry linen cloth right into Sofiya's hand for her fogged spectacles and offered a courtly old-world Chernivtsi bow. Sofiya smiled warmly beneath lowered lashes: \"Thank you, Petro... a true gentleman remains a knight even in a wool banya hat.\""
          )
        },
        {
          cg: "cg_banya_klava_nino",
          speaker: "klava",
          text: L(
            "На порозі я кинув один сухий, промовистий погляд через плече на Клаву й усміхнену Ніно («У понеділок о дев'ятій — повірка всіх стінних годинників, громадянко Зайцева»), від чого обидві бешкетниці зайшлися веселим сміхом.",
            "At the threshold I cast one dry raised eyebrow back toward grinning Klava and giggling Nino (\"Full wall-clock calibration audit Monday at nine sharp, Citizen Zaitseva\"), sending both culprits into peals of delighted laughter."
          )
        },
        {
          text: L(
            "Зачинивши щільні двері парної, я розпалив у передбаннику великий мідний самовар із липовим медом і сушеною малиною, щоб після гарячої пари на всіх чотирьох чекав затишний вечірній чай.",
            "Drawing the heavy pine door shut behind me, I brewed a generous copper samovar steeped with linden honey and dried raspberries out in the vestibule so warm tea awaited all four heroines after their steam."
          )
        }
      ],
      next: "week_after_quest"
    },

    // =========================================================================
    // 10–11. SATURDAY KITCHEN QUEST: CARPATHIAN BANOSH, KOVBASA & BOGRACH FEAST
    // =========================================================================
    quest_carpathian_feast: {
      chapter: () => L(
        "СУБОТНЯ КУХНЯ • КАРПАТСЬКИЙ БАНОШ, КОВБАСА Й БОГРАЧ",
        "SATURDAY KITCHEN • CARPATHIAN BANOSH, KOVBASA & BOGRACH"
      ),
      bg: "kitchen",
      music: "bukovyna_hearth",
      note: "carpathian_cuisine",
      clearStage: true,
      lines: () => [
        {
          item: "banosh",
          note: "carpathian_cuisine",
          protagMood: L("Тепло рідних гір", "Carpathian Hearth Pride"),
          text: L(
            "Суботні сутінки засипали монастирський двір снігом, але у склепінчастій пекарні палахкотів вишневий жар березового вугілля, наповнюючи все крило неповторним духом моєї рідної Буковини та високих гуцульських полонин.",
            "Saturday twilight buried the monastery courtyard in snow, yet inside the vaulted bakery birch embers glowed cherry-red, filling the entire stone wing with the intoxicating mountain aroma of my native Bukovyna and the high Hutsul polonyny."
          )
        },
        {
          item: "banosh",
          speaker: "bolbochan",
          text: L(
            "Стоячи над важким чавунним казаном із довгою буковою колотівкою, я помішував страву виключно за сонцем, як учили старі ватаги під Чорногорою: справжній гуцульський **банош** вариться з дрібної кукурудзяної крупи суто на густій домашній сметані — без жодної краплі води, доки по краях не виступлять золоті краплини масла!",
            "Standing over the heavy cast-iron pot with a carved beechwood spoon, I stirred strictly clockwise as Chornohora shepherds teach: authentic Hutsul **banosh** simmers fine yellow cornmeal exclusively in thick farm sour cream—not a single drop of water—until golden butterfat pearls bead along the iron rim!"
          )
        },
        {
          item: "banosh",
          stage: {
            left: { char: "nino", mood: L("Гурманський захват!", "Gourmet Delight!"), emote: "🧀" },
            right: { char: "sofiya", mood: L("Тепла усмішка", "Warm Smile"), emote: "🍄" }
          },
          speaker: "nino",
          text: L(
            "«Вах, Петре, це ж чиста карпатська магія!» — Ніно підвелася навшпиньки біля плити, захоплено сплеснувши в долоні, коли Софія щедро посипала оксамитово-золотий банош білосніжною овечою бринзою, хрумкими шкварками та підливою з сушених карпатських білих грибів!",
            "\"Vakh, Petro, this is pure Carpathian magic!\" Nino rose on tiptoe beside the hearth, clasping her hands in gourmet rapture as Sofiya crowned the velvet-gold banosh with snowy crumbled sheep *brynza*, crispy golden *shkvarky*, and fragrant wild Carpathian porcini gravy!"
          )
        },
        {
          item: "banosh",
          speaker: "sofiya",
          text: L(
            "Софія вдихнула густий грибний та вершковий пар із лагідним блиском в очах: «Заплющиш очі біля цього чавунця — і здається, що за вікном не колючий дріт Уралу, а смерекова колиба над Черемошем, де зима пахне святом».",
            "Sofiya breathed in the woodsmoke-and-porcini steam with shining eyes: \"Close your eyes beside this cast-iron pot and it feels as though outside stands no Ural barbed wire, only a spruce mountain *kolyba* above the Cheremosh where winter smells like home.\""
          )
        },
        {
          item: "kovbasa",
          stage: {
            left: { char: "taras", mood: L("Скарб із ешелону!", "Smuggled Treasure!"), emote: "🔪" },
            right: { char: "ostap", mood: L("Козацький апетит", "Cossack Appetite"), emote: "🧄" }
          },
          speaker: "taras",
          text: L(
            "Тим часом на широкому дубовому столі старшина Тарас Чумак і професор Остап урочисто розрізали вощений шпагат на безцінному гостинці, який знайомі фронтовики-залізничники передали із західноукраїнського санітарного ешелону!",
            "Over at the scrubbed oak table, Starshina Taras Chumak and Prof. Ostap ceremoniously sliced the waxed twine around a priceless parcel passed off a western hospital train by fellow Ukrainian railway veterans!"
          )
        },
        {
          item: "kovbasa",
          speaker: "ostap",
          text: L(
            "На лляному рушнику заблищало копчене на вишневих гілках кільце часникової **домашньої ковбаси**, пряна закарпатська **пікниця** з червоною паприкою, темна гречана кров'янка та глиняний слоїк пекучого рубінового хрону з буряком — справжніх галицьких цвіклів!",
            "Unrolled across embroidered linen gleamed a cherrywood-smoked ring of garlicky Ukrainian **domashnia kovbasa**, paprika-cured Carpathian **piknytsia** sausage, rich dark *krovianka*, and an earthenware crock of fiery ruby beetroot horseradish (*khrin*)!"
          )
        },
        {
          item: "kovbasa",
          stage: {
            left: { char: "ostap", mood: L("Гостинний господар", "Generous Host"), emote: "✨" },
            right: { char: "darya", mood: L("Задоволений сміх", "Hearty Grin"), emote: "🔥" }
          },
          speaker: "darya",
          text: L(
            "Сержантка Дар'я скуштувала теплий кружалець домашньої ковбаси з рубіновим хроном — аж очі радісно заіскрилися від перцю й часнику: «Оце сила, товариші! На одному такому кільці весь наш 312-й батальйон дві замерзлі річки форсує без перепочинку!»",
            "Sgt. Darya tasted one warm slice of smoked garlic kovbasa dabbed with ruby horseradish—her eyes lighting up as the spice cleared her chest: \"Now THAT is real power, comrades! One ring of this Ukrainian sausage could fuel the whole 312th Battalion across two frozen rivers!\""
          )
        },
        {
          item: "bograch_deruny",
          text: L(
            "А на сусідній конфорці вже густо булькав мідний казан вогняного закарпатського **бограчу** — з яловичиною, копченими реберцями, кмином і солодко-пекучою берегівською паприкою — поруч із чавунною пательнею, де мереживно шкварчали золоті картопляні **деруни**!",
            "Right beside it on the second iron trivet bubbled a copper kettle of crimson Transcarpathian **bograch**—slow-braised beef, smoked ribs, caraway, and fiery Berehove paprika—next to a sizzling skillet frying lace-edged golden potato **deruny**!"
          )
        },
        {
          item: "bograch_deruny",
          stage: {
            left: { char: "rajesh", mood: L("Щасливий подив", "Delighted Wonder"), emote: "🌶️" },
            right: { char: "ostap", mood: L("Єдність земель", "Cultural Pride"), emote: "🍲" }
          },
          speaker: "rajesh",
          text: L(
            "Двометровий доктор Раджеш благоговійно схилився над червоною парою бограчу: «Неймовірна симфонія копченої паприки, часнику й кмину, Петре! Ваша карпатська пастуша кухня — рідна сестра бенгальських святкових казанів *коша-мангшо*!»",
            "Six-foot-three Dr. Rajesh leaned reverently over the ruby bograch steam: \"An extraordinary symphony of smoked paprika, garlic, and caraway, Petro! Your Carpathian mountain cookery is a true cousin to Bengal's slow-simmered *kosha* feasts!\""
          )
        },
        {
          item: "bograch_deruny",
          speaker: "ostap",
          text: L(
            "Професор Остап поклав хрусткі деруни до глиняної макітри з грибною мачанкою й тихо усміхнувся: «Від Харкова й Полтави до Буковини, Гуцульщини й Закарпаття — скрізь, де українці збираються біля живого вогню, хліб і пісня говорять однією мовою».",
            "Prof. Ostap layered crisp deruny beside wild-mushroom gravy in an earthenware bowl and smiled warmly: \"From Kharkiv and Poltava to Bukovyna, Hutsulshchyna, and Transcarpathia—wherever Ukrainians gather round a living hearth, bread and hospitality speak one tongue.\""
          )
        },
        {
          item: "bograch_deruny",
          text: L(
            "Раптом важкі дубові двері кухні рвучко розчинилися: на порозі у своєму бездоганно суворому темно-чорному мундирі НКВС, накинутій на плечі чорній шинелі, шкіряних рукавичках і форменому кашкеті з'явилася **майор Валерія Воронова**!",
            "Suddenly—CLACK!—the heavy oak kitchen door swung wide open: framed on the threshold stood **Major Valeria Voronova** in her razor-sharp dark charcoal-black NKVD officer uniform, draped greatcoat, crisp black leather gloves, and stern peaked officer cap!"
          )
        },
        {
          item: "bograch_deruny",
          stage: {
            left: { char: "valeria", mood: L("Сувора інспекція... майже", "Stern Inspection... Almost"), emote: "😳" },
            right: { char: "rajesh", mood: L("Гостинна посмішка", "Welcoming Grin"), emote: "✨" }
          },
          speaker: "valeria",
          text: L(
            "Валерія грізно нахмурила брови, вже відкривши рота для догани за понаднормову витрату дров у суботу... аж тут об'єднана хвиля вершкового баношу з бринзою, часникової ковбаси, паприкового бограчу й хрустких дерунів ударила їй просто в обличчя, змусивши офіцерську витримку здригнутися!",
            "Valeria narrowed her brows to deliver an icy reprimand over unauthorized Saturday firewood usage... until the combined wave of sour-cream banosh, fruitwood-smoked garlic kovbasa, paprika bograch, and crispy deruny hit her full force, shattering her regulatory glare!"
          )
        },
        {
          item: "bograch_deruny",
          speaker: "valeria",
          text: L(
            "Злегка зашарівшись під темним козирком кашкета НКВС, Валерія двічі прокашлялася, з відчайдушною гідністю стягнула одну чорну рукавичку й оголосила: «Товаришу Болбочан... згідно з параграфом сьомим внутрішнього режиму, я зобов'язана... кхм... негайно конфіскувати зразки для калорійної інспекції!»",
            "Flushing faint rose beneath the dark visor of her NKVD peaked cap, Valeria cleared her throat twice, peeled off one black leather glove with desperate dignity, and declared: \"Comrade Bolbochan... under Paragraph Seven of Perimeter Hygiene, I am officially required to... ahem... confiscate immediate samples for caloric inspection!\""
          )
        }
      ],
      choicePrompt: () => L(
        "КАРПАТСЬКИЙ ВЕЧІР НА КУХНІ — Яку страву подати першою?",
        "CARPATHIAN HEARTH FEAST — Which Dish Do You Serve First?"
      ),
      choices: () => [
        {
          cardImg: "assets/items/banosh.jpg",
          cardSub: L("На густій сметані з бринзою та білими грибами", "Slow-cooked in sour cream with sheep brynza & porcini"),
          label: L(
            "🍲 Подати гарячий гуцульський банош Валерії, Софії та Ніно",
            "🍲 Serve steaming Hutsul Banosh to Valeria, Sofiya & Nino"
          ),
          tag: "🧀✨",
          effects: { affection: { valeria: 9, sofiya: 9, nino: 10 }, rubles: 16, suspicion: -4, noRivalry: true },
          next: "quest_carpathian_feast_end"
        },
        {
          cardImg: "assets/items/kovbasa.jpg",
          cardSub: L("Копчене кільце ковбаси, пікниця й рубіновий хрін", "Smoked garlic kovbasa, Carpathian piknytsia & ruby horseradish"),
          label: L(
            "🌭 Нарізати домашню ковбасу з хроном для Дар'ї, Клави й 312-го батальйону",
            "🌭 Carve smoked Domashnia Kovbasa & Khrin for Darya, Klava & the 312th"
          ),
          tag: "🔥💪",
          effects: { affection: { darya: 10, klava: 8, gena: 8 }, rubles: 16, battalion: 12, noRivalry: true },
          next: "quest_carpathian_feast_end"
        },
        {
          cardImg: "assets/items/bograch_deruny.jpg",
          cardSub: L("Вогняний закарпатський бограч і хрусткі деруни зі сметаною", "Paprika-rich bograch stew & crispy deruny with mushroom gravy"),
          label: L(
            "🥘 Розлити пряний бограч і деруни Раджешу, Марті та всій команді!",
            "🥘 Ladle spicy Bograch & crispy Deruny for Rajesh, Marta & the whole team!"
          ),
          tag: "🌶️💗",
          effects: { affection: { rajesh: 10, marta: 9, gena: 8, valeria: 6 }, rubles: 16, dignity: 8, noRivalry: true },
          next: "quest_carpathian_feast_end"
        }
      ]
    },

    quest_carpathian_feast_end: {
      chapter: () => L(
        "СУБОТНЯ КУХНЯ • ТЕПЛО КАРПАТ УЗИМКУ",
        "SATURDAY KITCHEN • CARPATHIAN WARMTH"
      ),
      bg: "kitchen",
      music: "bukovyna_hearth",
      clearStage: true,
      lines: () => [
        {
          item: "banosh",
          text: L(
            "Минуло пів години — і довгий дубовий стіл біля монастирської печі нагадував тепле гірське весілля після опівночі: глиняні миски виблискували до дна, дошки пахли часником і кропом, а про уральську стужу за вікнами вже ніхто й не згадував.",
            "Half an hour later, the long oak refectory table beside the bakery oven looked like a warm mountain wedding past midnight: clay bowls gleamed clean, cutting boards smelled of garlic and dill, and the Ural blizzard outside stood completely forgotten."
          )
        },
        {
          stage: {
            left: { char: "nino", mood: L("Тост за Карпати!", "Toast to the Carpathians!"), emote: "🍷" },
            right: { char: "rajesh", mood: L("Записує рецепт!", "Taking Culinary Notes!"), emote: "📓" }
          },
          speaker: "nino",
          text: L(
            "Рум'яна й щаслива Ніно підняла глиняний кухоль узвару з копченими грушами й урочисто виголосила на всю кухню, що карпатська овеча бринза — це «рідна кровна сестра грузинського сулугуні, тільки вихована серед смерек!»",
            "Rosy and radiant, Nino raised a clay cup of smoked-pear *uzvar* and proclaimed across the kitchen that Carpathian sheep *brynza* was officially 'the long-lost blood sister of Georgian sulguni, raised among tall mountain spruces!'"
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Поруч із професором Остапом доктор Раджеш старанно занотовував у кишеньковий блокнот точні пропорції закарпатської паприки для бограчу й головне гуцульське правило: мішати банош лише дерев'яною ложкою і лише в один бік.",
            "Beside Prof. Ostap, Dr. Rajesh scribbled earnestly in his pocket notebook, recording exact Transcarpathian paprika ratios for *bograch* alongside the sacred Hutsul rule of stirring *banosh* solely with beechwood in one unbroken direction."
          )
        },
        {
          stage: {
            left: { char: "taras", mood: L("Ситий і гордий", "Well-Fed Veteran"), emote: "🔥" },
            right: { char: "darya", mood: L("Частує вартових", "Sharing With Sentries"), emote: "🥟" }
          },
          speaker: "taras",
          text: L(
            "На краю лави старшина Чумак і Дар'я загортали останні гарячі деруни та скибки домашньої ковбаси в чистий рушник — щоб хлопці 312-го батальйону на засніжених вишках теж скуштували карпатського тепла.",
            "At the bench end, Starshina Chumak and Sgt. Darya wrapped a hot stack of crispy *deruny* and smoked *kovbasa* slices inside clean linen so the 312th Battalion sentries up on the snowy watchtowers tasted Carpathian warmth too."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Збираючи порожні макітри біля самовара, Софія тихо всміхнулася мені: «Послухай їхній сміх, Петрику. Жодна людина сьогодні не озирається з тривогою на коридорні двері — ти подарував усім вечір справжнього дому».",
            "Gathering empty stoneware crocks beside the samovar, Sofiya whispered to me with a luminous smile: \"Listen to them laugh, Petro. Not one person tonight is glancing anxiously toward the corridor door—you gave everyone an evening of real home.\""
          )
        },
        {
          stage: {
            left: { char: "valeria", mood: L("Потайна добавка...", "Secret Second Helping..."), emote: "💗" },
            right: { char: "nino", mood: L("Лукаво не помічає", "Tactfully Looking Away"), emote: "😊" }
          },
          text: L(
            "А біля теплого рогу печі — гадаючи, що всі захоплені тихою гуцульською колядкою професора Остапа, — майор Валерія обережно підступила до чавунця, так і не знявши ні свого суворого темно-чорного кітеля, ні форменого кашкета НКВС.",
            "Over by the warm stove corner—assuming everyone stood distracted by Prof. Ostap's soft humming of a Hutsul carol—Major Valeria edged quietly back to the cast-iron pot, still wearing her crisp dark NKVD tunic and stern peaked officer cap."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Коли наші погляди випадково зустрілися над парою, Валерія завмерла з буковою ложкою над щедрою другою порцією золотого баношу з бринзою — і спалахнула рум'янцем під чорним козирком: «...Контрольний забір номер два, Болбочан. Суто для статистичної достовірності!»",
            "When her eyes accidentally met mine across the hearth, Valeria froze with the beechwood spoon poised above a generous second bowl of golden *banosh* and sheep *brynza*—blushing scarlet beneath her dark visor: \"...Control sample number two, Bolbochan. Strictly for statistical verification!\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Не видавши її жодним жартом, я мовчки підсунув до її миски кухоль теплої грибної підливи з чемним поклоном — і сувора товаришка майор тихо присіла на теплу лаву поруч із нашою великою зимовою родиною, поки за вікном кружляв суботній сніг.",
            "Betraying her with neither joke nor smirk, I quietly slid the warm porcini-gravy pitcher beside her bowl with a courtly nod—and the stern Comrade Major settled onto the warm hearth bench alongside our makeshift winter family as Saturday snow swirled peacefully outdoors."
          )
        }
      ],
      next: "week_after_quest"
    }
  });
})();
