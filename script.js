/* ---- AMEY MANOJ BHANDARKAR — PORTFOLIO SCRIPTS ---- */
'use strict';

/* ============================================================
   LOADING SCREEN
   ============================================================ */
(function() {
  const screen  = document.getElementById('loading-screen');
  const logEl   = document.getElementById('loader-log');
  const barEl   = document.getElementById('loader-bar');
  const pctEl   = document.getElementById('loader-percent');

  const lines = [
    { text: 'Initializing portfolio system...', cls: 'ok',  delay: 0   },
    { text: 'Loading neural interface....',      cls: 'ok',  delay: 350 },
    { text: 'Establishing secure connection...', cls: 'ok',  delay: 680 },
    { text: 'Scanning cyber perimeter...',       cls: 'ok',  delay: 1020},
    { text: 'Decrypting user data...',           cls: 'ok',  delay: 1340},
    { text: 'System ready.',                     cls: 'ok',  delay: 1650},
  ];

  const percents = [0, 18, 38, 60, 78, 92, 100];

  lines.forEach((line, i) => {
    setTimeout(() => {
      const span = document.createElement('span');
      span.className = `log-line ${line.cls}`;
      span.textContent = line.text;
      logEl.appendChild(span);
      if (logEl.scrollHeight > logEl.clientHeight) logEl.scrollTop = logEl.scrollHeight;
    }, line.delay);
    setTimeout(() => {
      const p = percents[i + 1] || 100;
      barEl.style.width = p + '%';
      pctEl.textContent = p + '%';
    }, line.delay + 100);
  });

  setTimeout(() => {
    screen.classList.add('hidden');
    document.body.style.overflow = '';
    initAll();
  }, 2400);

  document.body.style.overflow = 'hidden';
})();

/* ============================================================
   MAIN INIT
   ============================================================ */
function initAll() {
  initParticles();
  initTyping();
  initScrollProgress();
  initNavbar();
  initMobileNav();
  initRevealObserver();
  initSkillBars();
  initBackToTop();
  initRobotAssistant();
  initHUDClock();
  initSmoothLinks();
}

/* ============================================================
   PARTICLE CANVAS
   ============================================================ */
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles;

  function resize() {
    W = canvas.width  = canvas.offsetWidth  || window.innerWidth;
    H = canvas.height = canvas.offsetHeight || window.innerHeight;
  }

  function createParticles() {
    const count = Math.min(85, Math.floor(W * H / 13000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r:  Math.random() * 1.6 + 0.4,
      o:  Math.random() * 0.45 + 0.15,
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);

    // Connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 140) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,229,255,${(1 - d / 140) * 0.22})`;
          ctx.lineWidth   = 0.6;
          ctx.stroke();
        }
      }
    }

    // Particles
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,229,255,${p.o})`;
      ctx.fill();
    });

    requestAnimationFrame(tick);
  }

  resize();
  createParticles();
  tick();

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resize(); createParticles(); }, 200);
  });
}

/* ============================================================
   TYPING EFFECT
   ============================================================ */
function initTyping() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const texts = [
    'Aspiring Software Developer',
    'Cyber Security Enthusiast',
    'Web Developer',
    'Python Programmer',
    'AI & Robotics Explorer',
  ];

  let textIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = texts[textIdx];
    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 2200);
        return;
      }
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        textIdx = (textIdx + 1) % texts.length;
      }
    }
    setTimeout(type, deleting ? 42 : 80);
  }

  setTimeout(type, 600);
}

/* ============================================================
   SCROLL PROGRESS
   ============================================================ */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;

  function update() {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    bar.style.width = (total > 0 ? (scrollTop / total) * 100 : 0) + '%';
  }

  window.addEventListener('scroll', update, { passive: true });
}

/* ============================================================
   NAVBAR
   ============================================================ */
function initNavbar() {
  const nav   = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-link');
  if (!nav) return;

  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 60);

    // Active link highlighting
    const sections = document.querySelectorAll('section[id]');
    let activeId = '';
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top;
      if (top <= 100) activeId = sec.id;
    });
    links.forEach(link => {
      const href = link.getAttribute('href') || '';
      link.classList.toggle('active', href === '#' + activeId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ============================================================
   MOBILE NAV
   ============================================================ */
function initMobileNav() {
  const toggle  = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-links');
  if (!toggle || !navMenu) return;

  function close() {
    toggle.classList.remove('open');
    navMenu.classList.remove('open');
  }

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  toggle.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle.click();
    }
  });

  navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target) && !navMenu.contains(e.target)) close();
  });
}

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
function initRevealObserver() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  items.forEach(el => observer.observe(el));
}

/* ============================================================
   SKILL BARS
   ============================================================ */
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  fills.forEach(fill => observer.observe(fill));
}

/* ============================================================
   BACK TO TOP
   ============================================================ */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   ROBOT ASSISTANT
   ============================================================ */
function initRobotAssistant() {
  const trigger = document.getElementById('robot-trigger');
  const tooltip = document.getElementById('robot-tooltip');
  if (!trigger || !tooltip) return;

  let open = false;

  trigger.addEventListener('click', e => {
    e.stopPropagation();
    open = !open;
    tooltip.classList.toggle('visible', open);
    tooltip.setAttribute('aria-hidden', String(!open));
  });

  document.addEventListener('click', e => {
    if (!trigger.contains(e.target) && !tooltip.contains(e.target)) {
      open = false;
      tooltip.classList.remove('visible');
      tooltip.setAttribute('aria-hidden', 'true');
    }
  });

  tooltip.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      open = false;
      tooltip.classList.remove('visible');
      tooltip.setAttribute('aria-hidden', 'true');
    });
  });
}

/* ============================================================
   HUD CLOCK
   ============================================================ */
function initHUDClock() {
  const clockEl = document.getElementById('hud-clock');
  if (!clockEl) return;

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    const d = new Date();
    clockEl.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }

  tick();
  setInterval(tick, 1000);
}

/* ============================================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================================ */
function initSmoothLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;
        const top  = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}
