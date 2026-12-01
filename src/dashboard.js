// ============================================================================
// DASHBOARD UI — Panel personal con historial, logros, estadísticas
// ============================================================================

import { gsap } from 'gsap';
import { audioEngine } from './audio.js';
import {
  getHistory,
  removeFromHistory,
  clearHistory,
  loadExperiment,
  getAchievements,
  getUnlockedCount,
  getStats,
  getPreferences,
  setPreference,
  createShareUrl,
  subscribe
} from './connected.js';

let isOpen = false;
let currentTab = 'history';

const panel = document.getElementById('dashboardPanel');
const toggle = document.getElementById('dashboardToggle');
const closeBtn = document.getElementById('dashboardClose');
const backdrop = panel?.querySelector('.dashboard-backdrop');
const tabs = panel?.querySelectorAll('.dashboard-tab');
const panels = panel?.querySelectorAll('.dashboard-panel-content');
const historyList = document.getElementById('historyList');
const historyCount = document.getElementById('historyCount');
const achievementsCount = document.getElementById('achievementsCount');
const achievementsGrid = document.getElementById('achievementsGrid');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const statsGrid = document.getElementById('statsGrid');
const clearHistoryBtn = document.getElementById('clearHistory');
const shareBtn = document.getElementById('shareBtn');

function initDashboard() {
  if (!panel || !toggle) return;

  // Toggle handlers
  toggle.addEventListener('click', toggleDashboard);
  closeBtn?.addEventListener('click', closeDashboard);
  backdrop?.addEventListener('click', closeDashboard);

  // Tab handlers
  tabs?.forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // Action handlers
  clearHistoryBtn?.addEventListener('click', handleClearHistory);
  shareBtn?.addEventListener('click', handleShare);

  // Keyboard navigation
  document.addEventListener('keydown', handleKeydown);

  // Subscribe to state changes
  subscribe(renderAll);

  // Initial render
  renderAll();
}

function toggleDashboard() {
  isOpen ? closeDashboard() : openDashboard();
}

function openDashboard() {
  isOpen = true;
  panel.hidden = false;
  toggle.setAttribute('aria-pressed', 'true');
  document.body.style.overflow = 'hidden';

  gsap.fromTo(panel.querySelector('.dashboard-content'),
    { opacity: 0, y: 30, scale: 0.97 },
    { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'cubic-bezier(0.16, 1, 0.3, 1)' }
  );

  gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.3 });

  audioEngine.play('slide');
  renderAll();
}

function closeDashboard() {
  isOpen = false;
  toggle.setAttribute('aria-pressed', 'false');
  document.body.style.overflow = '';

  gsap.to(panel.querySelector('.dashboard-content'), {
    opacity: 0, y: 30, scale: 0.97, duration: 0.25, ease: 'power2.in',
    onComplete: () => { panel.hidden = true; }
  });

  gsap.to(backdrop, { opacity: 0, duration: 0.2 });
}

function switchTab(tabName) {
  if (currentTab === tabName) return;
  currentTab = tabName;

  tabs?.forEach(tab => {
    const active = tab.dataset.tab === tabName;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', active);
  });

  panels?.forEach(panel => {
    const active = panel.id === `panel-${tabName}`;
    panel.classList.toggle('active', active);
    panel.hidden = !active;
  });

  audioEngine.play('click');
  renderAll();
}

function handleKeydown(e) {
  if (!isOpen) return;

  if (e.key === 'Escape') {
    closeDashboard();
  } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    const tabOrder = ['history', 'achievements', 'stats'];
    const currentIndex = tabOrder.indexOf(currentTab);
    let nextIndex = currentIndex + (e.key === 'ArrowRight' ? 1 : -1);
    if (nextIndex < 0) nextIndex = tabOrder.length - 1;
    if (nextIndex >= tabOrder.length) nextIndex = 0;
    switchTab(tabOrder[nextIndex]);
  }
}

function handleClearHistory() {
  if (!confirm('¿Eliminar todo el historial? Esta acción no se puede deshacer.')) return;
  clearHistory();
  audioEngine.play('click');
}

function handleShare() {
  const velocity = parseFloat(document.getElementById('velocity')?.value || 50);
  const angle = parseFloat(document.getElementById('angle')?.value || 45);
  const gravity = parseFloat(document.getElementById('gravity')?.value || 9.81);

  const url = createShareUrl({ velocity, angle, gravity });

  navigator.clipboard.writeText(url).then(() => {
    showShareSuccess();
  }).catch(() => {
    // Fallback: show URL in prompt
    prompt('Copia este enlace:', url);
  });

  audioEngine.play('click');
}

function showShareSuccess() {
  const originalText = shareBtn.innerHTML;
  shareBtn.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
    <span class="btn-text">¡Copiado!</span>
  `;
  shareBtn.style.borderColor = 'var(--teal)';

  setTimeout(() => {
    shareBtn.innerHTML = originalText;
    shareBtn.style.borderColor = '';
  }, 2000);
}

function renderAll() {
  renderHistory();
  renderAchievements();
  renderStats();
  updateBadge();
}

function updateBadge() {
  const history = getHistory();
  const unlocked = getUnlockedCount();
  const total = history.length + unlocked;

  if (historyCount) historyCount.textContent = history.length;
  if (achievementsCount) achievementsCount.textContent = `${unlocked}/12`;

  const badge = toggle?.querySelector('.dashboard-badge');
  if (badge) {
    badge.textContent = total > 99 ? '99+' : total;
    badge.hidden = total === 0;
  }
}

function renderHistory() {
  if (!historyList) return;

  const history = getHistory();

  if (history.length === 0) {
    historyList.innerHTML = `
      <div class="history-empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="10"/></svg>
        <p>Tu historial está vacío</p>
        <span>Lanza tu primer proyectil para verlo aquí</span>
      </div>
    `;
    return;
  }

  historyList.innerHTML = history.map(item => `
    <div class="history-item" data-id="${item.id}" role="listitem">
      <div class="history-main">
        <div class="history-meta">
          <span><strong>${item.velocity}</strong> m/s</span>
          <span><strong>${item.angle}</strong>°</span>
          <span>${formatGravity(item.gravity)}</span>
          <span>${formatDate(item.timestamp)}</span>
        </div>
      </div>
      <div class="history-results">
        <span><strong>${item.range?.toFixed(2) || '--'}</strong> m</span>
        <span><strong>${item.maxHeight?.toFixed(2) || '--'}</strong> m</span>
        <span><strong>${item.flightTime?.toFixed(2) || '--'}</strong> s</span>
      </div>
      <div class="history-actions">
        <button class="history-btn load-btn" title="Cargar experimento" aria-label="Cargar este experimento">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        </button>
        <button class="history-btn delete-btn" title="Eliminar" aria-label="Eliminar del historial">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        </button>
      </div>
    </div>
  `).join('');

  // Add event listeners
  historyList.querySelectorAll('.load-btn').forEach((btn, i) => {
    btn.addEventListener('click', () => loadHistoryExperiment(history[i]));
  });
  historyList.querySelectorAll('.delete-btn').forEach((btn, i) => {
    btn.addEventListener('click', () => removeFromHistory(history[i].id));
  });
}

function loadHistoryExperiment(item) {
  const velocitySlider = document.getElementById('velocity');
  const angleSlider = document.getElementById('angle');
  const gravitySlider = document.getElementById('gravity');

  if (velocitySlider) velocitySlider.value = item.velocity;
  if (angleSlider) angleSlider.value = item.angle;
  if (gravitySlider) gravitySlider.value = item.gravity;

  [velocitySlider, angleSlider, gravitySlider].forEach(el => {
    if (el) el.dispatchEvent(new Event('input', { bubbles: true }));
  });

  // Update preset buttons
  document.querySelectorAll('.preset').forEach(btn => {
    btn.setAttribute('aria-pressed', btn.dataset.gravity == item.gravity);
  });

  closeDashboard();
  audioEngine.play('success');

  // Show toast
  showToast(`Experimento cargado: ${item.velocity}m/s, ${item.angle}°, ${item.gravity}m/s²`);
}

function renderAchievements() {
  if (!achievementsGrid || !progressFill || !progressText) return;

  const achievements = getAchievements();
  const unlocked = getUnlockedCount();
  const total = achievements.length;

  progressFill.style.width = `${(unlocked / total) * 100}%`;
  progressText.textContent = `${unlocked} de ${total} logros`;

  achievementsGrid.innerHTML = achievements.map(a => `
    <div class="achievement-card ${a.unlocked ? '' : 'locked'}" role="listitem">
      <div class="achievement-icon">${a.icon}</div>
      <div class="achievement-info">
        <div class="achievement-name">${a.name}</div>
        <div class="achievement-desc">${a.desc}</div>
        ${a.unlocked ? `<div class="achievement-date">Desbloqueado: ${formatDate(a.unlockedAt)}</div>` : ''}
      </div>
    </div>
  `).join('');
}

function renderStats() {
  if (!statsGrid) return;

  const stats = getStats();
  const prefs = getPreferences();

  const statCards = [
    { icon: '🚀', label: 'Lanzamientos', value: stats.launches },
    { icon: '📏', label: 'Altura máx.', value: stats.maxHeight.toFixed(1) + ' m' },
    { icon: '🏹', label: 'Alcance máx.', value: stats.maxRange.toFixed(1) + ' m' },
    { icon: '⏱', label: 'Tiempo máx.', value: stats.maxTime.toFixed(1) + ' s' },
    { icon: '⚡', label: 'Velocidad máx.', value: stats.maxVelocity.toFixed(1) + ' m/s' },
    { icon: '🎯', label: 'Ajustes directos', value: stats.directAdjustments },
    { icon: '🪐', label: 'Mundos visitados', value: stats.planetsVisited?.length || 0 },
    { icon: '📚', label: 'En historial', value: stats.historyCount },
    { icon: '🔗', label: 'Compartidos', value: stats.sharedCount },
    { icon: prefs.theme === 'dark' ? '🌙' : '☀️', label: 'Tema actual', value: prefs.theme === 'dark' ? 'Oscuro' : 'Claro' },
    { icon: '🔊', label: 'Sonido', value: prefs.soundEnabled ? 'Activado' : 'Silenciado' },
    { icon: '👁', label: 'Visitas', value: Math.floor((Date.now() - stats.firstVisit) / (1000 * 60 * 60 * 24)) + 1 + ' días' }
  ];

  statsGrid.innerHTML = statCards.map(s => `
    <div class="stat-card">
      <div class="stat-icon">${s.icon}</div>
      <div class="stat-value">${s.value}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join('');
}

function formatGravity(g) {
  const map = { 9.81: '🌍 Tierra', 3.71: '🔴 Marte', 1.62: '🌙 Luna' };
  return map[g] || `${g} m/s²`;
}

function formatDate(ts) {
  if (!ts) return '--';
  const d = new Date(ts);
  return d.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'shared-experiment-toast';
  toast.style.top = '80px';
  toast.innerHTML = `
    <span class="toast-icon">✓</span>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);

  gsap.fromTo(toast, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)' });

  setTimeout(() => {
    gsap.to(toast, { opacity: 0, y: -20, duration: 0.3, onComplete: () => toast.remove() });
  }, 4000);
}

export { initDashboard, openDashboard, closeDashboard };