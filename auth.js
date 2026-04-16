// ============================================================
//  DZ Tour — Auth System (auth.js)
//  يُضاف في كل صفحة قبل </body>
// ============================================================

(function () {

  // ── 1. CSS ──────────────────────────────────────────────
  const style = document.createElement('style');
  style.textContent = `
    /* ===== OVERLAY ===== */
    #authOverlay {
      position: fixed; inset: 0; z-index: 9999;
      background: rgba(5,10,25,0.72);
      backdrop-filter: blur(6px);
      display: flex; align-items: center; justify-content: center;
      opacity: 0; pointer-events: none;
      transition: opacity 0.3s cubic-bezier(.4,0,.2,1);
    }
    #authOverlay.visible { opacity: 1; pointer-events: all; }

    /* ===== MODAL ===== */
    .auth-modal {
      background: var(--surface, #fff);
      border: 1px solid var(--border, rgba(255,255,255,0.45));
      border-radius: 24px;
      padding: 40px 36px 32px;
      width: 100%; max-width: 420px;
      box-shadow: 0 32px 80px rgba(0,0,0,0.22);
      position: relative;
      transform: translateY(22px) scale(0.97);
      transition: transform 0.32s cubic-bezier(.4,0,.2,1);
    }
    #authOverlay.visible .auth-modal { transform: translateY(0) scale(1); }

    .auth-close {
      position: absolute; top: 16px; right: 16px;
      width: 34px; height: 34px; border-radius: 50%;
      border: 1.5px solid var(--sep, rgba(0,0,0,0.08));
      background: transparent; cursor: pointer; color: var(--text, #0f172a);
      display: flex; align-items: center; justify-content: center;
      transition: all 0.2s; font-size: 18px; line-height: 1;
    }
    .auth-close:hover { background: #fee2e2; border-color: #fca5a5; color: #ef4444; }

    .auth-logo {
      display: flex; align-items: center; gap: 8px;
      justify-content: center; margin-bottom: 6px;
    }
    .auth-logo-icon {
      width: 38px; height: 38px;
      background: linear-gradient(135deg,#1e3a5f,#0f2447);
      border-radius: 11px; display: flex; align-items: center;
      justify-content: center; box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    }
    .auth-logo-text { font-size: 20px; font-weight: 700; font-family: 'DM Sans', sans-serif; }
    .auth-logo-text .dz { color: #1e3a8a; }
    body.dark .auth-logo-text .dz { color: #60a5fa; }
    .auth-logo-text .tour { color: #f59e0b; font-style: italic; font-family: 'Cormorant Garamond', serif; }

    .auth-tabs {
      display: flex; gap: 0;
      background: var(--surface-b, rgba(255,255,255,0.28));
      border-radius: 12px; padding: 4px; margin: 20px 0 24px;
      border: 1px solid var(--sep, rgba(0,0,0,0.08));
    }
    .auth-tab {
      flex: 1; padding: 9px 0; border: none; background: transparent;
      border-radius: 9px; font-size: 14px; font-weight: 600;
      color: var(--text-2, #64748b); cursor: pointer;
      font-family: 'DM Sans', sans-serif;
      transition: all 0.22s;
    }
    .auth-tab.active {
      background: #fff; color: #0f172a;
      box-shadow: 0 2px 8px rgba(0,0,0,0.10);
    }
    body.dark .auth-tab.active { background: rgba(255,255,255,0.10); color: #f1f5f9; }

    .auth-form { display: flex; flex-direction: column; gap: 14px; }
    .auth-form.hidden { display: none; }

    .auth-label {
      font-size: 12.5px; font-weight: 600; color: var(--text-2, #64748b);
      margin-bottom: 5px; display: block; letter-spacing: 0.3px;
    }
    .auth-input-wrap { position: relative; }
    .auth-input-wrap svg {
      position: absolute; left: 13px; top: 50%; transform: translateY(-50%);
      color: #94a3b8; pointer-events: none;
    }
    .auth-input {
      width: 100%; height: 44px; border-radius: 11px;
      border: 1.5px solid var(--sep, rgba(0,0,0,0.12));
      background: var(--bg, #f8f7f4); color: var(--text, #0f172a);
      padding: 0 14px 0 40px; font-size: 14px;
      font-family: 'DM Sans', sans-serif; outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .auth-input:focus {
      border-color: #f59e0b;
      box-shadow: 0 0 0 3px rgba(245,158,11,0.15);
    }
    .auth-input.error { border-color: #ef4444; box-shadow: 0 0 0 3px rgba(239,68,68,0.12); }

    .auth-error-msg {
      font-size: 12px; color: #ef4444; margin-top: 3px;
      min-height: 16px; display: block;
    }

    .auth-submit {
      width: 100%; height: 46px; border-radius: 12px; border: none;
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: white; font-size: 15px; font-weight: 700;
      font-family: 'DM Sans', sans-serif; cursor: pointer;
      box-shadow: 0 6px 20px rgba(245,158,11,0.36);
      transition: all 0.25s; margin-top: 4px;
    }
    .auth-submit:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(245,158,11,0.46); }
    .auth-submit:active { transform: translateY(0); }

    .auth-divider {
      display: flex; align-items: center; gap: 10px;
      color: var(--text-2, #94a3b8); font-size: 12px; margin: 4px 0;
    }
    .auth-divider::before, .auth-divider::after {
      content: ''; flex: 1; height: 1px;
      background: var(--sep, rgba(0,0,0,0.08));
    }

    .auth-google {
      width: 100%; height: 44px; border-radius: 11px;
      border: 1.5px solid var(--sep, rgba(0,0,0,0.10));
      background: transparent; color: var(--text, #0f172a);
      font-size: 14px; font-weight: 600;
      font-family: 'DM Sans', sans-serif; cursor: pointer;
      display: flex; align-items: center; justify-content: center; gap: 10px;
      transition: all 0.22s;
    }
    .auth-google:hover { background: rgba(245,158,11,0.07); border-color: #f59e0b; }

    .auth-footer-txt {
      text-align: center; font-size: 12.5px;
      color: var(--text-2, #64748b); margin-top: 6px;
    }
    .auth-footer-txt a {
      color: #d97706; font-weight: 600; cursor: pointer; text-decoration: none;
    }
    .auth-footer-txt a:hover { text-decoration: underline; }

    /* ===== TOAST ===== */
    #authToast {
      position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%) translateY(20px);
      background: #0f172a; color: #fff;
      padding: 12px 24px; border-radius: 50px; font-size: 14px; font-weight: 500;
      box-shadow: 0 8px 24px rgba(0,0,0,0.22);
      z-index: 99999; opacity: 0;
      transition: opacity 0.3s, transform 0.3s;
      white-space: nowrap; font-family: 'DM Sans', sans-serif;
      pointer-events: none;
    }
    #authToast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
    #authToast.success { background: linear-gradient(135deg,#059669,#047857); }
    #authToast.error-t { background: linear-gradient(135deg,#dc2626,#b91c1c); }

    /* ===== USER AVATAR (بعد تسجيل الدخول) ===== */
    .user-avatar-btn {
      display: inline-flex; align-items: center; gap: 8px;
      height: 38px; padding: 0 14px 0 6px; border-radius: 50px;
      border: 1.5px solid rgba(245,158,11,0.4);
      background: rgba(245,158,11,0.08); cursor: pointer;
      font-family: 'DM Sans', sans-serif; font-size: 13.5px;
      font-weight: 600; color: var(--text, #0f172a); transition: all 0.22s;
    }
    .user-avatar-btn:hover { background: rgba(245,158,11,0.15); }
    .user-avatar-circle {
      width: 28px; height: 28px; border-radius: 50%;
      background: linear-gradient(135deg,#f59e0b,#d97706);
      color: white; font-size: 12px; font-weight: 700;
      display: flex; align-items: center; justify-content: center;
    }

    /* ===== USER DROPDOWN ===== */
    .user-dropdown-wrap { position: relative; }
    .user-dropdown {
      position: absolute; top: calc(100% + 10px); right: 0;
      background: var(--dropdown-bg, #fff);
      border: 1px solid var(--dropdown-b, rgba(0,0,0,0.05));
      border-radius: 16px; padding: 8px;
      box-shadow: 0 16px 48px rgba(0,0,0,0.14);
      min-width: 190px; display: none; flex-direction: column; gap: 2px;
      animation: dropIn 0.2s ease;
    }
    .user-dropdown-wrap.open .user-dropdown { display: flex; }
    .ud-header {
      padding: 10px 12px 12px; border-bottom: 1px solid var(--sep, rgba(0,0,0,0.07));
      margin-bottom: 4px;
    }
    .ud-name { font-size: 14px; font-weight: 700; color: var(--text, #0f172a); }
    .ud-email { font-size: 12px; color: var(--text-2, #94a3b8); margin-top: 2px; }
    .ud-item {
      display: flex; align-items: center; gap: 9px;
      padding: 9px 12px; border-radius: 9px; border: none;
      background: transparent; cursor: pointer; width: 100%;
      font-size: 13.5px; font-weight: 500; color: var(--text, #0f172a);
      font-family: 'DM Sans', sans-serif; text-align: left; transition: background 0.18s;
    }
    .ud-item:hover { background: rgba(245,158,11,0.08); color: #d97706; }
    .ud-item.logout { color: #ef4444; }
    .ud-item.logout:hover { background: #fee2e2; color: #dc2626; }
    .ud-sep { height: 1px; background: var(--sep, rgba(0,0,0,0.07)); margin: 4px 0; }

    @media(max-width:480px){
      .auth-modal { padding: 30px 20px 24px; margin: 16px; }
    }
  `;
  document.head.appendChild(style);

  // ── 2. HTML الـ Modal ──────────────────────────────────
  const overlay = document.createElement('div');
  overlay.id = 'authOverlay';
  overlay.innerHTML = `
    <div class="auth-modal" role="dialog" aria-modal="true" aria-label="Connexion">
      <button class="auth-close" id="authClose" aria-label="Fermer">✕</button>
      <div class="auth-logo">
        <div class="auth-logo-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#f59e0b"/>
            <circle cx="12" cy="9" r="2.5" fill="white"/>
          </svg>
        </div>
        <span class="auth-logo-text"><span class="dz">DZ</span><em class="tour"> Tour</em></span>
      </div>
      <div class="auth-tabs">
        <button class="auth-tab active" id="tabLogin">Se connecter</button>
        <button class="auth-tab" id="tabRegister">S'inscrire</button>
      </div>

      <!-- FORM LOGIN -->
      <div class="auth-form" id="formLogin">
        <div>
          <label class="auth-label">Adresse e-mail</label>
          <div class="auth-input-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <input class="auth-input" id="loginEmail" type="email" placeholder="exemple@email.com" autocomplete="email"/>
          </div>
          <span class="auth-error-msg" id="loginEmailErr"></span>
        </div>
        <div>
          <label class="auth-label">Mot de passe</label>
          <div class="auth-input-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <input class="auth-input" id="loginPass" type="password" placeholder="••••••••" autocomplete="current-password"/>
          </div>
          <span class="auth-error-msg" id="loginPassErr"></span>
        </div>
        <button class="auth-submit" id="loginSubmit">Se connecter</button>
        <div class="auth-divider">ou</div>
        <button class="auth-google" id="loginGoogle">
          <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.27 0 5.8 1.1 7.7 2.9l5.7-5.7C33.9 3.5 29.3 1.5 24 1.5 14.8 1.5 7 7.4 3.9 15.5l6.6 5.1C12.2 14 17.6 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.6 3-2.3 5.5-4.8 7.2l7.4 5.7c4.3-4 6.8-9.9 6.8-16.9z"/><path fill="#FBBC05" d="M10.5 28.6A14.7 14.7 0 0 1 9.5 24c0-1.6.3-3.2.8-4.6l-6.6-5.1A22.5 22.5 0 0 0 1.5 24c0 3.6.9 7 2.4 10l6.6-5.4z"/><path fill="#34A853" d="M24 46.5c5.3 0 9.7-1.7 13-4.7l-7.4-5.7c-1.7 1.1-3.8 1.8-5.6 1.8-6.4 0-11.8-4.3-13.7-10.1l-6.6 5.4C7 40.6 14.8 46.5 24 46.5z"/></svg>
          Continuer avec Google
        </button>
        <p class="auth-footer-txt">Pas encore de compte ? <a id="switchToRegister">S'inscrire</a></p>
      </div>

      <!-- FORM REGISTER -->
      <div class="auth-form hidden" id="formRegister">
        <div>
          <label class="auth-label">Nom complet</label>
          <div class="auth-input-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <input class="auth-input" id="regName" type="text" placeholder="Votre nom" autocomplete="name"/>
          </div>
          <span class="auth-error-msg" id="regNameErr"></span>
        </div>
        <div>
          <label class="auth-label">Adresse e-mail</label>
          <div class="auth-input-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <input class="auth-input" id="regEmail" type="email" placeholder="exemple@email.com" autocomplete="email"/>
          </div>
          <span class="auth-error-msg" id="regEmailErr"></span>
        </div>
        <div>
          <label class="auth-label">Mot de passe</label>
          <div class="auth-input-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <input class="auth-input" id="regPass" type="password" placeholder="Min. 6 caractères" autocomplete="new-password"/>
          </div>
          <span class="auth-error-msg" id="regPassErr"></span>
        </div>
        <button class="auth-submit" id="registerSubmit">Créer un compte</button>
        <div class="auth-divider">ou</div>
        <button class="auth-google" id="registerGoogle">
          <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.27 0 5.8 1.1 7.7 2.9l5.7-5.7C33.9 3.5 29.3 1.5 24 1.5 14.8 1.5 7 7.4 3.9 15.5l6.6 5.1C12.2 14 17.6 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.6 3-2.3 5.5-4.8 7.2l7.4 5.7c4.3-4 6.8-9.9 6.8-16.9z"/><path fill="#FBBC05" d="M10.5 28.6A14.7 14.7 0 0 1 9.5 24c0-1.6.3-3.2.8-4.6l-6.6-5.1A22.5 22.5 0 0 0 1.5 24c0 3.6.9 7 2.4 10l6.6-5.4z"/><path fill="#34A853" d="M24 46.5c5.3 0 9.7-1.7 13-4.7l-7.4-5.7c-1.7 1.1-3.8 1.8-5.6 1.8-6.4 0-11.8-4.3-13.7-10.1l-6.6 5.4C7 40.6 14.8 46.5 24 46.5z"/></svg>
          S'inscrire avec Google
        </button>
        <p class="auth-footer-txt">Déjà un compte ? <a id="switchToLogin">Se connecter</a></p>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  // Toast
  const toast = document.createElement('div');
  toast.id = 'authToast';
  document.body.appendChild(toast);

  // ── 3. Helpers ─────────────────────────────────────────
  function showToast(msg, type = 'success') {
    toast.textContent = msg;
    toast.className = 'show ' + type;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { toast.className = ''; }, 3000);
  }

  function openModal(tab = 'login') {
    overlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
    if (tab === 'register') switchTab('register');
    else switchTab('login');
  }

  function closeModal() {
    overlay.classList.remove('visible');
    document.body.style.overflow = '';
    clearErrors();
  }

  function switchTab(tab) {
    const isLogin = tab === 'login';
    document.getElementById('tabLogin').classList.toggle('active', isLogin);
    document.getElementById('tabRegister').classList.toggle('active', !isLogin);
    document.getElementById('formLogin').classList.toggle('hidden', !isLogin);
    document.getElementById('formRegister').classList.toggle('hidden', isLogin);
    clearErrors();
  }

  function clearErrors() {
    ['loginEmailErr','loginPassErr','regNameErr','regEmailErr','regPassErr'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '';
    });
    ['loginEmail','loginPass','regName','regEmail','regPass'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('error');
    });
  }

  function setError(inputId, msgId, msg) {
    document.getElementById(inputId)?.classList.add('error');
    const m = document.getElementById(msgId);
    if (m) m.textContent = msg;
  }

  function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

  // ── 4. Storage (مستخدمون وهميون في localStorage) ──────
  function getUsers() {
    try { return JSON.parse(localStorage.getItem('dztour_users') || '[]'); } catch { return []; }
  }
  function saveUsers(u) { localStorage.setItem('dztour_users', JSON.stringify(u)); }
  function getSession() {
    try { return JSON.parse(localStorage.getItem('dztour_session') || 'null'); } catch { return null; }
  }
  function saveSession(u) { localStorage.setItem('dztour_session', JSON.stringify(u)); }
  function clearSession() { localStorage.removeItem('dztour_session'); }

  // ── 5. UI : mettre à jour le bouton dans la navbar ─────
  function updateNavBtn() {
    const session = getSession();
    // كل أزرار Se connecter في الصفحة
    document.querySelectorAll('.login-btn').forEach(btn => {
      if (session) {
        // استبدل بـ avatar
        const initials = session.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
        const wrap = document.createElement('div');
        wrap.className = 'user-dropdown-wrap';
        wrap.innerHTML = `
          <button class="user-avatar-btn" aria-label="Mon compte">
            <div class="user-avatar-circle">${initials}</div>
            <span>${session.name.split(' ')[0]}</span>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="user-dropdown">
            <div class="ud-header">
              <div class="ud-name">${session.name}</div>
              <div class="ud-email">${session.email}</div>
            </div>
            <a href="profile.html" class="ud-item" style="text-decoration:none">
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  Mon profil
</a>
            <button class="ud-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              Mes favoris
            </button>
            <div class="ud-sep"></div>
            <button class="ud-item logout" id="logoutBtn_${Math.random().toString(36).slice(2)}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              Se déconnecter
            </button>
          </div>
        `;
        btn.replaceWith(wrap);
        // toggle dropdown
        wrap.querySelector('.user-avatar-btn').addEventListener('click', e => {
          e.stopPropagation();
          wrap.classList.toggle('open');
        });
        // logout
        wrap.querySelector('.ud-item.logout').addEventListener('click', () => {
          clearSession();
          showToast('Déconnecté avec succès', 'success');
          setTimeout(() => location.reload(), 800);
        });
        document.addEventListener('click', () => wrap.classList.remove('open'));
      } else {
        btn.addEventListener('click', e => { e.preventDefault(); openModal('login'); });
      }
    });
  }

  // ── 6. Login ───────────────────────────────────────────
  document.getElementById('loginSubmit').addEventListener('click', () => {
    let ok = true;
    const email = document.getElementById('loginEmail').value.trim();
    const pass  = document.getElementById('loginPass').value;
    if (!isValidEmail(email)) { setError('loginEmail','loginEmailErr','E-mail invalide'); ok=false; }
    if (!pass) { setError('loginPass','loginPassErr','Mot de passe requis'); ok=false; }
    if (!ok) return;

    const users = getUsers();
    const user = users.find(u => u.email === email && u.pass === pass);
    if (!user) { setError('loginPass','loginPassErr','E-mail ou mot de passe incorrect'); return; }

    saveSession({ name: user.name, email: user.email });
    closeModal();
    showToast(`Bienvenue, ${user.name} ! 👋`, 'success');
    setTimeout(() => location.reload(), 900);
  });

  // ── 7. Register ────────────────────────────────────────
  document.getElementById('registerSubmit').addEventListener('click', () => {
    let ok = true;
    const name  = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const pass  = document.getElementById('regPass').value;
    if (!name)                { setError('regName','regNameErr','Nom requis'); ok=false; }
    if (!isValidEmail(email)) { setError('regEmail','regEmailErr','E-mail invalide'); ok=false; }
    if (pass.length < 6)      { setError('regPass','regPassErr','Minimum 6 caractères'); ok=false; }
    if (!ok) return;

    const users = getUsers();
    if (users.find(u => u.email === email)) {
      setError('regEmail','regEmailErr','E-mail déjà utilisé');
      return;
    }
    users.push({ name, email, pass });
    saveUsers(users);
    saveSession({ name, email });
    closeModal();
    showToast(`Compte créé ! Bienvenue, ${name} 🎉`, 'success');
    setTimeout(() => location.reload(), 900);
  });

  // ── 8. Google (وهمي) ───────────────────────────────────
  ['loginGoogle','registerGoogle'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => {
      const name  = 'Utilisateur Google';
      const email = 'google.user@gmail.com';
      saveSession({ name, email });
      closeModal();
      showToast('Connecté via Google 🎉', 'success');
      setTimeout(() => location.reload(), 900);
    });
  });

  // ── 9. Tabs & Switch ──────────────────────────────────
  document.getElementById('tabLogin').addEventListener('click',    () => switchTab('login'));
  document.getElementById('tabRegister').addEventListener('click', () => switchTab('register'));
  document.getElementById('switchToRegister').addEventListener('click', () => switchTab('register'));
  document.getElementById('switchToLogin').addEventListener('click',    () => switchTab('login'));

  // ── 10. Close ─────────────────────────────────────────
  document.getElementById('authClose').addEventListener('click', closeModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // ── 11. Init ──────────────────────────────────────────
  updateNavBtn();

})();