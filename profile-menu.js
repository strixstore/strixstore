(() => {
  'use strict';
  const API = 'https://jxseph-backend.onrender.com';
  const style = document.createElement('style');
  style.textContent = `
    .strix-profile-wrap{position:relative;display:inline-flex;flex:0 0 auto}
    .strix-profile-wrap .profile-button{overflow:hidden;padding:0;position:relative}
    .strix-profile-wrap .profile-button img{width:100%;height:100%;display:block;object-fit:cover;border-radius:50%}
    .strix-profile-initial{width:100%;height:100%;display:grid;place-items:center;color:#fff;font-size:15px;font-weight:850;letter-spacing:-.03em}
    .strix-profile-menu{position:absolute;top:calc(100% + 12px);right:0;width:270px;z-index:120;padding:9px;background:#0b100b;border:1px solid rgba(198,255,0,.2);border-radius:15px;box-shadow:0 20px 55px rgba(0,0,0,.55);opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .18s ease,transform .18s ease,visibility .18s}
    .strix-profile-wrap.is-open .strix-profile-menu{opacity:1;visibility:visible;transform:translateY(0)}
    .strix-profile-user{display:flex;align-items:center;gap:11px;padding:11px 10px 13px;border-bottom:1px solid #222a20;margin-bottom:6px}
    .strix-profile-user img,.strix-profile-user .strix-profile-initial{width:39px;height:39px;flex:0 0 39px;border-radius:50%;object-fit:cover}
    .strix-profile-user-copy{min-width:0;display:flex;flex-direction:column;gap:4px}
    .strix-profile-user-copy strong{color:#f5f7f2;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .strix-profile-user-copy span{color:#8f9988;font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .strix-profile-menu a,.strix-profile-menu button{width:100%;display:flex;align-items:center;gap:11px;padding:11px 10px;border:0;border-radius:9px;background:transparent;color:#dce2d7;text-decoration:none;text-align:left;font:inherit;font-size:12px;cursor:pointer}
    .strix-profile-menu a:hover,.strix-profile-menu button:hover{background:rgba(198,255,0,.08);color:#c6ff00}
    .strix-profile-menu i{width:16px;color:#a7b19e;text-align:center}
    .strix-profile-menu .is-coming{opacity:.48;cursor:default}
    .strix-profile-menu .is-coming:hover{background:transparent;color:#dce2d7}
    .strix-profile-menu .strix-profile-divider{height:1px;background:#222a20;margin:6px 4px}
    .strix-profile-menu .strix-logout{color:#ff8888}
    .strix-profile-menu .strix-logout i{color:#ff8888}
    @media(max-width:700px){.strix-profile-wrap{grid-column:3;grid-row:1;justify-self:end;margin-right:2px}.strix-profile-menu{right:-2px;width:min(270px,calc(100vw - 28px))}}
    @media(max-width:700px){header.search-open .brand,header.search-open .profile-button,header.search-open .action-button{visibility:hidden;pointer-events:none}header.search-open .search-box{position:absolute!important;left:12px!important;right:12px!important;top:10px!important;width:auto!important;max-width:none!important;height:40px!important;z-index:95!important;display:flex!important;justify-content:flex-start!important;padding:0 12px!important;margin:0!important;background:#101510!important;border-color:rgba(198,255,0,.5)!important}header.search-open .search-box input{display:block!important;width:100%!important;font-size:13px!important}header.search-open .search-box .strix-search-results{width:100%!important;left:0!important}header.search-open .search-box>i{font-size:14px!important}}
  `;
  document.head.appendChild(style);

  const header = document.querySelector('header');
  if (!header) return;
  const syncScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  syncScroll();
  window.addEventListener('scroll', syncScroll, { passive: true });

  const search = header.querySelector('.search-box');
  const searchInput = search?.querySelector('input');
  if (search && searchInput) {
    const openSearch = () => {
      if (!window.matchMedia('(max-width:700px)').matches) return;
      search.classList.add('is-open');
      header.classList.add('search-open');
      searchInput.focus({ preventScroll: true });
    };
    search.addEventListener('click', event => {
      if (window.matchMedia('(max-width:700px)').matches && !header.classList.contains('search-open')) {
        event.preventDefault();
        openSearch();
      }
    });
    searchInput.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input', { bubbles: true }));
        searchInput.blur();
        search.classList.remove('is-open');
        header.classList.remove('search-open');
      }
    });
    document.addEventListener('click', event => {
      if (!search.contains(event.target) && header.classList.contains('search-open')) {
        search.classList.remove('is-open');
        header.classList.remove('search-open');
      }
    });
  }

  const profile = header.querySelector('.profile-button');
  if (!profile) return;
  const token = localStorage.getItem('strix.auth.token');
  let user = {};
  try { user = JSON.parse(localStorage.getItem('strix.auth.user') || '{}') || {}; } catch (_) {}
  if (!token || !user || !(user.nombre || user.name || user.email)) return;

  const name = String(user.nombre || user.name || 'Usuario STRIX');
  const email = String(user.email || '');
  const photo = String(user.foto || user.picture || user.avatarUrl || '').trim();
  const initial = (name.trim().charAt(0) || email.trim().charAt(0) || 'U').toLocaleUpperCase('es');
  const palette = ['#355b42','#4b4779','#79503b','#285c68','#67445f','#53612d','#3f536f'];
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  const avatarColor = palette[hash % palette.length];
  const avatar = photo
    ? '<img src="' + photo.replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '" alt="Foto de perfil">'
    : '<span class="strix-profile-initial" style="background:' + avatarColor + '">' + initial.replace(/[&<>"]/g, '') + '</span>';

  const wrap = document.createElement('div');
  wrap.className = 'strix-profile-wrap';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = profile.className;
  button.setAttribute('aria-label', 'Abrir menú de usuario');
  button.setAttribute('aria-expanded', 'false');
  button.innerHTML = avatar;
  const menu = document.createElement('div');
  menu.className = 'strix-profile-menu';
  menu.innerHTML = `
    <div class="strix-profile-user">${avatar}<div class="strix-profile-user-copy"><strong>${name.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}</strong><span>${email.replace(/[&<>"']/g, '')}</span></div></div>
    <button type="button" class="is-coming" title="Disponible próximamente"><i class="fa-solid fa-gauge-high"></i>Mi panel <span style="margin-left:auto;font-size:9px;color:#8f9988">Próximamente</span></button>
    <button type="button" class="is-coming" title="Disponible próximamente"><i class="fa-solid fa-receipt"></i>Mis compras <span style="margin-left:auto;font-size:9px;color:#8f9988">Próximamente</span></button>
    <button type="button" class="is-coming" title="Disponible próximamente"><i class="fa-regular fa-user"></i>Mis datos <span style="margin-left:auto;font-size:9px;color:#8f9988">Próximamente</span></button>
    <div class="strix-profile-divider"></div>
    <button type="button" class="strix-logout"><i class="fa-solid fa-right-from-bracket"></i>Cerrar sesión</button>`;
  wrap.append(button, menu);
  profile.replaceWith(wrap);
  const close = () => { wrap.classList.remove('is-open'); button.setAttribute('aria-expanded', 'false'); };
  button.addEventListener('click', event => {
    event.stopPropagation();
    const opened = wrap.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(opened));
  });
  menu.querySelector('.strix-logout').addEventListener('click', () => {
    localStorage.removeItem('strix.auth.token');
    localStorage.removeItem('strix.auth.user');
    location.assign('/');
  });
  document.addEventListener('click', event => { if (!wrap.contains(event.target)) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
})();
