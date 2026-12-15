// VYRIY: CHRONICLES OF KYIVAN RUS' — Main Coordinator, HUD, Crafting Modal, Biome Maps & Homestead Save/Load

(function () {
  'use strict';

  const SAVE_KEY = 'vyriy_kyivan_rus_save_v1';

  const BIOME_NAMES = {
    en: { meadows: 'POLISSIA MEADOWS', forest: 'DARK DIBROVA', swamp: 'PRYPIAT SWAMPS', steppe: 'WILD KURHAN STEPPE' },
    uk: { meadows: 'ПОЛІСЬКІ ЛУКИ', forest: 'ЧОРНА ДІБРОВА', swamp: 'ПРИП’ЯТСЬКІ БОЛОТА', steppe: 'ДИКЕ ПОЛЕ І КУРГАНИ' },
  };

  class VyriyRusGame {
    constructor() {
      this.lang = 'en'; // Press [L] anytime to toggle 'en' <-> 'uk'
      this.canvas = document.getElementById('game-canvas');

      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        powerPreference: 'high-performance',
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const aniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.1, 320);

      this.audio = new window.RUS_AUDIO.RusAudioEngine();
      this.postfx = new window.RUS_POSTFX.RusPostFX(this.renderer);
      this.world = new window.RUS_WORLD.RusWorld(this.scene, aniso);
      this.building = new window.RUS_BUILDING.RusBuildingSystem(this.scene, this.world, aniso);
      this.entities = new window.RUS_ENTITIES.RusEntityManager(this.scene, this.world, this.audio, aniso);
      this.player = new window.RUS_PLAYER.DruzhynaPlayer(this.scene, this.camera, this.world, this.building, this.audio, aniso);

      this.toastTimer = 0;
      this.victoryShown = false;
      this.currentInteract = null;
      this._prebakeMapImage();
      this._bindUi();
      this._tryLoadGame();

      window.addEventListener('resize', () => {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.postfx.setSize();
      });

      this.clock = new THREE.Clock();
      this._loop();
    }

    t(enText, ukText) {
      return this.lang === 'uk' ? ukText : enText;
    }

    itemName(spec) {
      return this.lang === 'uk' ? spec.uk : spec.en;
    }

    showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      this.toastTimer = 3.2;
    }

    _bindUi() {
      this.safeLock = () => {
        try { Promise.resolve(this.canvas.requestPointerLock?.()).catch(() => {}); } catch (_) {}
      };

      document.getElementById('btn-start').addEventListener('click', () => {
        this.audio.init();
        document.getElementById('title-modal').classList.add('hidden');
        document.getElementById('hud').classList.remove('hidden');
        this.player.active = true;
        this.safeLock();
        this.showToast(this.t('Glory to Kyivan Rus! Gather Flint & Wood or press [TAB] to craft.', 'Слава Русі! Збирайте кремінь і дерево або натисніть [TAB] для ремесла.'));
      });

      document.getElementById('btn-lang-title').addEventListener('click', () => this.toggleLanguage());
      document.getElementById('btn-close-inv').addEventListener('click', () => this.toggleInventory(false));
      document.getElementById('btn-save').addEventListener('click', () => this.saveGame());
      document.getElementById('btn-close-map').addEventListener('click', () => this.toggleMap(false));
      document.getElementById('btn-continue-freeplay').addEventListener('click', () => {
        document.getElementById('victory-modal').classList.add('hidden');
        this.player.uiOpen = false;
        this.safeLock();
      });

      window.addEventListener('keydown', (e) => {
        if (e.code === 'KeyL') this.toggleLanguage();
      });

      this.player.onToast = (m) => this.showToast(m);
      this.player.onSkillUp = (sk) => this.showToast(`⬆️ ${this.lang === 'uk' ? sk.uk : sk.en} Lv.${sk.lv}!`);
      this.player.onAttackHit = (spec, heavy) => this._resolveAttackHit(spec, heavy);
      this.player.onInteract = () => this._executeInteract();
      this.player.onToggleInventory = () => this.toggleInventory();
      this.player.onToggleMap = () => this.toggleMap();
      this.player.onDeath = () => {
        this.showToast(this.t('Fallen in battle! Raroh carries your spirit back to your hearth...', 'Ви полягли у бою! Сокіл Рарог повертає вас до капища...'));
        setTimeout(() => this.player.respawn(), 900);
      };
    }

    toggleLanguage() {
      this.lang = this.lang === 'en' ? 'uk' : 'en';
      document.getElementById('btn-start').textContent = this.t("ENTER THE LANDS OF RUS’", 'УВІЙТИ В ЗЕМЛІ РУСІ');
      this.showToast(this.lang === 'uk' ? '🇺🇦 Мову перемкнено: Українська' : '🇬🇧 Language switched: English');
      if (!document.getElementById('inv-modal').classList.contains('hidden')) this._renderInventoryModal();
    }

    _resolveAttackHit(spec, heavy) {
      const fwd = this.player.getLookForwardXZ();
      const hitCenter = this.player.pos.clone().addScaledVector(fwd, 1.85);
      const mult = (heavy ? 1.65 : 1.0) * (this.player.powerActiveTimer > 0 && this.player.selectedPower === 'zmiy' ? 1.5 : 1.0);
      const baseDmg = (spec ? spec.dmg || 10 : 8) * mult;

      // 1. Check enemies in melee arc first
      let hitEnemy = false;
      for (let i = this.entities.entities.length - 1; i >= 0; i--) {
        const ent = this.entities.entities[i];
        if (ent.pos.distanceTo(hitCenter) < 1.85 + ent.spec.scale * 0.55) {
          const meleeBonus = 1 + this.player.skills.swords.lv * 0.04;
          const res = this.entities.damageEntity(ent, baseDmg * meleeBonus, fwd);
          this.player.gainSkillXp('swords', 3.5);
          if (res.staggered) this.showToast(`⚡ ${res.dmg} RIPOSTE!`);
          hitEnemy = true;
        }
      }
      if (hitEnemy) return;

      // 2. Chop trees (requires Axe or Flint Hatchet / Bronze Bartka)
      const axeTier = spec && spec.kind === 'axe' ? spec.axeTier : 0;
      for (const tr of this.world.trees) {
        if (tr.pos.distanceTo(hitCenter) < tr.radius + 1.5) {
          if (axeTier <= 0) {
            this.showToast(this.t('Equip a Flint Hatchet or Bartka Axe to fell trees!', 'Візьміть сокиру, щоб рубати дерева!'));
            return;
          }
          const barkMult = (this.player.powerActiveTimer > 0 && this.player.selectedPower === 'lisovyk') ? 1.4 : 1.0;
          const res = this.world.damageTree(tr, baseDmg * barkMult * (1 + this.player.skills.woodcutting.lv * 0.05), axeTier, this.player.pos);
          this.audio.playChopWood();
          if (res.hardTooTough) {
            this.showToast(this.t('Too hard! Seasoned Oak requires a Bronze Bartka Axe.', 'Занадто твердий дуб! Потрібна Бронзова Бартка.'));
          } else {
            this.player.gainSkillXp('woodcutting', 2.8);
          }
          return;
        }
      }

      // 3. Mine Stone, Copper Veins & Bog-Iron (requires Pickaxe)
      const pickTier = spec && spec.kind === 'pick' ? spec.pickTier : 0;
      for (const nd of this.world.nodes) {
        if (!nd.pickable && nd.pos.distanceTo(hitCenter) < 2.15) {
          if (pickTier <= 0) {
            this.showToast(this.t('Craft & equip a Pickaxe [TAB] to mine ore and stone!', 'Змайструйте Кайло [TAB], щоб добувати камінь та руду!'));
            return;
          }
          const res = this.world.damageNode(nd, baseDmg * (1 + this.player.skills.mining.lv * 0.05), pickTier);
          this.audio.playMineRock(nd.kind !== 'stone');
          if (res.tooHard) {
            this.showToast(this.t('Too tough! Prypiat Bog-Iron requires a Bronze Pickaxe.', 'Потрібне Бронзове Кайло для болотного заліза!'));
          } else {
            this.player.gainSkillXp('mining', 3.0);
          }
          return;
        }
      }
    }

    _findContextInteract() {
      const p = this.player.pos;
      if (this.player.sailing) {
        return { type: 'boat', label: this.t('[E] Disembark Chaika Boat', '[E] Зійти з Чайки') };
      }
      if (this.world.boat && p.distanceTo(this.world.boat.pos) < 4.8) {
        return { type: 'boat', label: this.t('[E] Board Rus’ Chaika Longboat', '[E] Сісти в Лодью-Чайку') };
      }

      // Pickable wild resources (Flint, Kalyna, Mushrooms, Honey)
      for (const nd of this.world.nodes) {
        if (nd.pickable && nd.pos.distanceTo(p) < 2.6) {
          const mapId = nd.kind === 'flint' ? 'flint' : nd.kind;
          const spec = window.RUS_ITEMS.ITEMS[mapId];
          return { type: 'pickup', node: nd, label: `[E] ${spec ? this.itemName(spec) : nd.kind}` };
        }
      }

      // Placed Doors & Straw Beds
      for (const b of this.building.placed) {
        if (b.id === 'door' && b.pos.distanceTo(p) < 2.8) {
          return { type: 'door', rec: b, label: this.t('[E] Open / Close Zrub Door', '[E] Відчинити / Зачинити Двері') };
        }
        if (b.id === 'bed' && b.pos.distanceTo(p) < 2.8) {
          return { type: 'bed', rec: b, label: this.t('[E] Claim Hearth Bed & Sleep Till Dawn', '[E] Переспати ніч до світанку') };
        }
      }

      // Chronicle Runestones
      for (const ls of this.world.loreStones) {
        if (ls.pos.distanceTo(p) < 3.0) {
          return { type: 'lore', stone: ls, label: `[E] ${ls.title}` };
        }
      }

      // Boss Summoning Altars
      for (const al of this.world.altars) {
        if (al.pos.distanceTo(p) < 4.2) {
          return { type: 'altar', altar: al, label: `[E] ${al.name} (${al.reqCount}x ${al.reqLabel})` };
        }
      }

      // Kapyshche of Perun Trophy Idols
      for (const hk of this.world.trophyHooks) {
        if (hk.pos.distanceTo(p) < 3.2) {
          const lbl = hk.hung
            ? `[E] Activate Power: ${hk.powerName}`
            : `[E] Hang ${hk.bossName} Trophy`;
          return { type: 'hook', hook: hk, label: lbl };
        }
      }
      return null;
    }

    _executeInteract() {
      const ctx = this.currentInteract;
      if (!ctx) return;

      if (ctx.type === 'boat') {
        this.player.toggleBoatSailing();
      } else if (ctx.type === 'pickup') {
        const [itemId, cnt] = this.world.pickupNode(ctx.node);
        this.player.addItem(itemId, cnt);
        this.audio.playEat();
        const spec = window.RUS_ITEMS.ITEMS[itemId];
        this.showToast(`+${cnt} ${spec.icon} ${this.itemName(spec)}`);
      } else if (ctx.type === 'door') {
        this.building.toggleDoor(ctx.rec);
        this.audio.playBuildSnap();
      } else if (ctx.type === 'bed') {
        const st = this.building.getStatusAt(ctx.rec.pos);
        this.player.spawnPoint.copy(ctx.rec.pos);
        if (!st.nearFire) {
          this.showToast(this.t('Spawn set! Build a Vatra Campfire nearby to sleep through the night.', 'Точку відродження збережено! Розпаліть поруч Ватру для сну.'));
        } else {
          this.world.timeOfDay = 0.27;
          this.world.dayNumber++;
          this.player.hp = this.player.maxHp;
          this.player.stamina = this.player.maxStamina;
          this.audio.playLevelUp();
          this.showToast(this.t(`Day ${this.world.dayNumber} dawns over the Dnipro! Rested & healed.`, `Настав День ${this.world.dayNumber} над Дніпром! Сили відновлено.`));
          this.saveGame(true);
        }
      } else if (ctx.type === 'lore') {
        const al = this.world.altars.find((a) => a.bossId === ctx.stone.revealBossId);
        if (al) al.discovered = true;
        this.showToast(`📜 ${ctx.stone.text}`);
      } else if (ctx.type === 'altar') {
        const al = ctx.altar;
        if (this.player.getCount(al.reqItem) < al.reqCount) {
          this.showToast(this.t(`Offer ${al.reqCount}x ${al.reqLabel} to summon this Forsaken Beast!`, `Потрібно ${al.reqCount}x ${al.reqLabel} для виклику!`));
          return;
        }
        this.player.addItem(al.reqItem, -al.reqCount);
        const boss = this.entities.summonBoss(al.bossId, al.pos);
        if (boss) this.showToast(`⚡ ${this.itemName(boss.spec)} AWAKENS!`);
      } else if (ctx.type === 'hook') {
        const hk = ctx.hook;
        if (!hk.hung) {
          if (this.player.getCount(hk.trophyId) <= 0) {
            this.showToast(this.t(`Slay ${hk.bossName} first to claim its Trophy!`, `Здолайте ${hk.bossName}, щоб здобути трофей!`));
            return;
          }
          this.player.addItem(hk.trophyId, -1);
          this.world.hangTrophy(hk);
          this.player.selectedPower = hk.id;
          this.audio.playThunder();
          this.showToast(`⚡ Hung Trophy! Selected Power [F]: ${hk.powerName}`);
          if (this.world.trophyHooks.every((x) => x.hung) && !this.victoryShown) {
            this.victoryShown = true;
            this.player.uiOpen = true;
            document.exitPointerLock?.();
            document.getElementById('victory-modal').classList.remove('hidden');
          }
        } else {
          this.player.selectedPower = hk.id;
          this.showToast(`⚡ Selected Forsaken Power [F]: ${hk.powerName}`);
        }
      }
    }

    toggleInventory(force) {
      const modal = document.getElementById('inv-modal');
      const open = force !== undefined ? force : modal.classList.contains('hidden');
      if (open) {
        document.getElementById('map-modal').classList.add('hidden');
        this._renderInventoryModal();
        modal.classList.remove('hidden');
        this.player.uiOpen = true;
        document.exitPointerLock?.();
      } else {
        modal.classList.add('hidden');
        this.player.uiOpen = false;
        this.safeLock();
      }
    }

    _renderInventoryModal() {
      const ITEMS = window.RUS_ITEMS.ITEMS;
      const RECIPES = window.RUS_ITEMS.RECIPES;
      const st = this.building.getStatusAt(this.player.pos);

      const stations = [this.t('Handcraft', 'Ручне ремесло')];
      if (st.nearFire) stations.push('🔥 Vatra');
      if (st.nearWorkbench) stations.push('🪚 Workbench');
      if (st.nearForge) stations.push('⚒️ Horno Forge');
      document.getElementById('inv-stations-label').textContent = `${this.t('STATIONS', 'МАЙСТЕРНІ')}: ${stations.join(' • ')}`;

      // Bag items
      const bagEl = document.getElementById('bag-grid');
      bagEl.innerHTML = '';
      Object.keys(this.player.inventory).forEach((id) => {
        const cnt = this.player.inventory[id];
        const spec = ITEMS[id];
        if (!spec || cnt <= 0) return;
        const div = document.createElement('div');
        div.className = 'bag-item';
        div.innerHTML = `<span>${spec.icon} ${this.itemName(spec)}</span><b>x${cnt}</b>`;
        div.addEventListener('click', () => {
          if (spec.type === 'food' || spec.type === 'potion') {
            this.player.tryEatOrDrink(id);
          } else if (spec.type === 'weapon' || spec.type === 'tool') {
            let slot = this.player.hotbar.indexOf(id);
            if (slot === -1) {
              slot = this.player.hotbar.indexOf(null);
              if (slot === -1) slot = this.player.activeSlot;
              this.player.hotbar[slot] = id;
            }
            this.player.selectHotbar(slot);
            this.showToast(`${this.t('Equipped', 'Споряджено')}: ${this.itemName(spec)}`);
          }
          this._renderInventoryModal();
        });
        bagEl.appendChild(div);
      });

      // Skills readout
      const skEl = document.getElementById('skills-list');
      skEl.innerHTML = Object.values(this.player.skills)
        .map((s) => `<div>• <b>${this.lang === 'uk' ? s.uk : s.en}</b>: Lv.${s.lv}</div>`)
        .join('');

      // Crafting & Cooking & Smelting recipes
      const recEl = document.getElementById('recipe-list');
      recEl.innerHTML = '';
      RECIPES.forEach((r) => {
        const outSpec = ITEMS[r.out];
        const stOk = !r.station || (r.station === 'fire' && st.nearFire) || (r.station === 'workbench' && st.nearWorkbench) || (r.station === 'forge' && st.nearForge);
        const afford = this.player.hasMaterials(r.cost);
        const costStr = Object.entries(r.cost).map(([k, v]) => `${v} ${ITEMS[k].icon}`).join(' ');
        const stBadge = r.station ? ` [${r.station.toUpperCase()}]` : '';

        const row = document.createElement('div');
        row.className = 'recipe-row' + (stOk && afford ? '' : ' locked');
        row.innerHTML = `<span>${outSpec.icon} <b>${this.itemName(outSpec)}</b>${r.count > 1 ? ' x' + r.count : ''}<small style="color:var(--muted)">${stBadge}</small></span><span>${costStr}</span>`;
        row.addEventListener('click', () => {
          if (!stOk) {
            this.showToast(this.t(`Requires nearby ${r.station}! Build one with [B].`, `Потрібна майстерня (${r.station}) поруч!`));
            return;
          }
          if (!this.player.consumeMaterials(r.cost)) {
            this.showToast(this.t('Missing ingredients!', 'Не вистачає ресурсів!'));
            return;
          }
          this.player.addItem(r.out, r.count);
          this.audio.playBuildSnap();
          this.showToast(`${this.t('Crafted', 'Виготовлено')}: ${outSpec.icon} ${this.itemName(outSpec)}`);
          this._renderInventoryModal();
        });
        recEl.appendChild(row);
      });
    }

    toggleMap(force) {
      const modal = document.getElementById('map-modal');
      const open = force !== undefined ? force : modal.classList.contains('hidden');
      if (open) {
        document.getElementById('inv-modal').classList.add('hidden');
        this._drawMapCanvas(document.getElementById('worldmap-canvas'), false);
        modal.classList.remove('hidden');
        this.player.uiOpen = true;
        document.exitPointerLock?.();
      } else {
        modal.classList.add('hidden');
        this.player.uiOpen = false;
        this.safeLock();
      }
    }

    _prebakeMapImage() {
      const size = 210;
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const ctx = c.getContext('2d');
      const img = ctx.createImageData(size, size);
      const W = window.RUS_WORLD.WORLD_SIZE;

      for (let py = 0; py < size; py++) {
        for (let px = 0; px < size; px++) {
          const wx = (px / size - 0.5) * W;
          const wz = (py / size - 0.5) * W;
          const h = this.world.getHeight(wx, wz);
          const b = this.world.getBiome(wx, wz);
          let r = 34, g = 98, bl = 136; // Dnipro water
          if (h >= 0.05) {
            if (b === 'meadows') { r = 98; g = 136; bl = 62; }
            else if (b === 'forest') { r = 46; g = 76; bl = 42; }
            else if (b === 'swamp') { r = 64; g = 74; bl = 48; }
            else { r = 162; g = 142; bl = 74; } // Kurhan Steppe
          }
          const idx = (py * size + px) * 4;
          img.data[idx] = r;
          img.data[idx + 1] = g;
          img.data[idx + 2] = bl;
          img.data[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      this.mapBaseCanvas = c;
    }

    _drawMapCanvas(canvas, zoomToPlayer = true) {
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      const W = window.RUS_WORLD.WORLD_SIZE;
      ctx.clearRect(0, 0, w, h);

      if (zoomToPlayer) {
        const zoom = 2.6;
        const normX = this.player.pos.x / W + 0.5;
        const normZ = this.player.pos.z / W + 0.5;
        const sw = this.mapBaseCanvas.width / zoom;
        const sx = normX * this.mapBaseCanvas.width - sw * 0.5;
        const sy = normZ * this.mapBaseCanvas.height - sw * 0.5;
        ctx.fillStyle = '#183f56';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(this.mapBaseCanvas, sx, sy, sw, sw, 0, 0, w, h);

        const toMini = (wx, wz) => [
          w * 0.5 + ((wx - this.player.pos.x) / (W / zoom)) * w,
          h * 0.5 + ((wz - this.player.pos.z) / (W / zoom)) * h,
        ];
        this._drawMapIcons(ctx, toMini);
      } else {
        ctx.drawImage(this.mapBaseCanvas, 0, 0, w, h);
        const toFull = (wx, wz) => [(wx / W + 0.5) * w, (wz / W + 0.5) * h];
        this._drawMapIcons(ctx, toFull);
      }
    }

    _drawMapIcons(ctx, proj) {
      // Kapyshche Spawn
      const [kx, kz] = proj(0, 0);
      ctx.fillStyle = '#ffd55e';
      ctx.beginPath(); ctx.arc(kx, kz, 4.5, 0, Math.PI * 2); ctx.fill();

      // Placed Homestead buildings
      ctx.fillStyle = '#e8a654';
      for (const p of this.building.placed) {
        const [bx, bz] = proj(p.pos.x, p.pos.z);
        ctx.fillRect(bx - 2, bz - 2, 4, 4);
      }

      // Chaika Boat
      if (this.world.boat) {
        const [sx, sz] = proj(this.world.boat.pos.x, this.world.boat.pos.z);
        ctx.fillStyle = '#6fe3ff';
        ctx.beginPath(); ctx.arc(sx, sz, 4, 0, Math.PI * 2); ctx.fill();
      }

      // Boss Altars
      for (const al of this.world.altars) {
        const [ax, az] = proj(al.pos.x, al.pos.z);
        ctx.fillStyle = '#ff4d4d';
        ctx.beginPath(); ctx.arc(ax, az, 5, 0, Math.PI * 2); ctx.fill();
      }

      // Player Arrow
      const [px, pz] = proj(this.player.pos.x, this.player.pos.z);
      ctx.save();
      ctx.translate(px, pz);
      ctx.rotate(-this.player.camYaw);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(0, -6); ctx.lineTo(4.5, 5); ctx.lineTo(-4.5, 5); ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    _updateHud(envStatus) {
      const ITEMS = window.RUS_ITEMS.ITEMS;

      // Hotbar 1-8
      const hb = document.getElementById('hotbar');
      let hbHtml = '';
      for (let i = 0; i < 8; i++) {
        const id = this.player.hotbar[i];
        const spec = id ? ITEMS[id] : null;
        const cnt = id ? this.player.getCount(id) : 0;
        hbHtml += `<div class="hot-slot${i === this.player.activeSlot ? ' active' : ''}" data-slot="${i}">
          <span class="hot-key">${i + 1}</span>
          <span>${spec ? spec.icon : ''}</span>
          <span class="hot-cnt">${cnt > 1 ? cnt : ''}</span>
        </div>`;
      }
      if (this._lastHbHtml !== hbHtml) {
        hb.innerHTML = hbHtml;
        this._lastHbHtml = hbHtml;
        hb.querySelectorAll('.hot-slot').forEach((el) => {
          el.addEventListener('click', () => this.player.selectHotbar(parseInt(el.dataset.slot, 10)));
        });
      }

      // Status badges
      const badges = [];
      if (envStatus.nearFire) badges.push(`<span class="badge">🔥 ${this.t('Vatra Fire', 'Біля Ватри')}</span>`);
      if (envStatus.sheltered) badges.push(`<span class="badge">🏠 ${this.t('Sheltered', 'Під Стріхою')}</span>`);
      if (envStatus.rested) badges.push(`<span class="badge rested">✨ ${this.t('Rested (+55% Stam)', 'Спочилий (+55%)')}</span>`);
      if (envStatus.wet) badges.push(`<span class="badge wet">💧 ${this.t('Wet', 'Мокрий')}</span>`);
      if (this.player.sailing) badges.push(`<span class="badge">⛵ ${this.t('Sailing Chaika (W/S/A/D)', 'Плавання Чайкою')}</span>`);
      if (this.player.powerActiveTimer > 0) badges.push(`<span class="badge rested">⚡ Perun (${Math.ceil(this.player.powerActiveTimer)}s)</span>`);
      document.getElementById('status-bar').innerHTML = badges.join('');

      // 3-Slot Valheim Stomach + HP/Stamina bars
      const fs = document.getElementById('food-slots');
      let fsHtml = '';
      for (let i = 0; i < 3; i++) {
        const s = this.player.stomach[i];
        fsHtml += s
          ? `<div class="food-slot filled"><span>${s.icon}</span><span class="food-timer">${Math.ceil(s.timer / 60)}m</span></div>`
          : `<div class="food-slot"><span style="opacity:0.25">🍽️</span></div>`;
      }
      if (this._lastFsHtml !== fsHtml) { fs.innerHTML = fsHtml; this._lastFsHtml = fsHtml; }

      document.getElementById('hp-fill').style.width = `${(this.player.hp / this.player.maxHp) * 100}%`;
      document.getElementById('hp-txt').textContent = `${Math.ceil(this.player.hp)} / ${this.player.maxHp} HP`;
      document.getElementById('stam-fill').style.width = `${(this.player.stamina / this.player.maxStamina) * 100}%`;
      document.getElementById('stam-txt').textContent = `${Math.floor(this.player.stamina)} / ${this.player.maxStamina} STAM`;

      // Biome & Day caption
      const bKey = this.world.getBiome(this.player.pos.x, this.player.pos.z);
      document.getElementById('biome-label').textContent = BIOME_NAMES[this.lang][bKey];
      const wLabel = this.world.weather.toUpperCase();
      document.getElementById('day-label').textContent = `${this.t('DAY', 'ДЕНЬ')} ${this.world.dayNumber} • ${this.world.isNight() ? '🌙 NIGHT' : '☀️ ' + wLabel}`;

      // Build Palette Bar
      const bb = document.getElementById('build-bar');
      if (this.building.buildMode) {
        bb.classList.remove('hidden');
        const pieces = this.building.getPieces();
        const bpHtml = pieces.map((p, idx) => {
          const costTxt = Object.entries(p.cost).map(([k, v]) => `${v}${ITEMS[k].icon}`).join(' ');
          return `<div class="build-card${idx === this.building.selectedIndex ? ' active' : ''}" data-bidx="${idx}">
            <span class="ico">${p.icon}</span>
            <div>${(this.lang === 'uk' ? p.uk : p.en).split(' ')[0]}</div>
            <small style="color:var(--gold)">${costTxt}</small>
          </div>`;
        }).join('');
        if (this._lastBpHtml !== bpHtml) {
          const bpEl = document.getElementById('build-pieces');
          bpEl.innerHTML = bpHtml;
          this._lastBpHtml = bpHtml;
          bpEl.querySelectorAll('.build-card').forEach((el) => {
            el.addEventListener('click', () => this.building.selectPiece(parseInt(el.dataset.bidx, 10)));
          });
        }
      } else {
        bb.classList.add('hidden');
      }

      // Active Boss Bar
      const boss = this.entities.activeBoss;
      const bossWrap = document.getElementById('boss-bar-wrap');
      if (boss && boss.hp > 0 && boss.pos.distanceTo(this.player.pos) < 62) {
        bossWrap.classList.remove('hidden');
        document.getElementById('boss-title').textContent = this.itemName(boss.spec);
        document.getElementById('boss-hp-fill').style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
      } else {
        bossWrap.classList.add('hidden');
      }

      // Context prompt
      this.currentInteract = this._findContextInteract();
      const pr = document.getElementById('interact-prompt');
      if (this.currentInteract) {
        pr.textContent = this.currentInteract.label;
        pr.classList.remove('hidden');
      } else {
        pr.classList.add('hidden');
      }
    }

    saveGame(silent = false) {
      try {
        const data = {
          pos: [this.player.pos.x, this.player.pos.y, this.player.pos.z],
          inv: this.player.inventory,
          hotbar: this.player.hotbar,
          armorTier: this.player.armorTier,
          hasShield: this.player.hasShield,
          day: this.world.dayNumber,
          placed: this.building.exportState(),
          hung: this.world.trophyHooks.filter((h) => h.hung).map((h) => h.id),
        };
        localStorage.setItem(SAVE_KEY, JSON.stringify(data));
        if (!silent) this.showToast(this.t('💾 Homestead & Chronicle Saved!', '💾 Городище та літопис збережено!'));
      } catch (_) {}
    }

    _tryLoadGame() {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return;
        const d = JSON.parse(raw);
        if (d.pos) this.player.pos.set(d.pos[0], d.pos[1], d.pos[2]);
        if (d.inv) this.player.inventory = d.inv;
        if (Array.isArray(d.hotbar)) this.player.hotbar = d.hotbar;
        this.player.armorTier = d.armorTier || 0;
        this.player.hasShield = Boolean(d.hasShield);
        if (d.day) this.world.dayNumber = d.day;
        if (d.placed) this.building.importState(d.placed);
        if (Array.isArray(d.hung)) {
          for (const hk of this.world.trophyHooks) {
            if (d.hung.includes(hk.id)) this.world.hangTrophy(hk);
          }
        }
        this.player.refreshGearVisuals();
      } catch (_) {}
    }

    _loop() {
      requestAnimationFrame(() => this._loop());
      const dt = Math.min(0.05, this.clock.getDelta());

      if (this.toastTimer > 0) {
        this.toastTimer -= dt;
        if (this.toastTimer <= 0) document.getElementById('toast').classList.add('hidden');
      }

      const st = this.building.getStatusAt(this.player.pos);
      st.wet = (this.player.swimming || (this.world.rainIntensity > 0.45 && !st.sheltered)) && !st.nearFire;

      this.world.update(dt, this.player.pos, this.audio, (pos, dmg) => this.entities.applyFallingLogImpact(pos, dmg));
      this.building.update(dt);

      if (this.player.active) {
        this.player.update(dt, this.entities, st);
        this.entities.update(dt, this.player);
        this._updateHud(st);
        this._drawMapCanvas(document.getElementById('minimap-canvas'), true);

        const biome = this.world.getBiome(this.player.pos.x, this.player.pos.z);
        const mood = (this.entities.activeBoss && this.entities.activeBoss.pos.distanceTo(this.player.pos) < 55) ? 'boss' : biome;
        this.audio.update(dt, mood, this.world.rainIntensity, this.player.swimming || this.player.sailing ? 1 : 0);
      }

      this.postfx.render(this.scene, this.camera, {
        damageFlash: this.player.damageFlash,
        parryFlash: this.player.parryFlash,
        lightningFlash: this.world.lightningFlash,
        coldTint: (this.world.isNight() && !st.nearFire ? 0.55 : 0) + (st.wet ? 0.45 : 0),
      });
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    window.VYRIY_GAME = new VyriyRusGame();
  });
})();
