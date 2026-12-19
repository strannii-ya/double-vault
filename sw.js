const key='drawn-home-20261220-03';
const list=['./','./index.html','./play.html','./house.webp','./game.webmanifest','./icon.png','./icon192.png','./apple.png','./ink.woff'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
const cache=await caches.open(key);
await cache.addAll(list.map(path=>new Request(path,{cache:'reload'})));
await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
for(const k of await caches.keys())if(k.startsWith('drawn-home-')&&k!==key)await caches.delete(k);
await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
const req=event.request;
if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
event.respondWith((async()=>{
const store=await caches.open(key);
const val=await store.match(req,{ignoreSearch:true});
if(req.mode==='navigate'){
 const url=new URL(req.url);url.search='';url.hash='';
 try{const res=await fetch(req,{cache:'no-cache',signal:AbortSignal.timeout(3800)});
 if(res.ok){await store.put(url.href,res.clone());return res}
 return val||res
 }catch(e){return val||store.match('./')}
}
return val||fetch(req)
})())
})
