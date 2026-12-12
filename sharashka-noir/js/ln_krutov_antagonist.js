(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);
  window.STORY_SCENES = window.STORY_SCENES || {};
  Object.assign(window.STORY_SCENES, {
    krutov_clash_1: {
      chapter: () => L("Тиждень 2 — Візит московського ревізора", "Week 2 — The Moscow Auditor's Visit"),
      bg: "lab",
      music: "tango",
      onEnter: (st) => { st.flags.krutovClash1Done = true; },
      lines: (st) => [
        { stage: { left: { char: "bolbochan" }, center: { char: "sofiya" }, right: { char: "krutov" } }, text: L("Жовтневий протяг гуляє під склепінням монастирської нави, коли Аркадій Крутов заходить у розстебнутому каракулевому пальті. Його зализане чорне волосся блищить бріоліном, а окуляри холодно відбивають лампи над «Бімбою-1».", "An October draft prowls beneath the monastery vault as Arkady Krutov sweeps in wearing an unbuttoned astrakhan coat. His slicked-back black hair gleams with pomade, spectacles flashing coldly under Bimba-1's lamps.") },
        { speaker: "krutov", text: L("«То ось як виглядає провінційна київська механіка на логарифмічних лінійках, — цідить він, змітаючи крейдяний пил рукавичкою. — Москва чекає державної фізики, а тут кустарна майстерня».", "'So this is what provincial Kyiv slide-rule mechanics looks like,' he drawls, flicking chalk dust with his glove. 'Moscow expects state physics, and I find an artisan repair shop.'") },
        { speaker: "ostap", stage: { left: { char: "ostap" }, center: { char: "gena" }, right: { char: "krutov" } }, text: L("Остап кам'яніє біля графітової кладки, аж крейда хрускає між пальцями. Гена мовчки стискає латунний штангенциркуль, не зводячи з московського гостя важкого погляду.", "Ostap stiffens beside the graphite stack until the chalk snaps between his fingers. Gena silently grips his brass vernier caliper, fixing the Moscow visitor with a heavy stare.") },
        { speaker: "krutov", text: L("Крутов зневажливо стукає срібним олівцем по ваших кривих сповільнення нейтронів. «Грубі наближення й кустарні ряди — невже в Києві досі рахують на пальцях?»", "Krutov taps your neutron-moderation curves disdainfully with a silver pencil. 'Crude approximations and homespun series—do they still count on their fingers in Kyiv?'") },
        { speaker: "sofiya", stage: { left: { char: "bolbochan" }, center: { char: "sofiya" }, right: { char: "krutov" } }, text: L("«Це розклад за ортогональними поліномами академіка Михайла Кравчука, — крижаним тоном відповідає Софія. — Збіжність перевірена до четвертого знака після коми».", "'That expansion uses Academician Mykhailo Kravchuk's orthogonal polynomials,' Sofiya replies in an icy voice. 'Convergence is verified to the fourth decimal place.'") },
        { speaker: "krutov", music: "crisis", text: L("Крутов отруйно посміхається: «Кравчук? Націоналістичний мрійник, який гниє там, де йому й належить, — разом із пихатими харківськими космополітами з УФТІ!»", "Krutov smiles venomously: 'Kravchuk? A nationalist dreamer rotting exactly where he belongs—right alongside Kharkiv's arrogant UFTI cosmopolitans!'") },
        { speaker: "gena", stage: { left: { char: "bolbochan" }, center: { char: "gena" }, right: { char: "krutov" } }, text: L("У Гени біліють кісточки пальців: половина розгромленого в тридцять восьмому УФТІ була його вчителями, на чиїх кістках Крутов і видерся в академіки.", "Gena's knuckles turn chalk-white: half of UFTI's crushed 1938 school were his teachers, the very men whose denunciations hoisted Krutov into an Academician's chair.") },
        { speaker: "bolbochan", text: L("Ви стаєте на півкроку попереду Гени, тримаючи голос рівним мов скальпель: «Поліноми Кравчука збігаються вдвічі швидше за таблиці вашого сектору, Аркадію Борисовичу».", "You step half a pace ahead of Gena, keeping your voice steady as a scalpel: 'Kravchuk's polynomials converge twice as fast as your sector's tables, Arkady Borisovich.'") },
        { speaker: "krutov", text: L("Крутов поправляє окуляри й демонстративно витягає з нагрудної кишені червоний блокнот інформатора Особливого відділу. Його усмішка стає тонкою й хижою.", "Krutov adjusts his glasses and deliberately draws a crimson Special Section informant pad halfway from his breast pocket. His smile turns razor-thin and predatory.") },
        { speaker: "krutov", text: L("«Сьогодні ввечері передревізійний звіт ляже на стіл генералу Зубову та Москві, — карбує він. — На титульному аркуші кривих „Бімби-1“ моє прізвище стоятиме першим, над вашим».", "'Tonight the pre-audit report lands before General Zubov and Moscow,' he clips out. 'On the title sheet of Bimba-1's moderation curves, my surname will be typed first, above yours.'") },
        { speaker: "ostap", stage: { left: { char: "ostap" }, center: { char: "sofiya" }, right: { char: "krutov" } }, text: L("«Ви ж до сповільнювача навіть не торкалися!» — не витримує Остап, і Крутов миттєво буравить хлопця поглядом поверх скелець.", "'You haven't touched a single moderator block!' Ostap bursts out, and Krutov instantly spears the boy with a glare over his lenses.") },
        { speaker: "krutov", stage: { left: { char: "bolbochan" }, center: { char: "sofiya" }, right: { char: "krutov" } }, text: L("Від нього тхне дорогим одеколоном і вогким сукном: «Ну ж бо, громадянине Болбочан — ми працюємо по-радянськи чи мені перевірити ідейне коріння вашої лабораторії?»", "Reeking of expensive cologne and damp wool, he leans across the slate: 'Well, Citizen Bolbochan—do we cooperate like Soviet scientists, or do I audit your lab's ideological roots?'") },
        { text: L("Під гудінням ламп у наві западає мертва тиша. Софія, Остап і Гена дивляться на вас — чи схилите ви шию перед плагіатором-донощиком, чи дасте бій.", "Dead silence falls across the nave beneath the humming lamps. Sofiya, Ostap, and Gena watch you—waiting to see whether you bend your neck to the plagiarist or strike back.") }
      ],
      choicePrompt: () => L("Крутов топче пам'ять Кравчука й вимагає першого авторства на ваших розрахунках. Ваша відповідь?", "Krutov tramples Kravchuk's memory and demands first authorship on your calculations. Your move?"),
      choices: (st) => [
        {
          label: L("Публічно розгромити його математику біля дошки й захистити честь Кравчука (++Гідність, +Підозра)", "Demolish his math live at the blackboard and defend Kravchuk's honor aloud (++Dignity, +Suspicion)"),
          effects: { suspicion: 14, dignity: 14, moral: 12, affection: { sofiya: 7, gena: 7, marta: 5 }, noRivalry: true },
          next: "krutov_clash_1_a"
        },
        {
          label: L("Загорнути рівняння в моторошну релятивістську тензорну тотожність (Технічне дзюдо)", "Wrap the equation in an intimidating relativistic tensor identity (Technical judo)"),
          effects: { suspicion: 4, dignity: 6, bimba: 4, affection: { lev: 4, valeria: 4 }, noRivalry: true },
          next: "krutov_clash_1_b"
        },
        {
          label: L("Схилити голову, повторити московські формули й віддати титульний аркуш (-Підозра, --Гідність)", "Bow stiffly, recite prescribed Moscow praise, and hand him the draft header (-Suspicion, --Dignity)"),
          effects: { suspicion: -7, dignity: -11, moral: -12, affection: { sofiya: -4, gena: -4 }, noRivalry: true },
          next: "krutov_clash_1_c"
        }
      ]
    },
    krutov_clash_1_a: {
      chapter: () => L("Тиждень 2 — Крейда проти плагіатора", "Week 2 — Chalk Against the Plagiarist"),
      bg: "lab",
      music: "crisis",
      lines: (st) => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, center: { char: "sofiya" }, right: { char: "krutov" } }, text: L("Ви вкладаєте свіжий шматок крейди просто в його рукавичку: «Перший автор без труда продиференціює третій рядок власної роботи перед колективом. Прошу до дошки, академіку».", "You press fresh chalk straight into his gloved palm: 'Surely a first author can differentiate line three of his own paper before the staff. The board is yours, Academician.'") },
        { text: L("Крутов ціпеніє перед ядром Кравчука, плутає елементарний граничний член і впускає крейду на камінь, поки Гена ледве стримує люту, торжествуючу усмішку.", "Krutov freezes before Kravchuk's kernel, stammers over an elementary boundary term, and drops the chalk onto the flagstones while Gena barely hides a fierce grin.") },
        { speaker: "bolbochan", text: L("Піднявши крейду, ви карбуєте на всю наву: «Михайло Кравчук забув більше математики, ніж кар'єристи-плагіатори здатні вкрасти за все життя. Прізвища залишаться чесними».", "Retrieving the chalk, you speak clearly across the nave: 'Mykhailo Kravchuk forgot more mathematics than careerist plagiarists could steal in a lifetime. The authorship stays honest.'") },
        { speaker: "krutov", text: L("Багряний від люті, Крутов шалено черкає червоним олівцем у блокноті Особливого відділу й вилітає за двері, а Софія дарує вам світлий, гордий кивок.", "Flushing dark purple, Krutov scribbles furiously with a red pencil in his Special Section pad and storms out, while Sofiya gives you a luminous, proud nod.") }
      ],
      next: (st) => { st.week = 3; return "week_weekday_hub"; }
    },
    krutov_clash_1_b: {
      chapter: () => L("Тиждень 2 — Тензорна пастка", "Week 2 — The Tensor Trap"),
      bg: "lab",
      music: "tango",
      lines: (st) => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, center: { char: "lev" }, right: { char: "krutov" } }, text: L("З крижаною ввічливістю ви киваєте: «Звісно, Аркадію Борисовичу — якщо завтра ви особисто захистите коваріантне тензорне зведення Больцмана—Лоренца перед артилерійськими референтами Берії».", "With icy courtesy you incline your head: 'Gladly, Arkady Borisovich—provided tomorrow you personally defend the covariant Boltzmann-Lorentz tensor coupling before Beria's artillery referees.'") },
        { text: L("Ви швидко вкриваєте півдошки моторошними чотириіндексними символами; біля колони професор Бергер і капітан Орлова бачать, як самовдоволення Крутова змінюється панікою.", "You rapidly fill half the slate with intimidating four-index notation; beside the pillar, Prof. Berger and Captain Orlova watch Krutov's smugness curdle into panic.") },
        { speaker: "krutov", stage: { left: { char: "bolbochan" }, center: { char: "valeria" }, right: { char: "krutov" } }, text: L("Відкашлявшись, Крутов сухо відступає: «Сирі цехові чернетки не варті підпису дійсного члена Академії до завершення стендових випробувань!»", "Clearing his throat, Krutov backs away stiffly: 'Raw workshop drafts remain beneath a full Academician's signature until bench trials conclude!'") },
        { text: L("Він квапливо ретирується в коридор, підозрюючи пастку, якої ледве уникнув, але ваші розрахунки й гідність лабораторії залишаються недоторканими.", "He retreats briskly down the corridor, suspicious of the trap he narrowly dodged, leaving your authorship and the laboratory's pride intact.") }
      ],
      next: (st) => { st.week = 3; return "week_weekday_hub"; }
    },
    krutov_clash_1_c: {
      chapter: () => L("Тиждень 2 — Чужий підпис", "Week 2 — A Stolen Signature"),
      bg: "lab",
      music: "noir",
      lines: (st) => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, center: { char: "sofiya" }, right: { char: "krutov" } }, text: L("Зціпивши зуби, ви сухо схиляєте голову й вимовляєте казенну формулу подяки старшому московському керівництву за виправлення периферійних хиб.", "Clenching your jaw, you bow stiffly and recite the prescribed formula thanking senior Moscow leadership for correcting peripheral shortcomings.") },
        { speaker: "krutov", text: L("Крутов самовдоволено кривить губи, жирно перекреслює ваше ім'я мокрим пером і виводить власне великими літерами поверх чистих таблиць Софії.", "Krutov smirks smugly, crosses out your name with a wet fountain pen, and inscribes his own in bold capitals across Sofiya's clean tables.") },
        { text: L("Софія різко відвертається до столу, не підводячи на вас очей, а Гена мовчки йде в глиб цеху, витираючи крейду з кулаків.", "Sofiya turns sharply back to her desk without looking at you, while Gena walks silently into the nave wiping chalk dust from his knuckles.") },
        { text: L("Писар Особливого відділу ставить охайну галочку благонадійності навпроти вашого прізвища — куплену ціною пекучого сорому під ребрами.", "The Special Section clerk marks a neat tick of compliance beside your surname—bought at the price of a burning ache beneath your ribs.") }
      ],
      next: (st) => { st.week = 3; return "week_weekday_hub"; }
    },
    krutov_clash_2: {
      chapter: () => L("Тиждень 6 — Хліб і мова в їдальні № 1", "Week 6 — Bread and Tongue in Canteen No. 1"),
      bg: "cafeteria",
      music: "noir",
      onEnter: (st) => { st.flags.krutovClash2Done = true; },
      lines: (st) => [
        { stage: { left: { char: "bolbochan" }, center: { char: "taras" }, right: { char: "krutov" } }, text: L("Через кілька днів після листопадового зведення про визволення Києва їдальня комбінату № 1 пахне прілою перловкою й мокрими солдатськими шинелями.", "Days after the November bulletin announcing Kyiv's liberation, Combine Stolovaya No. 1 smells of boiled pearl barley and damp soldiers' greatcoats.") },
        { speaker: "taras", text: L("За кутовим столом старшина Тарас Чумак мовчки поминає з бійцями чорносвитників — неозброєних українських хлопців, яких поклали тисячами у крижану воду Дніпра.", "At the corner bench, Starshina Taras Chumak sits quietly with veterans mourning the Chornosvytnyky—unarmed Ukrainian recruits drowned by the thousands crossing the icy Dnipro.") },
        { text: L("За офіцерським столом Аркадій Крутов намащує маслом білий пшеничний хліб спецпайка, поблискуючи окулярами в бік тихої української розмови.", "At the officers' table, Arkady Krutov butters special-ration white wheat bread, his spectacles glinting toward the quiet Ukrainian conversation.") },
        { speaker: "krutov", text: L("Досить голосно, щоб чули всі лави, Крутов пирхає писареві: «Переправа через Дніпро лише прочистила тиловий баласт, який два роки відсиджувався під окупацією».", "Loud enough for every bench to hear, Krutov chuckles to a clerk: 'The Dnipro crossing merely cleared out rear-guard ballast who sat snug for two years under occupation.'") },
        { speaker: "klava", stage: { left: { char: "klava" }, center: { char: "nino" }, right: { char: "krutov" } }, text: L("Біля роздачі Клава завмирає з чавунним черпаком у повітрі, а темні очі Ніно біля чайного бака звужуються до розпечених вуглинок.", "At the serving window Klava freezes with her iron ladle mid-air, while Nino's dark eyes narrow to glowing embers beside the tea urn.") },
        { speaker: "taras", stage: { left: { char: "bolbochan" }, center: { char: "taras" }, right: { char: "krutov" } }, text: L("Пошрамована долоня Чумака стискає бляшаний кухоль так, що метал жалібно рипить, але одне слово пораненого старшини означає штрафну роту на світанку.", "Chumak's scarred hand squeezes his tin mug until the metal groans, though a single outburst from a wounded NCO means a penal company at dawn.") },
        { speaker: "krutov", text: L("Підбадьорений мовчанням зали, Крутов махає скибкою білого хліба в бік столу фізиків, де Софія звіряє українські позначення в чернетці.", "Emboldened by the hall's silence, Krutov waves a slice of white bread toward the physicists' bench where Sofiya checks Ukrainian notes in her margin.") },
        { speaker: "krutov", music: "cossack", text: L("«Киньте цю колгоспну говірку на моєму комбінаті! — глузливо кидає Крутов. — Українська годиться для волів і бурякових відомостей, вона не здатна висловити ядерну фізику!»", "'Drop that collective-farm dialect in my combine!' Krutov scoffs across the room. 'Ukrainian fits ox-drivers and beet tallies—it is utterly incapable of expressing nuclear physics!'") },
        { speaker: "sofiya", stage: { left: { char: "bolbochan" }, center: { char: "sofiya" }, right: { char: "krutov" } }, text: L("Софія блідне від холодної люті, стискаючи батькову київську авторучку, і п'ятдесят пар очей у їдальні повертаються до вашого столу.", "Sofiya pales with cold fury, fingers tightening over her father's Kyiv fountain pen as fifty pairs of eyes turn toward your table.") },
        { speaker: "rajesh", stage: { left: { char: "rajesh" }, center: { char: "darya" }, right: { char: "krutov" } }, text: L("Поруч Раджеш із тихою огидою відсуває склянку чаю — він надто добре впізнає пихату імперську інтонацію британських комісарів у Калькутті.", "Beside you Rajesh sets down his tea glass in quiet disgust—recognizing the exact imperial cadence he heard from British commissioners in Calcutta.") },
        { speaker: "krutov", stage: { left: { char: "bolbochan" }, center: { char: "sofiya" }, right: { char: "krutov" } }, text: L("Крутов дзеленчить ножем об склянку, дивлячись просто на вас: «Скажіть їм, Болбочан — серйозна наука говорить виключно мовою центру, чи не так?»", "Krutov clinks his butter knife against his glass, smiling straight at you: 'Tell them, Bolbochan—serious science speaks exclusively the language of the center, doesn't it?'") },
        { text: L("За пристінним столиком черговий писар Особливого відділу вже відкручує чорнильницю, готовий занотувати кожен склад у мертвій тиші зали.", "At the wall desk, a Special Section duty clerk uncaps his inkwell, poised to record every syllable spoken in the dead-silent canteen.") },
        { text: L("Бійці Чумака, Клава біля вікна роздачі й ваші фізики затамовують подих на межі між приниженням і грозою.", "Chumak's soldiers, Klava at the serving hatch, and your own physicists hold their breath on the knife-edge between humiliation and thunder.") }
      ],
      choicePrompt: () => L("Крутов глузує з полеглих на Дніпрі й називає українську мову колгоспною говіркою. Що зробите?", "Krutov mocks the fallen on the Dnipro and calls Ukrainian a collective-farm dialect. What do you do?"),
      choices: (st) => [
        {
          label: L("Підвестися й поставити Крутова на місце дзвінкою літературною українською (++Гідність, +Батальйон, +Підозра)", "Rise and put Krutov in his place in ringing literary Ukrainian (++Dignity, +Battalion, +Suspicion)"),
          effects: { suspicion: 16, dignity: 16, moral: 14, battalion: 12, affection: { sofiya: 8, klava: 7, nino: 6 }, noRivalry: true },
          next: "krutov_clash_2_a"
        },
        {
          label: L("Мовчки покласти ложку й вивести весь фізичний відділ із зали в холодній солідарності", "Quietly lay down your spoon and lead the entire physics staff out in cold solidarity"),
          effects: { suspicion: 7, dignity: 9, moral: 7, affection: { rajesh: 5, darya: 5 }, noRivalry: true },
          next: "krutov_clash_2_b"
        },
        {
          label: L("Опустити очі в перловку й повторити казенний газетний тост (-Підозра, --Гідність)", "Keep eyes on your barley soup and repeat the official newspaper toast (-Suspicion, --Dignity)"),
          effects: { suspicion: -8, dignity: -12, moral: -12, battalion: -6, noRivalry: true },
          next: "krutov_clash_2_c"
        }
      ]
    },
    krutov_clash_2_a: {
      chapter: () => L("Тиждень 6 — Слово і бляшаний кухоль", "Week 6 — The Word and the Tin Mug"),
      bg: "cafeteria",
      music: "cossack",
      lines: (st) => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, center: { char: "sofiya" }, right: { char: "krutov" } }, text: L("Ви підводитеся в дзвінкій тиші й бездоганною літературною українською формулюєте переріз поглинання повільних нейтронів — нагадавши, що Київ читав філософію за століття до його наркомату.", "You rise in the ringing silence and formulate slow-neutron capture cross-sections in crystal literary Ukrainian—reminding him Kyiv taught philosophy centuries before his ministry existed.") },
        { speaker: "bolbochan", text: L("Дивлячись просто на його білий хліб, ви додаєте, що хлопці в чорних свитах на Дніпрі власною кров'ю купують повітря, яке тилові кар'єристи витрачають на зневагу.", "Looking straight at his white bread, you add that men dying in black coats on the Dnipro pay in blood for the very air rear-echelon careerists waste on sneers.") },
        { speaker: "taras", stage: { left: { char: "bolbochan" }, center: { char: "taras" }, right: { char: "klava" } }, text: L("Старшина Чумак встає, підходить до вашої лави й лунко цокається пом'ятим кухлем об ваш, а Клава мовчки кладе на вашу тацю гарячий окраєць.", "Starshina Chumak stands, strides to your bench, and clinks his dented tin mug resoundingly against yours, while Klava slides hot bread onto your tray.") },
        { speaker: "krutov", stage: { left: { char: "bolbochan" }, right: { char: "krutov" } }, text: L("Оточений крижаними поглядами всієї їдальні, Крутов сичить до писаря Особливого відділу й люто креслить дві червоні риски навпроти вашого прізвища.", "Surrounded by icy stares across the canteen, Krutov hisses to the Special Section clerk and slashes two furious red lines beside your surname.") }
      ],
      next: (st) => { st.week = 7; return "week_weekday_hub"; }
    },
    krutov_clash_2_b: {
      chapter: () => L("Тиждень 6 — Порожні лави", "Week 6 — Empty Benches"),
      bg: "cafeteria",
      music: "noir",
      lines: (st) => [
        { stage: { left: { char: "bolbochan" }, center: { char: "rajesh" }, right: { char: "darya" } }, text: L("Не подарувавши Крутову жодного складу для протоколу, ви охайно кладете ложку біля миски, застібаєте піджак і мовчки підводитеся.", "Granting Krutov not a single syllable for the clerk's blotter, you lay your spoon neatly beside your bowl, button your jacket, and rise.") },
        { speaker: "rajesh", text: L("Лава за лавою — Софія, Раджеш, Дар'я, Гена й Остап — увесь фізичний корпус підводиться єдиним рухом, глухо відсуваючи ослони по каменю.", "Bench by bench—Sofiya, Rajesh, Darya, Gena, and Ostap—the entire physics staff rises in unbroken solidarity, scraping benches back across the stone.") },
        { speaker: "krutov", stage: { left: { char: "bolbochan" }, right: { char: "krutov" } }, text: L("«Сісти! Я не закривав обіду!» — зривається на вереск Крутов, але тридцять науковців спокійно виходять у коридор повз ошелешеного писаря.", "'Sit down! I did not dismiss this table!' Krutov's voice cracks shrill, yet thirty scientists walk calmly out past the bewildered clerk.") },
        { text: L("Крізь шибку дверей видно, як він залишається сам перед порожніми столами й недоїденим білим хлібом — принижений без жодного формального приводу.", "Through the door glass you leave him talking to empty benches and half-eaten white bread—humiliated without handing the Special Section a single actionable word.") }
      ],
      next: (st) => { st.week = 7; return "week_weekday_hub"; }
    },
    krutov_clash_2_c: {
      chapter: () => L("Тиждень 6 — Смак попелу", "Week 6 — The Taste of Ashes"),
      bg: "cafeteria",
      music: "noir",
      lines: (st) => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, center: { char: "sofiya" }, right: { char: "krutov" } }, text: L("Не підводячи очей від сірої перловки, ви глухо повторюєте ранкову газетну фразу про провідну роль центру та єдину технічну термінологію.", "Keeping your eyes fixed on your grey barley soup, you mutter the morning newspaper toast praising central leadership and unified technical terminology.") },
        { speaker: "krutov", text: L("Крутов переможно відкидається на спинку стільця, намащуючи ще одну скибку: «Київська інтелігенція швидко згадує манери, коли їй нагадати про анкету».", "Krutov leans back triumphantly, buttering another thick slice: 'Kyiv intellectuals always remember their manners once reminded of their personnel files.'") },
        { speaker: "taras", stage: { left: { char: "taras" }, center: { char: "sofiya" }, right: { char: "krutov" } }, text: L("У кутку Чумак мовчки повертається спиною, не допивши чаю, а Софія з тихим, болючим клацанням закриває записник.", "In the corner Chumak turns his back without finishing his tea, while Sofiya closes her notebook with a quiet, painful snap.") },
        { text: L("Писар виводить у журналі охайну позначку лояльності, а холодна перловка стає в горлі гіркою, наче мокрий попіл.", "The clerk blots a clean compliance mark in his ledger, while the cold barley tastes like wet ashes in your throat.") }
      ],
      next: (st) => { st.week = 7; return "week_weekday_hub"; }
    },
    krutov_clash_3: {
      chapter: () => L("Тиждень 10 — Грудневий обшук у бараці", "Week 10 — December Raid in the Barracks"),
      bg: "barracks",
      music: "crisis",
      onEnter: (st) => { st.flags.krutovClash3Done = true; },
      lines: (st) => [
        { shake: true, stage: { left: { char: "bolbochan" }, center: { char: "gena" }, right: { char: "krutov" } }, text: L("Грудневий іній білить цвяхи монастирського гуртожитку, коли двері барака гуркочуть навстіж. На порозі постає Аркадій Крутов із двома інтендантськими писарями.", "December frost coats the monastery dormitory nails white when the barracks door bangs wide open. Arkady Krutov stands on the threshold flanked by two quartermaster clerks.") },
        { speaker: "krutov", text: L("Вказуючи лайковою рукавичкою на пічку, Крутов наказує писарям забрати два останні мішки барачного вугілля до його опалюваного люкса в флігелі.", "Pointing a kidskin glove toward the stove, Krutov orders the clerks to haul two of the barracks' last coal sacks up to his heated VIP suite.") },
        { speaker: "gena", text: L("«Без цих двох мішків труби в спальні промерзнуть до світанку!» — протестує Гена біля ледь теплої чавунної буржуйки.", "'Without those two sacks the dormitory pipes will freeze solid before dawn!' Gena protests beside the lukewarm iron stove.") },
        { speaker: "krutov", text: L("Крутов кривиться: «Державне паливо призначене для керівної думки, а не для лаборантів, які ховають під нарами незареєстрований космополітичний мотлох!»", "Krutov sneers: 'State fuel belongs to senior brainwork, not technicians hoarding unregistered cosmopolitan clutter beneath their bunks!'") },
        { stage: { left: { char: "rajesh" }, center: { char: "nino" }, right: { char: "krutov" } }, text: L("Крокуючи вузьким проходом, Крутов змітає з полиці перев'язану пачку калькуттських листів Раджеша — авіаконверти розлітаються по крижаних дошках.", "Striding down the narrow aisle, Krutov sweeps Rajesh's tied bundle of Calcutta letters off a shelf, scattering airmail envelopes across the icy floorboards.") },
        { speaker: "rajesh", text: L("Раджеш опускається на одне коліно, збираючи материні рядки бенгальською, а Крутов гидливо підштовхує крайній конверт носком блискучої калоші.", "Rajesh drops to one knee gathering his mother's Bengali script, jaw rigid as Krutov nudges the nearest envelope with a polished galosh.") },
        { speaker: "nino", text: L("Далі Крутов зриває з гвіздка вишитий мішечок Ніно з телавськими травами й пирхає про дрібну базарну контрабанду в режимній зоні.", "Next Krutov snatches Nino's embroidered Telavi spice pouch from her bedside nail, scoffing at petty bazaar contraband inside a restricted zone.") },
        { speaker: "krutov", music: "noir", stage: { left: { char: "bolbochan" }, center: { char: "gena" }, right: { char: "krutov" } }, text: L("Помітивши на тумбочці Генин зшитий вручну том механіки з урятованих харківських лекцій, Крутов тягнеться вилучити і його для Особливого відділу.", "Spotting Gena's hand-stitched mechanics volume—bound from salvaged Kharkiv lecture sheets—Krutov reaches directly to confiscate it for Special Section review.") },
        { speaker: "valeria", stage: { left: { char: "bolbochan" }, center: { char: "valeria" }, right: { char: "krutov" } }, text: L("На засніженому порозі з'являється капітан Валерія Орлова в темній шинелі; її погляд миттєво перебігає від мішків із вугіллям до вашого обличчя.", "Captain Valeria Orlova appears on the frosted threshold in her dark greatcoat, her eyes darting sharply from the coal sacks to your face.") },
        { speaker: "valeria", text: L("«Академіку Крутов, — карбує Валерія статутним тоном, — господарчі вилучення в бараці сектору „Б“ вимагають візи начальника лабораторії або надзвичайного акта».", "'Academician Krutov,' Valeria clips out in regulation tones, 'quartermaster seizures in Sector B barracks require the lab chief's countersignature or an emergency protocol.'") },
        { speaker: "krutov", text: L("Крутов різко обертається до вас, стискаючи в одній руці Генину книгу й листи, поки писарі вже волочать вугілля до дверей.", "Krutov pivots toward you, clutching Gena's stitched book and the letters in one hand while his clerks drag the coal sacks toward the doorway.") },
        { speaker: "krutov", text: L("«Підписуйте акт вилучення, Болбочан, — сичить він, — або пояснюйте слідчому, чому у вашому бараці зберігаються іноземні письмена й неперевірений самвидав!»", "'Countersign the seizure slip, Bolbochan,' he hisses, 'or explain to an investigator why your barracks harbors foreign script and unvetted manuscripts!'") },
        { text: L("Крижаний вітер свистить у відчинені двері; Раджеш, Ніно, Гена й Валерія чекають, як ви зустрінете злодія в академічному каракулі.", "Freezing wind whistles through the open door; Rajesh, Nino, Gena, and Valeria watch how you meet the thief in Academician's astrakhan.") }
      ],
      choicePrompt: () => L("Крутов краде барачне вугілля й тягне руки до пам'ятних речей Раджеша, Ніно та Гени. Ваш крок?", "Krutov steals the barracks coal and reaches for Rajesh's, Nino's, and Gena's keepsakes. Your move?"),
      choices: (st) => [
        {
          label: L("Перегородити двері й публічно назвати номери накладних на вкрадений ним коньяк і біле борошно (++Гідність, +Підозра)", "Block the doorway and publicly recite the voucher numbers of the cognac and white flour he diverted (++Dignity, +Suspicion)"),
          effects: { suspicion: 15, dignity: 15, moral: 13, affection: { nino: 8, rajesh: 8, gena: 8 }, noRivalry: true },
          next: "krutov_clash_3_a"
        },
        {
          label: L("Спокійно оголосити Ізотопний карантин № 14-Б перед Валерією — мовляв, зошити в пилу важкої води", "Calmly invoke Isotope Quarantine Regulation 14-B before Valeria, citing trace heavy-water dust"),
          effects: { suspicion: 4, dignity: 7, affection: { valeria: 6, nino: 4, rajesh: 4, gena: 4 }, noRivalry: true },
          next: "krutov_clash_3_b"
        },
        {
          label: L("Наказати колегам не сперечатися й віддати вугілля, щоб інцидент не ліг у досьє (-Підозра, --Гідність)", "Order colleagues not to argue and let his clerks haul away the coal sacks (-Suspicion, --Dignity)"),
          effects: { suspicion: -8, dignity: -12, moral: -13, affection: { nino: -4, gena: -4 }, noRivalry: true },
          next: "krutov_clash_3_c"
        }
      ]
    },
    krutov_clash_3_a: {
      chapter: () => L("Тиждень 10 — Накладні № 418 і № 422", "Week 10 — Vouchers 418 and 422"),
      bg: "barracks",
      music: "crisis",
      lines: (st) => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, center: { char: "valeria" }, right: { char: "krutov" } }, text: L("Ви перегороджуєте одвірок плечем і напам'ять називаєте накладні № 418 та № 422 — шість пляшок гарнізонного коньяку й мішок шпитального білого борошна, списані у флігель Крутова.", "You block the doorframe with your shoulder and recite Vouchers 418 and 422 from memory—six bottles of garrison cognac and twenty kilos of hospital white flour diverted to Krutov's suite.") },
        { speaker: "bolbochan", text: L("Повернувшись до Валерії, ви голосно питаєте, з чого почне ревізія генерала Зубова: з сушених телавських чорнобривців чи з розкраденого офіцерського пайка під ліжком академіка.", "Turning to Valeria, you ask aloud whether General Zubov's quartermaster audit should inspect dried Telavi marigolds first, or embezzled rations under the Academician's bed.") },
        { speaker: "krutov", text: L("Залившись буряковим рум'янцем перед власними писарями, Крутов кидає листи, книгу й мішечок на нари та гаркає підлеглим негайно залишити вугілля.", "Flushing beet-scarlet before his own clerks, Krutov drops the letters, book, and spice pouch onto a bunk and barks at his men to leave the coal.") },
        { speaker: "nino", stage: { left: { char: "bolbochan" }, center: { char: "nino" }, right: { char: "rajesh" } }, text: L("Вискочивши на мороз, він скажено строчить донос у червоному блокноті — а в теплому бараці Ніно простягає вам гарячий пряний чай під вдячний уклін Раджеша.", "Storming out into the snow, he furiously scribbles a denunciation in his red pad—while inside the warm barracks Nino presses hot spiced tea into your hands and Rajesh bows in gratitude.") }
      ],
      next: (st) => { st.week = 11; return "week_weekday_hub"; }
    },
    krutov_clash_3_b: {
      chapter: () => L("Тиждень 10 — Ізотопний карантин", "Week 10 — Isotope Quarantine"),
      bg: "barracks",
      music: "noir",
      lines: (st) => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, center: { char: "valeria" }, right: { char: "krutov" } }, text: L("З крижаною серйозністю ви попереджаєте Крутова: згідно з Ізотопним карантином № 14-Б, кожен зошит, конверт і мішок у цій кімнаті несе слідовий пил важкої води з третьої дільниці.", "With deadpan solemnity you warn Krutov that under Isotope Quarantine Regulation 14-B, every notebook, envelope, and sack in this room carries trace heavy-water dust from Section Three.") },
        { speaker: "valeria", text: L("Миттєво підхопивши гру, Валерія клацає підборами: «Кожен, хто винесе карантинні волокна, підлягає сорокавосьмигодинній дезактивації під крижаним душем санпропускника».", "Catching your gambit instantly, Valeria clicks her heels: 'Anyone removing quarantined fibers undergoes mandatory forty-eight-hour cold-shower decontamination in the medical lock.'") },
        { speaker: "krutov", text: L("Забобонний жах спалахує за окулярами Крутова — він кидає книгу й прянощі, мов розпечене вугілля, гарячково витираючи рукавички об шинель писаря.", "Superstitious terror flashes behind Krutov's spectacles; he drops the book and spice pouch like live coals, frantically wiping his kidskin gloves on a clerk's coat.") },
        { text: L("П'яткуючи геть порожнем, він залишає обидва мішки біля грубки, а під козирком кашкета Валерії майорить ледь помітна тінь усмішки.", "Backing out empty-handed, he leaves both coal sacks beside the stove while the faintest ghost of a smile flickers beneath Valeria's cap visor.") }
      ],
      next: (st) => { st.week = 11; return "week_weekday_hub"; }
    },
    krutov_clash_3_c: {
      chapter: () => L("Тиждень 10 — Крижана ніч", "Week 10 — Freezing Night"),
      bg: "barracks",
      music: "noir",
      lines: (st) => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, center: { char: "gena" }, right: { char: "krutov" } }, text: L("Втомлено піднявши долоню, ви наказуєте Гені й Ніно відійти з проходу та мовчки візуєте інтендантську накладну на вивезення палива.", "Raising a weary hand, you order Gena and Nino to step back from the aisle and silently countersign the quartermaster slip releasing the coal.") },
        { text: L("Вдоволений ритуалом покори, Крутов зневажливо жбурляє листи назад на ліжко й виводить писарів із обома мішками барачного вугілля.", "Satisfied with his ritual of submission, Krutov tosses the letters contemptuously onto a bunk and marches his clerks out with both sacks of barracks coal.") },
        { speaker: "gena", stage: { left: { char: "gena" }, center: { char: "nino" }, right: { char: "bolbochan" } }, text: L("За годину шибки береться сизим льодом; Гена мовчки кутається в куфайку, не дивлячись у ваш бік, а Ніно мовчки відвертається до стіни.", "Within an hour rime ice creeps across the panes; Gena wraps his padded jacket tight without looking your way, and Nino turns silently toward the wall.") },
        { text: L("Жоден рапорт не лягає сьогодні на стіл Особливого відділу, але холоднеча всередині барака пече гірше за грудневу завірюху.", "No incident enters your Special Section dossier tonight, yet the chill inside the dormitory cuts deeper than the December blizzard.") }
      ],
      next: (st) => { st.week = 11; return "week_weekday_hub"; }
    },
    krutov_clash_4: {
      chapter: () => L("Тиждень 15 — Нічний торг перед Комісією", "Week 15 — Midnight Bargain Before the Commission"),
      bg: "office",
      music: "noir",
      onEnter: (st) => { st.flags.krutovClash4Done = true; },
      lines: (st) => [
        { stage: { left: { char: "bolbochan" }, right: { char: "krutov" } }, text: L("Напередодні Січневої комісії опівнічний сніг січе у шибку адміністративного кабінету, а лампа під зеленим абажуром кидає густі тіні на дубові панелі.", "On the eve of the January Commission, midnight snow ticks against the office pane while a green-shaded lamp casts deep shadows across oak paneling.") },
        { speaker: "krutov", text: L("Аркадій Крутов замикає двері зсередини на ключ, наливає собі чаю з графина секретаріату й викладає на зелене сукно дві теки.", "Arkady Krutov locks the door from inside, pours himself tea from the secretariat carafe, and slides two folders across the green baize desk.") },
        { speaker: "krutov", text: L("«Завтра московські референти перевірятимуть зриви графіків, Петре, — масно починає він, постукуючи по тоншій сірій папці. — Нам ні до чого зайвий бруд».", "'Tomorrow Moscow's referees inspect our milestone delays, Petro,' he begins with oily familiarity, tapping the thinner grey folder. 'Neither of us needs messy complications.'") },
        { text: L("Усередині лежать три цигарково-тонкі донесення інформаторів Особливого відділу з уривками розмов у наві — достатньо отрути, щоб затьмарити будь-яку атестацію.", "Inside lie three tissue-thin Special Section informant slips quoting whispered fragments from the nave—enough poison to darken any prisoner-scientist's review.") },
        { speaker: "krutov", text: L("Він підносить три аркушики до латунної попільнички, тримаючи сірники напоготові: «Я можу вилучити їх із реєстру цієї ж ночі, доки Орлова не прошила том».", "He holds the three slips over the brass ashtray, matches poised: 'I can pull these from the registry tonight before Captain Orlova seals the volume.'") },
        { speaker: "bolbochan", text: L("Тримаючи руки за спиною, ви дивитеся на другий, свіжовіддрукований документ біля його відкритого «Паркера».", "Keeping your hands clasped behind your back, you study the second, freshly typed sheet waiting beside his uncapped Parker pen.") },
        { speaker: "bolbochan", text: L("«Донощики тридцять восьмого року ніколи не палили папір задарма, Аркадію. Чиє горло вписане в другий аркуш?»", "'Informers of thirty-eight never burned paper for free, Arkady. Whose throat is typed onto the second sheet?'") },
        { speaker: "krutov", music: "crisis", text: L("Маска приязні спадає; Крутов розвертає до вас меморандум, датований заднім числом на шість тижнів, щоб прикрити власні провали з постачанням сплавів.", "His cordial mask drops; Krutov turns a backdated memo toward you—predated six weeks to cover his own botched metallurgy requisitions.") },
        { speaker: "krutov", text: L("Текст покладає всю провину на професора Лева Бергера та Остапа: «космополітична недбалість, зрив допусків і прихована ідейна неблагонадійність».", "The text pins full blame on Professor Lev Berger and Ostap: 'cosmopolitan negligence, schedule sabotage, and concealed ideological unreliability.'") },
        { speaker: "bolbochan", text: L("Ви двічі перечитуєте крижаний абзац: для літнього біженця Бергера й гарячого Остапа таке формулювання означає Луб'янку або лісоповал.", "You read the chilling paragraph twice; for elderly refugee Berger and hot-headed young Ostap, that phrasing means Lubyanka or a northern timber camp.") },
        { speaker: "krutov", text: L("«Підпишіть унизу як керівник лабораторії, — тисне Крутов, стукаючи нігтем по лінії. — Скиньте два зайві камені баласту й пройдете Січневу комісію без жодної плями».", "'Sign at the bottom as laboratory chief,' Krutov presses, fingernail tapping the line. 'Drop two expendable ballast stones and sail cleanly past the January Commission.'") },
        { speaker: "krutov", text: L("Його окуляри спалахують зеленим вогнем лампи: «Відмовитеся — і ці три доноси ляжуть у ранковий пакет Особливого відділу разом із четвертим!»", "His spectacles flash green under the lamp: 'Refuse me, and those three informant slips go straight into tomorrow's Special Section packet—alongside a fourth!'") },
        { text: L("За дверима лунають важкі кроки нічного вартового; на сукні лежить перо людини, яка вибудувала всю кар'єру на чужих арештах.", "Heavy sentry boots echo down the stone corridor outside; on the baize lies the pen of a man who built his entire career on other men's arrests.") }
      ],
      choicePrompt: () => L("Крутов пропонує спалити три доноси на вас в обмін на фальшиве звинувачення проти Бергера й Остапа. Ваш вибір?", "Krutov offers to burn three informant slips on you if you sign a backdated denunciation of Berger and Ostap. Your choice?"),
      choices: (st) => [
        {
          label: L("Розірвати меморандум навпіл просто перед його обличчям (++Гідність, ++Мораль, +Підозра)", "Tear Krutov's memo cleanly in half across the desk (++Dignity, ++Morale, +Suspicion)"),
          effects: { suspicion: 16, dignity: 18, moral: 16, affection: { sofiya: 6, valeria: 5, rajesh: 6, gena: 6 }, noRivalry: true },
          next: "krutov_clash_4_a"
        },
        {
          label: L("Крижаною мовою процедур зажадати подання у трьох примірниках за особистою печаткою генерала Зубова", "Demand in icy procedural language that he submit the request in triplicate over General Zubov's seal"),
          effects: { suspicion: 5, dignity: 7, bimba: 4, noRivalry: true },
          next: "krutov_clash_4_b"
        },
        {
          label: L("Підписати пом'якшену адміністративну догану щодо графіків, щоб задобрити його (-Підозра, --Гідність)", "Sign a watered-down administrative schedule reprimand to appease him (-Suspicion, --Dignity)"),
          effects: { suspicion: -10, dignity: -15, moral: -15, noRivalry: true },
          next: "krutov_clash_4_c"
        }
      ]
    },
    krutov_clash_4_a: {
      chapter: () => L("Тиждень 15 — Розірваний донос", "Week 15 — The Torn Denunciation"),
      bg: "office",
      music: "crisis",
      lines: (st) => [
        { shake: true, stage: { left: { char: "bolbochan" }, right: { char: "krutov" } }, text: L("Ви берете датований заднім числом меморандум, дивитеся просто у бліді очі Крутова й одним рівним рухом розриваєте цупкий папір навпіл над зеленим сукном.", "You pick up the backdated memorandum, look straight into Krutov's pale eyes, and rip the heavy bond paper cleanly in half across the green baize desk.") },
        { speaker: "bolbochan", text: L("Поклавши половинки біля попільнички, ви тихо кажете, що плагіатори й стукачі розсиплються безіменним пилом, тоді як імена Бергера й Кравчука переживуть імперії.", "Laying the halves beside his ashtray, you tell him quietly that plagiarists and informers rot into nameless dust while minds like Berger and Kravchuk outlive empires.") },
        { speaker: "krutov", sfx: "stamp", text: L("Крутов сахується, наче від ляпаса; його щелепа тремтить від люті, коли він хапає три доноси й із гуркотом впечатує їх у червону папку.", "Krutov recoils as if slapped; his jaw trembles with venom as he snatches back the three informant slips and slams them into his crimson folder.") },
        { text: L("До ранку чутка про розірваний наклеп облітає перевірених людей у наві — купуючи залізну вірність команди ціною потовщеної справи в НКВС.", "By morning quiet word of the torn denunciation reaches trusted ears across the nave—earning fierce team loyalty at the cost of a thicker NKVD file.") }
      ],
      next: (st) => { st.week = 16; return "week_weekday_hub"; }
    },
    krutov_clash_4_b: {
      chapter: () => L("Тиждень 15 — Печатка генерала Зубова", "Week 15 — General Zubov's Seal"),
      bg: "office",
      music: "noir",
      lines: (st) => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "krutov" } }, text: L("Не торкаючись його пера, ви цитуєте наказ № 09-ЦТ: будь-яка ретроактивна претензія до графіків вимагає трьох примірників із металургійними квитанціями за особистою печаткою генерала Зубова.", "Leaving his pen untouched, you cite Order 09-Secret: any retroactive schedule charge must attach metallurgy receipts in triplicate over General Zubov's personal seal.") },
        { speaker: "bolbochan", text: L("Ви пропонуєте просто зараз пройти коридором і розбудити Зубова, щоб звірити, чий саме підпис затримав листопадове постачання сплаву.", "You offer to walk down the hall right now and wake Zubov so he can verify whose signature actually stalled November's alloy shipment.") },
        { speaker: "krutov", text: L("Рука Крутова застигає над папкою: викрити власну інтендантську тяганину перед Зубовим у ніч перед Комісією означає поховати московську репутацію.", "Krutov's hand freezes over the folder; exposing his own requisition bottleneck to Zubov on the eve of the Commission would wreck his Moscow standing.") },
        { text: L("Сичачи погрози крізь зуби, він змітає обидва папери в портфель і відмикає двері — обеззброєний без відкритого політичного скандалу.", "Muttering threats through his teeth, he sweeps both papers into his briefcase and unlocks the door—blocked cleanly without an open political explosion.") }
      ],
      next: (st) => { st.week = 16; return "week_weekday_hub"; }
    },
    krutov_clash_4_c: {
      chapter: () => L("Тиждень 15 — Чорнильна пляма", "Week 15 — The Ink Stain"),
      bg: "office",
      music: "noir",
      lines: (st) => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "krutov" } }, text: L("Викресливши слово про саботаж, ви підписуєте пом'якшену адміністративну догану за цехові запізнення та порушення допусків на дільниці Бергера.", "Crossing out the political sabotage clause, you sign a watered-down administrative reprimand citing workshop tardiness and tolerance slips in Berger's section.") },
        { speaker: "krutov", text: L("Крутов тонко всміхається, спалює два доноси в попільничці — приховавши третій у кишені про запас — і ховає ваш підпис у сейф.", "Krutov smiles thinly, burns two informant slips in the ashtray—pocketing the third as insurance—and locks your signed reprimand inside his safe.") },
        { text: L("Ні Бергера, ні Остапа не заарештовують, але обох позбавляють вечірнього додаткового пайка після оголошення вашого підпису на Комісії.", "Neither Berger nor Ostap is arrested, yet both lose their evening ration supplements once your signature is read before the Commission.") },
        { text: L("О другій ночі ви відмиваєте чорнило з пальців крижаною водою, але темна пляма на долоні все одно не сходить з-перед очей.", "Past one in the morning you scrub ink from your fingers in icy tap water, yet the stain refuses to fade from your sight.") }
      ],
      next: (st) => { st.week = 16; return "week_weekday_hub"; }
    },
    krutov_clash_5: {
      chapter: () => L("Тиждень 25 — Передкупальський підпис у наві", "Week 25 — Pre-Kupala Sign-Off in the Nave"),
      bg: "lab",
      music: "crisis",
      onEnter: (st) => { st.flags.krutovClash5Done = true; },
      lines: (st) => {
        const dead = !!(st.flags && st.flags.krutovKilled);
        const foe = dead ? { speakerName: L("Інспектор Сорокін", "Inspector Sorokin") } : { speaker: "krutov" };
        const stg = (c) => dead ? { left: { char: "bolbochan" }, right: { char: c } } : { left: { char: "bolbochan" }, center: { char: c }, right: { char: "krutov" } };
        return [
          { stage: stg("darya"), text: L("Високе червневе сонце падає крізь монастирські вікна на баритобетонний щит «Бімби-1» за лічені дні до купальського пуску.", "High June sunlight slants through the monastery windows onto Bimba-1's baryte-concrete shield days before the Kupala criticality run.") },
          { ...foe, text: dead
              ? L("Містком крокує спецпредставник Москви інспектор Сорокін — отруйний вихованець Крутова, який стискає старі червоні записники наставника мов святе письмо.", "Down the catwalk stalks Moscow Special Envoy Inspector Sorokin—Krutov's venomous protégé, clutching his late mentor's red notebooks like holy writ.")
              : L("Містком люто крокує спітнілий у літньому габардині Аркадій Крутов, хльоскаючи фінальним протоколом пуску об чавунні поручні.", "Down the catwalk stalks Arkady Krutov, livid and sweating in summer gabardine, slapping the final startup protocol against the iron rail.") },
          { ...foe, text: L("Перед усією зміною він глузує, що ваші додаткові сорок сантиметрів біозахисту й плавний хід стрижнів тхнуть «боягузливим буржуазним гуманізмом».", "Before the entire shift he sneers that your extra forty centimeters of biological shielding and cautious rod ramp reek of 'cowardly bourgeois humanism.'") },
          { speaker: "darya", stage: stg("darya"), text: L("Дар'я рішуче виходить від пульта дозиметрії: «Зрізати сорок сантиметрів захисту — значить залити галерею операторів смертельним потоком швидких нейтронів!»", "Darya steps briskly from the dosimetry desk: 'Stripping forty centimeters of shielding will bathe the operators' gallery in lethal fast neutrons!'") },
          { speaker: "marta", stage: stg("marta"), text: L("Поруч лікарка Марта спокійно підтверджує, що променеве ураження кісткового мозку підкоряється законам фізики, а не міністерським гаслам.", "Beside her Dr. Marta confirms calmly that radiation marrow collapse obeys nuclear physics, not ministry calendar slogans.") },
          { ...foe, text: dead
              ? L("Сорокін стукає по нотатках Крутова: «Покійний академік попереджав Москву про київську м'якотілість — українські кадри тут для плану, а не для курорту!»", "Sorokin taps Krutov's notes: 'The late Academician warned Moscow about Kyiv sentimentality—Ukrainian staff exist to meet targets, not lounge at a spa!'")
              : L("Крутов блискає окулярами: «Москва вимагає потужності раніше строку — персонал існує для виконання плану, а не для санаторних ніжностей!»", "Krutov glares through his spectacles: 'Moscow demands full power ahead of schedule—personnel exist to meet targets, not pamper themselves at a sanatorium!'") },
          { speaker: "klava", stage: stg("klava"), text: L("Біля колектора охолодження навіть Клава гнівно стискає кулаки, а Валерія нерухомо спостерігає з залізних сходів зі схрещеними руками.", "Near the cooling manifold even Klava clenches her fists fiercely, while Valeria watches motionless from the iron stairs with folded arms.") },
          { speaker: "bolbochan", stage: stg("valeria"), text: L("Ви виходите на центральний поміст: «Опромінена мертва зміна не зніме жодного показника й залишить Москві отруєну руїну замість реактора».", "You step onto the central platform: 'An irradiated dead crew records zero data and leaves Moscow a poisoned ruin instead of a reactor.'") },
          { ...foe, music: "cossack", text: dead
              ? L("Сорокін хижо відкручує перо, ловлячи вас на антирадянській обмовці: «Обережніше, Болбочан — ще слово непокори, і ваш київський гурток сидітиме десять повоєнних років!»", "Sorokin uncaps his pen predatorily, fishing for one anti-Soviet slip: 'Careful, Bolbochan—one more defiant word and your Kyiv circle serves ten postwar years!'")
              : L("Крутов вихоплює блокнот Особливого відділу: «Зірвете мій наказ, Болбочан — і після перемоги я особисто продовжу ваш термін у шарашці на десять повоєнних років!»", "Krutov whips out his Special Section pad: 'Defy my directive, Bolbochan, and after victory I will personally extend your sharashka term ten postwar years!'") },
          { speaker: "valeria", stage: stg("valeria"), text: L("Валерія робить півкроку ближче вздовж поручнів; її темні очі мовчки попереджають, що кожне слово зараз летить прямо у фінальний трибунал.", "Valeria shifts half a step closer along the rail, her dark eyes silently warning you that every syllable now flies straight to Moscow's tribunal.") },
          { ...foe, text: L("Емісар вимагає негайно зняти обмеження пуску й схилитися перед центром — або вписати пряму відмову в протокол перед усіма свідками!", "The envoy demands you strip the safety hold and bow to central authority immediately—or speak flat refusal into the protocol before every witness!") },
          { text: L("Золотий червневий пил висить у променях під куполом; Дар'я, Марта, Клава й Валерія дивляться на вас під рівний гул вентиляторів.", "Golden June dust hangs beneath the sunlit dome; Darya, Marta, Klava, and Valeria watch you above the steady hum of the exhaust fans.") },
          { text: L("Двадцять п'ять тижнів шантажу, доносів і принижень сходяться в одну останню мить під монастирськими арками.", "Twenty-five weeks of blackmail, informant slips, and insults narrow to one final confrontation beneath the monastery arches.") }
        ];
      },
      choicePrompt: () => L("Московський ревізор називає біозахист «боягузливим гуманізмом» і погрожує повоєнними таборами. Ваше слово?", "The Moscow auditor calls your reactor shielding 'cowardly humanism' and threatens postwar camp terms. Your answer?"),
      choices: (st) => [
        {
          label: L("Рішуче поставити московського самодура на місце перед усією сонячною навою (++Гідність, ++Мораль, +Підозра)", "Put the Moscow bully decisively in his place before the entire sunlit nave (++Dignity, ++Morale, +Suspicion)"),
          effects: { suspicion: 15, dignity: 15, moral: 14, affection: { valeria: 5, darya: 5, klava: 5, marta: 5 }, noRivalry: true },
          next: "krutov_clash_5_a"
        },
        {
          label: L("Замкнути його в бездоганне шестидошкове доведення нейтронного захисту (+Бімба, +Гідність)", "Lock him into an airtight six-board neutron-shielding proof (+Bimba, +Dignity)"),
          effects: { suspicion: 4, dignity: 7, bimba: 5, noRivalry: true },
          next: "krutov_clash_5_b"
        },
        {
          label: L("Зі схиленою головою продекламувати сухі міністерські формули покори (-Підозра, --Гідність)", "Recite dry ministry compliance formulas with bowed head (-Suspicion, --Dignity)"),
          effects: { suspicion: -8, dignity: -11, moral: -11, noRivalry: true },
          next: "krutov_clash_5_c"
        }
      ]
    },
    krutov_clash_5_a: {
      chapter: () => L("Тиждень 25 — Честь під куполом", "Week 25 — Honor Beneath the Dome"),
      bg: "lab",
      music: "cossack",
      lines: (st) => {
        const dead = !!(st.flags && st.flags.krutovKilled);
        const foe = dead ? { speakerName: L("Інспектор Сорокін", "Inspector Sorokin") } : { speaker: "krutov" };
        return [
          { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, center: { char: "darya" }, right: { char: "marta" } }, text: L("Ваш голос лунає під саме склепіння: «Під моїм дахом наука ніколи не мінятиме живих людей на кар'єрні ордени чи передчасні рапорти!»", "Your voice rings clear to the vault: 'Under my roof, science will never trade living human beings for careerist medals or premature telegrams!'") },
          { speaker: "bolbochan", text: L("Глянувши просто в очі ревізорові, ви додаєте, що охочий зрізати сорок сантиметрів бетону може особисто стояти біля активної зони під час пуску.", "Looking the envoy dead in the eye, you add that anyone eager to cut forty centimeters of concrete may stand beside the core during ignition himself.") },
          { ...foe, text: L("Побілілий від люті під мовчазним поглядом тридцяти фахівців, він гарячково строчить політичний донос і з брязкотом сходить із містка.", "White with fury beneath the silent gaze of thirty specialists, he scribbles a frantic ideological report and clatters down off the catwalk.") },
          { stage: { left: { char: "bolbochan" }, center: { char: "valeria" }, right: { char: "klava" } }, text: L("Дар'я й Марта гордо розправляють плечі біля пультів, а Валерія ледь чутно видихає на сходах — ви зустрічаєте Купальську ніч із незламаним хребтом.", "Darya and Marta stand tall at their consoles while Valeria exhales softly on the stairs—you approach Kupala night with an unbroken spine.") }
        ];
      },
      next: (st) => { st.week = 26; return "week_weekday_hub"; }
    },
    krutov_clash_5_b: {
      chapter: () => L("Тиждень 25 — Шість дощок захисту", "Week 25 — Six Boards of Shielding"),
      bg: "lab",
      music: "crisis",
      lines: (st) => {
        const dead = !!(st.flags && st.flags.krutovKilled);
        const foe = dead ? { speakerName: L("Інспектор Сорокін", "Inspector Sorokin") } : { speaker: "krutov" };
        return [
          { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "darya" } }, text: L("Запропонувавши йому спершу підписати акт матеріальної відповідальності, ви розгортаєте на шести дошках розрахунок ослаблення швидких нейтронів і вторинного гамма-фону.", "Inviting him to sign the equipment-liability form first, you walk him across six boards of fast-neutron attenuation and secondary gamma-flux transport.") },
          { speaker: "darya", text: L("Дар'я кладе поруч параграф про збереження оборонної апаратури: вигорання електрометрів від неекранованого потоку тягне за собою військовий трибунал.", "Darya places the State Defense Equipment clause beside the graph: burning out state electrometers via unshielded scatter carries a military tribunal sentence.") },
          { ...foe, text: L("Загнаний у кут між відповідальністю за прилади й власною безпорадністю перед шістьма дошками рівнянь, московський гість захлопує теку без жодної правки.", "Cornered between signing away state instruments and exposing his ignorance across six chalkboards, the Moscow envoy snaps his folder shut without altering a millimeter.") },
          { text: L("Бурмочучи про надмірну пересторогу інженерів, він іде геть — повний захист збережено, і «Бімба-1» готова до чистого пуску.", "Muttering about overcautious engineers, he stalks out—leaving your full shielding intact and Bimba-1 poised for a clean startup.") }
        ];
      },
      next: (st) => { st.week = 26; return "week_weekday_hub"; }
    },
    krutov_clash_5_c: {
      chapter: () => L("Тиждень 25 — Свинцевий сором", "Week 25 — Leaden Shame"),
      bg: "lab",
      music: "noir",
      lines: (st) => {
        const dead = !!(st.flags && st.flags.krutovKilled);
        const foe = dead ? { speakerName: L("Інспектор Сорокін", "Inspector Sorokin") } : { speaker: "krutov" };
        return [
          { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "darya" } }, text: L("Опустивши погляд у сталеву решітку настилу, ви сухо повторюєте міністерську формулу про безумовний пріоритет директив центру над місцевими застереженнями.", "Lowering your eyes to the steel grating, you recite the dry ministry formula acknowledging central priority over local laboratory reservations.") },
          { ...foe, text: L("Самовдоволено всміхаючись перед принишклою залою, московський ревізор розмашисто візує аркуш і десять задушливих хвилин повчає зміну дисципліни.", "Smirking before the hushed hall, the Moscow envoy signs the sheet with condescending flourish and lectures your crew on obedience for ten suffocating minutes.") },
          { text: L("Лише коли за ним зачиняються двері, Дар'я й Марта мовчки докладають резервну свинцеву цеглу за пультом, уникаючи вашого погляду.", "Only after the doors close behind him do Darya and Marta quietly stack reserve lead bricks behind the console, avoiding your eyes.") },
          { text: L("Ваша особова справа виграє ще тиждень тиші — купленої свинцевим соромом під високим червневим сонцем.", "Your dossier buys one more quiet week—paid for in leaden shame beneath the high June sun.") }
        ];
      },
      next: (st) => { st.week = 26; return "week_weekday_hub"; }
    },
    nkvd_article58_crisis: {
      chapter: () => L("02:00 — Підвал-допит: Стаття 58-10", "02:00 AM — Basement Interrogation: Article 58-10"),
      bg: "office",
      music: "crisis",
      note: "bandera_upa_history",
      lines: (st) => {
        const dead = !!(st.flags && st.flags.krutovKilled);
        const foe = dead ? { speakerName: L("Слідчий Особливого відділу", "Special Section Investigator") } : { speaker: "krutov" };
        const stg = dead ? { left: { char: "bolbochan" }, right: { char: "valeria" } } : { left: { char: "bolbochan" }, center: { char: "valeria" }, right: { char: "krutov" } };
        return [
          { shake: true, text: L("Рівно о 02:00 окуті залізом приклади гуркочуть у двері барака так, що з крокв сиплеться іній. Двоє конвоїрів НКВС стягують вас із нар просто в чоботи, не давши накинути шинелі.", "At 2:00 AM sharp, iron-shod rifle butts hammer the barracks door until frost shakes from the rafters. Two NKVD guards haul you straight into your boots without allowing a coat.") },
          { text: L("Вас женуть слизькими кам'яними сходами під монастирські підмурки, де мокре вапно тхне іржею, потом і безслідними ночами.", "You are marched down slick stone steps beneath the monastery foundations, where damp lime reeks of rust, sweat, and unrecorded nights.") },
          { cg: "cg_nkvd_interrogation", text: L("Важкі ковані двері глухо зачиняються за спиною; сліпуча двохсотватна лампа на латунному підвісі б'є просто в зіниці через пригвинчений до каменю дубовий стіл.", "An iron-bound cellar door slams shut behind you; a blinding 200-watt brass lamp swings directly into your eyes across an oak desk bolted to the stone.") },
          { stage: stg, text: dead
              ? L("За стіною білого світла сидять сіролиций старший слідчий Особливого відділу та бліда, напружена Валерія Орлова у вугільно-чорному мундирі НКВС.", "Behind the wall of white glare sit a grey-faced Special Section senior investigator and pale, taut Valeria Orlova in her charcoal-black NKVD uniform.")
              : L("За стіною білого світла сидять Аркадій Крутов, чиї окуляри переможно поблискують, і бліда, напружена Валерія Орлова у вугільно-чорному мундирі НКВС.", "Behind the wall of white glare sit Arkady Krutov, spectacles glinting triumphantly, and pale, taut Valeria Orlova in her charcoal-black NKVD uniform.") },
          { sfx: "stamp", shake: true, text: L("Важкий металевий штамп із ляскотом опускається на пухку багряну теку між ними: «СТАТТЯ 58-10 — АНТИРАДЯНСЬКА АГІТАЦІЯ ТА НАЦІОНАЛІСТИЧНА ПРОПАГАНДА».", "A heavy metal stamp slams onto a thick crimson folder between them: 'ARTICLE 58-10 — ANTI-SOVIET AGITATION AND NATIONALIST PROPAGANDA.'") },
          { ...foe, text: L("Уголос зачитується перший пронумерований донос із точністю до хвилини: нічні перешіптування про Степана Бандеру, повстанські листівки за лінією фронту й повоєнну долю Києва.", "The first numbered informant slip is read aloud to the exact minute: hushed whispers of Stepan Bandera, insurgent leaflets beyond the front, and Kyiv's postwar fate.") },
          { speaker: "valeria", stage: stg, text: L("Валерія притискає затягнуті в рукавички долоні до сукна, відчайдушно ховаючи страх за вас, і на частку секунди її погляд благає не дати їм зізнання.", "Valeria presses her gloved hands flat against the blotter, fighting to hide her fear for you as her eyes beg you for half a breath not to confess.") },
          { ...foe, text: L("Шелестить другий цигарковий аркуш: заборонені українські пісні після відбою, три невраховані аркуші копірки з четвертої кімнати й підозрілі зошити в бараці.", "A second tissue sheet rustles: banned Ukrainian songs hummed past lights-out, three missing sheets of carbon paper from Room 4, and unvetted barracks notebooks.") },
          { ...foe, text: dead
              ? L("Слідчий стукає нігтем по третій сторінці з червоними помітками покійного Крутова: «А ось ваші зухвалі випади проти повноважних посланців Москви, громадянине Болбочан!»", "The investigator taps a third page compiled from late Krutov's red-pencil notes: 'And here are your insolent retorts to Moscow's authorized envoys, Citizen Bolbochan!'")
              : L("Крутов подається вперед у конус сліпучого світла, стукаючи по третій сторінці: «А ось ваші зухвалі відповіді повноважним представникам Москви, громадянине Болбочан!»", "Krutov leans into the cone of harsh light, tapping a third red-penciled page: 'And here are your arrogant retorts to Moscow's authorized envoys, Citizen Bolbochan!'") },
          { speaker: "bolbochan", text: L("Жар двохсотватного скла випалює сітківку, поки підвальний холод сковує щиколотки; одна панічна суперечність перетворить чутки на групову змову.", "Heat from the 200-watt bulb sears your retinas while cellar frost bites your ankles; one panicked contradiction turns scattered whispers into a conspiracy charge.") },
          { ...foe, shake: true, text: L("Кулак гуркоче по багряній палітурці: «За законами воєнного часу стаття 58-10 на режимному об'єкті — це двадцять п'ять років Колими, де фізики не переживають першої зими!»", "A fist slams the crimson binder: 'Under wartime decree, Article 58-10 inside a secret facility means twenty-five years in Kolyma—where physicists do not survive one winter!'") },
          { speaker: "valeria", text: L("«Ув'язнений Болбочан веде критичні нейтронні розрахунки „Бімби-1“», — крижаним службовим голосом втручається Валерія, маскуючи тривогу за залізним протоколом.", "'Prisoner Bolbochan directs critical neutron calculations on Bimba-1,' Valeria interjects in an icy official tone, masking her dread behind iron procedure.") },
          { speaker: "valeria", text: L("«Перш ніж передати обвинувачення генералу Зубову, директива № 7 вимагає занести в протокол технічне пояснення щодо списаного паперу й режимних журналів».", "'Before forwarding an indictment to General Zubov, Directive 7 requires recording the subject's technical explanation regarding missing paper and operational logs.'") },
          { ...foe, text: L("Холодно всміхнувшись, допитувач підсовує мокрий від чорнила бланк зізнання до вашого прикутого табурета: «Говоріть, Болбочан — підпишете правду про своє кубло чи спробуєте викрутитися?»", "Smiling coldly, the interrogator slides an ink-wet confession protocol toward your chained stool: 'Speak, Bolbochan—sign the truth of your nationalist nest, or try explaining yourself?'") },
          { text: L("Під безжальною латунною лампою піт заливає брови, а напружений погляд Валерії зустрічається з вашим поверх червоної папки п'ятдесят восьмої статті.", "Beneath the merciless brass lamp sweat stings your brow as Valeria's tense gaze locks with yours across the crimson Article 58 folder.") }
        ];
      },
      choicePrompt: () => L("Стаття 58-10 і загроза 25 років Колими лежать на дубовому столі під лампою. Як триматимете удар?", "Article 58-10 and twenty-five years in Kolyma lie across the oak table under the glare. How do you meet the blow?"),
      choices: (st) => [
        {
          label: L("Віддати рублі й спалити 2 зошити самвидаву, поховавши нестачу паперу в сухих журналах (-12 крб, -2 Самвидав, -Підозра)", "Sacrifice rubles and burn 2 samizdat notebooks to bury the charge under dry logs (-12 Rubles, -2 Samizdat, -Suspicion)"),
          condition: () => st.rubles >= 10 || st.samizdat >= 2,
          effects: { rubles: -12, samizdat: -2, suspicion: -18, bimba: 4, moral: -8 },
          next: "nkvd_crisis_survived"
        },
        {
          label: L("Зустрітися поглядом із Валерією й піти на ризикований технічний блеф біля дошки (Валерія ≥35 або Бімба ≥55)", "Lock eyes with Valeria and execute a high-stakes reactor-meltdown technical bluff (Valeria ≥35 or Bimba ≥55)"),
          effects: { suspicion: ((st.affection && st.affection.valeria >= 35) || st.bimba >= 55) ? -14 : 18, bimba: 3 },
          next: (s) => (s.suspicion >= 100 ? "ending_bad_kolyma" : ((s.affection && s.affection.valeria >= 35) || s.bimba >= 55) ? "nkvd_crisis_survived" : "nkvd_crisis_worse")
        },
        {
          label: L("Зухвало кинути правду просто в обличчя слідчому — ви фізик, а не раб донощиків! (++Підозра, ++Мораль, ++Гідність)", "Defiantly throw the truth in the interrogator's face—you are a physicist, not a slave! (++Suspicion, ++Morale, ++Dignity)"),
          effects: { suspicion: 24, moral: 14, dignity: 12, samizdat: 1 },
          next: (s) => (s.suspicion >= 100 ? "ending_bad_kolyma" : "nkvd_crisis_worse")
        }
      ]
    },
    nkvd_crisis_survived: {
      chapter: () => L("03:15 — За замкненими дверима підвалу", "03:15 AM — Behind the Locked Cellar Door"),
      bg: "office",
      music: "tender",
      lines: (st) => [
        { sfx: "stamp", stage: { left: { char: "bolbochan" }, right: { char: "valeria" } }, text: L("За сорок хвилин крижаних розрахунків і точних процедурних реплік Валерії обвинувачення розсипається до «тимчасово зупиненої перевірки»; допитувач люто виходить нагору ні з чим.", "After forty razor-edged minutes of reactor math and Valeria's clipped procedural citations, the charge collapses into suspended audit; the interrogator stalks upstairs empty-handed.") },
        { text: L("Коли кроки конвою стихають на кам'яних сходах, Валерія повертає важкий ключ у замку зсередини й на мить притуляється чолом до холодних дубових дверей.", "Once the guards' boots fade up the stone stairwell, Valeria turns the heavy key from inside and leans her forehead briefly against the cold oak door.") },
        { speaker: "valeria", text: L("Коли вона обертається під приглушеною лампою, вугільно-чорні манжети мундира не можуть приховати, як сильно тремтять її оголені пальці.", "When she turns back beneath the dimmed lamp, the charcoal-black cuffs of her uniform cannot hide how violently her ungloved fingers tremble.") },
        { speaker: "valeria", text: L("«Боже мій, Петре... Ще два рядки в тій червоній теці — і навіть графік генерала Зубова не зняв би тебе з колимського етапу», — палко шепоче вона.", "'My God, Petro... Two more lines in that red folder and not even General Zubov's reactor schedule could have pulled you off the Kolyma transport,' she whispers fiercely.") },
        { speaker: "bolbochan", text: L("Ви ступаєте ближче, на один вдих торкаючись її крижаного зап'ястя поза кутом дверного вічка: «Ти сама сьогодні поставила власні погони під удар, Валеріє».", "You step closer, steadying her ice-cold wrist for one breath out of sight of the door spyhole: 'You put your own shoulder boards on the block tonight, Valeria.'") },
        { speaker: "valeria", text: L("Вона відступає на півкроку, і в темних очах блищить відчайдушна тривога: «Зважуй кожен шепіт у наві — вони полюють на найменший привід, щоб зламати тебе».", "She draws back half an inch, dark eyes shining with desperate alarm: 'Guard every whisper in that nave—they are hunting for the slightest excuse to break you.'") },
        { text: L("Знову надягнувши крижану офіцерську нерухомість, вона відмикає підвал і виводить вас у передсвітанковий монастирський мороз — живого, вільного й попередженого.", "Putting her composed officer mask back on, she unlocks the cellar and escorts you into the pre-dawn monastery frost—alive, unchained, and starkly warned.") }
      ],
      next: (st) => { st.week++; return "week_weekday_hub"; }
    },
    nkvd_crisis_worse: {
      chapter: () => L("03:40 — Під подвійним конвоєм", "03:40 AM — Under Double Guard"),
      bg: "monastery_winter",
      music: "noir",
      lines: (st) => [
        { sfx: "stamp", shake: true, stage: { left: { char: "bolbochan" }, right: { char: "valeria" } }, text: L("На вашу справу з гуркотом лягає багряний штамп «ОПЕРАТИВНИЙ НАГЛЯД — КАТЕГОРІЯ І»; лише оборонна бронь реактора рятує вас цієї ночі від етапної камери.", "A crimson stamp slams across your dossier—'OPERATIONAL SURVEILLANCE: CATEGORY I'; only the wartime reactor lock keeps you out of a transit cell tonight.") },
        { speaker: "valeria", text: L("Крейдяно-бліда Валерія підписує конвойну розписку, кидаючи вам відчайдушний німий погляд, поки двоє вартових заламують ваші руки за спину.", "Chalk-pale Valeria signs the remand receipt, flashing a desperate silent warning as two armed guards wrench your wrists behind your back.") },
        { text: L("Під подвійним конвоєм вас виштовхують угору сходами на колючий мороз двору; на розбитій ременем гвинтівки губі пече солоний смак крові.", "Double-escorted up the cellar stairs into the biting courtyard frost, you taste salt blood where a rifle sling split your lip on the landing.") },
        { stage: { left: { char: "bolbochan" } }, text: L("Два багнети холодно поблискують за плечима над рипучим гравієм, і кожен вартовий на вежі бачить, як головного фізика ведуть мов приреченого.", "Twin bayonets glint behind your shoulders across crunching gravel as every watchtower sentry sees the chief physicist marched back like a condemned man.") },
        { speaker: "bolbochan", text: L("Ребра ниють, а перед очима досі пливуть фіолетові плями від двохсотватної лампи, проте жодне ім'я ваших товаришів не лягло на папір зізнання.", "Your ribs ache and purple afterimages from the 200-watt bulb still swim across your sight, yet not one comrade's name stained their confession sheet.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "gena" } }, text: L("Коли о четвертій ранку вас вштовхують у холодний барак, шепіт у темряві миттєво стихає, і Гена мовчки накидає вовняну ковдру вам на плечі.", "Shoved across the cold barracks threshold at four in the morning, hushed voices fall silent in the dark as Gena wordlessly drapes a wool blanket over your shoulders.") },
        { text: L("Ви вистояли цієї ночі, але ще один необережний крок за межу підозри — і наступний стукіт о другій ночі закінчиться Колимою назавжди.", "You survived tonight, yet one more careless step past the brink of suspicion—and the next knock at 2:00 AM ends in Kolyma forever.") }
      ],
      next: (st) => { if (st.suspicion >= 100) return "ending_bad_kolyma"; st.week++; return "week_weekday_hub"; }
    }
  });
})();
