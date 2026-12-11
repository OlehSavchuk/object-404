// SECRET 100💗 MAX-LOVE HEART-BOND MILESTONE SCENES (ALL 6 HEROINES, BILINGUAL UK / EN)

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  window.MAX_LOVE_ROUTES = [
    { id: "valeria", scene: "max_love_valeria", cg: "cg_max_valeria", uk: "Валерія", en: "Valeria" },
    { id: "sofiya", scene: "max_love_sofiya", cg: "cg_max_sofiya", uk: "Софія", en: "Sofiya" },
    { id: "darya", scene: "max_love_darya", cg: "cg_max_darya", uk: "Дар'я", en: "Darya" },
    { id: "marta", scene: "max_love_marta", cg: "cg_max_marta", uk: "Марта", en: "Marta" },
    { id: "klava", scene: "max_love_klava", cg: "cg_max_klava", uk: "Клава", en: "Klava" },
    { id: "nino", scene: "max_love_nino", cg: "cg_max_nino", uk: "Ніно", en: "Nino" },
    { id: "gena", scene: "max_love_gena", cg: "cg_max_gena", uk: "Гена", en: "Gena" },
    { id: "bubnov", scene: "max_love_bubnov", cg: "cg_max_bubnov", uk: "Семен «Балаганов»", en: "Semyon 'Balaganov'" }
  ];

  Object.assign(window.STORY_SCENES, {
    max_love_valeria: {
      chapter: () => L("100💗 ТАЄМНА НІЧ • ВАЛЕРІЯ ВОРОНОВА", "100💗 HEART-BOND • VALERIA VORONOVA"),
      bg: "office",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          protagMood: L("Затамований подих", "Breathless Quiet"),
          text: L(
            "Після відбою, коли сніг засипає високі вікна, я заходжу до тихої вітальні Валерії. Її суворий жакет висить на спинці стільця, а біля гарячого латунного самовара мерехтить єдина свічка.",
            "Long after curfew as silent snow blankets the tall panes, I step into Valeria's warm parlor. Her strict wool jacket hangs over a chair back, and a single amber candle glows beside the singing brass samovar."
          )
        },
        {
          cg: "cg_max_valeria",
          sfx: "heart",
          speaker: "valeria",
          text: L(
            "Уперше за всю зиму її сріблясто-золоті коси розплетені й вільно спадають на плечі поверх розстебнутого біля комірця білого сорочкового шовку. Валерія палко рум'яніє, обережно притягуючи мене до себе за вилоги, і пошепки зізнається: «Досить наказів і протоколів на сьогодні, Петре... Сьогодні вночі я не майор і не куратор. Я просто жінка, яка боїться відпустити твоє тепло».",
            "For the first time all winter, her silver-blonde braids are completely undone, cascading softly over her shoulders above an open-collared crisp white shirt. Blushing deep crimson, Valeria tugs me gently closer by the collar, her whisper trembling: \"No more orders or ledgers tonight, Petro... Tonight I am neither overseer nor uniform. I am only a woman who cannot bear to let go of your warmth.\""
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "«Тоді нехай увесь світ почекає за хуртовиною, Валеріє». Наші вуста зустрічаються в тихому золотому сяйві свічки — і крига найдовшої зими тане назавжди.",
            "\"Then let the whole empire wait outside in the snow, Valeria.\" Our lips meet in the hush of golden candlelight—melting the frost of the longest winter forever."
          )
        }
      ],
      effects: { affection: { valeria: 15 }, noRivalry: true, flags: { maxLove_valeria: true } },
      next: "week_after_weekday"
    },

    max_love_sofiya: {
      chapter: () => L("100💗 ТАЄМНА НІЧ • СОФІЯ ВИШНЕВСЬКА", "100💗 HEART-BOND • SOFIYA VYSHNEVSKA"),
      bg: "lab",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "У тихій оранжереї при вечірньому заході сонця пахне жасмином і теплою землею. Софія зняла стрічку зі свого темного хвилястого волосся, вплітаючи білі квіточки за вухо.",
            "Inside the warm twilight conservatory, the air shimmers with jasmine and sunlit mist. Sofiya has untied the ribbon from her dark chestnut hair, tucking pale blossoms softly behind her ear."
          )
        },
        {
          cg: "cg_max_sofiya",
          sfx: "heart",
          speaker: "sofiya",
          text: L(
            "У ніжній вишитій лляній блузі, що м'яко відкриває її тендітні плечі, Софія притуляється до моєї долоні щокою й заплющує очі в тихому щасті: «У Харкові я думала, що вже ніколи не відчую себе захищеною. А поруч із тобою, Петрику, навіть серед зими цвіте наш сад... Поцілуй мене, коханий».",
            "Wearing a soft off-the-shoulder embroidered linen blouse, Sofiya leans her rosy cheek into my palm with half-closed eyes: \"After Kharkiv, I believed I would never feel truly safe again. Yet in your arms, Petro dear, our orchard blooms even in midwinter... Kiss me, my love.\""
          )
        }
      ],
      effects: { affection: { sofiya: 15 }, noRivalry: true, flags: { maxLove_sofiya: true } },
      next: "week_after_weekday"
    },

    max_love_darya: {
      chapter: () => L("100💗 ТАЄМНА НІЧ • ДАР'Я ГРОМОВА", "100💗 HEART-BOND • DARYA GROMOVA"),
      bg: "banya",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "У приватному кедровому передбаннику після легкої пари повітря пахне березовим листом і медом. За вікном потріскує мороз, а золотий ліхтар малює теплі відблиски на дереві.",
            "In the quiet cedar banya lounge after birch steam, the lantern-lit air smells of honey and warm timber while winter frost crackles beyond the shutters."
          )
        },
        {
          cg: "cg_max_darya",
          sfx: "heart",
          speaker: "darya",
          text: L(
            "Загорнута у білий рушник із червоною вишивкою, розшаріла від пари Дар'я раптом губить усю свою грізну виправку: грайливо притискає мене до теплої кедрової стіни й торкається чолом мого чола, шепочучи зі збентеженою ніжною усмішкою: «Усі бояться моєї сили, Петре... і лише ти бачиш у мені ніжну жінку. Обійми мене міцніше, професоре».",
            "Wrapped snugly in a thick embroidered white linen towel, rosy from steam, Darya loses every ounce of guardhouse sternness—playfully leaning me against the warm cedar wall and resting her forehead against mine with a melting, shy smile: \"Everyone fears my strength, Petro... only you hold me like someone precious. Hold me closer, Professor.\""
          )
        }
      ],
      effects: { affection: { darya: 15 }, noRivalry: true, flags: { maxLove_darya: true } },
      next: "week_after_weekday"
    },
    max_love_marta: {
      chapter: () => L("100💗 ТАЄМНА НІЧ • МАРТА ЛІНДЕМАНН", "100💗 HEART-BOND • MARTA LINDEMANN"),
      bg: "lab",
      music: "lullaby",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "Опівночі в тихій мансарді над хорами за стрілчастим вікном переливається ніжно-фіолетове полярне сяйво. Латунні окуляри Марти лежать осторонь на кресленнях поруч із двома чашками еспресо.",
            "At midnight in the quiet attic study above the choir loft, ribbons of soft violet aurora drift past the arched window while Marta's brass goggles rest untouched beside two espresso cups."
          )
        },
        {
          cg: "cg_max_marta",
          sfx: "heart",
          speaker: "marta",
          text: L(
            "Загорнувшись у мою завелику білу сорочку, несподівано тиха й зворушливо ніжна Марта притискає мою долоню до своєї розшарілої щоки: «Ніяких шалених промов сьогодні, Петре... Я все життя боялася, що для світу я лише дивна формула. Дякую, що полюбив саме мене — залишся зі мною до світанку».",
            "Curled up in my oversized white dress shirt, an uncharacteristically quiet and tender Marta presses my hand warmly against her flushed cheek: \"No theatrical speeches tonight, Petro... All my life I feared the world only saw an eccentric equation. Thank you for loving *me*—stay with me until dawn.\""
          )
        }
      ],
      effects: { affection: { marta: 15 }, noRivalry: true, flags: { maxLove_marta: true } },
      next: "week_after_weekday"
    },

    max_love_klava: {
      chapter: () => L("100💗 ТАЄМНА НІЧ • КЛАВДІЯ ЗАЙЦЕВА", "100💗 HEART-BOND • KLAVDIYA ZAITSEVA"),
      bg: "boiler",
      music: "jazz",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "У глибині затишної кімнатки за котельнею патефон неголосно крутить повільний одеський блюз на блакитній рентген-платівці, а бурштинова лампа заливає оксамитовий диван теплим світлом.",
            "Inside her hidden lamp-lit parlor behind the boiler room, the brass gramophone spins slow Odessa blues on a blue X-ray disc while amber candlelight washes across the velvet divan."
          )
        },
        {
          cg: "cg_max_klava",
          sfx: "heart",
          speaker: "klava",
          text: L(
            "Розпустивши хвилясте темне волосся поверх смарагдової шовкової сукні, Клава з млосною, сповненою ніжності посмішкою схиляється просто до моїх губ: «Я перехитрила пів флоту й три митниці, красунчику... але твоє серце — єдиний скарб, який я не хочу ділити ні з ким. Іди сюди, Петре».",
            "With her lush dark waves tumbling loose over an emerald satin evening dress, Klava leans alluringly close with a slow, heartfelt smile: \"I've outsmarted half the fleet and three customs houses, handsome... yet your heart is the one treasure I never want to let go. Come here, Petro.\""
          )
        }
      ],
      effects: { affection: { klava: 15 }, noRivalry: true, flags: { maxLove_klava: true } },
      next: "week_after_weekday"
    },

    max_love_nino: {
      chapter: () => L("100💗 ТАЄМНА НІЧ • НІНО КІПІАНІ", "100💗 HEART-BOND • NINO KIPIANI"),
      bg: "kitchen",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "У тихому винному льоху при мерехтінні свічок пахне дубом, виноградом і теплими прянощами. Бургундова кахетинська хустка Ніно м'яко сповзає з одного плеча її кремової блузи.",
            "Inside the candlelit stone wine cellar, warm oak and fragrant spices fill the amber air as Nino's woven burgundy Kakhetian shawl drapes softly off one shoulder of her cream blouse."
          )
        },
        {
          cg: "cg_max_nino",
          sfx: "heart",
          speaker: "nino",
          text: L(
            "Затишно влаштувавшись у моїх обіймах, розшаріла від тепла і рубінового «Сапераві» Ніно грайливо підносить глиняну чарку до моїх губ, а її темні очі іскряться любов'ю: «Останній тост цієї ночі — без слів, батоно Петре. Лише ти, я і серце, яке нарешті знайшло свій дім».",
            "Nestled warmly in my arms, flushed rosy from lantern warmth and ruby Saperavi, Nino playfully lifts her clay cup to my lips with sparkling dark eyes: \"Our final toast tonight needs no long speech, Batono Petro—only you, me, and a heart that has finally found its home.\""
          )
        }
      ],
      effects: { affection: { nino: 15 }, noRivalry: true, flags: { maxLove_nino: true } },
      next: "week_after_weekday"
    }
  });
})();
