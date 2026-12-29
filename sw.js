// 화면 파일만 보관합니다. 가계부 기록은 보관하지 않습니다.
const N='ledger-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ledger-')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(N).then(k=>k.put(r,c)))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||Response.error())))});
