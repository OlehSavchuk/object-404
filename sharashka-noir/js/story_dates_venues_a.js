// FULL LITERARY PARITY MODULE D1: 20 BESPOKE PERSONAL-STORY CITY & SHORE DATES
// Companions: Major Valeria, Dr. Sofiya, Sgt. Darya & Marta Lindemann × (dancefloor, photo_atelier, chess_park, shooting_gallery, kalyna_sunset)
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  function regVenueDate(d) {
    const id = `date_${d.char}_${d.venue}`;
    const isKalyna = d.venue === "kalyna_sunset";
    window.STORY_SCENES[id] = {
      chapter: () => L(d.chUk, d.chEn),
      bg: isKalyna ? "kalyna_lake_sunset" : d.venue,
      music: d.music,
      clearStage: true,
      lines: () => d.beats.map((b) => ({
        speaker: b.sp || undefined,
        protagMood: b.pm ? L(b.pm[0], b.pm[1]) : undefined,
        stage: b.mood ? { center: { char: d.char, mood: L(b.mood[0], b.mood[1]), emote: b.em || "✨" } } : undefined,
        text: L(b.uk, b.en)
      })),
      choicePrompt: () => L(d.promptUk, d.promptEn),
      choices: () => [
        {
          label: L(d.c1[0], d.c1[1]),
          tag: L(d.c1[2], d.c1[3]),
          effects: Object.assign({ affection: { [d.char]: 14 }, noRivalry: true }, d.e1 || {}),
          next: `${id}_warm`
        },
        {
          label: L(d.c2[0], d.c2[1]),
          tag: L(d.c2[2], d.c2[3]),
          effects: Object.assign({ affection: { [d.char]: 10 }, noRivalry: true }, d.e2 || {}),
          next: `${id}_warm`
        },
        {
          label: L(d.c3[0], d.c3[1]),
          tag: L("Болюча помилка (-10💗)", "Insensitive Misstep (-10💗)"),
          effects: { affection: { [d.char]: -10 }, resentment: { [d.char]: 1 }, noRivalry: true },
          next: `${id}_cold`
        }
      ]
    };
    window.STORY_SCENES[`${id}_warm`] = {
      bg: isKalyna ? "kalyna_lake_sunset" : d.venue,
      music: isKalyna ? "nich_misiachna" : "tender",
      lines: () => d.warm.map((b) => ({
        cg: isKalyna ? "cg_kalyna_sunset_date" : undefined,
        speaker: b.sp || undefined,
        stage: { center: { char: d.char, mood: L(b.mood[0], b.mood[1]), emote: "💗" } },
        text: L(b.uk, b.en)
      })),
      next: "week_end_step"
    };
    window.STORY_SCENES[`${id}_cold`] = {
      bg: isKalyna ? "kalyna_lake_sunset" : d.venue,
      music: "tension",
      lines: () => [{
        speaker: d.char,
        stage: { center: { char: d.char, mood: L("Крижана стіна", "Guarded Chill"), emote: "❄️" } },
        text: L(d.cold[0], d.cold[1])
      }],
      next: "week_end_step"
    };
  }

  // ===========================================================================
  // 1. MAJOR VALERIA VORONOVA × 5 CITY & SHORE VENUES (PERSONAL BACKSTORIES)
  // ===========================================================================
  [
    {
      char: "valeria", venue: "dancefloor", music: "tango",
      chUk: "ТАНЦПЛОЩАДКА • ВАЛЕРІЯ Й БАТЬКІВСЬКИЙ ВАЛЬС", chEn: "PARK DANCE PAVILION • VALERIA & HER FATHER'S WALTZ",
      beats: [
        { pm: ["Лицарське спостереження", "Chivalrous Eye"], uk: "На дерев'яній танцплощадці Зарічного-404 під гірляндами жовтих лампочок баяніст виводить старовинний вальс «На сопках Маньчжурії». Майор Валерія стоїть біля різьблених перил у своїй темній шинелі НКВС, вдаючи, ніби інспектує пожежний щит.", en: "Under strings of glowing park bulbs on Zarechny-404's wooden dance pavilion, an accordionist plays *On the Hills of Manchuria*. Major Valeria stands straight-backed in her dark NKVD greatcoat by the railing, pretending to inspect a fire bucket." },
        { sp: "valeria", mood: ["Суворе прикриття", "Strict Cover"], em: "📋", uk: "«Не дивіться так на мій носок чобота, Болбочан! Я не відбиваю такт — я перевіряю міцність дощок під час масових заходів!»", en: "\"Cease staring at my boot toe, Bolbochan! I am not keeping three-quarter time—I am testing floorboard load tolerance!\"" },
        { mood: ["Несподівана ніжність", "Sudden Softness"], em: "🕯️", uk: "Коли мелодія переходить у тихий мінорний приспів, її смарагдові очі раптом теплішають: «Цей вальс мій батько ставив на патефоні в нашій ленінградській вітальні у тридцять п'ятому. Мені було дванадцять — я ставала в шкарпетках просто на його начищені полковницькі чоботи, і він кружляв мене між кріслами... Після червня тридцять сьомого я більше жодного разу не виходила на паркет».", en: "As the accordion softens into the minor refrain, her vivid emerald-green eyes mist slightly: \"My father used to spin this record in our Leningrad parlor back in thirty-five. At twelve I stood in wool socks right atop his polished artillery boots while he waltzed me around the sofa... Since June thirty-seven, I haven't stepped onto a dancefloor once.\"" }
      ],
      promptUk: "Як запросити майора Воронову на її перший вальс за сім років?", promptEn: "How do you invite Major Voronova to her first waltz in seven years?",
      c1: ["💗 Подати руку в тіні старих лип на краю гірлянд, де ніхто не бачить: «Дозвольте повернути вам цей вальс, Валеріє».", "💗 Offer your hand in the quiet linden shadows beyond watching eyes: 'Allow me to give this waltz back to you, Valeria.'", "Валерія +14💗 | Підозра -4%", "Valeria +14💗 | Suspicion -4%"], e1: { suspicion: -4 },
      c2: ["🎩 Назвати танець «перевіркою радіуса розвороту офіцерського складу» і галантно повести її в повільному колі", "🎩 Declare it an 'official rotational-clearance audit' to save her pride and lead her gently onto the boards", "Валерія +11💗 | Честь +5", "Valeria +11💗 | Dignity +5"], e2: { dignity: 5 },
      c3: ["Хмикнути: «І правильно, офіцеру НКВС танцювати смішно».", "Shrug: 'Probably best—an NKVD Major dancing would look ridiculous.'"],
      warm: [
        { sp: "valeria", mood: ["Таємний вальс", "Melting in Three-Quarter Time"], uk: "У напівтемряві під липами її долоня в чорній рукавичці лягає мені на плече — спершу напружено, а за два такти дивовижно легко: «В-ви танцюєте майже так само рівно, як тато, Петре... Тільки не смійте зупинятися до останнього акорду».", en: "In the warm linden shadow her black-gloved hand settles on my shoulder—tense for two beats, then startlingly light: \"Y-You lead almost as steadily as Papa did, Petro... Don't you dare stop before the final chord.\"" }
      ],
      cold: ["Валерія різко випростовується й застібає шинель на всі ґудзики: «Саме так. Перевірку завершено. Повертаємося до зони».", "Valeria snaps bolt upright, buttoning her dark greatcoat to the throat: \"Quite so. Inspection concluded. Back to the perimeter.\""]
    },
    {
      char: "valeria", venue: "photo_atelier", music: "tender",
      chUk: "ФОТОАТЕЛЬЄ • ЗНІМОК, ЯКИЙ НЕ МОЖНА СПАЛИТИ", chEn: "VINTAGE PHOTO ATELIER • THE UNBURNED PORTRAIT",
      beats: [
        { pm: ["Делікатна увага", "Gentle Observation"], uk: "У затишному фотоательє Зарічного-404 перед намальованими кипарисами й фанерним морем старий майстер готує магнієвий спалах. Але перед об'єктивом Валерія раптом блідне й робить півкроку назад у тінь.", en: "Inside Zarechny-404's cozy photo atelier before a painted Crimea cypress canvas, the elderly photographer readies his magnesium flash tray. Suddenly Valeria pales, stepping half out of the lens frame." },
        { sp: "valeria", mood: ["Тінь тридцять сьомого", "Ghost of '37"], em: "🕯️", uk: "«Я не люблю фотокамер, Петре... Тієї ночі, коли забрали батька, мама сиділа біля грубки з ножицями до четвертої ранку — вирізала обличчя друзів із сімейних альбомів і палила картки, щоб слідчі не заарештували ще десятьох людей за одним спільним знімком».", en: "\"I despise cameras, Petro... The night they arrested Father, Mama sat beside the stove with sewing shears till four in the morning—cutting friends out of every family album and burning prints so investigators couldn't arrest ten more households off one group portrait.\"" },
        { sp: "valeria", mood: ["Смілива довіра", "Quiet Bravery"], em: "💗", uk: "Вона дивиться на мене своїми ясними смарагдовими очима й повільно знімає темний кашкет НКВС: «Але якби ми зробили одну маленьку картку — без негатива в архіві майстра, розміром під кришку мого кишенькового годинника... я б не спалила її ні за що на світі».", en: "Meeting my eyes with vivid emerald-green resolve, she slowly lifts off her dark peaked NKVD cap: \"Yet if the master prints a single miniature—destroying the glass negative on the spot, small enough to hide inside my pocket-watch lid... I would never burn it while I live.\"" }
      ],
      promptUk: "Як зберегти цей таємний портрет із Валерією?", promptEn: "How do you honor Valeria's secret keepsake photograph?",
      c1: ["📸 Викупити в майстра скляну пластинку-негатив при ній і стати поруч плечем до плеча під спалах магнію", "📸 Buy the glass negative plate directly off the master for her security & stand shoulder-to-shoulder for the flash", "Валерія +15💗 | Підозра -4%", "Valeria +15💗 | Suspicion -4%"], e1: { suspicion: -4 },
      c2: ["✨ Ледь помітно торкнутися її руки поза кадром у мить зйомки, щоб зловити її справжню лагідну усмішку", "✨ Brush her fingers gently out of frame right as the shutter clicks to capture her rare genuine smile", "Валерія +13💗", "Valeria +13💗"],
      c3: ["Пожартувати: «Чудовий компромат вийде для трибуналу!»", "Joke carelessly: 'Great kompromat for a future tribunal!'"],
      warm: [
        { sp: "valeria", mood: ["Скарб біля серця", "Hidden Treasure"], uk: "Отримавши крихітний сепієвий відбиток і уламки знищеного негатива, Валерія ховає наше фото під срібну кришку батьківського годинника біля серця: «Тепер у мене знову є сімейний альбом, Петре».", en: "Slipping the tiny sepia print inside the silver lid of her father's pocket watch over her heart, Valeria whispers: \"Now I have a family album again, Petro.\"" }
      ],
      cold: ["У смарагдових очах Валерії миттєво замерзає лід: «Невдалий жарт, Болбочан. Не знімайте, майстре — ми вже йдемо».", "Ice shutters Valeria's emerald eyes at once: \"Unfunny, Bolbochan. Cancel the plate, Master—we're leaving.\""]
    },
    {
      char: "valeria", venue: "chess_park", music: "lab",
      chUk: "ШАХОВА АЛЬТАНКА • ЗАЛІЗНИЙ ЗАХІСТ НІМЦОВИЧА", chEn: "PARK CHESS GAZEBO • VALERIA'S ARTILLERY DEFENSE",
      beats: [
        { pm: ["Стратегічний поєдинок", "Grandmaster Appraisal"], uk: "У парковій альтанці над дерев'яною шахівницею з годинником майор Валерія розігрує проти мене бездоганний захист Німцовича — кожен її пішак прикритий подвійним редутом, жодного ризикованого ходу.", en: "Inside the park gazebo over a wooden clock-chess board, Major Valeria plays an airtight Nimzo-Indian Defense—every pawn double-guarded, zero reckless lunges." },
        { sp: "valeria", mood: ["Зосереджений гамбіт", "Tactical Focus"], em: "♟️", uk: "«Не намагайтеся заманити мого слона жертвою коня, професоре. Тато вчив мене шахів на артилерійських картах: хто відкриває короля заради красивої комбінації — програє кампанію».", en: "\"Don't bait my bishop with that knight sacrifice, Professor. Father taught me chess on artillery range maps: whoever exposes the king for a pretty combination loses the campaign.\"" },
        { sp: "valeria", mood: ["Тихе зізнання", "Quiet Vulnerability"], em: "🕯️", uk: "Вона затримує палець над чорною турою й додає зовсім тихо: «Після сімнадцяти років я вивчила всі статути й параграфи напам'ять як шаховий захист, Петре. Думала, якщо не залишу жодної слабкої клітинки — мені ніколи не зроблять боляче. А ти проходиш крізь усі мої редути однією чашкою чаю».", en: "Her gloved finger pauses atop a black rook as her voice drops: \"At seventeen I memorized every statute book like a fortress opening, Petro—convinced that if I left zero weak squares, nobody could ever hurt me again. Yet you walk straight past my ramparts carrying one glass of tea.\"" }
      ],
      promptUk: "Який хід зробити на шахівниці й у розмові з Валерією?", promptEn: "What move do you play across the board with Valeria?",
      c1: ["♟️ Запропонувати благородну нічию на рівній позиції: «Між союзниками королів не беруть у полон, Валеріє».", "♟️ Offer an honorable draw from an equal position: 'True allies guard each other's kings, Valeria.'", "Валерія +14💗 | Честь +6", "Valeria +14💗 | Dignity +6"], e1: { dignity: 6 },
      c2: ["✨ Відкрити їй витончений київський контргамбіт Кравчука й розібрати партію разом за гарячим чаєм", "✨ Share a brilliant Kyiv counter-gambit & analyze the variation side-by-side over steaming thermos tea", "Валерія +12💗 | Бімба +4%", "Valeria +12💗 | Bimba +4%"], e2: { bimba: 4 },
      c3: ["Зверхньо поставити дитячу пастку й голосно похвалитися перемогою перед пенсіонерами.", "Spring a cheap blitz trick and gloat loudly in front of the park elders."],
      warm: [
        { sp: "valeria", mood: ["Тепла посмішка", "Disarmed Smile"], uk: "Валерія складає фігури в дерев'яну скриньку, торкаючись моїх пальців: «Нічия прийнята, докторе Болбочан. Наступної неділі реванш — білими граю я».", en: "Packing the carved pieces away, Valeria's fingers linger warmly against mine: \"Draw accepted, Dr. Bolbochan. Rematch next Sunday—and I take White.\"" }
      ],
      cold: ["Валерія мовчки укладає короля на дошку: «Вітаю з перемогою, професоре. На цьому недільну прогулянку вичерпано».", "Valeria lays her king flat in silence: \"Congratulations on your point, Professor. Our Sunday pass is over.\""]
    },
    {
      char: "valeria", venue: "shooting_gallery", music: "comedy",
      chUk: "МІСЬКИЙ ТИР • ДЕСЯТЬ ІЗ ДЕСЯТИ ТА ПОРЦЕЛЯНОВЕ КОШЕНЯ", chEn: "SHOOTING GALLERY • TEN FOR TEN & THE PORCELAIN KITTEN",
      beats: [
        { pm: ["Незворушний захват", "Amused Awe"], uk: "Біля дерев'яного прилавка міського тиру майор Валерія критично мружиться на кривий приціл пневматичної гвинтівки — а її смарагдові очі потай косяться на верхню полицю призів, де сидить маленьке біле порцелянове кошеня з бантом.", en: "At Zarechny-404's shooting booth, Major Valeria squints critically at a bent air-rifle sight—while her emerald-green eyes dart secretly toward the top prize shelf where a tiny white porcelain kitten sits tied with a ribbon." },
        { sp: "valeria", mood: ["Снайперська гідність!", "Marksman Pride!"], em: "🎯", uk: "«Мушка збита на два міліметри вправо! Дайте сюди!» — За дванадцять секунд, навіть не розстібаючи чорної шинелі, Валерія з хірургічною холоднокровністю вкладає десять кульок точно в десять рухомих мішеней під роззявлений рот тирника!", en: "\"Front sight's off two millimeters right! Hand me ten pellets!\" Without even unbuttoning her dark NKVD greatcoat, Valeria drills ten moving tin targets dead-center in twelve flat seconds while the booth attendant's jaw hits the counter!" },
        { sp: "valeria", mood: ["Пунцовий рум'янець!", "Scarlet Cover-Up!"], em: "😳", uk: "Коли ж розгублений тирник простягає їй біле порцелянове кошеня, Валерія шаріється до самого козирка кашкета: «Ц-це не мені! Це... наочний макет для кота Шредінгера! І взагалі, Болбочан, візьміть мені склянку грушевої газировки з подвійним сиропом!»", en: "Handed the tiny porcelain kitten, however, the formidable Major turns crimson to her cap visor: \"Th-This isn't for me! It's... a calibration decoy for Comrade Schrödinger! Stop smirking and fetch two pear *gazirovkas* with double syrup, Bolbochan!\"" }
      ],
      promptUk: "Як розділити тріумф снайперки Валерії біля автомата з газировкою?", promptEn: "How do you celebrate Major Voronova's marksman triumph?",
      c1: ["🎯 Виграти своїми пострілами друге руде кошеня їй до пари й підняти тост грушевою газировкою за її влучність!", "🎯 Win the matching orange tabby figurine yourself so her kitten isn't lonely & toast her aim with fizzy pear soda!", "Валерія +14💗", "Valeria +14💗"],
      c2: ["🥤 Галантно сховати порцеляновий приз у її кишеню, «щоб патруль не бачив сентиментів майора», і пригостити сиропом", "🥤 Discreetly slip the porcelain kitten into her coat pocket 'to protect State Security gravitas' over sweet pear soda", "Валерія +12💗 | Підозра -4%", "Valeria +12💗 | Suspicion -4%"], e2: { suspicion: -4 },
      c3: ["Голосно крикнути на весь парк: «Дивіться, начальник НКВС грається ляльками!»", "Announce loudly across the plaza: 'Look everyone, the NKVD Chief plays with porcelain kittens!'"],
      warm: [
        { sp: "valeria", mood: ["Щасливі бульбашки", "Fizzy Happiness"], uk: "Смішні бульбашки грушевого сиропу лоскочуть їй ніс, а два порцелянові кошенята затишно дзеленчать у її кишені: «В-ви нестерпний джентльмен, Петре... Дякую за рудого».", en: "Pear-soda bubbles tickle her nose while the pair of porcelain kittens clink safely inside her greatcoat pocket: \"Y-You are an insufferable gentleman, Petro... Thank you for the orange one.\"" }
      ],
      cold: ["Обличчя Валерії кам'яніє; вона залишає фігурку на прилавку й мовчки розвертається до виходу.", "Valeria's face turns to stone; setting the figurine flat on the counter, she pivots toward the gate without a word."]
    },
    {
      char: "valeria", venue: "kalyna_sunset", music: "nich_misiachna",
      chUk: "КАЛИНОВИЙ БЕРЕГ • САД ПІД ЧЕРНІГОВОМ БЕЗ ПОГОНІВ", chEn: "KALYNA SHORE • THE CHERNIHIV ORCHARD BEYOND UNIFORMS",
      beats: [
        { pm: ["Весняна тиша", "Golden Dusk"], uk: "Під сніжно-білими суцвіттями української калини над дзеркальним призахідним озером Валерія вперше за день знімає темний кашкет НКВС і кладе його на коліна, підставляючи обличчя теплому рожево-золотому світлу.", en: "Beneath arching snowy-white Ukrainian *kalyna* blossoms overhanging the mirror-still sunset lake, Valeria lifts off her dark peaked NKVD cap at last, letting warm rose-gold light touch her silver-blonde braids." },
        { sp: "valeria", mood: ["Далеке дитинство", "Childhood Memory"], em: "🌸", uk: "«Мало хто тут знає, Петре... але моя бабуся по мамі була з-під Чернігова. Щоліта до моїх десяти років ми їздили в її білу хату над Десною, і просто під вікном ріс точно такий кущ калини — навесні весь у білому мереживі, як наречена».", en: "\"Hardly anyone in my personnel file knows this, Petro... my maternal grandmother came from a village near Chernihiv. Every summer till I turned ten we stayed in her whitewashed cottage above the Desna River, where a *kalyna* bush just like this leaned in her window—dressed in white spring lace.\"" },
        { sp: "valeria", mood: ["Беззахисна щирість", "Unarmored Heart"], em: "💗", uk: "Біла пелюстка падає на її темний рукав, і Валерія не струшує її: «Багато років я переконувала себе, що тієї дівчинки над Десною більше не існує — лишився тільки майор Воронова. А коли сиджу тут із тобою над золотою водою... вона знову дихає».", en: "A single white petal lands on her dark charcoal sleeve, and she leaves it resting there: \"For years I convinced myself that little girl by the Desna was gone forever—that only Major Voronova remained. Sitting beside you over golden water tonight... she breathes again.\"" }
      ],
      promptUk: "Як розділити з Валерією цей весняний захід сонця під калиною?", promptEn: "How do you share this sunset beneath the kalyna with Valeria?",
      c1: ["💗 Лагідно накрити її долоню своєю на вишитому рушнику: «Я берегтиму і ту дівчинку над Десною, і тебе, Валеріє».", "💗 Cover her hand gently atop the embroidered rushnyk: 'I will cherish both that girl by the Desna and the woman beside me, Valeria.'", "Валерія +15💗 | Підозра -4%", "Valeria +15💗 | Suspicion -4%"], e1: { suspicion: -4 },
      c2: ["🌸 Покласти білу гілочку цвіту калини на її темний кашкет і мовчки розділити гарячий чай під спів води", "🌸 Rest a snowy sprig of kalyna blossom across her dark cap visor & share steaming tea as sunset melts across the lake", "Валерія +12💗 | Честь +6", "Valeria +12💗 | Dignity +6"], e2: { dignity: 6 },
      c3: ["Холодно нагадати, що куратору НКВС не личить сумувати за селом.", "Coldly remark that an NKVD security chief has no business waxing nostalgic."],
      warm: [
        { sp: "valeria", mood: ["Золотий спокій", "Sunset Serenity"], uk: "Схиливши голову мені на плече під білим шатром калини, Валерія тихо шепоче: «Колись ми поїдемо до Десни й Дніпра без жодних конвоїв, Петре. Обіцяй мені».", en: "Resting her temple softly against my shoulder under the white *kalyna* canopy, Valeria whispers: \"Someday we'll see the Desna and the Dnipro without a single uniform between us, Petro. Promise me.\"" }
      ],
      cold: ["Валерія мовчки струшує білу пелюстку з рукава й одягає кашкет: «Ви маєте рацію. Час повертатися».", "Silently brushing the white petal off her cuff, Valeria pulls her cap visor low: \"You're right. Time to return.\""]
    },

    // =========================================================================
    // 2. DR. SOFIYA VYSHNEVSKA × 5 CITY & SHORE VENUES (PERSONAL BACKSTORIES)
    // =========================================================================
    {
      char: "sofiya", venue: "dancefloor", music: "jazz",
      chUk: "ТАНЦПЛОЩАДКА • СОФІЯ Й ОСТАННІЙ БАЛ У ХАРКОВІ", chEn: "PARK DANCE PAVILION • SOFIYA'S KHARKIV GRADUATION WALTZ",
      beats: [
        { pm: ["Лагідна галантність", "Gentle Grace"], uk: "Під теплими лампочками паркової танцплощадки Софія стоїть, поправляючи круглі окуляри й бордову стрічку в каштановій косі, і з тихою усмішкою слухає довоєнний фокстрот.", en: "Beneath the swaying amber bulbs of the park pavilion, Sofiya adjusts her round wire-rimmed glasses and burgundy hair ribbon, listening to a pre-war foxtrot with a wistful smile." },
        { sp: "sofiya", mood: ["Світлий спогад", "Kharkiv Memory"], em: "🎶", uk: "«Востаннє я танцювала під відкритим небом у червні тридцять восьмого, Петрику — на нашому випускному вечорі хімічного факультету в Харківському університеті. Тоді цвіли липи в саду Шевченка, і ми всі вірили, що попереду ціле життя чистих відкриттів...»", en: "\"The last night I danced outdoors was June thirty-eight, Petro—our chemistry faculty graduation ball at Kharkiv University. Linden blossoms perfumed Shevchenko Garden, and we all believed a lifetime of peaceful discovery waited ahead...\"" },
        { sp: "sofiya", mood: ["Тиха мужність", "Serene Resilience"], em: "💗", uk: "«За чотири місяці половину нашої кафедри заарештували. У пересильному вагоні на схід я подумки наспівувала саме цей вальс, щоб не забути, хто я є. Чи не запросиш хімікиню на один повільний тур, Петре?»", en: "\"Four months later half our department was arrested. Inside the eastbound prison boxcar I hummed this exact waltz silently to remember who I was. Would you ask a Kharkiv chemist for one slow turn, Petro?\"" }
      ],
      promptUk: "Як повести Софію у вальсі під парковими липами?", promptEn: "How do you lead Sofiya across the lantern-lit pavilion?",
      c1: ["💗 Ніжно взяти її за руку й закружляти в повільному вальсі: «Цей вечір належить тільки тобі й тим харківським липам, Софіє».", "💗 Draw her gently into a slow waltz: 'Tonight belongs purely to you and those Kharkiv lindens, Sofiya.'", "Софія +14💗", "Sofiya +14💗"],
      c2: ["🌸 Наспівати їй на вухо старовинний український романс у такт баяна, зігріваючи її долоню", "🌸 Hum an old Ukrainian salon romance softly beside her ear in three-quarter time", "Софія +12💗 | Самвидав +1", "Софія +12💗 | Samizdat +1"], e2: { samizdat: 1 },
      c3: ["Відмовитися: «Я не танцюю під вуличний баян, Софіє».", "Decline stiffly: 'I don't dance to provincial park accordions, Sofiya.'"],
      warm: [
        { sp: "sofiya", mood: ["Тихе блаженство", "Waltzing Grace"], uk: "Легка, мов весняний вітер, Софія притуляється щокою до мого лацкана: «Тепер цей вальс більше не пахне пересильним вагоном, Петрику. Тепер він пахне тобою й надією».", en: "Light as linden blossom in my arms, Sofiya rests her cheek against my lapel: \"Now this waltz no longer belongs to that prison train, Petro. Tonight you gave it back to hope.\"" }
      ],
      cold: ["Софія лагідно, але сумно ховає руки в кишені пальта: «Звісно, Петре. Тоді просто подихаємо повітрям».", "Sofiya tucks her hands quietly back into her coat pockets: \"Of course, Petro. We can simply stand by the trees.\""]
    },
    {
      char: "sofiya", venue: "photo_atelier", music: "tender",
      chUk: "ФОТОАТЕЛЬЄ • ВТРАЧЕНИЙ ГЕРБАРІЙ І СРІБНИЙ ВІДБИТОК", chEn: "VINTAGE PHOTO ATELIER • THE LOST HERBARIUM & SILVER PRINT",
      beats: [
        { pm: ["Захоплення майстра", "Quiet Reverence"], uk: "У фотоательє запах гіпосульфіту й проявника миттєво викликає в Софії професійну посмішку хімікині — вона навіть підказує старому фотографу, як освітлити розчин срібла!", en: "Inside the photo studio, the scent of sodium thiosulfate fixer brings an instant chemist's smile to Sofiya's lips—she even advises the grateful old master on purifying his silver bath!" },
        { sp: "sofiya", mood: ["Спогад про гербарій", "Botanical Memory"], em: "🌿", uk: "«Коли під час арешту забрали мої речі, Петре, мені найбільше боліло не за сукні, а за три томи гербарію — триста польових квітів Слобожанщини й Полтавщини, які я збирала з дитинства з бабусею. Слідчий спалив їх як \"підозрілий шифр\"».", en: "\"When officers inventoried my room at my arrest, Petro, I didn't mourn dresses—I mourned three pressed herbarium albums holding three hundred wildflowers of Poltava and Kharkiv gathered since childhood. The investigator burned them as 'suspected botanical ciphers.'\"" },
        { sp: "sofiya", mood: ["Лагідне прохання", "Shy Request"], em: "📸", uk: "Вона дістає з кишені засушену гілочку оранжерейного жасмину й стає поруч зі мною перед мальованим полотном: «Сфотографуймося разом із цією квіткою, Петрику — щоб залишився доказ, що ми цвіли навіть за колючим дротом».", en: "Drawing a single pressed greenhouse jasmine sprig from her pocket, she steps beside me before the painted backdrop: \"Let's take one silver portrait holding this blossom together, Petro—proof we kept blooming even behind barbed wire.\"" }
      ],
      promptUk: "Як позувати для пам'ятної світлини з Софією?", promptEn: "How do you pose beside Sofiya for the silver-gelatin portrait?",
      c1: ["📸 Обійняти її за плечі, тримаючи гілочку жасмину разом біля серця, і замовити два відбитки — для неї й для себе", "📸 Put your arm warmly around her shoulder holding the jasmine sprig together & order twin prints for both your pockets", "Софія +14💗", "Sofiya +14💗"],
      c2: ["🌿 Пообіцяти їй після війни зібрати новий гербарій від Карпат до Полтави удвох", "🌿 Promise her that after the war you will gather a brand-new wildflower herbarium together from the Carpathians to Poltava", "Софія +13💗 | Честь +5", "Sofiya +13💗 | Dignity +5"], e2: { dignity: 5 },
      c3: ["Сказати, що носити квіти на фотографії — зайва сентиментальність.", "Dismiss the flower sprig as needless sentimentality."],
      warm: [
        { sp: "sofiya", mood: ["Теплий рум'янець", "Cherished Keepsake"], uk: "Коли на вологому папері проступають наші усміхнені обличчя в проявнику, Софія шепоче: «Дивися — срібло зберегло світло. Цю картку я носитиму біля самого серця».", en: "Watching our smiling faces emerge inside the developer tray, Sofiya whispers: \"Look—the silver captured the light. I'll carry this print right over my heart.\"" }
      ],
      cold: ["Софія тихо ховає тендітну квітку назад у записник: «Можливо, ти маєш рацію. Зніміть без нічого».", "Sofiya slips the fragile jasmine quietly back inside her notebook: \"Perhaps you're right. Take a plain frame.\""]
    },
    {
      char: "sofiya", venue: "chess_park", music: "jazz",
      chUk: "ШАХОВА АЛЬТАНКА • ТЕОРІЯ ЙМОВІРНОСТЕЙ І ЛИПОВИЙ ЧАЙ", chEn: "PARK CHESS GAZEBO • BAYESIAN DOMINOES & LINDEN TEA",
      beats: [
        { pm: ["Захоплений глядач", "Delighted Witness"], uk: "У парковій альтанці двоє сивих майстрів цеху поблажливо запросили тендітну Софію зіграти партію в «козла» на кістяному доміно — і за п'ятнадцять хвилин сидять ошелешені після третьої підряд математичної «риби»!", en: "Under the wooden gazebo roof, two grizzled shop foremen patronizingly invited gentle bespectacled Sofiya into a round of bone dominoes—only to sit stunned fifteen minutes later after her third consecutive mathematical *Ryba* lock!" },
        { sp: "sofiya", mood: ["Лагідна переможниця", "Serene Tactician"], em: "♟️", uk: "«Прошу гарячого липового чаю з мого термоса, шановні! — лагідно усміхається Софія, розливаючи духмяний напій переможеним. — Мій дядько-ботанік у Полтаві грав зі мною на веранді щовечора й казав, що доміно — це звичайна комбінаторика двадцяти восьми кісточок!»", en: "\"Allow me to pour hot linden-blossom tea for everyone!\" Sofiya beams kindly at the dumbfounded veterans. \"My botanist uncle in Poltava played me on our veranda every summer dusk—he taught me dominoes is simply gentle combinatorics across twenty-eight tiles!\"" },
        { sp: "sofiya", mood: ["Тиха довіра", "Intimate Quiet"], em: "💗", uk: "Коли дідусі з повагою кланяються й залишають столик нам, Софія пересаджується ближче до мене: «Знаєш, Петре, у шарашці всі звикли, що я тиха й поступлива. Тільки поруч із тобою мені не треба ховати свій гострий розум».", en: "Once the elders tip their caps in awe and leave us the corner bench, Sofiya slides closer: \"Inside the camp people assume gentle manners mean a timid mind, Petro. Beside you, I never have to dim my intellect to be cared for.\"" }
      ],
      promptUk: "Як продовжити затишну партію в альтанці з Софією?", promptEn: "How do you share the gazebo table with Sofiya?",
      c1: ["♟️ Зіграти з нею партію в шахи на рівних, захоплюючись кожною її комбінацією за липовим чаєм", "♟️ Play a full chess match against her at full strength, savoring her brilliant quiet combinations over linden tea", "Софія +14💗 | Бімба +4%", "Sofiya +14💗 | Bimba +4%"], e1: { bimba: 4 },
      c2: ["☕ Попросити її розповісти більше про літні вечори на полтавській веранді її дядька", "☕ Warm her hands around the thermos cup & ask all about those Poltava summer veranda evenings", "Софія +12💗 | Честь +5", "Sofiya +12💗 | Dignity +5"], e2: { dignity: 5 },
      c3: ["Піддатися їй навмисне й поблажливо похвалити «як для жінки».", "Throw a move deliberately and praise her condescendingly."],
      warm: [
        { sp: "sofiya", mood: ["Іскра за окулярами", "Sparkling Eyes"], uk: "Очі Софії за круглими окулярами сяють живим азартом, коли її кінь оголошує вилку моєму королю й турі: «Шах і вилка, пане професоре! З тобою грати — чисте щастя!»", en: "Behind her round glasses Sofiya's amber eyes sparkle as her knight forks my king and rook: \"Check and fork, Professor! Playing an equal mind is pure joy!\"" }
      ],
      cold: ["Софія одразу помічає навмисну піддачу й сумно складає фігури: «Не треба піддаватися мені, Петре. Це ображає більше за програш».", "Spotting the thrown move instantly, Sofiya resets the pieces quietly: \"Please don't patronize me, Petro. That stings worse than losing.\""]
    },
    {
      char: "sofiya", venue: "shooting_gallery", music: "comedy",
      chUk: "МІСЬКИЙ ТИР • ЛАБОРАТОРНИЙ ПРИЦІЛ І СКЛЯНА ПТАШКА", chEn: "SHOOTING GALLERY • PIPETTE PRECISION & THE GLASS SONGBIRD",
      beats: [
        { pm: ["Приємний сюрприз", "Delighted Surprise"], uk: "У тирі буфетник із усмішкою подає лагідній Софії пневматичну гвинтівку, очікуючи, що окулярниця навіть не влучить у щит. Але Софія поправляє скельця, затримує подих точно як під час титрування бюреткою — *клац!* — і збиває найменший підвісний дзвіночок!", en: "At the shooting gallery the attendant hands mild-mannered Sofiya an air rifle expecting her to miss the backstop entirely. Instead she adjusts her spectacles, steadies her breath exactly as if titrating an analytical burette—*plink!*—and rings the tiniest hanging brass bell dead center!" },
        { sp: "sofiya", mood: ["Скромний рум'янець!", "Modest Blush!"], em: "🎯", uk: "«Ой, влучила! — радісно сплескує долонями Софія, отримуючи приз — маленьку видувну скляну синичку на прищіпці. — У хімії, Петрику, якщо рука тремтить хоч на пів міліметра біля піпетки з ізотопом — пиши пропало!»", en: "\"Oh, it rang!\" Sofiya claps in delight as she receives a tiny blown-glass chickadee ornament. \"After ten thousand micro-pipette titrations in isotope glass, Petro, keeping a barrel steady for two seconds feels positively relaxing!\"" },
        { sp: "sofiya", mood: ["Ніжний спогад", "Childhood Ornament"], em: "✨", uk: "За склянкою шипучої грушевої газировки вона бережно гладить скляні крильця пташки: «Точно така скляна синичка висіла на нашій ялинці в дитинстві... Повісимо її в нашій оранжереї між лимонами?»", en: "Over fizzy pear *gazirovka* soda she cradles the tiny glass wings: \"A spun-glass songbird just like this hung on our Christmas tree when I was small... Shall we clip her among our greenhouse lemon leaves?\"" }
      ],
      promptUk: "Як розділити радість виграшу з Софією?", promptEn: "How do you celebrate Sofiya's sharpshooting prize?",
      c1: ["🐦 Виграти для неї другу скляну пташку, щоб її синичка в оранжереї мала пару, і цокнутися газировкою!", "🐦 Win a second spun-glass songbird so hers has a mate in the greenhouse & clink pear soda glasses!", "Софія +14💗", "Sofiya +14💗"],
      c2: ["🥤 Пригостити її подвійним сиропом і похвалити її тверду руку справжньої дослідниці", "🥤 Treat her to double-syrup pear soda & toast the steadiest hands in all of chemistry", "Софія +11💗 | Бімба +3%", "Sofiya +11💗 | Bimba +3%"], e2: { bimba: 3 },
      c3: ["Знизуючи плечима, сказати, що дешеве скло зараз розіб'ється в кишені.", "Shrug that cheap carnival glass will just break in her pocket."],
      warm: [
        { sp: "sofiya", mood: ["Дві пташки щастя", "Two Glass Birds"], uk: "Загортаючи двох скляних пташок у м'яку хустинку, Софія світиться таким теплом, що в павільйоні світлішає: «Дві пташки на одній гілці, Петрику. Так значно правильніше».", en: "Wrapping both tiny glass songbirds together inside her handkerchief, Sofiya glows: \"Two birds on one branch, Petro. That feels infinitely right.\"" }
      ],
      cold: ["Софія обережно ховає синичку сама, тихо посмутнівши: «Я донесу обережно, не хвилюйся».", "Sofiya wraps the tiny bird alone, smile dimming: \"I'll carry it carefully myself, don't worry.\""]
    },
    {
      char: "sofiya", venue: "kalyna_sunset", music: "nich_misiachna",
      chUk: "КАЛИНОВИЙ БЕРЕГ • ТАЄМНИЦЯ ПОЛТАВСЬКОГО ПАГОНА", chEn: "KALYNA SHORE • SECRET OF THE POLTAVA CUTTING",
      beats: [
        { pm: ["Вечірнє благоговіння", "Sunset Stillness"], uk: "На березі тихого озера під розлогим білим цвітом калини Софія торкається пальцями молодої кори дерева, яке ми разом рятували від морозів, а золоте сонце повільно сідає у воду за куполами монастиря.", en: "Beside the mirror lake beneath sweeping snowy-white *kalyna* blossoms, Sofiya traces the smooth bark of the bush we sheltered together while molten gold sunset pours behind the monastery domes." },
        { sp: "sofiya", mood: ["Сповідь біля води", "Secret Revealed"], em: "🌸", uk: "«Я ніколи не розповідала тобі, як цей пагінець потрапив на Урал, Петре. Восени сорок першого, коли наш тюремний ешелон три години стояв на розбитій станції під Полтавою, крізь щілину теплушки я побачила обгорілий привокзальний садок — і один живий кущ калини біля колії».", en: "\"I never told you how this cutting reached the Urals, Petro. In autumn forty-one, when our prison evacuation train stalled three hours outside bombed Poltava, through a boxcar slat I saw one living *kalyna* bush standing beside a burned station garden.\"" },
        { sp: "sofiya", mood: ["Сльози й світло", "Luminous Devotion"], em: "💗", uk: "«Літній конвоїр з-під Кременчука відвернувся й поклав зламану гілочку просто на сходинку нашого вагона. Я розпорола підкладку свого пальта, обгорнула корінець мокрою ганчіркою від пайкової води й гріла його на грудях вісімнадцять діб дороги. А зацвіла вона лише тоді, коли ми посадили її вдвох із тобою».", en: "\"An old Kremenchuk guard looked the other way and laid a broken shoot on our boxcar step. I unstitched my coat hem, wrapped the stem in damp rag from my water ration, and kept it warm against my ribs for eighteen days straight. Yet it never bloomed until you and I planted it here together.\"" }
      ],
      promptUk: "Як розділити з Софією цей священний вечір під її калиною?", promptEn: "How do you answer Sofiya beneath the kalyna she carried across exile?",
      c1: ["💗 Пригорнути її до серця під білим цвітом: «Ти пронесла живу Україну крізь ніч на власних грудях, Софіє. І ми повернемося додому разом».", "💗 Hold her close beneath the white blossoms: 'You carried living Ukraine across the dark against your own heart, Sofiya—and we will walk home together.'", "Софія +15💗 | Честь +8", "Sofiya +15💗 | Dignity +8"], e1: { dignity: 8 },
      c2: ["🌸 Заправити біле суцвіття калини за її каштанову косу й налити гарячий чай на вишитому рушнику", "🌸 Tuck a snowy kalyna cluster beside her ribbon & pour steaming tea across the embroidered rushnyk", "Софія +13💗 | Підозра -4%", "Sofiya +13💗 | Suspicion -4%"], e2: { suspicion: -4 },
      c3: ["Байдуже зауважити, що калина росте і в сибірських лісах, нічого особливого.", "Remark flatly that viburnum weeds grow in Siberia too, so it's nothing special."],
      warm: [
        { sp: "sofiya", mood: ["Неземна ніжність", "Radiant Peace"], uk: "Золотий захід тремтить у її очах за скельцями окулярів, коли білі пелюстки сідають нам на плечі: «Поки ми разом біля цієї води, Петрику — жодна зима не владна над нашим садом».", en: "Golden sunset shimmers behind her lenses as white petals drift across our shoulders: \"So long as you sit beside me by this water, Petro, no winter on earth has power over our garden.\"" }
      ],
      cold: ["Софія тихо відпускає гілку, немов у неї забрали частинку тепла: «Для ботаніки — так. Для серця — це був увесь мій дім».", "Sofiya releases the bough quietly as if chilled: \"To taxonomy, yes. To my heart, that cutting was all of home.\""]
    }
  ].forEach(regVenueDate);
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  function regVenueDate(d) {
    const id = `date_${d.char}_${d.venue}`;
    const isKalyna = d.venue === "kalyna_sunset";
    window.STORY_SCENES[id] = {
      chapter: () => L(d.chUk, d.chEn),
      bg: isKalyna ? "kalyna_lake_sunset" : d.venue,
      music: d.music,
      clearStage: true,
      lines: () => d.beats.map((b) => ({
        speaker: b.sp || undefined,
        protagMood: b.pm ? L(b.pm[0], b.pm[1]) : undefined,
        stage: b.mood ? { center: { char: d.char, mood: L(b.mood[0], b.mood[1]), emote: b.em || "✨" } } : undefined,
        text: L(b.uk, b.en)
      })),
      choicePrompt: () => L(d.promptUk, d.promptEn),
      choices: () => [
        {
          label: L(d.c1[0], d.c1[1]),
          tag: L(d.c1[2], d.c1[3]),
          effects: Object.assign({ affection: { [d.char]: 14 }, noRivalry: true }, d.e1 || {}),
          next: `${id}_warm`
        },
        {
          label: L(d.c2[0], d.c2[1]),
          tag: L(d.c2[2], d.c2[3]),
          effects: Object.assign({ affection: { [d.char]: 10 }, noRivalry: true }, d.e2 || {}),
          next: `${id}_warm`
        },
        {
          label: L(d.c3[0], d.c3[1]),
          tag: L("Болюча помилка (-10💗)", "Insensitive Misstep (-10💗)"),
          effects: { affection: { [d.char]: -10 }, resentment: { [d.char]: 1 }, noRivalry: true },
          next: `${id}_cold`
        }
      ]
    };
    window.STORY_SCENES[`${id}_warm`] = {
      bg: isKalyna ? "kalyna_lake_sunset" : d.venue,
      music: isKalyna ? "nich_misiachna" : "tender",
      lines: () => d.warm.map((b) => ({
        cg: isKalyna ? "cg_kalyna_sunset_date" : undefined,
        speaker: b.sp || undefined,
        stage: { center: { char: d.char, mood: L(b.mood[0], b.mood[1]), emote: "💗" } },
        text: L(b.uk, b.en)
      })),
      next: "week_end_step"
    };
    window.STORY_SCENES[`${id}_cold`] = {
      bg: isKalyna ? "kalyna_lake_sunset" : d.venue,
      music: "tension",
      lines: () => [{
        speaker: d.char,
        stage: { center: { char: d.char, mood: L("Крижана стіна", "Guarded Chill"), emote: "❄️" } },
        text: L(d.cold[0], d.cold[1])
      }],
      next: "week_end_step"
    };
  }

  // ===========================================================================
  // 3. SGT. DARYA GROMOVA × 5 CITY & SHORE VENUES (PERSONAL BACKSTORIES)
  // ===========================================================================
  [
    {
      char: "darya", venue: "dancefloor", music: "jazz",
      chUk: "ТАНЦПЛОЩАДКА • ДАР'Я Й ПЕРШИЙ ПОВІЛЬНИЙ ТАНЕЦЬ", chEn: "PARK DANCE PAVILION • DARYA'S FIRST SLOW WALTZ",
      beats: [
        { pm: ["Усміхнений кавалер", "Gallant Partner"], uk: "На парковій танцплощадці сержант Дар'я спершу з азартом вибиває закаблуками швидку польку так дзвінко, що всі солдати в колі аплодують! Та коли баяніст переходить на ніжний повільний вальс, вона раптом ніяково відходить до перил.", en: "Out on the wooden park pavilion Sgt. Darya tears through a fast polka with such infectious energy half the garrison claps time! The moment the accordionist shifts into a slow romantic waltz, however, she retreats awkwardly toward the railing." },
        { sp: "darya", mood: ["Несподівана сором'язливість", "Rare Bashfulness"], em: "😳", uk: "«Та ну ці повільні танці, професоре... У нашому селищі хлопці завжди запрошували маленьких тендітних дівчат. А до мене підходили тільки поборотися на руках, бо боялися, що я їм ноги відтопчу...»", en: "\"Bah, slow waltzes aren't for me, Professor... Back in my settlement boys always asked tiny delicate girls to dance. Guys only ever challenged me to arm-wrestling—afraid I'd crush their boots...\"" }
      ],
      promptUk: "Як відповісти сержанту Громовій під вогниками танцплощадки?", promptEn: "How do you answer Darya beneath the swaying fairy bulbs?",
      c1: ["💗 Урочисто вклонитися й подати їй руку: «Тоді сільські хлопці були сліпими дурнями, Дашо. Подаруй цей вальс мені».", "💗 Bow like a Kyiv salon gentleman & offer your hand: 'Then every boy in your village was blind, Dasha. Grant me this waltz.'", "Дар'я +15💗", "Darya +15💗"],
      c2: ["🪩 Запросити її в центр під самі гірлянди й повести так легко й впевнено, щоб вона відчула себе королевою вечора", "🪩 Sweep her smoothly under the brightest bulbs, leading lightly so she feels effortless and graceful", "Дар'я +12💗 | Честь +5", "Darya +12💗 | Dignity +5"], e2: { dignity: 5 },
      c3: ["Погодитися: «Справді, повільні танці — то не для солдатів».", "Agree carelessly: 'True, slow waltzes aren't really built for sergeants.'"],
      warm: [
        { sp: "darya", mood: ["Щасливий рум'янець", "Glowing Blush"], uk: "Обличчя непереможної Дар'ї заливає гарячий дівочий рум'янець, коли вона кладе теплу долоню мені на плече й кружляє напрочуд легко: «Ти диви, Петре... жодного чобота не відтоптала! І серце аж співає!»", en: "Unstoppable Darya blushes crimson from collar to brow as she glides surprisingly light in my lead: \"Look at that, Petro... didn't step on a single boot! And my heart's flying!\"" }
      ],
      cold: ["Дар'я ховає очі й силувано посміхається: «Ага. Я ж казала. Піду куплю насіння».", "Darya looks away with a tight, forced shrug: \"Yeah. Figured as much. Gonna go buy sunflower seeds.\""]
    },
    {
      char: "darya", venue: "photo_atelier", music: "comedy",
      chUk: "ФОТОАТЕЛЬЄ • КАРТКА ДЛЯ МАМИ НА ХУТІР", chEn: "VINTAGE PHOTO ATELIER • A POSTCARD FOR MAMA",
      beats: [
        { pm: ["Тепла симпатія", "Fond Smile"], uk: "У фотоательє Дар'я знімає ремінь, пригладжує неслухняний рудий чуб водою з долоні й сідає на різьблений стілець перед намальованими пальмами так напружено, ніби ковтала аршин!", en: "Inside the photo atelier Darya unbuckles her cross-belt, smooths her spiky copper-red hair with damp palms, and sits rigidly upright before the painted palms as if facing a firing squad!" },
        { sp: "darya", mood: ["Кумедна серйозність", "Trying to Look 'Ladylike'"], em: "📸", uk: "«Ти тільки скажи чесно, Петре — я нормально сиджу? Хочу мамі на хутір послати картку з тобою. Вона в кожному листі переживає, що я тут серед самих карабінів зовсім очерствіла й ніхто на мене лагідно не гляне...»", en: "\"Tell me straight, Petro—do I look proper? I want to mail this postcard home to Mama. Every letter she worries military guard duty hardened me and nobody gentle ever looks my way...\"" }
      ],
      promptUk: "Як зробити найтеплішу світлину для мами Дар'ї?", promptEn: "How do you capture the warmest portrait for Darya's mother?",
      c1: ["📸 Стати позаду її стільця, тепло покласти руку їй на плече й шепнути комплімент за секунду до спалаху, зловивши її живу сяючу усмішку!", "📸 Stand close with a warm hand on her shoulder & whisper a tender compliment one second before the flash to catch her radiant real smile!", "Дар'я +15💗", "Darya +15💗"],
      c2: ["✉️ Написати на звороті готової картки шанобливий привіт її мамі від київського професора за її золоту доньку", "✉️ Inscribe a respectful note on the back of the print thanking her mother for raising the bravest heart in the Urals", "Дар'я +13💗 | Військо +5", "Darya +13💗 | Battalion +5"], e2: { battalion: 5 },
      c3: ["Пожартувати, що біля фанерних пальм вона виглядає як штангист у відпустці.", "Crack a joke that she looks like a weightlifter on holiday."],
      warm: [
        { sp: "darya", mood: ["Найщиріша посмішка", "Radiant Pride"], uk: "Дивлячись на готовий знімок, де вона сміється легко й щасливо поруч зі мною, Дар'я тихо шморгає носом: «Мама повісить це під образами, Петре. Клянуся!»", en: "Staring at the finished sepia print where her laughter shines bright beside me, Darya sniffles happily: \"Mama's gonna hang this right beside the parlor icon, Petro!\"" }
      ],
      cold: ["Дар'я похмуро застібає портупею: «Знімайте одну мене в кашкеті по формі, майстре. Так звичніше».", "Darya buckles her belt grimly: \"Just shoot a standard uniform ID alone, Master. Better that way.\""]
    },
    {
      char: "darya", venue: "chess_park", music: "cossack",
      chUk: "ШАХОВА АЛЬТАНКА • ІСТОРІЯ ШРАМУ НАД БРОВОЮ", chEn: "PARK CHESS GAZEBO • THE SCAR ABOVE HER BROW",
      beats: [
        { pm: ["Уважний слухач", "Quiet Respect"], uk: "Після гучної перемоги в доміно («РИБА!») над трьома сержантами 312-го батальйону ми залишаємося з Дар'єю у вечірній альтанці над гарячим чаєм. Промінь ліхтаря падає на тонкий шрам над її лівою бровою.", en: "After slamming a victorious bone-domino *RYBA!* against three 312th sergeants, Darya and I linger alone in the twilight gazebo over hot tea. Lantern light catches the pale vertical scar across her left eyebrow." },
        { sp: "darya", mood: ["Тихий спогад", "Seventeen Years Old"], em: "🕯️", uk: "Дар'я перехоплює мій погляд і торкається брови пальцем: «Усі в батальйоні думають, що це з фронту. А мені було сімнадцять — у березні під час льодоходу провалилася під кригу колгоспна підвода з зерном і двома кіньми, а візник злякався й утік. Я стрибнула у крижану воду з сокирою перерубати посторонки — коней витягла, а голобля розсікла лоба».", en: "Catching my glance, she touches her brow softly: \"Half the garrison thinks that's shrapnel. Truth is I was seventeen—during March ice-break a supply sleigh carrying two horses plunged through our river crossing after the driver bolted. I jumped into the freezing water with an axe to cut the traces—saved both mares, took a splintered shaft across my brow.\"" },
        { sp: "darya", mood: ["Щира душа", "Open Heart"], em: "💗", uk: "«Не вмію я стояти осторонь, коли жива душа тоне, Петре. Мабуть, тому й коло тебе з першого дня кручуся».", en: "\"Never learned how to stand by on shore while living creatures drown, Petro. Suppose that's why I've stood watch over you since Day One.\"" }
      ],
      promptUk: "Що відповісти Дар'ї в тиші паркової альтанки?", promptEn: "What do you say to Darya in the quiet gazebo?",
      c1: ["💗 Лагідно торкнутися пальцями її скроні біля шраму: «Цей шрам красивіший за будь-які діаманти, Дашо — бо це знак твого великого серця».", "💗 Brush her temple gently beside the scar: 'That mark outshines any jewel on earth, Dasha—proof of the bravest heart I know.'", "Дар'я +15💗 | Честь +6", "Darya +15💗 | Dignity +6"], e1: { dignity: 6 },
      c2: ["☕ Налити їй гарячого чаю з медом і домовитися, що відтепер ви рятуєте одне одного порівну", "☕ Refill her steaming cup & make a pact that from here on out you guard her back just as fiercely", "Дар'я +12💗 | Військо +5", "Darya +12💗 | Battalion +5"], e2: { battalion: 5 },
      c3: ["Зауважити, що стрибати в ополонку за колгоспними кіньми було безрозсудно.", "Lecture her that jumping into freezing water for horses was reckless stupidity."],
      warm: [
        { sp: "darya", mood: ["Розчулена ніжність", "Softened Warrior"], uk: "Від мого дотику Дар'я аж затримує подих і тихо притискається щокою до моєї долоні: «Тільки ти вмієш сказати так, що хочеться плакати від щастя, професоре».", en: "At my touch Darya's breath catches, leaning her warm cheek briefly into my palm: \"Only you know how to talk so a sergeant wants to cry happy tears, Professor.\"" }
      ],
      cold: ["Дар'я хмуриться й відвертається до снігу: «Бухгалтери тоді сказали те саме. Ходімо».", "Darya's jaw sets hard, turning toward the dark path: \"The district clerk said the exact same thing. Let's go.\""]
    },
    {
      char: "darya", venue: "shooting_gallery", music: "comedy",
      chUk: "МІСЬКИЙ ТИР • РОЗБИТА ДОРІЖКА МІШЕНЕЙ І ВЕДМЕДИК", chEn: "SHOOTING GALLERY • BROKEN TARGET TRACK & THE PLUSH BEAR",
      beats: [
        { pm: ["Передчуття комедії", "Impending Comedy"], uk: "Необережний тирник Зарічного на свою голову запропонував сержанту Громовій парі: три склянки грушевої газировки, якщо вона зіб'є п'ять бляшаних качок поспіль!", en: "Foolishly, Zarechny's shooting-booth operator bet Sgt. Gromova three pear *gazirovka* sodas she couldn't clear five moving tin ducks in a row!" },
        { sp: "darya", mood: ["Азарт снайперки!", "Sharpshooter Grin!"], em: "🎯", uk: "*Дзень-дзень-дзень-дзень-БАХ!* За п'ять секунд Дар'я не просто кладе всі мішені — п'ятим пострілом вона перебиває ланцюжок конвеєра, і вся зграя бляшаних качок із гуркотом падає під прилавок!", en: "*Clang-clang-clang-clang-SNAP!* In five seconds flat Darya knocks every duck horizontal and severs the drive chain on shot five! Pale with awe, the attendant hands over triple sodas and the top-shelf ribboned plush bear!" },
        { sp: "darya", mood: ["Сором'язливий подарунок", "Shy Gift"], em: "🧸", uk: "Відпивши газировки, Дар'я раптом простягає плюшевого ведмедика зі стрічкою мені: «Візьми собі на стіл у лабораторію, Петре... Бо вуса на ньому намальовані точнісінько як у тебе, коли ти сердишся на генератор!»", en: "Taking a sip of fizzy pear soda, Darya shyly thrusts the ribboned plush bear into my hands: \"Keep him on your lab desk, Petro... Look at his stitched mustache—looks dead-on like you frowning at the oscillator!\"" }
      ],
      promptUk: "Як прийняти трофейний подарунок від Дар'ї?", promptEn: "How do you accept Darya's sharpshooting trophy?",
      c1: ["🧸 Урочисто посадити ведмедика у кишеню пальта «заступником головного конструктора» і виграти для неї червону стрічку!", "🧸 Seat the bear proudly in your coat pocket as 'Deputy Chief Designer' & win a crimson ribbon prize for her in return!", "Дар'я +14💗", "Darya +14💗"],
      c2: ["🥤 Цокнутися грушевою газировкою за найкращого стрільця 312-го батальйону!", "🥤 Toast the finest shot in the 312th Battalion over frosty double-syrup pear sodas!", "Дар'я +12💗 | Військо +5", "Дар'я +12💗 | Battalion +5"], e2: { battalion: 5 },
      c3: ["Повернути іграшку тирнику: «Я серйозний фізик, навіщо мені плюш».", "Hand the bear back to the booth clerk: 'I'm a physicist, I don't keep stuffed toys.'"],
      warm: [
        { sp: "darya", mood: ["Дзвінкий сміх!", "Joyful Laughter!"], uk: "Дар'я сміється так дзвінко, дивлячись, як лапка ведмедика стирчить біля мого лацкана, що бере мене під руку й не відпускає всю дорогу!", en: "Seeing the bear's fuzzy paw poking out beside my lapel, Darya laughs joyfully and hooks her warm arm snugly through mine all the way home!" }
      ],
      cold: ["Посмішка Дар'ї згасає: «А... ну так. Дурницю зморозила».", "Darya's grin vanishes: \"Oh... yeah. Dumb idea, forget it.\""]
    },
    {
      char: "darya", venue: "kalyna_sunset", music: "nich_misiachna",
      chUk: "КАЛИНОВИЙ БЕРЕГ • МРІЯ ПРО ТИХИЙ САД ПІСЛЯ ВІЙНИ", chEn: "KALYNA SHORE • DREAM OF AN ORCHARD BEYOND WAR",
      beats: [
        { pm: ["Вечірній мир", "Peaceful Dusk"], uk: "Під білими гронами квітучої калини над золотим озером Дар'я сидить тихо, спершись ліктями на коліна й дивлячись, як сонячна доріжка гойдається на воді.", en: "Beneath snowy-white *kalyna* clusters beside the amber sunset lake, Darya sits unusually still, elbows on her knees as golden ripples lap the wooden pier." },
        { sp: "darya", mood: ["Сповідь про братів", "Quiet Longing"], em: "🌸", uk: "«Двоє моїх старших братів зараз під Вітебськом і на Південному Бузі, Петре... Щовечора перед сном я прошу тільки одного: щоб ми всі дожили до дня, коли можна буде зняти шинелі й посадити яблуневий і калиновий сад, де ніхто більше не кричатиме \"Стій, хто йде!\"»", en: "\"Both my older brothers are on the front lines near Vitebsk and the Southern Buh right now, Petro... Every night before sleep I pray for just one day when we all peel off military wool forever and plant an apple-and-kalyna orchard where nobody ever shouts 'Halt, who goes there!' again.\"" },
        { sp: "darya", mood: ["Тепла надія", "Hopeful Gaze"], em: "💗", uk: "Вона повертає до мене обличчя, освітлене заходом сонця: «Ти ж навчиш мене щеплювати вишні й калину в тому саду, професоре?»", en: "Turning her sunset-gilded face toward me, golden eyes soft, she asks quietly: \"You'll teach me how to graft cherry trees and *kalyna* in that garden, won't you, Professor?\"" }
      ],
      promptUk: "Що пообіцяти Дар'ї під весняним цвітом калини?", promptEn: "What vow do you share with Darya beneath the blooming kalyna?",
      c1: ["💗 Міцно стиснути її сильну теплу долоню: «Посадимо той сад удвох, Дашо — і питимемо чай під калиною щовечора».", "💗 Hold her strong warm hand tight: 'We'll plant that orchard side by side, Dasha—and drink tea beneath the kalyna every dusk.'", "Дар'я +15💗", "Darya +15💗"],
      c2: ["🌸 Заплести маленьке біле суцвіття калини їй за вухо й підняти чашку чаю за те, щоб обидва її брати повернулися живими", "🌸 Tuck a white kalyna blossom behind her ear & toast the safe return of both her brothers from the front", "Дар'я +13💗 | Військо +6", "Darya +13💗 | Battalion +6"], e2: { battalion: 6 },
      c3: ["Холодно сказати, що війна триватиме ще довго й мріяти про сади зарано.", "Reply bleakly that war drags on and dreaming of orchards is naive."],
      warm: [
        { sp: "darya", mood: ["Тихе щастя", "Warm Peace"], uk: "Схиливши руду голову мені на плече над золотою водою, Дар'я тихо зітхає: «Тепер я точно знаю, як виглядає мир, Петре».", en: "Resting her copper-red head peacefully against my shoulder above the glowing water, Darya exhales softly: \"Now I finally know what peace feels like, Petro.\"" }
      ],
      cold: ["Дар'я підводиться з лавки, струшуючи пелюстки з колін: «Знаю, що війна. Ходімо на перевірку».", "Rising abruptly off the bench, Darya brushes petals from her knees: \"I know there's a war on. Back to roll call.\""]
    },

    // =========================================================================
    // 4. MARTA "FRAU BLITZ" LINDEMANN × 5 CITY & SHORE VENUES (PERSONAL BACKSTORIES)
    // =========================================================================
    {
      char: "marta", venue: "dancefloor", music: "jazz",
      chUk: "ТАНЦПЛОЩАДКА • СВІНГ НАД ДАХАМИ ПРАГИ", chEn: "PARK DANCE PAVILION • SWING ABOVE PRAGUE ROOFTOPS",
      beats: [
        { pm: ["Усміхнений фізик", "Amused Mentor"], uk: "На танцплощадці двадцятидворічна Марта спершу рахує кроки фокстроту вголос як гармонічні коливання маятника, поправляючи латунні окуляри на лобі — а потім раптом ловить ритм і кружляє напрочуд граційно!", en: "Out on the park dance pavilion twenty-two-year-old Marta starts out counting foxtrot steps aloud as coupled harmonic oscillators—then catches the swing beat and spins with sudden Prague grace!" },
        { sp: "marta", mood: ["Ностальгія за Влтавою", "Vltava Rooftop Memory"], em: "🎶", uk: "«Ох, Болбочан, цей кларнет грає майже як оркестр Їржі Тракслера в Празі тридцять восьмого року! Коли мені було шістнадцять, батьки не пускали мене в нічні дансинги — то я вилазила до татового телескопа на дах над Малою Страною і танцювала сама під музику, що летіла знизу з корабликів на Влтаві!»", en: "\"Oh, Bolbochan, that clarinet sounds straight out of Jiří Traxler's swing band in Prague back in thirty-eight! At sixteen Papa banned night dancehalls—so I climbed up beside his rooftop telescope above Malá Strana and danced alone to the riverboat bands floating down the Vltava!\"" },
        { sp: "marta", mood: ["Щирий рум'янець", "Sudden Vulnerability"], em: "💗", uk: "Фіолетові очі Марти теплішають: «Сьогодні вперше мені не треба танцювати на даху самій».", en: "Marta's vivid violet eyes soften as she looks up at me: \"Tonight's the first time I don't have to dance on a rooftop alone.\"" }
      ],
      promptUk: "Як закружляти Марту під вогниками парку?", promptEn: "How do you dance with Marta under the fairy lights?",
      c1: ["🪩 Підхопити її в стрімкому празькому свінгу в центрі майданчика, щоб вона сміялася на весь парк!", "🪩 Spin her into a joyful Prague swing turn right under the central fairy lights till she laughs aloud!", "Марта +15💗", "Marta +15💗"],
      c2: ["💗 Перейти на теплий повільний вальс і попросити розповісти більше про зорі над Малою Страною", "💗 Ease into a warm slow waltz & ask all about her father's rooftop observatory above the Vltava", "Марта +13💗 | Бімба +4%", "Marta +13💗 | Bimba +4%"], e2: { bimba: 4 },
      c3: ["Зупинитися й сказати, що вона збивається з ритму.", "Stop mid-song and complain that her counting ruins the rhythm."],
      warm: [
        { sp: "marta", mood: ["Іскриста радість!", "Electric Joy!"], uk: "Розчервоніла й щаслива, Марта хапається за мої лацкани: «Еврика, Петре! Танцювати з живим київським професором у сто разів краще, ніж із телескопом!»", en: "Breathless and glowing, Marta clutches my lapels: \"Eureka, Petro! Dancing with a real Kyiv professor beats a brass telescope by three orders of magnitude!\"" }
      ],
      cold: ["Марта насуває латунні окуляри на очі: «Пф! Не дуже й хотілося. Ходімо рахувати котушки».", "Marta yanks her brass goggles down over her eyes: \"Hmph! Dancing is inefficient anyway. Back to the coils.\""]
    },
    {
      char: "marta", venue: "photo_atelier", music: "tender",
      chUk: "ФОТОАТЕЛЬЄ • ПЕРШЕ ФОТО ПІСЛЯ 1939 РОКУ", chEn: "VINTAGE PHOTO ATELIER • FIRST PORTRAIT SINCE PRAGUE",
      beats: [
        { pm: ["Ніжне відкриття", "Quiet Realization"], uk: "У фотоательє Марта спершу пхає носа в мішок із магнієвим порошком старого майстра («Додайте стронцію — спалах буде рубіновим!»), а коли сідає поруч зі мною перед камерою — раптом стає тихою й серйозною.", en: "Inside the photo studio Marta immediately inspects the master's flash pan ('Add strontium salts for a crimson spectrum!'), yet the moment she sits beside me before the glass lens she grows startlingly quiet." },
        { sp: "marta", mood: ["Беззахисна правда", "Orphan's Truth"], em: "🕯️", uk: "«Знаєш, Петре... коли в березні тридцять дев'ятого в Прагу ввійшли німецькі колони, тато посадив мене в останній східний поїзд за десять хвилин до відправлення. У моїй валізі було два зошити з квантової оптики — і жодної фотографії мами й тата. Я іноді вночі боюся, що починаю забувати риси їхніх облич...»", en: "\"You know, Petro... the morning German columns rolled into Prague in March thirty-nine, Papa pushed me aboard the last eastbound train with ten minutes to spare. My satchel held two quantum-optics notebooks—and not one photograph of Mama or Papa. Some nights I panic thinking their faces are blurring in my memory...\"" }
      ],
      promptUk: "Що зробити перед спалахом камери для Марти?", promptEn: "How do you stand beside Marta as the shutter opens?",
      c1: ["📸 Міцно обійняти її за плечі: «Ми знайдемо їх після війни, Марто. А поки цей знімок нагадуватиме тобі, що ти більше ніколи не сама».", "📸 Wrap a steady arm around her shoulder: 'After victory we search Prague together, Marta—and until then, this portrait proves you are never alone.'", "Марта +16💗 | Честь +6", "Marta +16💗 | Dignity +6"], e1: { dignity: 6 },
      c2: ["✨ Дозволити їй самій змішати яскравий магнієвий спалах із майстром і зробити два веселі знімки на пам'ять", "✨ Let her mix a brilliant custom flash charge with the delighted old photographer & print twin keepsakes", "Марта +13💗 | Бімба +3%", "Marta +13💗 | Bimba +3%"], e2: { bimba: 3 },
      c3: ["Квапити її не затримувати чергу спогадами.", "Tell her impatiently not to hold up the studio queue."],
      warm: [
        { sp: "marta", mood: ["Тепла сльозинка й усміх", "Bright Tear & Smile"], uk: "Притискаючи теплу фотокартку до грудей, Марта шморгає носом і сяє фіолетовими очима: «Дивися, які ми тут справжні, Петре! Покладу її на першу сторінку свого головного зошита!»", en: "Holding the warm sepia card to her chest, Marta blinks back a bright tear with a huge grin: \"Look how real we look together, Petro! Right onto page one of my master ledger!\"" }
      ],
      cold: ["Марта ховає руки в рукави халата під пальтом: «Знімайте швидше й ходімо».", "Marta tucks her hands deep inside her sleeves: \"Just snap it so we can leave.\""]
    },
    {
      char: "marta", venue: "chess_park", music: "comedy",
      chUk: "ШАХОВА АЛЬТАНКА • БОЖЕВІЛЬНА ЖЕРТВА ДВОХ ТУР", chEn: "PARK CHESS GAZEBO • THE DOUBLE-ROOK SACRIFICE",
      beats: [
        { pm: ["Захоплений подив", "Dazzled Witness"], uk: "У парковій альтанці Марта розігрує проти поважного сивого інженера комбінату настільки божевільний гіпермодерністський гамбіт — жертвуючи обидві тури на дванадцятому ході! — що старий п'ять хвилин шукає підступ, а на п'ятнадцятому отримує мат двома конями!", en: "In the park gazebo Marta unleashes an unhinged hyper-modern gambit against Zarechny's senior turbine engineer—sacrificing BOTH rooks on move twelve to deliver pure smothered checkmate with twin knights on move fifteen!" },
        { sp: "marta", mood: ["Геніальний тріумф!", "Mad-Genius Glee!"], em: "♟️", uk: "«ХА-ХА! Квантове тунелювання конем через пішаковий бар'єр! — тріумфує Марта, а потім лагідніше додає мені пошепки: — Тато грав зі мною саме так щонеділі в празькій кав'ярні \"Лувр\", поки мама пила гарячий шоколад. Казав: ніколи не бійся віддати фігури за ініціативу!»", en: "\"HAHA! Quantum knight-tunneling straight through the pawn barrier!\" Marta crows—then softens quietly toward me: \"Papa played me just like that every rainy Sunday at Prague's Café Louvre while Mama drank hot chocolate. 'Never fear trading heavy pieces for pure initiative, Martička!' he'd say.\"" }
      ],
      promptUk: "Як продовжити шаховий вечір із Мартою?", promptEn: "How do you follow Marta's wild Café Louvre checkmate?",
      c1: ["☕ Розлити гарячий какао-чай із термоса «як у празькій кав'ярні Лувр» і зіграти з нею блискавичну партію у відповідь!", "☕ Pour hot ration-cocoa tea 'Café Louvre style' & challenge her to an equally daring tactical blitz game!", "Марта +14💗 | Бімба +5%", "Marta +14💗 | Bimba +5%"], e1: { bimba: 5 },
      c2: ["♟️ Записати її комбінацію в блокнот як «Празький гамбіт Ліндеманн» на щиру пам'ять про її батька", "♟️ Record her fifteen-move gem in your notebook titled 'The Lindemann Prague Gambit' in her father's honor", "Марта +15💗 | Честь +5", "Marta +15💗 | Dignity +5"], e2: { dignity: 5 },
      c3: ["Занудно розкритикувати її жертву як «некоректну з погляду класичної теорії».", "Pedantically scold her rook sacrifice as 'unsound textbook recklessness.'"],
      warm: [
        { sp: "marta", mood: ["Гордий рум'янець", "Beaming Pride"], uk: "Побачивши назву «Празький гамбіт Ліндеманн» моїм каліграфічним почерком, Марта аж світиться: «Оце так співавторство, Петре! Тепер ми непереможні!»", en: "Reading *'The Lindemann Prague Gambit'* in my neat Kyiv script, Marta glows: \"Now *that* is co-authorship, Petro! Together we're unstoppable!\"" }
      ],
      cold: ["Марта закочує очі: «Ох, ви говорите точнісінько як нудні московські рецензенти».", "Marta rolls her violet eyes: \"Ugh, you sound exactly like a stuffy Moscow referee.\""]
    },
    {
      char: "marta", venue: "shooting_gallery", music: "comedy",
      chUk: "МІСЬКИЙ ТИР • СИЛА КОРІОЛІСА Й ЗАВОДНИЙ ПЛАНЕТАРІЙ", chEn: "SHOOTING GALLERY • CORIOLIS BALLISTICS & THE TIN PLANETARIUM",
      beats: [
        { pm: ["Лагідний сміх", "Affectionate Chuckle"], uk: "Перш ніж зробити хоч один постріл у тирі, Марта списує три паперові серветки диференціальними рівняннями з поправкою на обертання Землі та силу Коріоліса — цілиться, стріляє... і влучає точно в ланцюжок лампочки під стелею!", en: "Before firing a single pellet at the shooting booth, Marta covers three napkins in differential equations correcting for Earth's rotation and Coriolis drift—aims, fires... and clips the ceiling lamp chain three feet high!" },
        { sp: "marta", mood: ["Обурений фізик!", "Outraged Theorist!"], em: "🎯", uk: "«ПРОТЕСТУЮ! Ствол має нелінійну кривизну четвертого порядку! — обурюється вона, жадібно поглядаючи на головний приз: бляшаний заводний планетарій із маленьким Сонцем і Землею. — Ех... а такий гарний механізм...»", en: "\"I PROTEST! This barrel exhibits fourth-order non-linear curvature!\" she fumes, eyeing the top-shelf prize wistfully: a painted tin clockwork planetarium spinning a tiny brass Earth around the Sun. \"Aw... such a lovely gear train too...\"" }
      ],
      promptUk: "Як врятувати балістичну честь Фрау Бліц?", promptEn: "How do you rescue Frau Blitz's ballistic honor?",
      c1: ["🎯 Стати позаду неї, лагідно вирівняти її лікті й допомогти їй самій збити всі мішені для заводного планетарію!", "🎯 Stand gently behind her to steady her stance so *she* rings the final targets and wins the clockwork planetarium herself!", "Марта +15💗", "Marta +15💗"],
      c2: ["🥤 Збити планетарій власними влучними пострілами й урочисто вручити їй за двома склянками грушевої газировки", "🥤 Snipe the prize clean yourself & present the tin planetarium to her over double-syrup pear sodas", "Марта +13💗", "Marta +13💗"],
      c3: ["Поддражнити її, що теоретики ні на що не здатні руками.", "Mock her that theorists are hopeless with their hands."],
      warm: [
        { sp: "marta", mood: ["Дитячий захват!", "Pure Delight!"], uk: "Заводячи ключиком маленьке латунне Сонце, навколо якого бігає синя Земля, Марта щасливо притуляється до мого плеча: «Дивися, крутиться! Поставимо його між нашими осцилографами!»", en: "Winding the tiny brass Sun as the painted Earth orbits round, Marta leans happily against my arm: \"Look at those epicycles! It's living right between our oscilloscopes!\"" }
      ],
      cold: ["Марта сердито жбурляє зім'яті серветки з формулами в урну й виходить із тиру.", "Scowling, Marta crumples her ballistic napkins into the bin and marches out."]
    },
    {
      char: "marta", venue: "kalyna_sunset", music: "nich_misiachna",
      chUk: "КАЛИНОВИЙ БЕРЕГ • БЕЗ ЗАХИСНИХ ОКУЛЯРІВ", chEn: "KALYNA SHORE • WATCHING SUNSET WITHOUT GOGGLES",
      beats: [
        { pm: ["Тиха ніжність", "Quiet Tenderness"], uk: "Під білими суцвіттями весняної калини біля озера Марта робить те, чого не робить майже ніколи в лабораторії: повністю знімає з голови свої важкі латунні окуляри й кладе їх на вишитий рушник.", en: "Beneath arching snowy-white *kalyna* blossoms by the sunset lake, Marta does something nobody in the laboratory ever sees: she unstraps her heavy brass goggles completely and sets them down on the embroidered *rushnyk*." },
        { sp: "marta", mood: ["Тиха доросла щирість", "Unguarded Soul"], em: "🌸", uk: "Її пухнасте біле волосся м'яко світиться в золотих променях заходу: «Усі вважають Фрау Бліц смішною шаленою дівчинкою з блискавками, Петре... А насправді п'ять років тому я просто сховалася всередину рівнянь і гучних вибухів, щоб не відчувати, як страшно залишитися сиротою в чужій країні».", en: "Her fluffy white hair glows soft apricot in the low sun: \"Everyone thinks Frau Blitz is just a loud, crazy lightning-gremlin, Petro... Truth is, five years ago I crawled inside equations and loud explosions so I wouldn't feel how terrifying it is to be stranded alone in a foreign country at seventeen.\"" },
        { sp: "marta", mood: ["Глибока довіра", "Violet-Eyed Warmth"], em: "💗", uk: "«Поруч із тобою під цією білою калиною мені вперше не потрібні ні вибухи, ні окуляри. Справжній світ знову став теплим».", en: "\"Sitting beside you under these white *kalyna* blossoms, for the first time I don't need explosions or brass goggles to hide behind. You made the real world warm again.\"" }
      ],
      promptUk: "Як розділити з Мартою цю тиху хвилину заходу сонця?", promptEn: "How do you answer Marta as golden light shimmers across the lake?",
      c1: ["💗 Ніжно взяти її за руку й вплести білу квітку калини в її сріблясто-біле волосся: «Зі мною тобі більше ніколи не доведеться ховатися, Марто».", "💗 Hold her hand gently & tuck a white kalyna blossom into her snowy bob: 'Beside me you never have to hide behind armor again, Marta.'", "Марта +15💗", "Marta +15💗"],
      c2: ["🌅 Мовчки налити їй гарячого чаю й сидіти пліч-о-пліч, поки перша вечірня зоря не відіб'ється в озері", "🌅 Pour steaming tea in silver holders & sit quietly shoulder-to-shoulder until the first star mirrors on the water", "Марта +13💗 | Підозра -4%", "Marta +13💗 | Suspicion -4%"], e2: { suspicion: -4 },
      c3: ["Посміятися: «Без окулярів на лобі тебе й не впізнати, дивна якась».", "Tease awkwardly: 'You look weird without your goggles—put the mad-scientist act back on.'"],
      warm: [
        { sp: "marta", mood: ["Мирна посмішка", "Serene Bliss"], uk: "Марта тихо притуляється скронею до мого плеча, поки білі пелюстки пливуть по золотій воді: «Найкращий спектр у Всесвіті, Петре».", en: "Resting her temple softly against my shoulder as white petals drift across molten gold ripples, Marta whispers: \"The loveliest spectrum in the universe, Petro.\"" }
      ],
      cold: ["Марта миттєво хапає латунні окуляри й натягує назад на чоло: «Ага. Звісно. Фрау Бліц повернулася».", "Snatching her brass goggles back onto her brow at once, Marta forces a brittle grin: \"Right. Sure. Back to Frau Blitz.\""]
    }
  ].forEach(regVenueDate);
})();
