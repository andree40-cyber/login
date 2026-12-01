// ============================================================================
// SHORTCUTS — Atajos de teclado + Overlay de ayuda + Export/Import datos
// ============================================================================

import { gsap } from 'gsap';
import { audioEngine } from './audio.js';
import { getState } from './connected.js';

const SHORTCUTS = [
  { key: 'Space', action: 'Lanzar / Pausar simulación', context: 'simulator' },
  { key: 'R', action: 'Reiniciar simulación', context: 'simulator' },
  { key: 'D', action: 'Alternar ajustes directos', context: 'simulator' },
  { key: 'M', action: 'Cambiar gravedad (Tierra→Marte→Luna)', context: 'simulator' },
  { key: 'S', action: 'Compartir experimento actual', context: 'global' },
  { key: 'T', action: 'Alternar tema claro/oscuro', context: 'global' },
  { key: 'L', action: 'Abrir/cerrar Mi Laboratorio', context: 'global' },
  { key: 'H', action: 'Mostrar/ocultar atajos', context: 'global' },
  { key: 'C', action: 'Abrir retos (Modo Historia)', context: 'global' },
  { key: '?', action: 'Mostrar esta ayuda', context: 'global' },
  { key: '←/→', action: 'Navegar pestañas del dashboard', context: 'dashboard' },
  { key: 'Esc', action: 'Cerrar paneles/modales', context: 'global' }
];

let shortcutsOverlay = null;
let shortcutsVisible = false;

export function initShortcuts() {
  document.addEventListener('keydown', handleKeydown);
  console.log('%c⌨️ SHORTCUTS: Atajos activados (presiona H o ? para ver)', 'color:#4af2cc');
}

function handleKeydown(e) {
  // Don't trigger if typing in input
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
    if (e.key !== 'Escape') return;
  }

  // Global shortcuts
  switch (e.key.toLowerCase()) {
    case 'h':
      if (!e.ctrlKey && !e.metaKey) toggleShortcuts();
      break;
    case '?':
      if (e.shiftKey) toggleShortcuts();
      break;
    case 't':
      if (!e.ctrlKey && !e.metaKey) toggleTheme();
      break;
    case 'l':
      if (!e.ctrlKey && !e.metaKey) toggleDashboard();
      break;
    case 'c':
      if (!e.ctrlKey && !e.metaKey) openChallenges();
      break;
    case 's':
      if (!e.ctrlKey && !e.metaKey) shareExperiment();
      break;
    case ' ':
      if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
        e.preventDefault();
        triggerLaunch();
      }
      break;
    case 'r':
      if (!e.ctrlKey && !e.metaKey) resetSimulation();
      break;
    case 'd':
      if (!e.ctrlKey && !e.metaKey) toggleDirectControls();
      break;
    case 'm':
      if (!e.ctrlKey && !e.metaKey) cycleGravity();
      break;
    case 'escape':
      closeAllPanels();
      break;
    case 'arrowleft':
    case 'arrowright':
      if (document.getElementById('dashboardPanel')?.hidden === false) {
        navigateDashboardTabs(e.key === 'arrowright' ? 1 : -1);
      }
      break;
  }
}

function toggleShortcuts() {
  shortcutsVisible ? hideShortcuts() : showShortcuts();
}

function showShortcuts() {
  if (shortcutsOverlay) return;

  shortcutsVisible = true;
  shortcutsOverlay = document.createElement('div');
  shortcutsOverlay.className = 'shortcuts-overlay';
  shortcutsOverlay.innerHTML = `
    <div class="shortcuts-card">
      <header class="shortcuts-header">
        <h2>Atajos de Teclado</h2>
        <button class="shortcuts-close" aria-label="Cerrar">✕</button>
      </header>
      <div class="shortcuts-content">
        <div class="shortcuts-section">
          <h3>🌐 Globales</h3>
          ${renderShortcuts('global')}
        </div>
        <div class="shortcuts-section">
          <h3>🚀 Simulador</h3>
          ${renderShortcuts('simulator')}
        </div>
        <div class="shortcuts-section">
          <h3>📊 Dashboard</h3>
          ${renderShortcuts('dashboard')}
        </div>
      </div>
      <footer class="shortcuts-footer">
        <kbd>H</kbd> o <kbd>Shift</kbd>+<kbd>/</kbd> para cerrar
      </footer>
    </div>
  `;

  document.body.appendChild(shortcutsOverlay);

  shortcutsOverlay.querySelector('.shortcuts-close').addEventListener('click', hideShortcuts);
  shortcutsOverlay.addEventListener('click', (e) => {
    if (e.target === shortcutsOverlay) hideShortcuts();
  });

  gsap.fromTo(shortcutsOverlay.querySelector('.shortcuts-card'),
    { scale: 0.95, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.3, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' }
  );

  audioEngine.play('slide');
}

function hideShortcuts() {
  if (!shortcutsOverlay) return;
  shortcutsVisible = false;

  gsap.to(shortcutsOverlay.querySelector('.shortcuts-card'), {
    scale: 0.95, opacity: 0, duration: 0.2,
    onComplete: () => { shortcutsOverlay.remove(); shortcutsOverlay = null; }
  });
}

function renderShortcuts(context) {
  return SHORTCUTS
    .filter(s => s.context === context)
    .map(s => `
      <div class="shortcut-row">
        <kbd class="shortcut-key">${formatKey(s.key)}</kbd>
        <span class="shortcut-action">${s.action}</span>
      </div>
    `).join('');
}

function formatKey(key) {
  return key
    .replace('ArrowLeft', '←')
    .replace('ArrowRight', '→')
    .replace('ArrowUp', '↑')
    .replace('ArrowDown', '↓')
    .replace('Control', 'Ctrl')
    .replace('Meta', '⌘')
    .replace('Shift', '⇧')
    .replace('Alt', '⌥')
    .replace(' ', 'Space');
}

// Action implementations
function toggleTheme() {
  const toggle = document.getElementById('themeToggle');
  if (toggle) toggle.click();
}

function toggleDashboard() {
  const toggle = document.getElementById('dashboardToggle');
  if (toggle) toggle.click();
}

function openChallenges() {
  const btn = document.getElementById('challengeBtn');
  if (btn) btn.click();
}

function shareExperiment() {
  const btn = document.getElementById('shareBtn');
  if (btn) btn.click();
}

function triggerLaunch() {
  const btn = document.getElementById('launchBtn');
  if (btn && !btn.disabled) btn.click();
}

function resetSimulation() {
  const btn = document.getElementById('resetBtn');
  if (btn) btn.click();
}

function toggleDirectControls() {
  const wrapper = document.querySelector('.direct-controls');
  if (wrapper) {
    const isHidden = wrapper.style.display === 'none';
    wrapper.style.display = isHidden ? 'block' : 'none';
    showToast(isHidden ? 'Ajustes directos activados' : 'Ajustes directos ocultados', 'info');
  }
}

function cycleGravity() {
  const presets = document.querySelectorAll('.preset');
  const current = document.querySelector('.preset[aria-pressed="true"]');
  const index = Array.from(presets).indexOf(current);
  const next = presets[(index + 1) % presets.length];
  if (next) next.click();
}

function closeAllPanels() {
  // Close dashboard
  const dashboard = document.getElementById('dashboardPanel');
  if (dashboard && !dashboard.hidden) {
    const closeBtn = dashboard.querySelector('.dashboard-close');
    if (closeBtn) closeBtn.click();
  }

  // Close shortcuts
  hideShortcuts();

  // Close any challenge overlays
  document.querySelectorAll('.challenge-intro-overlay, .challenge-complete-overlay, .challenges-panel-overlay').forEach(el => el.remove());

  // Close onboarding
  document.querySelectorAll('.onboarding-overlay').forEach(el => el.remove());
}

function navigateDashboardTabs(direction) {
  const tabs = document.querySelectorAll('.dashboard-tab');
  const active = document.querySelector('.dashboard-tab.active');
  const index = Array.from(tabs).indexOf(active);
  const next = tabs[(index + direction + tabs.length) % tabs.length];
  if (next) next.click();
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
  setTimeout(() => gsap.to(toast, { opacity: 0, y: -20, duration: 0.3, onComplete: () => toast.remove() }), 3000);
}

// ============================================================================
// DATA EXPORT/IMPORT — Backup y restauración de datos personales
// ============================================================================

export function exportData() {
  const state = getState();
  const challenges = JSON.parse(localStorage.getItem('vectorlab_challenges_v1') || '{}');
  const onboarding = JSON.parse(localStorage.getItem('vectorlab_onboarding_v1') || '{}');

  const exportData = {
    version: '1.0',
    timestamp: Date.now(),
    connected: state,
    challenges,
    onboarding,
    preferences: state.preferences
  };

  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `vectorlab-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);

  showToast('📥 Datos exportados correctamente', 'success');
  audioEngine.play('success');
}

export function importData(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);

        // Validate version
        if (!data.version) throw new Error('Formato inválido');

        // Import connected state
        if (data.connected) {
          if (data.connected.history) localStorage.setItem('vectorlab_history_v1', JSON.stringify(data.connected.history));
          if (data.connected.achievements) localStorage.setItem('vectorlab_achievements_v1', JSON.stringify(data.connected.achievements));
          if (data.connected.stats) localStorage.setItem('vectorlab_stats_v1', JSON.stringify(data.connected.stats));
          if (data.connected.preferences) localStorage.setItem('vectorlab_preferences_v1', JSON.stringify(data.connected.preferences));
        }

        // Import challenges
        if (data.challenges) localStorage.setItem('vectorlab_challenges_v1', JSON.stringify(data.challenges));

        // Import onboarding
        if (data.onboarding) localStorage.setItem('vectorlab_onboarding_v1', JSON.stringify(data.onboarding));

        showToast('📤 Datos importados — Recarga la página', 'success');
        audioEngine.play('success');

        setTimeout(() => location.reload(), 1500);
        resolve(true);
      } catch (err) {
        showToast('❌ Error al importar: ' + err.message, 'error');
        audioEngine.play('impact');
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error('Error leyendo archivo'));
    reader.readAsText(file);
  });
}

export function createImportButton() {
  const btn = document.createElement('button');
  btn.className = 'btn btn-ghost';
  btn.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
    <span>Importar</span>
  `;
  btn.title = 'Importar backup de datos';
  btn.addEventListener('click', () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) importData(file);
    };
    input.click();
  });
  return btn;
}

export function createExportButton() {
  const btn = document.createElement('button');
  btn.className = 'btn btn-ghost';
  btn.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
    <span>Exportar</span>
  `;
  btn.title = 'Exportar backup de datos';
  btn.addEventListener('click', exportData);
  return btn;
}