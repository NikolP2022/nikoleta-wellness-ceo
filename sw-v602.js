/* Nikoleta Wellness CEO — service worker (ενημέρωση v608, 2026-12-22)
   Ίδιο αρχείο που καταχωρεί ήδη η εφαρμογή, με προσθήκη offline cache. */
const CACHE = 'nwceo-v608';
const FILES = [
  './v605.html',
  './app-v605.js',
  './ceo-enhancements-v608.js?v=608',
  './manifest.json',
  './icons/icon-192.svg',
  './icons/icon-512.svg'
];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).catch(() => {}));
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('nwceo-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));
self.addEventListener('push', e => {
  let d = { title: 'Nikoleta Wellness CEO', body: 'Έχεις μια υπενθύμιση.', url: './v605.html' };
  try { d = { ...d, ...e.data?.json() }; } catch (_) { try { d.body = e.data?.text() || d.body; } catch (__) {} }
  e.waitUntil((async () => {
    await self.registration.showNotification(d.title, {
      body: d.body || '', tag: d.tag || ('nwceo-reminder-' + Date.now()),
      icon: './icons/icon-192.svg', badge: './icons/icon-192.svg',
      requireInteraction: true, renotify: true, silent: false,
      vibrate: [300, 120, 300, 120, 500], data: { url: d.url || './v605.html' }
    });
    /* Αν η σελίδα είναι ανοιχτή/παρασκήνιο, πες της να παίξει τον επιλεγμένο ήχο.
       Με κλειδωμένη οθόνη ο ήχος είναι αυτός του καναλιού ειδοποιήσεων του Android. */
    const cs = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    cs.forEach(c => { try { c.postMessage({ type: 'nwceo-play-sound' }); } catch (_) {} });
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) { c.focus(); return c; } }
    return clients.openWindow(e.notification.data?.url || './v605.html');
  }));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  /* Σελίδες: πρώτα δίκτυο (φρέσκια έκδοση), αλλιώς cache για offline */
  if (e.request.mode === 'navigate' || u.pathname.endsWith('.html')) {
    e.respondWith(
      fetch(e.request, { cache: 'no-store' })
        .then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./v605.html', copy)); } return r; })
        .catch(() => caches.match('./v605.html'))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(c => c || fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(x => x.put(e.request, copy)); }
      return r;
    }))
  );
});
