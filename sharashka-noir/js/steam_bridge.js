// STEAMWORKS ACHIEVEMENT BRIDGE, GAMEPAD / STEAM DECK SUPPORT, CREDITS MODAL & DEMO MODE

(function () {
  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  window.STEAM_DEMO_MODE =
    (typeof window !== "undefined" &&
      window.location &&
      new URLSearchParams(window.location.search).get("demo") === "1") ||
    !!(typeof window !== "undefined" && window.ANDROID_BRIDGE && window.ANDROID_BRIDGE.isDemo && window.ANDROID_BRIDGE.isDemo());

  const ACHIEVEMENTS = {
    ACH_ZUBOV_PUMPKIN: { uk: "Гарбузовий атом", en: "Soviet Pumpkin Atom" },
    ACH_SAMOVAR_DEBATE: { uk: "Між Свободою й Порядком", en: "Between Liberty & Order" },
    ACH_SVIATYI_VECHIR: { uk: "Перша зірка Святвечора", en: "First Star of Sviatyi Vechir" },
    ACH_KRUTOV_AUDIT: { uk: "Вірні серця Об'єкта-404", en: "Loyal Hearts of Object-404" },
    ACH_SOVA_REDEEMED: { uk: "Людяність сильніша за страх", en: "Kindness Over Fear ('Sova')" },
    ACH_GENA_MATH: { uk: "Крейда була мокра!", en: "The Chalk Was Damp!" },
    ACH_BIMBA_99: { uk: "Ідеальні 99.2%", en: "Perfect 99.2% Resonance" },
    ACH_KLAVA_RADIO: { uk: "Джаз на ребрах", en: "Midnight Bone-Music Radio" },
    ACH_MAX_LOVE: { uk: "100💗 Тепло двох сердець", en: "100💗 Heart-Bond Unlocked" },
    ACH_ENDING_ANY: { uk: "Крізь довгу зиму", en: "Through the Long Winter" },
    ACH_SYNDICATE: { uk: "Великий Синдикат Бімби", en: "Grand Syndicate of Bimba" },
    ACH_CODEX_8: { uk: "Хранитель Самвидаву", en: "Keeper of Samizdat" },
    ACH_NO_INTERROGATION: { uk: "Тінь поза підозрою (0 допитів у підвалі)", en: "Uninterrogated Shadow (0 NKVD Cellar Summons)" },
    ACH_NOIR_NATIONAL_DRESS: { uk: "Оксамитовий льох: Ніч забороненої спадщини", en: "Velvet Speakeasy: Night of Forbidden Heritage" },
    ACH_KRUTOV_HUMILIATED: { uk: "На місце, академіку! (Відсіч Крутову)", en: "Put Krutov in His Place!" },
    ACH_ENSEMBLE_CHAINS: { uk: "Тепло спільного кола (Переплетені долі)", en: "Unbroken Winter Circle (Interconnected Fates)" }
  };

  function getUnlockedAch() {
    try {
      return JSON.parse(localStorage.getItem("object404_steam_ach") || "[]");
    } catch (_) {
      return [];
    }
  }

  window.SteamBridge = {
    catalog: ACHIEVEMENTS,
    isDesktop: () => !!(typeof window !== "undefined" && window.DESKTOP_BRIDGE),
    getUnlocked: getUnlockedAch,
    unlock(id, toastFn) {
      if (!ACHIEVEMENTS[id]) return false;
      const list = getUnlockedAch();
      if (list.includes(id)) return false;
      list.push(id);
      localStorage.setItem("object404_steam_ach", JSON.stringify(list));
      if (window.DESKTOP_BRIDGE && window.DESKTOP_BRIDGE.unlockAchievement) {
        try { window.DESKTOP_BRIDGE.unlockAchievement(id); } catch (_) {}
      }
      if (window.ANDROID_BRIDGE && window.ANDROID_BRIDGE.vibrate) {
        try { window.ANDROID_BRIDGE.vibrate(28); } catch (_) {}
      }
      if (typeof toastFn === "function") {
        const meta = ACHIEVEMENTS[id];
        toastFn(`🏆 ${L("Досягнення", "Achievement")}: ${L(meta.uk, meta.en)}`, "#ffd166");
      }
      return true;
    },
    toggleFullscreen() {
      if (window.DESKTOP_BRIDGE && window.DESKTOP_BRIDGE.toggleFullscreen) {
        window.DESKTOP_BRIDGE.toggleFullscreen();
        return;
      }
      if (window.ANDROID_BRIDGE && window.ANDROID_BRIDGE.toggleImmersive) {
        window.ANDROID_BRIDGE.toggleImmersive();
        return;
      }
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  // Steam Deck / Gamepad Controller Loop (D-Pad, Left Stick, 2D Grid Navigation, A/B/X/Y, LB/RB, Start)
  let padCursor = 0;
  let prevButtons = {};
  let lastStickMoveMs = 0;
  function pollGamepad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads && pads[0];
    if (pad && pad.connected) {
      const pressed = (idx) => {
        const now = !!(pad.buttons[idx] && pad.buttons[idx].pressed);
        const was = !!prevButtons[idx];
        prevButtons[idx] = now;
        return now && !was;
      };
      const nowMs = Date.now();
      const axX = (pad.axes && pad.axes[0]) || 0;
      const axY = (pad.axes && pad.axes[1]) || 0;
      let stickDir = null;
      if (nowMs - lastStickMoveMs > 185) {
        if (axY < -0.55) stickDir = "up";
        else if (axY > 0.55) stickDir = "down";
        else if (axX < -0.55) stickDir = "left";
        else if (axX > 0.55) stickDir = "right";
        if (stickDir) lastStickMoveMs = nowMs;
      }

      const choiceOverlay = document.getElementById("choice-overlay");
      const choicesOpen = choiceOverlay && !choiceOverlay.classList.contains("hidden");
      if (choicesOpen) {
        const listEl = document.getElementById("choice-list");
        const btns = [...document.querySelectorAll("#choice-list .choice-btn")];
        if (btns.length > 0) {
          if (padCursor >= btns.length) padCursor = 0;
          const isGrid = listEl && listEl.classList.contains("choice-visual-grid") && btns.length > 1;
          let cols = 1;
          if (isGrid) {
            const firstTop = btns[0].offsetTop;
            cols = btns.filter((b) => Math.abs(b.offsetTop - firstTop) < 12).length || 1;
          }
          let moved = false;
          if (pressed(12) || stickDir === "up") {
            padCursor = (padCursor - cols + btns.length) % btns.length;
            moved = true;
          } else if (pressed(13) || stickDir === "down") {
            padCursor = (padCursor + cols) % btns.length;
            moved = true;
          } else if (pressed(14) || stickDir === "left") {
            padCursor = (padCursor - 1 + btns.length) % btns.length;
            moved = true;
          } else if (pressed(15) || stickDir === "right") {
            padCursor = (padCursor + 1) % btns.length;
            moved = true;
          }
          btns.forEach((b, i) => b.classList.toggle("pad-focus", i === padCursor));
          if (moved && btns[padCursor] && btns[padCursor].scrollIntoView) {
            btns[padCursor].scrollIntoView({ block: "nearest", behavior: "smooth" });
          }
          if (pressed(0) && btns[padCursor]) {
            btns[padCursor].click();
            padCursor = 0;
          }
        }
      } else if (pressed(0)) {
        // A button advances dialogue
        window.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
      }
      if (pressed(1)) {
        // B button: close modal or rollback 1 line
        if (window.triggerRollbackOrClose) window.triggerRollbackOrClose();
      }
      if (pressed(2)) window.dispatchEvent(new KeyboardEvent("keydown", { key: "h" })); // X = Log
      if (pressed(3)) window.dispatchEvent(new KeyboardEvent("keydown", { key: "v" })); // Y = Hide UI
      if (pressed(4)) window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" })); // LB = Map
      if (pressed(5)) {
        const autoBtn = document.getElementById("btn-auto");
        if (autoBtn) autoBtn.click(); // RB = Auto-Advance
      }
      if (pressed(9)) {
        const sm = document.getElementById("btn-save-menu");
        if (sm) sm.click();
      }
    }
    requestAnimationFrame(pollGamepad);
  }
  if (typeof requestAnimationFrame !== "undefined") {
    requestAnimationFrame(pollGamepad);
  }
  window.openCreditsModal = function () {
    const modal = document.getElementById("credits-modal");
    const body = document.getElementById("credits-body");
    if (!modal || !body) return;
    const unlocked = getUnlockedAch();
    const tracks = window.audio && window.audio.getTrackList ? window.audio.getTrackList() : [];

    let html = `
      <div class="credits-section">
        <h3>🕯️ ${L("ПРО ГРУ — OBJECT-404: ЗИМА ТЕПЛИХ СЕРДЕЦЬ", "ABOUT — OBJECT-404: WINTER OF WARM HEARTS")}</h3>
        <p>${L(
          "Історична візуальна новела про людське тепло, взаємну гідність, українську пам'ять та зіткнення культур (Свобода проти Порядку) посеред довгої зими 1943–1944 років. Створено з любов'ю до української культури, гумору та історії науки.",
          "A four-season historical visual novel about human warmth, mutual dignity, Ukrainian memory, and clashes of beliefs and cultures (Liberty vs. Order) across 1943–1944. Crafted with bilingual Ukrainian & English script."
        )}</p>
        <p style="margin-top:6px;color:#ffd166;font-size:0.8rem;">${L(
          "Примітка для Steam: ілюстрації створені за допомогою генеративних AI-інструментів із ручним художнім доопрацюванням та дотриманням єдиного стилю. Усі текстові й програмні модулі відкриті та перевірені.",
          "Steam Transparency Note: Illustrations were created using pre-generated AI art pipelines with custom artistic direction. Music recordings are sourced from public-domain / open-license archives listed below."
        )}</p>
      </div>

      <div class="credits-section">
        <h3>🏆 ${L(`ДОСЯГНЕННЯ STEAM (${unlocked.length}/${Object.keys(ACHIEVEMENTS).length})`, `STEAM ACHIEVEMENTS (${unlocked.length}/${Object.keys(ACHIEVEMENTS).length})`)}</h3>
        <div class="fc-end-grid">
          ${Object.entries(ACHIEVEMENTS)
            .map(([id, m]) => {
              const has = unlocked.includes(id);
              return `<div class="fc-end-card ${has ? "open" : ""}">
                <div class="fc-end-head">${has ? "🏆 " : "🔒 "}${L(m.uk, m.en)}</div>
              </div>`;
            })
            .join("")}
        </div>
      </div>

      <div class="credits-section">
        <h3>🎼 ${L("МУЗИЧНІ ЗАПИСИ ТА АВТОРСЬКІ КРЕДИТИ", "MUSIC CREDITS & ARCHIVE SOURCES")}</h3>
        <div class="credits-music-list">
          ${tracks
            .map(
              (tr) =>
                `<div class="credits-track-row"><strong>${L(tr.uk, tr.en)}</strong><span>${L(tr.composerUk, tr.composerEn)} • ${tr.license || "Public Domain / Wikimedia Commons"}</span></div>`
            )
            .join("")}
        </div>
      </div>
    `;
    body.innerHTML = html;
    modal.classList.remove("hidden");
  };

  window.showSteamDemoEndModal = function () {
    const modal = document.getElementById("demo-end-modal");
    if (!modal) return;
    const tEl = document.getElementById("demo-end-title");
    const dEl = document.getElementById("demo-end-desc");
    if (tEl) {
      tEl.textContent = L(
        "Дякуємо за гру у безкоштовному демо!",
        "Thank You for Playing the Free Steam Demo!"
      );
    }
    if (dEl) {
      dEl.textContent = L(
        "Ви завершили Жовтень 1943 (Тижні 1–4), першу відсіч Крутову, Дебати біля самовара та ревізію генерала Зубова! Додайте повну версію у список бажаного в Steam, щоб відкрити всі 28 тижнів, 8 рутів кохання із 100💗 CG, підпільний нуар-бар, таємницю «Сови» та всі 12 фіналів!",
        "You have completed October 1943 (Weeks 1–4), your first clash with Krutov, the Samovar Debate, and General Zubov's inspection! Wishlist the full edition on Steam to experience all 28 four-season weeks, 8 full romance routes with 100💗 CGs, the underground noir bar, the 'Sova' mystery, and all 12 endings!"
      );
    }
    modal.classList.remove("hidden");
  };
})();
