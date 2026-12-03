// ============================================================================
// TSPARTICLES — Partículas que reaccionan al lanzamiento
// ============================================================================

import { tsParticles } from '@tsparticles/engine';
import { loadFull } from 'tsparticles';

let motionReduced = false;

export async function initParticles({ reducedMotion = false } = {}) {
  motionReduced = reducedMotion;
  await loadFull(tsParticles);

  const container = document.getElementById('tsparticles');
  if (!container) return;

  await tsParticles.load({
    id: 'tsparticles',
    options: {
      background: { color: 'transparent' },
      fullScreen: { enable: false },
      particles: {
        number: { value: 80, density: { enable: true, area: 800 } },
        color: { value: ['#60e0ff', '#977aff', '#4af2cc', '#ff6b9d'] },
        shape: { type: 'circle' },
        opacity: { value: { min: 0.1, max: 0.5 }, animation: { enable: !reducedMotion, speed: 0.3, sync: false } },
        size: { value: { min: 1, max: 4 }, animation: { enable: !reducedMotion, speed: 2, sync: false } },
        links: {
          enable: true,
          distance: 120,
          color: '#60e0ff',
          opacity: 0.15,
          width: 1
        },
        move: {
          enable: !reducedMotion,
          speed: 0.5,
          direction: 'none',
          random: true,
          straight: false,
          outModes: { default: 'bounce' }
        }
      },
      interactivity: {
        events: {
          onHover: { enable: !reducedMotion, mode: 'grab' },
          onClick: { enable: !reducedMotion, mode: 'push' }
        },
        modes: {
          grab: { distance: 180, links: { opacity: 0.4 } },
          push: { quantity: 4 }
        }
      },
      detectRetina: true
    },
  });
}

export function triggerLaunchParticles() {
  if (motionReduced) return;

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