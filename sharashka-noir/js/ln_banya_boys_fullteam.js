(function () {
  "use strict";
  const L = typeof window.L === "function"
    ? window.L
    : (uk, en) => (window.LANG === "uk" ? uk : en);

  if (window.STORY_UK) {
    [
      "banya_boys_1", "banya_boys_1_steam", "banya_boys_1_oath", "banya_boys_1_liniment",
      "banya_boys_2", "banya_boys_2_waiver", "banya_boys_2_hospitality", "banya_boys_2_ballad"
    ].forEach((k) => { delete window.STORY_UK[k]; });
  }

  window.STORY_SCENES = window.STORY_SCENES || {};
  Object.assign(window.STORY_SCENES, {
    banya_boys_1: {
      chapter: () => L("Лазня з хлопцями I: Братство березового віника", "Banya With the Boys I: Brotherhood of the Birch Venik"),
      bg: "banya",
      music: "comedy",
      note: "dnipro_blackcoats",
      lines: () => [
        {
          bg: "banya",
          music: "comedy",
          stage: { left: { char: "taras" }, center: { char: "bolbochan" }, right: { char: "bubnov" } },
          text: L(
            "Суботній вечір нарешті відчинив двері монастирської рубленої лазні. Уся чоловіча сімка лабораторії тісно й весело розмістилася на гарячих осикових полицях, поки чавунна піч гуділа вишневим жаром.",
            "Saturday dusk finally unlocked the timber bathhouse behind the monastery walls. All seven men of the laboratory squeezed onto the hot aspen tiers together while the cast-iron stove roared cherry-red."
          )
        },
        {
          speaker: "taras",
          cg: "cg_banya_boys",
          item: "venik",
          stage: { left: { char: "taras" }, center: { char: "bolbochan" }, right: { char: "ostap" } },
          text: L(
            "«Ну, панове науковці, тримайте шапки!» — старшина Тарас Чумак змахнув парою срібнолистих полтавських віників і хлюпнув на розпечене каміння ківш темного хлібного квасу, піднімаючи густий духмяний пар до ста п'яти градусів.",
            "'Hold fast to your felt hats, gentlemen scholars!' Starshina Taras Chumak flourished twin Poltava silver-birch veniki and splashed a ladle of dark bread kvass onto the white-hot stones, sending fragrant rye steam soaring to 105°C."
          )
        },
        {
          speaker: "bolbochan",
          cg: "cg_banya_boys",
          stage: { left: { char: "taras" }, center: { char: "bolbochan" }, right: { char: "lev" } },
          text: L(
            "Петро поправив повстяний ковпак із буковинською гідністю: «Благородний пар, старшино! При ста п'яти градусах із людини випаровуються всі міністерські циркуляри й залишається сама чиста совість».",
            "Petro adjusted his conical felt banya hat with Bukovynian poise: 'Noble steam, Starshina! At a hundred and five degrees every ministerial circular evaporates out of a man, leaving nothing behind save clean conscience.'"
          )
        },
        {
          speaker: "rajesh",
          cg: "cg_banya_boys",
          stage: { left: { char: "rajesh" }, center: { char: "bolbochan" }, right: { char: "gena" } },
          text: L(
            "Двометровий доктор Раджеш Чаттерджі блаженно розправив плечі в березовому тумані й підняв пінистий дерев'яний кухоль квасу: «О, друзі, яка розкіш! Цей уральський пар — точнісінько як рідна Калькутта в серпні за пів години до великого мусону!»",
            "Six-foot-three Dr. Rajesh Chatterjee stretched his broad shoulders through the birch mist and raised a foaming wooden mug of kvass with a radiant grin: 'Oh, my friends, sheer bliss! This 105°C Ural steam feels just like Calcutta in August half an hour before the monsoon breaks!'"
          )
        },
        {
          speaker: "gena",
          cg: "cg_banya_boys",
          stage: { left: { char: "gena" }, center: { char: "taras" }, right: { char: "rajesh" } },
          text: L(
            "На найвищій полиці поруч із Тарасом і Петром двадцятитрирічний русявий аспірант Гена П'ятаков сидів струнко, мов курсант: вуха йому пашіли буряковим жаром, але він уперто хрипів: «Та де ж тут спека... цілком кімнатна температура!»",
            "Perched up on the top plank beside Taras and Petro, twenty-three-year-old sandy-haired Gena Pyatakov sat ramrod-straight; both ears glowed crimson as stove coals, yet he croaked defiantly, 'Hot? Nonsense—barely room temperature up here!'"
          )
        },
        {
          speaker: "lev",
          cg: "cg_banya_boys",
          stage: { left: { char: "lev" }, center: { char: "gena" }, right: { char: "bolbochan" } },
          text: L(
            "Професор Лев Соломонович Бергер лагідно усміхнувся крізь геть запітнілі окуляри, покручуючи в руках дерев'яний черпак: «За законами термодинаміки, Геночко, ваші вуха вже світяться у видимому спектрі, зате для людської душі тут найменша ентропія за весь тиждень».",
            "Prof. Lev Solomonovych Berger smiled serenely behind hopelessly fogged spectacles, cradling a wooden ladle: 'By thermodynamic law, dear Gena, your ears are already radiating in the visible spectrum—yet nowhere inside our wire fence is entropy kinder to the human soul.'"
          )
        },
        {
          speaker: "bubnov",
          cg: "cg_banya_boys",
          stage: { left: { char: "bubnov" }, center: { char: "ostap" }, right: { char: "taras" } },
          text: L(
            "Рум'янощокий лисий Семен «Балаганов» Бубнов хвацько витер маківку вишитим рушником: «Геройський хлопець наш П'ятаков! А в передбаннику в снігу на вас уже чекає моя трилітрова банка хрустких огірочків із часником та кропом!»",
            "Rosy-cheeked, gleamingly bald Semyon 'Balaganov' Bubnov swabbed his brow with an embroidered towel: 'Attaboy, Pyatakov! And chilling out in the vestibule snowbox I have a three-liter jar of crisp garlic-dill pickles waiting to reward the survivors!'"
          )
        },
        {
          speaker: "ostap",
          cg: "cg_banya_boys",
          music: "cossack",
          note: "dnipro_blackcoats",
          stage: { left: { char: "ostap" }, center: { char: "taras" }, right: { char: "bolbochan" } },
          text: L(
            "Професор Остап підвівся крізь клуби пари, наче на сцені харківського «Березоля», і громовим баритоном продекламував Котляревського: «Еней був парубок моторний і хлопець хоть куди козак!» — прирівнявши їхню сімку до незламного братства дніпровських чорношличників.",
            "Prof. Ostap rose dramatically through the rolling vapor as if treading Kharkiv's Berezil stage, booming Kotliarevsky's Eneida—'Aeneas was a nimble lad and every inch a Cossack bold!'—and likening their seven-man circle to the iron brotherhood of the Dnipro Blackcoats."
          )
        },
        {
          speaker: "taras",
          stage: { left: { char: "taras" }, center: { char: "gena" }, right: { char: "bolbochan" } },
          text: L(
            "Чумак пустив у хід обидва березові віники — швах-швах-швах! Гарячий листовий вихор пройшовся по плечах Петра, широкій спині усміхненого Раджеша й впертих лопатках Гени, виганяючи з кісток уральську стужу й лабораторну втому.",
            "Chumak set both silver-birch veniki drumming in rhythm—shvakh-shvakh-shvakh! Fragrant waves of scorching leaf-heat swept across Petro's shoulders, Rajesh's broad back, and Gena's stubbornly squared scapulae, driving winter frost clean out of their marrow."
          )
        },
        {
          bg: "monastery_winter",
          stage: { left: { char: "taras" }, center: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "На громовий клич Тараса — «А тепер, браття, гуртом у замет!» — дубові двері розчахнулися навстіж, і всі семеро розпашілих чоловіків вибігли просто під зоряне небо й засніжені бані монастиря, пірнаючи в пухку незайману кучугуру!",
            "At Taras's thunderous cry—'Into the drift together, brothers!'—the oak door flew open and all seven steaming men charged out beneath the starry winter sky and snow-crowned monastery domes, plunging headlong into a waist-deep powder snowbank!"
          )
        },
        {
          bg: "monastery_winter",
          speaker: "rajesh",
          stage: { left: { char: "rajesh" }, center: { char: "gena" }, right: { char: "bubnov" } },
          text: L(
            "Сім стовпів срібної пари здійнялися до самого Оріона! Раджеш випірнув зі снігу з дитячим реготом, Гена загорлав на весь зимовий двір від крижаного захвату, а Бубнов завзято розтирав снігом свою рожеву лисину.",
            "Seven pillars of silver vapor billowed straight toward Orion! Rajesh burst up from the snowbank laughing with boyish exhilaration, Gena let out a triumphant howl at the sub-zero shock, and Bubnov briskly scrubbed clean powder over his rosy bald dome."
          )
        },
        {
          bg: "monastery_winter",
          speaker: "ostap",
          effects: { dignity: 10 },
          stage: { left: { char: "ostap" }, center: { char: "bolbochan" }, right: { char: "lev" } },
          text: L(
            "Коли Петро вийшов із кучугури, обтрушуючи іній із повстяної шапки, Остап аж закляк на півслові: «Свята Полтаво, Леве Соломоновичу, погляньте! Навіть після ста п'яти градусів і замету вуса доктора Болбочана зберегли стовідсоткову геометричну симетрію!»",
            "When Petro stepped from the drift brushing frost from his felt cap, Ostap froze mid-verse: 'Holy Poltava, Lev Solomonovych, behold! Even after 105°C steam and a four-foot snowbank, Dr. Bolbochan's beeswaxed mustache has retained 100% geometric symmetry!'"
          )
        },
        {
          bg: "monastery_winter",
          speaker: "lev",
          stage: { left: { char: "lev" }, center: { char: "bolbochan" }, right: { char: "ostap" } },
          text: L(
            "Лев Бергер урочисто протер скельця окулярів і схилив голову: «Фундаментальна світова константа, колеги. Жоден фазовий перехід від перегрітої пари до кристалічного льоду не здатен похитнути буковинський віск бодай на пів міліметра».",
            "Lev Berger wiped his spectacles clear and inclined his head in scientific awe: 'A fundamental constant of nature, colleagues. Neither superheated vapor nor crystalline ice can deflect Bukovynian beeswax by half a millimeter.'"
          )
        },
        {
          bg: "banya",
          music: "bukovyna_hearth",
          stage: { left: { char: "taras" }, center: { char: "bubnov" }, right: { char: "bolbochan" } },
          text: L(
            "Пружні, легкі й немов заново народжені, усі семеро повернулися до теплого кедрового передбанника, обгорнувшись сухими лляними простирадлами довкола чисто вискобленого соснового столу.",
            "Tingling from crown to heel as though newly forged, all seven comrades trooped back into the warm cedar predbannik, wrapping dry linen sheets around their shoulders beside the scrubbed pine trestle table."
          )
        },
        {
          bg: "banya",
          speaker: "taras",
          item: "salo",
          effects: { battalion: 18, rubles: 15 },
          stage: { left: { char: "taras" }, center: { char: "bubnov" }, right: { char: "bolbochan" } },
          text: L(
            "Із побожною тишею Чумак розгорнув вощений папір, відкриваючи білосніжне полтавське сало завтовшки в чотири пальці, пересипане товченим зимовим часником, чорним перцем і лавровим листом, та нарізав прозорі скибки на житній хліб.",
            "With reverent ceremony Chumak unwrapped oiled parchment to reveal snow-white Poltava salo four fingers thick, cured with crushed winter garlic, cracked black pepper, and bay leaf, slicing translucent slabs onto dark monastery rye."
          )
        },
        {
          bg: "banya",
          speaker: "bubnov",
          stage: { left: { char: "bubnov" }, center: { char: "taras" }, right: { char: "ostap" } },
          text: L(
            "Тої ж миті Бубнов урочисто гупнув на стіл свою трилітрову банку смарагдових малосольних огірків із хроном і смородиновим листом. Перший дзвінкий хрускіт під полтавське сало змусив Остапа замружитися від чистого щастя!",
            "Right on cue Bubnov thumped down his prized three-liter glass jar of emerald garlic-dill pickles steeped with horseradish and currant leaf. The first crisp crunch beside Poltava salo made Ostap close his eyes in sheer poetic rapture!"
          )
        },
        {
          bg: "banya",
          speaker: "rajesh",
          stage: { left: { char: "rajesh" }, center: { char: "lev" }, right: { char: "gena" } },
          text: L(
            "Раджеш розлив із мідного чайника власний духмяний настій зі свіжого імбиру, сушеної лісової м'яти й дрібки кардамону, подаючи перші паруючі кухлі Леву Соломоновичу та Гені: «Бенгальський вогонь до полтавського сала — найкраща дружба народів!»",
            "Rajesh poured steaming tin cups from a copper kettle he had steeped on the stove corner—a bright infusion of ginger root, wild mint, and cardamom—handing the first mugs to Lev and Gena: 'Bengali warmth beside Poltava salo—true solidarity of peoples!'"
          )
        },
        {
          bg: "banya",
          music: "tender",
          speaker: "gena",
          stage: { left: { char: "gena" }, center: { char: "lev" }, right: { char: "bolbochan" } },
          text: L(
            "Вуха Гени нарешті охололи з пурпурових до рожевих. Юнак обвів поглядом усе коло — Петра, Тараса, Остапа, Лева, Раджеша, Семена — і тихо мовив: «В інституті кожен боявся власної тіні... Я й не знав, що дорослі вчені під вартою можуть триматися один за одного, як рідні брати».",
            "His ears finally cooling from scarlet to healthy pink, young Gena looked around the lantern-lit circle—Petro, Taras, Ostap, Lev, Rajesh, Semyon—and said quietly, 'At the institute everyone feared his own shadow... I never knew scholars under guard could stand together like real brothers.'"
          )
        },
        {
          bg: "banya",
          speaker: "lev",
          stage: { left: { char: "lev" }, center: { char: "rajesh" }, right: { char: "taras" } },
          text: L(
            "Лев Соломонович м'яко цокнувся кухлем імбирно-м'ятного чаю об дубовий кухоль Чумака й чашку Раджеша: «Колючий дріт і вишки належать відомству, хлопчику мій. А чесний стіл без донощиків належить вільним людям».",
            "Lev Solomonovych gently clinked his tin cup of ginger-mint tea against Chumak's oak kvass tankard and Rajesh's mug: 'Barbed wire and watchtowers belong to the Ministry, my boy. An honest table without informants belongs to free men.'"
          )
        },
        {
          bg: "banya",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, center: { char: "taras" }, right: { char: "gena" } },
          text: L(
            "Петро торкнувся бездоганного кінчика вуса й підвів кухоль над житнім хлібом, часниковим салом і хрусткими огірками. Піч ще дихала жаром, і всі шестеро побратимів чекали його слова — як увінчати цей братський вечір.",
            "Petro smoothed one impeccable tip of his mustache and raised his mug above the dark rye, garlic salo, and crisp dill pickles. The stove embers still glowed deep crimson, and all six brothers-in-steam awaited his word to crown the night."
          )
        }
      ],
      choices: () => [
        {
          text: L("Оголосити чемпіонський другий захід на верхній полиці разом із Тарасом, Раджешем і відважним Геною", "Call a Championship Second Heat on the top plank alongside Taras, Rajesh, and brave young Gena"),
          label: L("Оголосити чемпіонський другий захід на верхній полиці разом із Тарасом, Раджешем і відважним Геною", "Call a Championship Second Heat on the top plank alongside Taras, Rajesh, and brave young Gena"),
          effects: { affection: { gena: 4, rajesh: 4 }, battalion: 8, dignity: 8, rubles: 5 },
          next: "banya_boys_1_steam"
        },
        {
          text: L("Скласти тиху братську присягу сімох над житнім хлібом, імбирним чаєм і рядками Котляревського", "Swear an unspoken seven-man brotherhood oath over dark rye, ginger tea, and Kotliarevsky's verses"),
          label: L("Скласти тиху братську присягу сімох над житнім хлібом, імбирним чаєм і рядками Котляревського", "Swear an unspoken seven-man brotherhood oath over dark rye, ginger tea, and Kotliarevsky's verses"),
          effects: { samizdat: 2, battalion: 6, suspicion: -4, affection: { rajesh: 4, gena: 4 } },
          next: "banya_boys_1_oath"
        },
        {
          text: L("Приготувати буковинську мазь із березових бруньок та живиці для натруджених спин і рук усієї сімки", "Compound Petro's Bukovynian birch-bud and pine-resin liniment for all seven comrades' aching backs"),
          label: L("Приготувати буковинську мазь із березових бруньок та живиці для натруджених спин і рук усієї сімки", "Compound Petro's Bukovynian birch-bud and pine-resin liniment for all seven comrades' aching backs"),
          effects: { battalion: 10, bimba: 3, affection: { gena: 3, rajesh: 3 } },
          next: "banya_boys_1_liniment"
        }
      ]
    },

    banya_boys_1_steam: {
      chapter: () => L("Другий пар: Посвята верхньої полиці", "The Second Heat: Initiation of the Top Shelf"),
      bg: "banya",
      music: "cossack",
      lines: () => [
        {
          bg: "banya",
          music: "cossack",
          cg: "cg_banya_boys",
          item: "venik",
          speaker: "bolbochan",
          stage: { left: { char: "taras" }, center: { char: "bolbochan" }, right: { char: "gena" } },
          text: L(
            "«Хто на другу хвилю — за мною на горішній поміст!» Тарас піддав на каміння м'ятного квасу, а Гена, зціпивши зуби, без вагань видряпався слідом за Петром і сяючим Раджешем у самісіньке пекло під стелею.",
            "'Second wave—follow me to the upper roost!' Taras splashed mint-laced kvass across the stones, and Gena set his jaw and climbed straight back up beside Petro and beaming Rajesh into the scorching cloud beneath the rafters."
          )
        },
        {
          speaker: "rajesh",
          cg: "cg_banya_boys",
          stage: { left: { char: "rajesh" }, center: { char: "gena" }, right: { char: "bubnov" } },
          text: L(
            "Раджеш прикрив Гені потилицю прохолодним березовим пучком: «Дихай крізь листя повільно, брате Гено, як йог у серпневій Калькутті!» — поки знизу Бубнов завзято наганяв кедрове повітря рушником.",
            "Rajesh pressed a cool wet birch cluster behind Gena's neck: 'Breathe slow through the leaves, Brother Gena, like a Calcutta river boatman before the storm!'—while Bubnov energetically fanned cedar air upward from below."
          )
        },
        {
          speaker: "lev",
          stage: { left: { char: "lev" }, center: { char: "ostap" }, right: { char: "taras" } },
          text: L(
            "З середньої лави Лев Соломонович рахував секунди за пульсом, а Остап відбивав гекзаметри «Енеїди» — і П'ятаков чесно витримав усі три хвилини полтавського віникового грому, не відступивши ні на вершок!",
            "From the middle bench Lev Solomonovych timed the heat by his wrist-pulse while Ostap chanted Eneida hexameters—and young Pyatakov endured a full three-minute Poltava birch drumroll without yielding an inch!"
          )
        },
        {
          speaker: "taras",
          stage: { left: { char: "taras" }, center: { char: "gena" }, right: { char: "bubnov" } },
          text: L(
            "«Оце козак! Прийнятий у старшинську сотню верхньої полиці!» — прогудів Чумак, плеснувши сяючого Гену по плечу, а Семен урочисто видав чемпіонові найбільший хрусткий огірок і повний кухоль крижаного квасу.",
            "'Now there sits a real Cossack—inducted into the Senior Squadron of the Top Plank!' boomed Chumak, clapping a glowing Gena on the shoulder as Semyon awarded the champion his largest garlic pickle and a frosty tankard of kvass."
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, center: { char: "rajesh" }, right: { char: "lev" } },
          text: L(
            "Петро підняв тост за загартовану сімку: назад до бараків вони крокували крізь морозну ніч із легкими легенями, рівними спинами й братством, якого не візьме жодна стужа.",
            "Petro raised the closing toast to their tempered seven: they marched back through the sub-zero night with lungs like bellows, straight spines, and a brotherhood no Ural winter could crack."
          )
        }
      ],
      next: "week_after_quest"
    },

    banya_boys_1_oath: {
      chapter: () => L("Клятва в передбаннику", "The Predbannik Compact"),
      bg: "banya",
      music: "tender",
      lines: () => [
        {
          bg: "banya",
          music: "tender",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, center: { char: "lev" }, right: { char: "taras" } },
          text: L(
            "Петро стишив голос так, щоб його перекривало сичання пічного каміння: «У цих стінах немає ні звань, ні наглядачів. Є семеро людей честі — тож дамо слово ніколи не лишати свого наодинці з бідою».",
            "Petro lowered his voice beneath the steady hiss of the stove stones: 'Inside this steam room there are neither ranks nor wardens—only seven men of conscience. Let us pledge never to leave one of our own alone in trouble.'"
          )
        },
        {
          speaker: "ostap",
          stage: { left: { char: "ostap" }, center: { char: "lev" }, right: { char: "taras" } },
          text: L(
            "Остап напам'ять прошепотів заборонену харківську строфу про вірність у темну заметіль, а Лев Соломонович мовчки поклав долоню на соснову стільницю поруч зі шрамованим кулаком Чумака.",
            "Ostap recited from memory an unpublished Kharkiv stanza on fidelity through dark blizzards, while Lev Solomonovych quietly laid his palm flat upon the pine boards beside Chumak's mortar-scarred knuckles."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "rajesh" }, center: { char: "gena" }, right: { char: "bolbochan" } },
          text: L(
            "Раджеш накрив їхні руки своєю широкою долонею, згадавши студентське братство в Калькутті, а Гена тремтячим, але твердим голосом пообіцяв, що жоден слідчий ніколи не витягне з нього кривого слова проти товаришів.",
            "Rajesh laid his broad dark palm atop theirs, recalling student solidarity along the Hooghly, and young Gena vowed in a steady whisper that no interrogator on earth would ever pry a crooked word against a colleague from him."
          )
        },
        {
          speaker: "bubnov",
          item: "salo",
          stage: { left: { char: "bubnov" }, center: { char: "taras" }, right: { char: "ostap" } },
          text: L(
            "Семен Бубнов без зайвого пафосу поклав сьому руку зверху й скріпив угоду по-народному: пустив по колу окраєць житнього хліба зі скибкою полтавського сала та часниковим огірком — кожному з сімох по черзі.",
            "Without grand speeches Semyon Bubnov placed the seventh hand atop the pile and sealed the pact the old way—passing one loaf of dark rye crowned with Poltava salo and garlic pickle clockwise to all seven men in turn."
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, center: { char: "lev" }, right: { char: "gena" } },
          text: L(
            "Жодного паперу, жодного підпису — лише сім пар спокійних очей у світлі ліхтаря, які від цього вечора знали напевно, кому можна довірити спину.",
            "Not a scrap of paper, not an ink signature—only seven pairs of steady eyes in the lantern glow who knew from that night onward exactly whom they could trust at their back."
          )
        }
      ],
      next: "week_after_quest"
    },

    banya_boys_1_liniment: {
      chapter: () => L("Буковинський бальзам семи братів", "Bukovynian Balsam of the Seven"),
      bg: "banya",
      music: "bukovyna_hearth",
      lines: () => [
        {
          bg: "banya",
          music: "bukovyna_hearth",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, center: { char: "taras" }, right: { char: "lev" } },
          text: L(
            "Петро розгорнув на теплій лаві дорожній аптекарський згорток і розтер у глиняній мисці запарені березові бруньки з ялицевою живицею, бджолиним воском та краплею камфорного спирту.",
            "Petro unrolled his leather apothecary kit across the warm bench, mulling steeped silver-birch buds with fir resin, clean beeswax, and a measured drop of camphor spirit inside an earthenware bowl."
          )
        },
        {
          speaker: "taras",
          stage: { left: { char: "taras" }, center: { char: "bolbochan" }, right: { char: "bubnov" } },
          text: L(
            "Тарас втер духмяну карпатську мазь у давній осколковий шрам на плечі й аж присвиснув: «Оце руки в нашого доктора! Суглоб відпустило швидше, ніж після полкового лазарету!»",
            "Taras worked the pine-fragrant Carpathian balm into the old shrapnel scar across his shoulder and whistled low: 'Golden hands on our doctor! That joint loosened faster than in a regimental infirmary!'"
          )
        },
        {
          speaker: "bubnov",
          stage: { left: { char: "bubnov" }, center: { char: "lev" }, right: { char: "ostap" } },
          text: L(
            "Лев Соломонович та Остап розігріли бальзамом зведені від крейди й морозу пальці, а Бубнов миттю оцінив комерційний потенціал: «Докторе, та за пів літра такого еліксиру московський інтендант віддасть валянки!»",
            "Lev Solomonovych and Ostap massaged the warming liniment into fingers stiffened by frost and chalk dust, while Bubnov immediately appraised the market value: 'Doctor, a Moscow quartermaster would trade felt boots for half a jar of this elixir!'"
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "rajesh" }, center: { char: "gena" }, right: { char: "bolbochan" } },
          text: L(
            "Раджеш із захватом упізнав спорідненість камфори й хвої з аюрведичними натираннями калькуттських атлетів і допоміг Петрові розім'яти затерплу над кресленнями шию молодого Гени.",
            "Rajesh delightedly recognized the kinship between camphor-pine resin and Ayurvedic liniments used by Calcutta cricket bowlers, helping Petro knead the drafting-table cramps clean out of young Gena's neck."
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, center: { char: "taras" }, right: { char: "gena" } },
          text: L(
            "Замість казенного карболового мила вся сімка пахла гірським смерековим лісом і березовим листом, повертаючись із лазні бадьорою ходою до нового робочого тижня.",
            "Smelling of highland fir forest and silver birch instead of prison carbolic soap, all seven comrades buttoned their greatcoats and strode briskly back toward the week ahead."
          )
        }
      ],
      next: "week_after_quest"
    },

    banya_boys_2: {
      chapter: () => L("Лазня з хлопцями II: Сандунівський ревізор і полтавський пар", "Banya With the Boys II: The Sanduny Envoy and Poltava Steam"),
      bg: "banya",
      music: "comedy",
      lines: () => [
        {
          bg: "banya",
          music: "comedy",
          stage: { left: { char: "taras" }, center: { char: "bolbochan" }, right: { char: "bubnov" } },
          text: L(
            "Наступної суботи вся дружна сімка знову зібралася в натопленій лазні: Тарас сортував свіжі березові віники, Бубнов виставляв банку огірків, Раджеш заварював імбир, а Лев, Остап, Гена й Петро вже грілися на лавах — аж раптом двері грюкнули від чобота!",
            "The following Saturday all seven comrades had just settled into the heated bathhouse—Taras sorting birch veniki, Bubnov setting out pickles, Rajesh steeping ginger, Lev, Ostap, Gena, and Petro wrapped in linen—when a heavy boot kicked open the door!"
          )
        },
        {
          speaker: "krutov",
          music: "crisis",
          stage: { left: { char: "krutov" }, center: { char: "bolbochan" }, right: { char: "taras" } },
          text: L(
            "На порозі в махровому халаті з монограмою виріс московський уповноважений академік Крутов і гидливо скривився: «Тіснувато живете! Я реквізую парилку на годину — хочу перевірити, чи знають на периферії справжній столичний пар!»",
            "Framed in the doorway in a monogrammed terrycloth robe stood pompous Moscow envoy Academician Krutov, wrinkling his nose: 'Cramped quarters! I am requisitioning this steam room to see whether the provinces know anything of real metropolitan heat!'"
          )
        },
        {
          speaker: "krutov",
          stage: { left: { char: "krutov" }, center: { char: "ostap" }, right: { char: "rajesh" } },
          text: L(
            "Обвівши зверхнім поглядом усіх сімох — Петра, Тараса, Остапа, Лева, височенного Раджеша, юного Гену й лисого Семена, — Крутов пихато пирхнув: «У московських урядових Сандунах ми беремо такий жар, від якого ваші провінційні шлунки й спини миттю б скрутилися!»",
            "Sweeping a condescending gaze across all seven men—Petro, Taras, Ostap, Lev, towering Rajesh, young Gena, and bald Semyon—Krutov sneered, 'In Moscow's VIP Sanduny marble cabinets we take heat that would fold your soft provincial stomachs in two minutes!'"
          )
        },
        {
          speaker: "taras",
          stage: { left: { char: "taras" }, center: { char: "bolbochan" }, right: { char: "gena" } },
          text: L(
            "Жовна Тараса заграли під вусами, Гена стиснув кулаки, а Бубнов примружив око — та Петро одним ледь помітним буковинським кивком зупинив усіх сімох, миттєво запускаючи безмовну братську спецоперацію.",
            "Taras's jaw clenched beneath his mustache, Gena balled his fists, and Bubnov narrowed one eye—until Petro caught every comrade's gaze with a microscopic Bukovynian nod, launching a seamless seven-man sting on the spot."
          )
        },
        {
          speaker: "bolbochan",
          music: "comedy",
          stage: { left: { char: "bolbochan" }, center: { char: "krutov" }, right: { char: "ostap" } },
          text: L(
            "Петро схилив голову з оксамитовою чернівецькою учтивістю: «Куди вже нашим скромним організмам до сандунівських титанів, товаришу академіку! Благаємо посісти почесний Четвертий підстельовий ярус — так званий Комісарський Трон!»",
            "Petro bowed with velvet Chernivtsi courtesy: 'How could our humble organisms compare to titans of the Sanduny, Comrade Academician! Pray claim our supreme seat of honor—the Fourth-Tier Ceiling Throne right beneath the pine rafters!'"
          )
        },
        {
          speaker: "ostap",
          stage: { left: { char: "ostap" }, center: { char: "krutov" }, right: { char: "lev" } },
          text: L(
            "Остап театрально притис руки до грудей: «Від часів полтавських полковників ніхто з нашої сімки не наважувався піднятися на четверту дошку! Лише загартований у мармурових Сандунах велет здатен усидіти під самим сволоком!»",
            "Ostap clasped both hands to his chest in theatrical awe: 'Not one of our seven has dared ascend the Fourth Plank all winter! Only an envoy tempered in VIP Sanduny marble could sit enthroned right under the ridge-beam!'"
          )
        },
        {
          speaker: "lev",
          stage: { left: { char: "lev" }, center: { char: "krutov" }, right: { char: "gena" } },
          text: L(
            "Професор Лев Бергер із крижаною академічною серйозністю поправив запітнілі окуляри: «Справді, за рівнянням конвекції Фур'є градієнт ентальпії біля стелі перевищує нижні полиці на сорок два відсотки — режим суто для президії Академії наук».",
            "Prof. Lev Berger pushed up his fogged spectacles with utter academic deadpan: 'Indeed, by Fourier's convective boundary equation, the ceiling enthalpy gradient exceeds lower-bench norms by forty-two percent—strictly reserved for Academy Presidium physiology.'"
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "gena" }, center: { char: "lev" }, right: { char: "krutov" } },
          text: L(
            "Двадцятитрирічний Гена миттєво підхопив гру й з удаваним трепетом додав: «За моїм інтегралом, товаришу академіку, простий провінційний аспірант випарувався б там за пів хвилини! Покажіть нам високий московський клас!»",
            "Twenty-three-year-old Gena caught the pass without blinking, stammering in wide-eyed reverence: 'By my integration, Comrade Academician, a mere provincial aspirant would vaporize up there in thirty seconds! Please demonstrate Moscow mastery!'"
          )
        },
        {
          speaker: "krutov",
          stage: { left: { char: "krutov" }, center: { char: "bolbochan" }, right: { char: "taras" } },
          text: L(
            "Надувшись, мов індик на ярмарку, Крутов зверхньо хмикнув — «Учіться, периферія, поки я живий!» — і, крекчучи, видерся на самісіньку розпечену підстельову полицю, де аж смола шкварчала в колодах.",
            "Swelling like a prize gobbler at a county fair, Krutov snorted—'Watch and take notes, provincials!'—and grunted his pink bulk all the way up onto the scorching ceiling plank where pine resin hissed in the rafters."
          )
        },
        {
          speaker: "rajesh",
          cg: "cg_banya_boys",
          stage: { left: { char: "rajesh" }, center: { char: "krutov" }, right: { char: "bolbochan" } },
          text: L(
            "Коли стрілка термометра перевалила за сто п'ятнадцять градусів, двометровий Раджеш сяюче потягнувся на середній лаві з кухлем у руці: «Яка лагідна калькуттська прохолода, академіку! Нагадує квітневий ранок над Гангом — мабуть, вам там угорі ще прохолодно?»",
            "As the thermometer needle crept past 115°C, six-foot-three Rajesh stretched blissfully on the middle tier with his wooden mug: 'What mild Calcutta warmth, Academician! Just like a gentle April breeze off the Hooghly—surely you find it chilly up there?'"
          )
        },
        {
          speaker: "bubnov",
          cg: "cg_banya_boys",
          music: "cossack",
          stage: { left: { char: "bubnov" }, center: { char: "taras" }, right: { char: "bolbochan" } },
          text: L(
            "Лисий Семен «Балаганов» Бубнов із янгольською усмішкою безшумно висунув з-під лави завітне дубове відро й передав Тарасові, шепнувши кутиком рота: «Полтавський артилерійський квас, старшино — подвійний евкаліпт і тертий монастирський хрін!»",
            "Beaming like a cherub, bald Semyon 'Balaganov' Bubnov silently slid a heavy oak bucket from beneath the bench into Taras's hands, whispering out of the corner of his mouth: 'The Poltava Artillery Kvass, Starshina—double eucalyptus oil and grated monastery horseradish!'"
          )
        },
        {
          speaker: "taras",
          cg: "cg_banya_boys",
          item: "venik",
          stage: { left: { char: "taras" }, center: { char: "krutov" }, right: { char: "ostap" } },
          text: L(
            "«Для дорогого столичного гостя — з усіх гармат!» — Чумак із розмаху хлюпнув два повні ковші евкаліптово-хрінового квасу на малинове каміння й двома березовими віниками погнав термоядерну хмару просто під стелю до Крутова!",
            "'A full-battery salute for our distinguished Moscow guest!' Chumak hurled two brimming ladles of eucalyptus-horseradish kvass onto the crimson boulders and whipped twin silver-birch veniki to drive a superheated thundercloud straight up into Krutov's rafters!"
          )
        },
        {
          speaker: "ostap",
          cg: "cg_banya_boys",
          stage: { left: { char: "ostap" }, center: { char: "rajesh" }, right: { char: "gena" } },
          text: L(
            "Під захистом прохолодного березового листя вся досвідчена сімка дихала рівно, Остап громовим голосом цитував пекло з «Енеїди», а Раджеш привітно гукнув угору: «Ну як, товаришу академіку, вже майже як у Сандунах?!»",
            "Breathing calmly through cool birch leaves below the inversion layer, all seven comrades held steady while Ostap boomed the inferno canto of Eneida and Rajesh called up cheerfully, 'Beginning to feel almost as warm as the Sanduny yet, Comrade Academician?!'"
          )
        },
        {
          speaker: "krutov",
          stage: { left: { char: "krutov" }, center: { char: "taras" }, right: { char: "bolbochan" } },
          text: L(
            "У хріново-евкаліптовій стратосфері Крутов миттєво став кольору вареного буряка, заверещав тонким фальцетом пробитого самовара — «Рятуйте! Хімічна атака! Вуха зварилися!» — і кулею вилетів крізь обидві лазневі двері назовні!",
            "Up in that horseradish-eucalyptus stratosphere Krutov turned the exact shade of boiled beetroot, squeaked like a punctured samovar—'Mercy! Chemical warfare! My ears are poached!'—and rocketed out through both bathhouse doors in a scarlet blur!"
          )
        },
        {
          bg: "monastery_winter",
          effects: { suspicion: -12, battalion: 15, rubles: 18 },
          stage: { left: { char: "taras" }, center: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Висипавши всією сімкою на поріг під зоряні зимові бані монастиря, друзі побачили незабутню картину: академік Крутов описав у місячному сяйві балістичну дугу й стрімголов встромився в чотириступневий замет — лише дві рожеві п'яти бадьоро крутили педалі в небі!",
            "Crowding the doorway all seven abreast beneath the starry sky and snow-domed monastery towers, the comrades witnessed ballistic perfection: Academician Krutov arced through the moonlight headfirst into a four-foot snowdrift—leaving only two pink heels pedaling frantically at the stars!"
          )
        },
        {
          bg: "monastery_winter",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, center: { char: "lev" }, right: { char: "bubnov" } },
          text: L(
            "Петро неквапно вийшов на мороз із кожухом, поправив свої стовідсотково симетричні вуса й разом із Тарасом витяг відхеканого ревізора зі снігу, поки Бубнов чемно подавав йому загублені капці.",
            "Petro stepped calmly out with a sheepskin coat, smoothed his still-100%-symmetric mustache, and helped Taras haul the wheezing envoy upright out of the powder while Bubnov solicitously returned his lost monogrammed slippers."
          )
        },
        {
          bg: "monastery_winter",
          speaker: "krutov",
          stage: { left: { char: "krutov" }, center: { char: "bolbochan" }, right: { char: "bubnov" } },
          text: L(
            "Цокотячи зубами у двох кожухах, геть приборканий Крутов пробелькотів щось про «аномальну уральську геотермію», сунув Семенові преміальні на дрова за лікарську таємницю щодо його польоту в замет і дрібним підтюпцем чкурнув до гостьового флігеля!",
            "Teeth chattering inside two coats, a thoroughly humbled Krutov mumbled about 'anomalous Ural geothermal pressure,' pressed hush-money for bathhouse firewood into Semyon's palm so the guardhouse would never hear of his snowdrift dive, and scurried off to the guest wing!"
          )
        },
        {
          bg: "banya",
          music: "bukovyna_hearth",
          speaker: "taras",
          item: "salo",
          stage: { left: { char: "taras" }, center: { char: "bubnov" }, right: { char: "ostap" } },
          text: L(
            "Повернувшись до теплого передбанника, уся сімка вибухнула переможним реготом! На честь тріумфу Тарас розгорнув новий шмат білосніжного полтавського сала з часником у чотири пальці, а Бубнов відкоркував хрусткі малосольні огірки.",
            "Back inside the glowing cedar predbannik all seven comrades erupted into triumphant laughter! To honor the victory Taras unwrapped a fresh four-finger slab of snow-white Poltava garlic salo while Bubnov uncorked his three-liter jar of crisp dill pickles."
          )
        },
        {
          bg: "banya",
          speaker: "rajesh",
          stage: { left: { char: "rajesh" }, center: { char: "gena" }, right: { char: "lev" } },
          text: L(
            "Раджеш дзвінко цокнувся пінистими кухлями квасу з сяючим Геною та Левом Соломоновичем: «Блискучий інтеграл, колего П'ятаков!» — а Бергер усміхнувся, що злагоджена фізика сімох побратимів перемагає будь-яку пиху без жодного пострілу.",
            "Rajesh clinked foaming wooden mugs of bread kvass with a beaming Gena and Lev Solomonovych—'Brilliant integral, Colleague Pyatakov!'—while Berger chuckled that coordinated seven-body physics defeats ministerial arrogance without firing a shot."
          )
        },
        {
          bg: "banya",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, center: { char: "taras" }, right: { char: "ostap" } },
          text: L(
            "Петро підніс скибку житнього хліба з перлистим салом і зеленим кружальцем огірка, вітаючи всіх шістьох побратимів по пару. Лишалося вирішити, яким фінальним акордом закріпити Битву за Четверту Полицю!",
            "Petro raised a dark rye slice crowned with pearly salo and a crisp green pickle ring, saluting all six brothers-in-steam. Only one decision remained: how the seven victors should seal the Battle of the Fourth Plank before curfew!"
          )
        }
      ],
      choices: () => [
        {
          text: L("Скласти вишукану медично-бальнеологічну довідку для Крутова, щоб він підписав лабораторії бездоганний акт", "Draft a face-saving Medical Balneology Certificate so Krutov signs a spotless inspection report in relief"),
          label: L("Скласти вишукану медично-бальнеологічну довідку для Крутова, щоб він підписав лабораторії бездоганний акт", "Draft a face-saving Medical Balneology Certificate so Krutov signs a spotless inspection report in relief"),
          effects: { suspicion: -6, bimba: 4, dignity: 8 },
          next: "banya_boys_2_waiver"
        },
        {
          text: L("Послати Крутову гостинець із полтавським салом та імбирним чаєм і розділити братський бенкет на всіх сімох", "Send Krutov a peace-plate of Poltava salo and ginger tea while sharing out the victory feast among all seven"),
          label: L("Послати Крутову гостинець із полтавським салом та імбирним чаєм і розділити братський бенкет на всіх сімох", "Send Krutov a peace-plate of Poltava salo and ginger tea while sharing out the victory feast among all seven"),
          effects: { battalion: 8, rubles: 8, dignity: 6 },
          next: "banya_boys_2_hospitality"
        },
        {
          text: L("Скласти гуртом бурлескну думу на сім голосів «Як сандунівський боярин у монастирський замет літав»", "Compose a seven-voice burlesque Eneida ballad: 'How the Sanduny Boyar Flew Into the Monastery Drift'"),
          label: L("Скласти гуртом бурлескну думу на сім голосів «Як сандунівський боярин у монастирський замет літав»", "Compose a seven-voice burlesque Eneida ballad: 'How the Sanduny Boyar Flew Into the Monastery Drift'"),
          effects: { samizdat: 3, battalion: 6, suspicion: -3 },
          next: "banya_boys_2_ballad"
        }
      ]
    },

    banya_boys_2_waiver: {
      chapter: () => L("Бальнеологічний протокол семи свідків", "Balneological Protocol of the Seven Witnesses"),
      bg: "banya",
      music: "comedy",
      lines: () => [
        {
          bg: "banya",
          music: "comedy",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, center: { char: "lev" }, right: { char: "gena" } },
          text: L(
            "Петро каліграфічно вивів латиною «Протокол гіпертермічної адаптації», де пірнання академіка в кучугуру описувалося як героїчний науковий експеримент із загартування за методом Суворова.",
            "Petro drafted a stately Latin-sprinkled 'Protocol of Hyper-Thermal Adaptation' portraying the envoy's headfirst snowdrift plunge as a heroic Suvorov-method cryotherapy demonstration."
          )
        },
        {
          speaker: "lev",
          stage: { left: { char: "lev" }, center: { char: "gena" }, right: { char: "rajesh" } },
          text: L(
            "Лев Соломонович і Гена додали до довідки солідний стовпчик конвекційних формул, а Раджеш прикрасив береги розгонистим міжнародним підписом метеорологічного консультанта з Калькутти.",
            "Lev Solomonovych and Gena appended an intimidating column of convective heat equations, while Rajesh adorned the margin with a sweeping fountain-pen endorsement as Visiting Meteorological Witness from Calcutta."
          )
        },
        {
          speaker: "bubnov",
          stage: { left: { char: "bubnov" }, center: { char: "taras" }, right: { char: "ostap" } },
          text: L(
            "Бубнов збігав до гостьового флігеля й за десять хвилин повернувся переможцем: розчулений Крутов підписав протокол і без жодної правки завізував усі заявки лабораторії на дефіцитні радіолампи!",
            "Bubnov trotted to the guest wing and returned ten minutes later grinning ear to ear: a deeply relieved Krutov signed the certificate AND stamped their laboratory requisition for scarce vacuum tubes 'APPROVED WITHOUT REMARKS'!"
          )
        },
        {
          speaker: "taras",
          stage: { left: { char: "taras" }, center: { char: "ostap" }, right: { char: "bolbochan" } },
          text: L(
            "Чумак і Остап аж ляснули один одного по долонях — оце буковинська дипломатія, коли ошпарений ревізор сам стає палким покровителем їхнього конструкторського бюро!",
            "Chumak and Ostap clapped palms in delight—now that was Bukovynian diplomacy, turning a parboiled Moscow inspector into an eager patron of experimental engineering!"
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, center: { char: "rajesh" }, right: { char: "gena" } },
          text: L(
            "Сховавши гербову копію у внутрішню кишеню сухого пальта, Петро повів усю сімку крізь зоряну тишу до бараків із чистою совістю й бездоганним тилом.",
            "Tucking the stamped copy neatly inside his dry coat lining, Petro led all six comrades homeward beneath the frosty stars with spotless dossiers and unshakable cheer."
          )
        }
      ],
      next: "week_after_quest"
    },

    banya_boys_2_hospitality: {
      chapter: () => L("Козацька гостинність після пари", "Cossack Hospitality After the Steam"),
      bg: "banya",
      music: "bukovyna_hearth",
      lines: () => [
        {
          bg: "banya",
          music: "bukovyna_hearth",
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, center: { char: "taras" }, right: { char: "bubnov" } },
          text: L(
            "«Збити пиху з вельможі — справа честі, а нагодувати змерзлого після кучугури — закон гостинності», — розсудив Петро й звелів зібрати для ошелешеного москвича лікувальну тацю.",
            "'Knocking arrogance off a grandee is a matter of honor, whereas warming a shivering man after a snowbank is the law of hospitality,' ruled Petro, assembling a restorative tray for their humbled guest."
          )
        },
        {
          speaker: "taras",
          item: "salo",
          stage: { left: { char: "taras" }, center: { char: "bubnov" }, right: { char: "rajesh" } },
          text: L(
            "Тарас відкраяв дві щедрі скибки полтавського сала на житньому окрайці, Семен додав пару добірних часникових огірків, а Раджеш налив повний термос свого вогняного імбирно-кардамонового настою.",
            "Taras carved two generous slabs of Poltava salo over dark rye, Semyon added two prize garlic-dill pickles, and Rajesh filled a flask with his fiery ginger-cardamom-mint infusion."
          )
        },
        {
          speaker: "gena",
          stage: { left: { char: "gena" }, center: { char: "lev" }, right: { char: "ostap" } },
          text: L(
            "Молодий Гена відніс гостинець у флігель і повернувся сяючи: «Провінційне» сало зникло за тридцять секунд, а присоромлений Крутов передав подяку всім сімом і щедрий внесок у лазневу касу!",
            "Young Gena delivered the tray to the guest quarters and returned grinning: the 'provincial' salo vanished in thirty seconds flat, and a chastened Krutov sent warm thanks to all seven plus twenty rubles for their firewood fund!"
          )
        },
        {
          speaker: "lev",
          stage: { left: { char: "lev" }, center: { char: "ostap" }, right: { char: "rajesh" } },
          text: L(
            "Лев Соломонович та Остап підняли кухлі над столом: перед чесним полтавським посолом і калькуттськими прянощами капітулюють навіть найтвердіші сандунівські сноби.",
            "Lev Solomonovych and Ostap raised their mugs over the trestle table: before honest Poltava curing salt and Calcutta spice, even the stiffest Sanduny snob surrenders unconditionally."
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, center: { char: "taras" }, right: { char: "bubnov" } },
          text: L(
            "Розділивши останні духмяні скибки порівну на сімох, побратими загасили ліхтар у передбаннику й розійшлися в теплій злагоді.",
            "Dividing the final fragrant rye crusts evenly seven ways, the brotherhood doused the vestibule lantern and strolled back to quarters in warm contentment."
          )
        }
      ],
      next: "week_after_quest"
    },

    banya_boys_2_ballad: {
      chapter: () => L("Балада семи голосів про Четверту полицю", "Seven-Voice Ballad of the Fourth Plank"),
      bg: "banya",
      music: "cossack",
      lines: () => [
        {
          bg: "banya",
          music: "cossack",
          speaker: "ostap",
          stage: { left: { char: "ostap" }, center: { char: "taras" }, right: { char: "bubnov" } },
          text: L(
            "Загорнувшись у простирадло, мов античний трибун у тогу, Остап скочив на лаву й вибив ритм по перевернутому дубовому цебру, починаючи нову бурлескну пісню в дусі Котляревського!",
            "Draped in his linen sheet like a Roman tribune in a toga, Ostap leapt onto the pine bench and drummed iambic rhythm on an overturned oak tub, launching a burlesque new canto worthy of Kotliarevsky!"
          )
        },
        {
          speaker: "taras",
          stage: { left: { char: "taras" }, center: { char: "bubnov" }, right: { char: "ostap" } },
          text: L(
            "Чумак басовито ввернув куплет про артилерійський квас із хроном, а Бубнов миттю підхопив приспів про дві рожеві академічні п'яти, що стережуть полярну зорю з монастирського замету!",
            "Chumak boomed a bass couplet honoring horseradish artillery steam, and Bubnov instantly improvised a refrain celebrating two pink academician heels saluting Polaris from a monastery snowbank!"
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "rajesh" }, center: { char: "gena" }, right: { char: "lev" } },
          text: L(
            "Раджеш дзвінко додав строфу про те, як калькуттський квітневий вітерець здув московського боярина з підстельового трону, а Гена зірвав овацію дотепною римою на «градієнт Фур'є»!",
            "Rajesh chimed in sonorously with a stanza on how a mild Calcutta April breeze blew a Sanduny boyar off his ceiling throne, and young Gena brought the house down by rhyming 'presidium robe' with 'Fourier gradient'!"
          )
        },
        {
          speaker: "lev",
          stage: { left: { char: "lev" }, center: { char: "bolbochan" }, right: { char: "ostap" } },
          text: L(
            "Витираючи сльози сміху з-під окулярів, Лев Соломонович зауважив: «Усний фольклор розлітається шарашкою швидше за ротапринт — і жоден цензор не знайде на ньому відбитків пальців!»",
            "Wiping tears of laughter from behind his spectacles, Lev Solomonovych murmured: 'Oral folklore travels across a sharashka faster than any mimeograph—and leaves zero fingerprints for the censor!'"
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, center: { char: "taras" }, right: { char: "gena" } },
          text: L(
            "Петро тихо диригував фінальним припівом на сім голосів, і вже до ранку вся лабораторія знала напам'ять легенду про непереможне братство полтавської пари.",
            "Petro conducted the hushed seven-voice finale with one raised birch twig, and by morning break the entire laboratory knew by heart the legend of their unbeatable steam-room brotherhood."
          )
        }
      ],
      next: "week_after_quest"
    }
  });
})();
