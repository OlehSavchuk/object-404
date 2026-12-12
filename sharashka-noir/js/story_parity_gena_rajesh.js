// FULL LITERARY PARITY MODULE B: ASPIRANT GENA PYATAKOV (CH. 1–6) & DR. RAJESH CHATTERJEE (CH. 1–6)
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 1. ASPIRANT GENA PYATAKOV — CHAPTERS 1 TO 6 (DEEP LITERARY ARC)
    // =========================================================================
    gena_ch_1: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 1: ДОППЛЕРІВСЬКА ГОРДИНЯ", "ASPIRANT GENA • CH. 1: DOPPLER ARROGANCE"),
      bg: "lab",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Спокійна іронія", "Dry Academic Calm"),
          text: L(
            "О дев'ятій вечора, коли більшість лаборантів уже п'є рідкий цикорій у бараці, на хорах біля великої грифельної дошки стоїть справжня крейдяна буря. Двадцятитрирічний аспірант Гена П'ятаков списав три секції дошки так густо, що навіть його куйовджений світлий чуб побілів від пилу.",
            "At nine in the evening, when sensible inmates are nursing chicory tea in the dormitory, a miniature chalk blizzard rages up by the main slate board. Twenty-three-year-old Aspirant Gena Pyatakov has covered three panels so densely that even his tousled sandy-blonde hair is powdered white."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тріумфальна поза", "Triumphant Stance"), emote: "✏️" } },
          speaker: "gena",
          text: L(
            "«Ага, професоре Болбочан! Саме вас я й чекав! Ви з професором Бергером тиждень рахували температурний дрейф сповільнювача вручну, а я за дві години вивів універсальний коефіцієнт! Можете одразу подавати в Москву!»",
            "\"Aha, Professor Bolbochan! Just the man I wanted! You and Professor Berger spent a whole week integrating moderator thermal drift by hand—whereas in two hours I derived a universal closed-form shortcut! Ready for Moscow dispatch!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Уважний погляд", "Measured Inspection"),
          text: L(
            "Я підходжу ближче, заклавши руки за спину. Почерк у хлопця стрімкий, зухвалий і напрочуд красивий у перших п'яти рядках — інтуїція справді блискуча. Але на шостому переході він знехтував допплерівським розширенням резонансних піків при нагріванні активної зони.",
            "Clasping my hands behind my back, I step closer. Across the first five lines his mathematical instinct is genuinely dazzling—bold, swift, fearless. Yet on line six he quietly dropped the Doppler broadening of the resonance capture peaks as core temperature rises."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Скажи мені, Гено... а що станеться з твоїм універсальним коефіцієнтом, коли важка вода прогріється з кімнатної температури до трьохсот п'ятдесяти кельвінів?»",
            "\"Tell me, Gena... what happens to your universal shortcut the moment the heavy-water lattice warms past three hundred and fifty Kelvin?\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Колючий захист!", "Prickly Defensiveness!"), emote: "💢" } },
          speaker: "gena",
          text: L(
            "Гена миттєво напружується, стискаючи уламки крейди так, що біліють кісточки пальців: «З-звісно, лінійно згладиться! Тепловий рух ядер — це поправка третього порядку, нею нехтують у всіх інженерних довідниках! Ви просто чіпляєтеся, бо формулу вивів молодший аспірант, а не київський метр!»",
            "Instantly Gena's shoulders lock rigid, knuckles whitening around the chalk stub: \"I-It smooths out linearly, of course! Nuclear thermal motion is a third-order footnote—every engineering handbook drops it! You're only nitpicking because a junior aspirant beat a Kyiv chair to it!\""
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Затамований страх", "Hidden Panic"), emote: "💧" }, right: { char: "lev", mood: L("Тихе спостереження", "Gentle Observation"), emote: "📐" } },
          text: L(
            "І раптом я помічаю те, чого не видно здалеку: під зухвалим тоном у нього ледь помітно тремтить лікоть. Він не пихатий мажор із міністерської родини — він на смерть переляканий хлопець, який чекає удару. Біля колон тихо зупиняється професор Бергер, залишаючи слово за мною.",
            "Up close I catch what his loud voice tries to hide: beneath the burgundy sweater cuff, his wrist is trembling. This isn't the arrogance of a minister's pampered son—it is the reflex of a cornered boy bracing for a blow. By the stone pillar, Prof. Berger pauses silently, leaving the lesson to me."
          )
        }
      ],
      choicePrompt: () => L("Як відповісти на зухвалу помилку Гени біля дошки?", "How do you handle Gena's defensive Doppler blunder?"),
      choices: () => [
        {
          label: L("Взяти другу крейду й спокійно стати пліч-о-пліч: «Перші п'ять рядків — талант, Гено. А тепер давай удвох порахуємо шостий».", "Pick up a second chalk piece beside him: 'Lines one through five are pure talent, Gena. Now let's test line six together.'"),
          tag: L("Гена +14💗 | Бімба +5%", "Gena +14💗 | Bimba +5%"),
          effects: { affection: { gena: 14 }, bimba: 5, dignity: 6, noRivalry: true },
          next: "gena_ch_1_warm"
        },
        {
          label: L("Покласти перед ним графік резонансу без докорів: «Сам знайди пастку до ранку — тоді підпишу твоє ім'я першим у журналі».", "Slide the experimental resonance curve onto the ledge: 'Spot the trap yourself by dawn and your name goes first in the log.'"),
          tag: L("Гена +10💗 | Бімба +7%", "Gena +10💗 | Bimba +7%"),
          effects: { affection: { gena: 10 }, bimba: 7, noRivalry: true },
          next: "gena_ch_1_warm"
        },
        {
          label: L("Холодно перекреслити дошку ганчіркою при всіх: «Дитячий садок, П'ятаков! Не ганьбіть лабораторію невіглаством!»", "Wipe his board clean in front of the hall: 'Amateur hour, Pyatakov! Don't embarrass my lab with half-baked boasts!'"),
          tag: L("Болюче приниження (-12💗)", "Stinging Humiliation (-12💗)"),
          effects: { affection: { gena: -12 }, resentment: { gena: 1 }, bimba: -4, noRivalry: true },
          next: "gena_ch_1_hurt"
        }
      ]
    },

    gena_ch_1_warm: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Ошелешений рум'янець", "Disarmed & Flushed"), emote: "✨" } },
          speaker: "gena",
          text: L(
            "За три хвилини спільного виведення прихований резонансний сплеск вимальовується під його власною рукою. Гена завмирає, дивлячись на цифри, а потім поволі повертає до мене розчервоніле обличчя: «Я б спалив ущільнювач... А ви навіть голосу не підвищили. На моїй попередній кафедрі за таке рвали заліковку перед усім курсом».",
            "Within three minutes of side-by-side derivation, the hidden resonance spike emerges under his own hand. Gena stares at the chalk, swallows hard, and looks up flushed to his ears: \"I would've scorched the primary seal... and you didn't even raise your voice. Back at my Moscow department, professors tore students' passbooks in half for less.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тепла посмішка", "Gentleman Mentor"),
          text: L(
            "«Фізик, який ніколи не помилявся на дошці, Гено, просто ніколи не розв'язував нічого нового. Залиш перші п'ять рядків — завтра добудуємо їх разом».",
            "\"A physicist who never erred in chalk, Gena, never attempted an original thought. Leave lines one through five standing—tomorrow we finish the bridge together.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_1_hurt: {
      bg: "lab",
      music: "tension",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Білий від образи", "Pale With Stung Pride"), emote: "❄️" } },
          speaker: "gena",
          text: L(
            "Волога ганчірка стирає три години його праці одним розчерком. Гена блідне, мовчки згрібає зошити зі столу й виходить у темний коридор. Професор Бергер тихо зітхає за моїм плечем: «Петре... хлопець кричить лише тому, що боїться стати непотрібним».",
            "The damp rag erases three hours of frantic work in one sweep. Gena goes chalk-white, gathers his notebooks in silence, and stalks out. Behind me, Prof. Berger sighs softly: \"Petro... a boy like that boasts only because he is terrified of being discardable.\""
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    gena_ch_2: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 2: ОБГОРТКОВИЙ ЗОШИТ ІЗ ДНІПРА", "ASPIRANT GENA • CH. 2: THE WRAPPING-PAPER PRIMER"),
      bg: "lab",
      music: "vyshnevyi_sad",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Нічний обхід", "Midnight Rounds"),
          text: L(
            "Пів на другу ночі. У мансарді під самим склепінням монастиря стугонить вітер, а чавунна батарея ледь жевріє. На вузькому табуреті біля неї, згорнувшись калачиком у завеликому халаті, спить Гена П'ятаков.",
            "Half past one in the morning. Wind groans under the high monastery rafters where the attic radiator barely ticks. Curled awkwardly on a wooden stool beside the pipe in an oversized lab coat, Gena Pyatakov has fallen fast asleep."
          )
        },
        {
          text: L(
            "З-під його ліктя на підлогу зісковзує дивний саморобний зошит — не фабричний, а зшитий суворою ниткою зі шматків сірого пакувального паперу з-під цукру й цементних мішків, густо списаний формулами квантової механіки.",
            "Slipping from beneath his elbow onto the floorboards is a strange handmade workbook—stitched together with coarse twine from brown sugar-sack paper and cement wrappers, every square centimeter filled with tiny quantum derivations."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Сонний переляк", "Startled Awake"), emote: "🕯️" } },
          speaker: "gena",
          text: L(
            "Коли я обережно підіймаю зошит і накидаю на хлопця вовняний плед зі свого крісла, Гена здригається, хапає папери обома руками й червоніє до коренів світлого волосся: «П-професоре Болбочан?! Я не спав — я просто заплющив очі, щоб уявити тривимірну решітку!»",
            "As I gently drape my spare wool blanket across his shoulders and lift the fallen workbook, Gena jolts upright, clutching the brown-paper pages to his chest with burning ears: \"P-Professor Bolbochan?! I wasn't sleeping—I was visualizing a three-dimensional lattice behind closed eyelids!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лагідна повага", "Quiet Respect"),
          text: L(
            "«Звісно. Саме так я сам візуалізував рівняння Дірака на третьому курсі — особливо коли хропів. Гарний конспект Фока на папері з-під махорки, Гено. Який це рік — тридцять шостий?»",
            "\"Naturally. That is precisely how I visualized Dirac matrices as a third-year student—especially the snoring part. Fine summary of Fock's equations on tobacco wrapping paper, Gena. Thirty-six?\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тиха сповідь", "Quiet Confession"), emote: "" } },
          speaker: "gena",
          text: L(
            "Гена опускає погляд на грубі шви ниток, і вся його звична колючість раптом осипається, мов крейда: «Тридцять сьомий. Дитячий будинок №7 під Дніпропетровськом. Мене привезли туди з села в тридцять третьому, коли мені було тринадцять... більше нікого з наших не лишилося».",
            "Gena looks down at the coarse thread stitches, and every ounce of his prickly bravado falls away like chalk dust: \"Thirty-seven. State Children's Home No. 7 near Dnipropetrovsk. A freight cart brought me in from our village in the spring of thirty-three when I was thirteen... nobody else from my house survived.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "«У дитбудинку було одне правило, Петре: щовесни приїжджала комісія розподілу. Якщо ти хоч раз зам'явся біля дошки або тихо сказав \"я не знаю\" — тебе списували в ливарний цех без права на технікум. Я кричав голосніше за всіх і сперечався з учителями до хрипоти, тільки щоб у мене не забрали книжки. І досі... не вмію зупинитися».",
            "\"Our orphanage had one iron law, Petro: every spring the trade commission came. If you hesitated once at the blackboard or whispered 'I don't know,' they crossed your name off the school roster and shipped you to the pig-iron foundry without books forever. So I shouted louder than everyone and argued till my throat bled just to keep my textbooks. And I still... don't know how to stop.\""
          )
        }
      ],
      choicePrompt: () => L("Що сказати Гені в нічній мансарді над його саморобним зошитом?", "What do you say to Gena over his stitched orphanage notebook?"),
      choices: () => [
        {
          label: L("💗 Накрити його холодну руку своєю: «Тут ніхто не забере в тебе книжки, Гено. Поруч зі мною безпечно не знати всього».", "💗 Cover his cold hand on the notebook: 'Nobody will ever take your books away here, Gena. Beside me, it's safe not to know everything.'"),
          tag: L("Гена +16💗 | Глибока близькість", "Gena +16💗 | Deep Closeness"),
          effects: { affection: { gena: 16 }, bimba: 6, dignity: 8, noRivalry: true },
          next: "gena_ch_2_end"
        },
        {
          label: L("📕 Подарувати йому чистий шкіряний київський записник для нових теорем і налити гарячого чаю з термоса", "📕 Gift him a clean leather-bound Kyiv notebook for his next theorems & pour hot tea from your thermos"),
          tag: L("Гена +13💗 | Бімба +7%", "Gena +13💗 | Bimba +7%"),
          effects: { affection: { gena: 13 }, bimba: 7, noRivalry: true },
          next: "gena_ch_2_end"
        },
        {
          label: L("«Сумна історія, П'ятаков, але лабораторія — не притулок. Ідіть спати в барак».", "'Sad story, Pyatakov, but a reactor lab isn't a shelter. Go sleep in the barracks.'"),
          tag: L("Холодна відстороненість (-10💗)", "Cold Dismissal (-10💗)"),
          effects: { affection: { gena: -10 }, resentment: { gena: 1 }, noRivalry: true },
          next: "gena_ch_2_cold"
        }
      ]
    },

    gena_ch_2_end: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Теплий рум'янець", "Shy Warm Blush"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Гена щільніше загортається у мій плед, а його пальці несміливо переплітаються з моїми на краю табурета: «Знаєш, Петре... я десять років думав, що дорослі науковці дивляться на таких, як я, зверху вниз. Пообіцяй, що в неділю покажеш мені Зарічний без жодних іспитів!»",
            "Gena pulls my wool blanket tighter around his shoulders, his fingers shyly lacing with mine along the stool edge: \"You know, Petro... for ten years I assumed eminent professors only looked down on boys like me. Promise you'll take me into Zarechny some Sunday with zero exams!\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_2_cold: {
      bg: "lab",
      music: "tension",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Замкнений погляд", "Shuttered Gaze"), emote: "❄️" } },
          speaker: "gena",
          text: L(
            "Гена миттєво складає плед рівним квадратом, повертає мені й ховає сірий зошит за пазуху: «Слухаюсь, професоре. Більше не затримуватиму».",
            "Gena folds the wool blanket into a rigid square, hands it back, and tucks his brown-paper primer inside his coat: \"Understood, Professor. Won't happen again.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_3: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 3: ТРИ СПАЛЕНІ КОНДЕНСАТОРИ І ДВА ЧЕСНІ СЛОВА", "ASPIRANT GENA • CH. 3: THREE BURNT CAPACITORS & TWO HONEST WORDS"),
      bg: "lab",
      music: "lab",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "marta", mood: L("Безумний захват!", "Manic Excitement!"), emote: "⚡" }, right: { char: "gena", mood: L("У диму каніфолі", "Covered in Rosin Smoke"), emote: "🔧" } },
          speaker: "marta",
          text: L(
            "«БАХ-ТРАХ! Ще один слюдяний конденсатор полетів до Вальгалли! — весело регоче Марта на хорах циклотрона, поправляючи латунні окуляри. — П'ятаков, якщо ми спалимо четвертий, Клава зніме з нас обох скальп газовим ключем!»",
            "\"BOOM-CRACKLE! Another mica capacitor ascends to Valhalla!\" Marta cackles gleefully up in the cyclotron choir loft, adjusting her brass goggles. \"Pyatakov, if we fry number four, Klava will skin us both with a pipe wrench!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Інженерна цікавість", "Diagnostic Calm"),
          text: L(
            "Я підіймаюся гвинтовими сходами з вольтметром у руках. На столі димить високочастотний генератор фазового контуру. Обличчя Гени забруднене сажею, він розгублено дивиться на осцилограф і вже відкриває рота, щоб за звичкою вигадати красиве виправдання про «браковану слюду»...",
            "Climbing the spiral iron stairs with a voltmeter, I find the high-frequency phase oscillator trailing blue rosin smoke. Soot smudges Gena's cheek; staring at the dancing oscilloscope trace, he opens his mouth to bluff about 'defective factory mica'—"
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Перемога над собою", "Disarming Honesty"), emote: "✨" } },
          speaker: "gena",
          text: L(
            "Та зустрівшись зі мною поглядом, Гена раптом закриває рота, кладе паяльник на підставку й тихо, чітко каже при Марті: «Петре... я не знаю, чому фаза тікає на третій гармоніці. Я перевірив ємність двічі — і не розумію. Покажеш мені?»",
            "Then his olive-green eyes meet mine. Gena stops mid-breath, sets his soldering iron neatly on its stand, and says clearly in front of Marta: \"Petro... I don't know why the phase slips on the third harmonic. I checked the capacitance twice and I genuinely don't see it. Will you show me?\""
          )
        },
        {
          speaker: "marta",
          text: L(
            "Марта аж кліпає фіолетовими очима: «Ого! Апокаліпсис скасовується — наш півник нарешті став справжнім експериментатором!»",
            "Marta blinks her violet eyes in theatrical shock: \"Oho! Stop the presses—our proud rooster just became a real experimentalist!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Гордість наставника", "Mentor's Pride"),
          text: L(
            "«Паразитна індуктивність чавунних перил монастиря, Гено — вони працюють як вторинна котушка Тесли. Дивись, якщо розвернути екран на сорок п'ять градусів...» За десять хвилин Гена вже сам виводить точну формулу екранування, яка підіймає стабільність усього контуру «Бімби-1»!",
            "\"Parasitic mutual inductance from the monastery's eighteenth-century wrought-iron railing, Gena—it's acting as a secondary pickup coil. Watch what happens when we rotate the copper shield forty-five degrees...\" Within ten minutes Gena himself derives the exact shielding correction that stabilizes Bimba-1's entire oscillator!"
          )
        }
      ],
      choicePrompt: () => L("Як відзначити перший по-справжньому чесний прорив Гени?", "How do you honor Gena's honest experimental breakthrough?"),
      choices: () => [
        {
          label: L("Поплескати його по плечу й дати йому власноруч впаяти фінальний конденсатор під оплески Марти!", "Clasp his shoulder warmly & let him solder the final capacitor himself to Marta's applause!"),
          tag: L("Гена +15💗 | Бімба +9%", "Gena +15💗 | Bimba +9%"),
          effects: { affection: { gena: 15, marta: 4 }, bimba: 9, dignity: 6, noRivalry: true },
          next: "gena_ch_3_end"
        },
        {
          label: L("Витріть сажу з його щоки хустинкою: «Оці два слова \"не знаю\" коштують більше за сто дисертацій, Гено».", "Dab the soot gently off his cheek: 'Those three words—I don't know—are worth a hundred dissertations, Gena.'"),
          tag: L("Гена +17💗 | Бімба +8%", "Gena +17💗 | Bimba +8%"),
          effects: { affection: { gena: 17 }, bimba: 8, noRivalry: true },
          next: "gena_ch_3_end"
        }
      ]
    },

    gena_ch_3_end: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Сяючий і щасливий", "Glowing & Free"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Зелений промінь осцилографа стає рівним, мов струна, а Гена сміється так легко й молодо, як ніколи раніше: «Неймовірно... виявляється, коли не прикидаєшся всезнайком, фізика стає вдвічі цікавішою — особливо поруч із тобою, Петре!»",
            "As the green oscilloscope sine-wave locks dead steady, Gena laughs—young, unburdened, and radiant: \"Unbelievable... turns out when you stop pretending to know everything, physics gets twice as exciting—especially standing next to you, Petro!\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_4: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 4: СПАЛЕНА АНКЕТА СТУКАЧА", "ASPIRANT GENA • CH. 4: BURNING THE INFORMER'S BLANK"),
      bg: "barracks",
      music: "vyshnevyi_sad",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Вечір біля грубки", "Stovelight Vigil"),
          text: L(
            "Пізній зимовий вечір. Я сиджу біля чавунної буржуйки, коли двері рвучко розчиняються — і всередину влітає блідий, задиханий Гена з зім'ятим казенним аркушем у кулаці.",
            "Late winter evening beside the glowing cast-iron stove. The door bursts inward and Gena strides in—pale, breathing hard, crushing a stamped official form in his fist."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Праведний гнів!", "Righteous Fury!"), emote: "🔥" } },
          speaker: "gena",
          text: L(
            "«Подивися, що мені щойно підсунув уповноважений кадровик з особливого відділу, Петре! Обіцяв мені з осені окрему кімнату в гуртожитку МДУ і сталінську стипендію — якщо я щотижня писатиму \"незалежні технічні зауваження\" на тебе і професора Бергера!»",
            "\"Look what the Special Section personnel clerk just slid across my table, Petro! Promised me a private room at Moscow State University and a Stalin stipend come autumn—if I file weekly 'confidential technical critiques' on you and Professor Berger!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Серйозна тривога", "Grave Concern"),
          text: L(
            "«Тихіше, Гено. Ти ж вільнонайманий аспірант, не в'язень. Відмовиш їм відкрито — вони одним розчерком пера відправлять тебе на передову або за колючий дріт поруч зі мною».",
            "\"Lower your voice, Gena. You're a free civilian aspirant, not a prisoner. Refuse them outright and one stroke of a pen puts you in a penal trench—or behind barbed wire permanently beside me.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена не вагаючись відкриває дверцята розпеченої буржуйки й жбурляє бланк просто в жар! Папір спалахує рудим полум'ям, освітлюючи його вперте підборіддя: «Я кадровику сказав, що моя математична підготовка заслабка, щоб оцінювати інтеграли Кравчука й Бергера — нехай думає, що я дурень! Краще я буду чесним дурнем біля тебе, Петре, ніж московським академіком на чужих кістках!»",
            "Without a blink, Gena wrenches open the stove grate and hurls the blank straight into the coals! Orange firelight leaps across his stubborn jaw: \"I told the clerk my math is far too weak to audit Kravchuk and Berger's tensors—let him write me down as a dunce! I'd rather be an honest fool beside you, Petro, than a Moscow academician standing on my friends' bones!\""
          )
        }
      ],
      choicePrompt: () => L("Як відповісти на відчайдушно благородний вчинок Гени?", "How do you answer Gena's fierce act of loyalty?"),
      choices: () => [
        {
          label: L("Пригорнути його до себе біля теплої грубки: «Ти вже більший учений і більша людина за всю їхню комісію, Гено».", "Pull him into a fierce embrace beside the stove: 'You are already ten times the scientist and man their whole committee will ever be, Gena.'"),
          tag: L("Гена +18💗 | Підозра -6% | Честь +10", "Gena +18💗 | Suspicion -6% | Dignity +10"),
          effects: { affection: { gena: 18 }, suspicion: -6, dignity: 10, moral: 10, noRivalry: true },
          next: "gena_ch_4_end"
        },
        {
          label: L("Допомогти йому скласти бездоганне офіційне пояснення для відділу кадрів, щоб захистити його від помсти", "Draft an airtight technical cover memo together so the personnel clerk can never retaliate against him"),
          tag: L("Гена +14💗 | Підозра -8%", "Gena +14💗 | Suspicion -8%"),
          effects: { affection: { gena: 14 }, suspicion: -8, bimba: 5, noRivalry: true },
          next: "gena_ch_4_end"
        }
      ]
    },

    gena_ch_4_end: {
      bg: "barracks",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Вільне серце", "Unburdened Heart"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Коли попіл доносу розлітається в димоході, Гена тремтяче видихає в моє плече: «Усе життя я мріяв про ту московську кімнату в МДУ... А тепер розумію, що мій справжній університет і мій дім — тут, де ти».",
            "As the last ash of the informer's blank vanishes up the flue, Gena exhales shakily against my shoulder: \"My whole life I dreamed of that Moscow dormitory room... Now I realize my real university—and my home—is wherever you are.\""
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // ASPIRANT GENA — CHAPTERS 5 & 6 + DR. RAJESH — CHAPTERS 1 & 2
    // =========================================================================
    gena_ch_5: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 5: ЗОРІ НАД СКЛЯНИМ ЛЮКОМ МАНСАРДИ", "ASPIRANT GENA • CH. 5: STARS ABOVE THE ATTIC SKYLIGHT"),
      bg: "lab",
      music: "nich_misiachna",
      clearStage: true,
      lines: () => [
        {
          item: "salo",
          protagMood: L("Опівнічний пікнік", "Midnight Rooftop"),
          text: L(
            "Морозна ясна ніч. Гена кличе мене вузькою драбиною під самий купол мансарди, де крізь протерте від інею кругле слухове вікно видно все зимове сузір'я Оріона. На ящику з-під приладів він розклав житній хліб, тонко нарізане полтавське сало з часником і дві склянки гарячого чаю.",
            "A crystal-clear freezing night. Gena leads me up the narrow ladder beneath the monastery cupola, where Orion blazes above a frost-wiped circular skylight. Across an instrument crate he has laid dark rye bread, thin Poltava *salo* with garlic, and two steaming tea glasses."
          )
        },
        {
          item: null,
          stage: { center: { char: "gena", mood: L("Мрійлива тиша", "Starlit Wonder"), emote: "✨" } },
          speaker: "gena",
          text: L(
            "«Старшина Чумак поділився салом за те, що я полагодив їм радіоприймач у караулці, — ніяково всміхається Гена. — Я хотів віддячити тобі за всі вечори, які ти зі мною возився, Петре. Розкажи мені... яким був довоєнний Київ травневими вечорами?»",
            "\"Starshina Chumak traded me a wedge of *salo* for fixing the guardhouse receiver,\" Gena smiles shyly. \"I wanted to thank you properly for every evening you patiently tutored me, Petro. Tell me... what did pre-war Kyiv feel like on a warm evening in May?\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тепла ностальгія", "Kyiv Nostalgia"),
          text: L(
            "Я розповідаю йому про білі свічки каштанів уздовж Володимирської гірки, про вечірній трамвай над Дніпром і про те, як ми зі студентами Кравчука сперечалися про кванти до перших півнів на Подолі.",
            "I tell him of white chestnut-blossom candles lining Volodymyrska Hill, twilight trams humming above the wide Dnipro, and arguing quantum paradoxes with Kravchuk's students till dawn along Podil."
          )
        },
        {
          speaker: "gena",
          stage: { center: { char: "gena", mood: L("Тихе одкровення", "Soft Vulnerability"), emote: "💗" } },
          text: L(
            "Гена слухає, затамувавши подих, його зелені очі ловлять срібне світло зірок: «Я все життя біг так швидко, ніби за спиною горить земля — думав, якщо зупинюся хоч на хвилину, виявлю, що нікому в цілому світі не потрібен. А зараз слухаю тебе... і вперше хочу не тікати, а йти поруч».",
            "Gena listens breathless, olive-green eyes reflecting silver starlight: \"My whole life I sprinted as if the ground were burning behind my heels—convinced that if I stopped for one minute, I'd discover nobody on earth needed me. Listening to you tonight... for the first time I don't want to outrun anyone. I just want to walk beside you.\""
          )
        }
      ],
      choicePrompt: () => L("Що відповісти Гені під зоряним вікном мансарди?", "How do you answer Gena beneath the starlit skylight?"),
      choices: () => [
        {
          label: L("💗 Обійняти його за плечі в одному теплому кожусі: «Коли повернемося до Києва — пройдемо Володимирською гіркою разом, Гено».", "💗 Share your warm coat around his shoulders: 'When we see Kyiv again, we'll walk Volodymyrska Hill together, Gena.'"),
          tag: L("Гена +16💗 | Глибока ніжність", "Gena +16💗 | Deep Tenderness"),
          effects: { affection: { gena: 16 }, dignity: 6, noRivalry: true },
          next: "gena_ch_5_end"
        },
        {
          label: L("✨ Показати йому сузір'я над Дніпром за зоряною картою й цокнутися гарячим чаєм", "✨ Trace the Dnipro constellations together across the frost & clink steaming tea glasses"),
          tag: L("Гена +12💗 | Бімба +5%", "Gena +12💗 | Bimba +5%"),
          effects: { affection: { gena: 12 }, bimba: 5, noRivalry: true },
          next: "gena_ch_5_end"
        }
      ]
    },

    gena_ch_5_end: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Щасливий спокій", "Quiet Happiness"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Гена тихо прихиляє світловолосу голову мені на плече, дивлячись у зоряне небо: «Ловлю на слові, професоре. Від каштанів тепер уже не відкрутишся».",
            "Resting his tousled blonde head lightly against my shoulder under the stars, Gena smiles: \"I'm holding you to that promise, Professor. No backing out of those chestnut trees now.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_6: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 6: ТЕОРЕМА, НАПИСАНА СЕРЦЕМ", "ASPIRANT GENA • CH. 6: BEYOND EVERY EQUATION"),
      bg: "lab",
      music: "vyshnevyi_sad",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Зворушений подив", "Moved Silence"),
          text: L(
            "На моєму робочому столі лежить бездоганно переписаний біловий зошит — чотирнадцять сторінок повного аналітичного розрахунку біологічного захисту «Бімби-1», виконаного так чисто й елегантно, що під ним підписався б сам Ландау.",
            "Resting centered on my desk blotter lies an immaculate fair-copy notebook—fourteen pages of complete analytical radiation-shielding proofs for Bimba-1, derived with such luminous elegance Landau himself would tip his hat."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Відвертий рум'янець", "Brave Confession"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Поруч стоїть Гена — без жодної бравади, трохи блідий від хвилювання, але дивиться прямо в очі. На титульній сторінці дрібним охайним почерком українською мовою виведено: *«Моєму вчителю й найдорожчій людині — П. М. Болбочану»*.",
            "Beside the desk stands Gena—stripped of every shred of bluster, ears glowing crimson yet meeting my eyes straight on. Across the flyleaf in careful Ukrainian script runs a single dedication: *'To my teacher and the dearest soul in my life—P. M. Bolbochan.'*"
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Я два місяці перевіряв кожен інтеграл ночами, щоб там не було жодної неточності, Петре, — тихо каже він, перевівши подих. — Ти навчив мене не боятися правди у фізиці. Тож я не боятимуся правди й тут: я кохаю тебе, Петре. Не як кумира з підручника — а як людину, з якою хочу пройти все життя».",
            "\"I checked every integral for two months at night so there wouldn't be a single flaw, Petro,\" he says softly, voice steady despite his racing pulse. \"You taught me never to fear truth in physics. So I won't fear truth here either: I love you, Petro. Not as an idol on a pedestal—as the man I want to stand beside for the rest of my life.\""
          )
        }
      ],
      choicePrompt: () => L("Як відповісти на сміливе й щире зізнання Гени?", "How do you answer Gena's brave, heartfelt confession?"),
      choices: () => [
        {
          label: L("💗 Взяти його обличчя в долоні й пригорнути: «І я тебе, Гено. Ти — найсвітліше відкриття моєї зими».", "💗 Cup his face gently & draw him close: 'And I love you, Gena. You are the brightest discovery of this winter.'"),
          tag: L("Гена +22💗 | Серця поєднано!", "Gena +22💗 | Heart-Bond Sealed!"),
          effects: { affection: { gena: 22 }, bimba: 8, flags: { genaConfessed: true }, noRivalry: true },
          next: "gena_ch_6_love"
        },
        {
          label: L("✨ Міцно потиснути його руку з глибокою ніжністю наставника: «Я безмежно пишаюся тобою, мій дорогий друже».", "✨ Clasp his hands warmly with deep mentor's pride: 'You will always have my deepest pride and friendship, Gena.'"),
          tag: L("Гена +8💗 | Вірна дружба", "Gena +8💗 | Lifelong Bond"),
          effects: { affection: { gena: 8 }, bimba: 8, noRivalry: true },
          next: "gena_ch_6_friend"
        }
      ]
    },

    gena_ch_6_love: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Сяюче щастя", "Pure Radiance"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Гена видихає так, ніби з його плечей упала десятирічна крига, і щасливо притуляється чолом до мого чола: «Тепер я знаю відповідь на найголовніше рівняння у світі, Петре».",
            "Exhaling as though ten winters of orphanage ice just melted off his ribs, Gena rests his forehead warmly against mine: \"Now I finally know the answer to the only equation that truly matters, Petro.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_6_friend: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Спокійна гідність", "Mature Gratitude"), emote: "✨" } },
          speaker: "gena",
          text: L(
            "Гена мужньо киває й тепло усміхається: «Дякую за чесність, Петре. Бути твоїм учнем і другом — це вже більше, ніж я колись сміів мріяти».",
            "Gena nods bravely with a warm, genuine smile: \"Thank you for your honesty, Petro. Standing beside you as your pupil and friend is already more than I ever dared dream.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    // =========================================================================
    // 2. DR. RAJESH "RAJ" CHATTERJEE — CHAPTERS 1 & 2
    // =========================================================================
    rajesh_ch_1: {
      chapter: () => L("Д-Р РАДЖЕШ «РАДЖ» • РОЗДІЛ 1: КАРДАМОН СЕРЕД ХУРТОВИНИ", "DR. RAJESH 'RAJ' • CH. 1: CARDAMOM INSIDE A BLIZZARD"),
      bg: "cafeteria",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Змерзлі пальці", "Frost-Nipped Fingers"),
          text: L(
            "У Столовій №1 сьогодні мінус два у кутку біля вікна, а в алюмінієвих мисках сумно парує сіра вівсяна бовтанка. І лише за крайнім столиком панує тропічний мікроклімат: високий **д-р Раджеш Чаттерджі** священнодіє над спиртівкою з мідним ковшиком.",
            "Inside Combine Canteen No. 1 frost rims the windowpanes while grey oat gruel sulks in tin bowls. Only at the corner table does a tropical microclimate flourish: six-foot-three **Dr. Rajesh Chatterjee** is officiating over a brass spirit-burner."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Сонячна гостинність", "Radiant Warmth"), emote: "☀️" } },
          speaker: "rajesh",
          text: L(
            "«Сідай мерщій, мій друже Петре! Секрет справжнього калькуттського масала-чаю — розчавити стручки зеленого кардамону плазом ножа за десять секунд до закипання молока, щоб ефірна олія не вивітрилася!»",
            "\"Sit close, my friend Petro! The secret of authentic Calcutta masala chai is crushing the green cardamom pods flat beneath a knife blade ten seconds before the milk crests—so not one drop of aromatic oil escapes!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Інтелектуальна насолода", "Warm Curiosity"),
          text: L(
            "Я грію долоні об склянку в підскляннику. Поруч із цукорницею лежить списаний бенгальською в'яззю та англійськими формулами відбиток статті Сатьєндри Бозе про квантову статистику фотонів.",
            "Warming my fingers around the silver tea-holder, I spot an offprint of Satyendra Nath Bose's photon-statistics paper covered in graceful Bengali script and pencil tensors beside the sugar tin."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Коли я вчився у Президентському коледжі в Калькутті, професор Бозе казав нам: \"Хлопці, світло не знає кордонів Британської імперії — фотони в Бенгалії й фотони в Києві танцюють за однією музикою\". Навіть ваша грізна пані майор Воронова вчора випила склянку мого чаю — хоч і назвала це \"перевіркою іноземних спецій\"!»",
            "\"Back at Presidency College in Calcutta, Professor Bose told us: 'Gentlemen, light recognizes no British Viceroy—photons over Bengal and photons over Kyiv dance to one universal music.' Even your formidable Major Voronova drank a full glass yesterday—though she insisted on logging it as a 'forensic spice inspection'!\""
          )
        }
      ],
      choicePrompt: () => L("Про що поговорити з Раджешем за першою чашкою масала-чаю?", "How do you bond with Dr. Rajesh over steaming masala chai?"),
      choices: () => [
        {
          label: L("☀️ Обговорити красу статистики Бозе–Ейнштейна і попросити навчити кількох рядків Тагора в оригіналі", "☀️ Discuss Bose-Einstein quantum symmetry & ask him to teach you a line of Tagore in Bengali"),
          tag: L("Раджеш +15💗 | Бімба +6%", "Rajesh +15💗 | Bimba +6%"),
          effects: { affection: { rajesh: 15 }, bimba: 6, dignity: 6, noRivalry: true },
          next: "rajesh_ch_1_warm"
        },
        {
          label: L("🏛️ Попередити по-дружньому, щоб ховав англійські журнали від нишпорок особливого відділу", "🏛️ Warn him gently as a friend to keep English-language offprints tucked away from NKVD snoopers"),
          tag: L("Раджеш +11💗 | Підозра -5%", "Rajesh +11💗 | Suspicion -5%"),
          effects: { affection: { rajesh: 11 }, suspicion: -5, noRivalry: true },
          next: "rajesh_ch_1_warm"
        }
      ]
    },

    rajesh_ch_1_warm: {
      bg: "cafeteria",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "rajesh", mood: L("Щире світло", "Luminous Grin"), emote: "✨" } },
          speaker: "rajesh",
          text: L(
            "Очі Раджеша за круглими скельцями сяють щирою приязню: «*Ало амар ало оґо* — \"Світло, моє світло, о світло, що наповнює світ!\" Так співав Тагор, Петре. Відчуваю, ми з тобою станемо великими друзями в цьому сніговому замку».",
            "Behind his round spectacles, Rajesh's dark eyes shine: \"*Alo amar, alo ogo*—'Light, my light, the world-filling light!' So sang Tagore, Petro. Something tells me you and I are going to keep each other's spirits bright all winter long.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_2: {
      chapter: () => L("Д-Р РАДЖЕШ «РАДЖ» • РОЗДІЛ 2: ВТЕЧА ЗІ ШКОЛИ КОМІНТЕРНУ", "DR. RAJESH 'RAJ' • CH. 2: WHY I FLED MOSCOW'S CADRE SCHOOL"),
      bg: "barracks",
      music: "tension",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Пізня відвертість", "Late-Night Candor"),
          text: L(
            "Вечір у напівтемному кутку бібліотеки барака. Я давно хотів запитати те, що дивувало всіх: як блискучий вільний фізик із Калькутти замість престижного московського інституту опинився за колючим дротом уральської шарашки?",
            "Late evening in a quiet alcove by the dormitory stove. Finally I ask the question every inmate silently wonders: how did a brilliant free physicist from Calcutta end up behind triple Ural barbed wire instead of a showcase Moscow institute?"
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Спокійна серйозність", "Quiet Moral Steel"), emote: "🕯️" } },
          speaker: "rajesh",
          text: L(
            "Усмішка Раджеша стає тихою й незвично дорослою. Він знімає окуляри й протирає їх краєм шарфа: «Коли я їхав до СРСР у тридцять дев'ятому за антиколоніальною стипендією, Петре, я щиро вірив гаслам про свободу поневолених народів. Я бачив, як британська поліція била студентів у Калькутті, і шукав справедливого світу».",
            "Rajesh's sunny grin softens into quiet, adult gravity. Polishing his round spectacles on his scarf, he lowers his voice: \"When I sailed from India in thirty-nine on an anti-colonial scientific fellowship, Petro, I earnestly believed Moscow's promises of human liberation. I had seen British colonial batons strike students in Calcutta, and I dreamed of a freer world.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Але в Москві мене прикріпили не до фізичної лабораторії Капиці, а до закритих курсів при Східному університеті — тій самій кузні кадрів Комінтерну й майбутньої \"Дружби народів\". За два місяці замість космічних променів куратори почали вчити нас конспірації, шифрам, підривній роботі й головному: беззастережно підкорятися наказам і доносити на власних товаришів по гуртожитку».",
            "\"Instead of Kapitsa's physics institute, however, handlers routed me into closed seminars attached to Moscow's Eastern University—the Comintern's covert cadre school. Within eight weeks, cosmic-ray lectures vanished behind cipher drills, underground agitation manuals, and demands that foreign fellows inform on their own roommates in the name of iron party discipline.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Гірка іронія", "Wry Recognition"),
          text: L(
            "«Знайома педагогіка, Радже. Замінити один імперський нашийник на інший — тільки пофарбований у червоний колір».",
            "\"Familiar pedagogy, Raj. Trading one imperial collar for another—merely painted crimson.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Саме так! — очі Раджеша спалахують спокійною гідністю. — Я сказав куратору прямо в обличчя: я приїхав служити науці й людям, а не ставати чиїмось диверсантом чи шпигуном. За відмову мені закрили виїзну візу — і я сам попросився в найдальшу уральську лабораторію, подалі від їхніх штабів. Тут, за вашим дротом, Петре, я зустрів куди вільніших і чесніших людей, ніж у московських кабінетах!»",
            "\"Precisely!\" Rajesh's eyes gleam with quiet steel. \"I told my handler flatly: I came to build instruments that heal and illuminate, never to become anyone's covert operative or informer. They froze my exit visa on the spot—so I volunteered for the farthest Ural physics station on their map to escape their recruiters. Behind your barbed wire, Petro, I found freer, nobler souls than in all Moscow's ministries!\""
          )
        }
      ],
      choicePrompt: () => L("Як відповісти на сміливу сповідь д-ра Раджеша?", "How do you respond to Dr. Rajesh's brave Moscow confession?"),
      choices: () => [
        {
          label: L("🗽 Міцно потиснути його руку: «Людина, яка не продала совість двом імперіям одразу — мій брат назавжди, Радже».", "🗽 Clasp his hand firmly: 'A man who refused to kneel to two empires at once is my brother forever, Raj.'"),
          tag: L("Раджеш +17💗 | 🗽 Свобода +10 | Честь +8", "Rajesh +17💗 | 🗽 Liberty +10 | Dignity +8"),
          effects: { affection: { rajesh: 17 }, moral: 10, dignity: 8, noRivalry: true },
          next: "rajesh_ch_2_end"
        },
        {
          label: L("🏛️ Пообіцяти особисто захищати його статус фізика-дослідника перед Валерією, щоб Москва не чіпала його", "🏛️ Vow to shield his research-physicist clearance personally so Comintern recruiters never touch him here"),
          tag: L("Раджеш +13💗 | Підозра -5%", "Rajesh +13💗 | Suspicion -5%"),
          effects: { affection: { rajesh: 13 }, suspicion: -5, noRivalry: true },
          next: "rajesh_ch_2_end"
        },
        {
          label: L("Холодно буркнути: «Дурниця, Чаттерджі. Треба було слухатися кураторів, мали б теплу квартиру».", "Scoff coldly: 'Foolish pride, Chatterjee. You should've obeyed your handlers and kept a warm Moscow flat.'"),
          tag: L("Розчарування (-12💗)", "Bitter Disappointment (-12💗)"),
          effects: { affection: { rajesh: -12 }, resentment: { rajesh: 1 }, noRivalry: true },
          next: "rajesh_ch_2_cold"
        }
      ]
    },

    rajesh_ch_2_end: {
      bg: "barracks",
      music: "summer",
      lines: () => [
        {
          stage: { center: { char: "rajesh", mood: L("Тепла довіра", "Deep Brotherhood"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "Знаменита сонячна усмішка повертається на обличчя Раджеша — але тепер у ній світиться глибока особиста ніжність: «Дякую, Петре. Уперше за чотири роки на чужині я не почуваюся самотнім мандрівником».",
            "Rajesh's famous sunny smile returns—now deepened by genuine intimacy: \"Thank you, Petro. For the first night in four years away from Bengal, I no longer feel like a solitary exile.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_2_cold: {
      bg: "barracks",
      music: "tension",
      lines: () => [
        {
          stage: { center: { char: "rajesh", mood: L("Тихий смуток", "Quiet Sadness"), emote: "💧" } },
          speaker: "rajesh",
          text: L(
            "Раджеш сумно дивиться на мене й чемно вклоняється: «Шкода, професоре. Я думав, ви з тих, хто розуміє ціну вільної душі».",
            "Rajesh gazes at me with quiet sorrow and inclines his head politely: \"A pity, Professor. I had thought you, of all men, knew the price of an unchained conscience.\""
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // DR. RAJESH "RAJ" CHATTERJEE — CHAPTERS 3 TO 6
    // =========================================================================
    rajesh_ch_3: {
      chapter: () => L("Д-Р РАДЖЕШ «РАДЖ» • РОЗДІЛ 3: БЕНГАЛІЯ 1943 ТА УКРАЇНА 1933", "DR. RAJESH 'RAJ' • CH. 3: BENGAL 1943 & UKRAINE 1933"),
      bg: "boiler",
      music: "mountain_echoes",
      clearStage: true,
      lines: () => [
        {
          item: "frontline_radio",
          protagMood: L("Тривожне передчуття", "Heavy Silence"),
          text: L(
            "Пізня ніч у котельні Клави. Уперше за всю зиму я бачу д-ра Раджеша без жодного натяку на усмішку. Він сидить на перевернутому ящику під тьмяною лампою, тримаючи в тремтячих пальцях аркуш цигаркового паперу — нічне зведення індійської служби BBC, яке Клава записала для нього на коротких хвилях.",
            "Past midnight down in Klava's boiler room. For the first night all winter, not a trace of sunshine touches Dr. Rajesh's face. Sitting beneath a dim bulb, his tall shoulders slumped, he holds a thin sheet of onion-skin paper—a shortwave BBC India dispatch Klava transcribed for him an hour ago."
          )
        },
        {
          item: null,
          stage: { center: { char: "rajesh", mood: L("Біль за рідний край", "Grief for Bengal"), emote: "🕯️" } },
          speaker: "rajesh",
          text: L(
            "«Голод у Бенгалії, Петре... — голос Раджеша глухий і надтріснутий. — У селах під Міднапуром і на вулицях моєї рідної Калькутти помирають сотні тисяч людей. Врожай рису реквізували й вивезли під приводом воєнної оборони, човни у селян конфіскували, а колоніальні чиновники в Лондоні кажуть, ніби \"немає вільних кораблів для зерна\"».",
            "\"Famine across Bengal, Petro...\" Rajesh's deep voice cracks softly. \"Along the villages of Midnapore and right on the pavements of my own Calcutta, hundreds of thousands—millions—are starving. Wartime decrees requisitioned rice stocks and seized peasant riverboats, while officials in London claim no shipping can be spared for relief grain.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "За круглими окулярами блищить сльоза: «Там живе сестра моєї мами з трьома дітьми. А я за п'ять тисяч миль звідси п'ю гарячий чай і навіть не знаю, чи є в них сьогодні жменя рису...»",
            "A single tear catches behind his round spectacles: \"My mother's sister lives outside Midnapore with three small children. And here I sit five thousand miles away with hot tea in my hands, not knowing if they have a handful of rice tonight...\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха кровна спорідненість", "Unspoken Kinship"),
          text: L(
            "Я мовчки сідаю поруч із ним на холодну сходинку, дістаю з внутрішньої кишені піджака маленький згорнутий у хустинку вишитий комірець моєї мами з-під Полтави й кладу на долоню перед ним.",
            "Without a word I sit down beside him on the iron step, draw a small linen-wrapped relic from my inner breast pocket—my mother's embroidered collar from Poltava—and open it gently between us."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Весна тридцять третього року, Радже. Полтавщина, найродючіший чорнозем Європи. Зерно вивезли до останньої зернини за державними хлібозаготівлями, села оточили кордонами, а я сидів у Києві над підручниками й дізнався про смерть мами лише восени. Імперії говорять різними мовами й носять різні прапори — але коли вони морять голодом села, почерк у них завжди один».",
            "\"Spring of nineteen thirty-three, Raj. Poltava province—the richest black earth in Europe. Requisition brigades swept every last kernel of wheat, troops cordoned the railway stations, and I sat in Kyiv doing quantum integrals until autumn brought news my mother was gone in the Holodomor. Empires fly different flags and preach different creeds—yet when they starve villages, their handwriting is identical.\""
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Братерство крізь біль", "Shared Soul"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "Раджеш довго дивиться на червоно-чорні хрестики маминої вишивки, а тоді міцно, обома руками стискає моє плече: «Боже мій, Петре... То ось який біль ти носиш за своїми спокійними очима й жартами. Сьогодні вночі я не сам у цій темряві».",
            "Rajesh gazes for a long silent moment at my mother's faded red-and-black stitches, then grips my shoulder fiercely with both warm hands: \"My God, Petro... So that is the weight you carry behind your calm eyes and dry wit. Tonight I am not alone in the dark.\""
          )
        }
      ],
      choicePrompt: () => L("Як розділити цю ніч пам'яті з д-ром Раджешем?", "How do you stand beside Dr. Rajesh through this night of grief?"),
      choices: () => [
        {
          label: L("🕯️ Запалити дві свічки біля ікони в крипті — одну за Полтаву, одну за Бенгалію — і допомогти Клаві передати його звістку через Червоний Хрест", "🕯️ Light two candles together—one for Poltava, one for Bengal—and ask Klava to relay an urgent Red Cross inquiry via neutral wave"),
          tag: L("Раджеш +18💗 | Глибока спорідненість душ", "Rajesh +18💗 | Unbreakable Kinship"),
          effects: { affection: { rajesh: 18, klava: 4 }, dignity: 12, moral: 10, noRivalry: true },
          next: "rajesh_ch_3_end"
        },
        {
          label: L("💗 Залишитися поруч із ним до світанку, слухаючи його спогади про дитячі мусони й рисові поля над Гангом", "💗 Stay awake beside him until dawn, listening to every memory of his childhood monsoon villages along the Ganges"),
          tag: L("Раджеш +16💗 | Честь +10", "Rajesh +16💗 | Dignity +10"),
          effects: { affection: { rajesh: 16 }, dignity: 10, noRivalry: true },
          next: "rajesh_ch_3_end"
        }
      ]
    },

    rajesh_ch_3_end: {
      bg: "boiler",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "rajesh", mood: L("Світло крізь сльози", "Quiet Strength"), emote: "✨" } },
          speaker: "rajesh",
          text: L(
            "Коли світанкове світло пробивається у високе віконце, погляд Раджеша знову стає ясним і незламним: «Ми виживемо, Петре — і зробимо все, щоб наша наука більше ніколи не служила тим, хто морить людей голодом і страхом».",
            "As pale dawn touches the high transom glass, quiet resolve steadies Rajesh's gaze: \"We will endure, Petro—and ensure the work of our hands never serves men who rule through hunger and fear.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_4: {
      chapter: () => L("Д-Р РАДЖЕШ «РАДЖ» • РОЗДІЛ 4: МУСОННА АРФА КОСМІЧНИХ ПРОМЕНІВ", "DR. RAJESH 'RAJ' • CH. 4: THE MONSOON CLOUD-CHAMBER HARP"),
      bg: "lab",
      music: "mountain_echoes",
      clearStage: true,
      lines: () => [
        {
          stage: { left: { char: "rajesh", mood: L("Натхнення експериментатора", "Inspired Physicist"), emote: "✨" }, right: { char: "sofiya", mood: L("Зачарована посмішка", "Enchanted Smile"), emote: "🌸" } },
          speaker: "rajesh",
          text: L(
            "У бічному вівтарі нави Раджеш і Софія завершили дивовижний прилад: велику скляну камеру Вільсона, перерізану тонкими мідними струнами лічильника збігів. У блакитному промені прожектора треки космічних мюонів спалахують срібними краплями туману, відгукуючись м'яким мелодійним передзвоном реле!",
            "Inside the side chapel nave, Rajesh and Sofiya unveil a marvel: a wide glass Wilson cloud chamber strung with fine copper coincidence wires. Under a cyan collimated lamp, incoming cosmic-ray muons blossom into silver mist trails—each track chiming a soft musical relay tone!"
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Чистий захват", "Pure Delight"),
          text: L(
            "«Акустичний годоскоп збігів! Радже, це дозволить нам калібрувати нейтронний фон \"Бімби-1\" без жодного запуску активної зони!»",
            "\"An acoustic coincidence hodoscope! Raj, this lets us calibrate Bimba-1's background neutron flux with pinpoint precision without even pulsing the core!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Раджеш щасливо сміється, дивлячись на срібні нитки туману: «У Калькутті перша злива мусону падає на струни сарангі ось точно таким срібним дощем! Послухай, Петре — це співають зорі, які летіли до нас мільйони років крізь темряву!»",
            "Rajesh laughs with luminous joy as silver vapor threads bloom across the glass: \"In Calcutta the first June monsoon drops strike sarangi strings just like this! Listen, Petro—starlight that traveled a million years through darkness is singing inside our monastery!\""
          )
        }
      ],
      choicePrompt: () => L("Як використати мусонну камеру Вільсона д-ра Раджеша?", "How do you integrate Rajesh's cosmic-ray monsoon chamber?"),
      choices: () => [
        {
          label: L("✨ З'єднати її напряму з фазовим замком «Бімби-1» і залишитися вдвох слухати нічну музику космічних променів", "✨ Couple it directly to Bimba-1's phase calibration & stay late together listening to the starlight chimes"),
          tag: L("Раджеш +16💗 | Бімба +9%", "Rajesh +16💗 | Bimba +9%"),
          effects: { affection: { rajesh: 16, sofiya: 4 }, bimba: 9, noRivalry: true },
          next: "rajesh_ch_4_end"
        },
        {
          label: L("📋 Показати красивий передзвін інспекції, приховавши за ним наш таємний запобіжник потужності", "📋 Showcase the dazzling chimes to auditors while using its baseline to mask our safety governor"),
          tag: L("Раджеш +13💗 | Бімба +7% | Підозра -6%", "Rajesh +13💗 | Bimba +7% | Suspicion -6%"),
          effects: { affection: { rajesh: 13 }, bimba: 7, suspicion: -6, noRivalry: true },
          next: "rajesh_ch_4_end"
        }
      ]
    },

    rajesh_ch_4_end: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "rajesh", mood: L("Ніжний погляд", "Warm Gaze"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "У тиші порожньої нави кожен космічний промінь озветься тихою нотою між нашими плечима. Раджеш тихо шепоче: «Знаєш, Петре... мені здається, ці зорі летіли так далеко лише для того, щоб ми з тобою зустрілися тут».",
            "In the dim hush of the empty nave, cosmic tracks chime gentle notes between our shoulders. Rajesh murmurs softly: \"Sometimes, Petro, I suspect those stars traveled all this way simply so our paths would cross.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_5: {
      chapter: () => L("Д-Р РАДЖЕШ «РАДЖ» • РОЗДІЛ 5: ГІДНІСТЬ ПРОТИ ШАНТАЖУ", "DR. RAJESH 'RAJ' • CH. 5: DIGNITY AGAINST INTIMIDATION"),
      bg: "courtyard",
      music: "tension",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Холодна лють", "Protective Steel"),
          text: L(
            "На засніженому подвір'ї біля канцелярії приїжджий молодший уповноважений із області зухвало тицяє пальцем у груди Раджеша, вимагаючи пояснень за його запит до Міжнародного Червоного Хреста про родину в Бенгалії й глузуючи з його акценту.",
            "Out in the snowy cloister by the registry steps, a visiting regional security lieutenant jabs a gloved finger toward Rajesh's chest—mocking his accent and threatening him over the Red Cross family-tracing inquiry sent toward Bengal."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Величний спокій", "Unshakeable Dignity"), emote: "☀️" } },
          speaker: "rajesh",
          text: L(
            "Двометровий Раджеш навіть не кліпає — він дивиться на дрібного крикуна зверху вниз із такою спокійною, королівською гідністю учня Тагора й Ганді, що лейтенант сам ніяковіє: «Ви можете кричати на мій паспорт, громадянине лейтенант, але ви не маєте влади змусити мене ненавидіти у відповідь».",
            "Six-foot-three Rajesh doesn't flinch an inch—looking down with such serene, luminous Tagorean dignity that the shouting lieutenant falters: \"You have authority over my travel papers, Citizen Lieutenant, yet none whatever to make me answer cruelty with fear.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Полковницький криголам", "Colonel's Authority"),
          text: L(
            "Я миттєво стаю пліч-о-пліч із Раджешем. Із іншого боку вже крокує майор Валерія в темній шинелі НКВС. Як поставити нахабу на місце?",
            "In two strides I stand shoulder-to-shoulder beside Rajesh just as Major Valeria approaches along the arcade in her dark NKVD greatcoat. How do you shut the bully down?"
          )
        }
      ],
      choicePrompt: () => L("Як захистити д-ра Раджеша перед обласним чиновником?", "How do you defend Dr. Rajesh before the visiting official?"),
      choices: () => [
        {
          label: L("🔥 Стати перед ним стіною: «Д-р Чаттерджі — провідний фізик проєкту Першого главку. Ще слово — і будете пояснювати зрив графіка особисто майору Вороновій!»", "🔥 Step squarely beside him: 'Dr. Chatterjee is essential First Directorate faculty. Delay his shift one minute more and answer directly to Major Voronova!'"),
          tag: L("Раджеш +17💗 | Підозра -5% | Честь +10", "Rajesh +17💗 | Suspicion -5% | Dignity +10"),
          effects: { affection: { rajesh: 17, valeria: 4 }, suspicion: -5, dignity: 10, noRivalry: true },
          next: "rajesh_ch_5_end"
        },
        {
          label: L("📋 Спокійно пред'явити підписаний дозвіл на листування через дипломатичний канал і провести Раджеша пити гарячий чай", "📋 Present the countersigned diplomatic mail protocol with icy calm & walk Rajesh inside for hot chai"),
          tag: L("Раджеш +14💗 | Підозра -7%", "Rajesh +14💗 | Suspicion -7%"),
          effects: { affection: { rajesh: 14 }, suspicion: -7, noRivalry: true },
          next: "rajesh_ch_5_end"
        }
      ]
    },

    rajesh_ch_5_end: {
      bg: "lab",
      music: "summer",
      lines: () => [
        {
          stage: { center: { char: "rajesh", mood: L("Глибока ніжність", "Radiant Tenderness"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "Коли лейтенант ретирується, а Клава ще й шепоче, що через Тегеран надійшла звістка — тітка Раджеша й діти живі! — Раджеш підхоплює мене в такі теплі богатирські обійми, що я ледь не гублю логарифмічну лінійку: «Вони живі, Петре! І ти стояв за мене, мов рідний!»",
            "As the lieutenant retreats—and Klava slips out to whisper a Tehran Red Cross relay just confirmed Rajesh's aunt and cousins survived!—Rajesh sweeps me into an embrace so warm my feet nearly leave the flagstones: \"They're alive, Petro! And you stood beside me without blinking!\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_6: {
      chapter: () => L("Д-Р РАДЖЕШ «РАДЖ» • РОЗДІЛ 6: ДЕ ХУГЛІ ЗУСТРІЧАЄТЬСЯ З ДНІПРОМ", "DR. RAJESH 'RAJ' • CH. 6: WHERE THE HOOGHLY MEETS THE DNIPRO"),
      bg: "barracks",
      music: "mountain_echoes",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Тепле світло свічки", "Candlelit Stillness"),
          text: L(
            "Тихий вечір у маленькій кімнатці Раджеша, де пахне сандалом, кардамоном і старим папером. На столі перед двома склянками масала-чаю лежить аркуш, на якому його каліграфічним почерком переплелися бенгальська в'язь і українська кирилиця — він вивчив українські літери спеціально, щоб перекласти для мене вірш Тагора.",
            "Quiet candlelit evening inside Rajesh's small study alcove, fragrant with green cardamom and cedar. Between two steaming chai glasses lies a sheet where flowing Bengali script intertwines with careful Ukrainian Cyrillic—letters he secretly practiced for weeks to translate a Tagore love poem directly into my mother tongue."
          )
        },
        {
          stage: { center: { char: "rajesh", mood: L("Щире кохання", "Luminous Devotion"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "«*Нескінченний час ти й я пливли в одному потоці світла...* — тихо, з м'яким і зворушливим акцентом читає Раджеш українською, а тоді бере мої долоні у свої великі теплі руки. — Я об'їхав пів світу, Петре, шукаючи місце, де розум і серце говорять однією правдою».",
            "\"*Across endless time you and I have drifted upon one stream of light...*\" Rajesh reads softly in accented, heartfelt Ukrainian, before folding both my hands inside his large, warm palms. \"I crossed half the earth looking for a place where intellect and heart speak one language, Petro.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "«Я знайшов його не в імперіях і не в академіях — я знайшов його в тобі. Коли відкриються кордони цієї війни, чи дозволиш ти моєму літу завжди зігрівати твоє життя — чи під каштанами Києва, чи над вечірніми водами Калькутти?»",
            "\"I found it in neither empire nor academy—I found it in you. When the borders of this war open at last, will you let my summer walk beside you for all our years—whether beneath Kyiv's chestnuts or along Calcutta's riverbanks?\""
          )
        }
      ],
      choicePrompt: () => L("Відповісти на глибоке й світле зізнання д-ра Раджеша?", "How do you answer Dr. Rajesh's luminous confession?"),
      choices: () => [
        {
          label: L("💗 Пригорнутися до його теплого плеча: «Від Дніпра до Хуглі — моє серце завжди вдома поруч із тобою, Радже».", "💗 Lean into his warm embrace: 'From the Dnipro to the Hooghly—my heart is home wherever you are, Raj.'"),
          tag: L("Раджеш +22💗 | Серця поєднано!", "Rajesh +22💗 | Heart-Bond Sealed!"),
          effects: { affection: { rajesh: 22 }, dignity: 10, flags: { rajeshConfessed: true }, noRivalry: true },
          next: "rajesh_ch_6_love"
        },
        {
          label: L("☀️ Обійняти його з глибокою братерською любов'ю: «Ти — мій найдорожчий друг і сонце цієї зими на все життя, Радже».", "☀️ Embrace him with deep lifelong gratitude: 'You will forever be my dearest brother-in-science and light of this winter, Raj.'"),
          tag: L("Раджеш +8💗 | Вічне братерство", "Rajesh +8💗 | Lifelong Kinship"),
          effects: { affection: { rajesh: 8 }, bimba: 6, noRivalry: true },
          next: "rajesh_ch_6_friend"
        }
      ]
    },

    rajesh_ch_6_love: {
      bg: "barracks",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "rajesh", mood: L("Сяйво двох сонць", "Radiant Bliss"), emote: "💗" } },
          speaker: "rajesh",
          text: L(
            "Обійми Раджеша теплі, мов травневий вечір після грози, а його тихий голос тремтить від щастя біля моєї скроні: «Тоді жоден сніг у світі більше ніколи не розлучить наші дві річки, мій коханий Петре».",
            "Rajesh's embrace feels as warm as May twilight after monsoon rain, his voice trembling softly with joy against my temple: \"Then not all the snows on earth shall ever part our two rivers again, my beloved Petro.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    rajesh_ch_6_friend: {
      bg: "barracks",
      music: "summer",
      lines: () => [
        {
          stage: { center: { char: "rajesh", mood: L("Шляхетна теплота", "Noble Warmth"), emote: "☀️" } },
          speaker: "rajesh",
          text: L(
            "Раджеш посміхається так само світло й щиро, піднімаючи склянку пряного чаю: «Дружба двох вільних душ — священний дар, Петре! За Київ і Калькутту!»",
            "Rajesh smiles as brightly and generously as ever, raising his cardamom chai glass: \"True kinship between free minds is sacred, Petro! To Kyiv and Calcutta!\""
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();
