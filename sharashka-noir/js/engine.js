// Bilingual (UK / EN) Core Visual Novel, 28-Week 4-Season Calendar, Checkpoints & Gallery Engine

(function () {
  const CALLSIGN_KEY = "object404_active_callsign";
  const LANG_KEY = "object404_active_lang";
  const FONT_SIZE_KEY = "object404_font_size";
  const FONT_SCALE_MAP = { compact: "0.9", normal: "1", large: "1.16", xlarge: "1.32" };

  // Native Android File-Backed Save Mirroring & Google Drive Auto-Backup Restore
  let nativeBackupTimer = null;
  function hasAnyLocalSaveKey() {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || "";
        if (k.startsWith("obj404_p_") && k.includes("_save_")) return true;
      }
    } catch (_) {}
    return false;
  }

  function restoreNativeAndroidBackupIfNeeded() {
    if (!window.ANDROID_BRIDGE || typeof window.ANDROID_BRIDGE.readNativeBackup !== "function") return;
    if (hasAnyLocalSaveKey()) return;
    try {
      const raw = window.ANDROID_BRIDGE.readNativeBackup();
      if (!raw) return;
      const parsed = JSON.parse(String(raw));
      const entries = parsed && parsed.entries;
      if (!entries || typeof entries !== "object") return;
      for (const [k, v] of Object.entries(entries)) {
        if ((k.startsWith("obj404_") || k.startsWith("object404_")) && typeof v === "string") {
          localStorage.setItem(k, v);
        }
      }
    } catch (err) {
      console.warn("Native Android backup restore skipped:", err);
    }
  }
  restoreNativeAndroidBackupIfNeeded();

  function flushNativeAndroidBackupNow() {
    if (!window.ANDROID_BRIDGE || typeof window.ANDROID_BRIDGE.writeNativeBackup !== "function") return;
    try {
      const entries = {};
      let count = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || "";
        if (k.startsWith("obj404_") || k.startsWith("object404_")) {
          const val = localStorage.getItem(k);
          if (typeof val === "string") {
            entries[k] = val;
            count++;
          }
        }
      }
      if (count > 0) {
        window.ANDROID_BRIDGE.writeNativeBackup(
          JSON.stringify({
            format: "object404-native-backup-v1",
            updatedAt: new Date().toISOString(),
            entries
          })
        );
      }
    } catch (err) {
      console.warn("Native Android backup sync failed:", err);
    }
  }

  window.syncNativeAndroidBackup = function (immediate = false) {
    if (!window.ANDROID_BRIDGE || typeof window.ANDROID_BRIDGE.writeNativeBackup !== "function") return;
    clearTimeout(nativeBackupTimer);
    if (immediate) {
      flushNativeAndroidBackupNow();
    } else {
      nativeBackupTimer = setTimeout(flushNativeAndroidBackupNow, 320);
    }
  };

  window.LANG = localStorage.getItem(LANG_KEY) || "uk";
  const isUk = () => window.LANG === "uk";
  const tUI = (k) => (window.I18N && window.I18N[window.LANG] && window.I18N[window.LANG][k]) || k;

  function getCallsign() {
    return (localStorage.getItem(CALLSIGN_KEY) || "Bolbochan_0404").replace(/[^a-zA-Z0-9_-]/g, "_");
  }

  function storagePrefix() {
    return `obj404_p_${getCallsign()}_`;
  }

  function getCharMeta(id) {
    const base = window.CHARACTERS[id];
    if (!base) return null;
    if (isUk() && window.CHARACTERS_UK && window.CHARACTERS_UK[id]) {
      return Object.assign({}, base, window.CHARACTERS_UK[id]);
    }
    return base;
  }

  function getBgTitle(bgKey) {
    if (isUk() && window.BACKGROUNDS_UK && window.BACKGROUNDS_UK[bgKey]) {
      return window.BACKGROUNDS_UK[bgKey];
    }
    const info = window.BACKGROUNDS[bgKey] || window.BACKGROUNDS.lab;
    return info.title;
  }

  function getItemMeta(itemKey) {
    const base = window.ITEMS_CATALOG[itemKey];
    if (!base) return null;
    if (isUk() && window.ITEMS_UK && window.ITEMS_UK[itemKey]) {
      return Object.assign({}, base, window.ITEMS_UK[itemKey]);
    }
    return base;
  }

  function getCgMeta(cgKey) {
    const base = window.CG_CATALOG[cgKey];
    if (!base) return null;
    if (isUk() && window.CG_UK && window.CG_UK[cgKey]) {
      return Object.assign({}, base, window.CG_UK[cgKey]);
    }
    return base;
  }

  const defaultState = () => ({
    sceneId: "prologue_start",
    lineIndex: 0,
    chapter: isUk() ? "ПРОЛОГ • ЖОВТЕНЬ 1943" : "PROLOGUE • OCT 1943",
    location: getBgTitle("lab"),
    bg: "lab",
    cg: null,
    item: null,
    music: "lab",
    protagMood: isUk() ? "Стоїчні вуса" : "Stoic Mustache",
    protagEmote: "",
    week: 1,
    bimba: 25,
    suspicion: 15,
    rubles: 24,
    samizdat: 1,
    battalion: 20,
    dignity: 100,
    moral: 0,
    moleClues: 0,
    phaseKeyInstalled: false,
    selectedDatePartner: "valeria",
    loyalCount: 0,
    alliesList: [],
    saboteursList: [],
    charChapter: {
      valeria: 1,
      sofiya: 1,
      darya: 1,
      marta: 1,
      klava: 1,
      nino: 1,
      ostap: 1,
      lev: 1,
      rajesh: 1,
      bubnov: 1,
      gena: 1
    },
    completedQuests: [],
    completedDates: {},
    resentment: {
      valeria: 0,
      sofiya: 0,
      darya: 0,
      marta: 0,
      klava: 0,
      nino: 0,
      gena: 0,
      rajesh: 0
    },
    flags: {},
    affection: {
      valeria: 15,
      sofiya: 18,
      darya: 16,
      marta: 15,
      klava: 15,
      nino: 16,
      gena: 15,
      rajesh: 17
    },
    stage: {
      left: null,
      center: null,
      right: null
    }
  });

  let state = defaultState();
  let historyLog = [];
  let isTyping = false;
  let fullLineText = "";
  let typeTimer = null;
  let autoMode = false;
  let skipMode = false;
  let autoTimer = null;
  let activeBgSlot = "a";
  let particleType = "cherenkov";
  let activeChoiceButtons = [];
  let textSpeed = localStorage.getItem("object404_text_speed") || "normal";
  let fontSizeMode = localStorage.getItem(FONT_SIZE_KEY) || "normal";
  if (!FONT_SCALE_MAP[fontSizeMode]) fontSizeMode = "normal";

  function applyFontSize(mode) {
    fontSizeMode = FONT_SCALE_MAP[mode] ? mode : "normal";
    document.documentElement.style.setProperty("--dlg-font-scale", FONT_SCALE_MAP[fontSizeMode]);
    document.querySelectorAll(".fontsize-pill[data-fontsize]").forEach((b) => {
      b.classList.toggle("active", b.dataset.fontsize === fontSizeMode);
    });
  }
  applyFontSize(fontSizeMode);

  let uiHidden = false;
  let rollbackStack = [];
  const EXPRESSION_HEROES = new Set(["valeria", "sofiya", "darya", "marta", "klava", "nino", "gena", "rajesh", "bubnov"]);

  function resolvePortraitImg(charInfo, slotData) {
    if (!charInfo || !EXPRESSION_HEROES.has(charInfo.id)) return charInfo.img;
    if (slotData && slotData.expr && ["smile", "blush", "serious"].includes(slotData.expr)) {
      return `assets/chars/${charInfo.id}_${slotData.expr}.jpg`;
    }
    const em = (slotData && slotData.emote) || "";
    const mood = String((slotData && slotData.mood) || "").toLowerCase();
    if (
      /[😳💗💞❤️🥂]/.test(em) ||
      /blush|shy|fluster|melt|bashful|kiss|tender|рум|шарі|збентеж|ніжн|закох|серц/.test(mood)
    ) {
      return `assets/chars/${charInfo.id}_blush.jpg`;
    }
    if (
      /[❗💢💧🕯️📋🕵️🐍📐🥶]/.test(em) ||
      /serious|stern|focus|grave|solemn|wary|guard|guard|threat|anger|crisis|серйоз|тривог|сувор|пильн|задум|спокійн|рішуч|ображ|туг/.test(mood)
    ) {
      return `assets/chars/${charInfo.id}_serious.jpg`;
    }
    if (
      /[✨☀️☕🍷🎶😉🍨🌸🌻⚡💪🎉🥖🍨]/.test(em) ||
      /smile|joy|happy|laugh|warm|grin|cheer|beam|wink|радіс|усміх|сміх|тепл|сяюч|щасл|весел/.test(mood)
    ) {
      return `assets/chars/${charInfo.id}_smile.jpg`;
    }
    return charInfo.img;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripRichMarkers(str) {
    return String(str || "")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1");
  }

  function formatRichText(str) {
    const safe = escapeHtml(str);
    return safe
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="dlg-bold">$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em class="dlg-em">$1</em>');
  }

  const el = {
    titleScreen: document.getElementById("title-screen"),
    gameScreen: document.getElementById("game-screen"),
    bgA: document.getElementById("bg-layer-a"),
    bgB: document.getElementById("bg-layer-b"),
    cgLayer: document.getElementById("cg-layer"),
    flash: document.getElementById("flash-overlay"),
    hudChapter: document.getElementById("hud-chapter"),
    hudLocation: document.getElementById("hud-location"),
    barBimba: document.getElementById("bar-bimba"),
    valBimba: document.getElementById("val-bimba"),
    barSuspicion: document.getElementById("bar-suspicion"),
    valSuspicion: document.getElementById("val-suspicion"),
    valRubles: document.getElementById("val-rubles"),
    valSamizdat: document.getElementById("val-samizdat"),
    valBattalion: document.getElementById("val-battalion"),
    affDrawer: document.getElementById("affection-drawer"),
    affList: document.getElementById("affection-list"),
    toasts: document.getElementById("toast-container"),
    itemShowcase: document.getElementById("item-showcase"),
    itemImg: document.getElementById("item-showcase-img"),
    itemTitle: document.getElementById("item-showcase-title"),
    itemDesc: document.getElementById("item-showcase-desc"),
    stageWrap: document.getElementById("stage-characters"),
    slots: {
      left: document.getElementById("slot-left"),
      center: document.getElementById("slot-center"),
      right: document.getElementById("slot-right")
    },
    choiceOverlay: document.getElementById("choice-overlay"),
    choicePrompt: document.getElementById("choice-prompt"),
    choiceList: document.getElementById("choice-list"),
    protagMood: document.getElementById("protag-mood"),
    protagEmote: document.getElementById("protag-emote"),
    dialogueBox: document.getElementById("dialogue-box"),
    speakerBanner: document.getElementById("speaker-banner"),
    speakerName: document.getElementById("speaker-name"),
    speakerTitle: document.getElementById("speaker-title"),
    dialogueText: document.getElementById("dialogue-text"),
    nextIndicator: document.getElementById("next-indicator"),
    endingModal: document.getElementById("ending-modal"),
    endingTitle: document.getElementById("ending-title"),
    endingDesc: document.getElementById("ending-desc"),
    endingKicker: document.getElementById("ending-kicker"),
    endingStats: document.getElementById("ending-stats-summary"),
    saveModal: document.getElementById("save-modal"),
    saveGrid: document.getElementById("save-slots-grid"),
    galleryModal: document.getElementById("gallery-modal"),
    galleryContent: document.getElementById("gallery-content"),
    lightboxModal: document.getElementById("lightbox-modal"),
    lightboxImg: document.getElementById("lightbox-img"),
    historyModal: document.getElementById("history-modal"),
    historyContent: document.getElementById("history-content"),
    codexModal: document.getElementById("codex-modal"),
    codexContent: document.getElementById("codex-content"),
    jukeboxModal: document.getElementById("jukebox-modal"),
    jukeboxList: document.getElementById("jukebox-track-list"),
    restoreUiBtn: document.getElementById("btn-restore-ui"),
    callsignInput: document.getElementById("reader-callsign-input"),
    clearanceText: document.getElementById("clearance-status-text"),
    clearancePill: document.getElementById("clearance-stamp-pill"),
    statCgs: document.getElementById("stat-cgs"),
    statItems: document.getElementById("stat-items"),
    statNotes: document.getElementById("stat-notes"),
    statEnds: document.getElementById("stat-ends"),
    btnLangUk: document.getElementById("btn-lang-uk"),
    btnLangEn: document.getElementById("btn-lang-en"),
    btnLangHud: document.getElementById("btn-lang-hud")
  };

  // Upgraded Multi-Layer Living Background & Atmospheric Shader Canvas
  const canvas = document.getElementById("fx-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let parallaxX = 0;
  let parallaxY = 0;

  window.addEventListener("mousemove", (ev) => {
    parallaxX = ((ev.clientX / Math.max(1, window.innerWidth)) - 0.5) * 14;
    parallaxY = ((ev.clientY / Math.max(1, window.innerHeight)) - 0.5) * 10;
    const posStr = `calc(50% + ${-parallaxX.toFixed(1)}px) calc(50% + ${-parallaxY.toFixed(1)}px)`;
    if (el.bgA) el.bgA.style.backgroundPosition = posStr;
    if (el.bgB) el.bgB.style.backgroundPosition = posStr;
  });

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function initParticles() {
    particles = Array.from({ length: 85 }, (_, idx) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.0 + Math.random() * 3.4,
      depth: 0.45 + (idx % 3) * 0.45,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.18 + Math.random() * 0.58
    }));
  }
  initParticles();

  function renderParticles() {
    const w = canvas.width;
    const h = canvas.height;
    const now = Date.now() * 0.001;
    ctx.clearRect(0, 0, w, h);

    const bgKey = state.bg || "lab";

    // 1. Dynamic Scene Ambient Lighting Shaders (Cherenkov Rays / Firelight / Steam / River Ripples)
    if (bgKey === "lab" || bgKey === "catacombs") {
      // Pulsing volumetric cyan Cherenkov shafts
      const pulse = 0.055 + Math.sin(now * 1.9) * 0.025;
      const grad = ctx.createLinearGradient(w * 0.5, 0, w * 0.5, h);
      grad.addColorStop(0, `rgba(56, 217, 245, ${pulse * 1.5})`);
      grad.addColorStop(0.65, `rgba(25, 165, 220, ${pulse * 0.7})`);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(w * 0.34 + Math.sin(now * 0.5) * 18, 0);
      ctx.lineTo(w * 0.66 + Math.sin(now * 0.5) * 18, 0);
      ctx.lineTo(w * 0.82, h);
      ctx.lineTo(w * 0.18, h);
      ctx.closePath();
      ctx.fill();
    } else if (bgKey === "boiler" || bgKey === "kitchen" || bgKey === "barracks" || bgKey === "kupala_bg") {
      // Warm flickering hearth / bonfire glow
      const flicker = 0.09 + Math.sin(now * 7.3) * 0.025 + Math.cos(now * 11.1) * 0.015;
      const fGrad = ctx.createRadialGradient(w * 0.5, h * 0.96, 20, w * 0.5, h * 0.9, h * 0.65);
      fGrad.addColorStop(0, `rgba(255, 138, 43, ${flicker * 1.6})`);
      fGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = fGrad;
      ctx.fillRect(0, 0, w, h);
    } else if (bgKey === "banya" || bgKey === "cafe") {
      // Drifting translucent steam clouds
      for (let s = 0; s < 4; s++) {
        const sx = ((now * 26 * (0.6 + s * 0.2) + s * 320) % (w + 420)) - 210;
        const sy = h * (0.35 + s * 0.14) + Math.sin(now * 0.8 + s) * 22;
        const sGrad = ctx.createRadialGradient(sx, sy, 10, sx, sy, 210);
        sGrad.addColorStop(0, bgKey === "banya" ? "rgba(255, 248, 238, 0.11)" : "rgba(255, 240, 220, 0.055)");
        sGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = sGrad;
        ctx.fillRect(0, 0, w, h);
      }
    } else if (bgKey === "river") {
      // Shimmering summer water caustics along river surface
      ctx.strokeStyle = "rgba(140, 235, 255, 0.12)";
      ctx.lineWidth = 2;
      for (let r = 0; r < 7; r++) {
        const ry = h * 0.62 + r * 26 + Math.sin(now * 1.8 + r) * 5;
        ctx.beginPath();
        for (let rx = 0; rx <= w; rx += 40) {
          const wy = ry + Math.sin(rx * 0.02 + now * 2.4 + r) * 4;
          if (rx === 0) ctx.moveTo(rx, wy);
          else ctx.lineTo(rx, wy);
        }
        ctx.stroke();
      }
    }

    // 2. Multi-Depth Atmospheric Particles
    for (const p of particles) {
      if (particleType === "snow") {
        p.x += (Math.sin(now * 1.3 + p.phase) * 0.65 + 0.45) * p.depth;
        p.y += (0.85 + p.r * 0.42) * p.depth;
        ctx.fillStyle = `rgba(238, 246, 255, ${p.alpha * p.depth})`;
      } else if (particleType === "embers") {
        p.x += Math.sin(now * 2.2 + p.y * 0.02 + p.phase) * 0.55;
        p.y -= (0.65 + p.r * 0.28) * p.depth;
        ctx.fillStyle = `rgba(255, ${140 + Math.floor((p.phase * 25) % 80)}, 52, ${p.alpha * 0.9})`;
      } else if (particleType === "cherenkov") {
        p.x += Math.sin(now + p.phase) * 0.28;
        p.y -= 0.35 + Math.abs(p.vy) * 0.35;
        ctx.fillStyle = `rgba(56, 217, 245, ${(0.25 + Math.sin(now * 3 + p.phase) * 0.2) * p.alpha})`;
      } else {
        p.x += p.vx * 0.45;
        p.y += p.vy * 0.45;
        ctx.fillStyle = bgKey === "river"
          ? `rgba(255, 236, 145, ${(0.35 + Math.sin(now * 4 + p.phase) * 0.3) * p.alpha})`
          : `rgba(235, 215, 165, ${p.alpha * 0.38})`;
      }

      if (p.y > h + 12) p.y = -12;
      if (p.y < -12) p.y = h + 12;
      if (p.x > w + 12) p.x = -12;
      if (p.x < -12) p.x = w + 12;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (particleType === "snow" ? p.depth : 1), 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(renderParticles);
  }
  renderParticles();

  function getList(suffix) {
    try {
      return JSON.parse(localStorage.getItem(storagePrefix() + suffix) || "[]");
    } catch {
      return [];
    }
  }

  function addUnique(suffix, id) {
    const arr = getList(suffix);
    if (!arr.includes(id)) {
      arr.push(id);
      localStorage.setItem(storagePrefix() + suffix, JSON.stringify(arr));
      refreshPortalProfile();
      window.syncNativeAndroidBackup();
      return true;
    }
    return false;
  }

  function applyLanguageUI() {
    document.documentElement.lang = window.LANG;
    el.btnLangUk.classList.toggle("active", isUk());
    el.btnLangEn.classList.toggle("active", !isUk());
    el.btnLangHud.textContent = isUk() ? "🇺🇦 УКР" : "🇬🇧 ENG";

    const setTxt = (id, key, html = false) => {
      const node = document.getElementById(id);
      if (!node) return;
      if (html) node.innerHTML = tUI(key);
      else node.textContent = tUI(key);
    };

    setTxt("ui-stamp-top", "stampTop");
    setTxt("ui-portal-title", "portalTitleMain", true);
    setTxt("ui-portal-tagline", "portalTagline");
    setTxt("ui-badge-scenes", "badgeScenes");
    setTxt("ui-badge-routes", "badgeRoutes");
    setTxt("ui-badge-gallery", "badgeGallery");
    setTxt("ui-terminal-bar", "terminalBar");
    setTxt("ui-clearance-kicker", "clearanceKicker");
    setTxt("ui-callsign-label", "callsignLabel");
    setTxt("btn-stamp-login", "stampBtn");
    setTxt("btn-new-game", "btnNewGame");
    setTxt("btn-continue", "btnContinue");
    setTxt("btn-open-gallery", "btnGallery");
    setTxt("btn-open-load", "btnLoad");
    setTxt("btn-open-codex", "btnCodex");
    setTxt("btn-portal-export", "btnExportSaves");
    setTxt("btn-portal-import", "btnImportSaves");
    setTxt("btn-modal-export", "btnExportSaves");
    setTxt("btn-modal-import", "btnImportSaves");
    setTxt("save-toolbar-hint", "saveToolbarHint");
    setTxt("ui-title-footer", "titleFooter");
    setTxt("ui-hud-bimba", "hudBimba");
    setTxt("ui-hud-nkvd", "hudNkvd");
    setTxt("ui-hud-rubles", "hudRubles");
    setTxt("btn-hearts", "hudHearts");
    setTxt("btn-gallery-hud", "hudArt");
    setTxt("btn-notes", "hudCodex");
    setTxt("btn-history", "hudLog");
    setTxt("btn-rollback", "hudRollback");
    setTxt("btn-auto", "hudAuto");
    setTxt("btn-skip", "hudSkip");
    setTxt("btn-save-menu", "hudSave");
    setTxt("btn-next-track", "hudJukebox");
    setTxt("btn-hide-ui", "hudHideUi");
    setTxt("btn-map-hud", "hudMap");
    setTxt("btn-minigame-hud", "hudMinigame");
    setTxt("btn-flowchart-hud", "hudFlowchart");
    setTxt("btn-portal-flowchart", "btnPortalFlowchart");
    setTxt("btn-portal-credits", "btnPortalCredits");
    setTxt("btn-install-pwa", "btnInstallPwa");
    updateMobileMenuLabel();
    setTxt("credits-modal-title", "creditsModalTitle");
    setTxt("btn-jukebox-fullscreen", "jukeboxFullscreen");
    setTxt("btn-jukebox-credits", "jukeboxCredits");
    setTxt("ui-amb-vol", "uiAmbVol");
    setTxt("ui-sfx-vol", "uiSfxVol");
    setTxt("minigame-modal-title", "minigameModalTitle");
    setTxt("tab-mg-math", "tabMgMath");
    setTxt("tab-mg-reactor", "tabMgReactor");
    setTxt("tab-mg-radio", "tabMgRadio");
    setTxt("map-modal-title", "mapModalTitle");
    setTxt("flowchart-modal-title", "flowchartModalTitle");
    const ambBtn = document.getElementById("btn-ambience-toggle");
    if (ambBtn) {
      ambBtn.textContent = window.audio.ambienceEnabled ? tUI("ambienceOn") : tUI("ambienceOff");
      ambBtn.classList.toggle("active", !!window.audio.ambienceEnabled);
    }
    setTxt("jukebox-modal-title", "jukeboxModalTitle");
    setTxt("ui-jukebox-vol", "jukeboxVolume");
    setTxt("ui-jukebox-speed", "jukeboxSpeed");
    setTxt("ui-jukebox-fontsize", "jukeboxFontSize");
    setTxt("btn-restore-ui", "restoreUiLabel");
    document.title = tUI("docTitle");
    document.querySelectorAll(".speed-pill[data-speed]").forEach((b) => {
      const sp = b.dataset.speed;
      if (sp === "slow") b.textContent = tUI("speedSlow");
      else if (sp === "normal") b.textContent = tUI("speedNormal");
      else if (sp === "fast") b.textContent = tUI("speedFast");
      else if (sp === "instant") b.textContent = tUI("speedInstant");
      b.classList.toggle("active", sp === textSpeed);
    });
    document.querySelectorAll(".fontsize-pill[data-fontsize]").forEach((b) => {
      const fs = b.dataset.fontsize;
      if (fs === "compact") b.textContent = tUI("fontCompact");
      else if (fs === "normal") b.textContent = tUI("fontNormal");
      else if (fs === "large") b.textContent = tUI("fontLarge");
      else if (fs === "xlarge") b.textContent = tUI("fontXLarge");
      b.classList.toggle("active", fs === fontSizeMode);
    });
    document.getElementById("btn-audio").textContent = window.audio.enabled ? tUI("hudAudioOn") : tUI("hudAudioOff");
    setTxt("ui-drawer-title", "drawerTitle");
    setTxt("ui-drawer-hint", "drawerHint");
    setTxt("ui-item-badge", "itemBadge");
    setTxt("ui-protag-name", "protagName");
    setTxt("ending-stamp", "endingClosed");
    setTxt("btn-ending-load", "btnEndingLoad");
    setTxt("btn-ending-title", "btnEndingTitle");
    setTxt("save-modal-title", "saveModalTitle");
    setTxt("gallery-modal-title", "galleryModalTitle");
    setTxt("history-modal-title", "historyModalTitle");
    setTxt("codex-modal-title", "codexModalTitle");

    state.location = getBgTitle(state.bg || "lab");
    if (state.item) setItemShowcase(state.item, true);
    refreshPortalProfile();
    updateHUD();

    // If actively in game, re-render current line or choice prompt in the newly selected language without re-applying stat effects!
    if (el.gameScreen.classList.contains("active")) {
      rerenderCurrentViewInPlace();
    }
  }

  function setLanguage(lang) {
    window.LANG = lang === "en" ? "en" : "uk";
    localStorage.setItem(LANG_KEY, window.LANG);
    window.audio.init();
    window.audio.sfxChoice();
    applyLanguageUI();
    window.syncNativeAndroidBackup();
    showToast(isUk() ? "🇺🇦 Мову змінено: Українська" : "🇬🇧 Language switched: English", "#ffd166");
  }

  function seasonKeyForWeek(wk) {
    const w = wk || 1;
    if (w <= 8) return "autumn";
    if (w <= 18) return "winter";
    if (w <= 22) return "spring";
    return "summer";
  }

  function setBackground(bgKey) {
    const info = window.BACKGROUNDS[bgKey] || window.BACKGROUNDS.lab;
    state.bg = bgKey;
    state.location = getBgTitle(bgKey);
    const season = seasonKeyForWeek(state.week);
    let bgUrl = info.url;
    let pType = info.particles || "dust";
    if (bgKey === "courtyard") {
      bgUrl = `assets/bg/monastery_${season}.jpg`;
      pType = season === "winter" ? "snow" : "dust";
    } else if (bgKey === "chess_park" || bgKey === "photo_atelier") {
      bgUrl = season === "winter" ? `assets/bg/${bgKey}.jpg` : `assets/bg/${bgKey}_${season}.jpg`;
      pType = season === "winter" && bgKey === "chess_park" ? "snow" : "dust";
    }
    particleType = pType;

    const nextSlot = activeBgSlot === "a" ? el.bgB : el.bgA;
    const prevSlot = activeBgSlot === "a" ? el.bgA : el.bgB;

    nextSlot.style.backgroundImage = `url('${bgUrl}')`;
    nextSlot.classList.add("visible");
    prevSlot.classList.remove("visible");
    activeBgSlot = activeBgSlot === "a" ? "b" : "a";
    if (window.audio && window.audio.setAmbience) window.audio.setAmbience(bgKey);
    updateHUD();
  }

  function setEventCG(cgKey) {
    state.cg = cgKey || null;
    if (cgKey && window.CG_CATALOG[cgKey]) {
      const info = getCgMeta(cgKey);
      el.cgLayer.style.backgroundImage = `url('${info.img}')`;
      el.cgLayer.classList.remove("hidden");
      el.stageWrap.style.opacity = "0";
      if (addUnique("cgs", cgKey)) {
        showToast(`🖼️ ${isUk() ? "Відкрито арт події" : "Event CG Unlocked"}: ${info.title}`, "#ffd166");
      }
    } else {
      el.cgLayer.classList.add("hidden");
      el.stageWrap.style.opacity = "1";
    }
  }

  function setItemShowcase(itemKey, silent = false) {
    state.item = itemKey || null;
    if (itemKey && window.ITEMS_CATALOG[itemKey]) {
      const info = getItemMeta(itemKey);
      el.itemImg.src = info.img;
      el.itemImg.alt = info.title;
      el.itemTitle.textContent = info.title;
      el.itemDesc.textContent = info.desc;
      el.itemShowcase.classList.remove("hidden");
      if (!silent && addUnique("items", itemKey)) {
        showToast(`🥟 ${isUk() ? "Відкрито реліквію" : "Relic Unlocked"}: ${info.title}`, "#f4c095");
      }
    } else {
      el.itemShowcase.classList.add("hidden");
    }
  }

  function showToast(msg, color = "#d8b26e", onClickFn = null) {
    const div = document.createElement("div");
    div.className = onClickFn ? "stat-toast clickable-toast" : "stat-toast";
    div.style.borderLeftColor = color;
    div.textContent = msg;
    if (typeof onClickFn === "function") {
      div.addEventListener("click", (ev) => {
        ev.stopPropagation();
        onClickFn();
        div.remove();
      });
    }
    el.toasts.appendChild(div);
    setTimeout(() => div.remove(), onClickFn ? 4600 : 3100);
  }

  function flashScreen(color = "rgba(255,255,255,0.75)") {
    el.flash.style.background = color;
    el.flash.style.opacity = "1";
    setTimeout(() => {
      el.flash.style.opacity = "0";
    }, 180);
  }

  function shakeScreen() {
    el.gameScreen.classList.remove("anim-shake");
    void el.gameScreen.offsetWidth;
    el.gameScreen.classList.add("anim-shake");
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function unlockNote(noteId) {
    if (!window.HISTORICAL_NOTES || !window.HISTORICAL_NOTES[noteId]) return;
    const isNew = addUnique("notes", noteId);
    if (isNew) {
      if (window.SteamBridge && getList("notes").length >= 8) {
        window.SteamBridge.unlock("ACH_CODEX_8", showToast);
      }
      const title =
        isUk() && window.HISTORICAL_NOTES_UK && window.HISTORICAL_NOTES_UK[noteId]
          ? window.HISTORICAL_NOTES_UK[noteId].title
          : window.HISTORICAL_NOTES[noteId].title;
      showToast(
        `📖 ${isUk() ? "Історична довідка" : "Historical Note"}: ${title} ↗`,
        "#82ccdd",
        () => {
          codexActiveTab = "all";
          codexSearchQuery = title;
          renderCodexModal();
          el.codexModal.classList.remove("hidden");
        }
      );
    }
  }

  function applyEffects(effects) {
    if (!effects) return;
    const uk = isUk();
    if (typeof effects.bimba === "number" && effects.bimba !== 0) {
      state.bimba = clamp(state.bimba + effects.bimba, 0, 100);
      showToast(`☢️ ${uk ? "Готовність Бімби" : "Bimba Readiness"} ${effects.bimba > 0 ? "+" : ""}${effects.bimba}%`, "#38d9f5");
      window.audio.sfxGeiger();
    }
    if (typeof effects.suspicion === "number" && effects.suspicion !== 0) {
      const prevSusp = state.suspicion;
      const delta = Math.round(effects.suspicion);
      state.suspicion = clamp(state.suspicion + delta, 0, 100);
      showToast(
        `👁️ ${uk ? "Підозра НКВС" : "NKVD Suspicion"} ${delta > 0 ? "+" : ""}${delta}%`,
        delta > 0 ? "#e63946" : "#2ed573"
      );
      if (delta > 0 && state.suspicion >= 85 && prevSusp < 85) {
        window.audio.sfxStamp();
        showToast(uk ? "⛓️ СТАТТЯ 58! ОРДЕР НА ГУЛАГ МАЙЖЕ ПІДПИСАНО — ПЕРЕПУСТКИ СКАСОВАНО!" : "⛓️ ARTICLE 58! GULAG WARRANT IMMINENT — TOWN PASSES REVOKED!", "#ff2e44");
      } else if (delta > 0 && state.suspicion >= 65 && prevSusp < 65) {
        window.audio.sfxStamp();
        showToast(uk ? "🚨 ПИЛЬНЕ СЛІДСТВО НКВС! ЩЕ КІЛЬКА НЕОБЕРЕЖНИХ КРОКІВ — І КОЛИМА!" : "🚨 NKVD UNDER INVESTIGATION! ONE MORE SLIP MEANS KOLYMA GULAG!", "#e63946");
      }
    }
    if (typeof effects.rubles === "number" && effects.rubles !== 0) {
      state.rubles = Math.max(0, state.rubles + effects.rubles);
      showToast(`🎟️ ${uk ? "Талони й рублі" : "Coupons & Rubles"} ${effects.rubles > 0 ? "+" : ""}${effects.rubles}`, "#ffd166");
    }
    if (typeof effects.samizdat === "number" && effects.samizdat !== 0) {
      state.samizdat = Math.max(0, state.samizdat + effects.samizdat);
      showToast(`📕 ${uk ? "Самвидав" : "Samizdat"} ${effects.samizdat > 0 ? "+" : ""}${effects.samizdat}`, "#82ccdd");
      if (effects.samizdat > 0 && !(typeof effects.suspicion === "number" && effects.suspicion < 0)) {
        state.suspicion = clamp(state.suspicion + 4, 0, 100);
        showToast(uk ? "👁️ Заборонений самвидав! Підозра НКВС +4%" : "👁️ Banned Samizdat Risk! NKVD Suspicion +4%", "#e63946");
      }
    }
    if (typeof effects.battalion === "number" && effects.battalion !== 0) {
      state.battalion = clamp(state.battalion + effects.battalion, 0, 100);
      showToast(`🎖️ ${uk ? "312-й батальйон" : "312th Battalion"} ${effects.battalion > 0 ? "+" : ""}${effects.battalion}`, "#e58e26");
    }
    if (typeof effects.dignity === "number" && effects.dignity !== 0) {
      state.dignity = clamp((state.dignity || 100) + effects.dignity, 0, 200);
      showToast(`〰️ ${uk ? "Честь вусів" : "Mustache Dignity"} ${effects.dignity > 0 ? "+" : ""}${effects.dignity}%`, "#d8b26e");
    }
    if (typeof effects.moral === "number" && effects.moral !== 0) {
      state.moral = clamp((state.moral || 0) + effects.moral, -100, 100);
    }
    if (effects.note) {
      const notes = Array.isArray(effects.note) ? effects.note : [effects.note];
      notes.forEach((nId) => unlockNote(nId));
    }
    if (typeof effects.moleClue === "number" && effects.moleClue > 0) {
      state.moleClues = Math.min(3, (state.moleClues || 0) + effects.moleClue);
      showToast(
        uk
          ? `🕵️ Слідство «Сова»: Знайдено доказ (${state.moleClues}/3)!`
          : `🕵️ Agent 'Sova' Hunt: Clue Discovered (${state.moleClues}/3)!`,
        "#c56cf0"
      );
    }
    if (effects.phaseKey) {
      state.phaseKeyInstalled = true;
      showToast(uk ? "🔑 Таємний київський ключ Кравчука встановлено!" : "🔑 Secret Kravchuk-Kyiv Phase-Key Installed!", "#38d9f5");
    }
    if (effects.note) {
      if (Array.isArray(effects.note)) effects.note.forEach(unlockNote);
      else unlockNote(effects.note);
    }
    if (effects.affection) {
      if (!state.resentment) state.resentment = {};
      const entries = Object.entries(effects.affection);
      for (const [charId, delta] of entries) {
        if (delta === 0) continue;
        state.affection[charId] = clamp((state.affection[charId] || 0) + delta, 0, 100);
        if (delta > 0) {
          if (state.resentment[charId] > 0) {
            state.resentment[charId] = Math.max(0, state.resentment[charId] - 1);
          }
          // Hidden rivalry fallout — players read character reactions instead of seeing spoiler numbers!
          const rivalId = !effects.noRivalry && window.RIVAL_PAIRS && window.RIVAL_PAIRS[charId];
          if (rivalId && delta >= 6 && !(effects.affection[rivalId] > 0)) {
            const penalty = Math.max(3, Math.round(delta * 0.45));
            state.affection[rivalId] = clamp((state.affection[rivalId] || 0) - penalty, 0, 100);
            state.resentment[rivalId] = Math.min(5, (state.resentment[rivalId] || 0) + 1);
          }
        } else {
          state.resentment[charId] = Math.min(5, (state.resentment[charId] || 0) + 1);
        }
      }
    }
    if (effects.flags) {
      Object.assign(state.flags, effects.flags);
    }
    updateHUD();
  }

  function updateHUD() {
    el.hudChapter.textContent = state.chapter;
    el.hudLocation.textContent = state.location;
    const wk = clamp(state.week || 1, 1, 28);
    const sIcon = document.getElementById("hud-season-icon");
    const sNum = document.getElementById("hud-week-num");
    const sBar = document.getElementById("hud-week-bar");
    if (sIcon && sNum && sBar) {
      sIcon.textContent = wk <= 8 ? "🍂" : wk <= 18 ? "❄️" : wk <= 22 ? "🌸" : "🌻";
      sNum.textContent = `${wk}/28`;
      sBar.style.width = `${Math.round((wk / 28) * 100)}%`;
    }
    el.barBimba.style.width = `${state.bimba}%`;
    el.valBimba.textContent = `${state.bimba}%${state.phaseKeyInstalled ? "🔑" : ""}`;
    el.barSuspicion.style.width = `${state.suspicion}%`;
    const suspPrefix = state.suspicion >= 85 ? "⛓️ " : state.suspicion >= 65 ? "🚨 " : state.suspicion >= 45 ? "⚠️ " : "";
    el.valSuspicion.textContent = `${suspPrefix}${state.suspicion}%`;
    el.valSuspicion.classList.toggle("nkvd-danger-val", state.suspicion >= 65);
    const mobDot = document.getElementById("mobile-nkvd-dot");
    if (mobDot) mobDot.classList.toggle("hidden", state.suspicion < 55);
    if (el.gameScreen) {
      el.gameScreen.classList.toggle("nkvd-alert-warn", state.suspicion >= 55 && state.suspicion < 75);
      el.gameScreen.classList.toggle("nkvd-alert-danger", state.suspicion >= 75);
    }
    el.valRubles.textContent = `${state.rubles}`;
    el.valSamizdat.textContent = `${state.samizdat}`;
    el.valBattalion.textContent = `${state.battalion}`;
    const rawMood = state.protagMood || "";
    el.protagMood.textContent =
      isUk() && (!rawMood || rawMood === "Stoic Mustache")
        ? "Стоїчні вуса"
        : !isUk() && rawMood === "Стоїчні вуса"
          ? "Stoic Mustache"
          : rawMood || "Stoic Mustache";

    // Update Moral Compass & Agent 'Sova' Mole HUD Pills
    const mVal = state.moral || 0;
    const barMoral = document.getElementById("bar-moral");
    const valMoral = document.getElementById("val-moral");
    const iconMoral = document.getElementById("val-moral-icon");
    if (barMoral && valMoral && iconMoral) {
      if (mVal >= 0) {
        barMoral.style.left = "50%";
        barMoral.style.width = `${mVal / 2}%`;
        barMoral.style.background = "linear-gradient(90deg, #38d9f5, #ffd166)";
      } else {
        const wPct = Math.abs(mVal) / 2;
        barMoral.style.left = `${50 - wPct}%`;
        barMoral.style.width = `${wPct}%`;
        barMoral.style.background = "linear-gradient(90deg, #74b9ff, #a29bfe)";
      }
      valMoral.textContent = mVal > 0 ? `+${mVal}` : `${mVal}`;
      iconMoral.textContent = mVal >= 30 ? "🗽" : mVal <= -30 ? "🏛️" : "⚖️";
    }
    const valMole = document.getElementById("val-mole");
    if (valMole) {
      valMole.textContent = state.flags && state.flags.moleUnmasked ? "✓" : `${state.moleClues || 0}/3`;
    }

    if (state.protagEmote) {
      el.protagEmote.textContent = state.protagEmote;
      el.protagEmote.classList.remove("hidden");
    } else {
      el.protagEmote.classList.add("hidden");
    }

    el.affList.innerHTML = "";
    const compassCard = document.createElement("div");
    compassCard.className = "compass-summary-card";
    const fillStyle = mVal >= 0
      ? `left:50%;width:${mVal / 2}%;background:linear-gradient(90deg,#38d9f5,#ffd166);`
      : `left:${50 - Math.abs(mVal) / 2}%;width:${Math.abs(mVal) / 2}%;background:linear-gradient(90deg,#74b9ff,#a29bfe);`;
    const stanceLabel = mVal >= 20
      ? (isUk() ? "🗽 Вільний дух і гідність" : "🗽 Liberty & Free Spirit")
      : mVal <= -20
        ? (isUk() ? "🏛️ Обережний порядок" : "🏛️ Protective Order")
        : (isUk() ? "⚖️ Рівновага переконань" : "⚖️ Balanced Worldview");
    const sovaStatus = state.flags && state.flags.moleUnmasked
      ? (isUk() ? "✓ Розкрито й врятовано" : "✓ Unmasked & Redeemed")
      : `${state.moleClues || 0}/3`;
    compassCard.innerHTML = `
      <div class="compass-summary-top">
        <span>${stanceLabel} (${mVal > 0 ? "+" + mVal : mVal})</span>
        <span>🕵️ ${sovaStatus}</span>
      </div>
      <div class="compass-summary-bar"><div class="compass-summary-mid"></div><div class="compass-summary-fill" style="${fillStyle}"></div></div>
      <div style="display:flex;justify-content:space-between;color:#b5aa99;font-size:0.7rem;">
        <span>🏛️ ${isUk() ? "Порядок (-100)" : "Order (-100)"}</span>
        <span>🗽 ${isUk() ? "Свобода (+100)" : "Liberty (+100)"}</span>
      </div>
    `;
    el.affList.appendChild(compassCard);
    Object.values(window.CHARACTERS)
      .filter((c) => c.romanceable)
      .forEach((baseChar) => {
        const c = getCharMeta(baseChar.id);
        const val = state.affection[c.id] || 0;
        const res = (state.resentment && state.resentment[c.id]) || 0;
        const estranged = res >= 3 || val <= 10;
        const hasMaxCg = getList("cgs").includes(`cg_max_${c.id}`);
        // Hidden numeric meters — players read intuitive impressions & facial expressions!
        let moodImpression, statusClass;
        if (estranged) {
          moodImpression = isUk() ? "🥶 Холод і образа" : "🥶 Distant & Hurt";
          statusClass = "estranged";
        } else if (hasMaxCg || val >= 88) {
          moodImpression = isUk() ? "💞 Нерозривне серце" : "💞 Deep Devotion";
          statusClass = "loyal";
        } else if (val >= 55) {
          moodImpression = isUk() ? "🕯️ Глибока довіра" : "🕯️ Deep Trust";
          statusClass = "loyal";
        } else if (val >= 32) {
          moodImpression = isUk() ? "☕ Теплішає" : "☕ Warming Up";
          statusClass = "risk";
        } else {
          moodImpression = isUk() ? "❄️ Придивляється" : "❄️ Guarded";
          statusClass = "risk";
        }
        const liveAvatar = EXPRESSION_HEROES.has(c.id)
          ? estranged
            ? `assets/chars/${c.id}_serious.jpg`
            : hasMaxCg || val >= 80
              ? `assets/chars/${c.id}_blush.jpg`
              : val >= 32
                ? `assets/chars/${c.id}_smile.jpg`
                : c.img
          : c.img;
        const row = document.createElement("div");
        row.className = "aff-row";
        row.innerHTML = `
          <img src="${liveAvatar}" class="aff-avatar" alt="${c.shortName}" />
          <div class="aff-info">
            <div class="aff-name-line">
              <span style="color:${c.color}">${c.shortName}</span>
              <span class="loyalty-tag ${statusClass}">${moodImpression}</span>
            </div>
            <div class="aff-role">${c.archetype}</div>
          </div>
        `;
        el.affList.appendChild(row);
      });
  }

  function applyStageStep(stepStage, step) {
    if (!stepStage) return;
    const incomingChars = new Set();
    for (const val of Object.values(stepStage)) {
      if (val && val.char && val.char !== "bolbochan") {
        incomingChars.add(val.char);
      }
    }
    // Clear any existing slot holding a character moving into a new slot (or any stale bolbochan slot)
    ["left", "center", "right"].forEach((pos) => {
      const cur = state.stage[pos];
      if (cur && cur.char && (cur.char === "bolbochan" || incomingChars.has(cur.char))) {
        if (!(pos in stepStage)) {
          state.stage[pos] = null;
        }
      }
    });
    // Place characters into requested slots while routing "bolbochan" exclusively to #protag-box
    const placed = new Set(["bolbochan"]);
    ["center", "left", "right"].forEach((pos) => {
      if (!(pos in stepStage)) return;
      const val = stepStage[pos];
      if (!val || !val.char) {
        state.stage[pos] = null;
        return;
      }
      if (val.char === "bolbochan") {
        if (val.mood && !(step && step.protagMood)) state.protagMood = interpolateText(val.mood);
        if (val.emote !== undefined && !(step && step.protagEmote !== undefined)) state.protagEmote = val.emote;
        state.stage[pos] = null;
        return;
      }
      if (placed.has(val.char)) {
        state.stage[pos] = null;
        return;
      }
      placed.add(val.char);
      state.stage[pos] = val;
    });
    // Guarantee uniqueness across all 3 slots
    const finalSeen = new Set(["bolbochan"]);
    ["center", "left", "right"].forEach((pos) => {
      const s = state.stage[pos];
      if (!s || !s.char) return;
      if (finalSeen.has(s.char)) {
        state.stage[pos] = null;
      } else {
        finalSeen.add(s.char);
      }
    });
  }

  function renderStage(activeSpeakerId) {
    const protagBox = document.getElementById("protag-box");
    if (protagBox) {
      protagBox.classList.toggle("protag-speaking", activeSpeakerId === "bolbochan");
    }
    // Defensive deduplication across slots (even when loading older saves):
    // prioritize activeSpeakerId's slot, then center, left, right, and never duplicate bolbochan on stage.
    const chosenSlotForChar = new Map();
    const order = ["center", "left", "right"];
    order.forEach((pos) => {
      const sd = state.stage[pos];
      if (!sd || !sd.char || sd.char === "bolbochan") return;
      if (!chosenSlotForChar.has(sd.char) || activeSpeakerId === sd.char) {
        if (!chosenSlotForChar.has(sd.char)) {
          chosenSlotForChar.set(sd.char, pos);
        }
      }
    });

    ["left", "center", "right"].forEach((pos) => {
      const slotEl = el.slots[pos];
      const slotData = state.stage[pos];
      if (
        !slotData ||
        !slotData.char ||
        slotData.char === "bolbochan" ||
        chosenSlotForChar.get(slotData.char) !== pos
      ) {
        slotEl.classList.add("hidden");
        return;
      }
      const charInfo = getCharMeta(slotData.char);
      if (!charInfo) {
        slotEl.classList.add("hidden");
        return;
      }
      slotEl.classList.remove("hidden");
      const img = slotEl.querySelector(".char-img");
      const resolvedSrc = resolvePortraitImg(charInfo, slotData);
      if (img.getAttribute("src") !== resolvedSrc) {
        img.setAttribute("src", resolvedSrc);
      }
      img.setAttribute("alt", charInfo.name);
      slotEl.querySelector(".char-caption").textContent = slotData.mood
        ? `${charInfo.shortName} • ${interpolateText(slotData.mood)}`
        : charInfo.shortName;

      const emoteEl = slotEl.querySelector(".char-emote");
      if (slotData.emote) {
        emoteEl.textContent = slotData.emote;
        emoteEl.style.display = "block";
      } else {
        emoteEl.textContent = "";
        emoteEl.style.display = "none";
      }

      slotEl.style.setProperty("--speaker-glow", charInfo.glow);
      if (activeSpeakerId && activeSpeakerId === slotData.char) {
        slotEl.classList.add("speaking");
        slotEl.classList.remove("dimmed");
      } else if (activeSpeakerId && activeSpeakerId !== "bolbochan" && activeSpeakerId !== "narrator") {
        slotEl.classList.remove("speaking");
        slotEl.classList.add("dimmed");
      } else {
        slotEl.classList.remove("speaking", "dimmed");
      }
    });
  }

  function interpolateText(raw) {
    if (typeof raw === "function") return raw(state);
    return raw;
  }

  function getUkSceneOverlay(sceneId) {
    if (!isUk() || !window.STORY_UK) return null;
    return window.STORY_UK[sceneId] || null;
  }

  function getResolvedLineText(sceneId, lineIdx, step) {
    const ukOverlay = getUkSceneOverlay(sceneId);
    if (ukOverlay && Array.isArray(ukOverlay.lines) && ukOverlay.lines[lineIdx] !== undefined) {
      const entry = ukOverlay.lines[lineIdx];
      if (typeof entry === "string") return entry;
      if (entry && typeof entry.text === "string") return entry.text;
    }
    return interpolateText(step.text || "");
  }

  function getResolvedChoices(sceneId, scene) {
    const rawChoices = typeof scene.choices === "function" ? scene.choices(state) : scene.choices;
    if (!rawChoices) return null;
    const ukOverlay = getUkSceneOverlay(sceneId);
    if (!ukOverlay || !Array.isArray(ukOverlay.choices)) return rawChoices;

    return rawChoices.map((ch, idx) => {
      const ukCh = ukOverlay.choices[idx];
      if (!ukCh) return ch;
      return Object.assign({}, ch, {
        label: ukCh.label || ch.label,
        tag: ukCh.tag !== undefined ? ukCh.tag : ch.tag
      });
    });
  }

  function getResolvedPrompt(sceneId, scene) {
    const ukOverlay = getUkSceneOverlay(sceneId);
    if (ukOverlay && ukOverlay.choicePrompt) return ukOverlay.choicePrompt;
    return scene.choicePrompt ? interpolateText(scene.choicePrompt) : tUI("chooseDefault");
  }

  function rerenderCurrentViewInPlace() {
    const scene = window.STORY_SCENES[state.sceneId];
    if (!scene) return;
    const ukOverlay = getUkSceneOverlay(state.sceneId);
    if (ukOverlay && ukOverlay.chapter) {
      state.chapter = ukOverlay.chapter;
    } else if (scene.chapter) {
      state.chapter = interpolateText(scene.chapter);
    }

    const lines = typeof scene.lines === "function" ? scene.lines(state) : scene.lines;
    if (!lines || state.lineIndex >= lines.length) {
      if (scene.choices) {
        presentChoices(getResolvedPrompt(state.sceneId, scene), getResolvedChoices(state.sceneId, scene));
      }
      updateHUD();
      return;
    }

    const step = lines[state.lineIndex];
    const speakerId = step.speaker || "narrator";
    renderSpeakerBanner(speakerId, step);
    renderStage(speakerId);
    fullLineText = getResolvedLineText(state.sceneId, state.lineIndex, step);
    finishTyping();
    updateHUD();
  }

  function renderSpeakerBanner(speakerId, step) {
    if (speakerId === "narrator") {
      el.speakerBanner.classList.add("hidden");
      el.dialogueText.classList.add("narration");
    } else {
      el.speakerBanner.classList.remove("hidden");
      el.dialogueText.classList.remove("narration");
      const c = getCharMeta(speakerId);
      if (c) {
        el.speakerName.textContent = c.name;
        el.speakerName.style.color = c.color;
        el.speakerTitle.textContent = c.title;
      } else {
        const ukGeneral = isUk() && step.speakerName === "General-Lieutenant Zubov";
        el.speakerName.textContent = ukGeneral
          ? "Генерал-лейтенант Зубов"
          : step.speakerName || speakerId;
        el.speakerName.style.color = "#f3dca8";
        el.speakerTitle.textContent = ukGeneral
          ? "Спеціальний атомний комітет (Москва)"
          : step.speakerTitle || "";
      }
    }
  }

  function runCurrentStep() {
    clearTimeout(autoTimer);
    const scene = window.STORY_SCENES[state.sceneId];
    if (!scene) {
      console.error("Missing scene:", state.sceneId);
      if (state.sceneId !== "week_weekday_hub" && window.STORY_SCENES["week_weekday_hub"]) {
        jumpToScene("week_weekday_hub");
      }
      return;
    }

    const ukOverlay = getUkSceneOverlay(state.sceneId);

    if (state.lineIndex === 0) {
      setEventCG(scene.cg || null);
      setItemShowcase(scene.item || null);
      if (ukOverlay && ukOverlay.chapter) {
        state.chapter = ukOverlay.chapter;
      } else if (scene.chapter) {
        state.chapter = interpolateText(scene.chapter);
      }
      if (scene.bg) setBackground(scene.bg);
      if (scene.music) {
        state.music = scene.music;
        window.audio.playMood(scene.music);
      }
      if (scene.clearStage) {
        state.stage = { left: null, center: null, right: null };
      }
      if (scene.note) {
        if (Array.isArray(scene.note)) scene.note.forEach(unlockNote);
        else unlockNote(scene.note);
      }
      if (scene.effects) applyEffects(scene.effects);
      if (scene.onEnter) scene.onEnter(state);
      updateHUD();
    }

    if (state.suspicion >= 100 && state.sceneId !== "ending_bad_kolyma") {
      jumpToScene("ending_bad_kolyma");
      return;
    }

    const lines = typeof scene.lines === "function" ? scene.lines(state) : scene.lines;
    if (!lines || state.lineIndex >= lines.length) {
      if (scene.choices) {
        presentChoices(getResolvedPrompt(state.sceneId, scene), getResolvedChoices(state.sceneId, scene));
        return;
      }
      if (scene.ending) {
        triggerEnding(scene.ending);
        return;
      }
      if (scene.next) {
        const nextId = typeof scene.next === "function" ? scene.next(state) : scene.next;
        jumpToScene(nextId);
        return;
      }
      return;
    }

    const step = lines[state.lineIndex];

    if (step.bg) setBackground(step.bg);
    if (step.cg !== undefined) setEventCG(step.cg);
    if (step.item !== undefined) setItemShowcase(step.item);
    if (step.music) {
      state.music = step.music;
      window.audio.playMood(step.music);
    }
    if (step.chapter) state.chapter = interpolateText(step.chapter);
    if (step.clearStage) state.stage = { left: null, center: null, right: null };
    if (step.stage) {
      applyStageStep(step.stage, step);
    }
    if (step.protagMood) state.protagMood = step.protagMood;
    if (step.protagEmote !== undefined) state.protagEmote = step.protagEmote;
    if (step.flash) flashScreen(step.flash === true ? undefined : step.flash);
    if (step.shake) shakeScreen();
    if (step.sfx === "stamp") window.audio.sfxStamp();
    if (step.sfx === "geiger") window.audio.sfxGeiger();
    if (step.sfx === "heart") window.audio.sfxHeart();
    if (step.note) {
      if (Array.isArray(step.note)) step.note.forEach(unlockNote);
      else unlockNote(step.note);
    }
    if (step.effects) applyEffects(step.effects);

    updateHUD();

    const speakerId = step.speaker || "narrator";
    renderStage(speakerId);
    renderSpeakerBanner(speakerId, step);

    fullLineText = getResolvedLineText(state.sceneId, state.lineIndex, step);
    const charMeta = getCharMeta(speakerId);
    historyLog.push({
      speaker:
        speakerId === "narrator"
          ? tUI("narrationSpeaker")
          : (charMeta && charMeta.shortName) || step.speakerName || speakerId,
      text: fullLineText
    });
    if (historyLog.length > 260) historyLog.shift();

    startTypewriter(fullLineText);
  }

  function startTypewriter(text) {
    clearInterval(typeTimer);
    el.choiceOverlay.classList.add("hidden");
    activeChoiceButtons = [];

    if (skipMode || textSpeed === "instant") {
      el.dialogueText.innerHTML = formatRichText(text);
      isTyping = false;
      el.nextIndicator.style.visibility = "visible";
      if (skipMode) {
        autoTimer = setTimeout(advanceDialogue, 110);
      } else if (autoMode) {
        const delay = clamp(text.length * 34, 1500, 4800);
        autoTimer = setTimeout(advanceDialogue, delay);
      }
      return;
    }

    const plainText = stripRichMarkers(text);
    const intervalMs = textSpeed === "slow" ? 30 : textSpeed === "fast" ? 8 : 16;
    const stepChars = textSpeed === "fast" ? 3 : 2;

    isTyping = true;
    el.dialogueText.textContent = "";
    el.nextIndicator.style.visibility = "hidden";
    let idx = 0;

    typeTimer = setInterval(() => {
      idx += stepChars;
      if (idx >= plainText.length) {
        el.dialogueText.innerHTML = formatRichText(text);
        finishTyping();
      } else {
        el.dialogueText.textContent = plainText.slice(0, idx);
        if (idx % 6 === 0) window.audio.sfxTick();
      }
    }, intervalMs);
  }

  function finishTyping() {
    clearInterval(typeTimer);
    isTyping = false;
    el.dialogueText.innerHTML = formatRichText(fullLineText);
    el.nextIndicator.style.visibility = "visible";

    if (autoMode) {
      const delay = clamp(fullLineText.length * 34, 1500, 4800);
      autoTimer = setTimeout(advanceDialogue, delay);
    }
  }

  function pushRollback() {
    rollbackStack.push(JSON.parse(JSON.stringify(state)));
    if (rollbackStack.length > 40) rollbackStack.shift();
  }

  function stepBack() {
    if (!el.gameScreen.classList.contains("active")) return;
    if (rollbackStack.length === 0) {
      showToast(isUk() ? "Це початок поточного запису" : "At beginning of history buffer", "#b5aa99");
      return;
    }
    clearInterval(typeTimer);
    clearTimeout(autoTimer);
    state = rollbackStack.pop();
    el.choiceOverlay.classList.add("hidden");
    setBackground(state.bg || "lab");
    setEventCG(state.cg || null);
    setItemShowcase(state.item || null, true);
    runCurrentStep();
  }

  function advanceDialogue() {
    window.audio.init();
    if (!el.choiceOverlay.classList.contains("hidden")) return;
    if (isTyping) {
      finishTyping();
      return;
    }
    pushRollback();
    state.lineIndex++;
    saveSlot("autosave", true);
    runCurrentStep();
  }

  function sanitizeChoiceTag(rawTag) {
    if (!rawTag) return "";
    const txt = String(rawTag);
    // Keep neutral non-spoiler tags (price in Rubles, chapter progress, or simple neutral labels)
    if (/[💗🗽🏛️⚔️⚡]|stings|зачепить|NKVD|Підозр|Bimba|Бімб|Moral|Компас|Свобод|Поряд|Ревнощ|Jealous/i.test(txt)) {
      const mCost = txt.match(/-?\d+\s*🎟️/);
      if (mCost) return mCost[0];
      return "";
    }
    return txt;
  }

  const REPEATABLE_HUB_SCENES = new Set([
    "week_weekday_hub",
    "week_quest_hub",
    "week_after_quest",
    "week_date_venue_hub"
  ]);

  function getSeenChoiceSet() {
    try {
      const arr = JSON.parse(localStorage.getItem(storagePrefix() + "seen_choices") || "[]");
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }

  function markChoiceSeen(sceneId, idx) {
    if (!sceneId || REPEATABLE_HUB_SCENES.has(sceneId)) return;
    try {
      const set = getSeenChoiceSet();
      const key = `${sceneId}::${idx}`;
      if (!set.has(key)) {
        set.add(key);
        localStorage.setItem(storagePrefix() + "seen_choices", JSON.stringify([...set]));
      }
    } catch (_) {}
  }

  function presentChoices(promptText, choices) {
    skipMode = false;
    document.getElementById("btn-skip").classList.remove("active");
    el.choicePrompt.textContent = interpolateText(promptText);
    el.choiceList.innerHTML = "";
    el.choiceOverlay.classList.remove("hidden");
    el.nextIndicator.style.visibility = "hidden";
    activeChoiceButtons = [];

    const seenSet = REPEATABLE_HUB_SCENES.has(state.sceneId) ? null : getSeenChoiceSet();
    const visible = (choices || [])
      .map((ch, origIdx) => ({ ch, origIdx }))
      .filter(({ ch }) => !ch.condition || ch.condition(state));
    const isVisualGrid = visible.some(({ ch }) => !!ch.cardImg);
    el.choiceList.classList.toggle("choice-visual-grid", isVisualGrid);

    visible.forEach(({ ch, origIdx }, idx) => {
      const wasExplored = !!(seenSet && seenSet.has(`${state.sceneId}::${origIdx}`));
      const btn = document.createElement("button");
      btn.className = isVisualGrid && ch.cardImg ? "choice-btn choice-pic-card" : "choice-btn";
      if (wasExplored) btn.classList.add("choice-explored");

      if (isVisualGrid && ch.cardImg) {
        const imgClass = ch.cardPortrait ? "choice-card-img portrait-crop" : "choice-card-img";
        const subLine = ch.cardSub ? `<div class="choice-card-sub">${escapeHtml(interpolateText(ch.cardSub))}</div>` : "";
        const safeTag = sanitizeChoiceTag(ch.tag ? interpolateText(ch.tag) : "");
        btn.innerHTML = `
          <div class="choice-card-media">
            <img src="${ch.cardImg}" alt="" class="${imgClass}" />
            ${idx < 9 ? `<span class="choice-card-key">${idx + 1}</span>` : ""}
            ${safeTag ? `<span class="choice-card-badge">${escapeHtml(safeTag)}</span>` : ""}
          </div>
          <div class="choice-card-body">
            <div class="choice-card-title">${escapeHtml(interpolateText(ch.label))}${wasExplored ? ` <span class="choice-seen-badge" title="${isUk() ? "Вже обирали раніше" : "Previously explored"}">✓</span>` : ""}</div>
            ${subLine}
          </div>
        `;
      } else {
        const leftWrap = document.createElement("span");
        leftWrap.style.display = "flex";
        leftWrap.style.alignItems = "center";

        if (idx < 9) {
          const numBadge = document.createElement("span");
          numBadge.className = "choice-num-key";
          numBadge.textContent = `${idx + 1}`;
          leftWrap.appendChild(numBadge);
        }

        const labelSpan = document.createElement("span");
        labelSpan.textContent = interpolateText(ch.label);
        leftWrap.appendChild(labelSpan);
        btn.appendChild(leftWrap);

        const rightWrap = document.createElement("span");
        rightWrap.style.display = "flex";
        rightWrap.style.alignItems = "center";
        rightWrap.style.gap = "6px";

        if (wasExplored) {
          const seenSpan = document.createElement("span");
          seenSpan.className = "choice-seen-badge";
          seenSpan.title = isUk() ? "Вже обирали раніше" : "Previously explored";
          seenSpan.textContent = "✓";
          rightWrap.appendChild(seenSpan);
        }

        const safeTag = sanitizeChoiceTag(ch.tag ? interpolateText(ch.tag) : "");
        if (safeTag) {
          const tagSpan = document.createElement("span");
          tagSpan.className = "choice-tag";
          tagSpan.textContent = safeTag;
          rightWrap.appendChild(tagSpan);
        }
        if (rightWrap.childNodes.length > 0) btn.appendChild(rightWrap);
      }

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        window.audio.sfxChoice();
        if (window.ANDROID_BRIDGE && window.ANDROID_BRIDGE.vibrate) {
          try { window.ANDROID_BRIDGE.vibrate(14); } catch (_) {}
        }
        markChoiceSeen(state.sceneId, origIdx);
        el.choiceOverlay.classList.add("hidden");
        activeChoiceButtons = [];
        if (ch.effects) applyEffects(ch.effects);
        if (ch.onSelect) ch.onSelect(state);
        const target = typeof ch.next === "function" ? ch.next(state) : ch.next;
        if (target) {
          jumpToScene(target);
        } else {
          state.lineIndex++;
          runCurrentStep();
        }
      });

      activeChoiceButtons.push(btn);
      el.choiceList.appendChild(btn);
    });
  }

  function jumpToScene(sceneId) {
    if (window.STEAM_DEMO_MODE && state.week >= 5 && sceneId === "week_weekday_hub") {
      saveSlot("autosave", true);
      if (window.showSteamDemoEndModal) window.showSteamDemoEndModal();
      return;
    }
    pushRollback();
    if (window.SteamBridge) {
      if (sceneId === "milestone_oct_zubov_2") window.SteamBridge.unlock("ACH_ZUBOV_PUMPKIN", showToast);
      if (sceneId === "clash_valeria_klava") window.SteamBridge.unlock("ACH_SAMOVAR_DEBATE", showToast);
      if (sceneId === "festival_ukr_christmas_done") window.SteamBridge.unlock("ACH_SVIATYI_VECHIR", showToast);
      if (sceneId === "milestone_jan_triumph") window.SteamBridge.unlock("ACH_KRUTOV_AUDIT", showToast);
      if (sceneId === "noir_mole_redeemed") window.SteamBridge.unlock("ACH_SOVA_REDEEMED", showToast);
      if (sceneId === "event_theater_national_dress") window.SteamBridge.unlock("ACH_NOIR_NATIONAL_DRESS", showToast);
      if (/^krutov_clash_[1-5]_a$/.test(sceneId)) window.SteamBridge.unlock("ACH_KRUTOV_HUMILIATED", showToast);
      if (sceneId.startsWith("chain_")) {
        const seenChains = (state.completedQuests || []).filter((q) => String(q).startsWith("chain_")).length;
        if (seenChains >= 3) window.SteamBridge.unlock("ACH_ENSEMBLE_CHAINS", showToast);
      }
      if (sceneId.startsWith("max_love_")) window.SteamBridge.unlock("ACH_MAX_LOVE", showToast);
    }
    state.sceneId = sceneId;
    state.lineIndex = 0;
    saveSlot("autosave", true);
    runCurrentStep();
  }

  function triggerEnding(endingId) {
    window.audio.sfxStamp();
    addUnique("endings", endingId);
    if (window.SteamBridge) {
      window.SteamBridge.unlock("ACH_ENDING_ANY", showToast);
      if (endingId === "harem_end") window.SteamBridge.unlock("ACH_SYNDICATE", showToast);
      if (endingId !== "bad_kolyma" && !(state.flags && state.flags.nkvdCrisisDone)) {
        window.SteamBridge.unlock("ACH_NO_INTERROGATION", showToast);
      }
    }
    const endToHero = {
      valeria_end: "valeria",
      sofiya_end: "sofiya",
      darya_end: "darya",
      marta_end: "marta",
      klava_end: "klava",
      nino_end: "nino",
      gena_end: "gena",
      rajesh_end: "rajesh"
    };
    const hId = endToHero[endingId];
    if (hId && (state.affection[hId] || 0) >= 85) {
      addUnique("cgs", `cg_max_${hId}`);
    }

    const baseMeta = window.ENDINGS_CATALOG[endingId] || {
      title: "Classified Dossier Closed",
      heroine: "Object-404",
      summary: "Your four seasons in Object-404 enter secret legend."
    };
    const meta =
      isUk() && window.ENDINGS_UK && window.ENDINGS_UK[endingId]
        ? window.ENDINGS_UK[endingId]
        : baseMeta;

    const cleanRecord =
      endingId !== "bad_kolyma" &&
      !(state.flags && state.flags.nkvdCrisisDone)
        ? isUk()
          ? " | 🕵️ Підвал НКВС: 0 допитів (Бездоганна конспірація!)"
          : " | 🕵️ NKVD Cellar: 0 Interrogations (Flawless Tradecraft!)"
        : state.flags && state.flags.nkvdCrisisDone
          ? isUk()
            ? " | 🚨 Підвал НКВС: Пережито допит за ст. 58"
            : " | 🚨 NKVD Cellar: Survived Art. 58 Interrogation"
          : "";
    el.endingKicker.textContent = `${tUI("endingUnlocked")} • ${meta.heroine.toUpperCase()}`;
    el.endingTitle.textContent = meta.title;
    el.endingDesc.textContent = meta.summary;
    el.endingStats.textContent = `${isUk() ? "Позивний" : "Callsign"}: ${getCallsign()} | ${tUI("hudBimba")}: ${state.bimba}% ${state.phaseKeyInstalled ? "(🔑)" : ""} | 👁️ ${tUI("hudNkvd")}: ${state.suspicion}%${cleanRecord} | CG: ${getList("cgs").length}/${Object.keys(window.CG_CATALOG).length}`;
    if (endingId !== "bad_kolyma" && !(state.flags && state.flags.nkvdCrisisDone)) {
      showToast(
        isUk()
          ? "🏅 БЕЗДОГАННА КОНСПІРАЦІЯ: Ви пройшли всі 28 тижнів без жодного нічного допиту в підвалі НКВС!"
          : "🏅 FLAWLESS TRADECRAFT: Completed all 28 weeks without a single 2:00 AM NKVD basement interrogation!",
        "#ffd166"
      );
    }
    el.endingModal.classList.remove("hidden");
  }

  window.onAndroidFullUnlock = function (silent = false) {
    window.STEAM_DEMO_MODE = false;
    const demoModal = document.getElementById("demo-end-modal");
    const wasAtGate = !!(demoModal && !demoModal.classList.contains("hidden"));
    if (demoModal) demoModal.classList.add("hidden");
    if (!silent) {
      window.audio.sfxStamp();
      showToast(
        isUk()
          ? "🔓 Повну кампанію Об'єкта-404 (28 тижнів) відкрито назавжди!"
          : "🔓 Full 28-Week Object-404 Campaign Permanently Unlocked!",
        "#2ed573"
      );
    }
    if (wasAtGate && el.gameScreen.classList.contains("active") && (state.week || 1) >= 5) {
      jumpToScene("week_weekday_hub");
    }
  };

  window.onAndroidIapMessage = function (ukMsg, enMsg, color) {
    showToast(isUk() ? ukMsg : enMsg, color || "#ffd166");
  };

  // Automatic Season Checkpoints so players can replay any route easily!
  window.saveSeasonCheckpoint = function (cpId, label) {
    const payload = {
      savedAt: new Date().toLocaleString(),
      label,
      state: JSON.parse(JSON.stringify(state)),
      preview: fullLineText.slice(0, 72) + (fullLineText.length > 72 ? "…" : "")
    };
    localStorage.setItem(storagePrefix() + "save_" + cpId, JSON.stringify(payload));
    window.syncNativeAndroidBackup();
  };

  function saveSlot(slotId, silent = false) {
    const payload = {
      savedAt: new Date().toLocaleString(),
      state: JSON.parse(JSON.stringify(state)),
      preview: fullLineText.slice(0, 78) + (fullLineText.length > 78 ? "…" : "")
    };
    localStorage.setItem(storagePrefix() + "save_" + slotId, JSON.stringify(payload));
    refreshPortalProfile();
    window.syncNativeAndroidBackup();
    if (!silent) {
      window.audio.sfxStamp();
      showToast(`💾 ${isUk() ? "Збережено у слот" : "Saved to Slot"} ${slotId.toUpperCase()}`, "#2ed573");
    }
  }

  function loadSlot(slotId) {
    const raw = localStorage.getItem(storagePrefix() + "save_" + slotId);
    if (!raw) return false;
    try {
      const parsed = JSON.parse(raw);
      state = parsed.state;
      el.titleScreen.classList.remove("active");
      el.gameScreen.classList.add("active");
      el.saveModal.classList.add("hidden");
      el.endingModal.classList.add("hidden");
      setBackground(state.bg || "lab");
      setEventCG(state.cg || null);
      setItemShowcase(state.item || null, true);
      window.audio.playMood(state.music || "lab");
      runCurrentStep();
      showToast(`📂 ${isUk() ? "Завантажено" : "Loaded"} (${slotId.toUpperCase()})`, "#38d9f5");
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  }

  function renderSaveModal() {
    el.saveGrid.innerHTML = "";
    const uk = isUk();
    const slots = [
      { id: "autosave", title: uk ? "⚡ АВТОЗБЕРЕЖЕННЯ" : "⚡ AUTO-ARCHIVE", manual: false },
      { id: "1", title: uk ? "📁 АРХІВНИЙ СЛОТ №01" : "📁 DOSSIER SLOT #01", manual: true },
      { id: "2", title: uk ? "📁 АРХІВНИЙ СЛОТ №02" : "📁 DOSSIER SLOT #02", manual: true },
      { id: "3", title: uk ? "📁 АРХІВНИЙ СЛОТ №03" : "📁 DOSSIER SLOT #03", manual: true },
      { id: "4", title: uk ? "📁 АРХІВНИЙ СЛОТ №04" : "📁 DOSSIER SLOT #04", manual: true },
      { id: "5", title: uk ? "📁 АРХІВНИЙ СЛОТ №05" : "📁 DOSSIER SLOT #05", manual: true },
      { id: "cp_winter", title: uk ? "❄️ ЕТАП: ЗИМА (СІЧЕНЬ)" : "❄️ CHECKPOINT: WINTER", manual: false },
      { id: "cp_jan", title: uk ? "🐍 ЕТАП: РЕВІЗІЯ КРУТОВА" : "🐍 CHECKPOINT: JAN AUDIT", manual: false },
      { id: "cp_summer", title: uk ? "🌻 ЕТАП: ЛІТНЯ РІЧКА" : "🌻 CHECKPOINT: SUMMER ARC", manual: false },
      { id: "cp_kupala", title: uk ? "🔥 ЕТАП: ВИБІР НА КУПАЛА" : "🔥 CHECKPOINT: KUPALA FINALE", manual: false }
    ];
    const inGame = el.gameScreen.classList.contains("active");

    slots.forEach((slot) => {
      const raw = localStorage.getItem(storagePrefix() + "save_" + slot.id);
      const data = raw ? JSON.parse(raw) : null;
      const card = document.createElement("div");
      card.className = "save-slot-card";
      let metaHtml = uk ? "Порожня тека (відкриється автоматично або збережіть вручну)" : "Empty Folder";
      if (data && data.state) {
        const st = data.state;
        const wk = st.week || 1;
        const sIcon = wk <= 8 ? "🍂" : wk <= 18 ? "❄️" : wk <= 22 ? "🌸" : "🌻";
        const mVal = st.moral || 0;
        const mIcon = mVal >= 20 ? "🗽" : mVal <= -20 ? "🏛️" : "⚖️";
        let topCharId = null;
        let topAff = -1;
        Object.keys(window.CHARACTERS || {}).forEach((cid) => {
          if (window.CHARACTERS[cid] && window.CHARACTERS[cid].romanceable) {
            const av = (st.affection && st.affection[cid]) || 0;
            if (av > topAff) {
              topAff = av;
              topCharId = cid;
            }
          }
        });
        const topMeta = topCharId ? getCharMeta(topCharId) : null;
        const avatarHtml = topMeta
          ? `<img src="${topMeta.img}" alt="${escapeHtml(topMeta.shortName)}" title="${escapeHtml(topMeta.shortName)}" class="save-slot-avatar" />`
          : "";
        metaHtml = `
          <div class="save-slot-header-row">
            ${avatarHtml}
            <div>
              <strong>${escapeHtml(st.chapter || "")}</strong><br/>
              <span style="font-size:0.72rem;opacity:0.85;">${escapeHtml(data.savedAt || "")}</span>
            </div>
          </div>
          <div class="save-slot-telemetry">
            <span>${sIcon} ${uk ? "Т." : "Wk "}${wk}/28</span>
            <span>☢️ ${st.bimba ?? 0}%</span>
            <span>👁️ ${st.suspicion ?? 0}%</span>
            <span>🎟️ ${st.rubles ?? 0}</span>
            <span>${mIcon} ${mVal > 0 ? "+" + mVal : mVal}</span>
          </div>
          <em style="display:block;margin-top:4px;">"${escapeHtml(data.preview || "")}"</em>
        `;
      }
      card.innerHTML = `
        <div class="save-slot-title">${slot.title}</div>
        <div class="save-slot-meta">${metaHtml}</div>
        <div class="save-slot-actions">
          ${slot.manual ? `<button data-save="${slot.id}" ${!inGame ? "disabled" : ""}>${uk ? "Зберегти" : "Save"}</button>` : ""}
          <button data-load="${slot.id}" ${!data ? "disabled" : ""}>${uk ? "Завантажити" : "Load"}</button>
          <button data-export="${slot.id}" ${!data ? "disabled" : ""} title="${uk ? "Скачати цей слот (.json)" : "Download this slot (.json)"}">⬇️ .json</button>
        </div>
      `;
      el.saveGrid.appendChild(card);
    });

    el.saveGrid.querySelectorAll("[data-save]").forEach((b) =>
      b.addEventListener("click", () => {
        saveSlot(b.dataset.save);
        renderSaveModal();
      })
    );
    el.saveGrid.querySelectorAll("[data-load]").forEach((b) =>
      b.addEventListener("click", () => loadSlot(b.dataset.load))
    );
    el.saveGrid.querySelectorAll("[data-export]").forEach((b) =>
      b.addEventListener("click", () => exportSlotToFile(b.dataset.export))
    );
  }

  const ALL_SLOT_IDS = ["autosave", "1", "2", "3", "4", "5", "cp_winter", "cp_jan", "cp_summer", "cp_kupala"];

  function downloadJsonFile(filename, payloadObj) {
    const jsonText = JSON.stringify(payloadObj, null, 2);
    if (window.ANDROID_BRIDGE && typeof window.ANDROID_BRIDGE.exportSaveJson === "function") {
      try {
        window.ANDROID_BRIDGE.exportSaveJson(filename, jsonText);
        return;
      } catch (err) {
        console.warn("ANDROID_BRIDGE export fallback:", err);
      }
    }
    const blob = new Blob([jsonText], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 150);
  }

  function exportSlotToFile(slotId) {
    const raw = localStorage.getItem(storagePrefix() + "save_" + slotId);
    if (!raw) return;
    const slotData = JSON.parse(raw);
    const cs = getCallsign();
    const wk = (slotData.state && slotData.state.week) || 1;
    const bundle = {
      format: "object404-winter-save-v1",
      type: "single_slot",
      exportedAt: new Date().toISOString(),
      callsign: cs,
      slotId,
      save: slotData,
      unlocks: {
        cgs: getList("cgs"),
        items: getList("items"),
        notes: getList("notes"),
        endings: getList("endings")
      }
    };
    downloadJsonFile(`object404_${cs}_slot_${slotId}_wk${wk}.json`, bundle);
    showToast(`⬇️ ${isUk() ? "Файл збереження скачано" : "Save File Downloaded"} (${slotId.toUpperCase()})`, "#38d9f5");
  }

  function exportAllSavesToFile() {
    if (el.gameScreen.classList.contains("active")) {
      saveSlot("autosave", true);
    }
    const cs = getCallsign();
    const saves = {};
    let count = 0;
    ALL_SLOT_IDS.forEach((id) => {
      const raw = localStorage.getItem(storagePrefix() + "save_" + id);
      if (raw) {
        saves[id] = JSON.parse(raw);
        count++;
      }
    });
    const bundle = {
      format: "object404-winter-save-v1",
      type: "full_dossier",
      exportedAt: new Date().toISOString(),
      callsign: cs,
      saves,
      unlocks: {
        cgs: getList("cgs"),
        items: getList("items"),
        notes: getList("notes"),
        endings: getList("endings")
      }
    };
    const stamp = new Date().toISOString().slice(0, 10);
    downloadJsonFile(`object404_${cs}_all_saves_${stamp}.json`, bundle);
    showToast(
      isUk()
        ? `⬇️ Скачано досьє ${cs} (${count} збережень у .json)`
        : `⬇️ Downloaded ${cs} Dossier (${count} saves in .json)`,
      "#2ed573"
    );
  }

  function importSavesFromFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        let importedCount = 0;
        if (parsed && parsed.type === "full_dossier" && parsed.saves) {
          for (const [slotId, data] of Object.entries(parsed.saves)) {
            if (data && data.state) {
              localStorage.setItem(storagePrefix() + "save_" + slotId, JSON.stringify(data));
              importedCount++;
            }
          }
        } else if (parsed && parsed.type === "single_slot" && parsed.save && parsed.save.state) {
          const targetSlot = ALL_SLOT_IDS.includes(parsed.slotId) ? parsed.slotId : "1";
          localStorage.setItem(storagePrefix() + "save_" + targetSlot, JSON.stringify(parsed.save));
          importedCount = 1;
        } else if (parsed && parsed.state && parsed.state.sceneId) {
          localStorage.setItem(storagePrefix() + "save_1", JSON.stringify(parsed));
          importedCount = 1;
        } else {
          throw new Error("Unrecognized save JSON structure");
        }

        if (parsed.unlocks) {
          ["cgs", "items", "notes", "endings"].forEach((cat) => {
            if (Array.isArray(parsed.unlocks[cat])) {
              parsed.unlocks[cat].forEach((id) => addUnique(cat, id));
            }
          });
        }
        refreshPortalProfile();
        window.syncNativeAndroidBackup(true);
        if (!el.saveModal.classList.contains("hidden")) {
          renderSaveModal();
        }
        window.audio.sfxStamp();
        showToast(
          isUk()
            ? `📂 Імпортовано збережень: ${importedCount}! Відкрийте слот для гри.`
            : `📂 Imported ${importedCount} save(s)! Ready to load.`,
          "#2ed573"
        );
      } catch (err) {
        console.error(err);
        showToast(
          isUk() ? "⚠️ Некоректний файл збереження .json" : "⚠️ Invalid .json save file",
          "#e63946"
        );
      }
    };
    reader.readAsText(file);
  }

  function renderGalleryModal() {
    addUniqueSafeCover();
    const uk = isUk();
    const cgsSeen = getList("cgs");
    const itemsSeen = getList("items");

    let html = `<h3 style="color:#ffd166;font-family:var(--font-mono);font-size:0.9rem;">🖼️ ${
      uk ? "АРТИ ПОДІЙ ТА КЛЮЧОВИЙ АРТ (НАТИСНІТЬ ДЛЯ ЗБІЛЬШЕННЯ)" : "EVENT CGs & KEY ART (CLICK ANY IMAGE TO ENLARGE)"
    }</h3><div class="gallery-grid">`;
    for (const id of Object.keys(window.CG_CATALOG)) {
      const cg = getCgMeta(id);
      const unlocked = cgsSeen.includes(id) || id === "cover_art";
      if (cg.maxLove && !unlocked) {
        const hMeta = cg.heroineId ? getCharMeta(cg.heroineId) : null;
        const hName = hMeta ? hMeta.shortName : "";
        const pronEn = ["gena", "rajesh"].includes(cg.heroineId) ? "his" : "her";
        html += `
          <div class="gallery-tile" style="cursor:default;border-color:rgba(232,67,147,0.45);background:linear-gradient(135deg,rgba(40,18,36,0.75),rgba(18,16,28,0.85));">
            <div style="height:180px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border-radius:6px;background:rgba(0,0,0,0.45);border:1px dashed rgba(232,67,147,0.5);">
              <span style="font-size:2.2rem;">🔒💞</span>
              <span style="font-family:var(--font-mono);font-size:0.76rem;color:#ff9ff3;">100💗 ${uk ? "ТАЄМНИЙ АРТ" : "SECRET MAX-LOVE CG"}</span>
            </div>
            <div style="font-weight:700;color:#ff9ff3;font-size:0.9rem;margin-top:6px;">${cg.title}</div>
            <div style="font-size:0.78rem;color:var(--text-muted);">${
              uk
                ? `Досягніть найвищої близькості (90–100💗 • ${hName}), щоб відкрити таємну романтичну сцену й цей арт!`
                : `Reach Max Love (90–100💗) with ${hName} to unlock ${pronEn} secret Heart-Bond scene and this exclusive CG!`
            }</div>
          </div>
        `;
      } else {
        html += `
          <div class="gallery-tile" data-zoom="${cg.img}">
            <img src="${cg.img}" alt="${cg.title}" />
            <div style="font-weight:700;color:var(--gold-light);font-size:0.9rem;">${cg.title}</div>
            <div style="font-size:0.75rem;color:${cg.maxLove ? "#ff9ff3" : "#82ccdd"};margin:2px 0 4px;">${
              unlocked ? (cg.maxLove ? (uk ? "💞 Відкрито на 100💗!" : "💞 Unlocked at 100💗!") : (uk ? "✓ Відкрито у сюжеті" : "✓ Witnessed in Story")) : uk ? "Перегляд доступний" : "Preview Available"
            }</div>
            <div style="font-size:0.78rem;color:var(--text-muted);">${cg.desc}</div>
          </div>
        `;
      }
    }

    html += `</div><h3 style="color:#f4c095;font-family:var(--font-mono);font-size:0.9rem;margin-top:18px;">🥟 ${
      uk ? "НАЇДКИ ТА РЕЛІКВІЇ ШАРАШКИ" : "SHARASHKA DELICACIES & CONTRABAND RELICS"
    }</h3><div class="gallery-grid">`;
    for (const id of Object.keys(window.ITEMS_CATALOG)) {
      const item = getItemMeta(id);
      const unlocked = itemsSeen.includes(id);
      html += `
        <div class="gallery-tile" data-zoom="${item.img}">
          <img src="${item.img}" alt="${item.title}" style="height:180px;" />
          <div style="font-weight:700;color:var(--gold-light);font-size:0.9rem;">${item.title}</div>
          <div style="font-size:0.75rem;color:#2ed573;margin:2px 0 4px;">${
            unlocked ? (uk ? "✓ Здобуто у кампанії" : "✓ Collected in Campaign") : uk ? "Перегляд артефакту" : "Artifact Preview"
          }</div>
          <div style="font-size:0.78rem;color:var(--text-muted);">${item.desc}</div>
        </div>
      `;
    }
    html += `</div>`;
    el.galleryContent.innerHTML = html;

    el.galleryContent.querySelectorAll("[data-zoom]").forEach((tile) => {
      tile.addEventListener("click", () => {
        openLightbox(tile.dataset.zoom);
      });
    });
  }

  function renderHistoryModal() {
    el.historyContent.innerHTML = historyLog.length
      ? ""
      : `<p style='color:#b5aa99'>${isUk() ? "Записів прослуховування ще немає." : "No wiretap lines recorded yet."}</p>`;
    historyLog.forEach((item) => {
      const div = document.createElement("div");
      div.className = "history-entry";
      div.innerHTML = `<div class="history-speaker">${escapeHtml(item.speaker)}</div><div class="history-line">${formatRichText(item.text)}</div>`;
      el.historyContent.appendChild(div);
    });
    setTimeout(() => {
      el.historyContent.scrollTop = el.historyContent.scrollHeight;
    }, 20);
  }

  let codexActiveTab = "all";
  let codexSearchQuery = "";

  function renderCodexBodyResults() {
    const gridMount = el.codexContent.querySelector("#codex-results-mount");
    if (!gridMount) return;
    const uk = isUk();
    const unlockedNotes = getList("notes");
    const unlockedEnds = getList("endings");
    const allNotes = Object.entries(window.HISTORICAL_NOTES);
    const q = codexSearchQuery.trim().toLowerCase();
    let html = "";

    if (codexActiveTab !== "cast" && codexActiveTab !== "endings") {
      const filtered = allNotes.filter(([id, n]) => {
        if (codexActiveTab !== "all" && n.wikiGroup !== codexActiveTab) return false;
        if (!q) return true;
        const loc = uk && window.HISTORICAL_NOTES_UK && window.HISTORICAL_NOTES_UK[id] ? window.HISTORICAL_NOTES_UK[id] : n;
        const hay = `${loc.title} ${loc.category} ${loc.summary} ${n.title} ${n.summary}`.toLowerCase();
        return hay.includes(q);
      });
      if (filtered.length === 0) {
        html += `<p style="color:var(--text-muted);font-size:0.88rem;padding:12px 4px;">${uk ? "Нічого не знайдено за вашим запитом." : "No Samizdat entries matched your search."}</p>`;
      } else {
        html += `<div class="codex-grid">`;
        for (const [id, baseNote] of filtered) {
          const note = uk && window.HISTORICAL_NOTES_UK && window.HISTORICAL_NOTES_UK[id]
            ? window.HISTORICAL_NOTES_UK[id]
            : baseNote;
          const seen = unlockedNotes.includes(id);
          const thumb = baseNote.img || "assets/items/samizdat_book.jpg";
          html += `
            <div class="codex-card wiki-article-card" style="border-color:${seen ? "rgba(130,204,221,0.68)" : "rgba(216,178,110,0.28)"}">
              <img src="${thumb}" class="wiki-thumb zoomable-thumb" data-zoom="${thumb}" title="${uk ? "Натисніть, щоб збільшити" : "Click to enlarge"}" alt="${escapeHtml(note.title)}" />
              <div>
                <h3>${note.title}</h3>
                <div class="codex-archetype">${note.category} ${
                  seen ? (uk ? "• ✓ У сюжеті" : "• ✓ Seen in Story") : uk ? "• Довідник" : "• Wiki Guide"
                }</div>
                <div class="codex-bio">${note.summary}</div>
              </div>
            </div>
          `;
        }
        html += `</div>`;
      }
    }

    if (codexActiveTab === "cast") {
      const chMaxMap = {
        valeria: 6, sofiya: 6, darya: 6, marta: 6, klava: 6,
        nino: 6, gena: 6, rajesh: 6, bubnov: 4, lev: 6, ostap: 6, cat: 3
      };
      const castIds = Object.keys(window.CHARACTERS).filter((id) => {
        if (!q) return true;
        const c = getCharMeta(id);
        const raw = window.CHARACTERS[id];
        return `${c.name} ${c.archetype} ${c.title} ${c.bio} ${raw.name} ${raw.title}`.toLowerCase().includes(q);
      });
      if (castIds.length === 0) {
        html += `<p style="color:var(--text-muted);font-size:0.88rem;padding:12px 4px;">${uk ? "Персонажів за цим запитом не знайдено." : "No dossier personnel matched your search."}</p>`;
      } else {
        html += `<div class="codex-grid">`;
        castIds.forEach((id) => {
          const c = getCharMeta(id);
          const baseChar = window.CHARACTERS[id];
          const maxCh = chMaxMap[id];
          const curRaw = (state.charChapter && state.charChapter[id]) || 1;
          const doneCh = maxCh ? Math.min(maxCh, Math.max(0, curRaw - 1)) : null;
          let badgeRow = "";
          if (maxCh) {
            const chLabel = doneCh >= maxCh
              ? (uk ? `✓ Усі ${maxCh}/${maxCh} розд.` : `✓ All ${maxCh}/${maxCh} Ch.`)
              : (uk ? `📖 Розд. ${doneCh}/${maxCh}` : `📖 Ch. ${doneCh}/${maxCh}`);
            badgeRow += `<span class="codex-prog-pill">${chLabel}</span>`;
          }
          if (baseChar && baseChar.romanceable) {
            const val = (state.affection && state.affection[id]) || 0;
            const res = (state.resentment && state.resentment[id]) || 0;
            const hasMaxCg = getList("cgs").includes(`cg_max_${id}`);
            const imp = (res >= 3 || val <= 10)
              ? (uk ? "🥶 Холод і образа" : "🥶 Distant & Hurt")
              : (hasMaxCg || val >= 88)
                ? (uk ? "💞 Нерозривне серце" : "💞 Deep Devotion")
                : val >= 55
                  ? (uk ? "🕯️ Глибока довіра" : "🕯️ Deep Trust")
                  : val >= 32
                    ? (uk ? "☕ Теплішає" : "☕ Warming Up")
                    : (uk ? "❄️ Придивляється" : "❄️ Guarded");
            badgeRow += `<span class="codex-prog-pill heart">${imp}</span>`;
          }
          html += `
            <div class="codex-card">
              <img src="${c.img}" class="zoomable-thumb" data-zoom="${c.img}" title="${uk ? "Натисніть, щоб збільшити" : "Click to enlarge"}" alt="${escapeHtml(c.name)}" />
              <div>
                <h3>${c.name}</h3>
                <div class="codex-archetype">${c.archetype} • ${c.title}</div>
                ${badgeRow ? `<div class="codex-prog-row">${badgeRow}</div>` : ""}
                <div class="codex-bio">${c.bio}</div>
              </div>
            </div>
          `;
        });
        html += `</div>`;
      }
    }

    if (codexActiveTab === "endings") {
      html += `<div class="codex-grid">`;
      for (const [id, baseInfo] of Object.entries(window.ENDINGS_CATALOG)) {
        const info = uk && window.ENDINGS_UK && window.ENDINGS_UK[id] ? window.ENDINGS_UK[id] : baseInfo;
        const isOpen = unlockedEnds.includes(id);
        if (q && isOpen && !`${info.title} ${info.heroine} ${info.summary}`.toLowerCase().includes(q)) continue;
        html += `
          <div class="codex-card" style="opacity:${isOpen ? 1 : 0.55}">
            <div style="font-size:1.8rem;display:flex;align-items:center;padding:0 6px;">${isOpen ? "🎖️" : "🔒"}</div>
            <div>
              <h3>${isOpen ? info.title : uk ? "ЗАСЕКРЕЧЕНА КІНЦІВКА" : "REDACTED ENDING"}</h3>
              <div class="codex-archetype">${uk ? "Маршрут" : "Route"}: ${info.heroine}</div>
              <div class="codex-bio">${
                isOpen ? info.summary : uk ? "Пройдіть цей маршрут у грі, щоб розсекретити архів." : "Complete this route in Object-404 to declassify."
              }</div>
            </div>
          </div>
        `;
      }
      html += `</div>`;
    }

    gridMount.innerHTML = html;
    gridMount.querySelectorAll("[data-zoom]").forEach((img) => {
      img.addEventListener("click", () => {
        openLightbox(img.dataset.zoom);
      });
    });
  }

  function renderCodexModal() {
    const uk = isUk();
    const unlockedNotes = getList("notes");
    const unlockedEnds = getList("endings");
    const allNotes = Object.entries(window.HISTORICAL_NOTES);

    const tabs = [
      { id: "all", label: uk ? `📚 Усі статті (${allNotes.length})` : `📚 All Wiki (${allNotes.length})` },
      { id: "history", label: uk ? "📜 Історія" : "📜 History" },
      { id: "culture", label: uk ? "🎭 Культура і побут" : "🎭 Culture & Food" },
      { id: "allies", label: uk ? "🌍 Світ, Союзники й Радіо" : "🌍 World, Allies & Radio" },
      { id: "science", label: uk ? "☢️ Наука та СРСР" : "☢️ Science & Soviet Life" },
      { id: "cast", label: uk ? `👥 Персонажі (${Object.keys(window.CHARACTERS).length})` : `👥 Cast (${Object.keys(window.CHARACTERS).length})` },
      { id: "endings", label: uk ? `🎖️ Кінцівки (${unlockedEnds.length}/${Object.keys(window.ENDINGS_CATALOG).length})` : `🎖️ Endings (${unlockedEnds.length}/${Object.keys(window.ENDINGS_CATALOG).length})` }
    ];

    el.codexContent.innerHTML = `
      <div class="wiki-intro-banner">
        <span>🌍 ${
          uk
            ? `Історично-культурна міні-вікі для гравців усього світу — заснована на загальноприйнятій міжнародній історіографії (Britannica, Снайдер, Епплбом, Плохій). Відкрито у сюжеті: <strong>${unlockedNotes.length}/${allNotes.length}</strong>.`
            : `Illustrated Historical & Cultural Wiki for international players — grounded in mainstream Western academic consensus (Britannica, Timothy Snyder, Anne Applebaum, Serhii Plokhy). Discovered in story: <strong>${unlockedNotes.length}/${allNotes.length}</strong>.`
        }</span>
      </div>
      <div class="wiki-toolbar-row">
        <div class="wiki-tab-bar">
          ${tabs
            .map(
              (t) =>
                `<button type="button" class="wiki-tab-btn ${codexActiveTab === t.id ? "active" : ""}" data-wiki-tab="${t.id}">${t.label}</button>`
            )
            .join("")}
        </div>
        <input
          type="search"
          id="codex-search-input"
          class="wiki-search-input"
          value="${escapeHtml(codexSearchQuery)}"
          placeholder="${uk ? "🔍 Пошук статей, страв, персонажів..." : "🔍 Search wiki, dishes, cast..."}"
        />
      </div>
      <div id="codex-results-mount"></div>
    `;

    el.codexContent.querySelectorAll("[data-wiki-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        codexActiveTab = btn.dataset.wikiTab;
        renderCodexModal();
      });
    });

    const searchInput = el.codexContent.querySelector("#codex-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        codexSearchQuery = searchInput.value || "";
        renderCodexBodyResults();
      });
    }

    renderCodexBodyResults();
  }

  function refreshPortalProfile() {
    const cs = getCallsign();
    if (el.callsignInput && document.activeElement !== el.callsignInput) el.callsignInput.value = cs;
    if (el.clearanceText) el.clearanceText.textContent = `${tUI("clearanceLogged")}: ${cs}`;
    addUniqueSafeCover();
    const hasAuto = !!localStorage.getItem(storagePrefix() + "save_autosave");
    document.getElementById("btn-continue").disabled = !hasAuto;

    if (el.statCgs) el.statCgs.textContent = `${getList("cgs").length}/${Object.keys(window.CG_CATALOG).length}`;
    if (el.statItems) el.statItems.textContent = `${getList("items").length}/${Object.keys(window.ITEMS_CATALOG).length}`;
    if (el.statNotes) el.statNotes.textContent = `${getList("notes").length}/${Object.keys(window.HISTORICAL_NOTES).length}`;
    if (el.statEnds) el.statEnds.textContent = `${getList("endings").length}/${Object.keys(window.ENDINGS_CATALOG).length}`;
  }

  function addUniqueSafeCover() {
    const arr = getList("cgs");
    if (!arr.includes("cover_art")) {
      arr.push("cover_art");
      localStorage.setItem(storagePrefix() + "cgs", JSON.stringify(arr));
    }
  }

  function startNewGame() {
    window.audio.init();
    window.audio.sfxStamp();
    state = defaultState();
    historyLog = [];
    el.titleScreen.classList.remove("active");
    el.gameScreen.classList.add("active");
    setBackground("lab");
    setEventCG(null);
    setItemShowcase(null);
    runCurrentStep();
  }

  // Event Listeners
  el.btnLangUk.addEventListener("click", () => setLanguage("uk"));
  el.btnLangEn.addEventListener("click", () => setLanguage("en"));
  el.btnLangHud.addEventListener("click", () => setLanguage(isUk() ? "en" : "uk"));

  document.getElementById("btn-close-item").addEventListener("click", (e) => {
    e.stopPropagation();
    el.itemShowcase.classList.add("hidden");
  });

  // Interactive Pinch-to-Zoom, Drag-Pan & Double-Tap Lightbox Controller
  let lbScale = 1;
  let lbPanX = 0;
  let lbPanY = 0;
  let lbMoved = false;

  function applyLightboxTransform() {
    if (!el.lightboxImg) return;
    lbScale = Math.max(1, Math.min(4, lbScale));
    if (lbScale <= 1.01) {
      lbScale = 1;
      lbPanX = 0;
      lbPanY = 0;
    } else {
      const maxX = (window.innerWidth * (lbScale - 1)) / 2;
      const maxY = (window.innerHeight * (lbScale - 1)) / 2;
      lbPanX = Math.max(-maxX, Math.min(maxX, lbPanX));
      lbPanY = Math.max(-maxY, Math.min(maxY, lbPanY));
    }
    el.lightboxImg.style.transform = `translate3d(${lbPanX.toFixed(1)}px, ${lbPanY.toFixed(1)}px, 0) scale(${lbScale.toFixed(3)})`;
    const resetBtn = document.getElementById("lightbox-zoom-reset");
    if (resetBtn) resetBtn.textContent = `${Math.round(lbScale * 100)}%`;
    const vp = document.getElementById("lightbox-viewport");
    if (vp) vp.classList.toggle("is-zoomed", lbScale > 1.01);
  }

  function openLightbox(src) {
    if (!src || !el.lightboxImg || !el.lightboxModal) return;
    lbScale = 1;
    lbPanX = 0;
    lbPanY = 0;
    lbMoved = false;
    el.lightboxImg.src = src;
    applyLightboxTransform();
    el.lightboxModal.classList.remove("hidden");
  }

  (function wireLightboxZoom() {
    const vp = document.getElementById("lightbox-viewport");
    const btnIn = document.getElementById("lightbox-zoom-in");
    const btnOut = document.getElementById("lightbox-zoom-out");
    const btnReset = document.getElementById("lightbox-zoom-reset");
    const btnClose = document.getElementById("lightbox-close");
    if (!vp || !el.lightboxModal) return;

    if (btnIn) {
      btnIn.addEventListener("click", (e) => {
        e.stopPropagation();
        lbScale += 0.45;
        applyLightboxTransform();
      });
    }
    if (btnOut) {
      btnOut.addEventListener("click", (e) => {
        e.stopPropagation();
        lbScale -= 0.45;
        applyLightboxTransform();
      });
    }
    if (btnReset) {
      btnReset.addEventListener("click", (e) => {
        e.stopPropagation();
        lbScale = 1;
        lbPanX = 0;
        lbPanY = 0;
        applyLightboxTransform();
      });
    }
    if (btnClose) {
      btnClose.addEventListener("click", (e) => {
        e.stopPropagation();
        el.lightboxModal.classList.add("hidden");
      });
    }

    vp.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        lbScale += e.deltaY < 0 ? 0.25 : -0.25;
        applyLightboxTransform();
      },
      { passive: false }
    );

    vp.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      lbScale = lbScale > 1.2 ? 1 : 2.2;
      applyLightboxTransform();
    });

    let dragging = false;
    let sx = 0;
    let sy = 0;
    let bx = 0;
    let by = 0;
    let pinchDist = 0;
    let pinchScale = 1;
    let lastTap = 0;

    vp.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      lbMoved = false;
      if (lbScale <= 1.01) return;
      dragging = true;
      sx = e.clientX;
      sy = e.clientY;
      bx = lbPanX;
      by = lbPanY;
    });
    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (Math.hypot(dx, dy) > 6) lbMoved = true;
      lbPanX = bx + dx;
      lbPanY = by + dy;
      applyLightboxTransform();
    });
    window.addEventListener("mouseup", () => {
      dragging = false;
    });

    vp.addEventListener("click", (e) => {
      if (lbMoved) {
        lbMoved = false;
        return;
      }
      if (lbScale <= 1.01 && e.target !== el.lightboxImg) {
        el.lightboxModal.classList.add("hidden");
      } else if (lbScale <= 1.01 && e.target === el.lightboxImg) {
        // Single click on unzoomed desktop image closes lightbox just like before unless double-clicked
        el.lightboxModal.classList.add("hidden");
      }
    });

    vp.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 2) {
          dragging = false;
          lbMoved = true;
          pinchDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          pinchScale = lbScale;
        } else if (e.touches.length === 1) {
          const now = Date.now();
          if (now - lastTap < 280) {
            lbScale = lbScale > 1.2 ? 1 : 2.2;
            applyLightboxTransform();
            lbMoved = true;
            lastTap = 0;
            return;
          }
          lastTap = now;
          lbMoved = false;
          if (lbScale > 1.01) {
            dragging = true;
            sx = e.touches[0].clientX;
            sy = e.touches[0].clientY;
            bx = lbPanX;
            by = lbPanY;
          }
        }
      },
      { passive: true }
    );

    vp.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches.length === 2 && pinchDist > 8) {
          e.preventDefault();
          const d = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          lbScale = pinchScale * (d / pinchDist);
          applyLightboxTransform();
        } else if (e.touches.length === 1 && dragging && lbScale > 1.01) {
          e.preventDefault();
          const dx = e.touches[0].clientX - sx;
          const dy = e.touches[0].clientY - sy;
          if (Math.hypot(dx, dy) > 8) lbMoved = true;
          lbPanX = bx + dx;
          lbPanY = by + dy;
          applyLightboxTransform();
        }
      },
      { passive: false }
    );

    const endTouch = (e) => {
      if (!e.touches || e.touches.length === 0) {
        dragging = false;
        pinchDist = 0;
      }
    };
    vp.addEventListener("touchend", endTouch, { passive: true });
    vp.addEventListener("touchcancel", endTouch, { passive: true });
  })();

  el.itemImg.addEventListener("click", (e) => {
    e.stopPropagation();
    if (el.itemImg.src) {
      openLightbox(el.itemImg.src);
    }
  });

  document.getElementById("btn-stamp-login").addEventListener("click", () => {
    window.audio.init();
    window.audio.sfxStamp();
    const val = (el.callsignInput.value || "").trim() || "Bolbochan_0404";
    localStorage.setItem(CALLSIGN_KEY, val);
    window.syncNativeAndroidBackup();
    el.clearancePill.textContent = isUk() ? "ШТАМП ✓" : "STAMPED ✓";
    el.clearancePill.style.transform = "scale(1.18) rotate(-6deg)";
    setTimeout(() => {
      el.clearancePill.style.transform = "rotate(-4deg)";
    }, 240);
    refreshPortalProfile();
  });

  document.getElementById("btn-new-game").addEventListener("click", startNewGame);
  document.getElementById("btn-continue").addEventListener("click", () => loadSlot("autosave"));
  document.getElementById("btn-open-load").addEventListener("click", () => {
    renderSaveModal();
    el.saveModal.classList.remove("hidden");
  });

  const saveFileInput = document.getElementById("save-file-input");
  const triggerImportDialog = () => {
    if (saveFileInput) {
      saveFileInput.value = "";
      saveFileInput.click();
    }
  };
  document.getElementById("btn-portal-export").addEventListener("click", exportAllSavesToFile);
  document.getElementById("btn-modal-export").addEventListener("click", exportAllSavesToFile);
  document.getElementById("btn-portal-import").addEventListener("click", triggerImportDialog);
  document.getElementById("btn-modal-import").addEventListener("click", triggerImportDialog);
  if (saveFileInput) {
    saveFileInput.addEventListener("change", (ev) => {
      const f = ev.target.files && ev.target.files[0];
      if (f) importSavesFromFile(f);
    });
  }
  document.getElementById("btn-open-gallery").addEventListener("click", () => {
    renderGalleryModal();
    el.galleryModal.classList.remove("hidden");
  });
  document.getElementById("btn-gallery-hud").addEventListener("click", () => {
    renderGalleryModal();
    el.galleryModal.classList.remove("hidden");
  });
  document.getElementById("btn-open-codex").addEventListener("click", () => {
    codexSearchQuery = "";
    renderCodexModal();
    el.codexModal.classList.remove("hidden");
  });

  let mobileMenuOpen = false;
  const hudBarEl = document.getElementById("hud-bar");
  const btnMobileMenu = document.getElementById("btn-mobile-menu");
  const mobileBackdropEl = document.getElementById("mobile-menu-backdrop");

  if (typeof window !== "undefined" && window.ANDROID_BRIDGE) {
    document.body.classList.add("android-mode");
  }

  function updateMobileMenuLabel() {
    const lbl = document.getElementById("ui-mobile-menu-lbl");
    if (lbl) {
      lbl.textContent = mobileMenuOpen ? tUI("mobileMenuClose") : tUI("mobileMenuOpen");
    }
    if (btnMobileMenu) {
      btnMobileMenu.setAttribute("aria-expanded", mobileMenuOpen ? "true" : "false");
      btnMobileMenu.classList.toggle("open", mobileMenuOpen);
    }
  }

  function setMobileMenuOpen(open) {
    mobileMenuOpen = !!open;
    if (hudBarEl) hudBarEl.classList.toggle("mobile-dropdown-open", mobileMenuOpen);
    if (mobileBackdropEl) mobileBackdropEl.classList.toggle("hidden", !mobileMenuOpen);
    updateMobileMenuLabel();
  }

  if (btnMobileMenu) {
    btnMobileMenu.addEventListener("click", (e) => {
      e.stopPropagation();
      if (window.ANDROID_BRIDGE && window.ANDROID_BRIDGE.vibrate) {
        try { window.ANDROID_BRIDGE.vibrate(10); } catch (_) {}
      }
      setMobileMenuOpen(!mobileMenuOpen);
    });
  }
  if (mobileBackdropEl) {
    mobileBackdropEl.addEventListener("click", (e) => {
      e.stopPropagation();
      setMobileMenuOpen(false);
    });
  }
  if (hudBarEl) {
    hudBarEl.addEventListener("click", (e) => {
      const clickedAction = e.target.closest(".hud-btn, .interactive-pill");
      if (!clickedAction) return;
      const keepOpenIds = new Set(["btn-lang-hud", "btn-audio"]);
      if (!keepOpenIds.has(clickedAction.id)) {
        setMobileMenuOpen(false);
      }
    });
  }

  el.dialogueBox.addEventListener("click", advanceDialogue);

  // Allow clicking anywhere on the open stage/CG area (outside HUD/drawers/choices) to advance dialogue smoothly
  el.gameScreen.addEventListener("click", (e) => {
    if (
      e.target.closest("#hud-bar") ||
      e.target.closest("#btn-mobile-menu") ||
      e.target.closest("#mobile-menu-backdrop") ||
      e.target.closest("#affection-drawer") ||
      e.target.closest("#item-showcase") ||
      e.target.closest("#choice-overlay") ||
      e.target.closest("#dialogue-box") ||
      e.target.closest("#protag-box")
    ) {
      return;
    }
    if (uiHidden) {
      setUiHidden(false);
      return;
    }
    advanceDialogue();
  });

  document.getElementById("btn-hearts").addEventListener("click", () => {
    updateHUD();
    el.affDrawer.classList.toggle("hidden");
  });

  document.getElementById("btn-notes").addEventListener("click", () => {
    codexSearchQuery = "";
    renderCodexModal();
    el.codexModal.classList.remove("hidden");
  });

  document.getElementById("btn-history").addEventListener("click", () => {
    renderHistoryModal();
    el.historyModal.classList.remove("hidden");
  });

  document.getElementById("btn-save-menu").addEventListener("click", () => {
    renderSaveModal();
    el.saveModal.classList.remove("hidden");
  });

  document.getElementById("btn-auto").addEventListener("click", (e) => {
    autoMode = !autoMode;
    e.currentTarget.classList.toggle("active", autoMode);
    if (autoMode && !isTyping) advanceDialogue();
  });

  document.getElementById("btn-skip").addEventListener("click", (e) => {
    skipMode = !skipMode;
    e.currentTarget.classList.toggle("active", skipMode);
    if (skipMode) advanceDialogue();
  });

  function renderJukeboxModal() {
    if (!el.jukeboxList) return;
    const uk = isUk();
    const volSlider = document.getElementById("music-volume-slider");
    const volPct = document.getElementById("music-volume-pct");
    const pct = Math.round((window.audio.volume || 0.58) * 100);
    if (volSlider) volSlider.value = String(pct);
    if (volPct) volPct.textContent = `${pct}%`;

    const tracks = window.audio.getTrackList ? window.audio.getTrackList() : [];
    const cur = window.audio.currentMood || "summer";
    el.jukeboxList.innerHTML = "";
    tracks.forEach((tr) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "jukebox-row" + (tr.id === cur ? " playing" : "");
      btn.innerHTML = `
        <div>
          <div class="jukebox-title">${tr.id === cur ? "▶ " : "🎵 "}${uk ? tr.uk : tr.en}</div>
          <div class="jukebox-composer">${uk ? tr.composerUk : tr.composerEn}</div>
        </div>
        <span style="font-size:0.75rem;color:${tr.id === cur ? "#38d9f5" : "#b5aa99"}">${tr.id === cur ? (uk ? "Грає" : "Playing") : "▶"}</span>
      `;
      btn.addEventListener("click", () => {
        window.audio.init();
        if (!window.audio.enabled) window.audio.enabled = true;
        window.audio.playMood(tr.id);
        document.getElementById("btn-audio").textContent = tUI("hudAudioOn");
        renderJukeboxModal();
        showToast(`🎵 ${uk ? tr.uk : tr.en}`, "#38d9f5");
      });
      el.jukeboxList.appendChild(btn);
    });
  }

  function setUiHidden(hidden) {
    uiHidden = !!hidden;
    if (uiHidden) setMobileMenuOpen(false);
    el.gameScreen.classList.toggle("ui-hidden-mode", uiHidden);
    if (btnMobileMenu) btnMobileMenu.classList.toggle("hidden", uiHidden);
    if (el.restoreUiBtn) {
      el.restoreUiBtn.classList.toggle("hidden", !uiHidden);
    }
  }

  document.getElementById("btn-next-track").addEventListener("click", () => {
    renderJukeboxModal();
    el.jukeboxModal.classList.remove("hidden");
  });

  const ambToggleBtn = document.getElementById("btn-ambience-toggle");
  if (ambToggleBtn) {
    ambToggleBtn.addEventListener("click", () => {
      window.audio.init();
      const on = window.audio.toggleAmbience();
      ambToggleBtn.textContent = on ? tUI("ambienceOn") : tUI("ambienceOff");
      ambToggleBtn.classList.toggle("active", on);
      if (on && window.audio.setAmbience) window.audio.setAmbience(state.bg || "lab");
    });
  }

  const openMapNow = () => {
    if (!window.openInteractiveMap) return;
    window.openInteractiveMap(
      state,
      (charId) => {
        if (state.sceneId !== "week_weekday_hub") return;
        const maxMap = { bubnov: 4, cat: 3 };
        const maxCh = maxMap[charId] || 6;
        const cur = (state.charChapter && state.charChapter[charId]) || 1;
        const res = (state.resentment && state.resentment[charId]) || 0;
        const c = window.CHARACTERS[charId];
        const est = c && c.romanceable && (res >= 3 || (state.affection[charId] || 0) <= 10);
        state.flags = state.flags || {};
        state.flags.lastTalkChar = charId;
        state.flags.lastTalkWeek = state.week;
        state.flags.talkHistory = (state.flags.talkHistory || []).concat(charId).slice(-10);
        el.choiceOverlay.classList.add("hidden");
        if (est) {
          state.flags.reconcileTarget = charId;
          jumpToScene("noir_reconcile_heroine");
          return;
        }
        const prefixMap = {
          valeria: "valeria_ch_", sofiya: "sofiya_ch_", darya: "darya_ch_",
          marta: "marta_ch_", klava: "klava_ch_", nino: "nino_ch_",
          gena: "gena_ch_", bubnov: "bubnov_ch_", lev: "lev_seminar_",
          rajesh: "rajesh_ch_", ostap: "ostap_ch_", cat: "cat_shift_"
        };
        if (cur <= maxCh && prefixMap[charId]) {
          state.flags.lastTalkCh = cur;
          state.charChapter[charId] = cur + 1;
          jumpToScene(`${prefixMap[charId]}${cur}`);
        } else {
          state.flags.lastTalkCh = maxCh;
          state.flags.extraTalkChar = charId;
          jumpToScene("weekday_extra_tea");
        }
      },
      (venueKey) => {
        if (state.sceneId !== "week_date_venue_hub") return;
        const pid = state.selectedDatePartner || "valeria";
        const costs = {
          river: 0, banya: 5, cafe: 8, cinema: 6, town: 4, park: 0,
          dancefloor: 4, photo_atelier: 6, chess_park: 0, shooting_gallery: 5, kalyna_sunset: 0
        };
        const cost = costs[venueKey] || 0;
        if (state.rubles < cost) {
          showToast(isUk() ? "Недостатньо рублів для цієї локації!" : "Not enough Rubles for this venue!", "#ff7675");
          return;
        }
        state.flags = state.flags || {};
        state.flags.lastDatePartner = pid;
        state.flags.lastDateVenue = venueKey;
        state.flags.lastDateWeek = state.week;
        state.rubles -= cost;
        if (!state.completedDates) state.completedDates = {};
        const dateId = `date_${pid}_${venueKey}`;
        const genericNew = ["kalyna_sunset", "dancefloor", "photo_atelier", "chess_park", "shooting_gallery"].includes(venueKey)
          ? `date_any_${venueKey}`
          : null;
        const seen = !!state.completedDates[dateId];
        if (!seen) state.completedDates[dateId] = true;
        applyEffects({ affection: { [pid]: seen ? 8 : 12 } });
        if (state.resentment && state.resentment[pid] > 0) state.resentment[pid]--;
        const riv = window.RIVAL_PAIRS && window.RIVAL_PAIRS[pid];
        if (riv) {
          state.affection[riv] = Math.max(0, (state.affection[riv] || 0) - 5);
          if (!state.resentment) state.resentment = {};
          state.resentment[riv] = Math.min(5, (state.resentment[riv] || 0) + 1);
        }
        updateHUD();
        el.choiceOverlay.classList.add("hidden");
        jumpToScene(seen ? (genericNew || `revisit_${venueKey}`) : (window.STORY_SCENES[dateId] ? dateId : genericNew || `revisit_${venueKey}`));
      },
      (cozyId) => {
        state.flags = state.flags || {};
        state.flags.lastEnsembleId = cozyId;
        state.flags.lastTalkWeek = state.week;
        if (!state.completedQuests) state.completedQuests = [];
        if (!state.completedQuests.includes(cozyId)) state.completedQuests.push(cozyId);
        el.choiceOverlay.classList.add("hidden");
        jumpToScene(cozyId);
      }
    );
  };

  const openFlowchartNow = () => {
    if (!window.openChronicleFlowchart) return;
    window.openChronicleFlowchart(
      state,
      getList("endings"),
      (cpId) => !!localStorage.getItem(storagePrefix() + "save_" + cpId),
      (cpId) => loadSlot(cpId)
    );
  };

  const openMinigamesNow = (initialTab = "math") => {
    if (!window.openLabMinigame) return;
    const startTab = typeof initialTab === "string" ? initialTab : "math";
    window.openLabMinigame(startTab, (drillId, rewardFx) => {
      if (window.SteamBridge) {
        if (drillId === "math") window.SteamBridge.unlock("ACH_GENA_MATH", showToast);
        if (drillId === "reactor") window.SteamBridge.unlock("ACH_BIMBA_99", showToast);
        if (drillId === "radio") window.SteamBridge.unlock("ACH_KLAVA_RADIO", showToast);
      }
      const key = `mg_${drillId}_wk_${state.week || 1}`;
      if (!state.flags[key]) {
        state.flags[key] = true;
        applyEffects(rewardFx);
      }
    });
  };

  const btnMapHud = document.getElementById("btn-map-hud");
  if (btnMapHud) btnMapHud.addEventListener("click", openMapNow);
  const btnMgHud = document.getElementById("btn-minigame-hud");
  if (btnMgHud) btnMgHud.addEventListener("click", () => openMinigamesNow("math"));
  const btnFcHud = document.getElementById("btn-flowchart-hud");
  if (btnFcHud) btnFcHud.addEventListener("click", openFlowchartNow);
  const btnPortalFc = document.getElementById("btn-portal-flowchart");
  if (btnPortalFc) btnPortalFc.addEventListener("click", openFlowchartNow);

  // Interactive HUD Stat Pill Shortcuts
  const hudSeasonPill = document.getElementById("hud-season-pill");
  if (hudSeasonPill) {
    hudSeasonPill.classList.add("interactive-pill");
    hudSeasonPill.addEventListener("click", openFlowchartNow);
  }
  const hudBimbaPill = document.querySelector(".stat-pill.bimba");
  if (hudBimbaPill) {
    hudBimbaPill.classList.add("interactive-pill");
    hudBimbaPill.addEventListener("click", () => openMinigamesNow("reactor"));
  }
  const hudSamizdatPill = document.querySelector(".stat-pill.samizdat");
  if (hudSamizdatPill) {
    hudSamizdatPill.classList.add("interactive-pill");
    hudSamizdatPill.addEventListener("click", () => {
      codexSearchQuery = "";
      renderCodexModal();
      el.codexModal.classList.remove("hidden");
    });
  }
  const hudMoralPill = document.getElementById("hud-moral-pill");
  if (hudMoralPill) {
    hudMoralPill.classList.add("interactive-pill");
    hudMoralPill.addEventListener("click", () => el.affDrawer.classList.toggle("hidden"));
  }
  const hudMolePill = document.getElementById("hud-mole-pill");
  if (hudMolePill) {
    hudMolePill.classList.add("interactive-pill");
    hudMolePill.addEventListener("click", () => el.affDrawer.classList.toggle("hidden"));
  }
  const hudSuspPill = document.querySelector(".stat-pill.suspicion");
  if (hudSuspPill) {
    hudSuspPill.classList.add("interactive-pill");
    hudSuspPill.addEventListener("click", () => {
      const s = state.suspicion || 0;
      const dopyts = (state.flags && state.flags.nkvdInterrogations) || 0;
      const uk = isUk();
      const tier =
        s >= 80
          ? uk ? "⛓️ КАРАНТИН СТАТТІ 58 (Перепустки скасовано — 100% = Колима!)" : "⛓️ ARTICLE 58 LOCKDOWN (Town passes revoked — 100% = Kolyma!)"
          : s >= 65
            ? uk ? "🚨 АКТИВНЕ СЛІДСТВО (Загроза нічного допиту о 2:00 в підвалі!)" : "🚨 ACTIVE INVESTIGATION (2:00 AM cellar interrogation risk!)"
            : s >= 45
              ? uk ? "⚠️ ПІД НАГЛЯДОМ СТУКАЧІВ (Стежте за кожним словом)" : "⚠️ WATCHED BY INFORMANTS (Watch your words carefully)"
              : uk ? "✓ НАДІЙНЕ ПРИКРИТТЯ (Спокійний режим)" : "✓ SAFE SPECIALIST COVER";
      const rec =
        dopyts === 0
          ? uk ? "0 нічних допитів ✓" : "0 cellar summons ✓"
          : uk ? `Допитів: ${dopyts}` : `Summons: ${dopyts}`;
      showToast(`👁️ ${s}% • ${tier} (${rec})`, s >= 65 ? "#e63946" : s >= 45 ? "#ff9f43" : "#2ed573");
    });
  }

  document.getElementById("btn-hide-ui").addEventListener("click", (e) => {
    e.stopPropagation();
    setUiHidden(!uiHidden);
  });

  if (el.restoreUiBtn) {
    el.restoreUiBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setUiHidden(false);
    });
  }

  const volSliderEl = document.getElementById("music-volume-slider");
  if (volSliderEl) {
    volSliderEl.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10) || 0;
      window.audio.setVolume(val / 100);
      const pctEl = document.getElementById("music-volume-pct");
      if (pctEl) pctEl.textContent = `${val}%`;
    });
  }
  const ambSliderEl = document.getElementById("amb-volume-slider");
  if (ambSliderEl) {
    ambSliderEl.value = String(Math.round((window.audio.ambienceVolume || 0.65) * 100));
    ambSliderEl.addEventListener("input", (e) => {
      window.audio.setAmbienceVolume((parseInt(e.target.value, 10) || 0) / 100);
    });
  }
  const sfxSliderEl = document.getElementById("sfx-volume-slider");
  if (sfxSliderEl) {
    sfxSliderEl.value = String(Math.round((window.audio.sfxVolume || 0.72) * 100));
    sfxSliderEl.addEventListener("input", (e) => {
      window.audio.setSfxVolume((parseInt(e.target.value, 10) || 0) / 100);
    });
  }
  const btnRollback = document.getElementById("btn-rollback");
  if (btnRollback) btnRollback.addEventListener("click", stepBack);
  const btnFs = document.getElementById("btn-fullscreen");
  if (btnFs) btnFs.addEventListener("click", () => window.SteamBridge && window.SteamBridge.toggleFullscreen());
  const btnJbFs = document.getElementById("btn-jukebox-fullscreen");
  if (btnJbFs) btnJbFs.addEventListener("click", () => window.SteamBridge && window.SteamBridge.toggleFullscreen());
  const openCreds = () => window.openCreditsModal && window.openCreditsModal();
  const btnPCred = document.getElementById("btn-portal-credits");
  if (btnPCred) btnPCred.addEventListener("click", openCreds);
  const btnJbCred = document.getElementById("btn-jukebox-credits");
  if (btnJbCred) btnJbCred.addEventListener("click", openCreds);

  // Mouse-wheel up over game stage rolls back 1 dialogue line (classic Steam VN feel)
  el.gameScreen.addEventListener("wheel", (e) => {
    if (e.deltaY < -35 && el.choiceOverlay.classList.contains("hidden") && !e.target.closest("#dialogue-text") && !e.target.closest("#affection-drawer")) {
      stepBack();
    }
  }, { passive: true });

  window.triggerRollbackOrClose = function () {
    const modals = ["save-modal", "gallery-modal", "lightbox-modal", "history-modal", "codex-modal", "jukebox-modal", "minigame-modal", "map-modal", "flowchart-modal", "credits-modal"];
    for (const mid of modals) {
      const m = document.getElementById(mid);
      if (m && !m.classList.contains("hidden")) {
        m.classList.add("hidden");
        return;
      }
    }
    stepBack();
  };

  document.querySelectorAll(".speed-pill[data-speed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      textSpeed = btn.dataset.speed || "normal";
      localStorage.setItem("object404_text_speed", textSpeed);
      document.querySelectorAll(".speed-pill[data-speed]").forEach((b) => b.classList.toggle("active", b === btn));
      window.audio.sfxChoice();
      window.syncNativeAndroidBackup();
    });
  });

  document.querySelectorAll(".fontsize-pill[data-fontsize]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextFs = btn.dataset.fontsize || "normal";
      localStorage.setItem(FONT_SIZE_KEY, nextFs);
      applyFontSize(nextFs);
      window.audio.sfxChoice();
      window.syncNativeAndroidBackup();
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      window.syncNativeAndroidBackup(true);
    }
  });

  document.getElementById("btn-audio").addEventListener("click", (e) => {
    const on = window.audio.toggle();
    e.currentTarget.textContent = on ? tUI("hudAudioOn") : tUI("hudAudioOff");
    if (on) showToast(`🎵 ${window.audio.getCurrentTrackTitle(window.LANG)}`, "#38d9f5");
  });

  // Gently start the wistful Everlasting-Summer-inspired acoustic guitar & piano theme on first Login Portal click
  el.titleScreen.addEventListener("click", (e) => {
    if (e.target.closest("#btn-new-game") || e.target.closest("#btn-continue")) return;
    if (window.audio.enabled && !window.audio.schedulerTimer && el.titleScreen.classList.contains("active")) {
      window.audio.playMood("summer");
    }
  });

  document.getElementById("btn-title").addEventListener("click", () => {
    window.audio.playMood("summer");
    setEventCG(null);
    setItemShowcase(null, true);
    el.gameScreen.classList.remove("active");
    el.titleScreen.classList.add("active");
    refreshPortalProfile();
  });

  document.getElementById("btn-ending-load").addEventListener("click", () => {
    el.endingModal.classList.add("hidden");
    renderSaveModal();
    el.saveModal.classList.remove("hidden");
  });

  document.getElementById("btn-ending-title").addEventListener("click", () => {
    setEventCG(null);
    setItemShowcase(null, true);
    el.endingModal.classList.add("hidden");
    el.gameScreen.classList.remove("active");
    el.titleScreen.classList.add("active");
    refreshPortalProfile();
  });

  document.querySelectorAll(".close-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.close).classList.add("hidden");
    });
  });

  let ctrlHoldSkip = false;

  window.addEventListener("keyup", (e) => {
    if (e.key === "Control" && ctrlHoldSkip) {
      ctrlHoldSkip = false;
      skipMode = false;
      clearTimeout(autoTimer);
      document.getElementById("btn-skip").classList.remove("active");
    }
  });

  window.addEventListener("keydown", (e) => {
    const activeTag = document.activeElement && document.activeElement.tagName;
    if (activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT") {
      if (e.key === "Escape") document.activeElement.blur();
      return;
    }

    if (e.key === "F11" && window.SteamBridge) {
      e.preventDefault();
      window.SteamBridge.toggleFullscreen();
      return;
    }

    if (!e.ctrlKey && !e.metaKey && !e.altKey && (e.key.toLowerCase() === "l" || e.key.toLowerCase() === "д")) {
      setLanguage(isUk() ? "en" : "uk");
      return;
    }

    const anyModalOpen =
      !el.saveModal.classList.contains("hidden") ||
      !el.galleryModal.classList.contains("hidden") ||
      !el.lightboxModal.classList.contains("hidden") ||
      !el.historyModal.classList.contains("hidden") ||
      !el.codexModal.classList.contains("hidden") ||
      (el.jukeboxModal && !el.jukeboxModal.classList.contains("hidden")) ||
      !document.getElementById("minigame-modal").classList.contains("hidden") ||
      !document.getElementById("map-modal").classList.contains("hidden") ||
      !document.getElementById("flowchart-modal").classList.contains("hidden") ||
      !document.getElementById("credits-modal").classList.contains("hidden") ||
      !el.endingModal.classList.contains("hidden");
    if (anyModalOpen) {
      if (e.key === "Escape") {
        if (!el.lightboxModal.classList.contains("hidden")) {
          el.lightboxModal.classList.add("hidden");
          return;
        }
        el.saveModal.classList.add("hidden");
        el.galleryModal.classList.add("hidden");
        el.historyModal.classList.add("hidden");
        el.codexModal.classList.add("hidden");
        if (el.jukeboxModal) el.jukeboxModal.classList.add("hidden");
        document.getElementById("minigame-modal").classList.add("hidden");
        document.getElementById("map-modal").classList.add("hidden");
        document.getElementById("flowchart-modal").classList.add("hidden");
        document.getElementById("credits-modal").classList.add("hidden");
      } else if (e.key === "Tab" && !document.getElementById("map-modal").classList.contains("hidden")) {
        e.preventDefault();
        document.getElementById("map-modal").classList.add("hidden");
      }
      return;
    }
    if (!el.gameScreen.classList.contains("active")) return;

    if (e.key === "Control" && el.choiceOverlay.classList.contains("hidden") && !skipMode) {
      ctrlHoldSkip = true;
      skipMode = true;
      document.getElementById("btn-skip").classList.add("active");
      advanceDialogue();
      return;
    }

    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === "Backspace") {
      e.preventDefault();
      stepBack();
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      openMapNow();
      return;
    }

    if (e.key === "Escape" && uiHidden) {
      setUiHidden(false);
      return;
    }
    if (e.key.toLowerCase() === "v" || e.key.toLowerCase() === "м") {
      setUiHidden(!uiHidden);
      return;
    }
    if (e.key.toLowerCase() === "m" || e.key.toLowerCase() === "ь") {
      renderJukeboxModal();
      el.jukeboxModal.classList.remove("hidden");
      return;
    }
    if (e.key.toLowerCase() === "c" || e.key.toLowerCase() === "с") {
      codexSearchQuery = "";
      renderCodexModal();
      el.codexModal.classList.remove("hidden");
      return;
    }
    if (e.key.toLowerCase() === "f" || e.key.toLowerCase() === "а") {
      openFlowchartNow();
      return;
    }

    // Number keys 1..9 select active choices!
    if (!el.choiceOverlay.classList.contains("hidden") && e.key >= "1" && e.key <= "9") {
      const idx = parseInt(e.key, 10) - 1;
      if (activeChoiceButtons[idx]) {
        e.preventDefault();
        activeChoiceButtons[idx].click();
      }
      return;
    }

    if (e.key === " " || e.key === "Enter") {
      if (el.choiceOverlay.classList.contains("hidden")) {
        e.preventDefault();
        if (uiHidden) {
      setUiHidden(false);
      return;
    }
    advanceDialogue();
      }
    } else if (e.key.toLowerCase() === "h" || e.key.toLowerCase() === "р") {
      renderHistoryModal();
      el.historyModal.classList.remove("hidden");
    } else if (e.key.toLowerCase() === "g" || e.key.toLowerCase() === "п") {
      renderGalleryModal();
      el.galleryModal.classList.remove("hidden");
    } else if (e.key.toLowerCase() === "s" || e.key.toLowerCase() === "і") {
      saveSlot("1");
    }
  });

  // Android Hardware / Edge-Swipe Back Handler
  window.triggerAndroidBack = function () {
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
      return "handled";
    }
    if (!el.lightboxModal.classList.contains("hidden")) {
      el.lightboxModal.classList.add("hidden");
      return "handled";
    }
    const modals = [
      "save-modal", "gallery-modal", "history-modal", "codex-modal",
      "jukebox-modal", "minigame-modal", "map-modal", "flowchart-modal",
      "credits-modal", "demo-end-modal"
    ];
    for (const mid of modals) {
      const m = document.getElementById(mid);
      if (m && !m.classList.contains("hidden")) {
        m.classList.add("hidden");
        return "handled";
      }
    }
    if (!el.affDrawer.classList.contains("hidden")) {
      el.affDrawer.classList.add("hidden");
      return "handled";
    }
    if (uiHidden) {
      setUiHidden(false);
      return "handled";
    }
    if (el.gameScreen.classList.contains("active")) {
      renderSaveModal();
      el.saveModal.classList.remove("hidden");
      return "handled";
    }
    return "exit";
  };

  // Android / Mobile Touch Gestures (Swipe-Right Rollback, Swipe-Up Log, 2-Finger Hide-UI, Long-Press Skip)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;
  let touchHoldTimer = null;
  let touchHoldSkipping = false;
  let twoFingerTap = false;

  el.gameScreen.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 2) {
        twoFingerTap = true;
        clearTimeout(touchHoldTimer);
        return;
      }
      if (e.touches.length !== 1) return;
      twoFingerTap = false;
      const t = e.touches[0];
      touchStartX = t.clientX;
      touchStartY = t.clientY;
      touchStartTime = Date.now();
      if (
        e.target.closest("#dialogue-box") &&
        el.choiceOverlay.classList.contains("hidden")
      ) {
        touchHoldTimer = setTimeout(() => {
          touchHoldSkipping = true;
          skipMode = true;
          document.getElementById("btn-skip").classList.add("active");
          if (window.ANDROID_BRIDGE && window.ANDROID_BRIDGE.vibrate) {
            try { window.ANDROID_BRIDGE.vibrate(18); } catch (_) {}
          }
          advanceDialogue();
        }, 480);
      }
    },
    { passive: true }
  );

  el.gameScreen.addEventListener(
    "touchmove",
    (e) => {
      if (!touchHoldTimer || e.touches.length !== 1) return;
      const t = e.touches[0];
      if (Math.hypot(t.clientX - touchStartX, t.clientY - touchStartY) > 18) {
        clearTimeout(touchHoldTimer);
        touchHoldTimer = null;
      }
    },
    { passive: true }
  );

  const finishTouchGesture = (e) => {
    clearTimeout(touchHoldTimer);
    touchHoldTimer = null;
    if (touchHoldSkipping) {
      touchHoldSkipping = false;
      skipMode = false;
      clearTimeout(autoTimer);
      document.getElementById("btn-skip").classList.remove("active");
      return;
    }
    if (twoFingerTap && e.touches.length === 0 && Date.now() - touchStartTime < 420) {
      twoFingerTap = false;
      setUiHidden(!uiHidden);
      return;
    }
    if (!e.changedTouches || e.changedTouches.length !== 1) return;
    if (
      e.target.closest("#hud-bar") ||
      e.target.closest("#btn-mobile-menu") ||
      e.target.closest("#mobile-menu-backdrop") ||
      e.target.closest("#affection-drawer") ||
      e.target.closest("#choice-overlay") ||
      e.target.closest(".modal-backdrop")
    ) {
      return;
    }
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;
    const dt = Date.now() - touchStartTime;
    if (dt < 550 && dx > 72 && Math.abs(dy) < 48 && el.choiceOverlay.classList.contains("hidden")) {
      stepBack();
    } else if (dt < 550 && dy < -72 && Math.abs(dx) < 48 && el.choiceOverlay.classList.contains("hidden") && !e.target.closest("#dialogue-text")) {
      renderHistoryModal();
      el.historyModal.classList.remove("hidden");
    }
  };
  el.gameScreen.addEventListener("touchend", finishTouchGesture, { passive: true });
  el.gameScreen.addEventListener("touchcancel", finishTouchGesture, { passive: true });

  // PWA Service Worker & Android Chrome "Install App" Prompt
  let deferredPwaPrompt = null;
  const installPwaBtn = document.getElementById("btn-install-pwa");
  window.addEventListener("beforeinstallprompt", (e) => {
    if (window.ANDROID_BRIDGE || window.DESKTOP_BRIDGE) return;
    e.preventDefault();
    deferredPwaPrompt = e;
    if (installPwaBtn) installPwaBtn.classList.remove("hidden");
  });
  if (installPwaBtn) {
    installPwaBtn.addEventListener("click", async () => {
      if (!deferredPwaPrompt) return;
      deferredPwaPrompt.prompt();
      try {
        await deferredPwaPrompt.userChoice;
      } catch (_) {}
      deferredPwaPrompt = null;
      installPwaBtn.classList.add("hidden");
    });
  }
  if (
    "serviceWorker" in navigator &&
    !window.ANDROID_BRIDGE &&
    !window.DESKTOP_BRIDGE &&
    window.location &&
    (window.location.protocol === "https:" || window.location.hostname === "localhost") &&
    window.location.hostname !== "appassets.androidplatform.net"
  ) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  el.bgA.style.backgroundImage = "url('assets/bg/lab.jpg')";
  el.bgA.classList.add("visible");
  applyLanguageUI();
})();
