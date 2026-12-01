// ============================================================================
// VALUATION BADGE 3D — Efecto 3D al hacer hover en el badge S/ 300
// ============================================================================

import * as THREE from 'three';
import { gsap } from 'gsap';

export class Valuation3D {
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