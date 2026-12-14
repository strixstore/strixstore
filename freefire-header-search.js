(() => {
  'use strict';
  const input=document.getElementById('store-search'),box=input?.closest('.search-box');
  if(!input||!box)return;
  const API='https://jxseph-backend.onrender.com';
  const results=document.createElement('div');results.className='strix-search-results';results.hidden=true;box.appendChild(results);
  const style=document.createElement('style');style.textContent='.strix-search-results{position:absolute;top:calc(100% + 9px);left:0;width:min(420px,calc(100vw - 32px));max-height:min(65vh,520px);overflow:auto;padding:7px;background:#090d09;border:1px solid rgba(198,255,0,.22);border-radius:13px;box-shadow:0 18px 50px rgba(0,0,0,.55);z-index:100}.strix-search-results[hidden]{display:none}.strix-search-result{width:100%;display:flex;align-items:center;gap:11px;padding:9px;border:0;border-radius:9px;background:transparent;color:#f5f7f2;text-align:left;cursor:pointer}.strix-search-result:hover{background:rgba(198,255,0,.08)}.strix-search-result img,.strix-search-result-icon{width:40px;height:40px;flex:0 0 40px;object-fit:cover;border-radius:8px;background:#151a14}.strix-search-result span:nth-child(2){display:flex;flex:1;min-width:0;flex-direction:column;gap:3px}.strix-search-result strong{font-size:12px}.strix-search-result small{font-size:10px;color:#899187}.strix-search-result>i{color:#899187;font-size:11px}.strix-search-empty{padding:16px 12px;color:#a3aa9d;font-size:12px;text-align:center}@media(max-width:700px){.strix-search-results{left:0!important;width:100%!important}}';document.head.appendChild(style);
  let products=[];
  const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const destination=id=>'../../productos/'+(id==='free-fire'?'freefire':String(id||'').toLowerCase())+'/index.html';
  const render=()=>{
    const term=normalize(input.value.trim());if(!term){results.hidden=true;return}
    const found=products.filter(p=>p.active!==false&&normalize(p.name+' '+p.id+' '+p.category).includes(term)).slice(0,8);
    results.innerHTML=found.length?found.map(p=>'<button type="button" class="strix-search-result" data-id="'+String(p.id).replace(/["&<>]/g,'')+'" '+(p.maintenance?'disabled aria-disabled="true"':'')+'>'+(p.image?'<img src="'+String(p.image).replace(/["<>]/g,'')+'" alt="">':'<span class="strix-search-result-icon"><i class="fa-solid fa-gamepad"></i></span>')+'<span><strong>'+String(p.name).replace(/[&<>"]/g,'')+'</strong><small>'+(p.category==='giftcards'?'Gift Card':p.category==='subscriptions'?'Suscripción':'Recarga de juego')+(p.maintenance?' · EN MANTENIMIENTO':'')+'</small></span><i class="fa-solid fa-arrow-up-right-from-square"></i></button>').join(''):'<div class="strix-search-empty">No encontramos productos con ese nombre.</div>';
    results.hidden=false;
  };
  input.addEventListener('input',render);
  results.addEventListener('click',event=>{const button=event.target.closest('[data-id]');if(!button||button.disabled)return;const product=products.find(p=>p.id===button.dataset.id);if(product)location.href=destination(product.id)});
  input.addEventListener('keydown',event=>{if(event.key==='Escape'){input.value='';render();box.classList.remove('is-open');box.closest('header')?.classList.remove('search-open')}});
  document.addEventListener('click',event=>{if(!box.contains(event.target))results.hidden=true});
  fetch(API+'/api/catalogo',{headers:{Accept:'application/json'},cache:'no-store'}).then(r=>r.json()).then(data=>{
    products=(Array.isArray(data.products)?data.products:[]).map(item=>({id:String(item.productId||item.id||''),name:String(item.name||item.productId||'Producto'),category:String(item.category||'games'),image:String(item.image||item.coverImage||''),maintenance:item.maintenance===true||item.maintenance===1||String(item.maintenance).toLowerCase()==='true',active:item.active!==false&&String(item.active).toLowerCase()!=='false'})).filter(p=>p.id);
  }).catch(()=>{products=[{id:'free-fire',name:'Free Fire',category:'games',image:'../../images/games/free-fire.webp',maintenance:false,active:true}]});
})();