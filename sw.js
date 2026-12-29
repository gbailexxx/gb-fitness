// Ao mudar qualquer arquivo do app, aumente a versão.
const V='app-52',F=['./','alimentos.json','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png',...['seg','ter','qua','qui','sex'].map(k=>'capas/'+k+'.jpg')];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='fotos').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope)||/\.ics$/.test(new URL(e.request.url).pathname))return;
 e.respondWith((e.request.mode==='navigate'?caches.match(new URL('./',self.registration.scope).href):caches.match(e.request)).then(r=>r||fetch(e.request)))});
