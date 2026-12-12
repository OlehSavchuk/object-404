// LATE-CAMPAIGN EVENING TEA & SUNDAY VENUE REVISITS EXPANSION MODULE
// Upgrades weekday_extra_tea (12 characters x 7 bespoke late-campaign beats) and all 15 Sunday revisit /
// city-date / Kalyna Shore scenes (6 companion-voiced beats each) in full bilingual (UK/EN) literary prose.

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  // Hidden preference matrix preserved 100% identically to story_deep_expansion.js
  const VENUE_STYLE = {
    dancefloor: { bold: ["valeria", "darya", "klava", "nino"], shy: ["sofiya", "marta", "gena", "rajesh"] },
    photo_atelier: { playful: ["klava", "nino", "rajesh", "marta"], tender: ["valeria", "sofiya", "darya", "gena"] },
    chess_park: { serious: ["valeria", "marta", "gena", "rajesh"], rowdy: ["darya", "klava", "nino", "sofiya"] },
    shooting_gallery: { competitive: ["valeria", "darya", "gena", "marta"], sweet: ["sofiya", "klava", "nino", "rajesh"] }
  };

  // Grammatical & pronoun helper for seamless Ukrainian declensions and English pronouns across all 8 romance partners
  const P_META = {
    valeria: {
      ukNom: "Валерія", ukGen: "Валерії", ukDat: "Валерії", ukAcc: "Валерію", ukIns: "Валерією",
      f: true, en: "Valeria", subj: "she", obj: "her", poss: "her", Subj: "She", Poss: "Her"
    },
    sofiya: {
      ukNom: "Софія", ukGen: "Софії", ukDat: "Софії", ukAcc: "Софію", ukIns: "Софією",
      f: true, en: "Sofiya", subj: "she", obj: "her", poss: "her", Subj: "She", Poss: "Her"
    },
    darya: {
      ukNom: "Дар'я", ukGen: "Дар'ї", ukDat: "Дар'ї", ukAcc: "Дар'ю", ukIns: "Дар'єю",
      f: true, en: "Darya", subj: "she", obj: "her", poss: "her", Subj: "She", Poss: "Her"
    },
    marta: {
      ukNom: "Марта", ukGen: "Марти", ukDat: "Марті", ukAcc: "Марту", ukIns: "Мартою",
      f: true, en: "Marta", subj: "she", obj: "her", poss: "her", Subj: "She", Poss: "Her"
    },
    klava: {
      ukNom: "Клава", ukGen: "Клави", ukDat: "Клаві", ukAcc: "Клаву", ukIns: "Клавою",
      f: true, en: "Klava", subj: "she", obj: "her", poss: "her", Subj: "She", Poss: "Her"
    },
    nino: {
      ukNom: "Ніно", ukGen: "Ніно", ukDat: "Ніно", ukAcc: "Ніно", ukIns: "Ніно",
      f: true, en: "Nino", subj: "she", obj: "her", poss: "her", Subj: "She", Poss: "Her"
    },
    gena: {
      ukNom: "Гена", ukGen: "Гени", ukDat: "Гені", ukAcc: "Гену", ukIns: "Геною",
      f: false, en: "Gena", subj: "he", obj: "him", poss: "his", Subj: "He", Poss: "His"
    },
    rajesh: {
      ukNom: "Раджеш", ukGen: "Раджеша", ukDat: "Раджешу", ukAcc: "Раджеша", ukIns: "Раджешем",
      f: false, en: "Dr. Rajesh", subj: "he", obj: "him", poss: "his", Subj: "He", Poss: "His"
    }
  };

  function resolvePartner(st, fallbackId) {
    const pid = (st && st.selectedDatePartner) || fallbackId || "valeria";
    const m = P_META[pid] || P_META.valeria;
    return { pid: P_META[pid] ? pid : "valeria", m };
  }

  // ===========================================================================
  // 1. LATE-CAMPAIGN EVENING TEA (12 CHARACTERS x 7 BESPOKE BEATS = 84 BEATS)
  // ===========================================================================
  function buildExtraTeaLines(cid, beat1Effects) {
    switch (cid) {
      case "valeria":
        return [
          {
            bg: "office",
            item: "ribs",
            effects: beat1Effects,
            protagMood: L("Пізній візит", "Midnight Calling"),
            stage: { center: { char: "valeria", mood: L("Без офіційної маски", "Guard Softened"), emote: "☕" } },
            text: L(
              "Далеко за північ у кабінеті кураторки Об'єкта-404 гасне верхня люстра, лишаючи тільки тепле бурштинове коло настільної лампи. На краю дубового столу тихо шурхотить на півгучності рентген-платівка, а поруч із латунною лінійкою Кравчука парують дві склянки міцного чаю у срібних підсклянниках.",
              "Well past midnight in the Object-404 overseer's office, the harsh ceiling chandelier is dark, leaving only the warm amber pool of a brass desk lamp. At the corner of the oak desk an X-ray jazz disc whispers at half-volume while two glasses of strong tea steam in silver podstakanniks beside Kravchuk's brass slide rule."
            )
          },
          {
            stage: { center: { char: "valeria", mood: L("Тиха втома", "Unbuttoned Poise"), emote: "🕯️" } },
            text: L(
              "Валерія все ще у своєму темному приталеному однострої держбезпеки, проте верхній гачок суворого коміра нарешті розстебнутий, а дві сріблясто-русяві коси м'яко лежать поверх кітеля. Вона відкладає червоне цензорське перо й обома долонями обіймає гаряче скло.",
              "Valeria still wears her tailored dark state-security uniform, yet the top hook of her rigid collar stands unfastened at last, twin silver-blonde braids resting loosely across her tunic. Setting aside her red censor's fountain pen, she cradles the hot tea glass in both palms."
            )
          },
          {
            speaker: "valeria",
            stage: { center: { char: "valeria", mood: L("Щире зізнання", "Quiet Confession"), emote: "✨" } },
            text: L(
              "«Пів року тому, Петре, я склала б рапорт у трьох примірниках за саму спробу занести платівку \"на ребрах\" за цей поріг, — негромко каже вона, не відводячи смарагдових очей. — А тепер ловлю себе на тому, що чекаю одинадцятої вечора, коли коридор порожніє і можна просто дихати».",
              "\"Six months ago, Petro, I would have drafted a triplicate reprimand for the mere attempt to carry a bone-music disc across this threshold,\" she murmurs, emerald eyes steady on mine. \"Now I catch myself watching the clock for eleven, when the corridor empties and I am finally allowed to breathe.\""
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Тепла київська іронія", "Gentle Kyiv Warmth"),
            text: L(
              "«Навіть найсуворішій комендантці фортеці інколи потрібен чай без понятих і протоколу, Валеріє Михайлівно», — лагідно відповідаю я, присуваючи до її блюдця грудочку колотого рафінаду й розгорнутий журнал теплових поправок реактора.",
              "\"Even the strictest fortress commander deserves a glass of tea without witnesses or carbon paper, Valeria Mikhailovna,\" I reply gently, nudging a lump of split loaf sugar toward her saucer beside the open thermal-correction ledger."
            )
          },
          {
            speaker: "valeria",
            stage: { center: { char: "valeria", mood: L("Легкий рум'янець", "Faint Rose Blush"), emote: "💗" } },
            text: L(
              "Ледь помітний рожевий рум'янець торкається її вилиць. Не читаючи полів, Валерія бере зі стосу черговий анонімний донос і спокійно кидає його у піддувало самовара: «Там знову скаржилися, що у вашій залі вечорами пахне кардамоном і свободою. Вважайте, що доказ випарувався».",
              "A delicate rose tint touches her cheekbones. Without reading the margins, Valeria lifts an unsigned informant slip from her inbox and drops it calmly into the samovar firebox. \"Another complaint that your hall smells of cardamom and liberty after hours. Consider the evidence vaporized.\""
            )
          },
          {
            stage: { center: { char: "valeria", mood: L("Злагоджена робота", "Trusted Partnership"), emote: "📋" } },
            text: L(
              "Пліч-о-пліч над лампою ми звіряємо графік нічних перепусків і поправки свинцевого захисту «Бімби-1» — жодної фальшивої ноти між в'язнем-фізиком і майором, яка давно обрала совість замість страху.",
              "Shoulder to shoulder beneath the lamp, we cross-check next week's shift passes and Bimba-1's lead-shielding tolerances—not a single guarded note left between the prisoner-physicist and the Major who chose conscience over fear."
            )
          },
          {
            stage: { center: { char: "valeria", mood: L("Ніжне прощання", "Lingering Touch"), emote: "🌙" } },
            text: L(
              "Коли монастирський дзвін б'є північ, Валерія звично поправляє темні манжети, повертаючи собі бездоганну виправку, — але біля дверей її пальці на одну теплу мить затримуються на моєму зап'ясті: «Добраніч, Петре. Бережи себе до ранку».",
              "When the monastery bell strikes midnight, Valeria straightens her dark cuffs back into impeccable officer's poise—yet at the doorway her fingers linger warmly across my wrist for one heartbeat: \"Goodnight, Petro. Keep yourself safe till morning.\""
            )
          }
        ];

      case "sofiya":
        return [
          {
            bg: "lab",
            item: "ribs",
            effects: beat1Effects,
            protagMood: L("Вечірній затишок", "Quiet Sanctuary"),
            stage: { center: { char: "sofiya", mood: L("Лагідна усмішка", "Serene Warmth"), emote: "☕" } },
            text: L(
              "У тихому закутку біля теплообмінника важкої води пахне шипшиною, сушеним липовим цвітом і озоном. Під притишений шепіт рентген-джазу ми із Софією влаштовуємо наш пізній вечірній привал після всіх пройдених разом випробувань.",
              "In the sheltered alcove beside the heavy-water heat exchanger, the air carries wild rosehip, dried linden blossom, and faint ozone. To the hushed murmur of X-ray jazz, Sofiya and I settle in for our late-shift tea after every trial we have weathered side by side."
            )
          },
          {
            stage: { center: { char: "sofiya", mood: L("Біля зимового жасмину", "By Winter Jasmine"), emote: "🌸" } },
            text: L(
              "Біля її ліктя в глиняному горщику зеленіє врятований кущик кімнатного жасмину, а на лабораторному столі акуратно складені підсклянники й вишита серветка з блакитними волошками.",
              "Beside her elbow thrives a rescued clay pot of indoor jasmine, while our silver podstakannik glasses rest neatly atop a linen napkin stitched with tiny blue cornflowers."
            )
          },
          {
            speaker: "sofiya",
            stage: { center: { char: "sofiya", mood: L("Спомин про Харків", "Kharkiv Spring Memory"), emote: "✨" } },
            text: L(
              "«Знаєш, Петре, сьогодні мені цілий день згадувався наш Харків навесні тридцять п'ятого, — м'яко каже Софія, поправляючи круглі окуляри. — Як ми після семінарів в УФТІ бігли вниз Сумською до університетського саду, а білий абрикосовий і вишневий цвіт падав просто у відкриті конспекти».",
              "\"You know, Petro, all afternoon I kept remembering Kharkiv in the spring of thirty-five,\" Sofiya says softly, adjusting her round spectacles. \"How we used to hurry down Sumska Street from UFTI to the university gardens while white apricot and sour-cherry petals drifted right onto our open notebooks.\""
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Світла пам'ять", "Shared Homeland"),
            text: L(
              "«А в Києві в таку пору над Володимирською гіркою запалювалися свічки каштанів, і академік Кравчук відпускав нас із лекції на пів години раніше — \"слухати теорему травневого вітру\", — тепло усміхаюся я. — Поруч із тобою, Софіє, та весна нікуди не зникла».",
              "\"And in Kyiv around that week the chestnut candles lit up above Volodymyrska Hill, and Academician Kravchuk always dismissed seminar thirty minutes early 'to audit the May breeze,'\" I smile warmly. \"Beside you, Sofiya, that spring has never died.\""
            )
          },
          {
            speaker: "sofiya",
            stage: { center: { char: "sofiya", mood: L("Тиха ніжність", "Tender Devotion"), emote: "💗" } },
            text: L(
              "Її карі очі теплішають за скельцями окулярів. Вона обережно доливає мені гарячого шипшинового настою, обгорнувши ручку підсклянника полотняною хустинкою, щоб я не обпік пальці, і кладе поруч колонку бездоганно вивірених кривих розпаду.",
              "Her brown eyes glow behind her lenses. Wrapping a folded linen kerchief around the hot silver handle so I won't burn my fingers, she pours a fresh stream of rosehip tea and slides over a sheet of immaculately verified isotope-decay curves."
            )
          },
          {
            stage: { center: { char: "sofiya", mood: L("Турбота про людей", "Protective Precision"), emote: "📐" } },
            text: L(
              "Разом ми проходимо лінійкою по кожному рядку дозиметричного журналу — подвійна точність Софії знову дозволяє скоротити час перебування лаборантів біля активної зони майже на третину.",
              "Together we run the brass slide rule down every row of the dosimetry log—Sofiya's quiet precision once again trimming the junior assistants' exposure time near the active assembly by nearly a third."
            )
          },
          {
            stage: { center: { char: "sofiya", mood: L("Спокій у серці", "Peaceful Glow"), emote: "🌙" } },
            text: L(
              "Виходячи з притихлого ізотопного залу під високі монастирські склепіння, ми несемо в долонях це тихе харківсько-київське тепло, якого не здатні вистудити жодні уральські вітри.",
              "Walking out together beneath the vaulted monastery arches, we carry that quiet Kharkiv-and-Kyiv warmth in our palms—untouched by every frost and intrigue outside."
            )
          }
        ];

      case "darya":
        return [
          {
            bg: "courtyard",
            item: "ribs",
            effects: beat1Effects,
            protagMood: L("Братерський затишок", "Comradely Warmth"),
            stage: { center: { char: "darya", mood: L("Вечір без караулу", "Off-Duty Ease"), emote: "☕" } },
            text: L(
              "Під захищеною від вітру кам'яною аркадою монастирського двору парує великий солдатський термос, розливаючи міцний чай у срібні підсклянники, а в порожньому патронному ящику стиха муркоче кишеньковий патефон із рентген-платівкою.",
              "Beneath the wind-sheltered stone arcade of the monastery courtyard, a dented army thermos pours steaming tea into two silver podstakanniks while a pocket gramophone tucked inside an empty ammo crate purrs out muffled X-ray swing."
            )
          },
          {
            stage: { center: { char: "darya", mood: L("Різьблення по березі", "Whittling Birchwood"), emote: "🪵" } },
            text: L(
              "Шестифутова сержантка Дар'я Громова сидить на дубовій лаві з накинутим на широкі плечі кожушком і вправно, мов ювелір, вистругує сталінградським фінським ножем гладеньку березову ложку.",
              "Six-foot Sgt. Darya Gromova sits atop a heavy timber bench with her sheepskin coat draped loose across her broad shoulders, deftly whittling a smooth birchwood soup spoon with her Stalingrad trench knife."
            )
          },
          {
            speaker: "darya",
            stage: { center: { char: "darya", mood: L("Несподівана лагідність", "Shy Craftsmanship"), emote: "✨" } },
            text: L(
              "«Дід у мене під Воронежем теслею був, товаришу головний фізику, — здуває Даша золотаву стружку з ложки, ледь червоніючи під світлими кучерями. — Коли руки цілий день зброю чи свинцеві цеглини тримають, увечері хочеться вирізати щось таке, чим людей годують, а не калічать».",
              "\"My granddad down near Voronezh was a master carpenter, Comrade Chief Physicist,\" Dasha says, blowing golden curls of shavings off the spoon bowl with a shy flush beneath her pale curls. \"After hauling rifles and eighty-kilo lead bricks all day, it feels good making something meant to feed folks instead.\""
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Шляхетна турбота", "Chivalrous Care"),
            text: L(
              "«Кривизна черпака виведена точніше за лопатку парової турбіни, Дашо», — серйозно оцінюю я роботу інженерним оком, а тоді знімаю свій теплий вовняний шарф і дбайливо обмотую її відкриті зап'ястя від вечірнього протягу.",
              "\"The curvature of that bowl is truer than a steam-turbine blade, Dasha,\" I judge with solemn engineering appreciation—before slipping off my warm wool scarf and wrapping it gently around her bare wrists against the evening draft."
            )
          },
          {
            speaker: "darya",
            stage: { center: { char: "darya", mood: L("Червона мов мак", "Crimson Stutter"), emote: "💗" } },
            text: L(
              "Дар'я ледь не випускає ложку й спалахує аж до кінчиків вух: «Т-товаришу Болбочан! Червоноармійський сержант протягів не боїться! Я ж на морозі гирі жонглюю!..» — проте шарфа не розмотує ні на міліметр, лише глибше ховає під нього долоні.",
              "Darya nearly drops the spoon, turning bright tomato-crimson to the tips of her ears: \"C-Comrade Bolbochan! A Red Army sergeant doesn't catch chills from a breeze! I juggle kettlebells in blizzards!\"—yet she doesn't unwrap the scarf a single millimeter, tucking her knuckles deeper inside."
            )
          },
          {
            stage: { center: { char: "darya", mood: L("Гордий подарунок", "Proud Gift"), emote: "⭐" } },
            text: L(
              "Відпивши гарячого чаю, вона урочисто простягає мені готову березову ложку з крихітною вирізьбленою зірочкою на держаку, а потім однією рукою підхоплює мій важкий ящик калібрувальних пластин, щоб занести до лабораторії.",
              "After a long sip of steaming tea, she proudly presents me with the finished birch spoon—stamped with a tiny carved star on the handle—and hoists my heavy crate of calibration plates under one arm as if it weighed less than a loaf of rye."
            )
          },
          {
            stage: { center: { char: "darya", mood: L("Сяюча усмішка", "Radiant Salute"), emote: "🌙" } },
            text: L(
              "Біля освітлених дверей корпусу Даша козиряє мені з такою відкритою, щасливою усмішкою, що навіть похмурі кам'яні мури шарашки здаються затишним домом.",
              "Beneath the laboratory lantern Dasha snaps an off-duty salute with a grin so open and radiant that even the grim stone walls of Object-404 feel safe and warm."
            )
          }
        ];

      case "marta":
        return [
          {
            bg: "lab",
            item: "ribs",
            effects: beat1Effects,
            protagMood: L("Нічна алхімія", "Midnight Alchemy"),
            stage: { center: { char: "marta", mood: L("Майстриня сифона", "Percolator Maestro"), emote: "☕" } },
            text: L(
              "Високо на хорах високовольтної галереї мідні котушки відкидають фіалкові тіні, тихо потріскує рентгенівський свінг, а посеред верстака булькає гордість Марти — скляний вакуумний сифон-перколятор, зібраний із колб і годинникових клапанів.",
              "High up in the choir-loft voltage gallery, copper coils cast violet shadows while X-ray swing crackles softly and Marta's pride and joy bubbles on the workbench: a glass vacuum tea-and-chicory percolator built from laboratory flasks and clockwork valves."
            )
          },
          {
            stage: { center: { char: "marta", mood: L("Празька точність", "Clockmaker Focus"), emote: "⚙️" } },
            text: L(
              "Марта «Фрау Бліц» Ліндеманн сидить на дерев'яному ящику, зсунувши латунні окуляри на скуйовджений чубчик, і крихітною викруткою підкручує голчастий регулятор полум'я з точністю празького годинникаря.",
              "Marta 'Frau Blitz' Lindemann perches atop a packing crate with her brass goggles pushed high into her tousled hair, adjusting the burner's needle valve with a watchmaker's screwdriver."
            )
          },
          {
            speaker: "marta",
            stage: { center: { char: "marta", mood: L("Тиха ностальгія", "Prague Memory"), emote: "✨" } },
            text: L(
              "«Не смійся, Петре, але при дев'яноста шести градусах цей клапан цокає точнісінько як татів регулятор маятника в нашій майстерні біля Карлового мосту, — несподівано тихо, без жодного пафосу каже вона. — Коли в Празі гасили світло, мама варила корицевий чай, а тато казав, що чесний механізм переживе будь-яку імперію».",
              "\"Don't laugh, Petro, but at ninety-six degrees this valve ticks with the exact cadence of Papa's pendulum regulator in our shop near Charles Bridge,\" she says softly, all apocalyptic theatrics forgotten. \"During Prague blackouts Mama brewed cinnamon tea while Papa promised that honest clockwork outlives every empire.\""
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Щире захоплення", "Fond Respect"),
            text: L(
              "Я легенько цокаюся срібним підсклянником об її мірну склянку «Пірекс»: «Твій батько пишався б тобою, Марто. Без твого празького слуху до гармонік наш циклотрон давно розніс би пів монастиря».",
              "I clink my silver podstakannik gently against her graduated Pyrex beaker: \"Your father would be extraordinarily proud, Marta. Without your Prague ear for harmonics, our cyclotron would have rattled half this monastery apart months ago.\""
            )
          },
          {
            speaker: "marta",
            stage: { center: { char: "marta", mood: L("Грайливий тріумф", "Playful Brilliance"), emote: "⚡" } },
            text: L(
              "Марта миттю схоплюється в улюблену оперну позу: «Природно! Смертна ентропія тремтить перед електродинамікою Ліндеманн—Болбочана!» — а вже за секунду пирскає сміхом, ховаючи коліна під поли білого халата.",
              "Marta instantly strikes her favorite operatic pose—\"Naturally! Mortal entropy trembles before Lindemann-Bolbochan electrodynamics!\"—before bursting into a giggle and tucking her knees inside her oversized white lab coat."
            )
          },
          {
            stage: { center: { char: "marta", mood: L("Спільний розрахунок", "Harmonic Insight"), emote: "📐" } },
            text: L(
              "На звороті старого конденсаторного графіка ми вдвох накидаємо елегантну поправку демпфування котушок, завчасно гасячи паразитний резонанс перед ранковою зміною.",
              "On the back of an old condenser chart, the two of us sketch an elegant coil-damping correction, snuffing out a parasitic resonance drift well ahead of morning shift."
            )
          },
          {
            stage: { center: { char: "marta", mood: L("Сонне тепло", "Drowsy Peace"), emote: "💗" } },
            text: L(
              "Поки сифон стиха буркоче на малому вогні, Марта довірливо спирається щокою об моє плече, розглядаючи блакитні відблиски Черенкова на склепінні, мов зорі празького планетарію.",
              "As the glass percolator settles to a gentle purr, Marta rests her cheek briefly against my shoulder, watching cyan Cherenkov reflections shimmer across the vaulted ceiling like a miniature Prague planetarium."
            )
          }
        ];

      case "klava":
        return [
          {
            bg: "boiler",
            item: "ribs",
            effects: beat1Effects,
            protagMood: L("Підпільний свінг", "Speakeasy Solace"),
            stage: { center: { char: "klava", mood: L("Одеський вечір", "Odesa After-Hours"), emote: "🎷" } },
            text: L(
              "За другим паровим котлом у теплому цегляному підземеллі червоно жевріє жар у топці. Клава опускає латунну голку патефона на бірюзовий рентгенівський знімок, і поміж труб розливається м'який довоєнний одеський свінг.",
              "Behind Boiler #2 in the warm brick sub-basement, amber coals glow deep inside the firebox. Klava lowers her brass gramophone needle onto a translucent turquoise chest X-ray, sending velvet pre-war Odesa swing curling among the steam pipes."
            )
          },
          {
            stage: { center: { char: "klava", mood: L("Королева інтендантства", "Quartermaster Grace"), emote: "☕" } },
            text: L(
              "Опершись об фанерний ящик із написом «КРИХКЕ», Клава Зайцева розливає у срібні підсклянники духмяний цейлонський чай із бергамотом і тонкими кружальцями лимона — диво, проведене повз три ревізії.",
              "Leaning back against a crate stenciled FRAGILE, Klava Zaitseva pours fragrant bergamot tea with thin lemon wheels into gleaming silver podstakanniks—a small miracle smuggled past three supply audits."
            )
          },
          {
            speaker: "klava",
            stage: { center: { char: "klava", mood: L("Спогад про Молдаванку", "Moldavanka Nostalgia"), emote: "✨" } },
            text: L(
              "«Чуєш цю сурдинку на трубі, Професоре? — її звичний лукавий прищур змінюється глибоким, тихим теплом. — Так грали у двориках на Молдаванці в серпні тридцять дев'ятого: білизна сохне під абрикосами, сусіди виносять чай на веранду, і ніхто не озирається на чорні \"емки\" біля воріт».",
              "\"Hear that muted trumpet solo, Professor?\" Her usual teasing wink softens into quiet warmth. \"That's how bands played in Moldavanka courtyards back in August thirty-nine—laundry swaying above apricot trees, neighbors sharing tea on the veranda, nobody watching the gate for black NKVD sedans.\""
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Глибока вдячність", "Heartfelt Toast"),
            text: L(
              "«За королеву того одеського дворика, яка зуміла перенести його тепло аж під уральські сніги, — підіймаю я склянку. — Без твоїх радіоламп і залізничних зведень з півночі, Клаво, ми б тут осліпли й задихнулися».",
              "\"To the Queen of that Odesa courtyard, who carried its warmth all the way beneath the Ural snows,\" I raise my glass. \"Without your radio tubes and northern rail dispatches, Klava, half of us would have suffocated in the dark.\""
            )
          },
          {
            speaker: "klava",
            stage: { center: { char: "klava", mood: L("Лагідна іронія", "Affectionate Tease"), emote: "💗" } },
            text: L(
              "«Тихше, Петре Миколайовичу, бо ще розпустите плітки, ніби Клавдія Зайцева розчулилася при виконанні службових махінацій», — муркоче вона, присуваючи до моєї склянки відкриту бляшанку згущеного молока.",
              "\"Careful, Petro Mykolayovych, or people will spread rumors that Klavdiya Zaitseva went sentimental in the middle of official contraband operations,\" she purrs, sliding an opened tin of sweet condensed milk beside my saucer."
            )
          },
          {
            stage: { center: { char: "klava", mood: L("Надійний тил", "Underground Ally"), emote: "📻" } },
            text: L(
              "Під рівне шипіння манометрів вона пошепки попереджає мене про дві зміни у графіку нічної варти й підписує накладну на котушку чистої міді для наших датчиків активної зони.",
              "Beneath the rhythmic hiss of steam gauges, she quietly briefs me on two upcoming guard-roster rotations and signs off a requisition slip for pure copper wire to shield our core sensors."
            )
          },
          {
            stage: { center: { char: "klava", mood: L("Одеський шарм", "Warm Farewell"), emote: "🌙" } },
            text: L(
              "Коли голка доходить до останньої доріжки, Клава торкається двома пальцями скроні з тією незрівнянною одеською усмішкою, від якої навіть у підвалі шарашки пахне південним морем.",
              "As the needle reaches the velvet run-out groove, Klava taps two fingers to her brow with an Odesa smile that makes the buried Ural boiler room smell faintly of a warm southern sea."
            )
          }
        ];

      case "nino":
        return [
          {
            bg: "kitchen",
            item: "ribs",
            effects: beat1Effects,
            protagMood: L("Вечір біля печі", "Hearthside Comfort"),
            stage: { center: { char: "nino", mood: L("Кахетинська гостинність", "Kakhetian Warmth"), emote: "☕" } },
            text: L(
              "У монастирській пекарні після відбою ще довго дихає жаром стара цегляна піч. На присипаному борошном краю дубового столу крутиться тихий рентген-джаз, а срібні підсклянники виблискують поруч із логарифмічною лінійкою.",
              "Long after lights-out in the monastery back-kitchen, the banked brick bread ovens breathe steady warmth. At the corner of a flour-dusted oak table an X-ray jazz disc turns softly while silver podstakanniks gleam beside my slide rule."
            )
          },
          {
            stage: { center: { char: "nino", mood: L("Горіхи з медом", "Toasting Walnuts"), emote: "🍯" } },
            text: L(
              "Мініатюрна Ніно Кіпіані, ставши навшпиньки біля чавунної плити, підсмажує на мідній пательні колоті волоські горіхи з краплею гірського чебрецевого меду, аж поки вся кухня не наповнюється осіннім духом Кахетії.",
              "Pint-sized Nino Kipiani stands on tiptoe beside the cast-iron range, tossing crushed walnuts with wild thyme honey in a copper pan until the whole bakery smells like an autumn evening in Kakheti."
            )
          },
          {
            speaker: "nino",
            stage: { center: { char: "nino", mood: L("Мудрість діда", "Grandfather's Proverb"), emote: "✨" } },
            text: L(
              "«Мій дідусь у Телаві завжди казав, Петре: дім без гостя — суха лоза, а друг, який п'є вечірній чай наодинці, несе подвійну зиму на плечах! — урочисто оголошує Ніно, ставлячи між нами глиняне блюдце з теплими медовими горіхами. — Їж гарячим, це справжнє козинакі!»",
              "\"My grandfather in Telavi always said, Petro: a house without guests is a dry vine, and a friend who drinks evening tea alone carries twice the winter on his shoulders!\" Nino declares proudly, setting a warm clay saucer of honey-toasted *gozinaki* walnuts between our glasses."
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Шляхетний тост", "Georgian-Style Toast"),
            text: L(
              "Хруснувши духмяним горіховим ласощем, я підіймаю гарячий чай за всіма правилами тбіліського застілля: «Тоді вип'ємо за хімікиню, чиє велике серце перетворило холодну казенну лабораторію на живий домашній вогонь, Ніно».",
              "Savoring a crisp amber walnut cluster, I raise my steaming tea in proper Tbilisi style: \"Then let us drink to the chemist whose fearless heart turned a cold prison laboratory into a living hearth, Nino.\""
            )
          },
          {
            speaker: "nino",
            stage: { center: { char: "nino", mood: L("Сяюча гордість", "Beaming Tbilisi Pride"), emote: "💗" } },
            text: L(
              "Ніно сяє від щастя, героїчно стримуючись, щоб не розгорнути о пів на дванадцяту тригодинний бенкет, — але все ж потайки запихає у кишеню мого піджака теплий згорток із сирним коржиком: «Це суворо для нічних інтегралів! І не сперечайся з тамадою!»",
              "Nino beams from ear to ear, heroically restraining herself from launching a three-hour midnight banquet—though she still slips a warm parcel of cheese-bread into my coat pocket: \"Strictly for late-night integrals! Never argue with the tamada!\""
            )
          },
          {
            stage: { center: { char: "nino", mood: L("Гостре око хіміка", "Razor-Sharp Chemist"), emote: "🧪" } },
            text: L(
              "Між ковтками чаю її бездоганне око аналітика миттєво вихоплює в моєму журналі осадження важких солей зайву стадію промивання, заощаджуючи ранковій зміні дві години титрування.",
              "Between sips of tea, her razor-sharp analytical eye immediately spots a redundant wash step in our heavy-salt precipitation ledger, saving tomorrow's shift two full hours of titration."
            )
          },
          {
            stage: { center: { char: "nino", mood: L("Теплий дзвін скла", "Sweet Goodnight"), emote: "🌙" } },
            text: L(
              "Витерши краплинку меду з кутика губ, Ніно дзвінко цокається своєю склянкою об мою — маленька на зріст, але безмежна у своїй вірності й теплі.",
              "Brushing a speck of honeyed sugar from the corner of her lip, Nino clinks her tea glass brightly against mine—four-foot-eleven in stature, boundless in loyalty and warmth."
            )
          }
        ];

      case "gena":
        return [
          {
            bg: "lab",
            item: "ribs",
            effects: beat1Effects,
            protagMood: L("Наставницька гордість", "Mentor's Pride"),
            stage: { center: { char: "gena", mood: L("Спокійна зосередженість", "Humble Focus"), emote: "☕" } },
            text: L(
              "Біля кутової грифельної дошки притихлого вечірнього залу крейдяний пил повільно золотиться у світлі настільної лампи. На краю катедри парують дві склянки чаю у срібних підсклянниках, а рентгенівська платівка неголосно виводить м'який фортепіанний свінг.",
              "Beside the corner slate blackboard of the quieted evening hall, chalk dust drifts like gold pollen through the desk lamp's beam. Two glasses of tea steam in silver podstakanniks beside the lectern while an X-ray record murmurs soft piano swing."
            )
          },
          {
            stage: { center: { char: "gena", mood: L("Уважна перевірка", "Careful Verification"), emote: "📐" } },
            text: L(
              "Двадцятитрирічний аспірант Гена П'ятаков стоїть перед трьома стовпчиками крайових інтегралів дифузії нейтронів — уже не ляскаючи по дошці з гучною бравадою, як восени, а вдумливо й чесно перевіряючи кожну границю.",
              "Twenty-three-year-old Aspirant Gena Pyatakov stands before three columns of neutron-diffusion boundary integrals—no longer slapping the slate in loud Dunning-Kruger bravado as he did in autumn, but methodically verifying every limit with quiet humility."
            )
          },
          {
            speaker: "gena",
            stage: { center: { char: "gena", mood: L("Щира усмішка", "Unguarded Smile"), emote: "✨" } },
            text: L(
              "Обернувшись, коли я ставлю гарячий чай біля його ліктя, Гена трохи шаріється, але всміхається без жодної захисної колючості: «Поглянь на дванадцятий рядок, Петре! Я сам спіймав зміну знака у функції Бесселя на границі сфери — ще до того, як кликати тебе!»",
              "Turning when I set a steaming glass beside his elbow, Gena flushes slightly yet smiles without a trace of defensive armor: \"Look at line twelve, Petro! I caught the sign flip on the spherical Bessel boundary term all by myself before calling you over!\""
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Справжнє визнання", "Earnest Approval"),
            text: L(
              "Я проводжу візиром латунної лінійки Кравчука вздовж його викладки й схвально киваю: «Бездоганно, Гено. Жодного підгону під відповідь — чиста, зріла робота справжнього фізика-теоретика».",
              "I slide the cursor of Kravchuk's brass rule down his derivation and nod with genuine respect: \"Spotless, Gena. Not a single shortcut or fudged constant—clean, mature theoretical physics.\""
            )
          },
          {
            speaker: "gena",
            stage: { center: { char: "gena", mood: L("Тихе полегшення", "Quiet Relief"), emote: "💗" } },
            text: L(
              "Гена глибоко видихає, немов знімаючи з плечей невидимий тягар, і гріє забруднені крейдою пальці об підсклянник: «Дивно, Петре... Коли більше не треба щохвилини прикидатися всезнайком, щоб тебе не вигнали, в голові стає так ясно й тихо».",
              "Gena exhales deeply as though setting down an invisible burden, warming his chalk-dusted fingers around the silver holder: \"Funny thing, Petro... Once you stop pretending to know everything every second just so people won't throw you out, your whole mind turns clear and quiet.\""
            )
          },
          {
            stage: { center: { char: "gena", mood: L("Пліч-о-пліч біля дошки", "Side-by-Side Derivation"), emote: "📝" } },
            text: L(
              "Пліч-о-пліч біля дошки ми доводимо поправку вторинного теплового сповільнення, додаючи «Бімбі-1» надійний п'ятивідсотковий запас стійкості зовнішньої решітки.",
              "Side by side at the blackboard, mentor and junior colleague refine the secondary thermal-moderation curve, adding a clean five-percent stability margin to Bimba-1's outer lattice."
            )
          },
          {
            stage: { center: { char: "gena", mood: L("Доросла гідність", "Grown Confidence"), emote: "🌙" } },
            text: L(
              "Перед виходом Гена дбайливо витирає дошку вологою губкою й рівненько викладає свіжі брусочки крейди на ранок — виходячи з лабораторії вищим і спокійнішим за того хлопця, який колись боявся помилитися.",
              "Before locking up, Gena carefully wipes the slate clean with a damp sponge and lines up fresh sticks of chalk for morning—walking out taller and calmer than the frightened boy who arrived in October."
            )
          }
        ];

      case "rajesh":
        return [
          {
            bg: "lab",
            item: "ribs",
            effects: beat1Effects,
            protagMood: L("Літо посеред ночі", "Summer in Captivity"),
            stage: { center: { char: "rajesh", mood: L("Аромат кардамону", "Cardamom Chai Glow"), emote: "☕" } },
            text: L(
              "Біля стрілчастого монастирського вікна в теоретичному секторі пахне товченим зеленим кардамоном, корицею та гвоздикою: доктор Раджеш Чаттерджі томить на лабораторному триніжку густий масала-чай поруч із тихою рентген-платівкою.",
              "Beside the Gothic lancet window of the theory alcove, crushed green cardamom, cinnamon bark, and cloves perfume the air as Dr. Rajesh Chatterjee simmers rich masala chai atop a Bunsen tripod beside our softly spinning X-ray disc."
            )
          },
          {
            stage: { center: { char: "rajesh", mood: L("Калькуттське сонце", "Calcutta Sunshine"), emote: "✨" } },
            text: L(
              "Двометровий Радж високим бурштиново-вершковим струменем розливає пряний напій у наші срібні підсклянники, і його промениста усмішка вмить розганяє всі похмурі тіні уральської ночі.",
              "Six-foot-three Raj pours the frothy amber-creamy tea high into two silver podstakanniks, his radiant Calcutta smile banishing every shadow of the Ural night beyond the glass."
            )
          },
          {
            speaker: "rajesh",
            stage: { center: { char: "rajesh", mood: L("Слово Тагора", "Tagore's Verse"), emote: "📖" } },
            text: L(
              "Зігріваючи долоні об склянку, Радж стиха читає бенгальською двовірш із «Ґітанджалі» Рабіндраната Тагора, а тоді м'яко перекладає: «\"Де розум не знає страху і голова піднята високо, де знання вільне, а світ не краяний вузькими тюремними стінами...\"»",
              "Warming his palms around the glass, Raj softly recites a Bengali couplet from Rabindranath Tagore's *Gitanjali*, then translates in a quiet baritone: \"'Where the mind is without fear and the head is held high; where knowledge is free, and the world has not been broken up into fragments by narrow walls...'\""
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Братній відгук", "Kindred Poetry"),
            text: L(
              "У відповідь я тихо проказую строфу Лесі Українки з «Contra spem spero!», дивуючись, як два вірші, написані за тисячі верст одне від одного — над Хуґлі та над Дніпром, — світяться тим самим незламним вогнем.",
              "In answer I recite a quiet stanza of Lesya Ukrainka's *Contra spem spero!*, marveling at how two poems written thousands of miles apart—beside the Hooghly and above the Dnipro—burn with the exact same defiant light."
            )
          },
          {
            speaker: "rajesh",
            stage: { center: { char: "rajesh", mood: L("Глибоке братерство", "Deep Brotherhood"), emote: "💗" } },
            text: L(
              "Темні очі Раджа тепло блищать. Утікши сюди від цинічних московських вербувальників, він шепоче: «У Москві нам повторювали слово \"дружба\" як гасло, Петре. Але справжню республіку чесної науки й людського серця, про яку мріяв учитель Бозе, я зустрів саме тут, із вами».",
              "Raj's dark eyes shine warmly. Having fled Moscow's covert political recruiters for this remote sanctuary, he whispers: \"In Moscow they chanted 'friendship of peoples' like a slogan, Petro. Yet the true republic of honest science and human conscience that Professor Bose dreamed of—I found it right here with you.\""
            )
          },
          {
            stage: { center: { char: "rajesh", mood: L("Статистика Бозе", "Quantum Harmony"), emote: "⚛️" } },
            text: L(
              "За другою порцією кардамонового чаю ми разом звіряємо поправки розсіяння Бозе—Ейнштейна для телеметрії керуючих стрижнів, прибираючи давній фоновий шум на осцилографі.",
              "Over second glasses of spiced cardamom chai, we cross-verify Bose-Einstein photon-scattering corrections on our control-rod telemetry, smoothing away a stubborn background noise spike."
            )
          },
          {
            stage: { center: { char: "rajesh", mood: L("Теплий намасте", "Peaceful Blessing"), emote: "🌙" } },
            text: L(
              "На прощання Радж складає долоні біля серця у тихому дружньому «намасте» — даруючи відчуття живого мусонного світанку посеред колючого дроту.",
              "At parting Raj presses his palms together near his heart in a quiet *namaste*—leaving the chill monastery hall warm as a monsoon sunrise."
            )
          }
        ];

      case "ostap":
        return [
          {
            bg: "barracks",
            item: "ribs",
            effects: beat1Effects,
            protagMood: L("Козацька твердь", "Unbowed Heritage"),
            stage: {
              left: { char: "ostap", mood: L("Хранитель «Слова»", "Keeper of 'Slovo'"), emote: "📖" },
              right: { char: "taras", mood: L("Фронтова витримка", "Frontline Grit"), emote: "☕" }
            },
            text: L(
              "Біля розжареної чавунної «буржуйки» у кутку барака 312-го батальйону міцний чай парує у підсклянниках поруч із тонкими аркушами цигаркового самвидаву, а на перевернутому ящику стиха крутиться рентгенівська платівка.",
              "Around the glowing cast-iron potbelly stove in the 312th Battalion barracks corner, strong tea steams in silver holders beside translucent onion-skin samizdat sheets while an X-ray disc spins softly atop an upturned supply crate."
            )
          },
          {
            stage: {
              left: { char: "ostap", mood: L("Тиха шляхетність", "Gentle Scholar"), emote: "👓" },
              right: { char: "taras", mood: L("Полтавська гостинність", "Poltava Hospitality"), emote: "🍞" }
            },
            text: L(
              "Професор Остап Коваленко протирає скельця дротяних окулярів над свіжопереписаним харківським сонетом, а вусатий старшина Тарас Чумак неквапливо крає житній окраєць і зубчики часнику до нашого вечірнього чаю.",
              "Prof. Ostap Kovalenko polishes his wire-rimmed spectacles above a freshly copied Kharkiv sonnet while mustachioed Starshina Taras Chumak slices dark monastery rye and salted garlic cloves for the table."
            )
          },
          {
            speaker: "ostap",
            stage: {
              left: { char: "ostap", mood: L("Жива пам'ять", "Living Memory"), emote: "🕯️" },
              right: { char: "taras", mood: L("Уважна шана", "Solemn Respect"), emote: "" }
            },
            text: L(
              "«У будинку \"Слово\" на Червоних Письменників, Петре, ми з Миколою Кулішем і Курбасом так само сиділи за пізнім чаєм до третіх півнів, — лагідно згадує професор Остап. — Куліш казав: доки хоч двоє українців пам'ятають живий рядок і сміються без страху — жоден етап нас не стер».",
              "\"Back in Kharkiv's *Slovo* House, Petro, Mykola Kulish, Les Kurbas, and I used to sit over weak midnight tea until third cockcrow just like this,\" Prof. Ostap recalls gently. \"Kulish always said: so long as two Ukrainians remember a living line of verse and laugh without fear, no prison transport has erased us.\""
            )
          },
          {
            speaker: "taras",
            stage: {
              left: { char: "ostap", mood: L("Тихий кивок", "Quiet Nod"), emote: "" },
              right: { char: "taras", mood: L("Дніпровський гарт", "Dnipro Resilience"), emote: "🎖️" }
            },
            text: L(
              "Старшина Чумак поважно киває під густими полтавськими вусами: «Істинно так, професоре. Під Букрином восени сорок третього, у крижаній дніпровській воді, хлопці-чорносвитники голіруч плоти один для одного тримали. Хто те плече відчув — того ніякий московський ревізор не зігне».",
              "Starshina Chumak nods solemnly beneath his thick Poltava mustache: \"Gospel truth, Professor. Crossing the icy Dnipro off Bukryn in autumn forty-three, village boys without proper kit held punctured rafts together with bare bleeding hands for their comrades. Once you've felt that shoulder beside you, no Moscow auditor will ever bend your spine.\""
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Незламна присяга", "Quiet Vow"),
            text: L(
              "Я цокаюся гарячою склянкою між поетом Розстріляного відродження і фронтовим старшиною: «Доки ми тут тримаємо одне одного, друзі, ні слово \"Слова\", ні кров дніпровських переправ не підуть у забуття».",
              "I clink my steaming glass between the survivor of the Executed Renaissance and the Dnipro veteran: \"So long as we hold the line for one another here, brothers, neither *Slovo*'s poetry nor the blood of those river crossings will vanish into silence.\""
            )
          },
          {
            stage: {
              left: { char: "ostap", mood: L("Новий зошит", "Hidden Archive"), emote: "📕" },
              right: { char: "taras", mood: L("Надійна варта", "Perimeter Watch"), emote: "🛡️" }
            },
            text: L(
              "Остап ховає дві свіжі копії віршів у подвійну палітурку довідника з термодинаміки, а Чумак пошепки запевняє, що його хлопці з 312-го прикриють нічні підходи до лабораторії від нишпорок опервідділу.",
              "Ostap tucks two fresh carbon-copied poem sheets inside the hollow spine of a thermodynamics manual while Chumak quietly confirms his 312th sentries have our night laboratory approaches screened from snooping operatives."
            )
          },
          {
            stage: {
              left: { char: "ostap", mood: L("Тепле благословення", "Elder's Warmth"), emote: "✨" },
              right: { char: "taras", mood: L("Міцний потиск", "Firm Handshake"), emote: "🤝" }
            },
            text: L(
              "Повертаючись через темне подвір'я до корпусу, я відчуваю за спиною непохитний хребет старої України, що стоїть на сторожі нашої гідності.",
              "Crossing the dark courtyard back toward the reactor hall, I feel the unbreakable spine of old Ukraine standing quiet watch at our backs."
            )
          }
        ];

      case "lev":
        return [
          {
            bg: "lab",
            item: "ribs",
            effects: beat1Effects,
            protagMood: L("Розмова з Учителем", "Counsel with the Master"),
            stage: { center: { char: "lev", mood: L("Мудрий спокій", "Gentle Wisdom"), emote: "☕" } },
            text: L(
              "Під зеленим скляним абажуром у старшому теоретичному кабінеті парує чай із ромашкою у потертих срібних підсклянниках, а тихий регтайм із рентгенівської платівки м'яко пливе над стосами тензорних зошитів.",
              "Beneath a green-glass banker's lamp in the senior theory corner, chamomile-laced black tea steams in worn silver podstakanniks while soft ragtime piano from an X-ray disc drifts across stacks of tensor notebooks."
            )
          },
          {
            stage: { center: { char: "lev", mood: L("Люлька для роздумів", "Unlit Briar Pipe"), emote: "👓" } },
            text: L(
              "Шістдесятидворічний професор Лев Соломонович Бергер сидить у своєму старому в'язаному кардигані, задумливо крутячи в пальцях згаслу вересову люльку, яку тримає виключно для ясності думки.",
              "Sixty-two-year-old Prof. Lev Solomonovych Berger sits wrapped in his threadbare cardigan, thoughtfully turning the unlit briar pipe he keeps purely to anchor a chain of reasoning."
            )
          },
          {
            speaker: "lev",
            stage: { center: { char: "lev", mood: L("Совість науки", "Conscience of Physics"), emote: "🕯️" } },
            text: L(
              "«Дивлюся я на блакитне сяйво вашого бака, Петре, і згадую Геттінген двадцять сьомого року, — неголосно мовить професор Бергер. — Ми тоді були молоді й думали, що рівняння чистіші за політику. А життя навчило простої речі: формула не має власної совісті — уся її милість або жорстокість лежить у руках того, хто тримає крейду».",
              "\"Looking out toward the cyan glow of your tank, Petro, I think back to Göttingen in twenty-seven,\" Prof. Berger murmurs softly. \"We were young enough then to believe equations lived above politics. Life taught us a simpler truth: a formula possesses no conscience of its own—all its mercy or cruelty rests in the hands holding the chalk.\""
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Відверта довіра", "Unmasked Honesty"),
            text: L(
              "«Інколи ночами страшно схибити хоч на пів кроку між московськими комісіями й нашим київським фазовим ключем, Леве Соломоновичу, — щиро зізнаюся я єдиному наставникові, перед яким не потрібні жодні маски. — Ваше плече тримає всю цю залу в рівновазі».",
              "\"Some nights the tightrope between Moscow's inspection deadlines and our hidden Kyiv phase-key feels razor-thin, Lev Solomonovych,\" I admit honestly to the one elder mentor before whom no mask is ever required. \"Your steadiness holds this entire hall upright.\""
            )
          },
          {
            speaker: "lev",
            stage: { center: { char: "lev", mood: L("Батьківське тепло", "Fatherly Grace"), emote: "✨" } },
            text: L(
              "Добрі втомлені очі за окулярами збираються в теплі зморшки: «У Талмуді сказано, хлопчику мій: хто рятує одне життя — рятує цілий світ. Щотижня, коли ти бережеш цих молодих людей від етапу й водночас не даєш тиранам громовицю в руки, ти розв'язуєш найчеснішу задачу на землі».",
              "Kind, tired eyes crinkle warmly behind his lenses: \"In the Talmud it is written, my boy, that whoever saves a single human life saves an entire world. Every week you keep these young scholars out of Kolyma without placing a thunderbolt in tyrants' hands, you solve the noblest boundary problem on earth.\""
            )
          },
          {
            stage: { center: { char: "lev", mood: L("Магічний розчерк пера", "Effortless Tensor Craft"), emote: "✒️" } },
            text: L(
              "Двома легкими штрихами авторучки він підказує витончену симетрію власних значень, завдяки якій наш квартальний звіт виглядатиме для московських референтів монументально-науковим — не відкриваючи жодного небезпечного секрету.",
              "With two effortless strokes of his fountain pen, he points out an eigenvalue symmetry that makes our next quarterly report look monumentally dense to Moscow reviewers while surrendering nothing lethal."
            )
          },
          {
            stage: { center: { char: "lev", mood: L("Тиха гармонія", "Quiet Equilibrium"), emote: "🌙" } },
            text: L(
              "Ми допиваємо чай у мирній, майже батьківсько-синівській тиші, поки відкинутий академічними кар'єристами мудрець непомітно тримає моральний компас Об'єкта-404.",
              "We finish our tea in peaceful father-and-son silence as the blackballed genius Moscow snubbed quietly holds the moral compass of Object-404 true."
            )
          }
        ];

      case "bubnov":
        return [
          {
            bg: "lab",
            item: "ribs",
            effects: beat1Effects,
            protagMood: L("Щира приязнь", "Warm Comradeship"),
            stage: { center: { char: "bubnov", mood: L("Скарб із вольтметра", "Voltmeter Delicacy"), emote: "🥒" } },
            text: L(
              "За фанерною перегородкою облікового столу в глибині залу парує солодкий чай поруч із лінійкою Кравчука та тихою рентген-платівкою, а посеред столу стоїть порожній корпус списаного вольтметра, вистелений вощеним папером.",
              "Behind the supply-accounting partition at the rear of the hall, sweet hot tea steams beside Kravchuk's slide rule and a softly spinning X-ray disc—flanking an emptied voltmeter housing neatly lined with wax paper."
            )
          },
          {
            stage: { center: { char: "bubnov", mood: L("Горде частування", "Proudly Hosting"), emote: "😄" } },
            text: L(
              "Семен «Балаганов» Бубнов сяє від вуха до вуха, поблискуючи лисиною під лампочкою, і врочисто, мов музейні клейноди, викладає на стіл три хрусткі малосольні огірочки з кропом і часником із власного недоторканного запасу.",
              "Semyon 'Balaganov' Bubnov beams from ear to ear, bald crown gleaming under the bulb as he ceremoniously unveils three crisp, garlicky dill pickles from his most closely guarded emergency stash."
            )
          },
          {
            speaker: "bubnov",
            stage: { center: { char: "bubnov", mood: L("Зворушена щирість", "Touched Sincerity"), emote: "✨" } },
            text: L(
              "Клацнувши двома кісточками дерев'яної рахівниці для солідності, Семен раптом стишує голос: «Ви знаєте, Петре Миколайовичу... До того, як ми разом вистежували \"Сову\", на мене ж у конторах дивилися як на табуретку або анекдот. Ви перший у моєму житті сказали, що Семен Бубнов здатний на сміливу справу».",
              "Clicking two wooden abacus beads for emphasis, Semyon suddenly lowers his voice: \"You know, Petro Mykolayovych... Before our hunt for Agent 'Sova,' every institute treated me like a spare stool or a punchline. You were the first person in my whole life to trust Semyon Bubnov with something brave.\""
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Чесна шана", "Genuine Gratitude"),
            text: L(
              "Відкусивши хрусткого огірка просто перед гарячим ковтком чаю, я серйозно тисну його чорнильну долоню: «Без твоїх очей над накладними, Семене, половина нашої лабораторії пішла б по етапу наосліп. Ти наш головний вартовий тилу».",
              "Taking a crisp bite of dill pickle before a sip of hot tea, I shake his ink-stained hand squarely: \"Without your sharp eyes over those supply ledgers, Semyon, half this laboratory would have walked blindfolded into traps. You're the sentry guarding our rear.\""
            )
          },
          {
            speaker: "bubnov",
            stage: { center: { char: "bubnov", mood: L("Сльоза від хрону", "Suspiciously Misty"), emote: "🥹" } },
            text: L(
              "Семен гордо випинає вузькі груди й похапцем витирає підозріло вологе око рукавом сатинового нарукавника: «Ех, і лютий же хрін цього року в розсіл поклали, товаришу професоре! Аж до сліз прошибає уральський корінь!»",
              "Semyon puffs out his narrow chest with touching dignity and dabs a suspiciously misty eye against his satin oversleeve: \"Ah, fierce horseradish in the brine this season, Comrade Professor! Goes straight to a man's tear ducts!\""
            )
          },
          {
            stage: { center: { char: "bubnov", mood: L("Бухгалтерський фокус", "Ledger Sleight-of-Hand"), emote: "📒" } },
            text: L(
              "Озирнувшись на двері, він показує три майстерно переписані копірки накладних: там, де ми брали спецреактиви для нічних перевірок, для ревізорів значиться звичайнісіньке трансформаторне мастило.",
              "Glancing toward the corridor, he shows me three deftly routed carbon-copy vouchers: where we drew specialty reagents for midnight safety checks, external auditors will see nothing more exotic than routine transformer oil."
            )
          },
          {
            stage: { center: { char: "bubnov", mood: L("Щаслива рахівниця", "Happy Abacus"), emote: "🌙" } },
            text: L(
              "Лишаючи Семена щасливо мугикати собі під ніс мелодію регтайму над рахівницею, я вкотре переконуюся: справжня відвага проростає у найскромніших серцях, варто лише поставитися до людини з повагою.",
              "Leaving Semyon happily humming ragtime over his wooden abacus, I marvel once more at how courage blooms in the humblest hearts the moment a person is treated with dignity."
            )
          }
        ];

      case "cat":
        return [
          {
            bg: "lab",
            item: "ribs",
            effects: beat1Effects,
            protagMood: L("Котяча зміна", "Feline Night Watch"),
            stage: { center: { char: "cat", mood: L("На теплих лампах", "Atop Warm Tubes"), emote: "🐱" } },
            text: L(
              "Коли вечірня зміна розходиться по бараках, у високій монастирській залі лишаються тільки бурштинове світіння лампових стійок, склянка гарячого чаю біля лінійки Кравчука та оксамитове потріскування рентген-джазу.",
              "After the evening shift disperses to the dormitories, only the amber glow of vacuum-tube racks, a steaming glass of tea beside Kravchuk's slide rule, and the velvet crackle of X-ray jazz fill the vaulted monastery hall."
            )
          },
          {
            stage: { center: { char: "cat", mood: L("Королівський затишок", "Regal Loaf"), emote: "🧣" } },
            text: L(
              "Просто на найтеплішому кожусі тиратронного підсилювача велично дрімає Товариш Шредінгер — підібгавши пухнасті білі лапки під руді груди й поправивши крихітний в'язаний шарфик із українським орнаментом від Софії.",
              "Right atop the warmest thyratron amplifier chassis lounges Comrade Schrödinger—fluffy white paws tucked neatly beneath his ginger chest, Sofiya's tiny knitted Ukrainian-patterned scarf draped regally around his neck."
            )
          },
          {
            speaker: "cat",
            stage: { center: { char: "cat", mood: L("Інспекторське муркотіння", "Geiger-Cadence Purr"), emote: "✨" } },
            text: L(
              "Щойно я сідаю за креслярський стіл, Головний вусатий інспектор розплющує одне золотисте око й видає протяжне, басовите «Мррр-няв», яке ідеально збігається зі спокійним пульсом лічильника Гейгера — сорок вісім ударів на хвилину.",
              "The moment I pull up my stool, the Chief Feline Inspector opens one golden eye and emits a resonant, unhurried *'Mrrr-nyav'* synchronized to the exact peaceful forty-eight-clicks-per-minute cadence of the Geiger counter."
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Поважна доповідь", "Respectful Briefing"),
            text: L(
              "Я наливаю в порцелянове блюдце теплих вершків, прибережених зі столової, і легенько чухаю його за пухнастим вухом: «Доповідайте, товаришу інспекторе — чи спокійно сьогодні у склепах тисяча сімсот сімдесят п'ятого року?»",
              "I pour a porcelain saucer of warm cream saved from canteen rations and scratch gently behind his tufted ear: \"Report, Comrade Inspector—all quiet down in the 1775 vaults tonight?\""
            )
          },
          {
            speaker: "cat",
            stage: { center: { char: "cat", mood: L("Лапка редактора", "Editorial Paw"), emote: "🐾" } },
            text: L(
              "З аристократичною гідністю вилакавши вершки, Шредінгер м'яко зістрибує на моє креслення і твердо ставить пухнасту лапу просто поверх переускладненого члена байпасного клапана у рівнянні охолодження.",
              "Having lapped the cream with aristocratic precision, Schrödinger hops lightly onto my blueprint and plants one velvety paw squarely atop an over-complicated bypass-valve term in my cooling equation."
            )
          },
          {
            stage: { center: { char: "cat", mood: L("Наукове схвалення", "Quantum Endorsement"), emote: "⚛️" } },
            text: L(
              "Моргнувши двічі, я придивляюся під його лапу — якщо викинути цю зайву петлю зворотного тиску, гармонійна вібрація насосів упаде вдвічі! Клянуся Кравчуком, наш трохи фосфоресціюючий монастирський кіт редагує фізику краще за академіка Крутова.",
              "Blinking twice, I peer beneath his toes—eliminating that redundant back-pressure loop cuts pump harmonic vibration in half! By Kravchuk's slide rule, our slightly luminescent monastery cat edits physics infinitely better than Academician Krutov."
            )
          },
          {
            stage: { center: { char: "cat", mood: L("Теплий клубочок", "Purring Guardian"), emote: "💤" } },
            text: L(
              "Згорнувшись теплим рудим клубочком у мене на колінах, поки догоряє остання доріжка платівки, Товариш Шредінгер муркоче мов маленький дизель-генератор, охороняючи наш спокій аж до півночі.",
              "Curled into a warm ginger crescent across my knees as the X-ray record glides to its final groove, Comrade Schrödinger purrs like a miniature diesel generator, guarding our sanctuary till midnight."
            )
          }
        ];

      default:
        return buildExtraTeaLines("sofiya", beat1Effects);
    }
  }

  Object.assign(window.STORY_SCENES, {
    weekday_extra_tea: {
      chapter: () => L("ВЕЧІРНІЙ ЧАЙ ПІСЛЯ ЗМІНИ • ГЛИБОКА ДОВІРА", "LATE-SHIFT EVENING TEA • DEEP CAMARADERIE"),
      bg: "lab",
      music: "tender",
      clearStage: true,
      lines: (st) => {
        const cid = (st && st.flags && st.flags.extraTalkChar) || "sofiya";
        const isRom = !!(window.CHARACTERS && window.CHARACTERS[cid] && window.CHARACTERS[cid].romanceable);
        const affGain = isRom ? { [cid]: 8 } : {};
        const beat1Effects = {
          affection: affGain,
          bimba: 5,
          suspicion: -3,
          samizdat: !isRom ? 2 : 0,
          battalion: cid === "ostap" ? 6 : 0
        };
        return buildExtraTeaLines(cid, beat1Effects);
      },
      next: "week_after_weekday"
    },

    // =========================================================================
    // 2. CLASSIC SUNDAY REVISITS (6 SCENES x 6 COMPANION-VOICED BEATS = 36 BEATS)
    // =========================================================================
    revisit_river: {
      chapter: () => L("РІЧКА ЧУСОВА • НЕДІЛЬНИЙ ЧОВЕН ПІД БЕРЕЗАМИ", "CHUSOVAYA RIVER • SUNDAY ROWBOAT BENEATH THE BIRCHES"),
      bg: "river",
      music: "summer",
      clearStage: true,
      lines: (st) => {
        const { pid, m } = resolvePartner(st, "valeria");
        const voice = {
          valeria: L(
            "«Подивися на цю течію, Петре... Жодних перепусток, жодних грифів секретності — вода просто біжить куди хоче. Інколи я заздрю річці, а поруч із тобою сама вчуся так дихати».",
            "\"Look at this current, Petro... No passes, no secrecy stamps—the water simply runs free wherever it pleases. Beside you, I am finally learning how to breathe like that.\""
          ),
          sofiya: L(
            "«Ці плакучі берези й біле латаття біля комишів так нагадують Сіверський Донець під Змієвом... Здається, варто заплющити очі під сплеск весла — і ми вже вдома».",
            "\"These weeping birches and white water-lilies by the reeds look just like the Siverskyi Donets near Zmiiv... If I close my eyes to the dip of your oars, it feels as if we are already home.\""
          ),
          darya: L(
            "«Ех, товаришу професоре, дайте-но я хоч одне весло візьму! У вас розрахунок траєкторії, звісно, академічний, зате зі мною ми б уже до сусіднього повіту проти течії догребли!»",
            "\"Aw, Comrade Professor, let me take at least one oar! Your trajectory math is pure academy class, sure, but with my shoulders we'd row upstream clear into the next district!\""
          ),
          marta: L(
            "«Гідродинамічний парадокс! У лабораторії мій мозок генерує триста кіловольт на хвилину, а в цьому старому човні поруч із тобою всі котушки перемикаються на повний штиль».",
            "\"A hydrodynamic paradox! Inside the lab my brain arcs at three hundred kilovolts a minute, yet in this creaky rowboat beside you every coil drops straight into peaceful equilibrium.\""
          ),
          klava: L(
            "«Звісно, до Чорного моря й шаланд із кефаллю Чусовій ще рости й рости, Професоре, — але за такого штурмана за веслами я згодна підписати цю бухту як особистий курорт!»",
            "\"Granted, the Chusovaya still has a ways to go before it rivals the Black Sea, Professor—but with a navigator like you at the oars, I'll happily sign this cove off as our private resort!\""
          ),
          nino: L(
            "«Ой, яка кришталева вода, точнісінько як у гірській Алазані навесні! Я прихопила в кошику свіжі персики й лаваш — нумо причалимо он під тією вербою на королівський пікнік!»",
            "\"Oh, look how crystal-clear the water runs—just like the mountain Alazani in late spring! I tucked ripe peaches and warm lavash in my basket; let's moor beneath that willow for a royal picnic!\""
          ),
          gena: L(
            "«Знаєш, Петре, я раніше ніколи просто так у човні не катався — усе над підручниками сидів, боявся відстати. А тут дивишся на сонячні зайчики по воді й розумієш, заради чого взагалі варто жити».",
            "\"You know, Petro, I never once drifted in a rowboat growing up—always hunched over textbooks terrified of falling behind. Watching sunbeams dance across the ripples with you shows me what life is actually for.\""
          ),
          rajesh: L(
            "«У Калькутті на широкій Хуґлі човнярі співають довгі вечірні пісні *бхатіялі* під вітром, Петре. Тут сосни замість пальм, але спокій на воді поруч із другом звучить тією самою мовою».",
            "\"Back in Calcutta along the broad Hooghly, boatmen sing long *bhatiyali* river melodies to the evening breeze, Petro. Pines stand here instead of palms, yet peace upon the water speaks one language.\""
          )
        };
        return [
          {
            protagMood: L("Річковий вітерець", "River Breeze"),
            stage: { center: { char: pid, mood: L("Сонячне плесо", "Sunlit Cove"), emote: "🏞️" } },
            text: L(
              `На тихому бірюзовому повороті річки Чусової я відв'язую наш знайомий сосновий човен від дерев'яного причалу. Сині бабки торкаються прозорої води, а ${m.ukNom} з полегшенням підставляє обличчя теплому вітерцю з-під плакучих беріз.`,
              `Down at the quiet turquoise bend of the Chusovaya River, I untie our familiar pinewood rowboat from the timber pier. Sapphire dragonflies skim the clear shallows while ${m.en} turns ${m.poss} face gratefully toward the warm breeze beneath weeping birches.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Прохолодна течія", "Cool Mountain Current"), emote: "✨" } },
            text: L(
              `Вивівши човна на середину спокійного плеса, я кладу мокрі весла в кочети. Ми з ${m.ukIns} повільно пливемо крізь смарагдові віддзеркалення уральських скель, опустивши долоні просто у прохолодну гірську течію.`,
              `Rowing out to the middle of the mirror-bright reach, I rest the dripping oars across the locks. ${m.en} and I drift lazily through emerald cliff reflections, trailing our fingers directly through the cool mountain current.`
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Відкрите серце", "Unguarded Heart"), emote: "💗" } },
            text: voice[pid] || voice.valeria
          },
          {
            speaker: "bolbochan",
            protagMood: L("Тиха ніжність", "Gentle Tenderness"),
            text: L(
              "«Поки цей човен посеред річки, жоден наказ і жодна тривога сюди не допливуть», — лагідно кажу я, зриваючи біля мілководдя гілочку дикої річкової м'яти й подаючи через лавку.",
              "\"So long as this rowboat holds midstream, not a single decree or alarm can reach us,\" I answer softly, plucking a sprig of fragrant wild river mint near the shallows and offering it across the thwart."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Золоті брижі", "Golden Ripples"), emote: "☀️" } },
            text: L(
              `Сонце хилиться до верхівок сосен, перетворюючи дрібні брижі за кормою на розплавлений бурштин. Ми ділимо духмяний чай із похідної фляги й слухаємо, як хлюпоче вода об смоляні борти.`,
              `Low afternoon sun dips toward the pine crests, turning the wake astern into molten amber. Together we share fragrant tea from a field flask and listen to the gentle lap of water against tarred planks.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Мирний захід", "Sunset Serenity"), emote: "🌅" } },
            text: L(
              `Лише коли перші рожеві сутінки лягають на плесо, ми з ${m.ukIns} неквапливо повертаємо до пристані — несучи з собою тишу вільної води на весь наступний тиждень.`,
              `Only when the first rose twilight settles across the cove do ${m.en} and I row unhurriedly back to the pier—carrying the hush of free mountain water back with us for the week ahead.`
            )
          }
        ];
      },
      next: "week_end_step"
    },

    revisit_banya: {
      chapter: () => L("КЕДРОВА БАНЯ • БЕРЕЗОВА ПАРА Й САМОВАР", "CEDAR STEAM BANYA • BIRCH MIST & SILVER SAMOVAR"),
      bg: "banya",
      music: "tender",
      clearStage: true,
      lines: (st) => {
        const { pid, m } = resolvePartner(st, "valeria");
        const voice = {
          valeria: L(
            "«Мушу визнати неофіційно, Петре: після ста градусів кедрової пари навіть моя залізна дисципліна оголошує перемир'я. Налий-но ще пів склянки з липовим медом... це наказ».",
            "\"Off the record, Petro, I must concede that after a hundred degrees of cedar steam even state-security discipline declares a truce. Pour me another half-glass with linden honey... that is an order.\""
          ),
          sofiya: L(
            "«Як легко дихається після евкаліпту й молодого березового листя... Наче вся свинцева втома лабораторії змилася разом із парою, лишивши тільки тепло й тишу».",
            "\"How effortlessly one breathes after eucalyptus and young birch leaves... As if every ounce of leaden laboratory fatigue washed away with the steam, leaving nothing behind but warmth and quiet.\""
          ),
          darya: L(
            "«Оце пара була — справжній сибірський гарт! Хоча визнаю чесно, Петре: коли ти приготував оцей чай із малиновим листом у передбаннику, це приємніше за будь-який рекорд у парній!»",
            "\"Now that was proper steam—true front-line tempering! Though I'll admit straight out, Petro: coming out to tea brewed with wild raspberry leaf beside you beats any endurance record on the top bench!\""
          ),
          marta: L(
            "«Три хвилини на верхній полиці — мій абсолютний термодинамічний ліміт плавлення! Добре, що тут є холодний квас і твоє плече, бо Фрау Бліц перетворилася б на чисту плазму!»",
            "\"Three minutes on the upper cedar tier remains my absolute thermodynamic melting threshold! Thank heavens for chilled bread kvass and your steady shoulder, or Frau Blitz would have sublimated into pure plasma!\""
          ),
          klava: L(
            "«І ніяких перекручених стрілок на банному годиннику цього разу, Професоре — чесне одеське слово! Сьогодні мені не потрібен балаган, сьогодні мені достатньо самовара й твоєї компанії».",
            "\"Zero tampered banya schedule clocks tonight, Professor—my solemn Odesa word! Tonight I don't want chaos or schemes; tonight a purring samovar and your company are everything I asked for.\""
          ),
          nino: L(
            "«У Тбілісі в сірчаних лазнях Абанотубані після пари завжди п'ють гарячий чай із кизиловим варенням! Ось, покуштуй ложечку — бачиш, як одразу очі засвітилися!»",
            "\"Back in Tbilisi's Abanotubani bathhouses we always follow deep steam with piping-hot tea and tart cornelian-cherry preserves! Try a spoonful—see how brightly your eyes light up at once!\""
          ),
          gena: L(
            "«Ух, голова після березового віника така світла й невагома, ніби всі зайві думки випарувалися крізь комин! І чого я раніше думав, що відпочивати у неділю — це марнувати час?»",
            "\"Whew—my head feels so light and clear after birch steam, as if every tangled worry floated straight out the chimney! Why on earth did I ever think resting on a Sunday was wasted study time?\""
          ),
          rajesh: L(
            "«Дивовижна північна традиція, Петре! Зовні крижаний вітер над соснами, а всередині кедрового зрубу — тропічне мусонне літо й аромат березового гаю після грози!»",
            "\"What a marvelous northern tradition, Petro! Outside the pine wind bites cold, yet inside these fragrant cedar logs lives full tropical monsoon warmth and the scent of a birch grove after thunder!\""
          )
        };
        return [
          {
            item: "venik",
            protagMood: L("Легка пара", "Fresh from Steam"),
            stage: { center: { char: pid, mood: L("Після легкої пари", "Rosy After Steam"), emote: "♨️" } },
            text: L(
              `Розпашілі й оновлені після густої березової пари, ми з ${m.ukIns} виходимо у просторий кедровий передбанник. Вологі смарагдові листочки віника пахнуть літнім лісом, а евкаліптовий туман м'яко клубочиться навколо мідного ліхтаря.`,
              `Flushed and renewed after fragrant birch steam, ${m.en} and I step out into the spacious cedar anteroom. Damp emerald leaves on the birch *venik* breathe summer woodland while eucalyptus mist curls softly past the brass lantern.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Дзвін підсклянників", "Samovar Glow"), emote: "☕" } },
            text: L(
              "На широкій тесаній лаві біля пузатого самовара вже парують дві склянки темного трав'яного чаю у срібних підсклянниках поруч із глечиком прохолодного хлібного квасу та чистими вишитими рушниками.",
              "Atop the broad hewn bench beside a gleaming brass samovar, two glasses of dark herbal tea steam in silver podstakanniks alongside a frosted pitcher of bread kvass and folded embroidered *rushnyk* towels."
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Щира посмішка", "Relaxed Warmth"), emote: "💗" } },
            text: voice[pid] || voice.valeria
          },
          {
            speaker: "bolbochan",
            protagMood: L("Спокійна радість", "Contented Toast"),
            text: L(
              `«З легкою парою! У хорошому товаристві кедрова баня лікує душу краще за всі аптеки Уралу», — усміхаюся я, дзвінко цокаючись срібним підсклянником об склянку ${m.ukGen}.`,
              `"To good steam! In the right company, a cedar banya mends the spirit better than every pharmacy in the Urals," I smile, clinking my silver holder brightly against ${m.en}'s glass.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Кедровий затишок", "Cedar Hush"), emote: "✨" } },
            text: L(
              "За маленьким запітнілим віконцем шумить вітер у верховітті сосен, а всередині дерев'яного зрубу панує сонне бурштинове тепло, у якому не хочеться поспішати жодним словом.",
              "Beyond the small misted windowpane pine boughs rustle in the evening wind, while inside the timber walls a drowsy amber hush settles around us, unhurried and deeply safe."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Дорогою додому", "Warm Walk Back"), emote: "🌙" } },
            text: L(
              `Закутавшись по самі вуха у теплі шарфи, щоб не розгубити банний жар на вечірній стежці, ми з ${m.ukIns} пліч-о-пліч повертаємося до монастирської брами з легкими, зігрітими серцями.`,
              `Bundled up to our ears in wool scarves to guard that cedar glow along the twilight path, ${m.en} and I walk shoulder to shoulder back toward the monastery gate with light, quiet hearts.`
            )
          }
        ];
      },
      next: "week_end_step"
    },

    revisit_cafe: {
      chapter: () => L("КАФЕ «МОРОЗИВО» • НАШ УЛЮБЛЕНИЙ СТОЛИК", "CAFÉ 'MOROZHENOYE' • OUR FAVORITE CORNER TABLE"),
      bg: "cafe",
      music: "jazz",
      clearStage: true,
      lines: (st) => {
        const { pid, m } = resolvePartner(st, "valeria");
        const voice = {
          valeria: L(
            "«Тільки не дивися на мене так тріумфально, Болбочан... Якщо буфетниця вже запам'ятала, що я беру подвійний вишневий сироп і заварний еклер — це суто її професійна пам'ять, а не моя слабкість до солодкого».",
            "\"Wipe that triumphant look off your face, Bolbochan... If the waitress already memorized my double sour-cherry syrup and custard éclair, that merely reflects municipal service efficiency, not any weakness for sweets.\""
          ),
          sofiya: L(
            "«Поглянь, як мереживна фіранка відкидає тінь на білий мармур, Петре... На цілу годину можна забути про дозиметри й уявити, що ми просто двоє викладачів у недільній кав'ярні мирного міста».",
            "\"Look how the lace curtain dapples the white marble, Petro... For one whole hour we can forget dosimeters and pretend we are simply two university lecturers sharing Sunday dessert in a peaceful city.\""
          ),
          darya: L(
            "«Ох, ці крихітні срібні ложечки завжди в моїх пальцях мов іграшкові виглядають! Але пломбір тут такий вершковий, що я заради нього ладна хоч найвитонченіший етикет опанувати!»",
            "\"Aw, these tiny silver dessert spoons always look like toys in my hands! Still, their vanilla plombir is so creamy I'd gladly master full aristocratic salon etiquette just to come here with you!\""
          ),
          marta: L(
            "«Контраст крижаного ванільного пломбіру з гарячим чорним чаєм створює в мозку ідеальний термоелектричний імпульс! Клянуся, Петре, після двох креманок я розв'яжу будь-який тензор!»",
            "\"Alternating sub-zero vanilla plombir against piping-hot black tea triggers an ideal thermoelectric spark across the cortex! I swear, Petro, two silver coupes of this and I could solve any tensor blindfolded!\""
          ),
          klava: L(
            "«Бачиш, як буфетниця тьотя Зіна нам підморгнула? Постійних клієнтів із бездоганним смаком у Зарічному поважають більше за начальників тресту — особливо коли кавалер уміє так гарно підсовувати кращий еклер!»",
            "\"Catch how Auntie Zina behind the counter winked our way? Loyal regulars with impeccable taste command higher respect in Zarechny than trust directors—especially when a gentleman slides over the bigger éclair!\""
          ),
          nino: L(
            "«Шоколадна глазур сьогодні хрустить ідеально, а вишневе варення з легкою кислинкою — п'ять із п'яти! Відкуси половинку мого еклера, Петре, бо насолода без спільника — це тільки пів смаку!»",
            "\"Today's chocolate glaze snaps cleanly and the sour-cherry preserve carries the exact right tang—five stars out of five! Take half my éclair right now, Petro; sweetness unshared only tastes half as rich!\""
          ),
          gena: L(
            "«У дитбудинку вершковий пломбір нам давали раз на рік у паперовому стаканчику, а тут — справжні срібні креманки на ніжці! З тобою кожна неділя як маленьке свято, Петре».",
            "\"At the orphanage we got ice cream once a year in paper cups, and here it comes in real footed silver coupes! Every Sunday out with you feels like a holiday I never had growing up, Petro.\""
          ),
          rajesh: L(
            "«Цей холодний вершковий пломбір із рубіновими вишнями нагадує мені домашнє *кульфі*, яке тітка готувала в Калькутті у травневу спеку! Дивно, як солодке поєднує найвіддаленіші краї».",
            "\"This rich chilled cream drizzled with ruby cherries reminds me vividly of homemade *kulfi* my aunt froze during Calcutta's May heat! Marvelous how a shared dessert bridges half the globe.\""
          )
        };
        return [
          {
            item: "plombir",
            protagMood: L("Затишні завсідники", "Beloved Regulars"),
            stage: { center: { char: pid, mood: L("Постійні гості", "Cozy Regulars"), emote: "🍨" } },
            text: L(
              `Латунний дзвіночок над дверима кафе «Морозиво» мелодійно дзеленчить, зустрічаючи нас теплом ванілі, свіжої випічки та м'яким регтаймом із радіоли. Наш улюблений кутовий мармуровий столик біля мереживної фіранки вже вільний.`,
              `The brass bell above the door of Café 'Morozhenoye' chimes brightly, welcoming us into a warm cloud of vanilla, fresh pastry, and soft ragtime piano. Our favorite corner marble table beside the lace curtain waits unoccupied.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Срібні креманки", "Silver Plombir Coupes"), emote: "✨" } },
            text: L(
              `Упізнавши нас із ${m.ukIns} із порога, привітна буфетниця навіть не питає замовлення — за хвилину на білий мармур лягають дві високі срібні креманки вершкового пломбіру під вишневим варенням, заварні еклери в шоколаді й гарячий чай.`,
              `Recognizing ${m.en} and me from the doorway, the smiling waitress doesn't even need to ask—setting down two frosted silver coupes of creamy plombir topped with sour-cherry preserves, chocolate-glazed éclairs, and steaming tea.`
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Солодка мить", "Sweet Delight"), emote: "💗" } },
            text: voice[pid] || voice.valeria
          },
          {
            speaker: "bolbochan",
            protagMood: L("Салонна галантність", "Old-World Gallantry"),
            text: L(
              "«У світі, де всі ганяються за мегатоннами, вміння неквапливо смакувати пломбір у доброму товаристві — це вже маленька перемога цивілізації», — усміхаюся я, підіймаючи срібну ложечку.",
              "\"In a century obsessed with megatons, taking an unhurried hour to savor plombir in cherished company counts as a quiet victory for civilization,\" I smile, raising my tiny silver spoon."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Тепла бесіда", "Unhurried Laughter"), emote: "☕" } },
            text: L(
              `За вікном поспішають перехожі закритого містечка, а за нашим кутовим столиком час немов сповільнюється між ковтками гарячого чаю, тихим сміхом і останнім поділеним навпіл еклером.`,
              `Passersby hurry past the café glass outside, while at our quiet corner table time slows to a gentle cadence between sips of hot tea, low laughter, and the last flaky éclair shared evenly in half.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Щасливий післясмак", "Lingering Sweetness"), emote: "🌙" } },
            text: L(
              `Виходячи назад на вечірній бульвар Зарічного-404, ми з ${m.ukIns} забираємо із собою смак вершкової ванілі, вишень і тієї рідкісної недільної безтурботності, якої так бракує за мурами.`,
              `Stepping back onto Zarechny-404's evening boulevard, ${m.en} and I carry the lingering sweetness of vanilla, tart cherries, and unhurried Sunday normalcy all the way home.`
            )
          }
        ];
      },
      next: "week_end_step"
    },

    revisit_cinema: {
      chapter: () => L("БУДИНОК КУЛЬТУРИ • СЬОМИЙ РЯД КІНОЗАЛУ", "DOM KULTURY • ROW SEVEN OF THE VELVET CINEMA"),
      bg: "cinema",
      music: "tender",
      clearStage: true,
      lines: (st) => {
        const { pid, m } = resolvePartner(st, "valeria");
        const voice = {
          valeria: L(
            "«Я бачила цю довоєнну музичну комедію вже тричі за цензорським обов'язком, Петре... — ледь чутно шепоче вона мені на вухо в темряві. — Але тільки в сьомому ряду поруч із тобою я взагалі не дивлюся на екран».",
            "\"I have reviewed this pre-war musical comedy three times on censor duty, Petro...\" she whispers barely audibly near my ear in the dark. \"Yet here in Row Seven beside you, I am scarcely looking at the screen at all.\""
          ),
          sofiya: L(
            "«Подивися, як пилинки танцюють у срібному промені проєктора над нашими головами... Наче маленька галактика, де нікому не страшно й усі історії закінчуються світлом».",
            "\"Watch how the dust motes waltz inside the silver projector beam above our heads... Like a tiny private galaxy where nobody is afraid and every story ends in light.\""
          ),
          darya: L(
            "«Тсс, товаришу професоре, на сцені освідчення у мене завжди трохи очі щипає... Добре, що в залі темно й ніхто з караулу не бачить, як сержант Громова розчулилася!»",
            "\"Shh, Comrade Professor—the love-confession reel always makes my eyes sting a tiny bit... Good thing the hall is dark so nobody from guard platoon catches Sergeant Gromova getting misty!\""
          ),
          marta: L(
            "«Двадцять чотири кадри на секунду — всього лише оптична ілюзія стійкості зору! А проте, коли твоя долоня гріє мої пальці в підлокітнику, ця ілюзія стає реальнішою за всю механіку!»",
            "\"Twenty-four frames per second—nothing more than an optical illusion of retinal persistence! Yet when your warm palm covers my fingers on the armrest, the illusion feels truer than mechanics!\""
          ),
          klava: L(
            "«Кіномеханік Жора сьогодні крутить ту саму трофейну ліричну стрічку, яку я йому дістала через свердловський склад, Професоре. Тож улаштовуйся зручніше — півтори години законної романтики за мій рахунок!»",
            "\"Projectionist Zhora is spinning the pre-war romance print I traded out of the Sverdlovsk depot, Professor. Settle back comfortably—ninety minutes of uninterrupted velvet twilight, compliments of the house!\""
          ),
          nino: L(
            "«У мене в кишені кульок смаженого фундука, тільки хрумтімо тихесенько, в такт оркестру на екрані! Ох, я так люблю, коли в кінці фільму герої нарешті знаходять одне одного!»",
            "\"I brought a paper cone of roasted hazelnuts in my pocket—let's crunch very softly in time with the screen orchestra! Oh, I adore it when the lovers finally find each other before the credits!\""
          ),
          gena: L(
            "«Коли гасне світло в залі й починає стрекотіти апарат у будці, серце так кумедно калатає... Дякую, що не смієшся, коли я отак просто тримаю тебе за руку, Петре».",
            "\"The moment the house chandeliers dim and the projector starts purring overhead, my heart beats twice as fast... Thank you for never laughing when I hold on to your hand like this, Petro.\""
          ),
          rajesh: L(
            "«У Калькутті в старих кінотеатрах біля Чоурінгі вентилятори гуділи під стелею точно в такому ж ритмі, як оцей проєктор, Петре. У півтемряві кінозалу всі людські серця мріють однаково».",
            "\"Back in Calcutta's old picture palaces off Chowringhee, ceiling fans hummed in the exact gentle cadence of this projector booth, Petro. Inside a darkened cinema hall, every human heart dreams alike.\""
          )
        };
        return [
          {
            protagMood: L("Оксамитова півтемрява", "Velvet Matinee"),
            stage: { center: { char: pid, mood: L("Сьомий ряд", "Row Seven Hush"), emote: "🎬" } },
            text: L(
              `Важкі бордові портьєри кінозалу Будинку культури м'яко змикаються за нашими спинами, приглушуючи всі звуки закритого міста. Ми з ${m.ukIns} займаємо наші звичні два крісла посередині сьомого ряду.`,
              `Heavy burgundy velvet drapes sweep shut behind us inside the Dom Kultury cinema hall, muffling every sound of the closed town outside. ${m.en} and I slip into our familiar pair of seats in the middle of Row Seven.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Пліч-о-пліч", "Shoulder to Shoulder"), emote: "💗" } },
            text: L(
              `Кришталеві бра на стінах повільно гаснуть, із віконця кінобудки виривається сріблястий промінь проєктора — і ще під час перших тактів кіножурналу ${m.ukNom} без слів вкладає теплу долоню просто в мою.`,
              `The wall sconces dim slowly to amber embers, a silver cone of light leaps from the projection booth—and before the opening newsreel fanfare even fades, ${m.en} slips a warm hand straight into mine.`
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Шепіт у темряві", "Whisper in Silver Light"), emote: "✨" } },
            text: voice[pid] || voice.valeria
          },
          {
            speaker: "bolbochan",
            protagMood: L("Тихе тепло", "Protective Tenderness"),
            text: L(
              "Не розмикаючи наших переплетених пальців на дерев'яному підлокітнику, я лише легенько стискаю цю довірливу руку у відповідь, поки чорно-біле мерехтіння екрана м'яко лягає на наші обличчя.",
              "Without unclasping our intertwined fingers atop the polished wooden armrest, I give that trusting hand a gentle reassuring squeeze as black-and-white screen light flickers softly across our faces."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Срібний промінь", "Silver Screen Reverie"), emote: "🎞️" } },
            text: L(
              "Під ліричну оркестрову мелодію довоєнної стрічки півтори години спливають мов одна тепла мить, подарована нам по той бік колючого периметра й таємних креслень.",
              "Swept along by the lyrical orchestral score of a pre-war romance, ninety minutes glide past like a single sheltered breath beyond barbed perimeters and classified blueprints."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Після сеансу", "After the Credits"), emote: "🌙" } },
            text: L(
              `Коли у залі знову спалахує м'яке світло й глядачі тягнуться до гардероба, ${m.ukNom} ще кілька секунд не відпускає мого рукава — зберігаючи магію сьомого ряду дорогою у вечірнє місто.`,
              `Even after the house lights bloom again and the crowd drifts toward the cloakroom, ${m.en} lingers holding my coat sleeve a few seconds longer—carrying the magic of Row Seven out into the evening air.`
            )
          }
        ];
      },
      next: "week_end_step"
    },

    revisit_town: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ЧЕРВОНИЙ ТРАМВАЙ №4 І БУЛОЧНА", "ZARECHNY-404 • CRIMSON STREETCAR NO. 4 & BAKERY"),
      bg: "tram",
      music: "jazz",
      clearStage: true,
      lines: (st) => {
        const { pid, m } = resolvePartner(st, "valeria");
        const voice = {
          valeria: L(
            "«Вагоноводій сьогодні козирнув мені з таким переляком, ніби я перевіряю графік руху, — стиха пирскає вона, ховаючи усмішку за паперовим кульком із гарячою маковою булочкою. — Добре, що він не чув твоїх їдких жартів про муніципальний плакат!»",
            "\"The motorman saluted me in such terror he nearly missed the switch, thinking I was auditing the timetable,\" she chuckles softly behind her paper cone of hot poppy-seed buns. \"Mercifully he didn't overhear your dry commentary on that municipal banner!\""
          ),
          sofiya: L(
            "«Послухай, як мелодійно дзеленчить трамвай на повороті біля старої книгарні, Петре... Точнісінько як харківська \"четвірка\" біля Пушкінської, коли їдеш увечері з теплим хлібом у руках».",
            "\"Listen to how musically the streetcar bell clangs rounding the old bookshop corner, Petro... Just like Kharkiv's Number Four tram turning off Pushkinska with warm bakery bread in your lap.\""
          ),
          darya: L(
            "«Оце булочки з маком — свіжісінькі, аж цукрова пудра на носі лишається! Ану не смійтеся, товаришу професоре, у вас самого на лівому вусі біла пудринка причепилася!»",
            "\"Now these poppy-seed buns are fresh out of the pans—powdered sugar gets right on your nose! Hey, don't laugh at me, Comrade Professor, you've got a white sugar speck perched right on your left mustache!\""
          ),
          marta: L(
            "«Іскри з трамвайної дуги сиплються на дротах мов маленькі комети! А якщо додати гарячу булочку з маком і твої саркастичні рецензії на міські вивіски — це найкраща екскурсія на Уралі!»",
            "\"Blue sparks snapping off the overhead trolley wire look just like miniature comets! Pair that with hot poppy-seed buns and your deadpan reviews of every shop sign, and this beats any excursion in the Urals!\""
          ),
          klava: L(
            "«Букініст Соломон Маркович на зупинці шепнув мені, що відклав для тебе рідкісний том Пуанкаре під прилавком, Професоре! А поки їдемо — ділись маковою верхівкою, вона в тебе найрум'яніша!»",
            "\"Old bookseller Solomon Markovich by the depot whispered he set aside a rare Poincaré volume under the counter for you, Professor! Meanwhile, break off half that glazed poppy-seed crown—yours got the best bake!\""
          ),
          nino: L(
            "«Гаряча здобна булочка, де маку більше, ніж тіста — оце я розумію чесний пекар! Давай проїдемо ще одне повне кільце навколо містечка, Петре, тут так затишно стукають колеса!»",
            "\"A piping-hot sweet bun with more honeyed poppy-seed filling than dough—now that's an honest baker! Let's ride one extra full loop around town, Petro; the rhythm of the rails is so cozy!\""
          ),
          gena: L(
            "«Я купив у букініста вживаний збірник задач Іоффе всього за два рублі! Дивись, Петре, на полях чиїсь олівцеві помітки — їдемо в теплому вагоні, їмо булочки й читаємо живу історію фізики!»",
            "\"I scored a secondhand Ioffe problem compendium at the bookstall for two rubles flat! Look, Petro, pencil marginalia all down chapter three—riding a warm tram, eating sweet buns, reading living physics!\""
          ),
          rajesh: L(
            "«Цей яскраво-червоний дерев'яний трамвайчик дуже схожий на старі вагони Калькутти, що біжать повз Майдан під передзвін дзвоника! Тільки тут замість смажених самос у нас паруючі булочки з маком».",
            "\"This cheerful crimson timber streetcar reminds me wonderfully of Calcutta's old trams clanging past the Maidan! Only here, instead of hot spiced samosas in newspaper cones, we share steaming poppy-seed buns.\""
          )
        };
        return [
          {
            protagMood: L("Міський променад", "Boulevard Promenade"),
            stage: { center: { char: pid, mood: L("Теплі булочки", "Fresh Bakery Cones"), emote: "🚋" } },
            text: L(
              `Після неспішного обходу букіністичної ятки та кутової пекарні Зарічного-404 ми з ${m.ukIns} застрибуємо на підніжку червоного дерев'яного трамвая №4, тримаючи в руках паперові кульки з паруючими булочками з маком.`,
              `After browsing Zarechny-404's secondhand bookstall and corner bakery, ${m.en} and I hop aboard the wooden running-board of crimson Streetcar No. 4 cradling paper cones of steaming poppy-seed buns.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Лакована лавка", "Polished Slat Bench"), emote: "✨" } },
            text: L(
              "Напівпорожній недільний вагон м'яко похитується на стиках рейок під латунним світлом плафонів, а за вікнами пропливають соснові алеї, афішні тумби та освітлені вітрини містечка.",
              "The half-empty Sunday car sways rhythmically over rail joints beneath warm brass ceiling globes as pine avenues, poster kiosks, and glowing shopwindows glide past the glass."
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Дзвінкий сміх", "Bright Laughter"), emote: "💗" } },
            text: voice[pid] || voice.valeria
          },
          {
            speaker: "bolbochan",
            protagMood: L("Тонкий гумор", "Wry Affection"),
            text: L(
              "Я з серйозним виглядом академіка коментую черговий помпезний гасло-транспарант над універмагом — викликаючи новий напад щирого, нестримного сміху на нашій дерев'яній лавці.",
              "With deadpan academic solemnity I deliver an earnest thermodynamic critique of a pompous slogan banner strung above the department store—sparking a fresh peal of irrepressible laughter on our slatted bench."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Вогні за вікном", "Passing Lanterns"), emote: "🥐" } },
            text: L(
              `Доїдаючи солодкі рум'яні булочки, ми з ${m.ukIns} гріємо долоні одне об одного, поки трамвайна дуга сипле синіми іскрами у вечірнє небо на затяжному підйомі до монастирського пагорба.`,
              `Sharing the last fragrant crumbs of sweet poppy-seed pastry, ${m.en} and I warm our hands together as the overhead trolley pole showers brief blue stars into the dusk up the hill toward the monastery.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Кінцева зупинка", "End of the Line"), emote: "🌙" } },
            text: L(
              "На кінцевому кільці біля старовинної брами вагоноводій двічі тисне на педаль дзвінка на прощання, проводжаючи нас назад у тихий недільний вечір.",
              "At the terminal turnaround loop outside the old monastery gate, the motorman taps his foot-bell twice in friendly farewell, seeing us gently off into the quiet Sunday night."
            )
          }
        ];
      },
      next: "week_end_step"
    },

    revisit_park: {
      chapter: (st) =>
        (st && st.week >= 21)
          ? L("СОСНОВА КРУЧА • ВЕЧІРНЯ ПРОГУЛЯНКА ПІД ЛІХТАРЯМИ", "PINE OVERLOOK • TWILIGHT STROLL BENEATH THE LANTERNS")
          : L("СТАВОК ПІД СОСНАМИ • ВОГНІ Й ВЕЧІРНІЙ ПРОМЕНАД", "MILLPOND PINES • LANTERN GLOW & EVENING STROLL"),
      bg: "skating",
      music: "tender",
      clearStage: true,
      lines: (st) => {
        const warmSeason = !!st && (st.week || 1) >= 21;
        const { pid, m } = resolvePartner(st, "valeria");
        const voice = {
          valeria: L(
            "«Не відпускай мого ліктя на цій стежці, Петре... Якщо хтось із гарнізону запитає — ти супроводжуєш старшого офіцера на вечірньому обході паркової зони. І йди повільніше, до відбою ще цілих двадцять хвилин».",
            "\"Do not let go of my arm along this path, Petro... Should anyone from the garrison inquire, you are escorting a senior officer on perimeter inspection. And walk slower—curfew is still twenty whole minutes away.\""
          ),
          sofiya: L(
            "«Так тихо шелестять сосни над водою, і жовті лампочки гірлянд гойдаються мов теплі світлячки... Поруч із тобою навіть найдовший шлях до воріт завжди здається закоротким».",
            "\"Listen to the pines murmuring above the water while strings of amber bulbs sway like warm fireflies... Walking beside you, even the longest path back to the gate always feels too short.\""
          ),
          darya: L(
            "«Якщо раптом спіткнешся на корінні чи льоду, Петре — тримайся за мене сміливо, я втримаю як скеля! Хоча... коли ми отак просто йдемо попідруки, мені самій хочеться спертися на твоє плече».",
            "\"If your boot ever slips on tree roots or frost, Petro, hold tight to me—I won't budge an inch! Though honestly... strolling arm-in-arm like this makes me want to lean against your shoulder for a change.\""
          ),
          marta: L(
            "«Дивись на сузір'я Оріона й Кассіопеї поміж верхівками сосен, Петре! Ніяких осцилографів, ніяких трансформаторів — тільки чиста небесна механіка й дуже теплий рукав твого пальта».",
            "\"Look straight up through the pine crowns at Cassiopeia, Petro! No oscilloscopes, no humming transformers—just pure celestial mechanics and the remarkably warm sleeve of your overcoat.\""
          ),
          klava: L(
            "«Люблю оці останні пів години перед вечірнім дзвоном, Професоре: гамір містечка вже влігся, ліхтарі світять тільки для нас двох, і не треба нікуди бігти чи когось перехитрювати».",
            "\"I love this final half-hour before the curfew bell, Professor—all the town chatter settled down, lantern strings glowing just for the two of us, nowhere to rush and nobody left to outsmart.\""
          ),
          nino: L(
            "«Ох, яке чисте смолисте повітря під цими велетнями-соснами! Наче в Боржомі ввечері гуляємо! Підстав кишеню, Петре — грітимемо пальці разом, поки йдемо до брами!»",
            "\"Oh, taste how crisp and resin-sweet the air smells beneath these giant pines—just like an evening promenade through Borjomi! Open your coat pocket, Petro; let's warm our fingers together all the way back!\""
          ),
          gena: L(
            "«Ми вже втретє проходимо повз цю лавку під старою сосною, Петре, і мені зовсім не хочеться повертати назад у корпус... Як добре, що ти витягнув мене сьогодні на свіже повітря».",
            "\"That's our third loop past the bench beneath the crooked pine, Petro, and I still don't want to head indoors... I'm so glad you pulled me away from my desk into the evening air tonight.\""
          ),
          rajesh: L(
            "«Ці золоті гірлянди ліхтарів серед темної хвої нагадують мені вогники свята Дівалі, розвішані понад водою, Петре — маленькі маячки людського тепла супроти великої темряви».",
            "\"These golden strings of bulbs woven among dark pine boughs remind me of Diwali lamps hung above the water, Petro—steadfast little beacons of human warmth answering the vast night.\""
          )
        };
        return [
          {
            bg: warmSeason ? "river" : "skating",
            protagMood: L("Під вечірніми соснами", "Beneath Lantern Pines"),
            stage: { center: { char: pid, mood: L("Під зорями", "Starlit Stroll"), emote: "🌲" } },
            text: warmSeason
              ? L(
                  `Вузька стежка соснової кручі виводить нас із ${m.ukIns} над тихим вечірнім плесом, де поміж стовбурів старих уральських сосен тепло світяться гірлянди паркових ліхтарів.`,
                  `The winding pine-ridge path leads ${m.en} and me high above the quiet evening water, where strings of warm park bulbs glow softly from trunk to trunk among ancient Ural pines.`
                )
              : L(
                  `Вздовж замерзлого млинового ставка, де вже розійшлися останні ковзанярі, ми з ${m.ukIns} неквапливо крокуємо алеєю під теплими гірляндами ліхтарів і засніженими вітами сосен.`,
                  `Along the edge of the frozen millpond after the last skaters have headed home, ${m.en} and I stroll unhurriedly down the avenue beneath glowing strings of lantern bulbs and snow-laden pine boughs.`
                )
          },
          {
            stage: { center: { char: pid, mood: L("Попідруки", "Arm in Arm"), emote: "✨" } },
            text: L(
              `Свіже хвойне повітря приємно бадьорить після цілого тижня в закритих лабораторіях. ${m.ukNom} бере мене під руку, підлаштовуючи свій крок під мій неквапливий ритм.`,
              `Crisp resin-scented air clears away a full week of closed laboratory rooms. ${m.en} slips an arm comfortably through mine, matching ${m.poss} stride to my unhurried pace.`
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Довірливий шепіт", "Close & Content"), emote: "💗" } },
            text: voice[pid] || voice.valeria
          },
          {
            speaker: "bolbochan",
            protagMood: L("Бережна близькість", "Quiet Closeness"),
            text: L(
              "«Тоді пройдемо ще до дальнього ліхтаря на мисі й назад — нехай весь світ трохи зачекає», — тихо відповідаю я, зручніше притримуючи дорогу мені руку біля свого ліктя.",
              "\"Then let us walk as far as the headland lantern and back—the rest of the world can wait another quarter-hour,\" I answer softly, drawing that cherished hand closer inside the crook of my elbow."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Вечірня тиша", "Twilight Hush"), emote: "🌟" } },
            text: warmSeason
              ? L(
                  "Унизу тихо хлюпоче вечірня вода об каміння, в небі проступають перші яскраві зорі, а теплі кола світла на хвойній стежці ведуть нас від ліхтаря до ліхтаря.",
                  "Far below, evening ripples lap softly against smooth stones as the first bright stars pierce the dusk and golden pools of bulb-light guide our steps along the pine-needle trail."
                )
              : L(
                  "Сніг м'яко порипує під підошвами, на гладкій кризі ставка золотяться відблиски гірлянд, а високе зоряне небо над соснами дихає кришталевим спокоєм.",
                  "Dry snow crunches softly underfoot while golden lantern reflections shimmer across the swept pond ice and a high starry sky breathes crystalline peace above the pines."
                )
          },
          {
            stage: { center: { char: pid, mood: L("До вечірнього дзвону", "Until Curfew Bells"), emote: "🌙" } },
            text: L(
              `Лише коли далекий мідний дзвін над монастирем сповіщає наближення комендантської години, ${m.ukNom} востаннє пригортається до мого плеча — і ми спокійно повертаємо додому.`,
              `Only when the distant bronze bell above the monastery announces curfew does ${m.en} lean warmly against my shoulder one last time before we turn unhurriedly homeward.`
            )
          }
        ];
      },
      next: "week_end_step"
    },

    // =========================================================================
    // 3. CITY & KALYNA REVISIT VENUES (5 SCENES x 6 COMPANION-VOICED BEATS)
    // =========================================================================
    date_any_dancefloor: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ТАНЦПЛОЩАДКА В ПАРКУ", "ZARECHNY-404 • PARK DANCE PAVILION"),
      bg: "dancefloor",
      music: "jazz",
      clearStage: true,
      lines: (st) => {
        const { pid, m } = resolvePartner(st, "valeria");
        const voice = {
          valeria: L(
            "«Чуєш цей чіткий синкопований ритм баяна, Петре? В артилерійській академії за млявий крок на паркеті ставили двійку. Якщо вже виходити перед людьми — то так, щоб усі розступилися!»",
            "\"Hear that crisp syncopated accordion beat, Petro? At the Artillery Academy a timid step on the parquet earned a failing mark. If one takes the floor at all, one commands the center!\""
          ),
          sofiya: L(
            "«Як гарно кружляють пари в центрі, але там так людно й гамірно... А он там, край балюстради під старими липами, музика звучить м'яко-м'яко і майже ніхто не дивиться».",
            "\"How gracefully the couples spin in the middle, though it is awfully crowded and loud... Over by the balustrade beneath the old lindens, the music floats so softly and hardly anyone is watching.\""
          ),
          darya: L(
            "«Ух, як баяніст \"Ріо-Ріту\" рвонув — ноги самі в танець просяться! Я пів року чекала нагоди закружляти на повному ходу посеред майданчика, щоб аж дошки заспівали!»",
            "\"Whew, listen to that accordionist tear into *Rio-Rita*—my boots practically move on their own! I've waited half a year to whirl flat-out right across the middle of the boards!\""
          ),
          marta: L(
            "«У центрі цього виру траєкторії ліктів абсолютно хаотичні — мене там знесуть за три секунди! Зате в затінку біля крайніх ліхтарів можна кружляти за законами чистої гармонії...»",
            "\"Elbow trajectories in the center vortex look dangerously chaotic—they'd bowl me over in three seconds flat! Over in the quiet lantern shadow by the trees, though, two bodies could orbit in peaceful harmony...\""
          ),
          klava: L(
            "«Ховатися по темних кутках на танцях — це не по-одеському, Професоре! Коли грає справжнє танго, треба виходити під найяскравішу гірлянду, щоб усе містечко ахнуло!»",
            "\"Hiding in shadowy corners at a dance pavilion isn't the Odesa way, Professor! When a real tango strikes up, you sweep straight beneath the brightest lights and leave the whole town breathless!\""
          ),
          nino: L(
            "«Ой, яка гаряча мелодія! У Тбілісі ніхто не тупцює сором'язливо біля стінки, коли музика кличе в коло — серце просить вогню, розмаху й оплесків!»",
            "\"Oh, what a fiery tempo! Back in Tbilisi nobody shuffles timidly along the railing when music calls you into the ring—a Sunday night begs for flair, spirit, and applause!\""
          ),
          gena: L(
            "«Я... чесно кажучи, Петре, боюся при всіх у центрі комусь на ногу наступити, там усі так дивляться... От якби десь тихенько збоку, під деревами, де тільки ми двоє...»",
            "\"Honestly, Petro, I'm terrified of stepping on somebody's toes out in the spotlight with everyone staring... Now a quiet slow turn off under the trees where it's just the two of us—that sounds wonderful.\""
          ),
          rajesh: L(
            "«Який ніжний вечірній вітерець шелестить у листі за поручнями, Петре... Шум юрби посеред сцени трохи глушить мелодію, а в тихому затінку край вогнів вальс звучить мов поезія».",
            "\"Feel how gently the evening breeze stirs the leaves beyond the rail, Petro... The crowd's clamor drowns out the melody mid-floor, whereas out along the quiet edge of the lights a slow waltz feels like poetry.\""
          )
        };
        return [
          {
            protagMood: L("Вечір на паркеті", "Pavilion Twilight"),
            stage: { center: { char: pid, mood: L("Вогники гірлянд", "Fairy-Light Glow"), emote: "🪩" } },
            text: L(
              `На дерев'яній танцплощадці міського парку Зарічного-404 тепло світяться розвішані між стовпами гірлянди, а сивий баяніст у розшитій сорочці натхненно виводить довоєнну «Ріо-Ріту».`,
              `Across the wooden park dance pavilion of Zarechny-404, strings of amber fairy bulbs sway from post to post while a silver-haired accordionist in an embroidered shirt launches spiritedly into pre-war *Rio-Rita*.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Музика над парком", "Music Over the Boards"), emote: "🎶" } },
            text: L(
              `Дошки естради пружинять під підборами десятків пар: у самому центрі вирує гучне, азартне коло танцюристів, а трохи далі, під крислатими липами край огорожі, м'яко лягають золоті сутінки.`,
              `Seasoned pine boards hum beneath dozens of turning couples: a lively, cheering ring spins briskly at dead center, while along the outer balustrade beneath spreading lindens lies a tranquil ribbon of golden dusk.`
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Очікування запрошення", "Awaiting My Lead"), emote: "✨" } },
            text: voice[pid] || voice.valeria
          },
          {
            speaker: "bolbochan",
            protagMood: L("Уважний погляд", "Reading Their Heart"),
            text: L(
              "Я поправляю манжети піджака й уважно вслухаюся не лише в перебори баяна, а й у інтонацію поруч зі мною — адже кожна душа танцює у власному ритмі.",
              "Straightening my coat cuffs, I listen carefully not only to the accordion's cadence, but to the unmistakable note in my companion's voice—knowing every heart dances to its own true tempo."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Новий акорд", "Opening Chord"), emote: "💃" } },
            text: L(
              `Баяніст бере урочистий перехідний акорд, зала на мить переводить подих між мелодіями, і ${m.ukNom} повертається до мене з легкою, запитальною усмішкою у світлі ліхтарів.`,
              `The accordionist draws out a dramatic transitional chord; the pavilion catches its breath between numbers, and ${m.en} turns toward me with an expectant, lantern-lit smile.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Вибір ритму", "Moment to Lead"), emote: "💗" } },
            text: L(
              "Настав час зробити крок уперед: куди я поведу нас цієї недільної ночі — у саме полум'я центрального кола чи в тиху ліричну тінь під липами?",
              "The beat drops into place: how will I lead our dance tonight—straight into the exhilarating blaze of center stage, or into a quiet slow waltz beneath the glowing lindens?"
            )
          }
        ];
      },
      choices: (st) => {
        const pid = st.selectedDatePartner || "valeria";
        const likesBold = VENUE_STYLE.dancefloor.bold.includes(pid);
        return [
          {
            label: L("Впевнено вивести у центр майданчика під оплески й закружляти в запальному танго!", "Sweep boldly into the center of the dancefloor under cheers for a spirited tango!"),
            effects: { affection: { [pid]: likesBold ? 14 : -5 }, resentment: likesBold ? {} : { [pid]: 1 }, noRivalry: true },
            next: likesBold ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Запросити на тихий повільний вальс у тіні лип, де ніхто не штовхається.", "Invite them to a quiet slow waltz under the glowing linden trees, away from the crowd."),
            effects: { affection: { [pid]: !likesBold ? 14 : -4 }, noRivalry: true },
            next: !likesBold ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Лишитися біля огорожі й буркнути, що «серйозним фізикам не личить танцювати».", "Hang back by the railing and mutter that 'serious physicists don't dance.'"),
            effects: { affection: { [pid]: -12 }, resentment: { [pid]: 1 }, noRivalry: true },
            next: "date_venue_cold"
          }
        ];
      }
    },

    date_any_photo_atelier: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ФОТОАТЕЛЬЄ «ЗІРКА»", "ZARECHNY-404 • VINTAGE PHOTO ATELIER"),
      bg: "photo_atelier",
      music: "comedy",
      clearStage: true,
      lines: (st) => {
        const { pid, m } = resolvePartner(st, "sofiya");
        const voice = {
          valeria: L(
            "«Фанерний біплан виглядає як реквізит провінційного цирку, Петре... Якщо вже порушувати негласне правило й робити картку на пам'ять — нехай це буде гідний, спокійний портрет на лавці, який можна сховати біля серця».",
            "\"That cardboard biplane looks like a provincial circus prop, Petro... If we are bending protocol for a keepsake photograph at all, let it be a dignified, quiet portrait on the velvet bench—something one can guard near the heart.\""
          ),
          sofiya: L(
            "«У моєї мами в Харкові стояла в рамці така сама тиха сепійна картка на оксамитовій лавці... Жодних кумедних декорацій — просто двоє близьких людей пліч-о-пліч, які дивляться крізь роки».",
            "\"My mother in Kharkiv treasured a quiet sepia card taken on a velvet bench just like that one... No theatrical cutouts—simply two dear souls sitting shoulder to shoulder across the years.\""
          ),
          darya: L(
            "«Ой, я коли бачу оті картонні літачки, одразу ніяковію, мов на ярмарку... Давай краще сядемо поруч на справжню лавку, чинно й тепло, як на сімейну картку, яку додому мамі посилають».",
            "\"Aw, cutout fairground props always make me feel clumsy... Let's sit side by side on the velvet bench instead, proper and warm—like a real keepsake portrait you'd mail home to your folks.\""
          ),
          marta: L(
            "«Фанерний біплан над намальованим морем?! Та це ж вершина авангардної авіації, Петре! Клянуся, якщо я не сяду за той штурвал в окулярах пілота — наука мені цього не пробачить!»",
            "\"A plywood biplane soaring above painted Black Sea palms?! That is peak avant-garde aviation, Petro! If you don't hop behind those controls with me in full ace-pilot pose, history will never forgive us!\""
          ),
          klava: L(
            "«Нудні паспортні обличчя на лавочці ми й у перепустках щодня бачимо, Професоре! А от влетіти за штурвал фанерного аероплана над одеськими пальмами — оце буде картка на мільйон!»",
            "\"Stiff passport faces on a bench we see on ID badges every morning, Professor! Now vaulting behind the wheel of a cardboard biplane over painted Odesa palms—that's a million-ruble souvenir!\""
          ),
          nino: L(
            "«Ой, подивися на ці намальовані кипариси, море й смішний літачок із пропелером! Нумо в кабіну пілотів, Петре — зробимо таку веселу картку, щоб щоразу дивитися й реготати від щастя!»",
            "\"Oh, look at those painted cypresses, palm trees, and that delightful little biplane with a wooden propeller! Come hop in the cockpit with me, Petro—let's take a joyful snapshot that makes us laugh every time!\""
          ),
          gena: L(
            "«У мене... за всі двадцять три роки немає жодного нормального портрета з близькою людиною, Петре. Тільки казенні картки три на чотири. Так хочеться просто сісти поруч на лавку — по-справжньому, без кривлянь».",
            "\"In twenty-three years I've never owned a single real portrait beside someone close to me, Petro—only tiny institutional ID squares. Sitting quietly shoulder-to-shoulder on that bench would mean the world.\""
          ),
          rajesh: L(
            "«Ха-ха, Петре, поглянь на цей фанерний біплан і намальовані тропічні пальми посеред Уралу! Це ж геніальна театральна комедія — гріх не застрибнути за штурвал недільними авіаторами!»",
            "\"Ha-ha, Petro, behold a plywood biplane flying past painted tropical palms in the middle of the Urals! Such glorious theatrical whimsy begs us to climb aboard as fearless Sunday aviators!\""
          )
        };
        return [
          {
            protagMood: L("Візит до майстра", "Studio Keepsake"),
            stage: { center: { char: pid, mood: L("У павільйоні", "Inside the Atelier"), emote: "📸" } },
            text: L(
              `Дзвіночок над дверима міського фотоательє «Зірка» стиха тенькає, впускаючи нас із ${m.ukIns} у затишний павільйон, де пахне фіксажем, старим оксамитом і нагрітим деревом.`,
              `The little bell above Zarechny-404's 'Zirka' Photo Atelier tinkles softly, admitting ${m.en} and me into a warm glass-roofed studio fragrant with fixer salts, plush velvet, and seasoned mahogany.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Дві декорації", "Two Studio Backdrops"), emote: "🌴" } },
            text: L(
              "Ліворуч у павільйоні красується розмальоване полотно з чорноморськими пальмами та кумедний фанерний біплан із пропелером, а праворуч під м'яким драпіруванням стоїть класична різьблена лавка, оббита темно-вишневим оксамитом.",
              "To the left of the studio hangs a painted canvas of sunny Black Sea palms fronted by a whimsical plywood biplane prop; to the right beneath soft drapery waits a carved portrait bench upholstered in cherry-red velvet."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Перед об'єктивом", "Before the Lens"), emote: "✨" } },
            text: L(
              `Старий сивий фотограф поринає під чорне сукно великої гармошкової камери на тринозі, наводячи латунний об'єктив, поки ${m.ukNom} оглядає зал і поправляє комірець.`,
              `An elderly photographer ducks beneath the black velvet hood of his wooden bellows camera on its tall tripod, focusing the brass lens while ${m.en} surveys both setups and straightens ${m.poss} collar.`
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Щирий натяк", "True Inclination"), emote: "💗" } },
            text: voice[pid] || voice.sofiya
          },
          {
            speaker: "bolbochan",
            protagMood: L("Уважна посмішка", "Reading the Mood"),
            text: L(
              "«Одна секунда магнієвого спалаху здатна зберегти цілу неділю на десятиліття», — усміхаюся я, зважуючи, який саме знімок стане для нас справжньою реліквією.",
              "\"A single magnesium flash can preserve an entire Sunday across decades,\" I smile, weighing which portrait will become a genuine treasure for the person beside me."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Готовність до спалаху", "Flash Poised"), emote: "⚡" } },
            text: L(
              "Майстер підіймає вгору лоток із магнієвим порошком і визирає з-під сукна: «Прошу панство обрати місце — знімаю на рахунок три!»",
              "Raising his brass tray of magnesium flash-powder aloft, the old master peers out from beneath the velvet cloth: \"Kindly choose your places—shutter opens on the count of three!\""
            )
          }
        ];
      },
      choices: (st) => {
        const pid = st.selectedDatePartner || "sofiya";
        const likesPlay = VENUE_STYLE.photo_atelier.playful.includes(pid);
        return [
          {
            label: L("Застрибнути за фанерний штурвал біплана й скорчити кумедну позу пілотів на морі!", "Hop behind the cardboard biplane controls and strike a wild holiday-pilot pose!"),
            effects: { affection: { [pid]: likesPlay ? 14 : -4 }, noRivalry: true },
            next: likesPlay ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Сісти поруч на оксамитову лавку й обережно пригорнути плечем на тихий пам'ятний портрет.", "Sit close on the velvet bench, resting shoulder-to-shoulder for a quiet keepsake portrait."),
            effects: { affection: { [pid]: !likesPlay ? 14 : -4 }, noRivalry: true },
            next: !likesPlay ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Заявити фотографу, що «зайві знімки — порушення режиму секретності» і вийти без фото.", "Tell the photographer 'photographs violate secrecy protocol' and walk out empty-handed."),
            effects: { affection: { [pid]: -12 }, resentment: { [pid]: 1 }, suspicion: -3, noRivalry: true },
            next: "date_venue_cold"
          }
        ];
      }
    },

    date_any_chess_park: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ШАХИ Й ДОМІНО В АЛЬТАНЦІ", "ZARECHNY-404 • CHESS & DOMINO GAZEBO"),
      bg: "chess_park",
      music: "comedy",
      clearStage: true,
      lines: (st) => {
        const { pid, m } = resolvePartner(st, "gena");
        const voice = {
          valeria: L(
            "«Гамірне гепання кістяшками по столу я й у комендатурі не терплю, Петре. А от класична шахова партія з контролем часу — перевіримо, чи витримає твій ферзевий гамбіт мій захист!»",
            "\"Slamming bone tiles and shouting across tables tries my patience quickly, Petro. A tournament clock-chess match, however—let us test whether your Queen's Gambit survives my defense!\""
          ),
          sofiya: L(
            "«Подивися, як весело сміються оті сиві майстри за доміно, Петре! Цілий тиждень ми мовчки сидимо над суворими розрахунками — сьогодні так хочеться живої, простої радості без шахових годинників!»",
            "\"Look how heartily those retired grandfathers are laughing over dominoes, Petro! All week we sit silently over strict calculations—today my spirit craves simple, lively fun without ticking clocks!\""
          ),
          darya: L(
            "«Ого, як діди в \"козла\" ріжуться — аж луна по парку йде! Шахи для мене надто тихі й усидливі, а от влетіти з тобою в парі за стіл доміно й утерти їм носа — оце по-нашому!»",
            "\"Whoa, listen to those grandpas slamming dominoes till the rafters ring! Silent clock-chess makes me fidget, whereas teaming up with you in a roaring dominoes match—now that's my kind of fight!\""
          ),
          marta: L(
            "«Латунний двоциферблатний шаховий годинник і шістдесят чотири клітини чистої комбінаторики! Благаю, Петре, ніякого випадкового доміно — зіграймо справжню дуель інтелектів!»",
            "\"A twin-dial brass chess clock and sixty-four squares of pure deterministic combinatorics! Spare me random domino tiles, Petro—give me an uncompromising duel of intellects!\""
          ),
          klava: L(
            "«Сидіти пів години мовчки над слонами, наче на іспиті? Облиш, Професоре! А от обіграти місцевих ветеранів заводу в гучне одеське доміно на чотири рублі інтересу — я вже бачу їхні обличчя!»",
            "\"Brooding silently over bishops for half an hour like a university exam? Spare me, Professor! Hustling the retired mill grandpas at a raucous Odesa domino table—I can already picture their faces!\""
          ),
          nino: L(
            "«Ха, чуєш, як вони кричать \"РИБА!\" на весь парк?! Точнісінько як дядьки в тбіліському саду за нардами! Ходімо до них у команду, Петре — нехай уся альтанка регоче!»",
            "\"Ha! Hear them roaring 'RYBA!' clear across the park?! Just like uncles playing backgammon in a Tbilisi courtyard! Come team up with me at their table, Petro—let's make the whole gazebo laugh!\""
          ),
          gena: L(
            "«Дивись, Петре, вільна турнірна дошка зі справжнім механічним годинником \"Янтар\"! Зіграєш зі мною на рівних, без жодних піддавків? Я цілий місяць сицилійський захист розбирав!»",
            "\"Look, Petro—an open tournament board with a genuine mechanical chess clock! Play me straight out with zero handicaps? I've been studying the Sicilian Defense all month for this!\""
          ),
          rajesh: L(
            "«Стародавня гра *чатуранґа* народилася на моїй батьківщині, Петре, і тихе цокання шахового годинника для мене солодше за будь-який гамір. Зіграймо вдумливу, шляхетну партію!»",
            "\"Ancient *chaturanga* was born in my homeland, Petro, and the quiet tick of a chess clock sounds sweeter to me than any shouting crowd. Shall we share a thoughtful, noble match?\""
          )
        };
        return [
          {
            protagMood: L("Парковий гамбіт", "Park Gazebo Gambit"),
            stage: { center: { char: pid, mood: L("Під різьбленим дахом", "Under Carved Eaves"), emote: "♟️" } },
            text: L(
              `Ми з ${m.ukIns} підіймаємося дерев'яними східцями до різьбленої паркової альтанки Зарічного-404, де над дубовими столами в'ється пара з термосів і лунає жвавий недільний гомін.`,
              `${m.en} and I climb the timber steps into Zarechny-404's carved park gazebo, where steam curls from shared thermoses above sturdy oak tables amid lively Sunday chatter.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Два світи гри", "Two Tables Waiting"), emote: "🎲" } },
            text: L(
              "За лівим столом сиві пенсіонери металургійного комбінату з тріском б'ють кістяними фішками доміно, весело вигукуючи «РИБА!», а праворуч у затишному кутку стоїть вільна турнірна шахівниця з латунним годинником.",
              "At the left table retired combine millworkers slam bone dominoes onto scarred oak with booming shouts of 'RYBA!', while in the quiet right-hand corner sits an open tournament chessboard beside a brass dual clock."
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Азарт в очах", "Spark of Interest"), emote: "✨" } },
            text: voice[pid] || voice.gena
          },
          {
            speaker: "bolbochan",
            protagMood: L("Стратегічна оцінка", "Grandmaster's Eye"),
            text: L(
              "Один із вусатих дідів привітно махає нам вільною лавкою за доміношним столом, тоді як біля тихої шахівниці вже розставлені важкі дерев'яні фігури стаунтонівського зразка.",
              "One mustachioed veteran waves welcomingly toward two empty seats at the domino table, even as weighted Staunton wood pieces stand freshly arrayed across the quiet chess squares."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Очікування ходу", "Your First Move"), emote: "💗" } },
            text: L(
              `${m.ukNom} знімає рукавички й вичікувально поглядає на мене: від цього першого вибору залежить увесь настрій нашої недільної партії.`,
              `${m.en} slips off ${m.poss} gloves and glances my way expectantly—the entire spirit of our Sunday afternoon hanging on which table I choose.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Азартна партія", "Match Ready"), emote: "⏱️" } },
            text: L(
              "Час робити перший хід: зосереджена інтелектуальна дуель під цокіт шахового механізму чи веселий командний гармидер у доміно з місцевими старожилами?",
              "Time to make the opening move: a focused duel of minds beneath a ticking brass clock, or a roaring team dominoes match alongside the local grandfathers?"
            )
          }
        ];
      },
      choices: (st) => {
        const pid = st.selectedDatePartner || "gena";
        const likesChess = VENUE_STYLE.chess_park.serious.includes(pid);
        return [
          {
            label: L("Сісти за шахову дошку з годинником — чесна дуель розумів без піддавків!", "Take the tournament chess table with the brass clock—an honest duel of minds!"),
            effects: { affection: { [pid]: likesChess ? 14 : -4 }, bimba: 3, noRivalry: true },
            next: likesChess ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Влетіти парою в гучний «козел» у доміно проти місцевих дідів під регіт усієї альтанки!", "Team up in a raucous dominoes match against the local grandpas amid roaring laughter!"),
            effects: { affection: { [pid]: !likesChess ? 14 : -4 }, rubles: 4, noRivalry: true },
            next: !likesChess ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Зверхньо підказувати їм кожен хід, ніби вони новачки.", "Condescendingly dictate every move for them as if they were a beginner."),
            effects: { affection: { [pid]: -12 }, resentment: { [pid]: 1 }, noRivalry: true },
            next: "date_venue_cold"
          }
        ];
      }
    },

    date_any_shooting_gallery: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ТИР ТА АВТОМАТ «ГАЗИРОВКА»", "ZARECHNY-404 • SHOOTING GALLERY & SODA STAND"),
      bg: "shooting_gallery",
      music: "jazz",
      clearStage: true,
      lines: (st) => {
        const { pid, m } = resolvePartner(st, "darya");
        const voice = {
          valeria: L(
            "«Пневматична гвинтівка ІЖ із дещо збитим ціликом на дві поділки ліворуч... — примружує смарагдове око Валерія. — Не думай галантно дарувати мені трофеї, Болбочан: позмагаймося на рахунок, по-чесному!»",
            "\"An IZH spring air-rifle with its rear sight drifting two clicks left...\" Valeria narrows one emerald eye competitively. \"Do not dare patronize me with gift-wrapped trophies, Bolbochan—let us shoot head-to-head for top score!\""
          ),
          sofiya: L(
            "«Який милий порцеляновий рудий котик на верхній поличці — викапаний наш Шредінгер! Я сама стріляти не дуже люблю, зате випити холодної грушевої газировки, поки ти влучиш у мішень, було б чудово».",
            "\"Look at that darling porcelain ginger cat on the upper shelf—the spitting image of our Schrödinger! I was never fond of shooting rifles myself, though sipping cold pear soda while you win him would be lovely.\""
          ),
          darya: L(
            "«Ха! Відстань десять метрів, рухомі ведмедики й вітрячок! Ставлю слово гвардійського сержанта, Петре, що покладу п'ять із п'яти швидше за твою балістичну формулу! Беремо дві гвинтівки на спір?!»",
            "\"Ha! Ten-meter range, hinged tin bears, and a spinning windmill! I bet my Guards sergeant's stripes I drop five out of five faster than your ballistic equations, Petro! Two rifles—winner takes bragging rights?!\""
          ),
          marta: L(
            "«Прикладна задача зовнішньої балістики з поправкою на пружинний поршень! Ану берімо обидві гвинтівки, Петре — перевіримо в прямому експерименті, чия оптика точніша!»",
            "\"An applied exterior-ballistics test factoring spring-piston compression! Grab the second rifle right now, Petro—let's run a head-to-head precision trial and see whose aim reigns supreme!\""
          ),
          klava: L(
            "«Змагатися з фізиком-офіцером у стрільбі — задоволення сумнівне, Професоре! А от якщо кавалер красиво виб'є дамі отого порцелянового котика й пригостить подвійним сиропом \"Дюшес\" — оце шик!»",
            "\"Trading target scores at a dusty booth isn't a lady's idea of glamour, Professor! Now watching a sharp-eyed gentleman win me that porcelain cat over double-syrup pear sodas—that's pure Odesa style!\""
          ),
          nino: L(
            "«Ой, як смачно шипить золота грушева газировка з бульбашками — а на полиці який чарівний рудий котик! Виграй його мені на згадку, Петре, і візьмімо дві склянки з подвійним сиропом!»",
            "\"Ooh, listen to that golden pear soda fizzing in the glass—and look at that adorable little ginger cat prize! Win him for me as a keepsake, Petro, and let's toast with double-syrup tumblers!\""
          ),
          gena: L(
            "«У школі Тсоавіахіму я мав значок зі стрільби, Петре! Тільки не піддавайся мені як молодшому — давай візьмемо по п'ять кульок і чесно позмагаємося, хто більше мішеней покладе!»",
            "\"Back in school marksmanship club I earned my sharpshooter badge, Petro! Don't go easy on me like a junior student—let's each take five pellets and settle top score fair and square!\""
          ),
          rajesh: L(
            "«Я приїхав на Урал саме для того, щоб ніколи не брати до рук зброї навіть жартома, Петре, — м'яко всміхається Радж. — Але із захватом повболіваю за твій постріл за склянкою солодкої грушевої води!»",
            "\"I came all the way to the Urals precisely so I would never take up arms even in sport, Petro,\" Raj smiles gently. \"Yet I will gladly cheer your marksmanship over two sparkling glasses of sweet pear soda!\""
          )
        };
        return [
          {
            protagMood: L("Ярмарковий настрій", "Fairground Spark"),
            stage: { center: { char: pid, mood: L("Біля прилавка тиру", "At the Booth Counter"), emote: "🎯" } },
            text: L(
              `У яскраво розфарбованому павільйоні тиру біля Будинку культури пахне збройовим мастилом і солодким грушевим сиропом «Дюшес», а бляшані ведмедики й млинки дзвінко клацають на завісах.`,
              `Inside the brightly painted shooting gallery beside the Dom Kultury, the air mingles oiled spring-steel with sweet caramelized 'Duchesse' pear syrup while hinged tin bears and windmills clang briskly along the backstop.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Сяйво сифона", "Sparkling Gazirovka"), emote: "🥤" } },
            text: L(
              "Поруч за мармуровою стійкою шипить хромований скляний конус автомата «Газировка», наповнюючи гранчасті склянки крижаною шипучою водою за три копійки, а на полиці призів виблискує крихітний порцеляновий рудий котик.",
              "Right next door behind a marble counter, a chrome-and-glass *gazirovka* dispenser hisses sparkling ice-cold soda into faceted tumblers, while high on the prize shelf gleams a tiny glazed porcelain ginger cat."
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Живий інтерес", "Lively Spark"), emote: "✨" } },
            text: voice[pid] || voice.darya
          },
          {
            speaker: "bolbochan",
            protagMood: L("Прицільне око", "Steady Sight"),
            text: L(
              "Старий тирник у синьому халаті викладає перед нами на обшитий сукном бар'єр дві переламні пневматичні гвинтівки та жменю свинцевих кульок у бляшаному блюдці.",
              "The elderly booth keeper in his blue smock lays two break-barrel air rifles and a little tin saucer of lead pellets across the baize-covered counter before us."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Порцеляновий приз", "Eyeing the Prize"), emote: "🐱" } },
            text: L(
              `${m.ukNom} переводить погляд із порцелянового котика на мене, і в ${m.f ? "її" : "його"} очах виразно читається настрій цього недільного вечора.`,
              `${m.en} glances from the little porcelain cat back to me, ${m.poss} eyes plainly revealing what sort of Sunday memory ${m.subj}'d treasure most.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("На лінії вогню", "Step Up to the Counter"), emote: "💗" } },
            text: L(
              "Залишається обрати тон нашої розваги біля прилавка: азартне змагання стрільців на рахунок чи теплий ярмарковий подарунок під дві склянки шипучої грушевої води?",
              "One choice sets the tone at the counter: a spirited marksmanship duel for top score, or winning the porcelain keepsake as a sweet gift over two double-syrup pear sodas?"
            )
          }
        ];
      },
      choices: (st) => {
        const pid = st.selectedDatePartner || "darya";
        const likesComp = VENUE_STYLE.shooting_gallery.competitive.includes(pid);
        return [
          {
            label: L("Кинути виклик на точність із пневматичної гвинтівки — хто виб'є більше мішеней, той обирає приз!", "Challenge them to a friendly air-rifle shootout—highest score claims the porcelain cat!"),
            effects: { affection: { [pid]: likesComp ? 14 : -4 }, noRivalry: true },
            next: likesComp ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Виграти порцелянового котика в подарунок і купити дві склянки шипучої грушевої газировки з подвійним сиропом.", "Win the porcelain cat as a gift for them and buy two sparkling double-syrup pear sodas."),
            effects: { affection: { [pid]: !likesComp ? 14 : -4 }, noRivalry: true },
            next: !likesComp ? "date_venue_spark" : "date_venue_awkward"
          },
          {
            label: L("Вихопити гвинтівку з рук і насуплено вимагати перегравання після промаху.", "Snatch the air-rifle back and grumpily argue with the booth keeper after missing a shot."),
            effects: { affection: { [pid]: -12 }, resentment: { [pid]: 1 }, noRivalry: true },
            next: "date_venue_cold"
          }
        ];
      }
    },

    date_any_kalyna_sunset: {
      chapter: () => L("ПОЗА МОНАСТИРЕМ • КАЛИНОВИЙ БЕРЕГ НА ЗАХОДІ СОНЦЯ", "OUTSIDE THE MONASTERY • KALYNA SHORE AT SUNSET"),
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      clearStage: true,
      lines: (st) => {
        const { pid, m } = resolvePartner(st, "sofiya");
        const voice = {
          valeria: L(
            "«Яка дивовижна тиша над цим озером, Петре... Жодного радіо, жодного кроку за спиною — тільки золоте плесо й білий калиновий цвіт. Посидьмо тут мовчки за гарячим чаєм, поки сонце не сіло».",
            "\"What astonishing stillness rests upon this water, Petro... Not a radio static hiss, not a bootstep behind us—only amber ripples and snowy *kalyna* blossoms. Let us sit quietly over hot tea until the sun sinks.\""
          ),
          sofiya: L(
            "«Білий калиновий цвіт над вечірньою водою — точнісінько як біля бабусиної хати на Полтавщині... Мені б тільки розстелити рушник на лавці й у тиші дивитися з тобою, як згасає зоря».",
            "\"White *kalyna* blossoms leaning over twilight water—just like beside my grandmother's cottage in Poltava province... All I wish is to spread our rushnyk on the bench and watch the sunset fade beside you in quiet peace.\""
          ),
          darya: L(
            "«Ой, скільки білого цвіту насипало, мов мереживо! Мене в дитинстві сестри вчили плести весняні віночки під тиху пісню біля річки — покажеш, як у вас в Україні калиновий вінок сплітають, Петре?»",
            "\"Oh, look at all those snowy blossoms hanging like lace! Back home my sisters used to weave spring wreaths while humming folk songs along the riverbank—will you weave one with me and hum a tune, Petro?\""
          ),
          marta: L(
            "«Спектр призахідного заломлення на тихій воді під білими пелюстками такий чистий, що будь-який зайвий рух лише зіпсує гармонію... Просто налиймо гарячого чаю й мовчки споглядаймо небо».",
            "\"The sunset refraction spectrum across still water beneath white petals is so serene that chatter would only disturb the wave function... Let us pour warm tea on the bench and watch the sky in stillness.\""
          ),
          klava: L(
            "«Не думала я, Професоре, що посеред Уралу ти знайдеш справжній український гай! Сплети-но мені білий віночок і заспівай ту тиху вечірню пісню — нехай вітер несе її по золотих хвилях!»",
            "\"Leave it to you, Professor, to discover a genuine blooming Ukrainian shore hidden in the Urals! Weave a snowy blossom wreath with me and hum that soft folk melody across the golden ripples!\""
          ),
          nino: L(
            "«Ой, як казково пахне медом і весняною водою! У Грузії біля вечірнього озера завжди плетуть вінки з польового цвіту й тихо наспівують удвох — заспіваймо разом під шелест хвиль, Петре!»",
            "\"Oh, how magically the dusk smells of honeyed blossoms and lake water! Back in Georgia by a sunset shore we weave spring flower crowns and hum gentle folk tunes together—sing softly with me, Petro!\""
          ),
          gena: L(
            "«Таке відчуття, Петре, ніби ми вийшли за межі самої шарашки в якийсь інший, мирний світ... Можна ми просто розіллємо гарячий чай на рушнику й посидимо в цій добрій тиші удвох?»",
            "\"It feels as though we stepped clean outside the sharashka into a peaceful world, Petro... Could we simply pour warm tea on the embroidered cloth and sit together inside this quiet hush?\""
          ),
          rajesh: L(
            "«У Ведах вечірні сутінки над тихою водою називають *сандх'я* — священною годиною мовчазного споглядання, Петре. Розлиймо гарячий чай на твоєму вишитому рушнику й зустріньмо першу зорю без зайвих слів».",
            "\"In our tradition, twilight over still water is *sandhya*—the sacred hour of silent contemplation, Petro. Let us pour warm tea atop your embroidered rushnyk and greet the evening star in tranquil silence.\""
          )
        };
        return [
          {
            note: "ukrainian_kalyna",
            protagMood: L("Калиновий спомин", "Kalyna Reverie"),
            stage: { center: { char: pid, mood: L("Захід над озером", "Lakeside Sunset"), emote: "🌸" } },
            text: L(
              `У тихий недільний надвечір ми з ${m.ukIns} виходимо за монастирську браму вузькою лісовою стежкою до нашого потаємного Калинового берега, схованого від чужих очей за старими соснами.`,
              `In the quiet hush of Sunday late afternoon, ${m.en} and I slip beyond the monastery gate along a narrow woodland trail to our secluded Kalyna Shore, screened from prying eyes behind ancient pines.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Білий цвіт над водою", "Blossoms Over Amber Water"), emote: "🌅" } },
            text: L(
              "Розлогі кущі української калини, висаджені ще засланцями вісімнадцятого століття, схиляють пишні білосніжні суцвіття над дзеркальною гладдю озера, яку низьке сонце фарбує в розплавлене золото й пурпур.",
              "Arching bushes of Ukrainian *kalyna*, planted generations ago by eighteenth-century exiles, dip snowy-white lace clusters low over mirror-still lake water painted amber and rose by the sinking sun."
            )
          },
          {
            speaker: "bolbochan",
            protagMood: L("Тиха любов до дому", "Homeland Memory"),
            text: L(
              "«В Україні кажуть: без верби і калини нема Батьківщини, — стиха мовлю я, торкаючись ніжної білої пелюстки. — Навіть за дві тисячі верст від Києва вона цвіте так, ніби береже для нас пам'ять дому».",
              "\"Back home in Ukraine we say: without willow and *kalyna*, there is no homeland,\" I murmur, brushing a delicate white petal. \"Even two thousand versts from Kyiv, it blooms here as if keeping the memory of home alive for us.\""
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Лагідний відгук", "Moved by the Shore"), emote: "💗" } },
            text: voice[pid] || voice.sofiya
          },
          {
            stage: { center: { char: pid, mood: L("Дерев'яна лавка", "Mossy Shore Bench"), emote: "✨" } },
            text: L(
              "На старій дерев'яній лавці край берега лежить мій термос із липовим чаєм та згорнутий полотняний рушник, а легкий вечірній вітерець струшує перші білі пелюстки на золоті брижі.",
              "Beside the mossy timber bench along the bank rest my thermos of linden-blossom tea and a folded embroidered *rushnyk*, while a gentle dusk breeze shakes the first white petals across golden ripples."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Час золотих сутінків", "Golden Hour Choice"), emote: "🌙" } },
            text: L(
              `Сонце торкається далекого лісового обрію, і ${m.ukNom} повертається до мене у м'якому вечірньому сяйві — як ми проведемо цю дорогоцінну годину біля калинової води?`,
              `As the sun kisses the distant timbered ridge, ${m.en} turns toward me in the warm amber glow—how shall we share this precious twilight hour beside the blossoming *kalyna*?`
            )
          }
        ];
      },
      choices: (st) => {
        const pid = st.selectedDatePartner || "sofiya";
        const poeticLovers = ["sofiya", "valeria", "rajesh", "marta", "gena"];
        const isPoetic = poeticLovers.includes(pid);
        return [
          {
            label: L("Розстелити вишитий рушник на лавці, розлити гарячий чай і в тиші милуватися заходом сонця над водою.", "Spread the embroidered rushnyk on the bench, pour warm tea, and watch the sunset in tender silence."),
            effects: { affection: { [pid]: isPoetic ? 14 : 9 }, suspicion: -3, noRivalry: true },
            next: "date_kalyna_sunset_warm"
          },
          {
            label: L("Сплести віночок із білих квіток калини та заспівати тиху пісню, поки вітер гонить золоті хвилі.", "Weave a spring wreath of white kalyna blossoms and hum a gentle folk song beside the shimmering ripples."),
            effects: { affection: { [pid]: !isPoetic ? 14 : 10 }, noRivalry: true },
            next: "date_kalyna_sunset_warm"
          },
          {
            label: L("Поглянути на годинник і сказати, що «романтика біля кущів — марна трата часу, пора до креслень».", "Check your wristwatch and grumble that 'staring at bushes is a waste of time—back to blueprints.'"),
            effects: { affection: { [pid]: -12 }, resentment: { [pid]: 1 }, noRivalry: true },
            next: "date_venue_cold"
          }
        ];
      }
    },

    // =========================================================================
    // 4. VENUE & KALYNA OUTCOME SCENES (4 SCENES x 6 COMPANION-VOICED BEATS)
    // =========================================================================
    date_venue_spark: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ЗІГРІТЕ СЕРЦЕ НА ШЛЯХУ ДОДОМУ", "ZARECHNY-404 • RADIANT WALK HOME"),
      bg: "town",
      music: "tender",
      clearStage: true,
      lines: (st) => {
        const { pid, m } = resolvePartner(st, "valeria");
        const voice = {
          valeria: L(
            "«Ти небезпечно прониклива людина, Петре Миколайовичу... — Валерія не приховує теплого рум'янцю під вуличним ліхтарем, міцніше беручи мене під руку. — Ти щоразу вгадуєш те, в чому я сама собі боюся зізнатися. Це була найкраща неділя за багато місяців».",
            "\"You are a dangerously perceptive man, Petro Mykolayovych...\" Valeria makes no effort to hide the warm blush beneath the streetlamp, holding my arm closer. \"You read what I scarcely admit to myself. This was the finest Sunday in months.\""
          ),
          sofiya: L(
            "«Ти так тонко відчуваєш людей без жодного зайвого слова, Петре... Коли ми отак ідемо вечірньою алеєю, мені здається, що навіть повітря навколо нас світиться теплом».",
            "\"You understand a person's heart without a single word needing to be spoken, Petro... Walking back beside you down this lantern avenue, the whole evening feels luminous.\""
          ),
          darya: L(
            "«Ух, оце вихідний — аж душа співає! Ти точно знаєш, чим мене порадувати, Петре! Клянуся, завтра я в лабораторії свинцеві екрани однією лівою переставлятиму від такого настрою!»",
            "\"Whew, what an outing—my whole heart's singing! You knew to the letter what makes me light up, Petro! Tomorrow morning I'll shift those lead reactor shields one-handed on pure happiness!\""
          ),
          marta: L(
            "«Абсолютний резонанс частот! Звідки ти знав, що саме це приведе мої нейрони в стан чистої ейфорії, Петре?! Вважатиму сьогоднішній вечір нашим найкращим спільним відкриттям!»",
            "\"Absolute frequency resonance! How did you calculate the exact choice to send my neurons into pure euphoria, Petro?! I officially log tonight as our finest joint discovery yet!\""
          ),
          klava: L(
            "«Ну й кавалер же мені дістався — читає бажання швидше, ніж одеський картяр мічену колоду! Ходімо повільніше, Професоре, не хочу, щоб цей вечір так швидко закінчувався».",
            "\"What a gentleman I landed—reading a lady's wishes faster than an Odesa cardsharp reads a marked deck! Slow your stride, Professor; I refuse to let an evening this good end early.\""
          ),
          nino: L(
            "«Вах, Петре, ти просто золото! Влучив точнісінько в саме серце! Якби в мене зараз під рукою був келих \"Сапераві\", я виголосила б за тебе півгодинний тост просто посеред бульвару!»",
            "\"Vakh, Petro, you are pure gold—straight to the center of my heart! If I had a glass of ruby Saperavi in hand right now, I'd deliver a thirty-minute toast to you in the middle of the boulevard!\""
          ),
          gena: L(
            "«Чесне слово, Петре, зі мною ще ніхто в житті не був таким уважним... Ти завжди пам'ятаєш, що мені по-справжньому до душі. У мене аж щоки горять від щастя!»",
            "\"Honest to goodness, Petro, nobody in my whole life has ever paid attention to me the way you do... You knew right away what mattered to me. My cheeks haven't stopped glowing all evening!\""
          ),
          rajesh: L(
            "«У бенгальській мові є прекрасне слово *антар'ямі*, Петре — той, хто чує тиху музику чужого серця зсередини. Сьогодні ти подарував мені вечір справжнього сонячного щастя!»",
            "\"In Bengali we cherish the word *antaryami*, Petro—one who hears the quiet music inside another soul. Tonight you gifted me an evening of pure sunlit joy!\""
          )
        };
        return [
          {
            protagMood: L("Тепла радість", "Heartfelt Spark"),
            stage: { center: { char: pid, mood: L("Щасливий рум'янець", "Radiant Blush"), emote: "💗" } },
            text: L(
              `Я влучив просто в серце! Очі ${m.ukGen} спалахують щирим захватом, і вже на виході до вечірнього бульвару Зарічного-404 між нами лунає легкий, безтурботний сміх.`,
              `I read ${m.poss} heart to perfection! ${m.en}'s eyes light up with unmistakable delight, and as we step out onto Zarechny-404's lantern-lit boulevard, bright, effortless laughter spills into the evening air.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Попідруки бульваром", "Arm in Arm"), emote: "✨" } },
            text: L(
              `Не ховаючи щасливого рум'янцю, ${m.ukNom} тепло бере мене під руку, прилаштовуючись плечем до мого пальта під м'яким золотим світлом вуличних ліхтарів.`,
              `Making no effort to hide a warm blush, ${m.en} slips an arm fondly through mine, leaning close against my coat shoulder beneath the amber pools of the streetlamps.`
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Відверта ніжність", "Glowing Confession"), emote: "💞" } },
            text: voice[pid] || voice.valeria
          },
          {
            speaker: "bolbochan",
            protagMood: L("Лагідна посмішка", "Warm Devotion"),
            text: L(
              "«У хорошій фізиці й у справжній близькості закон один: достатньо уважно слухати людину, яка тобі дорога», — м'яко усміхаюся я у відповідь, накриваючи долонею теплі пальці на своєму рукаві.",
              "\"Good physics and genuine closeness obey the same law: one need only listen carefully to someone dear,\" I smile softly in return, covering the warm fingers resting on my sleeve."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Під останнім ліхтарем", "Under the Corner Lamp"), emote: "🌟" } },
            text: L(
              "Біля кутового ліхтаря перед підйомом до монастиря ми ще на хвилину сповільнюємо крок, розділяючи ту тиху, рідкісну гармонію, коли двом людям не потрібно жодних пояснень.",
              "Beside the corner lantern below the monastery rise we slow our steps one moment longer, savoring that rare, luminous harmony when two people need zero explanations."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Світлий фінал неділі", "Warm Sunday Close"), emote: "🌙" } },
            text: L(
              `Проходячи крізь вартову браму Об'єкта-404, ${m.ukNom} дарує мені останній сяючий погляд на добраніч — перетворюючи майбутній робочий тиждень на легке очікування нової зустрічі.`,
              `Passing back through the Object-404 gatehouse, ${m.en} offers me one final radiant goodnight glance—turning the entire workweek ahead into warm anticipation of our next hour together.`
            )
          }
        ];
      },
      next: "week_end_step"
    },

    date_venue_awkward: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ТРОХИ НЕ В ТОЙ ТАКТ", "ZARECHNY-404 • SLIGHTLY OUT OF STEP"),
      bg: "town",
      music: "comedy",
      clearStage: true,
      lines: (st) => {
        const { pid, m } = resolvePartner(st, "valeria");
        const voice = {
          valeria: L(
            "«Кхм... Оригінальний підхід до недільного дозвілля, Болбочан, хоча й дещо повз мої вподобання. Утім, зарахую тобі старанність — наступного разу будь уважнішим до деталей».",
            "\"Ahem... An unorthodox tactical call for Sunday leisure, Bolbochan, if somewhat wide of my actual tastes. Still, I shall credit the effort—pay closer attention to reconnaissance next time.\""
          ),
          sofiya: L(
            "«Ні-ні, Петре, все було дуже мило, справді! Просто я... мабуть, трохи інакше уявляла наш вечір, але головне, що ми все одно прогулялися разом».",
            "\"No, truly, Petro, it was perfectly sweet of you! I suppose I simply pictured a slightly different mood for us tonight—though walking out together still makes me glad.\""
          ),
          darya: L(
            "«Ох, товаришу професоре, я в таких делікатних манерах завжди гублюся мов новобранець на плацу! Нічого страшного, зате посміялися — наступної неділі реванш за мною!»",
            "\"Aw, Comrade Professor, you caught me flat-footed like a fresh recruit on parade ground! No harm done, though—we got a chuckle out of it, and next Sunday we'll find our stride!\""
          ),
          marta: L(
            "«Гм! Експеримент дав несподіване фазове зміщення відносно мого темпераменту, Петре! Не критично для реактора, але занотуй у лабораторний журнал мої справжні параметри!»",
            "\"Hmm! Tonight's field trial yielded an unexpected phase shift relative to my temperament, Petro! Nothing catastrophic, mind you—just log my true calibration parameters for our next run!\""
          ),
          klava: L(
            "«Ой, Професоре, для генія теоретичної фізики ти сьогодні кумедно промахнувся повз одеський характер! Але за щиру спробу ставлю тобі четвірку з мінусом і пробачаю!»",
            "\"Oh, Professor—for a master of theoretical physics you missed an Odesa girl's wavelength by half a block tonight! Still, for earnest effort I'll award a passing mark and forgive you!\""
          ),
          nino: L(
            "«Хі-хі, Петре, ти сьогодні такий кумедний — обрав точнісінько навпаки від того, чого просила душа! Та нічого, я на друзів через дрібниці не дуюся, наступного разу вгадаєш!»",
            "\"Hee-hee, Petro, how funny—you picked the exact opposite of what my heart was bouncing for! Never mind, though; I never sulk at dear friends over trifles. Next Sunday you'll nail it!\""
          ),
          gena: L(
            "«Я... мабуть, трохи розгубився й не зумів підтримати твій настрій, вибач, Петре! Нічого, ми ж тільки вчимося вгадувати звички одне одного поза лабораторією».",
            "\"I... got a bit flustered trying to keep up with that style, sorry, Petro! It's alright, though—we're still learning each other's rhythms outside the blackboard hall.\""
          ),
          rajesh: L(
            "«Ха-ха, нічого страшного, мій друже! Навіть два музиканти інколи беруть різні раґи на початку концерту — головне, що сміємося ми після цього разом!»",
            "\"Ha-ha, think nothing of it, my dear friend! Even seasoned musicians occasionally strike up two different ragas on the opening bar—what matters is sharing a warm laugh afterward!\""
          )
        };
        return [
          {
            protagMood: L("Курйозний промах", "Comical Misread"),
            stage: { center: { char: pid, mood: L("Ніякова посмішка", "Polite Awkwardness"), emote: "😅" } },
            text: L(
              `Уже за хвилину стає очевидно, що цього разу моя інтуїція дала легку похибку. ${m.ukNom} старається ввічливо підтримати затію, проте в очах проскакує кумедна розгубленість.`,
              `Within a minute it becomes comically clear that my intuition missed ${m.poss} natural wavelength by a notch. ${m.en} gamely plays along out of politeness, though a flicker of bewildered amusement dances in ${m.poss} eyes.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Вечірній бульвар", "Boulevard Stroll"), emote: "🏮" } },
            text: L(
              `Коли ми виходимо назад на сосновий бульвар Зарічного-404, між нами на кілька кроків повисає трохи кумедна, делікатна пауза.`,
              `As we step back out onto Zarechny-404's pine-lined boulevard, a brief, mildly sheepish pause hangs in the crisp evening air between us.`
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Добродушна іронія", "Good-Natured Grace"), emote: "✨" } },
            text: voice[pid] || voice.valeria
          },
          {
            speaker: "bolbochan",
            protagMood: L("Самоіронія під вусами", "Self-Deprecating Charm"),
            text: L(
              "Я винувато торкаюся вусів і дістаю з кишені пальта кульок м'ятних льодяників із міського кіоску: «Визнаю експериментальну похибку Головного конструктора. Дозвольте компенсувати льодяником?»",
              "Touching my mustache ruefully, I produce a paper twist of peppermint drops from the kiosk: \"The Chief Designer freely confesses an observational error. May a humble mint drop make partial amends?\""
            )
          },
          {
            stage: { center: { char: pid, mood: L("Теплий смішок", "Tension Melted"), emote: "🙂" } },
            text: L(
              `Ніяковість одразу тане в легкому спільному смішку, і решту дороги під ліхтарями ми вже спокійно обговорюємо кумедні подробиці нашого вечора.`,
              `The awkwardness melts immediately into an easy shared chuckle, and down the rest of the lantern-lit avenue we trade lighthearted commentary on the afternoon.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Нотатка на майбутнє", "Lesson Remembered"), emote: "🌙" } },
            text: L(
              `Біля монастирської брами ми прощаємося цілком приязно, а я подумки закарбовую в пам'яті, що саме по-справжньому близьке серцю ${m.ukGen} на наступну неділю.`,
              `At the monastery gate we part on warm, friendly terms while I tuck away a clear mental note of what genuinely makes ${m.en} shine for next Sunday.`
            )
          }
        ];
      },
      next: "week_end_step"
    },

    date_venue_cold: {
      chapter: () => L("ЗАРІЧНИЙ-404 • ХОЛОДНА ТИША ДО БРАМИ", "ZARECHNY-404 • FROST BETWEEN SHOULDERS"),
      bg: "town",
      music: "valse_noir",
      clearStage: true,
      lines: (st) => {
        const { pid, m } = resolvePartner(st, "valeria");
        const voice = {
          valeria: L(
            "«Досить, в'язню Болбочан. — Обличчя Валерії миттєво кам'яніє в офіційну маску майора держбезпеки, а рука в чорній шкірі застібає шинель до підборіддя. — Якщо вихід у місто зі мною для вас прикра повинність, повертаємося на об'єкт негайно».",
            "\"That will do, Prisoner Bolbochan.\" Valeria's expression freezes instantly behind her state-security mask as black-gloved fingers button her greatcoat to the chin. \"If stepping out with me feels like an imposition, we return to the compound at once.\""
          ),
          sofiya: L(
            "«Ох... вибач, Петре, я не знала, що забираю твій час. — Софія тихо опускає очі за окулярами й міцніше загортається у хустку. — Ходімо назад до лабораторії, не треба себе змушувати».",
            "\"Oh... forgive me, Petro, I had no idea I was imposing on your time.\" Sofiya lowers her gaze quietly behind her spectacles, drawing her shawl tight around her shoulders. \"Let us head back to the hall; please don't force yourself.\""
          ),
          darya: L(
            "«Он воно як... — Дар'я враз знічується, ховаючи великі долоні в кишені шинелі й дивлячись під чоботи. — Міг би й просто сказати, Петре, що тобі зі мною нудно. Я ж солдат, пряме слово краще за отаку зверхність розумію».",
            "\"So that's how it is...\" Darya shrinks back stiffly, shoving her hands deep into her greatcoat pockets and staring down at her boots. \"You could've just told me straight I bore you, Petro. A soldier takes plain honesty better than condescension.\""
          ),
          marta: L(
            "«Зарозуміло й зовсім не дотепно, Петре... — із голосу Марти миттєво зникає вся її кумедна театральність, лишаючи тільки тиху образу. — Я думала, принаймні з тобою мені не доведеться почуватися зайвою дивачкою».",
            "\"Cold and needlessly cutting, Petro...\" Every trace of theatrical bravado drains out of Marta's voice, leaving only quiet hurt. \"I thought with you, at least, I never had to feel like an unwanted oddity.\""
          ),
          klava: L(
            "«Красиво вмієш зіпсувати свято, Професоре, нічого не скажеш. — Усмішка Клави гасне, а погляд стає крижаним і гордим. — Не турбуйся проводжати під руку — дорогу до котельні я знаю без конвою».",
            "\"Quite a talent you have for spoiling a Sunday, Professor.\" Klava's teasing smile vanishes into cool Odesa pride. \"Don't trouble yourself offering an arm—I know my own way back to the monastery gate.\""
          ),
          nino: L(
            "«Навіщо ти так різко, Петре?.. — Ніно, яка зазвичай щебече без упину, раптом замовкає й кутає підборіддя у вовняний шарф. — У нас удома навіть чужинцю за столом такого холоду не показують».",
            "\"Why speak so harshly, Petro?..\" Normally sparkling with chatter, Nino falls utterly quiet and buries her chin inside her wool scarf. \"Back home we wouldn't show such frost even to a stranger at our table.\""
          ),
          gena: L(
            "«Зрозумів... вибачте, що нав'язався, професоре Болбочан. — Гена болісно прикушує губу, вмить відступаючи на крок убік. — Не хвилюйтеся, більше з дурними недільними прогулянками лізти не буду».",
            "\"Understood... sorry for bothering you, Professor Bolbochan.\" Gena bites his lip hard, stepping half a pace away as old insecurities sting straight back. \"Don't worry—I won't pester you with Sunday outings again.\""
          ),
          rajesh: L(
            "«Мені прикро, Петре, що сьогоднішній вечір став для тебе тягарем. — У темних очах Раджа гасне звичне сонячне тепло, поступаючись тихому смутку. — Повернімося мовчки, не варто ранити одне одного далі».",
            "\"It grieves me that our afternoon felt like a burden to you, Petro.\" The sunlit warmth fades from Raj's dark eyes into quiet, dignified sorrow. \"Let us walk back in peace rather than bruise each other further.\""
          )
        };
        return [
          {
            protagMood: L("Гіркий осад", "Bitter Chill"),
            stage: { center: { char: pid, mood: L("Зіпсований вечір", "Quietly Wounded"), emote: "❄️" } },
            text: L(
              `Тепло недільного вечора вимерзає за одну необережну секунду. Посмішка зникає з обличчя ${m.ukGen}, немов хтось різко загасив свічку на протязі.`,
              `Every trace of Sunday warmth freezes in a single careless heartbeat. The smile vanishes from ${m.en}'s face as abruptly as a candle snuffed out by an icy draft.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Застебнуте пальто", "Turned Away"), emote: "🌨️" } },
            text: L(
              `Відвівши погляд убік, ${m.ukNom} мовчки застібає верхній ґудзик пальта до самого підборіддя і перш${m.f ? "ою" : "им"} ступає на холодний тротуар.`,
              `Looking sharply away, ${m.en} buttons ${m.poss} coat collar tightly up to the chin and steps out onto the cold pavement ahead of me.`
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Крижана образа", "Dignified Reproach"), emote: "💔" } },
            text: voice[pid] || voice.valeria
          },
          {
            speaker: "bolbochan",
            protagMood: L("Запізнілий жаль", "Belated Regret"),
            text: L(
              "Різкість власних слів запізно відлунює у вухах. Я роблю пів кроку, щоб перепросити, але перед цією замкненою спиною будь-яке виправдання звучить фальшиво.",
              "Too late, the brusque edge of my own words echoes back across the quiet street. I start to offer a half-apology, yet before that stiffened posture every excuse sounds hollow."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Важке мовчання", "Two Yards Apart"), emote: "🌑" } },
            text: L(
              "Усю дорогу вздовж сутінкового бульвару наші кроки лунають нарізно — між нашими плечима тягнеться півтора метра колючої уральської прохолоди.",
              "All the way down the twilight avenue our footsteps ring out separately—two yards of brittle Ural chill stretching between our shoulders like an invisible wall."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Холодне прощання", "Curt Goodnight"), emote: "🚪" } },
            text: L(
              `Біля прохідної монастиря ${m.ukNom} лише стримано киває мені без жодного погляду й швидко зникає у темному коридорі — залишаючи гіркий урок, який доведеться виправляти щирістю.`,
              `Inside the monastery gatehouse ${m.en} gives one curt, averted nod and disappears quickly down the corridor—leaving behind a sting only genuine humility will mend.`
            )
          }
        ];
      },
      next: "week_end_step"
    },

    date_kalyna_sunset_warm: {
      chapter: () => L("КАЛИНОВИЙ БЕРЕГ • БІЛИЙ ЦВІТ І ЗОЛОТА ГЛАДЬ", "KALYNA SHORE • SNOWY PETALS ON AMBER WATER"),
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      clearStage: true,
      lines: (st) => {
        const { pid, m } = resolvePartner(st, "sofiya");
        const voice = {
          valeria: L(
            "«Коли дивишся, як білі пелюстки пливуть по золотій воді, Петре, вся імперія з її наказами й трибуналами здається далеким міражем... Запам'ятаймо цей берег таким — тільки нашим».",
            "\"Watching these white petals drift across amber water, Petro, the entire empire with its decrees and tribunals feels like a distant mirage... Let us remember this shore exactly like this—ours alone.\""
          ),
          sofiya: L(
            "«Чуєш, як тихо зітхає очерет під калиновим віттям?.. Уперше з тридцять сьомого року моє серце б'ється так рівно й спокійно, бо поруч сидиш ти, Петре».",
            "\"Hear how softly the reeds sigh beneath the *kalyna* boughs?.. For the first time since thirty-seven my heart beats utterly calm and unafraid, because you are sitting right beside me, Petro.\""
          ),
          darya: L(
            "«Я раніше думала, що справжній спокій тільки у сні буває, Петре... А отак сидиш із тобою під білою калиною над вечірнім озером — і ніякої броні носити не треба».",
            "\"I used to reckon peace like this only visited folks in dreams, Petro... Sitting beside you beneath blooming white *kalyna* by the sunset water, I don't have to wear armor at all.\""
          ),
          marta: L(
            "«Жоден штучний спектр у лабораторії ніколи не зрівняється з оцим живим золотом на воді й запахом калинового цвіту... Не ворушися, Петре — нехай ця хвилина триває вічність».",
            "\"Not a single laboratory spectrum on earth will ever rival living sunset gold across water and the fragrance of *kalyna* bloom... Stay very still, Petro—let this minute stretch into eternity.\""
          ),
          klava: L(
            "«Я все життя вміла домовитися з будь-якою бурею, Професоре, а от до такої чистої тиші виявилася беззбройною... Добре, що поруч є твоє плече».",
            "\"All my life I knew how to hustle my way through any storm, Professor, yet quiet beauty this pure leaves me completely disarmed... Good thing your shoulder is right here.\""
          ),
          nino: L(
            "«Так ніжно й світло на душі, Петре, що навіть слів для тосту шукати не хочеться — нехай замість нас сьогодні говорять вечірні хвилі й білий калиновий цвіт».",
            "\"My heart feels so luminous and full, Petro, that for once I don't even want to invent a toast—tonight let the golden ripples and snowy *kalyna* petals speak for us both.\""
          ),
          gena: L(
            "«Я завжди боявся тиші, Петре, бо в ній згадуєш самотність... А тут, під білою калиною поруч із тобою, тиша найтепліша в усьому світі».",
            "\"All my life silence scared me, Petro, because silence used to mean loneliness... Yet here beneath the white *kalyna* beside you, the quiet feels warmer than anything on earth.\""
          ),
          rajesh: L(
            "«Білі пелюстки твоєї української калини на вечірній воді світяться мов нічні лотоси на озері мого дитинства, Петре. Де є любов і пам'ять — там завжди дім».",
            "\"The snowy petals of your Ukrainian *kalyna* floating across dusk water glow just like night lotuses on the lakes of my childhood, Petro. Wherever love and memory meet—there stands home.\""
          )
        };
        return [
          {
            cg: "cg_kalyna_sunset_date",
            protagMood: L("Вечірня благодать", "Sunset Grace"),
            stage: { center: { char: pid, mood: L("Золотий захід і ніжність", "Sunset Glow & Tenderness"), emote: "🌸" } },
            text: L(
              "Білосніжні пелюстки калини повільно зриваються з розлогих гілок, кружляють у теплому вечірньому повітрі й невагомо лягають на багряно-золоте дзеркало озера.",
              "Snowy-white *kalyna* petals drift free from arching boughs, spiraling slowly through the warm dusk air to settle weightlessly across the amber-and-crimson mirror of the lake."
            )
          },
          {
            stage: { center: { char: pid, mood: L("Чай на рушнику", "Tea on the Rushnyk"), emote: "☕" } },
            text: L(
              "На вишитому полотняному рушнику поміж нас парують дві склянки запашного липового чаю, вбираючи медовий подих весняного цвіту та свіжість вечірньої води.",
              "Atop the embroidered linen *rushnyk* spread between us, two glasses of fragrant linden tea steam softly, mingling with the honeyed breath of spring blossoms and cool lake mist."
            )
          },
          {
            speaker: pid,
            stage: { center: { char: pid, mood: L("Шепіт над плесом", "Lakeside Whisper"), emote: "💗" } },
            text: voice[pid] || voice.sofiya
          },
          {
            speaker: "bolbochan",
            protagMood: L("Глибокий спокій", "Unbroken Peace"),
            text: L(
              `Я мовчки обіймаю ${m.ukAcc} за плечі, відчуваючи, як під цією квітучою калиною відступають усі тривоги, шифри й залізні мури по той бік соснового бору.`,
              `Wordlessly I draw an arm gently around ${m.en}'s shoulders, feeling every cipher, interrogation shadow, and iron wall beyond the pine woods dissolve beneath the blooming *kalyna*.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Пригорнувшись до плеча", "Resting Close"), emote: "✨" } },
            text: L(
              `${m.ukNom} довірливо пригортається щокою до мого плеча, і ми ще довго стежимо, як останні золоті стрічки заходу повільно тануть у глибокій фіалковій синяві неба.`,
              `${m.en} rests ${m.poss} cheek trustingly against my shoulder as we watch the last ribbons of molten sunset gold dissolve into deep violet twilight across the ripples.`
            )
          },
          {
            stage: { center: { char: pid, mood: L("Перша вечірня зоря", "First Evening Star"), emote: "🌙" } },
            text: L(
              "Коли над верхівкою калини спалахує перша чиста вечірня зоря, ми тихо повертаємося лісовою стежкою до монастиря — зберігаючи цей золотий берег у самому серці.",
              "Only when the first clear evening star kindles above the *kalyna* crown do we follow the woodland path quietly back to the monastery—carrying that golden shore safe inside our hearts."
            )
          }
        ];
      },
      next: "week_end_step"
    }
  });
})();
