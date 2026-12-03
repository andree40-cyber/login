// ============================================================================
// GSAP — Coreografías con personalidad
// ============================================================================

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// RoughEase disponible como string 'rough()'

export function initGSAP() {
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