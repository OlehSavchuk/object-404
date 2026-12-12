// =============================================================================
// NOVEL EXPANSION MODULE: WINTER NOIR DETECTIVE ARC & ESTRANGEMENT RECONCILIATION
// Covers: noir_reconcile_heroine (8 bespoke 9-beat companion arcs),
//         noir_krutov_crypt_dilemma, noir_investigation_coverup,
//         noir_mole_showdown, noir_mole_redeemed, noir_mole_missed
// =============================================================================
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);
  window.STORY_SCENES = window.STORY_SCENES || {};

  function getReconcileLines(tid, st) {
    const warmSeasonBg = st.week >= 21 ? "river" : null;

    if (tid === "valeria") {
      return [
        {
          bg: warmSeasonBg || "office",
          stage: {
            left: { char: "bolbochan", mood: L("Дві склянки гарячого чаю", "Two Steaming Tea Glasses"), emote: "☕" },
            right: { char: "valeria", mood: L("Крижана втома за столом", "Guarded Exhaustion"), emote: "❄️" }
          },
          text: L(
            "Після вечірньої перевірки коридори Об'єкта-404 порожніють, і лише за дверима кабінету майора Воронової тонко дзвенить шибка від уральського вітру. Між нами вже кілька днів стоїть глуха, колюча мовчанка — наслідок суперечок, у яких кожен захищав інших по-своєму. Я стукаю двічі й заходжу без виклику, несучи на таці дві склянки міцного чаю з чебрецем.",
            "After evening roll call the corridors of Object-404 fall empty, save for the thin rattle of a windowpane against the Ural wind behind Major Voronova's door. For days a brittle, bruising silence has stood between us—the fallout of clashes where each of us tried to shield others in our own way. I knock twice and enter unbidden, carrying two glasses of strong wild-thyme tea."
          )
        },
        {
          speaker: "valeria",
          stage: {
            left: { char: "bolbochan", mood: L("Спокійна присутність", "Steady Presence") },
            right: { char: "valeria", mood: L("Напружена постава", "Rigid Posture"), emote: "📋" }
          },
          text: L(
            "Валерія навіть не підводить очей від графи нічних вартувань; її сріблясто-русява коса заплетена тугіше, ніж зазвичай, а пальці стискають сталеве перо. «Прийом громадян із лабораторного корпусу завершено о двадцятій нуль-нуль, докторе Болбочан. Якщо це черговий акт непокори, покладіть рапорт на край столу».",
            "Valeria does not even lift her eyes from the night-duty roster; her silver-blonde braid is plaited tighter than usual, fingers white around a steel nib. \"Laboratory consultations ended at twenty hundred hours, Dr. Bolbochan. If you came to stage another act of defiance, leave your memorandum on the corner of the blotter.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я мовчки відсуваю стос казенних паперів рівно на ширину підсклянника й ставлю гарячий чай біля її змерзлої руки. «Це не рапорт і не непокора, Валеріє. За цим колючим дротом зима й без нас занадто довга й безжальна, щоб двоє людей, яким не байдуже одне до одного, заморожували власні серця гординею».",
            "Quietly I slide a stack of official forms aside by the exact width of a silver podstakannik and set the steaming glass beside her chilled hand. \"Neither a memorandum nor defiance, Valeria. Behind this barbed wire, winter is merciless enough without two people who care for one another freezing their own hearts out of pride.\""
          )
        },
        {
          stage: {
            left: { char: "bolbochan" },
            right: { char: "valeria", mood: L("Тріщина в броні", "Armor Faltering"), emote: "💧" }
          },
          text: L(
            "Пара з підсклянника підіймається до її щік, і я бачу, як дрібно здригаються її вії. Вона відкладає перо — обережно, наче зброю, від якої втомилися руки, — але ще кілька секунд дивиться у темне скло, де відбивається самотня настільна лампа й замети у дворі.",
            "Fragrant steam curls past her cheek, and I catch the faint tremor along her eyelashes. She lays down the steel pen—carefully, like a weapon that has worn out her fingers—yet stares for several breaths longer into the dark windowpane reflecting her lone desk lamp against courtyard snowdrifts."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Ви думаєте, мені подобається бути залізним наглядачем у ваших очах, Петре? — її голос раптом втрачає металевий дзвін і стає тихим, майже беззахисним. — Коли ви кидаєте виклик Москві без оглядки, всі захоплюються вашою відвагою. А я щоночі сиджу над телеграмами зі Свердловська й спалюю доноси в грубці, боячись, що завтра вас заберуть у мене назавжди».",
            "\"Do you truly imagine I enjoy playing the iron warden in your eyes, Petro?\" Her voice suddenly loses its metallic ring, dropping to a bare, unguarded whisper. \"When you defy Moscow recklessly, everyone admires your courage. And I sit up every night over Sverdlovsk cables burning informant slips in that stove, terrified tomorrow a black van takes you beyond my reach forever.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "bolbochan", mood: L("Чесне визнання", "Honest Humility") },
            right: { char: "valeria", mood: L("Слухає серцем", "Listening Deeply") }
          },
          text: L(
            "«Саме тому я й прийшов попросити вибачення, — кажу я тихо, не ховаючи погляду. — У наших суперечках про волю і порядок я надто часто бачив лише ваш мундир і забував, яку страшну вагу ви тримаєте на власних плечах заради всіх нас. Мені бракувало вашої довіри всі ці дні, Валеріє».",
            "\"That is why I came to ask your forgiveness,\" I reply softly, holding her gaze without flinching. \"In our arguments over liberty and order, I looked too often at the uniform on your shoulders and too little at the crushing weight you carry alone to keep this sanctuary breathing. I have missed your trust every hour of this silence, Valeria.\""
          )
        },
        {
          speaker: "valeria",
          stage: {
            left: { char: "bolbochan" },
            right: { char: "valeria", mood: L("Ледь помітний рум'янець", "Softening Warmth"), emote: "☕" }
          },
          text: L(
            "Вона повільно обхоплює срібний підсклянник обома долонями, гріючи холодні пальці об гаряче скло. «Я теж була несправедливою, Петре. Різала наказами там, де просто боялася показати слабкість... Бо якби в цьому кабінеті хтось побачив, скільки ви для мене важите, це стало б вироком нам обом».",
            "Slowly she wraps both palms around the silver holder, warming icy fingers against the hot glass. \"I was unfair to you too, Petro. I lashed out with regulations wherever I was afraid of betraying weakness... Because if anyone inside these walls guessed how much you mean to me, Lubyanka would turn it into a noose for us both.\""
          )
        },
        {
          text: L(
            "Я дістаю з кишені паперовий згорток із двома шматочками колотого цукру та сушеною малиною, які виміняв у Клави, і кладу поруч із її блюдцем. На кутиках суворих уст Валерії нарешті з'являється та рідкісна, жива усмішка, яку не бачив жоден генерал у Москві.",
            "From my coat pocket I draw a twist of clean paper holding two lumps of loaf sugar and dried raspberries bartered from Klava, setting them beside her saucer. At the corner of Valeria's stern lips dawns that rare, luminous smile no general in Moscow has ever witnessed."
          )
        },
        {
          speaker: "valeria",
          stage: {
            left: { char: "bolbochan", mood: L("Тепло взаємної поваги", "Restored Trust") },
            right: { char: "valeria", mood: L("Щира близькість", "Quiet Tenderness"), emote: "🕯️" }
          },
          text: L(
            "«Контрабандна малина в кабінеті держбезпеки... Ви безнадійний, Петре Миколайовичу». Вона легенько торкається своєю склянкою моєї, і тонкий кришталевий дзвін розганяє зимовий морок між нами: «Не залишайте мене більше по той бік тиші. Поки ми тримаємося разом — ми вистоїмо».",
            "\"Smuggled raspberries inside a State Security office... You really are incorrigible, Petro Mykolaiovych.\" Gently she touches her glass to mine, its clear crystalline chime dissolving the frost between us: \"Never leave me stranded on the far side of silence again. So long as we stand together, we endure.\""
          )
        }
      ];
    }

    if (tid === "sofiya") {
      return [
        {
          bg: warmSeasonBg || "lab",
          stage: {
            left: { char: "bolbochan", mood: L("Тихе каяття", "Gentle Humility"), emote: "☕" },
            right: { char: "sofiya", mood: L("Сумна зосередженість", "Quiet Hurt"), emote: "🌿" }
          },
          text: L(
            "У бічній радіохімічній ніші зали «Бімба-1» пахне сушеною м'ятою, озоном і старим київським папером. Біля вікна, замурованого памороззю, Софія мовчки перебирає скляні ампули; відколи між нами пробігла тінь нерозуміння, вона жодного разу не дорікнула мені вголос — лише її очі стали тихими й далекими, мов осінній Харків тридцять сьомого.",
            "In the side radiochemistry alcove of Hall Bimba-1, the air smells of dried mint, ozone, and old Kyiv ledger paper. Beside a frost-feathered lancet window Sofiya sorts glass vials in silence; ever since misunderstanding cast its shadow between us, she has uttered not a single reproach—yet her eyes have grown quiet and distant as autumn Kharkiv in thirty-seven."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Я обережно ставлю на край лабораторного столу, подалі від реактивів, дві гарячі склянки липового чаю на чистому рушничку. «Софіє... дозволиш присісти на хвилину? Тиша від людини, чию душу поважаєш найбільше, ранить глибше за будь-які крики ревізорів».",
            "Carefully clear of the reagent racks, I set two steaming glasses of linden-blossom tea atop a clean linen napkin. \"Sofiya... may I sit with you a moment? Silence from someone whose conscience I cherish cuts far deeper than any auditor's shouting.\""
          )
        },
        {
          speaker: "sofiya",
          stage: {
            left: { char: "bolbochan" },
            right: { char: "sofiya", mood: L("Стримує хвилювання", "Guarded Tenderness"), emote: "💧" }
          },
          text: L(
            "Її тонкі пальці завмирають над штативом; на обшлазі мого піджака вона мимоволі помічає вишиту нею ж крихітну синю волошку й тихо зітхає. «Я не сердилася на тебе, Петре. Просто злякалася... Коли ми сперечаємося про межу ризику й обережності, мені здається, ніби я знову стою на пероні й не можу втримати за руку тих, кого забирає ніч».",
            "Her slender fingers pause above the wooden rack; catching sight of the tiny blue cornflower she herself stitched onto my scorched cuff, she lets out a quiet breath. \"I wasn't angry with you, Petro. Only frightened... Whenever we clash over risk and restraint, I feel as if I am standing on that Kharkiv station platform again, unable to hold back the people night is taking away.\""
          )
        },
        {
          text: L(
            "Під лампами «Бімби-1» її каштанове волосся відливає теплим бурштином, але в кутиках очей лежить глибока зимова втома. У шарашці кожен носить власні шрами під білим халатом, та Софія завжди лікувала чужі рани перш ніж згадати про свої.",
            "Beneath Bimba-1's amber lamps her chestnut hair catches a warm copper gleam, yet deep winter weariness shadows the corners of her eyes. Inside a sharashka everyone wears invisible scars under a white lab coat, and Sofiya has always tended everyone else's wounds before naming her own."
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "bolbochan", mood: L("Щира повага", "Earnest Apology") },
            right: { char: "sofiya", mood: L("Уважний погляд", "Softening Gaze") }
          },
          text: L(
            "«Пробач мені мою впертість, Софіє, — кажу я лагідно, подаючи їй теплу склянку. — Ти нагадуєш нам про тендітність живого життя не зі страху, а з великої любові. Без твого бережного серця вся наша фізика перетворилася б на холодну московську механіку без совісті».",
            "\"Forgive my stubbornness, Sofiya,\" I say gently, lifting the warm glass into her hands. \"You remind us how fragile human lives are not out of timidity, but out of fierce love. Without your protective conscience, all our physics would curdle into cold Moscow machinery stripped of soul.\""
          )
        },
        {
          speaker: "sofiya",
          stage: {
            left: { char: "bolbochan" },
            right: { char: "sofiya", mood: L("Тепла сльоза й усмішка", "Touched & Warming"), emote: "☕" }
          },
          text: L(
            "Вона вдихає медовий аромат липового цвіту, і напруга повільно сходить із її плечей. «А ти пробач мені, коли я надто тривожуся за кожен твій крок. Я ж знаю, що за твоєю іронією й стоїчними вусами ховається людина, яка скоріше підставить під удар себе, ніж віддасть хоч одного товариша».",
            "She inhales the honeyed fragrance of linden blossom, and the tightness melts slowly from her shoulders. \"And forgive me when my anxiety pulls too tightly at your sleeve. I know well enough that behind your deadpan irony and stoic mustache stands a man who would take every blow himself before surrendering a single friend.\""
          )
        },
        {
          text: L(
            "З верхньої полиці безшумно зістрибує пухнастий кіт Товариш Шредінгер у маленькому в'язаному шарфику, вмощується просто між нашими ліктями й починає голосно муркотіти в такт далекому лічильнику Гейгера, немов затверджуючи мирну угоду.",
            "Down from an upper shelf leaps fluffy Comrade Schrödinger in his tiny knitted scarf, curling squarely between our elbows and purring in exact Geiger-counter cadence as though ratifying our peace treaty."
          )
        },
        {
          speaker: "sofiya",
          stage: {
            left: { char: "bolbochan", mood: L("Спокій біля неї", "Shared Peace") },
            right: { char: "sofiya", mood: L("Світла ніжність", "Serene Warmth"), emote: "✨" }
          },
          text: L(
            "Софія тихо сміється, гладячи руде котяче вухо, а потім її пальці легенько торкаються мого зап'ястя — теплі, довірливі й рідні. «Поглянь, навіть Шредінгер вважає, що зима за колючим дротом занадто холодна для образ. Дякую, що прийшов першим, Петре».",
            "Sofiya laughs softly, stroking one ginger ear before letting her warm fingers brush my wrist with familiar trust. \"Look—even Schrödinger rules that winter behind barbed wire is far too cold for bruised hearts. Thank you for coming to bridge the silence, Petro.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Ми цокаємося гарячими склянками біля колби із зеленими пагонами зимової м'яти. Поки за монастирськими мурами мете завірюха, тут, у колі її тихого світла, знову дихає живий Київ і незламна людська ніжність.",
            "We touch our hot tea glasses together beside her flask of green winter-mint shoots. While blizzards scour the monastery ramparts outside, inside the circle of her quiet light living Kyiv and unbreakable human tenderness breathe warm once more."
          )
        }
      ];
    }

    if (tid === "darya") {
      return [
        {
          bg: warmSeasonBg || "lab",
          stage: {
            left: { char: "bolbochan", mood: L("Приніс чай і пряники", "Bringing Tea & Gingerbread"), emote: "☕" },
            right: { char: "darya", mood: L("Вижимає свинцевий брус", "Lifting Lead Bricks in Silence"), emote: "💪" }
          },
          text: L(
            "Коли сержант Дар'я Громова ображена, вона не пише скарг і не влаштовує сцен — вона мовчки переставляє вісімдесятикілограмові свинцеві цеглини радіаційного екрана в дальньому кутку «Бімби-1», аж кам'яні плити підлоги глухо стугонять. Від нашої останньої суперечки вона старанно тримає статутну дистанцію в три кроки і дивиться поверх мого плеча.",
            "Whenever Sergeant Darya Gromova feels hurt, she writes no complaints and stages no scenes—she silently rearranges eighty-kilogram lead shielding bricks in the far corner of Hall Bimba-1 until the monastery flagstones thud. Ever since our last clash, she has kept a rigid three-pace regulation distance, staring strictly above my shoulder."
          )
        },
        {
          speaker: "darya",
          text: L(
            "Почувши мої кроки, Даша опускає свинцевий брус на дерев'яний піддон, витирає чоло рукавом гімнастерки й виструнчується по стійці «струнко». «Товаришу головний фізик! Обхід периметра завершено без пригод. Якщо маєте зауваження до служби конвою — доповідайте!»",
            "Hearing my footsteps, Dasha sets a lead block onto its timber pallet, wipes her brow on her tunic sleeve, and snaps stiffly to attention. \"Comrade Chief Physicist! Perimeter check completed without incident. If you have complaints regarding escort discipline—state them!\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "bolbochan", mood: L("Лагідна щирість", "Disarming Warmth") },
            right: { char: "darya", mood: L("Насторожена гордість", "Stiff Frontline Pride") }
          },
          text: L(
            "Я ставлю на ящик з інструментами два великі емальовані кухлі гарячого брусничного чаю і згорток медових пряників. «Є одне серйозне зауваження, сержантко Громова. Коли найкращий друг і охоронець уже третій день називає мене за посадою й ховає очі, в цій лабораторії стає холодніше, ніж у степу під Сталінградом».",
            "Atop a wooden instrument crate I set two tall enameled mugs of steaming lingonberry tea and a paper parcel of honey gingerbread. \"One serious complaint, Sergeant Gromova. When my truest friend and bodyguard calls me by rank for three straight days and refuses to meet my eyes, this laboratory grows colder than the steppe outside Stalingrad.\""
          )
        },
        {
          stage: {
            left: { char: "bolbochan" },
            right: { char: "darya", mood: L("Вуха червоніють", "Ears Turning Scarlet"), emote: "😳" }
          },
          text: L(
            "Сталева фронтова виправка Даші вмить дає тріщину; її щоки й кінчики вух заливає густий рум'янець, а великі сильні долоні ніяково стискають ремінь. Вона косує оком на пару над брусничним чаєм, але ще намагається втримати суворий тон.",
            "Dasha's iron frontline bearing cracks in an instant; a fierce blush floods her cheeks to the tips of her ears while her strong hands twist her belt strap awkwardly. She glances sideways at the fragrant steam curling above the lingonberry mugs, struggling to hold her gruff facade."
          )
        },
        {
          speaker: "darya",
          text: L(
            "«Та нічого я не ховаю очі, Петре... — бурмоче вона вже тихіше, сідаючи скраю на свинцевий піддон. — Просто я солдат, розумієш? Під Сталінградом усе було ясно: ось свій у траншеї, ось ворог попереду. А коли ми з тобою посварилися й ти відвернувся, мені стало так гірко під ребрами, наче я підвела свого командира».",
            "\"I'm not avoiding anybody's eyes, Petro...\" she mutters much more softly, lowering herself onto the edge of the timber pallet. \"I'm a soldier, see? At Stalingrad everything was simple: comrades in your trench, enemies out front. When you and I clashed and walked off angry, it ached under my ribs worse than letting down my squad.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "bolbochan", mood: L("Чесне слово товариша", "Humble Respect") },
            right: { char: "darya", mood: L("Слухає з відкритим серцем", "Listening Earnestly") }
          },
          text: L(
            "Я сідаю поруч із нею плечем до плеча й простягаю гарячий кухоль. «Ти жодного разу мене не підвела, Дашо — це я був занадто різким і не почув твоєї турботи. Ти бережеш кожного з нас як рідний взвод, і я прийшов попросити вибачення, бо без твоєї прямої, чесної вдачі ми тут пропадемо».",
            "I sit right beside her, shoulder to shoulder, pressing a hot mug into her calloused hands. \"You have never once let me down, Dasha—I was the one too stubborn to hear the care behind your words. You guard this whole laboratory like your own platoon, and I came to apologize properly, because without your fierce, honest heart we wouldn't last a week.\""
          )
        },
        {
          speaker: "darya",
          stage: {
            left: { char: "bolbochan" },
            right: { char: "darya", mood: L("Сяє від радості", "Melting Into a Grin"), emote: "☕" }
          },
          text: L(
            "Даша глибоко зітхає, робить великий ковток гарячого чаю і раптом усміхається так широко й світло, ніби з її широких плечей зняли тонну свинцю. «Ех, умієш же ти сказати, інтелігенціє київська, що в мене аж у носі защипало! І ти на мене не тримай зла — я часом гавкаю з переляку, щоб ви, розумники, голови під кулі не підставляли».",
            "Dasha lets out a huge breath, takes a grateful gulp of hot berry tea, and suddenly beams so brightly it looks as if a ton of lead just lifted off her shoulders. \"Oof, trust a Kyiv gentleman-scholar to talk until my nose stings! Don't hold my barking against me either—half the time I yell just to keep you brilliant fools from marching bareheaded into crossfire.\""
          )
        },
        {
          text: L(
            "Вона розламує найбільший медовий пряник навпіл і чесно віддає мені більшу половину. Коли я чемно притримую її кухоль, щоб підлити гарячого чаю з термоса, незламна сержантка Громова знову ніяково червоніє, мов дівчисько на весняному бульварі.",
            "Breaking the biggest honey gingerbread cleanly in two, she insists on handing me the larger half. When I courteously steady her mug to top it off from my thermos, unstoppable six-foot Sergeant Gromova blushes crimson all over again like a schoolgirl on a spring boulevard."
          )
        },
        {
          speaker: "darya",
          stage: {
            left: { char: "bolbochan", mood: L("Спина до спини", "Back to Back Again") },
            right: { char: "darya", mood: L("Вірна й щаслива", "Loyal & Beaming"), emote: "🔥" }
          },
          text: L(
            "«Усе, мир підписано за всіма правилами фронту! — вона легенько, по-товариськи штовхає мене плечем, ледь не зсунувши разом із ящиком. — Зима за колючим дротом нас не візьме, Петре, поки ми тримаємо оборону спиною до спини!»",
            "\"Alright then—truce ratified under full frontline regulations!\" She gives my shoulder an affectionate comradely nudge that nearly slides me off the crate. \"No winter behind barbed wire can break us, Petro, so long as we hold the line back to back!\""
          )
        }
      ];
    }

    if (tid === "marta") {
      return [
        {
          bg: warmSeasonBg || "lab",
          stage: {
            left: { char: "bolbochan", mood: L("Солодкий чай зі згущенкою", "Sweet Condensed-Milk Tea"), emote: "☕" },
            right: { char: "marta", mood: L("Ховається за осцилографом", "Hiding Behind Oscilloscope"), emote: "⚡" }
          },
          text: L(
            "Опівнічне гудіння трансформаторів на антресолі «Бімби-1» сьогодні звучить не тріумфально, а тужливо. Марта Ліндеманн сидить серед розібраних котушок і празьких годинникових шестерень, насунувши латунні окуляри на самі брови; замість звичних вигуків про четвертий вимір вона лише сумно крутить викруткою розряджений конденсатор.",
            "Tonight the midnight hum of transformers along Bimba-1's upper gallery sounds mournful rather than triumphant. Marta Lindemann sits curled amid dismantled coils and Prague clockwork gears with brass goggles pulled low over her brows; instead of grand proclamations about the Fourth Dimension, she gloomily pokes a dead capacitor with her screwdriver."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Помітивши мою тінь на сходах, вона квапливо відвертається до креслення й бурмоче з підкресленою академічною сухістю: «Герр доктор Болбочан, якщо ви піднялися конфіскувати мій резонатор за надмірний ентузіазм — не турбуйтеся, я вже сама вимкнула рубильник».",
            "Catching sight of my shadow on the iron stairs, she pivots briskly toward her schematic and mumbles with exaggerated academic stiffness: \"Herr Doktor Bolbochan, if you climbed up here to confiscate my resonator for excessive enthusiasm—spare yourself the trouble, I already pulled the main switch myself.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "bolbochan", mood: L("Тепла повага до колеги", "Gentle Collegial Warmth") },
            right: { char: "marta", mood: L("Ображений геній", "Wounded Young Prodigy") }
          },
          text: L(
            "«Я піднявся не вимикати твоє світло, Марто, а принести паливо для головного конструктора», — відповідаю я м'яко, ставлячи біля її ліктя паруючу склянку міцного чаю, щедро забіленого згущеним молоком, і два вафельні квадратики.",
            "\"I didn't climb up here to dim your spark, Marta—I brought high-octane fuel for our chief high-energy designer,\" I reply gently, setting down a steaming glass of dark tea swirled thick with sweet condensed milk alongside two crisp wafer squares."
          )
        },
        {
          stage: {
            left: { char: "bolbochan" },
            right: { char: "marta", mood: L("Окуляри на лобі, подив", "Goggles Raised in Surprise"), emote: "💧" }
          },
          text: L(
            "Марта зсуває латунні окуляри на забруднене графітом чоло; її великі фіалкові очі блищать під зеленою лампою осцилографа. У двадцять два роки опинитися в уральській шарашці через те, що цензор переплутав грецьку «сигму» з рунами, — достатній тягар, щоб будь-яке холодне слово від близької людини боліло стократ.",
            "Marta pushes her brass goggles up onto her graphite-smudged forehead; wide violet-gray eyes glisten under the oscilloscope's emerald trace. Landing inside a Ural prison lab at twenty-two because a censor mistook Greek Sigmas for runes is lonely enough—one sharp word from someone trusted wounds a hundredfold."
          )
        },
        {
          speaker: "marta",
          text: L(
            "«Ви... ви не сердитеся на мене? — голос „Фрау Бліц“ раптом стає зовсім тихим, по-дитячому щирим. — Мій батько у Празі казав, що коли дві шестерні в годиннику сходяться під неправильним кутом, ламаються найтонші зубці. Коли ми посварилися, мені здалося, що в цьому крижаному монастирі я знову залишилася зовсім чужою».",
            "\"You... you aren't fed up with me?\" All 'Frau Blitz' bravado vanishes into a small, achingly earnest voice. \"My father in Prague always said when two clockwork gears mesh at a bad angle, the finest teeth snap first. After we argued, I felt completely foreign and alone inside this frozen monastery all over again.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "bolbochan", mood: L("Щире вибачення", "Sincere Apology") },
            right: { char: "marta", mood: L("Вслухається в кожне слово", "Hanging on Every Word") }
          },
          text: L(
            "«Ти тут ніколи не будеш чужою, Марто. Пробач мені, що в гарячці суперечки я говорив із тобою зверхньо, замість вислухати як рівну. Твоя безмежна допитливість і сміливість думки — це те, заради чого взагалі існує справжня наука за цими гратами».",
            "\"You will never be a stranger to us, Marta. Forgive me for speaking impatiently over you in the heat of debate instead of listening to you as an equal peer. Your fearless curiosity is the very pulse that keeps real science alive behind these bars.\""
          )
        },
        {
          speaker: "marta",
          stage: {
            left: { char: "bolbochan" },
            right: { char: "marta", mood: L("Гріє руки об склянку", "Warming Hands & Heart"), emote: "☕" }
          },
          text: L(
            "Вона жадібно обіймає гарячу склянку обома долонями, робить ковток солодкого чаю зі згущенкою й тихо шморгає носом, ховаючи щасливу усмішку за парою. «Ох, герр Петре... цей чай має щонайменше чотириста електрон-вольт чистої теплової доброти! І ви мені пробачте, якщо я інколи забуваю про запобіжники».",
            "Eagerly wrapping both small hands around the hot glass, she sips the sweet condensed-milk tea and sniffles softly, hiding a radiant smile behind rising steam. \"Oh, Herr Petro... this tea carries at least four hundred electron-volts of pure thermal kindness! Forgive me too whenever my equations outrun the safety fuses.\""
          )
        },
        {
          text: L(
            "За хвилину вона вже жваво хрумтить вафлею і присуває до мене свій празький зошит, показуючи олівцеву поправку, яку вивела спеціально, щоб уберегти наші котушки від перевантаження. Її плече довірливо притуляється до мого рукава над зеленим сяйвом екрана.",
            "Within a minute she is happily crunching her wafer square and sliding her Prague notebook across the bench, pointing out a neat pencil damping term she derived specifically to protect our coils from overload. Her shoulder leans trustingly against my sleeve above the glowing green cathode tube."
          )
        },
        {
          speaker: "marta",
          stage: {
            left: { char: "bolbochan", mood: L("Синхронний ритм", "Back in Phase") },
            right: { char: "marta", mood: L("Осяяна натхненням", "Radiant Spark Restored"), emote: "✨" }
          },
          text: L(
            "«Тепер фазовий синхронізм відновлено на сто відсотків! — шепоче Марта, сяючи фіалковими очима. — Жодна уральська зима не зупинить наш годинник, поки ми налаштовуємо його разом, докторе Болбочан!»",
            "\"Phase synchronization is now restored to one hundred percent!\" Marta whispers, violet eyes shining bright again. \"No Ural winter on earth can stop our clockwork so long as we calibrate it together, Doktor Bolbochan!\""
          )
        }
      ];
    }

    if (tid === "klava") {
      return [
        {
          bg: warmSeasonBg || "kitchen",
          stage: {
            left: { char: "bolbochan", mood: L("Прийшов без гордості", "Coming Without Pride"), emote: "☕" },
            right: { char: "klava", mood: L("Холодна одеська іронія", "Wounded Odessa Armor"), emote: "📻" }
          },
          text: L(
            "У підсобці за монастирською пекарнею тихо шипить самовар, але сьогодні тут немає ні тихого свінгу на рентгенівських ребрах, ні лукавого сміху Клави Зайцевої. Вона перебирає накладні на борошно з таким непроникним обличчям, якого я не бачив навіть під час обшуків комендатури.",
            "Behind the monastery bakehouse the brass samovar hisses softly, yet tonight there is neither hushed swing spinning on X-ray ribs nor Klava Zaitseva's teasing laughter. She sorts flour invoices with an expression more impenetrable than any face she ever wore during an NKVD raid."
          )
        },
        {
          speaker: "klava",
          text: L(
            "Не повертаючи голови, Клава сухо клацає рахівницею: «Якщо ти за пайковим цукром, Петре Миколайовичу, то склад зачинено на переоблік. На сьогодні жарти закінчилися, рентгенівські платівки теж».",
            "Without turning her head, Klava clicks an abacus bead dryly: \"If you came for ration sugar, Petro Mykolaiovych, supply is closed for inventory. Odessa jokes are out of stock tonight, and so are X-ray records.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "bolbochan", mood: L("Міцний чай і курага", "Strong Tea & Apricots") },
            right: { char: "klava", mood: L("Прихований біль", "Guarded Ache") }
          },
          text: L(
            "Я сам наливаю дві склянки темного, по-одеському міцного чаю, кладу на блюдце жменьку бурштинової кураги й ставлю перед нею. «Я прийшов не як клієнт складу, Клаво. Я прийшов до людини, яка пів зими тримала на своїх плечах нашу надію й тепло, — попросити вибачення за власну черствість».",
            "Pouring two glasses of dark, Odessa-strong tea myself, I set a saucer of amber dried apricots before her elbow. \"I didn't come to the quartermaster's counter, Klava. I came to the woman who has carried half this camp's hope and warmth on her shoulders all winter—to apologize honestly for hurting you.\""
          )
        },
        {
          stage: {
            left: { char: "bolbochan" },
            right: { char: "klava", mood: L("Знімає маску іронії", "Dropping the Mask"), emote: "💧" }
          },
          text: L(
            "Її пальці завмирають на кістяшках рахівниці. Клава завжди ховає вразливість за зухвалим примруженням смарагдових очей і гострим одеським слівцем, бо на Молдаванці й на етапах сльози коштують надто дорого. Та зараз її плечі повільно опускаються.",
            "Her fingers go still along the wooden beads. Klava always masks every vulnerability behind an audacious emerald wink and razor-sharp Odessa banter, because in Moldavanka alleys and prisoner transports tears cost far too dearly. Right now, though, her shoulders slowly sink."
          )
        },
        {
          speaker: "klava",
          text: L(
            "«Думаєш, залізна Клава все проковтне й віджартується, еге ж? — тихо каже вона, нарешті підводячи на мене темні, незвично серйозні очі. — Коли чужі кричать — мені байдуже, я з них тільки посміюся. А коли ти дивишся на мене як на пусту авантюристку, мені раптом стає так зимно, ніби Чорне море замерзло до дна».",
            "\"Everyone figures iron Klava shrugs off anything with a wisecrack, don't they?\" she says quietly, lifting unusually solemn eyes to mine. \"When strangers bark orders, I laugh in their teeth. When *you* look through me like some reckless opportunist, it feels as if the Black Sea itself froze solid to the seabed.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "bolbochan", mood: L("Відверте визнання", "Deep Sincerity") },
            right: { char: "klava", mood: L("Слухає без броні", "Unarmored & Listening") }
          },
          text: L(
            "«Я ніколи не вважав тебе пустою, Клаво — навпаки, без твого вільного духу й відчайдушної доброти цей монастир давно став би могильним склепом. Пробач мені, що в суперечці поранив тебе. Ти заслужила не докорів, а глибокої поваги й тепла».",
            "\"I have never once thought you shallow, Klava—without your free spirit and fierce generosity this monastery would have turned into a tomb months ago. Forgive me for wounding you in anger. You deserve gratitude and tenderness, never coldness from me.\""
          )
        },
        {
          speaker: "klava",
          stage: {
            left: { char: "bolbochan" },
            right: { char: "klava", mood: L("Тепла одеська усмішка", "Warm Odessa Smile"), emote: "☕" }
          },
          text: L(
            "Вона бере гарячу склянку, гріє об неї щоку і видає тихий, теплий видих — майже муркотіння. «Ох, Петре... добре, що ніхто на Привозі не бачить, як Клавдія Зайцева тане від однієї склянки чаю та чесного київського слова. І ти мені вибач, що пирхала як дика кішка».",
            "Lifting the hot glass, she presses it briefly against her cheek with a low, warm exhale. \"Lord help me, Petro... good thing nobody at Privoz Market can see Klavdiya Zaitseva melting over one glass of tea and an honest Kyiv apology. Forgive me too for spitting sparks like an alley cat.\""
          )
        },
        {
          text: L(
            "Вона бере сонячну курагу з блюдця, підсовує другу мені й вільним рухом вмикає на мінімальну гучність крихітний патефон під мішком борошна — з блакитної рентген-платівки ледь чутно пливе оксамитовий кларнет.",
            "Plucking a golden dried apricot from the saucer and nudging a second toward my hand, she reaches beneath a flour sack to click on her miniature gramophone at whisper volume—velvety clarinet blues drifting faintly off a glowing blue chest X-ray."
          )
        },
        {
          speaker: "klava",
          stage: {
            left: { char: "bolbochan", mood: L("Знову союзники", "Warm Complicity") },
            right: { char: "klava", mood: L("Блиск в очах", "Sparkle Restored"), emote: "🎷" }
          },
          text: L(
            "«Пий чай, професоре, поки гарячий, — шепоче Клава, тепло стискаючи мої пальці поверх підсклянника. — Зима за дротом довга, але поки ми з тобою граємо в одному оркестрі — жоден мороз нам не указ».",
            "\"Drink your tea while it's scalding, Professor,\" Klava murmurs, squeezing my fingers warmly across the glass holder. \"Winter behind the wire is long, yet so long as you and I play in the same combo, no frost in Russia calls our tune.\""
          )
        }
      ];
    }

    if (tid === "nino") {
      return [
        {
          bg: warmSeasonBg || "kitchen",
          stage: {
            left: { char: "bolbochan", mood: L("Мирний чай із прянощами", "Peace-Offering Tea"), emote: "☕" },
            right: { char: "nino", mood: L("Гордий кахетинський гнів", "Fierce Georgian Pride"), emote: "🔥" }
          },
          text: L(
            "Біля великих хлібних печей монастирської кухні пахне печеним борошном і чебрецем, але мініатюрна Ніно Кіпіані зустрічає мене схрещеними на грудях руками й гордо піднятим підборіддям. Коли ображають грузинське серце, воно не холоне — воно палає, мов розжарене вугілля під кеці.",
            "Beside the great brick bread ovens of the monastery kitchen the air smells of toasted flour and thyme, yet four-foot-eleven Nino Kipiani greets me with folded arms and an imperiously tilted chin. When a Georgian heart is wounded, it never freezes—it glows like live embers beneath a clay baking dish."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«О, дивіться, хто згадав дорогу до печі! — її темні очі виблискують, хоча голос ледь помітно тремтить. — Якщо вам потрібні сухі цифри без душі й без застілля, докторе Болбочан, то в моїй печі сьогодні печуться тільки казенні сухарі!»",
            "\"Oh, look who remembered the road to the ovens!\" Her dark eyes flash fiercely, even as the faintest tremor betrays her voice. \"If all you value are dry numbers stripped of soul and fellowship, Dr. Bolbochan, tonight my hearth bakes nothing but regulation hardtack!\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "bolbochan", mood: L("Шанобливий уклін", "Courtly Humility") },
            right: { char: "nino", mood: L("Здивована його лагідністю", "Startled by Gentleness") }
          },
          text: L(
            "Я не сперечаюся — натомість шанобливо ставлю на дубовий стіл дві склянки гарячого чаю з корицею та баночку вишневого варення. «У Тбілісі кажуть, що навіть давня ворожнеча стихає, коли гість переступає поріг із відкритим серцем і просить миру, Ніно. Я був неправий і прийшов попросити у тебе прощення».",
            "Rather than argue, I bow slightly and set two steaming glasses of cinnamon tea alongside a small jar of sour-cherry preserves on the oak table. \"In Tbilisi they say even an old feud falls silent when a friend crosses the threshold bareheaded to ask peace, Nino. I was wrong, and I came to ask your forgiveness.\""
          )
        },
        {
          stage: {
            left: { char: "bolbochan" },
            right: { char: "nino", mood: L("Гнів тане миттєво", "Anger Melting Fast"), emote: "💧" }
          },
          text: L(
            "Уся грізна войовничість Ніно розсипається за одну мить. Вона кліпає густими віями, кусає губу й раптом відвертається до печі, швидко промокаючи кутик ока кінчиком червоної хустки.",
            "Every ounce of Nino's formidable ferocity crumbles in a heartbeat. Blinking thick dark lashes, she bites her lip and turns halfway toward the bricks, dabbing hastily at the corner of one eye with the fringe of her crimson shawl."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Ну навіщо ти так одразу... по-людськи, Петре! — схлипує вона напівсердито-напівніжно. — Я ж приготувала цілу промову на п'ять хвилин про те, який ти впертий! Ти розумієш, далеко від Кахетії, серед цих нескінченних снігів, ви всі стали моїм домом. Коли рідна людина відвертається — мені нема для кого пекти хліб!»",
            "\"Why do you have to speak so... humanly right off the bat, Petro!\" she sniffles, half-scolding and half-melting. \"I rehearsed a five-minute speech on how stubborn you are! Don't you see—a thousand leagues from Kakheti amid endless snow, all of you became my home. When someone dear turns cold, who is left for me to bake warm bread for?!\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "bolbochan", mood: L("Тепла вдячність", "Heartfelt Gratitude") },
            right: { char: "nino", mood: L("Слухає з трепетом", "Softening Completely") }
          },
          text: L(
            "«Твій хліб і твоє велике серце рятують нас від зневіри не менше, ніж фізика, Ніно, — кажу я щиро, подаючи їй гарячу склянку. — Пробач мені, що забув: за колючим дротом людина живе не самим пайком, а відчуттям, що за одним столом сидить родина».",
            "\"Your bread and your boundless heart save this camp from despair every bit as much as physics does, Nino,\" I say earnestly, placing the hot glass between her flour-dusted palms. \"Forgive me for forgetting that behind barbed wire people survive not on ration charts alone, but on knowing family sits across the table.\""
          )
        },
        {
          speaker: "nino",
          stage: {
            left: { char: "bolbochan" },
            right: { char: "nino", mood: L("Сяє крізь сльози", "Beaming Through Tears"), emote: "☕" }
          },
          text: L(
            "Ніно глибоко вдихає аромат кориці й вишні, і її обличчя враз розквітає сонячною тбіліською усмішкою. «Ах, Петре, з чаєм ти вгадав, але хіба можна миритися без гарячого сиру?! Зачекай три секунди — у мене за заслінкою схований маленький хачапурі саме на випадок, якщо тобі вистачить совісті прийти!»",
            "Inhaling the scent of cinnamon and tart cherry, Nino brightens all at once with a sun-drenched Tbilisi smile. \"Ah, Petro, your tea is worthy—yet who makes peace without molten cheese?! Wait three seconds—behind the damper I hid a small khachapuri just in case your conscience brought you back tonight!\""
          )
        },
        {
          text: L(
            "Дерев'яною лопаткою вона спритно вихоплює з-під теплого череня рум'яний, золотавий коржик, із якого тягнеться розплавлений сир, і розриває його просто над нашими склянками, обпікаючи пальці й щасливо сміючись.",
            "With a deft wooden paddle she whisks a golden-crusted cheese flatbread out from the warm hearth bricks, tearing it open right between our glasses in a fragrant puff of steam and stretching cheese while laughing happily over her singed fingertips."
          )
        },
        {
          speaker: "nino",
          stage: {
            left: { char: "bolbochan", mood: L("Тост за примирення", "Toast to Peace") },
            right: { char: "nino", mood: L("Щаслива тамада", "Radiant Tamada"), emote: "🍷" }
          },
          text: L(
            "Вона урочисто підіймає склянку чаю на рівень очей, мов келих рубінового сапераві: «За те, щоб жодна уральська хуртовина ніколи не вставала між нашими серцями, генацвале! Пий до дна — тепер у моєму домі знову тепло!»",
            "Solemnly she raises her tea glass level with my eyes like a goblet of ruby Saperavi: \"May no Ural blizzard ever blow cold between our hearts again, genatsvale! Drink deep—tonight warmth lives under our roof once more!\""
          )
        }
      ];
    }

    if (tid === "gena") {
      return [
        {
          bg: warmSeasonBg || "lab",
          stage: {
            left: { char: "bolbochan", mood: L("Гарячий чай для аспіранта", "Hot Tea for His Aspirant"), emote: "☕" },
            right: { char: "gena", mood: L("Колючий і самотній біля дошки", "Prickly & Lonely at the Slate"), emote: "✏️" }
          },
          text: L(
            "Пізно ввечері у порожній залі «Бімба-1» чути лише лютий скрип крейди. Аспірант Гена П'ятаков стоїть сам перед триметровою дошкою в потертому светрі зі штопаними ліктями, переписуючи інтеграли стиснутими, забіленими пальцями. Відколи між нами спалахнула сварка, його гучна бравада зникла — залишилася тільки вперта, загнана самотність.",
            "Late at night inside empty Hall Bimba-1, nothing stirs save the fierce scratch of chalk on slate. Aspirant Gena Pyatakov stands alone before the three-meter blackboard in a threadbare sweater with darned elbows, rewriting integrals with cramped, chalk-white fingers. Ever since our quarrel, his loud bravado has vanished into cornered, stubborn isolation."
          )
        },
        {
          speaker: "gena",
          text: L(
            "Побачивши мене краєм ока, Гена різко випростується й хапає ганчірку, ніби захищаючи свої рядки від удару. «Можете не перевіряти, Петре Миколайовичу! Я сам бачу збіжність у четвертому члені — і крейда тут просто сира від монастирської вогкості!»",
            "Catching sight of me out of the corner of his eye, Gena stiffens sharply and snatches the felt eraser as if shielding his equations from a blow. \"You don't need to audit it, Petro Mykolaiovych! I already spotted the fourth-term convergence myself—and the chalk in this damp monastery is soaked anyway!\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "bolbochan", mood: L("Без тіні зверхності", "Zero Condescension") },
            right: { char: "gena", mood: L("Ошелешений тоном", "Caught Off Guard") }
          },
          text: L(
            "Я м'яко притримую його зап'ястя, не даючи стерти рівняння, а другою рукою ставлю на підвіконня дві гарячі склянки солодкого чаю з лимонною цедрою та свіжу булку. «Не стирай, Гено. Четвертий член виписаний чисто. Я прийшов не екзаменувати тебе, а попросити вибачення».",
            "Gently I steady his wrist before he can wipe the slate, setting two hot glasses of sweet lemon-peel tea and a fresh bread roll onto the stone sill with my free hand. \"Don't erase it, Gena. That fourth term is clean work. I didn't come here to grade you—I came to apologize.\""
          )
        },
        {
          stage: {
            left: { char: "bolbochan" },
            right: { char: "gena", mood: L("Губиться без броні", "Defenses Collapsing"), emote: "😳" }
          },
          text: L(
            "Гена розгублено кліпає, ніби я щойно заговорив давньогрецькою; червона хвиля заливає його шию й вилиці. За всі його двадцять три роки бідного стипендіата старші академіки або кричали на нього, або списували з рахунків — ніхто ще не приходив до нього першим із чаєм і вибаченням.",
            "Gena blinks as if I just addressed him in classical Greek; a crimson flush climbs his neck to his cheekbones. Across all twenty-three years of his life as a penniless scholarship boy, senior professors either barked him down or cast him aside—nobody had ever walked up to him first carrying hot tea and an apology."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Вибачення? У мене?! — його голос зривається з високої ноти на хрипкий шепіт. — Та це ж я лізу поперед батька в пекло й кричу про Больцмана, щоб ніхто не подумав, ніби я дурень... Коли у тридцять восьмому забрали моїх харківських учителів, я поклявся довести, що чогось вартий. А коли ви від мене відвернулися, мені здалося — все, кінець».",
            "\"Apologize? To *me*?!\" His voice cracks from an indignant pitch down to a hoarse whisper. \"I'm the loudmouth bragging past Boltzmann every morning so nobody figures out how terrified I am of falling short... After they dragged away my Kharkiv teachers in thirty-eight, I swore I'd prove I belonged. When you turned cold on me, it felt like the floor dropped out.\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "bolbochan", mood: L("Щира віра в нього", "Genuine Pride in Him") },
            right: { char: "gena", mood: L("Сльози на віях", "Eyes Bright With Relief"), emote: "💧" }
          },
          text: L(
            "«Тобі не треба кричати, щоб довести мені свою цінність, Гено, — кажу я тепло, подаючи йому склянку. — Ти талановитий, чесний фізик і дорога мені людина. Пробач, що я відповів різкістю там, де мав просто вислухати тебе. За цим дротом зима занадто люта, щоб втрачати одне одного через амбіції».",
            "\"You never need to shout to prove your worth to me, Gena,\" I tell him warmly, pressing the hot tea glass into his chalk-dusted hands. \"You are a gifted, honest physicist and someone deeply dear to me. Forgive me for answering pride with sharpness when I owed you patience. Winter behind this wire is far too harsh to lose each other over bruised egos.\""
          )
        },
        {
          speaker: "gena",
          stage: {
            left: { char: "bolbochan" },
            right: { char: "gena", mood: L("Ховає розчулення в склянці", "Hiding Emotion Behind Steam"), emote: "☕" }
          },
          text: L(
            "Гена квапливо сьорбає гарячий чай, обпікає язик, кашляє і тре очі тильним боком зап'ястя, залишаючи на скроні смішну білу смужку крейди. «Тьху ти... ну й міцний чай заварили, аж очі пече! І ви мені пробачте, Петре Миколайовичу... Петре. Я ж за вас перед будь-якою комісією в огонь піду».",
            "Gena takes a hasty gulp of scalding tea, singes his tongue, coughs, and scrubs fiercely at his eyes with the back of one wrist—leaving an endearing streak of white chalk across his temple. \"Blast it... you brewed that tea strong enough to sting a fellow's eyes! Forgive my thick skull too, Petro Mykolaiovych... Petro. You know I'd walk through fire before any commission for you.\""
          )
        },
        {
          text: L(
            "Я дістаю чисту хустинку й легенько витираю крейдяну смугу з його скроні; Гена завмирає, червоніючи ще дужче, але не відсахнується — навпаки, вперше за тиждень видихає спокійно й довірливо, відламуючи половину теплої булки для мене.",
            "Drawing a clean handkerchief, I gently brush the chalk streak off his temple; Gena freezes, flushing bright scarlet, yet never pulls back—exhaling peacefully for the first time all week as he tears the warm bread roll in half to share with me."
          )
        },
        {
          speaker: "gena",
          stage: {
            left: { char: "bolbochan", mood: L("Разом біля дошки", "Side by Side Again") },
            right: { char: "gena", mood: L("Тепла відданість", "Fierce Devotion"), emote: "✨" }
          },
          text: L(
            "«Пийте чай, а тоді глянемо п'ятий рядок разом! — вже з теплою, живою усмішкою каже Гена, присуваючись ближче до мого плеча. — Коли ви поруч і не мовчите — мені навіть суха крейда не потрібна!»",
            "\"Drink up, and let's tackle line five side by side!\" Gena says with a warm, unguarded grin, leaning close against my shoulder. \"So long as you're standing beside me instead of silent across the room, I don't even mind damp chalk!\""
          )
        }
      ];
    }

    // Default / "rajesh": Dr. Rajesh 'Raj' Chatterjee
    return [
      {
        bg: warmSeasonBg || "lab",
        stage: {
          left: { char: "bolbochan", mood: L("Спроба зварити масала-чай", "Homemade Masala Chai Peace Offering"), emote: "☕" },
          right: { char: "rajesh", mood: L("Тиха гідна печаль", "Dignified Quiet Sorrow"), emote: "🕯️" }
        },
        text: L(
          "Навіть у найлютішу хуртовину доктор Раджеш Чаттерджі зазвичай сяє в коридорах Об'єкта-404, немов калькуттське літо. Саме тому бачити його сьогодні мовчазним біля замерзлого готичного вікна — з томиком Тагора на колінах і без звичної усмішки — майже фізично боляче.",
          "Even through the fiercest Ural gale, Dr. Rajesh Chatterjee normally walks the halls of Object-404 like six-foot-three of radiant Calcutta summer. Seeing him sit silent tonight beside a frost-locked Gothic lancet—a slim volume of Tagore closed on his knee, his habitual smile extinguished—aches almost physically."
        )
      },
      {
        speaker: "rajesh",
        text: L(
          "Коли я підходжу з двома гарячими склянками на підносі, Радж чемно підводиться на весь свій високий зріст і схиляє голову, але в його темних очах лежить обережна тінь. «Добрий вечір, докторе Болбочан. Якщо потрібні таблиці статистики Бозе для ранкового звіту — я вже поклав їх на ваш стіл».",
          "As I approach carrying two steaming glasses on a brass tray, Raj rises courteously to his full tall height and inclines his head, yet a guarded shadow lingers in his dark eyes. \"Good evening, Dr. Bolbochan. If you require the Bose-statistics tables for tomorrow's briefing, I placed them neatly on your desk an hour ago.\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "bolbochan", mood: L("Щира покора друга", "Humble Brotherly Warmth") },
          right: { char: "rajesh", mood: L("Вдихає знайомий аромат", "Recognizing Cardamom Steam") }
        },
        text: L(
          "«Таблиці зачекають до ранку, Радже. Сьогодні я вперше спробував сам заварити чай із кардамоном і гвоздикою за твоїм рецептом — боїться Бога, пропорції далекі від Калькутти, але я приніс його попросити у тебе пробачення».",
          "\"The tables can wait until morning, Raj. Tonight I tried brewing tea with crushed cardamom and clove from your recipe myself—heaven knows my proportions remain far south of Calcutta, yet I brought it hoping to ask your forgiveness.\""
        )
      },
      {
        stage: {
          left: { char: "bolbochan" },
          right: { char: "rajesh", mood: L("Очі теплішають", "Warmth Returning to Eyes"), emote: "✨" }
        },
        text: L(
          "Ніздрі Раджеша ледь помітно тремтять, вловлюючи теплий пряний дух кардамону серед монастирського холоду. Тінь відчуження на його обличчі здригається й тане, немов тонкий лід під весняним сонцем над Хуглі.",
          "Rajesh's nostrils flare gently as the fragrant warmth of cardamom and clove cuts through the monastery chill. Across his expressive face the frost of estrangement wavers and thaws like thin river ice beneath morning sun over the Hooghly."
        )
      },
      {
        speaker: "rajesh",
        text: L(
          "«Петре, друже мій... — його глибокий оксамитовий голос звучить тихо й проникливо. — Коли я тікав із московських політичних семінарів сюди, на край снігів, бо відмовився робити науку знаряддям ненависті, саме твоя чесність дала мені притулок. Тому, коли між нами виросла холодна стіна, мені здалося, що зима нарешті перемогла».",
          "\"Petro, my dear friend...\" His deep, velvety voice softens with emotion. \"When I fled Moscow's covert political seminars for the farthest snowbound lab on their map because I refused to turn physics into an instrument of hatred, your integrity gave me sanctuary. So when a wall of coldness rose between us, I feared winter had conquered us at last.\""
        )
      },
      {
        speaker: "bolbochan",
        stage: {
          left: { char: "bolbochan", mood: L("Глибока шана", "Unreserved Respect") },
          right: { char: "rajesh", mood: L("Слухає всім серцем", "Deeply Moved") }
        },
        text: L(
          "«Зима не переможе, поки ми вміємо визнавати власні помилки, Радже, — кажу я, дивлячись йому просто в очі. — Пробач мені мою різкість. Ти щодня зігріваєш кожного в цій шарашці, нічого не вимагаючи взамін, а я не зберіг тієї самої делікатності до твоєї гідності».",
          "\"Winter never wins so long as we still have the humility to own our faults, Raj,\" I reply, meeting his gaze squarely. \"Forgive my harsh words. Every day you warm every frightened soul inside this sharashka asking nothing in return, and I failed to guard your dignity with the same gentleness.\""
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "bolbochan" },
          right: { char: "rajesh", mood: L("Сонячна усмішка повертається!", "Radiant Calcutta Smile!"), emote: "☕" }
        },
        text: L(
          "Раджеш бере склянку довгими теплими пальцями, робить повільний ковток і раптом осяває нічну лабораторію своєю неповторною, широкою усмішкою. «О! Ти поклав утричі більше гвоздики, ніж треба, Петре — але за щирістю серця це найкращий масала-чай по цей бік Гімалаїв! І ти пробач мені моє мовчання».",
          "Taking the glass in his long warm hands, Rajesh savors one slow sip and suddenly lights up the dim laboratory with his unmistakable, beaming smile. \"Oh! You added three times too much clove, Petro—yet measured by honesty of heart, this is the finest masala chai north of the Himalayas! Forgive my wounded silence as well.\""
        )
      },
      {
        text: L(
          "Він дістає з кишені піджака маленьку бляшанку з підсмаженим мигдалем і цукатами імбиру, ділиться зі мною й розгортає Тагора на закладеній сторінці: «Той, хто приходить із миром у годину холоду, приносить весну раніше за календар».",
          "From his tweed coat pocket he produces a small tin of roasted almonds and candied ginger, sharing halves onto a napkin before opening Tagore to his ribboned page: \"He who walks across frost bearing reconciliation brings spring ahead of the calendar.\""
        )
      },
      {
        speaker: "rajesh",
        stage: {
          left: { char: "bolbochan", mood: L("Зігрітий дружбою", "Warmed & Reconciled") },
          right: { char: "rajesh", mood: L("Тепле світло серед снігів", "Summer in Deep Winter"), emote: "☀️" }
        },
        text: L(
          "Радж тепло кладе широку долоню мені на плече, і ми тихо цокаємося пряним чаєм біля засніженого вікна. «Колючий дріт може замкнути подвір'я, Петре, але він безсилий перед двома людьми, які бережуть світло одне в одному».",
          "Raj rests a broad, warm hand upon my shoulder as our spiced tea glasses clink softly beside the snow-banked pane. \"Barbed wire can fence a courtyard, Petro, yet it holds zero power over two hearts resolved to guard the light in one another.\""
        )
      }
    ];
  }

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 1. BESPOKE 8-COMPANION ESTRANGEMENT RECONCILIATION (9 BEATS PER ROUTE)
    // =========================================================================
    noir_reconcile_heroine: {
      chapter: () => L("ТЕПЛО ПРОЩЕННЯ • ЩИРА РОЗМОВА ЗА ЧАЄМ", "MENDING THE RIFT • HEART-TO-HEART OVER TEA"),
      bg: "lab",
      music: "tender",
      clearStage: true,
      lines: (st) => {
        const tid = (st.flags && st.flags.reconcileTarget) || "valeria";
        return getReconcileLines(tid, st);
      },
      choicePrompt: () => L("Як відновити взаємну довіру та тепло?", "How do you mend the rift and restore warmth?"),
      choices: (st) => {
        const tid = (st.flags && st.flags.reconcileTarget) || "valeria";
        const isMale = tid === "gena" || tid === "rajesh";
        return [
          {
            label: isMale
              ? L("🕯️ Щиро попросити вибачення, поділитися чаєм зі смаколиками й вислухати його серцем", "🕯️ Apologize sincerely with warm tea & treats, honoring his dignity and point of view")
              : L("🕯️ Щиро попросити вибачення, поділитися чаєм зі смаколиками й вислухати її серцем", "🕯️ Apologize sincerely with warm tea & treats, honoring her dignity and point of view"),
            tag: L("Повне примирення! (+12💗, знято образу)", "Reconciled! (+12💗, Resentment Cleared)"),
            onSelect: (s) => {
              if (s.resentment) s.resentment[tid] = 0;
              if ((s.affection[tid] || 0) < 16) s.affection[tid] = 16;
            },
            effects: { affection: { [tid]: 12 }, noRivalry: true, rubles: -4 },
            next: "week_after_weekday"
          }
        ];
      }
    },

    // =========================================================================
    // 2. MIDNIGHT IN THE 1775 CRYPT: PACT OF SOLIDARITY (15 BEATS)
    // =========================================================================
    noir_krutov_crypt_dilemma: {
      chapter: () => L("ОПІВНОЧІ В КАТАКОМБАХ • ОБІТНИЦЯ СОЛІДАРНОСТІ", "MIDNIGHT IN THE 1775 CRYPT • PACT OF SOLIDARITY"),
      bg: "catacombs",
      music: "noir",
      clearStage: true,
      lines: (st) => [
        {
          stage: {
            left: { char: "bolbochan", mood: L("Латунний ліхтар у руці", "Brass Lantern in Hand"), emote: "🕯️" },
            right: { char: "krutov", mood: L("Таємна тека доносів", "Secret Denunciation Dossier"), emote: "🐍" }
          },
          text: L(
            "Опівночі після січневих слухань комісії монастирські переходи тонуть у крижаній тиші. Коли я спускаюся кам'яними сходами до катакомб 1775 року перевірити радонові датчики під вівтарем, із тіні вологої арки виринає розлючений академік Аркадій Крутов. Його каракулевий комір присипаний снігом, а під пахвою він судомно стискає перев'язану суворим шнуром шкіряну теку.",
            "At midnight after the January Commission hearing, the monastery passages drown in freezing silence. As I descend the worn stone steps toward the 1775 Zaporozhian catacombs to check the sub-altar radon gauges, a seething Academician Arkady Krutov steps out of a damp archway shadow. Snow flecks his astrakhan collar, and beneath one arm he clutches a cord-bound leather dossier."
          )
        },
        {
          speaker: "krutov",
          text: L(
            "«Святкувати рано, громадянине Болбочан! — сичить він, і блакитнувате світіння підземних кристалів холодно відбивається у його скельцях. — Ви думали, публічне приниження дійсного члена Академії перед генералом Зубовим минеться вам за красиві київські рівняння?»",
            "\"Celebrate nothing, Citizen Bolbochan!\" he hisses, the faint cyan luminescence of subterranean mineral veins glinting coldly across his spectacles. \"Did you truly imagine humiliating a full Moscow Academician before General Zubov would go unanswered over clever Kyiv equations?\""
          )
        },
        {
          speaker: "bolbochan",
          stage: {
            left: { char: "bolbochan", mood: L("Холодна витримка", "Unflinching Calm") },
            right: { char: "krutov", mood: L("Отруйний тріумф", "Venomous Triumph") }
          },
          text: L(
            "Я підіймаю латунний ліхтар трохи вище, не відступаючи ні на сходинку: «Комісія розійшлася годину тому, Аркадію Борисовичу, а ваш підроблений графік розсипався під елементарною перевіркою. Що ви забули під старою козацькою ризницею о пів на першу ночі?»",
            "Raising my brass oil lantern half a handbreadth without yielding a single step, I answer evenly: \"The Commission adjourned an hour ago, Arkady Borisovich, and your fabricated curves collapsed under elementary arithmetic. What brings you beneath an eighteenth-century Cossack sacristy after midnight?\""
          )
        },
        {
          speaker: "krutov",
          sfx: "stamp",
          text: L(
            "Крутов ляскає долонею по сургучевій печатці на шкіряній теці: «Тут — не фізика, Болбочане. Тут — вісімнадцять сторінок для Особливого сектору Луб'янки! О шостій ранку мій спецвагон рушає зі Свердловська на Москву, і до вечора ця тека ляже просто на стіл заступника наркома!»",
            "Krutov slaps his gloved palm across the crimson wax seal on his leather folder: \"Physics isn't inside this binder, Bolbochan—eighteen pages for Lubyanka's Special Sector are! At six o'clock sharp my sleeper leaves Sverdlovsk for Moscow, and by nightfall this file lands directly on the Deputy Commissar's desk!\""
          )
        },
        {
          speaker: "krutov",
          text: L(
            "Він нахиляється ближче, смакуючи кожне прізвище мов вирок: «Тут усе! Як безпартійний космополіт Бергер покриває ваші закриті семінари. Як недобитий харківський віршомаз Остап ховає крамольні рукописи за грубкою. І як кожна ваша вірна спільниця прикривала антирадянське кубло під дахом реактора!»",
            "Leaning closer across the stair rail, he savors each name like a firing-squad warrant: \"Every last thread is documented! How rootless cosmopolitan Berger shields your closed seminars. How unrepentant Kharkiv versifier Ostap hides seditious manuscripts behind the barracks stove. And how every woman covering for you turned a state reactor hall into a nationalist nest!\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Під склепінням крипти 1775 року, де колись замуровані запорожці Кущівського куреня вирізьбили на камені свій останній хрест, його слова відлунюють знайомим могильним холодом тридцять сьомого. Один підпис такого кар'єриста вже зламав десятки життів в УФТІ та київських інститутах.",
            "Beneath the vaulted 1775 crypt where captive Zaporozhian Cossacks of Kushchivka Kurin once carved their final cross into living limestone, his threats echo with the grave-chill of nineteen thirty-seven. A single denunciation from careerists like him had already shattered dozens of brilliant lives across Kharkiv and Kyiv."
          )
        },
        {
          text: L(
            "Крутов самовдоволено поправляє ремінець теки й ступає до виходу: «Насолоджуйтеся останніми тижнями на волі, докторе. Коли зі Свердловська приїде слідча бригада за статтею п'ятдесят вісім, навіть генерал Зубов не витягне ні старого Бергера, ні ваших дівчат!» — та раптом на верхньому майданчику глухо клацає важкий дубовий засув.",
            "Smirking, Krutov tightens the dossier cord and turns to climb the steps: \"Savor your final weeks above ground, Doctor. Once Sverdlovsk dispatches an Article 58 tribunal, not even General Zubov will pull old Berger or your precious staff out of Kolyma!\"—then, high at the stairhead, a heavy oak iron bolt slides shut with a resonant thud."
          )
        },
        {
          cg: "cg_krutov_noir",
          clearStage: true,
          text: L(
            "Крутов здригається й сахається назад, а з бічних ніш катакомб, де блакитні кристали мерехтять у вологому камені, в тепле бурштинове коло мого латунного ліхтаря безшумно виходять троє. Праворуч — спокійний, незворушний **професор Лев Бергер**; ліворуч — бліда, але рішуча **Софія Вишневська**; а позаду на сходах — **майор Валерія Воронова** з накинутою на плечі темною шинеллю НКВС.",
            "Krutov flinches backward down two risers as three figures step silently out of the cyan-lit crystal alcoves into the warm amber circle of my brass oil lantern. To my right stands composed, unshakeable **Prof. Lev Berger**; to my left, pale yet resolute **Sofiya Vyshnevska**; and blocking the steps behind him, **Major Valeria Voronova** with her dark NKVD greatcoat draped across her shoulders."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Ви забули перше правило режимного об'єкта, академіку Крутов, — крижаним голосом карбує Валерія, спускаючись на одну сходинку вниз, поки нагорі за дубовими дверима глухо кашляє вартовий старшини Чумака. — Жоден документ не залишає периметр Об'єкта-404 без візи начальника режиму. А біля верхніх дверей зараз чергують фронтовики триста дванадцятого батальйону».",
            "\"You overlooked rule one of a closed security perimeter, Academician Krutov,\" Valeria clips out in ice-edged calm, descending a step while one of Starshina Chumak's sentries clears his throat beyond the bolted oak door above. \"No dossier leaves Object-404 without the Facility Overseer's countersignature—and veterans of the 312th Guard Battalion hold the upper landing tonight.\""
          )
        },
        {
          speaker: "krutov",
          text: L(
            "Обличчя Крутова сіріє під світлом ліхтаря; він притискає шкіряну теку до грудей обома руками, мов спійманий злодій. «Товаришко майор! Ви в своєму розумі?! Це змова з підслідними зеками! Якщо я запізнюся на шестигодинний московський потяг, ревізор Морозов у Свердловську підніме тривогу по всьому Уралу!»",
            "Krutov's face turns ash-gray in the lantern glow; he clutches the leather binder against his chest with both hands like a cornered pickpocket. \"Comrade Major! Have you lost your mind?! This is collusion with prisoner-specialists! If I miss the six-o'clock Moscow express, Colonel Morozov in Sverdlovsk will sound an alarm across the entire Urals!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Професор Бергер поправляє окуляри на переніссі й дивиться на тремтячого донощика без ненависті — лише з глибоким, сумним спокоєм мудреця. «Ми вже бачили таких, як ви, у тридцять сьомому, Аркадію Борисовичу. Тоді ми мовчали поодинці, сподіваючись, що гроза омине невинних. Більше ми своїх дітей і колег на поталу не віддамо».",
            "Prof. Berger adjusts his wire spectacles and regards the trembling informer without hatred—only the deep, sorrowful calm of an elder who has seen empires devour their own. \"We watched men like you work in nineteen thirty-seven, Arkady Borisovich. Back then we stayed silent one by one, praying lightning would spare the innocent. Never again will we surrender our students and friends.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія повертається до мене, тримаючи в руках медичний журнал радонового контролю та свічку для печатки: «Петре, в моїх руках ми ніколи не уподібнимося катам — ми не проллємо крові. Але в старій козацькій ніші за вівтарем 1775 року камінь сухий і надійний, а на станції вже чекає Раджеш із термосом гарячого чаю для конвойних».",
            "Sofiya turns toward me holding the medical radon-monitoring register and a stick of sealing wax: \"Petro, under our roof we will never mirror our jailers—no blood will stain these stones. Yet behind the 1775 Cossack altar niche the masonry sits dry and hollow, and out by the motor pool Rajesh is already waiting with a thermos of spiced tea for the escort driver.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Послухай мене уважно, Петре, — тихо додає Лев Соломонович, кладучи теплу суху долоню біля мого ліхтаря. — Перед нами три шляхи до світанку. Ми можемо оголосити в катакомбах надзвичайний карантин „радонової лихоманки“, замкнути Крутова в лазареті на тиждень, а його чорну теку замурувати просто тут, у козацькій схованці — хоча це неминуче викличе слідство зі Свердловська».",
            "\"Weigh our three paths carefully before dawn, Petro,\" Lev Solomonovych adds quietly, resting a dry, steady hand near my lantern rim. \"We can declare an emergency 'acute radon-fever quarantine,' confine Krutov inside the infirmary ward for a week, and wall his black dossier straight inside this 1775 Cossack niche—daring defiance, though Sverdlovsk will surely send an investigator.\""
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Або діяти тонше, — стишує голос Валерія, позираючи на кишеньковий годинник. — Поки Раджеш і Чумак затримують сани біля воріт, вилучити доносні аркуші з його теки, підмінити їх нешкідливими таблицями ізотопів і відправити Крутова до Москви з порожніми руками. А третій шлях — офіційний: я й ви підписуємо з ним жорсткий протокол закритого режиму та особистого нагляду в обмін на спалення теки просто зараз».",
            "\"Or act by sleight of hand,\" Valeria murmurs, glancing down at her pocket watch. \"While Rajesh and Chumak delay his sleigh at the gate, we strip the denunciation leaves from his folder, substitute harmless isotope tables, and put him on the Moscow train empty-handed. The third road is institutional: you and I co-sign a strict closed-regime supervision protocol trading tighter reins for burning his pages before our eyes.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Полум'я латунного ліхтаря освітлює чотири обличчя, об'єднані однією зимовою таємницею під склепінням 1775 року. До відправлення свердловського експреса залишається чотири години — і рішення, яке я прийму зараз, зв'яже нашу совість і долю до самого літа.",
            "The brass lantern's flame illuminates four faces bound by a single winter secret beneath the 1775 vault. Four hours remain until the Sverdlovsk express pulls out into the blizzard—and whichever pact I seal tonight binds our conscience and our survival all the way to summer."
          )
        }
      ],
      choicePrompt: () => L("Опівнічний вибір у крипті 1775 року: як врятувати своїх людей?", "Midnight in the 1775 Crypt: How do you protect your people together?"),
      choices: (st) => [
        {
          label: L("🗽 Зухвалий карантинний завал — Ізолювати Крутова під актом «гострої радонової лихоманки», а його теку замурувати у козацькій ніші 1775 року!", "🗽 Daring Radon-Quarantine Cover-Up — Confine Krutov under an emergency 'radon fever quarantine' & wall his dossier inside the 1775 Cossack niche!"),
          tag: L("🗽 Свобода +18 | Таємниця під слідством! (+10% Підозра)", "🗽 Liberty +18 | High-Stakes Cover-Up! (+10% NKVD)"),
          effects: { moral: 18, suspicion: 10, dignity: 12, flags: { krutovKilled: true } },
          next: (st) => { st.week = 17; return "week_weekday_hub"; }
        },
        {
          label: L("🕯️ Тиха підміна в тумані — Поки Раджеш затримує супровід гарячим чаєм, вилучити доноси з теки й сховати оригінали під склепінням", "🕯️ Quiet Midnight Dossier Swap — While Raj delays the escort with hot masala chai, swap Krutov's pages & seal the originals in the crypt"),
          tag: L("🗽 Свобода +10 | -5% Підозра | +6% Бімба", "🗽 Liberty +10 | -5% NKVD | +6% Bimba"),
          effects: { moral: 10, suspicion: -5, bimba: 6, flags: { krutovQuarantined: true } },
          next: (st) => { st.week = 17; return "week_weekday_hub"; }
        },
        {
          label: L("🏛️ Протокол суворого контролю — Підписати офіційне зобов'язання особистого нагляду та закритого режиму в обмін на недоторканність Бергера й колег", "🏛️ Strict Protective Order Pact — Sign an official closed-regime protocol trading tighter supervision for everyone's guaranteed safety"),
          tag: L("🏛️ Порядок -26 | -14% Підозра | Всі у безпеці", "🏛️ Order -26 | -14% NKVD | Staff Shielded"),
          effects: { moral: -26, suspicion: -14, flags: { krutovPact: true } },
          next: (st) => { st.week = 17; return "week_weekday_hub"; }
        }
      ]
    },

    // =========================================================================
    // 3. FEBRUARY 1944: INSPECTOR MOROZOV & THE SHARED ALIBI (14 BEATS)
    // =========================================================================
    noir_investigation_coverup: {
      chapter: () => L("ЛЮТИЙ 1944 • РЕВІЗОР МОРОЗОВ І СПІЛЬНЕ АЛІБІ", "FEB 1944 • INSPECTOR MOROZOV & SHARED ALIBI"),
      bg: "office",
      music: "noir",
      clearStage: true,
      lines: (st) => {
        const flags = st.flags || {};
        const janCaseUk = flags.krutovKilled
          ? "«Академіка Крутова протримали сім діб в ізоляторі під приводом гострої радонової лихоманки, — сухо карбує Морозов, гортаючи свій сірий блокнот, — а вісімнадцять сторінок його січневого спецдонесення зникли без сліду між залою слухань і лазаретом!»"
          : flags.krutovQuarantined
            ? "«Академік Крутов привіз до Москви шкіряну теку під власним сургучем, — крижано цідить Морозов, — але замість вісімнадцяти сторінок політичного звіту всередині виявилися нешкідливі таблиці розпаду барію! Хтось розпечатав пакет просто у вас під носом!»"
            : "«Хоча ви з майором Вороновою підписали з Крутовим січневий протокол суворого режиму, — підозріло примружується Морозов, — у реєстрі свердловського спецзв'язку досі бракує його первинного додатку № 4 про благонадійність персоналу!»";
        const janCaseEn = flags.krutovKilled
          ? "\"Academician Krutov was held seven full days in quarantine under a sudden diagnosis of acute radon fever,\" Morozov clips out from his gray notebook, \"and eighteen pages of his January security dispatch vanished without trace between your hearing hall and the infirmary!\""
          : flags.krutovQuarantined
            ? "\"Academician Krutov arrived in Moscow bearing a leather folder under intact wax,\" Morozov drawls icily, \"yet instead of eighteen pages of political findings, its sleeve held harmless barium-decay tables! Someone unsealed that pouch inside your perimeter!\""
            : "\"Even though you and Major Voronova co-signed January's closed-regime supervision protocol with Krutov,\" Morozov narrows his eyes suspiciously, \"Sverdlovsk courier registries still show Appendix No. 4 on staff reliability unaccounted for!\"";

        const cryptClueUk = flags.krutovKilled
          ? "Він кладе на сукно столу свіжий уламок сірого вапняного розчину: «Більше того — за козацьким вівтарем 1775 року мої люди помітили нішу зі свіжою зимовою кладкою та п'ять крапель бджолиного воску на третій сходинці»."
          : flags.krutovQuarantined
            ? "Він викладає на сукно столу зішкріб червоного сургучу в пробірці: «На третій сходинці під вівтарем 1775 року знайдено п'ять крапель бджолиного воску й крихту свіжого сургучу, ідентичну печатці московської теки»."
            : "Він викладає на сукно столу паперовий пакетик із попелом та воском: «На третій сходинці під вівтарем 1775 року знайдено п'ять крапель воску й попіл тонкого друкарського паперу, спаленого тієї ж січневої опівночі».";
        const cryptClueEn = flags.krutovKilled
          ? "Onto the green baize desk he drops a fresh chip of pale lime mortar: \"Better still—behind the 1775 Cossack altar my orderlies noted a recess sealed with fresh winter mortar, plus five drippings of beeswax on the third stone riser.\""
          : flags.krutovQuarantined
            ? "Onto the green baize desk he sets a glass vial containing a shaving of crimson sealing wax: \"On the third stone riser beneath the 1775 altar I measured five beeswax drippings and a flake of fresh wax matching Krutov's Moscow binder.\""
            : "Onto the green baize desk he lays an envelope of charred paper ash and wax: \"On the third stone riser beneath the 1775 altar I measured five beeswax drippings beside the ash of onion-skin typescript burned that very January midnight.\"";

        return [
          {
            stage: {
              left: { char: "valeria", mood: L("Крицева витримка", "Steel Protective Poise"), emote: "📋" },
              right: { char: "bolbochan", mood: L("Незворушні вуса", "Deadpan Calm"), emote: "🕯️" }
            },
            text: L(
              "Лютнева хуртовина замітає колючий дріт Об'єкта-404 по самі вартові вежі, коли зі Свердловська без попередження прибуває особливий ревізор НКДБ полковник Морозов — сухий, сивий слідчий із нікельованим штангенциркулем у кишені шинелі. Вже три години він сидить у кабінеті Валерії, звіряючи кожну хвилину ночі шістнадцятого січня.",
              "A February blizzard buries Object-404's barbed wire halfway up the watchtowers when Special NKGB Inspector Colonel Morozov arrives unannounced from Sverdlovsk—a gaunt, iron-gray investigator carrying steel vernier calipers in his greatcoat pocket. For three straight hours he has occupied Valeria's desk, auditing every minute of midnight, January sixteenth."
            )
          },
          {
            speaker: "morozov",
            speakerName: L("Полковник Морозов", "Colonel Morozov"),
            speakerTitle: L("Особливий ревізор зі Свердловська", "Special Inspector from Sverdlovsk"),
            sfx: "stamp",
            text: L(janCaseUk, janCaseEn)
          },
          {
            speaker: "morozov",
            speakerName: L("Полковник Морозов", "Colonel Morozov"),
            speakerTitle: L("Особливий ревізор зі Свердловська", "Special Inspector from Sverdlovsk"),
            text: L(cryptClueUk, cryptClueEn)
          },
          {
            speaker: "valeria",
            stage: {
              left: { char: "valeria", mood: L("Крижаний офіційний тон", "Impeccable Official Calm") },
              right: { char: "bolbochan", mood: L("Тиха підтримка", "Silent Solidarity") }
            },
            text: L(
              "Жоден м'яз не здригається на обличчі Валерії, коли вона простягає ревізору прошитий журнал комендатури. «Товаришу полковник, підземні ходи під ризницею входять до контуру радіаційної вентиляції „Бімби-1“. Віск використовується лаборантами для герметизації скляних пробовідбірників радону щотижня».",
              "Not a muscle flickers across Valeria's cheek as she slides the ribbon-stitched commandant ledger before him. \"Colonel Morozov, the sub-sacristy vaults form part of Bimba-1's radon-ventilation circuit. Technicians use beeswax every week to seal glass gas-sampling ampoules down on those steps.\""
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              "«Саме так, громадянине полковник, — спокійно підтверджую я, схрестивши руки за спиною. — При мінус тридцяти гумові прокладки дубіють і пропускають газ, тому ми з професором Бергером давно затвердили воскову заливку за старим київським лабораторним регламентом».",
              "\"Precisely so, Citizen Colonel,\" I corroborate smoothly, clasping my hands behind my back. \"At thirty below zero rubber gaskets turn brittle and leak radon, so Prof. Berger and I mandated hot-wax neck seals under standard Kyiv laboratory procedure months ago.\""
            )
          },
          {
            speaker: "morozov",
            speakerName: L("Полковник Морозов", "Colonel Morozov"),
            speakerTitle: L("Особливий ревізор зі Свердловська", "Special Inspector from Sverdlovsk"),
            stage: {
              left: { char: "valeria" },
              center: { char: "taras", mood: L("Фронтовий спокій", "Veteran Poker Face") },
              right: { char: "bolbochan" }
            },
            text: L(
              "Морозов постукує штангенциркулем по графі вартових змін, де біля дверей стоїть викликаний старшина Тарас Чумак: «Припустимо. Але чому між північчю та першою годиною ночі шістнадцятого січня у книзі караулів біля верхніх дубових дверей катакомб стоїть підпис самого старшини без прізвищ техніків?»",
              "Morozov taps his steel caliper against the sentry column while summoned Starshina Taras Chumak stands impassive by the door: \"Suppose I grant your wax seals. Why, between midnight and zero-one-hundred on January sixteenth, does the upper oak catacomb door log bear Starshina Chumak's own initials with zero technician names entered?\""
            )
          },
          {
            speaker: "taras",
            text: L(
              "Старшина Чумак навіть бровою не веде: «Перевіряв тягу димоходів після завірюхи особисто, товаришу полковник. Молодих бійців у підземелля вночі не пускаю — вони там від кожної тіні хрестяться і казенні набої гублять».",
              "Starshina Chumak doesn't blink an eyelash: \"Inspected the sub-floor flue draft personally after the gale, Comrade Colonel. I keep green recruits off those stairs after midnight—every icicle shadow down there spooks them into dropping state ammunition.\""
            )
          },
          {
            stage: {
              left: { char: "valeria", mood: L("Завмирає погляд!", "Sharp Warning Glance!") },
              center: { char: "bolbochan", mood: L("Лихо на порозі!", "Trouble Incoming!") },
              right: { char: "gena", mood: L("Вривається з зошитом!", "Bursting In With Chalk!"), emote: "✏️" }
            },
            text: L(
              "Морозов уже майже згортає журнал, коли двері кабінету раптом розчахуються без стуку — і на поріг вилітає захеканий аспірант Гена П'ятаков із забрудненим крейдою рукавом та стосом розрахунків, сповнений бажання блиснути ерудицією перед високим начальством!",
              "Morozov is halfway toward closing the register when the office door swings open unannounced—and breathless Aspirant Gena Pyatakov bursts across the threshold with chalk-streaked cuffs and an armful of worksheets, eager to dazzle visiting brass with his sleepless diligence!"
            )
          },
          {
            speaker: "gena",
            stage: {
              left: { char: "valeria", mood: L("Стискає кулак під столом", "White Knuckles Under Desk") },
              center: { char: "bolbochan" },
              right: { char: "gena", mood: L("Ледь не проговорився!", "Inhaling to Brag!"), emote: "😳" }
            },
            text: L(
              "«Петре Миколайовичу, вибачте, я почув розмову в коридорі про ніч шістнадцятого січня! — дзвінко випалює Гена, набираючи повні груди повітря просто перед носом ошелешеного ревізора. — Якщо комісія сумнівається в нічних замірах, я можу засвідчити! Тієї ночі о пів на першу я спускався за крейдою і особисто бачив світло латунного ліхтаря під вівтарем, а також чув голоси...»",
              "\"Petro Mykolaiovych, pardon me—I overheard talk in the hall about midnight on January sixteenth!\" Gena blurts brightly, drawing a heroic chestful of air right in front of the riveted Inspector. \"If Sverdlovsk doubts our late-night diligence, I can testify! At twelve-thirty that very night I went down for spare chalk and personally saw brass-lantern light beneath the altar, plus voices—\""
            )
          },
          {
            stage: {
              left: { char: "valeria", mood: L("Миттєво підхоплює гру", "Seizing the Opening") },
              center: { char: "rajesh", mood: L("Рятує чаєм і посмішкою!", "Heroic Chai Intercept!"), emote: "☕" },
              right: { char: "gena", mood: L("Рот зайнятий пиріжком!", "Mouth Stuffed With Pastry!"), emote: "🥟" }
            },
            text: L(
              "У ту саму частку секунди, коли перо Морозова зависає над папером, у дверях виростає шестифутова постать усміхненого **доктора Раджеша Чаттерджі** з мідною тацею, що пашить духмяною парою кардамону, імбиру й розплавленого сиру!",
              "In the exact split-second Morozov's fountain pen poises over paper, the six-foot-three beaming frame of **Dr. Rajesh Chatterjee** sweeps smoothly through the doorway bearing a brass tray billowing fragrant clouds of crushed cardamom, ginger, and molten cheese!"
            )
          },
          {
            speaker: "rajesh",
            text: L(
              "«О! Дорогий колего Геннадію, ось ти де — ти ж марив від перевтоми над інтегралами дві доби без сну! — сонячно вигукує Раджеш, одним граційним рухом вкладаючи гарячий сирний пиріжок Ніно просто в розкриту долоню й рот остовпілого Гени, а другу паруючу склянку масала-чаю урочисто ставлячи перед ревізором. — Громадянине полковник, скуштуйте калькуттський зігріваючий чай із грузинським хачапурі — у лютневий мороз це рятує судини краще за будь-яку медицину!»",
              "\"Aha! Dear colleague Gennady, there you are—hallucinating from two sleepless nights over boundary integrals again!\" Rajesh beams luminously, pressing one of Nino's bubbling hot cheese turnovers straight into dumbfounded Gena's hand and open mouth while setting a steaming silver glass of masala chai ceremoniously before the Inspector. \"Citizen Colonel, honor us by tasting genuine Calcutta spiced tea with fresh Georgian khachapuri—in February frost it restores circulation better than clinic medicine!\""
            )
          },
          {
            speaker: "nino",
            stage: {
              left: { char: "nino", mood: L("Підморгує з порога!", "Winking From Doorway!"), emote: "🍷" },
              center: { char: "rajesh", mood: L("Бездоганна чарівність", "Disarming Sunshine"), emote: "☀️" },
              right: { char: "gena", mood: L("Обпікся сиром, мовчить!", "Chewing Furiously!"), emote: "😳" }
            },
            text: L(
              "З коридору визирає рум'яна Ніно Кіпіані з кухонним рушником через плече: «Їжте гарячим, товаришу полковник, поки сир тягнеться! А цього молодого математика я зараз заберу на кухню мити дека — він учора навіть тінь нашого кота Шредінгера за кульову блискавку прийняв!»",
              "Rosy-cheeked Nino Kipiani pops her head cheerfully round the doorframe with a kitchen towel over one shoulder: \"Eat while the cheese stretches, Comrade Colonel! And I am marching this half-starved mathematician straight back to wash baking trays—yesterday he mistook our cat Schrödinger's shadow for ball lightning!\""
            )
          },
          {
            speaker: "morozov",
            speakerName: L("Полковник Морозов", "Colonel Morozov"),
            speakerTitle: L("Особливий ревізор зі Свердловська", "Special Inspector from Sverdlovsk"),
            stage: {
              left: { char: "valeria", mood: L("Холоднокровне полегшення", "Controlled Relief") },
              center: { char: "rajesh", mood: L("Поштивий уклін", "Gracious Nod") },
              right: { char: "bolbochan", mood: L("Час закріпити алібі", "Ready to Seal the Alibi") }
            },
            text: L(
              "Збитий із пантелику пряним ароматом кардамону й гарячої випічки після крижаної дороги зі Свердловська, полковник Морозов мимоволі робить ковток масала-чаю, хмуро кашляє і зміряє нас довгим поглядом: «Чай... гм, справді міцний. Однак завтра о дев'ятій ранку я спускаюся в катакомби повторно й закриваю акт ревізії лише за бездоганної звірки документів».",
              "Disarmed despite himself by the rich aroma of cardamom and hot buttered pastry after a freezing sleigh ride from Sverdlovsk, Colonel Morozov takes an involuntary sip of masala chai, clears his throat gruffly, and sweeps us with a narrow stare: \"Strong... hmph, remarkably strong tea. Nevertheless, at zero-nine-hundred tomorrow I inspect the catacomb steps one final time and close my audit only upon airtight verification.\""
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              "Коли двері за ревізором зачиняються, ми з Валерією, Раджешем і старшиною Чумаком переводимо подих у тиші кабінету. У нас є лише одна лютнева ніч, щоб остаточно закрити всі прогалини січневої таємниці — або дружною круговою порукою всієї громади в крипті й караульці, або бездоганним офіційним протоколом за підписами професора Бергера та майора Воронової.",
              "Once the heavy door latches behind the Inspector, Valeria, Rajesh, Starshina Chumak, and I let out a shared silent breath. We hold one February night to erase every lingering seam of January's midnight pact—either through hands-on solidarity across crypt and guardhouse, or behind an airtight technical ledger co-signed by Prof. Berger and Major Voronova."
            )
          }
        ];
      },
      choicePrompt: () => L("Як разом приховати сліди січневої ночі від ревізора Морозова?", "How does your team cover the traces of January's midnight pact?"),
      choices: (st) => [
        {
          label: L("🗽 Спертися на взаємну довіру: Софія й Ніно змивають сліди воску в крипті, а Клава з Чумаком прикривають вартові книги", "🗽 Rely on solidarity: Sofiya & Nino scrub the crypt wax traces while Klava & Chumak align the sentry logs"),
          tag: L("🗽 Свобода +10 | -12% Підозра | Військо +8", "🗽 Liberty +10 | -12% NKVD | Battalion +8"),
          effects: { moral: 10, suspicion: -12, battalion: 8, flags: { noirCoverup1Done: true } },
          next: (st) => { st.week = 19; return "week_weekday_hub"; }
        },
        {
          label: L("🏛️ Пред'явити бездоганний академічний протокол за підписом проф. Бергера та Валерії", "🏛️ Present an impeccable technical audit ledger co-signed by Prof. Berger and Valeria"),
          tag: L("🏛️ Порядок -10 | -15% Підозра | +6% Бімба", "🏛️ Order -10 | -15% NKVD | +6% Bimba"),
          effects: { moral: -10, suspicion: -15, bimba: 6, flags: { noirCoverup1Done: true } },
          next: (st) => { st.week = 19; return "week_weekday_hub"; }
        }
      ]
    },

    // =========================================================================
    // 4. JUNE 1944: UNMASKING AGENT "SOVA" WITH CONSCIENCE (14 BEATS)
    // =========================================================================
    noir_mole_showdown: {
      chapter: () => L("ЧЕРВЕНЬ 1944 • ТАЄМНИЦЯ «СОВИ» ТА ЛЮДЯНІСТЬ", "JUNE 1944 • UNMASKING 'SOVA' WITH DIGNITY"),
      bg: "lab",
      music: "dnipro",
      clearStage: true,
      lines: (st) => {
        const clueCount = st.moleClues || 0;
        const clueSummaryUk = clueCount >= 3
          ? `У моєму записнику сходяться докупи всі **${clueCount}/3** зібрані за зиму й весну докази: стрічка копірки з надщербленою нижньою ніжкою літери «Щ», мікрослід фіолетового бухгалтерського чорнила з краплею огіркового розсолу на клавіші та знайдений за каменем ризниці розпачливий лист про шантаж ліками для хворої на сухоти сестри у свердловському шпиталі.`
          : `Навіть із **${clueCount}/3** зібраних нами прямих доказів нитки слідства сплітаються в єдиний візерунок: надщерблена друкарська літера «Щ» під телеграфним столом, фіолетове канцелярське чорнило рахівниці на клавіші резервної машинки й чутка зі Свердловська про шантаж туберкульозними ліками для чиєїсь хворої сестри.`;
        const clueSummaryEn = clueCount >= 3
          ? `Inside my pocket notebook every thread aligns across all **${clueCount}/3** clues gathered through winter and spring: the carbon-ribbon scrap bearing a chipped lower serif on the Cyrillic 'Щ' key, the trace of violet accounting ink and garlic-dill brine on the reserve keybar, and the tear-stained sacristy letter exposing extortion over tuberculosis medicine for a sick sister in a Sverdlovsk hospital.`
          : `Even across **${clueCount}/3** direct clues logged in my pocketbook, the investigative threads converge into a single portrait: a chipped Cyrillic 'Щ' typewriter key beneath the telegraph desk, violet supply-ledger abacus ink along the reserve keybar, and word of Sverdlovsk blackmail threatening tuberculosis medicine for someone's hospitalized sister.`;

        return [
          {
            stage: {
              left: { char: "bolbochan", mood: L("Уважний спокій", "Quiet Vigilance") },
              right: { char: "klava", mood: L("Перехоплена шифрограма!", "Intercepted Cipher Strip!"), emote: "📻" }
            },
            text: L(
              "Червневі сутінки лягають на високі стрілчасті вікна зали «Бімба-1», приносячи з річки Чусової запах соснової живиці й теплого дощу. Коли більшість зміни розходиться на вечерю, до зали тихо заходить Клава Зайцева й зачиняє за собою важкі дубові двері, ховаючи в долоні вузьку паперову стрічку радіоперехоплення.",
              "June twilight settles across the tall lancet windows of Hall Bimba-1, carrying the scent of pine resin and warm summer rain off the Chusovaya River. Once most of the day shift clears out for supper, Klava Zaitseva slips quietly inside and latches the heavy oak door behind her, concealing a narrow paper radio-intercept strip in her palm."
            )
          },
          {
            speaker: "klava",
            text: L(
              "«Спіймалася пташка, Петре Миколайовичу, — шепоче Клава, розгортаючи стрічку під синім сяйвом ізотопного циліндра. — Двадцять хвилин тому з резервного вузла зв'язку пішла вечірня шифрограма до Свердловська, особисто ревізору полковнику Морозову. Підпис незмінний — агент „Сова“».",
              "\"Our night bird finally flew into the net, Petro Mykolaiovych,\" Klava murmurs, smoothing the paper tape beneath the cyan glow of the isotope cylinder. \"Twenty minutes ago an evening cipher went out from the reserve relay desk to Sverdlovsk, addressed personally to Colonel Morozov. Same signature as all winter—Agent 'Sova'.\""
            )
          },
          {
            speaker: "lev",
            stage: {
              left: { char: "lev", mood: L("Спрацювала пастка 7/3", "7/3 Canary-Trap Triggered"), emote: "📐" },
              center: { char: "bolbochan" },
              right: { char: "klava" }
            },
            text: L(
              "Професор Лев Бергер підходить до нас неквапливим кроком, поправляє окуляри й уважно вчитується в розшифровані цифри на стрічці. «Погляньте на третій рядок, Петре... Коефіцієнт сповільнення переписано слово в слово з правого кутка нашої середової дошки — разом із фірмовою помилкою сім третіх!»",
              "Prof. Lev Berger steps quietly to my elbow, settles his wire spectacles, and studies the decoded numerals along the tape. \"Examine line three, Petro... The neutron-moderation coefficient has been copied character for character off the right-hand corner of Wednesday's blackboard—complete with our deliberate seven-thirds canary-trap error!\""
            )
          },
          {
            stage: {
              left: { char: "lev" },
              center: { char: "gena", mood: L("Гордий за свою формулу!", "Proud of His Calculus!"), emote: "✏️" },
              right: { char: "bubnov", mood: L("Тремтить над рахівницею", "Trembling Over Abacus"), emote: "💧" }
            },
            text: L(
              "Я повільно обводжу поглядом вечірню залу. Обабіч дошки залишаються тільки двоє людей, які мали доступ до приміщення після відбою: гарячкуватий аспірант Гена П'ятаков, що саме креслить крейдою чергову поправку, та лисий бухгалтер постачання Семен «Балаганов» Бубнов, який у затінку колони нервово перебирає кістяшки дерев'яної рахівниці.",
              "Slowly my gaze sweeps across the quiet evening hall. Only two people with after-hours access remain near the slate: fiery first-year Aspirant Gena Pyatakov, busily chalking yet another margin footnote, and bald supply accountant Semyon 'Balaganov' Bubnov, nervously clicking wooden abacus beads in the shadow of a stone pillar."
            )
          },
          {
            speaker: "gena",
            text: L(
              "Помітивши, що ми дивимося на правий куток дошки, Гена гордо випинає підборіддя й стукає крейдою по своєму дробу: «Бачите, професоре Бергер? Я ж казав, що мій коефіцієнт сім третіх елегантніший за класичний інтеграл! Я його власноруч вивів і нікому не дозволяв стирати з середи!»",
              "Catching us looking toward the upper right slate, Gena tilts his chin proudly and taps fresh chalk beside the fraction: \"See there, Prof. Berger? Didn't I tell you my seven-thirds factor looks far sleeker than the textbook integral! I wrote it up myself Wednesday afternoon and told the orderlies not to wipe that corner!\""
            )
          },
          {
            speaker: "sofiya",
            stage: {
              left: { char: "sofiya", mood: L("Ультрафіолетова перевірка", "Careful Forensic Eye"), emote: "🧪" },
              center: { char: "bolbochan", mood: L("Збирає всі нитки", "Weighing Every Clue") },
              right: { char: "ostap", mood: L("Тихе співчуття поета", "Poet's Quiet Empathy"), emote: "📕" }
            },
            text: L(
              "Поруч зі мною тихо стають Софія та професор Остап Коваленко. Софія ледь чутно шепоче мені на вухо: «Петре, не поспішай судити за тим, хто писав крейдою на дошці. Пригадай, хто саме друкував нічні звіти на резервній машинці за телеграфом».",
              "Sofiya and Prof. Ostap Kovalenko step softly beside my bench. Leaning close, Sofiya whispers so only our small circle hears: \"Petro, don't judge hastily by whose chalk put the fraction onto the slate. Remember whose fingers struck the reserve typewriter behind the telegraph partition after lights-out.\""
            )
          },
          {
            text: L(clueSummaryUk, clueSummaryEn)
          },
          {
            speaker: "sofiya",
            text: L(
              "«Поглянь на оригінал бланка квитанції, який Клава дістала з вузла зв'язку, — тихо продовжує Софія, підносячи папірець до світла лампи. — У слові „ЗАХИЩАЄ“ нижній хвостик літери „Щ“ роздвоєний точно під тим самим кутом, а на краю паперу лишилася ледь помітна фіолетова цятка рахункового чорнила».",
              "\"Look closely at the carbon backing sheet Klava pulled off the relay roller,\" Sofiya continues gently, angling the onion-skin slip toward a desk lamp. \"Every Cyrillic 'Щ' shows that identical split lower serif, and right along the margin sits a faint smudge of violet ledger-pad ink.\""
            )
          },
          {
            speaker: "ostap",
            text: L(
              "Професор Остап переводить лагідний, сповнений болю погляд на куток під колоною, де блідий як крейда Семен Бубнов раптом упускає олівець на підлогу й притискає обидві руки до грудей. «І згадай нашу знахідку в ризниці, Петре... У Семена в Свердловську, в четвертому туберкульозному шпиталі, лежить молодша сестра Надійка — єдина рідна душа, яка в нього лишилася на світі».",
              "Prof. Ostap turns a gentle, aching gaze toward the pillar shadow, where chalk-pale Semyon Bubnov suddenly drops his indelible pencil onto the flagstones and presses shaking hands against his waistcoat. \"And remember the unsent plea behind the sacristy stone, Petro... Semyon's little sister Nadya lies inside Sverdlovsk Tuberculosis Ward No. 4—the last living family he has left on earth.\""
            )
          },
          {
            stage: {
              left: { char: "bubnov", mood: L("Блідий мов тінь", "Frozen in Silent Terror"), emote: "💧" },
              center: { char: "bolbochan" },
              right: { char: "gena", mood: L("Не здогадується про грозу", "Oblivious Bravado"), emote: "✏️" }
            },
            text: L(
              "У тиші «Бімби-1» чути лише рівне клацання лічильника Гейгера й важке, переривчасте дихання Семена біля колони; його дзеркальна лисина вкрилася холодним потом, а очі дивляться на нас із приреченістю людини, яка чекає заслуженого прокляття. А за три кроки від нього Гена все ще гаряче розмахує зошитом, доводячи свою математичну першість.",
              "Across silent Bimba-1 nothing sounds save the steady tick of a Geiger tube and Semyon's ragged breathing against the stone column; cold sweat beads his bald brow, eyes fixed on me with the doomed stillness of a man awaiting righteous condemnation. Three paces away, Gena waves his notebook cheerfully, still defending his dubious calculus."
            )
          },
          {
            speaker: "klava",
            stage: {
              left: { char: "klava", mood: L("Таємна добра звістка", "Quiet Trump Card Ready"), emote: "🕯️" },
              center: { char: "bolbochan" },
              right: { char: "lev", mood: L("Мудрість совісті", "Conscience of the Lab"), emote: "✨" }
            },
            text: L(
              "Клава легенько торкається мого рукава й ледь помітно киває: «Між іншим, Петре... та посилка зі стрептоміцином, вершковим маслом і теплою вовняною хусткою, яку ми з Софією та хлопцями старшини Чумака переправили до Свердловська минулого тижня, вже дійшла до четвертого шпиталю. В мене в кишені лежить записка від медсестри».",
              "Klava brushes my sleeve and gives the subtlest reassuring nod: \"By the way, Petro... that parcel of smuggled streptomycin, farm butter, and warm woolens Sofiya, Chumak's drivers, and I routed north last week already reached Sverdlovsk Ward No. 4. I have the head nurse's penciled receipt right here in my pocket.\""
            )
          },
          {
            speaker: "lev",
            text: L(
              "Професор Бергер кладе теплу батьківську руку мені на лікоть і говорить так тихо, що його чую лише я: «Петре, всередині тюремної імперії страх гне крихких людей тоді, коли їх переконують, ніби вони залишилися сам на сам із темрявою. Ревізори тиснуть на найсвятіше — на любов до хворих рідних».",
              "Prof. Berger rests a warm, fatherly hand upon my forearm, speaking low enough for my ears alone: \"Petro, inside a prison state fear bends fragile souls whenever inquisitors convince them they face the dark completely alone. Men like Morozov turn human love for a sick sister into an iron lever.\""
            )
          },
          {
            speaker: "lev",
            text: L(
              "«Те, як ми зараз відповімо на чужий страх і слабкість, — продовжує старий фізик, дивлячись мені просто в очі, — визначить, чи ми справді вільніші за наших тюремників. Публічний гнів чи поспішне звинувачення розіб'ють людину або вдарять по невинно гордому хлопчакові. А милосердя здатне перетворити загнаного заручника на найвірнішого брата».",
              "\"How we answer another human being's fear tonight,\" the old physicist continues, looking straight into my soul, \"defines whether we are truly freer than our jailers. Public wrath or a rash accusation will either shatter a broken clerk or strike an innocent, boastful boy. Quiet mercy can turn a cornered hostage into our fiercest ally.\""
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              "Уся лабораторія затамовує подих, чекаючи мого слова під високим монастирським склепінням. Перед моєю совістю стоїть вибір: тихо й по-людськи покликати переляканого Семена Бубнова на кухню за гарячим чаєм — або голосно звинуватити гарячкуватого Гену перед усією зміною.",
              "Beneath the high monastery vault the entire laboratory holds its breath, awaiting my move. The crossroads stands plain before my conscience: gently invite terrified Semyon Bubnov aside to the warm kitchen over tea—or level a public accusation at hotheaded Gena in front of the group."
            )
          }
        ];
      },
      choicePrompt: () => L("З ким поговорити віч-на-віч про шифри «Сови»?", "Whom do you gently confront as the coerced informant 'Sova'?"),
      choices: (st) => [
        {
          label: L("🥒 Відвести Семена Бубнова на кухню за чаєм: показати літеру «Щ» і сказати, що його сестрі у шпиталі вже допомогли!", "🥒 Take Semyon Bubnov aside gently over tea: show the 'Щ' strip & tell him his hospitalized sister is already cared for!"),
          tag: L("✓ «Сову» врятовано! Бубнов стає нашим вірним союзником (-20% Підозра)", "✓ 'Sova' Redeemed! Bubnov sends Moscow an exoneration (-20% NKVD)"),
          effects: { suspicion: -20, moral: 14, dignity: 12, flags: { moleUnmasked: true, noirMoleShowdownDone: true } },
          next: "noir_mole_redeemed"
        },
        {
          label: L("✏️ Звинуватити гарячкуватого аспіранта Гену П'ятакова перед усією групою", "✏️ Accuse boastful Aspirant Gena Pyatakov in front of the group"),
          tag: L("Хибний слід! Гена лише псував крейду (+10% Підозра)", "Wrong Suspect! Gena only mangled calculus (+10% NKVD)"),
          effects: { suspicion: 10, flags: { noirMoleShowdownDone: true } },
          next: "noir_mole_missed"
        }
      ]
    },

    // =========================================================================
    // 5. JUNE 1944: SEMYON BUBNOV REDEEMED BY THE BREAD OVEN (12 BEATS)
    // =========================================================================
    noir_mole_redeemed: {
      chapter: () => L("ЧЕРВЕНЬ 1944 • ПРОЩЕННЯ БІЛЯ ХЛІБНОЇ ПЕЧІ", "JUNE 1944 • REDEMPTION BY THE BREAD OVEN"),
      bg: "kitchen",
      music: "tender",
      clearStage: true,
      lines: (st) => [
        {
          stage: {
            left: { char: "bubnov", mood: L("Чекає вироку біля печі", "Awaiting Condemnation"), emote: "💧" },
            right: { char: "bolbochan", mood: L("Спокійна доброта", "Quiet Compassion"), emote: "☕" }
          },
          text: L(
            "На порожній монастирській кухні тихо потріскує жар за чавунними дверцятами хлібної печі, пахне житнім тістом і кропом. Семен Бубнов сидить на низькому ослоні, втягнувши голову в плечі; його пальці у фіолетовому чорнилі так сильно стискають коліна, що кісточки побіліли. Він не підводить очей, чекаючи крику, презирства або розправи.",
            "Inside the quiet monastery back-kitchen, embers crackle gently behind the cast-iron bread-oven doors, filling the air with warm rye and dill. Semyon Bubnov sits hunched on a low wooden bench with shoulders drawn tight; his violet-inked fingers grip his knees until the knuckles bleach white, eyes fixed on the bricks in dread of shouting, scorn, or blows."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Замість допиту я мовчки ставлю перед ним гарячу склянку солодкого чаю, скибку свіжого хліба й хрусткий малосольний огірок на блюдці. Лише потім обережно кладу поруч вузьку смужку копірки з роздвоєним нижнім хвостиком літери «Щ».",
            "Instead of an interrogation, I quietly set a steaming glass of sweet tea, a thick slice of warm dark rye, and one crisp garlic dill pickle on a saucer before him. Only then do I lay beside them the narrow carbon-ribbon strip bearing the split lower serif of the Cyrillic 'Щ'."
          )
        },
        {
          speaker: "bubnov",
          stage: {
            left: { char: "bubnov", mood: L("Гірке каяття", "Breaking Down"), emote: "💧" },
            right: { char: "bolbochan" }
          },
          text: L(
            "Семен здригається всім тілом, закриває обличчя долонями й глухо схлипує: «Господи... ви все знали, Петре Миколайовичу! Клянуся матір'ю, я не продавався за гроші й жодного прізвища — ні віршів Остапа, ні радіо Клави — їм не видав! Писар Морозова у Свердловську показав мені наказ про виписку моєї сестрички Надійки з туберкульозного барака на мороз, якщо я щосереди не переписуватиму крейду з вашої дошки!»",
            "Semyon shudders from head to foot, burying his face in trembling palms with a muffled sob: \"Lord forgive me... you knew all along, Petro Mykolaiovych! I swear on my mother's grave I never took thirty kopeks and never breathed a single name—not Ostap's poems, not Klava's shortwave! Morozov's clerk in Sverdlovsk showed me a discharge slip throwing my little sister Nadya out of the tuberculosis ward into winter frost unless I copied Wednesday chalk off your board!\""
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "«Я навмисне переписував лише незрозумілі дроби з краєчку дошки, сподіваючись, що вони вам не зашкодять! — сльози котяться по його щоках на потертий піджак. — Я сам собі гидкий щоночі, Петре Миколайовичу... Бийте мене, женіть із кухні, тільки знайте — я вас усіх люблю як рідних!»",
            "\"I deliberately copied only stray fractions off the corner edge, praying they meant nothing vital!\" Tears spill down his round cheeks onto his worn accountant's vest. \"Every night I loathed my own reflection, Petro Mykolaiovych... Strike me, cast me out—only believe I care for every soul here like family!\""
          )
        },
        {
          speaker: "klava",
          stage: {
            left: { char: "bubnov", mood: L("Не вірить своїм вухам", "Stunned Disbelief") },
            center: { char: "klava", mood: L("Простягає записку зі шпиталю", "Handing Hospital Receipt"), emote: "💌" },
            right: { char: "sofiya", mood: L("Лагідна турбота", "Gentle Reassurance"), emote: "🌿" }
          },
          text: L(
            "Двері кухні тихо прочиняються, і Клава підходить до ослона, кладучи просто в тремтячі руки Семена складений трикутником аркуш у клітинку. «Ніхто тебе бити не збирається, Семене. Краще прочитай почерк у нижньому рядку — це від Надійки з четвертого свердловського шпиталю».",
            "The kitchen door swings softly inward, and Klava steps beside the bench to press a folded squared-paper triangle gently into Semyon's shaking palms. \"Nobody inside these walls is laying a finger on you, Semyon. Read the penciled handwriting along the bottom—it came straight from Nadya in Sverdlovsk Ward No. 4.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія лагідно усміхається, ставлячи на стіл глечик із гарячим молоком: «Ми з професором Остапом знайшли твою чернетку за каменем ризниці ще навесні, Семене. Клава через своїх залізничників дістала американський стрептоміцин, я підготувала вітамінний збір, а водії старшини Чумака доставили ліки й масло просто головному лікареві в руки. Гарячка у Надійки вже спала».",
            "Sofiya smiles tenderly, setting a warm pitcher beside the tea: \"Prof. Ostap and I found your unsent plea behind the sacristy stone weeks ago, Semyon. Klava procured Lend-Lease streptomycin through her rail contacts, I compounded tonic ampoules, and Starshina Chumak's truckers delivered medicine and butter straight into the ward doctor's hands—outside Morozov's reach. Nadya's fever broke four days ago.\""
          )
        },
        {
          speaker: "bubnov",
          sfx: "heart",
          stage: {
            left: { char: "bubnov", mood: L("Сльози безмежного полегшення", "Weeping With Relief"), emote: "🕯️" },
            center: { char: "lev", mood: L("Батьківська долоня на плечі", "Fatherly Hand on Shoulder"), emote: "✨" },
            right: { char: "rajesh", mood: L("Обіймає з пряним чаєм", "Warm Brotherly Embrace"), emote: "☀️" }
          },
          text: L(
            "Семен читає рідні літери сестри, губи його беззвучно тремтять, і він раптом притискає записку до чола, плачучи вже відкрито — сльозами нестерпного полегшення. «Ви... ви врятували Надійку у Свердловську, знаючи, що я стукаю шифри, і навіть не проклинаєте мене?! Які ж ви люди... Господи, які ви святі люди!»",
            "Reading his little sister's own penciled script, Semyon's lips quiver soundlessly before he presses the note to his forehead, weeping openly with overwhelming relief. \"You... you saved Nadya in Sverdlovsk knowing I was tapping ciphers, and you still treat me like a human being?! What manner of people are you... dear heaven, what people!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Професор Лев Бергер підходить до ослона й міцно, по-батьківськи кладе теплу долоню на здригаюче плече бухгалтера. «Не святі, Семене Григоровичу — просто люди, які пам'ятають, що страх долається тільки солідарністю. Від сьогодні ти більше не сам перед їхнім шантажем».",
            "Prof. Lev Berger steps quietly beside the bench and rests a firm, fatherly hand upon the accountant's trembling shoulder. \"Not saints, Semyon Grigorovich—merely human beings who remember that fear loses its teeth the moment nobody stands alone. From tonight onward, their blackmail holds zero power over you.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Доктор Раджеш широко обіймає Семена за друге плече й підливає у його склянку духмяного масала-чаю з термоса: «Пий гарячий чай із кардамоном і закусюй своїм фірмовим огірком, друже Балаганов! Як писав Тагор, навіть нічна сова зустрічає світанок, коли їй відчиняють вікно до тепла».",
            "Dr. Rajesh wraps a broad, warm arm around Semyon's other shoulder, topping off his glass with fragrant cardamom masala chai from a brass flask: \"Drink hot spiced tea and crunch your famous garlic pickle, dear friend Balaganov! As Tagore wrote, even a night owl greets the dawn gladly once friends throw open a warm window.\""
          )
        },
        {
          speaker: "bubnov",
          stage: {
            left: { char: "bubnov", mood: L("Рішуча відвага союзника!", "Fierce Newfound Courage!"), emote: "🥒" },
            center: { char: "bolbochan", mood: L("Довіра винагороджена", "Trust Vindicated") },
            right: { char: "lev", mood: L("Мудра усмішка", "Quietly Proud") }
          },
          text: L(
            "Семен рішуче витирає сльози рукавом, робить ковток пряного чаю, хрумтить огірком і раптом випростується з такою гідністю, якої ми в ньому ще ніколи не бачили. «Петре Миколайовичу! Льве Соломоновичу! Клянуся всім святим — якщо Надійка під захистом ваших друзів, я сьогодні ж закрию свердловську справу назавжди!»",
            "Wiping his cheeks dry on his sleeve, Semyon takes one fortifying gulp of spiced tea, crunches his pickle, and straightens his spine with a dignity none of us had ever witnessed in him before. \"Petro Mykolaiovych! Lev Solomonovych! I swear on my life—now that Nadya rests safe under your friends' care, tonight I bury Sverdlovsk's investigation for good!\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Що саме ти задумав відстукати ревізору Морозову, Семене?» — запитую я з легкою усмішкою, бачачи, як в очах нашого бухгалтера спалахує хитрий вогник справжнього Шури Балаганова.",
            "\"What exactly do you propose transmitting to Colonel Morozov, Semyon?\" I ask with a faint smile beneath my mustache, watching a shrewd spark worthy of Shura Balaganov ignite behind our accountant's spectacles."
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "«Опівночі я передам фінальну шифрограму „Сови“ на тій самій машинці з літерою „Щ“! — гордо карбує Семен. — Доповім, що піврічна перевірка довела стовідсоткову лояльність групи Болбочана—Бергера, коефіцієнт сім третіх є суто робочим наближенням, а січневу теку Крутов сам забув у вагоні-ресторані під Свердловськом! Живіть спокійно, рідні мої — „Сова“ згортає крила!»",
            "\"At midnight sharp I tap out Agent 'Sova's' closing dispatch on that very chipped-'Щ' machine!\" Semyon declares proudly. \"I'll certify that six months of covert audit proved hundred-percent state loyalty across the Bolbochan-Berger staff, that seven-thirds was pure bench shorthand, and that Krutov himself left his January binder inside a Sverdlovsk dining car! Sleep easy, my dear family—'Sova' folds its wings forever!\""
          )
        }
      ],
      next: (st) => { st.week = 25; return "week_weekday_hub"; }
    },

    // =========================================================================
    // 6. JUNE 1944: ACCUSING THE WRONG SUSPECT — GENA'S OUTRAGED INTEGRAL (10 BEATS)
    // =========================================================================
    noir_mole_missed: {
      chapter: () => L("ЧЕРВЕНЬ 1944 • ОБРАЖЕНИЙ ІНТЕГРАЛ ГЕНИ", "JUNE 1944 • GENA'S OUTRAGED INTEGRAL"),
      bg: "lab",
      music: "comedy",
      clearStage: true,
      lines: (st) => [
        {
          stage: {
            left: { char: "bolbochan", mood: L("Публічне звинувачення", "Public Confrontation") },
            right: { char: "gena", mood: L("Спійманий із крейдою!", "Chalk Still in Hand!"), emote: "✏️" }
          },
          text: L(
            "Я роблю крок до триметрової дошки, де аспірант Гена П'ятаков досі стоїть біля свого сумнівного дробу, і підіймаю перехоплену стрічку шифрування перед усією вечірньою зміною: «Геннадію, твоє авторство коефіцієнта сім третіх щойно спливло у вечірній шифрограмі до Свердловська. Поясни колективу, відколи ти підписуєшся псевдонімом „Сова“?»",
            "Stepping squarely before the three-meter slate where Aspirant Gena Pyatakov still stands beside his dubious fraction, I hold up the intercepted cipher tape before the evening shift: \"Gennady, your prized seven-thirds coefficient just surfaced verbatim in an outgoing cipher to Sverdlovsk. Care to tell the group since when you sign dispatches as Agent 'Sova'?\""
          )
        },
        {
          speaker: "gena",
          shake: true,
          stage: {
            left: { char: "bolbochan" },
            right: { char: "gena", mood: L("Червоний як помідор!", "Scarlet With Outrage!"), emote: "💢" }
          },
          text: L(
            "На три секунди Гена кам'яніє з відкритим ротом, а потім заливається таким буряковим рум'янцем, що аж крейда тріскає у його кулаці: «ЩО?! Я — „Сова“?! Та я навіть азбуки Морзе й телеграфного ключа в очі не бачив — я лише покращив ваш занадто консервативний інтеграл сповільнення!»",
            "For three full seconds Gena turns to stone with his jaw unhinged—then flushes beet-scarlet from collar to hairline until the chalk snaps in his fist: \"WHAT?! *Me*—'Sova'?! I don't even know Morse cipher or which end of a telegraph key sparks—I merely improved your overly conservative moderation integral!\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "Він ображено грюкає своїм пошарпаним зошитом об стіл, здіймаючи хмару білого пилу під самий портрет Менделєєва: «Та якби я писав у Свердловськ чи до Академії наук, я б не ховався за якимись пташиними прізвиськами! Я б підписався великими друкованими літерами — АСПІРАНТ П'ЯТАКОВ Г. В. — і вимагав би премію за сміливість думки!»",
            "Slamming his dog-eared exercise book onto the bench, he sends a cloud of white chalk dust billowing clear up to Mendeleev's portrait: \"If *I* were wiring equations to Sverdlovsk or the Academy of Sciences, do you honestly think I'd hide behind some woodland bird callsign?! I'd sign block capitals—ASPIRANT G. V. PYATAKOV—and demand a state prize for theoretical daring!\""
          )
        },
        {
          speaker: "marta",
          stage: {
            left: { char: "marta", mood: L("Перевіряє логіку", "Painfully Honest Verdict"), emote: "⚡" },
            center: { char: "sofiya", mood: L("Ніякове співчуття", "Gentle Wince"), emote: "🌿" },
            right: { char: "gena", mood: L("Схрестив руки, пирхає!", "Fuming Indignation!"), emote: "😤" }
          },
          text: L(
            "Марта зсуває латунні окуляри на чоло й розводить руками: «Мушу визнати за законами формальної логіки, герр доктор Болбочан — Гена справді не вміє мовчати про власні формули довше чотирьох хвилин. Анонімний шифр суперечить самій його термодинаміці!»",
            "Marta pushes her brass goggles up onto her forehead with painful candor: \"By every axiom of formal logic, Herr Doktor Bolbochan, I must confirm Gena is physically incapable of keeping his own name off an equation for longer than four minutes. Anonymous ciphers violate his basic thermodynamics!\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія тихо зітхає, дивлячись на чисті від чорнила, забілені лише крейдою пальці ображеного аспіранта: «І на його руках немає жодної краплі фіолетового рахункового чорнила, Петре... Боюся, ми пішли за крейдою на дошці, а не за друкарською машинкою».",
            "Sofiya lets out a quiet, rueful sigh as she glances at the furious grad student's hands—white with chalk, completely free of accounting stains: \"Not a trace of violet ledger-pad ink on his fingers either, Petro... I'm afraid we chased the chalk on the slate instead of the fingers at the typewriter.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Ось! Навіть хіміки бачать мою кришталеву наукову чесність! — голос Гени знову зривається від ображеної гордості, і він демонстративно відвертається до вікна, шморгаючи носом. — Людина ночами не спить, рятує збіжність ряду, а її в шпигуни записують... І крейда у вас таки вогка!»",
            "\"There! Even the radiochemists recognize my crystal-clear scientific integrity!\" Gena's voice wobbles precariously with wounded pride as he pivots toward the window and gives a fierce sniff. \"A fellow sacrifices sleep rescuing series convergence, and his own mentor accuses him of spying... And your chalk *is* damp!\""
          )
        },
        {
          speaker: "lev",
          stage: {
            left: { char: "lev", mood: L("Лагідне заспокоєння", "Soothing the Boy"), emote: "🕯️" },
            center: { char: "rajesh", mood: L("Рятує ситуацію чаєм", "Pouring Comforting Chai"), emote: "☕" },
            right: { char: "gena", mood: L("Трохи відтає за чаєм", "Grumbling Into Tea Glass"), emote: "😳" }
          },
          text: L(
            "Професор Лев Бергер лагідно бере Гену під лікоть і підводить до круглого столика біля самовара: «Ну-бо, Геннадію Васильовичу, не грюкайте зошитом — Менделєєв зі стіни впаде. Ми вже зрозуміли, що ви винні лише у надмірному оптимізмі щодо дробів, а не в шифруванні».",
            "Prof. Lev Berger gently takes Gena by the elbow, steering the bristling youth toward the round table beside the samovar: \"Come now, Gennady Vasilyevich, spare the poor furniture—you'll rattle Mendeleev off his hook. Everyone sees your sole misdemeanor lies in heroic optimism toward fractions, never espionage.\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Доктор Раджеш із теплою усмішкою вкладає в руки аспіранта гарячу склянку солодкого масала-чаю з двома сухариками: «Випий гарячого чаю з кардамоном, друже Гено, і прийми наші щирі вибачення! Твій темперамент надто сонячний і гучний для підпільних інтриг — у цьому твоя найбільша чеснота».",
            "With a reassuring smile Dr. Rajesh presses a steaming glass of sweet cardamom masala chai and two vanilla rusks into the young theorist's hands: \"Drink hot spiced tea, my friend Gena, and accept our earnest apologies! Your spirit burns far too loud and honest for shadowy intrigue—and that is your finest virtue.\""
          )
        },
        {
          stage: {
            left: { char: "bolbochan", mood: L("Гіркий присмак помилки", "Quiet Regret") },
            right: { char: "bubnov", mood: L("Ховається в тіні колони...", "Slipping Away Unseen..."), emote: "💧" }
          },
          text: L(
            "Поки Гена бурчить у склянку з чаєм, поступово відтаваючи під добродушними жартами Бергера й Раджеша, я обертаюся до кам'яної колони в глибині зали — але там уже порожньо. Лише забута дерев'яна рахівниця самотньо лежить біля шафи з вольтметрами.",
            "While Gena grumbles into his spiced tea, gradually thawing under Prof. Berger and Raj's gentle humor, I glance back toward the stone pillar at the rear of the colonnade—only to find the shadow empty. Nothing remains beside the voltmeter cabinet save a forgotten wooden abacus."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Гучний спалах біля дошки сполохав справжню «Сову», загнавши налякану людину ще глибше в мовчазну тінь свердловського шантажу. Над Об'єктом-404 згущується червнева ніч, і нерозкрита таємниця залишається висіти над нами неспокійною хмарою до самого фіналу.",
            "Our loud misfire at the blackboard has startled the true coerced 'Sova' deeper into silent isolation beneath Sverdlovsk's thumb. June night thickens outside Object-404's lancet windows, leaving an unhealed secret hanging over our sanctuary as summer's decisive weeks draw near."
          )
        }
      ],
      next: (st) => { st.week = 25; return "week_weekday_hub"; }
    }
  });
})();
