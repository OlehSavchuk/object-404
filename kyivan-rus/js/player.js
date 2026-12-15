// VYRIY: CHRONICLES OF KYIVAN RUS' — 3D Druzhyna Warrior, Valheim Food/Skills, Melee, Parry, Bow & Boat Sailing

(function () {
  'use strict';

  const BASE_HP = 35;
  const BASE_STAM = 60;
  const GRAVITY = 24.0;

  class DruzhynaPlayer {
    constructor(scene, camera, world, building, audio, aniso = 8) {
      this.scene = scene;
      this.camera = camera;
      this.world = world;
      this.building = building;
      this.audio = audio;
      this.lib = window.RUS_TEXTURES.getLibrary(aniso);

      const y0 = world.getHeight(0, 4.5);
      this.pos = new THREE.Vector3(0, y0, 4.5);
      this.spawnPoint = this.pos.clone();
      this.vel = new THREE.Vector3();
      this.facingYaw = 0;
      this.camYaw = 0;
      this.camPitch = 0.28;
      this.camDist = 5.4;

      // Valheim Vitals & 3-Slot Stomach System
      this.stomach = []; // Up to 3 [{ id, timer, maxDur, hp, stam, regen, icon, color }]
      this.maxHp = BASE_HP;
      this.hp = BASE_HP;
      this.maxStamina = BASE_STAM;
      this.stamina = BASE_STAM;
      this.staminaRegenDelay = 0;
      this.regenTickTimer = 0;

      // Equipment & Inventory
      this.inventory = { wood: 4, flint: 2, kalyna: 3, torch: 1, flint_axe: 1 };
      this.hotbar = ['flint_axe', 'torch', null, null, null, null, 'kalyna', null];
      this.activeSlot = 0;
      this.hasShield = false;
      this.armorTier = 0; // 0 = Vyshyvanka, 1 = Boar Leather, 2 = Druzhyna Chainmail & Helm

      // Valheim Skills (Level 1..100)
      this.skills = {
        woodcutting: { lv: 1, xp: 0, en: 'Woodcutting', uk: 'Лісорубство' },
        mining:      { lv: 1, xp: 0, en: 'Mining',      uk: 'Гірництво' },
        swords:      { lv: 1, xp: 0, en: 'Arms & Melee',uk: 'Звитяга Меча' },
        archery:     { lv: 1, xp: 0, en: 'Archery',     uk: 'Лук Русича' },
        running:     { lv: 1, xp: 0, en: 'Athletics',   uk: 'Біг' },
      };

      // Forsaken Power (from hung trophies at Kapyshche!)
      this.selectedPower = null; // 'tur_vepr' | 'lisovyk' | 'zmiy'
      this.powerActiveTimer = 0;
      this.powerCooldown = 0;

      // Action & Sailing state
      this.sailing = false;
      this.grounded = true;
      this.swimming = false;
      this.blocking = false;
      this.parryWindow = 0;
      this.invulnTimer = 0;
      this.rollTimer = 0;
      this.rollDir = new THREE.Vector3();
      this.attackTimer = 0;
      this.attackDur = 0;
      this.attackHeavy = false;
      this.attackHitDone = false;
      this.comboStep = 0;
      this.arrows = [];

      // Screen feedback
      this.damageFlash = 0;
      this.parryFlash = 0;

      this.keys = Object.create(null);
      this.uiOpen = false;
      this.active = false;
      this.sensitivity = 0.0024;

      // Callbacks wired by main.js
      this.onAttackHit = null;
      this.onInteract = null;
      this.onSkillUp = null;
      this.onToast = null;
      this.onToggleInventory = null;
      this.onToggleMap = null;
      this.onPause = null;
      this.onDeath = null;

      this._buildCharacterMesh();
      this._bindControls();
      this.refreshGearVisuals();
    }

    getCount(itemId) {
      return this.inventory[itemId] || 0;
    }

    hasMaterials(costObj) {
      for (const k in costObj) {
        if (this.getCount(k) < costObj[k]) return false;
      }
      return true;
    }

    consumeMaterials(costObj) {
      if (!this.hasMaterials(costObj)) return false;
      for (const k in costObj) {
        this.addItem(k, -costObj[k]);
      }
      return true;
    }

    refundMaterials(costObj) {
      for (const k in costObj) this.addItem(k, costObj[k]);
    }

    addItem(itemId, delta) {
      const next = (this.inventory[itemId] || 0) + delta;
      if (next <= 0) {
        delete this.inventory[itemId];
        for (let i = 0; i < this.hotbar.length; i++) {
          if (this.hotbar[i] === itemId) this.hotbar[i] = null;
        }
      } else {
        this.inventory[itemId] = next;
        const spec = window.RUS_ITEMS.ITEMS[itemId];
        if (spec && delta > 0) {
          if (spec.type === 'shield') this.hasShield = true;
          if (spec.type === 'armor' && spec.tier > this.armorTier) this.armorTier = spec.tier;
          if ((spec.type === 'weapon' || spec.type === 'tool' || spec.type === 'food' || spec.type === 'potion') && !this.hotbar.includes(itemId)) {
            const empty = this.hotbar.indexOf(null);
            if (empty !== -1) this.hotbar[empty] = itemId;
          }
          this.refreshGearVisuals();
        }
      }
    }

    gainSkillXp(key, amount) {
      const sk = this.skills[key];
      if (!sk) return;
      const mult = this._lastRested ? 1.35 : 1.0;
      sk.xp += amount * mult;
      const needed = 18 + sk.lv * 10;
      if (sk.xp >= needed) {
        sk.xp -= needed;
        sk.lv++;
        if (this.audio) this.audio.playLevelUp();
        if (this.onSkillUp) this.onSkillUp(sk);
      }
    }

    tryEatOrDrink(itemId) {
      const spec = window.RUS_ITEMS.ITEMS[itemId];
      if (!spec || this.getCount(itemId) <= 0) return false;

      if (spec.type === 'potion') {
        this.addItem(itemId, -1);
        this.hp = Math.min(this.maxHp, this.hp + spec.healHp);
        this.stamina = Math.min(this.maxStamina, this.stamina + spec.healStam);
        if (this.audio) this.audio.playEat();
        if (this.onToast) this.onToast('Drank Kyivan Honey Mead! (+60 HP / +65 Stam)');
        return true;
      }

      if (spec.type !== 'food') return false;
      const existing = this.stomach.find((s) => s.id === itemId);
      if (existing && existing.timer > existing.maxDur * 0.5) {
        if (this.onToast) this.onToast('Already full on ' + spec.en + '!');
        return false;
      }
      if (!existing && this.stomach.length >= 3) {
        if (this.onToast) this.onToast('All 3 stomach slots are full!');
        return false;
      }

      this.addItem(itemId, -1);
      if (existing) {
        existing.timer = spec.dur;
      } else {
        this.stomach.push({
          id: itemId,
          icon: spec.icon,
          color: spec.color,
          hp: spec.hp,
          stam: spec.stam,
          regen: spec.regen,
          timer: spec.dur,
          maxDur: spec.dur,
        });
      }
      this._recalcFoodCaps(true);
      if (this.audio) this.audio.playEat();
      if (this.onToast) this.onToast(`Ate ${spec.en} (+${spec.hp} Max HP, +${spec.stam} Stamina)`);
      return true;
    }

    _recalcFoodCaps(boostCurrent = false) {
      let addHp = 0;
      let addStam = 0;
      for (const s of this.stomach) {
        const fade = Math.max(0.35, Math.min(1, s.timer / (s.maxDur * 0.35)));
        addHp += Math.round(s.hp * fade);
        addStam += Math.round(s.stam * fade);
      }
      const prevMaxStam = this.maxStamina;
      this.maxHp = BASE_HP + addHp;
      this.maxStamina = BASE_STAM + addStam;
      if (boostCurrent) {
        this.hp = Math.min(this.maxHp, this.hp + 12);
        this.stamina = Math.min(this.maxStamina, this.stamina + Math.max(0, this.maxStamina - prevMaxStam));
      } else {
        this.hp = Math.min(this.maxHp, this.hp);
        this.stamina = Math.min(this.maxStamina, this.stamina);
      }
    }

    getActiveItemSpec() {
      const id = this.hotbar[this.activeSlot];
      return id ? window.RUS_ITEMS.ITEMS[id] : null;
    }

    selectHotbar(slot) {
      this.activeSlot = slot;
      const spec = this.getActiveItemSpec();
      if (spec && (spec.type === 'food' || spec.type === 'potion')) {
        this.tryEatOrDrink(spec.id);
      } else {
        this.building.setBuildMode(Boolean(spec && spec.kind === 'hammer'));
        this.refreshGearVisuals();
      }
    }

    _buildCharacterMesh() {
      const L = this.lib;
      this.root = new THREE.Group();
      this.body = new THREE.Group();
      this.root.add(this.body);

      const skinMat = new THREE.MeshStandardMaterial({ color: 0xdcb08e, roughness: 0.75 });
      const hairMat = new THREE.MeshStandardMaterial({ color: 0x3b2618, roughness: 0.85 });
      const pantsMat = new THREE.MeshStandardMaterial({ color: 0x293b56, roughness: 0.9 }); // Wide Rus' Sharovary trousers

      // Legs
      this.legL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.78, 0.26), pantsMat);
      this.legL.position.set(-0.17, 0.39, 0);
      this.legR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.78, 0.26), pantsMat);
      this.legR.position.set(0.17, 0.39, 0);
      this.body.add(this.legL, this.legR);

      // Torso (switches material from Vyshyvanka -> Leather -> Chainmail!)
      this.torso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.78, 0.36), L.vyshyvanka);
      this.torso.position.y = 1.16;
      this.torso.castShadow = true;
      this.body.add(this.torso);

      // Crimson Druzhyna Sash Belt
      const belt = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.12, 0.39), new THREE.MeshStandardMaterial({ color: 0x9c1b1b, roughness: 0.8 }));
      belt.position.y = 0.86;
      this.body.add(belt);

      // Head + Cossack/Rus' Mustache & Oseledets + Conical Nasal Helmet (visible at armorTier >= 2)
      this.head = new THREE.Group();
      this.head.position.y = 1.76;
      const skull = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.4, 0.38), skinMat);
      const mustache = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.07, 0.08), hairMat);
      mustache.position.set(0, -0.07, -0.2);
      const lock = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.32), hairMat);
      lock.position.set(0, 0.22, 0.04);
      this.helm = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.48, 8), L.steel);
      this.helm.position.y = 0.24;
      this.helm.visible = false;
      this.head.add(skull, mustache, lock, this.helm);
      this.body.add(this.head);

      // Left Arm & Chervlenyi Tryzub Kite/Almond Shield
      this.armL = new THREE.Group();
      this.armL.position.set(-0.42, 1.45, 0);
      const limbL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.65, 0.2), L.vyshyvanka);
      limbL.position.y = -0.26;
      this.armL.add(limbL);

      this.shieldMesh = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.96, 0.68), L.tryzubShield);
      this.shieldMesh.position.set(-0.14, -0.34, -0.14);
      this.shieldMesh.visible = false;
      this.armL.add(this.shieldMesh);
      this.body.add(this.armL);

      // Right Arm & Dynamic Weapon Mount
      this.armR = new THREE.Group();
      this.armR.position.set(0.42, 1.45, 0);
      const limbR = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.65, 0.2), L.vyshyvanka);
      limbR.position.y = -0.26;
      this.armR.add(limbR);

      this.weaponMount = new THREE.Group();
      this.weaponMount.position.set(0, -0.54, -0.12);
      this.armR.add(this.weaponMount);
      this.body.add(this.armR);

      this.torchLight = new THREE.PointLight(0xff9b3d, 0, 13, 2);
      this.torchLight.position.set(0.4, 1.7, -0.4);
      this.root.add(this.torchLight);

      this.scene.add(this.root);
    }

    refreshGearVisuals() {
      const L = this.lib;
      this.torso.material = this.armorTier >= 2 ? L.chainmail : this.armorTier === 1 ? L.leather : L.vyshyvanka;
      this.helm.visible = this.armorTier >= 2;
      this.shieldMesh.visible = this.hasShield;

      while (this.weaponMount.children.length > 0) {
        this.weaponMount.remove(this.weaponMount.children[0]);
      }

      const spec = this.getActiveItemSpec();
      this.torchLight.intensity = spec && spec.light ? 1.85 : 0;
      if (!spec) return;

      const haft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.85, 6), L.oakBark);
      haft.rotation.x = Math.PI * 0.5;
      haft.position.z = -0.3;

      if (spec.kind === 'axe' || spec.kind === 'pick' || spec.kind === 'hammer') {
        this.weaponMount.add(haft);
        const headMat = spec.id.includes('bronze') ? L.bronze : L.stone;
        const headGeo = spec.kind === 'pick' ? new THREE.BoxGeometry(0.52, 0.1, 0.1) : new THREE.BoxGeometry(0.26, 0.28, 0.09);
        const head = new THREE.Mesh(headGeo, headMat);
        head.position.set(0, 0.08, -0.66);
        this.weaponMount.add(head);
      } else if (spec.kind === 'sword' || spec.kind === 'melee') {
        const bladeMat = spec.id === 'rus_sword' ? L.steel : spec.id === 'bronze_sword' ? L.bronze : L.oakBark;
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 1.05), bladeMat);
        blade.position.z = -0.52;
        const guard = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.08), L.gold);
        guard.position.z = -0.08;
        this.weaponMount.add(blade, guard);
      } else if (spec.kind === 'torch') {
        this.weaponMount.add(haft);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), L.ember);
        tip.position.z = -0.74;
        this.weaponMount.add(tip);
      } else if (spec.kind === 'bow') {
        const arc = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.035, 6, 12, Math.PI), L.oakBark);
        arc.rotation.y = Math.PI * 0.5;
        arc.position.z = -0.18;
        this.weaponMount.add(arc);
      }
    }

    _bindControls() {
      const canvas = document.getElementById('game-canvas');
      if (canvas) {
        canvas.addEventListener('click', () => {
          if (this.active && !this.uiOpen && document.pointerLockElement !== canvas) {
            try { Promise.resolve(canvas.requestPointerLock?.()).catch(() => {}); } catch (_) {}
          }
        });
      }

      window.addEventListener('mousemove', (e) => {
        if (!this.active || this.uiOpen) return;
        if (document.pointerLockElement === canvas || this._dragging) {
          this.camYaw -= e.movementX * this.sensitivity;
          this.camPitch = Math.max(-0.22, Math.min(1.12, this.camPitch + e.movementY * this.sensitivity));
        }
      });

      window.addEventListener('wheel', (e) => {
        if (!this.active || this.uiOpen) return;
        if (this.building.buildMode) {
          this.building.rotatePiece(e.deltaY > 0 ? 1 : -1);
        } else {
          this.camDist = Math.max(2.6, Math.min(9.5, this.camDist + (e.deltaY > 0 ? 0.55 : -0.55)));
        }
      });

      window.addEventListener('contextmenu', (e) => e.preventDefault());

      window.addEventListener('mousedown', (e) => {
        if (!this.active || this.uiOpen) return;
        if (this.audio) this.audio.init();
        if (e.button === 0) {
          this._dragging = true;
          this._handlePrimaryAction(e.shiftKey);
        } else if (e.button === 1 && this.building.buildMode) {
          this._demolishTarget();
        } else if (e.button === 2) {
          this.blocking = true;
          this.parryWindow = 0.26; // Timed parry window!
        }
      });

      window.addEventListener('mouseup', (e) => {
        if (e.button === 0) this._dragging = false;
        if (e.button === 2) this.blocking = false;
      });

      window.addEventListener('keydown', (e) => {
        this.keys[e.code] = true;
        if (!this.active) return;

        if (e.code === 'Tab' || e.code === 'KeyI') {
          e.preventDefault();
          if (this.onToggleInventory) this.onToggleInventory();
          return;
        }
        if (e.code === 'KeyM') {
          if (this.onToggleMap) this.onToggleMap();
          return;
        }
        if (e.code === 'KeyP') {
          if (this.onPause) this.onPause();
          return;
        }
        if (this.uiOpen) return;

        if (e.code.startsWith('Digit')) {
          const n = parseInt(e.code.slice(5), 10);
          if (n >= 1 && n <= 8) this.selectHotbar(n - 1);
        } else if (e.code === 'KeyB') {
          if (this.getCount('hammer') > 0 || this.building.buildMode) {
            this.building.setBuildMode(!this.building.buildMode);
          } else if (this.onToast) {
            this.onToast("Craft a Carpenter's Hammer [TAB] (3 Wood, 2 Stone) to build!");
          }
        } else if (e.code === 'KeyR') {
          if (this.building.buildMode) this.building.rotatePiece(1);
          else this._handlePrimaryAction(true);
        } else if (e.code === 'KeyX' && this.building.buildMode) {
          this._demolishTarget();
        } else if (e.code === 'KeyE') {
          if (this.onInteract) this.onInteract();
        } else if (e.code === 'KeyF') {
          this.activateForsakenPower();
        } else if ((e.code === 'KeyC' || e.code === 'AltLeft') && !this.sailing) {
          this._startDodgeRoll();
        } else if (e.code === 'Space' && this.grounded && !this.sailing) {
          this.vel.y = 8.4;
          this.grounded = false;
        }
      });

      window.addEventListener('keyup', (e) => {
        this.keys[e.code] = false;
      });
    }

    _demolishTarget() {
      const fwd = this.getLookForwardXZ();
      const removed = this.building.tryDemolish(this.pos, fwd, (cost) => this.refundMaterials(cost));
      if (removed) {
        if (this.audio) this.audio.playChopWood();
        if (this.onToast) this.onToast(`Dismantled ${removed.en} (Materials refunded)`);
      }
    }

    getLookForwardXZ() {
      return new THREE.Vector3(-Math.sin(this.camYaw), 0, -Math.cos(this.camYaw)).normalize();
    }

    _handlePrimaryAction(heavy = false) {
      if (this.sailing) return;
      if (this.building.buildMode) {
        const res = this.building.tryPlace((cost) => this.consumeMaterials(cost));
        if (res.ok) {
          if (this.audio) this.audio.playBuildSnap();
        } else if (this.onToast) {
          this.onToast(res.reason);
        }
        return;
      }

      const spec = this.getActiveItemSpec();
      if (spec && (spec.type === 'food' || spec.type === 'potion')) {
        this.tryEatOrDrink(spec.id);
        return;
      }

      if (this.attackTimer > 0 || this.rollTimer > 0) return;
      const stamCost = heavy ? 16 : 9;
      if (this.stamina < stamCost) {
        if (this.onToast) this.onToast('Low Stamina!');
        return;
      }

      this.stamina -= stamCost;
      this.staminaRegenDelay = 0.85;
      this.facingYaw = this.camYaw;

      if (spec && spec.kind === 'bow') {
        this._shootArrow(spec);
        return;
      }

      this.attackHeavy = heavy;
      this.attackDur = heavy ? 0.56 : 0.36;
      this.attackTimer = this.attackDur;
      this.attackHitDone = false;
      this.comboStep = (this.comboStep + 1) % 3;
      if (this.audio) this.audio.playSwing(heavy);
    }

    _shootArrow(spec) {
      this.attackDur = 0.38;
      this.attackTimer = 0.38;
      this.attackHitDone = true;
      if (this.audio) this.audio.playBowShoot();

      const dir = new THREE.Vector3(
        -Math.sin(this.camYaw) * Math.cos(this.camPitch * 0.65),
        -Math.sin(this.camPitch * 0.65) + 0.11,
        -Math.cos(this.camYaw) * Math.cos(this.camPitch * 0.65)
      ).normalize();

      const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.75), this.lib.oakBark);
      mesh.position.copy(this.pos).add(new THREE.Vector3(0, 1.45, 0));
      mesh.lookAt(mesh.position.clone().add(dir));
      this.scene.add(mesh);
      const dmg = (spec.dmg || 26) * (1 + this.skills.archery.lv * 0.04);
      this.arrows.push({ mesh, vel: dir.multiplyScalar(34), dmg, life: 2.6 });
    }

    _startDodgeRoll() {
      if (this.rollTimer > 0 || this.stamina < 14) return;
      this.stamina -= 14;
      this.staminaRegenDelay = 0.7;
      this.rollTimer = 0.42;
      this.invulnTimer = 0.36;
      const fwd = this.getLookForwardXZ();
      this.rollDir.copy(fwd);
      if (this.audio) this.audio.playSwing(false);
    }

    activateForsakenPower() {
      if (!this.selectedPower) {
        if (this.onToast) this.onToast('Hang a Boss Trophy at the Kapyshche of Perun to unlock a Forsaken Power!');
        return;
      }
      if (this.powerCooldown > 0) {
        if (this.onToast) this.onToast(`Power recharging (${Math.ceil(this.powerCooldown)}s)`);
        return;
      }
      this.powerActiveTimer = 60;
      this.powerCooldown = 140;
      this.parryFlash = 1.0;
      if (this.audio) this.audio.playLevelUp();
      if (this.onToast) this.onToast('Forsaken Blessing of Perun Awakened! (60s)');
    }

    toggleBoatSailing() {
      const boat = this.world.boat;
      if (!boat) return false;
      if (this.sailing) {
        this.sailing = false;
        this.pos.set(boat.pos.x - 2.6, Math.max(0.2, this.world.getHeight(boat.pos.x - 2.6, boat.pos.z)), boat.pos.z);
        return true;
      }
      if (this.pos.distanceTo(boat.pos) < 5.2) {
        this.sailing = true;
        this.building.setBuildMode(false);
        return true;
      }
      return false;
    }

    takeDamage(rawDmg, attacker) {
      if (this.invulnTimer > 0 || this.hp <= 0) return { parried: false };

      if (this.blocking) {
        if (this.parryWindow > 0) {
          this.parryFlash = 1.0;
          if (this.audio) this.audio.playBlock(true);
          if (attacker && attacker.stagger) attacker.stagger(1.8);
          if (this.onToast) this.onToast('⚡ TIMED PARRY! (2x Riposte Damage!)');
          return { parried: true };
        }
        const blockMit = this.hasShield ? 0.80 : 0.48;
        rawDmg *= (1 - blockMit);
        this.stamina = Math.max(0, this.stamina - 8);
        if (this.audio) this.audio.playBlock(false);
      } else if (this.audio) {
        this.audio.playHitFlesh();
      }

      let armorVal = this.armorTier >= 2 ? 28 : this.armorTier === 1 ? 12 : 2;
      if (this.powerActiveTimer > 0 && this.selectedPower === 'lisovyk') armorVal += 16;
      const finalDmg = Math.max(2, Math.round(rawDmg * (40 / (40 + armorVal))));

      this.hp = Math.max(0, this.hp - finalDmg);
      this.damageFlash = 0.9;
      this.invulnTimer = 0.35;

      if (this.hp <= 0 && this.onDeath) {
        this.onDeath();
      }
      return { parried: false, dmg: finalDmg };
    }

    respawn() {
      this.sailing = false;
      this.pos.copy(this.spawnPoint);
      this.pos.y = Math.max(0.5, this.world.getHeight(this.pos.x, this.pos.z));
      this.vel.set(0, 0, 0);
      this.stomach.length = 0;
      this._recalcFoodCaps(false);
      this.hp = this.maxHp;
      this.stamina = this.maxStamina;
      this.damageFlash = 0;
    }

    update(dt, enemies, envStatus) {
      this._lastRested = Boolean(envStatus && envStatus.rested);
      this.damageFlash = Math.max(0, this.damageFlash - dt * 2.4);
      this.parryFlash = Math.max(0, this.parryFlash - dt * 2.8);
      this.parryWindow = Math.max(0, this.parryWindow - dt);
      this.invulnTimer = Math.max(0, this.invulnTimer - dt);
      this.powerActiveTimer = Math.max(0, this.powerActiveTimer - dt);
      this.powerCooldown = Math.max(0, this.powerCooldown - dt);

      // Tick Valheim 3-slot stomach durations & passive HP regen
      for (let i = this.stomach.length - 1; i >= 0; i--) {
        this.stomach[i].timer -= dt;
        if (this.stomach[i].timer <= 0) this.stomach.splice(i, 1);
      }
      this._recalcFoodCaps(false);

      this.regenTickTimer -= dt;
      if (this.regenTickTimer <= 0) {
        this.regenTickTimer = 2.0;
        let regen = 0.8;
        for (const s of this.stomach) regen += s.regen * 0.5;
        if (this._lastRested) regen *= 1.5;
        if (this.hp > 0 && this.hp < this.maxHp) this.hp = Math.min(this.maxHp, this.hp + regen);
      }

      // Stamina regeneration (boosted +50% by Rested, penalized -25% when Wet in storm!)
      if (this.staminaRegenDelay > 0) {
        this.staminaRegenDelay -= dt;
      } else {
        let stamRate = 15.0;
        if (this._lastRested) stamRate *= 1.55;
        if (envStatus && envStatus.wet) stamRate *= 0.78;
        this.stamina = Math.min(this.maxStamina, this.stamina + stamRate * dt);
      }

      const fwd = this.getLookForwardXZ();
      const right = new THREE.Vector3(-fwd.z, 0, fwd.x);

      // Chaika Riverboat Sailing Mode!
      if (this.sailing && this.world.boat) {
        const boat = this.world.boat;
        if (!this.uiOpen) {
          if (this.keys.KeyA) boat.yaw += 1.25 * dt;
          if (this.keys.KeyD) boat.yaw -= 1.25 * dt;
          const thrust = (this.keys.KeyW ? 1 : 0) - (this.keys.KeyS ? 0.6 : 0);
          boat.sailOpen = thrust > 0;
          boat.speed += (thrust * 9.5 - boat.speed) * Math.min(1, dt * 2.2);
        }
        const bx = boat.pos.x - Math.sin(boat.yaw) * boat.speed * dt;
        const bz = boat.pos.z - Math.cos(boat.yaw) * boat.speed * dt;
        if (this.world.getHeight(bx, bz) < this.world.getWaterLevel() - 0.12) {
          boat.pos.x = bx;
          boat.pos.z = bz;
        } else {
          boat.speed *= -0.25;
        }
        boat.group.rotation.y = boat.yaw;
        boat.sailMesh.scale.y = boat.sailOpen ? 1.0 : 0.22;
        this.pos.set(boat.pos.x, boat.pos.y + 0.35, boat.pos.z);
        this.facingYaw = boat.yaw;
      } else {
        // On-foot movement, sprint, swimming & dodge roll
        const move = new THREE.Vector3();
        if (!this.uiOpen && this.active) {
          if (this.keys.KeyW) move.add(fwd);
          if (this.keys.KeyS) move.sub(fwd);
          if (this.keys.KeyD) move.add(right);
          if (this.keys.KeyA) move.sub(right);
        }

        let speed = 5.8 + this.skills.running.lv * 0.06;
        const sprinting = this.keys.ShiftLeft && move.lengthSq() > 0.01 && this.stamina > 2;
        if (sprinting) {
          speed *= 1.48;
          const drain = (this.powerActiveTimer > 0 && this.selectedPower === 'tur_vepr') ? 3.2 : 8.5;
          this.stamina = Math.max(0, this.stamina - drain * dt);
          this.staminaRegenDelay = 0.45;
          this.gainSkillXp('running', dt * 1.4);
        }
        if (this.blocking) speed *= 0.55;

        if (this.rollTimer > 0) {
          this.rollTimer -= dt;
          this.pos.addScaledVector(this.rollDir, 10.8 * dt);
        } else if (move.lengthSq() > 0.001) {
          move.normalize();
          this.pos.addScaledVector(move, speed * dt);
          this.facingYaw = Math.atan2(-move.x, -move.z);
          this._stepTimer = (this._stepTimer || 0) - dt * (sprinting ? 1.45 : 1.0);
          if (this._stepTimer <= 0 && this.grounded) {
            this._stepTimer = 0.42;
            if (this.audio) this.audio.playFootstep(this.swimming);
          }
        }

        // Clamp within world & collide gently with tree trunks
        const lim = window.RUS_WORLD.WORLD_SIZE * 0.46;
        this.pos.x = Math.max(-lim, Math.min(lim, this.pos.x));
        this.pos.z = Math.max(-lim, Math.min(lim, this.pos.z));
        for (const tr of this.world.trees) {
          const dx = this.pos.x - tr.pos.x;
          const dz = this.pos.z - tr.pos.z;
          const d = Math.hypot(dx, dz);
          const minR = tr.radius + 0.36;
          if (d < minR && d > 0.001) {
            this.pos.x = tr.pos.x + (dx / d) * minR;
            this.pos.z = tr.pos.z + (dz / d) * minR;
          }
        }

        // Gravity, placed Zrub floor support & Dnipro swimming
        const groundY = Math.max(this.world.getHeight(this.pos.x, this.pos.z), this.building.getFloorHeightAt(this.pos.x, this.pos.z, this.pos.y));
        const swimFloor = this.world.getWaterLevel() - 0.95;
        this.swimming = groundY < swimFloor && this.pos.y <= swimFloor + 0.08;

        this.vel.y -= GRAVITY * dt;
        this.pos.y += this.vel.y * dt;
        const floorTarget = Math.max(groundY, swimFloor);
        if (this.pos.y <= floorTarget) {
          this.pos.y = floorTarget;
          this.vel.y = 0;
          this.grounded = true;
        }
      }

      // Melee / Tool Swing Hit Frame
      if (this.attackTimer > 0) {
        this.attackTimer -= dt;
        if (!this.attackHitDone && this.attackTimer <= this.attackDur * 0.55) {
          this.attackHitDone = true;
          if (this.onAttackHit) this.onAttackHit(this.getActiveItemSpec(), this.attackHeavy);
        }
      }

      // Physical Arrows update
      for (let i = this.arrows.length - 1; i >= 0; i--) {
        const a = this.arrows[i];
        a.life -= dt;
        a.vel.y -= 9.5 * dt;
        a.mesh.position.addScaledVector(a.vel, dt);
        a.mesh.lookAt(a.mesh.position.clone().add(a.vel));

        let remove = a.life <= 0 || a.mesh.position.y <= this.world.getHeight(a.mesh.position.x, a.mesh.position.z);
        if (!remove && enemies) {
          const hit = enemies.hitWithArrow(a.mesh.position, a.dmg);
          if (hit) {
            this.gainSkillXp('archery', 4.5);
            remove = true;
          }
        }
        if (remove) {
          this.scene.remove(a.mesh);
          this.arrows.splice(i, 1);
        }
      }

      // Valheim Ground Drop Magnet Pickup!
      for (let i = this.world.drops.length - 1; i >= 0; i--) {
        const d = this.world.drops[i];
        const dist = d.mesh.position.distanceTo(this.pos);
        if (dist < 3.4) {
          d.mesh.position.lerp(this.pos, Math.min(1, dt * 9));
          if (dist < 1.15) {
            this.addItem(d.itemId, d.count);
            const spec = window.RUS_ITEMS.ITEMS[d.itemId];
            if (this.onToast && spec) this.onToast(`+${d.count} ${spec.icon} ${spec.en}`);
            this.scene.remove(d.mesh);
            this.world.drops.splice(i, 1);
          }
        }
      }

      // Update Building Ghost
      if (this.building.buildMode) {
        this.building.updateGhost(this.pos, fwd, (cost) => this.hasMaterials(cost));
      }

      // Animate warrior limbs & camera
      this.root.position.copy(this.pos);
      this.root.rotation.y = this.facingYaw;
      const walkCycle = (this.keys.KeyW || this.keys.KeyS || this.keys.KeyA || this.keys.KeyD) && !this.sailing ? Math.sin(performance.now() * 0.012) * 0.55 : 0;
      this.legL.rotation.x = walkCycle;
      this.legR.rotation.x = -walkCycle;
      this.armL.rotation.x = this.blocking ? -1.05 : -walkCycle * 0.5;
      if (this.attackTimer > 0) {
        const p = 1 - this.attackTimer / Math.max(0.01, this.attackDur);
        this.armR.rotation.x = -1.9 + Math.sin(p * Math.PI) * 2.5;
      } else {
        this.armR.rotation.x = walkCycle * 0.5;
      }

      const target = this.pos.clone().add(new THREE.Vector3(0, 1.55, 0));
      const cx = target.x + Math.sin(this.camYaw) * Math.cos(this.camPitch) * this.camDist;
      const cy = target.y + Math.sin(this.camPitch) * this.camDist;
      const cz = target.z + Math.cos(this.camYaw) * Math.cos(this.camPitch) * this.camDist;
      const minCamY = this.world.getHeight(cx, cz) + 0.45;
      this.camera.position.set(cx, Math.max(minCamY, cy), cz);
      this.camera.lookAt(target);
    }
  }

  window.RUS_PLAYER = { DruzhynaPlayer };
})();
