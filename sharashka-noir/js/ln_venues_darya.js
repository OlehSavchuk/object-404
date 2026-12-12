// NOVELLA-LENGTH WEEKEND VENUE DATES: SERGEANT DARYA GROMOVA (UK + EN BILINGUAL)
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // 1. DANCEFLOOR — TANGO FOR THE TALL GIRL BY THE COATROOM WALL
    date_darya_dancefloor: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • ТАНЦМАЙДАНЧИК: ВАЛЬС БІЛЯ ПЕРИЛ", "SUNDAY DATE • PARK DANCEFLOOR: TANGO BY THE RAILING"),
      bg: "dancefloor",
      music: "tango",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Вечірня галантність", "Evening Chivalry"),
          text: L(
            "Паперові ліхтарики гойдаються над дощатим павільйоном парку, і баяніст виводить димне вечірнє танго під шумом сосен. Біля білених перил завмерла сержант Дар'я Громова — не в суворому кітелі, а в охайній темно-синій вовняній спідниці й кремовій блузі, яку вона ніяково розгладжує долонями.",
            "Colored paper lanterns sway above the pine-board park pavilion while an accordionist draws a smoky evening tango beneath murmuring pines. Beside the whitewashed railing stands Sergeant Darya Gromova—not in her severe guard tunic, but in a neat navy wool skirt and cream blouse she smooths with nervous palms."
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Скута ніяковість", "Stiff Shyness"), emote: "🏮" } },
          speaker: "darya",
          text: L(
            "Висока й статна, вона трохи височіє над іншими парами, а тонкий шрам над лівою бровою напружено сіпається у світлі ламп. «Даремно я все-таки вдягла цю спідницю, Петре Миколайовичу — вона ще з Ленінграда на дні валізи лежала», — тихо зізнається вона.",
            "Six feet tall and statuesque, she rises slightly above passing couples, the faint scar over her left eyebrow tightening in the lantern glow. \"Putting this skirt on was foolish after all, Petro Mykolaiovych—it has sat at the bottom of my trunk since Leningrad,\" she confesses softly."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київський спокій", "Courtly Deadpan"),
          text: L(
            "Я неквапом підкручую кінчик вуса й шанобливо схиляю голову перед нею. «Ховати такий бездоганний крій у казарменій валізі, Дар'є, — це прямий злочин проти естетики уральської неділі».",
            "I smooth one tip of my handlebar mustache and incline my head before her with courtly gravity. \"Locking such impeccable tailoring inside a barracks trunk, Darya, constitutes a direct offense against Ural Sunday aesthetics.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Гіркий спогад", "Wistful Memory"), emote: "🍂" } },
          speaker: "darya",
          text: L(
            "Її теплі бурштиново-горіхові очі ковзають по парах у колі, а на шиї спалахує перший сором'язливий рум'янець. «У нас на танцях у клубі \"Динамо\" хлопці або були мені по плече, або голосно жартували, що метальниця списа відтопче їм усі чоботи».",
            "Her warm amber-hazel eyes flick toward the circling dancers as a shy flush rises along her collarbone. \"Back at youth dances in the Leningrad *Dynamo* club, boys either stood a head shorter or joked loudly that a javelin thrower would crush their boots.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Вартова коло пальта", "Wallflower Guard"), emote: "🧥" } },
          speaker: "darya",
          text: L(
            "Опустивши погляд на свої начищені туфлі на низькому підборі, вона міцніше стискає дерев'яне поруччя сильними пальцями. «Тож я цілий вечір стояла під стінкою й стерегла чужі пальта до останнього вальсу — там принаймні ніхто не сміявся».",
            "Lowering her gaze to her polished low-heeled shoes, she grips the wooden rail tighter in her strong fingers. \"So I spent every evening standing by the wall guarding everyone's overcoats until the final waltz—at least nobody laughed at me there.\""
          )
        },
        {
          music: "tender",
          speaker: "bolbochan",
          protagMood: L("Бальний уклін", "Ballroom Cavalier"),
          text: L(
            "Баян якраз переходить на повільну, оксамитову мелодію, і я ступаю перед нею, вклоняючись за всіма правилами старих київських балів із простягнутою відкритою долонею. «Сьогодні пальта постережуть себе самі — якщо пані Дар'я подарує одному трохи старомодному фізикові це танго».",
            "Just as the accordion shifts into a slow velvet minor strain, I step smoothly before her and bow like an old Kyiv ballroom cavalier, one open palm extended. \"Tonight the overcoats may guard themselves—provided Miss Darya grants one slightly old-fashioned physicist this tango.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Палаючі щоки", "Flaming Blush"), emote: "😳" } },
          text: L(
            "Подих у Дар'ї перехоплює, а щоки миттєво спалахують майже таким самим яскравим полум'ям, як її коротке мідно-руде волосся. Вона обережно вкладає свою широку, теплу долоню в мою руку, і я плавно виводжу її під золоте світло ліхтариків.",
            "Darya's breath catches, her cheeks flaming almost as bright as her short cropped copper-red hair. Gently placing her warm, calloused palm into mine, she lets me guide her smoothly onto the lantern-lit floorboards."
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Обережний крок", "Tentative Grace"), emote: "✨" } },
          speaker: "darya",
          text: L(
            "Перші три такти вона пошепки рахує кроки, налякано дивлячись просто на мій комір, аби не оступитися. Та відчувши, як впевнено й легко моя долоня на її талії тримає ритм, Дар'я повільно видихає й опускає скуті плечі.",
            "For the first three measures she counts under her breath, staring anxiously at my collar in terror of misstepping. Then, feeling how steadily my hand at her waist frames the rhythm without hesitation, she exhales and lets the iron tension melt from her shoulders."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тихе захоплення", "Quiet Admiration"),
          text: L(
            "Підлаштувавшись під її довгий, пружний атлетичний крок у плавному повороті, я стиха промовляю біля її скроні: «Ленінградські кавалери були безнадійними дилетантами, Дар'є. З вашою координацією чемпіонки легше вести танець, ніж із половиною київської консерваторії».",
            "Matching her long, graceful athlete's stride through a slow pivot, I murmur softly near her temple: \"Leningrad's young men were hopeless amateurs, Darya. A track champion's balance makes leading effortless compared with half the Kyiv conservatory.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Сяюча усмішка", "Radiant Relief"), emote: "💗" } },
          speaker: "darya",
          text: L(
            "З її губ зривається тихий, щасливий смішок, а вовняна спідниця м'якою хвилею огортає стрункі литки. «Просто мене ще ніколи в житті ніхто не вів, Петре Миколайовичу — усі завжди чекали, що Громова сама все понесе на собі».",
            "A startled, breathless laugh escapes her lips as her wool skirt swirls softly around her calves. \"Nobody has ever actually led me before, Petro Mykolaiovych—everyone always assumed Gromova would carry all the weight herself.\""
          )
        },
        {
          protagMood: L("Тепла близькість", "Tender Closeness"),
          text: L(
            "Коли баян тягне низький, тужливий акорд під нічними соснами, вона вже не рахує тактів. Її мідна скроня ледь торкається моєї щоки, а вогники парку розпливаються навколо нас теплим бурштиновим колом.",
            "As the accordion sustains a low, yearning chord beneath the night pines, she stops counting measures altogether. Her copper temple brushes lightly against my cheek while the pavilion lights blur into a warm amber ring around us."
          )
        }
      ],
      choicePrompt: () => L(
        "Останній акорд танго стихає, а Дар'я все ще тримає долоню у вашій руці, розчервоніла й щаслива. Що ви зробите?",
        "The final tango chord fades while Darya still holds your hand, flushed crimson and quietly radiant. How do you close the dance?"
      ),
      choices: () => [
        {
          label: L(
            "Піднести її сильну долоню до вуст, поцілувати кісточки пальців, як справжній кавалер, і запросити ще на повільний вальс.",
            "Lift her strong hand to your lips, kiss her knuckles like a Kyiv cavalier, and claim the slow waltz that follows."
          ),
          tag: L("Дар'я +13💗 | Гідність +5", "Darya +13💗 | Dignity +5"),
          effects: { affection: { darya: 13 }, dignity: 5, noRivalry: true },
          next: "date_darya_dancefloor_a"
        },
        {
          label: L(
            "Пригостити її холодним грушевим ситром біля перил і жартома навчити старовинного київського па-де-грасу.",
            "Treat her to chilled pear *syitro* by the railing and playfully teach her an old-fashioned Kyiv promenade step."
          ),
          tag: L("Дар'я +10💗 | Гідність +3", "Darya +10💗 | Dignity +3"),
          effects: { affection: { darya: 10 }, dignity: 3, noRivalry: true },
          next: "date_darya_dancefloor_b"
        },
        {
          label: L(
            "Голосно пожартувати при сусідніх парах, що кружляти сержанта охорони — це майже як розвертати артилерійський тягач.",
            "Joke loudly within earshot of nearby couples that steering a six-foot guard sergeant feels like turning an artillery tractor."
          ),
          tag: L("Дар'я -10💗 | Образа +1", "Darya -10💗 | Resentment +1"),
          effects: { affection: { darya: -10 }, resentment: { darya: 1 }, noRivalry: true },
          next: "date_darya_dancefloor_c"
        }
      ]
    },

    date_darya_dancefloor_a: {
      bg: "dancefloor",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Лицарська ніжність", "Chivalrous Warmth"),
          text: L(
            "Не відпускаючи її руки після фінального повороту, я м'яко підношу її теплі пальці до своїх губ і ледь торкаюся їх під кінчиками вусів. «Танго було лише розминкою, пані Дар'є — баяніст уже бере першу ноту вальсу, і я не маю наміру поступатися місцем».",
            "Without releasing her hand after the final turn, I lift her warm fingers gently to my lips and brush her knuckles beneath my mustache. \"The tango was merely our warm-up, Miss Darya—the accordionist is beginning a waltz, and I refuse to yield the floor.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Обеззброєний трепет", "Breathless Flutter"), emote: "💞" } },
          speaker: "darya",
          text: L(
            "Дар'я завмирає з широко розплющеними очима, притиснувши вільну долоню до гарячої щоки, ніби не вірить, що такі жести існують поза старими романами. «П-Петре Миколайовичу... на нас же пів парку дивиться, а я зараз свічуся яскравіше за ті ліхтарики!» — шепоче вона, проте сама ступає ближче.",
            "Darya freezes wide-eyed, pressing her free palm to her burning cheek as though unable to believe gestures from old novels exist in real life. \"P-Petro Mykolaiovych... half the pavilion is watching, and I'm glowing brighter than the paper lanterns!\" she whispers, yet steps straight back into my arms."
          )
        },
        {
          protagMood: L("Тихе щастя", "Unhurried Grace"),
          text: L(
            "У повільному колі вальсу вона вже не ховає зросту — тримає спину легко й гордо, довірливо поклавши долоню мені на плече. Коли ми повертаємося алеєю до містечка, вона всю дорогу бережно притримує поділ своєї синьої спідниці, усміхаючись власним думкам.",
            "Through the slow circling waltz she no longer shrinks from her height, moving proud and weightless with one hand resting trustingly upon my shoulder. All the way down the pine lane homeward, she smooths her navy wool skirt with a secret, glowing smile."
          )
        }
      ],
      next: "week_end_step"
    },

    date_darya_dancefloor_b: {
      bg: "dancefloor",
      music: "tango",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Легкий гумор", "Playful Wit"),
          text: L(
            "У найближчому кіоску я беру дві холодні склянки шипучого грушевого ситра й біля садової доріжки показую їй старовинний київський вихід із напівпоклоном. «Головний секрет гімназійних балів на Подолі, Дар'є: дивитися поверх голів так, ніби оркестр грає виключно для вас».",
            "Fetching two chilled glasses of sparkling pear *syitro* from the kiosk, I demonstrate an old-fashioned Kyiv promenade step along the garden path. \"The chief secret of Podil gymnasium balls, Darya, is gazing past everyone as though the orchestra plays solely on your orders.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Дзвінкий сміх", "Bright Laughter"), emote: "🥂" } },
          speaker: "darya",
          text: L(
            "Дар'я миттєво повторює рух із бездоганною спортивною точністю й раптом дзвінко розсміявшись, цокається своєю склянкою об мою. «Оце вже дисципліна, яку я розумію! Наступної неділі, глядіть, я ще вас перетанцюю, товаришу консультанте!»",
            "Darya mirrors the footwork instantly with effortless athletic precision, then bursts into clear laughter and clinks her glass against mine. \"Now that's a drill I understand! Watch yourself next Sunday, Comrade Consultant, or I'll out-dance you across the whole pavilion!\""
          )
        },
        {
          protagMood: L("Приємна втома", "Warm Camaraderie"),
          text: L(
            "Допиваючи солодкі бульбашки під соснами, вона вперше за багато місяців виглядає просто двадцятичотирирічною дівчиною на весняному вечорі, а не суворим вартовим периметра.",
            "Sipping the sweet fizzy pear soda beneath the pines, she looks for the first time in months simply like a carefree twenty-four-year-old girl on a spring evening rather than a perimeter sentry."
          )
        }
      ],
      next: "week_end_step"
    },

    date_darya_dancefloor_c: {
      bg: "dancefloor",
      music: "lullaby",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Невдалий жарт", "Careless Quip"),
          text: L(
            "Переводячи подих біля перил, я занадто голосно усміхаюся при сусідніх парах: «Ну й розмах кроку у вас, сержанте — вести на паркеті таку богатирську статуру майже як маневрувати артилерійським тягачем».",
            "Catching my breath near the rail, I chuckle a bit too loudly in front of two neighboring couples: \"Quite a stride on you, Sergeant—maneuvering stature like yours around a dancefloor feels half like steering an artillery tractor.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Крижана замкнутість", "Hurt Withdrawal"), emote: "🥀" } },
          speaker: "darya",
          text: L(
            "Хтось поруч пирскає зі сміху, і вся тепла м'якість миттєво гасне на обличчі Дар'ї, немов задута свічка. Вона різко висмикує пальці, виструнчується по-стройовому й сухо кидає: «Перепрошую за незручність, Петре Миколайовичу — мені час повертатися в казарму».",
            "Someone nearby snickers, and every trace of softness vanishes from Darya's face like a blown-out candle. Pulling her fingers sharply away, she snaps back to rigid parade posture and says flatly: \"Forgive the inconvenience, Petro Mykolaiovych—it is time I returned to barracks.\""
          )
        },
        {
          protagMood: L("Гірка провина", "Lingering Regret"),
          text: L(
            "Вона швидко йде темною алеєю, згорбивши високі плечі під вечірнім вітром, і я запізно розумію, що повторив той самий дурний глум, від якого вона ховалася за чужими пальтами.",
            "She strides quickly away down the dark pine walk with her tall shoulders hunched against the breeze, leaving me acutely aware that I echoed the very mockery that once kept her hiding behind coat racks."
          )
        }
      ],
      next: "week_end_step"
    },

    // 2. PHOTO ATELIER — THE LOST 1939 SPARTAKIAD PRINT & A DIMPLED SMILE
    date_darya_photo_atelier: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • ФОТОАТЕЛЬЄ: ЗНІМОК БЕЗ НАКАЗУ", "SUNDAY DATE • PHOTO ATELIER: PORTRAIT OFF PARADE"),
      bg: "photo_atelier",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Кумедне спостереження", "Amused Observation"),
          text: L(
            "У недільному фотоательє старого майстра Левінсона пахне фіксажем, оксамитовими кулісами й теплою пилюкою під скляним дахом. На різьбленій лавці перед величезною червонодеревною камерою з латунним об'єктивом Дар'я сидить так струнко, мов на огляді кремлівської варти.",
            "Old Meister Levinson's Sunday photo atelier smells of hypo fixer, velvet drapes, and sun-warmed dust beneath a slanted skylight. Perched on a carved bench before a towering mahogany-and-brass bellows camera, Darya sits frozen as rigidly as a Kremlin honor guard."
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Струнка тривога", "Parade Stiffness"), emote: "📸" } },
          speaker: "darya",
          text: L(
            "Підборіддя підняте за статутом, долоні рівно притиснуті до колін, а погляд немигаюче свердлить латунну лінзу перед намальованими кримськими кипарисами. Навіть коли старий фотограф визирає з-під чорного сукна й благає «крапельку весняної легкості», вона лише міцніше стискає щелепи.",
            "Chin angled to regulation height, palms pressed flat to her knees, she stares unblinking into the brass lens ahead of painted Crimean cypresses. Even when the elderly photographer peeks from beneath his black cloth pleading for \"a drop of springtime ease,\" she only squares her jaw harder."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Суха іронія", "Deadpan Gravity"),
          text: L(
            "Стоячи поруч у випрасуваному темному піджаку, я задумливо оглядаю нашу композицію. «Якщо ми зробимо обличчя ще на пів тону суворішими, Дар'є, наш портрет повісять у караульному приміщенні як зразок пильності на посту».",
            "Standing beside the bench in my pressed dark coat, I appraise our tableau with deadpan gravity. \"If we look half a shade sterner, Darya, our portrait will hang inside the garrison guardhouse as an instructional poster on sentry vigilance.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Збентежене зізнання", "Sheepish Admission"), emote: "😅" } },
          speaker: "darya",
          text: L(
            "Кутик її губ зрадливо здригається, хоча широкі плечі все ще не опускаються. «Вибачте, Петре Миколайовичу... я просто звикла фотографуватися тільки на перепустки й спортивні відомості, де за усмішку комендант одразу робив зауваження».",
            "One corner of her mouth twitches, though her broad athlete's shoulders refuse to drop. \"Forgive me, Petro Mykolaiovych... I'm only used to posing for passbook ID squares and stadium roster cards, where smiling earned an instant reprimand.\""
          )
        },
        {
          music: "tender",
          stage: { center: { char: "darya", mood: L("Тихий біль", "Quiet Ache"), emote: "🌾" } },
          speaker: "darya",
          text: L(
            "Її бурштиново-горіхові очі раптом м'якшають, зупинившись на мідній оправі об'єктива, а голос падає до тихого шепоту. «У мене була лише одна жива картка — липень тридцять дев'ятого, стадіон \"Динамо\", коли я взяла срібло зі списом на Спартакіаді й стояла з букетом ромашок поруч із тренером Павлом Івановичем».",
            "Her amber-hazel eyes soften painfully on the gleaming brass lens barrel as her voice drops low. \"I owned just one real photograph once—July 1939 at *Dynamo* Stadium, right after winning Spartakiad javelin silver, laughing beside my old coach Pavel Ivanovich with a bouquet of chamomiles.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Нескорена вірність", "Steadfast Loyalty"), emote: "🕯️" } },
          speaker: "darya",
          text: L(
            "Пальці Дар'ї ледь помітно стискають манжет рукава, а тонкий шрам над бровою блідне. «Коли його заарештували, а я відмовилася підписати слідчому наклеп, під час нічного обшуку ту картку змели в сіру теку разом із його листами — не лишилося жодного сліду тієї дівчини».",
            "Her fingers tighten lightly around her sleeve cuff while the faint scar above her brow pales. \"After his arrest, the week I refused to sign the investigator's false denunciation against him, midnight searchers swept that print into a gray file folder—leaving nothing of who I used to be.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Бережна підтримка", "Quiet Tenderness"),
          text: L(
            "Не кажучи гучних слів, я підходжу ззаду, лагідно кладу обидві теплі долоні на її напружені плечі й сідаю поруч на різьблену лавку. «Жодна сіра тека не здатна стерти людину, яка не зрадила вчителя, Дар'є — видихніть, тут немає слідчих».",
            "Offering no hollow platitudes, I step quietly close, rest both warm palms gently atop her tense shoulders, and sit beside her on the carved bench. \"No gray dossier can erase a woman who refused to betray her teacher, Darya—breathe out; there are no investigators here.\""
          )
        },
        {
          protagMood: L("Тепле затишшя", "Softening Poise"),
          text: L(
            "Під моїми пальцями туга струна її плечей нарешті подається, і Дар'я довго, тремтливо видихає, трохи схиляючись у мій бік. Старий Левінсон задоволено киває, вставляє свіжу скляну пластину в касету й бере в долоню гумову грушу затвора.",
            "Beneath my hands the coiled tension in her shoulders finally yields, and Darya lets out a long, tremulous breath, leaning half an inch toward me. Nodding approvingly, old Levinson slides a fresh glass plate into the mahogany holder and lifts the rubber shutter bulb."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Змовницький шепіт", "Conspiratorial Whisper"),
          text: L(
            "За пів секунди до клацання я ледь повертаю губи до її вуха, зберігаючи цілком серйозний київський вираз обличчя перед камерою: «Між іншим, мідне волосся на тлі намальованих кипарисів грубо порушує закони оптики, бо засліплює студійні рефлектори».",
            "Half a second before the shutter trips, I angle slightly toward her ear while keeping a gravely dignified Kyiv expression toward the lens: \"Incidentally, copper hair against painted cypresses violates three laws of optics by outshining every reflector in the studio.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Ямочки на щоках", "Rare Dimpled Smile"), emote: "✨" } },
          speaker: "darya",
          text: L(
            "Зненацька заскочена Дар'я забуває про всі статути: її губи розтуляються в тихому подиві й розквітають найрідкіснішою, напрочуд ніжною усмішкою з ямочками на щоках саме тієї миті, коли м'яко клацає латунний затвор.",
            "Caught completely off guard, Darya forgets every parade regulation—her lips part in startled delight and bloom into her rarest, sweetest dimpled smile right at the instant the brass shutter softly clicks."
          )
        },
        {
          protagMood: L("Збережена мить", "Captured Radiance"),
          text: L(
            "Лампа рефлектора пригасає, але те ясне, беззахисне світло ще довго не сходить із її бурштинових очей, поки майстер несе касету за червоний ліхтар проявляльні.",
            "Even after the studio reflector dims, that unguarded golden warmth lingers in her amber-hazel eyes as the old master carries our glass plate behind the darkroom's ruby lantern."
          )
        }
      ],
      choicePrompt: () => L(
        "Майстер Левінсон виносить два свіжі сепійні відбитки, де Дар'я усміхається так тепло й вільно, що сама не впізнає себе. Як ви вчините?",
        "Meister Levinson emerges with two warm sepia prints capturing Darya's rare, radiant dimpled smile. What do you do?"
      ),
      choices: () => [
        {
          label: L(
            "Замовити для неї шкіряний кишеньковий футляр під перший знімок, а другий дбайливо сховати у внутрішню кишеню біля серця.",
            "Buy a soft leather pocket case for her print and tuck the second portrait carefully into your inner breast pocket over your heart."
          ),
          tag: L("Дар'я +13💗 | Рублі -4 | Гідність +5", "Darya +13💗 | Rubles -4 | Dignity +5"),
          effects: { affection: { darya: 13 }, rubles: -4, dignity: 5, noRivalry: true },
          next: "date_darya_photo_atelier_a"
        },
        {
          label: L(
            "Підписати зворот її картки каліграфічним пером: «Весна в Зарічному — чемпіонська форма», щоб у неї знову був власний пам'ятний знімок.",
            "Inscribe the back of her print in fountain-pen calligraphy—'Zarechny Spring: Championship Form'—restoring a keepsake all her own."
          ),
          tag: L("Дар'я +10💗 | Гідність +3", "Darya +10💗 | Dignity +3"),
          effects: { affection: { darya: 10 }, dignity: 3, noRivalry: true },
          next: "date_darya_photo_atelier_b"
        },
        {
          label: L(
            "Безтактно зауважити, що конфіскація старого знімка тридцять дев'ятого року навіть на краще, бо фото з арештованими псують анкету.",
            "Remark tactlessly that losing the 1939 print was probably fortunate since keeping photos of arrested coaches only stains personnel files."
          ),
          tag: L("Дар'я -10💗 | Образа +1", "Darya -10💗 | Resentment +1"),
          effects: { affection: { darya: -10 }, resentment: { darya: 1 }, noRivalry: true },
          next: "date_darya_photo_atelier_c"
        }
      ]
    },

    date_darya_photo_atelier_a: {
      bg: "photo_atelier",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Бережна шана", "Quiet Devotion"),
          text: L(
            "Я викладаю на прилавок чотири рублі за тиснений сап'яновий футляр, вкладаю туди перший відбиток для Дар'ї, а другий обережно ховаю у внутрішню кишеню піджака біля грудей. «Цей екземпляр, з вашого дозволу, зберігатиметься в надійнішому архіві — під моєю особистою охороною».",
            "Laying four rubles on the counter for a tooled morocco-leather pocket case, I place the first print inside for Darya and slip the second into my inner breast pocket. \"This duplicate, by your leave, enters a far safer archive—under my personal guard.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Розчулений рум'янець", "Overwhelmed Warmth"), emote: "💗" } },
          speaker: "darya",
          text: L(
            "Дар'я притискає маленький шкіряний футляр обома долонями до коміра, а вії її ледь помітно тремтять від стриманої вологи. «Ви навіть не уявляєте, що для мене зробили, Петре Миколайовичу... я вже й забула, що можу отак усміхатися».",
            "Darya cradles the small leather case against her collar in both hands, her lashes fluttering bright with unshed moisture. \"You have no idea what you just gave back to me, Petro Mykolaiovych... I had forgotten my face even knew how to smile like that.\""
          )
        },
        {
          protagMood: L("Сонячний вихід", "Spring Sunlight"),
          text: L(
            "Коли ми виходимо з ательє на сонячний тротуар, вона легенько бере мене під руку — не по-службовому, а м'яко й довірливо, раз по раз торкаючись кишені з новою світлиною.",
            "Stepping out of the atelier onto the sunlit pavement, she slips her hand lightly through the crook of my arm—not like an escort, but softly and trustingly, her free fingers resting over the pocket holding our portrait."
          )
        }
      ],
      next: "week_end_step"
    },

    date_darya_photo_atelier_b: {
      bg: "photo_atelier",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Каліграфічний штрих", "Thoughtful Inscription"),
          text: L(
            "Діставши з кишені чорнильне перо, я охайним київським почерком виводжу на звороті картону дату й рядок: «Весна в Зарічному — на згадку про чемпіонську витримку та непереможну усмішку». Простягаю картку їй у конверті з цигаркового паперу.",
            "Uncapping my fountain pen, I inscribe the cardboard reverse in neat Kyiv script: 'Zarechny Spring—in tribute to championship poise and an undefeated smile.' Slipping the print into tissue paper, I place it in her hands."
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Тиха гордість", "Grateful Pride"), emote: "🖋️" } },
          speaker: "darya",
          text: L(
            "Дар'я уважно перечитує напис двічі, проводячи кінчиком пальця понад ще свіжими літерами, і на її щоках знову з'являються ті самі теплі ямочки. «Павло Іванович сказав би, що ви вмієте підтримати краще за будь-якого секундоміра, Петре Миколайовичу».",
            "Darya reads the inscription twice, tracing softly above the drying ink as those same warm dimples reappear in her cheeks. \"Pavel Ivanovich would have said you steady a person's heart better than any track coach's stopwatch, Petro Mykolaiovych.\""
          )
        },
        {
          protagMood: L("Світла довіра", "Steady Trust"),
          text: L(
            "Вона дбайливо ховає конверт у нагрудну кишеню, і в її рівній ході дорогою назад відчувається спокійна, повернута собі гідність.",
            "Tucking the tissue envelope carefully into her breast pocket, she walks beside me down the boulevard with quiet, restored self-possession."
          )
        }
      ],
      next: "week_end_step"
    },

    date_darya_photo_atelier_c: {
      bg: "photo_atelier",
      music: "lullaby",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Холодний прагматизм", "Tactless Pragmatism"),
          text: L(
            "Оглядаючи сепійний картон, я знизую плечима: «Якщо дивитися практично, сержанте, то добре, що ту стару картку тридцять дев'ятого року забрали — тримати знімки з репресованими тренерами тільки псує особову справу».",
            "Glancing over the sepia cardboard, I shrug pragmatically. \"Practically speaking, Sergeant, losing that 1939 stadium print was probably for the best—keeping photographs with arrested coaches only ruins a service file.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Глухий гнів і біль", "Stung Dignity"), emote: "❄️" } },
          speaker: "darya",
          text: L(
            "Усмішка зникає з обличчя Дар'ї так різко, ніби її там ніколи не було, а бурштинові очі темніють від болю й образи. «Павло Іванович вчив нас честі, Петре Миколайовичу — а не того, як чистити анкети за рахунок живих людей», — тихо й твердо каже вона.",
            "Every trace of warmth vanishes from Darya's face, her amber eyes darkening with hurt and quiet indignation. \"Pavel Ivanovich taught us honor, Petro Mykolaiovych—not how to scrub personnel questionnaires clean at the expense of decent men,\" she replies steadily."
          )
        },
        {
          protagMood: L("Сором за слово", "Bitter Silence"),
          text: L(
            "Вона мовчки забирає лише свій примірник зі столу й виходить за двері ательє сама, залишивши мене наодинці з другим відбитком тієї усмішки, яку я щойно власноруч погасив.",
            "Taking her single print silently from the counter, she walks out the atelier door alone, leaving me holding the duplicate image of a smile I just extinguished myself."
          )
        }
      ],
      next: "week_end_step"
    },

    // 3. CHESS PARK — THE KRONSTADT LIGHTHOUSE KEEPER'S KNIGHT FORKS
    date_darya_chess_park: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • ШАХОВИЙ ПАВІЛЬЙОН: ХІД КРОНШТАДТСЬКОГО КОНЯ", "SUNDAY DATE • PARK CHESS GAZEBO: THE KRONSTADT KNIGHT FORK"),
      bg: "chess_park",
      music: "lab",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Парковий затишок", "Birch-Dappled Calm"),
          text: L(
            "Мерехтливе світло крізь молоде березове листя лягає на лаковані шахівниці зеленої паркової альтанки, де важкі самшитові фігури чекають на початок партії. Поруч із моїм ліктем парує алюмінієвий термос із запашним чаєм, а Дар'я сидить навпроти, нерішуче склавши руки на колінах перед білими пішаками.",
            "Dappled birch sunlight falls across the varnished boards of the green-painted park chess gazebo, where weighted boxwood pieces gleam awaiting opening play. Beside my elbow steams an aluminum thermos of spiced black tea, while Darya sits opposite with hands folded hesitantly before the white pawns."
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Стриманий сумнів", "Guarded Hesitation"), emote: "♟️" } },
          speaker: "darya",
          text: L(
            "Зіркнувши на двох літніх інженерів за сусіднім столиком, вона трохи стишує голос. «У нас у коридорах об'єкта дехто з пихатих московських академіків завжди кривиться, коли сержант охорони дивиться на дошку — мовляв, у караулу сама мускулатура й жодної клітинки в голові».",
            "Glancing toward two elderly engineers debating at the neighboring table, she lowers her voice self-consciously. \"Back in the facility corridors, certain snobbish Moscow academicians always smirk whenever a guard sergeant looks at a chessboard—calling us 'all muscle, zero board.'\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Спокійна зневага до снобів", "Dry Kyiv Disdain"),
          text: L(
            "Розливаючи гарячий бурштиновий чай у дві бляшані чашки термоса, я іронічно піднімаю брову над вусом. «Половина тих московських світил бездарно зівне власного ферзя вже на дванадцятому ході, щойно суперник перестає боятися їхніх регалій — прошу, ваш перший хід, Дар'є».",
            "Pouring hot amber tea into two tin thermos cups, I arch one eyebrow above my handlebar mustache. \"Half those Moscow luminaries blunder their queens on move twelve the moment an opponent refuses to tremble at their titles—your opening move, Darya.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Вправний дотик", "Practiced Touch"), emote: "♞" } },
          speaker: "darya",
          text: L(
            "Заспокоєна моїм тоном, Дар'я простягає руку й на диво впевненим, звичним рухом виводить королівського коня в центр. На її вустах з'являється ледь помітна зосереджена усмішка, коли вона вибудовує терплячий закритий захист і спокійно оминає мою дебютну пастку.",
            "Reassured by my tone, Darya reaches out and develops her king's knight toward the center with surprisingly deft, practiced fingertips. A faint focused smile touches her lips as she constructs a patient closed defense that calmly sidesteps my opening gambit."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Приємний подив", "Genuine Intrigue"),
          text: L(
            "Уважно оцінивши щільну геометрію в центрі шахівниці, я схиляю голову з щирим інтересом. «Коней із такою морською витримкою випадково не ставлять, пані Дар'є — зізнавайтеся, який гросмейстер таємно тренував легкоатлеток ленінградського \"Динамо\"?»",
            "Studying the taut positional geometry tightening across the center squares, I tilt my head with genuine delight. \"Nobody maneuvers knights with such maritime patience by accident, Miss Darya—confess which grandmaster secretly coached the Leningrad *Dynamo* track squad.\""
          )
        },
        {
          music: "tender",
          stage: { center: { char: "darya", mood: L("Теплий спогад про діда", "Fond Memory"), emote: "🌊" } },
          speaker: "darya",
          text: L(
            "Її бурштиново-горіхові очі лагіднішають, зігріті далеким спогадом, поки вона обхоплює долонями гарячу чашку чаю. «Мій покійний дідусь Матвій тридцять років доглядав Толбухін маяк під Кронштадтом, де зимові шторми замикали острів у кризі на цілі тижні».",
            "Her amber-hazel eyes grow soft with distant affection as she cradles the steaming tin cup between both palms. \"My late Grandfather Matvey tended the Tolbukhin lighthouse outside Kronstadt for thirty years, where winter gales locked the island in roaring ice for weeks.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Уроки маяка", "Lighthouse Wisdom"), emote: "🕯️" } },
          speaker: "darya",
          text: L(
            "Вона ледь усміхається, торкаючись різьбленої гриви білого коня. «Коли снігова крупа била в товсте скло ліхтаря, дід ставив біля гасової грубки потемнілі від солі соснові фігури й казав десятирічній Даші: слон ріже навпростець, як попутний вітер, а терплячий кінь перестрибує через будь-який риф».",
            "She smiles faintly, brushing one finger across the carved mane of her white knight. \"While sleet rattled the lantern panes overhead, he set salt-darkened pine pieces beside our kerosene stove and told ten-year-old Dasha: 'Bishops cut straight like fair wind, but a patient knight jumps clean over any reef.'\""
          )
        },
        {
          protagMood: L("Повага до майстерності", "Undisguised Respect"),
          text: L(
            "Вірна дідовому правилу, на двадцять четвертому ході Дар'я м'яко ставить білого коня на f5 — і оголошує бездоганну подвійну вилку моїй турі та слону, змушуючи мене надовго замислитися над дошкою з неприхованою повагою.",
            "True to her grandfather's maxim, on move twenty-four Darya slips her white knight quietly onto *f5*—springing a crisp double fork against my rook and bishop that compels me to study the board with undisguised admiration."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Шляхетне наставництво", "Admiring Endgame Coach"),
          text: L(
            "Не піддаючись ані на йоту, я трохи нахиляюся над шахівницею поруч із нею й кінчиком пальця в повітрі показую два тонкі варіанти ендшпілю. «Ваш дідусь виховав чудового тактика, Дар'є — погляньте, якщо тут пожертвувати крайнього пішака, ваша вилка перетворюється на невідворотну матову сітку».",
            "Refusing to patronize her by playing down, I lean closer across the gazebo table and trace two subtle endgame continuations just above the squares. \"Your grandfather raised a fine tactician, Darya—look how sacrificing that flank pawn turns your fork into an unstoppable mating net.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Спалах відкриття", "Lit with Insight"), emote: "✨" } },
          speaker: "darya",
          text: L(
            "Її мідно-руда скроня схиляється зовсім близько до мого плеча, а щоки рожевіють від чистої радості, що її сприймають як рівного мислячого партнера, а не просто форму на посту. Побачивши прихований мат за три ходи, вона сяє очима, мов вогнем маяка: «Ось він — чистий стрибок через риф!»",
            "Her cropped copper temple bends close beside my shoulder, her cheeks flushing bright with the pure joy of being treated as an equal mind rather than a uniform. Spotting the hidden three-move checkmate, her eyes light up like beacon glass: \"There it is—clean over the reef!\""
          )
        },
        {
          protagMood: L("Сонячна партія", "Warm Checkmate"),
          text: L(
            "Обережно переставивши коня на вирішальне поле, Дар'я із сором'язливою переможною ямочкою на щоці чекає моєї відповіді під тихий шелест березової крони.",
            "Setting her white knight gently on its decisive square, Darya awaits my reply with a shy, triumphant dimple while birch leaves whisper overhead."
          )
        }
      ],
      choicePrompt: () => L(
        "Кронштадтський кінь Дар'ї бездоганно завершив партію, а в термосі ще парує гарячий чай. Як ви відзначите її перемогу?",
        "Darya's Kronstadt knight has sealed a clean endgame victory while hot spiced tea still steams between you. How do you honor her win?"
      ),
      choices: () => [
        {
          label: L(
            "Шляхетно покласти свого короля на дошку, зігріти її прохолодні пальці навколо чашки чаю й розпитати більше про дідусів маяк.",
            "Lay your king down in courtly surrender, warm her cool fingers around the tea cup, and ask for more stories of her grandfather's lighthouse."
          ),
          tag: L("Дар'я +13💗 | Гідність +5", "Darya +13💗 | Dignity +5"),
          effects: { affection: { darya: 13 }, dignity: 5, noRivalry: true },
          next: "date_darya_chess_park_a"
        },
        {
          label: L(
            "Подарувати їй свій кишеньковий записник шахових етюдів, щоб нишком обмінюватися ходами на папірцях між робочими змінами.",
            "Gift her your pocket booklet of chess studies so the two of you can exchange secret correspondence moves between weekday shifts."
          ),
          tag: L("Дар'я +10💗 | Бімба +4%", "Darya +10💗 | Bimba +4%"),
          effects: { affection: { darya: 10 }, bimba: 4, noRivalry: true },
          next: "date_darya_chess_park_b"
        },
        {
          label: L(
            "Зверхньо заявити при сусідах, що ви навмисне піддалися в ендшпілі, аби не засмучувати сержанта охорони складною теорією.",
            "Announce condescendingly within earshot of neighbors that you threw the endgame on purpose so a guard sergeant wouldn't feel outclassed."
          ),
          tag: L("Дар'я -10💗 | Образа +1", "Darya -10💗 | Resentment +1"),
          effects: { affection: { darya: -10 }, resentment: { darya: 1 }, noRivalry: true },
          next: "date_darya_chess_park_c"
        }
      ]
    },

    date_darya_chess_park_a: {
      bg: "chess_park",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Лицарська капітуляція", "Gracious Surrender"),
          text: L(
            "Я дбайливо кладу чорного короля на бік, підливаю їй гарячого чаю з гвоздикою й м'яко накриваю своїми долонями її прохолодні пальці навколо чашки. «Капітулюю перед школою Толбухіна маяка, Дар'є — розкажіть мені ще про діда Матвія та балтійські зими».",
            "Laying my black king gently on its side, I refill her cup with clove-spiced tea and fold both warm palms over her cool fingers around the tin mug. \"I surrender unconditionally to the Tolbukhin Lighthouse school, Darya—tell me more about Grandfather Matvey and those Baltic winters.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Глибока розчуленість", "Melting Warmth"), emote: "💗" } },
          speaker: "darya",
          text: L(
            "Дар'я не забирає рук із моїх долонь, і на її обличчі розливається тихий, майже домашній спокій. «Ви перший за багато років, кому справді цікаво слухати про той острів, Петре Миколайовичу... дідові ви б дуже сподобалися».",
            "Darya leaves her hands resting inside mine as a quiet, homeward peace settles across her face. \"You are the first person in years who truly cared to hear about that island, Petro Mykolaiovych... Grandfather would have liked you enormously.\""
          )
        },
        {
          protagMood: L("Довгі сутінки", "Unhurried Dusk"),
          text: L(
            "Ми сидимо в березовій альтанці аж до вечірньої прохолоди, поки спорожнілий термос холоне на лавці, а її голос звучить рівно, тепло й щасливо.",
            "We linger in the birch gazebo until evening coolness gathers, the empty thermos cooling beside us while her voice flows steady, unguarded, and warm."
          )
        }
      ],
      next: "week_end_step"
    },

    date_darya_chess_park_b: {
      bg: "chess_park",
      music: "lab",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Змовницький азарт", "Playful Complicity"),
          text: L(
            "Діставши з внутрішньої кишені потертий шкіряний блокнотик старовинних шахових етюдів, я пишу на першій сторінці «1. e4» і простягаю їй через стіл. «Матимемо власний заочний турнір на тижні — передаватимемо по одному ходу разом із ранковою перевіркою перепусток».",
            "Drawing a worn pocket booklet of classic chess studies from my coat, I pencil '1. e4' atop a blank leaf and slide it across the board to her. \"Let us hold our own correspondence match all week—exchanging one move each morning during pass inspection.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Змовницький блиск", "Sparkling Delight"), emote: "📓" } },
          speaker: "darya",
          text: L(
            "Бурштинові очі Дар'ї спалахують веселим пустотливим вогником, коли вона бере записник і тут-таки виводить акуратне «1... c5». «Сицилійський захист, товаришу фізику — готуйтеся, до п'ятниці ваша оборона тріщатиме по всіх швах!»",
            "Darya's amber eyes spark with mischievous delight as she accepts the booklet and immediately writes a crisp '1... c5' beneath mine. \"The Sicilian Defense, Comrade Physicist—prepare yourself, because by Friday your center will be in ruins!\""
          )
        },
        {
          protagMood: L("Ясний настрій", "Shared Anticipation"),
          text: L(
            "Сховавши блокнотик біля серця, вона крокує парковою доріжкою поруч зі мною з легкою усмішкою людини, яка вже чекає понеділкового ранку.",
            "Tucking the little notebook safely into her pocket, she walks beside me down the park lane wearing the bright smile of someone suddenly looking forward to Monday morning."
          )
        }
      ],
      next: "week_end_step"
    },

    date_darya_chess_park_c: {
      bg: "chess_park",
      music: "lullaby",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Марнославна зверхність", "Wounded Vanity"),
          text: L(
            "Помітивши зацікавлений погляд сусідніх інженерів, я недбало відмахуюся рукою над дошкою: «Звісно, у кінцівці я навмисне залишив туру під боєм — джентльменові не годиться громити сержанта охорони складною комбінаторикою».",
            "Noticing the neighboring engineers watching our board, I wave an airy hand across the pieces: \"Naturally I left my rook exposed on purpose in the endgame—hardly sporting for a theoretical physicist to crush a guard sergeant with deep combinatorics.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Гірка образа", "Quiet Disappointment"), emote: "🥀" } },
          speaker: "darya",
          text: L(
            "Рум'янець радості миттєво сходить із щік Дар'ї, поступаючись холодній, втомленій блідості, коли вона мовчки розставляє фігури назад у початковий ряд. «Не варто було трудитися заради милостині, Петре Миколайовичу — я думала, ви не такий, як ті московські сноби».",
            "The flush of joy drains instantly from Darya's cheeks as she begins resetting the wooden pieces in tight, silent precision. \"You needn't have troubled yourself offering charity, Petro Mykolaiovych—I thought you were different from those Moscow snobs.\""
          )
        },
        {
          protagMood: L("Порожня альтанка", "Hollow Pride"),
          text: L(
            "Подякувавши за чай одним коротким кивком, вона йде з альтанки, залишивши мене наодинці з фальшиво врятованим самолюбством.",
            "Thanking me for the tea with a single clipped nod, she leaves the gazebo alone, abandoning me to a thoroughly hollow rescue of my own vanity."
          )
        }
      ],
      next: "week_end_step"
    },

    // 4. SHOOTING GALLERY — TWELVE SECONDS LEFT-HANDED & A TIN STAR BADGE
    date_darya_shooting_gallery: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • ПАРКОВИЙ ТИР: ЗІРОЧКА З ЛІВОЇ РУКИ", "SUNDAY DATE • SHOOTING GALLERY: TWELVE SECONDS LEFT-HANDED"),
      bg: "shooting_gallery",
      music: "cossack",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Ярмарковий гамір", "Fairground Briskness"),
          text: L(
            "За садом Будинку культури смугастий брезентовий тир пахне рушничним мастилом, свинцевими кульками й клейкими весняними бруньками тополі. На цинковому прилавку виблискують потерті пневматичні гвинтівки навпроти бляшаних качок, млинків і крихітної латунної зірочки, що гойдається високо під стелею на тонкому дроті.",
            "Behind the Dom Kultury garden, the striped canvas *Tir* shooting booth smells of gun oil, lead pellets, and sticky spring poplar buds. Worn pneumatic rifles gleam along the zinc counter facing tin ducks, spinning windmills, and one tiny brass star swinging high on a thin wire."
          )
        },
        {
          protagMood: L("Іронічний виклик", "Wry Amusement"),
          text: L(
            "Вусатий господар тиру з зубочисткою в кутику хитруватої усмішки стукає пальцем по табличці про головний приз за верхній ряд. Оглянувши мій академічний піджак і охайну вихідну кофтинку Дар'ї, він самовдоволено регоче, що ту малу латунну зірочку в Зарічному не збивав ніхто ще з листопада.",
            "Chewing a toothpick with a smug grin, the mustachioed booth keeper taps a painted placard promising top prize for clearing the upper rack. Sizing up my scholarly coat and Darya's neat Sunday cardigan, he boasts loudly that nobody in Zarechny has clipped that swinging brass star since November."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Академічна спроба", "Theoretical Marksmanship"),
          text: L(
            "Поправивши манжети, я роблю три цілком пристойні постріли: влучаю в лопать млинка й дзенькаю по дроту за міліметр від цілі, але клята зірочка лише глузливо розгойдується. Тирник підморгує роззявам і вже ліниво тягнеться змітати гільзи, оголошуючи свій рекорд недоторканним.",
            "Adjusting my cuffs calmly, I fire three respectable theoretical shots—pinging a windmill vane and grazing the suspension wire while the tiny star swings mockingly untouched. Winking at bystanders, the keeper reaches lazily to sweep the counter and declare his prize safe for another month."
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Лагідна ввічливість", "Mild Politeness"), emote: "🎯" } },
          speaker: "darya",
          text: L(
            "Дар'я неквапом ступає до цинкового бар'єра й питає напрочуд м'яким, чемним голосом: «Скажіть, будь ласка, а правилами вашого закладу не заборонено стріляти з лівої руки?» Господар поблажливо пирхає, висипає на тарілочку дванадцять свинцевих кульок і широким жестом запрошує до рубежу.",
            "Stepping quietly to the zinc rail, Darya asks in the mildest, politest tone imaginable: \"Tell me, please—do house rules forbid shooting left-handed?\" Snorting with amusement, the keeper spills twelve lead pellets onto the tin saucer and waves grandly toward the rack."
          )
        },
        {
          music: "comedy",
          stage: { center: { char: "darya", mood: L("Холодний приціл", "Effortless Focus"), emote: "⚡" } },
          speaker: "darya",
          text: L(
            "Приклавши потерте букове ложе до лівого плеча — так само легко, як колись давала відпочити правій метальній руці після змагань на стадіоні, — Дар'я навіть не мружиться надовго. Її бурштинові очі звужуються на частку секунди, а тонкий шрам над лівою бровою кам'яніє.",
            "Resting the worn beechwood stock lightly against her left shoulder—the way she used to rest her right javelin arm after stadium trials—Darya barely squints a heartbeat. Her amber-hazel eyes narrow once while the faint scar over her left brow goes utterly still."
          )
        },
        {
          protagMood: L("Німий захват", "Stunned Delight"),
          text: L(
            "Лясь-дзень! Лясь-дзень! Одинадцять мішеней верхнього ряду лягають рівно, мов кісточки доміно під ударом блискавки, а дванадцята кулька чисто перебиває дріт і вкладає крихітну латунну зірочку просто в лоток рівно за дванадцять секунд.",
            "*Crack—ping! Crack—ping!* Eleven upper-row targets fold flat like dominoes struck by lightning before her twelfth pellet severs the wire cleanly, dropping the tiny swinging brass star into the catch-tray in exactly twelve seconds."
          )
        },
        {
          protagMood: L("Комічна тиша", "Comic Silence"),
          text: L(
            "Над ярмарковим тиром западає мертва тиша, і зубочистка випадає просто з роззявленого рота господаря на цинковий прилавок. Троє молодих механіків позаду вибухають громовими оплесками, поки Дар'я охайно кладе гвинтівку на повстяну підставку, мов чайну ложечку на блюдце.",
            "Dead silence blankets the booth as the toothpick drops straight out of the proprietor's slack jaw onto the zinc counter. Three off-duty mechanics behind us erupt into thunderous applause while Darya sets the rifle neatly down on its felt pad like a teaspoon."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Бездоганна незворушність", "Deadpan Triumph"),
          text: L(
            "Не змигнувши оком, я статечно підкручую вуса й вклоняюся приголомшеному власникові тиру. «Як бачите, шановний добродію, суворий фізичний експеримент завжди безжальний до поспішних теоретичних гіпотез».",
            "Without batting an eyelash, I smooth my handlebar mustache and incline my head toward the dazed booth keeper. \"As you see, good sir, rigorous experimental verification invariably humbles rash theoretical hypotheses.\""
          )
        },
        {
          music: "tender",
          stage: { center: { char: "darya", mood: L("Раптовий рум'янець", "Bashful Blush"), emote: "😳" } },
          text: L(
            "Щойно вся увага натовпу перемикається на неї, холоднокровна влучність Дар'ї миттєво розсипається густим дівочим рум'янцем. Оминувши строкатих гіпсових котів, вона обирає маленький штампований значок-зірочку з білої жерсті й швидко веде мене за ріг алеї до візка з газованою водою.",
            "The instant the crowd's gaze turns on her, Darya's iron sharpshooter calm dissolves into a furious crimson blush. Bypassing gaudy plaster cats to pick a small stamped-tin star badge, she hurries me ten paces down the quiet linden path toward the soda cart."
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Тремтливі пальці", "Shy Tenderness"), emote: "⭐" } },
          speaker: "darya",
          text: L(
            "Під молодою липою вона зупиняється зовсім близько, і її безвідмовні стрілецькі пальці раптом ледь помітно тремтять, коли вона обережно пришпилює блискучу бляшану зірочку на лацкан мого темного піджака. «Приз за правилами належить кавалерові, який запросив на прогулянку», — шепоче вона, не підводячи очей.",
            "Halting beneath a budding linden, she steps close, her steady marksman's fingers suddenly trembling slightly as she pins the bright little tin star carefully onto my dark coat lapel. \"By proper custom, the trophy belongs to the cavalier who invited me out,\" she whispers toward my collar."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Розчулена гордість", "Charmed Pride"),
          text: L(
            "Торкнувшись маленької зірочки на грудях так шанобливо, мов академічного ордена, я купую у візку високу гранчасту склянку подвійної малинової газировки з густою рожевою піною на двох. «Жодна золота медаль фізичного товариства не мала такої снайперської протекції, Дар'є».",
            "Touching the tiny tin star on my lapel as proudly as a royal order, I buy a tall faceted glass of double-syrup frothy raspberry *gazirovka* from the chrome siphon cart for us to share. \"No gold medal of the Physics Society ever enjoyed finer sniper protection, Darya.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Малинова усмішка", "Sparkling Happiness"), emote: "🥤" } },
          speaker: "darya",
          text: L(
            "Відпивши колючих солодких бульбашок після мене, Дар'я щасливо сміється з легкою рожевою цяткою малинової пінки на верхній губі. «Мені ще з довоєнних літніх вечорів на набережній Неви не було так легко й весело, Петре Миколайовичу!»",
            "Taking a fizzing sweet sip from the glass after me, Darya laughs brightly with a tiny fleck of pink raspberry foam on her upper lip. \"I haven't felt this light and happy since pre-war summer evenings along the Neva embankment, Petro Mykolaiovych!\""
          )
        }
      ],
      choicePrompt: () => L(
        "На лацкані вашого піджака поблискує подарована Дар'єю зірочка, а на її губах біліє крапелька малинової піни. Як ви відповісте?",
        "Darya's tin star gleams on your coat lapel while a sweet fleck of pink raspberry foam lingers on her lip. How do you respond?"
      ),
      choices: () => [
        {
          label: L(
            "Ніжно стерти крапельку малинової пінки з її губи кінчиком пальця й підняти тост за найпрекраснішого снайпера Уралу.",
            "Gently brush the fleck of pink raspberry foam from her lip with your fingertip and toast the loveliest sharpshooter in the Urals."
          ),
          tag: L("Дар'я +13💗 | Рублі -2 | Гідність +5", "Darya +13💗 | Rubles -2 | Dignity +5"),
          effects: { affection: { darya: 13 }, rubles: -2, dignity: 5, noRivalry: true },
          next: "date_darya_shooting_gallery_a"
        },
        {
          label: L(
            "Попросити її провести для вас особистий майстер-клас у другому раунді, поставивши вам дихання й стійку за школою «Динамо».",
            "Ask her to coach your rifle stance and breathing firsthand in a friendly rematch according to proper Leningrad *Dynamo* form."
          ),
          tag: L("Дар'я +10💗 | Гідність +3", "Darya +10💗 | Dignity +3"),
          effects: { affection: { darya: 10 }, dignity: 3, noRivalry: true },
          next: "date_darya_shooting_gallery_b"
        },
        {
          label: L(
            "Невдоволено пробурчати, що жінці не личить отак публічно перестрілювати свого супутника на очах у всього парку.",
            "Grumble sourly that a woman outshooting her escort so publicly makes a senior scientist look foolish in front of townsfolk."
          ),
          tag: L("Дар'я -10💗 | Образа +1", "Darya -10💗 | Resentment +1"),
          effects: { affection: { darya: -10 }, resentment: { darya: 1 }, noRivalry: true },
          next: "date_darya_shooting_gallery_c"
        }
      ]
    },

    date_darya_shooting_gallery_a: {
      bg: "shooting_gallery",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Ніжний дотик", "Tender Gesture"),
          text: L(
            "Замовивши ще одну склянку холодного малинового сиропу, я ледь нахиляюся до неї під тінню липи й кінчиком великого пальця лагідно стираю рожеву пінку з кутика її теплих вуст. «За найчарівнішого снайпера по обидва боки Уральського хребта, пані Дар'є».",
            "Ordering a fresh glass of chilled raspberry soda, I lean close beneath the linden shade and brush the fleck of pink foam gently from the corner of her warm lips with my thumb. \"To the most enchanting sharpshooter on either side of the Ural ridge, Miss Darya.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Солодкий трепет", "Breathless Blush"), emote: "💞" } },
          speaker: "darya",
          text: L(
            "Дар'я затамовує подих від несподіваного дотику, а її мідні вії трепетно опускаються, коли вона ледь відчутно схиляється щокою до моєї долоні. «Коли ви так на мене дивитеся, Петре Миколайовичу, я б і з трьох кроків у мішень не влучила — руки зовсім не слухаються».",
            "Darya catches her breath at the unexpected touch, copper-lashed lids fluttering low as her warm cheek leans almost imperceptibly into my hand. \"When you look at me like that, Petro Mykolaiovych, I couldn't hit a barn door at three paces—my hands go weak.\""
          )
        },
        {
          protagMood: L("Орден на лацкані", "Cherished Keepsake"),
          text: L(
            "Я навмисне не знімаю маленьку бляшану зірочку з лацкана до самого вечора, а Дар'я всю дорогу до воріт крадькома усміхається щоразу, коли сонце грає на її подарунку.",
            "I keep the little tin star pinned proudly to my lapel all evening, and all the way back to the gates Darya steals shy, glowing glances whenever sunset catches her gift."
          )
        }
      ],
      next: "week_end_step"
    },

    date_darya_shooting_gallery_b: {
      bg: "shooting_gallery",
      music: "comedy",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Учнівська готовність", "Sporting Humility"),
          text: L(
            "Ми повертаємося до переляканого тирника, і я урочисто передаю гвинтівку на перевірку інструкторці: «Прошу скоригувати похибку київського теоретика, товаришу тренер — обіцяю слухняно виконувати всі вказівки школи \"Динамо\"».",
            "Marching back to the horrified booth keeper, I present my rifle for coaching inspection: \"Kindly correct a Kyiv theorist's systematic aiming error, Coach Gromova—I pledge strict obedience to *Dynamo* methodology.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Захоплена наставниця", "Earnest Coach"), emote: "🎯" } },
          speaker: "darya",
          text: L(
            "Очі Дар'ї миттєво загоряються професійним азартом: вона стає впритул за моїм плечем, м'яко поправляє мій лікоть своїми теплими сильними долонями й тихо рахує біля вуха: «Плечі нижче, вдих на половину грудей, плавно на видиху... вогонь!»",
            "Darya's eyes light up with earnest athletic enthusiasm; stepping close behind my shoulder, she adjusts my elbow gently with warm, strong hands and murmurs against my ear: \"Drop the shoulder, half-breath in, squeeze smoothly on the exhale... fire!\""
          )
        },
        {
          protagMood: L("Спільний тріумф", "Shared Bullseye"),
          text: L(
            "Кулька з веселим дзвоном збиває центрального бляшаного півника, господар хапається за голову, а ми з Дар'єю сміємося так щиро, що відлунює весь парковий ряд.",
            "My pellet drops the center tin rooster with a clean metallic ring, the proprietor clutches his cap in despair, and Darya and I walk away laughing down the garden lane."
          )
        }
      ],
      next: "week_end_step"
    },

    date_darya_shooting_gallery_c: {
      bg: "shooting_gallery",
      music: "lullaby",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Уражене самолюбство", "Bruised Ego"),
          text: L(
            "Нахмурившись на подаровану бляшану зірочку, я сухо ховаю її в кишеню замість того, щоб залишити на лацкані. «Могли б і не влаштовувати таку показову виставу з лівої руки, Дар'є — виставляти свого супутника невдахою перед слюсарями щонайменше нетактовно».",
            "Frowning down at the tin star, I unpin it curtly and drop it into my pocket instead of wearing it. \"You needn't have staged such a left-handed spectacle, Darya—making your escort look inept in front of local mechanics is hardly tactful.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Згасла радість", "Crushed Spirit"), emote: "🥀" } },
          speaker: "darya",
          text: L(
            "Дар'я сахається назад, ніби її вдарили по руках, і вся її дитяча радість миттєво змінюється винуватою солдатською скутістю. «Пробачте, Петре Миколайовичу... я хотіла тільки виграти вам ту зірочку на пам'ять, зовсім не подумала».",
            "Darya flinches back as though struck across the knuckles, her bright joy collapsing instantly into stiff, apologetic military formality. \"Forgive me, Petro Mykolaiovych... I only wanted to win that little star for you as a keepsake; I didn't think.\""
          )
        },
        {
          protagMood: L("Згіркла солодкість", "Flat Soda"),
          text: L(
            "Недопита склянка малинової води лишається вичахати на краю візка, а зворотний шлях ми долаємо у важкій, чужій мовчанці.",
            "Our half-finished glass of raspberry soda goes flat on the cart ledge as we walk back toward the perimeter in heavy, estranged silence."
          )
        }
      ],
      next: "week_end_step"
    },

    // 5. KALYNA SUNSET — UNBUCKLED ARMOR BENEATH SNOWY WHITE BLOSSOMS
    date_darya_kalyna_sunset: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • КАЛИНОВИЙ БЕРЕГ: ВЕЧІР БЕЗ БРОНІ", "SUNDAY DATE • KALYNA SHORE: AN EVENING WITHOUT ARMOR"),
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      note: "ukrainian_kalyna",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Тиха золота година", "Golden Hour Reverie"),
          text: L(
            "За старим монастирським муром пізній весняний захід розливає розплавлений бурштин по тихій воді озера під сніжно-білими суцвіттями розквітлої калини. На теплому плескатому камені біля самого берега я розстелив вишитий лляний рушник і поставив дві склянки гарячого чаю з липовим медом.",
            "Beyond the old monastery wall, late spring sunset pours molten amber across the quiet lake beneath overhanging boughs of snowy-white blossoming *kalyna*. Across a sun-warmed flat stone by the water's edge, I have spread an embroidered linen *rushnyk* holding two steaming glasses of linden-honey tea."
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Тихе зачудування", "Hushed Wonder"), emote: "🌸" } },
          speaker: "darya",
          text: L(
            "Спустившись моховитою стежкою до води, Дар'я зупиняється під важким білим гроном калинового цвіту й обережно вдихає його терпко-медовий дух. «Я ще ніколи не бачила, щоб білий цвіт отак низько світився над золотою водою — хіба на старих листівках», — стиха каже вона.",
            "Stepping down the mossy bank, Darya pauses beneath a heavy white cluster of *kalyna* blossoms, breathing in their bittersweet honey fragrance without bruising a single petal. \"I have never seen snowy blossoms glowing over gold water like this outside old postcards,\" she murmurs softly."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київська лагідність", "Gentle Kyiv Nostalgia"),
          text: L(
            "Подаючи їй гарячу склянку в срібному підскляннику, я тепло дивлюся на дзеркальний очерет. «У нас над Дніпром під Києвом і Каневом кажуть: коли калина зацвіла біля тихої води — зимова крига остаточно відступила, і кожна душа під її гілкою має право на годину спокою».",
            "Handing her a steaming glass in its filigree holder, I gaze fondly across the mirrored reeds. \"Back along the Dnipro hills near Kyiv and Kaniv, people say blossoming *kalyna* beside still water means winter's iron grip is broken—and anyone beneath its boughs owes their soul an hour of peace.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Знятий тягар", "Unbuckling the Guard"), emote: "🌿" } },
          text: L(
            "Прислухаючись до тихого плюскоту хвилі об каміння, Дар'я опускає погляд на широкий шкіряний формений ремінь із важкою латунною пряжкою, який стягує її стан від світанкового шикування. Повільно видихнувши, вона розстібає пряжку й охайно відкладає важкий ремінь у траву осторонь вишитого рушника.",
            "Listening to the small waves lapping the stones, Darya glances down at the wide leather service belt and heavy brass buckle cinching her waist since dawn muster. With a slow exhale, she unfastens the buckle and lays the heavy belt neatly aside on the grass beyond the *rushnyk*."
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Відверта втома", "Quiet Honesty"), emote: "☕" } },
          speaker: "darya",
          text: L(
            "Сівши поруч зі мною на теплий валун і обхопивши долонями паруючу склянку, вона легенько веде широкими плечима, мов скидаючи невидиму броню. «Знаєте, Петре Миколайовичу, відколи я в сьомому класі переросла всіх дівчат у дворі, усі навколо звикли вважати Дашу Громову залізною стіною».",
            "Sitting beside me on the sun-warmed stone with both palms wrapped around her steaming glass, she rolls her broad shoulders once as if shedding invisible armor. \"Ever since I shot taller than every girl in our courtyard in seventh grade, Petro Mykolaiovych, everyone treated Dasha Gromova like an iron wall.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Беззахисна щирість", "Unguarded Truth"), emote: "🌅" } },
          speaker: "darya",
          text: L(
            "У її бурштиново-горіхових очах гойдаються мідні відблиски вечірнього озера. «На стадіоні треба було метати спис крізь розтягнуті зв'язки без жодної сльози, на допитах — стояти рівно, а тут, на варті, — тримати таке суворе обличчя, щоб ніхто у світі не здогадався, як я іноді втомлююся».",
            "Molten copper ripples reflect inside her amber-hazel eyes as she speaks barely above a murmur. \"At the stadium I had to throw past torn ligaments without wincing, under interrogation stand straight without crying, and on guard duty look stern enough that nobody ever guesses how tired I get.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Ніжний захист", "Protective Warmth"),
          text: L(
            "Обережно поставивши свою склянку поруч із її склянкою на червоно-чорний візерунок рушника, я лагідно накидаю своє тепле пальто на її плечі від озерної свіжості. «Стіни потрібні фортецям, Дар'є — а на цьому березі ви просто жива, прекрасна жінка, якій не треба тримати жодного каменя».",
            "Setting our tea glasses carefully side by side on the red-and-black stitched *rushnyk*, I drape my warm wool coat gently around her shoulders against the lake breeze. \"Walls belong to fortresses, Darya—beside this water you are simply a lovely woman, and nobody here asks you to carry a single stone.\""
          )
        },
        {
          music: "tender",
          cg: "cg_kalyna_sunset_date",
          protagMood: L("Золота тиша", "Golden Stillness"),
          text: L(
            "Над нами сніжно-білі кетяги калинового цвіту рожевіють у низькому промінні сонця, а над двома склянками на вишитому рушнику в'ється тонка запашна пара. Кілька секунд Дар'я дивиться на мене ясними, беззахисними очима — а тоді повільно й довірливо опускає свою мідно-руду голову мені на плече.",
            "Overhead, snowy-white *kalyna* blossoms glow rose-gold in the sinking sun while fragrant steam curls from our two tea glasses upon the embroidered *rushnyk*. For a long moment Darya looks at me with luminous, unguarded eyes—then slowly, trustingly lets her copper-haired head rest softly upon my shoulder."
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Тихе блаженство", "Peaceful Surrender"), emote: "💗" } },
          speaker: "darya",
          text: L(
            "З її грудей виривається легке тремтливе зітхання, висока постать м'яко прихиляється до мого боку, а біла пелюстка калини тихо осідає їй на рукав. «Як же це добре, Петре Миколайовичу... бодай один тихий вечір не бути найсильнішою людиною на світі», — ледь чутно шепоче вона.",
            "A soft, tremulous sigh leaves her chest as her tall frame relaxes wholly against my arm and a single white *kalyna* petal drifts onto her sleeve. \"You cannot imagine how wonderful it feels, Petro Mykolaiovych... not to have to be the strongest person in the world for one quiet evening,\" she whispers."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Вірна опора", "Steadfast Tenderness"),
          text: L(
            "Ледь торкнувшись щокою її м'якого короткого волосся, я дивлюся, як над далекими соснами спалахує перша вечірня зоря. «Запам'ятайте, Дар'є: щоразу, коли гарнізонний світ знову здаватиметься заважким, це плече безстроково закріплене за вами поза всякими статутами».",
            "Resting my cheek lightly against her soft cropped copper hair, I watch the first evening star prick through the violet sky above the far pines. \"Remember this, Darya: whenever the garrison world grows too heavy again, this shoulder remains permanently reserved for you beyond all regulations.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Переплетені пальці", "Entwined Fingers"), emote: "✨" } },
          speaker: "darya",
          text: L(
            "Не підводячи голови з мого плеча, вона простягає долоню поверх вишитого полотна й сором'язливо переплітає свої теплі сильні пальці з моїми. На її губах з'являється тиха усмішка з ямочкою: «Я завжди думала, що в українських піснях такі вечори вигадують... аж поки не прийшла сюди з вами».",
            "Without lifting her head from my shoulder, she reaches across the embroidered linen and shyly intertwines her warm, strong fingers with mine. A tender dimpled smile curves her lips: \"I always assumed Ukrainian songs exaggerated evenings like this... until you brought me here tonight.\""
          )
        },
        {
          protagMood: L("Поза часом і дротом", "Beyond Fences and Time"),
          text: L(
            "Золоте плесо поволі темніє до теплої бронзи навколо віддзеркалення білої калини, бережно тримаючи нас у непорушній тиші — далеко від огорож, вишок і тривог.",
            "The golden water darkens slowly into burnished bronze around the reflection of white *kalyna* blossoms, holding us together in unbroken peace far beyond fences and watchtowers."
          )
        }
      ],
      choicePrompt: () => L(
        "Дар'я тихо спочиває головою на вашому плечі під білим калиновим цвітом, тримаючи вашу руку. Як ви проведете останні хвилини заходу?",
        "Darya rests her head peacefully on your shoulder beneath the snowy *kalyna* blossoms, her fingers laced with yours. How do you close the sunset?"
      ),
      choices: () => [
        {
          label: L(
            "Зняти білу пелюстку калини з її мідного волосся, ніжно поцілувати в чоло біля тонкого шраму й стиха наспівати «Ніч яка місячна».",
            "Brush a white *kalyna* petal from her copper hair, press a gentle kiss to her brow beside her faint scar, and hum *Nich Yaka Misiachna*."
          ),
          tag: L("Дар'я +13💗 | Гідність +5", "Darya +13💗 | Dignity +5"),
          effects: { affection: { darya: 13 }, dignity: 5, noRivalry: true },
          next: "date_darya_kalyna_sunset_a"
        },
        {
          label: L(
            "Розлити решту гарячого медового чаю й домовитися, що цей калиновий камінь віднині буде вашим таємним недільним прихистком.",
            "Pour the last warm honey tea and promise her that this *kalyna* boulder will remain your secret Sunday sanctuary all spring."
          ),
          tag: L("Дар'я +10💗 | Гідність +3", "Darya +10💗 | Dignity +3"),
          effects: { affection: { darya: 10 }, dignity: 3, noRivalry: true },
          next: "date_darya_kalyna_sunset_b"
        },
        {
          label: L(
            "Нервово відсторонитися й нагадати їй негайно застебнути формений ремінь, поки патруль не побачив сержанта в обіймах консультанта.",
            "Pull back stiffly and tell her to buckle her service belt at once before a patrol catches a guard resting on a consultant."
          ),
          tag: L("Дар'я -10💗 | Образа +1", "Darya -10💗 | Resentment +1"),
          effects: { affection: { darya: -10 }, resentment: { darya: 1 }, noRivalry: true },
          next: "date_darya_kalyna_sunset_c"
        }
      ]
    },

    date_darya_kalyna_sunset_a: {
      bg: "kalyna_lake_sunset",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Глибока ніжність", "Deep Tenderness"),
          text: L(
            "Вільними пальцями я обережно знімаю сніжно-білу пелюстку калини з її мідно-рудої скроні, схиляюся й бережно цілую тепле чоло якраз над тонким світлим шрамом. А тоді півголосом, майже пошепки, починаю наспівувати над вечірньою водою стару мелодію «Ніч яка місячна, зоряна, ясная...»",
            "With my free hand I lift a snowy *kalyna* petal gently from her copper temple, bend low, and press a tender kiss to her warm brow right over the faint pale scar. Then, in a low baritone barely louder than the water, I hum the old melody of *Nich Yaka Misiachna* across the twilight shore."
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Щасливі заплющені очі", "Eyes Closed in Peace"), emote: "💞" } },
          speaker: "darya",
          text: L(
            "Дар'я заплющує очі, густі вії здригаються від тепла моїх вуст, і вона міцніше пригортається долонею до моїх грудей, слухаючи кожну тиху ноту. «Якби я знала, що на кінці мого заслання чекає цей берег і ваш голос, Петре Миколайовичу... я б ні про що не шкодувала».",
            "Darya closes her eyes, her lashes fluttering at the warmth of my lips against her brow as she rests her palm softly over my heart to listen. \"If I had known my Ural exile led to this shore and your voice, Petro Mykolaiovych... I wouldn't regret a single step.\""
          )
        },
        {
          protagMood: L("Перші зорі", "Starlit Return"),
          text: L(
            "Коли над монастирським гаєм сходить срібний серп місяця, я допомагаю їй підвестися, сам несу згорнутий рушник і термос, а вона йде поруч, огорнута моїм пальтом і тихим світлом.",
            "When a silver crescent moon rises over the monastery grove, I help her up, carry the folded *rushnyk* and tea glasses myself, and walk her home wrapped warmly inside my coat."
          )
        }
      ],
      next: "week_end_step"
    },

    date_darya_kalyna_sunset_b: {
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Тепла обіцянка", "Quiet Pact"),
          text: L(
            "Діставши флягу-термос, я розливаю останні бурштинові краплі медового чаю порівну в обидві склянки. «Домовимося так, Дар'є: цей камінь під калиною оголошується нашою екстериторіальною зоною — щонеділі ніяких звань, ременів і рапортів».",
            "Unstopping the flask, I divide the last amber drops of linden-honey tea evenly between our two glasses. \"Let us strike an official pact, Darya: this stone beneath the *kalyna* is hereby declared extraterritorial ground—every Sunday, zero ranks, belts, or reports.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Ясна згода", "Warm Promise"), emote: "🌸" } },
          speaker: "darya",
          text: L(
            "Дар'я тихо дзенькає своєю склянкою об мою, і в сутінках її усмішка світиться м'яко й довірливо. «Наказ прийнято без заперечень, Петре Миколайовичу — наступного разу я принесу до чаю свіжі пиріжки з брусницею».",
            "Darya clinks her glass softly against mine, her dimpled smile glowing warm and trusting through the gathering dusk. \"Order accepted without objection, Petro Mykolaiovych—and next Sunday I am bringing fresh lingonberry pastries for the tea.\""
          )
        },
        {
          protagMood: L("Спокійний вечір", "Lightened Heart"),
          text: L(
            "Навіть коли біля стежки вона знову застібає ремінь, її хода лишається напрочуд легкою, а на комірі біліє маленька пелюстка калини.",
            "Even after she buckles her belt again near the monastery lane, her stride stays remarkably light, a single white *kalyna* petal still resting on her collar."
          )
        }
      ],
      next: "week_end_step"
    },

    date_darya_kalyna_sunset_c: {
      bg: "kalyna_lake_sunset",
      music: "lullaby",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Злякана офіційність", "Abrupt Formality"),
          text: L(
            "Я незграбно напружую плече й кашляю, поглядаючи в бік монастирської стежки: «Сержанте Громова, краще все-таки підведіться й застебніть формений ремінь — якщо хтось із наряду побачить вас у такому вигляді біля консультанта, неприємностей не оберемося».",
            "Stiffening my shoulder awkwardly, I clear my throat with an anxious glance up the monastery trail: \"Sergeant Gromova, you really ought to sit up and buckle your belt—if a garrison patrol spots you leaning on a consultant, we'll both face trouble.\""
          )
        },
        {
          stage: { center: { char: "darya", mood: L("Крижане повернення в стрій", "Armored Shutdown"), emote: "❄️" } },
          speaker: "darya",
          text: L(
            "Дар'я миттєво відсахнулася, немов опечена, одним різким рухом скидає моє пальто зі своїх плечей і затягує важку пряжку ременя на останню дірку. «Слухаюсь, товаришу консультанте... вибачте, що на хвилину забула своє місце».",
            "Darya recoils instantly as if burned, slipping my coat from her shoulders in one brisk motion and cinching her heavy brass belt buckle tight. \"Understood, Comrade Consultant... forgive me for forgetting my post for a minute.\""
          )
        },
        {
          protagMood: L("Холодний берег", "Chilled Shore"),
          text: L(
            "Вона крокує попереду мене на статутній дистанції в три кроки, і сніжно-білий цвіт калини над озером раптом здається холодним, як пізній іній.",
            "She marches ahead of me up the slope at regulation three-pace escort distance, and behind us the snowy *kalyna* blossoms over the darkening lake suddenly look as cold as frost."
          )
        }
      ],
      next: "week_end_step"
    }
  });
})();
