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

  Object.assign(window.STORY_SCENES, {
    week_weekday_hub: {
      bg: "lab",
      music: "lab",
      clearStage: true,
      onEnter: (st) => {
        st.chapter = weekLabel(st.week);
      },
      lines: (st) => [
        {
          bg: st.week >= 21 ? "river" : "lab",
          music: st.week >= 21 ? "summer" : "lab",
          protagMood: isUk()
            ? st.week >= 21 ? "Літній бриз і вуса" : "Ранковий чай і вуса"
            : st.week >= 21 ? "Summer Breeze & Mustache" : "Morning Mustache & Tea",
          text: isUk()
            ? st.week >= 21
              ? `${weekLabel(st.week)}. Тепле уральське сонце виблискує на плесі річки Чусової, а «Бімба-1» гуде на ${st.bimba}%. До кого завітати на буденні зміни й вечірні розмови цього тижня?`
              : `${weekLabel(st.week)}. Під склепінням монастирської зали «Бімба-1» гуде на ${st.bimba}% готовності, а за сторожовими вежами кружляє сніг. Із ким провести буденні зміни та вечірні розмови?`
            : st.week >= 21
              ? `${weekLabel(st.week)}. Warm Ural sunshine glitters across the Chusovaya River cooling station while Bimba-1 hums at ${st.bimba}%. Who should I spend my weekday shifts and summer evenings talking to?`
              : `${weekLabel(st.week)}. Inside the vaulted monastery hall, Bimba-1 hums at ${st.bimba}% readiness while snow swirls past the watchtowers. Who should I spend my weekday laboratory and evening hours talking to?`
        }
      ],
      choicePrompt: () =>
        isUk()
          ? "БУДНІ У ШАРАШЦІ — Оберіть, до кого завітати на розмову!"
          : "WEEKDAY SHARASHKA SHIFT — Choose Who to Visit & Talk To!",
      choices: (st) => {
        const ch = st.charChapter;
        const uk = isUk();
        const items = [
          {
            id: "valeria",
            icon: "📋",
            labelEn: "Major Valeria Voronova — NKVD Overseer's Office (Tsundere Security Chief)",
            labelUk: "Майор Валерія Воронова — Кабінет кураторки НКВС (Владна цундере)",
            prefix: "valeria_ch_"
          },
          {
            id: "sofiya",
            icon: "🌸",
            labelEn: "Dr. Sofiya Vyshnevska — Isotope Lab & Greenhouse (Nadeshiko Chemist)",
            labelUk: "Д-р Софія Вишневська — Лабораторія та оранжерея (Ніжна хімікиня)",
            prefix: "sofiya_ch_"
          },
          {
            id: "darya",
            icon: "💪",
            labelEn: "Sgt. Darya 'Dasha' Gromova — Courtyard & Guard Gym (Muscular Bodyguard)",
            labelUk: "Сержант Дар'я «Даша» Громова — Подвір'я та спортзал (Охоронниця)",
            prefix: "darya_ch_"
          },
          {
            id: "marta",
            icon: "⚡",
            labelEn: "Marta 'Frau Blitz' Lindemann — High-Voltage Choir Loft (Chuunibyou Prodigy)",
            labelUk: "Марта «Фрау Бліц» Ліндеманн — Високовольтні хори (Вундеркіндка)",
            prefix: "marta_ch_"
          },
          {
            id: "klava",
            icon: "🔧",
            maxCh: 6,
            labelEn: "Klavdiya 'Klava' Zaitseva — Boiler Room Speakeasy (Odessa Smuggler • ⚔️ Rival: Valeria)",
            labelUk: "Клавдія «Клава» Зайцева — Підпільна котельня (Контрабандистка • ⚔️ Суперниця: Валерія)",
            prefix: "klava_ch_"
          },
          {
            id: "nino",
            icon: "🍷",
            maxCh: 3,
            labelEn: "Nino Kipiani — Isotope Drying Ovens & Wine Cellar (Petite Khachapuri Gourmet • ⚔️ Rival: Darya)",
            labelUk: "Ніно Кіпіані — Сушильна шафа й винний льох (Грузинська гурманка-тамада • ⚔️ Суперниця: Дар'я)",
            prefix: "nino_ch_"
          },
          {
            id: "lev",
            icon: "📐",
            maxCh: 3,
            labelEn: "Prof. Lev Berger, Dr. Rajesh & Aspirant Gena — Theoretical Seminar (Wise PI, Chai Sunshine & Dunning-Kruger!)",
            labelUk: "Проф. Лев Бергер, Д-р Раджеш і аспірант Гена — Теоретичний семінар (Мудрий шеф, масала-чай і самовпевнений Гена!)",
            prefix: "lev_seminar_"
          },
          {
            id: "bubnov",
            icon: "🕵️",
            maxCh: 3,
            labelEn: "Semyon 'Baldy' Bubnov & Mole Hunt — Supply Vault (Sweaty Pickle Clerk & Unmasking Agent 'Sova'!)",
            labelUk: "Семен «Лисий» Бубнов і пошук «Крота» — Комора обліку (Огірки у вольтметрі та слідство проти «Сови»!)",
            prefix: "mole_hunt_"
          },
          {
            id: "ostap",
            icon: "📕",
            maxCh: 6,
            labelEn: "Prof. Ostap & Starshina Chumak — Barracks Stove (Ukrainian Dissidents & 312th Troops)",
            labelUk: "Проф. Остап і старшина Чумак — Барачна пічка (Дисиденти й 312-й батальйон)",
            prefix: "ostap_ch_"
          }
        ];

        const list = items.map((item) => {
          const maxC = item.maxCh || 6;
          const cur = ch[item.id] || 1;
          const hasStory = cur <= maxC;
          const res = (st.resentment && st.resentment[item.id]) || 0;
          const estranged = window.CHARACTERS[item.id] && window.CHARACTERS[item.id].romanceable && (res >= 3 || (st.affection[item.id] || 0) <= 10);
          return {
            label: `${estranged ? "🥶 " : ""}${item.icon} ${uk ? item.labelUk : item.labelEn}`,
            tag: estranged
              ? uk ? "Ображена! (Помиритися)" : "Estranged! (Make Amends)"
              : hasStory
                ? uk ? `Розділ ${cur}/${maxC} ✨` : `Chapter ${cur}/${maxC} ✨`
                : uk ? `Чай та зміна (+💗/+☢️)` : `Tea & Lab Shift (+💗/+☢️)`,
            onSelect: (s) => {
              if (estranged) {
                s.flags.reconcileTarget = item.id;
                return;
              }
              if (cur <= maxC) {
                s.charChapter[item.id] = cur + 1;
              } else {
                s.flags.extraTalkChar = item.id;
              }
            },
            next: estranged ? "noir_reconcile_heroine" : hasStory ? `${item.prefix}${cur}` : "weekday_extra_tea"
          };
        });
        const availCozy = (window.COZY_HANGOUT_CATALOG || []).find(
          (h) => !(st.completedQuests || []).includes(h.id) && (st.week || 1) >= h.minWeek
        );
        if (availCozy) {
          list.unshift({
            label: uk ? availCozy.titleUk : availCozy.titleEn,
            tag: (uk ? availCozy.tagUk : availCozy.tagEn) + " ✨",
            onSelect: (s) => {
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
              label: uk
                ? `💞 100💗 Таємний вечір серця: ${ml.uk} (Відкрити ексклюзивний CG!)`
                : `💞 100💗 Secret Heart-Bond Night: ${ml.en} (Unlock Max-Love CG!)`,
              tag: uk ? "100💗 Ексклюзивний CG ✨" : "100💗 Exclusive CG ✨",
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

        const combined = [...availCB.slice(0, 2), ...availStd.slice(0, 3)];
        const list = combined.map((q) => {
          const ukMeta = uk && window.QUEST_UK && window.QUEST_UK[q.id];
          return {
            label: ukMeta ? ukMeta.title : q.title,
            tag: (ukMeta ? ukMeta.tag : q.tag) + " ✨",
            onSelect: (s) => {
              if (!s.completedQuests.includes(q.id)) s.completedQuests.push(q.id);
            },
            next: q.scene
          };
        });

        list.push({
          label: uk
            ? "🧖‍♂️ Швидка суботня баня та понаднормова зміна біля «Бімби-1»"
            : "🧖‍♂️ Quick Saturday Banya Steam & Bimba-1 Overtime Shift",
          tag: uk ? "+14 Рублів | +6% Бімба | -4% Підозра" : "+14 Rubles | +6% Bimba | -4 NKVD",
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
      lines: (st) => [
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
      ],
      choicePrompt: () =>
        isUk()
          ? "НЕДІЛЬНА ПЕРЕПУСТКА — Крок 1: Кого запрошуєте на побачення?"
          : "SUNDAY WEEKEND PASS — Step 1: Who Do You Invite Out?",
      choices: (st) => {
        const uk = isUk();
        const isEst = (id) => ((st.resentment && st.resentment[id]) || 0) >= 3 || (st.affection[id] || 0) <= 10;
        const heroines = [
          {
            id: "valeria",
            icon: "📋",
            ukText: `Майор Валерія Воронова (💗 ${st.affection.valeria} • ⚔️ Клава)`,
            enText: `Major Valeria Voronova (💗 ${st.affection.valeria} • ⚔️ Rival: Klava)`
          },
          {
            id: "sofiya",
            icon: "🌸",
            ukText: `Д-р Софія Вишневська (💗 ${st.affection.sofiya} • ⚔️ Марта)`,
            enText: `Dr. Sofiya Vyshnevska (💗 ${st.affection.sofiya} • ⚔️ Rival: Marta)`
          },
          {
            id: "darya",
            icon: "💪",
            ukText: `Сержант Дар'я Громова (💗 ${st.affection.darya} • ⚔️ Ніно)`,
            enText: `Sgt. Darya Gromova (💗 ${st.affection.darya} • ⚔️ Rival: Nino)`
          },
          {
            id: "marta",
            icon: "⚡",
            ukText: `Марта «Фрау Бліц» Ліндеманн (💗 ${st.affection.marta} • ⚔️ Софія)`,
            enText: `Marta 'Frau Blitz' Lindemann (💗 ${st.affection.marta} • ⚔️ Rival: Sofiya)`
          },
          {
            id: "klava",
            icon: "🔧",
            ukText: `Клавдія «Клава» Зайцева (💗 ${st.affection.klava} • ⚔️ Валерія)`,
            enText: `Klavdiya 'Klava' Zaitseva (💗 ${st.affection.klava} • ⚔️ Rival: Valeria)`
          },
          {
            id: "nino",
            icon: "🍷",
            ukText: `Ніно Кіпіані (💗 ${st.affection.nino || 16} • ⚔️ Дар'я) — Хачапурі, Сапераві й кахетинські тости`,
            enText: `Nino Kipiani (💗 ${st.affection.nino || 16} • ⚔️ Rival: Darya) — Petite Georgian Gourmet`
          }
        ];
        const out = heroines
          .filter((h) => !isEst(h.id))
          .map((h) => ({
            label: `${h.icon} ${uk ? h.ukText : h.enText}`,
            tag: st.week < 16 ? ((st.affection[h.id] || 0) >= 45 ? (uk ? "Вірна 💗" : "Loyal 💗") : "45💗 до січня") : "💗",
            onSelect: (s) => {
              s.selectedDatePartner = h.id;
            },
            next: "week_date_venue_hub"
          }));
        out.push({
          label: uk
            ? "📐 Залишитися в монастирі на вечірній семінар із проф. Бергером і Раджем (Без ревнощів героїнь!)"
            : "📐 Skip Dates for Chess & Chai with Prof. Berger & Dr. Rajesh (Zero Rivalry Jealousy!)",
          tag: uk ? "+6% Бімба | -5% Підозра" : "+6% Bimba | -5% NKVD",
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
              ? `Вирушаємо за прохідну разом із ${p.shortName}. Куди саме поведемо її цієї неділі?`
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

        if (st.week >= 21) {
          venues.push({
            key: "river",
            cost: 0,
            icon: "🏞️",
            nameEn: "Sunny Chusovaya Mountain River — Swimming Pier, Rowboat & Wildflowers (Summer Special!)",
            nameUk: "Сонячна річка Чусова — Купання з пірса, човен та польові квіти (Літній хіт!)"
          });
        }
        venues.push(
          {
            key: "banya",
            cost: 5,
            icon: "♨️",
            nameEn: "Reserved Cedar Steam Banya & Samovar Lounge — Herbal Veniki & Warm Tea",
            nameUk: "Приватна кедрова баня з самоваром — Духмяні віники та трав'яний чай"
          },
          {
            key: "cafe",
            cost: 8,
            icon: "☕",
            nameEn: "Café 'Morozhenoye' — Custard Éclairs, Plombir Sundaes & Lace Curtains",
            nameUk: "Кафе «Морозиво» — Заварні еклери, пломбір у креманках та мереживні фіранки"
          },
          {
            key: "cinema",
            cost: 6,
            icon: "🎬",
            nameEn: "Dom Kultury Velvet Cinema — Plush Red Seats & Silver-Screen Matinee",
            nameUk: "Оксамитовий кінозал Будинку культури — Сьомий ряд та кіносеанс"
          },
          {
            key: "town",
            cost: 4,
            icon: "🚋",
            nameEn: "Zarechny-404 Tramway, Antiquarian Bookshop & Market",
            nameUk: "Червоний трамвай Зарічного-404, букіністична книгарня та ярмарок"
          },
          {
            key: "park",
            cost: 0,
            icon: st.week >= 21 ? "🌲" : "⛸️",
            nameEn: st.week >= 21 ? "Pine Overlook & Twilit Meadow Walk (Free!)" : "Frozen Millpond Skating Rink & Pine Overlook (Free!)",
            nameUk: st.week >= 21 ? "Соснова круча та вечірня галявина (Безкоштовно!)" : "Ковзанка на ставку та засніжені сосни (Безкоштовно!)"
          }
        );

        return venues.map((v) => {
          const dateId = `date_${pid}_${v.key}`;
          const seen = !!(st.completedDates && st.completedDates[dateId]);
          const canAfford = st.rubles >= v.cost;
          return {
            condition: () => canAfford,
            label: `${v.icon} ${uk ? v.nameUk : v.nameEn}`,
            tag: `${v.cost > 0 ? `-${v.cost}🎟️ | ` : uk ? "Вільно | " : "Free | "}${
              seen ? (uk ? "Повтор (+8💗)" : "Revisit (+8💗)") : uk ? "НОВА ІСТОРІЯ! (+12💗) ✨" : "NEW Story! (+12💗) ✨"
            }`,
            onSelect: (s) => {
              s.rubles = Math.max(0, s.rubles - v.cost);
              if (!s.completedDates) s.completedDates = {};
              const gain = seen ? 8 : 12;
              if (!seen) s.completedDates[dateId] = true;
              // Apply date affection AND zero-sum rivalry sting!
              s.affection[pid] = Math.min(100, (s.affection[pid] || 0) + gain);
              if (s.resentment && s.resentment[pid] > 0) s.resentment[pid]--;
              const riv = window.RIVAL_PAIRS && window.RIVAL_PAIRS[pid];
              if (riv) {
                s.affection[riv] = Math.max(0, (s.affection[riv] || 0) - 5);
                if (!s.resentment) s.resentment = {};
                s.resentment[riv] = Math.min(5, (s.resentment[riv] || 0) + 1);
              }
            },
            next: seen || !window.STORY_SCENES[dateId] ? `revisit_${v.key}` : dateId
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
            bg: st.week >= 21 ? "river" : "lab",
            protagMood: uk ? "Нова сторінка" : "Turning Calendar Page",
            text: uk
              ? `Вечірній дзвін лунає над Свято-Миколаївським монастирем: Тиждень ${st.week} добігає кінця, поступаючись новому тижню формул, інтриг і поглядів.`
              : `Evening bells chime across St. Nicholas Monastery as Week ${st.week} concludes and a new week begins.`
          }
        ];
      },
      next: (st) => {
        if (st.week === 3 && !st.flags.clash1Done) return "clash_valeria_klava";
        if (st.week === 4) return "milestone_oct_zubov";
        if (st.week === 7 && !st.flags.clash2Done) return "clash_sofiya_marta";
        if (st.week === 8) return "milestone_nov_parade";
        if (st.week === 11 && !st.flags.clash3Done) return "clash_darya_nino";
        if (st.week === 12) return "milestone_dec_newyear";
        if (st.week === 16) return "milestone_jan_krutov";
        if (st.week === 18 && !st.flags.noirCoverup1Done) return "noir_investigation_coverup";
        if (st.week === 20) return "festival_maslianytsia";
        if (st.week === 24 && !st.flags.noirMoleShowdownDone) return "noir_mole_showdown";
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
