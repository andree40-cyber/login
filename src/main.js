// ============================================================================
// MAIN ENTRY POINT — Orquestación modular
// ============================================================================

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import modules
import { Atmosphere } from './atmosphere.js';
import { initCard3D } from './card3d.js';
import { Valuation3D } from './valuation3d.js';
import { initParticles, triggerLaunchParticles } from './particles.js';
import { initGSAP } from './gsap.js';
import { hookSimulation } from './simulation.js';
import { initMicroInteractions } from './micro-interactions.js';
import { initCustomCursor } from './cursor.js';
import { initHeroParallax } from './parallax.js';
import { initReadingProgress } from './reading-progress.js';
import { initMagneticButtons } from './magnetic.js';
import { initThemeToggle } from './theme.js';
import { initSoundControls, audioEngine } from './audio.js';
import { respectsReducedMotion } from './utils.js';
import { initOnboarding } from './onboarding.js';
import { initConnected } from './connected.js';
import { initDashboard } from './dashboard.js';
import { addToHistory, getHistory, removeFromHistory, clearHistory, loadExperiment,
  getAchievements, getUnlockedCount, getStats, recordLaunch, recordPlanetVisit,
  recordDirectAdjustment, recordThemeChange, recordShare, getPreferences, setPreference,
  createShareUrl, parseShareUrl, getSharedExperiments, checkHints, dismissAllHints } from './connected.js';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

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
  initCard3D(respectsReducedMotion);
  new Valuation3D();
  await initParticles();
  initGSAP();
  initMicroInteractions();
  initCustomCursor();
  initHeroParallax(lenis);
  initReadingProgress(lenis);
  initMagneticButtons();
  initSoundControls();
  hookSimulation();

  // Connected experience (historial, logros, onboarding, hints, dashboard)
  initConnected();
  initDashboard();
  initOnboarding();

  console.log('%c🚀 BRUTAL CORE ACTIVO', 'font-size:16px;color:#60e0ff;font-weight:bold');
  console.log('%cThree.js + tsParticles + Lenis + GSAP + Web Audio', 'color:#977aff');
})();

// Export for debugging
window.__BRUTAL_CORE__ = {
  audioEngine,
  lenis,
  gsap,
  ScrollTrigger,
  triggerLaunchParticles,
  // Connected experience
  connected: {
    addToHistory,
    getHistory,
    removeFromHistory,
    clearHistory,
    loadExperiment,
    getAchievements,
    getUnlockedCount,
    getStats,
    recordLaunch,
    recordPlanetVisit,
    recordDirectAdjustment,
    recordThemeChange,
    recordShare,
    getPreferences,
    setPreference,
    createShareUrl,
    parseShareUrl,
    getSharedExperiments,
    checkHints,
    dismissAllHints
  }
};