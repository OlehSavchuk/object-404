// BILINGUAL (EN / UK) 28-WEEK FOUR-SEASON HUB, QUEST BOARD & DATE ENGINE

(function () {
  const isUk = () => window.LANG === "uk";

  function weekLabel(week) {
    const monthsEn = [
      "OCTOBER 1943",
      "NOVEMBER 1943",
      "DECEMBER 1943",
      "JANUARY 1944",
      "FEBRUARY 1944",
      "SPRING • MAY 1944",
      "SUMMER • JUNE–JULY 1944"
    ];
    const monthsUk = [
      "ЖОВТЕНЬ 1943",
      "ЛИСТОПАД 1943",
      "ГРУДЕНЬ 1943",
      "СІЧЕНЬ 1944",
      "ЛЮТИЙ 1944",
      "ВЕСНА • ТРАВЕНЬ 1944",
      "ЛІТО • ЧЕРВЕНЬ–ЛИПЕНЬ 1944"
    ];
    const mIdx = Math.min(6, Math.floor((week - 1) / 4));
    const wInMonth = ((week - 1) % 4) + 1;
    return isUk()
      ? `${monthsUk[mIdx]} • ТИЖДЕНЬ ${wInMonth}/4 (ТИЖ. ${week}/28)`
      : `${monthsEn[mIdx]} • WEEK ${wInMonth}/4 (WK ${week}/28)`;
  }

  function seasonalMonasteryBg(week) {
    if (week <= 8) return "monastery_autumn";
    if (week <= 18) return "monastery_winter";
    if (week <= 22) return "monastery_spring";
    return "monastery_summer";
  }

  Object.assign(window.STORY_SCENES, {
    week_weekday_hub: {
      bg: "monastery_autumn",
      music: "lab",
      clearStage: true,
      onEnter: (st) => {
        st.chapter = weekLabel(st.week);
      },
      lines: (st) => {
        const out = [];
        const disp = window.FRONTLINE_DISPATCHES && window.FRONTLINE_DISPATCHES[st.week];
        if (disp) {
          out.push({
            bg: "barracks",
            music: "noir",
            item: "frontline_radio",
            note: disp.note,
            protagMood: isUk() ? "Зведення з фронту" : "Frontline Radio Bulletin",
            text: isUk() ? disp.uk : disp.en
          });
        }
        out.push({
          item: null,
          bg: seasonalMonasteryBg(st.week),
          music: st.week >= 21 ? "summer" : "lab",
          protagMood: isUk()
            ? st.week >= 23 ? "Літнє сонце і вуса" : st.week >= 19 ? "Весняний цвіт" : "Ранковий чай і вуса"
            : st.week >= 23 ? "Summer Sun & Mustache" : st.week >= 19 ? "Spring Blossoms" : "Morning Mustache & Tea",
          text: isUk()
            ? st.week >= 23
              ? `${weekLabel(st.week)}. Літнє сонце золотить куполи Свято-Миколаївського монастиря й березовий гай, а «Бімба-1» гуде на ${st.bimba}%. До кого завітати на буденні зміни й вечірні розмови цього тижня?`
              : st.week >= 19
                ? `${weekLabel(st.week)}. Навколо кам'яних стін монастиря зацвіли білі яблуні й черемха, а «Бімба-1» гуде на ${st.bimba}%. Із ким провести весняні зміни та вечірні розмови?`
                : st.week >= 9
                  ? `${weekLabel(st.week)}. Глибокий зимовий сніг укрив бані монастиря, теплі вогники світяться у вікнах, а «Бімба-1» гуде на ${st.bimba}%. Із ким провести буденні зміни та вечірні розмови?`
                  : `${weekLabel(st.week)}. Золотий осінній листопад кружляє над подвір'ям монастиря, а під склепінням «Бімба-1» гуде на ${st.bimba}% готовності. Із ким провести буденні зміни та вечірні розмови?`
            : st.week >= 23
              ? `${weekLabel(st.week)}. Golden June sunshine warms St. Nicholas Monastery's birch groves and meadow wildflowers while Bimba-1 hums at ${st.bimba}%. Who should I spend my weekday shifts and summer evenings talking to?`
              : st.week >= 19
                ? `${weekLabel(st.week)}. Snow has melted into bright puddles and white apple blossoms frame the monastery arches while Bimba-1 hums at ${st.bimba}%. Who should I spend my spring shifts talking to?`
                : st.week >= 9
                  ? `${weekLabel(st.week)}. Deep winter snow blankets the monastery domes as warm lantern light spills onto the courtyard and Bimba-1 hums at ${st.bimba}%. Who should I spend my weekday hours with?`
                  : `${weekLabel(st.week)}. Golden autumn birch leaves whirl across St. Nicholas Monastery courtyard while Bimba-1 hums at ${st.bimba}% readiness. Who should I spend my weekday shifts talking to?`
        });
        return out;
      },
      choicePrompt: () =>
        isUk()
          ? "БУДНІ У ШАРАШЦІ — Оберіть, до кого завітати на розмову!"
          : "WEEKDAY SHARASHKA SHIFT — Choose Who to Visit & Talk To!",
      choices: (st) => {
        const ch = st.charChapter;
        const uk = isUk();
        const items = [
          { id: "valeria", maxCh: 6, labelEn: "Major Valeria", labelUk: "Майор Валерія", subEn: "Security Office", subUk: "Кабінет кураторки", prefix: "valeria_ch_" },
          { id: "sofiya", maxCh: 6, labelEn: "Dr. Sofiya", labelUk: "Д-р Софія", subEn: "Isotope Lab & Greenhouse", subUk: "Лабораторія й оранжерея", prefix: "sofiya_ch_" },
          { id: "darya", maxCh: 6, labelEn: "Sgt. Darya", labelUk: "Сержант Дар'я", subEn: "Courtyard & Guard Gym", subUk: "Подвір'я та спортзал", prefix: "darya_ch_" },
          { id: "marta", maxCh: 6, labelEn: "Marta 'Frau Blitz'", labelUk: "Марта «Фрау Бліц»", subEn: "High-Voltage Choir Loft", subUk: "Високовольтні хори", prefix: "marta_ch_" },
          { id: "klava", maxCh: 6, labelEn: "Klava Zaitseva", labelUk: "Клава Зайцева", subEn: "Boiler Speakeasy", subUk: "Підпільна котельня", prefix: "klava_ch_" },
          { id: "nino", maxCh: 6, labelEn: "Nino Kipiani", labelUk: "Ніно Кіпіані", subEn: "Khachapuri Ovens & Cellar", subUk: "Хачапурі й винний льох", prefix: "nino_ch_" },
          { id: "gena", maxCh: 6, labelEn: "Aspirant Gena", labelUk: "Аспірант Гена", subEn: "Blackboard & Attic Study", subUk: "Дошка та мансарда", prefix: "gena_ch_" },
          { id: "rajesh", maxCh: 6, labelEn: "Dr. Rajesh 'Raj'", labelUk: "Д-р Раджеш «Радж»", subEn: "Calcutta Masala Chai & Stars", subUk: "Масала-чай і поезія", prefix: "rajesh_ch_" },
          { id: "bubnov", maxCh: 4, labelEn: "Semyon 'Balaganov'", labelUk: "Семен «Балаганов»", subEn: "Pickles & 'Sova' Clues", subUk: "Огірки й докази «Сови»", prefix: "bubnov_ch_" },
          { id: "lev", maxCh: 6, labelEn: "Prof. Lev Berger", labelUk: "Проф. Лев Бергер", subEn: "Theoretical Seminar", subUk: "Теоретичний семінар", prefix: "lev_seminar_" },
          { id: "ostap", maxCh: 6, labelEn: "Prof. Ostap & Chumak", labelUk: "Проф. Остап і Чумак", subEn: "Barracks Stove & 312th", subUk: "Барак і 312-й батальйон", prefix: "ostap_ch_" },
          { id: "cat", maxCh: 3, labelEn: "Comrade Schrödinger", labelUk: "Кіт Шредінгер", subEn: "Warm Vacuum Tubes", subUk: "Теплі лампи в залі", prefix: "cat_shift_" }
        ];

        const list = items.map((item) => {
          const maxC = item.maxCh || 6;
          const cur = ch[item.id] || 1;
          const hasStory = cur <= maxC;
          const res = (st.resentment && st.resentment[item.id]) || 0;
          const estranged = window.CHARACTERS[item.id] && window.CHARACTERS[item.id].romanceable && (res >= 3 || (st.affection[item.id] || 0) <= 10);
          const cObj = window.CHARACTERS[item.id];
          return {
            cardImg: cObj ? cObj.img : "assets/bg/lab.jpg",
            cardPortrait: true,
            cardSub: uk ? item.subUk : item.subEn,
            label: `${estranged ? "🥶 " : ""}${uk ? item.labelUk : item.labelEn}`,
            tag: estranged
              ? uk ? "Помиритися" : "Make Amends"
              : hasStory
                ? uk ? `Р.${cur}/${maxC} ✨` : `Ch.${cur}/${maxC} ✨`
                : uk ? "Вечірній чай" : "Evening Tea",
            onSelect: (s) => {
              s.flags = s.flags || {};
              s.flags.lastTalkChar = item.id;
              s.flags.lastTalkWeek = s.week;
              s.flags.talkHistory = (s.flags.talkHistory || []).concat(item.id).slice(-10);
              if (estranged) {
                s.flags.reconcileTarget = item.id;
                return;
              }
              if (cur <= maxC) {
                s.flags.lastTalkCh = cur;
                s.charChapter[item.id] = cur + 1;
              } else {
                s.flags.lastTalkCh = maxC;
                s.flags.extraTalkChar = item.id;
              }
            },
            next: estranged ? "noir_reconcile_heroine" : hasStory ? `${item.prefix}${cur}` : "weekday_extra_tea"
          };
        });
        const availChain = (window.CHAIN_EPISODE_CATALOG || []).find(
          (ep) =>
            !(st.completedQuests || []).includes(ep.id) &&
            (st.week || 1) >= (ep.minWeek || 1) &&
            (!ep.condition || ep.condition(st))
        );
        if (availChain) {
          list.unshift({
            cardImg: availChain.cardImg || "assets/cg/cover_art.jpg",
            cardPortrait: !!availChain.cardPortrait,
            cardSub: uk ? (availChain.subUk || "🔗 Переплетена історія ансамблю") : (availChain.subEn || "🔗 Interconnected Ensemble Arc"),
            label: uk ? availChain.titleUk : availChain.titleEn,
            tag: (uk ? availChain.tagUk : availChain.tagEn) + " ✨",
            onSelect: (s) => {
              s.flags = s.flags || {};
              s.flags.lastEnsembleId = availChain.id;
              s.flags.lastTalkWeek = s.week;
              if (!s.completedQuests) s.completedQuests = [];
              if (!s.completedQuests.includes(availChain.id)) s.completedQuests.push(availChain.id);
            },
            next: availChain.id
          });
        }
        const availCozy = (window.COZY_HANGOUT_CATALOG || []).find(
          (h) => !(st.completedQuests || []).includes(h.id) && (st.week || 1) >= h.minWeek
        );
        if (availCozy) {
          list.unshift({
            cardImg: "assets/cg/cover_art.jpg",
            cardSub: uk ? "Спільна сцена команди" : "Team Cozy Event",
            label: uk ? availCozy.titleUk : availCozy.titleEn,
            tag: (uk ? availCozy.tagUk : availCozy.tagEn) + " ✨",
            onSelect: (s) => {
              s.flags = s.flags || {};
              s.flags.lastEnsembleId = availCozy.id;
              s.flags.lastTalkWeek = s.week;
              if (!s.completedQuests) s.completedQuests = [];
              if (!s.completedQuests.includes(availCozy.id)) s.completedQuests.push(availCozy.id);
            },
            next: availCozy.id
          });
        }
        (window.MAX_LOVE_ROUTES || []).forEach((ml) => {
          const aff = (st.affection && st.affection[ml.id]) || 0;
          const res = (st.resentment && st.resentment[ml.id]) || 0;
          if (aff >= 90 && res < 3 && !(st.flags && st.flags["maxLove_" + ml.id])) {
            list.unshift({
              cardImg: (window.CHARACTERS[ml.id] && window.CHARACTERS[ml.id].img) || "assets/cg/cover_art.jpg",
              cardPortrait: true,
              cardSub: uk ? "Таємний вечір серця ✨" : "Secret Heart-Bond ✨",
              label: uk ? `💞 Таємний вечір: ${ml.uk}` : `💞 Secret Night: ${ml.en}`,
              tag: uk ? "Особливий CG ✨" : "Special CG ✨",
              next: ml.scene
            });
          }
        });
        return list;
      }
    },

    weekday_extra_tea: {
      bg: "lab",
      music: "tender",
      clearStage: true,
      lines: (st) => {
        const cid = st.flags.extraTalkChar || "sofiya";
        const c = isUk()
          ? window.CHARACTERS_UK[cid] || window.CHARACTERS_UK.sofiya
          : window.CHARACTERS[cid] || window.CHARACTERS.sofiya;
        const isRom = !!(window.CHARACTERS[cid] && window.CHARACTERS[cid].romanceable);
        const affGain = isRom ? { [cid]: 8 } : {};
        return [
          {
            bg: st.week >= 21 ? "river" : "lab",
            item: "ribs",
            stage: { center: { char: cid, mood: isUk() ? "Тепла розмова" : "Warm Camaraderie", emote: "☕" } },
            effects: {
              affection: affGain,
              bimba: 5,
              suspicion: -3,
              samizdat: !isRom ? 2 : 0,
              battalion: cid === "ostap" ? 6 : 0
            },
            text: isUk()
              ? `За гарячим чаєм у підсклянниках під тихе потріскування рентген-джазу ми з ${c.shortName} проводимо теплу вечірню зміну — звіряючи рівняння, ділячись новинами й підтримуючи одне одного серед крижаних інтриг шарашки.`
              : `Over hot tea in silver podstakannik holders and crackling X-ray jazz, ${c.name} and I spend a warm evening shift fine-tuning equations and keeping each other's spirits high amid the sharashka's intrigues.`
          }
        ];
      },
      next: "week_after_weekday"
    },

    week_after_weekday: {
      bg: "cafeteria",
      music: "comedy",
      clearStage: true,
      lines: (st) => [
        {
          protagMood: isUk() ? "П'ятничний узвар" : "Friday Stolovaya Tea",
          text: isUk()
            ? `Вечір п'ятниці у «Столовій №1» (у кишені ${st.rubles} рублів/талонів). Завтра субота — час дослідити таємні церковні катакомби, піти до бані, допомогти на кухні або провернути підпільний квест!`
            : `Friday evening arrives in Combine Stolovaya No. 1 (${st.rubles} Rubles in pocket). Tomorrow is Saturday—time to explore the secret Church Catacombs, hit the steam Banya, help in the Kitchen, or run an underground Sharashka Quest!`
        }
      ],
      next: "week_quest_hub"
    },

    week_quest_hub: {
      bg: "cafeteria",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          protagMood: isUk() ? "Огляд дошки нарядів" : "Inspecting Duty & Secret Roster",
          text: isUk()
            ? "Суботня дошка нарядів і пригод: спустіться у містичні церковні катакомби 1775 року, попартеся в кедровій бані (з хлопцями під сало або з ризиком переплутати розклад!), допоможіть на кухні чи займіться самвидавом!"
            : "Saturday Activity & Quest Board: Explore the haunted 1775 Church Catacombs, steam in the Cedar Banya (with the boys—or risk a schedule mix-up!), help in the Monastery Kitchen, or run contraband quests!"
        }
      ],
      choicePrompt: () =>
        isUk()
          ? "СУБОТНЯ ДОШКА КВЕСТІВ — Оберіть пригоду або підробіток!"
          : "SATURDAY BOARD — Choose a Catacombs, Banya, Kitchen, or Underground Quest!",
      choices: (st) => {
        const cbCatalog = window.CATACOMB_BANYA_QUESTS || [];
        const stdCatalog = window.QUEST_CATALOG || [];
        const uk = isUk();

        const availCB = cbCatalog.filter(
          (q) => !st.completedQuests.includes(q.id) && (!q.minWeek || st.week >= q.minWeek)
        );
        const availStd = stdCatalog.filter(
          (q) => !st.completedQuests.includes(q.id) && (!q.minWeek || st.week >= q.minWeek)
        );

        const QUEST_ART = {
          q_carpathian_feast: "assets/items/banosh.jpg",
          q_potatoes: "assets/bg/kitchen.jpg",
          q_varenyky: "assets/items/dishes.jpg",
          q_cutlery: "assets/bg/cafeteria.jpg",
          q_cat: "assets/chars/cat.jpg",
          q_ribs: "assets/items/ribs.jpg",
          q_samizdat: "assets/items/samizdat_book.jpg",
          q_spirit: "assets/bg/boiler.jpg",
          q_pipes: "assets/bg/banya.jpg",
          q_play: "assets/bg/cinema.jpg",
          q_coats: "assets/bg/barracks.jpg",
          q_bakery: "assets/bg/kitchen.jpg",
          q_wiretap: "assets/items/frontline_radio.jpg",
          q_armwrestle: "assets/bg/courtyard.jpg",
          q_tram: "assets/bg/tram.jpg",
          cb_crypt_1: "assets/bg/catacombs.jpg",
          cb_crypt_2: "assets/cg/cg_catacombs_ghost.jpg",
          cb_crypt_3: "assets/items/cossack_relic.jpg",
          cb_crypt_4: "assets/cg/cg_catacombs_ghost.jpg",
          cb_banya_boys_1: "assets/cg/cg_banya_boys.jpg",
          cb_banya_mix_1: "assets/cg/cg_banya_mashup.jpg",
          cb_banya_boys_2: "assets/bg/banya.jpg",
          cb_banya_mix_2: "assets/cg/cg_banya_sofiya_marta.jpg",
          cb_banya_mix_3: "assets/cg/cg_banya_all_four.jpg"
        };

        const combined = [...availCB.slice(0, 2), ...availStd.slice(0, 4)];
        const list = combined.map((q) => {
          const ukMeta = uk && window.QUEST_UK && window.QUEST_UK[q.id];
          return {
            cardImg: QUEST_ART[q.id] || "assets/bg/lab.jpg",
            cardPortrait: q.id === "q_cat",
            cardSub: uk ? "Суботній квест / пригода" : "Saturday Activity",
            label: ukMeta ? ukMeta.title : q.title,
            tag: (ukMeta ? ukMeta.tag : q.tag) + " ✨",
            onSelect: (s) => {
              s.flags = s.flags || {};
              s.flags.lastQuestId = q.id;
              s.flags.lastQuestScene = q.scene;
              s.flags.lastQuestWeek = s.week;
              if (!s.completedQuests.includes(q.id)) s.completedQuests.push(q.id);
            },
            next: q.scene
          };
        });

        list.push({
          cardImg: "assets/bg/banya.jpg",
          cardSub: uk ? "Надійна зміна й березова пара" : "Reliable Overtime & Steam",
          label: uk
            ? "🧖‍♂️ Швидка суботня баня та зміна біля «Бімби-1»"
            : "🧖‍♂️ Quick Saturday Banya & Bimba-1 Shift",
          tag: uk ? "+14 Рублів | +6% Бімба | -4% НКВС" : "+14 Rubles | +6% Bimba | -4 NKVD",
          onSelect: (s) => {
            s.flags = s.flags || {};
            s.flags.lastQuestId = "quick_banya_shift";
            s.flags.lastQuestWeek = s.week;
          },
          effects: { rubles: 14, bimba: 6, suspicion: -4 },
          next: "week_after_quest"
        });

        return list;
      }
    },

    week_after_quest: {
      bg: "town",
      music: "jazz",
      clearStage: true,
      lines: (st) => {
        if ((st.suspicion || 0) >= 80) {
          return [
            {
              bg: "courtyard",
              music: "crisis",
              sfx: "stamp",
              protagMood: isUk() ? "Карантин НКВС!" : "NKVD Lockdown!",
              text: isUk()
                ? `🚨 **ОСОБЛИВИЙ РЕЖИМ НКВС (Підозра ${st.suspicion}%)!** Через критичну загрозу арешту за статтею 58 усі вихідні перепустки до Зарічного-404 **АКТУАЛЬНО СКАСОВАНО**! Вартові біля брами не випускають мене з території — треба терміново збити підозру, доки не підписали етап на Колиму!`
                : `🚨 **ARTICLE 58 NKVD LOCKDOWN (Suspicion ${st.suspicion}%)!** Because your GULAG arrest file is nearly complete, **all Sunday weekend passes to Zarechny-404 have been REVOKED**! Armed sentries bar the gate—you must urgently lower suspicion before the Kolyma warrant is signed!`
            }
          ];
        }
        return [
          {
            bg: st.week >= 21 ? "river" : "town",
            protagMood: isUk() ? "Чепурний вигляд" : "Brushing Coat Lapels",
            text: isUk()
              ? st.week >= 21
                ? `Недільний ранок сяє літнім золотом! Відкрито перепустки до **Зарічного-404, пристані на річці Чусовій та кедрової бані** (у кишені ${st.rubles} рублів). Кого запросити на недільне побачення?`
                : `Недільний ранок над **закритим містом Зарічний-404**! Відкрито вихідні перепустки у місто та теплу кедрову баню (у кишені ${st.rubles} рублів). Кого запросити на прогулянку сьогодні?`
              : st.week >= 21
                ? `Sunday morning blazes golden and warm! Weekend passes to **Zarechny-404, the Chusovaya River Pier, and the Cedar Banya** are open (${st.rubles} Rubles in pocket). Who should I invite out today?`
                : `Sunday morning dawns crisp over **Closed Town Zarechny-404**! Escorted weekend passes—and the warm Cedar Banya—are open (${st.rubles} Rubles in pocket). Who should I invite out today?`
          }
        ];
      },
      choicePrompt: (st) => {
        if ((st.suspicion || 0) >= 80) {
          return isUk()
            ? "🚨 ПЕРЕПУСТКИ СКАСОВАНО — Як терміново уникнути етапу в ГУЛАГ?"
            : "🚨 PASSES REVOKED — How Will You Defuse the GULAG Warrant?";
        }
        return isUk()
          ? "НЕДІЛЬНА ПЕРЕПУСТКА — Крок 1: Кого запрошуєте на побачення?"
          : "SUNDAY WEEKEND PASS — Step 1: Who Do You Invite Out?";
      },
      choices: (st) => {
        const uk = isUk();
        if ((st.suspicion || 0) >= 80) {
          return [
            {
              cardImg: "assets/bg/lab.jpg",
              cardSub: uk ? "Понаднормові креслення під наглядом" : "Supervised Lab Overtime",
              label: uk ? "☢️ Безвідмовно відпрацювати неділю біля «Бімби-1»" : "☢️ Work Supervised Sunday Overtime on Bimba-1",
              tag: uk ? "-12% Підозра | +6% Бімба" : "-12% NKVD | +6% Bimba",
              effects: { suspicion: -12, bimba: 6, moral: -8 },
              next: "week_end_step"
            },
            {
              cardImg: "assets/chars/valeria.jpg",
              cardPortrait: true,
              cardSub: uk ? "Таємно підчистити журнал (-8 руб.)" : "Quietly Scrub the Ledger (-8 Rubles)",
              label: uk ? "📋 Здати 8 рублів і тихо підчистити протоколи змін" : "📋 Spend 8 Rubles to Quietly Clear Shift Logs",
              tag: uk ? "-18% Підозра" : "-18% NKVD",
              condition: () => st.rubles >= 8,
              effects: { rubles: -8, suspicion: -18 },
              next: "week_end_step"
            }
          ];
        }
        const isEst = (id) => ((st.resentment && st.resentment[id]) || 0) >= 3 || (st.affection[id] || 0) <= 10;
        const heroines = [
          { id: "valeria", ukText: "Майор Валерія", enText: "Major Valeria", subUk: "Кураторка об'єкта", subEn: "Facility Overseer" },
          { id: "sofiya", ukText: "Д-р Софія", enText: "Dr. Sofiya", subUk: "Радіохімікиня з Харкова", subEn: "Kharkiv Radiochemist" },
          { id: "darya", ukText: "Сержант Дар'я", enText: "Sgt. Darya", subUk: "Бойова охоронниця", subEn: "Powerhouse Guard" },
          { id: "marta", ukText: "Марта «Фрау Бліц»", enText: "Marta Lindemann", subUk: "Празький вундеркінд", subEn: "Prague Prodigy" },
          { id: "klava", ukText: "Клава Зайцева", enText: "Klava Zaitseva", subUk: "Одеська душа підпілля", subEn: "Odessa Smuggler" },
          { id: "nino", ukText: "Ніно Кіпіані", enText: "Nino Kipiani", subUk: "Кахетинська гурманка", subEn: "Kakhetian Gourmet" },
          { id: "gena", ukText: "Аспірант Гена", enText: "Aspirant Gena", subUk: "Запальний фізик", subEn: "Fiery Grad Student" },
          { id: "rajesh", ukText: "Д-р Раджеш «Радж»", enText: "Dr. Rajesh 'Raj'", subUk: "Сонце Калькутти", subEn: "Calcutta Summer Smile" }
        ];
        const out = heroines
          .filter((h) => !isEst(h.id))
          .map((h) => ({
            cardImg: window.CHARACTERS[h.id].img,
            cardPortrait: true,
            cardSub: uk ? h.subUk : h.subEn,
            label: uk ? h.ukText : h.enText,
            onSelect: (s) => {
              s.selectedDatePartner = h.id;
            },
            next: "week_date_venue_hub"
          }));
        out.push({
          cardImg: "assets/chars/bubnov.jpg",
          cardPortrait: true,
          cardSub: uk ? "Балаганов, проф. Бергер і кіт" : "Balaganov, Prof. Berger & Cat",
          label: uk ? "Залишитися в монастирі на чай" : "Quiet Monastery Tea & Chess",
          effects: { bimba: 6, suspicion: -5, rubles: 6 },
          next: "week_end_step"
        });
        return out;
      }
    },

    week_date_venue_hub: {
      bg: "town",
      music: "jazz",
      lines: (st) => {
        const pid = st.selectedDatePartner || "valeria";
        const p = isUk() ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            bg: st.week >= 21 ? "river" : "town",
            stage: { center: { char: pid, mood: isUk() ? "Недільний вихід" : "Weekend Outing", emote: "💗" } },
            text: isUk()
              ? `Вирушаємо за прохідну! Поруч крокує ${p.shortName} — куди саме рушимо разом цієї неділі?`
              : `Stepping out alongside ${p.name}, where should we spend our Sunday date today?`
          }
        ];
      },
      choicePrompt: (st) => {
        const pid = st.selectedDatePartner || "valeria";
        return isUk()
          ? `Оберіть місце побачення (${window.CHARACTERS_UK[pid].shortName} • У вас ${st.rubles} руб.)`
          : `Choose Date Venue for ${window.CHARACTERS[pid].shortName} (${st.rubles} Rubles available)`;
      },
      choices: (st) => {
        const pid = st.selectedDatePartner;
        const uk = isUk();
        const venues = [];

        if (st.week >= 19) {
          venues.push({
            key: "kalyna_sunset",
            bgImg: "assets/bg/kalyna_lake_sunset.jpg",
            cost: 0,
            icon: "🌸",
            nameEn: "Kalyna Shore at Sunset",
            nameUk: "Калиновий берег (Захід сонця)",
            subEn: "Blooming kalyna & sunset over the lake",
            subUk: "Білий цвіт калини й захід над озером"
          });
        }
        if (st.week >= 21) {
          venues.push({
            key: "river",
            bgImg: "assets/bg/river.jpg",
            cost: 0,
            icon: "🏞️",
            nameEn: "Chusovaya River Pier",
            nameUk: "Річка Чусова (Човен)",
            subEn: "Rowboat, swimming & wildflowers",
            subUk: "Купання, човен і польові квіти"
          });
        }
        venues.push(
          {
            key: "dancefloor",
            bgImg: "assets/bg/dancefloor.jpg",
            cost: 4,
            icon: "🪩",
            nameEn: "Park Dance Pavilion",
            nameUk: "Танцплощадка в парку",
            subEn: "Fairy lights, waltzes & accordion",
            subUk: "Гірлянди, вальси та баян"
          },
          {
            key: "photo_atelier",
            bgImg: (() => {
              const w = st.week || 1;
              return w <= 8 ? "assets/bg/photo_atelier_autumn.jpg" : w <= 18 ? "assets/bg/photo_atelier.jpg" : w <= 22 ? "assets/bg/photo_atelier_spring.jpg" : "assets/bg/photo_atelier_summer.jpg";
            })(),
            cost: 6,
            icon: "📸",
            nameEn: "Vintage Photo Atelier",
            nameUk: "Фотоательє Зарічного",
            subEn: "Painted Black Sea palms & flash!",
            subUk: "Пальми Чорного моря і спалах!"
          },
          {
            key: "chess_park",
            bgImg: (() => {
              const w = st.week || 1;
              return w <= 8 ? "assets/bg/chess_park_autumn.jpg" : w <= 18 ? "assets/bg/chess_park.jpg" : w <= 22 ? "assets/bg/chess_park_spring.jpg" : "assets/bg/chess_park_summer.jpg";
            })(),
            cost: 0,
            icon: "♟️",
            nameEn: "Chess & Domino Gazebo",
            nameUk: "Шахи й доміно в альтанці",
            subEn: "Bone dominoes, clock chess & tea",
            subUk: "«Риба!» в доміно, шахи і чай"
          },
          {
            key: "shooting_gallery",
            bgImg: "assets/bg/shooting_gallery.jpg",
            cost: 5,
            icon: "🎯",
            nameEn: "Shooting Gallery & Soda",
            nameUk: "Тир та «Газировка»",
            subEn: "Win porcelain cats & pear soda",
            subUk: "Призи у тирі й грушева газировка"
          },
          {
            key: "banya",
            bgImg: "assets/bg/banya.jpg",
            cost: 5,
            icon: "♨️",
            nameEn: "Cedar Steam Banya",
            nameUk: "Кедрова парова баня",
            subEn: "Birch veniki & warm samovar",
            subUk: "Березові віники й самовар"
          },
          {
            key: "cafe",
            bgImg: "assets/bg/cafe.jpg",
            cost: 8,
            icon: "☕",
            nameEn: "Café 'Morozhenoye'",
            nameUk: "Кафе «Морозиво»",
            subEn: "Plombir coupes & custard éclairs",
            subUk: "Пломбір у креманках та еклери"
          },
          {
            key: "cinema",
            bgImg: "assets/bg/cinema.jpg",
            cost: 6,
            icon: "🎬",
            nameEn: "Velvet Cinema Hall",
            nameUk: "Оксамитовий кінозал",
            subEn: "Row Seven matinee film",
            subUk: "Сьомий ряд Будинку культури"
          },
          {
            key: "town",
            bgImg: "assets/bg/tram.jpg",
            cost: 4,
            icon: "🚋",
            nameEn: "Red Streetcar & Market",
            nameUk: "Червоний трамвай №4",
            subEn: "Bookshop, buns & winter tram",
            subUk: "Букініст, булочки й трамвай"
          },
          {
            key: "park",
            bgImg: st.week >= 21 ? "assets/bg/river.jpg" : "assets/bg/skating.jpg",
            cost: 0,
            icon: st.week >= 21 ? "🌲" : "⛸️",
            nameEn: st.week >= 21 ? "Pine Overlook Walk" : "Millpond Skating Rink",
            nameUk: st.week >= 21 ? "Соснова круча" : "Ковзанка на ставку",
            subEn: "Lanterns & quiet twilight talk",
            subUk: "Ліхтарі й затишна прогулянка"
          }
        );

        return venues.map((v) => {
          const dateId = `date_${pid}_${v.key}`;
          const genericNew = ["kalyna_sunset", "dancefloor", "photo_atelier", "chess_park", "shooting_gallery"].includes(v.key)
            ? `date_any_${v.key}`
            : null;
          const seen = !!(st.completedDates && st.completedDates[dateId]);
          const canAfford = st.rubles >= v.cost;
          return {
            condition: () => canAfford,
            cardImg: v.bgImg,
            cardPortrait: false,
            cardSub: uk ? v.subUk : v.subEn,
            label: `${v.icon} ${uk ? v.nameUk : v.nameEn}`,
            tag: `${!seen ? "✨ " : ""}${v.cost > 0 ? `-${v.cost}🎟️` : (uk ? "Вільно" : "Free")}`,
            onSelect: (s) => {
              s.flags = s.flags || {};
              s.flags.lastDatePartner = pid;
              s.flags.lastDateVenue = v.key;
              s.flags.lastDateWeek = s.week;
              s.rubles = Math.max(0, s.rubles - v.cost);
              if (!s.completedDates) s.completedDates = {};
              const gain = seen ? 8 : 12;
              if (!seen) s.completedDates[dateId] = true;
              s.affection[pid] = Math.min(100, (s.affection[pid] || 0) + gain);
              if (s.resentment && s.resentment[pid] > 0) s.resentment[pid]--;
              const riv = window.RIVAL_PAIRS && window.RIVAL_PAIRS[pid];
              if (riv) {
                s.affection[riv] = Math.max(0, (s.affection[riv] || 0) - 5);
                if (!s.resentment) s.resentment = {};
                s.resentment[riv] = Math.min(5, (s.resentment[riv] || 0) + 1);
              }
            },
            next: seen
              ? (genericNew || `revisit_${v.key}`)
              : (window.STORY_SCENES[dateId] ? dateId : genericNew || `revisit_${v.key}`)
          };
        });
      }
    },

    revisit_river: {
      bg: "river",
      music: "summer",
      lines: (st) => {
        const pid = st.selectedDatePartner;
        const p = isUk() ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            stage: { center: { char: pid, mood: isUk() ? "Сонячне плесо" : "Sunlit River Breeze", emote: "💗" } },
            text: isUk()
              ? `На бірюзовому повороті річки Чусової ми з ${p.shortName} ліниво гойдаємося у дерев'яному човні під плакучими березами, опустивши долоні у прохолодну гірську течію аж до заходу сонця.`
              : `Down by the turquoise bend of the Chusovaya River, ${p.shortName} and I drift lazily in the wooden rowboat beneath weeping birches, dangling our fingers in the cool mountain current until sunset.`
          }
        ];
      },
      next: "week_end_step"
    },

    revisit_banya: {
      bg: "banya",
      music: "tender",
      lines: (st) => {
        const pid = st.selectedDatePartner;
        const p = isUk() ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            item: "venik",
            stage: { center: { char: pid, mood: isUk() ? "Після легкої пари" : "Rosy After Steam", emote: "💗" } },
            text: isUk()
              ? `У духмяному кедровому передбаннику після березового віника ми з ${p.shortName} цокаємося склянками гарячого чаю у срібних підсклянниках, доки евкаліптова пара клубочиться біля ліхтаря.`
              : `In the fragrant cedar anteroom of the banya after birch steam, ${p.shortName} and I clink steaming tea glasses in silver podstakannik holders while eucalyptus mist curls past the lantern.`
          }
        ];
      },
      next: "week_end_step"
    },

    revisit_cafe: {
      bg: "cafe",
      music: "jazz",
      lines: (st) => {
        const pid = st.selectedDatePartner;
        const p = isUk() ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            item: "plombir",
            stage: { center: { char: pid, mood: isUk() ? "Постійні гості" : "Cozy Regulars", emote: "💗" } },
            text: isUk()
              ? `За нашим улюбленим кутовим мармуровим столиком у кафе «Морозиво» буфетниця вже без слів несе нам із ${p.shortName} вершковий пломбір у срібних креманках, еклери та гарячий чай.`
              : `Back at our favorite corner marble table in Café 'Morozhenoye', the waitress brings silver coupes of plombir, warm éclairs, and steaming tea for ${p.shortName} and me without even needing to ask.`
          }
        ];
      },
      next: "week_end_step"
    },

    revisit_cinema: {
      bg: "cinema",
      music: "tender",
      lines: (st) => {
        const pid = st.selectedDatePartner;
        const p = isUk() ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            stage: { center: { char: pid, mood: isUk() ? "Пліч-о-пліч" : "Shoulder to Shoulder", emote: "💗" } },
            text: isUk()
              ? `У сьомому ряду оксамитового кінозалу Будинку культури ${p.shortName} вже під час кіножурналу тихо вкладає теплу долоню в мою під сріблястим променем проєктора.`
              : `In Row Seven of the velvet Dom Kultury Cinema, ${p.shortName} slips a warm hand straight into mine beneath the silver projector beam.`
          }
        ];
      },
      next: "week_end_step"
    },

    revisit_town: {
      bg: "tram",
      music: "jazz",
      lines: (st) => {
        const pid = st.selectedDatePartner;
        const p = isUk() ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            stage: { center: { char: pid, mood: isUk() ? "Вечірній променад" : "Happy Promenade", emote: "✨" } },
            text: isUk()
              ? `На дерев'яній лавці червоного трамвая Зарічного-404 з гарячими булочками з маком у паперових кульках ${p.shortName} сміється з моїх їдких коментарів аж до самої брами монастиря.`
              : `Riding Zarechny-404's crimson streetcar with hot poppy-seed buns tucked in paper cones, ${p.shortName} laughs at my dry commentary all the way back to the monastery gate.`
          }
        ];
      },
      next: "week_end_step"
    },

    revisit_park: {
      bg: "skating",
      music: "tender",
      lines: (st) => {
        const pid = st.selectedDatePartner;
        const p = isUk() ? window.CHARACTERS_UK[pid] : window.CHARACTERS[pid];
        return [
          {
            bg: st.week >= 21 ? "river" : "skating",
            stage: { center: { char: pid, mood: isUk() ? "Під зорями" : "Evening Stroll", emote: "💗" } },
            text: isUk()
              ? `Крокуючи попідруки під гірляндами ліхтарів та уральськими соснами, ${p.shortName} пригортається до мого плеча, аж доки вечірній дзвін не кличе нас назад.`
              : `Strolling arm-in-arm beneath strings of lantern bulbs under the Ural pines, ${p.shortName} leans close until curfew bells call us home.`
          }
        ];
      },
      next: "week_end_step"
    },

    week_end_step: {
      bg: "lab",
      music: "lab",
      clearStage: true,
      lines: (st) => {
        const uk = isUk();
        if (st.week === 4) {
          return [{ protagMood: uk ? "Бойова готовність!" : "Alert!", text: uk ? "Кінець жовтня 1943 (Тиждень 4)! Панцерник генерала-лейтенанта Зубова вже біля брами монастиря з раптовою перевіркою «Бімби-1»!" : "End of October 1943 (Week 4)! General-Lieutenant Zubov's armored car has reached the monastery gates for a surprise inspection of Bimba-1!" }];
        }
        if (st.week === 8) {
          return [{ protagMood: uk ? "Парадний настрій" : "Festive Preparation", text: uk ? "Кінець листопада 1943 (Тиждень 8)! Пурпурові прапори майорять над Зарічним-404 — завтра великий святковий парад на площі!" : "End of November 1943 (Week 8)! Scarlet banners unfurl across Zarechny-404—tomorrow is the grand Holiday Parade on Town Square!" }];
        }
        if (st.week === 12) {
          return [{ music: "carol", protagMood: uk ? "Зимове сонцестояння" : "Winter Solstice", text: uk ? "Кінець грудня 1943 (Тиждень 12)! Уральська хуртовина замітає перевал якраз на Новий рік — а за лічені ночі зійде перша зоря **Святого Вечора**!" : "End of December 1943 (Week 12)! A roaring Ural blizzard buries the pass just in time for New Year's Eve—followed days later by the first evening star of **Ukrainian Christmas Eve (Sviatyi Vechir)**!" }];
        }
        if (st.week === 16) {
          return [{ protagMood: uk ? "Зібраність" : "Grave Focus", text: uk ? "Кінець січня 1944 (Тиждень 16)! Прибула московська ревізійна комісія на чолі з **академіком Аркадієм Крутовим** — він прагне саботувати «Бімбу-1» і налаштувати наших людей проти мене!" : "End of January 1944 (Week 16)! Rival careerist **Academician Arkady Krutov** and Moscow's Special Audit Commission have arrived—determined to sabotage Bimba-1 and turn our people against me!" }];
        }
        if (st.week === 20) {
          return [{ protagMood: uk ? "Пахне весною!" : "Spring Approaches!", text: uk ? "Кінець лютого 1944 (Тиждень 20)! Вареники з сиром у маслі, млинці та вогнища заполонили Зарічний-404 на **Масницю (Колодія)** — а з Москви летить несподівана весняна телеграма!" : "End of February 1944 (Week 20)! Buttered blini, cheese varenyky, and bonfires fill Zarechny-404 for **Maslianytsia**—and a surprise spring telegram arrives from Moscow!" }];
        }
        if (st.week >= 28) {
          return [{ bg: "kupala_bg", protagMood: uk ? "Чари Купальської ночі" : "Midsummer Magic", text: uk ? "Ніч на Івана Купала — 6 липня 1944 року (Тиждень 28)! Золоті ватри палають уздовж теплої річки Чусової напередодні нашої головної розв'язки!" : "Midsummer Night—July 6th, 1944 (Week 28)! Golden bonfires blaze along the warm Chusovaya River as **Ivana Kupala** night heralds our grand finale!" }];
        }
        return [
          {
            bg: seasonalMonasteryBg(st.week),
            protagMood: uk ? "Нова сторінка" : "Turning Calendar Page",
            text: uk
              ? `Вечірній дзвін лунає над Свято-Миколаївським монастирем: Тиждень ${st.week} добігає кінця, поступаючись новому тижню формул, інтриг і поглядів.`
              : `Evening bells chime across St. Nicholas Monastery as Week ${st.week} concludes and a new week begins.`
          }
        ];
      },
      next: (st) => {
        if ((st.suspicion || 0) >= 100) return "ending_bad_kolyma";
        if ((st.suspicion || 0) >= 58 && !st.flags.nkvdCrisisDone) {
          st.flags.nkvdCrisisDone = true;
          return "nkvd_article58_crisis";
        }
        if ((st.suspicion || 0) >= 78 && !st.flags.nkvdCrisis2Done) {
          st.flags.nkvdCrisis2Done = true;
          return "nkvd_article58_crisis";
        }
        if (st.week === 2 && !st.flags.krutovClash1Done) return "krutov_clash_1";
        if (st.week === 3 && !st.flags.clash1Done) {
          st.flags.clash1Done = true;
          return "clash_valeria_klava";
        }
        if (st.week === 4) return "milestone_oct_zubov";
        if (st.week === 5 && !st.flags.branchAutumnDone) return "branch_autumn_split";
        if (st.week === 6 && !st.flags.krutovClash2Done) return "krutov_clash_2";
        if (st.week === 7 && !st.flags.clash2Done) {
          st.flags.clash2Done = true;
          return "clash_sofiya_marta";
        }
        if (st.week === 8) return "milestone_nov_parade";
        if (st.week === 9 && !st.flags.lendLeaseDone && !st.flags.lendLeaseEventDone) {
          st.flags.lendLeaseDone = true;
          return "event_lend_lease_america";
        }
        if (st.week === 10 && !st.flags.krutovClash3Done) return "krutov_clash_3";
        if (st.week === 11 && !st.flags.clash3Done) {
          st.flags.clash3Done = true;
          return "clash_darya_nino";
        }
        if (st.week === 12) return "milestone_dec_newyear";
        if (st.week === 13 && !st.flags.voaBbcDone && !st.flags.voaBbcEventDone) {
          st.flags.voaBbcDone = true;
          return "event_voa_bbc_1943";
        }
        if (st.week === 14 && !st.flags.branchWinterDone) return "branch_winter_split";
        if (st.week === 15 && !st.flags.krutovClash4Done) return "krutov_clash_4";
        if (st.week === 16) return "milestone_jan_krutov";
        if (st.week === 17 && !st.flags.theaterNationalDressDone) return "event_theater_national_dress";
        if (st.week === 18 && !st.flags.noirCoverup1Done) return "noir_investigation_coverup";
        if (st.week === 20) return "festival_maslianytsia";
        if (st.week === 21 && !st.flags.springCampingDone) return "spring_ural_camping";
        if (st.week === 22 && !st.flags.springKalynaDone) return "event_spring_kalyna_sunset";
        if (st.week === 23 && !st.flags.branchSummerDone) return "branch_summer_split";
        if (st.week === 24 && !st.flags.noirMoleShowdownDone) return "noir_mole_showdown";
        if (st.week === 25 && !st.flags.krutovClash5Done) return "krutov_clash_5";
        if (st.week >= 28) return "festival_ivana_kupala";
        st.week++;
        return "week_weekday_hub";
      }
    },

    festival_ukr_christmas_done: {
      bg: "lab",
      music: "carol",
      lines: () => [
        {
          note: "sviatyi_vechir",
          protagMood: isUk() ? "Світло Різдва" : "Warm Heart",
          text: isUk()
            ? "Зберігаючи під серцем тепло куті, «Щедрика» та спільної свічки, ми вступаємо у січень — готові зустріти будь-яку бурю з Москви."
            : "Carrying the quiet warmth of *kutia*, *Shchedryk*, and shared candlelight behind our ribs, we step into January—ready for whatever storm Moscow sends."
        }
      ],
      next: (st) => {
        if (window.saveSeasonCheckpoint) window.saveSeasonCheckpoint("cp_winter", "❄️ Winter / Jan 1944");
        st.week = 13;
        return "week_weekday_hub";
      }
    },

    festival_maslianytsia_done: {
      bg: "lab",
      music: "comedy",
      lines: () => [
        {
          note: "kupala_maslianytsia",
          text: isUk()
            ? "Доки попіл солом'яної Мари кружляє у березневому небі, до монастирської зали влітає кур'єр із сенсаційною весняною директивою..."
            : "As the ashes of Winter's straw effigy float into the March sky, a courier bursts into Monastery Hall with a shocking spring directive..."
        }
      ],
      next: "milestone_spring_summer_intro"
    },

    milestone_spring_summer_done: {
      bg: "river",
      music: "summer",
      lines: () => [
        {
          protagMood: isUk() ? "Літній стратег" : "Summer Strategist",
          text: isUk()
            ? "Весну та Літо 1944 року (Тижні 21–28) відкрито! Попереду сонячні побачення на річці Чусовій, приватна баня та магічний фінал на **Івана Купала**!"
            : "Spring and Summer 1944 (Weeks 21–28) are now open! Sunny Chusovaya River dates and private Banya outings await ahead of Midsummer's **Ivana Kupala** finale!"
        }
      ],
      next: (st) => {
        if (window.saveSeasonCheckpoint) window.saveSeasonCheckpoint("cp_summer", "🌻 Summer River / Wk 21");
        st.week = 21;
        return "week_weekday_hub";
      }
    }
  });
})();
