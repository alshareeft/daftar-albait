const C='pdf-editor-app',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),scope=new URL('./',self.location);
 if(u.origin!==scope.origin)return;
 if(e.request.method==='POST'&&u.pathname===scope.pathname+'share'){e.respondWith((async()=>{const f=(await e.request.formData()).get('file');if(f&&f.size){const c=await caches.open('shared-file');await c.put('file',new Response(f,{headers:{'content-type':'application/pdf','x-name':encodeURIComponent(f.name||'')}}))}return Response.redirect('./?shared=1',303)})());return}
 if(e.request.method!=='GET')return;
 e.respondWith((async()=>{const c=await caches.open(C),k=e.request.mode==='navigate'?'./':e.request,hit=await c.match(k),net=fetch(k,{cache:'no-cache'}).then(r=>{if(r.ok&&!r.redirected)c.put(k,r.clone());return r});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net})())});
