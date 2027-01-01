// Gör appen tillgänglig offline. Höj versionen när innehållet ändras.
const CACHE = 'buratino-v101';
const FILER = ['./', 'index.html', 'innehall-en.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png', 'manual-diskmaskin.jpg', 'img/sal.jpg', 'img/logo-vit.png', 'img/logo-vit-kort.png', 'img/logo-rod.png', 'img/logo-rod-kort.png', 'img/riddare.jpg', 'img/scenljus.jpg', 'img/ljus.jpg', 'img/kok.jpg', 'img/trappa.jpg', 'img/lounge.jpg', 'img/dukat.jpg', 'img/kassa.jpg', 'img/kodpanel.jpg', 'img/foaje-brytare.jpg', 'img/bar-brytare.jpg', 'img/sal-dorr.jpg', 'img/silverbrytare.jpg', 'img/trappa-brytare.jpg', 'img/ljusskarm.jpg', 'img/mediaplats.jpg', 'img/disk-knappar.jpg', 'img/disk-korg.jpg', 'img/disk-sil.jpg', 'img/disk-botten.jpg', 'img/mixerskarm.jpg', 'img/bakdorr.jpg', 'img/kodpanel-nara.jpg', 'img/dorr-varning.jpg', 'img/mixer-ruta.jpg', 'img/mixer-kanaler.jpg', 'img/bluetooth.jpg', 'img/bardisk.jpg', 'img/mobelforrad.jpg', 'img/projektor-ruta.jpg', 'img/sakringsskap.jpg','img/fjarrkontroll.jpg','img/projektor-baksida.jpg','img/skur-pafyllning.jpg','img/skur-reglage.jpg','img/skur-panel.jpg','img/skur-program.jpg','img/skur-stodhjul.jpg','img/skur-sugbalk.jpg','img/hero-scen.jpg','img/larm-skylt.jpg','img/skur-maskin.jpg','img/skur-slanglock.jpg','img/skur-sugslang.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILER))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Nätet först (alltid senaste texterna), cache som reserv utan uppkoppling.
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
