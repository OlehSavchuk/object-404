// FULL LITERARY PARITY MODULE C: 18 BESPOKE CLASSIC SUNDAY DATES (NINO, GENA & DR. RAJESH × 6 VENUES)
// Venues: cafe, cinema, town, park, banya, river — Rich Personal Stories, Banter & Tailored Choices
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  function regClassicDate(d) {
    const id = `date_${d.char}_${d.venue}`;
    window.STORY_SCENES[id] = {
      chapter: () => L(d.chUk, d.chEn),
      bg: d.bg,
      music: d.music,
      item: d.item || null,
      clearStage: true,
      lines: (st) => d.beats(st).map((b) => ({
        bg: d.venue === "park" ? (st.week >= 21 ? "river" : "skating") : (b.bg || undefined),
        item: b.item !== undefined ? b.item : undefined,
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
          effects: Object.assign({ affection: { [d.char]: 13 }, noRivalry: true }, d.e1 || {}),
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
          tag: L("Нетактовність (-9💗)", "Tactless Misstep (-9💗)"),
          effects: { affection: { [d.char]: -9 }, resentment: { [d.char]: 1 }, noRivalry: true },
          next: `${id}_cold`
        }
      ]
    };
    window.STORY_SCENES[`${id}_warm`] = {
      bg: d.bg,
      music: "tender",
      lines: (st) => d.warm.map((b) => ({
        bg: d.venue === "park" ? (st.week >= 21 ? "river" : "skating") : undefined,
        speaker: b.sp || undefined,
        stage: { center: { char: d.char, mood: L(b.mood[0], b.mood[1]), emote: "💗" } },
        text: L(b.uk, b.en)
      })),
      next: "week_end_step"
    };
    window.STORY_SCENES[`${id}_cold`] = {
      bg: d.bg,
      music: "tension",
      lines: (st) => [{
        bg: d.venue === "park" ? (st.week >= 21 ? "river" : "skating") : undefined,
        speaker: d.char,
        stage: { center: { char: d.char, mood: L("Прихована образа", "Quiet Hurt"), emote: "❄️" } },
        text: L(d.cold[0], d.cold[1])
      }],
      next: "week_end_step"
    };
  }

  // ===========================================================================
  // 1. NINO KIPIANI × 6 CLASSIC VENUES
  // ===========================================================================
  [
    {
      char: "nino", venue: "cafe", bg: "cafe", music: "jazz", item: "plombir",
      chUk: "КАФЕ «МОРОЗИВО» • НІНО Й ГОРІХИ З ПРОСПЕКТУ РУСТАВЕЛІ", chEn: "CAFÉ 'MOROZHENOYE' • NINO & RUSTAVELI AVENUE SWEETS",
      beats: () => [
        { pm: ["Недільний шарм", "Sunday Chivalry"], uk: "У недільному кафе «Морозиво» пахне ваніллю, відлигою й свіжою кавою з цикорію. Ніно урочисто замовляє одразу чотири срібні креманки пломбіру й дістає з кишені паперовий згорток підсмажених волоських горіхів.", en: "Inside Zarechny-404's Café 'Morozhenoye', vanilla sugar and warm chicory fog the frosted lace windows. Nino grandly orders four silver coupes of plombir at once and produces a paper cone of toasted Kakhetian walnuts from her coat pocket." },
        { sp: "nino", mood: ["Чотири креманки щастя!", "Four Coupes of Joy!"], em: "🍨", uk: "«Дивися, батоно Петре: якщо посипати холодний пломбір теплими горіхами й краплею вишневого варення — виходить майже як у кондитерській на проспекті Руставелі, куди тато водив мене щонеділі після лекцій!»", en: "\"Watch closely, Batono Petro: scatter warm toasted walnuts over chilled plombir with sour-cherry syrup and you have the exact Sunday parlor treat Papa bought me along Rustaveli Avenue after his chemistry lectures!\"" },
        { sp: "bolbochan", pm: ["Лагідна іронія", "Warm Amusement"], uk: "«Чотири порції на двох, Ніно? Боюся, буфетниця вирішить, що ми готуємо стратегічний запас вершків».", en: "\"Four coupes between two chemists, Nino? The waitress suspects we're stockpiling strategic dairy reserves.\"" },
        { sp: "nino", mood: ["Ніжний спогад", "Fond Memory"], em: "✨", uk: "«Тато завжди замовляв дві зайві порції — казав: \"Раптом за сусіднім столиком сидить студент, у якого скінчилася стипендія\". Коли ділишся солодким серед зими, світ стає трошки добрішим. А ну відкривай рота — скуштуй з моєї ложечки, щоб твої серйозні вуса розгладилися!»", en: "\"Papa always ordered two extra bowls—he'd say, 'What if a broke student sits down next to us?' Sharing sweetness in midwinter keeps the world kind. Now lean over and try one spoonful from my hand so that serious Kyiv frown melts!\"" }
      ],
      promptUk: "Як відповісти на частування й спогад Ніно у кафе?", promptEn: "How do you respond to Nino's sweet Tbilisi ritual?",
      c1: ["🍨 Скуштувати з її ложечки й таємно оплатити дві порції пломбіру для дітей за сусіднім столиком — на честь її батька!", "🍨 Taste from her spoon & secretly buy two coupes for the kids at the next table in her father's honor!", "Ніно +14💗 | Честь +6", "Nino +14💗 | Dignity +6"], e1: { dignity: 6 },
      c2: ["☕ Замовити гарячі еклери й розпитати її про студентські кав'ярні старого Тбілісі", "☕ Order warm custard éclairs & ask all about her childhood walks down Rustaveli Avenue", "Ніно +11💗 | Підозра -3%", "Nino +11💗 | Suspicion -3%"], e2: { suspicion: -3 },
      c3: ["Відсунути ложку: «Не влаштовуй дитячий садок на людях, Кіпіані».", "Push her spoon away: 'Don't make a childish scene in public, Kipiani.'"],
      warm: [
        { sp: "nino", mood: ["Сяйво вдячності", "Luminous Joy"], uk: "Коли буфетниця відносить дві срібні креманки захопленим дітлахам біля вікна, очі Ніно стають вологими від щастя: «Ти запам'ятав татове правило, Петре... Моє серце зараз розтане швидше за цей пломбір!»", en: "When the waitress sets two silver sundaes before the wide-eyed children by the window, Nino's dark eyes glisten with joy: \"You honored Papa's rule without even hesitating, Petro... My heart is melting faster than this ice cream!\"" }
      ],
      cold: ["Ніно повільно опускає срібну ложечку у креманку: «Пробач, батоно Петре. Забула, що тут навіть радіти треба за інструкцією».", "Nino lowers her silver spoon quietly back into the bowl: \"Forgive me, Batono Petro. I forgot joy requires a permit up north.\""]
    },
    {
      char: "nino", venue: "cinema", bg: "cinema", music: "tender",
      chUk: "КІНОЗАЛ БК • СЬОМИЙ РЯД І ПІСНЯ ГІРСЬКИХ ДОЛИН", chEn: "VELVET CINEMA • ROW SEVEN & MOUNTAIN VINEYARDS",
      beats: () => [
        { pm: ["Кінематографічний затишок", "Matinee Warmth"], uk: "У сьомому ряду оксамитового кінозалу Будинку культури гасне люстра. Тільки-но затріскотів проєктор, як Ніно потай розгортає на колінах лляну серветку з двома ще теплими сирними пиріжками.", en: "Chandeliers dim across Row Seven of the velvet Palace of Culture cinema. Barely has the projector clattered to life before Nino secretly unfolds a linen napkin holding two still-warm cheese turnovers on her lap." },
        { sp: "nino", mood: ["Шепіт кінокритикині", "Whispered Commentary"], em: "🎬", uk: "«Кіно без теплого пиріжка — це лекція, а не свято, Петре! Ой, дивися на екран — це ж показують збір винограду в передгір'ях Кавказу!»", en: "\"Cinema without warm pastry is a lecture, not a date, Petro! Oh—look at the screen! Those are Caucasus foothill vineyards in the opening reel!\"" },
        { mood: ["Світла туга", "Soft Homesickness"], em: "🕯️", uk: "Чорно-білі кадри залитих сонцем лоз відбиваються в її великих карих очах. Ніно раптом замовкає, забувши про пиріжок, і в напівтемряві її маленька тепла долоня сама шукає мою руку на підлокітнику.", en: "Silver-and-shadow frames of sunlit grape arbors flicker across her wide brown eyes. Falling abruptly silent, Nino forgets her pastry—and in the velvet dark her small warm hand reaches across the armrest to find mine." },
        { sp: "nino", mood: ["Довірлива близькість", "Tender Closeness"], em: "💗", uk: "«Сім років я не бачила тих пагорбів навіть у кіно, Петре... Добре, що ти сидиш поруч, інакше я б розплакалася просто посеред комедії».", en: "\"Seven years since I saw those hills even on celluloid, Petro... Thank goodness you're sitting beside me, or I'd cry right in the middle of a musical comedy.\"" }
      ],
      promptUk: "Що зробити під сріблястим променем кінопроєктора?", promptEn: "How do you comfort Nino beneath the silver projector beam?",
      c1: ["💗 Переплести пальці з її рукою й дозволити їй притулитися щокою до твого плеча до кінця сеансу", "💗 Lace your fingers warmly through hers & let her rest her cheek on your shoulder all film long", "Ніно +14💗", "Nino +14💗"],
      c2: ["🥟 Пошепки попросити її розповісти про осіннє свято Ртвелі в її селі замість казенного диктора", "🥟 Whisper asking her to narrate real Telavi harvest festivals softly in your ear instead of the newsreel", "Ніно +12💗 | Честь +5", "Nino +12💗 | Dignity +5"], e2: { dignity: 5 },
      c3: ["Шикнути на неї: «Тихо, Ніно, ти заважаєш слухати диктора!»", "Shush her irritably: 'Quiet, Nino, I'm trying to hear the narrator!'"],
      warm: [
        { sp: "nino", mood: ["Тепло біля плеча", "Nestled Close"], uk: "Пригорнувшись до мого плеча під мерехтіння плівки, Ніно шепоче: «Найкращий фільм цієї зими — це просто сидіти ось так із тобою в сьомому ряду».", en: "Resting warmly against my shoulder beneath the flickering beam, Nino whispers: \"The finest film all winter is simply sitting right here beside you in Row Seven.\"" }
      ],
      cold: ["Ніно швидко забирає долоню з підлокітника й ховає очі в екран: «Вибач. Більше не скажу ні слова».", "Nino pulls her hand back from the armrest at once, staring rigidly ahead: \"Sorry. I won't say another word.\""]
    },
    {
      char: "nino", venue: "town", bg: "tram", music: "comedy", item: "oranges",
      chUk: "ЧЕРВОНИЙ ТРАМВАЙ №4 • АРОМАТ МАНДАРИНІВ І КОРІАНДРУ", chEn: "CRIMSON STREETCAR NO. 4 • TANGERINES & TBILISI SPICE",
      beats: () => [
        { pm: ["Ринкова експедиція", "Market Expedition"], uk: "На недільному ярмарку Зарічного-404 Ніно перетворюється на непереможну стихію: за десять хвилин вона знаходить у старого вірменина сушений коріандр, шафран і чотири духмяні абхазькі мандарини!", en: "Inside Zarechny-404's Sunday bazaar Nino becomes a force of nature—tracking down dried coriander, marigold saffron, and four fragrant Abkhazian tangerines from an elderly Caucasus merchant within ten minutes flat!" },
        { sp: "nino", mood: ["Тріумф на трамваї!", "Streetcar Triumph!"], em: "🍊", uk: "Коли ми сідаємо на дерев'яну лавку червоного трамвая №4, Ніно чистить мандаринку просто в рукавичках — і весь промерзлий вагон миттєво наповнюється сонячним чорноморським ароматом!", en: "Climbing onto the wooden bench of Crimson Streetcar No. 4, Nino peels a tangerine—instantly filling the entire frost-rimmed tramcar with the sunny perfume of the Black Sea coast!" },
        { sp: "nino", mood: ["Щира сповідь", "Heartfelt Story"], em: "✨", uk: "«У дитинстві перед Новим роком поїзд із Сухумі привозив до Тбілісі цілі вагони мандаринів, Петре. Мама ховала їх у шафі з білизною, і потім усі наші сорочки до весни пахли сонцем. Візьми половинку — хочу, щоб і твоя зима пахла святом!»", en: "\"Every December in my childhood, the Sukhumi train rolled into Tbilisi heavy with tangerines, Petro. Mama hid them in the linen press so every shirt smelled of sunshine till March. Take half—I want your winter to smell like home too!\"" }
      ],
      promptUk: "Як розділити поїздку в червоному трамваї з Ніно?", promptEn: "How do you share the snowy streetcar ride with Nino?",
      c1: ["🍊 Покласти часточку їй до губ, а шкірку сховати в нагрудну кишеню біля серця «на цілу зиму»", "🍊 Feed her a sweet segment & tuck a strip of fragrant peel into your breast pocket 'to keep all winter'", "Ніно +14💗", "Nino +14💗"],
      c2: ["📕 Зазирнути з нею до старого букініста біля зупинки й купити їй збірку поезій Шота Руставелі", "📕 Hop off by the antiquarian bookstall & surprise her with an illustrated Shota Rustaveli volume", "Ніно +13💗 | Самвидав +1", "Nino +13💗 | Samizdat +1"], e2: { samizdat: 1 },
      c3: ["Побурчати, що від цитрусових у вагоні занадто сильний запах і всі озираються.", "Grumble that peeling citrus on the tram draws too many stares."],
      warm: [
        { sp: "nino", mood: ["Сонячний сміх", "Sunny Laughter"], uk: "Кондукторка усміхається нам так тепло, що навіть відмовляється компостувати зворотний квиток, а Ніно щасливо ховає долоню в мою кишеню аж до самої брами монастиря!", en: "Charmed by her radiance, the tram conductress waves off our return fare while Nino tucks her hand happily inside my coat pocket all the way back to the monastery gates!" }
      ],
      cold: ["Ніно знічено ховає мандарини в торбинку: «Добре, батоно Петре. Поїдемо мовчки».", "Abashed, Nino wraps the fruit away in her bag: \"Very well, Batono Petro. We can ride in silence.\""]
    },
    {
      char: "nino", venue: "park", bg: "skating", music: "tender",
      chUk: "ЛІХТАРІ НАД СТАВКОМ • ПЕРШІ КОВЗАНИ ДІВЧИНИ З КАХЕТІЇ", chEn: "LANTERN PINES • A KAKHETIAN GIRL'S FIRST SKATES",
      beats: (st) => [
        { pm: ["Галантний супровід", "Gallant Escort"], uk: st.week >= 21 ? "Під вечірніми соснами на кручі над річкою теплі ліхтарі гойдаються на весняному вітрі, а Ніно вдихає запах хвої на повні груди." : "На замерзлому ставку під гірляндами жовтих ліхтарів грає старий вальс, а Ніно з комічним жахом дивиться на сталеві леза позичених ковзанів!", en: st.week >= 21 ? "Along the pine overlook above the river, warm lantern bulbs sway in the mild breeze as Nino breathes in the resinous twilight air." : "Out on the frozen millpond beneath strings of amber bulbs, an old waltz plays while Nino stares in comic terror at the steel blades strapped to her boots!" },
        { sp: "nino", mood: ["Веселий переляк!", "Laughing Panic!"], em: "⛸️", uk: st.week >= 21 ? "«Поглянь униз на воду, Петре — коли крига сходить, річка співає точно як наша Алазані у квітні! У перший місяць на Уралі я плакала в подушку від холоду, бо думала, що весна сюди взагалі не приходить»." : "«Тримай мене міцно обома руками, батоно Петре! У Телаві сніг лежить три дні на рік — я на цих залізяках зараз полечу швидше за реактивний снаряд Марти!»", en: st.week >= 21 ? "\"Look down at the current, Petro—once the ice breaks, this river sings just like our Alazani in April! My first month in the Urals I cried into my pillow thinking spring never reached this latitude.\"" : "\"Hold me with both hands, Batono Petro! In Telavi snow lasts three days a year—on these steel knives I'm going to launch faster than one of Marta's rockets!\"" },
        { sp: "nino", mood: ["У надійних обіймах", "Safe in Your Arms"], em: "💗", uk: "За мить вона зі сміхом спотикається і пірнає просто мені в обійми, гріючи холодні щічки об мій шарф: «Чесно кажучи... падати, коли ти мене ловиш — найкраща частина уральської зими!»", en: "Two strides later she slips with a musical laugh straight into my arms, warming her rosy cheek against my wool scarf: \"Truthfully... catching my balance against your chest makes northern winter completely worthwhile!\"" }
      ],
      promptUk: "Як продовжити прогулянку під сосновими ліхтарями?", promptEn: "How do you continue your twilight outing under the pines?",
      c1: ["💗 Повільно кружляти з нею попідруки під музику ліхтарів, зігріваючи її долоні у своїх рукавичках", "💗 Glide slowly arm-in-arm beneath the lantern waltz, warming both her hands inside your gloves", "Ніно +14💗", "Nino +14💗"],
      c2: ["🎶 Попросити її наспівати старовинну кахетинську вечірню пісню під шелест уральських сосен", "🎶 Ask her to hum an old Kakhetian twilight melody beneath the whispering Ural pines", "Ніно +12💗 | Підозра -3%", "Nino +12💗 | Suspicion -3%"], e2: { suspicion: -3 },
      c3: ["Посміятися з її незграбності й поїхати вперед самому.", "Laugh at her unsteady footing and stride off ahead alone."],
      warm: [
        { sp: "nino", mood: ["Тиха ніжність", "Velvet Warmth"], uk: "Ніно притуляється ближче під золотими ліхтарями: «Тепер я знаю, чому більше не боюся снігу, Петре. Бо ти — моє тепло посеред нього».", en: "Nino leans close beneath the golden pine bulbs: \"Now I know why snow doesn't frighten me anymore, Petro. You're my hearth right in the middle of it.\"" }
      ],
      cold: ["Ніно сама тримається за дерев'яні перила, потираючи змерзлі пальці: «Нічого, якось дійду сама».", "Clinging to the wooden rail alone, Nino rubs her cold fingers: \"Never mind—I'll manage my own way back.\""]
    },
    {
      char: "nino", venue: "banya", bg: "banya", music: "tender", item: "venik",
      chUk: "КЕДРОВА БАНЯ • СПОГАД ПРО ТБІЛІСЬКІ СІРЧАНІ ЛАЗНІ", chEn: "CEDAR BANYA • MEMORIES OF TBILISI'S ABANOTUBANI",
      beats: () => [
        { pm: ["Легка пара", "Cedar Relaxation"], uk: "У духмяному кедровому передбаннику після березової пари Ніно, загорнута у великий пухнастий халат із рум'яними, мов яблука, щоками, заварює у самоварі гірський чебрець і сушені яблука.", en: "In the fragrant cedar anteroom after birch steam, rosy-cheeked Nino—swathed in an oversized terry robe—brews mountain thyme and dried apples beside the brass samovar." },
        { sp: "nino", mood: ["Рум'яний затишок", "Rosy Steam Glow"], em: "♨️", uk: "«Ох, батоно Петре, ваша північна кедрова баня з віником — майже рідна сестра наших тбіліських сірчаних лазень в Абанотубані! Пушкін колись писав, що нічого розкішнішого за тифліські лазні в житті не бачив!»", en: "\"Oh, Batono Petro, your northern cedar banya with birch *veniki* is true kin to Tbilisi's domed sulfur baths in Abanotubani! Pushkin himself wrote he never knew luxury higher than a Tiflis bathhouse!\"" },
        { sp: "nino", mood: ["Щирий тост", "Heartfelt Toast"], em: "💗", uk: "Вона простягає мені гарячу склянку у срібному підскляннику, і від її вологого темного волосся пахне березовим листом і медом: «Там мама вчила мене: гаряча вода змиває втому з тіла, а щира розмова з дорогою людиною — змиває страх із душі».", en: "Handing me a steaming silver-holder glass, her damp dark curls smelling of birch leaf and wild honey, she softens: \"Mama always told me: hot steam washes weariness off the body, and honest quiet beside someone dear washes fear off the soul.\"" }
      ],
      promptUk: "Як провести тихий вечір після пари з Ніно?", promptEn: "How do you share the quiet cedar-steam evening with Nino?",
      c1: ["💗 Накинути їй на плечі теплий плед і цокнутися чаєм із чебрецем за майбутню поїздку до Тбілісі удвох", "💗 Drape a warm wool throw around her shoulders & clink thyme-tea glasses to visiting Tbilisi together", "Ніно +14💗 | Підозра -4%", "Nino +14💗 | Suspicion -4%"], e1: { suspicion: -4 },
      c2: ["🍯 Пригостити її липовим медом і послухати легенду про сокола й теплі джерела Тбілісі", "🍯 Share wild linden honey & listen to her legend of King Vakhtang's falcon and Tbilisi's hot springs", "Ніно +12💗 | Честь +5", "Nino +12💗 | Dignity +5"], e2: { dignity: 5 },
      c3: ["Позіхнути й почати переглядати робочі таблиці просто в передбаннику.", "Yawn and pull out reactor tables right in the anteroom."],
      warm: [
        { sp: "nino", mood: ["Лагідна дрімота", "Dreamy Contentment"], uk: "Сонно примружившись від тепла й медового чаю, Ніно торкається моїх пальців: «Здається, вперше за всю війну мені по-справжньому тепло аж до кінчиків пальців, Петре».", en: "Blinking sleepily in the honeyed cedar warmth, Nino brushes my fingers: \"For the first hour since the war began, Petro, I feel warm clear down to my bones.\"" }
      ],
      cold: ["Ніно зітхає, дивлячись на твої папери: «Навіть у бані ти приніс із собою шарашку, Петре...»", "Nino sighs at your paperwork: \"Even into the cedar steam you dragged the prison lab, Petro...\""]
    },
    {
      char: "nino", venue: "river", bg: "river", music: "summer",
      chUk: "РІЧКА ЧУСОВА • ЧОВЕН ПІД ПЛАКУЧИМИ БЕРЕЗАМИ", chEn: "CHUSOVAYA RIVER • ROWBOAT BENEATH WEEPING BIRCHES",
      beats: () => [
        { pm: ["Літній весляр", "Summer Oarsman"], uk: "Літнє сонце золотить бірюзовий поворот Чусової. Я виводжу дерев'яний човен у тиху заводь під плакучими березами, а Ніно на кормі плете віночок із білої конюшини й розкладає свіжий лаваш із тархуном.", en: "June sunshine gilds the turquoise bend of the Chusovaya River. Rowing our wooden skiff beneath trailing birch boughs, I watch Nino weave white clover blossoms beside fresh lavash and tarragon herbs." },
        { sp: "nino", mood: ["Сонячна гармонія", "Sunlit Bliss"], em: "🌻", uk: "«Поглянь на ці скелі над водою, батоно Петре! Зелені сосни, стрімкий потік і синє небо — клянуся, це точнісінько як ущелина Кури під Боржомі в червні!»", en: "\"Look up at those limestone cliffs above the current, Batono Petro! Emerald pines, swift water, sky without a cloud—I swear it looks just like the Kura gorge near Borjomi in June!\"" },
        { sp: "nino", mood: ["Ніжне одкровення", "Soft Confession"], em: "💗", uk: "Вона нахиляється вперед у човні й обережно приміряє конюшиновий вінок мені на чоло, сміючись очима: «Ми витримали ту нескінченну зиму, Петре! І знаєш чому? Бо навіть у найтемніший січень ми знали, для кого бережемо своє літо».", en: "Leaning forward across the thwart, she crowns my brow playfully with clover blossoms, brown eyes shining: \"We outlasted that endless winter, Petro! Because even in darkest January, we knew whom we were saving our summer for.\"" }
      ],
      promptUk: "Як відповісти Ніно посеред сонячного річкового плеса?", promptEn: "How do you answer Nino on the sunlit river bend?",
      c1: ["💗 Поцілувати її теплу долоню над веслами й вплести їй у темні кучері блакитну незабудку з берега", "💗 Kiss her warm palm across the oars & tuck a riverside forget-me-not into her dark curls", "Ніно +15💗", "Nino +15💗"],
      c2: ["🏞️ Пірнути разом у кришталеву гірську воду, а потім сушитися на теплому камені за лавашем і чаєм", "🏞️ Dive together into the crystal mountain shallows & dry off on sun-warmed boulders over tea", "Ніно +12💗 | Честь +5", "Nino +12💗 | Dignity +5"], e2: { dignity: 5 },
      c3: ["Зняти вінок і буркнути, що від сонця болить голова.", "Pull off her clover wreath and grumble about sun glare."],
      warm: [
        { sp: "nino", mood: ["Безхмарне щастя", "Cloudless Joy"], uk: "Опустивши пальці в прохолодну течію поруч із моїми, Ніно тихо співає над водою аж до вечірньої зорі.", en: "Trailing her fingers through the cool current beside mine, Nino hums softly across the sunlit water until evening's first star." }
      ],
      cold: ["Ніно мовчки опускає вінок у воду, дивлячись, як течія відносить його геть.", "Quietly Nino sets the clover crown onto the river, watching the current carry it away."]
    }
  ].forEach(regClassicDate);
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  function regClassicDate(d) {
    const id = `date_${d.char}_${d.venue}`;
    window.STORY_SCENES[id] = {
      chapter: () => L(d.chUk, d.chEn),
      bg: d.bg,
      music: d.music,
      item: d.item || null,
      clearStage: true,
      lines: (st) => d.beats(st).map((b) => ({
        bg: d.venue === "park" ? (st.week >= 21 ? "river" : "skating") : (b.bg || undefined),
        item: b.item !== undefined ? b.item : undefined,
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
          effects: Object.assign({ affection: { [d.char]: 13 }, noRivalry: true }, d.e1 || {}),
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
          tag: L("Нетактовність (-9💗)", "Tactless Misstep (-9💗)"),
          effects: { affection: { [d.char]: -9 }, resentment: { [d.char]: 1 }, noRivalry: true },
          next: `${id}_cold`
        }
      ]
    };
    window.STORY_SCENES[`${id}_warm`] = {
      bg: d.bg,
      music: "tender",
      lines: (st) => d.warm.map((b) => ({
        bg: d.venue === "park" ? (st.week >= 21 ? "river" : "skating") : undefined,
        speaker: b.sp || undefined,
        stage: { center: { char: d.char, mood: L(b.mood[0], b.mood[1]), emote: "💗" } },
        text: L(b.uk, b.en)
      })),
      next: "week_end_step"
    };
    window.STORY_SCENES[`${id}_cold`] = {
      bg: d.bg,
      music: "tension",
      lines: (st) => [{
        bg: d.venue === "park" ? (st.week >= 21 ? "river" : "skating") : undefined,
        speaker: d.char,
        stage: { center: { char: d.char, mood: L("Прихована образа", "Quiet Hurt"), emote: "❄️" } },
        text: L(d.cold[0], d.cold[1])
      }],
      next: "week_end_step"
    };
  }

  // ===========================================================================
  // 2. ASPIRANT GENA PYATAKOV × 6 CLASSIC VENUES
  // ===========================================================================
  [
    {
      char: "gena", venue: "cafe", bg: "cafe", music: "jazz", item: "plombir",
      chUk: "КАФЕ «МОРОЗИВО» • ПЕРША СРІБНА КРЕМАНКА ГЕНИ", chEn: "CAFÉ 'MOROZHENOYE' • GENA'S VERY FIRST PLOMBIR COUPE",
      beats: () => [
        { pm: ["Тепла іронія", "Gentle Amusement"], uk: "За мармуровим столиком кафе «Морозиво» Гена спершу бундючно складає руки на грудях: «Солодке розхолоджує сіру речовину мозку, Петре! Справжні теоретики п'ють лише міцний чай без цукру!»", en: "At a marble corner table in Café 'Morozhenoye', Gena folds his arms with stiff grad-student bravado: \"Pastry dulls the cerebral cortex, Petro! Serious theorists drink unsweetened black tea!\"" },
        { sp: "gena", mood: ["Широко розплющені очі!", "Wide-Eyed Wonder!"], em: "🍨", uk: "Та щойно буфетниця ставить перед ним високу срібну креманку вершкового пломбіру з вишневим варенням і два шоколадні еклери, уся його наукова суворість розсипається за одну секунду!", en: "Then the waitress sets down a frosted silver coupe of vanilla plombir drizzled in sour-cherry preserves beside two chocolate éclairs—and every molecule of Gena's austerity evaporates on contact!" },
        { sp: "gena", mood: ["Щире зізнання", "Shy Confession"], em: "🕯️", uk: "Відкусивши ложечку, він раптом замовкає й червоніє до вух: «У Дніпропетровську наш дитбудинок водили строєм повз точно таку вітрину з мереживними фіранками... Ми з хлопцями притискали носи до скла й сперечалися, який смак у морозива в металевих вазочках. Я... вперше в житті сиджу всередині, Петре».", en: "After one slow spoonful he goes quiet, ears turning scarlet: \"Back in Dnipropetrovsk they marched our orphanage past a lace café window just like this every May Day... We boys pressed our noses to the glass arguing what ice cream out of silver goblets tasted like. Today's... my first time sitting inside, Petro.\"" }
      ],
      promptUk: "Як зробити перший похід Гени в кафе незабутнім?", promptEn: "How do you honor Gena's first real café afternoon?",
      c1: ["🍰 Непомітно посунути до нього і свій другий еклер: «За всі ті неділі за склом вітрини, Гено — сьогодні все меню твоє».", "🍰 Quietly slide your second chocolate éclair onto his plate: 'For every childhood Sunday outside the glass, Gena—today the whole tray is yours.'", "Гена +15💗", "Gena +15💗"],
      c2: ["☕ Підняти чашку гарячого чаю за його майбутню монографію, розмовляючи з ним як із рівним колегою", "☕ Raise a porcelain teacup to his first future monograph, treating him like a true equal salon colleague", "Гена +12💗 | Бімба +4%", "Gena +12💗 | Bimba +4%"], e2: { bimba: 4 },
      c3: ["Посміятися: «То ти у двадцять три роки еклера не бачив?»", "Snicker: 'Twenty-three years old and you've never eaten an éclair?'"],
      warm: [
        { sp: "gena", mood: ["Сяючий рум'янець", "Glowing Happiness"], uk: "Гена ховає щасливу посмішку за чашкою, але його зелені очі світяться: «Смачніше у сто разів, ніж ми тоді вигадували за вітриною. Бо я тут із тобою».", en: "Gena hides a shy grin behind his teacup, olive-green eyes shining: \"A hundred times sweeter than we ever imagined through the glass—because I'm sitting here with you.\"" }
      ],
      cold: ["Гена відкладає срібну ложечку, більше не торкаючись десерту: «Апетит минув. Ходімо назад».", "Gena sets the silver spoon down flat, leaving the sundae untouched: \"Lost my appetite. Let's head back.\""]
    },
    {
      char: "gena", venue: "cinema", bg: "cinema", music: "tender",
      chUk: "КІНОЗАЛ БК • ФІЗИКА ПРОМЕНЯ Й ТЕПЛО В ТЕМРЯВІ", chEn: "VELVET CINEMA • PROJECTOR OPTICS & SHOULDER TO SHOULDER",
      beats: () => [
        { pm: ["Терпляча усмішка", "Fond Patience"], uk: "Перші п'ять хвилин пригодницького фільму в сьомому ряду Гена пошепки обурюється порушенням законів балістики на екрані: «Це ж абсурд, Петре! За такого кута відбиття літак уже б давно втратив підйомну силу!»", en: "Through the first five minutes of the matinee adventure reel in Row Seven, Gena whispers indignant physics critiques: \"Impossible aerodynamics, Petro! At that bank angle his wing would stall immediately!\"" },
        { mood: ["Несподівана тиша", "Sudden Hush"], em: "🎬", uk: "Та коли на екрані починається лірична сцена прощання на пероні під дощем, Гена замовкає на півслові. У сріблястій пилюці кінопроменя я бачу, як його плече нерішуче торкається мого.", en: "Then the film dissolves into a quiet railway-platform farewell in pouring rain—and Gena stops mid-sentence. In the silver dust of the projector beam, his shoulder leans tentatively against mine." },
        { sp: "gena", mood: ["Сором'язливий шепіт", "Whispered Honesty"], em: "💗", uk: "«Пробач, що я вічно бурчу про формули... Просто коли я мовчу поруч із тобою в темряві, серце стукає так голосно, ніби його чує весь сьомий ряд».", en: "\"Sorry I always babble equations... Whenever I fall quiet next to you in the dark, my heart hammers so loudly I'm afraid all of Row Seven can hear it.\"" }
      ],
      promptUk: "Як відповісти Гені в напівтемряві кінозалу?", promptEn: "How do you respond to Gena in the velvet dark?",
      c1: ["💗 Тихо знайти його руку на оксамитовому підлокітнику й стиснути до кінця фільму", "💗 Quietly find his hand on the velvet armrest and hold it warmly until the credits roll", "Гена +14💗", "Gena +14💗"],
      c2: ["✨ Легенько нахилитися до його вуха: «Залиш аеродинаміку на понеділок, Гено — сьогодні відпочивай».", "✨ Whisper warmly by his ear: 'Leave aerodynamics for Monday, Gena—tonight you're off duty.'", "Гена +11💗 | Підозра -3%", "Gena +11💗 | Suspicion -3%"], e2: { suspicion: -3 },
      c3: ["Відсунутися на край крісла: «Дивися на екран, П'ятаков».", "Shift coldly away to the far armrest: 'Eyes on the screen, Pyatakov.'"],
      warm: [
        { sp: "gena", mood: ["Спокійне щастя", "Peaceful Warmth"], uk: "Його пальці міцно тримаються за мої в темряві, і до кінця сеансу він більше не згадує жодної формули.", en: "His fingers curl tightly around mine in the dark, and for the rest of the reel not one equation crosses his mind." }
      ],
      cold: ["Гена миттєво випрямляється й ховає руки в кишені пальта до самого кінця сеансу.", "Gena stiffens at once, burying both hands deep inside his coat pockets till the lights come up."]
    },
    {
      char: "gena", venue: "town", bg: "tram", music: "jazz",
      chUk: "БУКІНІСТ ЗАРІЧНОГО • ЗОРЯНИЙ АТЛАС 1898 РОКУ", chEn: "STREETCAR & BOOKSHOP • THE 1898 STAR ATLAS",
      beats: () => [
        { pm: ["Спостережливість наставника", "Quiet Notice"], uk: "Зійшовши з червоного трамвая №4 біля тісної крамнички старого букініста, я помічаю, як Гена завмирає біля полиці з потертим синім томом *«Атласу зоряного неба»* 1898 року з мідними гравюрами сузір'їв.", en: "Stepping off Crimson Streetcar No. 4 into Zarechny-404's cramped secondhand bookshop, I catch Gena frozen before a worn blue 1898 *Celestial Star Atlas* filled with copperplate constellation engravings." },
        { sp: "gena", mood: ["Дитяча мрія", "Boyhood Dream"], em: "🌟", uk: "Він обережно гортає сторінку кінчиками пальців і зітхає, побачивши ціну олівцем: «Такий самий атлас був у шкільного вчителя фізики в Дніпрі... Він дозволяв мені дивитися гравюри п'ять хвилин після уроків, якщо я вимию всі парти в класі. Саме через ці карти туманностей я й захотів стати фізиком».", en: "Turning a tissue-guarded plate with reverent fingertips, he sighs at the penciled price: \"Our night-school teacher by the Dnipro owned this exact edition... He let me look at the engravings for five minutes whenever I scrubbed every desk in the classroom. Those nebula plates were why I fell in love with physics.\"" }
      ],
      promptUk: "Що зробити в букіністичній крамничці?", promptEn: "What do you do inside the antiquarian bookshop?",
      c1: ["📕 Таємно викупити зоряний атлас у букініста й покласти Гені в руки вже у трамваї з дарчим підписом!", "📕 Secretly buy the 1898 Star Atlas while he checks another shelf & press it inscribed into his hands aboard the streetcar!", "Гена +16💗 | Честь +6", "Gena +16💗 | Dignity +6"], e1: { dignity: 6 },
      c2: ["🥨 Купити гарячих булочок із маком на зворотному шляху й послухати його мрії про повоєнну астрофізику", "🥨 Buy hot poppy-seed buns for the tram ride back & listen to his dreams of post-war astrophysics", "Гена +12💗 | Бімба +4%", "Gena +12💗 | Bimba +4%"], e2: { bimba: 4 },
      c3: ["Хмикнути, що старі дореволюційні атласи — макулатура.", "Scoff that nineteenth-century star atlases are obsolete wastepaper."],
      warm: [
        { sp: "gena", mood: ["Онімілий від щастя", "Speechless Joy"], uk: "У червоному трамваї Гена притискає синій том до грудей так бережно, наче святиню, ледь стримуючи вологу в очах: «Мені ще ніхто в житті не дарував книжок, Петре... Ніколи».", en: "On the rattling streetcar bench Gena cradles the blue volume to his chest, blinking hard: \"Nobody in my entire life ever bought me a book of my own, Petro... Never once.\"" }
      ],
      cold: ["Гена мовчки зачиняє атлас і ставить його на найдальшу полицю: «Так. Звісно, макулатура».", "Gena shuts the atlas silently and slides it back onto the top shelf: \"Right. Waste paper, of course.\""]
    },
    {
      char: "gena", venue: "park", bg: "skating", music: "comedy",
      chUk: "КОВЗАНКА НА СТАВКУ • ДНІПРОВСЬКИЙ ВІРАЖ", chEn: "LANTERN SKATING RINK • DNIPRO ICE & LAUGHTER",
      beats: (st) => [
        { pm: ["Приємне здивування", "Pleasant Surprise"], uk: st.week >= 21 ? "На сосновій кручі над весняною річкою Гена без піджака підставляє обличчя теплому вітру під вечірніми ліхтарями." : "На льоду міського ставка Гена несподівано виявляється віртуозом — розганяється на старих «снігурках», закладає лихий дніпровський віраж... і з розгону влітає просто в кучугуру пухкого снігу!", en: st.week >= 21 ? "High on the lantern-lit pine bluff above the spring current, Gena unbuttons his coat collar and breathes the warm evening breeze." : "Out on the frozen millpond Gena proves a natural speed-skater—carving a daring Dnipro crossover turn on borrowed blades before launching headfirst into a soft snowbank!" },
        { sp: "gena", mood: ["У снігу й регоче!", "Snow-Covered Laughter!"], em: "❄️", uk: st.week >= 21 ? "«Дивися, як далеко видно звідси, Петре! Уперше за цілий рік у мене в голові тиша замість шуму формул — і так легко дихати!»" : "Виринаючи зі снігу зі сніжинками у світлому чубі, Гена замість звичної злості раптом заливається щирим хлоп'ячим сміхом: «Ха-ха! Забув поправку на тертя уральського льоду! Подай руку, професоре!»", en: st.week >= 21 ? "\"Look how far the horizon opens from up here, Petro! For the first evening all year my head isn't buzzing with anxieties—only quiet air!\"" : "Popping out with snow powdering his blonde hair, instead of bristling with wounded pride Gena bursts into pure boyish laughter: \"Haha! Forgot the friction coefficient of Ural ice! Give me a hand, Professor!\"" }
      ],
      promptUk: "Як продовжити прогулянку під ліхтарями з Геною?", promptEn: "How do you share the lantern-lit evening with Gena?",
      c1: ["💗 Струсити сніг із його чуба, закутати своїм шарфом і піти попідруки під соснами", "💗 Brush the snow gently from his hair, wrap half your scarf around his neck & stroll arm-in-arm", "Гена +14💗", "Gena +14💗"],
      c2: ["⛸️ Влаштувати веселий забіг наввипередки до далекого ліхтаря і відсвяткувати гарячим збитнем", "⛸️ Race him playfully to the far pine lantern & warm up over steaming honeyed tea", "Гена +12💗 | Честь +4", "Gena +12💗 | Dignity +4"], e2: { dignity: 4 },
      c3: ["Прочитати нудну нотацію про необережність і травматизм.", "Deliver a cold lecture on carelessness and twisted ankles."],
      warm: [
        { sp: "gena", mood: ["Теплий рум'янець", "Warm & Carefree"], uk: "Притискаючись до мого плеча у спільному шарфі, Гена усміхається: «Із тобою я ніби вперше дозволив собі бути просто двадцятитрирічним хлопцем, Петре».", en: "Tucked close inside half my scarf, Gena smiles softly: \"Beside you I finally get to feel twenty-three instead of eighty, Petro.\"" }
      ],
      cold: ["Усмішка сходить із обличчя Гени; він мовчки обтрушує рукави й плентається позаду.", "Gena's laughter dies at once; brushing off his sleeves silently, he walks two paces behind."]
    },
    {
      char: "gena", venue: "banya", bg: "banya", music: "tender", item: "venik",
      chUk: "КЕДРОВА БАНЯ • БЕЗ ХАЛАТА Й БЕЗ БРОНІ", chEn: "CEDAR BANYA • NO LAB COAT, NO ARMOR",
      beats: () => [
        { pm: ["Спокій після пари", "Post-Steam Calm"], uk: "Після гарячої кедрової пари й березового віника Гена сидить у передбаннику розчервонілий, із мокрим скуйовдженим волоссям, потягуючи холодний хлібний квас із олов'яного кухля.", en: "Fresh from 100°C cedar steam and fragrant birch *veniki*, Gena sits glowing rosy in the anteroom, damp blonde hair tousled as he sips cold dark bread kvass." },
        { sp: "gena", mood: ["Розморена відвертість", "Disarmed Honesty"], em: "♨️", uk: "«Фух... уся пиха випарувалася разом із третім ковшем води на каміння, Петре, — тихо сміється він. — Знаєш, білий лабораторний халат для мене як обладунок. А тут сиджу поруч із тобою без жодних регалій — і мені так спокійно, ніби ми знайомі сто років».", en: "\"Phew... every drop of my academic ego evaporated on the third ladle over the stones, Petro,\" he chuckles softly. \"Usually my white lab coat feels like armor. Sitting here beside you with zero titles between us... I haven't felt this safe in my life.\"" }
      ],
      promptUk: "Що відповісти Гені за гарячим чаєм у передбаннику?", promptEn: "How do you answer Gena in the warm cedar anteroom?",
      c1: ["💗 Налити йому липового чаю з медом і лагідно торкнутися його плеча: «Мені ти дорогий без жодних халатів і теорем, Гено».", "💗 Pour him honeyed linden tea & rest a warm hand on his shoulder: 'You matter to me without a single theorem or title, Gena.'", "Гена +15💗", "Gena +15💗"],
      c2: ["🌿 Поділитися з ним веселими студентськими історіями про те, як сам колись губився на іспитах у Києві", "🌿 Share funny stories of your own student blunders in Kyiv so he knows even mentors started human", "Гена +12💗 | Підозра -3%", "Gena +12💗 | Suspicion -3%"], e2: { suspicion: -3 },
      c3: ["Почати екзаменувати його з квантової електродинаміки просто в лазні.", "Quiz him sharply on quantum electrodynamics right on the banya bench."],
      warm: [
        { sp: "gena", mood: ["Тиха вдячність", "Deep Peace"], uk: "Гена заплющує очі, прихиляючись до теплої кедрової стіни поруч зі мною: «Запам'ятаю цей вечір назавжди, Петре».", en: "Closing his eyes against the fragrant cedar planks beside me, Gena murmurs: \"I'm keeping this evening forever, Petro.\"" }
      ],
      cold: ["Гена зітхає й напружується: «Навіть тут залік... Добре, слухайте формулу».", "Gena tenses up with a quiet sigh: \"Even here it's an oral exam... Fine, here's the formula.\""]
    },
    {
      char: "gena", venue: "river", bg: "river", music: "summer",
      chUk: "РІЧКА ЧУСОВА • СІМ СТРИБКІВ ПЛОСКОГО КАМІНЦЯ", chEn: "CHUSOVAYA RIVER • SEVEN SKIPS ACROSS SUNLIT WATER",
      beats: () => [
        { pm: ["Літній спокій", "Sunlit Ease"], uk: "На сонячній піщаній косі Чусової Гена закачує рукави сорочки й пускає плоский річковий камінець по бірюзовій гладі — раз, два... цілих сім сонячних кіл на воді!", en: "Along a sunlit gravel bar of the Chusovaya River, Gena rolls up his shirtsleeves and sends a flat slate stone skimming—one, two... seven glittering rings across the turquoise bend!" },
        { sp: "gena", mood: ["Сонячна посмішка", "Sunlit Grin"], em: "🏞️", uk: "«Сім стрибків — як у дитинстві на плавнях Дніпра! Сідай у човен, Петре — сьогодні веслую я! Відвезу тебе в тиху вербову затоку, де чути тільки пташок і воду!»", en: "\"Seven skips—just like summer backwaters on the Dnipro! Climb into the skiff, Petro—today I'm rowing you into the quietest willow cove on the river!\"" }
      ],
      promptUk: "Як провести сонячний вечір у човні з Геною?", promptEn: "How do you spend the golden afternoon afloat with Gena?",
      c1: ["💗 Відкинутися на кормі, опустити руку у воду й дивитися на нього з теплом: «Вези хоч на край світу, Гено».", "💗 Lean back lazily trailing your hand in the cool current, smiling warmly at him: 'Row us wherever you please, Gena.'", "Гена +15💗", "Gena +15💗"],
      c2: ["🌻 Скупатися разом у чистій гірській воді й розділити на березі хліб і лісові суниці", "🌻 Swim together in the clear mountain river & share wild strawberries on the warm riverbank", "Гена +13💗 | Честь +5", "Gena +13💗 | Dignity +5"], e2: { dignity: 5 },
      c3: ["Критикувати його техніку веслування кожну хвилину.", "Nitpick his oar stroke every thirty seconds."],
      warm: [
        { sp: "gena", mood: ["Літня ніжність", "Golden Contentment"], uk: "У зеленій тіні верб Гена кидає весла й сідає поруч, щасливий і засмаглий: «Виявляється, літо існує насправді, Петре».", en: "Shipping the oars beneath trailing green willows, sun-warmed Gena sits close beside me: \"Turns out real summer still exists in this world, Petro.\"" }
      ],
      cold: ["Гена похмуро мовчить над веслами й повертає човен назад до причалу.", "Falling silent over the oars, Gena turns the skiff stiffly back toward the pier."]
    },

    // =========================================================================
    // 3. DR. RAJESH "RAJ" CHATTERJEE × 6 CLASSIC VENUES
    // =========================================================================
    {
      char: "rajesh", venue: "cafe", bg: "cafe", music: "jazz", item: "plombir",
      chUk: "КАФЕ «МОРОЗИВО» • ПЛОМБІР У МІНУС ДВАДЦЯТЬ П'ЯТЬ", chEn: "CAFÉ 'MOROZHENOYE' • ICE CREAM AT MINUS TWENTY-FIVE",
      beats: () => [
        { pm: ["Культурний обмін", "Cosmopolitan Wit"], uk: "У кафе «Морозиво» двометровий д-р Раджеш із дитячим захватом дивиться крізь кругле скло окулярів на срібну креманку пломбіру, поки за вікном мете хуртовина.", en: "Inside Café 'Morozhenoye', six-foot-three Dr. Rajesh gazes behind his round spectacles in delighted disbelief at a silver coupe of frozen plombir while a blizzard howls past the window." },
        { sp: "rajesh", mood: ["Щирий подив!", "Joyful Wonder!"], em: "🍨", uk: "«Петре, ви східні слов'яни — найвідважніші люди у Всесвіті! Надворі мінус двадцять п'ять, а ви їсте заморожені вершки для зігріву! А дозволь-но я додам дрібку мого калькуттського кардамону у наш чайник — вийде справжній бенгальський десерт *кульфі*!»", en: "\"Petro, northern peoples are the bravest mortals alive! Minus twenty-five outside, and you order frozen cream for comfort! Permit me to drop two crushed Calcutta cardamom pods into our teapot—together with vanilla cream it tastes straight out of a Bengali *kulfi* parlor!\"" },
        { sp: "rajesh", mood: ["Тепла ностальгія", "Kolkata Memory"], em: "☕", uk: "За духмяним чаєм він тихо розповідає про гамірний *Indian Coffee House* на Коледж-стріт у Калькутті, де студенти, поети й фізики сперечалися за однією чашкою кави по шість годин під шум мусонної зливи.", en: "Over fragrant tea he speaks fondly of Calcutta's legendary *Indian Coffee House* on College Street—where physicists, poets, and dreamers debated six hours over one cup while monsoon rain drummed the shutters." }
      ],
      promptUk: "Про що продовжити розмову з Раджешем у затишному кафе?", promptEn: "How do you continue your café afternoon with Dr. Rajesh?",
      c1: ["☕ Розпитати його про студентські вечори на Коледж-стріт і пообіцяти колись випити там кави удвох", "☕ Ask all about College Street's poets and physicists & vow to share a table there with him someday", "Раджеш +14💗", "Rajesh +14💗"],
      c2: ["🍰 Пригостити буфетницю щіпкою кардамону й влаштувати дегустацію київських та бенгальських солодощів", "🍰 Charm the waitress with his cardamom blend & trade memories of Kyiv cake shops and Bengali sweets", "Раджеш +12💗 | Підозра -3%", "Rajesh +12💗 | Suspicion -3%"], e2: { suspicion: -3 },
      c3: ["Холодно сказати, щоб не привертав уваги іноземними спеціями.", "Tell him coldly to stop drawing attention with foreign spices."],
      warm: [
        { sp: "rajesh", mood: ["Сонце в очах", "Warm Sunshine"], uk: "Раджеш торкається моєї руки через мармуровий столик: «Із тобою навіть маленьке уральське кафе стає ширшим за цілий світ, Петре».", en: "Rajesh's warm hand brushes mine across the marble table: \"With you across the table, Petro, one tiny Ural café feels wider than empires.\"" }
      ],
      cold: ["Раджеш тихо ховає коробочку зі спеціями в кишеню, і його посмішка блідне.", "Quietly tucking his spice tin away, Rajesh lets his bright smile dim."]
    },
    {
      char: "rajesh", venue: "cinema", bg: "cinema", music: "tender",
      chUk: "КІНОЗАЛ БК • ПОЕЗІЯ СВІТЛА Й ТІНІ", chEn: "VELVET CINEMA • SANTINIKETAN & SILVER SHADOWS",
      beats: () => [
        { pm: ["Естетична бесіда", "Shared Artistry"], uk: "У сьомому ряду оксамитового кінозалу Раджеш дивиться музичну кінострічку з такою щирою, світлою увагою, що срібне світло екрана м'яко грає на скельцях його окулярів.", en: "Seated beside me in Row Seven of the velvet cinema, Rajesh watches the musical film with luminous absorption, silver screenlight dancing across his round glasses." },
        { sp: "rajesh", mood: ["Тихе захоплення", "Poetic Reflection"], em: "🎬", uk: "«Поглянь, як світло ліпить обличчя в темряві, Петре... Коли я був юнаком, ми їздили до Шантінікетана — школи Рабіндраната Тагора просто неба під манговими деревами, де вистави грали при світлі олійних світильників. Мистецтво завжди нагадує людям, що у них є душа».", en: "\"See how light sculpts a human face out of darkness, Petro... As a student I visited Santiniketan—Tagore's open-air school beneath mango trees, where plays were staged by clay oil lamps. Art exists so human beings remember they possess a soul.\"" }
      ],
      promptUk: "Як розділити цей кіновечір із Раджешем?", promptEn: "How do you share the cinema hush with Dr. Rajesh?",
      c1: ["💗 Спертися плечем об його тепле надійне плече й тихо взяти його за руку в напівтемряві", "💗 Rest your shoulder against his warm steady frame & slip your hand quietly into his in the dark", "Раджеш +14💗", "Rajesh +14💗"],
      c2: ["🎭 Пошепки розповісти йому про київський театр «Березіль» Леся Курбаса — споріднену душу Шантінікетана", "🎭 Whisper back the story of Les Kurbas's avant-garde Ukrainian 'Berezil' theater—kin to Santiniketan", "Раджеш +13💗 | Самвидав +1", "Rajesh +13💗 | Samizdat +1"], e2: { samizdat: 1 },
      c3: ["Позіхнути й сказати, що театр і кіно — порожня трата часу для фізика.", "Yawn that theater and cinema are pointless distractions for physicists."],
      warm: [
        { sp: "rajesh", mood: ["Ніжна близькість", "Steady Warmth"], uk: "Його велика тепла долоня лагідно огортає мої пальці в темряві залу: «Курбас і Тагор точно потоваришували б, Петре — як ми з тобою».", en: "His warm palm enfolds my fingers gently in the dark hall: \"Kurbas and Tagore would have recognized each other at once, Petro—just as we did.\"" }
      ],
      cold: ["Раджеш чемно відсувається на своє крісло, заглиблюючись у тишу до кінця фільму.", "Rajesh shifts politely back to his own armrest, falling thoughtfully silent until the lights rise."]
    },
    {
      char: "rajesh", venue: "town", bg: "tram", music: "comedy", item: "oranges",
      chUk: "ЧЕРВОНИЙ ТРАМВАЙ №4 • ПАПЕРОВИЙ ЛОТОС ДЛЯ ДИТИНИ", chEn: "CRIMSON STREETCAR NO. 4 • THE PAPER LOTUS BOAT",
      beats: () => [
        { pm: ["Тепла посмішка", "Warm Observation"], uk: "У червоному трамваї Зарічного-404 пасажири спершу з подивом поглядають на високого смаглявого індійського джентльмена у смугастому шарфі, а маленька дівчинка навпроти раптом починає плакати через загублену рукавичку.", en: "Aboard Crimson Streetcar No. 4 bundled townsfolk stare curiously at the tall dark-skinned Bengali gentleman—until a small bundled girl opposite begins crying over a lost mitten." },
        { sp: "rajesh", mood: ["Лагідний чарівник", "Gentle Magician"], em: "🪷", uk: "За десять секунд Раджеш складає зі старого трамвайного квитка витончений паперовий кораблик-лотос, дарує малій разом із золотистою мандаринкою з кишені — і весь вагон враз теплішає й усміхається!", en: "In ten deft folds Rajesh turns a spare paper transfer slip into an exquisite lotus-boat, offering it to the toddler alongside a bright tangerine—and instantly the entire frosty tramcar melts into smiles!" },
        { sp: "rajesh", mood: ["Спогад про сестру", "Family Memory"], em: "✨", uk: "Сідаючи назад поруч зі мною, він тихо каже: «Точно такі кораблики я складав своїй молодшій сестрі Ананії, коли ми пускали їх у калюжі під час мусону в Калькутті... Як добре бачити мирних людей без конвою, Петре».", en: "Settling back beside me, he murmurs softly: \"I folded lotus-boats just like that for my little sister Ananya whenever monsoon puddles flooded our lane in Calcutta... How healing it is to ride among ordinary families for an hour, Petro.\"" }
      ],
      promptUk: "Як продовжити прогулянку містом із Раджешем?", promptEn: "How do you continue your streetcar outing with Dr. Rajesh?",
      c1: ["🪷 Попросити його навчити тебе складати бенгальський паперовий лотос просто на лавці трамвая", "🪷 Ask him to guide your fingers in folding a Bengali paper lotus right there on the wooden tram bench", "Раджеш +14💗", "Rajesh +14💗"],
      c2: ["🍊 Купити на ринку цілий кульок мандаринів і гарячих пиріжків для вашої вечірньої розмови про його родину", "🍊 Pick up warm market buns and tangerines together while listening to stories of his sister in Kolkata", "Раджеш +12💗 | Честь +5", "Rajesh +12💗 | Dignity +5"], e2: { dignity: 5 },
      c3: ["Набурмоситися, що він привертає зайву увагу пасажирів.", "Scowl that he's drawing too much attention from townsfolk."],
      warm: [
        { sp: "rajesh", mood: ["Щасливий дотик", "Warm Touch"], uk: "Направляючи мої пальці над паперовою квіткою, Раджеш сміється тихо й ніжно: «У тебе вийшов ідеальний лотос, мій друже. Збережу його в своєму щоденнику».", en: "Guiding my fingers fold by fold over the tiny paper blossom, Rajesh laughs softly: \"A flawless lotus, my dear Petro. I'm pressing this one straight into my journal.\"" }
      ],
      cold: ["Раджеш тихо киває й дивиться у замерзле вікно трамвая до кінця маршруту.", "Rajesh nods quietly, turning his gaze out the frosted tram window for the rest of the line."]
    },
    {
      char: "rajesh", venue: "park", bg: "skating", music: "comedy",
      chUk: "КОВЗАНКА НА СТАВКОМ • СИН БЕНГАЛІЇ НА ЛЬОДУ", chEn: "MILLPOND SKATING RINK • A SON OF BENGAL ON STEEL BLADES",
      beats: (st) => [
        { pm: ["Захоплення сміливістю", "Affectionate Awe"], uk: st.week >= 21 ? "Під вечірніми соснами над річкою Раджеш із насолодою вдихає теплий смолистий вітер весни під гірляндами ліхтарів." : "Видовище, гідне літописів фізики: двометровий уродженець тропічної Калькутти вперше в житті зашнурував сталеві ковзани й відважно виходить на лід міського ставка!", en: st.week >= 21 ? "Beneath the lantern-lit pines above the thawed valley, Rajesh inhales the warm resinous dusk with serene delight." : "A sight worthy of the annals of physics: a six-foot-three son of tropical Calcutta has strapped steel ice-skates onto his boots for the first time in his life and stepped bravely onto the frozen pond!" },
        { sp: "rajesh", mood: ["Весела фізика льоду!", "Joyful Ice Physics!"], em: "⛸️", uk: st.week >= 21 ? "«Запах мокрих сосен після дощу нагадує передгір'я Дарджилінгу, Петре! Іти поруч із тобою цією стежкою — чиста поезія!»" : "«Ого-го, Петре! Коефіцієнт тертя прямує до абсолютного нуля — за другим законом Ньютона я зараз не зупинюся до самого Свердловська! Тримай мене!»", en: st.week >= 21 ? "\"Wet pine needles at dusk smell almost of the Darjeeling foothills, Petro! Walking beside you under these lanterns is pure poetry!\"" : "\"Good heavens, Petro! Friction approaches absolute zero—by Newton's First Law I shan't stop gliding until Sverdlovsk! Hold my hands!\"" },
        { sp: "rajesh", mood: ["Сміх під снігом", "Snowflake Laughter"], em: "💗", uk: "Міцно тримаючись за обидві мої руки, Раджеш сміється так заразливо під падаючим снігом, що сніжинки тануть на його віях.", en: "Holding fast to both my hands, Rajesh laughs so warmly beneath drifting snowflakes that winter itself seems ten degrees milder." }
      ],
      promptUk: "Як повести Раджеша під вогниками парку?", promptEn: "How do you guide Dr. Rajesh beneath the park lanterns?",
      c1: ["💗 Тримати його за обидві руки обличчям до обличчя й плавно вести в такт вальсу під падаючим снігом", "💗 Hold both his hands face-to-face, guiding him smoothly in time to the lantern waltz through falling snow", "Раджеш +15💗", "Rajesh +15💗"],
      c2: ["☕ Після кола на льоду зігрітися гарячим чаєм на лавці під соснами, обгорнувшись одним теплим пледом", "☕ Warm up afterward on a snow-dusted pine bench sharing hot spiced tea from one thermos cup", "Раджеш +12💗 | Підозра -3%", "Rajesh +12💗 | Suspicion -3%"], e2: { suspicion: -3 },
      c3: ["Відпустити руки на слизькому місці заради глузливого жарту.", "Let go abruptly on slick ice just to laugh when he stumbles."],
      warm: [
        { sp: "rajesh", mood: ["Ніжне тепло", "Glowing Closeness"], uk: "Не випускаючи моїх рук, Раджеш тихо усміхається: «У Калькутті мені ніхто не повірить, що я танцював на замерзлій воді — і був абсолютно щасливий».", en: "Still holding my hands warmly, Rajesh whispers: \"Nobody in Calcutta will ever believe I danced across frozen water—and never felt happier.\"" }
      ],
      cold: ["Раджеш ледве втримує рівновагу біля бортика й сумно хитає головою: «Жорстокий жарт, друже».", "Catching the wooden rail awkwardly, Rajesh shakes his head with quiet hurt: \"An unkind jest, my friend.\""]
    },
    {
      char: "rajesh", venue: "banya", bg: "banya", music: "tender", item: "venik",
      chUk: "КЕДРОВА БАНЯ • ПЕРЕДЧУТТЯ ТРАВНЕВОГО МУСОНУ", chEn: "CEDAR BANYA • LIKE MAY BEFORE THE MONSOON",
      beats: () => [
        { pm: ["Братній релакс", "Steam Sanctuary"], uk: "Там, де уральські сибіряки кряхтять від стоградусної пари на верхній полиці, д-р Раджеш блаженно заплющує очі, немов повернувся додому!", en: "Where native Ural veterans gasp on the top cedar bench at a hundred degrees Celsius, Dr. Rajesh closes his eyes in sheer tropical bliss!" },
        { sp: "rajesh", mood: ["Тропічне блаженство!", "Monsoon Bliss!"], em: "♨️", uk: "«Ох, Петре, та це ж точнісінько полудень у травневій Калькутті за годину до першої мусонної грози! Додайте ще ківш евкаліптової води на каміння — я вперше за три роки відігрівся до кісток!»", en: "\"Ah, Petro, this humidity is an exact replica of Calcutta in late May one hour before the first monsoon thunderhead breaks! Pour another ladle of eucalyptus water—for the first afternoon in three years I am thawed to my marrow!\"" },
        { sp: "rajesh", mood: ["Тиха душевність", "Intimate Quiet"], em: "💗", uk: "У передбаннику без окулярів його темні очі здаються ще глибшими й лагіднішими, коли він розливає нам гарячий трав'яний чай у срібних підсклянниках.", en: "In the cedar anteroom without his spectacles, his dark eyes look doubly warm and unguarded as he pours steaming herbal tea into silver holders." }
      ],
      promptUk: "Як провести вечір після пари з Раджешем?", promptEn: "How do you share the quiet post-steam hour with Rajesh?",
      c1: ["💗 Сісти зовсім поруч на кедровій лаві й у тиші слухати шум хуртовини за вікном, зігріті спільною парою", "💗 Sit shoulder-to-shoulder on the warm cedar bench listening to snow tap the window over honeyed tea", "Раджеш +14💗 | Підозра -4%", "Rajesh +14💗 | Suspicion -4%"], e1: { suspicion: -4 },
      c2: ["🌿 Попарити його духмяним березовим віником за всіма козацькими правилами на знак пошани!", "🌿 Treat him to a proper fragrant birch-venik steam whisking in finest Ukrainian bathhouse tradition!", "Раджеш +12💗 | Честь +5", "Rajesh +12💗 | Dignity +5"], e2: { dignity: 5 },
      c3: ["Невдоволено квапити його одягатися й бігти в зону.", "Rush him irritably to get dressed and march back early."],
      warm: [
        { sp: "rajesh", mood: ["Глибокий спокій", "Serene Intimacy"], uk: "Раджеш лагідно торкається мого зап'ястка: «Виявляється, навіть посеред льодовика люди можуть створити маленьке літо одне для одного, Петре».", en: "Rajesh brushes my wrist gently: \"Even inside a glacier, Petro, two souls can build a small summer for one another.\"" }
      ],
      cold: ["Раджеш мовчки надіває окуляри й шарф: «Звісно. Не буду затримувати».", "Silently slipping his spectacles back on, Rajesh wraps his scarf: \"Of course. Let us not linger.\""]
    },
    {
      char: "rajesh", venue: "river", bg: "river", music: "summer",
      chUk: "РІЧКА ЧУСОВА • ПІСНЯ БЕНГАЛЬСЬКИХ ЧОВНАРІВ", chEn: "CHUSOVAYA RIVER • BHATIALI SONG OF THE BOATMEN",
      beats: () => [
        { pm: ["Зачарований слухач", "Spellbound Listener"], uk: "Веслуючи вздовж смарагдових скель літньої Чусової, Раджеш веде човен плавно й упевнено — як людина, що виросла біля великої води.", en: "Pulling the wooden oars along the emerald cliffs of the summer Chusovaya, Rajesh guides our skiff with the effortless grace of a man raised beside great rivers." },
        { sp: "rajesh", mood: ["Пісня над водою", "River Melody"], em: "🏞️", uk: "Коли човен входить у золоту сонячну доріжку, Раджеш стиха починає співати тягучу, неймовірно красиву мелодію бенгальських човнарів — *бхатіалі*. Його глибокий м'який баритон відлунює від уральського каменю й березових гаїв.", en: "Gliding into a ribbon of late-afternoon gold, Rajesh begins softly singing a haunting, melismatic Bengali river-boatman's song—*bhatiali*. His warm baritone echoes gently off Ural limestone and weeping birches." },
        { sp: "rajesh", mood: ["Погляд повний тепла", "Tender Gaze"], em: "💗", uk: "«Човнарі Бенгалії співають *бхатіалі*, коли течія несе їх додому на заході сонця, Петре... Сьогодні ця річка принесла мене туди, де моє серце хоче залишитися».", en: "\"Bengal's boatmen sing *bhatiali* when the evening current carries them homeward, Petro... Today this river carried me straight to where my heart belongs.\"" }
      ],
      promptUk: "Як відповісти на річкову пісню Раджеша?", promptEn: "How do you answer Rajesh's river song?",
      c1: ["💗 Відповісти йому тихим куплетом української пісні над водою і пересісти поруч із ним на одну лавку човна", "💗 Answer softly with a Ukrainian river melody & move onto the same thwart beside him as the skiff drifts", "Раджеш +15💗", "Rajesh +15💗"],
      c2: ["🌻 Причалити до квітучого лугу, заварити чай на багатті й дивитися на перші вечірні зорі у воді", "🌻 Beach the skiff at a wildflower meadow & brew campfire tea together until twilight stars mirror in the river", "Раджеш +13💗 | Честь +5", "Rajesh +13💗 | Dignity +5"], e2: { dignity: 5 },
      c3: ["Перебити пісню сухою розмовою про графік чергувань.", "Interrupt his song mid-verse with dry talk about shift schedules."],
      warm: [
        { sp: "rajesh", mood: ["Дві річки в одній", "Two Rivers One Song"], uk: "Коли українська й бенгальська мелодії стихають над теплою водою, наші долоні сходяться на борту човна без жодних слів.", en: "As Ukrainian and Bengali echoes fade together across the golden water, our hands meet silently along the gunwale." }
      ],
      cold: ["Пісня обривається на півноті; Раджеш мовчки береться за весла.", "The melody breaks mid-note; quietly Rajesh bends back to the oars."]
    }
  ].forEach(regClassicDate);
})();
