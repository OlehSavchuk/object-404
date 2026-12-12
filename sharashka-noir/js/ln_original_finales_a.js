(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  if (window.STORY_UK) {
    [
      "finale_valeria_1",
      "finale_valeria_2",
      "finale_sofiya_1",
      "finale_sofiya_2",
      "finale_darya_1",
      "finale_darya_2"
    ].forEach((k) => delete window.STORY_UK[k]);
  }

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // ROUTE 1: MAJOR VALERIA VORONOVA — 28-BEAT BILINGUAL FINALE (14 + 14)
    // =========================================================================
    finale_valeria_1: {
      chapter: () =>
        L(
          "ЛИПЕНЬ 1944 • ФІНАЛ ВАЛЕРІЇ • АКТ ПЕРШИЙ: ПРОТОКОЛ ВЗАЄМНОЇ ВТЕЧІ",
          "JULY 1944 • VALERIA FINALE • ACT I: PROTOCOL OF MUTUAL DEFECTION"
        ),
      bg: "office",
      music: "tango",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Передсвітанкова зібраність", "Pre-Dawn Composure"),
          text: L(
            "Сьоме липня тисяча дев'ятсот сорок четвертого року — сизий світанок одразу після купальських багать над Чусовою. Теплий літній дощ дрібно й невтомно вистукує по високих готичних шибках кабінету начальниці режиму, змиваючи нічну кіптяву з монастирських карнизів. Важкий чавунний сейф у кутку стоїть навстіж відчинений, а за охололим латунним самоваром у тіні книжкової шафи вже туго стягнуті ременями дві дорожні шкіряні валізи.",
            "July 7th, 1944—ash-blue daybreak in the quiet hours after Ivana Kupala's river bonfires died into mist. Warm summer rain taps steadily against the tall Gothic panes of the security overseer's office, washing night soot from the monastery eaves. In the corner her heavy cast-iron safe stands wide open, while behind the cooling brass samovar two travelling leather valises already sit buckled tight."
          )
        },
        {
          stage: {
            center: {
              char: "valeria",
              mood: L("Відчинений сейф і багряна шифровка", "Open Safe & Trembling Cipher"),
              emote: "❗"
            }
          },
          text: L(
            "Перед розчахнутими дверцятами сейфа непорушно стоїть майор держбезпеки Валерія Воронова — востаннє, на одну-єдину передсвітанкову годину, застебнута на всі срібні ґудзики бездоганного вугільно-чорного кітеля НКВС. Дві тугі сріблясто-русяві коси виблискують під бурштиновим світлом настільної лампи, а живі смарагдово-зелені очі прикуті до багряного аркуша московської шифровки, що ледь помітно тремтить у її замшевій рукавичці.",
            "Before the open iron door stands State Security Major Valeria Voronova—buttoned for one final pre-dawn hour into every silver clasp of her razor-sharp dark charcoal-black NKVD officer uniform. Her twin silver-blonde braids gleam beneath the amber desk lamp, and her vivid emerald-green eyes stay fixed on a crimson Moscow cipher trembling faintly in her gloved hand."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київська витримка", "Kyiv Equanimity"),
          text: L(
            "Я безшумно причиняю важкі дубові двері на мідну защіпку, струшую краплі теплої липневої зливи з рукава й спокійно розгладжую вуса: «Коли майор Воронова залишає секретний сейф незамкненим о четвертій ранку, це означає одне з двох: або Москва нарешті капітулювала перед здоровим глуздом, або до світанку в нас із вами лишилося рівно двадцять хвилин».",
            "I close the heavy oak door quietly onto its brass latch, brush warm July raindrops from my cuff, and smooth my mustache with measured calm. \"When Major Voronova leaves her classified safe unlatched at four in the morning, either Moscow has finally capitulated to common sense—or the two of us have twenty minutes left before daybreak.\""
          )
        },
        {
          speaker: "valeria",
          stage: {
            center: {
              char: "valeria",
              mood: L("Крижана зібраність на межі", "Brittle Iron Control"),
              emote: "📄"
            }
          },
          text: L(
            "Вона повільно обертається до мене всім корпусом; голос тримається рівно лише силою багаторічної офіцерської виучки, хоча багряний урядовий бланк сухо шелестить між її пальцями: «Вісімнадцять хвилин, якщо бути точною, Петре. Академік Крутов переконав особистий секретаріат Берії провести хімічну експертизу жовтневого попелу з димаря моєї кахляної грубки».",
            "She turns slowly to face me; sheer years of officer discipline keep her voice level even as the crimson government sheet rustles between her fingers. \"Eighteen minutes, to be exact, Petro. Academician Krutov convinced Beria's personal secretariat to run a chemical forensic audit on the October furnace ash swept from my tile stove.\""
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«Московські графологи відновили необгорілі кутики трьох агентурних донесень і звірили мій червоний олівець на кутових резолюціях зі спаленими доносами проти тебе й усієї твоєї лабораторії. Опівночі зі Свердловська вже вийшов спецвагон трибуналу: на світанку заарештують нас обох за п'ятдесят восьмою статтею, а „Бімбу-1“ вивезуть до Москви на броньованих платформах».",
            "\"Moscow handwriting examiners recovered unburned corners from three informant reports and matched my red-pencil initials to the burned denunciations shielding you and your entire laboratory. A special tribunal car left Sverdlovsk at midnight—at dawn an arrest squad takes *both* of us under Article 58 while extracting Bimba-1 to Moscow on armored flatcars.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Полковницький спокій", "Colonel's Calm"),
          text: L(
            "Я підходжу впритул до її письмового столу й неквапом кладу латунну логарифмічну лінійку поруч із тихим самоваром: «Нехай приганяють хоч десять броньованих платформ і кар'єрні кувалди на додачу, Валеріє. Від учорашнього купальського вечора „Бімба-1“ навічно замкнена ортогональною поліноміальною матрицею мого вчителя — замученого в таборах київського академіка Михайла Кравчука».",
            "I step calmly to her writing desk and lay my brass slide rule beside the quiet samovar. \"Let them bring ten armored flatcars and quarry sledgehammers to match, Valeria. Since last night's Kupala vigil, Bimba-1 stands permanently locked behind the orthogonal polynomial matrix of my martyred Kyiv mentor, Academician Mykhailo Kravchuk.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Вірність учителеві", "Fidelity to Kyiv"),
          text: L(
            "«Кожна резонансна гармоніка активної зони математично прив'язана до точних географічних координат, висоти хреста і кривини барокових ярусів Софійської дзвіниці в Києві. Без мого живого фазового ключа вся беріївська комісія може гатити по циліндру кувалдами до Другого пришестя — і не видобуде нічого грізнішого за літепло для дитячої купелі».",
            "\"Every resonance harmonic inside that core is mathematically keyed to the exact coordinates, spire height, and baroque arch curvature of St. Sophia's Belltower in Kyiv. Without my living phase-key, Beria's whole directorate could pound that cylinder with sledgehammers until Doomsday and harvest nothing deadlier than lukewarm bathwater.\""
          )
        },
        {
          speaker: "valeria",
          stage: {
            center: {
              char: "valeria",
              mood: L("Смарагдовий спалах гордості", "Emerald Flash of Pride"),
              emote: "✨"
            }
          },
          text: L(
            "На одну довгу, безмовну мить сувора майорка НКВС затамовує подих; у її смарагдово-зелених очах спалахує гостра, майже болісна гордість за те, що навіть за крок від розстрільного підвалу беззбройна київська наука переграла імперські багнети. «Навіть із колимської вічної мерзлоти твій академік Кравчук залишив Лаврентія Павловича з порожнім титановим самоваром...»",
            "For one long, breathless moment the stern NKVD Major stares at me, fierce aching pride kindling in her emerald-green eyes that even one step from an execution cellar, unarmed Kyiv mathematics has outwitted an empire's bayonets. \"Even from Kolyma's permafrost grave, your Academician Kravchuk left Beria holding an oversized titanium samovar...\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лукава київська ніжність", "Wry Kyiv Tenderness"),
          text: L(
            "Під моїми вусами ворушиться тиха, тепла усмішка: «Тож за фізику Об'єкта-404 можете більше не хвилюватися, товаришко майор. А тепер перестаньте мнети ту нещасну шифровку й покажіть нарешті, що ви сховали під подвійним залізним дном свого сейфа ще в січні».",
            "A faint, warm smile stirs beneath my mustache. \"So the physics of Object-404 need trouble your conscience no further, Comrade Major. Now stop crushing that poor telegram and show me what you hid beneath the false iron floorplate at the bottom of your safe back in January.\""
          )
        },
        {
          stage: {
            center: {
              char: "valeria",
              mood: L("Багряний рум'янець по самі вуха", "Blushing Scarlet to Her Braids"),
              emote: "😳"
            }
          },
          text: L(
            "Валерія кам'яніє. Густий, гарячий рум'янець миттєво заливає її бліду шию, щоки й підіймається аж до коренів сріблясто-русявих кіс. Різко відвернувшись до сейфа, вона підчіплює нігтем потайну сталеву пластину й дістає звідти вощений згорток, перев'язаний синьою шовковою стрічкою — дві темно-сині дипломатичні книжечки з золотим тисненням.",
            "Valeria freezes rigid. Vivid scarlet heat rushes instantaneously up her pale throat to the very roots of her silver-blonde braids. Pivoting sharply back to the safe, she pries up the recessed steel bottom plate and withdraws an oilcloth packet bound in blue ribbon—two crisp dark-blue diplomatic booklets embossed in gold."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "«...Два дипломатичні кур'єрські паспорти Наркомату з особистою гербовою печаткою генерал-лейтенанта Зубова!» — випалює вона на одному диханні, кидаючи документи на зелене сукно столу. — «Маршрут прямування: „Технічний аташе П. М. Болбочан із дружиною“ — через Свердловськ на Баку й далі союзницьким залізничним коридором до Тегерана!»",
            "\"...Two diplomatic courier passports stamped with General-Lieutenant Zubov's own personal crest seal!\" she blurts out in a single breath, slapping them onto the green desk blotter. \"Routing 'Technical Attaché P. M. Bolbochan and Spouse' via Sverdlovsk to Baku and the Allied rail corridor straight into Tehran!\""
          )
        },
        {
          speaker: "valeria",
          stage: {
            center: {
              char: "valeria",
              mood: L("Вибухова цундере-оборона!", "Explosive Tsundere Defense!"),
              emote: "💢"
            }
          },
          text: L(
            "«І НЕ СМІЙТЕ ТАК НАХАБНО МРУЖИТИСЯ В ЦІ СВОЇ ВУСА, БОЛБОЧАН! Дурню нестерпний! Графа „дружина“ просто вимагає на чотири прикордонні візи менше, ніж „офіцер особливого супроводу“, а генерал Зубов ніколи не читає третю сторінку після двох чарок коньяку! Суто бюрократична оптимізація — нічого особистого!»",
            "\"AND WIPE THAT INSUFFERABLE SMIRK FROM BEHIND THAT MUSTACHE THIS INSTANT, BOLBOCHAN! Impossible idiot! 'Spouse' simply requires four fewer border-control signatures than 'Special Escort Officer,' and General Zubov never reads page three after two cognacs! Pure bureaucratic optimization—nothing personal whatsoever!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Розчулена проникливість", "Touched Insight"),
          text: L(
            "Я обережно розгортаю другий паспорт і бачу вклеєну світлину з зимового фотоательє Зарічного-404 та каліграфічну дату її рукою — чотирнадцяте січня, наступна ніч після того, як ми разом вистояли першу ревізію Крутова. «Чотирнадцяте січня, Валеріє. Ти вирішила тікати зі своїм головним в'язнем пів року тому».",
            "I gently open the second passport, finding our winter portrait clipped from Zarechny-404's photo atelier beside a date inked in her immaculate hand—January 14th, the very night after we weathered Krutov's first audit together. \"January fourteenth, Valeria. You prepared to defect with your chief prisoner six months ago.\""
          )
        },
        {
          speaker: "valeria",
          stage: {
            center: {
              char: "valeria",
              mood: L("Беззахисна щирість на світанку", "Unguarded Dawn Devotion"),
              emote: "💗"
            }
          },
          text: L(
            "Її рука в темній рукавичці дрібно тремтить на краю столу; залізна маска начальниці режиму нарешті розсипається, відкриваючи чисту, відчайдушну відданість, поки за мокрим склом блідне липневий світанок. «Я вирішила, що поки дихаю — не дам посадити тебе в іще один арештантський вагон, неможливий ти чоловіче. Службова машина чекає за північною хвірткою. Кажи свою відповідь».",
            "Her gloved fingers tremble against the desk edge as the iron overseer's mask finally shatters into raw, fiercely guarded devotion while July daybreak pales behind the rain-streaked glass. \"I decided that while I still drew breath, nobody would put you inside another prisoner railcar, you impossible man. My staff car awaits beyond the postern gate. Give me your answer.\""
          )
        }
      ],
      choicePrompt: () =>
        L(
          "Скріпіть Протокол взаємної втечі до першого променя світанку!",
          "Seal the Protocol of Mutual Defection before first light!"
        ),
      choices: () => [
        {
          label: L(
            "Пригорнути грізну майорку НКВС до грудей, палко поцілувати й віддати належне її бездоганній бюрократичній оптимізації.",
            "Pull the terrifying NKVD Major into your arms, kiss her squarely, and praise her flawless bureaucratic optimization."
          ),
          tag: L("Цундере розтанула 💗💗", "True Tsundere Meltdown 💗💗"),
          effects: { affection: { valeria: 20 } },
          next: "finale_valeria_2"
        },
        {
          label: L(
            "Опуститися на одне коліно з латунною лінійкою й запропонувати зробити підроблений шлюбний паспорт математично вічним.",
            "Drop to one knee with your brass slide rule and propose making the forged marriage passport mathematically eternal."
          ),
          tag: L("Шляхетне київське освідчення 💗💗", "Aristocratic Kyiv Proposal 💗💗"),
          effects: { affection: { valeria: 20 }, dignity: 20 },
          next: "finale_valeria_2"
        }
      ]
    },

    finale_valeria_2: {
      chapter: () =>
        L(
          "ЛИПЕНЬ 1944 • ФІНАЛ ВАЛЕРІЇ • АКТ ДРУГИЙ: ПІВДЕННИЙ ЕКСПРЕС НА ТЕГЕРАН",
          "JULY 1944 • VALERIA FINALE • ACT II: SOUTHBOUND EXPRESS TO TEHRAN"
        ),
      bg: "cafe",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          bg: "office",
          stage: {
            center: {
              char: "valeria",
              mood: L("Збитий кашкет і сльози щастя", "Peaked Cap Knocked Off, Teary"),
              emote: "💗"
            }
          },
          text: L(
            "Багряна московська тека безшумно зісковзує на ворсистий перський килим, коли Валерія обома руками відчайдушно хапається за лацкани мого пальта — і відповідає на поцілунок із такою довго стримуваною, палкою силою, що темний формений кашкет НКВС із малиновою окантовкою злітає з її голови просто на підлогу.",
            "Her crimson Moscow folder slips soundlessly onto the woven Persian rug as Valeria seizes my coat lapels fiercely in both hands—kissing me back with such long-pent-up, breathless devotion that her dark crimson-piped NKVD peaked cap tumbles clean off onto the floor."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Важко переводячи гарячий подих біля мого коміра, вона на мить притискається чолом до мого плеча, поки на густих світлих віях тремтять вперті сльози, яких вона нізащо не дозволить собі впустити: «Нестерпна, шляхетна, неможлива київська впертість... Перш ніж ми переступимо цей поріг, вислухай мене уважно — я не залишила жодного з наших людей розплачуватися за нашу втечу».",
            "Catching her warm breath unevenly against my collar, she presses her forehead to my shoulder while bright tears tremble along her pale lashes without falling. \"You insufferable, noble, impossible Kyiv stubbornness... Before we cross this threshold, listen carefully—I did not leave a single one of our people behind to pay for our escape.\""
          )
        },
        {
          speaker: "valeria",
          stage: {
            center: {
              char: "valeria",
              mood: L("Таємний рятівний наказ", "Secret Rescue Order"),
              emote: "📜"
            }
          },
          text: L(
            "«Ще опівночі я власноруч підписала й скріпила сургучем цивільні метеорологічні переведення для Софії, Марти, Дар'ї, Клави, Ніно, Гени, доктора Раджеша, професора Бергера й навіть незграби Бубнова — а разом із ними відправила три опломбовані ящики „барометричних таблиць“ з усіма скринями поезії Розстріляного відродження професора Остапа — у сонячну високогірну долину в Грузії, куди руки Крутова ніколи в житті не дотягнуться».",
            "\"At midnight I personally signed and wax-sealed civilian meteorological transfers routing Sofiya, Marta, Darya, Klava, Nino, Gena, Dr. Rajesh, Prof. Berger, and even hapless Bubnov—together with three sealed crates marked 'barometric tables' holding every trunk of Prof. Ostap's *Executed Renaissance* poetry—to a sunny mountain valley in Georgia where Krutov's reach will never find them.\""
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Голос її раптом тихішає й ледь чутно здригається, коли вона міцно стискає мої пальці вже голою теплою долонею без рукавички: «І ще одне, Петре... Два тижні тому за допомогою залізничних шифрів Клави я потай внесла табірну справу твого батька, старого залізничника Миколи Болбочана, до списків іркутського амністійного санітарного ешелону. Сьогодні вночі його теплий вагон уже минув Новосибірськ дорогою на південь».",
            "Her voice drops to an unsteady hush as her bare, ungloved palm tightens warmly around mine. \"And one thing more, Petro... Two weeks ago, with Klava's railway ciphers, I quietly slipped the camp dossier of your railwayman father Mykola Bolbochan onto an Irkutsk medical-amnesty train rolling south. Tonight his heated carriage already passed Novosibirsk toward warm air.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибоке зворушення", "Overwhelmed Gratitude"),
          text: L(
            "Уперше за чотири суворі уральські пори року мій незворушний київський спокій ледь не зраджує мене; я бережно підношу її теплі долоні до губ, відчуваючи на них запах паперу, дощу й залізної відваги: «Хай Бог простить мені кожен сухий жарт про твої інструкції, Валеріє. Ти сама-одна вивела цілий живий ковчег просто з-під носа в імперії».",
            "For the first time across four harsh Ural seasons my dry Kyiv composure nearly gives way; I lift both her warm hands reverently to my lips, breathing the scent of ink, rain, and iron courage. \"God forgive every dry jest I ever made about your standing regulations, Valeria. Single-handed, you steered an entire living ark out from under an empire's nose.\""
          )
        },
        {
          bg: "town",
          clearStage: true,
          protagMood: L("Останній рубіж за дротом", "Last Perimeter Crossing"),
          text: L(
            "За десять хвилин до першого рожевого променя ми тихо вислизаємо у чорній службовій машині повз мокрий сосновий шлагбаум на дальній околиці Зарічного-404, де літній вартовий із триста дванадцятого батальйону старшини Чумака дуже зосереджено відвертається вивчати ранкову хмару над лісом, непомітно прикладаючи два пальці до мокрого козирка.",
            "Ten minutes before the first rose streak of dawn, our dark staff car glides quietly past the wet pine barrier outside Zarechny-404, where a veteran sentry of Starshina Chumak's 312th Battalion pointedly turns his back to study a passing cloud above the pines while touching two fingers to his wet visor."
          )
        },
        {
          stage: {
            center: {
              char: "valeria",
              mood: L("Назавжди зірвані погони", "Shoulder Boards Unpinned Forever"),
              emote: "🌿"
            }
          },
          text: L(
            "Біля омитого теплою зливою верстового стовпа за останнім колючим дротом Валерія зупиняє машину, виходить на узбіччя, рішуче відстібає погони майора НКВС зі свого вугільно-чорного кітеля, назавжди кидає їх у густу придорожню траву — і за завісою салону переодягається в легку літню цивільну сукню кольору пряженого молока та світлий дорожній плащ.",
            "Beside the rain-washed milestone beyond the final strand of barbed wire, Valeria stops the car, steps onto the shoulder, unpins the NKVD Major shoulder boards from her dark charcoal tunic forever, tosses them into the deep wet grass, and changes behind the curtain into civilian summer attire—a cream-linen dress and pale travelling trench coat."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Шляхетне замилування", "Chivalrous Admiration"),
          text: L(
            "Дивлячись, як вона виходить у перламутровий липневий світанок без жодного знаку страху, примусу й чужої влади на плечах — із м'якими сріблясто-русявими косами поверх світлого льону й широко розплющеними смарагдовими очима під вільним небом, — я з легким уклоном подаю їй лікоть: «Прошу до вагона, пані Болбочан-Воронова. Наш бакинсько-тегеранський експрес рушає за чотири хвилини».",
            "Watching her step into the pearl-grey July dawn stripped of every badge of fear and state coercion—twin silver-blonde braids resting softly against cream linen, emerald eyes wide beneath an unguarded sky—I offer my arm with an old-world Kyiv bow. \"Permit me to escort you aboard, Madame Bolbochan-Voronova. Our Baku-Tehran express departs in four minutes.\""
          )
        },
        {
          bg: "cafe",
          cg: "cg_valeria_romance",
          clearStage: true,
          sfx: "heart",
          protagMood: L("Сонячна воля", "Sunlit Freedom"),
          text: L(
            "За три доби гаряче південне сонце заливає білосніжну скатертину вагона-ресторану дипломатичного експреса на Тегеран, поки за широким вікном іскряться бірюзові хвилі Каспійського моря. Срібні підсклянники мелодійно видзвонюють у такт стикам рейок, наповнюючи купе ароматом міцного цейлонського чаю, лимона й ванілі.",
            "Three days later, golden southern sunlight floods the white-clothed dining table of the southbound Tehran diplomatic express while turquoise waves of the Caspian Sea glitter outside our wide window. Silver *podstakannik* tea holders chime softly in time with the rails, filling the compartment with the scent of Ceylon tea, lemon, and vanilla."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Навпроти мене моя «суто оперативна дружина» легенько цокається своєю склянкою бурштинового чаю об мою й з хірургічною точністю розрізає срібною десертною виделкою свіжий заварний еклер рівно по геометричній осі — нишком підсуваючи мені більшу половину з густішою шоколадною поливою та вершковим кремом.",
            "Across the sunlit table linen, my \"strictly operational wife\" clinks her steaming silver-held tea glass gently against mine, dividing a fresh custard éclair with surgical precision down its geometric axis—while discreetly sliding the larger chocolate-glazed custard half onto my porcelain saucer."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Ніжне піддражнювання", "Affectionate Teasing"),
          text: L(
            "«Явна асиметрія при розподілі заварного крему в умовах дипломатичної місії, громадянко аташе», — поважно зауважую я з-за своєї склянки, милуючись тим, як південне проміння перетворює її сріблясто-русяві коси на теплий липовий мед. — «У старому Києві ми б запідозрили або зухвалу спробу підкупу посадової особи, або дуже глибоке кохання».",
            "\"A conspicuous asymmetry in the custard distribution under diplomatic protocol, Citizen Attaché,\" I observe gravely over my tea glass, watching southern sunshine turn her silver-blonde braids to spun linden honey. \"In old Kyiv we would suspect either brazen attempted bribery of an official—or remarkably deep affection.\""
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Спалахнувши ніжним маковим рум'янцем над порцеляновим блюдцем, Валерія розгортає на колінах контрабандний паризький томик у м'якій палітурці — і читає мені вголос дванадцятий розділ пригодницького роману «Шабля і троянда» бездоганною консерваторською французькою мовою, старанно вдаючи, ніби зовсім не торкається моєї щиколотки носком літнього черевичка під столом.",
            "Coloring with a soft poppy blush over her porcelain saucer, Valeria smooths open a contraband Paris paperback across her knees—reading Chapter Twelve of *Le Sabre et la Rose* aloud in crisp conservatory French while studiously pretending she isn't resting the toe of her summer shoe warmly against my ankle beneath the table."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Щоразу, коли між романтичними абзацами я перехиляюся через залитий сонцем столик, щоб ніжно поцілувати її в скроню або в чоло, вона обурено зачиняє книжку на шовковій закладці, паленіючи до самих кіс: «Ще одне несанкціоноване порушення статутної дистанції, громадянине Болбочан — і я особисто висаджу вас із валізою на арктичний метеорологічний буй!»",
            "Every time I lean across the sunlit table between romantic paragraphs to kiss her temple or her forehead, she snaps the novel shut on its silk bookmark in furious scarlet dignity: \"One more unauthorized breach of statutory distance, Citizen Bolbochan, and I am shipping you and your slide rule straight to an Arctic weather buoy!\""
          )
        },
        {
          protagMood: L("Дихання вільного неба", "Breathing Free Air"),
          text: L(
            "Та коли експрес із протяжним гудком пролітає останню прикордонну заставу й вривається у вільне, напоєне гірським чебрецем повітря тегеранського передгір'я, Валерія тихо відкладає роман, міцно переплітає свої теплі пальці з моїми й довірливо кладе заплетену голову мені на плече — двоє втікачів із крижаної імперії, яких південний вітер несе у життя без конвоїрів.",
            "Yet when the express whistles past the final frontier post and rushes into the thyme-scented free mountain air rising toward Tehran, Valeria quietly sets the novel aside, laces her warm fingers tightly through mine, and rests her braided head peacefully on my shoulder—two fugitives from winter carried southward into an unguarded life."
          )
        }
      ],
      ending: "valeria_end"
    },

    // =========================================================================
    // ROUTE 2: DR. SOFIYA VYSHNEVSKA — 28-BEAT BILINGUAL FINALE (14 + 14)
    // =========================================================================
    finale_sofiya_1: {
      chapter: () =>
        L(
          "ЛИПЕНЬ 1944 • ФІНАЛ СОФІЇ • АКТ ПЕРШИЙ: ФАЗОВА ІНВЕРСІЯ МИРУ",
          "JULY 1944 • SOFIYA FINALE • ACT I: PHASE-INVERSION OF PEACE"
        ),
      bg: "lab",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Нічна тиша перед дивом", "Midnight Stillness Before Grace"),
          text: L(
            "Восьме липня тисяча дев'ятсот сорок четвертого року. Під високими бароковими склепіннями Свято-Миколаївського монастиря «Бімба-1» рівно й лагідно дихає мрійливим блакитним черенковським сяйвом, освітлюючи стерті кам'яні плити, де ще витає духмяний спомин сухого купальського чебрецю. Завтра рівно опівдні сюди прибуде спецзагін із Москви, щоб демонтувати наш реактор для військових полігонів.",
            "July 8th, 1944. Beneath the high baroque arches of St. Nicholas Monastery, Bimba-1 breathes a gentle, dreamlike cyan glow across worn limestone flags where the warm fragrance of dried Kupala wild thyme still lingers. Tomorrow at noon sharp Moscow's special extraction detachment arrives to crate our reactor for military proving grounds."
          )
        },
        {
          stage: {
            center: {
              char: "sofiya",
              mood: L("Тиха харківська відвага", "Serene Kharkiv Courage"),
              emote: "🌸"
            }
          },
          text: L(
            "Біля старого дубового лабораторного столу в цьому прозорому блакитному світлі стоїть харківська радіохімікиня доктор Софія Вишневська — густе каштанове волосся охайно підібране шпильками, на дбайливо залатаному рукаві халата синіють вишиті нею волошки, а тонкі, бездоганно спокійні пальці вирівнюють у ряд чотири скляні колби з притертими корками.",
            "At the scarred oak titration bench inside that translucent cyan shimmer stands serene Kharkiv radiochemist Dr. Sofiya Vyshnevska—rich chestnut hair pinned neatly back, tiny blue cornflowers stitched by her own hand glinting at her mended cuff as her steady, slender fingers align four ground-glass flasks."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Вона лагідно торкається кожної скляної посудини по черзі, немов перевіряє цілющі липові настої в домашній аптеці на Сумській вулиці: «Сублімований магнієвий фотоспалах, люмінесцентний сульфід цинку, цілком безпечні калійні солі природного фону — і три герметичні слоїки летких фосфінів зі списаних північнофлотських пряних оселедців, якими охоче поділилася Клава зі свого дальнього складу».",
            "She touches each glass vessel gently in turn, as though checking linden remedies in a sunlit Kharkiv apothecary on Sumska Street. \"Sublimated magnesium flash-powder, luminescent zinc sulfide, completely harmless potassium salts—and three sealed jars of volatile phosphines distilled from condemned Northern Fleet pickled herring donated gladly from Klava's back warehouse.\""
          )
        },
        {
          speaker: "sofiya",
          stage: {
            center: {
              char: "sofiya",
              mood: L("Непохитна ясність", "Unwavering Clarity"),
              emote: "🧪"
            }
          },
          text: L(
            "Софія підводить на мене теплі карі очі, у яких світиться тиха крицева рішучість: «Усе вивірено до міліграма, Петрику. Коли завтра опівдні ми удвох замкнемо твою фазову інверсію Кравчука, внутрішній графітовий сповільнювач „Бімби-1“ назавжди спечеться в інертне боросилікатне скло — з нього більше ніколи не вичавлять ані атома збройового плутонію».",
            "Sofiya lifts her warm hazel eyes to mine, luminous with quiet iron resolve. \"Every milligram is balanced, Petro dear. When we trigger your Kravchuk phase-inversion together tomorrow at noon, Bimba-1's inner moderator will vitrify permanently into inert borosilicate glass—never to yield a single atom for a bomb.\""
          )
        },
        {
          speaker: "sofiya",
          stage: {
            center: {
              char: "sofiya",
              mood: L("Лагідна усмішка диверсантки", "Gentle Mastermind's Dimple"),
              emote: "✨"
            }
          },
          text: L(
            "У кутику її вуст з'являється ледь помітна, майже бешкетна харківська ямочка: «А тим часом магнієво-цинковий аерозоль з оселедцевими фосфінами здійметься крізь верхню баню такою сліпучою смарагдовою черенковською хмарою, що від калійного пилу всі лічильники Гейгера за дві версти затріщать мов скажені — не скривдивши жодного горобця під стріхою!»",
            "A faint, almost mischievous Kharkiv dimple touches the corner of her mouth. \"At the same instant, our magnesium-zinc aerosol and herring phosphines will vent through the upper cupola in a towering emerald Cherenkov cloud—making Geiger counters click wildly two miles off from harmless potassium salts without hurting a single monastery sparrow!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Закоханий захват", "Awestruck Love"),
          text: L(
            "Я дивлюся на неї з щирим благоговінням: «А в московському акті запишуть, що головні в'язні чотириста чотири й чотириста дванадцять трагічно „розчинилися в чистій квантовій енергії“, рятуючи контур. Докторе Вишневська, ви — найлагідніший і найгеніальніший майстер наукових диверсій в історії людства».",
            "I gaze at her in sheer, reverent wonder. \"While Moscow's protocol records that Prisoners 0404 and 0412 tragically 'evaporated into pure quantum energy' trying to damp the core. Dr. Vyshnevska, you are the gentlest and deadliest mastermind of peaceful sabotage in scientific history.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Її усмішка стає тихою й глибокою — у ній відлунює пам'ять про розгромлений тридцять сьомого року Харківський фізико-технічний інститут і друзів, яких забрали вночі: «Наука створена, щоб зігрівати оселі взимку й лікувати людей, Петре, а не обертати міста на попіл. Завтра ми повернемо нашій фізиці чисті руки».",
            "Her smile deepens with quiet remembrance of 1937 Kharkiv—of UFTI friends taken in the night so equations could be bent toward artillery tables. \"Physics was meant to warm winter homes and heal the living, Petro, never to turn cities to ash. Tomorrow we give our science back its clean hands.\""
          )
        },
        {
          clearStage: true,
          stage: {
            left: {
              char: "ostap",
              mood: L("Благословення Розстріляного слова", "Poet's Quiet Blessing"),
              emote: "📕"
            },
            right: {
              char: "lev",
              mood: L("Мудра батьківська ніжність", "Paternal Wisdom"),
              emote: "📜"
            }
          },
          text: L(
            "З-за кам'яної колони монастирської нави тихо виходять професор Остап Коваленко та професор Лев Соломонович Бергер. У руках Бергера — перевірені таблиці нашого теплового розрахунку, а професор Остап бережно несе вишиту полтавською гладдю лляну торбинку та герметичний бляшаний пенал.",
            "From behind a carved stone pillar of the monastery nave step Professor Ostap Kovalenko and Professor Lev Solomonovych Berger. In Berger's hand rest our double-checked thermal equations, while Professor Ostap cradles an embroidered Poltava linen satchel beside a wax-sealed tin cylinder."
          )
        },
        {
          speaker: "lev",
          text: L(
            "Професор Бергер неквапно протирає круглі окуляри батистовою хустинкою й по-батьківськи кладе теплі долоні на моє плече та плече Софії: «Я двічі перевірив ваш тензор склування, діти мої любі — жодного ділення на нуль, жодного перегріву сорочки і жодного зайвого нейтрона понад природний гірський фон. Ідіть у світ із чистим серцем: для нас, старих сов, уже лежать цивільні переведення на теплий південь».",
            "Professor Berger unhurriedly polishes his round spectacles with a linen handkerchief and rests warm paternal hands on my shoulder and Sofiya's. \"I checked your vitrification tensor twice over, my dear children—not one division by zero, no jacket overpressure, and not a single stray neutron above natural mountain background. Walk out with a clear conscience; civil transfers south already await us old owls.\""
          )
        },
        {
          speaker: "ostap",
          text: L(
            "Професор Остап обережно вкладає тугі рулони найтонших цигаркових мікроплівок у подвійну підкладку Софіїної вишитої лляної торбинки: «Тут триста неспалених поезій харківського будинку „Слово“ — Хвильовий, Зеров, Плужник, Курбас, Драй-Хмара — поруч із неопублікованими київськими теоремами академіка Михайла Кравчука. Винесіть їх за колючий дріт на вільну землю, діти, щоб убиті українські вчені й поети говорили до нащадків живими голосами».",
            "Reverently, Professor Ostap tucks tight rolls of whisper-thin onion-skin microfilms into the hidden double lining of Sofiya's embroidered linen satchel. \"Here rest three hundred unburned poems from Kharkiv's *Slovo* House—Khvylovy, Zerov, Pluzhnyk, Kurbas, Dray-Khmara—beside Academician Mykhailo Kravchuk's unpublished Kyiv theorems. Carry them past the wire to free soil, children, so Ukraine's murdered scholars speak in living voices to generations ahead.\""
          )
        },
        {
          clearStage: true,
          stage: {
            center: {
              char: "sofiya",
              mood: L("Священна обітниця пам'яті", "Sacred Vow of Memory"),
              emote: "🌾"
            }
          },
          speaker: "sofiya",
          text: L(
            "Софія бережно притискає вишиту лляну торбинку обома долонями до самого серця й низько схиляє голову перед двома сивими вчителями з тією старосвітською українською шляхетністю, якої не зламали жодні допити й етапи: «Поки б'ються наші серця й дихає наша пам'ять, пане професоре, жоден рядок їхнього голосу не зникне в німоті».",
            "Sofiya presses the embroidered linen satchel with both palms against her heart, bowing her head low before the two silver-haired mentors with an old-world Ukrainian nobility that no interrogation cell ever dimmed. \"So long as our hearts beat and memory breathes, Pan Profesore, not a single line of their voices shall ever vanish into silence.\""
          )
        },
        {
          protagMood: L("Ніжна урочистість", "Tender Solemnity"),
          text: L(
            "Коли Остап і Бергер тихо благословляють нас на дорогу й розчиняються в глибоких сутінках бічного приділу, у порожній монастирській наві залишається тільки рівний шепіт водяних насосів охолодження та затишне, сонне муркотіння рудого Товариша Шредінгера, який згорнувся клубочком у своєму в'язаному шарфику просто на теплому кожусі трансформатора.",
            "Once Ostap and Berger bless us quietly for the road and fade into the deep shadows of the side aisle, only the gentle murmur of water-cooling pumps and the drowsy, rhythmic purr of ginger Comrade Schrödinger curled in his knitted scarf atop a warm transformer remain with us inside the quiet nave."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Трепетне освідчення", "Heartfelt Proposal"),
          text: L(
            "Сягнувши рукою до нагрудної кишені камізельки, де поруч із серцем завжди лежить латунна лінійка Кравчука, я дістаю вузьку сріблясту обручку з чистого немагнітного сплаву — ту саму, яку потай виточив після півночі на малому токарному верстаті з безпечного запасного вакуумного штуцера нашого циклотрона.",
            "Reaching into my waistcoat breast pocket where Kravchuk's brass slide rule rests beside my heart, I draw out a slender ring of mirror-bright non-magnetic silver alloy—lathe-turned secretly after midnight in the machine workshop from a clean, unused vacuum fitting of our auxiliary cyclotron."
          )
        },
        {
          stage: {
            center: {
              char: "sofiya",
              mood: L("Сяйво сліз і кохання", "Starlight Tears & Devotion"),
              emote: "💗"
            }
          },
          text: L(
            "У тихому блакитному мерехтінні «Бімби-1» подих Софії лагідно перехоплює, коли черенковський промінь вихоплює дрібне ручне гравіювання штихелем на внутрішньому боці срібного кільця. Двоє вчених із Києва та Харкова, які зберегли душу крізь тридцять третій і тридцять сьомий роки, стоять удвох на порозі вільного ранку.",
            "In the quiet cyan shimmer of Bimba-1, Sofiya's breath catches softly as Cherenkov light glints along the fine hand-engraved inscription inside the silver band—two scholars of Kyiv and Kharkiv who kept their souls whole through thirty-three and thirty-seven, standing together on the threshold of a free morning."
          )
        }
      ],
      choicePrompt: () =>
        L(
          "Перш ніж запалити Велику Смарагдову Інверсію...",
          "Before igniting the Great Emerald Phase-Inversion..."
        ),
      choices: () => [
        {
          label: L(
            "Надіти на палець Софії сріблясту обручку, виточену з циклотронного штуцера, зі словами: «Атомний номер: Назавжди».",
            "Slip the silver ring lathe-turned from a cyclotron fitting onto Sofiya's finger: 'Atomic number: Forever.'"
          ),
          tag: L("Клятва фізика 💗💗", "Physicist's Vow 💗💗"),
          effects: { affection: { sofiya: 20 }, dignity: 15 },
          next: "finale_sofiya_2"
        },
        {
          label: L(
            "Поцілувати її вишиті волошками манжети, надіти срібну обручку й пообіцяти посадити з нею вишневий сад під вільним небом.",
            "Kiss her cornflower-stitched cuffs, slip the silver cyclotron ring onto her finger, and vow to plant a cherry orchard beneath free skies."
          ),
          tag: L("Обітниця вишневого саду 💗💗", "Cherry Orchard Vow 💗💗"),
          effects: { affection: { sofiya: 20 }, dignity: 15 },
          next: "finale_sofiya_2"
        }
      ]
    },

    finale_sofiya_2: {
      chapter: () =>
        L(
          "ЛИПЕНЬ 1944 • ФІНАЛ СОФІЇ • АКТ ДРУГИЙ: ВИШНЕВИЙ ЦВІТ І КАРПАТСЬКІ ЗОРІ",
          "JULY 1944 • SOFIYA FINALE • ACT II: CHERRY BLOSSOMS & CARPATHIAN STARLIGHT"
        ),
      bg: "monastery_summer",
      music: "nich_misiachna",
      clearStage: true,
      lines: () => [
        {
          bg: "lab",
          stage: {
            center: {
              char: "sofiya",
              mood: L("Обручка на безіменному пальці", "Silver Ring & Radiant Tears"),
              emote: "💍"
            }
          },
          text: L(
            "Коли прохолодна срібна обручка м'яко лягає на безіменний палець Софії, на її довгих віях спалахують теплі сльози радості; не випускаючи моєї долоні зі своєї, вона разом зі мною кладе руку на важкий латунний важіль фазової інверсії саме тієї урочистої миті, коли старий монастирський дзвін над банею вибиває полудень дев'ятого липня тисяча дев'ятсот сорок четвертого року.",
            "As the cool silver band slides gently onto Sofiya's ring finger, warm tears of joy glisten along her lashes; without releasing my hand from hers, she lays her palm over mine upon Bimba-1's heavy brass phase-inversion lever at the exact solemn instant the old monastery bell overhead strikes noon on July 9th, 1944."
          )
        },
        {
          bg: "monastery_summer",
          clearStage: true,
          flash: "rgba(56, 217, 245, 0.92)",
          shake: true,
          sfx: "geiger",
          protagMood: L("Смарагдовий тріумф", "Emerald Triumph"),
          text: L(
            "Дванадцята нуль-нуль! Із глибоким кришталевим передзвоном київська поліноміальна матриця Кравчука навіки сплавляє нутрощі «Бімби-1» у мирне прозоре скло — а над золотими банями Свято-Миколаївського монастиря на сто сажнів у безхмарне літнє небо здіймається найвеличніший, найяскравіший і абсолютно безпечний смарагдово-блакитний черенковський стовп в усій історії Уралу!",
            "Twelve noon sharp! With a deep crystalline chime, Kravchuk's Kyiv polynomial matrix fuses Bimba-1's inner moderator forever into peaceful translucent glass—while high above the golden cupolas of St. Nicholas Monastery billows the grandest, brightest, and most completely harmless emerald-and-cyan Cherenkov plume in the entire history of the Urals!"
          )
        },
        {
          text: L(
            "Спостерігаючи у польові артилерійські біноклі з далекого пагорба за дві милі, як їхні казенні дозиметри шалено тріскотять від нешкідливого калійного пилу, а теплий вітер доносить загадковий озоново-оселедцевий дух, перелякані на смерть московські уповноважені кидають теки просто в траву, забобонно хрестяться обома руками й просто на капоті машини підписують надзвичайний указ про п'ятдесятирічний суворий карантин Об'єкта-404!",
            "Watching through artillery field binoculars from a distant ridge two miles back as their state dosimeters chatter frantically from harmless potassium dust and a warm breeze carries mysterious pickled-herring ozone down the valley, Moscow's terrified commissioners drop their briefcases into the grass, cross themselves repeatedly in superstitious dread, and sign an emergency decree right on their car hood quarantining Object-404 for fifty years!"
          )
        },
        {
          stage: {
            left: {
              char: "klava",
              mood: L("Одеське благословення", "Odessa Smuggler's Wink"),
              emote: "🗝️"
            },
            right: {
              char: "taras",
              mood: L("Полтавська вірність", "Poltava Brotherhood"),
              emote: "🚑"
            }
          },
          text: L(
            "А тим часом просто під мальовничою смарагдовою завісою «трагічно випарувані у квантовий ефір» в'язні нуль-чотириста-чотири й нуль-чотириста-дванадцять весело виринають сухими кам'яними водостоками Клави за густими прибережними вербами, де Клава вручає нам гербові посвідчення сільських учителів, а старшина Тарас Чумак уже тримає напоготові запряжений кіньми критий санітарний візок триста дванадцятого батальйону.",
            "Meanwhile, deep beneath that theatrical emerald curtain, 'tragically quantum-vaporized' Prisoners 0404 and 0412 emerge laughing through Klava's dry stone drainage conduit behind thick river willows—where Klava hands us stamped rural schoolteacher credentials and Starshina Taras Chumak waits beside a horse-drawn canvas ambulance wagon of the 312th Battalion."
          )
        },
        {
          speaker: "taras",
          text: L(
            "Старшина Чумак дбайливо ховає під наше дерев'яне сидіння полотняну торбу з полтавським перченим салом, свіжим темним житнім хлібом і трьома сухими вишневими кісточками у вузлику, на прощання міцно стискаючи мою правицю: «Щасливої вам дороги до наших синіх гір, пане професоре, пані Софіє. Навчіть сільських діток чесної лічби — і посадіть квітучу вишню за кожного друга, хто зберіг сумління».",
            "Starshina Chumak carefully stows a linen sack of peppered Poltava salo, fresh dark rye bread, and a knotted cloth holding three dried sour-cherry pits beneath our wooden seat, clasping my right hand hard in farewell. \"Godspeed toward our blue mountains, Pan Profesor, Pani Sofiya. Teach the village children honest numbers—and plant a blossoming cherry tree for every friend who kept conscience whole.\""
          )
        },
        {
          bg: "river",
          clearStage: true,
          protagMood: L("Шлях додому", "Journey Homeward"),
          text: L(
            "Тиждень за тижнем наш тихий, неквапливий шлях стелиться на південний захід подалі від табірних вишок і нічних прожекторів — лісовозними вузькоколійками, сонними поштовими полуторками й попутними селянськими возами зі свіжим луговим сіном, аж поки похмурий уральський сланець змінюється лагідними буковими хребтами, кришталевими гірськими потоками й теплим медовим подихом сонячної карпатської долини.",
            "Week after week our quiet, unhurried passage winds southwest far beyond prison watchtowers and sweeping searchlights—aboard narrow-gauge timber trains, drowsy mail lorries, and country carts heaped with sweet meadow hay until bleak Ural slate gives way at last to gentle beech ridges, crystal mountain streams, and the warm honeyed breath of a sunlit Carpathian valley."
          )
        },
        {
          cg: "cg_sofiya_romance",
          clearStage: true,
          sfx: "heart",
          protagMood: L("Вишневий рай на землі", "Orchard Sanctuary"),
          text: L(
            "Минають тихі місяці, і нова благословенна весна приходить до нашої біленої хати під червоною черепицею на краю сонячного карпатського саду. Під розлогими старими вишнями та молодими свічками каштанів, що щедро сиплють біло-рожевий цвіт на шовкову траву, двоє сільських учителів — Петро та Софія Вишневські-Болбочани — зустрічають лагідний золотий надвечірок.",
            "Quiet months pass, and a blessed new spring arrives at our whitewashed cottage beneath red clay tiles beside a sunlit Carpathian valley orchard. Under spreading sour-cherry boughs and young candle-lit chestnut trees drifting snowy petals across soft grass, two rural schoolteachers—Petro and Sofiya Vyshnevsky-Bolbochan—share the golden hush of twilight."
          )
        },
        {
          text: L(
            "За десять кроків униз теплим схилом рівним рядком стоять наші мальовані дерев'яні вулики; у сухому кедровому піддашку третього вулика, дбайливо запечатані бджолиним воском від гірської вологи й надійно охоронювані десятьма тисячами працьовитих карпатських бджіл, спочивають мікроплівки Розстріляного відродження професора Остапа та безцінні київські зошити академіка Кравчука.",
            "Ten paces down the sunlit orchard slope stands our row of painted wooden beehives; safely tucked inside the dry double-walled cedar frame of the third hive—sealed in fragrant beeswax against mountain dampness and guarded by ten thousand industrious Carpathian bees—rest Prof. Ostap's *Executed Renaissance* samizdat microfilms and Academician Kravchuk's priceless Kyiv notebooks."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Розпустивши м'які каштанові хвилі волосся, на які невагомо осідають теплі вишневі пелюстки, і поблискуючи виточеною мною циклотронною срібною обручкою у вечірньому промінні, Софія вправно й задумливо сплітає на колінах живий вінок із білого деревію, хрещатого барвінку, гірського чебрецю та польової ромашки.",
            "With warm sour-cherry petals settling weightlessly across her loose chestnut waves and the lathe-turned cyclotron silver ring catching the amber sun on her finger, Sofiya deftly weaves white yarrow, blue periwinkle, mountain thyme, and meadow chamomile into a living wildflower crown upon her lap."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха вчительська радість", "Quiet Schoolmaster's Joy"),
          text: L(
            "Притуливши припорошену шкільною крейдою геометричну дощечку до садової лави, я милуюся тим, як біла пелюстка невагомо затрималася на кінчику її носа: «Сьомий клас сьогодні ще до полудня блискуче розв'язав квадратичну лему Кравчука, пані Софіє. Хоча добра половина учнів чесно зізналася, що прийшла до школи вдосвіта виключно заради твоїх гарячих пиріжків із вишнями».",
            "Resting my chalk-dusted schoolroom geometry slate against the orchard bench, I watch a single white petal poise weightlessly upon the tip of her nose. \"Our seventh-grade class solved Kravchuk's quadratic lemma brilliantly before noon today, Pani Sofiya—though half the pupils honestly confessed they arrived at daybreak purely for your warm sour-cherry pies.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Тихо розсміявшись — тим ясним, глибоким і неквапливим харківським сміхом, якого не змогла загасити жодна табірна хуга за колючим дротом, — Софія підіймає сплетений вінок із польових квітів, ніжно вдягає його мені на чоло й обома теплими долонями дбайливо підправляє кінчики моїх вусів.",
            "Laughing softly—that clear, deep, unhurried Kharkiv laugh that not a single prison blizzard behind barbed wire could ever extinguish—Sofiya lifts the woven wildflower crown, sets it tenderly atop my brow, and smooths the ends of my mustache with both warm palms."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "«Значить, завтра вдосвіта спечемо для них дві повні дечки з медом, Петрику», — шепоче вона, притуляючись своїм теплим чолом до мого просто під квітучою гілкою. — «Поглянь он туди, біля дерев'яного ґанку: три вишневі кісточки з маминого слоїка тридцять третього року вже випустили свої перші білі суцвіття на рідній вільній землі».",
            "\"Then tomorrow at dawn we shall bake them two full honeyed trays, Petro dear,\" she whispers, resting her warm forehead gently against mine beneath the blossom-laden bough. \"Look there beside the wooden porch steps—the three 1933 sour-cherry pits from your mother's jar have put forth their very first white blossoms in free native soil.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Обернувшись до біленої веранди, де поруч із вишитим полтавським рушником і двома мальованими глиняними горнятками духмяно парує пузатий заварник, вона міцно бере мене за руку: «Ходімо до хати, коханий мій, поки вечірня роса не намочила твої вуса. Чай із молодими вишневими гілочками вже настоявся, а попереду в нас — ціле життя тихих, безстрашних світанків».",
            "Turning toward the whitewashed veranda where an embroidered Poltava *rushnyk* stirs beside two painted clay mugs and a fragrant steaming kettle, she folds her fingers securely through mine. \"Come inside, my beloved, before evening dew chills your mustache. The young cherry-twig tea has steeped, and before us lies a lifetime of quiet, fearless dawns.\""
          )
        },
        {
          protagMood: L("Нарешті вдома", "Home at Last"),
          text: L(
            "Високо над синіми карпатськими смереками тихо засвічується перша срібна вечірня зоря; у сухому вулику під бджолиний гул безпечно чекає на завтрашніх вільних дітей нескорена поезія Харкова й математика Києва, а двоє вцілілих після найдовшої ночі ступають рука в руку через власний теплий поріг — нарешті й назавжди вдома.",
            "High above the blue Carpathian firs the first silver evening star quietly kindles into light; inside the dry beehive beneath a gentle hum of bees, Kharkiv's unbroken poetry and Kyiv's mathematics wait safely for tomorrow's free children, as two survivors of Kharkiv and Kyiv step hand in hand across their own warm threshold—finally, irrevocably home."
          )
        }
      ],
      ending: "sofiya_end"
    },

    // =========================================================================
    // ROUTE 3: SGT. DARYA GROMOVA — 28-BEAT BILINGUAL FINALE (14 + 14)
    // =========================================================================
    finale_darya_1: {
      chapter: () =>
        L(
          "ЛИПЕНЬ 1944 • ФІНАЛ ДАР'Ї • АКТ ПЕРШИЙ: КОВАНІ ҐРАТИ Й БОГАТИРСЬКИЙ ПРОРИВ",
          "JULY 1944 • DARYA FINALE • ACT I: IRON BARS & BRIDAL BREAKOUT"
        ),
      bg: "lab",
      music: "crisis",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Честь понад кайдани", "Honor Above Chains"),
          text: L(
            "Ніч на сьоме липня тисяча дев'ятсот сорок четвертого року. Шість годин тому, коли озброєний передовий спецконвой із Москви увірвався до ізотопної нави й зажадав мого підпису під кресленнями бойової головної частини «Бімби-1», я мовчки й незворушно замкнув аварійний шунт — назавжди сплавивши центральні шини активної зони в тритонне прес-пап'є з абсолютно мирної міді та кварцового скла.",
            "Midnight of July 7th, 1944. Six hours earlier, when Moscow's armed advance escort squad marched into the isotope nave demanding my signature on Bimba-1's warhead weaponization blueprints, I calmly threw the auxiliary shunt—permanently fusing the core's central busbars into a three-ton paperweight of completely peaceful copper and quartz glass."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Незламна київська гідність", "Unbowed Kyiv Dignity"),
          text: L(
            "Позбавлений лабораторного халата — зате з вірною латунною лінійкою академіка Кравчука в рукаві камізельки та гарячою склянкою міцного чаю у срібному підскляннику, яку крізь коване віконце нишком просунув вірний Бубнов, — я сиджу на вогкій кам'яній лаві монастирського одиночного карцеру вісімнадцятого століття, спокійно чекаючи ранкового трибуналу.",
            "Stripped of my laboratory coat—though still armed with Kravchuk's faithful brass slide rule hidden up my waistcoat sleeve and a steaming glass of black tea in a silver *podstakannik* smuggled through the wicket by loyal Bubnov—I sit composedly on the damp stone bench of the monastery's eighteenth-century iron solitary cell awaiting dawn court-martial."
          )
        },
        {
          protagMood: L("Нічна інтрига", "Midnight Intrigue"),
          text: L(
            "Рівно о другій годині ночі глуху підземну тишу раптом розтинають два важкі, лункі гупання десь у вапняковому коридорі за рогом — достоту такий звук видають двоє самовпевнених московських конвоїрів, зненацька зустрівшись лобами за щирого посередництва сталінградської гвардії, — а слідом лунає стрімкий, рішучий тупіт підкованих чобіт!",
            "At 2:00 AM sharp, the subterranean silence abruptly shatters: two heavy, resonant thuds echo down the vaulted limestone hall around the bend—the exact acoustic signature of two overconfident Moscow escorts colliding skull-first courtesy of Stalingrad's finest—followed by rapid, decisive boots pounding across the flagstones!"
          )
        },
        {
          shake: true,
          sfx: "stamp",
          stage: {
            center: {
              char: "darya",
              mood: L("Вириває ковані ґрати голіруч!", "Ripping Iron Cell Bars Barehanded!"),
              emote: "💪"
            }
          },
          text: L(
            "Крізь смолоскипну напівтемряву до дверей моєї темниці підлітає шестифутова сержантка Дар'я «Даша» Громова зі смарагдовою шовковою стрічкою у вогняно-рудому волоссі! Рішуче закотивши рукави гімнастерки вище ліктів, вона голіруч хапається за ковані залізні прути завтовшки з великий палець — і вікове уральське залізо починає жалібно, приречено стогнати!",
            "Out of the torchlit gloom charges six-foot Sergeant Darya 'Dasha' Gromova, her emerald silk ribbon blazing against fiery auburn hair! Rolling her tunic sleeves resolutely past her elbows, she seizes the thumb-thick eighteenth-century wrought-iron cell bars barehanded—and centuries-old Ural iron begins groaning aloud in doomed protest!"
          )
        },
        {
          shake: true,
          sfx: "stamp",
          speaker: "darya",
          text: L(
            "«ГРРРАААХ — БРЯЗЬ-ТРІСЬ!» Віковий вапняковий розчин розлітається білою цукровою пудрою, коли Даша впирається гвардійським чоботом у кам'яний одвірок, рельєфні м'язи на її засмаглих передпліччях напинаються мов сталеві корабельні канати — і вона одним богатирським ривком вириває всю ковану решітку просто з кам'яних гнізд, із гуркотом відкидаючи її на плити!",
            "\"HRRAAAGH—*CLANG-CRACK!*\" Centuries-old limestone mortar explodes like powdered sugar as Dasha braces one guard boot squarely against the stone archway, sculpted muscles along her forearms straining like steel hawser cables, and rips the entire wrought-iron cell grate clean out of its stone sockets barehanded before hurling it clattering onto the flags!"
          )
        },
        {
          speaker: "darya",
          stage: {
            center: {
              char: "darya",
              mood: L("Праведний богатирський гнів!", "Righteous Protective Fury!"),
              emote: "🔥"
            }
          },
          text: L(
            "Важко дихаючи й палахкотячи мідним рум'янцем у живому світлі ліхтаря, Даша впирає міцні кулаки в боки й грізно позирає згори вниз на покручене коване залізо під чобітьми: «Ніхто! У цьому світі! Не сміє! Саджати! Мого! Професора! У! Залізну клітку! Ані московські ревізори, ані пихатий Крутов, ані оці іржаві монастирські залізяки вісімнадцятого століття!»",
            "Chest heaving and blazing with copper fire in the swaying lantern glow, Dasha plants both strong fists on her hips and glares indignantly down at the mangled iron bars beneath her boots. \"Nobody! On! Earth! Claps! My! Professor! Inside! An! Iron! Cage! Not Moscow inspectors, not pompous Krutov, and certainly not rusty eighteenth-century masonry!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Щире наукове захоплення", "Sincere Scientific Awe"),
          text: L(
            "Охайно підкрутивши кінчики вусів із глибокою пошаною фізика-теоретика до чистого експерименту, я неквапно переступаю через розкришений вапняковий поріг із непорушною чашкою чаю в руці: «Сержантко Громова, класична границя міцності кованого уральського заліза на зріз становить тридцять вісім кілограмів на квадратний міліметр. Ви щойно наочно спростували підручник опору матеріалів — і блискуче врятували мій вечір».",
            "Smoothing the tips of my mustache with a theoretical physicist's deep reverence for decisive experimental proof, I step unhurriedly over the pulverized limestone threshold with my teacup undisturbed in hand. \"Sergeant Gromova, the classical shear modulus of forged Ural iron stands at thirty-eight kilograms per square millimeter. You have just experimentally refuted standard metallurgy—and rescued my evening.\""
          )
        },
        {
          speaker: "darya",
          stage: {
            center: {
              char: "darya",
              mood: L("Буряковий рум'янець від компліменту", "Crimson Blush at His Praise"),
              emote: "😳"
            }
          },
          text: L(
            "Від поважного наукового компліменту грізна богатирка вмить червоніє мов стигла осіння калина аж до самих кінчиків вух, страшенно ніяково тре долонею потилицю, а тоді схаменувшись розпливається в широченній, сонячній усмішці: «Тензори пружності залиш для купе, Петре Миколайовичу! Тут добра половина гарнізону підняла тихий заколот заради твоєї волі — слухай оперативне зведення!»",
            "At the courtly scientific compliment the fearsome Stalingrad giantess immediately turns crimson as ripe autumn kalyna berries right to the tips of her ears, rubbing her neck bashfully before catching herself with a sunny ear-to-ear grin. \"Save the elasticity tensors for our train compartment, Petro Mykolaiovych! Half the garrison just staged a quiet mutiny for your freedom—listen to the field report!\""
          )
        },
        {
          clearStage: true,
          stage: {
            left: {
              char: "taras",
              mood: L("Козацька винахідливість", "Cossack Ingenuity"),
              emote: "🎖️"
            },
            right: {
              char: "darya",
              mood: L("Бойовий азарт", "Exuberant Grin"),
              emote: "💪"
            }
          },
          speaker: "taras",
          text: L(
            "З-за кам'яного рогу гвинтових сходів визирає старшина Тарас Чумак із трофейним автоматом мирно дулом донизу й лукаво підморгує з-під пишних сивих полтавських вусів: «Доброї купальської ночі, пане професоре. Хлопці мого триста дванадцятого батальйону без жодного пострілу чемно спакували весь московський спецконвой у монастирському картопляному льосі — лишили їм холодний глечик квасу для роздумів і надійно підперли дубову ляду трьома мішками торішньої брукви».",
            "Around the stone corner of the spiral stair leans Starshina Taras Chumak, captured submachine gun slung peacefully barrel-down, winking beneath his bushy gray Poltava mustache. \"A fine midsummer night to you, Pan Profesor. Without firing a shot, my 312th Battalion lads politely bundled Moscow's entire advance escort into the monastery potato cellar—left them a cool jug of bread kvass for reflection and wedged three sacks of turnips over the oak hatch.\""
          )
        },
        {
          stage: {
            left: {
              char: "klava",
              mood: L("Дванадцять атмосфер у котлі!", "Twelve Atmospheres of Steam!"),
              emote: "🚂"
            },
            right: {
              char: "darya",
              mood: L("Готова нести на край світу", "Ready to Sprint Across the Urals"),
              emote: "⚡"
            }
          },
          speaker: "klava",
          text: L(
            "Одразу за його плечем виринає невгамовна Клава Зайцева у промасленому шкіряному кашкеті машиніста, переможно махаючи двома свіжопроштампованими книжечками подорожніх документів: «Роторний маневровий паровоз на третій сортувальній колії вже розкочегарений сухими березовими дровами до повних дванадцяти атмосфер, соколику — а майор Воронова десять хвилин тому „зовсім випадково“ втопила всю ковану зв'язку ключів від головної варти просто у своєму киплячому самоварі!»",
            "Right behind his shoulder pops irrepressible Klava Zaitseva in a grease-polished leather locomotive engineer's cap, waving two freshly stamped booklets of travel credentials. \"The rotary yard locomotive on Siding Three is stoked with dry birchwood to a full twelve atmospheres of pressure, darling—and Major Voronova 'completely by accident' dropped the entire ring of garrison gate keys straight into her boiling samovar ten minutes ago!\""
          )
        },
        {
          speaker: "klava",
          text: L(
            "Клава спритно всовує мені під вільний лівий лікоть міцний полотняний саквояж із цілющими травами Софії, мікрофільмованими поетичними зошитами професора Остапа та пачкою хрустких червінців на перший час: «За всю нашу чесну громаду не хвилюйся ані трохи — до ранкової повірки у кожного вже лежать залізні цивільні переведення на теплий південь. Головна магістраль відкрита на двадцять хвилин — летіть на здоров'я, голубята!»",
            "Klava deftly tucks a sturdy canvas satchel packed with Sofiya's fragrant tea herbs, Prof. Ostap's microfilmed poetry notebooks, and a crisp bundle of travel rubles beneath my free left elbow. \"Don't worry one heartbeat over the rest of our family—ironclad civilian transfer orders south already sit on the wire for everyone before morning roll-call. The main line south stands open for twenty minutes—fly safe, you crazy lovebirds!\""
          )
        },
        {
          clearStage: true,
          stage: {
            center: {
              char: "darya",
              mood: L("Ніжність за сталевою силою", "Tenderness Behind Steel Muscle"),
              emote: "💗"
            }
          },
          text: L(
            "Коли десь далеко на верхньому подвір'ї нарешті сонно й розгублено починають посвистувати перші чергові свистки, Даша обертається до мене під низьким кам'яним склепінням тунелю — і шість футів нестримної гвардійської сили раптом дивляться на мене так трепетно й бережно, немов я найкрихкіший і найдорожчий скарб у всьому білому світі.",
            "When drowsy, bewildered duty whistles finally begin chirping far off across the upper courtyard, Dasha turns back toward me beneath the low stone vault of the passage—six feet of unstoppable guardhouse strength suddenly looking down at me as tenderly and reverently as though I were the single most precious treasure in all the world."
          )
        },
        {
          speaker: "darya",
          stage: {
            center: {
              char: "darya",
              mood: L("Сяюча усмішка на всі щоки!", "Beaming Ear-to-Ear Grin!"),
              emote: "😄"
            }
          },
          text: L(
            "Весело розім'явши широкі плечі, з ясними очима, повними безмежної відданості й заразливого сміху, вона пружно присідає поруч зі мною напоготові: «До третьої колії чотириста метрів мокрою сосновою глицею, Професоре Вусаню, а на тобі тонкі кімнатні черевики! Тож вирішуй миттю — біжимо своїми ногами чи беру на ручки, як крадену наречену?!»",
            "Rolling her broad shoulders cheerfully, bright eyes brimming with boundless devotion and infectious laughter, she drops into a springy half-crouch right beside me. \"Siding Three is four hundred meters across wet pine needles, Professor Mustache, and you're wearing thin indoor oxfords! Decide fast—running on your own two legs, or bridal carry?!\""
          )
        },
        {
          protagMood: L("Бездоганна готовність до польоту", "Poised for Liftoff"),
          text: L(
            "Перевіривши двома пальцями лівої руки, що латунна логарифмічна лінійка Кравчука надійно спочиває у нагрудній кишені біля серця, а в правій долоні срібний підсклянник Бубнова досі рівно тримає пів склянки гарячого чорного чаю, я зустрічаю закоханий, променистий погляд Даші під басовитий призовний гудок паровоза за сосновим муром.",
            "Checking with two fingers of my left hand that Kravchuk's brass slide rule rests secure in my breast pocket over my heart while my right palm still holds Bubnov's silver *podstakannik* half-full of steaming black tea, I meet Dasha's radiant, love-struck gaze as the locomotive's deep bass whistle calls beyond the pine wall."
          )
        }
      ],
      choicePrompt: () =>
        L(
          "Вирвіться на волю з Об'єкта-404 разом із сержанткою Дар'єю Громовою!",
          "Break out of Object-404 with Sergeant Darya Gromova!"
        ),
      choices: () => [
        {
          label: L(
            "«Звісно ж, на ручки — за умови, що я поцілую наречену перш ніж ми знесемо периметр!»",
            "\"Bridal carry, naturally—provided I get to kiss the bride before we smash the perimeter gate!\""
          ),
          tag: L("Романтичний прорив 💗💗", "Peak Romantic Action 💗💗"),
          effects: { affection: { darya: 20 }, battalion: 15 },
          next: "finale_darya_2"
        },
        {
          label: L(
            "Підкрутити вуса для кращої аеродинаміки, обійняти її за шию й скомандувати: «Повний вперед на південь, пані Громова-Болбочан!»",
            "Smooth your mustache for aerodynamics, loop an arm round her neck, and command: \"Full steam south, Pani Gromova-Bolbochan!\""
          ),
          tag: L("Козацький експрес кохання 💗💗", "Cossack Love Express 💗💗"),
          effects: { affection: { darya: 20 }, battalion: 15 },
          next: "finale_darya_2"
        }
      ]
    },

    finale_darya_2: {
      chapter: () =>
        L(
          "ЛИПЕНЬ 1944 • ФІНАЛ ДАР'Ї • АКТ ДРУГИЙ: НА РУЧКАХ ЧЕРЕЗ УРАЛ І ТЕПЛА ПЕКАРНЯ",
          "JULY 1944 • DARYA FINALE • ACT II: BRIDAL-CARRIED ACROSS THE URALS"
        ),
      bg: "town",
      music: "cossack",
      clearStage: true,
      lines: () => [
        {
          stage: {
            center: {
              char: "darya",
              mood: L("Підхоплює на руки мов пір'їнку!", "Scooping Him Up Like a Feather!"),
              emote: "💨"
            }
          },
          text: L(
            "Із дзвінким переможним реготом, від якого радісно дзеленчать водостічні ринви під монастирським дахом, шестифутова Даша одним легким богатирським рухом підхоплює мене на руки мов невагому пір'їнку — і летить освітленим місяцем гравійним насипом швидше за будь-яку погоню на Уралі, поки я дзвінко цілую її просто в гарячу рум'яну щоку!",
            "With a ringing triumphant laugh that makes the monastery gutter pipes chime overhead, six-foot Dasha scoops me effortlessly off my feet into a textbook bridal carry as though I weighed no more than a feather—sprinting down the moonlit gravel siding faster than any pursuit squad in the Urals while I plant a sound kiss squarely on her blazing cheek!"
          )
        },
        {
          cg: "cg_darya_romance",
          clearStage: true,
          sfx: "heart",
          protagMood: L("Абсолютна горизонтальна рівновага", "Flawless Level Poise"),
          text: L(
            "Густі хмари сріблястої пари й золотих березових іскор злітають у високе купальське небо, коли розчервоніла, щаслива до нестями Даша одним могутнім стрибком влітає чавунними східцями просто на майданчик машиніста ревучого паровоза — бережно притискаючи мене до грудей, тоді як моя латунна лінійка й паруюча склянка чаю у срібному підскляннику лишаються ідеально горизонтальними без жодної розлитої краплі!",
            "Thick plumes of silver steam and golden birch sparks roar into the starry midsummer sky as blushing, ear-to-ear grinning Dasha bounds up the iron cab steps onto the roaring locomotive footplate in one effortless stride—cradling me securely against her chest while my brass slide rule and steaming *podstakannik* teacup stay perfectly level without spilling a single drop!"
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Незворушний захват", "Deadpan Delight"),
          text: L(
            "Зробивши неквапливий, аристократичний ковток гарячого чорного чаю саме тієї миті, коли наш кований сталевий відбійник із веселим тріском розносить смугастий дерев'яний шлагбаум Зарічного-404 на друзки просто у місячний сосновий бір, я схвально киваю: «Нульове кутове коливання при поздовжньому прискоренні у три же, Дашо. Твоїй плавній підвісці позаздрили б королівські пульманівські вагони».",
            "Taking an unhurried, aristocratic sip of hot black tea at the exact instant our forged iron cowcatcher splinters Zarechny-404's striped timber perimeter barrier cleanly aside into moonlit Ural pine forest, I nod in earnest scientific approval. \"Zero angular oscillation across three gravities of longitudinal acceleration, Dasha. Royal Pullman sleeping cars would envy your suspension.\""
          )
        },
        {
          speaker: "darya",
          text: L(
            "Ліктем перевівши важкий латунний регулятор пари на повний передній хід, коли обабіч вікон кабіни срібними стрічками миготять залиті місячним сяйвом вікові уральські сосни, Даша сміється на повні груди голосніше за паровозний гудок — а подарована мною смарагдова шовкова стрічка тріпоче прапором волі в її вогняно-рудому волоссі!",
            "Throwing the heavy brass steam throttle wide open with one elbow as moonlit centuries-old Ural pines blur into silver ribbons past both cab windows, Dasha laughs from deep in her chest louder than the locomotive whistle—the emerald silk ribbon I gifted her streaming like a banner of freedom through her fiery auburn hair!"
          )
        },
        {
          text: L(
            "Далеко позаду на освітленому ліхтарями дерев'яному пероні старшина Тарас Чумак і шестеро вусатих ветеранів триста дванадцятого батальйону для годиться тричі салютують холостими набоями просто в Чумацький Шлях, «переслідуючи» наш експрес поважним прогулянковим кроком і радо махаючи кашкетами, аж доки скелястий закрут Чусової назавжди не ховає останню сторожову вишку.",
            "Far behind us on the lantern-lit timber platform, Starshina Taras Chumak and six mustachioed veterans of the 312th Battalion dutifully fire three celebratory blanks straight up toward the Milky Way while 'pursuing' our locomotive at a dignified Sunday stroll, waving their caps cheerfully until the rocky bend of the Chusovaya swallows the last watchtower forever."
          )
        },
        {
          speaker: "darya",
          text: L(
            "Лише коли за вугільним тендером залишаються двадцять верст вільного нічного бору без жодного конвою, Даша нарешті обережно садовить мене на м'яку шкіряну лаву помічника машиніста — а сама раптом опускається навколішки поруч у теплому бурштиновому відсвіті топки, міцно обхоплює мене обома руками за пояс і ховає розпашіле обличчя на моїх грудях.",
            "Only once twenty versts of unguarded night forest lie safely behind our coal tender does Dasha set me gently down upon the padded leather fireman's bench—before dropping onto her knees beside me in the warm amber glow of the open firebox, wrapping both strong arms tight around my waist and burying her flushed face against my chest."
          )
        },
        {
          speaker: "darya",
          text: L(
            "На одну довгу, тиху мить непереможна сталінградська сержантка тремтить мов осінній листок на вітрі, і голос її звучить приглушено й несподівано по-дівочому сором'язливо: «Коли я побачила ввечері, як московські автоматники ведуть тебе вниз сходами до того кованого карцеру, Петре... у мене серце похололо дужче, ніж на кризі серед Волги. Пообіцяй мені, що більше ніколи в житті так не лякатимеш свою охорону».",
            "For one long, quiet heartbeat the invincible Stalingrad sergeant trembles like an autumn leaf in the wind, her voice muffled and unexpectedly girlish and shy. \"When I saw those Moscow tommy-gunners march you down the crypt stairs into that iron cell tonight, Petro... my heart froze colder than midwinter Volga ice. Promise me you will never scare your bodyguard like that again as long as we live.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Глибока чоловіча ніжність", "Deep Tenderness"),
          text: L(
            "Лагідно гладячи її густе, м'яке мідне волосся обома долонями, поки живий вогонь у топці золотить дрібне ластовиння на її щоках і вологі вії, я ніжно цілую її в чоло: «Твій військовий наряд на особистий супровід від цієї ночі переоформлено на безстрокове подружнє призначення, моя кохана Дашо. Більше ніяких кліток, ніяких комісарів і ніяких чужих наказів — довіку».",
            "Stroking her thick, soft copper hair tenderly with both palms while the living fire inside the grate gilds her freckled cheeks and damp lashes, I kiss her forehead gently. \"As of midnight tonight, your military bodyguard assignment stands permanently converted into a lifelong marriage vow, my beloved Dasha. No more cages, no more commissars, and no more orders from anyone—ever again.\""
          )
        },
        {
          bg: "river",
          music: "tender",
          protagMood: L("Подих південного вітру", "Breath of Southern Wind"),
          text: L(
            "На вузлових роз'їздах південніше Златоуста ми змінюємо маневровий паровоз на зернові баржі й теплі поштові поїзди, спокійно прямуючи на південь за бездоганними ремісничими паперами Клави, поки суворі північні сосни поступаються золотим пшеничним степам, біленим садам і лагідному вітру.",
            "At rail junctions south of Zlatoust we trade the yard locomotive for grain barges and sun-warmed country mail trains, travelling south on Klava's immaculate artisan papers as dark northern pines give way to golden wheat steppes, whitewashed orchards, and warm southern breezes."
          )
        },
        {
          bg: "cafe",
          cg: "cg_darya_romance",
          protagMood: L("Сонячний затишок", "Sunlit Hearth"),
          text: L(
            "На початку лагідної південної осені ми нарешті кидаємо якір у сонячному ярмарковому містечку, де вулиці пахнуть стиглими медовими абрикосами, цвітом пізньої акації та свіжим вапном, — винайнявши двоповерховий наріжний будинок із різьбленим блакитним балконом нагорі та широкою цегляною українською піччю внизу просто навпроти брукованого майдану.",
            "By early southern autumn we drop anchor at last in a sunlit market town smelling of honeyed apricots, late acacia blossom, and fresh whitewash—renting a two-story corner house with a carved sky-blue balcony upstairs and a wide brick Ukrainian hearth oven downstairs facing the lively cobblestone square."
          )
        },
        {
          speaker: "darya",
          text: L(
            "Витерши тильним боком засмаглого м'язистого передпліччя білу плямку теплого пшеничного борошна на кінчику кирпатого носа, Даша у сніжно-білому вишитому фартусі урочисто оголошує наш непорушний сімейний статут: «Слухай сюди наш мирний план на сто років уперед, пане професоре! На другому поверсі у світлому класі ти вчиш місцевих дітлахів чесної геометрії, зоряної астрономії та київської алгебри Кравчука — без жодного цензора чи наглядача за дверима!»",
            "Wiping a smudge of warm wheat flour off the tip of her nose with one sculpted forearm while wearing a snow-white embroidered apron, Dasha proudly proclaims our unbreakable household charter. \"Listen to our hundred-year peacetime plan, Mister Professor! Upstairs in the sunny classroom, you teach the local town kids honest geometry, starry astronomy, and Kravchuk's Kyiv algebra—without a single censor or political minder outside the door!\""
          )
        },
        {
          speaker: "darya",
          text: L(
            "Її ясні очі сяють такою сліпучою, нестримною гордістю, що в пекарні стає світліше за липневий полудень, коли вона дзвінко ляскає долонею по велетенській дубовій діжі на цілий козацький полк: «А внизу щоранку вдосвіта „пані-професорка Громова-Болбочан“ голіруч вимішує п'ятдесят кілограмів пухкого здобного тіста на гарячі булочки з цейлонською корицею, медові маківники й золоту українську паляницю — щоб жодна дитина в нашому містечку ніколи не вчила теореми натщесерце!»",
            "Her bright eyes shine with such incandescent pride that the bakery glows brighter than July noon as she claps one palm against an oak kneading trough fit for a Cossack regiment. \"And downstairs every dawn, 'Pani-Professor Gromova-Bolbochan' kneads fifty kilos of rich sweet dough barehanded for hot Ceylon-cinnamon *bulochki*, honeyed poppy-seed *makivnyky*, and golden Ukrainian *palyanytsia* hearth loaves—so not one schoolchild in our town ever studies geometry on an empty stomach!\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Щасливе домашнє тепло", "Radiant Domestic Bliss"),
          text: L(
            "Тихо підійшовши до неї ззаду біля припорошеного білим борошном дубового столу, я обіймаю її обома руками за міцну талію й ніжно цілую теплу шию просто під її улюбленою смарагдовою стрічкою — від чого шість футів незламної сталінградської богатирки вмить тануть у щасливому багряному рум'янці: «П-Петре, пусти, тісто ж підходить, сусіди з майдану у вікно бачать!.. Ну гаразд, поцілуй свою пекарку ще один раз — щоб здобна опара вище піднялася!»",
            "Stepping quietly behind her at the flour-dusted oak counter, I wrap both arms around her strong waist and kiss the warm nape of her neck right beneath her treasured emerald ribbon—causing six feet of invincible Stalingrad muscle to melt instantaneously into a stammering crimson puddle: \"P-Petro, behave, the dough is rising and neighbors on the square can see right through the window!.. Well alright, kiss your baker once more—it helps the sweet dough rise higher!\""
          )
        },
        {
          protagMood: L("Негаснуче щастя", "Incandescent Joy"),
          text: L(
            "Густе золоте ранкове сонце щедро ллється крізь розчинені дерев'яні віконниці нашої пекарні на рум'яні гарячі булочки з корицею, на сріблястий самовар біля підвіконня, на білі від крейди геометричні дошки на другому поверсі й на дві міцно переплетені руки в теплому пшеничному борошні — у повній безпеці, на волі й у сліпучому, чесно вибореному щасті під мирним небом.",
            "Rich golden morning sunshine pours generously through our bakery's open wooden shutters across piping-hot cinnamon *bulochki*, the silver samovar gleaming on the sill, chalk-white geometry slates waiting upstairs, and two tightly intertwined hands dusted with warm wheat flour—safe, free, and incandescently happy beneath a peaceful open sky at last."
          )
        }
      ],
      ending: "darya_end"
    }
  });
})();
