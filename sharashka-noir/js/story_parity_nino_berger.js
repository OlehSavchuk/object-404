// SEAMLESS PROLOGUE ARRIVAL OF THE EXTENDED WINTER CIRCLE
// Introduces Prof. Lev Berger, Dr. Rajesh Chatterjee, Aspirant Gena Pyatakov,
// Nino Kipiani, Semyon 'Balaganov' Bubnov & Comrade Schrödinger on Shift One.
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    prologue_winter_circle_intro: {
      bg: "lab",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Філософське терпіння", "Philosophical Composure"),
          text: L(
            "Здавалося б, для однієї жовтневої зміни вибухів еспресо-перколятора вже цілком достатньо. Та важкі дубові двері монастирської нави відчиняються вдруге — впускаючи не морозний протяг, а густу золоту хмару кардамону, кориці й імбиру.",
            "One might reasonably assume a single quantum-espresso detonation was enough excitement before noon. Instead, the heavy oak nave doors swing open a second time—admitting not an Arctic draft, but a fragrant golden cloud of crushed green cardamom, cinnamon, and ginger."
          )
        },
        {
          stage: {
            left: { char: "lev", mood: L("Шляхетний спокій", "Quiet Gravitas"), emote: "📐" },
            center: { char: "rajesh", mood: L("Калькуттське літо!", "Calcutta Sunshine!"), emote: "☀️" },
            right: { char: "gena", mood: L("Крейда напоготові!", "Chalk Poised!"), emote: "✏️" }
          },
          speaker: "rajesh",
          text: L(
            "«Намаскар, колеги! Надворі уральський жовтень, та всередині нашого кам'яного замку сьогодні пануватиме липень над річкою Хуглі!» — Двометровий усміхнений бенгальський фізик **д-р Раджеш Чаттерджі** в круглих окулярах і бордово-золотому шарфі несе латунну тацю з паруючими склянками пряного масала-чаю.",
            "\"Namaskar, my friends! October snow may rule the Urals outside, yet inside our stone castle today is July along the Hooghly River!\" Six-foot-three Bengali cosmic-ray physicist **Dr. Rajesh Chatterjee**—round spectacles gleaming above a burgundy-and-gold scarf—strides in balancing a brass tray of steaming masala chai."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Приємний подив", "Cultured Approval"),
          text: L(
            "«Докторе Чаттерджі. Якщо Москва заслала сюди учня самого Сатьєндри Натха Бозе, отже, в Наркоматі справді закипають мізки. Сподіваюся, ваш чай не підлягає радіаційному обліку?»",
            "\"Dr. Chatterjee. If Moscow dispatched a Presidency College protégé of Satyendra Nath Bose to our frozen monastery, the Commissariat must truly be desperate. Tell me that cardamom isn't listed on the uranium ledger.\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Поруч із Раджешем міцно й тепло тисне мені руку сивочолий **професор Лев Соломонович Бергер** — легенда теоретичної фізики, якого московські кар'єристи тричі викреслювали зі списків Академії наук через прізвище в анкеті й відмову підписувати доноси тридцять восьмого року.",
            "Beside Rajesh, silver-haired **Professor Lev Solomonovych Berger** clasps my hand with quiet warmth—the legendary theoretical PI thrice blackballed from the Moscow Academy of Sciences for his Jewish surname and his flat refusal to sign denunciations in thirty-eight."
          )
        },
        {
          speaker: "lev",
          text: L(
            "«Радий нарешті працювати з учнем Михайла Кравчука, Петре Миколайовичу, — лагідно каже Бергер, поправляючи окуляри. — У довгу зиму люди виживають не самими інтегралами. Вони виживають тоді, коли бережуть гідність одне одного».",
            "\"An honor at last to work beside Mykhailo Kravchuk's finest pupil, Petro Mykolaiovych,\" Berger says softly behind his spectacles. \"Through a long winter, human beings do not survive on integrals alone. We survive by guarding one another's dignity.\""
          )
        },
        {
          speaker: "gena",
          stage: { right: { char: "gena", mood: L("Самовпевнений виклик!", "Brash Proclamation!"), emote: "🔥" } },
          text: L(
            "«І можете не сумніватися, професоре Болбочан — за два тижні я скорочу ваші таблиці розсіювання нейтронів утричі!» — вистрибує з-за плеча Бергера двадцятитрирічний куйовджений блондин **аспірант Гена П'ятаков**, ледь не впустивши стос списаних зошитів.",
            "\"And don't worry, Professor Bolbochan—within two weeks I'll compress your neutron-scattering tables by two-thirds!\" pipes up twenty-three-year-old tousled sandy-blonde **Aspirant Gena Pyatakov** from behind Berger's shoulder, nearly dropping an armful of notebooks."
          )
        },
        {
          stage: {
            left: { char: "nino", mood: L("Гаряче хачапурі!", "Molten Khachapuri!"), emote: "🧀" },
            center: { char: "bubnov", mood: L("Брязкіт рахівниці", "Abacus & Pickles!"), emote: "🥒" },
            right: { char: "cat", mood: L("Владне муркотіння", "Regal Purr"), emote: "🐾" }
          },
          speaker: "nino",
          text: L(
            "«Ой, помовч хоч хвилинку зі своїми таблицями, Гено, поки сир не охолов!» — Із сушильної кімнати №3 випурхує двадцятидворічна грузинська хімікиня **Ніно Кіпіані** в бордовій кахетинській хустці, тримаючи на свинцевій плитці рум'яні човники аджарського хачапурі!",
            "\"Hush about your tables for sixty seconds, Gena, before the sulguni cools!\" Out from Drying Room #3 darts twenty-two-year-old Kakhetian chemist **Nino Kipiani** in a patterned burgundy shawl, balancing golden boats of molten Adjaruli khachapuri on a warm lead tile!"
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Слідом за нею, перечепившись через пухнастого рудого кота в маленькому вишитому шарфику, влітає лисий обліковець **Семен «Балаганов» Бубнов** — притискаючи до живота дерев'яну рахівницю й трилітрову банку малосольних огірків: «Товариші! Котра година?! Товариш Шредінгер знову спав на відомостях обліку спирту!»",
            "Right behind her, tripping gracefully over a plump orange tabby cat wearing a tiny embroidered scarf, tumbles rosy-cheeked bald supply clerk **Semyon 'Balaganov' Bubnov**—clutching a wooden abacus and a three-liter jar of garlic pickles: \"Comrades! Comrade Schrödinger fell asleep on the alcohol inventory ledger again!\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Мігрень держбезпеки", "State Security Migraine"), emote: "💢" } },
          speaker: "valeria",
          text: L(
            "Майор Валерія Воронова притискає долоню в чорній шкіряній рукавичці до скроні під козирком темного кашкета: «Боже милий... Київський уїдливий естет, празька піроманка, одеська контрабандистка, грузинська пекарня в муфельній печі, індійський поет і кіт на секретних лампах... Болбочан! Ви відповідаєте за весь цей Ноїв ковчег головою!»",
            "Major Valeria Voronova presses a black-gloved palm to her temple beneath her dark NKVD cap visor: \"Good Lord... A sarcastic Kyiv aesthete, a Prague pyromaniac, an Odesite smuggler, a Georgian bakery in the muffle furnace, a Bengali poet, and an unauthorized cat on classified tubes... Bolbochan! You answer for this entire Noah's Ark with your head!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тепла рішучість", "Warm Resolve"),
          text: L(
            "Я обводжу поглядом нашу дивну зимову родину під високими склепіннями монастиря. За мурами — війна, сніги й імперія страху. Та поки ми тримаємося разом — у нас є шанс пережити всі чотири сезони людьми.",
            "I look around our improbable winter family beneath the vaulted monastery arches. Beyond the barbed wire wait blizzards, war, and an empire of fear. Yet so long as we hold fast to one another, we just might make it through all four seasons human."
          )
        }
      ],
      choicePrompt: () => L("ПЕРШИЙ РАНОК У КОЛІ КОМАНДИ — З чого почати знайомство з новими колегами?", "FIRST MORNING WITH THE FULL CIRCLE — How Does Bolbochan Open Shift One?"),
      choices: () => [
        {
          label: L("☕ Прийняти пряний масала-чай від д-ра Раджеша і привітати проф. Лева Бергера", "☕ Accept Dr. Rajesh's steaming masala chai & honor Prof. Lev Berger"),
          tag: L("Раджеш +8💗 | Честь +6", "Rajesh +8💗 | Dignity +6"),
          effects: { affection: { rajesh: 8 }, dignity: 6, noRivalry: true },
          next: "prologue_circle_chai"
        },
        {
          label: L("🧀 Відламати гарячий окраєць хачапурі Ніно й пригостити кота Шредінгера сиром", "🧀 Tear a warm corner of Nino's khachapuri & slip Comrade Schrödinger a taste"),
          tag: L("Ніно +8💗 | Підозра -3%", "Nino +8💗 | Suspicion -3%"),
          effects: { affection: { nino: 8, valeria: 3 }, suspicion: -3, noRivalry: true },
          next: "prologue_circle_khachapuri"
        },
        {
          label: L("✏️ Кинути аспіранту Гені крейду: «Нумо, юначе — покажи свій перший інтеграл до обіду!»", "✏️ Toss Aspirant Gena a fresh piece of chalk: 'Show me your best integral before lunch!'"),
          tag: L("Гена +8💗 | Бімба +4%", "Gena +8💗 | Bimba +4%"),
          effects: { affection: { gena: 8 }, bimba: 4, noRivalry: true },
          next: "prologue_circle_chalk"
        }
      ]
    },

    prologue_circle_chai: {
      bg: "lab",
      music: "summer",
      lines: () => [
        {
          stage: { left: { char: "rajesh", mood: L("Сяюча вдячність", "Radiant Joy"), emote: "☀️" }, right: { char: "lev", mood: L("Тепла посмішка", "Warm Nod"), emote: "✨" } },
          speaker: "bolbochan",
          protagMood: L("Київський тост", "Kyiv Salon Courtesy"),
          text: L(
            "Я підіймаю гарячу гранчасту склянку за річку Хуглі, старий Київ і чесну теоретичну фізику — вдихаючи аромат зеленого кардамону, що вмить перемагає запах машинного мастила.",
            "I raise the hot faceted tea glass to the Hooghly River, old Kyiv, and honest theoretical physics—breathing in crushed green cardamom that effortlessly routs the smell of machine grease."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Перший ковток обпікає піднебіння імбиром і сонячною пряністю. Очі Раджеша світяться щирою радістю: «Бачите, професоре Бергер? Наш керівник розуміє головний закон термодинаміки: тепле серце сильніше за будь-яку зиму!»",
            "The first sip warms my ribs with ginger and sun-ripened spice. Rajesh beams: \"You see, Professor Berger? Our director grasps the Zeroth Law of Thermodynamics—a warm heart outlasts every winter!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Лев Соломонович задоволено торкається дужки окулярів: «Тоді відкриваймо перший робочий журнал, колеги. Нам є кого берегти під цим склепінням».",
            "Lev Solomonovych touches the bridge of his spectacles with quiet satisfaction: \"Then let us open Ledger One, colleagues. We have good people worth guarding beneath these vaults.\""
          )
        },
        {
          text: L(
            "Навіть майор Воронова біля дверей на пів секунди затримує погляд на паруючій таці, перш ніж суворо кахикнути й рушити коридором на обхід.",
            "Even Major Voronova by the doorway lingers half a second eyeing the fragrant brass tray before clearing her throat sternly and marching off down the corridor."
          )
        }
      ],
      next: "week_weekday_hub"
    },

    prologue_circle_khachapuri: {
      bg: "lab",
      music: "comedy",
      lines: () => [
        {
          stage: { left: { char: "nino", mood: L("Щасливий сміх!", "Delighted Giggle!"), emote: "💗" }, right: { char: "cat", mood: L("Сирне блаженство", "Cheese Bliss"), emote: "🐾" } },
          text: L(
            "Я ввічливо відламую хрусткий золотистий ріжок аджарського човника, куштую гарячий сулугуні, а маленьку теплу крихту непомітно опускаю просто перед вусами рудого кота.",
            "I gallantly snap off a crisp golden corner of the Adjaruli cheese boat, savor the molten sulguni, and discreetly lower a warm morsel right before the orange tabby's whiskers."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Ніно розцвітає, коли розтоплений сир тягнеться за скоринкою, а товариш Шредінгер громово муркоче біля мого чобота: «Їж на здоров'я, батоно Петре! Поки я біля печі — голодним чи сумним у цьому монастирі не буде ніхто!»",
            "Nino glows with pride as melted cheese stretches from the crust and Comrade Schrödinger purrs thunderously against my boot: \"Eat well, Batono Petro! While I guard the ovens, nobody in this monastery goes cold or hungry!\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Прихована спокуса", "Reluctant Confiscation"), emote: "😳" } },
          speaker: "valeria",
          text: L(
            "Коли Ніно простягає загорнутий у пергамент човник і майорові Вороновій «на предмет хімічної експертизи тіста», Валерія суворо хмурить брови... але згортає пакунок у кишеню шинелі без жодного штрафу.",
            "When Nino innocently offers a parchment-wrapped khachapuri to Major Voronova 'for forensic dough analysis,' Valeria frowns fiercely—yet tucks the warm parcel into her dark coat pocket without writing a single citation."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Стратегічне схвалення", "Strategic Approval"),
          text: L(
            "Кахетинська дипломатія щойно виграла нам перший спокійний тиждень на Об'єкті-404.",
            "Kakhetian culinary diplomacy has just won us our first peaceful week inside Object-404."
          )
        }
      ],
      next: "week_weekday_hub"
    },

    prologue_circle_chalk: {
      bg: "lab",
      music: "comedy",
      lines: () => [
        {
          stage: { left: { char: "lev", mood: L("Мудрий прижмур", "Gentle Amusement"), emote: "📐" }, center: { char: "gena", mood: L("Гордий рум'янець!", "Flushed & Eager!"), emote: "🔥" } },
          text: L(
            "Легким рухом зап'ястка я підкидаю свіжий білий брусок крейди дугою через пів зали — прямісінько до рук нетерплячого аспіранта.",
            "With an unhurried flick of the wrist, I arc a fresh white stick of chalk halfway across the nave straight toward our impatient young aspirant."
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена на льоту ловить крейду обома долонями, шаріючись від несподіваної довіри: «Побачите, професоре Болбочан — я не підведу! До вечірньої перевірки матимете три сторінки без жодної похибки!»",
            "Gena snatches the chalk mid-air with both hands, ears turning pink with unexpected pride: \"Watch me, Professor Bolbochan—I won't let you down! Three clean pages before evening roll call!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Професор Бергер тихо шепоче мені за ліктем: «Дякую, Петре Миколайовичу. Хлопцеві потрібна тверда рука — і добре слово, якому можна вірити».",
            "Professor Berger murmurs quietly beside my elbow: \"Thank you, Petro Mykolaiovych. The boy needs a steady hand—and a kind word he can trust.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Наставницький спокій", "Mentor's Calm"),
          text: L(
            "Під стукіт крейди, тихе булькання важкої води й муркотіння кота на теплих лампах розпочинається наша перша осіння зміна.",
            "To the tap of chalk on slate, the soft hum of heavy water, and an orange cat purring across warm vacuum tubes, our first autumn shift begins."
          )
        }
      ],
      next: "week_weekday_hub"
    }
  });
})();
