(function fx() {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Scroll progress bar
  if (!reduced) {
    var bar = document.createElement('div');
    bar.id = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, window.scrollY / max)) + ')';
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // 2. Fast, non-blocking Logo Intro on Home (once per session, tap to skip)
  if (!reduced && window.UB_PAGE === 'home') {
    var seen = false;
    try {
      seen = sessionStorage.getItem('ubIntroSeen') === '1';
      sessionStorage.setItem('ubIntroSeen', '1');
    } catch (e) {}
    if (!seen) {
      var intro = document.createElement('div');
      intro.id = 'ub-intro';
      intro.setAttribute('aria-label', 'UdaanBase intro animation, tap to skip');
      intro.innerHTML =
        '<div class="ub-logo-stage">' +
        '<img class="ub-l-house" src="logo-house.webp" alt="">' +
        '<img class="ub-l-bird" src="logo-bird.webp" alt="">' +
        '<img class="ub-l-word" src="logo-word.webp" alt="UdaanBase">' +
        '<span class="ub-l-line"></span>' +
        '</div>' +
        '<small>Tap to skip</small>';
      document.body.appendChild(intro);
      var closeIntro = function () {
        if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
      };
      intro.addEventListener('click', closeIntro);
      setTimeout(closeIntro, 2050);
    }
  }

  // 3. Page transition loader (prevents "stuck" feel between page clicks)
  var loader = document.createElement('div');
  loader.id = 'ub-nav-loader';
  loader.setAttribute('aria-hidden', 'true');
  loader.innerHTML =
    '<div class="ub-loader-mark">UB</div>' +
    '<div class="ub-loader-track"><div class="ub-loader-bar"></div></div>' +
    '<span class="ub-loader-label">Opening Studio…</span>';
  document.body.appendChild(loader);

  window.ubShowNavLoader = function (label) {
    if (reduced) return;
    var lbl = loader.querySelector('.ub-loader-label');
    if (lbl && label) lbl.textContent = label;
    loader.classList.add('active');
  };

  // Show loader on internal .html link clicks too (e.g. OfferBanner, plan cards)
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (
      href &&
      !href.startsWith('#') &&
      !href.startsWith('http') &&
      !href.startsWith('mailto:') &&
      !href.startsWith('tel:') &&
      a.target !== '_blank' &&
      !e.metaKey && !e.ctrlKey && !e.shiftKey
    ) {
      window.ubShowNavLoader('Loading Page…');
    }
  });

  // Hide loader when returning via browser back/forward cache
  window.addEventListener('pageshow', function () {
    loader.classList.remove('active');
  });
})();
