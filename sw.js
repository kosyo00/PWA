
const base=self.registration.scope, prefix='haru:'+base+':', key=prefix+'1';
const assets=['index.html','manifest.json','180.png','192.png','512.png'].map(x=>new URL(x,base).href);
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(assets.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
self.onfetch=e=>{
 const url=e.request.url.split('?')[0],target=url===base?assets[0]:url;
 if(e.request.method!=='GET'||!assets.includes(target))return;
 e.respondWith((async()=>{
 const c=await caches.open(key);
 if(target===assets[0]){
 try{const r=await fetch(target,{cache:'no-cache'});if(r.ok&&!r.redirected){await c.put(target,r.clone());return r}}catch{}
 }
 return await c.match(target)||fetch(e.request);
 })());
};
