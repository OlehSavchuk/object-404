(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);
  Object.assign(window.STORY_SCENES, {
    date_marta_dancefloor: {
      chapter: () => L("Празька полька під ліхтариками", "Bohemian Polka Under Fairy Lights"),
      bg: "dancefloor",
      music: "jazz",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          text: L(
            "Над дерев’яним паркетом недільного танцмайданчика гойдаються гірлянди кольорових ліхтариків, а духовий оркестр вибухає стрімким синкопованим ритмом. У вечірньому повітрі пахне липовим цвітом, нагрітою міддю труб і озоном близької літньої грози.",
            "Strings of colored fairy lights sway above the wooden boards of the Sunday dancefloor while the brass band bursts into brisk syncopation. The evening air smells of linden blossoms, warm horn brass, and ozone from a distant summer storm."
          )
        },
        {
          speaker: "marta",
          text: L(
            "П’ятдесят тисяч вольт чистої кінетики, пане докторе — годі стояти біля поручнів, мов заземлений громовідвід! У Празі під такі такти навіть бронзові статуї на Карловому мосту зривалися в польку!",
            "Fifty thousand volts of pure kinetic energy, Herr Doktor—stop standing by the railing like a grounded lightning rod! Back in Prague, brass rhythms like this could set the bronze statues on Charles Bridge spinning into a polka!"
          )
        },
        {
          text: L(
            "Латунні зварювальні окуляри на чолі Марти виблискують золотом над її сніжно-білим каре, коли вона рішуче хапає Петра за зап’ясток. За мить тендітна винахідниця вже втягує київського фізика у запаморочливий чеський вихор.",
            "The brass welding goggles perched on Marta's brow gleam gold beneath her snowy-white bob as she seizes Petro's wrist. Within a heartbeat, the petite prodigy launches the Kyiv physicist straight into a dizzying Bohemian whirl."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Пані Марто, класична механіка застерігає проти раптових кутових прискорень після недільної вечері. Проте заради честі київської теоретичної школи я спробую не віддавити ваші черевички.",
            "Fräulein Marta, classical mechanics cautions against sudden angular accelerations immediately after Sunday supper. Still, for the honor of the Kyiv theoretical school, I shall endeavor not to crush your dancing shoes."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Ого, та у вас бездоганний крок, гер Болбочан — жодного фазового зсуву! Ще один оберт праворуч, швидше, поки трубач не видихався!",
            "Aha, your footwork is immaculate, Herr Bolbochan—not a single degree of phase shift! One more spin to the right, faster, before that trumpeter runs out of breath!"
          )
        },
        {
          music: "valse_noir",
          text: L(
            "На останньому стрімкому повороті Марта сміється, але раптом оркестр м’яко стишує мідь і переходить у повільний сутінковий вальс. Петро впевнено підхоплює її за талію, гасячи інерцію танцю біля власних грудей.",
            "Marta laughs through a final breathless pivot just as the band softens its brass into a slow, shadowed twilight waltz. Petro catches her waist with steady grace, absorbing her momentum gently against his chest."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Ох... здається, моя котушка трохи перегрілася від обертів. Дозвольте лише секунду перевести подих біля вашого лацкана, поки земля перестане крутитися.",
            "Oh... it seems my induction coil overheated a touch from all those revolutions. Allow me one second against your lapel to catch my breath until the floorboards stop spinning."
          )
        },
        {
          music: "tender",
          text: L(
            "Її театральна бравада несподівано тане; Марта притискає долоню в рукавичці до Петрового піджака й замовкає, вдивляючись фіалковими очима у вогники над деревами. У повільному коливанні вальсу вона здається зовсім юною й дивовижно крихкою.",
            "Her theatrical swagger unexpectedly melts away; Marta rests a gloved palm against Petro's coat and falls silent, violet eyes fixed on the lights overhead. In the unhurried sway of the waltz, she feels startlingly small and fragile."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Точно такі самі паперові ліхтарики гойдалися на човнах довкола Слов’янського острова Жофін на Влтаві у серпні тридцять восьмого. Скрипки грали над водою, а через три ночі батько склав мої зошити у валізу й потай вивіз мене на схід перед приходом вермахту.",
            "Lantern boats with bulbs just like these drifted around Žofín Island on the Vltava back in August thirty-eight. Violins played across the dark water, and three nights later Father packed my notebooks and smuggled me east ahead of the Wehrmacht."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Ви кружляєте з такою шаленою швидкістю, Марто, наче боїтеся, що варто зупинитися — і той празький перон знову наздожене вас у темряві. Але тут вам не потрібно тікати самій.",
            "You spin at breakneck speed, Marta, as though standing still might let that Prague railway platform catch up to you in the dark. Yet you do not have to outrun anything alone tonight."
          )
        },
        {
          speaker: "marta",
          text: L(
            "У лабораторії всі бачать лише гучну «Фрау Бліц», яка жбурляє блискавки й сипле формулами, аби ніхто не помітив, як їй страшно. Чому ж ви тримаєте мене так бережно, Петре, ніби я не високовольтна машина, а жива жінка?",
            "In the laboratory everyone sees only loud 'Frau Blitz' hurling lightning and shouting equations so nobody notices how homesick she is. Why do you hold me so gently, Petro, as if I weren't a high-voltage machine at all, just a woman?"
          )
        }
      ],
      choicePrompt: () => L(
        "Останній акорд сутінкового вальсу тремтить у вечірньому повітрі, а Марта тихо дослухається до биття серця під долонею Петра.",
        "The twilight waltz trembles toward its final chord while Marta listens quietly against Petro's chest."
      ),
      choices: () => [
        {
          label: L(
            "Пригорнути її тепліше й тихо пообіцяти, що в його обіймах їй ніколи не доведеться ховати свій сум за блискавками.",
            "Draw her closer and promise quietly that in his arms she never needs armor or lightning to hide her heart."
          ),
          text: L(
            "Пригорнути її тепліше й тихо пообіцяти, що в його обіймах їй ніколи не доведеться ховати свій сум за блискавками.",
            "Draw her closer and promise quietly that in his arms she never needs armor or lightning to hide her heart."
          ),
          affection: { marta: 13 },
          noRivalry: true,
          next: "date_marta_dancefloor_a"
        },
        {
          label: L(
            "З незворушним усміхом відповісти, що київський фізик — ідеальний конденсатор для збереження вогників Жофіна.",
            "Reply with deadpan warmth that a Kyiv physicist serves as an ideal capacitor to safeguard Žofín's lantern glow."
          ),
          text: L(
            "З незворушним усміхом відповісти, що київський фізик — ідеальний конденсатор для збереження вогників Жофіна.",
            "Reply with deadpan warmth that a Kyiv physicist serves as an ideal capacitor to safeguard Žofín's lantern glow."
          ),
          affection: { marta: 10 },
          noRivalry: true,
          next: "date_marta_dancefloor_b"
        },
        {
          label: L(
            "Сухо зауважити, що сентиментальні спогади шкодять дисципліні розуму перед ранковими випробуваннями.",
            "Remark stiffly that sentimental nostalgia clouds analytical discipline ahead of Monday's transformer trials."
          ),
          text: L(
            "Сухо зауважити, що сентиментальні спогади шкодять дисципліні розуму перед ранковими випробуваннями.",
            "Remark stiffly that sentimental nostalgia clouds analytical discipline ahead of Monday's transformer trials."
          ),
          affection: { marta: -10 },
          resentment: { marta: 1 },
          noRivalry: true,
          next: "date_marta_dancefloor_c"
        }
      ]
    },

    date_marta_dancefloor_a: {
      chapter: () => L("Тихий берег Влтави", "Quiet Bank of the Vltava"),
      bg: "dancefloor",
      music: "tender",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "Тому що машини не пам’ятають скрипок над Влтавою і не тремтять у сутінковому вальсі, люба Марто. Поруч зі мною вам не треба гудіти на п’ятдесят кіловольт, щоб заслуговувати на тепло.",
            "Because machines do not remember violins over the Vltava or shiver during a twilight waltz, dearest Marta. Beside me, you never have to hum at fifty kilovolts just to earn warmth."
          )
        },
        {
          text: L(
            "Петро повільно веде її в останньому, майже невагомому колі танцю вже після того, як оркестранти опускають інструменти. Марта довірливо схиляє біляву скроню йому на плече, і напруга нарешті полишає її вузькі плечі.",
            "Petro guides her through one last weightless turn even after the musicians lower their horns. Marta rests her snowy temple gratefully against his shoulder as the tension finally melts from her posture."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Коли війні настане кінець, ми обов’язково візьмемо човен із ліхтариком біля Жофіна — тільки вже без жодного поспіху. А поки що... не відпускайте моєї руки ще хоч пів кварталу.",
            "When this war finally ends, we are renting a lantern boat off Žofín Island together—slowly, with nowhere left to flee. Until then... please don't let go of my hand on the walk back."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Хоч до самісіньких воріт містечка, пані Марто. У недільний вечір фізик нікуди не поспішає.",
            "All the way to the compound gates, Fräulein Marta. On a Sunday evening, a proper physicist has no haste whatsoever."
          )
        }
      ],
      next: "week_end_step"
    },

    date_marta_dancefloor_b: {
      chapter: () => L("Київський конденсатор", "The Kyiv Capacitor"),
      bg: "dancefloor",
      music: "valse_noir",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "Кожен високовольтний генератор потребує надійного київського конденсатора великої ємності, пані Марто. Я бережно зберігатиму кожну іскру вашої празької польки, доки ліхтарі над Жофіном не засвітяться знову.",
            "Every high-voltage generator requires a dependable, high-capacity Kyiv condenser, Fräulein Marta. I shall store every spark of your Bohemian polka safely until Žofín's lanterns shine again."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Ха! Конденсатор із хвацькими вусами та бездоганною поставою для вальсу — такого патенту навіть Нікола Тесла не передбачив! Ви вмієте розсмішити людину саме тоді, коли вона от-от розплачеться.",
            "Ha! A mustachioed condenser with impeccable waltz posture—even Nikola Tesla never filed a patent so gallant! You know precisely how to make a girl laugh right when tears threaten to spill."
          )
        },
        {
          text: L(
            "Марта з вдячним усміхом бере Петра під руку, знову підстрибуючи в легкому ритмі по садовій алеї. Її фіалкові очі світяться тепліше за всі святкові гірлянди над паркетом.",
            "Smiling brightly, Marta hooks her arm securely through Petro's elbow with a light little skip down the lantern path. Her violet eyes glow warmer than every string of bulbs above the dancefloor."
          )
        }
      ],
      next: "week_end_step"
    },

    date_marta_dancefloor_c: {
      chapter: () => L("Розірване коло", "Open Circuit"),
      bg: "dancefloor",
      music: "valse_noir",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "Ностальгія — поганий провідник для точної науки, Марто. Краще повернімося раніше, щоб ви виспалися перед завтрашньою перевіркою обмоток трансформатора.",
            "Nostalgia makes a poor conductor for exact science, Marta. We ought to head back early so your mind stays sharp for tomorrow's transformer winding checks."
          )
        },
        {
          text: L(
            "Марта миттєво відсмикує долоню від його лацкана й різко насуває важкі латунні окуляри майже до брів. Тепла вразливість зникає з її обличчя, немов хтось вимкнув рубильник.",
            "Marta snatches her palm off his lapel at once and tugs her brass welding goggles sharply down toward her brows. Every trace of open warmth vanishes from her face as though a master switch snapped shut."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Звісно, пане докторе — «Фрау Бліц» завтра видасть вам рівно п’ятдесят кіловольт за графіком і ні грама зайвої лірики! На добраніч, я дійду сама.",
            "Naturally, Herr Doktor—'Frau Blitz' will deliver fifty kilovolts strictly on schedule tomorrow without one gram of inconvenient sentiment! Good night; I know the way back."
          )
        }
      ],
      next: "week_end_step"
    },

    date_marta_photo_atelier: {
      chapter: () => L("Портрет без захисних лінз", "Portrait Without Brass Lenses"),
      bg: "photo_atelier",
      music: "comedy",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          text: L(
            "У старовинному фотоательє пахне колодієм, фіксажною сіллю та оксамитовими портьєрами, припорошеними сріблястим магнієвим попелом. Старенький майстер у жилетці ледь встигає насипати порошок на лоток спалаху, як Марта вже опиняється поруч.",
            "The provincial photo atelier smells of collodion, fixer salts, and velvet drapes dusted with fine magnesium ash. Before the elderly master in his waistcoat finishes priming the flash pan, Marta marches straight up to inspect it."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Зачекайте, дідусю — у вашій суміші катастрофічно бракує актинічного фіолетового спектра! Додайте три грами стронцієвої стружки, або дайте мені розрядити тут п’ятдесят тисяч вольт дуги замість цієї блідої хлоратної каші!",
            "Hold everything, Maestro—your flash blend suffers from a catastrophic shortage of actinic violet emission! Add three grams of strontium filings, or let me strike a fifty-thousand-volt arc before our silver plate turns out like cold porridge!"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Благаю вас, пані Марто, пожалійте бідного фотографа та муніципальні запобіжники. Якщо ми випаруємо його павільйон кульовою блискавкою, недільної світлини в нас точно не залишиться.",
            "Have mercy on the good photographer and the municipal fuses, Fräulein Marta. Should we vaporize his studio with ball lightning, very little of our Sunday portrait will survive."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Пф, я лише дбаю про контрастність галогенідів срібла! Принаймні дозвольте мені перевірити інтенсивність спалаху крізь мої калібровані зварювальні фільтри.",
            "Hmph, I am merely defending proper silver-halide contrast! At least let me verify the flash peak through my calibrated welding filters first."
          )
        },
        {
          text: L(
            "Вона всаджується на різьблену дубову канапку перед мальованим тлом саду, вже тягнучись поправити ремінець окулярів на чолі. Петро спокійно сідає поруч і м’яко зупиняє її пальці своїми.",
            "She perches upon the carved oak settee before a painted garden backdrop, reaching up to tighten the strap across her forehead. Petro sits calmly beside her and catches her fingers with unhurried gentleness."
          )
        },
        {
          music: "tender",
          speaker: "bolbochan",
          text: L(
            "Дозвольте на хвилинку зняти вашу броню, Марто. Було б злочином перед оптикою ховати такі очі за темним латунним склом.",
            "Allow me to unfasten your armor for a moment, Marta. It would be an unforgivable crime against optics to hide eyes like yours behind smoked brass glass."
          )
        },
        {
          text: L(
            "Теплими долонями Петро обережно знімає важкі латунні окуляри з її білявого чола й кладе їх собі на коліно. Перед великим скляним об’єктивом Марта раптом завмирає беззахисна, а її щоки заливає ніжний рум’янець.",
            "With steady hands, Petro lifts the heavy brass goggles cleanly off her snowy brow and rests them on his knee. Bare-eyed before the wide glass lens, Marta freezes in sudden vulnerability as a delicate blush warms her cheeks."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Ой... без них мені завжди здається, ніби я вийшла на сцену зовсім без пальта. Ви навіть не уявляєте, як дивно дивитися в камеру без жодного приладу в руках.",
            "Oh... without them on my brow I always feel as though I've stepped onto a stage without a coat. You have no idea how strange it feels facing a camera empty-handed."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Хіба в Празі у вас не було звичайних портретів на згадку? Ви ж виросли в місті найкращих фотомайстерень Центральної Європи.",
            "Did you never sit for an ordinary keepsake portrait back in Prague? You grew up in a city famed for the finest ateliers in Central Europe."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Жодного разу — газетярі й університетські декани ставили «маленьку фройляйн Ліндеманн» лише біля триметрових трансформаторів, мов циркове диво-дитину! Їм був потрібен дивовижний обчислювальний автомат з котушками, а не просто Марта поруч із тим, кому вона дорога.",
            "Never once—reporters and university deans only ever posed 'little Fräulein Lindemann' beside three-meter transformers like a circus prodigy! They wanted a freakish calculating machine framed in copper coils, never just Marta sitting beside someone who cherished her."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Сьогодні в кадрі немає жодної котушки Тесли, Марто — лише ви і я. Старий майстер уже під чорним сукном, тож просто спирайтеся на моє плече.",
            "Today there isn't a single Tesla coil in the frame, Marta—only you and me. The old master is beneath his black focusing cloth now, so simply lean against my shoulder."
          )
        }
      ],
      choicePrompt: () => L(
        "Фотограф підіймає латунний лоток із магнієм, а розгублена без своїх окулярів Марта сором’язливо зазирає Петрові в очі.",
        "The photographer raises his brass magnesium tray while bare-eyed Marta glances shyly up toward Petro."
      ),
      choices: () => [
        {
          label: L(
            "Ніжно заправити біле пасмо їй за вухо й прошепотіти, що для нього найцінніше на цій пластині — її щира усмішка.",
            "Tuck a snowy strand behind her ear and whisper that her unguarded smile is the only treasure this silver plate needs."
          ),
          text: L(
            "Ніжно заправити біле пасмо їй за вухо й прошепотіти, що для нього найцінніше на цій пластині — її щира усмішка.",
            "Tuck a snowy strand behind her ear and whisper that her unguarded smile is the only treasure this silver plate needs."
          ),
          affection: { marta: 13 },
          noRivalry: true,
          next: "date_marta_photo_atelier_a"
        },
        {
          label: L(
            "Лагідно пожартувати, що сяйво її фіалкових очей засвітить пластину яскравіше за будь-яку стронцієву дугу.",
            "Murmur with deadpan tenderness that her violet eyes will illuminate the plate brighter than any strontium arc."
          ),
          text: L(
            "Лагідно пожартувати, що сяйво її фіалкових очей засвітить пластину яскравіше за будь-яку стронцієву дугу.",
            "Murmur with deadpan tenderness that her violet eyes will illuminate the plate brighter than any strontium arc."
          ),
          affection: { marta: 10 },
          noRivalry: true,
          next: "date_marta_photo_atelier_b"
        },
        {
          label: L(
            "Повернути їй окуляри й сказати, що образ грозової «Фрау Бліц» виглядатиме в альбомі значно ефектніше.",
            "Hand her brass goggles back and say the iconic 'Frau Blitz' persona makes a far more striking historical photograph."
          ),
          text: L(
            "Повернути їй окуляри й сказати, що образ грозової «Фрау Бліц» виглядатиме в альбомі значно ефектніше.",
            "Hand her brass goggles back and say the iconic 'Frau Blitz' persona makes a far more striking historical photograph."
          ),
          affection: { marta: -10 },
          resentment: { marta: 1 },
          noRivalry: true,
          next: "date_marta_photo_atelier_c"
        }
      ]
    },

    date_marta_photo_atelier_a: {
      chapter: () => L("Срібло і фіалки", "Silver and Violets"),
      bg: "photo_atelier",
      music: "tender",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "Хай празькі професори фотографують свої трансформатори скільки завгодно. А я хочу носити біля серця картку тієї Марти, яка сором’язливо усміхається мені в недільному павільйоні.",
            "Let Prague's professors photograph their transformers all they please. The portrait I wish to carry over my heart belongs solely to Marta smiling beside me on a quiet Sunday."
          )
        },
        {
          text: L(
            "Петро легенько поправляє пасмо її сніжно-білого каре й накриває її тремтливі пальці своєю теплою долонею на бильці канапки. Магнієвий спалах осяває павільйон м’яким білим снігом саме в ту мить, коли Марта щасливо притуляється щокою до його плеча.",
            "Petro brushes a snowy lock behind her ear and folds his warm hand securely over her fingers on the armrest. The magnesium flash bathes the studio in soft white radiance right as Marta leans her cheek tenderly against his shoulder."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Замовте дві картки, Петре... одну для вашої нагрудної кишені, а другу я сховаю у своєму празькому щоденнику між засушеними пелюстками липи.",
            "Order two prints, Petro... one for your breast pocket, and a second for me to tuck inside my Prague notebook beside pressed linden blossoms."
          )
        }
      ],
      next: "week_end_step"
    },

    date_marta_photo_atelier_b: {
      chapter: () => L("Фіолетова експозиція", "Violet Exposure"),
      bg: "photo_atelier",
      music: "tender",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "Щодо актинічного спектра ви даремно хвилювалися, пані Марто. П’ятдесят кіловольт чистого сяйва ваших фіалкових очей експонують срібну емульсію без жодного грама стронцію.",
            "Your concern over actinic emission was wholly unnecessary, Fräulein Marta. Fifty kilovolts of pure violet radiance from your eyes will expose the silver emulsion without a single grain of strontium."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Ох, пане докторе, з такою безсоромною оптичною лестощами ви змусите мене світитися в темній кімнаті проявника! Дивіться прямо в об’єктив — зараз буде спалах!",
            "Oh, Herr Doktor, shameless optical flattery like that will make me glow inside the darkroom tank! Eyes steady on the lens now—here comes the flash!"
          )
        },
        {
          text: L(
            "Хмарка сріблястого диму здіймається під стелю, фіксуючи на скляній пластині стриманий усміх Петра під хвацькими вусами та щирий, сяючий сміх Марти поруч із ним.",
            "A silver plume curls toward the ceiling, capturing Petro's understated smile beneath his handlebar mustache alongside Marta's bright, unguarded laughter."
          )
        }
      ],
      next: "week_end_step"
    },

    date_marta_photo_atelier_c: {
      chapter: () => L("Темне скло", "Smoked Glass"),
      bg: "photo_atelier",
      music: "comedy",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "Візьміть усе-таки окуляри, Марто. Без фірмового атрибуту «Фрау Бліц» портрет втратить свій історичний науковий колорит.",
            "Put your goggles back on after all, Marta. Without the signature 'Frau Blitz' emblem, the portrait loses half its scientific character."
          )
        },
        {
          text: L(
            "Вії Марти здригаються; вона мовчки забирає латунну оправу з його рук, натягує темні лінзи просто на очі й виструнчується на краю канапки, немов перед комісією.",
            "Marta's lashes flinch; silently taking the brass frame from his fingers, she snaps the dark lenses straight over her eyes and sits rigid at the edge of the bench."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Звісно — кому потрібна звичайна дівчина, коли можна сфотографувати кумедний лабораторний експонат! Знімайте швидше, майстре, мені час до креслень.",
            "Of course—who wants an ordinary young woman when you can archive a curious laboratory specimen instead! Trip the shutter quickly, Maestro; I have schematics waiting."
          )
        }
      ],
      next: "week_end_step"
    },

    date_marta_chess_park: {
      chapter: () => L("Королівський гамбіт у засніженій альтанці", "King's Gambit in the Snowy Gazebo"),
      bg: "chess_park",
      music: "lab",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          text: L(
            "Під різьбленим дахом паркової альтанки тихо кружляють пухнасті сніжинки, сідаючи на лаковані дерев’яні фігури шахівниці. Марта рішуче дмухає на змерзлі пальці у тонких плетених рукавичках і поправляє латунні окуляри на чолі.",
            "Fluffy snowflakes drift beneath the carved eaves of the park gazebo, dusting the lacquered wooden chessmen on the frost-rimmed table. Marta blows briskly on her fingers inside thin knitted gloves and taps the brass goggles on her forehead."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Глухий захист створений для порцелянових ізоляторів, пане докторе! П’ятдесят тисяч вольт прямо по королівській вертикалі — зустрічайте справжній романтичний Королівський гамбіт дев’ятнадцятого століття!",
            "Passive defense is built for porcelain insulators, Herr Doktor! Fifty thousand volts straight down the king's file—behold a proper nineteenth-century Romantic King's Gambit!"
          )
        },
        {
          music: "comedy",
          text: L(
            "Не вагаючись ані секунди, вона зухвало жертвує спершу пішака, а слідом і білопольного слона заради стрімкого прориву до чорного короля. Петро лише незворушно підіймає одну брову над закрученими вусами й відповідає тихим позиційним ходом коня.",
            "Without a second's hesitation, she hurls first a pawn and then her light-squared bishop into an outrageous sacrifice at the black king. Petro merely arches one eyebrow above his handlebar mustache and replies with a calm positional knight maneuver."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Відчайдушна кавалерійська атака серед хуртовини, пані Марто. Проте київська школа полюбляє спершу надійно заземлити центр, перш ніж ловити блискавки голіруч.",
            "A breathtaking cavalry charge through a snowstorm, Fräulein Marta. Yet the Kyiv school prefers grounding the center securely before catching thunderbolts bare-handed."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Ага! Ви думаєте перечекати бурю за пішаковим ланцюгом, але мій ферзь уже під напругою на аш-п’ять! Зараз іскри посиплються з самої соснової дошки!",
            "Aha! You think you can weather the storm behind a pawn chain, yet my queen is already arcing across h5! Sparks are about to fly right off this pinewood board!"
          )
        },
        {
          music: "tender",
          text: L(
            "Петро спокійно віддає туру за темп, холоднокровно переплітаючи оборону з витонченою контргрою, і Марта раптом завмирає над дошкою із зачудованою усмішкою. Підперши щоку долонею, вона лагідно дивиться на засніжені фігури.",
            "Petro calmly returns a rook for tempo, weaving patient counterplay around her attack until Marta pauses over the board in delighted wonder. Resting her chin in her palm, she gazes softly across the snow-dusted pieces."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Точнісінько так мої шалені жертви зустрічав тато щонеділі у празькій кав’ярні «Лувр» на Народному проспекті. На мармурових столиках парував густий гарячий шоколад із вершками, а за вікнами так само падав грудневий сніг.",
            "My father used to meet my reckless sacrifices just like that every Sunday at Prague's Café Louvre on Národní třída. Thick hot chocolate with whipped cream steamed on the marble tables while December snow fell past the tall windows."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Ваш батько теж був інженером-електриком? Мабуть, саме від нього ви успадкували любов до ризикованих комбінацій без огляду на підручники.",
            "Your father was an electrical engineer as well, was he not? No doubt you inherited your fondness for fearless combinations straight from his board."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Він сміявся, коли дванадцятирічна Марта віддавала половину фігур лише заради красивої іскри на дошці. Відколи я поїхала з Праги, всі або піддавалися мені, мов примхливій дитині, або читали нудні нотації — крім вас.",
            "He always laughed whenever twelve-year-old Marta sacrificed half her army purely to watch a beautiful combination spark. Since leaving Prague, everyone either let me win like a fragile child or lectured my unorthodoxy—everyone except you."
          )
        },
        {
          text: L(
            "Двома точними тихими шахами Петро виводить бурхливу партію у бездоганну вічну нічию, де жоден король не може відступити й на клітинку. Марта дзвінко розсміялася від захвату, але враз злегка затремтіла — її тонкі рукавички геть промокли від снігу.",
            "With two precise quiet checks, Petro steers the wild melee into an immaculate perpetual-check draw where neither monarch yields an inch. Marta laughs aloud in sheer delight, then shivers slightly—her thin knitted gloves damp with melted snow."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Бойова нічия між Прагою та Києвом, пані Марто. А от ваші пальці вже зовсім крижані — навіть п’ятдесят кіловольт не гріють мокру вовну на морозі.",
            "A fighting draw between Prague and Kyiv, Fräulein Marta. Your fingers, however, are freezing—even fifty kilovolts cannot warm damp wool against winter frost."
          )
        }
      ],
      choicePrompt: () => L(
        "Сніг тихо замітає шахівницю в альтанці, а Марта ховає змерзлі пальці в долонях, не зводячи з Петра сяючих фіалкових очей.",
        "Snow drifts softly across the chessboard as Marta curls her chilled fingers together, violet eyes bright on Petro."
      ),
      choices: () => [
        {
          label: L(
            "Зняти свої теплі хутряні рукавиці, зігріти її долоні у своїх і пообіцяти зварити їй гарячий шоколад як у «Луврі».",
            "Slip one warm fur-lined mitten over both their joined hands and promise hot chocolate worthy of Prague's Café Louvre."
          ),
          text: L(
            "Зняти свої теплі хутряні рукавиці, зігріти її долоні у своїх і пообіцяти зварити їй гарячий шоколад як у «Луврі».",
            "Slip one warm fur-lined mitten over both their joined hands and promise hot chocolate worthy of Prague's Café Louvre."
          ),
          affection: { marta: 13 },
          noRivalry: true,
          next: "date_marta_chess_park_a"
        },
        {
          label: L(
            "Вдягти їй одну рукавицю, собі другу й урочисто оголосити вашу нічию ідеальним празько-київським резонансом.",
            "Share his pair of warm mittens between them and toast their perpetual check as an ideal Prague-Kyiv resonant circuit."
          ),
          text: L(
            "Вдягти їй одну рукавицю, собі другу й урочисто оголосити вашу нічию ідеальним празько-київським резонансом.",
            "Share his pair of warm mittens between them and toast their perpetual check as an ideal Prague-Kyiv resonant circuit."
          ),
          affection: { marta: 10 },
          noRivalry: true,
          next: "date_marta_chess_park_b"
        },
        {
          label: L(
            "Холодно пояснити, що її жертва слона на четвертому ході була теоретично некоректною й годиться лише для кав’ярень.",
            "Point out dryly that her fourth-move bishop sacrifice was objectively unsound and fit only for amateur café blitz."
          ),
          text: L(
            "Холодно пояснити, що її жертва слона на четвертому ході була теоретично некоректною й годиться лише для кав’ярень.",
            "Point out dryly that her fourth-move bishop sacrifice was objectively unsound and fit only for amateur café blitz."
          ),
          affection: { marta: -10 },
          resentment: { marta: 1 },
          noRivalry: true,
          next: "date_marta_chess_park_c"
        }
      ]
    },

    date_marta_chess_park_a: {
      chapter: () => L("Спільна рукавиця й шоколад", "Shared Mitten and Hot Chocolate"),
      bg: "chess_park",
      music: "tender",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          text: L(
            "Петро стягує з її змерзлих пальців мокрі рукавички, вдягає Марті на ліву руку свою пухнасту рукавицю, а її праву долоню ховає разом зі своєю у другій рукавиці в кишені пальта. Марта тихо зітхає від несподіваного затишку й тулиться ближче до його боку.",
            "Petro slips off her damp gloves, slides one plush fur-lined mitten onto her left hand, and tucks her right hand alongside his own inside the second mitten deep in his coat pocket. Marta exhales a soft sigh of pure warmth, leaning close against his side."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "У моїй кімнаті ще лишилася плитка справжнього гіркого какао й трохи вершків, Марто. За мармуровий столик не ручаюся, але гарячий шоколад та бліц-реванш біля грубки гарантую.",
            "I still keep a bar of proper dark cocoa and fresh cream by my stove, Marta. I cannot promise marble tables, yet steaming hot chocolate and a fireside blitz rematch are yours."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Ви нестерпно уважний чоловік, Петре Болбочан... У такій спільній рукавиці мені тепліше, ніж у найрозкішнішій залі на Народному проспекті.",
            "You are an unbearably attentive gentleman, Petro Bolbochan... Sharing one warm mitten beside you feels cozier than the grandest hall on Národní třída."
          )
        },
        {
          text: L(
            "Прихопивши дерев’яну коробку з шахами під пахву, вони крокують засніженою алеєю нога в ногу, не розплітаючи пальців у спільній теплій рукавиці.",
            "Tucking the wooden chess box beneath his free arm, Petro walks her down the snowy park lane in unhurried step, fingers still intertwined inside the shared mitten."
          )
        }
      ],
      next: "week_end_step"
    },

    date_marta_chess_park_b: {
      chapter: () => L("Резонанс Праги й Києва", "Prague-Kyiv Resonance"),
      bg: "chess_park",
      music: "comedy",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "Візьміть одну мою рукавицю, пані Марто, а другу залишимо мені для симетрії контуру. Коли п’ятдесят кіловольт празького гамбіту врівноважуються київською індуктивністю — це вже закон збереження тепла.",
            "Take one of my fur mittens, Fräulein Marta, and leave its twin to me for circuit symmetry. When fifty kilovolts of Prague gambit meet Kyiv positional inductance, thermal conservation demands equal sharing."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Ха, та у вашій велетенській рукавиці помістилися обидві мої долоні одразу, мов у муфті! Наступної неділі я знайду спосіб пробити ваш київський захист на двадцятому ході — готуйтеся!",
            "Ha, both my hands fit inside one of your giant mittens at once like a fur muff! Next Sunday I will crack that Kyiv defense of yours by move twenty—consider yourself warned!"
          )
        },
        {
          text: L(
            "Весело сперечаючись про варіанти Королівського гамбіту, вони крокують крізь снігопад до вогнів містечка, залишаючи за спиною тиху паркову альтанку.",
            "Trading spirited analyses of King's Gambit lines, they stroll back toward the warm compound lights through the gently falling snow."
          )
        }
      ],
      next: "week_end_step"
    },

    date_marta_chess_park_c: {
      chapter: () => L("Холодний ендшпіль", "Cold Endgame"),
      bg: "chess_park",
      music: "lab",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "Відверто кажучи, Марто, ваша жертва слона на четвертому ході не витримує серйозної критики. Раджу розбирати ендшпілі Капабланки замість салонних фокусів із кав’ярень.",
            "Speaking strictly, Marta, your fourth-move bishop sacrifice fails serious theoretical scrutiny. You would do far better studying Capablanca's endgames than relying on café parlor tricks."
          )
        },
        {
          text: L(
            "Усмішка вмить гасне на губах Марти; вона мовчки згрібає фігури у дерев’яну скриньку змерзлими червоними пальцями й застібає комір пальта до самого підборіддя.",
            "The glow vanishes instantly from Marta's lips; without a word, she sweeps the wooden pieces into the box with stiff, reddened fingers and buttons her collar tight."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Перепрошую, що потурбувала ваш академічний смак батьковими «салонними фокусами», пане докторе. Не проводжайте мене — від лекцій на морозі тепліше не стає.",
            "Forgive me for offending your academic rigor with my father's 'parlor tricks,' Herr Doktor. Do not trouble yourself walking me back—lectures in the frost scarcely keep one warm."
          )
        }
      ],
      next: "week_end_step"
    },

    date_marta_shooting_gallery: {
      chapter: () => L("Балістика на манжеті й лимонад", "Cuff Ballistics and Lemon Fizz"),
      bg: "shooting_gallery",
      music: "comedy",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          text: L(
            "У яскраво освітленому тирі Будинку культури бадьоро клацають пружинні гвинтівки, а вздовж фанерних хвиль пливуть бляшані качечки, вітрячки й п’ятикутні зірки. Марта прискіпливо примружується вздовж сталевого ствола й обурено гупає прикладом об прилавок.",
            "Inside the brightly painted Dom Kultury shooting gallery, spring-piston air rifles snap briskly while tin ducks, windmills, and painted stars glide past plywood waves. Marta squints down a steel barrel and thumps the buttplate indignantly onto the counter."
          )
        },
        {
          speaker: "marta",
          text: L(
            "П’ятдесят тисяч вольт ганьби тому, хто пристрілював цей приціл — мушка погнута ліворуч щонайменше на два з половиною міліметри! Це ж не балістичний інструмент, а крива кочерга!",
            "Fifty thousand volts of disgrace upon whoever calibrated these iron sights—this front post leans at least two and a half millimeters left! Calling this crooked poker a precision instrument insults physics itself!"
          )
        },
        {
          text: L(
            "Спустивши латунні окуляри на очі для збільшення, вона вихоплює з кишені хімічний олівець і завзято строчить диференціальні поправки траєкторії просто на власному накрохмаленому манжеті. Сонний черговий тиру лише розгублено кліпає на колонки синусів і кутових мінут.",
            "Snapping her brass goggles down for magnification, she whips out an indelible pencil and furiously scribbles differential trajectory corrections straight onto her starched linen shirt cuff. The sleepy booth attendant blinks helplessly at columns of sines and arc-minutes."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Боюся, пральня містечка не оцінить інтегральне числення на батисті, пані Марто. До того ж до мішені всього шість метрів — силу Коріоліса тут можна великодушно пробачити.",
            "I fear the compound laundry will scarcely appreciate integral calculus on starched linen, Fräulein Marta. At six meters' range, we may safely pardon the Coriolis effect."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Точність не знає дрібниць, гер Болбочан — дивіться! Ой... чорт забирай, приклад занадто важкий, свинцева кулька знову черкнула лише по краю вітрячка!",
            "Precision admits no shortcuts, Herr Bolbochan—watch closely! Oh... blast it all, this heavy stock wobbled right at trigger pull and clipped only the windmill's rim!"
          )
        },
        {
          music: "tender",
          text: L(
            "Важка дерев’яна гвинтівка помітно тремтить у її маленьких долонях щоразу, коли треба тиснути на тугий спуск. Петро мовчки стає пів обертом попереду прилавка, злегка присідає до її зросту й спокійно підставляє своє широке плече у сукняному пальті як надійний упор.",
            "The long wooden rifle tremors visibly in her petite hands each time she squeezes the stiff trigger. Without fanfare, Petro steps half-turned beside the counter, dips slightly to her height, and offers his steady wool-clad shoulder as a solid rest."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Ваші розрахунки на манжеті бездоганні, Марто — бракує лише масивної опори для гасіння коливань. Кладіть цівку на моє плече й дихайте рівно.",
            "Your cuff equations are impeccable, Marta—the system merely lacked a damped mounting bracket. Rest the fore-end across my shoulder and breathe steadily."
          )
        },
        {
          text: L(
            "Марта піднімає окуляри назад на чоло, кладе ствол на його тепле плече, і пасмо її білявого каре ніжно торкається щоки Петра біля самих вусів. Відчуваючи рівний, спокійний ритм його дихання, вона раптом перестає метушитися, а її пальці набувають бездоганної твердості.",
            "Pushing her goggles back onto her brow, Marta settles the wooden stock across his broad shoulder, her snowy bob brushing softly against Petro's cheek beside his mustache. Grounded by the calm cadence of his breath, her restless pulse stills into steady focus."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Дзень! Друга зірка — дзень! Качечка, вітрячок і центральний дзвіночок — п’ять із п’яти, пане докторе, жодного промаху!",
            "Ping! Second star—ping! Duck, windmill, and the center brass bell—five for five, Herr Doktor, every single tin target knocked flat!"
          )
        },
        {
          text: L(
            "За хвилину біля кіоску поруч із тиром вони цокаються гранчастими склянками крижаної лимонної газованої води з подвійним сиропом, а на прилавку перед Мартою виблискує виграна бляшана зірочка. Бульбашки лоскочуть їй ніс, проте погляд фіалкових очей стає несподівано тихим і теплим.",
            "Minutes later beside the soda kiosk, they clink faceted glasses of icy double-syrup lemon gazirovka while Marta's prize tin star gleams between them. Fizzy bubbles dance above the rim as her violet eyes soften into quiet gratitude."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Знаєте, Петре... я так звикла тягнути кожну важку котушку й кожен страх на власних плечах, аби довести, що не слабша за інших. Я вже й забула, яке це щастя — просто спертися на чиєсь надійне плече.",
            "You know, Petro... I grew so used to bracing every heavy coil and every fear on my own small shoulders just to prove I could hold my ground. I had nearly forgotten what a relief it feels like to lean on someone steady."
          )
        }
      ],
      choicePrompt: () => L(
        "Золотисті бульбашки лимонаду підіймаються у склянках, а Марта задумливо крутить у пальцях виграну бляшану зірочку.",
        "Golden lemon bubbles rise in their faceted glasses while Marta turns her prize tin star gently between her fingers."
      ),
      choices: () => [
        {
          label: L(
            "Обережно приколоти призову зірочку їй на лацкан і тихо сказати, що його плече завжди поруч для неї.",
            "Pin the prize tin star gently onto her coat lapel and tell her quietly that his shoulder is always hers to lean upon."
          ),
          text: L(
            "Обережно приколоти призову зірочку їй на лацкан і тихо сказати, що його плече завжди поруч для неї.",
            "Pin the prize tin star gently onto her coat lapel and tell her quietly that his shoulder is always hers to lean upon."
          ),
          affection: { marta: 13 },
          noRivalry: true,
          next: "date_marta_shooting_gallery_a"
        },
        {
          label: L(
            "Підняти склянку з подвійним сиропом за непереможний балістичний тандем «Ліндеманн — Болбочан».",
            "Raise his double-syrup lemon glass in a deadpan toast to the unbeatable Lindemann-Bolbochan ballistic mount."
          ),
          text: L(
            "Підняти склянку з подвійним сиропом за непереможний балістичний тандем «Ліндеманн — Болбочан».",
            "Raise his double-syrup lemon glass in a deadpan toast to the unbeatable Lindemann-Bolbochan ballistic mount."
          ),
          affection: { marta: 10 },
          noRivalry: true,
          next: "date_marta_shooting_gallery_b"
        },
        {
          label: L(
            "Обтрусити рукав пальта й буркнути, що стрільба з чужого плеча за правилами взагалі не зараховується.",
            "Brush chalk off his coat shoulder and grumble that firing off a partner's rest disqualifies her score anyway."
          ),
          text: L(
            "Обтрусити рукав пальта й буркнути, що стрільба з чужого плеча за правилами взагалі не зараховується.",
            "Brush chalk off his coat shoulder and grumble that firing off a partner's rest disqualifies her score anyway."
          ),
          affection: { marta: -10 },
          resentment: { marta: 1 },
          noRivalry: true,
          next: "date_marta_shooting_gallery_c"
        }
      ]
    },

    date_marta_shooting_gallery_a: {
      chapter: () => L("Зірка на лацкані", "A Star on Her Lapel"),
      bg: "shooting_gallery",
      music: "tender",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          text: L(
            "Петро бере маленьку сріблясту зірочку з її долоні й дбайливо приколює до комірця її пальта. Його пальці на мить затримуються біля її щоки, зігріваючи шкіру після прохолодного лимонаду.",
            "Petro lifts the gleaming tin star from her palm and pins it carefully onto her coat collar. His fingers linger warmly for a heartbeat near her cheek."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Заслужена нагорода найкращому снайперові тиру, Марто. І запам’ятайте: моє плече у вашому розпорядженні без жодних розрахунків на манжетах — хоч у тирі, хоч у житті.",
            "Well-earned honors for the finest sharpshooter in the gallery, Marta. Remember that my shoulder remains at your disposal without any cuff equations required—in here or out in life."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Обережніше з обіцянками, пане докторе, бо я скористаюся нею просто зараз! Пригощаю ще однією склянкою з подвійним сиропом, а дорогою назад триматимуся за це плече міцно-міцно.",
            "Careful making promises like that, Herr Doktor, because I intend to hold you to them starting right now! One more glass of double-syrup fizz on me, and then I'm clinging to that shoulder all the way home."
          )
        }
      ],
      next: "week_end_step"
    },

    date_marta_shooting_gallery_b: {
      chapter: () => L("Подвійний сироп за точність", "Double Syrup for Precision"),
      bg: "shooting_gallery",
      music: "comedy",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "Пропоную тост за об’єднану балістичну систему «Ліндеманн — Болбочан», пані Марто. Ваша празька математика плюс київська статика — і бляшаний флот Будинку культури капітулював без шансів.",
            "Allow me to propose a lemon-syrup toast to the unified Lindemann-Bolbochan ballistic mount, Fräulein Marta. Prague cuff mathematics paired with Kyiv structural damping left the tin fleet zero chance."
          )
        },
        {
          speaker: "marta",
          text: L(
            "За наш патент, гер Болбочан — до дна! Бідолашний черговий тиру ховатиме вітрячки під прилавок щоразу, коли бачитиме ваші вуса й мої окуляри на порозі!",
            "To our joint patent, Herr Bolbochan—bottoms up! That poor gallery attendant will hide his windmills under the counter every Sunday he spots your mustache and my goggles at the door!"
          )
        },
        {
          text: L(
            "Дзвінко цокнувшись склянками, вони допивають солодку шипучу газованку, і щасливий сміх Марти лунає на весь вечірній вестибюль.",
            "Clinking their faceted glasses brightly, they finish the sweet sparkling soda as Marta's joyful laughter rings clear across the evening foyer."
          )
        }
      ],
      next: "week_end_step"
    },

    date_marta_shooting_gallery_c: {
      chapter: () => L("Анульований рекорд", "Disqualified Score"),
      bg: "shooting_gallery",
      music: "comedy",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "Не надто пишайтеся цим призом, Марто — за спортивними правилами стрільба зі стороннього упору не зараховується. Та й крейду з мого пальта тепер доведеться чистити щіткою.",
            "Do not take excessive pride in that prize, Marta—strictly speaking, firing off an external rest disqualifies a marksmanship score. Besides, rifle chalk has thoroughly smudged my coat wool."
          )
        },
        {
          text: L(
            "Марта різко відсовує недопиту склянку з лимонадом і кладе бляшану зірочку назад на мокрий прилавок кіоску. У її фіалкових очах спалахує крижана образа.",
            "Marta pushes her half-finished glass of lemon soda aside and sets the prize tin star flat back onto the damp counter. Hurt flashes sharp and bright across her violet eyes."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Вибачте за ваше безцінне пальто, пане докторе — більше я вас своєю вагою не обтяжу. Наступного разу візьму штатив із лабораторії, у заліза хоч докорів немає!",
            "Pardon the dreadful inconvenience to your coat, Herr Doktor—I shan't burden your shoulder again. Next time I'll bring an iron tripod from the lab; cast iron never begrudges giving support!"
          )
        }
      ],
      next: "week_end_step"
    },

    date_marta_kalyna_sunset: {
      chapter: () => L("Калиновий захід і світлячки", "Kalyna Sunset and Fireflies"),
      bg: "kalyna_lake_sunset",
      music: "lullaby",
      note: "ukrainian_kalyna",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "marta" } },
          text: L(
            "Весняне сонце повільно схиляється до дзеркально-золотого плеса озера, фарбуючи тиху воду в колір розтопленого бурштину. Над самим берегом схилилися розлогі кущі калини, вкриті густими суцвіттями сніжно-білого цвіту.",
            "The spring sun sinks low toward the mirror-golden surface of the lake, steeping the still water in molten amber light. Arching kalyna boughs lean over the mossy bank, heavy with lacy clusters of snowy-white blossoms."
          )
        },
        {
          text: L(
            "На траві під калиновим шатром Петро розстелив вишитий червоно-чорний рушник і налив із термоса дві склянки запашного липового чаю в підсклянниках. Марта зачаровано торкається пальцями пухнастої білої парасольки цвіту над своєю головою.",
            "Beneath the blossoming canopy, Petro has spread a red-and-black embroidered rushnyk and poured two steaming glasses of fragrant linden tea in filigree holders. Marta reaches up enchanted to brush a lacy white blossom cluster overhead."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Погляньте на цю радіальну симетрію пелюсток, пане докторе — мов застиглий коронний розряд у п’ятдесят тисяч вольт! До того ж ця ваша калина безсоромно скопіювала відтінок моєї зачіски!",
            "Look at the radial symmetry of these outer petals, Herr Doktor—just like a frozen fifty-thousand-volt corona discharge! Better still, this kalyna bush of yours has shamelessly copied the exact shade of my bob!"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Мушу визнати, пані Марто, сусідство вийшло напрочуд гармонійне. В Україні калина біля води споконвіку означає дім, дівочу ніжність і коріння, яке переживає будь-яку бурю.",
            "I must confess, Fräulein Marta, the resemblance achieves remarkable harmony. Across Ukraine, kalyna leaning over quiet water has always stood for home, tenderness, and roots that outlast every storm."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Я читала у ваших книжках про червоні кетяги калини восени, але ніколи не уявляла, як ніжно вона цвіте навесні. Тут так тихо, що чути навіть, як пелюстка торкається води.",
            "I read in your poetry volumes about scarlet kalyna berries in autumn, yet I never imagined how gently it blooms in spring. Everything here is so hushed you can almost hear a single petal touch the lake."
          )
        },
        {
          text: L(
            "Вона опускається на край берега поруч із вишитим рушником і кілька секунд задумливо дивиться на власне відображення в золотій гладіні. Потім Марта повільно піднімає обидві руки до чола й розстібає потертий шкіряний ремінець.",
            "Settling onto the bank beside the embroidered cloth, she gazes quietly at her own reflection shimmering across the golden water. Slowly, Marta lifts both hands to her brow and unfastens the worn leather strap altogether."
          )
        },
        {
          music: "tender",
          cg: "cg_kalyna_sunset_date",
          text: L(
            "Важкі латунні окуляри лягають на вишитий рушник просто поруч із двомаруючими склянками чаю, ніби складена зброя після довгої варти. У густих сутінках під білим цвітом раптом прокидаються перші весняні світлячки, виплітаючи в повітрі м’які золоті нитки.",
            "She sets her heavy brass goggles gently onto the embroidered rushnyk beside the two steaming tea glasses like armor laid aside after a long watch. In the warm dusk beneath the white blossoms, early spring fireflies awaken and weave soft golden threads above the reeds."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Дивіться, Петре... живі іскорки просто серед калинового снігу — без жодного гудіння трансформатора й без запаху паленого озону. Лише чисте, тихе світло, яке нікого не обпікає.",
            "Look, Petro... tiny living sparks drifting right through the kalyna snow—not a single transformer hum or trace of scorched ozone. Only pure, gentle light that never burns a soul."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Мабуть, природа теж часом стомлюється від громовиць і переходить на тихе вечірнє світіння. Вам дуже личить цей спокій, Марто.",
            "Even nature tires of thunderbolts now and then, choosing a quiet evening glow instead. This stillness suits you wonderfully, Marta."
          )
        },
        {
          text: L(
            "Один маленький світлячок сідає на край її відкритої долоні, підсвічуючи теплу усмішку й глибокі фіалкові очі, в яких відбивається вечірня зоря. Марта легенько подається ближче до Петра, ледь торкаючись плечем його рукава.",
            "A lone firefly alights upon the edge of her open palm, illuminating her soft smile and violet eyes brimming with amber twilight. Marta leans lightly toward Petro until her shoulder brushes the wool of his sleeve."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Усе життя я боялася, що коли вимкну свої громи й перестану дивувати світ формулами — поруч не залишиться жодної душі. Мені здавалося, що без блискавок я зовсім непомітна й нікому не потрібна.",
            "My whole life I feared that if I ever switched off the thunder and stopped dazzling everyone with equations, nobody would stay. I believed that without lightning arcs around me, I was utterly invisible and unlovable."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Але тут, під вашим білим калиновим цвітом, моє неспокійне серце на п’ятдесят кіловольт нарешті знайшло тихий берег... Дякую вам за цю тишу, Петре.",
            "Yet right here beneath your snowy kalyna blossoms, my restless fifty-kilovolt heart finally knows quiet peace... Thank you for giving me this stillness, Petro."
          )
        }
      ],
      choicePrompt: () => L(
        "Світлячки тихо кружляють між білими суцвіттями калини, а тепла долоня Марти лежить на рушнику за кілька сантиметрів від руки Петра.",
        "Fireflies drift peacefully through the white kalyna blossoms while Marta's bare hand rests inches from Petro's on the embroidered rushnyk."
      ),
      choices: () => [
        {
          label: L(
            "Ніжно сплести свої пальці з її долонею на рушнику й прошепотіти, що любить саме її тихе серце, а не гучні блискавки.",
            "Intertwine his fingers tenderly with hers upon the rushnyk and whisper that he treasures Marta herself far above every thunderbolt."
          ),
          text: L(
            "Ніжно сплести свої пальці з її долонею на рушнику й прошепотіти, що любить саме її тихе серце, а не гучні блискавки.",
            "Intertwine his fingers tenderly with hers upon the rushnyk and whisper that he treasures Marta herself far above every thunderbolt."
          ),
          affection: { marta: 13 },
          noRivalry: true,
          next: "date_marta_kalyna_sunset_a"
        },
        {
          label: L(
            "З теплою усмішкою підняти склянку липового чаю й зауважити, що один мілівольт світлячка поруч із нею дорожчий за всі електростанції Європи.",
            "Lift his glass of linden tea warmly and murmur that one millivolt of firefly light beside her outshines every powerhouse in Europe."
          ),
          text: L(
            "З теплою усмішкою підняти склянку липового чаю й зауважити, що один мілівольт світлячка поруч із нею дорожчий за всі електростанції Європи.",
            "Lift his glass of linden tea warmly and murmur that one millivolt of firefly light beside her outshines every powerhouse in Europe."
          ),
          affection: { marta: 10 },
          noRivalry: true,
          next: "date_marta_kalyna_sunset_b"
        },
        {
          label: L(
            "Нагадати їй не кидати латунну оптику біля сирої води й почати квапливо згортати рушник через вечірню росу.",
            "Chide her against leaving brass optics near damp lake moisture and briskly start folding the rushnyk before dew settles."
          ),
          text: L(
            "Нагадати їй не кидати латунну оптику біля сирої води й почати квапливо згортати рушник через вечірню росу.",
            "Chide her against leaving brass optics near damp lake moisture and briskly start folding the rushnyk before dew settles."
          ),
          affection: { marta: -10 },
          resentment: { marta: 1 },
          noRivalry: true,
          next: "date_marta_kalyna_sunset_c"
        }
      ]
    },

    date_marta_kalyna_sunset_a: {
      chapter: () => L("Тихий берег для серця", "A Quiet Shore for Her Heart"),
      bg: "kalyna_lake_sunset",
      music: "tender",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          text: L(
            "Петро лагідно накриває її долоню своєю просто на вишитому полотні рушника й переплітає їхні пальці. Маленький світлячок злітає з її руки у вечірнє небо, залишивши в фіалкових очах Марти теплий золотий відблиск.",
            "Petro folds his warm hand over hers upon the embroidered linen and gently intertwines their fingers. The tiny firefly rises from her palm toward the twilight boughs, leaving golden starlight mirrored in Marta's violet eyes."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Мені не потрібні ніякі п’ятдесят кіловольт, люба Марто. Найбільше диво для мене — просто сидіти з вами під калиною, пити липовий чай і слухати, як спокійно б’ється ваше серце.",
            "I have no need of fifty kilovolts, dearest Marta. The greatest marvel I know is simply sitting beside you under the kalyna blossoms, sharing linden tea while your heart beats peacefully near mine."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Тоді налийте мені ще ковток вашого чаю, Петре... і дозвольте залишитися тут, поки над водою не зійде перша вечірня зірка.",
            "Then pour me one more sip of your linden tea, Petro... and let me stay right here against your shoulder until the first evening star rises over the lake."
          )
        },
        {
          text: L(
            "Білі пелюстки калини невагомо опадають на їхні плечі й забуті на рушнику латунні окуляри, доки золотий захід тихо згасає над озером.",
            "Snowy kalyna petals drift weightlessly across their shoulders and the forgotten brass goggles on the rushnyk as golden dusk deepens over the quiet water."
          )
        }
      ],
      next: "week_end_step"
    },

    date_marta_kalyna_sunset_b: {
      chapter: () => L("Біологічний мілівольт", "One Biological Millivolt"),
      bg: "kalyna_lake_sunset",
      music: "lullaby",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "Як фізик-теоретик мушу зафіксувати дивовижний факт, пані Марто. Один біологічний мілівольт вечірнього світлячка у вашій компанії світить тепліше за всі турбіни Центральної Європи.",
            "Speaking as a theoretical physicist, Fräulein Marta, I must record an extraordinary observation. One biological millivolt of firefly glow in your company shines warmer than every turbine across Central Europe."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Зі стовідсотковим коефіцієнтом корисної дії й жодних теплових втрат, пане докторе! За таке відкриття нам обом належить щонайменше ще по склянці вашого липового чаю!",
            "One hundred percent luminous efficiency with zero thermal loss, Herr Doktor! A discovery of that magnitude entitles us both to another full glass of your linden tea!"
          )
        },
        {
          text: L(
            "Вони тихо цокаються срібними підсклянниками під мерехтіння світлячків, проводжаючи останній багряний промінь за далеким берегом озера.",
            "Clinking their filigree tea holders softly beneath the drifting fireflies, they watch the final amber ribbon fade beyond the far shore."
          )
        }
      ],
      next: "week_end_step"
    },

    date_marta_kalyna_sunset_c: {
      chapter: () => L("Вечірня вогкість", "Evening Damp"),
      bg: "kalyna_lake_sunset",
      music: "lullaby",
      stage: {
        left: { char: "bolbochan" },
        right: { char: "marta" }
      },
      lines: () => [
        {
          speaker: "bolbochan",
          text: L(
            "Не варто кидати латунну оправу біля самої води, Марто — від озерної роси метал окиснюється. Збираймося, бо за десять хвилин тут з’являться комарі.",
            "You really ought not leave brass frames lying near lake moisture, Marta—evening dew oxidizes the fittings. Let us pack up quickly before the mosquitoes gather."
          )
        },
        {
          text: L(
            "Марта здригається, ніби від холодного подуву вітру, похапцем хапає окуляри з вишитого рушника й знову міцно затягує ремінець на чолі. Чарівна тиша калинового берега розсипається в одну мить.",
            "Marta flinches as though struck by a chill gust, snatches her goggles off the embroidered cloth, and straps them tight across her forehead once more. The fragile hush of the kalyna bank shatters at once."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Справді, про що це я — металу ж не можна іржавіти через дурну вечірню романтику. Ходімо, пане докторе, мій чай усе одно вже охолов.",
            "Quite right, what was I thinking—heaven forbid good brass should tarnish over foolish evening sentiment. Let us go, Herr Doktor; my tea has gone cold anyway."
          )
        }
      ],
      next: "week_end_step"
    }
  });
})();
