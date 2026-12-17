'use strict';
const SW_VERSION='strix-push-v1';
self.addEventListener('install',event=>{self.skipWaiting();});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim());});
self.addEventListener('fetch',event=>{
  if(event.request.mode==='navigate'){
    event.respondWith(fetch(event.request).catch(()=>new Response('<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>STRIX sin conexión</title><body style="margin:0;background:#050605;color:#f5f7f2;font:16px system-ui;display:grid;min-height:100vh;place-items:center;text-align:center"><main><h1 style="color:#c6ff00">STRIX</h1><p>Necesitas conexión a Internet para utilizar STRIX.</p><button onclick="location.reload()" style="padding:12px 18px;background:#c6ff00;border:0;border-radius:10px;font-weight:700">Reintentar</button></main></body></html>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
  }
});
self.addEventListener('push',event=>{
 let data={};try{data=event.data?event.data.json():{};}catch(_){data={body:event.data?.text()||'Tienes una novedad en STRIX.'};}
 const title=data.title||'STRIX Store';
 const options={body:data.body||'Tienes una nueva notificación.',icon:data.icon||'/favicon.png',badge:data.badge||'/favicon.png',tag:data.tag||'strix-notification',renotify:true,data:{url:data.url||'/admin.html'}};
 event.waitUntil(self.registration.showNotification(title,options));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 const target=new URL(event.notification.data?.url||'/admin.html',self.location.origin).href;
 event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  for(const client of list){if(new URL(client.url).origin===self.location.origin){client.navigate(target);return client.focus();}}
  return self.clients.openWindow(target);
 }));
});
