(() => {
  'use strict';
  const API = 'https://jxseph-backend.onrender.com';
  const list = document.getElementById('live-purchases-list');
  const status = document.getElementById('live-purchases-status');
  const note = document.getElementById('live-purchases-note');
  if (!list || !status) return;

  let items = [];
  let activeIndex = 0;
  let rotationTimer = null;
  let refreshTimer = null;
  let transitionBusy = false;

  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[c]));

  const ago = value => {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return '';
    const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
    if (seconds < 60) return 'hace ' + Math.max(1, seconds) + ' s';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return 'hace ' + minutes + ' min';
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return 'hace ' + hours + ' h';
    return 'hace ' + Math.floor(hours / 24) + ' d';
  };

  const random = arr => arr[Math.floor(Math.random() * arr.length)];

  const makeDemoItems = products => {
    const pool = (products || []).filter(p => p && p.name && p.id);
    if (!pool.length) return [];
    const domains = ['gmail.com','outlook.com','hotmail.com','gmail.com','icloud.com'];
    const names = ['jsnajs','jsoasj','luzmar','diegox','mariav','alexr','nexusr','valen'];
    const rows = [];
    const count = Math.min(5, Math.max(3, pool.length));
    for (let i = 0; i < count; i++) {
      const product = random(pool);
      const pkg = random(product.packages || []);
      const seconds = 35 + Math.floor(Math.random() * 2700);
      rows.push({
        email: random(names) + '***@' + random(domains),
        product: product.name,
        package: pkg || '',
        createdAt: new Date(Date.now() - seconds * 1000).toISOString(),
        demo: true
      });
    }
    return rows;
  };

  const paint = (item, animate) => {
    const product = item.package ? item.product + ' · ' + item.package : item.product;
    const html = '<article class="live-purchase' + (animate ? ' is-entering' : '') + '">' +
      '<span class="live-purchase-icon"><img src="/favicon.png" alt="" loading="lazy"></span>' +
      '<span class="live-purchase-copy"><strong class="live-purchase-email">' + esc(item.email) +
      '</strong><span class="live-purchase-product">' + esc(product) + '</span></span>' +
      '<time class="live-purchase-time" datetime="' + esc(item.createdAt) + '">' +
      esc(ago(item.createdAt)) + '</time></article>';
    list.innerHTML = html;
    const card = list.querySelector('.live-purchase');
    if (card) {
      if (animate) requestAnimationFrame(() => card.classList.add('is-visible'));
      else card.classList.add('is-visible');
    }
  };

  const showNext = () => {
    if (items.length < 2 || transitionBusy) return;
    transitionBusy = true;
    const current = list.querySelector('.live-purchase');
    if (current) {
      current.classList.remove('is-visible');
      current.classList.add('is-leaving');
    }
    window.setTimeout(() => {
      activeIndex = (activeIndex + 1) % items.length;
      paint(items[activeIndex], true);
      window.setTimeout(() => { transitionBusy = false; }, 650);
    }, 350);
  };

  const startRotation = () => {
    if (rotationTimer) window.clearInterval(rotationTimer);
    rotationTimer = items.length > 1
      ? window.setInterval(showNext, 4200)
      : null;
  };

  const updateTimes = () => {
    const time = list.querySelector('time[datetime]');
    if (time) time.textContent = ago(time.dateTime);
  };

  async function load() {
    try {
      const response = await fetch(API + '/api/public/live-purchases', { cache: 'no-store' });
      if (!response.ok) throw new Error('feed unavailable');
      const data = await response.json();
      const real = Array.isArray(data.items) ? data.items : [];
      const demos = makeDemoItems(data.demoProducts);
      // Las compras reales siempre aparecen primero; los ejemplos mantienen el carrusel activo.
      items = real.slice(0, 8).concat(demos.slice(0, Math.max(0, 5 - Math.min(real.length, 5))));
      // Si no hay pedidos reales, el carrusel sigue girando con productos activos del catálogo.
      if (!items.length && demos.length) items = demos;
      if (!items.length) {
        status.textContent = 'Actividad reciente';
        note.textContent = 'Los correos se muestran parcialmente ocultos para proteger la privacidad.';
        list.innerHTML = '<article class="live-purchase"><span class="live-purchase-icon"><img src="/favicon.png" alt=""></span><span class="live-purchase-copy"><strong class="live-purchase-email">STRIX Store</strong><span class="live-purchase-product">Muy pronto verás aquí la actividad reciente.</span></span></article>';
        return;
      }
      status.textContent = 'Actividad reciente';
      note.textContent = 'Los correos se muestran parcialmente ocultos. El carrusel puede incluir actividad de muestra cuando hay pocas compras recientes.';
      activeIndex = 0;
      paint(items[activeIndex], false);
      startRotation();
    } catch (_) {
      status.textContent = 'Sin conexión';
      note.textContent = 'No pudimos actualizar la actividad. Inténtalo más tarde.';
      list.innerHTML = '<article class="live-purchase"><span class="live-purchase-icon"><img src="/favicon.png" alt=""></span><span class="live-purchase-copy"><strong class="live-purchase-email">STRIX Store</strong><span class="live-purchase-product">Actividad temporalmente no disponible.</span></span></article>';
    }
  }

  load();
  window.setInterval(updateTimes, 15000);
  refreshTimer = window.setInterval(load, 45000);
})();
