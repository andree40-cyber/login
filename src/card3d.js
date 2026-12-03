// ============================================================================
// CARD 3D — Mini escenas 3D por tarjeta
// ============================================================================

import * as THREE from 'three';
import { gsap } from 'gsap';

export class Card3D {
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

// Inicializar 3D en todas las tarjetas
export function initCard3D(respectsReducedMotion) {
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