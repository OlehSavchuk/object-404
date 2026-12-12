(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);
  Object.assign(window.STORY_SCENES, {
    date_rajesh_dancefloor: {
      chapter: () => L("Танцмайданчик під липами: Вальс після адди", "Park Dancefloor: A Waltz Beyond Adda"),
      bg: "dancefloor",
      music: "jazz",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Бурштинові гірлянди ліхтариків гойдаються під парковими липами, розсипаючи медові відблиски по витертих дошках недільного танцмайданчика. Невеликий духовий оркестр бадьоро виводить синкопований джаз, поки пари кружляють у теплому вечірньому повітрі.",
            "Strings of amber fairy bulbs sway beneath the park lindens, scattering honeyed reflections across the worn boards of the Sunday dancefloor. A small brass band plays brisk syncopated jazz while couples whirl through the mild evening air."
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Мушу визнати, докторе Чаттерджі, місцевий духовий оркестр виконує свінг із завзяттям п’ятирічного плану. Головне тут — вчасно берегти черевики від особливо натхненних ентузіастів ритму.",
            "I must confess, Dr. Chatterjee, the local brass approaches swing music with the zeal of a five-year plan. One's chief tactical duty here is guarding one's shoes from particularly inspired devotees of rhythm."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Тоді моя висота нарешті дає стратегічну перевагу, дорогий Петре: я бачу небезпечні траєкторії за три такти наперед. А липовий вітер сьогодні майже такий самий лагідний, як вечори після мусону.",
            "Then my height finally offers a strategic advantage, my dear Petro—I can spot hazardous trajectories three measures ahead. Besides, this linden breeze feels almost as gentle as an evening after the monsoon."
          )
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Високий бенгальський фізик поправляє на шиї вовняний шарф бордово-золотого пейслійського візерунка й усміхається так променисто, мов літо посеред зимового замку. За круглими дротяними окулярами його темні очі світяться тихою, щирою радістю.",
            "The tall Bengali physicist adjusts the burgundy-and-gold paisley wool scarf at his throat and smiles like sudden summer inside a winter castle. Behind round wire spectacles, his dark eyes shine with quiet, unguarded delight."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "У Калькутті мої дядьки наполегливо намагалися затягти мене на пихаті бальні вечори колоніального клубу «Джимхана». Накрохмалені комірці, британські майори поза тактом і розмови лише про крикет та імперські тарифи.",
            "Back in Calcutta, my uncles tirelessly tried to drag me to stuffy colonial ballroom nights at the Gymkhana Club. Starched collars, British majors marching out of time, and conversation restricted strictly to cricket and imperial tariffs."
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Підозрюю, молодий дослідник космічних променів із Президенсі-коледжу знайшов куди краще застосування своїм вечорам. Важко уявити вас слухняним учнем колоніального фокстроту.",
            "I suspect a young cosmic-ray specialist from Presidency College discovered far worthier uses for his evenings. Somehow I struggle to picture you as an obedient pupil of the colonial foxtrot."
          )
        },
        {
          music: "valse_noir",
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Я тікав на пласкі дахи над Коледж-стріт, де збиралася наша вечірня адда — студенти, поети, музиканти з ситаром і фісгармонією. Ми сперечалися про кванти й Тагора просто під зорями, поки місто дихало жасмином.",
            "I always slipped away to flat rooftops above College Street for evening adda—students, poets, friends with a sitar and a harmonium. We argued over quanta and Tagore beneath open stars while the city breathed river air and jasmine."
          )
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Тієї ж миті капельмейстер стукає паличкою по пюпітру, і мідні труби раптом стихають у повільний, оксамитовий мінорний вальс. Радж ступає на освітлені ліхтариками дошки й з невимушеною гідністю простягає Петрові відкриту долоню.",
            "Just then the bandleader taps his music stand, and the brass softens into a slow, velvet minor waltz. Raj steps onto the lantern-lit planks and, with unhurried dignity, offers Petro his open palm."
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Для втікача з бальних уроків, Радже, ви тримаєте кутовий момент краще за половину київських гімназійних салонів. Я майже підозрюю таємні тренування між серіями вимірювань у камері Вільсона.",
            "For a fugitive from ballroom lessons, Raj, you conserve angular momentum more cleanly than half the gymnasium salons of old Kyiv. I almost suspect clandestine rehearsals between cloud-chamber exposures."
          )
        },
        {
          music: "tender",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Радж тихо сміється грудьми, веде напрочуд легко й плавно, і трохи послаблює кінець свого бордово-золотого шарфа, щоб тепла вовна торкнулася Петрового коміра. Навколо них бурштинові вогники розпливаються в м’які золоті кола під шелест листя.",
            "Raj laughs softly deep in his chest, guiding with effortless tall grace as he loosens a fold of his burgundy-gold scarf so its warm wool brushes Petro's collar. Around them, the amber bulbs blur into quiet rings of gold beneath rustling linden leaves."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Музика на калькуттських дахах навчила мене простої речі, Петре: справжній ритм народжується не з правил паркету. Він з’являється лише тоді, коли поруч людина, якій не страшно довірити власну тишу.",
            "Rooftop music in Calcutta taught me one simple truth, Petro: real rhythm is never born from ballroom manuals. It wakes only beside someone you trust completely with your silence."
          )
        }
      ],
      choicePrompt: () => L(
        "Повільний мінорний вальс тане під липовими ліхтариками. Як ви відповісте Раджеві?",
        "The slow minor waltz lingers beneath the linden lanterns. How do you answer Raj?"
      ),
      choices: () => [
        {
          label: L(
            "Прихилитися до тепла його бордово-золотого шарфа й сказати, що готові ділити з ним цю тишу щонеділі.",
            "Lean into the warmth of his burgundy-gold scarf and tell him you would gladly share his silence every Sunday."
          ),
          tag: L("Ніжність", "Tender"),
          next: "date_rajesh_dancefloor_a",
          affection: { rajesh: 13 },
          noRivalry: true
        },
        {
          label: L(
            "Пообіцяти колись обміняти київські вальси на раґи під зорями Коледж-стріт, коли впадуть усі огорожі.",
            "Promise to trade Kyiv waltzes for sitar ragas under College Street stars once all the war's fences come down."
          ),
          tag: L("Бесіда", "Cosmopolitan"),
          next: "date_rajesh_dancefloor_b",
          affection: { rajesh: 10 },
          noRivalry: true
        },
        {
          label: L(
            "Стримано відступити й зауважити, що вальс двох старших фізиків лише породить зайві плітки в лабораторії.",
            "Step back stiffly and mutter that two senior physicists waltzing in public will only invite tiresome lab gossip."
          ),
          tag: L("Холодність", "Distant"),
          next: "date_rajesh_dancefloor_c",
          affection: { rajesh: -10 },
          resentment: { rajesh: 1 },
          noRivalry: true
        }
      ]
    },

    date_rajesh_dancefloor_a: {
      chapter: () => L("Танцмайданчик під липами: Вальс після адди", "Park Dancefloor: A Waltz Beyond Adda"),
      bg: "dancefloor",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Тоді вважайте мій графік зайнятим на багато неділь уперед, Радже. Навіть у нашому крижаному замку ваша тиша гріє краще за будь-яке камінне вугілля.",
            "Then consider my calendar spoken for many Sundays ahead, Raj. Even inside our frosted castle, your silence warms the heart far better than hearth coal."
          )
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Петро кладе долоню трохи міцніше на Раджеве плече, відчуваючи щокою м’яку торочку пейслійської вовни з тонким ароматом кардамону й кедра. Подих Раджа ледь чутно перехоплює, а його обличчя осяває глибока, ніжна усмішка.",
            "Petro rests his palm more firmly along Raj's shoulder, letting the soft paisley fringe brush his cheek with its faint scent of cardamom and cedar. Raj's breath catches softly, a luminous and tender smile warming his eyes."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Ви навіть не уявляєте, Петре, скільки разів за довгі зимові зміни я мріяв саме про таку хвилину. Поки звучить цей кларнет, у цілому світі немає жодної варти й жодного паркану.",
            "You cannot imagine, Petro, how often through our long winter shifts I hoped for an evening just like this. While that clarinet holds its note, there is neither guard tower nor fence anywhere in the world."
          )
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Вони повільно докружляють у напівтіні край павільйону ще кілька секунд після останнього мідного акорду. Дорогою назад під темними липами Радж непомітно переплітає свої довгі пальці з Петровими в тіні пальта.",
            "They turn unhurriedly at the dim edge of the pavilion for several quiet heartbeats after the final brass chord fades. Walking home beneath the dark lindens, Raj laces his long fingers warmly through Petro's in the shadow of his coat."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_dancefloor_b: {
      chapter: () => L("Танцмайданчик під липами: Вальс після адди", "Park Dancefloor: A Waltz Beyond Adda"),
      bg: "dancefloor",
      music: "valse_noir",
      lines: () => [
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Домовилися: після війни ви покажете мені ваші калькуттські дахи над книгарнями, а я проведу вас вечірніми схилами над Дніпром. Побачимо, де зорі ближчі до теоретичної фізики.",
            "We have a pact: after the war you will show me your Calcutta rooftops above the bookstalls, and I shall walk you along the evening slopes above the Dnipro. We can test empirically which skyline brings the stars closer to theoretical physics."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "За таку експедицію я готовий вивчити всі київські вальси до єдиного такту! Мої друзі з Президенсі-коледжу одразу визнають вас почесним майстром вечірньої адди.",
            "For an expedition like that, I shall gladly master every Kyiv waltz down to the last grace note! My friends from Presidency College will declare you an honorary master of rooftop adda within five minutes."
          )
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "На останньому такті Радж наспівує тиху бенгальську каденцію поверх мелодії вальсу, і обидва вклоняються один одному з іронічною старосвітською шляхетністю. Вечірня алея проводжає їх теплою, жвавою розмовою про два далекі міста.",
            "Over the closing measure Raj hums a gentle Bengali cadence in counterpoint to the waltz, and both men bow with playful old-world gallantry. The darkened avenue carries them home deep in spirited talk of two distant river cities."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_dancefloor_c: {
      chapter: () => L("Танцмайданчик під липами: Вальс після адди", "Park Dancefloor: A Waltz Beyond Adda"),
      bg: "dancefloor",
      music: "lullaby",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Радж миттєво розмикає долоню, і сонячне тепло зникає з його обличчя, поступаючись спокійній, стриманій гідності. Він акуратно заправляє бордово-золотий шарф під власний лацкан, вирівнюючи дистанцію.",
            "Raj releases Petro's hand at once, the summer radiance retreating behind composed, courteous dignity. He tucks the burgundy-gold scarf neatly back beneath his own lapel, restoring a careful pace between them."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Звісно, докторе Болбочан, перепрошую за необачність. Я на мить забув, що навіть під липами ми залишаємося під наглядом протоколу.",
            "Of course, Dr. Bolbochan—forgive my thoughtlessness. For a moment I forgot that even beneath blooming lindens, we remain bound by laboratory protocol."
          )
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Петра враз пронизує глухий жаль за власну холодну обережність, але музика вже змовкає. До воріт вони повертаються у ввічливій, виміряній мовчанці на відстані витягнутої руки.",
            "A sharp pang of regret pierces Petro at his own defensive caution, yet the band has already fallen silent. They walk back toward the gates in polite, measured quiet, careful never to brush shoulders."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_photo_atelier: {
      chapter: () => L("Старе фотоательє: Два відбитки в сепії", "Old Photo Atelier: Two Prints in Sepia"),
      bg: "photo_atelier",
      music: "summer",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Косе недільне сонце ллється крізь скляний дах старого фотоательє, підсвічуючи пилинки над плюшевими кріслами й слоїками зі срібною емульсією. Посеред зали височіє камера червоного дерева з гармошкою-міхом і важким латунним об’єктивом.",
            "Slanted Sunday sunlight pours through the skylight of the town's old photo atelier, gilding dust motes above velvet posing chairs and silver-nitrate jars. Center stage stands a towering mahogany bellows camera fitted with polished brass gears."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Погляньте на цю красуню з червоного дерева, Петре! Тут пахне точнісінько як у старовинному ательє «Борн і Шеперд» на Чоурінгі-роуд у Калькутті — колодієм, полірованим тиком і століттям урочистих портретів.",
            "Look at that mahogany marvel, Petro! This room smells exactly like historic Bourne & Shepherd on Chowringhee Road in Calcutta—collodion, polished teak, and a full century of solemn glass-plate portraits."
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Судячи з намальованих кипарисів і мармурової балюстради на полотні позаду, провінційні фотографи всюди однакові. Вони щиро вірять, що без уявного моря та накрохмаленої постави людину не пустять у вічність.",
            "Judging by the painted cypresses and marble balustrade behind the chair, studio photographers share one creed across continents. They firmly believe immortality refuses admission without stiff posture and an imaginary coastline."
          )
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Сивий майстер виринає з-під чорного сукна й розцвітає усмішкою, коли високий гість в окулярах знавецьки хвалить світлосилу цейсівської лінзи та витримку скляних пластин. Майстер дбайливо ставить різьблене крісло під найм’якший промінь світла.",
            "The elderly photographer emerges from beneath his black focusing cloth, beaming as his tall bespectacled visitor knowledgeably praises the lens aperture and glass-plate sensitivity. With sudden reverence, the old craftsman angles a carved chair into the gentlest sunbeam."
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Принаймні під цим дахом космічні зливи не засвітять нашу пластину, Радже. Ставайте поруч — інакше об’єктив просто не вмістить вашу калькуттську велич в один кадр із моїми вусами.",
            "At least cosmic-ray showers cannot fog our emulsion under this skylight, Raj. Stand close beside the chair, or the poor lens will never reconcile your six-foot-three stature with my handlebars in a single frame."
          )
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Петро вмощується в різьблене крісло з легкою аристократичною іронією, а Радж стає поруч у всій своїй стрункій висоті, м’яко поклавши довгу долоню на спинку біля Петрового плеча. Його бордово-золотий шарф тепло виграє у сонячній смузі.",
            "Petro settles into the carved chair with dry aristocratic poise while Raj stands tall beside him, resting one long hand lightly on the chairback near Petro's shoulder. His burgundy-and-gold paisley scarf catches the warm diagonal shaft of sun."
          )
        },
        {
          music: "tender",
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Зачекайте секунду, шановний майстре, перед тим як стиснути грушу затвора. Зробіть нам, будь ласка, не один, а два відбитки в сепії з цієї пластини.",
            "One moment, master craftsman, before you press the shutter bulb. Would you be so kind as to prepare two sepia prints from this glass plate rather than one?"
          )
        },
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Два примірники, докторе Чаттерджі? Невже ви збираєтеся здати дублікат у лабораторний архів як речовий доказ нашої недільної дисципліни?",
            "Two copies, Dr. Chatterjee? Do tell me you are not filing a duplicate in the laboratory vault as documentary proof of our Sunday conduct."
          )
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Легкий рум’янець торкається Раджевих вилиць, але його погляд за круглими скельцями залишається напрочуд ясним і відвертим. Він опускає очі на Петра з тією тихою ніжністю, у якій немає ні краплі пози.",
            "A faint flush warms Raj's cheekbones, yet his gaze behind the round lenses remains luminous and completely unguarded. He looks down toward Petro with quiet, heartfelt sincerity untouched by artifice."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Один стоятиме під лампою на моєму робочому столі, Петре. А другий після війни я надішлю мамі до Калькутти — нехай побачить київського фізика, який зігрівав серце її сина серед уральських снігів.",
            "One print is for the study lamp beside my calculations, Petro. The second I shall post home to my mother in Calcutta once peace returns—so she may see the Kyiv physicist who kept her son's heart warm in the Ural snows."
          )
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "У раптовій, трепетній тиші латунний затвор м’яко клацає. Срібна пластина назавжди ловить мить, де пальці бенгальського вченого ледь торкаються Петрового плеча в золотому стовпі недільного пилу.",
            "In the hushed stillness that follows, the brass shutter clicks softly open and shut. Silver emulsion preserves forever the instant where the Bengali scholar's fingers brush Petro's shoulder inside a bar of golden dust."
          )
        }
      ],
      choicePrompt: () => L(
        "Затвор стулився, і майстер несе касету до темної кімнати. Що ви скажете Раджеві?",
        "The shutter closes and the plate is carried toward the darkroom. What do you say to Raj?"
      ),
      choices: () => [
        {
          label: L(
            "Накрити його руку на спинці крісла своєю й пообіцяти власноруч підписати зворот бенгальськими літерами для його мами.",
            "Cover his hand on the chairback with yours and promise to write a greeting in Bengali script on the back for his mother."
          ),
          tag: L("Ніжність", "Tender"),
          next: "date_rajesh_photo_atelier_a",
          affection: { rajesh: 13 },
          noRivalry: true
        },
        {
          label: L(
            "Тепло сказати, що в старих київських альбомах теж зберігали найближчих друзів здалеку, і стояти на калькуттській полиці — велика честь.",
            "Tell him warmly that old Kyiv family albums treasured dear companions from afar—and standing on a Calcutta shelf will be an honor."
          ),
          tag: L("Бесіда", "Cosmopolitan"),
          next: "date_rajesh_photo_atelier_b",
          affection: { rajesh: 10 },
          noRivalry: true
        },
        {
          label: L(
            "Насупитися біля ширми й холодно зауважити, що зайві фотографії співробітників шарашки порушують режим безпеки.",
            "Frown toward the darkroom curtain and remark coldly that extra photographs of sharashka staff violate sensible security."
          ),
          tag: L("Холодність", "Distant"),
          next: "date_rajesh_photo_atelier_c",
          affection: { rajesh: -10 },
          resentment: { rajesh: 1 },
          noRivalry: true
        }
      ]
    },

    date_rajesh_photo_atelier_a: {
      chapter: () => L("Старе фотоательє: Два відбитки в сепії", "Old Photo Atelier: Two Prints in Sepia"),
      bg: "photo_atelier",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Тільки з однією умовою, Радже: навчіть мене вивести на звороті бенгальським письмом слова шани для вашої матінки. Не годиться з’являтися в гості на Чоурінгі без належного привітання.",
            "On one condition only, Raj: you must teach me to write words of respect in Bengali script across the reverse for your mother. A gentleman does not arrive in a Calcutta parlor without a proper salutation."
          )
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Довгі теплі пальці Раджа лагідно стискають Петрову долоню на різьбленому дереві. Поки в темній кімнаті хлюпоче фіксаж, вони сідають біля сонячного підвіконня, і Радж кінчиком пальця виводить на Петровій долоні плавні вигини слова «пранам».",
            "Raj's warm fingers curl gently around Petro's hand against the carved wood. While fixer splashes behind the darkroom curtain, they sit beside the sunlit sill as Raj traces the graceful Bengali curves of 'pranam' across Petro's palm."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Вона одразу прочитає між рядками все найголовніше, Петре — матерів неможливо надурити навіть за тисячі верст. Вона скаже, що в чоловіка з такими очима її син у надійному теплі.",
            "She will read everything that matters straight through the ink, Petro—mothers are impossible to fool across five thousand miles. She will say that beside a man with eyes like yours, her son is safe and cherished."
          )
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Коли підсушені картки кольору теплої сепії лягають у конверти, погляд між двома постатями на знімку промовляє більше за будь-які слова. Калікуттський примірник Радж обережно ховає у внутрішню кишеню біля самого серця.",
            "When the dried warm-sepia cards are slipped into paper sleeves, the quiet look captured between both figures speaks clearer than words. Raj tucks the Calcutta print carefully into his inner breast pocket directly over his heart."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_photo_atelier_b: {
      chapter: () => L("Старе фотоательє: Два відбитки в сепії", "Old Photo Atelier: Two Prints in Sepia"),
      bg: "photo_atelier",
      music: "summer",
      lines: () => [
        {
          speaker: "bolbochan",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "У моєму київському домі на Подолі над піаніно завжди стояли срібні рамки з друзями батька з Відня й Праги. Стояти на веранді вашої мами біля річки Хуґлі буде для мене справжньою честю.",
            "In our old Kyiv home in Podil, silver frames above the upright piano always held cherished friends from Vienna and Prague. Standing on your mother's verandah near the Hooghly River will be a genuine honor."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Там щовечора цвітуть білі горщики жасмину, і вона неодмінно поставить вашу картку біля чайного столика. А згодом запросить вас особисто, щоб перевірити, чи достатньо я вас пригощав кардамоновим чаєм.",
            "Pots of white jasmine bloom along that verandah every evening, and she will place our portrait right beside her tea table. Before long she will summon you in person to verify whether I served you proper cardamom tea."
          )
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Вони забирають обидва теплі сепійні відбитки, загорнуті в цигарковий папір, і виходять на сонячну вулицю. До самого вечора розмова легко тече спогадами про родинні вітальні Києва та Калькутти.",
            "Collecting both sepia prints wrapped in crisp tissue paper, they step back out into the bright afternoon street. All the way home their conversation flows warmly between family parlors in Kyiv and sunny verandahs in Calcutta."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_photo_atelier_c: {
      chapter: () => L("Старе фотоательє: Два відбитки в сепії", "Old Photo Atelier: Two Prints in Sepia"),
      bg: "photo_atelier",
      music: "lullaby",
      lines: () => [
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Відкрите сяйво миттєво пригасає в Раджевих очах за круглими окулярами. Він стримано киває й тихо просить старого фотографа через завісу зробити лише один-єдиний контрольний відбиток.",
            "The open warmth dims at once behind Raj's round spectacles. With quiet composure he inclines his head and calls softly through the darkroom curtain that a single print will suffice after all."
          )
        },
        {
          speaker: "rajesh",
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Ви маєте рацію, Петре, обережність тут понад усе. Мабуть, листи додому краще писати без зайвих ілюстрацій із нашого північного життя.",
            "You are quite right, Petro—prudence comes first in a place like ours. Letters home are doubtless safer without unnecessary illustrations from our northern exile."
          )
        },
        {
          stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } },
          text: L(
            "Петро мовчки ховає квитанцію до кишені, гостро відчуваючи, як холодно його страх щойно відповів на чужу сердечну довіру. Сонячне пилове проміння в ательє раптом здається сірим і порожнім.",
            "Petro slips the studio receipt into his pocket in heavy silence, acutely aware of how coldly fear just answered an offering of trust. Even the sunlit dust inside the atelier suddenly feels pale and chill."
          )
        }
      ],
      next: "week_end_step"
    },

    date_rajesh_chess_park: {
      chapter: () => L("Шаховий павільйон: Дорога Чатуранґи", "Chess Pavilion: The Road of Chaturanga"),
      bg: "chess_park",
      music: "lab",
      lines: () => [
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Під восьмикутним дахом паркової альтанки березове листя сіє бліде золото на стару шахівницю, поки за сусідніми столами стиха перемовляються сиві токарі.", "Beneath the octagonal roof of the park gazebo, birch leaves scatter pale gold across a worn chessboard while retired machinists murmur nearby.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Перш ніж ми відкриємо дебют, Петре, дозвольте запропонувати калькуттського пального — гарячий чай із молоком і розтертим зеленим кардамоном із моєї латунної фляги.", "Before we open the position, Petro, allow me to pour Calcutta fuel—steaming milk tea steeped with crushed green cardamom from my brass flask.") },
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Кардамон миттєво покращує радянську паркову теорію щонайменше на два пішаки, докторе Чаттерджі. Я починаю ферзевим ходом на знак поваги до вашого чаю.", "Cardamom improves Soviet park chess theory by at least two pawns, Dr. Chatterjee. I open with the queen's pawn in tribute to your flask.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Радж зручно вмощується на лаві, поправляє бордово-золотий шарф і за круглими окулярами уважно вивчає діагоналі, відповідаючи симетрично й спокійно.", "Raj folds his tall frame onto the bench, adjusts his burgundy-gold scarf, and studies the diagonals behind round spectacles before answering symmetrically.") },
        { music: "summer", speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("П’ятнадцять століть тому на півночі Індії цей темний слон виходив у бій гри чатуранґа як «хасті» — різьблений бойовий слон із вежею на спині.", "Fifteen centuries ago in sixth-century India, this dark bishop entered Chaturanga as 'hasti'—a carved war-elephant carrying a watchtower upon its back.") },
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Дивовижна мандрівка: індійський слон пройшов Персію та Київську Русь, зберігши в нашій мові своє ім’я, навіть коли західні королі перевдягли його в єпископа.", "A remarkable journey: an Indian elephant crossed Persia and Kyivan Rus', keeping its true name in Ukrainian long after western courts dressed it as a bishop.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("А фігура біля вашого короля починала шлях як «мантрі» — мудрий радник і вірний друг, який залишається поруч, коли навколо темніє обрій.", "And the piece beside your king began as 'mantri'—the scholar-counselor and trusted companion who stays closest when the horizon darkens.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Хід за ходом їхня партія втрачає будь-який турнірний поспіх; обидва обмінюються маневрами так неквапно, наче пишуть один одному відвертого листа.", "Move by move their match sheds all tournament haste; neither man rushes, trading quiet maneuvers like lines of an intimate letter between kindred minds.") },
        { music: "tender", speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Ви ведете ендшпіль так само, як читаєте треки космічних частинок, Радже: жодного зайвого примусу там, де гармонія сама знаходить рівновагу.", "You play an endgame just as you read cloud-chamber tracks, Raj—never forcing violence where quiet symmetry resolves the path.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Простягнувши руку через кленові клітинки, щоб м’яко схилити короля на знак почесної нічиєї, Радж легко торкається кінчиками пальців Петрової долоні біля теплої чашки.", "Reaching across the maple squares to tip his king into an agreed draw, Raj lets his fingertips brush the back of Petro's hand beside the warm cup.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Найкращі партії в Калькутті чи Києві грають не заради перемоги над співрозмовником, Петре. Їх грають, щоб вечір дав привід налити ще одну чашку.", "The finest games in Calcutta or Kyiv are never played to conquer a companion, Petro. They are played so dusk gives an excuse for one more cup together.") }
      ],
      choicePrompt: () => L("Пальці Раджа затрималися поруч із вашою рукою над нічийною шахівницею. Як ви завершите партію?", "Raj's fingers linger near yours across the drawn chessboard. How do you close the match?"),
      choices: () => [
        { label: L("Повернути долоню назустріч його пальцям і сказати, що такому мантрі ви готові довірити будь-який обрій.", "Turn your palm up into his fingers and tell him you would trust such a mantri across any darkened horizon."), tag: L("Ніжність", "Tender"), next: "date_rajesh_chess_park_a", affection: { rajesh: 13 }, noRivalry: true },
        { label: L("Підняти чашку за півтори тисячі років мандрів чатуранґи й домовитися про щонедільний реванш.", "Raise your teacup to fifteen centuries of Chaturanga travelers and propose a standing Sunday rematch."), tag: L("Бесіда", "Cosmopolitan"), next: "date_rajesh_chess_park_b", affection: { rajesh: 10 }, noRivalry: true },
        { label: L("Сухо забрати руку, змести фігури в коробку й заявити, що ви взагалі-то мали примусовий мат у чотири ходи.", "Pull back dryly, sweep the pieces into the box, and insist you had a forced mate in four anyway."), tag: L("Холодність", "Tactless"), next: "date_rajesh_chess_park_c", affection: { rajesh: -10 }, resentment: { rajesh: 1 }, noRivalry: true }
      ]
    },

    date_rajesh_chess_park_a: {
      chapter: () => L("Шаховий павільйон: Дорога Чатуранґи", "Chess Pavilion: The Road of Chaturanga"),
      bg: "chess_park",
      music: "tender",
      lines: () => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Кожному королю потрібна не фортеця з пішаків, Радже, а саме такий мантрі, від якого не хочеться йти навіть після закриття парку.", "What every king truly needs is not a fortress of pawns, Raj, but a mantri he never wishes to part from when the park gates close.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Тоді цей радник завжди на вашому боці дошки, мій дорогий Петре — і в уральську зиму, і під будь-яким іншим небом.", "Then this counselor remains forever on your side of the board, my dear Petro—through Ural winters and under every sky beyond them.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Радж лагідно стискає Петрову долоню між своїми теплими пальцями й розливає останні краплі кардамонового чаю навпіл. Березовою алеєю вони повертаються плече в плече в лагідних сутінках.", "Raj presses Petro's palm warmly between his fingers before sharing the last drops of cardamom tea between their cups. Down the birch lane at twilight, their shoulders stay close all the way back.") }
      ],
      next: "week_end_step"
    },

    date_rajesh_chess_park_b: {
      chapter: () => L("Шаховий павільйон: Дорога Чатуранґи", "Chess Pavilion: The Road of Chaturanga"),
      bg: "chess_park",
      music: "summer",
      lines: () => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("За мандрівників від гуптських двориків до київських каштанів! Наступної неділі я покажу вам старовинний подільський гамбіт, а з вас — нова фляга кардамону.", "To travelers from Gupta courtyards to Kyiv chestnuts! Next Sunday I shall unveil an old Podil coffeehouse gambit, provided you bring a fresh flask of cardamom.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Угода скріплена печаткою, Петре! А я у відповідь принесу бенгальський варіант захисту, якому мене навчив старий професор санскриту в Калькутті.", "Consider the treaty ratified, Petro! In return I shall bring a Bengali defensive line taught to me by an emeritus Sanskrit scholar in Calcutta.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Латунні чашки тихо дзвенять у дружньому тості, а дерев’яні фігури лягають у сукняну скриньку до наступного тижня. Вони виходять із павільйону в піднесеному, світлому настрої.", "Brass cups clink lightly in warm fellowship as the carved pieces are tucked into their baize box until next week. Both men stroll out of the gazebo in bright, affectionate spirits.") }
      ],
      next: "week_end_step"
    },

    date_rajesh_chess_park_c: {
      chapter: () => L("Шаховий павільйон: Дорога Чатуранґи", "Chess Pavilion: The Road of Chaturanga"),
      bg: "chess_park",
      music: "lab",
      lines: () => [
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Радж здивовано кліпає за круглими окулярами, коли Петро різко згрібає фігури, а тоді повільно й чемно схиляє голову, приймаючи холодний тон.", "Raj blinks behind his wire spectacles as Petro sweeps the pieces aside, then inclines his head with quiet, wounded courtesy.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Безперечно, ваш тактичний розрахунок на лівому фланзі був точнішим, докторе Болбочан. Дякую за повчальну партію.", "Doubtless your tactical calculation on the queenside was sharper, Dr. Bolbochan. Thank you for an instructive exercise.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Він мовчки загвинчує латунну флягу, ховаючи пряний аромат чаю. На зворотній дорозі тепло розмови вистигає до сухої академічної ввічливості.", "He caps the brass flask in silence, sealing away the warm fragrance of cardamom. On the walk back, the afternoon's easy intimacy cools into stiff academic formality.") }
      ],
      next: "week_end_step"
    },

    date_rajesh_shooting_gallery: {
      chapter: () => L("Парковий тир: Геометрія та ахімса", "Shooting Gallery: Geometry and Ahimsa"),
      bg: "shooting_gallery",
      music: "comedy",
      lines: () => [
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("За колонадою Будинку культури смугастий брезентовий тир пахне рушничним мастилом, тирсою та солодким грушевим сиропом із сусіднього візка з газованою водою.", "Behind the Dom Kultury colonnade, the striped canvas Tir booth smells of machine oil, fresh sawdust, and sweet pear syrup from a neighboring soda cart.") },
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Цікаво, докторе Чаттерджі, чи дослідники космічних променів коли-небудь вивчають балістику нижче стратосфери? Ці бляшані качки дивляться на нас із відвертим викликом.", "Tell me, Dr. Chatterjee, do cosmic-ray specialists ever practice ballistics below the stratosphere? Those painted tin ducks are eyeing us with unmistakable bravado.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Навіть виштампувані з жерсті, ті бідолашні качки мають надто життєрадісний вигляд, Петре. Складімо сьогодні маленьку недільну шану принципу ахімси — ненасильства.", "Even stamped from sheet metal, those poor waterfowl look far too cheerful to trouble, Petro. Let us pay a small Sunday courtesy to ahimsa instead.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Вусатий власник тиру добродушно пирхає у фартух, аж поки Радж ввічливо не вказує вище — туди, де на тонких нитках гойдаються п’ять крихітних латунних дзвіночків-маятників.", "The grizzled booth keeper chuckles into his apron until Raj points politely above the ducks—where five tiny brass bell-pendulums swing on thin threads.") },
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Найскладніший ряд у всьому павільйоні, Радже. Бачу за вашими окулярами небезпечний блиск чистої геометричної оптики.", "The hardest prize wire in the entire booth, Raj. Behind your spectacles I detect the unmistakable glint of pure geometrical optics.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Закотивши довгі рукави пальта й поправивши круглі окуляри, Радж легко прикладає пневматичну гвинтівку до високого плеча, за два спокійні вдихи вираховує період коливань і паралакс — та робить п’ять чітких пострілів.", "Folding back his coat sleeves and adjusting his round spectacles, Raj cradles the air rifle against his tall shoulder, gauges parallax and pendulum period in two calm breaths, and fires five measured shots.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("П’ять кришталево-чистих передзвонів пробігають верхнім дротом, мов мініатюрні храмові дзвони! Ошелешений господар тиру захоплено плескає в долоні й урочисто виставляє на прилавок дві високі склянки пінистої грушевої газованої води.", "Five crystalline chimes ring down the upper wire like miniature temple bells! Blinking in delighted awe, the booth keeper slides two tall frosted glasses of sparkling pear gazirovka across the counter in victor's tribute.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Бачите? Жодна качка не постраждала, закони гармонійних коливань підтверджено експериментально, а ми здобули найкращий грушевий напій на Уралі.", "You see? Not a single duck harmed, simple harmonic motion experimentally vindicated, and we have won the finest pear soda in the Urals.") },
        { music: "tender", speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Перетворити стрілецький тир на музичний інструмент — мабуть, найбільш бенгальське диво, яке бачило це містечко. За вашу бездоганну оптику, Радже.", "Turning a shooting booth into a musical instrument may be the most Bengali miracle this town has ever witnessed. To your impeccable optics, Raj.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Радж тихо сміється, торкаючись краєм своєї запітнілої склянки до Петрової, і весела іскра в його темних очах теплішає до глибокої, неквапної ніжності.", "Laughing softly, Raj touches the rim of his beaded glass to Petro's, the playful sparkle in his dark eyes mellowing into deep, unhurried fondness.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Признаюся по секрету, Петре: оптика зробила лише половину справи. Насправді я просто хотів виграти солодкий сироп і побачити, як ваша сувора київська іронія тане в щирій усмішці.", "In strict confidence, Petro, optics did scarcely half the work. Mostly I wanted an excuse to win sweet pear soda and watch your dry Kyiv composure melt into a genuine smile.") }
      ],
      choicePrompt: () => L("Золоті бульбашки підіймаються у склянках грушевої газованої води біля тиру. Що ви відповісте Раджеві?", "Golden bubbles rise inside your glasses of pear gazirovka beside the booth. How do you answer Raj?"),
      choices: () => [
        { label: L("Усміхнутися відкрито лише для нього, торкнутися його теплого зап’ястка й визнати, що його усмішка роззброїла вас уже давно.", "Smile openly for him alone, touch his warm wrist, and admit his smile disarmed your composure weeks ago."), tag: L("Ніжність", "Tender"), next: "date_rajesh_shooting_gallery_a", affection: { rajesh: 13 }, noRivalry: true },
        { label: L("Взяти другу гвинтівку й видзвонити на латунних дзвіночках тризвук у відповідь — фізичний дует на честь ахімси.", "Take the second rifle and chime a three-note chord across the brass bells in answer—a physicists' duet for ahimsa."), tag: L("Граціозність", "Playful"), next: "date_rajesh_shooting_gallery_b", affection: { rajesh: 10 }, noRivalry: true },
        { label: L("Холодно назвати постріли шкільною тригонометрією й буркнути, що розмови про ненасильство смішні в закритому інституті.", "Dismiss the shots as schoolboy trigonometry and mutter that talk of nonviolence sounds foolish in an arms town."), tag: L("Різкість", "Dismissive"), next: "date_rajesh_shooting_gallery_c", affection: { rajesh: -10 }, resentment: { rajesh: 1 }, noRivalry: true }
      ]
    },

    date_rajesh_shooting_gallery_a: {
      chapter: () => L("Парковий тир: Геометрія та ахімса", "Shooting Gallery: Geometry and Ahimsa"),
      bg: "shooting_gallery",
      music: "tender",
      lines: () => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Для цього вам навіть не потрібна гвинтівка, Радже. Проти вашої усмішки моя київська броня капітулювала ще кілька тижнів тому.", "You scarcely needed a prize rifle for that, Raj. Against a smile like yours, my Kyiv armor surrendered weeks ago.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Тоді це найдорожчий трофей, який я міг виграти за цілу неділю, Петре. Бережіть цю усмішку для наших вечорів.", "Then that is the dearest prize I could ever hope to win on any Sunday, Petro. Save that smile for our evenings together.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Вони неквапно п’ють солодку грушеву воду плече в плече під полотняним навісом, освітлені вечірнім золотом. Через площу назад Радж тепло зачіпає мізинцем Петровий палець біля кишені пальта.", "Shoulder to shoulder beneath the striped awning, they sip sweet pear soda as sunset gold lights Raj's paisley scarf. Crossing the square afterward, Raj hooks his little finger warmly around Petro's.") }
      ],
      next: "week_end_step"
    },

    date_rajesh_shooting_gallery_b: {
      chapter: () => L("Парковий тир: Геометрія та ахімса", "Shooting Gallery: Geometry and Ahimsa"),
      bg: "shooting_gallery",
      music: "comedy",
      lines: () => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Київська школа теоретичної фізики не може залишити такий концерт без супроводу. Дозвольте додати мажорну терцію на ваших дзвіночках.", "The Kyiv school of theoretical physics cannot leave a solo recital unanswered. Allow me to add a major third across your brass bells.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Петро прицілюється з незворушною елегантністю і трьома пострілами вибиває чистий передзвін, викликаючи захоплений сміх Раджа та жартівливий відчай господаря тиру, який благає фізиків не спустошувати запаси сиропу.", "Sighting with deadpan elegance, Petro chimes three crisp brass notes down the wire, earning delighted applause from Raj while the booth keeper begs both physicists not to bankrupt his pear-syrup reserve.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Браво, маестро Болбочан! Наступного разу влаштуємо тут цілий камерний концерт без жодної подряпини на качках.", "Bravo, Maestro Bolbochan! Next Sunday we shall stage a full chamber concert here without scratching a single tin feather.") }
      ],
      next: "week_end_step"
    },

    date_rajesh_shooting_gallery_c: {
      chapter: () => L("Парковий тир: Геометрія та ахімса", "Shooting Gallery: Geometry and Ahimsa"),
      bg: "shooting_gallery",
      music: "lullaby",
      lines: () => [
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Радж обережно ставить недопиту склянку на дерев’яний прилавок, і променисте тепло сходить із його обличчя, поступаючись тихій, стриманій відстороненості.", "Raj sets his half-finished glass neatly back on the counter, the radiant warmth fading from his expression into still, courteous distance.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Саме в темні часи маленьке милосердя нагадує науковцям, заради чого взагалі варто залишатися людьми, докторе Болбочан. Ходімо, вже сутеніє.", "In dark years especially, small mercies are what remind scientists why humanity is worth preserving, Dr. Bolbochan. Come—evening is falling.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Вони залишають ярмаркову алею мовчки, не доторкнувшись до солодкого напою, і веселий передзвін позаду враз здається чужим.", "They walk away from the fairground without finishing the sweet soda, leaving the cheerful brass chimes behind in awkward quiet.") }
      ],
      next: "week_end_step"
    },

    date_rajesh_kalyna_sunset: {
      chapter: () => L("Озеро під калиною: Два береги весни", "Kalyna Lake: Two Shores of Spring"),
      bg: "kalyna_lake_sunset",
      music: "vyshnevyi_sad",
      note: "ukrainian_kalyna",
      lines: () => [
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("У тихій затоці на заході сонця розлогі віти дикої калини схиляються над дзеркальним озером, обважнілі від мереживного білосніжного цвіту у рожево-золотому промінні.", "Along the quiet cove at sunset, arching boughs of wild kalyna lean above the mirror-still lake, heavy with lacy snow-white blossoms tinged rose-gold.") },
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Розстелімо цей вишитий рушник на сухому сосновому корені біля самої води, Радже. Чай у гранчастих склянках смакує зовсім інакше, коли над головою цвіте калина.", "Let us spread this embroidered rushnyk over the dry pine root by the water's edge, Raj. Tea in faceted glasses tastes altogether nobler beneath blooming kalyna.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Сівши поруч на полотні й зручно підібгавши довгі ноги, Радж з благоговійною обережністю торкається суцвіття над головою, щоб не струсити жодної білої пелюстки.", "Sitting beside him on the woven linen with his long legs drawn up comfortably, Raj touches a snowy blossom cluster overhead so gently not a single petal falls.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Узимку я часто чув, як українські фізики згадують калину майже пошепки — не просто як кущ біля води, а як живий оберіг дому й незламної ніжності.", "All winter I heard Ukrainian physicists speak of kalyna almost in a whisper—never merely as a lakeside tree, but as living memory, home, and unbroken tenderness.") },
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("На травневих луках понад Дніпром ця біла піна завжди переконувала навіть запеклих скептиків, що жодна зима не здатна володіти землею вічно.", "Across the Dnipro meadows in May, that white blossom-foam always convinced even hardened skeptics that no winter can own the earth forever.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Вони сидять плече в плече біля двох паруючих склянок чаю; тепло Раджевого бордово-золотого шарфа сплітається з медовим подихом цвіту, поки ластівки черкають золоте плесо.", "Shoulder to shoulder behind two steaming tea glasses, the warmth of Raj's burgundy-gold scarf mingles with honeyed blossom air as swallows skim the molten lake.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Я вчив ці рядки вечорами під настільною лампою, Петре, бо хотів почути вашу весну її рідним голосом: «Зацвіла в долині червона калина, ніби засміялась дівчина-дитина...»", "I practiced these lines late at night beneath my desk lamp, Petro, wishing to greet your spring in its true voice: 'Зацвіла в долині червона калина, ніби засміялась дівчина-дитина...'") },
        { music: "tender", cg: "cg_kalyna_sunset_date", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Петро затамовує подих, коли багряно-золотий призахідний промінь осяває білий цвіт над ними, а Радж лагідно загортає Петрову руку в обидві свої теплі долоні просто над вишитим рушником.", "Petro's breath stills as crimson-gold sunset fire gilds the white blossoms above them, while Raj gently folds Petro's hand inside both of his warm palms over the embroidered rushnyk.") },
        { cg: "cg_kalyna_sunset_date", speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("У Тагора є схожа пісня про білі квіти шіулі, покладені на осінню течію річки — вони пливуть крізь темряву, несучи вірність від серця до серця повз усі чужі береги.", "Tagore wrote a kindred verse of white shiuli blossoms laid upon an evening river—drifting safely past every dark shore to carry devotion from one heart to another.") },
        { cg: "cg_kalyna_sunset_date", speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Чути найрідніші шевченківські слова у вашому лагідному голосі тут, на краю світу... ви щойно повернули мені цілий травневий Київ, Радже.", "Hearing Shevchenko's dearest lines spoken with such tender care in your voice at the edge of the world—you have just given me back all of Kyiv in May, Raj.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Дві річки на різних краях континенту впізнають одне й те саме зоряне світло, коли стихає вітер. Ваша рука в моїх долонях — це мій найспокійніший берег, Петре.", "Two rivers a continent apart still recognize the same starlight when evening stills the wind. Your hand inside mine is the quietest harbor I know, Petro.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Над темніючим золотом озера кілька легких білих пелюсток калини повільно опускаються на їхні з’єднані долоні, мов мовчазне благословення вечора.", "Above the deepening gold of the lake, a few white kalyna petals drift softly down across their joined hands like an unspoken evening blessing.") }
      ],
      choicePrompt: () => L("Під осяяним калиновим гіллям ваша долоня зігріта в обох руках Раджа. Що ви йому скажете?", "Beneath the glowing kalyna boughs, your hand rests warm inside both of Raj's palms. What do you tell him?"),
      choices: () => [
        { label: L("Прихилитися чолом до Раджевої скроні й прошепотіти, що поруч із ним ваше серце теж знайшло свій дім і тиху пристань.", "Lean your forehead gently against Raj's temple and whisper that beside him your heart too has found its harbor and home."), tag: L("Кохання", "Devotion"), next: "date_rajesh_kalyna_sunset_a", affection: { rajesh: 13 }, noRivalry: true },
        { label: L("Тихо продовжити наступну строфу Шевченка разом із ним і пообіцяти колись пройти удвох берегами Дніпра та Падми.", "Recite Shevchenko's next stanza softly with him and promise to walk both the Dnipro banks and the Padma together one day."), tag: L("Поезія", "Poetic"), next: "date_rajesh_kalyna_sunset_b", affection: { rajesh: 10 }, noRivalry: true },
        { label: L("Висмикнути руку й сухо виправити його український наголос, заявивши, що сентиментальні вірші лише ятрять тугу у вигнанні.", "Slip your hand free and stiffly correct his Ukrainian stress, warning that homesick verse only makes exile harder."), tag: L("Холодність", "Guarded"), next: "date_rajesh_kalyna_sunset_c", affection: { rajesh: -10 }, resentment: { rajesh: 1 }, noRivalry: true }
      ]
    },

    date_rajesh_kalyna_sunset_a: {
      chapter: () => L("Озеро під калиною: Два береги весни", "Kalyna Lake: Two Shores of Spring"),
      bg: "kalyna_lake_sunset",
      music: "tender",
      lines: () => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Хай якими далекими здаються сьогодні Київ і Калькутта, Радже, мій найрідніший берег зараз тут — там, де ви тримаєте мою руку.", "However far Kyiv and Calcutta seem tonight, Raj, my dearest shore is right here—wherever you hold my hand.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Радж заплющує очі з тихим, тремтливим видихом і обгортає вільним кінцем свого бордово-золотого шарфа Петрові плечі, об’єднуючи обох одним теплом.", "Raj closes his eyes on a soft, trembling breath and wraps the loose end of his burgundy-gold scarf across Petro's shoulders, folding them both inside one warmth.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("«Моє серце з вами», Петре — сьогодні, крізь усі сніги й тоді, коли ми нарешті зустрінемо світанок вільними людьми.", "'Моє серце з вами,' Petro—tonight, through every snowstorm, and on the morning we finally greet the dawn as free men.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Дві склянки чаю вистигають забуті на вишитому рушнику, поки над пурпуровою водою спалахують перші вечірні зорі, а на лацкані Раджа залишається біла пелюстка калини.", "Both tea glasses cool forgotten on the embroidered rushnyk as first stars wake across the violet water, a single white kalyna petal resting on Raj's lapel.") }
      ],
      next: "week_end_step"
    },

    date_rajesh_kalyna_sunset_b: {
      chapter: () => L("Озеро під калиною: Два береги весни", "Kalyna Lake: Two Shores of Spring"),
      bg: "kalyna_lake_sunset",
      music: "vyshnevyi_sad",
      lines: () => [
        { speaker: "bolbochan", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("«Любо, любо стало, пташечка зраділа і защебетала...» — а тепер навчіть мене бенгальського ритму Тагорового рядка, щоб ми пам’ятали обидві річки.", "'Любо, любо стало, пташечка зраділа і защебетала...' Now teach me the Bengali cadence of Tagore's line so we carry both rivers by heart.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("З радістю, мій друже! Уявіть тільки, як здивуються човнярі на Падмі, коли київський фізик процитує їм Тагора в оригіналі.", "With all my heart, my friend! Imagine the boatmen on the Padma marveling when a Kyiv theoretical physicist recites Tagore to them in Bengali.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Оксамитовий баритон Петра й м’який тенор Раджа тихо переплітаються над золотими брижами затоки, аж поки з очерету не озивається перший травневий соловей.", "Petro's resonant baritone and Raj's warm tenor weave softly across the gilded ripples of the cove until the first May nightingale answers from the reeds.") }
      ],
      next: "week_end_step"
    },

    date_rajesh_kalyna_sunset_c: {
      chapter: () => L("Озеро під калиною: Два береги весни", "Kalyna Lake: Two Shores of Spring"),
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      lines: () => [
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Раджеві долоні на мить завмирають порожніми над рушником, перш ніж він спокійно складає їх на колінах із тихою, стриманою гідністю.", "Raj's palms rest empty above the linen for a quiet heartbeat before he folds them neatly on his knees with gentle, wounded dignity.") },
        { speaker: "rajesh", stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Вибачте мою вимову, докторе Болбочан — я хотів лише вшанувати те, що дороге вашому краєві, а не тривожити старі рани.", "Forgive my pronunciation, Dr. Bolbochan—I wished only to honor what is dear to your homeland, never to trouble guarded wounds.") },
        { stage: { left: { char: "bolbochan" }, right: { char: "rajesh" } }, text: L("Петро мовчки згортає вишитий рушник із раптовим тягарем у грудях, поки золото гасне у воді й білий калиновий цвіт холоне під сходом місяця.", "Petro folds the embroidered rushnyk with sudden heaviness in his chest as the last gold drains from the water and the white blossoms turn cold under the rising moon.") }
      ],
      next: "week_end_step"
    }
  });
})();
