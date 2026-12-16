// Сервис-воркер «Потока»: работа без интернета + доставка обновлений.
// При каждом обновлении файлов меняйте номер версии ниже (v3 → v4 …).
const VERSION = 'potok-v7';
const FONTS = 'potok-fonts-v2';
const ASSETS = ['./', './index.html', './geo.js', './texts.js', './manifest.json', './icon.svg',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ASSETS); }));
  self.skipWaiting(); // новая версия включается сразу, без ожидания
});

self.addEventListener('activate', function (e) {
  // удаляем старые версии кэша
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION && k !== FONTS; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Шрифты Google: берём из кэша, в фоне обновляем (чтобы работали без интернета)
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(function (c) {
      return c.match(req).then(function (hit) {
        const net = fetch(req).then(function (res) { c.put(req, res.clone()); return res; })
          .catch(function () { return hit; });
        return hit || net;
      });
    }));
    return;
  }
  if (url.origin !== self.location.origin) return;

  // Свои файлы: сначала сеть (свежая версия), без сети — из кэша
  e.respondWith(fetch(req).then(function (res) {
    if (res && res.ok) {
      const copy = res.clone();
      caches.open(VERSION).then(function (c) { c.put(req, copy); });
    }
    return res;
  }).catch(function () {
    return caches.match(req).then(function (hit) {
      return hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined);
    });
  }));
});
