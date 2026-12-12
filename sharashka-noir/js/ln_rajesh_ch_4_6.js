// FULL NOVELLA-LENGTH BILINGUAL MODULE: DR. RAJESH 'RAJ' CHATTERJEE (CHAPTERS 4–6)
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // CHAPTER 4: THE MONSOON CLOUD-CHAMBER HARP & MUSIC OF INVISIBLE STARS
    // =========================================================================
    rajesh_ch_4: {
      chapter: () => L("Д-Р РАДЖЕШ ЧАТТЕРДЖІ • РОЗДІЛ 4: МУСОННА АРФА НЕВИДИМИХ ЗІРОК", "DR. RAJESH CHATTERJEE • CH. 4: THE MONSOON CLOUD-CHAMBER HARP"),
      bg: "lab",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Нічна зацікавленість", "Midnight Curiosity"),
          text: L(
            "Глуха січнева північ скувала високі склепіння монастирської нави крижаною памороззю, але в центрі оптичного столу горить вугільна дугова лампа, розливаючи навколо блакитно-срібне сяйво, схоже на тропічний місяць над Хуґлі. Я піднімаюся чавунними сходами з крейдою на манжетах і раптом зупиняюся: під темним бароковим куполом лунають ніжні срібні перебори — наче перші краплі теплої зливи падають у мідні чаші з жасмином.",
            "Deep January midnight has rimed the high monastery vaults in silver frost, yet down on the central optical bench a carbon-arc lamp pools blue-white radiance like a tropical moon above the Hooghly. Climbing the iron gallery steps with chalk on my cuffs, I halt in genuine wonder: delicate silver plucks are echoing beneath the dark baroque dome, like warm rain falling into brass bowls of jasmine."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Сяюче натхнення", "Luminous Absorption"), emote: "✨" } },
          text: L(
            "Біля великої скляно-латунної камери Вільсона на весь свій майже двометровий зріст випростався доктор Раджеш Чаттерджі; його бордово-золотий вовняний шарф охайно заправлений під твідовий піджак і білий халат, а круглі дротяні окуляри ловлять подвійні півмісяці дугового світла. Щоразу, коли поршень розширення м'яко зітхає вниз, у перенасиченій спиртовій парі на тлі чорного оксамиту спалахують тонкі перламутрові нитки.",
            "Beside a gleaming glass-and-brass Wilson expansion cloud chamber stands Dr. Rajesh Chatterjee at his full six feet three inches, burgundy-and-gold wool scarf tucked neatly beneath his tweed lapel and white lab coat, round wire spectacles catching twin crescents of arc-light. Each time the expansion piston sighs downward, slender mother-of-pearl filaments blossom through supersaturated alcohol vapor against black velvet."
          )
        },
        {
          sfx: "geiger",
          stage: { left: { char: "sofiya", mood: L("Зачарована увага", "Spellbound Focus"), emote: "🌙" }, center: { char: "rajesh", mood: L("Тепла посмішка", "Radiant Calm"), emote: "🎵" }, right: { char: "gena", mood: L("Дитячий захват", "Wide-Eyed Awe"), emote: "⚡" } },
          text: L(
            "Обабіч столу, затамувавши подих, застигли Софія та аспірант Гена П'ятаков. Коли верхній і нижній лічильники Гейгера-Мюллера спрацьовують одночасно, крихітний електромагніт ледь чутно щипає одну з чотирьох фосфористо-бронзових струн, натягнутих над кедровою декою від розбитої парафіяльної фісгармонії: «дзінь... тінь-дзінь... плінк».",
            "Flanking the bench in hushed fascination stand Dr. Sofiya and Aspirant Gena Pyatakov. Whenever the upper and lower Geiger-Müller tubes fire in coincidence, a miniature relay electromagnet gently plucks one of four phosphor-bronze wires stretched across a cedar soundboard salvaged from a broken parish harmonium: *ting... ting-ting... plink*."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Я піднявся сюди годину тому лише по логарифмічну лінійку й досі не можу зрушити з місця, професоре Болбочан! Ви тільки послухайте — на двадцять метрів довкола немає жодного грама урану, а прилад із фотографічних міхів, старих реле й уламків фісгармонії виграє акорди просто з порожнього повітря!»",
            "\"I came upstairs an hour ago just to fetch a slide rule and haven't moved an inch, Professor Bolbochan! Listen to this—there isn't a gram of uranium within twenty meters of this bench, yet an apparatus built from camera bellows, scrap relays, and harmonium reeds is singing chords out of empty air!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Радж м'яко торкається латунного обода камери довгими смаглявими пальцями, і його посмішка одразу зігріває крижану залу: «Зовсім не з порожнього повітря, мій юний друже, — з цілого океану! На висоті десяти тисяч метрів над нашими зимовими хмарами первинні протони, старіші за Гімалаї, розбивають ядра азоту й посилають зливу мюонів просто крізь вишки НКВС, колючий дріт і три метри монастирського вапняку без жодної перепустки».",
            "Raj taps the brass rim gently with long brown fingers, his radiant Calcutta smile warming the freezing hall at once: \"Not empty air at all, my young friend—an entire ocean! Ten thousand meters above our winter clouds, primary protons older than the Himalayas shatter nitrogen nuclei and send cosmic-ray muons pouring straight through NKVD watchtowers, barbed wire, and three meters of monastery limestone without pausing to show a pass.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія нахиляється ближче до фацетного скла, і в її темних очах відбиваються блакитні іскри: «Погляньте на це народження електрон-позитронної пари — дві срібні спіралі розходяться в протилежні боки в полі котушок Гельмгольца! Ви ж налаштували кожну струну деки на окремий кут збігу, правда, Раджеше?»",
            "Sofiya leans closer to the bevelled glass, blue sparks dancing in her dark eyes: \"Look at that electron-positron pair creation—two slender pearl spirals parting in mirror curves through the Helmholtz field! You tuned each wire of the harmonium bridge to a distinct coincidence angle, didn't you, Rajesh?\""
          )
        },
        {
          music: "lab",
          speaker: "bolbochan",
          protagMood: L("Аристократичне схвалення", "Appreciative Salon Wit"),
          text: L(
            "Я ступаю в коло срібного світла, склавши руки на грудях і ледь підкрутивши вус: «Зенітні мюони звучать у чистому ре, широкі каскадні зливи — у квінті ля, а м'які електрони віддачі — у високому фа-дієзі. Дорогий докторе Чаттерджі, у Київській консерваторії брали по три карбованці за квиток на камерні концерти зі значно слабшою математичною дисципліною».",
            "Stepping into the circle of silver light, I fold my arms with an appreciative glint above my handlebar mustache: \"Zenith muons in D-natural, wide-angle cascade showers in A-fifth, and soft knock-on electrons in high F-sharp. My dear Dr. Chatterjee, the Kyiv Conservatory used to charge three rubles a seat for chamber recitals with far weaker mathematical discipline than this.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Радж тихо й мелодійно сміється — цей глибокий грудний звук розганяє монастирську холоднечу краще за чавунну грубку: «О, Петре! Лише учень академіка Кравчука здатен безпомилково впізнати інтервали ще до того, як гляне на вольтметр! У Президенсі-коледжі в Калькутті професор Бозе казав нам: детектор, достатньо чесний, щоб казати правду про Всесвіт, заслуговує на голос, який не лякає нічного сторожа».",
            "Raj laughs softly—a rich, musical rumble that banishes the nave's chill better than any iron stove: \"Ah, Petro! Only a pupil of Academician Kravchuk would identify the harmonic intervals before reading the voltmeter! Back at Presidency College in Calcutta, Professor Bose used to tell us that any detector honest enough to tell the truth about the cosmos deserves a voice gentle enough not to startle the night watchman.\""
          )
        },
        {
          sfx: "geiger",
          text: L(
            "Раптовий космічний каскад — «дзінь-плінк-тінь-дзінь!» — одночасно прокреслює чорне оксамитове дно камери чотирма гіллястими сріблясто-білими туманними слідами. Гена аж затамовує подих, підносячи пальці майже впритул до холодного скла, заворожений тим, як краплинки конденсату пливуть, немов крихітні Чумацькі Шляхи, перш ніж розтанути в темряві.",
            "A sudden cascade shower—*ting-plink-ting-ting!*—illuminates the black velvet floor of the chamber with four branching silver-white mist trails at once. Gena catches his breath, lifting two fingers near the cold glass without quite touching it, entranced as the alcohol droplets drift like miniature Milky Ways before dissolving back into dark vapor."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Усю осінь на московських семінарах нам втовкмачували, що фізика — це таблиці бронепробивності, радіуси ураження й службові допуски... — тихо зізнається хлопець, не відводячи очей від камери. — Я вже майже забув, чому в дев'ятому класі закохався в науку. А воно ж виглядає так, ніби далекі зорі розписуються пером на склі».",
            "\"All autumn in our Moscow seminars they hammered into us that physics means armor-penetration tables, blast radii, and clearance forms...\" the boy murmurs without looking away from the chamber. \"I'd nearly forgotten why I fell in love with a cloud chamber in ninth grade. It looks like distant stars signing their own names in frost.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія лагідно кладе долоню Гені на рукав, позираючи на високий годинник біля колони, стрілки якого вже перевалили за першу ночі: «Збережи це відчуття завтра о дев'ятій ранку, Гено, коли будемо зводити похибки борних лічильників. Ходімо — якщо ми зараз не залишимо цих двох джентльменів біля їхньої небесної арфи, вранці нас не добудиться навіть старшина Дар'я».",
            "Sofiya rests a kind hand on Gena's sleeve, glancing toward the tall pillar clock past one in the morning: \"Hold onto that feeling at nine tomorrow when we reconcile the boron counter margins, Gena. Come—if we don't leave these two gentlemen to their celestial harp now, even Sergeant Darya won't wake us for roll call.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Неохоче згорнувши зошит під пахву, Гена з щирою пошаною киває Раджу й мені на прощання, а Софія через плече дарує нам теплий, ледь помітний розуміючий усміх. Їхні кроки стихають унизу на гвинтових сходах, і величезна склепінчаста нава занурюється в глибоку, кришталеву тишу.",
            "Reluctantly tucking his workbook under one arm, Gena bows goodnight to Raj and me with unfeigned reverence while Sofiya offers a warm, quietly knowing half-smile over her shoulder. Their footsteps fade down the spiral staircase, leaving the vast vaulted nave wrapped in crystalline stillness."
          )
        },
        {
          music: "tender",
          clearStage: true,
          stage: { center: { char: "rajesh", mood: L("Тиха задума", "Contemplative Warmth"), emote: "🌧️" } },
          text: L(
            "Тепер під високими арками чути лише розмірений подих поршня та поодинокі срібні «плінк» далеких космічних мандрівників. Дугова лампа кидає на припорошені крейдою кам'яні плити дві довгі тіні — мою та Раджеву, що майже торкаються плечима біля сяючого циліндра.",
            "Under the high stone ribs nothing stirs now save the rhythmic hush of the expansion piston and the solitary silver *plink* of a passing cosmic traveller. Across the chalk-dusted flagstones, the carbon-arc lamp casts two long shadows—mine and Raj's, shoulders nearly touching beside the glowing cylinder."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Радж підкручує реостат котушки на пів міліампера, і його голос стає тихим, оксамитово-глибоким: «Чуєш цей нерівний, неквапливий ритм, Петре? Точнісінько так перші червневі краплі мусону стукають по бляшаному дашку материної веранди на Коледж-стріт у Калькутті, коли вуличні ліхтарі шиплять у теплій зливі й пахне мокрим жасмином».",
            "Adjusting the coil rheostat by half a milliamp, Raj lowers his voice to an intimate, velvety cadence: \"Do you hear that irregular, unhurried cadence, Petro? It sounds exactly like the first June monsoon drops striking the tin eaves of my mother's veranda on College Street in Calcutta, when gas streetlamps hiss in warm rain and the whole lane smells of wet jasmine.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Ліричний спокій", "Poetic Kinship"),
          text: L(
            "Я стаю зовсім поруч із його твідовим плечем, стежачи, як гостра, мов лезо, мюонна лінія прорізає камеру згори донизу: «У червні в Києві, коли гроза накочується з-за Дніпрових круч на каштанові бульвари, перші краплі б'ють у мідні підвіконня тією самою срібною нотою. Дивна річ — вісім тисяч кілометрів гір і фронтів стискаються до ширини скляного циліндра».",
            "Stepping right up beside his tweed shoulder, I watch a razor-straight muon track slice cleanly down the chamber: \"In Kyiv in June, when a summer storm rolls off the Dnipro bluffs over the chestnut boulevards, the first drops strike copper windowsills with that exact silver note. Strange how eight thousand kilometers of mountains and battlefronts shrink to the width of a glass cylinder.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Радж повертає голову до мене; блакитне світло дуги м'яко золотить бурштиново-карі очі за круглими скельцями та вишиту нитку його шарфа: «Подумай лишень, звідки прилетіла ця частинка, Петре. Можливо, з Крабоподібної туманності або з наднової зорі, яка спалахнула ще до того, як людство вигадало прапори, паспорти й тюремні табори».",
            "Raj turns toward me, the blue arc-light catching the deep amber-brown behind his round lenses and the gold weave of his scarf: \"Think where that single particle began its journey, Petro. Perhaps the Crab Nebula, perhaps a supernova remnant that flared before human beings ever invented flags, passports, or prison camps.\""
          )
        },
        {
          text: L(
            "Усередині камери розквітає ще одна подвійна спіраль — електрон і позитрон розходяться плавними дзеркальними дугами, немов двоє танцівників, що розмикають руки над темною водою. Висока струна фа-дієз озивається один раз і довго тремтить у прохолодному повітрі між нашим подихом.",
            "Inside the chamber another twin spiral blooms—an electron and a positron parting in graceful mirror arcs like dancers releasing hands over dark water. The high F-sharp wire chimes once, its silver overtone lingering softly in the cool air between our mingled breath."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Кожен вартовий надворі, що тупотить валянками біля прожектора, щиро вірить, ніби цей монастир замкнений наглухо, — ледь чутно мовить Радж. — А шістдесят разів на хвилину зоряне світло спокійно проходить крізь їхні мури й торкається наших долонь. Жоден цензор не здатен викреслити мюон, Петре; у всьому НКВС немає колючого дроту з достатнім поперечним перерізом, щоб заборонити Всесвіту навідувати нас».",
            "\"Every sentry stamping his felt boots under the searchlights outside sincerely believes this monastery is sealed shut,\" Raj murmurs softly. \"Yet sixty times a minute, starlight walks calmly through their stone walls and touches our hands. No censor can redact a muon, Petro; the entire NKVD possesses no barbed wire with a cross-section wide enough to stop the universe from visiting us.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха відвертість", "Quiet Aristocratic Candor"),
          text: L(
            "«Мій учитель Михайло Кравчук сказав майже те саме останньої київської осені перед арештом — що інтеграли й зоряне небо не належать жодному наркомату, а лише тим розумам, які не розучилися розмовляти між собою, — відповідаю я тихо. — Хоча мушу визнати, Радже, навіть Кравчук не здогадався б акомпанувати космічним променям на фісгармонії».",
            "\"My teacher Mykhailo Kravchuk said something cousin to that the last autumn I saw him in Kyiv—that integrals and starlight belong to no commissariat, only to minds brave enough to keep conversing,\" I reply quietly. \"Though I confess, Raj, even Kravchuk never thought of accompanying cosmic rays on a salvaged harmonium.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Беззахисна щирість", "Unguarded Tenderness"), emote: "💫" } },
          speaker: "rajesh",
          text: L(
            "На кутиках Раджевих уст лягає лагідна, несподівано вразлива тінь: «Хочеш, я теж зізнаюся у страшній єресі? У Кембриджі, та й у деяких професорських клубах Калькутти, де британські комісари пили херес, крізь високого бенгальця в окулярах часто дивилися, наче крізь порожнє скло: ввічливі оплески за рівняння — і зачинені двері після семінару».",
            "A gentler, unexpectedly vulnerable expression softens the corners of Raj's mouth: \"Shall I confess a terrible heresy of my own? At Cambridge, and even in certain senior common rooms in Calcutta where British commissioners sipped sherry, people often looked right through a tall Bengali fellow in spectacles as though he were glass himself—polite applause for his equations, closed doors after seminar.\""
          )
        },
        {
          sfx: "heart",
          speaker: "rajesh",
          text: L(
            "Він робить півкроку ближче, так що ворсистий рукав його твіду легко торкається мого зап'ястя: «А тут, посеред фортеці НКВС у двадцятиградусний мороз, коли я стою біля твоєї дошки й слухаю, як ти з цією неперевершеною київською впертістю захищаєш кожен дисперсійний член... я вперше в житті не почуваюся невидимим. Поруч із тобою, Петре, ця крижана нава здається вільнішою за будь-який закритий факультетський клуб».",
            "He takes a half-step closer so the warm tweed of his sleeve brushes my wrist: \"Yet here, inside an NKVD fortress at twenty below zero, standing beside your chalkboard while you defend every dispersion term with that magnificent Kyiv stubbornness... for the first time in my life I never feel invisible. With you in the room, Petro, this frozen nave feels freer than any gated faculty club I ever knew.\""
          )
        },
        {
          text: L(
            "Повільний, яскравий позитронний слід вигинається дугою просто між нашими відображеннями на фацетному склі, а бронзова струна відповідає йому одним кришталевим, протяжним «дзінь». Радж не відступає ні на міліметр — його темні очі дивляться в мої у сріблясто-блакитному сяйві дуги: спокійно, відкрито й тепло, мов червневий дощ над Індією.",
            "A slow, brilliant positron trail curls right between our twin reflections in the bevelled glass while the bronze wire answers with a single lingering *ting*. Raj does not step back an inch; in the blue-silver glow of the arc lamp, his dark eyes hold mine—steady, unguarded, and warm as June rain over Bengal."
          )
        }
      ],
      choicePrompt: () => L("Срібний відблиск камери Вільсона освітлює обличчя Раджа в нічній тиші собору. Як ви відповісте?", "The silver arc-light of the cloud chamber illuminates Raj's face in the quiet nave. How do you respond?"),
      choices: () => [
        {
          label: L("Стати пліч-о-пліч у срібному світлі, разом провести пальцем уздовж спіралі позитрона на склі й сказати, що його тепло тримає живим пів цього монастиря.", "Stand close beside him in the silver arc-light, trace a curling positron track together on the glass, and tell him his warmth has kept half this monastery alive."),
          tag: L("Радж +12💗 | Бімба +6% | Гідність +7", "Raj +12💗 | Bimba +6% | Dignity +7"),
          effects: { affection: { rajesh: 12 }, bimba: 6, dignity: 7, noRivalry: true },
          next: "rajesh_ch_4_a"
        },
        {
          label: L("Спільно спроєктувати схему антизбігів на основі його космічної арфи, щоб удвічі зменшити хибний фон нейтронних детекторів «Бімби-1».", "Co-design a coincidence-veto circuit using his cosmic-ray harp to cut false background counts in Bimba-1's neutron detectors by half."),
          tag: L("Радж +10💗 | Бімба +9%", "Raj +10💗 | Bimba +9%"),
          effects: { affection: { rajesh: 10 }, bimba: 9, noRivalry: true },
          next: "rajesh_ch_4_b"
        },
        {
          label: L("Суворо наказати йому негайно від'єднати акустичні струни, поки Крутов не приписав нам «містичний естетизм».", "Tell him gruffly to disconnect the acoustic chimes before Krutov calls it 'mystical aestheticism'."),
          tag: L("Холодний острах (Радж -7💗 | Підозра -2)", "Cold Caution (Raj -7💗 | Suspicion -2)"),
          effects: { affection: { rajesh: -7 }, resentment: { rajesh: 1 }, suspicion: -2, noRivalry: true },
          next: "rajesh_ch_4_c"
        }
      ]
    },

    rajesh_ch_4_a: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Ніжна щирість", "Gentle Intimacy"),
          stage: { center: { char: "rajesh", mood: L("Затамований подих", "Softly Breathless"), emote: "💗" } },
          text: L(
            "Я не шукаю рятівного жарту — натомість ступаю ще на півкроку ближче в срібне коло дуги, так що моє плече щільно спирається об його високе плече, і піднімаю забруднений крейдою вказівний палець, проводячи ним по прохолодному склу слідом за витонченою спіраллю позитрона.",
            "Instead of retreating behind dry salon wit, I step closer into the silver circle until my shoulder rests squarely against his tall frame, lifting a chalk-dusted forefinger to trace the fading positron spiral across the cool outer glass."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Ти помиляєшся лише в одному, Радже, — кажу я тихо, дивлячись просто в його темні очі за скельцями. — Стіни цього монастиря давно промерзли б наскрізь разом із нами всіма, якби ти не носив під своїм твідом ціле калькуттське сонце. Ти навіть не уявляєш, скільки життя повертає мені одна твоя присутність біля тієї дошки».",
            "\"You are mistaken about only one thing, Raj,\" I murmur, holding his dark gaze behind the wire lenses. \"The stones of this monastery would have frozen every one of us from the inside out months ago if you didn't carry a whole Calcutta sun beneath your tweed jacket. You have no idea how much life simply seeing you across that chalkboard restores to me.\""
          )
        },
        {
          sfx: "heart",
          stage: { center: { char: "rajesh", mood: L("Глибоке зворушення", "Radiant Devotion"), emote: "✨" } },
          text: L(
            "Подих Раджа ледь чутно перехоплює; його довгі теплі пальці піднімаються до скла й м'яко лягають поруч із моєю рукою, зігріваючи мої кісточки пальців, поки вздовж того самого шляху всередині камери спалахує нова перламутрова нитка.",
            "Raj's breath catches softly; lifting his long warm fingers to the cylinder, he rests them directly against my knuckles on the glass just as a fresh mother-of-pearl trail ignites along the exact curve beneath our hands."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Тоді нехай зима триває скільки завгодно, Петре, — шепоче він майже біля моєї скроні, і в його голосі тремтить усмішка, — якщо в кінці кожного робочого дня ми слухатимемо зоряний мусон разом».",
            "\"Then winter may last as long as it pleases, Petro,\" he whispers near my temple, a radiant tremor of a smile in his voice, \"so long as we listen to the starlight monsoon together at the close of day.\""
          )
        },
        {
          text: L(
            "Бронзова струна озивається ще одним чистим срібним акордом над нашими злитими тінями, і ми ще довго стоїмо пліч-о-пліч біля блакитного сяйва камери, не бажаючи порушувати цю тиху свободу.",
            "The bronze harmonium wire answers with one more pure silver chime above our joined shadows, and for a long time neither of us moves his hand from the glass or breaks that quiet freedom."
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_4_b: {
      bg: "lab",
      music: "lab",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Науковий азарт", "Inspired Co-Creator"),
          stage: { center: { char: "rajesh", mood: L("Блискуче осяяння", "Dazzled Realization"), emote: "⚡" } },
          text: L(
            "Я вдивляюся у його подвійне кільце лічильників Гейгера над камерою, і раптом фізика сплітається з поезією в бездоганне рішення: «Радже, та ти ж щойно врятував нашу метрологію! Якщо подати імпульс збігу з твоєї мусонної арфи як сигнал заборони на борні детектори „Бімби-1“, ми відсічемо майже половину паразитного космічного фону!»",
            "Studying his dual Geiger ring above the cylinder, I feel poetry lock seamlessly into experimental elegance: \"Raj, do you realize you've just rescued our core metrology?! If we feed a coincidence pulse from your monsoon harp as an anti-coincidence veto gate into Bimba-1's boron neutron counters, we strip away nearly half our false background noise!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Очі Раджа за круглими окулярами спалахують дитячим захватом: «Парасолька антизбігів! Зоряне світло саме чемно стукатиме у двері й казатиме: „Не плутайте мене з нейтронами поділу!“ Геніально, Петре — у мене в шухляді якраз є вільний тиратрон!»",
            "Behind his round spectacles Raj's eyes flare with delighted recognition: \"An anti-coincidence umbrella! Starlight politely knocking first to announce 'Do not mistake me for fission neutrons!' Magnificent, Petro—I have a spare thyratron triode right in my bench drawer!\""
          )
        },
        {
          text: L(
            "Розстеливши один аркуш міліметрівки на двох, ми схиляємося над паяльником так близько, що край його бордово-золотого шарфа раз у раз торкається мого плеча, а каніфольний димок змішується з ароматом кардамону.",
            "Spreading a single sheet of graph paper between us, we lean over the soldering iron close enough that the fringe of his burgundy-and-gold scarf brushes my shoulder whilepine-rosin smoke mingles with the faint scent of cardamom."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "О другій ночі похибка фону на осцилографі падає на сорок вісім відсотків — але Радж із змовницьким підморгуванням залишає високу струну фа-дієз під'єднаною на окремий тумблер: «Це наш особистий нічний канал із Калькуттою й Києвом, професоре».",
            "By two in the morning false background counts drop by forty-eight percent on the oscilloscope—though with a conspiratorial wink, Raj leaves the high F-sharp wire wired to a private toggle switch: \"Our personal night line between Calcutta and Kyiv, Professor.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_4_c: {
      bg: "lab",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Сувора маска", "Guarded Severity"),
          stage: { center: { char: "rajesh", mood: L("Пригасле світло", "Quietly Dimmed"), emote: "🥀" } },
          text: L(
            "Згадавши ранковий обхід інспекції, я примушую себе надіти крижану адміністративну маску й сухо киваю на кедрову деку: «Від'єднайте струни фісгармонії негайно, докторе Чаттерджі. Якщо люди Крутова почують у наві музичні перебори, завтра на столі лежатиме донос про містичний бенгальський естетизм за державний кошт».",
            "Remembering tomorrow's inspection rounds, I force a flinty administrative mask over my face and nod curtly toward the cedar soundboard: \"Unhook the harmonium wires at once, Dr. Chatterjee. If Krutov's clerks hear musical chimes echoing in the nave, tomorrow's dossier will accuse this lab of mystical Bengali aestheticism at state expense.\""
          )
        },
        {
          text: L(
            "Живе, довірливе сяйво за круглими окулярами Раджа миттєво тьмяніє на півтону. Без жодного слова докору він обережно знімає латунний затискач із котушки реле — і наступна яскрава спіраль позитрона розквітає під склом у мертвій механічній тиші.",
            "At once the luminous candor behind Raj's wire spectacles dims by half a shade. Without a word of protest, he slips the brass alligator clip off the relay coil—and the next bright positron spiral blossoms beneath the glass in dead mechanical silence."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Звісно, професоре Болбочан, — ввічливо й дуже тихо промовляє він, згортаючи свій лабораторний журнал. — Іноді я забуваю, як легко тюремні стіни лякаються музики. На добраніч».",
            "\"Of course, Professor Bolbochan,\" he murmurs with quiet, uncomplaining courtesy, closing his laboratory ledger. \"Sometimes one forgets how easily prison walls are frightened by music. Goodnight.\""
          )
        },
        {
          text: L(
            "Я спускаюся темними сходами до бараку з відчуттям, що відвів біду від відділу, — але раптова німота під високим куполом тисне на плечі важче за свинець.",
            "Walking back down the dark iron stairs toward the dormitory, I tell myself I kept the department safe—yet the sudden muteness beneath the high vault weighs on my shoulders heavier than lead."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // CHAPTER 5: TAGOREAN SPINE AGAINST THE INSPECTOR & THE TEHRAN POSTCARD
    // =========================================================================
    rajesh_ch_5: {
      chapter: () => L("Д-Р РАДЖЕШ ЧАТТЕРДЖІ • РОЗДІЛ 5: ТАГОРІВСЬКИЙ ХРЕБЕТ І ЛИСТІВКА З ТЕГЕРАНА", "DR. RAJESH CHATTERJEE • CH. 5: TAGOREAN SPINE & THE TEHRAN POSTCARD"),
      bg: "cafeteria",
      music: "crisis",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Спокійна чайна пауза", "Afternoon Tea Respite"),
          stage: { left: { char: "nino", mood: L("Тепла бесіда", "Lively Comradeship"), emote: "☕" }, right: { char: "rajesh", mood: L("Лагідна гостинність", "Gentle Hospitality"), emote: "🌿" } },
          text: L(
            "О четвертій пополудні в Комбінатській їдальні № 1 парують казани з ячмінним узваром, а заґратовані вікна запітніли від лютого за ними. За кутовим сосновим столом Радж дістає крихітну латунну коробочку й щедро ділиться з Ніно та мною дрібкою товченого зеленого кардамону до бляшаних кухлів, аж раптом подвійні двері з гуркотом розчахуються.",
            "At four in the afternoon inside Combine Stolovaya No. 1, steam from barley-tea cauldrons fogs the barred windows against the February frost outside. At our corner pine bench Raj has just opened a tiny brass tin to share his last pinch of crushed green cardamom into Nino's aluminium mug and mine when the double doors bang wide."
          )
        },
        {
          stage: { left: { char: "krutov", mood: L("Чванькуватий наскок", "Pompous Ambush"), emote: "📋" }, right: { char: "rajesh", mood: L("Незворушний спокій", "Serene Composure"), emote: "👓" } },
          text: L(
            "У супроводі двох референтів у шкіряних портупеях до зали вкочується академік Крутов із пухкою текою під пахвою, окидаючи ряди столів поглядом митника, що шукає контрабандну людську гідність. Помітивши бордово-золотий шарф Раджа серед сірих халатів, московський ревізор із масною театральною посмішкою прямує просто до нашої лави.",
            "Flanked by two leather-belted clerks, Academician Krutov marches down the aisle with a bulging dossier under his arm, scanning the benches like a customs inspector hunting contraband human dignity. Spotting Raj's burgundy-and-gold wool scarf amidst gray smocks, the Moscow plenipotentiary pivots straight toward our table with an oily, theatrical sneer."
          )
        },
        {
          sfx: "stamp",
          speaker: "krutov",
          text: L(
            "Крутов з розмаху ляскає друкованим аркушем атестації просто біля Раджевого кухля, розхлюпуючи гарячий чай на клейонку: «А, громадянине Чаттерджі! Усе бавитеся в колоніального чайного поета, поки горять державні графіки по урану? Іноземний техвідділ переглянув ваші заявки на камери Вільсона — відверто кажучи, Москва не має часу на сентиментальних мрійників зі струнами».",
            "Krutov slaps a typed evaluation form flat beside Raj's tin mug, splashing dark tea across the oilcloth: \"Ah, Citizen Chatterjee! Still playing colonial tea-house poet while state uranium schedules burn? The Foreign Technical Directorate reviewed your cloud-chamber requisitions—frankly, Moscow has thin patience for sentimental tropical daydreamers fiddling with harmonium wires.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Крижана відсіч", "Flinty Kyiv Precision"),
          text: L(
            "Я починаю підводитися з лави, і мій голос стає сухим, мов удар скальпеля: «Академіку Крутов, схема антизбігів доктора Чаттерджі за три доби вдвічі знизила похибку наших нейтронних лічильників, чого ваша московська комісія не спромоглася зробити за пів року—»",
            "Half-rising from the bench, I let my voice drop to razor-edged calm: \"Academician Krutov, Dr. Chatterjee's anti-coincidence calibration halved our neutron baseline error in seventy-two hours—something your Moscow audit panel failed to achieve in six months—\""
          )
        },
        {
          speaker: "krutov",
          text: L(
            "Крутов зверхньо махає коротким пальцем, навіть не повертаючи голови в мій бік: «Сядьте, Болбочан, київському гуртку слова для самооцінки не давали! А вам, Чаттерджі, якраз випала нагода довести практичну користь: підпишіть четвертий пункт акта про те, що українська група Болбочана технічно ненадійна й потребує прямого московського керівництва, — інакше я особисто заблокую вашу весняну виїзну візу на невизначений строк!»",
            "Krutov waves a stubby finger without so much as glancing my way: \"Sit down, Bolbochan, nobody invited the Kyiv clique to grade itself! Whereas you, Chatterjee, have a splendid chance to prove practical utility: sign Paragraph Four certifying that Bolbochan's Ukrainian team is technically unreliable and requires direct Moscow command—or I personally freeze your spring exit-visa endorsement indefinitely!\""
          )
        },
        {
          stage: { left: { char: "darya", mood: L("Стиснуті кулаки", "Fierce Indignation"), emote: "🔥" }, center: { char: "krutov", mood: L("Самовдоволений тиск", "Smug Intimidation"), emote: "🐍" }, right: { char: "nino", mood: L("Готова кинутися в бій", "Blazing Georgian Fury"), emote: "💢" } },
          text: L(
            "За сусідніми столами ложки завмирають на півдорозі до ротів. Біля роздавального вікна старшина Дар'я зупиняє черпак із узваром, аж біліють вилиці, а поруч зі мною пальці Ніно небезпечно стискають важку скляну сільничку. Крутов самовдоволено погойдується на підборах, не сумніваючись, що делікатний, м'якоголосий іноземець зараз знітиться й опустить очі.",
            "Along the surrounding benches aluminium spoons freeze mid-air. Over by the serving hatch Sergeant Darya halts her ladle above the compote kettle, jaw clenching white, while beside me Nino's fingers close dangerously around a heavy glass salt shaker. Krutov rocks smugly on his heels, fully expecting the soft-spoken foreign guest to stammer and fold."
          )
        },
        {
          music: "cossack",
          clearStage: true,
          stage: { left: { char: "krutov", mood: L("Збентежено задерта голова", "Craning Upward"), emote: "😳" }, right: { char: "rajesh", mood: L("Велична гідність", "Towering Serenity"), emote: "✨" } },
          text: L(
            "Повільно, без жодного різкого руху Радж ставить свій кухоль на стіл і підводиться. Сантиметр за сантиметром його висока постать у сто дев'яносто сантиметрів випростується над лавою, аж поки низькорослому Крутову не доводиться задирати коротку шию вгору, мов борсукові перед соборною колоною. Радж не підвищує голосу ні на пів децибела — лише спокійно поправляє круглі окуляри й розгладжує бордово-золотий шарф.",
            "Slowly, without a single hurried motion, Raj sets down his mug and rises. Inch after inch his six-foot-three frame unfolds above the pine bench until squat Krutov is forced to crane his thick neck upward like a badger staring at a cathedral column. Raj does not raise his voice by half a decibel; he merely adjusts his round wire spectacles and smooths his burgundy-and-gold wool scarf."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Його літературна російська звучить кришталево чисто й рівно в мертвій тиші їдальні: «Академіку Крутов. Коли мені було дев'ятнадцять років у Калькутті, британський окружний магістрат сидів за столом із червоного дерева вдвічі ширшим за ваш і погрожував назавжди закрити мені двері всіх лабораторій Бенгалії, якщо я не підпишу свідчення проти трьох однокурсників».",
            "His scholarly Russian rings out crystalline and unhurried across the hushed dining hall: \"Academician Krutov. When I was nineteen years old in Calcutta, a British district magistrate sat behind a mahogany desk twice as wide as yours and threatened to bar me from every university laboratory in Bengal unless I signed false testimony against three classmates.\""
          )
        },
        {
          speaker: "krutov",
          text: L(
            "Обличчя Крутова йде буряковими плямами: «До ч-чого тут ваша британська поліція до радянської державної дисципліни?! Слідкуйте за язиком, запрошений спеціалісте, бо я—»",
            "Blotches of beet-red flood Krutov's jowls: \"W-What has British police business to do with Soviet state discipline?! Mind your tongue, guest specialist, before I—\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Радж продовжує так само лагідно й незворушно, наче глибока ріка оминає камінь: «Я згадав про це лише для того, щоб заощадити вам марні зусилля, громадянине академіку. Я не схилив голови перед магістратом короля Георга на Коледж-стріт — і тим паче не схилю її тут перед посереднім адміністратором, який плутає страх із фізикою, а наклеп — із диференціальними рівняннями».",
            "Raj continues as serenely as deep water flowing past a stone: \"I mention it solely to spare you wasted effort, Citizen Academician. I did not bow my head to King George's magistrate on College Street, and I shall certainly not bow it here to a mediocre bureaucrat who confuses fear with physics and slander with differential equations.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Двома довгими пальцями він бере за ріжок надрукований Крутовим акт і охайно кладе його поверх ревізорської шкіряної теки: «Українська теоретична група професора Болбочана — найчесніший і найсильніший математичний колектив, із яким я мав честь працювати між Калькуттою та Кембриджем. Хочете перевірити наші інтеграли — беріть крейду; хочете фальшивих доносів — шукайте іншого підпису».",
            "Picking up Krutov's typed sheet by one corner between two long fingers, he sets it neatly back atop the inspector's leather dossier: \"Professor Bolbochan's Ukrainian theoretical group is the finest, most rigorous mathematical collective I have had the honor to work beside between Calcutta and Cambridge. If you wish to audit our integrals, pick up chalk; if you seek false denunciations, look elsewhere.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "А тоді в дзвінкій тиші сорока фізиків і конвоїрів Радж промовляє спершу співучою англійською, а слідом перекладає тихо й виразно: «„Там, де розум не знає страху і високо піднесено чоло; де знання вільне; де чистий потік розуму не загубився в мертвих пісках звички...“ Рабіндранат Тагор написав ці рядки саме для тих, хто намагається керувати думкою за допомогою папірців, громадянине Крутов. Честь маю».",
            "Then, into the pin-drop silence of forty physicists and guards, Raj speaks first in musical English before rendering each phrase softly into clear Russian: \"'Where the mind is without fear and the head is held high; where knowledge is free; where the clear stream of reason has not lost its way into the dreary desert sand of dead habit...' Rabindranath Tagore wrote those lines for men who try to rule human minds with paperwork, Citizen Krutov. Good afternoon.\""
          )
        },
        {
          stage: { left: { char: "darya", mood: L("Беззвучний салют", "Fierce Silent Salute"), emote: "🫡" }, center: { char: "rajesh", mood: L("Світлий спокій", "Luminous Dignity"), emote: "🕊️" }, right: { char: "nino", mood: L("Ледь стримує оплески!", "Stifling Wild Applause!"), emote: "👏" } },
          speaker: "nino",
          text: L(
            "Ніно шумно видихає крізь ніс із палким грузинським захватом і під столом двічі беззвучно плескає долонею об власне коліно так, що аж підстрибують її коси, а біля казана старшина Дар'я ховає хижу усмішку за залізним черпаком і двічі дзвінко цокає ним об край бака — по-солдатськи віддаючи честь!",
            "Nino exhales a fierce, delighted Georgian breath through her nose, slapping two fingers silently against her knee under the bench hard enough to make her braids bounce, while over by the cauldron Sergeant Darya hides a triumphant grin behind her iron ladle and taps the kettle rim twice in crisp soldierly salute!"
          )
        },
        {
          speaker: "krutov",
          text: L(
            "Вуха Крутова наливаються сизим багрянцем; хапнувши свою теку з клейонки, він сичить щось про «доповідні записки у вищі інстанції», що звучить жалюгідно навіть для його власних писарів, і стрімко ретирується крізь подвійні двері — залишаючи по собі сорок випрямлених спин у їдальні.",
            "Purple to the tips of his ears, Krutov snatches his leather portfolio off the oilcloth, hissing puny threats about 'memoranda to higher organs' that convince not even his own clerks as he beats a hasty retreat out the double doors—leaving forty straightened spines behind him in Stolovaya No. 1."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибока гордість", "Profound Gentlemanly Pride"),
          text: L(
            "Я підводжуся поруч із Раджем і міцно, з вдячністю стискаю його твідове плече: «Ходімо ковтнемо свіжого снігу, друже мій, поки Ніно не понесла тебе по залі на руках. Навіть покійний академік Кравчук підвівся б, щоб поаплодувати такому доведенню».",
            "Rising beside Raj, I rest a firm, deeply proud hand against his tweed shoulder: \"Come breathe clean winter air with me, my friend, before Nino hoists you around the hall on a shield. Academician Kravchuk himself would have stood to applaud that proof.\""
          )
        },
        {
          bg: "courtyard",
          music: "tender",
          clearStage: true,
          stage: { center: { char: "rajesh", mood: L("Ледь помітне тремтіння", "Quiet After-Tremor"), emote: "❄️" } },
          text: L(
            "На монастирському подвір'ї з олов'яного сутінкового неба тихо сіється густий лютневий сніг, вкриваючи пухом темні сосни й бруківку. Коли адреналін сутички відступає під кам'яною аркою галереї, я раптом помічаю, що довгі пальці Раджа ледь помітно тремтять, коли він ховає їх у кишені пальта.",
            "Out in the monastery courtyard, thick February snowflakes drift silently from a pewter twilight sky, powdering dark pines and cobblestones. Once the adrenaline ebbs beneath the cloister arch, I notice Raj's long fingers trembling faintly as he tucks them into his coat pockets."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Він тихо й трохи винувато всміхається у хмарку власної пари: «Дивна штука, правда, Петре? Стояти проти крикунів на кшталт Крутова зовсім не страшно — їхні погрози надто банальні. Сон у мене краде лише одне: глуха тиша з Бенгалії від самого жовтня... чотири місяці я не знаю, чи пережив провулок моєї тітки Індіри в Бурдвані осінній голод».",
            "He lets out a quiet, self-effacing laugh into the cloud of his own breath: \"Funny thing, isn't it, Petro? Facing loud bullies like Krutov is effortless—their threats lack all imagination. What steals my sleep every night is simply the silence from Bengal since October... four months without knowing whether my Aunt Indira's lane in Burdwan survived the autumn rice famine.\""
          )
        },
        {
          stage: { left: { char: "klava", mood: L("Захекана радість!", "Breathless Joy!"), emote: "✉️" }, right: { char: "rajesh", mood: L("Серце завмерло", "Frozen Breath"), emote: "💓" } },
          text: L(
            "Я не встигаю відповісти, як по втоптаному снігу від фельд'єгерської будки чується стрімкий хрускіт чобітків! Рожевощока під вовняною хусткою Клава біжить просто під нашу арку, високо тримаючи в руці кремову поштову картку, рясно вкриту фіолетовими транзитними штемпелями — Калькутта, Карачі, Басра, Тегеран, Баку, Москва!",
            "Before I can answer, quick boots crunch rapidly across the packed snow from the dispatch booth! Rosy-cheeked beneath her wool shawl, Klava hurries straight under our arch waving a cream-colored postal card covered in violet transit postmarks—Calcutta, Karachi, Basra, Tehran, Baku, Moscow!"
          )
        },
        {
          speaker: "klava",
          text: L(
            "«Докторе Раджеше! Через Міжнародний Червоний Хрест і тегеранську диппошту! — сяє Клава, переводячи подих. — Вона два тижні пролежала в московській цензурі, бо ніхто не міг прочитати два бенгальські рядки знизу, поки професор Бергер офіційно не поручився, що то родинна звістка! Дивіться — штемпель із Бурдвана!»",
            "\"Dr. Rajesh! Red Cross relay pouch via Tehran!\" Klava beams, catching her breath in clouds of frost. \"It sat two weeks in Moscow censorship because nobody there could read the two Bengali lines at the bottom until Professor Berger vouched on oath it was family news! Look—postmarked straight from Burdwan!\""
          )
        },
        {
          sfx: "heart",
          text: L(
            "Радж бере тоненьку листівку обома долонями так обережно, ніби тримає живого горобця. Сніжинки тануть на ліловому тегеранському штемпелі, поки його очі стрімко біжать по дрібному англійському письму чорнильним пером і хвилястій бенгальській приписці знайомою рукою тітки.",
            "Raj receives the slender card in both palms as gently as though holding a living sparrow. Falling snowflakes melt across the purple Tehran relay stamp while his dark eyes race over cramped English fountain-pen lines and the flowing Bengali postscript in his aunt's unmistakable hand."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Сльози щастя", "Overwhelmed Relief"), emote: "😭" } },
          text: L(
            "І раптом уся його майже двометрова постать похитується; з грудей виривається переривчастий, напівсмішливий схлип, і коліна Раджа ледь не підгинаються просто на засніженій бруківці — я миттєво підхоплюю його під обидва лікті й міцно притискаю до свого плеча, поки розчулена Клава тактовно всміхається крізь вологі вії й непомітно відступає до поштової кімнати.",
            "All at once his entire six-foot-three frame sways; a ragged, half-laughing sob breaks from his chest, and his knees nearly buckle right on the snowy cobbles—instantly I catch him under both elbows and steady him close against my coat shoulder while Klava wipes shiny eyelashes of her own and slips tactfully back toward the mailroom."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Притискаючи листівку до лацкана мого пальта, Радж сміється крізь світлі, неприховані сльози, що котяться з-під запітнілих круглих окулярів: «Вони живі, Петре! У листопаді за дві вулиці від водонапірної вежі відкрилася зернова кухня Квакерського санітарного загону — тітка Індіра, малий Мілан і дванадцятирічна Ума, всі троє живі! Глянь — Ума намалювала збоку крихітний листочок манго, щоб я не забув літо!»",
            "Clutching the postcard against my coat lapel, Raj laughs through bright, unashamed tears streaming beneath his misted spectacles: \"They lived, Petro! A Friends Ambulance Unit grain kitchen opened two lanes from the old water tank in November—Aunt Indira, little Milan, and twelve-year-old Uma, every one of them alive! Look—Uma drew a tiny mango leaf in the margin so I wouldn't forget summer!\""
          )
        }
      ],
      choicePrompt: () => L("Сніг кружляє над подвір'ям, поки Радж спирається на ваше плече зі сльозами полегшення й листівкою з Тегерана в руках. Що ви зробите?", "Snow swirls across the courtyard as Raj leans against your shoulder, laughing through tears of relief with the Tehran postcard in his hand. What do you do?"),
      choices: () => [
        {
          label: L("Міцно обійняти Раджа під густим снігом, розділивши його сльози щастя, а потім власноруч заварити кардамоновий чай уже для нього.", "Hold Raj close in the falling snow as he laughs through tears of relief, and brew him a pot of cardamom chai for once with your own hands."),
          tag: L("Радж +13💗 | Гідність +9 | Мораль +6", "Raj +13💗 | Dignity +9 | Moral +6"),
          effects: { affection: { rajesh: 13 }, dignity: 9, moral: 6, noRivalry: true },
          next: "rajesh_ch_5_a"
        },
        {
          label: L("Підняти з Ніно, Клавою й Дар'єю тост за порятунок Бурдвана й офіційним техпротоколом закрити Крутову доступ до журналів космічних променів.", "Toast Burdwan's survival with Nino, Klava, and Darya, and lock Krutov out of the cosmic-ray logs with a formal technical protocol."),
          tag: L("Радж +10💗 | Ніно +2 | Клава +2 | Бімба +6% | Підозра -3", "Raj +10💗 | Nino +2 | Klava +2 | Bimba +6% | Suspicion -3"),
          effects: { affection: { rajesh: 10, nino: 2, klava: 2 }, bimba: 6, suspicion: -3, noRivalry: true },
          next: "rajesh_ch_5_b"
        },
        {
          label: L("Суворо відчитати Раджа на подвір'ї за те, що він публічно спровокував Крутова замість тримати голову низько.", "Scold Raj in the courtyard for antagonizing Krutov publicly instead of keeping his head down."),
          tag: L("Гіркий докір (Радж -9💗 | Мораль -6)", "Bitter Rebuke (Raj -9💗 | Moral -6)"),
          effects: { affection: { rajesh: -9 }, resentment: { rajesh: 1 }, moral: -6, noRivalry: true },
          next: "rajesh_ch_5_c"
        }
      ]
    },

    rajesh_ch_5_a: {
      bg: "courtyard",
      music: "tender",
      lines: () => [
        {
          sfx: "heart",
          speaker: "bolbochan",
          protagMood: L("Бережлива ніжність", "Steadfast Tenderness"),
          stage: { center: { char: "rajesh", mood: L("Безмежна вдячність", "Deeply Held"), emote: "💗" } },
          text: L(
            "Я не відпускаю його ліктів — натомість міцно обіймаю високі, здригаючі від полегшення плечі Раджа просто посеред снігопаду, тримаючи в теплі людину, яка всю зиму втішала кожного в цьому монастирі, аж поки його дихання не вирівнюється біля мого коміра.",
            "Instead of stepping back, I wrap both arms firmly around Raj's broad, trembling shoulders right in the falling snow, holding fast the man who has comforted everyone else in this monastery all winter until his breathing steadies warm against my coat collar."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Великим пальцем я лагідно стираю талу сніжинку й сльозу біля дужки його окулярів і кажу з тихою київською безапеляційністю: «Сьогодні ввечері, докторе Чаттерджі, вам суворо заборонено навіть торкатися чайника. Ваша черга сидіти в теплі».",
            "Brushing a melted snowflake and a tear from beside his spectacle frame with my thumb, I announce with gentle Kyiv authority: \"Tonight, Dr. Chatterjee, you are strictly forbidden to touch a kettle. For once it is your turn to be looked after.\""
          )
        },
        {
          bg: "lab",
          text: L(
            "За десять хвилин угорі в тихій ніші лабораторії я сам розтираю в латунній ступці коробочки кардамону, уважно томлю на пальнику цейлонський лист зі згущеним молоком — точнісінько так, як потай запам'ятовував за його рухами впродовж довгих зимових вечорів.",
            "Ten minutes later up in our quiet laboratory alcove, I crush green cardamom pods in the brass mortar with my own hands, simmering Ceylon leaf and condensed milk over the Bunsen ring exactly as I secretly memorized from watching him through long winter nights."
          )
        },
        {
          speaker: "rajesh",
          stage: { center: { char: "rajesh", mood: L("Сяючий погляд", "Luminous Warmth"), emote: "☕" } },
          text: L(
            "Коли я вкладаю гарячу латунну склянку в його долоні, Радж накриває мої пальці своїми й тихо сміється: «Клянуся, Петре, навіть на Коледж-стріт ніхто не вгадував пропорцію прянощів точніше. Між листочком манго від малої Уми й твоїми руками ця зима щойно втратила всю свою владу».",
            "When I place the steaming brass glass into his palms, Raj folds his long fingers warm over my wrist with a low, wondering laugh: \"On my honor, Petro, nobody on College Street ever judged the spice balance better. Between little Uma's mango leaf and your hands, winter just lost its empire.\""
          )
        },
        {
          text: L(
            "Ми п'ємо гарячий чай пліч-о-пліч перед прикріпленою до полиці листівкою з Бурдвана, і жоден московський ревізор у світі більше не здається вартим навіть згадки.",
            "Side by side we drink the fragrant chai beneath the Burdwan postcard propped on his shelf, and no Moscow inspector on earth seems large enough to cast a shadow across our table."
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_5_b: {
      bg: "cafeteria",
      music: "cossack",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Козацька солідарність", "Chivalrous Solidarity"),
          stage: { left: { char: "nino", mood: L("Святковий запал!", "Jubilant Toast!"), emote: "🥂" }, center: { char: "rajesh", mood: L("Щаслива усмішка", "Radiant Joy"), emote: "✨" }, right: { char: "darya", mood: L("Щира усмішка", "Warm Soldierly Grin"), emote: "☕" } },
          text: L(
            "Міцно підтримавши Раджа під руку, я веду його разом із дорогоцінною листівкою назад у тепло вечірньої їдальні, де біля самовара Дар'я миттю наливає чотири кухлі гарячого шипшинового узвару з медом для нас, Ніно та Клави!",
            "Steadying Raj warmly by the arm, I march him and his precious postcard right back into the warm dining hall after roll call, where Sergeant Darya promptly pours four steaming mugs of honeyed rosehip tea for us, Nino, and Klava!"
          )
        },
        {
          speaker: "nino",
          text: L(
            "«За тітоньку Індіру, за Мілана й за художницю Уму в далекому Бурдвані! — палко шепоче Ніно, цокаючись бляшаним кухлем об Раджів. — І за людину, яка змусила Крутова тікати з їдальні швидше за мишу!»",
            "\"To Aunt Indira, young Milan, and artist Uma in sunlit Burdwan!\" Nino whispers fiercely, clinking her tin mug to Raj's. \"And to the gentleman who sent Krutov scurrying out of our canteen faster than a pantry mouse!\""
          )
        },
        {
          text: L(
            "Поки щоки Раджа пашать від вдячності, я тут-таки на чистому бланку складаю Технічний протокол № 19-Б за підписами трьох керівників секторів — офіційно переводячи всі журнали космічних антизбігів у закритий контур реакторної метрології, куди інспекція Крутова не має права сунути носа без особистої санкції наркома.",
            "While Raj still glows with gratitude, I draft Technical Protocol No. 19-B right at the corner table over three sector-head signatures—formally classifying all cosmic-ray coincidence logs under Core Reactor Metrology where Krutov cannot touch a single page or visa stamp without a Commissar's warrant."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Радж прикладає складені долоні до чола в радісному бенгальському вітанні: «Ти справжній козацький полководець у професорському твіді, Петре! Сьогодні Бурдван і Київ здобули спільну перемогу».",
            "Pressing his palms together in a joyous Bengali salute, Raj beams across the table: \"You are a true Cossack strategist disguised in professor's tweed, Petro! Tonight Burdwan and Kyiv won the field together.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_5_c: {
      bg: "courtyard",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Холодна пересторога", "Harsh Prudence"),
          stage: { center: { char: "rajesh", mood: L("Згасла радість", "Stung Silence"), emote: "❄️" } },
          text: L(
            "Щойно Радж витирає щасливі сльози з повік, я відступаю на крок по снігу й говорю різкіше, ніж хотів би: «Слава Богу, що рідні цілі, Раджеше, — але декламувати Тагора просто в обличчя Крутову при сорока свідках було безвідповідальним театром. Через один такий жест Москва завтра візьме під лупу всю нашу лабораторію».",
            "Hardly has Raj wiped the tears of relief from his lashes when I step stiffly back across the snow and speak sharper than intended: \"Thank God your family survived, Rajesh—but reciting Tagore in Krutov's face before forty witnesses was reckless theatre. One gesture like that puts Moscow's magnifying glass over my entire laboratory.\""
          )
        },
        {
          text: L(
            "Живе, трепетне світло на обличчі Раджа гасне так раптово, ніби протяг задув свічку. Повільними, дуже обережними рухами він ховає листівку тітки Індіри у внутрішню кишеню піджака біля серця й рівно поправляє окуляри на переніссі.",
            "The radiant joy drains from Raj's face as abruptly as lamplight blown out by an icy draft. Slowly, carefully, he slips Aunt Indira's postcard into his inner breast pocket above his heart and straightens the wire spectacles on the bridge of his nose."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Вибачте мені, професоре Болбочан, — тихо й відсторонено каже він. — На якусь мить від щастя я забув, що виживання в цих стінах вимагає перепрошувати за власний хребет. Я не завдам вашому звітові клопоту».",
            "\"Forgive me, Professor Bolbochan,\" he replies softly, a quiet wall descending behind his dark eyes. \"In a moment of happiness I forgot that survival here requires apologizing for having a spine. I shall give your next audit no trouble.\""
          )
        },
        {
          text: L(
            "Він повертається й самотньо йде в темний проріз корпусу, а лютневий сніг пече мені обличчя гірше за будь-який докір.",
            "Turning away, he walks back into the dark corridor entrance alone while the February snow stings my silent face worse than any accusation."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // CHAPTER 6: GITANJALI IN TWO SCRIPTS — WHERE CALCUTTA SUMMER MEETS KYIV SPRING
    // =========================================================================
    rajesh_ch_6: {
      chapter: () => L("Д-Р РАДЖЕШ ЧАТТЕРДЖІ • РОЗДІЛ 6: «ҐІТАНДЖАЛІ» ДВОМА АБЕТКАМИ", "DR. RAJESH CHATTERJEE • CH. 6: GITANJALI IN TWO SCRIPTS"),
      bg: "monastery_spring",
      music: "vyshnevyi_sad",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Весняне прояснення", "Vernal Serenity"),
          text: L(
            "Кінець травня нарешті розтопив піврічну крижану облогу Об'єкта-404: вечірнє сонце фарбує старі яблуні й дикі вишні вздовж південних монастирських арок у рожеве золото, осипаючи теплу траву запашними пелюстками. Навіть далекі вартові вишки за муром здаються напіврозчиненими в бурштиновій весняній імлі.",
            "Late May twilight has finally broken six months of iron winter around Object-404: low evening sunlight paints the ancient apple and wild cherry trees outside the monastery arches rose-gold, drifting fragrant petals across warm grass. Even the perimeter watchtowers look half-dissolved in amber dusk."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Лагідне зачарування", "Sunlit Wonder"), emote: "🌸" } },
          text: L(
            "Під кам'яною колонадою поруч зі мною неквапно крокує Радж — уже без важкого зимового пальта, лише зі своїм незмінним бордово-золотим шарфом, вільно перекинутим поверх свіжого лляного коміра. Простягнувши широку смагляву долоню, він із майже дитячим захватом ловить у повітрі біло-рожеву яблуневу пелюстку.",
            "Beneath the stone arcade Raj walks unhurriedly beside me without his heavy winter overcoat, his familiar burgundy-and-gold wool scarf draped loosely over a crisp linen collar. Extending a broad brown palm into the breeze, he catches a drifting pink-white apple petal with quiet wonder."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Послухай, як гудуть хрущі в цьому гіллі, Петре, — точнісінько як у тому вірші Шевченка, який ти читав мені в січні! — глибоко вдихає він вечірнє повітря. — Цілу зиму я вірив тобі на слово, що український травень пахне медом і теплим вапняком, а тепер мушу перепросити: ти ще применшував красу».",
            "\"Listen to the evening chafers humming through those branches, Petro—just like the Shevchenko orchard lyric you taught me in January!\" he breathes deeply. \"All winter I took your word on faith that Ukrainian May smelled of honey and warm limestone; now I owe you an apology, for you understated the miracle.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тепла іронія", "Affectionate Kyiv Wit"),
          text: L(
            "Я всміхаюся у вуса, заклавши руки за спину: «Справжній киянин ніколи не вихваляє весну наперед, Радже, — інакше люди з Калькутти не повірять нам, доки цвіт не впаде їм просто на окуляри. А тепер зізнавайся: під час денного пуску на твоєму обличчі світилася якась вкрай загадкова таємниця. Яку змову ти ховаєш у себе нагорі?»",
            "Smiling beneath my handlebar mustache, I clasp my hands loosely behind my back: \"A proper Kyivan never boasts of spring in advance, Raj—otherwise guests from Calcutta won't believe us until blossoms land squarely on their spectacles. Now confess: all afternoon during the heavy-water run you wore a suspiciously mysterious look. What conspiracy are you hiding upstairs?\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Сором'язливий рум'янець", "Shy Radiance"), emote: "✨" } },
          speaker: "rajesh",
          text: L(
            "Під оливково-смаглявою шкірою на щоках Раджа проступає ледь помітний теплий рум'янець: «Не змову, а іспит! Тільки цього разу, професоре Болбочан, роль схвильованого студента, який здає піврічну нічну роботу, дісталася мені. Піднімімося до мого кутового столу, поки чайник ще співає».",
            "A faint warm flush rises beneath the olive-brown skin of Raj's cheeks, softening his broad smile into shy radiance: \"Not a conspiracy—an examination! Except tonight, Professor Bolbochan, I am the nervous student handing in six months of midnight homework. Walk up to my corner study with me while the kettle is still singing.\""
          )
        },
        {
          bg: "lab",
          music: "tender",
          text: L(
            "У його затишній кутовій ніші на верхній галереї над навою настільна лампа під бурштиновим абажуром розливає м'яке золоте коло по зоряних картах Лебедя й Оріона, двох карбованих латунних склянках із пряним імбирно-гвоздичним ассамом і охайному стосу українських словників із десятками паперових закладок. Крізь прочинене стрілчасте вікно вітерець заносить пахощі яблуневого цвіту.",
            "Up in Raj's secluded gallery study above the nave, an amber-shaded desk lamp pools soft golden light across star charts of Cygnus and Orion, two chased brass tea glasses steaming with ginger-and-clove Assam, and a neat stack of borrowed Ukrainian dictionaries bristling with paper slips. Through the open casement window drifts the sweet breath of blooming apple boughs."
          )
        },
        {
          item: "samizdat_book",
          stage: { center: { char: "rajesh", mood: L("Трепетне очікування", "Solemn Tenderness"), emote: "📖" } },
          text: L(
            "Наливши чай в обидві склянки, Радж на мить затримує подих із зворушливою урочистістю, а потім бере з-поруч зоряного атласу тонкий саморобний зошит у лляній палітурці й бережно вкладає його в мої долоні. Корінець прошитий темно-бордовою вовняною ниткою з краю його власного шарфа, а на обкладинці двома абетками виведено каліграфічний напис: «গীতাঞ্জলি • Пісенні жертви».",
            "After pouring tea into both brass glasses, Raj pauses with endearing solemnity, lifts a slender hand-sewn linen-bound notebook from beside his celestial atlas, and places it gently into my hands. Stitched along its spine with maroon wool drawn from his own scarf hem, the cover bears a dual calligraphed title: *গীতাঞ্জলি • Пісенні жертви* (*Gitanjali • Song Offerings*)."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Щирий подив", "Astonished Reverence"),
          text: L(
            "Я обережно розгортаю першу сторінку — і мені перехоплює подих. На кожному лівому аркуші темно-сепійним чорнилом струменить витончений бенгальський скоропис, гнучкий, мов річковий очерет на вітрі, а на кожному правому аркуші навпроти — чиста, напрочуд музикальна літературна українська мова, виведена власною рукою Раджа!",
            "Carefully I open the front board—and my breath catches in genuine awe. Across every left-hand leaf flows exquisite Bengali calligraphy in dark sepia ink like river reeds bending in wind; across every facing right-hand page stands clear, musical literary Ukrainian handwritten by Raj himself!"
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Радж уважно й трохи тривожно ловить кожен рух моїх брів, сцепивши довгі пальці за спиною: «Дванадцять пісень із „Ґітанджалі“ Рабіндраната Тагора — перекладених не з пригладженого лондонського прозового переказу, Петре, а напряму з тих бенгальських оригіналів, які співала надвечір моя мати! Софія щовівторка перевіряла мої родові відмінки, тож за можливі незграбні метафори не свари її — вони цілком на моїй совісті».",
            "Clasping his long hands behind his tall frame, Raj watches my face with anxious hope: \"Twelve lyrics from Rabindranath Tagore's *Gitanjali*—translated not from the diluted London prose paraphrase, Petro, but straight from the original Bengali songs my mother sang at dusk into your Ukrainian! Sofiya checked my genitive case endings on Tuesdays, so pray don't blame her for any clumsy metaphors—those belong entirely to me.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибоке зачудування", "Deeply Moved"),
          text: L(
            "Я повільно гортаю щільні кремові аркуші, впівголоса читаючи рядки, де мусонні лотосові озера, вогники човнярів на річці Падмі та безмежне зоряне небо звучать гнучкою, живою українською інтонацією без жодної фальшивої ноти: «Незграбні метафори?! Радже... ти зберіг внутрішню цезуру й дихання класичної української думи. Скільки ж ночей ти палив свічки над цим зошитом?»",
            "Turning the heavy cream leaves slowly, I read aloud in a hushed voice stanzas where monsoon lotus lakes, boatmen's lanterns along the Padma River, and boundless starry skies sing in supple, living Ukrainian cadence without a single false note: \"Clumsy metaphors?! Raj... you preserved the internal caesura and breath of classical Ukrainian duma verse. How many winter nights did you burn candles over this?\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Він тихо всміхається, притулившись стегном до краю дубового столу поруч зі мною: «Зачекай ставити оцінку — розгорни після двадцять четвертої сторінки. Адже рівноцінний обмін енергією — це перший закон термодинаміки».",
            "He chuckles softly, leaning against the oak desk edge beside my shoulder: \"Wait before entering my mark—turn past page twenty-four first. Fair exchange of energy remains the first law of thermodynamics, after all.\""
          )
        },
        {
          text: L(
            "Я перегортаю сторінку, закладену засушеною весняною пелюсткою вишні, — і завмираю. У другій половині рукописної книжки ліворуч стоять українські оригінали, а праворуч хвилями пливе співуча бенгальська строфа: Шевченкові «Садок вишневий коло хати» та «Мені однаково», а слідом за ними — «Contra spem spero!» Лесі Українки, відтворена класичним бенгальським розміром!",
            "Turning past a pressed wild-cherry petal dividing the codex in half, I freeze still. Across the second half of the handmade book stand Ukrainian originals on the left with undulating Bengali verse dancing on the right: Taras Shevchenko's *\"Sadok vyshnevyi kolo khaty\"* and *\"Meni odnakovo\"*, followed by Lesia Ukrainka's *\"Contra spem spero!\"* rendered into classical Bengali metre!"
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Стиснуте горло", "Aching Wonder"),
          text: L(
            "Кінчиком пальця я торкаюся верхньої горизонтальної лінії бенгальських літер під строфою Лесі Українки, відчуваючи несподіваний клубок у горлі: «Ти переклав Лесине „Без надії сподіваюсь“ і Шевченків вишневий сад бенгальською... Боже мій, Радже. Ти хоч усвідомлюєш, що, мабуть, ніхто за всю людську історію не перекидав прямого мосту між цими двома берегами — без жодної імперської мови-митаря посередині?»",
            "Tracing the sweeping headline bar of the Bengali script beneath Lesia Ukrainka's stanza, I feel an unexpected catch tighten my throat: \"You rendered Lesia's 'Without hope, yet I hope' and Shevchenko's cherry orchard straight into Bengali... My God, Raj. Do you realize probably nobody in human history has thrown a direct bridge across those two rivers without an imperial toll-collector standing in the middle?\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Світла рішучість", "Luminous Conviction"), emote: "🕯️" } },
          speaker: "rajesh",
          text: L(
            "Обличчя Раджа стає урочисто-ясним у світлі лампи: «Саме тому я й мусив це написати, Петре. Імперії завжди переконують поневолені народи, ніби їм дозволено розмовляти зі світом лише мовою господаря — через Лондон або через Москву. Але коли я читав Шевченкову тугу за вільною сім'єю під тихими вишнями чи Лесин спів крізь кригу на круту гору, мені не був потрібен перекладач. Бенгалія знала кожен удар цього серця напам'ять».",
            "In the amber lamplight Raj's expression grows luminous with quiet conviction: \"That is precisely why I had to write it, Petro. Empires always instruct captive nations that they may speak to the wider world only through the master's tongue—via London or via Moscow. Yet when I read Shevchenko's longing for a free household beneath quiet cherry trees, or Lesia carrying her song uphill through frost, I needed no intermediary. Bengal already knew every heartbeat of that music by heart.\""
          )
        },
        {
          text: L(
            "За високим вікном рожево-золота смуга заходу повільно густішає до оксамитового індиго; над монастирським садом спалахує перша вечірня зоря — ясна Вега. У золотому колі абажура стає так тихо, що чути лише лагідний шелест травневого листя знизу та биття двох сердець.",
            "Outside the high casement window the rose-gold horizon deepens slowly into indigo velvet, and the first evening star—clear Vega—kindles above the monastery orchard. Inside the golden pool of the lampshade, silence settles so deeply that only the rustle of May leaves below and the cadence of our breathing remain."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Без окулярів • Відкрита душа", "Unspectacled • Bared Soul"), emote: "💫" } },
          text: L(
            "Повільним рухом Радж знімає свої круглі дротяні окуляри й кладе їх на стіл поруч із латунними склянками. Без скелець між нами його темні очі здаються вражаюче глибокими, теплими й зовсім беззахисними — обрамлені густими віями, що ловлять бурштиновий відблиск вогню.",
            "Slowly Raj reaches up, removes his round wire spectacles, and sets them down beside the brass tea glasses. Without glass lenses standing between us, his dark eyes look startlingly deep, warm, and wholly unguarded—fringed with thick lashes that catch the amber lamplight."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Між цими рядками сховане ще одне зізнання, Петре, — промовляє він ледь чутно, — на яке мені бракувало сміливості на папері аж до цього вечора. Десять днів тому індійська наукова місія через Тегеран передала в управління офіційний запит: на травневий дипломатичний ешелон через Ашгабат відкрилося репатріаційне місце для мене».",
            "\"There is one confession more hidden between these lines, Petro,\" he murmurs barely above a breath, \"though my courage failed me on paper until tonight. Ten days ago the Indian scientific mission via Tehran notified the Directorate that a diplomatic repatriation berth had opened for me on the May convoy south through Ashgabat.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Приголомшена тривога", "Startled Concern"),
          text: L(
            "Я різко піднімаю погляд від розгорнутого зошита: «Через Ашгабат?! Радже — та це ж чистий вихід за колючий дріт, дорога додому в Калькутту ще до червневих дощів! Чому ти мовчав? Коли відходить твій поїзд?»",
            "My head snaps up from the open notebook: \"Through Ashgabat?! Raj—that is clean passage outside the wire, straight home to Calcutta before the June rains! Why didn't you say a word? When does your train depart?\""
          )
        },
        {
          sfx: "heart",
          speaker: "rajesh",
          text: L(
            "На вустах Раджа розквітає така ніжна, спокійна усмішка, що моє серце пропускає удар: «Він пішов чотири ранки тому, мій дорогий друже. Я власноруч підписав прохання про відстрочку до повного завершення наших випробувань активної зони».",
            "Across Raj's lips blooms a smile so tender and steady that my pulse skips a beat: \"It departed four mornings ago, my dearest friend. I signed the deferral petition with my own hand to remain here through the completion of our core lattice trials.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Обеззброєне хвилювання", "Disarmed Emotion"),
          text: L(
            "Уся моя салонна незворушність миттєво розсипається на порох: «Ти добровільно відмовився від дипломатичного вагона з шарашки НКВС?! Заради всього святого, Радже — чому?!»",
            "Every trace of my aristocratic composure vanishes in a heartbeat: \"You voluntarily turned down a diplomatic carriage out of an NKVD sharashka?! In heaven's name, Raj—why?!\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Безмежна ніжність", "Ocean-Deep Love"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "Він робить крок у вузький теплий простір біля мого крісла й обережно опускає довгу смагляву долоню на край столу за сантиметр від мого рукава: «Тому що в тридцять п'ятій пісні Тагора свобода — це не просто перетнути кордон і повернутися на порожню веранду. Усе життя я мандрував між лабораторіями, милуючись зорями здалеку, — аж поки цієї зими гордий, неможливий київський фізик із крейдою на манжетах і зоряним небом у душі не глянув на мене у відповідь і не став моїм домом».",
            "Stepping into the narrow warm glow beside my chair, he rests one long brown hand gently on the desk edge a breath from my cuff: \"Because in Tagore's thirty-fifth song, freedom is never merely crossing a border back to an empty veranda. All my life I wandered from laboratory to laboratory admiring stars from afar—until this winter, when a proud, impossible Kyiv physicist with chalk on his cuffs and starlight in his soul looked back at me and became my home.\""
          )
        },
        {
          text: L(
            "Погляд Раджа не відпускає мого — без жодної вимоги, лише з бездонною, океанською ніжністю людини, здатної перечекати будь-яку імперію: «Я залишився, бо поруч із тобою кожна зима перетворюється на липень, Петре. Скажи мені правду — чи знайдеться у твоїй київській весні місце для мандрівника з берегів Хуґлі?»",
            "Raj's dark gaze holds mine without wavering—asking nothing by force, offering only an ocean-deep tenderness patient enough to outlast empires: *\"I stayed because every winter turns to July whenever you stand across my desk, Petro. Tell me truthfully—is there room in your Kyiv spring for a traveller from the banks of the Hooghly?\"*"
          )
        }
      ],
      choicePrompt: () => L("У бурштиновому світлі лампи Радж стоїть перед вами без окулярів, відкривши своє серце над рукописним «Ґітанджалі». Що ви йому скажете?", "In the amber lamplight, Raj stands before you without his spectacles, laying his heart open over the handwritten bilingual Gitanjali. What do you say to him?"),
      choices: () => [
        {
          label: L("Вкласти свої пальці в його долоню просто над двомовним зошитом, схилити чоло йому на плече й зізнатися, що куди б не пролягла його дорога — над Хуґлі чи над Дніпром — ваше серце тепер іде разом із ним.", "Fold your fingers into his over the bilingual notebook, rest your brow against his shoulder, and confess that wherever his road leads—Hooghly or Dnipro—your heart travels with him."),
          tag: L("Повне освідчення (Радж +15💗 | Самвидав +1 | Гідність +10 | Мораль +7)", "Full Romantic Confession (Raj +15💗 | Samizdat +1 | Dignity +10 | Moral +7)"),
          effects: { affection: { rajesh: 15 }, samizdat: 1, dignity: 10, moral: 7, noRivalry: true },
          next: "rajesh_ch_6_a"
        },
        {
          label: L("Палко обійняти його з довічною відданістю й поклястися видати ваш спільний трактат Бозе–Кравчука та двомовний «Ґітанджалі» під вільним небом разом.", "Embrace him with profound, lifelong devotion and vow to publish your joint Bose-Kravchuk treatise and bilingual Gitanjali under open skies together."),
          tag: L("Радж +11💗 | Бімба +7% | Самвидав +1 | Гідність +9", "Raj +11💗 | Bimba +7% | Samizdat +1 | Dignity +9"),
          effects: { affection: { rajesh: 11 }, bimba: 7, samizdat: 1, dignity: 9, noRivalry: true },
          next: "rajesh_ch_6_b"
        },
        {
          label: L("Урочисто подякувати за рукопис, але м'яко попросити його сісти на наступний дипломатичний поїзд самому й не озиратися назад.", "Thank him formally for the notebook while gently urging him to take the diplomatic train alone without looking back."),
          tag: L("Шляхетне зречення (Радж -6💗 | Гідність +3)", "Bittersweet Renunciation (Raj -6💗 | Dignity +3)"),
          effects: { affection: { rajesh: -6 }, dignity: 3, noRivalry: true },
          next: "rajesh_ch_6_c"
        }
      ]
    },

    rajesh_ch_6_a: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          sfx: "heart",
          speaker: "bolbochan",
          protagMood: L("Кохання без захисту", "Wholehearted Surrender"),
          stage: { center: { char: "rajesh", mood: L("Сяюче щастя", "Breathless Joy"), emote: "💞" } },
          text: L(
            "Цієї ночі я не ховаюся ні за академічний етикет, ні за обережність: повільно переплітаю свої пальці з його теплою долонею просто поверх розгорнутих сторінок, де торкаються одне одного бенгальський та український рядки, і підводжуся назустріч його високій постаті в золотому світлі лампи.",
            "Tonight I hide behind neither academic formality nor prisoner's caution: slowly I lace my fingers wholly into his warm hand right over the open pages where Bengali and Ukrainian verses meet, rising to face his tall silhouette in the golden lamplight."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Схиливши чоло на бордово-золоту вовну на його плечі й вдихаючи знайомий запах кардамону, кедрового чорнила та травневого вітру, я шепочу спершу українською, а потім тихою англійською: «Я думав, що моє серце остаточно замерзло ще в арештантському вагоні з Києва... аж поки один бенгальський астроном не зіграв мусонний дощ із космічних променів і не приніс липень просто крізь кам'яні мури».",
            "Resting my brow against the burgundy-and-gold wool over his shoulder, breathing in cardamom, cedar ink, and May orchard air, I whisper first in Ukrainian and then in quiet English: \"I believed my heart had frozen solid on the prison train out of Kyiv... until a Bengali astronomer played monsoon rain out of cosmic rays and carried July straight through three-meter stone walls.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я піднімаю очі до його беззахисного, близького погляду: «Куди б далі не пролягла твоя дорога, Радже, — на каштанові кручі над Дніпром чи на омиті зливою веранди над Хуґлі, — моє серце більше нікуди не піде без тебе».",
            "Lifting my eyes to his unspectacled, luminous gaze, I hold nothing back: \"Wherever your road leads when these gates open, Raj—to chestnut bluffs above the Dnipro or rain-washed verandas above the Hooghly—my heart travels nowhere without you.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Вільна рука Раджа ніжно й міцно огортає мої плечі; він притискається щокою до моєї скроні, видихаючи тихе, трепетне бенгальське слово — «Амар прійо... мій коханий», — а потім кінчиками пальців бережно піднімає моє підборіддя, і його теплі губи зустрічають мої в бурштинових сутінках.",
            "Raj's free arm curves tenderly and securely around my shoulders; pressing his cheek against my temple, he breathes a low, radiant Bengali endearment—*\"Amar priyo... my beloved\"*—before tilting my chin gently upward so his warm lips meet mine in the amber dusk."
          )
        },
        {
          text: L(
            "За відчиненим стрілчастим вікном яблуневі пелюстки повільно пливуть під ясним світлом Веги, а на дубовому столі під однією лампою лежить розгорнута книга, в якій дві далекі ріки нарешті злилися в одне море.",
            "Beyond the open casement window white apple petals drift beneath Vega's steady star, while under one shared lamp lies the open codex where two distant rivers have finally flowed into a single sea."
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_6_b: {
      bg: "lab",
      music: "vyshnevyi_sad",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Священна обітниця", "Lifelong Devotion"),
          stage: { center: { char: "rajesh", mood: L("Світле братство душ", "Soul-Deep Kinship"), emote: "🌟" } },
          text: L(
            "До глибини душі вражений його даром і жертвою, я стискаю обидві долоні Раджа над прошитою вовною палітуркою й притягую високого друга в міцні, неквапливі обійми — притискаючи рукописний «Ґітанджалі» до власних грудей, немов священну присягу.",
            "Moved to the core by both his gift and his sacrifice, I clasp both of Raj's hands over the wool-stitched binding and draw my tall companion into a fierce, unhurried embrace—pressing the handmade *Gitanjali* against my breast like a sacred covenant."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Відступивши лише на пів кроку й тримаючи його за плечі, я кажу твердим голосом: «Жоден колючий дріт не буде останньою палітуркою для нашої праці, Радже. Даю тобі слово честі: коли ці ворота відчиняться, ми видамо поруч і наш спільний дисперсійний трактат Бозе–Кравчука, і цей двомовний том Тагора з Шевченком — під вільним небом у Києві та в Калькутті!»",
            "Stepping back half an inch while keeping both hands fast on his shoulders, I give him my solemn word: \"No barbed wire on earth will serve as the final binder of our work, Raj. When these gates open, you and I shall publish our joint Bose–Kravchuk dispersion treatise and this bilingual Tagore–Shevchenko volume side by side under free skies in Kyiv and Calcutta alike!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Темні очі Раджа сяють, мов дві вечірні зорі; з щасливим, трохи тремтливим сміхом він знову надіває круглі окуляри й піднімає свою латунну склянку з чаєм біля розчиненого вікна: «За дві ріки, що зустрілися без жодного дозволу імперій, Петре, — доки ми обидва дихаємо!»",
            "Raj's dark eyes shine like twin evening stars; slipping his round spectacles back on with a joyous, unsteady laugh, he raises his brass tea glass beside the open casement: \"To two rivers meeting without any empire's permission, Petro—for as long as we both draw breath!\""
          )
        },
        {
          text: L(
            "Ми цокаємося теплою латунню над зоряними картами й починаємо читати вголос по черзі — він Шевченка бенгальською, я Тагора українською, — випускаючи вільні голоси просто в травневу ніч над вишневим садом.",
            "Clinking warm brass above his star charts, we take turns reading aloud—he chanting Shevchenko in resonant Bengali, I reading Tagore in musical Ukrainian—sending both free voices out into the warm May night above the cherry orchard."
          )
        },
        {
          text: L(
            "І коли перед світанком небо над монастирськими яблунями починає світлішати, жоден із нас ще ніколи не почувався настільки непереможним.",
            "By the time first dawn pales above the blossoming apple boughs, neither of us has ever felt more unconquerable."
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_6_c: {
      bg: "lab",
      music: "valse_noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Шляхетний біль", "Aching Restraint"),
          stage: { center: { char: "rajesh", mood: L("Сумна гідність", "Bittersweet Grace"), emote: "🥀" } },
          text: L(
            "З глибоким трепетом я закриваю лляну обкладинку зошита й низько схиляю голову на знак безмежної вдячності — але м'яко прибираю руку на пів секунди раніше, ніж довгі пальці Раджа встигають накрити її.",
            "With reverent care I close the linen cover of the notebook and bow my head in profound gratitude—yet gently draw my wrist back half a heartbeat before Raj's long fingers can close around it."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Ця книжка — найчистіший дар, який будь-хто клав на мій стіл за все життя, Радже, — говорю я тихо, тамуючи щем під ребрами. — І саме тому я благаю тебе подати запит на наступний дипломатичний ешелон на південь. Не прив'язуй своє ясне майбутнє до в'язня, чия доля й досі належить примхам Москви».",
            "\"This volume is the purest gift anyone has placed on my desk in my entire life, Raj,\" I say quietly, mastering the ache beneath my ribs. \"And that is precisely why I beg you to petition for the next diplomatic train south. Never chain your bright future to a prisoner whose fate still hangs on Moscow's whim.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Тінь тихого болю пробігає по беззахисних очах Раджа, проте його тагорівська шляхетність не здригається ні на мить. Повільно надівши дротяні окуляри, він один раз лагідно киває: «Ти захищаєш усіх довкола себе, мов фортечний мур, Петре, — навіть від права любити тебе. Але зошит однаково залишиться з тобою».",
            "A shadow of quiet pain crosses Raj's unspectacled eyes, yet his Tagorean grace never falters. Slipping his wire glasses slowly back on, he inclines his head once with tender dignity: \"You shield everyone around you like a fortress wall, Petro—even from the right to love you. Keep the notebook with you all the same.\""
          )
        },
        {
          text: L(
            "Нічний вітерець із яблуневого саду раптом стає прохолодним у колі настільної лампи, поки я самотньо притискаю до грудей дві переплетені мови, між якими сам поставив кордон.",
            "The night breeze off the apple orchard turns suddenly cool across the amber lampshade as I hold the two intertwined scripts against my chest, acutely aware of the border I just drew between us myself."
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();
