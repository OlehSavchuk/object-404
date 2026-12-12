// INTERCONNECTED ENSEMBLE WEAVES — EXPANDED CAST CHAPTERS (28) & 11-VENUE SUNDAY DATES (88)
// Losslessly weaves original-cast crossovers, state-reactive callbacks, and non-overlapping
// Sunday pass encounters across Zarechny-404 via window.weaveScene & window.spliceBeatsBeforeEnd.
(function () {
  "use strict";

  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  const aff = (st, id) => (st && st.affection && Number(st.affection[id])) || 0;
  const ch = (st, id) => (st && st.charChapter && Number(st.charChapter[id])) || 1;
  const moleCount = (st) => (st && Number(st.moleClues)) || 0;
  const battalionVal = (st) => (st && Number(st.battalion)) || 20;
  const samizdatVal = (st) => (st && Number(st.samizdat)) || 1;

  if (typeof window.weaveScene !== "function" || typeof window.spliceBeatsBeforeEnd !== "function") {
    return;
  }

  // ===========================================================================
  // PART 1: ORIGINAL-CAST CROSSOVERS & STATE CALLBACKS FOR EXPANDED CHAPTERS
  // (nino_ch_1..6, gena_ch_1..6, rajesh_ch_1..6, lev_seminar_1..6, bubnov_ch_1..4)
  // ===========================================================================

  // --- NINO CH. 1 (4 beats: Darya & Comrade Schrödinger sniff out the muffle-furnace khachapuri) ---
  window.weaveScene("nino_ch_1", (base, st, L) => {
    const daryaWarm = aff(st, "darya") >= 28;
    const extra = [
      {
        speaker: "darya",
        stage: {
          left: { char: "nino", mood: L("Кулінарна оборона", "Culinary Defense"), emote: "🧀" },
          center: { char: "darya", mood: L("Підозрілий нюх!", "Suspicious Sniff!"), emote: "👃" },
          right: { char: "cat", mood: L("Варта біля сиру", "Guarding the Cheese"), emote: "🐾" }
        },
        text: L(
          "Раптом важкі дубові двері сушильної кімнати прочиняються на долоню, і на порозі виростає сержант Дар'я Громова в нічному караульному кожусі. Її ніс миттєво здригається від духу пряженого масла: «Так, громадяни хіміки! Чому з вентиляції третього муфеля тягне не оксалатами церію, а гарячим сирним тістом на весь коридор?!»",
          "Suddenly the heavy oak door of Drying Room #3 cracks open a handspan, framing Sergeant Darya Gromova in her night-patrol sheepskin. Her nostrils flare immediately at the drift of browned butter: \"Hold it right there, citizen chemists! Why does Muffle Vent Three smell like blistered cheese bread instead of cerium oxalates clear down the hall?!\""
        )
      },
      {
        speaker: "cat",
        stage: {
          left: { char: "nino", mood: L("Кахетинський маневр", "Kakhetian Gambits"), emote: "✨" },
          center: { char: "darya", mood: L("Обеззброєна котом", "Outflanked by a Cat"), emote: "😳" },
          right: { char: "cat", mood: L("Владне муркотіння", "Imperious Purr"), emote: "😼" }
        },
        text: L(
          "Товариш Шредінгер негайно виходить з-під терезів у в'язаному Софіїному шарфику, сідає просто на носок Дашиного валянка й дивиться на шестифутову гвардійку з таким прокурорським докором, що та кліпає очима й мимоволі опускає ліхтарик.",
          "Comrade Schrödinger immediately marches out from beneath the balance bench wearing Sofiya's knitted scarf, plants himself squarely atop Darya's felt boot, and fixes the six-foot guard with such prosecutorial feline reproach that she blinks and lowers her flashlight."
        )
      },
      {
        speaker: "nino",
        stage: {
          left: { char: "nino", mood: L("Щедрий підкуп", "Generous Bribe"), emote: "🥖" },
          center: { char: "darya", mood: L("Боротьба зі статутом", "Statute vs. Appetite"), emote: "🔥" },
          right: null
        },
        text: L(
          "Не розгубившись ані на мить, Ніно відщипує хрусткий, просякнутий розтопленим сулугуні ріжок другого човника й тисне його просто в Дашину рукавицю: «Це позапланове випробування висококалорійного пайка для вартового поста, сержанте Громова! Спробуй гарячим, поки протяг не остудив масло!»",
          "Not missing half a beat, Nino tears off the crisp, butter-drenched prow of the second cheese boat and presses it straight into Darya's glove: \"Unscheduled caloric-ballast testing for winter sentry duty, Sergeant Gromova! Eat it piping hot before the corridor draft chills the butter!\""
        )
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "nino", mood: L("Переможна усмішка", "Triumphant Grin"), emote: "🍷" },
          center: null,
          right: null
        },
        text: daryaWarm
          ? L(
              "Даша відкушує шматочок, на мить заплющує очі від блаженства й густо червоніє, зустрівшись зі мною поглядом: «Гм... білковий баланс затверджую, професоре Болбочан! Я затримаю обхід писаря на п'ятнадцять хвилин у західному крилі, але щоб о пів на одинадцяту реостат був чистий!» Вона тихо причиняє двері зовні.",
              "Darya takes one crunching bite, closes her eyes in brief rapture, and flushes scarlet on catching my gaze: \"Hmph... protein balance approved, Professor Bolbochan! I'll stall the duty clerk fifteen minutes in the west wing—just see that rheostat wiped spotless by half-past ten!\" She pulls the oak door quietly shut behind her."
            )
          : L(
              "Хруснувши золотистою скоринкою, Даша розгублено кашляє в кулак, ховаючи раптовий рум'янець: «Ну... хіба що як перевірка теплотворності! У журналі запишу: муфель №3 прогрівав шамот без порушень. Десять хвилин вам на прибирання крихт!» Важкі кроки гвардійки віддаляються коридором, прикриваючи наш тил.",
              "Crunching through the golden crust, Darya coughs gruffly into her fist to hide an involuntary flush: \"Well... strictly as a thermal-output check! My log reads Muffle Three curing firebrick without incident. Ten minutes to clear every crumb!\" Her heavy boots stride off down the corridor, shielding our flank."
            )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- NINO CH. 2 (3 beats: Sofiya & Marta marvel at the grape-tannin lanthanum crystals) ---
  window.weaveScene("nino_ch_2", (base, st, L) => {
    const sofiyaDeep = ch(st, "sofiya") >= 2 || aff(st, "sofiya") >= 30;
    const extra = [
      {
        speaker: "sofiya",
        stage: {
          left: { char: "nino", mood: L("Сяюча гордість", "Radiant Chemist's Pride"), emote: "❄️" },
          center: { char: "sofiya", mood: L("Щире захоплення", "Genuine Admiration"), emote: "🔬" },
          right: { char: "marta", mood: L("Блиск латунних окулярів", "Brass-Goggled Curiosity"), emote: "⚡" }
        },
        text: sofiyaDeep
          ? L(
              "Щойно кроки Раджеша стихають, біля нашого дубового столу зупиняються Софія Вишневська та Марта. Піднісши колбу до світла крізь круглі окуляри, Софія тепло всміхається мені й Ніно: «У Харкові ми тижнями чистили лантан фракційною перекристалізацією, Петре, а пані Кіпіані зв'язала все тривалентне залізо звичайним виноградним таніном за одну зміну!»",
              "Hardly have Rajesh's footsteps faded before Sofiya Vyshnevska and Marta pause beside our oak bench. Lifting the flask toward the light behind her round spectacles, Sofiya smiles warmly at Nino and me: \"In Kharkiv we spent weeks scrubbing lanthanum by fractional recrystallization, Petro—yet Miss Kipiani chelated every trace of ferric iron with grape-seed tannin in a single shift!\""
            )
          : L(
              "Повертаючись із вагової кімнати разом із Мартою, Софія Вишневська зупиняється біля нашого столу й уважно оглядає білосніжний осад у колбі: «Жодного рудого відтінку заліза на фільтрі... Мушу визнати, колего Кіпіані, ваша кахетинська хелатна хімія виглядає елегантніше за пів тома німецьких прописів».",
              "Returning from the balance room alongside Marta, Sofiya Vyshnevska pauses at our bench to study the snow-white precipitate inside the flask: \"Not the faintest rust ghost of iron on the filter... I must admit, Colleague Kipiani, your Kakhetian chelation outshines half a volume of German reagent tables.\""
            )
      },
      {
        speaker: "marta",
        stage: {
          left: { char: "nino", mood: L("Веселий сміх", "Sunny Laughter"), emote: "✨" },
          center: { char: "sofiya", mood: L("Лагідна посмішка", "Gentle Amusement"), emote: "📋" },
          right: { char: "marta", mood: L("Високовольтний ентузіазм", "High-Voltage Enthusiasm"), emote: "💥" }
        },
        text: L(
          "Марта опускає латунні окуляри на перенісся й захоплено тицяє логарифмічною лінійкою в колбу: «Слухай, Ніно, якщо твої телавські кісточки так виїдають паразитні іони, відсип мені жменю! Мої керамічні ізолятори на високовольтному контурі пробиває через домішки міді, а я натомість підкручу термопару на твоїй сушильній печі!»",
          "Marta snaps her brass goggles down over her nose and taps the flask approvingly with her slide rule: \"Listen, Nino, if your Telavi grape seeds devour stray metal ions that cleanly, spare me a handful! Copper traces keep arcing across my high-voltage ceramic bushings—and in return I'll calibrate your drying-oven thermocouple to half a degree!\""
        )
      },
      {
        speaker: "nino",
        stage: {
          left: null,
          center: { char: "nino", mood: L("Щасливий видих", "Happy Exhale"), emote: "🍯" },
          right: null
        },
        text: L(
          "«По руках, фрау Блискавко, а для пані Софії я до вечора перепишу точні пропорції осадження!» — радо відгукується Ніно, проводжаючи обох колежанок сяючим поглядом, поки ті повертаються до головної нави.",
          "\"Done deal, Frau Blitz—and for Dr. Sofiya I'll copy out the exact precipitation ratios before evening roll call!\" Nino beams, watching both colleagues hurry back down the nave with newfound sisterly warmth."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- NINO CH. 3 (4 beats: Klava & Prof. Ostap honor the Telavi 1937 & Poltava 1933 remembrance) ---
  window.weaveScene("nino_ch_3", (base, st, L) => {
    const richSamizdat = samizdatVal(st) >= 3;
    const extra = [
      {
        speaker: "klava",
        stage: {
          left: { char: "klava", mood: L("Тиха варта", "Silent Boiler Watch"), emote: "🔧" },
          center: { char: "nino", mood: L("Зворушена тиша", "Startled Tenderness"), emote: "🕯️" },
          right: { char: "ostap", mood: L("Глибокий уклін", "Reverent Bow"), emote: "📕" }
        },
        text: L(
          "З-за чавунного коліна другого котла тихо виступають Клава Зайцева з маслянкою в руці та професор Остап Коваленко. Клава прикладає палець до вуст, заспокійливо киваючи нам: «Сидіть спокійно, рідні, верхній люк я замкнула на ремонтний ланцюг — жоден вертухай сюди до зміни варти не сунеться».",
          "From behind Boiler #2's cast-iron elbow step Klava Zaitseva holding a brass oilcan and Professor Ostap Kovalenko. Klava touches one finger to her lips with a reassuring nod: \"Sit easy, my dears—I chained the upper catwalk hatch for maintenance; not a single turnkey is coming down here before guard relief.\""
        )
      },
      {
        speaker: "ostap",
        stage: {
          left: { char: "klava", mood: L("Одеське тепло", "Odessa Warmth"), emote: "🕯️" },
          center: { char: "nino", mood: L("Блиск сліз і вдячності", "Luminous Gratitude"), emote: "💧" },
          right: { char: "ostap", mood: L("Пам'ять поколінь", "Keeper of Memory"), emote: "🌾" }
        },
        text: richSamizdat
          ? L(
              "Професор Остап шанобливо схиляє сиву голову перед багряним шовковим вузликом із батьківськими виноградними зернятами в долонях Ніно: «Ми з Петром уже зберегли в наших самвидавних зошитах імена тих, кого намагалися стерти в тридцять третьому й тридцять сьомому, дитино. Ваша телавська лоза і наше полтавське жито проростуть з однієї правди».",
              "Professor Ostap inclines his silver head before the crimson silk pouch of her father's grape seeds resting in Nino's palms: \"Petro and I have already inscribed inside our samizdat notebooks the names empire tried to erase in thirty-three and thirty-seven, child. Your Telavi vine and our Poltava grain shall sprout from the selfsame truth.\""
            )
          : L(
              "Професор Остап дивиться на багряний шовковий вузлик у руках Ніно з тією тихою урочистістю, з якою в будинку «Слово» читали останні рукописи друзів: «Бережіть ці зернята коло серця, доню. Імперії рубають лозу й заорюють межі, але поки хоч одна жива душа пам'ятає смак батьківського хліба, ми не переможені».",
              "Professor Ostap gazes upon the crimson silk seed-pouch in Nino's fingers with the quiet gravity of Kharkiv's 'Slovo' poets guarding a friend's last manuscript: \"Keep those seeds over your heart, daughter. Empires hack down vines and plow over boundary stones, yet so long as one living soul remembers her father's bread, we remain unconquered.\""
            )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "klava", mood: L("Свої люди", "Unspoken Solidarity"), emote: "🤝" },
          center: { char: "nino", mood: L("Неодиноке серце", "No Longer Alone"), emote: "💗" },
          right: { char: "ostap", mood: L("Лагідне благословення", "Gentle Blessing"), emote: "✨" }
        },
        text: L(
          "Я мовчки тисну шорстку руку Остапа й вдячно киваю Клаві: у підземеллі уральського монастиря Київ, Харків, Одеса й Телаві щойно уклали союз, міцніший за будь-які чекістські мури.",
          "Wordlessly I clasp Ostap's ink-stained hand and incline my head to Klava: deep beneath a Ural monastery, Kyiv, Kharkiv, Odessa, and Telavi have sealed a covenant sturdier than any state-security wall."
        )
      },
      {
        speaker: "nino",
        stage: {
          left: null,
          center: { char: "nino", mood: L("Тихе тепло", "Hushed Warmth"), emote: "🍇" },
          right: null
        },
        text: L(
          "Коли Остап і Клава безшумно піднімаються до вугільного переходу, залишаючи нам теплий затишок за цегляною кладкою, Ніно притискає руку до грудей і ледь чутно шепоче: «Я думала, тут кожен ховає свій біль наодинці... а виявляється, в нас ціла підпільна родина, Петре».",
          "Once Ostap and Klava slip soundlessly up the coal gallery, leaving our warm brickwork alcove intact, Nino presses her palm over her heart and whispers: \"All autumn I thought everyone here carried grief locked up alone... yet we have a whole underground family, Petro.\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- NINO CH. 4 (4 beats: Prof. Berger & Major Valeria inspect the memorized Tbilisi monograph) ---
  window.weaveScene("nino_ch_4", (base, st, L) => {
    const valSoft = aff(st, "valeria") >= 32;
    const extra = [
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Науковий захват!", "Scholarly Delight!"), emote: "📐" },
          center: { char: "nino", mood: L("Струнка зібраність", "Poised Readiness"), emote: "✏️" },
          right: { char: "valeria", mood: L("Сувора інспекція", "Stern Inspection"), emote: "🕵️‍♀️" }
        },
        text: L(
          "За скляною перегородкою лунає мірний стукіт тростини: під час вечірнього обходу до дошки підходять професор Лев Бергер і майор Валерія Воронова. Примружившись крізь окуляри на чотири стовпчики бездоганних коефіцієнтів розподілу, Лев Соломонович захоплено вигукує: «Боже правий, Петре! Це ж утрачені рівняння каскадної екстракції професора Церетелі з тбіліського збірника тридцять шостого року!»",
          "Beyond the glass partition sounds the measured tap of an ash cane: making evening lockup rounds, Professor Lev Berger and Major Valeria Voronova step before the slate. Squinting through his spectacles at four columns of flawless partition coefficients, Lev Solomonovych exclaims softly: \"Good heavens, Petro! Those are Professor Tsereteli's lost cascade-extraction equations from the thirty-six Tbilisi proceedings!\""
        )
      },
      {
        speaker: "valeria",
        stage: {
          left: { char: "lev", mood: L("Лагідний захист", "Protective Twinkle"), emote: "✨" },
          center: { char: "nino", mood: L("Непохитна гідність", "Unflinching Dignity"), emote: "🔥" },
          right: { char: "valeria", mood: L("Офіцерський вердикт", "Command Verdict"), emote: "📋" }
        },
        text: valSoft
          ? L(
              "Валерія переводить гострий смарагдовий погляд із формул на моє спокійне обличчя, але в кутику її вуст пробігає ледь помітна тінь поваги: «Якщо пам'ять молодшої хімікині Кіпіані заощаджує об'єкту три тижні втрат важкої води без жодного паперового архіву — наказую видати їй додатковий вовняний шарф зі складу, щоб не застудила таку голову до московської ревізії».",
              "Valeria shifts her keen emerald gaze from the chalked matrix to my calm mustache, a faint shadow of respect softening her mouth: \"If Junior Chemist Kipiani's memory saves this facility three weeks of heavy-water column losses without a single paper file—quartermaster will issue her an extra wool scarf immediately lest she catch chill before Moscow's audit.\""
            )
          : L(
              "Валерія суворо оглядає списану дошку, постукуючи олівцем по шкіряній папці: «Сподіваюся, ці ряди стосуються виключно планового розділення ізотопів, докторе Болбочан? Втім... якщо розрахунок Кіпіані справді піднімає вихід колони на дванадцять відсотків, внесіть її прізвище в основний технічний звіт сектору».",
              "Valeria scans the crowded slate sternly, tapping a pencil against her dispatch folder: \"I trust these series pertain strictly to scheduled isotope separation, Doctor Bolbochan? Still... if Kipiani's derivation genuinely raises column yield by twelve percent, enter her surname straight into the primary sector folio.\""
            )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "lev", mood: L("Батьківський кивок", "Fatherly Nod"), emote: "🕯️" },
          center: { char: "nino", mood: L("Стримана гордість", "Quiet Triumph"), emote: "✨" },
          right: { char: "valeria", mood: L("Службовий вихід", "Crisp Departure"), emote: "🧥" }
        },
        text: L(
          "«Уже розкрив головний журнал, громадянко майоре, — незворушно відповідаю я, схиляючи голову. — Справжня наука має чудову властивість: спалені в цензурі тиражі чудово зберігаються у світлих головах».",
          "\"The master folio already lies open, Citizen Major,\" I reply with deadpan courtesy, inclining my head. \"Genuine science possesses one inconvenient thermodynamic property: print runs pulped by censors survive splendidly inside bright minds.\""
        )
      },
      {
        speaker: "nino",
        stage: {
          left: null,
          center: { char: "nino", mood: L("Сяюча довіра", "Shining Trust"), emote: "💗" },
          right: null
        },
        text: L(
          "Коли кроки Валерії та схвальне мугикання Бергера затихають за дубовими дверима, Ніно глибоко видихає, дивлячись на свої посріблені крейдою пальці з таким трепетом, наче щойно повернула своєму вчителеві голос.",
          "Once Valeria's crisp boots and Berger's approving hum recede beyond the oak doors, Nino exhales deeply, gazing down at her chalk-silvered knuckles as though she had just restored her vanished teacher's voice."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- NINO CH. 5 (3 beats: Klava, Darya & Comrade Schrödinger back the midnight sentry hearth run) ---
  window.weaveScene("nino_ch_5", (base, st, L) => {
    const highBat = battalionVal(st) >= 35;
    const extra = [
      {
        speaker: "klava",
        stage: {
          left: { char: "klava", mood: L("Контрабандна щедрість", "Smuggler's Generosity"), emote: "☕" },
          center: { char: "nino", mood: L("Полум'я печі", "Hearth-Lit Warmth"), emote: "🔥" },
          right: { char: "darya", mood: L("Богатирська підмога", "Effortless Strength"), emote: "💪" }
        },
        text: L(
          "Перш ніж рушити в заметіль зі старшиною Чумаком, Клава спритно підсовує під лляний рушник у кошику бляшанку трофейного згущеного какао: «Додайте хлопцям на дальній вишці в окріп, Тарасе! А ти, Дашо, бери обидва дубові ящики для ізотопної зміни — з твоїми плечима донесеш швидше за сани!»",
          "Before stepping into the gale alongside Starshina Chumak, Klava deftly tucks a tin of Lend-Lease sugared cocoa beneath the basket's linen cloth: \"Stir that into boiling water for the lads on Far Tower Three, Taras! And Dasha, hoist both oak crates for the night isotope crew—with shoulders like yours you'll outpace a sled!\""
        )
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "darya", mood: L("Чесне визнання", "Gruff Respect"), emote: "🥖" },
          center: { char: "nino", mood: L("Сестринська усмішка", "Sisterly Grin"), emote: "✨" },
          right: { char: "cat", mood: L("Командирський супровід", "Commander's Escort"), emote: "🐾" }
        },
        text: highBat
          ? L(
              "Даша легко закидає два важкі паруючі кошики на одне плече й ніяково всміхається своїй вічній суперниці: «У триста дванадцятому батальйоні про вашу з Болбочаном нічну пекарню вже легенди ходять, Ніно. Навіть під Сталінградом польова кухня не пахла такою бринзою з чебрецем!» Поруч товариш Шредінгер схвально треться об Дашині валянки, проводжаючи загін до сіней.",
              "Darya swings both heavy steaming hampers onto one broad shoulder and offers her perennial rival a sheepish grin: \"Across the whole 312th Battalion our sentries already tell legends about your and Bolbochan's midnight bakery, Nino. Not even Stalingrad field kitchens smelled of sheep brynza and wild thyme like this!\" Beside her, Comrade Schrödinger rubs approvingly against Darya's boots, escorting the squad to the vestibule."
            )
          : L(
              "Підхопивши обидва важкі кошики однією рукою, мов пір'їнку, Даша схвально втягує носом пряну пару: «Гаразд, Кіпіані, сьогодні нічия — проти гарячої бринзи з маслом у сорокаградусну хугу жоден статут не встоїть!» Товариш Шредінгер поважно трусить хвостом попереду, перевіряючи поріг перед виходом групи.",
              "Hoisting both heavy hampers effortlessly on one forearm, Darya inhales the spiced steam with gruff approval: \"Call tonight a truce, Kipiani—at forty below zero, no garrison manual on earth outranks hot brynza and melted butter!\" Ahead of her, Comrade Schrödinger trots tail-high to inspect the threshold before they slip out."
            )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "nino", mood: L("Ніжність біля жару", "Ember-Lit Tenderness"), emote: "💗" },
          right: null
        },
        text: L(
          "Я засуваю важкий дерев'яний засув за спинами друзів, поки кіт повертається дрімати під теплу лежанку, і обертаюся до Ніно в тихому рубіновому сяйві пригаслої печі.",
          "I slide the heavy timber bolt home behind our comrades while the ginger cat pads back under the warm hearth bench, leaving Nino and me alone in the hushed ruby glow of the embers."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- NINO CH. 6 (3 beats: Sofiya & Prof. Ostap pass outside the April casement in silent blessing) ---
  window.weaveScene("nino_ch_6", (base, st, L) => {
    const sofiyaWarm = aff(st, "sofiya") >= 32;
    const extra = [
      {
        speaker: "ostap",
        stage: {
          left: { char: "ostap", mood: L("Тихе благословення", "Old-World Blessing"), emote: "🌸" },
          center: { char: "nino", mood: L("Весняна мрія", "Springtime Reverie"), emote: "🍷" },
          right: { char: "sofiya", mood: L("Бережна тінь", "Protective Grace"), emote: "🕯️" }
        },
        text: L(
          "За прочиненою кватиркою пекарні у квітневих сутінках повільно проходять уздовж південного муру професор Остап і Софія, несучи перші набряклі гілочки монастирської вишні для лабораторної вази. Помітивши крізь скло вогник свічки й глиняну піалу сапераві між нашими долонями, старий поет мовчки торкається шапки в лагідному старосвітському вітанні.",
          "Outside the cracked bakery casement along the April cloister walk pass Professor Ostap and Sofiya, carrying the south wall's first swelling cherry twigs for a laboratory jar. Catching sight through the pane of our candle flame and the shallow clay bowl of 1936 Saperavi poised between our palms, the old poet silently touches his cap in gentle old-world blessing."
        )
      },
      {
        speaker: "sofiya",
        stage: {
          left: null,
          center: { char: "nino", mood: L("Вдячний погляд", "Grateful Gaze"), emote: "✨" },
          right: { char: "sofiya", mood: L("Тиха солідарність", "Quiet Solidarity"), emote: "🌿" }
        },
        text: sofiyaWarm
          ? L(
              "Не порушуючи нашої тиші жодним словом, Софія обережно прикриває зовнішню дерев'яну віконницю на три чверті — рівно настільки, щоб промінь прожектора з кутової вежі не зачепив наш стіл, — і залишає на підвіконні білу бруньку дикої черешні.",
              "Without breaking our stillness by a single syllable, Sofiya gently draws the outer wooden shutter three-quarters closed—just enough to screen our table from the corner watchtower beam—resting one budding wild-cherry sprig upon the sill as she passes on."
            )
          : L(
              "Софія тактовно прикриває зовнішню стулку віконниці від холодного вечірнього протягу й сторонніх очей з подвір'я, перш ніж їхні з Остапом кроки розчиняються у дзвоні квітневої капелі.",
              "With quiet tact, Sofiya pulls the outer wooden shutter half-to against both the evening chill and stray eyes across the quadrangle before her footsteps and Ostap's dissolve into the chime of April snowmelt."
            )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "nino", mood: L("Глибока відданість", "Unguarded Devotion"), emote: "💗" },
          right: null
        },
        text: L(
          "Захищений дружніми руками від холодного погляду вишок, вогник свічки вирівнюється, відбиваючись у темному рубіні восьмирічного телавського вина просто між нами.",
          "Shielded from the watchtowers' cold sweep by kindred hands, our single candle flame steadies, mirroring itself deep inside the eight-year-old Telavi ruby resting between us."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- GENA CH. 1 (4 beats: Sofiya, Marta & Comrade Schrödinger soften the chalkboard standoff) ---
  window.weaveScene("gena_ch_1", (base, st, L) => {
    const sofiyaKind = aff(st, "sofiya") >= 25 || ch(st, "sofiya") >= 2;
    const extra = [
      {
        speaker: "sofiya",
        stage: {
          left: { char: "gena", mood: L("Стиснута крейда", "Clenched Chalk"), emote: "💧" },
          center: { char: "sofiya", mood: L("Тиха підтримка", "Quiet Support"), emote: "📐" },
          right: { char: "marta", mood: L("Примружена повага", "Reluctant Respect"), emote: "⚡" }
        },
        text: sofiyaKind
          ? L(
              "У напруженій тиші Софія раптом робить крок до грифельної дошки й мовчки кладе на поличку свій харківський зошит поправок: «Не стискай так пальці, Гено. В інституті в Харкові ми всі губили мінус у гауссовому ядрі на першій доповіді — головне, що твій контур підстановки справді живий».",
              "Across the brittle hush Sofiya steps quietly to the slate rail and lays down her Kharkiv correction booklet: \"Don't crush the chalk to powder, Gena. Every one of us at the Kharkiv institute dropped a minus inside a Gaussian kernel on our first seminar—what matters is that your contour substitution actually breathes.\""
            )
          : L(
              "Помітивши, як побіліли кісточки Гениних пальців, Софія пом'якшує голос і підсовує ближче таблицю поправок: «Звісно, три рядки природу не замінять, П'ятаков, але сама заміна змінної у другому інтегралі варта того, щоб її перевірити без паніки».",
              "Noticing how white Gena's knuckles have turned on the chalk stub, Sofiya softens her tone and slides her reference table closer: \"Three lines won't repeal nature, Pyatakov, yet your change of variables inside the second integral deserves a calm check rather than panic.\""
            )
      },
      {
        speaker: "marta",
        stage: {
          left: { char: "gena", mood: L("Здивований подих", "Startled Breath"), emote: "😳" },
          center: { char: "sofiya", mood: L("Спокійний кивок", "Steady Nod"), emote: "📋" },
          right: { char: "marta", mood: L("Чесний вердикт", "Candid Verdict"), emote: "🔥" }
        },
        text: L(
          "Навіть Марта зсовує латунні окуляри на чоло й пирхає вже без жодної отрути: «Мушу визнати як експериментатор: краще вже зухвалий аспірант, який штурмує резонансний полюс у лоб, аніж десяток московських переписувачів з комісії Крутова, котрі бояться власної тіні!»",
          "Even Marta nudges her brass goggles up her forehead and snorts without venom: \"Speaking purely as an experimentalist, I'll take one reckless aspirant storming a resonance pole head-on over ten of Krutov's Moscow clerks terrified of their own shadow!\""
        )
      },
      {
        speaker: "cat",
        stage: {
          left: { char: "gena", mood: L("Тремтливе полегшення", "Trembling Relief"), emote: "🕯️" },
          center: { char: "cat", mood: L("Котяча подача крейди", "Feline Chalk Delivery"), emote: "🐾" },
          right: { char: "lev", mood: L("Тепла іронія", "Warm Amusement"), emote: "✨" }
        },
        text: L(
          "Товариш Шредінгер безшумно вистрибує на передній стіл і м'якою рудою лапою підкочує цілий, незламаний брусочок білої крейди просто до Гениного черевика на ящику, викликаючи ледь помітну усмішку в сивій бороді професора Бергера.",
          "Comrade Schrödinger leaps soundlessly onto the front bench and bats a fresh, unbroken stick of white chalk with one ginger paw right against Gena's boot atop the crate—stirring the faintest smile inside Professor Berger's grey beard."
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "gena", mood: L("Завмер на ящику", "Frozen Atop the Crate"), emote: "✏️" },
          center: null,
          right: { char: "lev", mood: L("Мовчазна довіра", "Silent Trust"), emote: "📐" }
        },
        text: L(
          "Відчувши, як колеги інстинктивно зімкнули стрій навколо наїжаченого хлопця замість добивати його помилку, я зустрічаю мовчазний погляд Лева Соломоновича — тепер останнє слово за мною.",
          "Feeling our whole laboratory instinctively close ranks around the bristling boy rather than feast on his stumble, I meet Lev Solomonovych's quiet eyes—now the final word rests with me."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- GENA CH. 2 (3 beats: Starshina Chumak & Nino leave midnight warmth by the steam pipe) ---
  window.weaveScene("gena_ch_2", (base, st, L) => {
    const batStrong = battalionVal(st) >= 30;
    const extra = [
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: L("Нічний обхід", "Midnight Rounds"), emote: "🏮" },
          center: { char: "gena", mood: L("Беззахисна щирість", "Unarmored Candor"), emote: "🕯️" },
          right: { char: "nino", mood: L("Теплий пакунок", "Warm Parcel"), emote: "🥔" }
        },
        text: L(
          "У темному бічному проході нави з'являється прикручений вогник ліхтаря: старшина Тарас Чумак завершує нічний обхід караулів разом із Ніно, яка щойно вимкнула сушильні шафи. Побачивши нас біля парової труби над пошарпаним підручником із мішковини, обоє тактовно зупиняються за чотири кроки в тіні колони.",
          "Down the darkened side aisle glides a turned-down brass lantern: Starshina Taras Chumak is completing midnight sentry rounds alongside Nino, fresh from banking Drying Room #3. Spotting the two of us huddled beside the steam pipe over the sugar-sack textbook, both halt tactfully four paces back in the pillar's shadow."
        )
      },
      {
        speaker: "nino",
        stage: {
          left: { char: "taras", mood: L("Батьківська повага", "Paternal Respect"), emote: "🎖️" },
          center: { char: "gena", mood: L("Комок у горлі", "Swallowing Hard"), emote: "💧" },
          right: { char: "nino", mood: L("Лагідний шепіт", "Gentle Whisper"), emote: "☕" }
        },
        text: batStrong
          ? L(
              "Не ставлячи жодного зайвого запитання, Ніно безшумно ставить на теплий виступ батареї два бляшані кухлі шипшинового відвару й згорток із двома печеними картоплинами, а Чумак тихо бурмоче у вуса: «Хто вночі гризе граніт науки, Петре Миколайовичу, тому наш батальйон завжди прикриє спину від холоду».",
              "Without intruding by a single question, Nino sets two tin mugs of hot rosehip tea and a paper twist holding two baked potatoes atop the radiator ledge, while Chumak murmurs gruffly beneath his mustache: \"Men who chew the granite of science past midnight always have our battalion guarding their backs against the frost, Petro Mykolaiovych.\""
            )
          : L(
              "Ніно мовчки залишає на чавунному ребрі батареї дві гарячі печені картоплини в сірому папері й кухоль запашного шипшинового чаю, шепнувши лише: «Підкріпіться, хлопці, бо до світанку ще далеко», — а старшина Чумак стримано киває нам і веде її далі коридором.",
              "Wordlessly Nino leaves two piping-hot baked potatoes wrapped in grey paper and a steaming mug of rosehip tea on the cast-iron radiator fin, whispering only, \"Keep your strength up, boys—dawn is hours off yet,\" before Starshina Chumak nods quietly and escorts her down the hall."
            )
      },
      {
        speaker: "gena",
        stage: {
          left: null,
          center: { char: "gena", mood: L("Тихе потрясіння", "Quiet Wonder"), emote: "🕯️" },
          right: null
        },
        text: L(
          "Гена дивиться на пару над гарячою картоплею широко розплющеними сіро-синіми очима — хлопцеві, який усе життя виборював право на існування криком біля дошки, вперше залишили хліб і тепло просто так, не вимагаючи жодного звіту.",
          "Gena stares at the thin ribbon of steam curling above the hot potatoes with wide blue-grey eyes—to a boy who fought all his life for survival at the top of his lungs, someone has just left bread and warmth asking zero proof of worth in return."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- GENA CH. 3 (3 beats: Marta & Darya salute Gena for shielding a comrade before Valeria) ---
  window.weaveScene("gena_ch_3", (base, st, L) => {
    const martaWarm = aff(st, "marta") >= 28;
    const extra = [
      {
        speaker: "marta",
        stage: {
          left: { char: "gena", mood: L("Бліда рішучість", "Pale Resolve"), emote: "⚡" },
          center: { char: "valeria", mood: L("Владний погляд", "Watchful Authority"), emote: "🕵️‍♀️" },
          right: { char: "marta", mood: L("Несподівана серйозність", "Rare Earnestness"), emote: "🔧" }
        },
        text: martaWarm
          ? L(
              "Поки майор Воронова звіряє бланк, Марта тихо підходить до Гениного ліктя й без жодного звичного театрального пафосу кладе на його журнал свій резервний слюдяний конденсатор із празького набору: «Фрау Блискавка пам'ятає борги, П'ятаков. Мало хто в шарашці прикриває чужу схему перед чорним мундиром».",
              "While Major Voronova inspects her clipboard, Marta steps quietly beside Gena's elbow and—stripped of all her usual theatrical bravado—lays a spare silver-mica capacitor from her Prague kit atop his notebook: \"Frau Blitz remembers her debts, Pyatakov. Mighty few men behind wire step in front of black wool to shield somebody else's circuit.\""
            )
          : L(
              "Марта поправляє обсмалений манжет халата й крадькома підсовує на Генин стіл новенький слюдяний конденсатор із власних запасів, пробурмотівши півголосом: «Дякую за прикриття, аспіранте. Своїх боргів я не забуваю».",
              "Smoothing her singed cuff, Marta quietly slides a pristine silver-mica condenser from her private stash onto Gena's bench, muttering under her breath: \"Thanks for taking the arc, aspirant. I don't leave debts unpaid.\""
            )
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "gena", mood: L("Випрямлені плечі", "Squared Shoulders"), emote: "🌟" },
          center: { char: "valeria", mood: L("Очікує рішення шефа", "Awaiting Chief's Word"), emote: "📋" },
          right: { char: "darya", mood: L("Гвардійське схвалення", "Frontline Approval"), emote: "🫡" }
        },
        text: L(
          "З-за плеча майора Воронової в дверному прорізі сержант Дар'я Громова непомітно показує Гені міцний гвардійський кулак — на фронтовій мові це означає вищу похвалу бійцеві, який прийняв осколок за товариша по окопу.",
          "Just behind Major Voronova's shoulder in the doorway, Sergeant Darya Gromova flashes Gena a silent closed-fist frontline salute—high praise from a Stalingrad corporal to any rookie who catches incoming shrapnel for a squadmate."
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "gena", mood: L("Стриманий вогонь", "Steadied Courage"), emote: "✨" },
          center: { char: "valeria", mood: L("Суворе очікування", "Crisp Expectation"), emote: "🕵️‍♀️" },
          right: { char: "marta", mood: L("Тиха вдячність", "Quiet Gratitude"), emote: "⚡" }
        },
        text: L(
          "Вловивши цей мовчазний салют двох непримиренних дівчат, я ледь помітно торкаюся кінчика вуса й повертаюся до майора Воронової з остаточним словом керівника сектору.",
          "Catching that unspoken salute from two women not easily impressed, I brush one tip of my mustache and turn back to Major Voronova to deliver my recommendation as sector chief."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- GENA CH. 4 (4 beats: Prof. Ostap & Klava quietly cover the burned grey informer envelope) ---
  window.weaveScene("gena_ch_4", (base, st, L) => {
    const huntingSova = moleCount(st) >= 1;
    const extra = [
      {
        speaker: "ostap",
        stage: {
          left: { char: "ostap", mood: L("Пильне око поета", "Wide-Awake Witness"), emote: "🌿" },
          center: { char: "gena", mood: L("Здригнувся від несподіванки", "Startled Breath"), emote: "😳" },
          right: null
        },
        text: L(
          "З сусідніх нар біля чавунної грубки раптом лунає тихий, зовсім не сонний голос професора Остапа Коваленка — старий харківський архівіст лише вдавав, що спить. Підвівшись на лікті, він кидає на розпечену плиту пучок сухого степового полину, миттєво перебиваючи їдкий дух спаленого канцелярського сургучу гіркими пахощами літа.",
          "From the neighboring bunk beside the cast-iron stove rises the calm, wide-awake murmur of Professor Ostap Kovalenko—our old Kharkiv archivist was merely feigning sleep. Propping himself on one elbow, he drops a pinch of dried steppe wormwood onto the hot iron plate, instantly masking the acrid reek of charred chancery wax beneath bitter summer fragrance."
        )
      },
      {
        speaker: "klava",
        stage: {
          left: { char: "ostap", mood: L("Мудра усмішка", "Wise Nod"), emote: "🕯️" },
          center: { char: "gena", mood: L("Вражена мовчанка", "Stunned Silence"), emote: "🔥" },
          right: { char: "klava", mood: L("Одеська конспірація", "Odessa Conspiracy"), emote: "😉" }
        },
        text: huntingSova
          ? L(
              "У дверях тамбура на секунду з'являється Клава з ранковими накладними, принюхується до полинового диму й змовницьки підморгує мені та Гені: «Поки ми з Петром Миколайовичем полюємо на справжню канцелярську \"Сову\", одним сірим конвертом у цьому бараку стало менше. В Одесі, хлопче, за таке наливають як дорослому!»",
              "In the vestibule doorway appears Klava carrying morning ration tallies; sniffing the wormwood smoke, she shoots Gena and me a dark, approving wink: \"While Petro Mykolaiovych and I hunt down the real chancery 'Sova,' one grey snitch envelope fewer pollutes this barracks. Back in Odessa, boychik, burning a rat's ticket earns you a grown man's toast!\""
            )
          : L(
              "Клава зазирає з тамбура з в'язкою білизняних квитанцій, вловлює запах паленого казенного паперу під полином і схвально киває Гені: «Правильно топиш грубку, аспіранте. Від сірих московських конвертів нікому ще тепліше не ставало, а попіл я вранці винесу сама!»",
              "Peeking from the vestibule with a sheaf of laundry vouchers, Klava catches the tang of scorched state rag-paper beneath the wormwood and gives Gena a fierce nod: \"Good choice of kindling, aspirant. Nobody ever warmed chilly hands over a grey Moscow envelope—and I'll sweep the ash pan myself at dawn!\""
            )
      },
      {
        speaker: "ostap",
        stage: {
          left: { char: "ostap", mood: L("Спокійний сон праведних", "Settling Back to Rest"), emote: "📕" },
          center: { char: "gena", mood: L("Смілива відданість", "Fierce Devotion"), emote: "🛡️" },
          right: null
        },
        text: L(
          "Клава безшумно зачиняє двері тамбура, а Остап натягує шинель на плече й лагідно каже в півтемряву: «Спіть спокійно, козаки. Ніхто в цій кімнаті нічого не бачив, окрім чистого вогню».",
          "Klava latches the vestibule door without a click while Ostap draws his greatcoat back over his shoulder, murmuring softly into the half-dark: \"Rest easy, Cossacks. Nobody inside these timbers saw anything tonight save clean fire.\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "gena", mood: L("Тривога за вчителя", "Protective Worry"), emote: "🕯️" },
          right: null
        },
        text: L(
          "Переконавшись, що тил у бараку надійно прикритий вірними людьми, я переводжу погляд назад на Гену біля згасаючого піддувала.",
          "Certain now that loyal souls guard every corner of our timber barracks, I turn my gaze back to Gena beside the cooling stove draft."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- GENA CH. 5 (3 beats: Dr. Rajesh, Darya & Comrade Schrödinger keep quiet night watch below the cupola) ---
  window.weaveScene("gena_ch_5", (base, st, L) => {
    const rajClose = aff(st, "rajesh") >= 28;
    const extra = [
      {
        speaker: "rajesh",
        stage: {
          left: { char: "rajesh", mood: L("Зоряне вітання", "Starlit Salute"), emote: "✨" },
          center: { char: "gena", mood: L("Завмерлий подих", "Breathless Stillness"), emote: "💓" },
          right: { char: "darya", mood: L("Нічний заслін", "Sentry Screen"), emote: "🛡️" }
        },
        text: rajClose
          ? L(
              "Крізь замерзле скло купола видно, як далеко внизу засніженим подвір'ям проходять доктор Раджеш у своєму візерунчастому шарфі й Дар'я з термосом для другої вежі. Помітивши слабкий бурштиновий відблиск нашої лампи під банею, Радж мовчки піднімає руку в теплому вітанні звіздарям, розуміючи без слів, як дорого коштують хвилини тиші над дротом.",
              "Through the frosted cupola pane far below, Dr. Rajesh in his paisley scarf and Darya carrying a sentry thermos cross the moonlit snow. Spotting the faint amber pinpoint of our loft lamp, Raj lifts one mittened hand in silent stargazer's benediction—knowing well how precious five quiet minutes above the wire can be."
            )
          : L(
              "Далеко внизу на монастирському подвір'ї мерехтить ліхтар: доктор Раджеш і сержант Дар'я несуть гарячий чай вартовим північної брами. Помітивши тьмяний вогник під скляною банею обсерваторії, Раджеш привітно махає рукою знизу й іде далі засніженою стежкою.",
              "Far below across the monastery quadrangle glimmers a solitary lantern as Dr. Rajesh and Sergeant Darya carry hot tea toward the north gatepost. Catching the dim glow beneath our cupola glass, Rajesh waves once in quiet fellowship before continuing down the snowy track."
            )
      },
      {
        speaker: "cat",
        stage: {
          left: { char: "darya", mood: L("Відводить патруль", "Steering Patrol Away"), emote: "🤫" },
          center: { char: "gena", mood: L("Теплі пальці на латуні", "Warm Fingers on Brass"), emote: "❄️" },
          right: { char: "cat", mood: L("Муркотіння в такт лічильнику", "Geiger-Cadence Purr"), emote: "🐾" }
        },
        text: L(
          "Унизу Даша владно завертає цікавого молодшого сержанта внутрішньої варти в сусідній провулок подалі від наших сходів, а позаду нас на теплому кожусі підсилювача космічних променів сонно муркоче товариш Шредінгер у такт рідким клацанням реле.",
          "Down by the archway Darya briskly steers an inquisitive junior patrolman down the opposite alley away from our loft stair, while behind us atop the warm cosmic-ray amplifier housing Comrade Schrödinger purrs in slow cadence with the relay ticks."
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "gena", mood: L("Ніжний рум'янець", "Shy Starlit Flush"), emote: "💓" },
          right: null
        },
        text: L(
          "Коли кроки внизу стихають, залишаючи над нами тільки холодне срібло Оріона й живу гарячу пульсацію Гениних пальців поверх мого зап'ястя, тиша під куполом стає майже невагомою.",
          "As the footsteps below dissolve into snow, leaving nothing overhead save Orion's cold silver and the swift pulse inside Gena's fingers resting across my wrist, the hush beneath the dome turns nearly weightless."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- GENA CH. 6 (3 beats: Prof. Berger & Sofiya guard the threshold of Gena's May confession) ---
  window.weaveScene("gena_ch_6", (base, st, L) => {
    const extra = [
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Гордість учителя", "Mentor's Quiet Pride"), emote: "📕" },
          center: { char: "gena", mood: L("Відкрите серце", "Unarmored Heart"), emote: "☀️" },
          right: { char: "sofiya", mood: L("Тепла усмішка", "Knowing Warmth"), emote: "🌸" }
        },
        text: L(
          "За свинцево-скляною перегородкою біля виходу у весняний двір на мить зупиняються професор Бергер і Софія з ранковими теками. Побачивши прошитий синьою ниткою чистовик Гениної праці на камені й те, як тихо та безстрашно юнак стоїть переді мною, Лев Соломонович сяє очима за скельцями окулярів і легенько торкається Софіїного ліктя: «Ходімо через південну галерею, дитино. Тут зараз народжується фізик вищої проби».",
          "Beyond the lead-glass partition by the quadrangle door, Professor Berger and Sofiya pause briefly with morning folders. Catching sight of Gena's blue-stitched fair-copy treatise on the stone bench and the boy's quiet, unarmored bearing before me, Lev Solomonovych beams behind his spectacles and touches Sofiya's sleeve: \"Let us take the south cloister, my dear. Physics of the highest order is coming of age in there.\""
        )
      },
      {
        speaker: "sofiya",
        stage: {
          left: null,
          center: { char: "gena", mood: L("Сміливий спокій", "Brave Stillness"), emote: "🕯️" },
          right: { char: "sofiya", mood: L("Делікатна тиша", "Tactful Grace"), emote: "✨" }
        },
        text: L(
          "Софія кидає крізь скло теплий, розуміючий погляд — згадуючи колючого жовтневого хлопчиська на снаружиному ящику — і безшумно прикриває важкі дубові двері коридору, перевертаючи табличку «Йде вимірювання».",
          "Sofiya glances through the glass with warm, comprehending eyes—remembering the prickly October firebrand atop the ammunition crate—and soundlessly draws the heavy corridor door shut, flipping its brass plaque to 'Measurement in Progress.'"
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "gena", mood: L("Відважна ніжність", "Brave Tenderness"), emote: "💗" },
          right: null
        },
        text: L(
          "У залитій травневим сонцем наві не лишається жодного свідка, окрім високого неба за вітражами й живого трепету пульсу біля Гениного коміра.",
          "Inside the sunlit May nave remains not a single witness save the high blue sky beyond the lancets and the rapid pulse visible at Gena's throat."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- RAJESH CH. 1 (3 beats: Marta & Sofiya follow the cardamom-cinnamon drift to Corner Bench #4) ---
  window.weaveScene("rajesh_ch_1", (base, st, L) => {
    const martaHigh = aff(st, "marta") >= 26;
    const extra = [
      {
        speaker: "marta",
        stage: {
          left: { char: "marta", mood: L("Тропічна розвідка!", "Equatorial Reconnaissance!"), emote: "☕" },
          center: { char: "rajesh", mood: L("Гостинне сяйво", "Radiant Hospitality"), emote: "☀️" },
          right: { char: "sofiya", mood: L("Зігріта усмішка", "Thawed Smile"), emote: "✨" }
        },
        text: martaHigh
          ? L(
              "Щойно Бергер відходить, з-за стелажа з реактивами визирають Марта й Софія, приваблені пряною парою. «Докторе Чаттерджі! — напівпошепки заявляє Марта, поправляючи окуляри. — Ми з професором Болбочаном офіційно фіксуємо екваторіальну аномалію: ваш кардамон прогрів північне крило краще за парові котли!»",
              "No sooner has Berger departed than Marta and Sofiya peek around the reagent rack, drawn irresistible as moths by the spiced steam. \"Dr. Chatterjee!\" Marta stage-whispers, nudging her goggles. \"Professor Bolbochan and I officially log an equatorial anomaly—your cardamom just warmed the north aisle faster than both steam boilers!\""
            )
          : L(
              "Приваблені неймовірним ароматом кориці й зеленого кардамону, до кутового столу №4 на хвилинку зазирають Марта та Софія. «Пробачте за вторгнення, докторе Раджеш, — пирхає змерзлими пальцями Марта, — але мій ніс відмовився рахувати матриці, поки не з'ясує джерело калькуттського літа!»",
              "Drawn down the freezing aisle by cinnamon and green cardamom, Marta and Sofiya peek briefly past Corner Bench #4. \"Forgive the intrusion, Dr. Rajesh,\" Marta rubs her chilled fingers briskly, \"yet my nose refused to invert another matrix before locating the source of Calcutta July!\""
            )
      },
      {
        speaker: "sofiya",
        stage: {
          left: { char: "marta", mood: L("Блаженний ковток", "Blissful Sip"), emote: "🔥" },
          center: { char: "rajesh", mood: L("Джентльменський уклін", "Courtly Bow"), emote: "🙏" },
          right: { char: "sofiya", mood: L("Щира вдячність", "Warm Gratitude"), emote: "🍵" }
        },
        text: L(
          "Раджеш із сонячним поклоном розливає залишок пряного ассамського чаю у дві маленькі порцелянові мензурки для змерзлих колежанок. Софія зігріває долоні об тепле скло й тихо каже: «Ви привезли в ці сірі стіни не просто спеції, докторе Раджеш, а нагадування, що світ за дротом іще живий і широкий».",
          "With a sunny bow, Rajesh pours two small porcelain beakers of spiced Assam for our half-frozen colleagues. Warming her palms around the glass, Sofiya murmurs: \"You brought far more than spices inside these grey stone walls, Dr. Rajesh—you brought proof that the wide world beyond the wire still breathes.\""
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: null,
          center: { char: "rajesh", mood: L("Лагідна проникливість", "Gentle Perceptiveness"), emote: "🕯️" },
          right: null
        },
        text: L(
          "Проводивши усміхнених дівчат до центральної кафедри, Радж повертається до нашого кутового столу, і в тиші під стукіт крижаної крупи його погляд на мені стає неквапно-глибоким.",
          "Having sent both women back toward the central nave warm-fingered and smiling, Raj turns back to our corner bench—his dark gaze settling on my face with sudden, unhurried depth beneath the rattle of sleet."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- RAJESH CH. 2 (4 beats: Prof. Ostap & Starshina Chumak pledge solidarity against Comintern coercion) ---
  window.weaveScene("rajesh_ch_2", (base, st, L) => {
    const batLoyal = battalionVal(st) >= 32;
    const extra = [
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: L("Фронтова пошана", "Frontline Reverence"), emote: "🎖️" },
          center: { char: "rajesh", mood: L("Зворушений подив", "Moved Surprise"), emote: "☀️" },
          right: { char: "ostap", mood: L("Братній погляд", "Brotherly Regard"), emote: "📕" }
        },
        text: batLoyal
          ? L(
              "З верхнього містка котельні, де вони з Клавою лагодили фланець, спускаються старшина Тарас Чумак і професор Остап. Знявши промаслену шапку, Чумак міцно тисне смагляву долоню бенгальця: «Чув я, докторе Раджеш, від якої московської школи диверсантів ви відхрестилися. Запам'ятайте слово триста дванадцятого батальйону: поки ми з Болбочаном тут, жоден фельд'єгер не вивезе вас силоміць!»",
              "Down from the upper boiler catwalk, where they were packing a steam flange behind Klava, step Starshina Taras Chumak and Professor Ostap. Pulling off his oil-stained cap, Chumak grips the Bengali physicist's brown hand hard: \"I heard what Moscow saboteur school you turned your back on, Dr. Rajesh. Mark the word of the 312th Battalion—while Bolbochan and my lads hold these gates, no courier takes you out in irons!\""
            )
          : L(
              "Із вугільного проходу виходять старшина Чумак і професор Остап, які мимоволі почули Клавине свідчення біля манометрів. Тарас по-солдатськи прикладає руку до грудей: «Вільній людині, котра пішла за колючий дріт, аби не закладати вибухівку серед мирного люду, честь і шана від моїх бійців, докторе Чаттерджі».",
              "Stepping down from the coal passage after overhearing Klava by the rear gauges come Starshina Chumak and Professor Ostap. Taras claps a weathered palm over his chest in soldierly salute: \"A free man who chose barbed wire rather than plant bombs among civilians has the honor of every guard in my platoon, Dr. Chatterjee.\""
            )
      },
      {
        speaker: "ostap",
        stage: {
          left: { char: "taras", mood: L("Надійна варта", "Iron Watch"), emote: "🛡️" },
          center: { char: "rajesh", mood: L("Тепла вдячність", "Deep Gratitude"), emote: "🙏" },
          right: { char: "ostap", mood: L("Сковородинська мудрість", "Skovoroda's Wisdom"), emote: "🕯️" }
        },
        text: L(
          "Професор Остап поправляє окуляри на переніссі й лагідно каже: «Григорій Сковорода писав у наших степах, що світ ловив його, та не спіймав, бо сумління не має ціни в імперських касах. Ви серед своїх, друже з берегів Гангу».",
          "Professor Ostap settles his spectacles gently and murmurs: \"Hryhorii Skovoroda wrote across our Ukrainian steppes that the world hunted him yet never caught him, for conscience holds no price in imperial ledgers. Here you walk among brothers, friend from the banks of the Hooghly.\""
        )
      },
      {
        speaker: "klava",
        stage: {
          left: { char: "klava", mood: L("Час на варту", "Checking the Clock"), emote: "🔧" },
          center: { char: "rajesh", mood: L("Непохитне світло", "Unbroken Light"), emote: "✨" },
          right: null
        },
        text: L(
          "Клава витирає руки клоччям і підштовхує обох чоловіків до верхніх сходів: «Ходімо, гвардійці, перевіримо поштовий реєстр, а фізикам даймо договорити без зайвого брязкоту ключів».",
          "Wiping her knuckles on cotton waste, Klava herds both veterans tactfully toward the iron stair: \"Up we go, gentlemen—let us double-check the mail registry and leave our physicists five quiet minutes without rattling keys.\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "rajesh", mood: L("Спокійна мужність", "Quiet Courage"), emote: "☀️" },
          right: null
        },
        text: L(
          "Коли кроки трьох союзників затихають під залізним люком, у теплому напівмороці котельні Раджеш дивиться на мене вже зовсім інакше — не як самотній іноземець у засланні, а як людина, котра знайшла фортецю однодумців.",
          "As the footsteps of all three allies fade past the upper iron hatch, Rajesh meets my eyes in the amber boiler half-light no longer as a stranded exile, but as a man standing inside a fortress of kindred souls."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- RAJESH CH. 3 (4 beats: Klava extends radio silence while Nino brings warm bread of remembrance) ---
  window.weaveScene("rajesh_ch_3", (base, st, L) => {
    const ninoBond = ch(st, "nino") >= 2 || aff(st, "nino") >= 28;
    const extra = [
      {
        speaker: "klava",
        stage: {
          left: { char: "klava", mood: L("Вимкнула зумер", "Cut the Corridor Buzzer"), emote: "📻" },
          center: { char: "rajesh", mood: L("Молитовна тиша", "Liturgical Stillness"), emote: "🕯️" },
          right: { char: "nino", mood: L("Хліб пам'яті", "Bread of Remembrance"), emote: "🥖" }
        },
        text: L(
          "Угорі на містку ледь чутно клацає тумблер: Клава на десять хвилин знеструмлює контрольний зумер коридору, а слідом за нею вниз по залізних східцях безшумно спускається Ніно з загорнутим у чисте полотно теплим прісним коржем.",
          "High on the iron catwalk a toggle switch clicks softly: Klava has cut current to the corridor monitor buzzer for ten extra minutes, while down the iron rungs behind her slips Nino carrying a warm unleavened monastery flatcake wrapped in clean linen."
        )
      },
      {
        speaker: "nino",
        stage: {
          left: null,
          center: { char: "rajesh", mood: L("Сльози вдячності", "Glistening Eyes"), emote: "💧" },
          right: { char: "nino", mood: L("Сестринська скорбота", "Sisterly Reverence"), emote: "🌾" }
        },
        text: ninoBond
          ? L(
              "Побачивши на ящику біля приймача три сухі полтавські зернини, Ніно мовчки кладе поруч гарячий хліб і шепоче нам обом: «Петро вже знає заповідь мого батька в Телаві: поки живі ділять теплий хліб за тих, у кого імперії відібрали врожай від Дніпра до Бенгалії, жодна душа не зникне безіменною».",
              "Catching sight of the three dried Poltava wheat grains beside the shortwave dial, Nino lays the hot bread wordlessly alongside them and whispers to us both: \"Petro already knows my father's Telavi creed—so long as the living break warm bread for those robbed of harvest from the Dnipro to Bengal, not one soul vanishes unnamed.\""
            )
          : L(
              "Не розпитуючи, чому тремтять пальці високого фізика біля шкали делійської хвилі, Ніно тихо кладе теплий пшеничний корж поруч із трьома сухими зернинами на хустинці й шепоче: «У Грузії поминальний хліб завжди кладуть теплим, щоб душі рідних не мерзли в дорозі».",
              "Asking zero questions about why the tall physicist's hands tremble beside the Delhi shortwave dial, Nino sets the warm wheat cake gently beside the three dried grains on white linen, whispering: \"In Georgia we always lay memorial bread down warm, lest loved ones walk cold in the dark.\""
            )
      },
      {
        speaker: "rajesh",
        stage: {
          left: null,
          center: { char: "rajesh", mood: L("Безмовний поклін", "Wordless Pranam"), emote: "🙏" },
          right: { char: "nino", mood: L("Тихий відхід", "Silent Retreat"), emote: "🕯️" }
        },
        text: L(
          "Раджеш складає долоні біля серця в глибокому безмовному поклоні; Ніно ледь торкається його твідового плеча й разом із Клавою зникає на верхніх сходах.",
          "Rajesh folds both palms together over his heart in a deep, wordless bow; Nino brushes his tweed shoulder once in tender solidarity before vanishing silently up the stairs behind Klava."
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "rajesh", mood: L("Вразлива довіра", "Vulnerable Trust"), emote: "💗" },
          right: null
        },
        text: L(
          "Запах свіжоспеченого пшеничного коржа змішується з шипінням ефіру, зшиваючи Полтаву, Телаві й Калькутту в одне нерозривне коло пам'яті.",
          "The fragrance of warm wheat bread mingles with the snow-muffled ionospheric hiss, stitching Poltava, Telavi, and Calcutta into one unbroken circle of remembrance."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- RAJESH CH. 4 (3 beats: Marta & Gena marvel at the Monsoon Cloud-Chamber Harp) ---
  window.weaveScene("rajesh_ch_4", (base, st, L) => {
    const genaGrown = ch(st, "gena") >= 3 || aff(st, "gena") >= 30;
    const extra = [
      {
        speaker: "marta",
        stage: {
          left: { char: "marta", mood: L("Поетична заздрість!", "Awestruck Envy!"), emote: "🎶" },
          center: { char: "rajesh", mood: L("Лагідна гордість", "Gentle Amusement"), emote: "✨" },
          right: { char: "gena", mood: L("Щирий захват", "Humble Fascination"), emote: "📐" }
        },
        text: L(
          "На гвинтових сходах антресолі завмирає Марта з щупом осцилографа в руці, а з-за її плеча визирає Гена. «Святий Максвелле! — пошепки видихає Марта, коли бронзова струна відповідає чистим акордом на проліт мезона. — З'єднати камеру Вільсона з язичками старої фісгармонії! Чому я сама до цього не додумалася в Празі?!»",
          "Halfway down the iron mezzanine stair freezes Marta clutching an oscilloscope probe, with Gena peering wide-eyed past her shoulder. \"Holy Maxwell!\" Marta breathes as the bronze string answers a cosmic-ray track with a pure reed chord. \"Coupling a Wilson cloud chamber to salvaged harmonium reeds—why on earth didn't I invent that in Prague?!\""
        )
      },
      {
        speaker: "gena",
        stage: {
          left: { char: "marta", mood: L("Тягне Гену до виходу", "Tactfully Steering Out"), emote: "🤫" },
          center: { char: "rajesh", mood: L("Щедра обіцянка", "Warm Blessing"), emote: "☀️" },
          right: { char: "gena", mood: L("Шанобливе прохання", "Respectful Request"), emote: "✏️" }
        },
        text: genaGrown
          ? L(
              "Гена, вже без жодного колишнього апломбу, шанобливо схиляє голову перед високим фізиком: «Докторе Раджеш, якщо дозволите завтра на ранковій перерві перемалювати вашу схему фазового пуску — я сам відполірую оглядове скло камери!» Радж тепло киває, обіцяючи креслення на світанку.",
              "Stripped of all his old bluster, Gena inclines his sandy head respectfully toward the tall Bengali theorist: \"Dr. Rajesh, if you'll let me copy your phase-trigger schematic during morning tea break, I'll polish the chamber's bevelled viewing glass myself!\" Raj nods warmly, promising full diagrams at dawn."
            )
          : L(
              "Навіть зазвичай гучний Гена говорить пошепки, зачарований сріблястими треками в парі: «Докторе Чаттерджі, покажете завтра розрахунок затримки реле на струні?» Раджеш усміхається й лагідно махає їм рукою, обіцяючи показати кожен вузол зранку.",
              "Even loud-voiced Gena drops to an awed whisper before the silver vapor tracks: \"Dr. Chatterjee, would you show me the relay delay calculation on that string tomorrow morning?\" Rajesh smiles, waving a warm promise to share every circuit at sunrise."
            )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "rajesh", mood: L("Незахищена ніжність", "Unguarded Tenderness"), emote: "💫" },
          right: null
        },
        text: L(
          "Вловивши особливу тишу між нами біля дугової лампи, Марта хитро примружується, легенько смикає Гену за рукав светра й безшумно виводить його в коридор.",
          "Reading the quiet electricity between Raj and me beside the blue-silver arc lamp, Marta narrows one knowing eye, tugs Gena by his sweater cuff, and spirits him soundlessly into the hall."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- RAJESH CH. 5 (4 beats: Darya screens the watchtower while Valeria quietly honors the Tehran postcard) ---
  window.weaveScene("rajesh_ch_5", (base, st, L) => {
    const valMercy = aff(st, "valeria") >= 30;
    const extra = [
      {
        speaker: "darya",
        stage: {
          left: { char: "darya", mood: L("Живий щит від вишки", "Broad-Shouldered Screen"), emote: "🛡️" },
          center: { char: "rajesh", mood: L("Сльози безмежного щастя", "Overwhelmed Relief"), emote: "😭" },
          right: null
        },
        text: L(
          "Побачивши, як двометровий індійський фізик похитнувся на снігу в моїх руках над дорогоцінною листівкою, сержант Дар'я Громова миттєво робить два широкі кроки вліво під аркою — надійно затуляючи нас своїми плечима в кожусі від кулеметника на кутовій вишці й удаючи, ніби зосереджено перевіряє пломбу на воротах.",
          "Seeing our six-foot-three Bengali physicist sway in the snow against my coat shoulder over his priceless postcard, Sergeant Darya Gromova instantly shifts two wide paces left beneath the archway—blocking the corner watchtower's sightline squarely with her broad sheepskin shoulders while pretending to inspect a gate lead-seal."
        )
      },
      {
        speaker: "valeria",
        stage: {
          left: { char: "darya", mood: L("Непорушна варта", "Steadfast Guard"), emote: "🫡" },
          center: { char: "rajesh", mood: L("Притискає листівку до серця", "Cradling Family News"), emote: "✉️" },
          right: { char: "valeria", mood: L("Непомітне милосердя", "Unspoken Mercy"), emote: "❄️" }
        },
        text: valMercy
          ? L(
              "Верхньою колонадою зі шкіряною папкою проходить майор Валерія Воронова. Впізнавши фіолетовий тегеранський штамп Червоного Хреста — ту саму затриману цензурою листівку, яку вона вчора особисто витребувала з московського спецвідділу під власний підпис, — Валерія зустрічає мій погляд, її суворі смарагдові очі на мить теплішають, і вона проходить повз без жодного зауваження.",
              "Along the upper colonnade strides Major Valeria Voronova with her dispatch case. Recognizing the purple Tehran Red Cross stamp—the very delayed card she personally requisitioned out of Moscow censorship yesterday over her own signature—Valeria meets my eyes; her stern emerald gaze softens for half a heartbeat before she walks past without a single reprimand."
            )
          : L(
              "На верхній галереї з'являється майор Воронова. Кинувши швидкий погляд на поштову картку Червоного Хреста в руках заплаканого Раджеша — картку, чий пропуск через цензуру вона сама вчора підписала без зайвого розголосу, — Валерія мовчки поправляє комір шинелі й відвертається, даючи нам спокій на засніженому бруківці.",
              "Along the upper gallery appears Major Voronova. Casting one swift glance toward the Red Cross postcard clutched in weeping Rajesh's fingers—the very transit clearance she quietly initialed yesterday—Valeria adjusts her greatcoat collar and turns briskly down the opposite walk, leaving our snowy cobbles undisturbed."
            )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "darya", mood: L("Теплий кивок", "Quiet Nod"), emote: "✨" },
          center: { char: "rajesh", mood: L("Сміх крізь сльози", "Laughing Through Tears"), emote: "☀️" },
          right: null
        },
        text: L(
          "Я міцніше підтримую Раджа за лікоть, подумки дякуючи і Клаві за її поштову відвагу, і Даші за широку спину, і нашій залізній майорці за тиху людяність під крижаною бронею.",
          "Steadying Raj warmly by the elbow, I send silent thanks at once to Klava's mailroom daring, Darya's broad-shouldered screen, and the quiet humanity hidden beneath our iron Major's uniform."
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: null,
          center: { char: "rajesh", mood: L("Живе калькуттське сонце", "Living Calcutta Sun"), emote: "💗" },
          right: null
        },
        text: L(
          "Витерши запітнілі окуляри тильним боком долоні, Раджеш знову сміється просто в падаючий уральський сніг — усі троє його рідних у Бурдвані живі.",
          "Wiping his misted spectacles with the back of his wrist, Rajesh laughs aloud into the falling Ural snow—all three of his loved ones in Burdwan survived."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- RAJESH CH. 6 (3 beats: Prof. Berger & Prof. Ostap bless the bilingual Gitanjali spring) ---
  window.weaveScene("rajesh_ch_6", (base, st, L) => {
    const extra = [
      {
        speaker: "ostap",
        stage: {
          left: { char: "ostap", mood: L("Поетичне братство", "Poetic Brotherhood"), emote: "📕" },
          center: { char: "rajesh", mood: L("Глибокий спокій", "Serene Devotion"), emote: "☀️" },
          right: { char: "lev", mood: L("Мудра усмішка", "Gentle Wisdom"), emote: "🌸" }
        },
        text: L(
          "За розчиненим у травневий сад вікном повільно проходять уздовж бузкової алеї професор Остап і Лев Соломонович Бергер. Остап несе під пахвою зшитий лляною ниткою зошит перекладів Тагора, якому він учора допоміг добрати український розмір, і тепло усміхається у бік нашого кабінету.",
          "Outside our casement thrown open to the May garden, Professor Ostap and Lev Solomonovych Berger stroll slowly past blooming lilacs. Tucked beneath Ostap's arm rests the linen-stitched folio of Tagore translations whose Ukrainian cadence he helped polish yesterday, and the old poet smiles warmly toward our window."
        )
      },
      {
        speaker: "lev",
        stage: {
          left: null,
          center: { char: "rajesh", mood: L("Океанська ніжність", "Ocean-Deep Love"), emote: "💗" },
          right: { char: "lev", mood: L("Тихе благословення", "Paternal Benediction"), emote: "✨" }
        },
        text: L(
          "До нас долинає лагідний півголос Бергера поміж шелестом листя: «Знаєте, Остапе, коли калькуттське літо добровільно залишається квітнути посеред київської весни — навіть тюремні мури врешті здаються й перетворюються на сад».",
          "On the lilac breeze drifts Berger's gentle murmur through the leaves: \"Do you know, Ostap, when Calcutta summer voluntarily stays behind to bloom inside a Kyiv spring—even prison masonry eventually surrenders and turns back into a garden.\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "rajesh", mood: L("Вірний погляд", "Unwavering Gaze"), emote: "💗" },
          right: null
        },
        text: L(
          "Кроки двох сивих учителів стихають за яблуневим поворотом, залишаючи нас у теплому золотому колі настільної лампи віч-на-віч із вибором усього життя.",
          "The two silver-haired mentors turn quietly down the orchard bend, leaving Raj and me alone inside the desk lamp's golden halo before a choice large enough to hold a lifetime."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- LEV SEMINAR 1 (3 beats: Nino & Darya applaud saving a rookie's spine at the chalkboard) ---
  window.weaveScene("lev_seminar_1", (base, st, L) => {
    const extra = [
      {
        speaker: "nino",
        stage: {
          left: { char: "lev", mood: L("Лагідна мудрість", "Warm Sagacity"), emote: "📐" },
          center: { char: "nino", mood: L("Тбіліська гостинність", "Tbilisi Hospitality"), emote: "🍯" },
          right: { char: "gena", mood: L("Вдячний подив", "Grateful Disbelief"), emote: "☕" }
        },
        text: L(
          "Від сусіднього титрувального столу підходить Ніно й мовчки ставить біля Гениної склянки масала-чаю маленьке блюдце медових горіхів: «У Тбілісі мій професор аналітики завжди казав: спершу нагодуй студента солодким, а вже потім виправляй йому знаки перед інтегралом!»",
          "Stepping over from the neighboring titration bench, Nino sets a small saucer of honey-roasted walnuts beside Gena's steaming masala chai: \"Back in Tbilisi my analytical professor kept one sacred rule—feed a student something sweet before you ever correct his signs inside an integral!\""
        )
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "lev", mood: L("Іскорка в очах", "Twinkling Nod"), emote: "✨" },
          center: { char: "darya", mood: L("Фронтова наука", "Frontline Maxim"), emote: "🫡" },
          right: { char: "sofiya", mood: L("Спокійна радість", "Quiet Relief"), emote: "😊" }
        },
        text: L(
          "Біля вхідних дверей сержант Дар'я Громова послаблює ремінь карабіна й схвально киває нам із Бергером: «У стройовій роті те саме, професоре Болбочан. Командир, який учить новобранця без приниження, потім веде свій взвод хоч крізь крижану воду».",
          "Inside the double oak doors Sergeant Darya Gromova eases her carbine sling and nods approvingly toward Berger and me: \"Same law holds in a rifle company, Professor Bolbochan. An officer who corrects a rookie without breaking his spine is the one soldiers follow across burning ice.\""
        )
      },
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Теплий кивок", "Warm Nod"), emote: "✨" },
          center: { char: "sofiya", mood: L("Тиха усмішка", "Gentle Smile"), emote: "📋" },
          right: { char: "gena", mood: L("Відроджений вогонь!", "Rekindled Fire!"), emote: "🔥" }
        },
        text: L(
          "Лев Соломонович знімає капелюха в уявному поклоні перед Дашиною солдатською філософією і повертається до заспокоєного юнака біля дошки.",
          "Lev Solomonovych tips an imaginary hat to Darya's frontline philosophy before turning warmly back to our steadied young physicist at the slate."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- LEV SEMINAR 2 (4 beats: Valeria quietly consults Prof. Berger on Kravchuk's matrix & Ostap remembers) ---
  window.weaveScene("lev_seminar_2", (base, st, L) => {
    const valTrust = aff(st, "valeria") >= 30;
    const extra = [
      {
        speaker: "valeria",
        stage: {
          left: { char: "lev", mood: L("Незворушна гідність", "Unflappable Calm"), emote: "📐" },
          center: { char: "valeria", mood: L("Таємна консультація", "Quiet Consultation"), emote: "🕵️‍♀️" },
          right: { char: "ostap", mood: L("Уважна тиша", "Watchful Stillness"), emote: "🕯️" }
        },
        text: valTrust
          ? L(
              "Двері барака тихо відчиняються без звичного стуку варти: майор Валерія Воронова заходить сама, струшуючи сніг із чорної шинелі, й понижує голос біля наших нар: «Професоре Бергер, Петре... Крутов завтра вимагатиме форсувати потужність активної зони вдвічі. Скажіть мені прямо, без протоколу: ваша київська матриця моментів Кравчука справді унеможливить тепловий розгін?»",
              "The barracks door eases open without a sentry's bark: Major Valeria Voronova steps inside alone, brushing snow from her black greatcoat as she lowers her voice beside our bunk: \"Professor Berger, Petro... tomorrow Krutov will demand doubling core power ahead of schedule. Tell me plainly off the record: does Academician Kravchuk's moment matrix genuinely lock out thermal runaway?\""
            )
          : L(
              "На порозі барака несподівано з'являється майор Воронова під час нічної перевірки секторів. Жестом зупинивши будь-яку спробу підвестися, вона підходить до грубки й тихо звертається до Бергера: «Професоре, московський ревізор наполягає на знятті обмежувачів потоку. Мені потрібен ваш незалежний висновок щодо стійкості матриці Кравчука, про яку згадував Болбочан».",
              "On the barracks threshold appears Major Voronova making solitary late-night rounds. Motioning nobody to stand, she steps beside the stove and addresses Berger quietly: \"Professor, Moscow's envoy insists on pulling the flux limiters. I require your candid verdict on the stability bounds of Kravchuk's matrix cited in Bolbochan's ledger.\""
            )
      },
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Залізна математична правда", "Mathematical Certainty"), emote: "🔑" },
          center: { char: "valeria", mood: L("Зосереджене рішення", "Resolved Focus"), emote: "📋" },
          right: null
        },
        text: L(
          "Лев Соломонович спокійно дивиться поверх окулярів просто в очі начальниці об'єкта: «Нелінійний інваріант Михайла Пилиповича — це єдиний математичний замок між вашим гарнізоном і розплавленим графітом, громадянко майоре. Знімете ключ Болбочана — отримаєте катастрофу замість реактора».",
          "Lev Solomonovych looks steadily over his spectacles straight into the facility commander's emerald eyes: \"Mykhailo Pylypovych's non-linear invariant is the sole mathematical lock standing between your garrison and molten graphite, Citizen Major. Strip Bolbochan's coupled key, and Moscow harvests catastrophe instead of a reactor.\""
        )
      },
      {
        speaker: "valeria",
        stage: {
          left: { char: "lev", mood: L("Розуміючий кивок", "Comprehending Nod"), emote: "✨" },
          center: { char: "valeria", mood: L("Тихе попередження", "Silent Warning"), emote: "❄️" },
          right: { char: "ostap", mood: L("Пам'ять про Кравчука", "Remembering Kravchuk"), emote: "📕" }
        },
        text: L(
          "Валерія коротко киває, застібає планшет і вже біля порога кидає півголосом: «Дякую, професоре — я заблокую директиву Крутова вимогами режиму безпеки. І сховайте київський відбиток під матрац: через п'ять хвилин коридором піде його писар». Коли двері зачиняються, з кутових нар озивається Остап: «Отак слово покійного Кравчука досі рятує живих навіть за тисячі верст від Києва».",
          "Valeria nods briskly, snaps her dispatch case shut, and murmurs at the threshold: \"Thank you, Professor—I shall block Krutov's directive on security-statute grounds. And tuck that Kyiv offprint beneath the mattress; his clerk patrols this wing in five minutes.\" Once the latch clicks, Ostap speaks softly from his corner bunk: \"Even thousands of versts from Kyiv, Kravchuk's mind keeps shielding the living.\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "lev", mood: L("Тиха велич", "Quiet Gravity"), emote: "🕯️" },
          center: null,
          right: null
        },
        text: L(
          "Надійно сховавши безцінний відбиток з олівцевими помітками вчителя у внутрішню кишеню коло серця, я знову підсуваю кухоль до згасаючого жару грубки.",
          "Sliding my mentor's penciled offprint safely inside my inner breast pocket over my heart, I draw my tin mug back beside the stove's dimming embers."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- LEV SEMINAR 3 (3 beats: Bubnov & Klava applaud Berger's seventh-decimal canary trap) ---
  window.weaveScene("lev_seminar_3", (base, st, L) => {
    const sovaTracked = moleCount(st) >= 1;
    const extra = [
      {
        speaker: "bubnov",
        stage: {
          left: { char: "lev", mood: L("Добродушна іронія", "Genial Wit"), emote: "📐" },
          center: { char: "bubnov", mood: L("Бухгалтерський захват!", "Accountant's Rapture!"), emote: "🧮" },
          right: { char: "klava", mood: L("Хижа посмішка", "Smuggler's Grin"), emote: "🗝️" }
        },
        text: sovaTracked
          ? L(
              "Із дверей комори реактивів визирає кругла лисина Семена Бубнова, який захоплено клацає двома кісточками дерев'яної рахівниці: «Леве Соломоновичу, та це ж бухгалтерська поезія! Ми з Петром Миколайовичем уже ловили \"Сову\" на мідному дроті, а ваша мічена сьома цифра після коми приклеїться до крадія міцніше за фіолетове чорнило!»",
              "Around the reagent-cage doorframe pokes Semyon Bubnov's gleaming bald head as he clicks two wooden abacus beads in sheer professional ecstasy: \"Lev Solomonovych, that is double-entry poetry! Petro Mykolaiovych and I already caught 'Sova' skimming copper wire—now your marked seventh decimal will cling to the thief tighter than purple registry ink!\""
            )
          : L(
              "Замикаючи склад реактивів разом із Клавою, Семен «Балаганов» Бубнов побожно клацає кісточками рахівниці: «Оце ревізорська пастка, професоре Бергер! Переписати чужу формулу разом із міченою сьомою цифрою після коми — на такому в тресті погорів би навіть головний рахівник!»",
              "Locking the reagent cage alongside Klava, Semyon 'Balaganov' Bubnov clicks his abacus beads in reverent awe: \"Now there is an auditor's snare, Professor Berger! Copying another man's series right down to a salted seventh decimal—not even a trust's chief bookkeeper could wriggle off that hook!\""
            )
      },
      {
        speaker: "klava",
        stage: {
          left: { char: "lev", mood: L("Тихий сміх", "Warm Chuckle"), emote: "✨" },
          center: { char: "bubnov", mood: L("Гордий союзник", "Proud Operative"), emote: "🤫" },
          right: { char: "klava", mood: L("Одеська мишоловка", "Odessa Mousetrap"), emote: "😉" }
        },
        text: L(
          "Клава перевіряє навісний замок на клітці з кислотами й весело підморгує нам: «Між київською лінійкою Болбочана, одеською поштою та сьомим знаком Бергера московський щур сам підпише собі квиток! На добраніч, академіки!»",
          "Klava tests the heavy padlock on the acid cage and winks cheerfully at us both: \"Between Bolbochan's Kyiv slide rule, Odessa mail routing, and Berger's seventh decimal, Moscow's rat will countersign his own warrant! Good night, academicians!\""
        )
      },
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Батьківський спокій", "Fatherly Calm"), emote: "🕯️" },
          center: { char: "sofiya", mood: L("Врівноважена тиша", "Composed Calm"), emote: "📋" },
          right: null
        },
        text: L(
          "Провівши поглядом наш несподіваний контррозвідувальний відділ постачання, Лев Соломонович задоволено ховає крейду в кишеню жилета якраз перед тим, як у коридорі лунають сонні кроки Гени.",
          "Watching our improbable supply-room counter-intelligence bureau bustle off, Lev Solomonovych tucks his chalk into his waistcoat pocket just as Gena's sleepy footsteps approach down the hall."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- LEV SEMINAR 4 (3 beats: Sofiya & Marta honor the twelve names in Berger's 1934 flyleaf) ---
  window.weaveScene("lev_seminar_4", (base, st, L) => {
    const extra = [
      {
        speaker: "sofiya",
        stage: {
          left: { char: "lev", mood: L("Зворушений учитель", "Moved Mentor"), emote: "🕯️" },
          center: { char: "sofiya", mood: L("Пам'ять Харкова", "Kharkiv Remembrance"), emote: "🌾" },
          right: { char: "marta", mood: L("Незвична тиша", "Unusual Hush"), emote: "🔧" }
        },
        text: L(
          "Софія, яка тихо затримувалася біля вагової шафи, підходить до столу й мовчки ставить нову воскову свічку поруч із розкритим форзацом Бергерового тома: «У тридцять сьомому в Харківському фізтеху ми бачили професорів, які першими зрікалися своїх аспірантів заради квитка в Москву, Леве Соломоновичу. Дев'ятеро врятованих вами душ дихають сьогодні тільки тому, що ви повернули копенгагенський пароплав».",
          "Sofiya, lingering quietly beside the balance cabinet, steps forward to set a fresh beeswax taper beside Berger's open leather flyleaf: \"During thirty-seven at the Kharkiv Physico-Technical Institute we watched senior professors disown their own graduate students overnight for a safe berth in Moscow, Lev Solomonovych. Those nine young lives breathing in provincial observatories owe every sunrise to the steamer ticket you sent back to Copenhagen.\""
        )
      },
      {
        speaker: "marta",
        stage: {
          left: { char: "lev", mood: L("Тепла долоня", "Paternal Warmth"), emote: "✨" },
          center: { char: "sofiya", mood: L("Світла печаль", "Luminous Reverence"), emote: "🕯️" },
          right: { char: "marta", mood: L("Празький подарунок", "Clockmaker's Tribute"), emote: "⚙️" }
        },
        text: L(
          "Марта, знявши свої латунні окуляри з рідкісною для неї тихою шаною, кладе біля корінця тоненьку латунну закладку ручної роботи з батьківської празької майстерні: «Щоб сторінка з дванадцятьма іменами ніколи не затиралася, гер професоре».",
          "Removing her brass goggles with a quiet solemnity rare in her, Marta lays a slender hand-turned brass bookmark from her father's Prague clock shop beside the spine: \"So the page carrying those twelve names never frays at the corner, Herr Professor.\""
        )
      },
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Батьківська довіра", "Fatherly Trust"), emote: "✨" },
          center: null,
          right: null
        },
        text: L(
          "Лев Соломонович мовчки торкається долонь обох дівчат, перш ніж вони тихо відходять до своїх столів, і повертає свій ясний, незламний погляд до мене.",
          "Wordlessly Lev Solomonovych presses both young women's hands in paternal gratitude before they slip back to their benches, then turns his clear, unconquered gaze back to me."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- LEV SEMINAR 5 (4 beats: Klava, Nino & Starshina Chumak celebrate routing Krutov in Stolovaya No. 1) ---
  window.weaveScene("lev_seminar_5", (base, st, L) => {
    const klavaWarm = aff(st, "klava") >= 28;
    const extra = [
      {
        speaker: "klava",
        stage: {
          left: { char: "lev", mood: L("Скромне збентеження", "Shy Pleasure"), emote: "🍵" },
          center: { char: "klava", mood: L("Урочистий ополоник!", "Triumphant Ladle!"), emote: "🥄" },
          right: { char: "nino", mood: L("Грузинський соус!", "Kakhetian Garnish!"), emote: "🍷" }
        },
        text: klavaWarm
          ? L(
              "Щойно за Крутовим грюкають двері їдальні, за роздавальним вікном радісно дзвенить алюмінієвий ополоник Клави! Вона особисто виносить Леву Соломоновичу тарілку золотистих картопляних дерунів із густою сметаною: «За наш із Петром рахунок, професоре Бергер! Нехай надутий індик жує свої папери, а справжні академіки в моїй столовій їдять гаряче!»",
              "Barely have the swinging doors slammed behind purple-faced Krutov before Klava rings her heavy aluminum ladle triumphantly against the serving counter! Striding out in person, she sets a steaming plate of golden potato deruny crowned with thick sour cream before Lev Solomonovych: \"On Petro's tab and mine, Professor Berger! Let that pompous turkey chew his morocco portfolio—real academicians eat hot food in my canteen!\""
            )
          : L(
              "Щойно двері за спиною Крутова зачиняються, Клава з веселим стуком ставить перед професором Бергером подвійну порцію гарячих рум'яних дерунів із підливою: «Пригощайтеся від шеф-кухаря, Леве Соломоновичу! Три крейдяні рядки проти московської пихи — найкраща приправа за всю зиму!»",
              "The instant the doors swing shut behind retreating Krutov, Klava marches out from the steam counter to plant a double portion of sizzling golden potato deruny before Professor Berger: \"Compliments of the house, Lev Solomonovych! Three chalk lines demolishing Moscow vanity is the finest seasoning this hall has tasted all winter!\""
            )
      },
      {
        speaker: "nino",
        stage: {
          left: { char: "lev", mood: L("Лагідний уклін", "Polite Bow"), emote: "✨" },
          center: { char: "nino", mood: L("Святковий тост", "Festive Radiance"), emote: "🌿" },
          right: { char: "taras", mood: L("Козацький салют", "Cossack Salute"), emote: "🎖️" }
        },
        text: L(
          "Ніно миттєво дістає з кишені фартуха баночку рубінового сливового ткемалі й додає ложку просто на край Бергерової тарілки, а від вартового столу старшина Тарас Чумак піднімає бляшаний кухоль у хвацькому полтавському салюті сивому теоретикові.",
          "From her apron pocket Nino produces a tiny jar of ruby plum tkemali to spoon brightly beside Berger's sour cream, while across at the guard table Starshina Taras Chumak raises his tin mug in a crisp Poltava salute to our sixty-two-year-old master."
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "lev", mood: L("Тепла усмішка", "Heartwarmed Smile"), emote: "🕯️" },
          center: null,
          right: null
        },
        text: L(
          "«Не відмовляйте народові, Леве Соломоновичу, — тихо всміхаюся я, підсовуючи йому виделку. — Теорема Ліувілля чудово засвоюється під гарячі деруни».",
          "\"Never refuse a popular plebiscite, Lev Solomonovych,\" I murmur dryly, sliding a clean fork beside his hand. \"Liouville's theorem digests infinitely better alongside hot deruny.\""
        )
      },
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Скромна велич", "Humble Grace"), emote: "✨" },
          center: null,
          right: null
        },
        text: L(
          "Злегка зарум'янившись під сивою бородою від такої одностайної любові залу, старий метр вдячно вклоняється в бік кухонного вікна.",
          "Flushing faintly beneath his grey beard at the hall's unmistakable affection, the old master bows courteously toward the kitchen counter."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- LEV SEMINAR 6 (3 beats: Comrade Schrödinger & Valeria clear Berger's lifelong manuscript) ---
  window.weaveScene("lev_seminar_6", (base, st, L) => {
    const valHigh = aff(st, "valeria") >= 32;
    const extra = [
      {
        speaker: "cat",
        stage: {
          left: { char: "cat", mood: L("Вища котяча рецензія", "Supreme Feline Peer Review"), emote: "🐾" },
          center: { char: "lev", mood: L("Лагідна усмішка", "Fond Smile"), emote: "📕" },
          right: null
        },
        text: L(
          "На залите весняним сонцем підвіконня нечутно вистрибує товариш Шредінгер у своєму вишитому шарфику й поважно треться пухнастою щокою об лляну палітурку Бергерового рукопису в моїх руках — ставлячи найвищу печатку довіри нашого монастиря.",
          "Onto the sunlit stone sill leaps Comrade Schrödinger in his tiny embroidered scarf, rubbing one plush ginger cheek gravely against the linen spine of Berger's lifelong manuscript between my palms—stamping our monastery's highest seal of peer review."
        )
      },
      {
        speaker: "valeria",
        stage: {
          left: null,
          center: { char: "lev", mood: L("Спокійна мудрість", "Serene Equanimity"), emote: "✨" },
          right: { char: "valeria", mood: L("Мовчазний дозвіл", "Unspoken Clearance"), emote: "📋" }
        },
        text: valHigh
          ? L(
              "Під самим вікном повз квітучу вишню проходить без охорони майор Валерія Воронова. Помітивши товстий непідцензурний фоліант у моїх долонях, вона на секунду зустрічає мій погляд і спокійно виводить у кишеньковому блокноті: «Архівна передача робочих таблиць сектору — перевірено, зауважень немає».",
              "Directly beneath the open casement past the blooming cherry bough walks Major Valeria Voronova without escort. Spotting the thick uncensored linen folio resting in my hands, she holds my gaze for one calm heartbeat and writes deliberately in her pocket ledger: \"Internal archival transfer of sector tables—inspected, cleared without remark.\""
            )
          : L(
              "Унизу під вікном проходить майор Воронова з весняним обходом території; кинувши погляд на лляний том у моїх руках поруч із сивим професором Бергером, вона не вимагає жодного огляду сторінок і мовчки крокує далі садовою доріжкою.",
              "Down along the garden gravel passes Major Voronova on afternoon inspection; catching sight of the linen-bound volume in my grasp beside white-haired Professor Berger, she demands zero page audit and strides quietly onward beneath the blossoms."
            )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "lev", mood: L("Позачасова мудрість", "Timeless Wisdom"), emote: "✨" },
          right: null
        },
        text: L(
          "Притискаючи теплу палітурку до грудей, я відчуваю живий ланцюг від київської кафедри Кравчука до цієї світлої весняної хвилини.",
          "Pressing the sun-warmed linen boards securely against my coat, I feel the unbroken living chain stretching from Kravchuk's Kyiv chair straight into this spring morning."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- BUBNOV CH. 1 (3 beats: Nino & Comrade Schrödinger cover the pickle voltmeter & 'Sova' slip) ---
  window.weaveScene("bubnov_ch_1", (base, st, L) => {
    const extra = [
      {
        speaker: "nino",
        stage: {
          left: { char: "nino", mood: L("Гастрономічний шантаж!", "Culinary Counter-Bribe!"), emote: "🥒" },
          center: { char: "bubnov", mood: L("Спійманий на гарячому!", "Caught Red-Handed!"), emote: "😳" },
          right: null
        },
        text: L(
          "Із-за штабеля борошняних мішків безшумно виринає Ніно, яка спустилася перевірити свій схований глечик із сушеним чабером, і завмирає перед розкритим футляром Бубнова: «Вайме, Семене! Огірки в казенному вольтметрі?! Або один найхрусткіший огірок негайно переходить на баланс грузинської хімії в обмін на два лаврові листки, або я кличу тітку Клаву!»",
          "Out from behind the stacked flour sacks darts Nino, down checking her hidden jar of dried savory, and freezes before Bubnov's open case: \"Vaime, Semyon! Pickles inside a state voltmeter?! Either one prime crunchy gherkin transfers immediately to Georgian analytical chemistry in trade for two bay leaves, or I whistle for Auntie Klava!\""
        )
      },
      {
        speaker: "cat",
        stage: {
          left: { char: "nino", mood: L("Задоволений хрускіт", "Satisfied Crunch"), emote: "✨" },
          center: { char: "bubnov", mood: L("Миттєвий бартер", "Instant Barter"), emote: "🤝" },
          right: { char: "cat", mood: L("Нюхає слід «Сови»", "Sniffing 'Sova''s Trail"), emote: "🐾" }
        },
        text: L(
          "Семен блискавично вручає їй огірок на скіпці, а тим часом із темряви виходить товариш Шредінгер: обнюхавши рожеву копірку «Сови» в моїй руці, рудий кіт сердито прищулює вуха на чуже канцелярське чорнило й сідає вартовим біля самої щілини дверей. Ніно розуміюче киває нам і щезає за діжками.",
          "Semyon hands over a skewered pickle at lightning speed while Comrade Schrödinger pads out from the shadows: sniffing the pink 'Sova' carbon slip in my fingers, the ginger tom flattens his ears darkly at the smell of treacherous ink and posts himself sentry right beside the door crack. Catching the gravity at once, Nino nods silently and slips away behind the casks."
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "bubnov", mood: L("Надійна підтримка", "Backed by Friends"), emote: "🥒" },
          right: null
        },
        text: L(
          "Коли вусатий вартовий під дверима тихо б'є хвостом, попереджаючи про наближення чергового коридором, ми з Семеном ховаємо докази майже синхронно.",
          "When our whiskered sentry by the threshold taps his tail once to warn of footsteps down the hall, Semyon and I secure our contraband in near-perfect unison."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- BUBNOV CH. 2 (4 beats: Klava & Starshina Chumak quietly shield Bubnov's hospitalized sister Nadya) ---
  window.weaveScene("bubnov_ch_2", (base, st, L) => {
    const klavaClose = aff(st, "klava") >= 28;
    const extra = [
      {
        speaker: "klava",
        stage: {
          left: { char: "klava", mood: L("Сувора турбота", "Fierce Tenderness"), emote: "📦" },
          center: { char: "bubnov", mood: L("Розгублений кліп", "Startled Blink"), emote: "😳" },
          right: { char: "taras", mood: L("Надійне плече", "Steadfast Escort"), emote: "🎖️" }
        },
        text: klavaClose
          ? L(
              "З-за парового колектора виходять Клава Зайцева й старшина Тарас Чумак. Оглянувши перев'язаний шпагатом пакунок для хворої сестри Семена у свердловському шпиталі, Клава мовчки підсовує під мотузку дві дефіцитні пачки сульфідину й бляшанку згущеного молока: «Не кліпай так окулярами, Балаганов! Для Петриних друзів одеський інтендант знайде ліки навіть з-під землі».",
              "From behind the steam manifold step Klava Zaitseva and Starshina Taras Chumak. Eyeing the twine-bound parcel addressed to Semyon's hospitalized sister Nadya in Sverdlovsk, Klava wordlessly tucks two scarce Lend-Lease sulfonamide packets and a tin of condensed milk beneath the cord: \"Quit blinking behind those spectacles, Balaganov! For Petro's allies, an Odessa quartermaster digs up medicine from underground if need be.\""
            )
          : L(
              "Із проходу між котлами виходять Клава та старшина Чумак. Побачивши на ящику скромний цукровий гостинець для шпитальної палати Наді у Свердловську, Клава без жодних жартів підкладає під шпагат дві аптечні упаковки сульфідину й бляшанку молочних вершків: «Тримай, Семене, у тилових лазаретах із ліками зараз сутужно».",
              "Out from the passage between boilers step Klava and Starshina Chumak. Catching sight of the modest sugar parcel bound for Nadya's hospital ward in Sverdlovsk, Klava skips every trace of teasing to tuck two pharmacy packets of sulfonamide and a tin of rich cream under the twine: \"Take these, Semyon—rear hospitals are starved for proper medicine this winter.\""
            )
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "klava", mood: L("Залізна конспірація", "Airtight Cover"), emote: "🗝️" },
          center: { char: "bubnov", mood: L("Тремтливе підборіддя", "Trembling Gratitude"), emote: "💧" },
          right: { char: "taras", mood: L("Слово старшини", "Starshina's Word"), emote: "🛡️" }
        },
        text: L(
          "Старшина Чумак бере Семена за плече своєю важкою долонею: «І не неси пакунок через міську цензуру, бухгалтере — щоб жодна \"Сова\" не взяла твою сестру Надю в заручники через поштовий журнал. На світанку мій фельдшер їде санітарною полуторкою прямо у Свердловськ: передасть Наді в руки без жодного папірця і привітає від брата».",
          "Starshina Chumak rests a steady Poltava hand squarely on Semyon's quilted shoulder: \"And keep that parcel clear of municipal post censorship, accountant—lest 'Sova' or Moscow clerks ever try holding your sister Nadya hostage through mail ledgers. At dawn my battalion medic drives an ambulance truck straight to Sverdlovsk; he'll place it directly into Nadya's hands off the books.\""
        )
      },
      {
        speaker: "bubnov",
        stage: {
          left: { char: "klava", mood: L("Легкий стусан у плече", "Affectionate Cuff"), emote: "😉" },
          center: { char: "bubnov", mood: L("Сльози за окулярами", "Misted Spectacles"), emote: "✉️" },
          right: { char: "taras", mood: L("Теплий кивок", "Warm Nod"), emote: "🫡" }
        },
        text: L(
          "Кругле підборіддя Семена раптом дрібно тремтить; він хапливо знімає круглі окуляри, протираючи їх рукавом ватника, і хрипко шепоче: «Та я ж для вас, братці, тепер усі накладні Уралу напам'ять переверну...» Клава лише тепло плескає його по спині й разом із Чумаком відходить до манометрів.",
          "Semyon's round chin wobbles suddenly; snatching off his wire spectacles to scrub them on his quilted sleeve, he whispers hoarsely: \"For people like you, friends, I'd turn every supply ledger in the Urals upside down by heart...\" Klava claps his back fondly once before retreating with Chumak toward the rear pressure gauges."
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "bubnov", mood: L("Братня щирість", "Brotherly Candor"), emote: "🤝" },
          right: null
        },
        text: L(
          "Знаючи, що його сестра тепер під надійним крилом наших людей, Семен притискає посилку до грудей із подвійною відвагою.",
          "Knowing his sister now rests safe beyond any blackmailer's reach under our people's wing, Semyon cradles Nadya's parcel with redoubled courage."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- BUBNOV CH. 3 (3 beats: Darya & Gena back Semyon's Potato Avalanche cover at the Tram Depot) ---
  window.weaveScene("bubnov_ch_3", (base, st, L) => {
    const extra = [
      {
        speaker: "gena",
        stage: {
          left: { char: "gena", mood: L("Арифметичний подив!", "Arithmetic Awe!"), emote: "🧮" },
          center: { char: "bubnov", mood: L("Скромний віртуоз", "Modest Virtuoso"), emote: "🎭" },
          right: { char: "darya", mood: L("Прикриває маневр", "Covering the Flank"), emote: "💪" }
        },
        text: L(
          "Повз замерзлий ґанок трамвайного депо якраз проходять Гена та Дар'я з ящиком ізоляторів зі станції. Побачивши, як Семен бадьоро обтрушує картопляний пил із колін біля саней Чумака, Гена захоплено шепоче мені: «Петре Миколайовичу, я бачив у вікно його трюк із мішком — він же запам'ятав шість стовпчиків маршрутних цифр за дві секунди швидше за арифмометр!»",
          "Past the frosted porch of the tram depot walk Gena and Darya hauling a crate of spare line insulators. Seeing Semyon cheerfully slapping potato dust off his knees beside Chumak's sleigh, Gena whispers to me in genuine awe: \"Petro Mykolaiovych, I caught his burlap spill through the window—he memorized six columns of dispatch digits in two seconds flat, faster than an arithmometer!\""
        )
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "taras", mood: L("Командирська гордість", "Sergeant's Approval"), emote: "🫡" },
          center: { char: "bubnov", mood: L("Сяюча лисина", "Beaming Pride"), emote: "✨" },
          right: { char: "darya", mood: L("Одноручний кидок!", "One-Handed Toss!"), emote: "🥔" }
        },
        text: L(
          "Коли підозріливий експедитор визирає з дверей депо, Даша невимушено підхоплює однією рукою трипудовий лантух мерзлої картоплі, закидає його на вантажні сани з глухим гупом і голосно гукає: «Розпишіться за тару, громадянине приймальнику!» — миттєво відвертаючи всю увагу від нас із Бубновим.",
          "When the suspicious postal clerk peers out the depot doorway, Darya casually scoops a fifty-kilogram sack of frozen potatoes with one gloved hand, drops it booming onto the freight sled, and calls out briskly: \"Countersign the tare slip right here, Citizen Clerk!\"—sweeping every ounce of attention clean off Bubnov and me."
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "bolbochan", mood: L("Пазл складено", "Puzzle Complete") },
          center: null,
          right: { char: "bubnov", mood: L("Переможний шепіт", "Triumphant Whisper"), emote: "🗝️" }
        },
        text: L(
          "Під надійним заслоном Дашиної богатирської спини й задоволеного кивка Гени ми з Семеном відступаємо за ріг саней, щоб звірити здобутий розклад «Сови».",
          "Screened cleanly by Darya's heroic shoulders and Gena's admiring nod, Semyon and I step behind the sleigh runner to lock down 'Sova''s captured schedule."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // --- BUBNOV CH. 4 (3 beats: Ostap, Rajesh, Sofiya & Nino turn Semyon's coal victory into a winter feast) ---
  window.weaveScene("bubnov_ch_4", (base, st, L) => {
    const extra = [
      {
        speaker: "ostap",
        stage: {
          left: { char: "ostap", mood: L("Козацька посвята", "Cossack Investiture"), emote: "🥖" },
          center: { char: "bubnov", mood: L("Щасливий рум'янець", "Crimson Happiness"), emote: "✨" },
          right: { char: "rajesh", mood: L("Імбирний чайник", "Spiced Brass Kettle"), emote: "☕" }
        },
        text: L(
          "На густий дух копченої часникової ковбаси й розпеченого антрациту з іншого кінця барака підходять професор Остап і доктор Раджеш із великим мідним чайником імбирного узвару. Остап урочисто піднімає скибку житнього хліба: «Від сьогодні, пане Семене, записуємо вас почесним обозним нашого зимівника — бо без теплої печі й чесного хліба немає ні науки, ні волі!»",
          "Drawn down the barracks aisle by the glorious aroma of wood-smoked garlic kovbasa and roaring anthracite come Professor Ostap and Dr. Rajesh bearing a tall brass kettle of ginger-clove tea. Lifting a crust of dark rye, Ostap proclaims grandly: \"From this night forward, Master Semyon, we enroll you honorary quartermaster of our winter Sich—for without a warm stove and honest bread neither science nor liberty endures!\""
        )
      },
      {
        speaker: "sofiya",
        stage: {
          left: { char: "sofiya", mood: L("Теплий кошик житнього", "Warm Rye Basket"), emote: "🌾" },
          center: { char: "bubnov", mood: L("Вдячний акорд рахівниці", "Triumphant Abacus Chord"), emote: "🧮" },
          right: { char: "nino", mood: L("Святковий настрій", "Festive Warmth"), emote: "🔥" }
        },
        text: L(
          "Через хвилину Софія та Ніно передають із вечірньої зміни кошик свіжого монастирського житнього хліба під вишитим рушником, щоб вистачило і змерзлим в'язням, і молодим вартовим триста дванадцятого поста біля дверей.",
          "Moments later Sofiya and Nino arrive from the night oven carrying a linen-draped basket of warm monastery rye loaves—enough for every chilled prisoner bunk and every frostbitten young sentry of the 312th guard post alike."
        )
      },
      {
        speaker: "bubnov",
        stage: {
          left: null,
          center: { char: "bubnov", mood: L("Тиха радість родини", "Humble Family Joy"), emote: "🥖" },
          right: null
        },
        text: L(
          "Виблискуючи щасливими очима за круглими скельцями, Семен проводить пальцем по кісточках своєї дерев'яної рахівниці, наче бере урочистий фінальний акорд серед людей, для яких він більше не «меблі в кутку», а рідний брат.",
          "Eyes shining behind his round spectacles, Semyon sweeps one thumb across his wooden abacus beads like a final triumphant chord—surrounded at last by people to whom he will never again be corner furniture, but a cherished brother."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });


  // ===========================================================================
  // PART 2: ZARECHNY-404 SUNDAY DATE CROSS-ENCOUNTERS (8 PARTNERS x 11 VENUES)
  // Guaranteed non-overlap: primaryDuo and fallbackDuo are strictly disjoint,
  // so neither off-duty colleague ever equals the active date partnerId.
  // ===========================================================================

  const PARTNER_VOC = {
    valeria: { uk: "товаришко майоре", en: "Major Voronova" },
    sofiya: { uk: "Софіє", en: "Sofiya" },
    darya: { uk: "Дашо", en: "Dasha" },
    marta: { uk: "Марто", en: "Marta" },
    klava: { uk: "Клаво", en: "Klava" },
    nino: { uk: "Ніно", en: "Nino" },
    gena: { uk: "Гено", en: "Gena" },
    rajesh: { uk: "докторе Раджеш", en: "Dr. Rajesh" }
  };

  function partnerSpotStage(partnerId, L) {
    return { char: partnerId, mood: L("Недільна зустріч", "Sunday Encounter"), emote: "✨" };
  }

  function buildPartnerCameoReply(partnerId, cueUk, cueEn, st, L) {
    const warm = aff(st, partnerId) >= 48;
    const emote = warm ? "💗" : "✨";
    const map = {
      valeria: {
        mood: L(warm ? "Збентежена велич" : "Суворе прикриття", warm ? "Flustered Poise" : "Strict Cover"),
        uk: `Валерія високо піднімає підборіддя, ховаючи раптовий рум'янець у комірі пальта, поки колеги весело крокують далі: «Обурююча розкутість особового складу у вихідний день... Втім, Болбочан, не смійте відволікатися від ${cueUk}».`,
        en: `Valeria lifts her chin briskly, tucking a sudden rose flush inside her coat collar as our colleagues stroll cheerfully onward: "Outrageous off-duty familiarity among personnel... Still, Bolbochan, do not dare lose focus on ${cueEn}."`
      },
      sofiya: {
        mood: L(warm ? "Теплий рум'янець" : "Лагідний сміх", warm ? "Tender Blush" : "Gentle Laughter"),
        uk: `Проводжаючи друзів м'якою усмішкою за круглими окулярами, Софія ледь чутно зітхає: «Як добре бачити наших людей живими й безтурботними поза лабораторією, Петре... особливо поруч із ${cueUk}».`,
        en: `Watching our colleagues drift onward with a fond smile behind her round spectacles, Sofiya exhales softly: "How wonderful it feels to see our people carefree beyond laboratory walls, Petro... especially here beside ${cueEn}."`
      },
      darya: {
        mood: L(warm ? "Буряковий рум'янець!" : "Буркотлива ніяковість", warm ? "Beet-Red Bashfulness!" : "Gruff Shyness"),
        uk: `Даша паленіє до самих кінчиків вух і свариться кулаком услід жартівникам: «От я їм завтра влаштую ранкову пробіжку по снігу! І не всміхайтеся так у вуса, професоре — повернімося краще до ${cueUk}!»`,
        en: `Darya turns scarlet clear to her ear-tips, shaking a gloved fist after the grinning pair: "Wait till I run them ragged at dawn calisthenics tomorrow! Quit smiling behind that mustache, Professor—let's get back to ${cueEn}!"`
      },
      marta: {
        mood: L(warm ? "Іскриста ніжність" : "Зухвалий блиск", warm ? "Electric Warmth" : "Saucy Spark"),
        uk: `Марта поправляє латунні окуляри на переніссі й хитро пирхає їм услід: «У цьому закритому містечку неможливо провести польовий дослід без глядачів, гер Болбочан! Добре, що вони не зіпсували нам ${cueUk}».`,
        en: `Marta snaps her brass goggles straight and snorts fondly as they amble off: "Impossible conducting peaceful field trials inside a closed town without spectators, Herr Bolbochan! At least they left us ${cueEn}."`
      },
      klava: {
        mood: L(warm ? "Оксамитова ніжність" : "Одеський прищур", warm ? "Velvet Tenderness" : "Odessa Wink"),
        uk: `Клава махає колегам рукою в рукавичці й повертає до мене лукаві темні очі: «У Зарічному новини біжать швидше за трамвай, професоре, але сьогодні нехай заздрять — ніхто не забере в нас ${cueUk}».`,
        en: `Klava waves a gloved hand after them and turns dark, teasing eyes back to mine: "Gossip outruns the streetcar in Zarechny, Professor—let the whole town talk, nobody's stealing ${cueEn} from us today."`
      },
      nino: {
        mood: L(warm ? "Сяюча сердечність" : "Кахетинський сміх", warm ? "Glowing Affection" : "Kakhetian Mirth"),
        uk: `Ніно дзвінко сміється, посилаючи друзям теплий помах долоні: «У Тбілісі кажуть, батоно Петре, що добра неділя завжди збирає добрих сусідів на одній вулиці! А тепер уся увага назад на ${cueUk}!»`,
        en: `Nino laughs brightly, tossing a warm wave after our departing friends: "In Tbilisi we say a blessed Sunday always gathers good neighbors along one street, Batono Petro! Now—every ounce of attention back to ${cueEn}!"`
      },
      gena: {
        mood: L(warm ? "Щирий рум'янець" : "Гордовита ніяковість", warm ? "Earnest Flush" : "Shy Bravado"),
        uk: `Гена трохи ніяково пригладжує світлий чуб, проводжаючи колег несподівано теплою усмішкою: «Нехай собі піджартовують, Петре... зате я вперше не боюся здатися просто щасливим поруч із ${cueUk}».`,
        en: `Gena smooths his tousled sandy lock with a sheepish flush, watching our colleagues stroll away: "Let them tease all afternoon, Petro... for once I don't mind being caught plain happy beside ${cueEn}."`
      },
      rajesh: {
        mood: L(warm ? "Сонячна відданість" : "Тепла шляхетність", warm ? "Sunlit Devotion" : "Warm Equanimity"),
        uk: `Раджеш проводжає колег сяючим уклоном, і його темні очі за скельцями теплішають: «Бачиш, Петре, навіть серед уральських снігів наше братство розцвітає живою вулицею — і робить іще світлішим ${cueUk}».`,
        en: `Rajesh sends our departing colleagues a radiant bow, dark eyes crinkling warmly behind his spectacles: "You see, Petro? Even amid Ural frost our little community blooms like a living street—making ${cueEn} brighter still."`
      }
    };
    const item = map[partnerId] || map.valeria;
    return {
      speaker: partnerId,
      stage: { left: null, center: { char: partnerId, mood: item.mood, emote }, right: null },
      text: L(item.uk, item.en)
    };
  }

  const VENUE_CAMEOS = {
    cafe: (partnerId, st, L) => {
      const voc = PARTNER_VOC[partnerId];
      const alt = partnerId === "darya" || partnerId === "nino";
      if (!alt) {
        return [
          {
            speaker: "nino",
            stage: { left: { char: "nino", mood: L("Горіхова ревізія!", "Walnut Audit!"), emote: "🍨" }, center: partnerSpotStage(partnerId, L), right: { char: "darya", mood: L("Білковий контроль", "Protein Patrol"), emote: "🥄" } },
            text: L(
              `Біля буфетної стійки кафе «Мороженое» раптом спалахує знайома суперечка: Ніно вимагає подвійного горіхового сиропу, а Даша — додаткової порції вершків для м'язів! Помітивши наш столик, Ніно радісно махає ложечкою: «Ой, дивіться, батоно Петро і ${voc.uk} теж підтримують солодкий баланс!»`,
              `Over by the pastry counter of Café 'Morozhenoye' erupts a familiar debate: Nino lobbying for double walnut syrup while Darya demands extra dairy protein! Spotting our marble table, Nino waves a silver spoon brightly: "Aha, look—Batono Petro and ${voc.en} are auditing the dessert menu too!"`
            )
          },
          {
            speaker: "darya",
            stage: { left: { char: "nino", mood: L("Змовницький сміх", "Conspiratorial Giggle"), emote: "✨" }, center: partnerSpotStage(partnerId, L), right: { char: "darya", mood: L("Чесний салют", "Friendly Salute"), emote: "🍨" } },
            text: L(
              "Даша балансує двома високими креманками пломбіру й бадьоро киває мені: «Смачного чаювання, професоре Болбочан! Ми до кутового вікна, щоб не заважати вашій високоповажній бесіді!» — на що я чемно салютую їм срібним підсклянником.",
              "Balancing two towering coupes of vanilla plombir, Darya nods briskly across the parlor: \"Enjoy your tea, Professor Bolbochan! We're claiming the corner booth so we don't disrupt high-level discussions!\"—to which I return a courtly salute with my silver tea holder."
            )
          },
          buildPartnerCameoReply(partnerId, "нашого недільного пломбіру", "our Sunday plombir and samovar tea", st, L)
        ];
      }
      return [
        {
          speaker: "marta",
          stage: { left: { char: "marta", mood: L("Чотири кави поспіль!", "Quadruple Chicory!"), emote: "☕" }, center: partnerSpotStage(partnerId, L), right: { char: "gena", mood: L("Термодинаміка креманки", "Sundae Thermodynamics"), emote: "📐" } },
          text: L(
            `Біля мідного самовара Марта замовляє одразу чотири філіжанки міцної кави з цикорієм, сперечаючись із Геною про швидкість танення пломбіру! Зиркнувши на нас, вона піднімає окуляри: «Ага! Гер Болбочан і ${voc.uk} проводять таємний калориметричний експеримент за мармуровим столиком!»`,
            `Beside the gleaming brass samovar, Marta orders four cups of dark chicory-espresso straight while arguing plombir melting curves with Gena! Spotting us, she pushes up her goggles: "Aha! Herr Bolbochan and ${voc.en} running covert calorimetric trials at a window table!"`
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "marta", mood: L("Лукава посмішка", "Wicked Grin"), emote: "⚡" }, center: partnerSpotStage(partnerId, L), right: { char: "gena", mood: L("Тактовний відступ", "Tactful Retreat"), emote: "✨" } },
          text: L(
            "Гена хапає тацю з тістечками й привітно вклоняється нам обом: «Не хвилюйтеся, Петре Миколайовичу, сьогодні жодних інтегралів на серветках — ходімо, Марто, на терасу!» Я лише сухо дякую їм за недільне перемир'я.",
            "Snatching up their pastry tray, Gena inclines his head warmly to us both: \"Fear not, Petro Mykolaiovych—zero napkin integrals on a Sunday pass! Come along to the side alcove, Marta!\" I incline my mustache in dry gratitude for the academic truce."
          )
        },
        buildPartnerCameoReply(partnerId, "нашого затишного столика біля вікна", "our sunlit corner table", st, L)
      ];
    },

    cinema: (partnerId, st, L) => {
      const voc = PARTNER_VOC[partnerId];
      const alt = partnerId === "klava";
      if (!alt) {
        return [
          {
            speaker: "klava",
            stage: { left: { char: "klava", mood: L("Кіно і насіння", "Velvet-Row Smuggler"), emote: "🎬" }, center: partnerSpotStage(partnerId, L), right: { char: "bubnov", mood: L("Кульок у кишені", "Sunflower Cone"), emote: "🌻" } },
            text: L(
              `У приглушеному світлі люстри Будинку культури сусіднім проходом пробираються Клава та Семен Бубнов із газетним кульком смаженого насіння. Впізнавши нас у оксамитовому ряду, Клава стишено шепоче: «Добрий вечір, професоре й ${voc.uk}! Вдалішого місця для недільної ілюзії годі й шукати!»`,
              `Under the dimming chandelier of the Dom Kultury cinema hall slip Klava and Semyon Bubnov sharing a newspaper cone of roasted sunflower seeds. Catching sight of us along the velvet row, Klava stage-whispers: "Evening, Professor and ${voc.en}! Finest seats in the house for a Sunday escape!"`
            )
          },
          {
            speaker: "bubnov",
            stage: { left: { char: "klava", mood: L("Теплий помах", "Gloved Wave"), emote: "😉" }, center: partnerSpotStage(partnerId, L), right: { char: "bubnov", mood: L("Пошепки про кіно", "Hushed Critic"), emote: "🎟️" } },
            text: L(
              "Семен шанобливо притискає капелюха до грудей: «Мовчимо як риби, Петре Миколайовичу — ми на шостий ряд ліворуч, приємного сеансу!» — і я ледь помітно киваю їм перед тим, як промінь кінопроєктора прорізає залу.",
              "Semyon presses his cap respectfully over his waistcoat: \"Mute as carp, Petro Mykolaiovych—we're parked three rows up on the left, enjoy the picture!\" I give them a silent nod just as the silver projector beam slices overhead."
            )
          },
          buildPartnerCameoReply(partnerId, "сріблястого екрана в оксамитовій залі", "the silver screen inside the velvet dark", st, L)
        ];
      }
      return [
        {
          speaker: "rajesh",
          stage: { left: { char: "rajesh", mood: L("Кінематографічний захват", "Bioscope Wonder"), emote: "🎞️" }, center: partnerSpotStage(partnerId, L), right: { char: "ostap", mood: L("Театральна пам'ять", "Stagecraft Memory"), emote: "🎭" } },
          text: L(
            `Перед самим гасінням бра бічним проходом проходять доктор Раджеш і професор Остап, тихо порівнюючи монтаж стрічки з виставами харківського «Березоля». Побачивши нас, Радж сяє пошепки: «Яка радість зустріти вас тут, Петре і ${voc.uk}!»`,
            `Just before the wall sconces fade, Dr. Rajesh and Professor Ostap stroll down the side aisle comparing film montage to Kharkiv's old 'Berezil' theater. Spotting us, Raj beams in a whisper: "What good fortune crossing paths here, Petro and ${voc.en}!"`
          )
        },
        {
          speaker: "ostap",
          stage: { left: { char: "rajesh", mood: L("Делікатний уклін", "Courtly Nod"), emote: "🙏" }, center: partnerSpotStage(partnerId, L), right: { char: "ostap", mood: L("Джентльменський жест", "Old-World Tact"), emote: "✨" } },
          text: L(
            "Остап лагідно торкається крисів капелюха: «Світлого вам вечора, друзі — ми з доктором Раджешем сядемо ближче до балкона, щоб не затуляти вам кадр».",
            "Ostap touches his hat brim with old-world grace: \"A luminous evening to you both, my friends—Dr. Rajesh and I are heading back near the balcony so Raj's tall shoulders block nobody's view.\""
          )
        },
        buildPartnerCameoReply(partnerId, "нашого кіносеансу в напівтемряві", "our quiet cinema matinee", st, L)
      ];
    },

    town: (partnerId, st, L) => {
      const voc = PARTNER_VOC[partnerId];
      const alt = partnerId === "valeria";
      if (!alt) {
        return [
          {
            speaker: "valeria",
            stage: { left: { char: "valeria", mood: L("Недільний патруль", "Boulevard Inspection"), emote: "🕵️‍♀️" }, center: partnerSpotStage(partnerId, L), right: { char: "taras", mood: L("Сітка з яблуками", "String Bag of Apples"), emote: "🍎" } },
            text: L(
              `На засніженій зупинці червоного трамвая №4 біля бульвару стоять майор Воронова та старшина Чумак із сіткою зимових яблук. Оглянувши нас із бездоганною виправкою, Валерія оголошує: «В'язню Болбочан, ${voc.uk} — фіксую взірцеве дотримання маршруту недільної прогулянки!»`,
              `At the snowy boulevard halt of Crimson Streetcar No. 4 stand Major Voronova and Starshina Chumak carrying a string bag of winter apples. Scanning us briskly, Valeria announces: "Prisoner Bolbochan, ${voc.en}—logging exemplary compliance with Sunday promenade boundaries!"`
            )
          },
          {
            speaker: "taras",
            stage: { left: { char: "valeria", mood: L("Короткий кивок", "Crisp Nod"), emote: "📋" }, center: partnerSpotStage(partnerId, L), right: { char: "taras", mood: L("Вусата усмішка", "Mustached Grin"), emote: "🫡" } },
            text: L(
              "Чумак хитро підморгує мені з-за спини майорки, підкидаючи на долоні рум'яне яблуко: «Гуляйте на здоров'я, Петре Миколайовичу, сьогодні мороз лагідний!» — і обоє звертають до кооперативної крамниці під передзвін трамвайного дзвінка.",
              "Chumak winks warmly behind the Major's shoulder, tossing a rosy winter apple in his mitten: \"Enjoy the clear air, Petro Mykolaiovych—gentle frost today!\" Both turn down the boulevard walk as the streetcar bell chimes twice."
            )
          },
          buildPartnerCameoReply(partnerId, "червоного трамвая й зимового бульвару", "Streetcar Number Four and the snowy boulevard", st, L)
        ];
      }
      return [
        {
          speaker: "klava",
          stage: { left: { char: "klava", mood: L("Святкові згортки", "Market Parcels"), emote: "🛍️" }, center: partnerSpotStage(partnerId, L), right: { char: "nino", mood: L("Мандариновий дух!", "Citrus Bouquet!"), emote: "🍊" } },
          text: L(
            `На бульварній зупинці повз підніжку трамвая №4 жваво проходять Клава й Ніно з паперовими пакунками пряників і сушених фруктів із міськкоопу. «Ого, кого ми бачимо! — усміхається Клава. — Професор Болбочан і ${voc.uk} прикрашають головний проспект Зарічного!»`,
            `At the boulevard stop beside Streetcar No. 4 bustle Klava and Nino laden with brown-paper parcels of spiced gingerbread and dried fruit from the town co-op. "Well, look who owns the avenue!" Klava beams. "Professor Bolbochan and ${voc.en} adding pure class to Zarechny Boulevard!"`
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "klava", mood: L("Веселий помах", "Jaunty Wave"), emote: "✨" }, center: partnerSpotStage(partnerId, L), right: { char: "nino", mood: L("Сонячне вітання", "Sunny Greeting"), emote: "🧣" } },
          text: L(
            "Ніно кутає ніс у бордову хустку й весело гукає крізь морозну пару: «Гарної вам дороги, друзі, не проґавте вечірні вогні на повороті!» — перш ніж вони з Клавою пірнають у бічну липову алею.",
            "Tucking her chin into her burgundy shawl, Nino calls brightly through frosty breath: \"Smooth rails to you both—don't miss the lantern reflections round the depot bend!\" before hurrying with Klava down the side arcade."
          )
        },
        buildPartnerCameoReply(partnerId, "нашого недільного маршруту Зарічним", "our Sunday ride along Zarechny Boulevard", st, L)
      ];
    },

    park: (partnerId, st, L) => {
      const voc = PARTNER_VOC[partnerId];
      const alt = partnerId === "marta" || partnerId === "gena";
      if (!alt) {
        return [
          {
            speaker: "marta",
            stage: { left: { char: "marta", mood: L("Кутовий момент на льоду!", "Angular Momentum Spin!"), emote: "⛸️" }, center: partnerSpotStage(partnerId, L), right: { char: "gena", mood: L("Сніжний гальмівний шлях", "Snowbank Braking"), emote: "❄️" } },
            text: L(
              `Повз ліхтарі замкового ставка на шаленій швидкості пролітають на ковзанах Марта й Гена, причому Гена гальмує просто в пухкий замет! Струшуючи сніг із рукавів, Марта гукає: «Гер Болбочан, ${voc.uk}! П'ятаков щойно довів закон збереження імпульсу власним коміром!»`,
              `Past the pine-hung lanterns of the frozen millpond rocket Marta and Gena on steel skates—Gena braking squarely into a powdered snowbank! Laughing as she dusts off her cuffs, Marta calls out: "Herr Bolbochan, ${voc.en}! Pyatakov just verified conservation of momentum with his own coat collar!"`
            )
          },
          {
            speaker: "gena",
            stage: { left: { char: "marta", mood: L("Тріумфальний віраж", "Victory Glide"), emote: "⚡" }, center: partnerSpotStage(partnerId, L), right: { char: "gena", mood: L("Крига була нерівна!", "Blaming Ice Friction!"), emote: "😳" } },
            text: L(
              "Червоний від морозу й азарту Гена миттєво схоплюється на леза: «То просто тріщина на віражі, Петре Миколайовичу! Гарного вам льоду!» — і стрімко мчить навздогін за регочучою Мартою до дальнього берега.",
              "Rosy-eared from frost and pride, Gena scrambles smoothly back onto his blades: \"Merely an anisotropic ridge on the turn, Petro Mykolaiovych! Smooth ice to you both!\"—and sprints off chasing cackling Marta toward the far pines."
            )
          },
          buildPartnerCameoReply(partnerId, "мерехтливих ліхтарів над зимовою ковзанкою", "the lantern-lit millpond ice", st, L)
        ];
      }
      return [
        {
          speaker: "darya",
          stage: { left: { char: "darya", mood: L("Тренерка на ковзанах", "Fearless Skate Coach"), emote: "⛸️" }, center: partnerSpotStage(partnerId, L), right: { char: "rajesh", mood: L("Калькуттський дебют!", "Calcutta Ice Debut!"), emote: "☀️" } },
          text: L(
            `Уздовж соснового бортика ковзанки неквапно котяться Дар'я та високий доктор Раджеш у своєму яскравому шарфі — Даша страхує його за лікоть під час першого в житті виходу на лід! «Здрастуйте, професоре й ${voc.uk}! — гордо гукає вона. — Наш фізик із Бенгалії вже тримає рівновагу краще за пів взводу!»`,
            `Gliding carefully along the pine-board rim come Darya and six-foot-three Dr. Rajesh in his bright paisley scarf—Darya coaching his very first outing on steel skates! "Afternoon, Professor and ${voc.en}!" she calls proudly. "Our Calcutta theorist already holds an edge steadier than half my platoon!"`
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "darya", mood: L("Надійне плече", "Steady Grip"), emote: "💪" }, center: partnerSpotStage(partnerId, L), right: { char: "rajesh", mood: L("Захват від криги", "Joyful Wonder"), emote: "✨" } },
          text: L(
            "Раджеш сяє сліпучою усмішкою, ввічливо схиляючи голову без втрати рівноваги: «Ходити по замерзлій річці — це чисте диво фізики твердого тіла, Петре! Нехай ваш вечір під соснами буде теплим!» — і вони плавно звертають на велике коло.",
            "Rajesh beams luminously, managing a graceful nod without losing balance: \"Walking atop solid water is pure condensed-matter magic, Petro! May the lanterns keep you both warm!\"—as Darya steers them smoothly around the wide outer loop."
          )
        },
        buildPartnerCameoReply(partnerId, "тихого зимового ставка під соснами", "our quiet winter pond beneath the pines", st, L)
      ];
    },

    banya: (partnerId, st, L) => {
      const voc = PARTNER_VOC[partnerId];
      const alt = partnerId === "rajesh" || partnerId === "taras";
      if (!alt) {
        return [
          {
            speaker: "taras",
            stage: { left: { char: "taras", mood: L("Березовий віник!", "Birch Venik Pride!"), emote: "🌿" }, center: partnerSpotStage(partnerId, L), right: { char: "rajesh", mood: L("Посвячений у квас!", "Kvass Initiate!"), emote: "🍺" } },
            text: L(
              `Крізь прочинене віконце видачі квасу з зовнішнього ґанку лазні долинає бадьорий бас старшини Чумака, який повертається з ранньої зміни разом із доктором Раджешем у повстяній шапці: «Легкої пари за стіною, Петре Миколайовичу і ${voc.uk}! Я залишив у банщика свіжий хлібний квас для вашого передбанника!»`,
              `Through the frosted kvass-service hatch opening onto the outer cedar porch booms Starshina Chumak's cheerful bass alongside Dr. Rajesh sporting a felt banya hat: "Light steam in there, Petro Mykolaiovych and ${voc.en}! I left two chilled mugs of bread kvass with the attendant for your lounge!"`
            )
          },
          {
            speaker: "rajesh",
            stage: { left: { char: "taras", mood: L("Вусатий привіт", "Hearty Wave"), emote: "🫡" }, center: partnerSpotStage(partnerId, L), right: { char: "rajesh", mood: L("Блаженне тепло", "Blissful Glow"), emote: "☀️" } },
            text: L(
              "Раджеш радісно махає з морозного ґанку зеленим віником: «Уральська кедрова пара лікує душу не гірше за мусон у Бенгалії, Петре! Відпочивайте спокійно!» — і дерев'яне віконце видачі м'яко причиняється зовні.",
              "From the snowy boardwalk outside, Rajesh waves a fragrant birch whisk happily: \"Ural cedar steam restores the spirit almost like a Bengal monsoon, Petro! Rest in peace and warmth!\"—before the timber service shutter latches gently from without."
            )
          },
          buildPartnerCameoReply(partnerId, "кедрового тепла й трав'яної пари", "this warm cedar quiet and herbal steam", st, L)
        ];
      }
      return [
        {
          speaker: "klava",
          stage: { left: { char: "klava", mood: L("Липовий мед!", "Linden Honey Drop!"), emote: "🍯" }, center: partnerSpotStage(partnerId, L), right: { char: "nino", mood: L("Трав'яний збір", "Herbal Bundle"), emote: "🌿" } },
          text: L(
            `Біля зовнішнього віконця видачі білизни на ґанку лазні чути веселі голоси Клави й Ніно, які передають черговій банщиці пучки сухої м'яти та слоїк липового меду. «Передайте в сусідній передбанник професору Болбочану і ${voc.uk} до самовара!» — дзвінко гукає Клава з морозного двору.`,
            `Outside the cedar anteroom's linen-service hatch sound the cheerful voices of Klava and Nino handing the bathhouse matron bundles of dried mint and a jar of linden honey. "Pass a spoonful in for Professor Bolbochan and ${voc.en}'s samovar!" Klava calls merrily from the snowy porch.`
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "klava", mood: L("Дружній стук", "Friendly Tap"), emote: "✨" }, center: partnerSpotStage(partnerId, L), right: { char: "nino", mood: L("Тепле побажання", "Warm Blessing"), emote: "🍵" } },
          text: L(
            "Ніно весело гукає з ґанку: «Пийте з гарячим липовим цвітом, друзі, щоб жодна хуртовина не взяла!» — і їхні кроки риплять по сніговій доріжці назад до містечка.",
            "Nino chimes in brightly from the porch rail: \"Brew it strong with linden blossom, my friends, so no winter gale can touch you!\"—and their boots crunch merrily back down the snowy footpath."
          )
        },
        buildPartnerCameoReply(partnerId, "затишного передбанника з липовим чаєм", "our cozy cedar lounge and linden tea", st, L)
      ];
    },

    river: (partnerId, st, L) => {
      const voc = PARTNER_VOC[partnerId];
      const alt = partnerId === "darya" || partnerId === "klava";
      if (!alt) {
        return [
          {
            speaker: "darya",
            stage: { left: { char: "darya", mood: L("Смугастий м'яч", "Beach Volleyball"), emote: "🏐" }, center: partnerSpotStage(partnerId, L), right: { char: "klava", mood: L("Кошик суниць", "Wild-Berry Basket"), emote: "🍓" } },
            text: L(
              `Сонячною гальковою косою річки Чусової проходять Дар'я зі смугастим м'ячем під пахвою та Клава з плетеним кошиком лісових суниць. «З недільним сонцем вас, професоре Болбочан і ${voc.uk}! — гукає Даша. — Вода біля скелі сьогодні чиста, мов сльоза!»`,
              `Along the sunlit pebble spit of the Chusovaya stroll Darya tucking a striped beach ball under one arm and Klava swinging a wicker basket of wild strawberries. "Happy Sunday sunshine, Professor Bolbochan and ${voc.en}!" Darya hails us. "Water round the cliff bend is crystal clear today!"`
            )
          },
          {
            speaker: "klava",
            stage: { left: { char: "darya", mood: L("Бадьорий помах", "Sporty Wave"), emote: "☀️" }, center: partnerSpotStage(partnerId, L), right: { char: "klava", mood: L("Літній прищур", "Summer Wink"), emote: "✨" } },
            text: L(
              "Клава залишає на пласкому теплому валуні жменю стиглих суниць на широкому лопуховому листку: «Пригощайтеся вітамінами, голуби, а ми пішли нижче за течією!»",
              "Klava sets a handful of fragrant crimson berries atop a broad burdock leaf on a sun-warmed boulder: \"Help yourselves to forest vitamins, lovebirds—we're headed downstream to the sandy cove!\""
            )
          },
          buildPartnerCameoReply(partnerId, "сонячного плеса гірської річки", "the sunlit mountain river ripples", st, L)
        ];
      }
      return [
        {
          speaker: "sofiya",
          stage: { left: { char: "sofiya", mood: L("Річкова м'ята", "Wild River Mint"), emote: "🌿" }, center: partnerSpotStage(partnerId, L), right: { char: "nino", mood: L("Літній вітерець", "Summer Breeze"), emote: "☀️" } },
          text: L(
            `Береговою стежкою вздовж верболозу неквапно йдуть Софія в легкому солом'яному капелюшку та Ніно з пучком духмяної дикої м'яти. «Чудовий літній день, Петре і ${voc.uk}! — лагідно всміхається Софія. — Нарешті над Чусовою пахне травами, а не лабораторією»`,
            `Down the willow-shaded bank stroll Sofiya under a light straw sunhat and Nino carrying freshly gathered wild river mint. "Glorious summer air, Petro and ${voc.en}!" Sofiya smiles serenely. "At last the Chusovaya smells of meadow herbs instead of acid benches."`
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "sofiya", mood: L("Привітний кивок", "Serene Nod"), emote: "🌸" }, center: partnerSpotStage(partnerId, L), right: { char: "nino", mood: L("Гірська форель чекає!", "Trout Picnic Ahead!"), emote: "🐟" } },
          text: L(
            "Ніно весело махає зеленим пучком: «Ми з дівчатами біля дальнього броду запікаємо форель на вугіллі — насолоджуйтеся тишею в затоці!» — і вони звертають за кущі шелюги.",
            "Nino waves her fragrant mint sprig brightly: \"We're grilling mountain trout over driftwood coals down by the far ford—enjoy this quiet cove in peace!\" before both vanish beyond the sunlit willows."
          )
        },
        buildPartnerCameoReply(partnerId, "бірюзової прохолоди літнього берега", "our quiet turquoise river bend", st, L)
      ];
    },

    dancefloor: (partnerId, st, L) => {
      const voc = PARTNER_VOC[partnerId];
      const alt = partnerId === "klava" || partnerId === "rajesh";
      if (!alt) {
        return [
          {
            speaker: "klava",
            stage: { left: { char: "klava", mood: L("Одеський фокстрот!", "Odessa Foxtrot!"), emote: "💃" }, center: partnerSpotStage(partnerId, L), right: { char: "rajesh", mood: L("Елегантний крок", "Graceful Step"), emote: "🎶" } },
            text: L(
              `Під гірляндами теплих ліхтарів танцмайданчика повз нас у легкому повороті фокстроту пропливають Клава та елегантний доктор Раджеш. «Оце так пара під липами! — стишено усміхається Клава на віражі. — Добрий вечір, Петре Миколайовичу і ${voc.uk}!»`,
              `Beneath the swaying lantern strings of the park pavilion glide Klava and long-striding Dr. Rajesh executing a crisp Odessa foxtrot turn. "Now look who owns the linden corner!" Klava smiles softly mid-pivot. "Lovely evening, Petro Mykolaiovych and ${voc.en}!"`
            )
          },
          {
            speaker: "rajesh",
            stage: { left: { char: "klava", mood: L("Плавний поворот", "Smooth Spin"), emote: "✨" }, center: partnerSpotStage(partnerId, L), right: { char: "rajesh", mood: L("Музичний уклін", "Musical Nod"), emote: "☀️" } },
            text: L(
              "Раджеш чемно схиляє голову в такт патефону: «Під квітучими липами навіть старий репродуктор звучить мов симфонія, Петре!» — і вони легко відпливають у інший кінець павільйону.",
              "Rajesh inclines his head smoothly in three-quarter time: \"Beneath blooming lindens even a scratchy horn sounds straight out of Vienna, Petro!\"—before guiding Klava gracefully toward the opposite balustrade."
            )
          },
          buildPartnerCameoReply(partnerId, "липових сутінків і музики над парком", "the linden-scented music and lantern glow", st, L)
        ];
      }
      return [
        {
          speaker: "darya",
          stage: { left: { char: "darya", mood: L("Стройовий рахунок вальсу", "Drill-Count Waltz"), emote: "🎶" }, center: partnerSpotStage(partnerId, L), right: { char: "gena", mood: L("Береже чужі черевики!", "Watching His Feet!"), emote: "😳" } },
          text: L(
            `Біля східної балюстради Дар'я терпляче рахує «раз-два-три», навчаючи зосередженого Гену вальсового квадрата так, щоб він не наступав на носки! Побачивши нас, Даша радісно киває: «Добрий вечір, професоре Болбочан і ${voc.uk}! Аспірант уже майже тримає стрій!»`,
            `Over by the east rail, Darya counts "one-two-three" like parade cadence while coaching intensely focused Gena through a box waltz! Spotting us, Darya grins: "Evening, Professor Bolbochan and ${voc.en}! Your aspirant here has nearly stopped stepping on boots!"`
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "darya", mood: L("Добродушний сміх", "Good-Natured Laugh"), emote: "✨" }, center: partnerSpotStage(partnerId, L), right: { char: "gena", mood: L("Чесний пірует", "Earnest Turn"), emote: "💫" } },
          text: L(
            "Гена спалахує, але старанно завершує поворот: «У обертальній кінематиці головне — практика, Петре Миколайовичу! Не заважаємо!» — і вони відходять ближче до естради.",
            "Flushing crimson, Gena completes the turn cleanly anyway: \"Rotational kinematics simply demands empirical practice, Petro Mykolaiovych! Carry on!\"—as Darya steers them cheerily toward the bandstand."
          )
        },
        buildPartnerCameoReply(partnerId, "вечірнього танцю під теплими гірляндами", "our evening dance beneath the swaying bulbs", st, L)
      ];
    },

    photo_atelier: (partnerId, st, L) => {
      const voc = PARTNER_VOC[partnerId];
      const alt = partnerId === "marta";
      if (!alt) {
        return [
          {
            speaker: "marta",
            stage: { left: { char: "marta", mood: L("Полювання на фотопластинки", "Silver-Bromide Hunt"), emote: "📷" }, center: partnerSpotStage(partnerId, L), right: { char: "bubnov", mood: L("Портрет для сестри", "Portrait for Nadya"), emote: "🖼️" } },
            text: L(
              `У передпокої фотоательє біля вітрини зі старовинними портретами Марта випрошує у майстра скляні бромисто-срібні пластинки для камери Вільсона, а Семен Бубнов дбайливо загортає картку для сестри Наді. «О, гер Болбочан і ${voc.uk}! — вигукує Марта. — Обов'язково станьте під цей цейсівський об'єктив!»`,
              `In the velvet vestibule of the photo atelier, Marta bargains with the old master for silver-bromide glass plates while Semyon Bubnov carefully wraps a small portrait print for his sister Nadya. "Aha, Herr Bolbochan and ${voc.en}!" Marta brightens. "You simply must sit before that antique Zeiss brass lens!"`
            )
          },
          {
            speaker: "bubnov",
            stage: { left: { char: "marta", mood: L("Схвальний жест", "Approving Thumbs-Up"), emote: "⚡" }, center: partnerSpotStage(partnerId, L), right: { char: "bubnov", mood: L("Святковий уклін", "Sunday Bow"), emote: "✨" } },
            text: L(
              "Семен ховає конверт у внутрішню кишеню піджака й привітно піднімає капелюха: «Світло сьогодні м'яке, Петре Миколайовичу, знімок вийде на віки! Гарної неділі!» — і дзвіночок над вхідними дверима проводжає їх на вулицю.",
              "Tucking his envelope safely inside his waistcoat, Semyon tips his hat warmly: \"Daylight's soft as velvet today, Petro Mykolaiovych—your plate will last a hundred years! Happy Sunday!\" The brass door-bell chimes behind them as they step out."
            )
          },
          buildPartnerCameoReply(partnerId, "старовинного ательє та срібного спалаху", "this quiet vintage parlor and silver plate", st, L)
        ];
      }
      return [
        {
          speaker: "sofiya",
          stage: { left: { char: "sofiya", mood: L("Старі сепійні листівки", "Sepia Postcards"), emote: "🖼️" }, center: partnerSpotStage(partnerId, L), right: { char: "ostap", mood: L("Спогад про Дніпро", "Pre-War Memory"), emote: "📷" } },
          text: L(
            `Біля дубової стійки передпокою ательє затримуються Софія та професор Остап, розглядаючи у вітрині старі сепійні краєвиди пароплавів тисяча дев'ятсот десятого року. «Яка приємна зустріч, Петре і ${voc.uk}!» — тепло всміхається Софія, поправляючи окуляри.`,
            `Beside the oak reception counter of the photo atelier linger Sofiya and Professor Ostap admiring 1910 sepia prints of river steamers inside the glass case. "What a lovely surprise, Petro and ${voc.en}!" Sofiya smiles warmly behind her spectacles.`
          )
        },
        {
          speaker: "ostap",
          stage: { left: { char: "sofiya", mood: L("Лагідний помах", "Gentle Wave"), emote: "✨" }, center: partnerSpotStage(partnerId, L), right: { char: "ostap", mood: L("Поетичне побажання", "Poet's Blessing"), emote: "🕯️" } },
          text: L(
            "Остап шанобливо вклоняється нам біля оксамитової портьєри: «Зберігайте світлі хвилини на сріблі, друзі, бо тільки вони й варті пам'яті» — і вони тихо виходять на залитий сонцем тротуар.",
            "Ostap bows courteously beside the velvet drape: \"Fix bright hours onto silver while you can, my friends—nothing else outlives the winter,\" before stepping quietly out onto the sunlit pavement with Sofiya."
          )
        },
        buildPartnerCameoReply(partnerId, "тиші фотографічного павільйону", "the hushed light of the portrait studio", st, L)
      ];
    },

    chess_park: (partnerId, st, L) => {
      const voc = PARTNER_VOC[partnerId];
      const alt = partnerId === "gena";
      if (!alt) {
        return [
          {
            speaker: "lev",
            stage: { left: { char: "lev", mood: L("Тихий мат конем", "Quiet Knight Checkmate"), emote: "♟️" }, center: partnerSpotStage(partnerId, L), right: { char: "gena", mood: L("Гамбіт зірвався!", "Gambit Refuted!"), emote: "😳" } },
            text: L(
              `За крайнім столиком шахової альтанки професор Бергер неквапно оголошує мат гарячковому ферзевому гамбіту Гени. Помітивши нас над шахівницею, Лев Соломонович привітно піднімає термос: «Вітаю, Петре і ${voc.uk}! Бачу, у вашій партії позиційна гармонія значно тонша за Генину кавалерію!»`,
              `At the far corner table of the chess gazebo, Professor Berger calmly delivers a quiet knight checkmate against Gena's headlong Queen's Gambit. Spotting us across the carved boards, Lev Solomonovych lifts his thermos: "Greetings, Petro and ${voc.en}! I see your positional harmony runs far subtler than Gena's cavalry charge!"`
            )
          },
          {
            speaker: "gena",
            stage: { left: { char: "lev", mood: L("Батьківський усміх", "Fatherly Twinkle"), emote: "✨" }, center: partnerSpotStage(partnerId, L), right: { char: "gena", mood: L("Складає фігури", "Packing the Pieces"), emote: "📦" } },
            text: L(
              "Гена бурмоче про нерівну дошку, ховаючи дерев'яні фігури в коробку: «Наступної неділі відіграюся, Леве Соломоновичу! Гарної вам партії, Петре Миколайовичу!» — і вони вирушають парковою доріжкою до виходу.",
              "Muttering fondly about a warped wooden square as he packs the boxwood pieces, Gena grins across to us: \"Rematch next Sunday, Lev Solomonovych! Best of luck on your diagonals, Petro Mykolaiovych!\"—before strolling off down the park walk."
            )
          },
          buildPartnerCameoReply(partnerId, "різьбленої альтанки й тиші над шахівницею", "our quiet gazebo board and cedar breeze", st, L)
        ];
      }
      return [
        {
          speaker: "ostap",
          stage: { left: { char: "ostap", mood: L("Козацький ендшпіль", "Kharkiv Café Endgame"), emote: "♟️" }, center: partnerSpotStage(partnerId, L), right: { char: "rajesh", mood: L("Давня чатуранґа", "Ancient Chaturanga"), emote: "☀️" } },
          text: L(
            `Біля східних перил шахової альтанки завершують витончений кінний ендшпіль професор Остап і доктор Раджеш. Складаючи кишенькову дошку, Остап тепло вклоняється нам: «Доброго дня, Петре і ${voc.uk}! Стародавня індійська чатуранґа сьогодні уклала почесний мир із харківською школою!»`,
            `Over by the east rail of the chess gazebo, Professor Ostap and Dr. Rajesh conclude a courtly two-knight endgame. Folding their travel board, Ostap bows warmly: "Good afternoon, Petro and ${voc.en}! Ancient Indian chaturanga just signed an honorable draw with Kharkiv café chess!"`
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "ostap", mood: L("Дружня шана", "Warm Regard"), emote: "✨" }, center: partnerSpotStage(partnerId, L), right: { char: "rajesh", mood: L("Сонячне побажання", "Sunlit Salutation"), emote: "🙏" } },
          text: L(
            "Раджеш усміхається нам із порога альтанки: «Нехай кожен ваш хід веде до злагоди, друзі — ми не порушуватимемо тиші над дошкою!» — і двоє мислителів неквапно йдуть уздовж сосен.",
            "Rajesh beams from the gazebo step: \"May every move upon your board lead straight to harmony, my friends—we leave the pavilion hush wholly to you!\" before the two scholars amble peacefully down the pine path."
          )
        },
        buildPartnerCameoReply(partnerId, "нашої спокійної партії в парковій альтанці", "our unhurried game inside the quiet gazebo", st, L)
      ];
    },

    shooting_gallery: (partnerId, st, L) => {
      const voc = PARTNER_VOC[partnerId];
      const alt = partnerId === "valeria" || partnerId === "darya";
      if (!alt) {
        return [
          {
            speaker: "valeria",
            stage: { left: { char: "valeria", mood: L("Влучний постріл!", "Dead-Center Mark!"), emote: "🎯" }, center: partnerSpotStage(partnerId, L), right: { char: "darya", mood: L("Спортивний азарт", "Rival Sharpshooter"), emote: "🥤" } },
            text: L(
              `Біля сусідньої стійки тиру лунають два сухі клацання: майор Воронова та сержант Громова завершують позаслужбове змагання влучності нічиєю десять із десяти! Підійшовши до візка з газованою водою, Валерія киває нам: «Болбочан, ${voc.uk} — відрадно бачити культурне дозвілля співробітників!»`,
              `Two sharp cracks ring out from the far rifle counter as Major Voronova and Sergeant Gromova finish an off-duty marksmanship duel tied ten-for-ten! Stepping past the chrome soda cart, Valeria nods briskly: "Bolbochan, ${voc.en}—gratifying to observe wholesome municipal recreation!"`
            )
          },
          {
            speaker: "darya",
            stage: { left: { char: "valeria", mood: L("Склянка з сиропом", "Cherry Soda Poise"), emote: "🍒" }, center: partnerSpotStage(partnerId, L), right: { char: "darya", mood: L("Бадьорий підморг", "Cheerful Wink"), emote: "✨" } },
            text: L(
              "Даша залпом випиває склянку газованої води з подвійним вишневим сиропом і весело махає нам: «Вишневий сироп сьогодні першокласний, професоре! Відпочивайте, ми вже на вихід!»",
              "Darya drains a faceted glass of sparkling cherry soda in one heroic pull and grins across to us: \"Double cherry syrup hits top marks today, Professor! Enjoy the fairground—we're headed back down the square!\""
            )
          },
          buildPartnerCameoReply(partnerId, "іскристої вишневої газованки біля тиру", "sparkling cherry gazirovka and fairground laughter", st, L)
        ];
      }
      return [
        {
          speaker: "marta",
          stage: { left: { char: "marta", mood: L("Балістика на серветці!", "Napkin Ballistics!"), emote: "📐" }, center: partnerSpotStage(partnerId, L), right: { char: "taras", mood: L("Три десятки поспіль", "Three Bullseyes"), emote: "🎯" } },
          text: L(
            `Біля прилавка тиру Марта гарячково розраховує параболу пружинної гвинтівки на серветці, поки старшина Чумак спокійно збиває три бляшані мішені поспіль без жодних формул! «Гер Болбочан, ${voc.uk}! — гукає Марта. — Пружина на третій рушниці дає відхилення пів градуса вправо!»`,
            `Down at the end stall Marta furiously scribbles air-rifle parabola corrections on a napkin while Starshina Chumak calmly flattens three tin ducks running by naked eye! "Herr Bolbochan, ${voc.en}!" Marta calls out. "Rifle Three's spring drifts half a degree right—compensate accordingly!"`
          )
        },
        {
          speaker: "taras",
          stage: { left: { char: "marta", mood: L("Ковток шипучки", "Fizzy Sip"), emote: "🥤" }, center: partnerSpotStage(partnerId, L), right: { char: "taras", mood: L("Полтавська усмішка", "Poltava Chuckle"), emote: "🫡" } },
          text: L(
            "Чумак добродушно сміється у вуса, забираючи виграний паперовий прапорець: «Не слухайте цих рівнянь, Петре Миколайовичу, пийте холодний сироп і тіштеся неділею!» — і веде невгамовну пражанку на площу.",
            "Chumak chuckles beneath his mustache, pocketing a paper prize pennant: \"Pay zero heed to her equations on a Sunday, Petro Mykolaiovych—enjoy the cold cherry fizz!\" before steering our unstoppable Prague experimentalist out toward the square."
          )
        },
        buildPartnerCameoReply(partnerId, "веселого ярмаркового гамору й солодких бульбашок", "sweet cherry bubbles and carefree fairground charm", st, L)
      ];
    },

    kalyna_sunset: (partnerId, st, L) => {
      const voc = PARTNER_VOC[partnerId];
      const alt = partnerId === "sofiya";
      if (!alt) {
        return [
          {
            speaker: "sofiya",
            stage: { left: { char: "sofiya", mood: L("Малюнок калинового цвіту", "Botanical Sketchbook"), emote: "🌸" }, center: partnerSpotStage(partnerId, L), right: { char: "ostap", mood: L("Вечірня задума", "Sunset Reverie"), emote: "🌅" } },
            text: L(
              `Верхньою стежкою понад очеретом на тлі багряного заходу сонця неквапно проходять Софія з альбомом гербарію та професор Остап. Побачивши нас під розлогим білим кущем калини біля води, Софія стишено махає рукою зверху: «Доброго вечора, Петре і ${voc.uk}... Який дивовижний цвіт над озером!»`,
              `Along the high reed path silhouetted against the amber sunset stroll Sofiya holding a botanical sketchbook and Professor Ostap. Spotting us beneath the snowy overhanging kalyna blossoms by the water's edge, Sofiya waves softly from the ridge: "Peaceful evening, Petro and ${voc.en}... How miraculously white the kalyna blooms tonight!"`
            )
          },
          {
            speaker: "ostap",
            stage: { left: { char: "sofiya", mood: L("Лагідна тиша", "Tender Stillness"), emote: "🌿" }, center: partnerSpotStage(partnerId, L), right: { char: "ostap", mood: L("Благословення вечора", "Twilight Blessing"), emote: "🕯️" } },
            text: L(
              "Остап знімає шапку перед вечірнім плесом і тихо гукає зі схилу: «Ми вже повертаємо до монастирської брами, друзі — нехай вам цей берег сьогодні дихає рідним домом!»",
              "Ostap lifts his cap toward the golden water and calls gently from the upper trail: \"We're turning back toward the monastery gate already, friends—may this quiet shore breathe like home for you tonight!\""
            )
          },
          buildPartnerCameoReply(partnerId, "білого калинового цвіту над золотим озером", "snowy kalyna blossoms overhanging the sunset water", st, L)
        ];
      }
      return [
        {
          speaker: "lev",
          stage: { left: { char: "lev", mood: L("Весняна прогулянка", "Spring Promenade"), emote: "🌅" }, center: partnerSpotStage(partnerId, L), right: { char: "nino", mood: L("Термос із квітковим чаєм", "Blossom-Tea Thermos"), emote: "🌸" } },
          text: L(
            `Верхньою сосновою стежкою над озером повільно йдуть професор Бергер, спираючись на тростину, та Ніно з маленьким термосом трав'яного чаю. Помітивши нас унизу біля куща квітучої калини, Ніно тепло махає з пагорба: «Мирного заходу сонця вам, батоно Петре і ${voc.uk}!»`,
            `High along the pine-needle ridge trail above the lake walk Professor Berger leaning lightly on his cane and Nino carrying a small blossom-tea thermos. Spotting us down by the water under the flowering kalyna bough, Nino waves fondly from the slope: "A golden sunset to you both, Batono Petro and ${voc.en}!"`
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "lev", mood: L("Делікатний уклін", "Gentle Tip of Hat"), emote: "✨" }, center: partnerSpotStage(partnerId, L), right: { char: "nino", mood: L("Береже тишу", "Guarding the Hush"), emote: "🕯️" } },
          text: L(
            "Лев Соломонович шанобливо схиляє голову здалеку, а Ніно прикладає палець до вуст із лагідною усмішкою, показуючи, що вони вже звертають за пагорб і залишають вечірній берег лише нам двом.",
            "Lev Solomonovych inclines his head from afar while Nino touches a smiling finger to her lips, gesturing warmly that they are already turning over the crest—leaving the twilight shore wholly to the two of us."
          )
        },
        buildPartnerCameoReply(partnerId, "весняного заходу сонця під квітучою калиною", "this golden spring sunset beneath the kalyna boughs", st, L)
      ];
    }
  };

  function buildVenueCameoBeats(partnerId, venueKey, st, L) {
    const fn = VENUE_CAMEOS[venueKey];
    if (typeof fn !== "function") return [];
    return fn(partnerId, st, L);
  }

  const DATE_PARTNERS = ["valeria", "sofiya", "darya", "marta", "klava", "nino", "gena", "rajesh"];
  const DATE_VENUES = [
    "cafe",
    "cinema",
    "town",
    "park",
    "banya",
    "river",
    "dancefloor",
    "photo_atelier",
    "chess_park",
    "shooting_gallery",
    "kalyna_sunset"
  ];

  for (const partnerId of DATE_PARTNERS) {
    for (const venueKey of DATE_VENUES) {
      window.weaveScene("date_" + partnerId + "_" + venueKey, (base, st, L) =>
        window.spliceBeatsBeforeEnd(base, buildVenueCameoBeats(partnerId, venueKey, st, L), 2)
      );
    }
  }
})();
