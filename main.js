/* =========================
   INITIALIZATION
========================= */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initTheme();
  initNavScroll();
  initLang();
  initHamburger();
  initNavActive();
  initHomeSearch();
  initDestinations(); // ← جديد
  

});

/* =========================
   CURSOR GLOW
========================= */
function initCursor() {
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;

  let rx = 0;
  let ry = 0;
  let cx = 0;
  let cy = 0;

  document.addEventListener('mousemove', e => {
    rx = e.clientX;
    ry = e.clientY;
  });

  (function loop() {
    cx += (rx - cx) * 0.1;
    cy += (ry - cy) * 0.1;
    glow.style.left = cx + 'px';
    glow.style.top  = cy + 'px';
    requestAnimationFrame(loop);
  })();
}

/* =========================
   DARK / LIGHT MODE
========================= */
function initTheme() {
  const btn  = document.getElementById('themeToggle');
  const moon = btn?.querySelector('.icon-moon');
  const sun  = btn?.querySelector('.icon-sun');
  if (!btn) return;

  const saved = localStorage.getItem('dztour-theme');
  if (saved === 'dark') {
    document.body.classList.add('dark');
    applyTheme(true);
  }

  btn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('dztour-theme', isDark ? 'dark' : 'light');
    applyTheme(isDark);
  });

  function applyTheme(isDark) {
    if (!moon || !sun) return;
    moon.style.display = isDark ? 'none'  : 'block';
    sun.style.display  = isDark ? 'block' : 'none';
  }
}

/* =========================
   NAVBAR SCROLL EFFECT
========================= */
function initNavScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', scrollY > 50);
  }, { passive: true });
}

/* =========================
   LANGUAGE DROPDOWN
========================= */
function initLang() {
  const wrapper  = document.getElementById('langWrapper');
  const btn      = document.getElementById('langBtn');
  const langText = document.getElementById('langText');
  if (!btn) return;

  const map = {
    'Français' : 'FR',
    'English'  : 'EN',
    'العربية'  : 'AR'
  };

  btn.addEventListener('click', e => {
    e.stopPropagation();
    wrapper.classList.toggle('open');
  });

  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.lang-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');

      const found = Object.keys(map).find(k => opt.textContent.includes(k));
      if (langText && found) langText.textContent = map[found];

      wrapper.classList.remove('open');
    });
  });

  document.addEventListener('click', () => wrapper?.classList.remove('open'));
}

/* =========================
   MOBILE HAMBURGER
========================= */
function initHamburger() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');

    const spans = btn.querySelectorAll('span');
    const open  = menu.classList.contains('open');

    spans[0].style.transform = open ? 'translateY(7px) rotate(45deg)'   : '';
    spans[1].style.opacity   = open ? '0' : '1';
    spans[2].style.transform = open ? 'translateY(-7px) rotate(-45deg)' : '';
  });
}

/* =========================
   ACTIVE NAV LINK
========================= */
function initNavActive() {
  document.querySelectorAll('.nav-link, .mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
} function initHomeSearch() {
  const input = document.getElementById('homeSearchInput');
  const btn = document.getElementById('homeSearchBtn');
  if (!input || !btn) return;

  function runSearch() {
    const value = input.value.trim().toLowerCase();
    if (!value) return;

    const cards = document.querySelectorAll(
      '.dest-card, .hotel-card, .hcard'
    );

    let found = null;

    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (!found && text.includes(value)) {
        found = card;
      }
    });

    if (found) {
      found.scrollIntoView({ behavior: 'smooth', block: 'center' });
      found.style.outline = '2px solid #f59e0b';
      found.style.outlineOffset = '4px';

      setTimeout(() => {
        found.style.outline = '';
        found.style.outlineOffset = '';
      }, 2000);
    } else {
      alert('Aucun résultat trouvé');
    }
  }

  btn.addEventListener('click', runSearch);

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      runSearch();
    }
  });
}
 

/* =========================
   HERO PARALLAX
========================= */
window.addEventListener('scroll', () => {
  const bg = document.getElementById('heroBg');
  if (!bg) return;

  bg.style.transform = scale(1.06) translateY(${scrollY * 0.12}px);
}, { passive: true });

/* =========================
   DESTINATIONS ANIMATION
========================= */
function initDestinations() {
  const cards = document.querySelectorAll('.dest-card');
  if (!cards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(32px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  }); 
  /* =========================
   HÔTELS ANIMATION
========================= */
function initHotels() {
  const cards = document.querySelectorAll('.hotel-card');
  if (!cards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(32px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });
}