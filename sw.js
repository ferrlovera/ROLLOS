// Guarda la app en el celular para usarla sin internet. Las fotos nunca pasan por la red.
const C='rollos-1',F=['./','index.html','luts.json','muestra.jpg','manifest.webmanifest','letra-400.woff2','letra-600.woff2','letra-700.woff2','icono-180.png','icono-192.png','icono-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('rollos-')&&k!=C)await caches.delete(k);await clients.claim()})()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!=location.origin)return;
 if(e.request.method=='POST'&&u.pathname.endsWith('/compartir')){e.respondWith((async()=>{const d=await e.request.formData(),c=await caches.open('entrada');let i=0;
  for(const f of d.getAll('fotos'))await c.put('foto-'+i++,new Response(f,{headers:{'content-type':f.type,'x-nombre':encodeURIComponent(f.name)}}));return Response.redirect('./?compartida=1',303)})());return}
 if(e.request.method!='GET')return;
 e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(e.request,{ignoreSearch:true}),n=fetch(e.request).then(r=>{if(r.ok)c.put(u.origin+u.pathname,r.clone());return r});
  if(h){e.waitUntil(n.catch(()=>{}));return h}return n})())});
