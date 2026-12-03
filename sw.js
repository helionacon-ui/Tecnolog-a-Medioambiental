// Guarda la guía para poder leerla sin conexión.
// Las páginas se piden primero a la red, así que una actualización se ve en cuanto hay cobertura.
const CACHE = 'tecnolog-a-medioambiental-v1-tip14-nota1-est14';
const CORE = ["./notacion.html", "./", "./anim-manim.js", "./anim-temas.js", "./asig-nav.js", "./autoevaluacion.html", "./banco.html", "./empezar.html", "./formulario.html", "./glosario.html", "./index.html", "./estilos.html", "./indice.js?v=6", "./piel-temas.css?v=14", "./manifest.webmanifest", "./parcial-2024.html", "./piel.css?v=4", "./piel.js?v=13","./sugerencias.js?v=3", "./plan.html", "./problemas.html", "./simulador.html", "./t1.html", "./t10.html", "./t11.html", "./t12.html", "./t13.html", "./t2.html", "./t3.html", "./t4.html", "./t5.html", "./t6.html", "./t7.html", "./t8.html", "./test2p.html"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(CORE.map(u => c.add(new Request(u, {mode: u.startsWith('http') ? 'no-cors' : 'same-origin'})).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'saltar') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  const esPagina = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  if (esPagina) {
    e.respondWith(fetch(req)
      .then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); return r; })
      .catch(() => caches.match(req, {ignoreSearch: true}).then(h => h || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    const red = fetch(req).then(r => {
      if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
      return r;
    }).catch(() => hit);
    return hit || red;
  }));
});
