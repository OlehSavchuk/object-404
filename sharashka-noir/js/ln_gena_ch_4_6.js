// FULL NOVELLA-LENGTH LAB CHAPTERS 4–6: ASPIRANT GENA PYATAKOV
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    gena_ch_4: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 4: СІРИЙ КОНВЕРТ У БАРАЧНІЙ ПЕЧІ", "ASPIRANT GENA • CH. 4: THE GREY ENVELOPE IN THE BARRACKS STOVE"),
      bg: "barracks",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Крижана настороженість", "Frostbitten Vigilance"),
          text: L(
            "Січнева завірюха січе в подвійні шибки барака сухою крижаною крупою, немов хтось сипле сіль із монастирських дахів. Повертаючись пізно з вечірньої звірки журналів із зошитами під пахвою, я затримуюся в неопалюваних кам'яних сінях — за вішаками з мокрими бушлатами звучить масний, самовдоволений баритон московського ревізора академіка Крутова.",
            "A deep January blizzard lashes dry ice pellets against the double storm panes of the dormitory, rattling like coarse salt cast down from the monastery roofs. Returning late from evening log verification with calculation notebooks tucked under my arm, I halt in the unheated stone vestibule—behind the racks of damp greatcoats purrs the oiled, self-satisfied baritone of visiting Moscow inspector Academician Krutov."
          )
        },
        {
          stage: { right: { char: "krutov", mood: L("Лисяча поблажливість", "Unctuous Patronage"), emote: "🕶️" } },
          speaker: "krutov",
          text: L(
            "«Подумайте тверезо, товаришу П'ятаков, — Крутов поправляє окуляри на переніссі, а його гладенько зализане чорне волосся лисніє під тьмяною лампочкою сіней. — Двадцять три роки, бездоганна анкета, світла голова — і ви марнуєте молодість у цій сніговій глушині серед політично скомпрометованих в'язнів!»",
            "\"Think soberly about your future, Comrade Pyatakov,\" Krutov murmurs, adjusting his spectacles while his slicked-back black hair gleams beneath the dim vestibule bulb. \"Twenty-three years old, an unblemished dossier, a razor-sharp mind—and here you are squandering your youth in this snowbound backwater among politically compromised prisoners!\""
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Напружена скутість", "Wary Stillness"), emote: "❄️" }, right: { char: "krutov", mood: L("Оцінювальний прищур", "Calculating Squint"), emote: "📁" } },
          speaker: "gena",
          text: L(
            "Гена стоїть біля примерзлого одвірка у своєму потертому светрі з чорнильними плямами на манжетах; під скуйовдженим русявим чубом ясно-сірі з блакиттю очі дивляться прямо й насторожено: «Я працюю над нейтронною решіткою там, куди мене скерував комітет, товаришу академіку. Чого саме Москва хоче від молодшого аспіранта?»",
            "Gena stands stiffly beside the frost-rimmed doorjamb in his threadbare sweater with ink-stained cuffs, bright blue-grey eyes steady and guarded beneath tousled sandy-blonde hair: \"I work on the neutron lattice wherever the Committee assigns me, Comrade Academician. What exactly does Moscow want from a junior aspirant?\""
          )
        },
        {
          speaker: "krutov",
          text: L(
            "Крутов озирається на порожні сходи й стишує голос до довірливого шепоту, постукуючи цупким сірим конвертом об шкіряний портфель: «До осені в моєму московському інституті звільняється ставка старшого наукового співробітника. Окрема кімната біля Калузької застави, пайок першої категорії, захист дисертації без черги».",
            "Glancing toward the empty stairwell, Krutov lowers his voice to an intimate bureaucratic purr and taps a stiff grey envelope against his leather briefcase: \"By autumn a senior research fellowship opens at my Moscow institute. A private room pass off Kaluzhskaya Gate, first-category provisioning, and an expedited dissertation defense.\""
          )
        },
        {
          speaker: "krutov",
          text: L(
            "Він вкладає сірий конверт просто в Генину долоню, мов милостиню: «Умова суто патріотична — раз на тиждень передавати моєму фельд'єгерю листок технічного спостереження. Не грубі доноси, боронь Боже, а точні нотатки: коли в'язень Болбочан чи старий Бергер дозволяють собі космополітичний скепсис, сумнівні наближення або салонну фронду».",
            "He presses the grey envelope squarely into Gena's palm like poisoned alms: \"Only one patriotic condition attaches—hand my courier a confidential Weekly Technical Observation Slip every Friday. Nothing vulgar, heaven forbid; simply precise notes whenever prisoner-chief Bolbochan or old Prof. Berger indulges in cosmopolitan skepticism, unauthorized shortcuts, or defeatist salon irony.\""
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Кам'яна щелепа", "Locked Jaw"), emote: "⚡" } },
          speaker: "gena",
          text: L(
            "З тіні за колоною я бачу, як під Гениною щокою зводиться жовно, а пальці біліють на краю сірого паперу. Не вклонившись і не подякувавши високому гостю, хлопець глухо вимовляє: «Я уважно вивчу бланк сьогодні вночі», — і різко розвертається до барачних дверей, перш ніж Крутов встигає поплескати його по плечу.",
            "From the shadow behind the stone pilaster I see a muscle jump hard along Gena's jaw while his knuckles whiten on the grey stationery. Neither bowing nor thanking the plenipotentiary, he answers in a flat, gravel-rough voice—\"I will examine the blank carefully tonight\"—and pivots through the dormitory door before Krutov can pat his shoulder."
          )
        },
        {
          clearStage: true,
          protagMood: L("Тяжкі роздуми", "Heavy Silence"),
          text: L(
            "Я безшумно відступаю за ріг коридору, даючи хлопцеві простір перевести дух наодинці. Увесь вечір після відбою, коли тридцять виснажених фізиків западають у важкий сон під сірими солдатськими ковдрами, я лежу з розплющеними очима й думаю, чим стане цей московський ключ для двадцятитрирічного сироти, за якого в цілому світі нікому заступитися.",
            "I slip silently back around the corridor bend, giving the boy room to breathe unobserved. Long after lights-out, while thirty exhausted scientists sink into leaden sleep beneath rough grey blankets, I lie awake staring at the timber rafters, wondering what Moscow's golden key looks like to a twenty-three-year-old orphan with no patron on earth to shield him."
          )
        },
        {
          stage: { right: { char: "ostap", mood: L("Сонне бурмотіння", "Asleep Under Greatcoat"), emote: "💤" } },
          text: L(
            "Опівночі барак остаточно затихає; через вузький прохід професор Остап крізь сон бурмоче половину латинської назви якоїсь карпатської папороті й глибше натягує латану шинель на підборіддя. Лише чавунна пічка-буржуйка в кінці проходу дихає густим жовтогарячим жаром на мострі з грубих дощок.",
            "By midnight the barracks settles into deep winter stillness; across the narrow aisle old Prof. Ostap mutters half a Latin binomial for some Carpathian fern in his sleep and tugs his patched greatcoat tighter under his chin. Only the cast-iron potbelly stove at the end of the row breathes deep orange light across the scrubbed pine floorboards."
          )
        },
        {
          music: "crisis",
          stage: { center: { char: "gena", mood: L("Біла лють", "White-Knuckled Fury"), emote: "🔥" }, right: null },
          text: L(
            "Дошка ледь чутно рипить біля мого узголів'я: у вовняних шкарпетках, без чобіт, переді мною стоїть Гена. Його русяве волосся розкуйовджене, в руках затиснутий розпечатаний сірий конверт спецчастини, а очі в багряному відсвіті печі палахкотять не ваганням і не торгом — а сухою, тремтячою від образи люттю.",
            "A floorboard whispers beside my bunk, and there stands Gena shoeless in his coarse wool socks. His sandy-blonde hair is wildly rumpled, his fist crushed white around an unsealed Special Section grey envelope, and his eyes blaze in the ember glow—not with bargaining or doubt, but with dry, trembling fury."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Зібрана тиша", "Protective Composure"),
          text: L(
            "Не кажучи ні слова, я підводжуся, накидаю піджак на плечі й жестом кличу його на низьку цегляну приступку біля самої буржуйки. «Говори нижче тяги в димарі, Гено, — шепочу я, перевіривши, що Остап рівно дихає. — Залізні труби в шарашці розносять голоси майже так само справно, як портфелі академіка Крутова».",
            "Rising noiselessly, I drape my jacket across my shoulders and motion him over to the low brick bench beside the cast-iron stove. \"Keep your voice below the chimney draft, Gena,\" I murmur after checking Ostap's steady breathing. \"Iron flues in a sharashka carry syllables almost as reliably as Academician Krutov's briefcases.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Зціплені зуби", "Scalded Indignation"), emote: "📄" } },
          speaker: "gena",
          text: L(
            "Сівши біля дверцят печі, Гена тицяє мені в руки розгорнутий бланк так різко, наче казенний папір обпікає йому пальці: «Прочитайте це, Петре... Петре Миколайовичу! Цей напахчений московський щур подивився на мої штопані лікті й вирішив, що дитбудинківського хлопця з Дніпра можна купити за ордер на кімнату й талон до їдальні!»",
            "Perching beside the stove grate, Gena thrusts the unfolded blank into my hands as though the official stationery blistered his skin: \"Read it, Petro—Dr. Bolbochan! That pomaded Moscow rat looked once at my darned elbows and decided a state-orphanage boy from Dnipro could be purchased for an apartment voucher and a dining coupon!\""
          )
        },
        {
          protagMood: L("Гірка впізнаваність", "Grim Recognition"),
          text: L(
            "Я повертаю цупкий сірий аркуш до вогню: графлені колонки «Дата», «Виявлені ідеологічні та методологічні відхилення», «Підпис спостерігача», а в кутку олівцем уже виведений особистий шифр Крутова. Точно такими акуратними папірцями у тридцять восьмому році мого вчителя Михайла Кравчука виштовхали з київської кафедри на колимський етап.",
            "I tilt the stiff grey sheet toward the firelight: ruled columns for *Date*, *Observed Ideological and Methodological Deviations*, and *Observer Signature*, already marked in the corner with Krutov's penciled routing cipher. It is the exact breed of tidy paper that drove my teacher Mykhailo Kravchuk from his Kyiv lectern into a Kolyma transit column in thirty-eight."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я дивлюся просто в його розширені очі й навмисне тримаю тон кришталево сухим: «Перш ніж зробити незворотний крок, порахуй граничні умови як фізик, Гено. Крутов сидить у вченій раді міністерства — якщо ти плюнеш у його простягнуту руку, він поховає твій захист і згноїть тебе лаборантом на вічній мерзлоті».",
            "Meeting his blazing eyes, I keep my voice deliberately measured and unsentimental: \"Before you take an irreversible step, Gena, evaluate the boundary conditions like a physicist. Krutov sits on the Ministerial Review Council; spit into his outstretched hand and he can bury your thesis defense and strand you on permafrost rations for a decade.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Уражена честь", "Wounded Fierceness"), emote: "💔" } },
          speaker: "gena",
          text: L(
            "Гена здригається так, наче моя обережність вдарила його болючіше за пропозицію ревізора: «Невже ви бодай на секунду припустили, що я зважував ціну?! — гаряче шепоче він, нахиляючись так близько, що я бачу тонкий дитячий шрам над його бровою. — Коли мене привезли сюди восени, я був дурним півнем, який кричав біля дошки, бо боявся бути ніким».",
            "Gena flinches as though my caution cut deeper than the inspector's bribe: \"Did you think for one single second that I weighed his price?!\" he whispers fiercely, leaning so close in the stove glow that I can trace the faint childhood scar above his eyebrow. \"When I arrived here in autumn, I was an arrogant fool shouting at chalkboards because I was terrified of being nobody.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Голос його зривається на хрипкий шепіт, у якому більше немає жодної краплі колишньої бравади: «Ви могли розчавити мене перед усією залою того першого вечора, а натомість дали другу крейду й навчили мислити чесно. І Крутов гадає, що я продам вас і Льва Соломоновича на новий строк, аби пити чай біля Калузької застави?!»",
            "His voice drops into a rough, unarmored rasp stripped clean of every trace of old bravado: \"You could have crushed me before the whole hall that first evening—instead you handed me a second piece of chalk and taught me how to think cleanly. And Krutov imagines I would sell you and Lev Solomonovich into another camp sentence just to sip tea off Kaluzhskaya Gate?!\""
          )
        },
        {
          music: "tender",
          speaker: "bolbochan",
          protagMood: L("Глибока зворушеність", "Fierce Tenderness"),
          text: L(
            "Під ребрами раптом стискається щось гаряче й гостро-захисне — почуття, якого ув'язненому київському теоретикові за всіма правилами виживання мати не годиться, але від якого я не зрікся б і під трибуналом. «Збав три децибели, мій дорогий вогнемете, — тихо кажу я, ледь усміхаючись у вуса, — інакше професор Остап прокинеться й виправить нам дикцію».",
            "Something hot and fiercely protective tightens behind my ribs—an attachment no imprisoned Kyiv gentleman has any prudent business permitting himself, yet one I would not renounce before a tribunal. \"Drop three decibels, my dear firebrand,\" I murmur softly, a faint smile touching my mustache, \"or Prof. Ostap will wake and grade our diction.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Оголена щирість", "Unarmored Honesty"), emote: "🕯️" } },
          speaker: "gena",
          text: L(
            "Гена преривчасто видихає, плечі його трохи опускаються, а кутик губ здригається у відповідь на мій спокій: «Я виріс у казенних спальнях, де старші хлопці здавали товаришів вихователям за додатковий черпак гречки. Коли я вивчив вищу математику, я поклявся собі: рівняння не брешуть і не стають на коліна — і я перед людьми в бріоліні на коліна не стану».",
            "Gena lets out a jagged breath, his taut shoulders dropping an inch as the corner of his mouth twitches in answer to my calm: \"I grew up in state dormitories watching older boys trade their bunkmates to wardens for an extra ladle of buckwheat. The day I learned calculus, I swore an oath—equations don't lie and don't kneel, and neither will I to men in hair pomade.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Він забирає з моїх колін сірий бланк, залізним кочержиком підважує чавунні дверцята буржуйки й кладе крутовський папір просто на розжарене березове вугілля. Три удари серця казенні графи чорніють по краях, спалахують шафрановим полум'ям і розсипаються невагомим сріблястим попелом.",
            "Reaching gently across my knee, he retrieves the grey observation blank, hooks open the heavy cast-iron stove door with the poker, and lays Krutov's form straight onto the glowing birch coals. For three heartbeats the ruled bureaucratic columns curl black at the edges, flare sharp saffron, and collapse into weightless silver ash."
          )
        },
        {
          text: L(
            "У короткому спалаху вогню, перш ніж дверцята зачиняються, Гена здається водночас набагато дорослішим за свої двадцять три і беззахисно юним — із чорнильною цяткою на зап'ясті та ясними очима, зверненими до мене з такою відданою довірою, від якої перехоплює подих. За проходом Остап мирно зітхає уві сні, навіть не відаючи, яку державну зраду проти кар'єризму щойно скоєно за шість кроків від його чобіт.",
            "In that brief flare of firelight before the iron door clicks shut, Gena looks both years older than twenty-three and heartbreakingly young—an ink smudge still marking his wrist, his clear eyes lifted to mine with a fierce, unguarded devotion that steals my breath. Across the aisle Ostap sighs peacefully in his sleep, oblivious to the mutiny against Moscow careerism just consummated six paces from his boots."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Холодний розрахунок стратега", "Strategist's Precision"),
          text: L(
            "«Блискуче термодинамічне перетворення, — сухо шепочу я, проводжаючи поглядом останню іскру в димарі. — Проте відвага без щита — це лише зручна мішень для канцелярії, а завтра о дев'ятій ранку Крутов неодмінно запитає, де подівся твій сірий конверт».",
            "\"A splendid thermodynamic conversion,\" I whisper dryly, watching the final spark vanish up the flue. \"Still, courage without a shield is merely target practice for chancery clerks—and at nine tomorrow morning Krutov will inevitably ask why your grey envelope failed to materialize.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тривога за вчителя", "Protective Worry"), emote: "🛡️" } },
          speaker: "gena",
          text: L(
            "Гена кліпає віями, і на мить у його погляді пробігає тінь практичного страху — але не за себе, з раптовим щемом розумію я, а за те, щоб його зухвалість не накликала ревізорську помсту на мене й Бергера: «Я скажу йому, що впустив конверт у замет біля їдальні, або прямо в очі заявлю, що я фізик, а не писар оперуповноваженого...»",
            "Gena blinks, and for half a heartbeat practical dread crosses his face—not for himself, I realize with a sudden ache, but lest his defiance bring the inspector's wrath crashing down upon Berger and me: \"I'll tell him I dropped it in the snowdrift outside the canteen, or tell him straight to his spectacles that I'm a physicist, not an operative's clerk—\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я підіймаю палець, зупиняючи цю атаку легкої кавалерії на кулемети: «Жодної мелодрами ти йому не скажеш, хлопче. Залиш московське марнославство мені — на нашій шахівниці вже стоять усі фігури, щоб академік Крутов поїхав геть і не посмів торкнутися жодної волосини на твоїй впертій русявій голові».",
            "I raise one finger to halt this cavalry charge against machine guns: \"You will deliver no such melodrama, my boy. Leave Moscow's vanity to me—every piece is already on our board to ensure Academician Krutov departs empty-handed without daring to touch a single hair on that stubborn sandy head of yours.\""
          )
        }
      ],
      choicePrompt: () => L("Як відповісти на відвагу Гени й захистити його від помсти Крутова?", "How do you honor Gena's defiance and shield him from Krutov's retaliation?"),
      choices: () => [
        {
          label: L("Обняти Гену за плече біля вогню й поклястися, що ніхто з Москви його не зачепить, прикривши його наказом про режимну таємницю.", "Pull Gena close by the shoulder beside the glowing coals and swear nobody in Moscow will touch him while you draw breath."),
          tag: L("Гена +12💗 | Підозра -4 | Гідність +9", "Gena +12💗 | Suspicion -4 | Dignity +9"),
          effects: { affection: { gena: 12 }, suspicion: -4, dignity: 9, moral: 7, noRivalry: true },
          next: "gena_ch_4_a"
        },
        {
          label: L("Скласти разом із професором Бергером математичний контрмеморандум, який завчасно позбавить Крутова важелів тиску на Гену.", "Draft a watertight mathematical counter-memo with Prof. Berger that preemptively neutralizes Krutov's leverage over Gena."),
          tag: L("Гена +10💗 | Лев +4 | Бімба +6% | Підозра -5", "Gena +10💗 | Lev +4 | Bimba +6% | Suspicion -5"),
          effects: { affection: { gena: 10, lev: 4 }, bimba: 6, suspicion: -5, noRivalry: true },
          next: "gena_ch_4_b"
        },
        {
          label: L("Холодно запропонувати Гені годувати Крутова дрібними вигаданими плітками, щоб використати хлопця як подвійного пішака.", "Coldly suggest Gena feed Krutov trivial fake gossip so you can use Gena as a double-agent pawn."),
          tag: L("Гірка образа Гени (-9💗 | Образа +1)", "Bitter Disillusionment (-9💗 | Resentment +1)"),
          effects: { affection: { gena: -9 }, resentment: { gena: 1 }, suspicion: -3, moral: -8, noRivalry: true },
          next: "gena_ch_4_c"
        }
      ]
    },

    gena_ch_4_a: {
      bg: "barracks",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Трепетне тепло", "Startled Warmth"), emote: "💗" } },
          speaker: "bolbochan",
          text: L(
            "Я кладу важку теплу долоню на його худе плече під старим светром і м'яко притягую хлопця ближче до себе біля розжареної буржуйки. «Послухай мене уважно, Гено: доки я дихаю в цих стінах, ні Крутов, ні жодна московська канцелярія не покладе на тебе пазурів».",
            "I rest a steady, warm hand over his lean shoulder beneath the worn wool sweater and draw him gently close against my side by the glowing stove. \"Listen to me carefully, Gena: so long as I draw breath inside these walls, neither Krutov nor any Moscow chancery will ever lay a claw on you.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я стиха пояснюю йому бездоганний юридичний хід: о сьомій ранку я внесу його прізвище до особистого реєстру полковника Бубнова як єдиного оператора секретного стенда подвійного допуску. За режимом об'єкта будь-яке приватне листування такого оператора із зовнішнім цивільним академіком стає підсудним порушенням таємниці для самого Крутова.",
            "Quietly I lay out an airtight procedural shield: at seven sharp I will register him directly under Colonel Bubnov's classified seal as sole operator of the dual-clearance calibration rig. Under Special Object regulations, soliciting private correspondence from that post constitutes an indictable secrecy breach by Krutov himself."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тиха відданість", "Aching Devotion"), emote: "🕯️" } },
          text: L(
            "Гена не відсторонюється ні на міліметр — навпаки, його напружене плече довірливо прихиляється до мого боку, а пальці з чорнильною цяткою несміливо стискають край мого рукава. У червоному світлі вугілля я чую, як вирівнюється його глибоке, зігріте дихання.",
            "Gena doesn't pull back a millimeter—instead, his taut shoulder leans trustingly into mine, while his ink-stained fingers shyly brush and hold the cuff of my coat sleeve. In the deep amber glow of the coals, I feel his ragged breathing finally steady."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«За двадцять три роки ніхто ще не ставав між мною і вовками, Петре Миколайовичу, — ледь чутно шепоче він, підводячи на мене ясні синьо-сірі очі. — Тільки пообіцяйте, що дозволите й мені стояти за вашою спиною так само твердо».",
            "\"In twenty-three years nobody has ever stepped between me and the wolves, Petro Mykolaiovych,\" he whispers barely above the crackle of the embers, lifting bright blue-grey eyes to mine. \"Just promise you'll let me stand guard at your back every bit as fiercely.\""
          )
        },
        {
          clearStage: true,
          text: L(
            "Наступного ранку, побачивши сургучеву печатку спецрежиму Бубнова навпроти прізвища П'ятакова, академік Крутов блідне за скельцями окулярів, проковтує своє запитання про сірий конверт і ще до обіду від'їжджає до Москви ні з чим.",
            "When Academician Krutov spots Bubnov's red wax secrecy seal beside Pyatakov's name the next morning, he pales behind his spectacles, swallows every question about the missing grey envelope, and boards his Moscow sleigh before noon empty-handed."
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_4_b: {
      bg: "lab",
      music: "lab",
      lines: () => [
        {
          stage: { left: { char: "gena", mood: L("Зібраний азарт", "Focused Resolve"), emote: "📐" }, right: { char: "lev", mood: L("Тонка посмішка", "Wry Appreciation"), emote: "✒️" } },
          speaker: "bolbochan",
          text: L(
            "На світанку ми втрьох збираємося біля робочого столу професора Бергера: за моїм задумом ми складаємо офіційне технічне доповнення, де розрахунки Гени делікатно виправляють фатальну похибку перерізу в власній московській монографії Крутова за сорок п'ятий рік — із чемною припискою, що поправка залишиться внутрішньою, доки П'ятаков невідривно працює в нашій групі.",
            "At dawn the three of us gather around Prof. Berger's drafting desk to compose a razor-edged technical addendum: Gena's lattice derivations politely patch an embarrassing cross-section error in Krutov's own 1945 Moscow monograph—noting urbanely that the correction need never be published externally so long as Aspirant Pyatakov remains undisturbed in our unit."
          )
        },
        {
          speaker: "lev",
          text: L(
            "Лев Соломонович з насолодою підписує аркуш каліграфічним пером і тепло дивиться на Гену поверх окулярів: «Бачите, юначе, у школі Михайла Кравчука диференціальне рівняння інколи захищає надійніше за полк піхоти. Ви сьогодні склали іспит не лише з фізики, а й з людської порядності».",
            "Lev Solomonovich signs the sheet with exquisite fountain-pen calligraphy and beams warmly over his spectacles at Gena: \"Observe, young man—in Mykhailo Kravchuk's Kyiv school, a well-aimed differential equation occasionally shields better than an infantry regiment. Last night you passed an examination far harder than mathematical physics.\""
          )
        },
        {
          stage: { left: { char: "gena", mood: L("Прихований захват", "Quiet Pride"), emote: "✨" }, center: { char: "krutov", mood: L("Перелякана пиха", "Cornered Pomposity"), emote: "💦" }, right: { char: "lev", mood: L("Лагідна незворушність", "Serene Calm"), emote: "📜" } },
          speaker: "krutov",
          text: L(
            "Коли о дев'ятій ранку Крутов розгортає течку, йому вистачає тридцяти секунд, щоб оцінити оксамитовий мат: будь-яка спроба зачепити П'ятакова миттєво винесе його власну наукову ганьбу на стіл Спецкомітету. Прокашлявшись, ревізор сухо бурмоче про «зразкову згуртованість колективу» й жодним словом не згадує вечірній конверт.",
            "Opening the morning dossier at nine sharp, Krutov requires barely thirty seconds to recognize velvet checkmate: touching Pyatakov would lay his own flawed monograph straight onto the Special Committee's table. Clearing his throat stiffly, the inspector mutters praise for our \"exemplary collective cohesion\" and never mentions the grey envelope once."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Сяючий погляд", "Radiant Gratitude"), emote: "🌟" }, left: null, right: null },
          speaker: "gena",
          text: L(
            "Щойно за московським гостем зачиняються дубові двері, Гена підходить до моєї катедри з очима, які світяться тихим захватом: «Ви навіть не підвищили голосу, Петре Миколайовичу, а він відступив, мов школяр перед дошкою. Я все життя вчитимуся у вас так тримати удар».",
            "The instant the oak doors close behind our Moscow visitor, Gena steps beside my lectern with bright blue-grey eyes shining in undisguised awe: \"You never raised your voice by half a tone, Petro Mykolaiovych, yet he retreated like an unprepared schoolboy. I want to spend my whole life learning how you hold a line like that.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_4_c: {
      bg: "barracks",
      music: "noir",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Крижаний шок", "Stunned Disbelief"), emote: "🥶" } },
          speaker: "bolbochan",
          text: L(
            "«Дарма ти спалив папір гарячково, Гено, — холодно відповідаю я, дивлячись на пригасле вугілля. — Завтра попроси в Крутова новий бланк і годуй Москву нешкідливою половою про розлитий цикорій та суперечки за логарифмічні лінійки. Мені знадобиться свій пішак у його звітах».",
            "\"Burning that sheet in a fit of theater was premature, Gena,\" I reply coolly, watching the dying coals. \"Ask Krutov for a fresh form tomorrow and feed Moscow harmless chaff about spilled chicory and slide-rule squabbles. Having my own double-agent pawn inside his reports could prove exceedingly useful.\""
          )
        },
        {
          text: L(
            "Живе тепло витікає з Гениних очей так стрімко, немов хтось хлюпнув у розжарену піч крижаної колодязної води. Він повільно підводиться з цегляної приступки й осмикує забруднені чорнилом манжети светра на зап'ястях.",
            "Every trace of living warmth drains from Gena's blue-grey eyes as though someone flung icy well water straight onto the stove embers. Slowly he rises from the low brick bench, tugging his ink-stained sweater cuffs down over his wrists."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Зраджена довіра", "Bruised Dignity"), emote: "🥀" } },
          speaker: "gena",
          text: L(
            "«Я прийшов до вас опівночі, бо хотів залишитися чистою людиною перед єдиним вченим, якого поважав, — тихо й рівно каже він, відступаючи в темний прохід між нарами. — А не для того, щоб ви зробили з мене стукача вищого ґатунку».",
            "\"I came to your bunk at midnight because I wanted to keep my hands clean before the one scientist I truly admired,\" he says quietly, retreating into the dark aisle between the bunks, \"not to be broken in as a cleverer breed of informer.\""
          )
        },
        {
          clearStage: true,
          text: L(
            "Вранці Гена самотужки сухо заявляє Крутову, що не має жодних зауважень поза чистою математикою; ревізор з обережності відступає, але між моїм столом і катедрою аспіранта на багато днів лягає тонкий січневий іній.",
            "Next morning Gena flatly informs Krutov on his own that he possesses zero observations outside pure mathematics; the cautious Academician drops the matter, yet a thin January frost lingers between the aspirant's desk and mine for days."
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_5: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 5: ЗОРІ ПІД КУПОЛОМ І КИЇВСЬКІ КАШТАНИ", "ASPIRANT GENA • CH. 5: CUPOLA STARS & PRE-WAR CHESTNUTS OF KYIV"),
      bg: "lab",
      music: "nich_misiachna",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Ясна зимова втома", "Luminous Winter Fatigue"),
          text: L(
            "Чотирнадцять годин безперервного градуювання лічильників збігів на тлі космічного випромінювання висушили головну наву до тихого потріскування трубок Гейгера-Мюллера. За високими стрілчастими вікнами лютневий антициклон вимів уральське небо до дзвінкої, кришталевої чорноти.",
            "Fourteen straight hours calibrating coincidence counters against high-altitude cosmic-ray background have hushed the monastery nave down to the dry tick of Geiger-Müller tubes. Beyond the tall lancet windows, a fierce February anticyclone has swept the Ural night sky down to ringing, crystal black."
          )
        },
        {
          stage: { left: { char: "rajesh", mood: L("Тепла похвала", "Warm Approval"), emote: "☕" }, right: { char: "gena", mood: L("Скромний рум'янець", "Bashful Pride"), emote: "✏️" } },
          speaker: "rajesh",
          text: L(
            "Доктор Раджеш Чаттерджі розминає втомлені плечі над журналом осцилографа й лагідно всміхається Гені: «Мушу засвідчити диво, Петре: наш юний колега за цілий день не скоротив жодного інтеграла мертвого часу навмання. Такої терплячої точності я не бачив і в Кембриджі».",
            "Dr. Rajesh Chatterjee stretches his aching shoulders over the oscilloscope ledger and smiles warmly toward Gena: \"I must bear witness to a miracle, Petro—all day our young friend never cut a single dead-time integral short. Even at the Cavendish Laboratory I rarely saw more patient rigor.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена злегка червоніє, стираючи пальцем свіжу чорнильну пляму з манжети, і відповідає з тихою самоіронією, якої в нього й сліду не було восени: «Доктор Болбочан ще в жовтні вилікував мене від звички відкидати члени третього порядку, докторе Раджеше. Тепер я спочатку рахую похибку, а вже потім розкриваю рота».",
            "Flushing faintly as he rubs a fresh ink smudge on his cuff, Gena answers with quiet self-deprecating humor he never possessed in autumn: \"Dr. Bolbochan cured me of dropping third-order terms back in October, Dr. Rajesh. Nowadays I bound my error bars first and open my mouth second.\""
          )
        },
        {
          stage: { left: { char: "taras", mood: L("Батьківська турбота", "Gruff Solicitude"), emote: "🥓" }, right: { char: "gena", mood: L("Вдячний подив", "Surprised Gratitude"), emote: "👀" } },
          item: "salo",
          speaker: "taras",
          text: L(
            "Коли Раджеш іде відпочивати, а ми збираємо переносний лічильник для нічного заміру зенітного потоку під дзвіничним куполом, із вартової ніші виходить старшина Тарас Чумак у засніженому кожусі й тихо суне мені в руки важкий газетний згорток: «Полтавське сало з часником і дві окрайки житнього з дому, професоре. Під банею мороз лютий, а ви з хлопцем бліді, мов крейда — поїжте, доки московські писарі сплять».",
            "After Rajesh retires and we pack the portable counter for our midnight zenith-flux reading up in the bell cupola, Starshina Taras Chumak steps from the guard alcove in his snow-dusted sheepskin and slips a fragrant newspaper parcel into my hands: \"Snow-cured Poltava salo with crushed garlic and two dark rye heels from home, Professor. It's freezing up under the skylight, and you and the sandy-haired lad look pale as chalk—eat while Moscow's clerks are snoring.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Щира вдячність", "Quiet Camaraderie"),
          text: L(
            "Подякувавши старшині м'якою полтавською говіркою, від якої його сиві вуса вдоволено ворушаться, я ховаю дорогоцінний пакунок і термос із крутим окропом у сумку, а Гена обережно підіймає ящик лічильника на вузькі кручені сходи старої дзвіниці.",
            "Thanking the veteran sergeant in soft Ukrainian inflection that always sets his grey whiskers twitching with pride, I stow the precious parcel and a thermos of scalding tea inside my satchel while Gena carries the counter crate up the narrow spiral stairs of the old bell tower."
          )
        },
        {
          bg: "monastery_winter",
          item: null,
          clearStage: true,
          text: L(
            "Під неосвітленим горищем купола, просто під широким заіндевілим світловим ліхтарем у даху, зимове місячне сяйво заливає старі дубові балки й наш латунний кутомірний телескоп. Над чорними зубцями уральських сосен палають Оріон, Телець і Кассіопея — на цій висоті не видно ні прожекторів, ні колючого дроту, лише бездонну зоряну тишу.",
            "Up in the unlit cupola loft beneath the wide frost-rimmed skylight, winter moonlight washes ancient oak bell-timbers and our brass transit telescope in pale silver. Above the dark jagged ridges of Ural pine blaze Orion, Taurus, and Cassiopeia—at this altitude neither searchlights nor barbed wire exist, only fathomless sidereal stillness."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Ніякова турбота", "Shy Thoughtfulness"), emote: "🧣" } },
          text: L(
            "Подбавши, щоб мідні дроти приладу лягли подалі від протягу, Гена розгортає принесену під пахвою запасну вовняну ковдру і — після короткої, зворушливо ніякової паузи — накидає її широким шатром одразу на наші обоє плечей, коли ми сідаємо на дерев'яну лаву біля штатива.",
            "After tucking the instrument's copper leads safely away from the draft, Gena unfolds a spare heavy wool blanket he smuggled up under his arm and—after a brief, touchingly bashful pause—drapes it wide across both our shoulders as we settle onto the timber bench beside the tripod."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Суто задля збереження теплового балансу біля латунної шкали ноніуса, Петре Миколайовичу, — бубонить він із лукавим блиском у синьо-сірих очах, дивовижно схожим на мою власну незворушну манеру. — Якщо головний теоретик примерзне до окуляра, мені доведеться самому зводити понеділкові матриці».",
            "\"Strictly to conserve thermal equilibrium near the brass Vernier scale, Petro Mykolaiovych,\" he murmurs with a dry sideways glint in his blue-grey eyes that mirrors my own deadpan cadence back at me. \"If our chief theorist freezes fast to the eyepiece, I'll be stuck diagonalizing Monday's matrices alone.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тепла іронія", "Affectionate Dryness"),
          text: L(
            "Поправивши край важкої ковдри так, щоб вона щільніше вкрила його худе плече в потертому светрі, я ледь підіймаю брову: «Ваша турбота про радянську теоретичну продуктивність глибоко зворушує, колего П'ятаков, хоча я зауважив, що холодніший бік біля щілини у рамі ви чомусь залишили собі».",
            "Adjusting the heavy wool edge so it wraps snugly around his thin sweatered shoulder too, I arch one eyebrow above my frost-silvered mustache: \"Your devotion to Soviet theoretical output is deeply moving, Colleague Pyatakov—though I observe you quietly claimed the draftier side by the window frame for yourself.\""
          )
        },
        {
          text: L(
            "Кілька хвилин під банею чути лише розмірене «тік... тік-тік...» космічних мюонів, що прошивають скляну трубку лічильника з глибин Галактики. Уся осіння колючість і галаслива самовпевненість Гени розтанули за цю зиму без сліду: поруч зі мною сидить тихий, уважний юнак, який дивиться на Бетельгейзе з майже дитячим зачудуванням.",
            "For several quiet minutes only the measured *tick... tick-tick...* of galactic muons traversing our glass detector tube stirs the cupola air. Every trace of Gena's autumn prickliness and loud bluster has melted away across the winter; beside me sits a quiet, deeply attentive young man gazing up at Betelgeuse in almost childlike wonder."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Задумлива тиша", "Starlit Wonder"), emote: "✨" } },
          speaker: "gena",
          text: L(
            "«Дивно подумати: ці фотони вилетіли з плеча Оріона за сотні років до того, як у цих лісах поставили першу вишку й натягнули дріт, — стиха промовляє Гена, і його подих сріблиться в місячному промені. — У Дніпрі над заводським технікумом рудий дим із мартенів висів так низько над рікою, що Полярну зірку було видно тричі на місяць».",
            "\"Strange to think those photons left Orion's shoulder centuries before anyone planted a watchtower or strung barbed wire through these woods,\" Gena murmurs softly, his breath rising in faint silver plumes toward the moonlight. \"Back over our industrial technikum in Dnipro, red open-hearth furnace smoke hung so thick above the river bends you could barely find Polaris three nights a month.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Слухаючи цю неквапливу, довірливу інтонацію, я лагідно запитую, чи залишився в нього хоч хтось рідний унизу за порогами Дніпра до того, як воєнна евакуація закинула його інститут на схід.",
            "Listening to the quiet, unhurried trust in his voice, I ask gently whether anyone remained waiting for him downriver in Dnipro before wartime evacuation swept his institute east."
          )
        },
        {
          speaker: "gena",
          text: L(
            "Він хитає русявою головою без жалю до себе, трохи глибше ховаючи підборіддя в спільну вовняну ковдру: «Нікого з тридцять третього року. Тільки казенні койки в гуртожитку, чавунні батареї в читальній залі, де старий сторож дозволяв мені дрімати над відбитками Ландау, та весняні баржі біля шлакових причалів».",
            "He shakes his sandy head without a shred of self-pity, tucking his chin slightly against the fold of our shared blanket: \"Nobody since thirty-three. Just hostel iron cots, library radiators where the night watchman let me doze over Landau offprints, and cargo barges tying up along the slag piers each spring.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Вразлива цікавість", "Wistful Curiosity"), emote: "🌿" } },
          speaker: "gena",
          text: L(
            "Він повертає обличчя до мене, і в зоряному напівмороці його погляд стає несподівано беззахисним: «Матроси на тих баржах вечорами грали на семиструнних гітарах і співали про травневий Київ так, наче це інша планета вище за течією. Розкажіть мені чесно, Петре Миколайовичу... як пахнув довоєнний Київ, коли зацвітали білі каштани?»",
            "Turning his face toward me in the starlit dusk, his blue-grey gaze turns unexpectedly vulnerable: \"Those old barge crews used to strum battered seven-string guitars on deck and sing about Kyiv in May as though it were another planet upriver. Tell me truly, Petro Mykolaiovych... what did pre-war Kyiv actually smell like when the white chestnuts bloomed?\""
          )
        },
        {
          music: "lullaby",
          protagMood: L("Світла туга за домом", "Luminous Kyiv Memory"),
          text: L(
            "Тихий, дивно світлий щем розливається в грудях від цього запитання. Я заплющую очі на один удар серця — і промерзле уральське горище раптом наповнюється теплим медово-мигдалевим духом травневого смерку, що спадає з Володимирської гірки до широкого темного дзеркала Дніпра.",
            "A quiet, strangely luminous ache opens inside my chest at his question. Closing my eyes for one heartbeat, I feel the frozen Ural cupola fill with the warm honey-and-bitter-almond scent of May twilight drifting down Volodymyrska Hill toward the broad dark mirror of the Dnipro."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Він пахнув теплою вапняною цеглою після короткої грози, річковою прохолодою з Труханового острова й десятьма тисячами біло-рожевих каштанових свічок над бруківкою, — неквапливо відповідаю я. — Після п'ятничного семінару академіка Кравчука в Червоному корпусі ми спускалися алеями з крейдою на рукавах, сперечаючись про гільбертові простори під передзвін трамваїв у зеленому листі».",
            "\"It smelled of sun-warmed brick after a passing cloudburst, river mist rising off Trukhaniv Island, and ten thousand white-and-rose chestnut candles glowing above the cobblestones,\" I tell him softly. \"After Academician Kravchuk's Friday seminar at the Red University building, we strolled down the hillsides with chalk still dusting our cuffs, debating Hilbert spaces while streetcars rang bells through green leaves.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена слухає, затамувавши подих, немов цеглинка за цеглинкою будує в уяві незнайоме місто з одного лише мого голосу: «Жодних вишок на схилах... і жодних перепусток на кожних воротах. Просто вільні фізики йдуть під квітучими деревами до півночі, бо небо над головою належить їм».",
            "Gena listens scarcely breathing, as though constructing an unseen city brick by brick inside his chest out of my voice alone: \"No watchtowers along the bluffs... no stamped passes at every gate. Just free physicists walking under flowering trees till midnight because the sky overhead belonged to them.\""
          )
        },
        {
          item: "salo",
          speaker: "bolbochan",
          text: L(
            "«Тіні з півночі густішали вже тоді, Гено, — чесно кажу я, розгортаючи на лаві між нами газетний пакунок старшини Чумака, звідки підіймається живий домашній дух часнику, чорного хліба й білого полтавського сала. — Але хто хоч раз вдихнув вільне місто у травні, того колючий дріт уже ніколи не переконає, буцімто клітка — це природна геометрія людини».",
            "\"Northern shadows were lengthening even then, Gena,\" I answer honestly, unwrapping Chumak's newspaper parcel on the bench between us so the rich homeward aroma of crushed garlic, dark rye, and snowy Poltava salo rises into the cold loft. \"Yet once a man has breathed a free city in May, barbed wire can never quite persuade him that cages are humanity's natural geometry.\""
          )
        },
        {
          item: null,
          stage: { center: { char: "gena", mood: L("Завмерлий подих", "Breathless Stillness"), emote: "💓" } },
          text: L(
            "Тягнучись підкрутити латунний гвинт азимута на телескопі, коли порив вітру торкає дах дзвіниці, Гена раптом завмирає на піврусі: у блідому сріблі зірок його пальці з чорнильною цяткою лягають просто поверх мого оголеного зап'ястя на холодному металі тубуса.",
            "Reaching out to steady the brass azimuth screw on the telescope mount as a wind gust brushes the cupola slate, Gena freezes mid-motion: in the pale silver starlight, his ink-smudged fingers have come to rest squarely over my bare wrist on the cold brass cylinder."
          )
        },
        {
          text: L(
            "Жоден із нас не вимовляє ні слова, доки лічильник космічних променів відцокує три повільні інтервали в тиші. Власною шкірою я відчуваю швидкий, гарячий пульс у пучках його пальців; Генині очі трохи розширюються, коли він усвідомлює цей дотик — але обережно, свідомо він не забирає руки.",
            "Neither of us speaks while the cosmic-ray counter ticks three slow intervals across the quiet loft. Against my skin I feel the swift, hot pulse racing in his fingertips; Gena's blue-grey eyes widen slightly as he registers where his hand rests—yet delicately, deliberately, he does not draw his fingers back."
          )
        },
        {
          speaker: "gena",
          text: L(
            "Коли він підводить погляд з-під скуйовдженого русявого чуба, ніжний рум'янець заливає його вилиці навіть у лютневій прохолоді: «Ви завжди говорите про Київ у минулому часі, Петре... — шепоче він, уперше не виправляючи моє ім'я на по батькові. — Як ви гадаєте, таким, як ми, колись судиться пройтися Володимирською гіркою, коли все це скінчиться?»",
            "When he lifts his gaze beneath tousled sandy locks, a shy flush warms his cheekbones despite the February frost: \"You always speak of Kyiv in the past tense, Petro...\" he whispers, dropping my patronymic without correcting himself this time. \"Do you think men like us will ever get to walk down Volodymyrska Hill when all this ends?\""
          )
        },
        {
          protagMood: L("Щемке тепло", "Tender Crossroads"),
          text: L(
            "Під однією вовняною ковдрою, коли Оріон повільно пливе над замерзлим вікном бані, а його теплі пальці все ще довірливо й трепетно лежать на моєму зап'ясті, я відчуваю, що моя відповідь зараз визначить значно більше, ніж нічний запис в астрономічному журналі.",
            "Beneath one shared wool blanket, with Orion wheeling slowly across the frosted cupola glass and his warm fingers still resting uncertainly against my wrist, I know my answer tonight will decide infinitely more than an entry in the midnight observation log."
          )
        }
      ],
      choicePrompt: () => L("Як відповісти Гені під зоряним куполом монастиря?", "How do you answer Gena beneath the starlit monastery cupola?"),
      choices: () => [
        {
          label: L("Накрити його холодну долоню своєю, описати вечірній смерк під київськими каштанами й пообіцяти, що він не йтиме тим бульваром самотнім.", "Turn your hand warmly over his fingers, describe dusk beneath Kyiv's blooming chestnuts, and promise he won't walk that boulevard alone."),
          tag: L("Гена +13💗 | Гідність +7 | Свобода +5", "Gena +13💗 | Dignity +7 | Moral +5"),
          effects: { affection: { gena: 13 }, dignity: 7, moral: 5, noRivalry: true },
          next: "gena_ch_5_a"
        },
        {
          label: L("Розділити полтавське сало старшини Чумака й гарячий чай, навчаючи Гену зоряної навігації та київських легенд школи Кравчука.", "Share Chumak's Poltava salo and hot tea under the skylight while teaching him constellation navigation and Kravchuk's Kyiv legends."),
          tag: L("Гена +10💗 | Батальйон +4 | Бімба +5%", "Gena +10💗 | Battalion +4 | Bimba +5%"),
          effects: { affection: { gena: 10 }, battalion: 4, bimba: 5, noRivalry: true },
          next: "gena_ch_5_b"
        },
        {
          label: L("Різко прибрати руку з тубуса телескопа й сухо зауважити, що особиста ностальгія затьмарює об'єктивність фізика.", "Pull your hand back abruptly and tell him personal nostalgia clouds a physicist's objectivity."),
          tag: L("Крижане відсторонення (-9💗 | Образа +1)", "Cold Rejection (-9💗 | Resentment +1)"),
          effects: { affection: { gena: -9 }, resentment: { gena: 1 }, noRivalry: true },
          next: "gena_ch_5_c"
        }
      ]
    },

    gena_ch_5_a: {
      bg: "monastery_winter",
      music: "lullaby",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Ніжне сум'яття", "Shy Devotion"), emote: "💞" } },
          speaker: "bolbochan",
          text: L(
            "Замість того щоб відсмикнути зап'ястя з холодної латуні, я повільно повертаю долоню й м'яко накриваю його змерзлі, забруднені чорнилом пальці своєю теплою рукою. «Коли скінчиться ця довга зима, Гено, Київ нікуди не подінеться зі своїх круч — каштани переживали не одну імперію».",
            "Instead of drawing my wrist off the cold brass, I slowly turn my palm upward and fold warm fingers gently around his chilled, ink-stained hand. \"When this long winter breaks, Gena, Kyiv will still be standing high above its bluffs—those chestnuts have outlived more than one empire.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Стискаючи його долоню трохи міцніше, я дивлюся просто в його ясні синьо-сірі очі під зоряним світлом: «І я даю тобі слово честі: коли білі свічки знову засвітяться над Володимирською гіркою, ти не йтимеш тим бульваром самотнім. Я сам покажу тобі лаву над Дніпром, де найкраще видно першу вечірню зірку».",
            "Holding his hand a touch firmer, I look steadily into his clear blue-grey eyes in the starlight: \"And you have my word of honor—when those white candles bloom again down Volodymyrska Hill, you will not walk that boulevard alone. I intend to show you the exact bench above the Dnipro where the first evening star rises.\""
          )
        },
        {
          text: L(
            "У Гени ледь чутно перехоплює подих; його пальці переплітаються з моїми з такою обережною, трепетною силою, наче він боїться злякати сон. На його губах з'являється тиха, абсолютно беззахисна усмішка, якої не бачив жоден наглядач у цих мурах.",
            "Gena's breath catches softly; his fingers curl through mine with a careful, aching tenderness, as though terrified of waking from a dream. Across his lips steals a quiet, completely unguarded smile that no warden inside these walls has ever witnessed."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Тоді я дочекаюся весни хоч за сімома замками, Петре, — шепоче він, прихиляючись русявою скронею до мого плеча під важкою ковдрою. — Бо тепер я точно знаю, куди ведуть усі мої координати».",
            "\"Then I can wait out spring behind seven padlocks, Petro,\" he whispers, resting his sandy-haired temple lightly against my shoulder beneath the heavy blanket, \"because for the first time in my life I know where every coordinate of mine leads.\""
          )
        },
        {
          clearStage: true,
          text: L(
            "Ми ділимо чорний хліб і гарячий чай під тихе цокання лічильника, не розплітаючи долонь до самого світанку, поки Оріон схиляється за срібні сосни Уралу.",
            "We share dark rye bread and steaming tea to the gentle cadence of the cosmic-ray counter, keeping our hands linked until Orion dips behind the silver Ural pines near dawn."
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_5_b: {
      bg: "monastery_winter",
      music: "nich_misiachna",
      item: "salo",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Тепла усмішка", "Warm Camaraderie"), emote: "🌌" } },
          speaker: "bolbochan",
          text: L(
            "Я дружньо стискаю його холодні пальці, перш ніж дістати складаний ножик і нарізати тонкими сніжно-білими скибками полтавське сало старшини Чумака на темний житній хліб, а в алюмінієву кришку термоса налити паруючого міцного чаю.",
            "I give his chilled fingers an affectionate squeeze before opening my pocketknife to slice Starshina Chumak's snow-white Poltava salo onto dark rye bread, pouring steaming dark tea into the aluminum thermos cup."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Перше правило київської школи астрофізики, Гено: неможливо точно визначити схилення Кассіопеї натщесерце, — лагідно кажу я, передаючи йому кухоль. — Їж на здоров'я, а я навчу тебе знаходити широту так, як колись чумаки й студенти Кравчука знаходили шлях додому без жодного компаса».",
            "\"First axiom of the Kyiv astrophysics school, Gena: nobody measures Cassiopeia's declination accurately on an empty stomach,\" I tell him warmly, pressing the hot cup into his hands. \"Eat up, and I'll teach you how Chumak wagoners and Kravchuk's students alike steered homeward without a compass.\""
          )
        },
        {
          item: null,
          speaker: "gena",
          text: L(
            "Зігрівши долоні об гарячу кришку, Гена з апетитом їсть духмяний хліб із часником і сміється тихим, чистим сміхом, коли я переповідаю старі університетські бувальщини про те, як молодий Кравчук розв'язував алгебраїчні рівняння крейдою просто на столиках кондитерської «Жорж» на Хрещатику.",
            "Warming both palms around the hot cup, Gena savors the garlic rye with boyish relish and laughs a clear, quiet laugh as I recount old university legends of Mykhailo Kravchuk solving algebraic matrices in chalk directly across marble café tables along Khreshchatyk."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Глибока вдячність", "Quiet Reverence"), emote: "⭐" } },
          speaker: "gena",
          text: L(
            "«Дякую вам і старшині Тарасові за цю ніч, Петре Миколайовичу, — тихо каже він, записуючи бездоганні зенітні поправки до нашого журналу. — Поруч із вами навіть під монастирським дахом здається, ніби ми вже сидимо на вільній київській кафедрі».",
            "\"Thank you—and Starshina Taras too—for tonight, Petro Mykolaiovych,\" he says softly as he logs crystal-clean zenith corrections into our notebook. \"Sitting beside you up here, even a prison attic feels halfway to a free Kyiv university chair.\""
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_5_c: {
      bg: "monastery_winter",
      music: "noir",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Болісне зніяковіння", "Stung Withdrawal"), emote: "❄️" } },
          speaker: "bolbochan",
          text: L(
            "Я миттєво прибираю зап'ястя з латунного гвинта й ховаю руки в кишені пальта: «П'ятаков, ми піднялися сюди знімати зенітний фон мюонів, а не розводити сентиментальні елегії. Особиста ностальгія лише затьмарює строгість мислення фізика».",
            "I draw my wrist cleanly off the brass adjustment screw at once and slide both hands into my coat pockets: \"Pyatakov, we climbed up here to measure zenith muon flux, not to indulge in sentimental elegies. Personal nostalgia merely clouds a physicist's analytical rigor.\""
          )
        },
        {
          text: L(
            "Гена здригається, немов обпікся об розпечене залізо, і поспіхом відсмикує руку до грудей; край вовняної ковдри зісковзує з мого плеча на холодні дошки лави між нами.",
            "Gena flinches as though scalded by white-hot iron, snatching his hand back against his chest while the shared wool blanket slips from my shoulder onto the frosted planks between us."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Вибачте, професоре Болбочан... я забувся після довгої зміни, — глухо вимовляє він, низько схиляючи русяву голову над графами журналу, щоб я не бачив його зблідлого обличчя. — За п'ять хвилин серія замірів буде завершена строго за протоколом».",
            "\"Forgive me, Professor Bolbochan... fourteen hours on shift made me forget my place,\" he mutters stiffly, bending his sandy head low over the ruled ledger columns to hide his drained face. \"The calibration run will conclude strictly per protocol in five minutes.\""
          )
        },
        {
          clearStage: true,
          text: L(
            "Спускаючись крученими сходами вниз із бездоганно заповненим журналом і неторкнутим згортком у сумці, я гостро відчуваю, як зоряне тепло під куполом згасло в одну мить.",
            "Descending the spiral tower stair with an immaculate data log and Chumak's parcel still untouched inside my bag, I feel how completely the starlit warmth beneath the cupola went out in a single breath."
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_6: {
      chapter: () => L("АСПІРАНТ ГЕНА • РОЗДІЛ 6: ЧОТИРНАДЦЯТЬ СТОРІНОК НАЧИСТО Й ВІДКРИТЕ СЕРЦЕ", "ASPIRANT GENA • CH. 6: FOURTEEN FAIR-COPY PAGES & AN UNARMORED HEART"),
      bg: "lab",
      music: "lab",
      item: "samizdat_book",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Сонячне зосередження", "Sunlit Absorption"),
          text: L(
            "Травневе сонце ллється крізь високі стрілчасті вікна монастиря косими золотими стовпами, підсвічуючи пилинки крейди й приносячи крізь прочинені фрамуги смолистий подих талої уральської берези. Посеред мого дубового креслярського столу лежить несподіваний ранковий зшиток — чотирнадцять сторінок чистового розрахунку, охайно перешитих по корінцю синьою бавовняною ниткою.",
            "Bright May sunshine streams through the high monastery lancet windows in slanted golden shafts, gilding chalk motes and carrying the resinous scent of thawing Ural birch through open casements. Squarely in the center of my oak drafting table rests an unexpected dawn offering—fourteen fair-copy pages of calculations neatly stitched along the spine with blue cotton thread."
          )
        },
        {
          protagMood: L("Безмовне захоплення майстра", "Master's Silent Awe"),
          text: L(
            "Прочитавши заголовок, виведений чіткою чорною тушшю на титульному аркуші — «Асимптотичне екранування відбивача нейтронів для підкритичних важководних циліндрів. Аспірант Г. П'ятаков», — я сорок хвилин невідривно веду поглядом рядок за рядком із червоним олівцем напоготові. Червоний грифель не торкається паперу жодного разу.",
            "Reading the title penned in crisp black India ink across the cover leaf—*Asymptotic Neutron Reflector Shielding for Sub-Critical Heavy-Water Cylinders, by Aspirant G. Pyatakov*—I spend forty unbroken minutes tracing equation after equation with my red correction pencil poised in midair. Not once does red lead touch the page."
          )
        },
        {
          item: null,
          stage: { right: { char: "lev", mood: L("Лагідне потрясіння", "Moved Admiration"), emote: "📐" } },
          speaker: "lev",
          text: L(
            "Зупинившись біля мого столу з двома кухлями ранкового цикорію, професор Лев Бергер зазирає через окуляри на восьму сторінку й ледь чутно присвистує: «Я о шостій ранку перевірив його граничні умови на нижньому фланці біозахисту, Петре Миколайовичу. Без жодного наказу ваш хлопець знайшов косий витік швидких нейтронів, який міг покалічити трьох слюсарів під реактором — і закрив його асимптотикою Вінера-Гопфа, гідною Геттінгена».",
            "Pausing beside my desk with two mugs of morning chicory, Prof. Lev Berger peers over his spectacles at page eight and whistles almost soundlessly: \"I checked his boundary conditions along the lower biological flange at six this morning, Petro Mykolaiovych. Without anyone assigning it, your boy discovered an oblique fast-neutron leak that could have sickened three mechanics on the floor crew—and sealed it with Wiener-Hopf asymptotics worthy of Göttingen.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я повільно кладу неторкнутий червоний олівець назад у латунний лоток і киваю старому другові: «Кожне наближення чесно обумовлене наперед, кожна залишкова похибка строго обмежена до четвертого знака, і жодної театральної пози від першого рядка до останнього. Покличте його з галереї, Льве Соломоновичу, — і залиште нам південну нішу на десять хвилин».",
            "Setting my untouched red pencil slowly back into its brass tray, I nod to my old friend: \"Every approximation is declared upfront, every residual error bar candidly bounded to the fourth decimal, and not one theatrical flourish mars a single line. Send him down from the gallery, Lev Solomonovich—and grant us the south alcove for ten minutes.\""
          )
        },
        {
          stage: { right: { char: "lev", mood: L("Мудра усмішка", "Knowing Warmth"), emote: "✨" } },
          text: L(
            "Із теплою, батьківською зморшкою біля очей старий Бергер забирає свою логарифмічну лінійку й делікатно рушає до головного залу, на ходу гукаючи Гену з верхнього містка.",
            "With a knowing, paternal crinkle at the corners of his eyes, old Berger gathers his slide rule and drifts discreetly toward the main assembly hall, calling Gena down from the upper catwalk as he goes."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Затамоване хвилювання", "Hushed Suspense"), emote: "💓" }, right: null },
          text: L(
            "За хвилину легкі кроки зупиняються за два кроки від мого столу. Підвівши погляд, я ледь стримую зворушену усмішку: вперше від самої осені неслухняний русявий чуб Гени старанно змочений водою й зачесаний назад з чола, а потерті манжети сорочки відіпрані господарським милом до білизни без жодної чорнильної плями.",
            "A minute later light footsteps halt two paces from my desk. Looking up, I nearly smile with quiet tenderness: for the first time since autumn, Gena's unruly sandy-blonde hair has been dampened with water and combed neatly back from his forehead, while his frayed shirt cuffs have been scrubbed clean of every ink stain with harsh barracks soap."
          )
        },
        {
          text: L(
            "Та ще дужче за його охайність вражає тиша. Двадцятитрирічний юнак, який сім місяців тому вривався до лабораторії з уламками крейди й вимагав негайних реляцій у Москву, не вихваляється жодним складом; він стоїть, міцно зчепивши пальці за спиною, а його ясні синьо-сірі очі прикуті до мого червоного олівця так, ніби стукіт його серця лунає на всю наву.",
            "Even more striking than his neatness is his silence. The twenty-three-year-old who burst into my laboratory seven months ago brandishing chalk stubs and demanding instant dispatches to Moscow doesn't brag a single syllable; he stands with fingers locked behind his back, bright blue-grey eyes fixed on my red pencil while his heartbeat seems practically audible across the nave."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Я... я вклав чернетки контрольної перевірки за методом Монте-Карло під задню обкладинку, Петре Миколайовичу, — тихо каже він, утримуючи рівний голос лише видимим зусиллям волі. — Якщо збіжність перетворення Ганкеля на одинадцятій сторінці здається надто оптимістичною біля графітового шва, я до вечірньої зміни перерахую хвіст чисельно».",
            "\"I—I tucked the raw Monte Carlo verification sheets inside the back cover, Petro Mykolaiovych,\" he says quietly, keeping his voice level by sheer effort of will. \"If the Hankel-transform convergence on page eleven looks overly optimistic near the graphite seam, I can re-integrate the tail numerically before afternoon shift.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Урочиста м'якість", "Measured Pride"),
          text: L(
            "Неквапливо підвівшись із крісла з синім зшитком у руках, я жестом запрошую його за високу свинцево-скляну ширму до тихої південної віконної ніші, де травневе сонце прогріває стародавній монастирський камінь.",
            "Rising unhurriedly from my chair with the blue-stitched manuscript in hand, I motion him behind the tall lead-glass radiation screen into the quiet south window alcove, where golden May sun warms the ancient monastery stone."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Скажіть мені спершу, аспіранте П'ятаков, — звертаюся я своїм найсухішим київським семінарським тоном, бачачи, як напружується жилка на його шиї, — скільки ночей після відбою ви вкрали у власного сну, щоб вивести чотирнадцять сторінок асимптотики функцій Бесселя без жодної арифметичної описки?»",
            "\"Tell me first, Aspirant Pyatakov,\" I begin in my driest Kyiv seminar cadence, watching a pulse tighten along his throat, \"how many nights after lights-out did you steal from your sleep to compute fourteen pages of Bessel-function asymptotics without a single arithmetic slip?\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Щира скромність", "Earnest Humility"), emote: "🌿" } },
          speaker: "gena",
          text: L(
            "Гена видихає півподиху й майже винувато опускає погляд на свої відмиті милом манжети: «Дев'ять ночей під лампочкою в умивальні... старшина Чумак удавав, ніби не помічає мене на ящику біля батареї. Мені не давав спокою нижній фланець захисту — наші механіки працюють просто під ним без дозиметрів, а чесне рівняння не має права залишати живих людей без прикриття».",
            "Gena lets out half a breath, glancing down almost sheepishly at his soap-scrubbed cuffs: \"Nine nights beneath the washroom bulb after midnight... Starshina Chumak pretended not to see me perched on the radiator crate. That lower shield flange wouldn't let me rest—our mechanics work directly underneath without dosimeters, and an honest equation has no business leaving quiet men exposed.\""
          )
        },
        {
          music: "tender",
          item: "samizdat_book",
          speaker: "bolbochan",
          text: L(
            "Повернувшись до кам'яного підвіконня, я відкручую ковпачок свого чорного чорнильного пера — не червоного олівця — і розгортаю його синій зшиток на титульному аркуші. Під рядком «Виконав: Г. П'ятаков», другим номером у графі наукової апробації, я твердим почерком виводжу: «Перевірив і повністю приєднуюсь — д-р П. М. Болбочан».",
            "Turning to the stone windowsill, I uncap my black fountain pen—never the red pencil—and open his blue-stitched booklet to the title sheet. Directly below *\"Author: G. Pyatakov,\"* on the second line reserved for scientific endorsement, I inscribe in firm black script: *\"Verified & Wholly Concurring — Dr. P. M. Bolbochan.\"*"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Повертаючи чистовий рукопис просто в його долоні, я дивлюся в саму глибину його ясних очей: «Запам'ятай порядок прізвищ на цій обкладинці, Гено, і жодній московській канцелярії не дозволяй його перевернути. У Києві, Геттінгені, Парижі чи Кембриджі — в будь-якому чесному університеті Європи за ці чотирнадцять сторінок тобі присудили б докторський ступінь одноголосно».",
            "Placing the fair-copy treatise back into his palms, I look straight into his clear eyes: \"Remember the order of names on that cover, Gena, and never allow any Moscow chancery to invert it. In Kyiv, Göttingen, Paris, or Cambridge—at any honest university standing in Europe—these fourteen pages would earn you a doctorate unanimously.\""
          )
        },
        {
          item: null,
          stage: { center: { char: "gena", mood: L("Перехоплений подих", "Overwhelmed Wonder"), emote: "💧" } },
          text: L(
            "Гена дивиться на мій підпис, поставлений другим під його власним ім'ям, і три удари серця не може вимовити ні звука. Його пальці ледь помітно тремтять на синій бавовняній нитці корінця; коли він знову підводить очі на мене, синьо-сірі райдужки плавають у гарячому, сліпучому світлі, якого він навіть не намагається сховати.",
            "Gena stares down at my signature resting second below his own name, unable to utter a sound for three full heartbeats. His fingers tremble almost imperceptibly against the blue cotton spine thread; when he lifts his gaze back to mine, his blue-grey irises swim with fierce, luminous emotion he makes no attempt to hide."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Моє прізвище ще ніколи в житті не писали першим — хіба що у відомості на казенні черевики в інтернаті або в списку стягнень, — шепоче він, і голос його тихо надломлюється посеред фрази. — Сім місяців тому я навіть не вмів визнати помилку, щоб не огризатися, мов безпритульний вовченя... а ви жодного разу не висміяли мене і не зламали моєї гідності».",
            "\"Nobody in my life ever wrote my name first except on an orphanage boot voucher or a disciplinary sheet,\" he whispers, his voice breaking softly mid-sentence. \"Seven months ago I didn't even know how to admit a mistake without snarling like a cornered stray—and not once did you mock me or break my pride to teach me rigor.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибока ніжність", "Unshakeable Tenderness"),
          text: L(
            "Ступивши півкроку ближче в золотий стовп травневого сонця, я м'яко опираюся долонею об край кам'яного підвіконня поруч із його ліктем: «Кристал не треба ламати, Гено — його лише огранюють уздовж істинних площин, щоб світло проходило крізь нього вільно. Усе в цих чотирнадцяти сторінках народилося з твого власного розуму й твоєї совісті».",
            "Stepping half a pace closer into the golden shaft of May sunlight, I rest my palm gently against the stone sill beside his elbow: \"A crystal never requires breaking, Gena—only cutting true along its natural planes so light passes through unimpeded. Every line across those fourteen pages came from your own mind and your own conscience.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Відважна щирість", "Unarmored Courage"), emote: "💗" } },
          text: L(
            "Він повільно кладе прошитий синьою ниткою рукопис на зігрітий сонцем камінь між нами, звільняючи обидві руки, але замість відступити на належну академічну дистанцію робить півкроку назустріч — так близько, що сонячний промінь золотить неслухняне русяве пасмо, яке знову впало йому на чоло.",
            "Slowly he lays the blue-stitched manuscript onto the sun-warmed stone ledge between us, freeing both hands—yet instead of retreating to polite academic distance, he steps half a pace closer until May light gilds the one unruly sandy lock falling back across his brow."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Ні, Петре... далеко не все, — видихає він тихо, твердо й абсолютно беззахисно в сонячній тиші за свинцево-скляним екраном. — Математику я, може, колись і вигриз би з підручників самотужки — на десять років пізніше і з кам'яним, озлобленим серцем».",
            "\"No, Petro... far from all of it,\" he breathes—low, steady, and completely unarmored in the sunlit quiet behind the lead-glass screen. \"Mathematics alone I might eventually have clawed out of textbooks by myself, ten years late and bitter to the marrow.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Його відмиті милом пальці нерішуче підіймаються й завмирають за дюйм від вилоги мого лабораторного піджака, а тоді легко, трепетно торкаються сукна біля ключиці, поки його прямий погляд не відводить очей від моїх: «Ви не просто навчили мене мислити як фізика. У місці, збудованому зі страху, вишок і сірих доносів, ви навчили мене любити без страху — всією душею, не просячи нічого взамін, крім права стояти поруч із вами».",
            "His soap-clean fingers lift hesitantly, hovering an inch from my worn coat lapel before coming to rest feather-light against the wool over my collarbone as his clear gaze holds mine unflinchingly: \"You didn't merely teach me how to think like a physicist. Inside a fortress built of watchtowers, fear, and grey informer envelopes, you taught me how to love someone without fear—with my whole chest open, asking nothing back except to stand beside you.\""
          )
        },
        {
          protagMood: L("Зупинена мить весни", "Suspended Springtime"),
          text: L(
            "За вікном у монастирському дворі ластівки зі свистом ріжуть травневу блакить над соснами, а за важкою свинцево-скляною перегородкою далекий гул насосів стихає у моїх вухах до повної німоти. Переді мною стоїть уже не колючий хлопчисько, що шукав оплесків, і не боязкий учень перед екзаменатором — а блискучий, безстрашний чоловік, який поклав своє відкрите серце просто в мої долоні.",
            "Outside in the monastery quadrangle swallows wheel flashing across May blue above the pines, while beyond the heavy lead-glass partition the distant thrum of pumps fades into stillness in my ears. Standing before me is no prickly boy hunting applause, nor a deferential student awaiting grades—but a brilliant, fearless young man laying an unarmored heart squarely in my hands."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Смілива ніжність", "Brave Tenderness"), emote: "🕯️" } },
          speaker: "gena",
          text: L(
            "Легка, відважна усмішка торкається кутика його губ, хоч під горлом видно, як швидко б'ється пульс, а пальці досі невагомо лежать на моєму лацкані: «Якщо я знову помилився в граничних умовах, Петре, скажіть прямо — я більше не ховатимусь за крейдяним пилом. Просто я не зміг сьогодні підписати чисту наукову правду й залишити найголовнішу правду свого життя невисловленою».",
            "A faint, brave smile touches his mouth even as his pulse races visibly at his throat, his fingers still resting weightlessly against my lapel: \"If I've misjudged a boundary condition again, Petro, tell me plainly—I won't hide behind chalk dust anymore. I simply couldn't sign an honest work of science today and leave the deepest truth of my life locked unsaid.\""
          )
        },
        {
          protagMood: L("Вибір серця", "Unveiled Heart"),
          text: L(
            "Дивлячись на освітлене сонцем русяве пасмо на його чолі, на прошитий синьою ниткою рукопис на теплому камені й на цю тиху, відчайдушну ніжність у його очах, я дозволяю сімом місяцям стриманої в'язничної броні нарешті впасти.",
            "Looking at the sunlit lock of sandy hair across his brow, the blue-stitched treatise resting on warm stone, and the fierce, tender courage shining in his eyes, I finally let seven months of careful prisoner's armor fall away."
          )
        }
      ],
      choicePrompt: () => L("Як відповісти на відкрите освідчення Гени в залитій сонцем ніші?", "How do you answer Gena's unarmored confession in the sunlit alcove?"),
      choices: () => [
        {
          label: L("Пригорнути його в обійми за сонячною ширмою, прибрати русяве пасмо з його чола й зізнатися, що ваше серце обрало його задовго до чотирнадцятої сторінки.", "Pull him gently into your arms behind the sunlit screen, brush the sandy lock from his brow, and confess your heart chose him long before page fourteen."),
          tag: L("Повне освідчення (Гена +15💗 | Бімба +7% | Гідність +9)", "Full Confession (Gena +15💗 | Bimba +7% | Dignity +9)"),
          effects: { affection: { gena: 15 }, bimba: 7, dignity: 9, moral: 6, noRivalry: true },
          next: "gena_ch_6_a"
        },
        {
          label: L("Міцно й ніжно стиснути обидві його долоні, давши обітницю йти поруч із ним від цих монастирських мурів до вільної університетської кафедри.", "Clasp both his hands with deep, tender devotion and vow to stand beside him from this monastery to a free university lectern."),
          tag: L("Глибока відданість (Гена +11💗 | Бімба +8% | Гідність +8)", "Deep Devotion (Gena +11💗 | Bimba +8% | Dignity +8)"),
          effects: { affection: { gena: 11 }, bimba: 8, dignity: 8, noRivalry: true },
          next: "gena_ch_6_b"
        },
        {
          label: L("М'яко зберегти дистанцію наставника, привітавши його виключно як блискучого молодшого колегу.", "Keep a formal mentor's distance, congratulating him strictly as a brilliant junior colleague."),
          tag: L("Академічна дистанція (Гена -6💗 | Бімба +4%)", "Mentor's Distance (Gena -6💗 | Bimba +4%)"),
          effects: { affection: { gena: -6 }, bimba: 4, noRivalry: true },
          next: "gena_ch_6_c"
        }
      ]
    },

    gena_ch_6_a: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Сяюче щастя", "Radiant Joy"), emote: "💞" } },
          speaker: "bolbochan",
          text: L(
            "Накривши його пальці на своєму лацкані долонею, я другою рукою м'яко притягую його до себе в залитій сонцем ніші за свинцево-скляною ширмою й легким дотиком прибираю неслухняне русяве пасмо з його гарячого чола. «Жодної похибки в твоїх граничних умовах немає, Гено — ні в математиці, ні тут».",
            "Covering his fingers on my lapel with one hand, I draw him gently into my arms behind the sunlit lead-glass alcove and brush the stray lock of sandy hair back from his warm brow. \"There isn't a single error in your boundary conditions, Gena—neither in your mathematics nor right here.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Відчуваючи, як його дихання тремтить біля мого плеча, я говорю тихо й без жодної захисної іронії: «Моє серце обрало тебе задовго до цієї чотирнадцятої сторінки — тієї січневої ночі біля буржуйки, коли ти кинув московський підкуп у вогонь, і під лютневими зорями, коли ти не прибрав своєї руки з моєї».",
            "Feeling his breath catch warm against my collarbone, I speak softly without a trace of defensive salon irony: \"My heart chose you long before page fourteen—it chose you beside the January stove when you fed Moscow's bribe to the coals, and beneath February's stars when you left your hand resting over mine.\""
          )
        },
        {
          text: L(
            "Гена пригортається чолом до моєї скроні з тихим, переривчастим видихом людини, яка після двадцяти трьох років сирітської зими нарешті прийшла додому. Його руки міцно й бережно обіймають мене за спину, а в сонячній тиші ми чуємо лише рівне, спільне биття двох сердець.",
            "Gena rests his forehead against my temple with the quiet, ragged exhale of someone who has walked through twenty-three years of orphan winter and finally come home. His arms wrap fiercely yet carefully around my shoulders while in the sunlit hush two heartbeats steady into one rhythm."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Тоді нехай пишуть які завгодно вироки й ставлять скільки завгодно замків, Петре, — шепоче він мені у скроню, сяючи сліпучою, щасливою усмішкою, коли я цілую його в русяву маківку. — Мене більше нічим на світі не залякати, доки я ваш».",
            "\"Let them write whatever sentences and bolt whatever gates they please, Petro,\" he whispers against my temple, breaking into a dazzling, breathless smile as I press a gentle kiss to his sandy brow. \"Nothing on this earth can frighten me again so long as I'm yours.\""
          )
        },
        {
          clearStage: true,
          text: L(
            "Коли за десять хвилин ми виходимо із залитої травневим сонцем ніші подавати бездоганний розрахунок захисту до головного журналу, навіть старий Бергер лише тепло всміхається у вуса, дивлячись на те, як нероздільно ми стоїмо пліч-о-пліч.",
            "When we step out from the May-lit alcove ten minutes later to enter his flawless shielding treatise into the master log, old Prof. Berger merely smiles warmly behind his spectacles at how inseparably we stand shoulder to shoulder."
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_6_b: {
      bg: "lab",
      music: "tender",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Глибоке світло", "Luminous Devotion"), emote: "🕯️" } },
          speaker: "bolbochan",
          text: L(
            "Я обережно беру обидві його відмиті милом долоні у свої й міцно, тепло стискаю їх біля самих грудей у сонячному промені віконної ніші. «Ти найдорожча й найсвітліша людина, яку подарувала мені ця неволя, Гено, — і ти ніколи більше не будеш у цьому світі сам».",
            "I cradle both his soap-scrubbed hands warmly between my palms and hold them close against my chest in the sunlit window alcove. \"You are the dearest, brightest soul this captivity ever brought into my life, Gena—and never again will you walk through this world alone.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Дивлячись просто в його зволожені синьо-сірі очі, я даю йому незламну обітницю: «Від цієї монастирської ширми й до тієї години, коли ти вийдеш на вільну університетську кафедру під київськими каштанами, ми йтимемо поруч — у науці, у випробуваннях і в житті».",
            "Looking straight into his shining blue-grey eyes, I give him an unbreakable vow: \"From behind this monastery screen until the hour you step onto a free university lectern beneath Kyiv's blooming chestnuts, you and I walk side by side—in physics, in storm, and in life.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена схиляє голову, притискаючись чолом до наших з'єднаних рук, і його пальці відповідають мені гарячим, вдячним потиском: «Більшого щастя я й уявити не смів, Петре. Куди б нас не повела доля з цих мурів — мій дім там, де ваша дошка й ваша рука».",
            "Gena bows his head briefly to touch his brow against our clasped hands, his fingers answering mine with ardent strength: \"More happiness than that I never dared imagine, Petro. Wherever fate leads us beyond these walls, my home is wherever your chalkboard and your hand are.\""
          )
        },
        {
          clearStage: true,
          text: L(
            "Того ж дня його чотирнадцять сторінок стають основою нового біологічного захисту реактора, рятуючи здоров'я всієї монтажної бригади, а наш союз стає міцнішим за гранітні склепіння монастиря.",
            "That same afternoon his fourteen pages become the blueprint for the reactor's reinforced biological shield, safeguarding the entire floor crew while binding our quiet alliance stronger than monastery stone."
          )
        }
      ],
      next: "week_after_weekday"
    },

    gena_ch_6_c: {
      bg: "lab",
      music: "lab",
      lines: () => [
        {
          stage: { center: { char: "gena", mood: L("Стримана печаль", "Quiet Heartache"), emote: "🥀" } },
          speaker: "bolbochan",
          text: L(
            "Обережно знявши його пальці зі свого лацкана, я роблю м'який крок назад до креслярського столу й передаю йому синій зшиток офіційним жестом керівника групи: «Цей світ занадто жорстокий до прив'язаностей за колючим дротом, Гено. Залишмо між нами чисту повагу старшого й молодшого колег — так буде безпечніше для твоєї долі».",
            "Gently lifting his fingers from my lapel, I step half a pace back toward the drafting table and return the blue-stitched notebook with a senior supervisor's measured bow: \"This world behind barbed wire punishes attachments far too cruelly, Gena. Let us preserve the clean boundary between senior and junior colleague—it is safer for your future.\""
          )
        },
        {
          text: L(
            "Світло в Гениних очах тихо пригасає, немов хмара закрила травневе вікно, проте він не спалахує гнівом і не ховається в образу, як зробив би восени. Із гідністю дорослого чоловіка він приймає зшиток і вирівнює плечі.",
            "The bright radiance in Gena's eyes dims quietly as though a cloud crossed the May lancet window, yet he neither lashes out nor retreats behind prickly anger as he would have in autumn. With a grown man's quiet dignity, he accepts the manuscript and squares his shoulders."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Я розумію вас, Петре Миколайовичу... і не обтяжуватиму вас тим, на що ви не можете відповісти, — тихо й рівно каже він, ховаючи тремтіння пальців за корінцем зошита. — Дякую за ваш другий підпис. До обіду я передам креслення захисту бригаді монтажників».",
            "\"I understand, Petro Mykolaiovych... and I won't burden you with what you cannot answer,\" he says evenly, hiding the slight tremor of his fingers behind the booklet's spine. \"Thank you for signing second. I will deliver the shielding blueprints to the assembly crew before noon.\""
          )
        },
        {
          clearStage: true,
          text: L(
            "Коли його легкі кроки стихають за дубовими дверима, у залитій сонцем ніші залишається бездоганна наукова перемога — і гостра, холодна порожнеча там, де щойно торкалися теплі пальці.",
            "As his quiet footsteps fade beyond the oak doors, the sunlit alcove holds an immaculate triumph of mathematical physics—and a sharp, hollow ache over my collarbone where his warm fingers rested a moment ago."
          )
        }
      ],
      next: "week_after_weekday"
    }
  });
})();
