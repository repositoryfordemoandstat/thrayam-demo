/* THRAYAM demo · site-wide motion layer:
   golden dust background, word-split headline reveals,
   staggered pop-ins, image parallax. All gated on reduced motion. */
(function () {
  const reduced = window.THRAYAM_REDUCED ||
    matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- golden dust, whole site (pages can opt out) ---------- */
  if (!reduced && !window.THRAYAM_NO_DUST) {
    const c = document.createElement('canvas');
    c.id = 'dustbg'; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    const g = c.getContext('2d');
    let W, H, parts;
    function build() {
      W = c.width = innerWidth; H = c.height = innerHeight;
      const n = W < 768 ? 36 : 70;
      parts = Array.from({length: n}, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: .6 + Math.random() * 1.5,
        s: .12 + Math.random() * .3,
        p: Math.random() * Math.PI * 2
      }));
    }
    build(); addEventListener('resize', build);
    let t = 0;
    (function loop() {
      if (!document.hidden) {
        t += .016;
        g.clearRect(0, 0, W, H);
        for (const d of parts) {
          d.y -= d.s;
          d.x += Math.sin(t + d.p) * .12;
          if (d.y < -4) { d.y = H + 4; d.x = Math.random() * W; }
          const a = .12 + .3 * (0.5 + 0.5 * Math.sin(t * 1.4 + d.p));
          g.fillStyle = `rgba(232,192,122,${a.toFixed(3)})`;
          g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fill();
        }
      }
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- word-split headline reveal ---------- */
  const heads = document.querySelectorAll('.sec-head, .page-head h1');
  if (!reduced && 'IntersectionObserver' in window) {
    heads.forEach(el => {
      if (el.children.length) return;   /* skip headings with markup inside */
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map((w, i) =>
        `<span class="w"><span class="wi" style="--i:${i}">${w}</span></span>`).join(' ');
      el.classList.add('split');
    });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('go'); io.unobserve(e.target); }
    }), {threshold: .5});
    document.querySelectorAll('.split').forEach(el => io.observe(el));
  }

  /* ---------- staggered pop-ins ---------- */
  const pops = document.querySelectorAll('.g-grid figure, .gstrip-row figure, .sp-card, .vowel');
  if (!reduced && 'IntersectionObserver' in window && pops.length) {
    let lastParent = null, i = 0;
    pops.forEach(el => {
      if (el.parentElement !== lastParent) { lastParent = el.parentElement; i = 0; }
      el.classList.add('pop'); el.style.setProperty('--i', Math.min(i++, 8));
    });
    const io2 = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io2.unobserve(e.target); }
    }), {threshold: .2});
    pops.forEach(el => io2.observe(el));
  }

  /* ---------- image parallax (GSAP if present) ---------- */
  if (!reduced && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.story-img img').forEach(img => {
      gsap.to(img, {
        yPercent: -8, ease: 'none',
        scrollTrigger: {trigger: img.closest('.story-img'), start: 'top bottom', end: 'bottom top', scrub: true}
      });
    });
    gsap.utils.toArray('.page-head .wrap').forEach(w => {
      gsap.to(w, {
        yPercent: 12, opacity: .55, ease: 'none',
        scrollTrigger: {trigger: w.closest('.page-head'), start: 'bottom 60%', end: 'bottom top', scrub: true}
      });
    });
  }
})();
