// Service worker do Reino360 (PWA): deixa o site instalável e guarda as
// páginas e arquivos principais para abrir mesmo sem internet.
const CACHE = 'reino360-v10';
const CORE = ['/', '/manifest.json', '/icon-192.png', '/icon-512.png', '/capa.jpg'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Páginas: tenta a rede primeiro e guarda uma cópia; sem rede, usa o cache.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
          return res;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('/')))
    );
    return;
  }

  // Arquivos (imagens, css, js): usa o cache e atualiza em segundo plano.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});

// ---------- Notificações push do Versículo do Dia ----------
// O servidor envia o versículo de cada manhã (cron diário) e o
// aplicativo mostra a notificação mesmo com o site fechado.
self.addEventListener('push', (event) => {
  let dados = {};
  try {
    dados = event.data ? event.data.json() : {};
  } catch (_) {
    dados = {};
  }
  const titulo = dados.title || 'Versículo do Dia — Reino360';
  const opcoes = {
    body: dados.body || 'Abra o portal para ler o versículo de hoje.',
    icon: dados.icon || '/icon-192.png',
    badge: '/icon-192.png',
    data: { url: dados.url || '/' },
  };
  event.waitUntil(self.registration.showNotification(titulo, opcoes));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url =
    (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientes) => {
        for (const cliente of clientes) {
          if (new URL(cliente.url).pathname === url && 'focus' in cliente) {
            return cliente.focus();
          }
        }
        return self.clients.openWindow(url);
      })
  );
});
