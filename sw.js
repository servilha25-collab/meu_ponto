/* Meu Ponto: usa sempre a versão nova quando há internet; sem internet, usa a cópia guardada */
const CACHE='meu-ponto-v2';
const ARQUIVOS=['./','index.html','manifest.webmanifest','privacidade.html','icon-192.png','icon-512.png','maskable-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(ARQUIVOS.map(a=>c.add(new Request(a,{cache:'reload'}))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('meu')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const copia=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copia)))}return res}).catch(async()=>await caches.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await caches.match('index.html'):Response.error())))});
