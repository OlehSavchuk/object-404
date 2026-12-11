// INTERACTIVE BILINGUAL MINI-GAMES FOR OBJECT-404: WINTER OF WARM HEARTS
// 1. Spot Gena's Math Blunder (Chalkboard) | 2. Hold Bimba-1 at 99% (Vernier Dial) | 3. Klava's Midnight Radio

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  const GENA_PROOFS = [
    {
      titleUk: "Теорема №1: «Надстиснення П'ятакова» (ККД 400%!)",
      titleEn: "Theorem #1: 'Pyatakov Super-Compression' (400% Efficiency!)",
      lines: [
        { eq: "1)  Let  a = b  (initial neutron flux equilibrium)", bad: false },
        { eq: "2)  a² - b²  =  a·b - b²", bad: false },
        { eq: "3)  (a + b)(a - b) / (a - b)  =  b(a - b) / (a - b)", bad: true },
        { eq: "4)  ∴  2b = b   ⇒   Bimba-1 Output = 400% !", bad: false }
      ],
      okUk: "✓ Влучно! Гена поділив на (a - b) = 0! Проф. Бергер лагідно посміхається, а Раджеш подає спантеличеному Гені масала-чай («Крейда була мокра!»).",
      okEn: "✓ Bullseye! Gena divided by (a - b) = 0! Prof. Berger smiles kindly while beaming Raj hands flustered Gena warm masala chai ('The chalk was damp!')."
    },
    {
      titleUk: "Теорема №2: «Спростування Больцмана до сніданку»",
      titleEn: "Theorem #2: 'Refuting Boltzmann Before Breakfast'",
      lines: [
        { eq: "1)  S  =  k · ln(Ω)   (entropy of heavy-water lattice)", bad: false },
        { eq: "2)  dQ / T  =  dS  ≥  0   (isolated thermal chamber)", bad: false },
        { eq: "3)  Drop minus sign:  ΔS_total = -|ΔS_core| < 0  (free heat!)", bad: true },
        { eq: "4)  ∴  Monastery heats itself forever without coal!", bad: false }
      ],
      okUk: "✓ Блискуче! Ви впіймали загублений мінус, який порушував Другий закон термодинаміки! Марта аплодує, а Гена занотовує правку (хоч і бурчить під ніс).",
      okEn: "✓ Brilliant! You caught the dropped minus sign violating the Second Law of Thermodynamics! Marta applauds while Gena sheepishly scribbles notes."
    },
    {
      titleUk: "Теорема №3: «Квантова кавоварка-реактор»",
      titleEn: "Theorem #3: 'Quantum Percolator Criticality'",
      lines: [
        { eq: "1)  E  =  h · ν   (Cherenkov blue photon energy)", bad: false },
        { eq: "2)  λ  =  c / ν   (wavelength inside glass cylinder)", bad: false },
        { eq: "3)  Add directly:  Mass(kg) + Frequency(Hz) = 99.9% Readiness!", bad: true },
        { eq: "4)  ∴  Send telegram to Moscow immediately!", bad: false }
      ],
      okUk: "✓ Точно в ціль! Гена склав кілограми з герцами! Проф. Бергер хвалить вашу уважність, і вся група тепло сміється за чаєм.",
      okEn: "✓ Spot on! Gena added kilograms directly to Hertz! Prof. Berger praises your rigor as the whole seminar warms up with laughter and tea."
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
    function draw() {
      const p = GENA_PROOFS[idx % GENA_PROOFS.length];
      body.innerHTML = `
        <div class="mg-header-card">
          <img src="assets/chars/gena.jpg" alt="Gena" class="mg-avatar" />
          <div>
            <div class="mg-title">📐 ${L(p.titleUk, p.titleEn)}</div>
            <div class="mg-sub">${L("Натисніть на рядок дошки, де самовпевнений аспірант Гена припустився грубої помилки!", "Click the flawed line on the blackboard where boastful Aspirant Gena made his blunder!")}</div>
          </div>
        </div>
        <div class="mg-chalkboard">
          ${p.lines.map((ln, i) => `<button type="button" class="mg-eq-btn" data-idx="${i}">${ln.eq}</button>`).join("")}
        </div>
        <div id="mg-math-feedback" class="mg-feedback"></div>
      `;
      body.querySelectorAll(".mg-eq-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = p.lines[parseInt(btn.dataset.idx, 10)];
          const fb = document.getElementById("mg-math-feedback");
          if (picked.bad) {
            btn.classList.add("mg-correct");
            fb.style.color = "#2ed573";
            fb.textContent = L(p.okUk, p.okEn);
            window.audio.sfxHeart();
            rewardFn("math", { bimba: 6, dignity: 6, rubles: 6 });
            setTimeout(() => { idx++; draw(); }, 2100);
          } else {
            btn.classList.add("mg-wrong");
            fb.style.color = "#ffd166";
            fb.textContent = L("Гена тріумфує: «Ха! Цей рядок чесний! Шукайте далі, шефе!»", "Gena grins smugly: 'Ha! That line is solid! Look closer, Chief!'");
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
          <div class="mg-sub">${L("Втримуйте стрілку у блакитній зоні 95%–99.5% протягом 4 секунд, не перегріваючи циліндр!", "Hold the glowing gauge inside the cyan 95%–99.5% sweet spot for 4 seconds without magnetizing the canteen spoons!")}</div>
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
          <label>${L("Графітові стрижні:", "Graphite Rods:")} <input type="range" id="mg-rod" min="0" max="100" value="55" /></label>
          <label>${L("Гармоніка Кравчука:", "Kravchuk Harmonic:")} <input type="range" id="mg-harm" min="0" max="100" value="48" /></label>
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

    reactorTimer = setInterval(() => {
      if (won) return;
      driftPhase += 0.14;
      const rod = parseFloat(rodEl.value);
      const harm = parseFloat(harmEl.value);
      const wave = Math.sin(driftPhase) * 6.5 + Math.cos(driftPhase * 0.6) * 3.5;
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
          "✓ Бездоганні 99.2%! Сяйво Черенкова зачаровує комісію — реактор цілковито безпечний, а настрій у лабораторії на висоті!",
          "✓ Flawless 99.2%! The azure Cherenkov glow dazzles inspectors—completely harmless, warm, and rock steady!"
        );
        rewardFn("reactor", { bimba: 8, suspicion: -6, rubles: 8 });
      }
    }, 140);
  }

  function renderRadioGame(body, rewardFn) {
    stopActiveMinigameLoops();
    const stations = [
      { freq: 4.3, found: false, uk: "🗽 4.30 МГц — «Голос Америки» (Voice of America, засновано 1942): «Говорить голос із Америки... Новини можуть бути добрими чи поганими — ми скажемо вам правду» + джаз Дюка Еллінгтона!", en: "🗽 4.30 MHz — Voice of America (New York, est. Feb 1942): 'Here speaks a voice from America... The news may be good or bad. We shall tell you the truth.' + live swing jazz!" },
      { freq: 6.8, found: false, uk: "🇬🇧 6.80 МГц — BBC Лондон (позивний Морзе «V» із П'ятої симфонії Бетховена): чесні зведення союзників про Західний і Український фронт!", en: "🇬🇧 6.80 MHz — BBC European Service (London, Beethoven 5th Morse 'V' signal): uncensored Allied front dispatches!" },
      { freq: 8.6, found: false, uk: "🚂 8.60 МГц — Залізнична шифровка: батько Петрового роду Микола Болбочан живий біля Роз'їзду №19!", en: "🚂 8.60 MHz — Rail Dispatch: Mykola Bolbochan spotted alive near Junction 19!" }
    ];

    body.innerHTML = `
      <div class="mg-header-card">
        <img src="assets/chars/klava.jpg" alt="Klava" class="mg-avatar" />
        <div>
          <div class="mg-title">📻 ${L("Опівнічний приймач Клави у котельні", "Klava's Midnight Boiler-Room Shortwave")}</div>
          <div class="mg-sub">${L("Крутіть шкалу частот (3.0–9.8 МГц), доки індикатор сигналу не засяє яскраво, і зловіть усі 3 таємні станції!", "Tune the brass dial (3.0–9.8 MHz) until the signal meter peaks to lock onto all 3 hidden broadcasts!")}</div>
        </div>
      </div>
      <div class="mg-reactor-box">
        <div class="mg-gauge-readout"><span id="mg-freq-val">3.00 MHz</span> <small id="mg-sig-txt">📡 0%</small></div>
        <div class="mg-hold-bar"><div id="mg-sig-bar" class="mg-hold-fill" style="width:0%"></div></div>
        <input type="range" id="mg-radio-dial" min="30" max="98" value="30" style="width:100%;margin-top:10px;accent-color:#ffd166;" />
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

    function updateDial() {
      const f = parseInt(dial.value, 10) / 10;
      freqVal.textContent = `${f.toFixed(2)} MHz`;
      let best = 0;
      stations.forEach((s) => {
        const dist = Math.abs(f - s.freq);
        const str = Math.max(0, Math.round((1 - dist / 0.9) * 100));
        if (str > best) best = str;
        if (dist <= 0.15 && !s.found) {
          s.found = true;
          window.audio.sfxChoice();
          const row = document.createElement("div");
          row.className = "mg-radio-hit";
          row.textContent = L(s.uk, s.en);
          logEl.appendChild(row);
        }
      });
      sigTxt.textContent = `📡 ${best}%`;
      sigBar.style.width = `${best}%`;
      if (stations.every((s) => s.found)) {
        fbEl.style.color = "#2ed573";
        fbEl.textContent = L("✓ Усі 3 станції спіймано! Клава сміється й ділиться самвидавом та свіжим чаєм!", "✓ All 3 hidden broadcasts locked! Klava beams and shares samizdat notes and fresh tea!");
        rewardFn("radio", { samizdat: 2, rubles: 10, affection: { klava: 5 }, noRivalry: true });
      }
    }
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
