// NINO KIPIANI — FULL NOVELLA-LENGTH BILINGUAL SUNDAY WEEKEND DATES 4–6 & BRANCHED SUB-SCENES
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // DATE 4: LANTERN MILLPOND RINK — SOUTHERN GIRL ON NORTHERN ICE & SPICED UZVAR
    // =========================================================================
    date_nino_park: {
      chapter: () => L(
        "НІНО • ПОБАЧЕННЯ 4: КОВЗАНКА НА СТАВКУ, КАХЕТИНКА НА КРИЗІ Й ПРЯНИЙ УЗВАР",
        "NINO • DATE 4: LANTERN MILLPOND RINK, KAKHETIAN ON ICE & SPICED MULLED KOMPOT"
      ),
      bg: "skating",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Зимова елегантність", "Wintry Savoir-Faire"),
          text: L(
            "Недільного присмерку старий млиновий ставок на околиці Зарічного-404 нагадує поштову листівку з іншого, мирнішого століття: між засніженими уральськими соснами гойдаються гірлянди бурштинових паперових ліхтариків, відкидаючи теплі медові кола на розчищене чорне дзеркало криги.",
            "At Sunday dusk, the frozen millpond on the pine-fringed edge of Zarechny-404 resembles a postcard from a gentler century: strings of amber paper lanterns sway between snow-laden Ural boughs, casting warm pools of honeyed light across the swept mirror-black ice."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Театральне обурення", "Theatrical Indignation"), emote: "⛸️" } },
          speaker: "nino",
          text: L(
            "На дерев'яній лавці біля східців сидить **Ніно Кіпіані**, затягуючи ремінці позичених на складі сталевих ковзанів поверх товстих вовняних шкарпеток. Її темні хвилясті кучері вибиваються з-під бордової пов'язки, а карі очі палають священним кахетинським протестом: «Батоно Петре, клянуся лозою мого діда — це протиприродний винахід!»",
            "Seated on the timber bench beside the steps, **Nino Kipiani** tugs the leather straps of borrowed steel skates tight over thick woolen socks. Dark wavy curls spill beneath her burgundy headband while her warm brown eyes blaze with righteous Kakhetian protest: \"Batono Petro, I swear by my grandfather's vineyard—this contraption violates natural law!\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Всевишній створював дівчат із сонячної Алазанської долини для теплих виноградних схилів, для глиняних погребів із квеврі та весняних танців на траві — а не для того, щоб прив'язувати до черевиків два нагострені м'ясницькі ножі й балансувати на замерзлій північній воді!»",
            "\"Almighty God designed girls from the sunny Alazani Valley for warm vineyard terraces, clay *kvevri* cellars, and barefoot spring dances on orchard grass—decidedly NOT for strapping twin sharpened butcher knives onto our boots to totter across frozen Arctic water!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Салонна незворушність", "Deadpan Kyiv Poise"),
          text: L(
            "Поправивши вкриті легким інеєм вуса, я випростовуюся на лезах зі спокоєм колишнього учня Першої київської гімназії: «З точки зору термодинаміки, панно Ніно, ви ковзаєте не по кризі, а по мікроскопічній плівці рідкої води, яку розтоплює тиск сталевого ребра. Отже, технічно ми з вами просто гуляємо по калюжі».",
            "Smoothing a fleck of hoarfrost from my handlebar mustache, I rise onto my blades with the unhurried poise of an alumnus of the First Kyiv Gymnasium: \"Strictly speaking in thermodynamics, Miss Nino, one glides not on solid ice, but upon a microscopic film of liquid water melted by blade pressure. Technically, we are merely strolling across a very thin puddle.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Підозріливий прищур", "Skeptical Squint"), emote: "💢" } },
          speaker: "nino",
          text: L(
            "Ніно обережно стає на лід, її ноги миттєво роз'їжджаються на пів аршина, і вона обома рукавичками мертвою хваткою вчіплюється в сукно моїх рукавів: «Якщо ця твоя \"мікроскопічна калюжа\" зараз зламає мені куприк, фізику Болбочан, ти цілий місяць власноруч митимеш усі мої платинові тиглі!»",
            "Nino steps gingerly onto the rink; her ankles promptly splay half a yard apart, and both mittened hands clamp onto my wool coat sleeves in an iron death-grip: \"If your 'microscopic puddle' fractures my tailbone, Dr. Bolbochan, you shall scrub every last platinum crucible in my laboratory for a month!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лицарська опора", "Chivalrous Steadiness"),
          text: L(
            "«Жоден тигель не постраждає. Дивіться не під ноги, а на гудзики мого пальта, переносьте вагу з внутрішнього ребра на зовнішнє — і довірте вектор рівноваги старому київському ковзаняреві».",
            "\"Not a single crucible shall suffer. Keep your eyes off your boots and fixed upon my coat buttons, shift your weight gently from inside edge to inside edge—and entrust the equilibrium vector to an old Kyiv pond-skater.\""
          )
        },
        {
          music: "valse_noir",
          protagMood: L("Плавний хід назад", "Effortless Backward Glide"),
          text: L(
            "Я м'яко відштовхуюся й ковзаю спиною вперед по широкій дузі вздовж соснового берега, так само легко, як колись у юності водив партнерок по замерзлому ставку в київському «Шато-де-Флер», тримаючи маленькі долоні Ніно у своїх руках.",
            "Pushing off smoothly, I glide backward along a wide sweeping arc beneath the pine bank—falling effortlessly into the half-remembered cadence of pre-war winter evenings on Kyiv's Chateau-de-Fleurs ice pond, steadying Nino's small mittened hands securely within mine."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Захоплений подив", "Breathless Delight"), emote: "✨" } },
          speaker: "nino",
          text: L(
            "Перші десять кроків Ніно робить із комічно округленими очима, та вже за хвилину сталь під її підошвами починає співати чистим, кришталевим шурхотом. «Ой... Петре, дивися — я не падаю! Я справді їду, мамо рідна, я лечу, мов ластівка над Алазанню!»",
            "For the first ten yards Nino advances with comically widened eyes—yet within a minute the steel beneath her soles begins to sing with a crisp, crystalline hiss. \"Oh... Petro, look—I am not falling! I am actually gliding! Sweet mother of heaven, I am skimming like a swallow over the Alazani!\""
          )
        },
        {
          protagMood: L("Тонка усмішка у вуса", "Wry Mustache Smile"),
          text: L(
            "Натхненна першим тріумфом, кахетинська хімікиня раптом вирішує продемонструвати самостійність: відпускає мій правий рукав, зухвало відштовхується лівим носком для ефектного піруету — і її сріблястий сміх переходить у короткий розпачливий зойк.",
            "Emboldened by premature triumph, my Kakhetian chemist rashly elects to demonstrate solo mastery: releasing my right sleeve, she kicks off spiritedly on one toe-pick for an ambitious half-pirouette—whereupon her ringing laugh turns into a breathless squeak."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("У теплих обіймах!", "Caught Mid-Spin!"), emote: "💓" } },
          protagMood: L("Надійний перехват", "Swift Catch"),
          text: L(
            "Втративши точку опори, Ніно на повному оберті летить просто мені на груди. Я встигаю широко поставити леза в упор і підхопити її однією рукою попід талію, притискаючи до свого сукняного пальта, перш ніж уральська гравітація встигає завершити свій підступний задум.",
            "Losing her edge mid-spin, Nino hurtles straight against my chest. Planting both blades wide as a counterweight, I sweep one arm firmly around her waist and catch her warm against my heavy wool overcoat before Ural gravity can complete its ambush."
          )
        },
        {
          speaker: "nino",
          text: L(
            "З верхівки сусідньої сосни з тихим шелестом обсипається срібна хмарка снігового пилу, іскриться в бурштиновому світлі ліхтарика й осідає на її темних кучерях. Ніно дихає часто й гаряче, але чомусь не поспішає відсторонюватися ні на секунду швидше, ніж того вимагає механіка Ньютона.",
            "From an overhanging pine bough, a soft veil of snow-dust shakes loose, glittering gold in the paper-lantern glow as it settles across her dark curls. Nino breathes fast and warm against my collarbone—and makes conspicuously zero haste to step back a split second sooner than Newtonian mechanics requires."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Рум'яна ніжність", "Rosy Tenderness"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "Натомість вона ховає змерзлий рожевий кінчик носа в мій вовняний шарф і бурмоче приглушеним, лукавим голосом: «Це не падіння, батоно професоре... Це була ретельно розрахована перевірка вашої швидкості реакції. Ви склали іспит на \"відмінно\"».",
            "Instead, she tucks the chilled pink tip of her nose briefly into the folds of my knitted scarf and murmurs in a muffled, mischievous purr: \"That was no slip, Batono Professor... That was a rigorously designed empirical test of your reaction velocity. You pass with full honors.\""
          )
        },
        {
          music: "tender",
          speaker: "bolbochan",
          protagMood: L("Тепла іронія", "Gentle Gallantry"),
          text: L(
            "«Завжди радий послужити експериментальній науці, панно Кіпіані. А тепер, поки ми не випробовували міцність льоду вдруге, пропоную закріпити успіх гарячим реактивом на береговій лавці».",
            "\"Ever at the service of experimental inquiry, Miss Kipiani. Now, before we subject the ice to a second structural test, allow me to prescribe a hot reagent on yonder pine bench.\""
          )
        },
        {
          protagMood: L("Аромат кориці й гвоздики", "Clove & Cherry Steam"),
          text: L(
            "Обережно дійшовши рука в руку до засніженої лавки під старими соснами, ми вмощуємося пліч-о-пліч. Ніно дістає зі своєї торбинки загорнутий у рушник лабораторний термос і відкручує бляшану кришку-горнятко: у морозне повітря здіймається густа рубінова пара сушеної вишні, меду, кориці та гвоздики.",
            "Gliding arm-in-arm back to the snow-banked timber bench beneath the pines, we settle close together. From her satchel Nino unwraps a towel-swaddled laboratory thermos and unscrews its tin cap: out curls a fragrant ruby plume of stewed dried cherries, wildflower honey, cinnamon bark, and cloves."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Затишне тепло", "Cozy Warmth"), emote: "🍒" } },
          speaker: "nino",
          text: L(
            "«Я назвала це \"кахетинсько-київським дипломатичним узваром\", — усміхається вона, простягаючи мені перше гаряче горнятко й гріючи долоні об метал. — Вишні зі старої пайки професора Остапа, а гвоздику з корицею я виміняла у кухаря їдальні за засіб від печії!»",
            "\"I christened it our 'Kakhetian-Kyiv Diplomatic Uzvar,'\" she beams, pressing the first steaming cup between our shared mittens to warm both pairs of hands on the tin. \"Dried sour cherries courtesy of Professor Ostap's parcel, and real clove buds bartered from the mess-hall cook in exchange for antacid powders!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Розчулена насолода", "Quietly Moved"),
          text: L(
            "Перший ковток обпікає губи терпкою солодкістю літа, пряним теплом свята і миттєво розганяє уральську холоднечу аж до кінчиків пальців. Ми по черзі п'ємо з одного бляшаного горнятка, дивлячись, як реденькі сніжинки кружляють у світлі ліхтариків над порожнім ставком.",
            "The first sip floods the palate with tart summer orchards and hearthside spice, routing the Ural chill down to my fingertips. Taking turns from the single tin cup, we watch sparse snowflakes drift like slow stars through the amber lantern cones above the deserted pond."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Світла туга за домом", "Wistful Homeward Glow"), emote: "🏔️" } },
          speaker: "nino",
          text: L(
            "Задивившись на засніжені верхівки сосен, Ніно тихо мовить: «Знаєш, Петре... У Телаві сніг ніколи не рипів під дверима, як конвоїр. Я бачила його лише високо-високо з вікна моєї дитячої спальні — білу корону Казбеку й Головного Кавказького хребта, яка рожевіла на світанку просто над цвітом наших абрикосів».",
            "Gazing up at the snow-mantled pine crowns, Nino speaks softly: \"You know, Petro... Back home in Telavi, snow never crunched outside our threshold like a prison sentry. I knew winter snow only high in the clouds through my childhood bedroom window—the distant silver crown of Mount Kazbek and the Greater Caucasus blushing rose-gold above blooming apricot trees.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Щира ніжність", "Tender Confession"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "Вона повертає до мене розчервоніле від морозу обличчя, і в її карих очах відбиваються два маленькі вогники ліхтарів: «Я думала, що зненавиджу північну зиму назавжди. А сьогодні раптом зрозуміла: навіть сорокаградусна крига не страшна, коли є за чий рукав триматися».",
            "She turns her frost-rosy face toward me, twin lantern flames mirrored deep in her brown eyes: \"I swore I would hate northern winter for the rest of my life. Yet tonight I realized even sub-zero ice holds zero terror when you trust the coat sleeve beside you.\""
          )
        }
      ],
      choicePrompt: () => L(
        "Бурштинові ліхтарики тихо гойдаються над замерзлим ставком, а Ніно дивиться на тебе з ніжною довірою. Як завершити цей зимовий вечір?",
        "Amber paper lanterns sway softly over the frozen millpond as Nino looks up at you with radiant trust. How do you close this winter evening?"
      ),
      choices: () => [
        {
          label: L(
            "⛸️ Підтримати її за талію й закружляти в повільному, плавному льодовому вальсі під сосновими ліхтариками",
            "⛸️ Hold her waist steady and lead her in a slow, floating ice-waltz beneath the amber pine lanterns"
          ),
          tag: L("Ніно +13💗 | Честь +4", "Nino +13💗 | Dignity +4"),
          effects: { affection: { nino: 13 }, dignity: 4, noRivalry: true },
          next: "date_nino_park_a"
        },
        {
          label: L(
            "📐 Пояснити їй фізику моменту імпульсу фігуристів за гарячим пряним узваром просто на засніженій лавці",
            "📐 Teach her the physics of angular momentum over steaming spiced kompot on the snowy bench"
          ),
          tag: L("Ніно +10💗 | Бімба +3%", "Nino +10💗 | Bimba +3%"),
          effects: { affection: { nino: 10 }, bimba: 3, noRivalry: true },
          next: "date_nino_park_b"
        },
        {
          label: L(
            "❄️ Різко відпустити її руки на слизькому льоду заради невдалого жарту, щоб вона боляче впала",
            "❄️ Let go abruptly on the slick ice as a prank so she slips and falls hard"
          ),
          tag: L("Ніно -10💔 | Образа +1", "Nino -10💔 | Resentment +1"),
          effects: { affection: { nino: -10 }, resentment: { nino: 1 }, noRivalry: true },
          next: "date_nino_park_c"
        }
      ]
    },

    date_nino_park_a: {
      bg: "skating",
      music: "valse_noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Галантний уклін", "Courtly Kyiv Bow"),
          text: L(
            "Я ставлю порожнє горнятко на лавку, підводжуся на ковзани й простягаю їй долоню з легким салонним поклоном: «Раз уже гора Казбек дивиться на нас крізь зимові хмари, панно Ніно, дозвольте запросити вас на один справжній київський вальс — без жодного ризику для платинових тиглів».",
            "Setting our tin cup upon the bench, I rise onto my blades and extend one gloved hand with a courtly Kyiv salon bow: \"Since Mount Kazbek itself is watching through the winter clouds, Miss Nino, allow me the honor of one unhurried ice-waltz—with zero hazard to your platinum crucibles.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Зачарований політ", "Enchanted Glide"), emote: "💃" } },
          speaker: "nino",
          text: L(
            "Ніно радісно вкладає пальці в мою долоню. Коли моя права рука надійно й бережно обіймає її за талію, ми випливаємо в золоте коло світла посеред ставка — повільно, на три чверті такту, викреслюючи лезами подвійні срібні півмісяці на темному льоду.",
            "Nino slips her fingers gladly into mine. Wrapping my right arm steady and warm around her waist, I sweep us out into the golden lantern ring at center pond—gliding in slow three-quarter time as our blades etch twin silver crescents across the black ice."
          )
        },
        {
          music: "tender",
          stage: { center: { char: "nino", mood: L("Пригорнута щока", "Cheek Against Lapel"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "Більше не дивлячись під ноги, Ніно довірливо схиляє темноволосу голову мені на лацкан пальта й шепоче так тихо, що чути лише спів сталі: «Якби мої телавські подруги побачили зараз, як я танцюю на воді з київським професором... вони б нізащо не повірили».",
            "No longer glancing down at her boots, Nino rests her dark curls softly against my coat lapel and whispers low enough that only our singing blades overhear: \"If my schoolfriends in Telavi could see me dancing across frozen water in a Kyiv professor's arms... not one of them would believe her eyes.\""
          )
        },
        {
          protagMood: L("Тиха гармонія", "Luminous Stillness"),
          text: L(
            "Коли останній ліхтарик біля греблі починає мерехтіти перед відбоєм і ми перевзуваємося на лавці, Ніно всю зворотну дорогу до бараків не випускає моєї руки з кишені мого пальта, зігріваючи наші переплетені пальці своїм теплом.",
            "When the watchtower curfew bell finally dims the dam lanterns and we unlace our skates on the snowy bench, Nino slips her bare hand deep inside my coat pocket beside mine—keeping our fingers intertwined all the quiet snowy walk back to the barracks."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_park_b: {
      bg: "skating",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Натхненний лектор", "Playful Pedagogue"),
          text: L(
            "Підливаючи нам обом гарячого вишневого узвару з гвоздикою, я носком ковзана креслю на припорошеному снігом льоду акуратну формулу `L = Iω`: «Ваш пірует не вдався лише з однієї причини, панно Ніно — ви різко притиснули руки, зменшили момент інерції й розкрутили себе швидше, ніж дозволяло тертя спокою!»",
            "Pouring a second steaming splash of clove-spiced cherry kompot, I use the toe-pick of my skate to sketch `L = Iω` neatly in the powdered frost at our feet: \"Your pirouette betrayed you for one sole reason, Miss Nino—pulling your arms inward abruptly halved your moment of inertia and doubled your spin rate past static edge friction!\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Іскра відкриття!", "Scientific Spark!"), emote: "💡" } },
          speaker: "nino",
          text: L(
            "Ніно нахиляється вперед, сьорбаючи гарячу вишню, і її очі раптом спалахують азартом дослідниці: «Зачекай, Петре! Це ж точнісінько як деформовані важкі ядра лантаноїдів під час поділу — коли крапля змінює форму перед розривом, кутовий момент зберігається й розкручує уламки!»",
            "Nino leans forward over the rising cherry steam, her brown eyes suddenly lighting with an analytical chemist's fire: \"Wait a second, Petro! Isn't that identical to deformed heavy lanthanide nuclei right before scission—as the nuclear droplet necks inward, conserved angular momentum spins up the fission fragments!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Захоплення колегою", "Admiring Delight"),
          text: L(
            "Я вражено поправляю вуса: одне влучне порівняння кахетинської хімікині щойно пояснило аномальний спектр гамма-квантів, над яким наш теоретичний відділ бився пів тижня!",
            "I pause mid-sip and touch my mustache in genuine admiration: in a single intuitive leap over mulled cherry uzvar, my Kakhetian colleague has just resolved the anomalous prompt-gamma spin correction that stumped our theoretical desk since Wednesday!"
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Щасливий сміх", "Radiant Laughter"), emote: "🍒" } },
          speaker: "nino",
          text: L(
            "Задоволено притуливши свої теплі черевики до моїх і пригостивши мене розпареною в меду вишнею просто з ложечки, Ніно сміється: «Бачиш? Навіть із мого падіння на кризі вийшла користь для твоєї науки — завтра вранці запишемо поправку на спін!»",
            "Happily tucking her boots against mine for warmth and feeding me a honey-plumped cherry straight from the thermos spoon, Nino laughs brightly: \"See there? Even my wipeout on Ural ice advances nuclear physics—first thing Monday morning we enter the spin correction together!\""
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_park_c: {
      bg: "skating",
      music: "lullaby",
      lines: () => [
        {
          protagMood: L("Невдалий жарт", "Ill-Judged Prank"),
          text: L(
            "Вирішивши перевірити її рівновагу по-гімназистськи безцеремонно, я на виході з лавки несподівано висмикую обидва рукави й легенько підштовхую Ніно на гладенький лід: «А тепер — самостійне плавання, панно Кіпіані!»",
            "Yielding to a foolish schoolboy impulse as we step back onto the rink, I abruptly yank both coat sleeves free and give Nino a teasing nudge onto the slick black ice: \"Solo navigation test, Miss Kipiani!\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Біль і образа", "Stunned Hurt"), emote: "❄️" } },
          speaker: "nino",
          text: L(
            "Без опори леза миттєво вилітають з-під неї. Ніно глухо вдаряється стегном і правим зап'ястям об тверду кригу, розсипаючи сніг, і на її очах від різкого болю та образи виступають пекучі сльози.",
            "Robbed of balance without warning, both steel blades shoot violently out from under her. Nino slams hard onto her hip and right wrist against the unyielding ice—not laughing, a sharp sheen of pain and humiliation springing instantaneously into her eyes."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Коли я запізніло кидаюся подати їй руку, вона мовчки відводить мій лікоть, сама підводиться, притримуючи забите зап'ястя, і тихо каже тремтячим голосом: «Не треба, професоре. Я щойно сказала вам, що довіряю вашій руці — а ви зробили з цього цирковий номер».",
            "When I lunge forward belatedly to help her up, she turns her shoulder past my outstretched glove, rises stiffly cradling her bruised wrist, and speaks in a low, unsteady voice: \"Don't bother, Professor. Two minutes ago I told you I trusted your sleeve—and you turned that trust into slapstick.\""
          )
        },
        {
          protagMood: L("Сором на морозі", "Bitter Self-Reproach"),
          text: L(
            "Мовчки розшнурувавши ковзани на лавці й забравши недопитий термос, Ніно швидко йде засніженою стежкою до жіночого корпусу, залишаючи мене самого під холодним скрипом паперових ліхтариків.",
            "Unlacing the borrowed skates in wintry silence and packing away her thermos, Nino walks briskly up the snowy embankment toward the women's dormitory alone, leaving me beneath the cold creak of the paper lanterns."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // DATE 5: CEDAR STEAM BANYA LOUNGE — TBILISI SULFUR-BATH MEMORIES & HONEY TEA
    // =========================================================================
    date_nino_banya: {
      chapter: () => L(
        "НІНО • ПОБАЧЕННЯ 5: КЕДРОВИЙ ПЕРЕДБАННИК, ТБІЛІСЬКИЙ АБАНОТУБАНІ Й ЛИПОВИЙ МЕД",
        "NINO • DATE 5: CEDAR BANYA LOUNGE, TBILISI SULFUR-BATH MEMORIES & LINDEN HONEY TEA"
      ),
      bg: "banya",
      item: "venik",
      music: "bukovyna_hearth",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Блаженне розслаблення", "Steamed Serenity"),
          text: L(
            "Після окремих чоловічої та жіночої парних годин тихий недільний передбанник зі старого уральського кедра зустрічає нас густим, цілющим духом розпареного березового віника, нагрітої живиці, липового меду й холодного житнього квасу в запітнілих кухлях.",
            "After separate men's and women's steam hours, the quiet private cedar *predbannik* lounge greets us with a restorative balm of steeped green birch *venik*, warm pine resin, wild linden honey, and frosted mugs of dark rye-bread kvass."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Розпарений рум'янець", "Steam-Flushed Glow"), emote: "🌿" } },
          speaker: "nino",
          text: L(
            "**Ніно Кіпіані** сидить на широкій кедровій лаві біля мідного самовара, загорнута в просторий лляний халат із вишитою облямівкою. Її звична бордова стрічка лежить поруч на рушнику, а вологі темні кучері м'якими кільцями туляться до розжеврілих від пари щік і скронь.",
            "**Nino Kipiani** presides beside a murmuring brass samovar upon the wide cedar bench, wrapped snugly in an oversized embroidered linen robe. Her signature burgundy headband rests folded atop a rushnyk towel while damp dark curls cling softly against her steam-flushed cheeks and temples."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Ох, батоно Петре, я відчуваю себе заново народженою! — блаженно зітхає вона, розливаючи в тонкі склянки в підсклянниках бурштиновий трав'яний настій із чебрецю, дикої м'яти й сушеного липового цвіту. — Здається, з мене щойно випарувалася вся таблиця Менделєєва за останній квартал!»",
            "\"Oh, Batono Petro, I feel newly minted from head to heel!\" she sighs blissfully, pouring amber mountain-herb tea steeped from wild mint, thyme, and dried linden blossoms into silver-holder glasses. \"I swear half the Mendeleev periodic table from last month's lab shifts just steamed straight out of my pores!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Аристократична свіжість", "Refreshed Composure"),
          text: L(
            "Розчісуючи чисто вимиті й акуратно підкручені вуса гребінцем, я вдячно приймаю гарячу склянку: «У Києві казали, що добра лазня з березовим віником повертає людині дві речі, які відбирає державна служба: легкість дихання і поблажливість до ближніх».",
            "Combing my freshly steamed handlebar mustache back into impeccable symmetry, I accept the fragrant glass with a bow: \"In pre-war Kyiv we maintained that a proper birch-venik steam restores two faculties state service invariably steals: clear lungs and charity toward mankind.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Гостинна турбота", "Affectionate Hospitality"), emote: "🍯" } },
          speaker: "nino",
          text: L(
            "Ніно зачерпує дерев'яною ложкою густий золотий мед із глиняного горщика й повільно опускає його у мою склянку, стежачи, як сонячна цівка розчиняється в паруючому чаї: «Пий маленькими ковтками, поки не охолов. Хоч мушу визнати — ваша північна кедрова лазня зовсім не схожа на ті купелі, до яких я звикла з дитинства».",
            "Dipping a carved wooden spoon into an earthenware crock, Nino swirls a thick golden ribbon of wildflower honey into my tea, watching it dissolve like liquid sunlight: \"Sip slowly while it's piping hot. Though I must confess—your northern cedar banya is another universe altogether from the baths that raised me.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Щира зацікавленість", "Attentive Curiosity"),
          text: L(
            "«Ви маєте на увазі знамениті сірчані лазні старого Тбілісі, панно Ніно? Я колись читав захоплені нотатки Пушкіна про те, як він не зустрічав нічого розкішнішого від тифліських купелей».",
            "\"You mean the celebrated sulfur baths of Old Tbilisi, Miss Nino? I recall Pushkin writing in rapturous astonishment that never in Russia or Turkey had he encountered anything more luxurious than the Tiflis springs.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Теплий спогад дитинства", "Luminous Tbilisi Memory"), emote: "🕌" } },
          speaker: "nino",
          text: L(
            "Очі Ніно миттєво засвічуються живою, теплою радістю: «*Абанотубані!* Саме туди моя бабуся Маро водила мене за руку щоразу, коли ми приїздили з Телаві до тбіліської рідні. Уяви собі: зовні над Курою стоять низькі цегляні куполи, схожі на перевернуті глиняні миски, а спускаєшся кам'яними сходами під землю — і потрапляєш у бірюзовий казковий палац!»",
            "Nino's brown eyes light instantaneously with vivid delight: \"*Abanotubani!* Every winter my grandmother Maro led me there by the hand whenever we visited our Tbilisi cousins from Telavi. Picture it, Petro: street-level beside the Kura River you see only low brick domes like overturned clay bowls—then you descend carved stone steps underground into a subterranean palace of turquoise Persian mosaic!\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Гаряча вода б'є просто зі скелі, пахне сіркою й прадавнім теплом самого серця землі. Крізь круглі віконця у склепіннях падають косі стовпи сонячного проміння, різьблячи білу пару, а від мармурових стін розлітається така луна, що кожен шепіт звучить як пісня!»",
            "\"Hot mineral water wells straight out of living rock, smelling of sulfur and the ancient molten heart of the earth. Slanted shafts of daylight pierce the round cupola skylights through swirling white vapor, and the marble acoustics carry every murmur like cathedral polyphony!\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Веселий переказ", "Playful Storytelling"), emote: "🎶" } },
          speaker: "nino",
          text: L(
            "Вона лукаво сміється, обіймаючи долонями теплу склянку: «В Абанотубані вирішувалася половина справ усього міста! У чоловічих залах купці укладали угоди, а поети читали вірші просто в мармурових басейнах, а в нашій жіночій залі знамениті тбіліські свахи приглядали наречених, частуючи всіх гранатовим соком і чурчхелою!»",
            "She laughs melodiously, cradling her warm tea glass between both palms: \"Half of Tbilisi's civic destiny was settled inside Abanotubani! Next door the merchants struck bargains and poets declaimed verses waist-deep in marble pools, while across our women's chamber Tbilisi's grand matchmakers inspected prospective brides over pomegranate juice and walnut *churchkhela*!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лукавий прищур", "Dry Salon Wit"),
          text: L(
            "«Підозрюю, ваша мудра бабуся Маро мала власні критерії відбору достойних кавалерів, значно суворіші за будь-яку атестаційну комісію Академії наук?»",
            "\"I harbor a strong suspicion your wise Grandmother Maro enforced her own criteria for worthy suitors—considerably stricter than any Academy of Sciences review board?\""
          )
        },
        {
          music: "tender",
          stage: { center: { char: "nino", mood: L("Лагідна мудрість", "Gentle Fondness"), emote: "✨" } },
          speaker: "nino",
          text: L(
            "«Бабуся Маро казала так: ніколи не слухай, як чоловік виголошує гучні промови на застіллі. Подивися на нього після гарячої купелі за чаєм — коли з людини змито пил дороги й гординю. Якщо його голос стає тихим, а руки бережними — біля такого серця не змерзнеш у жодну бурю».",
            "\"Grandmother Maro always told me: never judge a man by his grandiloquent toasts at a banquet table. Watch him over tea after the steam bath—once the road-dust and armor have been washed away. If his voice grows gentler and his hands stay courteous in quietness, you will never freeze beside his hearth in any storm.\""
          )
        },
        {
          protagMood: L("Мимовільна втома плеча", "Unconscious Shoulder Ache"),
          text: L(
            "Слухаючи її мелодійний голос під потріскування дров у грубці передбанника, я роблю ковток холодного квасу й мимоволі кривлюся, поводячи правим плечем: сімдесят годин схиляння над кресленнями графітової кладки й таблицями кадмієвих стрижнів залишили під лопаткою тугий, кам'яний вузол.",
            "Listening to her musical cadence beside the crackle of the lounge stove, I take a sip of frosted kvass and unconsciously wince as I roll my right shoulder: seventy hours hunched over graphite-lattice blueprints and cadmium control-rod tolerances have knotted the muscle beneath my shoulder blade like twisted cable."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Рішуча турбота", "Tender Authority"), emote: "💆" } },
          speaker: "nino",
          text: L(
            "Погляд Ніно миттєво перехоплює цей рух. Вона рішуче ставить своє блюдце на кедровий стіл і підводиться: «Ану повернися спиною до самовара й не смій сперечатися, професоре! Ти цілий тиждень сидів над тими кресленнями згорблений, мов старий дзвонар на Мцхетській дзвіниці!»",
            "Nothing escapes Nino's attentive gaze. Setting her saucer decisively onto the cedar table, she rises onto the soft woven runner: \"Turn your back toward the samovar this instant and do not dare argue, Professor! All week I watched you hunched over your drafting board like an old bell-ringer atop Mtskheta cathedral!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Шляхетне збентеження", "Chivalrous Protest"),
          text: L(
            "«Панно Ніно, помилуйте, як же я можу утруднювати ваші руки після важкої зміни в аналітичній лабораторії...»",
            "\"My dear Miss Nino, I could not possibly impose upon a colleague's hands after a grueling week of lanthanide titrations—\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Сиди тихо, батоно Петре, тут командує кахетинська медицина!» — м'яко обриває вона, стаючи позаду моєї лави, і її теплі, сильні пальці, що пахнуть липовим медом і свіжим березовим листом, лягають мені на зведені м'язи шиї та плечей.",
            "\"Hush, Batono Petro—Kakhetian balneology outranks theoretical physics in this room!\" she overrules me softly, stepping behind my cedar bench as her warm, nimble chemist's fingers—fragrant with linden honey and steamed birch leaf—settle across my rigid trapezius."
          )
        },
        {
          protagMood: L("Танення напруги", "Melting Weariness"),
          text: L(
            "З дивовижною точністю й лагідною силою Ніно розминає закам'янілий вузол під моєю правою лопаткою. Із кожним повільним, круговим рухом її долонь свинцева втома закритого об'єкта розчиняється в бурштиновому півмороці, ніби хтось зняв із моїх плечей невидиме чавунне ярмо.",
            "With uncanny precision and unhurried warmth, Nino kneads the iron knot beneath my right shoulder blade. Under each slow circular press of her palms, months of guarded sharashka vigilance seem to uncoil into the amber dusk, as if an invisible cast-iron yoke were lifting off my spine."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Несмілива близькість", "Shy Intimacy"), emote: "💓" } },
          speaker: "nino",
          text: L(
            "«Ось бачиш, який тугий вузол тримав сам у собі... — переходить вона майже на шепіт, схиляючись трохи нижче, так що вологе пасмо її темного волосся ледь торкається моєї скроні. — У нас кажуть: не можна носити всю вагу гори на одних плечах і нікому не зізнаватися, що тобі важко».",
            "\"Feel how fiercely you were carrying all that tension alone...\" Her voice drops nearly to a whisper as she leans closer, a damp curl of her dark bob brushing my temple. \"Back home we say no man was meant to shoulder an entire mountain without ever confessing the stone is heavy.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Зустріч поглядів", "Breathless Hush"), emote: "💗" } },
          protagMood: L("Завмерле серце", "Suspended Breath"),
          text: L(
            "Її теплі пальці сповільнюються і ніяково завмирають біля відкритого лляного коміра моєї сорочки, відчуваючи пульс на моїй шиї. Коли я повільно повертаю голову, наші очі зустрічаються на відстані подиху в м'якому золотому сяйві настінного ліхтаря.",
            "Her warm fingers slow and pause shyly along the open linen collar of my shirt, resting just over the steady pulse at the base of my throat. As I turn my head toward her, our eyes meet inches apart in the soft honeyed glow of the wall lantern."
          )
        }
      ],
      choicePrompt: () => L(
        "У кедровому передбаннику панує тепла тиша, а долоні Ніно досі завмерли біля твого коміра. Як відповісти на її ніжність?",
        "Hushed cedar warmth fills the lounge while Nino's fingers still linger shyly against your collar. How do you answer her tenderness?"
      ),
      choices: () => [
        {
          label: L(
            "💗 Накрити її теплі пальці своєю долонею, ніжно поцілувати її зап'ястя й запросити сісти поруч під одним пледом",
            "💗 Gently cover her warm fingers, kiss the inside of her wrist in gratitude & draw her close beside you"
          ),
          tag: L("Ніно +14💗 | Підозра -2% | Честь +5", "Nino +14💗 | Suspicion -2% | Dignity +5"),
          effects: { affection: { nino: 14 }, suspicion: -2, dignity: 5, noRivalry: true },
          next: "date_nino_banya_a"
        },
        {
          label: L(
            "🍯 Пригостити її другою чашкою медового чаю й порівняти хімію сірчаних джерел Тбілісі з теплообміном важкої води",
            "🍯 Pour her fresh honeyed tea & connect Tbilisi thermal-spring chemistry to our reactor heat-exchanger loops"
          ),
          tag: L("Ніно +10💗 | Бімба +3%", "Nino +10💗 | Bimba +3%"),
          effects: { affection: { nino: 10 }, bimba: 3, noRivalry: true },
          next: "date_nino_banya_b"
        },
        {
          label: L(
            "❄️ Різко скинути її руки зі своїх плечей і роздратовано поскаржитися на задуху та вологість",
            "❄️ Brush her hands off stiffly and complain irritably about the stifling humidity"
          ),
          tag: L("Ніно -9💔 | Образа +1", "Nino -9💔 | Resentment +1"),
          effects: { affection: { nino: -9 }, resentment: { nino: 1 }, noRivalry: true },
          next: "date_nino_banya_c"
        }
      ]
    },

    date_nino_banya_a: {
      bg: "banya",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Ніжна вдячність", "Tender Reverence"),
          text: L(
            "Не розриваючи погляду, я бережно накриваю її праву кисть своєю долонею, притягую її руку вперед і легко, з глибокою пошаною торкаюся губами теплої шкіри на внутрішньому боці її зап'ястя, де пахне медом і чебрецем: «Ваша бабуся Маро виховала найцілющіше серце від Кавказу до Уралу, моя люба Ніно».",
            "Without breaking her gaze, I fold my hand gently over hers, draw her fingers forward, and press a quiet, reverent kiss against the warm inside of her wrist where linden honey and wild thyme linger: \"Your Grandmother Maro raised the most healing heart between the Caucasus and the Urals, my dear Nino.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Сяючий рум'янець", "Glowing Shyness"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "Вії Ніно тремтять, а по щоках розливається рум'янець, глибший за будь-яку кедрову пару. Вона тихо обходить лаву, сідає щільно поруч зі мною і дозволяє накрити наші плечі одним великим вовняним пледом.",
            "Nino's dark lashes flutter as a blush deeper than any bathhouse steam rises to her cheekbones. Stepping softly around the cedar bench, she settles close against my side and lets me drape a wide woolen shawl across both our shoulders."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Поклавши щоку на моє щойно зцілене плече й переплітаючи свої пальці з моїми над теплою склянкою чаю, вона шепоче майже нечутно: «Тоді вважатимемо, батоно Петре, що сьогодні ввечері ви пройшли бабусин іспит в Абанотубані без жодного зауваження».",
            "Resting her cheek against my newly unknotted shoulder and lacing her fingers peacefully through mine beside the cooling samovar, she murmurs: \"Then let the record reflect, Batono Petro, that tonight you passed Grandmother Maro's Abanotubani tea-test without a single reservation.\""
          )
        },
        {
          protagMood: L("Мир і захищеність", "Deep Sanctuary"),
          text: L(
            "Ще пів години в передбаннику чути лише сонне булькотіння самовара й наше рівне дихання — такий рідкісний острівець домашнього спокою, після якого жоден понеділковий допит уже не здається здатним торкнутися душі.",
            "For half an unhurried hour only the drowsy purr of the brass samovar and our quiet breathing stir the cedar-scented room—an island of unguarded sanctuary no Monday interrogation can touch."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_banya_b: {
      bg: "banya",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Тепла подяка й ідея", "Warmth & Scientific Insight"),
          text: L(
            "Вдячно стиснувши її теплі пальці й посадивши Ніно поруч за самовар, я підливаю їй медового настою: «Ваші руки творять дива, Ніно. І знаєте, ваша розповідь про сірчані джерела Абанотубані щойно підказала мені рішення проти сульфатної корозії в нашому вторинному контурі теплообміну!»",
            "Pressing her warm fingers gratefully and guiding her onto the bench beside me for fresh honeyed tea, I smile: \"Your hands work miracles, Nino—and better still, your description of Tbilisi's mineral-spring masonry just solved the sulfate-scaling puzzle inside our secondary reactor heat-exchanger loop!\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Хімічний захват!", "Analytical Delight!"), emote: "⚗️" } },
          speaker: "nino",
          text: L(
            "Ніно вмить підхоплює думку, малюючи краплею меду на дерев'яній таці схему карбонатного буфера: «Точно! Природний кремнеземно-карбонатний шар у гарячих джерелах пасивує труби без жодного осаду — я завтра ж підберу лужний силікатний інгібітор для наших насосів!»",
            "Nino catches the thread in a heartbeat, tracing a buffer equilibrium diagram across the cedar tray with a drop of honey: \"Of course! Natural silica-bicarbonate equilibria inside hot springs passivate stone channels without clogging—tomorrow morning I can formulate a mild silicate passivator for our cooling manifolds!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Спільна гордість", "Kindred Minds"),
          text: L(
            "Ми цокаємося підсклянниками з липовим чаєм, як двоє змовників у тифліській купелі, чия розмова однаково легко перетікає від стародавньої поезії до ядерної інженерії.",
            "We clink our silver tea-holders together like two joyful conspirators in an Old Tbilisi cupola whose conversation flows seamlessly between ancient poetry and nuclear thermodynamics."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Лагідна посмішка", "Affectionate Smile"), emote: "🍯" } },
          speaker: "nino",
          text: L(
            "«І все одно, професоре, — лагідно грозить вона мені пальцем на прощання, кутаючись у пухову хустку перед виходом на мороз, — щонеділі перевірятиму твої плечі, щоб більше ніяких кам'яних вузлів!»",
            "\"All the same, Professor,\" she warns me fondly with one raised finger as she wraps her wool shawl tight for the snowy walk home, \"I am scheduling mandatory Sunday inspections of that right shoulder—no more carrying stone knots behind my back!\""
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_banya_c: {
      bg: "banya",
      music: "lullaby",
      lines: () => [
        {
          protagMood: L("Крижана скутість", "Abrupt Stiffness"),
          text: L(
            "Раптом зніяковівши від цієї незвичної близькості, я різко осмикую плечі з-під її пальців і сухо бурмочу, поправляючи комір: «Досить, товаришко Кіпіані. У цьому передбаннику й без того нестерпна задуха й вогкість — голова розколюється».",
            "Startled out of composure by the sudden intimacy, I jerk my shoulders stiffly away from her hands and mutter as I button my collar tight: \"That will suffice, Comrade Kipiani. The humidity in this anteroom is stifling enough as it is without hovering over me.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Згасле світло", "Wounded Withdrawal"), emote: "❄️" } },
          speaker: "nino",
          text: L(
            "Ніно відсмикує долоні так швидко, ніби обпеклася об розжарену трубу самовара. Увесь теплий рум'янець в її очах миттєво гасне, змінюючись гордою, мовчазною замкнутістю.",
            "Nino snatches her palms back as sharply as though the samovar chimney had burned her. Every trace of luminous warmth drains from her brown eyes, replaced by proud, shuttered stillness."
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Вибачте за нав'язливість, професоре Болбочан, — рівним, чужим голосом промовляє вона, швидко зав'язуючи свою бордову хустку й складаючи чайні ложки на тацю. — Забула, що на півночі просту людську турботу вважають порушенням субординації».",
            "\"Forgive the intrusion, Professor Bolbochan,\" she says in an even, distant voice, tying her burgundy headband back on and stacking the honey spoons neatly onto the tray. \"I forgot that up north ordinary human kindness is treated as a breach of protocol.\""
          )
        },
        {
          protagMood: L("Гіркий осад", "Lonely Regret"),
          text: L(
            "Накинувши пальто поверх теплого одягу, Ніно виходить у вечірні сутінки першою, а медовий чай у моїй склянці раптом здається безнадійно вистиглим і гірким.",
            "Drawing her coat over her shoulders, Nino slips out into the twilight snow first—leaving me alone beside the cooling brass samovar with a glass of honey tea suddenly turned flat and cold."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // DATE 6: CHUSOVAYA SUMMER COVE — RED POLKA-DOT SWIMSUIT, GRILLED TROUT & PEBBLES
    // =========================================================================
    date_nino_river: {
      chapter: () => L(
        "НІНО • ПОБАЧЕННЯ 6: ЛІТНЯ ЗАТОКА ЧУСОВОЇ, КУПАЛЬНИК У ГОРОШОК І КАМІНЬ БІЛЯ ВОГНИЩА",
        "NINO • DATE 6: CHUSOVAYA SUMMER COVE, RED POLKA-DOT SWIMSUIT & ALAZANI HEARTH PEBBLE"
      ),
      bg: "river",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Сонячна свобода", "Sun-Drenched Reprieve"),
          text: L(
            "Липневої неділі, отримавши рідкісну перепустку за зовнішній периметр до старих вапнякових скель-«бійців», ми опиняємося в тихій бірюзовій затоці гірської річки Чусової, де нагрітий сонцем чебрець пахне сильніше за хвою, а смарагдові бабки креслять повітря над прозорими перекатами.",
            "On a sun-drenched July Sunday, armed with a rare day-pass out to the warm white limestone cliffs along the Chusovaya River, we claim a secluded turquoise cove where wild purple thyme out-perfumes the pines and emerald dragonflies skim the sparkling shallows."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Літня чарівність!", "Polka-Dot Sunshine!"), emote: "☀️" } },
          speaker: "nino",
          text: L(
            "Розстеливши на теплій гальці тканий коцик, **Ніно Кіпіані** весело скидає легкий лляний сарафан — і під літнім сонцем з'являється її чарівний вінтажний червоний купальник у дрібний білий горошок, до якого в її темних хвилястих кучерях підв'язана така сама яскраво-червона стрічка бантиком!",
            "Spreading a woven blanket across the sun-warmed shingle, **Nino Kipiani** laughingly slips off her linen sundress to reveal a charming vintage 1940s red-with-white-polka-dots swimsuit—matched by a bright crimson ribbon tied in a jaunty bow atop her dark wavy bob!"
          )
        },
        {
          speaker: "nino",
          text: L(
            "Крутнувшись босоніж на теплому камінні, вона лукаво примружується на мою застиглу постать у підкоченій білій сорочці: «Ну що мовчиш, батоно професоре? Мама прислала цей купальник у посилці ще з довоєнного батумського літа — скажи чесно, хіба я не схожа на стиглу суницю?»",
            "Pirouetting barefoot across the smooth river stones, she squints mischievously up at my transfixed silhouette in rolled-up white linen sleeves: \"Well, Batono Professor, cat got your tongue? Mama mailed this swimsuit from my last pre-war Batumi summer—confess honestly, do I not look like a ripe wild strawberry?\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Джентльменське зачудування", "Dazzled Kyiv Chivalry"),
          text: L(
            "Поправивши вуса з усією гідністю давнього завсідника київських пляжів на Трухановому острові, я шанобливо схиляю голову: «Панно Ніно, перед такою гармонією червоного спектра й білого горошку капітулювала б уся оптика Ньютона разом із Чорноморським флотом».",
            "Adjusting my mustache with every ounce of pre-war Trukhaniv Island boardwalk gallantry I possess, I incline my head: \"Miss Nino, before such dazzling harmony of crimson spectrum and white polka-dots, all of Isaac Newton's optics and half the Black Sea Fleet would surrender unconditionally.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Мисливський азарт", "Fearless River Huntress"), emote: "🐟" } },
          speaker: "nino",
          text: L(
            "Засміявшись дзвінкіше за гірський потік, Ніно хапає вирізану мною вербову рогатину-сачок і безстрашно заходить по коліна в кришталево-холодну течію: «Компліменти зараховано, Петре, але на самому захопленні ситий не будеш! Зараз я покажу тобі, як ми з двоюрідними братами ловили форель у гірських притоках Алазані!»",
            "Laughing brighter than the riffles themselves, Nino seizes a peeled willow-fork net and wades fearless knee-deep into the crystal-cold mountain current: \"Compliment entered into the minutes, Petro—now watch closely while I demonstrate how my cousins and I caught brook trout in the upper Alazani streams!\""
          )
        },
        {
          protagMood: L("Захоплений спостерігач", "Affectionate Awe"),
          text: L(
            "Стоячи непорушно серед сонячних відблисків води, мов чапля у червоний горошок, Ніно вичікує три десятки ударів серця, тоді блискавичним рухом підхоплює з-під підводного валуна двох сріблясто-крапчастих харіусів і переможно підіймає бризки до самого неба!",
            "Standing statue-still amid dancing water-glints like a polka-dotted heron, Nino counts thirty silent heartbeats—then plunges both hands beneath a submerged boulder with lightning Kakhetian reflexes, tossing twin silver-speckled mountain trout onto our dry shingle in a sunlit spray!"
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Кулінарне натхнення", "Campfire Chef"), emote: "🔥" } },
          speaker: "nino",
          text: L(
            "За пів години на нашому береговому вогнищі з сухого плавника вже шкварчить королівський обід: Ніно нанизує свіжу рибу на очищені вербові прутики й щедро натирає золотисту шкірку розтертим диким чебрецем, дрібкою солі та кислим соком червоних лісових порічок замість кавказького барбарису.",
            "Half an hour later a royal riverside feast sizzles above glowing driftwood coals: skewering the fresh trout upon green willow wands, Nino rubs their crisping golden skin with crushed wild thyme, coarse salt, and tart wild red currants crushed in place of Caucasian *kotsakhuri* barberries."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Гастрономічне блаженство", "Epicurean Bliss"),
          text: L(
            "Коли ми знімаємо гарячу форель із вербових шпажок на свіже лопухове листя, ніжне біле м'ясо тане в роті з димком багаття, гірським чебрецем і ягідною кислинкою — смачніше за будь-який довоєнний ресторан над Дніпром.",
            "Served piping hot off the willow skewers onto broad burdock leaves, the flaky trout melts on the tongue in a smoky symphony of mountain thyme and bright berry tartness—eclipsing every white-tablecloth veranda along the pre-war Dnipro."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Щаслива ситість", "Sun-Warmed Joy"), emote: "😋" } },
          speaker: "nino",
          text: L(
            "Облизавши краплю ягідного соку з пальця й накинувши на засмаглі плечі тонку білу хустину від полудневого сонця, Ніно вмощується поруч зі мною на тканому коцику під теплою вапняковою скелею: «Ех, сюди б іще глечик прохолодного цинандалі з льоху — і я б зовсім забула, в якій губернії ми сидимо!»",
            "Licking a drop of berry glaze from her thumb and draping a light white cotton kerchief across her sun-warmed shoulders, Nino stretches out beside me on the woven blanket beneath the warm limestone cliff: \"Ah, add one clay jug of cellar-cool Tsinandali wine and I might forget altogether what latitude holds us!\""
          )
        },
        {
          protagMood: L("Змагання з «жабок»", "Skipping Stones"),
          text: L(
            "Відпочивши у затінку скелі, Ніно набирає жменю пласких річкових камінців і викликає мене на поєдинок із пускання «жабок» по дзеркальному плесу затоки. Її камінець весело вистрибує п'ять разів; мій, запущений під вивіреним кутом у двадцять градусів, робить сім кіл.",
            "Rested in the cliff's warm lee, Nino scoops up a handful of flat slate disks and challenges me to skip stones across the glass-calm eddy. Her stone dances five clean hops across the turquoise mirror; mine, launched at a textbook twenty-degree incidence angle, skips seven."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Пустотливий сміх", "Playful Teasing"), emote: "🌊" } },
          speaker: "nino",
          text: L(
            "«Це нечесно, ти явно розрахував гідродинамічний підйом у голові ще до замаху!» — сміється вона, штовхаючи мене плечем у плече, а тоді раптом стихає, задивившись на щось біле й округле серед мокрої гальки біля своїх босих ніг.",
            "\"Unfair—I saw you integrating hydrodynamic lift equations before letting fly!\" she laughs, bumping my shoulder playfully with hers—before suddenly falling quiet as something smooth and luminous catches her eye among the wet pebbles at her bare toes."
          )
        },
        {
          music: "nich_misiachna",
          protagMood: L("Вечірнє золото річки", "Golden River Hush"),
          text: L(
            "Післяполудневе сонце схиляється до зубчастих сосен над урвищем, перетворюючи бірюзову воду Чусової на розплавлене рожеве золото. Вітер стихає, і в теплій тиші чути лише лагідний плескіт хвиль об вапняковий берег.",
            "Late-afternoon sun dips toward the serrated pine ridge atop the cliff, turning the turquoise Chusovaya into molten rose-gold. The breeze dies down until only the soft lap of river water against warm stone fills the cove."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Лагідна задума", "Quiet Tenderness"), emote: "✨" } },
          speaker: "nino",
          text: L(
            "Ніно підіймає з мілководдя гладенький, відполірований тисячолітньою течією білий кварцовий камінець із тонкою, мов нитка світанку, рожево-золотою прожилкою посередині — й довго гріє його між долонями.",
            "Stooping at the water's edge, Nino lifts a smooth white quartz pebble polished oval by centuries of mountain current—marked straight across its heart by a single rose-gold vein—and cradles it thoughtfully between both palms."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха увага", "Gentle Attention"),
          text: L(
            "«Знайшли самородок для геологічної колекції, панно Ніно?» — тихо питаю я, сідаючи ближче до неї на край коцика.",
            "\"Have you discovered a specimen for the geological cabinet, Miss Nino?\" I ask softly, settling closer beside her on the blanket's edge."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Прадавній звичай дому", "Sacred Hearth Custom"), emote: "🪨" } },
          speaker: "nino",
          text: L(
            "«Краще за самородок, Петре... — тихо відказує вона, не відводячи очей від наших рук. — У гірських селах Кахетії над Алазанню є дуже давній літній звичай, про який мені розповідала ще прабабуся».",
            "\"Something rarer than gold ore, Petro...\" she answers quietly, eyes resting on our hands. \"Up in the old Kakhetian hill villages above the Alazani, our elders keep a summer river custom my great-grandmother once taught me.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "«Коли літо повертає до жнив, ти шукаєш у живій гірській воді білий гладкий камінь. Бо швидка річка за сто років змиває з каменю всю крихку породу, всі гострі кути й усю неправду — залишаючи тільки те тверде осердя, яке не трісне ні в морозі, ні у вогні».",
            "\"When high summer turns toward harvest, you search living mountain water for one smooth white stone. Because swift water spends a hundred years washing every brittle flake, sharp edge, and falsehood off the rock—leaving only the true core that neither winter frost nor hearth-fire can crack.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Відкрите серце", "Wholehearted Offering"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "Ніно повертає мою праву руку долонею догори й повільно, обома теплими руками вкладає нагрітий білий кварц мені в долоню, згинаючи мої пальці навколо нього: «І цей річковий камінь віддають тій єдиній людині, яку ти хочеш бачити поруч біля свого домашнього вогнища, коли повернуться осінні дощі й зима».",
            "Turning my right hand palm-upward, Nino places the sun-warmed white quartz pebble slowly into the hollow of my palm and folds my fingers around it with both of hers: \"And you place that river stone into the palm of the one person you want sitting beside your hearth when autumn rains and winter return.\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Червона стрічка в її темних кучерях ледь тріпоче на вечірньому вітерці, а її карі очі дивляться на мене відкрито, сміливо й беззахисно водночас: «Я не знаю, де буде наше вогнище цієї осені чи наступної, батоно Петре — в Києві, в Телаві чи тут. Я просто хочу, щоб цей камінь був у тебе».",
            "The crimson ribbon in her dark curls stirs faintly on the evening air as her warm brown eyes hold mine—brave, luminous, and wholly unguarded: \"I do not know under which sky our hearth will burn this autumn or next, Batono Petro—Kyiv, Telavi, or behind these pines. I only know I want my river stone in your keeping.\""
          )
        }
      ],
      choicePrompt: () => L(
        "У твоїй долоні лежить теплий білий камінець Ніно, а над золотою річкою сходить перша вечірня зоря. Що ти зробиш?",
        "Nino's sun-warmed white quartz pebble rests inside your palm as the first evening star rises over the golden Chusovaya. What do you do?"
      ),
      choices: () => [
        {
          label: L(
            "💗 Притиснути білий камінець до серця, покласти в нагрудну кишеню й ніжно обійняти Ніно, давши слово розділити це вогнище",
            "💗 Fold her white pebble into your breast pocket over your heart & embrace her warmly with a promise to share that autumn hearth"
          ),
          tag: L("Ніно +14💗 | Честь +6 | Совість +4", "Nino +14💗 | Dignity +6 | Moral +4"),
          effects: { affection: { nino: 14 }, dignity: 6, moral: 4, noRivalry: true },
          next: "date_nino_river_a"
        },
        {
          label: L(
            "🪨 Знайти у воді парний сіро-синій камінець для її долоні й укласти тиху клятву волі, сильнішу за будь-який колючий дріт",
            "🪨 Place a matching river-polished jasper stone into her palm in return, sealing a quiet pact stronger than any barbed wire"
          ),
          tag: L("Ніно +11💗 | Підозра -3%", "Nino +11💗 | Suspicion -3%"),
          effects: { affection: { nino: 11 }, suspicion: -3, noRivalry: true },
          next: "date_nino_river_b"
        },
        {
          label: L(
            "🌊 Неуважно жбурнути її подарований камінець назад у річку, мов звичайну «жабку»",
            "🌊 Toss her gift pebble absentmindedly back into the river like just another skipping rock"
          ),
          tag: L("Ніно -11💔 | Образа +1", "Nino -11💔 | Resentment +1"),
          effects: { affection: { nino: -11 }, resentment: { nino: 1 }, noRivalry: true },
          next: "date_nino_river_c"
        }
      ]
    },

    date_nino_river_a: {
      bg: "river",
      music: "nich_misiachna",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Глибока обітниця", "Solemn Tenderness"),
          text: L(
            "Я міцно стуляю пальці навколо гладкого білого кварцу, ховаю його у ліву нагрудну кишеню сорочки — просто над серцем — і бережно пригортаю Ніно за теплі плечі: «Коли прийде осінь і коли скінчиться наша неволя, Ніно, я принесу цей камінь до порога, де горітиме наш спільний вогонь. Даю вам слово киянина».",
            "Closing my fingers reverently around the smooth white quartz, I slip it into my left breast pocket directly above my heart and draw Nino warmly into the shelter of my arm: \"When autumn comes—and when our captivity breaks at last, Nino—I shall lay this very stone upon the threshold where our shared fire burns. You have a Kyivan's word.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Сяюче щастя", "Radiant Tears & Smile"), emote: "💗" } },
          speaker: "nino",
          text: L(
            "Ніно глибоко вдихає, ховаючи обличчя біля мого плеча, просто там, де під тонким полотном лежить її камінець, і її пальці міцно стискають відворот моєї сорочки: «Тепер навіть ця холодна північна річка стала мені рідною сестрою Алазані, Петре...»",
            "Nino draws a quiet breath and presses her cheek straight against my chest where her river stone rests warm beneath the linen, her fingers curling fast into my lapel: \"Now even this northern river feels like a blood-sister to my Alazani, Petro...\""
          )
        },
        {
          speaker: "nino",
          text: L(
            "Підвівши очі під першою срібною зорею над вапняковими скелями, вона легко стає навшпиньки на теплій гальці й залишає на моїй щоці, біля самого кутика вусів, ніжний, теплий, мов літній вечір, поцілунок.",
            "Looking up beneath the first silver evening star above the limestone cliffs, she rises lightly onto tiptoe on the warm shingle and presses a soft, lingering kiss right at the corner of my cheek beside my mustache."
          )
        },
        {
          protagMood: L("Тепло біля серця", "Warmth Over the Heart"),
          text: L(
            "Дорогою назад лісовою стежкою в сутінках, несучи через плече складений коцик і тримаючи вільну долоню Ніно у своїй, я при кожному кроці відчуваю біля серця живий, заспокійливий тягар білого річкового каменю.",
            "Walking back up the twilight pine trail with our folded blanket slung over one shoulder and Nino's warm hand in mine, at every step I feel the steady, reassuring weight of her white river stone resting over my heart."
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_river_b: {
      bg: "river",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Зустрічний дар", "Reciprocal Pact"),
          text: L(
            "Дбайливо сховавши її білий кварц біля серця, я схиляюся до прозорого перекату, дістаю з води гладенький темно-синій яшмовий камінець, схожий кольором на вечірній Дніпро під Володимирською гіркою, і вкладаю його в теплу долоню Ніно: «А це — київський берег для вашої руки, Ніно. Щоб жоден конвой і жоден дріт ніколи не вирішував, де наш дім».",
            "Tucking her white quartz safely into my breast pocket, I reach down into the clear shallows, lift out a smooth slate-blue jasper stone the exact dusk color of the Dnipro below Saint Volodymyr's Hill, and fold it into Nino's warm palm: \"And here is a Kyiv riverbank stone for your hand in return, Nino—our quiet pact that neither watchtowers nor barbed wire will ever own our future.\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Відважна вірність", "Fierce Devotion"), emote: "🪨" } },
          speaker: "nino",
          text: L(
            "Ніно стискає темно-синій камінець обома долонями біля грудей, і її карі очі спалахують тією тихою, незламною кахетинською відвагою, перед якою відступає будь-який страх: «Я носитиму його в кишені білого халата щодня, батоно Петре — просто під очима всіх перевірок, і ніхто не здогадається, що це наш пароль волі!»",
            "Nino clasps the dusk-blue stone against her chest with both hands, her brown eyes kindling with that fearless Kakhetian resolve before which every shadow shrinks: \"I will carry it inside my lab-coat pocket through every single security check, Batono Petro—our secret cipher of freedom right under the guards' noses!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Спокійна впевненість", "Unshakable Calm"),
          text: L(
            "Ми разом заливаємо водою останні жарини багаття, засипаючи їх чистою галькою так ретельно, що берег зберігає нашу літню таємницю без жодного сліду для чужих очей.",
            "Side by side we douse the last driftwood embers and smooth clean river gravel over the hearth-ring until the cove keeps our summer secret without a trace for prying eyes."
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Тепле плече поруч", "Shoulder to Shoulder"), emote: "✨" } },
          speaker: "nino",
          text: L(
            "Накинувши сарафан поверх купальника у червоний горошок і взявши мене під руку, Ніно тихо всміхається сутінкам: «Два камені з однієї річки завжди знайдуть дорогу до одного берега».",
            "Slipping her sundress back over her red polka-dot swimsuit and linking her arm snugly through mine, Nino smiles softly into the dusk: \"Two stones polished by one current always find their way home to the same shore.\""
          )
        }
      ],
      next: "week_end_step"
    },

    date_nino_river_c: {
      bg: "river",
      music: "lullaby",
      lines: () => [
        {
          protagMood: L("Бездушна легковажність", "Careless Blindness"),
          text: L(
            "Не надавши значення її тихій розповіді, я машинально підкидаю білий кварцовий камінець на долоні й розмашисто пускаю його по воді: «Гарна форма, але занадто круглий для \"жабки\" — дивіться, одразу пішов на дно!»",
            "Missing the gravity of her quiet confession altogether, I toss the white quartz pebble absently in my palm and flick it sidearm out across the eddy: \"Pretty quartz, though far too round to skip—look there, sank on the second splash!\""
          )
        },
        {
          stage: { center: { char: "nino", mood: L("Німий біль", "Stricken Silence"), emote: "💔" } },
          speaker: "nino",
          text: L(
            "Кола на темній воді розходяться там, де щойно зник її подарунок. Ніно завмирає з напіввідкритими губами, дивлячись на порожнє плесо так, ніби я щойно кинув у глибокий вир живу пташку з її рук.",
            "Concentric ripples widen across the dark current where her offering vanished. Nino freezes with parted lips, staring out at the empty water as though I had just flung a living bird from her hands into the deep channel."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Повільно висмикнувши червону стрічку з волосся й мовчки натягнувши лляний сарафан поверх купальника, вона глухо каже, не повертаючи голови: «Він і не мав стрибати по поверхні, професоре Болбочан. Він мав лежати біля вогнища. Але пусте — збираймося, скоро вечірня перевірка».",
            "Slowly untying the crimson ribbon from her curls and pulling her linen sundress silently over her polka-dot swimsuit, she speaks without looking back at me: \"It was never meant to skim the surface, Professor Bolbochan. It was meant to stay beside a hearth. Never mind—let us pack up before evening roll call.\""
          )
        },
        {
          protagMood: L("Холод вечірньої річки", "Hollow Dusk"),
          text: L(
            "Ніно сама згортає коцик і швидко підіймається кам'янистою стежкою вперед, а бірюзова затока Чусової в сутінках раптом стає сірою, порожньою й по-осінньому холодною.",
            "Folding the woven blanket alone, Nino climbs swiftly ahead up the stony path while the Chusovaya cove behind us turns abruptly lead-gray, empty, and chill as autumn."
          )
        }
      ],
      next: "week_end_step"
    }
  });
})();
