// ============================================================
//  DZ Tour — Favorites System (favorites.js)
// ============================================================
(function () {

  const style = document.createElement('style');
  style.textContent = `
    .dcard-heart {
      position: absolute; top: 10px; right: 10px;
      width: 32px; height: 32px; border-radius: 50%;
      background: rgba(255,255,255,0.18); backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.25);
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; transition: all 0.25s; z-index: 5; color: white;
    }
    .dcard-heart:hover { background: rgba(255,255,255,0.32); transform: scale(1.12); }
    .dcard-heart.active { background: #ef4444; border-color: #ef4444; }
    .dcard-heart.active svg { fill: white; stroke: white; }
    .dcard-heart svg { transition: all 0.2s; }

    .fav-badge {
      position: absolute; top: -4px; right: -4px;
      width: 16px; height: 16px; border-radius: 50%;
      background: #ef4444; color: white; font-size: 9px; font-weight: 700;
      display: flex; align-items: center; justify-content: center;
      font-family: 'DM Sans', sans-serif;
      border: 1.5px solid var(--bg, #f8f7f4);
    }
    .icon-btn { position: relative; }

    #favDrawer {
      position: fixed; top: 0; right: -420px; width: 400px; height: 100%;
      background: var(--surface, #fff); backdrop-filter: blur(20px);
      border-left: 1px solid var(--border, rgba(0,0,0,0.08));
      z-index: 9998; transition: right 0.35s cubic-bezier(.4,0,.2,1);
      display: flex; flex-direction: column;
      box-shadow: -8px 0 48px rgba(0,0,0,0.14);
    }
    #favDrawer.open { right: 0; }
    #favBackdrop {
      position: fixed; inset: 0; background: rgba(5,10,25,0.45);
      backdrop-filter: blur(3px); z-index: 9997;
      opacity: 0; pointer-events: none; transition: opacity 0.3s;
    }
    #favBackdrop.open { opacity: 1; pointer-events: all; }

    .fav-drawer-head {
      padding: 22px 20px 16px;
      border-bottom: 1px solid var(--sep, rgba(0,0,0,0.07));
      display: flex; align-items: center; justify-content: space-between; flex-shrink: 0;
    }
    .fav-drawer-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 22px; font-weight: 700; color: var(--text, #0f172a);
      display: flex; align-items: center; gap: 9px;
    }
    .fav-drawer-title span {
      font-size: 12px; font-weight: 600; font-family: 'DM Sans', sans-serif;
      background: rgba(239,68,68,0.12); color: #ef4444;
      padding: 2px 8px; border-radius: 20px;
    }
    .fav-close-btn {
      width: 34px; height: 34px; border-radius: 50%;
      border: 1.5px solid var(--sep); background: transparent;
      cursor: pointer; color: var(--text);
      display: flex; align-items: center; justify-content: center;
      font-size: 18px; transition: all 0.2s;
    }
    .fav-close-btn:hover { background: #fee2e2; border-color: #fca5a5; color: #ef4444; }

    .fav-list {
      flex: 1; overflow-y: auto; padding: 14px 16px;
      display: flex; flex-direction: column; gap: 10px;
    }
    .fav-list::-webkit-scrollbar { width: 4px; }
    .fav-list::-webkit-scrollbar-thumb { background: var(--sep); border-radius: 2px; }

    .fav-section-label {
      font-size: 10px; font-weight: 700; letter-spacing: 2px;
      text-transform: uppercase; color: var(--text-2, #64748b);
      padding: 6px 4px 4px; margin-top: 4px;
    }

    .fav-empty {
      flex: 1; display: flex; flex-direction: column;
      align-items: center; justify-content: center; gap: 12px;
      color: var(--text-2); text-align: center; padding: 40px 20px;
    }
    .fav-empty svg { opacity: 0.25; }
    .fav-empty p { font-size: 14px; line-height: 1.6; }

    .fav-item {
      display: flex; align-items: center; gap: 12px;
      padding: 10px 12px; border-radius: 14px;
      border: 1px solid var(--sep, rgba(0,0,0,0.07));
      background: var(--bg, #f8f7f4);
      transition: all 0.22s; cursor: pointer;
    }
    .fav-item:hover { border-color: rgba(245,158,11,0.3); background: rgba(245,158,11,0.04); }
    .fav-item-img {
      width: 56px; height: 56px; border-radius: 10px;
      object-fit: cover; flex-shrink: 0; background: #1a1a2e;
    }
    .fav-item-info { flex: 1; min-width: 0; }
    .fav-item-name {
      font-size: 14px; font-weight: 600; color: var(--text);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .fav-item-city { font-size: 12px; color: var(--text-2); margin-top: 2px; }
    .fav-item-type {
      font-size: 10px; color: var(--gold-dark, #d97706);
      background: rgba(245,158,11,0.1); border-radius: 20px;
      padding: 1px 7px; display: inline-block; margin-top: 3px; font-weight: 600;
    }
    .fav-remove {
      width: 28px; height: 28px; border-radius: 50%; border: none;
      background: transparent; cursor: pointer; color: #94a3b8;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0; transition: all 0.2s;
    }
    .fav-remove:hover { background: #fee2e2; color: #ef4444; }

    .fav-drawer-foot {
      padding: 14px 16px;
      border-top: 1px solid var(--sep, rgba(0,0,0,0.07)); flex-shrink: 0;
    }
    .fav-see-all {
      display: block; width: 100%; text-align: center;
      padding: 11px; border-radius: 12px;
      background: linear-gradient(135deg,#f59e0b,#d97706);
      color: white; font-size: 14px; font-weight: 700;
      font-family: 'DM Sans', sans-serif;
      border: none; cursor: pointer; transition: all 0.22s; text-decoration: none;
    }
    .fav-see-all:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(245,158,11,0.38); }

    @keyframes heartPop {
      0%{transform:scale(1)} 40%{transform:scale(1.35)} 70%{transform:scale(0.9)} 100%{transform:scale(1)}
    }
    .heart-pop { animation: heartPop 0.4s ease; }

    @media(max-width:480px){ #favDrawer { width: 100%; right: -100%; } }
  `;
  document.head.appendChild(style);

  // ── Storage ───────────────────────────────────────────────
  function getFavs() {
    try { return JSON.parse(localStorage.getItem('dztour_favs') || '[]'); } catch { return []; }
  }
  function saveFavs(f) { localStorage.setItem('dztour_favs', JSON.stringify(f)); }
  function isFav(name) { return getFavs().some(f => f.name === name); }

  function toggleFav(item) {
    let favs = getFavs();
    const idx = favs.findIndex(f => f.name === item.name);
    if (idx >= 0) { favs.splice(idx, 1); }
    else { favs.push(item); }
    saveFavs(favs);
    return idx < 0;
  }

  // ── Drawer HTML ───────────────────────────────────────────
  const backdrop = document.createElement('div');
  backdrop.id = 'favBackdrop';
  document.body.appendChild(backdrop);

  const drawer = document.createElement('div');
  drawer.id = 'favDrawer';
  drawer.innerHTML = `
    <div class="fav-drawer-head">
      <div class="fav-drawer-title">❤️ Mes Favoris <span id="favCount">0</span></div>
      <button class="fav-close-btn" id="favCloseBtn">✕</button>
    </div>
    <div class="fav-list" id="favList"></div>
    <div class="fav-drawer-foot">
      <a href="favorites.html" class="fav-see-all">Voir tous mes favoris</a>
    </div>
  `;
  document.body.appendChild(drawer);

  function openDrawer() {
    renderDrawer();
    drawer.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.getElementById('favCloseBtn').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  // ── Render Drawer ─────────────────────────────────────────
  function renderDrawer() {
    const favs = getFavs();
    const list = document.getElementById('favList');
    document.getElementById('favCount').textContent = favs.length;
    list.innerHTML = '';

    if (!favs.length) {
      list.innerHTML = `
        <div class="fav-empty">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <p>Aucun favori pour l'instant.<br>Cliquez sur ❤️ pour ajouter.</p>
        </div>`;
      return;
    }

    // فصل destinations و hotels
    const dests  = favs.filter(f => !f.type || f.type === 'destination');
    const hotels = favs.filter(f => f.type === 'hotel');

    function makeItem(f) {
      const el = document.createElement('div');
      el.className = 'fav-item';
      el.innerHTML = `
        <img class="fav-item-img" src="${f.img || 'images/placeholder.jpg'}" alt="${f.name}" onerror="this.src='images/placeholder.jpg'"/>
        <div class="fav-item-info">
          <div class="fav-item-name">${f.name}</div>
          <div class="fav-item-city">📍 ${f.city}</div>
          ${f.type === 'hotel' ? '<span class="fav-item-type">🏨 Hôtel</span>' : ''}
        </div>
        <button class="fav-remove" data-name="${f.name}" title="Retirer">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      `;
      el.querySelector('.fav-remove').addEventListener('click', e => {
        e.stopPropagation();
        const name = e.currentTarget.dataset.name;
        saveFavs(getFavs().filter(x => x.name !== name));
        renderDrawer();
        updateBadge();
        updateCardHearts();
        syncHotelHearts();
      });
      list.appendChild(el);
    }

    if (dests.length) {
      if (hotels.length) {
        const lbl = document.createElement('div');
        lbl.className = 'fav-section-label';
        lbl.textContent = 'Destinations';
        list.appendChild(lbl);
      }
      dests.forEach(makeItem);
    }

    if (hotels.length) {
      const lbl = document.createElement('div');
      lbl.className = 'fav-section-label';
      lbl.textContent = 'Hôtels';
      list.appendChild(lbl);
      hotels.forEach(makeItem);
    }
  }

  // ── Badge ─────────────────────────────────────────────────
  function updateBadge() {
    const count = getFavs().length;
    document.querySelectorAll('.fav-badge').forEach(b => b.remove());
    if (count > 0) {
      document.querySelectorAll('.fav-btn').forEach(btn => {
        const badge = document.createElement('div');
        badge.className = 'fav-badge';
        badge.textContent = count > 9 ? '9+' : count;
        btn.appendChild(badge);
      });
    }
  }

  // ── Navbar button ─────────────────────────────────────────
  document.querySelectorAll('.fav-btn').forEach(btn => {
    btn.addEventListener('click', openDrawer);
  });

  // ── Destinations: heart buttons (.dcard) ──────────────────
  function initCardHearts() {
    document.querySelectorAll('.dcard').forEach(card => {
      if (card.querySelector('.dcard-heart')) return;
      const name = card.dataset.name;
      const city = card.dataset.city;
      const img  = card.querySelector('img')?.src || '';
      if (!name) return;

      const btn = document.createElement('button');
      btn.className = 'dcard-heart' + (isFav(name) ? ' active' : '');
      btn.setAttribute('aria-label', 'Ajouter aux favoris');
      btn.innerHTML = heartSVG(isFav(name));

      btn.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        const added = toggleFav({ name, city, img, type: 'destination' });
        btn.classList.toggle('active', added);
        btn.innerHTML = heartSVG(added);
        btn.classList.add('heart-pop');
        setTimeout(() => btn.classList.remove('heart-pop'), 400);
        updateBadge();
      });
      card.appendChild(btn);
    });
  }

  function updateCardHearts() {
    document.querySelectorAll('.dcard').forEach(card => {
      const name = card.dataset.name;
      const btn  = card.querySelector('.dcard-heart');
      if (!btn || !name) return;
      const active = isFav(name);
      btn.classList.toggle('active', active);
      btn.innerHTML = heartSVG(active);
    });
  }

  // ── Hotels: heart buttons (.hcard-fav) ───────────────────
  function initHotelHearts() {
    document.querySelectorAll('.hcard').forEach(card => {
      const name = card.dataset.name;
      const city = card.dataset.city;
const img = card.dataset.img || card.querySelector('.hcard-img')?.getAttribute('src') || '';      const btn  = card.querySelector('.hcard-fav');
      if (!btn || !name) return;

      // حالة مبدئية
      const active = isFav(name);
      btn.classList.toggle('active', active);
      syncFavIcon(btn, active);

      // منع التكرار
      if (btn.dataset.favInit) return;
      btn.dataset.favInit = '1';

      btn.addEventListener('click', e => {
        e.stopPropagation();
        const added = toggleFav({ name, city, img, type: 'hotel' });
        btn.classList.toggle('active', added);
        syncFavIcon(btn, added);
        updateBadge();
      });
    });
  }

  function syncHotelHearts() {
    document.querySelectorAll('.hcard').forEach(card => {
      const name = card.dataset.name;
      const btn  = card.querySelector('.hcard-fav');
      if (!btn || !name) return;
      const active = isFav(name);
      btn.classList.toggle('active', active);
      syncFavIcon(btn, active);
    });
  }

  function syncFavIcon(btn, active) {
    const svg = btn.querySelector('svg');
    if (!svg) return;
    svg.setAttribute('fill', active ? '#ef4444' : 'none');
    svg.setAttribute('stroke', active ? '#ef4444' : 'currentColor');
  }

  function heartSVG(filled) {
    return `<svg width="14" height="14" viewBox="0 0 24 24" fill="${filled ? 'white' : 'none'}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
  }

  // ── Observer ──────────────────────────────────────────────
  const observer = new MutationObserver(() => {
    initCardHearts();
    initHotelHearts();
  });
  observer.observe(document.body, { childList: true, subtree: true });

  // ── Init ─────────────────────────────────────────────────
  initCardHearts();
  initHotelHearts();
  updateBadge();

  // expose updateBadge globally for hotels.html inline script
  window.updateBadge = updateBadge;

})();