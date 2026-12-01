// ============================================================================
// PWA — Service Worker registration + Install prompt + Offline support
// ============================================================================

import { audioEngine } from './audio.js';

let deferredPrompt = null;
let installButton = null;

export function initPWA() {
  // Register service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js', { scope: '/' })
      .then(reg => {
        console.log('%c📱 PWA: Service Worker registrado', 'color:#4af2cc', reg.scope);
        // Check for updates
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              showUpdateAvailable();
            }
          });
        });
      })
      .catch(err => console.warn('PWA: SW registration failed:', err));
  }

  // Listen for beforeinstallprompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showInstallButton();
  });

  // Listen for app installed
  window.addEventListener('appinstalled', () => {
    console.log('%c📱 PWA: App instalada', 'color:#4af2cc');
    hideInstallButton();
    showToast('¡VECTOR LAB instalado! Ahora puedes usarlo sin conexión.', 'success');
    audioEngine.play('success');
  });

  // Create install button in dashboard
  createInstallButton();
}

function createInstallButton() {
  // We'll add this to the dashboard stats panel
  const style = document.createElement('style');
  style.textContent = `
    .pwa-install-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      background: linear-gradient(135deg, var(--cyan), var(--violet));
      border: none;
      border-radius: 10px;
      color: var(--bg);
      font-weight: 800;
      font-size: 12px;
      cursor: pointer;
      box-shadow: 0 4px 20px rgba(96,224,255,0.4);
      transition: all 0.2s;
    }
    .pwa-install-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 28px rgba(96,224,255,0.5); }
    .pwa-install-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
    .pwa-update-toast {
      position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%);
      z-index: 400; padding: 14px 24px; background: var(--card); border: 1px solid var(--glass-border);
      border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.3); display: flex; align-items: center; gap: 12px;
      animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .pwa-update-toast button { margin-left: 8px; padding: 6px 14px; border-radius: 8px; font-weight: 700; font-size: 11px; }
    @media (max-width: 620px) { .pwa-update-toast { left: 16px; right: 16px; transform: none; } }
  `;
  document.head.appendChild(style);
}

function showInstallButton() {
  // Add install button to dashboard stats panel
  const statsGrid = document.getElementById('statsGrid');
  if (!statsGrid) return;

  // Check if already added
  if (document.getElementById('pwaInstallBtn')) return;

  installButton = document.createElement('button');
  installButton.id = 'pwaInstallBtn';
  installButton.className = 'pwa-install-btn';
  installButton.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
    <span>Instalar App</span>
  `;
  installButton.addEventListener('click', installApp);

  // Insert at the beginning of stats grid
  statsGrid.insertBefore(installButton, statsGrid.firstChild);
}

function hideInstallButton() {
  if (installButton) {
    installButton.remove();
    installButton = null;
  }
}

async function installApp() {
  if (!deferredPrompt) return;

  installButton.disabled = true;
  installButton.innerHTML = `
    <svg class="spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10" stroke-opacity="0.25"/><path d="M12 2a10 10 0 0 1 10 10" stroke-opacity="1" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite"/></path></svg>
    <span>Instalando...</span>
  `;

  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;

  if (outcome === 'accepted') {
    console.log('%c📱 PWA: Usuario aceptó instalación', 'color:#4af2cc');
    showToast('¡Instalando VECTOR LAB...', 'info');
  } else {
    console.log('%c📱 PWA: Usuario rechazó instalación', 'color:#ff6b9d');
    installButton.disabled = false;
    installButton.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      <span>Instalar App</span>
    `;
  }

  deferredPrompt = null;
  hideInstallButton();
}

function showUpdateAvailable() {
  const toast = document.createElement('div');
  toast.className = 'pwa-update-toast';
  toast.innerHTML = `
    <span>🔄 Nueva versión disponible</span>
    <button class="btn btn-primary" onclick="location.reload()">Actualizar ahora</button>
    <button class="btn btn-ghost" onclick="this.parentElement.remove()">Luego</button>
  `;
  document.body.appendChild(toast);
  audioEngine.play('slide');
}

export function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `shared-experiment-toast`;
  toast.style.top = '80px';
  const icons = { success: '✓', info: 'ℹ', warning: '⚠', error: '✕' };
  const colors = { success: 'var(--teal)', info: 'var(--cyan)', warning: 'var(--violet)', error: 'var(--violet)' };
  toast.innerHTML = `
    <span class="toast-icon" style="color: ${colors[type]}">${icons[type]}</span>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);

  gsap.fromTo(toast, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)' });

  setTimeout(() => {
    gsap.to(toast, { opacity: 0, y: -20, duration: 0.3, onComplete: () => toast.remove() });
  }, 4000);
}

// Check if running as PWA
export function isPWA() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

// Cache management
export async function clearCache() {
  if ('caches' in window) {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map(name => caches.delete(name)));
    console.log('%c📱 PWA: Cache limpiado', 'color:#4af2cc');
  }
}

export async function getCacheSize() {
  if (!('storage' in navigator) || !('estimate' in navigator.storage)) return 0;
  const estimate = await navigator.storage.estimate();
  return estimate.usage || 0;
}