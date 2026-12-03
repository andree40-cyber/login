// ============================================================================
// BRUTAL CORE — No framework, no templates, solo intención
// ============================================================================

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import 'tsparticles'; // Registra tsParticles en globalThis
import { loadFull } from 'tsparticles';

const { tsParticles } = globalThis;

gsap.registerPlugin(ScrollTrigger);
// RoughEase disponible como string 'rough()'

// ============================================================================
// 1. LENIS — Scroll que respeta la física
// ============================================================================
const lenis = new Lenis({
  duration: 1.4,
  easing: (t) => 1 - Math.pow(1 - t, 4),
  smooth: true,
  smoothTouch: false,
  lerp: 0.08,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Sincronizar ScrollTrigger con Lenis
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// ============================================================================
// 2. THREE.JS — Fondo atmosférico que respira con la simulación
// ============================================================================
class Atmosphere {
  constructor() {
    this.canvas = document.querySelector('.three-canvas');
    if (!this.canvas) return;
    this.init();
  }

  init() {
    // Scene
    this.scene = new THREE.Scene();

    // Camera
    this.camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.z = 50;

    // Renderer — usa el canvas existente
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1;

    // Build atmosphere
    this.buildParticles();
    this.buildMesh();
    this.bindEvents();
    this.animate();
  }

  buildParticles() {
    const count = 3000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const alphas = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const radius = 15 + Math.random() * 35;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi) - 20;

      sizes[i] = 0.5 + Math.random() * 2;
      alphas[i] = 0.1 + Math.random() * 0.4;

      // Paleta: cyan → violet → teal
      const r = Math.random();
      if (r < 0.33) {
        colors[i * 3] = 0.38; colors[i * 3 + 1] = 0.88; colors[i * 3 + 2] = 1.0; // cyan
      } else if (r < 0.66) {
        colors[i * 3] = 0.59; colors[i * 3 + 1] = 0.48; colors[i * 3 + 2] = 1.0; // violet
      } else {
        colors[i * 3] = 0.29; colors[i * 3 + 1] = 0.95; colors[i * 3 + 2] = 0.8; // teal
      }
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        varying float vAlpha;
        varying vec3 vColor;
        uniform float uTime;
        uniform float uProgress;
        void main() {
          vAlpha = aAlpha;
          vColor = aColor;
          vec3 pos = position;
          // Respiración sutil
          float breathe = sin(uTime * 0.3 + position.x * 0.1) * 0.5;
          pos.xyz += normalize(pos) * breathe * 0.3;
          // Reacción al progreso del cohete
          pos.y += uProgress * 8.0 * (1.0 - abs(pos.y) / 30.0);
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          float dist = length(gl_PointCoord - 0.5);
          if (dist > 0.5) discard;
          float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 }
      }
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);
    this.particleUniforms = material.uniforms;
  }

  buildMesh() {
    // Anillo atmosférico
    const ringGeo = new THREE.RingGeometry(25, 28, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x4aefff,
      transparent: true,
      opacity: 0.03,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
    this.ring = new THREE.Mesh(ringGeo, ringMat);
    this.ring.rotation.x = -Math.PI / 2;
    this.ring.position.y = -15;
    this.scene.add(this.ring);

    // Esfera interna con noise
    const sphereGeo = new THREE.SphereGeometry(8, 64, 64);
    const sphereMat = new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        void main() {
          vUv = uv;
          vNormal = normal;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uProgress;
        varying vec2 vUv;
        varying vec3 vNormal;
        float noise(vec2 p) {
          return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
        }
        void main() {
          float n = noise(vUv * 10.0 + uTime * 0.1);
          float fresnel = pow(1.0 - abs(vNormal.z), 2.5);
          vec3 col = mix(vec3(0.1, 0.3, 0.6), vec3(0.6, 0.3, 1.0), n);
          float alpha = fresnel * 0.15 * (1.0 + uProgress * 0.5);
          gl_FragColor = vec4(col, alpha);
        }
      `
    });
    this.sphere = new THREE.Mesh(sphereGeo, sphereMat);
    this.sphere.position.y = -10;
    this.scene.add(this.sphere);
    this.sphereUniforms = sphereMat.uniforms;
  }

  bindEvents() {
    window.addEventListener('resize', () => this.onResize());
    // Escuchar progreso de la simulación
    window.addEventListener('sim-progress', (e) => this.onProgress(e.detail));
  }

  onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  onProgress(detail) {
    gsap.to(this.particleUniforms.uProgress, { value: detail.progress, duration: 0.3 });
    gsap.to(this.sphereUniforms.uProgress, { value: detail.progress, duration: 0.3 });
    this.ring.material.opacity = 0.03 + detail.progress * 0.05;
  }

  animate() {
    this.particleUniforms.uTime.value += 0.016;
    this.sphereUniforms.uTime.value += 0.016;

    this.particles.rotation.y += 0.0001;
    this.particles.rotation.x += 0.00005;
    this.ring.rotation.z += 0.0002;
    this.sphere.rotation.y -= 0.00015;

    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(() => this.animate());
  }
}

// ============================================================================
// 3. THREE.JS CARD BACKGROUNDS — Mini escenas 3D por tarjeta
// ============================================================================
class Card3D {
  constructor(card, type) {
    this.card = card;
    this.type = type; // 'how' | 'result' | 'member'
    this.mouse = { x: 0, y: 0 };
    this.target = { x: 0, y: 0 };
    this.init();
  }

  init() {
    // Crear canvas para esta tarjeta
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'card-3d-canvas';
    this.canvas.style.cssText = `
      position:absolute;top:0;left:0;width:100%;height:100%;
      pointer-events:none;z-index:0;border-radius:inherit;
    `;
    this.card.style.position = 'relative';
    this.card.style.overflow = 'hidden';
    this.card.insertBefore(this.canvas, this.card.firstChild);

    // Scene
    this.scene = new THREE.Scene();

    // Camera - wait for valid dimensions
    const rect = this.card.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      // Retry on next frame
      requestAnimationFrame(() => this.init());
      return;
    }
    this.camera = new THREE.PerspectiveCamera(50, rect.width / rect.height, 0.1, 100);
    this.camera.position.z = 30;

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(rect.width, rect.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Build based on type
    this.build();

    // Events
    this.card.addEventListener('mousemove', (e) => this.onMouseMove(e));
    this.card.addEventListener('mouseleave', () => this.onMouseLeave());
    window.addEventListener('resize', () => this.onResize());

    // Animate
    this.animate();
  }

  build() {
    switch (this.type) {
      case 'how':
        this.buildGeometric();
        break;
      case 'result':
        this.buildDataParticles();
        break;
      case 'member':
        this.buildAvatarSphere();
        break;
    }
  }

  // HOW-CARD: Formas geométricas wireframe que rotan
  buildGeometric() {
    const group = new THREE.Group();
    const shapes = [
      { geo: new THREE.OctahedronGeometry(4, 0), color: 0x60e0ff },
      { geo: new THREE.IcosahedronGeometry(3.5, 0), color: 0x977aff },
      { geo: new THREE.TetrahedronGeometry(3, 0), color: 0x4af2cc }
    ];

    shapes.forEach((s, i) => {
      const mat = new THREE.MeshBasicMaterial({
        color: s.color,
        wireframe: true,
        transparent: true,
        opacity: 0.15 + i * 0.05,
        blending: THREE.AdditiveBlending
      });
      const mesh = new THREE.Mesh(s.geo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 6
      );
      mesh.userData = {
        rotSpeed: { x: (Math.random() - 0.5) * 0.005, y: (Math.random() - 0.5) * 0.005, z: (Math.random() - 0.5) * 0.003 },
        basePos: mesh.position.clone()
      };
      group.add(mesh);
    });

    // Líneas de conexión entre formas
    const lineGeo = new THREE.BufferGeometry();
    const linePositions = [];
    group.children.forEach((child, i) => {
      group.children.forEach((other, j) => {
        if (i < j) {
          linePositions.push(child.position.x, child.position.y, child.position.z);
          linePositions.push(other.position.x, other.position.y, other.position.z);
        }
      });
    });
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x60e0ff,
      transparent: true,
      opacity: 0.08,
      blending: THREE.AdditiveBlending
    });
    this.lines = new THREE.LineSegments(lineGeo, lineMat);
    group.add(this.lines);

    this.geometricGroup = group;
    this.scene.add(group);
  }

  // RESULT-CARD: Partículas que forman la fórmula
  buildDataParticles() {
    const count = 150;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const alphas = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const targets = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Posición inicial: esfera
      const radius = 8 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      // Target: forma de onda senoidal (fórmula)
      const t = (i / count) * Math.PI * 4;
      targets[i * 3] = (t - 2 * Math.PI) * 2;
      targets[i * 3 + 1] = Math.sin(t) * 4;
      targets[i * 3 + 2] = Math.cos(t * 0.5) * 3;

      sizes[i] = 0.3 + Math.random() * 0.8;
      alphas[i] = 0.2 + Math.random() * 0.4;

      const r = Math.random();
      if (r < 0.4) { colors[i * 3] = 0.38; colors[i * 3 + 1] = 0.88; colors[i * 3 + 2] = 1.0; }
      else if (r < 0.7) { colors[i * 3] = 0.59; colors[i * 3 + 1] = 0.48; colors[i * 3 + 2] = 1.0; }
      else { colors[i * 3] = 0.29; colors[i * 3 + 1] = 0.95; colors[i * 3 + 2] = 0.8; }
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aTarget', new THREE.BufferAttribute(targets, 3));

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        attribute vec3 aTarget;
        varying float vAlpha;
        varying vec3 vColor;
        uniform float uTime;
        uniform float uMorph;
        uniform vec2 uMouse;
        void main() {
          vAlpha = aAlpha;
          vColor = aColor;
          vec3 pos = mix(position, aTarget, uMorph);
          // Mouse influence
          pos.x += uMouse.x * 3.0 * (1.0 - uMorph);
          pos.y -= uMouse.y * 3.0 * (1.0 - uMorph);
          // Float animation
          pos.y += sin(uTime * 0.5 + position.x * 0.3) * 0.5;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * (200.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          float dist = length(gl_PointCoord - 0.5);
          if (dist > 0.5) discard;
          float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) }
      }
    });

    this.dataParticles = new THREE.Points(geometry, material);
    this.dataUniforms = material.uniforms;
    this.scene.add(this.dataParticles);

    // Animar morph
    gsap.to(this.dataUniforms.uMorph, {
      value: 1,
      duration: 3,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1
    });
  }

  // MEMBER-CARD: Esfera de partículas tipo avatar
  buildAvatarSphere() {
    const count = 200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const alphas = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const offsets = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const radius = 6 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      offsets[i * 3] = Math.random() * Math.PI * 2;
      offsets[i * 3 + 1] = Math.random() * Math.PI * 2;
      offsets[i * 3 + 2] = Math.random() * Math.PI * 2;

      sizes[i] = 0.4 + Math.random() * 0.6;
      alphas[i] = 0.3 + Math.random() * 0.3;

      // Color basado en índice de tarjeta
      const cardIndex = Array.from(this.card.parentElement.children).indexOf(this.card);
      if (cardIndex % 2 === 0) {
        colors[i * 3] = 0.38; colors[i * 3 + 1] = 0.72; colors[i * 3 + 2] = 1.0; // cyan
      } else {
        colors[i * 3] = 0.83; colors[i * 3 + 1] = 0.48; colors[i * 3 + 2] = 1.0; // violet
      }
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aOffset', new THREE.BufferAttribute(offsets, 3));

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        attribute vec3 aOffset;
        varying float vAlpha;
        varying vec3 vColor;
        uniform float uTime;
        uniform vec2 uMouse;
        void main() {
          vAlpha = aAlpha;
          vColor = aColor;
          vec3 pos = position;
          // Respiración esférica
          float breathe = sin(uTime * 0.4 + aOffset.x) * 0.15;
          pos = normalize(pos) * (length(pos) + breathe);
          // Mouse parallax
          pos.x += uMouse.x * 2.0;
          pos.y -= uMouse.y * 2.0;
          // Rotación sutil
          float ry = uTime * 0.05 + aOffset.y * 0.1;
          float rz = uTime * 0.03 + aOffset.z * 0.1;
          pos = mat3(
            cos(ry), 0, sin(ry),
            0, 1, 0,
            -sin(ry), 0, cos(ry)
          ) * pos;
          pos = mat3(
            cos(rz), -sin(rz), 0,
            sin(rz), cos(rz), 0,
            0, 0, 1
          ) * pos;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * (200.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          float dist = length(gl_PointCoord - 0.5);
          if (dist > 0.5) discard;
          float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
          // Edge glow
          alpha *= 1.0 + (1.0 - dist) * 0.5;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) }
      }
    });

    this.avatarParticles = new THREE.Points(geometry, material);
    this.avatarUniforms = material.uniforms;
    this.scene.add(this.avatarParticles);
  }

  onMouseMove(e) {
    const rect = this.card.getBoundingClientRect();
    this.target.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    this.target.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  }

  onMouseLeave() {
    this.target.x = 0;
    this.target.y = 0;
  }

  onResize() {
    const rect = this.card.getBoundingClientRect();
    this.camera.aspect = rect.width / rect.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(rect.width, rect.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  animate() {
    // Suavizar mouse
    this.mouse.x += (this.target.x - this.mouse.x) * 0.1;
    this.mouse.y += (this.target.y - this.mouse.y) * 0.1;

    // Update uniforms
    const time = performance.now() * 0.001;

    if (this.geometricGroup) {
      this.geometricGroup.children.forEach(child => {
        if (child.userData.rotSpeed) {
          child.rotation.x += child.userData.rotSpeed.x;
          child.rotation.y += child.userData.rotSpeed.y;
          child.rotation.z += child.userData.rotSpeed.z;
          // Mouse influence
          child.rotation.x += this.mouse.y * 0.002;
          child.rotation.y += this.mouse.x * 0.002;
        }
      });
      if (this.lines) {
        this.lines.rotation.y += 0.0002;
        this.lines.rotation.x += this.mouse.y * 0.0005;
      }
    }

    if (this.dataUniforms) {
      this.dataUniforms.uTime.value = time;
      this.dataUniforms.uMouse.value.set(this.mouse.x, this.mouse.y);
    }

    if (this.avatarUniforms) {
      this.avatarUniforms.uTime.value = time;
      this.avatarUniforms.uMouse.value.set(this.mouse.x, this.mouse.y);
    }

    this.renderer.render(this.scene, this.camera);
    this.rafId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    cancelAnimationFrame(this.rafId);
    this.renderer.dispose();
    this.scene.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach(m => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
  }
}

// ============================================================================
// VALUATION BADGE 3D — Efecto 3D al hacer hover en el badge S/ 300
// ============================================================================
class Valuation3D {
  constructor() {
    this.badge = document.querySelector('.valuation-badge');
    this.canvas = this.badge?.querySelector('.valuation-canvas');
    if (!this.badge || !this.canvas) return;

    this.mouse = { x: 0, y: 0 };
    this.target = { x: 0, y: 0 };
    this.isHovering = false;
    this.init();
  }

  init() {
    // Scene
    this.scene = new THREE.Scene();

    // Camera - wait for valid dimensions
    const rect = this.badge.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      requestAnimationFrame(() => this.init());
      return;
    }
    this.camera = new THREE.PerspectiveCamera(50, rect.width / rect.height, 0.1, 100);
    this.camera.position.z = 25;

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(rect.width, rect.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Build gold particles forming "300"
    this.buildGoldParticles();

    // Events
    this.badge.addEventListener('mouseenter', () => { this.isHovering = true; });
    this.badge.addEventListener('mousemove', (e) => this.onMouseMove(e));
    this.badge.addEventListener('mouseleave', () => this.onMouseLeave());
    window.addEventListener('resize', () => this.onResize());

    // Animate
    this.animate();
  }

  buildGoldParticles() {
    const count = 800;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const alphas = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const offsets = new Float32Array(count * 3);
    const basePositions = new Float32Array(count * 3);

    // Crear forma de "300" con partículas
    const textPoints = this.generateTextPoints('300', count);

    for (let i = 0; i < count; i++) {
      // Posición base: forma del texto
      const tp = textPoints[i % textPoints.length];
      basePositions[i * 3] = tp.x;
      basePositions[i * 3 + 1] = tp.y;
      basePositions[i * 3 + 2] = tp.z;

      // Posición inicial: dispersada
      const radius = 15 + Math.random() * 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      offsets[i * 3] = Math.random() * Math.PI * 2;
      offsets[i * 3 + 1] = Math.random() * Math.PI * 2;
      offsets[i * 3 + 2] = Math.random() * Math.PI * 2;

      sizes[i] = 0.4 + Math.random() * 0.6;
      alphas[i] = 0.3 + Math.random() * 0.5;

      // Paleta dorada
      const r = Math.random();
      if (r < 0.4) { colors[i * 3] = 1.0; colors[i * 3 + 1] = 0.84; colors[i * 3 + 2] = 0.0; }      // Gold
      else if (r < 0.7) { colors[i * 3] = 1.0; colors[i * 3 + 1] = 0.95; colors[i * 3 + 2] = 0.4; } // Light gold
      else { colors[i * 3] = 1.0; colors[i * 3 + 1] = 0.65; colors[i * 3 + 2] = 0.15; }             // Deep gold
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aBasePosition', new THREE.BufferAttribute(basePositions, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aOffset', new THREE.BufferAttribute(offsets, 3));

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        attribute vec3 aBasePosition;
        attribute vec3 aOffset;
        varying float vAlpha;
        varying vec3 vColor;
        uniform float uTime;
        uniform float uHover;
        uniform vec2 uMouse;
        void main() {
          vAlpha = aAlpha;
          vColor = aColor;
          vec3 pos = position;

          // Morph hacia la forma del texto
          pos = mix(pos, aBasePosition, uHover);

          // Respiración y flotación
          float breathe = sin(uTime * 0.6 + aOffset.x) * 0.15;
          pos = normalize(pos) * (length(pos) + breathe);
          pos.y += sin(uTime * 0.8 + aOffset.y) * 0.3;
          pos.x += cos(uTime * 0.5 + aOffset.z) * 0.2;

          // Mouse parallax 3D
          pos.x += uMouse.x * 4.0 * (1.0 - uHover * 0.5);
          pos.y -= uMouse.y * 4.0 * (1.0 - uHover * 0.5);
          pos.z += (uMouse.x * uMouse.x + uMouse.y * uMouse.y) * 2.0;

          // Rotación global sutil
          float ry = uTime * 0.03 + sin(uTime * 0.1) * 0.1;
          pos = mat3(
            cos(ry), 0, sin(ry),
            0, 1, 0,
            -sin(ry), 0, cos(ry)
          ) * pos;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          float dist = length(gl_PointCoord - 0.5);
          if (dist > 0.5) discard;
          float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
          // Glow radial
          alpha *= 1.0 + (1.0 - dist) * 0.8;
          // Color con brillo en el centro
          vec3 color = vColor * (1.0 + (1.0 - dist) * 0.5);
          gl_FragColor = vec4(color, alpha);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
        uHover: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) }
      }
    });

    this.particles = new THREE.Points(geometry, material);
    this.uniforms = material.uniforms;
    this.scene.add(this.particles);

    // Anillo dorado orbital
    const ringGeo = new THREE.RingGeometry(18, 20, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffd700,
      transparent: true,
      opacity: 0.05,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
    this.ring = new THREE.Mesh(ringGeo, ringMat);
    this.ring.rotation.x = -Math.PI / 2;
    this.scene.add(this.ring);
  }

  generateTextPoints(text, count) {
    // Generar puntos que formen el texto "300" en 3D
    const points = [];
    const chars = text.split('');
    const charWidth = 6;
    const totalWidth = chars.length * charWidth;
    const startX = -totalWidth / 2 + charWidth / 2;

    for (let i = 0; i < count; i++) {
      const charIndex = Math.floor((i / count) * chars.length);
      const char = chars[Math.min(charIndex, chars.length - 1)];
      const cx = startX + charIndex * charWidth;

      // Dígitos simples como puntos
      let px, py, pz;
      const scale = 2.5;

      switch (char) {
        case '3':
          // Dos arcos
          const t3 = (i / count) * Math.PI * 4;
          px = cx + Math.sin(t3) * scale * 0.6;
          py = Math.cos(t3) * scale * (t3 < Math.PI * 2 ? 1 : 0.5);
          pz = (Math.random() - 0.5) * 2;
          break;
        case '0':
          const t0 = (i / count) * Math.PI * 2;
          px = cx + Math.cos(t0) * scale;
          py = Math.sin(t0) * scale;
          pz = (Math.random() - 0.5) * 2;
          break;
        default:
          px = cx + (Math.random() - 0.5) * scale * 2;
          py = (Math.random() - 0.5) * scale * 2;
          pz = (Math.random() - 0.5) * 2;
      }

      points.push({ x: px, y: py, z: pz });
    }

    return points;
  }

  onMouseMove(e) {
    const rect = this.badge.getBoundingClientRect();
    this.target.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    this.target.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  }

  onMouseLeave() {
    this.target.x = 0;
    this.target.y = 0;
    this.isHovering = false;
  }

  onResize() {
    const rect = this.badge.getBoundingClientRect();
    this.camera.aspect = rect.width / rect.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(rect.width, rect.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  animate() {
    // Suavizar mouse
    this.mouse.x += (this.target.x - this.mouse.x) * 0.1;
    this.mouse.y += (this.target.y - this.mouse.y) * 0.1;

    // Suavizar hover
    const targetHover = this.isHovering ? 1 : 0;
    this.uniforms.uHover.value += (targetHover - this.uniforms.uHover.value) * 0.08;

    const time = performance.now() * 0.001;
    this.uniforms.uTime.value = time;
    this.uniforms.uMouse.value.set(this.mouse.x, this.mouse.y);

    // Rotar anillo
    this.ring.rotation.z += 0.0005;
    this.ring.rotation.y += 0.0002;

    this.renderer.render(this.scene, this.camera);
    this.rafId = requestAnimationFrame(() => this.animate());
  }

  destroy() {
    cancelAnimationFrame(this.rafId);
    this.renderer.dispose();
    this.scene.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach(m => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
  }
}

// Inicializar 3D en todas las tarjetas
function initCard3D() {
  if (respectsReducedMotion()) return;

  // how-cards
  document.querySelectorAll('.how-card').forEach(card => {
    new Card3D(card, 'how');
  });

  // result-cards
  document.querySelectorAll('.result-card').forEach(card => {
    new Card3D(card, 'result');
  });

  // member-cards
  document.querySelectorAll('.member-card').forEach(card => {
    new Card3D(card, 'member');
  });
}

// ============================================================================
// 3b. TSPARTICLES — Partículas que reaccionan al lanzamiento
// ============================================================================
async function initParticles() {
  await loadFull(tsParticles);

  const container = document.getElementById('tsparticles');
  if (!container) return;

  tsParticles.init({
    id: 'tsparticles',
    background: { color: 'transparent' },
    fullScreen: { enable: false },
    particles: {
      number: { value: 80, density: { enable: true, area: 800 } },
      color: { value: ['#60e0ff', '#977aff', '#4af2cc', '#ff6b9d'] },
      shape: { type: 'circle' },
      opacity: { value: { min: 0.1, max: 0.5 }, animation: { enable: true, speed: 0.3, sync: false } },
      size: { value: { min: 1, max: 4 }, animation: { enable: true, speed: 2, sync: false } },
      links: {
        enable: true,
        distance: 120,
        color: '#60e0ff',
        opacity: 0.15,
        width: 1
      },
      move: {
        enable: true,
        speed: 0.5,
        direction: 'none',
        random: true,
        straight: false,
        outModes: { default: 'bounce' }
      }
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'grab' },
        onClick: { enable: true, mode: 'push' }
      },
      modes: {
        grab: { distance: 180, links: { opacity: 0.4 } },
        push: { quantity: 4 }
      }
    },
    detectRetina: true
  });
}

function triggerLaunchParticles() {
  const container = tsParticles.dom()[0];
  if (!container) return;

  // Explosión desde el centro del hero
  for (let i = 0; i < 30; i++) {
    container.addParticle({
      position: { x: 50, y: 50 },
      velocity: {
        x: (Math.random() - 0.5) * 10,
        y: (Math.random() - 0.5) * 10
      },
      size: { value: 6 },
      life: { duration: 1.5 },
      color: { value: ['#ff6b9d', '#ffd700', '#60e0ff'] }
    });
  }
}

// ============================================================================
// 3c. WEB AUDIO — Efectos de sonido procedimentales
// ============================================================================
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.volume = 0.65;
    this.sounds = {};
    this.init();
  }

  init() {
    // Crear AudioContext en la primera interacción del usuario
    document.addEventListener('click', () => this.ensureContext(), { once: true });
    document.addEventListener('keydown', () => this.ensureContext(), { once: true });
  }

  ensureContext() {
    if (this.ctx) return;
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.createSounds();
  }

  createSounds() {
    if (!this.ctx) return;

    // Sonido de despegue (rocket launch)
    this.sounds.launch = () => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(80, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, this.ctx.currentTime + 0.15);
      osc.frequency.exponentialRampToValueAtTime(60, this.ctx.currentTime + 0.8);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, this.ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(200, this.ctx.currentTime + 0.8);

      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.3 * this.volume, this.ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 1.2);

      osc.connect(filter).connect(gain).connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 1.3);
    };

    // Sonido de vuelo (whoosh)
    this.sounds.fly = () => {
      const noise = this.ctx.createBufferSource();
      const buffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.5, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < buffer.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.1));
      }
      noise.buffer = buffer;

      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200, this.ctx.currentTime);
      filter.Q.value = 2;

      gain.gain.setValueAtTime(0.15 * this.volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.5);

      noise.connect(filter).connect(gain).connect(this.ctx.destination);
      noise.start();
      noise.stop(this.ctx.currentTime + 0.6);
    };

    // Sonido de impacto
    this.sounds.impact = () => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.3);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(300, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.4 * this.volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.4);

      osc.connect(filter).connect(gain).connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.5);
    };

    // Sonido de click UI
    this.sounds.click = () => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.08 * this.volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

      osc.connect(gain).connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    };

    // Sonido de hover
    this.sounds.hover = () => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1000, this.ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.04 * this.volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.06);

      osc.connect(gain).connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    };

    // Sonido de slider change
    this.sounds.slide = () => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(600, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.03 * this.volume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);

      osc.connect(gain).connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    };

    // Sonido de éxito (trayectoria completada)
    this.sounds.success = () => {
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0, this.ctx.currentTime + i * 0.08);
        gain.gain.linearRampToValueAtTime(0.12 * this.volume, this.ctx.currentTime + i * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.08 + 0.3);
        osc.connect(gain).connect(this.ctx.destination);
        osc.start(this.ctx.currentTime + i * 0.08);
        osc.stop(this.ctx.currentTime + i * 0.08 + 0.4);
      });
    };
  }

  play(name) {
    if (!this.enabled || !this.ctx || !this.sounds[name]) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    try {
      this.sounds[name]();
    } catch (e) {
      console.warn('Audio playback failed:', e);
    }
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    const btn = document.getElementById('soundToggle');
    const icon = document.getElementById('soundIcon');
    const label = document.getElementById('soundLabel');
    if (btn) btn.setAttribute('aria-pressed', enabled);
    if (icon) icon.textContent = enabled ? '🔊' : '🔇';
    if (label) label.textContent = enabled ? 'Sonido activado' : 'Sonido desactivado';
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol / 100));
  }
}

// Instancia global
const audioEngine = new AudioEngine();

// Conectar controles de sonido existentes
function initSoundControls() {
  const toggle = document.getElementById('soundToggle');
  const volume = document.getElementById('soundVolume');

  if (toggle) {
    toggle.addEventListener('click', () => {
      audioEngine.setEnabled(!audioEngine.enabled);
    });
  }

  if (volume) {
    volume.addEventListener('input', () => {
      audioEngine.setVolume(volume.value);
    });
    // Set initial volume
    audioEngine.setVolume(volume.value);
  }
}

// ============================================================================
// 4. GSAP — Coreografías con personalidad
// ============================================================================
function initGSAP() {
  // Config global
  gsap.defaults({ ease: 'power3.out' });
  gsap.config({ nullTargetWarn: false });

  // Hero entrance — escalonado, no mecánico
  const heroTL = gsap.timeline({ defaults: { duration: 1.2, ease: 'expo.out' } });

  heroTL
    .from('.hero-copy > .tag', { y: 30, opacity: 0 }, 0.1)
    .from('.hero-copy > h1', { y: 40, opacity: 0 }, 0.15)
    .from('.hero-copy > p', { y: 30, opacity: 0 }, 0.2)
    .from('.hero-actions .btn', { y: 30, opacity: 0, stagger: 0.08 }, 0.25)
    .from('.hero-meta > *', { y: 20, opacity: 0, stagger: 0.06 }, 0.3)
    .from('.hero-feature-row span', { y: 20, opacity: 0, stagger: 0.04 }, 0.35)
    .from('.hero-rocket', { scale: 0.8, opacity: 0, rotation: -5 }, 0.2)
    .from('.starfield', { opacity: 0 }, 0, '<');

  // Sections reveal — cada una con su carácter
  const sections = gsap.utils.toArray('section.content-section');

  sections.forEach((section, i) => {
    const heading = section.querySelector('.section-heading');
    const content = section.querySelectorAll(':scope > *:not(.section-heading)');

    if (heading) {
      gsap.from(heading.querySelectorAll('.eyebrow, h2, .section-sub'), {
        scrollTrigger: { trigger: section, start: 'top 80%' },
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: 'power3.out'
      });
    }

    gsap.from(content, {
      scrollTrigger: { trigger: section, start: 'top 75%' },
      y: 40,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: 'power3.out'
    });
  });

  // Sim panel — sticky reveal dramático
  gsap.from('.sim-view', {
    scrollTrigger: { trigger: '.sim-layout', start: 'top 85%' },
    y: 60,
    opacity: 0,
    duration: 1.2,
    ease: 'expo.out'
  });

  // Rocket drift continuo
  gsap.to('.hero-rocket', {
    y: '±=20',
    x: '±=10',
    rotation: '±=3',
    duration: 4,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true
  });

  // Ticker items stagger
  gsap.from('.ticker-item', {
    scrollTrigger: { trigger: '.ticker', start: 'top 90%' },
    x: -50,
    opacity: 0,
    stagger: 0.05,
    duration: 0.8,
    ease: 'power3.out'
  });
}

// ============================================================================
// 5. SIMULATION INTEGRATION — Hookear eventos reales
// ============================================================================
function hookSimulation() {
  const graphWrap = document.querySelector('.graph-wrap');

  // Esperar a que la simulación original cargue
  const checkSim = setInterval(() => {
    const launchBtn = document.getElementById('launchBtn');
    const canvas = document.getElementById('trajectoryCanvas');
    if (launchBtn && canvas) {
      clearInterval(checkSim);

      // Override del launch para trigger efectos
      launchBtn.addEventListener('click', () => {
        const isLaunching = launchBtn.textContent.includes('Lanzar') || launchBtn.textContent.includes('Continuar');
        if (isLaunching) {
          window.dispatchEvent(new CustomEvent('sim-launch'));
          triggerLaunchParticles();
          graphWrap?.classList.add('is-active');
          audioEngine.play('launch');

          // Screen shake sutil
          gsap.to('.hero-art', {
            x: '±=8',
            y: '±=4',
            duration: 0.15,
            repeat: 3,
            yoyo: true,
            ease: 'rough({strength: 1, points: 10, taper: "out", randomize: true})'
          });

          // Play fly sound after launch
          setTimeout(() => audioEngine.play('fly'), 300);
        } else {
          graphWrap?.classList.remove('is-active');
        }
      });

      // Detectar fin de simulación
      const originalReset = window.resetAnimation;
      if (originalReset) {
        window.resetAnimation = function(...args) {
          originalReset.apply(this, args);
          graphWrap?.classList.remove('is-active');
          audioEngine.play('impact');
        };
      }

      // Detectar completación de trayectoria (cuando progress llega a 1)
      let lastProgress = 0;
      const originalRender2 = window.render;
      if (originalRender2) {
        window.render = function(...args) {
          originalRender2.apply(this, args);
          const parseNum = (str) => parseFloat((str || '0').replace(',', '.'));
          const progress = parseNum(document.getElementById('liveTime')?.textContent) /
                          parseNum(document.getElementById('timeResult')?.textContent);
          if (!isNaN(progress) && progress > 0) {
            window.dispatchEvent(new CustomEvent('sim-progress', { detail: { progress } }));
            // Play success sound when trajectory completes
            if (lastProgress < 1 && progress >= 1) {
              audioEngine.play('success');
            }
            lastProgress = progress;
          }
        };
      }

      // Emitir progreso para Three.js
      const originalRender = window.render;
      if (originalRender) {
        window.render = function(...args) {
          originalRender.apply(this, args);
          const parseNum = (str) => parseFloat((str || '0').replace(',', '.'));
          const progress = parseNum(document.getElementById('liveTime')?.textContent) /
                          parseNum(document.getElementById('timeResult')?.textContent);
          if (!isNaN(progress) && progress > 0) {
            window.dispatchEvent(new CustomEvent('sim-progress', { detail: { progress } }));
          }
        };
      }
    }
  }, 100);
}

// ============================================================================
// 6. MICRO-INTERACCIONES VISCERALES
// ============================================================================
function initMicroInteractions() {
  // Botones — feedback táctil + sonido
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousedown', () => gsap.to(btn, { scale: 0.96, duration: 0.1 }));
    btn.addEventListener('mouseup', () => {
      gsap.to(btn, { scale: 1, duration: 0.2, ease: 'back.out(3)' });
      audioEngine.play('click');
    });
    btn.addEventListener('mouseleave', () => gsap.to(btn, { scale: 1, duration: 0.2 }));
    btn.addEventListener('mouseenter', () => audioEngine.play('hover'));
  });

  // Cards — tilt 3D sutil + sonido hover
  let cardHoverTimeout = null;
  document.querySelectorAll('.how-card, .result-card, .member-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, {
        rotationY: x * 8,
        rotationX: -y * 8,
        transformPerspective: 1000,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
    card.addEventListener('mouseenter', () => {
      if (!cardHoverTimeout) {
        audioEngine.play('hover');
        cardHoverTimeout = setTimeout(() => cardHoverTimeout = null, 300);
      }
    });
    card.addEventListener('mouseleave', () =>
      gsap.to(card, { rotationY: 0, rotationX: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' })
    );
  });

  // Sliders — glow al arrastrar + sonido
  document.querySelectorAll('input[type="range"]').forEach(slider => {
    slider.addEventListener('input', () => {
      const thumb = slider.querySelector('::-webkit-slider-thumb') || slider;
      gsap.to(slider, { boxShadow: '0 0 20px #60e0ff66', duration: 0.1 });
      clearTimeout(slider._glowTimeout);
      slider._glowTimeout = setTimeout(() =>
        gsap.to(slider, { boxShadow: 'none', duration: 0.5 }), 300
      );
      // Throttle slide sound
      if (!slider._slideSoundTimeout) {
        audioEngine.play('slide');
        slider._slideSoundTimeout = setTimeout(() => slider._slideSoundTimeout = null, 100);
      }
    });
  });

  // Nav links — underline animado
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.style.position = 'relative';
    link.style.overflow = 'hidden';
    const underline = document.createElement('span');
    underline.style.cssText = `
      position:absolute; bottom:0; left:0; width:100%; height:2px;
      background:linear-gradient(90deg,#60e0ff,#977aff);
      transform:scaleX(0); transform-origin:right;
      transition:transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    `;
    link.appendChild(underline);
    link.addEventListener('mouseenter', () => {
      underline.style.transformOrigin = 'left';
      underline.style.transform = 'scaleX(1)';
    });
    link.addEventListener('mouseleave', () => {
      underline.style.transformOrigin = 'right';
      underline.style.transform = 'scaleX(0)';
    });
  });
}

// ============================================================================
// 6b. HERO PARALLAX — Scroll-linked depth
// ============================================================================
function initHeroParallax() {
  const hero = document.querySelector('.hero');
  const rocket = document.querySelector('.hero-rocket');
  const starfield = document.querySelector('.starfield');
  if (!hero || !rocket) return;

  lenis.on('scroll', ({ scroll }) => {
    const heroRect = hero.getBoundingClientRect();
    if (heroRect.bottom < 0) return;

    const progress = 1 - heroRect.top / (heroRect.height + window.innerHeight);
    const clamped = Math.max(0, Math.min(1, progress));

    // Rocket parallax
    gsap.set(rocket, {
      y: `+=${clamped * 40}`,
      rotation: clamped * 5,
      scale: 1 - clamped * 0.15
    });

    // Starfield parallax
    if (starfield) {
      gsap.set(starfield, { y: clamped * 100 });
    }

    // Hero copy fade
    const copy = hero.querySelector('.hero-copy');
    if (copy) {
      gsap.set(copy, { opacity: 1 - clamped * 0.6, y: clamped * 30 });
    }
  });
}

// ============================================================================
// 6c. READING PROGRESS — Top bar
// ============================================================================
function initReadingProgress() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position:fixed;top:0;left:0;height:3px;z-index:9999;
    background:linear-gradient(90deg,#60e0ff,#977aff,#4af2cc);
    transform-origin:left;transform:scaleX(0);
    box-shadow:0 0 20px #60e0ff,0 0 40px #977aff;
    pointer-events:none;
  `;
  document.body.appendChild(bar);

  lenis.on('scroll', ({ scroll, limit }) => {
    const progress = limit > 0 ? scroll / limit : 0;
    bar.style.transform = `scaleX(${progress})`;
  });
}

// ============================================================================
// 6d. MAGNETIC BUTTONS — Atracción magnética
// ============================================================================
function initMagneticButtons() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  document.querySelectorAll('.btn, .preset, .graph-fit-btn').forEach(btn => {
    let bounds = null;

    btn.addEventListener('mousemove', (e) => {
      if (!bounds) bounds = btn.getBoundingClientRect();
      const x = e.clientX - bounds.left - bounds.width / 2;
      const y = e.clientY - bounds.top - bounds.height / 2;
      gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
    });

    btn.addEventListener('mouseleave', () => {
      bounds = null;
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    });
  });
}

// ============================================================================
// 7. CURSOR PERSONALIZADO — Solo en desktop, no invasivo
// ============================================================================
function initCustomCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const cursor = document.createElement('div');
  cursor.className = 'brutal-cursor';
  cursor.style.cssText = `
    position:fixed; top:0; left:0; width:32px; height:32px;
    border:2px solid #60e0ff; border-radius:50%;
    pointer-events:none; z-index:9999;
    transform:translate(-50%,-50%);
    transition:width 0.2s,height 0.2s,border-color 0.2s,background 0.2s;
    mix-blend-mode:difference;
  `;
  document.body.appendChild(cursor);

  const cursorInner = document.createElement('div');
  cursorInner.style.cssText = `
    width:8px; height:8px; border-radius:50%;
    background:#60e0ff; margin:10px;
    transition:transform 0.15s;
  `;
  cursor.appendChild(cursorInner);

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Estados interactivos
  const interactive = 'a, button, .btn, input[type="range"], .preset, .sim-view, .how-card, .result-card, .member-card';
  document.querySelectorAll(interactive).forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '56px';
      cursor.style.height = '56px';
      cursor.style.borderColor = '#977aff';
      cursor.style.background = 'rgba(151, 122, 255, 0.1)';
      cursorInner.style.transform = 'scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '32px';
      cursor.style.height = '32px';
      cursor.style.borderColor = '#60e0ff';
      cursor.style.background = 'transparent';
      cursorInner.style.transform = 'scale(1)';
    });
  });
}

// ============================================================================
// 8. PERFORMANCE — Respeta prefers-reduced-motion
// ============================================================================
function respectsReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// ============================================================================
// 9. THEME TOGGLE — Dark/Light mode
// ============================================================================
function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  // Load saved theme or detect system preference
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

  document.documentElement.setAttribute('data-theme', initialTheme);
  toggle.setAttribute('aria-pressed', initialTheme === 'dark');

  toggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    toggle.setAttribute('aria-pressed', newTheme === 'dark');

    // Trigger custom event for other components
    window.dispatchEvent(new CustomEvent('theme-change', { detail: { theme: newTheme } }));
  });

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      const newTheme = e.matches ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      toggle.setAttribute('aria-pressed', newTheme === 'dark');
    }
  });
}

// ============================================================================
// INIT — Orquestación
// ============================================================================
(async function init() {
  // Initialize theme immediately (before checking reduced motion)
  initThemeToggle();

  if (respectsReducedMotion()) {
    document.documentElement.classList.add('reduce-motion');
    return;
  }

  // Orden importa: fondo → tarjetas 3D → badge 3D → partículas → animaciones → hooks
  new Atmosphere();
  initCard3D();
  await initParticles();
  initGSAP();
  initMicroInteractions();
  initCustomCursor();
  initHeroParallax();
  initReadingProgress();
  initMagneticButtons();
  initSoundControls();
  hookSimulation();

  console.log('%c🚀 BRUTAL CORE ACTIVO', 'font-size:16px;color:#60e0ff;font-weight:bold');
  console.log('%cThree.js + tsParticles + Lenis + GSAP + Web Audio', 'color:#977aff');
})();