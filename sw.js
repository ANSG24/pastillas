/* Control de Pastillas — recibe los avisos y los muestra. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (event) {
  var d = { title: 'Pastillas', body: '', url: '' };
  try { if (event.data) d = Object.assign(d, event.data.json()); } catch (e) { /* aviso sin formato: se muestra igual */ }
  // iPhone exige mostrar siempre un aviso cuando llega un push.
  event.waitUntil(self.registration.showNotification(d.title, {
    body: d.body,
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    data: { url: d.url || self.registration.scope }
  }));
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || self.registration.scope;
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (lista) {
    for (var i = 0; i < lista.length; i++) {
      if ('focus' in lista[i]) return lista[i].focus();
    }
    return self.clients.openWindow(url);
  }));
});
