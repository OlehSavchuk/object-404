// VYRIY: CHRONICLES OF KYIVAN RUS' — 4-Biome Open World, Dnipro River, Kapyshche, Trees, Ores & Chaika Boat

(function () {
  'use strict';

  const WORLD_SIZE = 340;
  const GRID_SEG = 136;
  const WATER_LEVEL = 0.0;

  function hash2(ix, iz) {
    let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
    n = (n ^ (n >>> 13)) * 1274126177;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  }

  function valueNoise(x, z) {
    const ix = Math.floor(x);
    const iz = Math.floor(z);
    const fx = x - ix;
    const fz = z - iz;
    const ux = fx * fx * (3 - 2 * fx);
    const uz = fz * fz * (3 - 2 * fz);
    const a = hash2(ix, iz);
    const b = hash2(ix + 1, iz);
    const c = hash2(ix, iz + 1);
    const d = hash2(ix + 1, iz + 1);
    return (a * (1 - ux) + b * ux) * (1 - uz) + (c * (1 - ux) + d * ux) * uz;
  }

  function fbm(x, z, octaves = 4) {
    let sum = 0;
    let amp = 0.5;
    let freq = 1.0;
    for (let i = 0; i < octaves; i++) {
      sum += amp * valueNoise(x * freq, z * freq);
      freq *= 2.03;
      amp *= 0.5;
    }
    return sum;
  }

  // Winding Dnipro River centerline X as a function of Z
  function riverCenterX(z) {
    return 36 + Math.sin(z * 0.021) * 26 + Math.cos(z * 0.009) * 14;
  }

  // Biomes:
  // 'meadows' — Polissia Meadows (Center / Spawn around Kapyshche 0,0)
  // 'forest'  — Dark Primeval Dibrova (North-West, x < 10, z < -34)
  // 'swamp'   — Prypiat Mist-Swamps (South-East across/near river, x > 22, z > 24)
  // 'steppe'  — Wild Kurhan Steppe Highlands (North-East across Dnipro, x > 54, z < 16)
  function getBiomeAt(x, z) {
    const distOrigin = Math.hypot(x, z);
    if (distOrigin < 44) return 'meadows';
    const rx = riverCenterX(z);
    if (x > rx + 12) {
      return z > 18 ? 'swamp' : 'steppe';
    }
    if (z > 56 && x > -20) return 'swamp';
    if (z < -36 || x < -52) return 'forest';
    return 'meadows';
  }

  function getTerrainHeight(x, z) {
    const distOrigin = Math.hypot(x, z);
    const rx = riverCenterX(z);
    const riverDist = Math.abs(x - rx);

    let n = (fbm(x * 0.014 + 11.3, z * 0.014 - 7.1, 4) - 0.48) * 16.0;
    const detail = (fbm(x * 0.055, z * 0.055, 2) - 0.5) * 1.8;
    let h = 2.6 + n + detail;

    const biome = getBiomeAt(x, z);
    if (biome === 'swamp') {
      h = 0.28 + (fbm(x * 0.04, z * 0.04, 3) - 0.48) * 2.1;
    } else if (biome === 'steppe') {
      const kurhan = Math.max(0, 1 - Math.hypot(x - 102, z + 68) / 26);
      h = Math.max(1.8, h * 1.25 + 2.4) + kurhan * kurhan * 7.5;
    } else if (biome === 'forest') {
      h = Math.max(1.6, h * 1.15 + 1.5);
    }

    // Flatten sacred Kapyshche plateau near (0, 0)
    if (distOrigin < 22) {
      const t = Math.max(0, Math.min(1, (distOrigin - 10) / 12));
      const flat = 3.2;
      h = flat * (1 - t) + h * t;
    }

    // Carve mighty Dnipro River channel
    const halfWidth = 14.5;
    if (riverDist < halfWidth + 10) {
      const rt = Math.max(0, Math.min(1, (riverDist - 4.0) / (halfWidth + 6.0)));
      const smooth = rt * rt * (3 - 2 * rt);
      const bed = -3.4;
      h = bed * (1 - smooth) + h * smooth;
    }

    // Outer ocean/border rim drop-off
    const edge = Math.max(Math.abs(x), Math.abs(z));
    if (edge > WORLD_SIZE * 0.44) {
      const et = Math.min(1, (edge - WORLD_SIZE * 0.44) / (WORLD_SIZE * 0.06));
      h = h * (1 - et) + (-4.0) * et;
    }
    return h;
  }

  class RusWorld {
    constructor(scene, aniso = 8) {
      this.scene = scene;
      this.aniso = aniso;
      this.lib = window.RUS_TEXTURES.getLibrary(aniso);

      this.trees = [];
      this.fallingLogs = [];
      this.nodes = [];       // Rocks, Copper, Bog-Iron, Flint, Berries, Mushrooms
      this.drops = [];       // Ground loot items with Valheim sparkle & magnet pickup
      this.altars = [];      // 3 Boss summoning altars
      this.trophyHooks = []; // 3 Kapyshche of Perun idol hooks
      this.loreStones = [];  // Birch-bark / Runic chronicle stones
      this.smokeParticles = [];

      // Day/Night & Dynamic Rus' Weather
      this.dayNumber = 1;
      this.timeOfDay = 0.30; // 0..1 (0.25 = dawn, 0.5 = noon, 0.78 = sunset, 0.0 = midnight)
      this.dayLengthSec = 360; // 6-minute Valheim-paced days
      this.weather = 'clear'; // 'clear' | 'mist' | 'storm'
      this.weatherTimer = 85;
      this.rainIntensity = 0;
      this.lightningFlash = 0;
      this.windAngle = 0.6;

      this._initLightingAndSky();
      this._buildTerrainAndWater();
      this._buildKapyshcheAndAltars();
      this._populateBiomes();
      this._buildChaikaBoat();
      this._buildRainSystem();
    }

    getHeight(x, z) {
      return getTerrainHeight(x, z);
    }

    getBiome(x, z) {
      return getBiomeAt(x, z);
    }

    getWaterLevel() {
      return WATER_LEVEL;
    }

    isNight() {
      return this.timeOfDay < 0.22 || this.timeOfDay > 0.80;
    }

    _initLightingAndSky() {
      this.scene.fog = new THREE.FogExp2(0x9fc2d6, 0.0085);

      this.hemiLight = new THREE.HemisphereLight(0xdbeeff, 0x4d5d3b, 0.65);
      this.scene.add(this.hemiLight);

      this.sunLight = new THREE.DirectionalLight(0xffe5b4, 1.85);
      this.sunLight.position.set(60, 85, 40);
      this.sunLight.castShadow = true;
      this.sunLight.shadow.mapSize.set(2048, 2048);
      const d = 68;
      this.sunLight.shadow.camera.left = -d;
      this.sunLight.shadow.camera.right = d;
      this.sunLight.shadow.camera.top = d;
      this.sunLight.shadow.camera.bottom = -d;
      this.sunLight.shadow.camera.near = 5;
      this.sunLight.shadow.camera.far = 230;
      this.sunLight.shadow.bias = -0.0006;
      this.scene.add(this.sunLight);
      this.scene.add(this.sunLight.target);

      // Sky dome + glowing Sun/Moon disc + Yggdrasil-like starry Vyriy Milky Way overhead at night
      const skyGeo = new THREE.SphereGeometry(220, 24, 16);
      this.skyMat = new THREE.MeshBasicMaterial({ color: 0x8dbce2, side: THREE.BackSide, fog: false });
      this.skyDome = new THREE.Mesh(skyGeo, this.skyMat);
      this.scene.add(this.skyDome);

      const sunDiscGeo = new THREE.SphereGeometry(7.5, 16, 12);
      this.sunDiscMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff0bd').multiplyScalar(2.4), fog: false });
      this.sunDisc = new THREE.Mesh(sunDiscGeo, this.sunDiscMat);
      this.scene.add(this.sunDisc);

      // Starfield for clear Rus' nights
      const starCount = 350;
      const starPos = new Float32Array(starCount * 3);
      const rng = window.RUS_TEXTURES.mulberry32(98812);
      for (let i = 0; i < starCount; i++) {
        const theta = rng() * Math.PI * 2;
        const phi = rng() * Math.PI * 0.46;
        const r = 205;
        starPos[i * 3] = Math.cos(theta) * Math.sin(phi) * r;
        starPos[i * 3 + 1] = Math.cos(phi) * r;
        starPos[i * 3 + 2] = Math.sin(theta) * Math.sin(phi) * r;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      this.starMat = new THREE.PointsMaterial({ color: 0xfff8e7, size: 1.4, transparent: true, opacity: 0, fog: false });
      this.stars = new THREE.Points(starGeo, this.starMat);
      this.scene.add(this.stars);
    }

    _buildTerrainAndWater() {
      const geo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, GRID_SEG, GRID_SEG);
      geo.rotateX(-Math.PI / 2);

      const pos = geo.attributes.position;
      const colors = new Float32Array(pos.count * 3);
      const c = new THREE.Color();

      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        const y = getTerrainHeight(x, z);
        pos.setY(i, y);

        const biome = getBiomeAt(x, z);
        if (y < 0.45) {
          c.setHex(biome === 'swamp' ? 0x3b3828 : 0x9b8b67); // Riverbank sand / swamp mud
        } else if (biome === 'meadows') {
          c.setHex(y > 6.5 ? 0x768846 : 0x5d8239);
        } else if (biome === 'forest') {
          c.setHex(0x314a28);
        } else if (biome === 'swamp') {
          c.setHex(0x3d472c);
        } else {
          // Wild Kurhan Steppe golden feather-grass
          c.setHex(y > 9.5 ? 0x8e8358 : 0x9b8a45);
        }
        // Sacred Kapyshche stone-paved clearing
        const d0 = Math.hypot(x, z);
        if (d0 < 7.2) c.lerp(new THREE.Color(0x7c7970), 0.72);

        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geo.computeVertexNormals();

      const terrainMat = new THREE.MeshStandardMaterial({
        map: this.lib.terrainDetail,
        vertexColors: true,
        roughness: 0.94,
        metalness: 0.02,
      });
      this.terrain = new THREE.Mesh(geo, terrainMat);
      this.terrain.receiveShadow = true;
      this.scene.add(this.terrain);

      // Mighty Dnipro Water Plane
      const waterGeo = new THREE.PlaneGeometry(WORLD_SIZE * 1.4, WORLD_SIZE * 1.4, 48, 48);
      waterGeo.rotateX(-Math.PI / 2);
      this.waterMat = new THREE.MeshStandardMaterial({
        map: this.lib.waterMap,
        color: 0x2a6f8e,
        roughness: 0.18,
        metalness: 0.35,
        transparent: true,
        opacity: 0.86,
      });
      this.water = new THREE.Mesh(waterGeo, this.waterMat);
      this.water.position.y = WATER_LEVEL;
      this.water.receiveShadow = true;
      this.scene.add(this.water);
    }

    _buildKapyshcheAndAltars() {
      // Sacred Kapyshche of Perun at (0, 0) — 3 Carved Oak/Stone Zbruh Idols awaiting Forsaken Trophies!
      const y0 = getTerrainHeight(0, 0);
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 6.8, 0.35, 16), this.lib.mossyStone);
      ring.position.set(0, y0 + 0.1, 0);
      ring.receiveShadow = true;
      this.scene.add(ring);

      // Eternal Sacred Vatra flame bowl in center of Kapyshche
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.8, 0.7, 10), this.lib.stone);
      bowl.position.set(0, y0 + 0.45, 0);
      bowl.castShadow = true;
      this.scene.add(bowl);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.25, 7), this.lib.ember);
      flame.position.set(0, y0 + 1.15, 0);
      this.scene.add(flame);
      this.sacredFlame = flame;
      this.sacredLight = new THREE.PointLight(0xff9436, 2.2, 18, 2);
      this.sacredLight.position.set(0, y0 + 1.8, 0);
      this.scene.add(this.sacredLight);

      const idolConfigs = [
        { id: 'tur_vepr', bossName: 'Tur-Vepr of Veles', trophyId: 'trophy_vepr', angle: -Math.PI * 0.72, powerName: 'Veles Sprint (-60% Move Stamina)' },
        { id: 'lisovyk', bossName: 'Lisovyk-Chornohor', trophyId: 'trophy_lisovyk', angle: -Math.PI * 0.5, powerName: 'Dibrova Bark (+35% Wood/Mine & Armor)' },
        { id: 'zmiy', bossName: 'Zmiy Horynych', trophyId: 'trophy_zmiy', angle: -Math.PI * 0.28, powerName: "Perun's Thunder (+50% Melee & Parry Lightning)" },
      ];

      idolConfigs.forEach((cfg) => {
        const ix = Math.cos(cfg.angle) * 5.2;
        const iz = Math.sin(cfg.angle) * 5.2;
        const iy = getTerrainHeight(ix, iz);
        const g = new THREE.Group();
        g.position.set(ix, iy, iz);
        g.lookAt(0, iy, 0);

        const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.05, 3.6, 0.85), this.lib.darkPineBark);
        pillar.position.y = 1.8;
        pillar.castShadow = true;
        g.add(pillar);

        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.9, 4), this.lib.bronze);
        cap.position.y = 3.95;
        cap.rotation.y = Math.PI * 0.25;
        g.add(cap);

        const rune = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.75, 0.06), this.lib.perunRune);
        rune.position.set(0, 2.45, 0.45);
        g.add(rune);

        this.scene.add(g);
        this.trophyHooks.push({
          id: cfg.id,
          bossName: cfg.bossName,
          trophyId: cfg.trophyId,
          powerName: cfg.powerName,
          pos: new THREE.Vector3(ix, iy + 1.4, iz),
          group: g,
          hung: false,
          trophyMesh: null,
        });
      });

      // Chronicle Stone right beside spawn pointing to the 3 Boss Altars
      this._addLoreStone(3.8, -1.6, 'Chronicle of Raroh', 'Warrior of the Druzhyna! Feast upon berries, meat & honey, raise a Zrub homestead with [B], and slay the three Forsaken Beasts of Rus to unlock the gates of Vyriy!', 'tur_vepr');

      // 3 Biome Boss Summoning Altars
      this._createBossAltar('tur_vepr', -34, 28, 'Altar of Tur-Vepr (Meadows)', 'boar_tusk', 2, 'Boar Tusks');
      this._createBossAltar('lisovyk', -72, -66, 'Altar of Lisovyk-Chornohor (Dark Dibrova)', 'ancient_acorn', 2, 'Cursed Acorns');
      this._createBossAltar('zmiy', 102, -68, 'Kurhan of Zmiy Horynych (Wild Steppe)', 'upir_fang', 2, 'Upir Fangs');
    }

    _addLoreStone(x, z, title, text, revealBossId) {
      const y = getTerrainHeight(x, z);
      const g = new THREE.Group();
      g.position.set(x, y, z);

      const slab = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.85, 0.35), this.lib.mossyStone);
      slab.position.y = 0.92;
      slab.castShadow = true;
      g.add(slab);

      const glyph = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.85, 0.04), this.lib.ember);
      glyph.position.set(0, 1.05, 0.19);
      g.add(glyph);

      this.scene.add(g);
      this.loreStones.push({ pos: new THREE.Vector3(x, y + 1, z), title, text, revealBossId });
    }

    _createBossAltar(bossId, x, z, name, reqItem, reqCount, reqLabel) {
      const y = Math.max(WATER_LEVEL + 0.6, getTerrainHeight(x, z));
      const g = new THREE.Group();
      g.position.set(x, y, z);

      const dais = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 4.0, 0.5, 12), this.lib.mossyStone);
      dais.position.y = 0.25;
      dais.receiveShadow = true;
      g.add(dais);

      const brazier = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.65, 1.15, 8), this.lib.stone);
      brazier.position.y = 1.0;
      brazier.castShadow = true;
      g.add(brazier);

      const glow = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), this.lib.perunRune);
      glow.position.y = 1.9;
      g.add(glow);

      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.4;
        const menhir = new THREE.Mesh(new THREE.BoxGeometry(0.7, 2.8, 0.55), this.lib.mossyStone);
        menhir.position.set(Math.cos(a) * 2.9, 1.4, Math.sin(a) * 2.9);
        menhir.lookAt(0, 1.4, 0);
        menhir.castShadow = true;
        g.add(menhir);
      }

      this.scene.add(g);
      this.altars.push({
        bossId,
        name,
        reqItem,
        reqCount,
        reqLabel,
        pos: new THREE.Vector3(x, y + 1.0, z),
        glow,
        discovered: bossId === 'tur_vepr',
      });
    }

    hangTrophy(hook) {
      if (hook.hung) return;
      hook.hung = true;
      const badge = new THREE.Mesh(new THREE.DodecahedronGeometry(0.48, 0), this.lib.gold);
      badge.position.set(0, 1.55, 0.58);
      hook.group.add(badge);
      hook.trophyMesh = badge;
    }

    _populateBiomes() {
      const rng = window.RUS_TEXTURES.mulberry32(9882026);

      // Biome chronicle stones
      this._addLoreStone(-45, -42, 'Dibrova Runestone', 'Deep within the Dark Dibrova dwells Lisovyk-Chornohor. Mine Copper veins to forge a Bronze Bartka & Sword before offering Cursed Acorns!', 'lisovyk');
      this._addLoreStone(74, -32, 'Scythian Kurhan Stele', 'Beyond the Prypiat Swamps and across the Dnipro rises Zmiy Horynych. Smelt Bog-Iron and raise your Tryzub Shield against dragonfire!', 'zmiy');

      // Spawn Trees (Birch, Oak, Pine, Swamp Willow)
      for (let i = 0; i < 310; i++) {
        const x = (rng() - 0.5) * (WORLD_SIZE - 36);
        const z = (rng() - 0.5) * (WORLD_SIZE - 36);
        if (Math.hypot(x, z) < 14) continue; // Keep Kapyshche clear
        if (this.altars.some((a) => Math.hypot(x - a.pos.x, z - a.pos.z) < 9)) continue;

        const y = getTerrainHeight(x, z);
        const biome = getBiomeAt(x, z);
        if (y < WATER_LEVEL + (biome === 'swamp' ? -0.15 : 0.45)) continue;
        if (biome === 'steppe' && rng() < 0.82) continue; // Sparse trees on open steppe

        let kind = 'birch';
        if (biome === 'meadows') kind = rng() < 0.72 ? 'birch' : 'oak';
        else if (biome === 'forest') kind = rng() < 0.68 ? 'pine' : 'oak';
        else if (biome === 'swamp') kind = 'willow';
        else kind = 'birch';

        this._spawnTree(kind, x, y, z, 0.85 + rng() * 0.45);
      }

      // Spawn Rocks, Flint, Copper Veins, Bog-Iron, Kalyna Berries, Mushrooms & Wild Honey
      for (let i = 0; i < 290; i++) {
        const x = (rng() - 0.5) * (WORLD_SIZE - 32);
        const z = (rng() - 0.5) * (WORLD_SIZE - 32);
        if (Math.hypot(x, z) < 10) continue;
        const y = getTerrainHeight(x, z);
        const biome = getBiomeAt(x, z);
        if (y < WATER_LEVEL - 0.25) continue;

        // Riverbank Flint pebbles near shoreline
        if (y >= -0.1 && y <= 0.95 && rng() < 0.65) {
          this._spawnResourceNode('flint', x, Math.max(WATER_LEVEL + 0.05, y), z);
          continue;
        }
        if (y < WATER_LEVEL + 0.2 && biome !== 'swamp') continue;

        const roll = rng();
        if (biome === 'meadows') {
          if (roll < 0.36) this._spawnResourceNode('stone', x, y, z);
          else if (roll < 0.72) this._spawnResourceNode('kalyna', x, y, z);
          else if (roll < 0.88) this._spawnResourceNode('mushroom', x, y, z);
          else this._spawnResourceNode('honey', x, y, z);
        } else if (biome === 'forest') {
          if (roll < 0.36) this._spawnResourceNode('copper', x, y, z);
          else if (roll < 0.72) this._spawnResourceNode('mushroom', x, y, z);
          else this._spawnResourceNode('stone', x, y, z);
        } else if (biome === 'swamp') {
          if (roll < 0.58) this._spawnResourceNode('bog_iron', x, Math.max(WATER_LEVEL + 0.05, y), z);
          else this._spawnResourceNode('mushroom', x, Math.max(WATER_LEVEL + 0.1, y), z);
        } else {
          // Steppe stones & Scythian copper/iron boulders
          if (roll < 0.55) this._spawnResourceNode('stone', x, y, z);
          else if (roll < 0.8) this._spawnResourceNode('copper', x, y, z);
          else this._spawnResourceNode('kalyna', x, y, z);
        }
      }
    }

    _spawnTree(kind, x, y, z, scale) {
      const g = new THREE.Group();
      g.position.set(x, y, z);

      const barkMat = kind === 'birch' ? this.lib.birchBark : kind === 'pine' ? this.lib.darkPineBark : this.lib.oakBark;
      const trunkH = (kind === 'pine' ? 6.6 : kind === 'oak' ? 5.2 : 5.4) * scale;
      const trunkR = (kind === 'oak' ? 0.42 : 0.27) * scale;

      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(trunkR * 0.72, trunkR, trunkH, 7), barkMat);
      trunk.position.y = trunkH * 0.5;
      trunk.castShadow = true;
      g.add(trunk);

      const leafColor = kind === 'birch' ? 0x6ea13a : kind === 'pine' ? 0x264c2b : kind === 'willow' ? 0x4b6a38 : 0x49782d;
      const leafMat = new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.88 });

      if (kind === 'pine') {
        for (let t = 0; t < 3; t++) {
          const cone = new THREE.Mesh(new THREE.ConeGeometry((2.1 - t * 0.42) * scale, 2.7 * scale, 7), leafMat);
          cone.position.y = trunkH * 0.48 + t * 1.55 * scale;
          cone.castShadow = true;
          g.add(cone);
        }
      } else {
        const crown = new THREE.Mesh(new THREE.DodecahedronGeometry((kind === 'oak' ? 2.45 : 1.85) * scale, 1), leafMat);
        crown.position.y = trunkH * 0.92;
        crown.castShadow = true;
        g.add(crown);
      }

      this.scene.add(g);
      this.trees.push({
        kind,
        group: g,
        pos: new THREE.Vector3(x, y, z),
        radius: Math.max(0.45, trunkR * 1.25),
        hp: kind === 'oak' ? 90 : 55,
        maxHp: kind === 'oak' ? 90 : 55,
        minAxeTier: kind === 'oak' ? 2 : 1, // Hard Oak needs Bronze Bartka (Tier 2), just like Valheim!
        trunkH,
        shake: 0,
      });
    }

    _spawnResourceNode(kind, x, y, z) {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      let pickable = false;
      let hp = 40;
      let minPickTier = 0;

      if (kind === 'flint') {
        pickable = true;
        const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), this.lib.stone);
        m.scale.set(1.3, 0.65, 0.95);
        m.position.y = 0.14;
        g.add(m);
      } else if (kind === 'kalyna') {
        pickable = true;
        const bushMat = new THREE.MeshStandardMaterial({ color: 0x3b6e28, roughness: 0.9 });
        const berryMat = new THREE.MeshStandardMaterial({ color: 0xd41c24, roughness: 0.4 });
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 0), bushMat);
        bush.position.y = 0.55;
        g.add(bush);
        for (let b = 0; b < 5; b++) {
          const a = (b / 5) * Math.PI * 2;
          const br = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 6), berryMat);
          br.position.set(Math.cos(a) * 0.52, 0.62 + (b % 2) * 0.14, Math.sin(a) * 0.52);
          g.add(br);
        }
      } else if (kind === 'mushroom') {
        pickable = true;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.28, 6), this.lib.vyshyvanka);
        stem.position.y = 0.14;
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.18, 7), new THREE.MeshStandardMaterial({ color: 0xc95224, roughness: 0.7 }));
        cap.position.y = 0.31;
        g.add(stem, cap);
      } else if (kind === 'honey') {
        pickable = true;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 1.4, 6), this.lib.oakBark);
        post.position.y = 0.7;
        const hive = new THREE.Mesh(new THREE.DodecahedronGeometry(0.38, 0), this.lib.gold);
        hive.position.set(0.22, 1.25, 0);
        g.add(post, hive);
      } else if (kind === 'stone') {
        hp = 45;
        minPickTier = 1;
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 0), this.lib.stone);
        rock.scale.set(1.2, 0.78, 1.0);
        rock.position.y = 0.48;
        rock.castShadow = true;
        g.add(rock);
      } else if (kind === 'copper') {
        hp = 75;
        minPickTier = 1;
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.35, 0), this.lib.mossyStone);
        rock.scale.set(1.25, 0.82, 1.1);
        rock.position.y = 0.65;
        rock.castShadow = true;
        const vein = new THREE.Mesh(new THREE.DodecahedronGeometry(0.92, 0), this.lib.bronze);
        vein.position.set(0.22, 0.82, 0.18);
        g.add(rock, vein);
      } else if (kind === 'bog_iron') {
        hp = 95;
        minPickTier = 2; // Requires Bronze Pickaxe!
        const mound = new THREE.Mesh(new THREE.DodecahedronGeometry(1.15, 0), new THREE.MeshStandardMaterial({ color: 0x4b3628, roughness: 0.85, metalness: 0.45 }));
        mound.scale.set(1.3, 0.72, 1.15);
        mound.position.y = 0.45;
        mound.castShadow = true;
        g.add(mound);
      }

      this.scene.add(g);
      this.nodes.push({ kind, group: g, pos: new THREE.Vector3(x, y, z), pickable, hp, minPickTier, shake: 0 });
    }

    damageTree(tree, dmg, axeTier, hitFromPos) {
      if (axeTier < tree.minAxeTier) return { hardTooTough: true };
      tree.hp -= dmg;
      tree.shake = 1.0;
      if (tree.hp > 0) return { chopped: false };

      // Remove standing tree & spawn falling Valheim physics trunk!
      const idx = this.trees.indexOf(tree);
      if (idx !== -1) this.trees.splice(idx, 1);

      const dir = new THREE.Vector3().subVectors(tree.pos, hitFromPos);
      dir.y = 0;
      if (dir.lengthSq() < 0.001) dir.set(1, 0, 0);
      dir.normalize();

      this.fallingLogs.push({
        group: tree.group,
        kind: tree.kind,
        axis: new THREE.Vector3(-dir.z, 0, dir.x).normalize(),
        fallDir: dir,
        angle: 0,
        angVel: 0.45,
        pos: tree.pos.clone(),
        trunkH: tree.trunkH,
      });
      return { chopped: true };
    }

    damageNode(node, dmg, pickTier) {
      if (pickTier < node.minPickTier) return { tooHard: true };
      node.hp -= dmg;
      node.shake = 1.0;
      if (node.hp > 0) return { broken: false };

      this.scene.remove(node.group);
      const idx = this.nodes.indexOf(node);
      if (idx !== -1) this.nodes.splice(idx, 1);

      if (node.kind === 'stone') {
        this.spawnDrop('stone', 3, node.pos);
        if (Math.random() < 0.35) this.spawnDrop('flint', 1, node.pos);
      } else if (node.kind === 'copper') {
        this.spawnDrop('copper_ore', 3, node.pos);
        this.spawnDrop('stone', 2, node.pos);
      } else if (node.kind === 'bog_iron') {
        this.spawnDrop('iron_ore', 3, node.pos);
      }
      return { broken: true };
    }

    pickupNode(node) {
      this.scene.remove(node.group);
      const idx = this.nodes.indexOf(node);
      if (idx !== -1) this.nodes.splice(idx, 1);
      const map = { flint: ['flint', 2], kalyna: ['kalyna', 3], mushroom: ['mushroom', 2], honey: ['honey', 2] };
      return map[node.kind] || ['wood', 1];
    }

    spawnDrop(itemId, count, pos) {
      const colorMap = {
        wood: 0x9b6e41, oak_wood: 0x614124, stone: 0x888d92, flint: 0xb6bec6,
        copper_ore: 0xd6893a, iron_ore: 0x7b8894, boar_meat: 0xc9493b, leather: 0x7a4e2d,
        boar_tusk: 0xf0ead8, ancient_acorn: 0x7be068, upir_fang: 0xe34262,
        trophy_vepr: 0xf7c348, trophy_lisovyk: 0x4ef08c, trophy_zmiy: 0xff5a2c,
      };
      const col = colorMap[itemId] || 0xf3c65f;
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.28, roughness: 0.4 })
      );
      const px = pos.x + (Math.random() - 0.5) * 1.3;
      const pz = pos.z + (Math.random() - 0.5) * 1.3;
      const py = Math.max(WATER_LEVEL + 0.25, getTerrainHeight(px, pz) + 0.42);
      mesh.position.set(px, py, pz);
      this.scene.add(mesh);
      this.drops.push({ itemId, count, mesh, baseY: py, age: 0 });
    }

    _buildChaikaBoat() {
      // Rus' Chaika / Lod'ya longboat moored along the western Dnipro shore near spawn!
      const bz = 6;
      const bx = riverCenterX(bz) - 9.5;
      const g = new THREE.Group();
      g.position.set(bx, WATER_LEVEL + 0.08, bz);

      const hull = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.65, 5.6), this.lib.zrubLog);
      hull.position.y = 0.25;
      hull.castShadow = true;
      g.add(hull);

      // Carved Falcon / Dragon prow & stern posts
      const prow = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.55, 0.55), this.lib.oakBark);
      prow.position.set(0, 0.95, -2.85);
      prow.rotation.x = -0.25;
      g.add(prow);

      const stern = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.25, 0.45), this.lib.oakBark);
      stern.position.set(0, 0.8, 2.8);
      stern.rotation.x = 0.22;
      g.add(stern);

      // Mast & crimson-striped Rus' square sail
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 4.2, 6), this.lib.oakBark);
      mast.position.set(0, 2.3, -0.2);
      g.add(mast);

      const sail = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 2.2), this.lib.tryzubShield);
      sail.position.set(0, 2.75, -0.32);
      sail.material.side = THREE.DoubleSide;
      g.add(sail);

      // Chervlenyi Shields hung along gunwales!
      for (let side of [-1.1, 1.1]) {
        for (let sz of [-1.2, 0.8]) {
          const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.08, 12), this.lib.tryzubShield);
          sh.rotation.z = Math.PI * 0.5;
          sh.position.set(side, 0.48, sz);
          g.add(sh);
        }
      }

      this.scene.add(g);
      this.boat = {
        group: g,
        pos: g.position,
        yaw: 0,
        speed: 0,
        sailOpen: false,
        sailMesh: sail,
      };
    }

    _buildRainSystem() {
      const count = 420;
      const arr = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        arr[i * 3] = (Math.random() - 0.5) * 38;
        arr[i * 3 + 1] = Math.random() * 20;
        arr[i * 3 + 2] = (Math.random() - 0.5) * 38;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
      this.rainMat = new THREE.PointsMaterial({ color: 0xbdd9ee, size: 0.16, transparent: true, opacity: 0.0 });
      this.rainPoints = new THREE.Points(geo, this.rainMat);
      this.scene.add(this.rainPoints);
    }

    update(dt, playerPos, audio, onLogImpact) {
      // Advance Day/Night cycle
      this.timeOfDay += dt / this.dayLengthSec;
      if (this.timeOfDay >= 1.0) {
        this.timeOfDay -= 1.0;
        this.dayNumber++;
      }

      // Weather cycle (Clear -> Golden Mist -> Perun Thunderstorm)
      this.weatherTimer -= dt;
      if (this.weatherTimer <= 0) {
        const r = Math.random();
        this.weather = r < 0.62 ? 'clear' : r < 0.82 ? 'mist' : 'storm';
        this.weatherTimer = 70 + Math.random() * 60;
      }
      const targetRain = this.weather === 'storm' ? 1.0 : this.weather === 'mist' ? 0.15 : 0.0;
      this.rainIntensity += (targetRain - this.rainIntensity) * Math.min(1, dt * 0.5);

      if (this.weather === 'storm' && Math.random() < dt * 0.11) {
        this.lightningFlash = 1.0;
        if (audio) audio.playThunder();
      }
      this.lightningFlash = Math.max(0, this.lightningFlash - dt * 2.8);

      // Sun orbit & atmospheric colors
      const sunAngle = (this.timeOfDay - 0.25) * Math.PI * 2;
      const sunY = Math.sin(sunAngle);
      const sunXZ = Math.cos(sunAngle);
      const dayFactor = Math.max(0, Math.min(1, (sunY + 0.16) / 0.45));
      const duskFactor = Math.max(0, 1 - Math.abs(sunY) * 3.2);

      const sunOffset = new THREE.Vector3(sunXZ * 75, Math.max(14, Math.abs(sunY) * 90), 42);
      this.sunLight.position.copy(playerPos).add(sunOffset);
      this.sunLight.target.position.copy(playerPos);
      this.sunLight.intensity = (0.18 + dayFactor * 1.75) * (1 - this.rainIntensity * 0.42);
      this.sunLight.color.setHex(duskFactor > 0.35 ? 0xff9e54 : dayFactor > 0.2 ? 0xffe7ba : 0x6282b8);
      this.hemiLight.intensity = 0.28 + dayFactor * 0.45;

      // Sky & Fog colors
      const skyCol = new THREE.Color(0x0c1424).lerp(new THREE.Color(0x7fb5df), dayFactor);
      if (duskFactor > 0.05) skyCol.lerp(new THREE.Color(0xd97d48), duskFactor * 0.55);
      if (this.rainIntensity > 0.05) skyCol.lerp(new THREE.Color(0x3a4856), this.rainIntensity * 0.65);
      this.skyMat.color.copy(skyCol);
      this.scene.fog.color.copy(skyCol);
      const biome = this.getBiome(playerPos.x, playerPos.z);
      const targetFog = biome === 'swamp' ? 0.018 : this.weather === 'mist' ? 0.015 : 0.0075;
      this.scene.fog.density += (targetFog - this.scene.fog.density) * Math.min(1, dt * 1.5);

      this.skyDome.position.copy(playerPos);
      this.stars.position.copy(playerPos);
      this.starMat.opacity = Math.max(0, (1 - dayFactor * 1.4) * (1 - this.rainIntensity));
      this.sunDisc.position.copy(playerPos).add(new THREE.Vector3(sunXZ * 185, sunY * 185, 90));
      this.sunDisc.visible = sunY > -0.08;

      // Animate water, sacred fire, tree shakes, falling logs, loot & rain
      if (this.lib.waterMap) {
        this.lib.waterMap.offset.x += dt * 0.025;
        this.lib.waterMap.offset.y += dt * 0.012;
      }
      if (this.sacredFlame) {
        this.sacredFlame.scale.y = 0.9 + Math.sin(performance.now() * 0.011) * 0.16;
      }

      for (const tr of this.trees) {
        if (tr.shake > 0) {
          tr.shake = Math.max(0, tr.shake - dt * 4.5);
          tr.group.rotation.z = Math.sin(tr.shake * 28) * 0.06 * tr.shake;
        }
      }

      for (let i = this.fallingLogs.length - 1; i >= 0; i--) {
        const fl = this.fallingLogs[i];
        fl.angVel += 2.9 * dt;
        fl.angle += fl.angVel * dt;
        fl.group.setRotationFromAxisAngle(fl.axis, fl.angle);
        if (fl.angle >= Math.PI * 0.48) {
          if (audio) audio.playTreeFall();
          const tipPos = fl.pos.clone().addScaledVector(fl.fallDir, fl.trunkH * 0.65);
          if (onLogImpact) onLogImpact(tipPos, 32);
          const woodId = fl.kind === 'oak' ? 'oak_wood' : 'wood';
          this.spawnDrop(woodId, 3, fl.pos);
          this.spawnDrop('wood', 2, tipPos);
          if (fl.kind === 'oak' && Math.random() < 0.55) this.spawnDrop('ancient_acorn', 1, tipPos);
          this.scene.remove(fl.group);
          this.fallingLogs.splice(i, 1);
        }
      }

      for (const d of this.drops) {
        d.age += dt;
        d.mesh.rotation.y += dt * 1.8;
        d.mesh.position.y = d.baseY + Math.sin(d.age * 3.1) * 0.11;
      }

      // Rain particles centered on player
      this.rainMat.opacity = this.rainIntensity * 0.55;
      if (this.rainIntensity > 0.02) {
        this.rainPoints.position.set(playerPos.x, playerPos.y, playerPos.z);
        const pos = this.rainPoints.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          let ry = pos.getY(i) - dt * 22;
          if (ry < -2) ry = 18;
          pos.setY(i, ry);
        }
        pos.needsUpdate = true;
      }

      // Gentle river bobbing for Chaika boat
      if (this.boat) {
        this.boat.pos.y = WATER_LEVEL + 0.08 + Math.sin(performance.now() * 0.0028) * 0.05;
      }
    }
  }

  window.RUS_WORLD = { RusWorld, WORLD_SIZE, WATER_LEVEL, riverCenterX };
})();
