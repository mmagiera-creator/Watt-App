// Offline-Betrieb: App-Dateien liegen fest im Speicher, Kartenkacheln im eigenen Fach.
const V='watt-12',TILES='karte-1',CORE=['./','manifest.webmanifest','icon-192.png','icon-512.png','lib/leaflet.js','lib/leaflet.css','lib/fonts/fonts.css','lib/fonts/b400.woff2','lib/fonts/b500.woff2','lib/fonts/b600.woff2','lib/fonts/s600.woff2','lib/fonts/s700.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('watt-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.hostname==='freenauticalchart.net'){e.respondWith(caches.open(TILES).then(c=>c.match(r.url,{ignoreVary:true})).then(h=>h||fetch(r)));return}
 if(u.origin!==location.origin||u.pathname.endsWith('/faehre.json'))return;
 if(r.mode==='navigate'){e.respondWith(caches.open(V).then(c=>c.match('./')).then(h=>h||fetch(r)));return}
 e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(h=>h||fetch(r)))});
