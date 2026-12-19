(() => {
  'use strict';
  const API = 'https://jxseph-backend.onrender.com';
  const list = document.getElementById('live-purchases-list');
  const status = document.getElementById('live-purchases-status');
  const note = document.getElementById('live-purchases-note');
  if (!list || !status) return;
  let demoTimer = null;
  let currentItems = [];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ago = value => {
    const seconds = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 1000));
    if (seconds < 60) return 'hace ' + Math.max(1, seconds) + ' s';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return 'hace ' + minutes + ' min';
    const hours = Math.floor(minutes / 60);
    return 'hace ' + hours + ' h';
  };
  const render = items => {
    list.innerHTML = items.map(item => {
      const product = item.package ? item.product + ' · ' + item.package : item.product;
      return '<article class="live-purchase"><span class="live-purchase-icon"><img src="/favicon.png" alt="" loading="lazy"></span><span class="live-purchase-copy"><strong class="live-purchase-email">' + esc(item.email) + '</strong><span class="live-purchase-product">' + esc(product) + '</span></span><time class="live-purchase-time" datetime="' + esc(item.createdAt) + '">' + esc(ago(item.createdAt)) + '</time></article>';
    }).join('');
  };
  const random = arr => arr[Math.floor(Math.random() * arr.length)];
  const demo = products => {
    const pool = (products || []).filter(p => p && p.name && p.id);
    if (!pool.length) return [];
    const domains = ['gmail.com','outlook.com','hotmail.com','gmail.com','icloud.com'];
    const names = ['jsnajs','jsoasj','luzmar','diegox','mariav','alexr','nexusr','valen'];
    const rows = [];
    const count = Math.min(5, pool.length);
    const used = new Set();
    while (rows.length < count) {
      const product = random(pool);
      if (used.has(product.id) && pool.length > count) continue;
      used.add(product.id);
      const pkg = random(product.packages || []);
      const seconds = 35 + Math.floor(Math.random() * 2700);
      rows.push({
        email: random(names) + '***@' + random(domains),
        product: product.name,
        package: pkg || '',
        createdAt: new Date(Date.now() - seconds * 1000).toISOString()
      });
    }
    return rows;
  };
  const updateTimes = () => list.querySelectorAll('time[datetime]').forEach(el => { el.textContent = ago(el.dateTime); });
  async function load() {
    try {
      const response = await fetch(API + '/api/public/live-purchases', { cache: 'no-store' });
      if (!response.ok) throw new Error('feed unavailable');
      const data = await response.json();
      const real = Array.isArray(data.items) ? data.items : [];
      if (real.length) {
        currentItems = real;
        status.textContent = 'En tiempo real';
        note.textContent = 'Actividad de pedidos verificados o completados. Los correos están parcialmente ocultos para proteger la privacidad.';
      } else {
        currentItems = demo(data.demoProducts);
        status.textContent = 'Actividad de ejemplo';
        note.textContent = 'No hay compras recientes para mostrar. Estos registros son ejemplos visuales y no representan transacciones reales.';
      }
      if (!currentItems.length) {
        list.innerHTML = '<div class="live-purchase"><span class="live-purchase-icon"><img src="/favicon.png" alt=""></span><span class="live-purchase-copy"><strong class="live-purchase-email">STRIX Store</strong><span class="live-purchase-product">Muy pronto verás aquí la actividad reciente.</span></span></div>';
        return;
      }
      render(currentItems);
    } catch (_) {
      status.textContent = 'Sin conexión';
      note.textContent = 'No pudimos actualizar la actividad. Inténtalo más tarde.';
      list.innerHTML = '<div class="live-purchase"><span class="live-purchase-icon"><img src="/favicon.png" alt=""></span><span class="live-purchase-copy"><strong class="live-purchase-email">Actividad temporalmente no disponible</strong><span class="live-purchase-product">No mostramos compras inventadas como si fueran reales.</span></span></div>';
    }
  }
  load();
  setInterval(updateTimes, 15000);
  setInterval(load, 45000);
})();
