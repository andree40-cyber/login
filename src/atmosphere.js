// ============================================================================
// ATMOSPHERE — Three.js fondo atmosférico que respira con la simulación
// ============================================================================

import * as THREE from 'three';
import { gsap } from 'gsap';

export class Atmosphere {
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