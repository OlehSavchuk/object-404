(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);
  const C = (uk, en, extra) => {
    const fn = L(uk, en);
    return Object.assign({ text: fn, label: fn }, extra);
  };

  Object.assign(window.STORY_SCENES, {
    date_nino_dancefloor: {
      bg: "dancefloor",
      music: "carpathian_bloom",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          text: L(
            "Низки бурштинових лампочок гойдаються над дерев'яним танцмайданчиком під теплим недільним вітерцем, що несе аромат липового цвіту. Духовий оркестр виводить жваву мелодію, від якої навіть суворі інженери мимоволі вирівнюють плечі.",
            "Strings of amber bulbs sway above the wooden pavilion dancefloor in a warm Sunday breeze scented with linden blossom. The brass band strikes a lively melody that makes even stern engineers straighten their shoulders."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Погляньте на ці пари, батоно Петре: всі так поспішають схопити одне одного за лікті, наче бояться загубитися в юрбі. А в моєму рідному Телаві весільний танець «Картулі» починається зовсім інакше — з гордої тиші між долонями.",
            "Look at these couples, batono Petro: everyone rushes to clutch each other's elbows as though afraid of getting lost in the crowd. Back home in Telavi, our Georgian wedding dance, the Kartuli, begins very differently—with proud silence between the palms."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Дистанційна взаємодія без прямого зіткнення — це ж майже класична електродинаміка поля, пані Ніно. Прошу, покажіть київському теоретикові аксіоми кахетинської гравітації, бо мої вуса вже заінтриговані.",
            "Action at a distance without direct collision—that is practically classical field electrodynamics, Miss Nino. Pray demonstrate the axioms of Kakhetian gravity to a Kyiv theorist, for my mustache is thoroughly intrigued."
          )
        },
        {
          text: L(
            "Ніно поправляє бордову стрічку у короткому темному хвилястому волоссі й виходить на освітлений край паркету. Її постава вмить змінюється: підборіддя велично підіймається, а руки розкриваються плавно, мов крила лебідки над Алазанню.",
            "Nino adjusts the burgundy headband in her short dark wavy bob and steps onto the lit edge of the floorboards. Her carriage transforms in an instant: her chin lifts regally, and her arms unfold with the poised grace of a swan above the Alazani."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Слухайте головний закон: кавалер кружляє довкола дами стрімко, мов сокіл, але не сміє торкнутися навіть краєчка її сукні! Усе захоплення, уся відданість і вогонь мають промовляти лише очима, поки між нами лишається священне повітря.",
            "Listen to the supreme law: the cavalier circles his lady swiftly like a falcon, yet dares not brush even the hem of her dress! Every ounce of devotion, challenge, and fire must speak solely through the eyes while sacred air remains between us."
          )
        },
        {
          text: L(
            "Вона пливе паркетом так легко, ніби дошки під її підборами зовсім не мають ваги, а карі очі сяють живим кахетинським золотом. Петро ступає назустріч із бездоганною шляхетною виправкою, тримаючи долоню за два вершки від її пальців.",
            "She glides across the timber so effortlessly the boards seem weightless beneath her heels, her warm brown eyes glowing like Kakhetian gold. Petro steps into orbit with impeccable aristocratic bearing, holding his palm two inches shy of her fingertips."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Мушу визнати, цей квантовий бар'єр вимагає залізної витримки, коли ядро системи усміхається так небезпечно тепло. Ще один такий оберт — і жодне рівняння Шредінгера не втримає мене на дозволеній орбіті.",
            "I must confess, maintaining this quantum barrier demands iron discipline when the nucleus of the system smiles with such perilous warmth. One more revolution like that, and no Schrodinger equation will hold me to my permitted orbit."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ви тримаєте спину як справжній кахетинський князь, Петре, навіть мій суворий дідусь підняв би за вас ріг «Сапераві»! Та чуєте... здається, ваші київські сурмачі вирішили підступно змінити наші правила.",
            "You hold your spine like a true Kakhetian prince, Petro—even my strict grandfather would raise a horn of Saperavi to you! Yet listen... it seems your Kyiv trumpeters have treacherously decided to rewrite our rules."
          )
        },
        {
          music: "valse_noir",
          text: L(
            "Жвавий ритм стихає, і мідні труби розливаються над вечірнім парком оксамитовим, повільним вальсом. Бурштинові тіні довшають, пари довкола сходяться ближче, а невидима межа між Петром та Ніно раптом починає тремтіти.",
            "The brisk tempo fades, and the brass horns pour a velvety, unhurried evening waltz across the darkening park. Amber shadows lengthen, surrounding couples draw together, and the invisible boundary between Petro and Nino suddenly trembles."
          )
        },
        {
          music: "tender",
          text: L(
            "Ніно опускає вії, сама долає ті два священні вершки й м'яко кладе теплу долоню на лацкан Петрового піджака. Її щока опиняється зовсім поруч із його плечем, приносячи тонкий запах чебрецю та вечірнього вітру.",
            "Lowering her lashes, Nino crosses those sacred two inches herself and rests a warm palm softly against Petro's lapel. Her cheek hovers right beside his shoulder, carrying a delicate trace of wild thyme and evening wind."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Не кажіть нікому в Телаві, але після цілого тижня серед холодних колб і чужих наказів серце втомлюється тримати дистанцію. Гордий «Картулі» прекрасний у піснях, Петре... та сьогодні ввечері українська близькість мені значно миліша.",
            "Tell nobody in Telavi, yet after a whole week among cold flasks and stern directives, the heart grows weary of keeping its distance. Proud Kartuli is lovely in songs, Petro... but tonight I find I much prefer Ukrainian closeness."
          )
        }
      ],
      choicePrompt: () => L(
        "Ніно довірливо горнеться ближче в повільному вальсі під бурштиновими ліхтарями. Як відповість Петро?",
        "Nino leans trustingly into the slow waltz beneath the amber bulbs. How does Petro respond?"
      ),
      choices: () => [
        C(
          "Ніжно пригорнути її за талію й прошепотіти, що твої очі вже все сказали під час «Картулі», а руки лише чекали її дозволу.",
          "Draw her gently closer by the waist and whisper that your eyes confessed everything during the Kartuli, while your arms merely awaited her permission.",
          { next: "date_nino_dancefloor_a", affection: { nino: 13 }, noRivalry: true }
        ),
        C(
          "Усміхнутися у вуса й запропонувати урочистий кахетинсько-київський договір: ще три повільні вальси для надійної ратифікації.",
          "Smile behind your mustache and propose a solemn Kakhetian-Kyiv treaty: three more slow waltzes to ratify the alliance properly.",
          { next: "date_nino_dancefloor_b", affection: { nino: 10 }, noRivalry: true }
        ),
        C(
          "Сухо зауважити, що заборона торкатися партнерки у танці — це доволі непрактичний провінційний забобон.",
          "Remark dryly that forbidding touch during a dance sounds like a rather impractical provincial superstition.",
          { next: "date_nino_dancefloor_c", affection: { nino: -10 }, resentment: { nino: 1 }, noRivalry: true }
        )
      ]
    },

    date_nino_dancefloor_a: {
      bg: "dancefloor",
      music: "tender",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "Мої очі чесно сказали вам усе ще за правилами Телаві, люба Ніно, коли ви кружляли під цими вогнями. А мої руки просто терпляче чекали миті, коли ви самі дозволите берегти ваше тепло.",
            "My eyes spoke everything honestly by the laws of Telavi, dear Nino, while you glided beneath these lights. My arms were simply waiting patiently for the moment you permitted them to guard your warmth."
          )
        },
        {
          text: L(
            "Пальці Петра лагідно змикаються навколо її долоні, а друга рука впевнено й бережно підтримує її стан. Ніно тихо зітхає, остаточно відпускаючи напругу довгих лабораторних днів, і притуляється скронею до його грудей.",
            "Petro's fingers fold tenderly over her hand while his other arm steadies her waist with quiet devotion. Nino lets out a soft breath, releasing the tension of long laboratory days as her temple rests against his chest."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Як спокійно стукає ваше серце, генацвале... навіть повільніше за цю сурму над деревами. Коли ви так тримаєте мене, мені вперше за багато років не страшно озиратися через плече.",
            "How steadily your heart beats, genatsvale... gentler even than that muted trumpet above the trees. Held like this by you, for the first time in years I feel no fear of looking back over my shoulder."
          )
        },
        {
          text: L(
            "Вони кружляють майже на місці, поки бурштинові лампочки мерехтять у її темних кучерях, мов тихі південні зорі. Навіть коли оркестр стихає на останньому акорді, жоден із них не поспішає розмикати обійми.",
            "They turn almost in place while the amber bulbs shimmer across her dark curls like quiet southern stars. Even after the brass band fades on its final chord, neither of them hurries to break the embrace."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_dancefloor_b: {
      bg: "dancefloor",
      music: "valse_noir",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "Як відповідальний фізик, пропоную укласти дипломатичний пакт між кахетинською гідністю та київським вальсом. Але міжнародне право вимагає щонайменше трьох танців на біс, аби жодна сторона не засумнівалася у щирості підписів.",
            "As a conscientious physicist, I propose signing a diplomatic pact between Kakhetian dignity and Kyiv waltzing. International law, however, requires at least three encores so neither party doubts the sincerity of the signatures."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ох і хитрий же ви дипломат, батоно Петре — ховаєте таку зухвалість за бездоганно підкрученими вусами! Гаразд, я підписую ваш трактат, але на наступному святі ви танцюватимете «Картулі» вже без жодних знижок.",
            "What a sly diplomat you are, batono Petro—hiding such audacity behind an impeccably waxed mustache! Very well, I sign your treaty, though at our next celebration you shall dance the Kartuli without a single concession."
          )
        },
        {
          text: L(
            "Її дзвінкий сміх змішується з шелестом вечірніх лип, і Петро веде її у широкий, елегантний поворот через увесь майданчик. Додому вони повертаються попідруч, усе ще наспівуючи мотив вечірнього вальсу.",
            "Her ringing laughter mingles with the rustle of evening lindens as Petro sweeps her into a wide, gallant turn across the pavilion. They walk back arm in arm, still humming the cadence of the evening waltz."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_dancefloor_c: {
      bg: "dancefloor",
      music: "noir",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "Відверто кажучи, танець із суворою забороною торкатися партнерки нагадує дещо архаїчний провінційний забобон. Сучасна бальна механіка значно раціональніше використовує площу майданчика.",
            "Frankly speaking, a dance enforcing strict prohibition against touching one's partner resembles a somewhat archaic provincial superstition. Modern ballroom mechanics utilize pavilion floor area far more rationally."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Це був не забобон, Петре, а повага, яку мої предки берегли віками — навіть тоді, коли у них забирали все інше. Шкода, що за своїми раціональними формулами ви так легко знецінили те, чим я хотіла з вами поділитися.",
            "That was never superstition, Petro, it was reverence my ancestors guarded for centuries—even when everything else was stripped away. A pity your rational formulas so easily dismiss the very memory I wished to share with you."
          )
        },
        {
          text: L(
            "Тепло в її карих очах миттєво гасне; Ніно чемно знімає долоню з його лацкана й відступає рівно на ті самі два вершки. Решту вечора між ними тримається прохолодна ввічливість, якої не здатен розтопити жоден вальс.",
            "The warmth vanishes from her brown eyes; Nino politely withdraws her palm from his lapel and steps back those exact two inches. For the rest of the evening, a cool courtesy lingers between them that no waltz can thaw."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_photo_atelier: {
      bg: "photo_atelier",
      music: "noir",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          text: L(
            "У тихому недільному фотоательє пахне фіксажем, нагрітим червоним оксамитом і срібною емульсією під скляним дахом. Старовинний апарат із червоного дерева поблискує латунним об'єктивом, наче терплячий літописець чужих доль.",
            "The quiet Sunday photo atelier smells of fixer salt, sun-warmed velvet drapes, and silver emulsion beneath its glass skylight. A vintage mahogany bellows camera gleams with aged brass like a patient chronicler of human fates."
          )
        },
        {
          text: L(
            "Ніно обережно дістає зі своєї сумочки згорток і розгортає перед овальним дзеркалом розкішну бордову шаль із тонкого кахетинського шовку. Дрібні вишиті квіти граната мерехтять на її плечах, підкреслюючи м'яку хвилю темного волосся.",
            "From her satchel Nino carefully unwraps a treasured burgundy shawl of fine Kakhetian silk before the oval mirror. Tiny embroidered pomegranate blossoms shimmer across her shoulders, framing the dark waves of her short bob."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Цей благородний відтінок стиглого граната пасує вам так, пані Ніно, немов його ткали спеціально для портретів епохи Відродження. Відчуваю, латунній оптиці сьогодні доведеться скласти серйозний іспит перед живою красою.",
            "That noble shade of ripe pomegranate suits you as though woven expressly for Renaissance portraiture, Miss Nino. I suspect this brass lens faces a formidable examination before living beauty today."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Як хімік-аналітик я добре знаю, Петре, яка примхлива річ — галогеніди срібла на скляній пластині. Але часом тоненький шар желатину виявляється милосерднішим за історію, бо береже одну-єдину мить без жодної брехні.",
            "As an analytical chemist I know full well, Petro, how capricious silver halides can be upon a glass plate. Yet sometimes a thin coat of gelatin proves more merciful than history, preserving one honest instant untouched."
          )
        },
        {
          text: L(
            "Її пальці затримуються на шовкових торочках шалі, а живий усміх повільно поступається місцем тихій, глибокій задумі. Старий майстер ще порається з касетами за ширмою, залишаючи їх удвох у півтіні намальованої колонади.",
            "Her fingers linger along the silk fringe of the shawl as her lively smile yields to quiet, deep remembrance. The elderly photographer still busies himself with plate holders behind the screen, leaving them alone beside the painted colonnade."
          )
        },
        {
          speaker: "nino",
          text: L(
            "У нашому домі в Телаві на горіховому столі завжди лежав важкий родинний альбом у малиновому оксамиті з мідними застібками. Там був мій дідусь біля дубових давилень, молоді батьки під виноградною лозою і я — мала, примружена від сонця в білих стрічках.",
            "On the walnut table in our Telavi home there always rested a heavy family album bound in crimson velvet with brass clasps. Inside stood my grandfather beside oak wine presses, my young parents beneath vine arbors, and little me squinting in white ribbons."
          )
        },
        {
          speaker: "nino",
          text: L(
            "У жовтні тридцять сьомого, коли серед ночі постукали у ворота, люди в шкірянках скинули той малиновий альбом у дощатий ящик разом із батьковими зошитами. Вони забили кришку цвяхами просто на ганку — і від трьох поколінь Кіпіані не залишилося жодного обличчя на папері.",
            "In October thirty-seven, when boots hammered our gate at midnight, men in leather coats tossed that crimson album into a wooden crate beside Father's notebooks. They nailed the lid shut right on the porch—leaving three generations of Kipianis without a single face on paper."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Уціліла тільки ця мамина бордова шаль, бо мати встигла накинути її мені на плечі проти холодного вітру на пероні. Відтоді я жодного разу не ставала перед об'єктивом... не хотіла дивитися на знімок, де позаду мене — порожнеча.",
            "Only Mother's burgundy shawl survived, because she wrapped it round my shoulders against the cold wind at the railway platform. Since that night I have never once stood before a camera... I could not bear a portrait framed by emptiness behind me."
          )
        },
        {
          music: "tender",
          speaker: "bolbochan",
          text: L(
            "Пані Ніно... те, що забили у ящик нічні злодії, ніколи не належало їм і не зникло, доки воно дихає у вашій пам'яті. Дозвольте мені сьогодні стати поруч, щоб позаду вас більше ніколи не було порожнечі.",
            "Miss Nino... what midnight thieves nailed inside a crate never belonged to them and never vanished while it breathes in your memory. Allow me to stand beside your chair today, so emptiness never frames your shoulders again."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Я саме тому й покликала вас сюди цієї неділі, Петре, і саме тому вдягла мамин шовк. Цей срібно-желатиновий портрет із вами — не просто недільний сувенір на згадку, це перша сторінка нової родинної історії.",
            "That is the very reason I asked you here this Sunday, Petro, and why I wore my mother's silk. Today's silver-gelatin portrait with you is no mere Sunday souvenir—it is page one of a new family history."
          )
        },
        {
          text: L(
            "Ніно сідає у різьблене крісло, випростана й світла, а Петро стає обіч, поклавши теплу долоню на спинку біля її бордової шалі. Коли фотограф здіймає кришку з латунної лінзи, в її карих очах світиться тиха непереможна ніжність.",
            "Nino settles upright and luminous in the carved chair while Petro stands beside her, resting his warm hand near her burgundy shawl. When the photographer uncovers the brass lens, quiet unconquered tenderness shines in her brown eyes."
          )
        }
      ],
      choicePrompt: () => L(
        "Затвор м'яко клацає, карбуючи їхній спільний портрет у сріблі. Що скаже Петро, коли спалах стихає?",
        "The shutter clicks softly, sealing their shared portrait in silver. What does Petro say as the studio settles?"
      ),
      choices: () => [
        C(
          "Бережно накрити її пальці на бордовому шовку й пообіцяти, що разом ви заповните новий малиновий альбом до останньої сторінки.",
          "Cover her fingers gently upon the burgundy silk and promise that together you will fill a new crimson album down to its final page.",
          { next: "date_nino_photo_atelier_a", affection: { nino: 13 }, noRivalry: true }
        ),
        C(
          "Замовити одразу два відбитки й тепло пожартувати, що кахетинський шовк і київські вуса започатковують напрочуд шляхетну династію.",
          "Order two prints at once and jest warmly that Kakhetian silk alongside a Kyiv mustache inaugurates a remarkably noble dynasty.",
          { next: "date_nino_photo_atelier_b", affection: { nino: 10 }, noRivalry: true }
        ),
        C(
          "Нервово пробурмотіти, що зберігати фотокартки у наш час необачно, бо архіви лише дають слідчим зайві докази.",
          "Mutter nervously that keeping physical photographs nowadays is reckless, since personal archives merely hand investigators extra paperwork.",
          { next: "date_nino_photo_atelier_c", affection: { nino: -10 }, resentment: { nino: 1 }, noRivalry: true }
        )
      ]
    },

    date_nino_photo_atelier_a: {
      bg: "photo_atelier",
      music: "tender",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "Даю вам слово честі, Ніно: ми знайдемо палітурника на Подолі й замовимо новий альбом у найглибшому малиновому оксамиті. І сторінка за сторінкою наповнимо його світлими роками, щоб жоден ваш спогад із Телаві більше не почувався сиротою.",
            "You have my word of honor, Nino: we shall find a bookbinder in Podil and commission a new album bound in the deepest crimson velvet. Page after page we will fill it with bright years, so no memory from Telavi ever feels orphaned again."
          )
        },
        {
          text: L(
            "Петро схиляється й ледь чутно цілує тильний бік її долоні просто поверх вишитих гранатових квітів шалі. Вії Ніно здригаються від нестримної вологи, проте її усмішка сяє так ясно, що в напівтемному ательє стає світліше.",
            "Petro bows and presses a feather-light kiss to the back of her hand right above the shawl's embroidered pomegranate blossoms. Nino's lashes glisten with sudden moisture, yet her smile shines bright enough to warm the shadowed studio."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ви навіть не уявляєте, Петре, яку гору щойно зняли з моїх плечей цими простими словами. Мама казала, що виноградна лоза приживається навіть на камені, якщо поруч є міцне плече опори.",
            "You cannot imagine, Petro, what a mountain you just lifted from my shoulders with those quiet words. Mother always said a grapevine takes root even among stones when given a steadfast support beside it."
          )
        },
        {
          text: L(
            "Виходячи на сонячну бруківку з квитанцією на готовий портрет біля серця, Ніно не знімає бордової шалі й міцно тримає Петра під руку. У кожному її кроці тепер відчувається тиха впевненість дому, що нарешті починається заново.",
            "Stepping onto the sunlit cobblestones with the portrait receipt tucked over his heart, Nino keeps her burgundy shawl draped and holds Petro's arm closely. Every step she takes carries the quiet certainty of a home beginning anew."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_photo_atelier_b: {
      bg: "photo_atelier",
      music: "tender",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "Майстре, прошу надрукувати одразу два примірники на найкращому матовому папері — жоден лабораторний стіл не повинен лишитися обділеним. Погодьтеся, пані Ніно, кахетинський шовк у поєднанні з моїми вусами створює загрозливо аристократичну першу сторінку!",
            "Master photographer, kindly strike two prints upon your finest matte paper—neither laboratory desk deserves to go ungraced. Admit it, Miss Nino, Kakhetian silk paired with my mustache composes a formidably aristocratic first page!"
          )
        },
        {
          speaker: "nino",
          text: L(
            "Другий відбиток я сховаю у своєму довіднику з кількісного аналізу просто біля таблиці атомних ваг, щоб ви суворо наглядали за моїми титруваннями! Дякую вам, батоно Петре, що вмієте лікувати сум так делікатно й світло.",
            "I shall tuck my print inside my quantitative analysis handbook right beside the atomic weights table, so you may supervise my titrations sternly! Thank you, batono Petro, for knowing how to mend sorrow with such gentle light."
          )
        },
        {
          text: L(
            "Ніно лагідно торкається пальцями краю своєї бордової шалі, вже без тіні колишньої гіркоти в очах. Старий фотограф усміхається їм услід, обіцяючи промити срібну пластину з особливою ретельністю.",
            "Nino brushes the fringe of her burgundy shawl with warm fingers, every trace of earlier bitterness lifted from her eyes. The old photographer smiles after them, promising to wash their silver plate with special care."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_photo_atelier_c: {
      bg: "photo_atelier",
      music: "noir",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "Знаєте, якщо поміркувати тверезо, тримати вдома спільні фотокартки нині — доволі ризикована сентиментальність. Будь-який паперовий архів лише полегшує роботу слідчим, якщо раптом знову прийдуть із перевіркою.",
            "Come to think of it soberly, keeping shared photographs at home nowadays is a rather hazardous sentimentality. Any paper archive merely simplifies an investigator's work should another nocturnal inspection arrive."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Якщо боятися навіть власного обличчя на папері, Петре, то ті люди в шкірянках перемогли нас і без дощатих ящиків. Ви можете не забирати цей знімок — я викуплю його сама, бо не збираюся ховати своє життя у тінь.",
            "If we tremble before our own faces on paper, Petro, then those men in leather coats have defeated us without needing wooden crates. Leave the print if you wish—I shall claim it alone, for I refuse to hide my life in shadow."
          )
        },
        {
          text: L(
            "Ніно мовчки складає мамину бордову шаль назад у сумочку, ховаючи разом із шовком усю довіру цієї хвилини. На вулицю вони виходять порізно, немов на скляній пластині так і залишилися двоє незнайомців.",
            "Silently Nino folds her mother's burgundy shawl back into her satchel, packing away the fragile trust of the hour along with the silk. They step onto the street apart, as though the glass plate had captured two strangers after all."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_chess_park: {
      bg: "chess_park",
      music: "lab",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          text: L(
            "Мереживна тінь квітучих каштанів лягає на дерев'яну альтанку в парку, де на потертій лакованій шахівниці вишикувалися важкі самшитові фігури. Ніно кладе поруч із годинником паперовий кульок духмяного смаженого фундука.",
            "Dappled shade from blooming chestnuts falls across the wooden park gazebo, where heavy boxwood pieces stand ready on a scarred lacquer chessboard. Nino sets a paper cone of fragrant roasted hazelnuts beside the clock."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Пригощайтеся, батоно Петре: кахетинський лісовий горіх прояснює думку куди краще за казенний чай! Тільки попереджаю чесно — за шахівницею я не роблю поступок навіть блискучим докторам фізики.",
            "Help yourself, batono Petro: Kakhetian hazelnuts sharpen the mind far better than canteen tea! Though I warn you fairly—across a chessboard I grant no quarter even to brilliant doctors of physics."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Оце вже виклик, гідний недільного полудня, пані Ніно. Дозволю собі почати класичним ферзевим гамбітом — сувора симетрія ще ніколи не підводила київську професуру.",
            "Now that is a challenge worthy of a Sunday afternoon, Miss Nino. Allow me to open with a classical Queen's Gambit—strict symmetry has never yet betrayed the Kyiv professoriate."
          )
        },
        {
          text: L(
            "Ніно спритно розколює горішок, пригощає Петра найсолодшим ядром і схиляється над дошкою, блиснувши лукавими карими очима з-під темних кучерів. Її пальці рухають чорних пішаків легко, але з підозрілою рішучістю.",
            "Nino cracks a shell deftly, offers Petro the sweetest kernel, and leans over the board with mischievous brown eyes glinting beneath dark curls. Her fingers advance the black pawns lightly yet with suspicious resolve."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Чи знаєте ви, Петре, що у Грузії століттями кожній нареченій у посаг обов'язково клали дві священні речі? Поруч із поемою Шота Руставелі «Витязь у тигровій шкурі» мати завжди пакувала різьблену горіхову шахівницю!",
            "Did you know, Petro, that for centuries in Georgia every bride received two sacred treasures inside her dowry chest? Right alongside Shota Rustaveli's Knight in the Panther's Skin, her mother always packed a carved walnut chessboard!"
          )
        },
        {
          speaker: "nino",
          text: L(
            "Це робили для того, щоб жодна донька Сакартвело ніколи не схиляла покірно голову за столом і вміла захистити свого короля не гірше за воїна. Тож вважайте, що проти вас сьогодні грають усі бабусі Телаві!",
            "That tradition ensured no daughter of Sakartvelo would ever bow meekly across a table, knowing how to defend her king like any warrior. So consider yourself matched today against every grandmother of Telavi!"
          )
        },
        {
          music: "comedy",
          text: L(
            "На дев'ятому ході Ніно з театральною грацією жертвує слона й кидає чорного ферзя у таку зухвалу діагональну атаку, що Петро мимоволі кліпає очима. Його бездоганна симетрія раптом тріщить, мов крига на весняному Дніпрі.",
            "On move nine Nino sacrifices a bishop with theatrical grace and launches her black queen down the diagonal in an attack so audacious Petro blinks twice. His textbook symmetry suddenly cracks like spring ice upon the Dnipro."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Стривайте-но... цей ферзь порушує всі закони збереження імпульсу на моєму королівському фланзі! Ви щойно влаштували мені ланцюгову реакцію просто посеред міського парку, пані Ніно!",
            "Hold on a moment... that queen violates every law of momentum conservation along my kingside! You have just triggered an uncontrolled chain reaction right in the middle of the municipal park, Miss Nino!"
          )
        },
        {
          speaker: "nino",
          text: L(
            "Хіміки-аналітики титрують крапля за краплею, докторе, аж поки розчин не спалахне кольором у найменш очікувану секунду! Ну ж бо, рятуйте свою рокіровку, бо мій кахетинський ферзь уже стукає у ваші ворота.",
            "Analytical chemists titrate drop by drop, Doctor, right until the solution flashes color at the least expected second! Come now, rescue your castled king, for my Kakhetian queen is already knocking at your gate."
          )
        },
        {
          text: L(
            "Покрутивши кінчик вуса, Петро знаходить винахідливий контрудар конем на самій межі мату, від чого Ніно захоплено сплескує в долоні. Сиві пенсіонери за сусідніми столиками обертаються на її дзвінкий, щасливий сміх.",
            "Twirling the tip of his mustache, Petro uncovers an inventive knight interposition a hair's breadth from checkmate, making Nino clap her hands in delight. Silver-haired pensioners at neighboring tables turn toward her ringing, joyful laugh."
          )
        },
        {
          music: "tender",
          speaker: "nino",
          text: L(
            "Ви встояли як справжній витязь із поеми Руставелі, Петре — не злякалися мого вогню і не спробували зверхньо пригасити мою гордість. Грати з чоловіком, який поважає твою силу нарівні, дорожче за будь-яку перемогу.",
            "You held fast like a true knight out of Rustaveli's verse, Petro—neither flinching from my fire nor trying condescendingly to dim my pride. Facing a man who honors your strength as an equal is sweeter than any trophy."
          )
        }
      ],
      choicePrompt: () => L(
        "Ніно простягає руку через шахівницю, лагідно знімаючи пелюстку каштана з Петрового рукава. Як відповість Петро?",
        "Nino reaches across the chessboard to brush a stray chestnut petal gently from Petro's sleeve. How does Petro respond?"
      ),
      choices: () => [
        C(
          "Усміхнутися й бережно покласти свого короля в її теплу долоню, зізнавшись, що королева з рядків Руставелі вже підкорила твоє серце.",
          "Smile warmly and lay your wooden king into her palm, confessing that a queen straight from Rustaveli's verse has conquered your heart.",
          { next: "date_nino_chess_park_a", affection: { nino: 13 }, noRivalry: true }
        ),
        C(
          "Урочисто запропонувати почесну нічию під смажений фундук і пообіцяти сьогодні ж перечитати Шота Руставелі.",
          "Solemnly propose an honorable draw sealed with roasted hazelnuts and vow to study Shota Rustaveli before their rematch.",
          { next: "date_nino_chess_park_b", affection: { nino: 10 }, noRivalry: true }
        ),
        C(
          "Повчально зауважити, що романтичні жертви фігур позиційно некоректні й спрацювали лише тому, що ти дав їй джентльменську фору.",
          "Lecture stiffly that romantic piece sacrifices are positionally unsound and only worked because you granted her a gentleman's handicap.",
          { next: "date_nino_chess_park_c", affection: { nino: -10 }, resentment: { nino: 1 }, noRivalry: true }
        )
      ]
    },

    date_nino_chess_park_a: {
      bg: "chess_park",
      music: "tender",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "На шахівниці я ще міг би поборотися за ефемерний ендшпіль, люба Ніно, але поза нею мій захист давно впав. Королева зі сторінок Руставелі беззастережно підкорила цього київського короля.",
            "Upon the board I might still contest a razor-thin endgame, dear Nino, yet beyond these sixty-four squares my defense surrendered long ago. A queen out of Rustaveli's pages has unconditionally conquered this Kyiv king."
          )
        },
        {
          text: L(
            "Петро бережно вкладає теплого самшитового короля в її відкриту долоню й м'яко стискає її пальці своїми. Щоки Ніно заливає ніжний рум'янець під тінню каштанового листя.",
            "Petro places the sun-warmed boxwood king gently into her open palm and folds his fingers softly over hers. A warm blush rises across Nino's cheeks beneath the chestnut shade."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Тоді я берегтиму цього короля пильніше за всі скарби Кахетії, генацвале, і нікому не дозволю оголосити йому шах! Ходімо гуляти алеєю — у мене залишилася ще жменя найсмачнішого фундука саме для нас двох.",
            "Then I shall guard this king more fiercely than every treasure of Kakheti, genatsvale, and let nobody in the world call check against him! Come stroll the avenue—I saved one last handful of sweet hazelnuts just for us."
          )
        },
        {
          text: L(
            "Складаючи фігури до дерев'яної скриньки разом, вони ще довго сміються над зухвалим дев'ятим ходом. Весняний вітер осипає їм під ноги біло-рожевий цвіт каштанів, наче вітальне конфеті.",
            "Packing the chessmen into their wooden box side by side, they linger in warm laughter over her daring ninth move. Spring wind scatters pink-and-white chestnut blossoms across the path before their steps."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_chess_park_b: {
      bg: "chess_park",
      music: "comedy",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "Оголошую почесну бойову нічию за взаємною згодою сторін із негайною репарацією смаженим фундуком! І клянуся вусами: до наступної неділі я вивчу Руставелі напам'ять, якщо грузинський посаг виховує таких нещадних тактиків.",
            "I declare an honorable fighting draw by mutual consent, payable immediately in roasted hazelnuts! And I swear by my mustache: before next Sunday I shall memorize Rustaveli if Georgian dowries forge tacticians this ruthless."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Я сама принесу вам томик «Витязя» завтра після зміни, батоно Петре, ще й перевірю конспект за чашкою чаю! А поки що ваша нічия прийнята — ви чесно заробили найбільший горішок у кульку.",
            "I shall bring you my own volume of The Knight tomorrow after shift, batono Petro, and quiz your notes over tea! Meanwhile your draw treaty stands accepted—you fairly earned the finest hazelnut in the cone."
          )
        },
        {
          text: L(
            "Вони цокаються двома лісовими горіхами, мов келихами на бенкеті, викликаючи схвальні усмішки старих шахістів у альтанці. Решту прогулянки Петро із щирим захватом слухає її переказ давньої грузинської поеми.",
            "They clink two roasted hazelnuts together like banquet goblets, winning approving nods from the park's veteran chess players. Throughout the walk home Petro listens enchanted as she recites stanzas of the Georgian epic."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_chess_park_c: {
      bg: "chess_park",
      music: "noir",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "Якщо оцінювати партію суворо науково, ваша жертва слона була позиційно некоректною авантюрою. Вона створила ілюзію загрози лише тому, що я спочатку дав вам поблажливу джентльменську фору.",
            "Evaluated with strict analytical rigor, your bishop sacrifice remained a positionally unsound gamble. It created an illusion of danger solely because I opened softly to grant a gentleman's handicap."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Мені не потрібна поблажлива фора, Петре — ні в лабораторії, ні за цією дошкою. Як прикро, що чоловіче самолюбство завадило вам просто порадіти чесній, живій грі.",
            "I neither asked for nor needed a condescending handicap, Petro—not in the laboratory and not across this board. How disappointing that wounded vanity kept you from simply enjoying an honest, spirited game."
          )
        },
        {
          text: L(
            "Ніно акуратно згортає паперовий кульок із фундуком, швидко розставляє фігури на початкові клітинки й підводиться з лави. До воріт парку вони йдуть у напруженій мовчанці під шелест байдужих каштанів.",
            "Nino folds the paper hazelnut cone shut, resets the wooden pieces briskly to their starting ranks, and rises from the bench. They walk to the park gates in taut silence beneath rustling chestnuts."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_shooting_gallery: {
      bg: "shooting_gallery",
      music: "comedy",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          text: L(
            "У фанерному тирі при Будинку культури пахне рушничним мастилом, свинцевими кульками та свіжою блакитною фарбою. Сонний вусатий доглядач ліниво висипає на прилавок жменю шроту перед поважним фізиком і тендітною дівчиною у бордовій пов'язці.",
            "The plywood shooting gallery at the Dom Kultury smells of machine oil, lead pellets, and fresh blue paint. A sleepy grizzled booth keeper lazily pours a handful of pellets onto the counter before the dignified physicist and the petite young woman in a burgundy headband."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Дозвольте спочатку мені перевірити прицільну планку, пані Ніно: у цих пружинних рушниць завжди кульгає балістична парабола. Варто врахувати поправку на тертя у стволі принаймні на пів міліметра вище центру.",
            "Permit me to test the rear sight first, Miss Nino: these spring-piston rifles invariably suffer from erratic ballistic parabolas. One ought to compensate for barrel friction roughly half a millimeter above center mass."
          )
        },
        {
          text: L(
            "Доглядач поблажливо хмикає й підсовує Ніно найлегшу, трохи потерту «переломку», радячи цілитися хоча б у велике бляшане відро скраю. Ніно лише мовчки зважує березовий приклад у долонях із точністю хіміка біля бюретки.",
            "The booth keeper chuckles patronizingly and slides Nino the lightest battered break-barrel rifle, advising her to aim for the wide tin bucket on the corner. Wordlessly, Nino balances the birch stock in her palms with the calm precision of a chemist reading a burette."
          )
        },
        {
          text: L(
            "Вона легко притискає ложе до щоки, затримує подих на пів удару серця — і тир вибухає сухим ритмічним передзвоном! Клац-дзень! Клац-дзень! Клац-дзень! Цілий верхній ряд бляшаних шпаків лягає плазом без жодного промаху!",
            "She tucks the stock snugly against her cheek, stills her breath for half a heartbeat—and the gallery erupts in crisp metallic rhythm! Crack-ping! Crack-ping! Crack-ping! The entire top row of spinning tin starlings snaps flat without a single miss!"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Пресвята термодинаміко... дев'ять мішеней із дев'яти, включаючи кручений млинок у самому кутку! Здається, моя лекція про балістичні параболи щойно зазнала нищівного експериментального спростування.",
            "Good heavens and thermodynamics... nine targets out of nine, spinning corner windmill included! It appears my lecture on ballistic parabolas has just suffered devastating experimental refutation."
          )
        },
        {
          music: "carpathian_bloom",
          text: L(
            "Ошелешений доглядач тиру аж випускає з зубів згаслу цигарку, кліпаючи на повалені рядки бляшаних пташок. Ніно спокійно ставить розряджену рушницю на сукно й заливається таким сонячним сміхом, що весь павільйон оживає.",
            "The thunderstruck booth keeper nearly drops the unlit cigarette from his lips, blinking at the flattened ranks of tin birds. Setting the unloaded rifle calmly upon the baize, Nino bursts into laughter so radiant the whole booth brightens."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Не дивуйтеся так, батоно Петре — кожне дівчисько, яке виросло на кахетинському винограднику, знає дідусеву садову духовушку з десяти років! Коли у вересні під Телаві достигає медовий «Ркацителі», з Гомборських пагорбів налітають цілі хмари зухвалих шпаків.",
            "Do not look so astounded, batono Petro—every girl raised on a Kakhetian vineyard learned her grandfather's orchard air-rifle by age ten! When honey-sweet Rkatsiteli grapes ripen round Telavi in September, clouds of brazen starlings swoop down from the Gombori hills."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Дідусь казав, що в моїх двоюрідних братів надто гаряча кров, тому найточнішу варту біля старих лоз завжди довіряв мені. Доводилося збивати сухі шишки над самою зграєю, щоб налякати птахів і не поранити жодної ягоди!",
            "Grandfather always said my boy cousins had blood far too impatient, so he entrusted the watch over our oldest vines to me. I used to clip dry pinecones right above the flock to scatter the raiders without bruising a single grape!"
          )
        },
        {
          text: L(
            "Відмовившись від запиленого плюшевого ведмедя, Ніно пришпилює маленький целулоїдний значок на лацкан Петрового піджака як лицарський трофей. За рогом тиру привітно шипить скляний сифон із кольоровими сиропами в конусах.",
            "Waving away a dusty plush bear, Nino pins the tiny celluloid marksmanship badge onto Petro's lapel like a tournament favor. Next door to the booth, a glass soda siphon hisses cheerfully beside conical jars of jewel-bright syrups."
          )
        },
        {
          music: "tender",
          text: L(
            "Петро бере дві гранчасті склянки холодної смарагдової газованої води з естрагоном, у якій грають сотні срібних бульбашок. Коли вони легенько цокаються склом, у повітрі віє пряним ароматом свіжого гірського тархуну.",
            "Petro buys two faceted tumblers of chilled emerald tarragon gazirovka fizzing with hundreds of silver bubbles. As their heavy glasses clink softly together, the sharp herbal fragrance of mountain Tarkhun rises between them."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Цей зелений тархун пахне точнісінько як трава біля нашого струмка за виноградником після вересневого дощу... Знаєте, Петре, коли ми отак стоїмо поруч і сміємося, Київ раптом стає мені напрочуд близьким до дому.",
            "This emerald Tarkhun smells exactly like the wild herbs beside our vineyard brook after a September rain... You know, Petro, standing here laughing beside you makes Kyiv suddenly feel wonderfully close to home."
          )
        }
      ],
      choicePrompt: () => L(
        "Ніно дивиться на Петра поверх смарагдової склянки з тихою, відкритою ніжністю. Що скаже Петро у відповідь?",
        "Nino gazes at Petro over the rim of her emerald glass with quiet, open warmth. How does Petro reply?"
      ),
      choices: () => [
        C(
          "Ніжно цокнутися склянкою у грузинському тості й пообіцяти, що відтепер жодні бурі їй більше не доведеться відганяти наодинці.",
          "Clink your emerald tumbler softly to hers in a Georgian toast, promising she will never have to ward off storms alone again.",
          { next: "date_nino_shooting_gallery_a", affection: { nino: 13 }, noRivalry: true }
        ),
        C(
          "Незворушно торкнутися подарованого значка на лацкані й пожартувати, що з такою охоронницею не страшні найтемніші київські провулки.",
          "Touch the pinned badge on your lapel with deadpan pride and jest that no dark Kyiv alley holds terror beside such a sharpshooter.",
          { next: "date_nino_shooting_gallery_b", affection: { nino: 10 }, noRivalry: true }
        ),
        C(
          "Невдоволено буркнути, що дівчині не личить так демонстративно хизуватися стрільбою перед сторонніми працівниками клубу.",
          "Grumble uncomfortably that showing off uncanny marksmanship before a club attendant is unladylike and bound to draw gossip.",
          { next: "date_nino_shooting_gallery_c", affection: { nino: -10 }, resentment: { nino: 1 }, noRivalry: true }
        )
      ]
    },

    date_nino_shooting_gallery_a: {
      bg: "shooting_gallery",
      music: "tender",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "За ваш дідусевий виноградник під Гомборськими пагорбами і за ваші ясні очі, люба Ніно. Обіцяю вам: які б чорні зграї ще не налітали у нашому житті, стояти на варті самій вам більше не доведеться.",
            "To your grandfather's vineyard beneath the Gombori hills and to your bright eyes, dear Nino. I promise you: whatever dark flocks may yet swoop across our years, you shall never stand watch alone again."
          )
        },
        {
          text: L(
            "Кришталевий дзвін гранчастих склянок лунає чисто й урочисто, мов старовинна обітниця за родинним столом. Ніно робить ковток солодкого тархуну й тепло торкається пальцями Петрового зап'ястя.",
            "The clear chime of faceted tumblers rings as pure and solemn as an old vow across a family table. Nino takes a sip of sweet tarragon soda and brushes Petro's wrist warmly with her fingertips."
          )
        },
        {
          speaker: "nino",
          text: L(
            "У Кахетії кажуть, що тост, сказаний від чистого серця навіть над водою, має силу доброго вина, генацвале. Бережіть мій значок біля серця — тепер ви офіційно зараховані до почесної сторожі роду Кіпіані!",
            "In Kakheti they say a toast spoken from an honest heart carries the blessing of fine wine even over water, genatsvale. Guard my badge over your breast pocket—you are officially enlisted in the Kipiani vineyard watch!"
          )
        },
        {
          text: L(
            "Вечірнє сонце грає смарагдовими відблисками крізь їхні склянки, малюючи зелені зайчики на її бордовій стрічці. Повертаючись бульваром, Ніно щасливо переплітає свої пальці з Петровими.",
            "Late afternoon sunlight catches emerald gleams through their tumblers, casting bright green sparks across her burgundy ribbon. Strolling down the boulevard afterward, Nino happily laces her fingers through Petro's."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_shooting_gallery_b: {
      bg: "shooting_gallery",
      music: "carpathian_bloom",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "Носитиму цей трофей із більшою гордістю, ніж докторський диплом, пані Ніно! Відсьогодні я почуваюся в цілковитій безпеці у найтемніших провулках Подолу, знаючи, що моя супутниця перестріляє цілу кафедру механіки.",
            "I shall wear this medal more proudly than my doctoral diploma, Miss Nino! From tonight onward I feel utterly secure down the darkest lanes of Podil, knowing my companion outshoots the entire mechanics faculty."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Хай тільки якийсь хуліган спробує косо глянути на ваші шляхетні вуса, батоно Петре — я миттю згадаю вересневі уроки дідуся! А на наступних вихідних я навчу вас тримати мушку по-кахетинськи, без жодних інтегралів.",
            "Let any rowdy dare squint sideways at your noble mustache, batono Petro—I shall recall Grandfather's September lessons in a heartbeat! Next weekend I am teaching you Kakhetian sight alignment without a single integral."
          )
        },
        {
          text: L(
            "Вони допивають прохолодну смарагдову газовану воду під веселі жарти про академічну балістику та грузинських шпаків. Навіть похмурий доглядач тиру шанобливо козиряє Ніно на прощання.",
            "They finish their chilled emerald soda trading cheerful banter over academic ballistics and Georgian starlings. Even the gruff booth keeper tips a respectful two-finger salute to Nino as they depart."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_shooting_gallery_c: {
      bg: "shooting_gallery",
      music: "noir",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "Скажу щиро, пані Ніно, молодій жінці не зовсім личить так демонстративно хизуватися влучністю перед працівниками клубу. Зайва увага в публічних місцях породжує лише незручні запитання про ваше минуле.",
            "Speaking candidly, Miss Nino, displaying such conspicuous marksmanship before club personnel seems rather unbecoming for a young lady. Drawing notice in public venues only invites awkward questions regarding one's background."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Мій дідусь учив мене влучно стріляти й чесно радіти сонцю, Петре, а не ховати очі, ніби я в чомусь винна. Якщо моя радість здається вам небезпечною незручністю — вибачте, що потурбувала ваш спокій.",
            "My grandfather taught me to aim true and rejoice honestly under the sun, Petro, never to lower my eyes as though guilty. If my laughter feels like an awkward liability to you, forgive me for disturbing your peace."
          )
        },
        {
          text: L(
            "Ніно ставить недопиту склянку смарагдового тархуну на мармуровий прилавок, де бульбашки повільно гаснуть у тиші. Целулоїдний значок на Петровому лацкані раптом здається важчим за свинець.",
            "Nino sets her half-finished tumbler of emerald Tarkhun upon the marble counter, its bubbles fading quietly to stillness. The little celluloid badge on Petro's lapel suddenly feels heavier than lead."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_kalyna_sunset: {
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      note: "ukrainian_kalyna",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          text: L(
            "Густе золото весняного заходу розливається над тихим озером, перетворюючи сніжно-білі суцвіття калини вздовж берега на мерехтливі сузір'я. Жодна хвилька не тривожить дзеркальну гладінь, де тоне рожево-бурштинове небо.",
            "Liquid gold from the spring sunset spills across the tranquil lake, turning snowy-white kalyna clusters along the shore into glowing constellations. Not a ripple disturbs the mirror-still surface reflecting the rose-amber sky."
          )
        },
        {
          text: L(
            "На сухому схилі під розлогим кущем Петро розстеляє вишитий червоно-чорний лляний рушник і розливає з термоса запашний трав'яний чай із липою та чебрецем. Поруч на серветці лежать пухкі скибки домашнього гречаного медівника.",
            "Upon the dry bank beneath anarching bough, Petro spreads an embroidered red-and-black linen rushnyk and pours steaming linden-and-thyme herb tea. Beside the cups rest fragrant slices of buckwheat-honey cake."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Яке диво ви сьогодні влаштували, батоно Петре: і вишитий рушник, і медівник, що пахне серпневою пасікою! Мої долоні цілий тиждень мерзли біля витяжної шафи, а тут сама земля дихає спокоєм.",
            "What a small miracle you arranged today, batono Petro: an embroidered rushnyk and honey cake fragrant as an August apiary! My hands froze beside the fume hood all week, yet here the earth itself breathes peace."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Пийте поки гарячий, пані Ніно: чебрець я добирав із тією ж прискіпливістю, з якою ви перевіряєте молярність реактивів. А під калиною біля води в Україні здавна годиться ділитися лише найщирішим хлібом і словом.",
            "Drink while it steams, Miss Nino: I selected the wild thyme as scrupulously as you verify reagent molarity. Beneath a lakeside kalyna in Ukraine, custom bids one share only the truest bread and honest words."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Я часто чула про червону калину у ваших піснях, Петре, але вперше бачу її такою нареченою — уся в білому мереживі над золотою водою. Про що шепочуть їй українці у таку вечірню годину?",
            "I have often heard of red kalyna in your Ukrainian songs, Petro, yet never before seen her dressed like a bride in white lace above golden water. What do Ukrainians whisper to her at such a quiet hour?"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Шепочуть про вірність, яка переживає розлуки й морози, щоб щовесни знову зацвісти білим цвітом над рідним берегом. Для нас калина — мов жива душа дому, яку неможливо викорчувати з серця.",
            "They whisper of fidelity strong enough to outlast separation and winter frost, blooming white each spring above home waters. To us the kalyna is the living soul of home that nothing can uproot from the heart."
          )
        },
        {
          text: L(
            "Ніно тихо відставляє кухоль, підводиться з рушника й підходить до самої кромки води під низько схиленим гіллям. Її тонкі пальці обережно торкаються пухнастого білого суцвіття, підсвіченого останнім променем сонця.",
            "Quietly setting down her cup, Nino rises from the rushnyk and steps to the water's edge beneath the low-hanging boughs. Her slender fingers gently cradle a snowy-white blossom cluster lit by the sun's last ray."
          )
        },
        {
          music: "tender",
          speaker: "nino",
          text: L(
            "Знаєте, на що схожий цей білий цвіт, Петре... На дикий мигдаль, який щовесни зацвітає духмяним снігом на схилах над Алазанською долиною. Коли вітер віяв із гір, пелюстки долітали аж до нашої веранди в Телаві.",
            "Do you know what these white blossoms remind me of, Petro... Wild almond trees blooming like fragrant snow across the foothills above the Alazani Valley each spring. Whenever mountain breezes blew, petals drifted right onto our veranda in Telavi."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Мама завжди казала: якщо двоє людей стануть на заході сонця під білим квітом і не скажуть одне одному жодного фальшивого слова, сам сад благословить їхній спільний поріг. Я думала, що вже ніколи не побачу такого вечора.",
            "Mother always said that if two people stand beneath white blossoms at sundown without speaking a single false word, the orchard itself blesses their shared threshold. I thought I would never behold such an evening again."
          )
        },
        {
          text: L(
            "Петро підходить і стає поруч із нею під білим калиновим шатром, де вечірній легіт ледь ворушить бордову стрічку в її темних кучерях. У золотому відблиску озера її карі очі здаються бездонними й напрочуд світлими.",
            "Petro steps close beside her beneath the white kalyna canopy, where the dusk breeze stirs the burgundy ribbon in her dark curls. Reflected lake gold makes her warm brown eyes look boundless and luminous."
          )
        },
        {
          cg: "cg_kalyna_sunset_date",
          text: L(
            "Не зводячи з нього погляду, Ніно робить півкроку вперед і довірливо притуляється теплою щокою просто до Петрових грудей, туди, де під твідовим лацканом рівно б'ється його серце. Над їхніми головами нечутно кружляє біла пелюстка калини.",
            "Never looking away, Nino takes half a step forward and rests her warm cheek trustingly against Petro's chest, right over the steady beat of his heart beneath his tweed lapel. Above their heads a single white kalyna petal drifts downward."
          )
        },
        {
          cg: "cg_kalyna_sunset_date",
          speaker: "nino",
          text: L(
            "Між білим мигдалем Алазані та вашою київською калиною моє серце нарешті перестало рахувати версти до втраченого дому, Петре. Тут, біля вашого серця, мені так тихо й тепло, ніби ми вже на нашому порозі.",
            "Between the white almond blossoms of Alazani and your Kyiv kalyna, my heart has finally stopped counting the miles back to what was lost, Petro. Here against your heart everything feels so warm and quiet, as if we already stand upon our threshold."
          )
        }
      ],
      choicePrompt: () => L(
        "Ніно тихо слухає стукіт Петрового серця під білим калиновим цвітом над вечірнім озером. Як відповість Петро?",
        "Nino listens quietly to Petro's heartbeat beneath the white kalyna blossoms over the sunset lake. How does Petro respond?"
      ),
      choices: () => [
        C(
          "Лагідно обійняти її за плечі під білим гіллям і прошепотіти, що там, де її щока торкається твого серця, вже починається ваш спільний дім.",
          "Fold your arms tenderly around her shoulders beneath the white boughs and whisper that wherever her cheek rests against your heart is already home.",
          { next: "date_nino_kalyna_sunset_a", affection: { nino: 13 }, noRivalry: true }
        ),
        C(
          "Тепло пригорнути її й пообіцяти як науковець, що настане весна, коли ви порівняєте цвіт київської калини та алазанського мигдалю на власні очі.",
          "Hold her warmly and vow as an empirical scientist that one spring soon you two will compare Kyiv kalyna and Alazani almond blossoms side by side.",
          { next: "date_nino_kalyna_sunset_b", affection: { nino: 10 }, noRivalry: true }
        ),
        C(
          "Ніяково відсторонитися й прокашлятися, зауваживши, що сира трава біля озера на заході сонця несе радше ревматизм і комарів, ніж благословення.",
          "Step back awkwardly and clear your throat, remarking that damp lakeside grass at dusk brings rheumatism and mosquitoes rather than orchard blessings.",
          { next: "date_nino_kalyna_sunset_c", affection: { nino: -10 }, resentment: { nino: 1 }, noRivalry: true }
        )
      ]
    },

    date_nino_kalyna_sunset_a: {
      bg: "kalyna_lake_sunset",
      music: "tender",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "Жодного фальшивого слова під цим білим квітом, рідна моя Ніно: там, де ви схиляєте голову мені на груди, вже стоїть наш спільний поріг. І я берегтиму наш сад так, щоб жоден осінній вітер не зламав у ньому ні гілочки.",
            "Not one false word beneath these white blossoms, my dearest Nino: wherever you rest your cheek upon my chest, our shared threshold already stands. And I shall guard our garden so fiercely no autumn gale ever snaps a single bough."
          )
        },
        {
          text: L(
            "Петро лагідно огортає її плечі руками й торкається губами темної хвилі її волосся біля бордової стрічки. Ніно заплющує очі, глибше загортаючись у його обійми, поки золотий край сонця повільно тане за темним очеретом.",
            "Petro folds his arms gently around her shoulders and presses his lips to the dark wave of her hair beside her burgundy headband. Nino closes her eyes, nestling deeper into his embrace as the golden rim of the sun melts beyond the reeds."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Мама зараз усміхнулася б нам обом, генацвале... вона завжди знала, що добре серце впізнає рідне навіть за тисячу верст. Ходімо допивати ваш липовий чай на рушнику, поки перша вечірня зірка не впала у воду.",
            "Mother would smile upon us both right now, genatsvale... she always knew a gentle heart recognizes its own across a thousand miles. Come finish our linden tea upon the rushnyk before the first evening star drops into the lake."
          )
        },
        {
          text: L(
            "Вони ще довго сидять пліч-о-пліч на вишитому полотні, ділячи останній шматочок гречаного медівника у сутінковій тиші. Білі суцвіття калини світяться над ними у синьому присмерку, наче тихе благословення двох земель.",
            "Long into twilight they sit shoulder to shoulder upon the embroidered linen, sharing the last crumb of honey cake in peaceful hush. Snowy kalyna clusters glow above them through the dusk like a quiet blessing from two homelands."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_kalyna_sunset_b: {
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "Як фізик і людина слова, заявляю офіційно: ми мусимо провести порівняльну ботанічну експедицію! Настане мирна весна, Ніно, коли я стоятиму з вами під білим мигдалем над Алазанню, а ви частуватимете мене чаєм на рідній веранді.",
            "As a physicist and a gentleman of my word, I state officially: a comparative botanical expedition is mandatory! A peaceful spring shall come, Nino, when I stand beside you under Alazani almond snow and sip tea on your veranda."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ловлю вас на слові перед свідком-калиною, батоно Петре, і обов'язково візьму з собою саджанець із цього берега! Посадимо українську калину біля грузинської лози — от сусіди в Телаві здивуються такому союзу!",
            "I hold you to that vow before this kalyna witness, batono Petro, and I shall carry a cutting from this very shore! We will plant Ukrainian kalyna beside Georgian grapevine—how the neighbors in Telavi will marvel at that alliance!"
          )
        },
        {
          text: L(
            "Ніно підіймає голову з його грудей, сяючи теплою, мрійливою усмішкою, і вони разом повертаються до термоса на вишитому рушнику. Над озером тихо сходить перша зоря, відбиваючись у їхніх кухлях із чебрецевим чаєм.",
            "Lifting her cheek from his chest with a radiant, dreaming smile, Nino walks back with him to the thermos on the embroidered rushnyk. Above the lake the first evening star rises quietly, reflected inside their cups of thyme tea."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_kalyna_sunset_c: {
      bg: "kalyna_lake_sunset",
      music: "noir",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "nino" } },
          speaker: "bolbochan",
          text: L(
            "Гм... усе це дуже поетично, пані Ніно, однак вечірня роса біля озера — прямий шлях до ревматизму та малярійних комарів. Нам варто мерщій згорнути рушник, перш ніж туман остаточно зіпсує недільний вечір.",
            "Ahem... all very poetic, Miss Nino, yet evening lakeside dampness remains a direct vector for rheumatism and marsh mosquitoes. We really ought to pack the rushnyk briskly before river fog ruins Sunday night."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ви так боїтеся вечірньої роси, Петре, чи просто злякалися щирого слова, коли між нами не було лабораторного столу? Не хвилюйтеся за своє здоров'я — збираймося, я справді даремно затримала вас на березі.",
            "Is it truly evening dew you dread, Petro, or simply an honest heart unspoken from behind a laboratory bench? Spare your health any worry—let us pack at once, I kept you by the water needlessly."
          )
        },
        {
          text: L(
            "Ніно швидко відступає від Петрових грудей, струшуючи з рукава білу пелюстку калини, що здається тепер холодною, мов сніжинка. Сонце ховається за обрій, і золоте озеро миттєво тьмяніє у вечірній прохолоді.",
            "Nino steps quickly back from Petro's chest, brushing the white kalyna petal from her sleeve as though it had turned to frost. The sun drops below the horizon, and the golden lake dulls at once into evening chill."
          )
        }
      ],
      next: "week_end_step"
    }
  });
})();
