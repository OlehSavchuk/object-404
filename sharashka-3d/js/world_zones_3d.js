// 6 Walkable 3D Zones, Animated Props, Portals & Physical 3D Quests for OBJECT-404 3D
// Zones: lab, wing, catacombs, courtyard, town, river

(function () {
  const THREE = window.THREE;

  const ZONE_META = {
    lab: {
      id: "lab",
      nameEn: "Monastery Isotope Hall 'Bimba-1'",
      nameUk: "Монастирська зала ізотопів «Бімба-1»",
      music: "lab",
      sky: 0x10131e,
      fogColor: 0x121726,
      fogDensity: 0.022,
      ambient: [0x6e85a8, 0.85],
      spawn: [0, 0, 11.5],
      yaw: 0
    },
    wing: {
      id: "wing",
      nameEn: "NKVD Office & Stolovaya Kitchen Wing",
      nameUk: "Кабінет НКВС, «Столова №1» і пекарня",
      music: "comedy",
      sky: 0x1b1618,
      fogColor: 0x1f191b,
      fogDensity: 0.02,
      ambient: [0xffe4c4, 0.92],
      spawn: [0, 0, 10.5],
      yaw: 0
    },
    catacombs: {
      id: "catacombs",
      nameEn: "Boiler Speakeasy & 1775 Church Catacombs",
      nameUk: "Підпільна котельня та церковні катакомби 1775 р.",
      music: "mystery",
      sky: 0x070910,
      fogColor: 0x090d16,
      fogDensity: 0.042,
      ambient: [0x3b5270, 0.52],
      spawn: [0, 0, 13.5],
      yaw: 0
    },
    courtyard: {
      id: "courtyard",
      nameEn: "Monastery Courtyard, Barracks & Cedar Banya",
      nameUk: "Подвір'я монастиря, барак і кедрова баня",
      music: "lab",
      sky: 0x1c2738,
      fogColor: 0x243247,
      fogDensity: 0.018,
      ambient: [0xbfd6f2, 0.95],
      spawn: [0, 0, -11.5],
      yaw: Math.PI
    },
    town: {
      id: "town",
      nameEn: "Closed Town 'Zarechny-404' (Tram, Café & Cinema)",
      nameUk: "Закрите місто «Зарічний-404» (Трамвай, Кафе, Кіно)",
      music: "comedy",
      sky: 0x1a2234,
      fogColor: 0x222b40,
      fogDensity: 0.015,
      ambient: [0xdce4f7, 0.95],
      spawn: [0, 0, 16.5],
      yaw: 0
    },
    river: {
      id: "river",
      nameEn: "Chusovaya Summer River & Ivana Kupala Bank",
      nameUk: "Літня річка Чусова та Купальська ватра",
      music: "summer",
      sky: 0x6ab7e8,
      fogColor: 0x89c8ee,
      fogDensity: 0.011,
      ambient: [0xfff4d8, 1.15],
      spawn: [0, 0, 12.5],
      yaw: 0
    }
  };

  function makeFloatingMarker(labelUk, labelEn, colorHex = "#ffd166") {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 112;
    const ctx = c.getContext("2d");
    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(2.5, 0.55, 1);
    sp.renderOrder = 12;

    sp.userData.refreshLang = () => {
      const text = window.LANG === "uk" ? labelUk : labelEn;
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = "rgba(10, 12, 20, 0.84)";
      ctx.strokeStyle = colorHex;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(14, 14, c.width - 28, c.height - 28, 20);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = colorHex;
      ctx.font = "bold 26px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(text, c.width / 2, 66);
      tex.needsUpdate = true;
    };
    sp.userData.refreshLang();
    return sp;
  }

  function addPortalDoor(ctx, opts) {
    const { x, y = 0, z, rotY = 0, targetZone, labelUk, labelEn, color = 0x38d9f5 } = opts;
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;

    const frameMat = new THREE.MeshStandardMaterial({ color: 0x3d332a, roughness: 0.7 });
    const glowMat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0.52
    });

    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.5, 3.5, 0.32), frameMat);
    frame.position.y = 1.75;
    const portalPane = new THREE.Mesh(new THREE.BoxGeometry(1.9, 3.0, 0.38), glowMat);
    portalPane.position.y = 1.6;
    g.add(frame, portalPane);

    const marker = makeFloatingMarker(`🚪 ${labelUk}`, `🚪 ${labelEn}`, "#70f2ff");
    marker.position.set(0, 3.9, 0);
    g.add(marker);
    ctx.langSprites.push(marker);

    ctx.group.add(g);
    ctx.interactables.push({
      id: `portal_${targetZone}_${x}_${z}`,
      type: "portal",
      targetZone,
      mesh: g,
      pos: new THREE.Vector3(x, 1.2, z),
      radius: 2.7,
      promptUk: `[E] Перейти: ${labelUk}`,
      promptEn: `[E] Enter: ${labelEn}`
    });
    ctx.animators.push((t) => {
      portalPane.material.emissiveIntensity = 0.5 + Math.sin(t * 3.0) * 0.22;
    });
  }

  function addNPC(ctx, charId, x, z, rotY = 0, extra = {}) {
    const npc = window.ModelFactory3D.buildCharacter3D(charId);
    npc.position.set(x, extra.y || 0, z);
    npc.rotation.y = rotY;
    ctx.group.add(npc);
    ctx.npcs[charId] = npc;

    const metaEn = window.CHARACTERS[charId];
    const metaUk = (window.CHARACTERS_UK && window.CHARACTERS_UK[charId]) || metaEn;

    ctx.interactables.push({
      id: `npc_${charId}`,
      type: "npc",
      charId,
      mesh: npc,
      pos: new THREE.Vector3(x, (extra.y || 0) + 1.3, z),
      radius: 2.8,
      promptUk: `[E] Поговорити: ${metaUk.shortName}`,
      promptEn: `[E] Talk to ${metaEn.shortName}`
    });

    ctx.animators.push((t) => {
      const parts = npc.userData.parts;
      if (parts && parts.headGroup) {
        parts.headGroup.position.y = 1.64 + Math.sin(t * 2.1 + x) * 0.025;
        parts.rightArm.rotation.z = Math.sin(t * 1.6 + z) * 0.05;
      }
    });
    return npc;
  }

  function addBoxWall(ctx, x, y, z, w, h, d, mat, collide = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    ctx.group.add(m);
    if (collide) {
      ctx.colliders.push({
        minX: x - w / 2 - 0.35,
        maxX: x + w / 2 + 0.35,
        minZ: z - d / 2 - 0.35,
        maxZ: z + d / 2 + 0.35
      });
    }
    return m;
  }

  // =========================================================================
  // ZONE 1: MONASTERY ISOTOPE HALL "BIMBA-1" (lab)
  // =========================================================================
  function buildLabZone(ctx, state) {
    const PT = window.ProcTextures;
    const stoneMat = new THREE.MeshStandardMaterial({ map: PT.stoneWall(6, 3), roughness: 0.85 });
    const floorMat = new THREE.MeshStandardMaterial({ map: PT.stoneWall(8, 8), color: 0x8f96a3, roughness: 0.72 });

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 32), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    ctx.group.add(floor);

    ctx.bounds = { minX: -13.5, maxX: 13.5, minZ: -14.5, maxZ: 14.5 };

    // Perimeter Monastery Nave Walls
    addBoxWall(ctx, 0, 5, -15, 30, 10, 1, stoneMat, false);
    addBoxWall(ctx, 0, 5, 15, 30, 10, 1, stoneMat, false);
    addBoxWall(ctx, -14.5, 5, 0, 1, 10, 30, stoneMat, false);
    addBoxWall(ctx, 14.5, 5, 0, 1, 10, 30, stoneMat, false);

    // Gothic Stone Pillars & Vault Ribs
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x3b3d4a, roughness: 0.75 });
    for (const z of [-9, -3, 3, 9]) {
      for (const x of [-9.5, 9.5]) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.75, 9.6, 12), pillarMat);
        col.position.set(x, 4.8, z);
        ctx.group.add(col);
        ctx.colliders.push({ minX: x - 1.0, maxX: x + 1.0, minZ: z - 1.0, maxZ: z + 1.0 });
      }
      // Overhead Vault Rib Arch
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(9.5, 0.22, 8, 24, Math.PI),
        pillarMat
      );
      arch.position.set(0, 7.2, z);
      ctx.group.add(arch);
    }

    // Stained-Glass Lancet Windows along North Altar Wall
    for (const x of [-6, 0, 6]) {
      const winMat = new THREE.MeshBasicMaterial({
        color: x === 0 ? 0x38d9f5 : 0xffb347
      });
      const win = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 5.4), winMat);
      win.position.set(x, 5.4, -14.42);
      ctx.group.add(win);
    }

    // Centerpiece Cylindrical Cherenkov Reactor "BIMBA-1"
    const reactor = window.ModelFactory3D.buildBimbaReactor3D();
    reactor.position.set(0, 0, -1.5);
    ctx.group.add(reactor);
    ctx.colliders.push({ minX: -2.6, maxX: 2.6, minZ: -4.1, maxZ: 1.1 });

    const reactorMarker = makeFloatingMarker("☢️ Реактор «БІМБА-1»", "☢️ Reactor 'BIMBA-1'", "#38d9f5");
    reactorMarker.position.set(0, 6.2, -1.5);
    ctx.group.add(reactorMarker);
    ctx.langSprites.push(reactorMarker);

    ctx.interactables.push({
      id: "bimba_core_inspect",
      type: "action",
      actionKey: "inspect_bimba",
      pos: new THREE.Vector3(0, 1.5, 1.5),
      radius: 3.6,
      promptUk: "[E] Оглянути серцевину «Бімби-1» та фазовий ключ Кравчука",
      promptEn: "[E] Inspect 'Bimba-1' Core & Kravchuk Phase-Key"
    });

    ctx.animators.push((t) => {
      const [r1, r2] = reactor.userData.animRings;
      r1.rotation.z = t * 0.65;
      r2.rotation.z = -t * 0.85;
      reactor.userData.glowLight.intensity = 3.8 + Math.sin(t * 3.2) * 0.65;
    });

    // Kravchuk Physics Chalkboard
    const board = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 2.6),
      new THREE.MeshBasicMaterial({ map: PT.chalkboard() })
    );
    board.position.set(-5.8, 2.7, -14.38);
    ctx.group.add(board);
    ctx.interactables.push({
      id: "kravchuk_board",
      type: "action",
      actionKey: "inspect_chalkboard",
      pos: new THREE.Vector3(-5.8, 1.5, -12.8),
      radius: 3.0,
      promptUk: "[E] Розшифрувати київські поліноми Михайла Кравчука",
      promptEn: "[E] Study Mykhailo Kravchuk's Kyiv Polynomial Chalkboard"
    });

    // 3 Interactive Reactor Tuning / Sabotage-Defense Consoles!
    const consoleSpecs = [
      { idx: 0, x: -4.8, z: -1.5, rotY: Math.PI / 2, uk: "Пульт А (Резонанс Кравчука)", en: "Console A (Kravchuk Resonance)" },
      { idx: 1, x: 4.8, z: -1.5, rotY: -Math.PI / 2, uk: "Пульт Б (Важка вода Черенкова)", en: "Console B (Cherenkov Heavy Water)" },
      { idx: 2, x: 0, z: -6.5, rotY: 0, uk: "Пульт В (Стержні сповільнювача)", en: "Console C (Moderator Control Rods)" }
    ];

    ctx.consoles = [];
    consoleSpecs.forEach((cs) => {
      const cg = new THREE.Group();
      cg.position.set(cs.x, 0, cs.z);
      cg.rotation.y = cs.rotY;

      const desk = new THREE.Mesh(
        new THREE.BoxGeometry(1.7, 1.15, 0.95),
        new THREE.MeshStandardMaterial({ color: 0x2d3640, metalness: 0.5, roughness: 0.5 })
      );
      desk.position.y = 0.575;

      const tuned = !!(state.flags && state.flags[`console_tuned_${cs.idx}`]);
      const sabotaged = !!(state.flags && state.flags.krutovSabotageActive && !state.flags[`sabotage_fixed_${cs.idx}`]);

      const lampColor = sabotaged ? 0xff3b30 : tuned ? 0x2ed573 : 0xffbe0b;
      const lampMat = new THREE.MeshStandardMaterial({
        color: lampColor,
        emissive: lampColor,
        emissiveIntensity: 1.1
      });
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), lampMat);
      lamp.position.set(0, 1.32, 0);

      const lever = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 0.45, 8),
        new THREE.MeshStandardMaterial({ color: 0xd8b26e, metalness: 0.8 })
      );
      lever.position.set(0.45, 1.25, 0.15);
      lever.rotation.x = tuned && !sabotaged ? -0.45 : 0.45;

      cg.add(desk, lamp, lever);
      ctx.group.add(cg);
      ctx.colliders.push({ minX: cs.x - 1.0, maxX: cs.x + 1.0, minZ: cs.z - 0.8, maxZ: cs.z + 0.8 });

      const marker = makeFloatingMarker(
        sabotaged ? `🚨 САБОТАЖ! ${cs.uk}` : `🎛️ ${cs.uk}`,
        sabotaged ? `🚨 SABOTAGE! ${cs.en}` : `🎛️ ${cs.en}`,
        sabotaged ? "#ff4d4d" : tuned ? "#2ed573" : "#ffd166"
      );
      marker.position.set(0, 2.05, 0);
      cg.add(marker);
      ctx.langSprites.push(marker);

      ctx.consoles.push({ idx: cs.idx, group: cg, lampMat, lever, marker, spec: cs });
      ctx.interactables.push({
        id: `reactor_console_${cs.idx}`,
        type: "console",
        consoleIdx: cs.idx,
        pos: new THREE.Vector3(cs.x, 1.1, cs.z),
        radius: 2.5,
        promptUk: `[E] Перемкнути: ${cs.uk}`,
        promptEn: `[E] Calibrate / Repair: ${cs.en}`
      });
    });

    // Marta's Raised High-Voltage Choir Platform & Animated Tesla Coils
    const platform = addBoxWall(
      ctx,
      8.5,
      0.25,
      -9.2,
      5.2,
      0.5,
      4.4,
      new THREE.MeshStandardMaterial({ color: 0x3a3248, roughness: 0.7 }),
      false
    );
    void platform;

    const coilMat = new THREE.MeshStandardMaterial({ color: 0xb87333, metalness: 0.8, roughness: 0.25 });
    const coilL = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.35, 2.4, 14), coilMat);
    coilL.position.set(6.8, 1.7, -10.4);
    const coilR = coilL.clone();
    coilR.position.set(10.2, 1.7, -10.4);
    const arcBar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 3.4, 8),
      new THREE.MeshBasicMaterial({ color: 0xb388ff })
    );
    arcBar.rotation.z = Math.PI / 2;
    arcBar.position.set(8.5, 2.6, -10.4);
    ctx.group.add(coilL, coilR, arcBar);

    ctx.animators.push((t) => {
      arcBar.position.y = 2.0 + ((t * 1.4) % 1.1);
      arcBar.scale.x = 0.85 + Math.sin(t * 25) * 0.18;
    });

    // Sofiya's Radiochemistry Bench
    addBoxWall(
      ctx,
      -7.8,
      0.52,
      -7.8,
      3.4,
      1.04,
      1.2,
      new THREE.MeshStandardMaterial({ color: 0x4e3b31, roughness: 0.75 }),
      true
    );

    // NPCs in Isotope Hall
    addNPC(ctx, "sofiya", -6.2, -6.4, 0.4);
    addNPC(ctx, "marta", 8.5, -8.2, -0.45, { y: 0.5 });

    // If Week >= 15 or Krutov Sabotage active, Academician Krutov appears in the hall!
    if (state.week >= 15 || (state.flags && state.flags.krutovSabotageActive)) {
      addNPC(ctx, "krutov", 3.6, 5.2, -2.4);
    }

    // Roaming 3D Orange Monastery Cat ("Comrade Schrödinger")
    const cat = window.ModelFactory3D.buildCat3D();
    ctx.group.add(cat);
    const catInteract = {
      id: "schrodinger_cat",
      type: "action",
      actionKey: "pet_cat",
      pos: new THREE.Vector3(2, 0.4, 4),
      radius: 2.3,
      promptUk: "[E] Погладити кота «Товариша Шредінгера» 🐈",
      promptEn: "[E] Pet 'Comrade Schrödinger' the Lab Cat 🐈"
    };
    ctx.interactables.push(catInteract);
    ctx.animators.push((t) => {
      const cx = Math.sin(t * 0.55) * 5.2;
      const cz = 4.8 + Math.cos(t * 1.1) * 2.4;
      cat.position.set(cx, 0, cz);
      cat.rotation.y = Math.atan2(Math.cos(t * 0.55) * 5.2 * 0.55, -Math.sin(t * 1.1) * 2.4 * 1.1);
      cat.userData.tail.rotation.z = Math.sin(t * 6) * 0.35;
      catInteract.pos.set(cx, 0.5, cz);
    });

    // Zone Portals
    addPortalDoor(ctx, {
      x: -13.8,
      z: 2.5,
      rotY: Math.PI / 2,
      targetZone: "wing",
      labelUk: "Кабінет НКВС і «Столова №1»",
      labelEn: "NKVD Office & Stolovaya Kitchen",
      color: 0xffb347
    });
    addPortalDoor(ctx, {
      x: 13.8,
      z: 2.5,
      rotY: -Math.PI / 2,
      targetZone: "catacombs",
      labelUk: "Котельня Клави та Катакомби 1775",
      labelEn: "Boiler Speakeasy & 1775 Catacombs",
      color: 0x38d9f5
    });
    addPortalDoor(ctx, {
      x: 0,
      z: 14.3,
      rotY: Math.PI,
      targetZone: "courtyard",
      labelUk: "Подвір'я монастиря та Кедрова баня",
      labelEn: "Monastery Courtyard & Cedar Banya",
      color: 0x90e0ef
    });
  }

  // =========================================================================
  // ZONE 2: NKVD OFFICE & STOLOVAYA KITCHEN WING (wing)
  // =========================================================================
  function buildWingZone(ctx, state) {
    const PT = window.ProcTextures;
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(26, 26),
      new THREE.MeshStandardMaterial({ map: PT.checkerTiles(10, 10), roughness: 0.65 })
    );
    floor.rotation.x = -Math.PI / 2;
    ctx.group.add(floor);

    ctx.bounds = { minX: -11.8, maxX: 11.8, minZ: -11.8, maxZ: 11.8 };
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x463a38, roughness: 0.8 });
    addBoxWall(ctx, 0, 4, -12.3, 26, 8, 0.8, wallMat, false);
    addBoxWall(ctx, 0, 4, 12.3, 26, 8, 0.8, wallMat, false);
    addBoxWall(ctx, -12.3, 4, 0, 0.8, 8, 26, wallMat, false);
    addBoxWall(ctx, 12.3, 4, 0, 0.8, 8, 26, wallMat, false);

    // Dividing Partition with Open Central Archway between Office (North) & Stolovaya/Kitchen (South)
    addBoxWall(ctx, -7.2, 3.5, -1.5, 9.6, 7, 0.6, wallMat, true);
    addBoxWall(ctx, 7.2, 3.5, -1.5, 9.6, 7, 0.6, wallMat, true);

    // --- NORTH HALF: Major Voronova's NKVD Office ---
    const carpet = new THREE.Mesh(
      new THREE.PlaneGeometry(9, 8.5),
      new THREE.MeshStandardMaterial({ color: 0x7c1d26, roughness: 0.9 })
    );
    carpet.rotation.x = -Math.PI / 2;
    carpet.position.set(0, 0.02, -6.8);
    ctx.group.add(carpet);

    // Mahogany Desk, Green Banker Lamp & Brass Samovar
    addBoxWall(
      ctx,
      0,
      0.55,
      -8.5,
      3.4,
      1.1,
      1.4,
      new THREE.MeshStandardMaterial({ color: 0x4a2518, roughness: 0.45 }),
      true
    );
    const lampShade = new THREE.Mesh(
      new THREE.ConeGeometry(0.28, 0.25, 12),
      new THREE.MeshStandardMaterial({ color: 0x1f7a4c, emissive: 0x165b38, emissiveIntensity: 0.9 })
    );
    lampShade.position.set(-1.0, 1.38, -8.3);
    const officeLight = new THREE.PointLight(0xffcf87, 2.2, 14);
    officeLight.position.set(0, 3.4, -7.5);
    ctx.group.add(lampShade, officeLight);

    // Brass Samovar
    const samovar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.16, 0.62, 14),
      new THREE.MeshStandardMaterial({ color: 0xd8a84e, metalness: 0.85, roughness: 0.2 })
    );
    samovar.position.set(1.15, 1.4, -8.3);
    ctx.group.add(samovar);

    addNPC(ctx, "valeria", 0, -6.6, 0);

    // Soviet Poster in Stolovaya
    const poster = new THREE.Mesh(
      new THREE.PlaneGeometry(2.0, 2.8),
      new THREE.MeshBasicMaterial({ map: PT.sovietPoster("СТОЛОВА №1", "БОРЩ І ВАРЕНИКИ!") })
    );
    poster.position.set(-11.8, 3.1, 4.5);
    poster.rotation.y = Math.PI / 2;
    ctx.group.add(poster);

    // --- SOUTH HALF: Stolovaya Tables, Relics (Salo & Tangerines) & Steaming Kitchen Cauldron ---
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b442a, roughness: 0.7 });
    addBoxWall(ctx, -5.5, 0.48, 4.2, 3.2, 0.96, 1.5, woodMat, true);
    addBoxWall(ctx, -5.5, 0.48, 8.2, 3.2, 0.96, 1.5, woodMat, true);

    // Relic 1: Ukrainian Salo & Garlic Platter on Table 1
    const saloPlatter = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.16, 0.45),
      new THREE.MeshStandardMaterial({ color: 0xf7f1e8, roughness: 0.5 })
    );
    saloPlatter.position.set(-5.5, 1.05, 4.2);
    ctx.group.add(saloPlatter);
    ctx.interactables.push({
      id: "relic_salo",
      type: "relic",
      itemKey: "salo",
      pos: new THREE.Vector3(-5.5, 1.1, 4.2),
      radius: 2.3,
      promptUk: "[E] Скуштувати полтавське сало з часником і житнім хлібом 🥓",
      promptEn: "[E] Inspect Poltava Salo, Garlic & Monastery Rye 🥓"
    });

    // Relic 2: Contraband Abkhazian Tangerines Crate on Table 2
    const orangeCrate = new THREE.Group();
    orangeCrate.position.set(-5.5, 1.05, 8.2);
    const boxM = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.28, 0.5), woodMat);
    orangeCrate.add(boxM);
    for (let i = 0; i < 6; i++) {
      const org = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 10, 10),
        new THREE.MeshStandardMaterial({ color: 0xff7b00, roughness: 0.4 })
      );
      org.position.set(-0.18 + (i % 3) * 0.18, 0.18, -0.09 + Math.floor(i / 3) * 0.18);
      orangeCrate.add(org);
    }
    ctx.group.add(orangeCrate);
    ctx.interactables.push({
      id: "relic_oranges",
      type: "relic",
      itemKey: "oranges",
      pos: new THREE.Vector3(-5.5, 1.1, 8.2),
      radius: 2.3,
      promptUk: "[E] Оглянути контрабандні абхазькі мандарини 🍊",
      promptEn: "[E] Inspect Contraband Abkhazian Tangerines 🍊"
    });

    // Brick Bread Oven & Steaming Copper Borscht/Varenyky Cauldron (East Side)
    addBoxWall(
      ctx,
      8.8,
      1.6,
      5.2,
      3.2,
      3.2,
      3.6,
      new THREE.MeshStandardMaterial({ color: 0x7c3626, roughness: 0.85 }),
      true
    );
    const ovenGlow = new THREE.PointLight(0xff6b2b, 2.6, 12);
    ovenGlow.position.set(7.0, 1.4, 5.2);
    ctx.group.add(ovenGlow);

    const cauldron = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.78, 1.25, 18),
      new THREE.MeshStandardMaterial({ color: 0xb86b35, metalness: 0.72, roughness: 0.3 })
    );
    cauldron.position.set(4.8, 0.65, 5.2);
    const soupTop = new THREE.Mesh(
      new THREE.CircleGeometry(0.88, 16),
      new THREE.MeshStandardMaterial({ color: 0xa41623, emissive: 0x4a0810 })
    );
    soupTop.rotation.x = -Math.PI / 2;
    soupTop.position.set(4.8, 1.26, 5.2);
    ctx.group.add(cauldron, soupTop);
    ctx.colliders.push({ minX: 3.7, maxX: 5.9, minZ: 4.1, maxZ: 6.3 });

    const cauldronMarker = makeFloatingMarker("🍲 Казан борщу й вареників", "🍲 Borscht & Varenyky Cauldron", "#ff9f43");
    cauldronMarker.position.set(4.8, 2.35, 5.2);
    ctx.group.add(cauldronMarker);
    ctx.langSprites.push(cauldronMarker);

    ctx.interactables.push({
      id: "kitchen_cauldron",
      type: "action",
      actionKey: "kitchen_cauldron",
      pos: new THREE.Vector3(4.8, 1.2, 5.2),
      radius: 2.6,
      promptUk: "[E] Кинути зібрані мішки в казан / Допомогти на кухні",
      promptEn: "[E] Toss Gathered Sacks into Cauldron / Kitchen Story Quest"
    });

    // 5 Collectible 3D Potato & Flour Sacks for the Physical Kitchen Quest!
    const sackCoords = [
      [1.8, 2.0],
      [8.2, 9.5],
      [2.2, 9.8],
      [-1.8, 6.2],
      [7.8, 1.2]
    ];
    sackCoords.forEach(([sx, sz], idx) => {
      if (state.flags && state.flags[`sack_collected_${idx}`]) return;
      const sack = new THREE.Mesh(
        new THREE.SphereGeometry(0.38, 10, 10),
        new THREE.MeshStandardMaterial({ color: 0xc2a378, roughness: 0.95 })
      );
      sack.scale.set(1.0, 1.25, 0.85);
      sack.position.set(sx, 0.42, sz);
      ctx.group.add(sack);

      ctx.interactables.push({
        id: `kitchen_sack_${idx}`,
        type: "sack",
        sackIdx: idx,
        mesh: sack,
        pos: new THREE.Vector3(sx, 0.5, sz),
        radius: 2.1,
        promptUk: `[E] Підібрати мішок картоплі/борошна (${idx + 1}/5) 🥔`,
        promptEn: `[E] Pick Up Potato / Varenyky Flour Sack (${idx + 1}/5) 🥔`
      });
    });

    // Portals
    addPortalDoor(ctx, {
      x: 11.7,
      z: 10.2,
      rotY: -Math.PI / 2,
      targetZone: "lab",
      labelUk: "Зала реактора «Бімба-1»",
      labelEn: "Bimba-1 Isotope Hall",
      color: 0x38d9f5
    });
    addPortalDoor(ctx, {
      x: 0,
      z: 11.8,
      rotY: Math.PI,
      targetZone: "courtyard",
      labelUk: "Подвір'я та Кедрова баня",
      labelEn: "Monastery Courtyard & Banya",
      color: 0x90e0ef
    });
  }

  // =========================================================================
  // ZONE 3: BOILER SPEAKEASY & 1775 HAUNTED CATACOMBS (catacombs)
  // =========================================================================
  function buildCatacombsZone(ctx, state) {
    const PT = window.ProcTextures;
    const cryptMat = new THREE.MeshStandardMaterial({ map: PT.catacombStone(6, 4), roughness: 0.9 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(28, 34), cryptMat);
    floor.rotation.x = -Math.PI / 2;
    ctx.group.add(floor);

    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(28, 34), cryptMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 5.4;
    ctx.group.add(ceiling);

    ctx.bounds = { minX: -12.5, maxX: 12.5, minZ: -15.5, maxZ: 15.5 };
    addBoxWall(ctx, 0, 2.7, -16, 28, 5.4, 0.8, cryptMat, false);
    addBoxWall(ctx, 0, 2.7, 16, 28, 5.4, 0.8, cryptMat, false);
    addBoxWall(ctx, -13, 2.7, 0, 0.8, 5.4, 34, cryptMat, false);
    addBoxWall(ctx, 13, 2.7, 0, 0.8, 5.4, 34, cryptMat, false);

    // Crypt Arch Partition separating South Boiler Speakeasy from North 1775 Catacombs
    addBoxWall(ctx, -7.5, 2.7, 3.0, 10, 5.4, 1.0, cryptMat, true);
    addBoxWall(ctx, 7.5, 2.7, 3.0, 10, 5.4, 1.0, cryptMat, true);

    // --- SOUTH CHAMBER: Klava's Boiler Speakeasy & X-Ray Bone-Music Gramophone ---
    const furnace = new THREE.Mesh(
      new THREE.CylinderGeometry(1.3, 1.45, 3.4, 16),
      new THREE.MeshStandardMaterial({ color: 0x2a2528, metalness: 0.65, roughness: 0.5 })
    );
    furnace.position.set(-8.5, 1.7, 10.5);
    const furnaceLight = new THREE.PointLight(0xff6b2b, 3.0, 14);
    furnaceLight.position.set(-7.0, 1.8, 10.5);
    ctx.group.add(furnace, furnaceLight);
    ctx.colliders.push({ minX: -10.2, maxX: -6.8, minZ: 8.8, maxZ: 12.2 });

    addNPC(ctx, "klava", -4.2, 9.6, 0.55);

    // 3D Bone-Music Gramophone with Spinning Translucent Blue Skull X-Ray Disc!
    const gramoTable = addBoxWall(
      ctx,
      5.5,
      0.52,
      10.2,
      1.8,
      1.04,
      1.4,
      new THREE.MeshStandardMaterial({ color: 0x523624 }),
      true
    );
    void gramoTable;
    const xrayDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.48, 24),
      new THREE.MeshBasicMaterial({ map: PT.xrayRecord(), transparent: true, side: THREE.DoubleSide })
    );
    xrayDisc.rotation.x = -Math.PI / 2;
    xrayDisc.position.set(5.5, 1.08, 10.2);
    const horn = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 0.75, 14, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xd8a84e, metalness: 0.85, roughness: 0.25, side: THREE.DoubleSide })
    );
    horn.position.set(5.5, 1.55, 9.95);
    horn.rotation.x = Math.PI / 3;
    ctx.group.add(xrayDisc, horn);

    ctx.animators.push((t) => {
      xrayDisc.rotation.z = t * 2.6;
    });

    ctx.interactables.push({
      id: "bone_gramophone",
      type: "relic",
      itemKey: "ribs",
      pos: new THREE.Vector3(5.5, 1.2, 10.2),
      radius: 2.5,
      promptUk: "[E] Увімкнути джаз «на ребрах» (рентген-платівка) 🎷",
      promptEn: "[E] Spin X-Ray 'Bone Music' Jazz Gramophone 🎷"
    });

    // --- NORTH LABYRINTH: 1775 Zaporozhian Cossack Church Catacombs ---
    for (const [px, pz] of [[-5.5, -3], [5.5, -3], [-5.5, -9.5], [5.5, -9.5]]) {
      addBoxWall(ctx, px, 2.7, pz, 1.8, 5.4, 1.8, cryptMat, true);
      // Glowing Radon Crystal Clusters
      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.35, 0),
        new THREE.MeshStandardMaterial({ color: 0x38d9f5, emissive: 0x0fbcf9, emissiveIntensity: 1.4 })
      );
      crystal.position.set(px + (px < 0 ? 1.1 : -1.1), 0.55, pz);
      ctx.group.add(crystal);
    }

    const radonLight = new THREE.PointLight(0x38d9f5, 2.0, 16);
    radonLight.position.set(0, 2.5, -8.5);
    ctx.group.add(radonLight);

    // 1775 Cossack Carved Stone Wall Tablet
    const tablet = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 2.2),
      new THREE.MeshBasicMaterial({ map: PT.cossackInscription() })
    );
    tablet.position.set(0, 2.3, -15.45);
    ctx.group.add(tablet);

    ctx.interactables.push({
      id: "cossack_tablet_1775",
      type: "action",
      actionKey: "inspect_cossack_1775",
      pos: new THREE.Vector3(0, 1.4, -13.8),
      radius: 3.0,
      promptUk: "[E] Прочитати козацький напис 1775 р. (після руйнування Січі)",
      promptEn: "[E] Read 1775 Zaporozhian Cossack Prisoner Inscription"
    });

    // Drifting Translucent Blue Phantom Ghost of 1775!
    const ghost = window.ModelFactory3D.buildGhost3D();
    ctx.group.add(ghost);
    const ghostInteract = {
      id: "catacombs_ghost",
      type: "action",
      actionKey: "catacombs_story",
      pos: new THREE.Vector3(0, 1.3, -7.5),
      radius: 3.2,
      promptUk: "[E] Наблизитися до Блакитної Примари катакомб (Сюжет катакомб) 👻",
      promptEn: "[E] Approach the 1775 Blue Phantom (Catacombs Story Arc) 👻"
    };
    ctx.interactables.push(ghostInteract);
    ctx.animators.push((t) => {
      const gx = Math.sin(t * 0.7) * 3.6;
      const gz = -7.8 + Math.cos(t * 0.45) * 2.5;
      ghost.position.set(gx, 0.25 + Math.sin(t * 2.2) * 0.18, gz);
      ghost.rotation.y = -t * 0.6;
      ghostInteract.pos.set(gx, 1.3, gz);
    });

    // 4 Collectible 1775 Cossack / Samizdat Scrolls hidden in Crypt Alcoves
    const scrollSpots = [
      [-10.2, -1.5],
      [10.2, -2.0],
      [-10.4, -12.5],
      [10.4, -12.5]
    ];
    scrollSpots.forEach(([sx, sz], idx) => {
      if (state.flags && state.flags[`scroll_collected_${idx}`]) return;
      const sc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.12, 0.62, 12),
        new THREE.MeshStandardMaterial({ color: 0xf5e6c8, emissive: 0x38d9f5, emissiveIntensity: 0.45 })
      );
      sc.rotation.z = Math.PI / 2;
      sc.position.set(sx, 0.65, sz);
      ctx.group.add(sc);
      ctx.animators.push((t) => {
        sc.position.y = 0.65 + Math.sin(t * 3 + idx) * 0.1;
        sc.rotation.y = t * 1.2;
      });
      ctx.interactables.push({
        id: `cossack_scroll_${idx}`,
        type: "scroll",
        scrollIdx: idx,
        mesh: sc,
        pos: new THREE.Vector3(sx, 0.7, sz),
        radius: 2.3,
        promptUk: `[E] Зібрати козацький сувій 1775 р. (${idx + 1}/4) 📜`,
        promptEn: `[E] Collect 1775 Cossack Crypt Scroll (${idx + 1}/4) 📜`
      });
    });

    // Portal back to Lab
    addPortalDoor(ctx, {
      x: 0,
      z: 15.2,
      rotY: Math.PI,
      targetZone: "lab",
      labelUk: "Сходи до зали «Бімба-1»",
      labelEn: "Stairs up to Bimba-1 Hall",
      color: 0x38d9f5
    });
  }

  // =========================================================================
  // ZONE 4: SNOWY COURTYARD, BARRACKS STOVE & CEDAR STEAM BANYA (courtyard)
  // =========================================================================
  function buildCourtyardZone(ctx, state) {
    const PT = window.ProcTextures;
    const isSummer = state.week >= 21;
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(38, 38),
      new THREE.MeshStandardMaterial({
        map: isSummer ? PT.summerGrass(10, 10) : PT.snowGround(10, 10),
        roughness: 0.9
      })
    );
    ground.rotation.x = -Math.PI / 2;
    ctx.group.add(ground);

    ctx.bounds = { minX: -17.5, maxX: 17.5, minZ: -17.5, maxZ: 17.5 };
    const wallMat = new THREE.MeshStandardMaterial({ map: PT.stoneWall(8, 2), roughness: 0.85 });
    addBoxWall(ctx, 0, 2.6, -18, 38, 5.2, 0.9, wallMat, false);
    addBoxWall(ctx, 0, 2.6, 18, 38, 5.2, 0.9, wallMat, false);
    addBoxWall(ctx, -18, 2.6, 0, 0.9, 5.2, 38, wallMat, false);
    addBoxWall(ctx, 18, 2.6, 0, 0.9, 5.2, 38, wallMat, false);

    // 312th Battalion Iron Brazier ("Burzhuyka") & Dissident Circle
    const brazier = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.55, 1.05, 14),
      new THREE.MeshStandardMaterial({ color: 0x2a2627, emissive: 0x7a2208, emissiveIntensity: 0.7 })
    );
    brazier.position.set(-5.8, 0.52, -2.0);
    const fireLight = new THREE.PointLight(0xff7b29, 2.8, 15);
    fireLight.position.set(-5.8, 1.6, -2.0);
    ctx.group.add(brazier, fireLight);
    ctx.colliders.push({ minX: -6.7, maxX: -4.9, minZ: -2.9, maxZ: -1.1 });

    addNPC(ctx, "darya", -3.4, -1.5, -1.2);
    addNPC(ctx, "ostap", -7.8, -0.6, 1.1);
    addNPC(ctx, "taras", -6.2, -4.4, 0.15);

    // Frozen Skating Pond / Pine Overlook (West-South Corner) — Free Park Date Spot!
    const pondMat = new THREE.MeshStandardMaterial({
      color: isSummer ? 0x2ec4b6 : 0xa8dadc,
      roughness: isSummer ? 0.25 : 0.12,
      metalness: 0.35
    });
    const pond = new THREE.Mesh(new THREE.CircleGeometry(4.2, 24), pondMat);
    pond.rotation.x = -Math.PI / 2;
    pond.position.set(-10.5, 0.03, 9.5);
    ctx.group.add(pond);

    const pondMarker = makeFloatingMarker(
      isSummer ? "🌲 Соснове плесо (Побачення)" : "⛸️ Ковзанка на ставку (Побачення)",
      isSummer ? "🌲 Pine Pond Overlook (Date Spot)" : "⛸️ Frozen Skating Pond (Date Spot)",
      "#90e0ef"
    );
    pondMarker.position.set(-10.5, 2.3, 9.5);
    ctx.group.add(pondMarker);
    ctx.langSprites.push(pondMarker);

    ctx.interactables.push({
      id: "date_spot_park",
      type: "date_venue",
      venueKey: "park",
      cost: 0,
      pos: new THREE.Vector3(-10.5, 1.0, 9.5),
      radius: 4.4,
      promptUk: "[E] Прогулянка / Ковзанка з супутницею (Безкоштовне побачення!)",
      promptEn: "[E] Skate / Stroll Here with Companion (Free Date!)"
    });

    // --- WALKABLE INTERIOR WOODEN CEDAR STEAM BANYA (East Side) ---
    const cedarMat = new THREE.MeshStandardMaterial({ map: PT.cedarWood(3, 3), roughness: 0.75 });
    // Cabin floor, back wall, side walls, roof (open West doorway at x=6.2, z=4.5)
    const banyaFloor = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.18, 7.6), cedarMat);
    banyaFloor.position.set(10.5, 0.09, 4.5);
    const banyaRoof = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.35, 8.2), cedarMat);
    banyaRoof.position.set(10.5, 3.85, 4.5);
    ctx.group.add(banyaFloor, banyaRoof);

    addBoxWall(ctx, 10.5, 1.9, 0.8, 8.2, 3.8, 0.35, cedarMat, true); // North wall
    addBoxWall(ctx, 10.5, 1.9, 8.2, 8.2, 3.8, 0.35, cedarMat, true); // South wall
    addBoxWall(ctx, 14.5, 1.9, 4.5, 0.35, 3.8, 7.6, cedarMat, true); // East wall
    addBoxWall(ctx, 6.5, 1.9, 2.0, 0.35, 3.8, 2.4, cedarMat, true); // Door left jamb
    addBoxWall(ctx, 6.5, 1.9, 7.0, 0.35, 3.8, 2.4, cedarMat, true); // Door right jamb

    const banyaSign = makeFloatingMarker("♨️ Кедрова парова баня", "♨️ Cedar Steam Banya", "#ffb703");
    banyaSign.position.set(6.4, 4.4, 4.5);
    ctx.group.add(banyaSign);
    ctx.langSprites.push(banyaSign);

    // Tiered Cedar Benches + Glowing Kamenka Stove Stones + Water Bucket!
    addBoxWall(ctx, 13.1, 0.55, 4.5, 1.8, 1.1, 6.2, cedarMat, true);
    const stove = addBoxWall(
      ctx,
      10.2,
      0.85,
      2.1,
      1.7,
      1.7,
      1.5,
      new THREE.MeshStandardMaterial({ color: 0x3b2f2f, roughness: 0.8 }),
      true
    );
    void stove;
    for (let i = 0; i < 7; i++) {
      const stone = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.22),
        new THREE.MeshStandardMaterial({ color: 0x4a2018, emissive: 0xff4500, emissiveIntensity: 0.95 })
      );
      stone.position.set(9.8 + (i % 3) * 0.36, 1.82, 1.9 + Math.floor(i / 3) * 0.34);
      ctx.group.add(stone);
    }
    const banyaLight = new THREE.PointLight(0xffae52, 2.2, 10);
    banyaLight.position.set(10.2, 3.1, 4.5);
    ctx.group.add(banyaLight);

    // Rising Steam Puffs inside Banya
    const steamPuffs = [];
    for (let i = 0; i < 8; i++) {
      const puff = new THREE.Mesh(
        new THREE.SphereGeometry(0.38, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18 })
      );
      puff.position.set(10.2 + (Math.random() - 0.5) * 1.2, 1.9 + i * 0.22, 2.1 + (Math.random() - 0.5) * 1.0);
      ctx.group.add(puff);
      steamPuffs.push(puff);
    }
    ctx.banyaSteamBoost = 0;
    ctx.animators.push((t, dt) => {
      if (ctx.banyaSteamBoost > 0) ctx.banyaSteamBoost = Math.max(0, ctx.banyaSteamBoost - dt * 0.4);
      steamPuffs.forEach((p, idx) => {
        p.position.y += dt * (0.45 + ctx.banyaSteamBoost * 1.4);
        if (p.position.y > 3.55) p.position.y = 1.85;
        p.material.opacity = 0.14 + ctx.banyaSteamBoost * 0.38 + Math.sin(t * 2 + idx) * 0.04;
        p.scale.setScalar(0.85 + (p.position.y - 1.8) * 0.45 + ctx.banyaSteamBoost * 0.5);
      });
    });

    ctx.interactables.push({
      id: "banya_stove_bucket",
      type: "banya_steam",
      pos: new THREE.Vector3(9.8, 1.2, 3.2),
      radius: 2.8,
      promptUk: "[E] Хлюпнути води на розпечене каміння / Сюжет чи побачення у бані ♨️",
      promptEn: "[E] Splash Water on Hot Stones / Banya Steam Quest or Date ♨️"
    });

    // Falling 3D Snowflakes (Autumn/Winter) or Floating Golden Pollen (Summer)
    const count = 180;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = Math.random() * 11 + 0.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 34;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pts = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        color: isSummer ? 0xffe680 : 0xffffff,
        size: isSummer ? 0.11 : 0.16,
        transparent: true,
        opacity: 0.8
      })
    );
    ctx.group.add(pts);
    ctx.animators.push((t, dt) => {
      const arr = geo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        arr[i * 3 + 1] -= dt * (isSummer ? 0.35 : 1.65);
        arr[i * 3] += Math.sin(t + i) * dt * 0.35;
        if (arr[i * 3 + 1] < 0.2) arr[i * 3 + 1] = 11.2;
      }
      geo.attributes.position.needsUpdate = true;
    });

    // Portals
    addPortalDoor(ctx, {
      x: 0,
      z: -17.2,
      rotY: 0,
      targetZone: "lab",
      labelUk: "Зала реактора «Бімба-1»",
      labelEn: "Bimba-1 Isotope Hall",
      color: 0x38d9f5
    });
    addPortalDoor(ctx, {
      x: -17.2,
      z: -6.5,
      rotY: Math.PI / 2,
      targetZone: "wing",
      labelUk: "«Столова №1» та Кабінет НКВС",
      labelEn: "Stolovaya Kitchen & NKVD Office",
      color: 0xffb347
    });
    addPortalDoor(ctx, {
      x: 0,
      z: 17.2,
      rotY: Math.PI,
      targetZone: "town",
      labelUk: "Закрите місто «Зарічний-404» 🚋",
      labelEn: "Closed Town 'Zarechny-404' 🚋",
      color: 0xff6b8b
    });
    addPortalDoor(ctx, {
      x: 17.2,
      z: -8.5,
      rotY: -Math.PI / 2,
      targetZone: "river",
      labelUk: "Річка Чусова та Купальський берег 🏞️",
      labelEn: "Chusovaya River & Ivana Kupala Bank 🏞️",
      color: 0x2ed573
    });
  }

  // =========================================================================
  // ZONE 5: CLOSED TOWN "ZARECHNY-404" — TRAM, CAFÉ & CINEMA (town)
  // =========================================================================
  function buildTownZone(ctx, state) {
    const PT = window.ProcTextures;
    const isSummer = state.week >= 21;
    const street = new THREE.Mesh(
      new THREE.PlaneGeometry(42, 42),
      new THREE.MeshStandardMaterial({
        map: isSummer ? PT.stoneWall(12, 12) : PT.snowGround(12, 12),
        roughness: 0.85
      })
    );
    street.rotation.x = -Math.PI / 2;
    ctx.group.add(street);

    ctx.bounds = { minX: -19.5, maxX: 19.5, minZ: -19.5, maxZ: 19.5 };

    // Central Tramway Rails along Z axis
    const railMat = new THREE.MeshStandardMaterial({ color: 0x56606b, metalness: 0.8, roughness: 0.3 });
    for (const rx of [-0.75, 0.75]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 38), railMat);
      rail.position.set(rx, 0.04, 0);
      ctx.group.add(rail);
    }

    // Animated 3D Crimson-and-Cream Soviet Electric Streetcar!
    const tram = new THREE.Group();
    const lowerBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 1.4, 6.4),
      new THREE.MeshStandardMaterial({ color: 0xb8292f, roughness: 0.45 })
    );
    lowerBody.position.y = 1.05;
    const upperBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.26, 1.15, 6.2),
      new THREE.MeshStandardMaterial({ color: 0xf4e8c8, roughness: 0.5 })
    );
    upperBody.position.y = 2.25;
    const headlamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xfff3b0 })
    );
    headlamp.position.set(0, 1.1, 3.25);
    tram.add(lowerBody, upperBody, headlamp);
    ctx.group.add(tram);

    const tramInteract = {
      id: "date_spot_town_tram",
      type: "date_venue",
      venueKey: "town",
      cost: 4,
      pos: new THREE.Vector3(0, 1.2, 0),
      radius: 4.5,
      promptUk: "[E] Покататися на червоному трамваї з супутницею (-4🎟️ Побачення)",
      promptEn: "[E] Ride Crimson Streetcar with Companion (-4🎟️ Town Date)"
    };
    ctx.interactables.push(tramInteract);

    ctx.animators.push((t) => {
      const tz = Math.sin(t * 0.38) * 11.5;
      tram.position.set(0, 0, tz);
      tramInteract.pos.set(0, 1.2, tz);
    });

    // Holiday Parade Arch & Atom Monument at North Square
    const paradeArch = new THREE.Mesh(
      new THREE.TorusGeometry(4.2, 0.32, 10, 24, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xc1121f, emissive: 0x4a0810 })
    );
    paradeArch.position.set(0, 0.2, -14.5);
    ctx.group.add(paradeArch);

    // --- EAST WALKABLE INTERIOR: CAFÉ "MOROZHENOYE" ---
    const cafeWall = new THREE.MeshStandardMaterial({ color: 0xe6ccb2, roughness: 0.7 });
    const cafeFloor = new THREE.Mesh(
      new THREE.BoxGeometry(9.5, 0.16, 11.0),
      new THREE.MeshStandardMaterial({ map: PT.checkerTiles(6, 6) })
    );
    cafeFloor.position.set(13.2, 0.08, -2.0);
    const cafeRoof = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.35, 11.4), cafeWall);
    cafeRoof.position.set(13.2, 4.1, -2.0);
    ctx.group.add(cafeFloor, cafeRoof);

    addBoxWall(ctx, 13.2, 2.0, -7.4, 9.5, 4.0, 0.35, cafeWall, true);
    addBoxWall(ctx, 13.2, 2.0, 3.4, 9.5, 4.0, 0.35, cafeWall, true);
    addBoxWall(ctx, 17.9, 2.0, -2.0, 0.35, 4.0, 11.0, cafeWall, true);
    addBoxWall(ctx, 8.5, 2.0, -5.6, 0.35, 4.0, 3.6, cafeWall, true);
    addBoxWall(ctx, 8.5, 2.0, 1.6, 0.35, 4.0, 3.6, cafeWall, true);

    const cafeLight = new THREE.PointLight(0xffd699, 2.5, 13);
    cafeLight.position.set(13.2, 3.4, -2.0);
    ctx.group.add(cafeLight);

    const cafeSign = makeFloatingMarker("☕ Кафе «Морозиво» (-8🎟️)", "☕ Café 'Morozhenoye' (-8🎟️)", "#ffd166");
    cafeSign.position.set(8.3, 4.65, -2.0);
    ctx.group.add(cafeSign);
    ctx.langSprites.push(cafeSign);

    // Marble Table with 3D Plombir Sundae Coupes & Éclairs
    const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf8f9fa, roughness: 0.25 });
    const cTable = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.1, 18), marbleMat);
    cTable.position.set(13.5, 0.92, -2.0);
    const cPed = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.35, 0.9, 12), railMat);
    cPed.position.set(13.5, 0.45, -2.0);
    const sundae = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xfff5e4 })
    );
    sundae.position.set(13.25, 1.1, -2.0);
    ctx.group.add(cTable, cPed, sundae);

    ctx.interactables.push({
      id: "date_spot_cafe",
      type: "date_venue",
      venueKey: "cafe",
      cost: 8,
      pos: new THREE.Vector3(13.5, 1.1, -2.0),
      radius: 3.2,
      promptUk: "[E] Замовити пломбір та еклери з супутницею (-8🎟️ Побачення у кафе)",
      promptEn: "[E] Share Plombir Sundaes & Éclairs with Companion (-8🎟️ Café Date)"
    });

    // --- WEST WALKABLE INTERIOR: DOM KULTURY VELVET CINEMA ---
    const cinWall = new THREE.MeshStandardMaterial({ color: 0x3b1f2b, roughness: 0.8 });
    const cinFloor = new THREE.Mesh(
      new THREE.BoxGeometry(10.5, 0.16, 13.0),
      new THREE.MeshStandardMaterial({ color: 0x591527, roughness: 0.95 })
    );
    cinFloor.position.set(-13.2, 0.08, -2.0);
    const cinRoof = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.35, 13.4), cinWall);
    cinRoof.position.set(-13.2, 4.5, -2.0);
    ctx.group.add(cinFloor, cinRoof);

    addBoxWall(ctx, -13.2, 2.2, -8.4, 10.5, 4.4, 0.35, cinWall, true);
    addBoxWall(ctx, -13.2, 2.2, 4.4, 10.5, 4.4, 0.35, cinWall, true);
    addBoxWall(ctx, -18.4, 2.2, -2.0, 0.35, 4.4, 13.0, cinWall, true);
    addBoxWall(ctx, -8.0, 2.2, -6.0, 0.35, 4.4, 4.6, cinWall, true);
    addBoxWall(ctx, -8.0, 2.2, 2.0, 0.35, 4.4, 4.6, cinWall, true);

    const cinSign = makeFloatingMarker("🎬 Кінозал Будинку культури (-6🎟️)", "🎬 Dom Kultury Velvet Cinema (-6🎟️)", "#ff6b8b");
    cinSign.position.set(-7.9, 5.0, -2.0);
    ctx.group.add(cinSign);
    ctx.langSprites.push(cinSign);

    // Velvet Cinema Rows
    const velvetMat = new THREE.MeshStandardMaterial({ color: 0x9e1b32, roughness: 0.85 });
    for (const rz of [-4.2, -1.8, 0.6]) {
      addBoxWall(ctx, -13.4, 0.45, rz, 5.6, 0.85, 0.8, velvetMat, true);
    }

    // Live Animated 1940s B&W Movie Screen!
    const movie = PT.createCinemaCanvas();
    const screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(6.6, 3.4),
      new THREE.MeshBasicMaterial({ map: movie.tex })
    );
    screenMesh.position.set(-13.4, 2.45, -8.15);
    ctx.group.add(screenMesh);

    ctx.animators.push((t) => {
      const c = movie.ctx;
      const w = movie.canvas.width;
      const h = movie.canvas.height;
      const flicker = 24 + Math.floor(Math.sin(t * 21) * 8);
      c.fillStyle = `rgb(${flicker},${flicker},${flicker + 4})`;
      c.fillRect(0, 0, w, h);
      // Stars & Animated 1940s Retro Rocket / Moon ("Kosmicheskiy Reys")
      c.fillStyle = "#e5e5e5";
      c.beginPath();
      c.arc(390, 88, 44, 0, Math.PI * 2);
      c.fill();
      const rx = ((t * 75) % (w + 120)) - 60;
      const ry = 155 + Math.sin(t * 2.4) * 28;
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.ellipse(rx, ry, 42, 14, -0.12, 0, Math.PI * 2);
      c.fill();
      c.font = "bold 20px serif";
      c.fillStyle = "rgba(255,255,255,0.75)";
      c.fillText("«КОСМІЧНИЙ РЕЙС • 1944»", 24, h - 24);
      movie.tex.needsUpdate = true;
    });

    ctx.interactables.push({
      id: "date_spot_cinema",
      type: "date_venue",
      venueKey: "cinema",
      cost: 6,
      pos: new THREE.Vector3(-13.4, 1.0, -0.5),
      radius: 3.8,
      promptUk: "[E] Дивитися кіно у 7-му ряду з супутницею (-6🎟️ Кінопобачення)",
      promptEn: "[E] Watch Silver-Screen Film in Row 7 with Companion (-6🎟️ Cinema Date)"
    });

    // Portals
    addPortalDoor(ctx, {
      x: 0,
      z: 19.0,
      rotY: Math.PI,
      targetZone: "courtyard",
      labelUk: "Брама монастиря Об'єкт-404",
      labelEn: "Object-404 Monastery Gate",
      color: 0x38d9f5
    });
    addPortalDoor(ctx, {
      x: 0,
      z: -19.0,
      rotY: 0,
      targetZone: "river",
      labelUk: "Стежка до річки Чусової та Івана Купала 🏞️",
      labelEn: "Trail to Chusovaya River & Ivana Kupala 🏞️",
      color: 0x2ed573
    });
  }

  // =========================================================================
  // ZONE 6: SUMMER CHUSOVAYA RIVER & IVANA KUPALA BONFIRE BANK (river)
  // =========================================================================
  function buildRiverZone(ctx, state) {
    const PT = window.ProcTextures;
    const kupalaNight = !!(state.flags && state.flags.kupalaNightMode) || state.week >= 28;

    if (kupalaNight) {
      ctx.scene.background = new THREE.Color(0x091124);
      ctx.scene.fog = new THREE.FogExp2(0x0b152c, 0.018);
      ctx.ambientLight.color.setHex(0x4c6699);
      ctx.ambientLight.intensity = 0.55;
    }

    // Meadow Bank (South) + Rippling Turquoise Chusovaya River (North)
    const bank = new THREE.Mesh(
      new THREE.PlaneGeometry(44, 26),
      new THREE.MeshStandardMaterial({ map: PT.summerGrass(10, 6), roughness: 0.9 })
    );
    bank.rotation.x = -Math.PI / 2;
    bank.position.set(0, 0, 5.0);
    ctx.group.add(bank);

    const waterMat = new THREE.MeshStandardMaterial({
      color: kupalaNight ? 0x114b6e : 0x1ca7ec,
      emissive: kupalaNight ? 0x09253a : 0x0a4f70,
      roughness: 0.18,
      metalness: 0.55
    });
    const water = new THREE.Mesh(new THREE.PlaneGeometry(44, 18, 24, 12), waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, -0.18, -15.5);
    ctx.group.add(water);

    ctx.bounds = { minX: -19.0, maxX: 19.0, minZ: -6.8, maxZ: 16.5 };

    // Wooden Swimming Pier & Rowboat extending onto River!
    const woodMat = new THREE.MeshStandardMaterial({ map: PT.cedarWood(2, 2), roughness: 0.75 });
    const pier = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.25, 8.5), woodMat);
    pier.position.set(-6.5, 0.22, -9.2);
    const rowboat = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 3.4), woodMat);
    rowboat.position.set(-4.0, -0.05, -11.5);
    ctx.group.add(pier, rowboat);

    const pierMarker = makeFloatingMarker("🚣 Пристань і човен (Літнє побачення)", "🚣 River Pier & Rowboat (Summer Date)", "#70f2ff");
    pierMarker.position.set(-6.5, 2.3, -6.8);
    ctx.group.add(pierMarker);
    ctx.langSprites.push(pierMarker);

    ctx.interactables.push({
      id: "date_spot_river",
      type: "date_venue",
      venueKey: "river",
      cost: 0,
      pos: new THREE.Vector3(-6.5, 0.9, -6.8),
      radius: 3.6,
      promptUk: "[E] Купання та прогулянка на човні з супутницею (Літнє побачення!)",
      promptEn: "[E] Swim & Rowboat Outing with Companion (Summer River Date!)"
    });

    // Birch & Pine Trees along Riverbank
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0xeaeaea, roughness: 0.7 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x2d6a4f, roughness: 0.85 });
    for (const [tx, tz] of [[-14, 2], [-15, 10], [14, 1], [15, 9], [-11, -4], [13, -4]]) {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 3.6, 8), trunkMat);
      trunk.position.set(tx, 1.8, tz);
      const crown = new THREE.Mesh(new THREE.ConeGeometry(1.7, 4.2, 10), leafMat);
      crown.position.set(tx, 4.6, tz);
      ctx.group.add(trunk, crown);
      ctx.colliders.push({ minX: tx - 0.6, maxX: tx + 0.6, minZ: tz - 0.6, maxZ: tz + 0.6 });
    }

    // Floating Candlelit Kupala Flower Wreaths (Vinky) on the River!
    const wreaths = [];
    for (let i = 0; i < 6; i++) {
      const wg = new THREE.Group();
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.09, 8, 16),
        new THREE.MeshStandardMaterial({ color: 0x52b788 })
      );
      ring.rotation.x = Math.PI / 2;
      const flame = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xffd166 })
      );
      flame.position.y = 0.14;
      wg.add(ring, flame);
      wg.position.set(-14 + i * 5.5, -0.1, -11.5 - (i % 2) * 2.4);
      ctx.group.add(wg);
      wreaths.push(wg);
    }

    ctx.animators.push((t) => {
      rowboat.position.y = -0.05 + Math.sin(t * 1.8) * 0.05;
      rowboat.rotation.z = Math.sin(t * 1.4) * 0.04;
      wreaths.forEach((w, idx) => {
        w.position.x += 0.015;
        if (w.position.x > 18) w.position.x = -18;
        w.position.y = -0.1 + Math.sin(t * 2.2 + idx) * 0.04;
      });
    });

    // --- ROARING 3D IVANA KUPALA BONFIRE (Jumpable with SPACE!) ---
    const firePos = new THREE.Vector3(5.5, 0, 1.5);
    const bonfireGroup = new THREE.Group();
    bonfireGroup.position.copy(firePos);

    for (let i = 0; i < 6; i++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 2.2, 8), woodMat);
      log.rotation.z = Math.PI / 2.6;
      log.rotation.y = (i * Math.PI) / 3;
      log.position.y = 0.35;
      bonfireGroup.add(log);
    }

    const outerFlame = new THREE.Mesh(
      new THREE.ConeGeometry(0.92, 2.4, 12),
      new THREE.MeshBasicMaterial({ color: 0xff5400, transparent: true, opacity: 0.82 })
    );
    outerFlame.position.y = 1.25;
    const innerFlame = new THREE.Mesh(
      new THREE.ConeGeometry(0.55, 1.85, 10),
      new THREE.MeshBasicMaterial({ color: 0xffd166 })
    );
    innerFlame.position.y = 1.05;
    const kupalaLight = new THREE.PointLight(0xff7b00, kupalaNight ? 4.8 : 2.6, 22);
    kupalaLight.position.y = 2.2;
    bonfireGroup.add(outerFlame, innerFlame, kupalaLight);
    ctx.group.add(bonfireGroup);

    const fireMarker = makeFloatingMarker(
      "🔥 Купальська ватра (Розбіжись і СТРИБНИ [Пробіл] через вогонь!)",
      "🔥 Ivana Kupala Bonfire (Sprint & JUMP [Space] Over the Fire!)",
      "#ff9f1c"
    );
    fireMarker.position.set(firePos.x, 3.6, firePos.z);
    ctx.group.add(fireMarker);
    ctx.langSprites.push(fireMarker);

    ctx.kupalaBonfirePos = firePos;

    ctx.animators.push((t) => {
      outerFlame.scale.y = 0.9 + Math.sin(t * 14) * 0.18;
      outerFlame.rotation.y = t * 2.5;
      innerFlame.scale.y = 0.92 + Math.cos(t * 18) * 0.16;
      kupalaLight.intensity = (kupalaNight ? 4.5 : 2.4) + Math.sin(t * 11) * 0.55;
    });

    // Day / Kupala Night Ritual Totem Switcher + Finale Trigger
    const totem = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 2.2, 10), woodMat);
    totem.position.set(0.5, 1.1, 4.5);
    ctx.group.add(totem);
    ctx.interactables.push({
      id: "kupala_totem",
      type: "action",
      actionKey: "toggle_kupala_night",
      pos: new THREE.Vector3(0.5, 1.2, 4.5),
      radius: 2.6,
      promptUk: kupalaNight
        ? "[E] Розпочати фінал Івана Купала / Перемкнути день-ніч 🔥"
        : "[E] Запалити ніч на Івана Купала (Зірки та вінки) 🌙",
      promptEn: kupalaNight
        ? "[E] Launch Ivana Kupala Finale / Toggle Day-Night 🔥"
        : "[E] Kindle Starry Ivana Kupala Night Mode 🌙"
    });

    // Portals
    addPortalDoor(ctx, {
      x: -14.5,
      z: 15.6,
      rotY: Math.PI,
      targetZone: "courtyard",
      labelUk: "Подвір'я монастиря та Баня",
      labelEn: "Monastery Courtyard & Banya",
      color: 0x38d9f5
    });
    addPortalDoor(ctx, {
      x: 14.5,
      z: 15.6,
      rotY: Math.PI,
      targetZone: "town",
      labelUk: "Закрите місто «Зарічний-404»",
      labelEn: "Closed Town 'Zarechny-404'",
      color: 0xff6b8b
    });
  }

  function buildZone(zoneId, scene, ambientLight, state) {
    const meta = ZONE_META[zoneId] || ZONE_META.lab;
    scene.background = new THREE.Color(meta.sky);
    scene.fog = new THREE.FogExp2(meta.fogColor, meta.fogDensity);
    ambientLight.color.setHex(meta.ambient[0]);
    ambientLight.intensity = meta.ambient[1];

    const ctx = {
      zoneId: meta.id,
      meta,
      scene,
      ambientLight,
      group: new THREE.Group(),
      colliders: [],
      interactables: [],
      animators: [],
      npcs: {},
      langSprites: [],
      bounds: { minX: -14, maxX: 14, minZ: -14, maxZ: 14 }
    };

    if (meta.id === "lab") buildLabZone(ctx, state);
    else if (meta.id === "wing") buildWingZone(ctx, state);
    else if (meta.id === "catacombs") buildCatacombsZone(ctx, state);
    else if (meta.id === "courtyard") buildCourtyardZone(ctx, state);
    else if (meta.id === "town") buildTownZone(ctx, state);
    else if (meta.id === "river") buildRiverZone(ctx, state);

    scene.add(ctx.group);
    return ctx;
  }

  window.WorldZones3D = {
    ZONE_META,
    buildZone,
    makeFloatingMarker
  };
})();
