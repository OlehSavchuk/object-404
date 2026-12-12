// =============================================================================
// OBJECT-404: My Nuclear Bimba: Winter of Warm Hearts
// ln_interconnected_quests.js — Lossless Bilingual Ensemble Weaving
// All 14 Saturday Quests (quest_potatoes .. quest_tram) + Banya Mashups 1 & 2
// Expanding Nino, Dr. Rajesh, Prof. Lev Berger, Gena, Bubnov & Comrade Schrödinger
// =============================================================================
(function () {
  "use strict";

  if (typeof window.weaveScene !== "function" || typeof window.spliceBeatsBeforeEnd !== "function") {
    return;
  }

  // ===========================================================================
  // 1. QUEST_POTATOES: Gena's Centrifugal Crate-Spinner & Nino's Kakhetian Crisps
  // ===========================================================================
  window.weaveScene("quest_potatoes", (base, st, L) => {
    const extra = [
      {
        speaker: "gena",
        stage: {
          left: { char: "darya", mood: L("Примружений скепсис", "Squinting Skepticism"), emote: "🔪" },
          center: { char: "gena", mood: L("Тріумфальний винахідник!", "Triumphant Inventor!"), emote: "⚙️" },
          right: { char: "nino", mood: L("Розпалює чавунну пательню", "Heating Cast-Iron Skillet"), emote: "🌿" }
        },
        text: L(
          "«Відставити ручну працю кам'яного віку, товариші!» — у куток пекарні з гуркотом вкочується двадцятитрирічний русявий аспірант Гена П'ятаков, штовхаючи поперед себе химерну споруду з перевернутого капустяного ящика, списаного велосипедного колеса та ремінної передачі від швацької машинки. Скинувши русявого чуба з чистого, без жодних окулярів чола, він гордо плескає долонею по дошках: «Поки ви рахували багатогранники, я сконструював *Відцентровий барабан-картоплемет першої моделі*! Зараз тертя саме зніме шкірку зі ста бульб за дванадцять секунд!»",
          "\"Stand back from Stone Age manual labor, comrades!\" Twenty-three-year-old sandy-blonde Aspirant Gena Pyatakov rattles into the scullery corner, pushing a cobbled contraption built from an upturned cabbage crate, a salvaged bicycle wheel, and a leather sewing-machine belt. Tossing his unruly forelock off his bare, unspectacled brow, he slaps the planks proudly: \"While you debated polyhedrons, I engineered the *Centrifugal Crate-Spinner Mark One*! Rotational shear will strip a hundred tubers clean in twelve seconds flat!\""
        )
      },
      {
        speaker: "gena",
        stage: {
          left: { char: "darya", mood: L("Регоче до сліз!", "Howling With Laughter!"), emote: "😂" },
          center: { char: "gena", mood: L("Похований під лушпинням!", "Buried in Frozen Peels!"), emote: "🥔" },
          right: { char: "nino", mood: L("Ловить чисті стрічки!", "Catching Clean Ribbons!"), emote: "✨" }
        },
        text: L(
          "Гена щосили тисне на педаль — колесо виє, мерзлі уральські бульби входять у дикий резонанс об терткові планки, ящик підстрибує і — *ХРЯСЬ-ШУРХ!* — вистрілює в повітря фонтаном крижаних стрічок, ховаючи самого винахідника по самісінькі брови під кучугурою картопляного лушпиння! «Кхе-тьху! — червоніючи мов буряк, відпльовується з-під гірки Гена. — Це не похибка розрахунку! Просто вектор кутової швидкості натрапив на анізотропний крижаний сучок!»",
          "Gena stomps the pedal at full torque—the wheel shrieks, rock-hard Ural tubers hit wild resonance against the grater slats, the crate bucks sideways, and—*CRACK-WHOOSH!*—erupts in a blizzard of shaved rinds that buries its inventor up to his sandy-blonde eyebrows in frozen potato peels! \"Pff—ack!\" Gena sputters scarlet-faced from beneath the mound. \"My equations were flawless! The angular-velocity vector simply hit an anisotropic frost knot!\""
        )
      },
      {
        speaker: "nino",
        stage: {
          left: { char: "darya", mood: L("Принюхується з повагою", "Sniffing Appreciatively"), emote: "😋" },
          center: { char: "gena", mood: L("Струшує шкірки з чуба", "Brushing Peels From Forelock"), emote: "😳" },
          right: { char: "nino", mood: L("Чаклунка кахетинських спецій!", "Kakhetian Spice Sorceress!"), emote: "🔥" }
        },
        text: L(
          "«Вайме, не бурчи, циркачу — ти ж нарізав ідеальної соломки!» — мініатюрна двадцятидворічна Ніно Кіпіані дзвінко сміється, підхоплює дві жмені найчистіших промитих картопляних стрічок на розжарену чавунну пательню просто над вуглинами піддувала й щедро посипає їх товченим у ступці кахетинським коріандром та грубою часниковою сіллю. За пів хвилини золотисті, хрусткі скибочки починають шкварчати так духмяно, що навіть крізь пару борщу пробивається теплий тбіліський аромат.",
          "\"Vaime, stop sulking, acrobat—you sliced ideal ribbons!\" Pint-sized twenty-two-year-old Nino Kipiani laughs brightly, scoops two handfuls of the cleanest washed peelings onto a cast-iron skillet right over the glowing stove embers, and tosses them with mortar-crushed Kakhetian coriander seed and coarse garlic salt. Within thirty seconds, crispy golden curls sizzle with a savory Tbilisi hearth perfume that cuts right through the scullery steam."
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "darya", mood: L("Хрумтить золотою скибкою", "Crunching Golden Crisp"), emote: "💪" },
          center: { char: "nino", mood: L("Гордо частує бригаду", "Proudly Feeding the Crew"), emote: "✨" },
          right: { char: "sofiya", mood: L("Стежить за термометром", "Watching Thermometer"), emote: "🥣" }
        },
        text: L(
          "«Безвідходна термодинаміка за кахетинським методом, — схвально киваю я, хрумнувши гарячою пряною стружкою з кінчика дерев'яної лопатки Ніно, поки Гена похапцем замітає решту свого „винаходу“ під лаву. — Смакує як у найкращому духані над Курою, Ніно. А тепер — усі на порятунок головного казана!»",
          "\"Zero-waste thermodynamics by the Kakhetian method,\" I nod approvingly, sampling a piping-hot spiced crisp off Nino's wooden spatula while Gena hastily sweeps the wreckage of his 'invention' under a bench. \"Worthy of the finest tavern above the Kura River, Nino. Now—all hands back to the main cauldron!\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ===========================================================================
  // 2. QUEST_VARENYKY: Prof. Berger & Dr. Rajesh Tiptoe In (Varenyky & Bengali Pithe)
  // ===========================================================================
  window.weaveScene("quest_varenyky", (base, st, L) => {
    const extra = [
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Нічний поціновувач вишень", "Midnight Cherry Connoisseur"), emote: "🕯️" },
          center: { char: "valeria", mood: L("Ошелешений розворот!", "Startled Spin!"), emote: "❗" },
          right: { char: "rajesh", mood: L("Сяюча посмішка з термосом", "Beaming Smile With Thermos"), emote: "☕" }
        },
        text: L(
          "Перш ніж Валерія встигає вихопити блокнот для рапорту, в темному коридорі за її спиною лунає делікатне покахикування: на поріг пекарні навшпиньки ступають шістдесятидворічний професор Лев Соломонович Берґер у теплому в'язаному жилеті та височенний доктор Раджеш Чаттерджі з латунним термосом під пахвою. «Прошу вибачення за нічну інтерференцію, Валеріє Михайлівно, — лагідно всміхається в сиву бороду Берґер. — Ми з колегою Раджешем звіряли тензорні поправки поверхом вище, аж раптом вентиляційною шахтою потягло таким божественним духом пряженого масла й вишні, що подальша фізика стала категорично неможливою».",
          "Before Valeria can draw her citation pad, a polite cough sounds from the dark corridor behind her: onto the bakehouse threshold tiptoe sixty-two-year-old Prof. Lev Solomonovych Berger in his knitted wool cardigan alongside six-foot-three Dr. Rajesh Chatterjee cradling a brass thermos. \"Forgive the nocturnal interference, Valeria Mikhailovna,\" Berger smiles gently into his grey beard. \"Colleague Rajesh and I were verifying tensor corrections upstairs when an aroma of browned butter and sour cherries drifted up the flue shaft and rendered further physics categorically impossible.\""
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "lev", mood: L("Теплий погляд на макітру", "Warm Gaze at Bowl"), emote: "🥟" },
          center: { char: "valeria", mood: L("Хапається за скроню", "Pressing Temple"), emote: "💢" },
          right: { char: "rajesh", mood: L("Тепла бенгальська ностальгія", "Warm Bengali Nostalgia"), emote: "✨" }
        },
        text: L(
          "Окуляри в круглій оправі на доброму обличчі Раджеша запотівають від солодкої пари, коли він схиляє високу постать під низьким кам'яним склепінням і зачудовано дивиться на пухкі півмісяці в мисці Софії: «О диво, друзі мої! Ці ваші українські вишневі *вареники* виглядають майже як зимові бенгальські *пітхе* — парові пиріжечки з рисового борошна з пальмовим цукром і кокосом, які моя матуся ліпила в Калькутті на свято врожаю Поуш-Санкранті! Виявляється, від Дніпра до Гангу люди лікують зимову тугу однаковісінько!»",
          "Round spectacles misting slightly in the sweet steam, Raj ducks his tall frame beneath the low stone arch and gazes in delight at Sofiya's glistening crescent bowl: \"Marvelous, my friends! Your Ukrainian sour-cherry *varenyky* look just like Bengali winter *pithe*—steamed dumplings of tender dough filled with dark date-palm jaggery and sweet fruit that my mother shaped in Calcutta every January for *Poush Sankranti*! From the Dnipro to the Ganges, humanity cures winter sorrow with the exact same geometry!\""
        )
      },
      {
        speaker: "valeria",
        stage: {
          left: { char: "lev", mood: L("Невинна академічна згода", "Innocent Academic Nod"), emote: "📚" },
          center: { char: "valeria", mood: L("Палає в чорному кітелі!", "Blushing in Charcoal Tunic!"), emote: "😳" },
          right: { char: "rajesh", mood: L("Наливає пряний чай", "Pouring Spiced Chai"), emote: "🫖" }
        },
        text: L(
          "«Т-та що ж це робиться на режимному об'єкті?! — Валерія шарпає темно-вугільний комір кітеля НКВС, поки дві її тугі сріблясто-золоті коси обурено гойдаються над погонами. — Друга година ночі, а вся теоретична верхівка шарашки зібралася коло печі обговорювати українсько-бенгальську кулінарію! Це місце злочину, професоре Берґер, а не міжнародний симпозіум кондитерів!»",
          "\"W-what in heaven's name is happening to garrison discipline?!\" Valeria tugs the collar of her dark charcoal-black NKVD uniform tunic while her silver-blonde twin braids swing indignantly across her shoulders. \"It is past one in the morning, and my entire senior theoretical division has materialised around a bread oven to hold a Ukrainian-Bengali pastry symposium! This is an unauthorized ration scene, Professor Berger, not a culinary congress!\""
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "ostap", mood: L("Ховає усмішку у вуса", "Hiding Smile in Mustache"), emote: "🕯️" },
          center: { char: "valeria", mood: L("Бореться зі спокусою аромату", "Fighting Delicious Aroma"), emote: "🍒" },
          right: { char: "sofiya", mood: L("Тримає гарячу миску", "Holding Steaming Bowl"), emote: "🥟" }
        },
        text: L(
          "«Саме тому ми з професором Левом негайно беремо під охорону зовнішні двері коридору, громадянко майор! — променисто шепоче Раджеш, залишаючи на краю столу два кухлики духмяного масала-чаю з кардамоном і заступаючи своєю високою постаттю оглядове віконце від випадкового вартового. — Слідчий експеримент потребує повної тиші, тож ніхто не потривожить ні вас, ні підлогу, яка так голодно рипить!»",
          "\"Which is precisely why Professor Lev and I shall stand silent perimeter watch just outside the corridor door, Citizen Major!\" Raj whispers beamishly, setting two steaming cups of cardamom masala chai on the table corner before screening the hallway Judas-window with his six-foot-three frame so no passing patrol spots us. \"Every rigorous forensic tasting demands unbroken quiet—nobody shall disturb you or that perilously hungry floorboard!\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ===========================================================================
  // 3. QUEST_CUTLERY: Bubnov's Abacus Rods, Gena's Belt Buckle & Berger's Phase Angle
  // ===========================================================================
  window.weaveScene("quest_cutlery", (base, st, L) => {
    const extra = [
      {
        speaker: "bubnov",
        stage: {
          left: { char: "bubnov", mood: L("Рятує банку огірків!", "Shielding Pickle Jar!"), emote: "🥒" },
          center: { char: "marta", mood: L("Володарка магнітного вихору!", "Mistress of Magnetic Flux!"), emote: "⚡" },
          right: { char: "gena", mood: L("Самовпевнений крок уперед", "Overconfident Stride Forward"), emote: "🔥" }
        },
        text: L(
          "*ДЗЕНЬ-ЛЯСЬ-ТОРОХ!* Не встигаю я доказати про розмагнічувальну котушку, як шалений потік індукції Марти раптом висмикує всі десять сталевих спиць прямісінько з дерев'яної рахівниці лисого бухгалтера Семена «Балаганова» Бубнова за другим столиком! Березові кісточки горохом розлітаються по кахлях їдальні, а блідий Семен кидається грудьми на свою дорогоцінну скляну банку малосольних огірків із кропом: «Караул, Петре Миколайовичу! Баланс третього кварталу полетів у стратосферу — добре хоч кришку з огірків я завбачливо замінив на вощений папір!»",
          "*ZING-SNAP-CLATTER!* Before I can finish proposing our degaussing coil, Marta's runaway magnetic flux yanks all ten steel wire rods clean out of bald supply clerk Semyon 'Balaganov' Bubnov's wooden abacus at Table Two! Polished birch counting-beads scatter like hailstones across the cafeteria tiles as Bubnov dives over his prized jar of dill pickles: \"Mercy above, Petro Mykolayovych! Third-quarter ration totals just flew into orbit—thank providence I tied wax paper over my pickles instead of a tin lid!\""
        )
      },
      {
        speaker: "gena",
        stage: {
          left: { char: "bubnov", mood: L("Ловить кісточки під столом", "Chasing Beads Under Table"), emote: "🧮" },
          center: { char: "gena", mood: L("Прилип пряжкою до казана!!", "Pinned Buckle-First to Cauldron!!"), emote: "😳" },
          right: { char: "lev", mood: L("Спокійний огляд поля", "Calm Field Assessment"), emote: "📚" }
        },
        text: L(
          "«Спокійно, товариші, тут елементарне екранування диполя! — русявий Гена П'ятаков самовпевнено виступає вперед, закочуючи рукави светра. — У мене на ремені немагнітна латунна пряжка, тож я зараз просто підійду й висмикну клему... *ОВВА-БРЯЗЬ!*» Забувши, що армійська латунна пряжка має масивний сталевий язичок і підкладку, Гена пролітає два метри по слизькому лінолеуму й намертво приклеюється животом до намагніченого чавунного казана з-під горохового супу!",
          "\"Step aside, citizens—elementary dipole shielding!\" Sandy-blonde Gena Pyatakov strides briskly forward rolling up his sweater cuffs. \"My belt sports a non-magnetic brass buckle, so I'll simply walk up and yank the battery clip—*WHOA-CLANG!*\" Forgetting that surplus brass belt buckles ride on a heavy stamped-steel backing plate and prong, Gena slides two meters across waxed linoleum and slams belt-first onto a magnetized cast-iron pea-soup cauldron, pinned tight by the waist!"
        )
      },
      {
        speaker: "lev",
        stage: {
          left: { char: "gena", mood: L("Червоний мов рак на казані!", "Scarlet-Faced on Soup Pot!"), emote: "🍅" },
          center: { char: "lev", mood: L("Вказує точний кут фази", "Pointing Exact Phase Angle"), emote: "✨" },
          right: { char: "marta", mood: L("Поправляє латунні окуляри!", "Adjusting Brass Goggles!"), emote: "🥽" }
        },
        text: L(
          "«Мастика на підлозі зменшила моє статичне тертя!» — пищить прикутий до казана Гена, марно смикаючи ремінь, тоді як шістдесятидворічний професор Лев Берґер завбачливо знімає кишеньковий годинник за порогом зали й м'яко підказує мені з безпечної відстані: «Петре Миколайовичу, гляньте на фазовий зсув мережі самовара коло роздачі! Якщо пустити загасаючий змінний струм під кутом шістдесят градусів до осі соленоїда фройляйн Марти, петля гістерезису схлопнеться без жодного індукційного викиду — і штани товариша П'ятакова залишаться при ньому».",
          "\"The floor wax sabotaged my static friction!\" squeaks Gena, tugging helplessly at his belt against the cauldron, while sixty-two-year-old Prof. Lev Berger prudently sets his pocket watch outside the doorway and calls gently from safe range: \"Petro Mykolayovych, observe the supply phase on the samovar wall line! If you align your decaying fifty-hertz envelope at sixty degrees to Fraulein Marta's solenoid axis, the remanent hysteresis loop will collapse with zero flyback surge—preserving Comrade Pyatakov's trousers intact.\""
        )
      },
      {
        speaker: "marta",
        stage: {
          left: { char: "marta", mood: L("У захваті від підказки Берґера!", "Thrilled by Berger's Cue!"), emote: "⚡" },
          center: { char: "valeria", mood: L("Тримається за стовп!", "Braced Against Pillar!"), emote: "💢" },
          right: { char: "darya", mood: L("Напоготові коло котла", "Ready Beside Boiler"), emote: "💪" }
        },
        text: L(
          "«Шістдесят градусів фазового зсуву — геніально, гер професор Берґер! — сріблясто-біле каре Марти аж підскакує під латунними окулярами, поки ополоники дзижчать біля її пояса. — Чули, докторе Болбочан? Кут розмагнічування знайдено — тепер рятуйте нас і визволяйте Гену з супового полону!»",
          "\"Sixty-degree phase quadrature—magnificent catch, Herr Professor Berger!\" Marta's silver-white bob bounces beneath her brass goggles as three hundred spoons hum fiercely around her waist. \"You heard the master, Herr Doktor Bolbochan! Phase angle locked—now save my belt and liberate poor Gena from soup captivity!\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ===========================================================================
  // 4. QUEST_CAT: Nino's Cheese Crumbs, Raj's Tribo-Luminescence & Bubnov's Sprat
  // ===========================================================================
  window.weaveScene("quest_cat", (base, st, L) => {
    const extra = [
      {
        speaker: "nino",
        stage: {
          left: { char: "nino", mood: L("Приманює теплою бринзою~", "Coaxing With Warm Cheese~"), emote: "🧀" },
          center: { char: "valeria", mood: L("Скам'яніла на килимі!!", "Petrified on the Rug!!"), emote: "😳" },
          right: { char: "cat", mood: L("Вусатий гурман у шарфику", "Bewhiskered Gourmet in Scarf"), emote: "🐾" }
        },
        text: L(
          "За нашими з Мартою спинами по гвинтових сходах захекано підбігає решта пошукового загону: мініатюрна Ніно Кіпіані зазирає у прочинені оббиті шкірою двері й розчулено сплескує долонями, побачивши пухнастого рудо-білого кота у крихітному в'язаному шарфику Софії просто на колінах заціпенілої Валерії! «Вайме, який золотий тигр! — шепоче Ніно, дістаючи з кишені халата теплі крихти домашнього сулугуні. — Кис-кис-кис, товаришу Шредінгер, скуштуй кахетинського сиру — він куди смачніший за олівець фройляйн Марти!»",
          "Behind Marta and me, the rest of our pursuit party pads breathlessly up the spiral stairs: pint-sized Nino Kipiani peeks through the half-open padded leather doorway and clasps her hands in delight at the fluffy ginger-and-white tomcat wearing Sofiya's tiny knitted scarf right across petrified Valeria's lap! \"Vaime, what a golden tiger!\" Nino whispers, fishing warm crumbs of baked Sulguni cheese from her coat pocket. \"Pspsps, Comrade Schrödinger—taste real Kakhetian cheese instead of Fraulein Marta's graphite pencil!\""
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "nino", mood: L("Годує рудого інспектора", "Feeding Ginger Inspector"), emote: "😻" },
          center: { char: "valeria", mood: L("Ховає очі за косами", "Hiding Behind Silver Braids"), emote: "💢" },
          right: { char: "rajesh", mood: L("Лагідний оптичний діагноз", "Gentle Optical Diagnosis"), emote: "🔬" }
        },
        text: L(
          "Височенний доктор Раджеш Чаттерджі поправляє круглі окуляри над плечем Марти й заспокійливо всміхається до зніяковілої майорки в темно-вугільному кітелі НКВС: «Не хвилюйтеся за блакитнуватий полиск на його шерсті, громадянко майор! Це абсолютно безпечна статична триболюмінесценція — сухе зимове хутро та вовняний шарфик електризуються біля теплих скляних радіоламп, даючи мікроскопічні холодні іскорки без жодного рентгена чи радіації!»",
          "Six-foot-three Dr. Rajesh Chatterjee adjusts his round spectacles over Marta's shoulder and beams reassuringly toward the mortified officer in her charcoal-black NKVD tunic: \"Fear not that faint cerulean shimmer along his fur, Citizen Major! It is completely harmless static tribo-luminescence—dry winter coat hairs and his knitted wool scarf building electrostatic charge beside warm glass vacuum tubes, yielding microscopic cold sparks with zero ionizing radiation!\""
        )
      },
      {
        speaker: "bubnov",
        stage: {
          left: { char: "bubnov", mood: L("Сором'язливий гостинець", "Shy Pocket Tribute"), emote: "🐟" },
          center: { char: "cat", mood: L("Муркоче мов лічильник", "Purring at Geiger Cadence"), emote: "✨" },
          right: { char: "rajesh", mood: L("Схвальний уклін", "Approving Nod"), emote: "☕" }
        },
        text: L(
          "З-під ліктя Раджеша боязко визирає лисий Семен «Балаганов» Бубнов — одною рукою притискаючи кісточки рахівниці, щоб не брязнули, він іншою обережно розгортає клаптик вощеного накладного паперу й кладе на край килима крихітну копчену балтійську кілька зі своєї кишені: «Прийміть поза списком постачання, товаришу пухнастий ревізоре... За те, що минулого тижня всіх мишей від борошняних мішків третього кварталу відігнали!»",
          "Peeking shyly beneath Raj's elbow while clamping one palm over his wooden abacus so the beads won't rattle, bald Semyon 'Balaganov' Bubnov carefully unwraps a scrap of waxed ledger paper from his pocket and lays a tiny smoked Baltic sprat on the edge of the Persian rug: \"Off-ledger appreciation, Comrade Feline Inspector... for chasing every last field mouse away from our third-quarter flour sacks last week!\""
        )
      },
      {
        speaker: "cat",
        stage: {
          left: { char: "marta", mood: L("Ледь стримує пирскання!", "Barely Stifling Giggles!"), emote: "🤭" },
          center: { char: "valeria", mood: L("Палає до кінчиків кіс!!", "Crimson to Her Braid-Tips!!"), emote: "🍅" },
          right: { char: "cat", mood: L("Ситий монарх Об'єкта", "Well-Fed Sovereign"), emote: "🐾" }
        },
        text: L(
          "«Мррр-няв!» — Товариш Шредінгер велично з'їдає теплі сирні крихти Ніно, закусює шпротинкою Бубнова і, задоволено поправивши лапою свій плетений шарфик, знову тулиться рудою щокою просто до темно-вугільного рукава Валерії під сріблясто-золотими косами, поки вся делегація на порозі затамовує подих.",
          "\"Mrrr-mrow!\" Comrade Schrödinger regally finishes Nino's warm cheese crumbs, polishes off Bubnov's sprat in one crunch, straightens his tiny knitted scarf with a white paw, and rubs his marmalade cheek right back against Valeria's charcoal-black NKVD sleeve beneath her silver-blonde braids as the entire doorway delegation holds its breath."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ===========================================================================
  // 5. QUEST_RIBS: Bubnov's 1942 Ribcage X-Ray Trombone & Raj + Nino's Swing Beat
  // ===========================================================================
  window.weaveScene("quest_ribs", (base, st, L) => {
    const extra = [
      {
        speaker: "bubnov",
        stage: {
          left: { char: "bubnov", mood: L("Впізнав власні ребра!!", "Recognized His Own Ribs!!"), emote: "😲" },
          center: { char: "klava", mood: L("Хапає свіжі платівки!", "Snatching Fresh Discs!"), emote: "💿" },
          right: { char: "rajesh", mood: L("Відбиває свінговий ритм", "Tapping Infectious Swing"), emote: "🎶" }
        },
        text: L(
          "За азбестовою завісою четвертого котла — куди хвилину тому на звук оксамитового саксофона тихо зазирнули Семен Бубнов, Ніно та доктор Раджеш — лисий бухгалтер раптом сахнувся над диском, що ще докручує «У настрої» Гленна Міллера, і аж хапається за груди: «Святі небеса, Клавочко! Навіть якщо там патруль на сходах — гляньте на штамп свердловського диспансеру за сорок другий рік! Це ж мій власний флюорографічний знімок після того, як я послизнувся з діжкою квашеної капусти! Моє четверте ребро грає соло на тромбоні!»",
          "Just inside Boiler Four's asbestos curtain—where Semyon Bubnov, Nino, and Dr. Rajesh had slipped in a minute ago drawn by the velvety horn riff—the bald accountant stares down at the spinning disc finishing Glenn Miller's *In the Mood* and clutches his chest in stunned wonder: \"Saints above, Klavochka! Never mind the boots on the stairs—look at that nineteen forty-two Sverdlovsk dispensary stamp! That's my own chest X-ray from when I slipped carrying a sauerkraut barrel! My fourth rib plays solo trombone!\""
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "bubnov", mood: L("Пишається музичним ребром!", "Proud of His Musical Rib!"), emote: "🎺" },
          center: { char: "nino", mood: L("Пританцьовує свінг!", "Tapping Swing Rhythm!"), emote: "💃" },
          right: { char: "rajesh", mood: L("Підіймає сапфірову голку", "Lifting Sapphire Stylus"), emote: "🎷" }
        },
        text: L(
          "Навіть під стукіт кованих чобіт на верхньому містку високий доктор Раджеш не втримується від усмішки за круглими окулярами, ще двічі лунко відбиває заразливий свінговий синкоп пальцями по боці свого латунного термоса з масала-чаєм і дбайливо знімає звукознімач: «У вас феноменальна акустика грудної клітки, товаришу Семене! Обережно знімаю сапфірову голку, щоб патрульний протяг не подряпав ваше сольне четверте ребро!»",
          "Even with jackboots clattering down the upper iron catwalk, tall Dr. Rajesh grins behind his round spectacles, taps two final infectious swing syncopations against his brass masala-chai flask, and gently lifts the tonearm: \"You possess astonishing thoracic acoustics, Comrade Semyon! Allow me to cradle the sapphire needle clean off the groove so patrol vibrations never scratch your solo fourth rib!\""
        )
      },
      {
        speaker: "nino",
        stage: {
          left: { char: "bubnov", mood: L("Ховає свій рентген за пазуху", "Tucking His X-Ray Inside Coat"), emote: "🤫" },
          center: { char: "nino", mood: L("Змітає обрізки блискавкою!", "Sweeping Scraps Like Lightning!"), emote: "✨" },
          right: { char: "klava", mood: L("Командує маскуванням!", "Directing Camouflage!"), emote: "❗" }
        },
        text: L(
          "«Та-ра-ра-пам — от тобі й джаз на кахетинських і свердловських кісточках!» — Ніно Кіпіані в такт клацає пальцями на останній свінговій долі, одним блискавичним рухом змітає всі блакитні целулоїдні обрізки зі столу у глибоку кишеню фартуха й визирає за цегляний виступ другого котла: «Петре, Клаво — черговий лейтенант уже минає другий паровий вентиль!»",
          "\"Ba-da-ba-bum—genuine swing on Sverdlovsk bone!\" Nino Kipiani snaps her fingers cleanly on the final off-beat, sweeps every curl of blue celluloid X-ray trimming off the workbench into her deep apron pocket in one lightning motion, and peeks past Boiler Two's brick pier: \"Petro, Klava—the duty lieutenant is already passing Steam Valve Two!\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: null,
          center: { char: "klava", mood: L("Напоготові коло верстата!", "Poised Beside the Lathe!"), emote: "🔥" },
          right: null
        },
        text: L(
          "«Семене, Ніно, Раджеше — пірнайте в бічний вугільний прохід за третім бункером і заберіть тромбонне ребро з собою!» — тихо командую я, поки трійця безшумно розчиняється в тінях котельні, залишаючи нас із Клавою віч-на-віч із гарячим різаком.",
          "\"Semyon, Nino, Rajesh—slip through the side coal-chute passage behind Bunker Three and guard that trombone rib with your lives!\" I whisper sharply as the trio melts noiselessly into the boiler shadows, leaving Klava and me alone beside the warm cutter head."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ===========================================================================
  // 6. QUEST_SAMIZDAT: Berger's Orthogonal Polynomial Check & Bubnov's Patrol Alert
  // ===========================================================================
  window.weaveScene("quest_samizdat", (base, st, L) => {
    const extra = [
      {
        speaker: "lev",
        stage: {
          left: { char: "ostap", mood: L("Вдячний кивок побратиму", "Grateful Nod to Brother-Scholar"), emote: "📜" },
          center: { char: "lev", mood: L("Перевіряє поліноми Кравчука", "Verifying Kravchuk Polynomials"), emote: "✒️" },
          right: { char: "sofiya", mood: L("Тримає голку й нитку", "Holding Needle & Thread"), emote: "🕯️" }
        },
        text: L(
          "Поруч із професором Остапом на дерев'яній скрині тихо схиляється шістдесятидворічний професор Лев Соломонович Берґер — він навмисне не лягав спати, звіряючи математичну примітку про ортогональні поліноми Кравчука на перших сторінках нашої «бруквяної обкладинки»: «Індекси рекурентної формули бездоганні, Петре Миколайовичу. Жоден московський ревізор не підкопається до рівнянь теплоємності силосу — а от цигаркові аркуші з Кулішем ховаймо під сукно негайно».",
          "Seated quietly on the wooden footlocker beside Prof. Ostap, sixty-two-year-old Prof. Lev Solomonovych Berger finishes checking an orthogonal-polynomial footnote on our turnip-enthalpy cover pages with a soft pencil tick: \"Every recurrence index is airtight, Petro Mykolayovych. Not even a Moscow commission mathematician could fault this silage thermodynamics—now let us slide a felt blotter over Kulish's tissue sheets at once.\""
        )
      },
      {
        speaker: "bubnov",
        stage: {
          left: { char: "bubnov", mood: L("Нічний вартовий у шкарпетках!", "Sock-Footed Night Lookout!"), emote: "🤫" },
          center: { char: "lev", mood: L("Накриває чернетки пледом", "Covering Drafts With Blanket"), emote: "📚" },
          right: { char: "sofiya", mood: L("Насторожений погляд", "Alert Whisper"), emote: "❗" }
        },
        text: L(
          "Тієї ж секунди крізь щілину між сірими солдатськими ковдрами у самих вовняних шкарпетках безшумно просовує голову Семен «Балаганов» Бубнов, затиснувши кісточки рахівниці під пахвою: «Петре Миколайовичу, Остапе Даниловичу — біда подвійна! За спиною стукача Зоріна з умивальні йде ще й нічний коридорний патруль перевіряти бирки на нарах! Я щойно пустив порожню банку з-під огіркового розсолу котитися коло грубки, щоб вони спіткнулися й виграли вам пів хвилини!»",
          "That very instant, bald Semyon 'Balaganov' Bubnov pokes his head noiselessly through the gap in our hanging prison blankets in his wool socks, clamping his abacus tight under one arm: \"Petro Mykolayovych, Ostap Danylovych—double trouble! Right behind stool-pigeon Zorin, the midnight corridor patrol just entered the washroom aisle checking bunk tags! I rolled an empty dill-pickle brine jar past the stove to trip their boots and buy you thirty seconds!\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "ostap", mood: L("Готовий ховати машинку", "Ready to Stash Typewriter"), emote: "📕" },
          center: null,
          right: { char: "sofiya", mood: L("Зосереджена точність", "Steady Resolve"), emote: "🕯️" }
        },
        text: L(
          "«Золота голова, Семене — пірнай під власну ковдру й хропи за двох, а ви, Леве Соломоновичу, розгорніть зверху задачник!» — ледь чутно шепочу я, коли здалеку в коридорі справді лунає глухий брязкіт скляної банки й сонна лайка єфрейтора Зоріна.",
          "\"Bless your tactical pickle jar, Semyon—dive under your quilt and snore for two, while Professor Lev opens a problem book on top!\" I breathe back just as the distant clink of rolling glass and Corporal Zorin's muffled curse echo down the barracks aisle."
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ===========================================================================
  // 7. QUEST_SPIRIT: Nino's Kakhetian Chacha Cut & Raj's Three Green Cardamom Pods
  // ===========================================================================
  window.weaveScene("quest_spirit", (base, st, L) => {
    const extra = [
      {
        speaker: "nino",
        stage: {
          left: { char: "taras", mood: L("Увага до майстрині", "Respecting the Vintner"), emote: "🥃" },
          center: { char: "nino", mood: L("Онука кахетинського винороба!", "Kakhetian Vintner's Granddaughter!"), emote: "🍇" },
          right: { char: "darya", mood: L("Стежить за манометром", "Watching the Manometer"), emote: "🌲" }
        },
        text: L(
          "На теплий хвойно-мандариновий дух у двері радіохімічного крила зазирають Ніно Кіпіані та доктор Раджеш. Ставши навшпиньки біля мідної насадки колони, онука кахетинського винороба Ніно авторитетно стукає нігтиком по скляному коліну: «Батоно Петре, ріжте „голови“ й „хвости“ суворо по-кахетинськи, як для чистої виноградної *чачі*! Якщо після вісімдесяти градусів у „серце“ проскочить хоч крапля сивушного хвоста — мій дідусь у Сігнагі прокляне нашу лабораторію до сьомого коліна!»",
          "Drawn by the warm pine-and-tangerine aroma, Nino Kipiani and Dr. Rajesh step quietly into the Radiochemistry Annex. Rising onto her tiptoes beside the copper Vigreux column, the Kakhetian vintner's granddaughter taps the glass bend with fierce ancestral authority: \"Batono Petro, trim your head-and-tail fractions as strictly as Signagi *chacha*! If a single drop of heavy tail-fusel creeps past eighty degrees into the heart cut, my grandfather's vineyard ghost will disown this entire laboratory!\""
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "taras", mood: L("Зачудовано принюхується", "Sniffing in Wonder"), emote: "✨" },
          center: { char: "nino", mood: L("Схвальний кивок сомельє", "Approving Sommelier Nod"), emote: "👌" },
          right: { char: "rajesh", mood: L("Додає три стручки кардамону", "Dropping Three Cardamom Pods"), emote: "🌿" }
        },
        text: L(
          "Височенний доктор Раджеш Чаттерджі шанобливо схиляє голову перед старшиною Чумаком на знак пам'яті про полеглих бійців над Дніпром, відкриває крихітну латунну коробочку з-під жилета й обережно опускає у ботанічний кошик Дар'ї три розчавлені зелені коробочки калькуттського кардамону: «Дозвольте додати дрібку індійського сонця до вашої хвої, старшино Тарасе. Зелений кардамон зігріває кров на морозі й пом'якшує кожен ковток».",
          "Six-foot-three Dr. Rajesh Chatterjee inclines his head respectfully to Starshina Chumak in honor of the fallen Dnipro riflemen, unclasps a tiny brass spice box from his waistcoat, and drops three lightly crushed green Calcutta cardamom pods straight into Darya's botanical filter basket: \"Permit me to lend three grains of Indian sunshine to your Ural pine needles, Starshina Taras. Green cardamom warms frozen blood on watchtower duty and rounds every sip to silk.\""
        )
      },
      {
        speaker: "taras",
        stage: {
          left: { char: "taras", mood: L("Розчулена козацька шана", "Moved Cossack Gratitude"), emote: "🫡" },
          center: { char: "nino", mood: L("Прислухається до шланга!", "Listening to Water Hose!"), emote: "❗" },
          right: { char: "rajesh", mood: L("Тепла солідарність", "Warm Solidarity"), emote: "☕" }
        },
        text: L(
          "«От спасибі вам, друзі сердечні... — старшина Чумак глибоко вдихає смарагдово-пряний дух української сосни, грузинської витримки й бенгальського кардамону. — Клянуся, навіть у гетьманських погребах Батурина не пахло так шляхетно!»",
          "\"Bless your generous hearts, friends...\" Starshina Chumak inhales the mingled perfume of Ukrainian pine, Georgian *chacha* craft, and Bengali green cardamom. \"I swear, not even Hetman Mazepa's own cellars in Baturyn ever smelled half so noble!\""
        )
      },
      {
        speaker: "nino",
        stage: {
          left: { char: "taras", mood: L("Хапається за вентиль!", "Reaching for the Valve!"), emote: "⚠️" },
          center: null,
          right: { char: "darya", mood: L("Кидається до холодильника!", "Lunging for Condenser!"), emote: "❄️" }
        },
        text: L(
          "«Стривайте — чуєте оцей глухий булькіт у гумовому рукаві охолодження?! — Ніно миттєво насторожується мов досвідчений хімік-перегінник і відступає з Раджешем на пів кроку від пальника, звільняючи нам простір біля столу. — Вода в кожусі холодильника щойно перестала текти!»",
          "\"Wait—do you hear that hollow gurgle inside the rubber cooling hose?!\" Nino's trained chemist ear perks up in an instant as she and Raj step briskly back from the burner bench to clear our workspace. \"Cold water flow through the condenser jacket just stopped dead!\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ===========================================================================
  // 8. QUEST_PIPES: Gena's Clapeyron Lecture & Cold-Water Forelock Splash!
  // ===========================================================================
  window.weaveScene("quest_pipes", (base, st, L) => {
    const extra = [
      {
        speaker: "gena",
        stage: {
          left: { char: "klava", mood: L("Хитрий погляд на люк", "Sly Glance at Hatch"), emote: "😏" },
          center: { char: "gena", mood: L("Лекція з крейдою над люком!", "Chalk Lecture Over Hatch!"), emote: "📐" },
          right: { char: "darya", mood: L("Тримає чавунну трубу", "Clamping Iron Main"), emote: "💪" }
        },
        text: L(
          "Позаду наших чобіт у відкритий ревізійний люк підземелля раптом зазирає скуйовджений русявий Гена П'ятаков із сухим огризком крейди в пальцях: «Товариші, ви даремно боїтеся бічного конденсатного краника! За рівнянням Клапейрона — Клаузіуса крижана пробка у відводі вже перебуває в точці нульового надлишкового тиску! Дивіться, я без жодних окулярів і щитків легенько підкручу спускний баранець...»",
          "Behind our boots, sandy-blonde Aspirant Gena Pyatakov suddenly pokes his bare, unspectacled face down through the open stone inspection hatch waving a dry stub of chalk: \"Comrades, you're overcomplicating the auxiliary condensate bleed! By the Clausius-Clapeyron phase relation, the ice plug in this side petcock carries zero residual gauge pressure! Watch—I'll crack the brass wing-nut half a turn by hand—\""
        )
      },
      {
        speaker: "gena",
        stage: {
          left: { char: "klava", mood: L("Заливається сміхом!", "Bursting Into Laughter!"), emote: "🤣" },
          center: { char: "gena", mood: L("Крижаний душ просто в чуба!!", "Icy Jet Across Forelock!!"), emote: "💦" },
          right: { char: "darya", mood: L("Регоче на весь тунель!", "Roaring With Laughter!"), emote: "😂" }
        },
        text: L(
          "*ПФШШШ-ХЛЮП!* Підтала крижана пробка вистрілює з латунного носика мов корок із шампанського, обдаючи Гену пружним струменем крижаної талої води прямісінько межі очі та приклеюючи мокрого русявого чуба до перенісся! «А-ах, тьху, чорт! — кліпає мокрими віями ошелешений аспірант, хапаючись за комір. — Там була нерівноважна переохолоджена кишеня, рівняння Клапейрона тут ні до чого!»",
          "*PFSHHHH-SPLASH!* The thawing ice plug pops out of the brass nozzle like a champagne cork, firing a brisk jet of freezing bathhouse meltwater straight across Gena's forehead and plastering his dripping sandy-blonde forelock flat over his nose! \"Gah—pff—devil take it!\" blinks the soaked aspirant, clutching his drenched collar. \"That was a metastably supercooled pocket—Clapeyron remains theoretically blameless!\""
        )
      },
      {
        speaker: "darya",
        stage: {
          left: { char: "klava", mood: L("Витирає сльози від реготу", "Wiping Laughter Tears"), emote: "🔧" },
          center: null,
          right: { char: "darya", mood: L("Сміється, не пускаючи кліщів!", "Laughing While Holding Tongs!"), emote: "🔥" }
        },
        text: L(
          "«БУГАГАГА! Ой, тримайте мене, бо зараз бурульки зі склепіння посиплються! — громовий регіт Дар'ї та дзвінкий сміх Клави луною котяться кам'яною трубою, поки Клава кидає мокрому Гені суху ганчірку нагору в люк. — Іди грій чуба коло котла, професоре Клапейроне, а ми з Петром закриваємо магістраль!»",
          "\"BWAHAHAHA! Oh, mercy, stop making me laugh or I'll crush these chain-tongs in half!\" Darya's booming laugh and Klava's bright Odessa cackle echo down the narrow granite vault as Klava tosses a dry rag up through the hatch to dripping Gena. \"Go dry your forelock by Boiler One, Professor Clapeyron—Petro and I are sealing this main!\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ===========================================================================
  // 9. QUEST_PLAY: Stargazer Rajesh, Gena's Blank, Nino's Turnover & Berger Row 1
  // ===========================================================================
  window.weaveScene("quest_play", (base, st, L) => {
    const extra = [
      {
        speaker: "rajesh",
        stage: {
          left: { char: "ostap", mood: L("Диригує з-за лаштунків", "Directing From the Wings"), emote: "🎭" },
          center: { char: "rajesh", mood: L("Величний Східний Звіздар!", "Majestic Eastern Stargazer!"), emote: "🌟" },
          right: { char: "gena", mood: L("Блідий перед виходом!", "Stage-Struck Before Cue!"), emote: "😳" }
        },
        text: L(
          "Поки ми за лаштунками вмовляємо Валерію на фінальний третій акт, на освітленій рампою сцені Палацу культури завершується друга дія: шестифутово-тридюймовий доктор Раджеш Чаттерджі у величному темно-синьому оксамитовому плащі з латунними транспортирами грає *Східного Звіздаря Прогресу*, розкотисто, з тагорівською мелодикою декламуючи білий вірш так, що всі триста мешканців Зарічного-404 слухають затамувавши подих!",
          "While we corner Valeria backstage before Act Three, Act Two reaches its crescendo out under the footlights: six-foot-three Dr. Rajesh Chatterjee—draped majestically in an indigo velvet curtain pinned with brass protractors as the *Eastern Stargazer of Progress*—projects melodious, Tagore-cadenced blank verse all the way to the balcony, holding three hundred Zarechny-404 townsfolk spellbound!"
        )
      },
      {
        speaker: "gena",
        stage: {
          left: { char: "nino", mood: L("Ховається у кулісі з пиріжком!", "Crouched in Wings With Pastry!"), emote: "🥟" },
          center: { char: "gena", mood: L("Забув текст перед залою!!", "Blanked Before 300 People!!"), emote: "😱" },
          right: { char: "rajesh", mood: L("Підбадьорливий жест рукою", "Encouraging Sweep of Robe"), emote: "✨" }
        },
        text: L(
          "На свій вихід у світло софітів вискакує русявий Гена П'ятаков у ролі *Юного Вісника Джоуля* — але, глянувши впритул на триста пар очей у червоних плюшевих кріслах, миттєво блідне мов крейда, хапає ротом повітря й начисто забуває всю свою віршовану репліку: «Е-е-е... Закон збереження енергії... тобто... світло радянської турбіни...»",
          "Out into the blazing spotlight bounds sandy-blonde Gena Pyatakov as *Young Herald Joule*—only to stare straight across three hundred expectant faces in the red-velvet auditorium, turn pale as blackboard chalk, and forget every single syllable of his cue: \"Er—conservation of caloric—that is—the radiant dynamo of—uh—\""
        )
      },
      {
        speaker: "nino",
        stage: {
          left: { char: "nino", mood: L("Махає гарячим хачапурі-конвертом!", "Waving Hot Cheese Turnover!"), emote: "🧀" },
          center: { char: "gena", mood: L("Згадав риму на льоту!", "Blurting Recovered Rhyme!"), emote: "🔥" },
          right: { char: "rajesh", mood: L("Рятує мізансцену поклоном", "Saving the Blocking Gracefully"), emote: "🙏" }
        },
        text: L(
          "«*Розвіє темряву віків і дасть тепло у кожен дім!* — несамовито шепоче з бічної оксамитової куліси мініатюрна Ніно Кіпіані, розмахуючи в повітрі гарячим листковим пиріжком із сиром мов диригентською паличкою! — Кажи вже риму, бовдуре русявий, бо з'їм твою порцію сама!» Від знайомого сирного аромату Гена миттєво приходить до тями й громовим баритоном випалює весь куплет без жодної запинки!",
          "\"*Shall scatter ancient night away and warm each worker's hearth like day!*\" hisses pint-sized Nino Kipiani furiously from the crimson side-wings, waving a piping-hot baked cheese turnover like a conductor's baton! \"Shout the rhyme, you sandy-haired turnip, or I'm eating your intermission pastry myself!\" Jolted awake by warm Sulguni aroma, Gena booms out the entire stanza without dropping a beat!"
        )
      },
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Оплески з першого ряду!", "Applauding From Row One!"), emote: "👏" },
          center: { char: "valeria", mood: L("У пастці перед виходом!", "Cornered Before Curtain!"), emote: "😳" },
          right: { char: "sofiya", mood: L("Готує срібний вінець", "Holding Silver Foil Crown"), emote: "🌸" }
        },
        text: L(
          "У першому ряду партеру, просто поруч із гарнізонним начальством, шістдесятидворічний професор Лев Берґер тепло підводиться й першим починає щиро аплодувати: «Браво, Звіздарю! Молодчина, П'ятаков!» — підхоплюючи весь зал громом оплесків, під які захекані Раджеш і Гена пірнають за лаштунки саме за десять секунд до виходу нашої нової Музи у темно-вугільному кітелі!",
          "Down in Row One right beside the garrison brass, sixty-two-year-old Prof. Lev Berger rises with a warm, grandfatherly smile to lead the ovation—\"Bravo, Stargazer! Well delivered, Pyatakov!\"—carrying all three hundred spectators into rolling applause as breathless Raj and Gena hurdle safely into the wings ten seconds before our reluctant charcoal-uniformed Muse takes the stage!"
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });


  // ===========================================================================
  // 10. QUEST_COATS: Bubnov's Pre-Balanced Abacus, Nino's Hot Mchadi & Berger's Scarf
  // ===========================================================================
  window.weaveScene("quest_coats", (base, st, L) => {
    const extra = [
      {
        speaker: "bubnov",
        stage: {
          left: { char: "bubnov", mood: L("Тихі валянки в заметі", "Silent Valenki in Snowdrift"), emote: "🧮" },
          center: { char: "taras", mood: L("Приємно вражений старшина", "Impressed Starshina"), emote: "🫡" },
          right: { char: "darya", mood: L("Підхоплює третій тюк", "Hoisting Third Bale"), emote: "🧥" }
        },
        text: L(
          "З-за цегляного рогу третього речового складу у глибокий сніг безшумно виринають ще троє своїх: лисий Семен «Балаганов» Бубнов тягне на санчатах додатковий ящик дитячих валянок і колотого рафінаду, притискаючи до кожушка дерев'яну рахівницю. «Петре Миколайовичу, я вже підбив акт усушки брезенту у трьох примірниках і поставив штамп складу! — шепоче він, озираючись на вишку. — Жодна свердловська ревізія до весни не дорахується цих тридцяти кожухів!»",
          "Around the brick corner of Supply Depot Three crunch three more bundled silhouettes through the deep drifts: bald Semyon 'Balaganov' Bubnov hauls an extra crate of children's felt *valenki* and split cone-sugar on a hand-sled, clutching his wooden abacus to his chest. \"Petro Mykolayovych, I already balanced the tarpaulin-humidity tare voucher in triplicate and stamped the depot copy!\" he whispers, glancing toward the watchtower. \"Not a single Sverdlovsk auditor will untangle those thirty sheepskins before May!\""
        )
      },
      {
        speaker: "nino",
        stage: {
          left: { char: "bubnov", mood: L("Подає дитячі валянки", "Passing Children's Valenki"), emote: "❄️" },
          center: { char: "nino", mood: L("Притискає гарячі коржики мчаді", "Cradling Oven-Hot Mchadi"), emote: "🫓" },
          right: { char: "lev", mood: L("Знімає вовняний шарф", "Unwinding Warm Wool Scarf"), emote: "🕯️" }
        },
        text: L(
          "Поруч із ним мініатюрна Ніно Кіпіані розгортає грубу сукняну хустку, з якої в морозну ніч підіймається живий, домашній дух щойно спечених на чері кукурудзяних коржиків *мчаді* та смажених волоських горіхів: «Передайте оце матерям у сьомий вагон, батоно Петре... Коли тридцять сьомого року з нашої вулиці у Тбілісі вивозили родини вночі, сусіди так само кидали гарячий хліб у вікна теплушок. Кукурудзяні *мчаді* тримають жар до самого світанку!»",
          "Beside him, pint-sized Nino Kipiani opens a heavy wool shawl steaming with the hearth scent of freshly baked Kakhetian *mchadi* cornmeal flatbreads and roasted walnuts: \"Pass these up through Boxcar Seven's grate for the mothers, Batono Petro... When night lorries took families off our street in Tbilisi back in thirty-seven, neighbors tossed hot bread through the slats the exact same way. Cornmeal *mchadi* hold oven warmth until dawn!\""
        )
      },
      {
        speaker: "lev",
        stage: {
          left: { char: "taras", mood: L("Стискає плече професора", "Clasping Professor's Shoulder"), emote: "🕯️" },
          center: { char: "nino", mood: L("Ховає сльозу в хустку", "Brushing Frosty Tear"), emote: "💧" },
          right: { char: "lev", mood: L("Тихе благословення", "Quiet Blessing"), emote: "🧣" }
        },
        text: L(
          "Шістдесятидворічний професор Лев Соломонович Берґер мовчки знімає зі своєї шиї товстий плетений вовняний шарф, обгортає ним останній згорток із цукром і тихо каже по-українськи: «Хто рятує одну змерзлу душу серед ночі — рятує цілий світ, Петре Миколайовичу. Ідіть до вагонів, а ми з Ніно й Семеном заметемо сліди біля складської рампи й відвернемо комірника».",
          "Sixty-two-year-old Prof. Lev Solomonovych Berger silently unwinds his own thick hand-knitted wool scarf from his neck, wraps it tight around the last parcel of sugar and *mchadi*, and speaks softly in Ukrainian: \"Whoever warms one freezing soul in the dark saves an entire world, Petro Mykolayovych. Go to the boxcars—Nino, Semyon, and I will sweep the ramp tracks clean and keep the night storekeeper talking inside.\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 5);
  });

  // ===========================================================================
  // 11. QUEST_BAKERY: Nino's Mother-Ferment, Gena's Flour Halo & Raj's Cardamom Catch
  // ===========================================================================
  window.weaveScene("quest_bakery", (base, st, L) => {
    const extra = [
      {
        speaker: "nino",
        stage: {
          left: { char: "darya", mood: L("Задоволений помах ліктем", "Floury Elbow Salute"), emote: "💪" },
          center: { char: "nino", mood: L("Чаклує над глечиком закваски!", "Uncorking Clay Starter Crock!"), emote: "🍇" },
          right: { char: "sofiya", mood: L("Захоплений погляд хіміка", "Delighted Chemist Gaze"), emote: "🔬" }
        },
        text: L(
          "Двері міської пекарні рвучко відчиняються, впускаючи хмарку морозної пари разом із Ніно Кіпіані, доктором Раджешем та русявим Геною П'ятаковим! Притискаючи під кожушком теплий глиняний глечик, обмотаний повстю, Ніно підбігає просто до колби Софії: «Докторе Софіє, я принесла живу кахетинську хмелево-виноградну опару з нашої монастирської діжки! Якщо підживити ваші розбуджені спори краплею солодкого сусла з-під чурчхели, тісто підніметься під саму стелю за двадцять хвилин!»",
          "The municipal bakery door swings wide in a puff of frosty air, admitting Nino Kipiani, Dr. Rajesh, and sandy-blonde Gena Pyatakov! Cradling a felt-wrapped clay crock warm beneath her coat, Nino darts straight to Sofiya's beaker: \"Dr. Sofiya, I sprinted over with live Kakhetian hop-and-grape mother starter from our monastery hearth! Feed your awakened spores one ladle of sweet *churchkhela* must and those loaves will vault to the rafters in twenty minutes!\""
        )
      },
      {
        speaker: "gena",
        stage: {
          left: { char: "nino", mood: L("Примружене передчуття катастрофи", "Squinting at Incoming Disaster"), emote: "😏" },
          center: { char: "gena", mood: L("Самовпевнений метальник калача!", "Cocky Kalach Discus-Thrower!"), emote: "🥖" },
          right: { char: "rajesh", mood: L("Готовий воротар крикету!", "Cricket Wicketkeeper Poise!"), emote: "🏏" }
        },
        text: L(
          "«Ха! Мікробіологія — це добре, але головне в пекарні — балістична подача на верхній стелаж!» — двадцятитрирічний Гена без жодних окулярів бадьоро підхоплює сплетений тестовий вінок з дошки, розкручує його на долоні мов античний дискобол... і зачіпає ліктем підвішене під балкою решето вищого ґатунку! *ПУФФФ!* Біла хмара пшеничного борошна миттєво перетворює русявого аспіранта на мармуровий пам'ятник самому собі, а сирий калач летить по параболі просто до кахельної підлоги!",
          "\"Hah! Microbiology is fine, citizens, yet industrial baking hinges on ballistic tray-loading!\" Unspectacled twenty-three-year-old Gena briskly scoops a braided raw *kalach* ring off the shaping board, spins on his heel like an Olympiad discus thrower—and clips an overhead sifting sieve full of finest white wheat flour with his elbow! *POOF!* A snowy cumulus cloud instantly turns our sandy-blonde aspirant into a powdered plaster bust while the dough ring arcs dangerously toward the tiles!"
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "gena", mood: L("Апчхи! Весь білий мов сніговик!", "Achoo! Powdered Snowman!"), emote: "🤧" },
          center: { char: "nino", mood: L("Сміється до сліз!", "Laughing Till Tears Roll!"), emote: "😂" },
          right: { char: "rajesh", mood: L("Блискучий крикетний сейв!", "Flawless Cricket Catch!"), emote: "✨" }
        },
        text: L(
          "Височенний доктор Раджеш у довгому стрибку крикетного захисника з Калькутти м'яко ловить калач просто на підставлену дерев'яну лопату за п'ять сантиметрів від підлоги й осяйно всміхається за круглими окулярами: «Чистий аут, друже Гено — жодна крихта не торкнулася землі! А якщо дозволите, пані Софіє, я розітру в ступці дрібку зеленого кардамону й кориці для вашої цукрової поливи — у Бенгалії кажуть, що кардамон робить недільний хліб схожим на поцілунок весни!»",
          "Lunging smoothly with six-foot-three Calcutta cricket-slip reflexes, Dr. Rajesh cradles the falling *kalach* cleanly onto a floured wooden peel five centimeters above the floor and beams behind his round spectacles: \"Clean wicket catch, Brother Gena—not a crumb touched the tiles! And with your blessing, Dr. Sofiya, I shall grind green cardamom and Ceylon cinnamon into your sugar glaze—in Bengal we say sweet cardamom turns Sunday bread into a kiss of spring!\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 2);
  });

  // ===========================================================================
  // 12. QUEST_WIRETAP: Raj's Zero-Picofarad Bias & Bubnov's Lead-Seal Schedule
  // ===========================================================================
  window.weaveScene("quest_wiretap", (base, st, L) => {
    const extra = [
      {
        speaker: "rajesh",
        stage: {
          left: { char: "rajesh", mood: L("Паяє пермалоєве кільце", "Soldering Permalloy Toroid"), emote: "🔬" },
          center: { char: "klava", mood: L("Задоволена шефиня розвідки", "Pleased Spymistress"), emote: "🎧" },
          right: { char: "bubnov", mood: L("Тримає зліпок пломби", "Holding Wax Seal Impression"), emote: "🔏" }
        },
        text: L(
          "Ще в підземеллі теплотраси перед виходом у місто до нашого верстата тихо підходить високий доктор Раджеш Чаттерджі з мініатюрним паяльником і подає мені готове роз'ємне кільце з пермалою, заховане в чашку старого пожежного дзвінка: «Петре, Клаво, я підібрав зміщення сітки на пентоді за схемою наших калькуттських лічильників космічних променів! Вхідна ємність менша за пів пікофаради — навіть найчутливіший місток Луб'янки побачить лише чисту мідь і тишу!»",
          "Before we slip out of the steam-distribution cellar toward town, tall Dr. Rajesh Chatterjee steps over from the instrument bench with a fine-tip soldering iron and hands me a split permalloy toroid already nested inside a gutted fire-alarm bell housing: \"Petro, Klava, I biased the cathode-follower pentode using our Calcutta cosmic-ray coincidence bridge! Input capacitance sits below half a picofarad—even Lubyanka's touchiest line galvanometer will see nothing save pure copper and winter quiet!\""
        )
      },
      {
        speaker: "bubnov",
        stage: {
          left: { char: "rajesh", mood: L("Бажає легкої руки", "Wishing Steady Hands"), emote: "🙏" },
          center: { char: "klava", mood: L("Ховає пломбір у рукав~", "Slipping Die Into Cuff~"), emote: "😉" },
          right: { char: "bubnov", mood: L("Точний графік чергового!", "Exact Warden Tea-Schedule!"), emote: "📋" }
        },
        text: L(
          "Поруч лисий Семен «Балаганов» Бубнов клацнув двома кісточками рахівниці й простягає Клаві бляшану коробочку з восковим відбитком свинцевої пломби телефонного колодязя Б-12: «А ось мій внесок у контррозвідку, товариші: готельний вахтер замовляє вугілля через мою відомість і рівно з дев'ятої до дев'ятої двадцять п'є чай у підсобці, а о дев'ятій двадцять дві рушає обходити замки. Маєте рівно двадцять дві хвилини чистого вікна!»",
          "Beside him, bald Semyon 'Balaganov' Bubnov clicks two abacus beads and passes Klava a flat tin holding a crisp beeswax impression of Junction Vault B-12's security stamp: \"And here is supply-ledger counter-intelligence, comrades: the hotel night warden requisitions stove coal through my desk, brews brick tea from nine-hundred till nine-twenty sharp, and walks the cellar padlocks at nine-twenty-two. You have a twenty-two-minute window to the second!\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 6);
  });

  // ===========================================================================
  // 13. QUEST_ARMWRESTLE: Berger's Endgame Praise & Nino Instant-Pinning Gena!
  // ===========================================================================
  window.weaveScene("quest_armwrestle", (base, st, L) => {
    const extra = [
      {
        speaker: "lev",
        stage: {
          left: { char: "lev", mood: L("Схвальний шаховий розбір", "Approving Chess Analysis"), emote: "♟️" },
          center: { char: "taras", mood: L("Потирає вуса над дошкою", "Rubbing Mustache Over Board"), emote: "😄" },
          right: { char: "rajesh", mood: L("Розминає зап'ястя по-бенгальськи", "Calcutta Akhara Wrist-Warmup"), emote: "💪" }
        },
        text: L(
          "«Витончена кінцівка конем на еф-шість, Петре Миколайовичу — сам Капабланка зняв би капелюха!» — тепло усміхається біля розжареної буржуйки професор Лев Берґер, тоді як високий доктор Раджеш показує Дар'ї старовинну бенгальську розминку зап'ясть борців *акхари*, щоб зв'язки тримали ривок мов бамбукова тятива.",
          "\"Exquisite quiet knight fork on f6, Petro Mykolayovych—Capablanca himself would tip his hat!\" beams Prof. Lev Berger from beside the glowing stove, while six-foot-three Dr. Rajesh demonstrates a brisk Calcutta *akhara* wrestler's tendon-roll so Darya's wrist ligaments lock as resiliently as seasoned bamboo."
        )
      },
      {
        speaker: "gena",
        stage: {
          left: { char: "gena", mood: L("Гордо ставить лікоть на ящик!", "Planting Elbow Cockily!"), emote: "😤" },
          center: { char: "nino", mood: L("Солодка кахетинська посмішка~", "Sweet Kakhetian Smile~"), emote: "😇" },
          right: { char: "klava", mood: L("Приймає ставки два до одного!", "Taking Two-to-One Bets!"), emote: "💰" }
        },
        text: L(
          "«А поки важковаговики мастять долоні крейдою, дозвольте наочну демонстрацію теоретичної механіки!» — русявий Гена П'ятаков бадьоро вискакує до снарядного ящика, закочує рукав і самовпевнено киває мініатюрній Ніно Кіпіані: «Ніно, не бійся, я триматиму всього пів сили! Мій передплічний важіль довший на дев'ять сантиметрів, тож за другим законом Ньютона...»",
          "\"And while the heavyweights chalk their palms, witness an exhibition of pure lever-arm mechanics!\" Sandy-blonde Gena Pyatakov bounds up to the ammunition crate, rolls his sleeve past his elbow, and grins magnanimously across at pint-sized Nino Kipiani: \"Don't worry, Nino, I'll hold back to half-torque! My radius bone is nine centimeters longer than yours, so by rotational Newton-Euler equations—\""
        )
      },
      {
        speaker: "nino",
        stage: {
          left: { char: "gena", mood: L("Впечатаний за пів секунди!!", "Pinned Flat in Half a Second!!"), emote: "😵" },
          center: { char: "nino", mood: L("Десять років місила тісто!!", "Ten Years of Khachapuri Dough!!"), emote: "🔥" },
          right: { char: "darya", mood: L("Аплодує стоячи!!", "Standing Ovation!!"), emote: "🤣" }
        },
        text: L(
          "«Почали!» — командує Чумак, і *БАХ-ТРІСЬ!* Мініатюрна двадцятидворічна Ніно, чиї руки з дванадцяти років щодня вимішували пудові діжки крутого тіста на хачапурі й чавили виноградні преси у Сігнагі, одним блискавичним рухом без найменшої натуги впечатує кісточки ошелешеного Гени в сукно за нуль цілих чотири десятих секунди! «Оце тобі кахетинський вектор моменту сили, теоретику! — весело дмухає на кулачок Ніно під громовий регіт усього 312-го батальйону, поки червоний Гена хапається за зап'ястя. — Дерево ящика стояло під нахилом!»",
          "\"GO!\" barks Chumak—and *WHAM-CRACK!* Pint-sized twenty-two-year-old Nino, whose forearms have kneaded twenty-kilo troughs of stiff khachapuri dough and cranked Signagi oak wine-presses since childhood, casually snaps stunned Gena's knuckles flat into the felt pad in zero-point-four seconds! \"There's your Kakhetian torque vector, theorist!\" Nino blows cheerfully across her knuckles to a roaring ovation from fifty riflemen while crimson-faced Gena clutches his wrist crying, \"The ammunition crate was tilted three degrees!\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 3);
  });


  // ===========================================================================
  // 14. QUEST_TRAM: Trapped Passengers Bubnov, Gena & Raj's Copper Busbar Strap!
  // ===========================================================================
  window.weaveScene("quest_tram", (base, st, L) => {
    const extra = [
      {
        speaker: "bubnov",
        stage: {
          left: { char: "bubnov", mood: L("Рятує рахівницю й крейду!", "Clamping Abacus & Chalk Crate!"), emote: "😱" },
          center: { char: "gena", mood: L("Рахує гальмування на вікні!", "Scribbling Braking Math on Glass!"), emote: "📐" },
          right: { char: "rajesh", mood: L("Тримає рівновагу в проході", "Braced Steady Across Aisle"), emote: "🚋" }
        },
        text: L(
          "Зсередини дерев'яного пасажирського салону розігнаного трамвая №4 раптом долинає відчайдушне торохтіння кісточок рахівниці: виявляється, на задній лавці їхали з міської канцелярської бази лисий Семен Бубнов, Гена П'ятаков та доктор Раджеш із ящиками крейди й ватману! «Петре Миколайовичу, рятуйте державний баланс! — голосить Семен, обома руками обіймаючи пакунки накладних. — Якщо ми знесемо крижаного Калініна разом із моєю відомістю четвертого кварталу, нас усіх запишуть у троцькістський трамвайний таран!»",
          "From inside the wooden passenger cabin of runaway Streetcar No. 4 suddenly clatters a frantic cascade of abacus beads: riding the rear bench back from the municipal stationery depot with crates of chalk and drafting paper are bald Semyon Bubnov, Gena Pyatakov, and Dr. Rajesh! \"Petro Mykolayovych, save the quarterly balance!\" wails Bubnov, hugging his ledger parcels with both arms. \"If we bowl over Ice-Kalinin carrying my fourth-quarter stationery vouchers, Moscow will indict us as a mechanized battering-ram cell!\""
        )
      },
      {
        speaker: "gena",
        stage: {
          left: { char: "bubnov", mood: L("Заплющив очі на повороті!", "Squeezing Eyes Shut on Curve!"), emote: "🙈" },
          center: { char: "gena", mood: L("Пише пальцем по інею!", "Tracing Equations in Frost!"), emote: "⚡" },
          right: { char: "marta", mood: L("Визирає з тамбура!", "Peering From Platform!"), emote: "🥽" }
        },
        text: L(
          "«Не панікувати — я вже інтегрую кінетичну енергію дванадцяти тонн на шестивідсотковому ухилі просто по замерзлому склу!» — русявий Гена без окулярів шалено виводить пальцем формули на вкритому інеєм вікні, та на черговому стику рейок вагон підкидає і він гупається носом просто у свій інтеграл: «Ай! Чорт забирай, тут навіть крейда не мокра, а похідна швидкості все одно росте!»",
          "\"Nobody panic—I'm already integrating the kinetic energy of twelve metric tons down a six-percent grade straight across the window frost!\" Unspectacled sandy-blonde Gena furiously traces differential symbols into the iced pane with his forefinger—until a rail joint jolts the car and plants his nose square into his own integral: \"Ow! Devil take it, not even damp chalk is to blame here and our velocity derivative is STILL climbing!\""
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "marta", mood: L("Хапає мідну шину!", "Snatching Copper Bus-Strap!"), emote: "🤩" },
          center: { char: "rajesh", mood: L("Передає перемичку в тамбур!", "Passing Jumper Through Door!"), emote: "🔧" },
          right: { char: "klava", mood: L("Дзвонить у ножний дзвінок!", "Stomping Brass Foot-Bell!"), emote: "🔔" }
        },
        text: L(
          "Височенний доктор Раджеш, упершись однією рукою в дубовий поручень стелі, а іншою притримуючи і Гену, і ящик крейди Семена, миттєво викручує монетою товсту мідну шину заземлення з-під підлогової пічки салону й простягає її нам у задній тамбур: «Тримайте перемичку на двісті ампер, Петре та фройляйн Марто! У Калькутті на мусонних схилах кондуктори гальмували старі англійські трамваї точно таким перехресним замиканням якорів!»",
          "Bracing one long arm against the overhead oak grab-rail while steadying both Gena and Bubnov's chalk crate with the other, six-foot-three Dr. Rajesh swiftly unscrews a thick copper ground strap from the under-seat cabin heater with a kopeck coin and thrusts it out onto our rear platform: \"Take this two-hundred-ampere copper jumper, Petro and Fraulein Marta! On monsoon hills in Calcutta, tramway motormen halted runaway British streetcars with this exact cross-armature shunt!\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 3);
  });

  // ===========================================================================
  // 15. BANYA_MASHUP_1: Blindfolded Door-Guards Raj & Gena + Nino's Mint Bucket!
  // ===========================================================================
  window.weaveScene("banya_mashup_1", (base, st, L) => {
    const extra = [
      {
        speaker: "nino",
        stage: {
          left: { char: "valeria", mood: L("Притискає рушник під косами!!", "Clutching Towel Under Braids!!"), emote: "🍅" },
          center: null,
          right: { char: "darya", mood: L("Хапає шайку за дверima", "Catching Bucket Through Crack"), emote: "😳" }
        },
        text: L(
          "Ззовні у східний передбанник раптом долинає приглушений тупіт і рятівний шепіт Ніно Кіпіані крізь високу кватирку під стелею: «Дівчата, батоно Петре — не бійтеся, ніхто сюди не ввійде! Я побачила перекручений годинник Клави й поставила зовні біля заклинених дверей доктора Раджеша та Гену вартовими із зав'язаними рушниками очима, щоб решта чоловічої зміни не вломилася слідом!»",
          "Just outside the east anteroom sounds a sudden scuffle followed by Nino Kipiani's stage-whispered rescue report through the high frosted transom slot: \"Girls, Batono Petro—stay calm, nobody else is coming in! I spotted Klava's sabotaged schedule clock and posted Dr. Rajesh and Gena outside the corridor door with bath towels tied over their eyes so the rest of the men's shift doesn't barge in behind him!\""
        )
      },
      {
        speaker: "gena",
        stage: {
          left: { char: "valeria", mood: L("Ладна провалитися крізь кедр!!", "Ready to Melt Through Cedar!!"), emote: "💢" },
          center: null,
          right: { char: "darya", mood: L("Затуляє рота від сміху!", "Clamping Hand Over Snort!"), emote: "🤭" }
        },
        text: L(
          "Крізь товсті кедрові дошки знадвору пробивається благородний баритон Раджеша: *«Обличчям до коридорної стіни, громадянко майор, жодного фотона не зафіксовано!»* — і одразу за ним панічний вигук русявого Гени з рушником на носі: *«Я взагалі рахую ентропію водяної пари заплющеними очима, товаришу начальник спецвідділу — мене тут статистично немає!»* Від чого Дар'я за моєю спиною ледь не давиться реготом, а Валерія шипить так, що пара біля її сріблясто-золотих кіс закипає вдруге!",
          "Through the thick cedar planks outside rings Raj's gentlemanly baritone—*\"Facing the corridor brickwork, Citizen Major; zero photons observed!\"*—immediately followed by sandy-blonde Gena's muffled panic through a towel wrapped double around his head: *\"I am computing saturated-vapor entropy with both eyelids shut, Comrade Security Chief—statistically I am not even in this hallway!\"* Behind my back, Darya nearly chokes stifling a snort while Valeria hisses hot enough to re-boil the steam curling past her unpinned silver-blonde hair!"
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 1);
  });

  // ===========================================================================
  // 16. BANYA_MASHUP_2: Nino's Gozinaki Tray Inside & Cat + Bubnov Below Transom!
  // ===========================================================================
  window.weaveScene("banya_mashup_2", (base, st, L) => {
    const extra = [
      {
        speaker: "nino",
        stage: {
          left: { char: "sofiya", mood: L("Червона за запітнілими скельцями!", "Crimson Behind Fogged Lenses!"), emote: "😳" },
          center: { char: "nino", mood: L("З тацею медових гозінакі!", "Holding Honeyed Gozinaki Tray!"), emote: "🍯" },
          right: { char: "klava", mood: L("Прикладає палець до губ~", "Pressing Finger to Lips~"), emote: "😏" }
        },
        text: L(
          "З внутрішньої парильні у клуби густого туману випурхує ще й мініатюрна Ніно Кіпіані, закутана в пухнасте простирадло й тримаючи дерев'яну тацю з теплими медово-горіховими *гозінакі* до чаю: «Дівчатка, я принесла медові горішки, щоб після пари... Вайме! Чого це ви всі троє червоніші за варені раки — СТРИВАЙТЕ, ЦЕ ЩО, ТІНЬ ВУСІВ БАТОНО ПЕТРА НАД ВЕРБОВОЮ ШИРМОЮ?!»",
          "Out from the inner steam door into the waist-high fog flutters pint-sized Nino Kipiani wrapped snugly in a fluffy bath sheet, balancing a wooden tray of warm honey-walnut *gozinaki* brittle for tea: \"Girls, I brought honeyed walnuts so after the steam—vaime! Why are all three of you redder than boiled crayfish—WAIT A SECOND, IS THAT BATONO PETRO'S MUSTACHE SILHOUETTE ABOVE THE WICKER SCREEN?!\""
        )
      },
      {
        speaker: "bubnov",
        stage: {
          left: { char: "marta", mood: L("Махає крейдою до вікна!", "Pointing Chalk at Transom!"), emote: "⚡" },
          center: { char: "nino", mood: L("Підсовує гозінакі за ширму~", "Sliding Gozinaki Past Screen~"), emote: "🤭" },
          right: { char: "klava", mood: L("Підморгує крізь пару", "Winking Through Fog"), emote: "💚" }
        },
        text: L(
          "Тієї ж миті знадвору під високою вентиляційною фрамугою лунає тихе схвальне *«Мррр-няв!»* Товариша Шредінгера у в'язаному шарфику та делікатний шепіт Семена Бубнова знизу зі снігу: *«Петре Миколайовичу, якраз патруль завернув за ріг котельні, а я підгорнув під саме віконце пухкий чистий замет, щоб ви стрибнули м'яко мов на перину!»* Ніно пирскає від сміху, непомітно кладе теплий ромбик медового *гозінакі* на край полички за моєю ширмою й шепоче: «Стрибайте на здоров'я, лицарю!»",
          "At that exact moment, from the snowbank just outside the high ventilation transom floats an encouraging *\"Mrrr-mrow!\"* from Comrade Schrödinger in his knitted scarf alongside bald Semyon Bubnov's helpful whisper up from the porch: *\"Petro Mykolayovych, the sentry patrol just rounded the boilerhouse corner, and I raked a four-foot drift of clean powder snow right beneath the sill so you'll land soft as a featherbed!\"* Stifling a delighted giggle, Nino slips a warm diamond of honeyed *gozinaki* onto the shelf corner behind my wicker screen and whispers, \"Safe landing, gallant knight!\""
        )
      }
    ];
    return window.spliceBeatsBeforeEnd(base, extra, 1);
  });
})();
