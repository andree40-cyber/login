// ============================================================================
// MICRO-INTERACCIONES VISCERALES
// ============================================================================

import { gsap } from 'gsap';
import { audioEngine } from './audio.js';

export function initMicroInteractions() {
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
      audioEngine.play('hover');
    });
    link.addEventListener('mouseleave', () => {
      underline.style.transformOrigin = 'right';
      underline.style.transform = 'scaleX(0)';
    });
  });
}