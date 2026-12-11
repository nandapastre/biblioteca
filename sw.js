// Guarda os arquivos do app para ele abrir mesmo sem internet.
// Quando mudar algum arquivo, troque o número da versão abaixo.
const CACHE = 'biblioteca-v19';
const FILES = ['./', 'index.html', 'html5-qrcode.min.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png', 'cormorant-garamond-latin-500-normal.woff2', 'cormorant-garamond-latin-600-normal.woff2', 'cormorant-garamond-latin-700-normal.woff2', 'cormorant-garamond-latin-500-italic.woff2', 'raleway-latin-300-normal.woff2', 'raleway-latin-400-normal.woff2', 'raleway-latin-500-normal.woff2', 'raleway-latin-600-normal.woff2', 'special-elite-latin-400-normal.woff2', 'inter-latin-400-normal.woff2', 'eb-garamond-latin-400-normal.woff2', 'eb-garamond-latin-500-normal.woff2', 'eb-garamond-latin-400-italic.woff2', 'eb-garamond-latin-500-italic.woff2', 'inter-latin-500-normal.woff2', 'inter-latin-600-normal.woff2', 'courier-prime-latin-400-normal.woff2', 'barlow-condensed-latin-700-italic.woff2', 'barlow-condensed-latin-800-italic.woff2', 'newsreader-latin-400-italic.woff2', 'fredoka-latin-600-normal.woff2', 'fredoka-latin-700-normal.woff2', 'courier-prime-latin-700-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.origin === location.origin) {
    // arquivos do app: tenta a rede primeiro (pega atualizações), cai no cache se estiver offline
    e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
  }
});
