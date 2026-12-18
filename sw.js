// Cache only Hán Lộ app assets. Progress remains in localStorage.
const CACHE='hanlo-app-v1.5.0';
const ASSETS=["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "data/NOTICE.md", "data/ARPHICPL.TXT", "data/hsk-01.js", "data/hsk-02.js", "data/hsk-03.js", "data/hsk-04.js", "data/hsk-05.js", "data/hsk-06.js", "data/hsk-07.js", "data/hsk-08.js", "data/hsk-09.js", "data/hsk-10.js", "data/hsk-11.js", "data/practice.js", "data/lessons-hsk1.js", "data/strokes.js", "data/assessments.js", "data/lessons-hsk23.js", "data/strokes-extra.js", "data/lessons-v15.js", "data/practice-v15.js", "data/strokes-v15-1.js", "data/strokes-v15-2.js", "data/strokes-v15-3.js", "data/strokes-v15-4.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('hanlo-app-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url),scope=new URL(self.registration.scope);
 if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 if(req.mode==='navigate'){e.respondWith(fetch(req).catch(async()=>{const c=await caches.open(CACHE);return c.match('index.html')}));return}
 const key=ASSETS.find(p=>new URL(p,scope).pathname===url.pathname);
 if(!key)return;
 e.respondWith(fetch(req).then(r=>r.ok?r:Promise.reject(new Error('network'))).catch(async()=>{const c=await caches.open(CACHE);return (await c.match(key))||Response.error()}));
});
