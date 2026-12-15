// VYRIY: CHRONICLES OF KYIVAN RUS' — Procedural Stylized Valheim-PBR Textures & Materials
// Birch bark, oak zrub logs, golden thatch, Perun idol carvings, chainmail, vyshyvanka linen & Tryzub shield heraldry.

(function () {
  'use strict';

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h || w;
    return c;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function toTex(canvas, { repeatX = 1, repeatY = 1, isColor = true, aniso = 8, nearest = false } = {}) {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = aniso;
    if (nearest) {
      tex.magFilter = THREE.NearestFilter;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
    }
    if (isColor && THREE.SRGBColorSpace) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    tex.needsUpdate = true;
    return tex;
  }

  // 1.Terrain subtle painterly grain & grass/soil micro-detail (multiplies vertex colors cleanly!)
  function createTerrainDetailTexture(aniso) {
    const size = 256;
    const c = makeCanvas(size);
    const ctx = c.getContext('2d');
    const rng = mulberry32(98801);

    ctx.fillStyle = '#d8d8d2';
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 4200; i++) {
      const x = rng() * size;
      const y = rng() * size;
      const w = 2 + rng() * 6;
      const h = 4 + rng() * 11;
      const v = Math.floor(188 + rng() * 64);
      ctx.fillStyle = `rgb(${v},${Math.min(255, v + 4)},${Math.max(160, v - 8)})`;
      ctx.fillRect(x, y, w, h);
    }
    // Subtle blade strokes
    ctx.strokeStyle = 'rgba(255,255,245,0.22)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 900; i++) {
      const x = rng() * size;
      const y = rng() * size;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rng() - 0.5) * 4, y - 5 - rng() * 7);
      ctx.stroke();
    }
    return toTex(c, { repeatX: 48, repeatY: 48, aniso });
  }

  // 2. White Polissia Birch Bark (Береза)
  function createBirchBarkMaterial(aniso) {
    const c = makeCanvas(128, 256);
    const ctx = c.getContext('2d');
    const rng = mulberry32(1014);

    ctx.fillStyle = '#e7e2d5';
    ctx.fillRect(0, 0, 128, 256);

    for (let y = 0; y < 256; y += 2) {
      const shade = 218 + Math.floor(rng() * 26);
      ctx.fillStyle = `rgb(${shade},${shade - 4},${shade - 12})`;
      ctx.fillRect(0, y, 128, 2);
    }

    // Dark birch lenticel bands & mossy base patches
    for (let i = 0; i < 85; i++) {
      const x = rng() * 128;
      const y = rng() * 256;
      const w = 10 + rng() * 34;
      const h = 2 + rng() * 4.5;
      ctx.fillStyle = rng() < 0.3 ? '#23201c' : '#3d3730';
      ctx.fillRect(x, y, w, h);
      if (x + w > 128) ctx.fillRect(x - 128, y, w, h);
    }

    return new THREE.MeshStandardMaterial({
      map: toTex(c, { repeatX: 1, repeatY: 2, aniso }),
      roughness: 0.86,
      metalness: 0.02,
    });
  }

  // 3. Ancient Oak / Pine Bark (Дуб / Сосна)
  function createOakBarkMaterial(aniso, dark = false) {
    const c = makeCanvas(128, 256);
    const ctx = c.getContext('2d');
    const rng = mulberry32(dark ? 4402 : 2209);

    ctx.fillStyle = dark ? '#38291e' : '#58402c';
    ctx.fillRect(0, 0, 128, 256);

    for (let i = 0; i < 420; i++) {
      const x = rng() * 128;
      const y = rng() * 256;
      const w = 3 + rng() * 7;
      const h = 14 + rng() * 38;
      ctx.fillStyle = rng() < 0.5
        ? (dark ? '#251a12' : '#3f2c1d')
        : (dark ? '#4b3829' : '#6d5038');
      ctx.fillRect(x, y, w, h);
    }

    return new THREE.MeshStandardMaterial({
      map: toTex(c, { repeatX: 1, repeatY: 2, aniso }),
      roughness: 0.92,
      metalness: 0.02,
    });
  }

  // 4. Kyivan Horizontal Log Cabin Zrub Wall / Timber Planks (Зруб)
  function createZrubLogMaterial(aniso) {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const rng = mulberry32(98877);

    const rows = 4;
    const rowH = 256 / rows;
    for (let r = 0; r < rows; r++) {
      const y0 = r * rowH;
      const grad = ctx.createLinearGradient(0, y0, 0, y0 + rowH);
      grad.addColorStop(0.0, '#4a321f');
      grad.addColorStop(0.22, '#8b623c');
      grad.addColorStop(0.52, '#a37549');
      grad.addColorStop(0.84, '#775130');
      grad.addColorStop(1.0, '#3a2515');
      ctx.fillStyle = grad;
      ctx.fillRect(0, y0, 256, rowH);

      // Wood grain streaks
      for (let g = 0; g < 40; g++) {
        const gy = y0 + 5 + rng() * (rowH - 10);
        ctx.fillStyle = rng() < 0.5 ? 'rgba(55,32,14,0.25)' : 'rgba(215,170,115,0.16)';
        ctx.fillRect(rng() * 256, gy, 30 + rng() * 90, 1.8);
      }

      // Moss chinking between logs (мох у пазах зрубу)
      ctx.fillStyle = '#4c5632';
      ctx.fillRect(0, y0 + rowH - 3, 256, 3);
    }

    const map = toTex(c, { repeatX: 1, repeatY: 1, aniso });
    return new THREE.MeshStandardMaterial({
      map,
      roughness: 0.84,
      metalness: 0.04,
    });
  }

  // 5. Timber Floor Planks (Дерев'яний Поміст)
  function createPlankMaterial(aniso) {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const rng = mulberry32(7712);

    ctx.fillStyle = '#7e5936';
    ctx.fillRect(0, 0, 256, 256);

    const cols = 4;
    const colW = 256 / cols;
    for (let i = 0; i < cols; i++) {
      const x0 = i * colW;
      const shade = (rng() - 0.5) * 18;
      ctx.fillStyle = `rgb(${128 + shade},${90 + shade},${56 + shade})`;
      ctx.fillRect(x0 + 2, 0, colW - 4, 256);

      for (let g = 0; g < 36; g++) {
        ctx.fillStyle = rng() < 0.5 ? 'rgba(48,28,12,0.22)' : 'rgba(210,168,116,0.14)';
        ctx.fillRect(x0 + 4 + rng() * (colW - 10), rng() * 256, 2, 24 + rng() * 70);
      }
      ctx.fillStyle = '#332010';
      ctx.fillRect(x0, 0, 2.5, 256);
    }

    return new THREE.MeshStandardMaterial({
      map: toTex(c, { repeatX: 1, repeatY: 1, aniso }),
      roughness: 0.85,
      metalness: 0.04,
    });
  }

  // 6. Golden Straw Thatch Roof (Солом'яна Стріха)
  function createThatchMaterial(aniso) {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const rng = mulberry32(5521);

    ctx.fillStyle = '#9f7f3c';
    ctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 1800; i++) {
      const x = rng() * 256;
      const y = rng() * 256;
      const len = 12 + rng() * 24;
      const tone = rng();
      ctx.strokeStyle = tone < 0.33 ? '#775d28' : tone < 0.72 ? '#bfa054' : '#d6ba6e';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rng() - 0.5) * 4, y + len);
      ctx.stroke();
    }
    // Layered thatch tiers
    for (let row = 1; row <= 4; row++) {
      const y = row * 64;
      ctx.fillStyle = 'rgba(42, 30, 10, 0.34)';
      ctx.fillRect(0, y - 4, 256, 5);
    }

    return new THREE.MeshStandardMaterial({
      map: toTex(c, { repeatX: 1, repeatY: 1, aniso }),
      roughness: 0.94,
      metalness: 0.01,
      side: THREE.DoubleSide,
    });
  }

  // 7. Granite / Kurhan Stone & Pagan Idol Runes (Камінь Капища)
  function createStoneMaterial(aniso, mossy = false) {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const rng = mulberry32(mossy ? 8123 : 3199);

    ctx.fillStyle = '#737678';
    ctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 1600; i++) {
      const x = rng() * 256;
      const y = rng() * 256;
      const r = 3 + rng() * 12;
      const v = Math.floor(88 + rng() * 62);
      ctx.fillStyle = `rgba(${v},${v + 2},${v + 4},0.45)`;
      ctx.fillRect(x, y, r, r);
    }

    if (mossy) {
      for (let i = 0; i < 160; i++) {
        ctx.fillStyle = 'rgba(72, 102, 48, 0.32)';
        ctx.beginPath();
        ctx.arc(rng() * 256, rng() * 256, 5 + rng() * 14, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    return new THREE.MeshStandardMaterial({
      map: toTex(c, { repeatX: 1, repeatY: 1, aniso }),
      roughness: 0.92,
      metalness: 0.05,
    });
  }

  // 8. Chervlenyi Shield of Kyivan Rus' with Golden Tryzub (Червлений Щит із Тризубом!)
  function createTryzubShieldMaterial(aniso) {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');

    // Deep crimson wood-leather field
    const grad = ctx.createRadialGradient(128, 128, 16, 128, 128, 140);
    grad.addColorStop(0, '#a51c1c');
    grad.addColorStop(0.75, '#741111');
    grad.addColorStop(1, '#440909');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Subtle wood plank lines under crimson paint
    ctx.strokeStyle = 'rgba(30,0,0,0.35)';
    ctx.lineWidth = 2;
    for (let x = 32; x < 256; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }

    // Brass rim border
    ctx.strokeStyle = '#d9a841';
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, 242, 242);

    // Golden Tryzub of Volodymyr the Great (Тризуб)
    ctx.strokeStyle = '#f3c65f';
    ctx.fillStyle = '#f3c65f';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Center spire
    ctx.beginPath();
    ctx.moveTo(128, 46);
    ctx.lineTo(128, 198);
    ctx.stroke();

    // Outer prongs curving inward like diving Raroh falcon
    ctx.beginPath();
    ctx.moveTo(82, 58);
    ctx.lineTo(82, 152);
    ctx.quadraticCurveTo(82, 184, 128, 184);
    ctx.quadraticCurveTo(174, 184, 174, 152);
    ctx.lineTo(174, 58);
    ctx.stroke();

    // Inner cross-weave of the Kyivan Tryzub
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(84, 112);
    ctx.quadraticCurveTo(112, 116, 128, 146);
    ctx.quadraticCurveTo(144, 116, 172, 112);
    ctx.stroke();

    // Base diamond tail
    ctx.beginPath();
    ctx.moveTo(128, 184);
    ctx.lineTo(114, 206);
    ctx.lineTo(128, 220);
    ctx.lineTo(142, 206);
    ctx.closePath();
    ctx.fill();

    return new THREE.MeshStandardMaterial({
      map: toTex(c, { aniso }),
      roughness: 0.48,
      metalness: 0.28,
    });
  }

  // 9. Vyshyvanka Embroidered Linen Tunic (Свита / Вишиванка)
  function createVyshyvankaMaterial(aniso) {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#dfd6c3';
    ctx.fillRect(0, 0, 128, 128);

    // Red-and-black traditional diamond ornament strip down collar/chest & hem
    for (let y = 0; y < 128; y += 8) {
      ctx.fillStyle = (y / 8) % 2 === 0 ? '#a81c1c' : '#1e1a18';
      ctx.fillRect(56, y, 16, 6);
      ctx.fillStyle = '#a81c1c';
      ctx.fillRect(0, 108 + (y % 12), 128, 4);
    }

    return new THREE.MeshStandardMaterial({
      map: toTex(c, { aniso }),
      roughness: 0.9,
      metalness: 0.02,
    });
  }

  // 10. Druzhyna Riveted Chainmail (Кольчуга Русича)
  function createChainmailMaterial(aniso) {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#5a6068';
    ctx.fillRect(0, 0, 128, 128);

    ctx.strokeStyle = '#aeb6c2';
    ctx.lineWidth = 1.7;
    for (let y = 4; y < 128; y += 8) {
      const off = ((y / 8) % 2) * 4;
      for (let x = 4; x < 128; x += 8) {
        ctx.beginPath();
        ctx.arc(x + off, y, 3.2, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    return new THREE.MeshStandardMaterial({
      map: toTex(c, { repeatX: 2, repeatY: 2, aniso }),
      roughness: 0.36,
      metalness: 0.78,
    });
  }

  // 11. Dnipro River Water Ripples Texture
  function createWaterTexture(aniso) {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const rng = mulberry32(98809);

    ctx.fillStyle = '#1b4f66';
    ctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 650; i++) {
      const x = rng() * 256;
      const y = rng() * 256;
      const w = 14 + rng() * 36;
      ctx.fillStyle = rng() < 0.45 ? 'rgba(130, 205, 232, 0.16)' : 'rgba(14, 45, 62, 0.25)';
      ctx.fillRect(x, y, w, 2.5);
      if (x + w > 256) ctx.fillRect(x - 256, y, w, 2.5);
    }

    return toTex(c, { repeatX: 36, repeatY: 36, aniso });
  }

  // Shared library cache
  let LIB = null;
  function getLibrary(aniso = 8) {
    if (LIB) return LIB;
    LIB = {
      terrainDetail: createTerrainDetailTexture(aniso),
      birchBark: createBirchBarkMaterial(aniso),
      oakBark: createOakBarkMaterial(aniso, false),
      darkPineBark: createOakBarkMaterial(aniso, true),
      zrubLog: createZrubLogMaterial(aniso),
      plank: createPlankMaterial(aniso),
      thatch: createThatchMaterial(aniso),
      stone: createStoneMaterial(aniso, false),
      mossyStone: createStoneMaterial(aniso, true),
      tryzubShield: createTryzubShieldMaterial(aniso),
      vyshyvanka: createVyshyvankaMaterial(aniso),
      chainmail: createChainmailMaterial(aniso),
      waterMap: createWaterTexture(aniso),
      leather: new THREE.MeshStandardMaterial({ color: 0x6b4426, roughness: 0.78, metalness: 0.08 }),
      bronze: new THREE.MeshStandardMaterial({ color: 0xc88b3a, roughness: 0.34, metalness: 0.82 }),
      steel: new THREE.MeshStandardMaterial({ color: 0xc7d0d9, roughness: 0.26, metalness: 0.88 }),
      gold: new THREE.MeshStandardMaterial({ color: 0xf0c24f, roughness: 0.3, metalness: 0.86 }),
      ember: new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff8e26').multiplyScalar(1.8) }),
      perunRune: new THREE.MeshBasicMaterial({ color: new THREE.Color('#4fd8ff').multiplyScalar(1.9) }),
    };
    return LIB;
  }

  window.RUS_TEXTURES = {
    mulberry32,
    getLibrary,
  };
})();
