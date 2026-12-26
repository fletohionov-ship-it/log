const version='vulft-dashboard-3-1';
const root=self.registration.scope;
const home=new URL('./',root).href;
const files=['./','./vulft-192.png','./vulft-512.png','./manifest.webmanifest'].map(p=>new URL(p,root).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('vulft-dashboard-')&&name!==version)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.search='';
 if(e.request.method!=='GET'||(!files.includes(u.href)&&u.href!==home+'index.html'))return;
 const key=u.href===home+'index.html'?home:u.href;
 e.respondWith((async()=>{
  const c=await caches.open(version);
  try{
   const res=await fetch(e.request);
   if(res.ok)await c.put(key,res.clone());
   return res;
  }catch{return (await c.match(key))||Response.error()}
 })());
});
