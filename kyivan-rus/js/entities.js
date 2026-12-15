// VYRIY: CHRONICLES OF KYIVAN RUS' — Wildlife, Folklore Monsters, Night Raids & 3 Forsaken Bosses

(function () {
  'use strict';

  const ARCHETYPES = {
    boar: {
      en: 'Wild Polissia Boar', uk: 'Дикий Вепр', hp: 42, dmg: 11, speed: 4.5, aggroRange: 9.5,
      scale: 1.0, color: 0x593d2b, drops: [['boar_meat', 2, 1.0], ['leather', 2, 1.0], ['boar_tusk', 1, 0.85]],
    },
    woodling: {
      en: 'Dibrova Wood-Imp', uk: 'Лісовий Чугайстрик', hp: 65, dmg: 16, speed: 4.8, aggroRange: 14,
      scale: 1.05, color: 0x3b522c, drops: [['wood', 3, 1.0], ['ancient_acorn', 1, 0.72], ['honey', 1, 0.35]],
    },
    skeleton: {
      en: 'Kurhan Navsky Skeleton', uk: 'Навський Костяк', hp: 80, dmg: 21, speed: 4.3, aggroRange: 15,
      scale: 1.08, color: 0xd6cfc2, drops: [['flint', 2, 0.8], ['copper_ore', 1, 0.55]],
    },
    upir: {
      en: 'Prypiat Swamp Upir', uk: 'Болотний Упир', hp: 115, dmg: 27, speed: 5.2, aggroRange: 16,
      scale: 1.15, color: 0x3d4f49, drops: [['upir_fang', 1, 0.85], ['iron_ore', 2, 0.7]],
    },
    wolf: {
      en: 'Steppe Dire Wolf', uk: 'Степовий Вовк', hp: 95, dmg: 25, speed: 6.8, aggroRange: 18,
      scale: 1.05, color: 0x767a82, drops: [['boar_meat', 2, 1.0], ['leather', 3, 1.0]],
    },

    // 3 Forsaken Bosses of Kyivan Rus'
    tur_vepr: {
      isBoss: true, en: 'TUR-VEPR, IRON TUSK OF VELES', uk: 'ТУР-ВЕПР, ЗАЛІЗНЕ ІКЛО ВЕЛЕСА',
      hp: 360, dmg: 26, speed: 6.0, aggroRange: 45, scale: 2.35, color: 0x3a2418,
      drops: [['trophy_vepr', 1, 1.0], ['copper_ore', 6, 1.0], ['boar_meat', 5, 1.0]],
    },
    lisovyk: {
      isBoss: true, en: 'LISOVYK-CHORNOHOR, LORD OF THE DIBROVA', uk: 'ЛІСОВИК-ЧОРНОГОР, ВОЛОДАР ПРАЛІСУ',
      hp: 620, dmg: 36, speed: 4.7, aggroRange: 48, scale: 2.7, color: 0x2a4522,
      drops: [['trophy_lisovyk', 1, 1.0], ['bronze', 5, 1.0], ['oak_wood', 8, 1.0]],
    },
    zmiy: {
      isBoss: true, en: 'ZMIY HORYNYCH, THREE-HEADED DRAGON OF THE DNIPRO', uk: 'ЗМІЙ ГОРИНИЧ, ТРИГОЛОВИЙ ЗМІЙ ДНІПРА',
      hp: 950, dmg: 46, speed: 5.4, aggroRange: 55, scale: 2.9, color: 0x7a1c14,
      drops: [['trophy_zmiy', 1, 1.0], ['steel', 8, 1.0]],
    },
  };

  class RusEntityManager {
    constructor(scene, world, audio, aniso = 8) {
      this.scene = scene;
      this.world = world;
      this.audio = audio;
      this.lib = window.RUS_TEXTURES.getLibrary(aniso);

      this.entities = [];
      this.projectiles = []; // Dragon fireballs & Lisovyk root bolts
      this.activeBoss = null;
      this.respawnTimer = 18;

      this._seedInitialCreatures();
    }

    _seedInitialCreatures() {
      const rng = window.RUS_TEXTURES.mulberry32(988555);
      for (let i = 0; i < 42; i++) {
        const x = (rng() - 0.5) * (window.RUS_WORLD.WORLD_SIZE - 45);
        const z = (rng() - 0.5) * (window.RUS_WORLD.WORLD_SIZE - 45);
        if (Math.hypot(x, z) < 20) continue; // Safe buffer right around Kapyshche spawn
        const y = this.world.getHeight(x, z);
        const biome = this.world.getBiome(x, z);
        if (y < this.world.getWaterLevel() + (biome === 'swamp' ? -0.2 : 0.4)) continue;

        let kind = 'boar';
        if (biome === 'meadows') kind = rng() < 0.8 ? 'boar' : 'woodling';
        else if (biome === 'forest') kind = rng() < 0.65 ? 'woodling' : 'skeleton';
        else if (biome === 'swamp') kind = rng() < 0.65 ? 'upir' : 'skeleton';
        else kind = rng() < 0.75 ? 'wolf' : 'skeleton';

        this.spawn(kind, x, z);
      }
    }

    _buildMesh(kind, spec) {
      const g = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: spec.color, roughness: 0.8 });
      const eyeMat = kind === 'zmiy' || kind === 'upir' ? this.lib.ember : this.lib.perunRune;

      if (kind === 'boar' || kind === 'wolf' || kind === 'tur_vepr') {
        // Quadruped beast (Boar, Dire Wolf, or Giant Horned Tur-Vepr Boss!)
        const torso = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.65, 1.35), bodyMat);
        torso.position.y = 0.68;
        torso.castShadow = true;
        const head = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.52, 0.62), bodyMat);
        head.position.set(0, 0.78, -0.82);
        g.add(torso, head);

        // Tusks / Lightning Horns
        for (const sx of [-0.24, 0.24]) {
          const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.08, kind === 'tur_vepr' ? 0.85 : 0.36, 6), kind === 'tur_vepr' ? this.lib.perunRune : this.lib.vyshyvanka);
          tusk.position.set(sx, 0.88, -1.08);
          tusk.rotation.x = -0.5;
          g.add(tusk);
          const eye = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), eyeMat);
          eye.position.set(sx * 0.85, 0.92, -1.12);
          g.add(eye);
        }
        for (const lx of [-0.26, 0.26]) {
          for (const lz of [-0.45, 0.45]) {
            const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.52, 0.18), bodyMat);
            leg.position.set(lx, 0.26, lz);
            g.add(leg);
          }
        }
      } else if (kind === 'zmiy') {
        // ZMIY HORYNYCH — Three-Headed Winged Fire-Serpent!
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.25, 2.2), bodyMat);
        body.position.y = 1.1;
        body.castShadow = true;
        g.add(body);

        for (const hx of [-0.65, 0, 0.65]) {
          const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 1.35, 7), bodyMat);
          neck.position.set(hx, 2.05, -0.85);
          neck.rotation.x = -0.35;
          const maw = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.68), this.lib.tryzubShield);
          maw.position.set(hx, 2.58, -1.32);
          const jawGlow = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 6), this.lib.ember);
          jawGlow.position.set(hx, 2.52, -1.62);
          g.add(neck, maw, jawGlow);
        }
        // Spread dragon wings
        for (const wx of [-1, 1]) {
          const wing = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.08, 1.25), this.lib.tryzubShield);
          wing.position.set(wx * 1.45, 1.65, -0.1);
          wing.rotation.z = wx * 0.32;
          g.add(wing);
        }
      } else {
        // Humanoid Folklore Monster (Woodling, Skeleton, Swamp Upir, or towering antlered Lisovyk Boss!)
        const torso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.95, 0.38), kind === 'lisovyk' ? this.lib.darkPineBark : bodyMat);
        torso.position.y = 1.15;
        torso.castShadow = true;
        const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.42), bodyMat);
        head.position.y = 1.86;
        g.add(torso, head);

        for (const sx of [-0.11, 0.11]) {
          const eye = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.06), eyeMat);
          eye.position.set(sx, 1.88, -0.22);
          g.add(eye);
        }
        if (kind === 'lisovyk') {
          for (const ax of [-0.36, 0.36]) {
            const antler = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.1, 6), this.lib.oakBark);
            antler.position.set(ax, 2.45, 0);
            antler.rotation.z = -ax * 0.8;
            g.add(antler);
          }
        }
      }

      g.scale.setScalar(spec.scale);
      return g;
    }

    spawn(kind, x, z) {
      const spec = ARCHETYPES[kind];
      if (!spec) return null;
      const y = Math.max(this.world.getWaterLevel() - 0.1, this.world.getHeight(x, z));
      const group = this._buildMesh(kind, spec);
      group.position.set(x, y, z);
      this.scene.add(group);

      const ent = {
        kind,
        spec,
        group,
        pos: group.position,
        home: new THREE.Vector3(x, y, z),
        hp: spec.hp,
        maxHp: spec.hp,
        yaw: Math.random() * Math.PI * 2,
        wanderTimer: 2 + Math.random() * 4,
        attackCooldown: 0,
        specialCooldown: 4.5,
        staggerTimer: 0,
        hitFlash: 0,
        stagger(sec) { this.staggerTimer = sec; },
      };
      this.entities.push(ent);
      if (spec.isBoss) this.activeBoss = ent;
      return ent;
    }

    summonBoss(bossId, altarPos) {
      if (this.activeBoss && this.activeBoss.hp > 0) return this.activeBoss;
      const boss = this.spawn(bossId, altarPos.x + 3.2, altarPos.z + 2.5);
      if (this.audio) this.audio.playThunder();
      return boss;
    }

    damageEntity(ent, rawDmg, knockDir) {
      let dmg = rawDmg;
      const staggered = ent.staggerTimer > 0;
      if (staggered) dmg *= 2.0; // Valheim 2x Stagger Riposte!
      ent.hp -= Math.round(dmg);
      ent.hitFlash = 0.25;
      if (knockDir) {
        ent.pos.addScaledVector(knockDir, ent.spec.isBoss ? 0.35 : 0.95);
      }
      if (this.audio) this.audio.playHitFlesh();

      if (ent.hp <= 0) {
        this._killEntity(ent);
        return { killed: true, dmg: Math.round(dmg), staggered };
      }
      return { killed: false, dmg: Math.round(dmg), staggered };
    }

    _killEntity(ent) {
      this.scene.remove(ent.group);
      const idx = this.entities.indexOf(ent);
      if (idx !== -1) this.entities.splice(idx, 1);
      if (this.activeBoss === ent) this.activeBoss = null;

      for (const [itemId, count, chance] of ent.spec.drops) {
        if (Math.random() <= chance) {
          this.world.spawnDrop(itemId, count, ent.pos);
        }
      }
    }

    hitWithArrow(arrowPos, dmg) {
      for (const ent of this.entities) {
        const hitR = 0.95 * ent.spec.scale;
        const center = ent.pos.clone().add(new THREE.Vector3(0, 1.0 * ent.spec.scale, 0));
        if (center.distanceTo(arrowPos) <= hitR) {
          this.damageEntity(ent, dmg, null);
          return ent;
        }
      }
      return null;
    }

    applyFallingLogImpact(impactPos, dmg) {
      for (let i = this.entities.length - 1; i >= 0; i--) {
        const ent = this.entities[i];
        if (ent.pos.distanceTo(impactPos) < 3.5) {
          this.damageEntity(ent, dmg, null);
        }
      }
    }

    _fireBossProjectile(boss, targetPos) {
      const origin = boss.pos.clone().add(new THREE.Vector3(0, 2.2 * boss.spec.scale * 0.5, 0));
      const dir = new THREE.Vector3().subVectors(targetPos.clone().add(new THREE.Vector3(0, 1.1, 0)), origin).normalize();
      const mat = boss.kind === 'zmiy' ? this.lib.ember : this.lib.perunRune;
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.36, 8, 8), mat);
      mesh.position.copy(origin);
      this.scene.add(mesh);
      this.projectiles.push({
        mesh,
        vel: dir.multiplyScalar(boss.kind === 'zmiy' ? 17 : 13),
        dmg: boss.spec.dmg * 0.85,
        owner: boss,
        life: 3.6,
      });
    }

    update(dt, player) {
      // Night spawns / ambient population replenishment
      this.respawnTimer -= dt;
      if (this.respawnTimer <= 0 && this.entities.length < 44) {
        this.respawnTimer = this.world.isNight() ? 14 : 26;
        const ang = Math.random() * Math.PI * 2;
        const dist = 26 + Math.random() * 24;
        const sx = player.pos.x + Math.cos(ang) * dist;
        const sz = player.pos.z + Math.sin(ang) * dist;
        if (this.world.getHeight(sx, sz) > this.world.getWaterLevel() + 0.3) {
          const biome = this.world.getBiome(sx, sz);
          const kind = this.world.isNight()
            ? (biome === 'meadows' ? 'woodling' : 'skeleton')
            : (biome === 'swamp' ? 'upir' : biome === 'steppe' ? 'wolf' : biome === 'forest' ? 'woodling' : 'boar');
          this.spawn(kind, sx, sz);
        }
      }

      for (const ent of this.entities) {
        ent.attackCooldown = Math.max(0, ent.attackCooldown - dt);
        ent.specialCooldown = Math.max(0, ent.specialCooldown - dt);
        ent.hitFlash = Math.max(0, ent.hitFlash - dt);

        if (ent.staggerTimer > 0) {
          ent.staggerTimer -= dt;
          ent.group.rotation.z = Math.sin(performance.now() * 0.03) * 0.18;
          continue;
        }
        ent.group.rotation.z = 0;

        const toPlayer = new THREE.Vector3().subVectors(player.pos, ent.pos);
        const dist = toPlayer.length();
        const aggroR = ent.spec.aggroRange * (this.world.isNight() ? 1.25 : 1.0);

        if (dist < aggroR && player.hp > 0) {
          toPlayer.y = 0;
          if (toPlayer.lengthSq() > 0.001) {
            toPlayer.normalize();
            ent.yaw = Math.atan2(-toPlayer.x, -toPlayer.z);
          }

          const reach = 1.45 * ent.spec.scale;
          if (dist > reach) {
            ent.pos.addScaledVector(toPlayer, ent.spec.speed * dt);
          } else if (ent.attackCooldown <= 0) {
            ent.attackCooldown = ent.spec.isBoss ? 1.45 : 1.25;
            player.takeDamage(ent.spec.dmg, ent);
          }

          // Ranged boss attacks (Zmiy Horynych fireballs & Lisovyk forest bolts!)
          if (ent.spec.isBoss && ent.kind !== 'tur_vepr' && dist > 5.5 && ent.specialCooldown <= 0) {
            ent.specialCooldown = ent.kind === 'zmiy' ? 3.2 : 4.2;
            this._fireBossProjectile(ent, player.pos);
          } else if (ent.kind === 'tur_vepr' && dist > 6 && dist < 18 && ent.specialCooldown <= 0) {
            // Tur-Vepr thunder-horn charge burst!
            ent.specialCooldown = 5.0;
            ent.pos.addScaledVector(toPlayer, 3.6);
          }
        } else {
          // Idle / patrol around home
          ent.wanderTimer -= dt;
          if (ent.wanderTimer <= 0) {
            ent.wanderTimer = 3 + Math.random() * 4;
            ent.yaw = Math.random() * Math.PI * 2;
          }
          const dir = new THREE.Vector3(-Math.sin(ent.yaw), 0, -Math.cos(ent.yaw));
          ent.pos.addScaledVector(dir, ent.spec.speed * 0.32 * dt);
        }

        const gy = Math.max(this.world.getWaterLevel() - 0.15, this.world.getHeight(ent.pos.x, ent.pos.z));
        ent.pos.y = gy;
        ent.group.rotation.y = ent.yaw;
      }

      // Boss projectiles update
      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const p = this.projectiles[i];
        p.life -= dt;
        p.mesh.position.addScaledVector(p.vel, dt);
        let hit = p.life <= 0 || p.mesh.position.y <= this.world.getHeight(p.mesh.position.x, p.mesh.position.z);
        if (!hit && p.mesh.position.distanceTo(player.pos.clone().add(new THREE.Vector3(0, 1.1, 0))) < 1.25) {
          player.takeDamage(p.dmg, p.owner);
          hit = true;
        }
        if (hit) {
          this.scene.remove(p.mesh);
          this.projectiles.splice(i, 1);
        }
      }
    }
  }

  window.RUS_ENTITIES = { RusEntityManager, ARCHETYPES };
})();
