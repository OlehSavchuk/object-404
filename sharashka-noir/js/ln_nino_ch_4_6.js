// NINO KIPIANI — FULL NOVELLA-LENGTH LAB CHAPTERS 4, 5 & 6 (BILINGUAL UK / EN)
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // CHAPTER 4: THE MEMORIZED TBILISI MONOGRAPH & FRACTIONAL CRYSTALLIZATION
    // =========================================================================
    nino_ch_4: {
      chapter: () => L(
        "НІНО • РОЗДІЛ IV: СПАЛЕНА ТБІЛІСЬКА МОНОГРАФІЯ",
        "NINO • CHAPTER IV: THE MEMORIZED TBILISI MONOGRAPH"
      ),
      bg: "lab",
      music: "lab",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Опівнічна зосередженість", "Midnight Concentration"),
          text: L(
            "Середина січня затискає Об'єкт 404 у крижані лещата, а з Москви прилітає шифрограма з позначкою «Блискавка»: спеціальна комісія вимагає чистоти лантаноїдів дев'яносто дев'ять і дев'яносто вісім сотих відсотка для поглинальних стрижнів «Бімби-1» за сімдесят дві години. І саме цієї миті наші еталонні берлінські таблиці Гмеліна 1934 року дають фатальну похибку — у крижаній воді Чусової гадоліній і самарій випадають в осад разом, наче змовившись зірвати графік.",
            "Mid-January locks Object 404 in an iron vise while an urgent Moscow cipher demands 99.98% rare-earth lanthanide purity for Bimba-1's neutron-poison control rods within seventy-two hours. Worse still, our standard 1934 Berlin *Gmelin* solubility tables harbor a fatal inversion error: at near-freezing Ural river temperatures, gadolinium and samarium co-precipitate stubbornly together, threatening to wreck the entire assembly schedule."
          )
        },
        {
          sfx: "geiger",
          text: L(
            "О пів на дванадцяту ночі висока монастирська нава порожніє; лише сапфірове черенковське сяйво з підкритичного басейну мерехтить на візерунках паморозі вздовж вузьких стрілчастих вікон. Спускаючись із верхньої галереї з логарифмічною лінійкою Кравчука в нагрудній кишені, я раптом чую з третьої аналітичної ніші сухий, стрімкий перестук крейди.",
            "By 11:15 PM the vaulted monastery nave stands deserted, lit only by the faint sapphire Cherenkov shimmer from the sub-critical basin dancing across frost ferns on the lancet glass. Descending from my upper desk with Professor Kravchuk's slide rule tucked into my breast pocket, I catch the crisp, rapid *tap-scrape-click* of chalk echoing out of Analytical Alcove Three."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Стрімке натхнення", "Fierce Focus"), emote: "✏️" } },
          text: L(
            "Піднявшись навшпиньки на перевернутий снарядний ящик перед потрійною грифельною дошкою, Ніно Кіпіані дописує довгу каскадну систему рівнянь. Рукави її вовняної кофтини закочені до ліктів, бордова кахетинська стрічка у хвилястому темному волоссі припорошена білим пилом, а всі три крила дошки вкриває величний собор із сорока двох пронумерованих рядків фракційної кристалізації — без жодного розгорнутого довідника чи аркуша на столі.",
            "Balanced on tiptoe atop an overturned ammunition crate before the triple slate chalkboard, Nino Kipiani is inscribing an intricate cascade of phase equations. The sleeves of her wool cardigan are rolled to her elbows, the burgundy headband nestled in her short wavy dark bob is dusted white with chalk, and across all three panels stretches an astonishing cathedral of forty-two numbered fractional-crystallization equilibria—with not a single textbook or notebook open on her bench."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Шляхетне зацікавлення", "Aristocratic Intrigue"),
          text: L(
            "«Добрий вечір, панно Кіпіані. Навіть покійний академік Михайло Кравчук рідко виписував сорок два зв'язані рівняння фазової рівноваги з чистої пам'яті після одинадцятої ночі, не зазирнувши хоча б на зворот трамвайного квитка. Особливо з нелінійним гідратним стрибком при плюс двох градусах, якого берлінці взагалі не помітили».",
            "\"Good evening, Mademoiselle Kipiani. Even my late mentor Academician Mykhailo Kravchuk rarely chalked forty-two coupled phase-equilibrium equations from pure memory past eleven at night without consulting at least the back of a tram ticket. Especially one capturing a non-linear hydrate jump at plus two degrees Celsius that Charlottenburg missed altogether.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Гарячий азарт", "Passionate Spark"), emote: "🔥" } },
          text: L(
            "Ніно здригається на ящику й рвучко обертається, залишаючи крейдяний слід на власному зап'ястку; її теплі карі очі палають таким азартом, що в холодній лабораторії світлішає: «Берлінці міряли подвійні нітрати в затишних термостатах при двадцяти градусах, батоно Петре! Подивіться на двадцять сьомий рядок — нижче чотирьох градусів магнієво-самарієва сіль перебудовує кристалічну клітку, і вся німецька крива летить шкереберть!»",
            "Nino startles slightly atop her crate and whirls around, leaving a streak of white dust across her wrist while her warm brown eyes blaze bright enough to thaw the stone alcove: \"The Berliners measured double nitrates inside cozy twenty-degree thermostats, Batono Petro! Look at line twenty-seven—below four degrees Celsius the lanthanide-magnesium salt reorganizes its hydrate cage, turning their entire German curve upside down!\""
          )
        },
        {
          protagMood: L("Наукове потрясіння", "Scientific Awe"),
          text: L(
            "Я підходжу впритул до грифеля й проводжу поглядом від двадцять сьомого до тридцять четвертого рядка, відчуваючи знайомий холодок уздовж хребта, який буває лише перед справжньою, великою наукою. Термодинамічна симетрія бездоганна: хтось витратив роки, вивіряючи двадцятиступеневі каскади саме в крижаній гірській воді — але в жодному радянському чи європейському журналі цієї роботи ніколи не існувало.",
            "I step close to the slate and trace lines twenty-seven through thirty-four, feeling the unmistakable electric shiver down the spine that visits a physicist only in the presence of first-rate, unpublished science. The thermodynamic symmetry is breathtaking: someone spent years mapping twenty-stage cascades in icy mountain spring water—yet no Soviet or European journal ever printed a word of this derivation."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Ніно... Це не емпірична поправка на око, це завершена теорія розділення рідкісних земель. Чия це праця — і чому цього імені немає в жодному каталозі Наркомату?»",
            "\"Nino... This isn't a benchtop rule of thumb; it is a complete theory of rare-earth separation. Whose work is on this board—and why does no catalog in the Commissariat library carry its author's name?\""
          )
        },
        {
          music: "tango",
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Кахетинська гідність", "Kakhetian Pride"), emote: "🍷" } },
          text: L(
            "Вона легко зістрибує з ящика на кам'яні плити, високо піднявши підборіддя з тією тихою князівською гідністю, яку не ламають жодні табірні ватники: «У московських каталогах ви її не знайдете, Петре Миколайовичу. Це монографія професора Георгія Кіпіані — старшого брата мого батька, завідувача кафедри неорганічної хімії Тбіліського університету, написана восени тисяча дев'ятсот тридцять шостого».",
            "She steps lightly off the crate onto the flagstones, lifting her chin with that quiet Kakhetian nobility no prison-camp coat could ever extinguish: \"You won't find it in any Moscow index, Petro Mykolaiovych. You are reading the autumn 1936 monograph of Professor Giorgi Kipiani—my father's elder brother, chair of inorganic chemistry at Tbilisi State University.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«За три дні до друку тиражу цензура НКВС розсипала гранки й пустила рукопис під ніж, бо дядько Георгій відмовився вписати в співавтори беріївського куратора. Того останнього вечора на горі Сололакі він посадив мене, п'ятнадцятирічну, за горіховий стіл біля миски гранатів і змусив вивчити всі сорок два рівняння напам'ять, мов давній церковний канон... Бо папір можна спалити, а живу пам'ять — лише разом із людиною».",
            "\"Three days before five hundred copies were to be bound, NKVD censors smashed the lead type and pulped the galley proofs because Uncle Giorgi refused to list Beria's deputy as co-author. That last evening on Sololaki Hill, he sat fifteen-year-old me at his walnut table beside a bowl of split pomegranates and made me memorize all forty-two equilibria like ancient liturgical chant... because paper burns easily, whereas living memory survives as long as a heartbeat.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха лють і захват", "Quiet Fury & Reverence"),
          text: L(
            "«Імперії завжди вірять, ніби паперовий млин знищує думку, забуваючи, що вперта п'ятнадцятирічна дівчинка з Телаві надійніша за швейцарський сейф... Але погляньте на тридцять восьмий рядок, панно Кіпіані. Ось тут, на четвертому порядку логарифмічного дрейфу, доломітова ропа Чусової все ще тягне європій за гадолінієм».",
            "\"Empires eternally flatter themselves that pulping paper destroys thought, forgetting that a stubborn fifteen-year-old girl from Telavi is harder to crack than a Zurich bank vault... Look closely at line thirty-eight, though, Mademoiselle Kipiani. Right here in the fourth-order logarithmic drift, Chusovaya dolomite brine still drags europium down alongside gadolinium.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Іскристий виклик!", "Playful Challenge!"), emote: "✨" } },
          text: L(
            "У її карих очах миттєво спалахує живий дослідницький вогник — вона підкидає в повітрі свіжий брусок крейди й вкладається просто мені в долоню: «Саме через цей проклятий хвіст я й не вечеряла сьогодні, батоно теоретику! Дядько Георгій брав талу воду Арагві, а не уральський магній — покажіть, на що здатна ваша київська школа матриць, поки я не зіпсувала три грами оксиду самарію!»",
            "An immediate spark of scientific mischief ignites in her dark eyes—she tosses a fresh cylinder of chalk spinning through the blue half-light straight into my palm: \"That cursed tail is the exact reason I skipped supper tonight, Batono theoretician! Uncle Giorgi worked with pure Aragvi snowmelt, not Ural magnesium brine—show me what your Kyiv matrix school can do before I spoil three precious grams of samarium oxide!\""
          )
        },
        {
          protagMood: L("Інтелектуальне танго", "Intellectual Tango"),
          text: L(
            "Пліч-о-пліч біля вузького жолоба для крейди, торкаючись рукавами у тісному колі настільної лампи, ми кидаємося на систему диференціальних поправок, мов двоє піаністів у чотири руки посеред стрімкого аргентинського танго. Щоразу, коли я розкладаю неперервний дріб Стілтьєса—Кравчука для коефіцієнта іонної активності, Ніно тієї ж секунди підхоплює мій рядок емпіричною ентальпією решітки, яку пам'ятає до четвертого знака після коми.",
            "Standing shoulder-to-shoulder along the narrow chalk ledge inside the desk lamp's amber cone, our sleeves brushing at every turn, we attack the coupled differential drift like two concert pianists sight-reading a breathless tango four-hands. Each time I expand a Stieltjes-Kravchuk continued fraction for the ionic activity coefficient, Nino instantly intercepts my term with the crystal-lattice enthalpy she carries down to the fourth decimal place."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Дивіться сюди, Ніно: якщо замінити лінійний потенціал асиметричним двовимірним поліномом при плюс одній цілій і восьми десятих градуса, перехресний член іона магнію взаємно знищується! Уральська домішка перестає бути отрутою — вона сама виштовхує чистий гадоліній у першу фракцію!»",
            "\"Watch this substitution, Nino: if we replace the linear potential with an asymmetric bivariate polynomial locked at plus 1.8 degrees Celsius, the magnesium-ion cross-term cancels itself out cleanly! Your Ural impurity stops acting like poison—it becomes a selective salting-out wedge driving pure gadolinium straight into the primary fraction!\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Тріумфальний захват!", "Breathless Triumph!"), emote: "🌟" } },
          text: L(
            "Ніно затамовує подих, стрімко перехоплює ініціативу біля нижнього краю дошки в розгонистих цифрах із м'яким грузинським нахилом — і двічі обводить підсумкове число «99,987%» так палко, що крейда з хрускотом ламається навпіл! Її дзвінкий, щасливий сміх злітає під темні кам'яні склепіння, а тепла пасмо темного волосся торкається мого плеча.",
            "Nino catches her breath, sweeps across the bottom slate margin in rapid numerals slanted with unmistakable Georgian grace, and circles `99.987%` twice so fiercely her chalk snaps cleanly in half! Her clear, breathless laugh rings up into the dark monastery vaults as a soft wave of her dark hair brushes against my shoulder."
          )
        },
        {
          music: "tender",
          stage: {
            left: { char: "sofiya", mood: L("Глибоке зворушення", "Deeply Moved"), emote: "🍵" },
            center: null,
            right: { char: "nino", mood: L("Збентежена ніжність", "Startled Warmth"), emote: "💗" }
          },
          text: L(
            "Тихий стукіт підборів лунає з боку спектрометричного коридору: **Софія Ковалевська** зупиняється на порозі ніші з бляшаною тацею, на якій парують три порцелянові лабораторні мензурки з жасминовим чаєм. У блакитному черенковському відблиску її бліде обличчя раптом завмирає перед списаною потрійною дошкою.",
            "Light footsteps sound from the spectrometer passage: **Sofiya Kovalevska** pauses at the alcove threshold balancing a battered tin tray with three porcelain lab beakers steaming with fragrant jasmine tea. Bathed in the blue Cherenkov reflection, her pale expression stills in instant recognition before the towering three-panel slate."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "«Господи, Ніно... — голос Софії стає зовсім тихим, сповненим того невимовного сестринства, яке єднає дітей знищених наукових династій. — Мій батько розповідав про лантаноїдні каскади Георгія Кіпіані після харківського симпозіуму тридцять п'ятого року. І в Празі, і в Ленінграді всі вважали, що ця теорія загинула назавжди разом із ним у тридцять сьомому».",
            "\"Dear God, Nino...\" Sofiya's voice drops to a hushed murmur rich with the unspoken sisterhood binding the children of shattered scientific households. \"My father spoke of Giorgi Kipiani's lanthanide cascades after the 1935 Kharkiv symposium. Everyone in Prague and Leningrad believed that entire body of theory perished forever with him in thirty-seven.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ніно обхоплює гарячу мензурку обома забрудненими крейдою долонями, і вперше за весь вечір її голос ледь помітно тремтить над паруючим жасмином: «Сім років поспіль я подумки повторювала всі сорок два рядки щонеділі на світанку, поки місила тісто, Софієчко... Я так боялася, що коли забуду хоч один знак мінуса під інтегралом — дядько Георгій помре вдруге, вже остаточно».",
            "Nino cradles the hot beaker between both chalk-whitened palms, and for the first time tonight a tremor crosses her voice above the rising jasmine steam: \"For seven winters straight I recited every one of those forty-two lines under my breath each Sunday dawn while kneading bread dough, Sofiyka... terrified that if I ever lost a single minus sign inside an integral, Uncle Giorgi would die a second time for good.\""
          )
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "sofiya", mood: L("Сестринське тепло", "Sisterly Solidarity"), emote: "✨" } },
          text: L(
            "Софія лагідно стискає зап'ясток Ніно й переводить теплий, розуміючий погляд на мене: «Пийте гарячим, друзі. Немає у світі кращого пам'ятника вченому, ніж формула, без якої Москва сьогодні не зрушить із місця... Я залишу нічний журнал чергувань відкритим на своєму посту, щоб патруль не заглядав у третю нішу до ранку».",
            "Sofiya squeezes Nino's wrist gently and glances toward me with quiet understanding: \"Drink while it's hot, my friends. No finer monument exists for a murdered scholar than an equation Moscow cannot move an inch without tonight... I'll keep the night-shift logbook open at my station so the sentry patrol leaves Alcove Three undisturbed till morning.\""
          )
        },
        {
          stage: {
            left: null,
            center: { char: "nino", mood: L("Беззахисна щирість", "Unarmored Vulnerability"), emote: "💧" },
            right: null
          },
          text: L(
            "Коли кроки Софії стихають у темній наві, в ніші залишаються лише сапфірове мерехтіння води, тонкий дух жасмину й білий пил на наших рукавах. Тріумфальна радість хвилинної давнини змінюється щемкою тишею; Ніно дивиться вгору на воскреслу працю свого роду, і одна прозора сльоза завмирає на її густих віях, не падаючи.",
            "Once Sofiya's footsteps fade down the darkened nave, only the sapphire water-shimmer, the delicate scent of jasmine, and white chalk dust on our sleeves remain in the alcove. A moment ago's triumph melts into an aching quiet; Nino gazes up at her family's resurrected treatise as a single bright tear catches on her dark lashes without falling."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Знаєте, Петре... ні в таборі, ні в двох попередніх інститутах я жодного разу не наважилася записати всю монографію цілком. Бо за одне тільки прізвище опального тбіліського професора людину легко звинуватити у просуванні \"ворожої школи\"... Лише тут, поруч із вами, мені вперше за сім років стало не страшно випустити ці рядки на світло».",
            "\"You know, Petro... neither in the transit camp nor in two prior institutes did I ever dare write the whole monograph out at once. Merely citing a purged Tbilisi professor's name is enough to get branded a courier for an 'enemy school'... Only here, standing beside you tonight, did these cold walls finally feel safe enough to let Uncle Giorgi speak aloud again.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Вибір честі", "A Question of Honor"),
          text: L(
            "Я переводжу погляд із величної крейдяної системи на розгорнутий фоліант *«Металургійного додатку керуючих стрижнів Бімби-1»*, який до восьмої ранку має лягти у фельд'єгерський пакет із моїм директорським підписом. Можна подати каскад безіменно як «емпіричний регламент Об'єкта 404» — і ми залишимося в цілковитій політичній тіні, але ім'я Кіпіані вдруге зітруть із власного відкриття.",
            "I look from the luminous chalk derivation to the open master folio of the *Bimba-1 Control-Rod Metallurgical Appendix*, awaiting my director's signature for tomorrow's eight-o'clock Moscow courier pouch. I could submit the cascade anonymously as an 'Object 404 Empirical Protocol' and keep us safely invisible—yet doing so would erase the Kipiani name from its own discovery a second time."
          )
        },
        {
          sfx: "heart",
          text: L(
            "Ніно повертається до мене — її кісточки пальців посріблені крейдою, а глибокі карі очі дивляться довірливо й відкрито, не просячи нічого для себе, але ввіряючи мені єдину реліквію свого дому. За вікном січнева хуртовина б'ється об свинцеві палітурки скла, а біля моєї руки лежить відкрите перо з чорнилом.",
            "Nino turns toward me—her knuckles silvered with chalk dust, her warm brown eyes steady and unguarded, asking nothing for herself while entrusting me with the last surviving heirloom of her house. Outside, the January gale rattles the leaded windowpanes; beside my hand rests my uncapped fountain pen."
          )
        }
      ],
      choicePrompt: () => L(
        "ОПІВНІЧ БІЛЯ ТБІЛІСЬКОЇ ДОШКИ — Як вчинити з воскреслою монографією Кіпіані?",
        "MIDNIGHT AT THE TBILISI CHALKBOARD — How Do You Handle the Resurrected Kipiani Monograph?"
      ),
      choices: () => [
        {
          label: L(
            "✒️ Урочисто вписати в головний фізичний додаток «Константу рівноваги Кіпіані» й по-київськи поцілувати її припорошені крейдою пальці",
            "✒️ Formally inscribe the 'Kipiani Equilibrium Constant' into Bimba-1's master appendix & kiss her chalk-dusted knuckles like a Kyiv cavalier"
          ),
          tag: L("Ніно +11💗 | Бімба +7% | Честь +8", "Nino +11💗 | Bimba +7% | Dignity +8"),
          effects: { affection: { nino: 11 }, bimba: 7, dignity: 8, noRivalry: true },
          next: "nino_ch_4_a"
        },
        {
          label: L(
            "📖 Залишитися з нею до другої ночі й переплести таємний примірник трактату на цигарковому папері, щоб його більше ніколи не знищили",
            "📖 Stay up until 2 AM binding a secret onion-skin samizdat fair copy of the treatise so it can never be erased again"
          ),
          tag: L("Ніно +10💗 | Самвидав +1 | Бімба +5% | Совість +6", "Nino +10💗 | Samizdat +1 | Bimba +5% | Moral +6"),
          effects: { affection: { nino: 10 }, samizdat: 1, bimba: 5, moral: 6, noRivalry: true },
          next: "nino_ch_4_b"
        },
        {
          label: L(
            "🧽 Холодно наказати їй стерти тбіліські рівняння з дошки до ранкового обходу, щоб не накликати політичної перевірки",
            "🧽 Coldly warn her to erase the Tbilisi equations before morning inspection so you don't draw political heat"
          ),
          tag: L("Ніно -8💗 | Підозра -3% | Совість -6", "Nino -8💗 | Suspicion -3% | Moral -6"),
          effects: { affection: { nino: -8 }, resentment: { nino: 1 }, suspicion: -3, moral: -6, noRivalry: true },
          next: "nino_ch_4_c"
        }
      ]
    },

    nino_ch_4_a: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Лицарська рішучість", "Chivalric Resolve"),
          stage: { center: { char: "nino", mood: L("Затамований подих", "Breathless Awe"), emote: "💗" } },
          text: L(
            "Я занурюю золоте перо в чорнильницю й каліграфічним київським почерком виводжу в заголовку фундаментальної таблиці «Бімби-1»: *«Каскадне розділення лантаноїдів за константою фазової рівноваги Г. та Н. Кіпіані (Тбілісі — Об'єкт 404)»*. Нехай московські академіки зубрять це прізвище напам'ять — бо без цієї константи їхні реакторні стрижні варті не більше за іржавий лом.",
            "I dip my fountain nib into dark ink and inscribe across the header of Bimba-1's foundational table in crisp Kyiv script: *'Cascade Lanthanide Separation via the G. & N. Kipiani Phase-Equilibrium Constant (Tbilisi — Object 404).'* Let the Moscow academicians learn that surname by heart—without this constant, their control rods are worth no more than scrap iron."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ніно схиляється над сторінкою, проводячи кінчиком пальця за пів міліметра від свіжого чорнила, ніби боїться розбудити сон: «\"Г. та Н. Кіпіані\"... Петре Миколайовичу, якщо в Першому відділі побачать грузинське прізвище з тридцять сьомого року, Воронова влаштує вам бурю!»",
            "Nino leans over the ledger page, tracing a trembling fingertip half a millimeter above the wet ink as though terrified of waking from a dream: \"'G. & N. Kipiani'... Petro Mykolaiovych, when the First Department spots a Tbilisi surname from thirty-seven, Major Voronova will bring down thunder on your head!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київський шарм", "Kyiv Salon Gallantry"),
          text: L(
            "«Воронова любить точні числа більше, ніж цензорські інструкції — а дев'яносто дев'ять і дев'яносто вісім сотих відсотка переконають навіть самого диявола». Я дбайливо беру її праву долоню і, схилившись, як за старих добрих часів у філармонії на Хрещатику, легко торкаюся губами її припорошених крейдою кісточок пальців.",
            "\"Major Voronova respects precision numbers far more than censor circulars—and 99.987% purity persuades even the devil himself.\" Taking her right hand gently in mine, I bow slightly in the manner of old Khreshchatyk Philharmonic salons and brush my lips softly across her chalk-dusted knuckles."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Сяючий рум'янець", "Radiant Blush"), emote: "🌹" } },
          text: L(
            "Гарячий рум'янець заливає щоки Ніно аж до бордової стрічки у волоссі, а на губах залишається ледь відчутний присмак мінеральної крейди й тепла її шкіри: «Ох, батоно Петре... У Телаві казали, що справжні лицарі залишилися тільки в поемах Шота Руставелі. Ви сьогодні повернули моєму дядькові ім'я, а мені — віру в те, що ми тут не в'язні».",
            "A deep rose flush sweeps up Nino's cheeks all the way to her burgundy headband while the faint mineral trace of chalk and warm skin lingers on my lips: \"Oh, Batono Petro... Back in Telavi my grandmother claimed true cavaliers survived only inside Shota Rustaveli's poems. Tonight you restored my uncle's name—and gave me back the certainty that we are still free souls inside these walls.\""
          )
        },
        {
          text: L(
            "Коли о першій ночі ми разом гасимо настільну лампу й виходимо в морозний клуатр, вона не відпускає мого ліктя аж до східців жіночого крила — і в ранковій партії солей гадоліній виходить чистотою, якої Москва ще не бачила.",
            "When we switch off the desk lamp at one in the morning and step out through the frosty cloister, she keeps her hand tucked warmly in the crook of my elbow all the way to the women's stairwell—and by dawn our first lanthanide batch crystallizes at a purity Moscow has never seen."
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_4_b: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          item: "samizdat_book",
          speaker: "bolbochan",
          protagMood: L("Бережлива відданість", "Protective Devotion"),
          stage: { center: { char: "nino", mood: L("Тихе хвилювання", "Hushed Wonder"), emote: "📖" } },
          text: L(
            "Я дістаю зі схованки за осцилографом пачку найтоншого цигаркового паперу для осцилограм, чорну туш і сувору лляну нитку: «Офіційний звіт піде в Москву під шифром лабораторії, щоб жоден слідчий не чіпав вашої анкети. Але перш ніж губкою торкнуться цієї дошки, ми перепишемо кожен рядок монографії Георгія Кіпіані у двох примірниках — і пошиємо їх так, щоб жоден вогонь не дістав».",
            "From behind the oscilloscope rack I retrieve a packet of translucent onion-skin recording paper, waterproof India ink, and heavy linen thread: \"Our official report goes to Moscow under a neutral lab cipher so no investigator touches your file. Yet before any sponge touches this slate, you and I are transcribing every single line of Giorgi Kipiani's monograph in duplicate—stitched tight enough to outlive any bonfire.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Очі Ніно розширюються й одразу наповнюються гарячим вологим блиском; вона притискає до грудей легкі, майже невагомі аркуші: «Книжка... справжня переплетена книжка, як та, що мала вийти в листопаді тридцять сьомого! Диктуйте мені праву колонку з нашою поправкою, Петре, а я виводитиму формули!»",
            "Nino's brown eyes widen with sudden luminous moisture as she presses the feather-light sheets against her cardigan: \"A book... a real stitched volume like the one meant to come off the Tbilisi press in November thirty-seven! Read me the right-hand column with our new Ural correction, Petro, while I letter the equations!\""
          )
        },
        {
          text: L(
            "Дві з половиною години під тихе потріскування лічильника Гейгера ми схиляємося голова до голови над вузьким дубовим столом. Її дрібний, округлий почерк лягає на прозорий папір із ювелірною чіткістю, а на титульному аркуші ми разом виводимо грузинською й українською: *«Георгій Кіпіані. Тбілісі, 1936 — відновлено з пам'яті племінницею в уральських снігах, 1944»*.",
            "For two and a half unhurried hours beneath the quiet *tick-tick* of the Geiger tube, we lean head-to-head across the narrow oak bench. Her rounded handwriting settles onto the translucent onion-skin with jeweler's clarity, and across the title leaf we letter together in Georgian and Ukrainian: *'Giorgi Kipiani, Tbilisi, 1936 — Restored from Memory by His Niece Amidst the Ural Snows, 1944.'*"
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Глибока ніжність", "Deep Tenderness"), emote: "💗" } },
          text: L(
            "Коли о другій ночі я затягую останній вузлик лляної палітурки, Ніно накриває мої пальці своїми теплими долонями й тихо притуляється щокою до мого плеча: «Сім років я несла цей тягар сама, боячись заснути й розгубити цифри. А тепер мені вперше так легко дихати... бо ви розділили його зі мною».",
            "As I knot the final stitch of the linen binding at two in the morning, Nino covers my fingers with both warm palms and rests her cheek lightly against my shoulder: \"For seven years I carried that weight alone in my skull, afraid even to sleep deeply lest a decimal slip away. Tonight is the first time I can breathe freely... because you carried it beside me.\""
          )
        },
        {
          item: null,
          text: L(
            "Один примірник ховається за сухою цеглиною в її келії, другий — у таємному палітурному сховку під моєю кафедрою: маленька незнищенна перемога пам'яті над імперією забуття.",
            "One slim volume slips behind a loose dry brick in her cell, the twin beneath the false panel of my lectern—a quiet, indestructible victory of human memory over an empire of erasure."
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_4_c: {
      bg: "lab",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Крижана обережність", "Cold Caution"),
          stage: { center: { char: "nino", mood: L("Крижаний подив", "Stricken Silence"), emote: "❄️" } },
          text: L(
            "Я повільно закручую ковпачок пера й підсуваю їй вологу губку з жолоба: «Формула геніальна, панно Кіпіані, і в ранковому регламенті ми використаємо числовий коефіцієнт. Але зараз же зітріть усю дошку начисто й ніколи більше не згадуйте в цих стінах репресованого тбіліського професора — мені не потрібні допити Першого відділу за три дні до комісії».",
            "Slowly screwing the cap back onto my pen, I push the damp slate sponge down the ledge toward her: \"The numerical adjustment is brilliant, Mademoiselle Kipiani, and we will use the ratio in tomorrow's protocol. Wipe all three panels clean right now, however, and never invoke a purged Tbilisi professor aloud inside these walls again—I cannot afford First Department interrogations seventy-two hours before audit.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Світло в карих очах Ніно гасне в одну мить, ніби хтось зачинив віконниці в теплому будинку. Вона мовчки бере холодну губку, але її рука завмирає перед першим рядком дядькової формули: «Звісно, товаришу керівнику лабораторії. Навіщо ризикувати спокоєм заради мертвих, коли потрібні тільки їхні відсотки чистоти».",
            "The warmth inside Nino's dark eyes extinguishes instantly, as though heavy shutters just slammed across a lit window. Picking up the cold sponge in silence, she pauses for a heartbeat before the top line of her uncle's equation: \"Of course, Comrade Laboratory Director. Why risk anyone's comfort for the dead when Moscow only requires their purity percentages?\""
          )
        },
        {
          text: L(
            "Широкими, рівними рухами вона змиває сорок два рядки в сіру крейдяну каламуть, не зронивши більше жодного слова й навіть не доторкнувшись до жасминового чаю, який повільно холоне на краю столу.",
            "In long, measured strokes she washes all forty-two lines away into grey chalk slurry without speaking another syllable, leaving her beaker of jasmine tea untouched and cooling on the bench corner."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Замкнена відчуженість", "Guarded Distance"), emote: "🥀" } },
          text: L(
            "Поклавши губку на місце, Ніно сухо киває мені з порога й іде в темний коридор, щільніше загортаючись у вовняну кофтину — безпека звіту бездоганна, проте в душі залишається огидний присмак мокрого попелу.",
            "Setting the sponge neatly back into its trough, Nino offers a stiff, formal nod from the doorway and disappears down the dark corridor wrapping her cardigan tighter around her ribs—our political file spotless, and a bitter taste of wet ash lingering in my mouth."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // CHAPTER 5: MIDNIGHT HEARTH REBELLION — SHOTIS PURI, BANOSH & POLYPHONY
    // =========================================================================
    nino_ch_5: {
      chapter: () => L(
        "НІНО • РОЗДІЛ V: ОПІВНІЧНИЙ БУНТ БІЛЯ ПЕЧІ",
        "NINO • CHAPTER V: MIDNIGHT HEARTH REBELLION"
      ),
      bg: "kitchen",
      music: "bukovyna_hearth",
      clearStage: true,
      lines: () => [
        {
          note: "carpathian_cuisine",
          protagMood: L("Лютий мороз і обурення", "Arctic Cold & Disgust"),
          text: L(
            "Лютий обрушується на Чусову тридцятивосьмиградусною холоднечею — такою лютою, що вікові сосни за колючим дротом тріщать уночі, мов рушничні постріли. І саме цього тижня заїжджий московський інтендант-полковник одним розчерком пера урізає вечірню норму хліба й жирів для бійців 312-го охоронного батальйону та нічних лаборантів «задля економії вагонного тоннажу».",
            "February slams the Chusovaya gorge with a minus-thirty-eight-degree cold snap so merciless that ancient pines beyond the perimeter wire split at night like rifle shots. Choosing this exact week for bureaucratic heroism, a visiting Moscow quartermaster colonel slashes evening bread and fat rations for both the 312th Guard Battalion and our night-shift technicians 'to economize railcar tonnage.'"
          )
        },
        {
          text: L(
            "Повертаючись опівночі з котельні через задній господарський перехід монастиря, я раптом вловлюю крізь крижаний протяг абсолютно незаконний, майже райський аромат: пряжене кукурудзяне борошно, густа сметана на березовому жарі, димок копченої ковбаси й підсмажена пшенична скоринка! Штовхнувши важкі дубові двері старої пекарні, я натикаюся просто на сержанта **Дар'ю**, яка стоїть у тіні одвірка з карабіном за плечем.",
            "Cutting back from the boiler wing past midnight along the monastery's rear service passage, my frozen nostrils catch an utterly illegal, heavenly fragrance drifting beneath the oak door: toasted cornmeal, bubbling sour cream over live birch coals, wood-smoked sausage, and blistered wheat crust! Pushing the heavy door open, I nearly collide with **Sergeant Darya**, posted just inside the threshold with her carbine slung."
          )
        },
        {
          music: "comedy",
          speaker: "darya",
          stage: { right: { char: "darya", mood: L("Змовницька варта", "Conspiratorial Lookout"), emote: "🤫" } },
          text: L(
            "Дар'я прикладає палець у вовняній рукавичці до губ і ледь стримує усмішку під хутряною шапкою-вушанкою, плечем затуляючи щілину від коридорного протягу: «Тихше, Петре Миколайовичу! Якщо ви прийшли перевіряти нічну дисципліну — запізнилися хвилин на сорок: у нас тут повне кахетинсько-одеське збройне повстання біля хлібних печей».",
            "Darya presses a wool-mitted finger to her lips, barely suppressing a grin beneath her fur *ushanka* as she blocks the corridor draft with her shoulder: \"Keep your voice down, Petro Mykolaiovych! If you came to inspect midnight regulations, you're forty minutes too late—a full Kakhetian-Odesite insurrection has seized the bread ovens.\""
          )
        },
        {
          stage: {
            left: { char: "klava", mood: L("Трофейний тріумф!", "Smuggler's Triumph!"), emote: "🧀" },
            center: { char: "nino", mood: L("Вогняна господиня!", "Hearth Commander!"), emote: "🔥" },
            right: { char: "darya", mood: L("На чатах", "On Watch"), emote: "👀" }
          },
          text: L(
            "Під низькими цегляними склепіннями у червонуватому відблиску розжареного черіня порядкує **Ніно Кіпіані** — щоки пашать золотистим рум'янцем, поверх сукні туго пов'язаний лляний фартух, у руках довга дерев'яна лопата, а поруч **Клава Зайцева** з виглядом адмірала контрабандистів викладає на кленовий стіл мішечок жовтої кукурудзяної крупи, кружало бринзи й кільця домашньої ковбаси!",
            "Beneath the low brick vaults bathed in rosy oven-glow commands **Nino Kipiani**—cheeks flushed rose-gold, a crisp linen apron knotted around her waist, wielding a long baker's peel while **Klava Zaitseva**, radiant as a pirate admiral, unloads a sack of bright yellow cornmeal, a wheel of sheep *brynza*, and twin coils of smoked *kovbasa* onto the maple table!"
          )
        },
        {
          speaker: "klava",
          text: L(
            "«Ви б бачили того московського інтенданта, професоре! — пирхає Клава, підкидаючи на долоні важкий латунний замок із відкритою дужкою. — Урізав хлопцям пайку, а сам замкнув у \"резервній коморі комісії\" три пуди буковинської кукурудзянки, глечик вершків, овечу бринзу й копченості! Забув, неборака, що для одеситки з шпилькою латунний замок — це навіть не перешкода, а особиста образа».",
            "\"You should've seen that Moscow quartermaster, Professor!\" snorts Klava, tossing an unlocked brass padlock lightly in her palm. \"Cuts the lads' winter rations, then padlocks three poods of Bukovynian cornmeal, thick farm cream, sheep *brynza*, and smoked sausage inside his 'Commission Reserve Pantry'! Poor bureaucrat forgot that to an Odesa girl with a hairpin, a brass padlock isn't security—it's a personal insult.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Праведний гнів і тепло", "Righteous Hearth Fire"), emote: "🍞" } },
          text: L(
            "Ніно з лунким ляскотом вивертає на притрушену борошном дошку пухку хмару підійшлого пшеничного тіста: «Двадцятирічні хлопчики на вишках у мінус тридцять вісім синіють на вітрі, наші дівчата після зміни хитаються від голоду — а ревізор ховає сметану під замок?! У Телаві моя мама гнала б його качалкою аж до річки! Знімайте піджак, батоно Петре — у вас довгі пальці піаніста й фізика, ліпитимете зі мною грузинські човники *шотіс пурі*!»",
            "Nino slaps a pillowy mound of risen wheat dough onto the floured maple board with magnificent Kakhetian indignation: \"Twenty-year-old sentry boys turning blue on the watchtowers at minus thirty-eight, our lab girls swaying on their feet after shift—while an inspector hoards sour cream under lock and key?! In Telavi my mother would have chased him down the hill with a rolling pin! Coat off, Batono Petro—you have long physicist's fingers, tonight you shape Georgian *shotis puri* crescents beside me!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Незворушна елегантність", "Deadpan Kyiv Poise"),
          text: L(
            "Я акуратно вішаю піджак на кований гак і закочую манжети сорочки з виразом цілковитої академічної покори: «Читав лекції в Київській політехніці, розраховував перерізи поділу урану, але бути мобілізованим опівночі су-шефом до збройного кулінарного заколоту — це, безперечно, вершина моєї наукової біографії. Командуйте, шефе Кіпіані».",
            "Hanging my wool jacket neatly on a wrought-iron peg, I roll my shirt cuffs to the forearm with grave academic solemnity: \"I have lectured at the Kyiv Polytechnic and calculated fast-neutron fission cross-sections, yet being conscripted past midnight as sous-chef to an armed culinary mutiny is unmistakably the summit of my scientific career. Give your orders, Chef Kipiani.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Ніжний урок пекарства", "Tactile Baking Lesson"), emote: "✨" } },
          text: L(
            "Ніно стає зовсім близько поруч зі мною біля дошки й накриває мої зап'ястки своїми теплими, м'якими від борошна долонями, скеровуючи рух: «Не тисніть тісто силою, Петре — воно живе, воно любить лагідну долоню. Ось так, витягуємо краї півмісяцем, як човник на Алазані... а тепер — раз! — просто на гарячу цегляну стінку склепіння!» — і в її вправних руках хлібини вмить прикипають до розжареного муру, вкриваючись золотистими пухирцями.",
            "Stepping right against my side at the floured board, Nino covers my wrists with her warm, flour-velvet palms to guide the stretch: \"Never crush risen dough by force, Petro—dough breathes, it answers only a gentle palm. Pull the tips out into a crescent canoe on the Alazani... then—*one!*—straight onto the hot curved brick of the vault!\" Under her deft slap each loaf clings to the glowing masonry, puffing immediately into golden blisters."
          )
        },
        {
          music: "bukovyna_hearth",
          item: "banosh",
          speaker: "nino",
          text: L(
            "Повернувшись до широкого чавунного казана над живим березовим жаром, вона урочисто передає мені довгу різьблену букову копистку: «А тепер — друга половина нашого братерства, якої мене навчила Софійка! Справжній гуцульський *банош*: жодної краплі води, тільки густа домашня сметана й солодкі вершки, у які тоненькою цівкою сиплеться золота кукурудзянка, поки на поверхні не виступлять бурштинові крапельки масла!»",
            "Turning next to the wide cast-iron cauldron suspended above live birch embers, she hands me a long carved beechwood paddle with ceremonial pride: \"And now for the Carpathian half of our alliance, taught to me by Sofiyka herself! True Hutsul *banosh*—not a single drop of water, never water, only rich sour cream and sweet cream welcoming a thin golden stream of cornmeal until amber droplets of butter pearl across the top!\""
          )
        },
        {
          speaker: "klava",
          stage: { left: { char: "klava", mood: L("Гуцульський закон!", "Carpathian Lore!"), emote: "🥄" } },
          text: L(
            "Підсмажуючи на пательні шкварки з копченої ковбаси й кришачи білу бринзу в глиняні миски, Клава піднімає вказівний палець: «І пам'ятайте святий закон, якого мене навчив скрипаль у Чернівцях: мішати банош треба тільки дерев'яною ложкою, тільки за сонцем і тільки з добрими думками — інакше вершки згорнуться! Мішайте, голубята, а я принесу з підвалу кошики й чисті рушники для східної вежі».",
            "Sizzling cubed smoked *kovbasa* in an iron skillet while crumbling sharp white *brynza* into earthenware crocks, Klava raises one warning finger: \"And mind the sacred Hutsul rule a Chernivtsi fiddler taught me: stir *banosh* strictly clockwise with wood and exclusively with warm thoughts, or the cream splits! Keep stirring, lovebirds—I'll slip down the pantry cellar for wicker baskets and linen wraps.\""
          )
        },
        {
          stage: {
            left: null,
            center: { char: "nino", mood: L("Тихе тепло вогнища", "Warm Hearth Glow"), emote: "🔥" },
            right: null
          },
          protagMood: L("Спомин про мирні гори", "Memory of Peaceful Hills"),
          text: L(
            "Клава зникає в темному люку комори, Дар'я відходить у зовнішній тамбур слухати двір, і ми з Ніно залишаємося удвох перед червоним подихом березового вугілля. Повільно ведучи букову копистку за годинниковою стрілкою в густому золотому вариві, я ловлю себе на думці, що не чув цього домашнього духу пряжених вершків, овечого сиру й живого диму від самої осені тридцять четвертого року десь під Яремчем.",
            "Klava vanishes down the cellar hatch while Darya steps into the outer vestibule to watch the snow court, leaving Nino and me alone before the crimson breath of the birch coals. Guiding the beechwood spoon clockwise in slow, velvety circles through the thickening golden cream, I realize I haven't breathed this fragrance of sweet woodsmoke, sheep cheese, and simmering cornmeal since an autumn excursion near Yaremche in thirty-four."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ніно легенько спирається щокою об моє передпліччя, спостерігаючи, як по краях казана проступає прозора золотава роса розтопленого масла: «Знаєте, чому я так ненавиджу казенні баланди, Петре? В етапній тюрмі людей убивав навіть не холод — їх убивало те, що вони мовчки сьорбали сіру воду з бляшанок поодинці, поки не забували, що в них були матері, вечірній стіл і власне ім'я».",
            "Nino rests her temple lightly against my upper arm as clear golden beads of butter begin pearling around the cauldron's rim: \"Do you know why I despise prison-issue ration slops with all my soul, Petro? In the transit jail after my arrest, frost wasn't what broke people first—it was spooning grey tin-bowl water alone in silence until men forgot they ever had mothers, an evening table, or a human name.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибоке замилування", "Deep Tenderness"),
          text: L(
            "Вона набирає на кінчик дерев'яної ложки першу пробу — оксамитовий банош із крихтою гострої бринзи й димною шкваркою — і підносить просто до моїх губ. Смак такий глибокий, сонячний і справжній, що горло на мить перехоплює: «Москва думала, ніби зачинила за дротом аналітичного хіміка, Ніно. Вони навіть не здогадалися, що ви пронесли крізь їхні вахти цілу непереможену цивілізацію тепла».",
            "She lifts a tasting spoon straight to my lips—velvety *banosh* crowned with sharp *brynza* and smoky *kovbasa*—and a single mouthful carries such sunlit mountain peace that my throat tightens: \"Moscow imagined it locked up an analytical lanthanide chemist behind barbed wire, Nino. Those fools never realized you smuggled an entire undefeated civilization of warmth straight past their guardhouses.\""
          )
        },
        {
          music: "nich_misiachna",
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Кахетинська мелодія", "Kakhetian Polyphony"), emote: "🎶" } },
          text: L(
            "Розкладаючи киплячий банош у важкі глиняні горщики й загортаючи гарячі півмісяці *шотіс пурі* в чисті рушники, Ніно починає стиха наспівувати — глибокий, оксамитовий грузинський застільний гімн *«Мравалжаміер»*, де низький давній бурдон підіймається з-під склепінь, мов молоде вино в амфорі.",
            "As we ladle steaming golden *banosh* into heavy earthenware crocks and swaddle blistered *shotis puri* crescents inside clean linen towels, Nino begins humming softly under her breath—an ancient Kakhetian table hymn, *Mravalzhamier*, its slow resonant cadence rising beneath the brick arches like dark wine filling a clay amphora."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Вона підводить на мене сяючі карі очі, грайливо нахиливши голову в бордовій стрічці: «Візьміть нижній голос для мене, батоно Петре! Грузинська пісня не живе в одному горлі — один голос має тримати землю, мов корінь виноградної лози, поки другий летить понад снігами. Зачекайте... заспівайте тихо ту вашу київську — *\"Ніч яка місячна\"* — а я сплету з нею верхній кахетинський підголосок!»",
            "She looks up with shining brown eyes, tilting her burgundy-ribboned head in tender challenge: \"Hold the lower drone for me, Batono Petro! Georgian polyphony cannot live inside a single throat—one voice must anchor the dark earth like a vine root while the upper voice climbs above the snow peaks. Wait... sing softly that Kyiv melody I heard you humming by the river—*Nich yaka misiachna*—and let me braid a Kakhetian descant around it!\""
          )
        },
        {
          protagMood: L("Дивовижна гармонія", "Miraculous Harmony"),
          text: L(
            "Спершу майже пошепки я беру баритоном повільний український зачин: *«Ніч яка місячна, зоряна, ясная, видно, хоч голки збирай...»* — і тієї ж миті високе, кришталево-тепле сопрано Ніно обвиває українську малу сексту невагомим грузинським ладом, а з порога тамбура Дар'я тихо додає середній альт, сплітаючи дніпровські кручі й Алазанську долину в один щемкий триголосий акорд посеред уральської ночі!",
            "Almost in a whisper at first, I lay down the slow Ukrainian baritone opening—*'Moonlit night, starry and clear, bright enough to gather needles on the ground...'*—and instantly Nino's warm, crystalline soprano weaves a weightless Georgian modal descant around the Ukrainian minor sixth while Darya hums the middle alto from the vestibule, braiding the Dnipro cliffs and the Alazani Valley into one aching three-part chord inside the Ural blizzard!"
          )
        },
        {
          stage: {
            left: { char: "taras", mood: L("Засніжене потрясіння", "Snowbound Emotion"), emote: "❄️" },
            center: { char: "nino", mood: L("Щедра господиня", "Radiant Hostess"), emote: "🍲" },
            right: { char: "darya", mood: L("Тиха гордість", "Quiet Pride"), emote: "✨" }
          },
          text: L(
            "Зовнішні двері зі скрипом прочиняються на долоню, впускаючи вихор срібного інею й високу засніжену постать **старшини Тараса Чумака** — його козацькі вуса взялися бурульками, і старий вояка буквально кам'яніє на порозі, коли на нього одночасно накочуються рідна пісня й густий дух гарячого баношу з бринзою.",
            "The outer courtyard door creaks open a hand's breadth, admitting a swirl of diamond frost and the tall snow-crusted figure of **Starshina Taras Chumak**—his heavy mustache silvered with icicles, freezing motionless on the threshold as both the quiet three-part song and the rich aroma of hot *banosh* and fresh bread wash over him at once."
          )
        },
        {
          speaker: "taras",
          text: L(
            "Чумак повільно стягує задубілу шапку, і його суворе обвітрене обличчя теплішає так, що в очах блищить волога: «Господи милосердний, доню... У мене ж на першій і третій вишках хлопчаки з Полтави й Вижниці вже губами не ворушать на такому вітрі. Навіть про овечу бринзу згадали».",
            "Slowly pulling off his stiff fur cap, the veteran sergeant lets his weathered face soften with unhidden moisture in his eyes: \"Merciful Lord above, daughter... My twenty-year-old lads from Poltava and Vyzhnytsia on Towers One and Three can barely move their blue lips against that wind tonight. You even remembered the sheep *brynza*.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ніно дбайливо підтикає краї рушника у великому плетеному кошику просто в руках старшини, щоб жоден градус тепла не витік на мороз: «Скажіть хлопцям, нехай їдять одразу, поки масло зверху гаряче, старшино Тарасе, а порожні горщики сховають за дровітнею до шостої ранку, поки московський ревізор хропе. Ніхто не мерзнутиме на моїй зміні, поки в печі є березові дрова!»",
            "Nino tucks the top linen cloth snugly around the clay pots inside the wicker basket resting in Chumak's mitted hands so not a single degree of heat escapes into the gale: \"Tell your boys to eat straightaway while the melted butter floats hot on top, Starshina Taras, and slip the empty crocks behind the woodpile before that Moscow inspector wakes at six. Nobody freezes on my watch while birchwood burns in my oven!\""
          )
        },
        {
          speaker: "taras",
          text: L(
            "«Спасибі вам до землі, панно Ніно...» — по-старосвітськи вклоняється Чумак і переводить погляд на два останні важкі кошики на кленовому столі, призначені для далеких річкових постів і нічної зміни ізотопного цеху: «Дар'є, перевір стежку повз офіцерський флігель — якщо внутрішній патруль НКВС перестріне когось із теплими горщиками, буде вереск».",
            "\"My deepest bow to you, Mademoiselle Nino...\" Chumak inclines his snow-dusted head with old-world Cossack reverence, glancing toward the final two heavy baskets waiting on the maple table for the far river posts and the night isotope crew: \"Darya, scout the drift path past the officers' wing—if an internal NKVD rover crosses anyone hauling hot crocks, there'll be hell to pay.\""
          )
        },
        {
          sfx: "heart",
          stage: {
            left: null,
            center: { char: "nino", mood: L("Сяючий погляд біля жару", "Ember-Lit Tenderness"), emote: "💗" },
            right: null
          },
          text: L(
            "Чумак із Дар'єю й Клавою вислизають у засніжений тамбур розвідати дорогу, і на одну тиху хвилину ми з Ніно знову залишаємося самими біля згасаючого рубінового жару печі. Під її лівою вилицею біліє крихітний півмісяць пшеничного борошна, а теплі карі очі дивляться на мене знизу вгору — щасливі, трохи стомлені й повні тихого вогню.",
            "Chumak, Darya, and Klava slip out into the snowy vestibule to clear the sentry route, leaving Nino and me alone for one suspended breath beside the dying ruby embers. Just beneath her left cheekbone clings a tiny white crescent smudge of wheat flour, and her warm brown eyes shine up into mine—flushed from hearth-heat, harmony, and fearless generosity."
          )
        }
      ],
      choicePrompt: () => L(
        "БІЛЯ ДОГОРАЮЧОЇ ПЕЧІ — Як завершити цю таємну лютневу ніч із Ніно?",
        "BESIDE THE GLOWING HEARTH — How Do You Close This Secret February Night with Nino?"
      ),
      choices: () => [
        {
          label: L(
            "🎶 Доспівати для неї тихий баритоновий бурдон біля червоного жару й ніжно стерти пальцем слідок борошна з її щоки",
            "🎶 Hum the quiet baritone drone to her soft Georgian descant by the oven glow & brush the speck of flour gently from her cheek"
          ),
          tag: L("Ніно +12💗 | Батальйон +8 | Честь +6", "Nino +12💗 | Battalion +8 | Dignity +6"),
          effects: { affection: { nino: 12 }, battalion: 8, dignity: 6, noRivalry: true },
          next: "nino_ch_5_a"
        },
        {
          label: L(
            "🧺 Разом із Дар'єю та Чумаком особисто рознести гарячий банош і хліб на всі далекі вишки, не залишивши жодного сліду в обліку",
            "🧺 Coordinate with Darya & Chumak to smuggle hot banosh and cheese loaves to every far watchtower without leaving a single ledger trace"
          ),
          tag: L("Ніно +9💗 | Дар'я +3💗 | Батальйон +10 | Підозра -3%", "Nino +9💗 | Darya +3💗 | Battalion +10 | Suspicion -3%"),
          effects: { affection: { nino: 9, darya: 3 }, battalion: 10, suspicion: -3, noRivalry: true },
          next: "nino_ch_5_b"
        },
        {
          label: L(
            "🧊 Відмовитися нести їжу вартовим із упертої арештантської гордості: «Нехай НКВС сам годує власних конвоїрів»",
            "🧊 Refuse to carry food to the sentries out of stubborn prisoner pride: 'Let the NKVD feed its own guards'"
          ),
          tag: L("Ніно -8💗 | Честь -4", "Nino -8💗 | Dignity -4"),
          effects: { affection: { nino: -8 }, resentment: { nino: 1 }, dignity: -4, noRivalry: true },
          next: "nino_ch_5_c"
        }
      ]
    },

    nino_ch_5_a: {
      bg: "kitchen",
      music: "nich_misiachna",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Ніжна близькість", "Intimate Warmth"),
          stage: { center: { char: "nino", mood: L("Затамована ніжність", "Melting Tenderness"), emote: "💗" } },
          text: L(
            "Не кажучи ні слова, я підходжу на пів кроку ближче до тепла черіня й тихо беру грудьми ту саму низьку, оксамитову ноту бурдона, про яку вона просила, одночасно легенько торкаючись великим пальцем її теплої щоки, щоб змахнути білу цятку борошна.",
            "Without breaking the quiet, I step half a pace closer into the oven's amber aura and hum that low, resonant baritone vine-root note she asked for—while reaching up gently to brush the crescent fleck of white flour from her warm cheekbone with my thumb."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ніно не відхиляється — навпаки, вона на мить прикриває вії й м'яко притискається щокою до моєї долоні, вплітаючи у мій голос невагому, майже колискову кахетинську терцію. Її шкіра пахне свіжим хлібом, вершками й березовим димом.",
            "Nino doesn't pull back—instead her dark lashes flutter shut as she leans her cheek softly into my palm, weaving a weightless, lullaby-soft Kakhetian third straight through my low note. Her skin smells of blistered wheat bread, sweet cream, and birch smoke."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Щасливий шепіт", "Radiant Whisper"), emote: "✨" } },
          text: L(
            "Коли останній звук розчиняється під цегляним склепінням, вона розплющує очі й дивиться на мене з такою променистою щирістю, від якої тане будь-яка уральська зима: «У Кахетії кажуть, батоно Петре: з ким заспівав у два голоси біля хлібної печі — з тим уже ніколи не будеш чужим на цій землі».",
            "When the final vibration fades into the warm brickwork, she opens her eyes and gazes up with a luminous candor capable of thawing every glacier in the Urals: \"In Kakheti we have an old saying, Batono Petro: once two people sing harmony together beside a bread oven, they can never be strangers on this earth again.\""
          )
        },
        {
          text: L(
            "Вона загортає для мене окремий маленький глиняний горщечок гарячого баношу з найхрусткішим окрайцем *шотіс пурі*, а потім ми удвох передаємо решту кошиків Дар'ї на поріг — під вдячні вогники цигарок зігрітих вартових на далеких снігових вежах.",
            "Wrapping a small private clay crock of hot *banosh* and the crispest corner of *shotis puri* specifically for my coat pocket, she walks beside me to pass the remaining baskets out to Darya—answered ten minutes later by tiny grateful pinpricks of sentry lanterns glowing steady atop the frozen watchtowers."
          )
        },
        {
          item: null,
          text: L(
            "Навіть лютий вітер у монастирському дворі цієї ночі здається безсилим проти тепла, яке я несу під серцем до самої своєї келії.",
            "Even the minus-thirty-eight gale howling across the cloister courtyard tonight feels powerless against the hearth-warmth I carry beneath my ribs all the way back to my cell."
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_5_b: {
      bg: "courtyard",
      music: "bukovyna_hearth",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Тактична солідарність", "Tactical Solidarity"),
          stage: {
            left: { char: "nino", mood: L("Горда усмішка", "Proud Warmth"), emote: "🍞" },
            right: { char: "darya", mood: L("Бойова готовність", "Crisp Teamwork"), emote: "🔦" }
          },
          text: L(
            "Я накидаю кожушок, підхоплюю обидва важкі плетені кошики й швидко звіряюся з кишеньковим годинником: «Внутрішній наряд Першого відділу проходить повз річкову браму рівно о першій двадцять. Дар'є, ведіть нас із Ніно через сушильну галерею, а я завтра спишу нестачу дров у котельні як прогрів резервного контуру — жоден ревізор комара носа не підточить!»",
            "Pulling on my sheepskin coat, I hoist both heavy wicker baskets and check my pocket watch: \"The First Department internal patrol crosses the river gate at precisely 1:20 AM. Darya, guide Nino and me along the covered drying gallery—and first thing tomorrow I'll log tonight's extra birchwood under auxiliary boiler pre-heating so that Moscow auditor finds zero discrepancy!\""
          )
        },
        {
          speaker: "darya",
          text: L(
            "Очі Дар'ї схвально блищать у темряві: «Оце по-нашому, товаришу директор! Тримайтеся тіні під контрфорсами — старшина Чумак уже подав сигнал ліхтарем із четвертої вежі».",
            "Darya's eyes gleam with brisk soldierly approval in the dark: \"Now that's proper staff work, Comrade Director! Hug the shadow along the stone buttresses—Starshina Chumak just flashed the all-clear from Watchtower Four.\""
          )
        },
        {
          text: L(
            "Крізь срібну хуртовину ми втрьох безшумно проносимо паруючі кошики від поста до поста: напівзамерзлі хлопці з 312-го батальйону приймають гарячі глиняні горщики з таким благоговінням, ніби їм посеред крижаного пекла спустили різдвяну вечерю з рідної хати.",
            "Slipping noiselessly from post to post through the silver snow-squall, the three of us deliver steaming baskets along the entire perimeter: half-frozen young conscripts of the 312th cradle those hot clay crocks as reverently as if Christmas Eve supper from their mothers' cottages had materialized mid-blizzard."
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino", mood: L("Палка вдячність", "Fierce Affection"), emote: "💗" } },
          text: L(
            "На зворотному шляху під аркою клуатра Ніно міцно стискає мою руку в рукавиці обома долонями, її щоки пашать на морозі: «Бачите, Петре? Сьогодні жодна людина в цьому монастирі не засне голодною й покинутою — і московський полковник завтра навіть не зрозуміє, чому весь гарнізон усміхається!»",
            "Walking back beneath the sheltered cloister arch, Nino squeezes my gloved hand tightly between both of hers, her cheeks glowing vivid rose against the frost: \"You see, Petro? Not one soul inside this monastery goes to sleep cold or forgotten tonight—and tomorrow morning that Moscow colonel won't have the faintest clue why the whole garrison is smiling!\""
          )
        },
        {
          item: null,
          text: L(
            "До шостої ранку Клава повертає вимитий казан і навіть навішує справний латунний замок назад на двері комори — ідеальний злочин милосердя без жодного паперового сліду.",
            "Before six in the morning Klava scrubs the copper cauldron spotless and clicks the brass padlock neatly back onto the pantry hasp—a flawless crime of mercy leaving zero paper trail behind."
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_5_c: {
      bg: "kitchen",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Гірка впертість", "Bitter Stubbornness"),
          stage: { center: { char: "nino", mood: L("Болісне розчарування", "Pained Disappointment"), emote: "❄️" } },
          text: L(
            "Я відступаю на крок від кошиків на кленовому столі й застібаю манжети сорочки: «Лаборантам я віднесу їхню частку, Ніно. Але тягати серед ночі гарячу вечерю конвоїрам на вишки, які тримають нас під прицілом за колючим дротом — вибачте. Нехай НКВС сам годує власних вартових».",
            "Stepping back from the wicker baskets on the maple table, I button my shirt cuffs flatly: \"I'll gladly carry a share back to our night-shift lab technicians, Nino. Hauling midnight supper out to armed sentries keeping us behind barbed wire, however, is where I draw the line. Let the NKVD feed its own guards.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Посмішка повільно сходить з обличчя Ніно; вона мовчки витирає руки об фартух і дивиться на мене з тихим, дорослим сумом: «Ті дев'ятнадцятирічні хлопчики з-під Полтави й Чернівців на морозних вишках так само не обирали цю зиму, як і ми з вами, Петре Миколайовичу. Коли людина починає ділити змерзлих і голодних за кольором погонів — тюрма вже перемогла її зсередини».",
            "The glow drains slowly from Nino's face; wiping her palms quietly across her linen apron, she looks at me with an old, unhurried sorrow: \"Those nineteen-year-old farm boys from Poltava and Chernivtsi shivering up on those wind-lashed towers chose this winter no more than you or I did, Petro Mykolaiovych. The moment a person starts sorting hungry, freezing human beings by uniform collar—the prison has already conquered his heart from within.\""
          )
        },
        {
          text: L(
            "Не просячи більше допомоги, вона сама накидає вовняну хустку поверх фартуха, бере за ручки важкий кошик і виходить у сніговий тамбур слідом за Дар'єю.",
            "Asking nothing further of me, she throws her heavy wool shawl over her apron shoulders, lifts the heavy wicker basket herself with both hands, and steps out into the snow-blown vestibule behind Darya."
          )
        },
        {
          item: null,
          text: L(
            "Я залишаюся сам посеред теплої пекарні, де ще витає дух вершків і свіжого хліба — і моя горда принциповість раптом здається дрібною й холодною, мов казенна пайка.",
            "Left standing alone inside the warm bakery while the scent of sweet cream and blistered bread still hangs in the air, my proud prisoner's principle suddenly feels small, grey, and cold as state rations."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // CHAPTER 6: THE LAST CLAY JUG OF 1936 SAPERAVI & THE ALAZANI SUNRISE VOW
    // =========================================================================
    nino_ch_6: {
      chapter: () => L(
        "НІНО • РОЗДІЛ VI: ОСТАННІЙ ГЛЕЧИК САПЕРАВІ 1936 РОКУ",
        "NINO • CHAPTER VI: THE LAST CLAY JUG OF 1936 SAPERAVI"
      ),
      bg: "catacombs",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Передчуття весни", "Spring Thaw Reverie"),
          text: L(
            "Квітнева відлига нарешті розмикає крижану броню над Свято-Миколаївським монастирем: із кам'яних карнизів цілий день дзвінко крапає тала вода, а далеко внизу на Чусовій глухо зітхає й тріщить темна річкова крига. Після вечірньої повірки, коли коридори стихають, Ніно зустрічає мене біля вузьких сходів комори з однією тонкою восковою свічкою в долоні.",
            "April thaw finally loosens winter's iron grip around St. Nicholas Monastery: snowmelt drips bright and rhythmic from the carved stone eaves all afternoon while dark river ice groans and fractures along the Chusovaya bend below. After evening roll call quiets the corridors, Nino meets me beside the narrow pantry stair holding a single slender beeswax taper."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Таємнича тиша", "Hushed Invitation"), emote: "🕯️" } },
          speaker: "nino",
          text: L(
            "Сьогодні на ній немає звичного робочого халата — лише темна вовняна сукня й та сама улюблена бордова стрічка в м'яких хвилях короткого волосся, а в очах замість звичної пустотливої іскри світиться тиха, урочиста глибина: «Ходімо зі мною на хвилинку вниз, Петре. Є одне місце за сухими стелажами спецій, якого не знає навіть Клава».",
            "Tonight she wears no laboratory smock—only a dark wool dress and her signature burgundy ribbon nestled in the soft dark waves of her bob, while in place of her usual playful spark her brown eyes hold a quiet, ceremonial depth: \"Walk downstairs with me for a moment, Petro. There is a niche behind the dry spice racks that not even Klava knows exists.\""
          )
        },
        {
          text: L(
            "Ми спускаємося під низькі романські склепіння старого монастирського підземелля, де сухо й напрочуд тепло від близького димоходу пекарні. Повітря тут густе й духмяне, мов у старій тбіліській крамниці: пахне кедровими скринями, сушеним цвітом коріандру, тархуном і бджолиним воском.",
            "We descend beneath the low Romanesque ribs of an ancient dry monastic vault kept unexpectedly warm by the adjacent bakery flue. The air down here hangs rich and fragrant as an old Tbilisi apothecary—perfumed with cedar chests, dried coriander blossom, tarragon bundles, and aged beeswax."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Священна реліквія", "Sacred Heirloom"), emote: "🍷" } },
          text: L(
            "Поставивши свічку на кам'яний виступ, Ніно обережно виймає некріплений замковий камінь у ніші й дістає звідти згорток із вицвілого кахетинського сукна. Коли тканина розгортається, у золотому світлі вогника з'являється струнка червоноглиняна посудина з вузькою шийкою — традиційна грузинська *хелада*, залита темно-багряним воском із відбитком виноградного листка.",
            "Setting the candle on a stone corbel, Nino eases free a loose keystone inside a recessed niche and lifts out a bundle swaddled in faded Kakhetian homespun wool. Unwrapped in the golden taper-light appears a slender, hand-thrown red-clay vessel with a narrow fluted neck—a traditional Georgian *khelada* sealed in dark crimson wax bearing a grape-leaf signet."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Благоговійний подив", "Reverent Wonder"),
          text: L(
            "«Глиняна хелада під батьківською печаткою... Ніно, як у всьому світі ви зуміли провезти її крізь обшуки, етапи й три табірні вахти?»",
            "\"A hand-thrown clay *khelada* under a family signet... Nino, how on earth did you carry that intact across arrest searches, rail transfers, and three camp guardhouses?\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "На її губах з'являється тиха, трохи сумна усмішка: «У моєму ящику з хімічними еталонами вона їхала з казенною биркою: *\"Колоїдний танат заліза — стандарт кислотності, не розпечатувати на світлі\"*. Жоден наглядач не ризикнув нюхати неорганічний реактив... А всередині — останнє Сапераві, яке мій батько власноруч вичавив у нашому марані в Телаві в жовтні тисяча дев'ятсот тридцять шостого року».",
            "A soft, wistful smile touches her lips: \"It traveled inside my analytical reagent crate bearing an official rubber-stamped warning label: *'Colloidal Iron Tannate — Acidity Reference Standard, Do Not Unseal in Light.'* Not a single warden dared sniff an inorganic standard... Inside rests the very last Saperavi pressed by my father's own hands in our Telavi *marani* wine-cellar during October 1936.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Вона легко проводить пучками пальців по темно-червоному воску на шийці глечика: «Тієї осені батько заклав у землю дванадцять глеків і дав мені цю малу хеладу зі словами: \"Не відкривай її зі страху чи самотності, доню. Розпечатай лише тоді, коли зустрінеш людину, поруч із якою чужина перестане бути чужиною\"».",
            "Her fingertips trace the dark red wax crowning the clay neck: \"That autumn my father buried twelve great *qvevri* amphorae in the earth and placed this small *khelada* in my hands, saying: 'Never uncork this out of fear or loneliness, little daughter. Break the wax only when you meet someone beside whom exile stops feeling like exile.'\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Затамоване серце", "Hushed Emotion"),
          text: L(
            "У підземеллі стає так тихо, що чути, як потріскує гніт воскової свічки. Вісім років арештів, втрат і крижаних зим ця тендітна двадцятидворічна дівчина берегла пів літра батьківського сонця — і сьогодні покликала за ним саме мене.",
            "Silence settles so deeply under the stone vault that I can hear the tiny beeswax wick singing. Through eight years of arrests, losses, and sub-zero winters, this slender twenty-two-year-old woman guarded half a liter of her father's sunlight—and tonight she brought me down to witness its opening."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Довірливий погляд", "Trusting Gaze"), emote: "✨" } },
          text: L(
            "«Візьміть свічку, Петре, а я понесу хеладу й дві маленькі глиняні піали нагору до малої пекарні — там ще теплий черінь після вечірнього хліба й чути, як за вікном співає весняна вода».",
            "\"Carry the candle for me, Petro, while I bring the *khelada* and two small glazed clay bowls up to the back kitchen—the hearth bricks are still warm from evening bread, and we can hear the spring snowmelt singing outside the casement.\""
          )
        },
        {
          bg: "kitchen",
          protagMood: L("Камерний затишок", "Candlelit Sanctuary"),
          text: L(
            "У порожній задній пекарні панує напівтемрява й лагідне, сонне тепло вистигаючої цегли. На чисто вимитому кленовому столі в кутку Ніно ставить дві крихітні полив'яні глиняні чаші, між ними — високу воскову свічку, а за прочиненою кватиркою у синьому квітневому повітрі ритмічно дзвенить весняна крапель.",
            "Up in the deserted back bakery reigns velvet half-shadow and the gentle, drowsy warmth of cooling brick. Across the scrubbed maple corner table Nino sets two tiny hand-glazed earthenware bowls flanking our single tall beeswax candle, while beyond the cracked casement April thaw-drops chime rhythmically through blue night air."
          )
        },
        {
          text: L(
            "Кінчиком малого складаного ножа Ніно обережно надколює восьмирічний телавійський віск довкола глиняного горлечка. Коли корок виходить із тихим зітханням, між нами повільно розгортається неймовірний, живий букет — дика чорна черешня, нагрітий сонцем кахетинський сланець, в'ялена слива, гранатова шкірка й далекий жовтень тридцять шостого року, ще не торкнутий бідою.",
            "With the tip of a small pocketknife Nino carefully scores and cracks the eight-year-old Telavi beeswax around the clay lip. As the cork draws free with a quiet sigh, an extraordinary living bouquet unfurls between us—wild black cherry, sun-warmed Kakhetian slate, dried damson plum, pomegranate rind, and the unbroken October sunlight of 1936."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Естетичне зачудування", "Quiet Reverence"),
          text: L(
            "Густе, майже чорно-рубінове Сапераві безшумно ллється у дві мілкі глиняні чаші, мов рідкий оксамит, ловлячи вогник свічки у своє темне дзеркало: «Тільки справжнє кахетинське вино з підземного квеврі має таку глибину, Ніно — світло свічки не проходить крізь нього наскрізь, а плаває на поверхні, наче зірка в осінньому ставку».",
            "Thick, nearly black-ruby Saperavi pours soundlessly like liquid velvet into the two shallow clay bowls, catching the candle flame on its dark mirror: \"Only true Kakhetian *qvevri* wine holds a darkness this deep, Nino—candlelight cannot pierce through it, so the flame floats on its surface like a single star on a midnight pond.\""
          )
        },
        {
          music: "lullaby",
          stage: { center: { char: "nino", mood: L("Скинута броня", "Armor Dropped"), emote: "💧" } },
          text: L(
            "Ніно ставить глечик на стіл, проте замість того, щоб підняти дзвінкий і життєрадісний грузинський тост, як вона звикла робити серед друзів, її пальці раптом дрібно тремтять на краю глиняної піали. Вперше від самого жовтня невтомна, сонячна господиня, яка годувала, втішала й оберігала всю шарашку, повністю скидає свою захисну усмішку.",
            "Nino sets the clay jug down, yet instead of lifting a spirited Georgian toast as she always does in company, her fingers suddenly tremble along the rim of her earthenware bowl. For the first time since October, the radiant caretaker who feeds, teases, and shelters our entire sharashka lets her cheerful hostess armor fall completely away."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Усі тут думають, ніби Ніно нічого не боїться, Петре... — шепоче вона, дивлячись у рубіновий відблиск вогника у своїй чаші. — \"Маленька Ніно завжди сміється, у Ніно завжди гарячі хачапурі в печі, Ніно ніколи не плаче\". А знаєте, який жах душив мене щоночі, коли я гасила лампу у своїй келії?»",
            "\"Everyone here imagines Nino is immune to fear, Petro...\" she whispers, gazing down into the ruby candle-reflection inside her bowl. \"'Little Nino is always laughing, Nino always keeps hot khachapuri in the oven, Nino never cries.' Do you know what terror choked me every single night after I blew out the lamp in my cell?\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Її голос опускається до оголеної, майже беззахисної щирості: «Я до смерті боялася, що за цим колючим дротом мине десять зим, поки я пектиму хліб для чужої розради, співатиму за чужими столами, лікуватиму чужу тугу — аж поки одного ранку не прокинуся сивою й порожньою всередині, нагодувавши цілий світ, тоді як моє власне серце тихо померло з голоду, ніким по-справжньому не люблене».",
            "Her voice drops to an unguarded, aching candor: \"I was terrified to death that ten winters would slip past behind barbed wire while I baked bread for everyone else's comfort, sang harmonies at everyone else's tables, mended everyone else's sorrow—until one morning I woke up grey and hollow inside, having fed the entire world while my own heart starved quietly to death, unheld.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибока ніжність", "Profound Tenderness"),
          text: L(
            "Я повільно кладу відкриту долоню на теплий кленовий стіл за пів дюйма від її пальців, не кваплячи й не лякаючи її сповіді: «З першого ж тижня в ізотопній залі я бачив, чого коштує ваша усмішка, Ніно. Це ніколи не була просто безтурботність — це була відвага блискучого вченого й великої душі, яка відмовилася віддати красу на поталу наглядачам».",
            "Slowly I lay my open palm palm-up on the scarred maple board half an inch beside her fingers, neither rushing nor startling her confession: \"From our very first week in the isotope nave I saw what your laughter cost, Nino. I never mistook it for mere cheerfulness—I recognized the fierce courage of a brilliant chemist and a generous soul refusing to surrender beauty to prison wardens.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Сльози й світло", "Luminous Vulnerability"), emote: "💗" } },
          text: L(
            "Вона підводить на мене великі карі очі, у яких від вологи подвоюється золотий язичок свічки, і легенько вкладає свої пальці в мою долоню: «Саме тому сьогодні я зняла батьківський віск, Петре. Інші дякували мені за теплий хліб або користувалися моїми таблицями очищення солей. А ви — єдина людина за сім років, яка подивилася і на мою хімію, і на мою ніжність як на дві половини однієї душі... і поставилася до обох як до святині».",
            "Lifting dark brown eyes in which glistening moisture doubles the golden candle-flame, she slips her fingers softly onto my palm: \"That is why my father's wax came off tonight, Petro. Others thanked me for hot bread or borrowed my lanthanide purification tables. You are the only human being in seven years who looked upon both my chemistry and my tenderness as two halves of a single soul—and treated them both as sacred.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ми разом робимо перший маленький ковток із глиняних чаш — вино густе, терпке, живе, мов поцілунок південної осені, — і Ніно тихо розповідає про свій дім: «Коли наприкінці вересня над Телаві сходить сонце, з виноградників Алазанської долини підіймається білий туман, а за сорок верст у небі рожевим золотом спалахує снігова стіна Великого Кавказу... І батько під старим горіхом прикладав вухо до землі над закопаними квеврі — слухав, чи доспівало молоде вино».",
            "Together we take our first small sip from the clay bowls—the wine deep, velvety, alive with southern autumn—and Nino speaks softly of home: \"When late-September dawn breaks above Telavi, white mist lifts off the Alazani Valley vineyards while forty versts across the sky the snow-wall of the Greater Caucasus blazes rose-gold... Under our old walnut tree my father used to press his ear to the earth above the buried *qvevri* amphorae, listening to hear whether the young wine had finished singing.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Туга за Києвом і надія", "Kyiv Longing & Hope"),
          text: L(
            "На її спогад я відповідаю найдорожчим образом власного дому: «А в Києві у травні, Ніно, на Володимирській гірці й бульварах над широким срібним Дніпром розквітають рожеві та білі свічки каштанів за університетськими вікнами, трамваї дзвонять униз до Подолу крізь бузкове повітря, і вечорами на терасах пахне молодою кавою й річковим вітром».",
            "I answer her memory with the dearest corner of my own lost world: \"And in Kyiv every May, Nino, along Volodymyrska Hill and the high boulevards overlooking the wide silver sweep of the Dnipro, pink-and-white horse-chestnut candles bloom outside university windows while tram bells ring down toward Podil through lilac-scented air and evening terraces smell of roasted coffee and river breeze.\""
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Ніжна мрія", "Sunlit Dream"), emote: "🌸" } },
          text: L(
            "Крізь вологі вії на її вустах розквітає повільна, трепетна усмішка: «Білі свічки київських каштанів над Дніпром і осіння лоза під снігами Кахетії... Мій батько завжди казав, що добра лоза з Телаві чудово приживається на київських пагорбах, якщо доглядати її теплими руками».",
            "Through glistening lashes a slow, tender smile blooms across her lips: \"White chestnut candles above the Dnipro, and autumn vines beneath the snow peaks of Kakheti... My father always swore a good Telavi vine roots splendidly on Kyiv hillsides when tended by warm hands.\""
          )
        },
        {
          text: L(
            "Вона підіймає свою маленьку глиняну чашу з Сапераві тридцять шостого року на рівень моєї; у тиші монастирської пекарні весняна крапель за вікном звучить так, ніби після довгих років криги нарешті рушив зупинений годинник. Бордова стрічка в її темних кучерях відсвічує тим самим глибоким рубіном, що й вино між нашими долонями.",
            "She raises her shallow clay bowl of 1936 Saperavi level with mine; inside the hushed monastery bakery, the April snowmelt chiming outside the casement sounds like a long-frozen clock finally starting to beat again. The burgundy ribbon in her dark waves catches the exact ruby gleam of the wine resting between our palms."
          )
        },
        {
          sfx: "heart",
          speaker: "nino",
          text: L(
            "«У Грузії перед головним тостом із хелади, яку берегли вісім років, кажуть тільки ту правду, яку готові нести за ці мури, Петре Миколайовичу, — шепоче Ніно, не відводячи від мене бездонного, люблячого погляду. — Скажіть мені чесно... коли цей дріт нарешті впаде, куди ми підемо з-за цього столу?»",
            "\"In Georgia, before drinking the true toast from a *khelada* guarded for eight winters, one speaks only the vow one is ready to carry beyond these walls, Petro Mykolaiovych,\" Nino whispers, holding my gaze with bottomless, unguarded devotion. \"Tell me honestly... when this barbed wire finally comes down, where do you and I walk from this table?\""
          )
        }
      ],
      choicePrompt: () => L(
        "ТОСТ САПЕРАВІ 1936 РОКУ — Яку обітницю дати Ніно над останнім батьківським вином?",
        "THE 1936 SAPERAVI TOAST — What Vow Do You Speak Over Her Father's Last Wine?"
      ),
      choices: () => [
        {
          label: L(
            "🍷 Ніжно обійняти її обличчя долонями, випити тост зап'ясток до зап'ястка й присягнути збудувати з нею один сонячний дім між Києвом і Кахетією",
            "🍷 Cradle her face gently, drink the 1936 toast wrist-to-wrist & vow to build a sunlit table between Kyiv and Kakheti together"
          ),
          tag: L("Ніно +15💗 | Честь +8 | Совість +6 (Освідчення)", "Nino +15💗 | Dignity +8 | Moral +6 (Romantic Confession)"),
          effects: { affection: { nino: 15 }, dignity: 8, moral: 6, noRivalry: true },
          next: "nino_ch_6_a"
        },
        {
          label: L(
            "🌿 Тепло стиснути її долоні й пообіцяти берегти її до останнього подиху, щоб особисто довести її живою й вільною до батьківських лоз у Телаві",
            "🌿 Clasp her hands with deep devotion & vow to protect her and see her safely back to her Telavi vines as her steadfast partner"
          ),
          tag: L("Ніно +10💗 | Бімба +5% | Честь +7", "Nino +10💗 | Bimba +5% | Dignity +7"),
          effects: { affection: { nino: 10 }, bimba: 5, dignity: 7, noRivalry: true },
          next: "nino_ch_6_b"
        },
        {
          label: L(
            "🕯️ М'яко відступити за межу офіційної чемності, сказавши, що ваше серце не має права давати обіцянок за колючим дротом",
            "🕯️ Step back gently into formal professional boundaries, telling her your heart cannot make promises behind barbed wire"
          ),
          tag: L("Ніно -6💗 | Честь +2", "Nino -6💗 | Dignity +2"),
          effects: { affection: { nino: -6 }, dignity: 2, noRivalry: true },
          next: "nino_ch_6_c"
        }
      ]
    },

    nino_ch_6_a: {
      bg: "kitchen",
      music: "lullaby",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Безмежна любов", "Wholehearted Devotion"),
          stage: { center: { char: "nino", mood: L("Сяюче щастя", "Radiant Tears of Joy"), emote: "💗" } },
          text: L(
            "Я обережно переплітаю своє праве передпліччя з її рукою у давньому тості «брудершафт серця» і вільною долонею лагідно торкаюся її теплої щоки під темним завитком волосся: «Ваше серце більше ніколи не голодуватиме, Ніно. За моє життя, за вашу науку й за той великий горіховий стіл, який ми поставимо разом — щоб навесні над ним цвіли київські каштани, а восени співало молоде Сапераві під сонцем Алазані».",
            "Gently linking my right forearm through hers in the ancient wrist-to-wrist vow while cradling her warm cheek beneath a dark curl with my free hand, I speak quietly and without reserve: \"Your heart will never starve another day on this earth, Nino. To our shared life, to your brilliant science, and to the long walnut table we will build together—where Kyiv chestnut blossoms shade us in May and young Saperavi sings under the Alazani sun every autumn.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Гаряча сльоза щастя зривається з її вій просто на мої пальці; ми одночасно п'ємо темно-рубінове вино тридцять шостого року, і коли порожні глиняні чаші торкаються столу, Ніно вся подається вперед у мої обійми, шепочучи просто біля моїх губ: «*Мравалжаміер*, коханий мій Петре... Довгих літ нашому дому».",
            "A single hot tear of pure joy spills from her lashes across my thumb; wrist-to-wrist we drink the dark ruby vintage of thirty-six together, and the instant our clay bowls touch the maple board Nino surges into my arms, whispering against my lips: \"*Mravalzhamier*, my beloved Petro... Many long years to our home.\""
          )
        },
        {
          sfx: "heart",
          text: L(
            "Коли наші губи нарешті зливаються в повільному, трепетному поцілунку, на них змішуються терпка солодкість останнього телавійського винограду, тепло живого воску й відчуття дому, знайденого всупереч усій імперії.",
            "When our lips meet at last in a slow, unhurried kiss, they taste of dark Telavi grapes, warm beeswax, and the fierce miracle of coming home to one another in defiance of an entire empire."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Ніжний спокій в обіймах", "Held & Home"), emote: "🌹" } },
          text: L(
            "Ще довго ми сидимо поруч на вузькій дубовій лаві перед теплою піччю: голова Ніно спокійно лежить у мене на грудях над стукотом серця, її пальці переплетені з моїми, а порожня батьківська *хелада* стоїть біля свічки, виконавши свій восьмирічний заповіт.",
            "Long afterward we sit close together on the narrow oak bench before the warm brickwork—Nino's dark head resting peacefully over my heartbeat, her fingers interlaced tightly with mine, while her father's empty clay *khelada* stands beside the candle flame, its eight-year covenant fulfilled at last."
          )
        },
        {
          text: L(
            "За вікном пекарні квітнева ніч світлішає на схід, і кожна крапля талої води з монастирського даху дзвенить як передвісник нашого спільного світанку.",
            "Beyond the bakery casement the April sky pales toward dawn, every drop of thawing snow from the monastery eaves chiming like a herald of the morning we now own together."
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_6_b: {
      bg: "kitchen",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Віддана ніжність", "Steadfast Tenderness"),
          stage: { center: { char: "nino", mood: L("Глибока вдячність", "Deeply Cherished"), emote: "🌿" } },
          text: L(
            "Я дбайливо накриваю обидві її долоні своїми біля глиняних чаш і дивлюся просто в її теплі карі очі: «Я даю вам слово честі киянина й вченого, Ніно: поки ми за цими мурами — ніхто не скривдить ні вас, ні вашу науку. А в той день, коли брама відчиниться, я особисто доведу вас живою й вільною до батьківського горіха над Алазанською долиною».",
            "Covering both her hands warmly around our clay bowls, I meet her luminous brown eyes steadily: \"You have my word of honor as a Kyivan and a physicist, Nino: so long as we stand inside these walls, no one lays a shadow on you or your chemistry. And the day those gates swing open, I will walk beside you all the way back to your father's walnut tree overlooking the Alazani Valley.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ніно глибоко, полегшено зітхає, ніби з її плечей нарешті зняли багаторічний камінь, і легенько торкається краєм своєї глиняної чаші до моєї з тихим мелодійним дзвоном: «За світанок над Алазанню й за каштани над Дніпром, мій найрідніший друже й захиснику. З вами мені більше не страшна жодна зима».",
            "Nino releases a long, shimmering breath as though years of solitary stone just lifted off her shoulders, touching her clay bowl lightly against mine with a soft earthen chime: \"To sunrise over the Alazani and chestnut blossoms above the Dnipro, my dearest partner and protector. Beside you, no winter on earth frightens me anymore.\""
          )
        },
        {
          text: L(
            "Ми повільно допиваємо дорогоцінне Сапераві тридцять шостого року під тихий передзвін весняної крапелі, обговорюючи, як уже завтра запустимо її новий лантаноїдний каскад на повну потужність.",
            "Slowly we finish the precious 1936 Saperavi to the gentle chime of April thaw outside, already sketching how tomorrow morning we will bring her full lanthanide cascade online across the main hall."
          )
        },
        {
          speaker: "nino",
          stage: { center: { char: "nino", mood: L("Лагідне тепло", "Serene Warmth"), emote: "💗" } },
          text: L(
            "Перед тим як загасити свічку, Ніно підіймається навшпиньки й залишає на моїй щоці довгий, теплий поцілунок із ароматом кахетинського вина й бджолиного воску: «На добраніч, батоно Петре. Тепер я знаю, що дочекаюся весни».",
            "Before blowing out the beeswax taper, Nino rises on tiptoe to press a lingering, warm kiss to my cheek scented with Kakhetian wine and honey-wax: \"Goodnight, Batono Petro. Tonight I know for certain we will reach the spring.\""
          )
        },
        {
          text: L(
            "Порожню глиняну *хеладу* вона не ховає назад у підвал — ставить на верхню полицю пекарні з гілочкою верби, як перший знак свободи, що вже близько.",
            "Rather than burying the empty clay *khelada* back underground, she sets it boldly on the top bakery shelf with a sprig of budding willow—our first quiet banner of approaching freedom."
          )
        }
      ],
      next: "week_after_weekday"
    },

    nino_ch_6_c: {
      bg: "kitchen",
      music: "valse_noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Стримана меланхолія", "Restrained Melancholy"),
          stage: { center: { char: "nino", mood: L("Тихий біль і гідність", "Wounded Grace"), emote: "🕯️" } },
          text: L(
            "Я обережно підіймаю глиняну піалу в шанобливому поклоні, але м'яко прибираю долоню зі столу: «За світлу пам'ять вашого батька і за ваше повернення в Телаві, дорога Ніно. Ви заслуговуєте на цілий сонячний світ... але людина під конвоєм не має права давати серцю обіцянок, яких завтра може не дозволити виконати доля».",
            "Lifting the shallow clay bowl in respectful salute, I gently withdraw my hand from hers across the maple board: \"To your father's noble memory and your safe homecoming to Telavi, dear Nino. You deserve an entire sunlit world... yet a prisoner under guard has no right to make promises of the heart that fate tomorrow may forbid him to keep.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ніно завмирає на секунду; волога в її карих очах не проливається — вона приймає удар із тією самою тихою грузинською шляхетністю, з якою колись слухала вирок: «Розумію, Петре Миколайовичу. Краще чесна межа сьогодні, ніж непевне слово. Випиймо ж просто як добрі колеги — за батьківський виноградник».",
            "Nino stills for a heartbeat; the moisture brimming in her brown eyes refuses to spill as she absorbs the boundary with silent Kakhetian grace: \"I understand, Petro Mykolaiovych. An honest boundary tonight is kinder than a hesitant vow. Let us drink simply as trusted colleagues, then—to my father's vineyard.\""
          )
        },
        {
          text: L(
            "Ми випиваємо темне, терпке вино тридцять шостого року майже мовчки; воно зігріває груди, але між нашими чашами на вузькому столі раптом пролягає невидима тінь монастирських ґрат.",
            "We drink the dark, velvety 1936 vintage in near-silence; it warms the ribs, yet across the narrow candlelit board an invisible shadow of monastery iron settles quietly between our bowls."
          )
        },
        {
          text: L(
            "Акуратно закоркувавши решту Сапераві назад у глиняну *хеладу*, Ніно гасить свічку двома пальцями, бажає мені спокійної ночі рівним, лагідним голосом і першою підіймається сходами у темний коридор.",
            "Stoppering what remains of the Saperavi carefully back inside the clay *khelada*, Nino pinches out the candle wick, wishes me a quiet goodnight in a steady, courteous voice, and ascends the dark stairwell ahead of me alone."
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();
