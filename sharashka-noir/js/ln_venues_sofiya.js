// DR. SOFIYA VYSHNEVSKA — FULL NOVELLA-LENGTH BILINGUAL SUNDAY DATES (5 NEWER VENUES: 20 SCENES)
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  Object.assign(window.STORY_SCENES, {
    // =========================================================================
    // 1. DANCEFLOOR PAVILION: LINDEN LANTERNS & KHARKIV UFTI MAY 1935 WALTZ
    // =========================================================================
    date_sofiya_dancefloor: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • ТАНЦМАЙДАНЧИК ПІД ЛИПАМИ: ХАРКІВСЬКИЙ ВАЛЬС 1935-ГО", "SUNDAY DATE • LINDEN DANCE PAVILION: THE KHARKIV WALTZ OF MAY 1935"),
      bg: "dancefloor",
      music: "valse_noir",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Вечірня елегантність", "Evening Gallantry"),
          text: L(
            "Над дощатим паркетом старого танцювального павільйону погойдуються гірлянди жовтих ліхтарів, розсипаючи м'яке бурштинове світло між молодим листям лип. Із хрипкого репродуктора над естрадою пливе повільний довоєнний вальс, ледь приглушуючи весняний шепіт вітру.",
            "Strings of amber lanterns sway above the timbered park dancefloor, scattering warm honeyed light across young linden leaves. From the weathered pavilion horn drifts a slow pre-war waltz, softening the crisp Ural evening breeze."
          )
        },
        {
          stage: { center: { char: "sofiya", mood: L("Сором'язливе сяйво", "Luminous Shyness"), emote: "✨" } },
          text: L(
            "Софія Вишневська зупиняється біля різьбленої балюстради, легенько поправляючи круглі окуляри й темне каштанове волосся, перехоплене оксамитовою стрічкою. У її очах відбиваються вогники ліхтарів — ніби вона одночасно прагне ступити в коло й боїться розбудити давній сон.",
            "Sofiya Vyshnevska pauses by the carved railing, gently adjusting her round spectacles and the velvet ribbon binding her dark chestnut waves. Lantern reflections shimmer behind her lenses, caught between quiet longing and hesitation before an awakened dream."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Київський уклін", "Courtly Kyiv Bow"),
          text: L(
            "Я знімаю капелюха, пригладжую вуса й подаю їй розкриту долоню з легким салонним уклоном: «Пані Софіє, закони класичної механіки стверджують, що цей вальс втратить усяку симетрію, якщо ми залишимо його інтендантам гарнізону».",
            "Removing my hat and smoothing my handlebar mustache, I offer my open palm with a courtly Kyiv bow: \"Dr. Vyshnevska, classical mechanics dictates that this waltz will forfeit all symmetry if abandoned entirely to garrison quartermasters.\""
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Лагідна усмішка", "Melodic Warmth"), emote: "🌸" } },
          text: L(
            "«Ви ризикуєте репутацією теоретика, Петре, — її тихий мелодійний голос тремтить від стриманої радості, коли тепла долоня лягає в мою. — Востаннє я кружляла під музику ще до того, як у моєму житті з'явилися свинцеві контейнери».",
            "\"You hazard your reputation as a theorist, Petro,\" she murmurs, her melodic voice trembling with shy delight as her slim hand settles into mine. \"I have not turned to three-quarter time since before lead isotope casks entered my life.\""
          )
        },
        {
          protagMood: L("Бережне ведення", "Protective Grace"),
          text: L(
            "Коли моя долоня лягає їй на талію поверх легкого вовняного жакета, Софія спершу ступає обережно, мов по тонкій кризі. Та вже на третьому такті її крок набуває тієї невагомої, вихованої з дитинства грації, якої не здатні стерти жодні табірні роки.",
            "As my palm rests lightly against the wool at her waist, Sofiya steps cautiously at first, as though testing thin river ice. By the third measure, effortless girlhood grace returns to her feet, unbroken by years behind barbed wire."
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Травень у Харкові", "Kharkiv May Memory"), emote: "🕯️" } },
          text: L(
            "«Ця мелодія... — шепоче вона, дивлячись кудись поверх мого плеча у вечірнє листя. — У травні тридцять п'ятого року в садочку нашого харківського УФТІ на Чайковській квітував бузок, і Лев Шубников виніс у двір старий заводний патефон».",
            "\"This very melody...\" she whispers, gazing past my shoulder into the lantern-lit leaves. \"In May of thirty-five, lilacs bloomed across our Kharkiv UFTI courtyard on Chaikovska Street, and young Lev Shubnikov carried out a wind-up gramophone.\""
          )
        },
        {
          music: "tender",
          stage: { center: { char: "sofiya", mood: L("Світла печаль", "Luminous Elegy"), emote: "🌿" } },
          text: L(
            "Ми повільно обертаємося в найтихішому кутку майданчика, де тіні лип огортають нас від сторонніх очей. Голос Софії звучить чисто й трепетно, наче вона гортає сторінки схованого в палітурці рукописного зошита.",
            "We turn unhurriedly through the quietest corner of the pavilion where linden shadows shelter us from onlookers. Her voice grows clear and reverent, as though turning tissue-thin pages of a hidden samizdat notebook."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "«Тоді до Харкова приїздили європейські фізики, сперечалися про кріогеніку французькою й німецькою, а ввечері пили чай із вишневим варенням і сміялися до півночі. Ми вірили, що наука — це вільна республіка світла... а за два роки інститутський двір занімів після нічних арештів тридцять сьомого».",
            "\"Visiting European physicists debated cryogenics in French and German, then drank cherry-preserve tea and danced until midnight. We believed science was an untouchable republic of light—until the nocturnal arrests of thirty-seven left that garden silent.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Тиха ніжність", "Quiet Tenderness"),
          text: L(
            "Я трохи міцніше притримую її за руку, стишуючи крок під м'яке зітхання скрипок: «Вони змогли розбити патефон і запечатати лабораторії, Софіє. Але поки ви пам'ятаєте запах того бузку й такт тієї платівки — їхня республіка жива».",
            "Drawing her fingers a fraction closer against mine, I slow our turn to the sighing strings: \"They could smash the gramophone and padlock the laboratories, Sofiya. Yet so long as you carry that lilac air and measure, their republic endures.\""
          )
        },
        {
          sfx: "heart",
          stage: { center: { char: "sofiya", mood: L("Вдячна близькість", "Grateful Closeness"), emote: "💗" } },
          text: L(
            "За склом її круглих окулярів зблискує прозора волога, але на вустах розквітає дивовижно спокійна усмішка. Не розриваючи танцю, Софія довірливо схиляє голову й притуляється щокою до лацкана мого піджака, слухаючи рівний стукіт мого серця.",
            "A clear shimmer catches behind her round spectacles, yet a remarkably peaceful smile parts her lips. Without breaking our slow waltz, Sofiya leans in and rests her warm cheek gratefully against my lapel, listening to my heartbeat."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "«Дякую вам, Петре... — ледь чутно видихає вона в сукно мого коміра, поки останні такти вальсу тануть у вечірньому повітрі. — Сьогодні мені вперше за сім років здалося, що музика повернулася не як привид, а як життя».",
            "\"Thank you, Petro...\" she breathes against the wool of my coat as the final bars dissolve into the linden dusk. \"For the first time in seven years, the music feels not like a ghost, but like living breath again.\""
          )
        }
      ],
      choicePrompt: () => L("ОСТАННІЙ АКОРД ПІД ЛИПАМИ — Як ви завершите цей харківський вальс?", "THE FINAL MEASURE BENEATH THE LINDENS — How Do You Close Her Kharkiv Waltz?"),
      choices: () => [
        {
          label: L("🤍 Ніжно огорнути її плечі долонями й пообіцяти, що більше жодна мелодія в її житті не обірветься страхом", "🤍 Hold her close beneath the lanterns and promise no melody of hers will ever end in fear again"),
          tag: L("Софія +13💗", "Sofiya +13💗"),
          effects: { affection: { sofiya: 13 }, noRivalry: true },
          next: "date_sofiya_dancefloor_a"
        },
        {
          label: L("🌿 Тихо процитувати рядок про весняний Харків і вклонитися пам'яті вчених із вулиці Чайковської", "🌿 Murmur a classic spring verse and honor Lev Shubnikov's vanished UFTI garden circle"),
          tag: L("Софія +10💗 | Гідність +3", "Sofiya +10💗 | Dignity +3"),
          effects: { affection: { sofiya: 10 }, dignity: 3, noRivalry: true },
          next: "date_sofiya_dancefloor_b"
        },
        {
          label: L("😒 Різко відсторонитися й зауважити, що згадувати репресованих фізиків УФТІ посеред парку — нерозважлива дурість", "😒 Step back stiffly and scold her for mentioning purged UFTI physicists near a public pavilion"),
          tag: L("Софія -10💔 | Образа +1", "Sofiya -10💔 | Resentment +1"),
          effects: { affection: { sofiya: -10 }, resentment: { sofiya: 1 }, noRivalry: true },
          next: "date_sofiya_dancefloor_c"
        }
      ]
    },

    date_sofiya_dancefloor_a: {
      bg: "dancefloor",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Обітниця серця", "Steadfast Devotion"),
          text: L(
            "Коли репродуктор стихає, я не відпускаю її рук, а лише бережно вкриваю її пальці своїми долонями. «Поки я поруч, Софіє, наш патефон гратиме до кінця кожної платівки — тут і пізніше, коли ми повернемося під каштани й бузок».",
            "Even after the loudspeaker falls quiet, I keep her slim hands sheltered gently within both of mine. \"So long as I stand beside you, Sofiya, every record shall play cleanly to its final groove—here, and beneath homeward lilacs.\""
          )
        },
        {
          sfx: "heart",
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Сяюча ніжність", "Radiant Tenderness"), emote: "💗" } },
          text: L(
            "Софія підводить обличчя, і рум'янець заливає її щоки тепліше за світло паркових ліхтарів. «Ви вмієте казати неможливі речі таким спокійним київським тоном, Петре, що серце негайно приймає їх за аксіому».",
            "Sofiya lifts her gaze, a soft rose warmth coloring her cheeks deeper than the lantern glow. \"You speak impossible promises in such a calm Kyiv baritone, Petro, that my heart immediately accepts them as axiom.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Лагідна іронія", "Gentle Wit"),
          text: L(
            "«Найкращі теореми завжди починаються з сміливої аксіоми, пані Вишневська», — усміхаюся я, легко торкаючись губами її теплих кісточок пальців.",
            "\"Every enduring theorem begins with one fearless axiom, my dear Dr. Vyshnevska,\" I smile, brushing a reverent kiss across her warm knuckles."
          )
        },
        {
          text: L(
            "Дорогою назад крізь темну липову алею вона не випускає мого ліктя, тихо наспівуючи собі під ніс знайомий мотив із травневого саду тридцять п'ятого року.",
            "All the way back along the darkened linden walk, she clings warmly to my arm, humming under her breath that reclaimed May melody from thirty-five."
          )
        }
      ],
      next: "week_end_step"
    },

    date_sofiya_dancefloor_b: {
      bg: "dancefloor",
      music: "valse_noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Поетична шана", "Poetic Homage"),
          text: L(
            "Я схиляю голову в тихому поклоні, наче перед невидимими колегами з вулиці Чайковської: «„І квітне бузок над нічним інститутом, де формули світяться тихо, мов зорі...“ За Шубникова і за ваш незламний Харків, Софіє».",
            "Inclining my head as though saluting unseen colleagues on Chaikovska Street, I murmur softly: \"'Still blooms the lilac above night-lit blackboards where equations burn steadier than stars...' To Shubnikov, and to your unbroken Kharkiv, Sofiya.\""
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Глибока вдячність", "Deep Kinship"), emote: "✨" } },
          text: L(
            "Вона вражено затримує подих, а її пальці міцно стискають мою долоню. «Ви вгадали саме ту інтонацію, Петре... З вами навіть на краю Уралу не почуваєшся сиротою свого часу».",
            "She catches her breath in quiet wonder, tightening her fingers gratefully around mine. \"You captured that exact cadence, Petro... Beside you, even at the edge of the Urals, one is never exiled from one's own century.\""
          )
        },
        {
          text: L(
            "Починається ще один повільний фокстрот, і цього разу Софія сама легко веде мене назад у коло золотого світла під липами.",
            "Another gentle foxtrot crackles to life overhead, and this time Sofiya herself guides me smiling back into the golden ring of lantern light."
          )
        }
      ],
      next: "week_end_step"
    },

    date_sofiya_dancefloor_c: {
      bg: "dancefloor",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Холодна пересторога", "Stiff Caution"),
          text: L(
            "Я швидко розмикаю обійми й озираюся на сусідні пари: «Софіє, благаю, не називайте прізвищ репресованих харківських фізиків біля міської естради. Нам вистачає нагляду і в лабораторії».",
            "Releasing her waist abruptly, I glance warily toward neighboring couples: \"Sofiya, please refrain from naming purged Kharkiv physicists beside a municipal bandstand. We endure quite enough surveillance inside the laboratory.\""
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Згасле світло", "Wounded Silence"), emote: "🥀" } },
          text: L(
            "Вона миттєво блідне, ховає руки в кишені жакета й опускає очі до стертих дощок паркету. «Ви маєте рацію, Петре Миколайовичу... Пробачте. Я на хвилину забула, де саме ми перебуваємо».",
            "All warmth drains from her cheeks as she slips her hands swiftly into her jacket pockets, eyes dropping to the scuffed planks. \"You are quite right, Petro Mykolaiovych... Forgive me. For one foolish minute I forgot where we live.\""
          )
        },
        {
          text: L(
            "Новий вальс звучить уже порожньо й чужо; ми мовчки сходимо з дерев'яних східців павільйону, тримаючи між собою крижану дистанцію.",
            "The next waltz rings hollow through the cool night air as we descend the pavilion steps in stiff, unbroken silence."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // 2. PHOTO ATELIER: MAGNESIUM FLASH, 1937 BLACKED-OUT FACES & PERMANENCE
    // =========================================================================
    date_sofiya_photo_atelier: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • ФОТОАТЕЛЬЄ «СВІТЛОПИС»: ПЕРЕМОГА НАД ЧОРНОЮ ТУШШЮ", "SUNDAY DATE • PHOTO ATELIER: DEFYING THE INDIA INK OF ERASURE"),
      bg: "photo_atelier",
      music: "noir",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Оксамитова півтінь", "Sepia Stillness"),
          text: L(
            "У старому міському фотоательє пахне гіпосульфітом, вологим оксамитом і нагрітим червоним деревом. Під скляним дахом стоїть велика павільйонна камера на тринозі з мідним об'єктивом і вузьким лотком для магнієвого порошку.",
            "The old municipal photo atelier smells of sodium thiosulfate fixer, heavy velvet drapes, and polished mahogany. Beneath its slanted skylight stands a brass-lensed bellows view camera flanked by a narrow magnesium flash tray."
          )
        },
        {
          stage: { center: { char: "sofiya", mood: L("Тривожне завмирання", "Quiet Tremor"), emote: "📷" } },
          text: L(
            "Сивий майстер ховається під чорним сукном, вирівнюючи фокус біля мальованої ширми з колонадою. Поруч зі мною на віденській канапці Софія сидить неприродно рівно, і я помічаю, як дрібно тремтять її пальці на колінах.",
            "While the elderly photographer ducks beneath his black focusing cloth before a painted portico backdrop, Sofiya sits unnaturally still beside me on the bentwood settee, her slim fingers trembling faintly against her skirt."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Уважна турбота", "Attentive Concern"),
          text: L(
            "Я стишую голос так, щоб чув лише шелест її стрічки: «Софіє, ваші руки холодніші за рідкий азот. Якщо цей мідний об'єктив викликає у вас неприємні асоціації з перепустками спецвідділу — ми негайно підемо на вулицю».",
            "Lowering my voice beneath the rustle of focusing curtains, I lean closer: \"Sofiya, your fingertips are colder than liquid nitrogen. If that brass lens reminds you too keenly of security-dossier mugshots, we shall walk straight back outside.\""
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Гірка сповідь", "Haunted Candor"), emote: "🕯️" } },
          text: L(
            "Вона ледь помітно хитає головою, поправляючи круглі окуляри тремтячою рукою: «Ні, Петре, справа не в перепустках... Я просто не ставала перед великою камерою від самої осені тридцять сьомого року».",
            "She shakes her head faintly, steadying her round spectacles with one hand: \"No, Petro, it is not the dossier badges... I simply have not sat before a portrait camera since the autumn of thirty-seven.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "«У коридорі нашого відділу в Харкові висів великий груповий знімок весняного семінару УФТІ. Коли восени почалися арешти, перелякані писарі щоранку знімали раму й густо замальовували чорною тушшю обличчя тих, кого забрали вночі».",
            "\"Along our Kharkiv institute corridor hung a framed panorama from the UFTI spring seminar. Once the arrests began, frightened clerks took down the glass every week to black out vanished colleagues' faces with thick India ink.\""
          )
        },
        {
          protagMood: L("Стиснуте серце", "Somber Reverence"),
          text: L(
            "В ательє стає так тихо, що чути лише цокання настінного маятника за оксамитовою портьєрою. У тьмяному світлі верхнього вікна каштанове волосся Софії відливає темною бронзою, а погляд здається беззахисним і глибоким.",
            "Silence settles so deeply across the studio that only the wall pendulum ticks behind the crimson drapery. Beneath the angled skylight her chestnut waves gleam like dark bronze, her gaze vulnerable behind thin glass lenses."
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Тінь стирання", "Shadow of Erasure"), emote: "🌑" } },
          text: L(
            "«До грудня половина ряду перетворилася на чорні плями, і мені почало здаватися, що сам спалах магнію — це передвісник зникнення. Ніби срібло на скляній пластині фіксує людину лише для того, щоб долі було легше її викреслити».",
            "\"By December half the front row had turned to ink blots, until magnesium flashes came to feel like omens of erasure—as though silver halide fixed a human face merely so fate could cross it out.\""
          )
        },
        {
          music: "lullaby",
          speaker: "bolbochan",
          protagMood: L("Непохитна ніжність", "Unshakable Tenderness"),
          text: L(
            "Не кажучи гучних слів, я беру її холодну праву долоню й міцно переплітаю свої пальці з її пальцями просто на видноті, у самому центрі майбутнього кадру. «Туш стирає лише там, де людину залишають наодинці зі страхом, Софіє».",
            "Without theatrical flourish, I take her chilled right hand and lace my fingers firmly through hers in plain sight at the center of the camera's frame. \"India ink wins only when fear forces people to stand apart, Sofiya.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Нехай це срібло запам'ятає інший закон: ми сидимо поруч, мої пальці тримають ваші, і жоден писар у світі не розведе цю хімічну сполуку без нашої згоди».",
            "\"Let silver bromide record a sturdier law today: we sit side by side, my fingers anchor yours, and no clerk alive has solvent strong enough to part this bond.\""
          )
        },
        {
          sfx: "heart",
          stage: { center: { char: "sofiya", mood: L("Просвітлена довіра", "Radiant Trust"), emote: "💗" } },
          text: L(
            "Тремтіння в її руці раптом вщухає; Софія відповідає на мій потиск несподівано тепло й міцно, трохи нахиляючи плече до мого плеча. Коли фотограф піднімає руку біля магнієвого лотка, вона вже не заплющує очей від тривоги.",
            "All tremor vanishes from her fingers; Sofiya returns my clasp with sudden warmth and leans her shoulder gently against mine. When the old master raises his striker beside the magnesium tray, she no longer flinches."
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Усмішка у вічність", "Smile Into Permanence"), emote: "✨" } },
          text: L(
            "Срібний спалах осяває павільйон м'яким білим сяйвом — і саме цієї миті Софія дарує об'єктиву тиху, променисту усмішку людини, яка знову дозволила собі існувати назавжди. «Здається, Петре, ми щойно перемогли темряву в одному окремому кадрі».",
            "A crisp white magnesium flare bathes the parlor—catching Sofiya in a luminous, unguarded smile of reclaimed permanence as white smoke curls toward the rafters. \"I believe, Petro, we have just defeated oblivion in one small frame.\""
          )
        }
      ],
      choicePrompt: () => L("ПІСЛЯ СПАЛАХУ МАГНІЮ — Що ви зробите, поки проявляється скляна пластина?", "AFTER THE MAGNESIUM FLASH — What Do You Do While the Glass Plate Develops?"),
      choices: () => [
        {
          label: L("🤍 Попросити два відбитки, підписати зворот київською присвятою й сховати її портрет коло самого серця", "🤍 Order twin prints, inscribe a tender Kyiv dedication on hers, and keep the second over your heart"),
          tag: L("Софія +13💗", "Sofiya +13💗"),
          effects: { affection: { sofiya: 13 }, noRivalry: true },
          next: "date_sofiya_photo_atelier_a"
        },
        {
          label: L("📷 Пояснити поезію галогенідів срібла як світла, що перемагає час сильніше за будь-який цензурний наказ", "📷 Reflect poetically on silver halides preserving true light beyond any censor's decree"),
          tag: L("Софія +10💗 | Гідність +3", "Sofiya +10💗 | Dignity +3"),
          effects: { affection: { sofiya: 10 }, dignity: 3, noRivalry: true },
          next: "date_sofiya_photo_atelier_b"
        },
        {
          label: L("😒 Пожартувати, що спільне фото в ательє лише полегшить роботу слідчим, якщо нас колись заарештують разом", "😒 Joke dryly that a joint studio portrait merely saves investigators paperwork in a future arrest"),
          tag: L("Софія -10💔 | Образа +1", "Sofiya -10💔 | Resentment +1"),
          effects: { affection: { sofiya: -10 }, resentment: { sofiya: 1 }, noRivalry: true },
          next: "date_sofiya_photo_atelier_c"
        }
      ]
    },

    date_sofiya_photo_atelier_a: {
      bg: "photo_atelier",
      music: "lullaby",
      lines: () => [
        {
          protagMood: L("Бережна присвята", "Tender Inscription"),
          text: L(
            "Коли майстер виносить дві ще теплі після сушіння картки в тиснений паспарту, я дістаю перову ручку й виводжу на звороті її примірника: «Софії — світлу, якого не торкнеться жодна тінь. П. Б.».",
            "When the photographer brings out two warm sepia prints in embossed mounts, I uncork my fountain pen and write softly across the back of hers: \"To Sofiya—light no shadow shall ever obscure. P. B.\""
          )
        },
        {
          sfx: "heart",
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Зворушене щастя", "Touched Radiance"), emote: "💗" } },
          text: L(
            "Софія проводить кінчиком пальця по свіжому чорнилу й дивиться на наші сплетені руки на знімку так, ніби бачить диво. «Я покладу її між сторінками свого найдорожчого харківського зошита з віршами, Петре».",
            "Sofiya traces the fresh ink reverently, gazing at our intertwined hands in the sepia print as though witnessing a small miracle. \"I shall slip this between the pages of my dearest hidden Kharkiv poetry notebook, Petro.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Біля самого серця", "Over the Heart"),
          text: L(
            "«А другий відбиток нестиме постійну службу у внутрішній кишені мого піджака — просто з лівого боку», — відповідаю я, ховаючи картку коло грудей.",
            "\"And its twin enters permanent duty inside my left breast pocket,\" I reply quietly, tucking my copy directly over my heart."
          )
        },
        {
          text: L(
            "На порозі ательє Софія сама бере мене під руку, і її усмішка у вечірньому сонці сяє ще тепліше, ніж на проявленому сріблі.",
            "Stepping out onto the sunlit cobblestones, Sofiya threads her arm securely through mine, smiling even brighter in living daylight than upon silver paper."
          )
        }
      ],
      next: "week_end_step"
    },

    date_sofiya_photo_atelier_b: {
      bg: "photo_atelier",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Філософія світла", "Photochemical Poetics"),
          text: L(
            "«Знаєте, пані радіохіміку, — зауважую я, роздивляючись теплий сепійний тон свіжого відбитка, — кожен фотон, що торкнувся цієї емульсії від вашої усмішки, назавжди змінив кристалічну ґратку срібла. Історія безсила перед квантовою хімією».",
            "\"Observe as a fellow chemist, Sofiya,\" I murmur over the warm sepia card, \"every photon reflected from your smile permanently altered that silver crystal lattice. Bureaucrat ink remains powerless against quantum photochemistry.\""
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Лагідний сміх", "Melodic Laughter"), emote: "✨" } },
          text: L(
            "Софія тихо сміється, поправляючи оксамитову стрічку у волоссі: «Тільки ви, Петре, здатні перетворити звичайний проявник на філософський трактат про безсмертя душі!»",
            "Sofiya laughs softly, touching the velvet ribbon in her hair: \"Only you, Petro, could turn darkroom developer into a philosophical treatise on the resilience of the soul!\""
          )
        },
        {
          text: L(
            "Ми виходимо з павільйону пліч-о-пліч, бережно несучи загорнуту в цигарковий папір картку, де ми обоє дивимося вперед без жодної тіні страху.",
            "We leave the studio side by side, carrying in tissue paper the quiet proof of two faces looking forward unafraid."
          )
        }
      ],
      next: "week_end_step"
    },

    date_sofiya_photo_atelier_c: {
      bg: "photo_atelier",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Невдалий сарказм", "Grim Gallows Humor"),
          text: L(
            "Я сухо кривлю кутик вусів: «Принаймні, якщо особовий відділ колись вирішить відкрити спільну справу, ми заощадимо їхнім писарям фотопластинку».",
            "Twisting one corner of my mustache in bleak irony, I mutter: \"At least should the Special Section ever open a joint file on us, we have spared their clerks an extra photographic plate.\""
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Болісне мовчання", "Stricken Chill"), emote: "🥀" } },
          text: L(
            "Пальці Софії миттєво вислизають із моєї долоні, ніби обпечені. «Не треба так жартувати, Петре... Я щойно відкрила вам те, про що мовчала роками, а ви знову впустили сюди ту саму чорну туш».",
            "Sofiya's fingers slip out of mine as though scalded. \"Please do not joke like that, Petro... I trusted you with a wound kept silent for seven years, and one remark poured India ink straight back over the glass.\""
          )
        },
        {
          text: L(
            "Вона мовчки ховає готовий знімок у сумочку, навіть не глянувши на нього, і всю зворотну дорогу дивиться лише собі під ноги.",
            "Without glancing at the finished print, she slips it wordlessly into her bag and walks back to the compound staring solely at the pavement."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // 3. CHESS PARK GAZEBO: QUEEN'S GAMBIT, JASMINE TEA & SLOVO HOUSE POETS
    // =========================================================================
    date_sofiya_chess_park: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • ШАХОВА АЛЬТАНКА: ФЕРЗЕВИЙ ГАМБІТ І ПОЕТИ ЗІ «СЛОВА»", "SUNDAY DATE • PARK CHESS GAZEBO: QUEEN'S GAMBIT & THE POETS OF SLOVO HOUSE"),
      bg: "chess_park",
      music: "lab",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Стратегічний спокій", "Positional Serenity"),
          text: L(
            "У дерев'яній парковій альтанці шелестять соснові гілки, а на стертій клітчастій дошці між нами вишикувався кришталево чистий ендшпіль ферзевого гамбіту. Лаковані фігури м'яко виблискують у прохолодному недільному сонці.",
            "Pine boughs whisper above the octagonal park gazebo where a crystal-clear Queen's Gambit endgame unfolds between us across a weathered chessboard. Varnished boxwood pieces catch the pale Sunday sunlight."
          )
        },
        {
          stage: { center: { char: "sofiya", mood: L("Лагідна зосередженість", "Serene Precision"), emote: "♟️" } },
          text: L(
            "Софія сидить навпроти, підперши щоку вузькою долонею; її круглі окуляри ледь сповзли на перенісся, а оксамитова стрічка в каштанових хвилях тихо тріпоче на вітрі. Поряд із її білими пішаками парують два алюмінієві кухлики з її термоса.",
            "Sofiya sits opposite with her chin resting lightly on her palm, round spectacles perched gently on her nose while the velvet ribbon in her chestnut hair stirs in the breeze. Beside her white pawns steam two thermos cups."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Шляхетне захоплення", "Admiring Appraisal"),
          text: L(
            "Я вдихаю тонкий квітковий аромат над гарячим чаєм і задумливо торкаюся вусів: «Жасминовий лист посеред закритого уральського містечка — і водночас абсолютно безжальна блокада мого чорного слона на полі d6. Ви небезпечний суперник, пані Софіє».",
            "Inhaling the delicate floral steam above my cup, I stroke my mustache thoughtfully: \"Real jasmine tea inside a closed Ural garrison—paired with a merciless blockade of my dark-squared bishop on d6. You are formidable, Dr. Vyshnevska.\""
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Тиха пустотливість", "Quiet Mischief"), emote: "🍵" } },
          text: L(
            "«Жасмин мені прислала тітка з Полтави ще минулої осені, я берегла його для особливої неділі, — усміхається вона, плавно переводячи свого білого коня на c5. — А позиційній терплячості мене навчили не в інституті, Петре».",
            "\"My aunt in Poltava sent dried jasmine blossoms last autumn, and I saved the tin for a worthy Sunday,\" she smiles, gliding her white knight cleanly to c5. \"As for positional patience, I learned that far outside the laboratory, Petro.\""
          )
        },
        {
          music: "tender",
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Неділя на Сумській", "Sumska Street Sunday"), emote: "🕯️" } },
          text: L(
            "Вона обіймає теплий кухлик обома долонями, і її мелодійний голос наповнюється м'яким світлом спогаду: «На початку тридцятих у Харкові, в саду неподалік Сумської вулиці, щонеділі збиралися мешканці письменницького будинку „Слово“».",
            "Cradling the warm metal cup between both palms, she lets her melodic voice soften into memory: \"In early nineteen-thirties Kharkiv, along the park benches off Sumska Street, writers from the Slovo House gathered every Sunday over chessboards.\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "«Мій старший кузен приводив мене туди ще студенткою. Поети й драматурги розігрували гамбіти під каштанами й між кожним другим ходом палко сперечалися про внутрішню риму, античний гекзаметр і майбутнє українського театру».",
            "\"My older cousin brought me there as a chemistry student. Poets and playwrights contested gambits beneath the horse-chestnuts, pausing every second move to argue internal rhyme, Greek hexameters, and the future of Ukrainian theater.\""
          )
        },
        {
          protagMood: L("Уважне розуміння", "Reverent Recognition"),
          text: L(
            "Я дивлюся на її стрункі пальці над шахівницею й раптом ще глибше розумію, чому вона з такою тихою відвагою переписує від руки заборонені вірші ночами у своєму гуртожитку. Кожен хід для неї — це збережений голос тих алей.",
            "Watching her slender fingers hover above the carved wood, I understand more deeply than ever why she copies forbidden verses by candlelight in her dormitory room. Every quiet ritual she keeps preserves voices swept from those avenues."
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Кришталева ясність", "Crystalline Poise"), emote: "🌿" } },
          text: L(
            "«Один сивий перекладач тоді сказав мені: „У шахах і в поезії, Софійко, перемагає не крик і не груба сила, а тиха вірність правильній клітинці“. І ось тепер ваш король, здається, опинився в цугцвангу, Петре».",
            "\"One silver-haired translator told me then: 'In chess as in poetry, Sofiyka, victory belongs never to noise or brute force, but to quiet fidelity on the right square.' And now, Petro, I fear your king stands in zugzwang.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Галантна капітуляція", "Chivalrous Capitulation"),
          text: L(
            "Я перевіряю діагоналі: її білий слон і кінь сплели навколо мого короля таку витончену мережу, що будь-який мій хід відкриває шлях її прохідному пішакові. «Витончений мат за три ходи — гідний найкращих умів Сумської вулиці».",
            "Scanning the diagonals, I find her white bishop and knight weaving an inescapable geometric net before her passed pawn. \"Mate in three of exquisite economy—worthy of the finest salons along Sumska Street.\""
          )
        },
        {
          sfx: "heart",
          stage: { center: { char: "sofiya", mood: L("Лагідний рум'янець", "Warm Rose Blush"), emote: "💗" } },
          text: L(
            "Я обережно вкладаю свого чорного короля на дошку, а потім простягаю руку й легенько торкаюся кінчиків її пальців біля білого ферзя. Софія злегка шаріється, не забираючи долоні з теплого дерева шахівниці.",
            "Laying my black king gently upon its side, I reach across the board to brush her fingertips beside the white queen. Sofiya blushes delicately behind her round spectacles, leaving her hand resting warmly beneath mine."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "«Знаєте, чого мені найбільше бракувало всі ці роки, Петре? — тихо зізнається вона, підливаючи нам останній жасминовий чай. — Людини, якій не треба пояснювати, чому вірш і шаховий етюд мають одну природу».",
            "\"Do you know what I missed most through all these lonely years, Petro?\" she confesses softly, pouring the last fragrant jasmine tea between us. \"Someone to whom one never needs explain why a poem and an endgame share one soul.\""
          )
        }
      ],
      choicePrompt: () => L("ЕНДШПІЛЬ У ПАРКОВІЙ АЛЬТАНЦІ — Що ви скажете Софії над шахівницею?", "ENDGAME IN THE GAZEBO — How Do You Answer Sofiya Across the Chessboard?"),
      choices: () => [
        {
          label: L("🤍 Зігріти її долоню в своїх руках і попросити колись прочитати вам уголос вірші поетів будинку «Слово»", "🤍 Enfold her hand warmly and ask her to read the treasured verses of Slovo House aloud to you someday"),
          tag: L("Софія +13💗", "Sofiya +13💗"),
          effects: { affection: { sofiya: 13 }, noRivalry: true },
          next: "date_sofiya_chess_park_a"
        },
        {
          label: L("♟️ Запропонувати реванш, де ставкою буде по одній строфі улюбленої української поезії за кожну взяту фігуру", "♟️ Propose a rematch wagering one cherished stanza of classic Ukrainian verse for every captured piece"),
          tag: L("Софія +10💗 | Гідність +3", "Sofiya +10💗 | Dignity +3"),
          effects: { affection: { sofiya: 10 }, dignity: 3, noRivalry: true },
          next: "date_sofiya_chess_park_b"
        },
        {
          label: L("😒 Зауважити зверхньо, що поети зі «Слова» програли свій головний гамбіт історії через зайвий романтизм", "😒 Remark coldly that the poets of Slovo House lost history's real gambit through naive romanticism"),
          tag: L("Софія -10💔 | Образа +1", "Sofiya -10💔 | Resentment +1"),
          effects: { affection: { sofiya: -10 }, resentment: { sofiya: 1 }, noRivalry: true },
          next: "date_sofiya_chess_park_c"
        }
      ]
    },

    date_sofiya_chess_park_a: {
      bg: "chess_park",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Глибока довіра", "Intimate Reverence"),
          text: L(
            "Я огортаю її пальці обома долонями просто поверх клітинок центру дошки: «Коли будете готові, Софіє, прочитайте мені ті рядки з вашого зошита тихим вечором. Я берегтиму їх так само свято, як і вас».",
            "Enfolding her slim hand gently atop the center squares, I speak in a quiet murmur: \"Whenever your heart feels ready, Sofiya, read me those verses from your hidden notebook. I shall guard both them and you as sacred.\""
          )
        },
        {
          sfx: "heart",
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Сяйво довіри", "Wholehearted Trust"), emote: "💗" } },
          text: L(
            "Очі Софії за круглими скельцями розширюються від подиву й безмежної ніжності; вона довірливо кладе другу долоню поверх моєї. «Ви перший у цьому місті, Петре, кому я не боюся віддати цей ключ».",
            "Behind her round lenses Sofiya's eyes widen with luminous gratitude, and she lays her free hand tenderly atop mine. \"You are the very first soul in this town, Petro, whom I trust wholeheartedly with that key.\""
          )
        },
        {
          text: L(
            "Ми неквапливо складаємо дерев'яні фігури в стару скриньку, і всю дорогу парковою стежкою в повітрі між нами бринить тепло жасмину й несказаних віршів.",
            "Together we pack the carved pieces into their wooden box, walking back down the pine path wrapped in the lingering warmth of jasmine and shared trust."
          )
        }
      ],
      next: "week_end_step"
    },

    date_sofiya_chess_park_b: {
      bg: "chess_park",
      music: "lullaby",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Салонний азарт", "Poetic Wager"),
          text: L(
            "Я починаю розставляти білі й чорні пішаки на другу партію: «Вимагаю негайного реваншу за регламентом Сумської вулиці! Хто втрачає туру або слона — декламує з пам'яті строфу Рильського чи Зерова».",
            "Resetting the ranks briskly across the board, I arch one eyebrow: \"I demand an immediate Sumska Street rematch! Whoever loses rook or bishop must recite from memory a stanza of Rylsky or Zerov.\""
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Мелодійний сміх", "Delighted Sparkle"), emote: "✨" } },
          text: L(
            "Софія дзвінко сміється, поправляючи окуляри з лукавим блиском в очах: «Остерігайтеся, пане теоретику — за такого регламенту ви ризикуєте навмисне підставляти фігури лише для того, щоб послухати сонети!»",
            "Sofiya laughs like silver bells, nudging her spectacles up with mischievous delight: \"Beware, Professor—under such rules you may catch yourself sacrificing rooks on purpose merely to hear another sonnet!\""
          )
        },
        {
          text: L(
            "Друга партія триває до перших вечірніх сутінків, і кожен розміняний слон перетворює холодну уральську альтанку на живий куточок довоєнного київсько-харківського салону.",
            "Our second game stretches blissfully until twilight, every traded piece transforming the chilly Ural gazebo into a living pre-war Kyiv-Kharkiv literary salon."
          )
        }
      ],
      next: "week_end_step"
    },

    date_sofiya_chess_park_c: {
      bg: "chess_park",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Гіркий скепсис", "Cold Cynicism"),
          text: L(
            "Я похмуро зсуваю фігури докупи: «Красива легенда, Софіє, але історія доводить інше — груба сила змела весь той будинок „Слово“ разом із їхніми гекзаметрами й правильними клітинками».",
            "Sweeping the pieces roughly toward the center, I sigh coldly: \"A pretty fable, Sofiya, yet history proved the opposite—brute force swept away Slovo House alongside all their hexameters and noble squares.\""
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Тихий біль", "Quiet Heartache"), emote: "🥀" } },
          text: L(
            "Вона завмирає з кришкою термоса в руках, і її голос стає крихким, мов тонке скло: «Я знала це краще за будь-кого, Петре... Саме тому так боляче чути вирок їм ще й із ваших уст».",
            "She freezes with the thermos cap in her fingers, her soft voice turning brittle as frost: \"None knows their fate more painfully than I, Petro... Which is why hearing you ratify their erasure cuts so deeply.\""
          )
        },
        {
          text: L(
            "Софія мовчки зачиняє шахову скриньку на металевий гачок, і прохолодний сосновий вітер миттєво видуває затишок із порожньої альтанки.",
            "Closing the wooden chess case with a quiet metallic click, Sofiya rises first, leaving the pine gazebo suddenly cold and desolate."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // 4. SHOOTING GALLERY (TIR): OPTICAL PARALLAX, FIVE TIN DUCKS & GAZIROVKA
    // =========================================================================
    date_sofiya_shooting_gallery: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • ТИР БУДИНКУ КУЛЬТУРИ: ПАРАЛАКС І ВИШНЕВА ГАЗИРОВКА", "SUNDAY DATE • DOM KULTURY SHOOTING GALLERY: OPTICAL PARALLAX & CHERRY SODA"),
      bg: "shooting_gallery",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Іронічна екскурсія", "Amused Curiosity"),
          text: L(
            "Біля фанерного павільйону тиру за Будинком культури пахне рушничним мастилом, свіжою тирсою й солодким сиропом із сусіднього сатуратора. Під бляшаним козирком повільно рухається ланцюжок облуплених жерстяних качечок.",
            "Outside the painted plywood *Tir* booth behind the Dom Kultury, the crisp Sunday air smells of gun oil, pine sawdust, and sweet fruit syrup from a chrome soda cart. Beneath a tin awning clatters an endless row of dented metal ducks."
          )
        },
        {
          stage: { center: { char: "sofiya", mood: L("Скромна цікавість", "Demure Curiosity"), emote: "🦆" } },
          text: L(
            "Вусатий черговий у ватнику скептично зиркає на тендітну Софію в охайному пальті й в'язаних рукавичках, ліниво викладаючи на прилавок потерту пружинну пневматичну гвинтівку й п'ять свинцевих кульок.",
            "The grizzled booth attendant eyes delicate, spectacled Sofiya in her neat coat and knitted mittens with undisguised amusement, sliding a worn spring-piston air rifle and five lead pellets lazily onto the counter."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Джентльменська підтримка", "Gallant Encouragement"),
          text: L(
            "Я галантно знімаю перед нею капелюха: «Пані Софіє, тутешні прицільні планки налаштовані з підступністю середньовічної алхімії. Якщо бажаєте, я спочатку перевірю похибку ствола».",
            "Tipping my hat gallantly beside the wooden rail, I murmur: \"Dr. Vyshnevska, municipal carnival sights are calibrated with all the honesty of medieval alchemy. Allow me to test the barrel drift first if you wish.\""
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Лагідний азарт", "Gentle Determination"), emote: "👓" } },
          text: L(
            "«Дозвольте спершу один маленький експеримент, Петре, — лагідно всміхається Софія, знімаючи праву рукавичку й акуратно поправляючи круглі окуляри в тонкій оправі. — У Харкові ми самі юстували коліматори для лічильників частинок».",
            "\"Permit one small experimental trial first, Petro,\" Sofiya replies softly, slipping off her right mitten and nudging her thin-rimmed spectacles neatly into alignment. \"At UFTI we aligned our own narrow-beam particle collimators.\""
          )
        },
        {
          protagMood: L("Науковий захват", "Scientific Marvel"),
          text: L(
            "Вона бере легку гвинтівку на диво впевнено, примружує ліве око й на три секунди завмирає — я буквально бачу, як у її ясній голові миттєво складаються оптичний паралакс, зношеність пружини й кутова швидкість рухомої мішені.",
            "Resting her elbow calmly on the scarred plank, she closes one eye and goes still for three seconds—visibly computing optical parallax, weakened spring drop, and the angular velocity of the moving tin conveyor."
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Ідеальний розрахунок", "Pinpoint Precision"), emote: "🎯" } },
          text: L(
            "«Мушка зміщена праворуч приблизно на два міліметри, а пружина просідає на півтора градуса», — ледь чутно шепоче вона собі під ніс і м'яко натискає на спуск.",
            "\"Front post bent roughly two millimeters right, with a one-point-five-degree spring sag,\" she murmurs serenely under her breath—and squeezes the trigger."
          )
        },
        {
          protagMood: L("Німий подив тиру", "Jaw-Dropped Silence"),
          text: L(
            "Дзень! Дзень! Дзень! Дзень! Дзень! — п'ять разів поспіль із метрономічною точністю жерстяні качечки зі смачним металевим брязкотом перекидаються назад, а у спантеличеного чергового буквально відвисає щелепа над недопалком.",
            "*Clang! Clang! Clang! Clang! Clang!*—five consecutive shots drop five tin ducks backward with metronomic precision, leaving the booth attendant gaping open-mouthed as ash tumbles clean off his cigarette."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Урочистий захват", "Deadpan Reverence"),
          text: L(
            "Я зберігаю абсолютно незворушне обличчя київського доцента, повертаючись до ошелешеного наглядача: «Звичайна прикладна оптика харківської школи, товаришу. Будьте ласкаві видати доктору наук призовий паперовий букетик».",
            "Maintaining my finest deadpan Kyiv docent expression, I turn gravely toward the thunderstruck attendant: \"Elementary Kharkiv applied optics, Comrade. Kindly award the Doctor of Sciences her prize crepe-paper rosette.\""
          )
        },
        {
          music: "tender",
          sfx: "heart",
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Дівочий сміх у рукавичку", "Mitten-Hidden Giggle"), emote: "🤭" } },
          text: L(
            "Щойно ми відходимо до візка з газованою водою, вся серйозність Софії миттєво тане: прикривши губи пухнастою в'язаною рукавичкою, вона тихо й заливисто сміється, аж її каштанові кучері вибиваються з-під стрічки!",
            "The instant we step over to the chrome soda cart, Sofiya's scholarly composure dissolves completely: pressing her knitted mitten against her lips, she bursts into breathless, musical giggles until loose chestnut curls dance across her temples!"
          )
        },
        {
          protagMood: L("Рубінові бульбашки", "Ruby Effervescence"),
          text: L(
            "Я купую нам дві гранчасті склянки холодної газировки з подвійним рубіновим вишневим сиропом. Колючі бульбашки лоскочуть ніс, а паперова квітка з тиру червоніє в петлиці її пальта, мов орден за перемогу над похмурими буднями.",
            "I buy us two faceted glasses of sparkling *gazirovka* swirling with double ruby cherry syrup. Effervescent bubbles dance in the sunlight while her prize paper blossom glows triumphantly from her coat lapel."
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Щаслива легкість", "Carefree Radiance"), emote: "🍒" } },
          text: L(
            "«Боже мій, Петре, я не сміялася так безтурботно ще зі студентського ярмарку на Холодній Горі! — сяє вона крізь окуляри, відпиваючи солодкий вишневий ковток. — Виявляється, щастя інколи важить рівно п'ять свинцевих дробинок і склянку сиропу».",
            "\"Heavens, Petro, I have not laughed so shamelessly since student fairground days on Kholodna Hora!\" she beams behind her glasses after a sip of cherry soda. \"Who knew pure joy weighed five lead pellets and a glass of fizz?\""
          )
        }
      ],
      choicePrompt: () => L("ЧЕМПІОНКА ДОМУ КУЛЬТУРИ — Як ви відсвяткуєте снайперський тріумф Софії?", "CHAMPION OF THE TIR — How Do You Toast Sofiya's Marksman Triumph?"),
      choices: () => [
        {
          label: L("🤍 Поправити паперову квітку на її лацкані й зізнатися, що її щасливий сміх дорожчий за всі відкриття світу", "🤍 Pin the paper blossom tenderly to her lapel and tell her that hearing her carefree laugh outshines every discovery"),
          tag: L("Софія +13💗", "Sofiya +13💗"),
          effects: { affection: { sofiya: 13 }, noRivalry: true },
          next: "date_sofiya_shooting_gallery_a"
        },
        {
          label: L("🍒 Підняти келих вишневої газировки за тріумф харківської експериментальної фізики над кривими мушками", "🍒 Raise your ruby cherry gazirovka in solemn salon toast to Kharkiv experimental physics conquering bent sights"),
          tag: L("Софія +10💗 | Гідність +3", "Sofiya +10💗 | Dignity +3"),
          effects: { affection: { sofiya: 10 }, dignity: 3, noRivalry: true },
          next: "date_sofiya_shooting_gallery_b"
        },
        {
          label: L("😒 Посоромити її за те, що вона привертає зайву увагу міської публіки снайперськими фокусами", "😒 Scold her crossly for drawing unwanted public attention with showy marksmanship tricks"),
          tag: L("Софія -10💔 | Образа +1", "Sofiya -10💔 | Resentment +1"),
          effects: { affection: { sofiya: -10 }, resentment: { sofiya: 1 }, noRivalry: true },
          next: "date_sofiya_shooting_gallery_c"
        }
      ]
    },

    date_sofiya_shooting_gallery_a: {
      bg: "shooting_gallery",
      music: "tender",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Ніжне замилування", "Adoring Warmth"),
          text: L(
            "Я дбайливо закріплюю червону паперову троянду в петлиці її коміра, затримуючи пальці біля її теплої щоки. «Ви можете вибити хоч сотню мішеней, Софіє, але найточніше влучання сьогодні — це ваш безтурботний сміх просто мені в серце».",
            "Fastening the crimson crepe rosette securely to her collar, I let my knuckles brush her warm cheek. \"You could topple a hundred tin ducks, Sofiya, yet your truest bullseye today was that carefree laugh straight through my heart.\""
          )
        },
        {
          sfx: "heart",
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Вишневий рум'янець", "Cherry-Blossom Blush"), emote: "💗" } },
          text: L(
            "Щічки Софії миттєво стають одного кольору з вишневим сиропом у наших склянках; вона тулить теплу рукавичку до моєї долоні. «Обережніше з такими компліментами, Петре, бо наступного разу в мене точно затремтить приціл!»",
            "Sofiya's cheeks turn the exact hue of the ruby cherry syrup in our glasses as she presses her mittened fingers warmly into my palm. \"Take care with such compliments, Petro, or next Sunday my aim really shall tremble!\""
          )
        },
        {
          text: L(
            "Цокнувшись гранчастими склянками з шипучою вишнею, ми йдемо сонячною алеєю під руку, і Софія раз у раз щасливо всміхається паперовій квітці на своєму пальті.",
            "Clinking our faceted glasses of sparkling cherry soda together, we stroll arm in arm down the sunny lane while Sofiya smiles down fondly at her paper rosette."
          )
        }
      ],
      next: "week_end_step"
    },

    date_sofiya_shooting_gallery_b: {
      bg: "shooting_gallery",
      music: "comedy",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Урочистий тост", "Mock-Academic Toast"),
          text: L(
            "Піднявши склянку з рубіновою піною на рівень вусів, я проголошую: «Пропоную внести до протоколу Академії наук: поправка Вишневської на півтора градуса офіційно скасовує похибку всіх ярмаркових рушниць Уралу!»",
            "Lifting my fizzing ruby glass level with my handlebar mustache, I proclaim: \"Let the Academy proceedings record that Vyshnevska's One-Point-Five-Degree Correction officially vanquishes every crooked carnival barrel across the Urals!\""
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Іскриста радість", "Sparkling Mirth"), emote: "🍒" } },
          text: L(
            "Софія дзвінко цокається своєю склянкою об мою, сміючись так щиро, що бульбашки сиропу виблискують на сонці. «Лише за умови, що ви виступите моїм співавтором і головним дегустатором вишневого сифону, Петре!»",
            "Sofiya clinks her glass merrily against mine, eyes dancing behind bright spectacles. \"Accepted only if you sign as co-author and Chief Inspector of Double-Syrup Cherry Soda, Petro!\""
          )
        },
        {
          text: L(
            "Допивши солодку шипучу воду до останньої краплі, ми повертаємося з парку в такому легкому, весняному настрої, ніби нам знову по двадцять років.",
            "Draining our sparkling cherry sodas to the last sweet drop, we walk homeward in spirits as light and buoyant as twenty-year-old university students."
          )
        }
      ],
      next: "week_end_step"
    },

    date_sofiya_shooting_gallery_c: {
      bg: "shooting_gallery",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Дратівливий осуд", "Fussy Disapproval"),
          text: L(
            "Я насуплено озираюся на чергу біля тиру: «Софіє, навіщо було влаштовувати таку демонстрацію влучності на очах у пів міста? Вченому із закритого об'єкта краще взагалі не привертати уваги».",
            "Frowning back toward the small crowd gathered by the booth, I mutter: \"Sofiya, was it really prudent to stage such a marksmanship spectacle before half the town? Special-facility scientists ought to remain inconspicuous.\""
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Згасла радість", "Dimmed Joy"), emote: "🥀" } },
          text: L(
            "Сміх миттєво сходить з її обличчя; вона тихо ставить недопиту склянку вишневої води на прилавок сатуратора. «Пробачте, Петре... Я просто на п'ять хвилин відчула себе живою людиною, а не інвентарним номером».",
            "Laughter dies instantly upon her lips; she sets her half-finished glass of cherry soda quietly back onto the chrome counter. \"Forgive me, Petro... For five minutes I forgot to behave like an inventory number instead of a living woman.\""
          )
        },
        {
          text: L(
            "Зім'ята паперова квітка залишається лежати в її кишені, а зворотна дорога минає у важкому, ніяковому мовчанні.",
            "Slipping the crumpled paper blossom out of sight into her pocket, she walks back toward the gates beside me in bruised silence."
          )
        }
      ],
      next: "week_end_step"
    },

    // =========================================================================
    // 5. KALYNA LAKE SUNSET: WHITE BLOSSOMS, RUSHNYK TEA & MOTHER'S LULLABY
    // =========================================================================
    date_sofiya_kalyna_sunset: {
      chapter: () => L("НЕДІЛЬНЕ ПОБАЧЕННЯ • КАЛИНА НАД ОЗЕРОМ: БІЛИЙ ЦВІТ І МАМИНА КОЛИСКОВА", "SUNDAY DATE • KALYNA BY THE LAKE: SNOWY BLOSSOMS & A POLTAVA LULLABY"),
      bg: "kalyna_lake_sunset",
      music: "vyshnevyi_sad",
      note: "ukrainian_kalyna",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Золота тиша весни", "Golden Vernal Hush"),
          text: L(
            "Весняне сонце поволі хилиться до далеких соснових пагорбів, розливаючи рідке червоне золото по дзеркальному плесу тихого озера. Над самою водою схилився розлогий кущ калини, рясно вкритий суцвіттями сніжно-білого мереживного цвіту.",
            "The late-spring sun sinks toward distant pine ridges, pouring molten amber across the mirror-calm lake. Leaning low over the water arcs a broad *kalyna* bush crowned in lacy, snow-white blossom clusters."
          )
        },
        {
          stage: { center: { char: "sofiya", mood: L("Благословенний спокій", "Hallowed Peace"), emote: "🌸" } },
          text: L(
            "На сухому трав'яному схилі під калиною Софія дбайливо розстелила вузький вишитий полтавський рушник із червоно-чорним рослинним орнаментом. Посередині стоїть її термос із липовим чаєм і два маленькі глиняні горнятка.",
            "Across the dry grassy bank beneath the *kalyna* boughs, Sofiya spreads an heirloom embroidered Poltava *rushnyk* patterned in crimson and black botanical stitchwork, setting out linden-blossom tea in two small earthen cups."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "«Цей кущ торік показав мені старий лісник-переселенець із-під Миргорода, — тихо каже Софія, подаючи мені запашне горнятко. — Він привіз пагінець у мокрій мішковині ще тридцятого року, і дивіться, Петре — калина прийнялася навіть на уральському камені».",
            "\"An old displaced forester from near Myrhorod showed me this bush last year,\" Sofiya murmurs, placing a fragrant cup into my hands. \"He carried the sapling here wrapped in damp burlap in nineteen-thirty—and look, Petro, it rooted even in Ural stone.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Світле зворушення", "Reverent Tenderness"),
          text: L(
            "Я сідаю поруч із нею біля краю вишитого полотна, вдихаючи медово-гіркуватий дух вечірнього цвіту й теплої води: «Справжнє коріння сильніше за географію вигнання, Софіє. Тут дихається так, наче за поворотом берега зараз відкриється тихий Псел або Ворскла».",
            "Sitting beside her at the edge of the woven linen, I breathe the honey-sweet tang of evening blossoms and lake water: \"True roots outlast every geography of exile, Sofiya. One half-expects the quiet Vorskla or Psel to bend around yonder reeds.\""
          )
        },
        {
          cg: "cg_kalyna_sunset_date",
          stage: { center: { char: "sofiya", mood: L("Калиновий вінець", "Kalyna Blossom Glow"), emote: "✨" } },
          text: L(
            "Косий золотий промінь заходу пронизує білу корону куща, запалюючи кожну пелюстку рожевим перламутром. Софія обережно зриває одне дрібне біле суцвіття, що вже торкалося трави, і легким дівочим рухом закладає його за вухо біля оксамитової стрічки.",
            "A slanting ray of sunset pierces the snowy canopy overhead, kindling every petal into rose-tinted mother-of-pearl. Plucking one low white blossom cluster brushing the grass, Sofiya tucks it gracefully behind her ear beside her velvet ribbon."
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Затамований подих", "Breathless Admiration"),
          text: L(
            "У цьому м'якому вечірньому золоті — з білим цвітом у темних каштанових хвилях і теплим полиском на круглих окулярах — вона здається мені втіленням тієї вічної України, яку не здатна здолати жодна імперська зима.",
            "Framed in liquid sunset gold—with snowy *kalyna* against dark chestnut waves and warm amber glinting across her round spectacles—she looks like the living soul of an unvanquished homeland no winter empire could extinguish."
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Мамина колискова", "Mother's Dusk Lullaby"), emote: "🎶" } },
          text: L(
            "Дивлячись на тихі кола на воді, Софія починає півголосом мугикати давню, протяжну мелодію — ту саму лагідну полтавсько-харківську колискову, яку співають над вечірніми садками, коли перша зоря сходить над вишнями.",
            "Gazing across ripples of burnished water, Sofiya begins softly humming an ancient, unhurried cadence—a gentle Poltava-Kharkiv folk lullaby sung across orchard fences when the first evening star rises above cherry trees."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "«Мама завжди співала її в сутінках на веранді, коли сушила м'яту й чебрець... — шепоче вона, обіймаючи коліна руками. — Кілька років у таборі я боялася навіть згадати цей мотив уголос, щоб серце не розірвалося від туги за домом».",
            "\"My mother hummed that air at dusk on our veranda while bundling mint and wild thyme...\" she whispers, resting her chin lightly toward her knees. \"For years behind wire I dared not breathe one note aloud, lest homesickness break my heart in two.\""
          )
        },
        {
          music: "tender",
          speaker: "bolbochan",
          protagMood: L("Бережні обійми", "Sheltering Embrace"),
          text: L(
            "Я знімаю своє тепле пальто, лагідно накидаю його на її тендітні плечі й притягую її ближче до себе під білим шатром калини: «Співайте тепер без страху, моя рідна. Ваша пісня більше ніколи не звучатиме в самотності».",
            "Slipping off my warm wool coat, I drape it gently around her shoulders and draw her close against my side beneath the snowy canopy: \"Sing without fear now, my dearest. Never again shall that lullaby echo into loneliness.\""
          )
        },
        {
          sfx: "heart",
          stage: { center: { char: "sofiya", mood: L("Сльози тихого щастя", "Tears of Quiet Homecoming"), emote: "💗" } },
          text: L(
            "Софія повертається до мене, кладе теплу долоню мені на груди й дивиться просто в очі з такою чистою, беззастережною любов'ю, що вечірнє озеро навколо немов завмирає.",
            "Turning within the shelter of my coat, Sofiya rests her warm palm over my chest and looks up into my eyes with such limpid, unguarded devotion that dusk itself seems to hold its breath."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "«Я так довго думала, що дім залишився за тисячі верст на захід, за колючими парканами й спаленими станціями... — ледь чутно шепоче вона. — А сьогодні раптом зрозуміла, Петре: ви перетворили моє вигнання на рідний дім».",
            "\"For so long I believed home lay lost a thousand miles west behind burned stations and barbed fences...\" she whispers tenderly. \"Yet tonight beside this water I understand, Petro: you have turned my exile into home.\""
          )
        },
        {
          protagMood: L("Серце до серця", "Two Hearts at Dusk"),
          text: L(
            "Біла пелюстка калини тихо зривається з гілки й опускається просто на наші сплетені руки над вишитим рушником, поки останній промінь сонця гасне в золотій гладі озера.",
            "A single white *kalyna* petal drifts down from the overhanging bough to settle upon our intertwined fingers above the embroidered *rushnyk* as the final ember of sunset melts across the lake."
          )
        }
      ],
      choicePrompt: () => L("ПІД БІЛИМ ЦВІТОМ КАЛИНИ — Як ви відповісте на сповідь Софії на заході сонця?", "BENEATH SNOWY KALYNA BLOSSOMS — How Do You Answer Sofiya's Whispered Confession?"),
      choices: () => [
        {
          label: L("🤍 Поцілувати її скроню біля білого цвіту калини й пообіцяти разом повернутися до квітучих садів України", "🤍 Kiss her temple beside the white kalyna blossom and vow that your home together will bloom again beneath Ukrainian skies"),
          tag: L("Софія +13💗", "Sofiya +13💗"),
          effects: { affection: { sofiya: 13 }, noRivalry: true },
          next: "date_sofiya_kalyna_sunset_a"
        },
        {
          label: L("🌿 Тихо підхопити другу строфу стародавньої пісні баритоном, поєднавши Київ і Харків у спільному співі над водою", "🌿 Join her lullaby in a soft Kyiv baritone, weaving Kyiv and Kharkiv together across the twilight water"),
          tag: L("Софія +10💗 | Гідність +3", "Sofiya +10💗 | Dignity +3"),
          effects: { affection: { sofiya: 10 }, dignity: 3, noRivalry: true },
          next: "date_sofiya_kalyna_sunset_b"
        },
        {
          label: L("😒 Сухо застерегти її, що вишитий рушник і українські пісні біля озера можуть закінчитися доносом за націоналізм", "😒 Warn her coldly that spreading embroidered rushnyky and humming Ukrainian songs invites an Article 58 denunciation"),
          tag: L("Софія -10💔 | Образа +1", "Sofiya -10💔 | Resentment +1"),
          effects: { affection: { sofiya: -10 }, resentment: { sofiya: 1 }, noRivalry: true },
          next: "date_sofiya_kalyna_sunset_c"
        }
      ]
    },

    date_sofiya_kalyna_sunset_a: {
      bg: "kalyna_lake_sunset",
      music: "tender",
      lines: () => [
        {
          protagMood: L("Священна обітниця", "Sacred Vow"),
          text: L(
            "Обережно притримуючи її підборіддя кінчиками пальців, я торкаюся губами її теплої скроні просто біля білого суцвіття калини. «Мій дім теж віднині там, де б'ється ваше серце, Софіє — сьогодні над цим озером, а завтра під вільним небом між Києвом і Харковом».",
            "Cradling her chin gently on my fingertips, I press a lingering kiss to her warm temple beside the snowy blossom cluster. \"My home lives wherever your heart beats, Sofiya—tonight beside this quiet lake, and tomorrow beneath free skies from Kyiv to Kharkiv.\""
          )
        },
        {
          sfx: "heart",
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Тихе блаженство", "Luminous Bliss"), emote: "💗" } },
          text: L(
            "Софія заплющує очі за окулярами, і щаслива сльоза котиться її щокою, ловлячи останній рожевий відблиск неба. «Збережімо цю пелюстку між сторінками мого зошита, Петре — як печатку нашої весни».",
            "Sofiya closes her eyes behind her spectacles as one bright tear of pure happiness catches the rose twilight along her cheek. \"Let us press this white petal inside my poetry notebook, Petro—as the seal upon our spring.\""
          )
        },
        {
          speaker: "bolbochan",
          protagMood: L("Ніжна вірність", "Quiet Devotion"),
          text: L(
            "«І жодна буря більше не зірве цієї печатки», — шепочу я, загортаючи нас обох у краї пальта, поки перша вечірня зоря сходить над водою.",
            "\"A seal no storm on earth shall ever break,\" I murmur, folding my coat around us both as the first silver star kindles above the water."
          )
        },
        {
          text: L(
            "Коли ми повільно повертаємося береговою стежкою, вишитий полтавський рушник лежить у її кошику поруч із нашою спільною білою квіткою, а її долоня не розлучається з моєю.",
            "Walking slowly back along the darkening shore path with the folded *rushnyk* and pressed blossom tucked safe in her basket, her hand never once parts from mine."
          )
        }
      ],
      next: "week_end_step"
    },

    date_sofiya_kalyna_sunset_b: {
      bg: "kalyna_lake_sunset",
      music: "nich_misiachna",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Оксамитовий дует", "Low Baritone Harmony"),
          text: L(
            "Не порушуючи вечірньої тиші розмовами, я тихо підхоплюю її мамину мелодію м'яким баритоном на терцію нижче — так, як колись співали студенти на схилах Дніпра над Подолом.",
            "Rather than break the twilight hush with prose, I join her mother's melody in a soft Kyiv baritone a third below hers, just as university students once harmonized high above the Dnipro slopes."
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Диво співзвуччя", "Shared Harmony"), emote: "✨" } },
          text: L(
            "Її голос спершу здригається від радісного подиву, а потім набирає дивовижної сили й чистоти, сплітаючись із моїм над дзеркальною водою. «Боже, як гарно звучать разом Київ і Полтава, Петре...»",
            "Her melodic voice catches first in delighted wonder, then swells clear and pure as our two harmonies twine out over the darkling lake. \"Heavens, how beautifully Kyiv and Poltava answer one another, Petro...\""
          )
        },
        {
          text: L(
            "Доки сутінки вкривають калиновий кущ синім серпанком, ми допиваємо липовий чай у благословенній злагоді двох душ, які нарешті знайшли спільний берег.",
            "Until indigo dusk wraps the white *kalyna* boughs in velvet shadow, we finish our linden tea in the serene kinship of two exiles who have found one shore."
          )
        }
      ],
      next: "week_end_step"
    },

    date_sofiya_kalyna_sunset_c: {
      bg: "kalyna_lake_sunset",
      music: "noir",
      lines: () => [
        {
          speaker: "bolbochan",
          protagMood: L("Тривожна сухість", "Cold Apprehension"),
          text: L(
            "Я неспокійно оглядаю берегову стежку: «Софіє, сховайте краще полтавський рушник і не співайте українських пісень біля води. Один випадковий патруль — і нам припишуть статтю за буржуазний націоналізм».",
            "Glancing uneasily up the shoreline path, I clear my throat: \"Sofiya, best fold away that Poltava rushnyk and stop humming Ukrainian folk airs outdoors. One passing patrol could write both of us up for bourgeois nationalism.\""
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", mood: L("Крижана самотність", "Shattered Sanctuary"), emote: "🥀" } },
          text: L(
            "Софія повільно виймає біле суцвіття калини з-за вуха й опускає його в темну воду біля берега. «Навіть тут, де немає жодної душі, ви боїтеся моєї маминої колискової, Петре... Я помилилася — вигнання нікуди не поділося».",
            "Slowly Sofiya slips the white *kalyna* cluster from behind her ear and lets it fall onto the dark water. \"Even out here with not a soul in sight, my mother's lullaby frightens you, Petro... I was mistaken—exile never ended at all.\""
          )
        },
        {
          text: L(
            "Вона мовчки згортає рушник тремтячими руками, повертає мені моє пальто й іде вперед вузькою стежкою сама, не обертаючись на золотий захід.",
            "Folding the embroidered linen quickly with trembling hands, she hands back my coat and walks ahead up the narrow trail alone without looking back at the lake."
          )
        }
      ],
      next: "week_end_step"
    }
  });
})();
