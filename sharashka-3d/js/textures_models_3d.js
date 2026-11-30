// 3D Procedural Canvas Textures, Articulated Character Models & Iconic Props for OBJECT-404 3D

(function () {
  const THREE = window.THREE;
  const texLoader = new THREE.TextureLoader();
  const cachedTextures = {};

  function makeCanvasTex(w, h, drawFn, repeatX = 1, repeatY = 1) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    drawFn(ctx, w, h);
    const tex = new THREE.CanvasTexture(c);
    if (repeatX > 1 || repeatY > 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    }
    return { tex, canvas: c, ctx };
  }

  // Shared Procedural Architectural & Prop Textures
  const ProcTextures = {
    stoneWall(rx = 4, ry = 2) {
      return makeCanvasTex(256, 256, (ctx, w, h) => {
        ctx.fillStyle = "#2b2933";
        ctx.fillRect(0, 0, w, h);
        const rows = 8;
        const bh = h / rows;
        for (let r = 0; r < rows; r++) {
          const cols = 4;
          const bw = w / cols;
          const off = (r % 2) * (bw * 0.5);
          for (let c = -1; c <= cols; c++) {
            const shade = 36 + ((r * 17 + c * 31) % 22);
            ctx.fillStyle = `rgb(${shade}, ${shade - 2}, ${shade + 6})`;
            ctx.fillRect(c * bw + off + 2, r * bh + 2, bw - 4, bh - 4);
          }
        }
      }, rx, ry).tex;
    },

    catacombStone(rx = 4, ry = 2) {
      return makeCanvasTex(256, 256, (ctx, w, h) => {
        ctx.fillStyle = "#191a22";
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 90; i++) {
          ctx.fillStyle = i % 9 === 0 ? "rgba(56,217,245,0.16)" : `rgba(45,48,60,${0.25 + (i % 5) * 0.1})`;
          ctx.fillRect((i * 47) % w, (i * 29) % h, 28, 16);
        }
      }, rx, ry).tex;
    },

    checkerTiles(rx = 8, ry = 8) {
      return makeCanvasTex(128, 128, (ctx, w, h) => {
        ctx.fillStyle = "#d8d0c0";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#3a5a4c";
        ctx.fillRect(0, 0, w / 2, h / 2);
        ctx.fillRect(w / 2, h / 2, w / 2, h / 2);
        ctx.strokeStyle = "rgba(0,0,0,0.2)";
        ctx.strokeRect(0, 0, w, h);
      }, rx, ry).tex;
    },

    cedarWood(rx = 3, ry = 3) {
      return makeCanvasTex(256, 256, (ctx, w, h) => {
        ctx.fillStyle = "#7a4b2a";
        ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 32) {
          ctx.fillStyle = y % 64 === 0 ? "#885430" : "#6e4223";
          ctx.fillRect(0, y + 1, w, 30);
          ctx.fillStyle = "rgba(30,15,5,0.35)";
          ctx.fillRect(0, y, w, 2);
        }
      }, rx, ry).tex;
    },

    snowGround(rx = 8, ry = 8) {
      return makeCanvasTex(256, 256, (ctx, w, h) => {
        ctx.fillStyle = "#dce6f2";
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 120; i++) {
          ctx.fillStyle = i % 2 === 0 ? "#eef5ff" : "#c5d4e8";
          ctx.beginPath();
          ctx.arc((i * 53) % w, (i * 97) % h, 6 + (i % 12), 0, Math.PI * 2);
          ctx.fill();
        }
      }, rx, ry).tex;
    },

    summerGrass(rx = 8, ry = 8) {
      return makeCanvasTex(256, 256, (ctx, w, h) => {
        ctx.fillStyle = "#3a6b35";
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 180; i++) {
          ctx.fillStyle = i % 7 === 0 ? "#f4d35e" : i % 11 === 0 ? "#5fa8d3" : "#4a8242";
          ctx.beginPath();
          ctx.arc((i * 67) % w, (i * 43) % h, i % 7 === 0 ? 3 : 7, 0, Math.PI * 2);
          ctx.fill();
        }
      }, rx, ry).tex;
    },

    chalkboard() {
      return makeCanvasTex(512, 256, (ctx, w, h) => {
        ctx.fillStyle = "#182c25";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "#6d4c3d";
        ctx.lineWidth = 14;
        ctx.strokeRect(0, 0, w, h);
        ctx.fillStyle = "rgba(240,245,240,0.88)";
        ctx.font = "bold 22px monospace";
        ctx.fillText("ПРОЄКТ «ЯДРЬОНА БІМБА-1»", 28, 44);
        ctx.font = "18px serif";
        ctx.fillText("iℏ ∂Ψ/∂t = ĤΨ   |   K_eff = 0.994 (Ключ Кравчука)", 28, 86);
        ctx.fillText("∑ P_k(x) · ω(x) = δ_jk  [Київ — Софія 50°27'N]", 28, 126);
        ctx.strokeStyle = "rgba(56,217,245,0.8)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let x = 30; x < 470; x += 6) {
          const y = 190 + Math.sin(x * 0.06) * 28 * Math.cos(x * 0.015);
          if (x === 30) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }).tex;
    },

    sovietPoster(textTop, textBot) {
      return makeCanvasTex(256, 360, (ctx, w, h) => {
        ctx.fillStyle = "#ebd9b4";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#b8292f";
        ctx.fillRect(14, 14, w - 28, 90);
        ctx.beginPath();
        ctx.moveTo(w / 2, 120);
        ctx.lineTo(w - 28, 250);
        ctx.lineTo(28, 250);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#1d1a24";
        ctx.font = "bold 22px monospace";
        ctx.textAlign = "center";
        ctx.fillText(textTop || "ТОВАРИШУ!", w / 2, 66);
        ctx.font = "bold 17px sans-serif";
        ctx.fillText(textBot || "ЖУЙ РІПУ РЕТЕЛЬНО!", w / 2, 305);
      }).tex;
    },

    cossackInscription() {
      return makeCanvasTex(512, 256, (ctx, w, h) => {
        ctx.fillStyle = "#252630";
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "#38d9f5";
        ctx.lineWidth = 3;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        // Cossack cross
        ctx.fillStyle = "rgba(56,217,245,0.75)";
        ctx.fillRect(68, 60, 14, 120);
        ctx.fillRect(35, 108, 80, 14);
        ctx.font = "italic 21px Georgia, serif";
        ctx.fillStyle = "#dce8f2";
        ctx.fillText("Року Божого 1775-го по зруйнуванні Січі", 135, 86);
        ctx.fillText("тут молився козак Кущівського куреня", 135, 124);
        ctx.fillText("Опанас Сокіл. Борітеся — воля не вмре!", 135, 162);
      }).tex;
    },

    xrayRecord() {
      return makeCanvasTex(256, 256, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "rgba(40, 175, 220, 0.78)";
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 118, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(215, 248, 255, 0.7)";
        ctx.lineWidth = 5;
        for (let r = -3; r <= 3; r++) {
          ctx.beginPath();
          ctx.ellipse(w / 2, h / 2 + r * 18, 65 - Math.abs(r) * 6, 10, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = "#111";
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 12, 0, Math.PI * 2);
        ctx.fill();
      }).tex;
    },

    createCinemaCanvas() {
      return makeCanvasTex(512, 288, (ctx, w, h) => {
        ctx.fillStyle = "#111";
        ctx.fillRect(0, 0, w, h);
      });
    }
  };

  function getPortraitTex(imgPath) {
    if (!cachedTextures[imgPath]) {
      cachedTextures[imgPath] = texLoader.load(imgPath);
    }
    return cachedTextures[imgPath];
  }

  function makeNameplateSprite(name, role, colorHex = "#ffd166") {
    const { tex, canvas } = makeCanvasTex(512, 128, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(12, 11, 18, 0.86)";
      ctx.strokeStyle = colorHex;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(16, 18, w - 32, h - 36, 22);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = colorHex;
      ctx.font = "bold 30px sans-serif";
      ctx.fillText(name, w / 2, 62);
      ctx.fillStyle = "#e8e0d2";
      ctx.font = "20px monospace";
      ctx.fillText(role, w / 2, 94);
    });
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(2.2, 0.55, 1);
    sp.renderOrder = 10;
    sp.userData.canvas = canvas;
    return sp;
  }

  // =========================================================================
  // ARTICULATED 3D STYLIZED CHARACTER BUILDER
  // =========================================================================
  const CHARACTER_PALETTES = {
    bolbochan: { coat: 0xeae5d9, shirt: 0x1e1a20, pants: 0x26242b, hair: 0x1b1716, skin: 0xf0c8a8, scale: 1.0, vyshyvanka: true, mustache: "colonel" },
    valeria: { coat: 0x36495e, shirt: 0x4b5d46, pants: 0x2c3a4a, hair: 0xf0dfb4, skin: 0xf7d7c4, scale: 0.96, cap: true, braids: true, skirt: true },
    sofiya: { coat: 0xf2eee6, shirt: 0x7a3342, pants: 0x3d3540, hair: 0x5c3828, skin: 0xf6d8c4, scale: 0.94, glasses: true, skirt: true },
    darya: { coat: 0x556b45, shirt: 0x556b45, pants: 0x3b4934, hair: 0x9c3d28, skin: 0xf2c6a8, scale: 1.11, muscular: true },
    marta: { coat: 0xf0f0f6, shirt: 0x312c42, pants: 0x252230, hair: 0xdce2ec, skin: 0xf7e0d4, scale: 0.90, goggles: true, skirt: true },
    klava: { coat: 0x3b4d48, shirt: 0x22252a, pants: 0x3b4d48, hair: 0x181822, skin: 0xf3ccb2, scale: 0.97, wrenchPin: true },
    ostap: { coat: 0x595248, shirt: 0xdfd8c8, pants: 0x383430, hair: 0xb8bcc2, skin: 0xeac2a4, scale: 0.98, beard: true, glasses: true },
    taras: { coat: 0xc8a97e, shirt: 0x4f613d, pants: 0x37432c, hair: 0x58524c, skin: 0xe8b996, scale: 1.05, mustache: "cossack" },
    krutov: { coat: 0x1c1a24, shirt: 0xfafafa, pants: 0x1c1a24, hair: 0x141418, skin: 0xead2c4, scale: 1.0, furCollar: true, glasses: true }
  };

  function buildCharacter3D(charId) {
    const cfg = CHARACTER_PALETTES[charId] || CHARACTER_PALETTES.bolbochan;
    const meta = window.CHARACTERS[charId] || window.CHARACTERS.bolbochan;
    const root = new THREE.Group();
    root.userData.charId = charId;

    const skinMat = new THREE.MeshStandardMaterial({ color: cfg.skin, roughness: 0.65 });
    const coatMat = new THREE.MeshStandardMaterial({ color: cfg.coat, roughness: 0.7 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: cfg.shirt, roughness: 0.7 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: cfg.pants, roughness: 0.8 });
    const hairMat = new THREE.MeshStandardMaterial({ color: cfg.hair, roughness: 0.55 });
    const bootMat = new THREE.MeshStandardMaterial({ color: 0x191618, roughness: 0.5 });

    // Legs
    const legGeo = new THREE.CylinderGeometry(0.11, 0.09, 0.76, 10);
    const leftLeg = new THREE.Mesh(legGeo, pantsMat);
    leftLeg.position.set(-0.15, 0.38, 0);
    const rightLeg = new THREE.Mesh(legGeo, pantsMat);
    rightLeg.position.set(0.15, 0.38, 0);
    root.add(leftLeg, rightLeg);

    // Boots
    const bootGeo = new THREE.BoxGeometry(0.18, 0.14, 0.28);
    const lBoot = new THREE.Mesh(bootGeo, bootMat);
    lBoot.position.set(-0.15, 0.07, 0.04);
    const rBoot = new THREE.Mesh(bootGeo, bootMat);
    rBoot.position.set(0.15, 0.07, 0.04);
    root.add(lBoot, rBoot);

    // Skirt / Coat hem
    if (cfg.skirt) {
      const skirtMesh = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.52, 14), pantsMat);
      skirtMesh.position.set(0, 0.68, 0);
      root.add(skirtMesh);
    }

    // Torso
    const torsoW = cfg.muscular ? 0.58 : 0.48;
    const torso = new THREE.Mesh(new THREE.BoxGeometry(torsoW, 0.68, 0.28), coatMat);
    torso.position.set(0, 1.08, 0);
    torso.castShadow = true;
    root.add(torso);

    // Inner shirt / Vyshyvanka strip
    const innerShirt = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.64, 0.30), shirtMat);
    innerShirt.position.set(0, 1.09, 0);
    root.add(innerShirt);

    if (cfg.vyshyvanka) {
      const embMat = new THREE.MeshStandardMaterial({ color: 0xb8292f, emissive: 0x3a080a });
      const emb = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.31), embMat);
      emb.position.set(0, 1.15, 0);
      root.add(emb);
    }

    if (cfg.furCollar) {
      const fur = new THREE.Mesh(
        new THREE.TorusGeometry(0.22, 0.08, 8, 14),
        new THREE.MeshStandardMaterial({ color: 0x111115, roughness: 0.95 })
      );
      fur.rotation.x = Math.PI / 2;
      fur.position.set(0, 1.40, 0);
      root.add(fur);
    }

    // Arms
    const armR = cfg.muscular ? 0.105 : 0.08;
    const armGeo = new THREE.CylinderGeometry(armR, armR * 0.88, 0.62, 10);
    const armMat = cfg.muscular ? skinMat : coatMat;
    const leftArm = new THREE.Mesh(armGeo, armMat);
    leftArm.position.set(-(torsoW / 2 + armR + 0.02), 1.08, 0);
    const rightArm = new THREE.Mesh(armGeo, armMat);
    rightArm.position.set(torsoW / 2 + armR + 0.02, 1.08, 0);
    root.add(leftArm, rightArm);

    // Head Group
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.64, 0);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 14), skinMat);
    headGroup.add(head);

    // Eyes
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1a1a24 });
    const lEye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), eyeMat);
    lEye.position.set(-0.075, 0.03, 0.195);
    const rEye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), eyeMat);
    rEye.position.set(0.075, 0.03, 0.195);
    headGroup.add(lEye, rEye);

    // Hair Cap
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.235, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
    hairCap.position.y = 0.02;
    headGroup.add(hairCap);

    // Signature Mustaches!
    if (cfg.mustache === "colonel") {
      const mMat = new THREE.MeshStandardMaterial({ color: 0x151212, roughness: 0.4 });
      const mL = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.12, 8), mMat);
      mL.rotation.z = Math.PI / 2.3;
      mL.position.set(-0.048, -0.055, 0.215);
      const mR = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.12, 8), mMat);
      mR.rotation.z = -Math.PI / 2.3;
      mR.position.set(0.048, -0.055, 0.215);
      headGroup.add(mL, mR);
    } else if (cfg.mustache === "cossack") {
      const mMat = new THREE.MeshStandardMaterial({ color: 0x4e4842 });
      const mL = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.18, 8), mMat);
      mL.rotation.z = Math.PI / 1.8;
      mL.position.set(-0.06, -0.07, 0.21);
      const mR = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.18, 8), mMat);
      mR.rotation.z = -Math.PI / 1.8;
      mR.position.set(0.06, -0.07, 0.21);
      headGroup.add(mL, mR);
    }

    if (cfg.beard) {
      const beard = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.24, 10), hairMat);
      beard.rotation.x = Math.PI;
      beard.position.set(0, -0.16, 0.12);
      headGroup.add(beard);
    }

    // Valeria's NKVD Peaked Cap & Twin Braids
    if (cfg.cap) {
      const capCrown = new THREE.Mesh(
        new THREE.CylinderGeometry(0.27, 0.22, 0.11, 16),
        new THREE.MeshStandardMaterial({ color: 0x2c3e54 })
      );
      capCrown.position.set(0, 0.20, 0);
      const capBand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.225, 0.225, 0.05, 16),
        new THREE.MeshStandardMaterial({ color: 0xb8292f })
      );
      capBand.position.set(0, 0.14, 0);
      headGroup.add(capCrown, capBand);
    }

    if (cfg.braids) {
      const bL = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.025, 0.55, 8), hairMat);
      bL.position.set(-0.19, -0.22, 0.04);
      const bR = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.025, 0.55, 8), hairMat);
      bR.position.set(0.19, -0.22, 0.04);
      headGroup.add(bL, bR);
    }

    // Spectacles or Brass Goggles
    if (cfg.glasses) {
      const gMat = new THREE.MeshStandardMaterial({ color: 0xd8b26e, metalness: 0.7, roughness: 0.3 });
      const gL = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.008, 6, 14), gMat);
      gL.position.set(-0.075, 0.03, 0.215);
      const gR = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.008, 6, 14), gMat);
      gR.position.set(0.075, 0.03, 0.215);
      headGroup.add(gL, gR);
    }

    if (cfg.goggles) {
      const gMat = new THREE.MeshStandardMaterial({ color: 0xc9963b, metalness: 0.8, roughness: 0.25 });
      const gL = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 12), gMat);
      gL.rotation.x = Math.PI / 2;
      gL.position.set(-0.08, 0.14, 0.19);
      const gR = gL.clone();
      gR.position.x = 0.08;
      headGroup.add(gL, gR);
    }

    // Signature Hand Props
    if (charId === "bolbochan") {
      // Brass Slide Rule in right hand + Podstakannik Tea in left hand!
      const rule = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 0.42, 0.015),
        new THREE.MeshStandardMaterial({ color: 0xd8b26e, metalness: 0.5 })
      );
      rule.position.set(0, -0.28, 0.14);
      rule.rotation.x = Math.PI / 3;
      rightArm.add(rule);

      const cup = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.05, 0.13, 10),
        new THREE.MeshStandardMaterial({ color: 0xa8b2bd, metalness: 0.8, roughness: 0.2 })
      );
      cup.position.set(0, -0.28, 0.12);
      leftArm.add(cup);
    } else if (charId === "valeria") {
      const folder = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.32, 0.03),
        new THREE.MeshStandardMaterial({ color: 0xb8292f })
      );
      folder.position.set(-0.08, -0.1, 0.18);
      leftArm.add(folder);
    } else if (charId === "sofiya") {
      const flask = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0x38d9f5, emissive: 0x1ca7ec, emissiveIntensity: 0.7, transparent: true, opacity: 0.85 })
      );
      flask.position.set(0, -0.28, 0.14);
      rightArm.add(flask);
    } else if (charId === "darya") {
      const brick = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.18, 0.20),
        new THREE.MeshStandardMaterial({ color: 0x5c6470, metalness: 0.6, roughness: 0.4 })
      );
      brick.position.set(0, -0.26, 0.16);
      rightArm.add(brick);
    } else if (charId === "marta") {
      const wand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.025, 0.5, 8),
        new THREE.MeshStandardMaterial({ color: 0xa29bfe, emissive: 0x6c5ce7, emissiveIntensity: 0.8 })
      );
      wand.position.set(0, -0.25, 0.15);
      wand.rotation.x = Math.PI / 4;
      rightArm.add(wand);
    }

    root.add(headGroup);

    // Floating Portrait Medallion & Nameplate for NPCs
    if (charId !== "bolbochan") {
      const portraitMat = new THREE.SpriteMaterial({ map: getPortraitTex(meta.img) });
      const badge = new THREE.Sprite(portraitMat);
      badge.scale.set(0.55, 0.72, 1);
      badge.position.set(0, 2.42, 0);
      root.add(badge);

      const label = makeNameplateSprite(meta.shortName, meta.archetype, meta.color);
      label.position.set(0, 3.0, 0);
      root.add(label);
      root.userData.labelSprite = label;
      root.userData.portraitBadge = badge;
    }

    root.scale.setScalar(cfg.scale);
    root.userData.parts = { headGroup, leftArm, rightArm, leftLeg, rightLeg, torso };
    return root;
  }

  // Animated 3D Orange Monastery Cat ("Comrade Schrödinger")
  function buildCat3D() {
    const g = new THREE.Group();
    const fur = new THREE.MeshStandardMaterial({ color: 0xe67e22, roughness: 0.8 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.52), fur);
    body.position.y = 0.22;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), fur);
    head.position.set(0, 0.34, 0.28);
    const earGeo = new THREE.ConeGeometry(0.05, 0.1, 4);
    const eL = new THREE.Mesh(earGeo, fur);
    eL.position.set(-0.08, 0.47, 0.28);
    const eR = eL.clone();
    eR.position.x = 0.08;
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.38, 8), fur);
    tail.position.set(0, 0.34, -0.28);
    tail.rotation.x = -Math.PI / 4;
    g.add(body, head, eL, eR, tail);
    g.userData.tail = tail;
    return g;
  }

  // Translucent 3D Catacombs Ghost ("Blue Phantom of 1775")
  function buildGhost3D() {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: 0x38d9f5,
      emissive: 0x1ca7ec,
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0.52
    });
    const robe = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.9, 16), mat);
    robe.position.y = 1.05;
    const cowl = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), mat);
    cowl.position.y = 2.02;
    const light = new THREE.PointLight(0x38d9f5, 2.2, 9);
    light.position.y = 1.6;
    g.add(robe, cowl, light);
    return g;
  }

  // Iconic 3D Cylindrical Reactor "Bimba-1"
  function buildBimbaReactor3D() {
    const g = new THREE.Group();
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xc89d54, metalness: 0.78, roughness: 0.28 });
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x2a2d36, metalness: 0.65, roughness: 0.45 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x38d9f5,
      emissive: 0x0fbcf9,
      emissiveIntensity: 1.15,
      transparent: true,
      opacity: 0.72
    });

    // Stepped Iron Pedestal
    const base1 = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.7, 0.45, 24), ironMat);
    base1.position.y = 0.225;
    const base2 = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.1, 0.4, 24), brassMat);
    base2.position.y = 0.65;
    g.add(base1, base2);

    // Glowing Cyan Cherenkov Cylinder
    const core = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 4.4, 28), glassMat);
    core.position.y = 3.0;
    g.add(core);

    // Inner Uranium-Moderator Rod Assembly
    const innerCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.48, 0.48, 4.2, 16),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x70f2ff, emissiveIntensity: 1.8 })
    );
    innerCore.position.y = 3.0;
    g.add(innerCore);

    // Rotating Brass Control Rings
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.08, 12, 32), brassMat);
    ring1.rotation.x = Math.PI / 2;
    ring1.position.y = 2.1;
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.08, 12, 32), brassMat);
    ring2.rotation.x = Math.PI / 2;
    ring2.position.y = 3.9;
    g.add(ring1, ring2);

    // Top Dome Cap & Pipes
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1.38, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), ironMat);
    dome.position.y = 5.2;
    g.add(dome);

    const glowLight = new THREE.PointLight(0x38d9f5, 4.2, 24);
    glowLight.position.set(0, 3.2, 0);
    g.add(glowLight);

    g.userData.animRings = [ring1, ring2];
    g.userData.glowLight = glowLight;
    g.userData.coreMesh = core;
    return g;
  }

  window.ProcTextures = ProcTextures;
  window.ModelFactory3D = {
    buildCharacter3D,
    buildCat3D,
    buildGhost3D,
    buildBimbaReactor3D,
    makeNameplateSprite,
    getPortraitTex
  };
})();
