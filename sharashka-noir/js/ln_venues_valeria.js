(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);
  Object.assign(window.STORY_SCENES, {
    date_valeria_dancefloor: {
      bg: "dancefloor",
      music: "tango",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Вечірня галантність", "Evening Chivalry"),
          text: L(
            "Травневі сутінки огортають дерев'яний танцмайданчик міського парку Зарічного-404 медовим духом липового цвіту. Гірлянди теплих лампочок гойдаються надчовганими дошками підлоги, поки хрипкий репродуктор виводить пристрасне довоєнне танго.",
            "May dusk wraps Zarechny-404's wooden park dance pavilion in the honeyed scent of linden blossoms. Strings of warm bulbs sway above polished pine boards while a scratchy horn spins a sultry pre-war tango."
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Суворий патруль", "Strict Patrol"), emote: "🕵️‍♀️" } },
          text: L(
            "Біля різьбленої балюстради струнко стоїть майор Валерія Воронова у своїй вугільно-чорній офіцерській шинелі НКВС. Дві сріблясто-русяві коси бездоганно вкладені під кашкетом, а яскраві смарагдові очі суворо сканують пари.",
            "Beside the carved balustrade stands Major Valeria Voronova, arrow-straight in her tailored charcoal-black NKVD greatcoat. Twin silver-blonde braids gleam beneath her visor cap while vivid emerald-green eyes scan the couples like suspects."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Приберіть цю іронічну усмішку з-під вусів, в'язню Болбочан. Це суто недільне інспектування пожежних проходів і громадської пристойності на муніципальному об'єкті, а не світський променад».",
            "\"Wipe that ironic curl from beneath your mustache, Prisoner Bolbochan. This is strictly a Sunday municipal patrol inspecting fire clearances and public decorum, not a salon promenade.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Суха київська іронія", "Dry Kyiv Wit"),
          text: L(
            "«Безумовно, громадянко майоре, — ввічливо схиляю я голову. — Хоча як фізик мушу відзначити, що підбор вашого хромового чобота щойно бездоганно відбив три синкопи аргентинського такту».",
            "\"Naturally, Citizen Major,\" I incline my head with deadpan courtesy. \"Though as a physicist I feel bound to note your polished boot heel just tapped three flawless tango syncopations.\""
          )
        },
        {
          music: "tender",
          stage: { center: { char: "valeria", mood: L("Завмерлий подих", "Struck Still"), emote: "❄️" } },
          text: L(
            "Раптом голка на платівці перескакує, і замість танго над парком розливається повільний, кришталево-ніжний довоєнний вальс. Обличчя Валерії враз блідне, а її пальці в чорній шкірі судорожно стискають поручень.",
            "Suddenly the gramophone needle clicks over, and the tango yields to a slow, crystalline pre-war waltz. Every trace of color drains from Valeria's poised cheeks as her black-gloved fingers grip the rail."
          )
        },
        {
          speaker: "valeria",
          stage: { center: { char: "valeria", mood: L("Тінь тридцять сьомого", "Echo of Thirty-Seven"), emote: "🕯️" } },
          text: L(
            "«Це ж... вальс офіцерського балу Ленінградської артилерійської академії, — ледь чутно шепоче вона крізь шелест лип. — Батько, полковник Михайло Воронов, розучував його зі мною на моє шістнадцятиріччя, ще до тридцять сьомого».",
            "\"That is... the Officers' Ball waltz from the Leningrad Artillery Academy,\" she whispers barely louder than the linden leaves. \"My father, Colonel Mikhail Voronov, taught it to me on my sixteenth birthday—before thirty-seven.\""
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Вона напівобертається в тінь, ховаючи вологий блиск смарагдових очей від жовтих ліхтарів. «Я тоді ставала туфельками просто на його начищені чоботи у вітальні на Фонтанці й рахувала такти по мідних ґудзиках мундира».",
            "She turns half into shadow so the lantern glow won't betray the sheen in her emerald eyes. \"I stood right atop his polished artillery boots in our Fontanka parlor, counting three-four time against his brass buttons.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Шляхетний уклін", "Courtly Devotion"),
          text: L(
            "Не кажучи жодного зайвого слова, я стаю перед нею і роблю стриманий старокиївський уклін, простягаючи розкриту долоню. «Дозвольте довести, Валеріє Михайлівно, що уроки полковника Воронова не забуті».",
            "Without a single intrusive word, I step before her and execute an old-world Kyiv salon bow, offering my open palm. \"Allow me to prove, Valeria Mikhailovna, that Colonel Voronov's lessons have not perished.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Несмілива довіра", "Hesitant Surrender"), emote: "✨" } },
          text: L(
            "Секунду її чекістська виправка бореться з живою тугою, а тоді вузька долоня в чорній рукавичці лягає в мою руку. Я обережно виводжу її в напівтемний куток майданчика під густе віття старих лип.",
            "For one heartbeat state-security discipline wars with aching memory; then her slim black-gloved hand settles inside mine. Gently I guide her onto a quiet, shadow-dappled corner beneath overhanging linden boughs."
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Танення в обіймах", "Melting Tension"), emote: "💗" } },
          text: L(
            "Коли ми починаємо кружляти у плавному довоєнному ритмі, залізна напруга в її темних погонах поступово тане під моєю долонею. Сріблясто-русява коса легко торкається мого зап'ястя на кожному невагомому повороті.",
            "As I lead effortlessly through the sweeping three-quarter cadence, the iron rigidity in her dark-coated shoulders melts inside my arms. Her silver-blonde braid brushes my wrist warmly with every weightless turn."
          )
        },
        {
          speaker: "valeria",
          stage: { center: { char: "valeria", mood: L("Смарагдовий рум'янець", "Emerald Flush"), emote: "💓" } },
          text: L(
            "Підвівши погляд майже впритул, з рожевим рум'янцем понад коміром чорної шинелі, вона тихо видихає: «Якщо завтра хтось спитає, Петре Миколайовичу... ви просто демонстрували закон збереження моменту імпульсу під конвоєм».",
            "Looking up from inches away, cheeks flushed rose above her dark greatcoat collar, she exhales softly: \"If anyone asks tomorrow, Petro Mykolaiovych... you were merely demonstrating conservation of angular momentum under armed escort.\""
          )
        }
      ],
      choicePrompt: () => L(
        "Останні такти довоєнного артилерійського вальсу стихають у липових тінях, а Валерія все ще не відступає з ваших обіймів. Як завершити цей танець?",
        "The final bars of the pre-war artillery waltz fade beneath the linden shadows while Valeria lingers breathless in your arms. How do you close the dance?"
      ),
      choices: () => [
        {
          label: L(
            "Пригорнути її на півкроку ближче в тиші й пообіцяти пошепки, що доньці полковника Воронова більше не доведеться берегти цю пам'ять наодинці.",
            "Draw her half a step closer in the hush and promise softly that Colonel Voronov's daughter never has to guard this memory alone again."
          ),
          tag: L("Валерія +13💗 | Підозра -4", "Valeria +13💗 | Suspicion -4"),
          effects: { affection: { valeria: 13 }, suspicion: -4, noRivalry: true },
          next: "date_valeria_dancefloor_a"
        },
        {
          label: L(
            "Вклонитися над її рукою з бездоганним київським етикетом і віддати шану бальній виправці школи її батька.",
            "Bow gallantly over her gloved fingers in classic Kyiv style and salute the impeccable ballroom schooling her father gave her."
          ),
          tag: L("Валерія +10💗 | Гідність +4", "Valeria +10💗 | Dignity +4"),
          effects: { affection: { valeria: 10 }, dignity: 4, noRivalry: true },
          next: "date_valeria_dancefloor_b"
        },
        {
          label: L(
            "Голосно пожартувати, що рапорт про вальс майора НКВС із номерним в'язнем розвеселив би всю Луб'янку.",
            "Joke loudly that a report about an NKVD major waltzing with a numbered prisoner would entertain all of Lubyanka."
          ),
          tag: L("Валерія -10💗 | Образа +1", "Valeria -10💗 | Resentment +1"),
          effects: { affection: { valeria: -10 }, resentment: { valeria: 1 }, noRivalry: true },
          next: "date_valeria_dancefloor_c"
        }
      ]
    },

    date_valeria_dancefloor_a: {
      bg: "dancefloor",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Тиха обітниця", "Quiet Vow"),
          text: L(
            "Коли скрипка на платівці завмирає, я не розмикаю рук, а схиляюся до її скроні. «Поки я поруч, Валеріє Михайлівно, жоден цей такт не зникне в німоті — вам більше не треба нести його самій».",
            "When the recorded violin dies away, I keep my hand steady at her waist and lean near her temple. \"So long as I am here, Valeria Mikhailovna, not a bar of his waltz vanishes—you needn't carry it alone.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Оголена щирість", "Unarmored Warmth"), emote: "💗" } },
          text: L(
            "Вії Валерії здригаються; повільним рухом вона стягує праву чорну рукавичку й притискає теплу оголену долоню просто до моєї руки. На кілька дорогоцінних секунд її чоло беззахисно торкається лацкана мого піджака.",
            "Valeria's lashes tremble; slowly she slips off her right black glove and presses her warm bare palm directly against mine. For three unguarded seconds her forehead rests quietly against my coat lapel."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Ви небезпечний чоловік, докторе Болбочан, — шепоче вона з незвичною, майже сором'язливою півусмішкою. — Ви пробиваєте оборону там, де навіть статут не передбачив вартових».",
            "\"You are a dangerous man, Dr. Bolbochan,\" she murmurs, lifting her head with a rare, luminous half-smile. \"You breach defenses where State regulations never thought to post sentries.\""
          )
        },
        {
          protagMood: L("Ніжний спокій", "Tender Composure"),
          text: L(
            "До самих воріт парку ми йдемо під білим липовим цвітом ніби суворий конвой — але в темній тіні її шинелі її теплі пальці так і не випускають моїх.",
            "All the way back to the park gates we walk beneath drifting linden petals like prisoner and escort—yet hidden in the folds of her dark greatcoat, her bare fingers never leave mine."
          )
        }
      ],
      next: "week_end_step"
    },

    date_valeria_dancefloor_b: {
      bg: "dancefloor",
      music: "valse_noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Аристократична пошана", "Aristocratic Tribute"),
          text: L(
            "На фінальному акорді я легко підтримую її за кінчики пальців і схиляю голову в глибокому салонному поклоні. «Полковник Воронов виховав партнерку королівської грації, громадянко майоре — Київська консерваторія аплодувала б стоячи».",
            "On the closing chord I steady her fingertips and bow low with salon precision. \"Colonel Voronov trained a partner of royal grace, Citizen Major—the Kyiv Conservatory itself would applaud standing.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Світлий сміх", "Unguarded Laughter"), emote: "✨" } },
          speaker: "valeria",
          text: L(
            "Несподівано з її вуст зривається тихий, чистий дівочий сміх, від якого смарагдові очі спалахують живим золотом. «Лестощі старшому офіцеру підлягають конфіскації, Болбочан... але вашу кінематику повороту я занесу в особову справу як зразкову».",
            "An unexpected, clear laugh escapes her lips, lighting golden flecks inside her emerald eyes. \"Flattering a senior officer is confiscable contraband, Bolbochan... though I shall note your rotational kinematics as exemplary.\""
          )
        },
        {
          text: L(
            "Поправляючи темний кашкет, вона ще довго наспівує собі під ніс той самий ленінградський мотив дорогою вздовж вечірньої алеї.",
            "Straightening her dark visor cap, she hums that same Leningrad waltz softly beneath her breath all the way down the lantern-lit avenue."
          )
        }
      ],
      next: "week_end_step"
    },

    date_valeria_dancefloor_c: {
      bg: "dancefloor",
      music: "noir",
      lines: () => [
        {
          stage: { center: { char: "valeria", mood: L("Крижана броня", "Glacial Armor"), emote: "💢" } },
          text: L(
            "Від згадки про Луб'янку Валерія відсмикує руку так різко, наче обпеклася об розжарене залізо. Живе тепло миттєво зникає з її обличчя, змінюючись крижаною маскою коменданта об'єкта.",
            "At the mention of Lubyanka, Valeria wrenches her hand back as though scalded by hot iron. Every trace of warmth vanishes instantly behind the glacial mask of a facility commandant."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Перевірку танцмайданчика завершено, в'язню нуль-чотири-нуль-чотири, — карбує вона сталевим голосом, застібаючи чорну шинель під саме підборіддя. — Кроком руш до житлового корпусу, дистанція два метри».",
            "\"Inspection of the pavilion is concluded, Prisoner Zero-Four-Zero-Four,\" she clips in a voice of rolled steel, fastening her dark greatcoat tight beneath her chin. \"March to quarters—two meters interval.\""
          )
        },
        {
          protagMood: L("Гіркий жаль", "Bitter Regret"),
          text: L(
            "Позаду під липами ще дограє ніжний вальс її батька, але між нами вже знову стоїть глуха бетонна стіна тридцять сьомого року.",
            "Behind us beneath the lindens her father's waltz plays its final bar, while between us the concrete wall of thirty-seven stands taller than before."
          )
        }
      ],
      next: "week_end_step"
    },

    date_valeria_photo_atelier: {
      bg: "photo_atelier",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Камерна спостережливість", "Observant Stillness"),
          text: L(
            "Старе фотоательє майстра Левицького за годинникарським провулком пахне гіпосульфітом, оксамитовими портьєрами й розігрітими лампами. Посеред зали височіє червонодеревна камера з гармошкою та масивним латунним об'єктивом.",
            "Tucked behind Clockmaker Lane, old Master Levitsky's photo atelier smells of fixer salts, heavy velvet drapes, and warm tungsten lamps. Center stage stands a mahogany bellows camera crowned with a gleaming brass lens."
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Протокольна суворість", "Archival Pretext"), emote: "📷" } },
          speaker: "valeria",
          text: L(
            "Стоячи біля мальованого задника з кримськими кипарисами в бездоганному вугільно-чорному кітелі НКВС, Валерія сухо поправляє манжети: «Не будуйте ілюзій, Болбочан — ми тут виключно для оновлення контрольних фотокарток спецобліку».",
            "Standing rigid beside a painted backdrop of Crimean cypresses in her sharp charcoal-black NKVD officer uniform, Valeria tugs her cuffs taut: \"Harbor no illusions, Bolbochan—we are strictly updating archival identification plates.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лагідна іронія", "Gentle Irony"),
          text: L(
            "«Авжеж, громадянко майоре, — погладжую я вуса біля різьбленого горіхового крісла. — Відомо ж, що кожна режимна перепустка вимагає античної колони та плюшевого підлокітника з китицями».",
            "\"Unquestionably, Citizen Major,\" I stroke my mustache beside the carved walnut posing chair. \"Every classified security dossier requires painted Ionic columns and a tasseled plush armrest.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Скам'яніла напруга", "Frozen Rigidity"), emote: "🌑" } },
          text: L(
            "Та коли сивий фотограф пірнає під чорне сукно й просить нас стати ближче перед об'єктивом, Валерія раптом кам'яніє. Під різким світлом софіта її вилиці бліднуть, а погляд стає майже беззахисним.",
            "Yet when the white-haired photographer ducks beneath his black cloth and asks us to stand closer before the brass lens, Valeria freezes solid. Under the bright studio lamp her cheekbones turn chalk-pale."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха уважність", "Protective Quiet"),
          text: L(
            "Відчувши, що за цією скутістю криється не субординація, я непомітно заступаю її плечем від сліпучої лампи й стишую голос: «Валеріє Михайлівно, якщо вам тут незатишно — ми можемо піти цієї ж миті».",
            "Sensing genuine pain rather than rank behind her stiffness, I step subtly to shield her eyes from the harsh lamp and lower my voice: \"Valeria Mikhailovna, if this troubles you, we leave at once.\""
          )
        },
        {
          music: "tender",
          stage: { center: { char: "valeria", mood: L("Вилучена пам'ять", "Confiscated Past"), emote: "🕯️" } },
          speaker: "valeria",
          text: L(
            "Вона невідривно дивиться в темне скло латунного об'єктива й говорить ледь чутно: «У червні тридцять сьомого під час нічного обшуку троє з портфелями вигребли з маминого буфета всі наші сімейні знімки з батьком».",
            "Staring straight into the dark glass eye of the brass lens, she speaks in a hushed voice: \"In June thirty-seven, three men with briefcases emptied my mother's sideboard and seized every family portrait with my father.\""
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Її пальці стискають шов чорної сукняної спідниці. «Навіть із випускного альбому лезом вирізали його обличчя... і від тієї ночі я жодного разу не ставала перед камерою поруч із тим, хто мені дорогий».",
            "Her fingers curl hard against the seam of her dark uniform skirt. \"They even razored his face out of my school graduation album... and since that night, I have never stood in a photograph beside anyone I cared for.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тепла твердість", "Steadfast Warmth"),
          text: L(
            "Під ребрами стискається тихий біль, і я відповідаю рівно й м'яко: «Срібло на папері слухається лише світла, Валеріє. І жоден чужий портфель сьогодні не торкнеться того, що належатиме тільки вам».",
            "A quiet ache tightens behind my ribs, and I answer softly: \"Silver halide obeys only light and truth, Valeria. No briefcase on earth will touch what belongs solely to you today.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Знятий кашкет", "Uncovered Grace"), emote: "✨" } },
          text: L(
            "Повільно піднявши руки, Валерія знімає свій темний формений кашкет НКВС. Тепле ательєрне світло одразу золотить дві важкі сріблясто-русяві коси й відкриває рідкісну лагідність у її смарагдових очах.",
            "Slowly raising both hands, Valeria lifts off her dark NKVD visor cap. Studio lamplight immediately halos the spun-silver sheen of her twin braids and lays bare the quiet vulnerability in her vivid emerald eyes."
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Спалах магнію", "Magnesium Bloom"), emote: "📸" } },
          text: L(
            "На три тихі, невагомі секунди вона приступає так близько, що плече її чорного кітеля тепло торкається мого рукава. Лоток із магнієм шипить і розквітає білою зіркою, навіки карбуючи наші тіні поруч.",
            "For three quiet, suspended seconds she steps close enough that her dark tunic shoulder presses warmly against my sleeve. The magnesium tray hisses and blooms like a white star, sealing our shadows side by side."
          )
        },
        {
          speaker: "valeria",
          stage: { center: { char: "valeria", mood: L("Скарб біля серця", "Guarded Over Her Heart"), emote: "💗" } },
          text: L(
            "За десять хвилин, тримаючи за краї єдиний ще теплий срібно-желатиновий відбиток, вона довго дивиться на нас удвох — а потім дбайливо ховає картку у внутрішню ліву кишеню чорного кітеля просто біля серця.",
            "Ten minutes later, holding the single warm silver-gelatin print tenderly by its edges, she gazes silently at the two of us together—then tucks it deep inside her black tunic's left breast pocket, straight over her heart."
          )
        }
      ],
      choicePrompt: () => L(
        "Під бурштиновим ліхтарем фотоательє Валерія все ще тримає долоню на лівій кишені чорного кітеля, де лежить ваш теплий знімок. Що ви їй скажете?",
        "Beneath the atelier's amber lantern, Valeria stands with her palm still resting over the dark tunic pocket guarding your warm portrait. What do you say to her?"
      ),
      choices: () => [
        {
          label: L(
            "Лагідно торкнутися її зап'ястя біля тієї кишені й тихо сказати, що ви залишитеся поруч у кожному кадрі, який вона захоче зберегти.",
            "Touch her wrist gently above her tunic pocket and tell her quietly you intend to stay beside her in every future frame she keeps."
          ),
          tag: L("Валерія +13💗 | Гідність +4", "Valeria +13💗 | Dignity +4"),
          effects: { affection: { valeria: 13 }, dignity: 4, noRivalry: true },
          next: "date_valeria_photo_atelier_a"
        },
        {
          label: L(
            "Викупити в майстра Левицького скляний негатив і розбити його при ній, щоб у жодному архіві світу не існувало другої копії.",
            "Buy the glass negative from Master Levitsky and shatter it before her eyes so no archive on earth ever holds a second copy."
          ),
          tag: L("Валерія +10💗 | Підозра -5", "Valeria +10💗 | Suspicion -5"),
          effects: { affection: { valeria: 10 }, suspicion: -5, noRivalry: true },
          next: "date_valeria_photo_atelier_b"
        },
        {
          label: L(
            "Безтурботно пожартувати, що без кашкета НКВС вона зовсім як звичайна дівчина й могла б усміхнутися ширше.",
            "Joke carelessly that without her NKVD visor cap she looks like an ordinary girl and ought to have smiled wider."
          ),
          tag: L("Валерія -10💗 | Образа +1", "Valeria -10💗 | Resentment +1"),
          effects: { affection: { valeria: -10 }, resentment: { valeria: 1 }, noRivalry: true },
          next: "date_valeria_photo_atelier_c"
        }
      ]
    },

    date_valeria_photo_atelier_a: {
      bg: "photo_atelier",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Глибока ніжність", "Quiet Devotion"),
          text: L(
            "У напівтемряві за оксамитовою шторою я ледь відчутно накриваю її зап'ястя своєю долонею просто поверх чорного сукна. «Це лише перший знімок у вашому новому альбомі, Валеріє — і з жодного з них я не відступлю».",
            "In the velvet half-shadow behind the curtain, I rest my palm lightly over her wrist where it guards her dark wool pocket. \"Consider this page one of your new album, Valeria—and I won't step out of any frame that follows.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Тремтливе тепло", "Trembling Warmth"), emote: "💓" } },
          text: L(
            "Під моїми пальцями відчутно, як швидко й сильно б'ється її серце крізь щільний кітель. Не відводячи смарагдових очей, вона повертає долоню й на мить міцно переплітає свої холодні пальці з моїми.",
            "Through the crisp black tunic wool beneath our hands, I feel the rapid, fierce beat of her heart. Without looking away, she turns her wrist upward and twines her cool fingers tightly through mine."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Цей примірник переходить на довічне особисте зберігання, Петре Миколайовичу, — шепоче вона майже нечутно. — Без права вилучення за жодним ордером».",
            "\"This single print is hereby placed under lifetime personal custody, Petro Mykolaiovych,\" she whispers softly. \"Exempt from seizure under any warrant ever written.\""
          )
        },
        {
          text: L(
            "Одягнувши кашкет перед виходом у провулок, вона ще раз непомітно притискає лікоть до грудей, немов перевіряючи, чи гріє папір біля ребер.",
            "Setting her visor cap straight before stepping back onto the cobblestones, she presses her elbow lightly to her ribs once more, making sure the silver print still warms her chest."
          )
        }
      ],
      next: "week_end_step"
    },

    date_valeria_photo_atelier_b: {
      bg: "photo_atelier",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Лицарська обачність", "Gallant Discretion"),
          text: L(
            "Поклавши на прилавок кілька рублів за скло, я забираю в старого фотографа вологий негатив і одним точним ударом розколюю його об край залізного відра. «Тепер у всесвіті існує лише один екземпляр — той, що слухає ваш пульс».",
            "Laying extra rubles onto the counter for the plate, I take the damp glass negative from Levitsky and crack it cleanly into the iron scrap pail. \"Now the universe holds exactly one copy—the one listening to your pulse.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Мовчазна вдячність", "Fierce Gratitude"), emote: "✨" } },
          speaker: "valeria",
          text: L(
            "Дивлячись на срібні скалки скла, Валерія повільно видихає тягар, який тримала з моменту спалаху. «Ви робите зразкову контррозвідувальну роботу, докторе Болбочан... я не забуду цього жесту».",
            "Watching the silvered shards gleam inside the bin, Valeria exhales a long breath of pure, unburdened relief. \"Exemplary counter-intelligence tradecraft, Dr. Bolbochan... I shall not forget that gesture.\""
          )
        },
        {
          text: L(
            "Довірливий погляд її зелених очей у дверях ательє важить більше за будь-які гучні зізнання.",
            "The fierce, trusting look in her emerald eyes as we step into the twilight lane speaks louder than any spoken vow."
          )
        }
      ],
      next: "week_end_step"
    },

    date_valeria_photo_atelier_c: {
      bg: "photo_atelier",
      music: "noir",
      lines: () => [
        {
          stage: { center: { char: "valeria", mood: L("Холодна відчуженість", "Shuttered Frost"), emote: "💢" } },
          text: L(
            "Легковажні слова про «звичайну дівчину» вмить гасять м'яке світло в її обличчі. Валерія різко насуває темний кашкет НКВС майже до брів, ховаючи сріблясті коси й будь-який натяк на довіру.",
            "The flippant remark about looking like an 'ordinary girl' extinguishes the gentle light in her face instantly. Valeria pulls her dark NKVD visor cap low over her brow, sealing away every trace of openness."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Знімок вийшов із дефектом експозиції й не підлягає долученню, — крижаним тоном відрізає вона, застібаючи ґудзик кишені. — Повертаємося в зону, в'язню Болбочан».",
            "\"The exposure shows technical defects and has no archival utility,\" she cuts in frostily, buttoning her tunic pocket shut with rigid fingers. \"We return to the compound immediately, Prisoner Bolbochan.\""
          )
        },
        {
          protagMood: L("Запізнілий докір", "Belated Remorse"),
          text: L(
            "Увесь шлях провулком вона карбує крок на три метри попереду, не обернувшись жодного разу.",
            "All the way down Clockmaker Lane she marches three brisk paces ahead, never once glancing back."
          )
        }
      ],
      next: "week_end_step"
    },

    date_valeria_chess_park: {
      bg: "chess_park",
      music: "lab",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Стратегічний спокій", "Strategic Composure"),
          text: L(
            "Під білим куполом паркової шахової альтанки Зарічного-404 сонячні зайчики мерехтять на лакованій дубовій дошці й важких свинцевих фігурах. Навколо шелестять берези, але за нашим столиком панує тиша генерального штабу.",
            "Beneath the white cupola of Zarechny-404's park chess gazebo, dappled afternoon sunlight flickers across a lacquered oak board and weighted lead pieces. Birches rustle outside, yet headquarters silence rules our table."
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Сицилійський виклик", "Sicilian Challenge"), emote: "♟️" } },
          speaker: "valeria",
          text: L(
            "Сівши навпроти у своєму вугільно-чорному мундирі НКВС, Валерія рішуче рухає чорного пішака на «це-п'ять»: «Сицилійський захист, докторе Болбочан. Подивимося, чи витримає ваша київська фізика зустрічний фланговий удар».",
            "Seated crisp across from me in her charcoal-black NKVD officer uniform, Valeria snaps her black c-pawn forward: \"The Sicilian Defense, Dr. Bolbochan. Let us test whether Kyiv theoretical physics survives a flank counterstrike.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Салонна ввічливість", "Salon Courtesy"),
          text: L(
            "«Жорсткий дебют, громадянко майоре, — відповідаю я спокійним виводом коня, підкручуючи кінчик вуса. — Але дозвольте попередити: у моїй лабораторії жоден елемент системи не списують без боротьби».",
            "\"A ruthless opening, Citizen Major,\" I answer, developing my knight calmly with a neat touch to my mustache. \"Fair warning, however: in my laboratory no element of a system is written off cheaply.\""
          )
        },
        {
          music: "tango",
          stage: { center: { char: "valeria", mood: L("Азартний блиск", "Tactical Fire"), emote: "🔥" } },
          text: L(
            "Наступні двадцять ходів перетворюються на гостру, мовчазну дуель під стукіт латунного годинника. Її смарагдові очі звужуються з хижою точністю, коли чорні тури прорізають центр мов артилерійські батареї.",
            "The next twenty moves ignite into a taut, wordless duel paced by the brass chess clock. Her emerald-green eyes narrow with razor precision as her black rooks sweep the open files like artillery batteries."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Проте на тридцятому ході її брова здивовано злітає вгору: замість вигідного розміну з жертвою двох пішаків я проводжу складний обхідний маневр слоном, рятуючи кожну білу фігуру на фланзі.",
            "Yet on move thirty her pale brow arches in genuine surprise: refusing a winning tactical sacrifice that costs two pawns, I weave an intricate bishop retreat that rescues every threatened white piece."
          )
        },
        {
          speaker: "valeria",
          stage: { center: { char: "valeria", mood: L("Щирий подив", "Disarmed Curiosity"), emote: "👀" } },
          text: L(
            "«Чому ви не віддали крайнього пішака за темп, Петре Миколайовичу? — тихо питає вона, схиливши сріблясто-русяву косу над дошкою. — Будь-який московський штабіст пожертвував би трьох, аби прорвати королівський фланг».",
            "\"Why refuse to spend that wing pawn for tempo, Petro Mykolaiovych?\" she asks quietly, tilting one silver-blonde braid above the board. \"Any Moscow staff general would sacrifice three pawns without blinking to breach the kingside.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха принциповість", "Quiet Principle"),
          text: L(
            "«Бо фігури навіть на дереві привчають людину до її звичок, Валеріє Михайлівно, — м'яко кажу я, укріплюючи захист. — Перемога, після якої поле всіяне своїми ж списаними солдатами, мені не смакує».",
            "\"Because habits learned over wood follow a man everywhere, Valeria Mikhailovna,\" I reply gently, fortifying my line. \"A victory that leaves one's own ranks strewn across the field holds little appeal for me.\""
          )
        },
        {
          music: "tender",
          stage: { center: { char: "valeria", mood: L("Спогад із перонів", "Platform Memories"), emote: "🕯️" } },
          text: L(
            "Пальці Валерії завмирають над чорним ферзем, а сувора складка біля її губ раптом теплішає. Вона дивиться крізь різьблені перила альтанки на сонячну доріжку з тихим, майже трепетним подивом.",
            "Valeria's fingers pause above her black queen as the stern line beside her mouth unexpectedly softens. Looking past the gazebo railing into the sunlit birches, her emerald gaze fills with quiet, aching wonder."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Батько вчив мене ендшпілям на вітряних залізничних перонах між переїздами артдивізіонів, — шепоче вона, торкаючись дерев'яного коня на дорожній кишеньковій пам'яті. — І завжди казав те саме: справжній командир повертає батарею додому живою».",
            "\"My father taught me endgames on windy railway platforms between artillery garrison transfers,\" she murmurs, brushing a wooden knight lightly. \"He used to say the exact same thing: a true commander brings every crew home alive.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Ніжна повага", "Softened Wonder"), emote: "💗" } },
          text: L(
            "Коли партія доходить до рівного, кришталево чистого ендшпілю, де в строю стоять майже всі білі пішаки, Валерія не поспішає тиснути на годинник, милуючись ладом на дошці.",
            "As our match glides into a balanced, crystal-clean endgame with nearly my entire pawn phalanx still standing intact, Valeria forgets the ticking clock altogether, studying my formation with unguarded warmth."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Поклавши свого чорного короля на бік на знак почесної нічиєї, вона підводить на мене глибокий смарагдовий погляд: «Здається, у ваш загін я пішла б без вагань, докторе Болбочан».",
            "Tipping her black king sideways to offer an honorable draw, she lifts luminous emerald eyes to mine: \"I think I would serve under your command without a moment's hesitation, Dr. Bolbochan.\""
          )
        }
      ],
      choicePrompt: () => L(
        "Чорний і білий королі лежать поруч посеред шахівниці, а Валерія дивиться на вас із тихою довірою доньки офіцера. Як відповісти на її жест?",
        "Black and white kings rest side by side across the sunlit board while Valeria watches you with an officer's daughter's quiet trust. How do you answer her draw?"
      ),
      choices: () => [
        {
          label: L(
            "Накрити її пальці просто на шахівниці й тихо сказати, що її безпека на цій дошці для вас важливіша за будь-яку партію.",
            "Rest your hand warm over her fingers upon the chessboard and tell her softly that keeping her safe matters more than winning any game."
          ),
          tag: L("Валерія +13💗 | Підозра -4", "Valeria +13💗 | Suspicion -4"),
          effects: { affection: { valeria: 13 }, suspicion: -4, noRivalry: true },
          next: "date_valeria_chess_park_a"
        },
        {
          label: L(
            "Запропонувати розібрати улюблений батьківський етюд на лавці й записати вашу спільну партію у свій блокнот на пам'ять.",
            "Invite her to reconstruct her father's favorite railway endgame study together and record today's match in your pocket notebook."
          ),
          tag: L("Валерія +10💗 | Бімба +4%", "Valeria +10💗 | Bimba +4%"),
          effects: { affection: { valeria: 10 }, bimba: 4, noRivalry: true },
          next: "date_valeria_chess_park_b"
        },
        {
          label: L(
            "Самовдоволено похвалитися, що ви просто піддалися їй у центрі, аби не засмучувати начальство поразкою.",
            "Boast smugly that you went easy on her in the center so you wouldn't bruise an NKVD officer's pride."
          ),
          tag: L("Валерія -10💗 | Образа +1", "Valeria -10💗 | Resentment +1"),
          effects: { affection: { valeria: -10 }, resentment: { valeria: 1 }, noRivalry: true },
          next: "date_valeria_chess_park_c"
        }
      ]
    },

    date_valeria_chess_park_a: {
      bg: "chess_park",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Оберігаюче тепло", "Protective Tenderness"),
          text: L(
            "Не прибираючи фігур, я м'яко накриваю її прохолодні пальці своєю долонею просто поверх дерев'яних клітинок. «А у моїй партії, Валеріє Михайлівно, є одна чорна королева, за яку я не віддам і волосини».",
            "Leaving the wooden kings where they lie, I cover her cool fingers gently with my palm across the checkered squares. \"In my book, Valeria Mikhailovna, there is one black queen I would guard above the entire board.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Багряне збентеження", "Scarlet Composure"), emote: "💓" } },
          speaker: "valeria",
          text: L(
            "Густий рум'янець заливає її щоки над темним стоячим коміром кітеля, але руки вона не забирає. «Це... грубе порушення турнірного регламенту, Петре Миколайовичу, — шепоче вона, ледь помітно стискаючи мої пальці у відповідь».",
            "A vivid rose blush climbs above the crisp dark collar of her tunic, yet she does not draw her hand away. \"That... violates every tournament statute, Petro Mykolaiovych,\" she whispers, her fingers curling gently back against mine."
          )
        },
        {
          text: L(
            "Вітер струшує на шахівницю березовий пилок, поки ми ще цілу хвилину сидимо мовчки в золотій тіні альтанки.",
            "Birch pollen drifts across the lacquered squares while we sit together for a long, unhurried minute inside the sunlit gazebo."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Складаючи фігури в дубову скриньку, вона тихо додає, що наступної неділі право першого ходу залишається за мною.",
            "Packing the weighted pieces neatly into their oak box, she murmurs that next Sunday white's opening move belongs to me."
          )
        }
      ],
      next: "week_end_step"
    },

    date_valeria_chess_park_b: {
      bg: "chess_park",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Інтелектуальне партнерство", "Kindred Minds"),
          text: L(
            "Діставши з нагрудної кишені авторучку й записник, я охайно виводжу нотацію нашої нічиєї. «А тепер покажіть мені той самий туровий етюд полковника Воронова з вітебського перону — я хочу вивчити його з перших уст».",
            "Uncapping my fountain pen over my pocket notebook, I transcribe our game cleanly. \"Now show me Colonel Voronov's rook study from the Vitebsk platform—I should be honored to learn it firsthand.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Сяюче натхнення", "Radiant Focus"), emote: "✨" } },
          speaker: "valeria",
          text: L(
            "Очі Валерії засвічуються живою гордістю; схилившись плечем до мого плеча, вона швидко розставляє чотири фігури на кутку дошки. «Дивіться уважно на сьому горизонталь, докторе — батько називав цей хід тихим залпом».",
            "Valeria's emerald eyes light with quiet filial pride; leaning shoulder to shoulder beside me, she sets four pieces briskly on the corner files. \"Watch the seventh rank closely, Doctor—Father called this move the silent salvo.\""
          )
        },
        {
          text: L(
            "До самого вечірнього дзвону ми розбираємо старі гарнізонні комбінації, немов давні союзники за однією картою.",
            "Until the evening park bell rings, we trade old garrison endgames side by side like lifelong allies over a shared map."
          )
        }
      ],
      next: "week_end_step"
    },

    date_valeria_chess_park_c: {
      bg: "chess_park",
      music: "noir",
      lines: () => [
        {
          stage: { center: { char: "valeria", mood: L("Крижана зневага", "Icy Scorn"), emote: "💢" } },
          text: L(
            "Слова про «піддавки» б'ють по її гордості сильніше за ляпас. Валерія одним різким рухом змітає чорні фігури в дерев'яну коробку й із сухим клацанням защіпає мідний гачок.",
            "Claiming I threw the center strikes her officer's pride harder than an insult. With one crisp sweep Valeria clears the black pieces into the wooden box and snaps the brass latch shut."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Подачок від піднаглядного контингенту я не потребую, в'язню Болбочан, — холодно карбує вона, підводячись на повен зріст у чорному кітелі. — Прогулянку припинено достроково».",
            "\"I neither solicit nor tolerate charity from supervised detainees, Prisoner Bolbochan,\" she clips icily, rising straight in her dark tunic. \"Recreational privilege is terminated ahead of schedule.\""
          )
        },
        {
          protagMood: L("Прикрий прорахунок", "Costly Blunder"),
          text: L(
            "На сонячній лавці лишається тільки зіпсований вечір, якого не виправить жоден гамбіт.",
            "Only an empty sunlit bench remains behind us—a positional blunder no clever gambit can undo."
          )
        }
      ],
      next: "week_end_step"
    },

    date_valeria_shooting_gallery: {
      bg: "shooting_gallery",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Недільний гумор", "Sunday Amusement"),
          text: L(
            "Павільйон тиру біля Будинку культури Зарічного-404 гуде веселим недільним гамором, запахом збройового мастила й солодкого грушевого сиропу з сусіднього сатуратора. За прилавком виблискують ряди фарбованих бляшаних фігурок.",
            "The shooting gallery pavilion beside Zarechny-404's Dom Kultury hums with Sunday chatter, gun oil, and sweet pear syrup drifting from the soda cart. Behind the scarred wooden counter gleam rows of painted tin targets."
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Ревізія балістики", "Ballistic Audit"), emote: "🎯" } },
          speaker: "valeria",
          text: L(
            "Підійшовши до бар'єра у своєму приталеному вугільно-чорному кітелі НКВС, Валерія критично зважує в руках потерту пневматичну гвинтівку: «Подивимося, Болбочан, наскільки збиті мушки в цьому цивільному балагані».",
            "Stepping up to the counter in her tailored charcoal-black NKVD officer tunic, Valeria hefts a scuffed air rifle with brisk disdain: \"Let us inspect just how badly misaligned the sights are in this civilian carnival, Bolbochan.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Незворушний захват", "Deadpan Admiration"),
          text: L(
            "«Благаю змилуватися над бляшаними зайцями, громадянко майоре, — серйозно кажу я, спираючись ліктем на прилавок. — Вони ж навіть не підписували протоколу допиту».",
            "\"Have mercy upon the tin hares, Citizen Major,\" I murmur gravely, leaning one elbow against the counter. \"None of them have even signed an interrogation protocol yet.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Снайперська холоднокровність", "Deadeye Precision"), emote: "⚡" } },
          text: L(
            "Не кліпнувши жодного разу своїми яскравими смарагдовими очима, Валерія прикладає ложе до чорного погона — і за двадцять секунд десять чітких пострілів поспіль із дзвінким «дзінь!» зрізають усі десять мішеней до одної.",
            "Without blinking her vivid emerald-green eyes once, Valeria seats the stock smoothly against her dark shoulder strap—and in twenty crisp seconds ten shots ring ten tin targets flat in unbroken succession."
          )
        },
        {
          text: L(
            "Пів павільйону замовкає з роззявленими ротами, а вусатий дідусь-тирник шанобливо ойкає й урочисто виставляє перед грізним майором держбезпеки головний приз — крихітного плюшевого ведмедика з блакитним бантиком.",
            "Half the pavilion falls dead silent in awe, and the mustachioed booth keeper beams respectfully before presenting State Security's fiercest major with first prize: a tiny plush teddy bear wearing a sky-blue ribbon."
          )
        },
        {
          music: "tender",
          stage: { center: { char: "valeria", mood: L("Пурпурова паніка", "Crimson Ambush"), emote: "🧸" } },
          text: L(
            "Бойова витримка Валерії розсипається за одну мить. Від підборіддя до самих кінчиків вух під сріблясто-русявими косами спалахує густий пурпуровий рум'янець, коли пухнастий звір опиняється в її долонях.",
            "Valeria's iron composure shatters in half a heartbeat. A spectacular crimson tide surges from above her black collar clear to her ears beneath her silver-blonde braids as the tiny fuzzy bear lands between her palms."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Ц-це... необлікована м'яка продукція без інвентарного штампа! — затинаючись, бурмоче вона й похапцем ховає ведмедика в долоні біля чорного кітеля. — Я вилучаю його як підозрілу контрабанду до з'ясування!»",
            "\"Th-this is... uninventoried textile merchandise lacking a municipal stamp!\" she stammers, cradling the tiny bear defensively against her black tunic. \"I am impounding it as unnumbered contraband pending review!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Абсолютна серйозність", "Heroic Straight Face"),
          text: L(
            "Утримуючи найсерйозніше обличчя в історії Київського університету, я ставлю перед нею дві високі грановані склянки холодної пінистої газировки «Дюшес». «Суспільство врятовано від плюшевої загрози, Валеріє Михайлівно — час промочити горло».",
            "Maintaining the straightest face in Kyiv academic history, I set two tall faceted glasses of frothy golden pear *gazirovka* beside her elbow. \"The Republic stands saved from plush subversion, Valeria Mikhailovna—refreshments are in order.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Бульбашки «Дюшесу»", "Sparkling Truce"), emote: "🥂" } },
          text: L(
            "Скоса зиркнувши, чи я бува не сміюся, Валерія однією рукою все ще бережно притримує «конфіскованого» ведмедика біля пояса, а другою бере прохолодну склянку й тихо цокається об моє скло.",
            "Darting one sidelong emerald glance to verify I am not laughing at her, Valeria keeps the 'impounded' little bear tucked gently against her waist with one hand and clinks her bubbling glass softly against mine."
          )
        },
        {
          text: L(
            "Шипучі бульбашки грушевого сиропу лоскочуть їй ніс, і вперше за весь тиждень кутики її губ мимоволі здригаються в живій, зовсім юній усмішці двадцятишестирічної дівчини.",
            "Effervescent pear bubbles tickle the tip of her nose, and for the first afternoon all week the corners of her mouth curve into the unguarded, radiant smile of a twenty-six-year-old young woman."
          )
        },
        {
          speaker: "valeria",
          stage: { center: { char: "valeria", mood: L("Таємна ніжність", "Secret Softness"), emote: "💗" } },
          text: L(
            "«Тільки спробуйте бовкнути в шарашці про цього звіра, Болбочан, — тихо шепоче вона над склянкою, поправляючи ведмедикові блакитний бантик мізинцем. — Хоча... грушевий сироп сьогодні справді непоганий».",
            "\"Breathe one syllable inside the sharashka about this bear, Bolbochan, and you draw night shifts,\" she murmurs over her glass, straightening the bear's blue bow delicately with her pinky. \"Though... the pear soda is unexpectedly good.\""
          )
        }
      ],
      choicePrompt: () => L(
        "Валерія допиває пінистий «Дюшес», крадькома погладжуючи плюшеве вушко «конфіскованого» ведмедика біля чорного кітеля. Що ви зробите?",
        "Valeria sips her frothy pear gazirovka while secretly smoothing the tiny plush bear's ear against her dark officer tunic. How do you play the moment?"
      ),
      choices: () => [
        {
          label: L(
            "Взяти гвинтівку самому, вибити для неї ще крихітну бляшану зірочку й приколоти ведмедикові на бантик як їхню спільну нагороду.",
            "Step up to the rifle yourself, win a tiny tin star charm, and pin it gently onto her bear's ribbon so he carries part of you home."
          ),
          tag: L("Валерія +13💗 | Рублі -2 | Гідність +4", "Valeria +13💗 | Rubles -2 | Dignity +4"),
          effects: { affection: { valeria: 13 }, rubles: -2, dignity: 4, noRivalry: true },
          next: "date_valeria_shooting_gallery_a"
        },
        {
          label: L(
            "Урочисто скласти на паперовій серветці жартівливий «Акт приймання плюшевого речового доказу № 1» за двома підписами.",
            "Draft a deadpan 'Protocol of Plush Evidence Custody No. 1' on a soda napkin with space for both your signatures."
          ),
          tag: L("Валерія +10💗 | Підозра -4", "Valeria +10💗 | Suspicion -4"),
          effects: { affection: { valeria: 10 }, suspicion: -4, noRivalry: true },
          next: "date_valeria_shooting_gallery_b"
        },
        {
          label: L(
            "Голосно розсміятися при тирнику, що грізний майор НКВС червоніє через дитячу іграшку.",
            "Laugh out loud in front of the booth keeper about a fearsome NKVD major blushing over a child's toy."
          ),
          tag: L("Валерія -10💗 | Образа +1", "Valeria -10💗 | Resentment +1"),
          effects: { affection: { valeria: -10 }, resentment: { valeria: 1 }, noRivalry: true },
          next: "date_valeria_shooting_gallery_c"
        }
      ]
    },

    date_valeria_shooting_gallery_a: {
      bg: "shooting_gallery",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Галантна влучність", "Chivalrous Marksmanship"),
          text: L(
            "Поклавши на прилавок два рублі за три кулі, я роблю поправку на криву мушку за законами балістики й збиваю підвішену на нитці маленьку латунну зірочку. «Негоже затриманому ведмедеві сидіти у вашому кабінеті без знаків розрізнення».",
            "Sliding two rubles across the counter for three pellets, I compensate mentally for the bent front sight and clip a tiny brass star charm off its string. \"An impounded bear sitting in your quarters deserves proper insignia.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Розчулений погляд", "Touched Stillness"), emote: "💗" } },
          text: L(
            "Коли мої пальці обережно защіпають зірочку на блакитному бантику просто в її долонях, наші руки торкаються, і подих Валерії раптом перехоплює. Вона дивиться на маленьку іграшку так, наче їй вперше за багато років подарували свято.",
            "As my fingers pin the tiny star onto the bear's blue ribbon right inside her cupped hands, our knuckles brush warm and Valeria's breath catches. She gazes down at the plush keepsake as though handed back a stolen piece of youth."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Ви нестерпний джентльмен, Петре Миколайовичу, — шепоче вона, обережно ховаючи ведмедика із зірочкою у глибоку кишеню чорної шинелі. — Доведеться виділити йому почесне місце на моїй книжковій полиці».",
            "\"You are an incorrigible gentleman, Petro Mykolaiovych,\" she whispers softly, slipping the decorated little bear safely inside her dark greatcoat pocket. \"I suppose he merits a permanent post on my private bookshelf.\""
          )
        },
        {
          text: L(
            "Допиваючи солодкий «Дюшес» на сходах Будинку культури, вона йде поруч так близько, що рукав її кітеля не відривається від мого ліктя.",
            "Finishing our sparkling pear sodas down the Dom Kultury steps, she walks close enough beside me that her dark sleeve brushes my elbow every step home."
          )
        }
      ],
      next: "week_end_step"
    },

    date_valeria_shooting_gallery_b: {
      bg: "shooting_gallery",
      music: "jazz",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Бюрократичний шарм", "Bureaucratic Wit"),
          text: L(
            "Витягнувши перо, я каліграфічно виводжу на сухій серветці біля склянок «Протокол вилучення плюшевого об'єкта: вуха м'які — два, ніс ґудзиковий — один». Простягаю їй ручку для резолюції.",
            "Uncapping my pen, I inscribe a neat soda napkin beside our glasses: 'Custody Protocol—ears, plush, two; nose, button, one; ribbon, sky-blue.' Gravely I pass her the pen for counter-signature."
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Веселий спалах", "Sparkling Mirth"), emote: "✨" } },
          speaker: "valeria",
          text: L(
            "Валерія пирскає щирим сміхом у кулак, але негайно ставить розгонистий підпис «Затверджую: майор Воронова» внизу серветки. «Дивіться, Болбочан — тепер ви офіційний свідок, і ми зв'язані спільною таємницею!»",
            "Valeria stifles a genuine burst of laughter behind her gloved knuckles, then flourishes 'Approved: Major Voronova' across the bottom margin. \"Careful, Bolbochan—that makes you a co-signatory bound to lifelong secrecy!\""
          )
        },
        {
          text: L(
            "Склавши жартівливий «акт» навпіл разом із ведмедиком, вона повертається алеєю в напрочуд легкому, світлому гуморі.",
            "Folding the napkin protocol neatly alongside the tiny bear, she strolls back down the park lane in radiant, unburdened spirits."
          )
        }
      ],
      next: "week_end_step"
    },

    date_valeria_shooting_gallery_c: {
      bg: "shooting_gallery",
      music: "noir",
      lines: () => [
        {
          stage: { center: { char: "valeria", mood: L("Уражена гідність", "Wounded Pride"), emote: "💢" } },
          text: L(
            "Публічний сміх миттєво стирає рум'янець із її щік, залишаючи лише крижану блідість. Валерія мовчки кладе плюшевого ведмедика назад на прилавок перед зніяковілим старим тирником.",
            "Public laughter drains every trace of warm color from her cheeks, leaving cold marble behind. Silently Valeria sets the tiny plush bear straight back onto the wooden counter before the startled booth keeper."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Залиште приз піонерам, громадянине, — сухо кидає вона через плече, навіть не доторкнувшись до склянки з газировкою. — В'язню Болбочан, на вихід. Недільний ліміт вичерпано».",
            "\"Save the prize for the Young Pioneers, citizen,\" she remarks crisply without touching her glass of pear soda again. \"Prisoner Bolbochan—outside at once. Sunday recreation is over.\""
          )
        },
        {
          protagMood: L("Гірка провина", "Stinging Regret"),
          text: L(
            "Дві повні склянки золотистого «Дюшесу» так і лишаються вичахати на прилавку позаду її прямих чорних плечей.",
            "Two untouched glasses of golden pear soda stay fizzing alone on the counter behind her rigid dark shoulders."
          )
        }
      ],
      next: "week_end_step"
    },

    date_valeria_kalyna_sunset: {
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      note: "ukrainian_kalyna",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Весняне зачарування", "Vernal Reverence"),
          text: L(
            "За старим монастирським муром Зарічного-404 травневий захід сонця плавить озерну гладінь у червоне золото. Над самою водою схиляються крислаті кущі калини, вкриті сніжно-білим мереживом весняного цвіту.",
            "Beyond Zarechny-404's old monastery wall, the May sunset melts the lake into burnished gold. Overhanging the quiet water, wild *kalyna* viburnum boughs bend low beneath snowy-white clusters of spring blossom."
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Тихий берег", "Shoreline Hush"), emote: "🌿" } },
          text: L(
            "На низькій дерев'яній лаві під білим гіллям я розстеляю чистий лляний рушник із червоно-чорною київською вишивкою й наливаю з термоса дві склянки пахучого гарячого чаю з чебрецем.",
            "Across a weathered wooden bench beneath the white blossoms, I spread an embroidered red-and-black Kyiv linen *rushnyk* and pour two steaming glasses of fragrant wild-thyme tea."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Валерія підходить повільно у своїй вугільно-чорній офіцерській формі НКВС, знімаючи кашкет і кладучи його край вишитого полотна. «Тут навіть вітру з вишок не чути, Петре Миколайовичу... наче інша земля».",
            "Valeria approaches unhurriedly in her charcoal-black NKVD officer uniform, lifting off her visor cap to set it gently beside the embroidered cloth. \"You cannot even hear the perimeter watchtowers here, Petro Mykolaiovych... like another world.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха гостинність", "Quiet Hospitality"),
          text: L(
            "«В Україні кажуть, громадянко майоре, що під білим калиновим цвітом не чинні жодні казенні циркуляри, — м'яко мовлю я, подаючи їй склянку в підскляннику. — Сьогодні тут лише чай, озеро й травневий вечір».",
            "\"In Ukraine they say no bureaucratic decree holds jurisdiction beneath blooming *kalyna*, Citizen Major,\" I say gently, passing her a warm tea glass in its silver holder. \"Tonight there is only tea, water, and May twilight.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Розстебнутий гачок", "Unfastened Armor"), emote: "✨" } },
          text: L(
            "Теплий озерний легіт ворушить пасма біля її сріблясто-русявих кіс; після короткого вагання Валерія піднімає пальці й розстібає тугий верхній гачок свого темного стоячого коміра. Вона глибоко, вільно вдихає солодкий медово-гіркий дух калини.",
            "A warm lake breeze stirs loose wisps beside her twin silver-blonde braids; pausing a moment, Valeria raises her fingers and unfastens the tight top hook of her dark standing collar. She inhales the honey-bitter blossom air deeply."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Моя бабуся під Полтавою вишивала майже такі самі кетяги на рушниках, — задумливо каже вона, проводячи кінчиком пальця по червоній нитці край склянки. — Батько возив один її рушник у польовій валізі через усі гарнізони».",
            "\"My grandmother near Poltava stitched clusters almost identical to these,\" she murmurs wistfully, tracing the red embroidery thread beside her steaming glass. \"Father carried one of her *rushnyky* inside his campaign trunk to every garrison.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибоке розуміння", "Deep Kinship"),
          text: L(
            "«Тоді ви знаєте, Валеріє, чому калина цвіте таким чистим білим вогнем перед тим, як дати гірку осінню ягоду, — тихо відповідаю я. — Коріння пам'ятає дім довше, ніж тривають будь-які імперії».",
            "\"Then you know why the *kalyna* blooms in such fierce white fire before bearing autumn's bitter berry, Valeria,\" I answer softly. \"Roots remember home far longer than empires endure.\""
          )
        },
        {
          music: "tender",
          cg: "cg_kalyna_sunset_date",
          stage: { center: { char: "valeria", mood: L("Золотий захід", "Golden Sunset"), emote: "🌅" } },
          text: L(
            "Сонце торкається далекого соснового берега, запалюючи золоті іскри в її яскравих смарагдових очах, доки білі пелюстки калини невагомо осипаються на чорне сукно її рукавів і гарячу пару над чаєм.",
            "The sinking sun touches the far pine ridge, kindling golden sparks inside her vivid emerald-green eyes while snowy *kalyna* petals drift weightlessly onto her black tunic sleeves and our rising tea steam."
          )
        },
        {
          cg: "cg_kalyna_sunset_date",
          stage: { center: { char: "valeria", mood: L("Долоня в долоні", "Hand Inside Yours"), emote: "💗" } },
          text: L(
            "Поставивши склянку на вишитий край рушника, Валерія повільно простягає оголену руку вздовж лави й вкладає свої теплі, тонкі пальці просто в мою розкриту долоню.",
            "Setting her glass down beside the embroidered border, Valeria slowly slides her bare hand across the weathered bench and rests her warm, slender fingers directly inside my open palm."
          )
        },
        {
          cg: "cg_kalyna_sunset_date",
          speaker: "valeria",
          text: L(
            "«Знаєте, Петре... — шепоче вона ледь чутно, не зводячи з мене беззахисного зеленого погляду. — Здається, це перший вечір від літа тридцять сьомого року, коли я не стою на варті проти всього світу».",
            "\"Do you know something, Petro...\" she whispers barely above the lapping water, holding my gaze with unguarded emerald clarity. \"I think this is the first evening since the summer of thirty-seven that I am not standing guard against the entire world.\""
          )
        },
        {
          protagMood: L("Бережна тиша", "Reverent Stillness"),
          text: L(
            "Озерна хвиля тихо хлюпає об каміння біля наших ніг, а її плече в розстебнутому біля шиї чорному кітелі довірливо схиляється до мого плеча під білим шатром калини.",
            "Small golden ripples hush against the shoreline stones at our boots while her dark-clad shoulder leans trustingly into mine beneath the snowy canopy of blossoms."
          )
        }
      ],
      choicePrompt: () => L(
        "Під білим калиновим цвітом і золотим вечірнім небом пальці Валерії довірливо спочивають у вашій долоні. Що ви скажете їй у цю тиху мить?",
        "Beneath snowy kalyna blossoms and the burnished gold lake sky, Valeria's fingers rest trustingly inside your palm. How do you answer her quiet confession?"
      ),
      choices: () => [
        {
          label: L(
            "Зняти білу пелюстку калини з її сріблястої коси, піднести її пальці до губ і пообіцяти, що поруч із вами вона завжди матиме тихий берег.",
            "Brush a white kalyna petal gently from her silver braid, touch her knuckles to your lips, and promise she will always have safe harbor beside you."
          ),
          tag: L("Валерія +13💗 | Підозра -5 | Гідність +4", "Valeria +13💗 | Suspicion -5 | Dignity +4"),
          effects: { affection: { valeria: 13 }, suspicion: -5, dignity: 4, noRivalry: true },
          next: "date_valeria_kalyna_sunset_a"
        },
        {
          label: L(
            "Заспівати їй півголосом куплет старої української вечірньої пісні, яку знала її полтавська бабуся, стискаючи її теплу долоню.",
            "Hum a quiet verse of the old Ukrainian evening song her Poltava grandmother would have known while holding her warm hand steady."
          ),
          tag: L("Валерія +10💗 | Гідність +5", "Valeria +10💗 | Dignity +5"),
          effects: { affection: { valeria: 10 }, dignity: 5, noRivalry: true },
          next: "date_valeria_kalyna_sunset_b"
        },
        {
          label: L(
            "Цинічно зауважити, що завтра вранці вона все одно застібне комір і знову стане тюремницею.",
            "Remark cynically that tomorrow morning she will hook her collar shut and go right back to being your jailer anyway."
          ),
          tag: L("Валерія -10💗 | Образа +1", "Valeria -10💗 | Resentment +1"),
          effects: { affection: { valeria: -10 }, resentment: { valeria: 1 }, noRivalry: true },
          next: "date_valeria_kalyna_sunset_c"
        }
      ]
    },

    date_valeria_kalyna_sunset_a: {
      bg: "kalyna_lake_sunset",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Ніжна присяга", "Tender Vow"),
          text: L(
            "Вільними пальцями я обережно знімаю невагому білу пелюстку з її сріблясто-русявої коси й ледь відчутно торкаюся губами тепла її руки. «Відпочивайте з варти, Валеріє. Тепер цей берег я триматиму для вас».",
            "With my free hand I lift a weightless white blossom petal from her silver-blonde braid and press my lips softly to her warm knuckles. \"Stand down from watch, Valeria. From tonight on, I keep this shore safe for you.\""
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Сяюча беззахисність", "Luminous Surrender"), emote: "💓" } },
          text: L(
            "По її щоці повільно скочується одна тиха, прозора сльоза, в якій відбивається вечірнє золото озера — але на губах розквітає світла, звільнена усмішка. Вона повертає обличчя й тулиться щокою до моєї долоні.",
            "A single clear tear catching the lake's sunset gold slips quietly down her cheek, even as a radiant, unburdened smile parts her lips. Turning her head slightly, she rests her warm cheek into my palm."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Я ловлю вас на слові, Петре Миколайовичу, — шепоче вона з заплющеними очима, дихаючи медовим вітром. — Не смійте залишати цей пост».",
            "\"I hold you to that oath, Petro Mykolaiovych,\" she whispers with eyes softly closed against the blossom-scented breeze. \"Do not dare abandon this post.\""
          )
        },
        {
          text: L(
            "Перша вечірня зоря сходить над монастирським плесом, а ми ще довго сидимо рука в руці над вишитим рушником, доки сутінки не огортають білу калину.",
            "The first evening star rises above the monastery water while we sit hand in hand beside the embroidered *rushnyk* until soft violet dusk enfolds the blooming *kalyna*."
          )
        }
      ],
      next: "week_end_step"
    },

    date_valeria_kalyna_sunset_b: {
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Тиха пісня", "Hushed Melody"),
          text: L(
            "Лагідно стискаючи її пальці у своїй долоні, я стиха заводжу стару наддніпрянську мелодію про місячну ніч і зоряне небо над тихим гаєм. Голос лягає рівно поверх плескоту вечірньої води.",
            "Holding her slender fingers warm inside mine, I softly hum the old Dnieper evening melody of starlit skies and silver water. My low baritone settles gently across the hush of the lake."
          )
        },
        {
          stage: { center: { char: "valeria", mood: L("Тиха гармонія", "Hushed Harmony"), emote: "✨" } },
          speaker: "valeria",
          text: L(
            "На другому рядку Валерія несподівано підхоплює мотив чистим, високим сопрано — тихо й безпомилково вимовляючи українські слова з дитячої пам'яті. Її смарагдові очі світяться глибоким спокоєм.",
            "On the second line Valeria unexpectedly joins in with a pure, hushed soprano—pronouncing the old Ukrainian lyrics effortlessly from childhood memory. Deep, quiet peace shimmers inside her emerald eyes."
          )
        },
        {
          text: L(
            "Коли пісня тане над темніючим озером, вона дбайливо згортає мій рушник, обіцяючи берегти вечір під калиною як наш власний пароль.",
            "When the final note fades across the darkening water, she helps fold my *rushnyk* with reverent care, keeping this evening beneath the *kalyna* as our unspoken password."
          )
        }
      ],
      next: "week_end_step"
    },

    date_valeria_kalyna_sunset_c: {
      bg: "kalyna_lake_sunset",
      music: "noir",
      lines: () => [
        {
          stage: { center: { char: "valeria", mood: L("Застібнутий комір", "Hooked Collar"), emote: "💢" } },
          text: L(
            "Пальці Валерії вмить холонуть і вислизають із моєї руки. Тремтким, але різким рухом вона защіпає металевий гачок темного коміра під саме горло й бере кашкет із лави.",
            "Valeria's fingers turn ice-cold at once and slip out of my grasp. With one sharp motion she hooks the dark collar of her tunic shut beneath her throat and snatches up her visor cap."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Дякую за своєчасне нагадування про статут, в'язню Болбочан, — глухо мовить вона, відвертаючись від золотого озера. — Більше такої необачності я собі не дозволю».",
            "\"Thank you for the timely reminder of regulations, Prisoner Bolbochan,\" she says hollowly, turning her back upon the golden water. \"I shall not repeat tonight's lapse in judgment.\""
          )
        },
        {
          protagMood: L("Гіркий попіл", "Ashen Regret"),
          text: L(
            "Білі пелюстки калини падають у недопитий чай, який раптом здається гірким і зовсім холодним.",
            "White *kalyna* petals drift onto two half-finished glasses of tea that suddenly taste bitter and cold."
          )
        }
      ],
      next: "week_end_step"
    }
  });
})();
