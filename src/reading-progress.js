// ============================================================================
// READING PROGRESS — Top bar
// ============================================================================

export function initReadingProgress(lenis) {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position:fixed;top:0;left:0;height:3px;z-index:9999;
    background:linear-gradient(90deg,#60e0ff,#977aff,#4af2cc);
    transform-origin:left;transform:scaleX(0);
    box-shadow:0 0 20px #60e0ff,0 0 40px #977aff;
    pointer-events:none;
  `;
  document.body.appendChild(bar);

  lenis.on('scroll', ({ scroll, limit }) => {
    const progress = limit > 0 ? scroll / limit : 0;
    bar.style.transform = `scaleX(${progress})`;
  });
}