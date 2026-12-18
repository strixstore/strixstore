(() => {
  'use strict';

  const STORAGE_KEY = 'strix.catalog.v1';
  const API_BASE = 'https://jxseph-backend.onrender.com';
  const DEFAULT_PRODUCTS = [
    // Recargas de juegos
    { id: 'free-fire', name: 'Free Fire', category: 'games', rating: '4.9', sales: '39K vendidos', price: null, image: 'images/games/free-fire.webp', popular: true, maintenance: false, active: true, coverLabel: 'FREE FIRE', coverAlt: 'Free Fire' },
    { id: 'roblox', name: 'Roblox', category: 'games', rating: '4.8', sales: '7K vendidos', price: null, image: 'images/games/roblox.png', popular: false, maintenance: false, active: true, coverLabel: 'ROBLOX', coverAlt: 'Roblox' },
    { id: 'bloodstrike', name: 'BloodStrike', category: 'games', rating: '4.8', sales: '4K vendidos', price: null, image: 'images/games/bloodstrike.png', popular: false, maintenance: false, active: true, coverLabel: 'BLOODSTRIKE', coverAlt: 'BloodStrike' },
    { id: 'mobile-legends', name: 'Mobile Legends', category: 'games', rating: '', sales: '0 vendidos', price: null, image: 'images/games/mobile-legends.webp', popular: false, maintenance: false, active: true, coverLabel: 'MOBILE LEGENDS', coverAlt: 'Mobile Legends' },
    { id: 'arena-breakout', name: 'Arena Breakout', category: 'games', rating: '', sales: '0 vendidos', price: null, image: 'images/games/arena-breakout.webp', popular: false, maintenance: false, active: true, coverLabel: 'ARENA BREAKOUT', coverAlt: 'Arena Breakout' },
    { id: 'valorant-points', name: 'Valorant Points', category: 'games', rating: '4.9', sales: '860 vendidos', price: null, image: 'images/games/valorant-points.webp', popular: false, maintenance: false, active: true, coverLabel: 'VALORANT POINTS', coverAlt: 'Valorant Points' },
    { id: 'genshin-impact', name: 'Genshin Impact', category: 'games', rating: '', sales: '0 vendidos', price: null, image: 'images/games/genshin-impact.webp', popular: false, maintenance: false, active: true, coverLabel: 'GENSHIN IMPACT', coverAlt: 'Genshin Impact' },
    { id: 'pubg-mobile', name: 'PUBG Mobile', category: 'games', rating: '', sales: '0 vendidos', price: null, image: 'images/games/pubg-mobile.webp', popular: false, maintenance: false, active: true, coverLabel: 'PUBG MOBILE', coverAlt: 'PUBG Mobile' },
    { id: 'clash-of-clans', name: 'Clash of Clans', category: 'games', rating: '4.9', sales: '1.8K vendidos', price: null, image: 'images/games/clash-of-clans.png', popular: false, maintenance: false, active: true, coverLabel: 'CLASH OF CLANS', coverAlt: 'Clash of Clans' },
    { id: 'clash-royale', name: 'Clash Royale', category: 'games', rating: '4.8', sales: '1.2K vendidos', price: null, image: 'images/games/clash-royale.png', popular: false, maintenance: false, active: true, coverLabel: 'CLASH ROYALE', coverAlt: 'Clash Royale' },
    { id: 'minecraft-pc', name: 'Minecraft (PC)', category: 'games', rating: '4.8', sales: '2.6K vendidos', price: null, image: 'images/games/minecraft-pc.webp', popular: false, maintenance: false, active: true, coverLabel: 'MINECRAFT (PC)', coverAlt: 'Minecraft PC' },
    { id: 'brawl-stars', name: 'Brawl Stars', category: 'games', rating: '', sales: '0 vendidos', price: null, image: 'images/games/brawl-stars.webp', popular: false, maintenance: false, active: true, coverLabel: 'BRAWL STARS', coverAlt: 'Brawl Stars' },
    // Gift cards
    { id: 'playstation', name: 'PlayStation', category: 'giftcards', rating: '', sales: '0 vendidos', price: 1648.08, currency: 'Bs ', image: 'images/giftcards/playstation.png', popular: false, maintenance: false, active: true, coverLabel: 'PLAYSTATION', coverAlt: 'PlayStation' },
    { id: 'xbox', name: 'Xbox', category: 'giftcards', rating: '', sales: '0 vendidos', price: null, image: 'images/giftcards/xbox.png', popular: false, maintenance: false, active: true, coverLabel: 'XBOX', coverAlt: 'Xbox' },
    { id: 'nintendo', name: 'Nintendo', category: 'giftcards', rating: '', sales: '0 vendidos', price: null, image: 'images/giftcards/nintendo.png', popular: false, maintenance: false, active: true, coverLabel: 'NINTENDO', coverAlt: 'Nintendo' },
    { id: 'steam', name: 'Steam', category: 'giftcards', rating: '', sales: '0 vendidos', price: null, image: 'images/giftcards/steam.png', popular: false, maintenance: false, active: true, coverLabel: 'STEAM', coverAlt: 'Steam' },
    { id: 'eneba', name: 'Eneba', category: 'giftcards', rating: '', sales: '0 vendidos', price: null, image: 'images/giftcards/eneba.png', popular: false, maintenance: false, active: true, coverLabel: 'ENEBA', coverAlt: 'Eneba' },
    { id: 'discord-nitro', name: 'Discord Nitro', category: 'giftcards', rating: '', sales: '0 vendidos', price: null, image: 'images/giftcards/discord-nitro.webp', popular: false, maintenance: false, active: true, coverLabel: 'DISCORD NITRO', coverAlt: 'Discord Nitro' },
    // Suscripciones
    { id: 'spotify', name: 'Spotify', category: 'subscriptions', rating: '', sales: '0 vendidos', price: null, image: 'images/subscriptions/spotify.png', popular: false, maintenance: false, active: true, coverLabel: 'SPOTIFY', coverAlt: 'Spotify' },
    { id: 'canva', name: 'Canva', category: 'subscriptions', rating: '', sales: '0 vendidos', price: null, image: 'images/subscriptions/canva.webp', popular: false, maintenance: false, active: true, coverLabel: 'CANVA', coverAlt: 'Canva' },
    { id: 'duolingo', name: 'Duolingo', category: 'subscriptions', rating: '', sales: '0 vendidos', price: null, image: 'images/subscriptions/duolingo.webp', popular: false, maintenance: false, active: true, coverLabel: 'DUOLINGO', coverAlt: 'Duolingo' },
    { id: 'netflix', name: 'Netflix', category: 'subscriptions', rating: '', sales: '0 vendidos', price: null, image: 'images/subscriptions/netflix.png', popular: false, maintenance: false, active: true, coverLabel: 'NETFLIX', coverAlt: 'Netflix' },
    { id: 'hbo-max', name: 'HBO Max', category: 'subscriptions', rating: '', sales: '0 vendidos', price: null, image: 'images/subscriptions/hbomax.png', popular: false, maintenance: false, active: true, coverLabel: 'HBO MAX', coverAlt: 'HBO Max' },
    { id: 'disney-plus', name: 'Disney+', category: 'subscriptions', rating: '', sales: '0 vendidos', price: null, image: 'images/subscriptions/disney+.png', popular: false, maintenance: false, active: true, coverLabel: 'DISNEY+', coverAlt: 'Disney+' }
  ];

  function readProducts() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!Array.isArray(saved)) return structuredClone(DEFAULT_PRODUCTS);
      // Migra el identificador anterior de Minecraft para evitar una tarjeta duplicada.
      const normalizedSaved = saved.map(product => product.id === 'minecraft'
        ? { ...product, id: 'minecraft-pc', name: 'Minecraft (PC)', category: 'games' }
        : product);
      const byId = new Map(normalizedSaved.map(product => [product.id, product]));
      return [
        ...DEFAULT_PRODUCTS.map(base => ({ ...base, ...(byId.get(base.id) || {}) })),
        ...normalizedSaved.filter(product => !DEFAULT_PRODUCTS.some(base => base.id === product.id))
      ];
    } catch (_) {
      return structuredClone(DEFAULT_PRODUCTS);
    }
  }

  let products = readProducts();
  const grids = {
    games: document.getElementById('games-grid') || document.getElementById('product-grid'),
    giftcards: document.getElementById('giftcards-grid'),
    subscriptions: document.getElementById('subscriptions-grid')
  };

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function productMarkup(product) {
    const id = escapeHTML(product.id);
    const name = escapeHTML(product.name);
    const image = product.image ? `<img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.coverAlt || product.name)}" loading="lazy" decoding="async">` : '';
    const popular = product.popular ? '<span class="popular-badge"><span>POPULAR</span></span>' : '';
    const maintenance = product.maintenance ? '<div class="maintenance-overlay">En mantenimiento</div>' : '';
    const price = product.price !== null && product.price !== undefined && product.price !== ''
      ? `<div class="product-price">Desde ${escapeHTML(product.currency || '$')}${escapeHTML(product.price)}</div>` : '';
    return `<article class="product-card${product.maintenance ? ' is-maintenance' : ''}" data-product-id="${id}" tabindex="0" aria-label="${name}${product.maintenance ? ', en mantenimiento' : ''}">
      <div class="product-cover">${image}${!image ? `<span class="cover-wordmark">${escapeHTML(product.coverLabel || product.name)}</span>` : ''}${popular}</div>
      <div class="product-info"><h2 class="product-name">${name}</h2><div class="product-meta"><span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i>${escapeHTML(product.rating || '—')}</span><span class="meta-divider" aria-hidden="true"></span><span class="product-sales">${escapeHTML(product.sales || '0 vendidos')}</span></div>${price}</div>
      ${maintenance}</article>`;
  }

  function renderProducts() {
    Object.entries(grids).forEach(([category, grid]) => {
      if (!grid) return;
      grid.innerHTML = products
        .filter(product => product.active !== false && (product.category || 'games') === category)
        .map(productMarkup).join('');
    });
  }

  // Delegación de eventos: un solo listener por catálogo, no uno por tarjeta.
  Object.values(grids).forEach(grid => {
    if (!grid) return;
    const openCard = card => {
      const product = products.find(item => item.id === card?.dataset?.productId);
      if (!product || product.maintenance) return;
      const slug = product.id === 'free-fire' ? 'freefire' : String(product.id || '').toLowerCase();
      window.location.href = 'productos/' + slug + '/index.html';
    };
    grid.addEventListener('click', event => openCard(event.target.closest('.product-card')));
    grid.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const card = event.target.closest('.product-card');
      if (!card) return;
      event.preventDefault();
      openCard(card);
    });
  });

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    renderProducts();
  }

  window.STRIXAdmin = {
    getProducts() { return products.map(product => ({ ...product })); },
    updateProduct(id, changes) {
      const index = products.findIndex(product => product.id === id);
      if (index < 0) throw new Error(`Producto no encontrado: ${id}`);
      products[index] = { ...products[index], ...changes, id };
      save();
      return { ...products[index] };
    },
    setMaintenance(id, enabled) { return this.updateProduct(id, { maintenance: Boolean(enabled) }); },
    setPrice(id, price, currency = '$') { return this.updateProduct(id, { price, currency }); },
    updateStats(id, { rating, sales }) {
      return this.updateProduct(id, { ...(rating !== undefined ? { rating } : {}), ...(sales !== undefined ? { sales } : {}) });
    },
    setPopular(id, enabled) { return this.updateProduct(id, { popular: Boolean(enabled) }); },
    addProduct(product) {
      if (!product || !product.id || products.some(item => item.id === product.id)) throw new Error('El producto necesita un ID único.');
      products.push({ category: 'games', rating: '', sales: '0 vendidos', price: null, image: '', popular: false, maintenance: false, active: true, ...product });
      save();
      return { ...products[products.length - 1] };
    },
    removeProduct(id) { products = products.filter(product => product.id !== id); save(); },
    reset() { products = structuredClone(DEFAULT_PRODUCTS); localStorage.removeItem(STORAGE_KEY); renderProducts(); }
  };

  const searchBox=document.querySelector('.search-box'),searchInput=searchBox?.querySelector('input');
  if(searchBox&&searchInput){
    const results=document.createElement('div');results.className='strix-search-results';results.hidden=true;searchBox.appendChild(results);
    const norm=v=>String(v||'').normalize('NFD').split('').filter(ch=>{const n=ch.charCodeAt(0);return n<768||n>879}).join('').toLowerCase();
    const url=id=>'productos/'+(id==='free-fire'?'freefire':String(id||'').toLowerCase())+'/index.html';
    const show=q=>{
      const term=norm(q.trim());if(!term){results.hidden=true;return}
      const found=products.filter(p=>p.active!==false&&norm(p.name+' '+p.id+' '+p.category).includes(term)).slice(0,8);
      results.innerHTML=found.length?found.map(p=>'<button type="button" class="strix-search-result" data-search-id="'+escapeHTML(p.id)+'">'+(p.image?'<img src="'+escapeHTML(p.image)+'" alt="">':'<span class="strix-search-result-icon"><i class="fa-solid fa-gamepad"></i></span>')+'<span><strong>'+escapeHTML(p.name)+'</strong><small>'+escapeHTML(p.category==='giftcards'?'Gift Card':p.category==='subscriptions'?'Suscripción':'Recarga de juego')+(p.maintenance?' · EN MANTENIMIENTO':'')+'</small></span><i class="fa-solid fa-arrow-up-right-from-square"></i></button>').join(''):'<div class="strix-search-empty">No encontramos productos con ese nombre.</div>';
      results.hidden=false;results.querySelectorAll('[data-search-id]').forEach(b=>b.onclick=()=>{const p=products.find(x=>x.id===b.dataset.searchId);if(p&&!p.maintenance)location.href=url(p.id)});
    };
    // En inicio2028 la búsqueda muestra sugerencias, pero deja intacto el catálogo.
    const suggestionsOnly = document.documentElement.dataset.strixPage === 'inicio2028'
      || /(?:^|\/)inicio2028\.html$/.test(window.location.pathname);
    searchInput.addEventListener('input',()=>{
      Object.values(grids).forEach(grid=>grid?.querySelectorAll('.product-card').forEach(card=>{
        if(suggestionsOnly){card.hidden=false;card.removeAttribute('hidden');return;}
        const q=norm(searchInput.value),product=products.find(item=>item.id===card.dataset.productId);
        card.hidden=!!q&&!norm((product?.name||'')+' '+(product?.id||'')).includes(q);
      }));
      show(searchInput.value);
    });
    searchInput.addEventListener('keydown',e=>{if(e.key==='Escape'){searchInput.value='';searchInput.dispatchEvent(new Event('input'));searchInput.blur();searchBox.classList.remove('is-open');searchBox.closest('header')?.classList.remove('search-open')}if(e.key==='Enter'){const q=norm(searchInput.value.trim());if(q==='admin2028'){e.preventDefault();window.location.assign('/admin');return}const found=products.filter(p=>p.active!==false&&norm(p.name+' '+p.id).includes(q));if(found.length===1&&!found[0].maintenance)location.href=url(found[0].id);else if(found.length&&!suggestionsOnly){results.hidden=true;document.getElementById(found[0].category==='giftcards'?'giftcards-grid':found[0].category==='subscriptions'?'subscriptions-grid':'games-grid')?.scrollIntoView({behavior:'smooth',block:'center'})}}});
    searchBox.addEventListener('click',e=>{if(matchMedia('(max-width:700px)').matches&&!searchBox.classList.contains('is-open')&&e.target!==searchInput){searchBox.classList.add('is-open');searchBox.closest('header')?.classList.add('search-open');searchInput.focus()}});
    document.addEventListener('click',e=>{if(!searchBox.contains(e.target)){results.hidden=true;searchBox.classList.remove('is-open');searchBox.closest('header')?.classList.remove('search-open')}});
    document.addEventListener('keydown',e=>{if(e.key==='/'&&!/input|textarea/i.test(document.activeElement?.tagName||'')){e.preventDefault();searchBox.classList.add('is-open');searchBox.closest('header')?.classList.add('search-open');searchInput.focus()}});
  }

  // Recupera búsquedas enviadas desde páginas internas como Redeem.
  try {
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get('buscar');
    if (initialQuery && searchInput) {
      searchInput.value = initialQuery;
      searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      if (!window.location.pathname.endsWith('/inicio2028.html')) {
        const firstVisible = document.querySelector('.product-card:not([hidden])');
        if (firstVisible) window.setTimeout(() => firstVisible.scrollIntoView({ behavior: 'smooth', block: 'center' }), 250);
      }
      window.history.replaceState({}, '', '/');
    }
  } catch (_) {}

  // Catálogo local de respaldo inmediato; después MongoDB será la fuente principal.
  renderProducts();

  function normalizeCatalogCategory(value){
    const key=String(value||'games').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]/g,'');
    if(['giftcard','giftcards','tarjetaregalo','tarjetasregalo'].includes(key))return 'giftcards';
    if(['subscription','subscriptions','suscripcion','suscripciones'].includes(key))return 'subscriptions';
    return 'games';
  }

  function mapApiProduct(item){
    const id=String(item.productId||item.id||'').trim().toLowerCase();
    const base=DEFAULT_PRODUCTS.find(product=>product.id===id);
    const packages=Array.isArray(item.packages)?item.packages.filter(p=>p&&p.active!==false&&p.priceBs!==null&&p.priceBs!==undefined&&p.priceBs!==''&&Number.isFinite(Number(p.priceBs))&&Number(p.priceBs)>0):[];
    const prices=packages.map(p=>Number(p.priceBs));
    const directRaw=item.priceBs??item.startingPrice??item.price;
    const directPrice=directRaw===null||directRaw===undefined||directRaw===''?NaN:Number(directRaw);
    const fallbackPrice=Number.isFinite(directPrice)&&directPrice>0?directPrice:(base?.price??null);
    return {
      id,name:String(item.name||base?.name||item.productId||'Producto'),
      category:normalizeCatalogCategory(item.category||base?.category||'games'),
      rating:item.rating==null?String(base?.rating||''):String(item.rating),
      sales:String(item.sales||base?.sales||'0 vendidos'),
      price:prices.length?Math.min(...prices):fallbackPrice,
      currency:String(item.currency||base?.currency||'Bs '),
      image:String(item.image||item.coverImage||base?.image||''),
      popular:item.popular===undefined?Boolean(base?.popular):Boolean(item.popular),
      maintenance:Boolean(item.maintenance),
      active:item.active!==false,
      coverLabel:String(item.name||base?.coverLabel||item.productId||''),
      coverAlt:String(item.name||base?.coverAlt||'')
    };
  }

  async function loadRemoteCatalog(){
    const controller=new AbortController(),timeout=window.setTimeout(()=>controller.abort(),7000);
    try{
      const response=await fetch(API_BASE+'/api/catalogo',{headers:{Accept:'application/json'},cache:'no-store',signal:controller.signal});
      if(!response.ok)throw new Error('Catálogo API HTTP '+response.status);
      const data=await response.json();
      if(data.success!==true||!Array.isArray(data.products))throw new Error('Catálogo inválido');
      const remote=data.products.map(mapApiProduct).filter(product=>product.id);
      // Una respuesta vacía no debe borrar de golpe el catálogo local de respaldo.
      if(remote.length){products=remote;renderProducts();return true;}
      console.warn('[STRIX] La API devolvió un catálogo vacío; se conserva el catálogo local.');
      return false;
    }catch(error){
      console.warn('[STRIX] Catálogo no disponible',error);return false;
    }finally{
      window.clearTimeout(timeout);
      window.dispatchEvent(new CustomEvent('strix:catalog-ready'));
    }
  }
  window.strixLoadRemoteCatalog=loadRemoteCatalog;

  // La IP se detecta exclusivamente en el backend; aquí solo enviamos un ID temporal.
  function initVisitorTracking(){
    let sessionId='';
    try{
      sessionId=sessionStorage.getItem('strix.visitor.session')||'';
      if(!sessionId){
        sessionId=window.crypto&&typeof window.crypto.randomUUID==='function'?window.crypto.randomUUID():
          'v-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+'-'+Math.random().toString(36).slice(2);
        sessionStorage.setItem('strix.visitor.session',sessionId);
      }
    }catch(_){sessionId='v-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);}
    const ping=()=>{
      if(document.visibilityState==='hidden')return;
      fetch(API_BASE+'/api/visitors/ping',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({sessionId,path:window.location.pathname||'/',title:document.title||'STRIX Store'}),
        keepalive:true
      }).catch(()=>{});
    };
    ping();
    const heartbeat=window.setInterval(ping,25000);
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')ping();});
    window.addEventListener('pagehide',()=>window.clearInterval(heartbeat),{once:true});
    window.addEventListener('pageshow',ping);
  }
  initVisitorTracking();

  // Solo anima la franja verde inferior del header; no aplica brillo al logo.
  function initHeaderLight() {
    const track = document.querySelector('.header-light-track');
    const light = document.querySelector('.header-light');
    if (!track || !light || typeof light.animate !== 'function') return;
    let animation;
    let resizeTimer;
    const start = () => {
      if (animation) animation.cancel();
      const trackWidth = track.getBoundingClientRect().width;
      const beamWidth = light.getBoundingClientRect().width || 320;
      if (!trackWidth) return;
      animation = light.animate([
        { transform: `translate3d(${-beamWidth}px,0,0)`, opacity: 0, offset: 0 },
        { transform: `translate3d(${-beamWidth * .62}px,0,0)`, opacity: .95, offset: .075 },
        { transform: `translate3d(${trackWidth - beamWidth * .38}px,0,0)`, opacity: 1, offset: .91 },
        { transform: `translate3d(${trackWidth}px,0,0)`, opacity: 0, offset: 1 }
      ], { duration: 4600, iterations: Infinity, easing: 'linear' });
    };
    start();
    window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(start, 140); }, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initHeaderLight, { once: true });
  else initHeaderLight();
})();
