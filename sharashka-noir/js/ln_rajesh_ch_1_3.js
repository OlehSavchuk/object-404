// FULL NOVELLA-LENGTH LAB CHAPTERS 1–3: DR. RAJESH "RAJ" CHATTERJEE
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // CHAPTER 1: CARDAMOM OVER A BUNSEN FLAME & BOSE'S INDISTINGUISHABLE PHOTONS
    // =========================================================================
    rajesh_ch_1: {
      chapter: () => L(
        "Д-Р РАДЖЕШ «РАДЖ» • РОЗДІЛ 1: КАРДАМОН НАД ПАЛЬНИКОМ БУНЗЕНА ТА ФОТОНИ БОЗЕ",
        "DR. RAJESH 'RAJ' • CH. 1: CARDAMOM OVER A BUNSEN FLAME & BOSE'S PHOTONS"
      ),
      bg: "lab",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Змерзла київська іронія", "Frost-Bitten Kyiv Deadpan"),
          text: L(
            "Осіння крижана крупа січе у високі вітражі монастирської нави з такою люттю, ніби сама уральська зима вимагає перепустку до секретного сектору. Під склепіннями Лабораторії №1 пальці дубіють навіть біля батарей, а крейда в моїй долоні здається витесаною з бурульки.",
            "An autumn sleet storm lashes the high stained-glass lancets of the monastery nave as though the Ural winter itself were demanding a clearance pass into the restricted wing. Under the stone vaults of Laboratory No. 1 one's fingers stiffen five paces from the radiators, and every stick of chalk feels carved from river ice."
          )
        },
        {
          text: L(
            "І раптом крізь звичний запах озону, машинного мастила й вогкого вапняку до мене долинає щось абсолютно неможливе на шістдесятій паралелі. Повітря біля кутового столу №4 пахне розігрітим зеленим кардамоном, корою цейлонської кориці, сухим імбиром і живим калькуттським липнем.",
            "Then, cutting straight through our habitual Perfume of State Security—ozone, vacuum grease, and damp limestone—drifts something utterly impossible near the sixtieth parallel. Corner Bench No. 4 smells unmistakably of crushed green cardamom, Ceylon cinnamon bark, dried ginger root, and a living Calcutta July."
          )
        },
        {
          stage: {
            left: { char: "rajesh", mood: L("Сонячне чаклунство", "Radiant Alchemy"), emote: "☀️" },
            right: { char: "cat", mood: L("Блаженне муркотіння", "Blissful Purring"), emote: "🐾" }
          },
          text: L(
            "Схилившись над синім язичком пальника Бунзена, майже двометровий доктор Раджеш Чаттерджі зосереджено розтирає спеції в бездоганно вимитій порцеляновій хімічній ступці. Під його розстебнутим білим халатом і твідовим піджаком полум'яніє бордово-золотий вовняний шарф із візерунком «пейслі», на звисаючому кінці якого блаженно згорнувся калачиком Товариш Шредінгер.",
            "Bent devoutly over a blue Bunsen flame, six-foot-three Dr. Rajesh Chatterjee is grinding spices inside a surgically clean porcelain mortar. Beneath his unbuttoned white lab coat and tweed jacket glows his burgundy-and-gold paisley wool scarf, around whose trailing fringe Comrade Schrödinger has curled himself into an ecstatic cinnamon roll."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш підводить голову — круглі окуляри в тонкій дротяній оправі ледь запотіли від молочної пари — і дарує мені ту свою незламну, сліпучу усмішку, що світить мов літо посеред зимового замку: «А, професоре Петре! Підходь скоріше до екватора! Ще двадцять секунд кипіння — і ми врятуємо твої вуса від зледеніння!»",
            "Rajesh looks up—round wire spectacles faintly misted by rising milk steam—and beams that unshakeable, luminous smile of his, like high summer smuggled inside a winter castle: \"Ah, Professor Petro! Step across the equator at once! Twenty seconds more on the tripod and we shall rescue that noble mustache from glaciation!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Аристократична цікавість", "Dry Salon Amusement"),
          text: L(
            "Я підходжу до штатива з кварцовою колбою Ерленмеєра, в якій бурштиновий ассамський чай кружляє разом із пряним молоком. «Докторе Чаттерджі, якщо майор Воронова побачить казенний вогнетривкий посуд під масала-чаєм, вона спише це як нецільову витрату стратегічного скла».",
            "I step closer to the iron ring-stand, where amber Assam leaf swirls through spiced condensed milk inside a Pyrex Erlenmeyer flask. \"Dr. Chatterjee, should Major Voronova catch state-issue borosilicate glassware brewing masala chai, she will indict us both for misappropriating strategic silica.\""
          )
        },
        {
          stage: {
            left: { char: "rajesh", mood: L("Веселий блиск очей", "Mischievous Twinkle"), emote: "☕" },
            right: { char: "cat", mood: L("Пильна варта", "Vigilant Guard"), emote: "😺" }
          },
          speaker: "rajesh",
          text: L(
            "«О, я вже передбачив ревізію! — урочисто шепоче Радж, поправляючи окуляри довгим смаглявим пальцем. — У лабораторному журналі цей дослід записано як \"Калібрування броунівської конвекції колоїдних суспензій за підвищеної ароматичної ентропії\". Товариш Шредінгер особисто завірив протокол лапою».",
            "\"Oh, I have already bulletproofed the ledger!\" Raj confides grandly, nudging his spectacles up with one long brown finger. \"On line fourteen this apparatus is logged as 'Calibration of Brownian Convection in Colloidal Suspensions Under Elevated Aromatic Entropy.' Comrade Schrödinger countersigned with one paw.\""
          )
        },
        {
          speaker: "cat",
          text: L(
            "Рудий кіт ліниво розплющує одне зелене око, видає схвальне «мрр-няв» і ще глибше зариває носа в теплу калькуттську вовну Раджешевого шарфа. Звіряча інтуїція в цій шарашці безпомилкова: Шредінгер ніколи не спить біля донощиків.",
            "The marmalade tom cracks one emerald eye, delivers an approving 'mrr-chirp,' and buries his nose deeper into the warm Calcutta wool of Rajesh's scarf. Feline peer review in this sharashka is infallible: Schrödinger never naps within three yards of an informer."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тонка посмішка", "Warm Wryness"),
          text: L(
            "«Проти такого рецензента навіть особливий відділ безсилий, — визнаю я, простягаючи змерзлі долоні до синього полум'я пальника. — Але звідки в уральських снігах справжній зелений кардамон? У нашій їдальні за спецію вважають навіть лавровий лист сорок першого року».",
            "\"Against such a referee even the Special Section must yield,\" I concede, extending my chilled palms toward the Bunsen halo. \"Yet how on earth does genuine Malabar green cardamom survive inside the Ural snowbelt? Down in our canteen, a bay leaf from 1941 counts as reckless Oriental luxury.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Материнська бляшанка з Бхаваніпура, герметично залита бджолиним воском ще перед моїм відплиттям із Бомбея, — м'яко відповідає Радж, обережно знімаючи колбу щипцями з азбестової сітки. — Я відкриваю її лише тоді, коли бачу, що людям навколо стає надто темно в душі. Сьогодні саме такий вечір, друже Петре».",
            "\"My mother's brass spice tin from Bhowanipore, sealed in beeswax the week before my steamer cleared Bombay,\" Raj replies softly, lifting the flask off the wire gauze with crucible tongs. \"I break the wax only on evenings when the faces around me begin turning the color of sleet. Tonight qualified twice over, my dear Petro.\""
          )
        },
        {
          music: "lab",
          text: L(
            "Він розливає густий кремово-бурштиновий напій у дві грановані склянки в потемнілих підсклянниках. Поруч із його ліктем на дубовій стільниці я помічаю пожовклий відбиток *Zeitschrift für Physik* за 1924 рік — славнозвісну чотириcторінкову статтю Сатьєндри Натха Бозе, береги якої помережані витонченою бенгальською в'яззю Раджеша.",
            "He pours the rich, creamy amber brew through a brass strainer into two faceted glasses nested in tarnished holders. Beside his elbow on the scarred oak bench lies a yellowed 1924 *Zeitschrift für Physik* offprint—Satyendra Nath Bose's legendary four-page paper, its margins alive with Rajesh's flowing Bengali script."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Професійний захват", "Scholarly Delight"),
          text: L(
            "Я роблю перший ковток — гаряча хвиля кардамону й імбиру миттєво розганяє кригу по жилах — і киваю на статтю: «Ви слухали самого професора Бозе наживо, Радже? Коли я викладав у Києві, ми з Михайлом Пилиповичем Кравчуком розбирали цей вивід закону Планка як взірець абсолютної математичної сміливості».",
            "I take one sip—liquid fire of cardamom and ginger instantly thawing every capillary—and nod toward the pamphlet. \"You heard Professor Bose lecture in person, Raj? Back in Kyiv, Mykhailo Kravchuk and I used to teach this four-page derivation of Planck's law as a monument of sheer mathematical nerve.\""
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Натхненний спогад", "Inspired Reverie"), emote: "✨" }
          },
          speaker: "rajesh",
          text: L(
            "Очі Раджеша за круглими скельцями спалахують дитячим захватом: «О, Петре! У Президентському коледжі в Калькутті та на його семінарах із Дакки Бозе заходив до аудиторії в простому білому дхоті, з крейдою в кишені й усмішкою людини, яка щойно підслухала жарт самого Творця! Він сідав на край столу й казав нам: \"Панове, класична фізика помиляється, бо поводиться як колоніальний чиновник — хоче причепити ярлик на кожен квант світла!\"»",
            "Behind his round lenses Rajesh's dark eyes catch fire: \"Oh, Petro! At Presidency College in Calcutta and his visiting seminars from Dacca, Professor Bose would stroll into the lecture hall wearing plain white handspun dhoti cotton, chalk in his fingers, smiling like a man who had just overheard the Creator's private joke! He would perch on the desk edge and tell us: 'Gentlemen, classical Maxwell-Boltzmann physics fails because it thinks like a colonial magistrate—insisting on pinning a name-tag onto every quantum of light!'\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Радж тепло, розкотисто сміється, обіймаючи долонями гарячу склянку: «Уявляєш цю крамолу? Фотони принципово нерозрізнювані! У фазовому просторі немає \"фотона першого рангу\" чи \"фотона з пролетарським походженням\". Клянуся Гангом, Петре, ані британські віце-королі в Делі, ані радянські комісари в Москві досі не пробачили фотонам того, що вони відмовляються носити внутрішні паспорти!»",
            "Raj laughs—a rich, unguarded baritone that warms the stone pillars around us: \"Consider the sheer sedition of it! Indistinguishable quanta refuse hierarchy, dossier numbers, or caste! In phase space there is no 'first-class photon' and no 'politically reliable photon.' I swear by the Ganges, Petro, neither British Viceroys in New Delhi nor Soviet commissars in Moscow have ever quite forgiven photons for refusing to carry internal passports!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лукава посмішка", "Sardonic Delight"),
          text: L(
            "Я не стримую сухого сміху, підкручуючи кінчик вуса: «Можу собі уявити резолюцію НКВС: \"Група неідентифікованих бозонів без прописки скупчилася в одному квантовому стані — явна змова!\". До речі... зачекай секунду, Радже. Повторіть те, що ви щойно сказали про підрахунок комірок фазового простору, а не окремих частинок!»",
            "A genuine dry laugh escapes me as I smooth one tip of my mustache. \"I can already picture the NKVD indictment: 'Unregistered bosons caught congregating in an unauthorized ground state—clear counter-revolutionary conspiracy!' Wait one moment, Raj... repeat what you just said about counting phase-space cells rather than labeled trajectories!\""
          )
        },
        {
          stage: {
            left: { char: "rajesh", mood: L("Миттєвий спалах думки", "Sudden Insight"), emote: "💡" },
            right: { char: "lev", mood: L("Заінтригований підхід", "Intrigued Approach"), emote: "📐" }
          },
          speaker: "lev",
          text: L(
            "Із напівтемряви сусіднього ряду колон безшумно виринає професор Лев Бергер із логарифмічною лінійкою в руці, приваблений одночасно запахом кориці й словом «фазовий простір»: «Я чую запах першокласної калькуттської кондитерської і ще кращої статистичної механіки. Про яку аномалію ви шепочетеся, панове?»",
            "Out of the shadowed nave aisle materializes Professor Lev Berger, slide rule poised like a conductor's baton, drawn equally by Ceylon cinnamon and statistical mechanics: \"My nose reports a first-rate Calcutta confectionery, while my ears detect non-classical combinatorics. What anomaly have you two ambushed?\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Гострий азарт фізика", "Focused Theoretical Fire"),
          text: L(
            "Я швидко беру крейду й розгортаю переносну грифельну дошку біля четвертого столу: «Погляньте сюди, Леве Ісааковичу! Весь тиждень ми шукали причину того крихітного вечірнього дрейфу теплової рівноваги в сповільнювачі \"Бімби-1\". Ми апроксимували розсіяні низькоенергетичні фонони в графітово-водній решітці квазікласичним хвостом Максвелла — ніби кожне коливання незалежне!»",
            "Snatching a fresh stick of chalk, I wheel the portable slate beside Bench No. 4: \"Look right here, Lev Isaakovich! All week we have hunted that stubborn two-percent evening drift in Bimba-1's moderator thermal equilibrium. Our approximation treated low-energy lattice phonons across the heavy-water boundary via a semi-classical Maxwellian tail—implicitly overcounting distinct microstates!\""
          )
        },
        {
          stage: {
            left: { char: "rajesh", mood: L("Віртуозна точність", "Virtuoso Precision"), emote: "✏️" },
            right: { char: "lev", mood: L("Тихе захоплення", "Quiet Admiration"), emote: "✨" }
          },
          speaker: "rajesh",
          text: L(
            "Раджеш миттєво підхоплює крейду лівою рукою — він пише однаково легко обома! — і трьома стрімкими, каліграфічними інтегралами виводить поправку Бозе-Ейнштейна для зв'язаних коливань решітки: «Саме так! Коли температура сповільнювача падає вночі біля зовнішньої стіни, фононні моди зливаються в колективну статистику Бозе! Ось де ховалися ваші \"зайві\" два відсотки поглинання!»",
            "Rajesh catches a second piece of chalk in his left hand—he writes effortlessly with either—and sweeps three calligraphic integrals across the slate, substituting Bose-Einstein occupation factors across the coupled lattice modes: \"Precisely so! When night frost cools the outer reflector wall, the low-frequency phonon modes condense toward collective Bose occupancy! There sits your phantom two-percent moderator drift—not an instrument leak at all!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Професор Бергер наближає окуляри на самісінький кінчик носа, перевіряє степеневий ряд на лінійці й тихо присвистує: «Матінко рідна... Київська школа поліномів Кравчука в дуеті з калькуттською школою Бозе щойно зекономила нам два тижні перебирання клапанів! Докторе Чаттерджі, налийте старому скептику два пальці вашого \"колоїдного розчину\", і я негайно внесу поправку в основний розрахунок!»",
            "Professor Berger slides his spectacles down his nose, checks the asymptotic expansion twice on his ivory rule, and gives a low whistle of pure pleasure: \"Merciful heaven... Kyiv Kravchuk polynomials dancing beside Calcutta Bose statistics just saved us two weeks of tearing apart primary valves! Dr. Chatterjee, pour an old skeptic two fingers of your 'colloidal suspension,' and I shall enter your correction into the master table tonight!\""
          )
        },
        {
          music: "tender",
          stage: {
            center: { char: "rajesh", mood: L("Тиха проникливість", "Gentle Perceptiveness"), emote: "🕯️" }
          },
          text: L(
            "Коли щасливий Бергер іде до центральної кафедри зі склянкою пряного чаю та списаним аркушем, у нашому кутку знову западає камерна, тепла тиша. За вітражем виє крижаний вітер, Товариш Шредінгер сонно зітхає уві сні, а Раджеш підливає мені гарячого чаю — і раптом дивиться на мене дуже уважно, без жодного жарту.",
            "Once a delighted Berger retreats toward the central lectern carrying a glass of spiced tea and our corrected sheet, a hushed, intimate stillness settles back over Corner Bench No. 4. Sleet rattles against the leaded panes overhead, Comrade Schrödinger sighs in his sleep, and Rajesh tops up my glass—studying my face with sudden, unhurried gentleness."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Знаєш, Петре, за три тижні в цьому монастирі я помітив одну дивну річ, — тихо каже він, спираючись ліктями об стіл так близько, що я відчуваю теплий аромат сандалу й кардамону від його коміра. — Ти щодня прикриваєш аспірантів від гніву начальства, жартуєш так елегантно, ніби ми в паризькому чи київському салоні, підтримуєш професора Бергера й дівчат... але ніколи не дозволяєш нікому подбати про тебе самого».",
            "\"You know, Petro, in three weeks under these vaults I have noticed one curious conservation law,\" he murmurs, leaning across the oak bench close enough that warm sandalwood and cardamom drift from his collar. \"Every shift you shield the juniors from official thunder, dispense wit as gracefully as if we sat in a Kyiv or Paris salon, steady Professor Berger and the women... yet you never once allow anyone to pour a cup of tea for *you*.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Збентежена пауза", "Caught Off-Guard"),
          text: L(
            "Я мимоволі замовкаю зі склянкою в руці. За роки таборів, допитів і втрат людина так звикає тримати спину прямо, мов сталевий корсет, що простий, нічим не прихований прояв ніжності застає зненацька сильніше за будь-який окрик варти.",
            "My hand pauses halfway to my lips. After years of interrogations, transit cars, and losses one does not speak aloud, a man wears iron posture like a second ribcage; simple, undefended tenderness catches him far less prepared than any sentry's bark."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш м'яко торкається кінчиками пальців мого зап'ястя біля гарячого підсклянника й неголосно проказує співучою бенгальською, одразу перекладаючи для мене: «*Аґунер порогомоні чхоао пране* — \"Торкнися мого життя філософським каменем вогню і зроби його чистим золотом\". Так писав наш Рабіндранат Тагор, Петре. Навіть найміцнішому провіднику іноді потрібне стороннє джерело тепла, інакше опір стає нескінченним».",
            "Rajesh brushes the back of my wrist beside the hot silver holder with quiet warmth and murmurs in melodic Bengali before translating softly: \"*Aguner parashmoni chhoao prane*—'Touch my life with the philosopher's stone of fire, and turn this spirit pure.' So wrote our Rabindranath Tagore, Petro. Even the noblest conductor needs a hearth outside itself from time to time, lest winter turn resistance infinite.\""
          )
        }
      ],
      choicePrompt: () => L(
        "Як відповісти на калькуттське тепло та проникливі слова доктора Раджеша?",
        "How do you respond to Dr. Rajesh's Calcutta warmth and quiet perception?"
      ),
      choices: () => [
        {
          label: L(
            "☀️ Цокнутися з ним гранованими склянками, відповісти рядком Тагора й зізнатися, як сильно цьому зимовому замку бракувало калькуттського літа",
            "☀️ Clink faceted tea glasses with Raj, recite a line of Tagore beside his, and admit how much this winter castle needed a piece of Calcutta summer"
          ),
          tag: L("Раджеш +11💗 | Бімба +5% | Гідність +6", "Rajesh +11💗 | Bimba +5% | Dignity +6"),
          effects: { affection: { rajesh: 11 }, bimba: 5, dignity: 6, noRivalry: true },
          next: "rajesh_ch_1_a"
        },
        {
          label: L(
            "📐 Зануритися з ним удвох до опівночі в симетрію статистики Бозе-Ейнштейна та поліномів Кравчука на двох дошках",
            "📐 Dive deep into Bose-Einstein and Kravchuk polynomial symmetries across two slate boards together until midnight"
          ),
          tag: L("Раджеш +9💗 | Лев +3 | Бімба +8%", "Rajesh +9💗 | Lev +3 | Bimba +8%"),
          effects: { affection: { rajesh: 9, lev: 3 }, bimba: 8, noRivalry: true },
          next: "rajesh_ch_1_b"
        },
        {
          label: L(
            "❄️ Різко обірвати розмову, назвавши його чайний ритуал легковажним порушенням лабораторної дисципліни воєнного часу",
            "❄️ Dismiss his cardamom ritual brusquely as a frivolous distraction from wartime laboratory discipline"
          ),
          tag: L("Раджеш -8💗 | Образа +1 | Бімба +2%", "Rajesh -8💗 | Resentment +1 | Bimba +2%"),
          effects: { affection: { rajesh: -8 }, resentment: { rajesh: 1 }, bimba: 2, noRivalry: true },
          next: "rajesh_ch_1_c"
        }
      ]
    },

    rajesh_ch_1_a: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Відтала щирість", "Unarmored Warmth"),
          text: L(
            "Я піднімаю свою склянку, і тонкий кришталевий дзвін радянського скла звучить під готичним склепінням майже урочисто. «У тридцятому році в Києві я читав \"Ґітанджалі\" у французькому перекладі Андре Жіда, Радже. Здається, там було сказано: \"Віра — це птах, який відчуває світло й починає співати, коли світанок іще темний\"».",
            "I raise my faceted glass until Soviet canteen crystal rings softly against his under the Gothic vault. \"Back in Kyiv in nineteen-thirty I read *Gitanjali* in André Gide's translation, Raj. If memory serves, Tagore wrote: 'Faith is the bird that feels the light and sings when the dawn is still dark.'\""
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Сяюче зворушення", "Luminous Emotion"), emote: "💗" }
          },
          speaker: "rajesh",
          text: L(
            "Раджеш завмирає з напівпіднятою склянкою, а потім його обличчя осяває така глибока, майже благоговійна радість, якої не побачиш на жодних парадах. «Ти пам'ятаєш ці слова напам'ять... посеред цього льодовика. Ох, Петре Болбочан, ти небезпечна для мого спокою людина!»",
            "Rajesh stills with his glass mid-air; then a look of profound, almost reverent joy dawns behind his wire spectacles. \"You carry that line by heart... here in the middle of an ice age. Oh, Petro Bolbochan, you are a perilous man to my peace of mind!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("М'яка київська усмішка", "Gentle Kyiv Smile"),
          text: L(
            "«Справедливість вимагає зізнання, докторе Чаттерджі, — кажу я тихіше, дивлячись у його темні, променисті очі. — Цьому похмурому замку — і мені особисто — відчайдушно бракувало клаптика калькуттського літа. Тож не замикайте свою воскову бляшанку надто далеко».",
            "\"Scientific honesty compels an admission, Dr. Chatterjee,\" I reply more quietly, meeting his dark, luminous gaze. \"This grim castle—and its acting chief theorist in particular—desperately needed a piece of Calcutta summer. Do not hide that beeswax tin too far out of reach.\""
          )
        },
        {
          stage: {
            left: { char: "rajesh", mood: L("Ніжна обіцянка", "Tender Promise"), emote: "☀️" },
            right: { char: "cat", mood: L("Сонне схвалення", "Sleepy Approval"), emote: "🐾" }
          },
          speaker: "rajesh",
          text: L(
            "«Від сьогодні четвертий стіл офіційно оголошується нашим спільним консульством Бенгалії та Києва, — шепоче Радж, затримуючи свою теплу широку долоню на моїй руці на мить довше, ніж вимагає етикет. — Заходь щовечора після обходу варти, Петре. Для тебе пальник горітиме завжди».",
            "\"From tonight onward, Bench Number Four is officially proclaimed the Joint Consulate of Bengal and Kyiv,\" Raj murmurs, letting his broad, warm fingers rest over mine one heartbeat longer than academic protocol requires. \"Come by every night after guard change, Petro. My burner will always have a flame waiting for you.\""
          )
        },
        {
          text: L(
            "Коли я повертаюся до креслярського пульта, крижаний дощ за вітражами все ще періщить у скло, але в грудях розливається забуте відчуття дому, в якому тебе чекають не за посадою й не за допуском.",
            "When I walk back toward the main drafting pulpit, sleet is still drumming against the stained glass overhead—yet inside my ribs lingers the long-forgotten sensation of a hearth where a man is welcomed neither by rank nor by dossier number."
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_1_b: {
      bg: "lab",
      music: "lab",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Азарт відкриття", "Pure Scientific Excitement"),
          text: L(
            "Я допиваю пряний чай одним ковтком і беру свіжу пачку крейди: «Тепло ви мені вже повернули, Радже — а тепер подивіться, що станеться, якщо розкласти вашу функцію розподілу Бозе за ортогональними поліномами мого вчителя Кравчука на скінченній гратці!»",
            "Finishing the spiced chai in one appreciative draught, I reach for a fresh box of chalk: \"You have already restored my circulation, Raj—now watch what happens if we expand your Bose occupancy kernel across my teacher Kravchuk's discrete orthogonal polynomials on a finite lattice!\""
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Захоплений блиск", "Dazzled Focus"), emote: "📐" }
          },
          speaker: "rajesh",
          text: L(
            "Раджеш скидає твідовий піджак на спинку стільця, закачує рукави сорочки й стає поруч зі мною біля другої дошки: «Боже милий... дискретні біноміальні ваги згортають подвійну суму розсіювання в один замкнений вираз! Покажи мені рекурентне співвідношення ще раз, Петре!»",
            "Rajesh drapes his tweed jacket carefully over the stool without waking Schrödinger, rolls up his shirtsleeves, and steps shoulder-to-shoulder beside me at the twin slate: \"Good Lord... discrete binomial weights collapse the entire double scattering sum into one closed determinant! Show me that recurrence relation once more, Petro!\""
          )
        },
        {
          text: L(
            "До самої півночі ми працюємо майже без слів — я веду вивід справа наліво, Радж перевіряє асимптотику зліва направо, і посередині дошки наші формули сходяться з ювелірною точністю годинникового механізму. Іноді наші плечі стикаються, і ми обоє сміємося, одночасно помітивши скорочення знаменника.",
            "Until midnight we work in near-telepathic cadence—my chalk marching left from the boundary conditions while Raj's sweeps right from the partition integral, meeting dead center with watchmaker precision. Twice our shoulders brush at the seam of the panels, and both of us laugh aloud at spotting the same denominator cancellation in the same instant."
          )
        },
        {
          stage: {
            left: { char: "rajesh", mood: L("Щаслива втома", "Radiant Exhaustion"), emote: "✨" },
            right: { char: "lev", mood: L("Горда посмішка", "Proud Nod"), emote: "📋" }
          },
          speaker: "rajesh",
          text: L(
            "О дванадцятій десять Радж ставить жирну крапку крейдою і захоплено струшує білий пил із долонь: «У Калькутті ми б святкували таку симетрію гарячими солодощами расґулла на березі Хуґлі! Добраніч, професоре Петре — працювати з твоїм розумом це справжня музика!»",
            "At ten past midnight Raj plants a triumphant chalk period and dusts off his palms with a luminous grin: \"In Calcutta we would celebrate a symmetry this clean with hot *rasgulla* sweets along the Hooghly riverbank! Good night, Professor Petro—working beside a mind like yours is pure music!\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_1_c: {
      bg: "lab",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Крижана маска", "Armored Detachment"),
          text: L(
            "Я відсуваю недопиту склянку на край столу й сухо випрямляюся: «Поезія й кулінарія на робочому місці — розкіш мирного часу, докторе Чаттерджі. Загасіть пальник і провітріть сектор до приходу нічної зміни охорони. За зайву увагу варти тут платять не лірикою».",
            "Setting the half-finished glass back onto the oak bench, I straighten into stiff formality: \"Poetry and confectionery at an active bench are peacetime luxuries, Dr. Chatterjee. Shut down the burner and air out the bay before night inspection. Extra attention from the guards here is not paid for in lyric verse.\""
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Стримана гідність", "Guarded Dignity"), emote: "🕯️" }
          },
          speaker: "rajesh",
          text: L(
            "Тепла променистість поволі згасає в очах Раджеша, поступаючись бездоганній, але відчуженій університетській ввічливості. Він мовчки перекриває газовий вентиль, і синє полум'я зникає з тихим клацанням.",
            "Slowly the warm radiance recedes behind Rajesh's spectacles, replaced by impeccable, distant academic courtesy. Without argument he turns the brass gas cock until the blue Bunsen flame vanishes with a soft pop."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Звісно, професоре Болбочан. Перепрошую, що порушив регламент вашого сектору, — рівно відповідає він, акуратно загортаючи воскову бляшанку зі спеціями назад у хустинку. — Розрахункову поправку для сповільнювача я залишу на столі професора Бергера вранці».",
            "\"Of course, Professor Bolbochan. Forgive me for intruding upon sector protocol,\" he replies evenly, folding the beeswax spice tin back into its linen cloth. \"I shall leave the cleaned-up phonon correction memo on Professor Berger's desk before morning roll call.\""
          )
        },
        {
          text: L(
            "Навіть Товариш Шредінгер невдоволено ворушить вухом, зістрибує зі столу й зникає за стелажами. Поправка для «Бімби-1» у нас у кишені, але під склепіннями лабораторії раптом стає вдвічі холодніше, ніж було до того.",
            "Even Comrade Schrödinger flicks one disapproving ear, hops down from the bench, and pads off behind the instrument racks. We still pocket the moderator correction for Bimba-1, yet the stone nave feels twice as cold as before."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // CHAPTER 2: WHY A FREE MAN CHOSE A FROZEN MONASTERY (MOSCOW CADRE SCHOOL)
    // =========================================================================
    rajesh_ch_2: {
      chapter: () => L(
        "Д-Р РАДЖЕШ «РАДЖ» • РОЗДІЛ 2: ЧОМУ ВІЛЬНА ЛЮДИНА ОБРАЛА ЗАМЕРЗЛИЙ МОНАСТИР",
        "DR. RAJESH 'RAJ' • CH. 2: WHY A FREE MAN CHOSE A FROZEN MONASTERY"
      ),
      bg: "courtyard",
      music: "noir",
      note: "druzhba_narodov_history",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Спостережлива настороженість", "Watchful Curiosity"),
          text: L(
            "Пізній жовтневий сутінок засипає клуатр монастиря першим сухим снігом, схожим на товчене скло. Ми з Раджешем перетинаємо внутрішнє подвір'я після вечірньої зміни, і його висока постать у бордовому шарфі різко виділяється серед сірих арештантських бушлатів.",
            "Late October dusk dusts the monastery cloister with dry, granular snow like crushed laboratory glass. As Rajesh and I cross the flagged quadrangle after evening shift, his six-foot-three silhouette and burgundy paisley scarf stand out starkly against our grey prisoner-specialist greatcoats."
          )
        },
        {
          stage: {
            left: { char: "valeria", mood: L("Крижана пильність", "Unreadable Scrutiny"), emote: "📋" },
            right: { char: "rajesh", mood: L("Спокійний уклін", "Unruffled Courtesy"), emote: "🎩" }
          },
          text: L(
            "Під аркою комендатури стоїть майор Валерія Воронова в темній приталеній шинелі НКВС, приймаючи сургучевий пакет із московським штампом від фельд'єгеря. Коли ми проходимо повз, її сірі очі затримуються на Раджеші довгим, складним поглядом; Радж ввічливо торкається крисів капелюха, не прискорюючи й не сповільнюючи кроку.",
            "Under the commandant's stone arch stands Major Valeria Voronova in her dark tailored NKVD greatcoat, signing for a wax-sealed Moscow courier pouch. As we pass, her grey eyes linger on Rajesh with a long, enigmatic calculation; Raj touches his hat brim with unhurried grace, neither quickening nor slowing his stride."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Докторе Чаттерджі, — несподівано кидає вона йому в спину негромким, офіційно-рівним голосом. — Іноземний відділ знову цікавився, чи не надто суворий уральський клімат для вашої наукової роботи. Моя відповідь має піти ранковим кур'єром».",
            "\"Dr. Chatterjee,\" she calls quietly after him in a flat, procedural cadence. \"Moscow's Foreign Cadres Desk inquired again whether the Ural climate has proved excessively harsh for your temperament. My reply leaves with the dawn dispatch.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш обертається з бездоганною усмішкою, хоча під її теплом я вперше чую дзвін холодної сталі: «Передайте шановним московським колегам, пані майоре, що уральське повітря на диво чисте від болотяних випарів. Мої легені ще ніколи не дихали так чесно».",
            "Rajesh turns with an immaculate smile, though beneath its warmth I catch the unmistakable ring of forged steel: \"Pray inform our attentive Moscow colleagues, Major, that Ural mountain air is remarkably free of marsh miasma. My lungs have seldom breathed more honestly.\""
          )
        },
        {
          bg: "boiler",
          music: "tango",
          stage: {
            left: { char: "klava", mood: L("Доброзичлива змова", "Protective Warmth"), emote: "🔑" },
            right: { char: "rajesh", mood: L("Тиха задума", "Thoughtful Gravity"), emote: "🕯️" }
          },
          text: L(
            "Валерія ледь помітно киває — майже зі схваленням? — і зникає за дубовими дверима штабу. За хвилину ми спускаємося чавунними гвинтовими сходами до теплої цегляної ніші котельні, де тітка Клава саме підкручує паровий вентиль і гріє мідний чайник на плиті топки.",
            "Valeria inclines her head a fraction of an inch—almost approvingly?—before vanishing behind the oak headquarters door. One minute later we descend the iron spiral steps into the warm brick alcove of the boiler room, where Klava is easing a steam valve and heating a copper kettle over the firebox plate."
          )
        },
        {
          speaker: "klava",
          text: L(
            "Клава окидає нас досвідченим оком старої підпільниці й ставить на ящик два емальовані кухлі з окропом і сушеною малиною: «Знову фельд'єгер із Луб'янки папірці на нашого індійського сокола привіз? Грійтеся тут, хлопці. У мене за чавунними трубами жоден мікрофон не виживає — одразу гуде, як паровоз».",
            "Klava takes one veteran look at our faces and sets two enamel mugs steeped with dried wild raspberries onto an upturned crate: \"Another Lubyanka courier sniffing after our Bengali falcon, eh? Warm your bones right here, boys. Behind my main steam risers no listening bug survives five minutes without howling like a locomotive.\""
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Відкрита серйозність", "Unmasked Candor"), emote: "🔥" }
          },
          speaker: "bolbochan",
          protagMood: L("Пряме запитання", "Direct Inquiry"),
          text: L(
            "Коли Клава відходить до дальнього котла перевірити манометри, я сідаю навпроти Раджеша біля багряного відблиску піддувала й питаю те, про що думав із першого дня: «Радже... я тут за вироком. Бергер — як \"неблагонадійний космополіт\". Але ти — вільний іноземний учений із британсько-індійським паспортом і рекомендацією Бозе. Як ти добровільно опинився за трьома рядами колючого дроту?»",
            "Once Klava steps down the aisle to check the rear pressure gauges, I sit across from Rajesh beside the crimson firebox grate and ask what I have wondered since Day One: \"Raj... I am here under tribunal sentence. Berger is here as a 'cosmopolitan element.' You hold a foreign passport and Satyendra Bose's personal endorsement. Why on earth did a free man volunteer for triple barbed wire?\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Знаменита сонячна усмішка Раджеша повільно тане, відкриваючи обличчя дорослої людини, яка бачила надто багато прапорів зблизька. Він знімає круглі окуляри й довго дивиться на червоний жар крізь скельця: «Бо я вже мав нещастя побачити обидві імперії без гриму, Петре. І вирішив, що чесна в'язниця чистіша за золочену клітку провокатора».",
            "Slowly Rajesh's famous sunny grin fades, revealing the quiet, chiseled gravity of a man who has inspected too many flags at close range. Removing his round spectacles, he watches the ember glow through the lenses: \"Because I had the misfortune of seeing two empires without their stage makeup, Petro. And I judged an honest prison cleaner than a gilded recruiter's cage.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«У тридцять восьмому році я стояв на Коледж-стріт у Калькутті перед воротами нашого університету, — тихо починає він. — Кінна колоніальна поліція розганяла студентський страйк важкими бамбуковими палицями \"латхі\", окутими залізом. Мій сімнадцятирічний учень упав просто мені на руки з розбитою скронею лише за те, що ніс плакат із вимогою індійських підручників і самоврядування».",
            "\"In nineteen thirty-eight I stood on College Street in Calcutta outside Presidency gates,\" he begins softly. \"British colonial mounted police charged a peaceful student strike swinging iron-shod bamboo *lathis*. A seventeen-year-old sophomore collapsed into my arms with a fractured temple—for the crime of carrying a banner asking for self-rule and Indian science laboratories.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Розуміючий кивок", "Somber Recognition"),
          text: L(
            "«І коли наступного року тобі запропонували міжнародну наукову стипендію в Москві — у країні, чиї газети щодня клялися в братерстві з поневоленими народами Сходу...»",
            "\"And when an international academic fellowship invitation arrived the following year from Moscow—from the one capital whose broadcasts swore daily solidarity with every colonized nation of the East...\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Я плив туди окрилений, як юнак із віршів молодого Тагора! — з гіркою самоіронією киває Радж. — Я віз валізу фотопластинок із треками космічних злив у Гімалаях і мріяв працювати у Капиці або Іоффе. На вокзалі в Москві нас зустріли квітами, промовою про \"всесвітню дружбу народів\" і поселили не в академічний гуртожиток, а в закритий іноземний кампус Східного кадрового сектору Комінтерну — спадкоємця КУТВ».",
            "\"I boarded that steamer winged with hope, like a boy out of early Tagore!\" Raj nods with rueful candor. \"I carried a trunk of Himalayan cosmic-ray emulsion plates and dreamed of working beside Kapitsa or Ioffe. At the Moscow terminus they greeted us with carnations and speeches proclaiming 'universal friendship of peoples'—then quartered us not at the Academy of Sciences, but inside a walled Comintern Eastern cadre hostel grown out of the old KUTV system.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Його голос стає нижчим, майже рівним гулу парових труб: «Перший місяць нам іще читали лекції з електродинаміки. На другий місяць професорів фізики замінили ввічливі чоловіки в цивільному з бездоганною оксфордською англійською. Почалися закриті нічні \"спецсемінари\": виготовлення фальшивих британських перепусток, рецептура пластичної вибухівки для залізничних мостів, тайники, шифри...»",
            "His baritone drops nearly level with the thrum of the boiler pipes: \"For four weeks they humored us with electrodynamics seminars. In week five the physicists disappeared, replaced by soft-spoken men in civilian serge speaking impeccable Oxford English. Nocturnal 'special operational tutorials' began behind locked shutters: forging British transit passes, demolition primers for railway culverts, dead-drop ciphers, covert cell discipline...\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Гірка обізнаність", "Cold Clarity"),
          text: L(
            "Я стискаю гарячий емальований кухоль: «А на третій місяць, дозволь вгадати, від кожного \"брата зі Сходу\" зажадали таємних характеристик на сусідів по кімнаті. Щоб перевірити відданість справі визволення».",
            "My fingers tighten around the hot enamel mug. \"And by month three, allow me to guess: every 'brother of the East' was invited into a quiet room and instructed to file secret character denunciations on his own dorm-mates—as proof of anti-imperialist devotion.\""
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Біль пам'яті", "Haunted Memory"), emote: "🕯️" }
          },
          speaker: "rajesh",
          text: L(
            "Раджеш різко підводить очі — я влучив слово в слово. «Його звали Тарік. Блискучий молодий математик із Лахора, який грав на флейті бансурі вечорами. Наприкінці тридцять дев'ятого за чаєм у своїй кімнаті він просто вголос запитав трьох студентів — індуса, перса й араба — як антифашистська держава може ділити Польщу навпіл із Берліном».",
            "Rajesh's eyes snap up to mine—word for word. \"His name was Tariq. A brilliant twenty-four-year-old mathematician from Lahore who played bamboo *bansuri* flute after supper. Late in thirty-nine, over tea in our room, he merely asked three fellow students—an Indian, a Persian, and a Syrian—how an anti-fascist state could carve Poland in half alongside Berlin.\""
          )
        },
        {
          music: "tender",
          speaker: "rajesh",
          text: L(
            "«Хтось із тих трьох доніс до ранку, — голос Раджа не тремтить, але його пальці біліють на колінах. — О третій ночі біля під'їзду загальмувала чорна \"емка\". Таріка забрали босоніж, залишивши його флейту на підвіконні. Наступного полудня куратор викликав мене, поклав чистий аркуш паперу й усміхнувся: \"Докторе Чаттерджі, підпишіть свідчення про британську вербовку вашого сусіда — і отримаєте власну лабораторію в Москві та подвійний пайок\"».",
            "\"One of the three carried the sentence downstairs before dawn,\" Raj continues—voice steady, though his brown knuckles whiten across his knees. \"At three in the morning a black M-1 sedan braked outside our courtyard. They took Tariq in his socks, leaving his bamboo flute on the windowsill. At noon my Comintern handler summoned me, slid a blank sheet across his green baize desk, and smiled: 'Sign a deposition confirming your roommate's British recruitment, Dr. Chatterjee, and receive your own Moscow laboratory flat with first-category rations.'\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха повага", "Hushed Respect"),
          text: L(
            "У котельні чути лише рівне потріскування вугілля за чавунними дверцятами. «І що ви йому відповіли, Радже?»",
            "Only the steady crackle of anthracite behind the iron grate sounds across the alcove. \"And what did you tell him, Raj?\""
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Незламна сталь", "Quiet Unbreakable Steel"), emote: "⚡" }
          },
          speaker: "rajesh",
          text: L(
            "Раджеш надягає окуляри й дивиться мені просто в очі тим самим прямим, кришталево ясним поглядом: «Я поклав їхній підручник із підривної справи поверх чистого аркуша і сказав: \"Я приїхав розщеплювати космічні промені заради людства, громадянине кураторе, а не закладати бомби й не шпигувати за своїми братами. Забирайте вашу квартиру\"».",
            "Rajesh slips his round spectacles back on and meets my gaze with quiet, luminous steel: \"I laid their demolition manual squarely on top of his blank deposition sheet and told him: 'I came to split cosmic rays for humanity, Citizen Instructor—not to plant bombs or spy upon my brothers. Keep your apartment.'\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Того ж вечора мою виїзну візу анулювали. Від підвалів Луб'янки мене врятувало лише те, що професор Бозе та Поль Дірак із Кембриджа надсилали відкриті телеграми до Академії наук, питаючи про мої статті, — спокійно додає він. — Скандалу з відомим індійським фізиком під час війни з Німеччиною Москва не хотіла. Тож мені запропонували компроміс: \"добровільне відрядження\" за півтори тисячі кілометрів на схід, на закритий Об'єкт-404, без права листування через відкриту пошту».",
            "\"By nightfall my exit visa was stamped void. Only open cablegrams from Professor Bose in Calcutta and Paul Dirac in Cambridge inquiring after my cosmic-ray papers kept me out of Lubyanka's cellar,\" he adds calmly. \"Wartime Moscow preferred no diplomatic scandal over a well-known Indian physicist. So they offered an administrative quarantine: 'voluntary technical transfer' fifteen hundred kilometers east to closed Object-404, severed from unmonitored foreign post.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибоке потрясіння", "Deep Kinship"),
          text: L(
            "Тепер ранковий натяк Воронової складається в кришталево чітку картину. «Отже, ці щомісячні кур'єрські пакети з Москви, які отримує Валерія... Іноземний сектор Комінтерну щомісяця перевіряє, чи не зламали тебе морози й самотність. Чи не дозрів доктор Чаттерджі до \"співпраці\"».",
            "Suddenly Major Voronova's archway remark locks into razor focus. \"So those monthly wax-sealed dispatches Valeria signs for at the gate... Moscow's Foreign Cadres Directorate keeps polling her every thirty days to see whether Ural frost and isolation have finally softened Dr. Chatterjee for recruitment.\""
          )
        },
        {
          stage: {
            left: { char: "klava", mood: L("Тихе свідчення", "Quiet Confirmation"), emote: "📋" },
            right: { char: "rajesh", mood: L("Лагідна мужність", "Gentle Courage"), emote: "☀️" }
          },
          speaker: "klava",
          text: L(
            "Клава тихо повертається з глибини котельні, витираючи руки клоччям, і киває: «Ще й як питають, Петре Миколайовичу. Я ж бачу бланки в поштовій кімнаті. До честі нашої залізної пані майора — вже п'ятий місяць поспіль Воронова відписує їм одне речення: \"Спеціаліст Чаттерджі критично незамінний у розрахунках реактора; відволікання на оперативну роботу вважаю шкідництвом проти оборонного проєкту\"».",
            "Stepping quietly back from the rear gauges while wiping her hands on cotton waste, Klava nods grimly: \"Every single month on the fifteenth, Petro Mykolayovych—I see the registry slips in the mail room. Though give our iron Major her due: five months running Voronova has sent Moscow the exact same one-line brush-off: 'Specialist Chatterjee is irreplaceable on primary reactor calculations; operational diversion would constitute sabotage of defense quotas.'\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "На губах Раджеша знову з'являється тепла, тиха усмішка, але тепер я знаю, чого вона коштує щодня. «Бачиш, Петре? Вони думали, що заслали мене в крижане пекло. А я знайшов тут людей, перед якими мені не треба ховати очі. Єдине, чого я боюся — що одного дня Москва замінить запити наказом про етапування назад до їхньої школи».",
            "That warm, quiet smile returns to Rajesh's lips—though now I know the exact daily price behind its light. \"You see, Petro? Moscow imagined they were banishing me to frozen purgatory. Instead I found souls here before whom a man never needs to lower his eyes. My sole fear is the morning Moscow replaces polite inquiries with a transfer warrant back to their school.\""
          )
        }
      ],
      choicePrompt: () => L(
        "Як відповісти на відверту сповідь Раджеша про московську пастку?",
        "How do you answer Rajesh's candid confession about Moscow's Comintern trap?"
      ),
      choices: () => [
        {
          label: L(
            "🤝 Міцно стиснути руку Раджа: «Ти скинув кайдани однієї імперії і відмовився кувати кайдани іншої. Що б не питала Москва, у цьому монастирі ми прикриємо твою спину»",
            "🤝 Clasp Raj's hand firmly: 'You traded one empire's chains and refused to forge another's. Whatever Moscow asks Valeria, we guard your back in this monastery.'"
          ),
          tag: L("Раджеш +12💗 | Підозра -3% | Гідність +9 | Свобода +7", "Rajesh +12💗 | Suspicion -3% | Dignity +9 | Moral +7"),
          effects: { affection: { rajesh: 12 }, suspicion: -3, dignity: 9, moral: 7, noRivalry: true },
          next: "rajesh_ch_2_a"
        },
        {
          label: L(
            "🔑 Домовитися з Клавою про тихе перехоплення будь-яких комінтернівських запитів щодо справи Раджа ще до виходу кур'єра із Зарічного-404",
            "🔑 Coordinate quietly with Klava to intercept any outgoing Comintern courier queries on Raj's file before they leave Zarechny-404"
          ),
          tag: L("Раджеш +10💗 | Клава +3 | Підозра -5% | Свобода +6", "Rajesh +10💗 | Klava +3 | Suspicion -5% | Moral +6"),
          effects: { affection: { rajesh: 10, klava: 3 }, suspicion: -5, moral: 6, noRivalry: true },
          next: "rajesh_ch_2_b"
        },
        {
          label: L(
            "❄️ Цинічно зауважити, що його ідеалізм був наївним і варто було підіграти московським кураторам заради теплої квартири",
            "❄️ Tell him cynically that his idealism was naive and he should have just humored Moscow's handlers for a cushioned flat"
          ),
          tag: L("Раджеш -9💗 | Образа +1 | Свобода -7", "Rajesh -9💗 | Resentment +1 | Moral -7"),
          effects: { affection: { rajesh: -9 }, resentment: { rajesh: 1 }, moral: -7, noRivalry: true },
          next: "rajesh_ch_2_c"
        }
      ]
    },

    rajesh_ch_2_a: {
      bg: "boiler",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Непохитне братерство", "Unshakable Solidarity"),
          text: L(
            "Я подаюся вперед і міцно стискаю його довгу, сильну долоню. «Послухай мене уважно, Радже. Людина, яка витримала кийки однієї імперії й не підписала фальшивий донос для іншої — вільніша за всіх наркомів разом узятих. Поки я головний теоретик \"Бімби-1\", твоє ім'я стоятиме на титульному аркуші кожного критичного вузла».",
            "Leaning across the crate, I clasp his long, warm hand in a firm grip. \"Listen to me carefully, Raj. A man who faced down one empire's batons and refused to sign another empire's false denunciation walks freer than every commissar in the Kremlin. So long as I sit as chief theorist on Bimba-1, your signature goes onto the cover sheet of every indispensable core calculation.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Хай тільки спробують висмикнути тебе з Зарічного — я офіційно зупиню пусковий графік реактора і покладу акт на стіл самої Воронової. Побачимо, хто з московських вербувальників наважиться сперечатися з ядерним графіком Державного комітету оборони».",
            "\"Let any Comintern recruiter try prying you out of Zarechny—I will halt the criticality schedule on paper the same hour and lay the stoppage protocol directly across Voronova's desk. We shall see which foreign-cadre bureaucrat dares pick a quarrel with a State Defense Committee reactor deadline.\""
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Глибока розчуленість", "Deeply Moved"), emote: "💗" }
          },
          speaker: "rajesh",
          text: L(
            "Раджеш стискає мою руку обома долонями — по-індійськи щиро й гаряче — і на мить заплющує очі, ніби скидаючи чотирирічний тягар самотньої оборони. «Ти навіть не уявляєш, що щойно зробив для мене, Петре. У Москві кожен шепотів мені: \"Не будь диваком, усі підписують\". Я вже починав думати, що честь залишилася тільки в книжках Тагора».",
            "Rajesh encloses my hand between both of his palms—with earnest, unguarded Bengali warmth—and closes his eyes for one breath as though setting down four years of solitary watch. \"You cannot imagine what those words lift from my chest, Petro. In Moscow every voice whispered, 'Stop playing the saint, everyone signs.' Some nights I nearly wondered whether honor survived anywhere outside Tagore's poems.\""
          )
        },
        {
          stage: {
            left: { char: "klava", mood: L("Материнська гордість", "Warm Approval"), emote: "☕" },
            right: { char: "rajesh", mood: L("Сонячне тепло", "Restored Radiance"), emote: "☀️" }
          },
          speaker: "rajesh",
          text: L(
            "«*Екля чоло ре* — \"Якщо ніхто не озивається на твій поклик, іди сам\", співають у нас у Бенгалії, — тихо каже він, не відпускаючи моїх пальців біля теплого вогню топки. — Але яке ж це щастя, друже мій, нарешті не йти самому».",
            "\"*Ekla cholo re*—'If no one answers your call, then walk alone,' goes our famous Bengali anthem,\" he murmurs, his thumb brushing mine beside the crimson glow of the grate. \"Yet heaven knows what a grace it is, my dear friend, no longer having to walk alone.\""
          )
        },
        {
          text: L(
            "Коли ми піднімаємося зі сходів котельні назад у засніжений двір, Раджеш знову сміється легко й високо, загортаючи свій бордовий шарф від вітру — але тепер між нами стоїть мовчазна клятва, міцніша за монастирські мури.",
            "When we climb the iron stairs back into the snow-swept cloister, Rajesh is smiling high and bright once more as he wraps his paisley scarf against the wind—yet between us now stands an unspoken pact sturdier than three-foot monastery stone."
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_2_b: {
      bg: "boiler",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Стратег підпілля", "Conspiratorial Precision"),
          text: L(
            "Я повертаюся до Клави й тихо питаю: «Тітко Клаво, ранкова фельд'єгерська сумка перед відправкою на свердловський поїзд пів години лежить у вашій диспетчерській біля сушарки, чи не так?»",
            "Turning toward Klava by the steam manifold, I lower my voice: \"Auntie Klava—before the morning courier sleigh leaves for the Sverdlovsk rail spur, doesn't the outgoing registry pouch sit thirty minutes beside your drying rack?\""
          )
        },
        {
          stage: {
            left: { char: "klava", mood: L("Хитрий прищур", "Shrewd Wink"), emote: "🔑" },
            right: { char: "rajesh", mood: L("Вдячний подив", "Grateful Surprise"), emote: "✨" }
          },
          speaker: "klava",
          text: L(
            "Клава хитро примружується й ховає руки в кишені фартуха: «Аякже, Петре Миколайовичу. І пара над чайником у мене там така густа, що будь-який конверт Іноземного відділу сам собою розклеюється — знатимемо кожне слово, яке Москва задумає за місяць наперед, і вчасно підкладемо вашу доповідну про незамінність доктора!»",
            "Klava narrows one shrewd eye and tucks her thumbs into her apron belt: \"Thirty-five minutes to the tick, Petro Mykolayovych. And wouldn't you know it, the steam kettle in that vestibule runs so thick that Foreign Directorate envelopes practically unseal themselves—giving us a full month's warning to slip your reactor-indispensability memo straight on top!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш дивиться то на Клаву, то на мене, і його обличчя розквітає щирим захопленням: «Клянуся Калькуттою, ви двоє переграли б увесь штаб віце-короля Індії за одним чаюванням! Дякую вам, пані Клаво, і тобі, Петре — така контррозвідка мені до душі, бо вона рятує людей, а не губить їх».",
            "Looking from Klava to me, Rajesh breaks into a marveling, boyish grin: \"By the bells of Calcutta, the pair of you could outmaneuver the Viceroy's entire intelligence bureau over a single pot of raspberry tea! Thank you, Madame Klava—and thank you, Petro. That is the one branch of counter-espionage my conscience gladly endorses: the kind that shields human beings rather than hunting them.\""
          )
        },
        {
          text: L(
            "Ми втрьох цокаємося емальованими кухлями під рівний гул парових котлів. У московських картотеках доктор Чаттерджі значиться ізольованим іноземцем — вони навіть не здогадуються, яку фортецю друзів він уже здобув на Уралі.",
            "All three of us clink enamel mugs beneath the protective bass hum of the boilers. On Moscow's index cards Dr. Chatterjee is listed as an isolated foreigner; the archivists have no inkling what a fortress of allies he has already assembled in the Urals."
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_2_c: {
      bg: "boiler",
      music: "valse_noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Гіркий цинізм", "Bleak Cynicism"),
          text: L(
            "Я криво всміхаюся, дивлячись у темну воду в кухлі: «Красивий жест, докторе Чаттерджі, але безнадійно наївний. Вашому другові Таріку ваша гордість уже не допомогла, а ви проміняли теплу московську квартиру й ситий пайок на колючий дріт. Треба було кивати кураторам і мовчки робити свою фізику».",
            "Staring down into my dark raspberry tea, I give a bleak, crooked shrug: \"A theatrical gesture, Dr. Chatterjee, if hopelessly naive. Refusing the paper didn't bring your friend Tariq back, and it traded a heated Moscow flat for Ural barbed wire. A practical man would have humored his handlers and kept his head down over his physics.\""
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Сумне розчарування", "Quiet Sorrow"), emote: "💧" }
          },
          speaker: "rajesh",
          text: L(
            "Раджеш довго мовчить, повільно обережно ставлячи недопитий кухоль на дерев'яний ящик. У його темних очах немає гніву — лише глибокий, майже лікарський жаль, від якого стає куди незручніше, ніж від образи.",
            "For a long moment Rajesh says nothing at all, setting his half-finished enamel mug gently onto the crate. Behind his lenses burns zero anger—only a quiet, almost physician-like sorrow infinitely harder to bear than outrage."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Фізику неможливо робити чистими руками, якщо ти щойно підписав ними вирок невинній людині, професоре Болбочан, — тихо й рівно промовляє він, підводячись на весь свій високий зріст. — Шкода. Мені здавалося, учень професора Кравчука знає різницю між виживанням і капітуляцією душі».",
            "\"One cannot write clean equations with a hand that just countersigned an innocent friend's destruction, Professor Bolbochan,\" he replies quietly, rising to his full six-foot-three height. \"A pity. I had believed a pupil of Professor Kravchuk knew the boundary between survival and the surrender of one's soul.\""
          )
        },
        {
          text: L(
            "Він чемно дякує мовчазній Клаві за чай і самотньо піднімається чавунними сходами нагору, залишаючи мене біля гарячої топки з гірким присмаком попелу на язиці.",
            "Offering silent Klava a courteous bow of thanks for the tea, he climbs the iron spiral stairs alone, leaving me beside a roaring firebox with nothing but cold ash on my tongue."
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // CHAPTER 3: TWO LANDS STARVED BY EMPIRES — BENGAL 1943 MEETS POLTAVA 1933
    // =========================================================================
    rajesh_ch_3: {
      chapter: () => L(
        "Д-Р РАДЖЕШ «РАДЖ» • РОЗДІЛ 3: ДВІ ЗЕМЛІ, ЗАМОРЕНІ ІМПЕРІЯМИ — БЕНГАЛІЯ 1943 І ПОЛТАВА 1933",
        "DR. RAJESH 'RAJ' • CH. 3: TWO LANDS STARVED BY EMPIRES — BENGAL 1943 MEETS POLTAVA 1933"
      ),
      bg: "boiler",
      item: "frontline_radio",
      music: "noir",
      note: ["holodomor_kyiv", "bengal_holodomor_empires"],
      clearStage: true,
      lines: () => [
        {
          item: "frontline_radio",
          protagMood: L("Нічна сторожкість", "Midnight Vigilance"),
          text: L(
            "Пізня листопадова ніч за другим паровим котлом, далеко за північ. Усі прожектори на вежах монастиря тонуть у сніговій хуртовині, а тут, у вузькому цегляному простінку за вугільним бункером, світиться лише тепла бурштинова шкала трофейного лампового короткохвильовика.",
            "Deep into a late-November midnight behind Boiler No. 2. Outside, tower searchlights drown in driving snow; back here inside the narrow brick recess behind the coal bunker, the sole illumination is the warm amber tuning dial of Klava's hidden vacuum-tube shortwave receiver."
          )
        },
        {
          stage: {
            left: { char: "klava", mood: L("Тривожна турбота", "Grave Tenderness"), emote: "📻" },
            right: { char: "rajesh", mood: L("Напружене очікування", "Breathless Waiting"), emote: "🕯️" }
          },
          speaker: "klava",
          text: L(
            "Клава обережно крутить верньєр, прослизаючи повз виття свердловських глушилок, доки крізь тріск грозових розрядів не прорізається стриманий голос диктора Заморської служби Бі-Бі-Сі з Лондона та Делі. Вона мовчки торкається плеча Раджеша: «Я постою біля верхніх дверей, хлопці. Маєте п'ятнадцять хвилин чистої хвилі».",
            "Klava eases the vernier knob past the snarl of Sverdlovsk jammers until, through a surf of ionospheric static, emerges the clipped voice of a BBC Overseas Service announcer relaying dispatches from London and New Delhi. Laying one quiet maternal hand on Rajesh's shoulder, she whispers: \"I'll keep watch by the upper iron door, boys. You have fifteen clear minutes.\""
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Затамований подих", "Leaning Close"), emote: "📻" }
          },
          text: L(
            "Коли кроки Клави стихають за трубами, Раджеш нахиляється майже впритул до тканини динаміка. Чотири місяці він не отримував жодного рядка з дому навіть через нейтральний дипломатичний мішок — і я бачу, з якою відчайдушною надією він ловить кожне слово про Індію.",
            "As Klava's footsteps fade down the pipe gallery, Rajesh bends close to the speaker cloth, long fingers braced on his knees. Four months have passed without a single line from home even through neutral diplomatic channels, and fierce, starving hope shines behind his spectacles as the bulletin turns to India."
          )
        },
        {
          text: L(
            "І раптом крізь радіотріск лунають слова, від яких повітря в теплій котельні миттєво крижаніє: *«...Парламентський запит щодо катастрофічного голоду в провінції Бенгалія. Кореспонденти з Калькутти повідомляють, що вздовж Чоурінгі-роуд і біля університетських кварталів щоранку підбирають сотні померлих селян із округів Міднапур, Бурдван і Дакка...»*",
            "Then out of the glowing speaker crackle words that freeze the warm boiler air solid: *'...Parliamentary questions tonight concerning the catastrophic famine sweeping Bengal Presidency. Calcutta correspondents report hundreds of exhausted rural families collapsing daily along Chowringhee Road and College Street after trekking in from Midnapore, Burdwan, and Dacca districts...'*"
          )
        },
        {
          music: "lullaby",
          stage: {
            center: { char: "rajesh", mood: L("Скам'янілий шок", "Shattered Stillness"), emote: "💧" }
          },
          text: L(
            "Диктор читає далі сухими, виваженими цифрами: реквізиція десятків тисяч річкових човнів у дельті Гангу за військовою політикою «позбавлення транспорту», спекулятивний стрибок цін на рис у шість разів, відмова воєнного кабінету в Лондоні перенаправити зернові транспорти з Австралії, смертність, що вже вимірюється мільйонами...",
            "The announcer reads on in measured, clinical cadence: military 'boat-denial' requisitions stripping tens of thousands of rice craft from the Ganges-Brahmaputra delta, wartime grain hoarding driving rice sixfold beyond village wages, Whitehall's refusal to divert Australian wheat freighters past Ceylon, mortality estimates already climbing past two million souls..."
          )
        },
        {
          text: L(
            "Уперше за всю цю зиму промениста, непереможна усмішка Раджеша Чаттерджі зникає без сліду — так, ніби в будинку одночасно вибили всі вікна й загасили всі свічки. Його високі плечі осідають; тремтячими пальцями він знімає круглі окуляри, бо скельця миттєво застеляє сльозами.",
            "For the first time all winter, Rajesh Chatterjee's radiant, invincible smile vanishes without a trace—as if every lamp inside a great house had been blown out in a single gust. His tall shoulders fold inward on the wooden crate; with trembling fingers he pulls off his round wire spectacles as tears blur the glass."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Бурдван... — ледь чутно, пересохлими губами шепоче Радж, дивлячись у бурштинове вічко радіоли. — Він назвав округ Бурдван, Петре. Там, у селі над річкою Дамодар, живе моя овдовіла тітка Пішіма і двоє моїх маленьких двоюрідних братів — Рохіт і восьмирічний Аніл».",
            "\"Burdwan...\" Raj whispers through parched lips, staring unblinking into the amber tuning eye. \"He named Burdwan district, Petro. In a river village above the Damodar lives my widowed aunt *Pishima* with my two little cousins—Rohit and eight-year-old Anil.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Він притискає долоню до чола, намагаючись стримати тремтіння підборіддя: «Пішіма замінила мені матір після епідемії тридцять другого року. Вона віднесла до лихваря свої останні золоті весільні браслети, щоб оплатити мій диплом у Президентському коледжі й квиток на пароплав до Європи. І вже чотири місяці від неї немає жодної листівки...»",
            "He presses one palm hard against his brow, fighting to steady his jaw: \"Pishima raised me after the fever of thirty-two. She carried her last gold wedding bangles to the moneylender so I could sit my honours exams at Presidency College and buy steamer passage to Europe. Four months without a single postcard from her hand...\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тихий, знайомий біль", "Hushed Recognition"),
          text: L(
            "Я не вимовляю жодної з тих фальшивих втішливих фраз, якими щасливі люди зазвичай відгороджуються від чужого горя. Я просто мовчки кладу руку на його здригаюче плече — бо кожне слово, яке щойно пролунало з динаміка, відлунює в мені моторошно знайомим дзвоном.",
            "I offer none of the hollow phrases with which fortunate men usually curtain themselves off from unbearable grief. Silently I lay one steady palm upon his shuddering tweed shoulder—because every single detail drifting from that speaker rings inside my own ribs like a funeral bell heard ten years before."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Голос Раджеша зривається на хрипкий, невірячий шепіт: «Ти не бачив Бенгалії, Петре... Це ж не пустеля! Це смарагдова дельта, де тричі на рік збирають урожай рису — *аус*, *аман* і *боро*! Там мул такий родючий, що кинь зернину — і виросте колос! Як можна заморити голодом мільйони людей посеред повних імперських складів і назвати це в газетах \"труднощами постачання\"?!»",
            "Rajesh's baritone cracks into a hoarse, incredulous whisper: \"You have never seen Bengal, Petro... it is no desert! It is an emerald delta blessed with three rice harvests a year—*aus*, *aman*, and *boro*! Drop seed into that dark river silt and green shoots spring overnight! How on God's earth do millions starve beside locked wartime granaries while Westminster bulletins call it 'distribution friction and malaria'?!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Пам'ять 1933-го", "Memory of Spring 1933"),
          text: L(
            "Повільно, не кажучи ні слова, я розстібаю верхній ґудзик вовняного жилета під лабораторним халатом і дістаю з внутрішньої кишені біля серця крихітний, пожовклий від часу квадратик домотканого вибіленого полотна, перев'язаний вицвілою синьою ниткою.",
            "Without speaking, I unbutton the breast pocket of my wool waistcoat beneath my lab coat and draw out a tiny, time-yellowed square of homespun bleached linen tied with faded blue thread—something no prison search ever spotted inside my collar lining."
          )
        },
        {
          music: "hymn",
          text: L(
            "Я кладу полотняний згорток на перевернутий ящик поруч із теплою бурштиновою шкалою радіоприймача й обережно розгортаю краєчки тканини. На білому льоні лежать три сухі, темно-золоті зернини вусатої озимої пшениці.",
            "Setting the small bundle beside the amber glow of the shortwave dial, I unfold the four corners of linen with careful fingers. Resting on the white weave lie three dried, dark-gold grains of bearded winter wheat."
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Німе потрясіння", "Hushed Awe"), emote: "🌾" }
          },
          speaker: "rajesh",
          text: L(
            "Раджеш затримує подих, переводячи мокрі темні очі з радіошкали на три пшеничні зернини: «Що це, Петре?..»",
            "Rajesh's breath catches in his throat as his wet dark eyes shift from the radio dial down to the three wheat kernels: \"Petro... what are these?\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Спокійна скорбота", "Sacred Quiet"),
          text: L(
            "«Весна тисяча дев'ятсот тридцять третього року, Радже. Хутір моєї матері під Лубнами на Полтавщині — і київський Поділ біля вокзалу, — кажу я дуже тихо, майже пошепки. — Найглибший чорнозем у Європі, яким можна мазати хліб замість масла. Урожай тридцять другого року зібрали до останнього снопа й вивезли під озброєною охороною на експортні елеватори».",
            "\"Spring of nineteen thirty-three, Raj. My mother's homestead near Lubny in Poltava province—and the station pavements of Kyiv's Podil,\" I answer in a low, steady murmur. \"The deepest black chernozem in Europe, soil rich enough to spread like butter. Armed brigades swept the thirty-two harvest down to the earthen floor and sealed it inside state export elevators.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Села оточили загороджувальними загонами, як ви казали про реквізовані човни на Гангу, — продовжую я, дивлячись на три зернини у світлі лампи. — Селянам без паспортів заборонили купувати залізничні квитки. Ті, хто все ж доповзав до Києва, мовчки падали просто на весняних тротуарах біля університету, поки в газетах писали про \"тимчасові перебої\" та \"тифозну слабкість\". Ці три зернини моя мати витягла зі щілини порога, перш ніж я встиг вивезти її до себе».",
            "\"Internal cordons ringed the villages, just as your river boats were stripped from the delta,\" I continue softly, eyes on the three golden grains. \"Peasants without internal passports were barred from railway tickets. Those who walked on swollen feet all the way into Kyiv collapsed silently along university sidewalks before hurried morning carts, while censored papers recorded 'seasonal protein weakness.' My mother pried these three kernels from a crack in her threshold the night I smuggled her out.\""
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Глибоке братнє впізнання", "Transcendent Kinship"), emote: "🕯️" }
          },
          speaker: "rajesh",
          text: L(
            "У тісній цегляній ніші за котлом стає так тихо, що чути лише далеке потріскування ефіру з Лондона й наше дихання. Раджеш повільно простягає руку, не торкаючись зернин — лише схиляє голову й складає долоні в глибокому бенгальському поклоні «пронам» перед маленьким клаптиком полтавського полотна.",
            "Inside the narrow brick bay behind the boiler it grows so still we hear only distant London carrier static and our own breathing. Slowly Rajesh reaches out without disturbing the kernels—then brings both palms together before his brow in a deep, reverent Bengali *pranam* over that scrap of Poltava linen."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Полтава тридцять третього і Бурдван сорок третього... — шепоче він голосом, сповненим сліз і незбагненної ясності. — Різні прапори, різні мови, різні океани... а почерк імперій один і той самий. Рахувати тонни в портових відомостях і називати живих людей статистичною похибкою».",
            "\"Poltava in thirty-three and Burdwan in forty-three...\" he whispers, tears glinting openly along his cheekbones now, yet his voice ringing with piercing clarity. \"Different flags, different languages, different oceans—yet the handwriting of empire is identical. Tallying tonnage in capital ledgers while writing off grain-growers as rounding error.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Непорушна близькість", "Soul-Deep Kinship"),
          text: L(
            "«Ось чому я ніколи не питав тебе, чому ти бережеш кожну крихту хліба за обідом, Радже, — тихо відповідаю я. — І ось чому ти тут не чужинець. Між Дніпром і Гангом сьогодні немає жодного кілометра відстані».",
            "\"That is why I never once smiled when you gathered every stray bread crumb onto your saucer at supper, Raj,\" I tell him gently. \"And that is why you will never be a stranger to me in this land. Between the Dnipro and the Ganges tonight lies zero distance at all.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш підводить на мене темні очі — без захисної маски, без світської легкості, оголені до самої душі. «Весь цей місяць я носив свою усмішку як ліхтар, Петре, бо боявся: якщо загашу її хоч на хвилину — темрява роздавить мене в цій самотності. Я не знав, що поруч сидить людина, яка носить у кишені біля серця ту саму землю й той самий біль».",
            "Rajesh lifts his dark eyes to mine—stripped of every social shield, naked to the core of his spirit. \"All autumn I carried my smile like a paper lantern against the wind, Petro, terrified that if I let it gutter for sixty seconds the loneliness here would crush me flat. Never dreaming the man at the next chalkboard carried the exact same soil and sorrow over his heart.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Він ледь чутно проказує стародавнім молитовним наспівом вірш Тагора: «*Дібашо джоріє ело андхакаре...* — \"Коли день згортається в темряву і птахи повертаються до гнізд, нехай пам'ять про тих, чий світильник згас до світанку, стане нашим незгасним вогнем\"».",
            "Softly, almost in a liturgical cadence, he murmurs a quiet Tagore prayer: \"*Dibaso joriye elo andhakare...*—'When daylight folds into shadow and tired wings return to their eaves, let remembrance of every lamp extinguished before dawn become the flame we refuse to let die.'\""
          )
        },
        {
          text: L(
            "Радіохвиля з Делі повільно тоне в нічному сніговому шипінні іоносфери. Бурштинова лампа приймача освітлює три сухі полтавські зернини між нами і тремтячі довгі пальці Раджеша на краю дерев'яного ящика.",
            "Slowly the Delhi shortwave carrier dissolves back into snow-muffled ionospheric hiss. Between us the amber dial illuminates three dried Poltava wheat grains on white linen—and Rajesh's long, trembling fingers resting raw upon the crate edge."
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Тиха потреба в опорі", "Vulnerable Trust"), emote: "💗" }
          },
          text: L(
            "За залізними дверима нагорі скоро пройде зміна караулу, але ці кілька хвилин тиші біля теплого котла належать тільки нам двом — і тим, кого імперії хотіли стерти без імені.",
            "Up by the upper iron door the midnight guard relief will march past within minutes, yet this fragile sanctuary behind the warm brickwork belongs solely to the two of us—and to all those whom empires sought to erase unnamed."
          )
        }
      ],
      choicePrompt: () => L(
        "Що зробити в цю тиху, священну хвилину біля згасаючої радіошкали?",
        "What do you do in this hushed moment beside the amber shortwave dial?"
      ),
      choices: () => [
        {
          label: L(
            "🕯️ Сісти пліч-о-пліч у бурштиновому світлі радіоли, міцно й бережно взяти тремтячу руку Раджа у свої долоні та розділити з ним мовчазну варту пам'яті за Бурдваном і Полтавою",
            "🕯️ Sit shoulder-to-shoulder in the amber radio glow, hold Raj's trembling hand steady in both of yours, and keep quiet vigil with him for Burdwan and Poltava alike"
          ),
          tag: L("Раджеш +13💗 | Гідність +10 | Свобода +6", "Rajesh +13💗 | Dignity +10 | Moral +6"),
          effects: { affection: { rajesh: 13 }, dignity: 10, moral: 6, noRivalry: true },
          next: "rajesh_ch_3_a"
        },
        {
          label: L(
            "✉️ Залучити таємний канал Клави через Червоний Хрест і Тегеран, щоб негайно передати запит про розшук та грошовий переказ для родини Раджа в Бурдвані (-6 крб)",
            "✉️ Enlist Klava's neutral-diplomatic Red Cross mail channel via Tehran to get an urgent inquiry and remittance slip out to Raj's family in Bengal (-6 rubles)"
          ),
          tag: L("Раджеш +11💗 | Клава +3 | -6 крб | Гідність +9", "Rajesh +11💗 | Klava +3 | -6 Rubles | Dignity +9"),
          effects: { affection: { rajesh: 11, klava: 3 }, rubles: -6, dignity: 9, noRivalry: true },
          next: "rajesh_ch_3_b"
        },
        {
          label: L(
            "❄️ Різко вимкнути приймач і холодно сказати, що сльози над новинами, яких ми не змінимо, лише зашкодять завтрашній зміні",
            "❄️ Switch off the shortwave abruptly and tell him dwelling on news we cannot change only hurts tomorrow's shift"
          ),
          tag: L("Раджеш -10💗 | Образа +1 | Гідність -5", "Rajesh -10💗 | Resentment +1 | Dignity -5"),
          effects: { affection: { rajesh: -10 }, resentment: { rajesh: 1 }, dignity: -5, noRivalry: true },
          next: "rajesh_ch_3_c"
        }
      ]
    },

    rajesh_ch_3_a: {
      bg: "boiler",
      music: "hymn",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Бережна ніжність", "Unspoken Tenderness"),
          text: L(
            "Я пересідаю на його ящик так близько, що наші плечі змикаються, і обережно, обома своїми долонями накриваю його холодну тремтячу руку. «Не ховай очей зі мною, Радже. Сьогодні вночі тобі не потрібно світити ні для кого — сьогодні я потримаю ліхтар за нас обох».",
            "Moving onto his crate until our shoulders rest solidly together, I gather his cold, trembling fingers securely inside both of my palms. \"Never hide your face with me, Raj. Tonight you need not play the lantern for a single soul—tonight I will keep the flame for both of us.\""
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Тиха довіра серця", "Unarmored Closeness"), emote: "💗" }
          },
          speaker: "rajesh",
          text: L(
            "Раджеш судорожно видихає і поволі схиляє чоло мені на плече — високий, сильний чоловік, який уперше за чотири роки вигнання дозволив собі спертися на іншу людину всією вагою свого болю. Його пальці міцно переплітаються з моїми.",
            "A long, ragged breath leaves Rajesh's chest, and slowly he rests his forehead against my shoulder—a six-foot-three pillar of everyone else's courage permitting himself, for the first hour in four exiled years, to lean his full grief against another man. His fingers interlock tightly with mine."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Тітку звати Суніта Деві, — шепоче він у сукно мого піджака. — Вона завжди пекла рисові коржики з пальмовим цукром на свято осені й сварила мене, коли я читав Дірака при гасовій лампі до світанку. Назви мені ім'я своєї матері, Петре. Нехай їхні імена прозвучать тут разом».",
            "\"My aunt's name is Sunita Devi,\" he whispers against the wool of my lapel. \"Every autumn festival she fried sweet palm-sugar rice cakes and scolded me for reading Dirac by kerosene lamp until dawn. Tell me your mother's name, Petro. Let both names stand together under this roof tonight.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха молитва пам'яті", "Sacred Remembrance"),
          text: L(
            "«Олена Степанівна, — тихо відповідаю я, стискаючи його долоню біля трьох золотих зернин у бурштиновому світлі шкали. — За Олену Степанівну з-під Лубен. І за Суніту Деві, Рохіта й маленького Аніла над річкою Дамодар, щоб Бог зберіг їх живими до нашої зустрічі».",
            "\"Olena Stepanivna,\" I murmur softly, holding his warm hand beside the three golden wheat grains in the amber dial-glow. \"In memory of Olena Stepanivna from Lubny. And for Sunita Devi, Rohit, and little Anil above the Damodar River—may heaven bring them safely through until the day we walk their threshold.\""
          )
        },
        {
          text: L(
            "Коли Клава тихо кашляє біля сходів, попереджаючи про обхід, Раджеш випрямляється, витирає очі й цілує кісточки моїх пальців із простою, королівською гідністю людини, чиє серце щойно врятували від криги.",
            "When Klava coughs gently from the stair landing to signal guard rounds, Rajesh straightens, dries his eyes, and presses my knuckles briefly to his brow with the quiet, royal grace of a man whose heart has just been pulled back from winter's edge."
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_3_b: {
      bg: "boiler",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Рішуча дія", "Decisive Resolve"),
          text: L(
            "Я бережно загортаю три зернини назад у полотно, кладу руку на плече Раджа й тихо кличу Клаву від верхніх дверей: «Тітко Клаво! Ваш племінник-залізничник досі возить поштові мішки Міжнародного Червоного Хреста на іранський транзит через Баку й Тегеран?»",
            "Folding the three wheat grains reverently back into their linen square, I grip Raj's shoulder and call softly up the pipe aisle to Klava: \"Auntie Klava! Does your railwayman nephew still ride the Baku-Tehran transit cars carrying neutral Red Cross family-tracing pouches?\""
          )
        },
        {
          stage: {
            left: { char: "klava", mood: L("Бойова готовність", "Immediate Resolve"), emote: "✉️" },
            right: { char: "rajesh", mood: L("Спалах живої надії", "Sudden Fierce Hope"), emote: "✨" }
          },
          speaker: "klava",
          text: L(
            "Клава миттєво спускається на дві сходинки нижче, без зайвих слів розуміючи все по обличчю Раджеша: «Раз на десять днів іде вагон постачання ленд-лізу назад до Персії, Петре Миколайовичу! Британська місія Червоного Хреста в Тегерані приймає прямі телеграфні запити й продовольчі сертифікати на Калькутту й Бурдван — мине всю московську цензуру!»",
            "Klava steps straight down into the alcove, reading Rajesh's wet eyes in half a heartbeat: \"Every tenth night a Lend-Lease return car rolls south toward Persia, Petro Mykolayovych! The British-Indian Red Cross desk in Tehran wires family-welfare inquiries and food-remittance vouchers straight through to Calcutta and Burdwan—bypassing every Moscow censor!\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я виймаю з гаманця свої заощаджені преміальні рублі на оплату кур'єрського переказу й простягаю Раджешеві блокнот та олівець: «Пиши точну адресу Суніти Деві бенгальською й англійською, Радже. Невідомість катує найгірше — ми дістанемо звістку і передамо допомогу через кооператив Президентського коледжу».",
            "Drawing six saved bonus rubles from my wallet to cover transit conversion fees, I press my pocket notebook and pencil into Rajesh's palm: \"Write down Sunita Devi's exact village address in both Bengali and English, Raj, plus Professor Bose's relief committee at Presidency College. Helplessness is the cruellest poison—we are getting word and grain vouchers through.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Рука Раджеша перестає тремтіти в ту саму мить, коли олівець торкається паперу; темні очі за окулярами спалахують сльозами вдячності: «Петре... пані Клаво... я поверну вам сторицею кожен крок. Якщо цей листок урятує маленьких Рохіта й Аніла — ви врятували все моє життя!»",
            "The instant pencil lead touches paper, Rajesh's hand stops trembling; behind his spectacles shine fierce tears of gratitude: \"Petro... Madame Klava... I owe you both a debt no lifetime can repay. If one Tehran voucher reaches little Rohit and Anil in time, you will have saved my soul alongside theirs!\""
          )
        },
        {
          text: L(
            "Клава ховає списаний аркуш і купюри за підкладку ватника й рішуче киває. Ми не можемо зупинити дві імперії — але сьогодні вночі з уральської котельні вирушила ниточка порятунку аж до берегів Дамодару.",
            "Klava slips the folded address sheet and notes inside her quilted vest lining with an iron nod. Two men behind barbed wire cannot topple empires tonight—yet out of a Ural boiler room a lifeline has just been cast clear to the banks of the Damodar."
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_3_c: {
      bg: "boiler",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Жорстка замкнутість", "Harsh Shutdown"),
          text: L(
            "Я різко простягаю руку й повертаю тумблер живлення приймача — бурштинова шкала миттєво гасне в темряві. «Досить, докторе Чаттерджі. Від того, що ви не спатимете всю ніч за чотири тисячі кілометрів від Індії, жоден корабель із зерном курс не змінить, а помилка на ранковій зміні коштуватиме голови нам усім».",
            "Reaching across the crate, I snap the receiver's toggle switch down—plunging the amber dial into abrupt darkness. \"Enough, Dr. Chatterjee. Tearing yourself apart four thousand kilometers from Bengal won't turn a single grain ship around, whereas one blurred integral on tomorrow's shift will cost all of us our heads.\""
          )
        },
        {
          stage: {
            center: { char: "rajesh", mood: L("Крижане заціпеніння", "Frozen Hurt"), emote: "💧" }
          },
          speaker: "rajesh",
          text: L(
            "У темряві біля котла чути, як Раджеш поволі надягає окуляри. Коли він відповідає, у його голосі більше немає ні тремтіння, ні тепла — лише глуха, скляна порожнеча.",
            "In the red-lit gloom by the grate I hear Rajesh slip his wire spectacles slowly back onto his face. When he speaks, every trace of tremor and warmth alike has vanished behind a wall of glass."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Ви абсолютно праві з погляду виробничого графіка, професоре Болбочан, — тихо каже він, підводячись у напівтемряві. — Перепрошую за хвилинну слабкість. Мої завтрашні інтеграли будуть бездоганними».",
            "\"From the standpoint of production efficiency you are quite right, Professor Bolbochan,\" he says very quietly, rising out of the shadows. \"Pray excuse a momentary lapse of composure. My integrals at eight o'clock will be faultless.\""
          )
        },
        {
          text: L(
            "Він минає мене, не озираючись, а в моїй кишені раптом пече крихітний полотняний вузлик із трьома полтавськими зернинами — ніби я щойно зрадив власну пам'ять заради чужої залізної маски.",
            "He steps past me up the iron stairs without looking back, while inside my waistcoat pocket that tiny linen square of three Poltava wheat grains burns against my ribs like a betrayed memory."
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();
