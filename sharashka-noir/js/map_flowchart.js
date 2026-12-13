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
    { key: "park", x: 70, y: 82, icon: "⛸️", uk: "Ковзанка / Парк", en: "Skating / Park" },
    { key: "kalyna_sunset", x: 80, y: 74, icon: "🌸", uk: "Калиновий берег", en: "Kalyna Shore" },
    { key: "river", x: 90, y: 83, icon: "🏞️", uk: "Річка Чусова", en: "Chusovaya River" }
  ];

  window.openInteractiveMap = function (state, onPickChar, onPickVenue, onPickCozy) {
    const modal = document.getElementById("map-modal");
    const board = document.getElementById("map-board-wrap");
    const subtitle = document.getElementById("map-subtitle");
    if (!modal || !board) return;

    const isSpring = (state.week || 1) >= 19;
    const isSummer = (state.week || 1) >= 21;
    const isWeekdayHub = state.sceneId === "week_weekday_hub";
    const isVenueHub = state.sceneId === "week_date_venue_hub";

    subtitle.textContent = isWeekdayHub
      ? L("Натисніть на портрет будь-кого на карті монастиря, щоб одразу вирушити туди на зміну!", "Click any portrait pin on the Monastery Map to visit them right now!")
      : isVenueHub
        ? L("Оберіть локацію Зарічного-404 або річки Чусової праворуч для недільного побачення!", "Click any Zarechny-404 or Chusovaya River landmark on the right for your Sunday date!")
        : L("Інтерактивна карта Об'єкта-404, Зарічного-404 та річки Чусової (переходьте сюди під час вибору будніх змін або недільних побачень!).", "Interactive Map of Object-404, Zarechny-404 & Chusovaya River (click pins directly during Weekday or Sunday Hub turns!).");

    const wk = state.week || 1;
    const season = wk <= 8 ? "autumn" : wk <= 18 ? "winter" : wk <= 22 ? "spring" : "summer";
    const mapUrl = season === "winter" ? "assets/bg/overworld_map.jpg" : `assets/bg/overworld_map_${season}.jpg`;
    const seasonBadge =
      season === "autumn" ? L("🍂 ОСІНЬ", "🍂 AUTUMN")
      : season === "winter" ? L("❄️ ЗИМА", "❄️ WINTER")
      : season === "spring" ? L("🌸 ВЕСНА", "🌸 SPRING")
      : L("🌻 ЛІТО", "🌻 SUMMER");

    let html = `
      <div class="map-zoom-shell">
        <div class="map-zoom-viewport" id="map-zoom-viewport">
          <div class="map-canvas" id="map-zoom-canvas" style="background: url('${mapUrl}') center/cover no-repeat; box-shadow: inset 0 0 60px rgba(8,10,18,0.65);">
            <div class="map-region-tag" style="left:3%;top:3%;">${L("⛪ МОНАСТИР ОБ'ЄКТ-404", "⛪ OBJECT-404 MONASTERY")} • ${seasonBadge}</div>
            <div class="map-region-tag map-region-town" style="right:3%;top:3%;">${L("🚋 ЗАРІЧНИЙ-404 І ЧУСОВА", "🚋 ZARECHNY-404 & RIVER")}</div>
    `;

    const maxChMap = { bubnov: 4, cat: 3 };
    MAP_PINS.forEach((p) => {
      const c = window.CHARACTERS[p.id];
      const res = (state.resentment && state.resentment[p.id]) || 0;
      const val = (state.affection && state.affection[p.id]) || 0;
      const est = c && c.romanceable && (res >= 3 || val <= 10);
      const maxCh = maxChMap[p.id] || 6;
      const curRaw = (state.charChapter && state.charChapter[p.id]) || 1;
      const doneCh = Math.min(maxCh, Math.max(0, curRaw - 1));
      const progBadge = est
        ? "🥶"
        : (c && c.romanceable && val >= 88)
          ? "💞"
          : doneCh >= maxCh
            ? "☕"
            : `${doneCh}/${maxCh}`;
      html += `
        <button type="button" class="map-pin ${isWeekdayHub ? "clickable" : ""}" data-map-char="${p.id}" style="left:${p.x}%;top:${p.y}%;">
          <span class="map-pin-prog">${progBadge}</span>
          <img src="${c.img}" alt="${c.shortName}" class="map-pin-img" />
          <span class="map-pin-lbl">${est ? "🥶 " : ""}${L(p.uk, p.en)}</span>
        </button>
      `;
    });

    const venueCosts = {
      river: 0, banya: 5, cafe: 8, cinema: 6, town: 4, park: 0,
      dancefloor: 4, photo_atelier: 6, chess_park: 0, shooting_gallery: 5, kalyna_sunset: 0
    };
    const pid = state.selectedDatePartner || "valeria";
    TOWN_PINS.forEach((tp) => {
      const lockedSeason = (tp.key === "river" && !isSummer) || (tp.key === "kalyna_sunset" && !isSpring);
      const seenVenue = !!(state.completedDates && state.completedDates[`date_${pid}_${tp.key}`]);
      const cost = venueCosts[tp.key] || 0;
      const showNew = isVenueHub && !lockedSeason && !seenVenue;
      html += `
        <button type="button" class="map-town-pin ${isVenueHub && !lockedSeason ? "clickable" : ""}" data-map-venue="${tp.key}" title="${cost > 0 ? `-${cost} 🎟️` : L("Безкоштовно", "Free")}" style="left:${tp.x}%;top:${tp.y}%;opacity:${lockedSeason ? 0.45 : 1};">
          ${showNew ? `<span class="map-pin-prog fresh">✨</span>` : ""}
          <span>${tp.icon}</span>
          <small>${L(tp.uk, tp.en)}</small>
        </button>
      `;
    });

    const availChain = (window.CHAIN_EPISODE_CATALOG || []).find(
      (ep) =>
        !(state.completedQuests || []).includes(ep.id) &&
        (state.week || 1) >= (ep.minWeek || 1) &&
        (!ep.condition || ep.condition(state))
    );
    const availCozy =
      availChain ||
      (window.COZY_HANGOUT_CATALOG || []).find(
        (h) => !(state.completedQuests || []).includes(h.id) && (state.week || 1) >= h.minWeek
      );
    if (availCozy && isWeekdayHub) {
      html += `
        <button type="button" class="map-cozy-banner" data-map-cozy="${availCozy.id}">
          ${availChain ? "🔗" : "🔥"} ${L(availCozy.titleUk, availCozy.titleEn)} ✨
        </button>
      `;
    }

    html += `
          </div>
        </div>
        <div class="zoom-floating-bar map-zoom-bar">
          <button type="button" class="zoom-bar-btn" data-map-zoom="out" aria-label="Zoom Out">−</button>
          <button type="button" class="zoom-bar-btn zoom-pct-btn" data-map-zoom="reset" id="map-zoom-pct">100%</button>
          <button type="button" class="zoom-bar-btn" data-map-zoom="in" aria-label="Zoom In">+</button>
        </div>
      </div>
    `;
    board.innerHTML = html;

    // Pinch-to-Zoom, Drag-Pan, Double-Tap & Wheel Zoom on Interactive Map
    const viewport = board.querySelector("#map-zoom-viewport");
    const canvasEl = board.querySelector("#map-zoom-canvas");
    const pctBtn = board.querySelector("#map-zoom-pct");
    let mapScale = 1;
    let mapPanX = 0;
    let mapPanY = 0;
    let suppressPinClick = false;

    const clampMapTransform = () => {
      if (!viewport || !canvasEl) return;
      mapScale = Math.max(1, Math.min(2.6, mapScale));
      if (mapScale <= 1.01) {
        mapScale = 1;
        mapPanX = 0;
        mapPanY = 0;
      } else {
        const maxX = ((viewport.clientWidth || 640) * (mapScale - 1)) / 2;
        const maxY = ((viewport.clientHeight || 360) * (mapScale - 1)) / 2;
        mapPanX = Math.max(-maxX, Math.min(maxX, mapPanX));
        mapPanY = Math.max(-maxY, Math.min(maxY, mapPanY));
      }
      canvasEl.style.transform = `translate3d(${mapPanX.toFixed(1)}px, ${mapPanY.toFixed(1)}px, 0) scale(${mapScale.toFixed(3)})`;
      if (pctBtn) pctBtn.textContent = `${Math.round(mapScale * 100)}%`;
      viewport.classList.toggle("is-zoomed", mapScale > 1.01);
    };

    board.querySelectorAll("[data-map-zoom]").forEach((zBtn) => {
      zBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const act = zBtn.dataset.mapZoom;
        if (act === "in") mapScale += 0.35;
        else if (act === "out") mapScale -= 0.35;
        else {
          mapScale = 1;
          mapPanX = 0;
          mapPanY = 0;
        }
        clampMapTransform();
      });
    });

    if (viewport) {
      viewport.addEventListener(
        "wheel",
        (ev) => {
          ev.preventDefault();
          mapScale += ev.deltaY < 0 ? 0.22 : -0.22;
          clampMapTransform();
        },
        { passive: false }
      );

      let dragging = false;
      let startX = 0;
      let startY = 0;
      let basePanX = 0;
      let basePanY = 0;
      let pinchStartDist = 0;
      let pinchStartScale = 1;
      let lastTapMs = 0;

      viewport.addEventListener("mousedown", (ev) => {
        if (mapScale <= 1.01 || ev.button !== 0) return;
        dragging = true;
        suppressPinClick = false;
        startX = ev.clientX;
        startY = ev.clientY;
        basePanX = mapPanX;
        basePanY = mapPanY;
      });
      window.addEventListener("mousemove", (ev) => {
        if (!dragging) return;
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        if (Math.hypot(dx, dy) > 8) suppressPinClick = true;
        mapPanX = basePanX + dx;
        mapPanY = basePanY + dy;
        clampMapTransform();
      });
      window.addEventListener("mouseup", () => {
        if (dragging) {
          dragging = false;
          setTimeout(() => {
            suppressPinClick = false;
          }, 60);
        }
      });

      viewport.addEventListener(
        "touchstart",
        (ev) => {
          if (ev.touches.length === 2) {
            dragging = false;
            suppressPinClick = true;
            pinchStartDist = Math.hypot(
              ev.touches[0].clientX - ev.touches[1].clientX,
              ev.touches[0].clientY - ev.touches[1].clientY
            );
            pinchStartScale = mapScale;
          } else if (ev.touches.length === 1) {
            const now = Date.now();
            if (!ev.target.closest("button") && now - lastTapMs < 290) {
              mapScale = mapScale > 1.2 ? 1 : 1.85;
              clampMapTransform();
              lastTapMs = 0;
              return;
            }
            lastTapMs = now;
            if (mapScale > 1.01) {
              dragging = true;
              suppressPinClick = false;
              startX = ev.touches[0].clientX;
              startY = ev.touches[0].clientY;
              basePanX = mapPanX;
              basePanY = mapPanY;
            }
          }
        },
        { passive: true }
      );

      viewport.addEventListener(
        "touchmove",
        (ev) => {
          if (ev.touches.length === 2 && pinchStartDist > 8) {
            ev.preventDefault();
            const dist = Math.hypot(
              ev.touches[0].clientX - ev.touches[1].clientX,
              ev.touches[0].clientY - ev.touches[1].clientY
            );
            mapScale = pinchStartScale * (dist / pinchStartDist);
            clampMapTransform();
          } else if (ev.touches.length === 1 && dragging && mapScale > 1.01) {
            ev.preventDefault();
            const dx = ev.touches[0].clientX - startX;
            const dy = ev.touches[0].clientY - startY;
            if (Math.hypot(dx, dy) > 9) suppressPinClick = true;
            mapPanX = basePanX + dx;
            mapPanY = basePanY + dy;
            clampMapTransform();
          }
        },
        { passive: false }
      );

      const endMapTouch = (ev) => {
        if (!ev.touches || ev.touches.length === 0) {
          dragging = false;
          pinchStartDist = 0;
          setTimeout(() => {
            suppressPinClick = false;
          }, 80);
        }
      };
      viewport.addEventListener("touchend", endMapTouch, { passive: true });
      viewport.addEventListener("touchcancel", endMapTouch, { passive: true });
    }

    board.querySelectorAll("[data-map-char]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (suppressPinClick || !isWeekdayHub) return;
        modal.classList.add("hidden");
        onPickChar(btn.dataset.mapChar);
      });
    });
    board.querySelectorAll("[data-map-venue]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (suppressPinClick || !isVenueHub) return;
        if (btn.dataset.mapVenue === "river" && !isSummer) return;
        if (btn.dataset.mapVenue === "kalyna_sunset" && !isSpring) return;
        modal.classList.add("hidden");
        onPickVenue(btn.dataset.mapVenue);
      });
    });
    const cozyBtn = board.querySelector("[data-map-cozy]");
    if (cozyBtn && onPickCozy) {
      cozyBtn.addEventListener("click", () => {
        if (suppressPinClick) return;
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
          { done: !!fl.krutovClash1Done || wk > 2, uk: "Тиж. 2: Телеграма Крутова про плагіат і відсіч 🐍", en: "Wk 2: Krutov's Plagiarism Telegram Clash 🐍" },
          { done: !!fl.clash1Done || wk > 3, uk: "Тиж. 3: Дебати біля самовара (Валерія ↔ Клава)", en: "Wk 3: Samovar Debate (Valeria ↔ Klava)" },
          { done: wk > 4, uk: "Тиж. 4: Ревізія генерала Зубова («Гарбузовий атом»)", en: "Wk 4: Gen. Zubov's Pumpkin Atom Audit" },
          { done: !!fl.branchAutumnDone || wk > 5, uk: `Тиж. 5: Осіння розвилка (${fl.branchAutumn === "press" ? "Друкарня" : fl.branchAutumn === "symposium" ? "Симпозіум" : "Не обрано"})`, en: `Wk 5: Autumn Exclusive Split (${fl.branchAutumn || "Open"})` },
          { done: !!fl.krutovClash2Done || wk > 6, uk: "Тиж. 6: Наскок Крутова після визволення Києва 🐍", en: "Wk 6: Krutov's Post-Kyiv Surprise Raid 🐍" },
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
          { done: !!fl.lendLeaseDone || wk > 9, uk: "Тиж. 9: Посилка ленд-лізу та теплий лист із Піттсбурга 📦🇺🇸", en: "Wk 9: American Lend-Lease Parcel & Pittsburgh Letter 📦🇺🇸" },
          { done: !!fl.krutovClash3Done || wk > 10, uk: "Тиж. 10: Замах Крутова на пайок і професора Бергера 🐍", en: "Wk 10: Krutov's Ration Cut & Attack on Prof. Berger 🐍" },
          { done: !!fl.clash3Done || wk > 11, uk: "Тиж. 11: Пайок чи застілля (Дар'я ↔ Ніно)", en: "Wk 11: Rations vs. Feast (Darya ↔ Nino)" },
          { done: wk > 12, uk: "Тиж. 12: Новий рік, ключ Кравчука та Святвечір", en: "Wk 12: Kyiv Key & Sviatyi Vechir Supper" },
          { done: !!fl.voaBbcDone || wk > 13, uk: "Тиж. 13: Короткі хвилі «Голосу Америки» (1942) та BBC 📻", en: "Wk 13: 1942 Voice of America & BBC Shortwave Night 📻" },
          { done: !!fl.branchWinterDone || wk > 14, uk: `Тиж. 14: Зимова розвилка (${fl.branchWinter === "town_night" ? "Ніч у місті" : fl.branchWinter === "deep_crypt" ? "Катакомби з котом" : "Не обрано"})`, en: `Wk 14: Winter Exclusive Split (${fl.branchWinter || "Open"})` },
          { done: !!fl.krutovClash4Done || wk > 15, uk: "Тиж. 15: Нічна засідка Крутова біля «Бімби-1» 🐍", en: "Wk 15: Krutov's Eve-of-Audit Ambush 🐍" },
          { done: wk > 16, uk: "Тиж. 16: Ревізія Крутова та Обітниця в крипті 1775 р.", en: "Wk 16: Krutov Audit & 1775 Crypt Pact", cp: "cp_jan" },
          { done: !!fl.theaterNationalDressDone || wk > 17, uk: "Тиж. 17: Підпільний нуар-бар Клави — Ніч строїв (+20% НКВС) 🎷🎭", en: "Wk 17: Klava's Bribed Noir Bar — National Dress Night (+20% NKVD) 🎷🎭" },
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
          { done: !!fl.springCampingDone || wk > 21, uk: "Тиж. 21: Похід в Урал, купання на річці й Стежка хоробрості 🏕️", en: "Wk 21: Spring Ural Camping, River Swim & Courage Trail 🏕️" },
          { done: !!fl.springKalynaDone || wk > 22, uk: "Тиж. 22: Калиновий берег на заході сонця 🌸🌅", en: "Wk 22: Spring Kalyna Blossoms Sunset Date 🌸🌅" },
          { done: !!fl.branchSummerDone || wk > 23, uk: `Тиж. 23: Літня розвилка (${fl.branchSummer === "river_fest" ? "Річковий пікнік" : fl.branchSummer === "observatory" ? "Гірська обсерваторія" : "Не обрано"})`, en: `Wk 23: Summer Exclusive Split (${fl.branchSummer || "Open"})` },
          { done: !!fl.noirMoleShowdownDone || wk > 24, uk: `Тиж. 24: Таємниця «Сови» (${fl.moleUnmasked ? "✓ Врятовано!" : `${state.moleClues || 0}/3 доказів`})`, en: `Wk 24: Unmasking 'Sova' (${fl.moleUnmasked ? "✓ Redeemed!" : `${state.moleClues || 0}/3 clues`})` },
          { done: !!fl.krutovClash5Done || wk > 25, uk: "Тиж. 25: Фінальний ультиматум і ганьба Крутова 🐍", en: "Wk 25: Krutov's Final Ultimatum & Humiliation 🐍" },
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
      rajesh_end: L("Оберіть д-ра Раджеша на Купала", "Choose Dr. Rajesh at Kupala"),
      harem_end: L("Глибока довіра з більшістю команди, 0 ображених", "Deep trust across the team, 0 estranged"),
      collaborator_end: L("Світогляд Захисного Порядку на Купала", "Protective Order worldview at Kupala"),
      blood_crypt_end: L("Таємниця крипти + нерозкрита «Сова»", "Crypt Cover-Up + 'Sova' not turned"),
      bad_kolyma: L("Підозра НКВС досягла 100%", "NKVD Suspicion hits 100%")
    };

    const chains = window.CHAIN_EPISODE_CATALOG || [];
    if (chains.length > 0) {
      const doneList = state.completedQuests || [];
      const doneCnt = chains.filter((ep) => doneList.includes(ep.id)).length;
      html += `<h3 class="fc-end-title">🔗 ${L(`ПЕРЕПЛЕТЕНІ ІСТОРІЇ АНСАМБЛЮ (${doneCnt}/${chains.length} ПРОЙДЕНО)`, `INTERCONNECTED ENSEMBLE ARCS (${doneCnt}/${chains.length} EXPERIENCED)`)}</h3><div class="fc-end-grid">`;
      chains.forEach((ep) => {
        const seen = doneList.includes(ep.id);
        html += `
          <div class="fc-end-card ${seen ? "open" : ""}">
            <div class="fc-end-head">${seen ? "🔗 " : "○ "}${L(ep.titleUk, ep.titleEn)}</div>
            <div class="fc-end-hint">${L(ep.subUk || `Від Тиж. ${ep.minWeek || 1}`, ep.subEn || `From Wk ${ep.minWeek || 1}`)}</div>
          </div>
        `;
      });
      html += `</div>`;
    }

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
