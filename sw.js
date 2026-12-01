const V='inv-v1',CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png'],
LIBS=['https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js','https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all([c.addAll(CORE),...LIBS.map(u=>fetch(u,{mode:'cors'}).then(r=>c.put(u,r)).catch(()=>{}))])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 if(new URL(q.url).origin===location.origin)e.respondWith(fetch(q).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(q,cp));return r}).catch(()=>caches.match(q)));
 else e.respondWith(caches.match(q).then(m=>m||fetch(q).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(q,cp));return r})))});
