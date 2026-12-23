// Caches the app only. Journals stay in IndexedDB and never pass through here.
const cacheName='journal-app-e72468ae9d'
const files=["assets/caveat-latin-400-normal-D6LQsQ_v.woff2","assets/caveat-latin-ext-400-normal-D7hBUiug.woff2","assets/desk-birch-DomNEzEw.webp","assets/desk-ebony-y9nbkUay.webp","assets/desk-oak-lN_RsslR.webp","assets/desk-walnut-DyBoe6JL.webp","assets/folio-CmXsDOae.webp","assets/ibm-plex-mono-latin-400-normal-B6RhGwqP.woff2","assets/ibm-plex-mono-latin-ext-400-normal-BAy4Vx0-.woff2","assets/index-B-A0nyCh.js","assets/index-vNrotpoi.css","assets/leather-0-D09FuJaB.webp","assets/leather-1-a49nal6A.webp","assets/leather-2-BzGu-pBt.webp","assets/linen-0-BN14fOSO.webp","assets/linen-1-Cs7U96M8.webp","assets/linen-2-Kg50nFCp.webp","assets/lora-latin-400-normal-DnxXpLNu.woff2","assets/lora-latin-ext-400-normal-CyviI4c-.woff2","assets/nunito-latin-400-normal-r8SDr6Up.woff2","assets/nunito-latin-ext-400-normal-i-8OOpdj.woff2"]
self.addEventListener('install',e=>{
 self.skipWaiting()
 e.waitUntil(caches.open(cacheName).then(c=>c.addAll([new Request('./',{cache:'reload'}),'./icon.svg','./manifest.webmanifest',...files.map(f=>'./'+f)])))
})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('journal-app-')&&name!==cacheName)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||url.origin!==location.origin)return
 // Pages come from the network first, so a new release is never hidden.
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(async()=>await caches.match('./',{ignoreVary:true})??Response.error()))
 else e.respondWith(caches.match(e.request,{ignoreVary:true}).then(hit=>hit??fetch(e.request)))
})
