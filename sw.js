// Guarda o jogo inteiro no aparelho, para abrir sem internet. VERSAO e LISTA são preenchidas por gerar.mjs.
const VERSAO = 'reinos-1af8fe166712', LISTA = ["./","css/jogo.css","fontes/grenze-gotisch.woff2","fontes/nunito.woff2","icone-180.png","icone-192.png","icone-512.png","index.html","iphone.css","iphone.js","js/app.js","js/arte.js","js/dados.js","js/mapas.js","js/motor.js","js/pacotes.js","js/plataforma.js","js/som.js","js/tela.js","manifest.webmanifest","musica/campos.m4a","musica/chefe.m4a","musica/derrota.m4a","musica/deserto.m4a","musica/floresta.m4a","musica/gelo.m4a","musica/menu.m4a","musica/perdido.m4a","musica/praia.m4a","musica/sombras.m4a","musica/vitoria.m4a","musica/vulcao.m4a"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSAO).then(c => c.addAll(LISTA.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(L => Promise.all(L.filter(k => k.startsWith('reinos-') && k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const r = await (await caches.open(VERSAO)).match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }); if (!r) return fetch(e.request);
    const faixa = /bytes=(\d*)-(\d*)/.exec(e.request.headers.get('range') || ''); if (!faixa) return r; // o Safari pede a música em pedaços
    const b = await r.arrayBuffer(), n = b.byteLength, i = faixa[1] ? +faixa[1] : Math.max(0, n - +faixa[2]), f = faixa[1] && faixa[2] ? Math.min(+faixa[2], n - 1) : n - 1;
    if (i >= n) return new Response('', { status: 416, headers: { 'Content-Range': `bytes */${n}` } });
    return new Response(b.slice(i, f + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'audio/mp4', 'Content-Range': `bytes ${i}-${f}/${n}`, 'Content-Length': String(f - i + 1), 'Accept-Ranges': 'bytes' } });
  })());
});
