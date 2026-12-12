// FULL LITERARY PARITY MODULE D3: BESPOKE PERSONAL-STORY CITY & SHORE DATES FOR NINO KIPIANI & ASPIRANT GENA
// Venues: dancefloor, photo_atelier, chess_park, shooting_gallery, kalyna_sunset
(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  function regVenueDate(d) {
    const id = `date_${d.char}_${d.venue}`;
    const isKalyna = d.venue === "kalyna_sunset";
    window.STORY_SCENES[id] = {
      chapter: () => L(d.chUk, d.chEn),
      bg: isKalyna ? "kalyna_lake_sunset" : d.venue,
      music: d.music,
      clearStage: true,
      lines: () => d.beats.map((b) => ({
        speaker: b.sp || undefined,
        protagMood: b.pm ? L(b.pm[0], b.pm[1]) : undefined,
        stage: b.mood ? { center: { char: d.char, mood: L(b.mood[0], b.mood[1]), emote: b.em || "✨" } } : undefined,
        text: L(b.uk, b.en)
      })),
      choicePrompt: () => L(d.promptUk, d.promptEn),
      choices: () => [
        {
          label: L(d.c1[0], d.c1[1]),
          tag: L(d.c1[2], d.c1[3]),
          effects: Object.assign({ affection: { [d.char]: 14 }, noRivalry: true }, d.e1 || {}),
          next: `${id}_warm`
        },
        {
          label: L(d.c2[0], d.c2[1]),
          tag: L(d.c2[2], d.c2[3]),
          effects: Object.assign({ affection: { [d.char]: 10 }, noRivalry: true }, d.e2 || {}),
          next: `${id}_warm`
        },
        {
          label: L(d.c3[0], d.c3[1]),
          tag: L("Болюча помилка (-10💗)", "Insensitive Misstep (-10💗)"),
          effects: { affection: { [d.char]: -10 }, resentment: { [d.char]: 1 }, noRivalry: true },
          next: `${id}_cold`
        }
      ]
    };
    window.STORY_SCENES[`${id}_warm`] = {
      bg: isKalyna ? "kalyna_lake_sunset" : d.venue,
      music: isKalyna ? "nich_misiachna" : "tender",
      lines: () => d.warm.map((b) => ({
        cg: isKalyna ? "cg_kalyna_sunset_date" : undefined,
        speaker: b.sp || undefined,
        stage: { center: { char: d.char, mood: L(b.mood[0], b.mood[1]), emote: "💗" } },
        text: L(b.uk, b.en)
      })),
      next: "week_end_step"
    };
    window.STORY_SCENES[`${id}_cold`] = {
      bg: isKalyna ? "kalyna_lake_sunset" : d.venue,
      music: "tension",
      lines: () => [{
        speaker: d.char,
        stage: { center: { char: d.char, mood: L("Крижана стіна", "Guarded Chill"), emote: "❄️" } },
        text: L(d.cold[0], d.cold[1])
      }],
      next: "week_end_step"
    };
  }

  // ===========================================================================
  // 1. NINO KIPIANI × 5 CITY & SHORE VENUES
  // ===========================================================================
  [
    {
      char: "nino", venue: "dancefloor", music: "jazz",
      chUk: "ТАНЦПЛОЩАДКА • НІЧ ЗБОРУ ВИНОГРАДУ В ТЕЛАВІ", chEn: "PARK DANCE PAVILION • RTVELI HARVEST LANTERNS",
      beats: [
        { pm: ["Зачарований партнер", "Charmed Partner"], uk: "Під гірляндами міської танцплощадки Ніно пливе по дошках так легко й гордо, ніби під ногами не уральський мороз, а тепла тераса над Алазанською долиною.", en: "Beneath the glowing bulbs of the park pavilion Nino glides across the boards so weightlessly you'd swear warm Kakhetian flagstones lay beneath our boots." },
        { sp: "nino", mood: ["Вогники свята Ртвелі", "Rtveli Harvest Memory"], em: "🍇", uk: "«У нас у Кахетії на свято *Ртвелі*, коли закінчують збирати виноград, на деревах розвішують олійні ліхтарики й танцюють до самого світанку, батоно Петре! Мій тато завжди відкривав перший круг із мамою — тримав долоню за два сантиметри від її талії з такою пошаною, ніби вона цариця Тамара!»", en: "\"Back in Kakheti during autumn *Rtveli* grape-harvest nights, we hang lanterns from walnut boughs and dance till dawn, Batono Petro! Papa always opened the first circle with Mama—holding his palm half an inch off her waist with such chivalry you'd think she were Queen Tamar!\"" }
      ],
      promptUk: "Як повести Ніно в цьому танці під гірляндами?", promptEn: "How do you dance with Nino beneath the park lanterns?",
      c1: ["🪩 Повести її з істинно кахетинською шляхетністю й пошаною, не зводячи погляду з її щасливих очей", "🪩 Lead her with authentic Kakhetian grace and reverence, never looking away from her shining eyes", "Ніно +15💗", "Nino +15💗"],
      c2: ["💗 Пригорнути її ближче на повільному вальсі, щоб зігріти від вечірнього вітру своїм пальтом", "💗 Draw her into a warm slow waltz beneath the lindens, sheltering her inside your coat lapel", "Ніно +12💗 | Честь +5", "Ніно +12💗 | Dignity +5"], e2: { dignity: 5 },
      c3: ["Байдуже стояти біля стовпа й дивитися на годинник.", "Stand stiffly by a post checking your wristwatch."],
      warm: [
        { sp: "nino", mood: ["Танець серця", "Glowing Grace"], uk: "Ніно щасливо сміється в колі світла: «Клянуся, Петре — сьогодні на Уралі справжнє свято Ртвелі!»", en: "Spinning gracefully in the amber pool of light, Nino beams: \"I swear, Petro—tonight you brought *Rtveli* all the way to the Urals!\"" }
      ],
      cold: ["Ніно зупиняється й кутається в хустку: «Бачу, тобі холодно й нудно. Ходімо».", "Stopping mid-step, Nino pulls her shawl tight: \"I see you're bored. Let's head back.\""]
    },
    {
      char: "nino", venue: "photo_atelier", music: "tender",
      chUk: "ФОТОАТЕЛЬЄ • ЛИСТІВКА ДЛЯ МАМИ В ТБІЛІСІ", chEn: "VINTAGE PHOTO ATELIER • A PORTRAIT FOR TBILISI",
      beats: [
        { pm: ["Ніжна підтримка", "Tender Support"], uk: "У фотоательє Ніно старанно розправляє візерунки своєї бордової грузинської хустки перед намальованими чорноморськими пальмами й бере мене під руку.", en: "Inside the photo atelier Nino carefully smooths the woven patterns of her burgundy Georgian shawl before the painted Black Sea palms and slips her arm through mine." },
        { sp: "nino", mood: ["Лист без слів", "Message Home"], em: "📸", uk: "«Цензура викреслює половину рядків у моїх листах до мами в Тбілісі, Петре... Але фотокартку не викреслиш! Я хочу, щоб мама глянула на наші обличчя й одразу зрозуміла без жодних слів: її доньку тут шанують, бережуть — і поруч із нею стоїть справжній чоловік».", en: "\"Censors black out half the lines in my letters to Mama in Tbilisi, Petro... Yet nobody can black out two smiling eyes! I want Mama to take one look at this portrait and know without a single word that her daughter is safe—standing beside a true gentleman.\"" }
      ],
      promptUk: "Як сфотографуватися з Ніно для її мами?", promptEn: "How do you pose with Nino for her mother's keepsake?",
      c1: ["📸 Лагідно покласти долоню поверх її руки на своєму лікті й дивитися в камеру з теплою, надійною гордістю", "📸 Rest your warm hand gently over hers on your arm & face the lens with steady, protective pride", "Ніно +15💗 | Честь +6", "Nino +15💗 | Dignity +6"], e1: { dignity: 6 },
      c2: ["🍊 Потримати в кадрі дві золоті мандаринки як таємний сонячний привіт Кавказу й замовити копію собі!", "🍊 Hold two bright tangerines in frame as a secret sunny salute to Georgia & order a second print for your own desk!", "Ніно +13💗", "Nino +13💗"],
      c3: ["Відмовитися ставати в кадр: «Не хочу світити обличчям на пошті».", "Refuse to step into the frame: 'I don't want my face going through the mail.'"],
      warm: [
        { sp: "nino", mood: ["Спокій за маму", "Happy Tears"], uk: "Цілуючи краєчок підсохлої сепієвої картки, Ніно шепоче: «Мама сьогодні спатиме спокійно вперше за три роки, Петре».", en: "Pressing the sepia postcard briefly to her lips, Nino whispers: \"The day this arrives, Mama will sleep peacefully for the first night in three years, Petro.\"" }
      ],
      cold: ["Ніно сумно киває й фотографується сама на порожній лавці.", "Nino nods quietly and sits alone on the wide wooden bench for the flash."]
    },
    {
      char: "nino", venue: "chess_park", music: "comedy",
      chUk: "ШАХОВА АЛЬТАНКА • ПОСАГ ЦАРИЦІ ТАМАРИ", chEn: "PARK CHESS GAZEBO • QUEEN TAMAR'S CHESS DOWRY",
      beats: [
        { pm: ["Приємний шок", "Delighted Shock"], uk: "Коли місцевий чемпіон парку зверхньо розставляє фігури перед мініатюрною Ніно, він не підозрює, в яку халепу вскочив: за двадцять ходів Ніно розносить його королівський фланг блискавичною атакою ферзя!", en: "When Zarechny's reigning park champion condescendingly sets up pieces opposite petite Nino, he has zero idea of his doom: in twenty fiery moves her queen tears his kingside to shreds!" },
        { sp: "nino", mood: ["Грузинський азарт!", "Georgian Chess Pride!"], em: "♟️", uk: "«Шах і мат, шановний! — дзвінко сміється Ніно. — Ви що, не знали? У Грузії ще з часів цариці Тамари кожній нареченій у посаг обов'язково давали поему Руставелі \"Витязь у тигровій шкурі\" та різьблені шахи! Мене бабуся в шість років навчила атакувати!»", en: "\"Checkmate, dear sir!\" Nino laughs brightly. \"Didn't anyone tell you? In Georgia since Queen Tamar's twelfth-century golden age, every bride's dowry included two treasures: Shota Rustaveli's epic poem and a carved chess set! Grandmother taught me attacking gambits at age six!\"" }
      ],
      promptUk: "Як відзначити блискучу шахову перемогу Ніно?", promptEn: "How do you celebrate Nino's fierce Georgian checkmate?",
      c1: ["♟️ Зіграти з нею головну партію вечора за гарячим чаєм і щиро захоплюватися її безстрашним стилем!", "♟️ Challenge her to the match of the evening over steaming tea, honoring every bold sacrifice she plays!", "Ніно +14💗 | Честь +5", "Nino +14💗 | Dignity +5"], e1: { dignity: 5 },
      c2: ["📕 Розпитати про бабусині уроки та строфи з «Витязя у тигровій шкурі» під шелест паркових дерев", "📕 Ask her to recite her favorite stanzas of Rustaveli's *Knight in the Panther's Skin* over tea", "Ніно +12💗 | Самвидав +1", "Nino +12💗 | Samizdat +1"], e2: { samizdat: 1 },
      c3: ["Поблажливо сказати, що старий просто неуважно підставив фігуру.", "Dismiss her win by claiming the old man simply blundered."],
      warm: [
        { sp: "nino", mood: ["Горда королева", "Radiant Queen"], uk: "Складаючи білу королеву в скриньку, Ніно хитро підморгує: «З таким королем поруч, як ти, Петре, жодна партія не страшна!»", en: "Tucking the white queen into the velvet box, Nino winks warmly: \"With a king like you beside me, Petro, no board on earth scares me!\"" }
      ],
      cold: ["Ніно ображено зсовує брови: «То був чистий форсований мат у чотири ходи, професоре».", "Nino frowns in quiet sting: \"That was a forced mate in four, Professor.\""]
    },
    {
      char: "nino", venue: "shooting_gallery", music: "comedy",
      chUk: "МІСЬКИЙ ТИР • ГАЗИРОВКА ТА ВОДИ ЛАГІДЗЕ", chEn: "SHOOTING GALLERY • PEAR SODA & LAGIDZE WATERS",
      beats: [
        { pm: ["Сонячний настрій", "Festive Mood"], uk: "Біля тиру та скляного конуса з сиропом Ніно робить ковток шипучої грушевої «Газировки» й аж заплющує очі від дитячих спогадів!", en: "Beside the shooting counter's glass syrup cones, Nino takes one fizzing sip of pear *gazirovka* and closes her eyes in pure childhood nostalgia!" },
        { sp: "nino", mood: ["Смак дитинства!", "Taste of Tbilisi!"], em: "🥤", uk: "«Дюшес! Майже як легендарні фруктові води Митрофана Лагідзе у Тбілісі! Там були кришталеві крани з тархуновим, вершковим і вишневим сиропом, а діти після школи бігли дивитися, як бульбашки танцюють у високих склянках! А ну, батоно Петре, вибий для мене оту бляшану зірочку!»", en: "\"Duchesse pear! Almost like Mitrofan Lagidze's legendary soda parlor in Tbilisi! Crystal taps poured emerald tarragon, cream, and wild-cherry syrups while schoolchildren watched bubbles dance in tall glasses! Come on, Batono Petro—ring that spinning tin star for me!\"" }
      ],
      promptUk: "Як потішити Ніно в тирі біля автомата з сиропом?", promptEn: "How do you delight Nino at the shooting & soda booth?",
      c1: ["🎯 Влучно збити призову зірочку, приколоти їй на бордову хустку й замовити подвійний грушевий сироп!", "🎯 Snipe the spinning prize badge clean, pin it onto her burgundy shawl & order double-syrup pear sodas!", "Ніно +14💗", "Nino +14💗"],
      c2: ["🌿 Пообіцяти, що в лабораторії ви разом зробите справжній зелений сироп із естрагону-тархуну за рецептом Лагідзе!", "🌿 Promise to distill a batch of genuine green tarragon Lagidze-style syrup together in clean lab glassware!", "Ніно +13💗 | Бімба +3%", "Nino +13💗 | Bimba +3%"], e2: { bimba: 3 },
      c3: ["Назвати солодку воду «хімічною підфарбованою водою для дітей».", "Scoff that syrup soda is 'dyed sugar-water for toddlers.'"],
      warm: [
        { sp: "nino", mood: ["Іскриста радість", "Sparkling Laugh"], uk: "Сміючись над шипучими бульбашками з призовою зірочкою на хустці, Ніно цілує мене в щоку: «Найсолодша неділя за всю зиму, Петре!»", en: "Laughing over fizzy bubbles with the prize star pinned to her shawl, Nino kisses my cheek: \"The sweetest Sunday all winter, Petro!\"" }
      ],
      cold: ["Ніно мовчки допиває склянку без посмішки: «А мені хотілося просто трохи свята...»", "Finishing her glass without a smile, Nino murmurs: \"I only wanted five minutes of summer...\""]
    },
    {
      char: "nino", venue: "kalyna_sunset", music: "nich_misiachna",
      chUk: "КАЛИНОВИЙ БЕРЕГ • КАХЕТИНСЬКА КОЛИСКОВА ПІД КАЛИНОЮ", chEn: "KALYNA SHORE • KAKHETIAN LULLABY BENEATH WHITE BLOSSOMS",
      beats: [
        { pm: ["Золота гармонія", "Golden Harmony"], uk: "На дерев'яній лавці під сніжно-білим цвітом калини Ніно розливає гарячий чай у підсклянниках на вишитому рушнику, поки озеро горить бурштином і пурпуром.", en: "On the lakeside bench beneath snowy-white *kalyna* blossoms, Nino pours steaming tea across the embroidered *rushnyk* as amber sunset kindles the still water." },
        { sp: "nino", mood: ["Дві землі в серці", "Two Homelands"], em: "🌸", uk: "«Подивися, як гарно українська калина цвіте над водою, Петре... У нас у Кахетії на заході сонця над Алазанню співають тиху пісню *\"Цінцкаро\"* — біля джерела, де зустрічаються закохані. І сьогодні наші два краї ніби зустрілися на цьому березі».", en: "\"Look how proudly your Ukrainian *kalyna* blooms above the water, Petro... Back in Kakheti when sunset pours over the Alazani, girls by the spring hum *Tsintskaro* where sweethearts meet at dusk. Tonight our two homelands met right on this shore.\"" }
      ],
      promptUk: "Як зустріти сутінки над водою з Ніно?", promptEn: "How do you share twilight over the water with Nino?",
      c1: ["💗 Попросити її заспівати «Цінцкаро» тихо біля твого плеча й вплести білу гілочку калини в її темні кучері", "💗 Ask her to hum *Tsintskaro* softly against your shoulder while tucking a white kalyna sprig into her dark curls", "Ніно +15💗", "Nino +15💗"],
      c2: ["🌅 Мовчки тримати її теплі долоні, проводжаючи останній золотий промінь сонця за соснові гори", "🌅 Hold both her warm hands in tender silence as the last golden ray melts behind the pine ridge", "Ніно +13💗 | Підозра -4%", "Nino +13💗 | Suspicion -4%"], e2: { suspicion: -4 },
      c3: ["Різко підвестися: «Комарі кусають, ходімо в корпус».", "Stand up abruptly: 'Mosquitoes are out, let's go back inside.'"],
      warm: [
        { sp: "nino", mood: ["Ніжна мелодія", "Lullaby Glow"], uk: "Під її тихий оксамитовий спів білі пелюстки калини лягають на золоту гладь озера, а Ніно шепоче: «Тут із тобою мені зовсім не далеко від дому».", en: "To her soft velvet melody white *kalyna* petals drift onto golden water as Nino whispers: \"Sitting here beside you, home doesn't feel far away at all.\"" }
      ],
      cold: ["Ніно мовчки згортає рушник і гасить усмішку: «Ходімо».", "Silently folding the *rushnyk*, Nino lets her smile fade: \"Let's go.\""]
    },

    // =========================================================================
    // 2. ASPIRANT GENA PYATAKOV × 5 CITY & SHORE VENUES
    // =========================================================================
    {
      char: "gena", venue: "dancefloor", music: "jazz",
      chUk: "ТАНЦПЛОЩАДКА • ХЛОПЕЦЬ ЗА ЧАВУННОЮ ОГОРОЖЕЮ", chEn: "PARK DANCE PAVILION • BEYOND THE ORPHANAGE FENCE",
      beats: [
        { pm: ["Делікатне розуміння", "Gentle Empathy"], uk: "Біля освітленої гірляндами танцплощадки Гена раптом зупиняється за три кроки до дощок, ховаючи руки в кишені й шаріючись до кінчиків вух.", en: "Three paces shy of the fairy-lit wooden pavilion, Gena stops dead in his tracks—shoving both hands into his coat pockets as his ears turn bright crimson." },
        { sp: "gena", mood: ["Болюча щирість", "Raw Confession"], em: "🕯️", uk: "«Я... не вмію танцювати, Петре. Зовсім. У нашому дитбудинку №7 танців не вчили — у червні ми лазили на стару акацію за чавунною огорожею міського парку й дивилися здалеку, як танцюють випускники звичайних шкіл у білих сорочках... Я тоді клявся собі, що мені це не потрібно, бо я матиму інтеграли».", en: "\"I... don't know how to dance, Petro. Not one step. Children's Home No. 7 didn't teach waltzes—every June we climbed an acacia tree outside the park's iron fence to watch regular high-school graduates dance in white shirts... Back then I swore I didn't care because I had calculus.\"" }
      ],
      promptUk: "Як відповісти Гені на краю освітленої танцплощадки?", promptEn: "How do you answer Gena beside the glowing dance pavilion?",
      c1: ["💗 Тепло подати йому руку під тінню старих лип: «Сьогодні ніяких огорож немає, Гено. Просто слухай музику й довірся мені».", "💗 Offer your hand warmly beneath the quiet lindens: 'No iron fences tonight, Gena. Just listen to the waltz and follow my step.'", "Гена +16💗 | Честь +6", "Gena +16💗 | Dignity +6"], e1: { dignity: 6 },
      c2: ["🎶 Спокійно показати йому простий тритактовий крок вальсу як красиву геометричну фігуру без жодного поспіху", "🎶 Quietly teach him the simple three-beat box step like an easy geometric rhythm away from the crowd", "Гена +13💗", "Gena +13💗"],
      c3: ["Змахнути рукою: «Ну не вмієш — то не будемо ганьбитися».", "Wave dismissively: 'If you can't dance, let's not embarrass ourselves.'"],
      warm: [
        { sp: "gena", mood: ["Перший вальс у житті", "First Real Waltz"], uk: "Спершу він дивиться під ноги, а за хвилину підіймає на мене сяючі зелені очі й рухається в такт музиці: «Ми всередині парку, Петре... І це в тисячу разів краще, ніж я бачив із тієї акації».", en: "For four measures he stares at our boots—then lifts shining olive-green eyes to mine as the rhythm clicks: \"We're inside the lights, Petro... And it's a thousand times better than watching from that acacia tree.\"" }
      ],
      cold: ["Гена опускає очі в сніг біля перил: «Так. Звісно. Не будемо ганьбитися».", "Gena drops his gaze to the trampled snow outside the railing: \"Right. Wouldn't want to embarrass you.\""]
    },
    {
      char: "gena", venue: "photo_atelier", music: "tender",
      chUk: "ФОТОАТЕЛЬЄ • ПЕРШИЙ ПОРТРЕТ ПОЗА АНКЕТОЮ", chEn: "VINTAGE PHOTO ATELIER • FIRST PHOTO OUTSIDE A DOSSIER",
      beats: [
        { pm: ["Глибоке розчулення", "Quiet Emotion"], uk: "Коли магнієвий спалах гасне й старий фотограф простягає нам іще вологу сепієву картку на тлі намальованого моря, пальці Гени раптом помітно тремтять.", en: "After the magnesium flash fades and the elderly photographer hands over the damp sepia print before painted Black Sea waves, Gena's fingers tremble visibly." },
        { sp: "gena", mood: ["Клубок у горлі", "Lump in His Throat"], em: "📸", uk: "Він вдивляється в картку так, наче бачить диво: «Знаєш, Петре... за всі мої двадцять три роки в мене була лише одна фотографія — сірий квадратик три на чотири в дитбудинківській довідці з казенним штампом упоперек щоки. Це... перший раз у житті, коли я на знімку усміхаюся — і стою не сам».", en: "He stares at the card as though witnessing a miracle: \"Do you realize, Petro... in twenty-three years on earth, the only photograph of me ever taken was a grey three-by-four centimeter ID square with an orphanage stamp inked across my cheek. This is... the first picture in my life where I'm smiling—and not standing alone.\"" }
      ],
      promptUk: "Що зробити з цим першим у житті Гени справжнім портретом?", promptEn: "How do you honor Gena's first true photograph?",
      c1: ["📸 Замовити для нього шкіряну рамку-книжечку і підписати на звороті: «Гені — моїй гордості й близькій людині. Петро».", "📸 Buy a pocket leather frame for him & inscribe the reverse: 'To Gena—my pride and dearest companion. Petro.'", "Гена +16💗 | Честь +6", "Gena +16💗 | Dignity +6"], e1: { dignity: 6 },
      c2: ["✨ Попросити майстра надрукувати другий примірник і покласти його у власну нагрудну кишеню на його очах", "✨ Order a duplicate print on the spot & tuck it carefully into your own breast pocket right before his eyes", "Гена +14💗", "Gena +14💗"],
      c3: ["Недбало згорнути фото й сунути між робочі папери.", "Shove the damp print carelessly among scrap notes."],
      warm: [
        { sp: "gena", mood: ["Сльози щастя", "Shining Eyes"], uk: "Гена бережно ховає рамку у внутрішню кишеню светра біля самого серця: «Тепер у мене є доказ, що я справді жив і був щасливий, Петре».", en: "Tucking the leather frame inside his burgundy sweater over his heart, Gena whispers: \"Now I hold proof I truly lived—and was loved, Petro.\"" }
      ],
      cold: ["Гена мовчки розгладжує зім'ятий кутик фотокартки пальцями й ховає її сам.", "Silently smoothing the creased corner of the card, Gena slips it away without a word."]
    },
    {
      char: "gena", venue: "chess_park", music: "lab",
      chUk: "ШАХОВА АЛЬТАНКА • УРОК ТЕРПІННЯ СТАРОГО СТОЛЯРА", chEn: "PARK CHESS GAZEBO • THE OLD CARPENTER'S ENDGAME",
      beats: [
        { pm: ["Мудре спостереження", "Patient Eye"], uk: "В альтанці гарячий Гена намагається розгромити в бліц сімдесятирічного міського столяра за десять ходів — б'є по кнопці годинника, жене ферзя вперед... і раптом потрапляє у тиху, бездоганну позиційну блокаду старого майстра!", en: "In the park gazebo fiery Gena tries crushing a seventy-year-old retired carpenter in ten blitz moves—slamming the clock plunger, charging his queen forward... straight into the old artisan's quiet positional blockade!" },
        { sp: "gena", mood: ["Чесне визнання!", "Humble Grin!"], em: "♟️", uk: "Мить Гена червоніє — але замість давньої образи раптом простягає старому руку й щиро питає: «Дідусю, покажіть, як ви закрили діагональ на восьмому ході! Красиво ж як!» Старий столяр розцвітає й наливає нам обом чаю зі свого термоса.", en: "For two seconds Gena flushes—then instead of bristling, he reaches across the board with a genuine smile: \"Grandfather, show me how you sealed that bishop diagonal on move eight! That was pure art!\" Beaming, the old carpenter pours steaming tea for all three of us." }
      ],
      promptUk: "Як підтримати цю нову зрілість Гени в альтанці?", promptEn: "How do you celebrate Gena's newfound grace?",
      c1: ["♟️ Розібрати разом із ним та старим майстром тонкий ендшпіль і з гордістю сказати Гені, як сильно він виріс", "♟️ Analyze the subtle pawn endgame together over tea & tell Gena quietly afterward how proud you are of the man he's becoming", "Гена +15💗 | Бімба +4%", "Gena +15💗 | Bimba +4%"], e1: { bimba: 4 },
      c2: ["☕ Зіграти з Геною в парі «консультаційну партію» проти місцевих ветеранів у теплій дружній атмосфері", "☕ Team up side-by-side with Gena for a joyful consultation match against the gazebo regulars", "Гена +13💗 | Честь +5", "Gena +13💗 | Dignity +5"], e2: { dignity: 5 },
      c3: ["Підколоти його: «Ну от, навіть пенсіонеру програв».", "Needle him coldly: 'Couldn't even beat a retiree, huh?'"],
      warm: [
        { sp: "gena", mood: ["Тепла гордість", "Quiet Maturity"], uk: "Дорогою з парку Гена усміхається спокійно й світло: «Коли не боїшся програти, виявляється, вчишся вдвічі швидше. Це твоя школа, Петре».", en: "Walking down the snowy path, Gena smiles with quiet warmth: \"Turns out when you aren't terrified of losing, you learn twice as much. That's your school, Petro.\"" }
      ],
      cold: ["Гена знічується й замовкає, знову ховаючись у свою шкаралупу.", "Gena winces and falls silent, retreating back inside his defensive shell."]
    },
    {
      char: "gena", venue: "shooting_gallery", music: "comedy",
      chUk: "МІСЬКИЙ ТИР • БЛЯШАНА РАКЕТА ЦІОЛКОВСЬКОГО", chEn: "SHOOTING GALLERY • THE TIN ROCKET PRIZE",
      beats: [
        { pm: ["Ніжна усмішка", "Fond Smile"], uk: "У міському тирі Гена, закусивши губу від старанності, витрачає три підходи поспіль на одну-єдину мішень у верхньому кутку — бо за неї дають маленьку сріблясту бляшану ракету в дусі креслень Ціолковського!", en: "At Zarechny's shooting booth Gena bites his lower lip in fierce concentration across three straight rounds aimed at one tricky corner target—determined to win a tiny silver tin rocket shaped straight out of Tsiolkovsky's sketches!" },
        { sp: "gena", mood: ["Вуха горять!", "Scarlet Determination!"], em: "🎯", uk: "На останній кульці він враховує поправку на вітер — *ДЗЕНЬ!* — і переможно кладе маленьку срібну ракету переді мною біля склянки грушевої газировки: «Це... тобі на стіл, Петре. Бо після війни ми з тобою будемо будувати не бомби для генералів, а реактори для кораблів до зірок!»", en: "On his very last pellet he nails the windage—*CLANG!*—and proudly sets the little silver tin rocket beside my glass of pear *gazirovka*: \"It's... for your desk, Petro. Because after this war ends, you and I aren't building bombs for generals—we're building propulsion cores to reach the stars!\"" }
      ],
      promptUk: "Як прийняти срібну ракету від Гени?", promptEn: "How do you receive Gena's hard-won tin rocket?",
      c1: ["🚀 Поставити ракету біля серця в нагрудну кишеню й виграти для нього у відповідь значок зірки за подвійною газировкою!", "🚀 Tuck the rocket proudly into your breast pocket & win a brass star badge for him over frosty pear sodas!", "Гена +15💗", "Gena +15💗"],
      c2: ["✨ Цокнутися склянками з сиропом за ваш майбутній мирний космічний інститут після війни!", "✨ Clink fizzing pear-soda glasses to the peaceful spaceflight institute you'll build together after victory!", "Гена +13💗 | Бімба +4%", "Gena +13💗 | Bimba +4%"], e2: { bimba: 4 },
      c3: ["Посміятися, що він витратив купу талонів на дитячу бляшанку.", "Mock him for wasting ration coins on a cheap tin toy."],
      warm: [
        { sp: "gena", mood: ["Мрійник із зірками в очах", "Starry-Eyed Joy"], uk: "Гена сяє так яскраво над склянкою шипучої води, що здається молодшим і щасливішим на п'ять років: «До зірок, Петре! Разом!»", en: "Beaming over his fizzing glass, Gena looks five years lighter and infinitely happy: \"To the stars, Petro—together!\"" }
      ],
      cold: ["Гена червоніє від сорому й мовчки ховає бляшану ракету до власної кишені.", "Flushing with embarrassment, Gena quietly pockets the little tin rocket himself."]
    },
    {
      char: "gena", venue: "kalyna_sunset", music: "nich_misiachna",
      chUk: "КАЛИНОВИЙ БЕРЕГ • ЦІННІСТЬ БЕЗ ЖОДНОЇ ТЕОРЕМИ", chEn: "KALYNA SHORE • WORTHY BEYOND EQUATIONS",
      beats: [
        { pm: ["Золота тиша", "Golden Stillness"], uk: "Під білими мереживними китицями калини на березі призахідного озера Гена кладе свій списаний зошит на вишитий рушник і вперше за день навіть не торкається олівця.", en: "Beneath snowy-white lacy *kalyna* boughs beside the sunset lake, Gena sets his worn equation notebook down on the embroidered *rushnyk* and doesn't reach for his pencil once." },
        { sp: "gena", mood: ["Тихе прозріння", "Quiet Epiphany"], em: "🌸", uk: "Дивлячись, як білі пелюстки пливуть у золотій воді, він тихо каже: «Усе життя я вірив, що мене можна терпіти поруч лише тоді, коли я розв'язую складні задачі. А тут, під калиною з тобою, я мовчу вже пів години, нічого не доводжу — і вперше відчуваю, що маю право просто бути коханим і живим».", en: "Watching white petals drift across molten gold ripples, he speaks softly: \"My whole life I believed people would only keep me around so long as I solved hard problems faster than anyone else. Sitting under this *kalyna* beside you for half an hour proving nothing at all... for the first time I feel worthy simply of existing and being loved.\"" }
      ],
      promptUk: "Як відповісти Гені під весняним заходом сонця?", promptEn: "What do you say to Gena beneath the blossoming kalyna?",
      c1: ["💗 Ніжно переплести свої пальці з його рукою: «Я люблю тебе не за твої теореми, Гено — а за твоє живе, сміливе серце».", "💗 Lace your fingers gently through his: 'I don't cherish you for theorems, Gena—I cherish you for your brave, living heart.'", "Гена +16💗 | Честь +6", "Gena +16💗 | Dignity +6"], e1: { dignity: 6 },
      c2: ["🌅 Налити йому гарячого чаю й мовчки спертися плечем до плеча, проводжаючи сонце за сосни", "🌅 Pour steaming tea & lean shoulder-to-shoulder in peaceful silence as sunset melts into the water", "Гена +13💗 | Підозра -4%", "Gena +13💗 | Suspicion -4%"], e2: { suspicion: -4 },
      c3: ["Запитати, чи він уже доробив таблицю перерізів на понеділок.", "Interrupt the silence by asking if he finished Monday's cross-section tables."],
      warm: [
        { sp: "gena", mood: ["Глибокий мир", "Complete Peace"], uk: "Гена тихо притуляється щокою до мого плеча під білим цвітом калини, і вечірнє озеро віддзеркалює перші зорі.", en: "Resting his cheek softly against my shoulder under the white *kalyna* blossoms, Gena breathes easy as the first stars kindle across the lake." }
      ],
      cold: ["Гена здригається, розкриває зошит і похмуро береться за олівець: «Зараз дороблю, професоре».", "Flinching slightly, Gena pulls his notebook back onto his knees: \"I'll finish the table right now, Professor.\""]
    }
  ].forEach(regVenueDate);
})();
