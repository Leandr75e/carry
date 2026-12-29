const V = 'carry-v2';
const SHELL = ['/', 'css/app.css', 'manifest.webmanifest', 'icons/icon-192.png',
  ...['app', 'store', 'pool', 'fx', 'session', 'games', 'editor', 'py', 'pyworker', 'placement', 'notify', 'options', 'mix', 'exam', 'compose', 'effort', 'entretien', 'certif', 'certif-ui'].map(f => `js/${f}.js`),
  ...['models', 'catalog', 'algo', 'shell', 'options-games', 'desk-games', 'algo-game', 'career'].map(f => `js/arcade/${f}.js`),
  ...['fin', 'quant', 'python', 'code', 'brain', 'lessons', 'gen', 'deriv', 'open', 'multi', 'atelier', 'blocs', 'calcul', 'probas', 'marche', 'pitch', 'bilan', 'semaine', 'econo', 'macro', 'plus_fin', 'plus_deriv', 'plus_py', 'plus_brain', 'plus_gen', 'plus_open', 'amf', 'amf_q1', 'amf_q2', 'amf_q3', 'amf_q4'].map(f => `js/content/${f}.js`)];
const CDN = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== 'carry-cdn').map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.pathname.startsWith('/api/')) return;
  if (CDN.includes(url.hostname)) {
    // bibliothèques versionnées (Python, polices) : cache d'abord
    e.respondWith(caches.open('carry-cdn').then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      const res = await fetch(req); if (res.ok) c.put(req, res.clone()); return res;
    }));
  } else if (url.origin === location.origin) {
    // l'app : réseau d'abord pour les mises à jour ; cache s'il est hors ligne ou trop lent
    if (req.mode === 'navigate') slow = false;
    const net = fetch(req).then(res => {
      if (!res.ok) return res;
      const copy = res.clone();
      return caches.open(V).then(c => c.put(req, copy)).then(() => res);
    });
    e.waitUntil(net.catch(() => {})); // une réponse tardive met quand même le cache à jour
    e.respondWith(fromApp(req, net));
  }
});

// Dès qu'un fichier tarde, le reste du chargement vient du cache : pas d'attente en cascade
let slow = false;
async function fromApp(req, net) {
  const cached = await caches.match(req, { ignoreSearch: true });
  if (!cached) return net.catch(() => caches.match('/'));
  if (slow) return cached;
  let timer;
  const late = new Promise(r => { timer = setTimeout(() => { slow = true; r(cached); }, 3000); });
  return Promise.race([net.catch(() => cached), late]).finally(() => clearTimeout(timer));
}
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch {}
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title || 'Carry', { body: d.body || 'Ta séance du jour t’attend.', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'carry-daily' }),
    self.navigator.setAppBadge?.(1).catch(() => {}),
  ]));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => cs[0] ? cs[0].focus() : self.clients.openWindow('/')));
});
