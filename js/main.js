/* ============================================================
   Prashant Shravan Ujjainkar — Interactive Portfolio Logic
   Powered by GSAP + ScrollTrigger + Vanilla ES6+
   ============================================================ */

(function () {
  'use strict';

  /* ---------------- Data (100% from PDF Resume) ---------------- */
  const ROLE_TITLES = [
    'Web Developer (PHP & Laravel)',
    'GIS & OpenLayers Specialist',
    'WordPress Theme & Plugin Architect',
    'React.js & Next.js Developer',
    'Spatial Dashboard Engineer'
  ];

  const MARQUEE_ITEMS = [
    'React.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS',
    'Bootstrap', 'jQuery', 'Node.js', 'Express.js', 'PHP', 'Laravel',
    'MySQL', 'PostgreSQL', 'OpenLayers', 'ArcGIS JS API', 'GeoServer',
    'QGIS', 'WordPress', 'REST APIs', 'CRM Integration', 'SEO Optimization'
  ];

  const SKILL_CATEGORIES = [
    {
      id: 'frontend',
      filter: 'frontend',
      title: 'Front-End Technologies',
      accent: 'cyan',
      badge: '09',
      items: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'jQuery']
    },
    {
      id: 'backend',
      filter: 'backend',
      title: 'Back-End Technologies',
      accent: 'emerald',
      badge: '04',
      items: ['Node.js', 'Express.js', 'PHP', 'Laravel']
    },
    {
      id: 'database',
      filter: 'database',
      title: 'Database',
      accent: 'violet',
      badge: '02',
      items: ['MySQL', 'PostGreSQL']
    },
    {
      id: 'gis',
      filter: 'gis',
      title: 'GIS Technologies',
      accent: 'lime',
      badge: '04',
      items: ['OpenLayers', 'ArcGIS JavaScript API', 'GeoServer', 'QGIS']
    },
    {
      id: 'cms',
      filter: 'cms-tools',
      title: 'CMS',
      accent: 'cyan',
      badge: '01',
      items: ['WordPress']
    },
    {
      id: 'tools',
      filter: 'cms-tools',
      title: 'Tools',
      accent: 'emerald',
      badge: '02',
      items: ['NetBeans', 'Visual Studio Code']
    },
    {
      id: 'software',
      filter: 'other',
      title: 'Software Knowledge',
      accent: 'violet',
      badge: '02',
      items: ['Microsoft Office', 'Adobe-Photoshop']
    },
    {
      id: 'os',
      filter: 'other',
      title: 'Operating System',
      accent: 'lime',
      badge: '01',
      items: ['Windows']
    },
    {
      id: 'other',
      filter: 'other',
      title: 'Other',
      accent: 'cyan',
      badge: '04',
      items: ['REST APIs', 'Responsive Design', 'SEO Optimization', 'CRM Integration']
    }
  ];

  const ACCENT_MAP = {
    cyan: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/25',
    emerald: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/25',
    violet: 'text-violet-400 bg-violet-400/10 border-violet-400/25',
    lime: 'text-lime-400 bg-lime-400/10 border-lime-400/25'
  };

  const PORTAL_DATA = {
    healthgis: {
      badge: 'MRSAC · HealthGIS',
      coord: '19.7515° N, 75.7139° E',
      title: 'HealthGIS Portal',
      desc: 'GIS-based web portal built using ArcGIS JavaScript API and OpenLayers to deliver seamless spatial data visualization, dynamic querying, and interactive healthcare mapping for stakeholders.',
      tags: ['OpenLayers', 'ArcGIS JS API', 'GeoServer', 'PostGIS', 'WMS/WFS']
    },
    hydrology: {
      badge: 'MRSAC · Water Resources',
      coord: '20.5937° N, 78.9629° E',
      title: 'National Hydrology Project',
      desc: 'Geospatial monitoring dashboards and portals engineered with optimized CQL filters, SLD layer styling, and real-time updates for large hydrological datasets.',
      tags: ['GeoServer', 'CQL Filters', 'SLD Styling', 'Dashboards', 'PHP']
    },
    gatishakti: {
      badge: 'MRSAC · Infrastructure',
      coord: '18.5204° N, 73.8567° E',
      title: 'GatishaktiGIS',
      desc: 'Feature-layer-based spatial intelligence portal unifying shapefiles stored in PostGIS into high-performance WMS & WFS map services supporting critical decision-making.',
      tags: ['PostGIS', 'Shapefiles', 'WFS Vectors', 'Feature Layers', 'jQuery']
    },
    base: {
      badge: 'Home Base · Maharashtra',
      coord: '21.2557° N, 77.5150° E',
      title: 'Paratwada, Amravati',
      desc: 'Govardhan Vihar Kandli, Paratwada, Dist: Amravati, Tq: Achalpur - 444805, Maharashtra. Available for modern web development, WordPress, Laravel, and GIS collaborations.',
      tags: ['Amravati Univ. CS', '6+ Yrs Experience', 'Open to Connect']
    },
    mrsac: {
      badge: 'Employer · Dec 2021 – Apr 2023',
      coord: '21.1458° N, 79.0882° E',
      title: 'MRSAC Assistant Programmer',
      desc: 'Maharashtra Remote Sensing Application Center — led development, support, and enhancement of multiple spatial portals, dashboards, and websites.',
      tags: ['HTML/CSS', 'Bootstrap', 'JavaScript', 'OpenLayers', 'GeoServer']
    }
  };

  const COMMAND_ACTIONS = [
    { label: 'Go to Hero / Top', hint: '#home', action: () => scrollToSection('#home') },
    { label: 'Professional Summary & Personal Details', hint: '#about', action: () => scrollToSection('#about') },
    { label: 'Interactive GIS Spatial Explorer', hint: '#gis', action: () => scrollToSection('#gis') },
    { label: 'Technical Skills Matrix', hint: '#skills', action: () => scrollToSection('#skills') },
    { label: 'Professional Profile (4 Roles)', hint: '#experience', action: () => scrollToSection('#experience') },
    { label: 'Education (CS Degree & Diploma)', hint: '#education', action: () => scrollToSection('#education') },
    { label: 'Contact & Inquiry Form', hint: '#contact', action: () => scrollToSection('#contact') },
    { label: 'Copy Email (psujjainkar@gmail.com)', hint: 'Action', action: () => copyText('psujjainkar@gmail.com', 'Email address') },
    { label: 'Copy Mobile (9730386742)', hint: 'Action', action: () => copyText('9730386742', 'Mobile number') },
    { label: 'Toggle Light / Dark Theme', hint: 'Action', action: () => toggleTheme() },
    { label: 'Print / Save Resume as PDF', hint: 'Action', action: () => window.print() }
  ];

  /* ---------------- Helpers ---------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function showToast(msg) {
    const toast = $('#toast');
    const text = $('#toast-message');
    if (!toast || !text) return;
    text.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('show'), 2500);
  }

  function copyText(value, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(() => showToast(`${label} copied!`));
    } else {
      const ta = document.createElement('textarea');
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(`${label} copied!`);
    }
  }

  function scrollToSection(id) {
    const el = $(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------------- Footer Year ---------------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- Theme Toggle ---------------- */
  const themeBtn = $('#theme-toggle');
  const iconSun = $('#icon-sun');
  const iconMoon = $('#icon-moon');

  function applyTheme(isLight) {
    document.documentElement.classList.toggle('light', isLight);
    if (iconSun && iconMoon) {
      iconSun.classList.toggle('hidden', !isLight);
      iconMoon.classList.toggle('hidden', isLight);
    }
  }

  function toggleTheme() {
    const nextLight = !document.documentElement.classList.contains('light');
    applyTheme(nextLight);
    localStorage.setItem('pu-theme', nextLight ? 'light' : 'dark');
    showToast(nextLight ? 'Light theme enabled' : 'Dark theme enabled');
  }

  applyTheme(localStorage.getItem('pu-theme') === 'light');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  /* ---------------- Mobile Menu ---------------- */
  const mobileBtn = $('#mobile-menu-btn');
  const mobileMenu = $('#mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    $$('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
  }

  /* ---------------- Print Button ---------------- */
  const printBtn = $('#print-resume-btn');
  if (printBtn) printBtn.addEventListener('click', () => window.print());

  /* ---------------- Copy Chips ---------------- */
  $$('.copy-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(btn.dataset.copy, btn.dataset.label || 'Value');
    });
  });

  /* ---------------- Tech Marquee ---------------- */
  const marqueeTrack = $('#tech-marquee');
  if (marqueeTrack) {
    const fullList = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
    marqueeTrack.innerHTML = fullList
      .map(
        (item) =>
          `<span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-theme bg-white/[0.03] whitespace-nowrap"><span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>${item}</span>`
      )
      .join('');
  }

  /* ---------------- Render Skills Grid ---------------- */
  const skillsGrid = $('#skills-grid');
  const skillsEmpty = $('#skills-empty');
  const skillSearch = $('#skill-search');
  let activeFilter = 'all';

  function renderSkills() {
    if (!skillsGrid) return;
    const query = (skillSearch?.value || '').trim().toLowerCase();

    const matched = SKILL_CATEGORIES.filter((cat) => {
      const catMatch = activeFilter === 'all' || cat.filter === activeFilter;
      if (!catMatch) return false;
      if (!query) return true;
      return (
        cat.title.toLowerCase().includes(query) ||
        cat.items.some((s) => s.toLowerCase().includes(query))
      );
    });

    if (matched.length === 0) {
      skillsGrid.innerHTML = '';
      skillsEmpty?.classList.remove('hidden');
      return;
    }

    skillsEmpty?.classList.add('hidden');
    skillsGrid.innerHTML = matched
      .map((cat) => {
        const badgeStyle = ACCENT_MAP[cat.accent] || ACCENT_MAP.cyan;
        const pills = cat.items
          .map((item) => {
            const isHit = query && item.toLowerCase().includes(query);
            return `<span class="px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
              isHit
                ? 'bg-cyan-400/20 border-cyan-400 text-theme'
                : 'bg-white/[0.035] border-theme text-theme hover:border-cyan-400/40'
            }">${item}</span>`;
          })
          .join('');
        return `
          <div class="skill-card bento-card rounded-3xl p-5 sm:p-6 flex flex-col gap-4">
            <div class="flex items-center justify-between gap-2">
              <h3 class="font-display font-bold text-base sm:text-lg text-theme">${cat.title}</h3>
              <span class="font-mono-tech text-[11px] px-2 py-0.5 rounded-lg border ${badgeStyle}">${cat.badge}</span>
            </div>
            <div class="flex flex-wrap gap-2">${pills}</div>
          </div>`;
      })
      .join('');

    bindSpotlightCards();

    if (window.gsap) {
      gsap.fromTo(
        '.skill-card',
        { opacity: 0, y: 18, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out', clearProps: 'transform' }
      );
    }
  }

  renderSkills();

  $$('#skill-filters .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#skill-filters .filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderSkills();
    });
  });

  if (skillSearch) {
    skillSearch.addEventListener('input', renderSkills);
  }

  /* ---------------- Spotlight Hover Effect ---------------- */
  function bindSpotlightCards() {
    $$('.bento-card').forEach((card) => {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = '1';
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }
  bindSpotlightCards();

  /* ---------------- Role Typing Effect ---------------- */
  const typedEl = $('#typed-role');
  if (typedEl) {
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tickType() {
      const current = ROLE_TITLES[roleIdx];
      if (!deleting) {
        charIdx++;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tickType, 1800);
          return;
        }
        setTimeout(tickType, 55);
      } else {
        charIdx--;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % ROLE_TITLES.length;
          setTimeout(tickType, 320);
          return;
        }
        setTimeout(tickType, 30);
      }
    }
    tickType();
  }

  /* ---------------- Experience Accordions ---------------- */
  function setAccordionState(card, open) {
    const body = $('.accordion-body', card);
    const icon = $('.accordion-icon', card);
    if (!body) return;
    if (open) {
      body.style.maxHeight = body.scrollHeight + 40 + 'px';
      body.style.opacity = '1';
      body.dataset.open = '1';
      if (icon) icon.style.transform = 'rotate(0deg)';
    } else {
      body.style.maxHeight = '0px';
      body.style.opacity = '0';
      body.dataset.open = '0';
      if (icon) icon.style.transform = 'rotate(-90deg)';
    }
  }

  const expCards = $$('.exp-card');
  // Open all initially so all resume details are immediately visible
  expCards.forEach((card) => {
    const body = $('.accordion-body', card);
    if (body) body.dataset.open = '1';
    const toggle = $('.accordion-toggle', card);
    if (toggle) {
      toggle.addEventListener('click', () => {
        const isOpen = body.dataset.open === '1';
        setAccordionState(card, !isOpen);
      });
    }
  });

  window.addEventListener('resize', () => {
    expCards.forEach((card) => {
      const body = $('.accordion-body', card);
      if (body && body.dataset.open === '1') {
        body.style.maxHeight = body.scrollHeight + 40 + 'px';
      }
    });
  });

  $('#expand-all-btn')?.addEventListener('click', () => {
    expCards.forEach((c) => setAccordionState(c, true));
  });
  $('#collapse-all-btn')?.addEventListener('click', () => {
    expCards.forEach((c) => setAccordionState(c, false));
  });

  /* ---------------- Interactive GIS Portal Explorer ---------------- */
  const gisSvg = $('#gis-svg');
  const gisCoords = $('#gis-coords');

  if (gisSvg && gisCoords) {
    gisSvg.addEventListener('mousemove', (e) => {
      const rect = gisSvg.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const lat = (22.2 - ny * 4.5).toFixed(4);
      const lon = (72.8 + nx * 8.2).toFixed(4);
      gisCoords.textContent = `LAT ${lat} · LON ${lon}`;
    });
  }

  $$('.gis-layer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      const layer = $(`#layer-${btn.dataset.layer}`);
      if (!layer) return;
      const on = btn.classList.contains('active');
      if (btn.dataset.layer === 'cql') {
        layer.style.opacity = on ? '1' : '0';
      } else {
        layer.style.transition = 'opacity 0.3s ease';
        layer.style.opacity = on ? '0.9' : '0.06';
      }
    });
  });

  function selectPortal(key) {
    const info = PORTAL_DATA[key];
    if (!info) return;
    $('#portal-badge').textContent = info.badge;
    $('#portal-coord').textContent = info.coord;
    $('#portal-title').textContent = info.title;
    $('#portal-desc').textContent = info.desc;
    $('#portal-tags').innerHTML = info.tags
      .map(
        (t) =>
          `<span class="px-2.5 py-1 rounded-lg bg-white/5 border border-theme text-[11px] font-mono-tech text-theme">${t}</span>`
      )
      .join('');

    $$('.portal-quick-btn').forEach((b) => {
      const active = b.dataset.portalBtn === key;
      b.className = active
        ? 'portal-quick-btn text-xs font-medium py-2 rounded-xl border border-cyan-400/50 bg-cyan-400/10 text-theme'
        : 'portal-quick-btn text-xs font-medium py-2 rounded-xl border border-theme text-muted-theme hover:text-theme';
    });

    if (window.gsap) {
      gsap.fromTo('#portal-inspector > div:first-child', { opacity: 0.3, y: 8 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
    }
  }

  $$('.map-pin').forEach((pin) => {
    pin.addEventListener('click', () => selectPortal(pin.dataset.portal));
  });
  $$('.portal-quick-btn').forEach((btn) => {
    btn.addEventListener('click', () => selectPortal(btn.dataset.portalBtn));
  });

  /* ---------------- Scroll Progress & Active Nav Scroll Spy ---------------- */
  const scrollBar = $('#scroll-progress');
  const navLinks = $$('.nav-link');
  const sections = ['about', 'gis', 'skills', 'experience', 'education', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  window.addEventListener(
    'scroll',
    () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      if (scrollBar) scrollBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

      let currentId = '';
      sections.forEach((sec) => {
        if (window.scrollY + 180 >= sec.offsetTop) currentId = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
    },
    { passive: true }
  );

  /* ---------------- Contact Form (mailto launcher) ---------------- */
  const contactForm = $('#contact-form');
  const formFeedback = $('#form-feedback');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#sender-name').value.trim();
      const email = $('#sender-email').value.trim();
      const subject = $('#sender-subject').value.trim();
      const message = $('#sender-message').value.trim();

      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailto = `mailto:psujjainkar@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;

      if (formFeedback) {
        formFeedback.textContent = 'Opening your email app with message ready!';
      }
      showToast('Draft ready in your email client');
    });
  }

  /* ---------------- Command Palette (Ctrl+K) ---------------- */
  const cmdPalette = $('#command-palette');
  const cmdInput = $('#cmd-input');
  const cmdList = $('#cmd-list');
  const cmdOpenBtn = $('#cmd-open-btn');
  const cmdCloseBtn = $('#cmd-close-btn');

  function renderCommands(filter = '') {
    if (!cmdList) return;
    const q = filter.trim().toLowerCase();
    const list = COMMAND_ACTIONS.filter((a) => !q || a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q));
    cmdList.innerHTML = list
      .map(
        (item, idx) => `
        <li>
          <button type="button" data-cmd-idx="${idx}"
            class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-theme hover:bg-cyan-400/15 transition-colors">
            <span>${item.label}</span>
            <span class="font-mono-tech text-[10px] text-subtle-theme">${item.hint}</span>
          </button>
        </li>`
      )
      .join('');

    $$('[data-cmd-idx]', cmdList).forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = list[Number(btn.dataset.cmdIdx)];
        closePalette();
        if (chosen) chosen.action();
      });
    });
  }

  function openPalette() {
    if (!cmdPalette) return;
    cmdPalette.classList.remove('hidden');
    cmdPalette.classList.add('flex');
    if (cmdInput) {
      cmdInput.value = '';
      renderCommands('');
      setTimeout(() => cmdInput.focus(), 50);
    }
  }

  function closePalette() {
    if (!cmdPalette) return;
    cmdPalette.classList.add('hidden');
    cmdPalette.classList.remove('flex');
  }

  cmdOpenBtn?.addEventListener('click', openPalette);
  cmdCloseBtn?.addEventListener('click', closePalette);
  cmdPalette?.addEventListener('click', (e) => {
    if (e.target === cmdPalette) closePalette();
  });
  cmdInput?.addEventListener('input', () => renderCommands(cmdInput.value));

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdPalette?.classList.contains('hidden')) openPalette();
      else closePalette();
    } else if (e.key === 'Escape') {
      closePalette();
    }
  });

  /* ---------------- Custom Magnetic Cursor ---------------- */
  const cDot = $('.cursor-dot');
  const cRing = $('.cursor-ring');
  if (cDot && cRing && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      cDot.style.left = `${mx}px`;
      cDot.style.top = `${my}px`;
    });

    function animateCursor() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      cRing.style.left = `${rx}px`;
      cRing.style.top = `${ry}px`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('a, button, .map-pin, input, textarea')) {
        cRing.classList.add('is-hovering');
      } else {
        cRing.classList.remove('is-hovering');
      }
    });
  }

  /* ---------------- Magnetic Buttons ---------------- */
  $$('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });

  /* ---------------- GSAP Animations & Preloader ---------------- */
  function initAnimations() {
    if (!window.gsap) return;
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    // Subtle floating badges
    gsap.to('.hero-float', {
      y: -10,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
    gsap.to('.hero-float-alt', {
      y: 9,
      duration: 3.3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Ambient blob drift
    gsap.to('.blob-1', { x: 60, y: 40, duration: 12, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.blob-2', { x: -50, y: 60, duration: 14, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.blob-3', { x: 40, y: -45, duration: 11, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    // Hero entrance timeline
    const tl = gsap.timeline();
    tl.from('.hero-stagger', {
      y: 26,
      opacity: 0,
      duration: 0.72,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform'
    }).from(
      '.hero-portrait',
      {
        scale: 0.92,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform'
      },
      '-=0.55'
    );

    // Scroll-triggered reveals
    $$('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      });
    });

    // Animated counters
    $$('.counter').forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true
        },
        onUpdate: () => {
          el.textContent = Math.round(obj.val);
        }
      });
    });
  }

  // Smooth fast preloader
  const preloader = $('#preloader');
  const loaderFill = $('.loader-bar-fill');
  const loaderPct = $('#loader-percent');

  if (preloader && window.gsap) {
    const progress = { p: 0 };
    gsap.to(progress, {
      p: 100,
      duration: 0.95,
      ease: 'power2.inOut',
      onUpdate: () => {
        const v = Math.round(progress.p);
        if (loaderFill) loaderFill.style.width = `${v}%`;
        if (loaderPct) loaderPct.textContent = `${v}%`;
      },
      onComplete: () => {
        gsap.to(preloader, {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.out',
          onComplete: () => {
            preloader.style.display = 'none';
            initAnimations();
          }
        });
      }
    });
  } else {
    if (preloader) preloader.style.display = 'none';
    initAnimations();
  }
})();
