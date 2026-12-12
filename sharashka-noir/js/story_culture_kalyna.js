// CULTURAL THEATER NATIONAL DRESS GALA (WEEK 17) & SPRING KALYNA SUNSET BY THE LAKE/RIVER (WEEK 22 + SUNDAY VENUE)
// Bilingual Ukrainian (UK) & English (EN) — Culturally Authentic, Respectful & Warm

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  const ROMANCE_CARDS = () => [
    { id: "valeria", uk: "Майор Валерія", en: "Major Valeria", subUk: "Російський кокошник і парчевий сарафан", subEn: "Russian Kokoshnik & Brocade Sarafan" },
    { id: "sofiya", uk: "Д-р Софія", en: "Dr. Sofiya", subUk: "Українська вишиванка, вінок і коралі", subEn: "Ukrainian Vyshyvanka, Vinok & Coral" },
    { id: "darya", uk: "Сержант Дар'я", en: "Sgt. Darya", subUk: "Молодецька російська косоворотка й чоботи", subEn: "Dashing Male-Cut Russian Kosovorotka" },
    { id: "nino", uk: "Ніно Кіпіані", en: "Nino Kipiani", subUk: "Грузинська картулі каба й манділі", subEn: "Georgian Kartuli Kaba & Mandili" },
    { id: "marta", uk: "Марта Ліндеманн", en: "Marta Lindemann", subUk: "Празький чеський крой", subEn: "Prague Bohemian Kroj" },
    { id: "klava", uk: "Клава Зайцева", en: "Klava Zaitseva", subUk: "Одеська святкова хустка й вишивка", subEn: "Odesite Festive Shawl & Blouse" },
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
    // 1. WEEK 17 — KLAVA'S BRIBED UNDERGROUND NOIR BAR: BANNED NATIONAL DRESSES
    // =========================================================================
    event_theater_national_dress: {
      chapter: () => L("ПІДПІЛЬНИЙ НУАР-БАР • ВЕЧІР ЗАБОРОНЕНИХ НАЦІОНАЛЬНИХ КОСТЮМІВ", "UNDERGROUND NOIR BAR • SECRET NIGHT OF BANNED NATIONAL DRESS"),
      bg: "noir_bar",
      music: "jazz",
      onEnter: (st) => {
        st.flags.theaterNationalDressDone = true;
      },
      lines: () => [
        {
          protagMood: L("Підпільна інтрига", "Speakeasy Intrigue"),
          note: "national_dress_gala",
          text: L(
            "Лютий 1944-го. У сталінському СРСР відкрито збиратися в автентичному національному вбранні й співати нецензуровані пісні — прямий квиток під статтю 58 за «буржуазний націоналізм». Тож Клава Зайцева провернула одеський шедевр: за дві пляшки кахетинського Сапераві, ящик мандаринів і пару рентген-платівок вона підкупила заступника міської адміністрації!",
            "February 1944. Under Stalin's regime, gathering openly in authentic national attire to sing uncensored folk songs is a fast ticket to Article 58 for 'bourgeois nationalism.' So Klava Zaitseva pulled off an Odesite masterpiece: for two bottles of Kakhetian Saperavi, a crate of tangerines, and three X-ray swing records, she bribed the town's deputy administrator!"
          )
        },
        {
          stage: { center: { char: "klava", mood: L("Одеська конспірація", "Odesite Mastermind"), emote: "🎷" } },
          speaker: "klava",
          text: L(
            "«На дверях з провулку висить табличка «ЗАЧИНЕНО НА ДЕЗІНФЕКЦІЮ ТРУБ», а внизу — наш підпільний нуар-бар «Оксамитовий льох»! — шепоче Клава, спускаючи нас цегляними сходами в тепле бурштинове світло свічок, диму й червоного оксамиту. — Сьогодні до другої ночі адміністрація глуха й сліпа. Тут свої: ветерани 312-го й тихі міські музиканти!»",
            "'Upstairs in the alley hangs a sign reading CLOSED FOR PLUMBING FUMIGATION, and down here is our secret noir bar—The Velvet Cellar!' Klava grins as she leads us down brick stairs into warm candlelight, mahogany, and crimson velvet. 'Until 2:00 AM, the town administration is officially deaf and blind. Only trusted 312th veterans and quiet musicians tonight!'"
          )
        },
        {
          cg: "cg_theater_backstage_dress",
          music: "bukovyna_hearth",
          speaker: "valeria",
          text: L(
            "За залізними дверима залаштункової комірчини стається головне диво ночі: майор Валерія приходить у своєму суворому темно-чорному мундирі НКВС «припинити незаконне зібрання»... а потім сама замикає засув, вішає темну шинель і кашкет на цвях у цегляній стіні й одягає старовинний петербурзький **парчевий сарафан і гаптований перлами російський кокошник**! А поруч сержант Дар'я Громова, категорично відмовившись від спідниць, хвацько застібає збоку комір чоловічої **російської косоворотки** з крученим поясом і високими чобітьми: «Ну що, пані майор — я сьогодні за вашого кавалера!»",
            "Behind the iron door of the cramped brick backroom comes the night's greatest surprise: Major Valeria marches in wearing her razor-sharp dark NKVD officer uniform to 'shut down an illegal gathering'... then quietly bolts the latch herself, hangs her dark greatcoat and peaked cap on a wall hook, and puts on an heirloom Leningrad **gold-brocade Russian sarafan and pearl-arched kokoshnik headdress**! Beside her, Sgt. Darya Gromova—flatly refusing any skirt—proudly buttons the asymmetric side-collar of a dashing **male-cut Russian kosovorotka tunic** with a tasseled silk cord belt and tall boots: 'At your service, Major—tonight I'm your cavalier!'"
          )
        },
        {
          cg: "cg_theater_backstage_dress",
          speaker: "sofiya",
          text: L(
            "Контраст між парами виходить напрочуд яскравий і шляхетний: ми з **Софією** — в автентичному **українському строї** (я у білій вишиванці з центральним червоно-чорним коміром і крайкою, Софія — у полтавській вишиванці, оксамитовій керсетці, плахті, кораловому намисті й квітковому вінку), а поруч — **Валерія в кокошнику й Дар'я в косоворотці**! Біля дзеркала Софія допомагає усміхненій **Ніно** поправити мереживну вуаль манділі над бордовою кахетинською картулі кабою.",
            "The contrast between the pairs is vivid and unmistakable: **Sofiya and I** stand in authentic **Ukrainian attire**—my center-embroidered red-and-black *vyshyvanka* and woven *krayka* beside Sofiya's Poltava *vyshyvanka*, velvet *kersetka*, *plakhta*, red coral *namysto*, and wildflower *vinok* wreath—right alongside **Valeria in her pearl Russian kokoshnik & sarafan and Darya in her side-buttoned Russian kosovorotka**! By the mirror, Sofiya helps laughing **Nino** pin her sheer lace *mandili* veil above her royal-burgundy Georgian *kartuli kaba*."
          )
        },
        {
          cg: "cg_theater_backstage_dress",
          speaker: "marta",
          text: L(
            "Марта, поправляючи срібну брошку на синьому корсеті чеського крою перед дзеркалом, усміхається: «У Празі забороняли чеські пісні, тут забороняють українські й грузинські... А в підвалі Клави ми на одну ніч — справжні!» Поруч Софія у полтавській синьо-золотій вишиванці й Клава в одеській хустці зустрічають високого усміхненого Раджеша у шовковому бенгальському панджабі зі склянками гарячого чаю. Кому допомогти перед виходом на камерну сцену бару?",
            "Fastening a silver brooch onto the laced blue bodice of her Bohemian *kroj*, Marta smiles in the bulb-lit mirror: 'They banned Czech songs in Prague, they ban Ukrainian and Georgian ones here... yet inside Klava's cellar, for one night we get to be real!' Beside her, Sofiya in a blue-and-gold Poltava *vyshyvanka* and Klava in her Odesite silk shawl greet tall smiling Dr. Rajesh in his ivory-and-gold Bengali *panjabi* carrying hot tea. Who should I help before stepping onto the cabaret stage?"
          )
        }
      ],
      choicePrompt: () => L("ЗА ЛАШТУНКАМИ НУАР-БАРУ — Кому допомогти перед підпільним виступом?", "NOIR BAR BACKROOM — Who Will You Help Before Stepping Onstage?"),
      choices: () => [
        {
          cardImg: "assets/chars/valeria_blush.jpg",
          cardPortrait: true,
          cardSub: L("Зав'язати стрічки перлового кокошника під шинелею на гачку", "Tie the ribbons of her pearl kokoshnik beneath her hanging NKVD coat"),
          label: L("Допомогти Валерії з перловим кокошником і сарафаном", "Help Valeria adjust her Russian kokoshnik & sarafan"),
          tag: "👑",
          onSelect: (st) => { st.flags.theaterHelper = "valeria"; },
          effects: { affection: { valeria: 10 }, noRivalry: true },
          next: "theater_backstage_help"
        },
        {
          cardImg: "assets/chars/nino_smile.jpg",
          cardPortrait: true,
          cardSub: L("Поправити кахетинський манділі й ритм картулі", "Check her Kakhetian veil & Kartuli tempo"),
          label: L("Допомогти Ніно перед грузинським танцем", "Help Nino prepare for her Georgian dance"),
          tag: "🍇",
          onSelect: (st) => { st.flags.theaterHelper = "nino"; },
          effects: { affection: { nino: 10 }, noRivalry: true },
          next: "theater_backstage_help"
        },
        {
          cardImg: "assets/chars/marta_smile.jpg",
          cardPortrait: true,
          cardSub: L("Перевірити старе піаніно бару й чеський крой", "Check the bar's upright piano & Czech kroj"),
          label: L("Допомогти Марті з чеським кроєм і нотами", "Help Marta with her Czech kroj & sheet music"),
          tag: "🎻",
          onSelect: (st) => { st.flags.theaterHelper = "marta"; },
          effects: { affection: { marta: 10 }, noRivalry: true },
          next: "theater_backstage_help"
        },
        {
          cardImg: "assets/chars/rajesh_smile.jpg",
          cardPortrait: true,
          cardSub: L("Відрепетирувати заборонену поезію Тагора", "Rehearse his uncensored Tagore verses"),
          label: L("Відрепетирувати декламацію з д-ром Раджешем", "Rehearse Tagore verses with Dr. Rajesh"),
          tag: "🪷",
          onSelect: (st) => { st.flags.theaterHelper = "rajesh"; },
          effects: { affection: { rajesh: 10 }, noRivalry: true },
          next: "theater_backstage_help"
        },
        {
          cardImg: "assets/chars/klava_smile.jpg",
          cardPortrait: true,
          cardSub: L("Перевірити засув, хабар і скрипку проф. Бергера", "Double-check the alley bolt, bribe & Berger's violin"),
          label: L("Допомогти Клаві, проф. Бергеру й Гені за лаштунками", "Help Klava, Prof. Berger & Gena lock down backstage"),
          tag: "🎷",
          onSelect: (st) => { st.flags.theaterHelper = "lev_gena"; },
          effects: { affection: { klava: 8, gena: 8 }, suspicion: -3, dignity: 5, noRivalry: true },
          next: "theater_backstage_help"
        }
      ]
    },

    theater_backstage_help: {
      chapter: () => L("ПІДПІЛЬНИЙ НУАР-БАР • ЗА ОКСАМИТОВОЮ ЗАВІСОЮ", "UNDERGROUND NOIR BAR • BEHIND THE VELVET CURTAIN"),
      bg: "noir_bar",
      music: "bukovyna_hearth",
      lines: (st) => {
        const h = st.flags.theaterHelper || "valeria";
        if (h === "valeria") {
          return [{
            stage: { center: { char: "valeria", mood: L("Таємна довіра", "Secret Trust"), emote: "👑" } },
            speaker: "valeria",
            text: L(
              "Мої пальці зав'язують шовкову стрічку старовинного перлового кокошника за її сріблястими косами, а прямо за спиною на гачку висить грізна темна шинель НКВС. Валерія стишує голос до шепоту, її смарагдові очі сяють тривогою й ніжністю: «Мамин святковий сарафан і кокошник лежали в скрині з тридцять сьомого, Петре... Твоя українська вишиванка й цей стрій на одній сцені без жодних наказів згори — заради цього варто було ризикнути».",
              "My fingers tie the silk ribbon of the heirloom pearl-trimmed *kokoshnik* behind her silver-blonde braids while her stern dark NKVD greatcoat hangs on the hook behind her. Valeria whispers, emerald-green eyes shining: 'My mother's festive *sarafan* and *kokoshnik* stayed locked in a trunk since thirty-seven, Petro... Seeing your Ukrainian *vyshyvanka* beside it freely, without state slogans—that's worth the risk.'"
            )
          }];
        }
        if (h === "nino") {
          return [{
            stage: { center: { char: "nino", mood: L("Гордість Кахетії", "Kakhetian Grace"), emote: "🍇" } },
            speaker: "nino",
            text: L(
              "Ніно випрямляє спину, плавно розводить руки в довгих золотисто-бордових рукавах і тихо наспівує ритм «Картулі»: «Нам заборонили наші княжі пісні, Петре — але за цими цегляними стінами сьогодні оживе вся Кахетія! Пообіцяй, що дивитимешся на мене з першого столика!»",
              "Nino lifts her chin, spreading her arms in the long gold-trimmed burgundy sleeves as she hums *Kartuli*: 'They banned our old mountain songs, Petro—yet behind these brick walls tonight, all of Kakheti breathes again! Promise you'll watch me from the front table!'"
            )
          }];
        }
        if (h === "marta") {
          return [{
            stage: { center: { char: "marta", mood: L("Празьке світло", "Prague Spark"), emote: "🎻" } },
            speaker: "marta",
            text: L(
              "Я допомагаю Марті розкласти пожовклі ноти Дворжака на старому піаніно бару. «Коли клавіші зазвучать під димом свічок, — шепоче вона в чеському крої, — уяви, що ми не в закритому місті на Уралі, а в маленькій кав'ярні біля Карлового мосту. Дякую, що розділив із нами цю небезпечну красу, Петре».",
              "I help Marta smooth her yellowed Dvořák score onto the speakeasy's upright piano. 'When the keys ring through the candlelight,' she whispers in her Bohemian *kroj*, 'pretend we aren't in a closed Ural town, but a hidden café by Charles Bridge. Thank you for sharing this dangerous beauty with us, Petro.'"
            )
          }];
        }
        if (h === "rajesh") {
          return [{
            stage: { center: { char: "rajesh", mood: L("Сяйво поезії", "Poetic Radiance"), emote: "🪷" } },
            speaker: "rajesh",
            text: L(
              "Раджеш вирівнює складки своєї вишитої шалі й тихо читає рядок Рабіндраната Тагора спершу бенгальською, а потім пошепки: «Де розум не знає страху, а голова піднесена високо...» Його тепла усмішка освітлює напівтемряву підвалу: «Навіть якщо свобода ховається в підпільному барі, Петре, вона все одно сильніша за будь-яку заборону!»",
              "Rajesh smooths his burgundy-gold *uttariya* shawl and recites Rabindranath Tagore first in melodic Bengali, then softly translated: '*Where the mind is without fear and the head is held high...*' His warm smile lights the brick alcove: 'Even when freedom has to hide in a cellar bar, Petro, it is still stronger than every ban!'"
            )
          }];
        }
        return [{
          stage: {
            left: { char: "lev", mood: L("Скрипка пам'яті", "Violin of Memory"), emote: "🎻" },
            right: { char: "klava", mood: L("Конспіраторка", "Speakeasy Queen"), emote: "🎷" }
          },
          speaker: "lev",
          text: L(
            "Клава підморгує, перевіряючи сталевий засув, поки проф. Лев Бергер бере пронизливу клезмерську фразу на скрипці, а бандура Чумака й голос Гени підхоплюють її в унісон. «Неймовірно, професоре...» — шепоче Гена. Бергер лагідно посміхається: «Сьогодні ми граємо все те, що нам наказали забути».",
            "Klava winks as she tests the iron cellar bolt while Prof. Lev Berger draws a soulful Klezmer phrase from his violin—answered by Chumak's bandura and Gena's awe-struck whisper. Berger smiles gently: 'Tonight we play everything they ordered us to forget.'"
          )
        }];
      },
      next: "theater_stage_performance"
    },

    theater_stage_performance: {
      chapter: () => L("ПІДПІЛЬНИЙ НУАР-БАР • ТАЄМНИЙ ВИСТУП І СТУК У ДВЕРІ", "UNDERGROUND NOIR BAR • SECRET PERFORMANCE & THE KNOCK"),
      bg: "noir_bar",
      music: "carpathian_bloom",
      lines: () => [
        {
          cg: "cg_theater_national_dress_ensemble",
          note: "national_dress_gala",
          protagMood: L("Захоплення й адреналін", "Defiant Pride"),
          text: L(
            "У димному бурштиновому світлі свічок оксамитова завіса камерної сцени бару розсувається. За столиками під цегляними склепіннями завмирають бійці 312-го й підпільні друзі Клави — ніби потрапили в заборонений сон. Скрипка проф. Бергера зливається з бандурою Чумака, Ніно пливе у шляхетному картулі, Марта розсипає акорди на піаніно, Раджеш читає Тагора, а весь наш гурт у заборонених вишиванках, крої та шовку тихо, пронизливо співає «Верховино, світку ти наш»!",
            "In smoky amber candlelight, the speakeasy's crimson stage curtain parts. At dark tables beneath brick arches, 312th veterans and Klava's trusted friends fall breathless as if stepping into a forbidden dream. Prof. Berger's Klezmer violin weaves into Chumak's bandura, Nino glides through *Kartuli*, Marta sends sparks across the upright piano, Rajesh speaks Tagore, and all nine of us—in banned *vyshyvankas*, *kroj*, *kartuli kaba*, and Bengali silk—sing *Verkhovyno* in glowing harmony!"
          )
        },
        {
          cg: "cg_theater_national_dress_ensemble",
          text: L(
            "Щойно зала вибухає приглушеними, гарячими оплесками й дзвоном келихів — раптом зверху, у залізні двері з провулку, лунає різкий, тривожний стукіт! У барі миттєво стихає музика: один із підручних Крутова щось запідозрив і вимагає відчинити!",
            "Just as the cellar erupts into hushed, radiant applause and clinking glasses—a sharp, ominous pounding rattles the iron alley door upstairs! Music freezes dead across the bar: one of Academician Krutov's snoopers got suspicious and is demanding entry!"
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Крижаний щит майора НКВС", "Ice-Cold NKVD Shield"), emote: "⚡" } },
          speaker: "valeria",
          text: L(
            "Не вагаючись ані секунди, Валерія хапає зі стільця свій темний мундир, накидає на плечі грізну чорну шинель НКВС, насуває кашкет на брови й крокує сходами вгору. За хвилину з темного провулку лунає її крижаний офіцерський голос: «ХТО СМІЄ ЗРИВАТИ ЗАСЕКРЕЧЕНУ ОПЕРАЦІЮ КОНТРРОЗВІДКИ?! ГЕТЬ ЗВІДСИ, ДОКИ Я НЕ ОФОРМИЛА ОРДЕР НА ВАШ АРЕШТ!» Кроки шпигуна панічно тікають у сніг — і підвал вибухає вдячним шепотом оплесків!",
            "Without a split-second's hesitation, Valeria snatches her razor-sharp dark NKVD greatcoat and peaked cap off the stage chair, throws the dark coat dramatically across her shoulders, and marches up the brick steps. Seconds later her ice-cold officer command slices through the snowy alley: 'WHO DARES COMPROMISE A CLASSIFIED COUNTER-INTELLIGENCE OPERATION?! VANISH BEFORE I WRITE YOUR ARREST WARRANT!' Panicked boots bolt down the street—and the cellar bursts into grateful whispered cheers!"
          )
        }
      ],
      effects: { suspicion: -6, battalion: 10, dignity: 16, bimba: 4 },
      choicePrompt: () => L("ОКСАМИТОВІ КАБІНКИ НУАР-БАРУ — Із ким розділити тихий келих і розмову при свічках?", "VELVET BOOTHS OF THE NOIR BAR — Who Will You Share a Quiet Candlelit Table With?"),
      choices: () =>
        ROMANCE_CARDS().map((c) => {
          const obj = window.CHARACTERS[c.id];
          return {
            cardImg: obj ? obj.img : "assets/cg/cg_theater_national_dress_ensemble.jpg",
            cardPortrait: true,
            cardSub: L(c.subUk, c.subEn),
            label: L(c.uk, c.en),
            tag: "🎷🕯️",
            onSelect: (st) => {
              st.flags.theaterBalconyPartner = c.id;
            },
            effects: { affection: { [c.id]: 14 }, noRivalry: true },
            next: "theater_balcony_encore"
          };
        })
    },

    theater_balcony_encore: {
      chapter: () => L("ПІДПІЛЬНИЙ НУАР-БАР • ОКСАМИТОВА КАБІНКА", "UNDERGROUND NOIR BAR • CANDLELIT VELVET BOOTH"),
      bg: "noir_bar",
      music: "tender",
      lines: (st) => {
        const pid = st.flags.theaterBalconyPartner || "valeria";
        const dialogues = {
          valeria: {
            moodUk: "Тріумф і ніжність", moodEn: "Triumph & Tenderness",
            uk: "У дальній оксамитовій кабінці Валерія знімає темний кашкет НКВС і всміхається з-під накинутої шинелі, під якою мерехтить золотом парчевий російський сарафан, а в руках вона бережно тримає перловий кокошник: «Уявляєш, Петре... уперше мій грізний мундир НКВС захистив живу пісню — і твою українську вишиванку, і мамин кокошник, і всіх наших друзів».",
            en: "In a shadowy crimson velvet booth, Valeria sets down her dark NKVD cap and smiles beneath her draped greatcoat—gold-brocade Russian *sarafan* shimmering underneath while she cradles her pearl *kokoshnik*: 'Imagine that, Petro... tonight my terrifying NKVD uniform protected real heritage—your Ukrainian *vyshyvanka*, my mother's *kokoshnik*, and every friend in this room.'"
          },
          sofiya: {
            moodUk: "Полтавська ніжність", moodEn: "Poltava Tenderness",
            uk: "Софія гріє долоні біля свічки в оксамитовій кабінці, її квітковий вінок, коралове намисто й синя полтавська вишивка мерехтять поруч із моєю вишиванкою: «Коли ми з тобою стояли на сцені парою у рідному українському строї, Полтава й Київ на мить ожили. Дякую за цей вечір, Петре».",
            en: "Sofiya warms her palms beside the booth candle, her wildflower *vinok*, coral beads, and Poltava *vyshyvanka* glowing beside mine: 'Standing onstage together as a Ukrainian pair in our true attire made Poltava and Kyiv feel alive again. Thank you for tonight, Petro.'"
          },
          darya: {
            moodUk: "Хвацька косоворотка!", moodEn: "Dashing in Kosovorotka!",
            uk: "Дар'я регоче над келихом квасу, хвацько поправляючи бічний комір своєї чоловічої російської косоворотки й шовковий пояс із китицями: «А що, професоре — визнай, із мене в косоворотці й чоботях вийшов куди кращий кавалер для Валерії, ніж усі московські штабісти! Хоча до твоєї козацької вишиванки мені ще рости!»",
            en: "Darya chuckles over a mug of dark kvass, tugging the side-buttoned collar of her male-cut Russian *kosovorotka* and tasseled belt: 'Admit it, Professor—in tall boots and a *kosovorotka*, I made a sharper cavalier beside Valeria's *kokoshnik* than any Moscow staff officer! Though your Ukrainian *vyshyvanka* still wins on style!'"
          },
          nino: {
            moodUk: "Сяйво картулі каба", moodEn: "Radiant in Kartuli Kaba",
            uk: "Ніно піднімає глиняний келих Сапераві в напівтемній кабінці, її мереживна манділі ловить тепле світло свічки: «За свободу, яку не можна закрити жодним указом, Петре! Сьогодні в цьому підпільному барі ти подарував мені цілу Грузію!»",
            en: "Nino raises a clay cup of Saperavi in the candlelit booth, her lace *mandili* catching warm amber light: 'To the freedom no decree can ever lock away, Petro! Tonight in this secret cellar bar, you gave me all of Georgia!'"
          },
          marta: {
            moodUk: "Празьке світло", moodEn: "Prague Light",
            uk: "Марта відкидається на червоний оксамит у своєму чеському крої й мрійливо посміхається під тихий джаз патефона: «Таємний бар, заборонена музика, вірні друзі... Колись війна скінчиться, Петре, і я поведу тебе в точно таку ж затишну кав'ярню у вільній Празі».",
            en: "Marta leans back into the crimson velvet in her Bohemian *kroj*, smiling softly to the bar's quiet gramophone: 'A secret cellar bar, forbidden music, loyal friends... Someday this war will end, Petro, and I'll take you to a candlelit café just like this in a free Prague.'"
          },
          klava: {
            moodUk: "Королева підпілля", moodEn: "Queen of the Underground",
            uk: "Клава грайливо цокається зі мною в напівтемряві й накидає край своєї одеської шовкової хустки мені на плече: «Ну що, професоре, скажи чесно — варті ті дві пляшки хабаря такого вечора?! Найкращий підпільний концерт від Одеси до Уралу — і все під самісіньким носом у Крутова!»",
            en: "Klava clinks glasses with a triumphant wink, draping the corner of her Odesite silk shawl across my shoulder: 'Tell me honestly, Professor—weren't those two bribe bottles worth every drop?! The finest underground show from Odesa to the Urals—pulled off right under Krutov's nose!'"
          },
          rajesh: {
            moodUk: "Тепло Калькутти", moodEn: "Calcutta Warmth",
            uk: "Раджеш складає долоні в теплому жесті вдячності, його золотий бенгальський панджабі мерехтить у світлі свічки: «У Москві мені казали, що культури мають розчинитися в гаслах. А тут, у таємному підвалі, я побачив справжнє серце кожного народу. Я щасливий, що залишився біля тебе, Петре».",
            en: "Rajesh folds his palms in warm gratitude, his ivory-and-gold Bengali *panjabi* glowing beside the candle: 'In Moscow they lectured that cultures must dissolve into slogans. Down here in a secret cellar, I saw the true living heart of every people. I am so glad I stayed beside you, Petro.'"
          },
          gena: {
            moodUk: "Щира гордість", moodEn: "Heartfelt Pride",
            uk: "Гена тихо торкається синьо-білої вишивки на грудях і дивиться на вогник свічки: «Знаєш, Петре... я раніше думав, що лише формули мають вагу. А сьогодні, коли ми ризикували всім заради однієї вільної ночі й пісні... я нарешті зрозумів, що таке гідність».",
            en: "Gena quietly traces the blue-and-white embroidery on his chest, gazing into the candle flame: 'You know, Petro... I used to think only formulas on a blackboard mattered. Tonight—risking everything for one free evening and a real song—I finally understand what dignity means.'"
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
            stage: { center: { char: pid, mood: L("Таємниця, що гріє", "A Secret That Keeps Us Warm"), emote: "✨" } },
            text: L(
              "Перед світанком ми парами вислизаємо з чорного ходу нуар-бару назад до монастиря, сховавши заборонені вишиванки, картулі каба, крой і шовк під зимові пальта — але тепло цієї підпільної ночі вже не забере жодна перевірка.",
              "Before dawn we slip out the noir bar's back alley in pairs toward the monastery, tucking our banned *vyshyvankas*, *kartuli kaba*, *kroj*, and silk beneath winter coats—carrying a warmth no inspection can ever confiscate."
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
