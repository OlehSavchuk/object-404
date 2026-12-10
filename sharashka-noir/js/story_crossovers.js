// COZY CROSS-OVER HANGOUTS, VISIBLE CHARACTER GROWTH & CHOICE CALLBACKS (BILINGUAL UK / EN)

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  window.COZY_HANGOUT_CATALOG = [
    {
      id: "cozy_raj_darya_chai",
      minWeek: 2,
      titleUk: "☀️ Вечірній самовар: Д-р Раджеш вчить Дар'ю варити масала-чай",
      titleEn: "☀️ Evening Samovar: Dr. Rajesh Teaches Sgt. Darya to Brew Masala Chai",
      tagUk: "+Дар'я 💗 | +Честь | Без ревнощів",
      tagEn: "+Darya 💗 | +Dignity | Cozy Hangout"
    },
    {
      id: "cozy_lev_valeria_chess",
      minWeek: 4,
      titleUk: "♟️ Вечірній самовар: Проф. Бергер грає в шахи з Валерією (Спогад про дебати)",
      titleEn: "♟️ Evening Samovar: Prof. Berger & Valeria Over Chess (Debate Callback)",
      tagUk: "+Валерія 💗 | -6% Підозра",
      tagEn: "+Valeria 💗 | -6% NKVD"
    },
    {
      id: "cozy_nino_sofiya_kitchen",
      minWeek: 5,
      titleUk: "🥟 Вечірній самовар: Хачапурі Ніно та вишневі вареники Софії",
      titleEn: "🥟 Evening Samovar: Nino's Khachapuri Meets Sofiya's Cherry Varenyky",
      tagUk: "+Софія & Ніно 💗 | Без ревнощів!",
      tagEn: "+Sofiya & Nino 💗 | Zero Rivalry!"
    },
    {
      id: "cozy_gena_marta_roast",
      minWeek: 6,
      titleUk: "⚡ Вечірній самовар: Гена намагається вразити Марту «своїм» циклотроном",
      titleEn: "⚡ Evening Samovar: Aspirant Gena Tries to Impress Marta at the Board",
      tagUk: "+Марта 💗 | +7% Бімба",
      tagEn: "+Marta 💗 | +7% Bimba"
    },
    {
      id: "cozy_rivals_truce",
      minWeek: 12,
      titleUk: "🕯️ Перемир'я посеред зими: Як суперниці та Бубнов рятують одне одного",
      titleEn: "🕯️ Midwinter Truce: Rivals Helping Each Other & Bubnov's Brave Bluff",
      tagUk: "Усі героїні +5💗 | +Військо",
      tagEn: "All Heroines +5💗 | +Battalion"
    },
    {
      id: "cozy_gena_growth_arc",
      minWeek: 15,
      titleUk: "📐 Змужніння Гени: «Я не знав, чого не знав» — справжній прорив!",
      titleEn: "📐 Gena's Growth Arc: 'I Didn't Know What I Didn't Know' — True Breakthrough!",
      tagUk: "+10% Бімба | +12 Честь | Проф. Бергер",
      tagEn: "+10% Bimba | +12 Dignity | Prof. Berger"
    }
  ];

  Object.assign(window.STORY_SCENES, {
    cozy_raj_darya_chai: {
      bg: "kitchen",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "rajesh", mood: L("Сонячний учитель чаю", "Beaming Chai Teacher"), emote: "☀️" },
            right: { char: "darya", mood: L("Розтерла ступку на порох!", "Accidentally Crushed Mortar!"), emote: "😳" }
          },
          speaker: "darya",
          text: L(
            "«Ой... товаришу докторе Раджешу, я клянуся, я лише злегка натиснула на кардамон! Хто ж знав, що ця чавунна ступка така крихка?!»",
            "\"Whoa... Dr. Rajesh, I swear I only pressed the cardamom lightly! Who knew a cast-iron mortar could crack like a walnut?!\""
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Високий Раджеш дзвінко регоче — наче теплий липневий грім посеред нашої засніженої кухні — і дбайливо пересипає запашний імбир у каструльку з молоком: «Нічого страшного, сержантко Дашо! Ти маєш силу захищати весь монастир, а тепер ми навчимо ці руки ще й найніжнішому чаю Калькутти!»",
            "Six-foot-three Raj laughs like warm July thunder inside our snowy kitchen, sweeping the fragrant crushed pods into simmering milk: \"No harm at all, Sergeant Dasha! Those hands can guard our whole monastery—and tonight they learn the gentlest cardamom chai of Calcutta!\""
          )
        }
      ],
      effects: { affection: { darya: 7 }, noRivalry: true, dignity: 8, rubles: 6 },
      next: "week_after_weekday"
    },

    cozy_lev_valeria_chess: {
      bg: "office",
      music: "tender",
      clearStage: true,
      lines: (st) => {
        const lean = (st.moral || 0) >= 15
          ? L("Петро частіше схиляється до вільної імпровізації", "Petro often leans toward bold freedom")
          : (st.moral || 0) <= -15
            ? L("Петро цінує обережний порядок не менше за вас", "Petro values careful protective order just as you do")
            : L("Петро дивовижно шукає рівновагу між свободою і турботою", "Petro walks a rare balance between freedom and protective care");
        return [
          {
            stage: {
              left: { char: "lev", mood: L("Мудрий хід конем", "Gentle Knight Move"), emote: "♟️" },
              right: { char: "valeria", mood: L("Тиха задума", "Quiet Reflection"), emote: "☕" }
            },
            speaker: "lev",
            text: L(
              `За тихою шахівницею біля самовара професор Бергер лагідно дивиться на Валерію: «Бачите, Валеріє, ${lean}. Порядок без доброти перетворюється на страх, але порядок, народжений із турботи про своїх людей — це теплий дах над головою взимку».`,
              `Over a quiet chessboard beside the samovar, Prof. Berger smiles gently at Valeria: "You see, Valeria, ${lean}. Control without kindness breeds fear—yet order born from wanting to keep one's friends warm through winter is a shelter."`
            )
          },
          {
            speaker: "valeria",
            text: L(
              "Валерія тихо рум'яніє, переставляючи білого слона, і крадькома поглядає на мене: «...Хм. Професоре Бергере, якщо цей упертий киянин принесе мені ще гарячого чаю, я навіть дозволю Клаві сьогодні не гасити патефон до півночі».",
              "Valeria blushes softly as she slides her white bishop, glancing sideways at me: \"...Hmph. Prof. Berger, if that stubborn Kyiv physicist pours me another hot tea, I might even forget to notice Klava's gramophone playing until midnight.\""
            )
          }
        ];
      },
      effects: { affection: { valeria: 7 }, noRivalry: true, suspicion: -6 },
      next: "week_after_weekday"
    },
    cozy_nino_sofiya_kitchen: {
      bg: "kitchen",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          item: "dishes",
          stage: {
            left: { char: "sofiya", mood: L("Вишневі вареники", "Cherry Varenyky"), emote: "🌸" },
            right: { char: "nino", mood: L("Гаряче хачапурі!", "Molten Khachapuri!"), emote: "🍷" }
          },
          speaker: "nino",
          text: L(
            "«Софійко, люба, поглянь на цей шедевр дипломатії! Зліва — твої харківські вареники з вишнями у маслі, справа — моє кахетинське хачапурі з сиром! Якщо Україна і Грузія об'єдналися біля однієї печі — уральська зима офіційно програла!»",
            "\"Sofiya dear, behold a masterpiece of diplomacy! On the left—your Kharkiv buttered cherry varenyky; on the right—my Kakhetian cheese khachapuri! Once Ukraine and Georgia unite beside one warm oven, Ural winter has officially lost!\""
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія дзвінко сміється, припорошена борошном, і подає мені теплу тарілку: «Сідай швидше, Петрику! Поки ми ділимося стравами наших матерів і бабусь, жодна буря за стінами не забере нашого дому».",
            "Sofiya laughs softly with flour on her sleeve, sliding a steaming plate toward me: \"Sit down quickly, Petro! As long as we share the dishes our mothers and grandmothers taught us, no storm outside can take home away from us.\""
          )
        }
      ],
      effects: { affection: { sofiya: 6, nino: 6 }, noRivalry: true, rubles: 8 },
      next: "week_after_weekday"
    },

    cozy_gena_marta_roast: {
      bg: "lab",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "gena", mood: L("Смілива лекція!", "Bold Lecture!"), emote: "✏️" },
            right: { char: "marta", mood: L("Празький сарказм!", "Prague Sarcasm!"), emote: "⚡" }
          },
          speaker: "gena",
          text: L(
            "«Фройляйн Марто! Я переписав ваш високовольтний контур — прибрав усі ці зайві комплексні числа, бо справжня фізика має бути прямолінійною!»",
            "\"Fraulein Marta! I simplified your high-voltage circuit—I crossed out all those unnecessary imaginary numbers because real physics should be straightforward!\""
          )
        },
        {
          speaker: "marta",
          text: L(
            "«МАЙН ГОТТ, ГЕРР САМОВПЕВНЕНІСТЬ! Ти щойно прибрав фазовий зсув змінного струму — твій контур закипить швидше за мій кавник! Але... сідай поруч, упертий Геннадію, я покажу тобі на годинникових шестернях, як крутиться фаза, щоб ти більше не спалив наші запобіжники!»",
            "\"MEIN GOTT, HERR OVERCONFIDENCE! You just deleted AC phase shift—your circuit would melt faster than my espresso pot! Still... pull up a stool, stubborn Gennady, and I'll show you with Prague clockwork gears how phase rotation actually works!\""
          )
        }
      ],
      effects: { affection: { marta: 7 }, noRivalry: true, bimba: 7 },
      next: "week_after_weekday"
    },

    cozy_rivals_truce: {
      bg: "boiler",
      music: "cossack",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "valeria", mood: L("Тихо дивиться вбік", "Quietly Looking Away"), emote: "🕯️" },
            center: { char: "bubnov", mood: L("Героїчний блеф!", "Heroic Clerk Bluff!"), emote: "🥒" },
            right: { char: "klava", mood: L("Вдячна посмішка", "Grateful Smile"), emote: "✨" }
          },
          text: L(
            "У найлютіший мороз стається маленьке диво солідарності: коли міська управа хоче скоротити нам дрова, зазвичай боязкий **Семен Бубнов** раптом б'є рахівницею по столу й таким суворим голосом цитує вигадану «Постанову №404-Б про критичну температуру огірків і турбін», що постачальник миттю виписує **подвійний** віз березових полін!",
            "During the deepest frost, a quiet miracle of solidarity unfolds: when town supply clerks threaten to cut our firewood ration, normally shy **Semyon Bubnov** suddenly thumps his abacus on the desk and quotes an improvised 'Decree 404-B on Thermal Stability of Turbines and Pickles' with such solemn authority that the quartermaster signs over a **double** wagon of dry birch logs!"
          )
        },
        {
          speaker: "klava",
          text: L(
            "А ввечері Дар'я мовчки ставить мішок борошна біля печі Ніно, а Валерія, зустрівши Клаву з пакунком ліків у коридорі, лише тепло кутає плечі й каже: «Іди швидше, Зайцева, поки сніг свіжий. Я нічого не бачила».",
            "That same evening, Darya quietly sets an extra sack of flour beside Nino's oven—and Valeria, passing Klava carrying smuggled cough syrup in the corridor, simply adjusts her shawl and murmurs: \"Hurry along, Zaitseva, before the snow stops falling. I saw nothing.\""
          )
        }
      ],
      effects: {
        affection: { valeria: 5, sofiya: 5, darya: 5, marta: 5, klava: 5, nino: 5 },
        noRivalry: true,
        battalion: 10,
        dignity: 10
      },
      next: "week_after_weekday"
    },

    cozy_gena_growth_arc: {
      bg: "lab",
      music: "hymn",
      clearStage: true,
      lines: () => [
        {
          stage: {
            left: { char: "gena", mood: L("Щира скромність і прорив", "Genuine Humility & Breakthrough"), emote: "✨" },
            center: { char: "lev", mood: L("Горда батьківська усмішка", "Proud Mentor's Smile"), emote: "📐" },
            right: { char: "rajesh", mood: L("Сяючий захват!", "Beaming Pride!"), emote: "☀️" }
          },
          speaker: "gena",
          text: L(
            "Гена заходить до зали без звичної пихи, обережно кладе на стіл чисто списаний зошит і тихо каже: «Петре Миколайовичу... професоре Бергере... я всю осінь гнівався, бо не розумів, скільки всього я не знаю. А вчора я тричі перевірив московське креслення кожуха за вашим методом — і знайшов реальну тріщину у розрахунку тиску, яка зірвала б клапан у березні!»",
            "Gena walks in without his usual swagger, sets a neatly verified notebook on the bench, and speaks softly: \"Petro... Prof. Berger... I spent all autumn getting angry because I didn't realize how much I didn't know. Last night I checked Moscow's casing blueprint three times using your method—and found a real thermal stress flaw that would have cracked the valve in March!\""
          )
        },
        {
          speaker: "lev",
          text: L(
            "Професор Бергер пробігає очима три сторінки бездоганних рівнянь і міцно тисне руку юнакові: «Ось тепер, Геннадію, ви — справжній фізик. Раджешу, наливай найкращого масала-чаю — сьогодні ми святкуємо народження вченого!»",
            "Prof. Berger scans three pages of flawless tensor math and clasps the young man's hand warmly: \"Now, Gennady, you are a true physicist. Raj, pour your finest masala chai—tonight we celebrate the making of a real scholar!\""
          )
        }
      ],
      effects: { bimba: 10, dignity: 12, moral: 10, suspicion: -6 },
      next: "week_after_weekday"
    }
  });
})();
