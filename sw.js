// Service Worker для приложения ПОТОК
// Кэширует файлы для работы офлайн

const CACHE_NAME = 'potok-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg'
];

// Установка: кэшируем файлы при первом запуске
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(ASSETS);
    })
  );
});

// Запросы: отдаём из кэша, если есть, иначе загружаем из сети
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request).then(function(response) {
      return response || fetch(event.request);
    })
  );
});
