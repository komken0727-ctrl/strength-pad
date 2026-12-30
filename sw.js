const CACHE="strength-calc-pad-c685769af631",MINE="strength-calc-pad-",FILES=["./index.html","./manifest.webmanifest","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(MINE)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!=="GET"||u.origin!==location.origin)return;
const key=q.mode==="navigate"?new URL("./index.html",self.registration.scope).href:u.origin+u.pathname;
e.respondWith(caches.open(CACHE).then(c=>c.match(key)).then(r=>r||fetch(q)))});
