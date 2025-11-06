
const CACHE_NAME = 'medula-app-v1';
const ASSETS = [
  '/', '/index.html',
  '/data/vias.json',
  '/assets/medula_transversal.svg',
  '/assets/medula_anterior.svg',
  '/pwa/manifest.webmanifest'
];
self.addEventListener('install', (e)=>{
  e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)));
});
self.addEventListener('activate', (e)=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))));
});
self.addEventListener('fetch', (e)=>{
  e.respondWith(caches.match(e.request).then(res=>res || fetch(e.request)));
});
