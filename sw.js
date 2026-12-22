'use strict';
const CACHE='erminia-shell-v1-configurata'; // aumentare ad ogni pubblicazione
const ASSETS=['./','./index.html','./style.css','./app.js','./config.js','./manifest.webmanifest','./icons/cascina.svg','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(x=>new Request(x,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('erminia-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Non intercetta mai POST/API. La coda risiede in IndexedDB ed è inviata dall'app attiva.
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;if(r.mode==='navigate'){e.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(x=>x||fetch(r)));return;}e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(x=>x||fetch(r)));});
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting();});
