const C='zone-rouge';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Réseau d'abord : chaque mise à jour arrive ; le cache ne sert que hors connexion.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith('http'))return;
e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok||res.type=='opaque'){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,copy)))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});
