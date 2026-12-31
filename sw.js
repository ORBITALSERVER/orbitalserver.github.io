const C='ts-v1',T='sun mercury venus earth earth_clouds moon mars jupiter saturn uranus neptune'.split(' ');
const F=['tatasurya3d.html','galaksi.js','komet.js','rasi.js','satelit.js','fenomena.js','menu.js','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',...T.map(n=>'assets/tekstur/'+n+'.jpg')];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(clients.claim());
self.onfetch=e=>{const r=e.request;if(r.method!=='GET')return;
e.respondWith(fetch(r).then(s=>{if(s.ok){const k=s.clone();caches.open(C).then(c=>c.put(r,k))}return s}).catch(()=>caches.match(r,{ignoreSearch:true})))};
