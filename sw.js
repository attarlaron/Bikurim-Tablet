// עובד גם בלי אינטרנט: שומר את קבצי האפליקציה במכשיר
const CACHE = 'bikurim-tablet-v5';
const FILES = ['./', './index.html', './rent.html', './bikur.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
const LIBS = ['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES).then(() => c.addAll(LIBS.map(u => new Request(u, { mode: 'cors' }))).catch(() => { }))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // קודם רשת (כדי לקבל עדכונים), ואם אין אינטרנט - מהמכשיר
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
