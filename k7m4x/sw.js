// Оболочка окна хранится на iPad: без сети открывается последняя версия, данные - из localStorage
const C = 'kopilka-v1', FILES = ['./', 'index.html', 'icon-180.png', 'goals/robot.svg'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;  // таблицу Google не кэшируем
  // сначала сеть (свежая версия), без сети - сохранённая копия
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true})));
});
