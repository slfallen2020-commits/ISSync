// Keeps a copy of the app itself so it can open offline. Network first, so updates show up.
const SHELL='issync-shell-v1',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(SHELL).then(c=>c.put(e.request,copy))}return r})
    .catch(async()=>await caches.match(e.request,{ignoreSearch:true})||Response.error()))});
