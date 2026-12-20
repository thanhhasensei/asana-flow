// Có mạng: luôn lấy bản mới nhất. Mất mạng: dùng bản đã lưu.
const C='asana-flow-v1',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'],CSS='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Be+Vietnam+Pro:wght@400;500;600&display=swap';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{
  const c=await caches.open(C);await c.addAll(FILES);
  try{const r=await fetch(CSS);await c.put(CSS,r.clone());const u=[...new Set([...(await r.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))];await Promise.allSettled(u.map(x=>c.add(x)))}catch{}
})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('asana-flow-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  const o={ignoreVary:true,ignoreSearch:q.mode==='navigate'};
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(q.url,o).then(r=>r||fetch(q)));return}
  if(u.origin!==location.origin)return;
  if(u.pathname.includes('/giong/')){e.respondWith(caches.match(q).then(async r=>{if(r)return r;r=await fetch(q);if(r.status===200){const c=await caches.open(C);await c.put(q,r.clone())}return r}));return}// giọng thu không đổi nên dùng bản đã lưu
  e.respondWith((async()=>{try{const r=await fetch(q,{cache:'no-cache'});if(r.ok){const c=await caches.open(C);await c.put(q.mode==='navigate'?u.origin+u.pathname:q,r.clone())}return r}catch(x){return await caches.match(q.mode==='navigate'?u.origin+u.pathname:q,o)||q.mode==='navigate'&&await caches.match('./')||Response.error()}})());
});
