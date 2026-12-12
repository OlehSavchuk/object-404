(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);
  Object.assign(window.STORY_SCENES, {
    branch_autumn_split: {
      bg: "monastery_autumn",
      music: "lab",
      lines: () => [
        {
          stage: { left: { char: "sofiya" }, right: { char: "lev" } },
          text: L(
            "Жовтневий дощ сіється крізь готичні аркади монастирського двору, змішуючи запах мокрого вапняку, березового дьогтю й вугільного диму. П’ятий тиждень гасне під важкий удар вечірнього дзвона, що жене варту під сухі навіси.",
            "October rain sifts through the Gothic arcades of the monastery courtyard, mingling the scent of wet limestone, birch tar, and coal smoke. Week five fades beneath the heavy strike of the curfew bell driving the sentries under dry eaves."
          )
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "sofiya" }, center: { char: "klava" }, right: { char: "ostap" } },
          text: L(
            "«Болбочане, підійди ближче до колони, — Софія притискає до пальта згорток тонкого конденсаторного паперу. — Остап уже вилив желатинову матрицю за третім котлом: сьогодні друкуємо Лесю Українку та заборонених поетів харківського будинку „Слово“ для бійців 312-го батальйону».",
            "“Bolbochan, step closer to the pillar,” Sofiya murmurs, pressing a roll of thin condenser paper to her coat. “Ostap already poured the gelatin hectograph tray behind Boiler Three—tonight we print Lesia Ukrainka and banned poets of Kharkiv’s Slovo house for the 312th Battalion.”"
          )
        },
        {
          speaker: "klava",
          stage: { left: { char: "klava" }, center: { char: "bubnov" }, right: { char: "taras" } },
          text: L(
            "Клава показує кінчики пальців у фіолетовому аніліновому чорнилі й лукаво мружиться: «Тарас чекатиме біля вугільного люка рівно о півночі, а Бубнов уже вартує коридор зі своїм фірмовим вольтметром із квашеного огірка — жоден сержант не сунеться!»",
            "Klava flashes fingertips stained with aniline violet ink and grins slyly. “Taras will wait by the coal chute at midnight sharp, and Bubnov is already guarding the corridor with his signature pickled-cucumber voltmeter—not a single duty sergeant will dare poke past him!”"
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "rajesh" }, center: { char: "nino" }, right: { char: "lev" } },
          text: L(
            "З верхніх сходів другої лабораторії тягне теплим кардамоном; Раджеш перехиляється через чавунні перила: «Друже, не поспішай у підземелля! Лев зачиняє віконниці — о десятій ми відкриваємо таємну „Вільну Академію“ без жодного наглядача й військового формуляра».",
            "Warm cardamom drifts down from the upper landing of Lab Two as Rajesh leans over the cast-iron rail. “My friend, do not vanish underground yet! Lev is latching the iron shutters—at ten we convene a secret ‘Free Academy’ with no supervisors and no weapons ledgers.”"
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino" }, center: { char: "marta" }, right: { char: "gena" } },
          text: L(
            "Ніно обережно підіймає загорнутий у льон лист, від якого пашить розтопленим сиром: «Я печу гарячі хачапурі просто на чистій муфельній плиті, а Марта з Геною розчистили дошку для мирного замкненого теплообмінника. Нам бракує лише твоєї голови».",
            "Nino lifts a linen-wrapped tray radiating the aroma of melted cheese. “I am baking hot khachapuri right on a clean muffle plate while Marta and Gena clear the slate for a peaceful closed-loop heat exchanger. All we lack is your sharp head at the chalk.”"
          )
        },
        {
          speaker: "lev",
          stage: { left: { char: "sofiya" }, center: { char: "lev" }, right: { char: "marta" } },
          text: L(
            "Лев протирає окуляри краєм шарфа й тихо всміхається крізь осінню мряку: «Обидві двері замкнуться зсередини за п’ять хвилин, юначе. Або рятуватимеш душі живим словом у котельні, або грітимеш майбутні міста чистою термодинамікою нагорі».",
            "Lev polishes his spectacles with the corner of his scarf and smiles gently through the autumn drizzle. “Both doors latch from the inside in five minutes, young man. Either steady human souls with forbidden verse downstairs, or warm future towns with pure thermodynamics upstairs.”"
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "klava" }, center: { char: "sofiya" }, right: { char: "rajesh" } },
          text: L(
            "Під ногами глухо гудуть парові магістралі котельні, а над головою м’яко світиться щілина лабораторних віконниць. Ніч одна, і розділити себе навпіл не вийде — час обирати, де сьогодні потрібні мої руки.",
            "Beneath my boots the boiler steam mains thrum low and steady, while overhead a golden ribbon glows through the laboratory shutters. One autumn night cannot be split in two—it is time to choose where my hands belong until dawn."
          )
        }
      ],
      choices: () => [
        {
          label: L(
            "Спуститися до котельні: друкувати на гектографі Лесю Українку й поезію «Слова» для 312-го батальйону",
            "Descend to the boiler room: run the secret hectograph press printing Lesia Ukrainka & Kharkiv Slovo poetry"
          ),
          cardImg: "assets/bg/boiler.jpg",
          onSelect: (s) => { s.flags.branchAutumnDone = true; s.flags.branchAutumn = "press"; },
          next: "branch_autumn_press"
        },
        {
          label: L(
            "Піднятися в лабораторію: опівнічна «Вільна Академія» за масала-чаєм і гарячими хачапурі",
            "Join the shuttered lab upstairs: midnight Free Academy over masala chai and hot khachapuri"
          ),
          cardImg: "assets/bg/lab.jpg",
          onSelect: (s) => { s.flags.branchAutumnDone = true; s.flags.branchAutumn = "symposium"; },
          next: "branch_autumn_symposium"
        }
      ]
    },

    branch_autumn_press: {
      bg: "boiler",
      music: "mystery",
      lines: () => [
        {
          speaker: "bubnov",
          stage: { left: { char: "bubnov" }, right: { char: "ostap" } },
          text: L(
            "Біля сталевих дверей котельні Бубнов сидить на перевернутому відрі, встромивши мідні щупи вольтметра у великий квашений огірок на фарфоровому ізоляторі: «Тихше! Якщо патруль зверне сюди — я заміряю критичний пробій розсолу при трьох амперах, від загрози вибуху розсолу тікають навіть майори!»",
            "Outside the iron boiler door, Bubnov perches on an upturned bucket with copper voltmeter probes jabbed into a fat pickled cucumber on a porcelain insulator. “Easy! If a patrol rounds the bend, I am measuring critical brine breakdown at three amps—even majors flee exploding pickle voltage!”"
          )
        },
        {
          speaker: "ostap",
          stage: { left: { char: "ostap" }, center: { char: "sofiya" }, right: { char: "klava" } },
          text: L(
            "За завісою парових труб Остап вирівняв на верстаті плаский цинковий лоток із застиглою сумішшю риб’ячого клею та гліцерину. «Генератор гуде рівно, тяга в димоході повна, — шепоче старий майстер. — Маємо дві години, поки желатин тримає чіткий відбиток».",
            "Behind a curtain of lagged steam pipes, Ostap has leveled a shallow zinc tray filled with set Isinglass glue and glycerine. “The turbine hums steady and the flue draft is full,” the old craftsman whispers. “We have two crisp hours before the gelatin loses its bite.”"
          )
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "sofiya" }, right: { char: "klava" } },
          text: L(
            "У бурштиновому відблиску топки Софія схиляється над аркушем-оригіналом, виводячи густим фіолетовим чорнилом рядки «Contra spem spero!» поруч із віршами Миколи Хвильового, Зерова й Плужника. «У Харкові їхні книги спалили разом із людьми з будинку „Слово“, але ритм не горить, Болбочане».",
            "In the amber glow of the firebox, Sofiya bends over the master sheet, lettering ‘Contra spem spero!’ in dense aniline violet beside banned lyrics from Kharkiv’s Slovo writers—Khvylovy, Zerov, and Pluzhnyk. “They burned their books and emptied their apartments, Bolbochan, yet metre does not burn.”"
          )
        },
        {
          speaker: "klava",
          stage: { left: { char: "klava" }, right: { char: "sofiya" } },
          text: L(
            "Клава притискає оригінал до дзеркального холодцю гектографа й легенько проводить долонею, залишаючи на склянистій поверхні лілові дзеркальні літери: «Дивись, як казенний конденсаторний папір п’є український вірш! Жодна міністерська директива так чисто не лягала під валик».",
            "Klava presses the master sheet onto the glassy hectograph jelly and smooths it with her palm, transferring mirrored violet stanzas into the slab. “Look how ministry condenser paper drinks up Ukrainian verse! Not a single official circular ever lay this cleanly under a roller.”"
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "klava" }, center: { char: "ostap" }, right: { char: "sofiya" } },
          text: L(
            "Я беру другий гумовий валик і стаю пліч-о-пліч із Клавою: притиснути сухий аркуш, один плавний рух від себе, обережно зняти за ріжок у такт клацанню парового клапана. Кожен відбиток пахне гвоздичною олією, озоном і зухвалою, майже п’янкою свободою.",
            "I take the second rubber brayer beside Klava: lay down dry tissue, roll forward in one even stroke, peel the corner in rhythm with the clacking steam check-valve. Every fresh sheet smells of clove oil, hot iron, and an intoxicating, defiant calm."
          )
        },
        {
          speaker: "ostap",
          stage: { left: { char: "ostap" }, right: { char: "sofiya" } },
          text: L(
            "На тридцятому аркуші над решіткою вентиляції раптом риплять ковані чоботи чергового наряду. Остап миттєво прикручує заслінку піддувала, заливаючи наш куток густим сичанням білої пари, а ми завмираємо з піднятими над лотком руками.",
            "On the thirtieth sheet, hobnailed patrol boots suddenly scrape across the upper iron grating. Ostap cracks the blowdown valve a quarter turn, shrouding our corner in a dense hiss of white steam as we freeze with inked sheets suspended mid-air."
          )
        },
        {
          speaker: "bubnov",
          music: "cossack",
          stage: { left: { char: "bubnov" }, right: { char: "klava" } },
          text: L(
            "З коридору лунає натхненний лекторський бас Бубнова: «Товаришу єфрейторе, не дихайте на огірок! Кислотно-огірковий резонанс зараз проб’є на корпус щитової!» Чоботи поспішно цокають геть сходами, і Клава беззвучно сміється мені в плече, аж тремтять її вії.",
            "From the corridor booms Bubnov’s earnest professorial bass: “Comrade Corporal, do not breathe near the cucumber! Acid-brine dielectric resonance is seconds from arcing across the main switchboard!” Heavy boots retreat briskly upstairs, and Klava laughs silently against my shoulder."
          )
        },
        {
          speaker: "sofiya",
          item: "samizdat_book",
          stage: { left: { char: "sofiya" }, right: { char: "klava" } },
          text: L(
            "Коли кроки стихають, Софія зшиває складені аркуші суворою лляною ниткою в охайні кишенькові зшитки розміром із солдатський кисет. На обкладинці з сірого пакувального картону виведено лише дві літери — «С. У.», але всередині б’ється живий пульс забороненої країни.",
            "Once the footsteps fade, Sofiya stitches the folded leaves with unbleached linen thread into palm-sized chapbooks no bigger than a soldier’s tobacco pouch. Only two quiet initials mark the gray kraft wrapper, yet inside beats the living pulse of an unbowed literature."
          )
        },
        {
          speaker: "taras",
          item: "samizdat_book",
          stage: { left: { char: "taras" }, center: { char: "sofiya" }, right: { char: "ostap" } },
          text: L(
            "Опівночі крізь вугільний лаз безшумно виринає Тарас у вологому бушлаті й бере перший зшиток шорсткими пальцями, наче теплий хліб. «Хлопці з 312-го батальйону читали минулий листок під шинелями з одним ліхтариком на взвод, поки папір не протерся на згинах».",
            "At midnight Taras slips noiselessly out of the coal tunnel in his damp pea coat, cradling the first booklet in calloused fingers like warm bread from home. “The lads of the 312th Battalion read your last single sheet under greatcoats by one flashlight per platoon until the creases wore thin.”"
          )
        },
        {
          speaker: "klava",
          stage: { left: { char: "klava" }, right: { char: "taras" } },
          text: L(
            "Клава щільно загортає шість пачок у промаслену вощанку й ховає їх у подвійне дно брезентової сумки з-під мастильних кілець: «Передай третьому караулу, щоб не клали біля фляг — анілінове чорнило боїться води більше, ніж цензорів».",
            "Klava wraps six packets tight in oiled waxcloth and slides them beneath the false bottom of a canvas gasket satchel. “Tell the third sentry relief to keep them clear of canteens—aniline violet fears damp wool far more than it fears censors.”"
          )
        },
        {
          speaker: "ostap",
          stage: { left: { char: "ostap" }, right: { char: "bubnov" } },
          text: L(
            "Тарас міцно тисне нам руки й розчиняється у темному тунелі, а Остап ставить цинковий лоток просто на гарячу плиту котла. За три хвилини фіолетові літери розпливаються в безневинну бурштинову калюжу столярного клею — жодного речового доказу до ранку.",
            "Taras grips each of our forearms and vanishes back down the coal chute while Ostap sets the zinc tray directly atop the boiler plate. Within three minutes every violet stanza melts back into an innocent amber puddle of joiner’s glue—zero physical evidence left by dawn."
          )
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "sofiya" }, right: { char: "klava" } },
          text: L(
            "Змиваючи чорнило теплою конденсатною водою з одного кухля, Софія раптом затримує мою долоню в своїх пальцях, а Клава ділить між нами останнє печене яблуко з полиці над топкою. «Сьогодні ми не просто крутили гайки для їхньої машини, Болбочане — ми залишилися людьми».",
            "Rinsing ink stains with warm condensate water from a shared tin cup, Sofiya lingers with my hand between hers while Klava splits a baked apple warmed atop the flue brick. “Tonight we weren’t cogs turning bolts for their apparatus, Bolbochan—we stayed human beings.”"
          )
        },
        {
          stage: { left: { char: "bubnov" }, center: { char: "sofiya" }, right: { char: "klava" } },
          text: L(
            "Бубнов урочисто з’їдає свій бойовий квашений огірок на виході з котельні, ховаючи вольтметр у кишеню ватника. Повертаючись у холодні келії перед світанком, я знаю: десь на лісових постах 312-го батальйону зараз пошепки звучить незламне українське слово.",
            "At the threshold Bubnov ceremoniously crunches down his heroic voltmeter pickle and pockets his copper leads. Slipping back toward our cold cells before first bell, I know that out along the timber guard posts of the 312th, unvanquished Ukrainian verse is already whispering through the dark."
          )
        }
      ],
      effects: { samizdat: 6, battalion: 10, moral: 10, suspicion: 6, affection: { klava: 8, sofiya: 8 }, noRivalry: true },
      next: (st) => { st.week = 6; return "week_weekday_hub"; }
    },

    branch_autumn_symposium: {
      bg: "lab",
      music: "summer",
      lines: () => [
        {
          stage: { left: { char: "lev" }, center: { char: "rajesh" }, right: { char: "nino" } },
          text: L(
            "Ковані віконниці другої лабораторії глухо замкнені зсередини від осінньої зливи, а замість режимних таблиць під жовтою лампою висить чиста грифельна дошка з написом крейдою: «Academia Libera — Опівнічний семінар».",
            "Heavy iron storm shutters seal Lab Two from the lashing October downpour, and beneath a warm amber reading lamp hangs a scrubbed slate blackboard chalked in neat Latin script: ‘Academia Libera — Midnight Colloquium.’"
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "rajesh" }, right: { char: "gena" } },
          text: L(
            "На малому пальнику Бунзена тихо вирує круглодонна пірексова колба, де Раджеш варить чорний чай із розчавленим зеленим кардамоном, сухим імбиром і згущеним молоком. «У Калькутті найкращі рівняння завжди народжувалися після одинадцятої вечора за другим кухлем масала-чаю!»",
            "Over a low Bunsen flame bubbles a round-bottom Pyrex flask in which Rajesh simmers black tea with crushed green cardamom pods, dried ginger, and condensed milk. “In Calcutta, every equation worth remembering was born past eleven at night over a second beaker of masala chai!”"
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino" }, right: { char: "marta" } },
          text: L(
            "Ніно дістає керамічну підставку з муфельної печі для відпалу скла, а на ній золотяться й шкварчать сиром чотири гарячі хачапурі. «Перше правило нашої Академії, Болбочане: хто згадає куратора або норму виробітку до того, як з’їсть свій шматок, миє всі мензурки до ранку!»",
            "Using crucible tongs, Nino slides a clean ceramic annealing tile from the muffle oven bearing four golden, bubbling cheese khachapuri. “Rule one of our Academy, Bolbochan: anyone mentioning supervisors or production quotas before finishing a slice scrubs every beaker till dawn!”"
          )
        },
        {
          speaker: "lev",
          stage: { left: { char: "lev" }, center: { char: "marta" }, right: { char: "rajesh" } },
          text: L(
            "Лев підіймає мірну склянку з пряним чаєм, і пара м’яко туманить його скельця: «На три години між північчю й третьою тут немає ні номерних в’язнів, ні секретних об’єктів. Лише вільні інженери, які думають про те, як наука служитиме живим людям після всіх воєн».",
            "Lev raises a graduated beaker of fragrant chai, fragrant steam clouding his lenses. “For three hours between midnight and three, there are neither numbered inmates nor classified weapons here—only free minds solving how physics will warm living towns once wars are ash.”"
          )
        },
        {
          speaker: "marta",
          stage: { left: { char: "marta" }, right: { char: "gena" } },
          text: L(
            "Марта струшує крихти тіста з рукавів і швидким, бездоганним почерком виводить на дошці контур замкненого рекуперативного теплообмінника: «Якщо вловити низькопотенційне тепло відпрацьованих турбін без втрати тиску, одна станція зможе обігрівати цілу лікарню й зимові теплиці без спалювання зайвого вугілля».",
            "Marta brushes pastry flakes from her cuffs and chalks the differential boundary equations of a closed-loop recuperative heat exchanger. “If we capture low-grade turbine exhaust without pressure collapse, one small plant could heat an entire municipal hospital and winter greenhouses on zero extra coal.”"
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "marta" }, center: { char: "gena" }, right: { char: "rajesh" } },
          text: L(
            "Я беру уламок синьої крейди й домальовую зустрічні спіральні ребра всередині латунного кожуха. Така геометрія зриває ламінарну плівку на малих швидкостях потоку й не потребує дефіцитних нікелевих сплавів, які негайно конфіскувало б відомство.",
            "Picking up a stub of blue chalk, I sketch counter-flow helical fins inside a standard brass jacket. That geometry breaks stagnant boundary layers at low flow velocities without requiring scarce nickel alloys that military procurement would confiscate on sight."
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "gena" }, right: { char: "nino" } },
          text: L(
            "Гена аж підскакує на табуреті з шматком хачапурі в руці й миттєво креслить у кутку самопродувний перепускний клапан: «Геніально! Я можу виточити макет цієї гільзи завтра в обід зі списаних конденсаторних трубок — і ще зекономимо десятку казенних рублів на ревізії брухту!»",
            "Gena bounces off his stool with hot khachapuri in one hand and drafts an ingenious self-bleeding bypass manifold in the corner. “Brilliant! I can machine a test sleeve tomorrow at noon from scrapped condenser tubing—and pocket ten rubles in saved workshop scrap allowances!”"
          )
        },
        {
          speaker: "rajesh",
          music: "lullaby",
          stage: { left: { char: "rajesh" }, right: { char: "marta" } },
          text: L(
            "Дощ за залізними віконницями переходить у рівний колисковий шелест, коли Раджеш виводить безрозмірне перетворення числа Нуссельта, зводячи три сторінки громіздких наближень Марти до одного витонченого рядка, схожого на музичну фразу.",
            "Rain against the iron shutters softens to a steady lullaby hush as Rajesh derives a dimensionless Nusselt-number transformation, collapsing three pages of cumbersome approximations into a single line as balanced and graceful as a raga phrase."
          )
        },
        {
          speaker: "marta",
          stage: { left: { char: "marta" }, right: { char: "rajesh" } },
          text: L(
            "Зазвичай стримана й колюча в розрахунках, Марта довго вдивляється у формулу, перевіряє граничний перехід і раптом тепло, майже сором’язливо всміхається нам обом: «Похибка менше пів відсотка. Вперше за пів року на цій дошці написано щось бездоганно красиве й нікому не смертельне».",
            "Usually guarded behind flinty precision, Marta checks the boundary limit twice and suddenly offers Rajesh and me a rare, unguarded smile. “Error under half a percent. For the first time in six months, something stands on this board that is mathematically beautiful and lethal to no one.”"
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino" }, right: { char: "gena" } },
          text: L(
            "Ніно доливає всім гарячого масала-чаю й спирається підборіддям об моє плече, розглядаючи креслення спіральних каналів: «Мій батько під Кутаїсі щовесни рятував мандариновий сад димними вогнищами від заморозків... З такою трубою від сушильні весь схил цвів би вже в березні».",
            "Nino tops up everyone’s beakers with steaming chai and rests her chin lightly on my shoulder to study the helical channels. “Every spring near Kutaisi my father fought frost in his tangerine orchard with smoky smudge pots... One exhaust loop like yours would have kept the whole hillside blooming.”"
          )
        },
        {
          speaker: "lev",
          stage: { left: { char: "lev" }, center: { char: "gena" }, right: { char: "marta" } },
          text: L(
            "Лев хитро поправляє пенсне: «Найкраще в цій схемі те, друзі, що вранці ми подамо її вузол охолодження як планову оптимізацію стенда „Бімби“. Начальство зніме зайві підозри за нічне світло, проєкт отримає приріст ККД, а цивільні пропорції ми збережемо в пам’яті».",
            "Lev adjusts his pince-nez with shrewd satisfaction. “Best of all, friends, tomorrow morning we file the core manifold as a routine bench-cooling optimization. Security drops its suspicion over our late lamp, project telemetry jumps ahead, and the civilian ratios live safely inside our heads.”"
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "gena" }, center: { char: "rajesh" }, right: { char: "nino" } },
          text: L(
            "Гена вологою губкою стирає з кутка згадки про теплиці й лікарняні палати, залишаючи на грифелі лише бездоганні диференціальні рівняння теплообміну, які жоден інспектор не відрізнить від зразкової понаднормової праці.",
            "With a damp sponge Gena wipes away the margin sketches of greenhouses and hospital radiators, leaving only unimpeachable heat-transfer differentials that any morning inspector will praise as exemplary overtime zeal."
          )
        },
        {
          stage: { left: { char: "marta" }, center: { char: "nino" }, right: { char: "rajesh" } },
          text: L(
            "Допиваючи останні солодкі краплі кардамонового чаю в колі тихого жовтого світла, Марта, Ніно, Гена, Раджеш і Лев сидять плечем до плеча. За мурами завиває уральська осінь, але тут, посеред шарашки, ми щойно захистили диплом республіки вільного розуму.",
            "Finishing the last sweet drops of cardamom chai inside a quiet pool of yellow lamplight, Marta, Nino, Gena, Rajesh, and Lev sit shoulder to shoulder. Ural rain howls beyond the barbed wire, yet inside this shuttered room we have remained citizens of an uncapturable republic of mind."
          )
        }
      ],
      effects: { bimba: 14, rubles: 10, suspicion: -6, affection: { marta: 8, nino: 8, gena: 10, rajesh: 10 }, noRivalry: true },
      next: (st) => { st.week = 6; return "week_weekday_hub"; }
    },

    branch_winter_split: {
      bg: "monastery_winter",
      music: "carol",
      lines: () => [
        {
          stage: { left: { char: "klava" }, right: { char: "valeria" } },
          text: L(
            "Чотирнадцятий тиждень застигає в кришталевій уральській холоднечі: сині замети підпирають контрфорси монастиря, а морозні папороті затягують шибки караулки під небом, гострим і чистим, мов кремінь.",
            "Week fourteen crystallizes in deep Ural midwinter stillness: blue snowdrifts shoulder against the monastery buttresses, and frost ferns lace the guardhouse glass beneath a sky sharp as flint."
          )
        },
        {
          speaker: "klava",
          stage: { left: { char: "klava" }, center: { char: "darya" }, right: { char: "nino" } },
          text: L(
            "Клава тріумфально махає проштемпельованим бланком біля воріт: «Комендант підписав чотиригодинну культурну перепустку в Зарічний-404 за дострокову здачу креслень! Справжні вулиці, живі люди й жодних графіків чергувань до одинадцятої!»",
            "By the main gate Klava waves a freshly stamped pass in triumph. “The commandant cleared a four-hour supervised town excursion into Zarechny-404 for early blueprint delivery! Real streets, civilian lamps, and zero duty rosters till eleven!”"
          )
        },
        {
          speaker: "darya",
          stage: { left: { char: "darya" }, center: { char: "gena" }, right: { char: "rajesh" } },
          text: L(
            "Дар’я струшує іній із рукавиць, а очі в неї сміються: «Гена домовився зі старим фотографом у провулку Миру про справжній портрет на срібній пластині, а о восьмій у міському клубі оркестр заграє зимові вальси й трійку — ми з Ніно й Раджешем уже в санях!»",
            "Darya claps dry snow from her mittens, eyes bright with mischief. “Gena talked the old photographer on Peace Lane into shooting a real silver-gelatin portrait, and at eight the town hall band strikes up winter waltzes—Nino, Rajesh, and I already claimed the sleigh!”"
          )
        },
        {
          speaker: "cat",
          stage: { left: { char: "cat" }, right: { char: "sofiya" } },
          text: L(
            "Тим часом під низькою аркою трапезної Товариш Шредінгер вимогливо нявкає, збиває лапою пухнасту паморозь із просілої кованої решітки у фундаменті й просовує руду голову в теплий чорний прохід, якого немає на жодному плані БТІ.",
            "Meanwhile beneath the low refectory arch, Comrade Schrödinger lets out a resonant yowl, paws frost from a sunken wrought-iron foundation grille untouched for centuries, and slips halfway into a warm dark passage absent from every facility blueprint."
          )
        },
        {
          speaker: "valeria",
          stage: { left: { char: "valeria" }, center: { char: "sofiya" }, right: { char: "marta" } },
          text: L(
            "З тіні галереї безшумно виходить Валерія у своїй темній шинелі НКВС, крутячи на пальці неврахований латунний ключ: «Варта зараз на вечері. За моїм журналом ми проводимо планову ревізію несучих склепінь із Софією, Мартою та Левом — маємо рівно годину тиші».",
            "Valeria steps noiselessly from the cloister shadow in her dark NKVD greatcoat, turning an unlogged brass key on one gloved finger. “The interior guard shift is at supper. My ledger calls this a structural vault inspection with Sofiya, Marta, and Lev—we have one quiet hour.”"
          )
        },
        {
          speaker: "lev",
          stage: { left: { char: "lev" }, center: { char: "sofiya" }, right: { char: "rajesh" } },
          text: L(
            "Лев поправляє вовняний кашне й тихо хмикає, дивлячись то на запряжені біля брами сани, то на хвіст Товариша Шредінгера в підземеллі: «Чудова зимова дилема, Болбочане: ковток живого міського свята чи забута історія під власними ногами».",
            "Lev tucks his wool muffler high and chuckles softly, glancing between the jingling sleigh by the gatehouse and Comrade Schrödinger’s upright tail below the arch. “A fine winter dilemma, Bolbochan: a breath of living town music, or two centuries of buried history underfoot.”"
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "darya" }, center: { char: "valeria" }, right: { char: "klava" } },
          text: L(
            "У кишені дзвенять п’ять зекономлених рублів на вечір у вогнях Зарічного-404, а з-під давньої решітки віє сухим вапняковим теплом козацької давнини. Обидві стежки відкриті лише цієї морозної ночі.",
            "Five saved rubles clink in my pocket toward the warm lamps of Zarechny-404, while dry limestone air breathes centuries-old mystery out of the cellar grille. Both thresholds stand open for tonight alone."
          )
        }
      ],
      choices: () => [
        {
          label: L(
            "Поїхати у Зарічний-404: старе фотоательє, музика й танцмайданчик разом із друзями",
            "Ride into Zarechny-404: vintage photo atelier and the winter dancefloor with the crew"
          ),
          cardImg: "assets/bg/dancefloor.jpg",
          onSelect: (s) => { s.flags.branchWinterDone = true; s.flags.branchWinter = "town_night"; },
          next: "branch_winter_town"
        },
        {
          label: L(
            "Рушити за Товаришем Шредінгером у глибоку крипту: відкрити запорозький склеп 1775 року",
            "Follow Comrade Schrödinger into the deep crypt: uncover the untouched 1775 Zaporozhian vault"
          ),
          cardImg: "assets/cg/cg_catacombs_ghost.jpg",
          onSelect: (s) => { s.flags.branchWinterDone = true; s.flags.branchWinter = "deep_crypt"; },
          next: "branch_winter_crypt"
        }
      ]
    },

    branch_winter_town: {
      bg: "photo_atelier",
      music: "jazz",
      lines: () => [
        {
          stage: { left: { char: "klava" }, center: { char: "gena" }, right: { char: "rajesh" } },
          text: L(
            "У крихітному фотоательє Зарічного-404 пахне теплим гіпосульфітом, оксамитовими портьєрами й мандариновою цедрою, а з-за мальованої ширми із кримськими пальмами ледь чутно муркоче контрабандний джаз зі старого бакелітового приймача.",
            "Inside Zarechny-404’s tiny photo atelier, the air smells of warm fixer bath, plush velvet drapes, and tangerine peel, while muted contraband swing purrs from a patched Bakelite radio behind a painted Crimean palm backdrop."
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "gena" }, right: { char: "darya" } },
          text: L(
            "Гена за дві хвилини зачаровує сивого майстра розмовами про цейсівську оптику й сам виставляє м’яке бічне світло рефлектора: «Ніяких похмурих анфасів, як в особовій справі! Сьогодні знімаємо людей, які пам’ятають, як усміхатися без дозволу!»",
            "Within two minutes Gena charms the silver-haired proprietor over Zeiss optics and angles the reflector umbrella himself. “No grim mugshots like a personnel dossier! Tonight we expose human beings who still remember how to smile without written authorization!”"
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "rajesh" }, right: { char: "nino" } },
          text: L(
            "Раджеш обтрушує іній із позиченої смушевої шапки й захоплено гріє долоні біля кахляної грубки: «На вулиці мінус тридцять п’ять, а мешканці чистять черевики до дзеркала й несуть квіти під кожухами — у цій північній впертості є щось величне!»",
            "Rajesh brushes hoarfrost from his borrowed astrakhan cap and warms his palms by the tiled stove in wonder. “Thirty-five below zero outside, yet townsfolk polish dress shoes to a mirror and tuck hothouse flowers inside sheepskins—there is grandeur in such northern defiance!”"
          )
        },
        {
          speaker: "klava",
          stage: { left: { char: "klava" }, right: { char: "darya" } },
          text: L(
            "Клава підходить упритул, теплими пальцями вирівнює комір мого пальта й тихо шепоче, кладучи п’ять рублів на прилавок: «Нехай одна картка без штампа й інвентарного номера залишиться тільки нашою, Болбочане. Щоб ми знали, якими були цієї зими».",
            "Stepping close, Klava straightens my coat lapel with warm fingers and lays five rubles onto the counter with a quiet murmur. “Let one unnumbered print with no department stamp belong strictly to us, Bolbochan—so we remember our own faces from this winter.”"
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino" }, center: { char: "klava" }, right: { char: "darya" } },
          text: L(
            "Ми тісно вмощуємося на різьбленій канапі — Ніно й Дар’я по боках, Клава поруч зі мною, Гена з Раджешем за спинкою. Магнієвий спалах м’яким білим цвітом вихоплює із сутінків шість живих, відкритих облич і назавжди вкарбовує їх у срібний бромід.",
            "All six of us crowd onto the carved settee—Nino and Darya flanking the armrests, Klava beside me, Gena and Rajesh leaning behind. A soft white bloom of magnesium powder plucks six unguarded, laughing faces out of winter twilight into silver bromide forever."
          )
        },
        {
          stage: { left: { char: "darya" }, center: { char: "nino" }, right: { char: "rajesh" } },
          text: L(
            "Вийшовши на засніжену березову алею під гірляндами жовтих ліхтарів, ми вдихаємо морозне повітря на повні груди й ідемо на звук баяна, балалайки та контрабаса, що вже лунає з дерев’яного павільйону міського танцмайданчика.",
            "Stepping back onto the snow-packed birch avenue beneath garlands of amber streetlamps, we breathe crisp pine frost deep into our lungs and follow the pulse of accordion, balalaika, and upright bass spilling from the timber town hall."
          )
        },
        {
          speaker: "darya",
          bg: "dancefloor",
          music: "troika",
          stage: { left: { char: "darya" }, right: { char: "nino" } },
          text: L(
            "У залі парують пальта на мідних гачках і кружляють паперові сніжинки під стелею, коли оркестр зривається у стрімку зимову «Трійку»! Дар’я першою хапає мене за зап’ясток і втягує у коло з такою легкою, безстрашною силою, що мури шарашки відступають за обрій.",
            "Inside the timber hall, frosted coats steam on brass hooks and paper snowflakes twirl overhead as the band launches into a galloping winter troika! Darya catches my wrist first, spinning me into the ring with such fearless, athletic grace that the sharashka walls vanish beyond the horizon."
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino" }, center: { char: "rajesh" }, right: { char: "darya" } },
          text: L(
            "На наступному колі Ніно підхоплює ритм, перетворюючи північний танець на вогнистий картвельський розліт рук; місцеві інженери захоплено розступаються, плескаючи в долоні, а Раджеш за столиком віртуозно відбиває пальцями складний індійський ритм табли.",
            "On the next turn Nino glides in, transforming the northern reel into soaring Kartvelian footwork; clapping townsfolk widen the circle in delight while Rajesh grins at a side table, tapping intricate tabla counter-rhythms against a wooden tray."
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "gena" }, right: { char: "rajesh" } },
          text: L(
            "Гена приносить із буфету тацю гранчастих склянок із гарячим журавлинним збитнем на меду та кориці: «За людей науки, товариство, чиї черевики ще не розучилися стукати по вощеному паркету замість бетонних коридорів!»",
            "Gena ferries over a tray of faceted glasses brimming with steaming cranberry-and-cinnamon honey sbiten. “To people of science, friends, whose boots have not forgotten how polished birch floorboards feel instead of concrete corridors!”"
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "klava" }, center: { char: "gena" }, right: { char: "darya" } },
          text: L(
            "Я цокаюся гарячою склянкою з кожним по черзі, відчуваючи дивну, майже забуту річ: тут ніхто не озирається на кожному слові й не ховає очей у підлогу. Ми просто компанія молодих друзів посеред засніженого містечка.",
            "Touching warm glass to glass around our table, I feel an almost forgotten sensation settle into my chest: nobody here flinches mid-sentence or stares down at their cuffs. For three shining hours, we are simply young friends out on a winter evening."
          )
        },
        {
          speaker: "klava",
          stage: { left: { char: "klava" }, right: { char: "nino" } },
          text: L(
            "Коли лампи приглушують для останнього повільного вальсу, Клава мовчки кладе долоню мені на плече. Без жодного звичного захисного жарту вона на мить притуляється щокою до мого вовняного лацкана, слухаючи, як за вікнами тихо падає лапатий сніг.",
            "When the amber bulbs dim for the final slow waltz, Klava silently rests her hand upon my shoulder. Dropping every protective quip for once, she leans her cheek briefly against my wool lapel while thick snowflakes drift past the tall frosted panes."
          )
        },
        {
          speaker: "darya",
          stage: { left: { char: "darya" }, center: { char: "klava" }, right: { char: "gena" } },
          text: L(
            "Навіть сержант супроводу біля гардероба добрішає над пиріжком із маком, яким його пригостила Дар’я, і навмисне дивиться на кишеньковий годинник на п’ять хвилин пізніше, даючи баяністу дограти фінальний акорд до кінця.",
            "Even the escort sergeant stationed by the coatrack softens over a poppy-seed pastry Darya slipped him, checking his pocket watch five minutes late on purpose so the accordionist can let the final minor chord fade out cleanly."
          )
        },
        {
          stage: { left: { char: "klava" }, center: { char: "nino" }, right: { char: "rajesh" } },
          text: L(
            "Дорогою до саней під високими уральськими зорями ще вологий фотознімок гріє внутрішню кишеню біля мого серця. Ми повертаємося за колючий периметр із такою внутрішньою гідністю, якої не відбере жодна перепустка з номером.",
            "Walking back toward the waiting sleigh beneath crystalline Ural stars, the still-damp silver photograph rests warm inside my breast pocket. We ride back behind the perimeter wire carrying a quiet human dignity no numbered badge can confiscate."
          )
        }
      ],
      effects: { rubles: -5, dignity: 8, affection: { klava: 8, nino: 8, darya: 8, gena: 8, rajesh: 8 }, noRivalry: true },
      next: (st) => { st.week = 15; return "week_weekday_hub"; }
    },

    branch_winter_crypt: {
      bg: "catacombs",
      music: "mystery",
      lines: () => [
        {
          speaker: "valeria",
          stage: { left: { char: "valeria" }, right: { char: "cat" } },
          text: L(
            "Валерія одним змащеним поворотом відмикає вкриту інеєм ковану решітку; поли її темної шинелі НКВС черкають низьке вапнякове склепіння, а Товариш Шредінгер упевнено біжить попереду, світячи зеленими очима в промені ліхтаря.",
            "With one oiled turn Valeria unlocks the frost-rimed iron grate; the hem of her dark NKVD greatcoat brushes the low limestone arch as Comrade Schrödinger trots briskly ahead, green eyes gleaming like twin pilot lamps."
          )
        },
        {
          speaker: "lev",
          stage: { left: { char: "lev" }, center: { char: "sofiya" }, right: { char: "marta" } },
          text: L(
            "Гвинтові сходи стрімко пірнають глибше за всі відомі монастирські погреби — тут немає ні радянських кабелів, ні вапняної побілки, лише сухий тесаний доломіт із слідами кованого кайла кінця вісімнадцятого століття.",
            "Winding stone treads drop deeper than any mapped cellar of the monastery—down here run neither Soviet power conduits nor prison whitewash, only dry hand-dressed dolomite bearing late-eighteenth-century chisel marks."
          )
        },
        {
          speaker: "marta",
          stage: { left: { char: "marta" }, right: { char: "valeria" } },
          text: L(
            "Марта тримає перед собою крильчатку анемометра й компас, подивовано звіряючи шкалу: «Дивіться — знизу йде рівний геотермальний потік із природної тріщини в скельному масиві. Стабільні одинадцять градусів тепла й ідеальна сухість попри завірюху нагорі».",
            "Marta holds a pocket anemometer and compass steady, checking the dial in quiet amazement. “Look at this—a steady geothermic draft rises through a natural bedrock fissure. Constant eleven degrees Celsius and bone-dry air despite the blizzard howling topside.”"
          )
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "sofiya" }, right: { char: "lev" } },
          text: L(
            "Софія торкається пальцями різьбленого хреста з розширеними раменами на замковому камені арки: «Леве, це не північноросійська монастирська різьба... Це козацький бароковий хрест! Саме сюди після руйнування Запорозької Січі 1775 року засилали старшину в довічне ув’язнення».",
            "Sofiya traces a flared-arm cross incised high on the archway keystone. “Lev, this is no northern synodal stonework... That is a Zaporozhian Baroque cross! Right after Empress Catherine razed the Sich in 1775, exiled Cossack officers were entombed alive in distant Ural cloisters.”"
          )
        },
        {
          speaker: "cat",
          stage: { left: { char: "cat" }, right: { char: "valeria" } },
          text: L(
            "У кінці тупикової галереї Товариш Шредінгер вистрибує на вузький кам’яний карниз і голосно, басовито муркоче біля замурованої ніші, де старий вапняний розчин тріснув уздовж кованої залізної скоби.",
            "At the end of a blind gallery Comrade Schrödinger leaps onto a narrow cornice and purrs with cavernous insistence beside a walled-up niche where centuries-old lime mortar has split along a rusted iron cramp."
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "valeria" }, center: { char: "lev" }, right: { char: "sofiya" } },
          text: L(
            "Упершись плечем разом із Валерією, я обережно відсуваю розхитану доломітову плиту. За нею відкривається кругла потаємна келія-крипта, якої майже двісті років не торкалася жодна чужа рука.",
            "Bracing my shoulder alongside Valeria’s dark wool sleeve, I ease the loosened dolomite slab aside on its stone pivot. Beyond it yawns an untouched circular sanctuary vault unseen by living eyes for nearly two hundred winters."
          )
        },
        {
          cg: "cg_catacombs_ghost",
          stage: { left: { char: "sofiya" }, right: { char: "valeria" } },
          text: L(
            "Коли Софія підіймає карбідний ліхтар, бліде місячне проміння з вузької вентиляційної шахти заломлюється в крижаних кристалах під куполом, вимальовуючи у повітрі примарний силует козака-ченця над стіною, вкритою глибоким українським скорописом!",
            "As Sofiya lifts the carbide lantern, pale winter moonlight shafting down a narrow air flue refracts through hoarfrost crystals overhead, casting the spectral shimmer of a cowled Cossack sentinel above a wall carved deep in Baroque Ukrainian script!"
          )
        },
        {
          speaker: "sofiya",
          cg: "cg_catacombs_ghost",
          stage: { left: { char: "sofiya" }, right: { char: "lev" } },
          text: L(
            "Голос Софії тремтить у високій кам’яній тиші, коли вона читає викарбувані рядки 1775 року: «Кайдани розбили наш кіш на Дніпрі й замурували тіло в чужому камені, та вільне сумління переживе імперії. Сотник Григорій Нечай і побратими Кущівського куреня».",
            "Sofiya’s voice trembles inside the vaulted hush as she reads the 1775 chiseling aloud: “‘Chains shattered our Kish on the Dnipro and walled our bones in foreign stone, yet free conscience outlives empires. Sotnyk Hryhoriy Nechai and brethren of Kushchivskyi Kurin.’”"
          )
        },
        {
          speaker: "lev",
          cg: "cg_catacombs_ghost",
          item: "cossack_relic",
          stage: { left: { char: "lev" }, center: { char: "sofiya" }, right: { char: "marta" } },
          text: L(
            "На сухому кам’яному аналої під написом лежить потемнілий срібно-латунний запорозький хрест-енколпіон, обгорнутий збереженим у сухому мікрокліматі пергаментним сувоєм із переліком козацьких імен і молитов рідною мовою.",
            "Resting atop the dry stone lectern beneath the inscription lies a tarnished silver-and-brass Zaporozhian cross-medallion wrapped in an intact parchment scroll preserving the Sich brotherhood’s names and prayers in their native tongue."
          )
        },
        {
          speaker: "marta",
          bg: "catacombs",
          item: "cossack_relic",
          stage: { left: { char: "marta" }, right: { char: "sofiya" } },
          text: L(
            "Поки Софія гарячково переписує барокову епітафію до свого записника для майбутнього самвидаву, Марта заміряє товщину свинцевистого доломітового пласта: «Болбочане, ця природна екранувальна порода під лабораторією вирішує нашу головну похибку фонового випромінювання для „Бімби“!»",
            "While Sofiya feverishly copies every Baroque verse into her pocket notebook for samizdat preservation, Marta gauges the dense lead-veined dolomite strata. “Bolbochan, mapping this natural shielding bedrock directly under Lab One solves our background-scatter error on the Bimba array!”"
          )
        },
        {
          stage: { left: { char: "valeria" }, center: { char: "sofiya" }, right: { char: "marta" } },
          text: L(
            "Раптом у крипті западає напружена тиша — ми всі повертаємося до Валерії. Срібні ґудзики її темної шинелі НКВС холодно поблискують у світлі ліхтаря: одного її рапорту вистачить, щоб до світанку склеп залили бетоном, а нас розвели по карцерах.",
            "Abruptly a taut silence falls across the chamber as all eyes turn toward Valeria. Silver buttons glint along her dark NKVD greatcoat in the lantern beam—one routine report from her hand would see this vault flooded with concrete by daybreak."
          )
        },
        {
          speaker: "valeria",
          stage: { left: { char: "valeria" }, right: { char: "sofiya" } },
          text: L(
            "Валерія довго дивиться мені просто в очі, а тоді бережно вкладає козацьку реліквію в мою долоню й розгортає свій службовий журнал: «Сектор фундаменту чотири: суцільний гранітний моноліт, порожнин не виявлено, решітку запломбувати як аварійний тупик. Питання є?»",
            "Valeria holds my gaze for a long beat, then gently closes my fingers over the Cossack relic and writes crisply in her official ledger: “‘Sub-foundation Sector Four: solid bedrock monolith, zero cavities detected, seal grate permanently as dead end.’ Any objections?”"
          )
        },
        {
          stage: { left: { char: "valeria" }, center: { char: "sofiya" }, right: { char: "cat" } },
          text: L(
            "Ми безшумно повертаємо кам’яну плиту на місце, а Товариш Шредінгер задоволено вмощується на згині ліктя Софії. Підіймаючись нагору крізь зимову ніч, ми несемо з собою двісті років неперерваної пам’яті, яку не здолав навіть камінь імперії.",
            "Together we slide the dolomite slab flush into its recess while Comrade Schrödinger curls contentedly in the crook of Sofiya’s arm. Climbing back toward the frozen quadrangle, we carry two hundred years of unbroken memory that outlived every empire’s stone."
          )
        }
      ],
      effects: { samizdat: 3, bimba: 8, suspicion: -5, affection: { valeria: 9, sofiya: 9, marta: 8 }, noRivalry: true },
      next: (st) => { st.week = 15; return "week_weekday_hub"; }
    },

    branch_summer_split: {
      bg: "monastery_summer",
      music: "summer",
      lines: () => [
        {
          stage: { left: { char: "darya" }, right: { char: "sofiya" } },
          text: L(
            "Двадцять третій тиждень затоплює монастирський двір густим медовим духом липового цвіту; стрижі зі свистом креслять високе вечірнє небо навколо теплої цегли дзвіниці, а короткі уральські сутінки не поспішають гаснути.",
            "Week twenty-three floods the monastery quadrangle with the honeyed scent of blooming linden; swifts wheel screaming around the sun-warmed bricks of the bell tower while long Ural summer twilight refuses to go dark."
          )
        },
        {
          speaker: "darya",
          stage: { left: { char: "darya" }, center: { char: "klava" }, right: { char: "nino" } },
          text: L(
            "Дар’я легко закидає на плече бухту прядив’яного каната: «Лісоруби з 312-го батальйону зв’язали смерековий пліт унизу за закрутом Чусової, щоб перегнати колоди до нижньої пристані до заходу сонця — кличуть нас у сплав за течією!»",
            "Darya slings a coil of hemp mooring line onto her shoulder with an eager grin. “Timber crews from the 312th Battalion lashed a fresh spruce raft down by the Chusovaya bend to float logs to the lower landing—and invited us aboard!”"
          )
        },
        {
          speaker: "nino",
          stage: { left: { char: "nino" }, center: { char: "valeria" }, right: { char: "klava" } },
          text: L(
            "Ніно поплескує по плетеному кошику, звідки запаморочливо тягне копченим на буковому диму часником і чебрецем: «Хлопці передали з Карпат справжню домашню ковбасу! А Валерія сама вписалася єдиною супроводжуючою — і навіть залишила кобуру в сейфі!»",
            "Nino pats a wicker basket fragrant with beech-smoked garlic and wild thyme. “Quartermasters passed along genuine Carpathian kovbasa from a home parcel! And Valeria signed off as our sole riverbank escort—leaving her holster locked in headquarters!”"
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "gena" }, center: { char: "rajesh" }, right: { char: "marta" } },
          text: L(
            "Біля сонячного годинника на траві Гена прив’язує до альпійського станка поліровану латунну трубу телескопа й лічильник збігів Гейгера: «А ми з Мартою, Софією та Раджешем ідемо на верхній сосновий хребет — вище за вечірній туман у долині!»",
            "Across the courtyard lawn by the sundial, Gena straps a polished brass refractor tube and Geiger coincidence array onto an alpine pack frame. “Meanwhile Marta, Sofiya, Rajesh, and I are climbing the high pine ridge—clean above the valley mist!”"
          )
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "sofiya" }, center: { char: "marta" }, right: { char: "rajesh" } },
          text: L(
            "Софія прикриває долонею очі, вдивляючись у синю смугу гірського гребеня: «Сьогодні опівночі пік літнього зорепаду й ідеальне вікно для заміру висотних космічних променів. На такій висоті над тайгою видно весь Чумацький Шлях від краю до краю».",
            "Sofiya shades her eyes toward the indigo pine crest rising beyond the river bluff. “Tonight marks the peak of the summer meteor shower and a spotless window for high-altitude cosmic-ray telemetry. Up there, the entire Milky Way arches unobstructed.”"
          )
        },
        {
          speaker: "valeria",
          stage: { left: { char: "valeria" }, center: { char: "darya" }, right: { char: "gena" } },
          text: L(
            "Валерія закочує рукави гімнастерки до ліктів під теплим вітром із ріки й стримано зауважує: «Обидві виїзні відомості дійсні рівно до ранкової перевірки, Болбочане. Вирішуй швидше — течія на Чусовій і зорі над хребтом чекати не люблять».",
            "Rolling her tunic sleeves to the elbow in the warm river breeze, Valeria remarks dryly, “Both field passes expire at morning roll call, Bolbochan. Decide quickly—neither the Chusovaya current nor the stars above the ridge care to wait.”"
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "nino" }, center: { char: "sofiya" }, right: { char: "klava" } },
          text: L(
            "Унизу під кручею виблискує розплавленою міддю плесо Чусової, а високо над сосновими верхівками темніє гранітний гребінь проти першої вечірньої зорі. Літня воля кличе у два різні боки.",
            "Below the limestone bluff the Chusovaya gleams like molten copper; high above the pine crowns, the granite crest turns violet against the first evening star. One rare night of open summer calls in two directions."
          )
        }
      ],
      choices: () => [
        {
          label: L(
            "Сплавитися по Чусовій на плоту: карпатська ковбаса на вогнищі, купання на заході сонця й пісні над водою",
            "Drift down the Chusovaya bends on a timber raft: roasted Carpathian kovbasa and sunset swimming"
          ),
          cardImg: "assets/bg/river.jpg",
          onSelect: (s) => { s.flags.branchSummerDone = true; s.flags.branchSummer = "river_expedition"; },
          next: "branch_summer_river"
        },
        {
          label: L(
            "Піднятися на сосновий хребет Уралу: змонтувати телескоп космічних променів і зустріти зорепад над туманом",
            "Hike the Ural pine ridge: mount the cosmic-ray & meteor telescope above the valley mist"
          ),
          cardImg: "assets/bg/ural_forest_camp.jpg",
          onSelect: (s) => { s.flags.branchSummerDone = true; s.flags.branchSummer = "mountain_observatory"; },
          next: "branch_summer_observatory"
        }
      ]
    },

    branch_summer_river: {
      bg: "river",
      music: "carpathian_bloom",
      lines: () => [
        {
          speaker: "darya",
          stage: { left: { char: "darya" }, right: { char: "klava" } },
          text: L(
            "Свіжообкоровані смерекові колоди пружно порипують під босими п’ятами, коли Дар’я сильним поштовхом жердини виводить наш пліт із галькової мілини в широку бурштинову течію Чусової.",
            "Freshly peeled spruce logs creak pleasantly underfoot as Darya plants her setting pole hard against the gravel bar, shoving our timber raft out into the broad amber current of the Chusovaya."
          )
        },
        {
          speaker: "klava",
          stage: { left: { char: "klava" }, right: { char: "nino" } },
          text: L(
            "Над першим закрутом ріки здіймаються білі вапнякові скелі-бійці, порослі дикою папороттю й чебрецем; ні веж, ні гучномовців, ні колючого дроту — лише лункий сміх Клави та Ніно, що котиться над водою.",
            "Towering white limestone cliffs crowned with wild fern and thyme rise above the first river bend—no watchtowers, no loudspeakers, no perimeter wire, only Klava’s and Nino’s bright laughter echoing across open water."
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "darya" }, center: { char: "valeria" }, right: { char: "nino" } },
          text: L(
            "Я стаю біля кормового стернового весла поруч із Дар’єю, проводячи важкий пліт між підводними валунами, поки сині бабки торкаються крилами бірюзових бурунів за нашою кормою.",
            "Taking the long stern sweep oar beside Darya, I ease the heavy spruce raft smoothly past submerged boulders while electric-blue dragonflies skim the turquoise eddies trailing our wake."
          )
        },
        {
          speaker: "valeria",
          stage: { left: { char: "valeria" }, right: { char: "darya" } },
          text: L(
            "На носі плоту Валерія сидить, опустивши босі щиколотки в прохолодну течію й розстебнувши тісний комір кітеля. Під косим золотим сонцем її обличчя втрачає крижану службову маску — вона раптом здається майже на десять років молодшою.",
            "Up at the bow Valeria sits trailing bare ankles through cool mountain water, her stiff tunic collar unbuttoned. Washed in slanting golden light without headquarters shadows, her guarded mask melts away until she looks ten years younger."
          )
        },
        {
          stage: { left: { char: "nino" }, center: { char: "klava" }, right: { char: "darya" } },
          text: L(
            "На Півмісячній косі ми причалюємо пліт до похилої верби, де бійці лісозаготівлі 312-го батальйону заздалегідь склали сухий вільховий плавник біля викладеного річковим каменем вогнища.",
            "At Half-Moon Shoal we moor the raft to a leaning silver willow where timber soldiers of the 312th Battalion neatly stacked dry alder driftwood beside a ring of smooth river stones."
          )
        },
        {
          speaker: "nino",
          item: "kovbasa",
          stage: { left: { char: "nino" }, right: { char: "klava" } },
          text: L(
            "Ніно нанизує кільця домашньої карпатської ковбаси на стругані ліщинові прути й тримає їх над рожевим жаром, поки духмяний сік із часником і майораном не починає шкварчати, капаючи на свіжі коржі.",
            "Nino threads rings of smoky Carpathian kovbasa onto peeled hazel switches and turns them over glowing alder coals until spiced fat rich with garlic and marjoram sizzles onto warm flatbread."
          )
        },
        {
          speaker: "klava",
          item: "kovbasa",
          stage: { left: { char: "klava" }, right: { char: "nino" } },
          text: L(
            "Клава простягає мені найбільш підсмажений, хрусткий окраєць зі стеблом дикої черемші: «Їж, Болбочане! Один шматок справжнього карпатського диму лікує пів року казенної перловки краще за будь-яку медицину!»",
            "Klava hands me the crispiest charred slice topped with wild riverbank ramsons. “Eat up, Bolbochan! One honest bite of Carpathian woodsmoke cures six months of canteen pearl barley better than any dispensary!”"
          )
        },
        {
          speaker: "darya",
          music: "summer",
          cg: "cg_river_sunset_swim",
          stage: { left: { char: "darya" }, right: { char: "klava" } },
          text: L(
            "Коли низьке сонце перетворює плесо під скелею на розплавлене рожеве золото, Дар’я скидає полотняні черевики й стрімкою ластівкою пірнає у глибокий вир, гукаючи всіх у теплу вечірню воду!",
            "As the sinking sun turns the cliffside pool into liquid rose-gold, Darya kicks off her canvas boots and dives cleanly into the deep eddy, calling everyone into the sun-warmed evening river!"
          )
        },
        {
          cg: "cg_river_sunset_swim",
          stage: { left: { char: "klava" }, center: { char: "nino" }, right: { char: "valeria" } },
          text: L(
            "Бризки золотими іскрами злітають у сутінки: поруч із Клавою, Ніно та розчервонілою від сміху Валерією ми змиваємо в живій течії крейдяний пил лабораторій, машинне мастило й багатомісячну настороженість.",
            "Arcs of gilded spray catch the twilight as alongside Klava, Nino, and a breathless, laughing Valeria we wash away months of chalk dust, machine oil, and coiled vigilance in the living current."
          )
        },
        {
          speaker: "valeria",
          cg: "cg_river_sunset_swim",
          stage: { left: { char: "valeria" }, right: { char: "darya" } },
          text: L(
            "Тримаючись на воді посеред бурштинового відблиску, Валерія легенько опирається пальцями об моє передпліччя й дуже тихо каже: «Я вже забула, Болбочане, що річка може тримати людину просто так — не питаючи ні звання, ні анкети».",
            "Treading water in the amber shimmer, Valeria steadies herself lightly against my forearm and murmurs for my ears alone, “I had nearly forgotten, Bolbochan, that water holds a person up freely—without demanding rank or dossier.”"
          )
        },
        {
          speaker: "nino",
          bg: "river",
          stage: { left: { char: "nino" }, center: { char: "klava" }, right: { char: "valeria" } },
          text: L(
            "Обсихаючи біля тихого багаття у теплих лляних сорочках, Ніно заводить низьку, оксамитову грузинську мелодію, яка сама собою сплітається з голосом Клави і моїм підголоском у давню українську вечірню пісню над водою.",
            "Drying off in sun-warmed linen shirts around the crackling embers, Nino begins a low, velvety Georgian river air that effortlessly braids with Klava’s voice and mine into an old Ukrainian twilight folksong."
          )
        },
        {
          speaker: "klava",
          stage: { left: { char: "klava" }, right: { char: "darya" } },
          text: L(
            "Двоє вартових із 312-го батальйону на дальньому лісовому причалі зупиняються в сутінках, мовчки віддають честь рідній пісні через плесо й залишають для нас на колоді казанок свіжої лісової малини.",
            "Two 312th Battalion sentries patrolling the lower timber landing pause in the dusk, salute silently across the water at the sound of home, and leave a tin billycan of wild forest raspberries waiting on our mooring post."
          )
        },
        {
          stage: { left: { char: "valeria" }, center: { char: "nino" }, right: { char: "klava" } },
          text: L(
            "Останній тихий поворот до монастирської пристані ми пропливаємо під світлячками й рожевим небом пліч-о-пліч — Валерія, Дар’я, Клава, Ніно і я, сповнені спокійної людської гідності перед будь-яким завтрашнім днем.",
            "We drift round the final hushed bend toward the monastery landing beneath fireflies and rose dusk sitting shoulder to shoulder—Valeria, Darya, Klava, Nino, and I—whole and unbowed before whatever waits at dawn."
          )
        }
      ],
      effects: { dignity: 9, battalion: 6, affection: { valeria: 8, darya: 8, klava: 8, nino: 9 }, noRivalry: true },
      next: (st) => { st.week = 24; return "week_weekday_hub"; }
    },

    branch_summer_observatory: {
      bg: "ural_forest_camp",
      music: "mountain_echoes",
      lines: () => [
        {
          stage: { left: { char: "sofiya" }, center: { char: "marta" }, right: { char: "gena" } },
          text: L(
            "Крута стежка, просочена теплою сосновою живицею, виводить нас вище лінії беріз на гранітний гребінь Уралу, а внизу густий молочний туман накриває долину, повністю стираючи й монастирські мури, й прожектори охорони.",
            "Resin-fragrant switchbacks carry us above the birch line onto a granite Ural pine crest, while dense milk-white mist pools across the valley floor below, erasing monastery walls and perimeter searchlights alike."
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "gena" }, right: { char: "rajesh" } },
          text: L(
            "Гена встановлює дубову триногу на пласкому кварцовому виступі й тихо присвистує, оглядаючи обрій: «Тридцять верст темної тайги на схід аж до Сибіру — і жодного трансформаторного гулу в ефірі!»",
            "Gena plants the oak tripod atop a flat quartz-veined outcrop and lets out a low whistle at the horizon. “Thirty versts of unbroken taiga rolling east toward Asia—and zero transformer hum polluting our baseline!”"
          )
        },
        {
          speaker: "marta",
          stage: { left: { char: "marta" }, right: { char: "gena" } },
          text: L(
            "Марта з хірургічною точністю вирівнює спарені трубки лічильника Гейгера-Мюллера за рівнем і під’єднує польовий акумулятор: «Схема збігів готова. Тепер ми фіксуватимемо лише чисті висотні мюони космічних злив без вторинного розсіювання від склепінь».",
            "With surgical crispness Marta levels the paired Geiger-Müller tubes and clips on the portable accumulator. “Coincidence circuit live. Up here we register pure high-altitude cosmic-ray muons uncorrupted by monastery masonry scatter.”"
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "gena" }, center: { char: "marta" }, right: { char: "sofiya" } },
          text: L(
            "Я допомагаю Гені закріпити ширококутний латунний рефрактор із касетою для фотопластин, наводячи полярну вісь на Полярну зорю саме тієї миті, коли індиговий зеніт стає прозорим і глибоким.",
            "I help Gena seat the wide-field brass refractor and glass plate holder, locking the polar axis onto Polaris at the exact moment the indigo zenith deepens to crystal black."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "rajesh" }, right: { char: "sofiya" } },
          text: L(
            "Раджеш розкорковує термос із гарячим пряним чаєм та ділить смажені кедрові горішки, показуючи рукою на південний схил неба: «Погляньте над верхівками модрин на Стрільця — таке прозоре повітря я бачив лише в передгір’ях Гімалаїв після мусону».",
            "Rajesh uncorks a thermos of spiced sweet tea and passes roasted cedar nuts around, gesturing southward above the larch tops. “Look at Sagittarius blazing low—I have not seen sky transparency like this since the Himalayan foothills after monsoon.”"
          )
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "sofiya" }, right: { char: "rajesh" } },
          text: L(
            "Софія розгортає на плоскому камені рукописну зоряну мапу й олівцем вписує давні українські назви сузір’їв — Чумацький Шлях, Волосожари, Косарі — на берегах свіжого аркуша для нашого самвидавного альманаху.",
            "Sofiya spreads a hand-drawn star chart across warm granite, penciling traditional Ukrainian constellation lore—Chumatskyi Shliakh, Volosozhary, Kosari—along the margin of a fresh samizdat natural-philosophy leaflet."
          )
        },
        {
          speaker: "marta",
          stage: { left: { char: "marta" }, center: { char: "rajesh" }, right: { char: "gena" } },
          text: L(
            "Перший сліпучо-білий розчерк Персеїди розтинає темряву над соснами, і неонові індикатори Марти миттєво спалахують подвійним імпульсом! «Є жорстка первинна компонента! Болбочане, цей спектр економить нам тижні сліпих розрахунків для „Бімби“!»",
            "The first dazzling white streak of a Perseid meteor slits the dark above the pines, and Marta’s neon indicator bulbs wink in crisp double coincidence! “Hard primary shower! Bolbochan, this decay curve saves us weeks of blind calibration on the Bimba model!”"
          )
        },
        {
          music: "nich_misiachna",
          stage: { left: { char: "sofiya" }, center: { char: "marta" }, right: { char: "rajesh" } },
          text: L(
            "Срібний місяць випливає з-за східного хребта, перетворюючи море долини під нашими ногами на безмовний океан із білої піни, а високий гірський вітер у хвої раптом починає дихати, мов мелодія «Ніч яка місячна, зоряна, ясная».",
            "A silver moon crests the eastern ridge, turning the valley fog below our boots into a silent ocean of luminous surf while the pine wind overhead breathes as gently as the nocturne ‘Nich yaka misiachna.’"
          )
        },
        {
          speaker: "sofiya",
          stage: { left: { char: "sofiya" }, right: { char: "marta" } },
          text: L(
            "Софія стає зовсім близько біля окуляра рефрактора, майже торкаючись скронею моєї щоки, й тихо наспівує рядки Старицького, поки ми разом відмічаємо за секундоміром три смарагдові боліди в сузір’ї Лебедя.",
            "Sofiya leans close beside me at the brass eyepiece, her temple brushing my cheek as she softly hums Starytsky’s verse while together we time three emerald bolides streaking across Cygnus."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "rajesh" }, right: { char: "marta" } },
          text: L(
            "Спостерігаючи за танцем стрілки гальванометра, Раджеш і Марта в чотири руки записують релятивістську поправку часу життя частинок — чисту фундаментальну фізику всесвіту, не заплямовану жодним грифом секретності.",
            "Watching the galvanometer needle dance by red pocket-lamp light, Rajesh and Marta co-author the relativistic meson-lifetime correction on a single page—pure fundamental physics of the cosmos unstained by any classification stamp."
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "gena" }, right: { char: "sofiya" } },
          text: L(
            "Гена відкриває затвор камери на шістдесят секунд експозиції й задумливо всміхається в зоряне небо: «Дивна річ, друзі... Зорі не підкоряються ні циркулярам ЦК, ні п’ятирічним планам — горять собі за законами, старшими за людський страх».",
            "Gena opens the plate shutter for a sixty-second sky exposure and smiles up into the starfield. “Funny thing, friends... Stars obey neither Central Committee decrees nor five-year quotas—they burn by laws older than human fear.”"
          )
        },
        {
          speaker: "marta",
          stage: { left: { char: "marta" }, center: { char: "sofiya" }, right: { char: "rajesh" } },
          text: L(
            "Вкрившись двома вовняними ковдрами на ще теплому від денного сонця граніті, Марта, Софія, Раджеш, Гена і я пошепки загадуємо бажання на падаючі метеори — давши слово ніколи не заносити їх у жоден лабораторний протокол.",
            "Sharing wool blankets atop sun-warmed granite against the midnight mountain chill, Marta, Sofiya, Rajesh, Gena, and I trade quiet wishes on falling meteors—swearing never to enter a single word of them into any laboratory log."
          )
        },
        {
          stage: { left: { char: "sofiya" }, center: { char: "gena" }, right: { char: "marta" } },
          text: L(
            "Коли рожевий світанок золотить туманне море під хребтом, ми складаємо прилади й спускаємося вниз із зошитом безцінних космічних даних та спокійною певністю: небо над нашими головами залишається вільним.",
            "When pale rose dawn gilds the sea of mist beneath our boots, we pack the brass telescope and descend with a notebook full of cosmic telemetry—and the quiet certainty that the sky over our heads remains uncaptured."
          )
        }
      ],
      effects: { bimba: 12, samizdat: 2, dignity: 8, affection: { sofiya: 9, marta: 9, gena: 9, rajesh: 9 }, noRivalry: true },
      next: (st) => { st.week = 24; return "week_weekday_hub"; }
    }
  });
})();
