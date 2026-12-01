// ============================================================================
// HERO PARALLAX — Scroll-linked depth
// ============================================================================

import { gsap } from 'gsap';

export function initHeroParallax(lenis) {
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