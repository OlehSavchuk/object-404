// CULTURAL THEATER NATIONAL DRESS GALA (WEEK 17) & SPRING KALYNA SUNSET BY THE LAKE/RIVER (WEEK 22 + SUNDAY VENUE)
// Bilingual Ukrainian (UK) & English (EN) — Culturally Authentic, Respectful & Warm

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  const ROMANCE_CARDS = () => [
    { id: "valeria", uk: "Майор Валерія", en: "Major Valeria", subUk: "Київська вишиванка й коралі", subEn: "Kyiv Vyshyvanka & Coral Beads" },
    { id: "sofiya", uk: "Д-р Софія", en: "Dr. Sofiya", subUk: "Полтавська вишивка й керсетка", subEn: "Poltava Embroidery & Kersetka" },
    { id: "darya", uk: "Сержант Дар'я", en: "Sgt. Darya", subUk: "Запорізька вишиванка й крайка", subEn: "Zaporizhzhian Vyshyvanka & Sash" },
    { id: "nino", uk: "Ніно Кіпіані", en: "Nino Kipiani", subUk: "Грузинська картулі каба й манділі", subEn: "Georgian Kartuli Kaba & Mandili" },
    { id: "marta", uk: "Марта Ліндеманн", en: "Marta Lindemann", subUk: "Празький чеський крой", subEn: "Prague Bohemian Kroj" },
    { id: "klava", uk: "Клава Зайцева", en: "Klava Zaitseva", subUk: "Одеська святкова хустка й намисто", subEn: "Odesite Festive Shawl & Beads" },
    { id: "rajesh", uk: "Д-р Раджеш «Радж»", en: "Dr. Rajesh 'Raj'", subUk: "Бенгальський шовковий панджабі", subEn: "Bengali Silk Panjabi & Uttariya" },
    { id: "gena", uk: "Аспірант Гена", en: "Aspirant Gena", subUk: "Вишита лляна сорочка", subEn: "Embroidered Linen Sorochka" }
  ];

  const KALYNA_CARDS = () => [
    { id: "valeria", uk: "Майор Валерія", en: "Major Valeria", subUk: "Спокій без погонів над водою", subEn: "Peace Without Shoulder-Boards" },
    { id: "sofiya", uk: "Д-р Софія", en: "Dr. Sofiya", subUk: "Саджанець із рідної Полтавщини", subEn: "The Poltava Sapling's Story" },
    { id: "darya", uk: "Сержант Дар'я", en: "Sgt. Darya", subUk: "Вечірня тиша й степовий вітер", subEn: "Quiet Dusk & Steppe Wind" },
    { id: "nino", uk: "Ніно Кіпіані", en: "Nino Kipiani", subUk: "Білі квіти, чай і пісня Алазані", subEn: "White Blossoms & Alazani Song" },
    { id: "marta", uk: "Марта Ліндеманн", en: "Marta Lindemann", subUk: "Оптика золотого заходу на хвилях", subEn: "Optics of Sunset on the Water" },
    { id: "klava", uk: "Клава Зайцева", en: "Klava Zaitseva", subUk: "Повільна хвиля, мов Чорне море", subEn: "Gentle Ripples Like the Black Sea" },
    { id: "rajesh", uk: "Д-р Раджеш «Радж»", en: "Dr. Rajesh 'Raj'", subUk: "Вірші Тагора на золотому плесі", subEn: "Tagore Verses by Golden Water" },
    { id: "gena", uk: "Аспірант Гена", en: "Aspirant Gena", subUk: "Перший спокійний вечір без формул", subEn: "A Quiet Evening Beyond Equations" }
  ];

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 1. WEEK 17 — THEATER GALA OF NATIONAL DRESSES (CULTURALLY AUTHENTIC)
    // =========================================================================
    event_theater_national_dress: {
      chapter: () => L("ТЕАТР БУДИНКУ КУЛЬТУРИ • ВЕЧІР НАЦІОНАЛЬНИХ КОСТЮМІВ", "PALACE OF CULTURE THEATER • EVENING OF NATIONAL DRESSES"),
      bg: "cinema",
      music: "bukovyna_hearth",
      onEnter: (st) => {
        st.flags.theaterNationalDressDone = true;
      },
      lines: () => [
        {
          protagMood: L("Театральний вечір", "Opening Night"),
          note: "national_dress_gala",
          text: L(
            "Лютий 1944-го. У театрі Будинку культури Зарічного-404 оголошено благодійний «Концерт дружби народів» на користь поранених бійців 312-го батальйону. Це чи не єдиний вечір за всю війну, коли людям дозволено без страху вийти на сцену в автентичному національному вбранні своїх родин.",
            "February 1944. Zarechny-404's Palace of Culture Theater is hosting a charity *Concert of Friendship of Peoples* for wounded veterans of the 312th Battalion—the one officially sanctioned evening all winter when everyone can step onstage in the authentic traditional dress of their homelands without fear."
          )
        },
        {
          cg: "cg_theater_backstage_dress",
          speaker: "valeria",
          text: L(
            "«Тільки не ворушись, Ніно, інакше твій мереживний манділі з'їде набік...» За лаштунками у теплому світлі гримерних ламп Валерія — у сніжно-білій київській вишиванці з червоно-чорним орнаментом і ниткою коралового намиста — дбайливо поправляє вуаль на голові усміхненої Ніно.",
            "'Hold still a second, Nino, or your lace *mandili* veil will tilt...' Backstage in the golden glow of vanity bulbs, Valeria—wearing a snowy-white Kyiv linen *vyshyvanka* with red-and-black embroidery and red coral *namysto* beads—gently pins the sheer veil onto laughing Nino."
          )
        },
        {
          cg: "cg_theater_backstage_dress",
          speaker: "nino",
          text: L(
            "«Це мамина святкова картулі каба з Кахетії, Петре! Бордовий оксамит, золотий поясок і довгі розрізні рукави — я берегла її в самій глибині валізи ще з Тбілісі! А поглянь на Марту — справжня панянка зі Старого Міста Праги!»",
            "'This is my mother's festive *kartuli kaba* from Kakheti, Petro! Royal burgundy velvet, gold-braided sash, and flowing split sleeves—I kept it wrapped at the very bottom of my trunk all the way from Tbilisi! And look at Marta—straight out of Prague's Old Town!'"
          )
        },
        {
          cg: "cg_theater_backstage_dress",
          speaker: "marta",
          text: L(
            "Марта кружляє перед дзеркалом у чесько-моравському крої — пишних білих вишитих рукавах, темно-синьому оксамитовому корсеті зі шнурівкою та багряній спідниці з квітковим фартухом: «Бабуся казала: якщо не забудеш свій крой і пісню, то навіть далеко від Влтави не загубиш себе».",
            "Marta turns before the glowing mirror in an authentic Bohemian-Czech *kroj*—crisp puffed white embroidered sleeves, a laced royal-blue velvet bodice, and a pleated crimson floral skirt: 'Grandmother always said: if you remember your *kroj* and your songs, you never lose yourself—even far from the Vltava.'"
          )
        },
        {
          cg: "cg_theater_backstage_dress",
          speaker: "rajesh",
          text: L(
            "У дверях гримерної з'являється високий, сяючий д-р Раджеш у кремово-золотому шовковому бенгальському панджабі, білому дхоті й вишитій бордовій шалі уттарія через плече — із букетом ялицевих гілок та склянками гарячого чаю: «Намаскар, друзі! Моя родина в Калькутті пишалася б такою залою!»",
            "Tall, radiant Dr. Rajesh steps through the dressing-room door in an ivory-and-gold Bengali silk *panjabi*, neatly pleated white *dhoti*, and burgundy-gold woven *uttariya* shawl draped across one shoulder, carrying evergreens and hot tea: 'Namaskar, friends! My family in Calcutta would weep with joy seeing this room!'"
          )
        },
        {
          cg: "cg_theater_backstage_dress",
          text: L(
            "Поруч Софія у ніжній синьо-золотій полтавській вишиванці й оксамитовій керсетці ділиться стрічками з Дар'єю (у яскравій запорізькій вишиванці) та Клавою (в одеській вишитій сорочці з квітчастою шовковою хусткою). А в кутку проф. Лев Бергер каніфолить смичок скрипки поруч із бандурою Чумака та зосередженим Геною у вишитій сорочці. До третього дзвінка лишається п'ять хвилин — кому допомогти за лаштунками?",
            "Beside them, Sofiya in a blue-and-gold Poltava *vyshyvanka* and velvet *kersetka* shares ribbons with Darya (bold Zaporizhzhian embroidery) and Klava (festive Odesite blouse and vivid floral silk shawl). In the corner, Prof. Lev Berger rosins his violin bow next to Chumak's bandura and earnest Gena in a linen *sorochka*. Five minutes until third bell—who should I help backstage?"
          )
        }
      ],
      choicePrompt: () => L("ЗА ЛАШТУНКАМИ ТЕАТРУ — Кому допомогти перед виходом на сцену?", "THEATER BACKSTAGE — Who Will You Help Before Curtain Rise?"),
      choices: () => [
        {
          cardImg: "assets/chars/valeria_blush.jpg",
          cardPortrait: true,
          cardSub: L("Застебнути коралове намисто", "Clasp her red coral namysto"),
          label: L("Допомогти Валерії з кораловим намистом", "Help Valeria clasp her coral namysto"),
          tag: "🌺",
          onSelect: (st) => { st.flags.theaterHelper = "valeria"; },
          effects: { affection: { valeria: 10 }, noRivalry: true },
          next: "theater_backstage_help"
        },
        {
          cardImg: "assets/chars/nino_smile.jpg",
          cardPortrait: true,
          cardSub: L("Поправити кахетинську шаль і ритм картулі", "Check her Kakhetian veil & Kartuli tempo"),
          label: L("Допомогти Ніно перед грузинським танцем", "Help Nino prepare for her Georgian dance"),
          tag: "🍇",
          onSelect: (st) => { st.flags.theaterHelper = "nino"; },
          effects: { affection: { nino: 10 }, noRivalry: true },
          next: "theater_backstage_help"
        },
        {
          cardImg: "assets/chars/marta_smile.jpg",
          cardPortrait: true,
          cardSub: L("Налаштувати піаніно й застібку крою", "Tune the stage piano & kroj brooch"),
          label: L("Допомогти Марті з чеським кроєм і нотами", "Help Marta with her Czech kroj & sheet music"),
          tag: "🎻",
          onSelect: (st) => { st.flags.theaterHelper = "marta"; },
          effects: { affection: { marta: 10 }, noRivalry: true },
          next: "theater_backstage_help"
        },
        {
          cardImg: "assets/chars/rajesh_smile.jpg",
          cardPortrait: true,
          cardSub: L("Відрепетирувати переклад віршів Тагора", "Rehearse his Tagore poetry recitation"),
          label: L("Відрепетирувати декламацію з д-ром Раджешем", "Rehearse Tagore verses with Dr. Rajesh"),
          tag: "🪷",
          onSelect: (st) => { st.flags.theaterHelper = "rajesh"; },
          effects: { affection: { rajesh: 10 }, noRivalry: true },
          next: "theater_backstage_help"
        },
        {
          cardImg: "assets/chars/lev.jpg",
          cardPortrait: true,
          cardSub: L("Допомогти проф. Бергеру, Гені та Чумаку", "Cue Prof. Berger, Gena & Chumak's instruments"),
          label: L("Налаштувати дует скрипки Бергера, Гени й бандури", "Help Prof. Berger, Gena & Chumak tune onstage"),
          tag: "🎼",
          onSelect: (st) => { st.flags.theaterHelper = "lev_gena"; },
          effects: { affection: { gena: 10, sofiya: 5 }, dignity: 5, noRivalry: true },
          next: "theater_backstage_help"
        }
      ]
    },

    theater_backstage_help: {
      chapter: () => L("ТЕАТР БУДИНКУ КУЛЬТУРИ • ПЕРЕД ЗАВІСОЮ", "PALACE OF CULTURE THEATER • BEFORE CURTAIN"),
      bg: "cinema",
      music: "bukovyna_hearth",
      lines: (st) => {
        const h = st.flags.theaterHelper || "valeria";
        if (h === "valeria") {
          return [{
            stage: { center: { char: "valeria", mood: L("Лагідний рум'янець", "Soft Blush"), emote: "🌺" } },
            speaker: "valeria",
            text: L(
              "Мої пальці обережно застібають латунний замочок червоних коралів на її шиї. Валерія на мить завмирає біля дзеркала, і в її смарагдових очах тане суворість майора: «Смішно, Петре... уперше за чотири роки на мені тканина без петлиць і погонів. І мені зовсім не холодно».",
              "My fingers carefully fasten the brass clasp of the red coral beads behind her neck. Valeria pauses before the mirror, the stern Major melting from her emerald-green eyes: 'Funny, Petro... for the first time in four years, I'm wearing cloth without collar tabs or shoulder boards. And I don't feel cold at all.'"
            )
          }];
        }
        if (h === "nino") {
          return [{
            stage: { center: { char: "nino", mood: L("Гордість Кахетії", "Kakhetian Grace"), emote: "🍇" } },
            speaker: "nino",
            text: L(
              "Ніно випрямляє спину, плавно розводить руки в довгих золотисто-бордових рукавах і тихо наспівує ритм «Картулі»: «У грузинському танці жінка пливе, мов лебідка по гірському озеру, а партнер оберігає її простір, не торкаючись силою. Така вже в нас гідність, Петре! Поплескай мені з першого ряду!»",
              "Nino lifts her chin, gracefully spreading her arms in the long gold-trimmed burgundy sleeves as she hums the *Kartuli* rhythm: 'In Georgian dance, a woman glides like a swan across mountain water, and her partner honors her space with pure respect—never force. That is dignity, Petro! Clap loud for me!'"
            )
          }];
        }
        if (h === "marta") {
          return [{
            stage: { center: { char: "marta", mood: L("Тепла ностальгія", "Warm Nostalgia"), emote: "🎻" } },
            speaker: "marta",
            text: L(
              "Я допомагаю Марті закріпити срібну брошку на синьому корсеті та розкладаю пожовклі ноти «Слов'янських танців» Дворжака. «Коли гратиму фінальний акорд, — шепоче вона, — уяви, що за вікном не Урал, а вечірні ліхтарі Карлового мосту. Дякую, що не вважаєш нас просто номерами в анкеті, Петре».",
              "I help Marta fasten her silver brooch onto the laced royal-blue bodice and smooth her yellowed Dvořák *Slavonic Dances* score. 'When I strike the final chord,' she whispers, 'imagine Charles Bridge's evening lanterns outside instead of Ural frost. Thank you for seeing people instead of dossier numbers, Petro.'"
            )
          }];
        }
        if (h === "rajesh") {
          return [{
            stage: { center: { char: "rajesh", mood: L("Сяйво поезії", "Poetic Radiance"), emote: "🪷" } },
            speaker: "rajesh",
            text: L(
              "Раджеш вирівнює складки своєї вишитої шалі й тихо читає рядок Рабіндраната Тагора спершу співучою бенгальською, а потім у перекладі: «Де розум не знає страху, а голова піднесена високо...» Він усміхається тепло й світло: «Сьогодні ввечері, мій друже, цей театр стане саме таким місцем!»",
              "Rajesh smooths the woven folds of his burgundy-gold shawl and recites Rabindranath Tagore first in melodic Bengali, then translated: '*Where the mind is without fear and the head is held high...*' His smile warms the whole room: 'Tonight, my friend, this little theater will be exactly that place!'"
            )
          }];
        }
        return [{
          stage: {
            left: { char: "lev", mood: L("Скрипка пам'яті", "Violin of Memory"), emote: "🎻" },
            right: { char: "gena", mood: L("Зосереджений захват", "Proud Focus"), emote: "✨" }
          },
          speaker: "lev",
          text: L(
            "Проф. Лев Бергер бере ніжну, пронизливу клезмерську фразу на старій скрипці — і бандура Чумака підхоплює її в унісон. Гена, виправляючи комір своєї вишитої сорочки, вражено шепоче: «Неймовірно, професоре... українська думка й єврейська скрипка звучать, як дві сестри з одного двору!» Бергер лагідно киває: «Бо ми й жили на одній землі століттями, юначе».",
            "Prof. Lev Berger draws a haunting, tender Klezmer phrase from his old violin—and Chumak's bandura answers it in seamless harmony. Straightening the collar of his embroidered *sorochka*, Gena whispers in awe: 'Incredible, Professor... Ukrainian bandura and Jewish violin sound like two sisters from the same courtyard!' Berger nods gently: 'Because we shared that courtyard for centuries, young man.'"
          )
        }];
      },
      next: "theater_stage_performance"
    },

    theater_stage_performance: {
      chapter: () => L("ТЕАТР БУДИНКУ КУЛЬТУРИ • ТРІУМФ НА СЦЕНІ", "PALACE OF CULTURE THEATER • STAGE TRIUMPH"),
      bg: "cinema",
      music: "carpathian_bloom",
      lines: () => [
        {
          cg: "cg_theater_national_dress_ensemble",
          note: "national_dress_gala",
          protagMood: L("Гордість за команду", "Heart Full of Pride"),
          text: L(
            "Пурпурова оксамитова завіса розсувається. У передній ложі, примружившись і тримаючи напоготові блокнот, сидить академік Крутов — він явно чекає ідеологічної промашки. Та вже з першого такту скрипки проф. Бергера й бандури Чумака зала завмирає.",
            "The crimson velvet curtain parts. Down in the front balcony box sits Academician Krutov, notebook poised, squinting for any ideological slip. Yet from the very first phrase of Prof. Berger's violin weaving into Chumak's bandura, the entire hall falls breathless."
          )
        },
        {
          cg: "cg_theater_national_dress_ensemble",
          text: L(
            "Ніно плавно, немов гірський вітер, проходить у шляхетному грузинському картулі. Марта виводить на сценічному піаніно сонячну чеську мелодію, д-р Раджеш читає Тагора голосом, від якого теплішає повітря, а тоді весь наш гурт — у вишиванках, крої, картулі кабі та бенгальському шовку — підхоплює у багатоголоссі «Верховино, світку ти наш»!",
            "Nino glides across the amber footlights in a noble Georgian *Kartuli* turn. Marta draws sunlit Bohemian melodies from the stage piano, Dr. Rajesh speaks Tagore in a voice warm as monsoon summer, and then our entire ensemble—in Ukrainian *vyshyvankas*, Czech *kroj*, Georgian *kartuli kaba*, and Bengali silk—rises together in soaring harmony on *Verkhovyno, Svitku Ty Nash*!"
          )
        },
        {
          cg: "cg_theater_national_dress_ensemble",
          speaker: "krutov",
          text: L(
            "Поранені солдати 312-го батальйону й містяни підводяться у шквалі овацій; з балкона на сцену летять паперові квіти й гілочки мімози. Академік Крутов, бачачи, що сотні очей обернулися на ложу, змушений скривитися, підвестися й дерев'яно зааплодувати крізь зуби. Цього вечора контроль програв людській красі.",
            "Wounded soldiers of the 312th Battalion and townsfolk rise in a thunderous standing ovation, tossing paper blossoms and evergreen sprigs from the balcony. Seeing hundreds of eyes turn toward his box, Academician Krutov is forced to stand and clap stiffly through clenched teeth. Tonight, sterile control has lost completely to human dignity."
          )
        }
      ],
      effects: { suspicion: -8, battalion: 10, dignity: 15, bimba: 4 },
      choicePrompt: () => L("АНТРАКТ ПІД ОПЛЕСКИ — Кого запросити на оксамитовий балкон театру?", "INTERMISSION APPLAUSE — Whom Will You Escort to the Velvet Balcony?"),
      choices: () =>
        ROMANCE_CARDS().map((c) => {
          const obj = window.CHARACTERS[c.id];
          return {
            cardImg: obj ? obj.img : "assets/cg/cg_theater_national_dress_ensemble.jpg",
            cardPortrait: true,
            cardSub: L(c.subUk, c.subEn),
            label: L(c.uk, c.en),
            tag: "🎭✨",
            onSelect: (st) => {
              st.flags.theaterBalconyPartner = c.id;
            },
            effects: { affection: { [c.id]: 14 }, noRivalry: true },
            next: "theater_balcony_encore"
          };
        })
    },

    theater_balcony_encore: {
      chapter: () => L("ТЕАТРАЛЬНИЙ БАЛКОН • СВІТЛО РАМПИ", "THEATER BALCONY • AFTER THE CURTAIN CALL"),
      bg: "cinema",
      music: "tender",
      lines: (st) => {
        const pid = st.flags.theaterBalconyPartner || "valeria";
        const dialogues = {
          valeria: {
            moodUk: "Тепло без броні", moodEn: "Warmth Without Armor",
            uk: "На тихому балконі Валерія торкається вишитих червоних ромбів на рукаві: «Бабуся вчила мене, що вишиванка — це оберіг. Я думала, що розучилася вірити в обереги... доки не побачила, як ти дивився на мене на сцені, Петре. І тобі неймовірно личить твоя сорочка».",
            en: "On the quiet balcony, Valeria traces the red embroidered diamonds along her sleeve: 'Grandmother told me a *vyshyvanka* is a talisman. I thought I'd forgotten how to believe in talismans... until I saw the way you looked at me onstage, Petro. And yours suits you far too well.'"
          },
          sofiya: {
            moodUk: "Полтавська ніжність", moodEn: "Poltava Tenderness",
            uk: "Софія всміхається під золотим світлом люстри, її синя вишивка сяє на білому льоні: «Коли зала заспівала разом із нами, я відчула, що Полтава не зникла — вона просто переїхала сюди, у наші серця. Дякую за цей вечір, Петре».",
            en: "Sofiya smiles beneath the golden chandelier, her blue Poltava stitches gleaming against white linen: 'When the audience sang along with us, I felt that Poltava hadn't vanished—it simply moved into our hearts. Thank you for tonight, Petro.'"
          },
          darya: {
            moodUk: "Запорізька гордість", moodEn: "Zaporizhzhian Pride",
            uk: "Дар'я сміється, підправляючи червону крайку на талії: «Бачив пику Крутова, коли бійці 312-го встали на нашій пісні?! Оце я розумію — моральний залп більшої сили, ніж гаубиця! І, Петре... у вишиванці ти виглядаєш як справжній козацький полковник!»",
            en: "Darya laughs, adjusting the crimson woven sash at her waist: 'Did you see Krutov's face when the 312th veterans stood up during our song?! Now *that's* a morale barrage stronger than a howitzer! And Petro... in that *vyshyvanka*, you look like a true Cossack colonel!'"
          },
          nino: {
            moodUk: "Сяйво картулі каба", moodEn: "Radiant in Kartuli Kaba",
            uk: "Ніно щасливо кружляє на балконі, і її мереживна манділі ловить золоте світло: «У Кахетії кажуть: гість — це дар від Бога, а друг, який шанує твій дім — то вже родина. Сьогодні ти подарував мені цілу Грузію посеред уральського снігу, Петре!»",
            en: "Nino spins joyfully on the balcony, her lace *mandili* catching the chandelier gold: 'In Kakheti we say a guest is a gift from God, and a friend who honors your heritage is already family. Tonight you gave me all of Georgia in the middle of Ural snow, Petro!'"
          },
          marta: {
            moodUk: "Празьке світло", moodEn: "Prague Light",
            uk: "Марта притуляється до оксамитового поруччя у своєму чеському крої й мрійливо усміхається: «Коли-небудь війна скінчиться, Петре. І я покажу тобі справжню Прагу навесні — не в театрі, а під каштанами біля річки. А доти хай цей вечір гріє нас обох».",
            en: "Marta leans against the velvet railing in her Bohemian *kroj* with a dreamy smile: 'Someday this war will end, Petro. And I'll show you the real Prague in spring—not painted on canvas, but under chestnuts by the river. Until then, let tonight keep us both warm.'"
          },
          klava: {
            moodUk: "Одеський блиск", moodEn: "Odesite Sparkle",
            uk: "Клава грайливо накидає край своєї квітчастої шовкової хустки мені на плече: «Ну що, пане професоре, скажи чесно — навіть на Приморському бульварі в Одесі не бувало такого фурору! А за обличчя Крутова я б заплатила двома ящиками мандаринів!»",
            en: "Klava playfully drapes the corner of her floral silk shawl across my shoulder: 'Tell me honestly, Professor—even Primorsky Boulevard in Odesa never saw an encore like that! And for the look on Krutov's face, I'd have paid two crates of tangerines!'"
          },
          rajesh: {
            moodUk: "Тепло Калькутти", moodEn: "Calcutta Warmth",
            uk: "Раджеш складає долоні в теплому жесті вдячності, його золотий панджабі мерехтить у світлі ламп: «У Москві мене вчили, що нації мають розчинитися в гаслах. А тут, на сцені з вами, я побачив справжнє братерство — де кожен цвіте власним кольором. Я щасливий, що залишився біля тебе, Петре».",
            en: "Rajesh folds his palms in warm gratitude, his ivory-and-gold Bengali *panjabi* glowing beneath the lamps: 'In Moscow they lectured that cultures should dissolve into slogans. Here onstage with you, I saw real fellowship—where every culture blooms in its own true color. I am so glad I stayed beside you, Petro.'"
          },
          gena: {
            moodUk: "Щира гордість", moodEn: "Heartfelt Pride",
            uk: "Гена знімає окуляри, ніяково посміхається й торкається вишивки на грудях: «Знаєш, Петре... я раніше думав, що лише формули на дошці мають вагу. А коли почув, як зала дихає в унісон із нашими піснями... я нарешті зрозумів, заради чого ми взагалі тримаємося разом».",
            en: "Gena takes off his spectacles, smiling shyly as he touches the embroidery at his chest: 'You know, Petro... I used to think only equations on a blackboard mattered. Hearing the whole hall breathe in unison with our songs... I finally understand what we're really protecting.'"
          }
        };
        const d = dialogues[pid] || dialogues.valeria;
        return [
          {
            stage: { center: { char: pid, mood: L(d.moodUk, d.moodEn), emote: "💗" } },
            speaker: pid,
            text: L(d.uk, d.en)
          },
          {
            stage: { center: { char: pid, mood: L("Спільна пам'ять", "Shared Memory"), emote: "✨" } },
            text: L(
              "Дорогою назад до монастиря ніхто не поспішає ховати вишиванки, картулі каба, крой чи шовкову шаль під кожухи. Уперше за всю зиму уральська ніч здається лагідною.",
              "On the walk back to St. Nicholas Monastery, nobody hurries to hide their *vyshyvankas*, *kartuli kaba*, *kroj*, or silk shawl under winter coats. For the first time all winter, the Ural night feels gentle."
            )
          }
        ];
      },
      next: (st) => {
        st.week++;
        return "week_weekday_hub";
      }
    },

    // =========================================================================
    // 2. WEEK 22 — SPRING KALYNA BLOSSOMS & SUNSET DATE OVER THE LAKE/RIVER
    // =========================================================================
    event_spring_kalyna_sunset: {
      chapter: () => L("ВЕСНА • КАЛИНОВИЙ БЕРЕГ НА ЗАХОДІ СОНЦЯ", "SPRING • KALYNA SHORE AT SUNSET"),
      bg: "kalyna_lake_sunset",
      music: "verkhovyno",
      onEnter: (st) => {
        st.flags.springKalynaDone = true;
      },
      lines: () => [
        {
          protagMood: L("Весняний цвіт калини", "Spring Kalyna Blossoms"),
          note: "ukrainian_kalyna",
          text: L(
            "Кінець травня 1944 року. Одразу за західною брамою Свято-Миколаївського монастиря, де тиха заводь річки Чусової розливається широким дзеркальним озером, повітря раптом наповнюється тонким, медовим ароматом весняного цвіту.",
            "Late May 1944. Just outside the western gate of St. Nicholas Monastery, where a calm bend of the Chusovaya River opens into a mirror-still mountain lake, the warm evening air suddenly fills with a delicate, honey-sweet spring fragrance."
          )
        },
        {
          stage: { center: { char: "sofiya", mood: L("Тиха радість", "Quiet Joy"), emote: "🌸" } },
          speaker: "sofiya",
          text: L(
            "«Подивися, Петре... вона витримала другу уральську зиму!» Софія розводить руками перед розлогим кущем української **калини**, що схилився просто над водою. Усі його гілки вкриті сніжно-білими мереживними суцвіттями, крізь які пробивається золоте призахідне сонце.",
            "'Look, Petro... she survived her second Ural winter!' Sofiya gestures gently toward a lush arching **Ukrainian kalyna** (guelder-rose) leaning gracefully over the water's edge. Every bough is crowned with snowy-white lacy flower clusters catching the golden sunset light."
          )
        },
        {
          stage: { center: { char: "sofiya", mood: L("Спогад про дім", "Memory of Home"), emote: "✨" } },
          speaker: "sofiya",
          text: L(
            "«Пам'ятаєш, як ми вкривали цей пагінець із Полтавщини хмизом у морози? Узимку вона тримала свої червоні ягоди серед снігу, мов маленькі вогники, а тепер — цвіте над самою водою, як у Шевченка: *«Тече вода з-під явора... пишається над водою червона калина»*. Залишайся тут на захід сонця, Петре — поклич того, з ким хочеш розділити цю тишу».",
            "'Remember how we wrapped this Poltava cutting in pine boughs against the frost? All winter it held ruby berries like tiny embers in the snow, and now it blooms right over the lake—just like Shevchenko's verse of the *kalyna* leaning proudly above the water. Stay here for sunset, Petro—invite the person you want to share this silence with.'"
          )
        }
      ],
      choicePrompt: () => L("КАЛИНОВИЙ БЕРЕГ НА ЗАХОДІ СОНЦЯ — Із ким залишитися милуватися заходом над водою?", "KALYNA SHORE AT SUNSET — Who Will You Watch the Sunset Over the Lake With?"),
      choices: () =>
        KALYNA_CARDS().map((c) => {
          const obj = window.CHARACTERS[c.id];
          return {
            cardImg: obj ? obj.img : "assets/bg/kalyna_lake_sunset.jpg",
            cardPortrait: true,
            cardSub: L(c.subUk, c.subEn),
            label: L(c.uk, c.en),
            tag: "🌅🌸",
            onSelect: (st) => {
              st.flags.kalynaSunsetPartner = c.id;
            },
            effects: { affection: { [c.id]: 15 }, noRivalry: true },
            next: "kalyna_sunset_companion"
          };
        })
    },

    kalyna_sunset_companion: {
      chapter: () => L("КАЛИНОВИЙ БЕРЕГ • ЗОЛОТИЙ ЗАХІД НАД ОЗЕРОМ", "KALYNA SHORE • GOLDEN SUNSET OVER THE LAKE"),
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      lines: (st) => {
        const pid = st.flags.kalynaSunsetPartner || "valeria";
        const stories = {
          valeria: {
            moodUk: "Золотий спокій", moodEn: "Golden Serenity",
            uk: "Ми сідаємо поруч на старій дерев'яній лавці під білими китицями калини. Сонце повільно торкається гладі озера, заливаючи воду розплавленим бурштином. Валерія знімає шинель, накидає її нам обом на плечі й тихо торкається моєї долоні: «Якби можна було зупинити час, Петре... я б зупинила його саме тут — де немає ані звітів, ані страху, лише ти, вода й запах весни».",
            en: "We sit side by side on the weathered lakeside bench beneath arching snowy-white *kalyna* blossoms. The sun melts amber and rose across the still water. Valeria slips off her coat, drapes it lightly across both our shoulders, and lets her hand rest over mine: 'If I could pause time, Petro... I'd stop it right here—no reports, no fear, only you, the water, and spring.'"
          },
          sofiya: {
            moodUk: "Цвіт під сонцем", moodEn: "Blossoms in Sunset",
            uk: "Софія наливає нам гарячий чай у склянки з підсклянниками на вишитому рушнику. Біла пелюстка калини плавно кружляє й сідає їй на хвилясте волосся. «Восени на цьому кущі спалахнуть червоні кетяги, — шепоче вона, схиляючи голову мені на плече. — Хочу зустріти й ту осінь, і всі наступні весни саме поруч із тобою, Петре».",
            en: "Sofiya pours steaming tea into silver-holder glasses on an embroidered *rushnyk*. A single white *kalyna* petal drifts down into her chestnut waves. 'Come autumn, bright crimson berries will glow along these branches,' she whispers, resting her head against my shoulder. 'I want to meet that autumn—and every spring after—right beside you, Petro.'"
          },
          darya: {
            moodUk: "Тиха ніжність", moodEn: "Quiet Tenderness",
            uk: "Зазвичай невгамовна Дар'я раптом стишується, дивлячись, як рожево-золота доріжка сонця тремтить на воді. Вона обережно бере мою руку у свою сильну теплу долоню: «На варті завжди вдивляєшся в темряву, чи немає біди. А тут, під калиною біля озера, вперше хочеться просто дивитися на світло — і нікуди не поспішати».",
            en: "Usually unstoppable Darya falls gently quiet, watching the rose-gold ribbon of sunlight shimmer across the lake. She folds my hand into her warm, steady palm: 'On guard duty you stare into the dark watching for danger. Here under the *kalyna* by the water, for the first time I just want to watch the light—and hurry nowhere.'"
          },
          nino: {
            moodUk: "Мелодія вечора", moodEn: "Evening Melody",
            uk: "Ніно ставить на лавку дві склянки чаю й заворожено дивиться на багряно-золоте небо над куполами монастиря: «У нас у Кахетії, коли сонце сідає за Алазанську долину, люди мовчать хвилинку — щоб подякувати дню. Ця українська калина пахне так ніжно, Петре... дай я заспіваю тобі тиху колискову гір, доки вода світиться золотом».",
            en: "Nino sets down two steaming tea glasses, gazing spellbound at the amber-and-violet sky over the distant monastery domes: 'Back in Kakheti, when sunset pours over the Alazani valley, people fall silent for a minute to thank the day. This Ukrainian *kalyna* smells so sweet, Petro... let me hum a quiet mountain melody while the lake still glows gold.'"
          },
          marta: {
            moodUk: "Спектр заходу", moodEn: "Spectrum of Sunset",
            uk: "Марта знімає свої латунні окуляри, щоб дивитися на захід сонця без жодних лінз, і м'яко усміхається: «Я могла б пояснити релеївське розсіювання світла на поверхні озера... але, чесно кажучи, Петре, сьогодні я просто хочу запам'ятати, як білі пелюстки калини падають у золоту воду, а ти сидиш зовсім поруч».",
            en: "Marta sets aside her brass spectacles to watch the sunset with bare eyes, smiling softly: 'I could calculate the Rayleigh scattering across the lake surface right now... but honestly, Petro, tonight I just want to remember white *kalyna* petals drifting onto golden water with you sitting right beside me.'"
          },
          klava: {
            moodUk: "Вечірня відвертість", moodEn: "Evening Honesty",
            uk: "Клава скидає туфлі на траву, торкаючись кінчиками пальців прохолодної прибережної роси, і без звичної одеської іронії дивиться на захід: «Схоже на лиман за Одесою у травні... тільки ще тихіше. Знаєш, Петре, контрабандисти зазвичай ні до чого не прив'язуються. А я, здається, намертво прив'язалася до цього берега й до твоїх вусів».",
            en: "Klava slips off her shoes onto the soft grass, watching the molten sunset without a trace of her usual Odesite armor: 'Looks like the estuary outside Odesa in May... only quieter. You know, Petro, smugglers aren't supposed to get attached to places. Yet I think I'm hopelessly anchored to this shore—and to you.'"
          },
          rajesh: {
            moodUk: "Спокій Гангу й Уралу", moodEn: "Peace of Two Rivers",
            uk: "Раджеш вдихає ніжний аромат білого цвіту калини й дивиться, як останні промені сонця запалюють гладь озера: «У Бенгалії вечір над річкою — найсвятіша година дня, коли зникає втома світу. Це дерево привезли здалеку, та воно все одно зацвіло для всіх нас. Яке гарне нагадування, Петре: доброта пускає коріння навіть у найсуворішій землі».",
            en: "Rajesh breathes in the sweet scent of the white *kalyna* blossoms as sunset kindles the mirror-still lake: 'In Bengal, dusk by the river is the gentlest hour of the day, when the world's weariness dissolves. This bush traveled far from home, yet it still bloomed for all of us. What a beautiful reminder, Petro: kindness takes root even in the hardest soil.'"
          },
          gena: {
            moodUk: "Щира тиша", moodEn: "Honest Stillness",
            uk: "Гена зачиняє свій записник із формулами, кладе його на вишитий рушник і з тихим подивом дивиться на відбиток сонця у воді: «Я так довго намагався всім довести, що найрозумніший... і мало не пропустив ось таке небо. Дякую, що привів мене сюди, Петре. Біля тебе нарешті можна просто дихати».",
            en: "Gena closes his equation notebook, sets it down on the embroidered *rushnyk*, and gazes at the sun's reflection rippling across the water: 'I spent so long trying to prove I was the smartest person in the room... I nearly missed skies like this. Thank you for bringing me here, Petro. Beside you, I can finally just breathe.'"
          }
        };
        const d = stories[pid] || stories.valeria;
        return [
          {
            cg: "cg_kalyna_sunset_date",
            stage: { center: { char: pid, mood: L(d.moodUk, d.moodEn), emote: "🌅" } },
            speaker: pid,
            text: L(d.uk, d.en)
          }
        ];
      },
      choicePrompt: () => L("ПІД БІЛИМ ЦВІТОМ КАЛИНИ — Як завершити цей весняний захід сонця?", "BENEATH THE KALYNA BLOSSOMS — How Will You Share This Sunset Moment?"),
      choices: (st) => {
        const pid = st.flags.kalynaSunsetPartner || "valeria";
        return [
          {
            label: L("Обережно вплести білу гілочку цвіту калини їм у волосся чи за лацкан і стиснути їхню долоню.", "Gently tuck a snowy-white sprig of kalyna blossom into their hair or lapel and hold their hand."),
            effects: { affection: { [pid]: 12 }, dignity: 5, noRivalry: true },
            next: "kalyna_sunset_epilogue"
          },
          {
            label: L("Мовчки цокнутися склянками гарячого чаю, проводжаючи останній золотий промінь над озером.", "Quietly clink warm tea glasses together, watching the final golden ray melt across the lake."),
            effects: { affection: { [pid]: 10 }, suspicion: -4, noRivalry: true },
            next: "kalyna_sunset_epilogue"
          },
          {
            label: L("Дати тиху обіцянку після війни обов'язково повернутися до мирного квітучого саду разом.", "Make a quiet promise that when the war ends, you will walk through peaceful blooming gardens together."),
            effects: { affection: { [pid]: 14 }, compass: 1, noRivalry: true },
            next: "kalyna_sunset_epilogue"
          }
        ];
      }
    },

    kalyna_sunset_epilogue: {
      chapter: () => L("КАЛИНОВИЙ БЕРЕГ • СУТІНКИ НАД ВОДОЮ", "KALYNA SHORE • TWILIGHT OVER THE WATER"),
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      lines: (st) => {
        const pid = st.flags.kalynaSunsetPartner || "valeria";
        const p = window.LANG === "uk" ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            cg: "cg_kalyna_sunset_date",
            stage: { center: { char: pid, mood: L("Лагідна усмішка", "Tender Smile"), emote: "💗" } },
            text: L(
              `Коли сонце ховається за уральськими соснами й над озером запалюється перша вечірня зоря, ми з ${p.shortName} ще довго сидимо під білим цвітом калини. Відтепер Калиновий берег на заході сонця завжди чекатиме на нас щонеділі!`,
              `As the sun slips behind the Ural pines and the first evening star kindles above the water, ${p.shortName} and I linger beneath the snowy *kalyna* boughs. From now on, Kalyna Shore at Sunset will always be waiting for us on Spring and Summer Sundays!`
            )
          }
        ];
      },
      next: (st) => {
        st.week++;
        return "week_weekday_hub";
      }
    },

    // =========================================================================
    // 3. REUSABLE SPRING & SUMMER SUNDAY DATE VENUE: KALYNA SHORE AT SUNSET
    // =========================================================================
    date_any_kalyna_sunset: {
      chapter: () => L("ПОЗА МОНАСТИРЕМ • КАЛИНОВИЙ БЕРЕГ НА ЗАХОДІ СОНЦЯ", "OUTSIDE THE MONASTERY • KALYNA SHORE AT SUNSET"),
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      lines: (st) => {
        const pid = st.selectedDatePartner || "sofiya";
        const p = window.LANG === "uk" ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            stage: { center: { char: pid, mood: L("Захід над озером", "Lakeside Sunset"), emote: "🌸" } },
            note: "ukrainian_kalyna",
            text: L(
              `У недільний вечір ми з ${p.shortName} виходимо за монастирську браму до нашого улюбленого Калинового берега. Розкішні білі суцвіття української калини схиляються над дзеркальною водою, а сонце фарбує озеро у золото й пурпур.`,
              `On Sunday evening, ${p.shortName} and I slip beyond the monastery gate to our quiet Kalyna Shore. Arching snowy-white clusters of Ukrainian *kalyna* lean over the mirror-still water while sunset paints the lake in amber and rose.`
            )
          }
        ];
      },
      choices: (st) => {
        const pid = st.selectedDatePartner || "sofiya";
        const poeticLovers = ["sofiya", "valeria", "rajesh", "marta", "gena"];
        const isPoetic = poeticLovers.includes(pid);
        return [
          {
            label: L("Розстелити вишитий рушник на лавці, розлити гарячий чай і в тиші милуватися заходом сонця над водою.", "Spread the embroidered rushnyk on the bench, pour warm tea, and watch the sunset in tender silence."),
            effects: { affection: { [pid]: isPoetic ? 14 : 9 }, suspicion: -3, noRivalry: true },
            next: "date_kalyna_sunset_warm"
          },
          {
            label: L("Сплести віночок із білих квіток калини та заспівати тиху пісню, поки вітер гонить золоті хвилі.", "Weave a spring wreath of white kalyna blossoms and hum a gentle folk song beside the shimmering ripples."),
            effects: { affection: { [pid]: !isPoetic ? 14 : 10 }, noRivalry: true },
            next: "date_kalyna_sunset_warm"
          },
          {
            label: L("Поглянути на годинник і сказати, що «романтика біля кущів — марна трата часу, пора до креслень».", "Check your wristwatch and grumble that 'staring at bushes is a waste of time—back to blueprints.'"),
            effects: { affection: { [pid]: -12 }, resentment: { [pid]: 1 }, noRivalry: true },
            next: "date_venue_cold"
          }
        ];
      }
    },

    date_kalyna_sunset_warm: {
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      lines: (st) => {
        const pid = st.selectedDatePartner || "sofiya";
        const p = window.LANG === "uk" ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            cg: "cg_kalyna_sunset_date",
            stage: { center: { char: pid, mood: L("Золотий захід і ніжність", "Sunset Glow & Tenderness"), emote: "💗" } },
            text: L(
              `Білі пелюстки калини повільно кружляють у вечірньому повітрі й лягають на гладь озера. ${p.shortName} тихо пригортається до мого плеча — і поки останні золоті відблиски грають на воді, увесь суворий світ по той бік лісу наче перестає існувати.`,
              `Snowy *kalyna* petals drift gently through the warm dusk air onto the glowing lake. ${p.shortName} leans softly against my shoulder—and as the last ribbons of gold fade across the ripples, the harsh world beyond the pines seems to disappear completely.`
            )
          }
        ];
      },
      next: "week_end_step"
    },

    // =========================================================================
    // 4. SATURDAY KITCHEN QUEST: CARPATHIAN BANOSH, KOVBASA & BOGRACH FEAST
    // =========================================================================
    quest_carpathian_feast: {
      chapter: () => L("СУБОТНЯ КУХНЯ • КАРПАТСЬКИЙ БАНОШ, КОВБАСА Й БОГРАЧ", "SATURDAY KITCHEN • CARPATHIAN BANOSH, KOVBASA & BOGRACH"),
      bg: "kitchen",
      music: "bukovyna_hearth",
      lines: () => [
        {
          item: "banosh",
          note: "carpathian_cuisine",
          stage: {
            left: { char: "nino", mood: L("Гурманський захват!", "Gourmet Delight!"), emote: "🧀" },
            right: { char: "sofiya", mood: L("Тепла усмішка", "Warm Smile"), emote: "🍄" }
          },
          speaker: "nino",
          text: L(
            "«Вах, Петре, це ж справжня магія Карпат!» У монастирській пекарні над живим жаром у чавунці повільно булькає золотий гуцульський **банош** — кукурудзяна каша, зварена суто на густій домашній сметані без жодної краплі води! Зверху парують крихти овечої бринзи, хрумкі шкварки та лісові білі гриби!",
            "'Vakh, Petro, this is pure Carpathian magic!' Over live kitchen embers, golden Hutsul **banosh** simmers inside a heavy cast-iron pot—cornmeal slow-stirred exclusively in thick farm sour cream without a single drop of water, crowned with snowy crumbled sheep *brynza*, crispy golden *shkvarky*, and wild porcini mushrooms!"
          )
        },
        {
          item: "kovbasa",
          stage: {
            left: { char: "ostap", mood: L("Козацький апетит", "Cossack Appetite"), emote: "🧄" },
            right: { char: "darya", mood: L("Задоволений сміх", "Hearty Grin"), emote: "🔥" }
          },
          speaker: "ostap",
          text: L(
            "Старшина Чумак і професор Остап урочисто розгортають на дубовій дошці контрабандний скарб із західноукраїнського ешелону: рум'яне копчене кільце часникової **домашньої ковбаси**, пряну карпатську **пікницю** з паприкою, кров'янку та глиняний слоїк пекучого рубінового хрону з буряком!",
            "Starshina Chumak and Prof. Ostap unroll a smuggled parcel on the oak table: a gleaming wood-smoked ring of garlicky Ukrainian **domashnia kovbasa**, smoky paprika-spiced Carpathian **piknytsia** sausage, dark *krovianka*, and a clay crock of fiery ruby beetroot horseradish (*khrin*)!"
          )
        },
        {
          item: "bograch_deruny",
          stage: {
            left: { char: "valeria", mood: L("Сувора інспекція... майже", "Stern Inspection... Almost"), emote: "😳" },
            right: { char: "rajesh", mood: L("Щасливий подив", "Delighted Wonder"), emote: "✨" }
          },
          speaker: "valeria",
          text: L(
            "Двері кухні рвучко відчиняються: на порозі у своєму бездоганно суворому темно-чорному мундирі НКВС, накинутій на плечі шинелі й кашкеті з'являється майор Валерія. Вона хмурить брови... але аромат паприкового закарпатського **бограчу** й хрустких **дерунів** із грибною мачанкою змушує її на мить забути про протокол: «Товаришу Болбочан... я мушу... кхм... негайно продегустувати ці стратегічні калорії!»",
            "The kitchen door swings open: Major Valeria strides in wearing her razor-sharp dark NKVD officer uniform, draped greatcoat, and peaked cap, black leather gloves crisp. Her brow furrows—until the aroma of paprika-rich Transcarpathian **bograch** stew and crispy potato **deruny** with wild mushroom gravy hits her: 'Comrade Bolbochan... I am officially required to... ahem... confiscate a sample for caloric inspection!'"
          )
        }
      ],
      choicePrompt: () => L("КАРПАТСЬКИЙ ВЕЧІР НА КУХНІ — Яку страву подати першою?", "CARPATHIAN HEARTH FEAST — Which Dish Do You Serve First?"),
      choices: () => [
        {
          cardImg: "assets/items/banosh.jpg",
          cardSub: L("На густій сметані з бринзою та білими грибами", "Slow-cooked in sour cream with sheep brynza & porcini"),
          label: L("🍲 Подати гарячий гуцульський банош Валерії, Софії та Ніно", "🍲 Serve steaming Hutsul Banosh to Valeria, Sofiya & Nino"),
          tag: "🧀✨",
          effects: { affection: { valeria: 9, sofiya: 9, nino: 10 }, rubles: 16, suspicion: -4, noRivalry: true },
          next: "quest_carpathian_feast_end"
        },
        {
          cardImg: "assets/items/kovbasa.jpg",
          cardSub: L("Копчене кільце ковбаси, пікниця й рубіновий хрін", "Smoked garlic kovbasa, Carpathian piknytsia & ruby horseradish"),
          label: L("🌭 Нарізати домашню ковбасу з хроном для Дар'ї, Клави й 312-го батальйону", "🌭 Carve smoked Domashnia Kovbasa & Khrin for Darya, Klava & the 312th"),
          tag: "🔥💪",
          effects: { affection: { darya: 10, klava: 8, gena: 8 }, rubles: 16, battalion: 12, noRivalry: true },
          next: "quest_carpathian_feast_end"
        },
        {
          cardImg: "assets/items/bograch_deruny.jpg",
          cardSub: L("Вогняний закарпатський бограч і хрусткі деруни зі сметаною", "Paprika-rich bograch stew & crispy deruny with mushroom gravy"),
          label: L("🥘 Розлити пряний бограч і деруни Раджешу, Марті та всій команді!", "🥘 Ladle spicy Bograch & crispy Deruny for Rajesh, Marta & the whole team!"),
          tag: "🌶️💗",
          effects: { affection: { rajesh: 10, marta: 9, gena: 8, valeria: 6 }, rubles: 16, dignity: 8, noRivalry: true },
          next: "quest_carpathian_feast_end"
        }
      ]
    },

    quest_carpathian_feast_end: {
      chapter: () => L("СУБОТНЯ КУХНЯ • ТЕПЛО КАРПАТ УЗИМКУ", "SATURDAY KITCHEN • CARPATHIAN WARMTH"),
      bg: "kitchen",
      music: "bukovyna_hearth",
      lines: () => [
        {
          item: "banosh",
          stage: {
            left: { char: "valeria", mood: L("Смачно й сором'язливо", "Secretly Delighted"), emote: "💗" },
            right: { char: "nino", mood: L("Тост за Карпати!", "Toast to the Carpathians!"), emote: "🍷" }
          },
          text: L(
            "За пів години від чавунця баношу, кільця домашньої ковбаси й казана бограчу лишаються самі теплі посмішки. Раджеш захоплено записує рецепт карпатської паприки, Ніно визнає овечу бринзу «рідною сестрою кахетинського сулугуні», а майор Валерія потайки бере другу порцію баношу — не знімаючи свого грізного чорного кашкета.",
            "Half an hour later, only warm smiles remain of the cast-iron *banosh*, smoked *kovbasa*, and *bograch* cauldron. Rajesh enthusiastically copies down the Carpathian paprika blend, Nino declares sheep *brynza* 'the blood sister of Georgian sulguni,' and Major Valeria quietly helps herself to a second bowl of *banosh*—without taking off her stern dark officer cap."
          )
        }
      ],
      next: "week_after_quest"
    }
  });
})();
