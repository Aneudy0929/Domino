// Primero internet (para recibir actualizaciones); sin conexión usa la copia guardada.
const C='domino-v2';
const F=['./','index.html','manifest.webmanifest','icono-180.png','icono-192.png','icono-512.png',...['capicua','ganador','pase','adelante','mas25','pop','pollona','salto'].map(n=>'s/'+n+'.mp3')];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin||e.request.headers.has('range'))return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
