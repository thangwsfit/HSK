// Cache only Hán Lộ app assets. Progress remains in localStorage.
const CACHE='hanlo-app-v4.3.0';
const ASSETS=["./", "index.html", "assets/app-v43.css", "assets/app-v43.js", "data/lessons-base.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "data/NOTICE.md", "data/ARPHICPL.TXT", "data/hsk-01.js", "data/hsk-02.js", "data/hsk-03.js", "data/hsk-04.js", "data/hsk-05.js", "data/hsk-06.js", "data/hsk-07.js", "data/hsk-08.js", "data/hsk-09.js", "data/hsk-10.js", "data/hsk-11.js", "data/practice.js", "data/lessons-hsk1.js", "data/strokes.js", "data/assessments.js", "data/lessons-hsk23.js", "data/strokes-extra.js", "data/lessons-v15.js", "data/practice-v15.js", "data/strokes-v15-1.js", "data/strokes-v15-2.js", "data/strokes-v15-3.js", "data/strokes-v15-4.js", "data/lessons-v16.js", "data/practice-v16.js", "data/strokes-v16-1.js", "data/strokes-v16-2.js", "data/strokes-v16-3.js", "data/strokes-v16-4.js", "data/strokes-v16-5.js", "data/strokes-v16-6.js", "data/strokes-v16-7.js", "data/strokes-v16-8.js", "data/lessons-v17.js", "data/practice-v17.js", "data/strokes-v17-1.js", "data/strokes-v17-2.js", "data/strokes-v17-3.js", "data/strokes-v17-4.js", "data/strokes-v17-5.js", "data/strokes-v17-6.js", "data/strokes-v17-7.js", "data/strokes-v17-8.js", "data/strokes-v17-9.js", "data/strokes-v17-10.js", "data/strokes-v17-11.js", "data/strokes-v17-12.js", "data/placement-v18.js", "data/interactive-v19.js", "data/curriculum-v20.js","data/learning-v21.js","data/learning-v22.js","data/learning-v23.js","data/lessons-v24.js","data/lessons-v25.js","data/lessons-v26.js","data/lessons-v27.js","data/lessons-v28.js","data/lessons-v29.js","data/dialogues-v29.js","data/lessons-v30.js","data/detail-v31.js","data/detail-v32.js","data/detail-v33.js","data/detail-v34.js","data/intermediate-v35.js","data/advanced-v36.js","data/advanced-v37.js","data/advanced-v38.js","data/assessment-v39.js","data/conversations-v41.js","data/writing-v42.js"];
// 4.2 data scripts are byte-identical in 4.3; reuse them during an upgrade.
const PRIOR='hanlo-app-v4.2.0';
async function installAssets(){
 const target=await caches.open(CACHE),keys=await caches.keys(),prior=keys.includes(PRIOR)?await caches.open(PRIOR):null,missing=[];
 try{
  for(const p of ASSETS){let cached=prior&&p.startsWith('data/')&&p.endsWith('.js')?await prior.match(p):null;if(cached&&cached.ok)await target.put(p,cached);else missing.push(new Request(p,{cache:'reload'}))}
  await target.addAll(missing);await self.skipWaiting();
 }catch(e){await caches.delete(CACHE);throw e}
}
self.addEventListener('install',e=>e.waitUntil(installAssets()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('hanlo-app-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url),scope=new URL(self.registration.scope);
 if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 if(req.mode==='navigate'){e.respondWith(fetch(req).then(r=>{if(!r.ok)throw Error('network');return r}).catch(async()=>{const c=await caches.open(CACHE);return (await c.match('index.html'))||Response.error()}));return}
 const key=ASSETS.find(p=>new URL(p,scope).pathname===url.pathname);
 if(!key)return;
 if(key.startsWith("assets/")||key.startsWith("data/")&&key.endsWith(".js")){e.respondWith(caches.open(CACHE).then(async c=>(await c.match(key))||fetch(req)));return}
 e.respondWith(fetch(req).then(r=>r.ok?r:Promise.reject(new Error('network'))).catch(async()=>{const c=await caches.open(CACHE);return (await c.match(key))||Response.error()}));
});
