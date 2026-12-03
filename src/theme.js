// ============================================================================
// THEME TOGGLE — Dark/Light mode con persistencia + Connected Experience
// ============================================================================

import { recordThemeChange } from './connected.js';

export function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  // Load saved theme or detect system preference
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

  document.documentElement.setAttribute('data-theme', initialTheme);
  toggle.setAttribute('aria-pressed', initialTheme === 'dark');

  // Record initial theme
  recordThemeChange(initialTheme);

  toggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    toggle.setAttribute('aria-pressed', newTheme === 'dark');

    // Record theme change for achievements
    recordThemeChange(newTheme);

    // Trigger custom event for other components
    window.dispatchEvent(new CustomEvent('theme-change', { detail: { theme: newTheme } }));
  });

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      const newTheme = e.matches ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      toggle.setAttribute('aria-pressed', newTheme === 'dark');
      recordThemeChange(newTheme);
    }
  });
}