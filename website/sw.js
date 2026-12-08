/* FitPadi's public app files only; food log records stay in browser storage. */
const RELEASE='prototype-1';
const ROOT=self.registration.scope;
const PREFIX='fitpadi-app:'+ROOT+':';
const CACHE=PREFIX+RELEASE;
const FILES=[
 'index.html','styles.css','app.mjs','install.mjs','food-search.mjs',
 'foods.mjs','extra-foods.mjs','composition.mjs','food-log.mjs','glossary.mjs',
 'guide.mjs','icons.mjs','nutrients.mjs','portions.mjs','recipe-editor.mjs','recipes.mjs',
 'manifest.webmanifest','fitpadi-180.png','fitpadi-192.png','fitpadi-512.png',
];
const URLS=new Set(FILES.map(file=>new URL(file,ROOT).href));
const HOME=new URL('index.html',ROOT).href;

self.addEventListener('install', event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll([...URLS].map(url=>new Request(url,{cache:'reload'})))));
});
self.addEventListener('activate', event=>{
 event.waitUntil((async()=>{
   const keys=await caches.keys();
   await Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)));
   await self.clients.claim();
 })());
});
self.addEventListener('fetch', event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 const isHome=request.mode==='navigate'&&(url.href===ROOT||url.href===HOME);
 if(!isHome&&!URLS.has(url.href))return;
 event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   const hit=await cache.match(isHome?HOME:url.href);
   return hit??fetch(request);
 })());
});
