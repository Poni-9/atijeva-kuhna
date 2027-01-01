const V = 'ak-5', SLIKE = 'ak-slike', IDS = 'tiramisu brownie palacinke lava panna zavitek bananin cheesecake mousse vaflji pita muffini piskoti prazenec cimetovi carbonara bolognese lazanja pica golaz rizota piscanec zrezek burger losos tacos curry shakshuka bucna cezar krompir focaccia jajca snite toast pesto mlecniriz smuti makaroni smetanov prazenriz paradiznikova fizolova kolac sirovi rebrca pulled krilca steak quesadilla ocvrt pecenka kroglice musaka gratin njoki burek rezanci gobova pire pomfri stroganov lignji alfredo wellington krofi torta churros ameriske brulee sladoled princeske crumble potica medenjaki kakav korenckova makroni rogljicki'.split(' ');
const JEDRO = ['./', 'css/app.css', 'js/app.js', 'js/ai.js', 'js/recepti.js', 'js/sestavine.js', 'js/shramba.js', 'manifest.webmanifest', 'icons/192.png', 'fonts/figtree-latin-wght-normal.woff2', 'fonts/figtree-latin-ext-wght-normal.woff2', 'fonts/young-serif-latin-400-normal.woff2', 'fonts/young-serif-latin-ext-400-normal.woff2', ...IDS.map(i => `img/${i}-s.webp`)];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(JEDRO.map(u => new Request(u, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (/^ak-\d+$/.test(k) && k !== V) await caches.delete(k);
  await clients.claim();
  const c = await caches.open(V); for (const i of IDS) { const u = `img/${i}.webp`; if (!await c.match(u)) await c.add(u).catch(() => { }); }
})()));
addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  if (u.origin === location.origin) {
    if (!u.pathname.startsWith(new URL(registration.scope).pathname)) return;
    // Koda najprej z mreže, da posodobitve pridejo takoj; slike in pisave najprej s telefona.
    if (/\/(img|fonts|icons)\//.test(u.pathname)) e.respondWith(caches.match(r).then(x => x || fetch(r)));
    else e.respondWith((async () => { const c = await caches.open(V), sh = c.match(r, { ignoreSearch: true }).then(x => x || (r.mode === 'navigate' ? c.match('./') : undefined)); try { const n = await Promise.race([fetch(r, { cache: 'no-cache' }), new Promise((_, no) => setTimeout(no, 3000))]); if (n.ok) c.put(r, n.clone()); return n; } catch { return (await sh) || fetch(r); } })());
  } else if (r.destination === 'image') e.respondWith((async () => { const c = await caches.open(SLIKE), x = await c.match(r.url); if (x) return x; const n = await fetch(r); if (n.ok || n.type === 'opaque') c.put(r.url, n.clone()); return n; })());
});
