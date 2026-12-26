// Savera website — menu, hero slider, scroll reveal, project filters, lightbox and the WhatsApp enquiry form.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  document.documentElement.classList.add('js');

  // header + mobile menu
  const head = $('.site-head');
  const onScroll = () => head.classList.toggle('scrolled', scrollY > 30);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });
  const btn = $('.menu-btn'), nav = $('#nav');
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    head.classList.toggle('scrolled', open || scrollY > 30);
  });
  $$('#nav a').forEach((a) => a.addEventListener('click', () => { nav.classList.remove('open'); btn.setAttribute('aria-expanded', false); }));

  // hero slider
  const slides = $$('.hero-slides .slide'), dots = $$('.hero-dots button');
  if (slides.length > 1) {
    let i = 0, timer;
    const show = (n) => { slides[i].classList.remove('on'); dots[i].classList.remove('on'); i = (n + slides.length) % slides.length; slides[i].classList.add('on'); dots[i].classList.add('on'); };
    const play = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 6000); };
    dots.forEach((d, n) => d.addEventListener('click', () => { show(n); play(); }));
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) play();
  }

  // reveal on scroll
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
  $$('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

  // services sub-nav: highlight the section in view
  const sNav = $$('.svc-nav a');
  if (sNav.length && io) {
    const so = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) sNav.forEach((a) => a.classList.toggle('on', a.hash === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('.svc-detail').forEach((s) => so.observe(s));
  }

  // project filters
  const filters = $$('.filters button');
  filters.forEach((f) => f.addEventListener('click', () => {
    filters.forEach((x) => x.setAttribute('aria-selected', x === f));
    const k = f.dataset.filter;
    $$('.g-item').forEach((g) => g.classList.toggle('hide', k !== 'all' && g.dataset.cat !== k));
  }));
  const hashCat = location.hash.slice(1);
  if (hashCat) { const f = filters.find((x) => x.dataset.filter === hashCat); if (f) f.click(); }

  // lightbox
  const lb = $('#lightbox'), lbImg = $('img', lb), lbCap = $('figcaption', lb);
  let group = [], idx = 0, lastFocus;
  const open = (a) => {
    const g = a.dataset.group;
    group = $$('[data-lightbox]').filter((x) => (g ? x.dataset.group === g : !x.dataset.group || x.closest('.mosaic')) && !x.classList.contains('hide') && x.offsetParent !== null);
    if (!group.includes(a)) group = [a];
    idx = group.indexOf(a); lastFocus = a; render(); lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lb-close', lb).focus();
  };
  const render = () => { const a = group[idx]; lbImg.src = a.getAttribute('href'); lbImg.alt = a.dataset.caption || ''; lbCap.textContent = a.dataset.caption || ''; };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; lbImg.src = ''; if (lastFocus) lastFocus.focus(); };
  const step = (d) => { idx = (idx + d + group.length) % group.length; render(); };
  $$('[data-lightbox]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); open(a); }));
  $('.lb-close', lb).addEventListener('click', close);
  $('.lb-prev', lb).addEventListener('click', () => step(-1));
  $('.lb-next', lb).addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
  });

  // enquiry form → WhatsApp (or email). No server needed: the message opens ready to send.
  const form = $('#enquiry');
  if (form) {
    const pre = new URLSearchParams(location.search).get('service');
    if (pre) $$('input[name=service]', form).forEach((c) => { if (c.value === pre) c.checked = true; });
    const err = $('.form-error', form);
    const build = () => {
      const d = new FormData(form);
      const name = (d.get('name') || '').trim(), phone = (d.get('phone') || '').trim();
      $$('input', form).forEach((i) => i.classList.remove('bad'));
      const digits = phone.replace(/\D/g, '');
      const problems = [];
      if (!name) { problems.push('your name'); form.name.classList.add('bad'); }
      if (digits.length < 10 || digits.length > 13) { problems.push('a valid mobile number'); form.phone.classList.add('bad'); }
      if (problems.length) { err.textContent = 'Please enter ' + problems.join(' and ') + '.'; err.hidden = false; return null; }
      err.hidden = true;
      const services = d.getAll('service');
      const lines = [
        'Hello Savera, I would like a quote.', '',
        `Name: ${name}`, `Mobile: ${phone}`,
        d.get('email') && `Email: ${d.get('email')}`,
        d.get('city') && `Location: ${d.get('city')}`,
        `Property: ${d.get('property')}`,
        services.length && `Interested in: ${services.join(', ')}`,
        d.get('budget') && `Budget: ${d.get('budget')}`,
        (d.get('message') || '').trim() && `\n${d.get('message').trim()}`,
      ].filter(Boolean);
      return lines.join('\n');
    };
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = build(); if (!msg) return;
      window.open(`https://wa.me/${window.SAVERA.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
    $('[data-email]', form).addEventListener('click', () => {
      const msg = build(); if (!msg) return;
      location.href = `mailto:${window.SAVERA.email}?subject=${encodeURIComponent('Website enquiry — ' + form.name.value.trim())}&body=${encodeURIComponent(msg)}`;
    });
  }
})();
