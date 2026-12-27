self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// নেট থেকে আগে আনে, নেট না থাকলে সংরক্ষিত কপি দেখায়
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();if(r.ok)caches.open('almaruf-v1').then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));
});
