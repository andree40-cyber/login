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
import { initPWA } from './pwa.js';
import { initChallenges } from './challenges.js';
import { initShortcuts, exportData, importData, createExportButton, createImportButton } from './shortcuts.js';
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

  const reducedMotion = respectsReducedMotion();
  if (reducedMotion) {
    document.documentElement.classList.add('reduce-motion');
  }

  // Orden importa: fondo → tarjetas 3D → badge 3D → partículas → animaciones → hooks
  if (!reducedMotion) new Atmosphere();
  initCard3D(respectsReducedMotion);
  if (!reducedMotion) new Valuation3D();
  await initParticles({ reducedMotion });
  if (!reducedMotion) {
    initGSAP();
    initMicroInteractions();
    initCustomCursor();
    initHeroParallax(lenis);
    initMagneticButtons();
  }
  initReadingProgress(lenis);
  initSoundControls();
  hookSimulation();

  // Connected experience (historial, logros, onboarding, hints, dashboard)
  initConnected();
  initDashboard();
  initOnboarding();

  // New: PWA, Challenges, Shortcuts
  initPWA();
  initChallenges();
  initShortcuts();

  // Add export/import buttons to dashboard stats panel
  setTimeout(() => {
    const statsGrid = document.getElementById('statsGrid');
    if (statsGrid) {
      const exportBtn = createExportButton();
      const importBtn = createImportButton();
      statsGrid.appendChild(exportBtn);
      statsGrid.appendChild(importBtn);
    }
  }, 1000);

  console.log('%c🚀 BRUTAL CORE ACTIVO', 'font-size:16px;color:#60e0ff;font-weight:bold');
  console.log('%cThree.js + tsParticles + Lenis + GSAP + Web Audio + PWA + Challenges', 'color:#977aff');
})();

// Export for debugging
import { getChallenges, getChallengeProgress } from './challenges.js';
import { isPWA } from './pwa.js';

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
  },
  // New exports
  challenges: { getChallenges, getChallengeProgress },
  shortcuts: { exportData, importData },
  pwa: { isPWA }
};