const CACHE='carnet-v1';
const FILES=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.81.1/dist/umd/supabase.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Internet d'abord (toujours la dernière version), la copie gardée si hors connexion
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.hostname.endsWith('.supabase.co'))return;
 e.respondWith(fetch(r).then(res=>{
  if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}
  return res;
 }).catch(()=>caches.match(r,{ignoreSearch:u.origin===location.origin})));
});
