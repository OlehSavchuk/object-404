(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);
  Object.assign(window.STORY_SCENES, {
    event_theater_national_dress: {
      chapter: () => L("Тиждень 17 — Підпільний вечір в «Оксамитовому льосі»", "Week 17 — Underground Gala at 'The Velvet Cellar'"),
      bg: "noir_bar",
      cg: "cg_theater_backstage_dress",
      music: "jazz",
      note: "national_dress_gala",
      clearStage: true,
      effects: { suspicion: 20 },
      onEnter: (st) => {
        st.flags = st.flags || {};
        st.flags.theaterNationalDressDone = true;
      },
      lines: () => [
        {
          sfx: "stamp",
          text: L(
            "Під іржавою вивіскою «ЗАЧИНЕНО НА САНТЕХНІЧНУ ДЕЗІНФЕКЦІЮ» в глухому провулку ховаються важкі дубові двері підпільного бару «Оксамитовий льох». Відкритий показ автентичного національного строю таврують як «буржуазний націоналізм»: навіть попри хабар Клави коньяком і панчохами, нічний збір у заборонених вишиванках і строях під носом у стукачів одразу підіймає **Підозру НКВС на +20%**!",
            "Beneath a crooked alley placard reading 'CLOSED FOR PLUMBING FUMIGATION' hides the heavy oak door of the brick speakeasy 'The Velvet Cellar.' Open displays of authentic national dress are branded 'bourgeois nationalism': even with Klava's cognac-and-nylons bribe, slipping ten specialists in banned attire past town informants spikes **NKVD Suspicion by +20%**!"
          )
        },
        {
          speaker: "klava",
          stage: { center: { char: "klava", expr: "smile" } },
          text: L(
            "Проходьте тихіше, мої дорогі змовники, засув надійний, а свічки й патефон сьогодні лише для своїх! За оксамитовою завісою наші валізи нарешті дихають волею, якої цей режим боїться дужче за динаміт.",
            "Step softly, my darling conspirators—the iron bolt is drawn, and the candles and gramophone play only for us tonight! Behind that velvet curtain our trunks finally breathe a freedom this regime fears more than dynamite."
          )
        },
        {
          clearStage: true,
          text: L(
            "За лаштунками у теплому мерехтінні свічок Петро поправляє червоно-чорну вишиванку з центральним орнаментом, туго підперезану тканою крайкою. Поруч Софія світиться тихою гідністю в полтавській вишиванці, оксамитовій керсетці, картатій плахті, червоному кораловому намисті та квітчастому вінку.",
            "Backstage in the warm candlelight, Petro straightens his center-embroidered red-and-black vyshyvanka bound snugly with a woven krayka sash. Beside him, Sofiya glows with quiet grace in a Poltava vyshyvanka, velvet kersetka, woven plakhta, red coral namysto, and floral vinok wreath."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Бабусине коралове намисто й полтавську плахту я провезла крізь три обшуки в подвійному дні креслярського тубуса. Коли торкаєшся цих ниток поруч із твоєю вишиванкою, Петре, здається, ніби ми знову вдома над Ворсклою.",
            "I smuggled my grandmother's coral namysto and Poltava plakhta past three inspections inside the false bottom of a drafting tube. Touching these threads beside your vyshyvanka, Petro, makes it feel as though we are home above the Vorskla again."
          )
        },
        {
          text: L(
            "Біля цегляної стіни майор Валерія повільно знімає темно-графітову шинель і кашкет НКВС, вішаючи їх на кований гак у тіні. Обернувшись, вона вражає всіх високим російським кокошником, гаптованим річковими перлами, та золотистим парчевим сарафаном — строєм, виразно відмінним від українського.",
            "By the brick wall, Major Valeria unbuckles her dark charcoal-black NKVD greatcoat and cap, hanging both on a wrought-iron hook in the shadows. Turning around, she stuns the room in an heirloom pearl-trimmed arched Russian kokoshnik headdress and gold-brocade sarafan, unmistakably distinct from the Ukrainian attire."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Не дивіться так, полковнику — цей перловий кокошник і парчевий сарафан належали моїй вологодській бабусі ще до революції. Сьогодні ввечері форма залишиться на гаку, а тут стоїть просто жінка, яка пам'ятає своє коріння.",
            "Do not stare so, Colonel—this pearl kokoshnik and brocade sarafan belonged to my Vologda grandmother long before the Revolution. Tonight the uniform stays on that wall hook, and only a woman who remembers her roots stands here."
          )
        },
        {
          speaker: "darya",
          text: L(
            "А я сьогодні ввечері ваш кавалер, товаришко майор! Погляньте: чоловіча синя російська косоворотка з косим коміром набік, кручений пояс із китицями й високі чоботи — жоден гусар не поведе вас краще!",
            "Tonight I'm your cavalier, Major! Look at this dashing male-cut blue Russian kosovorotka with its asymmetric side-buttoned collar, tasseled cord belt, and tall boots—no hussar could lead you better!"
          )
        },
        {
          speaker: "nino",
          text: L(
            "У Тбілісі казали, що бордова оксамитова картулі каба тримає поставу краще за будь-який статут. Тільки мереживне біле манділі все норовить зісковзнути з кучерів, коли я кружляю!",
            "In Tbilisi they said a burgundy velvet kartuli kaba holds one's posture prouder than any military code. Only this sheer white lace mandili keeps trying to slip off my curls whenever I spin!"
          )
        },
        {
          speaker: "marta",
          text: L(
            "Мій празький богемський крой ще пахне маминою лавандою — накрохмалені мереживні рукави, червоні стрічки й вишитий фартушок. Хто б подумав, що чеська фізикиня танцюватиме польку посеред уральського підземелля?",
            "My Prague Bohemian kroj still carries my mother's lavender—starched lace sleeves, scarlet ribbons, and an embroidered apron. Who would have guessed a Czech physicist would dance a polka deep inside a Ural cellar?"
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Цей шовковий панджабі та дхоті кольору слонової кістки із золотою каймою припливли зі мною ще з Калькутти. У бенгальських домах такий одяг вдягають на свято поезії, коли душа відмовляється носити клітку.",
            "This ivory-and-gold silk panjabi-dhoti sailed with me all the way from Calcutta years ago. In Bengali homes we wear such cloth on nights of poetry, when the soul refuses to wear a cage."
          )
        },
        {
          speaker: "lev",
          text: L(
            "Клава роздобула собі святкову одеську вишиту блузу й шовкову шаль із торочками, а Гені позичила лляну вишиту сорочку. Залишилося тільки настроїти цю стару скрипку так, щоб цегляні склепіння заплакали від ніжності.",
            "Klava dressed in her festive Odesite embroidered blouse and fringed silk shawl, and lent Gena a fine embroidered linen sorochka. All that remains is tuning this bruised old violin until these brick vaults weep with tenderness."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "До виходу під свічки «Оксамитового льоху» лишається п'ятнадцять хвилин, і в кожному кутку за лаштунками кипить тиха метушня. Комусь варто допомогти із застібками, складками чи струнами перед першим акордом.",
            "Fifteen minutes remain before we step under the candles of The Velvet Cellar, and quiet bustle fills every corner backstage. Someone could use a steady pair of hands with clasps, pleats, or violin strings before the first chord."
          )
        }
      ],
      choicePrompt: () => L("Кому допомогти за лаштунками перед виходом на сцену?", "Whom will you help backstage before taking the stage?"),
      choices: () => [
        {
          label: L("Допомогти Валерії застебнути перловий кокошник і парчевий сарафан", "Help Valeria fasten her pearl kokoshnik and gold-brocade sarafan"),
          effects: { affection: { valeria: 3 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.theaterHelper = "valeria"; },
          next: "theater_backstage_help"
        },
        {
          label: L("Допомогти Ніно підколоти мереживне манділі до її картулі каба", "Help Nino pin the sheer lace mandili to her burgundy kartuli kaba"),
          effects: { affection: { nino: 3 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.theaterHelper = "nino"; },
          next: "theater_backstage_help"
        },
        {
          label: L("Допомогти Марті зав'язати богемські стрічки її празького крою", "Help Marta lace the Bohemian ribbons of her Prague kroj"),
          effects: { affection: { marta: 3 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.theaterHelper = "marta"; },
          next: "theater_backstage_help"
        },
        {
          label: L("Допомогти доктору Раджешу закласти складки шовкового панджабі-дхоті", "Help Dr. Rajesh pleat and pin his ivory-and-gold silk panjabi-dhoti"),
          effects: { affection: { rajesh: 3 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.theaterHelper = "rajesh"; },
          next: "theater_backstage_help"
        },
        {
          label: L("Допомогти професору Леву й Гені настроїти скрипку перед виступом", "Help Prof. Lev Berger and Gena tune the old violin and calm their nerves"),
          effects: { affection: { gena: 3 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.theaterHelper = "lev_gena"; },
          next: "theater_backstage_help"
        }
      ]
    },

    theater_backstage_help: {
      bg: "noir_bar",
      cg: "cg_theater_backstage_dress",
      music: "bukovyna_hearth",
      clearStage: true,
      lines: (st) => {
        const h = (st && st.flags && st.flags.theaterHelper) || "valeria";
        if (h === "nino") {
          return [
            {
              text: L(
                "Петро підходить до трюмо в кутку, де Ніно тримає у губах дві срібні шпильки й намагається вгамувати неслухняну вуаль манділі. Її бордова оксамитова картулі каба переливається в полум'ї свічки, мов стигле кахетинське вино.",
                "Petro steps beside the corner mirror where Nino holds two silver pins between her lips while wrestling her airy lace mandili. Her burgundy velvet kartuli kaba shimmers in the candle flame like aged Kakhetian wine."
              )
            },
            {
              speaker: "nino",
              text: L(
                "О, Петре, ти якраз вчасно — мої пальці розв'язують диференціальні рівняння швидше, ніж слухаються цього мережива! Потримай, будь ласка, край вуалі біля скроні, щоб я не вколола себе перед виходом.",
                "Oh, Petro, right on time—my fingers solve differential equations far faster than they obey this lace! Hold the veil edge near my temple, please, before I prick myself right before curtain."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Тримаю обережно, панно Ніно; срібна застібка тут тонка, мов ювелірна робота старих тифліських майстрів. Червоно-чорний візерунок моєї вишиванки й бордовий оксамит твоєї сукні дивовижно пасують одне одному.",
                "Holding it steady, Miss Nino; this silver clasp is delicate as old Tiflis goldsmith work. The red-and-black embroidery of my vyshyvanka and the deep burgundy velvet of your gown complement each other wonderfully."
              )
            },
            {
              speaker: "nino",
              text: L(
                "Це мамина весільна шпилька з Кутаїсі, єдина річ, яку не забрали під час нічного обшуку тридцять сьомого року. У грузинському танці картулі чоловік навіть не сміє торкнутися подолу партнерки — уся розмова ведеться лише очима.",
                "This was my mother's wedding pin from Kutaisi, the sole keepsake spared during the night raid of thirty-seven. In the Georgian Kartuli dance a partner may not even brush the woman's hem—the entire conversation happens through the eyes."
              )
            },
            {
              text: L(
                "Коли Петро акуратно фіксує срібну шпильку в її темних кучерях, Ніно підіймає погляд у дзеркалі й раптом червоніє. Відстань між його долонею та її щокою вимірюється одним теплим подихом.",
                "As Petro secures the silver pin delicately into her dark curls, Nino lifts her gaze in the mirror and flushes warm rose. The space between his palm and her cheek narrows to a single quiet breath."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Тоді обіцяю дивитися уважно, бо відвести очі від такої князівни сьогодні ввечері все одно неможливо. Манділі лежить рівно й легко, мов хмаринка над Казбеком.",
                "Then I promise to watch closely, because looking away from such a princess tonight would be impossible anyway. Your mandili rests straight and light as morning mist above Mount Kazbek."
              )
            },
            {
              speaker: "nino",
              text: L(
                "Ти небезпечний лестун у цій козацькій вишиванці, полковнику Болбочан, у мене аж серце збилося з ритму танцю! Зате тепер я вийду на сцену так, наче за спиною стоять усі гори Сакартвело.",
                "You are a dangerous flatterer in that Cossack vyshyvanka, Colonel Bolbochan—you nearly knocked my pulse off the dance rhythm! Yet now I shall step onstage feeling every mountain of Sakartvelo standing proud behind me."
              )
            },
            {
              text: L(
                "Ніно легенько торкається кінчиками пальців його вишитого рукава на знак подяки. З-за оксамитової завіси вже лунає тихий поклик Лева до початку вечора.",
                "Nino brushes her fingertips lightly against his embroidered cuff in wordless gratitude. Beyond the heavy velvet drape, Lev's soft tap signals that the performance is ready to begin."
              )
            }
          ];
        }
        if (h === "marta") {
          return [
            {
              text: L(
                "Біля ящика з реквізитом тендітна Марта крутиться навшпиньках, силкуючись рівно зав'язати червоні шовкові стрічки на спині свого празького крою. Пишні мереживні рукави й вишитий маками фартушок роблять її схожою на весняну квітку над Влтавою.",
                "Beside a prop crate, petite Marta twists on tiptoe trying to tie the scarlet silk ribbons evenly behind her Prague kroj. Billowing lace sleeves and a poppy-embroidered apron make her look like springtime above the Vltava."
              )
            },
            {
              speaker: "marta",
              text: L(
                "Проклята геометрія симетрії — лівий бантик постійно виходить коротшим за правий на три сантиметри! Петре, врятуй чеську науку, будь ласка, бо Клава вже махає мені з-за куліс.",
                "Confounded symmetry geometry—the left bow keeps coming out three centimeters shorter than the right! Petro, rescue Czech physics, please, before Klava waves me onstage crooked."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Дозвольте інженеру-полковнику перевірити вузол за всіма правилами празької точності, панно Марто. Яка тонка ручна вишивка на корсеті — кожна пелюстка викладена шовком.",
                "Allow an engineering colonel to calibrate the bow to strict Prague tolerances, Miss Marta. What exquisite hand-stitching on this bodice—every petal is laid in fine silk thread."
              )
            },
            {
              speaker: "marta",
              text: L(
                "Ми з мамою вишивали його до студентського свята в Карловому університеті за місяць до того, як у Прагу ввійшли танки. Відтоді змінилися дві імперії й три табори, а цей клаптик дому я берегла біля серця.",
                "My mother and I embroidered it for the Charles University spring festival a month before tanks rolled into Prague. Two empires and three camps have passed since, yet I kept this small piece of home folded near my heart."
              )
            },
            {
              text: L(
                "Петро дбайливо вирівнює червоні стрічки на її вузькій талії, зав'язуючи бездоганний подвійний бант. Марта затримує подих, відчуваючи тепло його впевнених рук крізь тонке полотно.",
                "Petro aligns the scarlet ribbons carefully at her narrow waist, tying an immaculate double bow. Marta holds her breath, feeling the steadying warmth of his hands through the fine linen."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Тепер обидва крила банта рівні до міліметра, і Карлів університет міг би пишатися своєю випускницею. У темряві цього підземелля твій чеський стрій світиться яскравіше за будь-яку люстру.",
                "Both ribbon wings now match to the millimeter, and Charles University would be proud of its alumna. In the gloom of this underground cellar, your Bohemian kroj shines brighter than any chandelier."
              )
            },
            {
              speaker: "marta",
              text: L(
                "Дякую, Петре... у твоїй червоно-чорній вишиванці ти сам виглядаєш як герой із давніх слов'янських балад. Якщо раптом зіб'юся з кроку в польці, дивитимуся на тебе для сміливості!",
                "Thank you, Petro... in that red-and-black vyshyvanka you look straight out of an old Slavic ballad yourself. If my feet falter during the polka turn, I'll look to you for courage!"
              )
            },
            {
              text: L(
                "Марта поправляє окуляри з чарівним рум'янцем на щоках і радо крутиться, перевіряючи легкий розліт спідниці. За завісою стихають голоси — час виходити до свічок.",
                "Adjusting her glasses with a charming blush, Marta gives one delighted spin to test the flare of her embroidered skirt. Beyond the curtain voices hush—it is time to step into the candlelight."
              )
            }
          ];
        }
        if (h === "rajesh") {
          return [
            {
              text: L(
                "У тихому ніші біля цегляної арки доктор Раджеш старанно закладає віялові складки свого шовкового дхоті кольору слонової кістки. Від тканини з тонкою золотою вишивкою віє теплим ароматом сандалу й далекого океану.",
                "In a quiet brick alcove, Dr. Rajesh methodically folds the fan-like pleats of his ivory silk dhoti. Warm notes of sandalwood and distant ocean air rise from the gold-bordered weave."
              )
            },
            {
              speaker: "rajesh",
              text: L(
                "Уральські пальці за зиму трохи відвикли від калькуттського шовку, друже Петре! Підтримаєш верхній край панджабі біля плеча, поки я закріплю центральну складку за поясом?",
                "Ural winter fingers grow a touch rusty with Calcutta silk, my friend Petro! Would you steady the shoulder hem of my panjabi while I tuck the center pleat cleanly at the waist?"
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "З великою честю, Раджеше — ця золота нитка на комірі нагадує сонячне проміння серед нашої північної зими. Дивовижно, як дві різні традиції, українська й бенгальська, говорять однією мовою гідності.",
                "With honor, Rajesh—this gold embroidery along your collar looks like captured sunlight amid our northern winter. Remarkable how two distant traditions, Ukrainian and Bengali, speak the very same language of dignity."
              )
            },
            {
              speaker: "rajesh",
              text: L(
                "У Бенгалії ми теж знаємо, що таке імперія, яка намагається переконати народ соромитися власного вбрання й рідного слова. Коли мій дід одягав білий кхаді й читав Тагора при свічках, це була тиха революція духу.",
                "In Bengal we too know what it means when an empire teaches a people to feel ashamed of their own cloth and mother tongue. When my grandfather wore spun khadi and read Tagore by oil lamp, it was a quiet revolution of the spirit."
              )
            },
            {
              text: L(
                "Петро розправляє шовкову спинку панджабі, допомагаючи Раджешу застебнути мініатюрні латунні ґудзики на комірі-стійці. У м'якому світлі лампи постать індійського фізика набирає шляхетного, майже царственого спокою.",
                "Petro smooths the silk back of the panjabi and helps Rajesh fasten the tiny filigree brass buttons at the mandarin collar. Under the amber lamp, the Bengali physicist radiates noble, unhurried serenity."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Складки лягли бездоганно, докторе, а твій Тагор сьогодні прозвучить під цими склепіннями в унісон із нашим Шевченком. Жодна цензура не здатна заарештувати вірш, який люди несуть у пам'яті.",
                "Every pleat hangs flawlessly, Doctor, and tonight your Tagore will echo beneath these vaults in harmony with our Shevchenko. No censor on earth can arrest a poem carried alive inside human memory."
              )
            },
            {
              speaker: "rajesh",
              text: L(
                "Твоя червоно-чорна вишиванка каже те саме без жодного перекладу, полковнику: червоне — це любов, а чорне — земля, яка нас тримає. Складімо руки в намасте за нашу маленьку республіку вільних сердець.",
                "Your red-and-black vyshyvanka declares the same truth without translation, Colonel: red for love, and black for the earth sustaining us. Let us fold hands in namaste for our small underground republic of free hearts."
              )
            },
            {
              text: L(
                "Двоє чоловіків обмінюються теплим уклоном, відчуваючи мовчазне братерство поверх кордонів і континентів. Перша нота скрипки за оксамитом кличе всіх на імпровізовану сцену.",
                "Both men share a warm bow, bound by quiet brotherhood across borders and continents. Beyond the velvet drape, the first silver violin note summons everyone toward the makeshift stage."
              )
            }
          ];
        }
        if (h === "lev_gena") {
          return [
            {
              text: L(
                "На перевернутих винних бочках у кутку професор Лев Бергер натирає каніфоллю старий смичок, а Гена блідий смикає комір позиченої вишитої лляної сорочки. Пальці молодого радиста тремтять над грифом гітари від хвилювання.",
                "Seated on upturned wine casks in the corner, Professor Lev Berger rosins a worn bow while pale Gena tugs the collar of his borrowed embroidered linen sorochka. The young radio engineer's fingers tremble nervously above his guitar frets."
              )
            },
            {
              speaker: "gena",
              text: L(
                "Петре Миколайовичу, я осцилограф під напругою паяю спокійніше, ніж виходжу грати перед усіма дівчатами й майором у кокошнику! А раптом у мене зірветься акорд просто посеред карпатської мелодії?",
                "Petro Mykolayovych, I solder live high-voltage oscilloscopes more calmly than playing before everyone—especially the Major in a kokoshnik! What if my chord slips right in the middle of the Carpathian melody?"
              )
            },
            {
              speaker: "lev",
              text: L(
                "Чуєш, Петре, хлопець боїться живої музики дужче за трибунал! Подай мені, будь ласка, камертон зі столу й скажи цьому віртуозу, що фальшива нота від щирого серця краща за німу покірність.",
                "Hear that, Petro—the boy fears live music worse than a tribunal! Hand me that tuning fork from the crate and remind our young virtuoso that an honest trembling note beats silent obedience any day."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Тримай камертон, професоре, а ти, Гено, дихай рівніше — ця білорусько-українська лляна сорочка сидить на тобі як влита. Ми тут не перед екзаменаційною комісією, а серед людей, яким потрібне тепло вашої музики.",
                "Here is the tuning fork, Professor—and breathe steady, Gena, that embroidered linen sorochka suits you splendidly. We aren't facing a state board tonight, only friends starving for the warmth of your music."
              )
            },
            {
              text: L(
                "Петро легенько вдаряє камертоном об край дубової бочки й прикладає його до деки скрипки, ловлячи чисте срібне «ля». Лев мружить очі з лагідною усмішкою, підкручуючи кілок, поки Гена підлаштовує басову струну.",
                "Petro taps the tuning fork lightly against the oak cask rim and touches its base to the violin belly, waking a pure silver A. Lev squints with a gentle smile as he turns the peg while Gena matches his bass string."
              )
            },
            {
              speaker: "lev",
              text: L(
                "Востаннє я грав такий нігун і коломийку ще у Вітебську й Чернівцях, коли були живі мої брати. Дякую тобі, полковнику, що сьогодні ці мелодії знову мають кому звучати.",
                "The last time I played such a nigun blended with a kolomyika was back in Vitebsk and Chernivtsi when my brothers still lived. Thank you, Colonel, for giving those melodies living ears to reach tonight."
              )
            },
            {
              speaker: "gena",
              text: L(
                "Звучить чисто, як кварцовий резонатор... здається, страх відпустив, Петре, коли ти став поруч! Ходімо, професоре Леве, дамо цьому підвалу такого жару, щоб аж свічки танцювали!",
                "Pure as a crystal resonator... my stage fright melted the moment you stood beside me, Petro! Come on, Professor Lev, let's fill this cellar with enough warmth to make the candle flames dance!"
              )
            },
            {
              text: L(
                "Гена вдячно тисне Петрову долоню впевненими пальцями музиканта, і його очі вперше за вечір світяться відвагою. Лев підіймає скрипку до підборіддя, ступаючи першим до променя світла на сцені.",
                "Gena clasps Petro's hand with steady musician's fingers, his eyes shining with fresh courage at last. Lev tucks the antique violin beneath his chin and steps first toward the amber stage light."
              )
            }
          ];
        }
        return [
          {
            text: L(
              "У напівтіні біля цегляної арки, де на кованому гаку самотньо висить темна шинель НКВС, Валерія стоїть перед вузьким люстерком. Вона обережно притримує високий перловий кокошник, намагаючись намацати верхню шовкову зав'язку золотистого парчевого сарафана.",
              "In the half-shadow near the iron hook where her dark NKVD greatcoat hangs forgotten, Valeria stands before a narrow mirror. She steadies her arched pearl kokoshnik with one hand while reaching awkwardly for the upper silk clasp of her gold-brocade sarafan."
            )
          },
          {
            speaker: "valeria",
            text: L(
              "Дар'я побігла перевіряти двері, а ця старовинна застібка на потилиці створена явно не для самотності... Полковнику Болбочан, якщо ваші руки не зайняті, допоможіть мені закріпити стрічку під перлами.",
              "Darya went to check the alley latch, and this antique clasp behind the neck was clearly not designed for solitude... Colonel Bolbochan, if your hands are free, help me secure the ribbon beneath the pearls."
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              "З радістю, Валеріє — тобто пані Валеріє, бо без погонів перед цим золотим сарафаном військові звання втрачають сенс. Річкові перли на твоєму кокошнику мерехтять при свічках, наче північні зорі над чистою водою.",
              "Gladly, Valeria—for without epaulets before this gold sarafan, military ranks lose all authority. The river pearls along your arched kokoshnik catch the candlelight like northern stars above clear water."
            )
          },
          {
            text: L(
              "Петро стає позаду неї й обережно зав'язує парчеву стрічку, ледь торкаючись теплої шкіри біля відкритої шиї. У дзеркалі видно разючий і прекрасний контраст: його українська червоно-чорна вишиванка поруч із її стародавнім російським кокошником і сарафаном.",
              "Stepping gently behind her, Petro ties the brocade ribbon, his fingertips barely brushing the warm nape of her neck. The mirror frames a striking cultural contrast: his Ukrainian red-and-black vyshyvanka standing peacefully beside her heirloom Russian kokoshnik and sarafan."
            )
          },
          {
            speaker: "valeria",
            text: L(
              "Бабуся співала мені вологодські колискові в цьому вбранні на Різдво, поки нам не наказали забути все старе й одягти сіре сукно. Я боялася, що ви з Софією побачите у мені лише наглядачку навіть сьогодні.",
              "My grandmother sang Vologda lullabies in this dress at Christmas before everyone was ordered to forget the past and wear gray wool. I feared you and Sofiya would look at me tonight and still see only a warden."
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              "Імперії крадуть і нівечать культури, Валеріє, але жива пісня й бабусині перли не винні в злочинах мундирів. Поки та чорна шинель висить на стіні, ти тут — рівна серед вільних людей, які шанують власну пам'ять.",
              "Empires twist and trample cultures, Valeria, yet living songs and a grandmother's pearls bear no blame for the crimes of uniforms. So long as that dark greatcoat stays on the wall hook, you stand here an equal among free souls honoring true memory."
            )
          },
          {
            speaker: "valeria",
            text: L(
              "Ти вмієш сказати два речення так, Петре, що крига, яку я носила роками, тріскає без жодного пострілу... Стрічка тримається ідеально — не відходь надто далеко, коли почнеться концерт.",
              "You have a way of speaking two sentences, Petro, that cracks armor I have worn for years without a single shot... The clasp holds perfectly—do not drift too far once the music begins."
            )
          },
          {
            text: L(
              "На щоках суворої майорки розквітає рідкісний м'який рум'янець, а її пальці на мить затримуються поверх Петрової долоні на її плечі. За оксамитовою завісою стихає гомін — сцена чекає.",
              "A rare soft blush warms Valeria's cheeks as her fingers linger for one heartbeat atop Petro's hand at her shoulder. Beyond the velvet curtain the murmur quiets—the stage awaits."
            )
          }
        ];
      },
      next: "theater_stage_performance"
    },

    theater_stage_performance: {
      bg: "noir_bar",
      cg: "cg_theater_national_dress_ensemble",
      music: "carpathian_bloom",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "Свічки вздовж цегляних склепінь «Оксамитового льоху» пригасають, залишаючи тепле бурштинове коло світла на дощатій сцені. Стара скрипка професора Лева Бергера виводить першу тремтливу срібну ноту, в яку вплітається м'який перебір Геніної гітари.",
            "Candles along the vaulted brick arches of The Velvet Cellar dim, leaving a warm amber halo across the timber stage. Professor Lev Berger's antique violin draws one trembling silver note, soon braided with Gena's gentle guitar arpeggios."
          )
        },
        {
          speaker: "lev",
          text: L(
            "Нехай цей вечір не запишуть у жоден казенний протокол, друзі, зате його запам'ятають ці старі камені й наші серця! Музика починається там, де закінчується страх!",
            "No state protocol will ever record tonight, my friends, yet these old bricks and our hearts shall remember every measure! Music begins right where fear ends!"
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "У світло виходять Петро в червоно-чорній вишиванці з крайкою та Софія у полтавській плахті, керсетці, кораловому намисті й вінку: «Наша дума, наша пісня не вмре, не загине... От де, люде, наша слава, слава України!»",
            "Stepping into the glow—Petro in red-and-black vyshyvanka and krayka beside Sofiya in Poltava plakhta, kersetka, coral namysto, and vinok—Sofiya recites Shevchenko: 'Our thought, our song shall neither die nor perish... There, good people, lies our glory!'"
          )
        },
        {
          music: "verkhovyno",
          speaker: "bolbochan",
          text: L(
            "Їхні голоси зливаються у високій українській пісні про далекі гори й весняні води, а біля арки Тарас Чумак і Остап підхоплюють глибокий оксамитовий бурдон. Навіть дим у залі завмирає, слухаючи живий подих України за тисячі верст від Дніпра.",
            "Their voices entwine in a soaring Ukrainian folk duet of distant peaks and thawing rivers while Taras Chumak and Ostap hum a resonant baritone drone by the archway. Even the candle smoke stills, listening to Ukraine breathe thousands of miles from the Dnipro."
          )
        },
        {
          speaker: "darya",
          text: L(
            "Далі на сцену випливає Валерія в перловому кокошнику й золотому сарафані, а Дар'я в синій чоловічій косоворотці хвацько цокає підборами: «Дозвольте тур старовинного хороводу, боярине!» — і веде майорку так галантно, що та щиро розсміялася.",
            "Next Valeria glides forth in her pearl kokoshnik and gold sarafan as Darya clicks tall boots in her blue male-cut kosovorotka: 'Permit this cavalier one northern round-dance, my lady!'—leading so gallantly that the stern Major laughs aloud."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Під легкий ритм бубна Ніно виходить у бордовій картулі каба й мереживному манділі, пливучи сценою, мов лебідка над гірським озером. Її руки креслять у повітрі горді грузинські лінії, сповнені тихого вогню й ніжності.",
            "To a soft tambourine pulse, Nino glides out in her burgundy kartuli kaba and sheer lace mandili like a swan skimming mountain water. Her outstretched arms trace proud Georgian arcs filled with quiet fire and grace."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Марта підхоплює естафету жвавою богемською полькою зі старої Праги, розкручуючи мереживні спідниці свого крою, наче червоні маки. Вона раптом підхоплює під руку зніяковілого Гену в лляній сорочці, і той несподівано легко витримує вихор танцю!",
            "Marta answers with a spirited Bohemian polka straight out of old Prague, her embroidered kroj skirts flaring like scarlet poppies. Laughing, she hooks shy Gena by his linen-sleeved elbow, and he matches her whirling steps with surprising agility!"
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Коли танець стихає, доктор Раджеш у шовковому панджабі-дхоті співуче читає бенгальський гімн Рабіндраната Тагора й перекладає тихим баритоном: «Туди, де розум не знає страху і голова піднята високо — у те небо свободи пробуди мій край!»",
            "As the dance settles, Dr. Rajesh stands luminous in his ivory-and-gold panjabi-dhoti, chanting Rabindranath Tagore's Bengali verse before translating softly: 'Where the mind is without fear and the head is held high—into that heaven of freedom, let my country awake!'"
          )
        },
        {
          speaker: "klava",
          text: L(
            "Клава скидає на плечі шовкову шаль із торочками поверх святкової вишитої блузи й заводить лукаве одеське танго з Молдаванки! Весь підвал відбиває такт долонями, сміючись крізь сльози ностальгії за Чорним морем.",
            "Klava sweeps her fringed silk shawl across her festive embroidered blouse and launches into a wry, bittersweet Moldavanka sea-tango! Soon the entire brick cellar claps time, laughing through homesick tears for the Black Sea breeze."
          )
        },
        {
          text: L(
            "У фінальному колі сходяться разом українські вишиванки й плахта, російський кокошник і косоворотка, грузинська картулі каба, чеський крой, одеська шаль та бенгальський панджабі. Під склепіннями таємного бару народжується те, чого не терпить жоден тиран: братерство нескорених культур.",
            "For the grand finale circle, Ukrainian vyshyvanky and plakhta join hands with Russian kokoshnik and kosovorotka, Georgian kartuli kaba, Czech kroj, Odesite shawl, and Bengali panjabi. Under the secret cellar vaults blooms what no tyrant endures: a fellowship of unbowed cultures."
          )
        },
        {
          text: L(
            "Останній флажолет Левової скрипки розчиняється у трепетній тиші, перш ніж підвал вибухає приглушеними оваціями й дзвоном келихів. Клава пускає на патефоні оксамитовий нічний джаз і розносить по ложах домашнє вишневе вино.",
            "Lev's closing violin harmonic dissolves into breathless silence before the cellar erupts in hushed applause and clinking glasses. Klava sets velvet late-night jazz spinning on the muted gramophone and passes trays of homemade cherry wine toward the booths."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "У напівтемних оксамитових ложах на балконі мерехтять окремі свічки, даруючи рідкісну годину для щирої розмови віч-на-віч. Вісім пар очей тепло шукають Петра крізь золотавий серпанок вечора.",
            "Along the upper gallery, deep velvet booths glow with single candles, offering one rare unguarded hour for quiet conversation a deux. Across the amber haze, eight pairs of eyes linger warmly on Petro."
          )
        }
      ],
      choicePrompt: () => L("Кого запросити до затишної оксамитової ложі на розмову тет-а-тет?", "Whom will you invite to a candlelit velvet booth for a private encore?"),
      choices: () => [
        {
          label: L("Запросити Валерію в її перловому кокошнику й золотому сарафані", "Invite Valeria in her heirloom pearl kokoshnik and gold sarafan"),
          effects: { affection: { valeria: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.theaterEncorePartner = "valeria"; },
          next: "theater_balcony_encore"
        },
        {
          label: L("Запросити Софію у полтавському вінку й кораловому намисті", "Invite Sofiya in her Poltava vinok wreath and red coral namysto"),
          effects: { affection: { sofiya: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.theaterEncorePartner = "sofiya"; },
          next: "theater_balcony_encore"
        },
        {
          label: L("Запросити Дар'ю в її хвацькій синій косоворотці «кавалера»", "Invite Darya in her dashing blue cavalier kosovorotka"),
          effects: { affection: { darya: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.theaterEncorePartner = "darya"; },
          next: "theater_balcony_encore"
        },
        {
          label: L("Запросити Марту в її мереживному празькому крої", "Invite Marta in her lace-trimmed Prague Bohemian kroj"),
          effects: { affection: { marta: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.theaterEncorePartner = "marta"; },
          next: "theater_balcony_encore"
        },
        {
          label: L("Запросити Клаву в одеській вишитій блузі та шовковій шалі", "Invite Klava in her festive Odesite blouse and fringed silk shawl"),
          effects: { affection: { klava: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.theaterEncorePartner = "klava"; },
          next: "theater_balcony_encore"
        },
        {
          label: L("Запросити Ніно в бордовій оксамитовій картулі каба", "Invite Nino in her burgundy velvet Georgian kartuli kaba"),
          effects: { affection: { nino: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.theaterEncorePartner = "nino"; },
          next: "theater_balcony_encore"
        },
        {
          label: L("Запросити Гену з гітарою у вишитій лляній сорочці", "Invite Gena with his guitar in his embroidered linen sorochka"),
          effects: { affection: { gena: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.theaterEncorePartner = "gena"; },
          next: "theater_balcony_encore"
        },
        {
          label: L("Запросити доктора Раджеша в шовковому бенгальському панджабі", "Invite Dr. Rajesh in his ivory-and-gold silk Bengali panjabi"),
          effects: { affection: { rajesh: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.theaterEncorePartner = "rajesh"; },
          next: "theater_balcony_encore"
        }
      ]
    },

    theater_balcony_encore: {
      bg: "noir_bar",
      music: "jazz",
      clearStage: true,
      lines: (st) => {
        const p = (st && st.flags && st.flags.theaterEncorePartner) || "sofiya";
        if (p === "valeria") {
          return [
            {
              text: L(
                "У далекій оксамитовій ложі на антресолях мерехтить єдина воскова свічка, відбиваючись у річкових перлах Валеріїного кокошника. Її темно-графітова шинель НКВС лишилася далеко внизу на стінному гаку, наче чужа скинута тінь.",
                "In a secluded upper velvet booth, a single wax candle flickers across the river pearls of Valeria's arched kokoshnik. Her charcoal-black NKVD greatcoat remains far below on the brick wall hook like a shed shadow belonging to someone else."
              )
            },
            {
              speaker: "valeria",
              text: L(
                "Коли Дар'я повела мене в хороводі на сцені, я вперше за десять років забула, що за кожним моїм кроком хтось може писати рапорт. Налий мені ковток того вишневого вина, Петре — сьогодні я не при виконанні.",
                "When Darya spun me into that northern round-dance onstage, I forgot for the first time in ten years that someone might file a report on my every step. Pour me a sip of that cherry wine, Petro—tonight I am off duty."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "За твою вологодську бабусю і за жінку в золотому парчевому сарафані, яка вміє так світло сміятися. Тобі личить ця тиша без металу на плечах, Валеріє.",
                "To your Vologda grandmother, and to the woman in the gold-brocade sarafan whose laughter lit up the whole cellar. Quiet candlelight without cold metal on your shoulders becomes you, Valeria."
              )
            },
            {
              speaker: "valeria",
              text: L(
                "Знаєш, чому режим так люто ненавидить і твою червоно-чорну вишиванку, і мій старовинний кокошник? Бо людина, яка пам'ятає пісні свого роду, має совість старшу за будь-який партійний наказ.",
                "Do you know why the regime despises both your red-and-black vyshyvanka and my heirloom kokoshnik so fiercely? Because anyone who remembers the songs of their ancestors carries a conscience older than any Party decree."
              )
            },
            {
              text: L(
                "Келихи тихо дзвенять над маленьким дубовим столиком, а приглушений саксофон унизу тягне повільну нічну мелодію. Валерія трохи нахиляється вперед, і золоті нитки її рукава торкаються вишитого манжета Петра.",
                "Crystal rims chime softly over the small oak table while a muted saxophone down below breathes a slow midnight melody. Valeria leans slightly closer, the gold brocade of her sleeve brushing Petro's embroidered cuff."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Завтра вранці нам обом доведеться знову грати свої ролі за колючим дротом Об'єкта 404. Але тепер, коли ти хмуритимеш брови над звітами, я знатиму, яке живе серце ховається за тією бронею.",
                "Tomorrow morning we both return to our assigned masks behind the barbed wire of Object 404. Yet whenever you furrow your brow over lab dossiers now, I shall know what a living heart beats behind that armor."
              )
            },
            {
              speaker: "valeria",
              text: L(
                "Тільки спробуй виказати цю таємницю хоч одним поглядом на ранковій перевірці, полковнику — особисто викличу на допит без свідків. І... дякую, що покликав у цю ложу саме мене.",
                "Betray that secret with even one knowing glance at morning roll call, Colonel, and I shall summon you for private questioning myself. And... thank you for inviting me to this booth tonight."
              )
            },
            {
              text: L(
                "Під столом її теплі пальці на кілька довгих секунд переплітаються з долонею Петра, перш ніж свічка догоряє до воскового денця. Ніч у підпільному барі залишає між ними спільну таємницю, теплішу за весну.",
                "Beneath the table edge her warm fingers entwine with Petro's palm for several unhurried heartbeats before the candle burns low. The underground gala leaves between them a shared secret warmer than approaching spring."
              )
            }
          ];
        }
        if (p === "darya") {
          return [
            {
              text: L(
                "Дар'я розвалюється на оксамитовому дивані ложі з хвацькою грацією гусара, розстебнувши верхній боковий ґудзик синьої російської косоворотки. Китиці її крученого пояса погойдуються в такт повільному патефонному джазу.",
                "Darya stretches out along the velvet banquette with the rakish ease of a hussar, unfastening the top side button of her blue Russian kosovorotka. The silk tassels of her cord belt sway gently in time with the slow gramophone jazz."
              )
            },
            {
              speaker: "darya",
              text: L(
                "Ха, бачив обличчя майорки, коли я підхопила її в танці? Клянуся, товаришу полковнику, мені так сподобалося бути кавалером у цій косоворотці й чоботях, що хоч не знімай!",
                "Ha, did you see the Major's face when I swept her around the stage? I swear, Comrade Colonel, playing the dashing cavalier in this blue kosovorotka and tall boots suits me so well I may never take them off!"
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Найкращий кавалер усього Уралу, Дар'є, без жодних сумнівів — половина залу зітхала за кожним твоїм поворотом. Тільки дозволь сьогодні хоч у ложі мені налити вина тобі, а не навпаки.",
                "Finest cavalier in the entire Urals, Darya, beyond dispute—half the room sighed at every boot-click turn. Only let me be the one pouring your cherry wine up here in the booth tonight."
              )
            },
            {
              speaker: "darya",
              text: L(
                "Оце вже серйозна заявка, Петре Миколайовичу! Батько-коваль на Дону носив точно таку святкову синю косоворотку на Великдень і садив мене, малу, собі на плечі дивитися на річку.",
                "Now that is a bold counter-offer, Petro Mykolayovych! My blacksmith father wore a festive blue kosovorotka just like this at Easter and hoisted little me onto his shoulders to watch the river ice break."
              )
            },
            {
              text: L(
                "Веселий блиск в очах високої сержантки пом'якшується теплом давнього дитячого спогаду у відблисках свічки. Вона торкається келихом Петрового келиха без жодної бравади, щиро й відкрито.",
                "The playful bravado in the tall sergeant's eyes softens into tender childhood memory within the candle glow. She clinks her glass quietly against Petro's without a shred of bluster, honest and unguarded."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Твій батько пишався б твоєю силою й тим, що ти не загубила доброго серця навіть на такій службі. Поруч із тобою завжди відчуваєш надійне плече, Дар'є.",
                "Your father would be proud of your strength—and prouder still that you never lost your kind heart in uniform. Standing beside you always feels like having steady steel at one's shoulder, Darya."
              )
            },
            {
              speaker: "darya",
              text: L(
                "Ой, обережніше з такими словами, полковнику, бо грізний кавалер візьме й розчервоніється як школярка! Між нами кажучи, твоя червоно-чорна вишиванка сьогодні зводила мене з розуму весь концерт.",
                "Careful with words like those, Colonel, or your fierce cavalier might blush crimson right here in the booth! Truth be told, that red-and-black vyshyvanka of yours kept distracting me through the entire performance."
              )
            },
            {
              text: L(
                "Дар'я тепло стискає його плече своєю сильною долонею і раптом присувається зовсім близько, ділячись тишею нічного джазу. У мерехтінні свічки її усмішка стає напрочуд ніжною.",
                "Darya squeezes his shoulder warmly with her strong hand, shifting close against him as the midnight jazz drifts upward. In the waning candlelight her grin melts into rare, disarming tenderness."
              )
            }
          ];
        }
        if (p === "marta") {
          return [
            {
              stage: { center: { char: "marta", expr: "smile" } },
              text: L(
                "Марта обережно розправляє мереживний фартушок свого празького богемського крою на оксамитовому сидінні ложі. Від швидкої польки її щоки досі пашіють рум'янцем, а за скельцями окулярів танцюють вогники свічки.",
                "Marta smooths the embroidered apron of her Prague Bohemian kroj carefully across the velvet booth cushion. Her cheeks still glow rosy from the brisk polka, and twin candle flames dance behind her spectacles."
              )
            },
            {
              speaker: "marta",
              text: L(
                "Мої ноги ще гудуть від польки, Петре, наче ми щойно пробігли всіма бруківками Малої Страни в Празі! Скуштуй це вишневе вино — воно майже як моравське домашнє, яким частував мій дідусь.",
                "My feet are still humming from that polka, Petro, as if we had danced across every cobblestone of Mala Strana in Prague! Taste this cherry wine—it's almost like the homemade Moravian vintage my grandfather poured."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "За вільну Прагу й за сміливу дівчину, яка зберегла свій чеський крой крізь усі бурі війни, Марто. Коли ти кружляла на сцені, весь похмурий Урал відступив кудись за обрій.",
                "To free Prague, and to the brave physicist who carried her Bohemian kroj safely through every storm of war, Marta. While you spun across that stage, the grim Ural winter vanished beyond the horizon."
              )
            },
            {
              speaker: "marta",
              stage: { center: { char: "marta", expr: "blush" } },
              text: L(
                "Коли вас із Софією слухаєш у вишиванках, розумієш, як схожі наші народи у своїй впертій любові до дому. У лабораторії ми рахуємо холодні нейтрони, а тут я знову згадала, заради чого взагалі варто жити.",
                "Listening to you and Sofiya sing in your vyshyvanky made me realize how alike our peoples are in stubborn love for home. All week we calculate cold neutrons, yet tonight reminded me why life itself is worth defending."
              )
            },
            {
              text: L(
                "Марта знімає окуляри, протираючи їх краєм мереживної хустинки, і довірливо спирається скронею об Петрове плече. Червоні стрічки її крою м'яко переплітаються з червоно-чорним узором його рукава.",
                "Removing her spectacles to polish them with a lace kerchief corner, Marta rests her temple trustingly against Petro's shoulder. Scarlet ribbons from her kroj mingle softly against the red-and-black stitching of his sleeve."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Колись ми обов'язково пройдемося вечірнім Карловим мостом без конвою й перепусток, я тобі обіцяю. А ти покажеш мені ту кав'ярню біля університету, про яку розповідала.",
                "Someday we shall walk across Charles Bridge at dusk without passes or armed escorts, Marta—you have my word. And you can show me that tiny university cafe you always speak of."
              )
            },
            {
              speaker: "marta",
              text: L(
                "Ловлю на слові інженера-полковника: з тебе празький трдельник із корицею, а з мене — найкращий вид на Влтаву! Тільки не пускай мою руку, поки грає ця платівка.",
                "I hold the engineering colonel to that promise: cinnamon trdelnik is on you, and the finest view over the Vltava is on me! Just don't let go of my hand before this record finishes spinning."
              )
            },
            {
              clearStage: true,
              text: L(
                "Маленька долоня Марти затишно ховається в руці Петра під тихий шепіт саксофона з нижнього залу. Свічка догорає, бережучи їхню празько-київську мрію серед уральської ночі.",
                "Marta's small hand nestles securely inside Petro's palm to the hush of the saxophone drifting from below. The candle gutters gently, guarding their shared Prague-and-Kyiv dream deep in the Ural night."
              )
            }
          ];
        }
        if (p === "klava") {
          return [
            {
              stage: { center: { char: "klava", expr: "smile" } },
              text: L(
                "Клава граційно опускається на оксамит найкращої кутової ложі, кутаючись у шовкову одеську шаль із довгими торочками. На столику з'являється прихована нею кришталева карафка справжнього південного мускату.",
                "Klava sinks gracefully onto the plush corner banquette, drawing her long-fringed Odesite silk shawl around her embroidered blouse. From beneath the velvet drape she produces a hidden crystal decanter of genuine southern Muscat."
              )
            },
            {
              speaker: "klava",
              text: L(
                "Для гостей було вишневе, а для головного кавалера мого підпільного кабаре — крапля контрабандного сонця з-під самої Одеси! Скажи чесно, Петрику, правда ж моя афера з «сантехнічною дезінфекцією» вдалася на славу?",
                "Cherry wine for the crowd, darling, but for the leading gentleman of my secret cabaret—a drop of contraband sunshine straight from Odesa! Admit it, Petryk, my 'plumbing fumigation' caper turned out magnificently, didn't it?"
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Це був шедевр конспірації й людяності, Клаво — ти подарувала десятку вигнанців цілий вечір справжньої свободи. А твоє одеське танго на сцені змусило б аплодувати навіть Утьосова.",
                "It was a masterpiece of tradecraft and heart, Klava—you gifted a dozen exiles an entire evening of real freedom. And your Moldavanka tango onstage would have brought Utyosov himself to his feet."
              )
            },
            {
              speaker: "klava",
              stage: { center: { char: "klava", expr: "blush" } },
              text: L(
                "Ох, не кажи про Одесу таким оксамитовим голосом, бо я розмажу туш і втрачу репутацію залізної королеви чорного ринку. Цю вишиту блузу й шаль мені подарувала тітка Соня на Дерибасівській за тиждень до евакуації...",
                "Oh, don't speak of Odesa in that velvet baritone or I'll smudge my mascara and ruin my iron black-market reputation. Aunt Sonya gifted me this embroidered blouse and shawl on Deribasivska Street one week before evacuation..."
              )
            },
            {
              text: L(
                "За іронічною усмішкою Клави раптом проступає тиха втома жінки, яка завжди дбає про всіх інших і рідко дозволяє комусь подбати про неї. Петро м'яко накриває її пальці на ніжці кришталевого келиха.",
                "Behind Klava's teasing smile flickers the quiet weariness of a woman who shields everyone else yet rarely lets anyone shelter her. Petro gently covers her fingers resting along the crystal stem."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Сьогодні ти вже всіх нагодувала, прикрила й зігріла, Клаво — тепер просто відпочинь і дозволь побути поруч із тобою. У цій шалі ти не королева дефіциту, а найчарівніша жінка з берегів Чорного моря.",
                "Tonight you sheltered, fed, and guarded everyone in this cellar, Klava—now rest and let someone take care of you for once. In that silk shawl you aren't a contraband queen, just the loveliest woman from the Black Sea shore."
              )
            },
            {
              speaker: "klava",
              text: L(
                "Отакої... один український полковник у вишиванці зумів обеззброїти Клаву без жодного рубля й пароля. Підсунься ближче, Петре, бо в цих уральських підвалах гріють тільки правильні обійми.",
                "Well now... one Ukrainian colonel in a vyshyvanka just disarmed Klava without spending a single ruble or password. Slide closer, Petro, because down in Ural cellars only the right embrace keeps the chill away."
              )
            },
            {
              clearStage: true,
              text: L(
                "Шовкові торочки її шалі м'яко лягають на Петрове плече, а в повітрі змішуються солодкий мускат, парфуми й повільний джаз. Коли свічка гасне, Клава вперше за довгі місяці усміхається без жодної захисної маски.",
                "Silk fringes of her shawl drape across Petro's shoulder as sweet Muscat, warm perfume, and slow jazz mingle in the dim booth. As the candle winks out, Klava smiles for the first time in months without a single mask."
              )
            }
          ];
        }
        if (p === "nino") {
          return [
            {
              stage: { center: { char: "nino", expr: "smile" } },
              text: L(
                "Ніно відкидає назад прозоре мереживне манділі, сідаючи навпроти Петра в оксамитовій ложі, де її бордова картулі каба мерехтить у світлі свічки. Її темні очі досі світяться гордим вогнем грузинського танцю.",
                "Nino folds back her sheer lace mandili as she settles into the velvet booth, her burgundy kartuli kaba glowing richly by candlelight. Her dark eyes still sparkle with the proud fire of her Georgian dance."
              )
            },
            {
              speaker: "nino",
              text: L(
                "У Грузії за святковим столом тамада ніколи не п'є мовчки — кожен келих має бути маленькою поемою, Петре. Тож піднімімо це вино за два краї, де гори й степи співають багатоголоссям!",
                "At a Georgian feast table the tamada never drinks in silence—every glass must carry a small poem, Petro. So let us raise this wine to two homelands where mountains and steppes sing in polyphony!"
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Гаумарджос, князівно Ніно — за твої руки в танці картулі, від яких у всього залу перехопило подих. Я дивився з краю сцени й думав, що навіть Шота Руставелі знайшов би для тебе окрему строфу.",
                "Gaumarjos, Princess Nino—to your graceful hands in the Kartuli dance that stole the breath of the entire room. Watching from the wings, I thought Shota Rustaveli himself would have dedicated a stanza to you."
              )
            },
            {
              speaker: "nino",
              stage: { center: { char: "nino", expr: "blush" } },
              text: L(
                "Порівнювати математика з героїнею Руставелі — це вже небезпечна поезія, полковнику! Коли ти співав з Софією українську пісню, мені здалося, ніби я чую вечірній вітер у виноградниках Алазані.",
                "Comparing a mathematician to a heroine of Rustaveli is dangerously potent poetry, Colonel! While you sang that Ukrainian ballad onstage, I could almost hear evening wind rustling through Alazani vineyards."
              )
            },
            {
              text: L(
                "Ніно простягає долоню через вузький столик, з цікавістю проводячи пальцем по рельєфному червоно-чорному хрестику на рукаві Петрової вишиванки. Її дотик легкий і теплий, наче сонячний промінь на камені.",
                "Reaching across the narrow table, Nino traces one finger curiously along the raised red-and-black cross-stitch of Petro's vyshyvanka cuff. Her touch lands light and warm as autumn sun on mountain stone."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Мама вишивала цей оберіг на довгу дорогу, щоб людина не згубила себе в чужих снігах. Здається, він спрацював, раз привів мене сьогодні у цю ложу до тебе.",
                "My mother stitched that pattern as a traveler's talisman so one wouldn't lose oneself among foreign snows. I think it worked, considering it led me up to this booth beside you tonight."
              )
            },
            {
              speaker: "nino",
              text: L(
                "Тоді бережи його міцно, Петре, а коли скінчиться наша неволя, поїдемо спершу до твого Києва, а потім до мого Тбілісі. Моя тітка спече хачапурі й перевірить, чи гідний український полковник грузинських тостів!",
                "Guard it well then, Petro—and when our captivity ends, we shall travel first to your Kyiv and straight after to my Tbilisi. My aunt will bake khachapuri and test whether a Ukrainian colonel can keep pace with Georgian toasts!"
              )
            },
            {
              clearStage: true,
              text: L(
                "Тихий сміх Ніно вплітається в оксамитові акорди нічного патефона, поки їхні пальці залишаються сплетеними над столиком. У маленькому підвалі серед зими розквітає тепле кавказько-українське літо.",
                "Nino's soft laughter braids into the velvet chords of the midnight gramophone while their fingers stay intertwined across the table. Deep inside a winter cellar blooms a warm Caucasian-and-Ukrainian summer."
              )
            }
          ];
        }
        if (p === "gena") {
          return [
            {
              stage: { center: { char: "gena", expr: "smile" } },
              text: L(
                "Гена обережно притуляє гітару до оксамитової спинки дивана в ложі, все ще розчулений після оплесків залу. Вишита лляна сорочка надала зазвичай сором'язливому радистові несподіваної відкритої шляхетності.",
                "Gena leans his guitar carefully against the velvet booth cushion, still glowing from the cellar's warm ovation. The borrowed embroidered linen sorochka lends the usually bashful radio engineer a quiet, open nobility."
              )
            },
            {
              speaker: "gena",
              text: L(
                "Я досі не вірю, що не збився на жодному такті і навіть станцював польку з Мартою на очах у всіх! Коли я бачив зі сцени твою червоно-чорну вишиванку, Петре, хвилювання зникало саме собою.",
                "I still can't believe I never missed a single bar—and even survived dancing a polka onstage before everyone! Every time I caught sight of your red-and-black vyshyvanka from the stage, Petro, my panic simply vanished."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Бо ти грав по-справжньому, Гено, так що навіть суворі охоронці біля дверей заслухалися твоєю гітарою. За музиканта й інженера, без чиїх рук і серця наш загін давно б занімів.",
                "Because you played from the soul, Gena—even the stony guards by the door leaned in listening to your strings. Here is to the musician and engineer without whose hands and heart our whole circle would go mute."
              )
            },
            {
              speaker: "gena",
              stage: { center: { char: "gena", expr: "blush" } },
              text: L(
                "У Гомелі мама теж вишивала такі білі з червоним коміри на свята, поки наш дім не згорів у сорок першому... Я думав, що вже ніколи не відчую тієї домашньої тиші, аж поки ти не запросив мене сюди сьогодні.",
                "Back in Homel my mother embroidered red-on-white linen collars just like this for holidays before our house burned in forty-one... I thought that feeling of home was lost forever until you invited me up here tonight."
              )
            },
            {
              text: L(
                "Гена опускає погляд на тремтливий вогник свічки у келиху, і його голос стає тихим і гранично щирим. Петро тепло кладе руку на плече хлопця, відчуваючи, як той довірливо прихиляється ближче.",
                "Gena lowers his eyes to the candle flame reflected in his wineglass, his voice turning quiet and disarmingly sincere. Petro rests a steady hand across Gena's shoulder, feeling him lean closer in unspoken trust."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Дім — це не лише стіни, Гено, це люди, поруч із якими не треба ховати ні свою пісню, ні свої думки. Поки ми тримаємося разом, ти більше ніколи не будеш сиротою серед чужих снігів.",
                "Home isn't merely four walls, Gena—it is the people beside whom you never have to hide your song or your heart. So long as we hold fast together, you will never stand alone in foreign snows again."
              )
            },
            {
              speaker: "gena",
              text: L(
                "Ти завжди знаєш, як налаштувати людину на чисту хвилю без перешкод, Петре... Дозволь я заграю зовсім тихо, піцикато, одну стару мелодію — тільки для нас двох у цій ложі.",
                "You always know how to tune a soul onto a clear wavelength free of static, Petro... Let me play one old nighttime melody fingerstyle—quietly, exclusively for the two of us in this booth."
              )
            },
            {
              clearStage: true,
              text: L(
                "М'які срібні перебори гітари зливаються з далеким диханням патефона, огортаючи ложу затишним спокоєм. Коли остання струна стихає, два плеча у вишитих сорочках ще довго торкаються в теплій півтемряві.",
                "Delicate silver guitar notes blend with the distant gramophone sigh, wrapping the velvet alcove in deep peace. Long after the last string fades, two embroidered shoulders rest side by side in the warm half-dark."
              )
            }
          ];
        }
        if (p === "rajesh") {
          return [
            {
              stage: { center: { char: "rajesh", expr: "smile" } },
              text: L(
                "У затишній ніші верхньої ложі шовковий панджабі доктора Раджеша відливає теплим золотом у мерехтінні свічки. Замість вина він наливає у дві порцелянові піали запашний чорний чай із кардамоном із маленького термоса.",
                "Within the quiet upper velvet alcove, Dr. Rajesh's ivory silk panjabi catches warm gold from the flickering taper. Instead of wine, he pours fragrant cardamom black tea from a pocket flask into two porcelain cups."
              )
            },
            {
              speaker: "rajesh",
              text: L(
                "Клава дозволила мені заварити на кухні справжній дарджилінг зі спеціями — найкращий напій для розмов після поезії, Петре. Коли ти читав Шевченка зі сцени, кожне слово звучало як удар дзвона за волю.",
                "Klava let me steep authentic spiced Darjeeling in the back kitchen—the finest elixir for midnight conversation after poetry, Petro. When you and Sofiya spoke Shevchenko onstage, every syllable rang like a temple bell for liberty."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "А твій Тагор про розум без страху влучив у саме серце кожного, хто живе під наглядом цього режиму, Раджеше. Дивно й прекрасно пити бенгальський чай у вишиванці посеред уральського підземелля.",
                "And your Tagore hymn—'where the mind is without fear'—struck straight to the core of everyone living under surveillance here, Rajesh. Drinking spiced Bengali tea in a Ukrainian vyshyvanka beneath the Urals feels quietly miraculous."
              )
            },
            {
              speaker: "rajesh",
              stage: { center: { char: "rajesh", expr: "blush" } },
              text: L(
                "У Калькутті на терасах над Хуглі ми часто сиділи так у білих панджабі до півночі, сперечаючись про кванти й зорі. Сьогодні вперше за роки на чужині я не почуваюся самотнім мандрівником на краю світу.",
                "On Calcutta rooftops overlooking the Hooghly we often sat in white panjabis past midnight debating quanta and stars. Tonight, for the first time in years abroad, I no longer feel like a solitary exile at the edge of the earth."
              )
            },
            {
              text: L(
                "Тепла пара кардамону підіймається між ними, а лагідний погляд темних очей Раджеша затримується на обличчі Петра з глибокою ніжністю. Коли їхні пальці зустрічаються на гарячій порцеляні, ніхто не поспішає відвести руку.",
                "Fragrant cardamom steam curls between them as Rajesh's dark eyes rest on Petro with profound, quiet affection. When their fingers meet around the warm porcelain cup, neither hurries to draw back."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Твій спокій і світлий розум не раз рятували всіх нас від відчаю у цій шарашці, друже мій. Куди б не закинула нас доля після Об'єкта 404, місце поруч зі мною завжди відкрите для тебе.",
                "Your serenity and luminous mind have anchored all of us against despair inside this sharashka, my dear friend. Wherever fate carries us beyond Object 404, a place beside me will always belong to you."
              )
            },
            {
              speaker: "rajesh",
              text: L(
                "У бенгальській мові є слово «атмія» — людина, споріднена з твоєю власною душею ближче за кров. Здається, серед цих снігів я знайшов саме її, Петре.",
                "In Bengali we have the word 'atmiya'—one whose very soul is kindred to one's own beyond ties of blood. Among these northern snows, Petro, I believe I have found mine."
              )
            },
            {
              clearStage: true,
              text: L(
                "Під далекий шепіт нічного джазу двоє вчених у національних строях двох далеких країв мовчки ділять останню піалу чаю. Світло свічки повільно згасає, лишаючи в душі чистий золотий спокій.",
                "To the distant murmur of late-night jazz, two scholars dressed in the heritage of two distant lands share the last warm cup in silence. The taper burns gently down, leaving behind luminous golden peace."
              )
            }
          ];
        }
        return [
          {
            stage: { center: { char: "sofiya", expr: "smile" } },
            text: L(
              "У тиху оксамитову ложу Петро й Софія підіймаються пліч-о-пліч — червоно-чорна вишиванка поруч із полтавською плахтою, керсеткою й квітчастим вінком. Червоне коралове намисто на її шиї ловить теплий відблиск самотньої свічки.",
              "Petro and Sofiya step side by side into the secluded velvet booth—red-and-black vyshyvanka beside Poltava plakhta, kersetka, and floral vinok. The red coral namysto at her throat catches the warm gleam of a single candle."
            )
          },
          {
            speaker: "sofiya",
            text: L(
              "Коли наші голоси зійшлися на сцені в пісні, Петре, у мене на мить зникли і цегляні стіни, і колючий дріт за містом. Здавалося, що за дверима зараз шумить травневий вітер над старим садом під Полтавою.",
              "When our voices joined onstage in that song, Petro, the brick cellar walls and distant camp wire vanished completely for a moment. It felt as though a warm May breeze were rustling through an orchard outside Poltava right beyond the door."
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              "Бо там, де ти вдягаєш бабусине коралове намисто й вінок, Софіє, там і починається жива Україна. Ти сьогодні була така прекрасна на сцені, що в мене перехоплювало подих між куплетами.",
              "Because wherever you wear your grandmother's coral namysto and vinok, Sofiya, living Ukraine stands right there with you. You looked so breathtaking under the stage candles tonight I nearly lost my breath between verses."
            )
          },
          {
            speaker: "sofiya",
            stage: { center: { char: "sofiya", expr: "blush" } },
            text: L(
              "Ти завжди дивишся на мене так, ніби ми не в'язні секретного об'єкта, а вільні люди на вечірній прогулянці над Дніпром... Поправ мені стрічку на вінку, будь ласка, вона трохи опустилася після поклону.",
              "You always look at me as though we weren't captives of a classified facility, but free souls strolling above the Dnipro at dusk... Straighten the ribbon on my vinok for me, please—it slipped slightly during our bow."
            )
          },
          {
            text: L(
              "Петро обережно торкається шовкової стрічки біля її скроні, вдихаючи тонкий аромат сушеної м'яти й чебрецю, вплетених у вінок. Софія прикриває вії й лагідно притискається щокою до його розкритої долоні.",
              "Petro gently adjusts the silk ribbon beside her temple, breathing the faint fragrance of dried mint and wild thyme woven into her wreath. Closing her eyes, Sofiya leans her warm cheek softly into his open palm."
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              "Колись ми повернемося додому і більше ніколи не ховатимемо ні наші вишиванки, ні наші пісні по підвалах під чужими вивісками. Я бережу цю обіцянку в кожному розрахунку й кожному дні тут.",
              "Someday we will return home and never again hide our vyshyvanky or our songs inside cellars behind fake placards. I carry that vow through every calculation and every single day in this place."
            )
          },
          {
            speaker: "sofiya",
            text: L(
              "Поки твоя рука тримає мою, я вірю кожному слову, Петре — навіть серед найдовшої уральської ночі. Посидьмо ще трохи мовчки, поки скрипка Лева дограє унизу колискову.",
              "So long as your hand holds mine, I believe every word, Petro—even in the deepest hour of the Ural winter. Let us sit quietly together a little longer while Lev's violin plays its lullaby below."
            )
          },
          {
            clearStage: true,
            text: L(
              "Дві постаті в українському строї схиляють голови одна до одної в бурштиновій півтемряві оксамитової ложі. Догоряє воскова свічка, зберігаючи незламне світло їхньої пам'яті до нового робочого тижня.",
              "Two figures in Ukrainian national dress lean softly together within the amber twilight of the velvet booth. As the wax taper burns low, the unbroken glow of their shared memory carries them into a new week."
            )
          }
        ];
      },
      next: (st) => {
        st.week++;
        return "week_weekday_hub";
      }
    },

    spring_ural_camping: {
      chapter: () => L("Тиждень 21 — Весняний похід на Чусову", "Week 21 — Spring Camping on the Chusovaya"),
      bg: "monastery_spring",
      music: "carpathian_bloom",
      clearStage: true,
      onEnter: (st) => {
        st.flags = st.flags || {};
        st.flags.springCampingDone = true;
        st.flags.riverActivitiesDone = [];
      },
      lines: () => [
        {
          text: L(
            "Травневе сонце нарешті розтопило останні уральські сніги, наповнивши подвір'я монастиря п'янким ароматом дикої черемхи й молодої хвої. Рідкісний дозвіл на дводенний польовий вихід відчиняє браму Об'єкта 404 назустріч справжній весні.",
            "May sunshine has melted the last Ural snowdrifts at last, filling the monastery courtyard with heady wild bird-cherry blossom and young pine resin. A rare two-day field excursion pass swings open the gates of Object 404 toward open spring."
          )
        },
        {
          speaker: "taras",
          text: L(
            "Рюкзаки підтягнули, казанки прив'язали, ковбасу від кота сховали! Рушаймо вгору хребтом, панове науковці, поки сонце високо й річка Чусова грає на перекатах!",
            "Straps tightened, iron kettles lashed fast, and sausage locked safely away from the cat! Up the ridge trail we march, distinguished scholars, while the sun rides high and the Chusovaya sparkles over the rapids!"
          )
        },
        {
          speaker: "ostap",
          text: L(
            "Оце дивина: навіть майор Валерія та сержант Дар'я сьогодні залишили свої кітелі й кашкети у казармі, йдучи в легких цивільних сорочках! Свобода діє на людей краще за будь-яку медицину.",
            "Miracles never cease—even Major Valeria and Sergeant Darya left every scrap of uniform back in barracks, hiking in light civilian spring shirts! Fresh mountain air cures rigidity faster than any medicine."
          )
        },
        {
          bg: "river",
          text: L(
            "За вапняковим поворотом стежки відкривається залита сонцем бірюзова заводь річки Чусової під теплими гранітними скелями й срібними березами. Вода така прозора, що на піщаному дні видно кожен гладенький камінчик.",
            "Around a limestone bend opens a sun-drenched turquoise cove of the Chusovaya River cradled beneath warm granite cliffs and silver birches. The mountain water runs so clear that every smooth pebble gleams across the sandy bottom."
          )
        },
        {
          cg: "cg_river_swim_ensemble",
          text: L(
            "За брезентовими ширмами у верболозі миттю зникає важкий табірний одяг, і незабаром уся компанія зі сміхом виходить на теплий річковий берег у вінтажних купальниках! Жодного мундира чи лабораторного халата на десятки верст довкола.",
            "Behind canvas changing screens in the willows heavy hiking gear vanishes, and soon the whole company emerges laughing onto the warm shingle bank in vintage swimwear! Not one uniform or lab coat remains for miles around."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Без жодного натяку на форму Валерія ступає на плоский валун у вишуканому вінтажному чорному суцільному купальнику, ледь збентежено поправляючи пасмо волосся: «Вода тут, мабуть, крижана з гір... але відступати не збираюся».",
            "With zero trace of uniform anywhere, Valeria steps onto a flat sun-warmed boulder in a sleek vintage black one-piece swimsuit, tucking back a silver-blonde braid with poised shyness: 'That mountain current looks freezing... yet I refuse to retreat.'"
          )
        },
        {
          speaker: "marta",
          text: L(
            "Тендітна двадцятидворічна Марта в класичному темно-синьому суцільному купальнику шкільного крою зсуває на чоло латунні окуляри для плавання: «Рівно сімнадцять градусів за Цельсієм — цілком припустимо для гідродинамічного запливу!»",
            "Petite twenty-two-year-old Marta, clad in a classic navy school-style one-piece swimsuit with brass swimming goggles perched on her forehead, checks a pocket thermometer: 'Seventeen degrees Celsius—entirely acceptable for hydrodynamic immersion!'"
          )
        },
        {
          speaker: "nino",
          text: L(
            "Двадцятидворічна Ніно сяє в милому яскраво-червоному купальнику у білий горошок, а поруч шестифутова Дар'я розминає атлетичні плечі в спортивному купальнику зі спинкою-борцівкою: «Хто останній у воду — той чистить картоплю на вечерю!»",
            "Twenty-two-year-old Nino beams in a cute bright-red swimsuit dotted with crisp white polka dots, while six-foot Darya stretches her powerful shoulders in an athletic competition racerback swimsuit: 'Last one into the cove peels tonight's potatoes!'"
          )
        },
        {
          speaker: "klava",
          text: L(
            "Клава ефектно поправляє солом'яний капелюшок у гламурному контрабандному смарагдовому роздільному купальнику, йдучи під руку з Софією у скромному небесно-блакитному вінтажному купальнику зі спідничкою: «Одеса офіційно відкриває пляжний сезон на Уралі!»",
            "Klava tilts a straw sunhat over her glamorous smuggled emerald two-piece swimsuit, strolling arm-in-arm with Sofiya in a modest sky-blue skirted vintage swimsuit: 'Odesa officially declares the Ural beach season open, darlings!'"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Петро, Тарас, Остап, Гена й доктор Раджеш у вінтажних плавках уже заходять по коліна в іскристу воду, поки кіт Товариш Шредінгер велично займає нагрітий камінь на березі. Попереду цілий безтурботний день під травневим небом.",
            "Petro, Taras, Ostap, Gena, and Dr. Rajesh wade ankle-deep in vintage swim trunks while Comrade Schrödinger royally claims a warm flat rock ashore. Ahead stretches an entire carefree afternoon beneath the high May sky."
          )
        }
      ],
      next: "spring_camping_river_hub"
    },

    spring_camping_river_hub: {
      bg: "river",
      cg: "cg_river_swim_ensemble",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "Опівденне сонце перетворює бірюзову затоку Чусової на сяючий амфітеатр волі далеко від сторожових веж і лічильників Гейгера. Над плесом літають сині бабки, а теплий вітер несе запах соснової живиці з круч.",
            "Midday sun transforms the turquoise Chusovaya cove into a sparkling amphitheater of freedom miles beyond watchtowers and Geiger counters. Blue dragonflies skim the eddies as warm wind carries pine resin down from the cliffs."
          )
        },
        {
          speaker: "darya",
          text: L(
            "Гей, на мілководді! Клава запевняє, що її одеська зачіска витримає будь-який шторм — хто допоможе мені це перевірити?",
            "Hey, over in the shallows! Klava claims her Odesa hairdo can survive a Black Sea gale—who's helping me put that theory to the test?"
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Вище за течією під плакучою вербою ми з Ніно, Мартою й Товаришем Шредінгером знайшли тиху заводь із бамбуковими вудками. Тут так затишно, що навіть риба пливе просто до берега.",
            "Upstream beneath the weeping willow, Nino, Marta, Comrade Schrödinger, and I found a tranquil pool with bamboo fishing rods. It is so peaceful here even the river minnows drift right up to shore."
          )
        },
        {
          speaker: "marta",
          text: L(
            "А на піщаній косі вже натягнули мотузку між двома березами для пляжного волейболу! Мені потрібен надійний напарник на передню лінію проти Дар'їних подач!",
            "And over on the sandbar they stretched a hemp net between two birches for beach volleyball! We need a sharp front-line blocker against Darya's cannonball serves!"
          )
        },
        {
          speaker: "ostap",
          text: L(
            "Хлопці, рятуйте — унизу біля валунів без запрошення приплентався академік Крутов із надувним жовтим каченям під пахвою! Це видовище не можна пропустити за жодні скарби світу!",
            "Brothers, sound the alarm—down by the boulders uninvited Academician Krutov just marched up carrying an inflated yellow rubber duck! You wouldn't miss this spectacle for all the gold in Kyiv!"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "До вечірнього багаття ще кілька сонячних годин, тож можна встигнути приєднатися до найцікавіших компаній на березі. Куди вирушити зараз?",
            "Several golden hours remain before the sunset campfire, plenty of time to join the liveliest corners along the riverbank. Where should Petro dive in next?"
          )
        }
      ],
      choicePrompt: () => L("Яку річкову розвагу обрати на березі Чусової?", "Which riverside activity will you join at the Chusovaya cove?"),
      choices: (st) => {
        const done = (st && st.flags && st.flags.riverActivitiesDone) || [];
        const all = [
          {
            _k: "splash",
            label: L("Влаштувати веселу водну баталію на мілководді з дівчатами", "Join the playful shallow-water splash battle with the girls"),
            onSelect: (s) => {
              s.flags = s.flags || {};
              s.flags.riverActivitiesDone = s.flags.riverActivitiesDone || [];
              if (!s.flags.riverActivitiesDone.includes("splash")) s.flags.riverActivitiesDone.push("splash");
            },
            next: "river_act_splash"
          },
          {
            _k: "fishing",
            label: L("Порибалити в затишку під вербою з Софією, Ніно, Мартою й котом", "Fish quietly beneath the willow with Sofiya, Nino, Marta, and the cat"),
            onSelect: (s) => {
              s.flags = s.flags || {};
              s.flags.riverActivitiesDone = s.flags.riverActivitiesDone || [];
              if (!s.flags.riverActivitiesDone.includes("fishing")) s.flags.riverActivitiesDone.push("fishing");
            },
            next: "river_act_fishing"
          },
          {
            _k: "volleyball",
            label: L("Зіграти партію в річковий волейбол на теплому піску", "Play a spirited river-beach volleyball match on the warm sandbar"),
            onSelect: (s) => {
              s.flags = s.flags || {};
              s.flags.riverActivitiesDone = s.flags.riverActivitiesDone || [];
              if (!s.flags.riverActivitiesDone.includes("volleyball")) s.flags.riverActivitiesDone.push("volleyball");
            },
            next: "river_act_volleyball"
          },
          {
            _k: "boys_krutov",
            label: L("Подивитися з хлопцями на епічний «заплив» академіка Крутова з качечкою", "Hang out with the boys and witness Academician Krutov's duck-ring swim"),
            onSelect: (s) => {
              s.flags = s.flags || {};
              s.flags.riverActivitiesDone = s.flags.riverActivitiesDone || [];
              if (!s.flags.riverActivitiesDone.includes("boys_krutov")) s.flags.riverActivitiesDone.push("boys_krutov");
            },
            next: "river_act_boys_krutov"
          }
        ];
        const avail = all.filter((c) => !done.includes(c._k));
        return avail.length ? avail : all;
      }
    },

    river_act_boys_krutov: {
      bg: "river",
      cg: "cg_river_boys_krutov",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "Нижче за течією біля кам'янистого плеса Петро, Тарас Чумак, Остап, Гена та доктор Раджеш у вінтажних плавках пускають плоскі камінці по бірюзовій воді. Сонячний спокій раптом порушує пихате покахикування з прибережних кущів.",
            "Downstream by the rocky eddy, Petro, Taras Chumak, Ostap, Gena, and Dr. Rajesh lounge in vintage swim trunks skipping flat stones across turquoise water. Suddenly pompous throat-clearing shatters the peace from the alder bushes."
          )
        },
        {
          speaker: "krutov",
          text: L(
            "На берег поважно виступає академік Крутов у безглуздому смугастому трико 1910-х років на весь торс до ключиць — і з яскраво-жовтим гумовим колом у формі качечки на пузі: «Розступіться, аматори, зараз побачите класичну петербурзьку гідрогімнастику!»",
            "Out struts Academician Krutov wearing an absurd 1910s navy-and-white striped full-torso bathing singlet buttoned to the collarbone—with a bright-yellow rubber duck swim-ring squeezed round his waist: 'Stand aside, amateurs, and behold classical Petersburg hydro-calisthenics!'"
          )
        },
        {
          speaker: "ostap",
          text: L(
            "Матінко рідна, тримайте мене семеро... Та в такому смугастому комбінезоні царські генерали ще до російсько-японської війни лякали карасів у Фінській затоці!",
            "Mother of mercy, hold me upright... Tsarist generals used that exact striped onesie to frighten carp out of the Gulf of Finland before the Russo-Japanese War!"
          )
        },
        {
          speaker: "taras",
          text: L(
            "Тихіше, Остапе, вияви повагу до старшого за званням — я про жовту гумову качечку! Дозвольте відрекомендуватися товаришу Качуру, громадянине академіку?",
            "Hush now, Ostap, show proper deference to superior rank—I mean the yellow rubber ducky! May we salute Comrade Deputy Duck, Citizen Academician?"
          )
        },
        {
          speaker: "gena",
          text: L(
            "Іване Пафнутійовичу, тільки не ставайте, будь ласка, на той крайній валун — там мокрий зелений мох слизький, мов машинне мастило! Краще зайдіть по пологому пісочку ліворуч!",
            "Ivan Pafnutiyovych, please don't step onto that outer boulder—wet green river moss is slicker than machine grease! Wade in along the gentle gravel slope to your left instead!"
          )
        },
        {
          speaker: "krutov",
          text: L(
            "Мовчать, молодший науковий персонале, дійсний член Академії не ходить по пісочку, а виконує взірцеву «ластівку»! Дивіться й занотовуйте положення ліктів!",
            "Silence, junior technical personnel—a full Academician does not shuffle across gravel when demonstrating an authoritative swan dive! Observe and record the elbow geometry!"
          )
        },
        {
          text: L(
            "Тієї ж миті обидві п'яти Крутова на мокрому моху злітають у небо швидше за балістичну ракету, а гумова качечка видає оглушливе «ПІ-І-ІК!». Смугастий академік колесом гепається у воду, здіймаючи триметровий фонтан бризок!",
            "That very instant both of Krutov's heels shoot skyward off the mossy rock faster than a ballistic rocket while the rubber duck unleashes an ear-splitting 'SQUEAK!' The striped academician pinwheels into a colossal belly-flop geyser!"
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "За законами Архімеда гумове каченя спрацювало бездоганно — правда, воно зафіксувало академіка догори дриґом! Допоможімо науці повернутися у вертикальну вісь, друзі!",
            "By Archimedes' principle the inflatable waterfowl performed admirably—save for stabilizing the Academician completely upside down! Let us restore Soviet seniority to a vertical axis, my friends!"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Петро з Тарасом за лікті витягують на мілину мокрого Крутова з віночком річкового латаття на маківці, ледве стримуючи сльози від реготу: «Блискуче приводнення, Іване Пафнутійовичу, жодна комісія не повторить!»",
            "Choking back tears of laughter, Petro and Taras haul a spluttering Krutov upright onto warm gravel with riverweed draped over his brow like a Roman laurel: 'Unforgettable splashdown, Ivan Pafnutiyovych—no Moscow committee could replicate it!'"
          )
        },
        {
          speaker: "krutov",
          text: L(
            "Це була... запланована перевірка підводної течії, і все бачене оголошую державною таємницею першого ступеня! Загорнувшись у три пледи разом із писклявою качечкою, посоромлений Крутов дріботить у кущі під дружний регіт хлопців.",
            "That was... a scheduled subsurface current inspection, and everything witnessed here is classified top state secret! Clutching three blankets around his squeaking duck ring, a humbled Krutov scurries off while the boys roar with laughter."
          )
        }
      ],
      choicePrompt: () => L("Як завершити цю епічну сцену на чоловічому березі?", "How do you wrap up this legendary riverside spectacle with the boys?"),
      choices: () => [
        {
          label: L("З серйозним обличчям передати Крутову кухоль гарячого чаю", "Deliver a mug of hot tea to Krutov while keeping an impeccably straight face"),
          effects: { dignity: 2, moral: 1 },
          next: (st) => (((st.flags && st.flags.riverActivitiesDone) || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        },
        {
          label: L("Підняти з Тарасом, Остапом, Геною й Раджешем тост за «Товариша Качура»", "Toast 'Comrade Deputy Duck' with Taras, Ostap, Gena, and Rajesh"),
          effects: { affection: { gena: 2, rajesh: 2 }, battalion: 2 },
          next: (st) => (((st.flags && st.flags.riverActivitiesDone) || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        }
      ]
    },

    river_act_splash: {
      bg: "river",
      cg: "cg_river_splash_girls",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "На сонячному мілководді Клава у своєму смарагдовому роздільному купальнику хитро примружується й легенько черпає долонею кришталеву воду. Холодний віяловий сплеск влучає просто по ребрах Дар'ї!",
            "Knee-deep in diamond-bright shallows, Klava narrows her eyes playfully in her emerald two-piece swimsuit and scoops a palmful of cold river water. A sparkling fan of spray arcs straight across Darya's ribs!"
          )
        },
        {
          speaker: "darya",
          text: L(
            "Ах так, контрабандо одеська — викликаєш торпедний катер на дуель?! Тримай уральське цунамі з обох рук!",
            "Oh, so Odesa contraband challenges a torpedo boat to naval combat?! Brace yourself for a two-handed Ural tsunami!"
          )
        },
        {
          text: L(
            "Шестифутова Дар'я у спортивному купальнику-борцівці здіймає таку хвилю, що Клава з виском ховається просто за спину Валерії. Крижані бризки Чусової осипають оголені плечі майорки у вінтажному чорному суцільному купальнику!",
            "Six-foot Darya launches such a mighty wave in her athletic racerback swimsuit that Klava shrieks and ducks straight behind Valeria. Icy Chusovaya spray showers the Major's bare shoulders in her sleek vintage black one-piece swimsuit!"
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Ох!.. Від несподіваної прохолоди сувора витримка Валерії миттєво розлітається на друзки, змінюючись дзвінким, по-дівочому щирим сміхом, якого ніхто в лабораторії ще ніколи не чув!",
            "Oh—! Gasping at the sudden mountain chill, Valeria's stern poise shatters instantly into a bright, breathless laugh nobody inside the sharashka lab has ever heard before!"
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Сержанте Дар'є, ніколи не залишайте відкритим лівий фланг! Валерія блискавично зачерпує пригорщу води й влучає точно Дар'ї в обличчя з азартом справжньої чемпіонки.",
            "Sergeant Darya, never leave your left flank unguarded! With competitive gleam in her eyes, Valeria scoops a precision counter-splash square across Darya's grinning face."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Петро необачно ступає ближче у воду, щоб виступити миротворцем: «Пані та панночки, пропоную почесне перемир'я...» — і тієї ж секунди опиняється під потрійним перехресним обстрілом!",
            "Petro wades unwisely closer hoping to broker peace: 'Ladies, allow me to propose an honorable truce...'—and within half a second becomes the united target of all three women at once!"
          )
        },
        {
          speaker: "klava",
          text: L(
            "Вогонь по головному дипломату, дівчата — змиємо з полковника всю зимову серйозність! Райдужні краплі виблискують у повітрі на тлі зелених берегів.",
            "Concentrate fire on the chief diplomat, girls—wash away every drop of winter solemnity! Rainbow arcs of spray shimmer across the May sunlight against emerald birch banks."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Трохи осторонь по щиколотки у воді Софія в небесно-блакитному купальнику зі спідничкою дзвінко сміється, затуляючись від сонячного водяного пилу, який осідає на її золотистих локонах.",
            "Ankle-deep near the pebbles, Sofiya laughs brightly in her modest sky-blue skirted swimsuit, raising slender hands as sunlit mist settles like diamonds across her curls."
          )
        },
        {
          text: L(
            "Захекана й рум'яна Валерія відкидає назад мокре сріблясто-золоте пасмо з чола, опинившись зовсім поруч із Петром по пояс у бірюзовій течії. Її очі світяться чистою, беззахисною радістю без жодних казенних мурів.",
            "Breathless and rosy-cheeked, Valeria sweeps a wet silver-blonde lock back from her forehead beside Petro waist-deep in turquoise current. Her eyes shine with pure, unguarded joy stripped of every official wall."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Здаюся на милість переможниць — проти такої флотилії безсилий будь-який полк! Відлуння їхнього безтурботного сміху ще довго котиться над теплими скелями Чусової.",
            "I surrender unconditionally to the victorious flotilla—no regiment alive could withstand that barrage! Their carefree laughter echoes brightly off the warm limestone cliffs of the Chusovaya."
          )
        }
      ],
      choicePrompt: () => L("Кому приділити особливу увагу після водної баталії?", "Whom do you lean toward as the splash battle settles?"),
      choices: () => [
        {
          label: L("Прикрити усміхнену Валерію від фінальної хвилі Дар'ї", "Step in to shield a laughing Valeria from Darya's final playful wave"),
          effects: { affection: { valeria: 3, darya: 1 } },
          next: (st) => (((st.flags && st.flags.riverActivitiesDone) || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        },
        {
          label: L("Об'єднатися з Клавою, Дар'єю та Софією для веселого реваншу", "Team up with Klava, Darya, and Sofiya for one last sparkling counter-wave"),
          effects: { affection: { klava: 2, darya: 2, sofiya: 1 } },
          next: (st) => (((st.flags && st.flags.riverActivitiesDone) || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        }
      ]
    },

    river_act_fishing: {
      bg: "river",
      cg: "cg_river_fishing_cozy",
      music: "vyshnevyi_sad",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "Вище за течією під довгими вітами плакучих верб річка сповільнюється, утворюючи смарагдове дзеркало у затінку білого цвіту. На тканому коцику зручно вмостилася тиха компанія з бамбуковими вудками.",
            "Upstream beneath trailing silver willow boughs, the current slows into an emerald mirror dappled with drifting white petals. Along a woven blanket settles a cozy fishing circle armed with slender bamboo rods."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія у своєму скромному небесно-блакитному купальнику зі спідничкою вправно насаджує кульку житнього тіста з анісом: «Дідусь на річці Псел учив, що риба любить тишу й добрі думки».",
            "Graceful in her modest sky-blue skirted vintage swimsuit, Sofiya threads anise-scented rye dough onto a tiny hook: 'Grandfather taught me along the Psel River that fish come close only to quiet voices and gentle thoughts.'"
          )
        },
        {
          speaker: "nino",
          text: L(
            "Обійнявши коліна в милому червоному купальнику в білий горошок, Ніно ледь чутно наспівує грузинську колискову, аж синя бабка сідає просто на кінчик її поплавця.",
            "Hugging her knees in her cute red white-polka-dot swimsuit, Nino hums a sleepy Georgian mountain lullaby so softly that a cobalt dragonfly perches right atop her bamboo rod tip."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Поруч Марта в темно-синьому купальнику шкільного крою й латунних окулярах на чолі креслить у блокноті заломлення світла у воді: «Треба врахувати коефіцієнт рефракції один і тридцять три соті!»",
            "Beside them, petite Marta in her navy school-style one-piece swimsuit and forehead brass goggles sketches optical angles in a pocket pad: 'Remember to correct for a water refractive index of one point three-three!'"
          )
        },
        {
          speaker: "cat",
          text: L(
            "Біля плетеного кошика непорушно чатує кіт Товариш Шредінгер, посіпуючи вусами на частоті сорок герців: «Мур-мяу!» — жоден пічкур у Чусовій не уникне квантового нагляду.",
            "Right beside the wicker creel crouches Comrade Schrödinger, whiskers twitching at forty hertz: 'Mrrrow-mew!'—not a single minnow in the Chusovaya escapes strict quantum supervision."
          )
        },
        {
          text: L(
            "Раптом червоний корок Марти різко пірнає під воду, і дівчина зойкає, хапаючись обома руками за гнучке вудлище! У сонячних бризках над плесом вистрибує сріблястий уральський харіус!",
            "Suddenly Marta's red cork float plunges straight under; she yelps, drops her pencil, and grips the bending bamboo with both hands! Up out of glittering spray leaps a plump silver Ural grayling!"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Тримай вудлище під кутом, Марто, не давай слабину! Петро м'яко підтримує її лікті зі спини, поки Ніно плескає в долоні, а Софія спритно підхоплює рибину вербовим підсаком.",
            "Keep the rod tip angled high, Marta, hold tension steady! Petro supports her elbows gently from behind while Nino claps and Sofiya scoops the flashing fish cleanly into a willow landing net."
          )
        },
        {
          speaker: "cat",
          text: L(
            "Перш ніж трофей встигають виміряти, Товариш Шредінгер здійснює блискавичний стрибок до сітки й делікатно торкається хвоста харіуса оксамитовою лапою: «Прр-мяв?»",
            "Before anyone can measure the prize, Comrade Schrödinger executes a lightning quantum leap to the net rim and taps the grayling's tail delicately with one velvet paw: 'Prrr-mew?'"
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Такого красеня шкода кидати в юшку — відпустімо великого харіуса назад на волю! А чесному інспекторові Шредінгеру віддамо як податок оцього маленького срібного верховода.",
            "Such a handsome swimmer deserves his freedom—let's release the big grayling back to the river! And Chief Inspector Schrödinger receives this little silver minnow as his rightful royal tax."
          )
        },
        {
          text: L(
            "Задоволений кіт вмощується клубочком на колінах у Софії та Ніно, муркочучи гучніше за трансформатор. Під вербовим гіллям панує така лагідна домашня тиша, що час ніби зупиняється.",
            "Utterly satisfied, the cat curls across Sofiya's and Nino's knees purring louder than a lab transformer. Under the trailing willow shade settles a warmth so tranquil time itself seems to pause."
          )
        }
      ],
      choicePrompt: () => L("З ким розділити тиху розмову під плакучою вербою?", "With whom do you linger beneath the quiet willow boughs?"),
      choices: () => [
        {
          label: L("Посидіти поруч із Софією та Ніно, слухаючи їхні річкові пісні", "Sit close beside Sofiya and Nino listening to their quiet river songs"),
          effects: { affection: { sofiya: 2, nino: 2 } },
          next: (st) => (((st.flags && st.flags.riverActivitiesDone) || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        },
        {
          label: L("Похвалити перший улов Марти й почухати за вухом Шредінгера", "Congratulate Marta on her scientific catch and scratch Schrödinger's ears"),
          effects: { affection: { marta: 3 }, moral: 1 },
          next: (st) => (((st.flags && st.flags.riverActivitiesDone) || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        }
      ]
    },

    river_act_volleyball: {
      bg: "river",
      cg: "cg_river_volleyball_games",
      music: "summer",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "На золотій піщаній косі мотузка між двома білими березами ділить майданчик для Першого кубка Чусової з пляжного волейболу. Сонце гріє чистий річковий пісок, а вболівальники вже займають місця на колодах.",
            "Across the golden sandbar, a braided hemp cord strung between twin birches marks center court for the First Chusovaya Beach Volleyball Cup. May sun warms the soft river sand as spectators claim driftwood seats."
          )
        },
        {
          speaker: "darya",
          text: L(
            "Шестифутова Дар'я в купальнику-борцівці виводить на лінію свою трійку з Ніно в червоний горошок та схвильованим Геною: «Готуйтеся, інженери, подача буде зі швидкістю звуку!»",
            "Six-foot Darya captains her trio in her racerback swimsuit alongside Nino in red polka dots and nervous Gena: 'Brace yourselves, engineers—my jump-serve breaks the sound barrier!'"
          )
        },
        {
          speaker: "valeria",
          text: L(
            "По цей бік сітки поруч із Петром стають Валерія в чорному вінтажному купальнику та Марта з латунними окулярами на чолі: «Не лякайте, сержанте — у нас точний математичний захист!»",
            "Across the rope beside Petro stand Valeria in her vintage black one-piece and Marta with brass goggles gleaming on her forehead: 'Save the intimidation, Sergeant—our side fields precision mathematical defense!'"
          )
        },
        {
          speaker: "klava",
          text: L(
            "Клава судить матч зі складаного стільчика у своєму смарагдовому купальнику, а Раджеш записує рахунок крейдою на пласкому камені: «Рахунок чотирнадцять — чотирнадцять, вирішальний розіграш за золоту шишку!»",
            "Klava officiates from a camp stool in her emerald two-piece while Rajesh chalks tally marks on a flat slate: 'Fourteen-all—match point for the Golden Pinecone Trophy!'"
          )
        },
        {
          text: L(
            "Дар'я підкидає шкіряний м'яч і в стрибку гатить гарматну подачу над самою мотузкою! Петро в падінні на пісок приймає удар передпліччями, м'яко підіймаючи свічку в центр власного поля.",
            "Darya tosses the leather ball skyward and unleashes a thunderbolt jump-serve skimming the hemp cord! Diving low across the sand, Petro digs the blast cleanly off his forearms in a high central arc."
          )
        },
        {
          speaker: "marta",
          text: L(
            "Вектор сорок два градуси — пасую на край сітки! Марта акуратно виштовхує м'яч обома долонями точно під високий стрибок Валерії!",
            "Trajectory forty-two degrees—setting right along the net! Marta cushions the ball crisply off all ten fingertips straight into Valeria's rising leap!"
          )
        },
        {
          text: L(
            "Забувши про всі кабінети й звіти, струнка Валерія з атлетичною грацією пробиває вздовж лінії, проте Ніно неймовірним танцювальним випадом рятує м'яч біля самої води! Гена героїчно пірнає в пісок і перекидає його назад через сітку!",
            "Free of offices and dossiers, Valeria spikes down the line with crisp athletic grace—only for Nino to pull off a dancer's miracle dig at the water's edge! Gena dives heroically face-first into the sand to pop it back over!"
          )
        },
        {
          speaker: "gena",
          text: L(
            "Тримається в повітрі! Ой, у мене повні вуха піску, зате м'яч у грі!",
            "Still airborne! Ow, my ears are full of sand, but the rally lives!"
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Дар'я знову злітає для фінального удару, але Петро й Валерія синхронно стрибають пліч-о-пліч у подвійний блок! М'яч від їхніх долонь падає на вільний пісок суперників, і обоє зі сміхом приземляються поруч!",
            "Darya rises for one last smash, yet Petro and Valeria leap shoulder-to-shoulder in a textbook double block! The ball rebounds cleanly onto empty sand across the rope as both drop back laughing side by side!"
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Перемога команди Болбочана! Розігріті й щасливі гравці обох команд тиснуть піщані долоні й гуртом біжать пірнати у прохолодну бірюзову воду Чусової.",
            "Match to Team Bolbochan! Sun-flushed and grinning, both teams slap sandy high-fives before sprinting together straight into the cool turquoise embrace of the Chusovaya."
          )
        }
      ],
      choicePrompt: () => L("З ким відсвяткувати яскравий волейбольний матч?", "With whom do you celebrate the thrilling beach match?"),
      choices: () => [
        {
          label: L("Привітати Валерію й Марту з блискучою командною перемогою", "Celebrate the winning net block alongside Valeria and Marta"),
          effects: { affection: { valeria: 2, marta: 2 } },
          next: (st) => (((st.flags && st.flags.riverActivitiesDone) || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        },
        {
          label: L("Поаплодувати відчайдушному захисту Дар'ї, Ніно та Гени", "Applaud Darya, Nino, and Gena for their fearless diving saves"),
          effects: { affection: { darya: 2, nino: 1, gena: 2 } },
          next: (st) => (((st.flags && st.flags.riverActivitiesDone) || []).length >= 2 ? "spring_camping_river_sunset" : "spring_camping_river_hub")
        }
      ]
    },

    spring_camping_river_sunset: {
      bg: "river",
      cg: "cg_river_sunset_swim",
      item: "kovbasa",
      music: "bukovyna_hearth",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "Надвечірнє сонце повільно схиляється за уральські скелі, заливаючи бірюзову затоку Чусової розплавленим бурштином і рожевим золотом. Після купання всі кутаються в рушники й теплі светри, збираючись на картатих коциках біля багаття з плавника.",
            "Late-afternoon sun sinks gently behind the Ural cliffs, bathing the turquoise Chusovaya cove in molten amber and rose-gold light. Drying off with towels and pullovers, everyone gathers across checkered wool blankets around a driftwood firepit."
          )
        },
        {
          speaker: "taras",
          text: L(
            "А тепер головний стратегічний резерв експедиції, панове! Тарас Чумак урочисто розгортає полотняний рушник із кільцями домашньої карпатської ковбаси, копченої на ялівці з часником і майораном.",
            "And now for the expedition's supreme strategic reserve, ladies and gentlemen! Taras Chumak unwraps a linen cloth revealing rings of homemade Carpathian kovbasa smoked over juniper wood with garlic and marjoram."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Нанизані на свіжі ліщинові прутики шматочки ковбаси шкварчать над березовим жаром, сповнюючи берег таким запаморочливим духом, що навіть Товариш Шредінгер миттю прокидається.",
            "Skewered on peeled green hazel sticks, slices of kovbasa sizzle over glowing birch embers, releasing an aroma so irresistible Comrade Schrödinger snaps awake instantly."
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Софія розливає з закуреного казанка у бляшані кухлі гарячий чай із лісової малини, чебрецю й смородинового листя, подаючи окрайці житнього хліба з гірчицею.",
            "From the fire-blackened kettle Sofiya pours tin mugs of fragrant wild-raspberry, thyme, and blackcurrant-leaf tea, passing dark rye crusts spread thickly with mustard."
          )
        },
        {
          speaker: "valeria",
          text: L(
            "Затишно загорнувшись у темний в'язаний табірний светр поверх сухих штанів, Валерія гріє долоні об кухоль і заплющує очі: «Я й забула, який смак має хліб із димком біля відкритої річки».",
            "Wrapped cozily in a dark knitted camp sweater over dry slacks, Valeria warms both palms around her tin mug and closes her eyes: 'I had forgotten how good fire-toasted bread tastes beside an open river.'"
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Доктор Раджеш підсмажує на пласкому гарячому камені дрібку розтертого кмину з коріандром і посипає печену в попелі картоплю, заробляючи схвальний кивок Клави.",
            "Dr. Rajesh toasts crushed cumin and coriander seeds on a hot flat river stone to dust over ash-baked potatoes, earning an admiring culinary nod from Klava."
          )
        },
        {
          speaker: "klava",
          text: L(
            "Золоті руки, докторе — ще трохи, і відкриємо після війни спільний ресторан на Приморському бульварі: карпатська ковбаса, бенгальські спеції й найкраще вино!",
            "Golden hands, Doctor—once we're free we ought to open a joint restaurant on Primorsky Boulevard serving Carpathian kovbasa, Bengali spices, and fine wine!"
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена тихо перебирає струни похідної семиструнної гітари, а Ніно, Марта й Дар'я підхоплюють м'яким багатоголоссям вечірню мелодію над золотим плесом.",
            "Gena softly strums a battered seven-string camp guitar while Nino, Marta, and Darya braid warm evening harmonies that drift across the glowing river."
          )
        },
        {
          speaker: "ostap",
          text: L(
            "Ластівки черкають крилами багряне дзеркало води, і на цю благословенну годину тут немає ні в'язнів, ні конвоїрів, ні номерних папок — лише живі друзі під відкритим небом.",
            "Swallows skim the crimson reflection on the water, and for this blessed golden hour nobody here is prisoner, guard, or file number—only living friends beneath an open sky."
          )
        },
        {
          text: L(
            "Коли фіолетові сутінки густішають над високим сосновим бором вище берега, Клава й Тарас обмінюються змовницькими усмішками, готуючи головну нічну пригоду.",
            "As violet dusk deepens among the tall pines crowning the ridge above the bank, Klava and Taras trade a mischievous conspiratorial grin over tonight's secret adventure."
          )
        }
      ],
      next: "spring_camping_courage_intro"
    },

    spring_camping_courage_intro: {
      bg: "ural_forest_camp",
      music: "mystery",
      clearStage: true,
      lines: () => [
        {
          cg: null,
          item: null,
          text: L(
            "Близько півночі табір переміщується на високу лісову галявину серед вікових уральських сосен, де смолисте вогнище кидає тремтливі помаранчеві тіні на стовбури. Над верхівками ялин проступає холодне срібло травневих зірок.",
            "Near midnight the camp settles into a high pine clearing where a crackling resin bonfire casts dancing orange shadows across towering fir trunks. Cold silver May constellations wheel above the dark canopy."
          )
        },
        {
          speaker: "klava",
          stage: { left: { char: "klava", expr: "smile" } },
          text: L(
            "Увага, опівнічні мандрівники! Клава виходить на край світла, театрально погойдуючи єдиним прикрученим латунним штормовим ліхтарем із вузьким скельцем.",
            "Attention, midnight adventurers! Klava steps to the rim of the firelight, swinging a single shuttered brass storm lantern with theatrical Odesite flair."
          )
        },
        {
          speaker: "taras",
          stage: { right: { char: "taras", expr: "smile" } },
          text: L(
            "За старим пластовим і козацьким звичаєм настав час для Лісової стежки сміливості! За пів кілометра вгору темним хребтом стоїть розколота блискавкою біла береза, де я ще завидна прив'язав пам'ятні стрічки.",
            "By old Carpathian scout and Cossack camp custom, midnight brings the Forest Trail of Courage! Half a kilometer up the dark timbered ridge stands a lightning-split white birch where I tied eight brass-tagged ribbons before dusk."
          )
        },
        {
          speaker: "klava",
          text: L(
            "Правила прості й романтичні: йдете в гущавину лише парами з одним тьмяним ліхтарем, знімаєте стрічку з берези й повертаєтеся, не впустивши вогник!",
            "Rules are simple and delightfully romantic: walk into the dark pines strictly in pairs with one dim lantern, untie your ribbon from the split birch, and return without dropping the light!"
          )
        },
        {
          speaker: "ostap",
          clearStage: true,
          text: L(
            "І майте на увазі — місцеві лісники подейкують про зеленооких уральських лісовиків та диких рисей у цих хащах! До речі, а куди це десять хвилин тому тишком зникли Семен Бубнов і кіт Товариш Шредінгер?",
            "Do bear in mind—local woodsmen whisper of green-eyed Ural forest spirits and prowling lynx along this ridge! Speaking of mysteries, where did Semyon Bubnov and Comrade Schrödinger vanish ten minutes ago?"
          )
        },
        {
          speaker: "marta",
          text: L(
            "Марта притискає до грудей польовий записник, а Ніно зацікавлено вдивляється в чорну стіну ялин, де шелестить нічний вітер. Навіть шестифутова Дар'я розминає кулаки, а Валерія в темному табірному светрі зосереджено складає руки.",
            "Marta clutches her field notebook tightly while Nino peers curiously into the whispering black wall of firs. Even six-foot Darya cracks her knuckles as Valeria folds her arms thoughtfully over her dark camp sweater."
          )
        },
        {
          speaker: "gena",
          text: L(
            "Гена помітно ковтає клубок у горлі, намагаючись тримати спину прямо, доктор Раджеш спокійно звіряється з Полярною зорею, а Софія щільніше кутається у вовняну хустку.",
            "Gena swallows hard while trying to stand gallant, Dr. Rajesh serenely checks the North Star above the pines, and Sofiya draws her wool shawl closer against the night chill."
          )
        },
        {
          speaker: "klava",
          text: L(
            "Перший штормовий ліхтар за правом старшини табору вручаю нашому полковнику Болбочану! Обирай супутницю чи супутника, Петре, бо ліс не любить нерішучих.",
            "By right of camp seniority, the first brass storm lantern goes to Colonel Bolbochan! Choose your trail partner wisely, Petro—the midnight woods test every heartbeat."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Тепла латунна дужка ліхтаря лягає в долоню, відкидаючи вузький золотий промінь на початок хвойної стежки. Залишилося покликати того, з ким хочеться розділити цю таємничу нічну прогулянку.",
            "The warm brass handle settles firmly into Petro's palm, throwing a narrow golden cone across the needle-strewn path. Only one choice remains—whom to invite into the whispering midnight pines."
          )
        }
      ],
      choicePrompt: () => L("З ким вирушити опівночі на Лісову стежку сміливості?", "Whom will you invite to walk the Midnight Forest Trail of Courage?"),
      choices: () => [
        {
          label: L("Покликати Валерію (у її темному табірному светрі)", "Invite Valeria in her casual dark knitted camp sweater"),
          effects: { affection: { valeria: 3 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.couragePartner = "valeria"; },
          next: "spring_camping_trail"
        },
        {
          label: L("Покликати Софію під спільний промінь ліхтаря", "Invite Sofiya to share the lantern beam up the ridge"),
          effects: { affection: { sofiya: 3 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.couragePartner = "sofiya"; },
          next: "spring_camping_trail"
        },
        {
          label: L("Покликати безстрашну Дар'ю в нічну розвідку", "Invite fearless Darya on a midnight forest patrol"),
          effects: { affection: { darya: 3 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.couragePartner = "darya"; },
          next: "spring_camping_trail"
        },
        {
          label: L("Покликати Марту перевірити лісові тіні науковим методом", "Invite Marta to investigate the forest shadows together"),
          effects: { affection: { marta: 3 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.couragePartner = "marta"; },
          next: "spring_camping_trail"
        },
        {
          label: L("Покликати саму Клаву пройти її ж власне випробування", "Challenge Klava herself to walk her own midnight trail"),
          effects: { affection: { klava: 3 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.couragePartner = "klava"; },
          next: "spring_camping_trail"
        },
        {
          label: L("Покликати Ніно на зоряну стежку серед сосен", "Invite Nino onto the starlit trail beneath the tall pines"),
          effects: { affection: { nino: 3 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.couragePartner = "nino"; },
          next: "spring_camping_trail"
        },
        {
          label: L("Покликати Гену, щоб підтримати товариша в нічному лісі", "Invite Gena along to share steady company in the dark woods"),
          effects: { affection: { gena: 3 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.couragePartner = "gena"; },
          next: "spring_camping_trail"
        },
        {
          label: L("Покликати доктора Раджеша на філософську прогулянку під зорями", "Invite Dr. Rajesh for a midnight walk beneath the Ural stars"),
          effects: { affection: { rajesh: 3 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.couragePartner = "rajesh"; },
          next: "spring_camping_trail"
        }
      ]
    },

    spring_camping_trail: {
      bg: "ural_forest_camp",
      cg: "cg_forest_courage_test",
      music: "mystery",
      clearStage: true,
      lines: (st) => {
        const p = (st && st.flags && st.flags.couragePartner) || "valeria";
        if (p === "sofiya") {
          return [
            {
              text: L(
                "Гомін багаття швидко тоне за стіною високих сосен, і вузький золотий промінь ліхтаря вирізає з темряви лише моховите коріння та папороть. Софія йде зовсім близько, злегка тримаючись пальцями за рукав Петрової куртки.",
                "Campfire chatter fades swiftly behind a wall of towering pines as the narrow lantern beam carves mossy roots and ferns out of darkness. Sofiya walks close beside Petro, her fingers resting lightly on his jacket sleeve."
              )
            },
            {
              speaker: "sofiya",
              text: L(
                "Який густий нічний запах смоли й вологої глиці... У дитинстві під Диканькою ми теж бігали в ніч на Купала шукати цвіт папороті, але уральський бір здається набагато суворішим.",
                "How rich the midnight scent of pine resin and damp needles is... As children near Dykanka we searched the woods on Kupala night for fern blossoms, though this Ural timberline feels far wilder."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Тримайся мого ліктя на підйомі, Софіє, тут під хвоєю слизьке каміння. Поки цей ліхтар у моїй руці, жоден уральський лісовик до тебе не підступиться.",
                "Hold steady to my elbow up the rise, Sofiya—smooth stones hide under these needles. So long as this lantern burns in my hand, no Ural wood-spirit will dare come near you."
              )
            },
            {
              speaker: "sofiya",
              text: L(
                "Поруч із тобою мені не страшно навіть у найтемнішу ніч, Петре — я чую твій рівний крок і відразу заспокоююся. Поглянь попереду: хіба то не біліє розколота блискавкою береза?",
                "Walking beside you leaves no room for fear even in the darkest woods, Petro—hearing your steady stride calms me at once. Look ahead there: isn't that the lightning-split white birch gleaming?"
              )
            },
            {
              text: L(
                "На вузькому гребені справді височіє срібний стовбур старої берези, на гілці якої поблискує латунна стрічка Тараса. Софія простягає руку до вузла, і їхні плечі тісно стикаються в колі теплого світла.",
                "Atop the narrow ridge rises the pale split trunk of the old birch, Taras's brass-tagged ribbon glinting from a low bough. As Sofiya reaches toward the knot, their shoulders press warmly together inside the lantern halo."
              )
            },
            {
              speaker: "sofiya",
              text: L(
                "Стрічка майже в руках... зачекай, Петре, ти чуєш оцей дивний тріск гілок праворуч у ялиннику?!",
                "I almost have the ribbon... wait, Petro—do you hear branches snapping inside that dark fir thicket to our right?!"
              )
            },
            {
              text: L(
                "Нічний вітер раптово стихає, а з густих чорних лап ялини за три кроки від стежки лунає моторошне шурхотіння й низьке форкання! У повній темряві просто на рівні колін і грудей спалахує пара яскравих зелених очей!",
                "The night breeze dies abruptly as eerie rustling and a low snort burst from dense black fir boughs three paces off the trail! Out of pitch darkness flash twin glowing emerald eyes!"
              )
            },
            {
              speaker: "sofiya",
              text: L(
                "Петре! Там хтось є в кущах — воно рухається просто на нас!",
                "Petro! Something's crouching in those bushes—it's lunging straight toward the trail!"
              )
            }
          ];
        }
        if (p === "darya") {
          return [
            {
              text: L(
                "Дар'я крокує вгору хвойною стежкою у простому похідному светрі без жодних погонів, бадьоро розмахуючи вільною рукою в напівтемряві. Однак що далі за спиною гасне відблиск багаття, то уважніше вона прислухається до верхівок сосен.",
                "Darya strides up the pine-needle path in a plain hiking pullover free of insignia, swinging one arm jauntily through the gloom. Yet the deeper the campfire glow fades behind them, the closer she listens to the creaking canopy."
              )
            },
            {
              speaker: "darya",
              text: L(
                "Пф, Клава думала налякати сержанта казками про лісовиків! Хоча, признаюся чесно, полковнику, без карабіна в такому чорному бору почуваєшся трохи... незатишно.",
                "Hah, Klava thought ghost stories could rattle a sergeant! Though strictly between us, Colonel, walking pitch-black timber without a carbine feels a tiny bit... uncanny."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Найкращі розвідники завжди поважають нічний ліс, Дар'є, тут немає нічого соромного. Йди трохи ближче до світла ліхтаря, бо соснове коріння переплітає всю стежку.",
                "Seasoned scouts always respect deep woods at midnight, Darya—no shame in sharp instincts. Step a touch closer into the lantern light; twisted pine roots cross the whole path here."
              )
            },
            {
              speaker: "darya",
              text: L(
                "І чого це в мене серце так гупає — наче не в патрулі, а на першому побаченні в міському парку! Добре, що я пішла саме з тобою, Петре, з іншими довелося б удавати залізного командира.",
                "Why on earth is my pulse hammering like a park date instead of a night patrol! Glad I walked out here with you, Petro—around anyone else I'd have to keep acting invincible."
              )
            },
            {
              text: L(
                "Її тепла сильна долоня ненароком торкається Петрової руки біля дужки ліхтаря — і Дар'я не забирає пальців, лише стиха усміхається. Попереду між стовбурами виринає розколота блискавкою біла береза зі стрічкою.",
                "Her warm strong hand brushes Petro's knuckles beside the brass lantern bail—and rather than pulling back, Darya lets her fingers linger with a quiet smile. Ahead through the trunks gleams the lightning-split white birch."
              )
            },
            {
              speaker: "darya",
              text: L(
                "Ось і наша ціль, зараз відв'яжу трофей... Стоп! Тихіше, полковнику — у ялиннику за валуном щось ворушиться!",
                "There's our prize ribbon, let me untie it... Hold! Freeze, Colonel—something's shifting inside the fir brush behind that boulder!"
              )
            },
            {
              text: L(
                "Раптом сухе гілля ламається з гучним тріском, темні ялинові лапи шалено трусяться, і з гущавини виблискують два пронизливі смарагдові вогники очей! Моторошний шурхіт котиться просто під ноги!",
                "Dry twigs snap sharply, dark spruce boughs thrash violently, and two piercing emerald eyes blaze straight out of the black thicket! An eerie rushing rustle surges directly toward their boots!"
              )
            },
            {
              speaker: "darya",
              text: L(
                "Чорт забирай — рись чи чиясь засідка?! Петре, світи туди!",
                "Devil take it—wild lynx or an ambush?! Petro, swing the beam!"
              )
            }
          ];
        }
        if (p === "marta") {
          return [
            {
              text: L(
                "Тендітна Марта крокує лісовою стежкою поруч із Петром у теплому в'язаному кардигані, міцно тримаючись обома долонями за його передпліччя. Кожен крик нічної сови над уральськими соснами змушує її здригатися.",
                "Petite Marta walks the dark forest trail beside Petro in a thick knitted cardigan, holding fast to his forearm with both hands. Every distant owl hoot echoing through the Ural pines makes her jump slightly."
              )
            },
            {
              speaker: "marta",
              text: L(
                "З погляду акустики нічний ліс просто підсилює низькі частоти вітру, я це прекрасно знаю теоретично! Але чому кожен пеньок у тіні виглядає як ведмідь, Петре?!",
                "From a purely acoustic standpoint, night timberlines simply amplify low-frequency wind harmonics—I know that theoretically! So why does every shadowed tree stump look exactly like a bear, Petro?!"
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Бо людська уява працює швидше за рівняння оптики, Марто. Тримайся ближче, дивись на тепле коло нашого ліхтаря і рахуй сузір'я над просікою.",
                "Because human imagination outruns optical equations in the dark, Marta. Stay tucked right beside me, watch our warm lantern circle, and count the constellations above the gap."
              )
            },
            {
              speaker: "marta",
              text: L(
                "Великий Віз просто над нами, як удома над Прагою... Знаєш, із тобою навіть моторошний північний бір здається затишним, ніби ти сам випромінюєш захисне поле.",
                "Ursa Major hangs right overhead, just as it shines above Prague... Honestly, walking beside you makes even a spooky northern forest feel safe, as though you radiate a protective field."
              )
            },
            {
              text: L(
                "Марта тепло притуляється щокою до рукава Петра, коли вони виходять на кам'янистий виступ до білої розколотої берези. На нижній гілці під нічним вітерцем похитується заповітна стрічка з латунним жетоном.",
                "Marta presses her cheek affectionately against Petro's sleeve as they crest the rocky outcrop before the split white birch. From a low twig sways the prized brass-tagged ribbon in the cool breeze."
              )
            },
            {
              speaker: "marta",
              text: L(
                "Ура, ми дійшли! Зараз стану навшпиньки й зніму її... ой, Петре, що це за дивне шкряботіння в кущах?!",
                "Hurrah, we made it! Let me reach up on tiptoe and untie—oh, Petro, what is that awful scratching inside the bushes?!"
              )
            },
            {
              text: L(
                "Із непроглядної темряви під густими ялинами раптом виривається різкий шелест хвої, глухе сопіння — і просто на них спалахують два немиготливі зелені ока! Кущі здригаються так, наче звідти зараз вистрибне звір!",
                "Out of impenetrable gloom beneath overhanging spruces bursts a frantic thrashing of needles, muffled huffing, and two unblinking green eyes! The dark brush shudders violently as though a beast were mid-pounce!"
              )
            },
            {
              speaker: "marta",
              text: L(
                "Йой, матінко! Воно світиться зеленим, Петре!",
                "Eek—good heavens! Those eyes are glowing green, Petro!"
              )
            }
          ];
        }
        if (p === "klava") {
          return [
            {
              text: L(
                "Опинившись у густій темряві соснового бору далеко від багаття, навіть невгамовна Клава трохи стишує свій упевнений одеський тон. Вона бере Петра під руку, щільніше кутаючись у теплу похідну куртку.",
                "Once deep inside the pitch-black pine woods beyond campfire earshot, even irrepressible Klava softens her confident Odesite banter. Linking her arm securely through Petro's, she pulls her camp jacket tight."
              )
            },
            {
              speaker: "klava",
              text: L(
                "Скажу тобі по секрету, Петрику: я вигадала цю Лісову стежку для молоді, але сама гуляти нічною тайгою без ліхтарів на Дерибасівській не дуже звикла! Добре, що поруч справжній полковник.",
                "Strictly off the record, Petryk: I dreamed up this Forest Trail for the youngsters, yet strolling midnight taiga without Deribasivska streetlamps isn't exactly my native habitat! Thank goodness I brought a real colonel."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Зачекай, невже ти підмовила когось улаштувати в лісі сюрприз і тепер сама не знаєш, де саме він ховається? У твоєму голосі я чую підозрілу інтригу, Клаво.",
                "Hold on—did you bribe someone to stage a forest ambush and forget which bush you stationed them behind? I detect suspicious intrigue in that voice, Klava."
              )
            },
            {
              speaker: "klava",
              text: L(
                "Я лише дала Семенові дві плитки шоколаду для «атмосфери», але цей телепень мав сидіти біля струмка, а не на верхній стежці! Забудь про Бубнова — краще поглянь, яке зоряне небо над нами вдвох.",
                "I merely gave Semyon two ration chocolates for 'atmosphere,' though that goofball was supposed to wait down by the creek, not up here! Forget Bubnov—look how gorgeous the stars look above the two of us."
              )
            },
            {
              text: L(
                "У м'якому відблиску латунного ліхтаря Клава тепло усміхається Петрові, коли вони підходять до розколотої блискавкою білої берези. Тішачись тишею, вона тягнеться пальцями до стрічки на корі.",
                "In the warm amber reflection of the brass lantern Klava gives Petro an intimate smile as they reach the lightning-split white birch. Enjoying the hush, she reaches slender fingers toward the ribbon against the bark."
              )
            },
            {
              speaker: "klava",
              text: L(
                "Бачиш, тиша й благодать, нікого нема... Чекай, а чого це ялинові гілки попереду трусяться самі собою?!",
                "See, pure peace and quiet, nobody here at all... Wait—why are those dark spruce branches shaking all by themselves?!"
              )
            },
            {
              text: L(
                "Просто з чорного коріння під поваленою сосною вихоплюється дикий шурхіт, тріск шишок — і в темряві спалахують два фосфоричні зелені ока, яких точно немає у Семена Бубнова!",
                "Straight from the black roots beneath a fallen pine erupts frantic rustling, flying pinecones, and a pair of phosphorescent green eyes that definitely do not belong to Semyon Bubnov!"
              )
            },
            {
              speaker: "klava",
              text: L(
                "Ой лишенько, Петре — у Бубнова очі не світяться в темряві! Що там таке?!",
                "Sweet mother of Odesa, Petro—Bubnov's eyes don't glow emerald in the dark! What is that thing?!"
              )
            }
          ];
        }
        if (p === "nino") {
          return [
            {
              text: L(
                "Ніно ступає вузькою хвойною стежкою легко й безшумно, мов гірська сарна, хоча в найтемніших місцях її пальці самі шукають Петрову долоню. Промінь штормового ліхтаря золотить стовбури вікових сосен.",
                "Nino steps lightly and noiselessly along the needle-strewn path like a mountain doe, though wherever shadows thicken her fingers naturally seek Petro's hand. The storm lantern paints ancient pine trunks in warm gold."
              )
            },
            {
              speaker: "nino",
              text: L(
                "Ці високі уральські сосни вночі нагадують мені ліси Боржомі, куди батько возив мене влітку дивитися на зорепад. Тільки там повітря тепліше, а тут добре гріє твоя рука, Петре.",
                "These tall Ural pines at midnight remind me of the Borjomi forests where my father took me in summer to watch meteor showers. Though the air was warmer there, your hand keeps the chill away nicely, Petro."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Ти йдеш у темряві впевненіше за половину моїх колишніх старшин, Ніно. Не боїшся Остапових байок про лісовиків і диких рисей?",
                "You walk dark timber more sure-footedly than half my old battalion sergeants, Nino. Unfazed by Ostap's tall tales of wood-spirits and prowling lynx?"
              )
            },
            {
              speaker: "nino",
              text: L(
                "Після нічних допитів тридцять восьмого року справжній ліс уже не лякає — дерева ніколи не зраджують і не пишуть доносів. А з тобою я пішла б хоч через перевал у хуртовину.",
                "After midnight interrogations in thirty-eight, living forests hold little terror—trees never betray anyone or sign denunciations. Besides, beside you I would cross a mountain pass in a blizzard."
              )
            },
            {
              text: L(
                "Її щире зізнання звучить тихо й проникливо під шепіт нічної хвої, коли попереду виринає сріблястий силует розколотої берези. Вони зупиняються за крок від стрічки, дивлячись одне одному в очі при світлі ліхтаря.",
                "Her quiet confession hangs warmly beneath the whispering pine needles as the silver silhouette of the split birch emerges ahead. Pausing a step from the ribbon, they trade a tender look in the amber lantern glow."
              )
            },
            {
              speaker: "nino",
              text: L(
                "Зараз візьмемо нашу стрічку... стривай, Петре, прислухайся — у тих ялинах щось важко зашаруділо!",
                "Let's claim our ribbon... wait, Petro, listen closely—something heavy just rustled inside those spruces!"
              )
            },
            {
              text: L(
                "За мить темна гущавина вибухає тріском сухостою, гілки різко розсуваються, і з чорноти виблискують дві яскраво-зелені цятки звірячих очей у супроводі дивного пирхання!",
                "An instant later the black thicket explodes with snapping deadwood, branches thrash apart, and twin vivid-green animal eyes flash out of the dark accompanied by a sharp snort!"
              )
            },
            {
              speaker: "nino",
              text: L(
                "Вах, Петре, обережно — воно просто біля твоїх чобіт!",
                "Vakh, Petro, watch out—something's darting right toward your boots!"
              )
            }
          ];
        }
        if (p === "gena") {
          return [
            {
              text: L(
                "Гена старається триматися бадьоро поруч із Петром на крутій лісовій стежці, хоча щоразу підстрибує, коли суха шишка падає з верхівки сосни. Він вдячно тулиться плечем ближче до спокійного світла ліхтаря.",
                "Gena tries valiantly to walk tall beside Petro up the steep timber trail, though he flinches whenever a dry pinecone drops from the canopy. Gratefully he edges his shoulder closer into the steady lantern halo."
              )
            },
            {
              speaker: "gena",
              text: L(
                "Д-дякую, що покликав саме мене, Петре Миколайовичу, бо сам я б до тієї берези дійшов хіба на ранок і зовсім сивий! У лабораторії хоч схеми зрозумілі, а тут кожен кущ дихає!",
                "Th-thank you for picking me, Petro Mykolayovych—alone I wouldn't reach that birch before dawn, and with snow-white hair! At least lab circuits follow schematics, whereas out here every bush breathes!"
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Сміливість — це не коли нічого не боїшся, Гено, а коли все одно йдеш уперед поруч із другом. Дивись під ноги на коріння й дихай глибше — яке чисте травневе повітря!",
                "Courage isn't feeling zero fear, Gena—it's walking forward anyway beside a friend. Watch the roots underfoot and breathe deep; taste how crisp that May pine air is!"
              )
            },
            {
              speaker: "gena",
              text: L(
                "Коли ти так спокійно говориш, у мене навіть руки перестають тремтіти... Чесно кажучи, Петре, ця нічна прогулянка з тобою для мене дорожча за всі медалі Академії.",
                "Hearing your calm voice makes my hands stop shaking right away... Honestly, Petro, walking this midnight trail beside you means more to me than every medal in the Academy."
              )
            },
            {
              text: L(
                "Підбадьорений Гена тепло всміхається в бурштиновому світлі ліхтаря, коли на верхівці пагорба з'являється білий стовбур розколотої берези. Хлопець сміливо робить крок уперед, щоб першим дістати пам'ятну стрічку.",
                "Heartened, Gena smiles warmly in the amber lantern light as the pale split birch trunk appears atop the crest. Stepping bravely ahead, he reaches up to untie their keepsake ribbon first."
              )
            },
            {
              speaker: "gena",
              text: L(
                "Є, дістав вузлик! Бачиш, я навіть не зляк... ОЙ, ЩО ЦЕ ТРІЩИТЬ У ЯЛИНАХ?!",
                "Got the knot! See, I wasn't even scared—WHOA, WHAT JUST SNAPPED IN THOSE FIRS?!"
              )
            },
            {
              text: L(
                "З густого чорного підліску за два кроки від берези раптом здіймається шалений шурхіт гілля, сопіння й гуркіт шишок, а в пітьмі спалахують два моторошні зелені ока!",
                "From dense black undergrowth two paces off the birch erupts a sudden storm of shaking branches, muffled snorting, and rolling cones—while two eerie green eyes blaze out of the dark!"
              )
            },
            {
              speaker: "gena",
              text: L(
                "Петре, воно живе й світиться! Затуляй ліхтар чи світи просто на нього?!",
                "Petro, it's alive and glowing! Do we shield the lantern or shine straight at it?!"
              )
            }
          ];
        }
        if (p === "rajesh") {
          return [
            {
              text: L(
                "Доктор Раджеш крокує поруч із Петром у теплому вовняному светрі з незворушною грацією нічного філософа, час від часу підіймаючи погляд до зірок між кронами сосен. Латунний ліхтар м'яко освітлює хвойну стежку попереду.",
                "Dr. Rajesh walks beside Petro in a heavy wool pullover with the unhurried poise of a midnight philosopher, glancing up toward constellations framed between pine crowns. The brass lantern casts soft gold ahead."
              )
            },
            {
              speaker: "rajesh",
              text: L(
                "У дитинстві в Бенгалії дядько розповідав мені про нічні джунглі Сундарбану, де тиша завжди перевіряє чистоту намірів мандрівника. Цей уральський ліс має інший голос, але таку саму величну душу.",
                "In my Bengali boyhood my uncle spoke of the night forests of the Sundarbans, where silence tests the clarity of every traveler's heart. This Ural timberline speaks in another voice, yet carries the same ancient soul."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Поруч із твоїм спокоєм, Раджеше, навіть випробування Клави й Тараса перетворюється на мирну прогулянку під зорями. Хоча гілля тут таке густе, що за три кроки вже суцільна чорнота.",
                "Beside your serenity, Rajesh, even Klava and Taras's midnight test turns into a peaceful stargazing walk. Though the spruce boughs grow so thick here that three paces off lies total darkness."
              )
            },
            {
              speaker: "rajesh",
              text: L(
                "Коли два вогники йдуть поруч, темрява завжди відступає, друже мій Петре. Я радий, що сьогодні цю тиху годину серед сосен ти подарував саме мені.",
                "Whenever two lights travel side by side, darkness invariably yields, my dear Petro. I am deeply glad you chose to share this quiet hour among the pines with me tonight."
              )
            },
            {
              text: L(
                "Їхні плечі м'яко торкаються на вузькому повороті біля розколотої блискавкою білої берези, де на гілці виблискує латунний жетон стрічки. Раджеш простягає руку до білої кори з лагідною усмішкою.",
                "Their shoulders brush warmly along the narrow bend before the lightning-split white birch, where the brass-tagged ribbon glints against pale bark. With a gentle smile, Rajesh reaches toward the branch."
              )
            },
            {
              speaker: "rajesh",
              text: L(
                "Ось і наш знак на березі... хвилиночку, Петре, термодинамічна рівновага в отих кущах щойно різко порушилася!",
                "Here hangs our token upon the birch... one moment, Petro, thermodynamic equilibrium inside that thicket just suffered an abrupt disturbance!"
              )
            },
            {
              text: L(
                "Раптом нічну тишу розриває гучний шурхіт ялинового гілля, глухе бухикання в кущах — і просто з непроглядної пітьми спалахує пара яскраво-зелених звірячих очей!",
                "Abruptly the midnight hush splinters into violent rustling of spruce boughs, a muffled cough-snort in the brush, and twin vivid-green animal eyes flashing straight out of pitch gloom!"
              )
            },
            {
              speaker: "rajesh",
              text: L(
                "Ого — біологічний об'єкт із яскравим тапетумом очей просто за три метри від нас, полковнику!",
                "Aha—a biological specimen sporting bright ocular tapetum reflection scarce three meters ahead, Colonel!"
              )
            }
          ];
        }
        return [
          {
            text: L(
              "Валерія йде вгору нічною хвойною стежкою поруч із Петром у своєму простому темному в'язаному табірному светрі без жодного натяку на службову форму. Вузьке золоте коло штормового ліхтаря погойдується в такт їхнім крокам.",
              "Valeria walks the midnight pine trail beside Petro wearing her casual dark knitted camp sweater without a trace of formal uniform. The narrow golden halo of the brass storm lantern sways in rhythm with their footsteps."
            )
          },
          {
            speaker: "valeria",
            text: L(
              "Дивне відчуття, Петре — іти нічним уральським лісом без зброї, без рапортів і просто слухати, як шумить вітер у верхівках сосен. Тільки не думай, що майор боїться темряви.",
              "Strange sensation, Petro—walking deep Ural woods at midnight unarmed, off the record, simply listening to wind move through the pine tops. Do not imagine for a second, however, that I am afraid of the dark."
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              "Сьогодні тут немає майорів і підслідних, Валеріє — лише двоє людей з одним ліхтарем серед весняного лісу. Обережно, під цією сосною високе слизьке коріння, оприся на мою руку.",
              "Tonight there are neither majors nor prisoners out here, Valeria—only two people sharing one lantern through the spring woods. Watch your step over that slick pine root; take my arm."
            )
          },
          {
            speaker: "valeria",
            text: L(
              "Її прохолодні пальці нерішуче, а потім міцно стискають його лікоть крізь рукав: «З тобою небезпечно ходити в темряві з зовсім іншої причини, полковнику... поруч із тобою занадто легко забути про всі межі».",
              "Her cool fingers hesitate, then close firmly around his sleeve: 'Walking in the dark beside you is perilous for an entirely different reason, Colonel... you make it far too easy to forget every boundary.'"
            )
          },
          {
            text: L(
              "У бурштиновому відблиску ліхтаря її риси в темному светрі здаються незвично м'якими й близькими, коли попереду біліє розколота блискавкою береза. Валерія ступає півкроку вперед, торкаючись стрічки на гілці.",
              "By amber lantern light her face above the dark camp sweater looks remarkably soft and unguarded as the lightning-split white birch appears ahead. Stepping half a pace forward, Valeria touches the brass-tagged ribbon."
            )
          },
          {
            speaker: "valeria",
            text: L(
              "Стрічка наша, завдання виконано... Стривай! Не рухайся, Петре — чуєш шум у густому ялиннику праворуч?!",
              "Ribbon secured, mission accomplished... Wait! Hold still, Petro—hear that heavy movement inside the spruce thicket to our right?!"
            )
          },
          {
            text: L(
              "Тієї ж секунди чорні лапи ялин шалено здригаються з різким тріском гілок, лунає дивне пирхання, і з густої пітьми просто на них спалахують два хижі смарагдово-зелені ока!",
              "That very split-second dark spruce boughs thrash wildly with snapping twigs, an eerie snort echoes low, and twin glowing emerald-green eyes blaze straight out of pitch darkness!"
            )
          },
          {
            speaker: "valeria",
            text: L(
              "Петре, збоку в кущах звір чи засідка — світи ліхтарем!",
              "Petro, right flank inside the brush—wild beast or ambush, raise the lantern!"
            )
          }
        ];
      },
      choicePrompt: () => L("З гущавини спалахують зелені очі й лунає шурхіт! Твої дії?", "Glowing eyes and sudden rustling burst from the thicket! What do you do?"),
      choices: () => [
        {
          label: L("Рішуче затулити собою супутника й високо підняти ліхтар уперед", "Step protectively in front of your partner and raise the lantern high"),
          effects: { dignity: 3, moral: 2 },
          onSelect: (st) => {
            const p = (st && st.flags && st.flags.couragePartner) || "valeria";
            st.affection = st.affection || {};
            st.affection[p] = Math.min(100, (st.affection[p] || 0) + 3);
          },
          next: "spring_camping_reveal_brave"
        },
        {
          label: L("Міцно стиснути руку партнера, спрямувати промінь у кущі й спокійно гукнути", "Hold your partner's hand fast, aim the beam squarely at the eyes, and call out calmly"),
          effects: { dignity: 2 },
          onSelect: (st) => {
            const p = (st && st.flags && st.flags.couragePartner) || "valeria";
            st.affection = st.affection || {};
            st.affection[p] = Math.min(100, (st.affection[p] || 0) + 3);
          },
          next: "spring_camping_reveal_brave"
        },
        {
          label: L("Здригнутися від несподіванки й перечепитися за слизьке коріння", "Flinch backward in alarm over a mossy pine root and nearly drop the lantern"),
          effects: { dignity: -3 },
          next: "spring_camping_reveal_coward"
        }
      ]
    },

    spring_camping_reveal_brave: {
      bg: "ural_forest_camp",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          cg: null,
          speaker: "bolbochan",
          text: L(
            "Петро непохитно затуляє плечем супутника й підіймає латунний ліхтар високо над головою, розтинаючи ялинову темряву рівним золотим променем: «Ану виходь на світло, лісовику!»",
            "Without a tremor Petro steps protectively forward and hoists the brass storm lantern high, slicing straight into the dark spruce boughs with steady golden light: 'Step out into the beam, wood-spirit!'"
          )
        },
        {
          speaker: "cat",
          stage: { left: { char: "cat" } },
          text: L(
            "Із грізних кущів поважно вистрибує... кіт Товариш Шредінгер із сосновою шишкою на хвості й обурено мружить свої смарагдові очі на ліхтар: «Мур-р-мяв!»",
            "Out of the terrifying thicket trots... Comrade Schrödinger with a pinecone snagged on his tail, squinting his glowing emerald eyes indignantly at the lantern: 'Mrrrow-mew!'"
          )
        },
        {
          speaker: "bubnov",
          stage: { right: { char: "bubnov", expr: "blush" } },
          text: L(
            "Слідом із ялинника незграбно вивалюється червоний від зніяковіння молодший технік Семен Бубнов, тримаючи в руках велику ялинову гілку для шумових ефектів: «Тьху ти, Шредінгере, всю таємну спецоперацію видав за метелика!»",
            "Right behind the cat tumbles a beet-red junior technician Semyon Bubnov clutching a leafy pine branch he had been shaking for spooky sound effects: 'Drat it, Schrödinger, you blew our whole covert ambush chasing a moth!'"
          )
        },
        {
          speaker: "bubnov",
          text: L(
            "Вибачайте, товаришу полковнику! Тітка Клава й Тарас видали мені дві плитки пайкового шоколаду, щоб я перевірив хоробрість пар біля берези, а ви навіть оком не моргнули!",
            "Begging pardon, Comrade Colonel! Klava and Taras paid me two ration chocolate bars to rattle everyone's nerves by the split birch—and you didn't even flinch!"
          )
        },
        {
          clearStage: true,
          text: L(
            "Напруга миттєво розривається теплим, полегшеним сміхом, і вдячна долоня партнера міцніше стискає Петрову руку за непохитну витримку перед невідомістю. Навіть Товариш Шредінгер схвально треться об халяву Петрового чобота.",
            "Midnight tension dissolves instantly into warm, relieved laughter as an admiring hand squeezes Petro's arm for standing rock-steady before the unknown. Even Comrade Schrödinger rubs approvingly against Petro's boot."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Знімаймо нашу чесну стрічку з берези — а тебе, Семене, беремо під конвой назад до багаття, поки ти справжнього ведмедя гілкою не розбудив.",
            "Let's untie our hard-won ribbon from the birch—and we're escorting you back to the bonfire, Semyon, before that pine branch wakes an actual bear."
          )
        },
        {
          text: L(
            "Повертаючись пліч-о-пліч під травневими зорями до теплого багаття з муркотливим котом на руках, вони забирають із собою у двадцять другий тиждень тиху гордість і особливу близькість.",
            "Walking shoulder-to-shoulder beneath wheeling May stars back toward the glowing campfire with a purring cat in tow, they carry quiet pride and deeper closeness home into Week 22."
          )
        }
      ],
      next: (st) => {
        st.week = 22;
        return "week_weekday_hub";
      }
    },

    spring_camping_reveal_coward: {
      bg: "ural_forest_camp",
      music: "comedy",
      clearStage: true,
      lines: () => [
        {
          cg: null,
          text: L(
            "Від несподіваного спалаху зелених очей Петро різко сахається назад, чіпляється підбором за слизьке моховите коріння й мало не сідає просто в папороть! Лише швидка рука супутника в останню мить перехоплює за дужку штормовий ліхтар.",
            "Startled by the sudden green eyes, Petro jerks backward, hooks one heel over a slick mossy pine root, and nearly lands flat in the ferns! Only his partner's quick hand catches the brass storm lantern half an inch above the needles."
          )
        },
        {
          speaker: "cat",
          stage: { left: { char: "cat" } },
          text: L(
            "Із моторошних хащів велично виходить кіт Товариш Шредінгер, осудливо дивиться на розгубленого полковника й демонстративно починає вмивати лапу: «Мяу-прр...»",
            "Out of the fearsome brush strolls Comrade Schrödinger, fixing the ruffled colonel with profound feline judgment before calmly licking one front paw: 'Mew-prrr...'"
          )
        },
        {
          speaker: "bubnov",
          stage: { right: { char: "bubnov", expr: "smile" } },
          text: L(
            "З-за ялини визирає спантеличений Семен Бубнов із сухою сосновою гілкою в руках: «Ого, товаришу полковнику... невже моя імітація уральської рисі за Клавин шоколад вийшла аж настільки переконливою?!»",
            "Peeking out behind the spruce stands an astonished Semyon Bubnov holding a leafy pine branch: 'Whoa, Comrade Colonel... was my Ural lynx rustling for Klava's chocolate really that convincing?!'"
          )
        },
        {
          speaker: "bolbochan",
          clearStage: true,
          text: L(
            "Кхм... Петро поважно струшує глицю з рукавів і підкручує вуса: «Це був класичний тактичний відхід для оцінки сектору обстрілу, Семене, запам'ятай цей маневр!»",
            "Ahem... Petro brushes pine needles off his coat with heroic dignity and smooths his mustache: 'That was a textbook tactical flanking step to widen the lantern arc, Semyon—take notes!'"
          )
        },
        {
          text: L(
            "Виправдання не дурить ні усміхненого партнера, ні хитрого кота, проте добродушні жарти швидко переходять у теплий спільний сміх, коли вони разом відв'язують стрічку з розколотої берези.",
            "That alibi fools neither his laughing partner nor the smug cat, yet gentle teasing soon melts into affectionate warmth as they untie their keepsake ribbon from the split birch together."
          )
        },
        {
          text: L(
            "Навіть із легенько зачепленою гідністю вусів зворотна дорога під рукою крізь зоряний травневий бір залишає на серці світлу радість перед поверненням у двадцять другий тиждень.",
            "Even with slightly ruffled mustache dignity, walking arm-in-arm back through the starlit May pines leaves every heart glowing before Monday's return to Week 22."
          )
        }
      ],
      next: (st) => {
        st.week = 22;
        return "week_weekday_hub";
      }
    },

    event_spring_kalyna_sunset: {
      chapter: () => L("Тиждень 22 — Цвіт калини над вечірнім озером", "Week 22 — Kalyna Blossoms Over the Sunset Lake"),
      bg: "kalyna_lake_sunset",
      music: "verkhovyno",
      note: "ukrainian_kalyna",
      clearStage: true,
      onEnter: (st) => {
        st.flags = st.flags || {};
        st.flags.springKalynaDone = true;
      },
      lines: () => [
        {
          text: L(
            "Кінець травня огортає тихий берег озера за старим монастирським садом розплавленою міддю й медовим передвечірнім світлом. Лагідний вітерець ледь морщить золоте дзеркало води біля очерету.",
            "Late May bathes the quiet lakeshore beyond the old monastery orchard in molten copper and honeyed sunset light. A soft evening breeze barely ripples the golden mirror beside the reeds."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Йдучи вузькою стежкою на тонкий солодкувато-мигдалевий аромат, Петро раптом зупиняється на схилі над водою, вражений несподіваним дивом серед суворого Уралу.",
            "Following a delicate honey-almond fragrance along the narrow bank path, Petro halts above the cove, transfixed by an unexpected miracle blooming amid the stern Urals."
          )
        },
        {
          text: L(
            "Просто над золотим плесом схилив розлогі віти старий кущ справжньої української калини, посаджений тут колись давно переселенцями з Полтавщини, весь укритий сотнями мереживних білосніжних суцвіть!",
            "Overhanging the golden water leans an ancient bush of true Ukrainian kalyna—planted decades ago by exiled Poltava settlers—crowned in hundreds of lacy snow-white blossom clusters!"
          )
        },
        {
          speaker: "sofiya",
          stage: { center: { char: "sofiya", expr: "smile" } },
          text: L(
            "Господи, Петре, поглянь... Софія підходить тихо й трепетно бере в долоні важке біле гроно цвіту, не зриваючи жодної пелюстки: «Біла калина в цвіту — як наречена над водою, жива душа нашого дому».",
            "Good heavens, Petro, look... Sofiya steps softly forward, cradling a heavy white blossom umbel without plucking a petal: 'White kalyna in full bloom—like a bride above the water, the living soul of home.'"
          )
        },
        {
          speaker: "sofiya",
          text: L(
            "Восени її кетяги стануть багряними, мов краплі крові й незламної пам'яті, а навесні цей білий цвіт співає в кожній нашій пісні про надію, чистоту й повернення.",
            "Come autumn its clusters turn scarlet as drops of blood and undying memory, yet in May this snowy bloom sings in every Ukrainian song of hope, tenderness, and homecoming."
          )
        },
        {
          clearStage: true,
          text: L(
            "На вечірній берег по одному сходяться друзі після зміни: Валерія заворожено зупиняється біля води, Дар'я стишує свій широкий крок, а Марта швидко замальовує симетрію білих суцвіть у записник.",
            "One by one evening strollers gather along the golden shore after lab shift: Valeria pauses spellbound near the water, Darya softens her stride, and Marta sketches the lace-like florets."
          )
        },
        {
          speaker: "nino",
          text: L(
            "Яка ніжна краса... Ніно вдихає медовий дух цвіту, а Клава задумливо усміхається, згадуючи білі дворики з калиною та акацією на околицях сонячної Одеси.",
            "What delicate beauty... Nino breathes the honeyed blossom scent while Klava smiles wistfully, recalling whitewashed courtyards shaded by kalyna and acacia outside sunny Odesa."
          )
        },
        {
          speaker: "rajesh",
          text: L(
            "Гена стиха наспівує народний куплет про червону калину, а доктор Раджеш милується тим, як білі корони цвіту відбиваються у багряному озері, мов плавучі лотосові світильники на Гангу.",
            "Gena murmurs an old folk verse of kalyna leaning over water while Dr. Rajesh admires how the snowy crowns mirror floating lotus lamps across a crimson Ganges dusk."
          )
        },
        {
          text: L(
            "Поступово голоси стихають — компанія повертається до садового столу пити вечірній чай, тактовно залишаючи затишну дерев'яну лавку під квітучим калиновим гіллям вільною.",
            "Gradually voices drift away toward the orchard tea table, thoughtfully leaving the quiet wooden bench beneath the overhanging kalyna boughs open for two."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Сонце вже торкається верхівок далекого бору, розсипаючи золоті іскри по воді крізь білий цвіт. Петро обертається, щоб запросити одну близьку душу розділити з ним цю неповторну мить заходу сонця.",
            "As the low sun grazes distant pine crowns, scattering golden sparks through snowy blossoms across the lake, Petro turns to invite one special soul to share this quiet sunset."
          )
        }
      ],
      choicePrompt: () => L("З ким залишитися під квітучою калиною на заході сонця?", "With whom will you linger beneath the blooming kalyna at sunset?"),
      choices: () => [
        {
          label: L("Запросити Валерію зустріти тихий захід сонця над водою", "Invite Valeria to watch the golden sunset together by the water"),
          effects: { affection: { valeria: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.kalynaSunsetPartner = "valeria"; },
          next: "kalyna_sunset_companion"
        },
        {
          label: L("Залишитися з Софією під білим цвітом полтавської калини", "Stay beside Sofiya beneath the snowy Poltava kalyna blossoms"),
          effects: { affection: { sofiya: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.kalynaSunsetPartner = "sofiya"; },
          next: "kalyna_sunset_companion"
        },
        {
          label: L("Запросити Дар'ю на тиху вечірню розмову під калиновим віттям", "Invite Darya to share a quiet evening hour under the kalyna boughs"),
          effects: { affection: { darya: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.kalynaSunsetPartner = "darya"; },
          next: "kalyna_sunset_companion"
        },
        {
          label: L("Покликати Марту помилуватися білими суцвіттями й золотим плесом", "Invite Marta to admire the snowy florets and golden ripples"),
          effects: { affection: { marta: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.kalynaSunsetPartner = "marta"; },
          next: "kalyna_sunset_companion"
        },
        {
          label: L("Запросити Клаву розділити спокій травневого вечора", "Invite Klava to share the tranquil golden hour ashore"),
          effects: { affection: { klava: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.kalynaSunsetPartner = "klava"; },
          next: "kalyna_sunset_companion"
        },
        {
          label: L("Залишитися з Ніно слухати вечірній шепіт озера й цвіту", "Linger with Nino listening to the sunset lake and rustling blossoms"),
          effects: { affection: { nino: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.kalynaSunsetPartner = "nino"; },
          next: "kalyna_sunset_companion"
        },
        {
          label: L("Запросити Гену посидіти вдвох над тихою вечірньою водою", "Invite Gena to sit side by side beside the sunset cove"),
          effects: { affection: { gena: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.kalynaSunsetPartner = "gena"; },
          next: "kalyna_sunset_companion"
        },
        {
          label: L("Покликати доктора Раджеша на поетичну бесіду під калиною", "Invite Dr. Rajesh for a poetic twilight conversation beneath the kalyna"),
          effects: { affection: { rajesh: 4 } },
          onSelect: (st) => { st.flags = st.flags || {}; st.flags.kalynaSunsetPartner = "rajesh"; },
          next: "kalyna_sunset_companion"
        }
      ]
    },

    kalyna_sunset_companion: {
      bg: "kalyna_lake_sunset",
      cg: "cg_kalyna_sunset_date",
      music: "nich_misiachna",
      clearStage: true,
      lines: (st) => {
        const p = (st && st.flags && st.flags.kalynaSunsetPartner) || "sofiya";
        if (p === "valeria") {
          return [
            {
              text: L(
                "Валерія сідає поруч із Петром на стару дерев'яну лавку під розлогим шатром квітучої білої калини. Вечірнє сонце золотить тиху воду озера, змиваючи з її обличчя всю втому суворих буднів.",
                "Valeria settles beside Petro on the weathered wooden bench beneath an overarching canopy of snowy kalyna blossoms. Low evening sun turns the lake to liquid gold, washing every trace of daily strain from her face."
              )
            },
            {
              speaker: "valeria",
              text: L(
                "Я ніколи раніше не бачила, як цвіте українська калина так близько над водою, Петре. У кожному суцвітті — мов маленьке мереживне коло білих зірок навколо живого серця.",
                "I have never seen Ukrainian kalyna bloom this close above the water before, Petro. Every white cluster looks like a lace ring of stars guarding a living center."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Кажуть, калина приживається лише там, де її садили добрі руки з тугою за домом. Добре, що ти прийшла сюди сьогодні без поспіху й без папок під пахвою, Валеріє.",
                "Folks say kalyna takes root only where gentle hands planted it out of love for home. I am glad you came down to the shore unhurried and free of dossiers tonight, Valeria."
              )
            },
            {
              speaker: "valeria",
              text: L(
                "Усе моє життя мене вчили бачити у світі лише загрози, протоколи й накази з Москви. А поруч із тобою під цим білим цвітом я вперше відчуваю тишу, за яку хочеться триматися обома руками.",
                "All my life I was trained to view the world solely through threats, protocols, and Moscow directives. Sitting beside you under these white blossoms, I finally feel a peace worth holding onto with both hands."
              )
            },
            {
              text: L(
                "Теплий подих вітру з озера струшує кілька дрібних білих пелюсток на її сріблясто-золоті коси й плече. Валерія не змахує їх — лише повільно повертає голову до Петра з глибокою, беззахисною ніжністю.",
                "A warm sigh of lake wind drifts several tiny white petals onto her silver-blonde braids and shoulder. Rather than brushing them off, Valeria turns toward Petro with deep, unguarded tenderness."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Коли все це скінчиться, я хочу показати тобі справжні калинові гаї над Россю й Дніпром, де немає жодної сторожової вишки.",
                "Once all this ends, Valeria, I want to show you wild kalyna groves along the Ros and the Dnipro without a single watchtower on the horizon."
              )
            },
            {
              speaker: "valeria",
              text: L(
                "Не обіцяй того, від чого в мене стискається серце, полковнику... або обіцяй так міцно, щоб ми обоє дожили до того вечора.",
                "Do not promise things that make my heart ache so fiercely, Colonel... unless you intend to hold that vow until we both reach that shore alive."
              )
            },
            {
              text: L(
                "Її долоня тихо лягає поверх руки Петра на теплій дошці лавки, поки багряне сонце торкається протилежного берега озера.",
                "Her hand slips quietly atop Petro's palm on the sun-warmed bench plank as the crimson sun kisses the far rim of the lake."
              )
            }
          ];
        }
        if (p === "darya") {
          return [
            {
              text: L(
                "Висока Дар'я незвично тихо опускається на лавку під навислими білими гронами калини, витягнувши ноги до самої кромки золотистої води. Від її звичної гучної бравади залишається тільки лагідна вечірня усмішка.",
                "Tall Darya sits unusually quiet on the shoreline bench beneath low-hanging white kalyna clusters, stretching her boots toward the golden water's edge. All her usual loud bluster melts into a soft evening smile."
              )
            },
            {
              speaker: "darya",
              text: L(
                "У нас у станиці над Доном біля бабиного тину теж росла стара калина, Петре. Мама пекла пироги восени, а навесні ми ховалися в її білому цвіту й загадували бажання на першу зорю.",
                "Back in our Cossack village above the Don, an old kalyna bush grew right beside my grandmother's fence, Petro. Every spring we hid under its white blossoms to make wishes on the first evening star."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "І про що ж загадує бажання сьогодні грізна сержантка Дар'я, дивлячись на це вечірнє плесо?",
                "And what wish does formidable Sergeant Darya make tonight while watching these golden ripples?"
              )
            },
            {
              speaker: "darya",
              text: L(
                "Раніше мріяла про ордени та рекорди... а тепер хочу просто сидіти отак біля тихої води з людиною, якій не треба нічого доводити кулаками.",
                "Used to wish for medals and records... yet tonight all I want is sitting beside quiet water next to someone who never asks me to prove my worth with fists."
              )
            },
            {
              text: L(
                "Дар'я трохи червоніє у мідному промінні заходу сонця й обережно торкається пальцем білосніжної пелюстки над головою. Її сильне плече м'яко прихиляється до Петрового плеча.",
                "Flushing faintly in the copper sunset glow, Darya touches one snowy petal overhead with surprising delicacy. Her strong shoulder leans gently against Petro's own."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Ти маєш рідкісний дар берегти людей навколо себе, Дар'є, і за цією силою видно дуже ніжну душу. Тут, під калиною, можеш просто бути собою.",
                "You carry a rare gift for shielding everyone around you, Darya, and behind that strength lives a remarkably tender heart. Beneath this kalyna you need only be yourself."
              )
            },
            {
              speaker: "darya",
              text: L(
                "Ох, Петре Миколайовичу, ще два таких слова — і я просто покладу голову тобі на плече до самого ранку! Мовчи вже й дивись, яке золото на воді.",
                "Careful, Petro Mykolayovych—two more sentences like that and I'll rest my head on your shoulder till sunrise! Hush now and watch how gold the water turns."
              )
            },
            {
              text: L(
                "Вона справді схиляє голову йому на плече з тихим щасливим зітханням, слухаючи плескіт озерної хвилі в очереті.",
                "True to her word, she rests her head lightly against his shoulder with a contented sigh as gentle lake ripples lap the reeds."
              )
            }
          ];
        }
        if (p === "marta") {
          return [
            {
              text: L(
                "Марта відкладає на край лавки свій відкритий альбом з ескізами й замріяно дивиться крізь біле мереживо калинового цвіту на вогняну доріжку сонця по воді. У її очах за окулярами відбивається тепле вечірнє небо.",
                "Setting her open sketchbook aside on the bench corner, Marta gazes through lacy white kalyna crowns toward the fiery sun-path shimmering across the water. Warm evening sky glows behind her spectacles."
              )
            },
            {
              speaker: "marta",
              text: L(
                "Поглянь на будову суцвіття, Петре: великі білі квітки по краях не дають плодів — вони існують лише для краси, щоб захищати й привертати світло до маленьких квіток усередині!",
                "Look at the architecture of each cluster, Petro: those large snowy outer florets bear no fruit—they exist purely for beauty, calling light and pollinators toward the tiny fertile blossoms inside!"
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Навіть у квітучій калині ти бачиш дивовижну гармонію природи, Марто. Краса, яка захищає життя всередині — це дуже схоже на те, як ми тримаємося тут разом.",
                "Even inside a blooming kalyna bush you uncover nature's tender geometry, Marta. Beauty forming a ring to shelter living hope within—much like our little circle surviving here together."
              )
            },
            {
              speaker: "marta",
              text: L(
                "У Празі біля Петршинських садів у травні так само пахло білим цвітом над річкою... Інколи я боялася, що за роки неволі моє серце перетвориться на суху таблицю логарифмів.",
                "Along Petrin Hill in Prague every May carried this very fragrance of white blossoms above the river... Sometimes I feared years of captivity might dry my heart into a cold table of logarithms."
              )
            },
            {
              text: L(
                "Вона переводить погляд на Петра, і в золотому надвечір'ї її щоки заливає ніжний рожевий рум'янець. Маленькі пальці Марти довірливо торкаються його долоні.",
                "Turning her gaze toward Petro in the honeyed dusk, her cheeks warm with a soft rose blush. Marta's small fingers reach trustingly to brush his palm."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Твоє серце живе й світле, як цей весняний берег, Марто — воно зігріває кожного, хто працює поруч із тобою.",
                "Your heart remains as vivid and alive as this spring shore, Marta—it warms everyone fortunate enough to stand near you."
              )
            },
            {
              speaker: "marta",
              text: L(
                "Тому що ти навчив мене знову вірити в майбутнє за межами колючого дроту, Петре. Запам'ятаймо цей вечір під калиною до найменшої пелюстки.",
                "Because you taught me to believe in a future beyond barbed wire again, Petro. Let us memorize this evening under the kalyna down to its smallest white petal."
              )
            },
            {
              text: L(
                "Пригорнувшись до його плеча, Марта заплющує очі, вдихаючи медовий подих калини над тихим вечірнім озером.",
                "Nestling close against his shoulder, Marta closes her eyes and breathes the honeyed kalyna breeze drifting off the tranquil sunset lake."
              )
            }
          ];
        }
        if (p === "klava") {
          return [
            {
              text: L(
                "Клава сідає на край дерев'яної лавки під білосніжним гіллям калини незвично мовчазна й замислена, знявши свій легкий весняний шарф. Золоте світло заходу сонця м'яко лягає на її обличчя.",
                "Uncharacteristically quiet and reflective, Klava settles onto the wooden bench beneath snowy kalyna boughs, loosening her spring silk scarf. Honeyed sunset light softens every contour of her face."
              )
            },
            {
              speaker: "klava",
              text: L(
                "Знаєш, Петрику, я звикла жартувати на кожному кроці, бо сміх — найкраща броня, коли живеш на краю прірви. Але під цією білою калиною над водою навіть мені не хочеться грати жодної ролі.",
                "You know, Petryk, I crack jokes around every corner because laughter makes the finest armor when living beside a precipice. Yet beneath this white kalyna over still water, even I have no wish to act."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Тоді не грай, Клаво — просто побудь тут у тиші. Ти віддаєш стільки тепла іншим, що маєш повне право на власний спокійний вечір.",
                "Then drop every curtain tonight, Klava—simply rest in the quiet. You pour so much warmth into sheltering everyone else that you deserve a peaceful sunset of your own."
              )
            },
            {
              speaker: "klava",
              text: L(
                "Під Балтою в моєї бабусі ріс такий самий старий кущ калини біля криниці, і весь травень двір стояв білий, мов у весільному вбранні... Я не бачила того цвіту з сорок першого року.",
                "Outside Balta my grandmother kept an old kalyna bush just like this beside her well, turning the whole courtyard bridal white every May... I haven't smelled that bloom since forty-one."
              )
            },
            {
              text: L(
                "У кутиках її очей зблискує прозора волога, в якій відбивається червоно-золоте сонце над озером. Петро бере її теплу долоню у свої руки, даруючи мовчазну надійну опору.",
                "Bright moisture glistens at the corners of her lashes, catching the copper-gold sun sinking across the water. Petro cradles her warm hand gently between both of his in steady reassurance."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Ми ще побачимо квітучі сади на півдні, Клаво — і над криницями, і над самим морем. А сьогодні нехай ця калина квітне тут для тебе.",
                "We shall see southern orchards bloom again, Klava—beside courtyard wells and right down to the sea. Until that day comes, let this kalyna flower here for you."
              )
            },
            {
              speaker: "klava",
              text: L(
                "Якби не ти, мій дорогий полковнику, я б давно забула, як це — вірити чоловічому слову без розписок і печаток. Обійми мене за плечі, поки сонце ще над водою.",
                "Were it not for you, my dear Colonel, I would have forgotten long ago what it feels like trusting a man's word without receipts or seals. Put an arm round my shoulders while the sun still holds."
              )
            },
            {
              text: L(
                "Вдячно притулившись до його грудей під мереживною тінню білого цвіту, Клава дивиться, як золоті кола повільно розходяться вечірнім плесом.",
                "Leaning gratefully against his chest beneath lace-like white blossom shadows, Klava watches golden ripples widen slowly across the quiet cove."
              )
            }
          ];
        }
        if (p === "nino") {
          return [
            {
              text: L(
                "Ніно легенько торкається білих пелюсток калини кінчиками пальців і сідає поруч із Петром на садову лавку над озером. Її темні кучері відливають теплою бронзою в промінні призахідного сонця.",
                "Brushing snowy kalyna petals with light fingertips, Nino sits beside Petro along the lakeside bench. Her dark curls catch warm bronze highlights from the low evening sun."
              )
            },
            {
              speaker: "nino",
              text: L(
                "У Грузії ми так само ніжно співаємо про квітучий мигдаль і гранат, як ви, українці, співаєте про свою калину над водою. У кожному цьому білому суцвітті відчувається чиясь довга любов і туга.",
                "In Georgia we sing of almond and pomegranate blossoms with the very same tenderness Ukrainians pour into songs of kalyna over water. Every white crown here holds someone's enduring love and longing."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Полтавські переселенці посадили цей кущ далеко від батьківщини, щоб їхні діти знали, як пахне українська весна. І ось через десятиліття він дочекався нас із тобою, Ніно.",
                "Exiled Poltava families planted this bush far from home so their children would remember the scent of Ukrainian spring. Decades later it waited patiently to bloom for the two of us, Nino."
              )
            },
            {
              speaker: "nino",
              text: L(
                "Значить, жодне добре зерно й жодне щире почуття не пропадають марно навіть на чужій землі! Коли я сиджу біля тебе в такий вечір, мені здається, що весь світ нарешті знайшов правильну гармонію.",
                "Which proves no good seed and no honest love ever perishes in vain, even in foreign soil! Sitting beside you on an evening like this makes the whole fractured world feel balanced again."
              )
            },
            {
              text: L(
                "Золотистий відблиск води тремтить на її обличчі, коли Ніно повертається до Петра з променистою й водночас тихою усмішкою. Їхні пальці природно переплітаються між білими пелюстками, що впали на лавку.",
                "Golden water-light shimmers across Nino's cheek as she turns toward Petro with a radiant yet intimate smile. Their fingers entwine naturally amid fallen white petals scattered along the bench."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Твоє світло й відвага роблять легшим кожен день у цих стінах, Ніно. З тобою навіть холодна північ розквітає весною.",
                "Your warmth and quiet courage lighten every single day inside these walls, Nino. Beside you even the cold north bursts into spring."
              )
            },
            {
              speaker: "nino",
              text: L(
                "Запам'ятай це золоте небо над калиною, Петре — колись я намалюю його аквареллю на нашій веранді під Тбілісі чи Києвом.",
                "Hold this golden sky above the kalyna fast in memory, Petro—someday I shall paint it in watercolors on our veranda outside Tbilisi or Kyiv."
              )
            },
            {
              text: L(
                "Ніно тихо кладе щоку на його плече, наспівуючи без слів лагідну мелодію під шелест квітучих гілок.",
                "Resting her cheek softly against his shoulder, Nino hums a wordless melody in harmony with the rustling blossom boughs."
              )
            }
          ];
        }
        if (p === "gena") {
          return [
            {
              text: L(
                "Гена обережно сідає поруч із Петром під шатром білої калини, заворожено вдивляючись у мідно-золоту гладінь озера. Вечірня тиша знімає з обличчя молодого інженера всю звичну тривогу.",
                "Gena sits carefully beside Petro under the snowy kalyna canopy, gazing spellbound across the copper-gold mirror of the lake. Evening stillness lifts every trace of anxious tension from the young engineer's face."
              )
            },
            {
              speaker: "gena",
              text: L(
                "У нас на Поліссі біля старого човна завжди схилялася точно така біла калина в травні, Петре... Коли закриваю очі й чую цей медовий запах, здається, ніби ніякої війни й шарашки ніколи не було.",
                "Back home in Polissia an old white kalyna leaned right over our moored rowboat every May just like this, Petro... Closing my eyes and breathing this honeyed scent makes war and the sharashka vanish completely."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Тому ця квітка й пережила всі бурі на уральському березі, Гено — щоб нагадати нам, хто ми є насправді. Я радий розділити цей тихий захід сонця саме з тобою.",
                "That is why this bush weathered every northern storm ashore, Gena—to remind us who we truly are beneath it all. I am glad to share this quiet sunset beside you."
              )
            },
            {
              speaker: "gena",
              text: L(
                "Справді зі мною, коли навколо стільки яскравих і сміливих людей?.. Ти навіть не уявляєш, Петре, скільки сил мені дає кожна хвилина, коли ти просто поруч.",
                "Truly with me, out of so many brilliant, fearless people around us?.. You cannot imagine, Petro, how much strength every quiet minute at your side gives me."
              )
            },
            {
              text: L(
                "У вечірньому золоті Гена ніяково опускає вії, але вперше не ховає свого щирого, глибокого погляду, коли Петро тепло кладе долоню на його руку.",
                "Bathed in sunset gold, Gena lowers his lashes shyly yet for once does not hide his sincere, shining gaze when Petro rests a warm palm over his hand."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "У твоєму серці більше чистоти й вірності, ніж у цілих академіях, Гено. Ніколи не сумнівайся в тому, як багато ти для мене значиш.",
                "Your heart carries more honesty and steadfast loyalty than entire academies, Gena. Never doubt for an instant how deeply you matter to me."
              )
            },
            {
              speaker: "gena",
              text: L(
                "Якщо після всього цього ми повернемося додому, я посаджу таку саму калину під вікном своєї майстерні — на згадку про наш травневий вечір над озером.",
                "When we finally make it home beyond all this, I'll plant a kalyna bush right beneath my workshop window in memory of our May sunset beside this lake."
              )
            },
            {
              text: L(
                "Пліч-о-пліч у спокої білого цвіту вони мовчки проводжають останній багряний промінь сонця за дальній сосновий обрій.",
                "Shoulder to shoulder within the snowy blossom hush, they watch the last crimson sunbeam slip silently beyond the distant pine horizon."
              )
            }
          ];
        }
        if (p === "rajesh") {
          return [
            {
              text: L(
                "Доктор Раджеш неквапливо сідає поруч із Петром під білосніжним гіллям калини, склавши руки з тихим благоговінням перед вечірньою красою озера. Багряно-золота вода мерехтить просто біля їхніх ніг.",
                "Dr. Rajesh settles unhurriedly beside Petro beneath the snowy kalyna boughs, folding his hands in quiet reverence before the glowing lake. Crimson-and-gold ripples shimmer right at their feet."
              )
            },
            {
              speaker: "rajesh",
              text: L(
                "Тепер я глибоко розумію, чому в українських піснях калина — це не просто рослина, а живий символ безсмертної душі народу, Петре. Її білий цвіт над золотою водою виглядає як благословення неба.",
                "Now I understand completely why Ukrainian songs revere kalyna not merely as a shrub, Petro, but as the living emblem of an undying spirit. Its white bloom overhanging golden water feels like a benediction."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "Хтось із вигнанців привіз сюди гілочку чи насіння з Полтавщини крізь сльози й етапи, щоб залишити слід рідного дому. А сьогодні ми з тобою сидимо в її тіні як вільні люди.",
                "Some exiled family carried a cutting or seed from Poltava through tears and prison trains just to root one memory of home here. And tonight you and I sit beneath its shade as free spirits."
              )
            },
            {
              speaker: "rajesh",
              text: L(
                "Від Калькутти до Києва і до цього тихого уральського берега простяглася дивна невидима нитка, яка звела нас разом. Серед холодного розрахунку атомного століття твоя присутність стала моїм найтеплішим прихистком, Петре.",
                "From Calcutta to Kyiv and out to this quiet Ural shore runs a remarkable unseen thread that brought our paths together. Amid the cold equations of the atomic age, your company has become my warmest sanctuary, Petro."
              )
            },
            {
              text: L(
                "Дрібні білі пелюстки калини повільно кружляють у вечірньому повітрі, сідаючи на золоту поверхню озера. Темні очі Раджеша світяться спокійною, безмежною ніжністю, коли його пальці торкаються Петрової руки.",
                "Tiny white kalyna petals spiral lazily through the warm dusk air, coming to rest like stars across golden water. Rajesh's dark eyes shine with serene, boundless affection as his fingers meet Petro's hand."
              )
            },
            {
              speaker: "bolbochan",
              text: L(
                "І для мене твоя мудрість та щира душа стали справжньою опорою у темні часи, Раджеше. Я щасливий, що цей травневий вечір належить нам обом.",
                "Your wisdom and generous spirit have anchored me through our darkest winter hours just the same, Rajesh. I am grateful this golden May evening belongs to us both."
              )
            },
            {
              speaker: "rajesh",
              text: L(
                "Тагор писав: «Квітка дарує свій аромат навіть тій ночі, яка забирає світло дня». Побудьмо в цьому ароматі мовчки, друже мій сердечний, поки сходить перша зоря.",
                "Tagore once wrote: 'The blossom yields its fragrance freely even to the night that takes away the sun.' Let us linger quietly within that fragrance, dearest friend, until the first evening star awakes."
              )
            },
            {
              text: L(
                "У глибокій гармонії двох споріднених сердець вони спостерігають, як золоте озеро поволі огортається оксамитовими весняними сутінками.",
                "Bound in the quiet harmony of kindred hearts, they watch the golden cove slip gently into velvet spring twilight."
              )
            }
          ];
        }
        return [
          {
            text: L(
              "Софія й Петро сідають пліч-о-пліч на стару дерев'яну лавку під шатром білосніжної полтавської калини, що схилилася над золотим плесом. Вечірнє сонце просвічує крізь мереживні пелюстки, огортаючи їх м'яким медовим сяйвом.",
              "Sofiya and Petro sit side by side on the weathered wooden bench beneath the snowy Poltava kalyna overhanging the golden lake. Low sunset rays filter through lacy blossoms, wrapping them both in warm honeyed light."
            )
          },
          {
            speaker: "sofiya",
            text: L(
              "Знаєш, Петре, коли я вперше опинилася за колючим дротом на Уралі, мені снилося лише одне — що я більше ніколи не побачу, як навесні біліє калина над водою. А тепер ми сидимо під нею вдвох.",
              "When I first arrived behind barbed wire in the Urals, Petro, one recurring nightmare haunted me—that I would never again see white kalyna blooming above spring water. Yet here the two of us sit beneath its boughs."
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              "Хтось із наших земляків посадив її тут багато років тому як лист у майбутнє, Софіє — щоб ми не зламалися й пам'ятали дорогу додому.",
              "One of our countryfolk planted this bush years ago like a living letter sent forward in time, Sofiya—telling us never to break and never to forget the road home."
            )
          },
          {
            speaker: "sofiya",
            text: L(
              "У дитинстві бабуся казала: якщо двоє зустрінуть захід сонця під квітучою калиною з чистим серцем, жодна розлука вже не зможе розірвати їхню долю.",
              "My grandmother always said in Poltava: if two souls watch the sun set together beneath blooming white kalyna with honest hearts, no storm or separation on earth can sever their bond."
            )
          },
          {
            text: L(
              "Лагідний подих вітру обсипає їхні плечі легкими білими пелюстками, а на воді розходяться багряно-золоті кола. Софія підіймає на Петра очі, повні такої глибокої любові й довіри, що слова стають зайвими.",
              "A gentle breath of wind dusts their shoulders with snow-white petals while copper-gold rings widen across the cove. Sofiya lifts eyes brimming with such quiet love and trust that words scarcely seem needed."
            )
          },
          {
            speaker: "bolbochan",
            text: L(
              "Я пройшов війну, полон і цю шарашку заради того, щоб одного дня ми з тобою зустріли такий самий травневий вечір вільними на рідній землі, Софіє.",
              "I endured war, captivity, and this sharashka so that one day you and I shall watch this very same May sunset together as free people on our own native soil, Sofiya."
            )
          },
          {
            speaker: "sofiya",
            text: L(
              "Я вірю тобі більше, ніж власному диханню, мій рідний... Тримай мою руку міцно, поки сонце ховається за лісом.",
              "I trust you more deeply than my own breath, my dearest... Hold my hand close while the sun sinks behind the pines."
            )
          },
          {
            text: L(
              "Вона ніжно схиляє голову на Петрове плече, і їхні переплетені пальці покояться серед білих калинових пелюсток у золотому надвечір'ї.",
              "Leaning her head tenderly against Petro's shoulder, she lets their intertwined fingers rest amid fallen white kalyna petals in the golden hush."
            )
          }
        ];
      },
      choicePrompt: () => L("Що сказати у цій тихій золотій миті над водою?", "What will you share in this quiet golden moment by the water?"),
      choices: () => [
        {
          label: L("Ніжно зняти білу пелюстку калини з волосся й зберегти на пам'ять", "Gently brush a fallen white kalyna petal from their hair to keep in memory"),
          effects: { dignity: 2 },
          onSelect: (st) => {
            const p = (st && st.flags && st.flags.kalynaSunsetPartner) || "sofiya";
            st.affection = st.affection || {};
            st.affection[p] = Math.min(100, (st.affection[p] || 0) + 2);
          },
          next: "kalyna_sunset_epilogue"
        },
        {
          label: L("Дати тиху обіцянку зустріти разом наступну весну на волі", "Make a quiet promise to walk together beneath free spring blossoms someday"),
          effects: { moral: 2 },
          onSelect: (st) => {
            const p = (st && st.flags && st.flags.kalynaSunsetPartner) || "sofiya";
            st.affection = st.affection || {};
            st.affection[p] = Math.min(100, (st.affection[p] || 0) + 2);
          },
          next: "kalyna_sunset_epilogue"
        },
        {
          label: L("Мовчки пригорнути ближче, слухаючи вечірній шепіт води й цвіту", "Draw them closer in wordless harmony, listening to the evening ripples and bloom"),
          effects: { dignity: 1, moral: 1 },
          onSelect: (st) => {
            const p = (st && st.flags && st.flags.kalynaSunsetPartner) || "sofiya";
            st.affection = st.affection || {};
            st.affection[p] = Math.min(100, (st.affection[p] || 0) + 2);
          },
          next: "kalyna_sunset_epilogue"
        }
      ]
    },

    kalyna_sunset_epilogue: {
      bg: "kalyna_lake_sunset",
      cg: "cg_kalyna_sunset_date",
      music: "tender",
      clearStage: true,
      lines: () => [
        {
          text: L(
            "Останній вогняний край травневого сонця повільно зникає за далекими уральськими соснами, перефарбовуючи озеро в глибокий індиго, рожевий шовк і розплавлене срібло.",
            "The last fiery rim of the May sun slips silently behind distant Ural pines, repainting the lake in deep indigo, rose silk, and spun silver."
          )
        },
        {
          text: L(
            "Високо над білосніжним шатром калини спалахує перша чиста вечірня зоря, відбиваючись у тихій воді маленьким непогасним ліхтариком.",
            "High above the snow-white canopy of kalyna blossoms kindles the first clear evening star, mirrored across still water like an unquenchable little lantern."
          )
        },
        {
          text: L(
            "Теплий нічний легіт ледь ворушить гілля, і кілька легких білих пелюсток плавно опускаються на темне дзеркало затоки, пливучи поруч із зоряним відблиском.",
            "A warm twilight breeze stirs the boughs, drifting a quiet scatter of white petals onto the dark mirror of the cove beside the star's reflection."
          )
        },
        {
          speaker: "bolbochan",
          text: L(
            "Петро відчуває поруч спокійне тепло рідного плеча — живий якір, що тримає душу за тисячі кілометрів від Києва й Полтави.",
            "Petro feels the steady warmth of a trusted shoulder resting beside his own—a living anchor steadying his spirit thousands of kilometers from Kyiv and Poltava."
          )
        },
        {
          text: L(
            "Які б перевірки, тривоги й відліки лічильників Гейгера не чекали завтра за мурами Об'єкта 404, ця весняна година під калиною назавжди належить лише живим серцям.",
            "Whatever audits, alarms, and Geiger-counter countdowns await tomorrow behind the walls of Object 404, this spring hour beneath the kalyna belongs forever to living hearts."
          )
        },
        {
          text: L(
            "В очереті біля берега пробує першу срібну трель травневий соловейко, бережучи таємницю, яку не здатна записати жодна казенна тека.",
            "In the shoreline reeds a May nightingale ventures its first liquid silver trill, guarding a quiet truth no state dossier could ever capture."
          )
        },
        {
          text: L(
            "Повільно підвівшись разом у запашні весняні сутінки, вони неквапливо повертаються садовою стежкою на вогник монастирських вікон — назустріч новому тижню.",
            "Rising unhurriedly together into the fragrant spring twilight, they follow the lantern-lit orchard path homeward toward a brand-new week."
          )
        }
      ],
      next: (st) => {
        st.week++;
        return "week_weekday_hub";
      }
    }
  });
})();
