(() => {
  'use strict';
  const input=document.getElementById('store-search'),box=input?.closest('.search-box');
  if(!input||!box)return;
  const header=box.closest('header');
  const API='https://jxseph-backend.onrender.com';
  const clear=box.querySelector('.search-clear');
  const results=document.createElement('div');results.className='strix-search-results';results.hidden=true;box.appendChild(results);
  const style=document.createElement('style');
  style.textContent=`
    .search-box{position:relative}
    .strix-search-results{position:absolute;top:calc(100% + 9px);left:0;width:min(420px,calc(100vw - 32px));max-height:min(65vh,520px);overflow:auto;padding:7px;background:#090d09;border:1px solid rgba(198,255,0,.22);border-radius:13px;box-shadow:0 18px 50px rgba(0,0,0,.55);z-index:10001}
    .strix-search-results[hidden]{display:none}
    .strix-search-result{width:100%;display:flex;align-items:center;gap:11px;padding:9px;border:0;border-radius:9px;background:transparent;color:#f5f7f2;text-align:left;cursor:pointer}
    .strix-search-result:hover,.strix-search-result:focus-visible{background:rgba(198,255,0,.08);outline:none}
    .strix-search-result img,.strix-search-result-icon{width:40px;height:40px;flex:0 0 40px;object-fit:cover;border-radius:8px;background:#151a14}
    .strix-search-result-icon{display:grid;place-items:center;color:#c6ff00}
    .strix-search-result span:nth-child(2){display:flex;flex:1;min-width:0;flex-direction:column;gap:3px}
    .strix-search-result strong{font-size:12px}
    .strix-search-result small{font-size:10px;color:#899187}
    .strix-search-result>i{color:#899187;font-size:11px}
    .strix-search-empty{padding:16px 12px;color:#a3aa9d;font-size:12px;text-align:center}
    .search-box .search-clear{display:none;align-items:center;justify-content:center;flex:0 0 24px;width:24px;height:24px;min-width:24px;margin:0 0 0 6px;padding:0;border:0;border-radius:6px;background:transparent;color:#92988c;font-size:14px;line-height:1;cursor:pointer}
    .search-box.has-query .search-clear{display:flex}
    .search-box .search-clear:hover,.search-box .search-clear:focus-visible{background:rgba(198,255,0,.08);color:#c6ff00;outline:none}
    @keyframes strixSearchReveal{0%{opacity:0;transform:translateX(-50%) scaleX(.88);box-shadow:0 0 0 rgba(198,255,0,0)}65%{opacity:1;transform:translateX(-50%) scaleX(1.015);box-shadow:0 0 22px rgba(198,255,0,.22)}100%{opacity:1;transform:translateX(-50%) scaleX(1);box-shadow:0 0 0 rgba(198,255,0,0)}}
    @media(max-width:700px){
      header.search-open{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
      header.search-open .brand,header.search-open .profile-button,header.search-open .action-button{visibility:hidden!important;pointer-events:none!important}
      header.search-open .search-box.is-open{position:fixed!important;top:10px!important;left:50%!important;right:auto!important;width:calc(100vw - 32px)!important;max-width:560px!important;min-width:0!important;height:44px!important;margin:0!important;padding:0 14px!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:10px!important;box-sizing:border-box!important;z-index:10000!important;transform:translateX(-50%)!important;overflow:visible!important;background:#101510!important;border:1px solid rgba(198,255,0,.5)!important;border-radius:12px!important;will-change:opacity,transform,box-shadow;animation:str ixSearchReveal .52s cubic-bezier(.16,1,.3,1) both}
      header.search-open .search-box.is-open>i{display:inline-block!important;flex:0 0 auto!important;font-size:15px!important}
      header.search-open .search-box.is-open input{display:block!important;flex:1 1 auto!important;width:0!important;min-width:0!important;font-size:13px!important}
      header.search-open .search-box .strix-search-results{position:absolute!important;top:calc(100% + 9px)!important;left:0!important;right:0!important;width:100%!important;max-width:none!important;box-sizing:border-box!important;max-height:min(65vh,520px)!important;overflow:auto!important;z-index:10001!important}
      .search-box:not(.is-open) .search-clear{display:none!important}
    }
    @media(max-width:700px){.strix-search-results{left:0!important;width:100%!important}}
  `.replace('str ixSearchReveal','strixSearchReveal');
  document.head.appendChild(style);
  const DEFAULT_IMAGES={
    'free-fire':'/images/games/free-fire.webp','roblox':'/images/games/roblox.png','bloodstrike':'/images/games/bloodstrike.png',
    'mobile-legends':'/images/games/mobile-legends.webp','arena-breakout':'/images/games/arena-breakout.webp',
    'valorant-points':'/images/games/valorant-points.webp','genshin-impact':'/images/games/genshin-impact.webp',
    'pubg-mobile':'/images/games/pubg-mobile.webp','clash-of-clans':'/images/games/clash-of-clans.png',
    'clash-royale':'/images/games/clash-royale.png','minecraft-pc':'/images/games/minecraft-pc.webp',
    'brawl-stars':'/images/games/brawl-stars.webp','playstation':'/images/giftcards/playstation.png',
    'xbox':'/images/giftcards/xbox.png','nintendo':'/images/giftcards/nintendo.png','steam':'/images/giftcards/steam.png',
    'eneba':'/images/giftcards/eneba.png','discord-nitro':'/images/giftcards/discord-nitro.webp',
    'spotify':'/images/subscriptions/spotify.png','canva':'/images/subscriptions/canva.webp',
    'duolingo':'/images/subscriptions/duolingo.webp','netflix':'/images/subscriptions/netflix.png',
    'hbo-max':'/images/subscriptions/hbomax.png','disney-plus':'/images/subscriptions/disney+.png'
  };
  const imageSource=(value,id)=>{
    const raw=String(value||'').trim();
    if(!raw)return DEFAULT_IMAGES[id]||'';
    if(/^(?:https?:|data:|blob:)/i.test(raw))return raw;
    return '/'+raw.replace(/^\\.\\//,'').replace(/^(?:\\.\\.\\/)+/,'').replace(/^\\/+/, '');
  };
  let products=[];
  const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const destination=id=>'../../productos/'+(id==='free-fire'?'freefire':String(id||'').toLowerCase())+'/index.html';
  const render=()=>{
    const term=normalize(input.value.trim());
    box.classList.toggle('has-query',!!term);
    if(!term){results.hidden=true;return}
    const found=products.filter(p=>p.active!==false&&normalize(p.name+' '+p.id+' '+p.category).includes(term)).slice(0,8);
    results.innerHTML=found.length?found.map(p=>'<button type="button" class="strix-search-result" data-id="'+String(p.id).replace(/["&<>]/g,'')+'" '+(p.maintenance?'disabled aria-disabled="true"':'')+'>'+(p.image?'<img src="'+String(p.image).replace(/["<>]/g,'')+'" alt="">':'<span class="strix-search-result-icon"><i class="fa-solid fa-gamepad"></i></span>')+'<span><strong>'+String(p.name).replace(/[&<>"]/g,'')+'</strong><small>'+(p.category==='giftcards'?'Gift Card':p.category==='subscriptions'?'Suscripción':'Recarga de juego')+(p.maintenance?' · EN MANTENIMIENTO':'')+'</small></span><i class="fa-solid fa-arrow-up-right-from-square"></i></button>').join(''):'<div class="strix-search-empty">No encontramos productos con ese nombre.</div>';
    results.hidden=false;
  };
  const openSearch=()=>{if(!matchMedia('(max-width:700px)').matches)return;box.classList.add('is-open');header?.classList.add('search-open');input.focus()};
  const closeSearch=()=>{box.classList.remove('is-open');header?.classList.remove('search-open')};
  input.addEventListener('input',render);
  clear?.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();input.value='';render();input.focus()});
  box.addEventListener('click',event=>{if(matchMedia('(max-width:700px)').matches&&!box.classList.contains('is-open')&&event.target!==input)openSearch()});
  results.addEventListener('click',event=>{const button=event.target.closest('[data-id]');if(!button||button.disabled)return;const product=products.find(p=>p.id===button.dataset.id);if(product)location.href=destination(product.id)});
  input.addEventListener('keydown',event=>{if(event.key==='Escape'){input.value='';render();input.blur();closeSearch()}if(event.key==='Enter'){const term=normalize(input.value.trim()),found=products.filter(p=>p.active!==false&&normalize(p.name+' '+p.id).includes(term));if(found.length===1&&!found[0].maintenance)location.href=destination(found[0].id)}});
  document.addEventListener('click',event=>{if(!box.contains(event.target)){results.hidden=true;closeSearch()}});
  document.addEventListener('keydown',event=>{if(event.key==='/'&&!/input|textarea/i.test(document.activeElement?.tagName||'')){event.preventDefault();openSearch()}});
  fetch(API+'/api/catalogo',{headers:{Accept:'application/json'},cache:'no-store'}).then(r=>r.json()).then(data=>{
    products=(Array.isArray(data.products)?data.products:[]).map(item=>({id:String(item.productId||item.id||''),name:String(item.name||item.productId||'Producto'),category:String(item.category||'games'),image:imageSource(item.image||item.imageUrl||item.image_url||item.coverImage||item.cover_image||'',String(item.productId||item.id||'')),maintenance:item.maintenance===true||item.maintenance===1||String(item.maintenance).toLowerCase()==='true',active:item.active!==false&&String(item.active).toLowerCase()!=='false'})).filter(p=>p.id);
  }).catch(()=>{products=[{id:'free-fire',name:'Free Fire',category:'games',image:'../../images/games/free-fire.webp',maintenance:false,active:true}]});
})();
