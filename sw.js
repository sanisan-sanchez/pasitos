// Guarda Pasitos en el móvil para abrirla sin cobertura. Cambia la versión al publicar.
const C='pasitos-v20', F=['./','index.html','manifest.json','logo-180.png','logo-512.png','letra.woff2',...'arbol nenufar sombra hojas luz hierba colinas cordero patos flores lirio agua cielo botas ovejas vacas sendero'.split(' ').map(n=>n+'.webp')];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
