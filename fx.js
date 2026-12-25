(function fx() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const add = id => { const d = document.createElement('div'); d.id = id; document.body.append(d); return d; };
  const glow = add('glow'), bar = add('bar');
  let card;
  const reset = () => { if (card) card.style.transform = ''; card = null; };
  addEventListener('pointermove', e => {
    glow.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
    const c = e.target.closest('.glass-card-hover');
    if (c !== card) reset();
    if (!c || e.pointerType !== 'mouse') return;
    card = c;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = 'perspective(900px) rotateY(' + x * 9 + 'deg) rotateX(' + -y * 9 + 'deg) translateY(-6px)';
  });
  addEventListener('scroll', () => { bar.style.transform = 'scaleX(' + scrollY / Math.max(1, document.body.scrollHeight - innerHeight) + ')'; });
  let seen = true;
  try { seen = sessionStorage.getItem('ubIntro'); sessionStorage.setItem('ubIntro', '1'); } catch (e) {}
  if (window.UB_PAGE === 'home' && !seen) {
    const i = add('intro');
    i.innerHTML = '<svg viewBox="0 0 200 160" width="260"><path pathLength="1" d="M20 140H180M40 140V70H160V140M85 140V100H115V140M52 85H74V108H52ZM126 85H148V108H126Z"/><path pathLength="1" d="M25 78L100 20L175 78"/></svg>';
    i.onclick = () => i.remove();
    setTimeout(() => i.remove(), 2900);
  }
})();