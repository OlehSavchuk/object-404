// INTERACTIVE BILINGUAL MINI-GAMES FOR OBJECT-404: WINTER OF WARM HEARTS
// 1. Spot Gena's Math Blunder (6 Bilingual Chalkboard Proofs)
// 2. Hold Bimba-1 at 99% (Vernier Dial with Fine Controls & Keyboard Support)
// 3. Klava's Midnight Boiler-Room Shortwave (5 Historical & Story Broadcasts with Fine-Tune Controls)

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  const GENA_PROOFS = [
    {
      titleUk: "Теорема №1: «Надстиснення П'ятакова» (ККД 400%!)",
      titleEn: "Theorem #1: 'Pyatakov Super-Compression' (400% Efficiency!)",
      lines: [
        {
          eqUk: "1)  Нехай  a = b  (початкова рівновага потоку нейтронів)",
          eqEn: "1)  Let  a = b  (initial neutron flux equilibrium)",
          bad: false
        },
        {
          eqUk: "2)  a² - b²  =  a·b - b²",
          eqEn: "2)  a² - b²  =  a·b - b²",
          bad: false
        },
        {
          eqUk: "3)  Скорочуємо:  (a + b)(a - b) / (a - b)  =  b(a - b) / (a - b)",
          eqEn: "3)  Cancel factor:  (a + b)(a - b) / (a - b)  =  b(a - b) / (a - b)",
          bad: true
        },
        {
          eqUk: "4)  ∴  2b = b   ⇒   Потужність «Бімби-1» = 400%!",
          eqEn: "4)  ∴  2b = b   ⇒   Bimba-1 Output = 400%!",
          bad: false
        }
      ],
      okUk: "✓ Влучно! Оскільки a = b, Гена поділив на (a - b) = 0! Проф. Бергер лагідно посміхається, а Раджеш подає спантеличеному Гені масала-чай («Крейда була мокра!»).",
      okEn: "✓ Bullseye! Since a = b, Gena divided by (a - b) = 0! Prof. Berger smiles kindly while beaming Raj hands flustered Gena warm masala chai ('The chalk was damp!')."
    },
    {
      titleUk: "Теорема №2: «Спростування Больцмана до сніданку»",
      titleEn: "Theorem #2: 'Refuting Boltzmann Before Breakfast'",
      lines: [
        {
          eqUk: "1)  S  =  k · ln(Ω)   (ентропія важководної ґратки)",
          eqEn: "1)  S  =  k · ln(Ω)   (entropy of heavy-water lattice)",
          bad: false
        },
        {
          eqUk: "2)  dQ / T  =  dS  ≥  0   (ізольована теплова камера)",
          eqEn: "2)  dQ / T  =  dS  ≥  0   (isolated thermal chamber)",
          bad: false
        },
        {
          eqUk: "3)  Відкидаємо зайвий мінус:  ΔS_повна = -|ΔS_ядра| < 0  (дармове тепло!)",
          eqEn: "3)  Drop minus sign:  ΔS_total = -|ΔS_core| < 0  (free heat!)",
          bad: true
        },
        {
          eqUk: "4)  ∴  Монастир опалює сам себе вічно без вугілля!",
          eqEn: "4)  ∴  Monastery heats itself forever without coal!",
          bad: false
        }
      ],
      okUk: "✓ Блискуче! Ви впіймали загублений мінус, який порушував Другий закон термодинаміки! Марта аплодує, а Гена занотовує правку.",
      okEn: "✓ Brilliant! You caught the dropped minus sign violating the Second Law of Thermodynamics! Marta applauds while Gena sheepishly scribbles notes."
    },
    {
      titleUk: "Теорема №3: «Квантова кавоварка-реактор»",
      titleEn: "Theorem #3: 'Quantum Percolator Criticality'",
      lines: [
        {
          eqUk: "1)  E  =  h · ν   (енергія блакитного фотона Черенкова)",
          eqEn: "1)  E  =  h · ν   (Cherenkov blue photon energy)",
          bad: false
        },
        {
          eqUk: "2)  λ  =  c / ν   (довжина хвилі у скляному циліндрі)",
          eqEn: "2)  λ  =  c / ν   (wavelength inside glass cylinder)",
          bad: false
        },
        {
          eqUk: "3)  Додаємо напряму:  Маса(кг) + Частота(Гц) = 99.9% готовності!",
          eqEn: "3)  Add directly:  Mass(kg) + Frequency(Hz) = 99.9% Readiness!",
          bad: true
        },
        {
          eqUk: "4)  ∴  Негайно шлемо переможну телеграму в Москву!",
          eqEn: "4)  ∴  Send triumphant telegram to Moscow immediately!",
          bad: false
        }
      ],
      okUk: "✓ Точно в ціль! Порушення розмірності: Гена склав кілограми з герцами! Проф. Бергер хвалить вашу уважність, і вся група тепло сміється за чаєм.",
      okEn: "✓ Spot on! Dimensional blunder: Gena added kilograms directly to Hertz! Prof. Berger praises your rigor as the seminar warms up with laughter."
    },
    {
      titleUk: "Теорема №4: «Спрощення празького контуру Марти»",
      titleEn: "Theorem #4: 'Streamlining Marta's Prague AC Coil'",
      lines: [
        {
          eqUk: "1)  Z  =  R + i·(ωL - 1/ωC)   (комплексний імпеданс котушки)",
          eqEn: "1)  Z  =  R + i·(ωL - 1/ωC)   (complex coil impedance)",
          bad: false
        },
        {
          eqUk: "2)  i²  =  -1   (уявна одиниця фазового зсуву 90°)",
          eqEn: "2)  i²  =  -1   (90° phase-rotation imaginary unit)",
          bad: false
        },
        {
          eqUk: "3)  Уявні числа не реальні ⇒ покладемо i = 0, отже |Z| = R!",
          eqEn: "3)  Imaginary numbers aren't real ⇒ set i = 0, hence |Z| = R!",
          bad: true
        },
        {
          eqUk: "4)  ∴  Жодного реактивного опору — вмикаємо 10 кіловольт!",
          eqEn: "4)  ∴  Zero reactance — throw the 10-kilovolt knife-switch!",
          bad: false
        }
      ],
      okUk: "✓ Рятунок запобіжників! Марта хапається за окуляри: «Майн Готт! Покласти i = 0 — це випарувати мідні шини!» Гена червоніє й бере її празькі шестерні.",
      okEn: "✓ Fuses saved! Marta clutches her brass goggles: 'Mein Gott! Setting i = 0 would vaporize our copper busbars!' Gena blushes and studies her Prague gears."
    },
    {
      titleUk: "Теорема №5: «Поліноми Кравчука без інтеграла»",
      titleEn: "Theorem #5: 'Shortcut Through Kravchuk Polynomials'",
      lines: [
        {
          eqUk: "1)  ∑ K_m(x) · K_n(x) · w(x) = 0  при m ≠ n  (ортогональність Кравчука)",
          eqEn: "1)  ∑ K_m(x) · K_n(x) · w(x) = 0  for m ≠ n  (Kravchuk orthogonality)",
          bad: false
        },
        {
          eqUk: "2)  Вагова функція бінома:  w(x) = C(N, x) · p^x · q^(N-x)",
          eqEn: "2)  Binomial weight:  w(x) = C(N, x) · p^x · q^(N-x)",
          bad: false
        },
        {
          eqUk: "3)  Лінійність квадрата:  (K_m + K_n)²  =  K_m² + K_n²  (без 2·K_m·K_n!)",
          eqEn: "3)  Square of sum:  (K_m + K_n)²  =  K_m² + K_n²  (drop 2·K_m·K_n!)",
          bad: true
        },
        {
          eqUk: "4)  ∴  Усі перехресні гармоніки зникають у кожній точці x!",
          eqEn: "4)  ∴  Cross-harmonics vanish pointwise everywhere!",
          bad: false
        }
      ],
      okUk: "✓ Академік Кравчук би пишався! Ортогональна сума зникає під знаком ваги w(x), а не точково як (a+b)² = a²+b²! Софія й Бергер схвально кивають.",
      okEn: "✓ Academician Kravchuk would smile! Orthogonality vanishes under the weighted sum w(x), never via the freshman dream (a+b)² = a²+b²! Sofiya and Berger nod warmly."
    },
    {
      titleUk: "Теорема №6: «Калориметрія хачапурі Ніно та чаю Раджеша»",
      titleEn: "Theorem #6: 'Khachapuri & Masala-Chai Calorimetry'",
      lines: [
        {
          eqUk: "1)  T_печі = 220°C,   T_чаю = 80°C   (сушильна шафа №3)",
          eqEn: "1)  T_oven = 220°C,   T_chai = 80°C   (drying oven #3)",
          bad: false
        },
        {
          eqUk: "2)  Переводимо в Кельвіни:  K = °C + 273.15",
          eqEn: "2)  Convert to Kelvin:  K = °C + 273.15",
          bad: false
        },
        {
          eqUk: "3)  Різниця температур:  ΔT(К) = (220 - 80) + 273.15 = 413.15 K!",
          eqEn: "3)  Temperature difference:  ΔT(K) = (220 - 80) + 273.15 = 413.15 K!",
          bad: true
        },
        {
          eqUk: "4)  ∴  Хачапурі випромінює втричі більше тепла за розрахунок!",
          eqEn: "4)  ∴  Nino's khachapuri radiates triple thermal power!",
          bad: false
        }
      ],
      okUk: "✓ Бездоганно! У різниці ΔT зсув +273.15 взаємно скорочується (ΔT = 140 K)! Ніно сміється й пригощає всіх гарячим сирним окрайцем!",
      okEn: "✓ Flawless! In a temperature difference ΔT, the +273.15 offsets cancel out (ΔT = 140 K)! Nino bursts out laughing and shares warm cheese bread all around!"
    }
  ];

  let reactorTimer = null;

  function stopActiveMinigameLoops() {
    if (reactorTimer) {
      clearInterval(reactorTimer);
      reactorTimer = null;
    }
  }

  function renderMathGame(body, rewardFn) {
    stopActiveMinigameLoops();
    let idx = Math.floor(Math.random() * GENA_PROOFS.length);
    let solvedCount = 0;
    function draw() {
      const p = GENA_PROOFS[idx % GENA_PROOFS.length];
      body.innerHTML = `
        <div class="mg-header-card">
          <img src="assets/chars/gena.jpg" alt="Gena" class="mg-avatar" />
          <div style="flex:1;">
            <div class="mg-title">📐 ${L(p.titleUk, p.titleEn)}</div>
            <div class="mg-sub">${L(
              `Натисніть на рядок дошки, де аспірант Гена припустився помилки! (Задача ${(idx % GENA_PROOFS.length) + 1}/${GENA_PROOFS.length} • Розв'язано: ${solvedCount})`,
              `Click the flawed chalkboard line where Aspirant Gena made his blunder! (Proof ${(idx % GENA_PROOFS.length) + 1}/${GENA_PROOFS.length} • Solved: ${solvedCount})`
            )}</div>
          </div>
          <button type="button" id="mg-next-proof" class="hud-btn">${L("Інша дошка ↻", "Next Board ↻")}</button>
        </div>
        <div class="mg-chalkboard">
          ${p.lines
            .map(
              (ln, i) =>
                `<button type="button" class="mg-eq-btn" data-idx="${i}">${L(ln.eqUk, ln.eqEn)}</button>`
            )
            .join("")}
        </div>
        <div id="mg-math-feedback" class="mg-feedback"></div>
      `;
      const nextBtn = document.getElementById("mg-next-proof");
      if (nextBtn) {
        nextBtn.onclick = () => {
          idx++;
          draw();
        };
      }
      let locked = false;
      body.querySelectorAll(".mg-eq-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (locked) return;
          const picked = p.lines[parseInt(btn.dataset.idx, 10)];
          const fb = document.getElementById("mg-math-feedback");
          if (picked.bad) {
            locked = true;
            solvedCount++;
            btn.classList.add("mg-correct");
            fb.style.color = "#2ed573";
            fb.textContent = L(p.okUk, p.okEn);
            window.audio.sfxHeart();
            rewardFn("math", { bimba: 6, dignity: 6, rubles: 6 });
            setTimeout(() => {
              idx++;
              draw();
            }, 2200);
          } else {
            btn.classList.add("mg-wrong");
            fb.style.color = "#ffd166";
            fb.textContent = L(
              "Гена тріумфує: «Ха! Цей рядок чесний! Шукайте уважніше, шефе!»",
              "Gena grins smugly: 'Ha! That line is rock solid! Look closer, Chief!'"
            );
            window.audio.sfxTick();
          }
        });
      });
    }
    draw();
  }

  function renderReactorGame(body, rewardFn) {
    stopActiveMinigameLoops();
    let holdTicks = 0;
    let driftPhase = 0;
    let won = false;

    body.innerHTML = `
      <div class="mg-header-card">
        <img src="assets/chars/marta.jpg" alt="Marta" class="mg-avatar" />
        <div>
          <div class="mg-title">☢️ ${L("Втримати «Бімбу-1» на 99% (Ідеальне сяйво Черенкова)", "Hold Bimba-1 at 99% (Perfect Cherenkov Glow)")}</div>
          <div class="mg-sub">${L(
            "Втримуйте стрілку у блакитній зоні 95%–99.6% протягом 4 секунд, не намагнічуючи ложки у їдальні!",
            "Hold the glowing gauge inside the cyan 95%–99.6% sweet spot for 4 seconds without magnetizing the canteen spoons!"
          )}</div>
        </div>
      </div>
      <div class="mg-reactor-box">
        <div class="mg-gauge-readout"><span id="mg-r-val">82.0%</span> <small id="mg-r-state">⏳</small></div>
        <div class="mg-gauge-track">
          <div class="mg-gauge-sweet"></div>
          <div id="mg-r-needle" class="mg-gauge-needle" style="left:82%"></div>
        </div>
        <div class="mg-hold-bar"><div id="mg-r-hold" class="mg-hold-fill" style="width:0%"></div></div>
        <div class="mg-sliders">
          <label>
            <span>${L("Графітові стрижні:", "Graphite Rods:")}</span>
            <div style="display:flex;gap:6px;align-items:center;">
              <button type="button" class="hud-btn" data-nudge="rod:-3">◀</button>
              <input type="range" id="mg-rod" min="0" max="100" value="58" style="flex:1;" />
              <button type="button" class="hud-btn" data-nudge="rod:3">▶</button>
            </div>
          </label>
          <label>
            <span>${L("Гармоніка Кравчука:", "Kravchuk Harmonic:")}</span>
            <div style="display:flex;gap:6px;align-items:center;">
              <button type="button" class="hud-btn" data-nudge="harm:-3">◀</button>
              <input type="range" id="mg-harm" min="0" max="100" value="52" style="flex:1;" />
              <button type="button" class="hud-btn" data-nudge="harm:3">▶</button>
            </div>
          </label>
        </div>
      </div>
      <div id="mg-r-feedback" class="mg-feedback"></div>
    `;

    const rodEl = document.getElementById("mg-rod");
    const harmEl = document.getElementById("mg-harm");
    const valEl = document.getElementById("mg-r-val");
    const stateEl = document.getElementById("mg-r-state");
    const needleEl = document.getElementById("mg-r-needle");
    const holdEl = document.getElementById("mg-r-hold");
    const fbEl = document.getElementById("mg-r-feedback");

    body.querySelectorAll("[data-nudge]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [target, deltaStr] = btn.dataset.nudge.split(":");
        const elTarget = target === "rod" ? rodEl : harmEl;
        elTarget.value = String(Math.max(0, Math.min(100, parseInt(elTarget.value, 10) + parseInt(deltaStr, 10))));
      });
    });

    reactorTimer = setInterval(() => {
      if (!document.getElementById("mg-rod")) {
        stopActiveMinigameLoops();
        return;
      }
      if (won) return;
      driftPhase += 0.14;
      const rod = parseFloat(rodEl.value);
      const harm = parseFloat(harmEl.value);
      const wave = Math.sin(driftPhase) * 6.2 + Math.cos(driftPhase * 0.6) * 3.2;
      const output = Math.max(40, Math.min(108, 42 + rod * 0.44 + harm * 0.36 + wave));
      valEl.textContent = `${output.toFixed(1)}%`;
      needleEl.style.left = `${Math.min(100, Math.max(0, output))}%`;

      if (output >= 95 && output <= 99.6) {
        holdTicks = Math.min(28, holdTicks + 1);
        stateEl.textContent = L("✨ ІДЕАЛЬНИЙ РЕЗОНАНС!", "✨ SWEET SPOT!");
        valEl.style.color = "#38d9f5";
      } else if (output > 99.6) {
        holdTicks = Math.max(0, holdTicks - 2);
        stateEl.textContent = L("⚡ Ложки в їдальні літають!", "⚡ Spoons magnetizing!");
        valEl.style.color = "#ff7675";
      } else {
        holdTicks = Math.max(0, holdTicks - 1);
        stateEl.textContent = L("❄️ Занизький потік...", "❄️ Flux too low...");
        valEl.style.color = "#ffd166";
      }
      holdEl.style.width = `${Math.round((holdTicks / 28) * 100)}%`;

      if (holdTicks >= 28) {
        won = true;
        stopActiveMinigameLoops();
        window.audio.sfxGeiger();
        fbEl.style.color = "#2ed573";
        fbEl.textContent = L(
          "✓ Бездоганні 99.2%! Сяйво Черенкова зачаровує комісію — реактор під київським ключем Кравчука цілковито безпечний!",
          "✓ Flawless 99.2%! The azure Cherenkov glow dazzles inspectors—locked safely behind Kravchuk's Kyiv key!"
        );
        rewardFn("reactor", { bimba: 8, suspicion: -6, rubles: 8 });
      }
    }, 140);
  }

  function renderRadioGame(body, rewardFn) {
    stopActiveMinigameLoops();
    const stations = [
      {
        freq: 4.3,
        found: false,
        uk: "🗽 4.30 МГц — «Голос Америки» (Нью-Йорк, засн. 1942): «Говорить голос із Америки... Новини можуть бути добрими чи поганими — ми скажемо вам правду» + свінг Дюка Еллінгтона!",
        en: "🗽 4.30 MHz — Voice of America (New York, est. Feb 1942): 'Here speaks a voice from America... The news may be good or bad. We shall tell you the truth.' + Duke Ellington swing!"
      },
      {
        freq: 5.6,
        found: false,
        uk: "🎶 5.60 МГц — Архівна платівка з Європи: Українська республіканська капела Олександра Кошиця співає безсмертного «Щедрика» Миколи Леонтовича!",
        en: "🎶 5.60 MHz — European Archival Relay: Oleksandr Koshetz's Ukrainian National Chorus performing Mykola Leontovych's immortal 'Shchedryk'!"
      },
      {
        freq: 6.8,
        found: false,
        uk: "🇬🇧 6.80 МГц — BBC Лондон (позивний Морзе «V» із П'ятої симфонії Бетховена): нецензуровані зведення союзників про фронт в Україні та Європі!",
        en: "🇬🇧 6.80 MHz — BBC European Service (London, Beethoven 5th Morse 'V' signal): uncensored Allied front dispatches across Ukraine and Europe!"
      },
      {
        freq: 7.8,
        found: false,
        uk: "🌲 7.80 МГц — Нічний ефір із Карпат і Поділля: коротке зведення про порятунок сільських бібліотек і попередження берегти кожне слово під наглядом НКВС.",
        en: "🌲 7.80 MHz — Night Relay from the Carpathians & Podillia: whispered word of saved village book chests and a warning to guard every word around NKVD ears."
      },
      {
        freq: 8.9,
        found: false,
        uk: "🚂 8.90 МГц — Залізнична шифровка Дальнобуду: машиніст Микола Болбочан (в'язень №8814) живий у ремонтному ешелоні біля Роз'їзду №19!",
        en: "🚂 8.90 MHz — Trans-Siberian Rail Cipher: locomotive engineer Mykola Bolbochan (Prisoner #8814) confirmed alive in the repair car near Junction 19!"
      }
    ];

    body.innerHTML = `
      <div class="mg-header-card">
        <img src="assets/chars/klava.jpg" alt="Klava" class="mg-avatar" />
        <div>
          <div class="mg-title">📻 ${L("Опівнічний приймач Клави та Раджеша у котельні", "Klava & Rajesh's Midnight Boiler-Room Shortwave")}</div>
          <div class="mg-sub">${L(
            "Крутіть шкалу частот (3.0–9.8 МГц), доки індикатор сигналу не сягне максимуму, і зловіть усі 5 таємних частот!",
            "Tune the brass dial (3.0–9.8 MHz) until the signal peaks to lock onto all 5 hidden shortwave frequencies!"
          )}</div>
        </div>
      </div>
      <div class="mg-reactor-box">
        <div class="mg-gauge-readout">
          <span id="mg-freq-val">3.00 MHz</span>
          <small id="mg-sig-txt">📡 0% (0/${stations.length})</small>
        </div>
        <div class="mg-hold-bar"><div id="mg-sig-bar" class="mg-hold-fill" style="width:0%"></div></div>
        <div style="display:flex;gap:8px;align-items:center;margin-top:10px;">
          <button type="button" id="mg-rad-dec" class="hud-btn">◀ -0.1</button>
          <input type="range" id="mg-radio-dial" min="30" max="98" value="30" style="flex:1;accent-color:#ffd166;" />
          <button type="button" id="mg-rad-inc" class="hud-btn">+0.1 ▶</button>
        </div>
        <div id="mg-radio-log" class="mg-radio-log"></div>
      </div>
      <div id="mg-rad-feedback" class="mg-feedback"></div>
    `;

    const dial = document.getElementById("mg-radio-dial");
    const freqVal = document.getElementById("mg-freq-val");
    const sigTxt = document.getElementById("mg-sig-txt");
    const sigBar = document.getElementById("mg-sig-bar");
    const logEl = document.getElementById("mg-radio-log");
    const fbEl = document.getElementById("mg-rad-feedback");
    let completed = false;

    function updateDial() {
      const f = parseInt(dial.value, 10) / 10;
      freqVal.textContent = `${f.toFixed(2)} MHz`;
      let best = 0;
      stations.forEach((s) => {
        const dist = Math.abs(f - s.freq);
        const str = Math.max(0, Math.round((1 - dist / 0.75) * 100));
        if (str > best) best = str;
        if (dist <= 0.12 && !s.found) {
          s.found = true;
          window.audio.sfxChoice();
          const row = document.createElement("div");
          row.className = "mg-radio-hit";
          row.textContent = L(s.uk, s.en);
          logEl.appendChild(row);
        }
      });
      const foundCnt = stations.filter((s) => s.found).length;
      sigTxt.textContent = `📡 ${best}% (${foundCnt}/${stations.length})`;
      sigBar.style.width = `${best}%`;
      if (!completed && foundCnt === stations.length) {
        completed = true;
        fbEl.style.color = "#2ed573";
        fbEl.textContent = L(
          "✓ Усі 5 частот спіймано крізь глушилки! Клава й Раджеш діляться самвидавом і гарячим масала-чаєм!",
          "✓ All 5 hidden frequencies locked through the jammers! Klava and Rajesh celebrate with samizdat notes and hot masala chai!"
        );
        rewardFn("radio", { samizdat: 2, rubles: 10, affection: { klava: 5, rajesh: 4 }, noRivalry: true });
      }
    }

    document.getElementById("mg-rad-dec").onclick = () => {
      dial.value = String(Math.max(30, parseInt(dial.value, 10) - 1));
      updateDial();
    };
    document.getElementById("mg-rad-inc").onclick = () => {
      dial.value = String(Math.min(98, parseInt(dial.value, 10) + 1));
      updateDial();
    };
    dial.addEventListener("input", updateDial);
  }

  window.openLabMinigame = function (initialTab, rewardFn) {
    const modal = document.getElementById("minigame-modal");
    const body = document.getElementById("minigame-body");
    if (!modal || !body) return;
    modal.classList.remove("hidden");

    const switchTab = (tab) => {
      modal.querySelectorAll("[data-mg-tab]").forEach((b) => b.classList.toggle("active", b.dataset.mgTab === tab));
      if (tab === "reactor") renderReactorGame(body, rewardFn);
      else if (tab === "radio") renderRadioGame(body, rewardFn);
      else renderMathGame(body, rewardFn);
    };

    modal.querySelectorAll("[data-mg-tab]").forEach((b) => {
      b.onclick = () => switchTab(b.dataset.mgTab);
    });
    modal.querySelector(".close-modal-btn").onclick = () => {
      stopActiveMinigameLoops();
      modal.classList.add("hidden");
    };
    switchTab(initialTab || "math");
  };
})();
