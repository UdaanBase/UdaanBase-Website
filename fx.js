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
    i.innerHTML = '<div class="logo-stage"><img class="l-house" src="logo-house.webp" alt=""><img class="l-bird" src="logo-bird.webp" alt=""><img class="l-word" src="logo-word.webp" alt="UdaanBase. Strong Base. Limitless Udaan"><b></b></div><small>Tap to skip</small>';
    i.onclick = () => i.remove();
    setTimeout(() => i.remove(), 3900);
  }
  // the logo bird flies along the scroll bar
  const bird = add('flyer');
  addEventListener('scroll', () => {
    const p = scrollY / Math.max(1, document.body.scrollHeight - innerHeight);
    bird.style.transform = 'translate(' + p * (innerWidth - 44) + 'px,' + Math.sin(p * 30) * 5 + 'px)';
    bird.style.opacity = p > .01 ? 1 : 0;
  });
})();
