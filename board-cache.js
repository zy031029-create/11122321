'use strict';
const nameOfCache='o2o-11122321-public-v1';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||req.mode!=='navigate')return;
 const scope=self.registration.scope,href=new URL(req.url);
 if(href.search||![scope,scope+'index.html',scope+'2025.html'].includes(href.href))return;
 const key=href.href===scope+'index.html'?scope:href.href;
 event.respondWith((async()=>{
  let page;
  try{page=await (await caches.open(nameOfCache)).match(key)}catch{}
  if(page&&req.cache!=='reload'&&req.cache!=='no-cache')return page;
  try{return await fetch(req)}catch(err){if(page)return page;throw err}
 })());
});
