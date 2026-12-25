// Keeps no copies of anything. It is here so that phones offer a real install,
// and so that the newest page always shows, never a remembered one.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.mode==="navigate")e.respondWith(fetch(e.request.url,{cache:"no-cache"}).catch(()=>fetch(e.request)))});
