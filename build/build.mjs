// Static site generator for the Savera website. No dependencies: run `node build/build.mjs` from the website folder.
// It writes index.html, services.html, projects.html, about.html, contact.html, 404.html, sitemap.xml and robots.txt.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, stats, clients, services, process, machines, directors, projectList, categories } from './data.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const photos = JSON.parse(readFileSync(join(ROOT, 'build/photos.json'), 'utf8'));
const P = Object.fromEntries(photos.map((p) => [p.slug, p]));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tel = (n) => n.replace(/[^\d+]/g, '');
const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
const year = new Date().getFullYear();

const img = (slug, { cls = '', sizes = '(max-width: 760px) 100vw, 50vw', eager = false, alt } = {}) => {
  const p = P[slug]; if (!p) throw new Error('Unknown photo ' + slug);
  return `<img class="${cls}" src="assets/img/work/${slug}-sm.webp" srcset="assets/img/work/${slug}-sm.webp 720w, assets/img/work/${slug}.webp ${p.w}w" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${esc(alt || `${p.title}, ${p.place}`)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
};

const ICON = {
  kitchen: '<path d="M3 10h18v10H3zM3 10V6h18v4M7 14h2M15 14h2M8 3v3M16 3v3"/>',
  wardrobe: '<path d="M4 3h16v18H4zM12 3v18M9.5 11v2M14.5 11v2M4 18h16"/>',
  home: '<path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6"/>',
  office: '<path d="M3 21V8l9-5 9 5v13M8 21v-4h8v4M7 10h2M11 10h2M15 10h2M7 13h2M11 13h2M15 13h2"/>',
  hotel: '<path d="M3 20V6M3 14h18v6M21 14v-3a3 3 0 0 0-3-3h-7v6M7 11a2 2 0 1 0 0-.1"/>',
  ceiling: '<path d="M3 5h18M5 5v3h14V5M8 8v3M16 8v3M12 8v6M10 14h4l-1 4h-2z"/>',
  partition: '<path d="M4 3v18M20 3v18M4 7h16M4 17h16M12 7v10"/>',
  paint: '<path d="M4 4h12v5H4zM16 6.5h3V12h-7v3M11 15h2v6h-2z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  mail: '<path d="M3 6h18v12H3zM3 7l9 6 9-6"/>',
  pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  whatsapp: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z"/>',
  check: '<path d="M5 12.5 10 17 19 7"/>',
  factory: '<path d="M3 21V10l6 4v-4l6 4V5h4v16zM7 18h2M12 18h2M17 18h1"/>',
  ruler: '<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',
  cube: '<path d="M12 3 4 7.5v9L12 21l8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/>',
  tools: '<path d="M14 6a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3zM5 3l3 3-2 2-3-3"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  star: '<path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

const NAV = [['index.html', 'Home'], ['services.html', 'Services'], ['projects.html', 'Projects'], ['about.html', 'About'], ['contact.html', 'Contact']];

function layout({ file, title, desc, body, heroDark = false, ogImage = 'kitchen-kanpur-island' }) {
  const canonical = `${site.url}/${file === 'index.html' ? '' : file}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${site.url}/assets/img/work/${ogImage}.webp"><meta property="og:url" content="${canonical}">
<meta name="theme-color" content="#1f1c19">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml"><link rel="icon" href="assets/img/favicon.png" sizes="64x64"><link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;1,9..144,300;1,9..144,400&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body class="${heroDark ? 'hero-dark' : ''}">
<a class="skip" href="#main">Skip to content</a>
<header class="site-head" id="top">
  <div class="wrap head-in">
    <a href="index.html" class="brand" aria-label="${esc(site.name)} — home">
      <img class="logo-dark" src="assets/img/savera-logo.png" alt="Savera" width="1246" height="513">
      <img class="logo-light" src="assets/img/savera-logo-light.png" alt="" width="1246" height="513">
      <span class="brand-sub">Modular Furniture<br>&amp; Interiors</span>
    </a>
    <nav class="nav" id="nav" aria-label="Main">
      ${NAV.map(([h, l]) => `<a href="${h}"${h === file ? ' aria-current="page"' : ''}>${l}</a>`).join('')}
      <a class="btn btn-sun nav-cta" href="contact.html#enquiry">Get a quote</a>
    </nav>
    <button class="menu-btn" aria-label="Open menu" aria-controls="nav" aria-expanded="false">${icon('menu')}</button>
  </div>
</header>
<main id="main">
${body}
</main>
${footer()}
<a class="wa-float" href="${wa('Hello Savera, I would like to discuss an interior project.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${icon('whatsapp')}</a>
<div class="lightbox" id="lightbox" hidden><button class="lb-close" aria-label="Close">${icon('close')}</button><button class="lb-prev" aria-label="Previous">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-next" aria-label="Next">›</button></div>
<script>window.SAVERA = ${JSON.stringify({ whatsapp: site.whatsapp, email: site.email })};</script>
<script src="assets/js/main.js" defer></script>
</body>
</html>
`;
}

function footer() {
  return `<section class="cta-band">
  <div class="wrap cta-in">
    <div><p class="eyebrow light">Planning a kitchen, wardrobe, home or office?</p><h2>Let's build your <em>new space</em>.</h2><p>Call or WhatsApp us to plan a site visit. Based in Greater Noida — projects across India.</p></div>
    <div class="cta-actions"><a class="btn btn-sun" href="contact.html#enquiry">Get a quote ${icon('arrow')}</a><a class="btn btn-ghost-light" href="${wa('Hello Savera, I would like a quote for my project.')}" target="_blank" rel="noopener">${icon('whatsapp')} WhatsApp us</a></div>
  </div>
</section>
<footer class="site-foot">
  <div class="wrap foot-grid">
    <div class="foot-brand">
      <img src="assets/img/savera-logo-light.png" alt="Savera" width="1246" height="513">
      <p class="foot-tag">${esc(site.tagline)}.</p>
      <p>${esc(site.legal)} — modular kitchens, wardrobes, home and office interiors, false ceilings and partitions, made in our own factory in Greater Noida.</p>
    </div>
    <div><h3>Explore</h3><ul>${NAV.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
    <div><h3>Services</h3><ul>${services.slice(0, 6).map((s) => `<li><a href="services.html#${s.id}">${esc(s.title)}</a></li>`).join('')}</ul></div>
    <div><h3>Office &amp; factory</h3>
      <p class="foot-addr">${icon('pin')}<span>${esc(site.address)}</span></p>
      ${site.phones.map((p) => `<p>${icon('phone')}<a href="tel:${tel(p.number)}">${p.number}</a></p>`).join('')}
      <p>${icon('mail')}<a href="mailto:${site.email}">${site.email}</a></p>
    </div>
  </div>
  <div class="wrap foot-bottom"><span>© ${year} ${esc(site.legal)}. All rights reserved.</span><span>Website by Lichi Digital</span></div>
</footer>`;
}

const sectionHead = (eyebrow, title, lead = '', cls = '') => `<div class="sec-head ${cls}"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;
const pageHero = (eyebrow, title, lead, slug) => `<section class="page-hero">
  <div class="ph-media">${img(slug, { eager: true, sizes: '100vw', alt: '' })}</div>
  <div class="wrap ph-in"><p class="eyebrow light">${eyebrow}</p><h1>${title}</h1><p class="lead">${lead}</p></div>
</section>`;

// ---------- home ----------
const heroSlides = ['kitchen-kanpur-island', 'wardrobe-pu-classic', 'office-airtel-nxtra-lounge', 'home-blossom-living'];
const home = layout({
  file: 'index.html', heroDark: true,
  title: `${site.name} — Modular Kitchens, Wardrobes & Interiors in Greater Noida`,
  desc: 'Modular kitchens, wardrobes, complete home interiors, office furniture, false ceilings and partitions — designed and made in our own factory in Greater Noida. Trusted by L&T, Adani Airports, Airtel, Tech Mahindra and ICICI Bank.',
  body: `
<section class="hero">
  <div class="hero-slides">${heroSlides.map((s, i) => `<div class="slide${i === 0 ? ' on' : ''}">${img(s, { eager: i === 0, sizes: '100vw', alt: '' })}</div>`).join('')}</div>
  <div class="hero-shade"></div>
  <div class="wrap hero-in">
    <p class="eyebrow light"><span class="sun-dot"></span>Modular furniture &amp; interiors · Greater Noida</p>
    <h1>Sunrise to<br><em>modern living.</em></h1>
    <p class="hero-lead">Modular kitchens, wardrobes and complete interiors — designed with you, manufactured in our own factory, and installed by our team. For homes, offices, hotels and airports.</p>
    <div class="hero-actions"><a class="btn btn-sun" href="contact.html#enquiry">Get a quote ${icon('arrow')}</a><a class="btn btn-ghost-light" href="projects.html">See our projects</a></div>
    <div class="hero-dots" role="tablist">${heroSlides.map((_, i) => `<button aria-label="Show photo ${i + 1}"${i === 0 ? ' class="on"' : ''}></button>`).join('')}</div>
  </div>
</section>

<section class="clients" aria-label="Some of our clients">
  <div class="wrap clients-in"><p>Trusted on projects for</p><div class="marquee"><div class="track">${[...clients, ...clients].map((c) => `<span>${esc(c)}</span>`).join('')}</div></div></div>
</section>

<section class="sec intro">
  <div class="wrap intro-grid">
    <div class="reveal">
      <p class="eyebrow">Who we are</p>
      <h2>Interiors and furniture, <em>made in-house</em> — from a single kitchen to an airport terminal.</h2>
    </div>
    <div class="reveal">
      <p class="lead">Savera Modular Furniture &amp; Interiors has its own set-up with state-of-the-art machines for modular furniture, and in-house expertise backed by decades of interior experience.</p>
      <p>Because we design, manufacture and install ourselves, you get one accountable team, precise factory finish and dependable timelines — whether it is a modular kitchen for your home, 300 wardrobes for a builder, or complete interiors for a corporate office.</p>
      <a class="link" href="about.html">About Savera ${icon('arrow')}</a>
    </div>
  </div>
  <div class="wrap stats">${stats.map((s) => `<div class="stat reveal"><b>${s.n}</b><span>${esc(s.l)}</span></div>`).join('')}</div>
</section>

<section class="sec services-home">
  <div class="wrap">
    ${sectionHead('What we do', 'Everything your space needs, <em>under one roof</em>', 'Design, manufacturing and execution for homes, offices and large commercial projects.')}
    <div class="svc-grid">
      ${services.map((s) => `<a class="svc-card reveal" href="services.html#${s.id}">
        <div class="svc-img">${img(s.photos[0], { sizes: '(max-width: 760px) 100vw, 25vw' })}</div>
        <div class="svc-body"><span class="svc-ic">${icon(s.icon)}</span><h3>${esc(s.title)}</h3><p>${esc(s.line)}</p><span class="more">Explore ${icon('arrow')}</span></div>
      </a>`).join('')}
    </div>
  </div>
</section>

<section class="sec residential">
  <div class="wrap">
    ${sectionHead('For your home', 'Kitchens &amp; wardrobes that <em>feel made for you</em>', 'A few of the kitchens and wardrobes we have made for homes in Mumbai, Bengaluru, Kanpur and Delhi NCR.', 'split')}
    <div class="mosaic">
      ${['kitchen-bengaluru-open', 'wardrobe-walkin-fabric', 'kitchen-chandivali-bar', 'wardrobe-cane', 'kitchen-ncr-cashmere', 'wardrobe-wallpaper', 'kitchen-dadar-blue'].map((s, i) => `<a class="tile t${i + 1} reveal" href="assets/img/work/${s}.webp" data-lightbox data-caption="${esc(P[s].title + ' — ' + P[s].place)}">${img(s, { sizes: '(max-width: 760px) 50vw, 33vw' })}<span>${esc(P[s].title)}<small>${esc(P[s].place)}</small></span></a>`).join('')}
    </div>
    <div class="center"><a class="btn btn-ink" href="projects.html">View all projects ${icon('arrow')}</a></div>
  </div>
</section>

<section class="sec dark commercial">
  <div class="wrap">
    ${sectionHead('Commercial & infrastructure', 'Trusted where the <em>stakes are high</em>', 'Our teams have delivered interiors at India\'s busiest airports and furnished offices for some of its best-known companies.', 'light')}
    <div class="feature-rows">
      ${[
        ['infra-lucknow-vip', 'Airports', 'Delhi Airport T1 · Lucknow · Goa Mopa', 'Shops, airline counters, VIP lounge, operations centres, fire-rated dry walls and ceilings — for L&T and Adani.'],
        ['office-airtel-bengaluru', 'Corporate offices', 'Airtel · Tech Mahindra · ICICI Bank', 'Workstations, cabins, cafeterias, conference rooms, quiet rooms and complete office interiors in Pune, Bengaluru, Noida, Gurgaon and Mumbai.'],
        ['hosp-sheraton-furniture', 'Hospitality', 'Sheraton Mauritius · OYO Homes', 'Hotel furniture and vanities shipped to Mauritius, and interiors for OYO homes across Delhi, Pune and Lonavla.'],
      ].map(([s, k, t, d]) => `<article class="feature reveal"><div class="f-img">${img(s, { sizes: '(max-width: 760px) 100vw, 33vw' })}</div><p class="eyebrow light">${k}</p><h3>${t}</h3><p>${d}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="sec factory">
  <div class="wrap factory-grid">
    <div class="factory-img reveal">${img('wardrobe-gk2-wood', { sizes: '(max-width: 760px) 100vw, 45vw' })}<div class="badge">${icon('factory')}<b>Own factory</b><span>Greater Noida</span></div></div>
    <div class="reveal">
      <p class="eyebrow">Our manufacturing set-up</p>
      <h2>Precision you can see in <em>every edge</em>.</h2>
      <p class="lead">Our modular furniture is made on state-of-the-art machines from a reputed Indian manufacturer, with the latest technology — including an automatic edge bander.</p>
      <ul class="ticks">${machines.map((m) => `<li>${icon('check')}${esc(m)}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="sec process-sec">
  <div class="wrap">
    ${sectionHead('How we work', 'From first call to <em>final handover</em>')}
    <ol class="process">${process.map(([t, d], i) => `<li class="reveal"><span class="pn">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="sec finishes">
  <div class="wrap">
    ${sectionHead('Materials & finishes', 'Choose the look, <em>we will make it</em>', 'Laminates, PU, glass, fabric, cane and more — mixed the way you like.')}
    <div class="finish-grid">
      ${[['wardrobe-pu-drawers', 'PU paint'], ['wardrobe-gk2-wood', 'Wood-grain laminate'], ['wardrobe-bronze-glass', 'Fabric glass'], ['wardrobe-cane', 'Cane'], ['wardrobe-leather', 'Leather laminate'], ['wardrobe-wallpaper', 'Wallpaper'], ['wardrobe-grooves', 'Laminate + grooves'], ['kitchen-ncr-fluted', 'Fluted glass']].map(([s, l]) => `<figure class="finish reveal">${img(s, { sizes: '(max-width: 760px) 50vw, 25vw' })}<figcaption>${l}</figcaption></figure>`).join('')}
    </div>
  </div>
</section>`,
});

// ---------- services ----------
const servicesPage = layout({
  file: 'services.html',
  title: `Services — Modular Kitchens, Wardrobes, Interiors, Office Furniture | ${site.short}`,
  desc: 'Modular kitchens, wardrobes and walk-ins, complete home interiors, office and commercial furniture, hotel furniture, false ceilings, dry walls and partitions, painting, doors and toilet cubicles.',
  ogImage: 'kitchen-chandivali-teal',
  body: `${pageHero('Our services', 'Design. Manufacture. <em>Install.</em>', 'Eight specialities, one accountable team — for homes, builders, offices, hotels and infrastructure projects.', 'kitchen-chandivali-teal')}
<nav class="svc-nav" aria-label="Services"><div class="wrap">${services.map((s) => `<a href="#${s.id}">${icon(s.icon)}${esc(s.title)}</a>`).join('')}</div></nav>
${services.map((s, i) => `<section class="sec svc-detail${i % 2 ? ' alt' : ''}" id="${s.id}">
  <div class="wrap svc-d-grid">
    <div class="svc-d-text reveal">
      <p class="eyebrow">${String(i + 1).padStart(2, '0')} · ${esc(s.title)}</p>
      <h2>${esc(s.line)}</h2>
      <p class="lead">${esc(s.intro)}</p>
      <div class="svc-groups">${s.groups.map(([g, pts]) => `<div><h3>${esc(g)}</h3><ul>${pts.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>`).join('')}</div>
      <div class="svc-actions"><a class="btn btn-ink" href="contact.html?service=${encodeURIComponent(s.title)}#enquiry">Enquire about ${esc(s.title.toLowerCase())} ${icon('arrow')}</a><a class="link" href="${wa(`Hello Savera, I would like to know more about ${s.title}.`)}" target="_blank" rel="noopener">${icon('whatsapp')} Ask on WhatsApp</a></div>
    </div>
    <div class="svc-d-gallery g${Math.min(s.photos.length, 6)} reveal">
      ${s.photos.map((p) => `<a href="assets/img/work/${p}.webp" data-lightbox data-group="${s.id}" data-caption="${esc(P[p].title + ' — ' + P[p].place)}">${img(p, { sizes: '(max-width: 760px) 50vw, 25vw' })}</a>`).join('')}
    </div>
  </div>
</section>`).join('')}
<section class="sec who">
  <div class="wrap">
    ${sectionHead('Who we work with', 'From one room to <em>whole buildings</em>')}
    <div class="who-grid">
      ${[['home', 'Homeowners', 'Kitchens, wardrobes and complete interiors for apartments, villas and builder floors.'],
         ['cube', 'Builders & developers', 'Bulk kitchens and wardrobes, sample flats and consistent quality across every unit.'],
         ['office', 'Corporates & banks', 'Modular furniture and office interiors, delivered on schedule.'],
         ['tools', 'EPC contractors', 'Interior packages for airports and government buildings — with L&T, Tata Projects and Adani.'],
         ['hotel', 'Hotels & hospitality', 'Room furniture, vanities, lounges and homestay interiors.']].map(([ic, t, d]) => `<div class="who reveal">${icon(ic)}<h3>${t}</h3><p>${d}</p></div>`).join('')}
    </div>
  </div>
</section>`,
});

// ---------- projects ----------
const projectsPage = layout({
  file: 'projects.html',
  title: `Projects — Kitchens, Wardrobes, Offices & Airports | ${site.short}`,
  desc: 'Portfolio of Savera Modular Furniture & Interiors: modular kitchens and wardrobes, premium homes, offices for Airtel, Tech Mahindra and ICICI Bank, Sheraton Mauritius, OYO, and airport interiors at Delhi, Lucknow and Goa.',
  ogImage: 'office-airtel-nxtra-lounge',
  body: `${pageHero('Portfolio', 'Our work, <em>in pictures</em>', 'Kitchens, wardrobes, homes, offices, hotels and airports — a selection of what our team has designed, made and installed.', 'office-airtel-nxtra-lounge')}
<section class="sec">
  <div class="wrap">
    <div class="filters" role="tablist" aria-label="Filter projects">${categories.map(([k, l], i) => `<button role="tab" data-filter="${k}" aria-selected="${i === 0}">${l} <small>${k === 'all' ? photos.length : photos.filter((p) => p.cat === k).length}</small></button>`).join('')}</div>
    <div class="gallery" id="gallery">
      ${photos.map((p) => `<a class="g-item" data-cat="${p.cat}" href="assets/img/work/${p.slug}.webp" data-lightbox data-group="all" data-caption="${esc(p.title + ' — ' + p.place)}">${img(p.slug, { sizes: '(max-width: 760px) 50vw, 25vw' })}<span>${esc(p.title)}<small>${esc(p.place)}</small></span></a>`).join('')}
    </div>
  </div>
</section>
<section class="sec alt">
  <div class="wrap">
    ${sectionHead('Track record', 'Selected <em>completed projects</em>', 'A list of notable projects from our company profile.')}
    <div class="ptable-wrap"><table class="ptable">
      <thead><tr><th>Client / project</th><th>Location</th><th>Scope of work</th><th>Sector</th></tr></thead>
      <tbody>${projectList.map(([c, l, s, k]) => `<tr><td><b>${esc(c)}</b></td><td>${esc(l)}</td><td>${esc(s)}</td><td><span class="tag">${esc(k)}</span></td></tr>`).join('')}</tbody>
    </table></div>
  </div>
</section>`,
});

// ---------- about ----------
const aboutPage = layout({
  file: 'about.html',
  title: `About Us — ${site.legal}`,
  desc: 'Savera Modular Furniture and Interiors Pvt Ltd, Greater Noida: our own modular furniture factory, in-house interior expertise, and directors with over 50 years of combined experience at NTPC, L&T and leading construction firms.',
  ogImage: 'home-gulmohar-living',
  body: `${pageHero('About us', 'Sunrise to <em>modern living</em>', 'A Greater Noida company with its own factory, an experienced execution team, and a portfolio that runs from homes to airport terminals.', 'home-gulmohar-living')}
<section class="sec">
  <div class="wrap intro-grid">
    <div class="reveal"><p class="eyebrow">Our story</p><h2>Built on <em>engineering experience</em> and a love for good spaces.</h2></div>
    <div class="reveal">
      <p class="lead">At Savera, we have our own set-up with all the state-of-the-art machines required to manufacture modular furniture. We also have the in-house expertise, backed with unparalleled experience of interior works.</p>
      <p>Our name means <em>sunrise</em> — and our promise is a fresh start for every space we touch. We take on everything from false ceilings, dry-wall partitions and painting to doors, toilet cubicles and end-to-end interior works, and we manufacture modular furniture for offices, malls, banks, homes and schools.</p>
      <p>That breadth has taken our team to Delhi Airport Terminal 1, Adani's Lucknow International Airport, Goa Mopa Airport, Airtel and Tech Mahindra campuses, the Sheraton in Mauritius, and many family homes across Delhi NCR and Mumbai.</p>
    </div>
  </div>
  <div class="wrap stats">${stats.map((s) => `<div class="stat reveal"><b>${s.n}</b><span>${esc(s.l)}</span></div>`).join('')}</div>
</section>
<section class="sec alt">
  <div class="wrap">
    ${sectionHead('Leadership', 'Meet our <em>directors</em>')}
    <div class="directors">${directors.map((d) => `<article class="director reveal"><div class="d-mono">${d.name.split(' ').map((w) => w[0]).join('')}</div><div><h3>${esc(d.name)}</h3><p class="role">${esc(d.role)} · ${esc(d.years)} of experience</p><ul class="ticks">${d.points.map((p) => `<li>${icon('check')}${esc(p)}</li>`).join('')}</ul></div></article>`).join('')}</div>
  </div>
</section>
<section class="sec factory">
  <div class="wrap factory-grid">
    <div class="factory-img reveal">${img('kitchen-wadala-grey', { sizes: '(max-width: 760px) 100vw, 45vw' })}<div class="badge">${icon('factory')}<b>Made in-house</b><span>Ecotech III, Greater Noida</span></div></div>
    <div class="reveal">
      <p class="eyebrow">Our modular furniture set-up</p>
      <h2>Our own machines. <em>Our own quality.</em></h2>
      <p class="lead">State-of-the-art machines from a reputed Indian manufacturer, with all the latest technologies — including an automatic edge bander.</p>
      <ul class="ticks">${machines.map((m) => `<li>${icon('check')}${esc(m)}</li>`).join('')}</ul>
    </div>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    ${sectionHead('Why Savera', 'What you can <em>count on</em>')}
    <div class="why-grid">
      ${[['factory', 'Factory-made precision', 'Panels cut, edge-banded and drilled on our own machines for a clean, consistent finish.'],
         ['tools', 'One accountable team', 'Design, manufacturing and installation by one company — no hand-offs, no excuses.'],
         ['ruler', 'Made to measure', 'Every piece is planned for your exact space, storage needs and style.'],
         ['star', 'Proven on big projects', 'Trusted by L&T, Adani, Tata Projects, Airtel and Tech Mahindra for demanding sites.']].map(([ic, t, d]) => `<div class="why reveal">${icon(ic)}<h3>${t}</h3><p>${d}</p></div>`).join('')}
    </div>
    <div class="client-cloud reveal"><p class="eyebrow">Some of our clients</p><div>${clients.map((c) => `<span>${esc(c)}</span>`).join('')}</div></div>
  </div>
</section>`,
});

// ---------- contact ----------
const serviceOptions = [...services.map((s) => s.title), 'Something else'];
const contactPage = layout({
  file: 'contact.html',
  title: `Contact Us — Quote & Site Visit | ${site.short}`,
  desc: `Contact Savera Modular Furniture & Interiors in Ecotech III, Greater Noida for modular kitchens, wardrobes, home and office interiors. Call ${site.phones[0].number} or send an enquiry on WhatsApp.`,
  ogImage: 'kitchen-dadar-blue',
  body: `${pageHero('Contact', 'Let\'s talk about <em>your space</em>', 'Send us a few details and we will call you back to plan a consultation and site visit.', 'kitchen-dadar-blue')}
<section class="sec contact-sec">
  <div class="wrap contact-grid">
    <div class="contact-info reveal">
      <p class="eyebrow">Reach us</p>
      <h2>Office &amp; factory</h2>
      <p class="addr">${icon('pin')}<span>${esc(site.address)}</span></p>
      <ul class="contact-list">
        ${site.phones.map((p) => `<li>${icon('phone')}<div><small>${esc(p.label)}</small><a href="tel:${tel(p.number)}">${p.number}</a></div></li>`).join('')}
        <li>${icon('whatsapp')}<div><small>WhatsApp</small><a href="${wa('Hello Savera, I would like to discuss an interior project.')}" target="_blank" rel="noopener">Chat with us</a></div></li>
        <li>${icon('mail')}<div><small>Email</small><a href="mailto:${site.email}">${site.email}</a></div></li>
      </ul>
      <a class="btn btn-ink" href="${site.mapLink}" target="_blank" rel="noopener">${icon('pin')} Get directions</a>
    </div>
    <form class="enquiry reveal" id="enquiry" novalidate>
      <h2>Request a quote</h2>
      <p class="muted">Your enquiry opens in WhatsApp, ready to send — or send it by email.</p>
      <div class="fgrid">
        <label>Your name *<input name="name" required maxlength="80" autocomplete="name"></label>
        <label>Mobile number *<input name="phone" required inputmode="tel" maxlength="16" autocomplete="tel" placeholder="10-digit mobile"></label>
        <label>Email<input name="email" type="email" maxlength="120" autocomplete="email"></label>
        <label>City / location<input name="city" maxlength="80" placeholder="e.g. Greater Noida West"></label>
        <label>Type of property<select name="property"><option>Apartment / flat</option><option>Villa / independent house</option><option>Builder floor</option><option>Office</option><option>Shop / showroom</option><option>Hotel / hospitality</option><option>Builder / developer project</option><option>Other</option></select></label>
        <label>Budget (approx.)<select name="budget"><option value="">Not sure yet</option><option>Under ₹2 lakh</option><option>₹2 – 5 lakh</option><option>₹5 – 10 lakh</option><option>₹10 – 25 lakh</option><option>Above ₹25 lakh</option></select></label>
        <fieldset class="wide"><legend>What do you need?</legend><div class="chips">${serviceOptions.map((o) => `<label class="chip"><input type="checkbox" name="service" value="${esc(o)}"><span>${esc(o)}</span></label>`).join('')}</div></fieldset>
        <label class="wide">Tell us about your project<textarea name="message" rows="4" maxlength="1500" placeholder="Rooms, size, timeline, style you like…"></textarea></label>
      </div>
      <p class="form-error" role="alert" hidden></p>
      <div class="form-actions"><button class="btn btn-sun" type="submit">${icon('whatsapp')} Send on WhatsApp</button><button class="btn btn-line" type="button" data-email>${icon('mail')} Send by email</button></div>
    </form>
  </div>
</section>
<section class="map-sec"><iframe title="Map to ${esc(site.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(site.mapEmbedQuery)}&z=15&output=embed"></iframe></section>`,
});

const notFound = layout({
  file: '404.html', title: `Page not found | ${site.short}`, desc: 'Page not found.',
  body: `<section class="sec notfound"><div class="wrap center"><p class="eyebrow">404</p><h1>This page has moved — <em>or never existed.</em></h1><p class="lead">Let's get you back to something beautiful.</p><a class="btn btn-ink" href="index.html">Go to home ${icon('arrow')}</a></div></section>`,
});

const ld = {
  '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: site.name, legalName: site.legal, slogan: site.tagline,
  url: site.url, logo: `${site.url}/assets/img/savera-logo.png`, image: `${site.url}/assets/img/work/kitchen-kanpur-island.webp`,
  telephone: site.phones[0].number, email: site.email, hasMap: site.mapLink,
  address: { '@type': 'PostalAddress', streetAddress: 'Khasra No. 15, Habibpur, Main Chauganpur Road, Ecotech III', addressLocality: 'Greater Noida', addressRegion: 'Uttar Pradesh', postalCode: '201306', addressCountry: 'IN' },
  areaServed: ['Greater Noida', 'Noida', 'Delhi NCR', 'India'],
  knowsAbout: services.map((s) => s.title),
};
const withLd = (html) => html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n</head>`);

const pages = { 'index.html': withLd(home), 'services.html': servicesPage, 'projects.html': projectsPage, 'about.html': aboutPage, 'contact.html': withLd(contactPage), '404.html': notFound };
for (const [f, html] of Object.entries(pages)) writeFileSync(join(ROOT, f), html);
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'services.html', 'projects.html', 'about.html', 'contact.html'].map((u) => `  <url><loc>${site.url}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
console.log('Built', Object.keys(pages).length, 'pages');
