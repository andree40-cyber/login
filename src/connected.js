// ============================================================================
// CONNECTED EXPERIENCE — Historial, logros, dashboard personal, compartir
// ============================================================================

import { gsap } from 'gsap';
import { audioEngine } from './audio.js';

const STORAGE_KEYS = {
  history: 'vectorlab_history_v1',
  achievements: 'vectorlab_achievements_v1',
  stats: 'vectorlab_stats_v1',
  preferences: 'vectorlab_preferences_v1',
  sharedExperiments: 'vectorlab_shared_v1'
};

// Achievement definitions
const ACHIEVEMENTS = [
  { id: 'first_launch', name: 'Primer despegue', desc: 'Lanza tu primer proyectil', icon: '🚀', condition: (stats) => stats.launches >= 1 },
  { id: 'explorer', name: 'Explorador interestelar', desc: 'Prueba las 3 gravedades (Tierra, Marte, Luna)', icon: '🪐', condition: (stats) => stats.planetsVisited?.size >= 3 },
  { id: 'height_master', name: 'Maestro de la altura', desc: 'Alcanza más de 200m de altura máxima', icon: '📏', condition: (stats) => stats.maxHeight >= 200 },
  { id: 'range_master', name: 'Arquero cósmico', desc: 'Logra un alcance superior a 500m', icon: '🏹', condition: (stats) => stats.maxRange >= 500 },
  { id: 'time_master', name: 'Guardian del tiempo', desc: 'Vuelo de más de 15 segundos', icon: '⏱', condition: (stats) => stats.maxTime >= 15 },
  { id: 'precision', name: 'Cirujano de la física', desc: 'Usa ajustes directos 5 veces', icon: '🎯', condition: (stats) => stats.directAdjustments >= 5 },
  { id: 'speed_demon', name: 'Demonio de la velocidad', desc: 'Lanza a más de 100 m/s', icon: '⚡', condition: (stats) => stats.maxVelocity >= 100 },
  { id: 'night_owl', name: 'Búho nocturno', desc: 'Simula en modo oscuro', icon: '🌙', condition: (stats) => stats.darkModeUsed },
  { id: 'light_bearer', name: 'Portador de luz', desc: 'Simula en modo claro', icon: '☀️', condition: (stats) => stats.lightModeUsed },
  { id: 'persistent', name: 'Científico persistente', desc: 'Realiza 20 lanzamientos', icon: '🔬', condition: (stats) => stats.launches >= 20 },
  { id: 'sharer', name: 'Compartidor de conocimiento', desc: 'Comparte un experimento', icon: '🔗', condition: (stats) => stats.sharedCount >= 1 },
  { id: 'collector', name: 'Coleccionista de trayectorias', desc: 'Guarda 10 experimentos en el historial', icon: '📚', condition: (stats) => stats.historyCount >= 10 }
];

// Default state
function getDefaultState() {
  return {
    history: [],
    achievements: {},
    stats: {
      launches: 0,
      planetsVisited: new Set(),
      maxHeight: 0,
      maxRange: 0,
      maxTime: 0,
      maxVelocity: 0,
      directAdjustments: 0,
      darkModeUsed: false,
      lightModeUsed: false,
      sharedCount: 0,
      historyCount: 0,
      firstVisit: Date.now(),
      lastVisit: Date.now()
    },
    preferences: {
      soundEnabled: true,
      soundVolume: 0.65,
      theme: 'dark',
      reducedMotion: false,
      autoSave: true,
      showHints: true
    }
  };
}

// Load state from localStorage
function loadState() {
  try {
    const history = JSON.parse(localStorage.getItem(STORAGE_KEYS.history) || '[]');
    const achievements = JSON.parse(localStorage.getItem(STORAGE_KEYS.achievements) || '{}');
    const stats = JSON.parse(localStorage.getItem(STORAGE_KEYS.stats) || '{}');
    const preferences = JSON.parse(localStorage.getItem(STORAGE_KEYS.preferences) || '{}');

    // Convert planetsVisited back to Set
    if (stats.planetsVisited && Array.isArray(stats.planetsVisited)) {
      stats.planetsVisited = new Set(stats.planetsVisited);
    } else if (!stats.planetsVisited) {
      stats.planetsVisited = new Set();
    }

    const defaults = getDefaultState();
    return {
      history,
      achievements: { ...defaults.achievements, ...achievements },
      stats: { ...defaults.stats, ...stats },
      preferences: { ...defaults.preferences, ...preferences }
    };
  } catch (e) {
    console.warn('Failed to load connected state:', e);
    return getDefaultState();
  }
}

// Save state to localStorage
function saveState(state) {
  try {
    const toSave = {
      ...state,
      stats: {
        ...state.stats,
        planetsVisited: Array.from(state.stats.planetsVisited || [])
      }
    };
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(toSave.history));
    localStorage.setItem(STORAGE_KEYS.achievements, JSON.stringify(toSave.achievements));
    localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(toSave.stats));
    localStorage.setItem(STORAGE_KEYS.preferences, JSON.stringify(toSave.preferences));
  } catch (e) {
    console.warn('Failed to save connected state:', e);
  }
}

// State instance
let state = loadState();
let listeners = new Set();

// Subscribe to state changes
export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notify() {
  listeners.forEach(fn => fn(state));
  saveState(state);
}

// ============================================================================
// HISTORY — Experimentos guardados
// ============================================================================

export function addToHistory(experiment) {
  const entry = {
    id: crypto.randomUUID(),
    timestamp: Date.now(),
    ...experiment
  };

  state.history.unshift(entry);
  // Keep only last 50
  if (state.history.length > 50) state.history = state.history.slice(0, 50);

  state.stats.historyCount = state.history.length;
  state.stats.lastVisit = Date.now();
  notify();
  checkAchievements();
}

export function getHistory() {
  return [...state.history];
}

export function removeFromHistory(id) {
  state.history = state.history.filter(h => h.id !== id);
  state.stats.historyCount = state.history.length;
  notify();
}

export function clearHistory() {
  state.history = [];
  state.stats.historyCount = 0;
  notify();
}

export function loadExperiment(id) {
  return state.history.find(h => h.id === id);
}

// ============================================================================
// ACHIEVEMENTS — Sistema de logros
// ============================================================================

export function getAchievements() {
  return ACHIEVEMENTS.map(a => ({
    ...a,
    unlocked: !!state.achievements[a.id],
    unlockedAt: state.achievements[a.id]?.unlockedAt || null
  }));
}

export function getUnlockedCount() {
  return Object.keys(state.achievements).length;
}

function checkAchievements() {
  ACHIEVEMENTS.forEach(a => {
    if (!state.achievements[a.id] && a.condition(state.stats)) {
      unlockAchievement(a.id);
    }
  });
}

function unlockAchievement(id) {
  state.achievements[id] = { unlockedAt: Date.now() };
  const achievement = ACHIEVEMENTS.find(a => a.id === id);
  if (achievement) {
    showAchievementToast(achievement);
    audioEngine.play('success');
  }
  notify();
}

function showAchievementToast(achievement) {
  const toast = document.createElement('div');
  toast.className = 'achievement-toast';
  toast.innerHTML = `
    <div class="achievement-icon">${achievement.icon}</div>
    <div class="achievement-info">
      <div class="achievement-label">¡Logro desbloqueado!</div>
      <div class="achievement-name">${achievement.name}</div>
      <div class="achievement-desc">${achievement.desc}</div>
    </div>
  `;
  document.body.appendChild(toast);

  gsap.fromTo(toast, { x: 400, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' });

  setTimeout(() => {
    gsap.to(toast, { x: 400, opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: () => toast.remove() });
  }, 5000);
}

// ============================================================================
// STATS — Estadísticas personales
// ============================================================================

export function getStats() {
  return { ...state.stats, planetsVisited: Array.from(state.stats.planetsVisited || []) };
}

export function recordLaunch(data) {
  state.stats.launches++;
  state.stats.maxHeight = Math.max(state.stats.maxHeight, data.maxHeight || 0);
  state.stats.maxRange = Math.max(state.stats.maxRange, data.range || 0);
  state.stats.maxTime = Math.max(state.stats.maxTime, data.flightTime || 0);
  state.stats.maxVelocity = Math.max(state.stats.maxVelocity, data.velocity || 0);
  state.stats.lastVisit = Date.now();
  notify();
  checkAchievements();
}

export function recordPlanetVisit(gravity) {
  const planetMap = { 9.81: 'earth', 3.71: 'mars', 1.62: 'moon' };
  if (planetMap[gravity]) {
    state.stats.planetsVisited.add(planetMap[gravity]);
    notify();
    checkAchievements();
  }
}

export function recordDirectAdjustment() {
  state.stats.directAdjustments++;
  notify();
  checkAchievements();
}

export function recordThemeChange(theme) {
  if (theme === 'dark') state.stats.darkModeUsed = true;
  if (theme === 'light') state.stats.lightModeUsed = true;
  notify();
  checkAchievements();
}

export function recordShare() {
  state.stats.sharedCount++;
  notify();
  checkAchievements();
}

// ============================================================================
// PREFERENCES — Preferencias del usuario
// ============================================================================

export function getPreferences() {
  return { ...state.preferences };
}

export function setPreference(key, value) {
  if (key in state.preferences) {
    state.preferences[key] = value;
    notify();
  }
}

// ============================================================================
// SHARE — Experimentos compartibles via URL
// ============================================================================

export function createShareUrl(experiment) {
  const params = new URLSearchParams();
  params.set('v', experiment.velocity.toString());
  params.set('a', experiment.angle.toString());
  params.set('g', experiment.gravity.toString());
  params.set('t', Date.now().toString(36)); // timestamp for uniqueness

  const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;

  // Save to shared experiments
  const shared = JSON.parse(localStorage.getItem(STORAGE_KEYS.sharedExperiments) || '[]');
  shared.unshift({ url, experiment, createdAt: Date.now() });
  if (shared.length > 20) shared.pop();
  localStorage.setItem(STORAGE_KEYS.sharedExperiments, JSON.stringify(shared));

  recordShare();
  return url;
}

export function parseShareUrl() {
  const params = new URLSearchParams(window.location.search);
  if (!params.has('v') || !params.has('a') || !params.has('g')) return null;

  return {
    velocity: parseFloat(params.get('v')),
    angle: parseFloat(params.get('a')),
    gravity: parseFloat(params.get('g'))
  };
}

export function getSharedExperiments() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.sharedExperiments) || '[]');
}

// ============================================================================
// CONTEXTUAL HINTS — Guía inteligente
// ============================================================================

const HINTS = [
  {
    id: 'try_mars',
    trigger: (stats) => stats.launches >= 3 && !stats.planetsVisited?.has('mars'),
    message: '¿Sabes qué pasa en Marte? La gravedad es 3.71 m/s². ¡Prueba el botón 🔴!',
    target: '.preset[data-gravity="3.71"]',
    once: true
  },
  {
    id: 'try_direct_height',
    trigger: (stats) => stats.launches >= 5 && stats.directAdjustments === 0,
    message: '¿Quieres una altura exacta? Usa "Altura máxima deseada" — la velocidad se calcula sola.',
    target: '#targetHeight',
    once: true
  },
  {
    id: 'try_sound',
    trigger: (stats) => stats.launches >= 2 && state.preferences.soundEnabled,
    message: 'Escucha el despegue 🚀, el vuelo 💨 y el impacto 💥. Cada lanzamiento tiene su banda sonora.',
    target: '#soundToggle',
    once: true
  },
  {
    id: 'try_share',
    trigger: (stats) => stats.launches >= 10 && stats.sharedCount === 0,
    message: '¿Lograste una trayectoria épica? Compártela con un enlace único.',
    target: '#launchBtn',
    once: true
  },
  {
    id: 'try_theme',
    trigger: (stats) => stats.launches >= 5 && !stats.lightModeUsed && !stats.darkModeUsed,
    message: 'Prueba el modo claro ☀️ — el botón de tema está en la navegación superior.',
    target: '#themeToggle',
    once: true
  }
];

let currentHint = null;
let hintElement = null;

export function checkHints() {
  if (!state.preferences.showHints) return;

  for (const hint of HINTS) {
    const alreadyShown = state.achievements[`hint_${hint.id}`];
    if (alreadyShown) continue;

    if (hint.trigger(state.stats)) {
      showHint(hint);
      state.achievements[`hint_${hint.id}`] = { shownAt: Date.now() };
      notify();
      break; // Only show one at a time
    }
  }
}

function showHint(hint) {
  if (hintElement) hintElement.remove();

  const target = document.querySelector(hint.target);
  if (!target) return;

  hintElement = document.createElement('div');
  hintElement.className = 'contextual-hint';
  hintElement.innerHTML = `
    <div class="hint-content">
      <span class="hint-icon">💡</span>
      <p>${hint.message}</p>
    </div>
    <button class="hint-dismiss" aria-label="Descartar">✕</button>
  `;

  document.body.appendChild(hintElement);

  // Position near target
  const rect = target.getBoundingClientRect();
  hintElement.style.cssText = `
    top: ${rect.bottom + 12}px;
    left: ${rect.left + rect.width / 2}px;
    transform: translateX(-50%);
  `;

  gsap.fromTo(hintElement, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)' });
  audioEngine.play('slide');

  hintElement.querySelector('.hint-dismiss').addEventListener('click', () => {
    gsap.to(hintElement, { opacity: 0, y: -10, duration: 0.2, onComplete: () => hintElement.remove() });
    hintElement = null;
  });

  // Auto dismiss after 10 seconds
  setTimeout(() => {
    if (hintElement) {
      gsap.to(hintElement, { opacity: 0, y: -10, duration: 0.3, onComplete: () => { hintElement.remove(); hintElement = null; } });
    }
  }, 10000);
}

export function dismissAllHints() {
  state.preferences.showHints = false;
  notify();
  if (hintElement) {
    hintElement.remove();
    hintElement = null;
  }
}

// ============================================================================
// PRESENCE — Indicadores de comunidad (simulados)
// ============================================================================

const PRESENCE_MESSAGES = [
  '🚀 Alguien en Madrid acaba de lanzar a 120 m/s',
  '🔴 Marte fue visitado hace 2 minutos',
  '📏 Nuevo récord: 847m de alcance',
  '🌙 La Luna es popular hoy — 12 visitas',
  '⚡ Velocidad récord: 118 m/s',
  '🎯 Alguien usó ajustes directos por primera vez',
  '🔗 Se compartió un experimento nuevo',
  '🌙 Modo oscuro activado por 5 usuarios',
  '☀️ Modo claro elegido por 3 exploradores'
];

let presenceElement = null;
let presenceInterval = null;

export function initPresence() {
  // Create presence indicator
  presenceElement = document.createElement('div');
  presenceElement.className = 'presence-indicator';
  presenceElement.innerHTML = `
    <div class="presence-dot" aria-hidden="true"></div>
    <span class="presence-text">Conectado al laboratorio</span>
    <button class="presence-toggle" aria-label="Ocultar actividad">✕</button>
  `;
  document.body.appendChild(presenceElement);

  presenceElement.querySelector('.presence-toggle').addEventListener('click', () => {
    presenceElement.classList.add('hidden');
    state.preferences.showPresence = false;
    notify();
  });

  // Show simulated activity periodically
  presenceInterval = setInterval(() => {
    if (!state.preferences.showPresence) return;
    showPresenceMessage();
  }, 45000); // Every 45 seconds

  // Initial message after 10 seconds
  setTimeout(() => {
    if (state.preferences.showPresence) showPresenceMessage();
  }, 10000);
}

function showPresenceMessage() {
  if (!presenceElement || presenceElement.classList.contains('hidden')) return;

  const message = PRESENCE_MESSAGES[Math.floor(Math.random() * PRESENCE_MESSAGES.length)];
  const textEl = presenceElement.querySelector('.presence-text');
  textEl.textContent = message;
  presenceElement.classList.add('active');

  setTimeout(() => {
    presenceElement.classList.remove('active');
    textEl.textContent = 'Conectado al laboratorio';
  }, 5000);
}

export function destroyPresence() {
  if (presenceInterval) clearInterval(presenceInterval);
  if (presenceElement) presenceElement.remove();
}

// ============================================================================
// INIT — Inicialización completa
// ============================================================================

export function initConnected() {
  // Apply saved preferences
  applyPreferences();

  // Check for shared experiment in URL
  const sharedExp = parseShareUrl();
  if (sharedExp) {
    applySharedExperiment(sharedExp);
  }

  // Initialize presence
  initPresence();

  // Check hints after a delay
  setTimeout(checkHints, 3000);

  // Periodic hint checks
  setInterval(checkHints, 30000);

  console.log('%c🔗 CONNECTED EXPERIENCE ACTIVO', 'font-size:14px;color:#4af2cc;font-weight:bold');
  console.log(`Historial: ${state.history.length} | Logros: ${getUnlockedCount()}/${ACHIEVEMENTS.length} | Lanzamientos: ${state.stats.launches}`);
}

function applyPreferences() {
  const prefs = state.preferences;

  // Theme
  if (prefs.theme) {
    document.documentElement.setAttribute('data-theme', prefs.theme);
    recordThemeChange(prefs.theme);
  }

  // Sound
  if (window.__BRUTAL_CORE__ && window.__BRUTAL_CORE__.audioEngine) {
    window.__BRUTAL_CORE__.audioEngine.setEnabled(prefs.soundEnabled);
    window.__BRUTAL_CORE__.audioEngine.setVolume(prefs.soundVolume);
  }

  // Reduced motion
  if (prefs.reducedMotion) {
    document.documentElement.classList.add('reduce-motion');
  }
}

function applySharedExperiment(exp) {
  // Set slider values
  const velocitySlider = document.getElementById('velocity');
  const angleSlider = document.getElementById('angle');
  const gravitySlider = document.getElementById('gravity');

  if (velocitySlider) velocitySlider.value = exp.velocity;
  if (angleSlider) angleSlider.value = exp.angle;
  if (gravitySlider) gravitySlider.value = exp.gravity;

  // Trigger input events to update UI
  [velocitySlider, angleSlider, gravitySlider].forEach(el => {
    if (el) el.dispatchEvent(new Event('input', { bubbles: true }));
  });

  // Update preset buttons
  document.querySelectorAll('.preset').forEach(btn => {
    btn.setAttribute('aria-pressed', btn.dataset.gravity == exp.gravity);
  });

  // Show notification
  showSharedExperimentToast(exp);
}

function showSharedExperimentToast(exp) {
  const toast = document.createElement('div');
  toast.className = 'shared-experiment-toast';
  toast.innerHTML = `
    <span class="toast-icon">🔗</span>
    <span>Experimento cargado desde enlace compartido: ${exp.velocity}m/s, ${exp.angle}°, ${exp.gravity}m/s²</span>
    <button class="toast-dismiss" aria-label="Cerrar">✕</button>
  `;
  document.body.appendChild(toast);

  gsap.fromTo(toast, { y: -100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' });

  toast.querySelector('.toast-dismiss').addEventListener('click', () => {
    gsap.to(toast, { y: -100, opacity: 0, duration: 0.3, onComplete: () => toast.remove() });
  });

  setTimeout(() => {
    if (toast.parentNode) gsap.to(toast, { y: -100, opacity: 0, duration: 0.3, onComplete: () => toast.remove() });
  }, 6000);
}

// Export state for debugging
export function getState() {
  return {
    history: state.history.length,
    achievements: getUnlockedCount(),
    stats: getStats(),
    preferences: getPreferences()
  };
}