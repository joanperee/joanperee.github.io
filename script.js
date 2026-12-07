// Menú mòbil
const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
btn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });

// Efecte de desxifrat: una sola vegada en carregar. El text real queda a l'HTML.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const glyphs = '01abcdef0123456789#$%&*+=<>?';
  document.querySelectorAll('[data-decrypt]').forEach((el, n) => {
    const real = el.textContent;
    const view = document.createElement('span'); view.setAttribute('aria-hidden', 'true');
    const sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = real;
    el.textContent = ''; el.append(sr, view);
    const total = real.length, start = performance.now() + n * 250, span = Math.min(1800, 600 + total * 6);
    (function tick(now) {
      const p = Math.min(1, Math.max(0, (now - start) / span)), done = Math.floor(p * total);
      view.textContent = [...real].map((c, i) => c === ' ' || i < done ? c : glyphs[Math.random() * glyphs.length | 0]).join('');
      if (p < 1) requestAnimationFrame(tick);
    })(performance.now());
  });
}
