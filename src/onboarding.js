// ============================================================================
// ONBOARDING — Guía interactiva para nuevos usuarios
// ============================================================================

import { gsap } from 'gsap';
import { audioEngine } from './audio.js';

const STORAGE_KEY = 'vectorlab_onboarding_v1';
const COMPLETED_KEY = 'vectorlab_onboarding_completed';

const steps = [
  {
    id: 'welcome',
    title: 'Bienvenido a VECTOR LAB',
    body: 'Un laboratorio donde la física cobra vida. Ajusta variables, lanza proyectiles y descubre la matemática detrás de cada trayectoria.',
    target: null,
    position: 'center',
    action: null,
    skipable: true
  },
  {
    id: 'controls',
    title: 'Tu panel de control',
    body: 'Aquí defines el experimento: velocidad, ángulo y gravedad. Mueve los sliders y verás cómo reacciona la simulación en tiempo real.',
    target: '#simControls',
    position: 'right',
    action: 'highlight',
    skipable: false
  },
  {
    id: 'direct-controls',
    title: 'Ajustes directos — ¡Magia pura!',
    body: '¿Quieres que el proyectil alcance exactamente 100m de altura? Escribe el valor y la velocidad se calcula sola. Física inversa al instante.',
    target: '.direct-controls',
    position: 'left',
    action: 'highlight',
    skipable: false
  },
  {
    id: 'presets',
    title: 'Viaja a otros mundos',
    body: 'Tierra, Marte, Luna. Un click y la gravedad cambia. Observa cómo la misma velocidad produce trayectorias radicalmente distintas.',
    target: '.presets',
    position: 'bottom',
    action: 'pulse',
    skipable: false
  },
  {
    id: 'launch',
    title: 'El momento de verdad',
    body: 'Pulsa "Lanzar proyectil". Verás el cohete despegar, escucharás el despegue y la trayectoria se dibujará frente a tus ojos.',
    target: '#launchBtn',
    position: 'top',
    action: 'pulse',
    skipable: false
  },
  {
    id: 'results',
    title: 'Resultados que importan',
    body: 'Alcance, altura máxima, tiempo de vuelo. Cada número tiene su fórmula. Toca la tarjeta para ver el detalle.',
    target: '.results-grid',
    position: 'top',
    action: 'highlight',
    skipable: true
  },
  {
    id: 'sound',
    title: 'Física que se escucha',
    body: 'Despegue, vuelo, impacto. Cada evento tiene su sonido. Puedes silenciar o ajustar el volumen cuando quieras.',
    target: '.sound-row',
    position: 'left',
    action: 'highlight',
    skipable: true
  },
  {
    id: 'complete',
    title: '¡Ya eres parte del laboratorio!',
    body: 'Tu progreso se guarda automáticamente. Vuelve cuando quieras: tus experimentos, logros e historial te esperan.',
    target: null,
    position: 'center',
    action: 'celebrate',
    skipable: true
  }
];

let currentStep = 0;
let overlay = null;
let spotlight = null;
let tooltip = null;
let isActive = false;

function createOverlay() {
  overlay = document.createElement('div');
  overlay.className = 'onboarding-overlay';
  overlay.innerHTML = `
    <div class="onboarding-spotlight"></div>
    <div class="onboarding-tooltip" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
      <button class="onboarding-skip" aria-label="Saltar guía">✕</button>
      <div class="onboarding-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${steps.length}" aria-valuenow="0">
        <div class="onboarding-progress-bar"></div>
      </div>
      <div class="onboarding-content">
        <h3 id="onboarding-title"></h3>
        <p id="onboarding-body"></p>
      </div>
      <div class="onboarding-actions">
        <button class="btn btn-ghost onboarding-prev" disabled>Anterior</button>
        <button class="btn btn-primary onboarding-next">Siguiente</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  spotlight = overlay.querySelector('.onboarding-spotlight');
  tooltip = overlay.querySelector('.onboarding-tooltip');

  overlay.querySelector('.onboarding-skip').addEventListener('click', skipOnboarding);
  overlay.querySelector('.onboarding-next').addEventListener('click', nextStep);
  overlay.querySelector('.onboarding-prev').addEventListener('click', prevStep);

  document.addEventListener('keydown', handleKeydown);
}

function handleKeydown(e) {
  if (!isActive) return;
  if (e.key === 'Escape') skipOnboarding();
  if (e.key === 'ArrowRight' || e.key === 'Enter') nextStep();
  if (e.key === 'ArrowLeft') prevStep();
}

function showStep(index) {
  if (index < 0 || index >= steps.length) return;
  currentStep = index;
  const step = steps[index];

  // Update progress
  overlay.querySelector('.onboarding-progress').setAttribute('aria-valuenow', index + 1);
  overlay.querySelector('.onboarding-progress-bar').style.width = `${((index + 1) / steps.length) * 100}%`;

  // Update content
  overlay.querySelector('#onboarding-title').textContent = step.title;
  overlay.querySelector('#onboarding-body').textContent = step.body;

  // Update buttons
  const prevBtn = overlay.querySelector('.onboarding-prev');
  const nextBtn = overlay.querySelector('.onboarding-next');
  prevBtn.disabled = index === 0;
  nextBtn.textContent = index === steps.length - 1 ? 'Comenzar' : 'Siguiente';

  // Position tooltip
  positionTooltip(step);

  // Handle spotlight
  handleSpotlight(step);

  // Handle action
  handleAction(step);

  // Animate in
  gsap.fromTo(tooltip,
    { opacity: 0, y: 20, scale: 0.95 },
    { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'power2.out' }
  );

  audioEngine.play('click');
}

function positionTooltip(step) {
  if (!step.target) {
    tooltip.style.cssText = 'top: 50%; left: 50%; transform: translate(-50%, -50%); max-width: 420px;';
    return;
  }

  const target = document.querySelector(step.target);
  if (!target) {
    tooltip.style.cssText = 'top: 50%; left: 50%; transform: translate(-50%, -50%); max-width: 420px;';
    return;
  }

  const rect = target.getBoundingClientRect();
  const gap = 20;
  let top, left;

  switch (step.position) {
    case 'top':
      top = rect.top - tooltip.offsetHeight - gap;
      left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2;
      break;
    case 'bottom':
      top = rect.bottom + gap;
      left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2;
      break;
    case 'left':
      top = rect.top + rect.height / 2 - tooltip.offsetHeight / 2;
      left = rect.left - tooltip.offsetWidth - gap;
      break;
    case 'right':
      top = rect.top + rect.height / 2 - tooltip.offsetHeight / 2;
      left = rect.right + gap;
      break;
    default:
      top = rect.top - tooltip.offsetHeight - gap;
      left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2;
  }

  // Keep in viewport
  const padding = 20;
  top = Math.max(padding, Math.min(top, window.innerHeight - tooltip.offsetHeight - padding));
  left = Math.max(padding, Math.min(left, window.innerWidth - tooltip.offsetWidth - padding));

  tooltip.style.cssText = `top: ${top}px; left: ${left}px; transform: none; max-width: 420px;`;
}

function handleSpotlight(step) {
  if (!step.target) {
    spotlight.style.opacity = '0';
    spotlight.style.pointerEvents = 'none';
    return;
  }

  const target = document.querySelector(step.target);
  if (!target) {
    spotlight.style.opacity = '0';
    return;
  }

  const rect = target.getBoundingClientRect();
  spotlight.style.cssText = `
    opacity: 1;
    pointer-events: none;
    top: ${rect.top - 8}px;
    left: ${rect.left - 8}px;
    width: ${rect.width + 16}px;
    height: ${rect.height + 16}px;
    border-radius: ${getComputedStyle(target).borderRadius || '12px'};
  `;
}

function handleAction(step) {
  const target = step.target ? document.querySelector(step.target) : null;

  // Clear previous actions
  document.querySelectorAll('.onboarding-highlight, .onboarding-pulse').forEach(el => {
    el.classList.remove('onboarding-highlight', 'onboarding-pulse');
  });

  if (!target || !step.action) return;

  switch (step.action) {
    case 'highlight':
      target.classList.add('onboarding-highlight');
      break;
    case 'pulse':
      target.classList.add('onboarding-pulse');
      break;
    case 'celebrate':
      triggerCelebration();
      break;
  }
}

function triggerCelebration() {
  // Trigger particle burst
  if (window.__BRUTAL_CORE__ && window.__BRUTAL_CORE__.triggerLaunchParticles) {
    window.__BRUTAL_CORE__.triggerLaunchParticles();
  }
  audioEngine.play('success');
}

function nextStep() {
  if (currentStep < steps.length - 1) {
    showStep(currentStep + 1);
  } else {
    completeOnboarding();
  }
}

function prevStep() {
  if (currentStep > 0) {
    showStep(currentStep - 1);
  }
}

function skipOnboarding() {
  completeOnboarding(true);
}

function completeOnboarding(skipped = false) {
  isActive = false;
  localStorage.setItem(COMPLETED_KEY, 'true');
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ completed: true, skipped, date: Date.now() }));

  document.querySelectorAll('.onboarding-highlight, .onboarding-pulse').forEach(el => {
    el.classList.remove('onboarding-highlight', 'onboarding-pulse');
  });

  gsap.to(overlay, {
    opacity: 0,
    duration: 0.3,
    ease: 'power2.in',
    onComplete: () => {
      overlay.remove();
      document.removeEventListener('keydown', handleKeydown);
      // Show welcome back message if returning user
      if (!skipped) showWelcomeBack();
    }
  });
}

function showWelcomeBack() {
  const toast = document.createElement('div');
  toast.className = 'onboarding-welcome-back';
  toast.innerHTML = `
    <span class="welcome-icon">👋</span>
    <span>¡Bienvenido de nuevo! Tu laboratorio te espera.</span>
  `;
  document.body.appendChild(toast);

  gsap.fromTo(toast, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' });
  audioEngine.play('slide');

  setTimeout(() => {
    gsap.to(toast, { y: 100, opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: () => toast.remove() });
  }, 4000);
}

export function initOnboarding() {
  // Check if already completed
  const completed = localStorage.getItem(COMPLETED_KEY);
  if (completed) {
    // Show welcome back after a delay
    setTimeout(showWelcomeBack, 1500);
    return;
  }

  // Check if user dismissed before (but didn't complete)
  const dismissed = localStorage.getItem(STORAGE_KEY);
  if (dismissed) {
    const data = JSON.parse(dismissed);
    // Show again after 7 days
    if (Date.now() - data.date > 7 * 24 * 60 * 60 * 1000) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      setTimeout(showWelcomeBack, 1500);
      return;
    }
  }

  // Wait for UI to be ready
  setTimeout(() => {
    createOverlay();
    isActive = true;
    showStep(0);
  }, 1000);
}

export function resetOnboarding() {
  localStorage.removeItem(COMPLETED_KEY);
  localStorage.removeItem(STORAGE_KEY);
  if (!isActive) initOnboarding();
}