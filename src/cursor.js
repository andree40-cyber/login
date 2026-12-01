// ============================================================================
// CUSTOM CURSOR — Solo en desktop, no invasivo
// ============================================================================

import { gsap } from 'gsap';

export function initCustomCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const cursor = document.createElement('div');
  cursor.className = 'brutal-cursor';
  cursor.style.cssText = `
    position:fixed; top:0; left:0; width:32px; height:32px;
    border:2px solid #60e0ff; border-radius:50%;
    pointer-events:none; z-index:9999;
    transform:translate(-50%,-50%);
    transition:width 0.2s,height 0.2s,border-color 0.2s,background 0.2s;
    mix-blend-mode:difference;
  `;
  document.body.appendChild(cursor);

  const cursorInner = document.createElement('div');
  cursorInner.style.cssText = `
    width:8px; height:8px; border-radius:50%;
    background:#60e0ff; margin:10px;
    transition:transform 0.15s;
  `;
  cursor.appendChild(cursorInner);

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Estados interactivos
  const interactive = 'a, button, .btn, input[type="range"], .preset, .sim-view, .how-card, .result-card, .member-card';
  document.querySelectorAll(interactive).forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '56px';
      cursor.style.height = '56px';
      cursor.style.borderColor = '#977aff';
      cursor.style.background = 'rgba(151, 122, 255, 0.1)';
      cursorInner.style.transform = 'scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '32px';
      cursor.style.height = '32px';
      cursor.style.borderColor = '#60e0ff';
      cursor.style.background = 'transparent';
      cursorInner.style.transform = 'scale(1)';
    });
  });
}