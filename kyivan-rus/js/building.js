// VYRIY: CHRONICLES OF KYIVAN RUS' — Valheim Snap-Grid 3D Zrub & Ostroh Base Building System

(function () {
  'use strict';

  const GRID = 2.5;
  const WALL_H = 2.4;

  const PIECES = [
    { id: 'vatra',     icon: '🔥', en: 'Vatra Campfire',       uk: 'Ватра (Багаття)',      cost: { stone: 5, wood: 3 }, reqWorkbench: false },
    { id: 'workbench', icon: '🪚', en: 'Teslyar Workbench',    uk: 'Теслярський Верстак', cost: { wood: 8 },           reqWorkbench: false },
    { id: 'floor',     icon: '🟫', en: 'Zrub Timber Floor',    uk: 'Дерев’яний Поміст',    cost: { wood: 2 },           reqWorkbench: true },
    { id: 'wall',      icon: '🪵', en: 'Zrub Notched Log Wall',uk: 'Зрубна Стіна',         cost: { wood: 3 },           reqWorkbench: true },
    { id: 'door',      icon: '🚪', en: 'Zrub Cabin Doorway',   uk: 'Двері Зрубу [E]',      cost: { wood: 4 },           reqWorkbench: true },
    { id: 'roof',      icon: '🏠', en: 'Thatch Roof (Strikha)',uk: 'Солом’яна Стріха',     cost: { wood: 3 },           reqWorkbench: true },
    { id: 'palisade',  icon: '🛡️', en: 'Ostroh Palisade Wall', uk: 'Частокіл Острогу',     cost: { wood: 5 },           reqWorkbench: true },
    { id: 'bed',       icon: '🛏️', en: 'Straw & Fur Bed',      uk: 'Ложе (Сон до ранку)',  cost: { wood: 6, leather: 2 }, reqWorkbench: true },
    { id: 'forge',     icon: '⚒️', en: 'Horno Smelter & Forge',uk: 'Горно та Ковадло',     cost: { stone: 10, copper_ore: 3, wood: 5 }, reqWorkbench: true },
  ];

  class RusBuildingSystem {
    constructor(scene, world, aniso = 8) {
      this.scene = scene;
      this.world = world;
      this.lib = window.RUS_TEXTURES.getLibrary(aniso);

      this.placed = []; // { uid, id, pos, rotStep, group, collider, open, flame, light }
      this.nextUid = 1;

      this.buildMode = false;
      this.selectedIndex = 0;
      this.rotStep = 0; // 0..3 (multiples of 90 deg)

      this.ghostGroup = null;
      this.ghostPieceId = null;
      this.ghostValid = false;
      this.ghostPos = new THREE.Vector3();

      this.ghostMatOk = new THREE.MeshBasicMaterial({ color: 0x45f08a, transparent: true, opacity: 0.48, wireframe: false });
      this.ghostMatBad = new THREE.MeshBasicMaterial({ color: 0xf04848, transparent: true, opacity: 0.48, wireframe: false });
    }

    getPieces() {
      return PIECES;
    }

    getSelectedPiece() {
      return PIECES[this.selectedIndex];
    }

    selectPiece(idx) {
      this.selectedIndex = (idx + PIECES.length) % PIECES.length;
      this._rebuildGhost();
    }

    rotatePiece(delta = 1) {
      this.rotStep = (this.rotStep + delta + 4) % 4;
    }

    setBuildMode(on) {
      this.buildMode = on;
      if (!on && this.ghostGroup) {
        this.ghostGroup.visible = false;
      } else if (on) {
        this._rebuildGhost();
      }
    }

    _buildPieceMesh(id, forGhost = false) {
      const g = new THREE.Group();
      const L = this.lib;

      if (id === 'vatra') {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.88, 0.28, 9), L.stone);
        ring.position.y = 0.14;
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.85, 6), L.ember);
        cone.position.y = 0.55;
        cone.name = 'flame';
        g.add(ring, cone);
      } else if (id === 'workbench') {
        const top = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.16, 1.05), L.plank);
        top.position.y = 0.92;
        g.add(top);
        for (let sx of [-0.7, 0.7]) {
          for (let sz of [-0.38, 0.38]) {
            const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.9, 0.16), L.oakBark);
            leg.position.set(sx, 0.45, sz);
            g.add(leg);
          }
        }
        const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.65, 7), L.oakBark);
        stump.position.set(1.15, 0.32, 0);
        g.add(stump);
      } else if (id === 'floor') {
        const slab = new THREE.Mesh(new THREE.BoxGeometry(GRID, 0.18, GRID), L.plank);
        slab.position.y = 0.09;
        slab.receiveShadow = true;
        g.add(slab);
      } else if (id === 'wall') {
        const w = new THREE.Mesh(new THREE.BoxGeometry(GRID, WALL_H, 0.28), L.zrubLog);
        w.position.set(0, WALL_H * 0.5, -GRID * 0.5 + 0.14);
        w.castShadow = true;
        g.add(w);
      } else if (id === 'door') {
        const left = new THREE.Mesh(new THREE.BoxGeometry(0.65, WALL_H, 0.28), L.zrubLog);
        left.position.set(-0.92, WALL_H * 0.5, -GRID * 0.5 + 0.14);
        const right = new THREE.Mesh(new THREE.BoxGeometry(0.65, WALL_H, 0.28), L.zrubLog);
        right.position.set(0.92, WALL_H * 0.5, -GRID * 0.5 + 0.14);
        const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.45, 0.3), L.zrubLog);
        lintel.position.set(0, WALL_H - 0.22, -GRID * 0.5 + 0.14);

        const pivot = new THREE.Group();
        pivot.position.set(-0.58, 0, -GRID * 0.5 + 0.14);
        pivot.name = 'doorPivot';
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.16, WALL_H - 0.46, 0.14), L.plank);
        leaf.position.set(0.58, (WALL_H - 0.46) * 0.5, 0);
        pivot.add(leaf);
        g.add(left, right, lintel, pivot);
      } else if (id === 'roof') {
        const slope = new THREE.Mesh(new THREE.BoxGeometry(GRID + 0.16, 0.16, GRID * 1.38), L.thatch);
        slope.position.set(0, WALL_H + 0.85, 0);
        slope.rotation.x = Math.PI * 0.22;
        slope.castShadow = true;
        g.add(slope);
      } else if (id === 'palisade') {
        for (let i = -2; i <= 2; i++) {
          const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.24, 3.0, 6), L.oakBark);
          stake.position.set(i * 0.48, 1.5, -GRID * 0.5 + 0.2);
          stake.castShadow = true;
          g.add(stake);
        }
      } else if (id === 'bed') {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.38, 2.2), L.zrubLog);
        frame.position.y = 0.19;
        const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.18, 2.0), L.thatch);
        mattress.position.y = 0.44;
        const fur = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.12, 1.25), L.leather);
        fur.position.set(0, 0.53, 0.25);
        g.add(frame, mattress, fur);
      } else if (id === 'forge') {
        const furnace = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 1.85, 8), L.stone);
        furnace.position.set(-0.4, 0.92, 0);
        const core = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.3), L.ember);
        core.position.set(-0.4, 0.55, 0.68);
        const anvil = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.62, 0.36), L.chainmail);
        anvil.position.set(0.68, 0.31, 0.15);
        g.add(furnace, core, anvil);
      }

      if (forGhost) {
        g.traverse((obj) => {
          if (obj.isMesh) obj.material = this.ghostMatOk;
        });
      }
      return g;
    }

    _rebuildGhost() {
      if (this.ghostGroup) {
        this.scene.remove(this.ghostGroup);
        this.ghostGroup = null;
      }
      if (!this.buildMode) return;
      const piece = this.getSelectedPiece();
      this.ghostPieceId = piece.id;
      this.ghostGroup = this._buildPieceMesh(piece.id, true);
      this.scene.add(this.ghostGroup);
    }

    updateGhost(playerPos, camForward, hasMaterialsFn) {
      if (!this.buildMode) return;
      const piece = this.getSelectedPiece();
      if (!this.ghostGroup || this.ghostPieceId !== piece.id) this._rebuildGhost();

      const lookDist = 3.6;
      const rawX = playerPos.x + camForward.x * lookDist;
      const rawZ = playerPos.z + camForward.z * lookDist;

      // Snap structural Zrub pieces to 2.5m grid; free-snap utility pieces to 0.5m
      const snap = (piece.id === 'floor' || piece.id === 'wall' || piece.id === 'door' || piece.id === 'roof' || piece.id === 'palisade') ? GRID : 0.5;
      const sx = Math.round(rawX / snap) * snap;
      const sz = Math.round(rawZ / snap) * snap;
      let sy = this.world.getHeight(sx, sz);

      // Snap onto nearby placed floor height if building on a Zrub platform!
      for (const p of this.placed) {
        if (p.id === 'floor' && Math.abs(p.pos.x - sx) < GRID * 0.6 && Math.abs(p.pos.z - sz) < GRID * 0.6) {
          sy = Math.max(sy, p.pos.y + 0.16);
        }
      }

      this.ghostPos.set(sx, sy, sz);
      this.ghostGroup.visible = true;
      this.ghostGroup.position.copy(this.ghostPos);
      this.ghostGroup.rotation.y = this.rotStep * (Math.PI * 0.5);

      const st = this.getStatusAt(this.ghostPos);
      const stationOk = !piece.reqWorkbench || st.nearWorkbench;
      const aboveWater = sy >= this.world.getWaterLevel() - 0.05;
      const canAfford = hasMaterialsFn ? hasMaterialsFn(piece.cost) : true;
      this.ghostValid = stationOk && aboveWater && canAfford;

      const mat = this.ghostValid ? this.ghostMatOk : this.ghostMatBad;
      this.ghostGroup.traverse((obj) => {
        if (obj.isMesh) obj.material = mat;
      });
    }

    tryPlace(consumeMaterialsFn) {
      if (!this.buildMode || !this.ghostValid) return { ok: false, reason: 'Need materials or nearby Teslyar Workbench!' };
      const piece = this.getSelectedPiece();
      if (consumeMaterialsFn && !consumeMaterialsFn(piece.cost)) {
        return { ok: false, reason: 'Not enough materials!' };
      }
      this._spawnPlaced(piece.id, this.ghostPos.x, this.ghostPos.y, this.ghostPos.z, this.rotStep);
      return { ok: true, piece };
    }

    _spawnPlaced(id, x, y, z, rotStep) {
      const g = this._buildPieceMesh(id, false);
      g.position.set(x, y, z);
      g.rotation.y = rotStep * (Math.PI * 0.5);
      this.scene.add(g);

      let light = null;
      if (id === 'vatra' || id === 'forge') {
        light = new THREE.PointLight(0xff8c34, id === 'vatra' ? 1.8 : 1.4, 13, 2);
        light.position.set(0, 1.1, 0);
        g.add(light);
      }

      const rec = {
        uid: this.nextUid++,
        id,
        pos: new THREE.Vector3(x, y, z),
        rotStep,
        group: g,
        open: false,
        light,
        flame: g.getObjectByName('flame') || null,
      };
      this.placed.push(rec);
      return rec;
    }

    tryDemolish(playerPos, camForward, refundFn) {
      if (!this.buildMode || this.placed.length === 0) return null;
      const target = new THREE.Vector3(playerPos.x + camForward.x * 3.2, playerPos.y, playerPos.z + camForward.z * 3.2);
      let best = null;
      let bestDist = 2.6;
      for (const p of this.placed) {
        const d = p.pos.distanceTo(target);
        if (d < bestDist) {
          bestDist = d;
          best = p;
        }
      }
      if (!best) return null;

      this.scene.remove(best.group);
      this.placed.splice(this.placed.indexOf(best), 1);
      const spec = PIECES.find((x) => x.id === best.id);
      if (spec && refundFn) refundFn(spec.cost);
      return spec;
    }

    toggleDoor(rec) {
      rec.open = !rec.open;
      const pivot = rec.group.getObjectByName('doorPivot');
      if (pivot) pivot.rotation.y = rec.open ? Math.PI * 0.52 : 0;
    }

    getStatusAt(pos) {
      let nearFire = pos.distanceTo(new THREE.Vector3(0, this.world.getHeight(0, 0), 0)) < 7.5; // Sacred Kapyshche fire
      let nearWorkbench = false;
      let nearForge = false;
      let sheltered = false;
      let comfort = 1;

      for (const p of this.placed) {
        const dx = pos.x - p.pos.x;
        const dz = pos.z - p.pos.z;
        const distXZ = Math.hypot(dx, dz);
        if ((p.id === 'vatra' || p.id === 'forge') && distXZ < 8.5) nearFire = true;
        if (p.id === 'workbench' && distXZ < 16.0) nearWorkbench = true;
        if (p.id === 'forge' && distXZ < 8.5) nearForge = true;
        if (p.id === 'roof' && Math.abs(dx) < GRID * 0.72 && Math.abs(dz) < GRID * 0.78 && pos.y <= p.pos.y + WALL_H + 1.2) {
          sheltered = true;
        }
        if (p.id === 'bed' && distXZ < 7.0) comfort += 2;
      }
      if (nearFire) comfort += 1;
      if (sheltered) comfort += 2;
      return { nearFire, nearWorkbench, nearForge, sheltered, rested: nearFire && sheltered, comfort };
    }

    getFloorHeightAt(x, z, curY) {
      let h = -Infinity;
      for (const p of this.placed) {
        if (p.id === 'floor' && Math.abs(x - p.pos.x) <= GRID * 0.52 && Math.abs(z - p.pos.z) <= GRID * 0.52) {
          if (curY >= p.pos.y - 0.35) h = Math.max(h, p.pos.y + 0.18);
        }
      }
      return h;
    }

    update(dt) {
      const t = performance.now() * 0.012;
      for (const p of this.placed) {
        if (p.flame) p.flame.scale.y = 0.88 + Math.sin(t + p.uid) * 0.18;
        if (p.light) p.light.intensity = 1.55 + Math.sin(t * 1.3 + p.uid) * 0.22;
      }
    }

    exportState() {
      return this.placed.map((p) => ({ id: p.id, x: +p.pos.x.toFixed(2), y: +p.pos.y.toFixed(2), z: +p.pos.z.toFixed(2), r: p.rotStep }));
    }

    importState(list) {
      for (const p of this.placed) this.scene.remove(p.group);
      this.placed.length = 0;
      if (!Array.isArray(list)) return;
      for (const item of list) {
        this._spawnPlaced(item.id, item.x, item.y, item.z, item.r || 0);
      }
    }
  }

  window.RUS_BUILDING = { RusBuildingSystem, PIECES };
})();
