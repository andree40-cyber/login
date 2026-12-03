// ============================================================================
// SIMULATION INTEGRATION — Hookear eventos reales + Connected Experience
// ============================================================================

import { gsap } from 'gsap';
import { triggerLaunchParticles } from './particles.js';
import { audioEngine } from './audio.js';
import { recordLaunch, recordPlanetVisit, recordDirectAdjustment, addToHistory } from './connected.js';

let lastGravity = 9.81;
let launchCount = 0;

export function hookSimulation() {
  const graphWrap = document.querySelector('.graph-wrap');

  // Esperar a que la simulación original cargue
  const checkSim = setInterval(() => {
    const launchBtn = document.getElementById('launchBtn');
    const canvas = document.getElementById('trajectoryCanvas');
    const velocitySlider = document.getElementById('velocity');
    const angleSlider = document.getElementById('angle');
    const gravitySlider = document.getElementById('gravity');
    const targetHeight = document.getElementById('targetHeight');
    const targetTime = document.getElementById('targetTime');

    if (launchBtn && canvas) {
      clearInterval(checkSim);

      // Track gravity changes for planet visits
      if (gravitySlider) {
        gravitySlider.addEventListener('input', () => {
          const g = parseFloat(gravitySlider.value);
          if (g !== lastGravity) {
            recordPlanetVisit(g);
            lastGravity = g;
          }
        });
        lastGravity = parseFloat(gravitySlider.value);
      }

      // Track direct adjustments
      if (targetHeight) {
        targetHeight.addEventListener('input', () => recordDirectAdjustment());
      }
      if (targetTime) {
        targetTime.addEventListener('input', () => recordDirectAdjustment());
      }

      // Override del launch para trigger efectos + connected
      launchBtn.addEventListener('click', () => {
        const isLaunching = launchBtn.textContent.includes('Lanzar') || launchBtn.textContent.includes('Continuar');
        if (isLaunching) {
          launchCount++;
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

      // Detectar fin de simulación y grabar en connected
      const originalReset = window.resetAnimation;
      if (originalReset) {
        window.resetAnimation = function(...args) {
          originalReset.apply(this, args);
          graphWrap?.classList.remove('is-active');
          audioEngine.play('impact');

          // Record launch data to connected experience
          setTimeout(() => {
            const parseNum = (str) => parseFloat((str || '0').replace(',', '.'));
            const velocity = velocitySlider ? parseFloat(velocitySlider.value) : 0;
            const angle = angleSlider ? parseFloat(angleSlider.value) : 0;
            const gravity = gravitySlider ? parseFloat(gravitySlider.value) : 9.81;

            const range = parseNum(document.getElementById('rangeResult')?.textContent);
            const maxHeight = parseNum(document.getElementById('heightResult')?.textContent);
            const flightTime = parseNum(document.getElementById('timeResult')?.textContent);

            // Record stats
            recordLaunch({
              velocity,
              maxHeight,
              range,
              flightTime
            });

            // Save to history
            addToHistory({
              velocity,
              angle,
              gravity,
              range,
              maxHeight,
              flightTime,
              timestamp: Date.now()
            });
          }, 100);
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