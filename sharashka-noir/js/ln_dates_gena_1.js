// NOVELLA-LENGTH WEEKEND DATES 1–3: ASPIRANT GENA PYATAKOV (UK + EN BILINGUAL)
// Scenes: date_gena_cafe (+ _a/_b/_c), date_gena_cinema (+ _a/_b/_c), date_gena_town (+ _a/_b/_c)
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // DATE 1: CAFÉ 'MOROZHENOYE' — FIRST SILVER COUPE OF PLOMBIR & NAPKINS
    // =========================================================================
    date_gena_cafe: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • КАФЕ «МОРОЗИВО»: ПЕРШИЙ СРІБНИЙ ПЛОМБІР", "SUNDAY DATE • CAFÉ 'MOROZHENOYE': FIRST SILVER PLOMBIR"),
      bg: "cafe",
      item: "plombir",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Недільний спокій", "Sunday Composure"),
          text: L(
            "За запітнілими мереживними фіранками кафе «Морозиво» пахне справжньою ваніллю, смаженим цикорієм і вологим хутром недільних відвідувачів. Із кутової радіоли тихо шелестить приглушений мідний джаз, а навпроти мене за круглим мармуровим столиком сидить двадцятитрирічний аспірант Гена П'ятаков — світло-русявий чуб старанно пригладжений водою з-під крана, хоча одне вперте пасмо вже стрімко злетіло вгору, а манжети потертого сірого светра відіпрані господарським милом аж до рожевої вовни.",
            "Behind the steamed lace curtains of Café *Morozhenoye*, the warm air smells of real vanilla, roasted chicory, and damp winter coats. Muted brass jazz purrs from a corner radiola while twenty-three-year-old Aspirant Gena Pyatakov sits opposite me at a round marble table—tousled sandy-blonde hair hastily flattened with tap water, one rebellious lock already springing upright, and the cuffs of his frayed grey wool sweater scrubbed clean with laundry soap."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Світський академізм", "Cosmopolitan Pose"), emote: "🎩" } },
          speaker: "gena",
          text: L(
            "Він сидить струнко, мов на захисті дисертації, вчепившись обома руками в тиснену картонну картку меню. «Загалом, Петре Миколайовичу, я погодився на цю вилазку суто з міркувань гігієни розумової праці. Теоретикові іноді корисно проінспектувати міські заклади громадського харчування, хоча після великих інститутських їдалень подібні кондитерські салони видаються мені дещо провінційними».",
            "He sits bolt upright as though defending a doctoral thesis, gripping the embossed cardboard menu in both hands. \"Strictly speaking, Petro Mykolaiovych, I agreed to this excursion purely for cerebral hygiene. A theorist ought occasionally to inspect municipal catering establishments, though compared to major institute dining halls I find confectionery parlors rather provincial.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лагідна іронія", "Gentle Deadpan"),
          text: L(
            "Я неквапом підкручую кінчик вуса й ледь нахиляю голову: «Надзвичайно глибоке спостереження, Геннадію. Особливо якщо врахувати, що ви тримаєте прейскурант догори дриґом — хіба що в Зарічному-404 запровадили інверсну кириличну гастрономію».",
            "I smooth one tip of my handlebar mustache and incline my head gravely. \"A devastatingly worldly critique, Gennadiy. Doubly impressive given that you are holding the dessert tariff upside down—unless Zarechny-404 has pioneered inverted Cyrillic gastronomy.\""
          )
        },
        {
          music: "comedy",
          stage: { center: { char: "gena", mood: L("Пунсова паніка", "Scarlet Recovery"), emote: "💢" } },
          speaker: "gena",
          text: L(
            "Картонне меню перевертається з навколозвуковою швидкістю, а вуха Гени миттєво спалахують малиновим жаром. «Я... я просто перевіряв щільність целюлози на світло!» — бурмоче він, а коли до столика підходить офіціантка з блокнотом, розгублено бігає ясними синьо-сірими очима по французьких назвах тістечок і занадто гучно випалює: «Нам те, що має найвищий калорійний коефіцієнт корисної дії! І кип'яток!»",
            "The cardboard menu flips right-side up at near-sonic speed as Gena's ears flare bright crimson. \"I—I was merely inspecting the paper stock's cellulose grain against the window light!\" he mutters—and when the waitress arrives with her pad, his bright blue-grey eyes dart wildly across three unfamiliar pastry names before he barks: \"Bring us whichever item possesses the highest caloric efficiency! Plus boiled water!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Салонна ввічливість", "Salon Smoothness"),
          text: L(
            "Не змигнувши оком, я м'яко усміхаюся офіціантці: «Перекладаючи з мови теоретичної фізики — дві високі креманки вершкового пломбіру з вишневим варенням, два свіжі заварні еклери й порцеляновий чайник міцного грузинського чаю з лимоном, будьте ласкаві».",
            "Without batting an eyelash, I offer the waitress a courtly nod. \"Translated from theoretical physics, madam—two tall silver coupes of creamy vanilla *plombir* with sour-cherry preserves, two fresh custard éclairs, and a porcelain pot of strong Georgian black tea with lemon, if you please.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Науковий реванш", "Lecturing Bravado"), emote: "📐" } },
          speaker: "gena",
          text: L(
            "Щойно офіціантка відходить, Гена рішуче вихоплює з нагрудної кишені авторучку, розгладжує на мармурі трикутну паперову серветку й переходить у контрнаступ: «Між іншим, морозиво — банальна колоїдна емульсія з жахливо неоптимальною прихованою теплотою плавлення! Якщо радіус кристалічного зародка перевищує критичний поріг Гіббса—Томсона, уся ваша буржуазна кулінарія зводиться до тривіального фазового переходу першого роду!»",
            "The instant the waitress departs, Gena whips his fountain pen from his breast pocket, flattens a triangular paper napkin across the marble, and launches a counter-offensive. \"Incidentally, ice cream is a pedestrian colloidal emulsion with dreadfully suboptimal latent heat of fusion! Once crystal nucleation exceeds the Gibbs-Thomson radius, all this bourgeois confectionery reduces to a trivial first-order phase transition!\""
          )
        },
        {
          protagMood: L("Уважна тиша", "Quiet Observation"),
          text: L(
            "Він завзято креслить диференціали просто поверх паперового мережива серветки, а я підпираю щоку долонею й слухаю, відчуваючи дивний щем. Хлопець виставляє рівняння поперед себе, наче броньовані щитки — щоразу, коли кімната навколо стає надто затишною, чистою й лагідною для того світу, з якого він вийшов.",
            "He slashes differential operators right across the napkin's embossed paper lace while I rest my cheek on two fingers and listen, struck by a quiet ache. The boy deploys equations ahead of himself like armor plating whenever a room feels too soft, too warm, or too gentle for the world that raised him."
          )
        },
        {
          item: "plombir",
          text: L(
            "За хвилину на мереживні підставки перед нами лягають дві важкі, вкриті матовим інеєм мельхіорові креманки на точених ніжках. Пружні кульки білосніжного пломбіру виблискують під темно-рубіновим вишневим сиропом, а поруч на блюдцях лежать золотаві заварні еклери, щедро припорошені цукровою пудрою. У повітрі розливається густий аромат справжньої ванілі.",
            "Moments later, two heavy, frost-beaded silver coupes on turned stems settle onto lace doilies between us. Ivory spheres of rich *plombir* glisten beneath ruby-dark sour-cherry preserves, flanked by two golden custard éclairs snowed in powdered sugar. The unmistakable perfume of real Bourbon vanilla rises through the tea steam."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Завмер на півслові", "Frozen Mid-Equation"), emote: "🍨" } },
          speaker: "gena",
          text: L(
            "«...і тому коефіцієнт теплопровідності переохолодженої...» — голос Гени раптом обривається. Перо завмирає за міліметр над розписаною серветкою, а його ясні синьо-сірі очі опускаються на вкриту сріблястим інеєм чашу й стежать, як важка вишнева крапля повільно сповзає по білій кульці.",
            "\"...which proves the thermal conductivity of supercooled—\" Gena's voice cuts clean off. His pen hovers a millimeter above the ink-scrawled napkin as his bright blue-grey eyes drop to the frosted silver goblet, tracking a single heavy ruby drop sliding slowly down the ivory sphere."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Ненав'язлива тактовність", "Unobtrusive Grace"),
          text: L(
            "Я навмисне повертаю голову до засніженого бульвару за вікном і неквапом наливаю чай крізь срібне ситечко, даючи йому кілька секунд залишитися з цією креманкою сам на сам — без жодного свідка.",
            "Deliberately turning my gaze toward the snowy boulevard beyond the lace pane, I pour our tea unhurriedly through the silver strainer, granting him a few private seconds alone with that coupe and no observer watching."
          )
        },
        {
          music: "tender",
          stage: { center: { char: "gena", mood: L("Обеззброєний подив", "Disarmed Wonder"), emote: "✨" } },
          text: L(
            "Тоненько дзенькає десертна ложечка об холодний метал. Минає секунда, третя, п'ята — тиша за нашим столиком стає такою повною, що навіть саксофон у радіолі здається далеким. Коли я знову переводжу погляд, Гена сидить із ложечкою біля губ, а його синьо-сірі очі широко розплющені й беззахисно ясні: уся колюча аспірантська бравада розтанула від першого ж дотику вершкового холоду.",
            "A small dessert spoon clinks softly against chilled metal. One second passes, three, five—until the quiet across our marble table feels deeper than the muted saxophone in the corner. When I glance back, Gena hasn't lowered the spoon from his lips; his blue-grey eyes have gone wide and unguardedly luminous, every ounce of prickly academic bravado melted on first contact."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Дитяче зачарування", "Startled Awe"), emote: "🍨" } },
          speaker: "gena",
          text: L(
            "Він обережно ковтає, дивлячись у срібну чашу з майже ображеним подивом, і ледь чутно шепоче сам до себе: «Чекайте... але ж воно одночасно холодне й тепле. Чому холодні вершки на смак такі теплі?»",
            "He swallows carefully, staring down into the silver bowl in almost indignant disbelief, and whispers barely loud enough to hear: \"Wait... it's freezing and warm at the exact same time. How can cold cream taste warm?\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тепла усмішка у вуса", "Warmth Beneath the Mustache"),
          text: L(
            "«Харчові хіміки пояснюють це молочним жиром, який м'яко огортає температурні рецептори», — тихо відповідаю я над чашкою чаю. «А київські поети називають це просто недільним пообіддям».",
            "\"Food chemists attribute it to butterfat enveloping the thermal receptors,\" I murmur gently over the rim of my teacup. \"Kyiv poets, on the other hand, simply call it a Sunday afternoon.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тиха сповідь", "Quiet Confession"), emote: "❄️" } },
          speaker: "gena",
          text: L(
            "Гена повільно проводить кінчиком пальця з чорнильною цяткою по візерунчастому краю креманки, і голос його раптом тихішає. «У Дніпрі, в сьомому дитбудинку, нам на недільний полуденок видавали сірий квадратик пресованого бурякового цукру, вареного з цикорієм. А коли зимовими вечорами колону водили строєм по проспекту Карла Маркса, старші хлопці прилипали носами до вітрини кафе \"Аврора\" — дивилися, як родини в хутряних комірах їдять білі кульки з отаких самих срібних вазочок».",
            "Gena slowly traces the scalloped rim of the silver goblet with one ink-smudged fingertip, his voice dropping low. \"Back in Dnipro, at Orphanage Number Seven, our Sunday sweet ration was a grey square of pressed beet-sugar boiled with chicory. On winter evenings when they marched our column down Karl Marx Prospect, the older boys pressed their noses against the lit plate glass of Café *Avrora*—watching families in fur collars eat white spheres out of silver dishes just like these.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Крива беззахисна усмішка", "Vulnerable Half-Smile"), emote: "💧" } },
          speaker: "gena",
          text: L(
            "Він криво, трохи винувато всміхається кутиком губ, не підводячи погляду. «Я тоді відтягував малих за рукави від скла й сердито доводив їм, що від солодкого псується зоровий нерв і тупішає голова в арифметиці. Клявся всім у спальні, що терпіти не можу морозива. Виходить... паршивий із мене був брехун, Петре Миколайовичу».",
            "He gives a crooked, self-conscious half-smile without lifting his gaze. \"I used to yank the little ones back from the glass by their sleeves and lecture them fiercely that sweets rotted the optic nerve and made you hopeless at arithmetic. Swore to the whole dormitory I couldn't stand ice cream. Turns out... I was an awful liar, Petro Mykolaiovych.\""
          )
        },
        {
          protagMood: L("Ніжна турбота", "Fierce Quiet Tenderness"),
          text: L(
            "Десь під ребрами стискається тихе, гостре тепло. Не кажучи жодного пафосного слова, я беру зі столу його списану диференціалами серветку, задумливо схиляю голову над третім рядком — а лівою рукою непомітно перекладаю свій незайманий заварний еклер із глянцевою вишнею просто на його блюдце.",
            "Something warm and fiercely protective tightens behind my ribs. Without uttering a single grand word, I pick up his equation-covered paper napkin with my right hand, tilt my head as though studying line three—and with my left quietly slide my untouched, cherry-topped custard éclair onto his porcelain saucer."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Палаюча вдячність", "Crimson Gratitude"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Гена миттєво помічає маневр і заливається густим рум'янцем аж до коренів скуйовдженого русявого волосся. «П-Петре Миколайовичу, та це ж ваша порція! Я ж не для того розповів, щоб ви мені пайку віддавали, я не малий!» — слабко протестує він, хоча синьо-сірі очі мимоволі світяться, не в силі відірватися від пухкої глазурі.",
            "Gena catches the sleight of hand immediately, a deep crimson tide sweeping up his throat to the roots of his tousled sandy-blonde hair. \"P-Petro Mykolaiovych, that's your half of the order! I didn't tell you that so you'd hand me charity rations—I'm not a kid!\" he protests weakly, though his bright blue-grey eyes cannot tear themselves away from the glistening pastry."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Бездоганний покерфейс", "Impeccable Poker Face"),
          text: L(
            "«Пайку?» — дивуюся я з найсерйознішим київським виразом обличчя, постукуючи ложечкою по його формулі на серветці. «Мій подільський терапевт суворо заборонив мені заварний крем перед перевіркою крайових умов задачі Стефана з рухомою межею фаз. Ви просто рятуєте здоров'я старшого наукового співробітника, Геннадію».",
            "\"Charity rations?\" I reply with deadpan Kyiv gravity, tapping his napkin equation lightly with my teaspoon. \"My physician in Podil strictly forbade me choux pastry prior to auditing boundary conditions on Stefan's moving-interface problem. You are performing an urgent medical service for senior staff, Gennadiy.\""
          )
        }
      ],
      choicePrompt: () => L(
        "Гена червоніє над двома еклерами й срібною креманкою пломбіру, вперше дозволивши собі не ховатися за колючками. Як повести цю мить?",
        "Flushed crimson above two éclairs and his silver coupe of plombir, Gena has lowered his prickly armor for the first time. How do you meet the moment?"
      ),
      choices: () => [
        {
          label: L(
            "Замовити йому ще тарілку гарячих трубочок із кремом і лагідно стерти великим пальцем цукрову пудру з кутика його губ.",
            "Order a second hot pastry plate for him and gently brush a fleck of powdered sugar from the corner of his lip."
          ),
          tag: L("Гена +13💗 | Рублі -3 | Гідність +5", "Gena +13💗 | Rubles -3 | Dignity +5"),
          effects: { affection: { gena: 13 }, rubles: -3, dignity: 5, noRivalry: true },
          next: "date_gena_cafe_a"
        },
        {
          label: L(
            "Дістати власне перо й разом вивести на серветці жартівливу варіаційну теорему «оптимальної траєкторії поїдання пломбіру».",
            "Uncap your fountain pen and solve a whimsical 'optimal plombir-melting variational calculus' proof together on the café napkin."
          ),
          tag: L("Гена +10💗 | Бімба +4%", "Gena +10💗 | Bimba +4%"),
          effects: { affection: { gena: 10 }, bimba: 4, noRivalry: true },
          next: "date_gena_cafe_b"
        },
        {
          label: L(
            "Поблажливо пожартувати при офіціантці, що ваш молодий аспірант уперше в житті бачить справжні срібні креманки.",
            "Tease him patronizingly in front of the waitress about never having eaten in a real café."
          ),
          tag: L("Гена -10💗 | Образа +1", "Gena -10💗 | Resentment +1"),
          effects: { affection: { gena: -10 }, resentment: { gena: 1 }, noRivalry: true },
          next: "date_gena_cafe_c"
        }
      ]
    },

    date_gena_cafe_a: {
      bg: "cafe",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Щедра ніжність", "Quiet Indulgence"),
          text: L(
            "Перехопивши погляд офіціантки, я непомітно кладу на край мармуру три рублі й замовляю ще теплу порцелянову тарілку хрустких листкових трубочок зі збитими вершками — «суто для повноти калориметричної серії». Гена намагається насупитися, але вже за пів хвилини з блаженним хрускотом розправляється з обома еклерами.",
            "Catching the waitress's eye, I slip three rubles quietly onto the marble rim and order a warm porcelain plate of flaky puff-pastry *trubochki* piped with whipped cream—'strictly to complete our calorimetric dataset.' Gena tries to scowl on principle, yet within thirty seconds he is blissfully demolishing both éclairs."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Цукрова пудра на губах", "Sugar-Dusted Bliss"), emote: "🍰" } },
          text: L(
            "На кутику його верхньої губи лишається білий півмісяць цукрової пудри. Не роблячи з цього події, я злегка нахиляюся через мармуровий столик і кінчиком великого пальця м'яко стираю солодкий пилок із теплої шкіри біля його вуст.",
            "A powdery white crescent of confectioner's sugar lingers at the corner of his upper lip. Making no ceremony of it, I lean gently across the small marble table and brush the sweet dust lightly from the warm corner of his mouth with my thumb."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Затамований подих", "Breathless Stillness"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Гена миттєво завмирає, забувши навіть ковтнути. Його вії здригаються, подих гаряче торкається моєї фаланги, а в широко розплющених синьо-сірих очах спалахує така беззахисна, трепетна ніжність, ніби до нього вперше за двадцять три роки торкнулися без наказу й без осуду.",
            "Gena freezes completely still, forgetting even to breathe. His lashes flutter, warm breath grazing my knuckle, while his wide blue-grey eyes fill with a startled, aching softness—as though in twenty-three years nobody had ever touched him simply out of tenderness."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тихе сяйво", "Quiet Radiance"), emote: "✨" } },
          speaker: "gena",
          text: L(
            "«Дякую вам... Петре», — ледь чутно вимовляє він уперше без по батькові, ховаючи щасливу усмішку за краєм чашки з лимонним чаєм, і обережно складає нашу розписану формулами серветку у внутрішню кишеню біля самого серця.",
            "\"Thank you... Petro,\" he murmurs barely above a whisper—dropping my patronymic for the very first time, hiding a radiant smile behind his lemon teacup before folding our equation-scrawled napkin carefully into the breast pocket over his heart."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_cafe_b: {
      bg: "cafe",
      music: "jazz",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Азарт співавтора", "Playful Co-Author"),
          text: L(
            "Я відкручую ковпачок власного пера й пририсовую під його рівнянням на серветці функціонал Ейлера—Лагранжа: «Раз ми вже в лабораторії, товаришу П'ятаков, знайдіть мені екстремаль траєкторії ложки, яка мінімізує втрати пломбіру на танення за конвекції від гарячого чаю».",
            "Uncapping my own fountain pen, I inscribe an Euler-Lagrange functional directly beneath his sketch on the sugar-dusted napkin. \"Since we are conducting field research, Comrade Pyatakov—derive the spoon trajectory extremal minimizing plombir melt loss under convective radiation from the teapot.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Захоплений сміх", "Infectious Laughter"), emote: "📐" } },
          speaker: "gena",
          text: L(
            "Очі Гени спалахують чистим захватом, і він раптом розсміявся — дзвінко, молодо, без жодної оглядки на сусідні столики! Наминаючи мій еклер лівою рукою, правою він стрімко вписує граничну умову для вишневого сиропу як теплоізоляційного шару.",
            "Gena's blue-grey eyes ignite with pure delight and he bursts out laughing—clear, boyish, wholly unguarded, oblivious to the neighboring tables! Eating the second éclair one-handed, he furiously scribbles a boundary term treating sour-cherry syrup as an insulating ablative shield."
          )
        },
        {
          text: L(
            "За двадцять хвилин три кафешні серветки вкриваються блискучими варіаційними викладками з рожевими плямами від вишні. Між жартами про в'язкість заварного крему ми випадково знаходимо елегантне наближення для рухомого теплового фронту в нашій робочій решітці.",
            "Within twenty minutes three embossed café napkins are covered in brisk variational proofs spotted pink with cherry syrup—and somewhere between jokes about custard viscosity, we stumble onto a remarkably clean approximation for moving thermal fronts in our reactor lattice."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Сяючий спільник", "Glowing Accomplice"), emote: "✨" } },
          speaker: "gena",
          text: L(
            "Вишкрібаючи ложечкою останню солодку краплю з мельхіорового дна, Гена дивиться на мене з теплою, відданою гордістю: «Знаєте, Петре Миколайовичу... у кафе \"Аврора\" на Карла Маркса точно не вміли так брати інтеграли».",
            "Scraping the final sweet drop from the bottom of his silver coupe, Gena looks across the marble at me with warm, devoted pride. \"You know, Petro Mykolaiovych... nobody inside Café *Avrora* on Karl Marx Prospect ever integrated half this well.\""
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_cafe_c: {
      bg: "cafe",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Невдалий снобізм", "Misjudged Patronizing Wit"),
          text: L(
            "Коли офіціантка проходить повз наш столик із тацею, я з легкою світською посмішкою киваю на Гену: «Не судіть суворо нашого молодого фізика, люба пані — ми сьогодні вперше привчаємо дніпровську науку до справжнього столового срібла й тістечок».",
            "As the waitress passes our corner with her brass tray, I offer a dry salon chuckle and nod toward Gena. \"Forgive our young physicist his wide eyes, my good woman—today marks his inaugural encounter with civilized dessert silver and real pastry.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Крижане заціпеніння", "Shuttered Freeze"), emote: "❄️" } },
          text: L(
            "Офіціантка ввічливо всміхається й іде далі, але світло в синьо-сірих очах Гени гасне тієї ж миті, ніби за вітриною вимкнули рубильник. Він дуже рівно й беззвучно кладе десертну ложечку поруч із недоїденою креманкою.",
            "The waitress chuckles politely and moves on, yet the light inside Gena's blue-grey eyes clicks off instantaneously, as though someone had thrown a master breaker behind a shopwindow. Very carefully and silently, he lays his silver spoon down beside the half-eaten coupe."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Застібнута броня", "Armored Dignity"), emote: "💢" } },
          speaker: "gena",
          text: L(
            "«Дякую за наочний урок етикету, Петре Миколайовичу», — вимовляє він рівним, кришталево сухим голосом, дістаючи з кишені потерті три карбованці й кладучи їх під блюдце за свою половину рахунку. «Рівень глюкози відновлено. Мені час повертатися до розрахунків четвертого сектора».",
            "\"Thank you for the etiquette demonstration, Petro Mykolaiovych,\" he says in a flat, brittle voice, pulling three creased ruble notes from his pocket and sliding them beneath his saucer to cover his exact share. \"My glucose deficit is resolved. I ought to return to Sector Four's calculations.\""
          )
        },
        {
          protagMood: L("Гіркий жаль", "Heavy Regret"),
          text: L(
            "Він підводиться, коротко киває й виходить крізь дзвінкі двері кафе на мороз, залишивши розписану формулами серветку зім'ятою, а другий вишневий еклер — холонути на мармурі як німий докір моєму дурному язикові.",
            "Rising abruptly, he gives a stiff nod and steps out through the jingling café door into the frost, leaving the equation-covered napkin crumpled and the second cherry éclair cooling untouched on the marble—a silent indictment of my careless tongue."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // DATE 2: DOM KULTURY VELVET CINEMA — SCI-FI ROCKET PHYSICS & ROW TWELVE
    // =========================================================================
    date_gena_cinema: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • БУДИНОК КУЛЬТУРИ: РАКЕТИ Й ТЕПЛО В ДВАНАДЦЯТОМУ РЯДУ", "SUNDAY DATE • DOM KULTURY CINEMA: ROCKET PHYSICS IN ROW TWELVE"),
      bg: "cinema",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Оксамитова півтемрява", "Velvet Semi-Darkness"),
          text: L(
            "Дванадцятий ряд кінозалу Будинку культури Зарічного-404 зустрічає нас потертим малиновим плюшем крісел, запахом смаженого насіння, теплої целулоїдної плівки й натертого мастикою паркету. Під стелею з тріскотом спалахує вугільна дуга проектора: сріблястий конус світла з міріадами пилинок прорізає темряву, і на високому полотні оживає довоєнна науково-фантастична феєрія «Космічний рейс».",
            "Row Twelve of the Zarechny-404 *Dom Kultury* cinema greets us with worn crimson plush seats and the nostalgic aroma of roasted sunflower seeds, warm celluloid, and cedar floor wax. Up in the booth the carbon-arc projector crackles alive; a silver cone of dancing dust motes pierces the dimness as the pre-war Soviet space adventure *Cosmic Voyage* flickers onto the tall screen."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Суворий рецензент", "Stern Scientific Critic"), emote: "🎬" } },
          speaker: "gena",
          text: L(
            "Схрестивши руки на грудях із відіпраними манжетами сірого светра, Гена поважно нахиляється до мене: «Попереджаю одразу, Петре Миколайовичу: я прийшов сюди суто перевірити рівень науково-популярної грамотності кінематографа. Обіцяю мовчати як риба — жодного слова від першого титру до фіналу!»",
            "Folding his arms across his scrubbed grey sweater cuffs, Gena leans over with grave solemnity. \"Let the record reflect, Petro Mykolaiovych, that I agreed to this matinee strictly to audit the scientific literacy of popular cinema. I vow absolute silence—not a single syllable from opening title to final reel!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тихе парі з собою", "Private Inner Wager"),
          text: L(
            "Я зручніше вмощуюся у вичовганому оксамитовому кріслі, пригладжую вуса в мерехтливому срібному відблиску екрана й подумки даю обітниці мовчання товариша П'ятакова три з половиною хвилини.",
            "Settling comfortably into the worn velvet seat, I smooth my mustache in the flickering silver glow and privately give Comrade Pyatakov's vow of silence three and a half minutes."
          )
        },
        {
          text: L(
            "Гена героїчно тримається три хвилини сорок дві секунди. На екрані гігантський обтічний ракетоплан із гуркотом мчить по короткій сталевій естакаді над Москвою, щоб одним вибуховим залпом вистрілити екіпаж просто на Місяць.",
            "Gena holds out heroically for three minutes and forty-two seconds. Up on screen, a colossal streamlined spaceplane hurtles down an inclined steel ramp over Moscow to catapult its crew straight to the Moon in one explosive burst of sparks."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Обурений шепіт", "Outraged Whisper-Rant"), emote: "🚀" } },
          speaker: "gena",
          text: L(
            "Гена підскакує в кріслі й припадає губами до самого мого вуха — так близько, що його розкуйовджений світло-русявий чуб лоскоче мою скроню: «Двадцять чотири же! Петре Миколайовичу, та поділіть квадрат другої космічної швидкості на чотириста метрів естакади! Одинадцять і дві десятих кілометра за секунду! Вони ж не космонавтів запустили — вони розмазали трьох академіків малиновим варенням по кормовій перегородці!»",
            "Gena bolts upright in Row Twelve and presses right up to my ear—close enough that his tousled sandy-blonde hair brushes my temple—hissing in horrified indignation: \"Twenty-four Gs! Petro Mykolaiovych, divide escape velocity squared across a four-hundred-meter ramp! Eleven point two kilometers per second! They haven't launched cosmonauts, they've compressed three Academicians into raspberry jam along the rear bulkhead!\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Прикушений кулак", "Biting His Knuckles"), emote: "💢" } },
          text: L(
            "За два ряди попереду огрядний старшина артилерії обертається з грізним «Тс-с-с!». Гена винувато втягує голову в плечі на п'ять сантиметрів нижче, але його ясні синьо-сірі очі продовжують палати срібним вогнем у відсвіті екрана, поки він кусає кісточки пальців, стримуючи ще п'ять балістичних заперечень.",
            "Two rows ahead, a broad-shouldered artillery sergeant turns around with a thunderous *\"Shh!\"* Gena ducks two inches lower in his plush chair, bright blue-grey eyes still blazing silver in the screen reflection as he bites his knuckles to hold back five further ballistic objections."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Незворушний шепіт", "Deadpan Stage Whisper"),
          text: L(
            "Я ледь подаюся до нього — так, що кінчик мого вуса майже торкається його гарячого вуха, — і оксамитовим пошепком додаю: «Гірше того, Геннадію: манометр у кабіні щойно впав до абсолютного вакууму, а корабельний кіт спокійнісінько вмиває лапу й навіть не закипає. Харківська термодинаміка явно не дійшла до \"Мосфільму\"».",
            "Tilting my head slightly closer so the tip of my mustache nearly grazes his warm ear, I murmur back in a velvety stage whisper: \"Far worse, Gennadiy—their cabin barometer just dropped to hard vacuum while the ship's cat continues washing its paw without boiling. Clearly Kharkiv thermodynamics never reached Mosfilm.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Беззвучний сміх у рукав", "Muffled Laughter"), emote: "🤭" } },
          speaker: "gena",
          text: L(
            "Із Гени виривається здавлене пирхання; він затискає рота обома долонями, а тоді безсило втикається чолом просто в сукняний рукав мого пальта! Його плечі беззвучно трясуться від стримуваного хлоп'ячого сміху, і це раптове живуче тепло прогріває мій рукав аж до самої підкладки.",
            "A helpless snort escapes Gena; clapping both palms over his mouth, he drops his forehead straight against the wool sleeve of my overcoat! His shoulders shake silently with stifled, boyish laughter whose sudden warmth sinks right through my lining."
          )
        },
        {
          music: "valse_noir",
          text: L(
            "Поступово бадьорі мідні фанфари за екраном змінюються повільним, мерехтливим оркестровим ноктюрном. Навіть випроставшись, Гена забуває відсунутися назад — його плече так і залишається довірливо притиснутим до мого вздовж спільного оксамитового підлокітника, поки по екрану пропливають сріблясті місячні кратери.",
            "Gradually the brass fanfare fades into a slow, shimmering orchestral nocturne. Even after straightening up, Gena forgets to pull back—leaving his shoulder resting warm and unguarded against mine along our shared velvet armrest while silver lunar craters drift across the screen."
          )
        },
        {
          text: L(
            "На мерехтливому полотні гучна бравада раптом поступається тихою, несподівано людяною сценою: під намальованим зоряним небом біля нічної естакади сивий академік Сєдих обома руками обіймає за плечі свого юного схвильованого учня, дбайливо поправляючи йому комір перед стартом — так, ніби проводжає рідного сина.",
            "On the flickering canvas, spectacle yields abruptly to a quiet, unexpectedly human scene: beneath a painted vault of stars beside the night launchpad, white-bearded old Academician Sedikh clasps both shoulders of his anxious young protégé, straightening the boy's collar with quiet fatherly care as though seeing off someone irreplaceable."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Завмер у промені проектора", "Still in the Projector Beam"), emote: "🌙" } },
          text: L(
            "Шепіт праворуч від мене враз уривається. У блідо-блакитному мерехтінні проекторного променя я бачу, що з синьо-сірих очей Гени зникла вся глузлива іскра — він невідривно, не кліпаючи, дивиться на старечу долоню на плечі юнака.",
            "Beside me, the whispered commentary ceases altogether. In the pale blue-silver flicker of the projector beam, every trace of teasing spark has vanished from Gena's blue-grey eyes as he watches the old mentor's hand on the young man's shoulder in unblinking silence."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха чуйність", "Quiet Attentiveness"),
          text: L(
            "Помітивши, як напружилася лінія його щелепи і як пальці з чорнильними слідами міцно стиснули латунне окуття підлокітника, я ледь чутно питаю під шелест оркестрових скрипок: «Що, Геннадію — невже цього разу формула зійшлася?»",
            "Noticing how his jaw tightens and how his ink-faint fingers curl hard around the brass cap of the velvet armrest, I murmur barely loud enough to cross beneath the violins: \"What is it, Gennadiy—did Mosfilm finally get an equation right?\""
          )
        },
        {
          music: "tender",
          stage: { center: { char: "gena", mood: L("Оголений шепіт", "Unguarded Whisper"), emote: "💧" } },
          speaker: "gena",
          text: L(
            "Він не одразу повертає голову, дивлячись у намальовані зорі, тому його голос звучить тихо й обеззброююче оголено: «Ні... переріз сопла все одно нікудишній. Просто... коли я закінчив школу в Дніпрі й сідав у нічний поїзд до інституту, на перон ніхто не прийшов. Жодна душа. У сьомому дитбудинку, коли тобі виповнюється шістнадцять і ти розписуєшся за брезентову валізку, за тобою просто клацає хвіртка».",
            "He keeps his gaze fixed on the painted stars at first, so his voice emerges hushed and disarmingly bare: \"No... the nozzle expansion ratio is still hopeless. It's just—when I finished school in Dnipro and boarded the night train for the institute, nobody came to the platform. Not a soul. At Orphanage Seven, once you turn sixteen and sign the ledger for your canvas valise, the iron gate simply clicks shut behind you.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тиха самотність минулого", "Old Sunday Solitude"), emote: "❄️" } },
          speaker: "gena",
          text: L(
            "У напівтемряві він присувається ще на пів сантиметра ближче, довірливо притуляючись теплим плечем до мого пальта. «А в університетському гуртожитку щонеділі всі роз'їжджалися: хто до мами на пироги з капустою, хто з дівчатами на набережну, хто в гості до старих професорів, які знали їхніх батьків. А я сидів у порожній читальні й брав функції Гріна, поки сторож не гасив лампи — переконував себе, що на самоті швидше думається».",
            "In the velvet half-dark he shifts half an inch closer, his shoulder pressing warm and steady against my coat. \"At the university dormitory every Sunday emptied out—boys went home to mothers with cabbage pies, or walked the embankment with girls, or visited old professors who knew their fathers. I stayed in the empty reading hall deriving Green's functions till the watchman killed the lamps, telling myself solitude made you faster.\""
          )
        },
        {
          text: L(
            "Над нашими головами в срібному промені повільно пливуть порошинки, схожі на тихі галактики. Десь у сусідніх рядах закохані шарудять обгортками від льодяників, навіть не здогадуючись, яка крихка тиша зависла над крайніми кріслами дванадцятого ряду.",
            "Overhead, dust motes drift like slow galaxies through the silver projector cone. Two rows away young couples rustle candy wrappers in the cozy dark, wholly unaware of the fragile quiet suspended at the edge of Row Twelve."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Довірливий погляд зблизька", "Shy Honesty Up Close"), emote: "💗" } },
          speaker: "gena",
          text: L(
            "Повільно повернувши голову, Гена зустрічається зі мною поглядом зовсім зблизька — у сріблясто-тіньовому мерехтінні екрана його очі здаються бездонними. «До Об'єкта-404, Петре Миколайовичу... за всі мої двадцять три роки ще ніхто жодного разу не витрачав вільну неділю просто на те, щоб посидіти поруч зі мною, коли не треба здавати жодних рівнянь».",
            "Slowly turning his head, Gena meets my eyes at close range—his blue-grey gaze wide and bottomless in the flickering silver-shadow glow. \"Before Object-404, Petro Mykolaiovych... in all my twenty-three years, nobody had ever once spent a free Sunday afternoon simply choosing to sit beside me when there weren't any equations due.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибока захисна ніжність", "Deep Protective Warmth"),
          text: L(
            "Дивлячись у це щире, відкрите юне обличчя, освітлене намальованими целулоїдними зорями, я раптом відчуваю, як колючий периметр Зарічного-404 відступає кудись далеко за стіни залу. «Тоді дозвольте офіційно занести до протоколу, Геннадію», — тихо відповідаю я, — «що ваші університетські колеги мали обурливо кепський смак щодо недільного товариства».",
            "Looking into that earnest, unguarded young face lit by painted celluloid stars, I feel the whole barbed-wire perimeter of Zarechny-404 recede far beyond the cinema walls. \"Then allow me to enter into the official record, Gennadiy,\" I murmur softly, \"that your university peers possessed appalling taste in Sunday company.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тремтка усмішка в темряві", "Moved Crooked Smile"), emote: "✨" } },
          text: L(
            "Подих Гени перехоплює в короткій, зворушено-кривій усмішці. Його забруднені чорнилом пальці повільно розтискаються на витертому малиновому оксамиті підлокітника — зупиняючись за сантиметр від моєї долоні, поки екранна ракета беззвучно здіймається в зоряне небо.",
            "Gena's breath catches in a small, crooked, deeply moved smile. Slowly his ink-stained fingers uncurl across the worn crimson velvet of the armrest between us—resting less than half an inch from my hand as the lunar rocket climbs silently into the starry sky."
          )
        }
      ],
      choicePrompt: () => L(
        "У мерехтливій півтемряві дванадцятого ряду пальці Гени лежать на оксамитовому підлокітнику біля вашої руки. Що ви зробите?",
        "In the flickering half-dark of Row Twelve, Gena's fingers rest on the velvet armrest half an inch from yours. What do you do?"
      ),
      choices: () => [
        {
          label: L(
            "Накрити його пальці своєю теплою долонею в темряві й тихо сказати, що більше він ніколи не стоятиме на порожньому пероні.",
            "Cover his ink-stained fingers with your warm palm in the dark and tell him softly he won't stand on an empty platform ever again."
          ),
          tag: L("Гена +13💗 | Гідність +5", "Gena +13💗 | Dignity +5"),
          effects: { affection: { gena: 13 }, dignity: 5, noRivalry: true },
          next: "date_gena_cinema_a"
        },
        {
          label: L(
            "Пошепки укласти змову: після сеансу за гарячим чаєм разом спроєктувати на звороті квитків справжню багатоступеневу ракету Ціолковського.",
            "Whisper a warm pact to co-design a real multi-stage Tsiolkovsky propulsion nozzle on the back of your ticket stubs over hot tea."
          ),
          tag: L("Гена +10💗 | Бімба +3%", "Gena +10💗 | Bimba +3%"),
          effects: { affection: { gena: 10 }, bimba: 3, noRivalry: true },
          next: "date_gena_cinema_b"
        },
        {
          label: L(
            "Роздратовано відсунути руку й буркнути, щоб він перестав псувати ваш єдиний вихідний фізикою та жалісливими спогадами.",
            "Pull your arm back annoyedly and tell him to stop ruining your afternoon off with physics talk and heavy memories."
          ),
          tag: L("Гена -9💗 | Образа +1", "Gena -9💗 | Resentment +1"),
          effects: { affection: { gena: -9 }, resentment: { gena: 1 }, noRivalry: true },
          next: "date_gena_cinema_c"
        }
      ]
    },

    date_gena_cinema_a: {
      bg: "cinema",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Мовчазна обітниця", "Unspoken Vow"),
          text: L(
            "Не зводячи очей із зоряного екрана, я спокійно накриваю його тонкі, вічно забруднені чорнилом пальці на підлокітнику своєю теплою долонею й тихо шепочу: «Коли ми нарешті сядемо в справжній поїзд із цього закритого міста, Гено, обіцяю тобі одне — порожніх перонів у твоєму розкладі більше не буде».",
            "Keeping my eyes softly on the starry screen, I cover his ink-stained fingers on the velvet armrest with my warm palm and whisper low: \"When we finally board a real train out of this closed town, Gena, I promise you one thing—there will be no more empty platforms on your timetable.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Переплетені пальці", "Interlaced Fingers"), emote: "💗" } },
          text: L(
            "Його рука під моєю легенько здригається, але не тікає — за секунду він повільно повертає долоню догори в рятівній темряві залу й обережно, міцно переплітає свої пальці з моїми.",
            "His hand gives the faintest start beneath mine, yet does not retreat—a heartbeat later he turns his palm slowly upward in the sheltering dark and laces his fingers firmly, carefully through mine."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Схилена на плече голова", "Resting on Your Shoulder"), emote: "🌙" } },
          speaker: "gena",
          text: L(
            "«Ви... ви дивіться, не забудьте цієї теореми, Петре», — ледь чутно видихає він, і його скуйовджена русява голова довірливо схиляється мені на плече, завмираючи в затишному теплі мого пальта.",
            "\"Mind... mind you don't forget that theorem, Petro,\" he breathes barely above a whisper, letting his tousled sandy-blonde head come to rest lightly against my coat shoulder."
          )
        },
        {
          protagMood: L("Тихий спокій", "Deep Contentment"),
          text: L(
            "До самого фінального титру він більше не сперечається з екранними космонавтами — лише рівно й спокійно дихає біля мого плеча, тримаючи мою руку так бережно, ніби боїться злякати першу справжню неділю у своєму житті.",
            "Right through to the final title card he picks no more quarrels with the celluloid cosmonauts—breathing steady and quiet against my shoulder, holding my hand as carefully as though afraid of startling the first real Sunday of his life."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_cinema_b: {
      bg: "cinema",
      music: "valse_noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Тепла змова", "Conspiratorial Warmth"),
          text: L(
            "Я легенько торкаюся його ліктя на підлокітнику й шепочу з лагідною усмішкою: «Рівняння Ціолковського для триступеневої схеми легко скине перевантаження до цивілізованих трьох же. Ходімо після сеансу до мене пити гарячий чай — розпишемо нормальне сопло Лаваля просто на звороті наших кіноквитків».",
            "Nudging his elbow warmly along the velvet armrest, I whisper with a gentle smile: \"Tsiolkovsky's three-stage mass ratio easily trims that acceleration down to a civilized three Gs. Come back to my quarters for hot tea after the reel—we'll draft a proper Laval nozzle right on the back of our cinema tickets.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Зорі в очах", "Starlight in His Eyes"), emote: "🚀" } },
          speaker: "gena",
          text: L(
            "Синьо-сірі очі Гени миттєво спалахують у темряві двома ясними зорями! Він одразу нишпорить у кишені й гордо демонструє два сині паперові корінці квитків: «А якщо поставити ядерний теплообмінник замість порохових шашок, питомий імпульс зросте втричі! Чур, другий ступінь рахую я!»",
            "Gena's blue-grey eyes ignite in the semi-darkness like twin stars! Instantly fishing inside his pocket, he proudly brandishes both blue paper ticket stubs: \"And if we swap solid powder charges for a nuclear heat exchanger, specific impulse triples! Dibs on calculating stage two!\""
          )
        },
        {
          text: L(
            "Коли в залі спалахують кришталеві бра і публіка рушає до виходу на засніжений ґанок Будинку культури, від його недавньої самотності не лишається й сліду — він жваво жестикулює обома руками, йдучи впритул до мого ліктя.",
            "When the crystal wall sconces brighten and the crowd streams out onto the snowy *Dom Kultury* portico, every shadow of his old Sunday loneliness has lifted—he gestures animatedly with both hands, keeping snug beside my elbow."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Щасливий співавтор", "Radiant Co-Designer"), emote: "✨" } },
          speaker: "gena",
          text: L(
            "«І знаєте що, Петре Миколайовичу?» — усміхається він на морозних сходах, ховаючи квитки у внутрішню кишеню. «Наступної неділі підемо на пригодницький фільм про підводний човен — я вам за п'ять хвилин доведу, що їхні баластні цистерни теж пораховані шкереберть!»",
            "\"And you know what, Petro Mykolaiovych?\" he grins on the frosty steps, tucking the ticket stubs safely inside his breast pocket. \"Next Sunday let's catch that submarine picture—give me five minutes and I'll prove their ballast tanks wouldn't survive forty fathoms either!\""
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_cinema_c: {
      bg: "cinema",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Холодна втома", "Brusque Annoyance"),
          text: L(
            "Я відсуваю плече з спільного підлокітника й сухо шепочу в півтемряву: «Бога ради, П'ятаков, я прийшов у кіно на півтори години відпочити головою — звільніть мій єдиний вихідний і від балістики, і від мелодраматичних спогадів».",
            "Pulling my shoulder off our shared armrest, I mutter brusquely into the half-dark: \"For heaven's sake, Pyatakov, I came to the matinee for ninety minutes of quiet—kindly spare my sole afternoon off both the rocket physics and the gloomy reminiscences.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Опік холодом", "Frostbitten Recoil"), emote: "❄️" } },
          text: L(
            "Гена здригається так, ніби в оксамитовому кріслі його вдарило струмом. Його рука тієї ж секунди щезає з підлокітника — він запихає обидва кулаки глибоко в кишені пальта й рвучко випростовується на самому краєчку свого сидіння.",
            "Gena flinches as if shocked by a bare wire. Within a fraction of a second his hand vanishes from the velvet armrest, both fists plunging deep into his coat pockets as he draws himself rigidly to the far edge of his seat."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Кам'яна маска", "Locked Jaw"), emote: "💢" } },
          speaker: "gena",
          text: L(
            "«Вибачте. Забувся», — глухо кидає він майже безгучно, дивлячись просто перед собою нерухомими, скляними очима, у яких знову клацнула знайома залізна хвіртка сьомого дитбудинку.",
            "\"Apologies. Forgot myself,\" he mutters in a dead, colorless whisper, staring straight ahead with glassy blue-grey eyes behind which the iron gate of Orphanage Seven has just clicked shut again."
          )
        },
        {
          protagMood: L("Запізнілий сором", "Belated Sting of Shame"),
          text: L(
            "Останні пів години фільму минають у крижаній мовчанці; щойно на екрані з'являється слово «Кінець» і спалахують люстри, Гена першим зривається з дванадцятого ряду й розчиняється в натовпі біля дверей, жодного разу не озирнувшись.",
            "The final half hour crawls by in arctic silence; the instant *THE END* flashes onscreen and the house lights rise, Gena bolts first up the Row Twelve aisle and disappears into the exiting crowd without once glancing back."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // 3. ZARECHNY-404 BOOKSTALL & CRIMSON TRAM NO. 4 (date_gena_town)
    // =========================================================================
    date_gena_town: {
      chapter: () => L("ЗАРІЧНИЙ-404 • БУЛЬВАР І ТРАМВАЙ №4: ХАРКІВСЬКА МЕХАНІКА Й ТЕПЛИЙ ШАРФ", "ZARECHNY-404 • BOULEVARD & TRAM NO. 4: KHARKIV MECHANICS & ONE WOOL SCARF"),
      bg: "town",
      music: "troika",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Зимовий променад", "Brisk Boulevard Stroll"),
          text: L(
            "Вітряний недільний полудень жене колючу снігову крупу вздовж липової алеї Зарічного-404, де червоні агітаційні щити риплять на морозі, а з пекарні за рогом тягне гарячим житнім духом.",
            "A gusty Sunday noon drives stinging snow pellets down Zarechny-404's linden boulevard, where crimson slogan boards creak in the frost and the corner bakery breathes warm rye steam across the pavement."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Уперта бадьорість!", "Stubborn Bravado!"), emote: "❄️" } },
          speaker: "gena",
          text: L(
            "«Двадцять два нижче нуля — це лише бадьора теплова стимуляція кори головного мозку, Петре Миколайовичу!» — бадьоро заявляє Гена, хоча тонкий комір його казенного пальта давно не гріє, а кінчики вух під скуйовдженим русявим чубом палають яскравим рум'янцем.",
            "\"Twenty-two below zero is merely invigorating thermal stimulation for the cerebral cortex, Petro Mykolaiovych!\" Gena proclaims briskly, even though his thin institution coat collar blocks zero wind and the tips of his ears glow bright pink beneath his tousled sandy hair."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лагідна іронія", "Affectionate Deadpan"),
          text: L(
            "«Безумовно, колего. Особливо переконливо ця теорія звучить тоді, коли зуби вистукують рівняння Шредінгера морзянкою. Зазирнімо на хвилинку до букіністичної ятки біля депо — виключно заради перевірки конвекції».",
            "\"Undoubtedly, colleague. That hypothesis sounds doubly persuasive when one's teeth chatter Schrödinger's wave equation in Morse code. Let us duck into the second-hand bookstall by the tram depot—strictly to audit indoor convection.\""
          )
        },
        {
          text: L(
            "У тісній дерев'яній крамничці пахне старим клеєм, махоркою й вологою вовною. Поки старий букініст дрімає біля чавунної буржуйки, Гена миттєво забуває про мороз і жадібно веде пальцем уздовж нижньої полиці з технічними виданнями.",
            "Inside the cramped timber bookshop the air smells of dry binding glue, makhorka, and damp wool. While the elderly bookseller nods beside a small iron stove, Gena forgets the frost instantly, trailing an eager finger down the bottom shelf of technical volumes."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Затамований подих", "Breath Caught"), emote: "📖" } },
          text: L(
            "Раптом його пальці завмирають на темно-синій полотняній палітурці без суперобкладинки: рідкісний харківський випуск «Теоретичної механіки та варіаційних принципів» тридцять п'ятого року — ще до того, як половину авторів вилучили з бібліотек.",
            "Suddenly his hand stops cold on a dark-blue cloth spine lacking its dust jacket: a rare 1935 Kharkiv printing of *Theoretical Mechanics and Variational Principles*—published before censors razored half the contributors out of university libraries."
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена обережно розгортає титульний аркуш так трепетно, наче тримає скрипку Страдіварі. «Дивіться, Петре Миколайовичу... Тут цілий розділ про дужки Пуассона й адіабатичні інваріанти без жодної вирізаної сторінки!»",
            "Gena eases open the title leaf as reverently as if cradling a Stradivarius violin. \"Look, Petro Mykolaiovych... The entire chapter on Poisson brackets and adiabatic invariants is intact—not a single page razored out!\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Схований жаль", "Masked Disappointment") } },
          text: L(
            "Та глянувши на олівцеву ціну на форзаці — шість карбованців — Гена непомітно мацає у кишені свої два зім'яті талони, миттєво напускає на себе байдужий вигляд і ставить том назад на полицю.",
            "Then his blue-grey eyes catch the penciled price inside the flyleaf—six rubles. Feeling the two crumpled coupons in his coat pocket, Gena immediately puts on a mask of lofty indifference and slides the book back onto the shelf."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«Та... шрифт дрібнуватий, і виведення Гамільтона—Якобі я й сам можу розписати швидше. Ходімо, наш четвертий трамвай уже дзеленчить на повороті!»",
            "\"Hmph... typesetting's rather cramped anyway, and I can derive Hamilton-Jacobi faster from scratch. Come on, Tram Number Four is already ringing round the bend!\""
          )
        },
        {
          protagMood: L("Непомітний маневр", "Quiet Sleight of Hand"),
          text: L(
            "Поки Гена вискакує на засніжений ганок перевірити колію, я мовчки кладу на прилавок букініста шість карбованців, ховаю темно-синій харківський том у внутрішню кишеню пальта й за три кроки наздоганяю аспіранта біля підніжки червоного вагона.",
            "While Gena darts out onto the snowy step to check the rails, I lay six rubles silently on the bookseller's counter, slip the dark-blue Kharkiv volume inside my breast pocket, and catch up with my aspirant in three unhurried strides at the streetcar platform."
          )
        },
        {
          bg: "tram",
          music: "tender",
          text: L(
            "Червоний трамвай №4 з брязкотом рушає вздовж засніжених сосен. Ми сідаємо на задню дубову лавку біля вікна, вкритого срібними крижаними папоротями, де від дверей все одно тягне морозом.",
            "Crimson Streetcar No. 4 clatters off along the snow-heavy pines. We settle onto the rear slatted oak bench beside a window etched with silver frost-ferns, where a winter draft still curls under the sliding door."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Спогад із п'ятнадцяти років", "Memory of Age Fifteen"), emote: "🕯️" } },
          speaker: "gena",
          text: L(
            "Дивлячись, як за склом пропливають вогники Зарічного, Гена тихо всміхається: «У Дніпропетровську такий самий червоний вагон ходив повз Гірничий інститут. Коли мені було п'ятнадцять, я після зміни в майстерні дитбудинку чіплявся на задню дугу, щоб не платити десять копійок».",
            "Watching Zarechny's amber streetlamps drift past the frosted pane, Gena smiles quietly: \"An identical red streetcar ran past the Mining Institute back in Dnipropetrovsk. When I was fifteen, after orphanage workshop shifts, I used to ride the rear bumper hook to save ten kopeks.\""
          )
        },
        {
          speaker: "gena",
          text: L(
            "«На вахті читальні я брехав старій бібліотекарці, ніби приніс кур'єрський пакет для кафедри фізики. А сам сідав у найдальший куток під батареєю й переписував «Успіхи фізичних наук» у зошит, доки сторож не виганяв мітлою о десятій вечора...»",
            "\"At the reading-room desk I'd bluff the elderly librarian that I was waiting for a courier receipt from the physics chair—then hide behind the far radiator copying *Physics Uspekhi* journals by hand until the night watchman swept me out at ten...\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибока повага", "Deep Quiet Warmth"),
          text: L(
            "«І бібліотекарка щовечора «вірила», що кур'єрський пакет чекають чотири години поспіль?»",
            "\"And the elderly librarian 'believed' every evening that a courier receipt took four hours to sign?\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Збентежена усмішка", "Softened Realization"), emote: "✨" } },
          speaker: "gena",
          text: L(
            "Гена на мить замислюється, і його синьо-сірі очі теплішають: «...Вона щоразу ставила біля мого ліктя настільну лампу із зеленим абажуром і бутерброд із маргарином, бурмочучи, що хтось його забув. Чорт забирай... я аж тепер зрозумів, що вона все знала».",
            "Gena blinks once, his bright blue-grey eyes softening: \"...Every single night she switched on the green-shaded desk lamp beside my elbow and left half a margarine roll, grumbling that some careless student forgot it. Good Lord... I only just realized she knew all along.\""
          )
        },
        {
          text: L(
            "Трамвай гойдається на стрілці, притискаючи його плече до мого. Гена знову ледь помітно здригається від холодного протягу з тамбура, але з гордості навіть не натягує рукавиці.",
            "The streetcar sways over a switch-point, pressing his shoulder warm against mine. Gena suppresses a slight shiver as an icy gust slips through the vestibule, too proud even to pull his frayed cuffs down over his wrists."
          )
        },
        {
          protagMood: L("Турботлива рішучість", "Protective Tenderness"),
          text: L(
            "У моїй внутрішній кишені приємно важчає куплений для нього харківський том механіки, а на шиї — довгий теплий вовняний шарф, якого з головою вистачить на двох упертих теоретиків.",
            "Inside my coat rests the dark-blue Kharkiv mechanics volume waiting for him, while around my collar sits a long thick wool scarf easily wide enough for two stubborn theorists."
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тихе очікування", "Unguarded Closeness"), emote: "💓" } },
          text: L(
            "У тьмяному бурштиновому світлі вагонних плафонів Гена повертає голову до мене — так близько, що я бачу сніжинку, яка тане на його русявій вії.",
            "Beneath the streetcar's swaying amber ceiling globes, Gena turns toward me—close enough that I watch a single stray snowflake melt on his sandy lashes."
          )
        }
      ],
      choicePrompt: () => L("У ЗАСНІЖЕНОМУ ТРАМВАЇ №4 — Як зігріти Гену на зворотному шляху?", "ABOARD SNOWBOUND TRAM NO. 4 — How Do You Warm Gena on the Ride Home?"),
      choices: () => [
        {
          label: L("🧣 Обгорнути половину свого теплого шарфа навколо його шиї й вкласти куплений харківський том йому в долоні", "🧣 Wrap half your warm wool scarf snug around his neck and press the Kharkiv volume into his hands"),
          tag: L("Гена +14💗 | Рублі -4 | Честь +6", "Gena +14💗 | Rubles -4 | Dignity +6"),
          effects: { affection: { gena: 14 }, rubles: -4, dignity: 6, noRivalry: true },
          next: "date_gena_town_a"
        },
        {
          label: L("📖 Вручити йому харківську «Механіку» з жартом про «кур'єрський пакет» і жваво обговорити дужки Пуассона", "📖 Present the Kharkiv Mechanics book as an 'overdue courier parcel' and debate Poisson brackets all the way back"),
          tag: L("Гена +10💗 | Бімба +4%", "Gena +10💗 | Bimba +4%"),
          effects: { affection: { gena: 10 }, bimba: 4, noRivalry: true },
          next: "date_gena_town_b"
        },
        {
          label: L("❄️ Сухо відчитати його за легковажний одяг на морозі: «Фізик має одягатися за статутом, а не хизуватися»", "❄️ Lecture him coldly on dressing inadequately for sub-zero Ural weather"),
          tag: L("Нетактовність (-8💗)", "Tactless Misstep (-8💗)"),
          effects: { affection: { gena: -8 }, resentment: { gena: 1 }, noRivalry: true },
          next: "date_gena_town_c"
        }
      ]
    },

    date_gena_town_a: {
      bg: "tram",
      music: "tender",
      lines: () => [
        {
          sfx: "heart",
          stage: { center: { char: "gena", mood: L("Палаючі щоки!", "Scarlet & Speechless!"), emote: "💗" } },
          text: L(
            "Я неквапом перекидаю вільний кінець свого м'якого вовняного шарфа через його плече, притягуючи нас зовсім близько на дубовій лавці, а тоді дістаю з-під поли темно-синій харківський том.",
            "Unhurriedly I drape the warm tail of my wool scarf softly around his collar—drawing us shoulder-to-shoulder on the oak bench—then slip the dark-blue Kharkiv volume onto his knees."
          )
        },
        {
          speaker: "gena",
          text: L(
            "«В-ви... коли ви встигли?! — Гена притискає книжку обома руками до грудей, ховаючи підборіддя у вовну, що пахне моїм чаєм і тютюном. — Петре Миколайовичу, я ж відпрацюю всіма нічними змінами...»",
            "\"Y-you... when did you even buy this?!\" Gena clutches the cloth spine to his chest with both hands, ducking his blushing chin into wool warm from my collar. \"Petro Mykolaiovych, I'll pay back every kopek in night shifts—\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Ніжна усмішка", "Quiet Tenderness"),
          text: L(
            "«Вважай, що це передача від тієї дніпровської бібліотекарки із зеленою лампою, Гено. І не смій відсуватися — шарф у мене короткий».",
            "\"Consider it forwarded from that Dnipropetrovsk librarian with the green lamp, Gena. And don't dare scoot away—my scarf is strictly calibrated for close proximity.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Тихе щастя", "Safe Warmth"), emote: "✨" } },
          text: L(
            "Він більше не сперечається: лише тихо схиляє русяву скроню мені на плече під спільним шарфом, гортаючи харківські сторінки однією рукою, доки червоний трамвай несе нас крізь вечірній сніг додому.",
            "He doesn't argue another syllable—only rests his sandy temple quietly against my shoulder inside our shared scarf, turning the Kharkiv pages one-handed as the crimson streetcar rocks us home through the falling snow."
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_town_b: {
      bg: "tram",
      music: "jazz",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Урочиста серйозність", "Deadpan Ceremony"),
          text: L(
            "«Товаришу П'ятаков, розпишіться за кур'єрський пакет для кафедри теоретичної фізики. Строк читання — необмежений, мітли сторожа не передбачено».",
            "\"Comrade Pyatakov, kindly sign for one courier parcel addressed to the Chair of Theoretical Physics. Borrowing period unlimited; night-watchman brooms strictly prohibited.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Сяючий захват!", "Radiant Delight!"), emote: "🌟" } },
          speaker: "gena",
          text: L(
            "Очі Гени спалахують яскравіше за дугу над трамвайним дротом! «Харківський том?! Петре Миколайовичу, гляньте на сімдесят четверту сторінку — якщо застосувати цей канонічний перехід до нашого контуру охолодження...»",
            "Gena's blue-grey eyes light up brighter than the overhead trolley spark! \"The Kharkiv edition?! Petro Mykolaiovych, look at page seventy-four—if we apply this canonical transformation to our moderator loop—\""
          )
        },
        {
          text: L(
            "До самої кінцевої зупинки біля монастирського лісу ми схиляємо голови над відкритою книжкою, креслячи уявні траєкторії просто на запітнілому трамвайному склі.",
            "All the way to the forest terminus outside the monastery gates, our heads lean together over the open volume, sketching phase-space trajectories in the condensation on the streetcar glass."
          )
        },
        {
          speaker: "gena",
          text: L(
            "Зістрибуючи в сніг біля прохідної, Гена сяє так тепло, що мороз йому справді більше ніпочім: «Найкраща неділя за всю зиму, професоре!»",
            "Hopping down into the snow at the guardhouse, Gena beams warmly enough to melt half the drift: \"Finest Sunday all winter, Professor!\""
          )
        }
      ],
      next: "week_end_step"
    },

    date_gena_town_c: {
      bg: "tram",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Сувора нотація", "Dry Reprimand"),
          text: L(
            "«Досить хлоп'ячого бравадства, П'ятаков. Виходити в місто при мінус двадцяти без шарфа — це не сміливість, а елементарна безвідповідальність перед зміною».",
            "\"Enough boyish bravado, Pyatakov. Marching into town at twenty below without a scarf isn't toughness—it's elementary irresponsibility before Monday's shift.\""
          )
        },
        {
          stage: { center: { char: "gena", mood: L("Крижана образа", "Stung Silence"), emote: "❄️" } },
          speaker: "gena",
          text: L(
            "Від тепла спогаду про дніпровську бібліотеку на обличчі Гени не лишається й сліду. Він рвучко підіймає тонкий комір і відвертається до замерзлого вікна: «Слухаюсь, товаришу керівнику сектору. До завтра не застуджуся».",
            "Every trace of warmth from his Dnipropetrovsk library memory vanishes from Gena's face. He yanks up his thin coat collar and turns stiffly toward the frosted pane: \"Understood, Comrade Sector Chief. I won't report sick tomorrow.\""
          )
        },
        {
          text: L(
            "Харківський том механіки так і залишається неторканим у моїй внутрішній кишені, важчаючи з кожним кілометром мовчазної дороги.",
            "The Kharkiv mechanics volume stays unspoken inside my coat pocket, growing heavier with every silent kilometer down the tracks."
          )
        },
        {
          text: L(
            "На кінцевій зупинці Гена виходить першим і швидко крокує сніговою стежкою до барака, не чекаючи мене біля ліхтарів.",
            "At the forest terminus Gena steps off first and marches briskly up the snowy path toward the barracks without waiting under the gate lamps."
          )
        }
      ],
      next: "week_end_step"
    }
  });
})();
