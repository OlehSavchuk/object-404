// FULL LITERARY PARITY MODULE D4: BESPOKE PERSONAL-STORY CITY & SHORE DATES FOR DR. RAJESH CHATTERJEE
// Venues: dancefloor, photo_atelier, chess_park, shooting_gallery, kalyna_sunset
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
        stage: { center: { char: d.char, mood: L("Тихий смуток", "Quiet Sorrow"), emote: "❄️" } },
        text: L(d.cold[0], d.cold[1])
      }],
      next: "week_end_step"
    };
  }

  [
    {
      char: "rajesh", venue: "dancefloor", music: "jazz",
      chUk: "ТАНЦПЛОЩАДКА • ВАЛЬСИ БІЛЯ КАЛЬКУТТСЬКОГО МАЙДАНУ", chEn: "PARK DANCE PAVILION • MONSOON WALTZES OF CALCUTTA",
      beats: [
        { pm: ["Приємне відкриття", "Delighted Surprise"], uk: "На подив половини парку Зарічного-404, двометровий д-р Раджеш рухається на дерев'яній танцплощадці з бездоганною плавністю й відчуттям ритму!", en: "To the delight of half Zarechny-404's park, six-foot-three Dr. Rajesh glides across the wooden dancefloor with effortless musicality!" },
        { sp: "rajesh", mood: ["Музика двох світів", "Kolkata Swing Memory"], em: "🪩", uk: "«Не дивуйся, мій друже Петре! Біля великого парку Майдан у Калькутті вечорами грали англо-індійські джазові оркестри, а ми зі студентами після семінарів Бозе бігали слухати свінг і вчилися вальсувати просто на терасі гуртожитку під шум теплого дощу!»", en: "\"Don't look so astonished, my friend Petro! Near Calcutta's Maidan promenade Anglo-Indian jazz bands played warm evenings—and after Professor Bose's physics seminars we students practiced waltzes across our hostel veranda to monsoon thunder!\"" }
      ],
      promptUk: "Як розділити цей вечір на танцплощадці з Раджешем?", promptEn: "How do you share the lantern-lit dancefloor with Dr. Rajesh?",
      c1: ["💗 Пройти разом у плавному повільному вальсі під вогниками лип, не ховаючи взаємної тепла й пошани", "💗 Share a graceful slow turn beneath the glowing lindens in warm, unhurried companionship", "Раджеш +15💗 | Честь +5", "Rajesh +15💗 | Dignity +5"], e1: { dignity: 5 },
      c2: ["🎶 Попросити баяніста заграти довоєнний фокстрот і послухати історії Раджеша про нічну Калькутту", "🎶 Tip the accordionist for a pre-war foxtrot & trade stories of Kyiv and Kolkata summer nights", "Раджеш +13💗", "Rajesh +13💗"],
      c3: ["Відійти вбік, буцімто соромлячись очей перехожих.", "Step away stiffly as if embarrassed by onlookers' glances."],
      warm: [
        { sp: "rajesh", mood: ["Сяюча гармонія", "Luminous Joy"], uk: "Очі Раджеша за круглими окулярами світяться під вогниками парку: «Там, де звучить музика й поруч рідна душа — кордонів більше не існує, Петре».", en: "Behind his round glasses Rajesh's eyes shine beneath the fairy bulbs: \"Wherever music plays beside a kindred heart, Petro, every border on earth dissolves.\"" }
      ],
      cold: ["Раджеш все розуміє без слів і чемно відходить у тінь дерев.", "Understanding without a word, Rajesh steps courteously back into the shadow of the pines."]
    },
    {
      char: "rajesh", venue: "photo_atelier", music: "comedy",
      chUk: "ФОТОАТЕЛЬЄ • НАМАЛЬОВАНІ ПАЛЬМИ БЕНГАЛЬСЬКОЇ ЗАТОКИ", chEn: "VINTAGE PHOTO ATELIER • PAINTED PALMS & SISTER ANANYA",
      beats: [
        { pm: ["Спільний сміх", "Shared Laughter"], uk: "Побачивши у фотоательє Зарічного мальоване полотно з тропічними пальмами, Раджеш сміється так щиро й мелодійно, що навіть похмурий старий фотограф починає усміхатися!", en: "Spotting the photo studio's painted canvas of tropical palm trees inside snowy Zarechny-404, Rajesh laughs so melodiously that even the stoic old photographer cracks a grin!" },
        { sp: "rajesh", mood: ["Ніжний привіт додому", "Postcard for Kolkata"], em: "📸", uk: "«Ох, Петре, художник явно малював кокоси за описом із книжки Жюля Верна — але який оптимізм! Станьмо поруч: коли війна скінчиться, я привезу цю картку своїй молодшій сестрі Ананії в Калькутту й скажу: \"Дивися, саме з цією людиною я знайшов пальми посеред уральських снігів!\"»", en: "\"Oh, Petro, whoever painted those coconuts worked purely from Jules Verne illustrations—yet I salute his spirit! Stand close beside me: when peace returns, I will place this card into my sister Ananya's hands in Calcutta and tell her: 'Here is the man beside whom I found summer inside Ural snow!'\"" }
      ],
      promptUk: "Як позувати для пам'ятної світлини з Раджешем?", promptEn: "How do you pose beside Dr. Rajesh before the painted palms?",
      c1: ["📸 Покласти руку йому на плече пліч-о-пліч і замовити два відбитки — один для Калькутти, один для Києва!", "📸 Stand shoulder-to-shoulder with a warm arm across his coat & order twin prints—one for Kolkata, one for Kyiv!", "Раджеш +15💗", "Rajesh +15💗"],
      c2: ["✍️ Написати на звороті українською та англійською тепле вітання його сестрі Ананії", "✍️ Inscribe a warm bilingual greeting on the reverse to his sister Ananya across the seas", "Раджеш +13💗 | Честь +6", "Rajesh +13💗 | Dignity +6"], e2: { dignity: 6 },
      c3: ["Буркнути, що фотографуватися біля фальшивих декорацій несерйозно.", "Grumble that posing before painted cardboard palms is beneath your dignity."],
      warm: [
        { sp: "rajesh", mood: ["Бережний скарб", "Treasured Print"], uk: "Ховаючи світлину в шкіряний записник із віршами Тагора, Раджеш тепло стискає мою долоню: «Тепер Київ і Калькутта назавжди на одному кадрі, Петре».", en: "Tucking the sepia print inside his leather Tagore notebook, Rajesh squeezes my hand warmly: \"Now Kyiv and Calcutta share one frame forever, Petro.\"" }
      ],
      cold: ["Раджеш тихо киває: «Пробач, друже. Збережу цей спогад просто в пам'яті».", "Rajesh inclines his head gently: \"Forgive me, my friend. Memory alone will keep it.\""]
    },
    {
      char: "rajesh", venue: "chess_park", music: "lab",
      chUk: "ШАХОВА АЛЬТАНКА • СПАДКОЄМЕЦЬ ДАВНЬОЇ ЧАТУРАНҐИ", chEn: "PARK CHESS GAZEBO • HEIR OF ANCIENT CHATURANGA",
      beats: [
        { pm: ["Інтелектуальний захват", "Intellectual Delight"], uk: "У шаховій альтанці навколо нашого столика збирається ціле коло сивих уральських майстрів: Раджеш не просто грає витончено й глибоко — він розповідає їм, як півтори тисячі років тому шахи народилися в Індії під назвою *чатуранґа*!", en: "Soon half a dozen grizzled Ural machinists ring our gazebo table in spellbound respect: Rajesh isn't merely playing luminous positional chess—he's showing them how the royal game was born fifteen centuries ago in India as *chaturanga*!" },
        { sp: "rajesh", mood: ["Мудрість поколінь", "Ancient Wisdom"], em: "♟️", uk: "«Там, де у вас слон, у старій Індії стояв бойовий слон *хасті*, а ферзь називався *мантрі* — мудрий радник! — усміхається Раджеш, пригощаючи всіх чаєм. — Мій дідусь учив мене на веранді в Калькутті: шахи створені для того, щоб люди мірялися красою думки замість пролиття крові!»", en: "\"Where your piece is called the bishop, ancient India placed the war-elephant *hasti*, and the queen was *mantri*—the wise counselor!\" Rajesh beams, pouring hot tea around the circle. \"My grandfather taught me on our Calcutta veranda: humanity invented *chaturanga* so minds might contend in beauty instead of spilling blood!\"" }
      ],
      promptUk: "Яку партію розіграти з Раджешем під склепінням альтанки?", promptEn: "How do you meet Rajesh across the chessboard?",
      c1: ["♟️ Відповісти йому рідкісним староіндійським захистом на знак поваги до батьківщини гри й розіграти глибоку партію!", "♟️ Answer him with the King's Indian Defense in tribute to chess's homeland & savor every subtle tactical turn!", "Раджеш +15💗 | Бімба +4%", "Rajesh +15💗 | Bimba +4%"], e1: { bimba: 4 },
      c2: ["☕ Підняти склянку гарячого чаю разом зі старими ветеранами за мудрість дідуся Раджеша — думку замість війни!", "☕ Raise steaming tea glasses alongside the park elders to his grandfather's creed—thought over bloodshed!", "Раджеш +13💗 | Честь +6", "Rajesh +13💗 | Dignity +6"], e2: { dignity: 6 },
      c3: ["Грубо перебити історію вимогою просто мовчки переставляти фігури.", "Cut off his story brusquely and tell him just to move the pieces in silence."],
      warm: [
        { sp: "rajesh", mood: ["Спорідненість умів", "Kindred Minds"], uk: "Коли на дошці виникає вишукана рівновага, Раджеш захоплено дивиться на мене: «Староіндійський захист у київському виконанні! Грати з тобою — найвища насолода розуму, Петре!»", en: "As an exquisite positional balance crystallizes on the board, Rajesh beams: \"A King's Indian played with Kyiv flair! Crossing minds with you is pure joy, Petro!\"" }
      ],
      cold: ["Старі навколо ніяково розходяться, а Раджеш мовчки завершує партію.", "The gathered elders drift awkwardly away as Rajesh finishes the game in quiet reserve."]
    },
    {
      char: "rajesh", venue: "shooting_gallery", music: "tender",
      chUk: "МІСЬКИЙ ТИР • ТІЛЬКИ ПО ЗІРКАХ, НІКОЛИ В ЛЮДИНУ", chEn: "SHOOTING GALLERY • AIMING ONLY AT STARS",
      beats: [
        { pm: ["Тиха пошана", "Deep Respect"], uk: "У міському тирі Раджеш бере пневматичну гвинтівку, дивиться на нижній ряд картонних силуетів солдатів — і спокійно, принципово підіймає ствол вище, цілячись винятково у маленькі обертові латунні зірочки під стелею.", en: "At the shooting counter Rajesh lifts the air rifle, glances once at the lower row of cardboard soldier silhouettes—and calmly raises his barrel higher, aiming exclusively at the tiny spinning brass stars near the top rail." },
        { sp: "rajesh", mood: ["Філософія ахімси", "Quiet Ahimsa"], em: "🌟", uk: "*Дзень! Дзень! Дзень!* Тричі поспіль він чисто вибиває найменші зірочки, забирає призових дерев'яних коників і одразу дарує їх двом малим хлопчикам біля прилавка: «У світі й так забагато людей ціляться в людські силуети, Петре. Фізик створений цілитися лише в зорі!»", en: "*Ping! Ping! Ping!* Three clean shots ring the tiniest spinning stars; accepting two painted wooden horses, he immediately gifts them to two wide-eyed Zarechny boys beside the booth: \"Too many hands on earth aim at human silhouettes already, Petro. A physicist was born to aim solely at stars!\"" }
      ],
      promptUk: "Як відповісти на цей світлий жест Раджеша біля тиру?", promptEn: "How do you answer Rajesh's gentle principle?",
      c1: ["🌟 Також прицілитися лише у верхні зірочки пліч-о-пліч із ним і підняти грушеву газировку за його світлу совість!", "🌟 Aim exclusively at the upper stars beside him too & toast his noble conscience over chilled pear *gazirovka*!", "Раджеш +15💗 | Честь +7", "Rajesh +15💗 | Dignity +7"], e1: { dignity: 7 },
      c2: ["🥤 Пригостити малечу й Раджеша солодким грушевим сиропом, розділивши хвилину мирної радості", "🥤 Buy sweet pear sodas for Rajesh and the delighted kids, savoring an oasis of peace", "Раджеш +13💗", "Rajesh +13💗"],
      c3: ["Поглузувати з його пацифізму посеред війни.", "Scoff cynically at his scruples over cardboard cutouts."],
      warm: [
        { sp: "rajesh", mood: ["Глибоке світло", "Warm Kinship"], uk: "Цокаючись склянками з бурштиновим сиропом, Раджеш дивиться на мене з безмежною теплотою: «Саме тому я й вірю тобі з \"Бімбою-1\", Петре — бо твоє серце теж дивиться на зорі».", en: "Clinking amber soda glasses, Rajesh looks at me with profound warmth: \"That is why I trust you with Bimba-1's lock, Petro—because your heart aims at stars too.\"" }
      ],
      cold: ["Раджеш лагідно, але твердо кладе гвинтівку на прилавок: «Насильство завжди починається з дрібниць, друже».", "Setting the rifle gently down, Rajesh replies quietly: \"Cruelty always starts small, my friend.\""]
    },
    {
      char: "rajesh", venue: "kalyna_sunset", music: "nich_misiachna",
      chUk: "КАЛИНОВИЙ БЕРЕГ • БІЛИЙ ЦВІТ НАД ЗОЛОТОЮ ВОДОЮ", chEn: "KALYNA SHORE • NIGHT JASMINE & UKRAINIAN KALYNA",
      beats: [
        { pm: ["Вечірня гармонія", "Sacred Dusk"], uk: "Під сніжно-білими гронами квітучої калини на березі призахідного озера Раджеш заплющує очі, вдихаючи медовий аромат весняного цвіту й теплої води.", en: "Beneath arching snowy-white *kalyna* clusters overlooking the molten amber lake, Rajesh closes his eyes to breathe the honeyed spring blossoms and water mist." },
        { sp: "rajesh", mood: ["Спокій двох річок", "Shiuli & Kalyna"], em: "🌸", uk: "«Цей білий цвіт із тонкою гірчинкою пахне майже як нічні квіти *шіулі*, що осипаються на світанку вздовж берегів Бенгалії, Петре... Колись давно я думав, що чужина — це завжди холод. А сиджу з тобою біля цієї української калини над золотою водою — і відчуваю в грудях такий мир, наче повернувся додому».", en: "\"These snowy blossoms carry the same bittersweet honey as night-blooming *shiuli* flowers drifting along Bengal's riverbanks at dawn, Petro... Once I thought exile could only mean cold. Yet sitting beside you beneath your Ukrainian *kalyna* as sunset gilds the water, my heart feels completely at home.\"" }
      ],
      promptUk: "Як розділити з Раджешем цей захід сонця під калиною?", promptEn: "How do you share this sunset shore with Dr. Rajesh?",
      c1: ["💗 Покласти долоню поверх його теплої руки на вишитому рушнику: «Де ми сидимо поруч у мирі й правді — там наш спільний дім, Радже».", "💗 Rest your hand warmly over his atop the embroidered rushnyk: 'Wherever we sit side by side in truth and peace—that is home, Raj.'", "Раджеш +16💗 | Честь +6", "Rajesh +16💗 | Dignity +6"], e1: { dignity: 6 },
      c2: ["🌅 Розлити гарячий чай у срібних підсклянниках і послухати його тихий переклад вечірнього гімну Тагора над водою", "🌅 Pour steaming tea into silver holders & listen to him recite Tagore's evening river hymn softly across the ripples", "Раджеш +14💗 | Підозра -4%", "Rajesh +14💗 | Suspicion -4%"], e2: { suspicion: -4 },
      c3: ["Поквапити його повертатися до лабораторії раніше вечірнього дзвону.", "Cut the sunset short and hurry him back toward the lab gate."],
      warm: [
        { sp: "rajesh", mood: ["Тихе сяйво любові", "Luminous Peace"], uk: "Коли сонце тане за сосновим хребтом і білі пелюстки торкаються води, плече Раджеша тепло тулиться до мого в сутінках.", en: "As the sun melts behind the dark pine ridge and white *kalyna* petals kiss the glowing lake, Rajesh leans his warm shoulder peacefully against mine." }
      ],
      cold: ["Раджеш тихо підводиться з лавки, вклоняючись вечірній воді: «Ходімо, Петре».", "Rising quietly from the bench with a gentle nod toward the water, Rajesh murmurs: \"Very well, Petro. Let us go.\""]
    }
  ].forEach(regVenueDate);
})();
