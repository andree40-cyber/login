// ============================================================================
// SIMULATION INTEGRATION — Hookear eventos reales
// ============================================================================

import { gsap } from 'gsap';
import { triggerLaunchParticles } from './particles.js';
import { audioEngine } from './audio.js';

export function hookSimulation() {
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

      // Emitir progreso para Three.js
      let lastProgress = 0;
      const originalRender = window.render;
      if (originalRender) {
        window.render = function(...args) {
          originalRender.apply(this, args);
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
    }
  }, 100);
}