/* Shared behaviour: menu, scroll progress, reveals and the pinned scenes. */
(function () {
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const all = (s, el = document) => [...el.querySelectorAll(s)];

  /* menu */
  const btn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav');
  const setMenu = open => {
    btn.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  matchMedia('(min-width: 961px)').addEventListener('change', () => setMenu(false));

  /* reveal once, when scrolled into view. Uses position rather than IntersectionObserver,
     which never reports an element whose starting clip-path hides all of it. */
  let waiting = all('[data-r], .scale');

  /* video plays only while visible */
  const vids = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting && !still) e.target.play().catch(() => {}); else e.target.pause();
  }), { threshold: .2 });
  all('video').forEach(v => vids.observe(v));

  /* split the paragraphs that ink in word by word */
  const inked = document.querySelector('.inked');
  if (inked) all('p', inked).forEach(p => {
    p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' ');
  });
  const words = inked ? all('span', inked) : [];

  /* the three screen-print pulls */
  const pull = document.querySelector('.pull');
  const P = pull && {
    clips: all('[data-clip]', pull), frame: pull.querySelector('#frame'), blade: pull.querySelector('#blade'),
    mesh: pull.querySelector('#mesh-tint'), ink: pull.querySelector('#blade-ink'), steps: all('li', pull),
    tints: ['#df7979', '#c4bd86', '#f3eadf']
  };
  const TOP = 160, RUN = 330;
  function drawPull(p) {
    const t = clamp((p - .04) / .9) * 3, n = Math.min(2, Math.floor(t)), k = t >= 3 ? 1 : t - n;
    const drop = clamp(k / .22), wipe = clamp((k - .26) / .48), lift = clamp((k - .78) / .22);
    P.clips.forEach((c, i) => c.setAttribute('height', i < n ? RUN : i === n ? RUN * wipe : 0));
    P.frame.setAttribute('transform', `translate(0 ${-640 * (1 - drop) - 640 * lift})`);
    P.blade.setAttribute('transform', `translate(0 ${TOP + RUN * wipe})`);
    P.mesh.setAttribute('fill', P.tints[n]);
    P.ink.setAttribute('fill', P.tints[n]);
    P.steps.forEach((s, i) => s.classList.toggle('on', i === n));
  }

  /* scroll progress, written to CSS custom properties */
  const items = all('[data-p]').map(el => ({ el, pin: el.dataset.p === 'pin' }));
  const deck = all('.deck li');
  let queued = false;
  function frame() {
    queued = false;
    const vh = innerHeight, max = root.scrollHeight - vh;
    root.style.setProperty('--page', max > 0 ? clamp(scrollY / max).toFixed(4) : 0);
    waiting = waiting.filter(el => {
      const r = el.getBoundingClientRect();
      if (!r.height || r.top > vh * .92) return true;
      el.classList.add('in');
      return false;
    });
    if (still) return;
    for (const { el, pin } of items) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const p = clamp(pin ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (vh + r.height));
      el.style.setProperty('--p', p.toFixed(4));
      if (el.classList.contains('hero')) {
        const q = clamp((p - .08) / .72);
        el.style.setProperty('--q', (q * q * (3 - 2 * q)).toFixed(4));
        el.querySelector('.front-in').inert = q < .8;
        el.querySelector('.hero-back').inert = q > .6;
      }
      if (el === pull) drawPull(p);
    }
    deck.forEach((li, i) => {
      const next = deck[i + 1];
      if (!next) return;
      const a = li.getBoundingClientRect(), b = next.getBoundingClientRect();
      li.style.setProperty('--s', clamp(1 - (b.top - a.top) / a.height).toFixed(3));
    });
    if (words.length) {
      const r = inked.getBoundingClientRect(), on = clamp((vh * .82 - r.top) / (r.height * .9)) * words.length;
      words.forEach((w, i) => w.classList.toggle('on', i < on));
    }
  }
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  addEventListener('load', ask);
  if (still) {
    if (pull) { drawPull(1); P.steps.forEach(s => s.classList.add('on')); }
    words.forEach(w => w.classList.add('on'));
    all('.front-in').forEach(f => { f.inert = true; });
  }
  frame();

  /* client list: photo follows the pointer */
  const peek = document.querySelector('.peek');
  if (peek && matchMedia('(hover: hover)').matches) all('.roll li[data-img]').forEach(li => {
    li.addEventListener('pointerenter', () => { peek.src = li.dataset.img; peek.classList.add('on'); });
    li.addEventListener('pointerleave', () => peek.classList.remove('on'));
    li.addEventListener('pointermove', e => {
      peek.style.setProperty('--mx', Math.min(innerWidth - 300, e.clientX + 30) + 'px');
      peek.style.setProperty('--my', clamp(e.clientY - 170, 80, innerHeight - 360) + 'px');
    });
  });

  /* filter buttons, used on Products and Gallery */
  all('.filters').forEach(bar => {
    const list = all('li', document.getElementById(bar.dataset.for));
    bar.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      all('button', bar).forEach(x => x.setAttribute('aria-pressed', x === b));
      list.forEach(li => {
        li.hidden = b.value !== 'all' && li.dataset.k !== b.value;
        li.classList.add('in');
      });
      ask();
    });
  });
})();
