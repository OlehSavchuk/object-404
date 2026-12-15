// VYRIY: CHRONICLES OF KYIVAN RUS' — Warm Valheim Sunlight Bloom, ACES Filmic & Perun Storm Post-FX

(function () {
  'use strict';

  const VERT = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `;

  const BRIGHT_FRAG = `
    uniform sampler2D tDiffuse;
    uniform float uThreshold;
    uniform float uSoftKnee;
    varying vec2 vUv;

    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float br = max(c.r, max(c.g, c.b));
      float knee = uThreshold * uSoftKnee + 0.0001;
      float soft = clamp(br - uThreshold + knee, 0.0, 2.0 * knee);
      soft = (soft * soft) / (4.0 * knee);
      float contrib = max(soft, br - uThreshold) / max(br, 0.0001);
      gl_FragColor = vec4(c * clamp(contrib, 0.0, 2.6), 1.0);
    }
  `;

  const BLUR_FRAG = `
    uniform sampler2D tDiffuse;
    uniform vec2 uDirection;
    uniform vec2 uTexelSize;
    varying vec2 vUv;

    void main() {
      vec2 stepUv = uDirection * uTexelSize;
      vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.2270270270;
      sum += texture2D(tDiffuse, vUv + stepUv * 1.3846153846).rgb * 0.3162162162;
      sum += texture2D(tDiffuse, vUv - stepUv * 1.3846153846).rgb * 0.3162162162;
      sum += texture2D(tDiffuse, vUv + stepUv * 3.2307692308).rgb * 0.0702702703;
      sum += texture2D(tDiffuse, vUv - stepUv * 3.2307692308).rgb * 0.0702702703;
      gl_FragColor = vec4(sum, 1.0);
    }
  `;

  const COMPOSITE_FRAG = `
    uniform sampler2D tScene;
    uniform sampler2D tBloom;
    uniform float uBloomStrength;
    uniform float uExposure;
    uniform float uDamageFlash;
    uniform float uParryFlash;
    uniform float uLightningFlash;
    uniform float uColdTint;
    varying vec2 vUv;

    vec3 acesFilm(vec3 x) {
      const float a = 2.51;
      const float b = 0.03;
      const float c = 2.43;
      const float d = 0.59;
      const float e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float dist = length(centered);

      vec3 sceneCol = texture2D(tScene, vUv).rgb;
      vec3 bloomCol = texture2D(tBloom, vUv).rgb;

      // Signature Valheim dreamy golden-hour bloom
      vec3 hdr = sceneCol + bloomCol * uBloomStrength;
      vec3 mapped = acesFilm(hdr * uExposure);

      // Gentle cinematic vignette
      float vig = smoothstep(0.98, 0.28, dist);
      mapped *= mix(0.68, 1.0, vig);

      // Night/Wet chill edge frost
      if (uColdTint > 0.01) {
        float edge = smoothstep(0.28, 0.78, dist);
        mapped = mix(mapped, vec3(0.32, 0.54, 0.78), edge * uColdTint * 0.24);
      }

      // Parry golden-thunder flash
      if (uParryFlash > 0.01) {
        mapped += vec3(0.95, 0.76, 0.28) * uParryFlash * 0.34;
      }

      // Perun lightning flash
      if (uLightningFlash > 0.01) {
        mapped += vec3(0.68, 0.84, 1.0) * uLightningFlash * 0.45;
      }

      // Damage crimson border flash
      if (uDamageFlash > 0.01) {
        float redEdge = smoothstep(0.18, 0.72, dist);
        mapped = mix(mapped, vec3(0.75, 0.08, 0.06), redEdge * uDamageFlash * 0.65);
      }

      // Linear -> sRGB output
      mapped = pow(clamp(mapped, 0.0, 1.0), vec3(1.0 / 2.2));
      gl_FragColor = vec4(mapped, 1.0);
    }
  `;

  class RusPostFX {
    constructor(renderer) {
      this.renderer = renderer;
      this.quadScene = new THREE.Scene();
      this.quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const quadGeo = new THREE.PlaneGeometry(2, 2);

      this.brightMat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: BRIGHT_FRAG,
        uniforms: {
          tDiffuse: { value: null },
          uThreshold: { value: 0.78 },
          uSoftKnee: { value: 0.55 },
        },
        depthTest: false,
        depthWrite: false,
      });

      this.blurMat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: BLUR_FRAG,
        uniforms: {
          tDiffuse: { value: null },
          uDirection: { value: new THREE.Vector2(1, 0) },
          uTexelSize: { value: new THREE.Vector2(1 / 512, 1 / 512) },
        },
        depthTest: false,
        depthWrite: false,
      });

      this.compMat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: COMPOSITE_FRAG,
        uniforms: {
          tScene: { value: null },
          tBloom: { value: null },
          uBloomStrength: { value: 0.48 },
          uExposure: { value: 1.06 },
          uDamageFlash: { value: 0 },
          uParryFlash: { value: 0 },
          uLightningFlash: { value: 0 },
          uColdTint: { value: 0 },
        },
        depthTest: false,
        depthWrite: false,
      });

      this.quad = new THREE.Mesh(quadGeo, this.brightMat);
      this.quadScene.add(this.quad);

      this._initTargets();
    }

    _initTargets() {
      const size = new THREE.Vector2();
      this.renderer.getDrawingBufferSize(size);
      const w = Math.max(2, Math.floor(size.x));
      const h = Math.max(2, Math.floor(size.y));
      const bw = Math.max(2, Math.floor(w * 0.4));
      const bh = Math.max(2, Math.floor(h * 0.4));

      if (this.rtScene) {
        this.rtScene.dispose();
        this.rtBloomA.dispose();
        this.rtBloomB.dispose();
      }

      const opts = {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
        type: THREE.HalfFloatType,
      };

      this.rtScene = new THREE.WebGLRenderTarget(w, h, Object.assign({ depthBuffer: true }, opts));
      this.rtBloomA = new THREE.WebGLRenderTarget(bw, bh, Object.assign({ depthBuffer: false }, opts));
      this.rtBloomB = new THREE.WebGLRenderTarget(bw, bh, Object.assign({ depthBuffer: false }, opts));
      this.blurMat.uniforms.uTexelSize.value.set(1 / bw, 1 / bh);
    }

    setSize() {
      this._initTargets();
    }

    render(scene, camera, fxState = {}) {
      const r = this.renderer;

      // 1. Render main 3D scene to HDR HalfFloat buffer
      r.setRenderTarget(this.rtScene);
      r.clear();
      r.render(scene, camera);

      // 2. Threshold bright sky/fire/runes
      this.quad.material = this.brightMat;
      this.brightMat.uniforms.tDiffuse.value = this.rtScene.texture;
      r.setRenderTarget(this.rtBloomA);
      r.render(this.quadScene, this.quadCam);

      // 3. Two-pass Gaussian blur for dreamy Valheim sun haze
      this.quad.material = this.blurMat;
      for (let i = 0; i < 2; i++) {
        this.blurMat.uniforms.tDiffuse.value = this.rtBloomA.texture;
        this.blurMat.uniforms.uDirection.value.set(1.4, 0);
        r.setRenderTarget(this.rtBloomB);
        r.render(this.quadScene, this.quadCam);

        this.blurMat.uniforms.tDiffuse.value = this.rtBloomB.texture;
        this.blurMat.uniforms.uDirection.value.set(0, 1.4);
        r.setRenderTarget(this.rtBloomA);
        r.render(this.quadScene, this.quadCam);
      }

      // 4. Composite to screen
      this.quad.material = this.compMat;
      const u = this.compMat.uniforms;
      u.tScene.value = this.rtScene.texture;
      u.tBloom.value = this.rtBloomA.texture;
      u.uBloomStrength.value = fxState.bloomStrength !== undefined ? fxState.bloomStrength : 0.46;
      u.uExposure.value = fxState.exposure !== undefined ? fxState.exposure : 1.06;
      u.uDamageFlash.value = fxState.damageFlash || 0;
      u.uParryFlash.value = fxState.parryFlash || 0;
      u.uLightningFlash.value = fxState.lightningFlash || 0;
      u.uColdTint.value = fxState.coldTint || 0;

      r.setRenderTarget(null);
      r.render(this.quadScene, this.quadCam);
    }
  }

  window.RUS_POSTFX = { RusPostFX };
})();
