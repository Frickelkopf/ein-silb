// Offline-Speicher: Netz zuerst, damit Updates ankommen, sonst aus dem Speicher.
const V='einsilb-e40fda5d', F=["./", "index.html", "karten.js", "manifest.webmanifest", "bowlby.woff2", "alegreya-500.woff2", "alegreya-800.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "luke.html", "luke.webmanifest", "luke-180.png", "luke-192.png", "luke-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('einsilb-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const alt=()=>caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):undefined));
  e.respondWith(Promise.race([fetch(e.request),new Promise((_,n)=>setTimeout(n,3000))]).catch(()=>alt().then(r=>r||fetch(e.request))));
});
