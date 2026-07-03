/* THRAYAM demo · shared behavior: nav, mobile menu, scroll reveal */
(function () {
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const mmenu = document.getElementById('mmenu');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.THRAYAM_REDUCED = reduced;

  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40), {passive: true});

  burger.addEventListener('click', () => {
    const open = mmenu.classList.toggle('open');
    burger.classList.toggle('x', open);
    document.body.classList.toggle('lock', open);
  });
  mmenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mmenu.classList.remove('open'); burger.classList.remove('x'); document.body.classList.remove('lock');
  }));

  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), {threshold: .18});
    document.querySelectorAll('.rv').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('.rv').forEach(el => el.classList.add('in'));
  }
})();
