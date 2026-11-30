// OBJECT-404: 3D EDITION — Core WebGL 3D Controller, Companion AI, Physical Quests & Bilingual VN Bridge

(function () {
  const THREE = window.THREE;
  const CALLSIGN_KEY = "object404_3d_callsign";
  const LANG_KEY = "object404_active_lang";

  window.LANG = localStorage.getItem(LANG_KEY) || "uk";
  const isUk = () => window.LANG === "uk";
  const tUI = (k) => (window.I18N && window.I18N[window.LANG] && window.I18N[window.LANG][k]) || k;

  function getCallsign() {
    return (localStorage.getItem(CALLSIGN_KEY) || "Bolbochan_3D").replace(/[^a-zA-Z0-9_-]/g, "_");
  }
  function storagePrefix() {
    return `obj404_3d_${getCallsign()}_`;
  }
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
      refreshPortalStats();
      return true;
    }
    return false;
  }

  function getCharMeta(id) {
    const base = window.CHARACTERS[id];
    if (!base) return null;
    if (isUk() && window.CHARACTERS_UK && window.CHARACTERS_UK[id]) {
      return Object.assign({}, base, window.CHARACTERS_UK[id]);
    }
    return base;
  }
  function getItemMeta(k) {
    const base = window.ITEMS_CATALOG[k];
    if (!base) return null;
    return isUk() && window.ITEMS_UK && window.ITEMS_UK[k] ? Object.assign({}, base, window.ITEMS_UK[k]) : base;
  }
  function getCgMeta(k) {
    const base = window.CG_CATALOG[k];
    if (!base) return null;
    return isUk() && window.CG_UK && window.CG_UK[k] ? Object.assign({}, base, window.CG_UK[k]) : base;
  }

  function weekLabel(week) {
    const mEn = ["OCT 1943", "NOV 1943", "DEC 1943", "JAN 1944", "FEB 1944", "MAY 1944", "SUMMER 1944"];
    const mUk = ["ЖОВТЕНЬ 1943", "ЛИСТОПАД 1943", "ГРУДЕНЬ 1943", "СІЧЕНЬ 1944", "ЛЮТИЙ 1944", "ТРАВЕНЬ 1944", "ЛІТО 1944"];
    const idx = Math.min(6, Math.floor((week - 1) / 4));
    return isUk() ? `${mUk[idx]} • ТИЖДЕНЬ ${week}/28` : `${mEn[idx]} • WEEK ${week}/28`;
  }

  const defaultState = () => ({
    mode: "portal", // "portal" | "roam" | "vn"
    zone: "lab",
    thirdPerson: true,
    lanternOn: false,
    companion: null,
    sceneId: "prologue_start",
    lineIndex: 0,
    chapter: weekLabel(1),
    week: 1,
    bimba: 25,
    suspicion: 15,
    rubles: 28,
    samizdat: 1,
    battalion: 20,
    dignity: 100,
    phaseKeyInstalled: false,
    selectedDatePartner: "valeria",
    loyalCount: 0,
    alliesList: [],
    saboteursList: [],
    protagMood: isUk() ? "Стоїчні вуса" : "Stoic Mustache",
    charChapter: { valeria: 1, sofiya: 1, darya: 1, marta: 1, klava: 1, ostap: 1 },
    catacombsEp: 1,
    banyaEp: 1,
    completedQuests: [],
    completedDates: {},
    sacksHeld: 0,
    sacksDelivered: 0,
    scrollsFound: 0,
    consolesTuned: 0,
    flags: {},
    affection: { valeria: 15, sofiya: 18, darya: 16, marta: 15, klava: 15 },
    stage: { left: null, center: null, right: null },
    cg: null,
    item: null
  });

  let state = defaultState();
  let historyLog = [];
  let isTyping = false;
  let fullLineText = "";
  let typeTimer = null;
  let activeChoiceButtons = [];

  // DOM Cache
  const el = {
    canvas: document.getElementById("webgl-canvas"),
    flash: document.getElementById("flash-overlay"),
    toasts: document.getElementById("toast-container"),
    titleScreen: document.getElementById("title-screen"),
    hud3d: document.getElementById("hud-3d"),
    vnOverlay: document.getElementById("vn-overlay"),
    cgLayer: document.getElementById("cg-layer"),
    stageWrap: document.getElementById("stage-characters"),
    slots: {
      left: document.getElementById("slot-left"),
      center: document.getElementById("slot-center"),
      right: document.getElementById("slot-right")
    },
    itemShowcase: document.getElementById("item-showcase"),
    itemImg: document.getElementById("item-showcase-img"),
    itemTitle: document.getElementById("item-showcase-title"),
    itemDesc: document.getElementById("item-showcase-desc"),
    choiceOverlay: document.getElementById("choice-overlay"),
    choicePrompt: document.getElementById("choice-prompt"),
    choiceList: document.getElementById("choice-list"),
    protagMood: document.getElementById("protag-mood"),
    dialogueBox: document.getElementById("dialogue-box"),
    speakerBanner: document.getElementById("speaker-banner"),
    speakerName: document.getElementById("speaker-name"),
    speakerTitle: document.getElementById("speaker-title"),
    dialogueText: document.getElementById("dialogue-text"),
    hudChapter: document.getElementById("hud-chapter"),
    hudLocation: document.getElementById("hud-location"),
    barBimba: document.getElementById("bar-bimba"),
    valBimba: document.getElementById("val-bimba"),
    barSuspicion: document.getElementById("bar-suspicion"),
    valSuspicion: document.getElementById("val-suspicion"),
    valRubles: document.getElementById("val-rubles"),
    valSamizdat: document.getElementById("val-samizdat"),
    valBattalion: document.getElementById("val-battalion"),
    qtCompanion: document.getElementById("qt-companion-box"),
    qtList: document.getElementById("qt-list"),
    affDrawer: document.getElementById("affection-drawer"),
    affList: document.getElementById("affection-list"),
    interactPrompt: document.getElementById("interact-prompt"),
    callsignInput: document.getElementById("reader-callsign-input")
  };

  // =========================================================================
  // THREE.JS WEBGL ENGINE, PLAYER & COMPANION SETUP
  // =========================================================================
  const renderer = new THREE.WebGLRenderer({ canvas: el.canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene3d = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 140);

  const ambientLight = new THREE.AmbientLight(0x89a4c7, 0.9);
  const sunLight = new THREE.DirectionalLight(0xfff2dd, 0.95);
  sunLight.position.set(12, 24, 14);
  scene3d.add(ambientLight, sunLight);

  // Player 3D Rig (Dr. Petro Bolbochan!)
  const player = {
    pos: new THREE.Vector3(0, 0, 11.5),
    vy: 0,
    yaw: 0,
    pitch: 0.08,
    onGround: true,
    mesh: window.ModelFactory3D.buildCharacter3D("bolbochan"),
    lantern: new THREE.PointLight(0xffb84d, 0, 16)
  };
  player.lantern.position.set(0, 1.55, 0.35);
  player.mesh.add(player.lantern);
  scene3d.add(player.mesh);

  let companionObj = { charId: null, mesh: null };
  let loyaltyGuards = [];
  let activeZoneCtx = null;
  let nearestInteractable = null;

  function clearActiveZone() {
    if (activeZoneCtx && activeZoneCtx.group) {
      scene3d.remove(activeZoneCtx.group);
    }
    loyaltyGuards.forEach((m) => scene3d.remove(m));
    loyaltyGuards = [];
    if (companionObj.mesh) {
      scene3d.remove(companionObj.mesh);
      companionObj.mesh = null;
    }
  }

  function spawnCompanionMesh() {
    if (companionObj.mesh) {
      scene3d.remove(companionObj.mesh);
      companionObj.mesh = null;
    }
    if (!state.companion) return;
    // If the companion is already standing as a static NPC in this zone, hide her static duplicate so she walks with you!
    if (activeZoneCtx && activeZoneCtx.npcs[state.companion]) {
      activeZoneCtx.npcs[state.companion].visible = false;
    }
    const cm = window.ModelFactory3D.buildCharacter3D(state.companion);
    cm.position.set(player.pos.x + 1.25, 0, player.pos.z + 0.85);
    scene3d.add(cm);
    companionObj = { charId: state.companion, mesh: cm };
  }

  function loadZone3D(zoneId, customSpawn) {
    clearActiveZone();
    state.zone = zoneId;
    activeZoneCtx = window.WorldZones3D.buildZone(zoneId, scene3d, ambientLight, state);

    const sp = customSpawn || activeZoneCtx.meta.spawn;
    player.pos.set(sp[0], sp[1], sp[2]);
    player.vy = 0;
    player.yaw = activeZoneCtx.meta.yaw || 0;
    player.mesh.position.copy(player.pos);

    spawnCompanionMesh();

    // If Krutov January Sabotage is active in Lab, spawn loyal >=45💗 heroines beside consoles!
    if (zoneId === "lab" && state.flags.krutovSabotageActive) {
      const heroines = ["valeria", "sofiya", "darya", "marta", "klava"];
      const loyalOnes = heroines.filter((h) => (state.affection[h] || 0) >= 45 && h !== state.companion);
      loyalOnes.slice(0, 3).forEach((hid, idx) => {
        if (activeZoneCtx.npcs[hid]) activeZoneCtx.npcs[hid].visible = false;
        const gm = window.ModelFactory3D.buildCharacter3D(hid);
        const cSpec = activeZoneCtx.consoles[idx] && activeZoneCtx.consoles[idx].spec;
        if (cSpec) {
          gm.position.set(cSpec.x * 0.72, 0, cSpec.z + 1.25);
          scene3d.add(gm);
          loyaltyGuards.push(gm);
        }
      });
    }

    if (window.audio && state.mode !== "portal") {
      window.audio.playMood(activeZoneCtx.meta.music);
    }
    updateHUD();
  }

  // =========================================================================
  // TOASTS, FLASH & STAT EFFECTS
  // =========================================================================
  function showToast(msg, color = "#d8b26e") {
    const div = document.createElement("div");
    div.className = "stat-toast";
    div.style.borderLeftColor = color;
    div.textContent = msg;
    el.toasts.appendChild(div);
    setTimeout(() => div.remove(), 3300);
  }

  function flashScreen(color = "rgba(255, 255, 255, 0.72)") {
    el.flash.style.background = color;
    el.flash.style.opacity = "1";
    setTimeout(() => {
      el.flash.style.opacity = "0";
    }, 200);
  }

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function unlockNote(noteId) {
    if (!window.HISTORICAL_NOTES || !window.HISTORICAL_NOTES[noteId]) return;
    if (addUnique("notes", noteId)) {
      const title =
        isUk() && window.HISTORICAL_NOTES_UK && window.HISTORICAL_NOTES_UK[noteId]
          ? window.HISTORICAL_NOTES_UK[noteId].title
          : window.HISTORICAL_NOTES[noteId].title;
      showToast(`📖 ${isUk() ? "Історична довідка" : "Historical Note"}: ${title}`, "#82ccdd");
    }
  }

  function applyEffects(effects) {
    if (!effects) return;
    const uk = isUk();
    if (typeof effects.bimba === "number" && effects.bimba !== 0) {
      state.bimba = clamp(state.bimba + effects.bimba, 0, 100);
      showToast(`☢️ ${uk ? "Бімба-1" : "Bimba-1"} ${effects.bimba > 0 ? "+" : ""}${effects.bimba}%`, "#38d9f5");
      if (window.audio) window.audio.sfxGeiger();
    }
    if (typeof effects.suspicion === "number" && effects.suspicion !== 0) {
      state.suspicion = clamp(state.suspicion + effects.suspicion, 0, 100);
      showToast(`👁️ ${uk ? "Підозра НКВС" : "NKVD Suspicion"} ${effects.suspicion > 0 ? "+" : ""}${effects.suspicion}%`, effects.suspicion > 0 ? "#ff5252" : "#2ed573");
    }
    if (typeof effects.rubles === "number" && effects.rubles !== 0) {
      state.rubles = Math.max(0, state.rubles + effects.rubles);
      showToast(`🎟️ ${uk ? "Талони/рублі" : "Rubles"} ${effects.rubles > 0 ? "+" : ""}${effects.rubles}`, "#ffd166");
    }
    if (typeof effects.samizdat === "number" && effects.samizdat !== 0) {
      state.samizdat = Math.max(0, state.samizdat + effects.samizdat);
      showToast(`📕 ${uk ? "Самвидав" : "Samizdat"} +${effects.samizdat}`, "#82ccdd");
    }
    if (typeof effects.battalion === "number" && effects.battalion !== 0) {
      state.battalion = clamp(state.battalion + effects.battalion, 0, 100);
      showToast(`🎖️ ${uk ? "312-й батальйон" : "312th Battalion"} +${effects.battalion}`, "#ff9f43");
    }
    if (effects.phaseKey) {
      state.phaseKeyInstalled = true;
      showToast(uk ? "🔑 Київський фазовий ключ Кравчука встановлено!" : "🔑 Kravchuk-Kyiv Phase-Key Installed!", "#38d9f5");
    }
    if (effects.note) {
      if (Array.isArray(effects.note)) effects.note.forEach(unlockNote);
      else unlockNote(effects.note);
    }
    if (effects.affection) {
      for (const [cid, delta] of Object.entries(effects.affection)) {
        if (!delta) continue;
        state.affection[cid] = clamp((state.affection[cid] || 0) + delta, 0, 100);
        const c = getCharMeta(cid);
        showToast(`${delta > 0 ? "💗" : "💔"} ${c ? c.shortName : cid} ${delta > 0 ? "+" : ""}${delta}`, c ? c.color : "#ff6b8b");
        if (delta > 0 && window.audio) window.audio.sfxHeart();
      }
    }
    if (effects.flags) Object.assign(state.flags, effects.flags);
    updateHUD();
  }

  // =========================================================================
  // PHYSICAL 3D INTERACTIONS & QUESTS
  // =========================================================================
  function triggerInteractable(item) {
    if (!item) return;
    window.audio && window.audio.init();

    if (item.type === "portal") {
      window.audio && window.audio.sfxChoice();
      flashScreen("rgba(56, 217, 245, 0.32)");
      loadZone3D(item.targetZone);
      return;
    }

    if (item.type === "npc") {
      openNpcInteractionMenu(item.charId);
      return;
    }

    if (item.type === "console") {
      handleConsoleInteraction(item.consoleIdx);
      return;
    }

    if (item.type === "sack") {
      state.flags[`sack_collected_${item.sackIdx}`] = true;
      state.sacksHeld = (state.sacksHeld || 0) + 1;
      if (item.mesh) item.mesh.visible = false;
      activeZoneCtx.interactables = activeZoneCtx.interactables.filter((x) => x.id !== item.id);
      window.audio && window.audio.sfxChoice();
      showToast(
        isUk()
          ? `🥔 Зібрано мішок для кухні (${state.sacksHeld + state.sacksDelivered}/5)! Віднесіть до казана!`
          : `🥔 Picked up Kitchen Sack (${state.sacksHeld + state.sacksDelivered}/5)! Toss it into the Cauldron!`,
        "#ffd166"
      );
      updateHUD();
      return;
    }

    if (item.type === "scroll") {
      state.flags[`scroll_collected_${item.scrollIdx}`] = true;
      state.scrollsFound = (state.scrollsFound || 0) + 1;
      if (item.mesh) item.mesh.visible = false;
      activeZoneCtx.interactables = activeZoneCtx.interactables.filter((x) => x.id !== item.id);
      unlockNote("sich_catacombs_1775");
      applyEffects({ samizdat: 1, rubles: 5 });
      if (state.scrollsFound >= 4 && !state.flags.allScrollsDone) {
        state.flags.allScrollsDone = true;
        applyEffects({ bimba: 8, rubles: 15, samizdat: 2 });
        showToast(
          isUk() ? "📜 Усі 4 козацькі сувої 1775 року знайдено!" : "📜 All 4 Zaporozhian Cossack Scrolls Recovered!",
          "#38d9f5"
        );
      }
      return;
    }

    if (item.type === "relic") {
      const meta = getItemMeta(item.itemKey);
      if (addUnique("items", item.itemKey)) {
        applyEffects({ rubles: 4, suspicion: -2 });
      }
      if (item.itemKey === "ribs" && window.audio) {
        window.audio.playMood("jazz");
      }
      showToast(`✨ ${meta ? meta.title : item.itemKey}`, "#ffd166");
      // Show brief VN item inspection card!
      openQuickInspectionScene(item.itemKey);
      return;
    }

    if (item.type === "banya_steam") {
      if (activeZoneCtx) activeZoneCtx.banyaSteamBoost = 1.3;
      flashScreen("rgba(255, 255, 255, 0.45)");
      if (!state.flags.banyaSteam3dDone) {
        state.flags.banyaSteam3dDone = true;
        applyEffects({ rubles: 12, suspicion: -6, battalion: 8 });
      }
      openBanyaActionMenu();
      return;
    }

    if (item.type === "date_venue") {
      openDateVenueMenu(item.venueKey, item.cost || 0);
      return;
    }

    if (item.type === "action") {
      handleSpecialAction(item.actionKey);
    }
  }

  function handleConsoleInteraction(idx) {
    const cObj = activeZoneCtx && activeZoneCtx.consoles && activeZoneCtx.consoles[idx];
    if (!cObj) return;

    // Case 1: January 1944 Krutov Night Sabotage Defense!
    if (state.flags.krutovSabotageActive) {
      if (state.flags[`sabotage_fixed_${idx}`]) {
        showToast(isUk() ? "✅ Цей пульт уже захищено!" : "✅ Console already secured!", "#2ed573");
        return;
      }
      state.flags[`sabotage_fixed_${idx}`] = true;
      cObj.lampMat.color.setHex(0x2ed573);
      cObj.lampMat.emissive.setHex(0x2ed573);
      cObj.lever.rotation.x = -0.45;
      flashScreen("rgba(56, 217, 245, 0.45)");
      window.audio && window.audio.sfxGeiger();

      const fixedAll = [0, 1, 2].every((i) => state.flags[`sabotage_fixed_${i}`]);
      if (fixedAll) {
        state.flags.krutovSabotageActive = false;
        state.flags.krutovDefeated3D = true;
        applyEffects({ bimba: 12, suspicion: -10, rubles: 20 });
        showToast(
          isUk()
            ? "🛡️ Саботаж Крутова у 3D-залі зірвано! Переходимо до очної ставки комісії!"
            : "🛡️ Krutov's 3D Hall Sabotage Foiled! Launching Commission Confrontation!",
          "#2ed573"
        );
        setTimeout(() => startVNScene("milestone_jan_krutov"), 700);
      } else {
        showToast(
          isUk() ? "🔧 Коротке замикання Крутова усунено! Перевірте інші пульти!" : "🔧 Sabotaged Busbar Repaired! Check the remaining consoles!",
          "#38d9f5"
        );
      }
      updateHUD();
      return;
    }

    // Case 2: Standard 3D Reactor Calibration Quest
    if (!state.flags[`console_tuned_${idx}`]) {
      state.flags[`console_tuned_${idx}`] = true;
      state.consolesTuned = (state.consolesTuned || 0) + 1;
      cObj.lampMat.color.setHex(0x2ed573);
      cObj.lampMat.emissive.setHex(0x2ed573);
      cObj.lever.rotation.x = -0.45;
      applyEffects({ bimba: 4, rubles: 5 });

      if (state.consolesTuned >= 3 && !state.flags.allConsolesTuned) {
        state.flags.allConsolesTuned = true;
        applyEffects({ bimba: 8, rubles: 12 });
        showToast(
          isUk()
            ? "☢️ 3D-квест виконано: Усі 3 пульти «Бімби-1» синхронізовано!"
            : "☢️ 3D Quest Complete: All 3 'Bimba-1' Consoles Synchronized!",
          "#2ed573"
        );
      }
    } else {
      applyEffects({ bimba: 2 });
    }
  }

  function handleSpecialAction(key) {
    const uk = isUk();
    if (key === "inspect_chalkboard") {
      unlockNote("kravchuk");
      unlockNote("bolbochan");
      if (!state.phaseKeyInstalled) {
        applyEffects({ phaseKey: true, bimba: 6, samizdat: 1 });
      } else {
        showToast(uk ? "🔑 Ключ Кравчука вже інтегровано в «Бімбу-1»!" : "🔑 Kravchuk Phase-Key is active inside Bimba-1!", "#38d9f5");
      }
      return;
    }

    if (key === "inspect_bimba") {
      unlockNote("kurshatov_sharashka");
      presentCustomMenu(
        uk ? "☢️ Серцевина реактора «Бімба-1»" : "☢️ 'Bimba-1' Cherenkov Core",
        [
          {
            label: uk ? "🔬 Провести зміну тонкого налаштування (+6% Бімба, +8🎟️)" : "🔬 Run Harmonic Calibration Shift (+6% Bimba, +8🎟️)",
            tag: "+6% ☢️",
            action: () => {
              applyEffects({ bimba: 6, rubles: 8, suspicion: -2 });
              advanceCalendarStep();
            }
          },
          !state.phaseKeyInstalled && {
            label: uk ? "🔑 Вмонтувати таємний київський фазовий ключ Кравчука" : "🔑 Install Secret Kyiv Kravchuk Phase-Key",
            tag: uk ? "Таємний фінал" : "True Route Key",
            action: () => applyEffects({ phaseKey: true, bimba: 5 })
          },
          {
            label: uk ? "🚶 Повернутися до 3D-зали" : "🚶 Return to 3D Hall",
            tag: "3D",
            action: () => closeVNToRoam()
          }
        ].filter(Boolean)
      );
      return;
    }

    if (key === "pet_cat") {
      if (!state.completedQuests.includes("quest_cat") && window.STORY_SCENES.quest_cat) {
        state.completedQuests.push("quest_cat");
        startVNScene("quest_cat");
      } else {
        applyEffects({ suspicion: -2, dignity: 5 });
        showToast(uk ? "🐈 Товариш Шредінгер муркоче у двох станах одночасно!" : "🐈 Comrade Schrödinger purrs in quantum superposition!", "#ffb703");
      }
      return;
    }

    if (key === "kitchen_cauldron") {
      if (state.sacksHeld > 0) {
        state.sacksDelivered += state.sacksHeld;
        const count = state.sacksHeld;
        state.sacksHeld = 0;
        applyEffects({ rubles: count * 4, battalion: count * 2 });
        if (state.sacksDelivered >= 5 && !state.flags.kitchen3dDone) {
          state.flags.kitchen3dDone = true;
          addUnique("items", "dishes");
          applyEffects({ rubles: 15, affection: { sofiya: 8, darya: 8 } });
          showToast(
            uk
              ? "🥟 3D-квест кухні виконано! Усі 5 мішків у казані — вареники й борщ готові!"
              : "🥟 3D Kitchen Quest Complete! All 5 sacks delivered—Borscht & Varenyky ready!",
            "#2ed573"
          );
        }
        return;
      }
      // Offer playable Kitchen Story Quests!
      presentCustomMenu(
        uk ? "🍲 Монастирська кухня та пекарня" : "🍲 Monastery Kitchen & Bread Ovens",
        [
          {
            label: uk ? "🥔 Сюжетний квест: Нічне чищення картоплі з Дашею та Софією" : "🥔 Story Quest: Midnight Potato Brigade with Darya & Sofiya",
            tag: "Quest",
            action: () => startVNScene("quest_potatoes")
          },
          {
            label: uk ? "🥟 Сюжетний квест: Таємне ліплення полтавських вареників" : "🥟 Story Quest: Secret Poltava Varenyky Operation",
            tag: "Quest",
            action: () => startVNScene("quest_varenyky")
          },
          {
            label: uk ? "🍞 Сюжетний квест: Нічна випічка хліба для 312-го батальйону" : "🍞 Story Quest: Monastery Bread Oven Shift",
            tag: "Quest",
            action: () => startVNScene("quest_bakery")
          },
          {
            label: uk ? "🚶 Назад у 3D" : "🚶 Back to 3D",
            tag: "3D",
            action: () => closeVNToRoam()
          }
        ]
      );
      return;
    }

    if (key === "inspect_cossack_1775") {
      unlockNote("sich_catacombs_1775");
      showToast(
        uk
          ? "⚔️ «Року 1775-го по зруйнуванні Січі... Борітеся — воля не вмре!»"
          : "⚔️ 'Anno 1775 after the fall of the Zaporozhian Sich... Freedom shall not perish!'",
        "#38d9f5"
      );
      return;
    }

    if (key === "catacombs_story") {
      const ep = Math.min(4, state.catacombsEp || 1);
      state.catacombsEp = Math.min(5, ep + 1);
      startVNScene(`catacombs_ep_${ep}`);
      return;
    }

    if (key === "toggle_kupala_night") {
      presentCustomMenu(
        uk ? "🔥 Берег Івана Купала на річці Чусовій" : "🔥 Ivana Kupala Midsummer Bank",
        [
          {
            label: state.flags.kupalaNightMode
              ? uk ? "☀️ Увімкнути сонячний літній день у 3D" : "☀️ Switch 3D River to Sunny Summer Day"
              : uk ? "🌙 Запалити зоряну Купальську ніч у 3D!" : "🌙 Kindle Starry Ivana Kupala Night in 3D!",
            tag: "3D Sky",
            action: () => {
              state.flags.kupalaNightMode = !state.flags.kupalaNightMode;
              closeVNToRoam();
              loadZone3D("river", [0.5, 0, 5.5]);
            }
          },
          {
            label: uk ? "🌺 Розпочати Гранд-фінал Івана Купала та вибір долі!" : "🌺 Launch Ivana Kupala Grand Finale & Ending Choice!",
            tag: uk ? "Фінал гри ✨" : "Grand Finale ✨",
            action: () => startVNScene("festival_ivana_kupala")
          },
          {
            label: uk ? "🚶 Назад до 3D-берега (Стрибніть [Space] через вогонь!)" : "🚶 Back to 3D Riverbank (Sprint & Jump [Space] over the fire!)",
            tag: "3D",
            action: () => closeVNToRoam()
          }
        ]
      );
    }
  }

  // =========================================================================
  // NPC, BANYA & DATE MENUS OVER LIVE 3D
  // =========================================================================
  function openNpcInteractionMenu(charId) {
    const uk = isUk();
    const meta = getCharMeta(charId);

    if (charId === "krutov") {
      startVNScene("milestone_jan_krutov");
      return;
    }

    const mappedId = charId === "taras" ? "ostap" : charId;
    const curCh = (state.charChapter && state.charChapter[mappedId]) || 1;
    const isHeroine = !!(window.CHARACTERS[charId] && window.CHARACTERS[charId].romanceable);

    const options = [];
    if (curCh <= 6) {
      options.push({
        label: uk
          ? `💬 Сюжетна розмова з ${meta.shortName} — Розділ ${curCh}/6`
          : `💬 Story Chapter with ${meta.shortName} — Chapter ${curCh}/6`,
        tag: uk ? `Розділ ${curCh}/6 ✨` : `Ch. ${curCh}/6 ✨`,
        action: () => {
          state.charChapter[mappedId] = curCh + 1;
          startVNScene(`${mappedId}_ch_${curCh}`);
        }
      });
    } else {
      options.push({
        label: uk
          ? `☕ Душевна вечірня розмова за чаєм із ${meta.shortName}`
          : `☕ Share Podstakannik Tea & Evening Banter with ${meta.shortName}`,
        tag: "+8💗 / +5%☢️",
        action: () => {
          applyEffects({
            affection: isHeroine ? { [charId]: 8 } : {},
            bimba: 5,
            suspicion: -3,
            samizdat: mappedId === "ostap" ? 2 : 0,
            battalion: mappedId === "ostap" ? 8 : 0
          });
          advanceCalendarStep();
          closeVNToRoam();
        }
      });
    }

    if (isHeroine) {
      const following = state.companion === charId;
      options.push({
        label: following
          ? uk ? `🚶 Подякувати ${meta.shortName} за прогулянку (відпустити супутницю)` : `🚶 Dismiss ${meta.shortName} from Following`
          : uk ? `💗 Запросити ${meta.shortName} гуляти поруч у 3D (Супутниця для побачень!)` : `💗 Invite ${meta.shortName} as 3D Companion (Walk Together & Go on Dates!)`,
        tag: following ? "3D" : "💗 Companion",
        action: () => {
          state.companion = following ? null : charId;
          state.selectedDatePartner = charId;
          closeVNToRoam();
          loadZone3D(state.zone, [player.pos.x, 0, player.pos.z]);
          if (state.companion) {
            showToast(
              uk
                ? `💗 ${meta.shortName} тепер іде поруч у 3D! Ведіть її у Кафе, Кіно, Трамвай, Баню чи на Річку!`
                : `💗 ${meta.shortName} is now walking beside you in 3D! Take her to the Café, Cinema, Tram, Banya, or River!`,
              meta.color
            );
          }
        }
      });

      if (state.rubles >= 5) {
        options.push({
          label: uk
            ? `🍊 Пригостити контрабандними мандаринами та чаєм (-5🎟️ → +7💗)`
            : `🍊 Gift Contraband Tangerines & Hot Tea (-5🎟️ → +7💗)`,
          tag: "+7💗",
          action: () => {
            applyEffects({ rubles: -5, affection: { [charId]: 7 } });
            closeVNToRoam();
          }
        });
      }
    }

    if (charId === "klava") {
      options.push({
        label: uk ? "🎷 Сюжетний квест: Рентген-джаз «на ребрах» у котельні" : "🎷 Story Quest: Press Contraband X-Ray Jazz Records",
        tag: "Quest",
        action: () => startVNScene("quest_ribs")
      });
    }
    if (mappedId === "ostap") {
      options.push({
        label: uk ? "📕 Сюжетний квест: Друк нічного самвидаву" : "📕 Story Quest: Underground Samizdat Printing Run",
        tag: "Quest",
        action: () => startVNScene("quest_samizdat")
      });
    }

    options.push({
      label: uk ? "🚶 Повернутися до прогулянки у 3D" : "🚶 Return to 3D Exploration",
      tag: "3D",
      action: () => closeVNToRoam()
    });

    state.stage = { left: null, center: { char: charId, mood: meta.archetype, emote: "✨" }, right: null };
    presentCustomMenu(`${meta.name} — ${meta.title}`, options, charId);
  }

  function openBanyaActionMenu() {
    const uk = isUk();
    const opts = [];
    if (state.companion) {
      const cMeta = getCharMeta(state.companion);
      opts.push({
        label: uk
          ? `💗 Приватна кедрова баня з супутницею (${cMeta.shortName}) (-5🎟️)`
          : `💗 Reserved Cedar Banya Date with ${cMeta.shortName} (-5🎟️)`,
        tag: "+12💗 ✨",
        action: () => launchHeroineDate(state.companion, "banya", 5)
      });
    }
    opts.push(
      {
        label: uk
          ? "🧖‍♂️ Чоловіча баня з Остапом і старшиною Чумаком під сало (CG-арт!)"
          : "🧖‍♂️ Boys' Cedar Banya Night with Ostap, Chumak & Salo (Event CG!)",
        tag: "Event CG 🖼️",
        action: () => startVNScene((state.banyaEp || 1) % 2 === 1 ? ((state.banyaEp = 2), "banya_boys_1") : "banya_boys_2")
      },
      {
        label: uk
          ? "😳 Курйоз у розкладі бані! (Комедійний епізод з героїнями)"
          : "😳 Banya Schedule Mix-Up! (Hilarious Steam-Room Mashup)",
        tag: "Comedy ✨",
        action: () => {
          const s = state.flags.mashup1Done ? "banya_mashup_2" : "banya_mashup_1";
          state.flags.mashup1Done = true;
          startVNScene(s);
        }
      },
      {
        label: uk ? "🚶 Вийти у 3D-баню" : "🚶 Back to 3D Banya",
        tag: "3D",
        action: () => closeVNToRoam()
      }
    );
    presentCustomMenu(uk ? "♨️ Кедрова парова баня Об'єкта-404" : "♨️ Object-404 Cedar Steam Banya", opts);
  }

  function openDateVenueMenu(venueKey, cost) {
    const uk = isUk();
    if (state.companion) {
      launchHeroineDate(state.companion, venueKey, cost);
      return;
    }
    const heroines = ["valeria", "sofiya", "darya", "marta", "klava"];
    const opts = heroines.map((hid) => {
      const m = getCharMeta(hid);
      return {
        label: uk
          ? `💗 Запросити сюди: ${m.shortName} (💗 ${state.affection[hid]})`
          : `💗 Invite ${m.shortName} Here (💗 ${state.affection[hid]})`,
        tag: cost > 0 ? `-${cost}🎟️` : uk ? "Вільно" : "Free",
        action: () => {
          state.companion = hid;
          spawnCompanionMesh();
          launchHeroineDate(hid, venueKey, cost);
        }
      };
    });
    opts.push({
      label: uk ? "🚶 Просто оглянути місце у 3D" : "🚶 Just Look Around in 3D",
      tag: "3D",
      action: () => closeVNToRoam()
    });
    presentCustomMenu(
      uk ? "Оберіть героїню для побачення у цій 3D-локації:" : "Choose Which Heroine Joins You at This 3D Venue:",
      opts
    );
  }

  function launchHeroineDate(heroineId, venueKey, cost) {
    if (state.rubles < cost) {
      showToast(
        isUk()
          ? `🎟️ Не вистачає ${cost} рублів! Виконайте 3D-квести в залі, на кухні чи в катакомбах!`
          : `🎟️ Need ${cost} Rubles! Complete 3D quests in the Lab, Kitchen, or Catacombs!`,
        "#ff5252"
      );
      closeVNToRoam();
      return;
    }
    state.selectedDatePartner = heroineId;
    const dateSceneId = `date_${heroineId}_${venueKey}`;
    const seen = !!state.completedDates[dateSceneId];
    state.completedDates[dateSceneId] = true;
    applyEffects({ rubles: -cost, affection: { [heroineId]: seen ? 8 : 12 } });
    if (window.STORY_SCENES[dateSceneId]) {
      startVNScene(dateSceneId);
    } else {
      closeVNToRoam();
    }
  }

  function openQuickInspectionScene(itemKey) {
    const meta = getItemMeta(itemKey);
    if (!meta) return;
    state.mode = "vn";
    el.vnOverlay.classList.remove("hidden");
    el.choiceOverlay.classList.add("hidden");
    setEventCG(null);
    setItemShowcase(itemKey);
    state.stage = { left: null, center: null, right: null };
    renderStage(null);
    el.speakerBanner.classList.add("hidden");
    el.dialogueText.classList.add("narration");
    el.dialogueText.textContent = meta.desc;
    isTyping = false;
    state.sceneId = "__quick_inspect__";
  }

  function presentCustomMenu(promptText, options, centerCharId = null) {
    state.mode = "vn";
    el.vnOverlay.classList.remove("hidden");
    setEventCG(null);
    setItemShowcase(null);
    if (centerCharId) {
      const m = getCharMeta(centerCharId);
      state.stage = { left: null, center: { char: centerCharId, mood: m.archetype, emote: "💬" }, right: null };
      renderStage(centerCharId);
    } else {
      state.stage = { left: null, center: null, right: null };
      renderStage(null);
    }
    el.choicePrompt.textContent = promptText;
    el.choiceList.innerHTML = "";
    activeChoiceButtons = [];
    options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.innerHTML = `<span><strong>${i + 1}.</strong> ${opt.label}</span><span class="choice-tag">${opt.tag || ""}</span>`;
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        window.audio && window.audio.sfxChoice();
        opt.action();
      });
      el.choiceList.appendChild(btn);
      activeChoiceButtons.push(btn);
    });
    el.choiceOverlay.classList.remove("hidden");
  }

  // =========================================================================
  // SEASONAL CALENDAR PROGRESSION & MILESTONE TRIGGERS
  // =========================================================================
  const HUB_RETURN_SCENES = new Set([
    "week_weekday_hub",
    "week_after_weekday",
    "week_quest_hub",
    "week_after_quest",
    "week_date_venue_hub",
    "week_end_step"
  ]);

  function advanceCalendarStep() {
    state.week = Math.min(28, (state.week || 1) + 1);
    state.chapter = weekLabel(state.week);

    // Trigger January 1944 3D Sabotage Alert when reaching Week 16!
    if (state.week === 16 && !state.flags.krutovDefeated3D && !state.flags.krutovSabotageActive) {
      state.flags.krutovSabotageActive = true;
      showToast(
        isUk()
          ? "🚨 ТРИВОГА! Академік Крутов саботував 3 пульти в 3D-залі «Бімби-1»! Біжіть у Залу ізотопів!"
          : "🚨 ALERT! Academician Krutov sabotaged the 3 consoles in the 3D Bimba-1 Hall! Rush to Isotope Hall!",
        "#ff4d4d"
      );
    }
    updateHUD();
  }

  function triggerNextSeasonalMilestone() {
    const uk = isUk();
    if (state.week < 4) {
      state.week = 4;
      startVNScene("milestone_oct_zubov");
    } else if (state.week < 8) {
      state.week = 8;
      loadZone3D("town");
      startVNScene("milestone_nov_parade");
    } else if (state.week < 12) {
      state.week = 12;
      startVNScene("milestone_dec_newyear");
    } else if (state.week < 16 || (!state.flags.krutovDefeated3D && state.week === 16)) {
      state.week = 16;
      state.flags.krutovSabotageActive = true;
      closeVNToRoam();
      loadZone3D("lab");
      showToast(
        uk
          ? "🚨 СІЧЕНЬ 1944: Крутов вивів із ладу 3 пульти «Бімби-1»! Полагодьте червоні пульти [E] у 3D-залі!"
          : "🚨 JAN 1944: Krutov sabotaged the 3 Bimba-1 consoles! Repair the flashing red consoles [E] in 3D!",
        "#ff4d4d"
      );
    } else if (state.week < 20) {
      state.week = 20;
      loadZone3D("town");
      startVNScene("festival_maslianytsia");
    } else if (state.week < 28) {
      state.week = 28;
      state.flags.kupalaNightMode = true;
      closeVNToRoam();
      loadZone3D("river", [5.5, 0, 6.2]);
      showToast(
        uk
          ? "🔥 НІЧ НА ІВАНА КУПАЛА! Розбіжіться та СТРИБНІТЬ [Пробіл] через 3D-ватру для фіналу!"
          : "🔥 IVANA KUPALA NIGHT! Sprint and JUMP [Space] over the roaring 3D Bonfire for the Grand Finale!",
        "#ffd166"
      );
    } else {
      startVNScene("festival_ivana_kupala");
    }
    updateHUD();
  }

  // =========================================================================
  // BILINGUAL VN SCENE RUNNER (ALL 428 SCENES)
  // =========================================================================
  function getUkSceneOverlay(sceneId) {
    return isUk() && window.STORY_UK ? window.STORY_UK[sceneId] || null : null;
  }

  function interpolateText(raw) {
    return typeof raw === "function" ? raw(state) : raw || "";
  }

  function setEventCG(cgKey) {
    state.cg = cgKey || null;
    if (cgKey && window.CG_CATALOG[cgKey]) {
      const info = getCgMeta(cgKey);
      el.cgLayer.style.backgroundImage = `url('${info.img}')`;
      el.cgLayer.classList.remove("hidden");
      el.stageWrap.style.opacity = "0";
      if (addUnique("cgs", cgKey)) {
        showToast(`🖼️ ${isUk() ? "Відкрито CG-арт" : "Event CG Unlocked"}: ${info.title}`, "#ffd166");
      }
    } else {
      el.cgLayer.classList.add("hidden");
      el.stageWrap.style.opacity = "1";
    }
  }

  function setItemShowcase(itemKey) {
    state.item = itemKey || null;
    if (itemKey && window.ITEMS_CATALOG[itemKey]) {
      const info = getItemMeta(itemKey);
      el.itemImg.src = info.img;
      el.itemTitle.textContent = info.title;
      el.itemDesc.textContent = info.desc;
      el.itemShowcase.classList.remove("hidden");
      addUnique("items", itemKey);
    } else {
      el.itemShowcase.classList.add("hidden");
    }
  }

  function renderStage(activeSpeakerId) {
    ["left", "center", "right"].forEach((pos) => {
      const slotEl = el.slots[pos];
      const slotData = state.stage[pos];
      if (!slotData || !slotData.char) {
        slotEl.classList.add("hidden");
        return;
      }
      const c = getCharMeta(slotData.char);
      if (!c) {
        slotEl.classList.add("hidden");
        return;
      }
      slotEl.classList.remove("hidden");
      const img = slotEl.querySelector(".char-img");
      if (img.getAttribute("src") !== c.img) img.setAttribute("src", c.img);
      slotEl.querySelector(".char-caption").textContent = slotData.mood ? `${c.shortName} • ${slotData.mood}` : c.shortName;
      const em = slotEl.querySelector(".char-emote");
      em.textContent = slotData.emote || "";
      em.style.display = slotData.emote ? "block" : "none";
      slotEl.style.setProperty("--speaker-glow", c.glow);
      slotEl.classList.toggle("speaking", activeSpeakerId === slotData.char);
      slotEl.classList.toggle("dimmed", !!(activeSpeakerId && activeSpeakerId !== slotData.char && activeSpeakerId !== "bolbochan" && activeSpeakerId !== "narrator"));
    });
  }

  function mapBgTo3DZone(bgKey) {
    if (!bgKey) return null;
    if (bgKey === "lab") return "lab";
    if (bgKey === "office" || bgKey === "cafeteria" || bgKey === "kitchen") return "wing";
    if (bgKey === "boiler" || bgKey === "catacombs") return "catacombs";
    if (bgKey === "courtyard" || bgKey === "barracks" || bgKey === "banya" || bgKey === "skating") return "courtyard";
    if (bgKey === "town" || bgKey === "cafe" || bgKey === "cinema" || bgKey === "parade" || bgKey === "tram") return "town";
    if (bgKey === "river" || bgKey === "kupala_bg") return "river";
    return null;
  }

  function startVNScene(sceneId) {
    if (!sceneId || HUB_RETURN_SCENES.has(sceneId)) {
      advanceCalendarStep();
      closeVNToRoam();
      return;
    }
    if (sceneId === "festival_ukr_christmas_done") {
      unlockNote("sviatyi_vechir");
      saveSlot("cp_winter", isUk() ? "❄️ Січень 1944 (Після Святвечора)" : "❄️ Jan 1944 (Post-Christmas)");
      state.week = Math.max(state.week, 13);
      closeVNToRoam();
      return;
    }
    if (sceneId === "festival_maslianytsia_done") {
      unlockNote("kupala_maslianytsia");
      startVNScene("milestone_spring_summer_intro");
      return;
    }
    if (sceneId === "milestone_spring_summer_done") {
      state.week = Math.max(state.week, 21);
      saveSlot("cp_summer", isUk() ? "🌻 Літо 1944 (Річка Чусова)" : "🌻 Summer 1944 (Chusovaya River)");
      closeVNToRoam();
      loadZone3D("river");
      return;
    }

    if (!window.STORY_SCENES[sceneId]) {
      closeVNToRoam();
      return;
    }

    state.mode = "vn";
    state.sceneId = sceneId;
    state.lineIndex = 0;
    el.titleScreen.classList.add("hidden");
    el.hud3d.classList.remove("hidden");
    el.vnOverlay.classList.remove("hidden");
    el.choiceOverlay.classList.add("hidden");
    runVNStep();
  }

  function closeVNToRoam() {
    clearTimeout(typeTimer);
    isTyping = false;
    setEventCG(null);
    setItemShowcase(null);
    el.choiceOverlay.classList.add("hidden");
    el.vnOverlay.classList.add("hidden");
    el.titleScreen.classList.add("hidden");
    el.hud3d.classList.remove("hidden");
    state.mode = "roam";
    updateHUD();
  }

  function runVNStep() {
    clearTimeout(typeTimer);
    const scene = window.STORY_SCENES[state.sceneId];
    if (!scene) {
      closeVNToRoam();
      return;
    }
    const ukOverlay = getUkSceneOverlay(state.sceneId);

    if (state.lineIndex === 0) {
      setEventCG(scene.cg || null);
      setItemShowcase(scene.item || null);
      const targetZone = mapBgTo3DZone(scene.bg);
      if (targetZone && targetZone !== state.zone) {
        loadZone3D(targetZone);
      }
      if (ukOverlay && ukOverlay.chapter) state.chapter = ukOverlay.chapter;
      else if (scene.chapter) state.chapter = interpolateText(scene.chapter);
      if (scene.music && window.audio) window.audio.playMood(scene.music);
      if (scene.clearStage) state.stage = { left: null, center: null, right: null };
      if (scene.note) {
        if (Array.isArray(scene.note)) scene.note.forEach(unlockNote);
        else unlockNote(scene.note);
      }
      if (scene.effects) applyEffects(scene.effects);
      if (scene.onEnter) scene.onEnter(state);
    }

    if (state.suspicion >= 100 && state.sceneId !== "ending_bad_kolyma") {
      startVNScene("ending_bad_kolyma");
      return;
    }

    const lines = typeof scene.lines === "function" ? scene.lines(state) : scene.lines;
    if (!lines || state.lineIndex >= lines.length) {
      if (scene.choices) {
        const rawChoices = typeof scene.choices === "function" ? scene.choices(state) : scene.choices;
        const ukChList = ukOverlay && Array.isArray(ukOverlay.choices) ? ukOverlay.choices : null;
        const resolved = rawChoices
          .map((c, idx) => {
            const u = ukChList && ukChList[idx];
            return Object.assign({}, c, {
              label: (u && u.label) || c.label,
              tag: u && u.tag !== undefined ? u.tag : c.tag
            });
          })
          .filter((c) => !c.condition || c.condition(state));

        const promptTxt =
          (ukOverlay && ukOverlay.choicePrompt) ||
          (scene.choicePrompt ? interpolateText(scene.choicePrompt) : tUI("chooseDefault"));

        el.choicePrompt.textContent = promptTxt;
        el.choiceList.innerHTML = "";
        activeChoiceButtons = [];
        resolved.forEach((ch, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "choice-btn";
          btn.innerHTML = `<span><strong>${idx + 1}.</strong> ${ch.label}</span><span class="choice-tag">${ch.tag || ""}</span>`;
          btn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            window.audio && window.audio.sfxChoice();
            if (ch.effects) applyEffects(ch.effects);
            if (ch.onSelect) ch.onSelect(state);
            el.choiceOverlay.classList.add("hidden");
            const nxt = typeof ch.next === "function" ? ch.next(state) : ch.next;
            startVNScene(nxt);
          });
          el.choiceList.appendChild(btn);
          activeChoiceButtons.push(btn);
        });
        el.choiceOverlay.classList.remove("hidden");
        return;
      }
      if (scene.ending) {
        triggerEndingModal(scene.ending);
        return;
      }
      if (scene.next) {
        const nextId = typeof scene.next === "function" ? scene.next(state) : scene.next;
        startVNScene(nextId);
        return;
      }
      closeVNToRoam();
      return;
    }

    const step = lines[state.lineIndex];
    if (step.cg !== undefined) setEventCG(step.cg);
    if (step.item !== undefined) setItemShowcase(step.item);
    if (step.clearStage) state.stage = { left: null, center: null, right: null };
    if (step.stage) Object.assign(state.stage, step.stage);
    if (step.protagMood) state.protagMood = step.protagMood;
    if (step.flash) flashScreen(step.flash === true ? undefined : step.flash);
    if (step.note) {
      if (Array.isArray(step.note)) step.note.forEach(unlockNote);
      else unlockNote(step.note);
    }
    if (step.effects) applyEffects(step.effects);

    const speakerId = step.speaker || "narrator";
    renderStage(speakerId);

    if (speakerId === "narrator") {
      el.speakerBanner.classList.add("hidden");
      el.dialogueText.classList.add("narration");
    } else {
      el.speakerBanner.classList.remove("hidden");
      el.dialogueText.classList.remove("narration");
      const cm = getCharMeta(speakerId);
      if (cm) {
        el.speakerName.textContent = cm.name;
        el.speakerName.style.color = cm.color;
        el.speakerTitle.textContent = cm.title;
      } else {
        el.speakerName.textContent = step.speakerName || speakerId;
        el.speakerName.style.color = "#ffd166";
        el.speakerTitle.textContent = step.speakerTitle || "";
      }
    }

    let txt = interpolateText(step.text);
    if (ukOverlay && Array.isArray(ukOverlay.lines) && ukOverlay.lines[state.lineIndex] !== undefined) {
      const ue = ukOverlay.lines[state.lineIndex];
      txt = typeof ue === "string" ? ue : ue.text || txt;
    }

    fullLineText = txt;
    historyLog.push({
      speaker: speakerId === "narrator" ? tUI("narrationSpeaker") : el.speakerName.textContent,
      text: fullLineText
    });
    if (historyLog.length > 80) historyLog.shift();

    isTyping = true;
    el.dialogueText.textContent = "";
    let charPos = 0;
    typeTimer = setInterval(() => {
      charPos += 3;
      if (charPos >= fullLineText.length) {
        clearInterval(typeTimer);
        el.dialogueText.textContent = fullLineText;
        isTyping = false;
      } else {
        el.dialogueText.textContent = fullLineText.slice(0, charPos);
      }
    }, 16);

    updateHUD();
  }

  function advanceVNClick() {
    if (state.mode !== "vn") return;
    if (!el.choiceOverlay.classList.contains("hidden")) return;
    if (state.sceneId === "__quick_inspect__") {
      closeVNToRoam();
      return;
    }
    if (isTyping) {
      clearInterval(typeTimer);
      el.dialogueText.textContent = fullLineText;
      isTyping = false;
      return;
    }
    state.lineIndex++;
    runVNStep();
  }

  function triggerEndingModal(endKey) {
    addUnique("endings", endKey);
    const base = (window.ENDINGS_META && window.ENDINGS_META[endKey]) || { title: endKey, desc: "" };
    const ukMeta = isUk() && window.ENDINGS_UK && window.ENDINGS_UK[endKey];
    document.getElementById("ending-title").textContent = (ukMeta && ukMeta.title) || base.title;
    document.getElementById("ending-desc").textContent = (ukMeta && ukMeta.desc) || base.desc;
    document.getElementById("ending-stats-summary").textContent =
      `☢️ Bimba-1: ${state.bimba}% | 🎟️ ${state.rubles} | 📕 Samizdat: ${state.samizdat} | 🎖️ 312th: ${state.battalion}`;
    document.getElementById("ending-modal").classList.remove("hidden");
  }

  // =========================================================================
  // HUD, LANGUAGE, MAP, GALLERY, CODEX & SAVES
  // =========================================================================
  function updateHUD() {
    state.chapter = weekLabel(state.week);
    el.hudChapter.textContent = state.chapter;
    const zMeta = window.WorldZones3D.ZONE_META[state.zone] || window.WorldZones3D.ZONE_META.lab;
    el.hudLocation.textContent = isUk() ? zMeta.nameUk : zMeta.nameEn;

    el.barBimba.style.width = `${state.bimba}%`;
    el.valBimba.textContent = `${state.bimba}%${state.phaseKeyInstalled ? "🔑" : ""}`;
    el.barSuspicion.style.width = `${state.suspicion}%`;
    el.valSuspicion.textContent = `${state.suspicion}%`;
    el.valRubles.textContent = `${state.rubles}`;
    el.valSamizdat.textContent = `${state.samizdat}`;
    el.valBattalion.textContent = `${state.battalion}`;
    el.protagMood.textContent = state.protagMood;

    const uk = isUk();
    document.getElementById("btn-camera-view").textContent = state.thirdPerson
      ? uk ? "🎥 3-тя особа [V]" : "🎥 3rd Person [V]"
      : uk ? "👁️ 1-ша особа [V]" : "👁️ 1st Person [V]";
    document.getElementById("btn-lantern").classList.toggle("active", state.lanternOn);

    if (state.companion) {
      const cm = getCharMeta(state.companion);
      el.qtCompanion.textContent = uk
        ? `💗 Поруч у 3D: ${cm.shortName} (💗 ${state.affection[state.companion]})`
        : `💗 3D Companion: ${cm.shortName} (💗 ${state.affection[state.companion]})`;
    } else {
      el.qtCompanion.textContent = uk
        ? "🚶 Без супутниці (поговоріть із героїнею [E])"
        : "🚶 Solo (Talk [E] to invite a 3D Companion)";
    }

    // Quest Tracker Objectives
    const quests = [
      {
        done: !!state.flags.allConsolesTuned,
        text: uk
          ? `🎛️ Пульти «Бімби-1» у Залі (${state.consolesTuned || 0}/3)`
          : `🎛️ Tune Bimba-1 Consoles in Hall (${state.consolesTuned || 0}/3)`
      },
      {
        done: !!state.flags.kitchen3dDone,
        text: uk
          ? `🥔 Мішки в казан «Столової» (${state.sacksDelivered || 0}/5)`
          : `🥔 Kitchen Sacks into Cauldron (${state.sacksDelivered || 0}/5)`
      },
      {
        done: !!state.flags.allScrollsDone,
        text: uk
          ? `📜 Сувої 1775 р. у Катакомбах (${state.scrollsFound || 0}/4)`
          : `📜 1775 Cossack Crypt Scrolls (${state.scrollsFound || 0}/4)`
      },
      {
        done: !!state.flags.banyaSteam3dDone,
        text: uk ? "♨️ Піддати пари в Кедровій бані" : "♨️ Splash Hot Stones in Cedar Banya"
      },
      {
        done: !!state.flags.kupalaFireJumped,
        text: uk ? "🔥 Стрибнути [Space] через Купальську ватру!" : "🔥 Jump [Space] over Ivana Kupala Bonfire!"
      }
    ];
    if (state.flags.krutovSabotageActive) {
      quests.unshift({
        done: false,
        text: uk ? "🚨 ВІДБИТИ САБОТАЖ КРУТОВА В ЗАЛІ!" : "🚨 REPAIR KRUTOV'S 3 SABOTAGED CONSOLES!"
      });
    }

    el.qtList.innerHTML = quests
      .map((q) => `<li class="${q.done ? "done" : ""}"><span>${q.text}</span><span>${q.done ? "✓" : "○"}</span></li>`)
      .join("");

    // Affection Drawer
    el.affList.innerHTML = "";
    ["valeria", "sofiya", "darya", "marta", "klava"].forEach((cid) => {
      const c = getCharMeta(cid);
      const val = state.affection[cid] || 0;
      const ch = Math.min(6, state.charChapter[cid] || 1);
      const loyal = val >= 45;
      const row = document.createElement("div");
      row.className = "aff-row";
      row.innerHTML = `
        <img src="${c.img}" class="aff-avatar" alt="${c.shortName}" />
        <div class="aff-info">
          <div class="aff-name-line">
            <span style="color:${c.color}">${c.shortName} <small>(${uk ? "Р." : "Ch."}${ch}/6)</small></span>
            <span class="loyalty-tag ${loyal ? "loyal" : "risk"}">${loyal ? tUI("loyalTag") : "<45💗"}</span>
            <span>💗 ${val}</span>
          </div>
          <div class="aff-role">${c.archetype}</div>
          <div class="aff-bar"><div class="aff-bar-fill" style="width:${val}%"></div></div>
        </div>
      `;
      row.style.cursor = "pointer";
      row.title = uk ? "Клікніть, щоб покликати супутницею у 3D" : "Click to summon as 3D Companion";
      row.addEventListener("click", () => {
        state.companion = cid;
        loadZone3D(state.zone, [player.pos.x, 0, player.pos.z]);
        showToast(`💗 ${c.shortName} ${uk ? "приєдналася у 3D!" : "joined you in 3D!"}`, c.color);
      });
      el.affList.appendChild(row);
    });
  }

  function refreshPortalStats() {
    document.getElementById("stat-cgs").textContent = `${getList("cgs").length}/13`;
    document.getElementById("stat-items").textContent = `${getList("items").length}/8`;
    document.getElementById("stat-notes").textContent = `${getList("notes").length}/16`;
    document.getElementById("stat-ends").textContent = `${getList("endings").length}/7`;
  }

  function applyLanguage(lang) {
    window.LANG = lang === "en" ? "en" : "uk";
    localStorage.setItem(LANG_KEY, window.LANG);
    const uk = isUk();
    document.documentElement.lang = window.LANG;
    document.getElementById("btn-lang-uk").classList.toggle("active", uk);
    document.getElementById("btn-lang-en").classList.toggle("active", !uk);
    document.getElementById("btn-lang-hud").textContent = uk ? "🇺🇦 УКР" : "🇬🇧 ENG";

    document.getElementById("ui-portal-title").innerHTML = tUI("portalTitleMain");
    document.getElementById("ui-stamp-top").textContent = uk
      ? "ЦІЛКОМ ТАЄМНО • ПОВНЕ 3D-ВИДАННЯ (4 СЕЗОНИ)"
      : "TOP SECRET • COMPLETE 4-SEASON 3D EDITION";
    document.getElementById("ui-portal-tagline").textContent = uk
      ? "Вільно гуляйте у 3D залою «Бімби-1», кабінетом НКВС, кухнею, катакомбами 1775 року, кедровою банею, містом Зарічний-404 із трамваєм і кінотеатром та стрибайте через Купальську ватру!"
      : "Walk freely in 3D through the Bimba-1 Reactor Hall, NKVD Office, Kitchen, 1775 Haunted Catacombs, Cedar Steam Banya, Zarechny-404 Tramway & Cinema, and jump the Ivana Kupala Bonfire!";
    document.getElementById("btn-new-game").textContent = uk
      ? "☢️ Розпочати повну 3D-кампанію (Із Прологом)"
      : "☢️ Start Full 3D Campaign (With Prologue)";
    document.getElementById("btn-free-roam").textContent = uk
      ? "🚶 Одразу у 3D-прогулянку (Зала «Бімби-1»)"
      : "🚶 Instant 3D Free-Roam (Spawn in Bimba-1 Hall)";
    document.getElementById("btn-continue").textContent = tUI("btnContinue");
    document.getElementById("btn-open-gallery").textContent = tUI("btnGallery");
    document.getElementById("btn-open-load").textContent = tUI("btnLoad");
    document.getElementById("btn-open-codex").textContent = tUI("btnCodex");
    document.getElementById("qt-title").textContent = uk ? "🧭 3D-ЗАВДАННЯ ТА СУПУТНИЦЯ" : "🧭 3D QUESTS & COMPANION";
    document.getElementById("btn-next-milestone").textContent = uk ? "📅 Наступна подія" : "📅 Next Event";
    document.getElementById("btn-open-map-2").textContent = uk ? "🗺️ Карта зон" : "🗺️ Zone Map";
    document.getElementById("controls-hint-bar").textContent = uk
      ? "WASD/Стрілки: Рух • Тягніть мишу або Q/C: Поворот • Space: Стрибок • E: Дія/Розмова • V: 1P/3P • F: Ліхтар • M: Карта"
      : "WASD/Arrows: Move • Drag Mouse or Q/C: Look • Space: Jump • E: Interact/Talk • V: 1st/3rd Person • F: Lantern • M: Map";

    if (activeZoneCtx && activeZoneCtx.langSprites) {
      activeZoneCtx.langSprites.forEach((s) => s.userData.refreshLang && s.userData.refreshLang());
    }
    refreshPortalStats();
    updateHUD();
  }

  function openMapModal() {
    const uk = isUk();
    const grid = document.getElementById("zone-map-grid");
    grid.innerHTML = "";
    const zoneDescriptions = {
      lab: uk ? "Софія, Марта, кіт Шредінгер, реактор «Бімба-1» і 3 пульти" : "Sofiya, Marta, Schrödinger Cat, Bimba-1 Core & 3 Consoles",
      wing: uk ? "Кабінет Валерії Воронової, «Столова №1», сало, мандарини й казан" : "Valeria's NKVD Office, Stolovaya Kitchen, Salo, Tangerines & Cauldron",
      catacombs: uk ? "Котельня Клави, рентген-джаз, Блакитна Примара та сувої 1775 р." : "Klava's Boiler Speakeasy, X-Ray Gramophone, 1775 Ghost & Scrolls",
      courtyard: uk ? "Даша, проф. Остап, старшина Чумак, ковзанка та Кедрова баня" : "Darya, Prof. Ostap, Chumak, Skating Pond & Walkable Cedar Banya",
      town: uk ? "Червоний 3D-трамвай, кафе «Морозиво» та кінозал із ретро-фільмом" : "Moving 3D Streetcar, Café 'Morozhenoye' & Velvet Cinema Hall",
      river: uk ? "Літня річка Чусова, човен, вінки та стрибок через 3D-ватру Купала!" : "Chusovaya River Pier, Floating Wreaths & Jumpable 3D Kupala Bonfire!"
    };

    Object.values(window.WorldZones3D.ZONE_META).forEach((zm) => {
      const card = document.createElement("div");
      card.className = `zone-card ${state.zone === zm.id ? "current" : ""}`;
      card.innerHTML = `<h3>${uk ? zm.nameUk : zm.nameEn}</h3><p>${zoneDescriptions[zm.id]}</p>`;
      card.addEventListener("click", () => {
        document.getElementById("map-modal").classList.add("hidden");
        closeVNToRoam();
        loadZone3D(zm.id);
      });
      grid.appendChild(card);
    });

    const mGrid = document.getElementById("milestone-grid");
    mGrid.innerHTML = "";
    const milestones = [
      { wk: 4, scene: "milestone_oct_zubov", zone: "lab", uk: "Жовтень 1943: Перевірка ген. Зубова", en: "Oct 1943: Gen. Zubov's Inspection" },
      { wk: 8, scene: "milestone_nov_parade", zone: "town", uk: "Листопад 1943: Святковий парад у місті", en: "Nov 1943: Zarechny-404 Holiday Parade" },
      { wk: 12, scene: "festival_ukr_christmas", zone: "wing", uk: "Грудень/Січень: Святвечір і 12 страв (CG)", en: "Dec/Jan: Sviatyi Vechir Christmas Supper (CG)" },
      { wk: 16, scene: "__krutov_3d__", zone: "lab", uk: "Січень 1944: 3D-оборона від саботажу Крутова!", en: "Jan 1944: 3D Defense Against Krutov's Sabotage!" },
      { wk: 20, scene: "festival_maslianytsia", zone: "town", uk: "Лютий/Весна: Масниця та переїзд на річку", en: "Feb/Spring: Maslianytsia & Summer River Transfer" },
      { wk: 28, scene: "festival_ivana_kupala", zone: "river", uk: "Липень 1944: Ніч на Івана Купала (7 фіналів!)", en: "July 1944: Ivana Kupala Grand Finale (7 Endings!)" }
    ];
    milestones.forEach((ms) => {
      const card = document.createElement("div");
      card.className = "zone-card";
      card.innerHTML = `<h3>${uk ? ms.uk : ms.en}</h3><p>${uk ? `Тиждень ${ms.wk}/28` : `Week ${ms.wk}/28`}</p>`;
      card.addEventListener("click", () => {
        document.getElementById("map-modal").classList.add("hidden");
        state.week = Math.max(state.week, ms.wk);
        if (ms.scene === "__krutov_3d__") {
          state.flags.krutovSabotageActive = true;
          closeVNToRoam();
          loadZone3D("lab");
          showToast(uk ? "🚨 Полагодьте 3 червоні пульти в 3D-залі!" : "🚨 Repair the 3 flashing red consoles in the 3D Hall!", "#ff4d4d");
        } else {
          loadZone3D(ms.zone);
          startVNScene(ms.scene);
        }
      });
      mGrid.appendChild(card);
    });

    document.getElementById("map-modal").classList.remove("hidden");
  }

  function saveSlot(slotId, label) {
    const payload = {
      savedAt: new Date().toLocaleString(),
      label: label || `${weekLabel(state.week)} • ${state.zone.toUpperCase()}`,
      state: JSON.parse(JSON.stringify(state))
    };
    localStorage.setItem(storagePrefix() + "save_" + slotId, JSON.stringify(payload));
  }

  function openSaveModal() {
    const uk = isUk();
    const grid = document.getElementById("save-slots-grid");
    grid.innerHTML = "";
    const slots = ["slot1", "slot2", "slot3", "slot4", "cp_winter", "cp_summer"];
    slots.forEach((sid, idx) => {
      const raw = localStorage.getItem(storagePrefix() + "save_" + sid);
      const parsed = raw ? JSON.parse(raw) : null;
      const isCp = sid.startsWith("cp_");
      const card = document.createElement("div");
      card.className = "save-card";
      card.innerHTML = `
        <strong style="color:#ffd166">${isCp ? "📌 " + sid.toUpperCase() : (uk ? `Слот #${idx + 1}` : `Slot #${idx + 1}`)}</strong>
        <p style="font-size:12px;color:#b8b0a2;margin:6px 0;">${parsed ? `${parsed.label}<br><small>${parsed.savedAt}</small>` : (uk ? "Порожньо" : "Empty")}</p>
        <div style="display:flex;gap:6px;">
          ${!isCp ? `<button class="qt-btn" data-save="${sid}">${uk ? "💾 Зберегти" : "💾 Save"}</button>` : ""}
          ${parsed ? `<button class="qt-btn" data-load="${sid}">${uk ? "📂 Завантажити" : "📂 Load"}</button>` : ""}
        </div>
      `;
      grid.appendChild(card);
    });
    grid.querySelectorAll("[data-save]").forEach((b) =>
      b.addEventListener("click", () => {
        saveSlot(b.dataset.save);
        showToast(uk ? "💾 3D-гру збережено!" : "💾 3D Progress Saved!", "#2ed573");
        openSaveModal();
      })
    );
    grid.querySelectorAll("[data-load]").forEach((b) =>
      b.addEventListener("click", () => {
        const raw = localStorage.getItem(storagePrefix() + "save_" + b.dataset.load);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        state = Object.assign(defaultState(), parsed.state);
        document.getElementById("save-modal").classList.add("hidden");
        el.titleScreen.classList.add("hidden");
        el.hud3d.classList.remove("hidden");
        loadZone3D(state.zone || "lab");
        if (state.mode === "vn" && state.sceneId && !state.sceneId.startsWith("__")) {
          startVNScene(state.sceneId);
        } else {
          closeVNToRoam();
        }
      })
    );
    document.getElementById("save-modal").classList.remove("hidden");
  }

  function openGalleryModal() {
    const content = document.getElementById("gallery-content");
    content.innerHTML = "";
    [...Object.keys(window.CG_CATALOG), ...Object.keys(window.ITEMS_CATALOG)].forEach((k) => {
      const meta = window.CG_CATALOG[k] ? getCgMeta(k) : getItemMeta(k);
      const card = document.createElement("div");
      card.className = "gal-card";
      card.innerHTML = `
        <img src="${meta.img}" alt="${meta.title}" />
        <strong style="color:#ffd166;font-size:13px;">${meta.title}</strong>
        <p style="font-size:11.5px;color:#b8b0a2;margin-top:4px;">${meta.desc}</p>
      `;
      card.querySelector("img").addEventListener("click", () => {
        document.getElementById("lightbox-img").src = meta.img;
        document.getElementById("lightbox-modal").classList.remove("hidden");
      });
      content.appendChild(card);
    });
    document.getElementById("gallery-modal").classList.remove("hidden");
  }

  function openCodexModal() {
    const content = document.getElementById("codex-content");
    content.innerHTML = "";
    Object.keys(window.HISTORICAL_NOTES || {}).forEach((nid) => {
      const n =
        isUk() && window.HISTORICAL_NOTES_UK && window.HISTORICAL_NOTES_UK[nid]
          ? window.HISTORICAL_NOTES_UK[nid]
          : window.HISTORICAL_NOTES[nid];
      const card = document.createElement("div");
      card.className = "gal-card";
      card.innerHTML = `
        <div style="font-size:11px;color:#38d9f5;font-weight:700;">${n.era || "1932–1944"}</div>
        <strong style="color:#ffd166;font-size:14px;">${n.title}</strong>
        <p style="font-size:12px;color:#ddd6c8;margin-top:6px;line-height:1.45;">${n.body}</p>
      `;
      content.appendChild(card);
    });
    document.getElementById("codex-modal").classList.remove("hidden");
  }

  // =========================================================================
  // INPUT CONTROLS (WASD/ARROWS + MOUSE DRAG / POINTER LOCK + HOTKEYS)
  // =========================================================================
  const keys = {};
  let isDraggingLook = false;
  let lastMouseX = 0;
  let lastMouseY = 0;

  window.addEventListener("keydown", (e) => {
    if (document.activeElement === el.callsignInput) return;
    const code = e.code;
    keys[code] = true;

    if (state.mode === "vn") {
      if (code === "Space" || code === "Enter") {
        e.preventDefault();
        advanceVNClick();
      } else if (code.startsWith("Digit")) {
        const idx = parseInt(code.replace("Digit", ""), 10) - 1;
        if (activeChoiceButtons[idx] && !el.choiceOverlay.classList.contains("hidden")) {
          activeChoiceButtons[idx].click();
        }
      } else if (code === "Escape") {
        closeVNToRoam();
      }
      return;
    }

    if (state.mode !== "roam") return;

    if (code === "Space") {
      e.preventDefault();
      if (player.onGround) {
        player.vy = 7.4;
        player.onGround = false;
      }
    } else if (code === "KeyE") {
      if (nearestInteractable) triggerInteractable(nearestInteractable);
    } else if (code === "KeyV") {
      state.thirdPerson = !state.thirdPerson;
      updateHUD();
    } else if (code === "KeyF") {
      state.lanternOn = !state.lanternOn;
      player.lantern.intensity = state.lanternOn ? 3.2 : 0;
      updateHUD();
    } else if (code === "KeyM") {
      const m = document.getElementById("map-modal");
      if (m.classList.contains("hidden")) openMapModal();
      else m.classList.add("hidden");
    } else if (code === "KeyL") {
      applyLanguage(isUk() ? "en" : "uk");
    }
  });

  window.addEventListener("keyup", (e) => {
    keys[e.code] = false;
  });

  el.canvas.addEventListener("mousedown", (e) => {
    if (state.mode !== "roam") return;
    isDraggingLook = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
  });
  window.addEventListener("mouseup", () => {
    isDraggingLook = false;
  });
  window.addEventListener("mousemove", (e) => {
    if (state.mode !== "roam") return;
    if (document.pointerLockElement === el.canvas) {
      player.yaw -= e.movementX * 0.0026;
      player.pitch = clamp(player.pitch - e.movementY * 0.0022, -0.55, 0.72);
    } else if (isDraggingLook) {
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      player.yaw -= dx * 0.0045;
      player.pitch = clamp(player.pitch - dy * 0.0035, -0.55, 0.72);
    }
  });
  el.canvas.addEventListener("dblclick", () => {
    if (state.mode === "roam" && el.canvas.requestPointerLock) {
      el.canvas.requestPointerLock();
    }
  });

  // =========================================================================
  // MAIN 60-FPS 3D GAME & PHYSICS LOOP
  // =========================================================================
  const clock = new THREE.Clock();

  function collidesAt(nx, nz) {
    if (!activeZoneCtx) return false;
    const b = activeZoneCtx.bounds;
    if (nx < b.minX || nx > b.maxX || nz < b.minZ || nz > b.maxZ) return true;
    for (const c of activeZoneCtx.colliders) {
      if (nx > c.minX && nx < c.maxX && nz > c.minZ && nz < c.maxZ) return true;
    }
    return false;
  }

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    if (activeZoneCtx) {
      activeZoneCtx.animators.forEach((fn) => fn(elapsed, dt));
    }

    // Mode 1: Live Orbiting 3D Login Portal Camera
    if (state.mode === "portal") {
      player.mesh.visible = true;
      player.mesh.position.set(0, 0, 3.2);
      player.mesh.rotation.y = Math.sin(elapsed * 0.6) * 0.35;
      const camR = 10.5;
      camera.position.set(Math.sin(elapsed * 0.24) * camR, 4.3, Math.cos(elapsed * 0.24) * camR - 1.0);
      camera.lookAt(0, 2.3, -1.2);
      renderer.render(scene3d, camera);
      return;
    }

    // Mode 2: VN Dialogue Camera (gentle cinematic drift over current 3D scene)
    if (state.mode === "vn") {
      player.mesh.visible = false;
      camera.position.set(
        player.pos.x + Math.sin(elapsed * 0.35) * 0.45,
        player.pos.y + 1.75,
        player.pos.z + 2.4
      );
      camera.lookAt(player.pos.x, player.pos.y + 1.55, player.pos.z - 3.5);
      renderer.render(scene3d, camera);
      return;
    }

    // Mode 3: Active 3D First/Third-Person Exploration!
    if (keys["KeyQ"]) player.yaw += 1.95 * dt;
    if (keys["KeyC"]) player.yaw -= 1.95 * dt;
    if (keys["ArrowLeft"] && !keys["KeyA"]) player.yaw += 1.85 * dt;
    if (keys["ArrowRight"] && !keys["KeyD"]) player.yaw -= 1.85 * dt;

    let moveForward = 0;
    let moveRight = 0;
    if (keys["KeyW"] || keys["ArrowUp"]) moveForward += 1;
    if (keys["KeyS"] || keys["ArrowDown"]) moveForward -= 1;
    if (keys["KeyD"]) moveRight += 1;
    if (keys["KeyA"]) moveRight -= 1;

    const speed = (keys["ShiftLeft"] || keys["ShiftRight"] ? 8.2 : 5.4) * dt;
    let isMoving = false;

    if (moveForward !== 0 || moveRight !== 0) {
      isMoving = true;
      const len = Math.hypot(moveForward, moveRight);
      const nf = moveForward / len;
      const nr = moveRight / len;
      const forwardX = -Math.sin(player.yaw);
      const forwardZ = -Math.cos(player.yaw);
      const rightX = Math.cos(player.yaw);
      const rightZ = -Math.sin(player.yaw);

      const dx = (forwardX * nf + rightX * nr) * speed;
      const dz = (forwardZ * nf + rightZ * nr) * speed;

      if (!collidesAt(player.pos.x + dx, player.pos.z)) player.pos.x += dx;
      if (!collidesAt(player.pos.x, player.pos.z + dz)) player.pos.z += dz;
    }

    // Jump & Gravity Physics
    player.pos.y += player.vy * dt;
    if (player.pos.y > 0) {
      player.vy -= 18.5 * dt;
      player.onGround = false;
    } else {
      player.pos.y = 0;
      player.vy = 0;
      player.onGround = true;
    }

    // Detect Physical 3D Jump Over the Ivana Kupala Bonfire!
    if (activeZoneCtx && activeZoneCtx.kupalaBonfirePos && player.pos.y > 0.48) {
      const fp = activeZoneCtx.kupalaBonfirePos;
      const distFire = Math.hypot(player.pos.x - fp.x, player.pos.z - fp.z);
      if (distFire < 1.95 && !state.flags.kupalaFireJumpCooldown) {
        state.flags.kupalaFireJumpCooldown = true;
        setTimeout(() => {
          state.flags.kupalaFireJumpCooldown = false;
        }, 2500);
        flashScreen("rgba(255, 190, 50, 0.72)");
        if (!state.flags.kupalaFireJumped) {
          state.flags.kupalaFireJumped = true;
          unlockNote("kupala_maslianytsia");
          applyEffects({
            rubles: 20,
            bimba: 8,
            affection: state.companion ? { [state.companion]: 15 } : { valeria: 5, sofiya: 5, darya: 5, marta: 5, klava: 5 }
          });
          showToast(
            isUk()
              ? "🔥 ЛЕГЕНДАРНИЙ СТРИБОК ЧЕРЕЗ КУПАЛЬСЬКУ ВАТРУ! Відкриваємо фінал!"
              : "🔥 LEGENDARY JUMP OVER THE IVANA KUPALA BONFIRE! Launching Midsummer Finale!",
            "#ffd166"
          );
          setTimeout(() => startVNScene("festival_ivana_kupala"), 850);
        } else {
          showToast(isUk() ? "🔥 Чистий стрибок через Купальське полум'я!" : "🔥 Clean leap over the Kupala flames!", "#ffd166");
        }
      }
    }

    // Update 3D Bolbochan Model & Walking Animation
    player.mesh.visible = state.thirdPerson;
    player.mesh.position.copy(player.pos);
    player.mesh.rotation.y = player.yaw + Math.PI;
    const parts = player.mesh.userData.parts;
    if (parts) {
      if (isMoving) {
        const swing = Math.sin(elapsed * 11) * 0.52;
        parts.leftLeg.rotation.x = swing;
        parts.rightLeg.rotation.x = -swing;
        parts.leftArm.rotation.x = -swing * 0.45;
        parts.rightArm.rotation.x = swing * 0.45;
      } else {
        parts.leftLeg.rotation.x = 0;
        parts.rightLeg.rotation.x = 0;
        parts.leftArm.rotation.x = 0;
        parts.rightArm.rotation.x = 0;
      }
    }

    // Update Following 3D Companion AI!
    if (companionObj.mesh) {
      const targetX = player.pos.x + Math.cos(player.yaw) * 1.35 + Math.sin(player.yaw) * 1.1;
      const targetZ = player.pos.z - Math.sin(player.yaw) * 1.35 + Math.cos(player.yaw) * 1.1;
      const dx = targetX - companionObj.mesh.position.x;
      const dz = targetZ - companionObj.mesh.position.z;
      const d = Math.hypot(dx, dz);
      const cParts = companionObj.mesh.userData.parts;
      if (d > 0.25) {
        companionObj.mesh.position.x += dx * Math.min(1, dt * 4.5);
        companionObj.mesh.position.z += dz * Math.min(1, dt * 4.5);
        companionObj.mesh.rotation.y = Math.atan2(dx, dz);
        if (cParts && d > 0.4) {
          const cSwing = Math.sin(elapsed * 10.5) * 0.48;
          cParts.leftLeg.rotation.x = cSwing;
          cParts.rightLeg.rotation.x = -cSwing;
        }
      } else if (cParts) {
        cParts.leftLeg.rotation.x = 0;
        cParts.rightLeg.rotation.x = 0;
      }
      companionObj.mesh.position.y = player.pos.y * 0.85;
    }

    // Camera Placement (3rd-Person Over-Shoulder vs 1st-Person Eye Level)
    if (state.thirdPerson) {
      const dist = 4.1;
      const camX = player.pos.x + Math.sin(player.yaw) * dist;
      const camZ = player.pos.z + Math.cos(player.yaw) * dist;
      const camY = player.pos.y + 2.35 + player.pitch * 2.2;
      camera.position.set(camX, Math.max(0.6, camY), camZ);
      camera.lookAt(player.pos.x, player.pos.y + 1.55, player.pos.z);
    } else {
      camera.position.set(player.pos.x, player.pos.y + 1.66, player.pos.z);
      const lookX = player.pos.x - Math.sin(player.yaw) * Math.cos(player.pitch) * 6;
      const lookY = player.pos.y + 1.66 + Math.sin(player.pitch) * 6;
      const lookZ = player.pos.z - Math.cos(player.yaw) * Math.cos(player.pitch) * 6;
      camera.lookAt(lookX, lookY, lookZ);
    }

    // Find Nearest 3D Interactable within Radius
    nearestInteractable = null;
    let bestDist = Infinity;
    if (activeZoneCtx) {
      for (const it of activeZoneCtx.interactables) {
        if (it.charId && it.charId === state.companion) continue;
        const d = Math.hypot(player.pos.x - it.pos.x, player.pos.z - it.pos.z);
        if (d <= it.radius && d < bestDist) {
          bestDist = d;
          nearestInteractable = it;
        }
      }
    }

    if (nearestInteractable) {
      el.interactPrompt.textContent = isUk() ? nearestInteractable.promptUk : nearestInteractable.promptEn;
      el.interactPrompt.classList.remove("hidden");
    } else {
      el.interactPrompt.classList.add("hidden");
    }

    renderer.render(scene3d, camera);
  }

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // =========================================================================
  // UI BUTTON WIRING & INITIALIZATION
  // =========================================================================
  document.getElementById("btn-lang-uk").addEventListener("click", () => applyLanguage("uk"));
  document.getElementById("btn-lang-en").addEventListener("click", () => applyLanguage("en"));
  document.getElementById("btn-lang-hud").addEventListener("click", () => applyLanguage(isUk() ? "en" : "uk"));

  document.getElementById("btn-stamp-login").addEventListener("click", () => {
    const val = (el.callsignInput.value || "Bolbochan_3D").trim();
    localStorage.setItem(CALLSIGN_KEY, val);
    window.audio && window.audio.init();
    window.audio && window.audio.sfxStamp();
    refreshPortalStats();
    showToast(isUk() ? `🔏 Перепустку видано: ${val}` : `🔏 3D Clearance Stamped: ${val}`, "#ffd166");
  });

  document.getElementById("btn-new-game").addEventListener("click", () => {
    window.audio && window.audio.init();
    state = defaultState();
    loadZone3D("lab");
    startVNScene("prologue_start");
  });

  document.getElementById("btn-free-roam").addEventListener("click", () => {
    window.audio && window.audio.init();
    state = defaultState();
    state.mode = "roam";
    loadZone3D("lab");
    closeVNToRoam();
    showToast(
      isUk()
        ? "🧊 Ласкаво просимо у 3D Об'єкт-404! Підійдіть до персонажів чи пультів [E] або натисніть [M] для Карти!"
        : "🧊 Welcome to 3D Object-404! Walk up to characters/consoles [E] or press [M] for the 6-Zone Map!",
      "#38d9f5"
    );
  });

  document.getElementById("btn-continue").addEventListener("click", () => {
    window.audio && window.audio.init();
    const raw = localStorage.getItem(storagePrefix() + "save_slot1");
    if (raw) {
      state = Object.assign(defaultState(), JSON.parse(raw).state);
      loadZone3D(state.zone || "lab");
      closeVNToRoam();
    } else {
      openSaveModal();
    }
  });

  document.getElementById("btn-open-gallery").addEventListener("click", openGalleryModal);
  document.getElementById("btn-gallery-hud").addEventListener("click", openGalleryModal);
  document.getElementById("btn-open-load").addEventListener("click", openSaveModal);
  document.getElementById("btn-save-menu").addEventListener("click", openSaveModal);
  document.getElementById("btn-open-codex").addEventListener("click", openCodexModal);
  document.getElementById("btn-notes").addEventListener("click", openCodexModal);

  document.getElementById("btn-camera-view").addEventListener("click", () => {
    state.thirdPerson = !state.thirdPerson;
    updateHUD();
  });
  document.getElementById("btn-lantern").addEventListener("click", () => {
    state.lanternOn = !state.lanternOn;
    player.lantern.intensity = state.lanternOn ? 3.2 : 0;
    updateHUD();
  });
  document.getElementById("btn-map").addEventListener("click", openMapModal);
  document.getElementById("btn-open-map-2").addEventListener("click", openMapModal);
  document.getElementById("btn-next-milestone").addEventListener("click", triggerNextSeasonalMilestone);

  document.getElementById("btn-hearts").addEventListener("click", () => {
    el.affDrawer.classList.toggle("hidden");
  });
  document.getElementById("btn-close-hearts").addEventListener("click", () => {
    el.affDrawer.classList.add("hidden");
  });
  document.getElementById("btn-next-track").addEventListener("click", () => {
    if (!window.audio) return;
    window.audio.cycleNextTrack();
    document.getElementById("btn-audio").textContent = tUI("hudAudioOn");
    showToast(`🎵 ${window.audio.getCurrentTrackTitle(window.LANG)}`, "#38d9f5");
  });
  document.getElementById("btn-audio").addEventListener("click", () => {
    if (!window.audio) return;
    const on = window.audio.toggle();
    document.getElementById("btn-audio").textContent = on ? tUI("hudAudioOn") : tUI("hudAudioOff");
    if (on) showToast(`🎵 ${window.audio.getCurrentTrackTitle(window.LANG)}`, "#38d9f5");
  });
  el.titleScreen.addEventListener("click", (e) => {
    if (e.target.closest("#btn-new-game") || e.target.closest("#btn-free-roam") || e.target.closest("#btn-continue")) return;
    if (window.audio && window.audio.enabled && !window.audio.schedulerTimer && state.mode === "portal") {
      window.audio.playMood("summer");
    }
  });

  el.interactPrompt.addEventListener("click", () => {
    if (nearestInteractable) triggerInteractable(nearestInteractable);
  });
  document.getElementById("tbtn-act").addEventListener("click", () => {
    if (nearestInteractable) triggerInteractable(nearestInteractable);
  });
  document.getElementById("tbtn-jump").addEventListener("click", () => {
    if (player.onGround) {
      player.vy = 7.4;
      player.onGround = false;
    }
  });

  el.dialogueBox.addEventListener("click", advanceVNClick);
  el.vnOverlay.addEventListener("click", (e) => {
    if (e.target === el.vnOverlay) advanceVNClick();
  });
  document.getElementById("btn-vn-skip-scene").addEventListener("click", (e) => {
    e.stopPropagation();
    closeVNToRoam();
  });
  document.getElementById("btn-vn-history").addEventListener("click", (e) => {
    e.stopPropagation();
    const hc = document.getElementById("history-content");
    hc.innerHTML = historyLog
      .slice(-30)
      .map((h) => `<div style="padding:8px;background:rgba(255,255,255,0.04);border-radius:8px;"><strong style="color:#ffd166">${h.speaker}:</strong> ${h.text}</div>`)
      .join("");
    document.getElementById("history-modal").classList.remove("hidden");
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.close).classList.add("hidden");
    });
  });
  document.getElementById("lightbox-modal").addEventListener("click", () => {
    document.getElementById("lightbox-modal").classList.add("hidden");
  });
  document.getElementById("btn-ending-roam").addEventListener("click", () => {
    document.getElementById("ending-modal").classList.add("hidden");
    closeVNToRoam();
  });
  document.getElementById("btn-ending-title").addEventListener("click", () => {
    document.getElementById("ending-modal").classList.add("hidden");
    el.vnOverlay.classList.add("hidden");
    el.hud3d.classList.add("hidden");
    el.titleScreen.classList.remove("hidden");
    state.mode = "portal";
    loadZone3D("lab");
  });

  // Boot into Live 3D Orbiting Login Portal!
  el.callsignInput.value = getCallsign();
  loadZone3D("lab");
  applyLanguage(window.LANG);
  animate();
})();
