// ============================================================================
// CHALLENGES — Modo historia: retos progresivos de física
// ============================================================================

import { gsap } from 'gsap';
import { audioEngine } from './audio.js';
import { getState, recordLaunch, addToHistory } from './connected.js';

const CHALLENGES = [
  {
    id: 'first_flight',
    title: 'Capítulo 1: El primer vuelo',
    subtitle: 'Descubre los fundamentos',
    description: 'Lanza tu primer proyectil en la Tierra. Observa cómo la gravedad curva su camino.',
    target: { velocity: 30, angle: 45, gravity: 9.81 },
    tolerance: { range: 50, height: 20, time: 2 },
    reward: { xp: 100, badge: '🏅', message: '¡Tu viaje comienza!' },
    hint: 'La velocidad y el ángulo determinan todo. Empieza suave.',
    unlocked: true
  },
  {
    id: 'max_range',
    title: 'Capítulo 2: El arquero perfecto',
    subtitle: 'Domina el alcance máximo',
    description: 'Encuentra el ángulo óptimo para el mayor alcance horizontal. Pista: no es 45° con arrastre, pero aquí sí.',
    target: { velocity: 50, angle: 45, gravity: 9.81 },
    tolerance: { range: 5, height: 10, time: 1 },
    reward: { xp: 200, badge: '🎯', message: '45° — el ángulo dorado' },
    hint: 'Sin resistencia del aire, el ángulo ideal para máximo alcance es 45°.',
    unlocked: false,
    requires: 'first_flight'
  },
  {
    id: 'high_altitude',
    title: 'Capítulo 3: Tocando el cielo',
    subtitle: 'Altura extrema',
    description: 'Lanza verticalmente (90°) y alcanza la mayor altura posible con 60 m/s.',
    target: { velocity: 60, angle: 90, gravity: 9.81 },
    tolerance: { height: 5, range: 1, time: 1 },
    reward: { xp: 200, badge: '📏', message: '183.7 metros — récord personal' },
    hint: 'H = v₀² / 2g. Con 60 m/s en la Tierra: 183.7m.',
    unlocked: false,
    requires: 'first_flight'
  },
  {
    id: 'mars_explorer',
    title: 'Capítulo 4: El viajero marciano',
    subtitle: 'Gravedad reducida',
    description: 'Cambia a gravedad de Marte (3.71 m/s²) y lanza a 40 m/s, 45°. Compara el alcance con la Tierra.',
    target: { velocity: 40, angle: 45, gravity: 3.71 },
    tolerance: { range: 30, height: 20, time: 3 },
    reward: { xp: 300, badge: '🔴', message: 'En Marte todo vuela 2.6x más lejos' },
    hint: 'g_Marte = 3.71. El alcance es inversamente proporcional a g.',
    unlocked: false,
    requires: 'max_range'
  },
  {
    id: 'moon_walker',
    title: 'Capítulo 5: Paso lunar',
    subtitle: 'Gravedad mínima',
    description: 'En la Luna (1.62 m/s²), un lanzamiento suave de 20 m/s a 30° vuela más de 30 segundos.',
    target: { velocity: 20, angle: 30, gravity: 1.62 },
    tolerance: { time: 3, range: 50, height: 10 },
    reward: { xp: 300, badge: '🌙', message: '38.6 segundos de vuelo — casi un minuto' },
    hint: 'T = 2·v₀·sen(θ)/g. En la Luna el tiempo se multiplica por ~6.',
    unlocked: false,
    requires: 'mars_explorer'
  },
  {
    id: 'precision_shot',
    title: 'Capítulo 6: Cirujano de la física',
    subtitle: 'Ajustes directos',
    description: 'Usa "Altura máxima deseada" para lograr exactamente 100m. La velocidad se calcula sola.',
    target: { velocity: 44.3, angle: 45, gravity: 9.81 }, // v₀ for H=100 at 45°
    tolerance: { height: 1, range: 10, time: 1 },
    reward: { xp: 400, badge: '🎯', message: '100.00m exactos — precisión quirúrgica' },
    hint: 'Activa "Ajustes directos" → escribe 100 en "Altura máxima deseada".',
    unlocked: false,
    requires: 'high_altitude'
  },
  {
    id: 'speed_demon',
    title: 'Capítulo 7: Rompiendo la barrera',
    subtitle: 'Velocidad extrema',
    description: 'Lanza a 100 m/s en la Tierra. Observa los 500+ metros de alcance.',
    target: { velocity: 100, angle: 45, gravity: 9.81 },
    tolerance: { range: 20, height: 20, time: 2 },
    reward: { xp: 500, badge: '⚡', message: '1019m de alcance — velocidad supersónica' },
    hint: 'R ∝ v₀². Duplicar velocidad cuadruplica el alcance.',
    unlocked: false,
    requires: 'precision_shot'
  },
  {
    id: 'orbital_dream',
    title: 'Capítulo 8: El sueño orbital',
    subtitle: 'Velocidad orbital teórica',
    description: '¿Qué velocidad necesitas para que el proyectil "caiga alrededor" de la Tierra? Simula 7900 m/s (aprox).',
    target: { velocity: 7900, angle: 0.1, gravity: 9.81 },
    tolerance: { range: 100000, height: 1000, time: 100 },
    reward: { xp: 1000, badge: '🛰', message: '7.9 km/s — velocidad orbital baja' },
    hint: 'v_orbital = √(g·R_tierra) ≈ 7900 m/s. Ángulo casi horizontal.',
    unlocked: false,
    requires: 'speed_demon'
  },
  {
    id: 'master_physicist',
    title: 'Capítulo Final: Físico Maestro',
    subtitle: 'El reto definitivo',
    description: 'Combina todo: en Marte, alcanza 500m de altura EXACTA usando ajustes directos con 120 m/s.',
    target: { velocity: 120, angle: 60.5, gravity: 3.71 }, // approx for H=500
    tolerance: { height: 2, range: 50, time: 3 },
    reward: { xp: 2000, badge: '🏆', message: 'MAESTRO DE LA FÍSICA — Has dominado el laboratorio' },
    hint: 'Marte g=3.71. Usa ajustes directos: altura=500, velocidad=120, resuelve ángulo.',
    unlocked: false,
    requires: 'orbital_dream'
  }
];

let currentChallengeIndex = 0;
let challengeActive = false;
let challengeOverlay = null;
let progressElement = null;

export function initChallenges() {
  // Load progress
  loadProgress();

  // Create challenge indicator in hero
  createChallengeIndicator();

  // Listen for launches
  window.addEventListener('sim-launch', onLaunch);

  // Check if first challenge should auto-start
  if (getUnlockedCount() === 0) {
    setTimeout(() => showChallengeIntro(0), 3000);
  }
}

function loadProgress() {
  try {
    const saved = localStorage.getItem('vectorlab_challenges_v1');
    if (saved) {
      const data = JSON.parse(saved);
      currentChallengeIndex = data.currentIndex || 0;
      CHALLENGES.forEach((c, i) => {
        if (data.completed?.includes(c.id)) {
          c.completed = true;
          c.unlocked = true;
        }
        if (i < currentChallengeIndex) {
          c.unlocked = true;
        }
      });
    }
  } catch (e) {
    console.warn('Challenges: failed to load progress', e);
  }
}

function saveProgress() {
  try {
    const completed = CHALLENGES.filter(c => c.completed).map(c => c.id);
    localStorage.setItem('vectorlab_challenges_v1', JSON.stringify({
      currentIndex: currentChallengeIndex,
      completed,
      date: Date.now()
    }));
  } catch (e) {
    console.warn('Challenges: failed to save progress', e);
  }
}

function getUnlockedCount() {
  return CHALLENGES.filter(c => c.unlocked).length;
}

function getCompletedCount() {
  return CHALLENGES.filter(c => c.completed).length;
}

function createChallengeIndicator() {
  const indicator = document.createElement('div');
  indicator.id = 'challengeIndicator';
  indicator.className = 'challenge-indicator';
  indicator.innerHTML = `
    <div class="challenge-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${CHALLENGES.length}" aria-valuenow="${getCompletedCount()}">
      <div class="challenge-progress-fill" style="width: ${(getCompletedCount() / CHALLENGES.length) * 100}%"></div>
    </div>
    <button class="challenge-btn" id="challengeBtn" aria-label="Ver retos" title="Modo historia: ${getCompletedCount()}/${CHALLENGES.length} completados">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/><line x1="12" y1="2" x2="12" y2="22"/></svg>
      <span class="challenge-badge">${getCompletedCount()}</span>
    </button>
    <div class="challenge-tooltip">
      <div class="challenge-tooltip-title">Modo Historia</div>
      <div class="challenge-tooltip-progress">${getCompletedCount()} de ${CHALLENGES.length} capítulos</div>
      <button class="challenge-tooltip-btn" id="openChallenges">Ver retos</button>
    </div>
  `;

  // Insert after hero-actions or in hero-copy
  const heroActions = document.querySelector('.hero-actions');
  if (heroActions) {
    heroActions.parentNode.insertBefore(indicator, heroActions.nextSibling);
  }

  document.getElementById('challengeBtn')?.addEventListener('click', openChallengesPanel);
  document.getElementById('openChallenges')?.addEventListener('click', openChallengesPanel);
}

function onLaunch() {
  if (!challengeActive) return;

  // Check after simulation completes
  setTimeout(checkChallengeComplete, 2000);
}

function checkChallengeComplete() {
  const parseNum = (str) => parseFloat((str || '0').replace(',', '.'));

  const velocity = parseFloat(document.getElementById('velocity')?.value || 0);
  const angle = parseFloat(document.getElementById('angle')?.value || 0);
  const gravity = parseFloat(document.getElementById('gravity')?.value || 9.81);

  const range = parseNum(document.getElementById('rangeResult')?.textContent);
  const maxHeight = parseNum(document.getElementById('heightResult')?.textContent);
  const flightTime = parseNum(document.getElementById('timeResult')?.textContent);

  const challenge = CHALLENGES[currentChallengeIndex];
  if (!challenge || challenge.completed) return;

  const tol = challenge.tolerance;
  const target = challenge.target;

  const rangeOk = Math.abs(range - (target.range || 0)) <= (tol.range || 0);
  const heightOk = Math.abs(maxHeight - (target.height || 0)) <= (tol.height || 0);
  const timeOk = Math.abs(flightTime - (target.time || 0)) <= (tol.time || 0);

  // For challenges with specific targets, check velocity/angle/gravity match
  const velOk = Math.abs(velocity - target.velocity) <= 1;
  const angOk = Math.abs(angle - target.angle) <= 2;
  const gravOk = Math.abs(gravity - target.gravity) <= 0.1;

  if (rangeOk && heightOk && timeOk && velOk && angOk && gravOk) {
    completeChallenge(challenge);
  } else {
    // Show hint if close
    showCloseHint(challenge, { range, maxHeight, flightTime, velocity, angle, gravity });
  }
}

function showCloseHint(challenge, actual) {
  const target = challenge.target;
  const hints = [];

  if (Math.abs(actual.velocity - target.velocity) > 1) hints.push(`Velocidad: ~${target.velocity} m/s`);
  if (Math.abs(actual.angle - target.angle) > 2) hints.push(`Ángulo: ~${target.angle}°`);
  if (Math.abs(actual.gravity - target.gravity) > 0.1) hints.push(`Gravedad: ${formatGravity(target.gravity)}`);

  if (hints.length > 0) {
    showToast(`🎯 Cerca... Ajusta: ${hints.join(', ')}`, 'info');
  }
}

function completeChallenge(challenge) {
  challenge.completed = true;
  challenge.unlocked = true;

  // Unlock next
  const nextIndex = CHALLENGES.findIndex(c => c.id === challenge.id) + 1;
  if (nextIndex < CHALLENGES.length) {
    CHALLENGES[nextIndex].unlocked = true;
    currentChallengeIndex = nextIndex;
  }

  saveProgress();
  updateChallengeIndicator();

  // Show celebration
  showChallengeComplete(challenge);

  // Award XP (could connect to a level system)
  awardXP(challenge.reward.xp);
}

function showChallengeComplete(challenge) {
  const overlay = document.createElement('div');
  overlay.className = 'challenge-complete-overlay';
  overlay.innerHTML = `
    <div class="challenge-complete-card">
      <div class="challenge-badge-large">${challenge.reward.badge}</div>
      <h2>¡Capítulo Completado!</h2>
      <h3>${challenge.title}</h3>
      <p class="challenge-reward-message">${challenge.reward.message}</p>
      <div class="challenge-xp">+${challenge.reward.xp} XP</div>
      <button class="btn btn-primary challenge-continue">Continuar</button>
    </div>
  `;
  document.body.appendChild(overlay);

  gsap.fromTo(overlay.querySelector('.challenge-complete-card'),
    { scale: 0.8, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
  );

  // Particle burst
  if (window.__BRUTAL_CORE__?.triggerLaunchParticles) {
    window.__BRUTAL_CORE__.triggerLaunchParticles();
  }

  audioEngine.play('success');

  overlay.querySelector('.challenge-continue').addEventListener('click', () => {
    gsap.to(overlay, { opacity: 0, duration: 0.3, onComplete: () => overlay.remove() });
    // Auto-open next challenge intro
    if (currentChallengeIndex < CHALLENGES.length) {
      setTimeout(() => showChallengeIntro(currentChallengeIndex), 500);
    }
  });
}

function showChallengeIntro(index) {
  const challenge = CHALLENGES[index];
  if (!challenge || challenge.completed) return;

  challengeActive = true;

  const overlay = document.createElement('div');
  overlay.className = 'challenge-intro-overlay';
  overlay.innerHTML = `
    <div class="challenge-intro-card">
      <div class="challenge-chapter-badge">CAPÍTULO ${index + 1}</div>
      <h2>${challenge.title}</h2>
      <p class="challenge-subtitle">${challenge.subtitle}</p>
      <p class="challenge-description">${challenge.description}</p>
      <div class="challenge-target">
        <div class="target-label">Objetivo:</div>
        <div class="target-values">
          <span><strong>${challenge.target.velocity}</strong> m/s</span>
          <span><strong>${challenge.target.angle}</strong>°</span>
          <span>${formatGravity(challenge.target.gravity)}</span>
        </div>
      </div>
      <p class="challenge-hint">💡 ${challenge.hint}</p>
      <div class="challenge-actions">
        <button class="btn btn-ghost challenge-skip" ${!challenge.unlocked ? 'disabled' : ''}>Saltar</button>
        <button class="btn btn-primary challenge-start">Comenzar</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  gsap.fromTo(overlay.querySelector('.challenge-intro-card'),
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.5, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' }
  );

  audioEngine.play('slide');

  overlay.querySelector('.challenge-start').addEventListener('click', () => {
    gsap.to(overlay, { opacity: 0, duration: 0.3, onComplete: () => overlay.remove() });
    // Auto-set values if user wants
    applyChallengeTarget(challenge.target);
  });

  overlay.querySelector('.challenge-skip')?.addEventListener('click', () => {
    gsap.to(overlay, { opacity: 0, duration: 0.3, onComplete: () => overlay.remove() });
    completeChallenge(challenge);
  });
}

function applyChallengeTarget(target) {
  const velocitySlider = document.getElementById('velocity');
  const angleSlider = document.getElementById('angle');
  const gravitySlider = document.getElementById('gravity');

  if (velocitySlider) {
    velocitySlider.value = target.velocity;
    velocitySlider.dispatchEvent(new Event('input', { bubbles: true }));
  }
  if (angleSlider) {
    angleSlider.value = target.angle;
    angleSlider.dispatchEvent(new Event('input', { bubbles: true }));
  }
  if (gravitySlider) {
    gravitySlider.value = target.gravity;
    gravitySlider.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // Update preset buttons
  document.querySelectorAll('.preset').forEach(btn => {
    btn.setAttribute('aria-pressed', parseFloat(btn.dataset.gravity) === target.gravity);
  });

  showToast(`Valores configurados para: ${challenge.title}`, 'info');
}

function openChallengesPanel() {
  const panel = document.createElement('div');
  panel.className = 'challenges-panel-overlay';
  panel.innerHTML = `
    <div class="challenges-panel">
      <header class="challenges-header">
        <h2>Modo Historia</h2>
        <div class="challenges-overall-progress">
          <div class="progress-bar"><div class="progress-fill" style="width: ${(getCompletedCount() / CHALLENGES.length) * 100}%"></div></div>
          <span>${getCompletedCount()} / ${CHALLENGES.length} capítulos</span>
        </div>
        <button class="challenges-close" aria-label="Cerrar">✕</button>
      </header>
      <div class="challenges-list">
        ${CHALLENGES.map((c, i) => `
          <div class="challenge-item ${c.completed ? 'completed' : ''} ${c.unlocked ? '' : 'locked'}" data-id="${c.id}">
            <div class="challenge-number">${i + 1}</div>
            <div class="challenge-info">
              <h4>${c.title}</h4>
              <p>${c.subtitle}</p>
              ${c.completed ? `
                <div class="challenge-reward">
                  <span class="reward-badge">${c.reward.badge}</span>
                  <span>${c.reward.message}</span>
                  <span class="reward-xp">+${c.reward.xp} XP</span>
                </div>
              ` : c.unlocked ? `
                <button class="btn btn-primary challenge-play" data-index="${i}">Jugar</button>
              ` : `
                <div class="challenge-locked">Completa el capítulo anterior</div>
              `}
            </div>
            ${c.completed ? `<div class="challenge-check">✓</div>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
  document.body.appendChild(panel);

  panel.querySelector('.challenges-close').addEventListener('click', () => {
    gsap.to(panel, { opacity: 0, duration: 0.3, onComplete: () => panel.remove() });
  });

  panel.querySelectorAll('.challenge-play').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index);
      panel.remove();
      showChallengeIntro(index);
    });
  });

  gsap.fromTo(panel.querySelector('.challenges-panel'),
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.4, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' }
  );
}

function updateChallengeIndicator() {
  const fill = document.querySelector('.challenge-progress-fill');
  const badge = document.querySelector('.challenge-badge');
  const progress = document.querySelector('.challenge-progress');
  const tooltipProgress = document.querySelector('.challenge-tooltip-progress');

  if (fill) fill.style.width = `${(getCompletedCount() / CHALLENGES.length) * 100}%`;
  if (badge) badge.textContent = getCompletedCount();
  if (progress) progress.setAttribute('aria-valuenow', getCompletedCount());
  if (tooltipProgress) tooltipProgress.textContent = `${getCompletedCount()} de ${CHALLENGES.length} capítulos`;
}

function awardXP(amount) {
  // Could connect to a level system
  console.log(`%c⭐ XP ganado: ${amount}`, 'color:#ffd700;font-weight:bold');
}

function formatGravity(g) {
  const map = { 9.81: '🌍 Tierra (9.81)', 3.71: '🔴 Marte (3.71)', 1.62: '🌙 Luna (1.62)' };
  return map[g] || `${g} m/s²`;
}

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `shared-experiment-toast`;
  toast.style.top = '80px';
  const icons = { success: '✓', info: 'ℹ', warning: '⚠', error: '✕' };
  const colors = { success: 'var(--teal)', info: 'var(--cyan)', warning: 'var(--violet)', error: 'var(--violet)' };
  toast.innerHTML = `<span class="toast-icon" style="color: ${colors[type]}">${icons[type]}</span><span>${message}</span>`;
  document.body.appendChild(toast);
  gsap.fromTo(toast, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)' });
  setTimeout(() => gsap.to(toast, { opacity: 0, y: -20, duration: 0.3, onComplete: () => toast.remove() }), 4000);
}

export function getChallenges() {
  return CHALLENGES.map(c => ({ ...c }));
}

export function getChallengeProgress() {
  return {
    current: currentChallengeIndex,
    completed: getCompletedCount(),
    total: CHALLENGES.length,
    percent: (getCompletedCount() / CHALLENGES.length) * 100
  };
}

export function resetChallenges() {
  localStorage.removeItem('vectorlab_challenges_v1');
  CHALLENGES.forEach(c => { c.completed = false; c.unlocked = false; });
  CHALLENGES[0].unlocked = true;
  currentChallengeIndex = 0;
  updateChallengeIndicator();
}