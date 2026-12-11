// ILLUSTRATED INTERACTIVE MAP OF OBJECT-404 & ZARECHNY-404 + CHRONICLE FLOWCHART (UK / EN)

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  const MAP_PINS = [
    { id: "valeria", x: 18, y: 20, bg: "office", uk: "Кабінет Валерії", en: "Valeria's Office" },
    { id: "sofiya", x: 34, y: 34, bg: "lab", uk: "Зала «Бімба-1» (Софія)", en: "Bimba-1 Nave (Sofiya)" },
    { id: "marta", x: 46, y: 18, bg: "lab", uk: "Хори циклотрона (Марта)", en: "Choir Loft (Marta)" },
    { id: "gena", x: 56, y: 30, bg: "lab", uk: "Дошка й мансарда (Гена)", en: "Attic Study (Gena)" },
    { id: "lev", x: 47, y: 46, bg: "lab", uk: "Семінар (Проф. Бергер)", en: "Seminar (Prof. Berger)" },
    { id: "rajesh", x: 58, y: 52, bg: "cafeteria", uk: "Масала-чай (Раджеш)", en: "Masala Chai (Rajesh)" },
    { id: "darya", x: 15, y: 48, bg: "courtyard", uk: "Подвір'я і зал (Дар'я)", en: "Courtyard & Gym (Darya)" },
    { id: "ostap", x: 13, y: 76, bg: "barracks", uk: "Барак (Остап і Чумак)", en: "Barracks (Ostap & Chumak)" },
    { id: "nino", x: 28, y: 76, bg: "kitchen", uk: "Пекарня й вино (Ніно)", en: "Kitchen & Wine (Nino)" },
    { id: "klava", x: 42, y: 78, bg: "boiler", uk: "Котельня-спікізі (Клава)", en: "Boiler Speakeasy (Klava)" },
    { id: "bubnov", x: 56, y: 76, bg: "cafeteria", uk: "Комора і «Сова» (Балаганов)", en: "Vault & 'Sova' (Balaganov)" },
    { id: "cat", x: 31, y: 55, bg: "lab", uk: "Кіт Шредінгер", en: "Comrade Schrödinger" }
  ];

  const TOWN_PINS = [
    { key: "banya", x: 69, y: 18, icon: "♨️", uk: "Кедрова баня", en: "Cedar Banya" },
    { key: "cafe", x: 84, y: 18, icon: "☕", uk: "Кафе «Морозиво»", en: "Café Morozhenoye" },
    { key: "dancefloor", x: 71, y: 33, icon: "🪩", uk: "Танцплощадка", en: "Dance Pavilion" },
    { key: "photo_atelier", x: 87, y: 33, icon: "📸", uk: "Фотоательє", en: "Photo Atelier" },
    { key: "chess_park", x: 71, y: 49, icon: "♟️", uk: "Шахи й доміно", en: "Chess & Domino" },
    { key: "shooting_gallery", x: 87, y: 49, icon: "🎯", uk: "Тир і Газировка", en: "Shooting & Soda" },
    { key: "cinema", x: 71, y: 65, icon: "🎬", uk: "Кінозал БК", en: "Velvet Cinema" },
    { key: "town", x: 87, y: 65, icon: "🚋", uk: "Трамвай №4", en: "Streetcar No. 4" },
    { key: "park", x: 73, y: 82, icon: "⛸️", uk: "Ковзанка / Парк", en: "Skating / Park" },
    { key: "river", x: 88, y: 82, icon: "🏞️", uk: "Річка Чусова", en: "Chusovaya River" }
  ];

  window.openInteractiveMap = function (state, onPickChar, onPickVenue, onPickCozy) {
    const modal = document.getElementById("map-modal");
    const board = document.getElementById("map-board-wrap");
    const subtitle = document.getElementById("map-subtitle");
    if (!modal || !board) return;

    const isSummer = (state.week || 1) >= 21;
    const isWeekdayHub = state.sceneId === "week_weekday_hub";
    const isVenueHub = state.sceneId === "week_date_venue_hub";

    subtitle.textContent = isWeekdayHub
      ? L("Натисніть на портрет будь-кого на карті монастиря, щоб одразу вирушити туди на зміну!", "Click any portrait pin on the Monastery Map to visit them right now!")
      : isVenueHub
        ? L("Оберіть локацію Зарічного-404 або річки Чусової праворуч для недільного побачення!", "Click any Zarechny-404 or Chusovaya River landmark on the right for your Sunday date!")
        : L("Інтерактивна карта Об'єкта-404, Зарічного-404 та річки Чусової (переходьте сюди під час вибору будніх змін або недільних побачень!).", "Interactive Map of Object-404, Zarechny-404 & Chusovaya River (click pins directly during Weekday or Sunday Hub turns!).");

    const bgGrad = isSummer
      ? "linear-gradient(135deg, #1b3830 0%, #24483a 52%, #194256 100%)"
      : "linear-gradient(135deg, #162033 0%, #202b40 52%, #173348 100%)";

    let html = `
      <div class="map-canvas" style="background:${bgGrad};">
        <svg class="map-svg-art" viewBox="0 0 1000 540" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <radialGradient id="cherGlow" cx="42%" cy="44%" r="24%">
              <stop offset="0%" stop-color="rgba(56,217,245,0.28)" />
              <stop offset="100%" stop-color="rgba(56,217,245,0)" />
            </radialGradient>
          </defs>
          <rect width="1000" height="540" fill="url(#cherGlow)" />
          <path d="M 810 0 C 790 140, 860 220, 825 360 C 795 460, 880 510, 960 540 L 1000 540 L 1000 0 Z" fill="rgba(56, 185, 225, 0.28)" stroke="rgba(130, 225, 255, 0.45)" stroke-width="3" />
          <rect x="75" y="70" width="540" height="410" rx="26" fill="rgba(216,178,110,0.06)" stroke="rgba(216,178,110,0.34)" stroke-dasharray="10 6" stroke-width="2" />
          <path d="M 615 265 Q 690 265 735 280" stroke="rgba(255,209,102,0.45)" stroke-width="3" fill="none" stroke-dasharray="6 6" />
          <text x="95" y="102" fill="rgba(243,220,168,0.68)" font-size="16" font-family="monospace" font-weight="bold">${L("МОНАСТИР ОБ'ЄКТ-404", "OBJECT-404 MONASTERY")}</text>
          <text x="660" y="96" fill="rgba(130,225,255,0.72)" font-size="15" font-family="monospace" font-weight="bold">${L("ЗАРІЧНИЙ-404 І ЧУСОВА", "ZARECHNY-404 & RIVER")}</text>
        </svg>
    `;

    MAP_PINS.forEach((p) => {
      const c = window.CHARACTERS[p.id];
      const res = (state.resentment && state.resentment[p.id]) || 0;
      const est = c && c.romanceable && (res >= 3 || (state.affection[p.id] || 0) <= 10);
      html += `
        <button type="button" class="map-pin ${isWeekdayHub ? "clickable" : ""}" data-map-char="${p.id}" style="left:${p.x}%;top:${p.y}%;">
          <img src="${c.img}" alt="${c.shortName}" class="map-pin-img" />
          <span class="map-pin-lbl">${est ? "🥶 " : ""}${L(p.uk, p.en)}</span>
        </button>
      `;
    });

    TOWN_PINS.forEach((tp) => {
      const lockedSummer = tp.key === "river" && !isSummer;
      html += `
        <button type="button" class="map-town-pin ${isVenueHub && !lockedSummer ? "clickable" : ""}" data-map-venue="${tp.key}" style="left:${tp.x}%;top:${tp.y}%;opacity:${lockedSummer ? 0.45 : 1};">
          <span>${tp.icon}</span>
          <small>${L(tp.uk, tp.en)}</small>
        </button>
      `;
    });

    const availCozy = (window.COZY_HANGOUT_CATALOG || []).find(
      (h) => !(state.completedQuests || []).includes(h.id) && (state.week || 1) >= h.minWeek
    );
    if (availCozy && isWeekdayHub) {
      html += `
        <button type="button" class="map-cozy-banner" data-map-cozy="${availCozy.id}">
          🔥 ${L(availCozy.titleUk, availCozy.titleEn)} ✨
        </button>
      `;
    }

    html += `</div>`;
    board.innerHTML = html;

    board.querySelectorAll("[data-map-char]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!isWeekdayHub) return;
        modal.classList.add("hidden");
        onPickChar(btn.dataset.mapChar);
      });
    });
    board.querySelectorAll("[data-map-venue]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!isVenueHub) return;
        if (btn.dataset.mapVenue === "river" && !isSummer) return;
        modal.classList.add("hidden");
        onPickVenue(btn.dataset.mapVenue);
      });
    });
    const cozyBtn = board.querySelector("[data-map-cozy]");
    if (cozyBtn && onPickCozy) {
      cozyBtn.addEventListener("click", () => {
        modal.classList.add("hidden");
        onPickCozy(cozyBtn.dataset.mapCozy);
      });
    }

    modal.classList.remove("hidden");
  };
  window.openChronicleFlowchart = function (state, unlockedEnds, hasCheckpointFn, loadCheckpointFn) {
    const modal = document.getElementById("flowchart-modal");
    const body = document.getElementById("flowchart-body");
    if (!modal || !body) return;

    const wk = state.week || 1;
    const fl = state.flags || {};

    const stages = [
      {
        seasonUk: "🍂 ОСІНЬ 1943 (ТИЖНІ 1–8)",
        seasonEn: "🍂 AUTUMN 1943 (WEEKS 1–8)",
        nodes: [
          { done: wk >= 1, uk: "Пролог і знайомство з зимовою родиною", en: "Prologue & Meeting the Winter Circle" },
          { done: !!fl.clash1Done || wk > 3, uk: "Тиж. 3: Дебати біля самовара (Валерія ↔ Клава)", en: "Wk 3: Samovar Debate (Valeria ↔ Klava)" },
          { done: wk > 4, uk: "Тиж. 4: Ревізія генерала Зубова", en: "Wk 4: Gen. Zubov's Pumpkin Atom Audit" },
          { done: !!fl.branchAutumnDone || wk > 5, uk: `Тиж. 5: Осіння розвилка (${fl.branchAutumn === "press" ? "Друкарня" : fl.branchAutumn === "symposium" ? "Симпозіум" : "Не обрано"})`, en: `Wk 5: Autumn Exclusive Split (${fl.branchAutumn || "Open"})` },
          { done: !!fl.clash2Done || wk > 7, uk: "Тиж. 7: Наука і життя (Софія ↔ Марта)", en: "Wk 7: Care vs. Daring (Sofiya ↔ Marta)" },
          { done: wk > 8, uk: "Тиж. 8: Великий парад у Зарічному-404", en: "Wk 8: Zarechny-404 Holiday Parade" }
        ]
      },
      {
        seasonUk: "❄️ ЗИМА 1943–44 (ТИЖНІ 9–20)",
        seasonEn: "❄️ WINTER 1943–44 (WEEKS 9–20)",
        cp: "cp_winter",
        cpUk: "❄️ Перейти на Січень",
        cpEn: "❄️ Jump to Winter",
        nodes: [
          { done: !!fl.clash3Done || wk > 11, uk: "Тиж. 11: Пайок чи застілля (Дар'я ↔ Ніно)", en: "Wk 11: Rations vs. Feast (Darya ↔ Nino)" },
          { done: wk > 12, uk: "Тиж. 12: Новий рік, ключ Кравчука та Святвечір", en: "Wk 12: Kyiv Key & Sviatyi Vechir Supper" },
          { done: !!fl.branchWinterDone || wk > 14, uk: `Тиж. 14: Зимова розвилка (${fl.branchWinter === "town_night" ? "Ніч у місті" : fl.branchWinter === "deep_crypt" ? "Катакомби з котом" : "Не обрано"})`, en: `Wk 14: Winter Exclusive Split (${fl.branchWinter || "Open"})` },
          { done: wk > 16, uk: "Тиж. 16: Ревізія Крутова та Обітниця в крипті 1775 р.", en: "Wk 16: Krutov Audit & 1775 Crypt Pact", cp: "cp_jan" },
          { done: !!fl.noirCoverup1Done || wk > 18, uk: "Тиж. 18: Ревізор Морозов і спільне алібі", en: "Wk 18: Inspector Morozov Cover-Up" },
          { done: wk > 20, uk: "Тиж. 20: Масниця (Колодій) і весняна телеграма", en: "Wk 20: Maslianytsia Bonfire & Spring Dispatch" }
        ]
      },
      {
        seasonUk: "🌻 ВЕСНА І ЛІТО 1944 (ТИЖНІ 21–28)",
        seasonEn: "🌻 SPRING & SUMMER 1944 (WEEKS 21–28)",
        cp: "cp_summer",
        cpUk: "🌻 Перейти на Літо",
        cpEn: "🌻 Jump to Summer",
        nodes: [
          { done: !!fl.springCampingDone || wk > 21, uk: "Тиж. 21: Весняний похід в Урал і Стежка хоробрості 🏕️", en: "Wk 21: Spring Ural Forest Camping & Courage Test 🏕️" },
          { done: !!fl.branchSummerDone || wk > 23, uk: `Тиж. 23: Літня розвилка (${fl.branchSummer === "river_fest" ? "Річковий пікнік" : fl.branchSummer === "observatory" ? "Гірська обсерваторія" : "Не обрано"})`, en: `Wk 23: Summer Exclusive Split (${fl.branchSummer || "Open"})` },
          { done: !!fl.noirMoleShowdownDone || wk > 24, uk: `Тиж. 24: Таємниця «Сови» (${fl.moleUnmasked ? "✓ Врятовано!" : `${state.moleClues || 0}/3 доказів`})`, en: `Wk 24: Unmasking 'Sova' (${fl.moleUnmasked ? "✓ Redeemed!" : `${state.moleClues || 0}/3 clues`})` },
          { done: wk >= 28, uk: "Тиж. 28: Ніч на Івана Купала — Фінальний вибір!", en: "Wk 28: Ivana Kupala Midnight Finale!", cp: "cp_kupala" }
        ]
      }
    ];

    let html = `<div class="fc-seasons">`;
    stages.forEach((st) => {
      const hasCp = st.cp && hasCheckpointFn(st.cp);
      html += `
        <div class="fc-col">
          <div class="fc-col-head">
            <span>${L(st.seasonUk, st.seasonEn)}</span>
            ${hasCp ? `<button type="button" class="fc-cp-btn" data-fc-cp="${st.cp}">${L(st.cpUk, st.cpEn)}</button>` : ""}
          </div>
          <div class="fc-nodes">
            ${st.nodes
              .map((n) => {
                const nodeCp = n.cp && hasCheckpointFn(n.cp);
                return `
                  <div class="fc-node ${n.done ? "done" : ""}">
                    <span>${n.done ? "✓" : "○"} ${L(n.uk, n.en)}</span>
                    ${nodeCp ? `<button type="button" class="fc-cp-mini" data-fc-cp="${n.cp}">▶</button>` : ""}
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    });
    html += `</div>`;

    const endHints = {
      valeria_end: L("Оберіть Валерію на Купала", "Choose Valeria at Kupala"),
      sofiya_end: L("Оберіть Софію на Купала", "Choose Sofiya at Kupala"),
      darya_end: L("Оберіть Дар'ю на Купала", "Choose Darya at Kupala"),
      marta_end: L("Оберіть Марту на Купала", "Choose Marta at Kupala"),
      klava_end: L("Оберіть Клаву на Купала", "Choose Klava at Kupala"),
      nino_end: L("Оберіть Ніно на Купала", "Choose Nino at Kupala"),
      gena_end: L("Оберіть Аспіранта Гену на Купала", "Choose Aspirant Gena at Kupala"),
      bubnov_end: L("Оберіть Семена «Балаганова» на Купала", "Choose Semyon 'Balaganov' at Kupala"),
      harem_end: L("Глибока довіра з більшістю команди, 0 ображених", "Deep trust across the team, 0 estranged"),
      collaborator_end: L("Світогляд Захисного Порядку на Купала", "Protective Order worldview at Kupala"),
      blood_crypt_end: L("Таємниця крипти + нерозкрита «Сова»", "Crypt Cover-Up + 'Sova' not turned"),
      bad_kolyma: L("Підозра НКВС досягла 100%", "NKVD Suspicion hits 100%")
    };

    const totalEnds = Object.keys(window.ENDINGS_CATALOG).length;
    html += `<h3 class="fc-end-title">🎖️ ${L(`ДЕРЕВО ${totalEnds} КІНЦІВОК (${unlockedEnds.length}/${totalEnds} ВІДКРИТО)`, `${totalEnds} ENDINGS TREE (${unlockedEnds.length}/${totalEnds} UNLOCKED)`)}</h3><div class="fc-end-grid">`;
    Object.keys(window.ENDINGS_CATALOG).forEach((id) => {
      const open = unlockedEnds.includes(id);
      const meta = window.LANG === "uk" && window.ENDINGS_UK[id] ? window.ENDINGS_UK[id] : window.ENDINGS_CATALOG[id];
      html += `
        <div class="fc-end-card ${open ? "open" : ""}">
          <div class="fc-end-head">${open ? "🎖️ " + meta.title : "🔒 " + L("Нерозкрита гілка", "Locked Branch")}</div>
          <div class="fc-end-hint">${open ? meta.heroine : endHints[id] || ""}</div>
        </div>
      `;
    });
    html += `</div>`;

    body.innerHTML = html;
    body.querySelectorAll("[data-fc-cp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        modal.classList.add("hidden");
        loadCheckpointFn(btn.dataset.fcCp);
      });
    });

    modal.classList.remove("hidden");
  };
})();
